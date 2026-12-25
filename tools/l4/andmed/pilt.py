#!/usr/bin/env python3
# A plain picture of the data from above: pilt.py OUT.png x0 z0 x1 z1 [pixels wide] [k|s]. Needs pillow.
import json, os, sys, colorsys
from PIL import Image, ImageDraw
D = os.path.dirname(os.path.abspath(__file__)) + '/../../../l4/andmed'; out = sys.argv[1]; x0, z0, x1, z1 = map(float, sys.argv[2:6]); W = int(sys.argv[6]) if len(sys.argv) > 6 else 1400; m = 2 if sys.argv[-1] == 's' else 1
q = W / (x1 - x0); im = Image.new('RGB', (W, int((z1 - z0) * q)), '#d8d4c8'); g = ImageDraw.Draw(im); L = json.load(open(D + '/linn.json')); T = []
for i, j, n in L['tiles']:
    if i * 256 < x1 + 200 and i * 256 + 456 > x0 and j * 256 < z1 + 200 and j * 256 + 456 > z0: T.append((i * 256, j * 256, json.load(open(f'{D}/t/{i}_{j}.json'))))
P = lambda X, Z, p: [((X + p[k] / 10 - x0) * q, (Z + p[k + 1] / 10 - z0) * q) for k in range(0, len(p), 2)]
A = '#7fb2d8 #8fc0e0 #9fc08a #c4dba8 #ead9a0 #cfc9c0 #b9b9c0 #a9cf9a #b5c7a0 #c9bfae #dcdcbc #e3dca6 #a8b890 #aaaab2'.split(); R = '#fff6d0 #ffffff #f2f0ea #e8c9a8 #b0713c #c0392b #555555'.split()
for X, Z, t in T:
    for a in t['a']: g.polygon(P(X, Z, a[1]), fill=A[a[0]]); [g.polygon(P(X, Z, h), fill='#d8d4c8') for h in (a[2] if len(a) > 2 else [])]
for X, Z, t in T:
    for r in sorted(t['r'], key=lambda r: -r[0]): g.line(P(X, Z, r[4]), fill=R[r[0]] if not r[2] else '#ff9a3c' if r[2] > 0 else '#7a6cff', width=max(1, round(r[1] / 10 * q)))
    for k in range(0, len(t['t']), 2): x, z = P(X, Z, t['t'][k:k + 2])[0]; g.ellipse([x - 1.5 * q, z - 1.5 * q, x + 1.5 * q, z + 1.5 * q], fill='#4f8a4a')
for X, Z, t in T:
    for b in t['b']:
        c = tuple(int(v * 255) for v in colorsys.hsv_to_rgb(b[m] * .381 % 1, .65, .5 + b[m] % 3 * .18)); g.polygon(P(X, Z, b[10]), fill=c, outline='#222')
        for k in range(0, len(b[9]), 3): x, z = P(X, Z, b[9][k:k + 2])[0]; e = max(1.5, .9 * q); g.ellipse([x - e, z - e, x + e, z + e], fill='#ff2020')
im.save(out)
