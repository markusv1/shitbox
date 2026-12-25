# QA, level 4: missions played by hand (part 2)

"Yes" = played to the reward with real presses, nothing set, nothing skipped.

| id | played to the end | as whom, which screen | drives, shops, rides | closed and continued | faults | commit |
|---|---|---|---|---|---|---|
| puumaha_kopli | yes | Kerb 390x664 (200/300), Torja computer (300/300) | taxi | yes, progress kept | F1 F4 | uks13 |
| puumaha_lasna | yes | Alx 390x664 (200/300), Boge computer (300/300) | taxi | yes, progress kept | F1 F4 | uks13 |
| puumaha_nomme | yes | Euro 390x664, Alx computer, Torja 734x343 | taxi | yes, progress kept | F1 F2 F4 | uks13 |
| taararetk | yes | Euro 390x664, Kerb computer (not at 734x343) | taxi, stairwell, bottle machine | yes (at the machine "Sööda automaati" must be pressed again) | F2 F3 F5 | 5b62aa8 |

Being played: lasnaohtu savisaar maksuamet uksemees lauatennis maketitorn tooliralli rapiir leiliproov leiljaja pommihype spaapaev talisuplus lovi yksolu meekook trenn ylemiste peidus pyyaalx taksojuht voidusoit ylevaatus ivitt, and the rides outside missions. Shops, bars and food places: not started.

## Faults (none blocks a mission)

- F1: puu maha, the yellow target ring is behind the "keera noolt" banner while aiming (seen at 390x664 and 734x343). l4/osad/langetus.js `vaade()`, l4/osad/tooriba.js.
- F2: mission meters drawn over the HUD (Elu/Kusi bars on phones; over the arrow on computer). l4/osad/otsad.js:22, level4.html:74.
- F3: taararetk, arrow at the Rimi door says "siin" but the machine is 2-3 m to the side and only the shop door is offered there. l4/lood/taararetk.js step 'automaat'.
- F4: puu maha, the taxi drops you against the parked machine, its arm fills the first view on phones. l4/osad/langetus.js `vaikne()`.
- F5: taararetk, after "Võta kast" the task text still says "võta kast enne kui keegi kuuleb". l4/lood/taararetk.js step 'trepikoda'.
