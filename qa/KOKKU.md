# Level 4 quality check: Q2 saving and continuing, Q5 getting stuck, Q7 speed and memory

One list per tester next to this file. This page is written by the running session: "checked" means it repeated the fault itself on the commit named. What is only in the lists has been seen by the tester alone.

## Open, blocks

None known at 229d538. The core's new room net (4e94a97) is still being tested by Q5 and Q2.

## Open, hurts, seen by the tester only so far

- Q5-N2 the room net throws one out when walking past a door (`paasta` in level4.js): the rule counts anybody within `w / 2 + .4` of the door who gets 0.3 m behind its line, also where the room goes on there. Read in the code at 229d538, unchanged since 4e94a97. Q5 walked it on 4e94a97 at cityplaza:pilv, glehniloss:katus and yla, kadriorg:pidu, kai:baar; at 229d538 cityplaza:pilv did not throw me out in the browser with the same steps, the others are being repeated.
- Q7-1 graphics buffers leak while driving, about 290 buffers and 10 MB every 5 minutes: `kaugNah` in linn.js replaces the index of a geometry, three.js never frees the old one. Cause read in the code by the running session; with a trial cure the buffers stay level (779, 779, 801 over 3 rounds, Q7's run). Being mended by the core builder.
- Q7-2 a handmade place is built in one piece in one frame, up to 111 ms here (Keskturg).
- Q7-3 a map request that never answers holds the loading screen for ever.
- Q2-1 a thing in the hand from a room is gone after continuing. Q2-2 and Q2-3 after continuing in a tram the friends stay outside and the ticket is gone (read in the code by the running session too).

## Fixed on l4

- Q5-1 Harju skating hut: same cause, blocked at f7ff8fe. The door has been turned, `kinni.js harju` is clean at 85c031d.
- Houses hanging in the air: 130 at ecd2d90 (Gotthard Residents seen in a picture), 26 at 35c5093.
- Rooms one started outside of or fell out of: Kai bar and gallery, Põhjala taproom and factory, Noblessner Proto and hall, Viru keskus, St Catherine's church, Iglupark sauna, elephant house, Alx's staircase. All 11 checked in the browser at 6514239 (doors turned, net in the core): one starts inside with a button, stands still for 6 s and walks for 5 s without falling, no errors noted.

- Q5-N1 Kalma sauna, where the net threw one back every half second because the room had no floor: checked in the browser at 229d538, 8 directions walked, the net never acted.

## Open, small

- 26 of 56 140 houses hang more than 15 cm above the ground, 5 of them over 2 m, all five in the "Linna taga" district: 6128379, 5700383, 6130797, 6128378, 5700381. Numbers from `node tools/l4/ohus.js` at 35c5093, not looked at in pictures.
- Shader errors never reach `game.vead` (found by the other group, l4-qa2): `kontroll4.js` cannot see them.
