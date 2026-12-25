// Viitna kõrts: the long yellow wooden post tavern of 1802 on the Tallinn-Narva road: a high half-hipped roof, a porch on columns, shutters, the stable gate at one end; inside the inn room, the gentlemen's chamber, the chimney kitchen and the horses. Frame: the middle of the house, +z to the road.
{
  const SILDID = ['VIITNA KÕRTS', 'TALLINN 80 · NARVA 130', 'KÄIMLA SAKSTELE', 'SELJANKA 4 €'];
  const T = THREE, PI = Math.PI, H2 = PI / 2, { sin, cos, min, max, abs, floor, round, hypot, atan2 } = Math, VA = 0xf6f2e8, PU = 0x6b4423, TU = 0x3f2a18, KU = 0xc9a03a;
  // ---- flat faces gathered by colour
  const Pliiats = K => { const B = new Map(), f = (c, ...p) => { const m = typeof c == 'number' ? K.mat(c) : c; let l = B.get(m); if (!l) B.set(m, l = []); for (let i = 2; i < p.length; i++) l.push(...p[0], ...p[i - 1], ...p[i]); };
    return { f, lopp() { for (const [m, l] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(l, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(l.length / 3 * 2), 2)); g.computeVertexNormals(); K.mesh(g, m); } B.clear(); } }; };
  // a wall from p to q ([x, z]), p on the left of who looks at it
  const lai = (P, p, q) => { const L = hypot(q[0] - p[0], q[1] - p[1]), ux = (q[0] - p[0]) / L, uz = (q[1] - p[1]) / L, nx = -uz, nz = ux, at = (t, y, o = 0) => [p[0] + ux * t + nx * o, y, p[1] + uz * t + nz * o];
    return { L, at, a: atan2(nx, nz), b: atan2(-uz, ux), mid: [p[0] + ux * L / 2, p[1] + uz * L / 2], r: (c, t0, t1, y0, y1, o = 0) => P.f(c, at(t0, y0, o), at(t1, y0, o), at(t1, y1, o), at(t0, y1, o)) }; };
  const kast = (K, x, y, z, w, h, d, c, solid = false, a) => a === undefined ? K.box(x - w / 2, y, z - d / 2, x + w / 2, y + h, z + d / 2, typeof c == 'number' ? K.mat(c) : c, solid) : K.kastR(x, z, a, w / 2, d / 2, y, y + h, typeof c == 'number' ? K.mat(c) : c, solid);
  const sil = (K, x, y, z, r0, r1, h, c, n = 8) => K.mesh(K.cyl(r0, r1, h, n), typeof c == 'number' ? K.mat(c) : c, x, y + h / 2, z);
  const kera = (K, x, y, z, r, c, sx = 1, sy = 1, sz = 1) => { const m = K.mesh(K.sph(r, 8, 6), typeof c == 'number' ? K.mat(c) : c, x, y, z); m.scale.set(sx, sy, sz); return m; };
  // ---- doing things
  const G = K => K.G, mina = (K, t, s = 2.6) => G(K).say?.(G(K).P, t, s), toast = (K, t, c) => G(K).toast?.(t, c), fx = (K, n) => G(K).fx?.(n), hiljem = (K, s, f) => G(K).hiljem?.(s, f);
  const punkt = (K, key, n, t) => { if (K.o[key]) return toast(K, t); K.o[key] = 1; G(K).add?.(n, t); };
  const jook = (K, n) => { const S = G(K).S; if (typeof S?.drunk == 'number') S.drunk = max(0, min(100, S.drunk + n)); };
  const maksa = (K, n) => { if (G(K).maksa?.(n)) { fx(K, 'cash'); return true; } mina(K, 'raha otsas'); return false; };
  const teg = (K, id, x, z, label, fn, o = {}) => { let kuni = 0; return K.tegu({ id, x, z, r: 1.4, label, on: () => performance.now() > kuni, fn: () => { kuni = performance.now() + 1200; fn(); }, ...o }); };
  const rida = (K, l) => { let i = floor(K.rnd() * l.length); return () => l[i++ % l.length]; };
  const nali = (K, id, x, z, label, l, key, n, tegi, heli = 'pick', o) => { const r = rida(K, l); teg(K, id, x, z, label, () => { fx(K, heli); toast(K, r()); punkt(K, key, n, tegi); }, o); };
  // hold the player in a pose for a while
  const hoia = (K, x, z, a, sek, pose, y = 0, siis) => { const g = G(K), P = g.P, c = g.koht?.(K, x, z, a); if (!P || P.sc || !c) return; c.y += y; const q = P.sc = { ...c, pose, cam: [c.face + PI, .25, 3.4], eye: 1.3, out: [P.p.x, P.p.y, P.p.z, P.face] }; hiljem(K, sek, () => { if (P.sc === q) P.sc = null; siis?.(); }); };
  const lamab = m => { m.body.rotation.x = -H2; m.body.position.set(0, .16, .85); };
  const tants = (m, t) => { m.armL.rotation.set(-1.4 + sin(t * 4) * .5, 0, .7); m.armR.rotation.set(-1.4 - sin(t * 4) * .5, 0, -.7); m.g.rotation.y += .04; };
  const mangib = (m, t) => { m.armL.rotation.set(-1.2 + sin(t * 11) * .15, 0, .2); m.armR.rotation.set(-1.2 - sin(t * 9) * .15, 0, -.2); };
  // ---- one canvas for all signs and pictures
  let ATL = null;
  const atlas = K => ATL || (ATL = K.tex(512, 512, g => {
    const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, E = (c, x, y, rx, ry) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fill(); };
    SILDID.forEach((t, i) => { const x = i % 2 * 256, y = floor(i / 2) * 64; F('#f1e9d2', x, y, 256, 64); g.strokeStyle = '#4a2a18'; g.lineWidth = 5; g.strokeRect(x + 4, y + 4, 248, 56); g.fillStyle = '#3a2010'; g.font = 'bold 32px Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, x + 128, y + 34, 232); });
    [['#3a2a22', '#7a2830'], ['#26303a', '#1c2a50'], ['#2e3426', '#4a5a30'], ['#3a3040', '#2a2a2e']].forEach(([bg, kuub], i) => { const x = i * 128, y = 256; F('#b8903a', x, y, 128, 128); F(bg, x + 9, y + 9, 110, 110); E(kuub, x + 64, y + 119, 42, 40); E('#e0b490', x + 64, y + 58, 20, 25); F('#2a1c14', x + 54, y + 52, 6, 4); F('#2a1c14', x + 69, y + 52, 6, 4); F('#8a4a3a', x + 56, y + 73, 17, 3); if (i == 0) { E('#e8e4dc', x + 64, y + 36, 27, 15); E('#e8e4dc', x + 42, y + 60, 9, 22); E('#e8e4dc', x + 86, y + 60, 9, 22); } if (i == 1) { F('#14141a', x + 40, y + 30, 48, 8); F('#14141a', x + 48, y + 12, 32, 20); F('#5a3a24', x + 50, y + 67, 30, 6); } if (i == 2) { E('#6a4024', x + 64, y + 38, 23, 12); E('#e0b490', x + 64, y + 82, 14, 8); } if (i == 3) { E('#8a8a8a', x + 64, y + 34, 30, 22); E('#e0b490', x + 64, y + 58, 18, 22); F('#2a1c14', x + 56, y + 52, 5, 4); F('#2a1c14', x + 68, y + 52, 5, 4); } });
    // a painted sky for a ceiling
    F('#c9a23a', 0, 384, 128, 128); F('#8fb4d8', 8, 392, 112, 112); for (const [x, y, rx, ry] of [[34, 412, 22, 12], [90, 424, 26, 14], [50, 482, 30, 15], [96, 476, 18, 10], [62, 420, 16, 10]]) E('#f2ece0', x, 384 + y - 384, rx, ry); E('#e8b090', 62, 444, 9, 12); E('#e8b090', 64, 432, 7, 7); g.strokeStyle = '#b03a3a'; g.lineWidth = 7; g.beginPath(); g.arc(64, 448, 22, .2, 2.6); g.stroke(); E('#f2d060', 30, 468, 8, 8);
    // a clock face
    F('#c9a23a', 128, 384, 128, 128); E('#f4f0e2', 192, 448, 58, 58); g.fillStyle = '#1c1a18'; g.font = 'bold 14px Georgia,serif'; ['XII', 'III', 'VI', 'IX'].forEach((t, i) => g.fillText(t, 192 + sin(i * PI / 2) * 45, 448 - cos(i * PI / 2) * 45));
    // a view out of a window
    F('#a8c8e0', 256, 384, 128, 70); F('#6a8a4a', 256, 454, 128, 58); for (let i = 0; i < 7; i++) E(i % 2 ? '#3f6034' : '#4c7040', 262 + i * 20, 452 - i % 3 * 6, 14, 20);
    // an old map of the forest
    F('#e4d4a8', 384, 384, 128, 128); for (let i = 0; i < 26; i++) E('#6a8a4a', 396 + (i * 47) % 104, 396 + (i * 29) % 104, 9, 7); g.strokeStyle = '#7a4a2a'; g.lineWidth = 3; g.beginPath(); g.moveTo(386, 490); g.bezierCurveTo(420, 420, 470, 500, 508, 400); g.stroke();
  }));
  // a piece of the canvas as a flat picture, a = where its face looks
  const pilt = (K, [px, py, pw, ph], x, y, z, w, h, a, rx = 0) => { const q = new T.PlaneGeometry(w, h), u = q.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, (px + 1 + u.getX(i) * (pw - 2)) / 512, 1 - (py + 1 + (1 - u.getY(i)) * (ph - 2)) / 512); const m = K.mesh(q, atlas(K), x, y, z); m.rotation.set(rx, a, 0, 'YXZ'); return m; };
  const silt = (K, i, x, y, z, w, a) => pilt(K, [i % 2 * 256, floor(i / 2) * 64, 256, 64], x, y, z, w, w / 4, a);
  const PORTREE = i => [i % 4 * 128, 256, 128, 128], LAGI = [0, 384, 128, 128], KELL = [128, 384, 128, 128], VAADE = [256, 384, 128, 128], KAART = [384, 384, 128, 128];
  // ---- a room: w along x, d along z, round its middle. uksed: [side N S E W, place along it, to, label]; aknad: [side, place]
  const KYLG = (w, d) => ({ N: [[-w / 2, -d / 2], [w / 2, -d / 2], 0], S: [[w / 2, d / 2], [-w / 2, d / 2], PI], E: [[w / 2, -d / 2], [w / 2, d / 2], -H2], W: [[-w / 2, d / 2], [-w / 2, -d / 2], H2] });
  function tuba(K, w, d, { h = 4, sein = 0xe8dfc8, alus = null, porand = 0x8a6238, porand2 = 0x7c5630, lagi = 0xf4f0e4, uksed = [], aknad = [], kardin = 0x8a2a38, liist = VA } = {}) {
    const P = Pliiats(K), S = KYLG(w, d);
    for (let x = -w / 2, i = 0; x < w / 2 - .01; x += .7, i++) { const b = min(w / 2, x + .7); P.f(i % 2 ? porand : porand2, [x, 0, d / 2], [b, 0, d / 2], [b, 0, -d / 2], [x, 0, -d / 2]); }
    P.f(lagi, [-w / 2, h, -d / 2], [w / 2, h, -d / 2], [w / 2, h, d / 2], [-w / 2, h, d / 2]);
    K.pind(-w / 2, -d / 2, w / 2, d / 2, 0);
    for (const k in S) { const [p, q] = S[k], W = lai(P, p, q); W.r(sein, 0, W.L, 0, h); W.r(alus ?? liist, 0, W.L, 0, alus == null ? .14 : 1, .012); if (alus != null) W.r(liist, 0, W.L, 1, 1.06, .02); W.r(liist, 0, W.L, h - .18, h, .02); K.kastR(W.mid[0] - sin(W.a) * .15, W.mid[1] - cos(W.a) * .15, W.b, W.L / 2 + .3, .15, 0, h, null); }
    const koht = (k, v) => { const [p, q] = S[k], W = lai(P, p, q), t = k == 'N' || k == 'S' ? abs(v - p[0]) : abs(v - p[1]); return [W, t]; };
    for (const [k, v] of aknad) { const [W, t] = koht(k, v), y = min(2.9, h - .5); W.r(liist, t - .72, t + .72, .72, y + .12, .03); for (const s of [-1, 1]) W.r(kardin, t + s * .66 - .18, t + s * .66 + .18, .2, y + .25, .09); W.r(kardin, t - .9, t + .9, y + .12, y + .35, .1); const c = W.at(t, (.82 + y) / 2, .045); pilt(K, VAADE, c[0], c[1], c[2], 1.24, y - .82, W.a); W.r(liist, t - .03, t + .03, .82, y, .06); W.r(liist, t - .62, t + .62, y * .66, y * .66 + .06, .06); }
    for (const [k, v, to, label] of uksed) { const [W, t] = koht(k, v), y = min(2.6, h - .25), c = W.at(t, 0); W.r(liist, t - .76, t + .76, 0, y + .14, .03); for (const s of [-1, 1]) { W.r(TU, t + s * .31 - .3, t + s * .31 + .3, 0, y, .045); for (const [a, b] of [[.2, 1], [1.15, y - .2]]) W.r(PU, t + s * .31 - .2, t + s * .31 + .2, a, b, .06); W.r(KU, t + s * .08 - .03, t + s * .08 + .03, 1.05, 1.13, .08); }
      K.uks(c[0], c[2], S[k][2], { to, label }); }
    P.lopp();
  }
  // ---- furniture
  const laud = (K, x, z, w, d, c = PU, lina) => { kast(K, x, .72, z, w, .05, d, lina ?? c); for (const i of [-1, 1]) for (const j of [-1, 1]) kast(K, x + i * (w / 2 - .09), 0, z + j * (d / 2 - .09), .08, .72, .08, c); K.takista(x - w / 2, 0, z - d / 2, x + w / 2, .77, z + d / 2); };
  const tool = (K, x, z, a, c, iste = true) => { const s = sin(a), q = cos(a); kast(K, x, .42, z, .44, .07, .44, c, false, a); kast(K, x - s * .2, .49, z - q * .2, .44, .5, .05, c, false, a); for (const i of [-.16, .16]) for (const j of [-.16, .16]) kast(K, x + i * q + j * s, 0, z - i * s + j * q, .05, .42, .05, TU, false, a); if (iste) K.iste(x, z, a, { h: .48 }); K.takista(x - .22, 0, z - .22, x + .22, .48, z + .22); };
  const pink = (K, x, z, a, w = 1.8, c = PU) => { const s = sin(a), q = cos(a); kast(K, x, .4, z, w, .07, .42, c, false, a); for (const i of [-1, 1]) kast(K, x + i * (w / 2 - .1) * q, 0, z - i * (w / 2 - .1) * s, .08, .4, .36, TU, false, a); K.takista(x - abs(q) * w / 2 - abs(s) * .2, 0, z - abs(s) * w / 2 - abs(q) * .2, x + abs(q) * w / 2 + abs(s) * .2, .45, z + abs(s) * w / 2 + abs(q) * .2); for (const i of w > 1.3 ? [-w / 4, w / 4] : [0]) K.iste(x + i * q, z - i * s, a, { h: .47 }); };
  const kyynal = (K, x, y, z) => { sil(K, x, y, z, .018, .018, .16, 0xf4ecd0, 5); kera(K, x, y + .19, z, .024, K.mat(0xffc84a, { emissive: 0xffa020 })); };
  const kroon = (K, x, z, h, y = h - 1, c = KU) => { sil(K, x, y, z, .015, .015, h - y, TU, 4); kera(K, x, y, z, .12, c); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2, X = x + sin(a) * .5, Z = z + cos(a) * .5; kast(K, (x + X) / 2, y - .03, (z + Z) / 2, .03, .03, .5, c, false, a); kyynal(K, X, y - .02, Z); kera(K, X, y - .14, Z, .03, 0xdfe8f0); } };
  // a white tiled stove
  const ahi = (K, x, z, h, c = 0xf2eee2) => { kast(K, x, 0, z, 1.05, .25, .85, 0x8a867e, true); kast(K, x, .25, z, .9, 1.5, .7, c, true); kast(K, x, 1.75, z, 1.05, .12, .85, 0x3a6a8a); sil(K, x, 1.87, z, .32, .36, min(1.3, h - 2.1), c, 10); kera(K, x, 1.87 + min(1.3, h - 2.1) + .08, z, .14, KU); for (const s of [1, -1]) { kast(K, x, .5, z + s * .36, .3, .3, .02, 0x2a2420); kast(K, x, 1.1, z + s * .36, .5, .4, .02, 0x6a9ac0); } };
  const klaver = (K, x, z) => { kast(K, x, .72, z, 1.5, .3, 1.7, 0x3a2012); kast(K, x, 1.02, z + .1, 1.5, .04, 1.5, 0x4a2a16); kast(K, x, .74, z - .9, 1.4, .07, .2, 0xf4f0e4); for (let i = 0; i < 12; i++) kast(K, x - .6 + i * .11, .82, z - .86, .04, .02, .12, 0x141414); for (const [i, j] of [[-.62, -.65], [.62, -.65], [0, .65]]) sil(K, x + i, 0, z + j, .05, .07, .72, 0x3a2012, 6); K.takista(x - .8, 0, z - 1, x + .8, 1.1, z + .88); };
  const tynn = (K, x, z, y = 0, r = .42) => { sil(K, x, y, z, r * .86, r * .86, .95, 0x7a5430, 10); sil(K, x, y + .22, z, r, r, .5, 0x8a6238, 10); for (const v of [.1, .45, .82]) sil(K, x, y + v, z, r * (v == .45 ? 1.02 : .93), r * (v == .45 ? 1.02 : .93), .05, 0x3a3a3c, 10); K.ring(x, z, r, y, y + 1); };
  const KOLL = 0xdcab52, KATUS = 0x6e4a38, ROHE = 0x3f5a44, KLAAS = 0x2e3a44, YR = 3.6, HARI = 9.2;
  const RING = [[-29.4, 7.2], [-9, 7.2], [-9, 3.8], [9, 3.8], [9, 7.2], [30.7, 7.2], [30.7, -7.2], [-29.4, -7.2]];
  const aken = (W, t) => { W.r(VA, t - .72, t + .72, 1.02, 2.66, .04); W.r(KLAAS, t - .6, t + .6, 1.14, 2.54, .06); W.r(VA, t - .035, t + .035, 1.14, 2.54, .075); for (const y of [1.6, 2.07]) W.r(VA, t - .6, t + .6, y, y + .055, .075); for (const s of [-1, 1]) { W.r(ROHE, t + s * 1.06 - .3, t + s * 1.06 + .3, 1.05, 2.63, .08); for (const y of [1.25, 2.35]) W.r(VA, t + s * 1.06 - .22, t + s * 1.06 + .22, y, y + .07, .095); } };
  const uks = (W, t, w = 1.3, h = 2.5) => { W.r(VA, t - w / 2 - .13, t + w / 2 + .13, 0, h + .13, .09); W.r(PU, t - w / 2, t + w / 2, 0, h, .11); W.r(TU, t - .03, t + .03, 0, h, .12); for (const s of [-1, 1]) for (let i = 0; i < 3; i++) W.r(0x55361c, t + s * w / 4 - w / 6, t + s * w / 4 + w / 6, .25 + i * h / 3.4, .25 + i * h / 3.4 + h / 4.6, .125); };
  function maja(K, far) {
    const P = Pliiats(K);
    let ring = RING; if (ring.reduce((s, p, i) => { const q = ring[(i + 1) % ring.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0) > 0) ring = [...ring].reverse();
    ring.forEach((p, i) => { const W = lai(P, p, ring[(i + 1) % ring.length]); W.r(0x8a867a, 0, W.L, -1.5, .4, .07); W.r(KOLL, 0, W.L, .4, YR); W.r(VA, -.1, W.L + .1, YR - .22, YR, .12); for (const t of [.12, W.L - .12]) W.r(VA, t - .14, t + .14, .4, YR - .2, .05);
      if (!far) { for (let t = .9; t < W.L - .5; t += .9) W.r(0xc8983e, t, t + .04, .4, YR - .22, .012); K.kastR(...W.mid, W.b, W.L / 2 + .1, .15, -2, 6, null); }
      const [mx, mz] = W.mid, ette = mz > 3 && abs(mx) > 10; if (far) return;
      if (ette || mz < -7) { const n = floor(W.L / 3.6); for (let j = 0; j < n; j++) aken(W, W.L / 2 + (j - (n - 1) / 2) * 3.5); }
      else if (abs(mz - 3.8) < .1 && abs(mx) < 1) { for (const t of [1.6, 6.4, 11.6, 16.4]) aken(W, t); uks(W, 4, 1.4); uks(W, 14, 1.4); } });
    // the stable gate on the west end, a door on the east end
    { const W = lai(P, [-29.4, -7.2], [-29.4, 7.2]); uks(W, W.L / 2, 3, 3); for (let i = 0; i < 9; i++) { const a = i / 8 * PI; W.r(0x9a5a40, W.L / 2 - cos(a) * 1.85 - .22, W.L / 2 - cos(a) * 1.85 + .22, 2.55 + sin(a) * .8, 2.85 + sin(a) * .8, .14); } for (const t of [2.5, W.L - 2.5]) aken(W, t); }
    { const W = lai(P, [30.7, 7.2], [30.7, -7.2]); uks(W, W.L / 2); for (const t of [3, W.L - 3]) aken(W, t); }
    // the half-hipped roof
    const x0 = -30.2, x1 = 31.5, z0 = -8.1, z1 = 8.1, yh = 7, e = 3.2, q = (HARI - yh) / (HARI - YR) * z1;
    P.f(KATUS, [x0, YR - .1, z1], [x1, YR - .1, z1], [x1, yh, q], [x1 - e, HARI, 0], [x0 + e, HARI, 0], [x0, yh, q]); P.f(KATUS, [x1, YR - .1, z0], [x0, YR - .1, z0], [x0, yh, -q], [x0 + e, HARI, 0], [x1 - e, HARI, 0], [x1, yh, -q]);
    for (const [x, s] of [[x1, 1], [x0, -1]]) { const g = x - s * .55; P.f(KOLL, [g, YR - .2, s * 7.2], [g, YR - .2, -s * 7.2], [g, yh, -s * q * 1.1], [g, yh, s * q * 1.1]); P.f(0x5e3e30, [x, yh, s * q], [x, yh, -s * q], [x - s * e, HARI, 0]); P.f(VA, [g + s * .05, 4.6, s * .6], [g + s * .05, 4.6, -s * .6], [g + s * .05, 5.8, -s * .6], [g + s * .05, 5.8, s * .6]); P.f(KLAAS, [g + s * .08, 4.75, s * .45], [g + s * .08, 4.75, -s * .45], [g + s * .08, 5.65, -s * .45], [g + s * .08, 5.65, s * .45]); }
    P.f(0x4a3226, [x0, YR - .1, z1], [x0, YR - .28, z1], [x1, YR - .28, z1], [x1, YR - .1, z1]);
    for (const [x, w] of [[-18, .8], [5, 1.9], [19, .9]]) { kast(K, x, 7.6, -1, w, 2.6, w * .8, 0xe8e0d0); kast(K, x, 10.2, -1, w + .25, .22, w * .8 + .25, 0x9a5a40); }
    // the porch: four columns and two half ones under the eave
    for (const x of [-5.4, -1.8, 1.8, 5.4]) { sil(K, x, .15, 7, .22, .28, 3.1, VA, 10); kast(K, x, .1, 7, .7, .2, .7, 0xb8b2a2); kast(K, x, 3.2, 7, .65, .18, .65, VA); if (!far) K.ring(x, 7, .3, -1, 3.4); }
    for (const x of [-8.85, 8.85]) kast(K, x, .15, 7.05, .3, 3.2, .4, VA);
    kast(K, 0, 3.3, 7, 18.2, .32, .5, VA); P.f(0xd8c49a, [-9, 3.55, 3.8], [9, 3.55, 3.8], [9, 3.55, 7], [-9, 3.55, 7]);
    silt(K, 0, 0, 3.95, 8.1, 5.6, 0);
    P.lopp();
  }
  const hobune = (K, x, z, a, c) => { const at = (u, v) => [x + u * cos(a) + v * sin(a), z - u * sin(a) + v * cos(a)], k = (u, y, v, w, h, d, q) => { const [X, Z] = at(u, v); kast(K, X, y, Z, w, h, d, q, false, a); }; for (const i of [-.22, .22]) for (const j of [-.6, .6]) k(i, 0, j, .15, .9, .15, 0x3a2414); k(0, .85, 0, .65, .65, 1.6, c); k(0, 1.35, .85, .32, .75, .36, c); k(0, 1.85, 1.12, .32, .34, .68, c); for (const i of [-.1, .1]) { k(i, 2.19, .9, .07, .18, .07, 0x2a1a0c); k(i * 1.7, 2.02, 1.18, .02, .07, .07, 0x0a0806); } k(0, 1.5, .66, .08, .7, .2, 0x1a100a); k(0, .7, -.86, .14, .75, .13, 0x1a100a); K.takista(...(abs(sin(a)) > .7 ? [x - 1.2, 0, z - .45, x + 1.5, 2, z + .45] : [x - .45, 0, z - 1.1, x + .45, 2, z + 1.4])); };
  const soojus = (K, x, z, y) => { const m = K.mat(0xff8a20, { emissive: 0xc04808 }); for (const [dx, s] of [[-.25, 1], [0, 1.7], [.25, 1.2]]) kera(K, x + dx, y, z, .11, m, 1, s * 1.4, 1); };
  Koht({
    id: 'viitna_korts', nimi: 'Viitna kõrts', x: 72117, z: -4675, a: -.175, r: 35, kaugus: 350, etak: [556605], takso: [72113.6, -4655.7, 2.97],
    valis(K) {
      const W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      maja(K);
      kast(K, 0, -.6, 5.6, 18, .7, 3.6, 0xa89c88); K.pind(-9, 3.8, 9, 7.4, .1); K.pind(-9, 7.4, 9, 8.6, (x, z) => .1 + (maa(x, 8.6) - .1) * max(0, min(1, (z - 7.4) / 1.2)));
      K.uks(5, 3.9, 0, { to: 'korts', label: 'Astu kõrtsi', y: .1 }); K.uks(-5, 3.9, 0, { to: 'saksa', label: 'Astu saksakambrisse', y: .1 });
      K.uks(-29.55, 0, -H2, { to: 'tall', label: 'Astu talli', y: maa(-30.5, 0), w: 2.6 });
      for (const x of [-7.4, 2]) pink(K, x, 4.4, 0, 1.6); tynn(K, 8.2, 4.5, .1); tynn(K, -2.2, 4.4, .1);
      // the yard: the well, the milestone, a horse and cart, the toilet of the gentlemen and the bush of the others
      const posti = (x, z, i, w, a) => { const y = maa(x, z); for (const s of [-1, 1]) kast(K, x + s * w * .4 * cos(a), y, z - s * w * .4 * sin(a), .09, 1.2, .09, TU); silt(K, i, x + sin(a) * .03, y + 1.4, z + cos(a) * .03, w, a); silt(K, i, x - sin(a) * .03, y + 1.4, z - cos(a) * .03, w, a + PI); K.ring(x, z, .25); };
      posti(14, 13, 1, 3, 0); posti(-12, 12, 0, 3, 0);
      { const x = 16, z = 10, y = maa(x, z); sil(K, x, y - .3, z, .75, .8, 1.15, 0x8a8478, 12); sil(K, x, y + .86, z, .6, .6, .03, 0x1a2a30, 12); for (const s of [-.7, .7]) kast(K, x + s, y, z, .12, 2.2, .12, TU); kast(K, x, y + 1.9, z, 1.5, .1, .1, TU); kast(K, x, y + 2.2, z, 1.9, .12, 1.1, KATUS); K.ring(x, z, .85);
        nali(K, 'kaev', x, z + 1.5, 'Joo kaevuvett', ['külm ja puhas. kahtlane', 'kaevus kajas su nimi', 'hambad valutavad, pea mitte enam'], 'kaev', 40, 'jõid kõrtsikaevust', 'gulp', { y: maa(x, z + 1.5) }); }
      { const x = -18, z = 11.5, y = maa(x, z); hobune(K, x + 2.2, z, H2, 0x7a4a26); kast(K, x - .4, y + .55, z, 2.2, .14, 1.4, 0x8a6238, true); for (const s of [-.68, .68]) { kast(K, x - .4, y + .69, z + s, 2.2, .4, .08, 0x7a5430); const m = sil(K, x - .7, y + .2, z + s * 1.2, .55, .55, .1, 0x4a3018, 12); m.rotation.x = H2; m.position.y = y + .55; } kast(K, x + .9, y + .7, z - .4, 1.4, .07, .07, TU); kast(K, x + .9, y + .7, z + .4, 1.4, .07, .07, TU); kera(K, x - .6, y + .9, z, .45, 0xd8b850, 1.5, .7, 1);
        nali(K, 'hobu', x + 3, z + 1.3, 'Patsuta hobust', ['hobune ohkas', 'ta sõi su varruka ära', 'PRRR, näkku', 'ta nimi on Muri. jah, hobusel'], 'hobu', 50, 'said hobusega sõbraks', 'slap', { y: maa(x + 3, z + 1.3) }); }
      { const x = 25, z = -12, y = maa(x, z); kast(K, x, y - .2, z, 1.5, 2.6, 1.5, 0x8a6a48, true); kast(K, x, y + 2.4, z, 1.8, .18, 1.8, KATUS); kast(K, x, y, z + .77, .9, 2, .05, PU); silt(K, 2, x, y + 2.15, z + .82, 1.4, 0);
        teg(K, 'kaimla', x, z + 1.7, 'Koputa käimlale', () => { fx(K, 'clank'); toast(K, K.pick(['seest: "Besetzt!"', 'ainult sakstele. sina oled talupoeg', 'uks on riivis 1802. aastast'])); punkt(K, 'kaimla', 30, 'koputasid saksa käimlale'); }, { y: maa(x, z + 1.7) });
        const bx = 19, bz = -13, by = maa(bx, bz); for (const [i, j, r] of [[0, 0, .8], [.8, .3, .6], [-.7, .2, .55]]) kera(K, bx + i, by + r * .7, bz + j, r, 0x3f6a30); K.ring(bx, bz, .9);
        teg(K, 'poosas', bx, bz + 1.6, 'Käi põõsa taga', () => { const v = G(K).varu?.nupud; if (v) v.kusi = 0; fx(K, 'pick'); mina(K, K.pick(['aaah. vana komme', 'talupojad ei vaja ust', 'siil vaatas pealt'])); punkt(K, 'poosas', 30, 'järgisid vana kõrtsikommet'); }, { y: maa(bx, bz + 1.6) }); }
      K.inimene({ x: -1, z: 9.8, y: maa(-1, 9.8), a: .2, nimi: 'postipoiss Jaak', jutt: ['Tallinn 80 versta, Narva kaugemal', 'vahetan hobust, ise ei vahetu', 'seljanka on seal, ma ootan siin lõhna sees', 'su Opel joob rohkem kui mu hobune'], look: { top: 0x2a3a5a, hair: 0x8a5a2a, age: 31 } });
    },
    kauge(K) { K.G?.W?.ground(72117, -4675); maja(K, true); },
    sees: {
      korts: { h: 3.4, valgus: { taevas: 0xffdca8, maa: 0x5a4030 }, tee(K) {
        tuba(K, 14, 10, { h: 3.4, sein: 0xd8c090, alus: 0x6a4426, porand: 0x7a5630, porand2: 0x6c4a28, lagi: 0x9a7a50, liist: 0x4a2c18, aknad: [['S', -5], ['S', -2], ['S', 4.5], ['N', 3.5]], uksed: [['S', 1.5, null, 'Mine õue'], ['E', -2.5, 'kook', 'Piilu kööki']], kardin: 0x8a2a2a });
        for (let x = -5.6; x <= 5.6; x += 2.8) kast(K, x, 3.2, 0, .24, .2, 10, 0x4a2c18);
        // the counter with its hatch
        kast(K, -3.4, 0, -3.1, 4.6, 1.05, .6, 0x6a4426, true); kast(K, -3.4, 1.05, -3.1, 4.8, .07, .75, PU); kast(K, -3.4, 0, -4.8, 4.6, 2.2, .35, 0x4a2c18, true); for (let r = 0; r < 2; r++) for (let i = 0; i < 12; i++) sil(K, -5.4 + i * .37, 1.2 + r * .55, -4.55, .07, .07, .3, [0x6a3a14, 0x2f5a3a, 0x9a8a6a][(i + r) % 3], 6);
        sil(K, -5, 1.12, -3.1, .26, .3, .34, 0x2a2a2e, 10); kera(K, -5, 1.46, -3.1, .24, 0xb03a20, 1, .25, 1); for (let i = 0; i < 6; i++) kera(K, -3.9 + i % 3 * .28, 1.19 + floor(i / 3) * .1, -3.05, .11, 0xc8903a, 1.4, .7, 1); tynn(K, -.4, -4.3, 0, .45);
        silt(K, 3, -3.4, 2.55, -4.6, 2.4, 0);
        // long tables
        for (const x of [-3.4, 3.4]) { laud(K, x, .4, 3.4, 1.1, 0x8a5a32); pink(K, x, -.65, 0, 3, 0x6a4426); pink(K, x, 1.45, PI, 3, 0x6a4426); for (let i = 0; i < 4; i++) sil(K, x - 1.2 + i * .8, .77, .4 + (i % 2 ? .2 : -.2), .08, .08, .18, 0x9a6a3a, 8); kyynal(K, x, .77, .4); }
        ahi(K, 6.1, -4.1, 3.4, 0xe8dcc8); pink(K, 6.4, 2.6, -H2, 2.6, 0x6a4426);
        K.inimene({ x: 6.4, z: 2.6, y: .22, a: -H2, pose: 'magab', nimi: 'magav Mihkel', jutt: ['krrr. veel üks kruus', 'krrr. ma ei maga, ma kuulan', 'krrr. hobune on ukse ees'], look: { top: 0x6a6048, hair: 0x9a8a6a, age: 55 } });
        K.inimene({ x: -2.6, z: -3.9, a: 0, pose: 'tootab', nimi: 'kõrtsmik Madis', jutt: ['seljanka on neli eurot, teine taldrik sama palju', 'võlgu ei anna. Kak teab miks', 'sakste pool on vasakul, sina jääd siia', 'pirukas on soe, kui hoiad kaenlas'], look: { top: 0x8a3a2a, hair: 0x3a2a1a, age: 47 } });
        K.inimene({ x: 1.2, z: 3.6, a: 2.6, nimi: 'lõõtsamees Aksel', jutt: ['mängin, kui valad', 'viis lugu oskan, kuues on sama', 'tantsi, põrand kannatab'], look: { top: 0x2f4a3a, hair: 0xc8c8c8, age: 66 } });
        K.valgus(-3.4, 2.8, -2, 0xffb860, 9, 10); K.valgus(3, 2.8, .5, 0xffc878, 9, 11);
        const soo = (id, x, label, hind, ytle, p, tegi, d) => teg(K, id, x, -2.2, label, () => { if (!maksa(K, hind)) return; fx(K, 'gulp'); if (d) jook(K, d); mina(K, K.pick(ytle)); punkt(K, id, p, tegi); }, { r: 1 });
        soo('selja', -5, 'Söö seljankat (4 €)', 4, ['hapukoor ja sidrun. nii peabki', 'vorst, vorst ja oliiv', 'maantee parim. ära vaidle', 'pott vaatab vastu, võtan veel'], 80, 'sõid Viitna seljankat');
        soo('piru', -3.4, 'Võta pirukas (2 €)', 2, ['soe! näpud põlevad', 'liha sees, päriselt', 'sõin ära enne kui nägin'], 40, 'sõid kõrtsipiruka');
        soo('olu', -1.8, 'Joo kruus õlut (2 €)', 2, ['vaht jäi ninale', 'koduõlu, kodu pole kindel', 'jalad läksid pehmeks'], 40, 'jõid kõrtsiõlut', 14);
        teg(K, 'tants', .2, 2.8, 'Tantsi lõõtsa järgi', () => { fx(K, 'accordion'); hoia(K, .2, 2.8, PI, 6, tants, 0, () => punkt(K, 'tants', 90, 'tantsisid kõrtsis')); hiljem(K, 2, () => mina(K, K.pick(['PÕLV', 'HOPP HOPP', 'keegi vaatab v']))); });
        nali(K, 'ratsu', 5, 2.6, 'Ärata magajat', ['ta ütles "Narva" ja keeras teise külje', 'ta andis sulle mütsi ja magas edasi', 'ei ärka. proovitud 1998st'], 'maga', 30, 'proovisid meest äratada');
      } },
      kook: { h: 3, valgus: { taevas: 0xf0c888, maa: 0x4a3426 }, tee(K) {
        tuba(K, 8, 7, { h: 3, sein: 0xbcb2a0, porand: 0x8a8274, porand2: 0x7c7568, lagi: 0x8a7a64, liist: 0x6a5a48, uksed: [['W', 1.5, 'korts', 'Tagasi kõrtsi']] });
        // the mantle chimney, saved from the fire of 1989
        kast(K, .5, 0, -2.6, 3.4, .8, 1.5, 0x9a5a40, true); for (const x of [-1.05, 2.05]) kast(K, x, .8, -3, .35, 1.3, .8, 0x9a5a40); kast(K, .5, 2.1, -2.7, 3.8, .35, 1.6, 0xd8d0c0); kast(K, .5, 2.45, -2.9, 2.2, .55, 1, 0xd8d0c0);
        soojus(K, -.2, -2.5, .9); sil(K, -.2, 1.05, -2.5, .42, .34, .5, 0x26262a, 12); sil(K, -.2, 1.53, -2.5, .38, .38, .03, 0xb83a1c, 12); for (let i = 0; i < 5; i++) kera(K, -.4 + i * .1, 1.57, -2.6 + i % 2 * .2, .05, i % 2 ? 0xe8d820 : 0x1a1a10);
        laud(K, -1.7, 1.4, 1, 1.8, 0x8a5a32); for (let i = 0; i < 4; i++) kera(K, -1.9 + i % 2 * .4, .86, .7 + i * .35, .14, 0xc89048, 1.3, .7, 1); tynn(K, 3.4, -1); tynn(K, 3.4, 0);
        for (let i = 0; i < 6; i++) sil(K, 2.4 + i * .25, 1.5, -3.35, .06, .06, .8, 0x8a3a20, 6);
        K.valgus(0, 2, -1.8, 0xffa040, 9, 8); K.valgus(-1, 2.6, 1.4, 0xffe0b0, 5, 8);
        nali(K, 'sega', -.2, -1.4, 'Sega seljankat', ['kulp jäi püsti. õige seljanka', 'leidsid kolmanda vorsti', 'oliiv hüppas põue', 'aur võttis kulmud'], 'sega', 50, 'segasid suurt potti', 'gulp');
        nali(K, 'korsten', 2.2, -1.4, 'Vaata korstnasse', ['suitsuliha ripub nagu 1802', 'tahm näkku', 'jõuluvana müts. ainult müts'], 'korsten', 30, 'piilusid mantelkorstnasse');
        K.inimene({ x: 1.6, z: -1.4, a: -2.2, pose: 'tootab', nimi: 'kokk Leeni', jutt: ['näpud potist eemale', 'see korsten elas tulekahju üle, mina elan sinu', 'retsept on saladus. vorst', 'kui tahad aidata, koori sibul'], look: { top: 0xe8e4da, hair: 0x8a4a2a, age: 54, female: 1 } });
      } },
      saksa: { h: 3.4, valgus: { taevas: 0xfff0d8, maa: 0x6a5a48 }, tee(K) {
        tuba(K, 8, 7, { h: 3.4, sein: 0x7a9a9a, alus: 0xe8e0d0, aknad: [['S', -2.3], ['S', 2.3]], uksed: [['S', 0, null, 'Mine õue'], ['W', 0, 'tall', 'Mine talli']] });
        laud(K, .6, -1.2, 1.5, 1, PU, VA); tool(K, -.6, -1.2, H2, 0x8a2a38); tool(K, 1.8, -1.2, -H2, 0x8a2a38); sil(K, .6, .77, -1.2, .06, .07, .3, 0x6a1c28); for (const s of [.2, 1]) sil(K, s, .77, -1, .05, .03, .15, 0xd8e8f0, 8);
        K.asi('voodi', -2.6, -2.4, 0); ahi(K, 3.2, -2.9, 3.4); pilt(K, PORTREE(1), .6, 2.3, -3.46, 1, 1.2, 0); pilt(K, KAART, -1.2, 2.2, -3.46, 1.2, 1, 0);
        // the toilet the peasants never got
        kast(K, 3.3, 0, 1.6, 1.1, .5, .8, 0x6b3a1c, true); sil(K, 3.3, .5, 1.6, .2, .2, .06, 0xf8f4ea, 12);
        K.valgus(0, 2.9, -.5, 0xffe0b8, 9, 10);
        teg(K, 'pott', 2.2, 1.6, 'Kasuta saksa käimlat', () => { const v = G(K).varu?.nupud; if (v) v.kusi = 0; fx(K, 'pick'); mina(K, K.pick(['oh. nagu parun', 'siin on isegi kaas', 'talupoeg saksa potil. ajalooline hetk'])); punkt(K, 'pott', 60, 'kasutasid sakste käimlat'); });
        teg(K, 'vein', .6, .2, 'Joo sakste veini (3 €)', () => { if (!maksa(K, 3)) return; fx(K, 'gulp'); jook(K, 11); mina(K, K.pick(['Ausgezeichnet. vist', 'väike sõrm läks ise püsti', 'maitseb nagu paremal inimesel'])); punkt(K, 'svein', 50, 'jõid sakste veini'); });
        nali(K, 'kaart', -1.2, -2.6, 'Uuri teekaarti', ['Tallinn-Narva. üks tee, sada kõrtsi', 'siin peatus keisri kokk. seljanka pärast', 'sa oled poolel teel kuhugi'], 'kaart', 30, 'uurisid postiteed');
        K.inimene({ x: -.6, z: -1.2, a: H2, pose: 'istub', nimi: 'reisihärra', jutt: ['hobused väsisid, mina ka', 'uks lahti, talupojalõhn tuleb', 'ma sõidan Peterburi. kolmandat nädalat', 'seljanka tuuakse mulle siia, hõbekausis'], look: { top: 0x1c2a40, hair: 0xb0a080, glasses: 1, age: 52 } });
      } },
      tall: { h: 3.6, valgus: { taevas: 0xf0d8a8, maa: 0x5a4628 }, tee(K) {
        tuba(K, 11, 9, { h: 3.6, sein: 0x9a7a54, porand: 0x8a7048, porand2: 0x7c6440, lagi: 0x6a5238, liist: 0x4a2c18, uksed: [['W', 0, null, 'Mine õue'], ['E', 0, 'saksa', 'Saksakambrisse']] });
        hobune(K, -2.8, -2.6, 0, 0x7a4a26); hobune(K, .2, -2.6, 0, 0x3a2a20); hobune(K, 3.2, -2.6, 0, 0xc8b090); for (const x of [-4.3, -1.3, 1.7, 4.7]) kast(K, x, 0, -3.3, .12, 1.4, 2.4, 0x4a2c18, true); kast(K, .2, .5, -4.3, 9, .4, .35, 0x6a4a28); for (let i = 0; i < 9; i++) kera(K, -4 + i, .95, -4.3, .28, 0xd8b850, 1.3, .7, 1);
        const hein = (x, y, z, a = 0) => kast(K, x, y, z, 1.1, .5, .65, 0xd8b850, true, a); hein(-4.6, 0, 3.6); hein(-4.6, .5, 3.6, .15); hein(-3.4, 0, 3.7, -.1); tynn(K, 4.8, 3.6); pink(K, 3, 4, PI, 1.6);
        K.valgus(0, 3.2, 0, 0xffc880, 9, 11);
        nali(K, 'hobu', .2, -.6, 'Vaheta hobuseid', ['andsid valge, said musta', 'hobune keeldus. täiesti mõistlik', 'vahetus tehtud: sama hobune, teine nimi'], 'vahetus', 60, 'pidasid postijaama', 'slap');
        nali(K, 'porgand', 3.2, -.6, 'Anna porgand', ['ta sõi porgandi ja su nööbi', 'hobune naeratas. hirmus', 'porgand oli sinu lõuna'], 'porgand', 40, 'toitsid hobust', 'gulp');
        teg(K, 'hein', -3.4, 2.4, 'Viska heinale pikali', () => { fx(K, 'slap'); hoia(K, -3.9, 3.6, -H2, 4, lamab, .5, () => punkt(K, 'hein', 40, 'puhkasid heinas')); hiljem(K, 1.5, () => mina(K, K.pick(['torgib igalt poolt', 'siin on keegi muna ununenud', 'viis minutit, äratage Narvas']))); });
        K.inimene({ x: 2, z: 1.4, a: -2.6, nimi: 'tallipoiss Priit', jutt: ['valge hammustab, must lööb', 'hobused ei joo õlut. enam', 'sõnnik on tasuta, võta kaasa'], look: { top: 0x6a5a38, hair: 0xd8b050, age: 23 } });
      } }
    }, tapp: []
  });
}
