#!/usr/bin/env python3
# Downloads the raw data of the whole country (and the forest register) into the folder TOORED (outside the repo). One request at a time, files already there are kept.
import glob, json, os, sqlite3, sys, time, zipfile, requests
T = os.environ.get('TOORED', os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../../../toored'))
os.makedirs(T, exist_ok=True)
S = requests.Session(); S.headers['User-Agent'] = 'Mozilla/5.0 (map data script)'
G = 'https://gsavalik.envir.ee/geoserver/%s/ows'
M = 'https://geoportaal.maaruum.ee/index.php?lang_id=1&plugin_act=otsing&dl=1&andmetyyp=%s&f=%s&page_id=%d'
FAILID = {
    'etak.zip': M % ('ETAK', 'ETAK_EESTI_GPKG.zip', 609),
    'dtm25.tif': M % ('mp_korgusmudelid', 'DTM_25m_eesti.tif', 614),
}
METS = (5944, 4148, -180224, -52224)                                    # the forest grid: cells across and down, x and z of its corner
EHR = 'etak_id ehr_gid kaos_kood_peamine nimetus esmane_kasutus max_korruste_arv korgus ehitisalune_pind suletud_netopind seisund taisaadress'.split()

def tombama(name, url, n=8):
    out = f'{T}/{name}'
    if os.path.exists(out): return out
    for k in range(n):
        have = os.path.getsize(out + '.osa') if os.path.exists(out + '.osa') else 0
        try:
            with S.get(url, headers={'Range': f'bytes={have}-'} if have else {}, stream=True, timeout=180) as r:
                if r.status_code not in (200, 206): raise OSError(r.status_code)
                with open(out + '.osa', 'ab' if r.status_code == 206 else 'wb') as f:
                    for q in r.iter_content(1 << 20): f.write(q)
                total = r.headers.get('content-range', '').split('/')[-1] or r.headers.get('content-length')
            if total and os.path.getsize(out + '.osa') < int(total): raise OSError('cut off')
            os.rename(out + '.osa', out); print(name, os.path.getsize(out), flush=True); return out
        except Exception as e: print(name, type(e).__name__, e, flush=True); time.sleep(5 * (k + 1))
    raise SystemExit('gave up: ' + url)

def paring(url, p, n=8):
    for k in range(n):
        try:
            r = S.get(url, params=p, timeout=240)
            if r.status_code == 200 and r.text.lstrip().startswith('{'): return r.json()
            print('  ', r.status_code, r.text[:200].replace('\n', ' '), flush=True)
        except Exception as e: print('  ', type(e).__name__, flush=True)
        time.sleep(5 * (k + 1))
    raise SystemExit('gave up: ' + url)

def wfs(layer, name, sort, props=None, page=5000):
    d = f'{T}/{name}'; os.makedirs(d, exist_ok=True); ns = layer.split(':')[0]; i = k = 0
    while True:
        out = f'{d}/{k:04d}.json'
        if os.path.exists(out): n = len(json.load(open(out)))
        else:
            p = dict(service='WFS', version='2.0.0', request='GetFeature', typeNames=layer, outputFormat='application/json', srsName='EPSG:3301', count=page, startIndex=i, sortBy=sort)
            if props: p['propertyName'] = ','.join(props)
            F = paring(G % ns, p)['features']; n = len(F)
            json.dump([f['properties'] if props else f for f in F], open(out + '.osa', 'w'), ensure_ascii=False); os.rename(out + '.osa', out); time.sleep(.5)
        i += n; k += 1
        if k % 10 == 0: print(name, i, flush=True)
        if n < page: break
    print(name, 'done', i, flush=True)

def mets():                                                             # the forest register: main species of every stand, burnt into a grid of 64 m cells (mets.npy)
    import numpy as np; from rasterio.features import rasterize; from rasterio.transform import from_origin
    out, pool = f'{T}/mets.npy', f'{T}/mets.osa.npz'
    if os.path.exists(out): return
    W, H, x0, z0 = METS; tf = from_origin(542000 + x0, 6588000 - z0, 64, 64); i, a = 0, np.zeros((H, W), 'uint8')
    if os.path.exists(pool): q = np.load(pool); i, a = int(q['i']), q['a']
    while True:
        p = dict(service='WFS', version='2.0.0', request='GetFeature', typeNames='metsaregister:eraldis', outputFormat='application/json', srsName='EPSG:3301', count=10000, startIndex=i, sortBy='sys_id', propertyName='shape,peapuuliik_kood')
        F = paring(G % 'metsaregister', p)['features']
        q = [(f['geometry'], {'MA': 1, 'KU': 2}.get(f['properties']['peapuuliik_kood'], 3)) for f in F if f['geometry'] and f['properties']['peapuuliik_kood']]
        if q: rasterize(q, out=a, transform=tf)
        i += len(F); print('mets', i, flush=True)
        if len(F) < 10000: break
        if i % 100000 == 0: np.savez(pool, i=i, a=a)
        time.sleep(1)
    np.save(out, a); os.path.exists(pool) and os.remove(pool)

def andmebaas():                                                       # the register by ETAK id, for teisenda.py
    db = sqlite3.connect(f'{T}/ehr.sqlite'); db.execute('create table if not exists ehr(id integer primary key, gid text, kood text, nim text, aasta integer, korrus integer, korgus real, pind real, netto real, seisund text, aadress text)')
    def num(v):
        try: return float(v)
        except (TypeError, ValueError): return None
    for f in sorted(glob.glob(f'{T}/ehr/*.json')):
        db.executemany('insert or replace into ehr values (?,?,?,?,?,?,?,?,?,?,?)', [(p['etak_id'], p.get('ehr_gid'), p.get('kaos_kood_peamine'), p.get('nimetus'), num(p.get('esmane_kasutus')), num(p.get('max_korruste_arv')), num(p.get('korgus')), num(p.get('ehitisalune_pind')), num(p.get('suletud_netopind')), p.get('seisund'), p.get('taisaadress')) for p in json.load(open(f))])
    db.commit(); print('ehr.sqlite', db.execute('select count(*) from ehr').fetchone()[0])

if __name__ == '__main__':
    for name in sys.argv[1:] or ['piirid', 'ehr', 'mets', *FAILID]:
        if name in FAILID: tombama(name, FAILID[name])
        elif name == 'ehr': wfs('etak_tuletis:etak_ehr_hooned', 'ehr', 'fid', EHR); andmebaas()
        elif name == 'mets': mets()
        elif name == 'piirid': wfs('ehak:asustusyksuste_piirid', 'asustus', 'fid'); wfs('ehak:linnade_piirid', 'linnad', 'fid')
        if name == 'etak.zip' and not os.path.exists(f'{T}/etak'):
            zipfile.ZipFile(f'{T}/etak.zip').extractall(f'{T}/etak'); print(os.listdir(f'{T}/etak'))
