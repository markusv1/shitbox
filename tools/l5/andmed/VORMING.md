# Map data of level 5

`l5/andmed/` is made by these scripts from open data. Nobody edits it by hand.

## Run again
Python 3 with `requests shapely pyproj pyogrio rasterio numpy`. Raw downloads (about 6 GB unpacked) stay outside the repo, in the folder `TOORED`.

    export TOORED=/somewhere/toored
    python lae.py                        # settlements, cities, building register, forest register, topographic database, terrain 25 m
    python osm.py i0,j0,i1,j1            # names, entrances, benches, lamps from OpenStreetMap, box by box; without tiles the whole country
    python osm.py yle                    # only the two country-wide lists (any run makes them): wind turbines, colours and materials of buildings
    python teisenda.py i0,j0,i1,j1       # tiles of 256 m -> l5/andmed; -o folder for a trial run

After the tiles change, make the streets the arrow measures along again: `tools/l5/lukk.sh node tools/l4/tanavad.js --eesti=<folder>` writes `<folder>/tanavad.json`.

The pilot: `teisenda.py 2,154,30,199`. Tiles that Tallinn (`l4/andmed`) already has are left out.

## Files
- `indeks.json`: `{ v, r: 16, linnaosad: [municipality], asumid: [[settlement, municipality]], plokid: [[bi, bj, bits]] }`. `bits`: base64 of 32 bytes, bit `li + 16 * lj` says that tile `(bi * 16 + li, bj * 16 + lj)` exists.
- `b/<bi>/<bj>.bin`: one block, gzipped. `kaart.json`, `kauge.json`: for the map screen and the far skyline, in the shape of level 4's, plus `piir: [x, z, width, depth]` in the map.

## A block, after unpacking
Numbers: `u8` a byte, `uv` 7 bits a byte, low first, `zz` a signed `uv` (0, -1, 1, -2, ...). Points: `zz` pairs, each against the one before, from the corner of the tile.

    'E' '5' 2
    uv strings; each: uv length, utf-8
    uv tiles; each: u8 li + 16 * lj, uv length, then:
      u8 n (heights in a row: 5, 9 or 17), n * n zz heights in dm, each against the one before
      uv houses; each: zz id (against the one before), u8 kind, u8 style, u8 floors, uv height dm, uv year or 0,
        u8 flags (1 street, 2 number, 4 name, 8 colours), then uv string for each of 1, 2, 4, for 8: u8 wall, u8 roof; uv settlement, uv corners, points in 0.25 m,
        u8 doors; each: uv wall, u8 place on it 0..255
      uv roads; each: u8 class + 8 * surface + 32 if numbered + 64 if it has deck heights, (uv road number,) uv width dm, zz level, uv street string + 1 or 0, uv points, points in 1 m, (deck heights: zz dm per point, each against the one before)
      uv areas; each: u8 type, uv rings (outer first), each: uv corners, points in 1 m
      uv trees, points in 1 m
      uv things; each: u8 type, zz x dm, zz z dm, uv angle, u8 (0 nothing, 1 string, 2 number), uv
      uv power lines; each: u8 voltage (0: 35, 1: 110, 2: 330 kV) + 4 if the line ends here, uv points, points in 1 m
      u8 forest; if 1: 4 bytes, 16 cells of 64 m (cell x + 4 * z from the low bits), 2 bits each

Kinds, styles, road classes, area and thing types are those of `tools/l4/LIIDES.md`. A wall is the edge from corner `e` to `e + 1`; the door looks out of it.

## What the game gets on a tile (`t` in an `Osa`)
- A house: `b.sv`, `b.kv`: the colour of its walls and roof as a number, `undefined` when not known. `E.sein`, `E.seinad` and `E.katus` of `linn.js` use it by themselves (walls higher than 1.2 m, the roof and its gables), so a facade does nothing. A facade that draws walls with `E.nelik` should take `b.sv ?? col`. 0 in the file is "not known", else an index from 1 into `varvid` (`l5/allikas.js`, the same as `VARVID` in `teisenda.py`).
- A road: `r.kate` 0 asphalt, 1 gravel, 2 soil, 3 stone or setts; `r.nr` the number of a state road or 0 (1 to 11 main, 12 to 95 support, five digits side roads), for signs.
- `t.liinid`: `[{ kv, ots, pts }]`, power lines of 35 kV and more. Every point is a pylon; points can lie outside the tile (a span belongs to the tile where it starts). Draw wires along `pts` and a pylon at every point but the last, at the last one too when `ots` is 1.
- `t.o` of type 14: a wind turbine. `a` is where it looks, `nimi` the height of the hub in metres. It is also in the far skyline.
- `t.o` of type 15: a lighthouse that has no house of its own (`nimi` its height in metres); those with a small house have the style `tuletorn`. Also in the far skyline.
- A house of style `vare` is a ruin (ETAK): `l5/fassaad/vare.js` draws it, and no door opens.
- A road above the ground carries the heights of its deck (`r.ys`): straight between its abutments, worked out over all its pieces together, 1.5 m clear of water. A road on another level longer than 200 m is cut per tile like the others (a long one with only one end up follows the ground and rises over its last 60 m). The parts of a long one that stay on the ground are written as ground road (level 0). Over a road or a railway the deck is lifted to 5.5 m (at most 7 m up), and the roads that lead to it climb as ramps of 90 m.
- `t.mets`: `null`, or 16 numbers for 64 m cells, `t.mets[(x / 64 | 0) + 4 * (z / 64 | 0)]`: 1 pine, 2 spruce, 3 birch and other leaf trees, 0 mixed or not known (no stand in the register at the middle of the cell).

## Where these come from
- Colours and materials: OpenStreetMap tags `building:colour`, `roof:colour`, `building:material`, `roof:material`, only about 5 800 buildings. The building register has the materials of nearly all, but gives its bulk file only as a report sent to an e-mail address (livekluster.ehr.ee, Infoportaal ja avaandmed, Aruanded). If the owner orders it, make `TOORED/materjal.csv` with the columns `ehr_gid;sein;katus` (materials in Estonian) and convert again.
- Lighthouses: OSM `man_made=lighthouse`. Manor main houses: OSM `historic=manor`, the biggest dwelling or public building at the point gets the style `mois`.
- Surface and number: ETAK `teekate` and `tee`. Power lines: ETAK `E_601_elektriliin_j`. Turbines: OSM `power=generator` with `generator:source=wind`. Forest: the main species of the stands of the forest register (`metsaregister:eraldis`).
- Heights: 25 m terrain model; a tile keeps 5, 9 or 17 heights in a row, the fewest that stay within 0.8 m of the 16 m grid.

## Privacy
Homes and their outbuildings get no street, number or name. Other houses keep a name only when it is a public institution or a shop chain (no shopping or business centres, department stores or pharmacies; of the `keskus` names only the public kinds) (`ASUTUS`, `KETID` in `teisenda.py`).

## Licences
- Kaardiandmed © OpenStreetMap contributors (ODbL, openstreetmap.org/copyright), detsember 2026
- Maa- ja Ruumiamet, Eesti topograafia andmekogu ja kõrgusmudel, detsember 2026 (avaandmete litsents); ehitisregister ja metsaregister (Keskkonnaagentuur), detsember 2026

The files in `l5/andmed` are partly made from OpenStreetMap data and are offered under the ODbL as well.
