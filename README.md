# SHITBOX

Loll low-poly 3D mäng Eesti saunapeost, töötab otse brauseris, ka telefonis.

**Mängi:** https://shitbox-eta.vercel.app

## Kuidas mängu muuta

Kutset pole vaja. Teed mängust oma koopia ehk forki, muudad ja proovid seda seal ning saadad siis muudatuse siia.

**Üks kord:**

1. Tee GitHubi konto ja vajuta https://github.com/markusv1/shitbox/fork lehel **Create fork**.
2. Ava oma koopias **Settings**, **Pages**. Vali Branch alt **main** ja vajuta **Save**. Paari minuti pärast on sinu testversioon aadressil `https://SINU-NIMI.github.io/shitbox/`.
3. Ava Claude Code (https://claude.ai/code) või Codex (https://chatgpt.com/codex), ühenda GitHub ja vali repo `SINU-NIMI/shitbox`.

**Iga kord:**

1. Vajuta oma koopias **Sync fork**, siis on sul uusim mäng.
2. Kirjuta Claude'ile või Codexile, mida muuta, ja lõppu: "Proovi järele ja pane minu enda repo main harusse." Kui Codex pakub nuppu **Create PR**, vajuta seda ja siis oma koopias **Merge**.
3. Mängi oma testlingil. Level 2 on `https://SINU-NIMI.github.io/shitbox/level2.html`.
4. Kui kõik on hea, vajuta oma koopias **Contribute**, **Open pull request**, **Create pull request**.
5. Robot vaatab umbes iga 10 minuti tagant, kas midagi uut on, kontrollib, kas mäng töötab, ja paneb muudatuse ise mängu. Selleks peab su kasutajanimi olema sõprade nimekirjas (`.github/sobrad.txt`), ütle see üks kord omanikule. Teiste muudatused ja roboti enda failide (`.github`) muudatused ootavad omanikku.

Kes on selle repo kaastööline, võib teha haru otse siia. Tema pull requesti paneb robot ise sisse, kui mäng töötab. Mustandit (draft) robot sisse ei pane.

Oma arvutis proovimiseks: `python3 -m http.server 8000` ja ava http://localhost:8000. Midagi ehitama ega installima ei pea.

## Failid

| Fail | Mis seal on |
| --- | --- |
| `index.html`, `game.js`, `world.js` | level 1: menüü, mäng, maailm |
| `level2.html`, `level2.js`, `road.js` | level 2: menüü, mäng, maantee ja Statoil |
| `level3.html`, `level3.js`, `voru.js` | level 3: menüü, mäng ja seltskond, Võru saun |
| `lumi.js` | level 3 väikesed ülesanded lumes: lumesõda, hang, nimi lumes, kelk |
| `greg.js`, `toru.js`, `loke.js`, `inglid.js`, `naaber.js`, `koer.js`, `kala.js` | level 3 ülesanded, igaüks omas failis: Greg pagasnikus, viin torus, lõke jääl, lumeinglid, naaber, koer ja lõpp. Puust kala nimi on ainult `kala.js` alguses |
| `juht3.js` | level 3 juhatus: nool järgmise ülesande juurde, ülesannete nimekiri, tehtud ülesande teade ja sõprade nurin |
| `jaa.js` | level 3 väikesed ülesanded: kalapüük jääaugust, jääaugus käimine ja keel lipuposti küljes |
| `elukad.js` | level 3 väikesed ülesanded: koer sauna, naabri lumememme müts, koerale kepp |
| `level4.html`, `level4.js`, `linn.js` | level 4, Tallinn: menüü ja mäng, linn ise (majad, teed, põrked, tööriistad osade jaoks) |
| `l4/` | level 4 osad, igaüks omas failis: `kohad` (Kolm Lõvi, HC Gym, Alxi juures, Prisma, kirikud, keskused), `fassaad` (majad väljast), `sees` (majad seest), `asjad` (mööbel), `osad` (inimesed, liiklus, helid), `lood` ja `maailmad` (poissmeesteõhtu), `andmed` (linna kaart) |
| `l4/nimekiri.json` | l4 failide nimekiri, teeb `node tools/l4/nimekiri.js`, käsitsi ära muuda |
| `tools/l4/` | level 4 tööriistad: `LIIDES.md` ütleb, kuidas osad kokku käivad, `pilt.js` teeb pilte, `kontroll4.js` ja `kinni.js` kontrollivad, `leia.js` leiab maja aadressi järgi. Mäng neid ei lae |
| `juht1.js` | level 1 nool: näitab ülesande järgmise sammu juurde tee, ka trepist ja ustest |
| `eesti.html`, `l5/` | level 5, kogu Eesti: `allikas.js` loeb kaarti, `kohad` käsitsi tehtud kohad, `andmed` proovikaart (Rapla, Alu ja Hagudi). Päris kaart on repos `retardi-o/shitbox-2`, praegu Tallinnast Raplasse. Leht tehakse `node tools/l5/leht.js` abil `level4.html`-ist |
| `tools/l5/` | level 5 plaan (`PLAAN.md`), ehitaja juhis ja kaardiskriptid |
| `people.js` | tegelased, riided, asjad, Opel |
| `drinks.js`, `labels/` | joogid ja sildid |
| `sound.js` | helid ja muusika |
| `salv.js` | salvestatud mäng |
| `ema.js` | Alxi ema naljad, kõigis osades |
| `test/` | kontroll, mida robot teeb enne kui muudatus mängu läheb |
| `rapla.js`, `pits.js` | pitside järele Raplasse: tee ja pood, sõit ja jutt |
| `lae.js` | laadimisekraan levelite vahel |
| `three.min.js` | Three.js r160, seda ära muuda |

## Testimiseks

- `/?opel`: Paus, siis "Hüppa Opeli juurde"
- `/level2.html`: kohe level 2, 69 € taskus, pausi all "Hüppa edasi" viib loo järgmisse kohta
- `/level3.html`: kohe level 3, pausi all "Hüppa edasi" teeb järgmise ülesande ise ära
- `/level4.html`: kohe Tallinnas Kolm Lõvi ees, 69 € taskus. `/level4.html?proov`: loo ajal pausi all "Hüppa edasi"

## Tallinna ja Eesti kaart

© OpenStreetMap contributors (ODbL), Maa- ja Ruumiamet, ETAK ja kõrgusandmed 2026. Majad, teed ja maapind on päris Tallinna avaandmetest:

- Kaardiandmed © OpenStreetMap contributors (ODbL, https://www.openstreetmap.org/copyright), detsember 2026
- Maa- ja Ruumiamet, Eesti topograafia andmekogu ja kõrgusmudel, detsember 2026 (avaandmete litsents); ehitisregister, detsember 2026
- Taevaskoja kant (`l5/lisa`): Overture Maps Foundation (ODbL, sees OpenStreetMapi andmed), kõrgused Terrain Tiles (AWS Open Data, Mapzen)

Failid kaustades `l4/andmed` ja `l5/andmed` ning repos `retardi-o/shitbox-2` on osaliselt tehtud OpenStreetMapi andmetest ja neid jagame samuti ODbL litsentsi all. Kaarti ei muudeta käsitsi: skriptid on kaustas `tools/l4/andmed`, uuesti tegemise juhend on seal failis `LOEMIND.md`.
