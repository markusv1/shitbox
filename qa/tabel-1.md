# Level 4 by hand, part 1 (interim)

From the testers' notes; faults not yet checked a second time by the lead unless said so. The plain page at computer size drew about 2 frames a second here, so those runs use #test.

| id | played to the end by hand | as whom, which screen | drives, shops, rides | closed and continued | faults | commit |
| --- | --- | --- | --- | --- | --- | --- |
| bachelor party (poissmees) | yes (2 runs + a boot pass) | Torja phone, #test; Boge 734x343, plain page | gym, Prisma, boot, ride with and without sleeping, forest, finale | yes, many steps, mid-ride too | closing at the gym final count skips the medals and bonus; arrow says "Üks õlu" for a few seconds after "Jätka"; two buttons to put the lighter fluid back; "?" boxes on the yard table; "SUITS" mark hidden at 734x343 | cdbb013, 1c33eb0 |
| alxiobjekt | yes (2 runs; phone still to do) | euro pc; Torja 734x343; #test | 3.9 km by Volvo (phone-size run finished the drive by the game taxi), tree | yes, in step 4 | Volvo wedged at -653,-1607 on the GPS path (Graniidi tn); police chips under the arrow pill at pc; friends and flowerbed block the way to the truck | 1c33eb0 |
| bogekapp | yes (2 runs; 734x343 still to do) | Boge phone; Kerb pc; #test | taxi, stairs, carry | yes, after each step on pc | with the fridge left floors below, the arrow says "siin / 4 m" (l4/lood/bogekapp.js) | ceb8935, 06233e7 |
| bogelennuk | yes (1 of 2) | Boge, phone | 3 throws | yes, after throw 1 | paper plane hard to see in flight | ceb8935 |
| bogelift | yes (2 runs) | Boge phone, #test; Kerb pc, plain page | stairs | yes, both | arrow ignores height; "Olen kinni" put him outside once | ceb8935 |
| bogevalve | no result yet | Boge, phone |  |  | x-ray target hidden under Kaart/Ülesanded buttons, name tags over the x-ray | ceb8935 |
| burksiring | yes (2 runs; 734x343 still to do) | Kerb phone; Boge pc; #test | three burger places | yes, at vets step | two near-identical pour buttons; no arrow to the exit inside Mäkk | ceb8935, 1c33eb0 |
| enne_kummet | yes (2 runs) | Alx phone, plain page; Kerb pc, #test | shop, till, ID check, delivery | yes | after "uuesti" the list does not open by itself | 1c33eb0 |
| esmaspaev | yes (1 of 2) | Boge, phone, #test | 4 woken, 4 items, deliveries by car, police, drive to hospital | yes |  | 5b62aa8 |
| faktmaksud | no | not started |  |  |  |  |
| grillpidu | no | Boge, pc, #test | shop | yes, after the shop | BLOCKER: berry step stuck at 1/6 when the snake bush is picked last; fix in 0ae9b89, not yet retried | 06233e7 |
| harku | yes (1 of 2) | Torja, phone, plain page | drive (partly "Sõida kohe kohale"), pump, buoy, swim, Alx hunt, 10 bottles | yes, at buoy and at the winter step | a "ment jälgib" marker stayed on in the summer memory | 5b62aa8, 1c33eb0, 06233e7 (one save) |
| hoovikaklus | yes (2 runs) | Torja phone; Kerb pc; #test | taxi, 5 waves | yes, both | fight HUD covers the Kusi/promille bar at 390 wide (l4/lood/lasna_kaklus.js:50) | 1c33eb0 |
| hoovikaklus2 | yes (2 runs; 734x343 still to do) | Torja phone; Kerb pc; #test | taxi, 5 waves | yes, both | same HUD; continuing after all were down brings one beaten man back | 1c33eb0 |
| hoovikaklus3 | yes (2 runs) | Torja phone; Kerb pc; #test | taxi, 5 waves | yes, both | same HUD | 1c33eb0 |
| jaaauk | yes (1 of 2) | Torja, phone, #test | taxi, changing room, ladder, breathing game | not yet | one plugin error after the taxi from Lasnamäe (l4/osad/lennusulps.js:40) | 1c33eb0 |
| jalutus | yes (3 runs) | Torja phone; Kerb pc; euro 734x343; all #test | lamp posts, kebab bin, poodle, bag | yes, all three | kebab: if it is not pulled away in time the ending repeats every frame (over +3000 points, stacked toasts), l4/lood/jalutus.js:17, reproduced twice; fix confirmed by hand on 0ae9b89; fix confirmed by hand on 0ae9b89 | ceb8935 |
| juurutus | yes (1 of 2) | Torja, phone, plain page | pits, typing, phones, cables | yes, at typing | no arrow to the lift inside the office | 5b62aa8 |
| kadunud | yes (2 runs) | Torja phone; Kerb pc; #test |  | yes, both |  | ceb8935 |
| kakikvartal | yes (1 of 2) | Torja, pc, #test | 6 steps in the office | yes, after each step |  | 06233e7, 0ae9b89 |
| kakiohtu | yes (2 runs; 734x343 still to do) | Kerb phone; Torja pc; #test |  | yes, after each step on pc | fridge through the wall: fixed in v18 | ceb8935, 06233e7 |
| kaklasna | yes (1 of 2) | Torja, pc, #test | call, taxi, house, floor, cups, robot | yes, after each step |  | 0ae9b89 |
| kerbimaja | no | not started |  |  |  |  |
| kerbisuits | no | not started |  |  |  |  |
| kesjulgeb | yes (2 runs) | Kerb phone; Boge pc | dares: greeting, stone, pier; leg, pier | yes | phone: the dare meter is drawn over the Elu/Stress bars | ceb8935 |
| kiirabi | no | not started |  |  |  |  |
| koolatops | yes (2 runs) | Kerb phone; Boge pc; #test | Mäkk, pouring | yes, must sit down again | arrow at the table points to the 2nd floor (l4/osad/juht.js toas), seen again on 1c33eb0; "Lõpeta" at once completes with 0 cl | ceb8935, 1c33eb0 |
| kulleriots | no | not started |  |  |  |  |
