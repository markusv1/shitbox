# Level 4 by hand, part 1 (interim)

From the testers' notes; faults not yet checked a second time by the lead unless said so. The plain page at computer size drew about 2 frames a second here, so those runs use #test.

| id | played to the end by hand | as whom, which screen | drives, shops, rides | closed and continued | faults | commit |
| --- | --- | --- | --- | --- | --- | --- |
| bachelor party (poissmees) | yes (2 runs + a boot pass) | Torja phone, #test; Boge 734x343, plain page | gym, Prisma, boot, ride with and without sleeping, forest, finale | yes, many steps, mid-ride too | closing at the gym final count skips the medals and bonus; arrow says "Üks õlu" for a few seconds after "Jätka"; two buttons to put the lighter fluid back; "?" boxes on the yard table; "SUITS" mark hidden at 734x343 | cdbb013, 1c33eb0 |
| alxiobjekt | yes (3 sizes) | euro pc; Torja 734x343; #test; vargas phone, plain page | Volvo 3.9 km fully by hand on pc; other two ended the drive by the game taxi; machine, tree, 3 logs | yes (after each step on phone) | Volvo stuck at -653,-1607 (not reproduced later, maybe the driver); double press on the machine saws at once | 1c33eb0, c8bff00 |
| bogekapp | yes (3 sizes) | Boge phone; Kerb pc; Kak 734x343; #test | taxi, 8 floors on foot carrying | yes, after each step on pc | arrow ignores floors: says "siin / 4 m" with the fridge floors below (l4/lood/bogekapp.js siht) | ceb8935, 06233e7, c8bff00 |
| bogelennuk | yes (2 runs) | Boge phone; Kerb pc; #test | taxi, 3 throws | yes | button swap fixed and checked on c8bff00; plane hard to see in flight | ceb8935, c8bff00 |
| bogelift | yes (3 runs) | Boge phone; Kerb pc plain and #test | stairs, lift, drinks from the courier | yes, after each step on c8bff00 | after "LÜKKA SISSE" F becomes "Astu eemale" | ceb8935, c8bff00 |
| bogevalve | yes (2 runs) | Boge phone; Kerb pc; #test | Opel about 830 m, wheelchair | yes, after each step on pc | F becomes "Anna alla" / "Astu maha" right after a press; x-ray under buttons on the phone (old version, phone not rechecked) | ceb8935, c8bff00 |
| burksiring | yes (3 sizes) | Kerb phone; Boge pc; Kak 734x343; #test | taxi, three burger places | yes, at vets step | two near-identical pour buttons; no arrow to the exit inside Mäkk; Hesburger/King tie shown equal but one wins; arrow says 290 m for about 140 m | ceb8935, 1c33eb0 |
| enne_kummet | yes (2 runs) | Alx phone, plain page; Kerb pc, #test | shop, till, ID check, delivery | yes | after "uuesti" the list does not open by itself | 1c33eb0 |
| esmaspaev | yes (1 full run; 2nd run not finished) | Boge phone; Torja pc (partial); #test | all drives by hand | yes | once the mission had not started after closing just after the start button (not reproduced) | 5b62aa8, c8bff00 |
| faktmaksud | yes (2 runs) | Alx phone; Kerb pc; #test | taxi, through the castle on foot | yes, after every step |  | 06233e7, 0ae9b89 |
| grillpidu | yes (2 runs) | Boge pc, #test; Kerb phone, plain page | taxi, shop, berries, fire, meat, police | yes, after steps | berry blocker fixed and retried by hand; "Anna kõige ilusam tükk" offered with no meat left | c8bff00 |
| harku | yes (2 runs) | Torja phone, plain page; Alx pc, #test | taxi, about 1-2 km driven, rest "Sõida kohe kohale" | yes, after each step on pc | buoy lean buttons reversed; "Sõida kohe kohale" lands on F; Alx second chase has no time limit; police stars under the arrow pill | 06233e7, c8bff00 |
| hoovikaklus | yes (2 runs) | Torja phone; Kerb pc; #test | taxi, 5 waves | yes, both | fight HUD covers the Kusi/promille bar at 390 wide (l4/lood/lasna_kaklus.js:50) | 1c33eb0 |
| hoovikaklus2 | yes (2 runs; 734x343 still to do) | Torja phone; Kerb pc; #test | taxi, 5 waves | yes, both | same HUD; continuing after all were down brings one beaten man back | 1c33eb0 |
| hoovikaklus3 | yes (2 runs) | Torja phone; Kerb pc; #test | taxi, 5 waves | yes, both | same HUD | 1c33eb0 |
| jaaauk | yes (1 of 2) | Torja, phone, #test | taxi, changing room, ladder, breathing game | not yet | one plugin error after the taxi from Lasnamäe (l4/osad/lennusulps.js:40) | 1c33eb0 |
| jalutus | yes (3 runs) | Torja phone; Kerb pc; euro 734x343; all #test | lamp posts, kebab bin, poodle, bag | yes, all three | kebab: if it is not pulled away in time the ending repeats every frame (over +3000 points, stacked toasts), l4/lood/jalutus.js:17, reproduced twice; fix confirmed by hand on 0ae9b89 | ceb8935, 0ae9b89 |
| juurutus | yes (2 runs) | Torja phone, plain page; vargas pc, #test | taxi, lifts, phones walked in town | yes, after each step on pc | no arrow to the lift inside the office | 5b62aa8, 0ae9b89 |
| kadunud | yes (2 runs) | Torja phone; Kerb pc; #test | taxi, lift, walking | yes, both |  | ceb8935 |
| kakikvartal | yes (2 runs) | Torja pc, #test; Kerb phone, plain page | taxi, office chair | yes, after each step |  | 06233e7, 0ae9b89, c8bff00 |
| kakiohtu | yes (3 sizes) | Kerb phone; Torja pc; Boge 734x343; #test | taxi | yes, after each step on pc and 734x343 | neighbour countdown bar over Elu/Stress/Kusi at 734x343 | ceb8935, 06233e7, c8bff00 |
| kaklasna | yes (2 runs) | Torja pc, #test; Kerb phone, plain page | taxis | yes, after each step | after a cups round "Mine alla" takes the "Vasak" spot (seen from positions only) | 0ae9b89, c8bff00 |
| kerbimaja | yes (3 sizes) | Torja phone; Kerb pc; Kak 734x343; #test | walked or taxi | yes, at every step | stacking green zone follows only the top piece (l4/kohad/kerbikontor.js:68); grey wall at "Seisa uhkelt sees" | c8bff00 |
| kerbisuits | yes (2 runs) | Boge phone, plain page; Kerb pc, #test | taxi, tram, train, shop | yes, at every step | "Tukasta" lands on F on PC; banner "välju" names the boarding stop; TRAMM arrow 11 m off the stop at Kopli | c8bff00 |
| kesjulgeb | yes (3 runs; dares katus, saun, kell never played) | Kerb phone; Boge pc; #test; vargas phone, plain page | taxi; dares tere, kivi, kai, jalg | yes, all three | "Ei julge" takes F when the dare button goes; meter overlap fixed | ceb8935, c8bff00 |
| kiirabi | yes (2 runs) | Torja pc, #test; Kerb phone, plain page | taxi, wheelchair race | yes | double tap on the start button quits the mission ("Astu maha" lands under it) | 0ae9b89, c8bff00 |
| koolatops | yes (2 runs) | Kerb phone; Boge pc; #test | Mäkk, pouring | yes | arrow to the 2nd floor: fixed, checked on 0ae9b89; "Lõpeta" at once completes with 0 cl | ceb8935, 1c33eb0, 0ae9b89 |
| kulleriots | yes (2 runs) | Alx phone; Torja pc; #test | scooter, stolen car, 3 deliveries | yes, at order starts | PC: F is "Näksi kliendi toitu" at door and customer; arrow points back to the previous stairwell | c8bff00 |

