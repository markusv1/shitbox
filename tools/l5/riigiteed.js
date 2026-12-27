// The arrow's streets for the whole country, <folder>/tanavad.json in the form of tools/l4/tanavad.js: tools/l5/lukk.sh node tools/l5/riigiteed.js <data folder> [work folder]
// The game's own lanes are read a square of 24 km at a time (kept in the work folder, so a broken run goes on where it stopped). Unnamed tracks and dead end yard roads far from houses and places are left out, what they cut off is joined again, and the ferries are added.
const fs = require('fs'), path = require('path'), zlib = require('zlib'), { ROOT, ava } = require('../l4/pilt.js');
const andmed = path.resolve(process.argv[2]), too = path.resolve(process.argv[3] || andmed + '.too'), R = 96, MAJU = 10, RAADIUS = 500;
const PRAAM = [[[-70531, 95183], [-77375, 95262]], [[-75085, 58105], [-97000, 62480]]]; // as l5/osad/praam.js sets the car ashore
const loe = f => JSON.parse(fs.readFileSync(f)), H = Math.hypot;
const tln = loe(path.join(ROOT, 'l4/andmed/linn.json')).tiles, tlnK = new Set(tln.map(t => t.join('_')));

async function ruudud() {
  const on = new Map(tln.map(([i, j]) => [i + '_' + j, [i, j]]));
  for (const [bi, bj, m] of loe(path.join(andmed, 'indeks.json')).plokid) { const q = Buffer.from(m, 'base64'); for (let n = 0; n < 256; n++) if (q[n >> 3] >> (n & 7) & 1) { const i = bi * 16 + n % 16, j = bj * 16 + (n >> 4); on.set(i + '_' + j, [i, j]); } }
  const piirk = new Map(); for (const [i, j] of on.values()) { const k = Math.floor(i / R) + '_' + Math.floor(j / R); (piirk.get(k) || piirk.set(k, []).get(k)).push([i, j]); }
  fs.mkdirSync(too, { recursive: true });
  const url = 'eesti.html?andmed=/__andmed/#test', muuda = f => f.startsWith('__andmed/') && fs.existsSync(path.join(andmed, f.slice(9))) ? fs.readFileSync(path.join(andmed, f.slice(9))) : null;
  let A = null, n = 0;
  for (const [k, tuum] of piirk) {
    const f = path.join(too, k + '.json'); if (fs.existsSync(f)) continue;
    const [pi, pj] = k.split('_').map(Number), aar = [];
    for (let i = pi * R - 2; i < (pi + 1) * R + 2; i++) for (let j = pj * R - 2; j < (pj + 1) * R + 2; j++) if ((i < pi * R || j < pj * R || i >= (pi + 1) * R || j >= (pj + 1) * R) && on.has(i + '_' + j)) aar.push([i, j]);
    if (!A) A = await ava({ start: false, args: ['--js-flags=--max-old-space-size=4096'], url, muuda }); else { await A.p.reload(); await A.p.waitForFunction(() => window.game && !document.getElementById('load'), null, { timeout: 120000 }); }
    A.p.setDefaultTimeout(900000);
    const v = await A.p.evaluate(async ({ tuum, aar }) => {
      const G = game.G, W = G.W, L = G.varu.liiklus, Q = [], majad = [], oma = new Set(tuum.map(t => t.join('_'))), koik = tuum.concat(aar);
      const ruut = (i, j, n = 0) => W.ruut(i, j).catch(e => { if (n > 20) throw e; return new Promise(ok => setTimeout(ok, 500)).then(() => ruut(i, j, n + 1)); });
      for (let k = 0; k < koik.length; k += 60) for (const [i, j, d] of await Promise.all(koik.slice(k, k + 60).map(async ([i, j]) => [i, j, await ruut(i, j)]))) {
        L.tanavad = W.linn.tanavad; const m = oma.has(i + '_' + j) && d.b.filter(b => b[1] < 15).length; if (m) majad.push([i, j, m]); // homes and public houses, not sheds
        const t = W.loe(i, j, { ...d, b: [] }); t.osad.sillad = W.OSAD.sillad.tile(t); W.lahedal.clear(); t.b = []; t.o = []; Q.push(L.loeTeed(t)); W.OSAD.sillad.tileOff(t); t.mask = t.ring = t.sein = t.tekk = t.kork = t.a = t.o = t.r = t.trees = t.liinid = t.mets = t.g = t.vork = t.rad = t.uksed = t.tekid = t.osad = null;
      }
      for (let k = 0; k < 2; k++) for (const q of Q) for (const _ of L.suuna(q));
      const nurgad = [], N = new Map(), e = [], nurk = m => { let i = N.get(m); if (i === undefined) { N.set(m, i = nurgad.length); nurgad.push([Math.round(m.x * 10), Math.round(m.z * 10), Math.round(m.y * 10)]); } return i; };
      for (const q of Q) if (oma.has(q.t.i + '_' + q.t.j)) for (const s of q.e) if (s.jalg != 2) { const a = nurk(s.A), b = nurk(s.B); if (a != b) e.push([a, b, Math.round(s.L * (s.c > 1 ? 1.7 : 1) * (s.jalg ? 8 : 1)), s.yks, s.c, s.nimi >= 0 ? 1 : 0]); }
      return { n: nurgad, e, majad };
    }, { tuum, aar });
    const vead = await A.vead(); if (vead.length) throw Error(vead.join('\n'));
    fs.writeFileSync(f, JSON.stringify(v)); console.log(`square ${k} (${++n}): ${v.e.length} streets`);
  }
  await A?.sulge();
  return [...piirk.keys()].map(k => path.join(too, k + '.json'));
}

