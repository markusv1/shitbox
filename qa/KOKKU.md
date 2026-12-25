# Level 4 quality check: Q2 saving and continuing, Q5 getting stuck, Q7 speed and memory

One list per tester next to this file. This page is written by the running session: "checked" means it repeated the fault itself on the commit named. What is only in the lists has been seen by the tester alone.

## Open, blocks

None known at 6514239. The core's new room net (4e94a97) is being tested by Q5 and Q2.

## Open, hurts, seen by the tester only so far

- Q7-1 graphics buffers leak while driving, about 260 buffers and 8.7 MB every 5 minutes. The most important one for an iPhone.
- Q7-2 a handmade place is built in one piece in one frame, up to 111 ms here (Keskturg).
- Q7-3 a map request that never answers holds the loading screen for ever.
- Q2-1 a thing in the hand from a room is gone after continuing. Q2-2 and Q2-3 after continuing in a tram the friends stay outside and the ticket is gone (read in the code by the running session too).

## Fixed on l4

- Q5-1 Harju skating hut: same cause, blocked at f7ff8fe. The door has been turned, `kinni.js harju` is clean at 85c031d.
- Houses hanging in the air: 130 at ecd2d90 (Gotthard Residents seen in a picture), 26 at 35c5093.
- Rooms one started outside of or fell out of: Kai bar and gallery, Põhjala taproom and factory, Noblessner Proto and hall, Viru keskus, St Catherine's church, Iglupark sauna, elephant house, Alx's staircase. All 11 checked in the browser at 6514239 (doors turned, net in the core): one starts inside with a button, stands still for 6 s and walks for 5 s without falling, no errors noted.

## Open, small

- 26 of 56 140 houses hang more than 15 cm above the ground, 5 of them over 2 m, all five in the "Linna taga" district: 6128379, 5700383, 6130797, 6128378, 5700381. Numbers from `node tools/l4/ohus.js` at 35c5093, not looked at in pictures.
- Shader errors never reach `game.vead` (found by the other group, l4-qa2): `kontroll4.js` cannot see them.