## Second round, versions 20 and 21 (by hand)

| check | version | result | not tried |
| --- | --- | --- | --- |
| Kolm Lõvi, fresh and from nine version 18 saves | v20 | finished, no trap; phone about 17 min with all four fetched door by door, about 9 min on pc with every shortcut (script) | plain page |
| Laudur teleport, levels 1-3 | v20 | no trap in any place tried; double tap jumps at once; closing mid-jump loses the bottle | L2 k5 and past k12, L3 mid-task, plain page |
| kesjulgeb katus, saun, kell | v20 | finished; continuing mid-sauna leaves the player naked (l4/lood/kesjulgeb.js cont) | |
| esmaspaev whole, and 12 closes after the start button | v20 | finished, mission never lost | |
| buttons, repeated presses | e5c5bdb, v21 | no ending button under a repeated press in the missions tried; PC tram F is "Mine maha"; phone tram "Mine maha" comes under the finger | 734x343, most of them on pc |
| kerbisuits after the freeze | v21 | tram to the end finished on phone | |
| kulleriots F key | be5d57c | NOT cured: F is "Näksi kliendi toitu" on the walk, at the door and at the customer | phone |
| kulleriots F key | v22 0c4c58d | cured: F never ate on pc to the end or on phone; task text shows "0. korrus" until the third house loads | plain page |
| grill party berries, late hits | v22 | about 35 thefts, no error, nothing stuck | after the berry step |
| first person view | v22 | jaaauk finished; in the car on an upright phone the wheel hides most of the road | voidusoit, bogekapp, hoovikaklus2 to the end |
| bogekapp, fridge lost under the floor | v22, v23 | v22 blocker (lift shaft); v23 finished by hand, fridge always retrievable | pc, 734x343 on v23 |
| bogelift, put down outdoors | v23 | "Pane Boge maha" does nothing and logs an error (l4/lood/bogelift.js:38) | |
| Rapla to Tallinn drive (eesti) | ffbcf261 | does not go the whole way: map server 404; with data served locally reaches central Tallinn, two arrow loops | the last 2 km, real iPhone |

