// Rail Baltic: the new railway from Ülemiste to the Latvian border on its real line (l5/andmed/railbaltic.json, made by tools/l5/andmed/railbaltic.py): bank, viaducts, two tracks, masts, a fast train. The stations stand in l5/kohad/rb_jaamad.js.
// At a station one buys a ticket and really rides: seen from outside, from the window seat or from the cab; "Kiiresti kohale" skips the way. A ticket to Riga can be bought, but there is no Latvia yet.
// window.RB = { valmis (promise), kus(s, side) -> { x, y, z, a (direction of travel, facing rule) }, L, jaamad: [[id, name, s]] }; G.varu.rb = { soit, ava(id) }
{
  const D = 25, T5 = window.TASE, RB = window.RB = { L: 0, jaamad: [], n: 0, X: null, Y: null, Z: null }, ruudud = new Map(), tk = (i, j) => i * 4096 + j;
  RB.kus = (s, o = 0) => { const q = Math.max(0, Math.min(RB.n - 1.001, s / D)), i = q | 0, u = q - i, { X, Y, Z } = RB, dx = X[i + 1] - X[i], dz = Z[i + 1] - Z[i], l = Math.hypot(dx, dz); /* the direction turns evenly between the points */ const e = Math.min(RB.n - 2, Math.max(0, u < .5 ? i - 1 : i + 1)), k = Math.abs(u - .5), a0 = Math.atan2(dx, dz), a1 = Math.atan2(X[e + 1] - X[e], Z[e + 1] - Z[e]), a = a0 + Math.atan2(Math.sin(a1 - a0), Math.cos(a1 - a0)) * k; return { x: X[i] + dx * u - dz / l * o, y: Y[i] + (Y[i + 1] - Y[i]) * u, z: Z[i] + dz * u + dx / l * o, a, k: Math.atan2(Y[i + 1] - Y[i], l) }; };
  RB.lahim = (x, z) => { let b = 0, bd = 1e18; for (let i = 0; i < RB.n; i++) { const d = (RB.X[i] - x) ** 2 + (RB.Z[i] - z) ** 2; if (d < bd) { bd = d; b = i; } } return [b * D, Math.sqrt(bd)]; };
  RB.valmis = !T5 ? Promise.resolve(false) : fetch('l5/andmed/railbaltic.json').then(r => { if (!r.ok) throw Error(r.status); return r.json(); }).then(d => {
    const n = RB.n = d.rada.length / 3; RB.X = new Float64Array(n); RB.Y = new Float64Array(n); RB.Z = new Float64Array(n); let x = 0, z = 0, y = 0; for (let i = 0; i < n; i++) { RB.X[i] = (x += d.rada[i * 3]) / 10; RB.Z[i] = (z += d.rada[i * 3 + 1]) / 10; RB.Y[i] = (y += d.rada[i * 3 + 2]) / 10; } RB.L = (n - 1) * D; RB.jaamad = d.jaamad;
    for (let i = 0; i < n - 1; i++) { const k = tk(Math.floor((RB.X[i] + RB.X[i + 1]) / 512), Math.floor((RB.Z[i] + RB.Z[i + 1]) / 512)); (ruudud.get(k) || ruudud.set(k, []).get(k)).push(i); } return true;
  }).catch(e => { console.warn('railbaltic', e); return false; });
  if (T5) {
    const ooda = Promise.race([RB.valmis, new Promise(ok => setTimeout(ok, 12000))]), ruut = T5.ruut, kaart = T5.kaart;
    // the woods and houses in the way go: a bare strip over everything else of the tile
    T5.ruut = async (i, j, ...q) => {
      const d = await ruut(i, j, ...q); await ooda; if (!RB.n) return d; const l = new Set(); for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) for (const k of ruudud.get(tk(i + a, j + b)) || []) l.add(k); if (!l.size) return d;
      const x0 = i * 256, z0 = j * 256, S = [...l].map(k => [RB.X[k] - x0, RB.Z[k] - z0, RB.X[k + 1] - x0, RB.Z[k + 1] - z0, Math.min(RB.Y[k], RB.Y[k + 1])]).filter(([a, b, c, e]) => Math.max(a, c) > -30 && Math.min(a, c) < 286 && Math.max(b, e) > -30 && Math.min(b, e) < 286); if (!S.length) return d;
      const lahedal = (x, z, r) => S.some(([a, b, c, e]) => { const dx = c - a, dz = e - b, u = Math.max(0, Math.min(1, ((x - a) * dx + (z - b) * dz) / (dx * dx + dz * dz))); return Math.hypot(x - a - dx * u, z - b - dz * u) < r; });
      const ribad = S.map(([a, b, c, e]) => { const l = Math.hypot(c - a, e - b), nx = (e - b) / l * 11, nz = -(c - a) / l * 11, ux = (c - a) / l * 2, uz = (e - b) / l * 2; return [3, [a + nx - ux, b + nz - uz, c + nx + ux, e + nz + uz, c - nx + ux, e - nz + uz, a - nx - ux, b - nz - uz].map(v => Math.round(v * 10))]; });
      // where the shown ground is higher than the line (the banks of rivers are raised while loading) it is cut down beside it
      const h = d.h.slice(); for (let v = 0; v < 289; v++) { const x = v % 17 * 16, z = (v / 17 | 0) * 16; for (const [a, b, c, e, y] of S) { const dx = c - a, dz = e - b, u = Math.max(0, Math.min(1, ((x - a) * dx + (z - b) * dz) / (dx * dx + dz * dz))); if (Math.hypot(x - a - dx * u, z - b - dz * u) < 25) h[v] = Math.min(h[v], Math.round(y * 10 - 6)); } }
      const puud = []; for (let k = 0; k < (d.t || []).length; k += 2) if (!lahedal(d.t[k] / 10, d.t[k + 1] / 10, 12)) puud.push(d.t[k], d.t[k + 1]);
      return { ...d, h, a: [...d.a, ...ribad], t: puud, b: d.b.filter(b => { const p = b[10]; for (let k = 0; k < p.length; k += 2) { const n = (k + 2) % p.length; if (lahedal(p[k] / 10, p[k + 1] / 10, 9) || lahedal((p[k] + p[n]) / 20, (p[k + 1] + p[n + 1]) / 20, 9)) return false; } return true; }) };
    };
    T5.kaart = async () => { const [d] = await Promise.all([kaart(), ooda]); if (!RB.n) return d; const p = []; for (let i = 0; i < RB.n; i += 8) p.push(Math.round(RB.X[i]), Math.round(RB.Z[i])); return { ...d, teed: [...d.teed, [6, -1, p]] }; };
  }
  // is this place within 13 m of the line (no tree grows there, l4/osad/loodus.js)
  RB.ligi = (x, z) => { const l = ruudud.size && ruudud.get(tk(Math.floor(x / 256), Math.floor(z / 256))); if (!l) return false; for (const k of l) { const a = RB.X[k], b = RB.Z[k], dx = RB.X[k + 1] - a, dz = RB.Z[k + 1] - b, u = Math.max(-.6, Math.min(1.6, ((x - a) * dx + (z - b) * dz) / (dx * dx + dz * dz))); if (Math.hypot(x - a - dx * u, z - b - dz * u) < 13) return true; } return false; };
  RB.segid = t => ruudud.get(tk(t.i, t.j));
}
Osa(G => {
  const { T, W, P, V, clamp, wrap, pick, scene } = G, PI = Math.PI, RB = window.RB, C1 = new T.Color(), D = 25, KP = 2.3, H = Math.hypot; // KP: half the distance between the tracks
  // merged quads with a colour a corner
  class Vorm {
    constructor() { this.p = []; this.c = []; }
    q(a, b, c, d, col) { C1.set(col); for (const v of [a, b, c, a, c, d]) { this.p.push(v[0], v[1], v[2]); this.c.push(C1.r, C1.g, C1.b); } }
    k(x0, y0, z0, x1, y1, z1, col, f = p => p) { const P = [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]].map(f); for (const [a, b, c, d] of [[4, 7, 6, 5], [0, 4, 5, 1], [1, 5, 6, 2], [2, 6, 7, 3], [3, 7, 4, 0], [0, 1, 2, 3]]) this.q(P[a], P[b], P[c], P[d], col); }
    geo() { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(this.p, 3)); g.setAttribute('color', new T.Float32BufferAttribute(this.c, 3)); g.computeVertexNormals(); return g; }
  }
  const mat = W.vmat({ vertexColors: true });

  // ---------- the line in a tile: a bank where it is low, a viaduct where it is high
  function tile(t) {
    const l = RB.n && RB.segid(t); if (!l) return; const F = new Vorm(), kork = (x, z) => t.kork(clamp(x, 0, 256), clamp(z, 0, 256));
    for (const i of l) {
      const A = RB.kus(i * D + .01), B = RB.kus(i * D + D - .01), ax = A.x - t.x, az = A.z - t.z, bx = B.x - t.x, bz = B.z - t.z, na = [Math.cos(A.a), -Math.sin(A.a)], nb = [Math.cos(B.a), -Math.sin(B.a)]; // the side n: left of the way
      const f = ([x, y, z]) => { const u = z / D; return [ax + (bx - ax) * u + (na[0] + (nb[0] - na[0]) * u) * x, A.y + (B.y - A.y) * u + y, az + (bz - az) * u + (na[1] + (nb[1] - na[1]) * u) * x]; }, k = (x0, y0, z0, x1, y1, z1, c) => F.k(x0, y0, z0, x1, y1, z1, c, f), q = (a, b, c, d, col) => F.q(f(a), f(b), f(c), f(d), col);
      const g = Math.min(kork(ax, az), kork(bx, bz), kork((ax + bx) / 2, (az + bz) / 2)), vahe = (A.y + B.y) / 2 - g, sild = vahe > 3.4; let teel = false; for (let z = 0; z <= D; z += 2.5) for (const x of [-5, 0, 5]) { const p = f([x, 0, z]); if (W.mask(p[0] + t.x, p[2] + t.z) >= 20) teel = true; }
      if (sild) { k(-5, -1.3, 0, 5, -.22, D, 0xaaa69c); for (const s of [-1, 1]) k(s * 5 - .15, -.4, 0, s * 5 + .15, .75, D, 0xbcb8ae); const p = f([0, 0, 0]); if (!(W.mask(p[0] + t.x, p[2] + t.z) >= 20)) k(-2.6, g - A.y - 1.5, -.7, 2.6, -1.2, .7, 0x9a968c); }
      else { const y = -Math.max(1.4, vahe + 1), w = 4.7 + (-y - .2) * 1.3; q([-4.7, -.2, D], [4.7, -.2, D], [4.7, -.2, 0], [-4.7, -.2, 0], 0x8a857c); q([4.7, -.2, D], [w, y, D], [w, y, 0], [4.7, -.2, 0], 0x7c8a50); q([-w, y, D], [-4.7, -.2, D], [-4.7, -.2, 0], [-w, y, 0], 0x7c8a50); }
      for (const s of [-KP, KP]) { for (let z = .6; z < D; z += 1.25) q([s - 1.25, -.13, z + .3], [s + 1.25, -.13, z + .3], [s + 1.25, -.13, z], [s - 1.25, -.13, z], 0xb9b5aa); for (const r of [-.76, .76]) k(s + r - .05, -.15, 0, s + r + .05, .03, D, 0x6e5a4c); k(s - .02, 5.3, 0, s + .02, 5.34, D, 0x2a2a2c); }
      const jaamas = RB.jaamad.some(j => Math.abs(j[2] - i * D) < 78); if (i % 2 == 0) for (const s of [-1, 1]) { if (s < 0 && jaamas) continue; /* the platform is there */ k(s * 4.5 - .12, -.3, -.12, s * 4.5 + .12, 7.2, .12, 0x8d9296); k(Math.min(s * 4.5, s * KP), 6.1, -.05, Math.max(s * 4.5, s * KP), 6.22, .05, 0x8d9296); k(s * KP - .03, 5.3, -.04, s * KP + .03, 6.2, .04, 0x44474a); }
      const a = f([0, -.2, 0]), b = f([0, -.2, D]); t.tekk(a[0], a[2], b[0], b[2], sild ? 9.6 : 9.2, a[1], b[1]);
      if (!teel && !sild && vahe > 1) for (const s of [-1, 1]) { const u = f([s * 4.7, 0, 0]), v = f([s * 4.7, 0, D]); t.sein(u[0], u[2], v[0], v[2], Math.max(.5, vahe - .3)); }
    }
    const m = new T.Mesh(F.geo(), mat); m.userData.kaugelt = 1; t.g.add(m);
  }

  // ---------- the train: five cars, the first and the last with a long nose. +z is ahead
  const LV = 24, N = 5, VARV = { kere: 0xf2f2ee, triip: 0xf2a020, aken: 0x15181d, katus: 0xc9ccd0, alus: 0x1f3a78 };
  const LOIGE = [[1.42, .35, 0], [1.48, 1.15, 0], [1.48, 1.35, 0], [1.46, 1.85, 0], [1.38, 2.85, 0], [1.05, 3.6, 0], [0, 3.85, 0]], RIBAD = ['alus', 'triip', 'kere', 'aken', 'kere', 'katus'];
  function vagun(nina) {
    const F = new Vorm(), z0 = -LV / 2 + .3, z1 = LV / 2 - .3, S = nina ? [[z0, 1, 1], [z1 - 9, 1, 1], [z1 - 6.5, .97, .97], [z1 - 4, .87, .84], [z1 - 2, .68, .6], [z1 - .6, .42, .38], [z1, .16, .25]] : [[z0, 1, 1], [z1, 1, 1]], ring = ([z, w, h]) => LOIGE.map(([x, y]) => [x * w, .35 + (y - .35) * h, z]);
    for (let i = 1; i < S.length; i++) { const A = ring(S[i - 1]), B = ring(S[i]); for (let k = 0; k < 6; k++) { let c = VARV[RIBAD[k]]; if (nina && i > 1) c = k == 4 || k == 5 ? i == 3 || i == 4 ? VARV.aken : VARV.kere : k == 3 && i > 2 ? VARV.kere : c; F.q(A[k + 1], B[k + 1], B[k], A[k], c); F.q([-A[k][0], A[k][1], A[k][2]], [-B[k][0], B[k][1], B[k][2]], [-B[k + 1][0], B[k + 1][1], B[k + 1][2]], [-A[k + 1][0], A[k + 1][1], A[k + 1][2]], c); } }
    const ots = (r, d) => { for (let k = 0; k < 6; k++) { const a = r[k], b = r[k + 1], m = v => [-v[0], v[1], v[2]]; d > 0 ? F.q(m(a), a, b, m(b), 0x2a2c30) : F.q(a, m(a), m(b), b, 0x2a2c30); } }; ots(ring(S[0]), -1); ots(ring(S[S.length - 1]), 1);
    for (let z = z0 + 1.6; z < (nina ? z1 - 9 : z1 - 1); z += 2.1) for (const s of [-1, 1]) F.k(s * 1.44 - .05, 1.8, z - .12, s * 1.44 + .05, 2.88, z + .12, VARV.kere); for (const z of nina ? [z0 + 3] : [z0 + 3, z1 - 3]) for (const s of [-1, 1]) { F.k(s * 1.47 - .03, .7, z - .6, s * 1.47 + .03, 2.95, z + .6, 0x3a5a9a); F.k(s * 1.48 - .03, 1.85, z - .35, s * 1.48 + .03, 2.8, z + .35, 0x15181d); }
    for (const z of [z0 + 3.4, nina ? z1 - 7 : z1 - 3.4]) F.k(-1.2, .04, z - 1.5, 1.2, .55, z + 1.5, 0x1c1d20); if (nina) for (const s of [-1, 1]) F.k(s * .5 - .16, 1.02, z1 - 1.0, s * .5 + .16, 1.2, z1 - .52, 0xfff4d0); else F.k(-.5, 3.8, -1.2, .5, 4.05, 1.2, 0x8a8d92);
    return F.geo();
  }
  function salong() { // inside of a car: open windows, rows of seats, two by two
    const F = new Vorm(), z0 = -LV / 2 + .4, z1 = LV / 2 - .4, U = .95; F.k(-1.4, U - .1, z0, 1.4, U, z1, 0x3f4650); F.k(-1.35, 3.25, z0, 1.35, 3.35, z1, 0xe9e7df); for (const x of [-.45, .45]) F.k(x - .06, 3.22, z0, x + .06, 3.25, z1, 0xfffbe8);
    for (const s of [-1, 1]) { F.k(s * 1.4 - .05, U, z0, s * 1.4 + .05, 1.75, z1, 0xd8d6cc); F.k(s * 1.38 - .05, 2.9, z0, s * 1.38 + .05, 3.3, z1, 0xe9e7df); F.k(s * 1.15 - .25, 2.98, z0, s * 1.15 + .25, 3.02, z1, 0x9aa0a6); for (let z = z0 + 1.05; z <= z1; z += 2.1) F.k(s * 1.4 - .05, 1.75, z - .12, s * 1.4 + .05, 2.9, z + .12, 0xd8d6cc); }
    for (const z of [z0, z1]) { F.k(-1.4, U, z - .05, -.45, 3.3, z + .05, 0xc4c8cc); F.k(.45, U, z - .05, 1.4, 3.3, z + .05, 0xc4c8cc); F.k(-.45, 2.9, z - .05, .45, 3.3, z + .05, 0x1f3a78); }
    for (let n = 0; n < 11; n++) { const z = z0 + 1.4 + n * 2.05; for (const x of [-1.05, -.55, .55, 1.05]) { const c = (n & 1) ? 0x2c4f8e : 0x27477f; F.k(x - .23, U + .34, z - .24, x + .23, U + .46, z + .24, c); F.k(x - .23, U + .4, z - .32, x + .23, U + 1.2, z - .22, c); F.k(x - .13, U + 1.2, z - .32, x + .13, U + 1.42, z - .23, VARV.triip); F.k(x - .05, U, z - .05, x + .05, U + .34, z + .05, 0x55585c); } }
    return F.geo();
  }
  // the restaurant car and the toilet: other insides for the same car. A counter on the left with the man behind it, tables on the right
  function resto() {
    const F = new Vorm(), z0 = -LV / 2 + .4, z1 = LV / 2 - .4, U = .95, puit = 0x8a5a34, hele = 0xe9dcc0; F.k(-1.4, U - .1, z0, 1.4, U, z1, 0x6b4630); for (let z = z0; z < z1; z += .9) F.k(-1.35, U, z, 1.35, U + .004, z + .45, 0x7a5238); F.k(-1.35, 3.25, z0, 1.35, 3.35, z1, 0xf4ead4); F.k(-.05, 3.21, z0, .05, 3.25, z1, 0xfff0c0);
    for (const s of [-1, 1]) { F.k(s * 1.4 - .05, U, z0, s * 1.4 + .05, 1.75, z1, puit); F.k(s * 1.38 - .05, 2.9, z0, s * 1.38 + .05, 3.3, z1, hele); for (let z = z0 + 1.05; z <= z1; z += 2.1) { F.k(s * 1.4 - .05, 1.75, z - .12, s * 1.4 + .05, 2.9, z + .12, puit); F.k(s * 1.33 - .03, 2.5, z - .3, s * 1.33 + .03, 2.9, z + .3, 0xc0392b); } } for (const z of [z0, z1]) { F.k(-1.4, U, z - .05, -.45, 3.3, z + .05, puit); F.k(.45, U, z - .05, 1.4, 3.3, z + .05, puit); F.k(-.45, U, z - .03, .45, 2.9, z + .03, 0x1f3a78); }
    F.k(-.52, U, -2.2, -.2, U + 1, 2.2, 0xc0392b); F.k(-.58, U + 1, -2.25, -.14, U + 1.06, 2.25, hele); F.k(-1.35, U + 1.05, -1.9, -1.17, U + 1.09, 1.9, puit); F.k(-.5, U + 1.06, -1.7, -.24, U + 1.36, -1.35, 0x26272a);
    for (let z = -8; z <= 8; z += 2.7) { F.k(.62, U + .74, z - .45, 1.34, U + .79, z + .45, 0xfffaf0); F.k(.95, U, z - .04, 1.03, U + .74, z + .04, 0x55585c); F.k(1.2, U + .79, z - .04, 1.26, U + 1, z + .04, 0xffd23f); for (const d of [-.85, .85]) { F.k(.7, U + .42, z + d - .2, 1.2, U + .48, z + d + .2, 0xc0392b); F.k(.91, U, z + d - .03, .99, U + .42, z + d + .03, 0x55585c); } } return F.geo();
  }
  function vetskabiin() {
    const F = new Vorm(), U = .95, S = 0xd9e2e4; F.k(-1.35, U - .1, -1.15, 1.35, U, 1.15, 0x6f7a80); F.k(-1.35, 3.1, -1.15, 1.35, 3.2, 1.15, 0xf2f2ee); for (const s of [-1, 1]) { F.k(s * 1.38 - .03, U, -1.15, s * 1.38 + .03, 3.1, 1.15, S); F.k(-1.35, U, s * 1.15 - .03, 1.35, 3.1, s * 1.15 + .03, 0xc9d4d8); } F.k(-.3, 3.06, -.3, .3, 3.1, .3, 0xfffbe8);
    F.k(.75, U, .45, 1.15, U + .4, 1.05, 0xf8f8f4); F.k(.7, U + .4, .35, 1.2, U + .45, 1.0, 0x3a4048); F.k(.7, U + .45, 1.0, 1.2, U + 1, 1.1, 0xf8f8f4); F.k(.95, U + 1.2, 1.09, 1.25, U + 1.5, 1.12, 0xe8c040); // the pot
    F.k(-1.35, U + .8, -.4, -.95, U + .92, .3, 0xf8f8f4); F.k(-1.34, U + 1.1, -.35, -1.32, U + 1.8, .25, 0x9fc4d4); F.k(-1.3, U + .92, -.08, -1.2, U + 1.05, -.02, 0xb0b6ba); F.k(.45, U + .7, 1.06, .6, U + .85, 1.12, 0xffffff); F.k(-.4, U, 1.09, .3, U + 2, 1.12, 0x3a5a9a); return F.geo();
  }
  let G1 = null; const silt = (() => { let m = null; return () => { if (m) return m; const c = document.createElement('canvas'); c.width = 512; c.height = 64; const t = new T.CanvasTexture(c), d = () => { const g = c.getContext('2d'); g.fillStyle = '#1f3a78'; g.fillRect(0, 0, 512, 64); g.fillStyle = '#ffd23f'; g.font = '46px "Lilita One","Arial Black",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('SITARONG 300', 256, 36, 490); t.needsUpdate = true; }; d(); document.fonts?.load('40px "Lilita One"').then(d).catch(() => { }); t.colorSpace = T.SRGBColorSpace; return m = W.vmat({ map: t }); }; })();
  function teeRong() {
    G1 ||= { nina: vagun(true), kere: vagun(false), sees: salong(), resto: resto(), vets: vetskabiin() }; for (const k in G1) G1[k].userData.yhine = 1; const g = new T.Group(), v = [];
    for (let i = 0; i < N; i++) { const m = new T.Mesh(i == 0 || i == N - 1 ? G1.nina : G1.kere, mat); m.rotation.order = 'YXZ'; g.add(m); v.push(m); if (i == 1 || i == N - 2) for (const s of [-1, 1]) { const q = new T.Mesh(new T.PlaneGeometry(7, .55), silt()); q.position.set(s * 1.52, 1.6, 0); q.position.y = 1.02; q.rotation.y = s * PI / 2; m.add(q); } }
    g.visible = false; scene.add(g); const r = { g, v, s: 0, d: 1, o: KP, on: false, vv: 0, lk: v.map(m => ({ p: m.position, face: 0, w: 1.6, l: LV / 2, get v() { return r.vv; }, pauk() { } })) }; return r;
  }
  // s: the middle of the train, d: which way it goes along the line, o: which track
  function sea(r) { r.v.forEach((m, i) => { const q = RB.kus(r.s + ((N - 1) / 2 - i) * LV * r.d, r.o), a = q.a + (r.d < 0 ? PI : 0) + (i == N - 1 ? PI : 0); m.position.set(q.x, q.y + .03, q.z); m.rotation.set(-q.k * (r.d < 0 ? -1 : 1) * (i == N - 1 ? -1 : 1), a, 0); r.lk[i].face = a; }); }
  function naita(r, on) { if (r.on == on) return; r.on = on; r.g.visible = on; for (const l of r.lk) on ? W.liikuv.add(l) : W.liikuv.delete(l); }
  let oma = null, vastu = null, saal = null, soit = null, vastuT = 20, silmT = 0, huike = 0;

  // ---------- tickets
  const JUTT = { algus: ['uksed sulguvad, päriselt', 'palun mitte suitsetada, Kerb', 'järgmine peatus on siis kui on'], tee: ['kakssada kilomeetrit ja mitte ühtegi auku', 'see maksis kuus miljardit, istu sirgelt', 'vaata, lehm. oli lehm', 'kas siin õlut müüakse', 'miks ta ei loksu, ma ei usalda seda', 'ma ootasin seda 2018. aastast', 'kus aken lahti käib', 'peldikus on keegi juba Kohilast saati', 'restokupees pidi Laudurit olema'], kohal: ['juba v', 'ma ei jõudnud õlut lahtigi teha', 'jalad värisevad', 'kiirem kui Sivik, ära talle ütle'], riia: ['Riiga ei saa, Lätit pole veel valmis tehtud', 'pilet on õige, riik on puudu', 'lätlased ehitavad, meie ootame', 'sõidab kohe kui rööpad on. umbes 2030'] };
  const Z = () => G.S.railbaltic ||= { soite: 0, riia: 0 }, hind = (a, b) => Math.max(2, Math.round(Math.abs(a[2] - b[2]) / 1000 * .11));
  const voib = () => RB.n && !soit && !P.car && !P.sc && !P.lend && !P.f && !G.siire && !G.cine && !W.ilm && !G.varu.vaikus;
  const siin = () => { for (const j of RB.jaamad) { const q = RB.kus(j[2]); if (H(q.x - P.p.x, q.z - P.p.z) < 66 && Math.abs(q.y - P.p.y) < 6) return j; } return null; };
  function piletid(j) {
    const i = RB.jaamad.indexOf(j), z = Z(), rida = b => ({ label: `${b[1]}, ${Math.round(Math.abs(b[2] - j[2]) / 1000)} km, ${hind(j, b)} €`, fn: () => alusta(j, b) });
    G.vali(`Rail Baltic, ${j[1]}`, [...RB.jaamad.filter((b, n) => n != i).map(rida), { label: z.riia ? 'Riia, pilet on olemas' : 'Riia, 35 €', fn: riia }]);
  }
  function riia() { const z = Z(); if (z.riia) return void G.say(P, pick(JUTT.riia), 3); if (!G.maksa(35)) return G.toast('Riia pilet maksab 35 €', 'bad'); z.riia = 1; G.fx('cash'); G.toast('PILET RIIGA', 'huge'); G.toast('kehtib kohe kui Läti valmis saab'); G.hiljem(1.6, () => G.say(P, JUTT.riia[0], 3)); G.add(60, 'ostsid pileti riiki mida pole'); G.save(); }

  // ---------- the ride
  const VM = 110, KIIR = 4.5, st = document.createElement('style'); st.textContent = '#rbsilt{position:fixed;left:50%;top:calc(8px + env(safe-area-inset-top));transform:translateX(-50%);z-index:3;background:#0b0d12d9;color:#ffd23f;font:18px "Lilita One","Arial Black",sans-serif;padding:7px 16px;border-radius:9px;text-align:center;white-space:nowrap;pointer-events:none}#rbsilt[hidden]{display:none}@media(orientation:portrait){#rbsilt{top:calc(118px + env(safe-area-inset-top))}}#rbsilt small{display:block;color:#f2efe6;font-size:14px}'; document.head.append(st); const kast = document.createElement('div'); kast.id = 'rbsilt'; kast.hidden = true; document.body.append(kast);
  const VAADE = ['Vaata aknast', 'Mine juhi juurde', 'Vaata väljast'];
  function alusta(a, b) {
    if (!voib()) return; const h = hind(a, b), maksis = G.eur >= h && G.maksa(h), d = Math.sign(b[2] - a[2]); G.toast(maksis ? `-${h} € pilet, ${b[1]}` : 'jänest, hoia pead madalal', maksis ? '' : 'bad'); if (maksis) G.fx('cash');
    oma ||= teeRong(); oma.s = a[2]; oma.d = d; oma.o = KP; oma.vv = 0; naita(oma, true); sea(oma); for (const l of oma.lk) W.liikuv.delete(l);
    const sc = P.sc = { x: P.p.x, y: P.p.y, z: P.p.z, face: 0, pose: G.sit, out: [P.p.x, P.p.y, P.p.z, P.face], vaade }; soit = { S: G.S, sc, a, b, d, h, v: 0, t: 0, vaade: 0, f: null, kaas: [], juttT: 9, jutt: 0, kaugus: Math.abs(b[2] - a[2]) };
    let n = 0; for (const g of G.crew) { if (g.own || g.job || g.peidus) continue; const k = n++; g.st = ''; g.f = null; const own = (dt, t) => kaasas(g, k, dt, t); g.own = own; soit.kaas.push([g, own]); }
    G.cv.yaw = null; G.fx('horn'); istu(0); G.cv.yaw = sc.face + 2.45; G.cv.pitch = .24; G.hiljem(1.5, () => soit && G.say(P, pick(JUTT.algus), 2.6));
  }
  // a seat of the second car: x across, z along, in metres of the car
  const iste = [1.05, -.05], koht = (x, y, z) => { const m = oma.v[1]; return V(x, y, z).applyEuler(m.rotation).add(m.position); };
  function istu() { const s = soit, sc = s.sc, q = koht(iste[0], .95 + .44, iste[1] - 1.55), f = oma.v[1].rotation.y; if (s.f !== null) G.cv.yaw += wrap(f - s.f); s.f = f; sc.x = q.x; sc.y = q.y; sc.z = q.z; sc.face = f; P.p.copy(q); P.v.set(0, 0, 0); }
  const KOHAD = [[1.05, 1], [-1.05, 1], [.55, 2], [-.55, 2], [-1.05, 3], [1.05, 3]];
  function kaasas(g, k, dt, t) { const m = g.m; if (!soit) { g.own = null; m.g.visible = true; return; } const [x, r] = KOHAD[k % 6], q = koht(x, .95 + .44, iste[1] - 1.55 + r * 2.05); g.p.copy(q); g.face = soit.f; G.pose(m, t, 0); G.sit(m, t); m.g.position.copy(q); m.g.rotation.set(0, soit.f, 0); m.g.visible = soit.vaade == 1 && !soit.ruum; }
  // ---------- the restaurant car, the toilet, the pink bag
  const ONOD = { kelner: { nimi: 'Restokupee Rein', look: { vanus: 52, hair: 0x4a4038, top: 0xf4f0e6, bottom: 0x1f2430, belly: .5 }, x: -.86, z: 0, a: PI / 2 }, myyja: { nimi: 'tüüp', look: { vanus: 34, hair: 0x2a1a10, top: 0x7a3a8a, bottom: 0x3a4a5a }, x: -.35, z: .55, a: 2.5 } };
  const KEL = ['Laudur on jahe, vagun on soe', 'õlu loksub ainult klaasis', 'kiirus 380, joobnud pole veel keegi kukkunud', 'menüü on kolm rida, kõik on joogid', 'süüa ei ole. longero on supp'], MYY = ['kuule. mämmi tahad', 'psst. roosa kott, kümme eurot', 'ma ei ela siin. ma töötan siin', 'pilet mul on, aega ka', 'ära koputa, siin on alati kinni'], SEES = ['aken hingab, aga viisakalt', 'mets on täna rohelisem kui eile', 'ma kuulen, kuidas rööbas mõtleb', 'kõik on natuke pehmem', 'mu käed on väga käed'];
  let riiul = null, kott = null, koht0 = null; const jarjest = {}; const jarg = (k, l) => l[(jarjest[k] = (jarjest[k] ?? Math.random() * l.length | 0) + 1) % l.length];
  function onu(k) { const o = ONOD[k]; if (!o.m) { const q = G.varu.rahvas?.kuju?.({ ...o.look, pose: 'seisab' }); o.m = q || Models.man(o.look); o.m.g.rotation.order = 'YXZ'; o.m.g.visible = false; scene.add(o.m.g); o.p = V(); o.ph = 0; if (k == 'myyja') { kott = new T.Group(); G.mesh(new T.SphereGeometry(.085, 8, 6), G.mat(0xff8ac4), 0, -.09, 0, kott).scale.set(1, 1.1, .7); G.mesh(new T.ConeGeometry(.05, .09, 6), G.mat(0xffb4da), 0, .02, 0, kott); const kasi = o.m.armR?.userData.k || o.m.armR; if (kasi) { kasi.add(kott); kott.position.set(0, -.34, .03); } else { o.m.g.add(kott); kott.position.set(.3, .95, .25); } } } return o; }
  function mine(r) { const s = soit; if (!s) return; s.ruum = r; if (r) { s.vaade = 1; koht0 = r == 'resto' ? [.36, .95 + 1.55, -3.7] : [.75, .95 + 1.38, -.8]; G.cv.yaw = s.f + (r == 'resto' ? -.42 : -.72); G.cv.pitch = r == 'resto' ? .16 : .1; G.fx('open'); const o = onu(r == 'resto' ? 'kelner' : 'myyja'); G.hiljem(.9, () => soit === s && s.ruum == r && G.say(o, r == 'resto' ? 'tere, Laudurit, longerot või õlut' : MYY[0], 3)); } else { s.vaade = 1; G.cv.yaw = s.f + .95; G.cv.pitch = .05; } nahtavus(); }
  function letis() { const A = G.varu.alko; if (!A) return; const o = onu('kelner'), l = ['Laudur', 'Longero klassik', 'Viru Vägev õlu'].map(n => A.KAUP.find(p => p.nimi == n)).filter(Boolean), hind = p => Math.round(p.hind * 1.5 * 10) / 10; G.vali('Restokupee', [...l.map(p => ({ label: `Joo ${p.nimi}, ${A.eur(hind(p))}`, fn: () => { if (!G.maksa(hind(p))) return G.say(o, 'rahata on aken ka vaatamiseks', 3); G.fx('cash'); G.hiljem(.4, () => G.fx('gulp')); G.S.drunk = clamp(G.S.drunk + p.joob, 0, 100); G.hiljem(1.2, () => soit && G.say(P, p.maitse, 2.6)); } })), ...(A.paneKotti ? [{ label: `Laudur kotti kaasa, ${A.eur(hind(l[0]))}`, fn: () => { if (!G.maksa(hind(l[0]))) return G.say(o, 'rahata on aken ka vaatamiseks', 3); if (!A.paneKotti(l[0].k)) return void (G.eur = G.S.eur + hind(l[0])); G.fx('cash'); } }] : [])]); }
  // the bag: for a minute and a half the colours go round a very little and are a very little stronger. Slow, never a flash
  const MT = 95; let mammT = 0; function mamm() { mammT = MT; G.fx('gulp'); G.toast('roosa kott sai tühjaks', ''); G.hiljem(5, () => mammT > 0 && G.say(P, pick(SEES), 3)); G.hiljem(38, () => mammT > 0 && G.say(P, pick(SEES), 3)); G.add(20, 'sõid rongivetsus mämmi'); }
  function mammi(dt) { if (mammT <= 0) return; mammT = Math.max(0, mammT - dt); const u = MT - mammT, k = clamp(u / 9, 0, 1) * clamp(mammT / 16, 0, 1); G.varu.mamm = mammT > 0 ? { varv: Math.sin(u * .42) * 9 * k, lisa: .13 * k + .04 * k * Math.sin(u * .9) } : null; }
  function kaup() { const o = onu('myyja'); G.vali('Tüüp rongivetsus', [{ label: 'Osta mämmi ja söö ära, 10 €', fn: () => { if (!G.maksa(10)) return G.say(o, 'võlgu ma ei anna, ma ei tea su nime', 3); G.fx('cash'); G.say(o, 'head isu. akna poole ära vaata', 3); mamm(); } }, { label: 'Mis selles kotis on?', fn: () => G.say(o, pick(['roosa', 'mämm. vanaema retsept, vanaema ei tea', 'see on kott. kotis on mämm']), 3) }, { label: 'Kaua sa siin oled?', fn: () => G.say(o, pick(['Kohilast saati', 'mis aasta on', 'uks jäi kinni, siis harjusin']), 3) }]); }
  function rahvas(t) { const s = soit; for (const k in ONOD) { const o = ONOD[k], on = !!s && !s.kiire && s.ruum == (k == 'kelner' ? 'resto' : 'vets'); if (!on) { if (o.m) o.m.g.visible = false; continue; } onu(k); const q = koht(o.x, .95, o.z); o.p.copy(q); o.m.g.visible = true; if (!o.m.armR?.userData.k) { o.m.poos?.('seisab', t, 0); } else G.pose(o.m, t, 0); if (!o.m.armR?.userData.k); else if (k == 'kelner') { o.m.armR.rotation.x = -1 + Math.sin(t * 3) * .2; o.m.armR.userData.k.rotation.x = -.9; } else { o.m.armR.rotation.x = -.9; o.m.armR.rotation.z = -.1; } if (o.m.head) o.m.head.rotation.y = Math.sin(t * .6) * .2; o.m.g.position.copy(q); o.m.g.rotation.set(0, s.f + o.a, 0); } }
  function vaade(cam, dt) {
    const s = soit; if (!s) return; const cv = G.cv, port = cam.aspect < 1, fo = port ? 82 : 68; if (Math.abs(cam.fov - fo) > .1) { cam.fov = fo; cam.updateProjectionMatrix(); } const cp = Math.cos(cv.pitch), dx = Math.sin(cv.yaw) * cp, dz = Math.cos(cv.yaw) * cp, dy = -Math.sin(cv.pitch);
    if (s.vaade == 0) { const m = oma.v[1].position, R = port ? 58 : 40; cam.position.set(m.x - dx * R, m.y + 3 - dy * R, m.z - dz * R); const y = (W.on(cam.position.x, cam.position.z) ? W.ground(cam.position.x, cam.position.z) : m.y - 2) + 1.5; if (cam.position.y < y) cam.position.y = y; cam.lookAt(m.x, m.y + 3, m.z); }
    else { const q = s.ruum ? koht(...koht0) : s.vaade == 1 ? koht(.2, .95 + 1.3, iste[1] - 1.9) : V(0, 2.75, LV / 2 - 1.6).applyEuler(oma.v[0].rotation).add(oma.v[0].position); if (s.vaade == 2) q.y += .2; cam.position.copy(q); cam.lookAt(q.x + dx, q.y + dy, q.z + dz); }
  }
  function poora() { const s = soit; if (!s) return; s.ruum = null; s.vaade = (s.vaade + 1) % 3; G.cv.yaw = s.f + [2.45, .95, 0][s.vaade]; G.cv.pitch = [.24, .05, .04][s.vaade]; nahtavus(); }
  function nahtavus() { const v = soit?.vaade ?? 0; P.peidus = soit ? 1 : 0; if (!oma) return; oma.v[1].visible = v != 1; oma.v[0].visible = v != 2; if (v == 1) { if (!saal) { saal = new T.Mesh(G1.sees, mat); saal.rotation.order = 'YXZ'; scene.add(saal); } } if (saal) { saal.visible = v == 1; const g = G1[soit?.ruum || 'sees']; if (saal.geometry !== g) saal.geometry = g; if (soit?.ruum == 'resto' && !riiul && window.Pudelid) { riiul = new T.Group(); const p = Pudelid.kogu(); for (let i = 0; i < 9; i++) { p.pane(['laua', 'longero', 'beer'][i % 3], -1.27, 2.04, -1.7 + i * .42, PI / 2, 1.2); if (i > 1) p.pane(['beer', 'laua', 'longero'][i % 3], -.42, 2.01, -1.7 + i * .42, PI / 2, 1.1); } p.valmis(riiul); saal.add(riiul); } if (riiul) riiul.visible = soit?.ruum == 'resto'; } }
  function lopp() { const s = soit; soit = null; kast.hidden = true; P.peidus = 0; if (s) { if (P.sc === s.sc) P.sc = null; for (const [g, own] of s.kaas) if (g.own === own) { g.own = null; g.m.g.visible = true; } } if (oma) { for (const m of oma.v) m.visible = true; if (oma.on) for (const l of oma.lk) W.liikuv.add(l); } if (saal) saal.visible = false; for (const k in ONOD) if (ONOD[k].m) ONOD[k].m.g.visible = false; if (vastu) naita(vastu, false); window.Sound?.reaktiiv?.(0); }
  function maha(ootas) { // on the platform of the station: the right side of the line
    const s = soit, b = s.b, q = RB.kus(b[2], 7), d = s.kaugus; oma.s = b[2]; oma.vv = 0; oma.d = s.d; sea(oma); lopp(); G.tele(q.x, q.z, q.a - .25); /* along the platform, so that the camera does not stand in the train */ const y = RB.kus(b[2]).y + .75; if (P.p.y < y) P.p.y = W.support(P.p.x, P.p.z, y + .5); Z().soite++; G.toast(b[1].toUpperCase(), 'huge'); G.add(ootas ? 40 : 15, ootas ? `sõitsid Rail Balticuga ${Math.round(d / 1000)} km` : 'magasid terve tee maha'); G.hiljem(1.4, () => { const l = G.crew.filter(g => !g.own && !g.job); G.say(pick(l) || P, pick(JUTT.kohal), 2.8); }); G.save();
  }
  function kiiresti() { const s = soit; if (!s || s.kiire) return; s.kiire = 1; const q = RB.kus(s.b[2], 7); G.hamar(async () => { if (soit !== s) return; P.sc = null; const p = V(q.x, q.y, q.z); P.p.copy(p); if (!await W.oota(p, true) || !W.on(p.x, p.z)) { if (soit === s) { s.kiire = 0; P.sc = s.sc; istu(); G.toast('kaart ei tule läbi, sõidame edasi', 'bad'); } return; } const t0 = performance.now(); while (soit === s && W.kohtS.get('rb_' + s.b[0])?.st < 2 && performance.now() - t0 < 6000) await new Promise(ok => setTimeout(ok, 80)); if (soit === s) maha(false); }); }
  function soida(dt, t) {
    const s = soit; if (s.S !== G.S) return lopp(); if (s.kiire) return; if (P.sc !== s.sc) return lopp(); s.t += dt; const jaab = (s.b[2] - oma.s) * s.d;
    if (s.t > 2) { s.v = Math.min(s.v + KIIR * dt, VM, Math.sqrt(Math.max(0, 2 * KIIR * jaab)) + .3); } oma.vv = s.v; oma.s += Math.min(jaab, s.v * dt) * s.d; sea(oma); istu(); nahtavus(); if (saal && s.vaade == 1) { saal.position.copy(oma.v[1].position); saal.rotation.copy(oma.v[1].rotation); }
    window.Sound?.reaktiiv?.(s.v > .5 ? .12 + s.v / VM * .22 : 0, s.v / VM); if ((silmT -= dt) < 0) { silmT = .25; kast.hidden = G.S.mode != 'play'; kast.innerHTML = ''; kast.append(`${s.b[1]} ${(jaab / 1000).toFixed(jaab < 1e4 ? 1 : 0)} km`); const e = document.createElement('small'), l = RB.jaamad.reduce((m, j) => Math.abs(j[2] - oma.s) < Math.abs(m[2] - oma.s) ? j : m); e.textContent = `${Math.round(s.v * 3.6)} km/h, ${Math.abs(l[2] - oma.s) < 900 ? 'mööda: ' + l[1] : 'lähim peatus ' + l[1]}`; kast.append(e); }
    if ((s.juttT -= dt) < 0) { s.juttT = 13 + Math.random() * 8; G.say(s.vaade == 1 ? pick([P, ...s.kaas.map(q => q[0])]) : P, JUTT.tee[(s.jutt++ + (Z().soite * 3)) % JUTT.tee.length], 3); }
    if (jaab < .4 && s.v < 2) { if ((s.seis = (s.seis || 0) + dt) > .8) maha(true); }
  }
  // a train the other way now and then: past a waiting one, past the riding one
  function teine(dt) {
    const c = soit ? oma.s : (huike -= dt) < 0 ? (huike = 1, RB.lahim(P.p.x, P.p.z)) : null; if (c === null) { if (!vastu?.on) return; } else if (!soit) teine.l = c; const l = soit ? [oma.s, 0] : teine.l; if (!l) return;
    if (!vastu?.on) { if (l[1] > 420 || W.ilm) return; if ((vastuT -= dt) > 0) return; vastuT = 35 + Math.random() * 40; vastu ||= teeRong(); vastu.o = -KP; vastu.d = soit ? -soit.d : Math.random() < .5 ? 1 : -1; vastu.s = l[0] - vastu.d * 900; if (vastu.s < 80 || vastu.s > RB.L - 80) return; vastu.vv = 78; vastu.tuut = 0; naita(vastu, true); }
    vastu.s += vastu.vv * vastu.d * dt; if ((vastu.s - l[0]) * vastu.d > 1000 || vastu.s < 70 || vastu.s > RB.L - 70) return naita(vastu, false); sea(vastu); if (!vastu.tuut && (l[0] - vastu.s) * vastu.d < 260 && l[1] < 150) { vastu.tuut = 1; G.fx('horn'); }
  }
  G.varu.rb = { get soit() { return soit; }, piletid, alusta, kiiresti, poora, get oma() { return oma; }, get vastu() { return vastu; }, maha, mine, mamm, kaup, letis, koht, get mammT() { return mammT; } };
  return {
    id: 'railbaltic', fresh: () => ({ soite: 0, riia: 0 }), start() { mammT = 0; G.varu.mamm = null; lopp(); }, cont() { mammT = 0; G.varu.mamm = null; lopp(); }, quiet: () => !!soit, tile,
    tick(dt, t) {
      if (G.S.mode == 'play') mammi(dt); if (!RB.n || G.S.mode != 'play') return; if (soit) { soida(dt, t); rahvas(t); return soit && teine(dt); } teine(dt);
      // a train stands ready where somebody comes to a station
      if ((silmT -= dt) > 0) return; silmT = .5; let j = null; for (const q of RB.jaamad) { const k = RB.kus(q[2]); if (H(k.x - P.p.x, k.z - P.p.z) < 700) j = q; } if (j) { oma ||= teeRong(); if (oma.s != j[2] || !oma.on) { oma.s = j[2]; oma.o = KP; oma.vv = 0; sea(oma); } naita(oma, true); } else if (oma) naita(oma, false);
    },
    opts(o) {
      if (soit) { if (P.sc !== soit.sc || soit.kiire) return; const l = (id, n, f, j) => o.push({ ...G.op(id, n, f), sc: 1, jrk: j }); if (soit.ruum) { soit.ruum == 'resto' ? l('rb_juua', 'Telli juua', letis, -6) : l('rb_kaup', 'Räägi tüübiga', kaup, -6); soit.ruum == 'resto' ? l('rb_vets', 'Mine rongivetsu', () => mine('vets'), -4) : l('rb_resto', 'Mine restokupeesse', () => mine('resto'), -4); l('rb_istu', 'Mine oma kohale', () => mine(null), -5); l('rb_kiire', 'Kiiresti kohale', kiiresti, -3); return; } l('rb_resto', 'Mine restokupeesse', () => mine('resto'), -5); l('rb_vets', 'Mine rongivetsu', () => mine('vets'), -4); l('rb_kiire', 'Kiiresti kohale', kiiresti, -3); l('rb_vaade', VAADE[soit.vaade], poora, -2); l('rb_tuut', 'Lase tuututada', () => G.fx('horn'), -1); return; }
      if (!voib()) return; const j = siin(); if (j) o.push(G.op('rb_pilet', 'Osta Rail Balticu pilet', () => piletid(j)));
    }
  };
});
