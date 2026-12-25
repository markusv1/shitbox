// How far level 5's map is from known points (tools/l5/tapsus.json: coordinates from OpenStreetMap and Wikidata).
// node tools/l5/tapsus.js            tables per region and the worst cases; reads l5/koik/ (ANDMED=folder/ for another)
// node tools/l5/tapsus.js --koik     every point too
const path = require('path'), fs = require('fs');
process.env.ANDMED ||= 'l5/koik/';
const { KIND, STIIL } = require('./leia.js'), TASE = global.window.TASE;
const P = JSON.parse(fs.readFileSync(path.join(__dirname, 'tapsus.json')));

// WGS84 -> L-EST97 (EPSG:3301) -> game metres: x = east - 542000, z = 6588000 - north
const lest = (() => {
  const a = 6378137, f = 1 / 298.257222101, e = Math.sqrt(2 * f - f * f), r = d => d * Math.PI / 180;
  const m = p => Math.cos(p) / Math.sqrt(1 - (e * Math.sin(p)) ** 2), t = p => Math.tan(Math.PI / 4 - p / 2) / ((1 - e * Math.sin(p)) / (1 + e * Math.sin(p))) ** (e / 2);
  const p1 = r(59 + 1 / 3), p2 = r(58), p0 = r(57.51755393055556), n = Math.log(m(p1) / m(p2)) / Math.log(t(p1) / t(p2)), F = m(p1) / (n * t(p1) ** n), r0 = a * F * t(p0) ** n;
  return (lat, lon) => { const R = a * F * t(r(lat)) ** n, th = n * r(lon - 24); return [500000 + R * Math.sin(th) - 542000, 6588000 - (6375000 + r0 - R * Math.cos(th))]; };
})();

const cache = new Map();
async function ruut(i, j) {
  const k = i + '_' + j; if (cache.has(k)) return cache.get(k);
  let d = null; try { d = await TASE.ruut(i, j); } catch (e) { if (!e.ei) throw e; }
  if (d) {
    const X = i * 256, Z = j * 256, pts = p => { const o = []; for (let q = 0; q < p.length; q += 2) o.push([p[q] / 10 + X, p[q + 1] / 10 + Z]); return o; };
    d = { X, Z, h: d.h.map(v => v / 10), b: d.b.map(b => ({ id: b[0], k: KIND[b[1]], s: STIIL[b[2]], pts: pts(b[10]) })), r: d.r.map(q => ({ c: q[0], lvl: q[2], pts: pts(q[4]) })),
      a: d.a.map(q => ({ t: q[0], rings: [q[1], ...(q[2] || [])].map(pts) })), o: d.o.map(q => ({ t: q[0], x: q[1] / 10 + X, z: q[2] / 10 + Z })) };
  }
  cache.set(k, d); return d;
}
async function ymber(x, z, r) {
  const o = []; for (let i = Math.floor((x - r) / 256); i <= Math.floor((x + r) / 256); i++) for (let j = Math.floor((z - r) / 256); j <= Math.floor((z + r) / 256); j++) { const d = await ruut(i, j); if (d) o.push(d); }
  return o;
}
const seg = (x, z, a, b) => { const dx = b[0] - a[0], dz = b[1] - a[1], u = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz || 1))); return [Math.hypot(x - a[0] - dx * u, z - a[1] - dz * u), u]; };
const sees = (x, z, p) => { let s = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if (p[i][1] > z != p[j][1] > z && x < (p[j][0] - p[i][0]) * (z - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) s = !s; return s; };
const kaugus = (x, z, p, ring = true) => { let d = 1e9; for (let i = 0; i + (ring ? 0 : 1) < p.length; i++) d = Math.min(d, seg(x, z, p[i], p[(i + 1) % p.length])[0]); return d; };
const hoonele = (x, z, b) => sees(x, z, b.pts) ? 0 : kaugus(x, z, b.pts);
const kese = b => [b.pts.reduce((s, p) => s + p[0], 0) / b.pts.length, b.pts.reduce((s, p) => s + p[1], 0) / b.pts.length];
const pind = p => Math.abs(p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0)) / 2;

