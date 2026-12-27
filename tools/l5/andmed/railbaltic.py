#!/usr/bin/env python3
# The line of Rail Baltic through Estonia, as it is being built -> l5/andmed/railbaltic.json: { rada: [dx, dz, dy, ...] a point every 25 m in decimetres, jaamad: [[id, name, metres along the line]] }
# Source: Overture Maps (OpenStreetMap contributors, ODbL), the railway named Rail Baltica in segment.pkl (lisa_lae.py), ground heights from the game's own map (the big set, l5/lisa and Tallinn).
# The line stays above the ground, climbs no steeper than 2.5 % and passes 6.5 m over roads; near a station it stays low and crosses them level.
# TOORED=folder python railbaltic.py path/to/v3
import base64, gzip, heapq, json, math, os, pickle, sys, numpy as np, shapely
from pyproj import Transformer
JUUR = os.path.abspath(os.path.dirname(os.path.abspath(__file__)) + '/../../..'); SUUR = sys.argv[1]; tr = Transformer.from_crs(4326, 3301, always_xy=True); D = 25
def mu(c): e, n = tr.transform(c[:, 0], c[:, 1]); return np.column_stack([e - 542000, 6588000 - n])
s = [q for q in pickle.load(open(os.environ['TOORED'] + '/segment.pkl', 'rb')) if q['subtype'] == 'rail' and str((q['names'] or {}).get('primary')).startswith('Rail Baltic')]
L = [l for g in s for l in [shapely.transform(shapely.from_wkb(g['geometry']), mu)] if l.geom_type == 'LineString']
# one way from Ulemiste to the border: over the points of the tracks, small gaps between pieces allowed at a price
P = []; N = []
for l in L:
    p = shapely.get_coordinates(shapely.segmentize(l, 40)); a = len(P); P += p.tolist(); N += [[] for _ in p]
    for i in range(a + 1, len(P)): d = math.dist(P[i], P[i - 1]); N[i].append((i - 1, d)); N[i - 1].append((i, d))
P = np.array(P); T = shapely.STRtree(shapely.points(P)); a, b = T.query(shapely.points(P), predicate='dwithin', distance=130)
for i, j in zip(a.tolist(), b.tolist()):
    if i != j: d = math.dist(P[i], P[j]); N[i].append((j, d * 3 + (4 if d > .5 else 0)))
algus = int(T.nearest(shapely.Point(4789, 536))); lopp = int(np.argmin(np.hypot(P[:, 0] + 15506, P[:, 1] - 173007))); K = {algus: 0}; E = {}; Q = [(0, algus)]
while Q:
    c, p = heapq.heappop(Q)
    if c > K[p]: continue
    if p == lopp: break
    for q, d in N[p]:
        if c + d < K.get(q, 1e18): K[q] = c + d; E[q] = p; heapq.heappush(Q, (c + d, q))
