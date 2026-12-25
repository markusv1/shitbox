#!/usr/bin/env python3
# OpenStreetMap through Overpass, one box of 0.2 x 0.4 degrees at a time, into TOORED/osm/. osm.py i0,j0,i1,j1 (tiles), without arguments the whole country.
import json, os, sys, time, requests
from pyproj import Transformer
from lae import T, S

H = ['https://maps.mail.ru/osm/tools/overpass/api/interpreter', 'https://overpass.private.coffee/api/interpreter', 'https://maps.mail.ru/osm/tools/overpass/api/interpreter', 'https://overpass.kumi.systems/api/interpreter']
Q = '''[out:json][timeout:170][bbox:{b}];(
nwr["name"]["amenity"];nwr["name"]["shop"];nwr["name"]["tourism"];nwr["name"]["leisure"];nwr["name"]["historic"];nwr["name"]["building"];nwr["name"]["craft"];nwr["name"]["healthcare"];nwr["name"]["office"];
node["entrance"];node["highway"~"^(bus_stop|traffic_signals|crossing|street_lamp)$"];node["railway"~"^(station|halt)$"];
nwr["amenity"~"^(bench|post_box|fuel|fountain|parcel_locker|place_of_worship|school)$"];nwr["leisure"="playground"];nwr["shop"="kiosk"];nwr["historic"~"^(memorial|monument|castle|manor|ruins)$"];nwr["tourism"="artwork"];
nwr["man_made"~"^(lighthouse|windmill|water_tower|tower)$"];node["barrier"~"^(gate|lift_gate)$"];node["natural"="tree"];node["place"~"^(city|town|village)$"];
);out tags center;'''

# the whole country at once, both small: wind turbines, and the buildings whose colour or material somebody has written down
MAA = 'area["ISO3166-1"="EE"][admin_level=2]->.a;'
YLE = {'tuul': '(node(area.a)["power"="generator"]["generator:source"="wind"];);out;',
       'varvid': '(wr(area.a)["building"]["building:colour"];wr(area.a)["building"]["roof:colour"];wr(area.a)["building"]["building:material"];wr(area.a)["building"]["roof:material"];);out tags center;'}

def yle():
    os.makedirs(f'{T}/osm_yle', exist_ok=True)
    for name, q in YLE.items():
        out = f'{T}/osm_yle/{name}.json'
        for k in range(12):
            if os.path.exists(out): break
            try:
                v = S.post(H[k % 4], data={'data': '[out:json][timeout:170];' + MAA + q}, timeout=200).json()
                if v.get('remark') or not v['elements']: raise ValueError(v.get('remark', 'empty')[:100])
                json.dump(v['elements'], open(out + '.osa', 'w'), ensure_ascii=False); os.rename(out + '.osa', out); print(name, len(v['elements']), flush=True)
            except Exception as e: print(H[k % 4][8:22], str(e)[:120], flush=True); time.sleep(5 + 3 * k)
        if not os.path.exists(out): raise SystemExit('gave up ' + out)

def kast(la0, lo0, la1, lo1):
    d = f'{T}/osm'; os.makedirs(d, exist_ok=True); out = f'{d}/{la0:.1f}_{lo0:.1f}.json'
    if os.path.exists(out): return
    q = Q.format(b=f'{la0:.2f},{lo0:.2f},{la1:.2f},{lo1:.2f}')
    for k in range(40):
        try:
            r = S.post(H[k % 4], data={'data': q}, timeout=200)
            if not r.text.startswith('{'): raise ValueError(r.status_code)
            v = r.json()
            if v.get('remark'): raise ValueError(v['remark'][:100])
            json.dump(v['elements'], open(out + '.osa', 'w'), ensure_ascii=False); os.rename(out + '.osa', out); print(os.path.basename(out), len(v['elements']), flush=True); time.sleep(2); return
        except Exception as e: print(H[k % 4][8:22], str(e)[:120], flush=True); time.sleep(min(45, 5 + 3 * k))
    raise SystemExit('gave up ' + out)

if __name__ == '__main__':
    yle()
    if sys.argv[1:] == ['yle']: raise SystemExit
    if len(sys.argv) > 1:
        i0, j0, i1, j1 = map(int, sys.argv[1].split(',')); tr = Transformer.from_crs(3301, 4326, always_xy=True)
        p = [tr.transform(542000 + x, 6588000 - z) for x in (i0 * 256, i1 * 256 + 256) for z in (j0 * 256, j1 * 256 + 256)]
        lo0, lo1 = min(q[0] for q in p), max(q[0] for q in p); la0, la1 = min(q[1] for q in p), max(q[1] for q in p)
    else: la0, lo0, la1, lo1 = 57.5, 21.6, 59.8, 28.4
    a = int(la0 * 5)
    while a / 5 < la1:
        o = int(lo0 * 2.5)
        while o / 2.5 < lo1: kast(a / 5, o / 2.5, a / 5 + .2, o / 2.5 + .4); o += 1
        a += 1
