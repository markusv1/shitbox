# Level 4 quality check, second group: final report

Night of 24 to 25 December 2026. Testers: Q1 characters, Q3 phone upright, Q4 phone sideways, Q6 is it all there, Q8 looks, Q10 levels 1-2 and the repo, Q11 Viru and T1, Q12 Toompea, Q13 Kolm Lõvi. One list per tester next to this file, with steps, file and picture.
Final version tested: 2a95c8d. l4 9082369 differs from it only in l4/kohad/lennujaam.js, not tested.
"Checked" means the running session looked for itself; everything else is the tester's word. K-numbers were found by the running session.

## Result

No open "blocks" fault is known. Four were found and are repaired: the streets were not drawn (Q1-1), about 2300 houses had no door button (Q1-4), who saved on a raised floor came back under it (K-1), the first tap did not open many doors (Q11-6).

## Open, by weight

Clearly noticed:
1. Q13-9 Kolm Lõvi: when you stand at the bar the mirror ball hangs right before the camera and fills a corner of the screen, glaring white; sideways the score and the money lie on it. `pall` in l4/kohad/kolmlovi.js. Tester, 2a95c8d, picture seen by the running session.
2. Q11-2 T1, bowling: from the second throw on the friends can stand in front of the lens and hide lane and pins. Tester, bd4ff43; not looked at later.
3. Q11-3 Kaubamaja, "Mine trepist alla": the player is not seen on the landing until he has walked about 4 m. Tester, 42809fb.

Small:
4. K-4 below Patkuli grey slabs and grass poke through each other on the slope (44, -1215). Checked in three pictures on 2a95c8d.
5. Q6-7 Tatari tn (215, 340) still ends at a house wall; Pagari tn and Börsi käik have gateways now. Checked in pictures on 2a95c8d.
6. Q8-2 four houses hang above the ground, at most 1.3 m (Pärnu mnt 62/1). Checked with ohus.js on 2a95c8d.
7. Q12-1 parked cars stand in a closed row before the gateway of Toompea castle; Q12-2 on the Harju rink the skating buttons are gone after most runs until one walks 5 m back. Tester, 42809fb.
8. K-2 two buttons outdoors cannot be reached: "Tee valvurile kalli" at Toompea and one at Viru Keskus (-14, 64.9 of the place). Checked with kinni.js on 01400cd.
9. K-3 the friends stand inside each other for a moment at 2 of 11 taxi stops and in 2 of 8 small hallways. Checked on 01400cd. Q1-5, the rest: rarely a friend or a house corner fills the view after a door.
10. Q11-1 T1: who closes the page in a bumper car stands in the arena afterwards without a button; the way out on foot is open. Checked on 42809fb. Q11-4 a wrong picture for a quarter of a second at three crossings, Q11-5 Hotell Viru changes colour at about 400 m and has no VIRU letters from afar.
11. Kolm Lõvi: Q13-10 a sitting lad cannot be offered a beer, Q13-11 Torja at the table is only offered beer, which he refuses. Tester, 2a95c8d.
12. Q3-10, Q3-12, Q3-13 names on names, a long name in the hand under the score, bubbles over the stick (touches go through). Q4-12 police lamps on very long street names. Q4-14 the skip button of Greg's drive puts the Opel back, Q4-15 a tap on "Aitab küll" ends the boat trip and the 5 euros are gone, Q4-16 the rickshaw is no ride, one just arrives. Testers.
13. Q8-5 the upper half of Oleviste hangs in the sky from high roofs by Viru, Q8-6 snow cut off at a tile edge in Õismäe, Q8-8 two-box cars behind City Plaza, Q8-9 lawn between the houses of the Old Town, Q8-10 the airport car park is one grey area, Q6-9 three taxi stops inside a parked car. Testers.
14. Q1-11 the player speaks of himself by name in about 12 places (one line checked in the code), Q1-12 all players say the same at the gym. Tester.
15. Q6-2, the rest: Talli tn 5 has one floor instead of four. Map data on 38fc957.
16. Q10-7 old, on main too: sideways in level 2 the task box half covers "raadio". Q10-9 when level 3 comes in, salv.js must keep levels 3 and 4, else saves of one are lost. Q10-10 eleven old commits without a session line.
Stays on purpose: the Opel stops at a tunnel mouth on Jõesaare tn (9664, -1812).