## jargmine and l5-lood (by hand, #test)

| mission | version | result | open faults |
| --- | --- | --- | --- |
| toktik | jargmine | finished as Alx, Torja, Kerb | "Olen kinni" in sirens sticks the player; a tap does the other button's action |
| robotid | jargmine | finished as Kerb, Alx, Torja | two "Olen kinni" in the digging contest strand the player |
| trains, harku, kerbisuits | jargmine | finished, no blocker | task box hides the PAAT mark |
| tartu_duo | a896fcd, f2aadaa | finished twice | speaker claims a record after losing |
| parnu_peldik | a896fcd, f2aadaa | finished 3 times | own character talks to himself |
| parnu_ohtu | a896fcd, f2aadaa | finished twice | skip button never appears |
| parnu_pakime | f2aadaa | finished twice | shift arrows swapped upright |

## Retests (by hand, #test)

| check | version | result | open |
| --- | --- | --- | --- |
| toktik, Boge and Kak | jargmine 9ea4ab5 | finished, no trap | |
| robotid, Boge and Kak | jargmine 9ea4ab5 | finished, no trap; quit and restart at steps 2, 6, 8 clean | |
| repairs look: harku, party, door, stall, tram stop, trenn, courier | jargmine dfe7a7d3, 48aeb36 | all work, may ship | missions not replayed to the end; "keera ringi" not seen |
| button order | jargmine 48aeb36 | no trap | joke button takes F at Alx's sofa |
| parnu_pakime, parnu_ohtu, parnu_peldik, tartu_duo | l5-lood 76ee5f82 | all finished, no trap | cosmetic only |

## l5-lood batch 3 (by hand, #test)

| mission | version | result | open faults |
| --- | --- | --- | --- |
| tartu_prisma | 6f5ba371, f12c04fd | finished twice, no trap | a skip button does nothing on the way home |
| tartu_veeriku | 6f5ba371 to 03b52689 | finished 4 times; two bar traps found, fixed, replayed | winner on the paper is random |
| parnu_paadiga | 6f5ba371, f12c04fd | finished 4 times, no trap | arrow covers mini-game panels upright |
| parnu_hommik | 6f5ba371, f12c04fd | finished with both players, no trap | task card covers the photo card sideways |
| parnu_kadunud | 6f5ba371, f12c04fd | finished 3 times, no trap | phone mission list text overflows |

