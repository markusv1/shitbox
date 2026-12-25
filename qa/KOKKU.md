# Level 4 quality check, second group: Q1 characters, Q3 phone upright, Q4 phone sideways, Q6 completeness, Q8 looks, Q10 levels 1-2 and the repo

One list per tester next to this file, with steps, file and picture. "Checked" means the running session looked for itself on the commit named. What is in a tester's list but not here is not checked yet.

## Checked, open (on 578f675 to 6514239)

- **Q1-4 BLOCKS: about 2300 houses can never be entered, no "Mine sisse" at the main door.** 6514239, level4.js line 179: collect() looks for doors only in the tile the player stands in, but a door belongs to the tile of its house. 2324 of 56618 main doors open onto another tile. Repeated: Argentiina Restoran 593110 and Pizza 313 7131241, 12 spots each, never; a neighbour house of each, 12 of 12.
- Q1-5 hurts, a lot: after every door the player is invisible and a friend fills the screen. Repeated at Graniidi 21: camera distance 0.63 after 6 s inside, 0.64 after 5 s outside, Kerb's face over the whole picture.
- Q3-3 hurts: a door button in raekoda shows program code. Checked in the code: level4.js uses u.label as it is, three places give a function.
- Q3-2 hurts: dance / wave / pose buttons break. Checked in the code: G.cheer is a pose (m, t), nine buttons call it with the player or with nothing.
- Q10-1 hurts: l4 lacks three commits of v6 (5960b72, 571c39e, 58c5a8a) with level 1 repairs. Checked in git: they are missing and v6 merges into l4 without a conflict.
- Q10-2 hurts: level 2's menu hides a saved game of level 4 and "Käivita Opel" writes over it. Checked in the code: level2.js show().
- Q10-4 hurts, old, main has it too: the test buttons in level 2's menu start without asking, so a save is lost. Checked in the code: level2.js data-hop.
- Q10-3 small: "Jätka mängu (level 1)" from level 4 stops in level 1's menu. Checked in the code: game.js does not read ?jatka.
- Q4-5 small: no horn on a phone. Checked in the code: only key H calls it.
- Q4-2 = Q3-6 hurts: Paus does nothing while the left thumb holds the stick. Repeated with two fingers: not held it opens, held it does not. The code has the same onclick on Kaart, Ülesanded, sound and raadio. Not tried on a real iPhone.
- Q4-3 = Q3-5 (upright) hurts: messages, speech bubbles and labels over each other above the player. Seen in the tester's picture q4-takso-kohal; not repeated.
- Q4-7 hurts: messages of the HC Gym contest behind the score table. Checked in the code: level4.html has style="top:64px" on #toasts, it wins over joud.js.
- Q1-2 hurts: Torja drinks beer in Kolm Lõvi. Checked in the code: the refusal knows only `beer`, the bar gives `tapiolu`.
- Q1-3 hurts: things bought beyond the first go to the Opel and cannot be taken out in the free city. Checked in the code: only poissmees.js and prisma.js read G.pagas.
- Q4-4 small: the end of a long message runs under "Tahan kurt olla". Steps corrected: it needs one or two newer messages, not three (line 4 passes below the button, y 137 against 136). Follows from the measured boxes.
- Q4-6 small: rows of a long list show under "Kinni". Seen in the tester's picture q4-lift; not repeated.

## Reported, not checked yet

- Q3-4, Q3-7, Q3-8, Q4-8, Q4-9

## Already fixed on l4

- Q1-1 = Q3-1 = Q4-1: no street surface was drawn (uMarg declared twice, teed.js and taevas.js). Name changed in d008cd9. Checked on ecd2d90: setts and pavements drawn, 26 programs, no shader error.
