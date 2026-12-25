// Kolga mõis: the long faded yellow castle with two corner pavilions and a columned middle on arches, partly run down; a tavern inside and the peeling old hall. Frame: the middle of the plan, +z the front (WSW).
{
  const SILDID = ['KOLGA MÕIS', 'KOLGA KÕRTS', 'ETTEVAATUST: KATUS', 'VÕLGU EI ANNA'], LISA = null;
  const T = THREE, PI = Math.PI, H2 = PI / 2, { sin, cos, min, max, abs, floor, ceil, round, hypot, atan2, sqrt } = Math, PU = 0x6b4423, TU = 0x3f2a18, KU = 0xc9a03a, KLAAS = 0x34424e, MUST = 0x1c1a18;
  const M = (K, c) => typeof c == 'number' ? K.mat(c) : c;
  // ---- flat faces gathered by colour
  const Pliiats = K => { const B = new Map(), f = (c, ...p) => { const m = M(K, c); let l = B.get(m); if (!l) B.set(m, l = []); for (let i = 2; i < p.length; i++) l.push(...p[0], ...p[i - 1], ...p[i]); };
    return { f, lopp() { for (const [m, l] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(l, 3)); const u = new Float32Array(l.length / 3 * 2); for (let i = 0; i < l.length / 3; i++) { u[i * 2] = (l[i * 3] + l[i * 3 + 2]) / 3; u[i * 2 + 1] = l[i * 3 + 1] / 3; } g.setAttribute('uv', new T.BufferAttribute(u, 2)); g.computeVertexNormals(); K.mesh(g, m); } B.clear(); } }; };
  // a wall from p to q ([x, z]), p on the left of who looks at it
  const lai = (P, p, q) => { const L = hypot(q[0] - p[0], q[1] - p[1]), ux = (q[0] - p[0]) / L, uz = (q[1] - p[1]) / L, nx = -uz, nz = ux, at = (t, y, o = 0) => [p[0] + ux * t + nx * o, y, p[1] + uz * t + nz * o];
    const r = (c, t0, t1, y0, y1, o = 0) => P.f(c, at(t0, y0, o), at(t1, y0, o), at(t1, y1, o), at(t0, y1, o));
    // an opening with a round (k 1) or pointed (k 2) top: w wide, sides up to y1
    const kaar = (c, t, w, y0, y1, k = 1, o = 0) => { const p = [at(t - w / 2, y0, o), at(t + w / 2, y0, o)], n = 8; for (let i = 0; i <= n; i++) { const u = i / n, x = cos(u * PI) * w / 2, h = k == 2 ? (1 - abs(1 - 2 * u)) ** .7 * w * .7 : sin(u * PI) * w / 2; p.push(at(t + x, y1 + h, o)); } P.f(c, ...p); };
    return { L, at, r, kaar, a: atan2(nx, nz), b: atan2(-uz, ux), mid: [p[0] + ux * L / 2, p[1] + uz * L / 2] }; };
  const kast = (K, x, y, z, w, h, d, c, solid = false, a) => a === undefined ? K.box(x - w / 2, y, z - d / 2, x + w / 2, y + h, z + d / 2, M(K, c), solid) : K.kastR(x, z, a, w / 2, d / 2, y, y + h, M(K, c), solid);
  const sil = (K, x, y, z, r0, r1, h, c, n = 8) => K.mesh(K.cyl(r0, r1, h, n), M(K, c), x, y + h / 2, z);
  const kera = (K, x, y, z, r, c, sx = 1, sy = 1, sz = 1) => { const m = K.mesh(K.sph(r, 8, 6), M(K, c), x, y, z); m.scale.set(sx, sy, sz); return m; };
  const maaK = K => (x, z) => K.G?.W?.ground ? K.G.W.ground(...K.linna(x, z)) - K.g.position.y : 0;
  // ---- doing things
  const G = K => K.G, mina = (K, t, s = 2.6) => G(K).say?.(G(K).P, t, s), toast = (K, t, c) => G(K).toast?.(t, c), fx = (K, n) => G(K).fx?.(n), hiljem = (K, s, f) => G(K).hiljem?.(s, f);
  const punkt = (K, key, n, t) => { if (K.o[key]) return toast(K, t); K.o[key] = 1; G(K).add?.(n, t); };
  const jook = (K, n) => { const S = G(K).S; if (typeof S?.drunk == 'number') S.drunk = max(0, min(100, S.drunk + n)); };
  const maksa = (K, n) => { if (G(K).maksa?.(n)) { fx(K, 'cash'); return true; } mina(K, 'raha otsas'); return false; };
  const teg = (K, id, x, z, label, fn, o = {}) => { let kuni = 0; return K.tegu({ id, x, z, r: 1.4, label, on: () => performance.now() > kuni, fn: () => { kuni = performance.now() + 1200; fn(); }, ...o }); };
  const rida = (K, l) => { let i = floor(K.rnd() * l.length); return () => l[i++ % l.length]; };
  const nali = (K, id, x, z, label, l, key, n, tegi, heli = 'pick', o) => { const r = rida(K, l); teg(K, id, x, z, label, () => { fx(K, heli); toast(K, r()); punkt(K, key, n, tegi); }, o); };
  const hoia = (K, x, z, a, sek, pose, y = 0, siis) => { const g = G(K), P = g.P, c = g.koht?.(K, x, z, a); if (!P || P.sc || !c) return; c.y += y; const q = P.sc = { ...c, pose, cam: [c.face + PI, .25, 3.4], eye: 1.3, out: [P.p.x, P.p.y, P.p.z, P.face] }; hiljem(K, sek, () => { if (P.sc === q) P.sc = null; siis?.(); }); };
  const tants = (m, t) => { m.armL.rotation.set(-1.4 + sin(t * 4) * .5, 0, .7); m.armR.rotation.set(-1.4 - sin(t * 4) * .5, 0, -.7); m.g.rotation.y += .04; };
  const mangib = (m, t) => { m.armL.rotation.set(-1.2 + sin(t * 11) * .15, 0, .2); m.armR.rotation.set(-1.2 - sin(t * 9) * .15, 0, -.2); };
  // ---- one canvas for signs, portraits, the view out of a window and a map
  let ATL = null;
  const atlas = K => ATL || (ATL = K.tex(512, 512, g => {
    const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, E = (c, x, y, rx, ry) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fill(); };
    SILDID.forEach((t, i) => { const x = i % 2 * 256, y = floor(i / 2) * 64; F('#f1e9d2', x, y, 256, 64); g.strokeStyle = '#4a2a18'; g.lineWidth = 5; g.strokeRect(x + 4, y + 4, 248, 56); g.fillStyle = '#3a2010'; g.font = 'bold 32px Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, x + 128, y + 34, 232); });
    [['#3a2a22', '#7a2830'], ['#26303a', '#1c2a50'], ['#2e3426', '#4a5a30'], ['#3a3040', '#2a2a2e']].forEach(([bg, kuub], i) => { const x = i * 128, y = 256; F('#b8903a', x, y, 128, 128); F(bg, x + 9, y + 9, 110, 110); E(kuub, x + 64, y + 119, 42, 40); E('#e0b490', x + 64, y + 58, 20, 25); F('#2a1c14', x + 54, y + 52, 6, 4); F('#2a1c14', x + 69, y + 52, 6, 4); F('#8a4a3a', x + 56, y + 73, 17, 3); if (i == 0) { E('#e8e4dc', x + 64, y + 36, 27, 15); E('#e8e4dc', x + 42, y + 60, 9, 22); E('#e8e4dc', x + 86, y + 60, 9, 22); } if (i == 1) { F('#14141a', x + 40, y + 30, 48, 8); F('#14141a', x + 48, y + 12, 32, 20); F('#5a3a24', x + 50, y + 67, 30, 6); } if (i == 2) E('#6a4024', x + 64, y + 38, 23, 12); if (i == 3) { E('#8a8a8a', x + 64, y + 34, 30, 22); E('#e0b490', x + 64, y + 58, 18, 22); F('#2a1c14', x + 56, y + 52, 5, 4); F('#2a1c14', x + 68, y + 52, 5, 4); } });
    F('#a8c8e0', 0, 384, 128, 70); F('#6a8a4a', 0, 454, 128, 58); for (let i = 0; i < 7; i++) E(i % 2 ? '#3f6034' : '#4c7040', 6 + i * 20, 452 - i % 3 * 6, 14, 20);
    F('#e4d4a8', 128, 384, 128, 128); for (let i = 0; i < 26; i++) E('#6a8a4a', 140 + (i * 47) % 104, 396 + (i * 29) % 104, 9, 7); g.strokeStyle = '#7a4a2a'; g.lineWidth = 3; g.beginPath(); g.moveTo(130, 490); g.bezierCurveTo(164, 420, 214, 500, 252, 400); g.stroke(); F('#8a2a20', 180, 440, 22, 14);
    LISA?.(g, F, E);
  }));
  const pilt = (K, [px, py, pw, ph], x, y, z, w, h, a, rx = 0) => { const q = new T.PlaneGeometry(w, h), u = q.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, (px + 1 + u.getX(i) * (pw - 2)) / 512, 1 - (py + 1 + (1 - u.getY(i)) * (ph - 2)) / 512); const m = K.mesh(q, atlas(K), x, y, z); m.rotation.set(rx, a, 0, 'YXZ'); return m; };
  const silt = (K, i, x, y, z, w, a) => pilt(K, [i % 2 * 256, floor(i / 2) * 64, 256, 64], x, y, z, w, w / 4, a);
  const PORTREE = i => [i % 4 * 128, 256, 128, 128], VAADE = [0, 384, 128, 128], KAART = [128, 384, 128, 128];
  // ---- a room: w along x, d along z, round its middle. uksed: [side N S E W, place along it, to, label]; aknad: [side, place]
  const KYLG = (w, d) => ({ N: [[-w / 2, -d / 2], [w / 2, -d / 2], 0], S: [[w / 2, d / 2], [-w / 2, d / 2], PI], E: [[w / 2, -d / 2], [w / 2, d / 2], -H2], W: [[-w / 2, d / 2], [-w / 2, -d / 2], H2] });
  function tuba(K, w, d, { h = 4, sein = 0xe8dfc8, alus = null, porand = 0x8a6238, porand2 = 0x7c5630, lagi = 0xf4f0e4, uksed = [], aknad = [], kardin = 0x8a2a38, liist = 0xf6f2e8, aknakuju = 0 } = {}) {
    const P = Pliiats(K), S = KYLG(w, d);
    for (let x = -w / 2, i = 0; x < w / 2 - .01; x += .7, i++) { const b = min(w / 2, x + .7); P.f(i % 2 ? porand : porand2, [x, 0, d / 2], [b, 0, d / 2], [b, 0, -d / 2], [x, 0, -d / 2]); }
    P.f(lagi, [-w / 2, h, -d / 2], [w / 2, h, -d / 2], [w / 2, h, d / 2], [-w / 2, h, d / 2]);
    K.pind(-w / 2, -d / 2, w / 2, d / 2, 0);
    for (const k in S) { const [p, q] = S[k], W = lai(P, p, q); W.r(sein, 0, W.L, 0, h); W.r(alus ?? liist, 0, W.L, 0, alus == null ? .14 : 1, .012); if (alus != null) W.r(liist, 0, W.L, 1, 1.06, .02); W.r(liist, 0, W.L, h - .18, h, .02); K.kastR(W.mid[0] - sin(W.a) * .15, W.mid[1] - cos(W.a) * .15, W.b, W.L / 2 + .3, .15, 0, h, null); }
    const koht = (k, v) => { const [p, q] = S[k], W = lai(P, p, q), t = k == 'N' || k == 'S' ? abs(v - p[0]) : abs(v - p[1]); return [W, t]; };
    for (const [k, v] of aknad) { const [W, t] = koht(k, v), y = min(2.9, h - .6); if (aknakuju) { W.kaar(liist, t, 1.4, .72, y - .5, aknakuju, .025); W.kaar(0xa8c8e0, t, 1.2, .82, y - .5, aknakuju, .035); } else W.r(liist, t - .72, t + .72, .72, y + .12, .03); if (kardin != null) { for (const s of [-1, 1]) W.r(kardin, t + s * .66 - .18, t + s * .66 + .18, .2, y + .25, .09); W.r(kardin, t - .9, t + .9, y + .12, y + .35, .1); } const c = W.at(t, (.82 + (aknakuju ? y - .5 : y)) / 2, .045); pilt(K, VAADE, c[0], c[1], c[2], 1.2, (aknakuju ? y - .5 : y) - .82, W.a); W.r(liist, t - .03, t + .03, .82, y - (aknakuju ? .5 : 0), .06); W.r(liist, t - .62, t + .62, y * .66, y * .66 + .06, .06); }
    for (const [k, v, to, label] of uksed) { const [W, t] = koht(k, v), y = min(2.6, h - .25), c = W.at(t, 0); W.r(liist, t - .76, t + .76, 0, y + .14, .03); for (const s of [-1, 1]) { W.r(TU, t + s * .31 - .3, t + s * .31 + .3, 0, y, .045); for (const [a, b] of [[.2, 1], [1.15, y - .2]]) W.r(PU, t + s * .31 - .2, t + s * .31 + .2, a, b, .06); W.r(KU, t + s * .08 - .03, t + s * .08 + .03, 1.05, 1.13, .08); }
      K.uks(c[0], c[2], S[k][2], { to, label }); }
    P.lopp();
  }
  // ---- furniture
  const laud = (K, x, z, w, d, c = PU, lina) => { kast(K, x, .72, z, w, .05, d, lina ?? c); for (const i of [-1, 1]) for (const j of [-1, 1]) kast(K, x + i * (w / 2 - .09), 0, z + j * (d / 2 - .09), .08, .72, .08, c); K.takista(x - w / 2, 0, z - d / 2, x + w / 2, .77, z + d / 2); };
  const tool = (K, x, z, a, c, iste = true) => { const s = sin(a), q = cos(a); kast(K, x, .42, z, .44, .07, .44, c, false, a); kast(K, x - s * .2, .49, z - q * .2, .44, .5, .05, c, false, a); for (const i of [-.16, .16]) for (const j of [-.16, .16]) kast(K, x + i * q + j * s, 0, z - i * s + j * q, .05, .42, .05, TU, false, a); if (iste) K.iste(x, z, a, { h: .48 }); K.takista(x - .22, 0, z - .22, x + .22, .48, z + .22); };
  const pink = (K, x, z, a, w = 1.8, c = PU, y = 0) => { const s = sin(a), q = cos(a); kast(K, x, y + .4, z, w, .07, .42, c, false, a); kast(K, x - s * .2, y + .55, z - q * .2, w, .35, .06, c, false, a); for (const i of [-1, 1]) kast(K, x + i * (w / 2 - .1) * q, y, z - i * (w / 2 - .1) * s, .08, .4, .36, TU, false, a); K.takista(x - abs(q) * w / 2 - abs(s) * .2, y, z - abs(s) * w / 2 - abs(q) * .2, x + abs(q) * w / 2 + abs(s) * .2, y + .45, z + abs(s) * w / 2 + abs(q) * .2); for (const i of w > 1.3 ? [-w / 4, w / 4] : [0]) K.iste(x + i * q, z - i * s, a, { h: .47, y }); };
  const kyynal = (K, x, y, z) => { sil(K, x, y, z, .018, .018, .16, 0xf4ecd0, 5); kera(K, x, y + .19, z, .024, K.mat(0xffc84a, { emissive: 0xffa020 })); };
  const kroon = (K, x, z, h, y = h - 1, c = KU) => { sil(K, x, y, z, .015, .015, h - y, TU, 4); kera(K, x, y, z, .12, c); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2, X = x + sin(a) * .5, Z = z + cos(a) * .5; kast(K, (x + X) / 2, y - .03, (z + Z) / 2, .03, .03, .5, c, false, a); kyynal(K, X, y - .02, Z); kera(K, X, y - .14, Z, .03, 0xdfe8f0); } };
  const ahi = (K, x, z, h, c = 0xf2eee2) => { kast(K, x, 0, z, 1.05, .25, .85, 0x8a867e, true); kast(K, x, .25, z, .9, 1.5, .7, c, true); kast(K, x, 1.75, z, 1.05, .12, .85, 0x3a6a8a); sil(K, x, 1.87, z, .32, .36, min(1.3, h - 2.1), c, 10); kera(K, x, 1.87 + min(1.3, h - 2.1) + .08, z, .14, KU); for (const s of [1, -1]) { kast(K, x, .5, z + s * .36, .3, .3, .02, 0x2a2420); kast(K, x, 1.1, z + s * .36, .5, .4, .02, 0x6a9ac0); } };
  const klaver = (K, x, z) => { kast(K, x, .72, z, 1.5, .3, 1.7, 0x2a1a10); kast(K, x, 1.02, z + .1, 1.5, .04, 1.5, 0x3a2012); kast(K, x, .74, z - .9, 1.4, .07, .2, 0xf4f0e4); for (let i = 0; i < 12; i++) kast(K, x - .6 + i * .11, .82, z - .86, .04, .02, .12, 0x141414); for (const [i, j] of [[-.62, -.65], [.62, -.65], [0, .65]]) sil(K, x + i, 0, z + j, .05, .07, .72, 0x2a1a10, 6); K.takista(x - .8, 0, z - 1, x + .8, 1.1, z + .88); };
  const tynn = (K, x, z, y = 0, r = .42) => { sil(K, x, y, z, r * .86, r * .86, .95, 0x7a5430, 10); sil(K, x, y + .22, z, r, r, .5, 0x8a6238, 10); for (const v of [.1, .45, .82]) sil(K, x, y + v, z, r * (v == .45 ? 1.02 : .93), r * (v == .45 ? 1.02 : .93), .05, 0x3a3a3c, 10); K.ring(x, z, r, y, y + 1); };
  const sammas = (K, x, z, y0, y1, r, c) => { const h = y1 - y0; kast(K, x, y0, z, r * 2.5, .2, r * 2.5, c); sil(K, x, y0 + .2, z, r * .84, r, h - .55, c, 10); sil(K, x, y1 - .35, z, r * 1.25, r * .84, .2, c, 8); kast(K, x, y1 - .16, z, r * 2.7, .16, r * 2.7, c); K.ring(x, z, r, y0, y1); };
  // ---- outsides. Walls round a ring of the plan; o(i, W) says how edge i looks
  const sisse_ = ring => ring.reduce((s, p, i) => { const q = ring[(i + 1) % ring.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0) > 0 ? [...ring].reverse() : ring;
  function seinad(K, P, ring, o) { const r = sisse_(ring); r.forEach((p, i) => { const q = r[(i + 1) % r.length], W = lai(P, p, q); K.kastR(W.mid[0] - sin(W.a) * .15, W.mid[1] - cos(W.a) * .15, W.b, W.L / 2 + .05, .15, -3, o(i, W) ?? 8, null); }); }
  // t of the middles of n bays that fit on a wall
  const jaod = (L, samm, serv = .6) => { const n = floor((L - 2 * serv) / samm); return Array.from({ length: max(0, n) }, (_, i) => L / 2 + (i - (n - 1) / 2) * samm); };
  // a window: kind 0 square, 1 round head, 2 pointed head
  const aken = (W, t, y, w, h, raam = 0xf6f2e8, k = 0, piida = raam, o = .03) => { if (k) { W.kaar(raam, t, w + .24, y - .12, y + h - w * .4, k, o); W.kaar(KLAAS, t, w, y, y + h - w * .4, k, o + .015); } else { W.r(raam, t - w / 2 - .14, t + w / 2 + .14, y - .12, y + h + .14, o); W.r(KLAAS, t - w / 2, t + w / 2, y, y + h, o + .015); } W.r(piida, t - .03, t + .03, y, y + h - (k ? w * .4 : 0), o + .03); for (const v of k ? [.62] : [.33, .66]) W.r(piida, t - w / 2, t + w / 2, y + h * v, y + h * v + .05, o + .03); W.r(raam, t - w / 2 - .2, t + w / 2 + .2, y - .2, y - .1, o + .06); };
  // a roof over a rectangle: the ridge along the longer side, ends hipped or (gable colour given) with gables
  function katus(P, x0, z0, x1, z1, y, h, c, gcol, c2 = c) { const piki = x1 - x0 >= z1 - z0, pool = min(x1 - x0, z1 - z0) / 2, s = gcol == null ? pool : 0, o = .35; const A = [x0 - o, y, z0 - o], B = [x1 + o, y, z0 - o], C = [x1 + o, y, z1 + o], D = [x0 - o, y, z1 + o];
    if (piki) { const m = (z0 + z1) / 2, R = [x0 + s - (s ? 0 : o), y + h, m], Q = [x1 - s + (s ? 0 : o), y + h, m]; P.f(c, D, C, Q, R); P.f(c, B, A, R, Q); if (gcol == null) { P.f(c2, A, D, R); P.f(c2, C, B, Q); } else { P.f(gcol, [x0, y, z0], [x0, y, z1], [x0, y + h, m]); P.f(gcol, [x1, y, z1], [x1, y, z0], [x1, y + h, m]); } }
    else { const m = (x0 + x1) / 2, R = [m, y + h, z0 + s - (s ? 0 : o)], Q = [m, y + h, z1 - s + (s ? 0 : o)]; P.f(c, C, B, R, Q); P.f(c, A, D, Q, R); if (gcol == null) { P.f(c2, D, C, Q); P.f(c2, B, A, R); } else { P.f(gcol, [x0, y, z1], [x1, y, z1], [m, y + h, z1]); P.f(gcol, [x1, y, z0], [x0, y, z0], [m, y + h, z0]); } } }
  // a pediment: a triangle looking to +z at z, with its little roof back to zt
  const viil = (P, x0, x1, z, zt, y, h, sein, c, liist) => { const m = (x0 + x1) / 2; P.f(sein, [x0, y, z], [x1, y, z], [m, y + h, z]); for (const [a, b] of [[x0 - .3, m], [m, x1 + .3]]) { const ya = a == m ? y + h + .15 : y, yb = b == m ? y + h + .15 : y; P.f(liist, [a, ya - .05, z + .1], [b, yb - .05, z + .1], [b, yb + .22, z + .1], [a, ya + .22, z + .1]); P.f(c, [a, ya + .22, z + .25], [b, yb + .22, z + .25], [b, yb + .22, zt], [a, ya + .22, zt]); } };
  // steps up to a terrace at y1 (floor y0 at z1, top at z0), walkable
  const astmed = (K, x0, x1, z0, z1, y0, y1, c) => { const n = max(2, ceil((y1 - y0) / .18)), d = (z1 - z0) / n; for (let i = 0; i < n; i++) K.box(x0, y0 - .6, z0 + i * d, x1, y1 - (y1 - y0) * i / n, z0 + (i + 1) * d, M(K, c), false); K.pind(x0, z0, x1, z1, (x, z) => y1 - (y1 - y0) * max(0, min(1, (z - z0) / (z1 - z0)))); };
  const KOLLA = 0xd9ba74, HELE = 0xe4d8b8, PLEEK = 0xc4b592, SOKKEL = 0x8d8676, PUNANE = 0x7e3a2e, HALL = 0x929ca2;
  const RING = [[32.4, -14.1], [32.6, 11], [20.5, 11], [20.5, 5.6], [-17.9, 5.5], [-18.1, 11.2], [-30.5, 11.4], [-30.4, -14.1], [-17.9, -14.1], [20.5, -14.1]];
  function maja(K) {
    const P = Pliiats(K), maa = maaK(K), r = K.rnd;
    const laik = (W, h) => { for (let i = 0; i < W.L / 4; i++) { const t = r() * (W.L - 2) + 1, y = r() * (h - 2.4) + .6, w = .4 + r() * 1.3; W.r(i % 2 ? PLEEK : HELE, max(0, t - w), min(W.L, t + w * .6), y, y + .3 + r() * .7, .012 + i % 3 * .002); W.r(i % 2 ? PLEEK : HELE, max(0, t - w * .5), min(W.L, t + w), y - .25, y + .15, .017); } };
    seinad(K, P, RING, (i, W) => {
      const [x, z] = W.mid, tiib = x > 20 || x < -17.5, h = tiib ? 11.2 : 9.2, L = W.L; W.r(SOKKEL, 0, L, -3, .8, .06); W.r(KOLLA, 0, L, .8, h); W.r(HELE, -.1, L + .1, h - .5, h, .25); W.r(HELE, -.05, L + .05, 4.2, 4.45, .1); if (L < 4) return h; laik(W, h);
      const otsad = tiib && abs(L - 12) < 1.5 && z > 9, l = otsad ? [L / 2 - 2.4, L / 2 + 2.4] : jaod(L, 3.4);
      l.forEach((t, j) => { if (!tiib && z > 5 && abs(W.at(t, 0)[0] - .85) < 7.4) return; const kinni = r() < .14; aken(W, t, 1.5, 1.2, 1.8, HELE); aken(W, t, 5.2, 1.2, 2, HELE); if (tiib && !otsad) aken(W, t, 8.5, 1.1, 1.3, HELE); if (kinni) { W.r(0x8a7454, t - .58, t + .58, 1.55, 3.25, .1); W.r(0x6a5438, t - .6, t + .6, 2.3, 2.45, .11); } });
      if (otsad) { const t = L / 2; W.kaar(HELE, t, 3.9, 8.1, 8.2, 1, .05); W.kaar(KLAAS, t, 3.5, 8.3, 8.3, 1, .065); for (const s of [-.65, .65]) W.r(HELE, t + s - .09, t + s + .09, 8.3, 9.8, .09); aken(W, t - 2.4, 8.3, .1, .1, HELE); }
      return h;
    });
    for (const [p, q] of [[[-17.9, 5.5], [-17.9, -14.1]], [[20.5, -14.1], [20.5, 5.6]]]) { const W = lai(P, p, q); W.r(KOLLA, 0, W.L, 9.2, 11.2); W.r(HELE, -.1, W.L + .1, 10.7, 11.2, .25); }
    katus(P, -18, -14.1, 20.6, 5.5, 9.2, 4.2, PUNANE); katus(P, -30.5, -14.1, -17.9, 11.3, 11.2, 3, PUNANE); katus(P, 20.5, -14.1, 32.6, 11.1, 11.2, 3, HALL);
    for (const [x, z] of [[-25, -8], [-12, -4], [-5, -4], [7, -4], [15, -4], [26, -8]]) { kast(K, x, 11, z, 1, 4.6, 1, HELE); kast(K, x, 15.6, z, 1.2, .2, 1.2, SOKKEL); }
    // the middle: an arcade to walk into, columns above, the pediment with a shield
    const x0 = -6.2, x1 = 7.9, z0 = 5.6, z1 = 11.7, y = maa(.85, 10), kaared = (p, q, n) => { const W = lai(P, p, q), w = W.L / n; for (const o of [0, -.9]) { for (let i = 0; i <= n; i++) W.r(KOLLA, max(0, i * w - .5), min(W.L, i * w + .5), -2, 2.6, o); for (let i = 0; i < n; i++) { const a = i * w + .5, b = (i + 1) * w - .5, m = (a + b) / 2, R = (b - a) / 2; for (let k = 0; k < 8; k++) { const u = m - cos(k / 8 * PI) * R, v = m - cos((k + 1) / 8 * PI) * R, f = x => y + 2.4 + sqrt(max(0, R * R - (x - m) * (x - m))) * .9; P.f(KOLLA, W.at(u, f(u), o), W.at(v, f(v), o), W.at(v, 4.7, o), W.at(u, 4.7, o)); } } for (let i = 0; i <= n; i++) W.r(KOLLA, max(0, i * w - .5), min(W.L, i * w + .5), 2.6, 4.7, o); } for (let i = 0; i <= n; i++) { const c = W.at(min(W.L - .45, max(.45, i * w)), 0, -.45); K.box(c[0] - .45, -2, c[2] - .45, c[0] + .45, 4.6, c[2] + .45, null); } W.r(HELE, -.1, W.L + .1, 4.45, 4.75, .12); };
    kaared([x0, z1], [x1, z1], 4); kaared([x1, z1], [x1, z0], 1); kaared([x0, z0], [x0, z1], 1);
    P.f(SOKKEL, [x0, 4.7, z1], [x1, 4.7, z1], [x1, 4.7, z0], [x0, 4.7, z0]); P.f(PLEEK, [x0, 4.4, z0], [x1, 4.4, z0], [x1, 4.4, z1], [x0, 4.4, z1]);
    { const W = lai(P, [x0, z0 + .05], [x1, z0 + .05]); W.r(KOLLA, 0, W.L, 4.7, 11.2); for (const t of jaod(W.L, 3.3)) { aken(W, t, 5.4, 1.2, 2.4, HELE); aken(W, t, 8.7, 1.1, 1.2, HELE); } }
    for (const x of [-5.6, -4.4, -.8, 2.5, 6.1, 7.3]) sammas(K, x, 11.15, 4.7, 10.6, .42, HELE);
    kast(K, (x0 + x1) / 2, 10.6, (z0 + z1) / 2, x1 - x0 + .3, .9, z1 - z0 + .2, HELE); viil(P, x0 - .2, x1 + .2, z1 + .1, z0 - 4, 11.5, 2.8, KOLLA, HALL, HELE);
    { const m = sil(K, .85, 12.1, 11.85, .75, .75, .08, HELE, 10); m.rotation.x = H2; const n = sil(K, .85, 12.25, 11.9, .42, .42, .08, PUNANE, 6); n.rotation.x = H2; }
    { const W = lai(P, [-2, z0 + .1], [3.7, z0 + .1]), t = 2.85; W.kaar(HELE, t, 2.3, y - .2, y + 2.2, 1, .02); W.kaar(TU, t, 1.9, y, y + 2.2, 1, .04); W.r(MUST, t - .03, t + .03, y, y + 3.1, .06); for (const s of [-.45, .45]) W.r(PU, t + s - .32, t + s + .32, y + .3, y + 2, .06); }
    silt(K, 0, .85, 3.9, 11.85, 3, 0);
    // a warning post, a barrel by the arch, stones that fell
    { const g = maa(-12, 9); sil(K, -12, g, 9, .06, .06, 1.2, TU, 6); kast(K, -12, g + 1, 9, 1.5, .5, .06, TU); silt(K, 2, -12, g + 1.25, 9.04, 1.45, 0); K.ring(-12, 9, .1, g, g + 1.5); tynn(K, -7.2, 12.3, maa(-7.2, 12.3)); for (let i = 0; i < 9; i++) { const x = 12 + r() * 5, z = 7 + r() * 2.5; kast(K, x, maa(x, z), z, .2 + r() * .4, .1 + r() * .25, .2 + r() * .3, i % 2 ? SOKKEL : HELE, false, r() * 3); } }
    P.lopp();
    nali(K, 'kivi', 13.5, 10.4, 'Võta kivi mälestuseks', ['see kuulub majale. pane tagasi', 'raske. taskusse ei mahu', 'kivil on aasta: 1600 ja midagi'], 'kivi', 30, 'uurisid varinguid', 'klirin');
    K.uks(.85, z0 + .1, 0, { to: 'korts', label: 'Astu kõrtsi', y });
  }
  const laigud = (K, P, w, d, h, n) => { const S = KYLG(w, d); for (let i = 0; i < n; i++) { const [p, q] = S['NEW'[i % 3]], W = lai(P, p, q), t = .8 + K.rnd() * (W.L - 1.6), y = 1.2 + K.rnd() * (h - 2.4), a = .2 + K.rnd() * .5, c = [0xa89878, 0x8a7458, 0xded4bc, 0x9a5a48][i % 4]; W.r(c, t - a, t + a * .5, y, y + a * .9, .014 + i % 4 * .001); W.r(c, t - a * .4, t + a, y - a * .5, y + a * .3, .019); } };
  Koht({ id: 'kolga_mois', nimi: 'Kolga mõis', x: 49278, z: -8011, a: -1.10, r: 50, kaugus: 450, etak: [546990], takso: [49264.5, -8003.1, 2.1],
    valis(K) { maja(K); },
    sees: {
      korts: { h: 3.3, tee(K) {
        tuba(K, 10, 8, { h: 3.3, sein: 0xb9a484, alus: 0x6a5a48, porand: 0x6a5038, porand2: 0x5c4430, lagi: 0x8a7458, liist: 0x6a4a30, uksed: [['S', 0, null, 'Mine õue'], ['E', 1.8, 'saal', 'Mine vanasse saali']], aknad: [['S', -3], ['S', 3]], kardin: null });
        for (const x of [-2.5, 2.5]) { kast(K, x, 3.05, 0, .3, .25, 8, 0x5a3a22); }
        K.asi('baarilett', -1, -2.5, 0, { w: 4 }); K.asi('olletapp', -2.2, -2.5, 0, { n: 3, y: 1.12 }); K.asi('pudeliriiul', -1, -3.75, 0, { w: 3 }); silt(K, 1, -1, 2.75, -3.94, 2.6, 0); silt(K, 3, 2.7, 2.2, -3.94, 1.5, 0);
        const b = K.inimene({ x: -1, z: -3.15, a: 0, nimi: 'kõrtsmik Arvo', jutt: ['siin on joodud juba tsaari ajast', 'õlu on külm, maja on külmem', 'võlgu annan ainult surnutele', 'saali mine, aga katust ära puutu'], look: { top: 0x4a3a2a, hair: 0x5a4a3a, age: 52 } });
        for (const [id, x, label, hind, p, utle, tegi, j] of [['olu', -2.2, 'Joo õlut (2 €)', 2, 40, 'maitseb nagu ajalugu', 'jõid kõrtsiõlut', 12], ['supp', .2, 'Söö hernesuppi (3 €)', 3, 60, 'seal on päris suitsuliha', 'sõid hernesuppi', -8]])
          teg(K, id, x, -1.5, label, () => { if (!maksa(K, hind)) return; fx(K, 'gulp'); jook(K, j); mina(K, utle); punkt(K, id, p, tegi); });
        kast(K, 4.93, 1.2, -2, .06, 1.1, 1.1, TU); const nl = K.asi('noolelaud', 4.85, -2, -H2, { y: 1.2 });
        nali(K, 'nooled', 3.6, -2, 'Viska noolt', ['seina', 'kakskümmend!', 'kõrtsmiku mütsi', 'laua alla. jälle'], 'nooled', 50, 'viskasid noolt');
        for (const [x, z] of [[-2.6, 1.2], [2.4, .4]]) { laud(K, x, z, 1.8, .8, 0x6a4a30); pink(K, x, z - .75, 0, 1.6); pink(K, x, z + .75, PI, 1.6); kyynal(K, x, .77, z); sil(K, x + .5, .77, z, .06, .06, .18, 0xc8903a, 8); }
        K.inimene({ x: 1.95, z: 1.15, a: PI, pose: 'istub', nimi: 'vana Pärt', jutt: ['ma nägin siin krahvi. või oli postiljon', 'keldris on käik Tallinnani. ma käisin poolde', 'teed mulle ühe välja v', 'hüks. räägin homme'], look: { top: 0x55603a, hair: 0xd8d8d8, age: 76 } });
        tynn(K, 4.4, 3.3); tynn(K, -4.4, -3.2);
        K.valgus(0, 2.6, 0, 0xffb870, 8, 11); K.valgus(-1, 2.4, -2.6, 0xffc890, 5, 6);
      } },
      saal: { h: 5, tee(K) {
        tuba(K, 11, 9, { h: 5, sein: 0xc9b894, alus: 0x8a7a60, porand: 0x7a6248, porand2: 0x665038, lagi: 0xd8ccb0, liist: 0xe0d6c0, uksed: [['W', 1.8, 'korts', 'Mine kõrtsi']], aknad: [['N', -3], ['N', 3], ['E', -1.8], ['E', 2]], kardin: 0x6a5a48 });
        const P = Pliiats(K); laigud(K, P, 11, 9, 5, 22);
        for (const [R, c, y] of [[2.1, 0xb89858, 4.99], [1.8, 0x8fb4d8, 4.985], [.7, 0xf0e8d8, 4.98]]) { const p = []; for (let i = 0; i < 14; i++) { const a = i / 14 * PI * 2; p.push([cos(a) * R, y, sin(a) * R]); } P.f(c, ...p); } for (const [x, z, c] of [[-.9, .6, 0xf2ece0], [1, -.5, 0xf2ece0], [.2, .1, 0xe0b490], [-.3, -.9, 0xa83a2a]]) P.f(c, [x - .3, 4.975, z - .2], [x + .3, 4.975, z - .15], [x, 4.975, z + .3]);
        P.lopp();
        K.asi('kamin', 0, -4.2, 0); const tuli = K.lahti(new T.Group()); K.g.add(tuli); for (const [x, s, c] of [[-.15, .16, 0xff7a20], [.12, .2, 0xffb030], [0, .12, 0xffe060]]) { const m = K.mesh(new T.ConeGeometry(s * .6, s * 2.4, 5), K.mat(c, { emissive: c }), x, .2 + s, -3.95, tuli); } tuli.visible = !!K.o.tuli; pilt(K, PORTREE(2), 0, 2.6, -4.45, 1.2, 1.2, 0);
        teg(K, 'kamin', 0, -3, 'Tee kaminasse tuli', () => { tuli.visible = true; K.o.tuli = 1; fx(K, 'pick'); mina(K, 'mmm. soe'); punkt(K, 'kamin', 50, 'kütsid mõisa'); });
        // the roof leaks into a bucket
        sil(K, -3.4, 0, -.6, .28, .22, .42, 0x7a828a, 10); sil(K, -3.4, .36, -.6, .25, .25, .05, 0x5a7a92, 10); K.ring(-3.4, -.6, .3, 0, .6); P.f(0x6a5a44, [-3.9, 4.97, -1], [-2.9, 4.97, -1.1], [-3, 4.97, -.1], [-3.8, 4.97, -.2]);
        const tilk = K.lahti(K.mesh(K.sph(.035, 6, 4), K.mat(0x9ac0e0, { emissive: 0x304860 }), -3.4, 4.8, -.6)); K.tick((dt, t) => { const u = t % 1.6 / 1.6; tilk.position.y = max(.45, 4.9 - u * u * 7); });
        nali(K, 'amber', -2.6, -.6, 'Tühjenda ämber', ['kallasid aknast välja. keegi karjus', 'täis jälle homme', 'see on mõisa oma kraanivesi'], 'amber', 40, 'päästsid parketi', 'gulp');
        P.lopp();
        klaver(K, 3.4, -1.8); nali(K, 'klaver', 3.4, -3.2, 'Vajuta klahvi', ['PLÕNN', 'klõps. keel puudu', 'seest jooksis hiir', 'peaaegu meloodia'], 'klaver', 30, 'mängisid katkist klaverit', 'klirin');
        K.asi('diivan', -3, 3.4, PI, { col: 0x5a4a5a }); kast(K, 3.6, 0, 3.4, 1.4, .05, .25, 0x8a6238, false, .4); kast(K, 3.9, 0, 2.9, 1.2, .05, .2, 0x7a5430, false, -.7);
        nali(K, 'tapeet', 4.7, .4, 'Rebi tapeeti', ['all on ajaleht aastast 1911', 'all on veel tapeet', 'all on kellegi süda ja noolega A', 'pane tagasi, see on mälestis'], 'tapeet', 30, 'kaevusid ajalukku');
        kroon(K, 0, 0, 5, 3.9, 0x8a7a50);
        K.inimene({ x: -1.6, z: 2, a: 2.6, nimi: 'maaler Sirje', jutt: ['restaureerin. kolmandat aastat üht nurka', 'ära nõjatu, seina on ainult pool', 'laemaal on päris. mina olen ka päris', 'raha saab otsa enne kui krohv'], look: { top: 0xd8d0c0, hair: 0x8a4a2a, age: 41, female: 1 } });
        K.valgus(0, 3.8, 0, 0xffe8c8, 9, 14);
      } }
    }, tapp: []
  });
}
