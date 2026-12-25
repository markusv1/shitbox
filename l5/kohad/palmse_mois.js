// Palmse mõis: the pinkish baroque main house with side wings under gables, the double front stair with lions, park with swans and a rotunda, the distillery, and every room to walk through. Frame: the middle of the main house, +z out of the front door.
{
  const SILDID = ['PALMSE MÕIS', 'VIINAVABRIK', 'ÄRA SÖÖDA LUIKI', 'MITTE KATSUDA'];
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
  const ROOSA = 0xe7b7a0, KIVI = 0x9a958a, KATUS = 0x9a4634, KLAAS = 0x34424e, Y1 = 1.5, Y2 = 5.7, YR = 8.8, HARI = 13;
  // the outline of the real house
  const RING = [[-11.8, 9.2], [-11.9, -1.9], [-14.4, -1.9], [-14.4, -5], [-11.7, -5.1], [-11.7, -8.4], [-5.8, -8.4], [-5.6, -11.6], [7.1, -11.6], [7, -7.8], [12.9, -7.8], [13, -3.9], [15.5, -3.8], [15.5, -.8], [13, -.8], [13.1, 9], [4.5, 9.1], [4.6, 6.3], [-2.8, 6.4], [-2.8, 9.2]];
  const aken = (W, t, y, w, h, kaar) => { W.r(VA, t - w / 2 - .14, t + w / 2 + .14, y - .12, y + h + .14, .05); W.r(KLAAS, t - w / 2, t + w / 2, y, y + h, .07); W.r(VA, t - .035, t + .035, y, y + h, .085); for (const v of [.34, .68]) W.r(VA, t - w / 2, t + w / 2, y + h * v, y + h * v + .06, .085); W.r(VA, t - w / 2 - .25, t + w / 2 + .25, y - .2, y - .1, .11); if (kaar) W.r(0xd9a48c, t - w / 2 - .2, t + w / 2 + .2, y + h + .24, y + h + .4, .09); };
  function maja(K, far) {
    const P = Pliiats(K);
    let ring = RING; if (ring.reduce((s, p, i) => { const q = ring[(i + 1) % ring.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0) > 0) ring = [...ring].reverse();
    ring.forEach((p, i) => { const W = lai(P, p, ring[(i + 1) % ring.length]); W.r(KIVI, 0, W.L, -1.5, Y1, .06); W.r(ROOSA, 0, W.L, Y1, YR); W.r(VA, 0, W.L, Y1, Y1 + .22, .1); W.r(VA, 0, W.L, Y2 - .35, Y2 - .05, .1); W.r(VA, -.15, W.L + .15, YR - .45, YR, .2);
      if (W.L > 1.5) for (const t of [.22, W.L - .22]) W.r(VA, t - .2, t + .2, Y1, YR - .45, .08);
      if (far) return; K.kastR(...W.mid, W.b, W.L / 2 + .1, .15, -2, 9, null);
      const n = floor((W.L - .5) / 2.05); for (let j = 0; j < n; j++) { const t = W.L / 2 + (j - (n - 1) / 2) * min(2.6, (W.L - .7) / n); aken(W, t, Y1 + 1, 1.15, 2.3, true); aken(W, t, Y2 + .35, 1.1, 1.85); W.r(VA, t - .55, t + .55, .45, 1.05, .08); W.r(KLAAS, t - .45, t + .45, .52, .98, .09); } });
    // the big hipped roof and the chimneys
    const x0 = -12.2, x1 = 13.5, z0 = -8.8, z1 = 9.6, zm = .4, e = 6.5;
    P.f(KATUS, [x0, YR, z1], [x1, YR, z1], [x1 - e, HARI, zm], [x0 + e, HARI, zm]); P.f(KATUS, [x1, YR, z0], [x0, YR, z0], [x0 + e, HARI, zm], [x1 - e, HARI, zm]); P.f(0x8a3e2e, [x1, YR, z1], [x1, YR, z0], [x1 - e, HARI, zm]); P.f(0x8a3e2e, [x0, YR, z0], [x0, YR, z1], [x0 + e, HARI, zm]);
    for (const [x, z] of [[-5, .4], [-1.5, .4], [3, .4], [6.5, .4]]) { kast(K, x, 11.8, z, .8, 2.2, .65, 0xe8dcc8); kast(K, x, 14, z, 1, .2, .85, TU); }
    // a gable: over the two wings in front, the high one with the oval window behind
    const viil = (xa, xb, z, s, top) => { const m = (xa + xb) / 2, L = [s > 0 ? xa : xb, YR, z], R = [s > 0 ? xb : xa, YR, z], A = [m, top, z]; P.f(ROOSA, L, R, A); const B = [m, top, zm]; P.f(KATUS, A, [R[0], YR, z], [R[0], YR, zm + s * 3], B); P.f(KATUS, [L[0], YR, zm + s * 3], [L[0], YR, z], A, B); const W = lai(P, [L[0], z], [R[0], z]), h = top - YR;
      for (const [a, b] of [[[0, YR], [W.L / 2, top]], [[W.L / 2, top], [W.L, YR]]]) P.f(VA, W.at(a[0], a[1] - .22, .14), W.at(b[0], b[1] - .22, .14), W.at(b[0], b[1] + .08, .14), W.at(a[0], a[1] + .08, .14)); W.r(VA, -.2, W.L + .2, YR - .05, YR + .14, .18);
      const c = W.at(W.L / 2, YR + h * .38, .06); for (const [r, col, o] of [[.62, VA, .02], [.46, KLAAS, .04]]) for (let i = 0; i < 12; i++) { const q = i / 12 * PI * 2, q2 = (i + 1) / 12 * PI * 2; P.f(col, W.at(W.L / 2, YR + h * .38, .05 + o), W.at(W.L / 2 + cos(q) * r, YR + h * .38 + sin(q) * r * .72, .05 + o), W.at(W.L / 2 + cos(q2) * r, YR + h * .38 + sin(q2) * r * .72, .05 + o)); } };
    viil(-11.8, -2.8, 9.2, 1, 11.9); viil(4.5, 13.1, 9.1, 1, 11.9); viil(-5.7, 7.1, -11.6, -1, 13.2);
    // the dressed up roof window in the middle of the front
    { const W = lai(P, [-1, 7], [2.8, 7]); W.r(ROOSA, 0, W.L, 8.8, 11); W.r(VA, -.15, W.L + .15, 10.9, 11.1, .08); P.f(ROOSA, W.at(0, 11.1), W.at(W.L, 11.1), W.at(W.L / 2, 12.2)); aken(W, W.L / 2, 9.3, 1.3, 1.4); for (const s of [0, W.L]) { W.r(VA, s - .2, s + .2, 9, 10.9, .1); kera(K, ...W.at(s, 11.35, .1), .2, KU); } kera(K, ...W.at(W.L / 2, 12.35, 0), .18, KU); }
    // the front door with its broken gable
    { const W = lai(P, [-2.8, 6.4], [4.6, 6.4]), m = 3.7; W.r(VA, m - 1.25, m + 1.25, Y1, Y1 + 3.3, .1); W.r(TU, m - .85, m + .85, Y1, Y1 + 2.8, .13); for (const s of [-.4, .4]) { W.r(PU, m + s - .28, m + s + .28, Y1 + .25, Y1 + 1.2, .15); W.r(KLAAS, m + s - .28, m + s + .28, Y1 + 1.45, Y1 + 2.55, .15); } for (const s of [-1, 1]) { P.f(VA, W.at(m + s * 1.45, Y1 + 3.35, .2), W.at(m + s * .35, Y1 + 4.05, .2), W.at(m + s * .35, Y1 + 3.75, .2)); if (s > 0) P.f(VA, W.at(m + 1.45, Y1 + 3.35, .21), W.at(m + .35, Y1 + 3.75, .21), W.at(m + .35, Y1 + 4.05, .21)); else P.f(VA, W.at(m - 1.45, Y1 + 3.35, .21), W.at(m - .35, Y1 + 4.05, .21), W.at(m - .35, Y1 + 3.75, .21)); } kera(K, ...W.at(m, Y1 + 3.95, .2), .22, KU); }
    P.lopp();
  }
  Koht({
    id: 'palmse_mois', nimi: 'Palmse mõis', x: 68747, z: -10853, a: -.628, r: 45, kaugus: 450, etak: [548207], takso: [68674.6, -10806.3, 2.14],
    valis(K) {
      const g = () => K.G, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      maja(K);
      // the terrace and the stair up to the door
      const P = Pliiats(K), KV = 0xcfc7b4, m = .9;
      kast(K, m, -.5, 8.6, 7.4, Y1 + .5, 4.6, KV); K.pind(-2.6, 6.4, 4.4, 10.9, Y1);
      const all = maa(m, 15);
      for (let i = 0; i < 8; i++) kast(K, m, all - .4, 11.15 + i * .5, 4.2, (Y1 - all) * (8 - i) / 8 + .4, .5, i % 2 ? KV : 0xc2baa8);
      K.pind(m - 2.1, 10.8, m + 2.1, 14.9, (x, z) => Y1 - (Y1 - all) * max(0, min(1, (z - 10.9) / 4)));
      for (const s of [-1, 1]) { const x = m + s * 2.3; K.takista(x - .2, 0, 10.9, x + .2, Y1 + .9, 14.6); K.takista(m + s * 3.6 - .2, Y1 - .2, 6.4, m + s * 3.6 + .2, Y1 + 1.1, 10.9); K.takista(min(m + s * 2.3, m + s * 3.8), Y1 - .2, 10.75, max(m + s * 2.3, m + s * 3.8), Y1 + 1.1, 11);
        for (let z = 6.8; z < 10.8; z += .6) sil(K, m + s * 3.55, Y1, z, .08, .08, .7, VA, 6); kast(K, m + s * 3.55, Y1 + .7, 8.65, .24, .14, 4.4, VA); for (let i = 0; i < 4; i++) sil(K, m + s * 2.3, Y1 - .4 * i - .4, 11.4 + i, .08, .08, .75, VA, 6);
        // a stone lion at the foot
        const lz = 15.1, y = maa(x, lz); kast(K, x, y - .2, lz, .8, .8, 1, KV, true); kera(K, x, y + .9, lz - .1, .3, 0xb4ac98, 1, .9, 1.4); kera(K, x, y + 1.22, lz + .2, .27, 0xa8a08c); kera(K, x, y + 1.18, lz + .38, .14, 0xbcb4a0); for (const q of [-.17, .17]) kast(K, x + q, y + .6, lz + .34, .14, .18, .4, 0xb4ac98); }
      K.uks(m, 6.45, 0, { to: 'eeskoda', label: 'Astu mõisa', y: Y1, w: 1.8 });
      // forecourt: gravel, a round flower bed, two lamps
      const ketas = (x, z, r, c, up = .05, n = 16) => { for (let i = 0; i < n; i++) { const a = i / n * PI * 2, b = (i + 1) / n * PI * 2, q = (a, r) => [x + sin(a) * r, maa(x + sin(a) * r, z + cos(a) * r) + up, z + cos(a) * r]; P.f(c, [x, maa(x, z) + up, z], q(a, r), q(b, r)); } };
      ketas(m, 27, 9, 0xc8b890, .06, 24); ketas(m, 27, 3.6, 0x4f7a34, .12); for (let i = 0; i < 18; i++) { const a = i / 18 * PI * 2, r = 2.6 + (i % 2) * .5, x = m + sin(a) * r, z = 27 + cos(a) * r; kera(K, x, maa(x, z) + .22, z, .11, [0xc8402e, 0xe8c030, 0xf0f0f0][i % 3]); } sil(K, m, maa(m, 27), 27, .5, .7, .7, KV, 10); kera(K, m, maa(m, 27) + 1, 27, .42, 0x3f6a30, 1, 1.3, 1); K.ring(m, 27, .8);
      for (const x of [-8, 10]) { const y = maa(x, 19); sil(K, x, y, 19, .06, .09, 2.8, 0x22262a, 6); kast(K, x, y + 2.8, 19, .34, .4, .34, K.mat(0xffe8a8, { emissive: 0x605020 })); kast(K, x, y + 3.2, 19, .44, .08, .44, 0x22262a); K.ring(x, 19, .1); }
      const posti = (x, z, i, w, a) => { const y = maa(x, z); for (const s of [-1, 1]) kast(K, x + s * w * .4 * cos(a), y, z - s * w * .4 * sin(a), .08, 1.1, .08, TU); silt(K, i, x + sin(a) * .03, y + 1.3, z + cos(a) * .03, w, a); silt(K, i, x - sin(a) * .03, y + 1.3, z - cos(a) * .03, w, a + PI); K.ring(x, z, .25); };
      posti(-10, 24, 0, 2.8, 0);
      // flower beds and box hedges of the park behind the house
      for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const x = .9 + s * 6, z = -18 - i * 6, y = maa(x, z); kast(K, x, y - .2, z, 5, .5, 3.2, 0x3f6a30); kast(K, x, y + .3, z, 4, .12, 2.2, [0xb83a4a, 0xe0b830, 0x8a5ab0][i]); K.takista(x - 2.5, y - 1, z - 1.6, x + 2.5, y + .5, z + 1.6); }
      // the rotunda by the big pond
      const rx = 38, rz = -26, ry = maa(rx, rz); sil(K, rx, ry - .5, rz, 2.6, 2.8, .75, KV, 16); K.pind(rx - 1.9, rz - 1.9, rx + 1.9, rz + 1.9, ry + .25);
      for (let i = 0; i < 6; i++) { const a = i / 6 * PI * 2 + .52, x = rx + sin(a) * 2.1, z = rz + cos(a) * 2.1; sil(K, x, ry + .25, z, .15, .19, 2.8, VA, 8); K.ring(x, z, .2); } sil(K, rx, ry + 3.05, rz, 2.4, 2.4, .35, VA, 16); kera(K, rx, ry + 3.4, rz, 2.25, 0x6a8a7a, 1, .55, 1); kera(K, rx, ry + 4.75, rz, .2, KU);
      pink(K, 30, -18, -.9, 1.8, 0xe8e4d8);
      // swans on the pond
      const luiged = [[56, -40], [62, -36], [70, -45]].map(([x, z], i) => { const s = new THREE.Group(); K.g.add(s); K.lahti(s); const o = (geo, c, a, b, d) => { const q = K.mesh(geo, K.mat(c), a, b, d, s); return q; }; o(K.sph(.42), 0xfafaf6, 0, .2, 0).scale.set(1, .62, 1.5); o(K.cyl(.07, .1, .7, 6), 0xfafaf6, 0, .6, .5).rotation.x = .25; o(K.sph(.13), 0xfafaf6, 0, .97, .62); o(new T.BoxGeometry(.07, .06, .22), 0xe87820, 0, .95, .8); const y = maa(x, z) + 1.45; s.position.set(x, y, z); return { s, x, z, y, i }; });
      let sai = 0; K.tick((dt, t) => { for (const l of luiged) { const a = t * .12 + l.i * 2, k = sai > t ? .25 : 1; l.s.position.set(l.x + sin(a) * 3 * k - (sai > t ? 9 : 0), l.y + sin(t * 2 + l.i) * .02, l.z + cos(a) * 3 * k + (sai > t ? 4 : 0)); l.s.rotation.y = a + H2; } if (sai < 0) sai = t + 9; });
      posti(43, -31, 2, 1.8, -.9);
      const lr = rida(K, ['luik haaras saia, sõrm ka', 'nad vaatavad sind halvustavalt', 'üks susiseb. see on Torja moodi', 'saia sai otsa, luiged mitte']);
      teg(K, 'sai', 41, -30, 'Viska luikedele saia', () => { fx(K, 'slap'); sai = -1; toast(K, lr()); punkt(K, 'luik', 90, 'söötsid mõisa luiki'); }, { y: maa(41, -30), r: 2.2 });
      teg(K, 'lovi', m - 2.3, 16.2, 'Patsuta lõvi', () => { fx(K, 'slap'); toast(K, K.pick(['lõvi ei teinud väljagi', 'kivi. külm kivi', 'ta on siin 200 aastat oodanud pai'])); punkt(K, 'lovi', 40, 'patsutasid lõvi'); }, { y: maa(m - 2.3, 16) });
      K.inimene({ x: 8, z: 22, y: maa(8, 22), a: -.7, nimi: 'aednik Kalju', jutt: ['muru peal ei käi. või käi vaikselt', 'tiik on taga, luiged on kurjad', 'viinavabrik on üle pargi. ma ei saatnud sind', 'mõis on roosa. mitte punane, ROOSA'], look: { top: 0x3f5a38, hair: 0xb0b0b0, age: 63 } });
      // the distillery across the park: its chimney, sign and door
      { const x = -118.2, z = -99.9, y = maa(x, z); silt(K, 1, x, y + 3.3, z + .28, 3.2, 0); kast(K, x, y, z + .06, 1.5, 2.5, .14, TU); kast(K, x, y, z + .14, 1.2, 2.3, .04, PU);
        const cx = -128, cz = -122, cy = maa(cx, cz); sil(K, cx, cy, cz, .7, 1.1, 17, 0xa4513c, 10); sil(K, cx, cy + 17, cz, .9, .8, .5, 0x3a3432, 10);
        for (const s of [-2.4, -1.6]) tynn(K, x + s, z + .8, maa(x + s, z + .8));
        K.uks(x, z + .2, 0, { to: 'vabrik', label: 'Astu viinavabrikusse', y }); }
      P.lopp();
    },
    kauge(K) { K.G?.W?.ground(68747, -10853); maja(K, true); },
    sees: {
      eeskoda: { h: 4.4, valgus: { taevas: 0xfff0d8, maa: 0x8a7658 }, tee(K) {
        tuba(K, 11, 9, { h: 4.4, sein: 0xefe2c4, porand: 0xd8d0bc, porand2: 0x8a8578, aknad: [['S', -3.6], ['S', 3.6]], uksed: [['S', 0, null, 'Mine õue'], ['W', 1.5, 'salong', 'Rohelisse salongi'], ['E', 1.5, 'soogisaal', 'Söögisaali'], ['N', -3.6, 'yla', 'Mine üles'], ['N', 3.6, 'kelder', 'Mine keldrisse']] });
        // the grand stair with its gilded leaves
        for (let i = 0; i < 9; i++) kast(K, 0, 0, -2.4 - i * .23, 3.4 - i * .06, .22 * (i + 1), .23, i % 2 ? PU : 0x7c5630); kast(K, 0, .02, -2.35, 1.2, .24, .12, 0x8a2a38); K.takista(-1.8, 0, -4.5, 1.8, 2.6, -2.3);
        for (const s of [-1, 1]) for (let i = 0; i < 5; i++) { sil(K, s * 1.75, .22 * (i * 2), -2.4 - i * .46, .03, .03, .9, 0x26221e, 5); kera(K, s * 1.75, .22 * (i * 2) + .5, -2.4 - i * .46, .1, KU, 1, 1.4, .3); kera(K, s * 1.75, .22 * (i * 2) + .95, -2.4 - i * .46, .07, KU); }
        // the grandfather clock and the gold mirror
        kast(K, -5.1, 0, -1.6, .45, 2.1, .6, 0x5a3018, true); kast(K, -5.1, 2.1, -1.6, .55, .6, .7, 0x6b3a1c); pilt(K, KELL, -4.81, 2.4, -1.6, .42, .42, H2); kast(K, -4.86, .7, -1.6, .03, .9, .2, KU);
        kast(K, 5.46, .9, -1.6, .08, 2, 1.3, KU); kast(K, 5.42, 1, -1.6, .08, 1.8, 1.1, 0xb8ccd8); kast(K, 5.2, .8, -1.6, .5, .08, 1.4, KU); K.takista(4.95, 0, -2.3, 5.5, .9, -.9);
        for (let i = 0; i < 2; i++) pilt(K, PORTREE(i), -1.3 + i * 2.6, 3.2, -4.46, .9, 1.1, 0);
        kroon(K, 0, .5, 4.4); K.valgus(0, 3.6, 0, 0xffdca8, 9, 13);
        nali(K, 'kell', -4.2, -1.6, 'Vaata kella', ['kell näitab 1785. täpne', 'tik. tak. tik. ta mõtleb', 'kägu pole, see on inglise kell'], 'kell', 40, 'vaatasid vanaisa kella', 'ring');
        nali(K, 'peegel', 4.4, -1.6, 'Vaata peeglisse', ['mõisahärra moodi. peaaegu', 'juuksed nagu heinakuhi', 'kuldraam teeb ilusaks. natuke'], 'peegel', 40, 'imetlesid ennast kullas');
        K.inimene({ x: 2.6, z: .8, a: -1.1, nimi: 'ülemteener Aadu', jutt: ['tere tulemast. saapad püsivad jalas', 'vasakul salong, paremal söök', 'üleval magatakse, all keedetakse', 'härrat pole. ta on tiigi ääres, 200 aastat'], look: { top: 0x1c2030, hair: 0xd0d0d0, age: 66 } });
        pink(K, -4.2, 3.9, PI, 1.6, 0x8a2a38);
      } },
      salong: { h: 4.2, valgus: { taevas: 0xf4f4e0, maa: 0x6a7658 }, tee(K) {
        tuba(K, 11, 9, { h: 4.2, sein: 0x9ab48a, aknad: [['S', -3], ['S', 1], ['W', 0]], uksed: [['E', 1.5, 'eeskoda', 'Tagasi eeskotta']] });
        klaver(K, -3.2, -2.2); K.asi('diivan', 1.6, -3.9, 0); for (const s of [-1, 1]) tool(K, 1.6 + s * 2.2, -3.4, -s * .5, 0xd8d0b0); laud(K, 1.6, -2.3, 1.1, .7); sil(K, 1.3, .77, -2.3, .05, .05, .28, 0x2f5a3a); kyynal(K, 2, .77, -2.3);
        for (let i = 0; i < 4; i++) pilt(K, PORTREE(i), -.9 + i * 1.35, 2.7, -4.46, 1, 1.2, 0);
        ahi(K, 4.7, -3.6, 4.2); kroon(K, 0, 0, 4.2); K.valgus(0, 3.4, 0, 0xffe0b0, 9, 13);
        const kl = rida(K, ['mängisid Kirbuvalssi, esivanemad nutsid', 'üks klahv jäi põhja', 'saal plaksutas. saal on tühi', 'see oli peaaegu muusika']);
        teg(K, 'klaver', -3.2, -3.85, 'Mängi klaverit', () => { fx(K, 'accordion'); hoia(K, -3.2, -3.6, 0, 3.5, mangib); toast(K, kl()); punkt(K, 'klaver', 80, 'andsid mõisas kontserdi'); });
        teg(K, 'vein', 1.6, -1.4, 'Võta vahuveini', () => { fx(K, 'gulp'); jook(K, 9); mina(K, K.pick(['mullid läksid ninna', 'nagu parun', 'see oli kellegi teise klaas'])); punkt(K, 'vahu', 50, 'jõid salongis mullijooki'); });
        nali(K, 'pilt', .5, -3.2, 'Uuri esivanemaid', ['see seal on Kerbi moodi', 'kõigil sama nina. uhke nina', 'vanaema vaatab su taskuid'], 'pildid', 50, 'tutvusid võõraste esivanematega');
        K.inimene({ x: 3.3, z: .4, a: -2, pose: 'seisab', nimi: 'preili Juliane', jutt: ['klaver on 1840st, ära istu peale', 'kas te valssi tantsite või ainult kõnnite', 'ahju taga on soojem kui mu peigmehel'], look: { top: 0x7a5a9a, hair: 0x6a4024, age: 24, female: 1 } });
      } },
      soogisaal: { h: 4.2, valgus: { taevas: 0xfff0d8, maa: 0x7a5a48 }, tee(K) {
        tuba(K, 11, 9, { h: 4.2, sein: 0x9c4a42, alus: 0x5a3018, aknad: [['S', -1], ['S', 3], ['E', 0]], uksed: [['W', 1.5, 'eeskoda', 'Tagasi eeskotta']] });
        laud(K, .5, -1, 5.2, 1.4, PU, VA); for (let i = 0; i < 4; i++) { const x = -1.6 + i * 1.4; for (const s of [-1, 1]) { tool(K, x, -1 + s * 1.15, s > 0 ? PI : 0, 0x6b3a1c); sil(K, x, .77, -1 + s * .45, .19, .19, .03, 0xf8f4ea, 12); sil(K, x + .25, .77, -1 + s * .3, .04, .03, .16, 0xb8d0d8, 6); } }
        kera(K, -.9, .98, -1, .22, 0xb87038, 1.4, .8, 1); kera(K, .5, 1.02, -1, .26, 0x8a4a24, 1.6, .8, 1); for (const x of [-2, 2.4]) kyynal(K, x, .77, -1); for (let i = 0; i < 5; i++) kera(K, 1.8 + (i % 3) * .14, .86 + floor(i / 3) * .12, -1 + i % 2 * .1, .08, 0xc8402e);
        kast(K, -2.5, 0, -4.15, 2.4, 1.1, .6, 0x2a1a10, true); kast(K, -2.5, 1.1, -4.3, 2.2, 1.3, .3, 0x3a2416); for (let i = 0; i < 6; i++) sil(K, -3.3 + i * .32, 1.1, -4, .06, .06, .28, i % 2 ? 0x2f5a3a : 0x7a2028, 6);
        pilt(K, PORTREE(3), 2.2, 2.6, -4.46, 1.3, 1.5, 0); kroon(K, .5, -1, 4.2, 2.9); K.valgus(.5, 3.2, -1, 0xffdca8, 10, 13);
        teg(K, 'louna', -3, -1, 'Söö mõisa lõunat (6 €)', () => { if (!maksa(K, 6)) return; fx(K, 'gulp'); mina(K, K.pick(['part oli hea, taldrik ka', 'seitse käiku, kaheksas oli uni', 'kapsas. mõisas ka kapsas'])); punkt(K, 'louna', 70, 'sõid nagu mõisnik'); });
        teg(K, 'klaas', 3.9, -1, 'Tõsta toost', () => { fx(K, 'gulp'); jook(K, 10); mina(K, K.pick(['härra mõisniku terviseks', 'peigmehe mälestuseks', 'Opeli pika ea peale'])); punkt(K, 'toost', 60, 'ütlesid toosti'); });
        K.inimene({ x: -3.6, z: -3.2, a: .5, nimi: 'kokk Liisu', jutt: ['part on ahjus teisipäevast', 'supp on kuum, puhu ise', 'viimane külaline sõi lusika ka ära', 'istu, ma ei hammusta'], look: { top: 0xe8e4da, hair: 0xa86830, age: 51, female: 1 } });
      } },
      yla: { h: 3.7, valgus: { taevas: 0xfff0e0, maa: 0x7a5a58 }, tee(K) {
        tuba(K, 12, 9, { h: 3.7, sein: 0xa8424a, aknad: [['S', -3.5], ['S', 0], ['S', 3.5]], uksed: [['N', -4, 'eeskoda', 'Mine alla'], ['E', 1.5, 'raamatukogu', 'Raamatukokku']], kardin: 0xe8d8a8 });
        // the red salon and the four poster bed
        const bx = 3.7, bz = -2.6; K.asi('voodi', bx, bz, 0); for (const [i, j] of [[-.85, -1.1], [.85, -1.1], [-.85, 1.1], [.85, 1.1]]) sil(K, bx + i, 0, bz + j, .05, .06, 2.4, 0x5a3018, 6); kast(K, bx, 2.4, bz, 2, .18, 2.45, 0x7a1c2c); for (const i of [-.9, .9]) kast(K, bx + i, 1.1, bz - 1.05, .12, 1.3, .25, 0x7a1c2c);
        teg(K, 'voodi', bx - 1.5, bz + .3, 'Heida baldahhiini alla', () => { hoia(K, bx, bz + .1, 0, 5, lamab, .55, () => punkt(K, 'voodi', 60, 'magasid nagu parun')); hiljem(K, 1.5, () => mina(K, K.pick(['padi lõhnab naftaliini', 'keegi on siin enne norsanud', 'mõis on nüüd minu']))); });
        ahi(K, -1, -3.9, 3.7); K.asi('tugitool', -3.2, 1.2, 2.3); K.asi('tugitool', -1.3, 1.4, -2.5); laud(K, -2.3, .5, .7, .7); sil(K, -2.3, .77, .5, .09, .11, .12, 0xf8f4ea, 8);
        kast(K, 1, 0, -4.25, 1.1, .8, .45, 0x6b3a1c, true); kast(K, 1, 1, -4.4, .9, 1, .08, KU); kast(K, 1, 1.05, -4.36, .75, .88, .06, 0xb8ccd8);
        kroon(K, -1, .2, 3.7, 2.8, 0xf0ece4); K.valgus(0, 3, 0, 0xffd0b0, 9, 13);
        nali(K, 'puuder', 1, -3.4, 'Puuderda nina', ['puuder 1788. AEVASTUS', 'nüüd oled valge nagu lubjatünn', 'ilusam ei saanud, kahvatum küll'], 'puuder', 40, 'puuderdasid mõisapeeglis');
        K.inimene({ x: -3.2, z: 1.2, a: 2.3, pose: 'istub', nimi: 'proua Charlotte', jutt: ['ma ootan teed 1786. aastast', 'voodisse saabastega ei lähe', 'portselanlühter on Dresdenist, sina pole', 'kummitus käib teisipäeval, täna on vaba'], look: { top: 0x3a5a8a, hair: 0xe8e4dc, age: 72, female: 1 } });
      } },
      raamatukogu: { h: 3.7, valgus: { taevas: 0xf8ecd0, maa: 0x5a4a38 }, tee(K) {
        tuba(K, 9, 8, { h: 3.7, sein: 0x4a6050, alus: 0x4a2c18, aknad: [['S', -2], ['S', 2]], uksed: [['W', 1.5, 'yla', 'Tagasi salongi']] });
        const V = [0x8a2a30, 0x2a4a7a, 0x2f5a3a, 0x8a6a2a, 0x4a2a5a, 0x6a3a1c];
        const riiul = (x0, z, s, n) => { kast(K, x0 + n * .35, 0, z, n * .7 + .1, 2.9, .34, 0x4a2c18, true); for (let r = 0; r < 4; r++) { kast(K, x0 + n * .35, .3 + r * .65, z + s * .18, n * .7, .05, .04, 0x8a5a32); for (let i = 0; i < n * 5; i++) kast(K, x0 + .07 + i * .14, .35 + r * .65, z + s * .17, .1, .36 + (i * 7 + r * 3) % 5 * .045, .03, V[(i * 5 + r) % 6]); } };
        riiul(-4.2, -3.8, 1, 5); riiul(.7, -3.8, 1, 5); laud(K, 0, -.4, 2.4, 1.2, 0x5a3018); kast(K, -.3, .77, -.4, .5, .05, .35, 0xf0e8d0); for (let i = 0; i < 4; i++) kast(K, .5 + i * .07, .77, -.5 + i * .08, .14, .01, .2, VA); kyynal(K, .9, .77, -.1);
        tool(K, -1.7, -.4, H2, 0x2f4a38); tool(K, 1.7, -.4, -H2, 0x2f4a38); tool(K, 0, -1.5, 0, 0x2f4a38);
        kera(K, -3.6, 1.15, 1.6 - 3, .32, 0x4a7aa0); sil(K, -3.6, 0, -1.4, .04, .25, .85, 0x5a3018, 6); K.ring(-3.6, -1.4, .35);
        K.valgus(0, 3, -.5, 0xffd890, 9, 11);
        nali(K, 'raamat', -2.4, -3, 'Loe raamatut', ['"Kuidas pidada teenijaid", lk 1: maksa neile', 'raamat oli karp, sees pool võileiba', 'vanas päevikus: täna jälle kapsas', 'saksakeelne. noogutasid targalt'], 'raamat', 40, 'harisid ennast mõisas');
        nali(K, 'kaart', 0, .7, 'Mängi kaarte', ['kaotasid küla. väikese', 'sul oli viis ässa, see paistis silma', 'võitsid hobuse, hobune ei tea'], 'kaardid', 60, 'mängisid mõisniku kaardilauas', 'slap');
        nali(K, 'gloobus', -2.8, -1.4, 'Keeruta gloobust', ['näpp peatus: Rapla', 'näpp peatus: meres. ujuda ei oska', 'Eestit pole suurendusklaasitagi'], 'gloobus', 40, 'tegid maailmareisi', 'slap');
        K.inimene({ x: 2.9, z: 1.2, a: -2.2, nimi: 'koduõpetaja Karl', jutt: ['tasa. raamatud magavad', 'loe või vähemalt hoia õiget pidi', 'mu õpilane sõi gloobuse alumise poole'], look: { top: 0x3a342c, hair: 0x5a4a3a, glasses: 1, age: 44 } });
      } },
      kelder: { h: 2.9, valgus: { taevas: 0xf0d8b0, maa: 0x4a3a2c }, tee(K) {
        tuba(K, 11, 8, { h: 2.9, sein: 0xcdc3ae, porand: 0x8a8070, porand2: 0x7a7264, lagi: 0xd8d0bc, liist: 0x9a8e78, uksed: [['S', -3.5, 'eeskoda', 'Mine üles']] });
        for (const x of [-2.6, 2.2]) { kast(K, x, 0, 0, .5, 2.9, .5, 0xb8ae98, true); sil(K, x, 2.35, 0, .9, .3, .55, 0xc8beaa, 8); }
        // the mantle chimney kitchen
        kast(K, 0, 0, -3.4, 3, .85, 1.1, 0x9a5a40, true); for (const x of [-1.4, 1.4]) kast(K, x, .85, -3.5, .25, 1.15, .9, 0x9a5a40); kast(K, 0, 2, -3.45, 3.2, .9, 1.1, 0xc8beaa); const leek = K.mat(0xff8a20, { emissive: 0xc04808 }); for (const [x, s] of [[-.5, 1], [-.2, 1.5], [.1, 1.1]]) kera(K, x, .95, -3.3, .1, leek, 1, s * 1.5, 1); sil(K, .6, .85, -3.2, .34, .26, .45, 0x2a2a2e, 10); kera(K, .6, 1.3, -3.2, .3, 0xb8902a, 1, .2, 1);
        for (let i = 0; i < 3; i++) tynn(K, 4.9, -3.3 + i * 1); laud(K, -3.6, -1.4, 1.2, 2, 0x8a5a32); for (let i = 0; i < 4; i++) kera(K, -3.9 + i % 2 * .5, .86, -2 + i * .4, .15, 0xa86a30, 1.3, .7, 1); pink(K, -4.6, -1.4, H2, 1.8);
        for (let i = 0; i < 6; i++) sil(K, 1.8 + i * .3, 2.1, -3.85, .02, .12, .55, i % 2 ? 0xb87038 : 0x6a7a3a, 6);
        K.valgus(0, 2.3, -2, 0xffa850, 9, 9); K.valgus(0, 2.4, 1.5, 0xffe0b0, 5, 9);
        nali(K, 'pada', .9, -2.3, 'Sega pada', ['herned. mõisa herned', 'kulp jäi püsti seisma', 'keegi ujus seal. porgand', 'lõhnab nagu pühapäev'], 'pada', 40, 'segasid mõisa suppi', 'gulp');
        teg(K, 'taar', 3.9, -2.3, 'Joo tünnist kalja', () => { fx(K, 'gulp'); jook(K, -6); mina(K, K.pick(['hapu ja hea', 'pea läks selgemaks', 'tünni põhjas oli sokk'])); punkt(K, 'kali', 50, 'jõid keldrikalja'); });
        K.inimene({ x: -1.7, z: -2.6, a: .9, pose: 'tootab', nimi: 'köögitüdruk Mari', jutt: ['ülemised söövad, alumised pesevad', 'sibul ajab nutma, mõis ka', 'ära näpi saia, ma loen need üle'], look: { top: 0x8a6a4a, hair: 0xd8b050, age: 22, female: 1 } });
      } },
      vabrik: { h: 4, valgus: { taevas: 0xf0d8b0, maa: 0x4a3a2c }, tee(K) {
        tuba(K, 11, 9, { h: 4, sein: 0xb0a894, porand: 0x7a7266, porand2: 0x6e665a, lagi: 0x6a5238, liist: 0x8a5a32, aknad: [['S', -3.5], ['S', 3.5]], kardin: 0x8a867a, uksed: [['S', 0, null, 'Mine õue']] });
        const KUP = 0xb87038, vaat = (x, z) => { sil(K, x, 0, z, .8, .9, .35, 0x8a4a38, 12); sil(K, x, .35, z, .75, .8, 1.3, KUP, 12); kera(K, x, 1.7, z, .65, 0xc88048, 1, .8, 1); sil(K, x, 2.1, z, .08, .1, .8, 0xc88048, 6); K.ring(x, z, .9); };
        vaat(-3.4, -2.8); vaat(-1.1, -2.8); kast(K, -.2, 2.85, -2.8, 3.4, .1, .1, KUP); sil(K, 1.5, .9, -2.8, .06, .06, 2, KUP, 6); tynn(K, 1.5, -2.8, 0, .55); for (let i = 0; i < 4; i++) tynn(K, 4.8, -3.6 + i * 1.05); for (let i = 0; i < 3; i++) tynn(K, 3.6, -3.8 + i * .02 + i * .9 * 0, i * 0, .4);
        laud(K, -4.3, .8, .8, 1.6, 0x6b4423); for (let i = 0; i < 6; i++) sil(K, -4.3, .77, .2 + i * .24, .05, .05, .24, i % 2 ? 0xd8e8d8 : 0x4a7a4a, 6);
        K.valgus(-1.5, 3.2, -1, 0xffb870, 10, 11); K.valgus(3, 3, 1, 0xffe0b0, 5, 9);
        const pu = rida(K, ['üks silm kinni, teine lahti', 'see puhastab ka roostet', 'nägid mõisniku vaimu, ta tahtis ka', 'keel läks magama']);
        teg(K, 'maitse', -3.2, .8, 'Maitse viina', () => { fx(K, 'gulp'); jook(K, 22); mina(K, pu()); punkt(K, 'viin', 80, 'kontrollisid viinavabrikut'); });
        nali(K, 'meski', 1.5, -1.5, 'Sega meski', ['mulksub nagu Kaki kõht', 'kartul vaatas vastu', 'lõhn jääb riietesse jõuludeni'], 'meski', 40, 'olid päeva viinameister', 'gulp');
        teg(K, 'ostap', -3.2, 1.6, 'Osta pudel (5 €)', () => { if (!maksa(K, 5)) return; fx(K, 'gulp'); jook(K, 16); toast(K, 'silt: MÕISA KANGE'); punkt(K, 'pudel', 50, 'toetasid viinavabrikut'); });
        K.inimene({ x: .2, z: -1, a: .4, pose: 'tootab', nimi: 'viinameister Juhan', jutt: ['tuli maha, mõis põleb kord elus', 'esimene tilk valatakse ahju. ma joon', 'proovi enne, pärast on hilja proovida'], look: { top: 0x6a5238, hair: 0x8a8a8a, age: 57 } });
      } }
    }, tapp: []
  });
}