## l5-lood, all 16 Pärnu and Tartu missions (by hand, #test)

| mission | version | result | open faults |
| --- | --- | --- | --- |
| tartu_mokuoo, parnu_lavale | edf6ca9 | finished twice each, no trap | small |
| tartu_prisma, tartu_veeriku retests | edf6ca9 | finished, no trap | Boge/Alx can never win in Veeriku |
| tartu_tiir | 872d14a6 | finished twice, no hard trap | belt step can run backwards; ending lost if closed mid-talk (fixed later, not replayed) |
| parnu_dresscode, parnu_laudur, parnu_meri, tartu_ruutlioo | a5af552 | all finished, no trap | costume pieces stay on; street song button during bets |
| verdict on the 16 | a5af552 | may ship | later commits up to 645bc603 not played |

## versioon-26 (ce2f679), #test

| check | result |
| --- | --- |
| tartu_tiir, tartu_prisma, tartu_veeriku, full by hand | all GO, no trap |
| other 13: start, first and last step by hand, middle skipped with "Hüppa edasi" | all GO, no trap |
| script check, 16 level 5 missions | all pass |
| plain page without #test | not yet tried |

## versioon-26 (952ff4e7), travel, #test, v3 map data served locally

| check | result | open faults |
| --- | --- | --- |
| Maga sihtkohani: Rapla, bungalow, Tartu, Balti jaam, Pärnu; close mid-way; slow line | GO | over 32 s with the phone locked cancels the ride |
| Maga sihtkohani during missions (kadunud, prisma, duo, paadiga first steps; pakime drive) | GO | paadiga offers sleep to a goal on water and returns you |
| taxi, bus, train, Laudur teleport, there and back | GO | taxi map after Jätka can show Tallinn; long taxi km south-west of Rapla |
| plain page without #test and ?andmed | not yet tried | |

## Level 5 dead-end round (versioon-26 e4cb2fd8, #test)

| check | result |
| --- | --- |
| dead ends | parnu_kadunud "Helista" after reload; tartu_duo last step without arrow (fixes reported, not replayed) |
| texts pointing at things that do not exist | none found |
| coverage | partial: many steps skipped with "Hüppa edasi", mostly 390x664, many buttons read in code only |
| fixes replayed on l5-rapla b70b2aeb (8 missions) | all work, nothing new broken |

## Plain page (no #test), live v3 map

| check | version | result |
| --- | --- | --- |
| parnu_kadunud, parnu_ohtu, tartu_duo, tartu_prisma, parnu_pakime to the end | 7033aa08 | all finished, no trap |
| travel, 10 min drive, live-25 save, slow line | 7033aa08 | pass |
| load, graphics sliders 0 and 200, close and continue, memory | 5d8abfa2 | GO; uneven frames at 200 |

## versioon-27 Rapla missions (#test)

All ten finished by hand, day and night, no dead end; faults sent to the missions' lead.

## Version 28, Rapla (#test)

| check | version | result |
| --- | --- | --- |
| earlier Rapla faults, arrow, friends out of houses, propeller button | fa8998c8, 7f38ee2b | GO, cosmetic faults left |
| times from the start button: heinarull ~6, kartul ~6.5, simman ~6.4, driven train 8-9 min | fa8998c8, 062109c9 | estimates |
| driven train whole, shake and wrap buttons, truffles after Jätka | 062109c9 | GO |
| word for the final candidate (Tallinn-only changes not covered) | 20c177cf | GO |

## versioon-29 (82c17f60), Rapla, #test

| check | result |
| --- | --- |
| opel to the end, kell card, ujumine shirt, train text after the jump | all four repairs hold, no dead end; kell, ujumine and rong played part way |
