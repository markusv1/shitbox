#!/usr/bin/env python3
# Raw data of the whole country -> l5/andmed: blocks of 16 x 16 tiles, one gzipped binary file each (format in VORMING.md), indeks.json, kaart.json, kauge.json.
# teisenda.py i0,j0,i1,j1 (tiles) or koik (the whole country); -o folder for a trial run. Tiles that Tallinn (l4/andmed) already has are left out.
import base64, collections as C, gzip, json, math, os, re, shutil, sqlite3, sys, warnings
from concurrent.futures import ProcessPoolExecutor
import numpy as np, pyogrio, rasterio, shapely
from rasterio.windows import Window, from_bounds
from shapely import STRtree, box, prepare
from shapely.geometry import LineString, Point, Polygon
from shapely.geometry.polygon import orient
from shapely.ops import unary_union
from pyproj import Transformer
SIIN = os.path.dirname(os.path.abspath(__file__)); JUUR = os.path.abspath(SIIN + '/../../..'); sys.path.append(JUUR + '/tools/l4/andmed')
from reeglid import KIND, STIIL, K, ST, ELU, kind, stiil, nimest
warnings.filterwarnings('ignore')
T = os.environ.get('TOORED', SIIN + '/../../../../toored'); GPKG = T + '/etak/ETAK_EESTI_GPKG.gpkg'
X0, Y0, S, R = 542000, 6588000, 256, 16                               # R: tiles in the side of a block
KODU = {'korter', 'eramu', 'ridaelamu', 'kuur', 'garaaz'}              # homes and what belongs to them: no address, no name
KEELATUD = re.compile(r'''www\.|https?:|@|\w\.(ee|com|org|net|eu|lv|fi|ru|app|io)\b|\d[\d ]{5,}\d|\bFIE\b|\b(dr|prof)\.? |notar|advokaa|vandetõlk|loomaarst|permanently closed|\bkodu$|\|''', re.I)
# a name of a house is shown only when it is an institution or a shop chain: names of small firms often carry a person's name
ASUTUS = re.compile(r'kirik|kabel|palvela|palvemaja|pastoraat|kool\b|gümnaasium|lasteaed|raamatukogu|muuseum|kultuurimaja|kultuurikeskus|rahvamaja|seltsimaja|vallamaja|riigimaja|valitsus|jaoskond|komando|haigla|tervisekeskus|polikliinik|jaam\b|jaama hoone|terminal|spordihoone|spordihall|spordikeskus|staadion|ujula|võimla|veetorn|tuletorn|mõisa |mõis$|loss$|keskus$|kaubamaja|turg$|postkontor', re.I)
KETID = re.compile(r'\b(selver|rimi|maxima|coop|konsum|prisma|lidl|grossi|olerex|alexela|neste|circle k|hepa|jetoil|terminal oil)\b', re.I)
ERA = re.compile(r'autokool|hambaravi|salong|stuudio|büroo|töökoda|trahter|\bvilla\b|\b(OÜ|AS|MTÜ|FIE|UÜ)\b', re.I)
def nimi_ok(n, k): return n if n and k not in KODU and not KEELATUD.search(n) and not ERA.search(n) and (KETID.search(n) or ASUTUS.search(n)) else 0
# styles level 4 does not have, after its own 31: the order is kept in l5/allikas.js
UUED = 'rehi palk saun laut silo alevi mois moisa_abi kultuurimaja suvila_vana aiamaja peipsi tuletorn tuulik veetorn maakirik'.split()
ST = {**ST, **{n: len(STIIL) + i for i, n in enumerate(UUED)}}
KUURORT = {'Pärnu linn', 'Haapsalu linn', 'Kuressaare linn', 'Narva-Jõesuu linn'}
PEIPSI = {'Raja', 'Kükita', 'Tiheda', 'Kasepää', 'Omedu', 'Kallaste', 'Nina', 'Kolkja', 'Sofia', 'Logoza', 'Varnja', 'Voronja', 'Kikita', 'Suur-Kolkja', 'Väike-Kolkja', 'Piirissaare', 'Mustvee', 'Lohusuu', 'Tooni', 'Saburi', 'Alatskivi'}
def maastiil(b, kula, asumi, taisnimi):                                  # -> the style of the country and the small town, or None to keep what level 4's rules said
    k, y, A, f, H, kood, nim = b['k'], b['y'], b['A'], b['f'], b['H'], b['kood'], b['nim']
    nimed = nim + ' ' + str(b['n'] or '').lower()
    for w, st in (('tuletorn|majakas', 'tuletorn'), ('tuuleveski|tuulik\\b', 'tuulik'), ('veetorn', 'veetorn')):
        if re.search(w, nimed): return st
    if b['ty'] == 'Vare': return None
    if k == 'kirik': return None if re.search(r'pastoraat|kirikumõis|köstri', nimed) else 'maakirik'
    if b['o'].get('historic') == 'manor' or re.search(r'mõisa (peahoone|härrastemaja)|härrastemaja|mõisahoone', nimed): return 'mois'
    if re.search(r'rahvamaja|seltsimaja|kultuurimaja|klubihoone', nimed) and f <= 3: return 'kultuurimaja'
    if re.search(r'suitsusaun|\bsaun', nim) and A < 120 and k in ('kuur', 'eramu', 'muu', 'sport'): return 'saun'
    if re.search(r'\bait\b|^ait|aida|kelder|sepikoda|küün', nim) and A < 150: return 'palk'
    if kood[:5] == '12714' and H > 10 or re.search(r'\bsilo\b|viljahoidla|elevaator', nim) and H > 10: return 'silo'
    if kood[:5] in ('12711', '12715', '12716', '12718', '12719') or re.search(r'\blaut|sigala|karjafarm|kuivati|veisefarm', nim): return 'laut' if A > 120 else None
    if not kood and b['ty'].startswith('Kõrval') and kula:
        if A >= 400 and b['L'] > 3 * A / b['L']: return 'laut'
        if 25 <= A < 90: return ('palk', 'saun', 'kuur', 'kuur', 'kuur')[(b['id'] * 2654435761 >> 7) % 5]
        return None
    if re.search(r'aiamaja|suvila', nim) and k in ('eramu', 'muu', 'kuur'): return 'suvila_vana' if y and y < 1945 else 'aiamaja' if A < 80 else None
    if k == 'eramu':
        vana = b['Y'] < 1945
        if (re.search(r'\brehi|rehe|rehemaja', nim) or kula and vana and f <= 1 and A >= 150 and b['L'] ** 2 >= 2.4 * A) and f <= 2: return 'rehi'
        if (not y or y < 1945) and asumi in PEIPSI and f <= 2: return 'peipsi'
        if vana and taisnimi in KUURORT and (f >= 2 or A > 140): return 'suvila_vana'
    if k == 'korter' and kula and 2 <= f <= 4 and 1945 <= b['Y'] < 1993: return 'alevi'
    return None

