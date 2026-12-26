# Level 5: the missions of Pärnu and Tartu. The brief for every builder

The owner's wish, word for word: "Also add some more missions. Weekend festival in Pärnu beach. Gang has bungalow 20-30km outside Pärnu and a rubber boat+ car and add some stupid shit there. Drinking and stupid shit on rüütli street and möku bar. Think of missions and activities there also boat on Emajõe to Prisma. Veeriku Gym! lifting sessions. Lifting in duo loft gym while drunk etc. do fun stuff."

## Read first
- `AGENTS.md`, `tools/l5/JUHIS.md` (rules of places, privacy, content, code: all of it binds you), `tools/l4/LIIDES.md` (Koht, Osa, Ules, Lugu, buttons, budgets, saving).
- A story with its own games: `l4/lood/kulleriots.js`, `l4/lood/lovi.js` with its `ules` card `l4/ules/lovi.js`, `l4/lood/harku.js` (boat), `l4/osad/kummipaat.js`.
- The kit of mini games, talk and holding the player: `l4/lood/lovi_mang.js`. Use it.
- Humour: read at least 100 lines that exist, in `game.js`, `level2.js`, `level4.js`, `l4/lood/`. Write like that and repeat none of it.

## Your files, and nothing else
- A mission: card `l5/ules/<id>.js`, story `l5/lood/<id>.js` (step files of the same story: `l5/lood/<id>_something.js` with `Samm.x = G => ...`), and its player for the check `test/l5/<id>.js`.
- A place: `l5/kohad/<id>.js`. A living part: `l5/osad/<id>.js`. Ids start with `parnu_` or `tartu_`. Wrap every file in `{ }`.
- Never edit a file that somebody else owns, `linn.js`, `level4.js`, anything in `l4/`, or a generated list. Something missing in the engine: work around it in your files and say so in your report.
- **No git commands at all.** The lead commits. Other builders work in the same folder at the same time: an error in a file that is not yours is theirs, ignore it.
- After adding or removing a file: `node tools/l4/nimekiri.js l5`.

## The card
    Ules({ id: 'parnu_x', nimi: '...', koht: [x, 0, z], r: 4, nupp: 'Alusta ...', todo: '...', tasu: 60, korda: true, vaja: ['lovi_mang'] });
`vaja` loads helper story files before the story (the mini game kit). In the story factory then `const M = Samm.lovi_mang(G)`; call `M.tick(dt, t)` in every step's `tick`, `M.opts(l)` first in every `opts`, `M.kinni()` in `lopp()`.

## Nobody gets stuck (the rule the owner repeats most)
- Every step has `todo()` and either an arrow (`mark()` returns `[x, y, z, name]`) or a button. The arrow points at the next thing to do, also inside a house or a boat.
- The page can be closed at ANY moment, also in the middle of a talk, a mini game, a ride, a fade. "Jätka" goes on. Everything that must survive is JSON in `S.lugu.o`; never let a saved state wait for something that is not saved (a timer, a running talk, a mini game): `cont()` (and `tick`) start it again.
- Everything put down or dropped can be reached again, or comes back by itself. There is a way out of every room and every pose (`sc: 1` button or the pose ends by itself). The car, the boat and the friends come along or come back.
- A fail gives a new try at once, and after three fails it gets easier or goes through anyway with a joke.
- `lopp()` removes every prop, sound, DOM element and pose. "Jäta pooleli" must leave the game as before the mission.
- At most 5 buttons at a time. A button that ends or leaves something has `lopp: 1`. Long way to go: a button that skips the drive (`G.kiirsoit(x, z, a)`, see `kohe` in lovi.js).

## The mission
- 5 to 12 minutes of play, 4 to 8 steps, at least one mini game or physical joke of its own that no other mission has. Do not copy the shape of another mission: what one DOES must be different.
- It works with each of the five as the player: `G.who` is `habe` (Torja), `boge`, `vargas` (Alx), `euro` (Kak) or `kerb`. Lines about "the player" must not assume who it is; lines of the friend who is the player are said by `P` or left out (`M.jutt` does that).
- Money and points: `G.add(points, text)`, `tasu` on the card. Loose activities at the place (grab, kick, throw, drink, sit, use), not only texts.

## The crew
- Torja (`habe`): the owner of the group, never drinks beer, wants shots (give him a shot or nothing), dog Virsik, IT man.
- Boge: doctor. Alx (`vargas`): calls all food "saia", says "jorr" and "mobokas", drives an old black Volvo. Kak (`euro`): accountant, friends say "rup" or "rip". Kerb: architect, thin. Greg (`geg`): a friend, not playable. No new playable people.
- Strength (`G.jaks(id)`): Torja and Kak strongest and about equal (Kak with weights, Torja with his body weight), then Alx (strong with weights, bad with body weight), then Boge (good with body weight), Kerb by far the weakest and practically never wins. No real weights or heights in the files.

