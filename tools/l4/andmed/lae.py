#!/usr/bin/env python3
# Downloads the raw layers into the folder TOORED (outside the repo). One request at a time, with pauses. Files already there are kept.
import json, os, sys, time, requests
T = os.environ.get('TOORED', os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../../../../toored'))
os.makedirs(T, exist_ok=True)
S = requests.Session(); S.headers['User-Agent'] = 'Mozilla/5.0 (map data script)'
G = 'https://gsavalik.envir.ee/geoserver/%s/ows'

def paring(url, p, n=6):
    for k in range(n):
        try:
            r = S.get(url, params=p, timeout=180)
            if r.status_code == 200 and r.text.lstrip().startswith('{'): return r.json()
            print('  ', r.status_code, r.text[:200].replace('\n', ' '))
        except Exception as e: print('  ', type(e).__name__)
        time.sleep(5 * (k + 1))
    raise SystemExit('gave up: ' + url)

def wfs(layer, bbox, name, sort='etak_id'):
    out = f'{T}/{name}.json'
    if os.path.exists(out): return json.load(open(out))
    ns = layer.split(':')[0]; F = []; i = 0
    while True:
        p = dict(service='WFS', version='2.0.0', request='GetFeature', typeNames=layer, outputFormat='application/json', srsName='EPSG:3301', count=5000, startIndex=i, sortBy=sort)
        if bbox: p['bbox'] = ','.join(map(str, bbox)) + ',EPSG:3301'
        d = paring(G % ns, p)['features']; F += d; i += len(d); print(name, i, flush=True)
        if len(d) < 5000: break
        time.sleep(1)
    json.dump(F, open(out + '.osa', 'w')); os.rename(out + '.osa', out); return F

if __name__ == '__main__':
    piir = [f for f in wfs('ehak:asustusyksuste_piirid', None, 'asustus', 'fid') if f['properties']['omavalitsus'] == 'Tallinn']
    xs, ys = [], []
    def k(c):
        if isinstance(c[0], (int, float)): xs.append(c[0]); ys.append(c[1])
        else: [k(q) for q in c]
    for f in piir: k(f['geometry']['coordinates']); print(f['properties']['asustusyksus'], [round(v) for v in (min(xs), min(ys), max(xs), max(ys))])
    B = (528900, 6578200, 556700, 6607700)
    wfs('etak:e_401_hoone_ka', B, 'hooned')
    wfs('etak_tuletis:etak_ehr_hooned', B, 'ehr', 'fid')
    for l in ('501_tee_j 501_tee_a 502_roobastee_j 201_meri_a 202_seisuveekogu_a 203_vooluveekogu_a 203_vooluveekogu_j 302_ou_a 303_haritav_maa_a 304_lage_a 305_puittaimestik_a 305_puittaimestik_p 305_puittaimestik_j '
              '306_margala_a 306_margala_ka 307_turbavali_a 301_muu_kolvik_a 301_muu_kolvik_ka 402_korgrajatis_p 403_muu_rajatis_ka 403_muu_rajatis_p 405_piire_j 505_liikluskorralduslik_rajatis_j 505_liikluskorralduslik_rajatis_ka 102_nolv_j 205_hudrotehniline_rajatis_j 101_kivi_p').split():
        wfs('etak:e_' + l, B, l)
