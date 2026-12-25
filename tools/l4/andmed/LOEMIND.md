# Map data of level 4

`l4/andmed/` is made by these scripts from open data. Nobody edits it by hand: change a rule in `reeglid.py` and run again.

## Run again

Python 3 with `requests shapely pyproj numpy rasterio`. Raw downloads (about 600 MB) stay outside the repo, in the folder `TOORED`.

    export TOORED=/somewhere/toored
    python lae.py         # houses, roads, water, land cover from the Land Board (WFS)
    python osm.py         # names, entrances, trams, lamps, trees from OpenStreetMap (Overpass), waits and retries when the servers are busy
    python maapind.py     # terrain model 5 m, only the window of Tallinn
    python teisenda.py    # everything -> l4/andmed, about 5 min. With tile boxes only a part: teisenda.py -3,-8,-1,-6
    python valja.py       # state roads out of town -> valja.json
    python kontroll.py    # must say OK
    python pilt.py out.png -1100 -2000 -100 -1200 1400 s   # picture from above, coloured by style (needs pillow)

`reeglid.py`: every guess about a house (kind, style, years by hand, names by hand). `aruanne.json`: what was dropped or repaired, counted per district by the last run.
`kasitsi.json`: corrections of single places (ground of the KUMU yard, trees in the way, a pond that is paving) and `nimetud`, `nimetud_kohad`: houses and places whose name is not shown.
Names: no private people, events, phone numbers or web addresses. `KEELATUD` in `teisenda.py` catches the patterns, the rest was read by eye and is listed by id only. After a new download of `osm.py` read all names again.
`node tools/l4/leia.js "Kopli 14"` finds a house by address, name, ETAK id or `x,z radius`.

## Notes on the format (LIIDES.md has the format itself)

- Tiles: everything within 420 m of the border of Tallinn. A tile that is not in `linn.json` is open sea or outside the map.
- Houses beyond the border have the last district, "Linna taga"; their `asum` is the village.
- House, 13th element, only when there is one: the other addresses of the same house ("Kopli tn 32").
- `a` is in drawing order: a later area lies on top of an earlier one. Areas and roads are cut at the tile borders; bridges and tunnels (`lvl` not 0) stay whole, in the tile of their middle.
- `o` type 11 (wall): x, z the middle, a the direction it runs, name the length in decimetres, then 0 wall, 1 retaining wall, 2 dry stone, 3 city wall. Types 6 and 7: a 6th element with the height in metres. Type 3: name 1 when the crossing has lights.
- `p` in a tile: lines of garden fences `[x, z, ...]`. They have no gates, so do not make them solid all the way round.
- `year` is what the register says, corrected from the city's building inventory (`AASTA` in reeglid.py); 1885, 1940, 1946 and 1961 are filler years there. Where such a year is surely wrong the tile has 0 and the style follows the kind of house. A missing year is guessed from the neighbours, for the style only.
- A road that crosses open water becomes a bridge (`lvl` 1) there. Small streams are interrupted under roads (pipes).
- Heights are from the laser. Two rules in `reeglid.py` go against it when floors, height and floor area of the building register agree with each other: `liiga_madal` (measured while the house was being built) and `liiga_korge` (the laser hit a tower, trees or the next house).
- Courtyard houses are one ring: a 3 m gateway through the nearest wing opens the yard.
- On quays the ground stays up as far as the houses and roads need it, so there the drop into the sea starts up to 16 m further out than the line of the map.
- `kauge.json` colour index: 0 wood, 1 Old Town plaster, 2 light plaster, 3 grey panel, 4 brick, 5 glass, 6 sheet metal, 7 limestone.
- `kaart.json`, whole metres, city coordinates: `meri`, `vesi`, `mets`, `park` lists of `[ring, hole, ...]`; `linnaosad` `[name, x, z, [[ring, hole...], ...]]`; `asumid` `[name, x, z]`; `teed` `[c, street index or -1, [x, z, ...]]`, c as in the tiles (0, 1, 5, 6).
- `valja.json`: `{ teed: [{ nr, nimi, w, km, pts: [x, z, y, ...] }] }` in decimetres, city coordinates, from the centre outwards along the state road, to 1-5 km beyond the city border.

## Licences, for the menu and the README

- Kaardiandmed © OpenStreetMap contributors (ODbL, openstreetmap.org/copyright), detsember 2026
- Maa- ja Ruumiamet, Eesti topograafia andmekogu ja kõrgusmudel, detsember 2026 (avaandmete litsents); ehitisregister, detsember 2026

The files in `l4/andmed` are partly made from OpenStreetMap data and are offered under the ODbL as well.

After new map files (houses or roads) run `node tools/l4/labi.js`: it writes `l4/andmed/labi.json`, the gateways of the houses a street runs through. `--kontroll` only says whether it is up to date.
