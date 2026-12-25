# Level 4 quality check: Q2 saving and continuing, Q5 getting stuck, Q7 speed and memory

One list per tester next to this file. This page is written by the running session: "checked" means it repeated the fault itself on the commit named. What is only in the lists has been seen by the tester alone.

## Open, blocks

None known at ba8a19be.

All runs here "without a browser" up to 04:45 UTC did not draw, so they could not show this kind of fault. Repeated by the running session at 01400cd1 with a stand-in that draws every half second and frees the arrays, game.vead empty in all of them, same results as before: late buildings around the Opel (8 spots), the three bridges both ways, ten streets (only the slip road of Järvevana tee is closed), quays at three places (78 drives, none stuck), the walk from Toompea to Viru (29 builds, 0 gone and back), the platforms and the steam engine of Balti jaam, the friends after continuing in a room.

After the cure, at ba8a19be and 2a95c8d4 (the same code), with drawing:
- first press on 126 doors of handmade places and 53 of ordinary houses: all lead in, no error;
- real browser, 390x664, taps: 10 places (Kolm Lõvi, Alx, Prisma Sikupilli, Viru, church, Kai, station, Raekoda, market, elephant house) and 3 houses: 13 of 13 in at the first tap, 13 out; then HC Gym, KUMU, T1, Linnahall, the zoo gate, the polar bears, Noblessner and Põhjala: 8 of 8 in at the first tap, 5 of 5 pressed ways out worked (three have names of their own, see the next line);
- the way out of every room of every handmade place: 525 rooms, 383 have a door to the outside, all 383 lead out; none is without any door;
- continuing in 318 rooms, all six sixths of the places: 317 in the same room on the same spot, 1 of them 2.2 m off (glehniloss:yla);
- 180 times from one room to another right after continuing: all arrived.

## Open, hurts, seen by the tester only unless it says otherwise

- Q5-S1 streets that end for the Opel: mostly cured in 53b569e5, c87c08ee and 4748a2c2. My sample of ten at 38fc9573, without a browser: nine get through, only the slip road of Järvevana tee at 1567 866 still ends at the railing of the cut. Q5 repeats the whole list.
- Q2-5 on foot on a bridge over water, continuing puts one on the bank, 1 to 9 m away (Q2, 016c2e7). Changed in f8ab186c by its message, being repeated.
- **Q7 textures of visited places stay for good**: all 218 places leave 319 MB on the graphics card and 217 MB of canvases in the page (Q7, 3c13b1d); a normal 5 minute drive ends at 135 MB. With the core builder. The biggest open one for an iPhone.
- Q2-2 slow net: continuing in a room, an autosave before the room is there puts one outside for good (Q2, 016c2e7, 4 of 4). With the core builder.
- Q7-2 a handmade place is built in one piece in one frame, up to 111 ms here (Keskturg).
- Q2-1 a thing in the hand from a room is gone after continuing. Q2-3 and Q2-4 after continuing in a tram the friends stay outside and the ticket is gone (read in the code by the running session too).

## Fixed on l4

- The first tap on many doors failed since 9e179ae3 (found by the other testing session): `peidaSees()` read arrays that are thrown away after drawing. Reproduced at 01400cd1, cured in ba8a19be, numbers above.

- Q5-1 Harju skating hut: same cause, blocked at f7ff8fe. The door has been turned, `kinni.js harju` is clean at 85c031d.
- Houses hanging in the air: 130 at ecd2d90 (Gotthard Residents seen in a picture), 26 at 35c5093.
- Rooms one started outside of or fell out of: Kai bar and gallery, Põhjala taproom and factory, Noblessner Proto and hall, Viru keskus, St Catherine's church, Iglupark sauna, elephant house, Alx's staircase. All 11 checked in the browser at 6514239 (doors turned, net in the core): one starts inside with a button, stands still for 6 s and walks for 5 s without falling, no errors noted.

- Q5-N1 Kalma sauna, where the net threw one back every half second because the room had no floor: checked in the browser at 229d538, 8 directions walked, the net never acted.

- Q5-N2 the room net threw one out when walking past a door: rule changed in 016c2e7, Q5 repeated rooms from A to K, none thrown out; the rest is running.

- Q7-0 the graphics context taken away and given back. Checked in the browser by the running session, real page, 390x664 with touch: at 9e85b81 only sky and skyline stay and no frame is drawn any more; at 9d3ed14c the page opens again by itself in the same place, twice in a row, and the third time within a minute there is a button "Jätka". Picture `kokku/kontekst.jpg` (after, after, after, before). The button itself, the forest, the gym contest, rooms and vehicles are being tested by Q7.
- Police error `p is not iterable`: 8fbbabe3, the empty way is now taken as no way. Read in the code, not repeated.
- Q5-S0 the three bridges that stopped the Opel (Kadaka pst, Endla tn, Narva mnt): 53b569e5, driven both ways by the running session at 38fc9573 without a browser, all get over.
- Q5-K1 the Opel stuck at the harbour quays: patch taken into l4 (2c46f50). Checked at 038b8cd without a browser: 126 drives at the five places, none stuck; Q5 at e023b89: 300 drives, none stuck.
- Balti jaam, the error after the menu in the train: patch taken into l4 (71393d8).
- Q5-T1 jumping out of a tunnel: Q5 repeated it at e023b89, 72 jumps in 6 tunnels, nobody comes out.
- Q7-3 the map request that hangs, Q2-2 to Q2-4 (slow net, tram friends and ticket) and the textures: changed in 1933e38 and b23467c by their messages, being repeated.
- Q7-1 graphics buffers and shader programs leaking while driving: cured in 229d538, raw numbers read by the running session (buffers 843, 834, 811 over 3 rounds, 76 programs after each).

