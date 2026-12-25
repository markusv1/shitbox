# Level 4, test report 1 (2026-12-25)

Played on the plain page with real taps and stick (Chromium, software drawing), game time = real time. Not a real iPhone: speed and heat are not tested. "Script" = a timing game was pressed by a script or the car was moved near the goal, so its difficulty or the driving is NOT proven.

## Missions

| Mission | State | Screen, man | Won and paid | Page closed | Left with "Jäta pooleli" | Not proven |
| --- | --- | --- | --- | --- | --- | --- |
| esmaspaev | 0290d7b | phone, Boge | yes, +150 | 3 times, ok | no | driving (script) |
| faktmaksud | 0290d7b | sideways, Alx | yes, +22 | twice, ok | no | |
| savisaar | 0290d7b | phone, Kerb | yes, +40 | twice, ok | step 1, ok | driving, carrying the cake (script) |
| kakikvartal | 0290d7b | sideways, Torja | yes, +250 | 3 times, ok | front desk, ok | difficulty of the chair ride (script) |
| tooliralli | 0290d7b | phone, Kak | yes, +15 | mid-race, back to the grid | no | |
| maksuamet | 0290d7b | computer, Boge | yes, +13 | once, ok | no | the walk to the door (script) |
| juurutus | 0290d7b | phone, Torja | yes, +300 | twice, ok | no | typing, server lift (script) |
| lauatennis | 0290d7b | sideways, Kerb | yes, +15 | mid-match, ok | ok | difficulty (script) |
| rapiir | 7b7a20c | phone, Torja | yes, +25 | twice on e173fc4, ok | on e173fc4, ok | shots, duel, last plaster (script) |
| taksojuht | e173fc4 | phone, Boge | NO, no customer delivered | in the job, ok | no | the pay, a whole shift |
| talisuplus | e173fc4 | phone, Kak | NO, stopped after round 1 of 3 | once, ok | in the water, ok | rounds 2-3, pay |

## Other things tried

- Taken car and police (e173fc4): caught in the car, on foot and during a mission, all have a way on. Closing the page while caught is ok. Shaking them off was seen once, never on purpose.
- Fresh player, 30 minutes on a phone (7b7a20c): no blocker, about 9-10 minutes without purpose with a walker that goes straight.
- Free player, 18 minutes on a phone (0290d7b): no freeze, nowhere stuck. At most 118 draw calls and 154 000 triangles in three moments measured.
- First download on a phone (7b7a20c): about 1.9 MB packed to the menu, 2.9 MB some seconds into the game.

## Blockers found

1. 3e30a9f: conflict markers in level4.js, the level did not open. Cured in 0290d7b.
2. e173fc4, computer: the list of missions could not be clicked, the mouse is locked. Key L since c616441.

The other faults were sent to the building session one list at a time. Open when this was written: arrow through walls indoors and at Toompea, card over the arrow after a taxi, the propeller can left behind, too many offers at once.

## Not tested yet

Bachelor party (running), kakiohtu, lovi, ylemiste, lasnaohtu, harku (running), kesjulgeb, kulleriots, taararetk and the other new missions, buses and trams, climbing, propeller, fighting, voidusoit to the finish, memory after an hour.