// one graph out of the squares: corners of two squares that lie within 1.2 m on a tile border are one
function uhenda(failid) {
  const X = [], Z = [], Y = [], E = [], piir = new Map(), majad = new Map(), serval = v => Math.abs(v - Math.round(v / 2560) * 2560) <= 12;
  for (const f of failid) {
    const v = loe(f), id = [], uued = []; for (const [i, j, n] of v.majad) majad.set(i + '_' + j, n);
    v.n.forEach(([x, z, y], k) => {
      if (serval(x) || serval(z)) {
        const a = Math.floor(x / 20), b = Math.floor(z / 20);
        for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const n of piir.get((a + i) * 1e7 + b + j) || []) if (id[k] === undefined && H(X[n] - x, Z[n] - z) <= 12 && Math.abs(Y[n] - y) < 30) id[k] = n;
        if (id[k] !== undefined) return;
        uued.push([a * 1e7 + b, X.length]);
      }
      id[k] = X.length; X.push(x); Z.push(z); Y.push(y);
    });
    for (const [k, n] of uued) (piir.get(k) || piir.set(k, []).get(k)).push(n);
    for (const [a, b, ...q] of v.e) if (id[a] != id[b]) E.push([id[a], id[b], ...q]); // [a, b, metres, way, class, named]
  }
  return { X, Z, Y, E, majad };
}

