# Map data of level 5

`l5/andmed/` is made by these scripts from open data. Nobody edits it by hand.

## Run again
Python 3 with `requests shapely pyproj pyogrio rasterio numpy`. Raw downloads (about 6 GB unpacked) stay outside the repo, in the folder `TOORED`.

    export TOORED=/somewhere/toored
    python lae.py                        # settlements, cities, building register, topographic database, terrain 25 m
    python osm.py i0,j0,i1,j1            # names, entrances, benches, lamps from OpenStreetMap, box by box; without tiles the whole country
    python teisenda.py i0,j0,i1,j1       # tiles of 256 m -> l5/andmed; -o folder for a trial run

The pilot: `teisenda.py 2,154,30,199`. Tiles that Tallinn (`l4/andmed`) already has are left out.

## Files
- `indeks.json`: `{ v, r: 16, linnaosad: [municipality], asumid: [[settlement, municipality]], plokid: [[bi, bj, bits]] }`. `bits`: base64 of 32 bytes, bit `li + 16 * lj` says that tile `(bi * 16 + li, bj * 16 + lj)` exists.
- `b/<bi>/<bj>.bin`: one block, gzipped. `kaart.json`, `kauge.json`: for the map screen and the far skyline, in the shape of level 4's, plus `piir: [x, z, width, depth]` in the map.

## A block, after unpacking
Numbers: `u8` a byte, `uv` 7 bits a byte, low first, `zz` a signed `uv` (0, -1, 1, -2, ...). Points: `zz` pairs, each against the one before, from the corner of the tile.

    'E' '5' 1
    uv strings; each: uv length, utf-8
    uv tiles; each: u8 li + 16 * lj, uv length, then:
      u8 n (heights in a row: 5, 9 or 17), n * n zz heights in dm, each against the one before
      uv houses; each: zz id (against the one before), u8 kind, u8 style, u8 floors, uv height dm, uv year or 0,
        u8 flags (1 street, 2 number, 4 name), then uv string for each flag, uv settlement, uv corners, points in 0.25 m,
        u8 doors; each: uv wall, u8 place on it 0..255
      uv roads; each: u8 class, uv width dm, zz level, uv street string + 1 or 0, uv points, points in 1 m
      uv areas; each: u8 type, uv rings (outer first), each: uv corners, points in 1 m
      uv trees, points in 1 m
      uv things; each: u8 type, zz x dm, zz z dm, uv angle, u8 (0 nothing, 1 string, 2 number), uv

Kinds, styles, road classes, area and thing types are those of `tools/l4/LIIDES.md`. A wall is the edge from corner `e` to `e + 1`; the door looks out of it.

## Privacy
Homes and their outbuildings get no street, number or name. Other houses keep a name only when it is an institution or a shop chain (`ASUTUS`, `KETID` in `teisenda.py`).

## Licences
- Kaardiandmed © OpenStreetMap contributors (ODbL, openstreetmap.org/copyright), detsember 2026
- Maa- ja Ruumiamet, Eesti topograafia andmekogu ja kõrgusmudel, detsember 2026 (avaandmete litsents); ehitisregister, detsember 2026

The files in `l5/andmed` are partly made from OpenStreetMap data and are offered under the ODbL as well.
