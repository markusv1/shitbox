# Level 4 quality check: Q2 saving and continuing, Q5 getting stuck, Q7 speed and memory

One list per tester next to this file. This page is written by the running session: "checked" means it repeated the fault itself on the commit named. What is only in the lists has been seen by the tester alone.

## Open, blocks

- Q5-2 St Catherine's church (`l4/kohad/katariina.js`) and Q5-3 Iglupark sauna (`l4/kohad/iglupark.js`): the door inside the room looks the wrong way, so one lands behind the wall and nothing in the room can be reached. Checked at 85c031d: `node tools/l4/kinni.js katariina iglupark` gives 13 faults. Cure tried in a copy, 0 faults: `K.uks(x0 + .35, -14.4, H2, { to: null` (now -H2) and `K.uks(XS, z0 + .1, 0, { to: null` (now PI).

## Fixed on l4

- Q5-1 Harju skating hut: same cause, blocked at f7ff8fe. The door has been turned, `kinni.js harju` is clean at 85c031d.
- Houses hanging in the air: 130 at ecd2d90 (Gotthard Residents seen in a picture), 26 at 35c5093.

## Open, small

- 26 of 56 140 houses hang more than 15 cm above the ground, 5 of them over 2 m, all five in the "Linna taga" district: 6128379, 5700383, 6130797, 6128378, 5700381. Numbers from `node tools/l4/ohus.js` at 35c5093, not looked at in pictures.
- Shader errors never reach `game.vead` (found by the other group, l4-qa2): `kontroll4.js` cannot see them.