function maja(T, x, z, sobib, R) { // nearest house that fits -> { d: to the outline, c: to the centre, b }
  let best = null; for (const t of T) for (const b of t.b) if (sobib(b)) { const d = hoonele(x, z, b); if (d <= R && (!best || d < best.d)) best = { d, b, c: Math.hypot(kese(b)[0] - x, kese(b)[1] - z) }; }
  return best;
}
function tee(T, x, z, sobib) { let best = null; for (const t of T) for (const r of t.r) if (sobib(r)) { const d = kaugus(x, z, r.pts, false); if (!best || d < best.d) best = { d, r }; } return best; }
function ristmik(T, x, z) { // nearest place where three or more arms of roads meet
  const R = T.flatMap(t => t.r).filter(r => r.c <= 2 && r.pts.some(p => Math.hypot(p[0] - x, p[1] - z) < 700)), otsad = R.flatMap((r, n) => [[r.pts[0], n], [r.pts[r.pts.length - 1], n]]).sort((a, b) => Math.hypot(a[0][0] - x, a[0][1] - z) - Math.hypot(b[0][0] - x, b[0][1] - z));
  for (const [q] of otsad) {
    let harud = 0; for (const r of R) { let lahi = 1e9, i = 0, u = 0; for (let k = 0; k + 1 < r.pts.length; k++) { const [d, v] = seg(q[0], q[1], r.pts[k], r.pts[k + 1]); if (d < lahi) lahi = d, i = k, u = v; } if (lahi < 2) harud += Math.hypot(r.pts[0][0] - q[0], r.pts[0][1] - q[1]) < 2 || Math.hypot(r.pts.at(-1)[0] - q[0], r.pts.at(-1)[1] - q[1]) < 2 ? 1 : 2; }
    if (harud >= 3) return Math.hypot(q[0] - x, q[1] - z);
  }
  return null;
}
function kallas(T, x, z, tyyp) { // nearest edge of water; the edges the tiles were cut along are not shores
  let d = 1e9; const piiril = (a, b, k, o) => Math.abs(a[k] - o) < .6 && Math.abs(b[k] - o) < .6;
  for (const t of T) for (const a of t.a) if (a.t == tyyp) for (const p of a.rings) for (let i = 0; i < p.length; i++) { const u = p[i], v = p[(i + 1) % p.length]; if (piiril(u, v, 0, t.X) || piiril(u, v, 0, t.X + 256) || piiril(u, v, 1, t.Z) || piiril(u, v, 1, t.Z + 256)) continue; d = Math.min(d, seg(x, z, u, v)[0]); }
  return d < 1e9 ? d : null;
}
async function korgus(x, z) { // the ground as linn.js draws it
  const t = await ruut(Math.floor(x / 256), Math.floor(z / 256)); if (!t) return null;
  const X = Math.min(255.99, x - t.X) / 16, Z = Math.min(255.99, z - t.Z) / 16, i = Math.floor(X), j = Math.floor(Z), a = X - i, b = Z - j, h = t.h, k = j * 17 + i;
  return a + b < 1 ? h[k] + a * (h[k + 1] - h[k]) + b * (h[k + 17] - h[k]) : h[k + 18] + (1 - a) * (h[k + 17] - h[k + 18]) + (1 - b) * (h[k + 1] - h[k + 18]);
}

async function moot(p) {
  const [x, z] = lest(p.lat, p.lon), T = await ymber(x, z, p.kind == 'järvekallas' || p.kind == 'mererand' ? 800 : 600), out = { ...p, x: Math.round(x), z: Math.round(z), d: null, note: '' };
  if (!T.length) return { ...out, note: 'no tiles here' };
  if (p.kind == 'kirik' || p.kind == 'tuletorn' || p.kind == 'mõis') {
    const sobib = { kirik: b => b.k == 'kirik' || b.s == 'maakirik' || b.s == 'kirik', tuletorn: b => b.s == 'tuletorn', 'mõis': b => b.s == 'mois' }[p.kind];
    let m = maja(T, x, z, sobib, p.kind == 'tuletorn' ? 250 : 400), muu = maja(T, x, z, () => true, 250);
    if (m && muu && muu.d < 3 && m.d > 60) out.note = `a ${muu.b.s} house stands here; `;
    const torn = p.kind == 'tuletorn' ? T.flatMap(t => t.o).filter(o => o.t == 15).map(o => Math.hypot(o.x - x, o.z - z)).sort((a, b) => a - b)[0] : undefined; // a lighthouse with no house of its own
    if (torn < (m?.d ?? 250)) Object.assign(out, { d: torn, c: torn, note: 'lighthouse thing' });
    else if (m) Object.assign(out, { d: m.d, c: m.c, note: out.note });
    else {
      const mast = p.kind == 'tuletorn' ? T.flatMap(t => t.o).filter(o => o.t == 6 || o.t == 7).map(o => Math.hypot(o.x - x, o.z - z)).sort((a, b) => a - b)[0] : undefined;
      if (mast < 60) Object.assign(out, { d: mast, c: mast, note: 'only as a mast/chimney thing, not as a lighthouse', liik: 'thing' });
      else if (muu) Object.assign(out, { d: muu.d, c: muu.c, note: `no ${p.kind} style; nearest house is ${muu.b.s}/${muu.b.k} ${Math.round(pind(muu.b.pts))} m2`, liik: 'other' });
      else out.note = 'no house within 250 m';
    }
  } else if (p.kind == 'sild') {
    const m = tee(T, x, z, r => r.c <= 2); if (m) Object.assign(out, { d: m.d, note: m.r.lvl > 0 ? 'bridge level' : 'road level' });
  } else if (p.kind == 'ristmik') { out.d = ristmik(T, x, z); const m = tee(T, x, z, r => r.c <= 2); out.note = m ? `road ${m.d.toFixed(0)} m` : 'no road'; }
  else if (p.kind == 'järvekallas') out.d = kallas(T, x, z, 1);
  else if (p.kind == 'mererand') out.d = kallas(T, x, z, 0);
  else {
    let top = null; for (let dx = -200; dx <= 200; dx += 4) for (let dz = -200; dz <= 200; dz += 4) if (dx * dx + dz * dz <= 40000) { const h = await korgus(x + dx, z + dz); if (h !== null && (!top || h > top[0])) top = [h, Math.hypot(dx, dz)]; }
    const h = await korgus(x, z); if (top) Object.assign(out, { d: top[0] - p.ele, at: h === null ? null : h - p.ele, top: top[0], ots: top[1], note: `map ${top[0].toFixed(1)} m (${Math.round(top[1])} m away), published ${p.ele}` });
  }
  return out;
}

