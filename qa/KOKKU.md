# Level 4 quality check: Q2 saving and continuing, Q5 getting stuck, Q7 speed and memory

One list per tester next to this file. This page is written by the running session: "checked" means it repeated the fault itself on the commit named. What is only in the lists has been seen by the tester alone.

## Open, blocks

All checked by the running session in the browser at 0a69237, 390x664 with touch, unless it says otherwise.

- **Kai bar and gallery, Põhjala taproom and factory, Noblessner Proto and hall** (Q5-4; `l4/kohad/kai.js` 122, `pohjala.js` 123 and 149, `noblessner.js` 193 and 232): the room door looks the wrong way, one starts outside the room, falls (Kai and Noblessner about 40 m) and has no button at all. `await game.koht('kai','baar'); game.step(6); game.opts()` = []. The same for `'pohjala','tupp'` and `'noblessner','proto'`. Gallery, factory and hall: only from `kinni.js`. Turning the angles is not enough: `kinni.js` still walks out into the void afterwards, so the rooms have gaps too (tried in a copy). Picture `kokku/kai-noblessner-pohjala.jpg`.
- **Elephant house** (Q5-5, `l4/kohad/elevandid.js`): walk straight ahead from the door for 5 s and one goes through and falls 20 m, no button. `await game.koht('elevandid','maja'); game.step(.3); game.cv.yaw = game.P.f.a; game.key.KeyW = true; game.step(5); game.key.KeyW = false; [game.P.p.y, game.opts()]` = -9, []. `kinni.js` calls this room fine. Way out according to Q5: map taxi or continuing the save.
- **Outside Põhjala**: the door to the factory at -39.2, 0.1 cannot be reached (21 m), `node tools/l4/kinni.js pohjala`. Only from `kinni.js`.

One net in the core would catch all of these, also the ones nobody has found yet: a player inside who is a few metres under the floor of the room, or outside its outline, is put back to the door (`valja`).

## Being fixed (branch l4-l02 at 4c2d7e7, by word of the coordinating session, not checked yet)

- Q5-2 St Catherine's church, Q5-3 Iglupark sauna, Viru keskus (`viru:all`), Müürivahe cafe, the shop and karaoke in Viru street: the same reversed door. Seen in the browser at 0a69237: viru:all, muurivahe:kohvik and virutanav:pood start behind the wall in the dark, with "Mine välja"; church and sauna proven with `kinni.js`.

## Fixed on l4

- Q5-1 Harju skating hut: same cause, blocked at f7ff8fe. The door has been turned, `kinni.js harju` is clean at 85c031d.
- Houses hanging in the air: 130 at ecd2d90 (Gotthard Residents seen in a picture), 26 at 35c5093.

## Open, small

- 26 of 56 140 houses hang more than 15 cm above the ground, 5 of them over 2 m, all five in the "Linna taga" district: 6128379, 5700383, 6130797, 6128378, 5700381. Numbers from `node tools/l4/ohus.js` at 35c5093, not looked at in pictures.
- Shader errors never reach `game.vead` (found by the other group, l4-qa2): `kontroll4.js` cannot see them.
