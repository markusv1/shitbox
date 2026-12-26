# Level 5: all of Estonia. The plan

State of 25.12.2026. Numbers marked "measured" come from the data or from a run here; the rest are estimates.

## What is realistic and what is not
- Realistic: every building in the country standing on its real outline, with its height, floors, age and use, and enterable (rooms are furnished by type). Every road, lake, forest and field. Towns and villages reached by driving, taxi, train. 200 or so handmade places with 50 to 60 agents in all.
- Not realistic: every building looking like its photo, or real interiors. Facades are drawn by style; Street View can not be scraped and nobody can look at 880 000 houses.
- Not tried at all: a real iPhone.

## Numbers (measured)
| What | Number |
| --- | --- |
| building outlines in the topographic database | 926 765, of them 881 472 without bare foundations |
| of those, outbuildings | about 57 % |
| source downloads | topographic database 1.45 GB (3.6 GB unpacked), terrain 25 m 360 MB, building register 907 770 rows |
| converted pilot (Rapla, Alu, Hagudi) | 5 657 houses, 8 blocks, 407 KB |
| whole country, from 30 random blocks | about 113 MB in about 3 000 block files; a block 44 KB on average, central Tartu 372 KB; a house 19 bytes |
| conversion of the whole country | about 25 min on this machine, after the map details are downloaded (a few hours, politely) |
| Rapla on screen | 55 to 118 draw calls (limit 150), 40 000 to 67 000 triangles (limit 300 000) |
| phone-size page, CPU 4 times slower, 10 Mbit | menu 3.8 s, playing 4.8 s later, 3.1 MB sent, 116 MB of memory (level 4: 3.8 s, 7.8 s, 3.2 MB, 123 MB) |

Buildings per county (all / dwellings and public): Harju 195 933 / 92 094 (with Tallinn), Tartu 93 367 / 35 784, Pärnu 78 029 / 27 904, Ida-Viru 66 953 / 26 404, Lääne-Viru 60 976 / 20 140, Võru 53 654 / 14 444, Saare 51 711 / 15 098, Viljandi 50 972 / 15 665, Rapla 45 014 / 15 157, Jõgeva 38 388 / 11 200, Põlva 38 327 / 9 800, Valga 34 025 / 10 194, Järva 31 377 / 10 318, Lääne 25 470 / 8 574, Hiiu 17 276 / 5 032.

## Where the data lives
- **Decided by the owner:** the national data goes into a repo of its own, `retardi-o/shitbox-2` (public), served by its GitHub Pages (`https://retardi-o.github.io/shitbox-2/`, one constant in `l5/allikas.js`). Code stays here on `eesti`.
- Commit there once, after the format is final and the road, water and accuracy checks pass; later only the blocks that really changed (the converter gives the same bytes for the same input). Before Pages is switched on, the lead of level 4 is told. Check that the files can be read from the game's address, and what the game says when that server does not answer (Tallinn stays playable).
- Until then only the pilot's data is in the game repo; the whole country is converted into `l5/koik/`, which git ignores.

## How it works
- A page of its own, `eesti.html`, made from `level4.html` by `node tools/l5/leht.js`. Same engine, same metres as Tallinn, so Tallinn is already on the map: its tiles, places and missions are used as they are (missions are offered only in Tallinn). No floating origin is needed.
- `window.TASE` (set by `l5/allikas.js`) gives `linn.js` and `level4.js` the tiles, tables, map, start and save level; without it level 4 is as before.
- Data: blocks of 16 x 16 tiles (4 km), one gzipped binary file each (`tools/l5/andmed/VORMING.md`), read one tile at a time. A tile bitmap in `indeks.json` says what exists.
- Homes keep only shape, size, year and use: no address, no name. Other houses keep a name only when it is an institution or a shop chain.
- Still to do for a whole country: far skyline and map screen per region (both are one file now), an upper limit for kept terrain heights, rounding of people's faces and of traffic 200 km from zero.
- Travel: driving at real distances (Tallinn to Rapla is 50 km, over 20 min in the Opel), taxi from the map (works anywhere), train (Rapla to Tallinn done; other stations and buses next), flying with the propeller.

