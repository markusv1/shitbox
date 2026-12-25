#!/usr/bin/env node
// node tools/l4/leia.js "Kopli 14" | "Viru Keskus" | 571262 | x,z [radius]   Finds houses in l4/andmed: id, tile, place, longest street edge, size.
const fs = require('fs'), path = require('path'), D = path.join(__dirname, '../../l4/andmed'), q = process.argv.slice(2).join(' ').trim();
if (!q) { console.log('leia.js "Kopli 14" | "Viru Keskus" | 571262 | x,z [radius in m]'); process.exit(1); }
const L = JSON.parse(fs.readFileSync(D + '/linn.json')), KIND = 'korter eramu ridaelamu pood toit kontor hotell kool lasteaed kirik tervis kultuur sport avalik jaam toostus ladu garaaz kuur tankla parkla tehno muu ehitus'.split(' ');
const STIIL = 'puit tallinnamaja vanalinn juugend funk stalin hrustsovka paneel9 paneel16 tellis eramu_vana eramu_nouk eramu_uus rida uuskorter klaas kontor_nouk kool_nouk avalik_vana kirik ostukeskus pood_vaike toostus ladu paekivi garaaz kuur tankla parkla tehno ehitus'.split(' ');
const norm = s => String(s).toLowerCase().replace(/\b(tänav|tn)\b/g, '').replace(/maantee/g, 'mnt').replace(/puiestee/g, 'pst').replace(/[^\p{L}\p{N}/]+/gu, ' ').trim(), n = norm(q), xz = q.match(/^(-?\d+(?:\.\d+)?)\s*[, ]\s*(-?\d+(?:\.\d+)?)(?:\s+(\d+))?$/), id = /^\d{5,}$/.test(q) ? +q : 0;
const inside = (p, x, z) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if (p[i][1] > z !== p[j][1] > z && x < (p[j][0] - p[i][0]) * (z - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; };
const segd = (x, z, a, b) => { const dx = b[0] - a[0], dz = b[1] - a[1], u = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz || 1))); return Math.hypot(a[0] + dx * u - x, a[1] + dz * u - z); };
const cache = {}, tile = (i, j) => cache[i + '_' + j] ??= fs.existsSync(`${D}/t/${i}_${j}.json`) ? JSON.parse(fs.readFileSync(`${D}/t/${i}_${j}.json`)) : null;
let hits = [];
for (const [i, j, k] of L.tiles) {
  if (!k || xz && (Math.abs(i * 256 + 128 - xz[1]) > 420 || Math.abs(j * 256 + 128 - xz[2]) > 420)) continue;
  for (const b of tile(i, j).b) {
    const pts = []; for (let m = 0; m < b[10].length; m += 2) pts.push([i * 256 + b[10][m] / 10, j * 256 + b[10][m + 1] / 10]);
    let r = -1;
    if (xz) { const [, x, z] = xz.map(Number); r = inside(pts, x, z) ? 0 : Math.min(...pts.map((p, m) => segd(x, z, p, pts[(m + 1) % pts.length]))); if (r > (+xz[3] || 25)) r = -1; }
    else if (id) r = b[0] === id ? 0 : -1;
    else { const a = norm(`${b[6] < 0 ? '' : L.tanavad[b[6]]} ${b[7] || ''}`), m = norm(b[8] || ''), v = String(b[12] || '').split(', ').map(norm); r = a === n || m === n || v.includes(n) || v.some(t => t.replace(/ (mnt|pst|tee)\b/, '') === n) ? 0 : a.replace(/ (mnt|pst|tee)\b/, '') === n ? 1 : m && m.includes(n) ? 2 : a.startsWith(n + ' ') ? 3 : a.startsWith(n) && /\d$/.test(n) && /^[a-z/]/.test(a.slice(n.length)) ? 3 : -1; }
    if (r >= 0) hits.push({ r, b, i, j, pts });
  }
}
hits.sort((a, b) => a.r - b.r || b.pts.length - a.pts.length); if (!xz && !id && hits.some(h => h.r < 3)) hits = hits.filter(h => h.r < 3);
if (!hits.length) { console.log('ei leidnud / nothing found'); process.exit(2); }
for (const { b, i, j, pts, r } of hits.slice(0, 40)) {
  let A = 0, cx = 0, cz = 0; pts.forEach((p, m) => { const w = pts[(m + 1) % pts.length], c = p[0] * w[1] - w[0] * p[1]; A += c / 2; cx += (p[0] + w[0]) * c; cz += (p[1] + w[1]) * c; }); cx /= 6 * A; cz /= 6 * A;
  // the street edge: the longest one that looks at a road within 30 m, otherwise the longest
  const R = []; for (const [di, dj] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) for (const [c, w, l, s, p] of tile(i + di, j + dj)?.r || []) if (c < 4 && !l) for (let m = 0; m + 3 < p.length; m += 2) R.push([s === b[6] && s >= 0 ? 0 : c < 3 ? 8 : 16, [(i + di) * 256 + p[m] / 10, (j + dj) * 256 + p[m + 1] / 10], [(i + di) * 256 + p[m + 2] / 10, (j + dj) * 256 + p[m + 3] / 10]]);
  let best = [-1e9], long = [0];
  pts.forEach((p, m) => { const w = pts[(m + 1) % pts.length], l = Math.hypot(w[0] - p[0], w[1] - p[1]); if (l < 1) return; const nx = (w[1] - p[1]) / l, nz = -(w[0] - p[0]) / l, x = (p[0] + w[0]) / 2 + nx * 6, z = (p[1] + w[1]) / 2 + nz * 6; let d = 60; for (const [e, a, c] of R) d = Math.min(d, e + segd(x, z, a, c)); const v = Math.min(l, 30) - d * 1.2, o = [v, l, (Math.atan2(nx, nz) * 180 / Math.PI + 360) % 360]; if (v > best[0]) best = o; if (l > long[0]) long = [l, o[2]]; });
  const doors = []; for (let m = 0; m < b[9].length; m += 3) doors.push(`${(i * 256 + b[9][m] / 10).toFixed(1)},${(j * 256 + b[9][m + 1] / 10).toFixed(1)} a=${b[9][m + 2]}`);
  console.log(`id ${b[0]}  tile ${i}_${j}  x ${cx.toFixed(1)}  z ${cz.toFixed(1)}  a ${best[2].toFixed(0)} deg (${(best[2] * Math.PI / 180).toFixed(3)} rad), street edge ${best[1].toFixed(1)} m, longest edge ${long[0].toFixed(1)} m a ${long[1].toFixed(0)}\n   ${b[6] < 0 ? '-' : L.tanavad[b[6]]} ${b[7] || ''}${b[12] ? ' // ' + b[12] : ''}${b[8] ? ' "' + b[8] + '"' : ''} | ${L.asumid[b[11]][0]}, ${L.linnaosad[L.asumid[b[11]][1]]} | ${KIND[b[1]]} / ${STIIL[b[2]]} | ${b[3]} floors, ${b[4] / 10} m, year ${b[5] || '?'}, ${A.toFixed(0)} m2${xz ? ', ' + r.toFixed(1) + ' m away' : ''}\n   doors: ${doors.slice(0, 8).join(' ; ')}${doors.length > 8 ? ' ... ' + doors.length : ''}`);
  if (id || hits.length === 1) console.log('   outline [x,z]: ' + pts.map(p => p.map(v => v.toFixed(1)).join(',')).join(' '));
}
if (hits.length > 40) console.log('... ' + hits.length + ' in all');
