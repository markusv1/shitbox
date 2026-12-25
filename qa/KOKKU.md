# Level 4, final quality report: saving (Q2), getting stuck (Q5), speed and memory (Q7)

Version: l4 72e4de67, frozen. Most of the closing round ran on 2a95c8d4, ba8a19be and a752af82, which differ from it in the ground heights under places that load late, and in small texts. The lists of the three testers with all steps are next to this file: q2.md, q5.md, q7.md. "Checked" means the running session repeated it itself.

**No blocking fault is known.**

Nearly all of it ran on a computer without a graphics chip, much of it without a browser. Nobody tried a real iPhone.

## The ten worst faults left

None of them holds the player for good.

1. **Short freezes by landmarks** (hurts, Q7-1): every handmade place is built in one go in one frame, `ehitaKoht` in linn.js. 18 of 219 take over 33 ms on this computer; an iPhone was not measured. Checked. Cure: cut the building into pieces of a few ms, as the map tiles are.
2. **Pictures of visited places stay in the page** (hurts on long evenings, Q7-2): 117 MB of canvases at the start, 294 MB after all places. Safari has a limit for this; the tester remembers 384 MB and did not check it for today's iOS. Cause: the place files keep their materials in a cache of their own.
3. **From seven gateways one walks through a wall into the inside of a house** (hurts, Q5-G1) and looks out through its walls; the way out is found within seconds. Two of them checked. 578466 Pärnu mnt 139a, 592728 Madala tn 11, 6130379 Laboratooriumi tn 25, 9672403 Mustamäe tee 59 (no wall at the inner end), 576392 Lille Kauplus, 6925167 Suur-Sõjamäe 10a, 581784 Vene tn 22. Cure: `labiks()` in linn.js.
4. **Slip roads that end at the railing of an open cut** (hurts, Q5-S1): Ülemiste (1567 866, 1585 873, 1587 885, 1713 705), Väo (9668 -1560, 9808 -1291), and the railing of a foot tunnel across Järvevana tee 2 (1108 1558). One can always turn round. The first one checked. `l4/osad/sillad.js`.
5. **The Opel jumps up a level in two tunnels** (hurts, Q5-T2) when driven into the wall: 1026 1489 and 9666 -1811, 8 of 736 rams.
6. **Getting out of the Opel right beside a house** one stands inside its wall until one walks (small, Q5-A1): 293 of 1163 tries with the car pressed against a front door, at 965250a5.
7. **When one of the page's own scripts does not arrive, "Laen Tallinna..." stays for ever** with nothing to press (small, Q7-3).
8. **Closing the page while a door fades** goes back to the last save, up to 4 s (small, Q2-1).
9. **Continuing puts one a little aside** in narrow spots (0.5 % of the spots, at the door instead), under one low footbridge on top of it (-7089 -1991), at one spot in front of HC Gym 10 m away; one can walk on from there, checked (small, Q2-2, 5, 6).
10. **Without a net while continuing, "laen linna" says nothing about the net**, and a room whose file never comes leaves one outside (small, Q2-3, 4).

Below that: 570 kB of can labels are fetched before the menu; the 4 MB picture of the house signs is sent whole for each new sign; Schnelli makes 34 draw calls of its own where 25 are allowed, so `kontroll4.js` calls it WRONG; the ticket of the Balti jaam train is lost when one continues during the ride; hand-made broken saves can hang.

## Measured numbers, worst places

Counts are exact. Times are of the game's own code on this busy computer, not of an iPhone.

| what | worst | allowed or for comparison |
| --- | --- | --- |
| draw calls in one picture (219 places, 69 street points, phone mode) | Schnelli 146, Vana-Kalamaja 124, median 77 | 150 |
| triangles in one picture | Vana-Kalamaja 229 000, Kalma sauna 228 000, median 152 000 | 300 000 |
| building a place in one go | Tondiraba park 92 ms, Glehni loss 69, elephants 64; median 11; 67 of 219 over 16.7 ms, 18 over 33 ms. Checked: Tondiraba park 85 to 153, Kolm Lõvi 59 to 69 | one picture at 60 a second: 16.7 ms |
| slowest room, behind the fade | Alx's flat 139 ms, Kunstihoone 121 | |
| frames over 33 ms, 8.8 km at 90 km/h across the city | 2 of 21 236, and 5 of 48 place builds | |
| memory on the graphics card after each 5 minute loop | textures 121 MB, buffers 37 MB, level | before the cures: 134 MB and +9.7 MB every loop |
| canvases kept in the page | 117 MB at the start, 294 MB after all places, then level | |
| JS heap | 70 to 73 MB after each loop | |
| downloads (gzip) | 1.56 MB before the menu, 2.2 MB until playing, 12.8 MB all of level 4 | |
| slow net, 0.7 Mbit/s | menu after 21 s; at 90 km/h the city was always there in time | |

