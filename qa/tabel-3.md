# QA part 3: levels 1–3 and the ways between them (main 724116e)

How: headless Chromium on `#test` pages, clock run with `step()`, walking and driving with keys or the touch stick, only offered buttons pressed (on computer with their keys, the mouse is locked there). The view was turned by setting the camera angle. No game state set, nothing teleported. Saves were handed between runs as the game wrote them.
Screens: phone 390x664 touch, pc 1280x720, side 734x343 touch. Level 1 was handed to another session part way through, so its rows are as far as they got.

## Level 1 (stopped early)

| step | played to the end by hand | as whom, screen | drives, shops, rides | closed and continued | faults |
|---|---|---|---|---|---|
| All main missions, Opel into the lake, rescue, drive to level 2 | yes | Kak phone, Kerb pc | Opel driven into the lake and to level 2 | yes | rope buttons (L1.3) |
| Same up to the Opel in the lake (rescue not finished) | no | Kak pc | | yes | |
| Hiis, Kalevipoeg, Viru Vägev, own tasks, Poinss, Kerb | yes | Boge pc | stairs | yes | L1.1, L1.2 |
| Pitsid (Rapla shot glasses) | yes | Boge pc | both drives, shop | yes | |
| Alx's own two, Viru Vägev, Kak, Kerb | yes | Alx phone | | yes | |
| Farja, Boge, Hiis, ending as Alx | no | Alx phone | | | |
| Anything as Torja | no | | | | |
| 24 side tasks (Lollused, Boge soovid, Grill) | yes | Kak phone only | car into the lake | mostly | L1.1, L1.2 |
| Level 1 to level 2 by itself (real clock, page change) | yes | Boge pc, phone, side (from a save made by play) | Opel | yes (closed during loading) | |
| "Kiire öö, 10 minutit" | no | | | | |

## Level 2

| step | played to the end by hand | as whom, screen | drives, shops, rides | closed and continued | faults |
|---|---|---|---|---|---|
| Menu, character, start | yes | all five; phone, pc, side | | | |
| Drive to Statoil | yes | all five; all three | drive | yes | |
| Shop: buy, carry 5 drinks to the car, Monster | yes | all five; all three | shop door in and out | yes | L2.2 |
| Side task: 13 coins and the card | yes | Torja phone, Alx pc, Boge side | on foot | yes | |
| Drive on, drink | yes | all five | drive | yes | |
| Police: chase, ram, spin | yes | all five | ride | yes | |
| Run from police, jail screen | yes | all five (jail: phone) | on foot | yes | L2.3 |
| Repair the car | yes | all five | on foot | yes | L2.3 |
| Back to the road, pick up Greg | yes | all five | drive | yes | |
| Autumn, winter, Kalevipoeg | yes | all five | drive, ride | yes | L2.1, L2.4 |
| Forest road, Võru sauna | yes | all five | drive 1 km | yes | |
| Change to level 3 | yes | all five; also without `#test` on pc and phone | | yes | |

## Faults
L1.1 serious: "Jätka mängu" puts the player under the floor they stood on (bridge: under the deck, can wedge; upstairs: ground floor). game.js:1043 `support()` ignores `boxes`.
L1.2 medium: buttons with the same id are shown only once: only 2 of the haircuts upstairs seem to exist.
L1.3 minor: two identical "Pane nöör maha" buttons; dropping and taking the rope gives +100 without limit (game.js:1120).
L2.1 medium: turning at "VÕRU SAUN" before Kalevipoeg appears skips his whole scene (level2.js:156 does not require `S.kal`).
L2.2 low: sideways phone, "raadio" button and the task box overlap.
L2.3 low: camera goes inside spruces on foot (level2.js:331).
L2.4 low: missing the sauna turn replays Kalevipoeg's scene, +1500 each time (level2.js:157).

## Level 3 (main) and the way to Tallinn
Seven full runs: Boge phone and pc, Alx phone and pc, Kerb phone, Kak pc, Torja side. "Hüppa edasi" never used.

