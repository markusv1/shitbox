#!/usr/bin/env python3
# OpenStreetMap through Overpass: five small questions with pauses, answers into TOORED/osm_*.json.
import json, os, time
from lae import T, S
B = '(59.33,24.51,59.64,25.02)'
Q = {
    'asum': f'relation["boundary"="administrative"]["admin_level"~"^(9|10)$"]{B};out geom;',
    'uksed': f'node["entrance"]{B};out;',
    **{'nimed_' + k: f'nwr["name"]["{k}"]{B};out tags center;' for k in ('amenity', 'shop', 'tourism', 'leisure', 'office', 'building', 'historic', 'craft', 'healthcare')},
    'asjad_tee': f'node["highway"~"^(bus_stop|traffic_signals|crossing)$"]{B};out;node["railway"="tram_stop"]{B};out;',
    'asjad_lamp': f'node["highway"="street_lamp"]{B};out;',
    'asjad_am': f'nwr["amenity"~"^(bench|post_box|fuel|fountain|parcel_locker)$"]{B};out tags center;',
    'asjad_muu': f'nwr["leisure"="playground"]{B};out tags center;nwr["shop"="kiosk"]{B};out tags center;nwr["historic"~"^(memorial|monument)$"]{B};out tags center;nwr["tourism"="artwork"]{B};out tags center;nwr["man_made"~"^(chimney|mast|tower|communications_tower)$"]{B};out tags center;node["barrier"~"^(gate|lift_gate)$"]{B};out;',
    'puud': f'node["natural"="tree"]{B};out;',
    'roopad': f'way["railway"~"^(tram|rail|light_rail)$"]{B};out geom;way["aeroway"~"^(runway|taxiway|apron)$"]{B};out geom;way["historic"="citywalls"]{B};out geom;way["barrier"="city_wall"]{B};out geom;way["highway"="steps"]{B};out geom;',
    'sillad': f'way["highway"]["bridge"]{B};out geom;way["highway"]["tunnel"]{B};out geom;',
    'alad_n': f'way["natural"~"^(beach|wetland|sand)$"]{B};out geom;way["place"="square"]{B};out geom;way["highway"="pedestrian"]["area"="yes"]{B};out geom;relation["type"="multipolygon"]["natural"~"^(beach|wetland)$"]{B};out geom;',
    'alad_l': f'way["leisure"~"^(pitch|track|stadium|park|golf_course)$"]{B};out geom;relation["type"="multipolygon"]["leisure"]{B};out geom;',
    'alad_u': f'way["landuse"~"^(cemetery|industrial|railway|recreation_ground|allotments|farmland)$"]{B};out geom;relation["type"="multipolygon"]["landuse"~"^(cemetery|industrial|railway)$"]{B};out geom;',
    'alad_p': f'way["amenity"~"^(parking|grave_yard)$"]{B};out geom;',
    'majad': f'way["building"]{B};out tags center;relation["building"]{B};out tags center;',
    'teed': f'way["highway"~"^(motorway|trunk|primary|secondary|tertiary|unclassified|residential|living_street|service|pedestrian)(_link)?$"]{B};out geom;',
}
H = ['https://maps.mail.ru/osm/tools/overpass/api/interpreter', 'https://maps.mail.ru/osm/tools/overpass/api/interpreter', 'https://overpass.kumi.systems/api/interpreter', 'https://overpass.private.coffee/api/interpreter']
if __name__ == '__main__':
    for n, q in Q.items():
        f = f'{T}/osm_{n}.json'
        if os.path.exists(f): continue
        for k in range(60):
            try:
                r = S.post(H[k % 4], data={'data': '[out:json][timeout:170];' + q}, timeout=200)
                if not r.text.startswith('{'): raise ValueError(f'{r.status_code} {r.text[:80]!r}')
                d = r.json()
                if d.get('remark'): raise ValueError(d['remark'])
                json.dump(d['elements'], open(f, 'w')); print(n, len(d['elements']), d['osm3s']['timestamp_osm_base'], flush=True); break
            except Exception as e: print(n, H[k % 4][8:22], str(e)[:140], flush=True); time.sleep(min(60, 6 + 3 * k))
        time.sleep(4)