const kv = (a, q) => { if (!a.length) return null; const s = [...a].sort((x, y) => x - y), i = (s.length - 1) * q, k = Math.floor(i); return s[k] + ((s[k + 1] ?? s[k]) - s[k]) * (i - k); };
const fm = v => v === null || v === undefined ? '-' : v.toFixed(Math.abs(v) < 10 ? 1 : 0);
(async () => {
  await TASE.linn(); const R = []; for (const p of P) { R.push(await moot(p)); if (cache.size > 4000) cache.clear(); }
  const rida = (nimi, q) => { const d = q.filter(r => r.d !== null).map(r => Math.abs(r.d)), c = q.filter(r => r.c !== undefined).map(r => r.c); console.log(`| ${nimi} | ${q.length} | ${fm(kv(d, .5))} | ${fm(kv(d, .95))} | ${fm(kv(d, 1))} | ${c.length ? fm(kv(c, .5)) : ''} | ${q.length - d.length} |`); };
  const pea = n => console.log(`\n| ${n} | points | median m | 95 % m | worst m | median to centre m | not found |\n| --- | --- | --- | --- | --- | --- | --- |`);
  const liigid = [...new Set(R.map(r => r.kind))];
  for (const reg of ['põhi', 'lääs', 'lõuna', 'ida', null]) {
    const q = R.filter(r => !reg || r.r == reg); pea(reg || 'all of Estonia');
    for (const k of liigid) if (k != 'mägi') { const s = q.filter(r => r.kind == k); if (s.length) rida(k, s); }
    rida('all positions', q.filter(r => r.kind != 'mägi'));
    const h = q.filter(r => r.kind == 'mägi' && r.d !== null), v = h.map(r => r.d);
    console.log(`heights (highest ground within 200 m minus published): ${h.length} hills, median ${fm(kv(v, .5))} m, median of |diff| ${fm(kv(v.map(Math.abs), .5))} m, 95 % of |diff| ${fm(kv(v.map(Math.abs), .95))} m`);
  }
  const stat = {}; for (const r of R) if (r.liik) stat[r.kind + ' ' + r.liik] = (stat[r.kind + ' ' + r.liik] || 0) + 1;
  console.log('\nmatched something of another kind:', JSON.stringify(stat));
  console.log('\nworst cases');
  const rada = r => `${r.r} | ${r.kind} | ${r.name} | ${r.lat},${r.lon} | x,z ${r.x},${r.z} | ${fm(r.d)} m | ${r.note}`;
  for (const k of liigid) { console.log('-- ' + k); for (const r of R.filter(r => r.kind == k).sort((a, b) => (b.d === null ? 1e9 : Math.abs(b.d)) - (a.d === null ? 1e9 : Math.abs(a.d))).slice(0, k == 'mägi' ? 14 : 6)) console.log(rada(r)); }
  if (process.argv.includes('--koik')) { console.log('\nall points'); for (const r of R) console.log(rada(r)); }
})();
