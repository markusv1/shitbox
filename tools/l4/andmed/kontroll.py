#!/usr/bin/env python3
# Checks l4/andmed as it is on disk: kontroll.py. Leaves with 1 when something that must hold does not.
import collections as C, json, math, os, sys
import numpy as np
from shapely import STRtree, box
from shapely.geometry import LineString, Point, Polygon
from reeglid import KIND, STIIL
SIIN = os.path.dirname(os.path.abspath(__file__)); D = SIIN + '/../../../l4/andmed'; L = json.load(open(D + '/linn.json')); A = json.load(open(SIIN + '/aruanne.json')); S = 256; viga = []
def paar(q, i, j): return [(i * S + q[k] / 10, j * S + q[k + 1] / 10) for k in range(0, len(q), 2)]
M, G, roads, tl, sz, tyhi, ids, vesi = [], [], [], C.Counter(), [], 0, C.Counter(), []; c = C.Counter()
for i, j, n in L['tiles']:
    f = f'{D}/t/{i}_{j}.json'; sz.append((os.path.getsize(f), f'{i}_{j}')); t = json.load(open(f))
    if len(t['b']) != n: viga.append(f'{i}_{j}: linn.json says {n} houses, the tile has {len(t["b"])}')
    if len(t['h']) != 289: viga.append(f'{i}_{j}: ground grid {len(t["h"])}')
    if not t['b'] and not t['r'] and not t['a']: tyhi += 1
    for v in (*t['h'], *(x for b in t['b'] for x in (*b[:8], *b[9], *b[10], b[11]) if not isinstance(x, str))):
        if not isinstance(v, int): viga.append(f'{i}_{j}: not an integer {v}'); break
    for b in t['b']:
        p = paar(b[10], i, j); g = Polygon(p); ids[b[0]] += 1; tl[L['linnaosad'][L['asumid'][b[11]][1]]] += 1; M.append((b, i, j)); G.append(g); c['k ' + KIND[b[1]]] += 1; c['s ' + STIIL[b[2]]] += 1
        if not g.is_valid: c['outline crosses itself'] += 1; viga.append(f'{b[0]}: outline crosses itself')
        if not g.exterior.is_ccw: viga.append(f'{b[0]}: wrong way round')
        if len(b[9]) < 3 or len(b[9]) % 3: viga.append(f'{b[0]}: no door')
        if b[4] / 10 < b[3] * 2: c['lower than 2 m a floor'] += 1
        if len(p) > 200: c['more than 200 corners'] += 1
    roads += [(r, i, j, LineString(paar(r[4], i, j))) for r in t['r']]; vesi += [Polygon(paar(a[1], i, j), [paar(h, i, j) for h in (a[2] if len(a) > 2 else [])]).buffer(-.7) for a in t['a'] if a[0] < 2 and len(a[1]) > 5]
for k, n in ids.items():
    if n > 1: viga.append(f'{k}: {n} times')
T = STRtree(G); W = STRtree(vesi)
for m, (b, i, j) in enumerate(M):
    d = b[9]
    for k in range(0, len(d), 3):
        x, z, a = i * S + d[k] / 10, j * S + d[k + 1] / 10, math.radians(d[k + 2]); q = Point(x + math.sin(a) * .7, z + math.cos(a) * .7); c['doors'] += 1
        if G[m].exterior.distance(Point(x, z)) > .3: c['door off its wall'] += 1
        if G[m].contains(q): c['door looking inwards'] += 1
        if any(o != m and G[o].distance(q) < .15 for o in T.query(q.buffer(.3))): c['door against another house' + (' (main)' if not k else '')] += 1
        if len(W.query(q, predicate='within')): c['door in water'] += 1
for r, i, j, g in roads:
    if not r[2] and any(vesi[k].intersection(g).length > 4 for k in W.query(g, predicate='intersects')): c['road on the level in water'] += 1