## What was tested, and how much

- **Saving and continuing:** every step of the HC Gym contest and of the Prisma shopping continued and played on to the next step, also with late map tiles; 36 unpaid things in the trolley, 8 of 8 kept; street, room and Opel with late tiles; 20 bridges, all 44 gateways, 14 tunnel spots, tram and train, the lost graphics context in 14 situations, 100 broken and old saves (66 with drawing), 36 ordinary houses of 24 kinds, 535 button presses, 368 saves for the room net. Six faults were found on the way and are gone: a thing in the hand lost, the room lost on a slow net, friends left outside the tram, the ticket lost, falling off bridges over water, coming back at the door in high rooms.
- **Getting stuck:** 22 hours of game time at random, 440 km, in all eight districts (Kesklinn, Põhja-Tallinn, Mustamäe, Lasnamäe, Pirita, Nõmme 3 h each, Haabersti 2.5, Kristiine 1.5), the last 8 hours with drawing; 600 houses filled from the door and 119 big houses with a moved room; 520 rooms, 16 640 walks against the room net; 144 police cases; 51 tunnel pieces, 103 bridge pieces both ways, 300 suspicious streets, 40 gateways, 300 drives at the quays.
- **Speed and memory:** all 219 places against the budgets, 525 rooms, 20 km of measured city driving at 90 km/h and 51 km criss-cross for memory, all places in one page, 72 second builds, the lost graphics context in 12 situations, the net slow, away, hanging and broken.
- **Checked by the running session with drawing:** every way out of all 525 rooms (383, all lead out), 179 doors in at the first press, 21 of 21 tapped in the browser, continuing in 318 rooms (317 on the same spot), 180 times from room to room, late buildings around the Opel at eight spots, late map tiles at seven places. Without drawing: late buildings at all 113 big places. In the browser by touch: Balti jaam with continuing, the lost graphics context, the first trap rooms.

## What nobody got to

- A real iPhone: frame rate, heat, whether Safari closes the page, taps with a finger on glass for a longer time.
- Long random play in the real browser, and the screen held sideways beyond single pictures and the speed table.
- Evening and night: load and getting stuck. Sound.
- Riding trams for long, trains at level crossings, police chases by car as a player drives them.
- Stairs, paths, water once more with drawing (only the older version 578f675, without). About 20 000 of 24 000 paths, and all but about 1300 houses.
- The parked Opel and picked up things when a place is built a second time.
- What happens to level 3 saves when l3 and l4 are merged: `salv.js` of l4 does not know `lvl: 3`, "Mine linna" would start over without asking.
- The side step of the bachelor party (step 3) played to its end after continuing; the state comes back right. The gym, Prisma, the forest and the last step were played on to the next one or to the end, the forest and the last step by the running session without a browser at 72e4de67. Alx's flat story: one save only.
- About 370 of 525 rooms saved in by the tester's own runs (the running session continued in 318), old saves from the former kiosk rooms of big houses, riding the elephant, boats and ships.

# History of the night

What was found, cured and measured on the way, with the commit of each. For what is open, only the list above counts.

## With and without drawing

All runs here "without a browser" up to 04:45 UTC did not draw, so they could not show faults that come only after a thing was drawn, like the first tap on doors that failed. Repeated by the running session at 01400cd1 with a stand-in that draws every half second and frees the arrays, game.vead empty in all of them, same results as before: late buildings around the Opel (8 spots), the three bridges both ways, ten streets (only the slip road of Järvevana tee is closed), quays at three places (78 drives, none stuck), the walk from Toompea to Viru (29 builds, 0 gone and back), the platforms and the steam engine of Balti jaam, the friends after continuing in a room.

After the cure, at ba8a19be and 2a95c8d4 (the same code), with drawing:
- first press on 126 doors of handmade places and 53 of ordinary houses: all lead in, no error;
- real browser, 390x664, taps: 10 places (Kolm Lõvi, Alx, Prisma Sikupilli, Viru, church, Kai, station, Raekoda, market, elephant house) and 3 houses: 13 of 13 in at the first tap, 13 out; then HC Gym, KUMU, T1, Linnahall, the zoo gate, the polar bears, Noblessner and Põhjala: 8 of 8 in at the first tap, 5 of 5 pressed ways out worked (three have names of their own, see the next line);
- the way out of every room of every handmade place: 525 rooms, 383 have a door to the outside, all 383 lead out; none is without any door;
- continuing in 318 rooms, all six sixths of the places: 317 in the same room on the same spot, 1 of them 2.2 m off (glehniloss:yla);
- 180 times from one room to another right after continuing: all arrived.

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

