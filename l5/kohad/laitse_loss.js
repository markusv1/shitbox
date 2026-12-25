// Laitse loss: the small limestone castle with a square turreted tower, an eight-sided tower, a garden arcade and a walled yard with a gate; coffee downstairs and a ghost to hunt in the tower. Frame: the middle of the plan, +z the road (N), the yard in the west (+x).
{
  const SILDID = ['LAITSE LOSS', 'LOSSIKOHVIK', 'KUMMITUSI MITTE TOITA', 'KÜLALISTERAAMAT'], MORT = '#958c7a', TOONID = ['#c6bda8', '#b7ae99', '#cfc7b2', '#aea590', '#c0b298'], LISA = null;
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
  // ---- coursed limestone: the second canvas
  let KIVI = null;
  const kivi = K => { if (KIVI) return KIVI; KIVI = K.tex(256, 256, g => { g.fillStyle = MORT; g.fillRect(0, 0, 256, 256); let n = 7; for (let j = 0; j < 8; j++) for (let x = -j % 3 * 17, i = 0; x < 256; i++) { n = (n * 73 + 41) % 251; const w = 34 + n % 34; g.fillStyle = TOONID[(i + j * 3 + n) % TOONID.length]; g.fillRect(x + 2, j * 32 + 2, w - 4, 28); x += w; } }); KIVI.map.wrapS = KIVI.map.wrapT = T.RepeatWrapping; return KIVI; };
  const KOLLANE = 0xc2a46a, PLEKK = 0x71787e, TUME = 0x50565c, VALGE = 0xebe8de, SILL = 0xaaa390, PUNANE = 0x7a2f28, H = 10;
  const RING = [[7, -10], [7, 7], [-12.8, 7], [-18.3, 7], [-31.2, 7], [-31.1, -10], [-21, -10], [-1, -10]];
  function maja(K) {
    const P = Pliiats(K), maa = maaK(K), KV = kivi(K);
    const trim = (W, L, y) => { W.r(KOLLANE, -.1, L + .1, y - .5, y - .12, .12); for (let t = .3; t < L - .3; t += .55) W.r(KOLLANE, t, t + .28, y - .78, y - .5, .1); W.r(SILL, -.25, L + .25, y - .12, y + .08, .3); };
    seinad(K, P, RING, (i, W) => {
      const L = W.L, [mx, mz] = W.mid, kaar = mz < -9.9 && mx > -21 && mx < -1; W.r(SILL, 0, L, -3, 1.7, .08); W.r(KV, 0, L, 1.7, H); trim(W, L, H); if (L < 4) return H;
      for (const t of jaod(L, 3.3, .5)) { const x = W.at(t, 0)[0]; if (mz > 6.9 && x > -19 && x < -12) continue; W.r(VALGE, t - .5, t + .5, .5, 1.3, .1); W.r(KLAAS, t - .42, t + .42, .58, 1.22, .11); if (!kaar) aken(W, t, 2.5, 1.15, 2.5, VALGE, 2, VALGE, .04); aken(W, t, 6.3, 1.15, 2.4, VALGE, 2, VALGE, .04); }
      return H;
    });
    // the mansard roof with its little pointed dormers, chimneys
    const mansard = (x0, x1, z0, z1, y) => { const a = [x0 - .2, z0 - .2], b = [x1 + .2, z0 - .2], c = [x1 + .2, z1 + .2], d = [x0 - .2, z1 + .2], e = [x0 + 1.3, z0 + 1.3], f = [x1 - 1.3, z0 + 1.3], g = [x1 - 1.3, z1 - 1.3], h = [x0 + 1.3, z1 - 1.3], Y = y + 3.2, q = (p, r, s, t) => P.f(PLEKK, [p[0], y, p[1]], [r[0], y, r[1]], [s[0], Y, s[1]], [t[0], Y, t[1]]); q(d, c, g, h); q(c, b, f, g); q(b, a, e, f); q(a, d, h, e); P.f(TUME, [h[0], Y, h[1]], [g[0], Y, g[1]], [f[0], Y, f[1]], [e[0], Y, e[1]]); };
    mansard(-21, 7, -10, 7, H); mansard(-31.2, -21, -10.1, 7.1, H + .1);
    const luuk = (x, z, s) => { const y = H + .5; kast(K, x, y, z - s * .4, 1, 1.3, .9, VALGE); P.f(PUNANE, [x - .75 * s, y + 1.2, z + s * .07], [x + .75 * s, y + 1.2, z + s * .07], [x, y + 2.3, z + s * .07]); P.f(KLAAS, [x - .3 * s, y + .2, z + s * .06], [x + .3 * s, y + .2, z + s * .06], [x + .3 * s, y + 1, z + s * .06], [x, y + 1.35, z + s * .06], [x - .3 * s, y + 1, z + s * .06]); };
    for (const x of [-28, -23, -9, -5, -1]) luuk(x, 6.8, 1); for (const x of [-27, -17, -11, -5]) luuk(x, -9.8, -1);
    for (const [x, z] of [[-25, -2], [-15, -2], [-6, 2]]) { kast(K, x, 13, z, .8, 2.2, .8, KOLLANE); kast(K, x, 15.2, z, 1, .2, 1, SILL); }
    // battlements round a polygon at height y
    const sakmed = (pts, y) => pts.forEach((p, i) => { const W = lai(P, p, pts[(i + 1) % pts.length]), L = W.L, n = max(2, round(L / 1.1)); W.r(KOLLANE, -.15, L + .15, y - .9, y, .25); for (let t = .2; t < L - .2; t += .5) W.r(SILL, t, t + .22, y - 1.15, y - .9, .2); for (let j = 0; j < n; j++) { const a = j * L / n + .08, b = a + L / n * .55; W.r(KOLLANE, a, b, y, y + .75, .25); W.r(KOLLANE, b, a, y, y + .75, -.05); W.r(SILL, a - .04, b + .04, y + .75, y + .9, .28); } });
    // the square tower with four pinnacles and the flag
    { const x0 = .6, x1 = 6.4, z0 = -3.4, z1 = 2.4, y = 19.5, r = [[x0, z1], [x1, z1], [x1, z0], [x0, z0]];
      r.forEach((p, i) => { const W = lai(P, p, r[(i + 1) % 4]); W.r(KV, 0, W.L, H, y); W.r(KOLLANE, -.1, W.L + .1, 15.2, 15.6, .1); for (const t of [W.L / 2 - 1, W.L / 2 + 1]) aken(W, t, 16.2, .9, 2.2, VALGE, 2, VALGE, .04); W.kaar(VALGE, W.L / 2, 1.3, 12.6, 13.4, 1, .04); W.kaar(KLAAS, W.L / 2, 1, 12.8, 13.4, 1, .06); });
      sakmed(r, y); P.f(TUME, [x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0]);
      for (const [x, z] of r) { sil(K, x, y - 1.4, z, .55, .3, 1.4, KOLLANE, 8); sil(K, x, y, z, .55, .55, 2.6, KOLLANE, 8); sil(K, x, y + 2.6, z, .68, .68, .2, PUNANE, 8); sil(K, x, y + 2.8, z, 0, .6, 1.9, TUME, 8); }
      sil(K, 3.5, y, -.5, .05, .08, 7, VALGE, 6); for (const [dy, c] of [[0, 0x2a4a9a], [.32, 0xc8a020], [.64, 0xa83a2a]]) kast(K, 4.3, y + 6.6 - dy, -.5, 1.5, .32, .03, c); }
    // the eight-sided tower on the garden side
    { const TX = 3, TZ = -10.2, R = 4.2, y = 16, r = Array.from({ length: 8 }, (_, i) => { const a = (i + .5) / 8 * PI * 2; return [TX + sin(a) * R, TZ + cos(a) * R]; });
      r.forEach((p, i) => { const W = lai(P, p, r[(i + 1) % 8]), t = W.L / 2; W.r(SILL, 0, W.L, -3, 1.7, .08); W.r(KV, 0, W.L, 1.7, y); W.r(SILL, -.1, W.L + .1, 1.7, 1.95, .14); for (const h of [2.8, 7.3, 11.8]) aken(W, t, h, 1.2, 2.5, VALGE, 2, VALGE, .04); P.f(TUME, [TX, y, TZ], W.at(0, y, 0), W.at(W.L, y, 0)); });
      sakmed(r, y); K.ring(TX, TZ, R - .2, -3, y); for (let i = 0; i < 16; i++) { const a = i / 16 * PI * 2; kast(K, TX + sin(a) * 3.6, y + .2, TZ + cos(a) * 3.6, .07, 1.7, .07, MUST); kast(K, TX + sin(a + PI / 16) * 3.55, y + 1.85, TZ + cos(a + PI / 16) * 3.55, 1.45, .07, .07, MUST, false, a + PI / 16); } }
    // the arcade on the garden side: five pointed arches and a balcony rail
    { const W = lai(P, [-1, -10.05], [-21, -10.05]); W.r(KOLLANE, 0, 20, 1.7, 5.9, .04); for (let i = 0; i < 5; i++) { const t = 2 + i * 4; W.kaar(SILL, t, 3.5, 2, 3.4, 2, .07); W.kaar(0x3a342c, t, 3, 2.1, 3.3, 2, .09); W.kaar(VALGE, t, 1.6, 2.2, 3.4, 1, .11); W.kaar(KLAAS, t, 1.3, 2.3, 3.4, 1, .13); W.r(VALGE, t - .03, t + .03, 2.3, 4, .15); }
      for (let i = 0; i <= 5; i++) { const c = W.at(i * 4, 0, .5); sil(K, c[0], 2, c[2], .14, .18, 2.4, 0x8a5a48, 8); K.ring(c[0], c[2], .2, 0, 4.4); } W.r(SILL, -.1, 20.1, 1.8, 2.05, .75); for (let t = .2; t < 20; t += .45) W.r(VALGE, t, t + .14, 2.05, 2.85, .5); W.r(VALGE, 0, 20, 2.85, 3, .52); W.r(SILL, -.1, 20.1, 5.9, 6.2, .5); }
    // the porch by the road: arched door, three-part window, a balcony on top
    { const x0 = -18.5, x1 = -12.8, z1 = 12, y = maa(-15.6, 13.5), r = [[x0, 7], [x0, z1], [x1, z1], [x1, 7]];
      seinad(K, P, r, (i, W) => { if (W.mid[1] < 7.2) return 5; W.r(SILL, 0, W.L, -3, 1, .06); W.r(KV, 0, W.L, 1, 5); trim(W, W.L, 5.3); for (let t = .25; t < W.L - .2; t += .6) { W.r(TUME, t, t + .3, 5.5, 6.2, -.05); W.r(TUME, t + .3, t, 5.5, 6.2, -.1); } W.r(TUME, -.1, W.L + .1, 6.2, 6.35, -.02);
          if (abs(W.mid[1] - z1) > .2) { W.kaar(VALGE, W.L / 2, 2.8, 1.6, 2.8, 1, .04); W.kaar(KLAAS, W.L / 2, 2.4, 1.75, 2.8, 1, .06); for (const s of [-.45, .45]) W.r(VALGE, W.L / 2 + s - .05, W.L / 2 + s + .05, 1.75, 3.9, .09); } return 5; });
      P.f(TUME, [x0, 5.3, z1], [x1, 5.3, z1], [x1, 5.3, 7], [x0, 5.3, 7]);
      const W = lai(P, [x0, z1 + .06], [x1, z1 + .06]), t = 2.85; W.kaar(KOLLANE, t, 2.7, y - .2, y + 2.2, 2, .02); W.kaar(TU, t, 2.1, y, y + 2.2, 2, .04); W.r(MUST, t - .03, t + .03, y, y + 3.2, .07); for (const s of [-.5, .5]) W.r(PU, t + s - .34, t + s + .34, y + .3, y + 2.1, .06);
      silt(K, 0, -15.65, y + 4.3, z1 + .3, 2.8, 0); for (const x of [-17.9, -13.4]) { kast(K, x, y + 2, z1 + .2, .3, .45, .3, K.mat(0xffd890, { emissive: 0x7a5a20 })); kast(K, x, y + 2.45, z1 + .2, .4, .1, .4, MUST); }
      K.uks(-15.65, z1 + .1, 0, { to: 'kohvik', label: 'Astu lossi', y }); }
    // the walled yard: the gate with its open doors, the little round turret, a low house inside
    const myyr = (x0, z0, x1, z1, h) => { const L = hypot(x1 - x0, z1 - z0), a = atan2(-(z1 - z0), x1 - x0), mx = (x0 + x1) / 2, mz = (z0 + z1) / 2, y = min(maa(x0, z0), maa(x1, z1), maa(mx, mz)); K.kastR(mx, mz, a, L / 2, .35, y - 1, maa(mx, mz) + h, KV, true); K.kastR(mx, mz, a, L / 2 + .05, .45, maa(mx, mz) + h, maa(mx, mz) + h + .18, K.mat(SILL), false); };
    myyr(7.2, 8, 11.6, 8, 4); myyr(17.4, 8, 25, 8, 3.8); myyr(25, 8, 25, -4, 3.8); myyr(25, -4, 25, -17.5, 3.8); myyr(25, -17.5, 8, -17.5, 3.4);
    { const g = maa(14.5, 8), W = lai(P, [11.6, 8.36], [17.4, 8.36]), V = lai(P, [17.4, 7.64], [11.6, 7.64]); for (const Q of [W, V]) { for (let k = 0; k < 10; k++) { const a = 1 + k * .38, b = a + .38, f = t => g + 2.7 + sqrt(max(0, 1.9 * 1.9 - (t - 2.9) ** 2)) * .8; P.f(KV, Q.at(a, f(a)), Q.at(b, f(b)), Q.at(b, g + 4.8), Q.at(a, g + 4.8)); } Q.r(KV, 0, 1, g - .5, g + 4.8); Q.r(KV, 4.8, 5.8, g - .5, g + 4.8); Q.r(SILL, -.05, 5.85, g + 4.8, g + 5, .08); }
      for (const x of [12.1, 16.9]) K.takista(x - .5, g - 1, 7.6, x + .5, g + 4.8, 8.4);
      for (const s of [-1, 1]) { kast(K, 14.5 + s * 2.35, g, 9.25, .14, 3.2, 1.75, 0x4a2a1c, true); for (const h of [.5, 2.4]) kast(K, 14.5 + s * 2.35, g + h, 9.25, .18, .14, 1.75, MUST); } }
    { const g = maa(8.2, 9), r = Array.from({ length: 8 }, (_, i) => { const a = (i + .5) / 8 * PI * 2; return [8.2 + sin(a) * 1.7, 8.2 + cos(a) * 1.7]; }); r.forEach((p, i) => { const W = lai(P, p, r[(i + 1) % 8]); W.r(KV, 0, W.L, -2, g + 5.6); if (i % 2 == 0) aken(W, W.L / 2, g + 1.6, .35, 1, VALGE); P.f(TUME, [8.2, g + 5.6, 8.2], W.at(0, g + 5.6), W.at(W.L, g + 5.6)); }); sakmed(r, g + 5.6); K.ring(8.2, 8.2, 1.6, -2, g + 6); }
    { const g = maa(21.5, -9), r = [[19, -2], [24.6, -2], [24.6, -16.5], [19, -16.5]]; seinad(K, P, r, (i, W) => { W.r(KV, 0, W.L, g - 2, g + 3); for (const t of jaod(W.L, 3.4)) aken(W, t, g + 1, .9, 1.2, VALGE); return g + 3; }); katus(P, 19, -16.5, 24.6, -2, g + 3, 1.8, TUME, KV); }
    { const g = maa(14, -4); tynn(K, 17.6, -12, maa(17.6, -12)); kast(K, 14, g, -4, 1.6, .7, 1.6, SILL, true); sil(K, 14, g + .7, -4, .55, .55, .12, TUME, 10); for (const s of [-.7, .7]) kast(K, 14 + s, g + .7, -4, .12, 1.4, .12, TU); kast(K, 14, g + 2.1, -4, 1.9, .14, .9, PUNANE); }
    P.lopp();
    nali(K, 'kaev', 14, -2.6, 'Vaata kaevu', ['all on pime', 'kaja ütles sinu nime', 'münt kukkus. kaks sekundit', 'seal on keegi... konn'], 'kaev', 40, 'vaatasid lossikaevu', 'gulp', { y: maa(14, -2.6) });
  }
  Koht({ id: 'laitse_loss', nimi: 'Laitse loss', x: -19855, z: 25925, a: 2.84, r: 40, kaugus: 450, etak: [625238], takso: [-19833.6, 25907.6, -0.89],
    valis(K) { maja(K); },
    sees: {
      kohvik: { h: 4.2, tee(K) {
        tuba(K, 10, 8.5, { h: 4.2, sein: 0xa83a32, alus: 0x4a2c18, porand: 0x6a4428, porand2: 0x58381f, lagi: 0xd8c8a8, liist: 0x5a3a22, uksed: [['S', 0, null, 'Mine õue'], ['W', -1.8, 'torn', 'Mine torni']], aknad: [['S', -3], ['S', 3], ['E', 2.2]], kardin: 0x2a3a2a, aknakuju: 2 });
        const P = Pliiats(K); for (let x = -3.75; x <= 3.75; x += 2.5) P.f(0x5a3a22, [x - .12, 4.18, -4.25], [x + .12, 4.18, -4.25], [x + .12, 4.18, 4.25], [x - .12, 4.18, 4.25]); for (let z = -2; z <= 2; z += 2) P.f(0x6a4428, [-5, 4.175, z - .12], [5, 4.175, z - .12], [5, 4.175, z + .12], [-5, 4.175, z + .12]); P.lopp();
        kroon(K, 0, 0, 4.2, 3.2, 0x2a2420);
        K.asi('baarilett', 1.6, -2.3, 0, { w: 3.4 }); K.asi('kohvimasin', .5, -2.35, 0, { y: 1.12 }); K.asi('pudeliriiul', 1.6, -4, 0, { w: 2.4 }); silt(K, 1, 1.6, 2.9, -4.2, 2.6, 0); kast(K, 2.6, 1.1, -2.3, .5, .05, .35, 0xf4f0e4); kera(K, 2.6, 1.22, -2.3, .14, 0x8a4a20, 1.4, .7, 1);
        const pr = K.inimene({ x: 1.6, z: -3.2, a: 0, nimi: 'lossiproua Vaike', jutt: ['kohv on kange, kummitus on arg', 'torni ukse jätan lahti, tema niikuinii ei kasuta', 'ta võtab ainult lusikaid. kolm tükki juba', 'öösel kolm käib klaver. meil pole klaverit'], look: { top: 0x2a1a3a, hair: 0x1c1a18, age: 51, female: 1 } });
        teg(K, 'kohv', 1, -1.3, 'Joo kohvi (2 €)', () => { if (!maksa(K, 2)) return; fx(K, 'gulp'); jook(K, -8); mina(K, 'nüüd näen vaime selgelt'); punkt(K, 'kohv', 40, 'jõid lossikohvi'); });
        teg(K, 'kook', 2.6, -1.3, 'Söö kooki (3 €)', () => { if (!maksa(K, 3)) return; fx(K, 'gulp'); mina(K, 'lusikas kadus käest'); punkt(K, 'kook', 60, 'sõid lossikooki'); });
        K.asi('kamin', -4.4, .8, H2);
        // the suit of armour
        { const x = -4.3, z = -3.4, C = 0x9aa4ac; kast(K, x, 0, z, .8, .12, .8, TU); for (const s of [-.13, .13]) sil(K, x + s, .12, z, .09, .11, .8, C, 8); kast(K, x, .9, z, .55, .65, .3, C); for (const s of [-.37, .37]) { sil(K, x + s, .85, z, .07, .08, .65, C, 6); kera(K, x + s, 1.5, z, .13, C); } kera(K, x, 1.75, z, .18, C); kast(K, x, 1.73, z + .15, .26, .04, .05, MUST); kera(K, x, 1.98, z, .09, 0xa83a2a, .7, 1.3, 1.6); sil(K, x + .46, .12, z + .1, .025, .025, 2, TU, 5); sil(K, x + .46, 2.12, z + .1, 0, .08, .3, C, 6); K.ring(x, z, .5, 0, 2); }
        nali(K, 'ruu', -3.4, -2.8, 'Koputa rüüd', ['KÕMM. tühi', 'seest vastati: kinni', 'kiiver pööras natuke', 'see vajab õli'], 'ruu', 40, 'koputasid rüütlit', 'klirin');
        for (const [x, z] of [[-1.8, 1.6], [2.8, 1.8]]) { laud(K, x, z, 1.1, 1.1, 0x4a2c18); tool(K, x - .95, z, H2, 0x6a2a24); tool(K, x + .95, z, -H2, 0x6a2a24); kyynal(K, x, .77, z); }
        silt(K, 3, 4.95, 2.1, 0, 1.6, -H2); laud(K, 4.5, 0, .6, 1, 0x4a2c18); kast(K, 4.5, .77, 0, .35, .06, .5, 0xf0e8d0);
        teg(K, 'raamat', 3.6, 0, 'Kirjuta raamatusse', () => { fx(K, 'pick'); mina(K, ['olin siin. vaimu ei näinud', 'kohv 10 punkti', 'keegi on juba kirjutanud: UUU'][(K.o.raamat = (K.o.raamat || 0) + 1) % 3]); punkt(K, 'raamat', 30, 'jätsid jälje'); });
        K.valgus(0, 3.3, 0, 0xffc880, 9, 12);
      } },
      torn: { h: 6, tee(K) {
        const KV = kivi(K);
        tuba(K, 8, 8, { h: 6, sein: KV, alus: null, liist: 0x6a6458, porand: 0x4a3a2a, porand2: 0x3e3022, lagi: 0x3a2a1a, uksed: [['E', 1.8, 'kohvik', 'Mine alla kohvikusse']], aknad: [['N', -1.8], ['N', 1.8], ['W', 0]], kardin: null, aknakuju: 2 });
        for (const y of [4.6]) { kast(K, 0, y, -3.7, 8, .18, .25, TU); kast(K, 0, y, 3.7, 8, .18, .25, TU); kast(K, -3.7, y, 0, .25, .18, 8, TU); }
        kast(K, -3.2, 0, -3.1, .9, .7, 1.4, 0x4a2a18, true); for (const z of [-3.6, -2.6]) kast(K, -3.2, 0, z, .94, .73, .1, MUST); for (const [x, z] of [[3.4, -3.4], [-3.4, 3.4]]) { sil(K, x, 0, z, .06, .2, 1.3, MUST, 6); kyynal(K, x, 1.3, z); K.ring(x, z, .2, 0, 1.5); }
        pilt(K, PORTREE(0), 0, 2.6, -3.95, 1.3, 1.3, 0); silt(K, 2, 0, 3.7, -3.94, 2, 0);
        // the ghost: a sheet that floats from corner to corner
        const KOHAD = [[2.6, -2.4], [-2.4, 2.4], [2.6, 2.8], [-1.8, -1.8], [0, .4]], vaim = K.lahti(new T.Group()), V = K.mat(0xe4eefa, { emissive: 0x506478, transparent: true, opacity: .62 }); K.g.add(vaim);
        K.mesh(K.cyl(.22, .5, 1.1, 9), V, 0, .55, 0, vaim); K.mesh(K.sph(.26, 9, 7), V, 0, 1.2, 0, vaim); for (const s of [-.09, .09]) K.mesh(K.sph(.045, 6, 4), K.mat(0x14181e), s, 1.25, .23, vaim); for (const s of [-.33, .33]) K.mesh(K.sph(.13, 6, 4), V, s, .85, .05, vaim);
        let koht = floor(K.rnd() * 4), peidus = 0, silm = 0; vaim.position.set(KOHAD[koht][0], .4, KOHAD[koht][1]); vaim.visible = false;
        K.tick((dt, t) => { if (peidus > 0) { peidus -= dt; return; } const [x, z] = KOHAD[koht], p = vaim.position; p.x += (x - p.x) * min(1, dt * .8); p.z += (z - p.z) * min(1, dt * .8); p.y = .45 + sin(t * 1.6) * .15; vaim.rotation.y = atan2(-p.x, 4 - p.z); vaim.visible = silm > 0; });
        KOHAD.forEach(([x, z], i) => K.tegu({ id: 'vaim' + i, x, z, r: 1.3, on: () => i == koht && silm && peidus <= 0, label: 'Püüa kummitust', fn: () => { const n = K.o.vaim = (K.o.vaim || 0) + 1; fx(K, 'klirin'); toast(K, ['UUUH. ta libises käest', 'käed olid jahedad', 'see oli voodilina. vist', 'ta itsitas'][n % 4]); koht = (koht + 1 + floor(K.rnd() * 3)) % 5; vaim.visible = false; peidus = 1.5; if (n == 3) G(K).add?.(150, 'jahtisid lossi vaimu'); else if (n < 3) toast(K, 'püütud ' + n + '/3'); } }));
        teg(K, 'mootur', 0, 2.2, 'Mõõda kummitust', () => { if (!silm) { silm = 1; fx(K, 'pick'); return mina(K, 'piiksub... seal ta on!'); } const [x, z] = KOHAD[koht]; fx(K, 'pick'); mina(K, ['piiks. ' + (x < 0 ? 'vasakul' : 'paremal'), 'piiks piiks. ' + (z < 0 ? 'tagaseinas' : 'ukse pool')][(silm++) % 2]); });
        nali(K, 'kirst', -2.1, -3.1, 'Ava kirst', ['kolm lusikat!', 'vana rüütli sokk', 'kiri: ära otsi mind'], 'kirst', 40, 'leidsid lusikad', 'klirin');
        K.valgus(0, 4, 0, 0x8fa8d8, 7, 11); K.valgus(3, 1.8, -3, 0xffa850, 4, 6);
      } }
    }, tapp: []
  });
}
