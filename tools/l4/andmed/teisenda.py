#!/usr/bin/env python3
# Raw layers -> l4/andmed. teisenda.py [i0,j0,i1,j1 ...]: only these tile boxes, without arguments the whole city.
import collections as C, json, math, os, re, shutil, sys, warnings
import numpy as np, shapely, shapely.ops
from shapely import STRtree, box, prepare
from shapely.geometry import LineString, MultiPolygon, Point, Polygon, shape
from shapely.geometry.polygon import orient
from shapely.ops import linemerge, transform, unary_union
from pyproj import Transformer
from reeglid import *
warnings.filterwarnings('ignore')
SIIN = os.path.dirname(os.path.abspath(__file__)); T = os.environ.get('TOORED', SIIN + '/../../../../../toored'); VALJA = SIIN + '/../../../l4/andmed'
X0, Y0, S = 542000, 6588000, 256
P2 = C.Counter(); MAHA = C.defaultdict(C.Counter); PAR = C.defaultdict(C.Counter)
def lae(n): f = f'{T}/{n}.json'; return json.load(open(f)) if os.path.exists(f) else (print('  puudub', n) or [])
def oma(g): return shapely.transform(g, lambda c: np.column_stack([c[:, 0] - X0, Y0 - c[:, 1]]))   # to x, z; mirrors, so rings turn round
def kuju(f): return oma(shapely.force_2d(shape(f['geometry'])))
tr = Transformer.from_crs(4326, 3301, always_xy=True)
def ll(lon, lat): e, n = tr.transform(lon, lat); return e - X0, Y0 - n
def liin(geo): e, n = tr.transform([q['lon'] for q in geo], [q['lat'] for q in geo]); return [(a - X0, Y0 - b) for a, b in zip(e, n)]
def osm(n, *mm): return [e for m in (mm or [n]) for e in lae('osm_' + m)]
def koht(e):
    c = e if 'lat' in e else e.get('center'); return ll(c['lon'], c['lat']) if c else None
def polyd(g):
    if g.is_empty: return []
    if g.geom_type == 'Polygon': return [g]
    return [p for q in getattr(g, 'geoms', []) for p in polyd(q)]
def jooned(g):
    if g.is_empty: return []
    if g.geom_type == 'LineString': return [g]
    return [p for q in getattr(g, 'geoms', []) for p in jooned(q)]
def alad_osm(els):
    for e in els:
        if e['type'] == 'way' and len(e.get('geometry', [])) > 3 and e['geometry'][0] == e['geometry'][-1]: yield e['tags'], shapely.make_valid(Polygon(liin(e['geometry'])))
        if e['type'] == 'relation':
            o = [LineString(liin([q for q in m['geometry'] if q])) for m in e.get('members', []) if m.get('role') == 'outer' and m.get('geometry')]; i = [LineString(liin([q for q in m['geometry'] if q])) for m in e.get('members', []) if m.get('role') == 'inner' and m.get('geometry')]
            g = unary_union(list(shapely.polygonize(o).geoms)) if o else None
            if g is not None and not g.is_empty:
                if i: g = g.difference(unary_union(list(shapely.polygonize(i).geoms)))
                yield e['tags'], g

# ---------- borders
print('borders')
LINNAOSAD, piirid, ASUMID, asumg = [], [], [], []
for f in lae('asustus'):
    p = f['properties']; 
    if p['omavalitsus'] == 'Tallinn' and p['tyyp'] == 'linnaosa': LINNAOSAD.append(p['asustusyksus'].replace(' linnaosa', '').replace('Kesklinna', 'Kesklinn').replace('Põhja-Tallinna', 'Põhja-Tallinn')); piirid.append(shapely.make_valid(kuju(f)))
LINN = unary_union(piirid); RIBA = LINN.buffer(500); prepare(LINN); prepare(RIBA)
VALIS = len(LINNAOSAD); LINNAOSAD.append('Linna taga')
for t, g in alad_osm([e for e in osm('asum') if e['tags'].get('admin_level') == '10']):
    c = g.representative_point(); d = next((i for i, q in enumerate(piirid) if q.contains(c)), None)
    if d is not None: ASUMID.append([t['name'], d]); asumg.append(g)
for f in lae('asustus'):
    p = f['properties']
    if p['omavalitsus'] == 'Tallinn': continue
    g = shape(f['geometry'])
    b = g.bounds
    if b[2] < X0 - 13000 or b[0] > X0 + 14000 or b[3] < Y0 - 10000 or b[1] > Y0 + 20000: continue
    g = shapely.make_valid(oma(g))
    if g.intersects(RIBA): ASUMID.append([re.sub(r' (küla|alevik|alev|linn)$', '', p['asustusyksus']), VALIS]); asumg.append(g)
asumt = STRtree(asumg); piirt = STRtree(piirid)
def asum(x, z):
    q = Point(x, z); i = [k for k in asumt.query(q) if asumg[k].contains(q)]
    return int(min(i, key=lambda k: ASUMID[k][1] == VALIS)) if i else int(asumt.nearest(q))
def linnaosa(x, z):
    q = Point(x, z); return next((int(i) for i in piirt.query(q) if piirid[i].contains(q)), VALIS)
a = LINN.buffer(420); ikka = []
for i in range(-60, 60):
    for j in range(-90, 50):
        if a.intersects(box(i * S, j * S, i * S + S, j * S + S)): ikka.append((i, j))
KOIK = set(ikka); VALIK = KOIK
if len(sys.argv) > 1:
    VALIK = set()
    for q in sys.argv[1:]:
        i0, j0, i1, j1 = map(int, q.split(',')); VALIK |= {(i, j) for i in range(i0, i1 + 1) for j in range(j0, j1 + 1)} & KOIK
ALA = unary_union([box(i * S, j * S, i * S + S, j * S + S) for i, j in VALIK]); prepare(ALA); LAIEM = ALA.buffer(120); prepare(LAIEM)
print('tiles', len(VALIK), 'of', len(KOIK), 'asumid', len(ASUMID))
def ruut(x, z): return math.floor(x / S), math.floor(z / S)
def sees(g): return LAIEM.intersects(g)

# corrections by hand: maa [grid x, grid z (16 m steps), old, new] in decimetres, puud boxes without map trees, sillutis points in ponds that are really paving
# nimetud: houses, nimetud_kohad: places [x, z] whose name is or holds a private person's name or an event. Only ids here, never the names. New OSM data brings new names: read them all again
KASI = json.load(open(SIIN + '/kasitsi.json')); NIMETUD = set(KASI['nimetud'])
KEELATUD = re.compile(r'''www\.|https?:|@|\w\.(ee|com|org|net|eu|lv|fi|ru|app|io)\b|\d[\d ]{5,}\d|\bFIE\b|\b(dr|prof)\.? |notar|advokaa|vandetõlk|loomaarst|permanently closed|\|''', re.I)
def avalik(n): return 0 if not n or KEELATUD.search(n) else n