## Levels 1 to 4 on the same map
Level 4 is Tallinn itself. Level 1's trip for the shot glasses ends at "RAPLA POOD", now standing in Rapla. Level 2's petrol station and level 3's sauna by the lake, and the Võhandu, go into the Võru county wave. Their pages stay as they are.

## Building types outside Tallinn
Existing: 31 styles, 52 of the 70 texture layers used. Missing and planned (16 new layers):

| Facades (new file) | Styles | Insides |
| --- | --- | --- |
| `talu`: barn-dwelling, log barn, sauna | rehi, palk, saun | stove room, threshing floor, sauna, granary |
| `maa`: kolkhoz byre, silo, village-centre block | laut, silo, alevi | stalls, feed store, machine hall |
| `mois`: manor, its outbuildings, culture house | mois, moisa_abi, kultuurimaja | halls, stair, stage |
| `asum`: resort villa, summer cottage, Peipsi house | suvila_vana, aiamaja, peipsi | veranda rooms |
| `maamargid`: lighthouse, windmill, water tower | tuletorn, tuulik, veetorn | ladders and a view |
| changes to `kaubandus` | churches by region, village shop, tavern | existing |

The register also has wall and roof material per house (one request per house; the bulk file has not been found yet). It would give true colours and roofs.

## Handmade places
`tools/l5/kohad.json`: 789 places with coordinates, kind, rank and size (S outside only, M with 1 to 3 rooms, L big). 240 coordinates are not checked (mostly Rapla, Saare, Lääne-Viru, Pärnu); they get checked by script against the downloaded map before a builder gets them. Descriptions are from memory and each builder checks its own.

| County | all | rank 1 | builders for rank 1 |
| --- | --- | --- | --- |
| Tartu (Tartu 80 places) | 117 | 34 | 10 |
| Ida-Viru (Narva 36) | 88 | 20 | 6 |
| Pärnu (Pärnu about 38) | 72 | 15 | 3 |
| Harju without Tallinn | 68 | 11 | 3 |
| Lääne-Viru | 58 | 11 | 3 |
| Saare | 49 | 11 | 3 |
| Jõgeva | 49 | 10 | 3 |
| Võru | 46 | 11 | 3 |
| Viljandi | 43 | 11 | 2 |
| Järva | 37 | 5 | 1 |
| Lääne | 37 | 6 | 2 |
| Valga | 34 | 11 | 2 |
| Põlva | 32 | 8 | 2 |
| Hiiu | 31 | 7 | 2 |
| Rapla (church and market done in the pilot) | 28 | 3 | 1 |
| total | 789 | 174 | 46 |

Rank 2 (about 225 more places) would take about as many builders again.

## Accuracy (measured 25.12. on the final data, `node tools/l5/tapsus.js`, 275 points from OpenStreetMap and Wikidata)
| Metres off, median / 95 % / worst | north | west and islands | south | east |
| --- | --- | --- | --- | --- |
| all positions (236) | 0.6 / 12 / 21 | 0.5 / 10 / 56 | 0.5 / 22 / 65 | 1.0 / 22 / 111 |
| hill heights (39), size of error median / 95 % | 1.4 / 6.4 | 0.9 / 1.7 | 1.3 / 4.0 | 1.4 / 18 |

All of Estonia: positions 0.6 / 18 / 111 m, hills 1.3 / 6.1 m. Bridges and churches 0 to 2 m.

