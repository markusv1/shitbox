# QA, level 4: missions played by hand (part 2)

"Yes" = played to the reward with real presses, nothing set, nothing skipped.

| id | played to the end | as whom, which screen | drives, shops, rides | closed and continued | faults | commit |
|---|---|---|---|---|---|---|
| puumaha_kopli | yes | Kerb 390x664 (200/300), Torja computer (300/300) | taxi | yes, progress kept | F1 F4 | uks13 |
| puumaha_lasna | yes | Alx 390x664 (200/300), Boge computer (300/300) | taxi | yes, progress kept | F1 F4 | uks13 |
| puumaha_nomme | yes | Euro 390x664, Alx computer, Torja 734x343 | taxi | yes, progress kept | F1 F2 F4 | uks13 |
| taararetk | yes | Euro 390x664, Kerb computer (not at 734x343) | taxi, stairwell, bottle machine | yes (at the machine "Sööda automaati" must be pressed again) | F2 F3 F5 | 5b62aa8 |
| lauatennis | yes | Kerb 390x664 (7:0), Torja computer (lost, revanche, 7:0) | taxi, door, lift | yes, score kept | none | uks13 |
| maketitorn | yes | Boge 390x664, Alx computer | taxi, door | yes, tower kept | F6 | 5b62aa8 |
| leiliproov | yes | Boge 390x664, Torja computer | taxi, door | yes | F7 F8 | uks13 |
| spaapaev | yes | Boge 390x664, Torja computer | on foot, all 8 steps | yes | F7 F8 F9 | uks13, 6e9fbcb |
| ylemiste | yes | Kerb 390x664, Boge computer (re-run on 6e9fbcb pending) | taxi | yes | F10 | uks13 |
| peidus | yes | Kerb 390x664, Boge computer (re-run on 6e9fbcb pending) | walk to the pier | yes | F10 | 5b62aa8 |

Being played: lasnaohtu savisaar maksuamet uksemees tooliralli rapiir leiljaja pommihype talisuplus lovi yksolu meekook trenn pyyaalx taksojuht voidusoit ylevaatus ivitt, and the rides outside missions. Shops, bars and food places: not started.

## Faults (none blocks a mission)

- F1: puu maha, the yellow target ring is behind the "keera noolt" banner while aiming (seen at 390x664 and 734x343). l4/osad/langetus.js `vaade()`, l4/osad/tooriba.js.
- F2: mission meters drawn over the HUD (Elu/Kusi bars on phones; over the arrow on computer). l4/osad/otsad.js:22, level4.html:74.
- F3: taararetk, arrow at the Rimi door says "siin" but the machine is 2-3 m to the side and only the shop door is offered there. l4/lood/taararetk.js step 'automaat'.
- F4: puu maha, the taxi drops you against the parked machine, its arm fills the first view on phones. l4/osad/langetus.js `vaikne()`.
- F5: taararetk, after "Võta kast" the task text still says "võta kast enne kui keegi kuuleb". l4/lood/taararetk.js step 'trepikoda'.
- F6 (major, not blocking): maketitorn, from the 10th piece the whole picture is flat grey, the tower is not seen (both screens). l4/lood/maketitorn.js `vaade`, the camera seems to rise through the roof (likely, not proven).
- F7: inside Reval-Sport the arrow to the pools detours through the gym and back. l4/osad/juht.js `toas()`.
- F8: in Reval-Sport, after finishing or after continuing, no arrow to an outdoor goal from the pool or changing room. l4/osad/juht.js `toas()`.
- F9 (fairly sure): spaapaev, after catching the trunks the arrow to the sauna leads across the pool edge; minutes of swimming along the wall, out only by "Roni välja" at some spots.
- F10: ylemiste and peidus on phones, the mission bars cover Elu/Stress/Kusi. l4/lood/ylemiste_vesi.js:12.