r = [lopp]
while r[-1] in E: r.append(E[r[-1]])
r = [[3380, 458], [3560, 458], [3710, 457.5], [3850, 457.5], [4025, 462], [4212, 472], [4400, 495], [4587, 520]] + P[r[::-1]].tolist(); l = shapely.LineString(r); n = int(l.length // D); q = shapely.get_coordinates(shapely.line_interpolate_point(l, np.arange(n + 1) * D))
def sile(a, r): k = np.exp(-np.arange(-3 * r, 3 * r + 1) ** 2 / (2 * r * r)); k /= k.sum(); return np.convolve(np.pad(a, 3 * r, 'reflect', reflect_type='odd'), k, 'valid')
q = np.column_stack([sile(q[:, 0], 3), sile(q[:, 1], 3)]); l = shapely.LineString(q); n = int(l.length // D); q = shapely.get_coordinates(shapely.line_interpolate_point(l, np.arange(n + 1) * D)); h = np.unwrap(np.arctan2(np.diff(q[:, 0]), np.diff(q[:, 1]))); print('km', n * D / 1000, 'tightest curve m', round(D / np.abs(np.diff(h)).max()))
# ---------- the ground and the roads of the tiles it goes through
def plokid(f): return {(a, b): base64.b64decode(m) for a, b, m in json.load(open(f + '/indeks.json'))['plokid']}
SETID = [(f, plokid(f), {}) for f in (SUUR, JUUR + '/l5/lisa')]; RU = {}
def loe(b):
    p = 3
    def u():
        nonlocal p; v = s = 0
        while 1:
            c = b[p]; p += 1; v |= (c & 127) << s; s += 7
            if not c & 128: return v
    def zz(): w = u(); return -(w + 1) // 2 if w & 1 else w >> 1
    for _ in range(u()): k = u(); p += k
    o = {}
    for _ in range(u()):
        li = b[p]; p += 1; k = u(); q = p; m = b[p]; p += 1; h = []; v = 0
        for _ in range(m * m): v += zz(); h.append(v / 10)
        for _ in range(u()):
            zz(); p += 3; u(); u(); f = b[p]; p += 1
            if f & 1: u()
            if f & 2: u()
            if f & 4: u()
            if f & 8: p += 2
            u()
            for _ in range(u() * 2): zz()
            c = b[p]; p += 1
            for _ in range(c): u(); p += 1
        t = []
        for _ in range(u()):
            f = b[p]; p += 1
            if f & 32: u()
            w = u(); lvl = zz(); u(); c = u(); x = z = 0; pts = []
            for _ in range(c): x += zz(); z += zz(); pts.append((x, z))
            if f & 64:
                for _ in range(c): zz()
            if f & 7 <= 2 and c > 1: t.append((f & 7, w / 10, lvl, pts))
        o[li] = (np.array(h).reshape(m, m), t); p = q + k
    return o
def ruut(i, j):
    if (i, j) not in RU:
        RU[i, j] = None; f = f'{JUUR}/l4/andmed/t/{i}_{j}.json'; n = i % 16 + j % 16 * 16
        if os.path.exists(f): d = json.load(open(f)); RU[i, j] = (np.array(d['h']).reshape(17, 17) / 10, [(r[0], r[1] / 10, r[2], [(r[4][k] / 10, r[4][k + 1] / 10) for k in range(0, len(r[4]), 2)]) for r in d['r'] if r[0] <= 2 and len(r[4]) > 3])
        else:
            for f, m, c in SETID:
                k = (i // 16, j // 16)
                if k in m and m[k][n >> 3] >> (n & 7) & 1:
                    if k not in c: c[k] = loe(gzip.decompress(open(f'{f}/b/{k[0]}/{k[1]}.bin', 'rb').read()))
                    RU[i, j] = c[k][n]; break
    return RU[i, j]
def kork(x, z):
    i, j = math.floor(x / 256), math.floor(z / 256); r = ruut(i, j)
    if r is None: return None
    h = r[0]; m = len(h) - 1; u, v = (x - i * 256) / 256 * m, (z - j * 256) / 256 * m; a, b = min(int(u), m - 1), min(int(v), m - 1); u -= a; v -= b; return (h[b, a] * (1 - u) + h[b, a + 1] * u) * (1 - v) + (h[b + 1, a] * (1 - u) + h[b + 1, a + 1] * u) * v
tan = np.gradient(q, axis=0); tan /= np.hypot(*tan.T)[:, None]; G = np.full(len(q), np.nan)
for k, (x, z) in enumerate(q):
    v = [kork(x + tan[k, 1] * o + tan[k, 0] * e, z - tan[k, 0] * o + tan[k, 1] * e) for o in (-4, 0, 4) for e in (-8, 0, 8)]; v = [a for a in v if a is not None]
    if v: G[k] = max(v)
ok = np.nonzero(~np.isnan(G))[0]; print('last ground at', ok[-1], 'of', len(q), 'missing inside', int(np.isnan(G[:ok[-1]]).sum())); q = q[:ok[-1] + 1]; G = np.interp(np.arange(len(q)), ok, G[ok]); l = shapely.LineString(q)
R = {}                                                                  # crossings: metres along the line -> [class, the road is on a bridge]
for i, j in {(math.floor(x / 256), math.floor(z / 256)) for x, z in q}:
    for c, w, lvl, p in (ruut(i, j) or (0, []))[1]:
        t = shapely.LineString([(i * 256 + x, j * 256 + z) for x, z in p])
        if t.intersects(l):
            for g in shapely.get_coordinates(t.intersection(l)): R[round(l.project(shapely.Point(g)))] = min(R.get(round(l.project(shapely.Point(g))), (9, 0)), (c, lvl))
U = lambda lon, lat: mu(np.array([[lon, lat]]))[0]
JAAMAD = [('ylemiste', 'Ülemiste', None), ('assaku', 'Assaku', (24.838, 59.369)), ('luige', 'Luige', (24.745, 59.318)), ('saku', 'Saku', (24.693, 59.290)), ('kurtna', 'Kurtna', (24.725, 59.231)), ('kohila', 'Kohila', (24.772, 59.172)), ('rapla', 'Rapla', (24.750, 59.005)), ('jarvakandi', 'Järvakandi', (24.795, 58.779)), ('kaisma', 'Kaisma', (24.795, 58.69)), ('tootsi', 'Tootsi', (24.80, 58.575)), ('urge', 'Urge', (24.70, 58.47)), ('parnu', 'Pärnu', (-9450, 117700)), ('surju', 'Surju', (24.70, 58.24)), ('haademeeste', 'Häädemeeste', (24.55, 58.09))]
J = []
for id, nimi, p in JAAMAD:
    if p is None: J.append([id, nimi, 336]); continue
    s0 = l.project(shapely.Point(p if abs(p[0]) > 100 else U(*p))); k = [(abs(s - s0) + c * 500, s) for s, (c, lvl) in R.items() if c <= 1 and lvl == 0 and 400 < s < l.length - 400]; d, s1 = min(k); e = [s1 + 95, s1 - 95]; e.sort(key=lambda s: abs(G[int(s / D)] - G[int(s1 / D)])); J.append([id, nimi, round(e[0])]); print(nimi, 'km', round(s1 / 1000, 1), 'moved', round(s1 - s0), 'to a road of class', R[s1][0])
Y = G + .7; n_ = 0
for s, (c, lvl) in R.items():
    if lvl > 0 or any(abs(s - j[2]) < 420 for j in J): continue
    a, b = int((s - 14) // D), int((s + 14) // D) + 1; Y[max(0, a):b + 1] = np.maximum(Y[max(0, a):b + 1], G[max(0, a):b + 1].max() + 6.5); n_ += 1
for d in (1, -1):
    for k in (range(1, len(Y)) if d > 0 else range(len(Y) - 2, -1, -1)): Y[k] = max(Y[k], Y[k - d] - D * .025)
Y = np.maximum(sile(Y, 3), G + .45)
for j in J: a, b = int((j[2] - 90) / D), int((j[2] + 90) / D) + 2; a = max(a, 0); print(j[1], 'over the ground', (Y - G)[a:b].round(1).min(), (Y - G)[a:b].round(1).max(), 'slope', round(float(Y[b - 1] - Y[a]), 1))
o = []; u = v = w = 0
for (x, z), y in zip(q, Y): x, z, y = round(x * 10), round(z * 10), round(y * 10); o += [x - u, z - v, y - w]; u, v, w = x, z, y
json.dump(dict(rada=o, jaamad=J), open(JUUR + '/l5/andmed/railbaltic.json', 'w'), ensure_ascii=False, separators=(',', ':')); print('crossings', len(R), 'gone over', n_, 'bytes', os.path.getsize(JUUR + '/l5/andmed/railbaltic.json'), 'height over ground', np.percentile(Y - G, [50, 75, 90, 99]).round(1))
for id, nimi, s in J: k = int(s / D); u = s / D - k; p = q[k] * (1 - u) + q[k + 1] * u; t = q[k + 1] - q[k]; print(f'{id}|{nimi}|{s} {p[0]:.1f} {p[1]:.1f} {math.atan2(-t[1], t[0]):.4f}')