# ---------- water
print('water')
meri = [g for g in map(kuju, lae('201_meri_a')) if sees(g)]; jarv = [g for g in map(kuju, lae('202_seisuveekogu_a')) if sees(g)]; jogi = [g for g in map(kuju, lae('203_vooluveekogu_a')) if sees(g)]
kuiv = [g for g in jarv if any(g.contains(Point(q)) for q in KASI['sillutis'])]; jarv = [g for g in jarv if not any(g is q for q in kuiv)]
MERI = unary_union([shapely.make_valid(g) for g in meri]).intersection(LAIEM) if meri else Polygon(); VESI = jarv + jogi
LAIUS = {10: 1.5, 20: 3, 30: 5, 40: 7}; oja = []                       # width classes of the register; 50 has its own outline, 60 runs in a pipe
for f in lae('203_vooluveekogu_j'):
    p = f['properties']
    if p['laius'] not in LAIUS or p['telje_tyyp_tekst'].startswith('Maa-alune') or p['tyyp_tekst'] == 'Kraav' and p['laius'] < 30: continue
    g = kuju(f)
    if sees(g): oja.append(g.buffer(LAIUS[p['laius']] / 2, cap_style='flat'))
jogiu = unary_union(jogi + jarv); oja = [q for g in oja for q in polyd(g.difference(jogiu)) if q.area > 15]; VESI += oja
vesit = STRtree(VESI); merit = STRtree(polyd(MERI))
def markv(g): return len(merit.query(g, predicate='intersects')) or len(vesit.query(g, predicate='intersects'))

# ---------- ground
print('ground')
d = np.load(f'{T}/dtm.npz'); DTM = d['a']; DX, DY, R = float(d['x0']) - X0, Y0 - float(d['y0']), float(d['r'])
def maa(x, z):
    u, v = (np.asarray(x, float) - DX) / R - .5, (np.asarray(z, float) - DY) / R - .5; i, j = np.floor(u).astype(int), np.floor(v).astype(int); fu, fv = u - i, v - j
    q = np.zeros(np.shape(u)); w = np.zeros(np.shape(u))
    for a in (0, 1):
        for b in (0, 1):
            jj, ii = j + b, i + a; ok = (jj >= 0) & (jj < DTM.shape[0]) & (ii >= 0) & (ii < DTM.shape[1]); h = np.where(ok, DTM[np.clip(jj, 0, DTM.shape[0] - 1), np.clip(ii, 0, DTM.shape[1] - 1)], np.nan)
            k = (fu if a else 1 - fu) * (fv if b else 1 - fv); m = ~np.isnan(h); q += np.where(m, h * k, 0); w += np.where(m, k, 0)
    return np.where(w > .01, q / np.maximum(w, .01), 0)

# ---------- houses
print('houses')
HOLE = re.compile(r'\b(tn|tänav|mnt|maantee|pst|puiestee|tee|põik|pl|plats|väljak|käik)\b\.?')
LYH = [(r'\btänav$', 'tn'), (r'\bmaantee$', 'mnt'), (r'\bpuiestee$', 'pst'), (r'\bväljak$', 'väljak')]
def tnimi(s):
    s = (s or '').strip()
    for a, b in LYH: s = re.sub(a, b, s)
    return s
def aadress(s):
    q = (s or '').split('//')[0].strip(); m = re.match(r'^(.*?)\s+(\d+[a-zA-Z]?(?:/\d+[a-zA-Z]?)*(?:[-–]\d+)?)$', q); return (tnimi(m[1]), m[2]) if m else (tnimi(q), 0)
ehr = {f['properties']['etak_id']: f['properties'] for f in lae('ehr')}
B, ALLIKAS = [], C.Counter()
for f in lae('hooned'):
    p = f['properties']; g0 = shape(f['geometry']); c = g0.centroid; x, z = c.x - X0, Y0 - c.y; t = ruut(x, z)
    if t not in VALIK: continue
    lo = linnaosa(x, z); ALLIKAS[lo] += 1
    if p['tyyp_tekst'] == 'Vundament': MAHA[lo]['foundation only'] += 1; continue
    g = oma(shapely.force_2d(g0))
    if not g.is_valid: PAR[lo]['self-crossing, repaired'] += 1; q = polyd(shapely.make_valid(g)); g = max(q, key=lambda k: k.area)
    if g.area < 4: MAHA[lo]['under 4 m2'] += 1; continue
    for r in g.interiors:                                        # a courtyard gets a 3 m gateway through the nearest wing, so the outline stays one ring and one can walk in
        h = Polygon(r)
        if h.area < 50: PAR[lo]['light shaft filled'] += 1; continue
        a, b = shapely.shortest_line(g.exterior, r).coords; w = LineString([(a[0] - (b[0] - a[0]) * .2, a[1] - (b[1] - a[1]) * .2), (b[0] + (b[0] - a[0]) * .2, b[1] + (b[1] - a[1]) * .2)]).buffer(1.5, cap_style='flat')
        q = polyd(Polygon(g.exterior, [r]).difference(w)); q = max(q, key=lambda k: k.area)
        if q.area > g.area * .75 and not q.interiors: g = q; PAR[lo]['courtyard opened with a gateway'] += 1
        elif len(g.interiors) == 1: PAR[lo]['courtyard filled'] += 1
    if g.interiors:
        q = g
        for r in sorted(g.interiors, key=lambda k: -Polygon(k).area):
            if Polygon(r).area < 50: continue
            a, b = shapely.shortest_line(q.exterior, r).coords; w = LineString([(a[0] - (b[0] - a[0]) * .2, a[1] - (b[1] - a[1]) * .2), (b[0] + (b[0] - a[0]) * .2, b[1] + (b[1] - a[1]) * .2)]).buffer(1.5, cap_style='flat'); k = max(polyd(q.difference(w)), key=lambda k: k.area)
            if k.area > q.area * .75: q = k
        g = Polygon(q.exterior)
    s = g.simplify(.2)
    pt = [(round(a * 10) / 10, round(b * 10) / 10) for a, b in s.exterior.coords[:-1]]; pt = [q for i, q in enumerate(pt) if q != pt[i - 1]]
    s = Polygon(pt) if len(pt) > 2 else None
    if s is None or not s.is_valid or s.area < 3:
        PAR[lo]['crossed after rounding, repaired'] += 1; q = polyd(shapely.make_valid(s).buffer(0)) if s is not None else []
        s = max(q, key=lambda k: k.area) if q else g.minimum_rotated_rectangle
        s = Polygon([(round(a * 10) / 10, round(b * 10) / 10) for a, b in s.exterior.coords])
        if not s.is_valid or s.area < 3: s = Polygon([(round(a * 10) / 10, round(b * 10) / 10) for a, b in g.minimum_rotated_rectangle.exterior.coords])
        if not s.is_valid or s.area < 3: MAHA[lo]['flat after rounding'] += 1; continue
    s = orient(s, 1)                                             # x right, z down: counter-clockwise in (x, z) is clockwise with north up
    e = ehr.get(p['etak_id'], {}); B.append(dict(id=p['etak_id'], g=s, x=x, z=z, t=t, lo=lo, A=s.area, p=p, e=e))
MAJAD = [b['g'] for b in B]; mt = STRtree(MAJAD); print(len(B))

# names of places from OpenStreetMap
def leia(x, z, r=0):
    q = Point(x, z); i = [int(k) for k in mt.query(q.buffer(r) if r else q, predicate='intersects')]; return min(i, key=lambda k: MAJAD[k].distance(q)) if i else None
