// Makes l5/viidad.json, what l5/osad/sildid.js puts by the roads: where main roads enter a settlement, and at junctions of main roads the way to the towns with the distance by road.
//   TOORED=/raw node tools/l5/viidad.js [--andmed=l5/koik/] [--graaf=cache.bin.gz]     (the settlement borders are those lae.py downloads into TOORED)
const fs = require('fs'), path = require('path'), T = require('./teed'), ROOT = path.join(__dirname, '..', '..');
const A = Object.fromEntries(process.argv.slice(2).map(a => a.replace(/^--/, '').split('='))), andmed = A.andmed || 'l5/koik/', TOORED = process.env.TOORED;
const LINNAD = 'Tartu Narva Pärnu Viljandi Rakvere Võru Haapsalu Kuressaare Kärdla Rapla Paide Türi Valga Põlva Jõgeva Jõhvi Sillamäe Tapa Keila Paldiski Põltsamaa Otepää Elva Märjamaa Mustvee Räpina Tõrva Kohila Lihula Kunda Loksa Antsla Kehra Aravete'.split(' ');

(async () => {
  const G = await T.graaf(andmed, A.graaf), kaart = JSON.parse(fs.readFileSync(path.join(ROOT, andmed, 'kaart.json'))), N = G.X.length;
  const sihid = [['Tallinn', 0, 0], ...LINNAD.map(n => { const q = kaart.asumid.filter(a => a[0] == n).sort((a, b) => b[3] - a[3])[0]; return q && [n, q[1], q[2]]; }).filter(Boolean), ['Virtsu sadam', -70537, 95130], ['Rohuküla sadam', -75085, 58105], ['Kuivastu', -77255, 95273], ['Heltermaa', -97000, 62480]];
  // ----- junctions of main roads: nodes where three or more main road edges meet, melted together within 70 m
  const O = new Map(), ristid = [];
  for (let n = 0; n < N; n++) if (G.A[n].filter(e => e[2] == 0).length >= 3) { const x = G.X[n], z = G.Z[n]; if (Math.abs(x) < 9000 && Math.abs(z) < 11000) continue; /* the city has its own */ const k = Math.floor(x / 140) + '_' + Math.floor(z / 140); let on = false; for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const r of O.get((Math.floor(x / 140) + i) + '_' + (Math.floor(z / 140) + j)) || []) if (Math.hypot(r.x - x, r.z - z) < 120) on = true; if (!on) { const r = { x, z, n, k: [] }; (O.get(k) || O.set(k, []).get(k)).push(r); ristid.push(r); } }
  console.log('ristmikke', ristid.length, 'sihte', sihid.length);
  // ----- from every town the shortest ways (Dijkstra over the main roads and streets); at every junction, which way they leave it
  const D = new Float64Array(N), E = new Int32Array(N);
  for (let s = 0; s < sihid.length; s++) {
    const t = T.lahim(G, sihid[s][1], sihid[s][2], 1); D.fill(Infinity); E.fill(-1); D[t] = 0; const H = [[0, t]];
    const pane = (d, n) => { let i = H.length; H.push(null); while (i) { const p = i - 1 >> 1; if (H[p][0] <= d) break; H[i] = H[p]; i = p; } H[i] = [d, n]; }, vota = () => { const r = H[0], l = H.pop(); if (H.length) { let i = 0; for (;;) { let c = 2 * i + 1; if (c >= H.length) break; if (c + 1 < H.length && H[c + 1][0] < H[c][0]) c++; if (l[0] <= H[c][0]) break; H[i] = H[c]; i = c; } H[i] = l; } return r; };
    while (H.length) { const [d, n] = vota(); if (d > D[n]) continue; for (const [m, l, c] of G.A[n]) { if (c > 1) continue; const q = d + l * (c ? 1.25 : 1); if (q < D[m]) { D[m] = q; E[m] = n; pane(q, m); } } }
    for (const r of ristid) {
      if (D[r.n] == Infinity) continue; let n = r.n; while (E[n] >= 0 && Math.hypot(G.X[n] - r.x, G.Z[n] - r.z) < 90) n = E[n]; if (Math.hypot(G.X[n] - r.x, G.Z[n] - r.z) < 90) continue; /* he is there */
      let pikk = 0; for (let m = r.n; E[m] >= 0; m = E[m]) pikk += Math.hypot(G.X[m] - G.X[E[m]], G.Z[m] - G.Z[E[m]]);
      r.k.push([s, pikk / 1000, Math.atan2(G.X[n] - r.x, G.Z[n] - r.z), n]);
    }
    process.stdout.write('.');
  }
  const wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), J = [];
  for (const r of ristid) {
    const harud = []; for (const q of r.k.sort((a, b) => a[1] - b[1])) { let h = harud.find(h => Math.abs(wrap(h.a - q[2])) < .6); if (!h) harud.push(h = { a: q[2], n: q[3], s: [] }); if (q[1] > .4) h.s.push(q); }
    const l = harud.filter(h => h.s.length); if (l.length < 3) continue;
    // the two nearest and, when it is another one, the biggest further on (Tallinn, Tartu, Narva, Pärnu)
    J.push([Math.round(r.x), Math.round(r.z), l.map(h => { const v = h.s.slice(0, 2), suur = h.s.find(q => q[0] < 4 && !v.includes(q)); if (suur) v.push(suur); return [Math.round(G.X[h.n]), Math.round(G.Z[h.n]), v.map(q => [q[0], Math.max(1, Math.round(q[1]))])]; })]);
  }
  // ----- where a main road crosses the border of a settlement
  const M = [];
  if (TOORED) {
    const F = fs.readdirSync(TOORED + '/asustus').flatMap(f => JSON.parse(fs.readFileSync(`${TOORED}/asustus/${f}`))).concat(fs.readdirSync(TOORED + '/linnad').flatMap(f => JSON.parse(fs.readFileSync(`${TOORED}/linnad/${f}`)).filter(q => q.properties.tyyp == 'linn').map(q => ({ geometry: q.geometry, properties: { ...q.properties, asustusyksus: q.properties.nimi } }))));
    const alad = F.map(f => ({ nimi: f.properties.asustusyksus.replace(/ (küla|alevik|alev|linnaosa|linn)$/, ''), r: (f.geometry.type == 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates).flatMap(p => p.map(r => r.map(([e, n]) => [e - 542000, 6588000 - n]))) }));
    const S = 2000, vork = new Map(); alad.forEach(a => { let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (const r of a.r) for (const [x, z] of r) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); } for (let i = Math.floor(x0 / S); i <= x1 / S; i++) for (let j = Math.floor(z0 / S); j <= z1 / S; j++) { const k = i + '_' + j; (vork.get(k) || vork.set(k, []).get(k)).push(a); } });
    const sees = (a, x, z) => { let s = false; for (const r of a.r) for (let i = 0, j = r.length - 1; i < r.length; j = i++) if (r[i][1] > z != r[j][1] > z && x < (r[j][0] - r[i][0]) * (z - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) s = !s; return s; };
    const kus = (x, z) => (vork.get(Math.floor(x / S) + '_' + Math.floor(z / S)) || []).find(a => sees(a, x, z))?.nimi;
    const nimi = new Array(N); const N_ = n => nimi[n] === undefined ? (nimi[n] = kus(G.X[n], G.Z[n]) || null) : nimi[n];
    const pandud = new Map(), kordub = (n, x, z) => { const l = pandud.get(n) || pandud.set(n, []).get(n); if (l.some(q => Math.hypot(q[0] - x, q[1] - z) < 700)) return true; l.push([x, z]); return false; };
    const edasi = (n, p, d) => { while (d > 0) { let best = null, bd = 1.2; const h = Math.atan2(G.X[n] - G.X[p], G.Z[n] - G.Z[p]); for (const [m, l, c] of G.A[n]) { if (c || m == p) continue; const q = Math.abs(wrap(Math.atan2(G.X[m] - G.X[n], G.Z[m] - G.Z[n]) - h)); if (q < bd) { bd = q; best = [m, l]; } } if (!best) return null; p = n; n = best[0]; d -= best[1]; } return n; };
    for (let n = 0; n < N; n++) for (const [m, l, c] of G.A[n]) { if (c || l < 1) continue; const a = N_(n), b = N_(m); if (!b || a == b || b == 'Tallinn') continue; if (Math.abs(G.X[m]) < 9000 && Math.abs(G.Z[m]) < 11000) continue;
      const k = edasi(m, n, 200); if (k === null || N_(k) != b) continue; /* only grazes the border */ const bk = edasi(n, m, 120); if (bk !== null && N_(bk) == b) continue; if (kordub(b, G.X[m], G.Z[m])) continue;
      M.push([G.X[m], G.Z[m], +Math.atan2(G.X[m] - G.X[n], G.Z[m] - G.Z[n]).toFixed(2), b]); }
  } else console.log('\nTOORED missing: no village signs');
  fs.writeFileSync(path.join(ROOT, 'l5/viidad.json'), JSON.stringify({ sihid: sihid.map(q => q[0]), ristid: J, sildid: M }));
  console.log('\nristmikke', J.length, 'asulasilte', M.length, Math.round(fs.statSync(path.join(ROOT, 'l5/viidad.json')).size / 1024), 'KB');
})();
