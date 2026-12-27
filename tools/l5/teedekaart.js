// Rewrites the streets of <dir>/kaart.json from the tiles themselves, so that they hang together and the arrow can follow them: node tools/l5/teedekaart.js <dir>
// Every main and side road, every named yard road at least 4 m wide that is no dead end, and the railway, no short piece left out; a ring of Tallinn's own tiles too, where the two maps meet. For a corridor.
// With --riik for the whole country: no yard roads, pieces of one street joined into long ones, the ferries as class 9.
const fs = require('fs'), path = require('path'), T = require('./teed');
const ROOT = path.join(__dirname, '..', '..'), dir = path.relative(ROOT, path.resolve(process.argv[2])) + '/', RIIK = process.argv.includes('--riik');
const PRAAM = [[[-70531, 95183], [-77375, 95262]], [[-75085, 58105], [-97000, 62480]]];
const ketid = l => { // pieces of one class and name that meet end to end, and nobody else does, become one
  const otsad = new Map(), k = ([x, z]) => x * 1e7 + z; for (const t of l) for (const q of [t[2][0], t[2][t[2].length - 1]]) { const a = otsad.get(k(q)); a ? a.push(t) : otsad.set(k(q), [t]); }
  const tehtud = new Set(), valja = [];
  for (const t of l) { if (tehtud.has(t)) continue; tehtud.add(t); let q = t[2].slice();
    for (const taha of [0, 1]) { for (;;) { const a = otsad.get(k(q[q.length - 1])); if (a.length != 2) break; const u = a.find(u => !tehtud.has(u) && u[0] == t[0] && u[1] == t[1]); if (!u) break; tehtud.add(u); const p = k(u[2][0]) == k(q[q.length - 1]) ? u[2] : u[2].slice().reverse(); for (let i = 1; i < p.length; i++) q.push(p[i]); } q.reverse(); }
    valja.push([t[0], t[1], q]); }
  return valja;
};
const lihtsusta = (p, tol) => { // Douglas-Peucker over [x, z] pairs
  if (p.length < 3) return p;
  const [ax, az] = p[0], [bx, bz] = p[p.length - 1], dx = bx - ax, dz = bz - az, L = Math.hypot(dx, dz); let m = 0, k = 0;
  for (let i = 1; i < p.length - 1; i++) { const d = L ? Math.abs((p[i][0] - ax) * dz - (p[i][1] - az) * dx) / L : Math.hypot(p[i][0] - ax, p[i][1] - az); if (d > m) { m = d; k = i; } }
  return m > tol ? lihtsusta(p.slice(0, k + 1), tol).slice(0, -1).concat(lihtsusta(p.slice(k), tol)) : [p[0], p[p.length - 1]];
};
(async () => {
  const TS = T.laadija(dir), linn = await TS.linn(), idx = JSON.parse(fs.readFileSync(path.join(ROOT, dir, 'indeks.json'))), kaart = JSON.parse(fs.readFileSync(path.join(ROOT, dir, 'kaart.json')));
  const tln = new Set(JSON.parse(fs.readFileSync(path.join(ROOT, 'l4/andmed/linn.json'))).tiles.map(t => t.join('_'))), maal = new Map();
  for (const [bi, bj, m] of idx.plokid) { const q = Buffer.from(m, 'base64'); for (let n = 0; n < 256; n++) if (q[n >> 3] >> (n & 7) & 1) { const i = bi * 16 + n % 16, j = bj * 16 + (n >> 4); if (!tln.has(i + '_' + j)) maal.set(i + '_' + j, [i, j]); } }
  const read = [...maal.values()];
  for (const k of tln) { const [i, j] = k.split('_').map(Number); if ([-2, -1, 0, 1, 2].some(a => [-2, -1, 0, 1, 2].some(b => maal.has((i + a) + '_' + (j + b))))) read.push([i, j]); }
  const nimed = new Map(), toored = [];
  for (const [i, j] of read) {
    let d; try { d = await TS.ruut(i, j, 0); } catch (e) { if (!e.ei) throw e; continue; }
    for (const [k, w, , s, p] of d.r) {
      const ouetee = !RIIK && k == 2 && s >= 0 && w >= 40, c = ouetee ? 1 : k;
      if (c > 1 && c != 6) continue;
      const q = []; for (let k = 0; k < p.length; k += 2) q.push([Math.round(i * 256 + p[k] / 10), Math.round(j * 256 + p[k + 1] / 10)]);
      if (q.length < 2) continue;
      toored.push([c, s < 0 ? '' : linn.tanavad[s], q, ouetee]);
    }
  }
  const nurgad = new Map(), voti = (x, z) => x * 1e7 + z, loe = (q, n) => { for (const [x, z] of q) nurgad.set(voti(x, z), (nurgad.get(voti(x, z)) || 0) + n); }, vaba = ([x, z]) => [-1, 0, 1].reduce((s, a) => s + [-1, 0, 1].reduce((s, b) => s + (nurgad.get(voti(x + a, z + b)) || 0), 0), 0) < 2;
  let jaanud = toored; for (const [, , q] of toored) loe(q, 1);
  for (let n = -1; n != jaanud.length;) { n = jaanud.length; jaanud = jaanud.filter(([, , q, ouetee]) => { const ara = ouetee && (vaba(q[0]) || vaba(q[q.length - 1])); if (ara) loe(q, -1); return !ara; }); }
  const teed = (RIIK ? ketid(jaanud) : jaanud).map(([c, nimi, q]) => { if (nimi && !nimed.has(nimi)) nimed.set(nimi, nimed.size); return [c, nimi ? nimed.get(nimi) : -1, lihtsusta(q, RIIK ? 8 : 4).flat()]; });
  if (RIIK) for (const q of PRAAM) teed.push([9, -1, q.flat()]);
  kaart.tanavad = [...nimed.keys()]; kaart.teed = teed;
  fs.writeFileSync(path.join(ROOT, dir, 'kaart.json'), JSON.stringify(kaart));
  console.log(read.length, 'tiles,', teed.length, 'pieces,', fs.statSync(path.join(ROOT, dir, 'kaart.json')).size, 'bytes');
})();