JARJ = ['place_of_worship', 'theatre', 'cinema', 'townhall', 'hospital', 'university', 'school', 'college', 'kindergarten', 'library', 'bus_station', 'ferry_terminal', 'fuel', 'nightclub', 'bar', 'pub', 'restaurant', 'cafe', 'fast_food', 'bank', 'clinic', 'police', 'embassy']
for b in B: b['on'] = []
for e in osm('majad'):
    c = koht(e)
    if not c or not LAIEM.contains(Point(c)): continue
    t = e['tags']; i = None; m = re.search(r'\d+', t.get('maaamet:ETAK', ''))
    i = leia(*c)
    if i is not None: B[i]['osm'] = t if len(t) > len(B[i].get('osm', {})) else B[i]['osm']
for n in 'building amenity shop tourism leisure historic healthcare craft office'.split():
    for e in osm('nimed_' + n):
        c = koht(e); t = e['tags']
        if not c or t.get('disused') or not LAIEM.contains(Point(c)): continue
        a = t.get('amenity')
        if a in ('parking', 'parking_space', 'bicycle_rental', 'charging_station', 'vending_machine', 'parcel_locker', 'atm', 'car_sharing', 'bench', 'recycling', 'toilets', 'fountain', 'shelter', 'waste_basket') or t.get('highway') or t.get('leisure') in ('park', 'pitch', 'playground', 'garden', 'marina', 'nature_reserve', 'stadium', 'track', 'golf_course', 'dog_park') or t.get('historic') in ('memorial', 'district', 'boundary_stone', 'wayside_cross') or t.get('tourism') in ('artwork', 'information', 'viewpoint', 'attraction') and n != 'building': continue
        i = leia(*c)
        if i is None: continue
        w = e['type'] != 'node'; r = JARJ.index(a) if a in JARJ else 24 if n == 'shop' else 26 if t.get('tourism') else 40 if n == 'office' else 30
        B[i]['on'].append((0 if n == 'building' and w else 1 if w else 2, r, t['name'], a or '', n))

# year guess from the neighbours of the same kind when the register has none
print('kinds')
def arv(v):
    try: return float(v)
    except (TypeError, ValueError): return 0
osad = C.Counter()
for b in B: osad[(b['e'].get('ehr_gid') or str(b['id'])).split('-')[0]] += b['A']
for b in B:
    p, e, A = b['p'], b['e'], b['A']; H = arv(p['korgus_m']); H2 = arv(e.get('korgus')); f = int(arv(e.get('max_korruste_arv'))); o = b.get('osm', {}); of = int(arv(o.get('building:levels')))
    kood = (e.get('kaos_kood_peamine') or '')[:5]; nim = (e.get('nimetus') or '').lower(); ty = p['tyyp_tekst']
    if not H and 2 < H2 < 130: H = H2
    if not H and arv(o.get('height')): H = arv(o['height'])
    if abs(H2 - H) < 1.2 and H2: H = H2
    gid = (e.get('ehr_gid') or '').split('-')[0]; yy = arv(e.get('esmane_kasutus')); net = arv(e.get('suletud_netopind')); b['reg'] = (f, H2, net)
    if H and liiga_madal(yy, not yy and (gid >= '1208' or e.get('seisund') == 'Püstitamisel'), f, H, H2, net, A, osad[gid]): PAR[b['lo']]['measured while being built, height from the register'] += 1; H = H2; b['fix'] = 'madal'; b.update({'Y': 2022} if not yy and b['id'] > 7000000 else {})
    b['a'] = asum(b['x'], b['z']); small = ty.startswith('Kõrval') or ty == 'Vare'
    if not f: f = of
    if H and f and f > 1 and f * 2.2 > H + 1.5: PAR[b['lo']]['floors cut to fit the height'] += 1; f = max(1, int(H / 2.7))
    if not f: f = 1 if small or H < 6 else max(1, round((H - 2) / 3.1)) if H else (1 if A < 60 else 2)
    if b['id'] in KORGUS_KASITSI: f, H = KORGUS_KASITSI[b['id']]; b['fix'] = 'kasitsi'
    if not H: PAR[b['lo']]['height guessed'] += 1; H = 2.6 if small and A < 60 else 4 if small else f * 3 + (2.5 if A < 400 else 1)
    if ty == 'Vare': f = max(1, round(H / 5)); H = min(H, 25)
    H = max(H, 2.2); b['on'].sort(); a = next((q[3] for q in b['on'] if q[3] and (q[0] < 2 or len(b['on']) < 4)), None)
    b['k'] = KASITSI.get(b['id']) or kind(kood, nim, ty, A, f, H, o.get('building'), a if a else o.get('amenity'), ASUMID[b['a']][0])
    if b['k'] in ELU and H / f > 6: f = max(1, min(round((H - 2) / 3), b['reg'][0] + 1 if b['reg'][0] else 99))      # high roofs and half cellars: never more than one floor over the register
    if b['k'] == 'garaaz' and A < 60 or b['k'] == 'kuur': f = min(f, 2)
    if b['k'] == 'kuur' and H > (6.5 if A > 40 else 4.5): H = 4.5 if A > 40 else 3.2; PAR[b['lo']]['shed too high, lowered'] += 1
    if b['k'] == 'garaaz' and A < 130 and H > 6.5: H = 5
    if ASUMID[b['a']][0] == 'Vanalinn' and b['k'] == 'muu' and f == 1: f = max(1, round((H - 2) / 3.4))
    b.update(f=min(f, 60), H=H, y=int(arv(e.get('esmane_kasutus'))))
    if not 1200 < b['y'] < 2028: b['y'] = 0
vl = [b for b in B if ASUMID[b['a']][0] == 'Vanalinn' and b['A'] > 60]; vt = STRtree([Point(b['x'], b['z']) for b in vl]); korg = [b['H'] for b in vl]
for b in B:
    v = ASUMID[b['a']][0] == 'Vanalinn'; n = [korg[i] for i in vt.query(Point(b['x'], b['z']).buffer(45)) if vl[i] is not b] if v else []; n = float(np.median(n)) if len(n) > 2 else 0; (f, H2, net) = b['reg']
    if b['p']['tyyp_tekst'] == 'Vare' or 'fix' in b: continue
    h = liiga_korge(b['k'], f, b['H'], H2, net, b['A'], v, n)
    if not f and v and b['k'] not in KORGE_OK and b['A'] < 120 and n and b['H'] > max(20, n * 1.7): f = min(b['f'], 2); h = f * 3.2 + 2
    if h and h < b['H'] - 1: b['H'] = h; b['f'] = f; b['fix'] = 'korge'; PAR[b['lo']]['laser hit a tower, trees or the next house, lowered'] += 1
for grp in ({'korter'}, {'eramu', 'ridaelamu'}, None):
    q = [b for b in B if grp is None or b['k'] in grp]; w = [b for b in q if b['y']]
    if not w: continue
    t = STRtree([Point(b['x'], b['z']) for b in w])
    for b in q:
        if b['y']: b['Y'] = b['y']; continue
        if 'Y' in b: continue
        i = t.query(Point(b['x'], b['z']).buffer(250)); i = sorted(i, key=lambda k: math.hypot(w[k]['x'] - b['x'], w[k]['z'] - b['z']) + 40 * abs(w[k]['f'] - b['f']))[:7]
        b['Y'] = int(np.median([w[k]['y'] for k in i])) if len(i) else 1975