## Humour and texts
What the owner cares about most: dark, crude, dry, drunk friend-group humour in casual spoken Estonian with correct õ/ä/ö/ü. Short, never explained, never repeated, never preachy. Say "kettima", never "oksendama". Lower case, no full stop, "v" for a question mark, shouting in CAPITALS. Buttons start with a verb and a capital.

Limits: nothing sexual shown; nakedness only as a joke under the pixel mosaic from all sides (`G.alasti`, `G.varu.pidu` shows how); cartoon violence only; no child is hit, given alcohol or put in danger (better: no children in these missions); no flashing at 3 Hz or faster; no slurs, nobody mocked for origin, race or religion; nobody poor or homeless as the punch line. Nicknames only, never a surname, no real private person, no real artist or band. Private companies get twisted names, chains are plain words, no logos. The repo is public.

## The map
- Data of the whole country lies in `l5/koik/` (not in git). `ANDMED=l5/koik/ node tools/l5/leia.js "x,z,200"` shows houses, roads and water. x = east - 542000, z = 6588000 - north. Pärnu centre about -12923,116232; Tartu Raekoja plats about 117210,113699.
- Check your spot on the map data before building: nothing handmade in a real house's private home; an invented place stands on free ground.

## Screen, pictures, the check
- Both sizes of a phone and a computer: 390x664, 360x640, 734x343, 1280x720 (keys). Buttons must not cover what one has to see in a mini game. Draw calls at most 150 outside, 120 inside (`game.mootmed()`); crowds are instanced.
- Pictures: `tools/l5/lukk.sh node tools/l4/pilt.js --leht=eesti --andmed=l5/koik/ OUT "x,z,a,pitch,dist,kell" --view=734x343,390x664` (into your scratch folder, never into the repo). Look at them.
- `test/l5/<id>.js` plays your mission by its buttons (see the top of `test/l5.js`): `module.exports = { who: 'kerb', mang: () => ({ stepId: async (T, G) => {...}, ... }) };`. A player of a step does what is left of the step, whatever it was: it is interrupted after two presses, the page is closed and continued, and it is run again. It uses the game's buttons and keys (`T.vajuta`, `T.margile`, `T.kond`, `T.hoia`, stick `G.key`), never sets the state of the story by hand. Win a mini game by pressing at the right moment (read it from `G.varu.lovimang.nyyd`), do not call `skip`.
- Run it: `tools/l5/lukk.sh node test/kontroll.js "missioon <id>"`. It must pass. Every browser run goes through `tools/l5/lukk.sh`. Never keep a browser or a server of your own running between commands: it holds one of the three slots and everybody's checks wait for it.

## Code
Style as in the repo: dense, long lines, no comments beyond the one or two lines at the top that say what the file is. No build step, no npm, no new libraries. `Salv`, `S` and `window` are not touched except as the interfaces say.

## Report (your last message), at most 12 lines
What the mission or place is (one line), its `koht`, the functions or coordinates others may use, what you saw on a screen and at which sizes, whether the check passed, what was not tried, what is weak.

# The second wave: ten missions in Rapla

The owner's words: "level 5 is a bit stupid now. It starts in Rapla but all missions are in Tallinn. Add some missions to Rapla." Everything above holds, and:

- Files: `l5/ules/rapla_<x>.js`, `l5/lood/rapla_<x>.js`, `test/l5/rapla_<x>.js`, a living part `l5/osad/rapla_<x>.js` only when the story can not do it. No new places: use what stands (`l5/kohad/rapla_*.js`, `l5/osad/loomad.js`, `rong.js`, the river, fields, the Opel, fights, drinks, Laudur, Keti, scooters, taxi, the games of `lovi_mang.js`), and put your own props into the story.
- The map: everything of your mission inside the pilot area (x 512..7936, z 39424..51200), so the check also runs without the country's data.
- The card has `linn: 'Rapla'` (the phone lists by town). The mission's main button has `pea: 1, jrk: -2` when something else would take F. A step whose task is driving says `magama: false`.
- A mission is 3 to 7 minutes. Silly, crude, drunk friends making fools of each other. No real private people or business names, no one mocked for origin, race, religion or orientation, nothing sexual shown, no children hit or offered drinks. In the church the humour stays gentle and about your own crew.
- Every step is about a thing that really exists in the world and can be seen, with an arrow to it: never a thing that is only a joke in the text (the owner just got stuck looking for such a jacket). No dead end; "Olen kinni" helps; it works by day and by night.
- Lessons of the first wave: "Olen kinni" runs `lopp()` and begins the step again with `cont()`; a held pose `P.sc` carries `x, y, z, face`, and `M.hold(sc, { out })` takes `out` second; an item put into his hand takes F from your button; never set `#use button` to position: static; never set `M.elab`; a line of the friend who is the player goes to somebody else (nobody talks about himself by name); what is left of a mission after "Jäta pooleli" must let him walk away on dry ground; never keep a browser or a server running between commands.
- Do not write a hint or edit a shared file: put your mission's phone hint (one line, roughly where, hardly what, like those in `l5/osad/parnu_vihjed.js`) in your report.