tr = Transformer.from_crs(4326, 3301, always_xy=True)
def ll(lon, lat): e, n = tr.transform(lon, lat); return e - X0, Y0 - n
def oma(g): return shapely.transform(g, lambda c: np.column_stack([c[:, 0] - X0, Y0 - c[:, 1]]))   # to x, z; mirrors, so rings turn round
def arv(v):
    try: v = float(v)
    except (TypeError, ValueError): return 0
    return v if v == v else 0
def polyd(g):
    if g.is_empty: return []
    if g.geom_type == 'Polygon': return [g]
    return [p for q in getattr(g, 'geoms', []) for p in polyd(q)]
def jooned(g):
    if g.is_empty: return []
    if g.geom_type == 'LineString': return [g]
    return [p for q in getattr(g, 'geoms', []) for p in jooned(q)]
def loe(kiht, b, *cols):                                               # features of one layer that touch the box (x, z) -> [(geometry in x, z, values...)]
    meta, fid, geom, data = pyogrio.raw.read(GPKG, layer=kiht, bbox=(b[0] + X0, Y0 - b[3], b[2] + X0, Y0 - b[1]), columns=list(cols))
    if not len(geom): return []
    g = oma(shapely.force_2d(shapely.from_wkb(geom))); d = dict(zip(meta['fields'], data))
    return list(zip(g, *[d[c] for c in cols]))
def s_(v): return v if isinstance(v, str) else ''
def n_(v): return 0 if v is None or v != v else v

# ---------- settlements of the whole country: the same table in every run
def asustused():
    F = [f for n in sorted(os.listdir(T + '/asustus')) for f in json.load(open(f'{T}/asustus/{n}'))]
    for n in sorted(os.listdir(T + '/linnad')):                        # the cities that are their own municipality are in no settlement: Narva, Viljandi, Rakvere...
        F += [dict(geometry=f['geometry'], properties=dict(f['properties'], asustusyksus=f['properties']['nimi'])) for f in json.load(open(f'{T}/linnad/{n}')) if f['properties']['tyyp'] == 'linn' and f['properties']['nimi'] != 'Tallinn linn']
    F.sort(key=lambda f: str(f['properties']['ehak_kood']))
    vallad, asumid, geo, linn, taisnimed = [], [], [], [], []
    for f in F:
        p = f['properties']; v = re.sub(r' (vald|linn)$', '', s_(p['omavalitsus']))
        if v not in vallad: vallad.append(v)
        n = re.sub(r' (küla|alevik|alev|linnaosa|linn)$', '', s_(p['asustusyksus']))
        asumid.append([n, vallad.index(v)]); geo.append(f['geometry']); linn.append(s_(p['tyyp']) in ('linn', 'alev', 'alevik', 'linnaosa', 'omavalitsuse sisene linn')); taisnimed.append(s_(p['asustusyksus']))
    return vallad, asumid, geo, linn, taisnimed

# ---------- OpenStreetMap, sorted by block
def osmid():
    out = C.defaultdict(list); d = T + '/osm'
    seen = set()
    for n in sorted(os.listdir(d)) if os.path.isdir(d) else []:
        if not n.endswith('.json'): continue
        for e in json.load(open(f'{d}/{n}')):
            if (e['type'], e['id']) in seen: continue
            seen.add((e['type'], e['id'])); c = e if 'lat' in e else e.get('center')
            if not c or not e.get('tags'): continue
            x, z = ll(c['lon'], c['lat']); out[math.floor(x / S / R), math.floor(z / S / R)].append((x, z, e['type'], e['tags']))
    return out

# ---------- numbers into bytes
def uv(o, v):
    v = int(v)
    while v > 127: o.append(v & 127 | 128); v >>= 7
    o.append(v)
def zz(o, v): v = int(v); uv(o, v * 2 if v >= 0 else -v * 2 - 1)
def punktid(o, p, x0, z0, q):                                          # points in steps of q metres from the corner of the tile, each against the last
    a = b = 0
    for x, z in p: u, v = round((x - x0) / q), round((z - z0) / q); zz(o, u - a); zz(o, v - b); a, b = u, v
def lyhike(p, x0, z0, q):                                              # without points that fall together after rounding
    o = []
    for x, z in p:
        c = (x0 + round((x - x0) / q) * q, z0 + round((z - z0) / q) * q)
        if not o or c != o[-1]: o.append(c)
    if len(o) > 1 and o[0] == o[-1]: o.pop()
    return o

# ---------- one block
G = {}
def alusta():
    vallad, asumid, geo, linn, taisnimed = asustused()
    g = shapely.make_valid(oma(np.array([shapely.geometry.shape(q) for q in geo])))
    d = rasterio.open(T + '/dtm25.tif')
    G.update(vallad=vallad, asumid=asumid, linn=linn, taisnimed=taisnimed, asumg=g, asumt=STRtree(g), osm=osmid(), dtm=d, db=sqlite3.connect(f'file:{T}/ehr.sqlite?mode=ro', uri=True),
             tallinn={(i, j) for i, j, n in json.load(open(JUUR + '/l4/andmed/linn.json'))['tiles']})

