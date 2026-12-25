# Level 4 quality check: Q2 saving and continuing, Q5 getting stuck, Q7 speed and memory

One list per tester next to this file. This page is written by the running session: "checked" means it repeated the fault itself on the commit named. What is only in the lists has been seen by the tester alone.

## Open, blocks

- Q5-1 Harju skating hut, Q5-2 St Catherine's church, Q5-3 Iglupark sauna: the door inside the room looks the wrong way (LIIDES: `a` points to where the player stands, inside too), so one lands outside the room. Read in the code by the running session at 35c5093 (inside and outside door have the same `a`), pictures looked at; own run in the browser is waiting for a slot.

## Open, small

- 26 of 56 140 houses hang more than 15 cm above the ground, 5 of them over 2 m, all five in the "Linna taga" district: 6128379, 5700383, 6130797, 6128378, 5700381. Numbers from `node tools/l4/ohus.js` at 35c5093, not looked at in pictures. It was 130 at ecd2d90.
- Shader errors never reach `game.vead` (found by the other group, l4-qa2): `kontroll4.js` cannot see them.
