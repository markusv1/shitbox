// Jäneda's old stable as a tavern: the long low fieldstone house with red brick arches and a tall roof, the black horse on the gable, a terrace; inside the big hall with the giant steak, the craft loft and the one horse left in his stall. Frame: the middle of the house, +z towards the road.
{
  const SILDID = ['MUST TAEVALUUK', 'KÕRTS', 'KÄSITÖÖ LAKAS', 'TÄKKU ÄRA SÖÖDA'];
  const TAHVEL = ['PRAAD 14 €', 'suur praad 14 €', 'väike pole'], MENYY = ['SÖÖGILEHT', 'seakints ja kapsas', 'kali ja õlu', 'kama magusaks'];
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
  const KIVI = 0xa8a296, MORT = 0xb8b0a0, TEL = 0xa4503a, KATUS = 0x6a4a40, KATUS2 = 0x5c3e36, MUST = 0x16141a;
  const hulk = [[36.4, 11.1], [23, 11], [22.9, 7.9], [-22.7, 7.9], [-22.8, 10.9], [-36.9, 11.1], [-37, -11], [-23, -11], [-23, -7.1], [22.7, -7.3], [22.5, -10.2], [36.5, -10.2]];
  // a wall of boulders: hexagons in rows on the mortar
  const kivid = (K, P, W, y0, y1) => { const C = [0x8d877c, 0x9a958c, 0xa89478, 0x87817a, 0xb08f7e]; for (let y = y0, r = 0; y < y1 - .3; y += .62, r++) for (let t = (r % 2) * .35; t < W.L - .3;) { const w = min(W.L - t, .55 + K.rnd() * .45), h = min(.58, y1 - y), c = C[floor(K.rnd() * C.length)], a = t + .04, b = t + w - .04, m = y + h / 2; P.f(c, W.at(a, m, .02), W.at(a + w * .2, y + .03, .02), W.at(b - w * .2, y + .03, .02), W.at(b, m, .02), W.at(b - w * .2, y + h - .03, .02), W.at(a + w * .2, y + h - .03, .02)); t += w; } };
  const viil = (P, x0, z0, x1, z1, y, h, along) => { const e = .45; if (along) { const m = (z0 + z1) / 2; P.f(KATUS, [x0 - e, y, z1 + e], [x1 + e, y, z1 + e], [x1 + e, y + h, m], [x0 - e, y + h, m]); P.f(KATUS2, [x1 + e, y, z0 - e], [x0 - e, y, z0 - e], [x0 - e, y + h, m], [x1 + e, y + h, m]); for (const [x, a, b] of [[x0, z0, z1], [x1, z1, z0]]) P.f(MORT, [x, y, a], [x, y, b], [x, y + h - .2, m]); } else { const m = (x0 + x1) / 2; P.f(KATUS, [x1 + e, y, z1 + e], [x1 + e, y, z0 - e], [m, y + h, z0 - e], [m, y + h, z1 + e]); P.f(KATUS2, [x0 - e, y, z0 - e], [x0 - e, y, z1 + e], [m, y + h, z1 + e], [m, y + h, z0 - e]); for (const [z, a, b] of [[z1, x0, x1], [z0, x1, x0]]) P.f(MORT, [a, y, z], [b, y, z], [m, y + h - .2, z]); } };
  // a black horse seen from the side, drawn flat: x = along the wall
  const hobu = (P, at, s) => { const q = (c, ...p) => P.f(c, ...p.map(([u, v]) => at(u * s, v * s))); q(MUST, [-.9, 0], [.6, -.1], [.75, .55], [-.85, .6]); q(MUST, [.35, .4], [.8, .45], [1.15, 1.25], [.8, 1.35]); q(MUST, [.8, 1.05], [1.6, .85], [1.65, 1.1], [.95, 1.45]); q(MUST, [.85, 1.4], [1, 1.35], [.92, 1.7]); for (const [u, d] of [[-.85, -.2], [-.5, .1], [.3, .25], [.55, -.05]]) q(MUST, [u, 0], [u + .17, 0], [u + .17 + d, -.9], [u + .02 + d, -.9]); q(MUST, [-.85, .55], [-1.45, -.2], [-1.2, -.25], [-.75, .25]); };
  const ARK = { y1: 3.7, c: MORT, sokkel: [.5, 0x7a766c], samm: 3.4, aknad: [[1.1, 1.4, 1.2, true]], raam: TEL, vahele: p => p[2] > 7 && p[2] < 8.6 && (abs(p[0]) < 2.6 || abs(p[0] + 14) < 2.4 || abs(p[0] - 14) < 2.4) };
  const katused = P => { viil(P, -36.9, -11, -22.8, 11, 3.7, 5.2, false); viil(P, 22.7, -10.2, 36.4, 11, 3.7, 5, false); viil(P, -23, -7.2, 22.8, 7.9, 3.7, 4.8, true); };
  Koht({
    id: 'jaaneda_musta_taevaluuk', nimi: 'Jäneda Musta Taevaluugi kõrts', x: 54230, z: 19406, a: .467, r: 44, kaugus: 350, etak: [556353], takso: [54237.4, 19420.7, -2.68],
    valis(K) {
      const P = Pliiats(K), maa = maapind(K);
      seinad(K, P, hulk, { ...ARK, ots: W => kivid(K, P, W, .5, 3.55) });
      // a brick band under the eaves and the gables
      { const r = [...hulk].reverse(); r.forEach((p, i) => { const W = lai(P, p, r[(i + 1) % r.length]); W.r(TEL, -.1, W.L + .1, 3.5, 3.75, .12); }); }
      katused(P);
      // loft windows in the gables, dormer hatches on the long roof
      for (const [x, z, s] of [[-29.8, 11.06, 1], [29.5, 11.06, 1], [-30, -11.06, -1], [29.5, -10.26, -1]]) { const W = lai(P, [x - 1.5 * s, z], [x + 1.5 * s, z]); aken(P, W, 1.5, 4.5, 1, .9, true, TEL); }
      for (const x of [-12, 0, 12]) { kast(K, x, 4.6, 6.4, 1.6, 1.5, 1.6, MORT); aken(P, lai(P, [x - .8, 7.21], [x + .8, 7.21]), .8, 4.8, .9, .8, true, TEL); kast(K, x, 6.1, 6.4, 1.9, .2, 1.9, KATUS2); }
      for (const x of [-30, -8, 15, 30]) { kast(K, x, 6, 0, .9, 3.8, .8, TEL); kast(K, x, 9.8, 0, 1.1, .2, 1, TU); }
      // the black horse on both gables of the front
      for (const [x, z] of [[-29.8, 11.12], [29.6, 11.12]]) hobu(P, (u, v) => [x + u * 1.25, 6.3 + v * 1.1, z + .02], 1);
      // the big door and two arched barn gates
      const py = maa(0, 9.5) + .1; uks(K, P, 0, 7.95, 0, { y: py, w: 2.4, h: 2.3, kaar: true, raam: TEL, to: 'saal', label: 'Astu kõrtsi', lai: 4 });
      for (const x of [-14, 14]) { const y = maa(x, 9), W = lai(P, [x - 1.9, 7.95], [x + 1.9, 7.95]); W.r(TEL, .2, 3.6, y - .3, y + 2.3, .1); W.r(TU, .4, 3.4, y - .3, y + 2.2, .12); for (const t of [1, 1.9, 2.8]) W.r(0x2a1a10, t - .03, t + .03, y, y + 2.2, .13); for (let i = 0; i < 8; i++) { const a = i / 8 * PI, b = (i + 1) / 8 * PI, p = (r, q) => W.at(1.9 + cos(q) * r, y + 2.2 + sin(q) * r * .7, .11 + (r < 1.6 ? .02 : 0)); P.f(TEL, p(0, 0), p(1.7, a), p(1.7, b)); P.f(TU, p(0, 0), p(1.5, a), p(1.5, b)); } }
      P.lopp();
      silt(K, 0, 0, py + 3.95, 8.3, 4.2, 0); silt(K, 1, 3.4, py + 2.2, 8.1, 1.6, 0); silt(K, 2, -30, 2.9, 11.2, 3, 0);
      // the terrace: long tables, barrels, a hitching rail, a cart wheel
      for (const x of [-9, -5, 6, 10]) { const y = maa(x, 11.2); for (const s of [-1, 1]) pink(K, x + s * .75, 11.2, -s * H2, 1.6, PU, y); kast(K, x, y + .72, 11.2, .8, .06, 1.7, PU); kast(K, x, y, 11.2, .12, .72, 1.2, TU); K.takista(x - .4, y, 10.35, x + .4, y + .78, 12.05); sil(K, x, y + .78, 11.5, .08, .07, .2, 0xc8902a, 8); }
      for (const x of [-2.9, 3.1]) tynn(K, x, 8.6, maa(x, 8.6));
      for (const x of [17.5, 19, 20.5]) { kast(K, x, maa(x, 10), 10, .14, 1, .14, TU, true); } kast(K, 19, maa(19, 10) + .95, 10, 3.3, .1, .1, TU);
      { const y = maa(-19, 9), r = .75; for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2; const s = kast(K, -19 + cos(a) * r, y + r + sin(a) * r - .06, 8.3, .42, .12, .12, TU); } for (const a of [0, PI / 2]) { kast(K, -19, y + r - .05, 8.3, a ? .1 : r * 2, a ? .01 : .1, .08, TU); } kast(K, -19, y, 8.3, .1, r * 2, .08, TU); }
      const lehm = rida(K, ['täkk hirnus seinalt', 'pilt ei liigu. vist', 'maalitud hobune, päris haisu']);
      teg(K, 'hobu', -29, 13.5, 'Hirnu hobusele', () => { fx(K, 'swear'); mina(K, 'IIHAHAA'); toast(K, lehm()); punkt(K, 'hirn', 30, 'hirnusid seina ääres'); }, { y: maa(-29, 13.5), r: 2 });
      K.inimene({ x: 3.6, z: 10.5, y: maa(3.6, 10.5), a: -.4, nimi: 'sisseviskaja Arvo', jutt: ['tallis hobuseid enam pole. peaaegu', 'seitsesada kohta, ükski pole vaba', 'praad on suurem kui su pea', 'käsitöö on lakas, joodik all'], look: { top: 0x22262a, hair: 0x4a3a2a, age: 41 } });
    },
    kauge(K) { K.G?.W?.ground(54230, 19406); const P = Pliiats(K); seinad(K, P, [[-37, -11], [36.5, -10], [36.5, 11], [-37, 11]], { y1: 3.7, c: KIVI, tugi: false }); viil(P, -37, -10, 36.5, 10, 3.7, 5, true); P.lopp(); },
    sees: {
      saal: { h: 4.6, valgus: { taevas: 0xf8dcb0, maa: 0x5a3a28 }, tee(K) {
        tuba(K, 18, 12, { h: 4.6, sein: 0xb0a896, porand: 0x7a5430, porand2: 0x6e4a2a, lagi: 0x5a3a22, liist: 0x8a5a32, aknad: [['S', -5], ['S', 5]], kardin: 0x6a2a22, uksed: [['S', 0, null, 'Mine õue'], ['W', 3, 'ait', 'Üles lakka'], ['E', 3, 'tall', 'Tallipoolele']] });
        const P = Pliiats(K); for (const [p, q] of [[[-9, -6], [9, -6]], [[9, -6], [9, 6]], [[-9, 6], [-9, -6]]]) kivid(K, P, lai(P, p, q), 0, 1.3); P.lopp();
        for (const x of [-4.5, 4.5]) { for (const z of [-2.5, 2.5]) kast(K, x, 0, z, .45, 4.6, .45, TU, true); kast(K, x, 4.2, 0, .3, .3, 12, TU); }
        K.asi('baarilett', -1.8, -4.3, 0, { w: 4.4 }); for (let i = 0; i < 3; i++) tynn(K, 2.6 + i * .95, -5.4); silt(K, 1, -1.8, 3.2, -5.95, 2.6, 0); pilt(K, MEN, 3, 2.6, -5.96, 2, 1, 0); pilt(K, TAHV, -6.4, 2.3, -5.96, 2.2, 1.1, 0);
        for (const [x, z] of [[-6, -.4], [-1.6, .9], [2.4, .9], [6.4, -.4]]) { laud(K, x, z, 1.1, 2.4, PU); for (const s of [-1, 1]) pink(K, x + s * .95, z, -s * H2, 2.2); kyynal(K, x, .77, z); sil(K, x, .77, z + .7, .07, .06, .18, 0xc8902a, 8); }
        // the giant steak on its board
        const px = -1.6, pz = .5; kast(K, px, .77, pz, .9, .06, .7, 0x8a6238); kera(K, px, .95, pz, .3, 0x8a4a24, 1.3, .55, 1); kera(K, px + .1, 1.08, pz, .12, 0xc88048, 1.6, .4, 1); for (let i = 0; i < 6; i++) kera(K, px - .38 + i * .15, .88, pz + .28, .07, i % 2 ? 0xd8c060 : 0x6a8a3a); sil(K, px + .2, 1.05, pz, .02, .02, .45, 0xc8ced2, 5);
        kroon(K, 0, 0, 4.6, 3.6, 0x2a241c); K.valgus(-4.5, 3.6, 0, 0xffb870, 11, 12); K.valgus(4.5, 3.6, 0, 0xffb870, 11, 12); K.valgus(0, 3, -4.5, 0xffd8a0, 7, 8);
        teg(K, 'praad', -1.6, 3, 'Söö hiigelpraadi (14 €)', () => { if (!maksa(K, 14)) return; fx(K, 'gulp'); hiljem(K, 1, () => fx(K, 'gulp')); mina(K, K.pick(['kints ei lõppenud', 'püksinööp andis alla', 'ma ei tõuse enam kunagi', 'see oli kahe inimese praad. üks sina'])); punkt(K, 'praad', 120, 'võitsid hiigelprae'); });
        teg(K, 'olu', .4, -3, 'Võta kruus õlut (3 €)', () => { if (!maksa(K, 3)) return; fx(K, 'gulp'); jook(K, 12); mina(K, K.pick(['kruus nagu ämber', 'vaht käib kõrva', 'talli õlu, hea õlu'])); punkt(K, 'olu', 50, 'jõid tallis'); });
        teg(K, 'laul', 7, 3.8, 'Alusta joomalaulu', () => { fx(K, 'accordion'); hoia(K, 6.6, 3.8, -H2, 5, tants); toast(K, K.pick(['terve saal ümises vastu', 'üks mees nuttis. ilusast', 'sa ei mäleta sõnu. keegi ei mäleta'])); punkt(K, 'laul', 80, 'alustasid joomalaulu'); });
        K.inimene({ x: -1.8, z: -5.1, a: 0, pose: 'tootab', nimi: 'kõrtsmik Maie', jutt: ['praad võtab pool tundi. söömine kaks', 'väikest praadi ei ole olnud', 'tasuta on ainult sinep', 'lakas müüakse sokke. ära naera'], look: { top: 0x8a2a30, hair: 0xd8b060, age: 49, female: 1 } });
        K.inimene({ x: 7.6, z: 3, a: -2, nimi: 'lõõtsamees Vello', jutt: ['ma mängin kuni õlu jookseb', 'soovilugu maksab kruusi', 'hobused magavad, tasem'], look: { top: 0x3a4a2a, hair: 0xc0c0c0, age: 68 } }); kast(K, 7.35, .9, 3.25, .5, .4, .25, 0xa8382a);
        K.inimene({ x: 5.45, z: -.4, a: H2 * 2 - H2, pose: 'istub', nimi: 'külaline Raivo', jutt: ['alustasin praadi kolmapäeval', 'võta kõrvale, mul jääb üle'], look: { top: 0x3a5a8a, hair: 0x2a2018, age: 37 } });
      } },
      ait: { h: 3.6, valgus: { taevas: 0xfff0d8, maa: 0x7a5a38 }, tee(K) {
        tuba(K, 10, 8, { h: 3.6, sein: 0xc8a878, porand: 0x9a7a4a, porand2: 0x8e7044, lagi: 0x7a5a34, liist: TU, uksed: [['E', 1, 'saal', 'Mine alla']] });
        for (const x of [-2, 2]) { kast(K, x, 3.2, 0, .25, .25, 8, TU); }
        const V = [0xb03a3a, 0x3a5a8a, 0xd8d0c0, 0x4a6a3a, 0xc08a2a, 0x8a3a6a];
        for (const x of [-3, 0, 3]) { laud(K, x, -2.6, 2, .9, PU, 0xf0e8d0); } for (let i = 0; i < 6; i++) { kast(K, -3.7 + i * .28, .77, -2.6, .18, .08, .5, V[i]); sil(K, -.7 + i * .28, .77, -2.6, .09, .06, .12 + i % 3 * .05, 0xa86a38, 8); kast(K, 2.3 + i * .28, .77, -2.6, .06, .03, .6, 0xc8a060); kera(K, 2.3 + i * .28, .82, -2.3, .07, 0xc8a060, 1, .5, 1.4); }
        for (let i = 0; i < 10; i++) { const z = -2 + i * .4; kast(K, -4.9, 1.3, z, .06, .9, .3, V[i % 6]); } kast(K, -4.9, 2.25, -.2, .1, .08, 4.2, TU);
        for (const [x, z] of [[4.2, 2.6], [3.3, 3.2], [-4, 3]]) { kast(K, x, 0, z, 1, .55, .7, 0xd8b850, true); }
        silt(K, 2, 0, 2.6, -3.95, 2.4, 0); K.valgus(0, 3, 0, 0xffe0a8, 10, 11);
        nali(K, 'sokk', -3, -1.6, 'Proovi kindaid', ['vasak sobis. paremaid polnud', 'käsi sügeleb villast', 'nüüd oled mulk. vale maakond'], 'kindad', 30, 'proovisid kindaid');
        nali(K, 'savi', 0, -1.6, 'Uuri savipotti', ['pott naeratas. viltu', 'see on kruus v tuhatoos', 'jäi terveks, ime küll'], 'pott', 30, 'ei lõhkunud potti');
        nali(K, 'lusikas', 3, -1.6, 'Katsu puulusikat', ['pind sõrmes', 'lusikas nagu aeru', 'sellega saab praadi loopida'], 'lusikas', 30, 'katsusid puulusikat');
        nali(K, 'hein', 4.1, 1.6, 'Hüppa heintesse', ['AI. all oli reha', 'pehme. kahtlaselt pehme', 'heinad sokkides kuni jõuludeni'], 'hein', 40, 'hüppasid lakas heintesse', 'boing');
        K.inimene({ x: 1.4, z: -3.4, a: 0, nimi: 'käsitöömeister Tiina', jutt: ['kõik käsitsi. vigane ka', 'kindad 12, vasak eraldi ei müü', 'kirves ei ole müügiks. kirves on minu'], look: { top: 0x3a6a5a, hair: 0x8a4a2a, age: 55, female: 1 } });
      } },
      tall: { h: 3.6, valgus: { taevas: 0xf0d8b0, maa: 0x4a3a28 }, tee(K) {
        tuba(K, 11, 9, { h: 3.6, sein: 0xa8a08e, porand: 0x6a5a40, porand2: 0x5e5038, lagi: 0x5a4028, liist: TU, aknad: [['S', -3], ['S', 3]], kardin: 0x8a867a, uksed: [['W', 3, 'saal', 'Tagasi saali']] });
        for (const x of [-1.6, 1.9]) { kast(K, x, 0, -3, .14, 1.4, 2.9, TU, true); sil(K, x, 0, -1.5, .1, .1, 2.2, TU, 8); kera(K, x, 2.3, -1.5, .14, KU); }
        for (const x of [-3.6, .15, 3.7]) kast(K, x, .02, -3.4, 2.6, .1, 2, 0xd8b850);
        // the black stallion, his head over the rail
        const hx = .15, hz = -3; kast(K, hx, .85, hz - .3, .65, .7, 1.4, MUST); for (const [a, b] of [[-.22, -.9], [.22, -.9], [-.22, .3], [.22, .3]]) kast(K, hx + a, 0, hz + b - .0, .14, .87, .16, MUST); const k = sil(K, hx, 1.3, hz + .5, .17, .26, .85, MUST); k.rotation.x = .6; kast(K, hx, 1.9, hz + .95, .3, .32, .6, MUST); for (const s of [-.1, .1]) { sil(K, hx + s, 2.2, hz + .75, 0, .06, .2, MUST, 5); kera(K, hx + s * 1.55, 2.12, hz + 1.05, .035, 0xf4f0e0); } kast(K, hx, 1.5, hz + .25, .07, .7, .7, 0x2a2630); kast(K, hx, .7, hz - 1.05, .12, .8, .1, MUST); K.takista(hx - .45, 0, hz - 1.1, hx + .45, 2, hz + 1.2);
        kast(K, .15, .9, -1.45, 3.4, .1, .1, TU); K.takista(-1.6, 0, -1.55, 1.9, 1, -1.35);
        silt(K, 3, 3.7, 2.5, -4.46, 2.4, 0); tynn(K, -4.7, -3.6); tynn(K, 4.8, -.8); kast(K, -3.6, 1.6, -4.4, .5, .5, .1, TU);
        K.valgus(0, 3, -.5, 0xffc880, 9, 11); K.valgus(-3, 2.6, 2, 0xffe0b0, 5, 8);
        teg(K, 'patsuta', .15, -.7, 'Patsuta täkku', () => { fx(K, 'slap'); toast(K, K.pick(['täkk norskas näkku', 'ta lubas. korra', 'saba lõi sind tagant', 'ta vaatas su taskuid'])); punkt(K, 'takk', 60, 'sõbrunesid täkuga'); });
        teg(K, 'porgand', 1.3, -.7, 'Anna porgandit', () => { fx(K, 'pick'); toast(K, K.pick(['krõmps. sõrmed alles', 'ta tahab praadi hoopis', 'porgand kadus koos varrukaga'])); punkt(K, 'porgand', 40, 'söötsid hobust'); });
        nali(K, 'hari', 3.7, -.9, 'Harja õlgi', ['rehitsesid. leidsid euro jälje', 'õled said sirgeks, selg mitte', 'all magas kass. magab edasi'], 'olg', 30, 'koristasid talli');
        K.inimene({ x: -3.2, z: -.4, a: .9, nimi: 'tallipoiss Mihkel', jutt: ['ta nimi on Müristus. ära ütle kõvasti', 'taha ära mine. päriselt', 'ta sööb paremini kui mina'], look: { top: 0x6a5238, hair: 0xb06a30, age: 23 } });
        pink(K, -4.6, 1.2, H2, 1.8);
      } }
    }, tapp: []
  });
}
