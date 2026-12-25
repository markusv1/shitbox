# Level 4 quality check, second group: Q1 characters, Q3 phone upright, Q4 phone sideways, Q6 completeness, Q8 looks, Q10 levels 1-2 and the repo

One list per tester next to this file, with steps, file and picture. "Checked" means the running session looked for itself on the commit named. What is in a tester's list but not here is not checked yet.

## Checked, open (newest look: 8c822b9)

- Q1-5, what is left, small: coming out of Kalda tn 7c/1 Kerb still stands in front of the camera, at P. Pinna 12 a corner of the house covers half the view. One and one of 16 pictures on 5d2f6ec.
- Q8-2 small: four houses hang above the ground, 1.3 m at most (Pärnu mnt 62/1). Repeated with tools/l4/ohus.js on b1e2fa2, not looked at in a picture.
- Q10-5 hurts, old, main has it too: level 2's menu does not show a saved game of level 1, but "Käivita Opel" asks about it. Checked in the code: level2.js show() lets only 2 and 4 through.
- Q13-2 hurts: Kolm Lõvi, every visit starts with the same talk in the same order, the slot machine draws the same numbers too. Checked in the code: jutt = kott(POISID) with K.rnd, seeded by the room's name at every entry.
- Q13-3 hurts: Kolm Lõvi, at the slot machine your own back covers the machine, both sizes. Seen in the tester's pictures.
- Q13-1 hurts: Kolm Lõvi, what people say about what you just did is mostly not on the screen (songs, jukebox, darts, kitchen, toilet). The tester's count, not repeated.
- Q13-7 small: every second stolen fish says "0  varastasid ühe kala". Checked in the code.
- Q13-9 hurts: Kolm Lõvi, the mirror ball fills a corner of the screen, glaring white, when one stands at the bar. Q13-10, Q13-11 small: a sitting lad cannot be offered a beer, Torja at the table is only offered beer. Not repeated.
- Q13-4, Q13-5, Q13-6, Q13-8 small: Kolm Lõvi, see q13.md. Not repeated.
- Q11-1 small (the tester first called it hurts): T1, who closes the page in a bumper car stands in the arena afterwards without a button. Not shut in: on 42809fb I walked out through the entrance with the game's own move(), 138 m to the next door or stairs.
- Q12-1 small: a closed row of parked cars stands right before the gateway of Toompea castle, the Opel gets in only along the front. Not repeated.
- Q12-2 small: on the Harju rink the skating buttons are gone after most runs, one has to walk 5 m back to the middle. Not repeated.
- K-2 small: two buttons outdoors cannot be reached, by kinni.js on 01400cd: toompea "l03vile" at (5.9, 7) of the place, the nearest spot is 2.8 m away, and one at virukeskus (-14, 64.9), where nobody can stand.
- K-3 small: the friends stand inside each other for a moment after the start and at 2 of 11 taxi stops (Patkuli, Kadriorg), 3 s later no more; in 2 of 8 small hallways two of them still do after 3 s. Measured on 01400cd.
- **Q11-6, "blocks" for a release: the first tap on many doors does not let one in, on 01400cd, since 9e179ae.** A short black, still outside; the second tap works, in some rooms at the wrong door. linn.js peidaSees() (line 457) reads shapes that line 432 throws away after drawing. #test does not draw before the door, so no check saw it. Both places checked in the code. Repeated in the plain page with real taps: 5 of 11 ordinary houses within 110 m of a handmade place stay shut, at the second tap too (Kopli tn 14a twice, Vabriku tn 3, Monaco, Rävala pst 6, Go Hotel Shnelli), 11 of 11 elsewhere open. Own doors of handmade places: 6 of 8 open (Kolm Lõvi both, HC Gym, Alxi juures both, Hotell Viru lobby), CityAlko and the hotel's passage to Viru Keskus do not. The freeze is on hold for it.
- Q11-2 hurts: T1 bowling, from the second throw on the friends stand in front of the lens (bd4ff43, not looked at on 42809fb). Not repeated.
- Q11-3 hurts: Kaubamaja, "Mine trepist alla": the player cannot be seen on the landing until he has walked 4 m (42809fb). Not repeated.
- Q11-4, Q11-5 small: a wrong picture for a quarter of a second at three crossings; Hotell Viru changes colour at 400 m and has no VIRU letters from afar.
- Q4-13 hurts on an iPhone, read from the code only: level4.html, level2.html and index.html have no viewport-fit=cover, so every env(safe-area-inset-*) in them is 0. Safari then leaves a stripe beside the notch sideways, and the home bar may lie over the lower edge of the buttons. Adding cover needs the insets for the stick, street name and score at the same time. To be looked at on the owner's phone.
- Q6-7 small: some streets end at a house that stands over them on the map. Repeated on 3c13b1d for Tatari tn (215, 340); Pagari is not clear in my picture. Whether they are open in reality is not checked.

