# Level 5: the brief for a session that leads one area's handmade places

You lead the handmade places of one area of level 5 (all of Estonia in the game Shitbox). The lead of level 5 is session `session_011Kj7psBH5C6eFpbRMG6yHk`: report to it with `send_message`, never to the owner. It was created for the owner, who wants the country as close to the real one as it can be made and said to keep to Sonnet (you high effort, your agents medium) and not to hold back.

Read first: `AGENTS.md`, `tools/l5/JUHIS.md` (rules of places, privacy, content, code: all of it binds you and your agents), `tools/l4/LIIDES.md`, `tools/l5/PLAAN.md`.

## Git
- Your branch is `eesti-<area>`, made from `origin/eesti`. Before the first push see that `vercel.json` holds `"eesti-*": false`, so the hosting does not build it.
- Push only that branch. Never `eesti`, `main`, `v6*`, `l3`, `l4*`. No force push, no pull request. Commit messages end with the lines your own session gives; no model names in the repo.
- Commit and push after every builder that is done. Do not commit `l5/nimekiri.json` (the lead remakes it), `l5/andmed`, `l5/koik` or raw data.
- Only new files: `l5/kohad/<id>.js`, and if a place needs them `l5/asjad/<area>_*.js`, `l5/osad/<area>_*.js`. Something missing in the engine, the converter or a style: tell the lead.

## The data for testing (not in git)
    pip install shapely pyproj pyogrio rasterio numpy requests
    export TOORED=/some/scratch/toored
    python3 tools/l5/andmed/lae.py piirid ehr etak.zip dtm25.tif      # about 2 GB, a quarter of an hour
    python3 tools/l5/andmed/osm.py i0,j0,i1,j1                        # only the tile boxes of your area, one request at a time
    cd tools/l5/andmed && python3 teisenda.py koik -o ../../../l5/koik    # the whole country, 10 to 15 min
Then `ANDMED=l5/koik/ node tools/l5/leia.js "x,z,200"` and `tools/l5/lukk.sh node tools/l4/pilt.js --leht=eesti --andmed=l5/koik/ ...`. Tiles are 256 m, x = east - 542000, z = 6588000 - north (EPSG:3301). Run `teisenda.py` in the background: it outlasts a tool's time limit.

## The places
`tools/l5/kohad.json`, your counties: rank 1 first, all of it, then rank 2. Coordinates with `verified: false` are from memory: find the house in the data (names, `leia.js`, ordinary web pages) before anybody builds it; drop what is gone. Leave out anything of the defence forces, the Defence League, police or prisons.

## The agents
Sonnet, medium effort, at most 10 at once; browsers at most 3 at once through `tools/l5/lukk.sh`. 3 to 5 places a builder (more small ones, fewer large ones). Builders do no git; their brief is `tools/l5/JUHIS.md` plus their own places with coordinates. Do with scripts what scripts can do.

## Before you report
- Every place walked like a player (JUHIS.md), `game.vead` empty, pictures looked at by you, on 390x664 and 734x343.
- `node tools/l4/nimekiri.js l5 && node test/kontroll.js "level 5"` passes.
- `git merge origin/eesti`, push.
- Report after rank 1 and after rank 2, at most 20 lines: what stands, what was seen on a screen, what was not tried, branch and commit.

## If a limit stops you
Commit and push everything of value, write `tools/l5/seis/<area>.md` (what is done, what is next) and set yourself a `send_later` for about three hours on.
