// Kiltsi mõis, today a school: the cream early classicist house built on an old castle, its two round towers with red cones, the two curved wings round the front yard, the sea captain's anchor; inside the hall, an empty classroom and the chart room in the tower. Frame: the middle of the main house, +z towards the front yard.
{
  const SILDID = ['KILTSI MÕIS', 'PÕHIKOOL', 'KAARDITUBA', 'ANKUR, ÄRA NIHUTA'];
  const TAHVEL = ['Maa on ümmargune.', 'Kes ei usu, ujub.', 'kontrolltöö: tuuled'], MENYY = ['LOGIRAAMAT', 'tuul: sööklast', 'meri: tiik', 'meeskond: kadunud'];
  const T = THREE, PI = Math.PI, H2 = PI / 2, { sin, cos, min, max, abs, floor, round, ceil, hypot, atan2 } = Math, VA = 0xf6f2e8, PU = 0x6b4423, TU = 0x3f2a18, KU = 0xc9a03a, KLAAS = 0x34424e;
  // ---- flat faces gathered by colour
  const Pliiats = K => { const B = new Map(), f = (c, ...p) => { const m = typeof c == 'number' ? K.mat(c) : c; let l = B.get(m); if (!l) B.set(m, l = []); for (let i = 2; i < p.length; i++) l.push(...p[0], ...p[i - 1], ...p[i]); };
    return { f, lopp() { for (const [m, l] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(l, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(l.length / 3 * 2), 2)); g.computeVertexNormals(); K.mesh(g, m); } B.clear(); } }; };
  // a wall from p to q ([x, z]), p on the left of who looks at it
  const lai = (P, p, q) => { const L = hypot(q[0] - p[0], q[1] - p[1]), ux = (q[0] - p[0]) / L, uz = (q[1] - p[1]) / L, nx = -uz, nz = ux, at = (t, y, o = 0) => [p[0] + ux * t + nx * o, y, p[1] + uz * t + nz * o];
    return { L, at, a: atan2(nx, nz), b: atan2(-uz, ux), mid: [p[0] + ux * L / 2, p[1] + uz * L / 2], r: (c, t0, t1, y0, y1, o = 0) => P.f(c, at(t0, y0, o), at(t1, y0, o), at(t1, y1, o), at(t0, y1, o)) }; };
  const kast = (K, x, y, z, w, h, d, c, solid = false, a) => a === undefined ? K.box(x - w / 2, y, z - d / 2, x + w / 2, y + h, z + d / 2, typeof c == 'number' ? K.mat(c) : c, solid) : K.kastR(x, z, a, w / 2, d / 2, y, y + h, typeof c == 'number' ? K.mat(c) : c, solid);
  const sil = (K, x, y, z, r0, r1, h, c, n = 8) => K.mesh(K.cyl(r0, r1, h, n), typeof c == 'number' ? K.mat(c) : c, x, y + h / 2, z);
  const kera = (K, x, y, z, r, c, sx = 1, sy = 1, sz = 1) => { const m = K.mesh(K.sph(r, 8, 6), typeof c == 'number' ? K.mat(c) : c, x, y, z); m.scale.set(sx, sy, sz); return m; };
  // ---- the outside: a window on a wall, arched when kaar
  const aken = (P, W, t, y, w, h, kaar, raam = VA) => { const d = .1; W.r(raam, t - w / 2 - d, t + w / 2 + d, y - d, y + h + (kaar ? 0 : d), .05); W.r(KLAAS, t - w / 2, t + w / 2, y, y + h, .07); W.r(raam, t - .035, t + .035, y, y + h, .085); W.r(raam, t - w / 2, t + w / 2, y + h * .64, y + h * .64 + .06, .085); W.r(raam, t - w / 2 - .2, t + w / 2 + .2, y - .2, y - .1, .12);
    if (kaar) for (const [r, c, o] of [[w / 2 + d, raam, .05], [w / 2, KLAAS, .07]]) for (let i = 0; i < 6; i++) { const a = i / 6 * PI, b = (i + 1) / 6 * PI; P.f(c, W.at(t, y + h, o), W.at(t + cos(a) * r, y + h + sin(a) * r, o), W.at(t + cos(b) * r, y + h + sin(b) * r, o)); } };
  // walls round a ring of corners (any order): o = { y1, c, sokkel: [top, colour], karniis, aknad: [[y, h, w, arched]], samm, pil, tugi (collision), ots(W) }
  const seinad = (K, P, ring, o) => { let r = ring; if (r.reduce((s, p, i) => { const q = r[(i + 1) % r.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0) > 0) r = [...r].reverse();
    r.forEach((p, i) => { const q = r[(i + 1) % r.length]; if (hypot(q[0] - p[0], q[1] - p[1]) < .15) return; sein(K, P, p, q, o); }); };
  const sein = (K, P, p, q, o) => { const W = lai(P, p, q), [sk, skc] = o.sokkel || [.6, 0x8a867e], y1 = o.y1; W.r(skc, -.03, W.L + .03, -3, sk, .06); W.r(o.c, 0, W.L, sk, y1); if (o.karniis !== undefined) { W.r(o.karniis, -.12, W.L + .12, y1 - .35, y1, .16); W.r(o.karniis, -.06, W.L + .06, sk - .08, sk + .08, .1); }
    if (o.tugi !== false) K.kastR(...W.mid, W.b, W.L / 2 + .08, .14, -3, y1, null);
    if (o.pil !== undefined && W.L > 2) for (const t of [.2, W.L - .2]) W.r(o.pil, t - .2, t + .2, sk, y1, .08);
    if (o.aknad && !o.kauge) { const s = o.samm || 2.6, n = floor((W.L - .5) / s); for (let j = 0; j < n; j++) { const t = W.L / 2 + (j - (n - 1) / 2) * s; if (o.vahele?.(W.at(t, 0))) continue; for (const [y, h, w, kaar] of o.aknad) aken(P, W, t, y, w, h, kaar, o.raam); } } o.ots?.(W); };
  // a hipped roof over a rectangle, the ridge along the longer side
  const kelp = (P, x0, z0, x1, z1, y, h, c, c2 = c, e = .5) => { x0 -= e; z0 -= e; x1 += e; z1 += e; const A = [x0, y, z1], B = [x1, y, z1], C = [x1, y, z0], D = [x0, y, z0], w = x1 - x0, d = z1 - z0;
    if (w >= d) { const E = [x0 + d / 2, y + h, (z0 + z1) / 2], F = [x1 - d / 2, y + h, (z0 + z1) / 2]; P.f(c, A, B, F, E); P.f(c, C, D, E, F); P.f(c2, B, C, F); P.f(c2, D, A, E); }
    else { const E = [(x0 + x1) / 2, y + h, z1 - w / 2], F = [(x0 + x1) / 2, y + h, z0 + w / 2]; P.f(c, B, C, F, E); P.f(c, D, A, E, F); P.f(c2, A, B, E); P.f(c2, C, D, F); } };
  // ---- doing things
  const G = K => K.G, mina = (K, t, s = 2.6) => G(K).say?.(G(K).P, t, s), toast = (K, t, c) => G(K).toast?.(t, c), fx = (K, n) => G(K).fx?.(n), hiljem = (K, s, f) => G(K).hiljem?.(s, f);
  const punkt = (K, key, n, t) => { if (K.o[key]) return toast(K, t); K.o[key] = 1; G(K).add?.(n, t); };
  const jook = (K, n) => { const S = G(K).S; if (typeof S?.drunk == 'number') S.drunk = max(0, min(100, S.drunk + n)); };
  const maksa = (K, n) => { if (G(K).maksa?.(n)) { fx(K, 'cash'); return true; } mina(K, 'raha otsas'); return false; };
  const teg = (K, id, x, z, label, fn, o = {}) => { let kuni = 0; return K.tegu({ id, x, z, r: 1.4, label, on: () => performance.now() > kuni, fn: () => { kuni = performance.now() + 1200; fn(); }, ...o }); };
  const rida = (K, l) => { let i = floor(K.rnd() * l.length); return () => l[i++ % l.length]; };
  const nali = (K, id, x, z, label, l, key, n, tegi, heli = 'pick', o) => { const r = rida(K, l); teg(K, id, x, z, label, () => { fx(K, heli); toast(K, r()); punkt(K, key, n, tegi); }, o); };
  const maapind = K => (x, z) => K.G?.W?.ground ? K.G.W.ground(...K.linna(x, z)) - K.g.position.y : 0;
  // hold the player in a pose for a while
  const hoia = (K, x, z, a, sek, pose, y = 0, siis) => { const g = G(K), P = g.P, c = g.koht?.(K, x, z, a); if (!P || P.sc || !c) return; c.y += y; const q = P.sc = { ...c, pose, cam: [c.face + PI, .25, 3.4], eye: 1.3, out: [P.p.x, P.p.y, P.p.z, P.face] }; hiljem(K, sek, () => { if (P.sc === q) P.sc = null; siis?.(); }); };
  const lamab = m => { m.body.rotation.x = -H2; m.body.position.set(0, .16, .85); };
  const tants = (m, t) => { m.armL.rotation.set(-1.4 + sin(t * 4) * .5, 0, .7); m.armR.rotation.set(-1.4 - sin(t * 4) * .5, 0, -.7); m.g.rotation.y += .04; };
  const mangib = (m, t) => { m.armL.rotation.set(-1.2 + sin(t * 11) * .15, 0, .2); m.armR.rotation.set(-1.2 - sin(t * 9) * .15, 0, -.2); };
  const sooja = m => { m.armL.rotation.set(-1.1, 0, -.25); m.armR.rotation.set(-1.1, 0, .25); };
  // ---- one canvas: signs (SILDID), a blackboard, a menu, portraits, a sky, a view, a map
  let ATL = null;
  const atlas = K => ATL || (ATL = K.tex(512, 512, g => {
    const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, E = (c, x, y, rx, ry) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fill(); }, Tx = (t, x, y, s, c, w = 240) => { g.fillStyle = c; g.font = `bold ${s}px Georgia,serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, x, y, w); };
    SILDID.forEach((t, i) => { const x = i % 2 * 256, y = floor(i / 2) * 64; F('#f1e9d2', x, y, 256, 64); g.strokeStyle = '#4a2a18'; g.lineWidth = 5; g.strokeRect(x + 4, y + 4, 248, 56); Tx(t, x + 128, y + 34, 32, '#3a2010', 232); });
    F('#5a3a20', 0, 128, 256, 128); F('#24443a', 8, 136, 240, 112); TAHVEL.forEach((t, i) => Tx(t, 128, 158 + i * 32, 24, '#e8efe6', 225));
    F('#3a2416', 256, 128, 256, 128); F('#f1ebda', 264, 136, 240, 112); MENYY.forEach((t, i) => Tx(t, 384, 154 + i * 24, i ? 18 : 22, '#2a1c10', 225));
    [['#3a2a22', '#7a2830'], ['#26303a', '#1c2a50'], ['#2e3426', '#4a5a30'], ['#3a3040', '#2a2a2e']].forEach(([bg, kuub], i) => { const x = i * 128, y = 256; F('#b8903a', x, y, 128, 128); F(bg, x + 9, y + 9, 110, 110); E(kuub, x + 64, y + 119, 42, 40); E('#e0b490', x + 64, y + 58, 20, 25); F('#2a1c14', x + 54, y + 52, 6, 4); F('#2a1c14', x + 69, y + 52, 6, 4); F('#8a4a3a', x + 56, y + 73, 17, 3); if (i == 0) { E('#e8e4dc', x + 64, y + 36, 27, 15); E('#e8e4dc', x + 42, y + 60, 9, 22); E('#e8e4dc', x + 86, y + 60, 9, 22); } if (i == 1) { F('#14141a', x + 40, y + 30, 48, 8); F('#14141a', x + 48, y + 12, 32, 20); F('#5a3a24', x + 50, y + 67, 30, 6); } if (i == 2) { E('#6a4024', x + 64, y + 38, 23, 12); E('#e0b490', x + 64, y + 82, 14, 8); } if (i == 3) { E('#8a8a8a', x + 64, y + 34, 30, 22); E('#e0b490', x + 64, y + 58, 18, 22); F('#2a1c14', x + 56, y + 52, 5, 4); F('#2a1c14', x + 68, y + 52, 5, 4); } });
    // night sky
    F('#101a3a', 0, 384, 128, 128); for (let i = 0; i < 70; i++) E(i % 9 ? '#e8ecff' : '#ffd870', (i * 53) % 126 + 1, 385 + (i * 37) % 126, i % 11 ? 1 : 2.5, i % 11 ? 1 : 2.5); E('#f2ece0', 92, 414, 13, 13); E('#101a3a', 98, 410, 11, 11);
    // a clock face
    F('#c9a23a', 128, 384, 128, 128); E('#f4f0e2', 192, 448, 58, 58); ['XII', 'III', 'VI', 'IX'].forEach((t, i) => Tx(t, 192 + sin(i * PI / 2) * 45, 448 - cos(i * PI / 2) * 45, 14, '#1c1a18'));
    // a view out of a window
    F('#a8c8e0', 256, 384, 128, 70); F('#6a8a4a', 256, 454, 128, 58); for (let i = 0; i < 7; i++) E(i % 2 ? '#3f6034' : '#4c7040', 262 + i * 20, 452 - i % 3 * 6, 14, 20);
    // an old sea chart
    F('#e4d4a8', 384, 384, 128, 128); for (let i = 0; i < 9; i++) E('#a8905a', 396 + (i * 47) % 104, 396 + (i * 29) % 104, 6 + i % 4 * 3, 5 + i % 3 * 3); g.strokeStyle = '#8a3a2a'; g.lineWidth = 2; g.setLineDash([5, 4]); g.beginPath(); g.moveTo(388, 492); g.bezierCurveTo(420, 400, 470, 520, 506, 398); g.stroke(); g.setLineDash([]); g.strokeStyle = '#7a6a4a'; g.lineWidth = 1; for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(478, 480); g.lineTo(478 + sin(i * PI / 4) * 22, 480 + cos(i * PI / 4) * 22); g.stroke(); }
  }));
  // a piece of the canvas as a flat picture, a = where its face looks
  const pilt = (K, [px, py, pw, ph], x, y, z, w, h, a, rx = 0) => { const q = new T.PlaneGeometry(w, h), u = q.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, (px + 1 + u.getX(i) * (pw - 2)) / 512, 1 - (py + 1 + (1 - u.getY(i)) * (ph - 2)) / 512); const m = K.mesh(q, atlas(K), x, y, z); m.rotation.set(rx, a, 0, 'YXZ'); return m; };
  const silt = (K, i, x, y, z, w, a) => pilt(K, [i % 2 * 256, floor(i / 2) * 64, 256, 64], x, y, z, w, w / 4, a);
  const TAHV = [0, 128, 256, 128], MEN = [256, 128, 256, 128], PORTREE = i => [i % 4 * 128, 256, 128, 128], TAEVAS = [0, 384, 128, 128], KELL = [128, 384, 128, 128], VAADE = [256, 384, 128, 128], KAART = [384, 384, 128, 128];
  // ---- a room: w along x, d along z, round its middle. uksed: [side N S E W, place along it, to, label]; aknad: [side, place]
  const KYLG = (w, d) => ({ N: [[-w / 2, -d / 2], [w / 2, -d / 2], 0], S: [[w / 2, d / 2], [-w / 2, d / 2], PI], E: [[w / 2, -d / 2], [w / 2, d / 2], -H2], W: [[-w / 2, d / 2], [-w / 2, -d / 2], H2] });
  function tuba(K, w, d, { h = 4, sein = 0xe8dfc8, alus = null, porand = 0x8a6238, porand2 = 0x7c5630, lagi = 0xf4f0e4, uksed = [], aknad = [], kardin = 0x8a2a38, liist = VA, laud = .7 } = {}) {
    const P = Pliiats(K), S = KYLG(w, d);
    for (let x = -w / 2, i = 0; x < w / 2 - .01; x += laud, i++) { const b = min(w / 2, x + laud); P.f(i % 2 ? porand : porand2, [x, 0, d / 2], [b, 0, d / 2], [b, 0, -d / 2], [x, 0, -d / 2]); }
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
  const kroon = (K, x, z, h, y = h - 1, c = KU) => { sil(K, x, y, z, .015, .015, h - y, TU, 4); kera(K, x, y, z, .12, c); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2, X = x + sin(a) * .5, Z = z + cos(a) * .5; kast(K, (x + X) / 2, y - .03, (z + Z) / 2, .03, .03, .5, c, false, a); kyynal(K, X, y - .02, Z); } };
  // a white tiled stove
  const ahi = (K, x, z, h, c = 0xf2eee2, v = 0x3a6a8a) => { kast(K, x, 0, z, 1.05, .25, .85, 0x8a867e, true); kast(K, x, .25, z, .9, 1.5, .7, c, true); kast(K, x, 1.75, z, 1.05, .12, .85, v); sil(K, x, 1.87, z, .32, .36, min(1.3, h - 2.1), c, 10); kera(K, x, 1.87 + min(1.3, h - 2.1) + .08, z, .14, KU); for (const s of [1, -1]) { kast(K, x, .5, z + s * .36, .3, .3, .02, 0x2a2420); kast(K, x, 1.1, z + s * .36, .5, .4, .02, 0x6a9ac0); } };
  const klaver = (K, x, z) => { kast(K, x, .72, z, 1.5, .3, 1.7, 0x24140c); kast(K, x, 1.02, z + .1, 1.5, .04, 1.5, 0x3a2012); kast(K, x, .74, z - .9, 1.4, .07, .2, 0xf4f0e4); for (let i = 0; i < 12; i++) kast(K, x - .6 + i * .11, .82, z - .86, .04, .02, .12, 0x141414); for (const [i, j] of [[-.62, -.65], [.62, -.65], [0, .65]]) sil(K, x + i, 0, z + j, .05, .07, .72, 0x24140c, 6); K.takista(x - .8, 0, z - 1, x + .8, 1.1, z + .88); };
  const tynn = (K, x, z, y = 0, r = .42) => { sil(K, x, y, z, r * .86, r * .86, .95, 0x7a5430, 10); sil(K, x, y + .22, z, r, r, .5, 0x8a6238, 10); for (const v of [.1, .45, .82]) sil(K, x, y + v, z, r * (v == .45 ? 1.02 : .93), r * (v == .45 ? 1.02 : .93), .05, 0x3a3a3c, 10); K.ring(x, z, r, y, y + 1); };
  // a door drawn closed on the outside, with its button; steps down to the ground when it sits high
  const uks = (K, P, x, z, a, { y = 0, w = 1.8, h = 2.7, c = TU, raam = VA, to, label, kaar = false, lai: lw = w + .8 } = {}) => { const s = sin(a), q = cos(a), at = (t, v, o) => [x + q * t + s * o, v, z - s * t + q * o], W = lai(P, [at(-w / 2 - .2, 0, 0)[0], at(-w / 2 - .2, 0, 0)[2]], [at(w / 2 + .2, 0, 0)[0], at(w / 2 + .2, 0, 0)[2]]), m = w / 2 + .2;
    W.r(raam, 0, W.L, y, y + h + (kaar ? 0 : .2), .11); W.r(c, m - w / 2, m + w / 2, y, y + h, .13); W.r(KLAAS, m - .02, m + .02, y, y + h, .14); for (const k of [-1, 1]) { W.r(PU, m + k * w / 4 - w * .16, m + k * w / 4 + w * .16, y + .25, y + 1.15, .15); W.r(KLAAS, m + k * w / 4 - w * .16, m + k * w / 4 + w * .16, y + 1.45, y + h - .25, .15); W.r(KU, m + k * .12 - .03, m + k * .12 + .03, y + 1.1, y + 1.2, .17); }
    if (kaar) for (const [r, col, o] of [[w / 2 + .2, raam, .11], [w / 2, KLAAS, .13]]) for (let i = 0; i < 8; i++) { const a0 = i / 8 * PI, a1 = (i + 1) / 8 * PI; P.f(col, W.at(m, y + h, o), W.at(m + cos(a0) * r, y + h + sin(a0) * r, o), W.at(m + cos(a1) * r, y + h + sin(a1) * r, o)); }
    const g = maapind(K), all = g(...[at(0, 0, 3)[0], at(0, 0, 3)[2]]), dy = y - all;
    if (dy > .15) { const n = ceil(dy / .18), D = n * .34; for (let i = 0; i < n; i++) { const o = 1 + (i + .5) * .34, top = y - (i + 1) * dy / n, p = at(0, 0, o); K.kastR(p[0], p[2], a, lw / 2, .18, all - .6, top + dy / n * .5, K.mat(i % 2 ? 0xb8b2a4 : 0xaaa496), false); }
      const pl = at(0, 0, .5); K.kastR(pl[0], pl[2], a, lw / 2, .55, all - .6, y, K.mat(0xb8b2a4), false);
      const h0 = lw / 2, xs = [at(-h0, 0, 0), at(h0, 0, 0), at(-h0, 0, D + 1.3), at(h0, 0, D + 1.3)]; K.pind(min(...xs.map(v => v[0])), min(...xs.map(v => v[2])), max(...xs.map(v => v[0])), max(...xs.map(v => v[2])), (px, pz) => { const o = (px - x) * s + (pz - z) * q; return y - dy * max(0, min(1, (o - 1) / D)); }); }
    K.uks(x + s * .2, z + q * .2, a, { to, label, y, w }); };
  const SEIN = 0xefe6cc, KIVI = 0x99938a, KATUS = 0x9a4634, KATUS2 = 0x873a2c;
  const PEA = [[-6.4, 15.3], [8.5, 15.3], [8.5, 3.5], [6.5, -18.3], [8.7, -18.2], [8.9, -25], [2.2, -25.6], [2.4, -28.6], [-1.5, -28.7], [-1.5, -25.9], [-11.9, -26.3], [-12, -19.8], [-9, -19.2], [-9, -10.3], [-12.8, -9.8], [-12.2, -3.2], [-8.1, -3.3], [-7.5, 3.3], [-8.4, 10.8], [-6.4, 14]];
  // the wings: pairs of [one side, other side]
  const TIIVAD = [
    [[[9, 13.6], [12.4, 9.2]], [[12.7, 14.3], [21.7, 12.3]], [[22.3, 19.7], [29.8, 18.2]]],
    [[[26.4, 22.7], [38.7, 15.8]], [[32.3, 29.6], [45.9, 24.2]], [[37.3, 37.8], [50.7, 33.4]], [[40.1, 47.1], [54.4, 49]], [[40.2, 58.9], [54.1, 60.1]]],
    [[[-8.4, 10.6], [-6.6, 14.1]], [[-14.6, 12.5], [-13.2, 16.7]], [[-19.7, 15.3], [-18.6, 20]], [[-28.7, 23.2], [-24.9, 25.4]]],
    [[[-35.9, 17.3], [-24.9, 25.4]], [[-46.2, 33.6], [-30.5, 33]], [[-48.7, 41.1], [-33.5, 38.9]], [[-49.7, 51.8], [-35.6, 54.7]], [[-48.4, 63.6], [-34.8, 61.4]]]];
  const tiib = (K, P, l, o) => { const h = 4.2, mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    // the wall from p to q looking away from the point on the other side
    const s = (p, q, sees) => { const n = [p[1] - q[1], q[0] - p[0]], sisse = (sees[0] - p[0]) * n[0] + (sees[1] - p[1]) * n[1] > 0; sein(K, P, sisse ? q : p, sisse ? p : q, o); };
    l.forEach(([a, b], i) => { if (!i) return; const [c, d] = l[i - 1]; s(c, a, d); s(d, b, c);
      const m0 = mid(c, d), m1 = mid(a, b), r0 = hypot(c[0] - d[0], c[1] - d[1]) * .22, r1 = hypot(a[0] - b[0], a[1] - b[1]) * .22, v = (p, y) => [p[0], y, p[1]];
      for (const [col, p, q] of [[KATUS, c, a], [KATUS2, d, b]]) { const A = v(p, h), B = v(q, h), C = v(m1, h + r1), D = v(m0, h + r0); (q[0] - p[0]) * (m0[1] - p[1]) - (q[1] - p[1]) * (m0[0] - p[0]) < 0 ? P.f(col, A, B, C, D) : P.f(col, B, A, D, C); } });
    for (const [i, j] of [[0, 1], [l.length - 1, l.length - 2]]) { const [a, b] = l[i]; s(a, b, mid(...l[j])); const m = mid(a, b), M = [m[0], h + hypot(a[0] - b[0], a[1] - b[1]) * .22, m[1]], o2 = mid(...l[j]), flip = (b[0] - a[0]) * (o2[1] - a[1]) - (b[1] - a[1]) * (o2[0] - a[0]) > 0; P.f(SEIN, ...(flip ? [[b[0], h, b[1]], [a[0], h, a[1]]] : [[a[0], h, a[1]], [b[0], h, b[1]]]), M); } };
  const torn = (K, P, x, z, r) => { const n = 12, ring = [...Array(n)].map((_, i) => [x + sin(i / n * PI * 2) * r, z + cos(i / n * PI * 2) * r]); seinad(K, P, ring, { y1: 11, c: SEIN, sokkel: [1.1, KIVI], karniis: VA });
    for (let i = 0; i < n; i += 2) { const W = lai(P, ring[i], ring[i + 1]); for (const [y, h, w] of [[1.7, 1.6, .55], [5, 1.6, .55], [8.3, 1.2, .55]]) aken(P, W, W.L / 2, y, w, h, true); W.r(0x22262a, W.L / 2 - .08, W.L / 2 + .08, .3, .9, .09); }
    for (let i = 0; i < n; i++) { const a = i / n * PI * 2, b = (i + 1) / n * PI * 2, R = r + .35; P.f(i % 2 ? KATUS : KATUS2, [x + sin(a) * R, 11, z + cos(a) * R], [x + sin(b) * R, 11, z + cos(b) * R], [x, 15.6, z]); } kera(K, x, 15.8, z, .2, KU); sil(K, x, 15.8, z, .03, .03, 1, 0x22262a, 5); };
  const AK = [[1.6, 2.2, 1.15, false], [5.6, 2.3, 1.15, true]];
  Koht({
    id: 'kiltsi_mois', nimi: 'Kiltsi mõis', x: 83780, z: 37198, a: 1.705, r: 70, kaugus: 450, etak: [490600], takso: [83799.1, 37194.1, -1.37],
    valis(K) {
      const P = Pliiats(K), maa = maapind(K), fz = 15.3, fx0 = 1.05;
      seinad(K, P, PEA, { y1: 9, c: SEIN, sokkel: [1.1, KIVI], karniis: VA, pil: VA, samm: 2.7, aknad: AK, vahele: p => p[2] > 14 && abs(p[0] - fx0) < 1.7 });
      kelp(P, -8, -25, 8.5, 15.3, 9, 4.6, KATUS, KATUS2); kelp(P, -12, -10, -6, -3.3, 9, 2.4, KATUS, KATUS2, .2); kelp(P, -11.8, -26, -6, -19.5, 9, 2.4, KATUS, KATUS2, .2);
      for (const [x, z] of [[-1, 6], [-1, -6], [-1, -17]]) { kast(K, x, 11.5, z, .9, 2.8, .7, 0xe8dcc8); kast(K, x, 14.3, z, 1.1, .2, .9, TU); }
      // the pediment with the arms
      { const y = 9, a = -4.2, b = 6.3, t = 12.3; P.f(SEIN, [a, y, fz + .1], [b, y, fz + .1], [fx0, t, fz + .1]); P.f(KATUS, [fx0, t, fz + .5], [b + .5, y, fz + .5], [b + .5, y, 8], [fx0, t, 8]); P.f(KATUS2, [a - .5, y, fz + .5], [fx0, t, fz + .5], [fx0, t, 8], [a - .5, y, 8]); for (const [p, q] of [[[a - .4, y], [fx0, t]], [[fx0, t], [b + .4, y]]]) P.f(VA, [p[0], p[1] - .25, fz + .52], [q[0], q[1] - .25, fz + .52], [q[0], q[1] + .08, fz + .52], [p[0], p[1] + .08, fz + .52]);
        for (const [dx, c] of [[-.75, 0x2a4a8a], [.75, 0x9a2a2a]]) { const x = fx0 + dx, z = fz + .14; P.f(KU, [x - .65, 10.8, z], [x - .65, 10, z], [x, 9.3, z], [x + .65, 10, z], [x + .65, 10.8, z]); P.f(c, [x - .5, 10.65, z + .02], [x - .5, 10.05, z + .02], [x, 9.55, z + .02], [x + .5, 10.05, z + .02], [x + .5, 10.65, z + .02]); } }
      torn(K, P, -9.4, 7, 3.3); torn(K, P, 10.4, 7.6, 3.1);
      for (const l of TIIVAD) tiib(K, P, l, { y1: 4.2, c: SEIN, sokkel: [.7, KIVI], karniis: VA, samm: 2.9, aknad: [[1.3, 1.9, 1.05, true]] });
      // the front door
      const py = maa(fx0, fz + 3) + .7; uks(K, P, fx0, fz, 0, { y: py, w: 2, h: 3, kaar: true, to: 'esik', label: 'Astu mõisakooli', lai: 3.6 });
      P.lopp();
      silt(K, 0, fx0, py + 4.7, fz + .14, 3.4, 0); silt(K, 1, fx0 + 3.4, py + 2.4, fz + .14, 1.8, 0);
      // the captain's anchor in the front yard
      { const x = 1, z = 38, y = maa(x, z), J = 0x2a2e34; kast(K, x, y - .4, z, 2.4, 1.1, 1.4, KIVI, true); kast(K, x, y + .7, z, .16, 1.9, .16, J); kast(K, x, y + 2.25, z, 1.1, .12, .12, J); for (let i = 0; i < 10; i++) { const a = -PI / 2 + i / 9 * PI; kast(K, x + sin(a) * .9, y + 1.45 - cos(a) * .7, z, .24, .16, .16, J); } for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; kast(K, x + sin(a) * .22, y + 2.75 + cos(a) * .22, z, .11, .11, .11, J); }
        silt(K, 3, x, y + .3, z + .72, 2, 0);
        teg(K, 'ankur', x, z + 1.6, 'Koputa ankrule', () => { fx(K, 'clank'); toast(K, K.pick(['ankur ei liigu. ega sina', 'kõlas nagu kauge sadam', 'kes selle siia kuivale tõi v'])); punkt(K, 'ankur', 40, 'katsusid meresõitja ankrut'); }, { y }); }
      for (const [x, z, a] of [[-9, 30, H2], [11, 30, -H2]]) pink(K, x, z, a, 1.8, 0x6b4423, maa(x, z));
      for (const x of [-7, 9]) { const y = maa(x, 24); sil(K, x, y, 24, .06, .09, 2.8, 0x22262a, 6); kast(K, x, y + 2.8, 24, .34, .4, .34, K.mat(0xffe8a8, { emissive: 0x605020 })); K.ring(x, 24, .1); }
      K.inimene({ x: -3, z: 22, y: maa(-3, 22), a: .4, nimi: 'kooliteenija Lembit', jutt: ['mõis on kool. tornis on kaardid', 'admiral käis ümber maailma. mina poes', 'ümmargused tornid, ära jää jooksma', 'tiik on taga. laevu ei lase'], look: { top: 0x2a3a5a, hair: 0xb8b8b8, age: 64 } });
    },
    kauge(K) { K.G?.W?.ground(83780, 37198); const P = Pliiats(K); seinad(K, P, [[-8, -25], [8.5, -25], [8.5, 15], [-8, 15]], { y1: 9, c: SEIN, tugi: false }); kelp(P, -8, -25, 8.5, 15.3, 9, 4.6, KATUS, KATUS2); for (const x of [-9.4, 10.4]) { kast(K, x, 0, 7, 5.6, 11, 5.6, SEIN); kelp(P, x - 2.8, 4.2, x + 2.8, 9.8, 11, 4.5, KATUS, KATUS2, .2); } for (const x of [-42, 45]) { kast(K, x, 0, 42, 11, 4.2, 36, SEIN); kelp(P, x - 5.5, 24, x + 5.5, 60, 4.2, 3, KATUS, KATUS2); } P.lopp(); },
    sees: {
      esik: { h: 3.8, valgus: { taevas: 0xfff0d8, maa: 0x7a6a50 }, tee(K) {
        tuba(K, 10, 8, { h: 3.8, sein: 0xe8dcc0, porand: 0xa89a80, porand2: 0x8f826c, aknad: [['S', -3.5], ['S', 3.5]], uksed: [['S', 0, null, 'Mine õue'], ['W', 1, 'saal', 'Saali'], ['E', 1, 'klass', 'Klassi'], ['N', 2.8, 'torn', 'Mine torni']] });
        // the old vaults of the castle
        for (const x of [-4.6, 4.6]) for (const z of [-3.6, 0]) kast(K, x, 0, z, .5, 3, .7, 0xb8ae98, true); for (const z of [-3.6, 0]) for (let i = 0; i < 9; i++) { const a = -PI / 2 + (i + .5) / 9 * PI; kast(K, sin(a) * 4.6, 2.6 + cos(a) * 1, z, 1.3, .2, .5, 0xb8ae98); }
        for (const x of [-2.6, -1.3]) K.asi('nagi', x, -3.75, 0); silt(K, 2, 2.8, 3.05, -3.94, 1.5, 0);
        // a ship's wheel on the wall
        { const x = 0, y = 1.9, z = -3.92; for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2; kast(K, x + sin(a) * .5, y + cos(a) * .5 - .05, z, .2, .1, .08, PU); if (!(i % 2)) kast(K, x + sin(a) * .68, y + cos(a) * .68 - .04, z, .08, .08, .08, PU); } kast(K, x, y - .03, z, 1.2, .06, .05, TU); kast(K, x, y - .6, z, .06, 1.2, .05, TU); kera(K, x, y, z + .03, .1, KU); }
        pink(K, -4.3, 2, H2, 1.8); K.valgus(0, 3, 0, 0xffe0b0, 9, 12);
        nali(K, 'rool', 0, -2.9, 'Keera rooli', ['pööre tüürpoordi. maja jäi paigale', 'kapten, me oleme kuival', 'rool kriuksub: "mine tundi"'], 'rool', 40, 'tüürisid koolimaja', 'clank');
        nali(K, 'mantel', -2, -2.8, 'Sobra taskutes', ['kompass. näitab sööklat', 'märg kinnas. mitte sinu', 'kirje: ema, ma olen merel'], 'tasku', 30, 'uurisid riidehoidu');
        K.inimene({ x: 2.6, z: .6, a: -.9, nimi: 'valvelaud Aino', jutt: ['tunnid said läbi, võid vaadata', 'torni trepp on järsk', 'saalis ära jookse. vanad põrandad'], look: { top: 0x5a7a5a, hair: 0xd8d8d8, glasses: 1, age: 67, female: 1 } });
      } },
      saal: { h: 4.6, valgus: { taevas: 0xfff8e8, maa: 0x8a7658 }, tee(K) {
        tuba(K, 12, 11, { h: 4.6, sein: 0xf0e4c4, porand: 0xb0783e, porand2: 0x9e6a36, aknad: [['S', -3.5], ['S', 0], ['S', 3.5], ['W', -2], ['W', 2.5]], kardin: 0x2a4a7a, uksed: [['E', 1, 'esik', 'Tagasi esikusse']] });
        for (const x of [-4.5, -1.5, 1.5, 4.5]) { kast(K, x, 0, -5.2, .35, 4.2, .35, VA, true); kast(K, x, 4.2, -5.2, .55, .2, .55, KU); }
        for (let i = 0; i < 3; i++) pilt(K, PORTREE([1, 0, 3][i]), -3 + i * 3, 2.7, -5.46, 1.2, 1.45, 0);
        klaver(K, -3.6, -3); for (const x of [2.6, 4.2]) pink(K, x, -4.4, 0, 1.4, 0x6b4423); kroon(K, 0, 0, 4.6, 3.4); K.valgus(0, 3.6, 0, 0xffe8c0, 12, 15);
        teg(K, 'klaver', -3.6, -1.5, 'Mängi klaverit', () => { fx(K, 'accordion'); hoia(K, -3.6, -1.6, PI, 3.5, mangib); toast(K, K.pick(['madrustevalss. ilma madrusteta', 'klaver on meresõidust vanem', 'üks klahv uppus'])); punkt(K, 'klaver', 80, 'mängisid mõisa saalis'); });
        teg(K, 'valss', 1, .5, 'Tantsi valssi', () => { fx(K, 'accordion'); hoia(K, 1, .5, 0, 5, tants, 0, () => punkt(K, 'valss', 90, 'keerutasid tühjas saalis')); mina(K, 'üks kaks kolm. merehaigus'); }, { r: 1.6 });
        nali(K, 'porand', 4.2, 2.6, 'Liugle sokkides', ['SIUH. peaaegu sein', 'parim põrand maakonnas', 'koristaja nägi. halb lugu'], 'liug', 40, 'liuglesid aktusesaalis', 'boing');
      } },
      klass: { h: 3.6, valgus: { taevas: 0xf4f8ff, maa: 0x7a6a58 }, tee(K) {
        tuba(K, 10, 8, { h: 3.6, sein: 0xd8dce8, alus: 0x8a9ac0, porand: 0x9a7248, porand2: 0x8e6842, aknad: [['S', -2.5], ['S', 2.5]], kardin: 0xe8e0c8, uksed: [['W', 1, 'esik', 'Tagasi esikusse']] });
        pilt(K, TAHV, 4.94, 1.7, -1, 3.2, 1.6, -H2); kast(K, 4.86, .84, -1, .14, .06, 3.1, TU);
        for (let r = 0; r < 3; r++) for (const z of [-2.2, .2, 2.2]) { const x = -2.8 + r * 1.55; kast(K, x + .2, .72, z, .5, .04, 1.1, 0xb98f58); kast(K, x + .4, 0, z - .5, .06, .72, .06, 0x5c6268); kast(K, x + .4, 0, z + .5, .06, .72, .06, 0x5c6268); K.takista(x - .05, 0, z - .55, x + .45, .76, z + .55); tool(K, x - .35, z, H2, 0x2a5a8a, r == 0); }
        laud(K, 3.2, -2.6, .8, 1.4, 0x7a5430); kera(K, 3.2, 1.1, -2.9, .22, 0x4a7aa0); sil(K, 3.2, .77, -2.9, .06, .1, .14, KU, 6); pilt(K, KAART, -1, 2.1, -3.96, 1.8, 1.4, 0); pilt(K, KELL, 2.4, 2.8, -3.96, .55, .55, 0);
        K.valgus(0, 3, 0, 0xfff4e0, 10, 13);
        nali(K, 'tahvel', 4.1, -.4, 'Vasta tahvli ees', ['küsimus: kus on lõuna. näitasid üles', 'said kahe. merel oleks uppunud', 'õpetajat pole, saad viie'], 'tahvel', 40, 'vastasid tühjale klassile');
        nali(K, 'gloobus', 3.2, -1.4, 'Keeruta gloobust', ['näpp peatus: Vaikne ookean', 'näpp peatus: Tamsalu', 'gloobus tuli alt ära'], 'gloobus', 40, 'tegid ringi ümber maailma', 'slap');
        nali(K, 'paber', -3.6, 3, 'Viska paberlennuk', ['lendas aknasse', 'maandus õpetaja toolile. hea', 'see oli kellegi kontrolltöö'], 'lennuk', 30, 'lennutasid töölehte', 'slap');
      } },
      torn: { h: 3.8, valgus: { taevas: 0xfff0d0, maa: 0x5a4a38 }, tee(K) {
        const P = Pliiats(K), R = 4.2, n = 10, V = i => [sin((i + .5) / n * PI * 2) * R, cos((i + .5) / n * PI * 2) * R];
        // a ten sided room: side 9 has the door, straight ahead at +z
        for (let i = 0; i < n; i++) { const a = V(i), b = V((i + 1) % n), W = lai(P, b, a); W.r(0xe4d8ba, 0, W.L, 0, 3.8); W.r(0x6b4423, 0, W.L, 0, .9, .012); P.f(i % 2 ? 0x8a6238 : 0x7c5630, [0, 0, 0], [a[0], 0, a[1]], [b[0], 0, b[1]]); P.f(0xd8ccb0, [0, 3.8, 0], [b[0], 3.8, b[1]], [a[0], 3.8, a[1]]); K.kastR((a[0] + b[0]) / 2 * 1.06, (a[1] + b[1]) / 2 * 1.06, W.b, W.L / 2 + .1, .14, 0, 3.8, null);
          const m = W.at(W.L / 2, 0, .04), ry = W.a; if (i == 9) { W.r(TU, W.L / 2 - .65, W.L / 2 + .65, 0, 2.4, .03); W.r(PU, W.L / 2 - .5, W.L / 2 + .5, .2, 2.2, .05); W.r(KU, W.L / 2 + .3, W.L / 2 + .38, 1.05, 1.13, .07); } else if (i % 3 == 1) pilt(K, VAADE, m[0], 1.9, m[2], .7, 1.3, ry); else if (i % 3 == 0) pilt(K, KAART, m[0], 2, m[2], 1.9, 1.5, ry); else pilt(K, i < 5 ? PORTREE(1) : MEN, m[0], 2.1, m[2], i < 5 ? 1 : 1.6, i < 5 ? 1.2 : .8, ry); }
        K.pind(-4, -4, 4, 4, 0); P.lopp(); K.uks(0, cos(PI / n) * R, PI, { to: 'esik', label: 'Mine alla' });
        // the chart table, the big globe, a ship on its stand
        laud(K, 0, -.6, 2, 1.2, 0x5a3018); pilt(K, KAART, 0, .79, -.6, 1.8, 1.05, 0, -H2); sil(K, .8, .78, -.25, .05, .05, .03, KU, 10); kyynal(K, -.8, .77, -.3);
        sil(K, -2.4, 0, -1.4, .08, .28, .8, 0x5a3018, 8); kera(K, -2.4, 1.25, -1.4, .46, 0x4a7aa0); for (const [a, y] of [[.3, 1.35], [1.8, 1.1], [3.6, 1.3], [5, 1.15]]) kera(K, -2.4 + sin(a) * .36, y, -1.4 + cos(a) * .36, .16, 0x6a8a4a); K.ring(-2.4, -1.4, .5);
        const lx = 2.5, lz = -1.6; laud(K, lx, lz, 1.2, .6, PU); kast(K, lx, .8, lz, .9, .18, .24, 0x4a2a16); kast(K, lx, .97, lz, .7, .04, .2, 0xc8a060); for (const [dx, h] of [[-.25, .5], [.05, .65], [.32, .42]]) { sil(K, lx + dx, 1, lz, .012, .012, h, TU, 5); kast(K, lx + dx, 1 + h * .35, lz, .24, h * .5, .015, 0xf4f0e4); }
        K.valgus(0, 3, 0, 0xffd890, 11, 11);
        nali(K, 'kaart', 0, .6, 'Uuri merekaarti', ['siit läks laev ümber maailma', 'üks saar oli nimetu. nüüd on: Kerb', 'punane joon lõpeb kõrtsis', 'siin on koletis joonistatud. tuttav nägu'], 'merekaart', 60, 'joonistasid kursi', 'pick');
        nali(K, 'laev', 2.3, -.6, 'Puhu purjedesse', ['laev ei liikunud, pea käib ringi', 'mast vajus viltu. keegi ei näinud', 'PUHH. tolm sõitis Austraaliasse'], 'laev', 40, 'seilasid pudelilaevaga');
        nali(K, 'gloobus', -1.7, -.7, 'Otsi Eestit', ['nii väike, et kaetud näpuga', 'leidsid Kiltsi. ei leidnud', 'gloobusel on kohvirõngas'], 'eesti', 30, 'leidsid kodu');
        K.inimene({ x: 1.9, z: 1.2, a: -2.3, nimi: 'kaardimees Ilmar', jutt: ['admiral joonistas selles tornis atlase', 'ümber maailma läks kolm aastat', 'mina käisin Rakveres. ka raske', 'kompass valetab ainult purjus peaga'], look: { top: 0x1c2a50, hair: 0xe0e0e0, age: 72 } });
      } }
    }, tapp: []
  });
}
