#!/usr/bin/env python3
# A piece of the country the big data set (retardi-o/shitbox-2) does not have: the road from Tartu to Taevaskoja and the woods around the walls. -> l5/lisa: blocks as in VORMING.md, indeks.json, kaart.json, tanavad.json. l5/allikas.js puts them beside the rest.
# Source: Overture Maps (OpenStreetMap contributors, ODbL) as pickles made by lisa_lae.py in TOORED, heights from the public terrain tiles (AWS terrarium), fitted to the heights of the big set where they meet.
# TOORED=folder python lisa.py path/to/v3
import base64, collections as C, gzip, heapq, io, json, math, os, pickle, sys, warnings, urllib.request
import numpy as np, shapely
from PIL import Image
from pyproj import Transformer
from shapely import STRtree, box
from shapely.geometry import LineString, Point, Polygon
from shapely.geometry.polygon import orient
from shapely.ops import substring, unary_union
SIIN = os.path.dirname(os.path.abspath(__file__)); JUUR = os.path.abspath(SIIN + '/../../..'); sys.path.append(JUUR + '/tools/l4/andmed')
from reeglid import K, STIIL
warnings.filterwarnings('ignore')
UUED = 'rehi palk saun laut silo alevi mois moisa_abi kultuurimaja suvila_vana aiamaja peipsi tuletorn tuulik veetorn maakirik vare'.split(); ST = {n: i for i, n in enumerate(STIIL + UUED)}
T = os.environ['TOORED']; SUUR = sys.argv[1]; VALJA = JUUR + '/l5/lisa'; S = 256; R = 16; SIHT = (137750, 143155)
tr = Transformer.from_crs(4326, 3301, always_xy=True); inv = Transformer.from_crs(3301, 4326, always_xy=True)
def xz(g):
    def f(c): e, n = tr.transform(c[:, 0], c[:, 1]); return np.column_stack([e - 542000, 6588000 - n])
    return shapely.transform(g, f)
