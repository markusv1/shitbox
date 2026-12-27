#!/usr/bin/env python3
# The rest of the country beside the big data set (retardi-o/shitbox-2) -> l5/lisa: blocks as in VORMING.md, indeks.json, kaart.json, tanavad.json. l5/allikas.js puts them beside the rest.
# Along the main and support roads, in towns and villages and round the handmade places (a full tile): every street, house, wood and field. All other land (a plain tile): heights, woods, fields, lakes and the side roads, no houses.
# Source: Overture Maps (OpenStreetMap contributors, ODbL) as pickles made by lisa_lae.py in TOORED, heights from the public terrain tiles (AWS terrarium), fitted to the big set where they meet.
# TOORED=folder python eesti.py path/to/v3 [bi,bj for one block]
import base64, collections as C, gzip, json, math, os, pickle, sys, time, urllib.request, warnings
from concurrent.futures import ProcessPoolExecutor, ThreadPoolExecutor
import multiprocessing as mp, numpy as np, shapely
from PIL import Image, ImageDraw
from pyproj import Transformer
from shapely import STRtree, box
from shapely.geometry import Point, Polygon
from shapely.geometry.polygon import orient
from shapely.ops import substring
SIIN = os.path.dirname(os.path.abspath(__file__)); JUUR = os.path.abspath(SIIN + '/../../..'); sys.path.append(JUUR + '/tools/l4/andmed')
from reeglid import K, STIIL
warnings.filterwarnings('ignore')
UUED = 'rehi palk saun laut silo alevi mois moisa_abi kultuurimaja suvila_vana aiamaja peipsi tuletorn tuulik veetorn maakirik vare'.split(); ST = {n: i for i, n in enumerate(STIIL + UUED)}
T = os.environ['TOORED']; SUUR = sys.argv[1]; VALJA = JUUR + '/l5/lisa'; S = 256; R = 16; TAEVAS = (137750, 143155); t0 = time.time(); logi = lambda *a: print(f'{time.time() - t0:5.0f}s', *a, flush=True)
tr = Transformer.from_crs(4326, 3301, always_xy=True); inv = Transformer.from_crs(3301, 4326, always_xy=True)
def muuda(c): e, n = tr.transform(c[:, 0], c[:, 1]); return np.column_stack([e - 542000, 6588000 - n])
def lae(n, sobib=None):
    r = pickle.load(open(f'{T}/{n}.pkl', 'rb')); r = [q for q in r if sobib is None or sobib(q)]; g = shapely.transform(shapely.from_wkb([q.pop('geometry') for q in r]), muuda); m = ~shapely.is_valid(g); g[m] = shapely.make_valid(g[m]); return g, r
def polyd(g): return [g] if g.geom_type == 'Polygon' else [q for k in getattr(g, 'geoms', []) for q in polyd(k)]
def jooned(g): return [g] if g.geom_type == 'LineString' else [q for k in getattr(g, 'geoms', []) for q in jooned(k)]
def uv(o, v):
    v = int(v)
    while v > 127: o.append(v & 127 | 128); v >>= 7
    o.append(v)
def zz(o, v): v = int(v); uv(o, v * 2 if v >= 0 else -v * 2 - 1)
def punktid(o, p, x0, z0, q):
    a = b = 0
    for x, z in p: u, v = round((x - x0) / q), round((z - z0) / q); zz(o, u - a); zz(o, v - b); a, b = u, v
def lyhike(p, x0, z0, q, kinni=True):
    o = []
    for x, z in p:
        c = (x0 + round((x - x0) / q) * q, z0 + round((z - z0) / q) * q)
        if not o or c != o[-1]: o.append(c)
    if kinni and len(o) > 1 and o[0] == o[-1]: o.pop()
    return o