def kivine(b): return re.search(r'brick|stone|concrete|plaster', b.get('osm', {}).get('building:material', '')) is not None
for b in B:
    r = b['g'].minimum_rotated_rectangle; c = list(r.exterior.coords); l1, l2 = math.dist(c[0], c[1]), math.dist(c[1], c[2]); b['L'] = max(l1, l2); b['W'] = min(l1, l2); b['ob'] = c
    y = AASTA.get(' '.join(map(str, aadress(b['p']['ads_lahiaadress'])))) if b['p']['tyyp_tekst'].startswith('Elu') else None
    if y: b['y'] = b['Y'] = y; PAR[b['lo']]['year from the city inventory'] += 1
    y = aasta(b['Y'], b['k'], b['f'], b['A'], ASUMID[b['a']][0])
    if y != b['Y'] and b['y']: b['y'] = 0; PAR[b['lo']]['filler year taken out'] += 1
    nm = next((q[2] for q in b['on'] if not (q[4] == 'office' and b['k'] not in ('kontor', 'avalik'))), 0)
    if nm and len(set(q[2] for q in b['on'])) > 6 and b['on'][0][0] == 2: nm = 0
    uus, valjast = nimest(b['k'], NIMI.get(b['id'], nm) or '', b['f'], b['A']) if b['id'] not in KASITSI else (b['k'], False); enne = b['k']; uus = LIIK_KASITSI.get(b['id'], uus)
    if uus != enne: PAR[b['lo']]['kind from the name'] += 1; b['k'] = uus
    b['Y'] = y; S_ = lambda k: stiil(k, b['Y'], b['f'], b['A'], ASUMID[b['a']][0], b['H'], (b['e'].get('nimetus') or '').lower(), kivine(b), b['p']['tyyp_tekst'], b['L'], LINNAOSAD[b['lo']]); b['s'] = S_(enne)
    if valjast and b['s'] != 'paekivi': b['s'] = S_(uus)
    b['s0'] = b['s']; b['s'] = STIIL_KASITSI.get(b['id'], b['s'])        # s0: the doors stay where they were
    b['st'], b['nr'] = aadress(b['p']['ads_lahiaadress'] or (b['e'].get('taisaadress') or '').split(', ')[-1] if b['p']['ads_lahiaadress'] else '')
    b['n'] = NIMI.get(b['id'], 0 if b['id'] in NIMETUD else avalik(nm)); m = (b['p']['ads_lahiaadress'] or '').split('//')[1:]; b['muu'] = ', '.join(' '.join(map(str, a)) for a in map(aadress, m[:3]) if a[1])

# ---------- roads
print('roads')
TEED = []; PEATEE = {'Põhimaantee', 'Tugimaantee', 'Kõrvalmaantee', 'Ramp või ühendustee'}
sillad = [g for f in lae('505_liikluskorralduslik_rajatis_ka') if f['properties']['tyyp_tekst'] == 'Sild' for g in [kuju(f)] if sees(g)]; st_ = STRtree(sillad)
for f in lae('501_tee_j'):
    p = f['properties']; g = kuju(f)
    if not LAIEM.intersects(g): continue
    ty, th = p['tyyp_tekst'], p['tahtsus_tekst']; w = p['laius']
    c = 0 if ty in PEATEE or th == 'Põhitänav' else 3 if th == 'Jalgtänav' or ty in ('Kergliiklustee', 'Rada') else 2 if th == 'Kvartalisisene tänav' or ty == 'Muu tee' else 1
    if ty == 'Kõrvalmaantee' and (w or 6) < 7: c = 1
    if not w: w = 1.6 if p['teekate_tekst'] == 'Pinnas' else 2.4 if c == 3 else 4
    if ty == 'Rada' and p['teekate_tekst'] == 'Pinnas' and w > 2: w = 1.6
    q = (p['a_tasand'] or 0, p['l_tasand'] or 0); l = -1 if min(q) < 0 else max(q)
    if l == 0 and any(sillad[k].intersection(g).length > .6 * g.length for k in st_.query(g)): l = 1
    TEED.append((c, round(w * 10), l, tnimi(p['ads_nimetus'] or p['nimetus'] or '') if c != 3 or th == 'Jalgtänav' or p['nimetus'] else '', g))
for e in osm('roopad'):
    t = e['tags']; q = liin(e.get('geometry', []))
    if len(q) < 2: continue
    g = LineString(q)
    if not LAIEM.intersects(g): continue
    l = int(arv(t.get('layer')) or (1 if t.get('bridge') else -1 if t.get('tunnel') else 0))
    if not (t.get('bridge') or t.get('tunnel')): l = 0
    if t.get('railway') == 'tram': TEED.append((5, 26, max(-1, l), '', g))
    elif t.get('railway') in ('rail', 'light_rail'): TEED.append((6, 32, max(-1, l), '', g))
    elif t.get('highway') == 'steps': TEED.append((4, round(10 * (arv(t.get('width')) or 2)), max(-1, l), '', g))
if not any(t[0] == 6 for t in TEED):
    for f in lae('502_roobastee_j'):
        g = kuju(f)
        if LAIEM.intersects(g): TEED.append((5, 26, 0, '', g) if f['properties']['tyyp_tekst'] == 'Trammitee' else (6, 32, 0, '', g))
# where the map crosses open water on the level, the crossing itself becomes a bridge (3 m longer at both ends)
suurvesi = [g for g in jarv + jogi if g.area > 60] + polyd(MERI); svt = STRtree(suurvesi); uus = []
for c, w, l, n, g in TEED:
    v = [suurvesi[k] for k in svt.query(g, predicate='intersects')] if not l else []
    m = [s for s in jooned(g.intersection(unary_union(v)))] if v else []; m = [s for s in m if s.length > 1.5]
    if not m: uus.append((c, w, l, n, g)); continue
    iv = []
    for s in m: a, b = sorted((g.project(Point(s.coords[0])), g.project(Point(s.coords[-1])))); iv.append([max(0, a - 3), min(g.length, b + 3)])
    iv.sort(); o = [iv[0]]
    for a, b in iv[1:]:
        if a <= o[-1][1] + 4: o[-1][1] = max(b, o[-1][1])
        else: o.append([a, b])
    at = 0
    for a, b in o:
        if a - at > .5: uus.append((c, w, 0, n, shapely.ops.substring(g, at, a)))
        else: a = at
        uus.append((c, w, 1, n, shapely.ops.substring(g, a, b))); at = b; P2['crossings of water made bridges'] += 1
    if g.length - at > .5: uus.append((c, w, 0, n, shapely.ops.substring(g, at, g.length)))
TEED = [t for t in uus if t[4].length > .05 and t[4].geom_type == 'LineString']
teet = STRtree([t[4] for t in TEED]); nimega = C.defaultdict(list)
for i, t in enumerate(TEED):
    if t[3] and t[0] < 4: nimega[t[3]].append(i)
