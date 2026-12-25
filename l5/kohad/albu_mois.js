// Albu mõis, today a school: the long yellow baroque house with white corners, high stone socle, steep red roofs, the gabled porch, the school bell; inside the hall with the blue tiled stove, the assembly hall and an empty classroom. Frame: the middle of the main house, +z out of the porch.
{
  const SILDID = ['ALBU MÕIS', 'PÕHIKOOL', 'VAHETA JALATSID', 'PARKI HOOLEGA'];
  const TAHVEL = ['2 + 2 = 5', 'Juku, koju!', 'vaheaeg !!!'], MENYY = ['SÖÖKLA', 'kapsasupp', 'kama', 'kissell'];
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
  const KOL = 0xe9c46a, KATUS = 0x9a4634, KATUS2 = 0x87392b, KIVI = 0x99938a;
  const RING = [[-9.4, -6.6], [9.2, -5.7], [10, -20.8], [19.5, -20.4], [18, 11.2], [5.2, 11], [5, 18.4], [-4.8, 18.1], [-4.6, 11.3], [-19.9, 11.2], [-18.5, -20.4], [-9, -20]];
  // a mansard: a steep lower part and a flatter hip on it
  const mans = (P, x0, z0, x1, z1, y, h1, h2) => { const i = 1.7, O = (e, v) => [[x0 - e, v, z1 + e], [x1 + e, v, z1 + e], [x1 + e, v, z0 - e], [x0 - e, v, z0 - e]], a = O(.5, y), b = O(-i, y + h1); for (let k = 0; k < 4; k++) P.f(k % 2 ? KATUS2 : KATUS, a[k], a[(k + 1) % 4], b[(k + 1) % 4], b[k]); kelp(P, x0 + i, z0 + i, x1 - i, z1 - i, y + h1, h2, KATUS, KATUS2, 0); };
  const katused = P => { mans(P, -19.4, -6, 18.6, 11.2, 6.4, 3.6, 3); mans(P, 9.8, -20.6, 18.9, -2, 6.4, 3, 2); mans(P, -18.7, -20.2, -9.2, -2, 6.4, 3, 2);
    // the porch gable
    const x0 = -4.8, x1 = 5.1, z = 18.3, y = 6.4, t = 10, m = .15; P.f(KOL, [x0, y, z], [x1, y, z], [m, t, z]); P.f(KATUS, [m, t, z + .4], [x1 + .5, y, z + .4], [x1 + .5, y, 6], [m, t, 6]); P.f(KATUS2, [x0 - .5, y, z + .4], [m, t, z + .4], [m, t, 6], [x0 - .5, y, 6]);
    for (const [a, b] of [[[x0 - .5, y], [m, t]], [[m, t], [x1 + .5, y]]]) P.f(VA, [a[0], a[1] - .25, z + .42], [b[0], b[1] - .25, z + .42], [b[0], b[1] + .05, z + .42], [a[0], a[1] + .05, z + .42]); P.f(VA, [x0 - .4, y - .1, z + .3], [x1 + .4, y - .1, z + .3], [x1 + .4, y + .2, z + .3], [x0 - .4, y + .2, z + .3]);
    for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2, b = (i + 1) / 12 * PI * 2, c = (r, a) => [m + cos(a) * r, 7.9 + sin(a) * r, z + .05 + (.8 - r) * .1]; P.f(VA, [m, 7.9, z + .05], c(.75, a), c(.75, b)); P.f(KLAAS, [m, 7.9, z + .09], c(.55, a), c(.55, b)); } };
  Koht({
    id: 'albu_mois', nimi: 'Albu mõis', x: 52930, z: 29625, a: -.675, r: 40, kaugus: 450, etak: [47187], takso: [52906.5, 29642.2, 2.2],
    valis(K) {
      const P = Pliiats(K), maa = maapind(K), o = K.o;
      seinad(K, P, RING, { y1: 6.4, c: KOL, sokkel: [1.6, KIVI], karniis: VA, pil: VA, samm: 2.7, aknad: [[.45, .65, .8], [2.3, 2.5, 1.15, true]], vahele: p => p[2] > 17.5 && abs(p[0] - .1) < 2.6 });
      katused(P);
      // dormers and chimneys
      for (const x of [-13, -7, 7, 13]) { kast(K, x, 7.3, 11.1, 1.1, 1.3, 1.2, KOL); aken(P, lai(P, [x - .55, 11.72], [x + .55, 11.72]), .55, 7.5, .6, .75); kast(K, x, 8.6, 11.1, 1.4, .18, 1.5, KATUS2); }
      for (const [x, z] of [[-11, 2.6], [-4, 2.6], [4, 2.6], [11, 2.6], [14.3, -13], [-14, -13]]) { kast(K, x, 10.5, z, .8, abs(z) < 5 ? 3.2 : 2, .65, 0xe8dcc8); kast(K, x, abs(z) < 5 ? 13.7 : 12.5, z, 1, .2, .85, TU); }
      // the porch: door, steps, the two signs
      const py = maa(.1, 19.5) + 1.1; uks(K, P, .1, 18.3, 0, { y: py, w: 1.9, h: 2.9, kaar: true, to: 'esik', label: 'Astu mõisakooli', lai: 3.6 });
      P.lopp();
      silt(K, 0, .1, py + 4.25, 18.45, 3.4, 0); silt(K, 1, 3.6, 3.2, 18.45, 2, 0);
      // the school bell on its post
      { const x = -7.5, z = 21.5, y = maa(x, z); kast(K, x, y, z, .14, 2.4, .14, TU, true); kast(K, x + .3, y + 2.3, z, .75, .08, .08, TU); sil(K, x + .5, y + 1.95, z, .08, .22, .32, KU, 10); K.tegu({ id: 'kell', x: x + .5, z: z + .7, y, r: 1.5, label: 'Helista koolikella', fn: () => { fx(K, 'ring'); toast(K, K.pick(['TUNDI!', 'vahetund läbi, kurat', 'keegi ei tulnud. reede', 'direktor vaatab aknast'])); punkt(K, 'kell', 40, 'kutsusid tundi'); } }); }
      // benches, a ball by the steps, lamps
      for (const [x, z, a] of [[8, 21, -.3], [13, 14, 0]]) pink(K, x, z, a, 1.8, 0x6b4423, maa(x, z));
      kera(K, 6, maa(6, 22.5) + .16, 22.5, .16, 0xd86a2a);
      teg(K, 'pall', 6, 22.5, 'Löö palli', () => { fx(K, 'slap'); toast(K, K.pick(['pall lendas peaaegu aknasse', 'vastu posti. klassika', 'vehkisid mööda'])); punkt(K, 'pall', 30, 'lõid koolipalli'); }, { y: maa(6, 22.5) });
      for (const x of [-10, 11]) { const y = maa(x, 19); sil(K, x, y, 19, .06, .09, 2.8, 0x22262a, 6); kast(K, x, y + 2.8, 19, .34, .4, .34, K.mat(0xffe8a8, { emissive: 0x605020 })); K.ring(x, 19, .1); }
      K.inimene({ x: -5, z: 20.5, y: maa(-5, 20.5), a: .5, nimi: 'kojamees Ants', jutt: ['mõis on kool. kool on mõis', 'lapsed läksid koju, mina jäin', 'tiik on vasakul, ära kuku', 'õhtul keegi kõnnib üleval. mitte mina'], look: { top: 0x3f5a38, hair: 0xb0b0b0, age: 61 } });
    },
    kauge(K) { K.G?.W?.ground(52930, 29625); const P = Pliiats(K); seinad(K, P, [[-19.5, -6], [19, -6], [18, 11.2], [-19.9, 11.2]], { y1: 6.4, c: KOL, tugi: false }); kelp(P, -19.4, -6, 18.6, 11.2, 6.4, 6.6, KATUS, KATUS2); kelp(P, 9.8, -20.6, 18.9, -2, 6.4, 5, KATUS, KATUS2); kelp(P, -18.7, -20.2, -9.2, -2, 6.4, 5, KATUS, KATUS2); P.lopp(); },
    sees: {
      esik: { h: 4, valgus: { taevas: 0xfff0d8, maa: 0x8a7658 }, tee(K) {
        tuba(K, 10, 8, { h: 4, sein: 0xefe2c4, porand: 0xb8a890, porand2: 0x8a8070, aknad: [['S', -3.5], ['S', 3.5]], uksed: [['S', 0, null, 'Mine õue'], ['W', 1, 'saal', 'Saali'], ['E', 1, 'klass', 'Klassi']] });
        // the baroque stove with blue and white tiles
        ahi(K, 0, -3.4, 4, 0xeef0f4, 0x2a4a9a); for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) { kast(K, -.3 + i * .3, .5 + j * .3, -3.04, .16, .16, .02, 0x3a5ab0); }
        for (const x of [-3.2, -1.9, 1.9, 3.2]) K.asi('nagi', x, -3.75, 0);
        for (let i = 0; i < 9; i++) { const x = -4.6 + (i % 3) * .05, z = -2.4 + i * .42; kast(K, x, 0, z, .28, .09, .13, [0xc8402e, 0x3a6ac8, 0x3f8a3a, 0xe8c030][i % 4]); }
        silt(K, 2, 2.6, 2.7, 3.92, 2.2, PI); pilt(K, PORTREE(0), -2.6, 2.6, -3.96, .9, 1.1, 0); pilt(K, PORTREE(1), 2.6, 2.6, -3.96, .9, 1.1, 0);
        pink(K, 4.4, -2, -H2, 1.8); kroon(K, 0, 0, 4, 3.2); K.valgus(0, 3.3, 0, 0xffe0b0, 9, 13);
        nali(K, 'ahi', 0, -2.4, 'Soojenda käsi', ['ahi on 1700ndast. käed ka', 'sinised kahlid, punased näpud', 'soe nagu vanaema juures'], 'ahi', 40, 'soojendasid end barokiga', 'pick');
        nali(K, 'suss', -3.6, -1, 'Vaheta sussid', ['leidsid kaks vasakut', 'number 34. surume', 'keegi on ühes hamstrit pidanud'], 'suss', 30, 'käisid korra järgi');
        K.inimene({ x: 2.6, z: .4, a: -.7, nimi: 'koristaja Tiiu', jutt: ['just pesin. käi õhus', 'jalatsid ära või sussid peale', 'klassis pole kedagi, ära karju', 'saalis on klaver. häälest ära'], look: { top: 0x6a8ac0, hair: 0x9a6a3a, age: 58, female: 1 } });
      } },
      saal: { h: 4.6, valgus: { taevas: 0xfff4e0, maa: 0x7a6248 }, tee(K) {
        tuba(K, 14, 10, { h: 4.6, sein: 0xe8d8b0, porand: 0xa8743e, porand2: 0x9a6a38, aknad: [['S', -4.5], ['S', 0], ['S', 4.5], ['W', 2]], uksed: [['E', 1, 'esik', 'Tagasi esikusse']] });
        // the stage with its curtain
        kast(K, -4.6, 0, 0, 4.4, .42, 8, 0x7a5430); K.pind(-6.8, -4, -2.4, 4, .42); for (const z of [-4.3, 4.3]) for (let i = 0; i < 4; i++) kast(K, -6.5 + i * .34, .4, z, .24, 3.5, .5 + i % 2 * .2, 0x8a2a38); kast(K, -5.6, 3.9, 0, .5, .7, 9, 0x7a1c2c);
        klaver(K, -5, -2.2); for (let r = 0; r < 4; r++) for (let i = 0; i < 4; i++) { const z = -3 + i * 1.1 + (i > 1 ? .9 : 0), x = 0 + r * 1.3; tool(K, x, z, -H2, 0x9a6a3a, r % 2 == 0); }
        for (let i = 0; i < 4; i++) pilt(K, PORTREE(i), -1 + i * 1.6, 2.9, -4.96, .95, 1.15, 0);
        kroon(K, -.5, 0, 4.6); kroon(K, 3.5, 0, 4.6); K.valgus(-4, 3.8, 0, 0xffd8a0, 9, 11); K.valgus(2.5, 4, 0, 0xfff0d0, 9, 14);
        const kl = rida(K, ['mängisid Põdra maja. peaaegu', 'kaks klahvi on kummist', 'kooliõpetaja ärkas kodus']);
        teg(K, 'klaver', -5, -3.75, 'Mängi klaverit', () => { fx(K, 'accordion'); hoia(K, -5, -3.55, 0, 3.5, mangib, .42); toast(K, kl()); punkt(K, 'klaver', 80, 'mängisid kooliklaverit'); }, { y: .42 });
        teg(K, 'lava', -3.6, 1, 'Esine laval', () => { fx(K, 'accordion'); hoia(K, -3.6, 1, H2, 5, tants, .42, () => punkt(K, 'lava', 90, 'esinesid tühjale saalile')); toast(K, K.pick(['aktus algas. kedagi pole', 'kummardasid liiga vara', 'viimane rida plaksutas. tühi rida'])); }, { y: .42 });
        K.inimene({ x: 4.6, z: -3.6, a: -.9, nimi: 'muusikaõpetaja Helgi', jutt: ['laulupidu on tulemas. ära sina tule', 'laval ei sööda. ega norsata', 'mõisnik tantsis siin. halvasti', 'ükski laps ei taha triangli mängida'], look: { top: 0x7a3a5a, hair: 0xc0c0c0, glasses: 1, age: 63, female: 1 } });
      } },
      klass: { h: 3.8, valgus: { taevas: 0xf4f8ff, maa: 0x7a6a58 }, tee(K) {
        tuba(K, 10, 9, { h: 3.8, sein: 0xbcd0c0, alus: 0x8aa890, porand: 0x9a7248, porand2: 0x8e6842, aknad: [['S', -3], ['S', 0], ['S', 3]], kardin: 0xe8e0c8, uksed: [['W', 1, 'esik', 'Tagasi esikusse']] });
        pilt(K, TAHV, 4.94, 1.75, -1, 3.4, 1.7, -H2); kast(K, 4.86, .84, -1, .14, .06, 3.3, TU);
        for (let r = 0; r < 3; r++) for (const z of [-2.2, .4, 2.5]) { const x = -2.8 + r * 1.55; kast(K, x + .2, .72, z, .5, .04, 1.2, 0x5d7a4e); kast(K, x + .28, 0, z - .55, .06, .72, .06, TU); kast(K, x + .28, 0, z + .55, .06, .72, .06, TU); kast(K, x + .4, .42, z, .06, .26, 1.1, PU); K.takista(x - .05, 0, z - .6, x + .45, .76, z + .6); kast(K, x - .35, .42, z, .32, .04, 1.1, PU); for (const s of [-.5, .5]) kast(K, x - .35, 0, z + s, .28, .42, .05, TU); K.takista(x - .5, 0, z - .55, x - .2, .45, z + .55); K.iste(x - .35, z, H2, { h: .46 }); }
        laud(K, 3.1, -2.6, .8, 1.5, 0x7a5430); tool(K, 3.9, -2.6, -H2, 0x6b3a1c); kera(K, 3.1, 1.1, -3, .2, 0x4a7aa0); sil(K, 3.1, .77, -3, .06, .1, .14, KU, 6); kera(K, 3.1, .83, -2.2, .06, 0xc8402e);
        pilt(K, KAART, -1.5, 2.2, -4.46, 2, 1.5, 0); pilt(K, KELL, 2, 2.9, -4.46, .6, .6, 0); K.asi('kapp', -4.5, -3.6, H2);
        K.valgus(0, 3.2, 0, 0xfff4e0, 10, 13);
        nali(K, 'tahvel', 4.1, -.6, 'Kirjuta tahvlile', ['kirjutasid: KERB ON LOLL', 'kriit kriuksus. hambad valutavad', 'joonistasid mõisa. tuli kuur', '2 + 2 saigi 4. uhke värk'], 'tahvel', 40, 'sodisid tahvlit', 'clank');
        nali(K, 'ouna', 3.1, -1.4, 'Söö õpetaja õun', ['uss oli ka. kaks kahte', 'see õun oli kaunistus', 'nüüd oled klassi lemmik. ei ole'], 'oun', 30, 'varastasid õuna', 'gulp');
        nali(K, 'kaart', -1.5, -3.7, 'Otsi Albut', ['näitasid Austraaliat', 'leidsid. see on täpp', 'kaardil on nätsu. seal ongi'], 'kaart', 40, 'sooritasid maateaduse');
        nali(K, 'uni', -4, 2.5, 'Vaata tühja klassi', ['vaikus. kahtlane vaikus', 'kuskil tiksub. vist sina', 'viimane pink on alati soe'], 'klass', 30, 'kuulasid vaikust');
      } }
    }, tapp: []
  });
}
