// Rewrites the streets of <dir>/kaart.json from the tiles themselves, so that they hang together and the arrow can follow them: node tools/l5/teedekaart.js <dir>
// Every main and side road, every named yard road at least 4 m wide that is no dead end, and the railway, no short piece left out; a ring of Tallinn's own tiles too, where the two maps meet. For a corridor, too big for the whole country.
const fs = require('fs'), path = require('path'), T = require('./teed');
const ROOT = path.join(__dirname, '..', '..'), dir = path.relative(ROOT, path.resolve(process.argv[2])) + '/';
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
      const ouetee = k == 2 && s >= 0 && w >= 40, c = ouetee ? 1 : k;
      if (c > 1 && c != 6) continue;
      const q = []; for (let k = 0; k < p.length; k += 2) q.push([Math.round(i * 256 + p[k] / 10), Math.round(j * 256 + p[k + 1] / 10)]);
      if (q.length < 2) continue;
      toored.push([c, s < 0 ? '' : linn.tanavad[s], q, ouetee]);
    }
  }
  const nurgad = new Map(), voti = (x, z) => x * 1e7 + z, loe = (q, n) => { for (const [x, z] of q) nurgad.set(voti(x, z), (nurgad.get(voti(x, z)) || 0) + n); }, vaba = ([x, z]) => [-1, 0, 1].reduce((s, a) => s + [-1, 0, 1].reduce((s, b) => s + (nurgad.get(voti(x + a, z + b)) || 0), 0), 0) < 2;
  let jaanud = toored; for (const [, , q] of toored) loe(q, 1);
  for (let n = -1; n != jaanud.length;) { n = jaanud.length; jaanud = jaanud.filter(([, , q, ouetee]) => { const ara = ouetee && (vaba(q[0]) || vaba(q[q.length - 1])); if (ara) loe(q, -1); return !ara; }); }
  const teed = jaanud.map(([c, nimi, q]) => { if (nimi && !nimed.has(nimi)) nimed.set(nimi, nimed.size); return [c, nimi ? nimed.get(nimi) : -1, lihtsusta(q, 4).flat()]; });
  kaart.tanavad = [...nimed.keys()]; kaart.teed = teed;
  fs.writeFileSync(path.join(ROOT, dir, 'kaart.json'), JSON.stringify(kaart));
  console.log(read.length, 'tiles,', teed.length, 'pieces,', fs.statSync(path.join(ROOT, dir, 'kaart.json')).size, 'bytes');
})();