def maapind(x0, z0, x1, z1):                                           # the terrain model around a box -> a function of x, z
    d = G['dtm']; w = from_bounds(x0 + X0 - 60, Y0 - z1 - 60, x1 + X0 + 60, Y0 - z0 + 60, d.transform).round_offsets().round_lengths()
    a = d.read(1, window=w, boundless=True, fill_value=-9999).astype('f4'); t = d.window_transform(w); a[a < -100] = np.nan
    DX, DY, q = t.c - X0, Y0 - t.f, d.res[0]
    def maa(x, z):
        u, v = (np.asarray(x, float) - DX) / q - .5, (np.asarray(z, float) - DY) / q - .5; i, j = np.floor(u).astype(int), np.floor(v).astype(int); fu, fv = u - i, v - j
        s = np.zeros(np.shape(u)); w = np.zeros(np.shape(u))
        for A in (0, 1):
            for B in (0, 1):
                jj, ii = j + B, i + A; ok = (jj >= 0) & (jj < a.shape[0]) & (ii >= 0) & (ii < a.shape[1]); h = np.where(ok, a[np.clip(jj, 0, a.shape[0] - 1), np.clip(ii, 0, a.shape[1] - 1)], np.nan)
                k = (fu if A else 1 - fu) * (fv if B else 1 - fv); m = ~np.isnan(h); s += np.where(m, h * k, 0); w += np.where(m, k, 0)
        return np.where(w > .01, s / np.maximum(w, .01), 0)
    return maa

def asum(x, z):
    q = Point(x, z); g = G['asumg']
    i = [int(k) for k in G['asumt'].query(q) if g[k].contains(q)]
    return i[0] if i else int(G['asumt'].nearest(q))

def majad(kast, lai, meri):                                            # houses of a box; lai: a margin around it, for neighbours and doors
    H = [(g, *q) for g, *q in loe('E_401_hoone_ka', lai, 'etak_id', 'tyyp_t', 'korgus_m', 'ads_lahiaadress') if q[1] != 'Vundament']
    ids = [int(q[1]) for q in H]; ehr = {}
    for k in range(0, len(ids), 900):
        for r in G['db'].execute('select * from ehr where id in (%s)' % ','.join('?' * len(ids[k:k + 900])), ids[k:k + 900]): ehr[r[0]] = r[1:]
    B = []
    for g, i, ty, H1, aadr in H:
        i = int(i); c = g.centroid; x, z = c.x, c.y
        if not g.is_valid: q = polyd(shapely.make_valid(g)); g = max(q, key=lambda k: k.area) if q else g
        if g.geom_type != 'Polygon': q = polyd(g); g = max(q, key=lambda k: k.area) if q else None
        if g is None or g.area < 6: continue
        for r in sorted(g.interiors, key=lambda k: -Polygon(k).area):  # a courtyard gets a 3 m gateway through the nearest wing
            if Polygon(r).area < 50 or not g.interiors: continue
            a, b = shapely.shortest_line(g.exterior, r).coords; w = LineString([(a[0] - (b[0] - a[0]) * .2, a[1] - (b[1] - a[1]) * .2), (b[0] + (b[0] - a[0]) * .2, b[1] + (b[1] - a[1]) * .2)]).buffer(1.5, cap_style='flat')
            q = polyd(g.difference(w))
            if q and max(k.area for k in q) > g.area * .75: g = max(q, key=lambda k: k.area)
        s = Polygon(g.exterior).simplify(.35 if g.area < 150 else .25)
        pt = lyhike(s.exterior.coords[:-1], math.floor(x / S) * S, math.floor(z / S) * S, .25)
        s = Polygon(pt) if len(pt) > 2 else None
        if s is None or not s.is_valid or s.area < 5:
            pt = lyhike(g.minimum_rotated_rectangle.exterior.coords[:-1], math.floor(x / S) * S, math.floor(z / S) * S, .25); s = Polygon(pt) if len(pt) > 2 else None
            if s is None or not s.is_valid or s.area < 5: continue
        B.append(dict(id=i, g=orient(s, 1), x=x, z=z, A=s.area, ty=ty, H1=arv(H1), ad=s_(aadr), e=ehr.get(i), t=(math.floor(x / S), math.floor(z / S))))
    return B

