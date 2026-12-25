# Level 4, test report 2 (2026-12-25, up to version 12, 05d90a5)

Follows qa/aruanne-1.md. "Script" = pressed or moved by a script, so not by hand.

## Stuck in a house (found on version 9, all cured in version 12)

| Way in | Found on | Version 12 |
| --- | --- | --- |
| Taxi to "Kes ukse sisse lõi" ended inside Graniidi 33 | version 9, live | cured |
| Getting out of a car beside a wall, 57 spots in 17 places | f499880 | 1162 tries, 0 trapped |
| "Mine välja" pushed out by other offers | f499880 | cured, 631 rooms checked |
| Continuing in a room when its file comes late | f499880 | cured on branch maja, not repeated |
| Continuing a save made inside a wall | branch maja | cured |
| Propeller or a fall into rocca, radisson, naitused | f499880 | 1412 drops on 217 places, 0 trapped |

Clean from the start: 1500 ordinary houses (2862 floors). 48 yards have no gateway; no way in on foot is known.

## Missions

By hand to the end: faktmaksud (0290d7b). Uncertain: tooliralli (0290d7b).
Won with script help: esmaspaev, savisaar, kakikvartal, maksuamet, juurutus, lauatennis, rapiir, kakiohtu, ylemiste, lasnaohtu, harku, lovi, the bachelor party.
Begun, not finished: taksojuht, talisuplus, voidusoit. QA 3 and QA 4 play all missions by hand.

## Rides, food, drink, police

- Taxi 5 of 5, tram 2 of 2, train 1 of 1, bus 1 of 2 finished trips ended at the right stop. A bus or train ride is lost when the page is closed during a mission.
- McDonald's, Hesburger, Burger King: found, ordered, eaten. CityAlko and Kolm Lõvi: work. Other drink shops not visited.
- Drunkenness is weaker than in level 1: it stops at 70, most vodka does not count for passing out.
- Police: getting away worked into a shop, onto a tram and on a long straight road. Outrunning them on foot is not proven.

## Fresh players, 30 minutes on a phone

1. 7b7a20c: 9-10 minutes without purpose, spread over the game.
2. 7c2fd66: about 12 minutes, 8 of them in two spots of "Kolme Lõvi õhtu".

## Not tested

A real iPhone (speed, heat, memory), an hour of play in one go, fighting in depth, most missions by hand.