nimt = {n: (STRtree([TEED[i][4] for i in v]), v) for n, v in nimega.items()}
def lahim(q, tn, r=70):                                          # nearest road: of the house's own street first, then anything one can drive, then paths
    if tn in nimt:
        t, v = nimt[tn]; k = t.nearest(q); g = TEED[v[k]][4]
        if g.distance(q) < r: return g, TEED[v[k]]
    b = None
    for k in teet.query(q.buffer(r)):
        t = TEED[k]
        if t[0] > 3 or t[2]: continue
        d = t[4].distance(q) + (0, 0, 4, 14)[t[0]]
        if b is None or d < b[0]: b = (d, t)
    return (b[1][4], b[1]) if b else (None, None)

# ---------- doors
print('doors')
sissep = C.defaultdict(list)
for e in osm('uksed'):
    x, z = ll(e['lon'], e['lat'])
    if not LAIEM.contains(Point(x, z)) or e['tags']['entrance'] in ('garage', 'emergency', 'exit', 'window'): continue
    i = leia(x, z, 1.6)
    if i is not None: sissep[i].append((x, z, e['tags']['entrance']))
def vaba(i, x, z, nx, nz, r):
    q = Point(x + nx * r, z + nz * r); return not any(k != i and MAJAD[k].distance(q) < .25 for k in mt.query(q.buffer(.3))) and not MAJAD[i].contains(q)
def uksed(i, b):
    c = list(b['g'].exterior.coords); E = []
    for (x0, z0), (x1, z1) in zip(c, c[1:]):
        l = math.dist((x0, z0), (x1, z1)); nx, nz = (z1 - z0) / l, -(x1 - x0) / l; E.append((x0, z0, x1, z1, l, nx, nz))
    out = []
    for x, z, kd in sorted(sissep.get(i, []), key=lambda q: {'main': 0, 'yes': 1, 'staircase': 1, 'shop': 1}.get(q[2], 2))[:14]:
        best = None
        for x0, z0, x1, z1, l, nx, nz in E:
            if l < 1: continue
            u = max(min(.7, l / 2), min(l - min(.7, l / 2), ((x - x0) * (x1 - x0) + (z - z0) * (z1 - z0)) / l)); px, pz = x0 + (x1 - x0) * u / l, z0 + (z1 - z0) * u / l; d = math.dist((x, z), (px, pz))
            if (best is None or d < best[0]) and d < 2.5 and vaba(i, px, pz, nx, nz, .8): best = (d, px, pz, nx, nz)
        if best and all(math.dist(best[1:3], q[:2]) > 2 for q in out): out.append(best[1:])
    if out: PAR[b['lo']]['door from OSM'] += 1; return out
    q = Point(b['x'], b['z']); g, te = lahim(q, b['st'])
    tk = b['k'] == 'korter' and b['s0'] in ('hrustsovka', 'paneel9', 'paneel16', 'tellis', 'uuskorter', 'stalin') and b['L'] > 24
    if tk:                                                       # staircases open to the yard road of the block
        y = [TEED[k] for k in teet.query(b['g'].buffer(28)) if TEED[k][0] == 2 and not TEED[k][2] and TEED[k][4].distance(b['g']) < 28]
        if y: te = min(y, key=lambda t: t[4].distance(b['g'])); g = te[4]
    def hinne(e, u):
        x0, z0, x1, z1, l, nx, nz = e; px, pz = x0 + (x1 - x0) * u, z0 + (z1 - z0) * u
        if g is None: return px, pz, l
        n = shapely.shortest_line(Point(px, pz), g).coords[-1]; dx, dz = n[0] - px, n[1] - pz; d = math.hypot(dx, dz) or .01; return px, pz, -d + 9 * (dx * nx + dz * nz) / d + min(l, 12) * .35
    best = None
    for r in (1.6, 1, .5):
        for e in E:
            if e[4] < (1.2 if r > 1 else .9): continue
            for u in ((.5,) if e[4] < 5 else (.5, .25, .75)):
                px, pz, h = hinne(e, u); h -= abs(u - .5) * 3
                if (best is None or h > best[0]) and vaba(i, px, pz, e[5], e[6], r) and not markv(Point(px + e[5] * r, pz + e[6] * r)): best = (h, px, pz, e[5], e[6], e)
        if best: break
    if not best:
        PAR[b['lo']]['no free wall, door on the least covered one'] += 1; e = max(E, key=lambda e: (vaba(i, (e[0] + e[2]) / 2, (e[1] + e[3]) / 2, e[5], e[6], .3), e[4])); return [((e[0] + e[2]) / 2, (e[1] + e[3]) / 2, e[5], e[6])]
    out = [best[1:5]]
    if tk:
        e = best[5]; vs = (best[1], best[2]); D = []             # all walls that look the same way as the chosen one
        for f in E:
            if f[5] * e[5] + f[6] * e[6] > .97 and f[4] > 2.5: D.append(f)
        D = D or [e]; ax, az = -e[6], e[5]; pr = lambda x, z: x * ax + z * az; lo = min(min(pr(f[0], f[1]), pr(f[2], f[3])) for f in D); hi = max(max(pr(f[0], f[1]), pr(f[2], f[3])) for f in D); n = max(1, round((hi - lo) / (15.5 if b['f'] == 5 and b['s0'] == 'paneel9' else TREPIKODA.get(b['s0'], 14)))); o = []
        for k in range(n):
            at = lo + (hi - lo) * (k + .5) / n; bst = None
            for f in D:
                a, c_ = pr(f[0], f[1]), pr(f[2], f[3])
                if a == c_: continue
                u = (at - a) / (c_ - a); m = 1 / f[4]; u2 = max(m, min(1 - m, u)); px, pz = f[0] + (f[2] - f[0]) * u2, f[1] + (f[3] - f[1]) * u2; d = abs(u - u2) * f[4]
                if d < 5 and (bst is None or d < bst[0]) and vaba(i, px, pz, f[5], f[6], 1): bst = (d, px, pz, f[5], f[6])
            if bst and all(math.dist(bst[1:3], q[:2]) > 5 for q in o): o.append(bst[1:])
        if o: out = o
    return out
for i, b in enumerate(B): b['u'] = uksed(i, b)

# ---------- land cover, in drawing order: a later one lies on top of an earlier one
print('land')
KIHT = {8: 0, 3: 1, 10: 2, 9: 3, 11: 4, 2: 5, 12: 6, 4: 7, 5: 8, 6: 9, 7: 10, 13: 11, 1: 12, 0: 13}
ALAD = []
def ala(t, g, s=.6, m=20):
    for q in polyd(shapely.make_valid(g) if not g.is_valid else g):
        if sees(q):
            q = q.simplify(max(s, {3: 1.2, 2: 1.5, 10: 1.2, 9: 1.2, 12: 1.5, 11: 1.5, 5: .5, 1: .6}.get(t, s)))
            for r in polyd(q if q.is_valid else shapely.make_valid(q)):
                if r.area > m: ALAD.append((t, r))