# roads that end in the air: an end of a road one can drive that touches no other road and does not simply stop at a house, a yard or the border of the map
E = C.Counter(); 
for r, i, j, g in roads:
    for p in (g.coords[0], g.coords[-1]): E[round(p[0], 1), round(p[1], 1)] += 1
R = STRtree([q[3] for q in roads]); tiles = {(i, j) for i, j, n in L['tiles']}; ohus = []
for m, (r, i, j, g) in enumerate(roads):
    for p in (g.coords[0], g.coords[-1]):
        if E[round(p[0], 1), round(p[1], 1)] > 1: continue
        q = Point(p); u = R.query(q, predicate='dwithin', distance=.6)
        if len(u) > 1: continue
        if any((math.floor((p[0] + a) / S), math.floor((p[1] + b) / S)) not in tiles for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1))): c['road ends at the border of the map'] += 1; continue
        if r[2] > 0: ohus.append((L['tanavad'][r[3]] if r[3] >= 0 else '-', round(p[0]), round(p[1]), r[2])); c['bridge ends in the air'] += 1
        elif r[0] < 3: c['blind ends (yards, dead-end streets)'] += 1
print('%-16s%9s%9s%9s   dropped' % ('district', 'source', 'tiles', 'missing'))
for n, q in L['kokku'].items(): print('%-16s%9d%9d%9d   %s' % (n, q['allikas'], q['tiles'], q['allikas'] - q['tiles'], A['maha'].get(n, {})))
for n, q in L['kokku'].items():
    if q['allikas'] - q['tiles'] != sum(A['maha'].get(n, {}).values()): viga.append(f'{n}: houses lost without a reason')
print('repaired:', dict(sum((C.Counter(v) for v in A['par'].values()), C.Counter())))
tot = sum(os.path.getsize(os.path.join(r, f)) for r, _, fs in os.walk(D) for f in fs); sz.sort(reverse=True)
print(f'size {tot / 1e6:.1f} MB (at most 25), tiles {len(sz)}, empty {tyhi}, biggest', sz[:3], 'kauge', len(json.load(open(D + '/kauge.json'))))
if tot > 25e6: viga.append('too big')
print({k: v for k, v in c.items() if k[:2] not in ('k ', 's ')}); print('bridge ends in the air:', ohus[:15])
for n, k, f, y in ((571262, 'korter', 2, 1885), (583090, None, 2, 1998), (574790, 'korter', 2, 1900), (587562, 'pood', 2, 0)):
    b = next((b for b, i, j in M if b[0] == n), None)
    if not b or b[3] != f or b[5] != y or k and KIND[b[1]] != k: viga.append(f'{n}: known house is wrong: {b and b[:9]}')
def maa(x, z):
    i, j = math.floor(x / S), math.floor(z / S); h = json.load(open(f'{D}/t/{i}_{j}.json'))['h']; u, v = (x - i * S) / 16, (z - j * S) / 16; a, b = min(15, int(u)), min(15, int(v)); u -= a; v -= b; return ((h[b * 17 + a] * (1 - u) + h[b * 17 + a + 1] * u) * (1 - v) + (h[b * 17 + 17 + a] * (1 - u) + h[b * 17 + 18 + a] * u) * v) / 10
for n, x, z, lo, hi in (('Raekoja plats', 312, -1050, 15, 24), ('Toompea, Lossi plats', -5, -950, 40, 50), ('Kolm Lõvi', -339, -1555, 5, 15), ('Lasnamäe, Laagna', 5500, 200, 30, 50), ('below the klint, Kadriorg', 2700, -900, 3, 20), ('Mustamäe top', -4400, 5500, 15, 60)):
    try: h = maa(x, z); print(f'ground {n}: {h:.1f} m' + ('' if lo <= h <= hi else '  ?'))
    except FileNotFoundError: print('ground', n, 'outside')
print('VIGA:' if viga else 'OK', len(viga) or '', *viga[:20], sep='\n  '); sys.exit(1 if viga else 0)