def liigid(B, osm, mt):                                                # kind, style, floors, height, name
    for b in B: b['on'] = []; b['osm'] = {}
    for x, z, ty, t in osm:
        if ty == 'node' and 'amenity' not in t and 'shop' not in t and 'tourism' not in t and 'historic' not in t: continue
        if t.get('disused') or t.get('highway'): continue
        q = Point(x, z); i = [int(k) for k in mt.query(q, predicate='intersects')]
        if not i: continue
        b = B[i[0]]
        if 'building' in t and ty != 'node': b['osm'] = t
        a = t.get('amenity', '')
        if a in ('parking', 'bicycle_rental', 'vending_machine', 'parcel_locker', 'atm', 'bench', 'recycling', 'toilets') or t.get('historic') in ('memorial', 'boundary_stone', 'wayside_cross'): continue
        if t.get('name'): b['on'].append((0 if 'building' in t else 1 if ty != 'node' else 2, t['name'], a))
    for b in B:
        e = b['e'] or (None,) * 10; gid, kood, nim, yy, fl, H2, pind, net, seis, aadress = e
        H = b['H1']; H2 = arv(H2); f = int(arv(fl)); o = b['osm']; A = b['A']; ty = b['ty']; kood = (kood or '')[:5]; nim = (nim or '').lower()
        if not H and 2 < H2 < 130: H = H2
        if H2 and abs(H2 - H) < 1.2: H = H2
        small = ty.startswith('Kõrval') or ty == 'Vare'
        if not f: f = int(arv(o.get('building:levels')))
        if H and f > 1 and f * 2.2 > H + 1.5: f = max(1, int(H / 2.7))
        if not f: f = 1 if small or H and H < 6 else max(1, round((H - 2) / 3.1)) if H else (1 if A < 90 else 2)
        if not H: H = 2.6 if small and A < 60 else 4 if small else f * 3 + (2.5 if A < 400 else 1)
        if ty == 'Vare': f = 1; H = min(H, 8)
        H = max(H, 2.2); b['on'].sort(); a = next((q[2] for q in b['on'] if q[2]), None)
        k = kind(kood, nim, ty, A, f, H, o.get('building'), a or o.get('amenity'), '')
        if k in ELU and H / f > 6: f = max(1, min(round((H - 2) / 3), int(arv(fl)) + 1 if arv(fl) else 99))
        if k == 'kuur' and H > (6.5 if A > 40 else 4.5): H = 4.5 if A > 40 else 3.2
        if k == 'garaaz' and A < 130 and H > 6.5: H = 5
        if k == 'garaaz' and A < 60 or k == 'kuur': f = min(f, 2)
        y = int(arv(yy))
        b.update(k=k, f=min(f, 60), H=H, y=y if 1200 < y < 2028 else 0, kood=kood, nim=nim, o=o)
    for grp in ({'korter'}, {'eramu', 'ridaelamu'}, None):              # a missing year is guessed from the neighbours, for the style only
        q = [b for b in B if grp is None or b['k'] in grp]; w = [b for b in q if b['y']]
        t = STRtree([Point(b['x'], b['z']) for b in w]) if w else None
        for b in q:
            if 'Y' in b: continue
            if b['y']: b['Y'] = b['y']; continue
            i = t.query(Point(b['x'], b['z']).buffer(250)) if w else []; i = sorted(i, key=lambda k: math.hypot(w[k]['x'] - b['x'], w[k]['z'] - b['z']) + 40 * abs(w[k]['f'] - b['f']))[:7]
            if len(i): b['Y'] = int(np.median([w[k]['y'] for k in i]))
    for b in B:
        b.setdefault('Y', 1975); r = b['g'].minimum_rotated_rectangle; c = list(r.exterior.coords); l1, l2 = math.dist(c[0], c[1]), math.dist(c[1], c[2]); b['L'] = max(l1, l2)
        b['a'] = asum(b['x'], b['z']); nm = next((q[1] for q in b['on']), 0)
        uus, valjast = nimest(b['k'], nm or '', b['f'], b['A']); enne = b['k']; b['k'] = uus
        S_ = lambda k: stiil(k, b['Y'], b['f'], b['A'], '', b['H'], b['nim'], re.search(r'brick|stone|plaster', b['o'].get('building:material', '')) is not None, b['ty'], b['L'])
        b['s'] = S_(uus if valjast else enne)
        if b['ty'] != 'Vare' and b['k'] == 'eramu' and b['Y'] < 1945 and G['linn'][b['a']] and b['A'] > 60: b['s'] = 'puit'
        b['n'] = nimi_ok(nm, b['k'])
        u = maastiil(b, not G['linn'][b['a']], G['asumid'][b['a']][0], G['taisnimed'][b['a']]); b['s'] = u or b['s']
        m = re.match(r'^(.*?)\s+(\d+[a-zA-Z]?(?:/\d+[a-zA-Z]?)*)$', b['ad'].split('//')[0].strip())
        b['st'], b['nr'] = (re.sub(r'\btänav$', 'tn', m[1]), m[2]) if m and b['k'] not in KODU else ('', '')

def moisaabi(B):                                                        # old stone houses and barns near a manor house are its outbuildings
    M = [b for b in B if b['s'] == 'mois']
    if not M: return
    t = STRtree([Point(b['x'], b['z']) for b in M])
    for b in B:
        if b['s'] in ('mois', 'maakirik', 'tuulik', 'veetorn') or b['ty'] == 'Vare' or not len(t.query(Point(b['x'], b['z']), predicate='dwithin', distance=300)): continue
        if re.search(r'\btall\b|\bait\b|viinaköök|viinavabrik|karjakastell|valitseja|tõllakuur|jääkelder|sepikoda', b['nim']) or b['A'] > 140 and b['k'] in ('kuur', 'ladu', 'toostus', 'muu', 'eramu') and (b['y'] and b['y'] < 1919 or not b['y'] and b['k'] in ('ladu', 'muu')): b['s'] = 'moisa_abi'

def uksed(B, mt, TEED, teet, vesit, osm):                              # doors: (edge, place on the edge 0..255)
    sisse = C.defaultdict(list)
    for x, z, ty, t in osm:
        if ty != 'node' or t.get('entrance') in (None, 'garage', 'emergency', 'exit', 'window'): continue
        i = [int(k) for k in mt.query(Point(x, z).buffer(1.6), predicate='intersects')]
        if i: sisse[min(i, key=lambda k: B[k]['g'].distance(Point(x, z)))].append((x, z))
    for n, b in enumerate(B):
        c = list(b['g'].exterior.coords); E = []
        for e, ((x0, z0), (x1, z1)) in enumerate(zip(c, c[1:])):
            l = math.dist((x0, z0), (x1, z1)); E.append((x0, z0, x1, z1, l, (z1 - z0) / l, -(x1 - x0) / l, e))
        def vaba(x, z, nx, nz, r):
            q = Point(x + nx * r, z + nz * r)
            return not any(k != n and B[k]['g'].distance(q) < .25 for k in mt.query(q.buffer(.3))) and not b['g'].contains(q) and not (vesit and len(vesit.query(q, predicate='intersects')))
        def lahim(e, x, z):
            l = e[4]; u = max(min(.7, l / 2), min(l - min(.7, l / 2), ((x - e[0]) * (e[2] - e[0]) + (z - e[1]) * (e[3] - e[1])) / l)) / l
            return u, e[0] + (e[2] - e[0]) * u, e[1] + (e[3] - e[1]) * u
        out = []
        for x, z in sisse.get(n, [])[:8]:
            best = None
            for e in E:
                if e[4] < 1: continue
                u, px, pz = lahim(e, x, z); d = math.dist((x, z), (px, pz))
                if (best is None or d < best[0]) and d < 2.5 and vaba(px, pz, e[5], e[6], .8): best = (d, px, pz, e[7], u)
            if best and all(math.dist(best[1:3], q[2]) > 2 for q in out): out.append((best[3], best[4], best[1:3]))
        if not out:
            q = Point(b['x'], b['z']); g = None
            if teet:
                v = [TEED[k] for k in teet.query(q.buffer(120)) if TEED[k][0] < 3 and not TEED[k][2]]
                if v: g = min(v, key=lambda t: t[4].distance(b['g']) + (6, 2, 0)[t[0]])[4]
            def hinne(e, u):
                px, pz = e[0] + (e[2] - e[0]) * u, e[1] + (e[3] - e[1]) * u
                if g is None: return px, pz, e[4] + 3 * e[6]
                m = shapely.shortest_line(Point(px, pz), g).coords[-1]; dx, dz = m[0] - px, m[1] - pz; d = math.hypot(dx, dz) or .01
                return px, pz, -d + 9 * (dx * e[5] + dz * e[6]) / d + min(e[4], 12) * .35
            best = None
            for r in (1.6, 1, .5):
                for e in E:
                    if e[4] < (1.2 if r > 1 else .9): continue
                    for u in ((.5,) if e[4] < 5 else (.5, .25, .75)):
                        px, pz, h = hinne(e, u); h -= abs(u - .5) * 3
                        if (best is None or h > best[0]) and vaba(px, pz, e[5], e[6], r): best = (h, e, u, (px, pz))
                if best: break
            if not best: e = max(E, key=lambda e: e[4]); best = (0, e, .5, (0, 0))
            out = [(best[1][7], best[2], best[3])]
            if b['k'] == 'korter' and b['L'] > 24 and b['f'] >= 3:      # one door for every staircase, along the walls that look the same way
                e = best[1]; ax, az = -e[6], e[5]; D = [f for f in E if f[5] * e[5] + f[6] * e[6] > .97 and f[4] > 2.5] or [e]; pr = lambda x, z: x * ax + z * az
                lo = min(min(pr(f[0], f[1]), pr(f[2], f[3])) for f in D); hi = max(max(pr(f[0], f[1]), pr(f[2], f[3])) for f in D); m = max(1, round((hi - lo) / 15.5)); o = []
                for k in range(m):
                    at = lo + (hi - lo) * (k + .5) / m; bst = None
                    for f in D:
                        a, c_ = pr(f[0], f[1]), pr(f[2], f[3])
                        if a == c_: continue
                        u = (at - a) / (c_ - a); q_ = 1 / f[4]; u2 = max(q_, min(1 - q_, u)); px, pz = f[0] + (f[2] - f[0]) * u2, f[1] + (f[3] - f[1]) * u2; d = abs(u - u2) * f[4]
                        if d < 5 and (bst is None or d < bst[0]) and vaba(px, pz, f[5], f[6], 1): bst = (d, f[7], u2, (px, pz))
                    if bst and all(math.dist(bst[3], q_[2]) > 5 for q_ in o): o.append(bst[1:])
                out = o or out
        b['u'] = [(e, round(u * 255)) for e, u, p in out]

