# The water of level 5 that the tiles can not say by themselves -> l5/vesi.json: the surface along the rivers (never rising downstream) and the tiles of open water
# that no settlement touches (middle of the big lakes, the sea), which the converter leaves out. TOORED as for tools/l5/andmed; python vesi.py [folder of the country's indeks.json]
import base64, heapq, json, math, os, sys
import numpy as np, shapely, pyogrio, rasterio
SIIN = os.path.dirname(os.path.abspath(__file__)); JUUR = SIIN + '/../..'
T = os.environ.get('TOORED', JUUR + '/../toored'); G = T + '/etak/ETAK_EESTI_GPKG.gpkg'; X0, Y0, S = 542000, 6588000, 256
JOED = ['Emajõgi', 'Võhandu jõgi', 'Pärnu jõgi', 'Narva jõgi', 'Kasari jõgi', 'Navesti jõgi', 'Pedja jõgi', 'Põltsamaa jõgi', 'Halliste jõgi', 'Jägala jõgi', 'Keila jõgi', 'Piusa jõgi', 'Ahja jõgi', 'Väike Emajõgi', 'Õhne jõgi', 'Pirita jõgi', 'Valgejõgi', 'Loobu jõgi', 'Vigala jõgi', 'Reiu jõgi']
oma = lambda g: shapely.transform(g, lambda c: np.column_stack([c[:, 0] - X0, Y0 - c[:, 1]]))
def loe(kiht, where=None, cols=()):
    m, _, g, f = pyogrio.raw.read(G, layer=kiht, where=where, columns=list(cols)); return oma(shapely.force_2d(shapely.from_wkb(g))), f

dtm = rasterio.open(T + '/dtm25.tif'); H = dtm.read(1); A = ~dtm.transform
def korgus(x, z, r=0):                                                  # the lowest cell within r cells
    u, v = A * (x + X0, Y0 - z); i, j = int(u), int(v); a = H[max(0, j - r):j + r + 1, max(0, i - r):i + r + 1]; a = a[a > -100]; return float(a.min()) if a.size else None

vesi = np.concatenate([loe('E_203_vooluveekogu_a')[0], loe('E_202_seisuveekogu_a')[0]]); vesi = shapely.make_valid(vesi); puu = shapely.STRtree(vesi)

def pava(y):                                                            # the closest sequence that never falls
    B = []
    for v in y:
        B.append([v, 1])
        while len(B) > 1 and B[-2][0] > B[-1][0]: b = B.pop(); a = B[-1]; a[0] = (a[0] * a[1] + b[0] * b[1]) / (a[1] + b[1]); a[1] += b[1]
    return [v for v, n in B for _ in range(n)]

