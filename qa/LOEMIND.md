# qa/mang.js: play level 4 as a person

One browser runs in the background, short commands play it with real taps, a real stick or real keys. The page is the plain one; it is only changed so that `window.game` can be read, and so that a second of the game stays a second when drawing is slow. Nothing in the game's own files is changed. Start it from the root of the repository.

    node qa/mang.js                       all commands
    node qa/mang.js start q1 phone        phone 390x664, land 734x343, oma 863x360 (the owner's phone), kitsas 360x640, pc 1280x720
    node qa/mang.js q1 who habe           pick the man: habe kerb euro vargas boge
    node qa/mang.js q1 go                 "Mine linna"
    node qa/mang.js q1 state              all the player sees, as text
    node qa/mang.js q1 shot               a picture; look at it, the text does not show everything
    node qa/mang.js q1 follow 20          walk where the arrow on the screen points
    node qa/mang.js q1 press "Võta õlu"   a white button (on pc its number key)
    node qa/mang.js q1 tap "Ülesanded"    any other button
    node qa/mang.js q1 close              close the page and open it again; then: cont
    node qa/mang.js q1 log                errors of the page and the plugins
    node qa/mang.js q1 quit               always at the end

Another copy of the game: `PUU=/path/to/copy node qa/mang.js start q1 phone`.

## Timing games by hand
A tap in the plain page comes 0.3 to 0.5 s late. With `--test` the clock stands still and only commands move it:

    node qa/mang.js start q1 phone --test
    node qa/mang.js q1 step .05           a small step, then the state
    node qa/mang.js q1 hit "NÜÜD"         press it now, no time passes

Pressing only what is offered counts as by hand. Setting anything of the game with `eval` (place, money, state) does not; say it in the report if you did. Play the mission once on the plain page too: `#test` hides some faults.

## Know this
- `follow`, `to`, `room` walk straight, they do not go round things. "STUCK" may be the tool: look at a picture first. `drive` steers badly, it bumps into things.
- `follow` stops when the white buttons change. Just call it again.
- Turning by `eval` of `cv.yaw` does not hold on the plain page; use `look DX 0` or `stick`.
- "COVERED BY" and "OVERLAP" in the state are measured in the page; confirm them on a picture.
- Only level 4. Levels 1 to 3 have other pages and globals.
- At most as many browsers at once as your task allows; each `start` is one.
