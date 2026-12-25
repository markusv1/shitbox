// Saku mõis: the cream classicist house with its four columns and pediment on a high terrace, the great arched end windows and the grey roof; a party in the hall and beer in the vaulted cellar. Frame: the middle of the plan, +z the front (SE).
{
  const SILDID = ['SAKU MÕIS', 'MÕISA KELDER', 'PIDU', 'ÕLUT EI MAKSA VALADA'], LISA = null;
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
  const KREEM = 0xf6ecc6, VALGE = 0xfbf9f0, ALUS = 0xd6d0bc, KATUS = 0x87939b, MURA = 0x9b8f7a, Y1 = 2.2, H = 9.4;
  const RING = [[23.5, -10.2], [23.4, 9.9], [-23.3, 9.9], [-23.1, -10.6], [-6.2, -10.5], [-6.1, -13], [6.6, -12.8], [6.4, -10.3]];
  function maja(K) {
    const P = Pliiats(K), maa = maaK(K);
    seinad(K, P, RING, (i, W) => {
      const L = W.L; W.r(ALUS, 0, L, -3, Y1, .05); W.r(KREEM, 0, L, Y1, H); W.r(VALGE, -.1, L + .1, Y1 - .1, Y1 + .15, .14); W.r(VALGE, -.1, L + .1, 6, 6.55, .09); W.r(VALGE, -.2, L + .2, H - .55, H - .25, .2); W.r(VALGE, -.4, L + .4, H - .25, H, .42);
      if (L < 4) return H;
      for (let t = .5; t < L - .3; t += .7) W.r(VALGE, t, t + .25, H - .75, H - .55, .24);
      const front = abs(W.mid[1] - 9.9) < .2, l = jaod(L, 3.1, front ? .4 : .7);
      for (const t of l) { const x = W.at(t, 0)[0]; if (front && (abs(x) < 9 || abs(abs(x) - 17) < 3.6)) continue; aken(W, t, .6, 1.2, .8, VALGE); aken(W, t, 3, 1.25, 2.4, VALGE); aken(W, t, 7, 1.15, 1.1, VALGE); }
      return H;
    });
    // the two great arched bays with half columns
    for (const x of [-17, 17]) { const W = lai(P, [x - 3.5, 9.95], [x + 3.5, 9.95]); W.kaar(VALGE, 3.5, 6.2, 6.4, 6, 1, .1); W.kaar(KREEM, 3.5, 5.6, 6.5, 6, 1, .12); W.kaar(KLAAS, 3.5, 2, 6.5, 7.6, 1, .14); for (const s of [-1.8, 1.8]) W.kaar(KLAAS, 3.5 + s, 1, 6.5, 6.9, 1, .14);
      for (const s of [-1.9, 0, 1.9]) aken(W, 3.5 + s, 3, 1.25, 2.9, VALGE, 0, VALGE, .08); W.r(VALGE, .2, 6.8, 6, 6.5, .22); for (const s of [-2.85, -.95, .95, 2.85]) sil(K, x + s, Y1 + .4, 10.25, .2, .24, 3.4, VALGE, 8);
      for (const s of [-1.9, 0, 1.9]) aken(W, 3.5 + s, .6, 1.2, .8, VALGE); }
    katus(P, -23.3, -10.6, 23.5, 9.9, H, 3.4, KATUS); P.f(KATUS, [-6.2, H + .1, -13.2], [-6.2, H + 1.6, -9], [6.6, H + 1.6, -9], [6.6, H + .1, -13.1]);
    for (const [x, z] of [[-14, -.3], [-5, -.3], [5, -.3], [14, -.3]]) kast(K, x, 11, z, .9, 2.9, .9, ALUS);
    // the portico: rubble terrace, the stair, four columns, the pediment, the door under a half round window
    for (const s of [-1, 1]) { K.box(s * 2.6, -3, 9.9, s * 9, Y1, 12.8, M(K, MURA), false); K.takista(s * 2.6, -3, 9.9, s * 9, Y1 - .1, 12.8); K.box(s * 2.6, Y1, 12.5, s * 8.9, Y1 + .12, 12.85, M(K, VALGE), false); for (let x = 2.8; x < 8.9; x += .45) kast(K, s * x, Y1, 12.7, .05, 1, .05, MUST); kast(K, s * 5.8, Y1 + 1, 12.7, 6.2, .06, .08, MUST); K.takista(s * 2.6, Y1, 12.55, s * 9, Y1 + 1.1, 12.85); kast(K, s * 8.95, Y1 + 1, 11.3, .08, .06, 2.8, MUST); K.takista(s * 8.8, Y1, 9.9, s * 9.1, Y1 + 1.1, 12.85);
      K.takista(s * 2.55, -1, 12.8, s * 2.95, Y1 + .4, 17); P.f(MURA, [s * 2.6, -1, 12.8], [s * 2.6, Y1 + .4, 12.8], [s * 2.6, maa(s * 2.6, 17) + .3, 17], [s * 2.6, -1, 17]); P.f(MURA, [s * 2.6, -1, 17], [s * 2.6, maa(s * 2.6, 17) + .3, 17], [s * 2.6, Y1 + .4, 12.8], [s * 2.6, -1, 12.8]); }
    K.pind(-8.8, 9.9, 8.8, 12.5, Y1); K.pind(-2.6, 12.5, 2.6, 12.8, Y1); astmed(K, -2.55, 2.55, 12.8, 16.8, maa(0, 17), Y1, 0xc4beb0);
    for (const x of [-7, -2.7, 2.7, 7]) sammas(K, x, 11.9, Y1, H - .55, .48, VALGE);
    kast(K, 0, H - .55, 11.2, 15.6, .55, 2.4, VALGE); viil(P, -7.8, 7.8, 12.4, 6, H, 3, KREEM, KATUS, VALGE);
    { const W = lai(P, [-4, 9.98], [4, 9.98]); W.kaar(VALGE, 4, 4.2, 6, 6.1, 1, .02); W.kaar(KLAAS, 4, 3.6, 6.15, 6.15, 1, .04); for (const s of [-.9, 0, .9]) W.r(VALGE, 4 + s - .05, 4 + s + .05, 6.1, 7.7, .07); W.r(VALGE, 2.4, 5.6, Y1, 5.6, .05); W.r(0xd9d6cc, 3.1, 4.9, Y1, 5, .08); W.r(MUST, 3.97, 4.03, Y1, 5, .1); for (const s of [-.45, .45]) for (const [a, b] of [[.3, 1.2], [1.5, 2.4]]) W.r(VALGE, 4 + s - .3, 4 + s + .3, Y1 + a, Y1 + b, .1); for (const s of [-2.6, 2.6]) aken(W, 4 + s, 3, 1.2, 2.4, VALGE); }
    silt(K, 0, 0, 5.75, 10.05, 2.8, 0);
    for (const s of [-4.2, 4.2]) { const g = maa(s, 18); sil(K, s, g, 18, .28, .4, .7, VALGE, 8); kera(K, s, g + .95, 18, .36, 0x3f6034); K.ring(s, 18, .4, g, g + 1.2); }
    P.lopp();
    K.uks(0, 10.05, 0, { to: 'saal', label: 'Astu peole', y: Y1 });
  }
  Koht({ id: 'saku_mois', nimi: 'Saku mõis', x: -4018, z: 14390, a: .70, r: 40, kaugus: 450, etak: [555726], takso: [-4003.5, 14407.3, -2.44],
    valis(K) { maja(K); },
    sees: {
      saal: { h: 4.8, tee(K) {
        tuba(K, 12, 10, { h: 4.8, sein: 0xe8d8a8, porand: 0x9a7040, porand2: 0x80582f, uksed: [['S', 0, null, 'Mine õue'], ['W', 2.5, 'kelder', 'Mine keldrisse']], aknad: [['S', -3.6], ['S', 3.6], ['E', -2.5], ['E', 2]], kardin: 0x2f5a4a, aknakuju: 1 });
        const P = Pliiats(K); for (let x = -4.5; x <= 4.5; x += 1.5) P.f(KU, [x - .03, 4.79, -5], [x + .03, 4.79, -5], [x + .03, 4.79, 5], [x - .03, 4.79, 5]); for (let z = -3.75; z <= 3.75; z += 1.5) P.f(KU, [-6, 4.788, z - .03], [6, 4.788, z - .03], [6, 4.788, z + .03], [-6, 4.788, z + .03]);
        for (const x of [-3.6, 3.6]) { const W = lai(P, [-6, -5], [6, -5]); W.r(0xfbf9f0, x + 6 - .2, x + 6 + .2, 0, 4.3, .1); W.r(KU, x + 6 - .3, x + 6 + .3, 4.1, 4.3, .12); }
        P.lopp();
        kroon(K, -2.4, 0, 4.8, 3.6); kroon(K, 2.4, 0, 4.8, 3.6); pilt(K, PORTREE(1), -1.6, 2.6, -4.95, 1.2, 1.2, 0); pilt(K, PORTREE(0), 1.6, 2.6, -4.95, 1.2, 1.2, 0); silt(K, 2, 0, 3.8, -4.95, 1.4, 0);
        // the musician, the dancers, the punch table
        klaver(K, 4.2, -3.4); const pill = K.inimene({ x: 4.2, z: -4.55, a: 0, nimi: 'klaverimees Jaan', jutt: ['soovilugu maksab kaks eurot', 'ma oskan kolme lugu. kõiki korraga', 'su sõbra laulu ma ei mängi'], look: { top: 0x14141a, hair: 0x3a2a1a, age: 44 } });
        let tantsib = 0; const paar = [[-1.2, -.6, .5, 0x8a2a48, 1, 'daam Liisa'], [.6, -1.4, -2, 0x2a3a5a, 0, 'kavaler Mart']].map(([x, z, a, top, f, nimi]) => K.inimene({ x, z, a, pose: 'tantsib', nimi, jutt: ['tantsi või lahku', 'see on kolmas valss järjest', 'mu kingad on kellegi teise omad'], look: { top, hair: f ? 0xc89a4a : 0x2a1a10, age: 30, female: f } }));
        teg(K, 'lugu', 4.2, -2, 'Telli lugu (2 €)', () => { if (!maksa(K, 2)) return; tantsib++; fx(K, 'pick'); G(K).say?.(pill, ['valss!', 'polka! eest ära', 'see on see aeglane'][tantsib % 3], 2.4); punkt(K, 'lugu', 40, 'tellisid loo'); });
        teg(K, 'tants', 0, 1, 'Tantsi', () => { hoia(K, 0, 1, 0, 4.5, tants, 0, () => mina(K, 'pea käib ringi')); toast(K, 'ÜKS KAKS KOLM'); punkt(K, 'tants', 80, 'tantsisid mõisasaalis'); });
        laud(K, -4.4, -3, 1.4, 1, PU, 0xf6f2e8); sil(K, -4.4, .77, -3, .28, .2, .28, 0xc8ced2, 10); sil(K, -4.4, 1.0, -3, .25, .25, .04, 0xa83a4a, 10); for (let i = 0; i < 4; i++) sil(K, -4.95 + i * .28, .77, -2.65, .045, .03, .14, 0xdfe8f0, 6);
        teg(K, 'puns', -4.4, -1.8, 'Võta klaas punši', () => { fx(K, 'gulp'); jook(K, 8); mina(K, 'keegi on siia viina valanud'); punkt(K, 'puns', 40, 'jõid punši'); });
        pink(K, -5.4, 2, H2, 2, 0x7a2830); pink(K, 5.4, 3.4, -H2, 1.8, 0x7a2830);
        K.valgus(-2.4, 3.8, 0, 0xffe0a8, 8, 12); K.valgus(2.4, 3.8, 0, 0xffe0a8, 8, 12);
      } },
      kelder: { h: 3.2, tee(K) {
        tuba(K, 9, 9, { h: 3.2, sein: 0x9a5a44, alus: 0x8a8478, porand: 0x6a645a, porand2: 0x5a554c, lagi: 0x8a4a38, liist: 0x7a4a38, uksed: [['E', 2.5, 'saal', 'Mine üles peole']], kardin: null });
        // the vaults: brick ribs
        const P = Pliiats(K); for (const z of [-3, 0, 3]) { const y = x => 1.7 + 1.45 * sqrt(max(0, 1 - (x / 4.5) ** 2)); for (let i = 0; i < 14; i++) { const a = -4.5 + i / 14 * 9, b = a + 9 / 14, c = i % 2 ? 0xa8624a : 0x93503c; P.f(c, [a, y(a), z + .25], [b, y(b), z + .25], [b, 3.2, z + .25], [a, 3.2, z + .25]); P.f(c, [b, y(b), z - .25], [a, y(a), z - .25], [a, 3.2, z - .25], [b, 3.2, z - .25]); P.f(0x7a3a2a, [a, y(a), z - .25], [b, y(b), z - .25], [b, y(b), z + .25], [a, y(a), z + .25]); } }
        P.lopp();
        for (const x of [-3, -1.8, -.6]) tynn(K, x, -3.9); tynn(K, -2.4, -3.9, .95, .4); tynn(K, -1.2, -3.9, .95, .4); tynn(K, 3.9, -3.9); tynn(K, 3.9, -2.9); silt(K, 1, 1.4, 2.2, -4.45, 2.2, 0); silt(K, 3, -4.45, 2, 0, 2, H2);
        laud(K, 1.4, -2.4, 2.4, .7, 0x6a4a30); for (const [x, c] of [[.6, 0xe8b040], [1.4, 0x9a5a20], [2.2, 0x2a1408]]) { sil(K, x, .77, -2.4, .07, .06, .18, c, 8); sil(K, x, .95, -2.4, .075, .075, .04, 0xf4f0e0, 8); }
        K.inimene({ x: 1.4, z: -3.3, a: 0, nimi: 'keldrimeister Ain', jutt: ['kolm sorti: hele, tume, ja see', 'tünnid on täis. enamasti', 'proovi enne, kirud pärast', 'siin keldris on alati kaheksa kraadi ja üks mina'], look: { top: 0x3a4a3a, hair: 0x7a6a5a, age: 55 } });
        for (const [id, x, label, t, j] of [['hele', .6, 'Proovi heledat (2 €)', 'värske nagu esmaspäev', 10], ['tume', 1.4, 'Proovi tumedat (2 €)', 'leib klaasis', 12], ['must', 2.2, 'Proovi musta (3 €)', 'see vaatas mulle vastu', 18]])
          teg(K, id, x, -1.6, label, () => { if (!maksa(K, id == 'must' ? 3 : 2)) return; fx(K, 'gulp'); jook(K, j); mina(K, t); punkt(K, id, 40, 'proovisid keldriõlut'); if (K.o.hele && K.o.tume && K.o.must) punkt(K, 'koik', 100, 'proovisid kõik kolm ära'); }, { r: .7 });
        tynn(K, -3.2, .8); nali(K, 'koputa', -2.3, .8, 'Koputa tünni', ['TOKK. täis', 'TÕMM. tühi', 'seest koputati vastu'], 'koputa', 30, 'koputasid tünni');
        laud(K, -2, 3, 1.4, .8, 0x6a4a30); pink(K, -2, 3.7, PI, 1.4); kyynal(K, -2, .77, 3); kyynal(K, 2, 2.2, -4.4); K.inimene({ x: 3.2, z: -.9, a: -2.2, pose: 'joob', nimi: 'sommeljee Kalle', jutt: ['noot: karamell ja kelder', 'ma ei joo, ma uurin. juba neljandat tundi'], look: { top: 0x6a2a2a, hair: 0x2a1a10, age: 39 } });
        K.valgus(0, 2.2, -1.5, 0xffa850, 8, 10); K.valgus(-2, 2, 2.6, 0xffa850, 5, 7);
      } }
    }, tapp: []
  });
}
