# Level 4 quality check, second group: Q1 characters, Q3 phone upright, Q4 phone sideways, Q6 completeness, Q8 looks, Q10 levels 1-2 and the repo

One list per tester next to this file, with steps, file and picture. "Checked" means the running session looked for itself on the commit named. What is in a tester's list but not here is not checked yet.

## Checked, open (on 578f675)

- Q10-1 hurts: l4 lacks three commits of v6 (5960b72, 571c39e, 58c5a8a) with level 1 repairs. Checked in git: they are missing and v6 merges into l4 without a conflict.
- Q10-2 hurts: level 2's menu hides a saved game of level 4 and "Käivita Opel" writes over it. Checked in the code: level2.js show().
- Q10-4 hurts, old, main has it too: the test buttons in level 2's menu start without asking, so a save is lost. Checked in the code: level2.js data-hop.
- Q10-3 small: "Jätka mängu (level 1)" from level 4 stops in level 1's menu. Checked in the code: game.js does not read ?jatka.
- Q4-5 small: no horn on a phone. Checked in the code: only key H calls it.

## Reported, not checked yet

- Q4-2, Q4-3, Q4-4, Q4-6

## Already fixed on l4

- Q1-1 = Q3-1 = Q4-1: no street surface was drawn (uMarg declared twice, teed.js and taevas.js). Name changed in d008cd9. Checked on ecd2d90: setts and pavements drawn, 26 programs, no shader error.
