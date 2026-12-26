#!/usr/bin/env python3
# The railway stations in use and the bus stations of the towns, from OpenStreetMap through Overpass, into l5/andmed/jaamad.json.
import json, math, os, re, time, requests
from pyproj import Transformer

H = ['https://overpass.kumi.systems/api/interpreter', 'https://overpass.private.coffee/api/interpreter', 'https://maps.mail.ru/osm/tools/overpass/api/interpreter']
S = requests.Session(); S.headers['User-Agent'] = 'Mozilla/5.0 (map data script)'
A = '[out:json][timeout:170];area["ISO3166-1"="EE"][admin_level=2]->.a;'
# one after the other, small enough for a busy server
Q = ['(node["railway"~"^(station|halt)$"](area.a);nwr["amenity"="bus_station"](area.a);node["place"~"^(city|town)$"](area.a););out tags center;',
     'relation["type"="route"]["route"="train"](area.a)->.r;.r out body;node(r.r);out body;',
     'node["highway"="bus_stop"]["name"~"ussijaam|ussiterminal"](area.a);out body;']
KESKUS = 'Tallinn Tartu Pärnu Narva Kuressaare Võru Valga Viljandi Rakvere Jõhvi Haapsalu Paide Põlva Jõgeva Rapla Kärdla'.split()   # county towns, whatever their size
SUUR = 4000                                                                                                             # and every town with this many people

def paring(q):
    for k in range(30):
        try:
            r = S.post(H[k % len(H)], data={'data': A + q}, timeout=200)
            if not r.text.startswith('{'): raise ValueError(r.status_code)
            v = r.json()
            if v.get('remark'): raise ValueError(v['remark'][:100])
            time.sleep(3); return v['elements']
        except Exception as e: print(H[k % len(H)][8:30], str(e)[:100], flush=True); time.sleep(min(60, 10 + 5 * k))
    raise SystemExit('gave up')

tr = Transformer.from_crs(4326, 3301, always_xy=True)
def koht(e):
    c = e.get('center', e); x, y = tr.transform(c['lon'], c['lat']); return round(x - 542000), round(6588000 - y)
def kaugus(a, b): return math.hypot(a[0] - b[0], a[1] - b[1])
def lyhike(n): return re.sub(r'[^a-z0-9]+', '_', n.lower().translate(str.maketrans('õäöüšž', 'oaousz'))).strip('_')

def main():
    P, R, B = (paring(q) for q in Q)
    T = lambda e: e.get('tags', {})
    rjaam = {T(e)['name']: e for e in P if T(e).get('railway') in ('station', 'halt') and 'name' in T(e)}
    solm = {e['id']: e for e in R if e['type'] == 'node'}
    # the stops of every line, in order; the longer direction stands for both
    liinid = {}
    for e in R:
        if e['type'] != 'relation' or not T(e).get('ref', '').startswith(('R', 'E')) or 'Elron' not in T(e).get('name', ''): continue
        l = []
        for m in e['members']:
            n = T(solm.get(m['ref'], {})).get('name')
            if m['type'] == 'node' and m.get('role', '').startswith(('stop', 'platform')) and n in rjaam and n not in l: l.append(n)
        if len(l) > len(liinid.get(T(e)['ref'], [])): liinid[T(e)['ref']] = l
    jaamad = []
    for n in sorted({n for l in liinid.values() for n in l}):
        x, z = koht(rjaam[n])
        x, z = {'Elva': (100275, 131712)}.get(n, (x, z))                 # the button at the station house
        jaamad.append({'id': 'r_' + lyhike(n), 'n': 'Balti jaam' if n == 'Tallinn' else n, 'x': x, 'z': z, 'k': 'rong', 'l': sorted(r for r, l in liinid.items() if n in l)})
    linnad = {T(e)['name']: (koht(e), int(T(e).get('population', 0) or 0)) for e in P if T(e).get('place') in ('city', 'town') and 'name' in T(e)}
    bussid = [(koht(e), T(e).get('name', ''), 0) for e in P if T(e).get('amenity') == 'bus_station'] + [(koht(e), T(e).get('name', ''), 1) for e in B]
    puudu = []
    for linn, (c, rahvas) in sorted(linnad.items()):
        if linn not in KESKUS and rahvas < SUUR: continue
        # a real station before a stop, one that is called a bus station before one that is not, then the nearest to the middle of the town
        l = sorted((s, not re.search('ussi', nimi), kaugus(c, p), p) for p, nimi, s in bussid if kaugus(c, p) < 2500)
        if not l and linn in KESKUS and linn in rjaam: l = [(0, 0, 0, koht(rjaam[linn]))]                                 # not mapped there: the bus stops by the railway station
        if not l: puudu.append(linn); continue
        x, z = l[0][3]
        x, z = {'Narva': (196700, -660)}.get(linn, (x, z))             # the map has Narva's bus station at the railway one: the pavilion stands across the square
        jaamad.append({'id': 'b_' + lyhike(linn), 'n': linn, 'x': x, 'z': z, 'k': 'buss', **({'suur': 1} if linn in KESKUS else {})})
    ids = {j['n']: j['id'] for j in jaamad if j['k'] == 'rong'}; ids['Tallinn'] = 'r_tallinn'
    out = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../../l5/andmed/jaamad.json')
    with open(out, 'w') as f:
        d = lambda v: json.dumps(v, ensure_ascii=False, separators=(',', ':'))
        f.write('{"jaamad":[\n' + ',\n'.join(d(j) for j in jaamad) + '\n],"liinid":{\n' + ',\n'.join(f'{d(r)}:{d([ids[n] for n in l])}' for r, l in sorted(liinid.items())) + '\n}}\n')
    print('rong', sum(j['k'] == 'rong' for j in jaamad), 'buss', sum(j['k'] == 'buss' for j in jaamad), 'liine', len(liinid), 'bussijaamata:', ', '.join(puudu))

main()