for n, m in {'301_muu_kolvik_a': {'Haljasala': 3, 'Jäätmaa': 9}, '302_ou_a': {'Eraõu': 10, 'Tootmisõu': 9}, '303_haritav_maa_a': {None: 11}, '304_lage_a': {'Muu lage': 3, 'Rohumaa': 3, 'Liivane ala': 4, 'Klibune ala': 4}, '305_puittaimestik_a': {'Mets': 2, 'Põõsastik': 3}, '306_margala_a': {None: 12}, '306_margala_ka': {None: 12}, '307_turbavali_a': {None: 12},
             '301_muu_kolvik_ka': {'Kalmistu': 8, 'Karjäär': 9}, '501_tee_a': {'Parkla': 6, 'Muu': 5, 'Liiklusala': 5, 'Sport': 7, 'Jalakäijate ala': 5, 'Täitmata': 5, 'Lennurada': 13, 'Bussijaam': 5}}.items():
    for f in lae(n):
        t = m.get(f['properties'].get('tyyp_tekst'), m.get(None))
        if t is not None: ala(t, kuju(f))
olemas = {t: unary_union([g for q, g in ALAD if q == t]) for t in (6, 7, 8)}
for tg, g in alad_osm(osm('alad', 'alad_n', 'alad_l', 'alad_u', 'alad_p')):
    if not sees(g): continue
    t = 7 if tg.get('leisure') in ('pitch', 'track') else 6 if tg.get('amenity') == 'parking' and tg.get('parking', 'surface') == 'surface' else 8 if tg.get('landuse') == 'cemetery' or tg.get('amenity') == 'grave_yard' else 5 if tg.get('place') == 'square' or tg.get('highway') == 'pedestrian' else 4 if tg.get('natural') in ('beach', 'sand') else None
    if t is None or (t == 5 and tg.get('place') == 'square' and g.area > 30000): continue
    if t in olemas: g = g.difference(olemas[t])
    if t == 4: g = g.difference(MERI)
    ala(t, g, .5, 20)
for g in polyd(MERI): ala(0, g, .5, 5)
for g in kuiv: ala(5, g, .3, 5)
for g in jarv + jogi: ala(1, g, .4, 10)
for g in oja:                                                    # streams go through pipes under roads
    v = [TEED[k][4].buffer(TEED[k][1] / 20 + 1, cap_style='flat') for k in teet.query(g, predicate='dwithin', distance=12)]
    ala(1, g.difference(unary_union(v)) if v else g, .3, 10)
ALAD.sort(key=lambda q: KIHT[q[0]])

# ---------- single trees and things
print('things')
PUUD = []; ot = STRtree(MAJAD)
def puu(x, z):
    q = Point(x, z)
    if any(a <= x <= c and b <= z <= d for a, b, c, d in KASI['puud']): P2['trees taken out by hand'] += 1; return
    if ALA.contains(q): PUUD.append((x, z))
rnd = np.random.default_rng(4)
for e in osm('puud'): puu(*ll(e['lon'], e['lat']))
for f in lae('305_puittaimestik_p'):
    g = kuju(f); n = {'Salu': 4, 'Harvik': 1}.get(f['properties']['tyyp_tekst'], 1)
    for k in range(n): puu(g.x + (rnd.normal() * 3.5 if n > 1 else 0), g.y + (rnd.normal() * 3.5 if n > 1 else 0))
for f in lae('305_puittaimestik_j'):
    g = kuju(f)
    if not sees(g): continue
    n = max(1, int(g.length / 7))
    for k in range(n + 1): q = g.interpolate(k / n, normalized=True); puu(q.x + rnd.normal() * .3, q.y + rnd.normal() * .3)
if PUUD:                                                         # not in walls, on roads, in water or on top of another
    pq = shapely.points(np.array(PUUD)); bad = set(mt.query(pq, predicate='dwithin', distance=1.2)[0].tolist())
    r, k = teet.query(pq, predicate='dwithin', distance=6)
    for a, b in zip(r, k):
        t = TEED[b]
        if t[0] in (0, 1, 2, 5, 6) and not t[2] and t[4].distance(pq[a]) < t[1] / 20 + .3: bad.add(int(a))
    bad |= set(vesit.query(pq, predicate='intersects')[0].tolist()) | set(merit.query(pq, predicate='intersects')[0].tolist())
    ok = []; g = {}
    for i, (x, z) in enumerate(PUUD):
        if i in bad: P2['trees in a wall, road or water left out'] += 1; continue
        c = (round(x / 2.5), round(z / 2.5))
        if c in g: P2['double trees left out'] += 1; continue
        g[c] = 1; ok.append((x, z))
    PUUD = ok
ASJAD = []
def asi(t, x, z, a=None, n=0, *m):
    if isinstance(n, str): n = 0 if any(math.hypot(x - u, z - v) < .3 for u, v in KASI['nimetud_kohad']) else avalik(n)
    if not ALA.contains(Point(x, z)): return
    if a is None:                                                # turned to the nearest road
        q = Point(x, z); g, te = lahim(q, '', 40); a = 0
        if g is not None: c = shapely.shortest_line(q, g).coords[-1]; a = math.degrees(math.atan2(c[0] - x, c[1] - z))
    ASJAD.append([t, x, z, round(a) % 360, n, *m])
def tee_suund(x, z):
    q = Point(x, z); k = teet.query_nearest(q); g = TEED[int(k[0])][4]; d = g.project(q); a, b = g.interpolate(max(0, d - 2)), g.interpolate(d + 2); return math.degrees(math.atan2(b.x - a.x, b.y - a.y))
nahtud = set()
for e in osm('asjad', 'asjad_tee', 'asjad_lamp', 'asjad_am', 'asjad_muu'):
    c = koht(e); t = e.get('tags', {}); 
    if not c or (e['type'], e['id']) in nahtud or not LAIEM.contains(Point(c)): continue
    nahtud.add((e['type'], e['id'])); h = t.get('highway'); a = t.get('amenity'); m = t.get('man_made'); n = t.get('name', 0); r = arv(t.get('direction')); r = 180 - r if t.get('direction') and r else None
    if h == 'street_lamp': asi(0, *c)
    elif a == 'bench': asi(1, *c, r)
    elif h == 'bus_stop' or t.get('railway') == 'tram_stop': asi(2, *c, None, n)
    elif h == 'crossing': asi(3, *c, tee_suund(*c), 1 if t.get('crossing') == 'traffic_signals' or t.get('crossing:signals') == 'yes' else 0)
    elif h == 'traffic_signals': asi(4, *c, tee_suund(*c))
    elif t.get('historic') in ('memorial', 'monument') and t.get('memorial') not in ('plaque', 'stolperstein') or t.get('tourism') == 'artwork' and t.get('artwork_type') not in ('mural', 'graffiti', 'mosaic', 'relief'): asi(5, *c, r, n)
    elif t.get('leisure') == 'playground': asi(8, *c)
    elif a in ('post_box', 'parcel_locker') or t.get('shop') == 'kiosk': asi(9, *c, None, n)
    elif t.get('barrier'): asi(10, *c, tee_suund(*c))
    elif a == 'fuel': asi(12, *c, None, n)
    elif a == 'fountain': asi(13, *c, 0, n)
for f in lae('402_korgrajatis_p'):
    g = kuju(f); p = f['properties']; t = p['tyyp_tekst']; asi(6 if t == 'Korsten' else 7, g.x, g.y, 0, p['nimetus'] or 0, round(arv(p['korgus'])))
MYYR = {'Müür': 0, 'Tehissein': 1, 'Kiviaed': 2}; AIAD = []
def myyr(q, l, m):
    for (x0, z0), (x1, z1) in zip(q, q[1:]):
        d = math.dist((x0, z0), (x1, z1)); n = max(1, math.ceil(d / 60))
        for k in range(n):
            u = (k + .5) / n
            if d > .5: asi(11, x0 + (x1 - x0) * u, z0 + (z1 - z0) * u, math.degrees(math.atan2(x1 - x0, z1 - z0)), round(d / n * 10), m)
