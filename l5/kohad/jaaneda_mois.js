// Jäneda mõis: the red brick castle of 1915 with its crenellated tower, stepped gables, corner turrets and fieldstone foot; inside the hall, the farm school exhibition, the cellar tavern and the stargazing tower with its ghost. Frame: the middle of the house, +z towards the forecourt, the lake behind.
{
  const SILDID = ['JÄNEDA LOSS', 'NÄITUS', 'KELDRIKÕRTS', 'TÄHETORN'];
  const TAHVEL = ['Lehm annab piima.', 'Pull ei anna.', 'Eksam reedel!'], MENYY = ['KELDRIS', 'kali 2 €', 'kiluvõileib 3 €', 'mõisa õlu 4 €'];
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
  const TEL = 0xa5452f, TEL2 = 0x8e3a29, KIVI = 0x8f8c86, KV = 0xd8d0bc, KATUS = 0x5a4a44, KATUS2 = 0x4c3e3a, AK = [[2, 2.2, 1.05], [5.2, 2.1, 1.05], [8.2, 1.5, .95, true]];
  const hulk = [[25.3, 1.3], [13.4, 1.2], [13.4, 6.1], [-2.6, 6.4], [-2.5, 9.6], [-6.8, 9.7], [-6.9, 7.9], [-14.2, 7.9], [-14.1, 6.2], [-18.1, 6.6], [-18.2, -2.2], [-14.2, -2.1], [-14.2, -12], [-4.6, -12], [-4.6, -16.6], [2.9, -16.5], [2.7, -9.6], [25.4, -9.4]];
  // crenels round the top of a square
  const sakid = (K, x0, z0, x1, z1, y, c = TEL) => { for (let e = 0; e < 4; e++) { const along = e < 2, n = floor((along ? x1 - x0 : z1 - z0) / 1.1) + 1; for (let i = 0; i < n; i++) { const u = i / (n - 1), x = along ? x0 + (x1 - x0) * u : e == 2 ? x0 : x1, z = along ? (e == 0 ? z0 : z1) : z0 + (z1 - z0) * u; kast(K, x, y, z, .6, .8, .6, c); kast(K, x, y + .8, z, .7, .12, .7, KV); } } };
  const tornike = (K, P, x, z, r, top) => { const ring = [...Array(8)].map((_, i) => [x + sin(i * PI / 4 + PI / 8) * r, z + cos(i * PI / 4 + PI / 8) * r]); seinad(K, P, ring, { y1: top, c: TEL, sokkel: [1.4, KIVI], karniis: KV, aknad: [[3, 1.4, .5, true], [7, 1.4, .5, true], [top - 2.4, 1.1, .5, true]], samm: 1.9 }); for (let i = 0; i < 8; i++) { const a = i * PI / 4; kast(K, x + sin(a) * r * .9, top, z + cos(a) * r * .9, .75, .8, .35, TEL, false, a); } for (let i = 0; i < 8; i++) { const [p, q] = [ring[i], ring[(i + 1) % 8]]; P.f(KATUS2, [p[0], top, p[1]], [q[0], top, q[1]], [x, top + r * 2.1, z]); } kera(K, x, top + r * 2.1 + .2, z, .18, KU); };
  // a stepped gable on a wall that runs along z or x
  const astmik = (K, x, z, a, w, y, h) => { for (let i = 0; i < 4; i++) { const b = w * (1 - i / 4.4), yy = y + i * h / 4; kast(K, x, yy, z, b, h / 4, .5, TEL, false, a); kast(K, x, yy + h / 4, z, b + .25, .12, .65, KV, false, a); } kera(K, x, y + h + .35, z, .22, KV); };
  const katused = P => { kelp(P, -18, -2, -2.6, 6.2, 10, 4.6, KATUS, KATUS2, .2); kelp(P, -14, -12, -2.6, 8, 10, 5.2, KATUS, KATUS2, .2); kelp(P, -2.6, -9.5, 25.2, 1.2, 10, 5, KATUS, KATUS2, .3); kelp(P, -4.6, -16.5, 2.8, -10, 10, 3.4, KATUS, KATUS2, .2); kelp(P, -2.6, -1, 13.4, 6.2, 10, 3.6, KATUS, KATUS2, .2); };
  const TX = 4.8, TZ = 4, TW = 3.4, TOP = 21;
  const torn = (K, P) => { const x0 = TX - TW, x1 = TX + TW, z0 = TZ - TW, z1 = TZ + TW;
    seinad(K, P, [[x0, z0], [x1, z0], [x1, z1], [x0, z1]], { y1: TOP, c: TEL, sokkel: [1.4, KIVI], karniis: KV, pil: TEL2, tugi: false, samm: 2.1, aknad: [[5.2, 1.9, .9, true], [11.6, 1.8, .8, true], [15, 1.8, .8, true]] });
    for (const y of [10, 14, 18]) kast(K, TX, y, TZ, TW * 2 + .3, .22, TW * 2 + .3, KV);
    // the oriel, the clock and the crenels
    kast(K, TX, TOP - .1, TZ, TW * 2 + .9, .4, TW * 2 + .9, KV); sakid(K, x0 - .2, z0 - .2, x1 + .2, z1 + .2, TOP + .3);
    sil(K, TX, TOP + .3, TZ, 2.1, 2.1, 1.5, TEL2, 12); kera(K, TX, TOP + 1.8, TZ, 2.1, 0x55707a, 1, .7, 1); kast(K, TX, TOP + 2.2, TZ + 1.6, .5, 1, .5, 0x22262a); sil(K, TX, TOP + 3.2, TZ, .04, .04, 2, 0x22262a, 4);
    for (const s of [[x0, z0], [x1, z0], [x0, z1], [x1, z1]]) { kast(K, s[0], TOP - 2, s[1], .9, 3.4, .9, TEL2); sil(K, s[0], TOP + 1.4, s[1], 0, .6, 1.2, KATUS2, 8); } };
  Koht({
    id: 'jaaneda_mois', nimi: 'Jäneda mõis', x: 54031, z: 19522, a: 2.1, r: 36, kaugus: 600, etak: [7104758], takso: [54052.1, 19506.1, -0.93],
    valis(K) {
      const P = Pliiats(K), maa = maapind(K);
      seinad(K, P, hulk, { y1: 10, c: TEL, sokkel: [1.6, KIVI], karniis: KV, samm: 2.5, aknad: AK, raam: KV, vahele: p => p[0] > TX - TW - .8 && p[0] < TX + TW + .8 && p[2] > 0 });
      // the white band over the first floor and the darker brick courses
      { let r = [...hulk].reverse(); r.forEach((p, i) => { const q = r[(i + 1) % r.length], W = lai(P, p, q), n = lai(P, q, p); for (const w of [W]) for (const y of [4.6, 7.6]) w.r(TEL2, 0, w.L, y, y + .16, .045); }); }
      katused(P); torn(K, P);
      // stepped gables, turrets and chimneys
      astmik(K, -10.5, 7.9, 0, 6, 10, 4.4); astmik(K, 25.3, -4.1, H2, 8, 10, 4.6); astmik(K, -18.1, 2.2, H2, 6.4, 10, 3.8); astmik(K, -.9, -16.5, 0, 6.2, 10, 3.6); astmik(K, -9.4, -12, 0, 7, 10, 4);
      tornike(K, P, -18.2, 6.5, 1.7, 13); tornike(K, P, 25.3, 1.2, 1.5, 12.4); tornike(K, P, 25.3, -9.4, 1.5, 12.4);
      for (const [x, z] of [[-12, 2], [-8, -6], [12, -4], [19, -4]]) { kast(K, x, 12, z, .9, 3.6, .7, TEL2); kast(K, x, 15.6, z, 1.1, .2, .9, KV); }
      // the porch under the tower: pointed arch, door, steps
      const py = maa(TX, TZ + TW + 2) + .5, fz = TZ + TW;
      uks(K, P, TX, fz, 0, { y: py, w: 2.2, h: 2.9, kaar: true, raam: KV, to: 'hall', label: 'Astu lossi', lai: 4 });
      for (const s of [-1, 1]) { kast(K, TX + s * 2.3, -1, fz + .35, .6, py + 4.6, .7, KIVI, true); kast(K, TX + s * 2.3, py + 3.6, fz + .35, .75, .25, .85, KV); }
      { const y = maa(TX, fz + 3.3) + 2; K.takista(TX - 2, y, fz + 3, TX + 2, y + .05, fz + 3.6); }
      P.lopp();
      silt(K, 0, TX, py + 4.75, fz + .14, 3.6, 0);
      // the forecourt: lamps, benches, a stone ball, the gardener and the ghost in the top window
      for (const x of [-9, 17]) { const y = maa(x, 15); sil(K, x, y, 15, .06, .09, 2.8, 0x22262a, 6); kast(K, x, y + 2.8, 15, .34, .4, .34, K.mat(0xffe8a8, { emissive: 0x605020 })); K.ring(x, 15, .1); }
      for (const [x, z, a] of [[-5, 16, 0], [13, 16, 0]]) pink(K, x, z, a, 1.8, 0x3f2a18, maa(x, z));
      const g = new T.Group(); K.g.add(g); K.lahti(g); K.mesh(K.sph(.32), K.mat(0xe8f4ff, { emissive: 0x506070 }), 0, .5, 0, g); K.mesh(K.cyl(.14, .42, .9, 8), K.mat(0xe8f4ff, { emissive: 0x506070 }), 0, -.1, 0, g); for (const s of [-.1, .1]) K.mesh(K.sph(.06), K.mat(0x1a1a22), s, .55, .3, g);
      let nae = 0; g.position.set(TX, 15.8, fz + .5); K.tick((dt, t) => { g.visible = nae > t || (t % 17) < 3; g.position.y = 15.8 + sin(t * 1.4) * .25; if (nae < 0) nae = t + 6; });
      teg(K, 'huika', TX - 4, fz + 3, 'Hüüa torni poole', () => { fx(K, 'swear'); nae = -1; mina(K, K.pick(['KUMMITUS, TULE ALLA', 'HEI, TORNIS', 'kes seal lehvitab v'])); hiljem(K, 2, () => toast(K, K.pick(['aknast lehvitas midagi valget', 'keegi hüüdis: ööd on külmad', 'kaja vastas sinu eest']))); punkt(K, 'huika', 50, 'nägid lossi kummitust'); }, { y: maa(TX - 4, fz + 3) });
      K.inimene({ x: -1.5, z: 13, y: maa(-1.5, 13), a: .3, nimi: 'muuseumitädi Virve', jutt: ['loss on 1915st, mina natuke hilisem', 'näitus on sees, kõrts on all', 'tornist näeb tähti. ja kummitust', 'järv on maja taga. ujumine omal vastutusel'], look: { top: 0x6a3a4a, hair: 0xc8c8c8, glasses: 1, age: 66, female: 1 } });
    },
    kauge(K) { K.G?.W?.ground(54031, 19522); const P = Pliiats(K); seinad(K, P, [[-18, -12], [25, -10], [25, 1], [13, 6], [-18, 8]], { y1: 10, c: TEL, tugi: false }); kelp(P, -16, -11, 0, 7, 10, 5, KATUS, KATUS2); kelp(P, -2, -10, 25, 1, 10, 5, KATUS, KATUS2); P.lopp(); kast(K, TX, 0, TZ, TW * 2, TOP, TW * 2, TEL); sakid(K, TX - TW, TZ - TW, TX + TW, TZ + TW, TOP); },
    sees: {
      hall: { h: 5, valgus: { taevas: 0xfff0d8, maa: 0x6a4a3a }, tee(K) {
        tuba(K, 11, 9, { h: 5, sein: 0xe4d4b0, alus: 0x4a2c18, porand: 0x8a3a2a, porand2: 0xd8d0bc, lagi: 0x5a3a22, liist: 0x6b4423, aknad: [['S', -3.6], ['S', 3.6]], uksed: [['S', 0, null, 'Mine õue'], ['W', 1.5, 'naitus', 'Näitusele'], ['E', 1.5, 'korts', 'Alla kõrtsi'], ['N', -3.6, 'tahetorn', 'Mine torni']] });
        // the wooden stair and its gallery
        for (let i = 0; i < 10; i++) kast(K, 1.6 + i * .3, 0, -3.7, .32, .25 * (i + 1), 1.4, i % 2 ? PU : 0x7c5630); K.takista(1.4, 0, -4.5, 4.7, 2.8, -3); kast(K, 3.1, 2.5, -2.98, 3, .1, .1, TU);
        // a fireplace with antlers above it
        kast(K, -.6, 0, -4.2, 2, 1.5, .6, 0x8f8c86, true); kast(K, -.6, .15, -3.88, 1.1, .9, .04, 0x141010); kast(K, -.6, 1.5, -4.1, 2.3, .15, .85, TU); for (const [x, h] of [[-.9, .4], [-.55, .6], [-.3, .35]]) kera(K, x, .35, -3.85, .14, K.mat(0xff8a20, { emissive: 0xc04808 }), 1, h * 3, .5);
        for (const s of [-1, 1]) { kast(K, -.6 + s * .35, 2.6, -4.42, .7, .07, .06, 0xd8cdb0); kast(K, -.6 + s * .65, 2.62, -4.42, .07, .45, .06, 0xd8cdb0); } kast(K, -.6, 2.35, -4.44, .3, .35, .08, 0x5a3a22);
        pilt(K, PORTREE(1), -4.6, 2.7, -4.46, .9, 1.1, 0); pilt(K, KELL, 0 + 5.46, 2.8, -1.5, .7, .7, -H2); silt(K, 1, -5.46, 3.1, 1.5, 1.6, H2); silt(K, 2, 5.46, 3.1, 1.5, 1.8, -H2);
        pink(K, -4.2, 3.9, PI, 1.6, 0x4a2c18); kroon(K, 0, 0, 5, 3.8, 0x3a3028); K.valgus(0, 3.8, 0, 0xffd8a0, 10, 13); K.valgus(-.6, 1.2, -3.2, 0xff8830, 5, 6);
        nali(K, 'kamin', -.6, -3, 'Soojenda käsi', ['kamin praksub vanu lugusid', 'kulm kõrbes ära. üks', 'siin põles kunagi mõisniku võlakiri'], 'kamin', 40, 'soojendasid end lossis', 'pick');
        nali(K, 'trepp', 1, -2.3, 'Vaata treppi', ['trepp kriuksub. keegi pole seal', 'kolmas aste on valetaja', 'üleval sosistati sinu nime'], 'trepp', 40, 'kuulasid lossi treppi');
        K.inimene({ x: 2.8, z: .8, a: -1.1, nimi: 'valvur Elmar', jutt: ['kummitus käib pärast kaheksat', 'keldris on kõrts, ära eksi', 'vasakul näitus. puutu ainult silmadega'], look: { top: 0x1c2030, hair: 0x9a9a9a, age: 69 } });
      } },
      naitus: { h: 4.2, valgus: { taevas: 0xf8f4e8, maa: 0x6a5a48 }, tee(K) {
        tuba(K, 12, 9, { h: 4.2, sein: 0xd4cfb8, alus: 0x5a4a38, aknad: [['S', -3.5], ['S', 0], ['S', 3.5]], uksed: [['E', 1.5, 'hall', 'Tagasi halli']] });
        // the old red tractor
        const tx = -3.4, tz = -1.8, PUN = 0xb8362a; kast(K, tx, .55, tz, 1.9, .55, .7, PUN); kast(K, tx + .5, 1.1, tz, .7, .45, .6, PUN); sil(K, tx + .75, 1.55, tz, .05, .05, .55, 0x22262a, 6); kast(K, tx - .6, 1.1, tz, .35, .1, .4, TU); kast(K, tx - .72, 1.2, tz, .08, .4, .4, TU);
        for (const [dx, r, w] of [[-.55, .6, .25], [.75, .36, .18]]) for (const s of [-1, 1]) { const w1 = sil(K, tx + dx, r - w / 2, tz + s * .52, r, r, w, 0x1c1c20, 14); w1.rotation.x = H2; w1.position.y = r; const w2 = sil(K, tx + dx, r, tz + s * .53, r * .4, r * .4, w + .03, 0xe8c030, 10); w2.rotation.x = H2; w2.position.y = r; } K.takista(tx - 1.2, 0, tz - .75, tx + 1.2, 1.6, tz + .75);
        for (const [x, z] of [[1.4, -3.8], [2, -3.6], [2.6, -3.85]]) { sil(K, x, 0, z, .24, .24, .6, 0xc8ced2, 10); sil(K, x, .6, z, .13, .24, .18, 0xb8bec2, 10); K.ring(x, z, .28); }
        for (let i = 0; i < 7; i++) sil(K, 4.3 + (i % 3) * .14, 0, -3.8 + (i % 2) * .14, .02, .09, 1.2, 0xd8b850, 5); sil(K, 4.45, .55, -3.73, .2, .2, .12, 0x8a5a2a, 8); K.ring(4.45, -3.73, .35);
        laud(K, 3.4, .2, 1.6, .9, 0x5a3a22, 0x2f4a38); kast(K, 3.1, .77, .2, .5, .25, .4, 0xd8a848); sil(K, 3.8, .77, .2, .09, .12, .42, 0x8a6238, 8); sil(K, 3.8, 1.19, .2, .02, .02, .35, TU, 5);
        pilt(K, TAHV, 5.94, 2, -1.4, 2.6, 1.3, -H2); for (let i = 0; i < 3; i++) pilt(K, PORTREE(i), -1.6 + i * 1.6, 2.7, -4.46, .9, 1.1, 0);
        K.valgus(0, 3.4, 0, 0xfff4e0, 10, 13);
        nali(K, 'traktor', tx, -.6, 'Istu traktorile', ['käivita ei saa. aku 1975', 'BRRR. tegid suuga', 'see veel sõidaks, kui usuks'], 'traktor', 50, 'juhtisid näituse traktorit', 'boing');
        nali(K, 'piim', 2, -2.8, 'Nuusuta piimanõud', ['1962. aasta hapukoor', 'tühi. kuid mälestus on', 'keegi on siin kurke hoidnud'], 'piim', 30, 'uurisid piimanõud');
        nali(K, 'voi', 3.8, 1.2, 'Tee võid', ['vändasid. käsi suri enne võid', 'saad võid: null grammi', 'vanaema oleks naernud'], 'voi', 40, 'kirnusid näituse kirnu');
        nali(K, 'eksam', 4.9, -1.4, 'Loe tahvlit', ['põllukooli eksam: kus on lehm', 'kukkusid läbi. pull ei annagi', 'hinne kolm miinus'], 'eksam', 30, 'sooritasid põllukooli eksami');
        K.inimene({ x: .4, z: .6, a: -.5, nimi: 'giid Õnne', jutt: ['siin õpetati põllumehi', 'traktor on punane, sest muidu ei leia', 'käega mitte. jalaga ka mitte', 'mõisa pullid olid kuulsad. mitte teie'], look: { top: 0x3a5a6a, hair: 0x8a5a2a, age: 47, female: 1 } });
      } },
      korts: { h: 3, valgus: { taevas: 0xf0d8b0, maa: 0x4a3226 }, tee(K) {
        tuba(K, 11, 9, { h: 3, sein: 0xa85a42, porand: 0x8a8070, porand2: 0x7a7264, lagi: 0x9a4a36, liist: 0x8f8c86, uksed: [['W', 1.5, 'hall', 'Mine üles']] });
        // vault ribs and pillars
        for (const x of [-2, 2]) { kast(K, x, 0, -.6, .5, 3, .5, 0x8f8c86, true); kast(K, x, 2.7, 0, .3, .28, 9, 0x8e3a29); }
        K.asi('baarilett', 1, -3.2, 0, { w: 3 }); for (let i = 0; i < 4; i++) tynn(K, -4.6 + i * .95, -3.8);
        for (const [x, z] of [[-3.3, 1], [3.3, 1.6]]) { laud(K, x, z, 1.4, .9, PU); kyynal(K, x, .77, z); for (const s of [-1, 1]) pink(K, x, z + s * .8, s > 0 ? PI : 0, 1.4); sil(K, x + .4, .77, z + .2, .07, .06, .16, 0xc8902a, 8); }
        pilt(K, MEN, 3.6, 1.9, -4.46, 1.8, .9, 0); K.valgus(-2.5, 2.3, 1, 0xffa850, 8, 9); K.valgus(1, 2.4, -2.5, 0xffc880, 8, 9);
        teg(K, 'olu', .2, -2.2, 'Võta mõisa õlut (4 €)', () => { if (!maksa(K, 4)) return; fx(K, 'gulp'); jook(K, 12); mina(K, K.pick(['vaht kuni ninani', 'maitseb nagu 1915', 'kelder keerab natuke'])); punkt(K, 'olu', 50, 'jõid lossi keldris'); });
        teg(K, 'kilu', 1.8, -2.2, 'Söö kiluvõileiba (3 €)', () => { if (!maksa(K, 3)) return; fx(K, 'gulp'); mina(K, K.pick(['kilu vaatas vastu', 'muna oli boonus', 'leib mustem kui su sokid'])); punkt(K, 'kilu', 40, 'sõid keldris kilu'); });
        nali(K, 'tynn', -3.6, -2.9, 'Koputa tünnile', ['tünn koputas vastu', 'tühi nagu Kaki rahakott', 'seest kostis: kinni!'], 'tynn', 40, 'äratasid keldrivaimu', 'clank');
        K.inimene({ x: 1, z: -3.9, a: 0, pose: 'tootab', nimi: 'kõrtsmik Peedu', jutt: ['lossis on ainult üks õigus: janu', 'kummitus ei maksa kunagi', 'trepist üles kainelt, alla kuidas saab'], look: { top: 0xe8e0d0, hair: 0x6a3a1a, age: 45 } });
        K.inimene({ x: 3.3, z: 2.4, a: PI, pose: 'istub', nimi: 'vanamees Juss', jutt: ['ma nägin seda kummitust. kaks korda', 'teisel korral oli see mu naine', 'tornis ta mängib orelit'], look: { top: 0x4a4a3a, hair: 0xd0d0d0, age: 76 } });
      } },
      tahetorn: { h: 6, valgus: { taevas: 0x8090c8, maa: 0x2a2438 }, tee(K) {
        tuba(K, 8, 8, { h: 6, sein: 0x3a2e48, porand: 0x5a3a22, porand2: 0x4e3220, lagi: 0x10142a, liist: 0x8a7a50, laud: .5, uksed: [['S', -2.2, 'hall', 'Mine alla']] });
        // the starry ceiling, the telescope, the organ and the ghost
        pilt(K, TAEVAS, 0, 5.94, 0, 8, 8, 0, H2); for (const [x, ry] of [[-3.94, H2], [3.94, -H2]]) pilt(K, TAEVAS, x, 3, -1, 2.2, 2.2, ry);
        const s = sil(K, -2.3, 1, -2.3, .14, .2, 2, KU, 10); s.rotation.set(-.8, H2 / 2, 0, 'YXZ'); for (const a of [0, 2.1, 4.2]) { const leg = sil(K, -2.3 + sin(a) * .25, 0, -2.3 + cos(a) * .25, .03, .03, 1.5, TU, 5); leg.rotation.set(-cos(a) * .3, 0, sin(a) * .3); } K.ring(-2.3, -2.3, .65);
        kast(K, 1.6, 0, -3.6, 2.2, 1, .7, 0x4a2c18, true); kast(K, 1.6, .9, -3.25, 1.7, .08, .25, 0xf4f0e4); for (let i = 0; i < 11; i++) sil(K, .6 + i * .2, 1, -3.8, .06, .06, 1.2 + (i < 6 ? i : 10 - i) * .25, 0xc8ced2, 8);
        const g = new T.Group(); K.g.add(g); K.lahti(g); const V = K.mat(0xe8f4ff, { emissive: 0x506070 }); K.mesh(K.sph(.3), V, 0, .55, 0, g); K.mesh(K.cyl(.12, .42, .95, 8), V, 0, -.05, 0, g); for (const q of [-.1, .1]) K.mesh(K.sph(.055), K.mat(0x1a1a22), q, .6, .28, g);
        let tants0 = 0; g.position.set(2.6, 1.1, .4); K.tick((dt, t) => { const kiire = tants0 > t ? 3 : .5; g.position.set(1.6 + cos(t * kiire) * 1.1, 1.3 + sin(t * 2) * .2, -.2 + sin(t * kiire) * 1.1); g.rotation.y = -t * kiire; if (tants0 < 0) tants0 = t + 7; });
        K.valgus(0, 4.5, 0, 0x8898ff, 10, 11); K.valgus(1.6, 2, -2.5, 0xffc880, 5, 6);
        nali(K, 'taht', -2.3, -1.2, 'Vaata teleskoopi', ['nägid Saturni. või lambikuplit', 'üks täht pilgutas sulle', 'kuu peal seisis Opel'], 'taht', 60, 'vaatasid tähti', 'pick');
        teg(K, 'kosmos', 1.6, -2.6, 'Mängi tähemuusikat', () => { fx(K, 'accordion'); tants0 = -1; hoia(K, 1.6, -2.65, PI, 4, mangib); toast(K, K.pick(['planeedid hakkasid ümisema', 'kummitus tantsib', 'nii kõlab Marss. vist'])); punkt(K, 'kosmos', 90, 'mängisid universumile'); });
        teg(K, 'vaim', 1.6, 1.6, 'Räägi kummitusega', () => { toast(K, K.pick(['"huu", ütles ta. ja siis: laena viis eurot', '"ma olen siin 1915st. võti on kadunud"', '"Albu vaim on mu nõbu"', '"keldri õlu läks kallimaks, huu"'])); punkt(K, 'vaim', 70, 'ajasid juttu kummitusega'); }, { r: 1.6 });
        pink(K, -3.4, 1.2, H2, 1.8, 0x4a2c18);
      } }
    }, tapp: []
  });
}