// which streets stay
function karbi({ X, Z, E, majad }) {
  const N = X.length, kohad = []; for (const f of ['l5/nimekiri.json', 'tools/l5/kohad.json']) { const q = loe(path.join(ROOT, f)); for (const k of q.kohad || q) { const x = k.x ?? k.koht?.[0], z = k.z ?? k.koht?.[2]; if (Number.isFinite(x) && Number.isFinite(z)) kohad.push([x, z]); } }
  const tihe = new Set(); for (const k of majad.keys()) { const [i, j] = k.split('_').map(Number); let s = 0; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) s += majad.get((i + a) + '_' + (j + b)) || 0; if (s >= MAJU) tihe.add(k); }
  for (const [x, z] of kohad) for (let i = Math.floor((x - RAADIUS) / 256); i <= Math.floor((x + RAADIUS) / 256); i++) for (let j = Math.floor((z - RAADIUS) / 256); j <= Math.floor((z + RAADIUS) / 256); j++) tihe.add(i + '_' + j);
  const kaitstud = n => { const k = Math.floor(X[n] / 2560) + '_' + Math.floor(Z[n] / 2560); return tlnK.has(k) || tihe.has(k); }, vaba = e => e[4] == 2 && !kaitstud(e[0]) && !kaitstud(e[1]);
  const adj = Array.from({ length: N }, () => []); E.forEach((e, i) => { adj[e[0]].push(i); adj[e[1]].push(i); });
  const ara = new Uint8Array(E.length), deg = new Int32Array(N), teine = (i, n) => E[i][0] == n ? E[i][1] : E[i][0];
  E.forEach((e, i) => { if (vaba(e) && !e[5]) ara[i] = 1; else { deg[e[0]]++; deg[e[1]]++; } });
  const q = []; for (let n = 0; n < N; n++) if (deg[n] == 1) q.push(n);
  while (q.length) { const n = q.pop(); if (deg[n] != 1) continue; const i = adj[n].find(i => !ara[i]); if (i === undefined || !vaba(E[i])) continue; ara[i] = 1; const m = teine(i, n); deg[n]--; deg[m]--; if (deg[m] == 1) q.push(m); }
  const osad = () => { const p = new Int32Array(N).map((_, i) => i), f = i => { while (p[i] != i) i = p[i] = p[p[i]]; return i; }; E.forEach((e, i) => { if (!ara[i]) p[f(e[0])] = f(e[1]); }); return f; };
  // every kept piece that hung on the main network hangs on it again, by the shortest way through what was taken out
  const f = osad(), suur = new Map(); for (let n = 0; n < N; n++) if (deg[n]) suur.set(f(n), (suur.get(f(n)) || 0) + 1); const pea = [...suur].sort((a, b) => b[1] - a[1])[0][0];
  const vaja = new Set(); E.forEach((e, i) => { if (!ara[i] && f(e[0]) != pea && (e[4] < 2 || e[5] || kaitstud(e[0]))) vaja.add(f(e[0])); });
  const D = new Float64Array(N).fill(Infinity), eel = new Int32Array(N).fill(-1), h = [], pane = (d, n) => { let i = h.push(null) - 1; while (i) { const p = i - 1 >> 1; if (h[p][0] <= d) break; h[i] = h[p]; i = p; } h[i] = [d, n]; }, vota = () => { const r = h[0], l = h.pop(); if (h.length) { let i = 0; for (;;) { let c = 2 * i + 1; if (c >= h.length) break; if (c + 1 < h.length && h[c + 1][0] < h[c][0]) c++; if (l[0] <= h[c][0]) break; h[i] = h[c]; i = c; } h[i] = l; } return r; };
  for (let n = 0; n < N; n++) if (deg[n] && f(n) == pea) { D[n] = 0; pane(0, n); }
  const leitud = new Set();
  while (h.length && leitud.size < vaja.size) { const [d, n] = vota(); if (d > D[n]) continue; const k = f(n); if (vaja.has(k) && !leitud.has(k)) { leitud.add(k); for (let m = n; eel[m] >= 0; m = teine(eel[m], m)) ara[eel[m]] = 0; } for (const i of adj[n]) { const m = teine(i, n), w = d + (ara[i] ? E[i][2] : E[i][2] * .01); if (w < D[m]) { D[m] = w; eel[m] = i; pane(w, m); } } }
  // small pieces that hang together with no street are of no use
  const g = osad(), mitu = new Map(), pohi = new Set(); E.forEach((e, i) => { if (ara[i]) return; const k = g(e[0]); mitu.set(k, (mitu.get(k) || 0) + 1); if (e[4] < 2) pohi.add(k); });
  return E.filter((e, i) => !ara[i] && (pohi.has(g(e[0])) || mitu.get(g(e[0])) >= 40));
}

function kirjuta({ X, Z, Y }, jaanud) {
  const id = new Map(), n = [], uus = k => { let i = id.get(k); if (i === undefined) { id.set(k, i = n.length); n.push(k); } return i; };
  const e = jaanud.map(q => [uus(q[0]), uus(q[1]), q[2], q[3]]);
  const lahim = ([x, z]) => { let b = 0, d = Infinity; n.forEach((k, i) => { const D = H(X[k] - x * 10, Z[k] - z * 10); if (D < d) { d = D; b = i; } }); if (d > 2000) throw Error('no street at the quay ' + x + ' ' + z); return b; };
  for (const [a, b] of PRAAM) e.push([lahim(a), lahim(b), Math.round(H(a[0] - b[0], a[1] - b[1])), 0]);
  const p = n.map((_, i) => i), f = i => p[i] == i ? i : p[i] = f(p[i]), L = new Map(); for (const [a, b, , y] of e) if (y) p[f(a)] = f(b); for (const [a, , m, y] of e) if (y) L.set(f(a), (L.get(f(a)) || 0) + m); for (const q of e) if (q[3] && L.get(f(q[0])) < 200) q[3] = 0; // as tools/l4/tanavad.js: a short one way bit is a wrong guess
  const S = new Map(), y = []; n.forEach((k, i) => { const s = X[k] + ',' + Z[k], a = S.get(s); a ? a.push(i) : S.set(s, [i]); }); for (const a of S.values()) if (a.length > 1) for (const i of a) y.push(i, Y[n[i]]);
  const t = JSON.stringify({ n: n.flatMap((k, i) => i ? [X[k] - X[n[i - 1]], Z[k] - Z[n[i - 1]]] : [X[k], Z[k]]), e: e.flatMap(([a, b, m, w], i) => [i ? a - e[i - 1][0] : a, b - a, m, w]), y }) + '\n';
  fs.writeFileSync(path.join(andmed, 'tanavad.json'), t); console.log(`${n.length} corners, ${e.length} streets, ${t.length} bytes, ${zlib.gzipSync(t).length} packed`);
}

(async () => { const G = uhenda(await ruudud()); kirjuta(G, karbi(G)); })().catch(e => { console.error(e.message); process.exit(1); });