punktid = []
for nimi in JOED:
    g, _ = loe('E_203_vooluveekogu_j', f"nimetus = '{nimi}'")
    N, E, ix = [], {}, {}
    def solm(p):
        k = (round(p[0]), round(p[1]))
        if k not in ix: ix[k] = len(N); N.append(p); E[ix[k]] = []
        return ix[k]
    for l in (shapely.segmentize(g, 25) if len(g) else []):
        for q in getattr(l, 'geoms', [l]):
            c = [solm(p) for p in q.coords]
            for a, b in zip(c, c[1:]):
                if a != b: d = math.dist(N[a], N[b]); E[a].append((b, d)); E[b].append((a, d))
    if not N: print('no lines', nimi); continue
    # pieces that do not touch (dams, lakes) are joined by their nearest ends
    def osad():
        o = [-1] * len(N); n = 0
        for s in range(len(N)):
            if o[s] >= 0: continue
            st = [s]; o[s] = n
            while st:
                a = st.pop()
                for b, _ in E[a]:
                    if o[b] < 0: o[b] = n; st.append(b)
            n += 1
        return o, n
    P = np.array(N)
    while True:
        o, n = osad()
        if n == 1: break
        o = np.array(o); suur = np.bincount(o).argmax(); ots = [i for i in range(len(N)) if len(E[i]) < 2]; a = [i for i in ots if o[i] == suur] or list(np.where(o == suur)[0]); muu = [i for i in ots if o[i] != suur]
        best = min(((math.dist(N[i], N[j]), i, j) for i in muu for j in a), default=(1e9, 0, 0))
        if best[0] > 3000: break
        d, i, j = best; E[i].append((j, d)); E[j].append((i, d))
    h = [korgus(*p, r=1) for p in N]; o, n = osad(); o = np.array(o); seen = 0
    for k in range(n):
        I = [i for i in np.where(o == k)[0] if h[i] is not None]
        if len(I) < 20: continue
        ots = [i for i in I if len(E[i]) < 2] or I; suue = min(ots, key=lambda i: h[i]); D = {suue: 0}; Q = [(0, suue)]
        while Q:
            d, a = heapq.heappop(Q)
            if d > D[a]: continue
            for b, l in E[a]:
                if d + l < D.get(b, 1e18): D[b] = d + l; heapq.heappush(Q, (d + l, b))
        I = sorted([i for i in I if i in D], key=D.get)
        # only where the map has water as an area can the game draw a level; banks in a narrow cell lift a value, so the ends are not trusted alone
        vees = [i for i in I if len(puu.query(shapely.points(N[i]), predicate='intersects'))]
        if not vees: continue
        # bridges left in the terrain model and banks only ever lift a value: the lowest within 150 m along the river, then never falling
        s = np.array([D[i] for i in vees]); v = np.array([h[i] for i in vees]); y = pava([float(v[np.searchsorted(s, q - 150):np.searchsorted(s, q + 150, 'right')].min()) for q in s]); vork = set()
        for i, v in zip(vees, y):
            q = (int(N[i][0] // 100), int(N[i][1] // 100))
            if q not in vork: vork.add(q); punktid.append([round(N[i][0]), round(N[i][1]), round(v * 10)]); seen += 1
    print(nimi, 'points', seen)

kaust = sys.argv[1] if len(sys.argv) > 1 else JUUR + '/l5/koik'; I = json.load(open(kaust + '/indeks.json')); R = I['r']
on = {(i, j) for i, j, n in json.load(open(JUUR + '/l4/andmed/linn.json'))['tiles']}
for bi, bj, m in I['plokid']:
    q = base64.b64decode(m)
    on |= {(bi * R + n % R, bj * R + n // R) for n in range(R * R) if q[n >> 3] >> (n & 7) & 1}
# open water with no tile: 1 sea, lakes over 1 km2 with their height
lahedal = {(i + a, j + b) for i, j in on for a in range(-10, 11) for b in range(-10, 11)} - on
x0, x1, z0, z1 = min(i for i, j in on) - 10, max(i for i, j in on) + 10, min(j for i, j in on) - 10, max(j for i, j in on) + 10
meri = shapely.make_valid(loe('E_201_meri_a')[0])
# lakes as the separate waters they are (many share a name, the big ones are cut into map sheets)
jg, jf = loe('E_202_seisuveekogu_a', cols=['nimetus']); jg = shapely.make_valid(jg[shapely.area(jg) > 500])
osad = [q for q in shapely.get_parts(shapely.union_all(jg)) if q.geom_type == 'Polygon' and q.area > 1000]; nimepuu = shapely.STRtree(jg)
jarved = []
for g in osad:
    k = nimepuu.query(g.representative_point(), predicate='intersects'); k = max(k, key=lambda n: jg[n].area) if len(k) else None; jarved.append(('' if k is None else str(jf[0][k] or ''), g))
def pind(g):                                                            # the still surface of a lake: the low side of the terrain model inside it (crater walls and banks only lift)
    a, b, c, d = g.bounds; n = 60 if g.area > 1e6 else 14 if g.area > 1e4 else 6; xs, zs = np.meshgrid(np.linspace(a, c, n), np.linspace(b, d, n)); m = shapely.contains_xy(g, xs, zs)
    v = [korgus(x, z) for x, z in zip(xs[m], zs[m])] or [korgus(*g.representative_point().coords[0])]; v = [q for q in v if q is not None]
    return float(np.percentile(v, 50 if g.area > 1e6 else 20)) if v else None
tase = [pind(g) for n, g in jarved]
lp = shapely.STRtree([g for n, g in jarved])                          # a lake has one level: the river's points inside it go
sees = set(lp.query(shapely.points([p[:2] for p in punktid]), predicate='intersects')[0].tolist()); punktid = [p for i, p in enumerate(punktid) if i not in sees]
for (nimi, g), y in zip(jarved, tase):                                    # one point of the level in every tile that has a piece of it
    if y is None: continue
    a, b, c, d = g.bounds; shapely.prepare(g)
    for i in range(int(a // S), int(c // S) + 1):
        for j in range(int(b // S), int(d // S) + 1):
            if (i, j) not in on or not shapely.intersects(g, shapely.box(i * S, j * S, i * S + S, j * S + S)): continue
            for q in shapely.get_parts(shapely.clip_by_rect(g, i * S, j * S, i * S + S, j * S + S)):
                if q.geom_type == 'Polygon' and q.area > 100: p = q.representative_point(); punktid.append([round(p.x), round(p.y), round(y * 10)])
# the far side of Peipsi is Russia and not in the database: its outline by hand, lon lat
from pyproj import Transformer
tr = Transformer.from_crs(4326, 3301, always_xy=True)
taga = oma(shapely.Polygon([tr.transform(*p) for p in [(27.35, 59.0), (27.75, 58.98), (27.9, 58.75), (27.8, 58.45), (27.55, 58.3), (27.75, 58.2), (28.25, 58.05), (28.3, 57.82), (27.8, 57.85), (27.55, 58.0), (27.4, 58.2), (27.45, 58.45), (27.2, 58.75)]]))
suured = [(y, g) for (n, g), y in zip(jarved, tase) if y is not None and g.area > 1e6]
peipsi = max(((g.area, y) for (n, g), y in zip(jarved, tase) if y is not None and g.bounds[2] > 150000 and g.bounds[1] < 100000), default=None)   # the one that reaches the Russian side
if peipsi: suured.append((peipsi[1], taga))
for y, g in suured:                                                     # a big lake is water to its middle, however far from land
    a, b, c, d = g.bounds; I_, J_ = np.meshgrid(np.arange(max(x0, int(a // S)), min(x1 + 40, int(c // S)) + 1), np.arange(max(z0, int(b // S)), min(z1, int(d // S)) + 1)); shapely.prepare(g); m = shapely.intersects_xy(g, I_ * S + S / 2, J_ * S + S / 2)
    lahedal |= set(zip(I_[m].tolist(), J_[m].tolist())) - on
L = sorted(lahedal, key=lambda t: (t[1], t[0])); K = shapely.box(np.array([i * S for i, j in L]), np.array([j * S for i, j in L]), np.array([i * S + S for i, j in L]), np.array([j * S + S for i, j in L]))
liik = {}
for y, g in [(None, q) for q in meri] + suured:
    shapely.prepare(g)
    for n in np.where(shapely.intersects(g, K))[0]:
        if L[n] not in liik and shapely.intersection(g, K[n]).area > .03 * S * S: liik[L[n]] = -999 if y is None else round(y * 10)
read = []                                                               # rows of tiles: [level in dm or -999 for the sea, j, first i, last i]
for i, j in sorted(liik, key=lambda t: (t[1], t[0])):
    v = liik[i, j]
    if read and read[-1][0] == v and read[-1][1] == j and read[-1][3] == i - 1: read[-1][3] = i
    else: read.append([v, j, i, i])
d = np.diff(np.array([[0, 0, 0]] + punktid), axis=0)
json.dump(dict(ruudud=read, joed=d.ravel().tolist()), open(JUUR + '/l5/vesi.json', 'w'), separators=(',', ':'))
print('water tiles', len(liik), 'rows', len(read), 'river points', len(punktid), 'bytes', os.path.getsize(JUUR + '/l5/vesi.json'), 'lakes', len(jarved), 'Peipsi', peipsi)