# ---------- which tiles: the land of Estonia without what is there already
X0, X1, Z0, Z1 = -720, 880, -230, 950                                  # the frame, in tiles
kaua = lambda: np.zeros((Z1 - Z0, X1 - X0), bool)
IDX = json.load(open(SUUR + '/indeks.json')); VANA = kaua(); TLN = kaua(); VETT = kaua()
for a, b, m in IDX['plokid']:
    q = base64.b64decode(m)
    for n in range(256):
        if q[n >> 3] >> (n & 7) & 1: VANA[b * R + n // R - Z0, a * R + n % R - X0] = True
for q in json.load(open(JUUR + '/l4/andmed/linn.json'))['tiles']: TLN[q[1] - Z0, q[0] - X0] = True
for y, j, a, b in json.load(open(JUUR + '/l5/vesi.json'))['ruudud']:
    if Z0 <= j < Z1: VETT[j - Z0, max(0, a - X0):max(0, b + 1 - X0)] = True
g, r = lae('division_area', lambda q: q['country'] == 'EE' and q['class'] == 'land'); MAA = next(a for a, q in zip(g, r) if q['subtype'] == 'country'); KULA = [(a, q['names']['primary']) for a, q in zip(g, r) if q['subtype'] == 'locality']; VALD = [(a, q['names']['primary']) for a, q in zip(g, r) if q['subtype'] == 'county']
im = Image.new('1', ((X1 - X0) * 4, (Z1 - Z0) * 4)); dr = ImageDraw.Draw(im)
for q in polyd(MAA): dr.polygon([((x / S - X0) * 4, (z / S - Z0) * 4) for x, z in q.exterior.coords], fill=1, outline=1)
m = np.asarray(im).reshape(Z1 - Z0, 4, X1 - X0, 4); osa = m.any((1, 3)); terve = m.all((1, 3)); q = np.pad(terve, 1); terve = q[1:-1, 1:-1] & q[:-2, 1:-1] & q[2:, 1:-1] & q[1:-1, :-2] & q[1:-1, 2:]
UUS = osa & ~VANA & ~TLN & ~VETT; shapely.prepare(MAA)
j, i = np.nonzero(UUS & ~terve); b = shapely.box((i + X0) * S, (j + Z0) * S, (i + X0 + 1) * S, (j + Z0 + 1) * S); k = shapely.intersects(MAA, b); UUS[j[~k], i[~k]] = False; RAND = UUS & ~terve; RAND[j[k], i[k]] = ~shapely.contains(MAA, b[k]); logi('tiles', UUS.sum(), 'on the shore', RAND.sum())
# ---------- heights on a 64 m grid; H[z, x] stands at the corner of a cell
MX, MZ = (X1 - X0) * 4 + 1, (Z1 - Z0) * 4 + 1; Z = 11; n2 = 2 ** Z; hf = f'{T}/korgus{Z}.npy'
if not os.path.exists(hf):
    gx, gz = np.meshgrid(X0 * S + np.arange(MX) * 64., Z0 * S + np.arange(MZ) * 64.); lon, lat = inv.transform(gx + 542000, 6588000 - gz); px = ((lon + 180) / 360 * n2 * 256 - .5); py = ((1 - np.arcsinh(np.tan(np.radians(lat))) / math.pi) / 2 * n2 * 256 - .5); a0, b0, a1, b1 = int(px.min() // 256), int(py.min() // 256), int((px.max() + 1) // 256), int((py.max() + 1) // 256); M = np.zeros(((b1 - b0 + 1) * 256, (a1 - a0 + 1) * 256), 'f4')
    def ruut(q):
        x, y = q; f = f'{T}/h_{Z}_{x}_{y}.png'
        for n in range(5):
            try:
                if not os.path.exists(f): d = urllib.request.urlopen(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{Z}/{x}/{y}.png', timeout=30).read(); open(f, 'wb').write(d)
                a = np.asarray(Image.open(f).convert('RGB')).astype('f4'); break
            except OSError:
                if n == 4: raise
                time.sleep(1 + n)
        M[(y - b0) * 256:(y - b0) * 256 + 256, (x - a0) * 256:(x - a0) * 256 + 256] = a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256 - 32768
    with ThreadPoolExecutor(16) as ex: list(ex.map(ruut, [(x, y) for x in range(a0, a1 + 1) for y in range(b0, b1 + 1)]))
    u, v = px - a0 * 256, py - b0 * 256; i, j = u.astype(int), v.astype(int); fu, fv = u - i, v - j; np.save(hf, ((M[j, i] * (1 - fu) + M[j, i + 1] * fu) * (1 - fv) + (M[j + 1, i] * (1 - fu) + M[j + 1, i + 1] * fu) * fv).astype('f4')); del gx, gz, lon, lat, px, py, u, v, i, j, fu, fv, M
def sile(a, r):                                                        # gaussian blur, r in cells
    k = np.exp(-np.arange(-int(3 * r), int(3 * r) + 1) ** 2 / (2 * r * r)); k /= k.sum(); m = len(k) // 2
    for ax in (0, 1):
        p = np.pad(a, [(m, m) if ax == t else (0, 0) for t in (0, 1)], 'edge'); o = np.zeros_like(a)
        for n, w in enumerate(k): o += w * (p[n:n + a.shape[0]] if ax == 0 else p[:, n:n + a.shape[1]])
        a = o
    return a
H = sile(np.load(hf).astype('f4'), .8); logi('heights')
def vanad(bi, bj, tahan):                                              # heights of tiles of the big set, 5 x 5
    b = gzip.decompress(open(f'{SUUR}/b/{bi}/{bj}.bin', 'rb').read()); p = 3
    def u():
        nonlocal p; v = 0; s = 0
        while 1:
            c = b[p]; p += 1; v |= (c & 127) << s; s += 7
            if not c & 128: return v
    for _ in range(u()): l = u(); p += l
    for _ in range(u()):
        n = b[p]; p += 1; l = u(); q = p
        if n in tahan:
            m = b[p]; p += 1; h = []; v = 0
            for _ in range(m * m): w = u(); v += -(w + 1) // 2 if w & 1 else w >> 1; h.append(v / 10)
            yield n, np.array(h).reshape(m, m)[::(m - 1) // 4, ::(m - 1) // 4]
        p = q + l
q = np.pad(UUS, 3); lahi = sum(np.roll(np.roll(q, a, 0), b, 1) for a in range(-3, 4) for b in range(-3, 4))[3:-3, 3:-3] > 0; vahe = np.zeros_like(H); kaal = np.zeros_like(H); W_ = C.defaultdict(set)
def vana_h(i, j, h): a, b = (j - Z0) * 4, (i - X0) * 4; vahe[a:a + 5, b:b + 5] = h - H[a:a + 5, b:b + 5]; kaal[a:a + 5, b:b + 5] = 1
for j, i in zip(*np.nonzero(VANA & lahi)): i, j = int(i) + X0, int(j) + Z0; W_[i // R, j // R].add(i % R + j % R * R)
for (bi, bj), n_ in W_.items():
    for n, h in vanad(bi, bj, n_): vana_h(bi * R + n % R, bj * R + n // R, h)
for j, i in zip(*np.nonzero(TLN & lahi)): vana_h(int(i) + X0, int(j) + Z0, np.array(json.load(open(f'{JUUR}/l4/andmed/t/{i + X0}_{j + Z0}.json'))['h']).reshape(17, 17)[::4, ::4] / 10)
y = float(np.median(vahe[kaal > 0])); H += y; vahe[kaal > 0] -= y; logi('the terrain tiles lie', round(-y, 1), 'm too high'); fix = np.zeros_like(H); tehtud = kaal > 0; fix[tehtud] = vahe[tehtud]
for r in (1, 3, 8): a, b = sile(vahe * kaal, r), sile(kaal, r); m = ~tehtud & (b > .02); fix[m] = a[m] / b[m] * np.minimum(1, b[m] * 3); tehtud |= m
logi('fit', round(float(vahe[kaal > 0].mean()), 2), '+-', round(float(vahe[kaal > 0].std()), 2)); H = np.maximum(H + np.where(kaal > 0, vahe, sile(fix, .7)), .5)
q = np.pad(np.asarray(im), ((0, 1), (0, 1)), 'edge'); mere = np.zeros_like(H)  # the terrain tiles know nothing of a low coast: from the sea on the land rises at least 35 cm a cell to 3.2 m, so that the coast roads stay dry
for n in range(8): mere[q] += .35; o = np.pad(q, 1, 'edge'); q = o[1:-1, 1:-1] & o[:-2, 1:-1] & o[2:, 1:-1] & o[1:-1, :-2] & o[1:-1, 2:]
H = np.where(kaal > 0, H, np.maximum(H, .5 + mere))
def maa(x, z):
    u, v = np.clip((np.asarray(x, float) - X0 * S) / 64, 0, MX - 1.001), np.clip((np.asarray(z, float) - Z0 * S) / 64, 0, MZ - 1.001); i, j = u.astype(int), v.astype(int); fu, fv = u - i, v - j
    return (H[j, i] * (1 - fu) + H[j, i + 1] * fu) * (1 - fv) + (H[j + 1, i] * (1 - fu) + H[j + 1, i + 1] * fu) * fv
# ---------- roads
KL = {'trunk': (0, 10, 0), 'primary': (0, 9, 0), 'secondary': (0, 8, 0), 'tertiary': (1, 6.5, 0), 'unclassified': (1, 5, 1), 'residential': (1, 5, 0), 'living_street': (1, 5, 0), 'service': (2, 4, 0), 'unknown': (2, 3.5, 1), 'pedestrian': (3, 2.4, 0), 'footway': (3, 1.8, 0), 'cycleway': (3, 2.4, 0)}
g, r = lae('segment', lambda q: q['subtype'] == 'rail' and q['class'] == 'standard_gauge' or q['class'] in KL); TEED = []; TG = []  # (class, width, level, name, surface, number, also on a plain tile)
def uues(x, z): i, j = np.floor(np.asarray(x) / S).astype(int) - X0, np.floor(np.asarray(z) / S).astype(int) - Z0; m = (i >= 0) & (i < X1 - X0) & (j >= 0) & (j < Z1 - Z0); o = np.zeros(m.shape, bool); o[m] = UUS[j[m], i[m]]; return o
b = shapely.bounds(g); q = np.pad(UUS, 1); lai = np.cumsum(np.cumsum(np.pad(UUS, ((1, 0), (1, 0))).astype(int), 0), 1); a = lambda v, m, n: np.clip(np.floor(v / S).astype(int) - m, 0, n)
i0, j0, i1, j1 = a(b[:, 0], X0, X1 - X0), a(b[:, 1], Z0, Z1 - Z0), a(b[:, 2] + S, X0, X1 - X0), a(b[:, 3] + S, Z0, Z1 - Z0); puutub = lai[j1, i1] - lai[j0, i1] - lai[j1, i0] + lai[j0, i0] > 0
for a, q, p in zip(g, r, puutub):
    if not p: continue
    k, w, kate = (6, 3.2, 0) if q['subtype'] == 'rail' else KL[q['class']]; s = {'gravel': 1, 'unpaved': 1, 'dirt': 2, 'paving_stones': 3}.get(((q.get('road_surface') or [{}])[0] or {}).get('value')); kate = kate if s is None else s
    nm = ((q.get('names') or {}).get('primary') or '').replace(' tänav', ' tn') if k < 3 else ''; nr = 0
    for u in q.get('routes') or []:
        if str(u.get('ref') or '').isdigit() and 0 < int(u['ref']) < 100000 and k < 2: nr = min(nr or 99999, int(u['ref']))
    if any('is_tunnel' in (f.get('values') or []) for f in q.get('road_flags') or []): continue
    sild = [f.get('between') or [0, 1] for f in q.get('road_flags') or [] if 'is_bridge' in (f.get('values') or [])]; cuts = sorted({0, 1, *[v for u in sild for v in u]})
    for a_ in jooned(a):
        for u, v in zip(cuts, cuts[1:]):
            l = substring(a_, u, v, normalized=True) if sild else a_
            if l.geom_type == 'LineString' and l.length > .4: TG.append(l); TEED.append((k, w, int(any(x <= (u + v) / 2 <= y for x, y in sild)), nm, kate, nr, k == 6 or q['class'] in ('trunk', 'primary', 'secondary', 'tertiary', 'unclassified')))
TG = np.array(TG); TT = STRtree(TG); logi('roads', len(TG))
# ---------- houses, and which tiles are full
g, r = lae('building'); c = shapely.centroid(g); cx, cz = shapely.get_x(c), shapely.get_y(c); m = uues(cx, cz); BG = g[m]; BR = [q for q, k in zip(r, m) if k]; cx, cz = cx[m], cz[m]; del g, r, c; n = np.zeros(UUS.shape, int); np.add.at(n, (np.floor(cz / S).astype(int) - Z0, np.floor(cx / S).astype(int) - X0), 1); TAIS = n >= 12
q = shapely.get_coordinates(shapely.segmentize(TG[[t[0] == 0 for t in TEED]], 60))
for a in (-280, 0, 280):
    for b in (-280, 0, 280): i, j = np.floor((q[:, 0] + a) / S).astype(int) - X0, np.floor((q[:, 1] + b) / S).astype(int) - Z0; m = (i >= 0) & (i < X1 - X0) & (j >= 0) & (j < Z1 - Z0); TAIS[j[m], i[m]] = True
KOHAD = [k for k in json.load(open(JUUR + '/l5/nimekiri.json'))['kohad'] if uues([k['x']], [k['z']])[0]]; BT = STRtree(BG); ara = set()
for k in [*KOHAD, dict(x=TAEVAS[0], z=TAEVAS[1], r=900, etak=[])]:
    q = k['r'] + 160; a = lambda v, o: math.floor(v / S) - o; TAIS[a(k['z'] - q, Z0):a(k['z'] + q, Z0) + 1, a(k['x'] - q, X0):a(k['x'] + q, X0) + 1] = True
    if k['etak'] and not k.get('jata'): p = Point(k['x'], k['z']); l = sorted((BG[b].distance(p), b) for b in BT.query(p.buffer(max(25, k['r'])), predicate='intersects')); ara.update(b for d, b in l[:len(k['etak'])] if d < 25 or len(k['etak']) > 1) # the handmade house stands there
TAIS &= UUS; logi('houses', len(BG), 'full tiles', TAIS.sum(), 'places', len(KOHAD), 'houses that give way', len(ara))
KT = STRtree([a for a, _ in KULA]); q = KT.query(shapely.points(cx, cz), predicate='within'); BK = np.full(len(BG), -1); BK[q[0]] = q[1]; VT = STRtree([a for a, _ in VALD]); vn = sorted({b for _, b in VALD}); ASUM = []
for a, b in KULA: k = VT.query(a.representative_point(), predicate='within'); ASUM.append([b.removesuffix(' küla').removesuffix(' alevik').removesuffix(' alev').removesuffix(' linn'), vn.index(VALD[k[0]][1]) if len(k) else 0])
# ---------- water: lakes lie flat
g, r = lae('water'); m = [bool(polyd(a)) and q['subtype'] not in ('ocean', 'physical') for a, q in zip(g, r)]; VG = np.array([p for a, k in zip(g, m) if k for p in polyd(a) if p.area > 60]); JG = np.array([a for a, k, q in zip(g, m, r) if not k and q['class'] in ('river', 'canal') and jooned(a)]); q = shapely.box(X0 * S, Z0 * S, X1 * S, Z1 * S); VG = VG[shapely.intersects(q, VG)]; VA = shapely.area(VG); VTR = STRtree(VG); JT = STRtree(JG); TASE = {}
for n in np.nonzero((VA > 3000) & (VA / shapely.length(VG) ** 2 > .02))[0]: p = shapely.get_coordinates(VG[n].exterior); TASE[int(n)] = float(np.percentile(maa(p[:, 0], p[:, 1]), 20))
logi('water', len(VG), 'lakes', len(TASE), 'rivers', len(JG))
# ---------- woods, fields and the rest
LU = {'farmland': 11, 'residential': 10, 'farmyard': 9, 'industrial': 9, 'commercial': 9, 'quarry': 9, 'garages': 9, 'construction': 9, 'pitch': 7, 'track': 7, 'cemetery': 8, 'park': 3, 'orchard': 3, 'recreation_ground': 7}; LA = {'wood': 2, 'forest': 2, 'scrub': 3, 'shrub': 3, 'heath': 3, 'wetland': 12, 'beach': 4, 'sand': 4}
KIHT = {8: 0, 3: 1, 10: 2, 9: 3, 11: 4, 2: 5, 12: 6, 4: 7, 5: 8, 6: 9, 7: 10, 13: 11, 1: 12, 0: 13}; AG = []; AT = []
for n, W in (('land_use', LU), ('land', LA)): g, r = lae(n, lambda q: q['class'] in W); m = shapely.get_dimensions(g) == 2; AG += list(g[m]); AT += [W[q['class']] for q, k in zip(r, m) if k]
g, r = lae('land_cover', lambda q: q['subtype'] == 'forest'); AG += list(g); AT += [-2] * len(g); AG = np.array(AG); AT = np.array(AT); ATR = STRtree(AG)
g, r = lae('land', lambda q: q['subtype'] == 'tree'); PUUD = shapely.get_coordinates(g[shapely.get_type_id(g) == 0]); PUUD = PUUD[uues(PUUD[:, 0], PUUD[:, 1])]; PT = STRtree(shapely.points(PUUD)); del g, r; logi('areas', len(AG), 'trees', len(PUUD))
AUTOT = np.array([k for k, t in enumerate(TEED) if t[0] < 3]); ATT = STRtree(TG[AUTOT])

def maja(b, tx, tz):
    g = BG[b]; r = BR[b]
    if not polyd(g) or b in ara: return
    g = max(polyd(g), key=lambda q: q.area)
    if g.area < 10 or g.length / 4 > 90: return
    pt = lyhike(list(Polygon(g.exterior).simplify(.35).exterior.coords)[:-1], tx, tz, .25); s = Polygon(pt) if len(pt) > 2 else None
    if s is None or not s.is_valid or s.area < 8: return
    A = s.area; su, cl = r.get('subtype') or '', r.get('class') or ''; h = (int(cx[b]) * 73856093 ^ int(cz[b]) * 19349663) % 97; q = list(s.minimum_rotated_rectangle.exterior.coords); L = max(math.dist(q[0], q[1]), math.dist(q[1], q[2])); fl = int(r.get('num_floors') or 0); KO = ('puit', 'eramu_vana', 'eramu_nouk', 'eramu_vana', 'eramu_uus')
    if cl == 'apartments' or A > 230 and cl == 'terrace': f = min(9, fl or (2 if A < 500 else 5)); k, st, H_, y = 'korter', 'alevi' if f < 4 else 'hrustsovka' if f < 6 else 'paneel9', f * 2.9 + 1.5, 1970
    elif su == 'religious' and A > 90: k, st, f, H_, y = 'kirik', 'maakirik', 1, 9, 1880
    elif su == 'education': k, st, f, H_, y = 'kool', 'kool_nouk', fl or 2, 8, 1970
    elif A >= 400 or su == 'agricultural' and A > 200: k, st, f, H_, y = 'ladu', 'laut' if su == 'agricultural' or not su else 'ladu', 1, 5.5, 1975
    elif su == 'commercial' or su == 'industrial': k, st, f, H_, y = 'ladu', 'ladu', 1, 5, 1980
    elif A < 62 or 'garage' in cl or cl in ('shed', 'hut', 'shelter', 'carport', 'roof'): k, st, f, H_, y = ('garaaz', 'garaaz', 1, 3, 1980) if 'garage' in cl else ('kuur', ('palk', 'saun', 'kuur', 'kuur', 'kuur')[h % 5], 1, 3.2, 1950)
    else: k, st, f, H_, y = ('kuur', 'palk', 1, 4.2, 1930) if h % 4 == 0 and A < 130 and cl != 'house' else ('eramu', 'rehi' if L * L > 2.4 * A and A > 150 and h % 2 else KO[h % 5], 1 + (h % 3 == 0), 5.5 + 2 * (h % 3 == 0), 1920 + h)
    s = orient(s, 1); e = list(s.exterior.coords); best = None; near = TG[AUTOT[ATT.nearest(Point(cx[b], cz[b]))]]
    for n in range(len(e) - 1):                                          # a door in the wall that looks to the nearest road
        l = math.dist(e[n], e[n + 1])
        if l < 1.8: continue
        p = Point((e[n][0] + e[n + 1][0]) / 2, (e[n][1] + e[n + 1][1]) / 2); d = p.distance(near) - min(l, 8) * .3
        if best is None or d < best[0]: best = (d, n)
    return dict(id=900000000 + int(b), g=s, k=k, s=st, f=f, H=H_, y=y, a=max(0, int(BK[b])), u=[(best[1], 128)] if best else [])

yhte = shapely.union_all
def lihts(g, tol, m): return [r for q in polyd(shapely.make_valid(shapely.simplify(g, tol))) if q.area > m for r in polyd(shapely.make_valid(q))]
def plokk(k):
    bi, bj = k; bx = box(bi * R * S, bj * R * S, (bi + 1) * R * S, (bj + 1) * R * S); xb = bx.buffer(40, join_style='mitre'); tiles = [(bi * R + i, bj * R + j) for j in range(R) for i in range(R) if 0 <= bj * R + j - Z0 < Z1 - Z0 and 0 <= bi * R + i - X0 < X1 - X0 and UUS[bj * R + j - Z0, bi * R + i - X0]]; tais = {t: bool(TAIS[t[1] - Z0, t[0] - X0]) for t in tiles}; onT = any(tais.values()); onL = not all(tais.values())
    rd = TT.query(bx, predicate='intersects'); nr_ = ATR.query(xb, predicate='intersects'); lg = shapely.intersection(AG[nr_], xb); lt = AT[nr_]; pv = VTR.query(xb, predicate='intersects'); vesi = {int(n): shapely.intersection(VG[n], xb) for n in pv}; joed = [q for q in shapely.intersection(JG[JT.query(xb, predicate='intersects')], xb)] if onT else []
    teed = yhte([TG[n].intersection(xb).buffer(TEED[n][1] / 2 + 2) for n in rd if TEED[n][0] in (0, 1, 6)]) if len(rd) else Polygon(); vett = yhte(list(vesi.values())) if vesi else Polygon(); jv = [p for q in joed for p in polyd(q.buffer(3.5, cap_style='flat').difference(vett))]
    osm = yhte(lg[lt == 2]); lage = yhte([teed, vett, *lg[np.isin(lt, (11, 10, 9, 8, 7))]]); mets = yhte([osm, yhte(lg[lt == -2]).difference(lage)]); A = {0: [], 1: []}
    for sort, tol, m0 in ((1, 2, 60), (0, 14, 6000)):
        if not (onT if sort else onL): continue
        a = [(2, q) for q in lihts(mets, 4 if sort else 14, 300 if sort else 4000)]
        for t in ((3, 4, 7, 8, 9, 10, 11, 12) if sort else (11, 12)):
            if (lt == t).any(): a += [(t, q) for q in lihts(yhte(lg[lt == t]), tol, m0)]
        a += [(1, q) for n, g in vesi.items() if VA[n] > (60 if sort else 5000) for q in lihts(g, 1 if sort else 4, 30)]
        if sort: a += [(1, q) for q in jv]
        a.sort(key=lambda q: KIHT[q[0]]); A[sort] = (a, STRtree([q for _, q in a]))
    W = {t: dict(r=[]) for t in tiles}
    for n in rd:
        k, w, l, nm, kate, nr, ka = TEED[n]; g = TG[n].simplify(.8)
        if l:
            m = g.interpolate(.5, normalized=True); t = (math.floor(m.x / S), math.floor(m.y / S))
            if t in W and (ka or tais[t]): p = list(shapely.segmentize(g, 12).coords); y0, y1 = float(maa(*p[0])) + .06, float(maa(*p[-1])) + .06; W[t]['r'].append((k, w, 1, nm, p, kate, nr, [max(y0 + (y1 - y0) * g.project(Point(q)) / g.length, float(maa(*q)) + .06) for q in p]))
            continue
        b = g.bounds
        for i in range(math.floor(b[0] / S), math.floor(b[2] / S) + 1):
            for j in range(math.floor(b[1] / S), math.floor(b[3] / S) + 1):
                if (i, j) in W and (ka or tais[i, j]): W[i, j]['r'] += [(k, w, 0, nm, list(q.coords), kate, nr, None) for q in jooned(shapely.clip_by_rect(g, i * S, j * S, i * S + S, j * S + S)) if q.length > .6]
    S_t = []; S_i = {}; po = bytearray(); bits = 0
    def sona(t):
        if t not in S_i: S_i[t] = len(S_t); S_t.append(t)
        return S_i[t]
    for t in tiles:
        i, j = t; tx, tz = i * S, j * S; ruut = box(tx, tz, tx + S, tz + S); alad = []; w = W[t]
        if A[tais[t]]:
            a, tree = A[tais[t]]
            for n in np.sort(tree.query(ruut, predicate='intersects')): alad += [(a[n][0], q) for q in polyd(shapely.clip_by_rect(a[n][1], tx, tz, tx + S, tz + S)) if q.area > 6]
        meri = []
        if RAND[j - Z0, i - X0]: meri = [q for q in polyd(ruut.difference(MAA.intersection(ruut))) if q.area > 20]; alad = [(a, p) for a, q in alad for p in polyd(q.difference(yhte(meri))) if p.area > 6] + [(0, p) for q in meri for p in polyd(q.simplify(2)) if p.area > 10] if meri else alad
        v = [(n, g) for n, g in vesi.items() if VA[n] > (60 if tais[t] else 5000) and g.intersects(ruut)]; vj = [q for q in jv if q.intersects(ruut)] if tais[t] else []; n = 17 if v or vj or meri else 5; u = np.linspace(0, S, n); xs, zs = np.meshgrid(tx + u, tz + u); h = maa(xs, zs)
        for m, g in v:
            q = shapely.contains_xy(g, xs, zs)
            if m in TASE: y = TASE[m]; h[q] = y - 1.6; r_ = ~q & (h < y + .3) & shapely.contains_xy(g.buffer(50), xs, zs); h[r_] = y + .4
            else: h[q] -= 2.6
        for g in vj: h[shapely.contains_xy(g, xs, zs)] -= 2.6
        if meri: q = shapely.contains_xy(yhte(meri), xs, zs); h[q] = -2; h[~q] = np.maximum(h[~q], .6)
        o = bytearray([n]); last = 0
        for v_ in np.round(h * 10).astype(int).ravel().tolist(): zz(o, v_ - last); last = v_
        BB = [q for q in (maja(b, tx, tz) for b in np.sort(BT.query(ruut, predicate='intersects')) if tx <= cx[b] < tx + S and tz <= cz[b] < tz + S) if q] if tais[t] else []; uv(o, len(BB)); last = 0
        for b in BB:
            zz(o, b['id'] - last); last = b['id']; o += bytes([K[b['k']], ST[b['s']], b['f']]); uv(o, round(b['H'] * 10)); uv(o, b['y']); o.append(0); uv(o, b['a']); p = list(b['g'].exterior.coords)[:-1]; uv(o, len(p)); punktid(o, p, tx, tz, .25); o.append(len(b['u']))
            for e, u_ in b['u']: uv(o, e); o.append(u_)
        RR = [(*q[:4], p, *q[5:]) for q in w['r'] for p in [q[4] if q[7] else lyhike(q[4], tx, tz, 1, False)] if len(p) > 1]; uv(o, len(RR))
        for c, wd, lvl, name, p, kate, nr, ys in RR:
            o.append(c | kate << 3 | bool(nr) << 5 | bool(ys) << 6)
            if nr: uv(o, nr)
            uv(o, round(wd * 10)); zz(o, lvl); uv(o, sona(name) + 1 if name else 0); uv(o, len(p)); punktid(o, p, tx, tz, 1)
            if ys:
                last = 0
                for v_ in np.round(10 * np.array(ys)).astype(int).tolist(): zz(o, v_ - last); last = v_
        Q = []
        for ty, g in alad:
            q = [lyhike(r.coords, tx, tz, 1) for r in (g.exterior, *[r for r in g.interiors if Polygon(r).area > (60 if tais[t] else 900)][:30])]; q = [r for r in q if len(r) > 2]
            if q: Q.append((ty, q))
        uv(o, len(Q))
        for ty, q in Q:
            o.append(ty); uv(o, len(q))
            for r in q: uv(o, len(r)); punktid(o, r, tx, tz, 1)
        p = [q for q in PUUD[PT.query(ruut, predicate='intersects')] if tx <= q[0] < tx + S and tz <= q[1] < tz + S] if tais[t] else []; uv(o, len(p)); punktid(o, p, tx, tz, 1); uv(o, 0); uv(o, 0)
        if any(q[0] == 2 for q in Q): h_ = ((i >> 1) * 73856093 ^ (j >> 1) * 19349663) % 7; o.append(1); o += (0x55555555 if math.dist((tx, tz), TAEVAS) < 2500 or h_ == 0 else (0x91A4C619, 0xE4B1936C, 0x6D9F27B6, 0xAA9AAA6A, 0x91A4C619, 0xF7DFBDFF)[h_ - 1]).to_bytes(4, 'little')
        else: o.append(0)
        li = i % R + j % R * R; po.append(li); uv(po, len(o)); po += o; bits |= 1 << li
    head = bytearray(b'E5\x02'); uv(head, len(S_t))
    for s in S_t: q = s.encode(); uv(head, len(q)); head += q
    uv(head, len(tiles)); d = gzip.compress(bytes(head + po), 9, mtime=0); os.makedirs(f'{VALJA}/b/{bi}', exist_ok=True); open(f'{VALJA}/b/{bi}/{bj}.bin', 'wb').write(d)
    return [bi, bj, base64.b64encode(bits.to_bytes(32, 'little')).decode()], len(d)

j, i = np.nonzero(UUS); BL = sorted({((a + X0) // R, (b + Z0) // R) for a, b in zip(i.tolist(), j.tolist())})
if len(sys.argv) > 2:
    for q in sys.argv[2:]: t1 = time.time(); print(q, plokk(tuple(map(int, q.split(','))))[1], 'bytes', round(time.time() - t1, 1), 's', flush=True)
    raise SystemExit
J = lambda n, o: json.dump(o, open(f'{VALJA}/{n}.json', 'w'), ensure_ascii=False, separators=(',', ':')); logi('blocks', len(BL)); plokid = []; kokku = 0
with ProcessPoolExecutor(4, mp_context=mp.get_context('fork')) as ex:
    for n, (p, l) in enumerate(ex.map(plokk, BL, chunksize=8)):
        plokid.append(p); kokku += l
        if n % 200 == 0: logi(n, kokku >> 20, 'MB')
J('indeks', dict(v=1, r=R, asumid=ASUM, linnaosad=vn, plokid=plokid)); logi('written', kokku)
# ---------- the map screen (the woods and lakes of the whole country are in the big set's), and the streets the arrow measures along; `yhendus`: [corner here, corner in the big set, metres]
rr = lambda g: [round(v) for p in g.coords for v in p]; kesk = shapely.line_interpolate_point(TG, .5, normalized=True); on = uues(shapely.get_x(kesk), shapely.get_y(kesk)); tl = lambda t: TAIS[math.floor(t.y / S) - Z0, math.floor(t.x / S) - X0]
KAS = [n for n in np.nonzero(on)[0] if TEED[n][6] or TEED[n][0] < 3 and tl(kesk[n])]
J('kaart', dict(mets=[], vesi=[], teed=[[TEED[n][0], TEED[n][3], rr(q)] for n in KAS if TEED[n][0] in (0, 1, 6) for q in [TG[n].simplify(8)] if q.length > 60]))
V = lambda p: (round(p[0], 1), round(p[1], 1)); L = [[V(p) for p in TG[n].coords] for n in KAS if TEED[n][0] < 2]; n_ = C.Counter(p for q in L for p in set(q)); id_ = {}; PN = []; EE = []
def nr_(p):
    if p not in id_: id_[p] = len(PN); PN.append(p)
    return id_[p]
for q in L:
    a = 0
    for k in range(1, len(q)):
        if k == len(q) - 1 or n_[q[k]] > 1: EE.append([nr_(q[a]), nr_(q[k]), max(1, round(sum(math.dist(u, v) for u, v in zip(q[a:k], q[a + 1:k + 1])))), 0]); a = k
d = json.load(open(SUUR + '/tanavad.json')); a = np.array(d['n'], float).reshape(-1, 2).cumsum(0) / 10; tree = STRtree(shapely.points(a)); aste = C.Counter(v for e in EE for v in e[:2]); q = np.array(PN); lp = np.pad(~UUS, 1); yh = []
for n in range(len(PN)):
    x, z = PN[n]; i, j = math.floor(x / S) - X0, math.floor(z / S) - Z0
    if aste[n] > 1 and (0 <= i < X1 - X0 and 0 <= j < Z1 - Z0) and not lp[j:j + 3, i:i + 3].any(): continue
    if not (VANA | TLN)[max(0, j - 1):j + 2, max(0, i - 1):i + 2].any(): continue
    k = int(tree.nearest(Point(x, z))); m = math.dist(a[k], (x, z))
    if m < (150 if aste[n] == 1 else 25): yh.append([n, k, max(1, round(m))])
o = []; u = v = 0
for x, z in PN: x, z = round(x * 10), round(z * 10); o += [x - u, z - v]; u, v = x, z
J('tanavad', dict(n=o, e=[v for e in EE for v in e[:3]], suur=len(a), yhendus=yh)); logi('corners', len(PN), 'streets', len(EE), 'joints', len(yh))