## Order
0. **Pilot, done:** Rapla, Alu and the road to Hagudi, every house enterable, the church, station with the train to Tallinn, market and village shop.
1. **The whole country, generated** (mostly scripts, about 6 agents): data for all counties, the data repo, far view and map per region, travel between towns, the rural and small-town styles above. After this one can drive anywhere and go into any house. This should go live first.
2. **Story and near places** (about 17 builders): Harju, Rapla, Võru, Tartu rank 1.
3. **West and north** (about 19): Pärnu, Ida-Viru, Lääne-Viru, Saare, Hiiu, Lääne.
4. **South and middle** (about 10): Põlva, Valga, Viljandi, Jõgeva, Järva.

At most 10 to 12 builders and 3 test browsers at once (`tools/l5/lukk.sh`). Each wave ends with `node test/kontroll.js` passing.

## Cost
Agents so far (measured): research 5 agents, about 1 million tokens; 3 builders, 0.75 million for 5 places, about 250 000 each. 46 builders with 3 to 6 places each is about 12 to 20 million tokens, wave 1 and the checks on top. This comes out of the same weekly limit as level 4's work, so waves can be stopped after any one of them.

## Decisions (25.12., from the owner through the lead of level 4)
- Swarm it: rank 1 everywhere first, then rank 2; Sonnet only; the weekly limit is no reason to hold back, go on after a reset.
- Nothing handmade, outside or in, for what belongs today to the defence forces, the Defence League, police or prisons (Alu manor stays generated).
- The land between the towns counts as much as the towns: roads in their true course, width and surface with signs, water where it is and as it is, forests, fields and bogs in their borders, real heights, power lines, masts, wind farms, life on the long drives, and an accuracy check against about 50 known points per region (deviation in metres written here).
- Wall and roof material per house from the register, for true colours.

## Where each part stands (25.12. 23:00 UTC)
| Part | State |
| --- | --- |
| Pilot (Rapla, Alu, Hagudi) | done, checked |
| Rural and small-town styles, rooms | done (farm, byres and silos, manors, culture houses, churches, resorts, Peipsi, lighthouses, windmills, water towers, ruins) |
| Far from zero (people, cars, lamps, heights), trains, buses, ferries, signs | done |
| Whole-country conversion | final (3 012 blocks, 824 831 houses, 122 MB, in `l5/koik/`, not committed) |
| Materials, water, forest, power lines, heights | done: swimming and level water, real hill heights, house colours where OSM knows them, forest type and power lines in the data but not drawn yet |
| Data repo (retardi-o/shitbox-2) | `v2/` holds the Tallinn-Rapla stretch (48 blocks, 6.6 MB); GitHub Pages waits for the owner to switch it on |
| First release, version 23 | prepared on `eesti`: level 5 button and line in the menu, turned round at the edge of the open stretch, an easy drive (bumps only slow, no fines for driving, the arrow follows the road). Draw calls: Tallinn view 144, Rapla church view up to 156 (limit 150) |
| Roads | driven by script: all main routes, ferries, Tallinn-Rapla on the final data clean. Left: a few spots that stop the car elsewhere (rerun `tools/l5/sõida.js` on the final data) |
| Handmade places | 787 places: the whole list (`kohad.json`) in every county, ranks 1 to 3, less a few dropped as gone or private. Independent walk-through done for ranks 1 and 2 and for rank 3 in Ida-Viru and Tartu; being done elsewhere |

## Known faults (25.12., from the walk-throughs and QA)
- Some river roads may still lack a bridge deck (the south builders built their own at Põltsamaa).
- Water is drawn a little above dry land at some shores (about 1 m at Viljandi beach, 0.8 m at Rõuge).
- Lvl 1 footpath decks lie across Lossi tn under Toomemägi's two bridges (worked around in their files).
- Rapla church view: up to 161 draw calls (limit 150): level 4's car and loose street junk.
- Village spots are very dark and bare at night.
- Not tried on a real iPhone.
- The whole-country street map (`teisenda.py`, far streets) has holes, so the arrow would fail on it; the open stretch is rebuilt with `tools/l5/teedekaart.js`. Fix the converter before the whole country goes up.
- A car that meets a stopped car head on has to be steered round it by hand.

