// Riisipere mõis: the big weathered white manor with six columns, a stepped crown over the pediment, two gabled end wings and a rusty tin roof; empty halls to wander in. Frame: the middle of the plan, +z the front (NNW).
{
  const SILDID = ['RIISIPERE MÕIS', 'ÄRA HÜÜA', 'VÄRSKE VÄRV', 'TROON. MITTE ISTUDA'], LISA = null;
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
  const VALGE = 0xe6e2d6, LIIST = 0xf4f1e8, HALL = 0xbcb6a8, SOKKEL = 0x7e786c, PLEKK = 0x8f9ca4, ROOSTE = 0x93604a, H = 10.4, TUME = 0x2c3238;
  const RING = [[-29.1, -11.3], [-18.6, -11.4], [-18.6, -8.5], [-7.3, -8.8], [-7.3, -10.2], [8.1, -10.3], [8.2, -8.8], [18.7, -9], [18.7, -11.9], [30, -11.8], [30.3, 10.7], [18.8, 10.9], [18.8, 8.1], [-17.9, 8.3], [-18, 11.6], [-28.8, 11.6]];
  function maja(K) {
    const P = Pliiats(K), maa = maaK(K), r = K.rnd;
    seinad(K, P, RING, (i, W) => {
      const L = W.L; W.r(SOKKEL, 0, L, -3, .7, .06); W.r(VALGE, 0, L, .7, H); W.r(LIIST, -.05, L + .05, 3.6, 3.85, .09); W.r(LIIST, -.2, L + .2, H - .5, H - .25, .2); W.r(LIIST, -.4, L + .4, H - .25, H, .4);
      if (L < 4) return H;
      for (let i = 0; i < L / 5; i++) { const t = .8 + r() * (L - 1.6), y = 1 + r() * (H - 3), w = .4 + r() * .9; W.r(HALL, max(0, t - w), min(L, t + w), y, y + .3 + r() * .8, .012 + i % 3 * .002); }
      for (const t of jaod(L, 3, .5)) { if (abs(W.mid[1] - 8.2) < .3 && abs(W.at(t, 0)[0] - .5) < 1.6) continue; const tume = r() < .16; aken(W, t, 1.2, 1.15, 1.8, LIIST); aken(W, t, 4.5, 1.2, 2.5, LIIST); aken(W, t, 8.1, 1.1, 1.2, LIIST); W.r(LIIST, t - .85, t + .85, 7.2, 7.4, .14); if (tume) { W.r(0x6a5a44, t - .55, t + .55, 1.3, 2.9, .09); W.r(0x55483a, t - .57, t + .57, 1.95, 2.1, .1); } }
      return H;
    });
    katus(P, -18.6, -9, 18.7, 8.2, H, 3.6, PLEKK); katus(P, -29, -11.4, -18, 11.6, H, 3.4, PLEKK, VALGE); katus(P, 18.7, -11.9, 30.2, 10.9, H, 3.4, PLEKK, VALGE);
    for (let i = 0; i < 16; i++) { const x = -16 + r() * 31, t = r() * .75, z = 8.55 - t * 8.55, y = H + 3.6 * t + .07; P.f(ROOSTE, [x, y, z], [x + 1 + r() * 2.5, y, z], [x + 1.4, y + 3.6 * .2, z - 8.55 * .2], [x + .2, y + 3.6 * .2, z - 8.55 * .2]); }
    for (const [x0, x1, z] of [[-29, -18, 11.6], [18.7, 30.2, 10.9]]) { viil(P, x0, x1, z + .02, z - 3, H, 3.4, VALGE, PLEKK, LIIST); const m = sil(K, (x0 + x1) / 2, H + 1.1, z + .06, .45, .45, .05, TUME, 10); m.rotation.x = H2; }
    for (const x of [-23, -10, 10, 24]) { kast(K, x, 12, -1, 1, 2.8, 1, HALL); kast(K, x, 14.8, -1, 1.2, .18, 1.2, SOKKEL); }
    // the portico: six columns from the ground, pediment with a frieze, three steps of attic on top
    const y = maa(.5, 14); K.box(-7.8, -3, 8.2, 8.8, y + .36, 13.6, M(K, SOKKEL), false); K.pind(-7.8, 8.2, 8.8, 13.6, y + .36); astmed(K, -7.8, 8.8, 13.6, 14.3, maa(.5, 14.4), y + .36, 0x9a9488);
    for (const x of [-6.4, -3.64, -.88, 1.88, 4.64, 7.4]) sammas(K, x, 12.7, y + .36, H - .7, .55, VALGE);
    kast(K, .5, H - .7, 10.9, 16.2, .7, 5.4, LIIST); for (let x = -7; x < 8.5; x += .8) kast(K, x, H - .5, 13.65, .35, .32, .04, HALL);
    viil(P, -7.6, 8.6, 13.5, 2, H, 2.6, VALGE, PLEKK, LIIST); for (const [w, h] of [[11, H + 2.6], [8, H + 3.25], [5, H + 3.9]]) kast(K, .5, h, 10.6, w, .65, .7, LIIST); kast(K, .5, H + 1.6, 10.6, 12, 1, .5, VALGE);
    { const W = lai(P, [-1.5, 8.22], [2.5, 8.22]), t = 2; W.r(LIIST, t - 1.2, t + 1.2, y, y + 3.6, .03); W.r(0x5a4434, t - .9, t + .9, y + .36, y + 3.2, .05); W.r(MUST, t - .03, t + .03, y + .36, y + 3.2, .08); for (const s of [-.45, .45]) for (const [a, b] of [[.7, 1.6], [1.9, 2.9]]) W.r(0x6e5642, t + s - .3, t + s + .3, y + a, y + b, .09); W.r(LIIST, t - 1.4, t + 1.4, y + 3.7, y + 3.95, .2); }
    silt(K, 0, .5, y + 4.45, 8.45, 3.2, 0);
    P.lopp();
    K.uks(.5, 8.3, 0, { to: 'saal', label: 'Astu tühja majja', y: y + .36 });
  }
  const kulunud = (K, P, w, d, h, n, c) => { const S = KYLG(w, d); for (let i = 0; i < n; i++) { const [p, q] = S['NEWS'[i % 4]], W = lai(P, p, q), t = .7 + K.rnd() * (W.L - 1.4), y = 1.2 + K.rnd() * (h - 2.2), a = .15 + K.rnd() * .45; W.r(c[i % c.length], t - a, t + a * .6, y, y + a * .8, .011 + i % 4 * .001); } };
  Koht({ id: 'riisipere_mois', nimi: 'Riisipere mõis', x: -25788, z: 34883, a: 3.68, r: 45, kaugus: 450, etak: [517882], takso: [-25796.4, 34869.5, 0.56],
    valis(K) { maja(K); },
    sees: {
      saal: { h: 5.5, tee(K) {
        tuba(K, 14, 10, { h: 5.5, sein: 0xece8dc, porand: 0x8a7a64, porand2: 0x7a6a56, uksed: [['S', 0, null, 'Mine õue'], ['W', 2.5, 'punane', 'Mine punasesse tuppa'], ['E', 2.5, 'roheline', 'Mine rohelisse tuppa']], aknad: [['N', -4.5], ['N', -1.5], ['N', 1.5], ['N', 4.5]], kardin: null, aknakuju: 1 });
        const P = Pliiats(K); kulunud(K, P, 14, 10, 5.5, 26, [0xcfc8b8, 0xa8967a, 0xdcd8cc]); P.lopp();
        for (const x of [-3.8, 3.8]) for (const z of [-2, 1.8]) sammas(K, x, z, 0, 5.5, .34, 0xe4e0d4);
        kroon(K, 0, 0, 5.5, 3.9, 0x9a9488);
        let kaja = 0; teg(K, 'huua', 0, 0, 'Hüüa', () => { const t = ['HALLOOO', 'ON SIIN KEEGI', 'ÕLUT', 'GREEEG'][kaja++ % 4]; mina(K, t, 1.6); hiljem(K, 1.2, () => toast(K, t.toLowerCase() + '...ooo...oo')); hiljem(K, 2.6, () => { if (kaja % 4 == 0) toast(K, 'keegi vastas: mis on'); punkt(K, 'kaja', 50, 'katsetasid kaja'); }); });
        // a piano under a sheet
        const lina = K.lahti(new T.Group()); K.g.add(lina); klaver(K, -4.8, -3.4); K.mesh(K.cyl(.85, 1.15, .7, 8), K.mat(0xe8e6de), -4.8, .9, -3.4, lina); lina.visible = !K.o.lina;
        teg(K, 'lina', -4.8, -1.8, 'Tõmba lina maha', () => { if (K.o.lina) { fx(K, 'pick'); return mina(K, 'PLÕNN. häälest ära'); } K.o.lina = 1; lina.visible = false; fx(K, 'klirin'); mina(K, 'klaver! tolmune'); G(K).add?.(50, 'leidsid klaveri'); });
        teg(K, 'valss', 2, 2.5, 'Tantsi üksi', () => { hoia(K, 2, 2.5, 0, 4, tants); toast(K, 'keegi ei näe. vist'); punkt(K, 'valss', 60, 'tantsisid tühjas saalis'); });
        pink(K, 5.2, -3.8, -.3, 1.6, 0x6a5a48);
        K.valgus(0, 4.2, 0, 0xf4ecdc, 10, 16);
      } },
      punane: { h: 4.4, tee(K) {
        tuba(K, 9, 8, { h: 4.4, sein: 0xa85a48, alus: 0xd8d0c0, uksed: [['E', 2, 'saal', 'Mine saali']], aknad: [['N', -2], ['N', 2], ['W', 0]], kardin: null });
        const P = Pliiats(K); kulunud(K, P, 9, 8, 4.4, 16, [0xd8b8a0, 0x7a4438, 0xe4dccc]); P.f(0xd0d4dc, [-2.6, .012, -1.6], [.2, .012, -1.9], [.6, .012, .4], [-2.2, .012, .8]); P.lopp();
        ahi(K, 3.5, -3, 4.4); nali(K, 'ahi', 3.5, -2, 'Piilu ahju', ['tahm ja üks münt', 'vana piletijupp', 'pime. ja midagi krabistab'], 'ahi', 30, 'piilusid ahju');
        // the painter's ladder, buckets and sign
        for (const x of [-1.9, -1.1]) { kast(K, x, 0, -1, .07, 2.4, .07, 0xc8a060); kast(K, x, 0, -1.8, .07, 2.4, .07, 0xc8a060); } for (let y = .4; y < 2.4; y += .4) kast(K, -1.5, y, -1, .8, .05, .1, 0xc8a060); kast(K, -1.5, 2.4, -1.4, .9, .07, 1, 0xc8a060); K.takista(-1.95, 0, -1.85, -1.05, 2.4, -.95);
        for (const [x, z, c] of [[-.3, -.6, 0xe8e8e8], [0, -1.2, 0x8a3a2a]]) { sil(K, x, 0, z, .2, .17, .35, 0x9aa0a6, 8); sil(K, x, .33, z, .18, .18, .03, c, 8); }
        silt(K, 2, 0, 2.6, -3.95, 1.8, 0);
        teg(K, 'varv', .6, -.8, 'Värvi seina', () => { fx(K, 'pick'); mina(K, ['üks triip. ilus', 'kaks triipu. kunst', 'käed on punased'][(K.o.triip = (K.o.triip || 0) + 1) % 3]); punkt(K, 'varv', 40, 'värvisid mõisa'); });
        K.inimene({ x: 1.6, z: .4, a: -.8, nimi: 'maaler Uku', jutt: ['värvin seda tuba jaanipäevast saati', 'ülemine korrus on kinni, põrand on mõte', 'kui redelit puutud, siis hoiad', 'omanik ütles: kevadel. ei öelnud millisel'], look: { top: 0xe8e4d8, hair: 0x8a6a3a, age: 36 } });
        K.valgus(0, 3.4, 0, 0xffe4c8, 8, 11);
      } },
      roheline: { h: 4.4, tee(K) {
        tuba(K, 9, 8, { h: 4.4, sein: 0x7a9a80, alus: 0xd8d0c0, uksed: [['W', 2, 'saal', 'Mine saali']], aknad: [['N', -2], ['N', 2], ['E', 0]], kardin: null });
        const P = Pliiats(K); kulunud(K, P, 9, 8, 4.4, 14, [0xa8bca8, 0x5a7460, 0xe0dccc]); P.lopp();
        // empty frames and one painted face that watches
        for (const x of [-3.2, 0, 3.2]) { for (const [a, b, w, h] of [[0, -.55, 1.1, .1], [0, .55, 1.1, .1], [-.5, 0, .1, 1.1], [.5, 0, .1, 1.1]]) kast(K, x + a, 2.6 + b - h / 2, -3.95, w, h, .06, KU); }
        const nagu = K.lahti(pilt(K, PORTREE(3), 0, 2.6, -3.94, .95, .95, 0)); nagu.visible = !!K.o.nagu;
        teg(K, 'raam', 0, -2.6, 'Vaata tühja raami', () => { if (!nagu.visible) { nagu.visible = true; K.o.nagu = 1; fx(K, 'klirin'); mina(K, 'ENNE OLI TÜHI'); G(K).add?.(70, 'keegi ilmus raami'); } else mina(K, 'ta vaatab ikka veel'); });
        // the throne
        const tx = -3, tz = -2; kast(K, tx, .42, tz, .8, .12, .7, 0x7a2830); kast(K, tx - .38, .42, tz, .1, 1.3, .7, 0x5a3a22); for (const s of [-.32, .32]) { kast(K, tx, .54, tz + s, .8, .24, .08, KU); for (const a of [-.34, .34]) kast(K, tx + a, 0, tz + s, .08, .42, .08, TU); } kera(K, tx - .38, 1.8, tz, .1, KU); K.takista(tx - .45, 0, tz - .38, tx + .45, .5, tz + .38); K.iste(tx + .05, tz, H2, { h: .52 }); silt(K, 3, -4.45, 2.6, tz, 1.3, H2);
        sil(K, 3.2, 0, 2.6, .35, .28, .6, 0x8a5a3a, 10); sil(K, 3.2, .6, 2.6, .05, .07, 1.2, 0x6a5030, 6); for (let i = 0; i < 6; i++) { const a = i / 6 * PI * 2; kast(K, 3.2 + sin(a) * .45, 1.75, 2.6 + cos(a) * .45, .18, .04, .9, 0x4a7a3a, false, a); } K.ring(3.2, 2.6, .4, 0, 1.8);
        nali(K, 'palm', 2.4, 2, 'Kasta palmi', ['see on plastist', 'palm ütles aitäh. vist', 'mulda pole alates 1919'], 'palm', 30, 'kastsid mõisapalmi', 'gulp');
        K.valgus(0, 3.4, 0, 0xe8f0d8, 8, 11);
      } }
    }, tapp: []
  });
}
