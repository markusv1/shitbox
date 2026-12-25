// Plays Mau Mau with bots and checks every move against the rules written down here once more: node tools/l4/maumau.js [games = 2000] [seed]
const fs = require('fs'), path = require('path'), N = +process.argv[2] || 2000, seeme = +process.argv[3] || 7; globalThis.Osa = f => { globalThis.osa = f; }; (0, eval)(fs.readFileSync(path.join(__dirname, '../../l4/osad/maumau.js'), 'utf8')); const Mau = globalThis.MauReeglid;
let s = seeme; const r = () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const KES = ['habe', 'kerb', 'euro', 'vargas', 'boge', 'geg'], kas = (t, m, g) => { if (!t) { console.error('VIGA: ' + m, JSON.stringify(g)); process.exit(1); } }, koht = {}, pikkus = {}, arv = { laotud: 0, seitsmed: 0, kuhi: 0, segatud: 0, petis: 0, vahele: 0, unustas: 0, tyhi: 0, keelatud: 0, korjati: 0 };
// the rules in other words, nothing taken from the game
const lubatud = (p, soov, v, c) => { const m = Math.floor(c / 8), a = c % 8, pm = Math.floor(p / 8), pa = p % 8; if (v > 0) return a === 0; if (a === 4) return pa !== 4; if (pa === 4) return m === soov; return m === pm || a === pa; };
for (let q = 0; q < N; q++) {
  const n = 2 + q % 4, nimed = Mau.sega([...KES], r).slice(0, n), g = Mau.uus(n, r, q); let kaike = 0; kas(Mau.korras(g) && g.kaed.every(k => k.length == 5) && ![0, 1, 4].includes(Mau.peal(g) % 8), 'jagamine', g);
  while (g.voit < 0) {
    const i = g.kord, kes = nimed[i], enne = JSON.parse(JSON.stringify(g)), k = enne.kaed[i], p = Mau.peal(g); kas(++kaike < 4000, 'jäi kinni', g);
    // things that must be refused
    if (r() < .1) { const j = (i + 1) % n; for (const c of g.kaed[j]) kas(!Mau.lao(g, j, c, 0, r), 'teise kord', g); kas(Mau.vota(g, j, r) === null && !Mau.edasi(g, j), 'võttis teise korral', g); for (const c of k) if (!lubatud(p, g.soov, g.v, c)) { kas(!Mau.lao(g, i, c, 1, r), 'vale kaart läks läbi', g); arv.keelatud++; } const sol = k.find(c => c % 8 == 4); if (sol !== undefined) kas(!Mau.lao(g, i, sol, undefined, r), 'soldat ilma soovita', g); if (!g.votnud) kas(!Mau.edasi(g, i), 'edasi ilma võtmata', g); kas(JSON.stringify(g) == JSON.stringify(enne), 'keelatud käik muutis mängu', g); }
    if (kes == 'vargas' && k.length > 2 && !g.v && r() < .15) { const c = k[Math.floor(r() * k.length)]; arv.petis++; if (r() < .5) { kas(Mau.peida(g, i, c), 'peida', g); if (r() < .5) { Mau.tagasi(g, i, c, null, r); kas(g.kaed[i].length >= Math.min(k.length, 31 - 1), 'tagasi', g); } } else { const e = Mau.vale(g, i, c); if (e && r() < .5) { Mau.tagasi(g, i, c, e, r); kas(Mau.peal(g) == p && g.soov == enne.soov && g.kaed[i].includes(c), 'vale tagasi', g); } } kas(Mau.korras(g), 'kaardid', g); if (g.kord != i) continue; }
    if (kes == 'kerb' && !g.v && r() < .03) { kas(Mau.vahele(g, i), 'vahele', g); arv.vahele++; continue; }
    const now = JSON.parse(JSON.stringify(g)), pp = Mau.peal(g), m = Mau.motle(g, i, kes, r, r() < .1 ? g.kaed[(i + 1) % n] : null);
    if (m.lao !== undefined) {
      const c = m.lao; if (g.kaed[i].length == 2 && r() < .3) Mau.mau(g, i); const oeldud = g.mau[i]; kas(lubatud(pp, now.soov, now.v, c), 'käis reeglite vastu', now); kas(Mau.lao(g, i, c, m.soov, r), 'lubatud käik ei läinud', now); arv.laotud++; kas(Mau.peal(g) == c && g.kaed[i].length == now.kaed[i].length - 1, 'kaart ei liikunud', g); kas(g.soov == (c % 8 == 4 ? m.soov : -1), 'soov', g);
      if (!g.kaed[i].length) { kas(g.voit == i, 'võit', g); break; } kas(g.v == now.v + (c % 8 == 0 ? 2 : 0), 'seitse', g); if (c % 8 == 0) { arv.seitsmed++; if (g.v > 2) arv.kuhi++; } kas(g.kord == (i + (c % 8 == 1 ? 2 : 1)) % n, 'kord', g);
      if (g.kaed[i].length == 1) { kas(oeldud ? g.unus < 0 : g.unus == i, 'mau', g); if (g.unus == i) { if (r() < .75) { kas(Mau.mau(g, i) && g.unus < 0, 'ütles', g); } else { const l = Mau.karista(g, i, r); arv.unustas++; kas(g.kaed[i].length == 1 + l.length && (l.length == 2 || !g.pakk.length), 'karistus', g); } } }
    } else if (m.vota) {
      const v = now.v, x = now.pakk.length, l = Mau.vota(g, i, r); kas(l, 'ei saanud võtta', now); const saada = x + now.hunnik.length - 1; kas(l.length == Math.min(v || 1, saada), 'võttis vale arvu', now); if (x < (v || 1) && now.hunnik.length > 1) arv.segatud++; if (!l.length) arv.tyhi++; if (v) { arv.korjati += v; kas(g.v == 0 && g.kord == (i + 1) % n, 'pärast korjamist', g); } else { kas(g.kord == i && g.votnud, 'võttis ühe', g); kas(Mau.vota(g, i, r) === null, 'võttis kaks korda', g); } kas(Mau.peal(g) == pp && g.soov == now.soov, 'pealmine muutus', g);
    } else { kas(now.votnud && Mau.edasi(g, i) && g.kord == (i + 1) % n, 'edasi', g); }
    kas(Mau.korras(g), 'kaardid läksid kaduma', g); kas(JSON.stringify(JSON.parse(JSON.stringify(g))) == JSON.stringify(g), 'ei salvestu', g);
  }
  kas(Mau.korras(g), 'lõpus kaardid', g); const kaotas = Mau.kaotaja(g), pt = Mau.punktid(g); kas(kaotas != g.voit && pt[g.voit] == 0 && pt[kaotas] == Math.max(...pt), 'kaotaja', g); (pikkus[n] ||= []).push(kaike); nimed.forEach((k, i) => { const e = koht[k] ||= [0, 0, 0]; e[0]++; if (i == g.voit) e[1]++; if (i == kaotas) e[2]++; });
}
// a pile that is empty with every card in somebody's hand must not stop the game
{ const g = Mau.uus(2, r); g.kaed = [[...Array(16).keys()], [...Array(32).keys()].slice(16, 31)]; g.hunnik = [31]; g.pakk = []; g.kord = 0; kas(Mau.vota(g, 0, r) === null || g.votnud, 'tühi pakk', g); }
for (const [n, l] of Object.entries(pikkus)) { l.sort((a, b) => a - b); console.log(`${n} mängijat: ${l.length} mängu, käike keskmine ${(l.reduce((a, b) => a + b) / l.length).toFixed(0)}, pooled alla ${l[l.length >> 1]}, pikim ${l.at(-1)}`); }
console.log(Object.entries(koht).map(([k, [a, b, c]]) => `${k} võitis ${(b / a * 100).toFixed(0)}% kaotas ${(c / a * 100).toFixed(0)}%`).join(', ')); console.log(JSON.stringify(arv)); console.log(`KORRAS: ${N} mängu lõpuni, iga käik reeglite järgi`);
