#!/usr/bin/env python3
# valja.json: the state roads out of town, from the border of Tallinn outwards as far as the raw data reaches, with ground heights. For the story.
import json, math, os, re
import numpy as np
from shapely.geometry import LineString, Point, shape
from shapely.ops import linemerge, unary_union
import shapely
from lae import T
X0, Y0 = 542000, 6588000; SIIN = os.path.dirname(os.path.abspath(__file__)); lae = lambda n: json.load(open(f'{T}/{n}.json'))
linn = shapely.make_valid(unary_union([shapely.make_valid(shape(f['geometry'])) for f in lae('asustus') if f['properties']['omavalitsus'] == 'Tallinn'])); d = np.load(T + '/dtm.npz'); A = d['a']
def maa(x, y): h = A[min(A.shape[0] - 1, int((float(d['y0']) - y) / 5)), min(A.shape[1] - 1, int((x - float(d['x0'])) / 5))]; return 0 if math.isnan(h) else float(h)
o = []
F = lae('501_tee_j')
for nr, nimi in ((1, 'Narva mnt'), (2, 'Tartu mnt'), (4, 'Pärnu mnt'), (8, 'Paldiski mnt'), (11, 'Tallinna ringtee')):
    G = [f for f in F if f['properties']['tee'] == nr and f['properties']['soidutee'] in (1, None)]
    g = [shape(f['geometry']) for f in G]
    if not g: print(nr, 'none'); continue
    # walk along the axis: nodes joined by the shortest way from the point nearest to the city to the farthest one
    N, E = {}, {}
    for q in g:
        c = list(q.coords); a, b = [tuple(round(v) for v in p) for p in (c[0], c[-1])]; E.setdefault(a, []).append((b, q.length, c)); E.setdefault(b, []).append((a, q.length, c[::-1]))
    r = (X0 + 1000, Y0); best = None; left = set(E)
    while left:
        s = next(iter(left)); k = {s}; w = [s]
        while w:
            for b, *_ in E[w.pop()]:
                if b not in k: k.add(b); w.append(b)
        left -= k
        if best is None or len(k) > len(best): best = k
    s = min(best, key=lambda p: math.dist(p, r)); D = {s: (0, None, None)}; w = [(0, s)]
    while w:
        w.sort(); l, a = w.pop(0)
        if D[a][0] < l: continue
        for b, m, c in E[a]:
            if b not in D or l + m < D[b][0]: D[b] = (l + m, a, c); w.append((l + m, b))
    e = max(D, key=lambda p: D[p][0]); P = []
    while D[e][1]: P = D[e][2][:-1] + P if P else D[e][2]; e = D[e][1]
    q = LineString([p[:2] for p in P]); v = [p for p in q.segmentize(20).simplify(.3).segmentize(40).coords]
    w = int(np.median([f['properties']['laius'] or 7 for f in G])); o.append(dict(nr=nr, nimi=nimi, w=w * 10, km=round(q.length / 1000, 1), pts=[u for x, y in v for u in (round((x - X0) * 10), round((Y0 - y) * 10), round(maa(x, y) * 10))])); print(nr, nimi, w, 'm wide', round(q.length), 'm', [round(z) for z in (P[0][0] - X0, Y0 - P[0][1], P[-1][0] - X0, Y0 - P[-1][1])])
json.dump(dict(v=1, teed=o), open(SIIN + '/../../../l4/andmed/valja.json', 'w'), ensure_ascii=False, separators=(',', ':'))