def lae(n): return [(shapely.make_valid(xz(shapely.from_wkb(r['geometry']))), r) for r in pickle.load(open(f'{T}/{n}.pkl', 'rb'))]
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
# ---------- what the big set has: which tiles, and their heights
IDX = json.load(open(SUUR + '/indeks.json')); BIT = {(a, b): base64.b64decode(m) for a, b, m in IDX['plokid']}
def olemas(i, j):
    q = BIT.get((i // R, j // R)); n = i % R + j % R * R
    return bool(q and q[n >> 3] >> (n & 7) & 1)
PL = {}
def vanad(i, j):                                                       # heights of a tile of the big set, 17 x 17
    k = (i // R, j // R)
    if k not in PL:
        b = gzip.decompress(open(f'{SUUR}/b/{k[0]}/{k[1]}.bin', 'rb').read()); p = [3]
        def u():
            v = 0; m = 1
            while 1:
                c = b[p[0]]; p[0] += 1; v += (c & 127) * m; m *= 128
                if not c & 128: return v
        for _ in range(u()): l = u(); p[0] += l
        t = {}
        for _ in range(u()):
            n = b[p[0]]; p[0] += 1; l = u(); q = p[0]; e = q + l; p[0] = q; m = b[p[0]]; p[0] += 1; h = []; v = 0
            for _ in range(m * m): w = u(); v += -(w + 1) // 2 if w % 2 else w // 2; h.append(v / 10)
            t[n] = np.array(h).reshape(m, m); p[0] = e
        PL[k] = t
    H = PL[k][i % R + j % R * R]; n = len(H); u = np.arange(17) * (n - 1) / 16; a = np.minimum(u.astype(int), n - 2); f = u - a
    Q = H[a] * (1 - f)[:, None] + H[a + 1] * f[:, None]; return Q[:, a] * (1 - f) + Q[:, a + 1] * f
# ---------- roads
def tee(r):
    c, su = r['class'], r.get('subtype'); kate = {'gravel': 1, 'unpaved': 1, 'dirt': 2, 'paving_stones': 3}.get(((r.get('road_surface') or [{}])[0] or {}).get('value'))
    if su == 'rail': return 6, 3.2, 0
    k, w, d = {'trunk': (0, 10, 0), 'primary': (0, 9, 0), 'secondary': (0, 8, 0), 'tertiary': (1, 6.5, 0), 'unclassified': (1, 5, 1), 'residential': (1, 5, 0), 'living_street': (1, 5, 0), 'service': (2, 4, 0), 'track': (2, 3, 2), 'unknown': (2, 3.5, 1), 'pedestrian': (3, 2.4, 0), 'footway': (3, 1.8, 0), 'cycleway': (3, 2.4, 0), 'path': (3, 1.6, 2), 'steps': (3, 1.8, 0)}.get(c, (2, 3.5, 1))
    return k, w, d if kate is None else kate
TEED = []                                                              # (class, width, level, name, line, surface, number)
for g, r in lae('segment'):
    if r.get('subtype') == 'water': continue
    k, w, kate = tee(r); nm = ((r.get('names') or {}).get('primary') or '').replace(' tänav', ' tn') if k < 3 else ''; nr = 0
    for q in r.get('routes') or []:
        if str(q.get('ref') or '').isdigit() and 0 < int(q['ref']) < 100000 and k < 2: nr = min(nr or 99999, int(q['ref']))
    for g in jooned(g):
        sild = [f.get('between') or [0, 1] for f in r.get('road_flags') or [] if 'is_bridge' in (f.get('values') or [])]; tunnel = any('is_tunnel' in (f.get('values') or []) for f in r.get('road_flags') or [])
        if tunnel: continue
        cuts = sorted({0, 1, *[v for a in sild for v in a]})
        for a, b in zip(cuts, cuts[1:]):
            q = substring(g, a, b, normalized=True)
            if q.geom_type == 'LineString' and q.length > .4: TEED.append((k, w, int(any(x <= (a + b) / 2 <= y for x, y in sild)), nm, q, kate, nr))
# the way there: the shortest along the bigger roads from any tile the big set has
V = lambda p: (round(p[0], 1), round(p[1], 1)); N = C.defaultdict(list)
for k, w, l, nm, g, kate, nr in TEED:
    if k > 2: continue
    c = [V(p) for p in g.coords]; f = {0: 1, 1: 1.25, 2: 2.2}[k]
    for a, b in zip(c, c[1:]): d = math.dist(a, b) * f; N[a].append((b, d)); N[b].append((a, d))
alg = min((p for p in N if math.dist(p, SIHT) < 900), key=lambda p: math.dist(p, SIHT)); D = {alg: 0}; E = {}; Q = [(0, alg)]; ots = None; comp = 0
while Q:
    d, p = heapq.heappop(Q)
    if d > D[p]: continue
    i, j = math.floor(p[0] / S), math.floor(p[1] / S)
    if olemas(i, j) and all(olemas(i + a, j + b) for a in (-1, 0, 1) for b in (-1, 0, 1)): ots = p; break
    for q, w in N[p]:
        if d + w < D.get(q, 1e9): D[q] = d + w; E[q] = p; heapq.heappush(Q, (d + w, q))
assert ots, 'no way there'
tee_ = [ots]
while tee_[-1] in E: tee_.append(E[tee_[-1]])
RADA = LineString(tee_); print('the way', round(RADA.length), 'm from', ots, 'to', alg, flush=True)
ALA = unary_union([RADA.buffer(420), Point(SIHT).buffer(1150), LineString([SIHT, (136527, 143963)]).buffer(500)])
a, b, c, d = ALA.bounds; TILES = [(i, j) for i in range(math.floor(a / S), math.floor(c / S) + 1) for j in range(math.floor(b / S), math.floor(d / S) + 1) if not olemas(i, j) and box(i * S, j * S, i * S + S, j * S + S).intersects(ALA)]
TS = set(TILES); print('tiles', len(TILES), flush=True); X0, Z0 = min(i for i, j in TILES) - 2, min(j for i, j in TILES) - 2; X1, Z1 = max(i for i, j in TILES) + 3, max(j for i, j in TILES) + 3
# ---------- heights on a 16 m grid
Z = 13; gx, gz = np.meshgrid(np.arange(X0 * S, X1 * S + 1, 16.), np.arange(Z0 * S, Z1 * S + 1, 16.)); lon, lat = inv.transform(gx + 542000, 6588000 - gz); n = 2 ** Z
px, py = (lon + 180) / 360 * n * 256 - .5, (1 - np.arcsinh(np.tan(np.radians(lat))) / math.pi) / 2 * n * 256 - .5; tx0, ty0 = int(px.min() // 256), int(py.min() // 256); tx1, ty1 = int((px.max() + 1) // 256), int((py.max() + 1) // 256)
M = np.zeros(((ty1 - ty0 + 1) * 256, (tx1 - tx0 + 1) * 256), 'f4')
def ruut(q):
    x, y = q; f = f'{T}/h_{Z}_{x}_{y}.png'
    if not os.path.exists(f): d = urllib.request.urlopen(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{Z}/{x}/{y}.png', timeout=30).read(); open(f, 'wb').write(d)
    a = np.asarray(Image.open(f).convert('RGB')).astype('f4'); M[(y - ty0) * 256:(y - ty0) * 256 + 256, (x - tx0) * 256:(x - tx0) * 256 + 256] = a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256 - 32768
from concurrent.futures import ThreadPoolExecutor
with ThreadPoolExecutor(8) as ex: list(ex.map(ruut, [(x, y) for x in range(tx0, tx1 + 1) for y in range(ty0, ty1 + 1)]))
u, v = px - tx0 * 256, py - ty0 * 256; i, j = u.astype(int), v.astype(int); fu, fv = u - i, v - j; HH = (M[j, i] * (1 - fu) + M[j, i + 1] * fu) * (1 - fv) + (M[j + 1, i] * (1 - fu) + M[j + 1, i + 1] * fu) * fv
def sile(a, r):                                                        # gaussian blur, r in cells
    k = np.exp(-np.arange(-int(3 * r), int(3 * r) + 1) ** 2 / (2 * r * r)); k /= k.sum(); m = len(k) // 2
    for ax in (0, 1): p = np.pad(a, [(m, m) if ax == t else (0, 0) for t in (0, 1)], 'edge'); a = np.apply_along_axis(lambda q: np.convolve(q, k, 'valid'), ax, p)
    return a
HH = sile(HH, 1.6)
# fitted to the neighbours: the difference at their tiles, spread out and dying away
vahe = np.zeros(HH.shape); kaal = np.zeros(HH.shape)
for i in range(X0, X1):
    for j in range(Z0, Z1):
        if olemas(i, j): a, b = (j - Z0) * 16, (i - X0) * 16; vahe[a:a + 17, b:b + 17] = vanad(i, j) - HH[a:a + 17, b:b + 17]; kaal[a:a + 17, b:b + 17] = 1
fix = np.where(kaal > 0, vahe, 0)
for r in (2, 5, 12, 25): a, b = sile(vahe * kaal, r), sile(kaal, r); m = (kaal == 0) & (b > .02) & (fix == 0); fix[m] = (a[m] / b[m]) * np.minimum(1, b[m] * 3)
print('fit', round(float(vahe[kaal > 0].mean()), 2), '+-', round(float(vahe[kaal > 0].std()), 2)); HH = HH + sile(fix, 1.5) * (kaal == 0) + vahe * kaal
def maa(x, z):
    u, v = np.clip((np.asarray(x, float) - X0 * S) / 16, 0, HH.shape[1] - 1.001), np.clip((np.asarray(z, float) - Z0 * S) / 16, 0, HH.shape[0] - 1.001); i, j = u.astype(int), v.astype(int); fu, fv = u - i, v - j
    return (HH[j, i] * (1 - fu) + HH[j, i + 1] * fu) * (1 - fv) + (HH[j + 1, i] * (1 - fu) + HH[j + 1, i + 1] * fu) * fv
# ---------- water: lakes and rivers lie flat, their beds 1.5 m lower
KAST = box(X0 * S, Z0 * S, X1 * S, Z1 * S); MA = unary_union([box(i * S, j * S, i * S + S, j * S + S) for i, j in TILES]); VESI = []; jogi = []
for g, r in lae('water'):
    if not g.intersects(MA): continue
    if polyd(g): VESI += [q for q in polyd(g) if q.area > 60]
    elif r['class'] == 'river' or r['class'] == 'canal': jogi += jooned(g)
u = unary_union(VESI) if VESI else Polygon(); VESI += [q for g in jogi for q in polyd(g.buffer(3.5, cap_style='flat').difference(u)) if q.area > 60]
print('water', len(VESI), flush=True)
def tase(g):                                                           # rivers fall slowly: the level is the lowest ground nearby
    m = shapely.contains_xy(g.buffer(14), gx, gz)
    if not m.any(): return
    if g.area / max(1, g.length) ** 2 > .02: HH[m] = np.minimum(HH[m], np.percentile(HH[m], 20)); y = np.percentile(HH[m], 20); HH[shapely.contains_xy(g, gx, gz)] = y; return
    from numpy.lib.stride_tricks import sliding_window_view as sw
    b = g.bounds; a0, a1 = max(6, int((b[1] - Z0 * S) / 16) - 3), min(HH.shape[0] - 7, int((b[3] - Z0 * S) / 16) + 4); b0, b1 = max(6, int((b[0] - X0 * S) / 16) - 3), min(HH.shape[1] - 7, int((b[2] - X0 * S) / 16) + 4)
    lo = sw(HH[a0 - 6:a1 + 6, b0 - 6:b1 + 6], (13, 13)).min((2, 3)); s = m[a0:a1, b0:b1]; lo = lo[:s.shape[0], :s.shape[1]]; w = HH[a0:a1, b0:b1]; w[s] = np.minimum(w[s], lo[s] + .4)
vk = kaal > 0; enne = HH.copy()
for g in VESI: tase(g)
HH[vk] = enne[vk]
# ---------- areas
KIHT = {8: 0, 3: 1, 10: 2, 9: 3, 11: 4, 2: 5, 12: 6, 4: 7, 5: 8, 6: 9, 7: 10, 13: 11, 1: 12, 0: 13}; ALAD = []
def ala(t, g, tol, m):
    if not g.intersects(MA): return
    for q in polyd(shapely.make_valid(shapely.intersection(g, KAST))):
        q = shapely.make_valid(q.simplify(tol)); ALAD.extend((t, r) for r in polyd(q) if r.area > m)
LU = {'farmland': 11, 'residential': 10, 'farmyard': 9, 'industrial': 9, 'commercial': 9, 'quarry': 9, 'garages': 9, 'construction': 9, 'pitch': 7, 'track': 7, 'cemetery': 8, 'park': 3, 'orchard': 3, 'recreation_ground': 7}; LA = {'wood': 2, 'forest': 2, 'scrub': 3, 'shrub': 3, 'heath': 3, 'wetland': 12, 'beach': 4, 'sand': 4}
METS = []
for n, W_ in (('land_use', LU), ('land', LA)):
    for g, r in lae(n):
        t = W_.get(r['class'])
        if t is None or not polyd(g) or not g.intersects(MA): continue
        if t == 2: METS.append(g)
        else: ala(t, g, 2, 60)
osm = unary_union([g for g in METS]); katab = osm.intersection(MA).area / MA.area
METS += [g for g, r in lae('land_cover') if r['subtype'] == 'forest' and g.intersects(MA)]                                       # woods OpenStreetMap has not drawn, from the satellite picture
lage = unary_union([g for t, g in ALAD if t in (11, 10, 9, 8, 7)] + [t[4].buffer(t[1] / 2 + 2) for t in TEED if t[0] in (0, 1, 6) and t[4].intersects(MA)]); mets = unary_union([osm, unary_union(METS).difference(lage)]).intersection(MA.buffer(50)); print('woods', round(katab, 2), '->', round(mets.intersection(MA).area / MA.area, 2), flush=True)
ala(2, mets, 3, 300)
for g in VESI: ala(1, g, 1, 12)
ALAD.sort(key=lambda q: KIHT[q[0]])
# ---------- houses
tt = STRtree([t[4] for t in TEED]); autot = [k for k, t in enumerate(TEED) if t[0] < 3]; at_ = STRtree([TEED[k][4] for k in autot]); B = []; KO = ('puit', 'eramu_vana', 'eramu_nouk', 'eramu_vana', 'eramu_uus'); kula = [g for g, r in lae('land_use') if r['class'] in ('residential', 'farmyard')]; kt = STRtree(kula)
for k_, (g, r) in enumerate(lae('building')):
    if not polyd(g): continue
    g = max(polyd(g), key=lambda q: q.area); c = g.centroid; t = (math.floor(c.x / S), math.floor(c.y / S))
    if t not in TS or g.area < 10 or g.length / 4 > 90: continue
    s = Polygon(g.exterior).simplify(.35); pt = lyhike(list(s.exterior.coords)[:-1], t[0] * S, t[1] * S, .25); s = Polygon(pt) if len(pt) > 2 else None
    if s is None or not s.is_valid or s.area < 8: continue
    A = s.area; su, cl = r.get('subtype') or '', r.get('class') or ''; h = (k_ * 2654435761 >> 7) % 97; q = list(s.minimum_rotated_rectangle.exterior.coords); L = max(math.dist(q[0], q[1]), math.dist(q[1], q[2]))
    if cl == 'apartments' or A > 230 and cl == 'terrace': k, st, f, H, y = 'korter', 'alevi', 2, 8, 1970
    elif su == 'religious' and A > 90: k, st, f, H, y = 'kirik', 'maakirik', 1, 9, 1880
    elif su == 'education': k, st, f, H, y = 'kool', 'kool_nouk', 2, 8, 1970
    elif A >= 400 or su == 'agricultural' and A > 200: k, st, f, H, y = 'ladu', 'laut', 1, 5.5, 1975
    elif su == 'commercial' or su == 'industrial': k, st, f, H, y = 'ladu', 'ladu', 1, 5, 1980
    elif A < 62 or 'garage' in cl or cl in ('shed', 'hut', 'shelter', 'carport', 'roof'): k, st, f, H, y = ('garaaz', 'garaaz', 1, 3, 1980) if 'garage' in cl else ('kuur', ('palk', 'saun', 'kuur', 'kuur', 'kuur')[h % 5], 1, 3.2, 1950)
    else: k, st, f, H, y = ('kuur', 'palk', 1, 4.2, 1930) if h % 4 == 0 and A < 130 and cl != 'house' else ('eramu', 'rehi' if L * L > 2.4 * A and A > 150 and h % 2 else KO[h % 5], 1 + (h % 3 == 0), 5.5 + 2 * (h % 3 == 0), 1920 + h)
    s = orient(s, 1); e = list(s.exterior.coords); best = None; m = at_.nearest(Point(c.x, c.y)); near = TEED[autot[m]][4]
    for n in range(len(e) - 1):                                          # a door in the wall that looks to the nearest road
        l = math.dist(e[n], e[n + 1])
        if l < 1.8: continue
        p = Point((e[n][0] + e[n + 1][0]) / 2, (e[n][1] + e[n + 1][1]) / 2); d = p.distance(near) - min(l, 8) * .3
        if best is None or d < best[0]: best = (d, n)
    B.append(dict(id=k_ + 900000000, t=t, g=s, k=k, s=st, f=f, H=H, y=y, u=[(best[1], 128)] if best else [], x=c.x, z=c.y))
print('houses', len(B), flush=True)
# ---------- into tiles
W = {t: dict(b=[], r=[], a=[], t=[], o=[]) for t in TILES}; kp = STRtree([box(i * S, j * S, i * S + S, j * S + S) for i, j in TILES])
for b in B: W[b['t']]['b'].append(b)
bt = STRtree([b['g'] for b in B]); VT = STRtree(VESI) if VESI else None
for k, w, l, nm, g, kate, nr in TEED:
    if not len(kp.query(g, predicate='intersects')): continue
    g = g.simplify(.8)
    if l:
        L = g.length; a, b = g.coords[0], g.coords[-1]; o = lambda q: float(maa(*q)); y0, y1 = o(a), o(b); vv = [HHv for q in (VT.query(g, predicate='intersects') if VT else []) for HHv in [float(np.min(maa(*np.array(g.intersection(VESI[q]).representative_point().coords[0]))))]]
        y0 = max(y0, *(v + 1.8 for v in vv), y0); y1 = max(y1, *(v + 1.8 for v in vv), y1); p = list(shapely.segmentize(g, 12).coords); ys = [y0 + (y1 - y0) * g.project(Point(q)) / L for q in p]; m = g.interpolate(.5, normalized=True); t = (math.floor(m.x / S), math.floor(m.y / S))
        if t in W: W[t]['r'].append((k, w, 1, nm, p, kate, nr, ys))
        continue
    for q in kp.query(g, predicate='intersects'):
        t = TILES[q]
        for q_ in jooned(g.intersection(box(t[0] * S, t[1] * S, t[0] * S + S, t[1] * S + S))):
            if q_.length > .6: W[t]['r'].append((k, w, 0, nm, list(q_.coords), kate, nr, None))
for t_, g in ALAD:
    for k in kp.query(g, predicate='intersects'):
        t = TILES[k]
        for q in polyd(shapely.clip_by_rect(g, t[0] * S, t[1] * S, t[0] * S + S, t[1] * S + S)):
            if q.area > 6: W[t]['a'].append((t_, q))
for g, r in lae('land'):
    if r['subtype'] != 'tree': continue
    for q in ([g] if g.geom_type == 'Point' else [l.interpolate(d) for l in jooned(g) for d in np.arange(0, l.length, 8)]):
        t = (math.floor(q.x / S), math.floor(q.y / S))
        if t in W and not len(bt.query(q, predicate='dwithin', distance=1.2)) and all(TEED[k][4].distance(q) > TEED[k][1] / 2 + .3 for k in tt.query(q.buffer(6))): W[t]['t'].append((q.x, q.y))
BL = C.defaultdict(list)
for t in TILES: BL[t[0] // R, t[1] // R].append(t)
os.makedirs(VALJA + '/b', exist_ok=True); plokid = []; kokku = 0
for (bi, bj), tiles in sorted(BL.items()):
    S_t = []; S_i = {}; po = bytearray(); bits = 0
    def sona(t):
        if t not in S_i: S_i[t] = len(S_t); S_t.append(t)
        return S_i[t]
    for t in tiles:
        i, j = t; w = W[t]; tx, tz = i * S, j * S; xs, zs = np.meshgrid(tx + np.arange(17) * 16., tz + np.arange(17) * 16.); h = maa(xs, zs); v = any(a == 1 for a, _ in w['a'])
        if v: h = np.where(shapely.contains_xy(unary_union([g for g in VESI if g.intersects(box(tx, tz, tx + S, tz + S))] or [Polygon()]), xs, zs), h - 1.5, h)
        n = 17 if v else 9 if len(w['b']) > 2 else 5
        while n < 17:
            q = h[::16 // (n - 1), ::16 // (n - 1)]; u = np.arange(17) * (n - 1) / 16; a = np.minimum(u.astype(int), n - 2); f = u - a; q = q[a] * (1 - f)[:, None] + q[a + 1] * f[:, None]
            if np.abs(q[:, a] * (1 - f) + q[:, a + 1] * f - h).max() <= .8: break
            n = n * 2 - 1
        h = h[::16 // (n - 1), ::16 // (n - 1)]; o = bytearray([n]); last = 0
        for v in np.round(h * 10).astype(int).ravel(): zz(o, int(v) - last); last = int(v)
        BB = sorted(w['b'], key=lambda b: b['id']); uv(o, len(BB)); last = 0
        for b in BB:
            zz(o, b['id'] - last); last = b['id']; o += bytes([K[b['k']], ST[b['s']], b['f']]); uv(o, round(b['H'] * 10)); uv(o, b['y']); o.append(0); uv(o, 0)
            p = list(b['g'].exterior.coords)[:-1]; uv(o, len(p)); punktid(o, p, tx, tz, .25); o.append(len(b['u']))
            for e, u in b['u']: uv(o, e); o.append(u)
        RR = []
        for q in w['r']:
            p = q[4] if q[7] else lyhike(q[4], tx, tz, 1, False)
            if len(p) > 1: RR.append((*q[:4], p, *q[5:]))
        uv(o, len(RR))
        for c, wd, lvl, name, p, kate, nr, ys in RR:
            o.append(c | kate << 3 | bool(nr) << 5 | bool(ys) << 6)
            if nr: uv(o, nr)
            uv(o, round(wd * 10)); zz(o, lvl); uv(o, sona(name) + 1 if name else 0); uv(o, len(p)); punktid(o, p, tx, tz, 1)
            if ys:
                last = 0
                for v in np.round(10 * np.array(ys)).astype(int).tolist(): zz(o, v - last); last = v
        A = []
        for ty, g in w['a']:
            q = [lyhike(r.coords, tx, tz, 1) for r in (g.exterior, *[r for r in g.interiors if Polygon(r).area > 60][:30])]; q = [r for r in q if len(r) > 2]
            if q: A.append((ty, q))
        uv(o, len(A))
        for ty, q in A:
            o.append(ty); uv(o, len(q))
            for r in q: uv(o, len(r)); punktid(o, r, tx, tz, 1)
        uv(o, len(w['t'])); punktid(o, w['t'], tx, tz, 1); uv(o, 0); uv(o, 0)
        if any(q[0] == 2 for q in w['a']): o.append(1); o += (0x55555555 if math.dist((tx, tz), SIHT) < 2500 else 0x91A4C619).to_bytes(4, 'little')          # pines on the sand of Taevaskoja, mixed elsewhere
        else: o.append(0)
        li = i % R + j % R * R; po.append(li); uv(po, len(o)); po += o; bits |= 1 << li
    head = bytearray(b'E5\x02'); uv(head, len(S_t))
    for s in S_t: q = s.encode(); uv(head, len(q)); head += q
    uv(head, len(tiles)); d = gzip.compress(bytes(head + po), 9, mtime=0); os.makedirs(f'{VALJA}/b/{bi}', exist_ok=True); open(f'{VALJA}/b/{bi}/{bj}.bin', 'wb').write(d); kokku += len(d); plokid.append([bi, bj, base64.b64encode(bits.to_bytes(32, 'little')).decode()])
J = lambda n, o: json.dump(o, open(f'{VALJA}/{n}.json', 'w'), ensure_ascii=False, separators=(',', ':')); J('indeks', dict(v=1, r=R, asumid=['Taevaskoja'], linnaosad=['Põlva vald'], plokid=plokid))
rr = lambda g: [round(v) for p in g.coords for v in p]; J('kaart', dict(mets=[[rr(q.exterior)] for t, g in ALAD if t == 2 for q in polyd(g.simplify(15)) if q.area > 30000], vesi=[[rr(q.exterior)] for t, g in ALAD if t == 1 for q in polyd(g.simplify(5)) if q.area > 3000], teed=[[c, nm, rr(q)] for c, w, l, nm, g, *_ in TEED if c in (0, 1, 6) for q in jooned(g.simplify(5).intersection(MA)) if q.length > 40]))
# ---------- the streets the arrow measures along; `yhendus`: the corners where they go on in the big set
MB = MA.buffer(60); L = [[V(p) for p in q.coords] for c, w, l, nm, g, *_ in TEED if c < 3 for q in jooned(g.intersection(MB)) if q.length > 1]; n_ = C.Counter(p for q in L for p in set(q)); id_ = {}; PN = []; EE = []
def nr_(p):
    if p not in id_: id_[p] = len(PN); PN.append([round(p[0] * 10), round(p[1] * 10)])
    return id_[p]
for q in L:
    a = 0
    for k in range(1, len(q)):
        if k == len(q) - 1 or n_[q[k]] > 1: EE.append([nr_(q[a]), nr_(q[k]), round(sum(math.dist(u, v) for u, v in zip(q[a:k], q[a + 1:k + 1]))), 0]); a = k
yh = [i for i, p in enumerate(PN) if olemas(math.floor(p[0] / 10 / S), math.floor(p[1] / 10 / S))]; J('tanavad', dict(n=PN, e=EE, yhendus=yh)); print('bytes', kokku, 'corners', len(PN), 'joints', len(yh), 'blocks', len(plokid))