## Reported, not checked yet

- Q1-11 (the player speaks of himself by name in about 12 places), Q1-12 (all players say the same at the gym), Q10-7 (old: the task box over "raadio" in level 2 sideways), Q10-9 (l3 and l4 clash in salv.js, only when level 3 comes in), Q10-10 (11 old commits without a session line), Q8-5 (upper half of Oleviste in the sky from high places), Q8-6 (snow cut off at a tile edge in Õismäe), Q3-9 (white messages on Prisma's pale ceiling), Q3-10 (bubbles on messages, names on names), Q4-11 (results board at Shitbox hard to read), Q4-12 (police lamps on long street names), Q6-9 (three taxi stops inside a parked car)

## Already fixed on l4

- Q1-1 = Q3-1 = Q4-1: no street surface was drawn (uMarg declared twice, teed.js and taevas.js). Name changed in d008cd9. Checked on ecd2d90: setts and pavements drawn, 26 programs, no shader error.
- Q10-1: v6 is merged, no commit of it is missing on 8c822b9.
- Q10-2, Q10-3, Q10-4: 9e8f77c. Q10 repeated them with real taps at both sizes, last on 3c13b1d.
- Q10-6: kontroll.js failed at "Alxi elu" on 8c822b9 though the game was fine; the test is corrected since 3c13b1d, Q10 ran it three times.
- K-1 (was "blocks"): who saved on a raised floor and went on stood under it. f8ab186. Repeated on 19d50df: KUMU yard at two spots and all 17 other places in the plain page, KUMU at four spots and the 17 with #test: same place, same height everywhere.
- Q6-2: blocks of flats that were too low. 9c034cd, 630426c. Map data on 38fc957: 31 of the 43 now have the floors of the register or one less, no block of the list is a shed any more except Talli tn 5 (590818), 1 floor of 4. The other 11 have 3 to 8 floors and may well be right, the register gives the highest part.
- Q8-7: Suurtüki 4c/1 and 4c/2 have 2 floors and 7.1 m now, map data on 38fc957.
- Viaducts (T02, 53b569e), on 38fc957: the builder's check soida.js run again, 141 bridges, 554 drives, 8 not clean: Pärnu mnt by house 6961745 (2, known), Tallinna ringtee at the tunnel mouth (2 or more, known), Jõesaare tn 37_-8#22 at (9640, -1820) and (9670, -1810), a known leftover at a tunnel mouth too, it stays (told by the coordinating session). With the game's own keys I drove 14, 8 came over, nothing hung; in the rest my script set the car beside or under the bridge, they do not count.
- Q1-6: Torja and beer. 18b817c, 69f1573. Repeated on bd4ff43 as Torja with the real buttons in 24 places: refused everywhere but the fridge at Taltech.
- Q1-8: standstill from swapped puff arguments. 18b817c, never more than 60 puffs now. Repeated on bd4ff43: the steam whistle of Balti jaam costs 0.24 s in 2 s of game, before 6.5 s. No swapped call is left in l4/.
- Q6-3: the Estonia ferry memorial has its own black arc (kohad/katkenudliin.js). Seen on bd4ff43.
- Q8-3, Q6-8: at Kalma saun the green tree before the door is gone, the others are bare. Seen on bd4ff43 there only; Pirita, Patkuli, the library and Glehn castle not looked at again.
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
- Q6-1: black walls in Telliskivi. Not there on 8c822b9: loomehoov and fhoone looked at by day, walls are brick and dark grey. Which change cured it is not known; Q6 repeats it.
- Q8-1 = Q6-4: street furniture stopped with an error. 599a27f, seen in the code only.
- Q1-4 (was "blocks"): houses whose door stands outside their map tile could not be entered. b7b1988. Repeated in the game on b1e2fa2: 24 other houses, Depo, 593110 and 7131241: button, in, out, free space in front, all good. Own doors of Linnahall (4), Ülemiste (3) and T1 (4) on 0bf6445: all good. Nobody gets stuck inside 30 such houses (kinni.js). Walls of Depo, Nautica and Balbiino: 109 of 567 spots could be walked through on 8c822b9, none on b1e2fa2.
- Q1-2: Torja and the tap beer of Kolm Lõvi. 1933e38. Repeated on 5d2f6ec: he keeps the glass and does not get drunk, "teeme parem shotte" is in the code for him and for beer offered to him.
- Q1-5: the player could not be seen after a door. 1933e38. Repeated on 5d2f6ec with eight houses, in and out: he is seen in 14 of 16 pictures, friends stand beside him.
- Q4-2 = Q3-6: buttons dead while a thumb holds the stick. 1933e38. Repeated on 5d2f6ec with two fingers: sound, Ülesanded, Kaart and raadio do their work; my script lifted both fingers together, but the code acts on each finger by itself (pointerup). Paus uses the same code. Not tried on a real iPhone.
- Q4-3 = Q3-5, Q4-4, Q4-6, Q4-8, Q3-4: messages, bubbles, labels and list rows on top of each other. 1933e38. Repeated by Q4 sideways on b979e9a, all right; upright Q3 is still at it.
- Q4-5: the phone has a horn button in the Opel. 1933e38. Seen on 5d2f6ec; that it is heard is not checked.
- Q1-3: things bought beyond the first come out of the Opel again. 1933e38. Repeated on 5d2f6ec: three things taken, two paid, "Võta Opelist vaas" by the Opel gives the vase, what was in the hand goes in.
- Q3-3: door buttons that showed program code. 1933e38. Repeated on 5d2f6ec: 41 buttons in raekoda, raekoja and suurhall, none with code.
- Q1-7 = Q3-2: pose buttons. 1933e38. Repeated on 5d2f6ec: six of them give points, a pose, and let go again. "Kõnni moelaval" now meets Q1-8.
- Q4-7: messages of the gym contest behind the score table. New css in joud.js; Q3 saw it right upright, Q4 repeats it sideways.
- Q6-5: errors when entering factories and one house. Gone on 8c822b9 by the tester; none in 120 floors of toostus.js here.

## For the owner to decide

- The naked player has the pixel mosaic only in front; from behind (long walks in the wood) nothing covers him. The model is the same as on main, line for line, so it is not new in level 4. AGENTS.md says "nothing modelled, pixel mosaic over it".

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

## Being repaired (told by the coordinating session, 04:20)

- l4-x5: Q3-11, menus, notch (Q4-13), taxi search (Q3-8), handbrake (Q1-9)
- core, l4-a2: Q3-14
- l4-x6: gateways through houses (Q6-7)
- Dropped: K-1b (nobody has such a save), Jõesaare tn (stays)

To repeat when they are in l4.

## False alarms

- Q6-6, bare walls on Raekoja plats: wrong, passed on by the running session twice. Both camera points lie inside the houses that were reported (340.7, -1088.7 in 575362, 300, -1112 in 575022), and near walls are not drawn from inside. Found by the coordinating session, checked here with the outlines of the map data and eight pictures from the open square on 42809fb: every front has windows and doors.

## The frozen version, 01400cd, last round

- Going on from raised floors: kumu, linnahall, patkuli, t1, toompea, all in the same place.
- 24 shader programs, no error. Every script passes node --check.
- Lists stay open when the finger is lifted, 6 of 6. Paus works with a thumb on the stick.
- kinni.js for toompea, niguliste, neitsitorn, harju, kiek, kolmlovi, virukeskus, kaubamaja, hotellviru, kumu: 45 floors and rooms, 695 things, nobody gets stuck, two buttons out of reach (K-2). Kolm Lõvi: all 42 in the room, all 7 outside.
- K-1 by Q12 with real taps: 19 saves at 17 spots on roofs and towers (19d50df, four of them again on 42809fb), all good.
- Kolm Lõvi, the list of Q13: being repeated.