| step | played to the end by hand | as whom, screen | drives, shops, rides | closed and continued | faults |
|---|---|---|---|---|---|
| Greg out of the boot | yes | all five; all three | | no (one press) | |
| Vodka into the pipe and out | yes | all five | | yes | |
| Dog | yes | all five | | yes | |
| Neighbours: bell, snowball, snowman, song | yes | all five | | yes | L3.1 |
| Sauna, leil, snow angels | yes | all five | | yes | L3.1, L3.2 |
| Fire on the ice (Boge's version) | yes | Boge phone, pc | | yes | |
| Fire on the ice (others' version) | yes | Alx, Kerb, Kak, Torja | | yes | |
| Finale: the fish (Alx's and helper's version) | yes | all five | | yes | L3.1 |
| Into the car, drive away, end screen | yes | all five | boarding, drive-away | yes | L3.1 |
| "Sõida Tallinna": level 4 loads and is playable | yes | all five | | yes (from end screen) | |

L3.1 cosmetic/by design: continuing restarts the current sub-step.
L3.2 cosmetic: sideways phone, speech bubbles lie over the messages and the cold counter.
L3.3 low, from code only: the house's solid rectangle in voru.js reaches into the porch strip, so way-finding points through the wall there.

## New level 3 (branch l3-ules c97013c), unfinished pass
Read from the testers' logs; they stopped at the usage limit before reporting.

| step | played to the end | screens | closed and continued | faults |
|---|---|---|---|---|
| Nine small missions (all but kaabuvaras) | yes | phone, pc, side | partly | |
| Kaabuvaras | phone only | phone | yes | N.3 |
| Whole level following the arrow, to level 4 | yes | phone (Boge), saves carried between runs | yes | N.1, N.2 |
| Whole level following the arrow | no | pc | | N.2 |
| Level 2 to 3 changes on this branch | no | | | |

N.1 "SAUN siin" shown on the porch, outside the wall.
N.2 unchecked: on computer the list can't be clicked (mouse captured); no on-screen hint of the G key.
N.3 continuing restarts the current sub-step.

## Tallinn outside missions (l4-test), so far (on 6e9fbcb / 1c33eb0)

| place or ride | works | screens | closed and continued | faults |
|---|---|---|---|---|
| Alcohol shops (9) | yes | pc, phone, 4 also side | yes | taxi to Ida Märg drops 97 m away |
| Burger places (35) | yes | phone, pc | yes | booth camera goes black |
| Burger King Balti jaam | no | phone, pc | | door inside a solid wall (l4/kohad/baltijaam.js:71) |
| Taxi | yes | all destinations pc, mid-ride phone | yes | |
| Trams T1 to T6 | yes | phone, pc | | no ticket button at a stop |
| Stranger's car, police, Volvo, scooter, ferry | yes | phone, pc | partly | closing while arrested cancels the arrest |
| Rubber boat | yes | pc | yes | |
| Supermarkets, markets, kiosks, petrol, bars, cafes, buses, trains | not yet | | | |

## Tallinn outside missions, final (release commit c8bff00 unless marked older)

| place or ride | works | as whom, screen | commit | faults |
|---|---|---|---|---|
| Sikupilli Prisma (the only trolley shop) | yes | phone, pc | c8bff00 | |
| Rimi T1, Kristiine, Järve, Nurmenuku, Mustamäe Keskus | yes | phone, pc | c8bff00 | |
| Lasnamäe Centrum, Rocca | partly | phone or pc | mixed | Rocca pc not confirmed |
| Generated Rimi, Selver, Coop | 32 of 41 per screen, rest not confirmed | phone, pc | older | some doors lead only to a stairwell or flat |
| Kiosks and petrol stations | 34 of 58, rest not confirmed | pc | 06233e7 | |
| Markets (7), alcohol shops (9) | yes | phone, pc | older | |
| Burger King Balti jaam | yes (no order tried) | Torja phone | c8bff00 | |
| Other burger places (35) | yes | Torja phone, pc | 1c33eb0 | |
| Bars, cafes: 11 on c8bff00, 13 older | yes | Torja phone (older also pc) | mixed | the rest of 112 not verified |
| Buses, one train | yes | Torja phone | c8bff00 | |
| Trams, other bus and train lines, taxi | yes | Torja phone, pc, some side | older | no ticket button while standing |

## Version 19 (l4-test 01b1e40)

| part | works | as whom, screen | faults |
|---|---|---|---|
| Level 1: friends, stairs, bridge, one short night | yes | Kak, phone | once, after "Jätka mängu" on the jetty, everyone ended up under the deck (1 of about 11 tries) |
| Level 3: beer at 1.9 m, sauna with all | yes | phone, pc | no offer button for friends on the benches or in the snow |
| botaanikaaed, glehniloss | yes | phone | |
| 49 more eating and drinking places | yes | mostly phone | 25 tried but not verified, 8 not run; many are not on the map or taxi list |

## Version 20 and after (l4-test ccee051 to 3a69ee2)

| part | works | screen | faults |
|---|---|---|---|
| Four Selver/Coop doors (player placed 15 m out by script) | yes | phone, pc | Selver entrances have no sign |
| Arrow to Torupilli Selver on foot | yes | phone | |
| Eating different foods | partly, only raw meat | phone | |
| Kiosks and petrol stations (58) | 44 yes, 14 not confirmed or no counter | phone | |
| Pier, rowing boat, walk-open doors, friends after car, puu maha | yes | phone, some pc | leaving the boat counts as falling in; closing loses the fare |
| Tram ticket while standing | no, when Mau Mau is offered | phone, pc | |
| Opel out of Prisma Sikupilli lot | yes (pole fixed) | phone | |
| Volvo out of that lot | not tested | | |
| Bachelor step at Prisma and the ride | yes (start reached by skip) | phone | |
| Full screen button, four levels | yes | phone, sideways, pc | not tried on a real iPhone |
| Level 1 one night by the arrow only | yes | phone | arrow can ask for a button that isn't there |

## Level 5, Tallinn to Rapla (eesti 5acdedf, full data served locally)

| part | works | screen | faults |
|---|---|---|---|
| Menu button 5, find the car, drive inside Rapla, shop, petrol station | yes | upright, sideways | "Maksa (0 €)" stays after paying |
| Swim, forest walk, corridor edge turns back, close and continue | yes | upright, sideways | |
| Two villages | reached by teleport only | upright | very dark and bare at night |
| Whole drive Rapla to Tallinn and back (ffbcf261, first 14 km on 5acdedf) | yes | upright | street map data has holes between the towns; long drive very punishing |
| Failed data block | no | sideways | empty grey world, no message |
| Map sheet for a spot with many missions | no | sideways | taller than the screen, × unreachable |
| Arrow guide | once led in circles at Uusküla | upright | text cut off on 390 px |

## Level 5 on 38501e9c

| part | result |
|---|---|
| Drive Rapla to Tallinn, phone sideways | yes (stopped 75 m short of the stop); arrow line missing ~600 m at Luige |
| Survival on the drive | no damage, arrest or death; speed cameras, window-peeing police, slow trucks, bladder annoy |
| Retest: map sheet, menu line, arrow wrap, corridor taps | fixed |
| Retest: "Maksa (0 €)" | fixed by code reading only |
| Retest: failed map file | partly: still an empty world after ~45 s |

## Level 5 on 3659353d

| part | result |
|---|---|
| Tallinn to Rapla by the arrow (sideways) | yes, arrived; no damage, fines or police |
| Failed map file at start and continue | fixed, never an empty world |
| Map cut 4 min while driving | car stops safely and recovers |
| Luige line, free cameras, faster lorries, slower bladder, no police for window pees | fixed (some spots reached by placing the car) |
| Live map address, 16.5 km from Rapla | no late or missing ground; slow connection start about 44 s |

## Level 5 release check (eesti 664c2dbe and b469f5c3)

| part | result |
|---|---|
| Rapla church to Balti jaam, upright, real time, two "Jätka" | yes, in two sessions |
| Return Tallinn to Rapla, sideways | partly (2-min map cut, bladder and "Jätka" pass); full trip not redone |
| Saku trips and Tallinn to and from Kohila by the arrow | no: arrow leads over the map edge and loops (x -3600 z 22800) |
| Aasa tn to Rapla jaam, short drive | yes |
| Save during slow loading | fixed |
| Kitseküla viaduct | over yes, under not proven |
| "BUSS Järve" against health bars | cosmetic only |

## Version 25 (eesti 5b44bb40): go

| part | result |
|---|---|
| Edge stretch by the arrow | no turn-back |
| Tallinn to Kohila, Kohila to Saku | yes, arrived |
| Saku to Rapla | passed the stretch, not driven to arrival |
| Rapla to Saku, Kohila to Tallinn | shared stretch only |
| Leaving the road at the edge, by car and on foot | turned back, way back found |
| Save during slow loading | kept, "Jätka" works |
