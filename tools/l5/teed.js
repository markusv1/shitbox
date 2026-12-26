// The road graph of level 5, read from the map tiles through the loader of the game (l5/allikas.js): graph(dir) and marsruut(G, [x,z], [x,z]). Used by tools/l5/sõida.js.
const fs = require('fs'), path = require('path'), vm = require('vm'), zlib = require('zlib'), ROOT = path.join(__dirname, '..', '..');

function laadija(andmed) {
  const loe = u => fs.promises.readFile(path.join(ROOT, u));
  const ctx = vm.createContext({
    location: { search: '?andmed=' + andmed }, URLSearchParams, matchMedia: () => ({ matches: false }), setTimeout, console, TextDecoder, Blob, Response, DecompressionStream, atob, Uint8Array, Map, Set, Math, Array, Object, Promise, Error, JSON,
    fetch: async u => { try { const b = await loe(u); return { ok: true, status: 200, arrayBuffer: async () => b.buffer.slice(b.byteOffset, b.byteOffset + b.length), json: async () => JSON.parse(b) }; } catch { return { ok: false, status: 404 }; } },
    World: { toob: async u => JSON.parse(await loe(u)) }
  });
  ctx.window = ctx; vm.runInContext(fs.readFileSync(path.join(ROOT, 'l5/allikas.js'), 'utf8'), ctx); return ctx.TASE;
}

// nodes at every point of a road (whole metres), edges [to, length, class, level, width]
async function graaf(andmed = 'l5/koik/', vahemalu) {
  if (vahemalu && fs.existsSync(vahemalu)) return pakiLahti(vahemalu);
  const TS = laadija(andmed); await TS.linn();
  const idx = JSON.parse(fs.readFileSync(path.join(ROOT, andmed, 'indeks.json'))), tln = JSON.parse(fs.readFileSync(path.join(ROOT, 'l4/andmed/linn.json'))).tiles;
  const T = tln.slice(), oma = new Set(tln.map(t => t.join('_')));
  for (const [bi, bj, m] of idx.plokid) { const q = Buffer.from(m, 'base64'); for (let n = 0; n < 256; n++) if (q[n >> 3] >> (n & 7) & 1) { const i = bi * 16 + n % 16, j = bj * 16 + (n >> 4); if (!oma.has(i + '_' + j)) T.push([i, j]); } }
  const S = []; // x0 z0 x1 z1 class level width
  for (const [i, j] of T) { let d; try { d = await TS.ruut(i, j, 0); } catch (e) { console.error('ruut', i, j, e.message); continue; }
    for (const [c, w, lvl, , p] of d.r) { if (c > 3) continue; for (let k = 2; k < p.length; k += 2) S.push(Math.round(i * 256 + p[k - 2] / 10), Math.round(j * 256 + p[k - 1] / 10), Math.round(i * 256 + p[k] / 10), Math.round(j * 256 + p[k + 1] / 10), c, lvl, w / 10); } }
  if (vahemalu) fs.writeFileSync(vahemalu, zlib.gzipSync(Buffer.from(Float64Array.from(S).buffer), { level: 1 }));
  return ehita(S);
}
const pakiLahti = f => { const b = zlib.gunzipSync(fs.readFileSync(f)); return ehita(new Float64Array(b.buffer, b.byteOffset, b.length / 8)); };
const voti = (x, z) => (x + 2e6) * 4194304 + z + 2e6;
function ehita(S) {
  const id = new Map(), X = [], Z = [], A = [], sol = (x, z) => { const k = voti(x, z); let n = id.get(k); if (n === undefined) { id.set(k, n = X.length); X.push(x); Z.push(z); A.push([]); } return n; };
  for (let s = 0; s < S.length; s += 7) { const a = sol(S[s], S[s + 1]), b = sol(S[s + 2], S[s + 3]), c = S[s + 4]; if (a == b || c > 2) continue; const l = Math.hypot(X[a] - X[b], Z[a] - Z[b]); A[a].push([b, l, c, S[s + 5], S[s + 6]]); A[b].push([a, l, c, S[s + 5], S[s + 6]]); }
  return { X, Z, A, id };
}
function lahim(G, x, z, c = 1, ok) { let best = -1, d = 1e18; for (let n = 0; n < G.X.length; n++) { const q = (G.X[n] - x) ** 2 + (G.Z[n] - z) ** 2; if (q < d && G.A[n].some(e => e[2] <= c) && (!ok || ok[n])) { d = q; best = n; } } return best; }
// the pieces that hang together: kamp[n] = number, suurus[number] = nodes
function osad(G) { const kamp = new Int32Array(G.X.length).fill(-1), suurus = []; for (let s = 0; s < G.X.length; s++) if (kamp[s] < 0 && G.A[s].length) { const k = suurus.length, q = [s]; kamp[s] = k; for (let h = 0; h < q.length; h++) for (const [m] of G.A[q[h]]) if (kamp[m] < 0) { kamp[m] = k; q.push(m); } suurus.push(q.length); } return { kamp, suurus }; }
const KAAL = [1, 1.6, 3];
function marsruut(G, a, b) {
  const s = lahim(G, ...a), t = lahim(G, ...b), D = new Float64Array(G.X.length).fill(Infinity), E = new Int32Array(G.X.length).fill(-1), H = [], hv = n => Math.hypot(G.X[n] - G.X[t], G.Z[n] - G.Z[t]);
  const pane = (f, n) => { let i = H.length; H.push(null); while (i) { const p = i - 1 >> 1; if (H[p][0] <= f) break; H[i] = H[p]; i = p; } H[i] = [f, n]; }, vota = () => { const r = H[0], l = H.pop(); if (H.length) { let i = 0; for (;;) { let c = 2 * i + 1; if (c >= H.length) break; if (c + 1 < H.length && H[c + 1][0] < H[c][0]) c++; if (l[0] <= H[c][0]) break; H[i] = H[c]; i = c; } H[i] = l; } return r; };
  D[s] = 0; pane(hv(s), s);
  while (H.length) { const [f, n] = vota(); if (n == t) break; if (f - hv(n) > D[n] + 1e-6) continue; for (const [m, l, c] of G.A[n]) { const d = D[n] + l * KAAL[c]; if (d < D[m]) { D[m] = d; E[m] = n; pane(d + hv(m), m); } } }
  if (D[t] == Infinity) return null;
  const p = []; for (let n = t; n >= 0; n = E[n]) { const e = E[n] >= 0 && G.A[n].find(q => q[0] == E[n]); p.push([G.X[n], G.Z[n], e ? e[2] : 0, e ? e[3] : 0, e ? e[4] : 4]); } return p.reverse(); // [x, z, class, level, width] of the edge that arrives
}
const pikkus = p => p.reduce((s, q, i) => i ? s + Math.hypot(q[0] - p[i - 1][0], q[1] - p[i - 1][1]) : 0, 0);
module.exports = { graaf, marsruut, lahim, osad, pikkus, laadija };