PEATEE = {'Põhimaantee', 'Tugimaantee', 'Kõrvalmaantee', 'Ramp või ühendustee'}
def teed(lai, majat):
    out = []
    for g, ty, th, w, a, l, ads, nimi, kate in loe('E_501_tee_j', lai, 'tyyp_t', 'tahtsus_t', 'laius', 'a_tasand', 'l_tasand', 'ads_nimetus', 'nimetus', 'teekate_t'):
        w = arv(w); c = 0 if ty in PEATEE or th == 'Põhitänav' else 3 if th == 'Jalgtänav' or ty in ('Kergliiklustee', 'Rada') else 2 if th == 'Kvartalisisene tänav' or ty == 'Muu tee' else 1
        if ty == 'Kõrvalmaantee' and (w or 6) < 7: c = 1
        if not w: w = 1.6 if kate == 'Pinnas' else 2.4 if c == 3 else 4
        if ty == 'Rada':
            if not (majat and len(majat.query(g, predicate='dwithin', distance=60))): continue
            if kate == 'Pinnas' and w > 2: w = 1.6
        q = (int(n_(a)), int(n_(l))); lvl = -1 if min(q) < 0 else max(q)
        name = s_(ads) or s_(nimi)
        if c == 3 and th != 'Jalgtänav' and not s_(nimi): name = ''
        for q_ in jooned(g): out.append((c, w, lvl, re.sub(r'\btänav$', 'tn', name), q_))
    for g, ty in loe('E_502_roobastee_j', lai, 'tyyp_t'):
        for q_ in jooned(g): out.append((6, 3.2, 0, '', q_))
    return out

# area types: 0 sea, 1 lake or river, 2 forest, 3 park or bushes, 4 sand, 5 paved square, 6 car park, 7 sports ground, 8 cemetery, 9 bare or industrial, 10 yard, 11 field, 12 reeds or bog, 13 runway
KOLVIK = [('E_301_muu_kolvik_a', {'Haljasala': 3, 'Jäätmaa': 9}, 2), ('E_302_ou_a', {'Eraõu': 10, 'Tootmisõu': 9}, 3), ('E_303_haritav_maa_a', {None: 11}, 7), ('E_304_lage_a', {'Liivane ala': 4, 'Klibune ala': 4}, 3),
          ('E_305_puittaimestik_a', {'Mets': 2, 'Põõsastik': 3}, 6), ('E_306_margala_a', {None: 12}, 8), ('E_306_margala_ka', {None: 12}, 8), ('E_307_turbavali_a', {None: 12}, 6),
          ('E_301_muu_kolvik_ka', {'Kalmistu': 8, 'Karjäär': 9}, 2), ('E_501_tee_a', {'Parkla': 6, 'Muu': 5, 'Liiklusala': 5, 'Sport': 7, 'Jalakäijate ala': 5, 'Täitmata': 5, 'Lennurada': 13, 'Bussijaam': 5}, .8)]
KIHT = {8: 0, 3: 1, 10: 2, 9: 3, 11: 4, 2: 5, 12: 6, 4: 7, 5: 8, 6: 9, 7: 10, 13: 11, 1: 12, 0: 13}

def maismaa():                                                         # every tile that touches land
    vallad, asumid, geo, linn, taisnimed = asustused(); out = set()
    for g in shapely.make_valid(oma(np.array([shapely.geometry.shape(q) for q in geo]))):
        prepare(g); a, b, c, d = g.bounds; I, J = np.meshgrid(np.arange(math.floor(a / S), math.floor(c / S) + 1), np.arange(math.floor(b / S), math.floor(d / S) + 1))
        for i, j in zip(I.ravel()[m := shapely.intersects(g, shapely.box(I.ravel() * S, J.ravel() * S, I.ravel() * S + S, J.ravel() * S + S))].tolist(), J.ravel()[m].tolist()): out.add((i, j))
    return out

