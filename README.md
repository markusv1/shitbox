# SHITBOX

Loll low-poly 3D mäng Eesti saunapeost, töötab otse brauseris, ka telefonis.

**Mängi:** https://shitbox-eta.vercel.app

## Kuidas arendada

Midagi installima ega ehitama ei pea, see on tavaline HTML ja JavaScript.

1. Ava see repo Claude Code'is (claude.ai/code) või lae alla: `git clone https://github.com/markusv1/shitbox`
2. Tee oma haru: `git checkout -b minu-muudatus`
3. Käivita kohalik server: `python3 -m http.server 8000` ja ava http://localhost:8000
4. Muuda, proovi järele, siis `git commit`, `git push` ja tee GitHubis pull request

Claude'ile võib lihtsalt öelda: "tee uus haru, muuda seda ja seda, proovi järele ja tee pull request".

## Mis pärast pull requesti juhtub

1. Robot (`test/kontroll.js`) avab mõlemad levelid ja vaatab, kas mäng töötab.
2. Kui töötab, läheb muudatus ise `main` harusse ja sealt mängu lingile.
3. Kui on katki, jääb pull request lahti ja selle all on kirjas, mis viga on.

Kui sa ei taha, et muudatus kohe sisse läheb, tee pull request mustandina (draft).

## Failid

| Fail | Mis seal on |
| --- | --- |
| `index.html`, `game.js`, `world.js` | level 1: menüü, mäng, maailm |
| `level2.html`, `level2.js`, `road.js` | level 2: menüü, mäng, maantee ja Statoil |
| `people.js` | tegelased, riided, asjad, Opel |
| `drinks.js`, `labels/` | joogid ja sildid |
| `sound.js` | helid ja muusika |
| `salv.js` | salvestatud mäng |
| `lae.js` | laadimisekraan levelite vahel |
| `three.min.js` | Three.js r160, seda ära muuda |

## Testimiseks

- `/?opel`: Paus, siis "Hüppa Opeli juurde"
- `/level2.html`: kohe level 2, 69 € taskus, pausi all "Hüppa edasi" viib loo järgmisse kohta