for f in lae('405_piire_j'):
    g = kuju(f).simplify(.4); t = f['properties']['tyyp_tekst']
    if not sees(g): continue
    if t in MYYR: myyr(list(g.coords), g.length, MYYR[t])
    else: AIAD.append(g)
linnamyyr = [LineString(liin(e['geometry'])) for e in osm('roopad') if (e['tags'].get('historic') == 'citywalls' or e['tags'].get('barrier') == 'city_wall') and len(e.get('geometry', [])) > 1]
for g in linnamyyr:
    if sees(g): myyr(list(g.simplify(.3).coords), g.length, 3)

# ---------- the tiles
print('write')
TANAVAD = {}
def tan(n):
    if not n: return -1
    return TANAVAD.setdefault(n, len(TANAVAD))
TALUD = set(); teenimed = {t[3] for t in TEED}
def majatan(b):                                                  # an address without a number that is no road is the name of a farm or plot: not shown, its place in the list stays empty
    i = tan(b['st'])
    if i >= 0 and not b['nr'] and b['st'] not in teenimed: TALUD.add(b['st']); return -1
    return i
KAST = {t: box(t[0] * S, t[1] * S, t[0] * S + S, t[1] * S + S) for t in VALIK}; kt = list(KAST); kp = STRtree([KAST[t] for t in kt])
W = {t: dict(h=[], b=[], r=[], a=[], t=[], o=[], p=[]) for t in VALIK}
def rel(t, q): return [round((v - t[k % 2] * S) * 10) for p in q for k, v in enumerate(p)]
for b in B:
    t = b['t']; W[t]['b'].append([b['id'], K[b['k']], ST[b['s']], b['f'], round(b['H'] * 10), b['y'], majatan(b), b['nr'], b['n'], [v for x, z, nx, nz in b['u'] for v in (*rel(t, [(x, z)]), round(math.degrees(math.atan2(nx, nz))) % 360)], rel(t, list(b['g'].exterior.coords)[:-1]), b['a'], *([b['muu']] if b['muu'] else [])])
# roads: pieces of the same kind glued together between junctions, cut at the tile borders; bridges and tunnels stay whole
grp = C.defaultdict(list); solm = C.Counter()
for c, w, l, n, g in TEED:
    q = [(round(x, 1), round(z, 1)) for x, z in g.coords]; q = [p for i, p in enumerate(q) if not i or p != q[i - 1]]
    if len(q) > 1: grp[c, w, l, n].append(LineString(q)); solm[q[0]] += 1; solm[q[-1]] += 1
from shapely.ops import split
def tykid(gs):                                                   # merge, but never through a junction with another kind of road
    m = linemerge(gs) if len(gs) > 1 else gs[0]
    for g in jooned(m):
        q = list(g.coords); a = 0
        for i in range(1, len(q) - 1):
            if solm.get(q[i], 0) > 2: yield q[a:i + 1]; a = i
        yield q[a:]
for (c, w, l, n), gs in grp.items():
    for q in tykid(gs):
        g = LineString(q).simplify(.25 if c < 4 else .1)
        if g.length < .4: continue
        if l:
            m = g.interpolate(.5, normalized=True); t = ruut(m.x, m.y)
            if t in W: W[t]['r'].append([c, w, l, tan(n), rel(t, g.coords)])
            continue
        for k in kp.query(g, predicate='intersects'):
            t = kt[k]
            for s in jooned(g.intersection(KAST[t])):
                if s.length > .3: W[t]['r'].append([c, w, l, tan(n), rel(t, s.coords)])
for t_, g in ALAD:
    for k in kp.query(g, predicate='intersects'):
        t = kt[k]
        for q in polyd(g.intersection(KAST[t])):
            if q.area < 10: continue
            q = orient(q, 1); r = [t_, rel(t, list(q.exterior.coords)[:-1])]; h = [rel(t, list(i.coords)[:-1]) for i in q.interiors if Polygon(i).area > (40 if t_ in (3, 2, 10, 9, 11) else 10)]
            if h: r.append(h)
            W[t]['a'].append(r)
for x, z in PUUD:
    t = ruut(x, z)
    if t in W: W[t]['t'] += rel(t, [(x, z)])
for q in ASJAD:
    t = ruut(q[1], q[2])
    if t in W: W[t]['o'].append([q[0], *rel(t, [(q[1], q[2])]), *q[3:]])
for g in AIAD:
    for k in kp.query(g, predicate='intersects'):
        for s in jooned(g.intersection(KAST[kt[k]])):
            if s.length > 1: W[kt[k]]['p'].append(rel(kt[k], s.coords))
# ground grid. Sea bottom -2 m, lakes 1.5 m under their own surface; on a quay the ground stays up as far as the house or road needs it
pinnad = []
for g in VESI:
    q = np.array(g.exterior.coords); u, v = (q - (DX, DY)).T / R; q = q[(u >= 0) & (u < DTM.shape[1]) & (v >= 0) & (v < DTM.shape[0])]
    pinnad.append(float(np.percentile(maa(q[:, 0], q[:, 1]), 20)) if len(q) else 0.)
hoid = STRtree(MAJAD + [t[4].buffer(t[1] / 20 + .5) for t in TEED if t[0] < 4 and not t[2]])
kai = MERI.buffer(-.01); 
for t in VALIK:
    n = np.arange(17) * 16.; X, Z = np.meshgrid(t[0] * S + n, t[1] * S + n); X, Z = X.ravel(), Z.ravel(); h = maa(X, Z); pq = shapely.points(X, Z); 
    hv = np.round(h * 10)
    a, k = vesit.query(pq, predicate='intersects')
    for i, j in zip(a, k): hv[i] = round((pinnad[j] - 1.5) * 10)
    a = set(merit.query(pq, predicate='intersects')[0].tolist()); near = set(hoid.query(pq[list(a)], predicate='dwithin', distance=9)[0].tolist()) if a else set()
    for m, i in enumerate(sorted(a)) if False else []: pass
    la = list(a)
    for m, i in enumerate(la):
        if m in near:
            u = X[i] + np.array([-9, 0, 9, 0, -7, 7, 7, -7, -14, 14, 0, 0]); v = Z[i] + np.array([0, -9, 0, 9, -7, -7, 7, 7, 0, 0, 14, -14]); hv[i] = round(max(5, float(np.max(maa(u, v))) * 10)); P2['quay points held up'] += 1
        else: hv[i] = -20
    W[t]['h'] = [int(v) for v in hv]