## At most 8 places on a phone, Old Town (running session, 9e85b81, touch mode, without a browser)

1302 m from Toompea by Kohtuotsa, Lühike jalg, Niguliste, Harju and Raekoja plats to Viru, looked at every metre. No place is ever missing while one stands in it or within 25 m of its edge.

| | nearest 8 by centre, as it is | nearest 8 by edge (`patch/kohad-serva-jargi.patch`) |
| --- | --- | --- |
| nearest place not built, from its edge | 68 m (toompea) | 93 m (kiek) |
| builds on the way / places | 36 / 27 | 31 / 28 |
| gone and back within 80 m of walking | 8 (niguliste built 4 times, kohtuotsa 3) | 1 |
| built at a time | 8.0 | 8.0 |
| the same with the strongest load cut (`saast` 4): nearest not built | 34 m (harju) | 80 m (harju) |
| builds, gone and back | 19, 0 | 34, 6 |

Cured in f8ab186c (sorted by the edge, range by the centre, a margin before a place is dropped). The same walk at 19d50df8: 29 builds of 27 places, 0 gone and back, nearest not built 87 m from its edge (kiek); at `saast` 4: 20 builds, 1 gone and back, 34 m (harju).

Not covered: pictures of how the change looks, a phone that loads slowly, texture memory.

## Big places that load late (running session, 19d50df8, without a browser)

The surroundings stand, the place is taken away, he is put inside its outline and the place is built around him. All 113 places with a radius from 60 m, 842 tries that really began inside an outline (26 places had none): on foot nobody was ever shut in. The Opel was at 9 places (kadriorg 5 of 8, muurivahe 3 of 4, jaamaturg 3, ylemiste 2, arsenal, estonia, mektory, toompea, nommeturg 1 each). Repeated with a minute of driving at eight spots at f5e25f1f: at six it gets no further than 5 to 8 m, at toompea and nommeturg it gets out. The player can get out of the car and walk away; the Opel is still there after going 700 m away and back.

It takes a net so slow that the file of a place comes when the Opel already stands where the building belongs. **Cured in f72f91b6**: at fea2abde the same eight spots, the Opel stands outside every time and drives away (14 to 41 m in a minute of turning).

## Map tiles that come late, places built a second time (running session, a752af8, the same core as l4 3b91d33c)

Plain node with drawing, a fresh game each time, all waiting times shrunk to a tenth (the 12 s limit too), tiles 2 to 10 s late or, "very late", half of them 15 to 24 s.
- Continuing at laululava, raekoja, lennujaam, jaamaturg, rocca, Kolm Lõvi and HC Gym, on the street and in a room: 14 of 14 on the same spot (0.0 m), room back, never under the ground, free to walk 8 to 19 m.
- Taxi to laululava and raekoja with very late tiles: lands on the ground, the place at the right heights. With tiles near the goal failing for good (laululava, rocca) the taxi takes one back to where one started.
- Second build of laululava after very late ground: the same number of meshes, actions, seats and doors and the same heights as with a fast net. The old core (9082369a) also ended right in this one try, so the original fault itself was not reproduced here.
- When ground tiles near a place never come, the place stands partly at the wrong height (laululava), as the core intends.
Not tested here: the parked Opel and picked up things across a second build, story steps (Q2), real times and pictures in the browser.

## Balti jaam (baltijaam, perroonid, jaamaturg), done by the running session at 7a60c60

Nothing blocking. kontroll4 --mang passes; market upstairs 19 332 triangles; 8 outer doors in and out by button; ride inside, on the roof, jumping off, coin, whistle, boiler, steps to the engine; 7 platforms from end to end and across the tracks; saving and continuing in the browser by touch in the hall, pavilion, on the platforms and three market floors (at most 0.5 m moved, room back after 2 s). Continuing in the train (browser, by touch) puts one back on the platform with the friends, on the roof the same (without a browser, 3c13b1d).
- small: whoever stands against the train at the edge of platform 3/2 or 4/3 keeps it from leaving for as long as he stands there (`ees` in perroonid.js counts 1.8 m, the platform edge is inside that).
- small: going to the menu in the middle of the ride and continuing without reloading the page notes one error, `tick perroonid: Cannot read properties of null (reading 'kus')`; the train runs on afterwards. Mended in l4 (71393d8).
- small: the 3 euros for the ticket are gone when one continues in the middle of the ride.
- small: "Hüppa maha" 78 m away lands one on the platform at the station.
- not a fault: `kinni.js` says "perroonid: cannot be reached"; one can walk there.

## Open, small


- 26 of 56 140 houses hang more than 15 cm above the ground, 5 of them over 2 m, all five in the "Linna taga" district: 6128379, 5700383, 6130797, 6128378, 5700381. Numbers from `node tools/l4/ohus.js` at 35c5093, not looked at in pictures.
- Shader errors never reach `game.vead` (found by the other group, l4-qa2): `kontroll4.js` cannot see them.
