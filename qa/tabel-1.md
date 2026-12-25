# Level 4 by hand, part 1 (interim)

From the testers' notes; faults not yet checked a second time by the lead unless said so. The plain page at computer size drew about 2 frames a second here, so those runs use #test.

| id | played to the end by hand | as whom, which screen | drives, shops, rides | closed and continued | faults | commit |
| --- | --- | --- | --- | --- | --- | --- |
| bachelor party (poissmees) | yes (2 runs + a boot pass) | Torja phone, #test; Boge 734x343, plain page | gym, Prisma, boot, ride with and without sleeping, forest, finale | yes, many steps, mid-ride too | closing at the gym final count skips the medals and bonus; arrow says "Üks õlu" for a few seconds after "Jätka"; two buttons to put the lighter fluid back; "?" boxes on the yard table; "SUITS" mark hidden at 734x343 | cdbb013, 1c33eb0 |
| alxiobjekt | yes (2 runs; phone still to do) | euro pc; Torja 734x343; #test | 3.9 km by Volvo (phone-size run finished the drive by the game taxi), tree | yes, in step 4 | Volvo wedged at -653,-1607 on the GPS path (Graniidi tn); police chips under the arrow pill at pc; friends and flowerbed block the way to the truck | 1c33eb0 |
| bogekapp | yes (3 sizes) | Boge phone; Kerb pc; Kak 734x343; #test | taxi, 8 floors on foot carrying | yes, after each step on pc | arrow ignores floors: says "siin / 4 m" with the fridge floors below (l4/lood/bogekapp.js siht) | ceb8935, 06233e7, c8bff00 |
| bogelennuk | yes (2 runs) | Boge phone; Kerb pc; #test | taxi, 3 throws | yes | button swap fixed and checked on c8bff00; plane hard to see in flight | ceb8935, c8bff00 |
| bogelift | yes (3 runs) | Boge phone; Kerb pc plain and #test | stairs, lift, drinks from the courier | yes, after each step on c8bff00 | after "LÜKKA SISSE" F becomes "Astu eemale" | ceb8935, c8bff00 |
| bogevalve | yes (2 runs) | Boge phone; Kerb pc; #test | Opel about 830 m, wheelchair | yes, after each step on pc | F becomes "Anna alla" / "Astu maha" right after a press; x-ray under buttons on the phone (old version, phone not rechecked) | ceb8935, c8bff00 |
| burksiring | yes (3 sizes) | Kerb phone; Boge pc; Kak 734x343; #test | taxi, three burger places | yes, at vets step | two near-identical pour buttons; no arrow to the exit inside Mäkk; Hesburger/King tie shown equal but one wins; arrow says 290 m for about 140 m | ceb8935, 1c33eb0 |
| enne_kummet | yes (2 runs) | Alx phone, plain page; Kerb pc, #test | shop, till, ID check, delivery | yes | after "uuesti" the list does not open by itself | 1c33eb0 |
| esmaspaev | yes (1 of 2) | Boge, phone, #test | 4 woken, 4 items, deliveries by car, police, drive to hospital | yes |  | 5b62aa8 |
| faktmaksud | yes (2 runs) | Alx phone; Kerb pc; #test | taxi, through the castle on foot | yes, after every step |  | 06233e7, 0ae9b89 |
| grillpidu | yes (1 of 2; phone run under way) | Boge, pc, #test | shop, berries, grill | yes, after every step | berry blocker fixed: the stuck save heals on c8bff00; fresh snake-last try still to do | c8bff00 |
| harku | yes (2 runs) | Torja phone, plain page; Alx pc, #test | taxi, about 1-2 km driven, rest "Sõida kohe kohale" | yes, after each step on pc | buoy lean buttons reversed; "Sõida kohe kohale" lands on F; Alx second chase has no time limit; police stars under the arrow pill | 06233e7, c8bff00 |
| hoovikaklus | yes (2 runs) | Torja phone; Kerb pc; #test | taxi, 5 waves | yes, both | fight HUD covers the Kusi/promille bar at 390 wide (l4/lood/lasna_kaklus.js:50) | 1c33eb0 |
| hoovikaklus2 | yes (2 runs; 734x343 still to do) | Torja phone; Kerb pc; #test | taxi, 5 waves | yes, both | same HUD; continuing after all were down brings one beaten man back | 1c33eb0 |
| hoovikaklus3 | yes (2 runs) | Torja phone; Kerb pc; #test | taxi, 5 waves | yes, both | same HUD | 1c33eb0 |
| jaaauk | yes (1 of 2) | Torja, phone, #test | taxi, changing room, ladder, breathing game | not yet | one plugin error after the taxi from Lasnamäe (l4/osad/lennusulps.js:40) | 1c33eb0 |
| jalutus | yes (3 runs) | Torja phone; Kerb pc; euro 734x343; all #test | lamp posts, kebab bin, poodle, bag | yes, all three | kebab: if it is not pulled away in time the ending repeats every frame (over +3000 points, stacked toasts), l4/lood/jalutus.js:17, reproduced twice; fix confirmed by hand on 0ae9b89 | ceb8935, 0ae9b89 |
| juurutus | yes (2 runs) | Torja phone, plain page; vargas pc, #test | taxi, lifts, phones walked in town | yes, after each step on pc | no arrow to the lift inside the office | 5b62aa8, 0ae9b89 |
| kadunud | yes (2 runs) | Torja phone; Kerb pc; #test | taxi, lift, walking | yes, both |  | ceb8935 |
| kakikvartal | yes (1 of 2) | Torja, pc, #test | 6 steps in the office | yes, after each step |  | 06233e7, 0ae9b89 |
| kakiohtu | yes (2 runs; 734x343 still to do) | Kerb phone; Torja pc; #test |  | yes, after each step on pc | fridge through the wall: fixed in v18 | ceb8935, 06233e7 |
| kaklasna | yes (1 of 2) | Torja, pc, #test | call, taxi, house, floor, cups, robot | yes, after each step |  | 0ae9b89 |
| kerbimaja | yes (3 sizes) | phone, pc, 734x343 | see tester notes | yes, at every step | small faults to come in the final report | c8bff00 |
| kerbisuits | no | not started |  |  |  |  |
| kesjulgeb | yes (2 runs) | Kerb phone; Boge pc | dares: greeting, stone, pier; leg, pier | yes | phone: the dare meter is drawn over the Elu/Stress bars | ceb8935 |
| kiirabi | yes (1 of 2) | Torja, pc, #test | wheelchair race | yes |  | 0ae9b89 |
| koolatops | yes (2 runs) | Kerb phone; Boge pc; #test | Mäkk, pouring | yes | arrow to the 2nd floor: fixed, checked on 0ae9b89; "Lõpeta" at once completes with 0 cl | ceb8935, 1c33eb0, 0ae9b89 |
| kulleriots | no | not started |  |  |  |  |
