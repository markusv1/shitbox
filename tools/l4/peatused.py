# Makes l4/andmed/peatused.json, the named bus stops of the whole city with their part of the town: python3 tools/l4/peatused.py
import json, glob, os, math
os.chdir(os.path.join(os.path.dirname(__file__), '../..'))
A = json.load(open('l4/andmed/kaart.json'))['asumid']
S = []
for f in sorted(glob.glob('l4/andmed/t/*.json')):
    i, j = map(int, os.path.basename(f)[:-5].split('_'))
    for t, x, z, a, *n in json.load(open(f)).get('o', []):
        if t == 2 and n and isinstance(n[0], str):
            x, z = round(i * 256 + x / 10, 1), round(j * 256 + z / 10, 1)
            S.append([n[0], x, z, min(range(len(A)), key=lambda k: math.hypot(A[k][1] - x, A[k][2] - z))])
json.dump({'a': [a[0] for a in A], 's': S}, open('l4/andmed/peatused.json', 'w'), ensure_ascii=False, separators=(',', ':'))
print(len(S))