for u, v, vana, uus in KASI['maa']:                             # a point on the border of tiles is written into every tile that has it
    for i in {u // 16, (u - 1) // 16}:
        for j in {v // 16, (v - 1) // 16}:
            if (i, j) in W:
                h, k = W[i, j]['h'], (v - j * 16) * 17 + u - i * 16
                if abs(h[k] - vana) > 3: print('kasitsi.json: the ground at', u * 16, v * 16, 'was', vana, 'now', h[k])
                h[k] = uus; P2['ground points by hand'] += 1
os.makedirs(VALJA + '/t', exist_ok=True)
if VALIK == KOIK: shutil.rmtree(VALJA + '/t'); os.makedirs(VALJA + '/t')
def kiri(f, d):
    s = json.dumps(d, ensure_ascii=False, separators=(',', ':')); open(f'{VALJA}/{f}', 'w').write(s); return len(s.encode())
suur = {}
for t, w in W.items():
    if not w['p']: del w['p']
    suur[t] = kiri(f't/{t[0]}_{t[1]}.json', w)
tl = C.Counter(b['lo'] for b in B)
KOKKU = {n: dict(allikas=ALLIKAS[i], tiles=tl[i]) for i, n in enumerate(LINNAOSAD)}
kiri('linn.json', dict(v=1, tanavad=['' if n in TALUD else n for n in TANAVAD], linnaosad=LINNAOSAD, asumid=ASUMID, tiles=sorted([t[0], t[1], len(W[t]['b'])] for t in VALIK), kokku=KOKKU))
json.dump(dict(maha={LINNAOSAD[k]: v for k, v in MAHA.items()}, par={LINNAOSAD[k]: v for k, v in PAR.items()}, muu=P2), open(SIIN + '/aruanne.json', 'w'), ensure_ascii=False, indent=1)

# ---------- far skyline: high houses one by one, the rest melted into blocks of a third of a tile
VARV = {'puit': 0, 'tallinnamaja': 0, 'eramu_vana': 0, 'vanalinn': 1, 'juugend': 2, 'funk': 2, 'stalin': 2, 'avalik_vana': 2, 'kirik': 2, 'uuskorter': 2, 'eramu_uus': 2, 'rida': 2, 'hrustsovka': 3, 'paneel9': 3, 'paneel16': 3, 'kool_nouk': 3, 'kontor_nouk': 3, 'tellis': 4, 'eramu_nouk': 4, 'klaas': 5, 'toostus': 6, 'ladu': 6, 'ostukeskus': 6, 'paekivi': 7}
def obb(b): c = b['ob']; i = 0 if math.dist(c[0], c[1]) >= math.dist(c[1], c[2]) else 1; dx, dz = c[i + 1][0] - c[i][0], c[i + 1][1] - c[i][1]; return math.degrees(math.atan2(dx, dz))
KA, plokk = [], C.defaultdict(list)
for b in B:
    if b['H'] >= 25: a = obb(b); KA.append([b['x'], b['z'], b['W'] / 2, b['L'] / 2, a, b['H'], VARV.get(b['s'], 6)])
    elif b['A'] > 30: plokk[math.floor(b['x'] / S * 3), math.floor(b['z'] / S * 3)].append(b)
v = []
for q in plokk.values():
    A = sum(b['A'] for b in q); sa = [b['A'] for b in q]; x = np.average([b['x'] for b in q], weights=sa); z = np.average([b['z'] for b in q], weights=sa); H = np.average([b['H'] for b in q], weights=sa); m = max(q, key=lambda b: b['A']); a = obb(m); r = math.radians(a)
    u = np.array([(b['x'] - x) * math.sin(r) + (b['z'] - z) * math.cos(r) for b in q]); w = np.array([(b['x'] - x) * math.cos(r) - (b['z'] - z) * math.sin(r) for b in q]); l = max(m['L'] / 2 if len(q) == 1 else 5, np.sqrt(np.average(u * u, weights=sa)) * 1.6 + math.sqrt(m['A']) / 2); d = max(3, np.sqrt(np.average(w * w, weights=sa)) * 1.6 + math.sqrt(m['A']) / 2); k = min(1, math.sqrt(A * 1.5 / (4 * l * d))); c = C.Counter()
    for b in q: c[VARV.get(b['s'], 6)] += b['A']
    v.append((A * H, [x, z, d * k, l * k, a, H, c.most_common(1)[0][0]]))
v.sort(key=lambda q: -q[0]); KA += [q[1] for q in v[:9000 - len(KA)]]
kiri('kauge.json', [[max(1, round(x)) if i in (2, 3, 5) else round(x) % 180 if i == 4 else round(x) for i, x in enumerate(q)] for q in KA])

# ---------- the map screen
def ring(g, s, m=0):
    o = []
    for q in polyd(g.simplify(s)):
        if q.area > m: o.append([[round(v) for p in r.coords[:-1] for v in p] for r in [q.exterior, *[i for i in q.interiors if Polygon(i).area > m]]])
    return o
if VALIK == KOIK:
    mr = unary_union([shapely.make_valid(kuju(f)) for f in lae('201_meri_a')]).intersection(box(-14000, -20000, 15500, 10500))
    pk = unary_union([g.buffer(4) for t, g in ALAD if t in (3, 8)]).buffer(-6); mts = unary_union([g.buffer(4) for t, g in ALAD if t == 2]).buffer(-6)
    tg = C.defaultdict(list)
    for c, w, l, n, g in TEED:
        if c in (0, 1, 5, 6) or c == 2 and False: tg[c, n if c < 2 else ''].append(g)
    tee = [[c, tan(n), [round(v) for p in s.simplify(4 if c else 3).coords for v in p]] for (c, n), gs in sorted(tg.items()) for s in jooned(linemerge(gs) if len(gs) > 1 else gs[0]) if s.length > (60 if c == 1 else 25)]
    n0 = len(json.load(open(VALJA + '/linn.json'))['tanavad'])
    tee = [[c, n if n < n0 else -1, q] for c, n, q in tee]
    kiri('kaart.json', dict(v=1, meri=ring(mr, 8, 400), vesi=ring(unary_union([g for g in VESI if g.area > 1500]), 4, 600), mets=ring(mts, 10, 8000), park=ring(pk, 8, 4000), linnaosad=[[n, *[round(q) for q in piirid[i].difference(mr).representative_point().coords[0]], ring(piirid[i].difference(mr) if i != 99 else piirid[i], 8, 2000)] for i, n in enumerate(LINNAOSAD[:VALIS])], asumid=[[a[0], round(g.centroid.x), round(g.centroid.y)] for a, g in zip(ASUMID, asumg) if a[1] != VALIS], teed=tee))

# ---------- report
print('dropped', {LINNAOSAD[k]: dict(v) for k, v in MAHA.items()}); print('repaired', {LINNAOSAD[k]: dict(v) for k, v in PAR.items()}); print(dict(P2))
for nim, key in (('kind', 'k'), ('style', 's')):
    c = C.Counter((LINNAOSAD[b['lo']], b[key]) for b in B); r = sorted({q[1] for q in c}, key=lambda s: -sum(v for q, v in c.items() if q[1] == s)); print('%-14s' % nim + ''.join('%8s' % n[:7] for n in LINNAOSAD) + '     sum')
    for s in r: q = [c[n, s] for n in LINNAOSAD]; print('%-14s' % s + ''.join('%8d' % v for v in q) + '%8d' % sum(q))
print('bytes', sum(suur.values()), 'biggest', sorted(((v, k) for k, v in suur.items()), reverse=True)[:4], 'skyline', len(KA), 'roads', sum(len(w['r']) for w in W.values()), 'areas', sum(len(w['a']) for w in W.values()), 'trees', len(PUUD), 'things', C.Counter(q[0] for q in ASJAD))