def plokk(arg):
    bi, bj, valik, lai_kaart, valja = arg; L = R * S; x0, z0 = bi * L, bj * L; kast = (x0, z0, x0 + L, z0 + L); lai = (x0 - 120, z0 - 120, x0 + L + 120, z0 + L + 120)
    tiles = [(i, j) for j in range(bj * R, bj * R + R) for i in range(bi * R, bi * R + R) if (i, j) in valik and (i, j) not in G['tallinn']]
    if not tiles: return None
    osm = [q for a in (-1, 0, 1) for b in (-1, 0, 1) for q in G['osm'].get((bi + a, bj + b), []) if lai[0] <= q[0] <= lai[2] and lai[1] <= q[1] <= lai[3]]
    meri = [g for g, in loe('E_201_meri_a', lai)]
    jarv = [g for g, in loe('E_202_seisuveekogu_a', lai)]; jogi = [g for g, in loe('E_203_vooluveekogu_a', lai)]
    MERI = shapely.make_valid(unary_union(shapely.make_valid(np.array(meri)))).intersection(box(*lai)) if meri else Polygon()
    VESI = [shapely.make_valid(g) for g in jarv + jogi]
    oja = []
    for g, ty, w, tt in loe('E_203_vooluveekogu_j', lai, 'tyyp_t', 'laius_t', 'telje_tyyp_t'):
        w = {'2-4 m': 3, '4-6 m': 5, '6-8 m': 7}.get(w)
        if not w or s_(tt).startswith('Maa-alune') or ty == 'Kraav' and w < 5: continue
        oja.append(g.buffer(w / 2, cap_style='flat'))
    if oja:
        u = unary_union(VESI) if VESI else Polygon(); oja = [q for g in oja for q in polyd(g.difference(u)) if q.area > 25]
    vesi = VESI + oja + polyd(MERI); vesit = STRtree(vesi) if vesi else None
    B = majad(kast, lai, MERI); mt = STRtree([b['g'] for b in B]) if B else None
    TEED = teed(lai, mt); teet = STRtree([t[4] for t in TEED]) if TEED else None
    if B:
        liigid(B, osm, mt); moisaabi(B); uksed(B, mt, TEED, teet, vesit, osm)
    S_tabel = []; S_i = {}
    def sona(t):
        if t not in S_i: S_i[t] = len(S_tabel); S_tabel.append(t)
        return S_i[t]
    W = {t: dict(b=[], r=[], a=[], t=[], o=[]) for t in tiles}; kt = list(W); kp = STRtree([box(i * S, j * S, i * S + S, j * S + S) for i, j in kt])
    for b in B:
        if b['t'] in W: W[b['t']]['b'].append(b)
    for c, w, lvl, name, g in TEED:
        g = g.simplify(1.3 if c < 3 else 1)
        if g.length < .6: continue
        if lvl:
            m = g.interpolate(.5, normalized=True); t = (math.floor(m.x / S), math.floor(m.y / S))
            if t in W: W[t]['r'].append((c, w, lvl, name, list(g.coords)))
            continue
        for k in kp.query(g, predicate='intersects'):
            t = kt[k]
            for q in jooned(g.intersection(box(t[0] * S, t[1] * S, t[0] * S + S, t[1] * S + S))):
                if q.length > .6: W[t]['r'].append((c, w, 0, name, list(q.coords)))
    ALAD = []
    def ala(t, g, tol, m):
        for q in polyd(g if g.is_valid else shapely.make_valid(g)):
            q = q.simplify(tol)
            for r in polyd(q if q.is_valid else shapely.make_valid(q)):
                if r.area > m: ALAD.append((t, r))
    for kiht, liik, tol in KOLVIK:
        cols = ('tyyp_t',) if set(liik) != {None} else ()
        for g, *q in loe(kiht, kast, *cols):
            t = liik.get(q[0] if q else None, liik.get(None))
            if t is not None: ala(t, shapely.clip_by_rect(g if g.is_valid else shapely.make_valid(g), *kast), tol, 30)
    for g in polyd(MERI): ala(0, shapely.clip_by_rect(g, *kast), 2, 5)
    for g in VESI: ala(1, shapely.clip_by_rect(g, *kast), 1, 12)
    for g in oja:
        v = [TEED[k][4].buffer(TEED[k][1] / 2 + 1, cap_style='flat') for k in teet.query(g, predicate='dwithin', distance=12)] if teet else []
        ala(1, shapely.clip_by_rect(g.difference(unary_union(v)) if v else g, *kast), .6, 12)
    ALAD.sort(key=lambda q: KIHT[q[0]])
    for t_, g in ALAD:
        for k in kp.query(g, predicate='intersects'):
            t = kt[k]
            for q in polyd(shapely.clip_by_rect(g, t[0] * S, t[1] * S, t[0] * S + S, t[1] * S + S)):
                if q.area > 6: W[t]['a'].append((t_, q))
    PUUD = []
    for g, ty in loe('E_305_puittaimestik_p', kast, 'tyyp_t'):
        for k in range({'Salu': 4, 'Harvik': 1}.get(ty, 1)): PUUD.append((g.x + (k % 2 * 4 - 2 if ty == 'Salu' else 0), g.y + (k // 2 * 4 - 2 if ty == 'Salu' else 0)))
    for g, in loe('E_305_puittaimestik_j', kast):
        for q in jooned(g):
            n = max(1, int(q.length / 8))
            for k in range(n + 1): p = q.interpolate(k / n, normalized=True); PUUD.append((p.x, p.y))
    PUUD += [(x, z) for x, z, ty, t in osm if ty == 'node' and t.get('natural') == 'tree']
    if PUUD:                                                            # not in walls, on roads, in water or on top of another
        pq = shapely.points(np.array(PUUD)); bad = set()
        if mt: bad |= set(mt.query(pq, predicate='dwithin', distance=1.2)[0].tolist())
        if vesit: bad |= set(vesit.query(pq, predicate='intersects')[0].tolist())
        if teet:
            for a, b in zip(*teet.query(pq, predicate='dwithin', distance=6)):
                t = TEED[b]
                if t[0] in (0, 1, 2, 6) and not t[2] and t[4].distance(pq[a]) < t[1] / 2 + .3: bad.add(int(a))
        seen = set()
        for i, (x, z) in enumerate(PUUD):
            c = (round(x / 2.5), round(z / 2.5)); t = (math.floor(x / S), math.floor(z / S))
            if i in bad or c in seen or t not in W: continue
            seen.add(c); W[t]['t'].append((x, z))
    def asi(t, x, z, a=None, n=0):
        t_ = (math.floor(x / S), math.floor(z / S))
        if t_ not in W: return
        if a is None:
            a = 0; q = Point(x, z)
            if teet:
                v = [TEED[k][4] for k in teet.query(q.buffer(30))]
                if v: c = shapely.shortest_line(q, min(v, key=q.distance)).coords[-1]; a = math.degrees(math.atan2(c[0] - x, c[1] - z))
        W[t_]['o'].append((t, x, z, round(a) % 360, n))
    for x, z, ty, t in osm:
        h = t.get('highway'); am = t.get('amenity'); n = t.get('name', 0); n = 0 if n and KEELATUD.search(n) else n
        if h == 'street_lamp': asi(0, x, z)
        elif am == 'bench': asi(1, x, z)
        elif h == 'bus_stop': asi(2, x, z, None, n)
        elif h == 'crossing': asi(3, x, z)
        elif h == 'traffic_signals': asi(4, x, z)
        elif t.get('historic') in ('memorial', 'monument') and t.get('memorial') not in ('plaque', 'stolperstein') or t.get('tourism') == 'artwork' and t.get('artwork_type') not in ('mural', 'graffiti', 'mosaic', 'relief'): asi(5, x, z)
        elif t.get('leisure') == 'playground': asi(8, x, z)
        elif am in ('post_box', 'parcel_locker') or t.get('shop') == 'kiosk': asi(9, x, z)
        elif t.get('barrier') in ('gate', 'lift_gate'): asi(10, x, z)
        elif am == 'fuel': asi(12, x, z, None, n)
        elif am == 'fountain': asi(13, x, z, 0)
    for g, ty, h, n in loe('E_402_korgrajatis_p', kast, 'tyyp_t', 'korgus', 'nimetus'):
        asi(6 if ty == 'Korsten' else 7, g.x, g.y, 0, max(5, round(arv(h))))
    for g, ty in loe('E_405_piire_j', kast, 'tyyp_t'):
        m = {'Müür': 0, 'Tehissein': 1, 'Kiviaed': 2}.get(ty)
        if m is None: continue
        for q_ in jooned(g.simplify(.6)):
            c = list(q_.coords)
            for (a0, b0), (a1, b1) in zip(c, c[1:]):
                d = math.dist((a0, b0), (a1, b1)); n = max(1, math.ceil(d / 60))
                for k in range(n):
                    u = (k + .5) / n
                    if d > 1.5: asi(11, a0 + (a1 - a0) * u, b0 + (b1 - b0) * u, math.degrees(math.atan2(a1 - a0, b1 - b0)), round(d / n * 10))
    maa = maapind(*lai); meri_p = prepare; jarvu = unary_union(VESI + oja) if VESI or oja else Polygon(); prepare(jarvu); prepare(MERI)
    plokk_o = bytearray(); n_t = 0; bitid = 0; kauge = []
    for t in tiles:
        i, j = t; w = W[t]; tx, tz = i * S, j * S; ruut = box(tx, tz, tx + S, tz + S)
        vett = vesit is not None and len(vesit.query(ruut, predicate='intersects')) > 0
        n = 17 if vett and len(w['b']) > 2 else 9 if len(w['b']) > 2 or vett else 5
        xs, zs = np.meshgrid(tx + np.arange(n) * S / (n - 1), tz + np.arange(n) * S / (n - 1)); h = maa(xs, zs)
        if vett:
            sea = shapely.contains_xy(MERI, xs, zs) if not MERI.is_empty else np.zeros(xs.shape, bool)
            h = np.where(shapely.contains_xy(jarvu, xs, zs), h - 1.5, h); h = np.where(sea, -2, h)
        o = bytearray([n]); last = 0
        for v in np.round(h * 10).astype(int).ravel(): zz(o, int(v) - last); last = int(v)
        BB = sorted(w['b'], key=lambda b: b['id']); uv(o, len(BB)); last = 0
        for b in BB:
            zz(o, b['id'] - last); last = b['id']; o += bytes([K[b['k']], ST[b['s']], min(255, b['f'])]); uv(o, min(4000, round(b['H'] * 10))); uv(o, b['y'])
            fl = bool(b['st']) | bool(b['nr']) << 1 | bool(b['n']) << 2; o.append(fl)
            if b['st']: uv(o, sona(b['st']))
            if b['nr']: uv(o, sona(b['nr']))
            if b['n']: uv(o, sona(b['n']))
            uv(o, b['a']); p = list(b['g'].exterior.coords)[:-1]; uv(o, len(p)); punktid(o, p, tx, tz, .25)
            o.append(len(b['u']))
            for e, u in b['u']: uv(o, e); o.append(u)
            if b['H'] > 17: kauge.append((round(b['x']), round(b['z']), b))
        uv(o, len(w['r']))
        for c, wd, lvl, name, p in w['r']:
            p = lyhike(p, tx, tz, 1)
            o.append(c); uv(o, round(wd * 10)); zz(o, lvl); uv(o, sona(name) + 1 if name else 0); uv(o, len(p)); punktid(o, p, tx, tz, 1)
        A = []
        for ty, g in w['a']:
            rings = [lyhike(r.coords, tx, tz, 1) for r in (g.exterior, *[r for r in g.interiors if Polygon(r).area > 60][:30])]
            rings = [r for r in rings if len(r) > 2]
            if rings and len(rings[0]) > 2: A.append((ty, rings))
        uv(o, len(A))
        for ty, rings in A:
            o.append(ty); uv(o, len(rings))
            for r in rings: uv(o, len(r)); punktid(o, r, tx, tz, 1)
        uv(o, len(w['t'])); punktid(o, sorted(w['t'], key=lambda p: (round(p[1] / 8), p[0])), tx, tz, 1)
        uv(o, len(w['o']))
        for ty, x, z, a, nm in w['o']:
            o.append(ty); zz(o, round((x - tx) * 10)); zz(o, round((z - tz) * 10)); uv(o, a)
            if isinstance(nm, str) and nm: o.append(1); uv(o, sona(nm))
            elif nm: o.append(2); uv(o, int(nm))
            else: o.append(0)
        li, lj = i - bi * R, j - bj * R; plokk_o.append(li + lj * R); uv(plokk_o, len(o)); plokk_o += o; n_t += 1; bitid |= 1 << (li + lj * R)
    head = bytearray(b'E5\x01'); uv(head, len(S_tabel))
    for s in S_tabel: q = s.encode(); uv(head, len(q)); head += q
    uv(head, n_t); data = gzip.compress(bytes(head + plokk_o), 9, mtime=0)
    d = f'{valja}/b/{bi}'; os.makedirs(d, exist_ok=True); open(f'{d}/{bj}.bin', 'wb').write(data)
    nb = sum(len(W[t]['b']) for t in tiles)
    far = [[x, z, round(b['L'] / 2), round(b['A'] / max(b['L'], 1) / 2), 0, round(b['H']), 3 if b['k'] == 'korter' else 1] for x, z, b in kauge]
    far += [[round(x), round(z), 2, 2, 0, n, 4 if t == 6 else 6] for t_ in tiles for t, x, z, a, n in W[t_]['o'] if t in (6, 7) and n > 25]
    tol, suur, klass = (150, 1500000, (0, 6)) if lai_kaart else (12, 40000, (0, 1, 6))     # the map of a large part of the country is much coarser
    kaart = dict(mets=[[[round(v) for p in q.exterior.coords for v in p]] for t, g in ALAD if t == 2 for q in polyd(shapely.clip_by_rect(g.simplify(tol), *kast)) if q.area > suur],
                 vesi=[[[round(v) for p in q.exterior.coords for v in p]] for t, g in ALAD if t == 1 for q in polyd(shapely.clip_by_rect(g.simplify(tol * .7), *kast)) if q.area > suur / 5],
                 meri=[[[round(v) for p in q.exterior.coords for v in p]] for t, g in ALAD if t == 0 for q in polyd(g.simplify(tol * 1.7)) if q.area > 8000],
                 teed=[(c, name, [round(v) for p in q.coords for v in p]) for c, w, l, name, g in TEED if c in klass for q in jooned(shapely.clip_by_rect(g.simplify(tol * .8), *kast)) if q.length > 40])
    return dict(bi=bi, bj=bj, bits=bitid, baite=len(data), maju=nb, kauge=far, kaart=kaart, liigid=C.Counter(b['k'] for t in tiles for b in W[t]['b']), stiilid=C.Counter(b['s'] for t in tiles for b in W[t]['b']), ala=C.Counter(b['a'] for t in tiles for b in W[t]['b']))

if __name__ == '__main__':
    a = [q for q in sys.argv[1:]]; valja = JUUR + '/l5/andmed'
    if '-o' in a: k = a.index('-o'); valja = a[k + 1]; del a[k:k + 2]
    valik = maismaa() if a == ['koik'] else set()
    for q in a if a != ['koik'] else []:
        i0, j0, i1, j1 = map(int, q.split(',')); valik |= {(i, j) for i in range(i0, i1 + 1) for j in range(j0, j1 + 1)}
    if not valik: raise SystemExit('teisenda.py i0,j0,i1,j1 [...] [-o folder]')
    plokid = sorted({(i // R, j // R) for i, j in valik})
    shutil.rmtree(valja + '/b', ignore_errors=True); os.makedirs(valja + '/b', exist_ok=True)
    with ProcessPoolExecutor(min(3, os.cpu_count()), initializer=alusta) as ex: Q = [q for q in ex.map(plokk, [(bi, bj, {(i, j) for i in range(bi * R, bi * R + R) for j in range(bj * R, bj * R + R)} & valik, len(plokid) > 100, valja) for bi, bj in plokid], chunksize=4) if q]
    vallad, asumid, geo, linn, taisnimed = asustused()
    ala = C.Counter(); [ala.update(q['ala']) for q in Q]
    kohad = []
    for i, n in ala.items():
        if n < 15: continue
        c = oma(shapely.geometry.shape(geo[i])).representative_point(); kohad.append([asumid[i][0], round(c.x), round(c.y), n])
    json.dump(dict(v=1, r=R, linnaosad=vallad, asumid=asumid, plokid=[[q['bi'], q['bj'], base64.b64encode(q['bits'].to_bytes(32, 'little')).decode()] for q in Q]), open(valja + '/indeks.json', 'w'), ensure_ascii=False, separators=(',', ':'))
    tn = {}; teed_ = []
    for q in Q:
        for c, n, p in q['kaart']['teed']: teed_.append([c, tn.setdefault(n, len(tn)) if n else -1, p])
    print('tiles', len(valik), flush=True)
    x0 = min(q['bi'] for q in Q) * R * S; x1 = max(q['bi'] for q in Q) * R * S + R * S; z0 = min(q['bj'] for q in Q) * R * S; z1 = max(q['bj'] for q in Q) * R * S + R * S
    json.dump(dict(piir=[x0, z0, x1 - x0, z1 - z0], meri=[p for q in Q for p in q['kaart']['meri']], vesi=[p for q in Q for p in q['kaart']['vesi']], mets=[p for q in Q for p in q['kaart']['mets']], park=[],
                   tanavad=list(tn), teed=teed_, linnaosad=[], asumid=sorted(kohad, key=lambda q: -q[3])), open(valja + '/kaart.json', 'w'), ensure_ascii=False, separators=(',', ':'))
    json.dump([p for q in Q for p in q['kauge']], open(valja + '/kauge.json', 'w'), separators=(',', ':'))
    lk, ls = C.Counter(), C.Counter(); [lk.update(q['liigid']) for q in Q]; [ls.update(q['stiilid']) for q in Q]
    print('blocks', len(Q), 'houses', sum(q['maju'] for q in Q), 'bytes', sum(q['baite'] for q in Q), 'index', os.path.getsize(valja + '/indeks.json'), 'map', os.path.getsize(valja + '/kaart.json'))
    print(dict(lk.most_common())); print(dict(ls.most_common()))