## For the owner

- Nothing was tried on a real iPhone or in Safari. Worth five minutes in the hand: the notch and the home bar sideways (Q4-13, the setting is in all three pages now), buttons with a thumb on the stick, lists upright, sound, dark evenings away from the lamps (Q8 found them very dark).
- The naked player has the pixel mosaic only in front, from behind nothing covers him. The same as on main, not new in level 4; AGENTS.md says "pixel mosaic over it".
- The repository is public: l4-abi, l4-qa and l4-qa2 with notes and pictures can be read by anybody.

## What was tested

- The city: all 56 948 houses of the register against the game (330 missing, all bare foundations), 200 of 200 addresses, 36 395 street names (Q6, c9bfff3 to 8c822b9).
- Places: all 218 handmade places opened, 524 rooms (Q6); every button on offer pressed once in all 218 (Q3); 10 707 action points looked at sideways (Q4); every action as Torja in 203, as Alx in 91 (Q1).
- Getting stuck: kinni.js over 80 factories and garages, 30 houses over a tile edge, T1 and ten big places; 14 400 walks for holes in T1.
- Doors in the plain page with real taps on 2a95c8d: 11 of 11 ordinary houses beside handmade places, 11 of 11 elsewhere, 25 of 25 own doors of ten handmade places.
- Saving: KUMU and 17 other raised floors in the plain page (19d50df), 19 saves on roofs and towers (Q12), Viru, the bridge, T1's roof (Q11), five moments of an evening in Kolm Lõvi at both sizes (Q13), 11 kinds of factories and garages.
- Phone, touch, 390x664 and 734x343: menus, stick with a second finger, map, taxi, tram, boat, police, all steps of the bachelor party (parts moved along by script), the five lifts.
- Kolm Lõvi on 2a95c8d: a whole evening at both sizes, all five songs, all games, the round as Torja; 302 buttons pressed by chance as four characters with 46 closings of the page, the room, the hand and the money the same every time (#test, drawn while stepped).
- Looks: about 530 pictures by Q8, day and evening, a flicker test in 16 places, 95 000 trees against the roads.
- Driving: 554 drives over 141 bridges (the builder's check), the Old Town, 65 drives at the walls round Viru.
- Levels 1 and 2: kontroll.js and salvestus.js, 175 save steps, menus between all levels (Q10, 7a60c60 and 3c13b1d). The repo: no foreign pictures, no model names, no open pull requests.

## What nobody got to

- A real iPhone or Safari, and sound by ear.
- The whole bachelor party in one go without jumps, and its bad turns; Kerb, Kak and Boge in every handmade place.
- The full round again on 2a95c8d: most lists are from versions of the same night before it. Repeated on 2a95c8d itself: the doors, Kolm Lõvi, the points marked so above. kontroll.js as a whole was not run by us on the last version.
- Rooms were opened by the hundred but looked at in samples; most places were seen from few sides; about 20 have no useful picture.
- Levels 1 and 2 by hand from start to end; level 3, which is not in l4; the new l4/kohad/lennujaam.js.

## Repaired and repeated

- Q11-6 (was "blocks"): the first tap did not open many doors, since 9e179ae. Repaired in 2a95c8d. In the plain page on 01400cd 5 of 11 ordinary houses beside handmade places, CityAlko and the hotel's passage to Viru Keskus stayed shut, now all 47 doors open at the first tap. #test draws nothing before a door is used, that is why no check saw it.
- Kolm Lõvi, Q13-1 to Q13-8: 0ca9727. Repeated by Q13 with real taps on 2a95c8d at both sizes (Q13-2 upright only; of Q13-6 the messages, not the yellow money on the yellow wall).
- Q4-13: viewport-fit=cover and insets on all four sides in index, level2 and level4. Read in the code of 2a95c8d, to be looked at on a phone.
- Q10-5: level 2's menu shows the save of every level. Read in the code of 2a95c8d.
- Q3-9: messages on pale walls, 7fc5fe6. Not repeated.
- Q1-1 = Q3-1 = Q4-1: no street surface was drawn (uMarg declared twice, teed.js and taevas.js). Name changed in d008cd9. Checked on ecd2d90: setts and pavements drawn, 26 programs, no shader error.
- Q10-1: v6 is merged, no commit of it is missing on 8c822b9.
- Q10-2, Q10-3, Q10-4: 9e8f77c. Q10 repeated them with real taps at both sizes, last on 3c13b1d.
- Q10-6: kontroll.js failed at "Alxi elu" on 8c822b9 though the game was fine; the test is corrected since 3c13b1d, Q10 ran it three times.
- K-1 (was "blocks"): who saved on a raised floor and went on stood under it. f8ab186. Repeated on 19d50df: KUMU yard at two spots and all 17 other places in the plain page, KUMU at four spots and the 17 with #test: same place, same height everywhere.
- Q6-2: blocks of flats that were too low. 9c034cd, 630426c. Map data on 38fc957: 31 of the 43 now have the floors of the register or one less, no block of the list is a shed any more except Talli tn 5 (590818), 1 floor of 4. The other 11 have 3 to 8 floors and may well be right, the register gives the highest part.
- Q8-7: Suurtüki 4c/1 and 4c/2 have 2 floors and 7.1 m now, map data on 38fc957.
- Viaducts (T02, 53b569e), on 38fc957: the builder's check soida.js run again, 141 bridges, 554 drives, 8 not clean: Pärnu mnt by house 6961745 (2, known), Tallinna ringtee at the tunnel mouth (2 or more, known), Jõesaare tn 37_-8#22 at (9640, -1820) and (9670, -1810), a known leftover at a tunnel mouth too, it stays (told by the coordinating session). With the game's own keys I drove 14, 8 came over, nothing hung; in the rest my script set the car beside or under the bridge, they do not count.
- Q1-6: Torja and beer. 18b817c, 69f1573. Repeated on bd4ff43 as Torja with the real buttons in 24 places: refused everywhere but the fridge at Taltech, and there he takes vodka since 42809fb.
- Q1-8: standstill from swapped puff arguments. 18b817c, never more than 60 puffs now. Repeated on bd4ff43: the steam whistle of Balti jaam costs 0.24 s in 2 s of game, before 6.5 s. No swapped call is left in l4/.
- Q6-3: the Estonia ferry memorial has its own black arc (kohad/katkenudliin.js). Seen on bd4ff43.
- Q8-3, Q6-8: at Kalma saun the green tree before the door is gone, the others are bare. Seen on bd4ff43 there only; Patkuli has bare trees on 2a95c8d; Pirita, the library and Glehn castle not looked at again.
- Q8-4: trees in the lanes. 840a3c3. Repeated on 38fc957: nothing solid on the road part of Pronksi (x 1396 to 1408) and Mere pst (752 to 764), in the pictures the trees stand on the pavement and at the edge. The same search on the old 5d2f6ec finds 10 and 8 trees there, so it does find them.
- Q3-11: lists that closed when the finger was lifted. 113d122. Repeated on 42809fb: 3 of 3 stay open upright, and sideways.
- Q3-14: the view after a tram. d471fa2. Repeated on 42809fb at three stops, looked at in pictures: the player, the friends and the stop are seen, the tram beside them.
- Q3-8: the taxi list has a search field, "teletorn" finds one. a3b8175. Repeated on 42809fb, both sizes.
- Q1-9: Tuut, Käsikas and Kurat! have buttons at the wheel. b940294. Seen on 42809fb, both sizes; the handbrake not driven with.
- Q1-10, Q10-8: the menu says who goes on, the credit names the building register. 846e0b2. Seen on 42809fb, both sizes.
- Torja's last two beers (Taltech, Loomelinnak). Repeated on 42809fb.
- Q4-9: no dead stick and Hüppa under the scarf. b940294. Seen on 42809fb at 734x343.
- Q4-11: the results at Shitbox stand large at the top left of the screen. b940294. Seen on 42809fb at 734x343.
- Q3-7: dbc2ee4. Repeated on d3adcbf: one pair of buttons.
- Q6-3, first half: kohad/margareeta.js and kolmode.js are in l4 since 86d4eaf. Picture on 8c822b9: round tower, seen from its door side.
- Q6-1: black walls in Telliskivi. Not there on 8c822b9: loomehoov and fhoone looked at by day, walls are brick and dark grey. Which change cured it is not known; Q6 saw it right on 8c822b9 too.
- Q8-1 = Q6-4: street furniture stopped with an error. 599a27f, seen in the code only.
- Q1-4 (was "blocks"): houses whose door stands outside their map tile could not be entered. b7b1988. Repeated in the game on b1e2fa2: 24 other houses, Depo, 593110 and 7131241: button, in, out, free space in front, all good. Own doors of Linnahall (4), Ülemiste (3) and T1 (4) on 0bf6445: all good. Nobody gets stuck inside 30 such houses (kinni.js). Walls of Depo, Nautica and Balbiino: 109 of 567 spots could be walked through on 8c822b9, none on b1e2fa2.
- Q1-2: Torja and the tap beer of Kolm Lõvi. 1933e38. Repeated on 5d2f6ec: he keeps the glass and does not get drunk, "teeme parem shotte" is in the code for him and for beer offered to him.
- Q1-5: the player could not be seen after a door. 1933e38. Repeated on 5d2f6ec with eight houses, in and out: he is seen in 14 of 16 pictures, friends stand beside him.
- Q4-2 = Q3-6: buttons dead while a thumb holds the stick. 1933e38. Repeated on 5d2f6ec with two fingers: sound, Ülesanded, Kaart and raadio do their work; my script lifted both fingers together, but the code acts on each finger by itself (pointerup). Paus uses the same code. Not tried on a real iPhone.
- Q4-3 = Q3-5, Q4-4, Q4-6, Q4-8, Q3-4: messages, bubbles, labels and list rows on top of each other. 1933e38. Repeated by Q4 sideways on b979e9a, all right; upright by Q3 on f5ec3ce: no bubble on another or on the upper buttons in 4755 pressed buttons.
- Q4-5: the phone has a horn button in the Opel. 1933e38. Seen on 5d2f6ec; that it is heard is not checked.
- Q1-3: things bought beyond the first come out of the Opel again. 1933e38. Repeated on 5d2f6ec: three things taken, two paid, "Võta Opelist vaas" by the Opel gives the vase, what was in the hand goes in.
- Q3-3: door buttons that showed program code. 1933e38. Repeated on 5d2f6ec: 41 buttons in raekoda, raekoja and suurhall, none with code.
- Q1-7 = Q3-2: pose buttons. 1933e38. Repeated on 5d2f6ec: six of them give points, a pose, and let go again. "Kõnni moelaval" now meets Q1-8.
- Q4-7: messages of the gym contest behind the score table. New css in joud.js; Q3 saw it right upright, Q4 sideways on b979e9a, all five lifts.
- Q6-5: errors when entering factories and one house. Gone on 8c822b9 by the tester; none in 120 floors of toostus.js here.

## Asked for by the coordinator: insides of l4/sees/toostus.js, on 0bf6445

- kontroll4.js without a browser: all good, 20 houses of each of the 8 kinds. Its own estimate puts some factories and garages over 25 000 triangles (up to 30 730). Counted in the real game (kontroll4.js --mang): all good, the heaviest room draws 16 051, at most 14 calls, saved and continued 4 times.
- kinni.js: nobody gets stuck in 80 such houses (93 floors and rooms).
- Real game at 390x664, 11 houses, every kind at least once, 4 garages: 66 of 68 buttons pressed with real taps, all work (two in the factory left out by a limit of the script); one save and continue inside each, back at the same spot every time; no error noted.
- Dark strips in garage 481751: not found. Looked at it by day and at 21:00, from the middle and from the door in all directions, and at garages 5711765, 494833, 5714276 and 590777. Whoever saw them: please give the picture command, it may have been an older version. Seen instead, tiny: thin vertical lines in the wall above the door, in 481751 and 5714276. Which file draws them is not looked up.

## Katariina käik, on 230d2ab

Measured at 54 spots within 50 m, 8 directions, both phone sizes, 864 views, at the hour the game starts with (16.4, the clock was not set): the heaviest draws 210 886 triangles with 93 calls (734x343, from 519, -1136 at 315 degrees), the most calls in one view are 100, the middle one 170 967 and 88. Nothing over the limits. The picture with 307 043 did not come back.

## KUMU after the new ground (7d05d53), on 594beb5

- Taxi ordered on the map with real taps: set down on Valge tänav at 42.7 m, on the ground. Opel: put at the stop by the test, got out there.
- From the stop there is a way on foot to every door, found by search and walked with the game's own move(): stairwell 40 m, main door 261 m, café 287 m, lower stairwell door 304 m. Down the stairwell and over the yard to the main door 90 m.
- Always on the yard floor at 26.6 m, never on the lowered ground (22.9 to 24.1 m) under it. All four doors: in and out, good.
- Saving in the yard and going on: was under the floor, repaired, see K-1.

## Solid spots on the driving lanes (a lead of Q8), on 74e12c4

125 km of routes in six areas, no moving cars counted. 820,-900 (with the clean part of Pronksi) and Mustamäe: none. Kesklinn 1240,-520: one. By Sikupilli 18: the ramp wall and the pillars of Prisma's entrance roof, where the script measured at street level under a ramp; looked at in pictures, no fault. By Ülemiste 29: 20 the same ramp, the rest at the building site of Ülemiste jaam and one house, not looked into. Old Town 123: nearly all walls and corners of houses within 0.6 m of the lane in narrow streets, among them 9 spots at house 7745313 (225 to 276, -1350 to -1403) and 6 at 576880 (368 to 388, -1337 to -1349). Driven past both with a simple autopilot, there and back: three of four drives arrive in 21 to 38 s without a stop. In the fourth it rubbed along a house on Pikk tn for 90 s, because it only backs out when the car stands still; the same way in the other direction is fine. No fault. The trees of Q8-4 do not lie on the routes that were drawn.

## T1, floors, on 9d3ed14

kinni.js fills all of it now, "too big to fill" did not come: outside and the floors k1 to k4, 29 519 m2, all 108 actions, seats, stairs and doors can be reached and left. For holes a copy of the tool with 450 instead of 45 starting points a floor: 3 s of walking from each in 8 directions (14 400 walks) with the game's own move(), nobody falls or walks into nothing. The rides, the roof and saving are with Q11.

## False alarms

- Q6-6, bare walls on Raekoja plats: wrong, passed on by the running session twice. Both camera points lie inside the houses that were reported (340.7, -1088.7 in 575362, 300, -1112 in 575022), and near walls are not drawn from inside. Found by the coordinating session, checked here with the outlines of the map data and eight pictures from the open square on 42809fb: every front has windows and doors.

## The frozen version, 01400cd, last round

- Going on from raised floors: kumu, linnahall, patkuli, t1, toompea, all in the same place.
- 24 shader programs, no error. Every script passes node --check.
- Lists stay open when the finger is lifted, 6 of 6. Paus works with a thumb on the stick.
- kinni.js for toompea, niguliste, neitsitorn, harju, kiek, kolmlovi, virukeskus, kaubamaja, hotellviru, kumu: 45 floors and rooms, 695 things, nobody gets stuck, two buttons out of reach (K-2). Kolm Lõvi: all 42 in the room, all 7 outside.
- K-1 by Q12 with real taps: 19 saves at 17 spots on roofs and towers (19d50df, four of them again on 42809fb), all good.
- Kolm Lõvi, the list of Q13: repeated on 2a95c8d, see above.
