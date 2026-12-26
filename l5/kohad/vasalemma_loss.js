// Vasalemma mõisa loss: the grey limestone Tudor castle with stepped gables, an eight-sided crenellated tower and red chimneys, a school today: the hall and an empty classroom. Frame: the middle of the plan, +z the garden (S), the entrance in the east (+x).
{
  const SILDID = ['VASALEMMA MÕIS', 'KOOL. VAIKSELT', 'AULA', 'JALAD PUHTAKS'], MORT = '#a9a498', TOONID = ['#d4d0c4', '#c8c4b8', '#dcd8cc', '#bfbbae', '#cfc9ba'];
  const LISA = (g, F) => { F('#23443a', 256, 384, 256, 128); g.fillStyle = '#e8ece4'; g.font = 'bold 30px cursive'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('2 + 2 = õlu?', 384, 418); g.fillText('ÄRA NÄRI PINKI', 384, 464); };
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
  const HALL = 0x8f979c, PLEKK = 0x9aa3a8, TELLIS = 0x9c4a3a, VALGE = 0xeeece4, SILL = 0xb4afa2, H = 10.6, TX = 8.7, TZ = -8.6, TR = 3.9;
  const RING = [[-9.8, -9.4], [9.3, -9.4], [9.4, -4.3], [15.2, -4.2], [15.1, 10.1], [-13.9, 9.9], [-14.1, -3.8], [-9.8, -3.7]];
  function maja(K) {
    const P = Pliiats(K), maa = maaK(K), KV = kivi(K);
    const korrused = (W, l, teravad) => { for (const t of l) { aken(W, t, .45, 1.1, .9, VALGE); for (const [y, h] of [[2.7, 2.3], [6.6, 2.2]]) { const k = teravad && y > 5 ? 2 : 0; W.r(SILL, t - .95, t + .95, y + h + .35, y + h + .55, .09); for (const s of [-.9, .9]) W.r(SILL, t + s - .09, t + s + .09, y + h - .5, y + h + .35, .09); aken(W, t, y, 1.2, k ? h + .7 : h, VALGE, k); } } };
    const vooster = (W, L) => { W.r(HALL, -.1, L + .1, 1.8, 2.05, .14); W.r(SILL, -.05, L + .05, 5.9, 6.15, .12); W.r(HALL, -.25, L + .25, H - .3, H, .3); };
    seinad(K, P, RING, (i, W) => {
      const L = W.L; W.r(KV, 0, L, -3, H); vooster(W, L); if (L < 4) return H;
      const [mx, mz] = W.mid, ida = abs(mx - 15.15) < .3; korrused(W, jaod(L, 3.1, .5).filter(t => !(ida && abs(W.at(t, 0)[2] - 2) < 2.4) && !(mz > 9.5 && abs(W.at(t, 0)[0]) < 2.2)), 0);
      return H;
    });
    // stepped gables with their pointed windows: [x, z, width, which way it looks]
    for (const [x, z, w, a] of [[-10.5, 10.05, 6.8, 0], [10.6, 10.15, 8.8, 0], [-6.3, -9.55, 6.6, PI], [15.25, 3, 7.4, H2]]) {
      const s = sin(a), q = cos(a), at = (u, v) => [x + u * q + v * s, z - u * s + v * q];
      K.kastR(...at(0, -.2), a, w / 2, .28, 2.05, H, KV, false);
      for (const [k, y] of [[1, H], [.74, H + 1.5], [.48, H + 3], [.22, H + 4.5]]) { K.kastR(...at(0, -.2), a, w * k / 2, .3, y, y + 1.5, KV, false); K.kastR(...at(0, -.2), a, w * k / 2 + .12, .38, y + 1.5, y + 1.68, K.mat(HALL), false); }
      const W = lai(P, at(-w / 2, .08), at(w / 2, .08)); W.r(SILL, 0, w, 5.9, 6.15, .14); W.r(HALL, 0, w, 1.8, 2.05, .16);
      for (const t of [w / 2 - 1.7, w / 2 + 1.7]) { aken(W, t, .45, 1.1, .9, VALGE, 0, VALGE, .04); aken(W, t, 2.7, 1.2, 2.3, VALGE, 0, VALGE, .04); aken(W, t, 6.6, 1.3, 3.2, VALGE, 2, VALGE, .04); }
      W.kaar(SILL, w / 2, 1.6, H + .8, H + 2.2, 2, .06); aken(W, w / 2, H + 1, 1.1, 2, VALGE, 2, VALGE, .08);
      for (const u of [-w / 2, w / 2]) { const [X, Z] = at(u, -.1); sil(K, X, H - 1.4, Z, .42, .22, 1.6, KV, 8); sil(K, X, H + .2, Z, .42, .42, 1.5, KV, 8); sil(K, X, H + 1.7, Z, 0, .5, 1.3, HALL, 8); }
    }
    katus(P, -14.1, -3.8, 15.15, 10, H, 4.4, PLEKK); katus(P, -9.8, -9.4, 9.3, -1, H, 3.3, PLEKK, KV);
    for (const [x, z] of [[-6, 1.5], [-2, 1.5], [2.6, 1.5], [6.4, 1.5]]) { kast(K, x, 12.5, z, .9, 3.6, .65, TELLIS); for (const s of [-.32, 0, .32]) kast(K, x + s, 16.1, z, .22, .35, .7, TELLIS); }
    for (const x of [-4, 4]) { P.f(HALL, [x - .9, H + 1.6, 6.7], [x + .9, H + 1.6, 6.7], [x, H + 2.9, 6.7]); P.f(KLAAS, [x - .5, H + 1.75, 6.72], [x + .5, H + 1.75, 6.72], [x, H + 2.45, 6.72]); }
    // the tower
    { const k = i => { const a = (i + .5) / 8 * PI * 2; return [TX + sin(a) * TR, TZ + cos(a) * TR]; }, ylal = 18.6;
      for (let i = 0; i < 8; i++) { const W = lai(P, k(i), k(i + 1)), L = W.L, t = L / 2; W.r(KV, 0, L, -3, ylal); W.r(HALL, -.1, L + .1, 1.8, 2.05, .14); W.r(SILL, -.1, L + .1, 6, 6.25, .14); W.r(SILL, -.1, L + .1, 10.7, 11, .18); W.r(HALL, -.2, L + .2, 15.9, 16.35, .3);
        aken(W, t, .45, .9, .9, VALGE); aken(W, t, 2.7, 1.1, 2.2, VALGE); aken(W, t, 7, 1.1, 1.9, VALGE); aken(W, t, 11.8, 1.1, 2.9, VALGE, 2); for (const s of [-.45, .45]) aken(W, t + s, 14.4, .45, 1, VALGE);
        for (const u of [L * .14, L * .62]) { W.r(KV, u, u + L * .24, ylal, ylal + 1, .22); W.r(HALL, u - .05, u + L * .24 + .05, ylal + 1, ylal + 1.14, .3); } W.r(KV, -.1, L + .1, ylal - .5, ylal + .1, .22);
        P.f(PLEKK, [TX, ylal + .9, TZ], W.at(0, ylal, 0), W.at(L, ylal, 0)); }
      K.ring(TX, TZ, TR - .15, -3, ylal); sil(K, TX, ylal + .8, TZ, .05, .08, 2.6, MUST, 6); }
    // the entrance in the east: a balcony on pointed arches
    { const y = maa(17, 2); for (const z of [-.3, 4.3]) { kast(K, 17.9, -2, z, .6, 5.6, .6, KV, true); kast(K, 17.9, 3.6, z, .8, .3, .8, SILL); }
      const W = lai(P, [18.2, 4.3], [18.2, -.3]); W.kaar(SILL, 2.3, 4.6, 2.4, 2.4, 2, -.25); W.kaar(TU, 2.3, 4, 2.4, 2.4, 2, -.24);
      W.r(SILL, -.3, 4.9, 4.3, 4.7, .1); kast(K, 16.7, 4.3, 2, 3, .4, 5.2, SILL); for (let t = .1; t < 4.7; t += .42) W.r(TELLIS, t, t + .2, 4.7, 5.5, 0); W.r(TELLIS, -.2, 4.8, 5.5, 5.75, .05);
      const D = lai(P, [15.2, 3.6], [15.2, .4]), t = 1.6; D.kaar(VALGE, t, 2.3, y - .2, y + 2.3, 2, .05); D.kaar(TU, t, 1.9, y, y + 2.3, 2, .07); D.r(MUST, t - .03, t + .03, y, y + 3, .1); for (const s of [-.45, .45]) D.r(PU, t + s - .3, t + s + .3, y + .3, y + 2, .09);
      silt(K, 0, 15.3, y + 3.95, 2, 2.6, H2); K.uks(15.3, 2, H2, { to: 'aula', label: 'Astu kooli', y }); }
    // the garden terrace with its balustrade and stair
    { const y = 2.05, g = maa(0, 16.5); for (const s of [-1, 1]) { K.box(s * 1.7, -3, 10, s * 5.6, y, 12.8, KV, false); K.takista(s * 1.7, -3, 10, s * 5.6, y - .1, 12.8); K.box(s * 1.7, y, 12.45, s * 5.6, y + .15, 12.8, M(K, SILL), false); for (let x = 2; x < 5.5; x += .38) kast(K, s * x, y + .15, 12.62, .13, .65, .13, VALGE); kast(K, s * 3.65, y + .8, 12.62, 3.9, .14, .26, SILL); for (const x of [1.75, 5.5]) { kast(K, s * x, y, 12.62, .35, 1.05, .35, SILL); kera(K, s * x, y + 1.27, 12.62, .24, SILL); }
        K.takista(s * 1.7, y, 12.45, s * 5.6, y + 1.05, 12.8); K.takista(s * 5.45, y, 10, s * 5.75, y + 1.05, 12.8); kast(K, s * 5.55, y, 11.4, .12, .9, 2.8, SILL); K.takista(s * 1.65, -1, 12.8, s * 2.05, y + .4, 16.2); kast(K, s * 1.85, -1, 14.5, .35, 1 + (y + g) / 2 + .3, 3.4, SILL); const W = lai(P, [s > 0 ? 2.4 : -4.8, 12.82], [s > 0 ? 4.8 : -2.4, 12.82]); W.kaar(SILL, 1.2, 2, g - .2, g + .8, 1, .03); W.kaar(0x6a6e62, 1.2, 1.6, g, g + .8, 1, .05); }
      K.pind(-5.5, 10, 5.5, 12.5, y); K.pind(-1.65, 12.5, 1.65, 12.8, y); astmed(K, -1.65, 1.65, 12.8, 16.2, g, y, 0xc4beb0);
      const W = lai(P, [-2, 10.05], [2, 10.05]), t = 2; W.kaar(VALGE, t, 2, y, y + 2.3, 1, .04); W.kaar(TU, t, 1.6, y, y + 2.3, 1, .06); W.r(MUST, t - .03, t + .03, y, y + 2.9, .09); for (const s of [-.4, .4]) W.r(KLAAS, t + s - .25, t + s + .25, y + 1.1, y + 2.2, .08); aken(W, t, 6.6, 1.3, 2.9, VALGE, 2);
      K.uks(0, 10.1, 0, { to: 'klass', label: 'Astu klassi', y }); }
    // flag pole and flower bed
    { const g = maa(21, -4); sil(K, 21, g, -4, .05, .09, 9, VALGE, 6); kast(K, 21.75, g + 8, -4, 1.4, .27, .03, 0x3a6ac0); kast(K, 21.75, g + 7.73, -4, 1.4, .27, .03, MUST); kast(K, 21.75, g + 7.46, -4, 1.4, .27, .03, VALGE); K.ring(21, -4, .1, g, g + 3); const h = maa(0, 21); kast(K, 0, h - .1, 21, 5, .25, 1.6, 0x4a3a2a); for (let i = 0; i < 16; i++) kera(K, -2.2 + i * .3, h + .28, 21 + sin(i * 2.3) * .5, .13, [0xc83a4a, 0xe8b040, 0xf0f0f0, 0x8a4ab0][i % 4]); K.iste(3.4, 21, PI, { h: .45, y: h }); pink(K, 4.4, 21, PI, 1.8, PU, h); }
    P.lopp();
  }
  Koht({ id: 'vasalemma_loss', nimi: 'Vasalemma mõisa loss', x: -27625, z: 22196, a: -.03, r: 40, kaugus: 450, etak: [495966], takso: [-27607.4, 22179.1, -0.81],
    valis(K) { maja(K); },
    sees: {
      aula: { h: 4.8, tee(K) {
        tuba(K, 12, 10, { h: 4.8, sein: 0xe4d8c0, alus: 0x6a4a2c, liist: 0x7a5434, uksed: [['S', 2.5, null, 'Mine õue'], ['W', 2.5, 'klass', 'Mine klassi']], aknad: [['E', -2], ['E', 1], ['E', 3.6], ['S', -2.5]], kardin: 0x2f3f6a, aknakuju: 2 });
        const P = Pliiats(K); for (let x = -4.5; x <= 4.5; x += 1.8) P.f(0x6a4a2c, [x - .12, 4.78, -5], [x + .12, 4.78, -5], [x + .12, 4.78, 5], [x - .12, 4.78, 5]); for (let z = -3; z <= 3; z += 2) P.f(0x7a5838, [-6, 4.775, z - .12], [6, 4.775, z - .12], [6, 4.775, z + .12], [-6, 4.775, z + .12]); P.lopp();
        // the stage
        kast(K, 0, 0, -3.9, 7, .4, 2.2, 0x6a4a2a); K.pind(-3.5, -5, 3.5, -2.8, .4); for (const s of [-1, 1]) { kast(K, s * 3.75, 0, -4.7, .5, 3.9, .4, 0x7a2830); kast(K, s * 3.45, 0, -4.8, .3, 3.9, .25, 0x8a3240); } kast(K, 0, 3.6, -4.75, 7.9, .5, .35, 0x7a2830); silt(K, 2, 0, 3.0, -4.93, 1.6, 0);
        klaver(K, -4.8, -3.4); nali(K, 'klaver', -4.8, -1.9, 'Mängi klaverit', ['kirbuvalss', 'kirbuvalss, teine katse', 'direktor koputas seina'], 'klaver', 40, 'mängisid aulas klaverit', 'klirin');
        teg(K, 'kone', 0, -3.6, 'Pea kõne', () => { const l = ['armsad... toolid', 'ma lõpetasin ka. peaaegu', 'aitäh, aitäh, istuge']; mina(K, l[(K.o.kone = (K.o.kone || 0) + 1) % 3]); hiljem(K, 2.7, () => toast(K, 'toolid ei plaksuta')); punkt(K, 'kone', 60, 'pidasid aulas kõne'); }, { y: .4 });
        for (const z of [-.6, .7, 2]) for (const x of [-2.4, -1.5, 1.5, 2.4]) tool(K, x, z, PI, 0x8a6238);
        // the round iron stove
        sil(K, 5.2, 0, -3.8, .45, .5, .25, MUST, 12); sil(K, 5.2, .25, -3.8, .4, .4, 2.6, 0x2a2a2e, 12); for (const y of [.8, 1.9, 2.85]) sil(K, 5.2, y, -3.8, .46, .46, .1, 0x45454a, 12); sil(K, 5.2, 2.95, -3.8, .1, .1, 1.85, MUST, 8); K.ring(5.2, -3.8, .5, 0, 3);
        nali(K, 'ahi', 4.3, -3.2, 'Katsu ahju', ['külm. 1893 köeti', 'malm. ei liigu', 'sees on kellegi spikker'], 'ahi', 30, 'katsusid malmahju');
        pilt(K, PORTREE(2), -5.93, 2.6, -2, 1.2, 1.2, H2); pilt(K, PORTREE(3), -5.93, 2.6, -.2, 1.2, 1.2, H2);
        K.inimene({ x: -4.4, z: .4, a: H2, nimi: 'koristaja Laine', jutt: ['lapsed on vaheajal, põrand on minu', 'välisjalanõud, noormees', 'tornis elab öökull, mitte direktor', 'loss on ilus, koristada on kole'], look: { top: 0x3a6a8a, hair: 0x9a8a7a, age: 59, female: 1 } });
        K.valgus(0, 4, -1, 0xfff0d8, 10, 15);
      } },
      klass: { h: 3.8, tee(K) {
        tuba(K, 9, 8.4, { h: 3.8, sein: 0xd8e0cc, alus: 0x8a6a44, uksed: [['E', 2.4, 'aula', 'Mine aulasse'], ['S', 2.5, null, 'Mine õue']], aknad: [['W', -2], ['W', 1], ['S', -2]], kardin: null, aknakuju: 1 });
        kast(K, 0, .9, -4.15, 3.6, 1.55, .08, 0x6a4a2a); kast(K, 0, .96, -4.1, 3.45, 1.43, .02, 0x23443a); const kriit = K.lahti(pilt(K, [256, 384, 256, 128], 0, 1.7, -4.08, 2.6, 1.3, 0)); kriit.visible = !!K.o.kriit;
        teg(K, 'kriit', 0, -3.3, 'Kirjuta tahvlile', () => { fx(K, 'pick'); kriit.visible = !kriit.visible; K.o.kriit = +kriit.visible; mina(K, kriit.visible ? 'ilus käekiri' : 'pühkisin ära. tõendeid pole'); punkt(K, 'kriit', 40, 'kirjutasid tahvlile'); });
        K.asi('kirjutuslaud', -2.6, -2.9, 0); teg(K, 'sahtel', -2.6, -1.9, 'Piilu sahtlit', () => { fx(K, 'pick'); toast(K, ['konfiskeeritud närimiskumm', 'punane pastakas, tühi', 'õpetaja salakomm'][(K.o.saht = (K.o.saht || 0) + 1) % 3]); punkt(K, 'sahtel', 30, 'piilusid sahtlit'); });
        for (const z of [-1.2, .3, 1.8]) for (const x of [-1.8, .4, 2.6]) { kast(K, x, .7, z - .35, 1.1, .05, .55, 0xc8a066); for (const s of [-.45, .45]) kast(K, x + s, 0, z - .35, .06, .7, .45, 0x55606a); K.takista(x - .55, 0, z - .63, x + .55, .75, z - .07); tool(K, x, z + .25, PI, 0xb08850); }
        sil(K, 3.6, 0, -3.3, .2, .24, .85, TU, 8); const gl = K.lahti(new T.Group()); gl.position.set(3.6, 1.15, -3.3); K.g.add(gl); K.mesh(K.sph(.28, 12, 8), K.mat(0x3a7ac0), 0, 0, 0, gl); for (const [a, b, c] of [[.22, .1, .12], [-.15, .12, .2], [.02, -.1, -.25], [-.24, -.04, -.08]]) K.mesh(K.sph(.11, 6, 4), K.mat(0x6a9a4a), a, b, c, gl);
        let keer = 0; K.tick(dt => { if (keer > .05) { gl.rotation.y += keer * dt; keer *= 1 - dt * .9; } }); K.ring(3.6, -3.3, .3, 0, 1.5);
        teg(K, 'gloobus', 3, -2.5, 'Keeruta gloobust', () => { keer = 7; fx(K, 'pick'); hiljem(K, 2.2, () => mina(K, ['sinna läheme. kus see on', 'peatus Lätis. piisav', 'keset merd. tuttav'][floor(K.rnd() * 3)])); punkt(K, 'gloobus', 30, 'keerutasid gloobust'); });
        silt(K, 1, 4.45, 2.6, -1, 1.8, -H2);
        K.valgus(0, 3.2, 0, 0xf8f4e8, 9, 13);
      } }
    }, tapp: []
  });
}
