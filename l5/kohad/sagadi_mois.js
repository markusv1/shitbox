// Sagadi mõis: the long pink rococo house with a red hip roof and a coloured-glass balcony behind, the clock gatehouse to walk through, the forest museum with its stuffed beasts and a bed for the night in the old stables. Frame: the middle of the main house, +z to the yard and the gate.
{
  const SILDID = ['SAGADI MÕIS', 'METSAMUUSEUM', 'HOTELL', 'ÄRA PAI KARU'];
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
  const pink = (K, x, z, a, w = 1.8, c = PU, y = 0) => { const s = sin(a), q = cos(a); kast(K, x, y + .4, z, w, .07, .42, c, false, a); for (const i of [-1, 1]) kast(K, x + i * (w / 2 - .1) * q, y, z - i * (w / 2 - .1) * s, .08, .4, .36, TU, false, a); K.takista(x - abs(q) * w / 2 - abs(s) * .2, y, z - abs(s) * w / 2 - abs(q) * .2, x + abs(q) * w / 2 + abs(s) * .2, y + .45, z + abs(s) * w / 2 + abs(q) * .2); for (const i of w > 1.3 ? [-w / 4, w / 4] : [0]) K.iste(x + i * q, z - i * s, a, { h: .47, y }); };
  const kyynal = (K, x, y, z) => { sil(K, x, y, z, .018, .018, .16, 0xf4ecd0, 5); kera(K, x, y + .19, z, .024, K.mat(0xffc84a, { emissive: 0xffa020 })); };
  const kroon = (K, x, z, h, y = h - 1, c = KU) => { sil(K, x, y, z, .015, .015, h - y, TU, 4); kera(K, x, y, z, .12, c); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2, X = x + sin(a) * .5, Z = z + cos(a) * .5; kast(K, (x + X) / 2, y - .03, (z + Z) / 2, .03, .03, .5, c, false, a); kyynal(K, X, y - .02, Z); kera(K, X, y - .14, Z, .03, 0xdfe8f0); } };
  // a white tiled stove
  const ahi = (K, x, z, h, c = 0xf2eee2) => { kast(K, x, 0, z, 1.05, .25, .85, 0x8a867e, true); kast(K, x, .25, z, .9, 1.5, .7, c, true); kast(K, x, 1.75, z, 1.05, .12, .85, 0x3a6a8a); sil(K, x, 1.87, z, .32, .36, min(1.3, h - 2.1), c, 10); kera(K, x, 1.87 + min(1.3, h - 2.1) + .08, z, .14, KU); for (const s of [1, -1]) { kast(K, x, .5, z + s * .36, .3, .3, .02, 0x2a2420); kast(K, x, 1.1, z + s * .36, .5, .4, .02, 0x6a9ac0); } };
  const klaver = (K, x, z) => { kast(K, x, .72, z, 1.5, .3, 1.7, 0x3a2012); kast(K, x, 1.02, z + .1, 1.5, .04, 1.5, 0x4a2a16); kast(K, x, .74, z - .9, 1.4, .07, .2, 0xf4f0e4); for (let i = 0; i < 12; i++) kast(K, x - .6 + i * .11, .82, z - .86, .04, .02, .12, 0x141414); for (const [i, j] of [[-.62, -.65], [.62, -.65], [0, .65]]) sil(K, x + i, 0, z + j, .05, .07, .72, 0x3a2012, 6); K.takista(x - .8, 0, z - 1, x + .8, 1.1, z + .88); };
  const tynn = (K, x, z, y = 0, r = .42) => { sil(K, x, y, z, r * .86, r * .86, .95, 0x7a5430, 10); sil(K, x, y + .22, z, r, r, .5, 0x8a6238, 10); for (const v of [.1, .45, .82]) sil(K, x, y + v, z, r * (v == .45 ? 1.02 : .93), r * (v == .45 ? 1.02 : .93), .05, 0x3a3a3c, 10); K.ring(x, z, r, y, y + 1); };
  const ROOSA = 0xe2a196, KIVI = 0x8f8a7e, KATUS = 0x93412f, KLAAS = 0x34424e, Y1 = 1.1, YR = 6.2, HARI = 11.4;
  const RING = [[28.3, 11.4], [-30.2, 11.3], [-30.4, -5.8], [-5.8, -5.9], [-5.8, -10.5], [4.4, -10.6], [4.3, -5.6], [28.2, -5.5]];
  const aken = (W, t, y, w, h) => { W.r(VA, t - w / 2 - .16, t + w / 2 + .16, y - .14, y + h + .16, .05); W.r(KLAAS, t - w / 2, t + w / 2, y, y + h, .07); W.r(VA, t - .035, t + .035, y, y + h, .085); for (const v of [.33, .66]) W.r(VA, t - w / 2, t + w / 2, y + h * v, y + h * v + .06, .085); W.r(VA, t - w / 2 - .3, t + w / 2 + .3, y + h + .25, y + h + .38, .12); };
  function maja(K, far) {
    const P = Pliiats(K);
    let ring = RING; if (ring.reduce((s, p, i) => { const q = ring[(i + 1) % ring.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0) > 0) ring = [...ring].reverse();
    ring.forEach((p, i) => { const W = lai(P, p, ring[(i + 1) % ring.length]); W.r(KIVI, 0, W.L, -2, Y1, .08); W.r(ROOSA, 0, W.L, Y1, YR); W.r(VA, -.1, W.L + .1, Y1, Y1 + .22, .12); W.r(VA, -.2, W.L + .2, YR - .45, YR, .22);
      for (const t of [.25, W.L - .25]) W.r(VA, t - .22, t + .22, Y1, YR - .45, .09);
      if (far) return; K.kastR(...W.mid, W.b, W.L / 2 + .1, .15, -2, 7, null);
      const n = floor((W.L - .8) / 2.5); for (let j = 0; j < n; j++) { const t = W.L / 2 + (j - (n - 1) / 2) * min(2.9, (W.L - 1) / n); aken(W, t, Y1 + .9, 1.25, 2.9); W.r(VA, t - .55, t + .55, .3, .8, .1); W.r(KLAAS, t - .46, t + .46, .36, .74, .11); } });
    // the hip roof with its windows and chimneys
    const x0 = -31, x1 = 29, z0 = -6.5, z1 = 12.1, zm = 2.8, e = 7;
    P.f(KATUS, [x0, YR, z1], [x1, YR, z1], [x1 - e, HARI, zm], [x0 + e, HARI, zm]); P.f(KATUS, [x1, YR, z0], [x0, YR, z0], [x0 + e, HARI, zm], [x1 - e, HARI, zm]); P.f(0x83392a, [x1, YR, z1], [x1, YR, z0], [x1 - e, HARI, zm]); P.f(0x83392a, [x0, YR, z0], [x0, YR, z1], [x0 + e, HARI, zm]);
    for (const x of [-22, -15, 13, 20]) for (const [z, s] of [[9.9, 1], [-4.3, -1]]) { kast(K, x, 7.1, z, 1.1, 1.1, 1, VA); kast(K, x, 7.3, z + s * .5, .6, .7, .06, KLAAS); kast(K, x, 8.2, z, 1.4, .2, 1.3, KATUS); }
    for (const x of [-18, -8, 7, 17]) { kast(K, x, 9.8, zm, .9, 2.4, .7, 0xe8d8c8); kast(K, x, 12.2, zm, 1.1, .2, .9, TU); }
    // the middle part of the front: white pilasters and the gable with the arms
    { const W = lai(P, [-8.6, 11.75], [6.4, 11.75]), L = W.L, m = L / 2; W.r(ROOSA, 0, L, Y1, YR); W.r(KIVI, 0, L, -1, Y1, .05); W.r(VA, -.2, L + .2, YR - .5, YR + .05, .25);
      for (const t of [.3, 2.8, 5.3, 9.7, 12.2, 14.7]) { W.r(VA, t - .27, t + .27, Y1, YR - .5, .12); W.r(VA, t - .38, t + .38, YR - .85, YR - .5, .16); }
      for (const t of [1.55, 4.05, 10.95, 13.45]) aken(W, t, Y1 + .9, 1.25, 2.9);
      P.f(ROOSA, W.at(1.6, YR), W.at(L - 1.6, YR), W.at(m, YR + 3)); for (const [a, b] of [[[1.3, YR], [m, YR + 3.1]], [[m, YR + 3.1], [L - 1.3, YR]]]) P.f(VA, W.at(a[0], a[1] - .1, .2), W.at(b[0], b[1] - .1, .2), W.at(b[0], b[1] + .25, .2), W.at(a[0], a[1] + .25, .2));
      P.f(KATUS, W.at(1.3, YR + .2, .15), W.at(m, YR + 3.3, .15), W.at(m, YR + 3.3, -5), W.at(1.3, YR + .2, -5)); P.f(KATUS, W.at(m, YR + 3.3, .15), W.at(L - 1.3, YR + .2, .15), W.at(L - 1.3, YR + .2, -5), W.at(m, YR + 3.3, -5));
      for (const [dx, c, r] of [[-.55, 0x8a2a30, .48], [.55, 0x2a4a7a, .48]]) kera(K, ...W.at(m + dx, YR + 1, .2), r, c, 1, 1.25, .25); kera(K, ...W.at(m, YR + 1.75, .2), .3, KU, 1.6, .8, .4); for (const t of [1.3, m, L - 1.3]) { const y = t == m ? YR + 3.6 : YR + .5; sil(K, ...W.at(t, y - .1, 0), .25, .12, .5, VA, 8); kera(K, ...W.at(t, y + .55, 0), .2, VA); }
      // the door
      const d = 7.5; W.r(VA, d - 1.3, d + 1.3, Y1, Y1 + 3.6, .14); W.r(TU, d - .95, d + .95, Y1, Y1 + 3.1, .17); for (const s of [-.45, .45]) { W.r(PU, d + s - .3, d + s + .3, Y1 + .25, Y1 + 1.4, .19); W.r(KLAAS, d + s - .3, d + s + .3, Y1 + 1.7, Y1 + 2.9, .19); } W.r(KU, d - .1, d + .1, Y1 + 1.4, Y1 + 1.55, .21); }
    // the balcony of 1894 behind, its glass in four colours
    { for (const x of [-5.4, -2.3, .9, 4]) { sil(K, x, -.6, -13.1, .2, .26, 4.2, VA, 8); if (!far) K.ring(x, -13.1, .3, -1, 4); } kast(K, -.7, 3.6, -11.9, 10.6, .3, 2.8, VA); const W = lai(P, [4.5, -13.2], [-5.9, -13.2]);
      for (let i = 0; i < 10; i++) W.r([0xc89aa0, 0x8ab0c8, 0x9ac0a0, 0xd8c490][i % 4], i * 1.04 + .08, i * 1.04 + .96, 4.1, 5.5, .02); W.r(VA, 0, W.L, 5.5, 5.75, .05); W.r(VA, 0, W.L, 3.9, 4.1, .05); for (let i = 0; i <= 10; i++) W.r(VA, i * 1.04 - .04, i * 1.04 + .08, 4.1, 5.5, .05); kast(K, -.7, 5.7, -11.9, 10.8, .15, 3, 0x55585a); }
    P.lopp();
  }
  // ---- stuffed beasts: u to the right, v forward in the beast's own frame
  const loom = (K, liik, x, z, a) => { const at = (u, v) => [x + u * cos(a) + v * sin(a), z - u * sin(a) + v * cos(a)], k = (u, y, v, w, h, d, c) => { const [X, Z] = at(u, v); kast(K, X, y, Z, w, h, d, c, false, a); }, o = (u, y, v, r, c, sx = 1, sy = 1, sz = 1) => { const [X, Z] = at(u, v); kera(K, X, y, Z, r, c, sx, sy, sz).rotation.y = a; };
    const jalad = (h, w, l, c, t) => { for (const i of [-w, w]) for (const j of [-l, l]) k(i, 0, j, t, h, t, c); };
    if (liik == 'poder') { jalad(1.15, .22, .6, 0x3a2a1c, .13); o(0, 1.45, 0, .5, 0x54381f, .85, .95, 1.6); o(0, 1.75, .35, .35, 0x54381f); k(0, 1.6, .75, .26, .7, .32, 0x54381f); k(0, 2.05, 1.05, .28, .32, .62, 0x4a301a); for (const s of [-1, 1]) { k(s * .15, 2.36, .85, .07, .18, .07, 0x3a2a1c); k(s * .5, 2.42, .85, .7, .08, .4, 0xd8c8a0); for (let i = 0; i < 3; i++) k(s * (.35 + i * .22), 2.5, .72 + i % 2 * .1, .08, .28, .08, 0xd8c8a0); } K.takista(x - 1, 0, z - 1, x + 1, 2.2, z + 1); }
    else if (liik == 'karu') { for (const s of [-.24, .24]) { k(s, 0, 0, .3, .8, .36, 0x4a2c18); k(s * 2.1, 1.15, .12, .2, .75, .22, 0x4a2c18); o(s * .8, 2.42, .05, .1, 0x3a2010); } o(0, 1.25, 0, .55, 0x533218, 1, 1.35, .85); o(0, 2.12, .05, .34, 0x533218); o(0, 2.05, .33, .16, 0x9a7a54, 1, .8, 1.2); o(0, 2.09, .52, .05, 0x141010); for (const s of [-.12, .12]) o(s, 2.2, .34, .035, 0x141010); K.ring(x, z, .65); }
    else if (liik == 'rebane' || liik == 'ilves') { const r = liik == 'rebane', c = r ? 0xd0682a : 0xc09058; jalad(.38, .1, .28, r ? 0x2a1a10 : 0xa87a48, .08); o(0, .55, 0, .24, c, .8, .85, 1.7); o(0, .8, .45, .17, c); o(0, .76, .62, .08, r ? 0xf0e8d8 : c, 1, .8, 1.6); for (const s of [-.09, .09]) { k(s, .92, .43, .07, .16, .05, r ? 0x2a1a10 : 0x2a2018); o(s * .7, .85, .59, .025, 0x141010); } if (r) { o(0, .55, -.6, .13, c, 1, 1, 2.4); o(0, .55, -.9, .09, 0xf4f0e6); } else o(0, .65, -.45, .08, 0x2a2018); K.ring(x, z, .4); }
    else if (liik == 'siga') { jalad(.35, .18, .38, 0x2a2018, .12); o(0, .65, 0, .4, 0x4a4038, .9, .95, 1.5); o(0, .68, .65, .24, 0x4a4038, 1, .9, 1.3); o(0, .62, .98, .1, 0x8a6a5a); for (const s of [-.13, .13]) { k(s, .85, .6, .1, .18, .06, 0x2a2018); k(s, .52, .9, .04, .14, .04, 0xf0e8d0); } K.ring(x, z, .6); }
    else { k(0, 0, 0, .6, .9, .6, 0x8a6a48); o(0, 1.15, 0, .2, 0x20262e, 1, 1, 1.4); o(0, 1.42, .2, .11, 0x1c3a3a); o(0, 1.4, .33, .05, 0xe8d8a0, 1, .8, 2); k(0, 1.0, -.38, .5, .55, .04, 0x16181c); for (const s of [-.06, .06]) o(s, 1.48, .27, .025, 0xc83030); K.takista(x - .3, 0, z - .3, x + .3, 1.5, z + .3); }
  };
  const kuusk = (K, x, z, h = 2.4) => { sil(K, x, 0, z, .08, .1, .4, 0x5a3a22, 6); for (let i = 0; i < 4; i++) sil(K, x, .4 + i * h * .2, z, .02, .6 - i * .1, h * .32, i % 2 ? 0x2f5a30 : 0x38683a, 8); K.ring(x, z, .4); };
  const seen = (K, x, z, c, s = 1, y = 0) => { sil(K, x, y, z, .05 * s, .07 * s, .18 * s, 0xf0e8d8, 6); kera(K, x, y + .2 * s, z, .15 * s, c, 1, .55, 1); };
  Koht({
    id: 'sagadi_mois', nimi: 'Sagadi mõis', x: 75897, z: -13751, a: 2.915, r: 40, kaugus: 450, etak: [317096, 314109], takso: [75938.6, -13877.6, -0.32],
    valis(K) {
      const W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      maja(K);
      const P = Pliiats(K), KV = 0xc8c2b2, m = -1.1;
      // the broad front steps and the landing at the door
      const all = maa(m, 16); kast(K, m, -1, 12.5, 6, Y1 + 1, 1.6, KV); K.pind(m - 3, 11.4, m + 3, 13.3, Y1);
      for (let i = 0; i < 6; i++) kast(K, m, all - .4, 13.55 + i * .5, 6 + i * .5, (Y1 - all) * (6 - i) / 6 + .4 - .02, .5, i % 2 ? KV : 0xbab4a2);
      K.pind(m - 3.6, 13.3, m + 3.6, 16.3, (x, z) => Y1 - (Y1 - all) * max(0, min(1, (z - 13.3) / 3)));
      for (const s of [-1, 1]) { K.takista(m + s * 3 - .15, 0, 11.6, m + s * 3 + .15, Y1 + .9, 13.3); kast(K, m + s * 3, Y1, 13.1, .5, .5, .5, KV); sil(K, m + s * 3, Y1 + .5, 13.1, .28, .14, .45, VA, 8); kera(K, m + s * 3, Y1 + 1.1, 13.1, .26, 0x3f6a30); }
      K.uks(m, 11.95, 0, { to: 'saal', label: 'Astu härrastemajja', y: Y1, w: 2 });
      // the yard: gravel to the gate, a round lawn, lamps
      const ceil = Math.ceil, tee = (x0, z0, x1, z1, w, c) => { const n = ceil(hypot(x1 - x0, z1 - z0) / 4), dx = (z1 - z0) / hypot(x1 - x0, z1 - z0) * w / 2, dz = -(x1 - x0) / hypot(x1 - x0, z1 - z0) * w / 2; for (let i = 0; i < n; i++) { const q = (t, s) => { const x = x0 + (x1 - x0) * t / n + dx * s, z = z0 + (z1 - z0) * t / n + dz * s; return [x, maa(x, z) + .07, z]; }; P.f(c, q(i, -1), q(i, 1), q(i + 1, 1), q(i + 1, -1)); P.f(c, q(i + 1, -1), q(i + 1, 1), q(i, 1), q(i, -1)); } };
      tee(m, 16.2, -2.8, 120, 4, 0xc4b48c); tee(m, 22, 54, 100, 2.5, 0xc4b48c); tee(54, 100, 57, 119, 2.5, 0xc4b48c); tee(m, 22, -41, 106.7, 2.5, 0xc4b48c);
      for (let i = 0; i < 26; i++) { const a = i / 26 * PI * 2, x = 13 + sin(a) * 3.2, z = 55 + cos(a) * 3.2; kera(K, x, maa(x, z) + .28, z, .12, [0xc8402e, 0xe8c030, 0xf0f0f0, 0x8a4ab0][i % 4]); } { const y = maa(13, 55); sil(K, 13, y - .2, 55, 3.6, 3.7, .35, 0x3f6a30, 20); sil(K, 13, y, 55, 1.6, 1.8, .5, KV, 14); sil(K, 13, y + .5, 55, .2, .3, 1.2, KV, 8); sil(K, 13, y + 1.7, 55, .8, .25, .35, KV, 12); K.ring(13, 55, 1.8); }
      for (const [x, z] of [[-7, 30], [4, 30], [-8, 75], [3, 75]]) { const y = maa(x, z); sil(K, x, y, z, .06, .09, 2.8, 0x22262a, 6); kast(K, x, y + 2.8, z, .34, .4, .34, K.mat(0xffe8a8, { emissive: 0x605020 })); kast(K, x, y + 3.2, z, .44, .08, .44, 0x22262a); K.ring(x, z, .1); }
      pink(K, -9, 45, H2, 1.8, PU, maa(-9, 45));
      const posti = (x, z, i, w, a) => { const y = maa(x, z); for (const s of [-1, 1]) kast(K, x + s * w * .4 * cos(a), y, z - s * w * .4 * sin(a), .08, 1.1, .08, TU); silt(K, i, x + sin(a) * .03, y + 1.3, z + cos(a) * .03, w, a); silt(K, i, x - sin(a) * .03, y + 1.3, z - cos(a) * .03, w, a + PI); K.ring(x, z, .25); };
      posti(-9, 118, 0, 2.6, 0);
      // the gatehouse: two piers, the arch between, the clock in its gable and a bell shaped roof
      { const gx = -2.85, gz = 124, y = min(maa(gx, gz), maa(gx, 127));
        for (const s of [-1, 1]) { kast(K, gx + s * 2.7, y - .5, gz, 2.4, 5.5, 5.4, ROOSA, true); for (const q of [-1, 1]) { kast(K, gx + s * 1.55, y, gz + q * 2.72, .35, 4.6, .12, VA); kast(K, gx + s * 3.75, y, gz + q * 2.72, .35, 4.6, .12, VA); kast(K, gx + s * 2.65, y + 1.4, gz + q * 2.72, 1, 1.6, .08, VA); kast(K, gx + s * 2.65, y + 1.55, gz + q * 2.76, .7, 1.3, .06, KLAAS); } }
        kast(K, gx, y + 3.4, gz, 3, 1.6, 5.4, ROOSA); for (const q of [-1, 1]) { for (let i = 0; i < 8; i++) { const a = i / 7 * PI; kast(K, gx - cos(a) * 1.5, y + 2.7 + sin(a) * .7, gz + q * 2.72, .42, .3, .14, VA); } }
        kast(K, gx, y + 5, gz, 8.2, .35, 5.9, VA); for (const q of [-1, 1]) { const A = [gx - 2.6, y + 5.35, gz + q * 2.75], B = [gx + 2.6, y + 5.35, gz + q * 2.75], C = [gx, y + 7.3, gz + q * 2.75]; if (q > 0) P.f(ROOSA, A, B, C); else P.f(ROOSA, B, A, C); pilt(K, KELL, gx, y + 6.1, gz + q * 2.8, 1.35, 1.35, q > 0 ? 0 : PI); }
        kast(K, gx, y + 5.35, gz, 5.4, .5, 5, KATUS); sil(K, gx, y + 5.8, gz, 1.5, 2.9, 1.3, KATUS, 8); sil(K, gx, y + 7.1, gz, .8, 1.5, .7, KATUS, 8); kast(K, gx, y + 7.8, gz, 1, 1.1, 1, VA); kera(K, gx, y + 9.3, gz, .65, KATUS, 1, 1.3, 1); sil(K, gx, y + 10, gz, .03, .08, 1.2, KU, 6);
        const osuti = [.34, .5].map(l => { const g = new THREE.Group(); K.g.add(g); K.lahti(g); g.position.set(gx, y + 6.1, gz + 2.84); K.mesh(new THREE.BoxGeometry(.06, l, .02), K.mat(0x141414), 0, l / 2, 0, g); return g; });
        K.tick(() => { const h = K.G?.kell ?? 12; osuti[0].rotation.z = -(h % 12) / 12 * PI * 2; osuti[1].rotation.z = -(h % 1) * PI * 2; });
        teg(K, 'kell', gx, 129.2, 'Vaata tornikella', () => { const h = floor(K.G?.kell ?? 12); toast(K, K.pick(['kell on ' + h + ' läbi', 'kell käib, sina seisad', 'umbes õlle aeg'])); punkt(K, 'torn', 40, 'vaatasid Sagadi tornikella'); }, { y: maa(gx, 129), r: 2 });
        K.inimene({ x: gx - 3.4, z: 129.2, y: maa(gx - 3.4, 129.2), a: 0, nimi: 'väravavaht Osvald', jutt: ['kella all läbi, soovi midagi', 'mõis otse, mets vasakul, voodi paremal', 'kell on 1795st. patareid pole vahetanud'], look: { top: 0x3a3a48, hair: 0xc8c8c8, age: 70 } }); }
      // signs and doors of the museum and the stables
      { const y = maa(56, 119); silt(K, 1, 54.9, y + 3.1, 119.1, 3.4, H2); kast(K, 54.75, y, 119.1, .16, 2.5, 1.6, TU); kast(K, 54.82, y, 119.1, .06, 2.3, 1.3, PU); K.uks(55, 119.1, H2, { to: 'muuseum', label: 'Astu metsamuuseumi', y }); loom(K, 'karu', 57.5, 115, H2); }
      { const y = maa(-42, 106.7); silt(K, 2, -43.2, y + 3.1, 106.7, 2.8, H2); kast(K, -43.35, y, 106.7, .16, 2.5, 1.6, TU); kast(K, -43.28, y, 106.7, .06, 2.3, 1.3, PU); K.uks(-43.1, 106.7, H2, { to: 'hotell', label: 'Astu hotelli', y }); }
      // the pond behind the house: a bench and ducks
      pink(K, 12, -74, PI, 1.8, PU, maa(12, -74));
      const pardid = [[5, -100], [-8, -112], [18, -108]].map(([x, z], i) => { const s = new THREE.Group(); K.g.add(s); K.lahti(s); const o = (r, c, a, b, d) => K.mesh(K.sph(r, 7, 5), K.mat(c), a, b, d, s); o(.2, 0x7a5a3a, 0, .1, 0).scale.set(1, .7, 1.5); o(.1, 0x2a5a3a, 0, .32, .25); o(.04, 0xe8a020, 0, .3, .37); return { s, x, z, y: maa(x, z) + 1.5, i }; });
      K.tick((dt, t) => { for (const p of pardid) { const a = t * .2 + p.i * 2.3; p.s.position.set(p.x + sin(a) * 4, p.y + sin(t * 3 + p.i) * .02, p.z + cos(a) * 4); p.s.rotation.y = a + H2; } });
      nali(K, 'pardid', 12, -76, 'Prääksu pardid', ['part prääksus vastu', 'nad arvavad, et sa oled saiamees', 'üks part ignoreeris sind täielikult'], 'pardid', 30, 'rääkisid partidega', 'pick', { y: maa(12, -76), r: 2 });
      P.lopp();
    },
    kauge(K) { K.G?.W?.ground(75897, -13751); maja(K, true); },
    sees: {
      saal: { h: 5, valgus: { taevas: 0xfff0e0, maa: 0x8a6a68 }, tee(K) {
        tuba(K, 14, 10, { h: 5, sein: 0xe8c4bc, porand: 0xb08850, porand2: 0x8a6238, aknad: [['S', -4.5], ['S', 4.5], ['N', -2.2], ['N', 2.2]], uksed: [['S', 0, null, 'Mine õue'], ['E', 2, 'salong', 'Salongi']] });
        // the painted ceiling, stoves, a harpsichord, portraits
        pilt(K, LAGI, 0, 4.97, 0, 6, 6, 0, H2); for (const s of [-1, 1]) { kast(K, 0, 4.9, s * 3.1, 6.3, .08, .15, KU); kast(K, s * 3.1, 4.9, 0, .15, .08, 6.3, KU); }
        ahi(K, -6.2, -4.3, 5); ahi(K, 6.2, -4.3, 5); klaver(K, -5.2, 1.2); for (let i = 0; i < 4; i++) pilt(K, PORTREE(i), [-5, -.7, .7, 5][i], 3, -4.96, .9, 1.2, 0);
        for (const x of [-4, -2.6, 2.6, 4]) tool(K, x, -4.4, 0, 0x8a2a48); pink(K, -6.5, -1.7, H2, 1.8, 0x8a2a48);
        kroon(K, -3, 0, 5, 3.6); kroon(K, 3, 0, 5, 3.6); K.valgus(-3, 4, 0, 0xffdca8, 9, 14); K.valgus(3, 4, 0, 0xffdca8, 9, 14);
        nali(K, 'lagi', 0, 2.2, 'Vaata laemaali', ['ingel näitab sulle näpuga', 'pilved, pilved, üks paljas põlv', 'kael jäi kangeks', 'seitse laemaali, sina nägid ühte'], 'lagi', 50, 'vahtisid lage');
        teg(K, 'klaver', -5.2, -.35, 'Mängi klavessiini', () => { fx(K, 'accordion'); hoia(K, -5.2, -.1, 0, 3.5, mangib); toast(K, K.pick(['plim plim, väga 1795', 'portree kortsutas kulmu', 'härrad tõusid ja tantsisid. ei tantsinud'])); punkt(K, 'klavessiin', 80, 'mängisid Sagadi saalis'); });
        teg(K, 'valss', 0, 0, 'Tantsi valssi', () => { fx(K, 'accordion'); hoia(K, 0, 0, PI, 6, tants, 0, () => punkt(K, 'valss', 90, 'keerutasid saalis')); hiljem(K, 2, () => mina(K, 'üks kaks kolm, üks kaks, ai')); }, { r: 1.6 });
        K.inimene({ x: 2.4, z: -2, a: -.6, pose: 'tantsib', nimi: 'proua Ottilie', jutt: ['astute varbale. juba enne tulekut', 'maja pikendati kaks korda, seelik ka', 'valss või viinaralli, valige'], look: { top: 0x4a7a9a, hair: 0xe8e4dc, age: 58, female: 1 } });
        K.inimene({ x: 4.2, z: 3.2, a: -2.4, nimi: 'giid Merike', jutt: ['lagi on maalitud, palun mitte katsuda', 'saal paremal, mets on üle õue', 'rõdu klaasid on neljas toonis, nagu teie nägu'], look: { top: 0x3a4a3a, hair: 0x8a4a2a, glasses: 1, age: 39, female: 1 } });
      } },
      salong: { h: 4.4, valgus: { taevas: 0xf0f4e8, maa: 0x6a7058 }, tee(K) {
        tuba(K, 10, 8, { h: 4.4, sein: 0xb8ccc8, aknad: [['N', -2.5], ['N', 2.5], ['E', 0]], uksed: [['W', 1.5, 'saal', 'Tagasi saali']], kardin: 0xc08a2a });
        laud(K, 0, -.8, 1.6, 1.6, PU, VA); for (const [x, z, a] of [[-1.3, -.8, H2], [1.3, -.8, -H2], [0, -2.1, 0]]) tool(K, x, z, a, 0x3a5a7a); sil(K, 0, .77, -.8, .12, .16, .22, 0xf8f4ea, 10); for (const s of [-.45, .45]) sil(K, s, .77, -.6, .06, .05, .1, 0xf8f4ea, 8); kera(K, .2, .86, -1.3, .14, 0xc8903a, 1.5, .6, 1);
        ahi(K, -4.2, -3.2, 4.4); K.asi('diivan', 2.6, 3.3, PI); pilt(K, PORTREE(2), -.8, 2.6, -3.96, 1.1, 1.3, 0); pilt(K, KAART, .8, 2.4, -3.96, 1.4, 1.2, 0); kroon(K, 0, -.8, 4.4, 3.2); K.valgus(0, 3.6, 0, 0xfff0c8, 9, 12);
        teg(K, 'kohv', 0, .6, 'Joo kohvi', () => { fx(K, 'gulp'); jook(K, -8); mina(K, K.pick(['väike tass, suur asi', 'silmad läksid lahti', 'mõisnik lahustuvat ei joonud'])); punkt(K, 'kohv', 40, 'jõid salongis kohvi'); });
        nali(K, 'kaart', 1.4, -3, 'Uuri metsakaarti', ['mets, mets, mets, mõis', 'punane joon: siit läksid eelmised eksima', 'sa oled siin. vist'], 'kaart', 30, 'uurisid vana kaarti');
        K.inimene({ x: -2.6, z: 1, a: 2, nimi: 'toatüdruk Anni', jutt: ['kook on eilne, kohv on tänane', 'tassi väike sõrm püsti', 'ärge istuge tooliga kaldu'], look: { top: 0x2a2a34, hair: 0xd8b050, age: 25, female: 1 } });
      } },
      muuseum: { h: 4.2, valgus: { taevas: 0xe8f4d8, maa: 0x5a6a40 }, tee(K) {
        tuba(K, 16, 12, { h: 4.2, sein: 0x8aa078, alus: 0x6a4a30, porand: 0x6a7a44, porand2: 0x60703e, liist: 0x8a6a48, aknad: [['N', -5], ['N', 5]], uksed: [['S', 0, null, 'Mine õue'], ['W', 2.5, 'maaalune', 'Mine maa alla']], kardin: 0x4a6a3a });
        loom(K, 'poder', -4, -3, .6); loom(K, 'karu', 0, -4.8, 0); loom(K, 'rebane', 3, -3.6, -.7); loom(K, 'siga', 5.6, -2, -1.2); loom(K, 'ilves', 6.4, 2.4, -2); loom(K, 'metsis', -6.8, -.6, 1.4);
        for (const [x, z, h] of [[-7.1, -5, 2.8], [-6, -5.3, 2], [7.1, -5, 2.6], [2, -5.3, 1.8], [-2, -5.3, 2.4], [7.2, 4.8, 2.2], [-7.2, 4.8, 2.6]]) kuusk(K, x, z, h);
        kast(K, 0, 0, -.2, 2.6, .7, 1.2, 0x6a4a30, true); kast(K, 0, .7, -.2, 2.5, .06, 1.1, 0x4a6a30); for (let i = 0; i < 7; i++) seen(K, -1 + i * .33, -.2 + (i % 2 ? .25 : -.25), [0xc83020, 0xb08040, 0xe0c020, 0x8a5a30][i % 4], 1, .76);
        pink(K, 4, 3.6, PI, 1.8, 0x8a6a48);
        K.valgus(-3, 3.6, -2, 0xfff4d0, 9, 13); K.valgus(4, 3.6, -1, 0xfff4d0, 8, 12);
        const lind = rida(K, ['kuku! kägu luges sulle kaks aastat', 'UHUU. öökull või onu', 'rähn: tok tok tok', 'metsis laksutas. ta on kurt ainult siis']);
        teg(K, 'lind', -5.6, 1.6, 'Kuula linnulaulu', () => { fx(K, 'ring'); toast(K, lind()); punkt(K, 'lind', 40, 'kuulasid linde'); });
        teg(K, 'karu', 0, -3.4, 'Silita karu', () => { fx(K, 'slap'); toast(K, K.pick(['karu ei hammusta enam', 'karvane nagu Torja selg', 'silt ütles: ära pai karu'])); punkt(K, 'karu', 60, 'silitasid karu'); });
        teg(K, 'seen', 0, 1.2, 'Tunne seent', () => { const g = G(K); g.vali?.('mis seen see punane on v', [['kukeseen', 0], ['kärbseseen', 1], ['šampinjon', 0]].map(([l, o]) => ({ label: l, fn: () => { toast(K, o ? 'õige! ära söö' : 'vale. haiglasse'); if (o) punkt(K, 'seen', 70, 'tundsid seene ära'); } }))); });
        pilt(K, KAART, -3, 2.3, -5.96, 2.2, 1.7, 0); silt(K, 3, 0, 3.2, -5.96, 2.4, 0);
        K.inimene({ x: -2.4, z: 2.6, a: 2.4, nimi: 'metsavaht Ilmar', jutt: ['põder on päris. enam ei jookse', 'karu magab seistes, ära ärata', 'maa all elab rohkem rahvast kui Raplas', 'sööki metsas ei jäeta maha, ainult sina'], look: { top: 0x3a4a2a, hair: 0x8a8a7a, age: 61 } });
      } },
      maaalune: { h: 2.6, valgus: { taevas: 0xffe0b0, maa: 0x7a5a3a, jou: 2.2 }, tee(K) {
        tuba(K, 9, 7, { h: 2.6, sein: 0x7a5434, porand: 0x6a4428, porand2: 0x5e3c22, lagi: 0x4a3420, liist: 0x2a1a10, uksed: [['E', 1.5, 'muuseum', 'Tule maa peale']] });
        for (let i = 0; i < 14; i++) { const x = -4.2 + i * .62; sil(K, x, 1.6 + (i % 3) * .2, -3.45, .02, .09, 1.1 - (i % 3) * .2, 0x8a6a48, 5); } for (let i = 0; i < 24; i++) kera(K, -4.4 + (i * 1.9) % 8.6, .3 + (i * .7) % 1.9, -3.48, .07 + i % 3 * .03, 0x8a8078);
        // a mole as big as a dog, an ant hill, a worm
        kera(K, -2.8, .5, -2, .5, 0x26222a, 1, .95, 1.3); kera(K, -2.8, .5, -1.3, .14, 0xd89090); for (const s of [-.35, .35]) { kera(K, -2.8 + s, .2, -1.5, .17, 0xd89090, 1, .5, 1.3); kera(K, -2.8 + s * .4, .72, -1.5, .04, 0x0a0a0a); } K.ring(-2.8, -1.9, .65);
        sil(K, 1.2, 0, -2.2, .1, 1, 1.1, 0x8a5a30, 12); for (let i = 0; i < 12; i++) kera(K, 1.2 + sin(i * 2.1) * (.9 - i * .06), .1 + i * .08, -2.2 + cos(i * 2.1) * (.9 - i * .06), .05, 0x1a0c08, 1, 1, 1.6); K.ring(1.2, -2.2, 1);
        for (let i = 0; i < 8; i++) kera(K, -3.6 + i * .2, .12 + abs(sin(i)) * .14, .6 + sin(i * 1.3) * .2, .13, 0xd88888);
        K.valgus(-2, 2.2, -1, 0xffc070, 10, 9); K.valgus(2, 2.2, 0, 0xffc070, 10, 9);
        nali(K, 'mutt', -2.8, -.5, 'Paita mutti', ['mutt ei näe, aga haistab õlut', 'ta on su aknast muru tellinud', 'pehme nagu pühapäev'], 'mutt', 50, 'paitasid mutti');
        nali(K, 'sipel', 1.2, -.7, 'Torgi sipelgapesa', ['AI AI AI püksis on', '200000 sipelgat vaatasid sind', 'kuninganna ei võta vastu'], 'sipel', 50, 'häirisid sipelgariiki', 'slap');
        nali(K, 'uss', -3, 1.4, 'Loe ussi', ['üks uss. või kaks pool ussi', 'uss küsis, kas on õnge ka'], 'uss', 30, 'lugesid ussi', 'pick');
      } },
      hotell: { h: 3.2, valgus: { taevas: 0xffe8d0, maa: 0x6a5048 }, tee(K) {
        tuba(K, 8, 7, { h: 3.2, sein: 0xe4d4b0, alus: 0x7a5434, aknad: [['N', -1.5], ['N', 1.8]], uksed: [['S', 0, null, 'Mine õue']], kardin: 0x2f5a4a });
        K.asi('voodi', -2.8, -2.4, 0); K.asi('voodi', -.2, -2.4, 0); K.asi('kummut', -1.5, -3.2, 0); K.asi('lamp', 3.4, -3, 0); K.asi('tugitool', 3, -1.4, -1.9); laud(K, 2.2, .2, .7, .7); sil(K, 2.2, .77, .2, .07, .07, .26, 0x2f5a3a); kast(K, -3.6, 0, 1, .6, 1, .7, 0xe8e8e4, true); kast(K, -3.28, .5, 1.2, .05, .3, .04, 0x8a8a8a);
        kera(K, -2.8, .75, -3, .16, 0x8a6a48); for (const s of [-.11, .11]) kera(K, -2.8 + s, .9, -3, .07, 0x8a6a48);
        K.valgus(0, 2.8, 0, 0xffd8a8, 8, 10);
        teg(K, 'maga', -1.5, -1.6, 'Jää ööbima', () => { if (!maksa(K, 15)) return; hoia(K, -2.8, -2.3, 0, 5, lamab, .55, () => { const S = G(K).S; if (S) S.drunk = 0; G(K).varu?.elu?.ravi?.(100); toast(K, 'ärkasid nagu uus mees'); punkt(K, 'oobima', 80, 'ööbisid mõisas'); }); hiljem(K, 2, () => mina(K, 'KRRR... põder... KRRR')); });
        nali(K, 'minibaar', -2.6, 1, 'Ava minibaar', ['minibaaris on üks kurk', 'šokolaad eelmiselt külaliselt', 'külm õhk, tasuta'], 'minibaar', 30, 'uurisid minibaari');
        K.inimene({ x: 1.6, z: 2, a: -2.5, nimi: 'perenaine Tiiu', jutt: ['öö viisteist eurot, norskamine hinna sees', 'saapad ukse taha, mitte voodisse', 'hommikusöök kaheksast, sina ärkad üheteist'], look: { top: 0x6a3a5a, hair: 0x6a4a2a, age: 48, female: 1 } });
      } }
    }, tapp: []
  });
}
