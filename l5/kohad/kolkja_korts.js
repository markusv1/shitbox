// Kolkja onion and fish tavern (the Sibula kõrts) of an Old Believer village on lake Peipsi: low white board house, red roof, brown panelled door with blue signs, onion braids and onion beds; inside the dining room with the samovar and the white stove, and the kitchen. Frame: the middle of the main wing, +z the door side.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, VALGE = 0xf2efe6, PUU = 0x6e3f22, HELE = 0xc48a42, KULD = 0xd0a94a, HOBE = 0xc4ccd4, SIB = 0xb8702e, LILLA = 0x8a3a5a;
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m != 'number' ? m : m == VALGE ? K.mat(m, { emissive: 0x2a2925 }) : K.mat(m);
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, v) => { const u = v || [[0, 0], [1, 0], [1, 1], [0, 1]]; kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    const P = {
      kolm, nel,
      kast(m, x0, y0, z0, x1, y1, z1) { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      toru(m, x, y, z, r0, r1, h, n = 8, a0 = 0) { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } },
      sein(m, x0, z0, x1, z1, y0, y1, u) { nel(m, [x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0], u); },
      plokk(m, x0, z0, x1, z1, y0, y1) { P.sein(m, x0, z1, x1, z1, y0, y1); P.sein(m, x1, z0, x0, z0, y0, y1); P.sein(m, x1, z1, x1, z0, y0, y1); P.sein(m, x0, z0, x0, z1, y0, y1); },
      plaat(m, x, y, z, a, w, h, u, d = .05) { const c = Math.cos(a), s = Math.sin(a), p = (i, j) => [x + i * c + d * s, y + j, z - i * s + d * c]; nel(m, p(-w / 2, 0), p(w / 2, 0), p(w / 2, h), p(-w / 2, h), u); },
      kaar(m, x, y, z, a, w, h, d = .05) { const c = Math.cos(a), s = Math.sin(a), l = [[-w / 2, 0], [w / 2, 0]]; for (let i = 0; i <= 8; i++) { const q = i / 8 * PI; l.push([Math.cos(q) * w / 2, h - w / 2 + Math.sin(q) * w / 2]); } const p = ([i, j]) => [x + i * c + d * s, y + j, z - i * s + d * c]; for (let i = 0; i < l.length; i++) kolm(m, p([0, h * .45]), p(l[i]), p(l[(i + 1) % l.length])); },
      kastR(m, x, y, z, a, w, h, d) { const c = Math.cos(a), s = Math.sin(a), p = (i, j, k) => [x + i * w / 2 * c + k * d / 2 * s, y + j * h, z - i * w / 2 * s + k * d / 2 * c]; for (const [q, r, t, v] of [[[-1, 0, 1], [1, 0, 1], [1, 1, 1], [-1, 1, 1]], [[1, 0, -1], [-1, 0, -1], [-1, 1, -1], [1, 1, -1]], [[1, 0, 1], [1, 0, -1], [1, 1, -1], [1, 1, 1]], [[-1, 0, -1], [-1, 0, 1], [-1, 1, 1], [-1, 1, -1]], [[-1, 1, 1], [1, 1, 1], [1, 1, -1], [-1, 1, -1]]]) nel(m, p(...q), p(...r), p(...t), p(...v)); },
      lopp(g) { for (const [m, q] of B) { const o = new T.BufferGeometry(); o.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); o.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); o.computeVertexNormals(); if (g) g.add(new T.Mesh(o, m)); else K.mesh(o, m); } B.clear(); }
    }; return P;
  };
  const cell = (x, y, w, h, e = 1) => { const a = (x + e) / 512, b = (x + w - e) / 512, c = 1 - (y + h - e) / 512, d = 1 - (y + e) / 512; return [[a, c], [b, c], [b, d], [a, d]]; };
  const C = { laud: cell(0, 0, 128, 128), aken: cell(128, 0, 96, 128), uks: cell(224, 0, 96, 192), silt: cell(320, 0, 192, 48), silt2: cell(320, 48, 192, 48), tere: cell(320, 96, 96, 160), katus: cell(0, 128, 128, 128), pits: cell(0, 256, 256, 64), porand: cell(128, 128, 96, 128), menu: cell(416, 96, 96, 160), vaip: cell(0, 320, 256, 96) };
  let MA;
  const pildid = K => {
    if (MA) return; let s = 5; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    MA = K.tex(512, 512, g => {
      const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, t = (q, x, y, z, c, w = 180) => { g.fillStyle = c; g.font = `bold ${z}px Georgia,serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, x, y, w); };
      F('#fff', 0, 0, 512, 512);
      F('#efebe0', 0, 0, 128, 128); for (let i = 0; i < 8; i++) { F('#c9c2b2', 0, i * 16 + 13, 128, 3); F('#f8f5ec', 0, i * 16, 128, 4); }
      F('#f8f4ea', 128, 0, 96, 128); F('#6e3f22', 138, 14, 76, 104); for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) { F('#3a4a58', 144 + i * 35, 20 + j * 32, 29, 28); F('#7a92a4', 144 + i * 35, 20 + j * 32, 29, 8); } F('#f4f0e6', 144, 20, 10, 92); F('#f4f0e6', 198, 20, 10, 92);
      F('#7a4424', 224, 0, 96, 192); F('#4a2814', 271, 0, 2, 192); for (const x of [232, 278]) { for (const [y, h] of [[12, 40], [62, 40], [112, 68]]) { F('#955a32', x, y, 34, h); F('#6a3a1e', x + 5, y + 5, 24, h - 10); } } F('#d8b050', 262, 100, 6, 10);
      for (const [y, q] of [[0, 'Sibula'], [48, 'Kõrts']]) { F('#9cc4e4', 320, y, 192, 48); g.strokeStyle = '#2a4a80'; g.lineWidth = 3; g.strokeRect(324, y + 4, 184, 40); t(q, 416, y + 25, 30, '#1c2f5c'); }
      F('#9cc4e4', 320, 96, 96, 160); g.strokeRect(324, 100, 88, 152); for (const [q, y, z] of [['TERE', 124, 20], ['TULEMAST', 146, 17], ['ДОБРО', 178, 17], ['ПОЖАЛОВАТЬ', 198, 14], ['12 - 18', 232, 20]]) t(q, 368, y, z, '#1c2f5c', 80);
      F('#9a4434', 0, 128, 128, 128); for (let i = 0; i < 16; i++) { F('#7a3022', i * 8, 128, 2, 128); F('#b25a46', i * 8 + 3, 128, 2, 128); } for (let j = 0; j < 4; j++) F('#6e2a1e', 0, 128 + j * 32 + 29, 128, 3);
      F('#e9e4d8', 0, 256, 256, 64); F('#5c6478', 0, 256, 256, 6); for (let i = 0; i < 16; i++) { const x = 8 + i * 16; for (const y of [272, 304]) { g.strokeStyle = '#a09a88'; g.lineWidth = 1.6; g.beginPath(); g.arc(x, y, 7, 0, 7); g.stroke(); F('#a09a88', x - 1.5, y - 1.5, 3, 3); } g.fillStyle = '#e9e4d8'; g.beginPath(); g.arc(x, 318, 8, 0, 3.15); g.fill(); F('#b04a3a', x - 2, 287, 4, 4); F('#b04a3a', x + 6, 287, 4, 4); }
      for (let i = 0; i < 4; i++) { const v = r() * 30 | 0; F(`rgb(${150 + v},${104 + v},${66 + v})`, 128 + i * 24, 128, 24, 128); F('#5a3a20', 128 + i * 24, 128 + r() * 100, 23, 2); }
      F('#f6efda', 416, 96, 96, 160); t('MENÜÜ', 464, 116, 18, '#5a2a18', 86); [['sibulasupp  5', 146], ['kalakotlet  6', 170], ['suitsukala  5', 194], ['pirukas  3', 218], ['samovar  2', 242]].forEach(([q, y]) => t(q, 464, y, 13, '#2a1a10', 86));
      F('#8a2a30', 0, 320, 256, 96); for (let j = 0; j < 6; j++) F(['#d8b050', '#2e4a6a', '#e8e0c8', '#3a6a44', '#c05a30', '#2a1a20'][j], 0, 328 + j * 14, 256, 6);
    });
    MA.emissive = new T.Color(0xffffff); MA.emissiveMap = MA.map; MA.emissiveIntensity = .08;
  };
  const sibul = (P, x, y, z, s = 1, m = SIB) => { P.toru(m, x, y, z, .03 * s, .09 * s, .05 * s, 6); P.toru(m, x, y + .05 * s, z, .09 * s, .06 * s, .07 * s, 6); P.toru(m, x, y + .12 * s, z, .06 * s, .012 * s, .05 * s, 6); P.toru(0xd8c890, x, y + .17 * s, z, .012 * s, 0, .07 * s, 4); };
  const vanik = (P, x, y, z, n = 7, dx = 0, dz = 0) => { P.kast(0xb89a58, x - .02, y - n * .12, z - .02, x + .02, y + .2, z + .02); for (let i = 0; i < n; i++) { const s = i % 2 ? .07 : -.07; sibul(P, x + s * (dz ? 0 : 1) + dx, y - i * .12, z + s * (dz ? 1 : 0) + dz, 1.1, i % 5 == 3 ? LILLA : SIB); } };
  const aken = (P, x, y, z, a, w = 1, h = 1.35) => { P.plaat(MA, x, y, z, a, w, h, C.aken, .05); P.kastR(VALGE, x + Math.sin(a) * .08, y + h, z + Math.cos(a) * .08, a, w + .2, .12, .14); P.kastR(PUU, x + Math.sin(a) * .08, y - .1, z + Math.cos(a) * .08, a, w + .15, .1, .18); };
  const PIIR = [[-11.8, -4.8], [-2, -12], [-.2, -9.2], [-2, -7.8], [1, -3.7], [10.45, -3.8], [10.4, 6.1], [-10.4, 6.1], [-10.3, -2.7]];
  const SEINAD = PIIR.map((p, i) => [PIIR[(i + 1) % PIIR.length], p]);
  const kere = (K, P) => {
    for (const [[x0, z0], [x1, z1]] of SEINAD) {
      const l = Math.hypot(x1 - x0, z1 - z0), a = Math.atan2(-(z1 - z0), x1 - x0), n = Math.max(1, Math.round(l / 2.2)), nx = Math.sin(a), nz = Math.cos(a);
      for (let i = 0; i < n; i++) { const q = (k, y) => [x0 + (x1 - x0) * k / n, y, z0 + (z1 - z0) * k / n]; P.nel(MA, q(i, .45), q(i + 1, .45), q(i + 1, 3.5), q(i, 3.5), C.laud); }
      P.sein(0x8a8278, x0 + nx * .08, z0 + nz * .08, x1 + nx * .08, z1 + nz * .08, -.4, .45); P.nel(0xa8a098, [x0 + nx * .08, .45, z0 + nz * .08], [x1 + nx * .08, .45, z1 + nz * .08], [x1, .47, z1], [x0, .47, z0]);
      P.sein(PUU, x0 + nx * .03, z0 + nz * .03, x1 + nx * .03, z1 + nz * .03, 3.3, 3.5);
      for (const [X, Z] of [[x0, z0], [x1, z1]]) P.kastR(VALGE, X, .45, Z, a, .18, 2.85, .18);
      const m = Math.floor(l / 2.6); if (l > 3) for (let i = 0; i < m; i++) { const k = (i + .5) / m, x = x0 + (x1 - x0) * k, z = z0 + (z1 - z0) * k; if (z > 6 && Math.abs(x) < 3) continue; aken(P, x, 1.25, z, a); }
    }
    const R = 7.9, E = 3.5, M = 1.2;
    for (let i = 0; i < 9; i++) { const a = -10.7 + i * 21.4 / 9, b = a + 21.4 / 9; P.nel(MA, [a, E - .15, 6.5], [b, E - .15, 6.5], [b, R, M], [a, R, M], C.katus); P.nel(MA, [b, E - .15, -4.1], [a, E - .15, -4.1], [a, R, M], [b, R, M], C.katus); }
    for (const s of [-1, 1]) { const x = s * 10.42; s > 0 ? P.kolm(MA, [x, E, 6.1], [x, E, -3.8], [x, R - .1, M], [C.laud[0], C.laud[1], C.laud[2]]) : P.kolm(MA, [x, E, -3.8], [x, E, 6.1], [x, R - .1, M], [C.laud[0], C.laud[1], C.laud[2]]); aken(P, x, 4.3, M, s * H2, .9, 1.1); for (const [z, k] of [[6.45, 1], [-4.05, -1]]) { const a = [s * 10.75, E - .2, z], b = [s * 10.75, R + .05, M], c = [s * 10.75, R + .28, M], d = [s * 10.75, E + .05, z]; s * k > 0 ? P.nel(PUU, a, b, c, d) : P.nel(PUU, b, a, d, c); } }
    P.kast(0x5a2a1e, -10.7, R - .06, M - .14, 10.7, R + .1, M + .14);
    const A = [-11.8, E, -4.8], B = [-2, E, -12], Cc = [1, E, -3.7], D = [-10.3, E, -2.7], R1 = [-6.3, 6, -7], R2 = [-4.2, 6, -3.2];
    P.kolm(MA, A, B, R1, [C.katus[0], C.katus[1], C.katus[2]]); P.nel(MA, B, Cc, R2, R1, C.katus); P.kolm(MA, Cc, D, R2, [C.katus[0], C.katus[1], C.katus[2]]); P.nel(MA, D, A, R1, R2, C.katus);
    for (const [x, z, y] of [[-3.5, .2, 8.7], [5.5, .6, 8.6], [-6.5, -6.6, 7]]) { P.kast(0x9a4a34, x - .3, 5, z - .3, x + .3, y, z + .3); P.kast(0x4a3a34, x - .38, y, z - .38, x + .38, y + .15, z + .38); }
    P.kast(PUU, -.95, 0, 6.1, .95, 2.75, 6.16); P.plaat(MA, 0, .05, 6.16, 0, 1.5, 2.55, C.uks, .03); P.kast(0x8a8278, -1.3, -.3, 6.1, 1.3, .06, 7.1);
    for (const s of [-1, 1]) { const a = [s * 1.5, 2.95, 7.2], b = [0, 3.65, 7.2], c = [0, 3.65, 6.1], d = [s * 1.5, 2.95, 6.1]; s > 0 ? P.nel(MA, a, d, c, b, C.katus) : P.nel(MA, d, a, b, c, C.katus); P.kast(PUU, s * 1.3 - .05, 0, 7, s * 1.3 + .05, 3, 7.1); }
    P.kolm(VALGE, [-1.5, 2.95, 7.15], [1.5, 2.95, 7.15], [0, 3.62, 7.15]);
    P.plaat(MA, -2.05, 2.35, 6.1, 0, 1.6, .42, C.silt, .08); P.plaat(MA, -2.05, 1.9, 6.1, 0, 1.6, .42, C.silt2, .08); P.plaat(MA, -2.05, .7, 6.1, 0, .66, 1.1, C.tere, .08);
    vanik(P, 1.25, 2.3, 6.25, 9); vanik(P, 1.6, 2.1, 6.25, 6); vanik(P, -1.2, 2.2, 6.25, 5);
  };
  const aed = (K, P) => {
    for (let j = 0; j < 4; j++) { const z = 8.4 + j * 1; P.kast(0x4a3422, 3.6, -.3, z - .25, 9.6, .14, z + .25); for (let i = 0; i < 13; i++) { const x = 3.9 + i * .45; sibul(P, x, .1, z, .9, j == 2 ? LILLA : SIB); for (const k of [-1, 0, 1]) P.toru(0x5a8a34, x + k * .05, .24, z + k * .02, .022, 0, .32 + (i + k + j) % 3 * .08, 4); } }
    K.takista(3.6, -.5, 8.1, 9.6, .3, 11.7);
    P.kast(PUU, -5.6, .42, 6.45, -3.4, .5, 6.95); P.kast(PUU, -5.6, .6, 6.2, -3.4, .95, 6.27); for (const x of [-5.4, -3.6]) P.kast(0x2a2a2e, x - .05, 0, 6.5, x + .05, .42, 6.9);
    K.takista(-5.6, 0, 6.2, -3.4, .9, 6.95);
    for (const x of [2.2, -3]) { P.toru(0x2a2a2e, x, 0, 6.7, .2, .04, .8, 6); P.toru(0x8a5a38, x, .8, 6.7, .16, .22, .22, 8); for (let i = 0; i < 7; i++) P.toru(i % 2 ? 0xf0c830 : 0xf4f0e0, x + Math.sin(i * .9) * .16, 1.05 + (i % 3) * .06, 6.7 + Math.cos(i * .9) * .14, .05, .08, .06, 6); K.ring(x, 6.7, .24, 0, 1.2); }
    P.kast(0x2e2a28, 6.2, 0, -7.4, 7.6, 1.5, -6.2); P.toru(0x1a1816, 6.9, 1.5, -6.8, .14, .14, .8, 8); K.takista(6.2, 0, -7.4, 7.6, 1.6, -6.2);
    for (let x = -10; x <= 10; x += .55) if (x < -1.5 || x > 2.5) { P.kast(0x9a8a6a, x, -.3, 12.6, x + .09, .95, 12.68); } for (const [a, b] of [[-10, -1.5], [2.5, 10.1]]) { P.kast(0x8a7a5a, a, .7, 12.54, b, .78, 12.6); K.takista(a, 0, 12.5, b, 1, 12.7); }
  };
  const tuba = (K, P, x0, z0, x1, z1, h, sein, porand) => {
    for (let i = 0, n = Math.round((x1 - x0) / 2); i < n; i++) for (let j = 0, m = Math.round((z1 - z0) / 3); j < m; j++) { const a = x0 + (x1 - x0) * i / n, b = x0 + (x1 - x0) * (i + 1) / n, c = z0 + (z1 - z0) * j / m, d = z0 + (z1 - z0) * (j + 1) / m; P.nel(MA, [a, 0, d], [b, 0, d], [b, 0, c], [a, 0, c], porand); }
    P.nel(0xf0e8d8, [x0, h, z0], [x1, h, z0], [x1, h, z1], [x0, h, z1]); for (let x = x0 + 2; x < x1 - .5; x += 3) P.kast(HELE, x - .12, h - .2, z0, x + .12, h, z1);
    for (const [a, b, c, d] of [[x0, z0, x1, z0], [x1, z1, x0, z1], [x0, z1, x0, z0], [x1, z0, x1, z1]]) { const l = Math.hypot(c - a, d - b), nx = -(d - b) / l, nz = (c - a) / l; P.sein(sein, a, b, c, d, 0, h); P.sein(0xb4773a, a + nx * .03, b + nz * .03, c + nx * .03, d + nz * .03, 0, .95); P.sein(PUU, a + nx * .04, b + nz * .04, c + nx * .04, d + nz * .04, .95, 1.03); }
    K.pind(x0, z0, x1, z1, 0); K.takista(x0 - .4, 0, z0 - .4, x1 + .4, h, z0); K.takista(x0 - .4, 0, z1, x1 + .4, h, z1 + .4); K.takista(x0 - .4, 0, z0, x0, h, z1); K.takista(x1, 0, z0, x1 + .4, h, z1);
  };
  const siseaken = (P, x, z, a) => { aken(P, x, 1.15, z, a, 1.1, 1.4); for (const s of [-1, 1]) P.plaat(0xb8a8c8, x + Math.cos(a) * s * .72, 1, z - Math.sin(a) * s * .72, a, .4, 1.8, null, .1); };
  const ukspilt = (P, x, z, a) => { P.plaat(PUU, x, 0, z, a, 1.4, 2.45, null, .05); P.plaat(MA, x, 0, z, a, 1.15, 2.3, C.uks, .07); };
  const tool = (P, x, z, a) => { const c = Math.cos(a), s = Math.sin(a), k = (i, y, j, w, h, d) => P.kastR(HELE, x + i * c + j * s, y, z - i * s + j * c, a, w, h, d); for (const i of [-.18, .18]) { k(i, 0, .16, .05, .44, .05); k(i, 0, -.17, .06, 1.05, .06); } k(0, .43, 0, .46, .06, .44); k(0, .98, -.17, .42, .14, .04); k(0, .7, -.17, .1, .3, .03); P.kastR(0x9a2a30, x, .49, z, a, .38, .02, .36); };
  const laudlina = (P, x, z, w, d) => { P.kast(PUU, x - .08, 0, z - .08, x + .08, .72, z + .08); P.kast(0x7a8298, x - w / 2, .62, z - d / 2, x + w / 2, .78, z + d / 2); P.nel(MA, [x - w / 2 - .02, .79, z + .2], [x + w / 2 + .02, .79, z + .2], [x + w / 2 + .02, .79, z - .2], [x - w / 2 - .02, .79, z - .2], C.pits); };
  const taldrik = (P, x, z, m) => { P.toru(0xfcfaf4, x, .79, z, .16, .18, .02, 8); P.toru(m, x, .8, z, .09, .04, .06, 6); };
  const samovar = (P, x, y, z, m = HOBE) => { P.toru(m, x, y, z, .17, .08, .06, 10); P.toru(m, x, y + .06, z, .06, .06, .08, 8); P.toru(m, x, y + .14, z, .1, .2, .1, 10); P.toru(m, x, y + .24, z, .2, .19, .24, 10); P.toru(m, x, y + .48, z, .19, .08, .1, 10); P.toru(KULD, x, y + .34, z, .205, .205, .04, 10); for (const s of [-1, 1]) { P.kast(PUU, x + s * .23 - .03, y + .38, z - .02, x + s * .23 + .03, y + .5, z + .02); } P.kast(m, x - .02, y + .24, z + .18, x + .02, y + .28, z + .3); P.toru(m, x, y + .58, z, .05, .05, .07, 8); P.toru(VALGE, x, y + .65, z, .05, .1, .06, 8); P.toru(VALGE, x, y + .71, z, .1, .05, .08, 8); P.toru(0xb83a30, x, y + .79, z, .04, 0, .05, 6); };
  const kala = (P, x, y, z, m = 0xc8862e) => { P.toru(m, x, y - .36, z, .015, .065, .2, 6); P.toru(m, x, y - .16, z, .065, .03, .1, 6); P.toru(m, x, y - .06, z, .03, .08, .09, 4); P.kast(0x9a8a6a, x - .005, y, z - .005, x + .005, y + .14, z + .005); };
  const heli = (K, n) => K.G.fx?.(n), utle = (K, o, t, s = 2.4) => K.G.say(o, t, s), mina = (K, t) => K.G.say(K.G.P, t, 2.4), kord = (K, k, l) => l[(K.o[k] = (K.o[k] ?? -1) + 1) % l.length];
  const tegu = (K, id, x, z, label, fn, o) => K.tegu({ id, x, z, r: 1.4, label, fn, ...o });
  const kord1 = (K, k, n, txt) => { if (!K.o[k]) { K.o[k] = 1; K.G.add(n, txt); } };
  const soo = (K, kes, eur, k, txt, repl) => { if (!K.G.maksa(eur)) return utle(K, kes, 'raha pole? istu niisama'); heli(K, 'cash'); heli(K, 'gulp'); kord1(K, k, 40, txt); mina(K, kord(K, k + 'r', repl)); };
  const aur = (K, x, y, z, col = 0xf0f0f0, n = 3) => K.G.puff?.(K.g.localToWorld(new T.Vector3(x, y, z)), n, col, { sp: .15, up: .8 });

  Koht({
    id: 'kolkja_korts', nimi: 'Sibula kõrts', x: 145262, z: 93553, a: .448, r: 22, kaugus: 350, etak: [346895], takso: [145286, 93562, -1.93],
    valis(K) {
      pildid(K); const P = Pliiats(K); kere(K, P); aed(K, P); P.lopp();
      K.takista(-10.4, -1, -3.8, 10.45, 7, 6.1); K.takista(-11, -1, -8, -1.5, 6, -3.8); K.takista(-7.5, -1, -10.3, -1, 6, -8); K.takista(-5, -1, -11.5, -2, 6, -10.3);
      K.uks(0, 6.15, 0, { to: 'saal', label: 'Astu kõrtsi', w: 1.5 });
      const m = K.inimene({ x: -4.4, z: 8.6, a: -.3, nimi: 'kalamees Fjodor', pose: 'seisab', jutt: ['sibul on kõige alus', 'järv andis täna kolm ahvenat', 'mine sisse, samovar juba kohiseb', 'see peenar on mul loetud'], look: { top: 0x44586a, hair: 0xb8b4ac, age: 61 } });
      tegu(K, 'peenar', 6.5, 7.4, 'Vaata sibulapeenart', () => { mina(K, kord(K, 'pn', ['sirged read. austan', 'lillad on kangemad', 'üks vaatab mind'])); utle(K, m, 'ära peale astu'); });
      tegu(K, 'suits', 6.9, -5.4, 'Nuusuta suitsuahju', () => { aur(K, 6.9, 2.4, -6.8, 0x9a9a9a, 6); mina(K, kord(K, 'sa', ['lepasuits. oh sa', 'kala on seal sees', 'riided lõhnavad nädal aega'])); });
      let t0 = 0; K.tick(dt => { if ((t0 += dt) > .7) { t0 = 0; aur(K, 6.9, 2.35, -6.8, 0xb0b0b0, 1); } });
      let paev = -1; K.tick(() => { const d = World.paevas ?? 1; if (Math.abs(d - paev) > .01) { paev = d; if (!K.G?.P?.f) MA.emissiveIntensity = .06 + (1 - d) * .45; } });
    },
    sees: {
      saal: { valgus: { taevas: 0xfff4e0, maa: 0x8a6a4a }, tee(K) {
        pildid(K); MA.emissiveIntensity = .32; const P = Pliiats(K);
        tuba(K, P, -6, -3.4, 10, 5.8, 3, 0xeadfc0, C.porand);
        ukspilt(P, 0, 5.8, PI); ukspilt(P, -6, 2.4, H2);
        for (const x of [-3.5, 3.5, 7.5]) siseaken(P, x, 5.8, PI); for (const x of [-2, 2.5]) siseaken(P, x, -3.4, 0); siseaken(P, 10, 2.6, -H2);
        P.plaat(MA, 1.6, 1.25, 5.8, PI, .6, 1, C.menu, .06); P.plaat(MA, -6, 1.3, -.4, H2, 2.2, .9, C.vaip, .06);
        for (const x of [-4.8, -4, -3.2]) vanik(P, x, 2.55, -3.25, 9 + (x == -4 ? 3 : 0));
        P.kast(VALGE, 7.4, 0, -3.4, 10, 1.1, -1.6); P.kast(VALGE, 8, 1.1, -3.4, 10, 3, -2); P.kast(0xd8d2c4, 7.3, 1.1, -3.4, 10, 1.2, -1.5); P.kaar(0x2a1c14, 8.7, .25, -1.6, 0, .7, .75, .02); P.toru(K.mat(0xff9a30, { emissive: 0xff7a10 }), 8.7, .3, -1.57, .14, 0, .3, 5); K.takista(7.3, 0, -3.4, 10, 3, -1.5);
        for (const [x, y] of [[8.3, 1.2], [9, 1.2]]) P.toru(0x3a3a40, x, y, -1.8, .16, .2, .26, 8);
        laudlina(P, -1, 1.2, 1.8, 1.8); samovar(P, -1, .8, 1.2); for (const [x, z] of [[-1.55, .9], [-.45, 1.5], [-.5, .8]]) { P.toru(VALGE, x, .79, z, .1, .1, .012, 8); P.toru(0xf4f0ea, x, .8, z, .04, .055, .08, 8); P.toru(0x2a4a80, x, .86, z, .056, .056, .012, 8); } P.toru(0xc8964a, -1.35, .8, 1.65, .12, .14, .05, 8); K.ring(-1, 1.2, 1, 0, 1);
        for (const [x, z, m] of [[3.5, 3, 0xc0502a], [3.5, -1.2, 0xd8b060], [7, 3, 0x6a8a3a]]) { laudlina(P, x, z, 1.7, 1.1); taldrik(P, x - .5, z, m); taldrik(P, x + .5, z, 0xc8862e); P.toru(0x3a5a8a, x, .79, z, .08, .05, .2, 8); for (let i = 0; i < 4; i++) P.toru(i % 2 ? 0xe06a20 : 0xf08a30, x + Math.sin(i * 1.8) * .09, 1.02 + i % 3 * .07, z + Math.cos(i * 1.8) * .09, .04, .03, .07, 5); K.takista(x - .85, 0, z - .55, x + .85, .9, z + .55); }
        for (const [x, z] of [[3.5, 3], [3.5, -1.2], [7, 3]]) for (const [dx, a] of [[-1.2, H2], [1.2, -H2]]) { tool(P, x + dx, z, a); K.iste(x + dx, z, a, { h: .5 }); }
        for (const [x, z, a] of [[-2.25, 1.2, H2], [.25, 1.2, -H2], [-1, -.05, 0]]) { tool(P, x, z, a); K.iste(x, z, a, { h: .5 }); }
        K.valgus(-1, 2.6, 1.2, 0xffd9a0, 7, 12); K.valgus(5, 2.6, 1, 0xffd9a0, 7, 12); const L = K.mat(0xfff0b8, { emissive: 0xffd070 }); for (const x of [-1, 3.5, 7]) { P.kast(0x3a2a20, x - .01, 2.3, 1.19, x + .01, 3, 1.21); P.toru(0x9a2a30, x, 2.2, 1.2, .35, .08, .2, 8); P.toru(L, x, 2.12, 1.2, .1, .1, .1, 6); }
        P.lopp();
        const p = K.inimene({ x: 1.3, z: -1.6, a: -.5, nimi: 'perenaine Uljana', pose: 'seisab', jutt: ['istuge, kohe toon', 'sibulat paneme igale poole', 'samovar on vanaema oma', 'tühja kõhuga siit ei lähe', 'kook on veel soe'], look: { top: 0x2e6a48, hair: 0x8a5a2a, age: 46 } });
        const v = K.inimene({ x: 8.2, z: 3, a: -H2, nimi: 'külaline Peeter', pose: 'istub', jutt: ['kolmas taldrik. ära loe', 'tulin ainult teed jooma', 'kala oli hommikul veel järves'], look: { top: 0x7a5a38, hair: 0x6a5a4a, age: 55 } });
        K.uks(0, 5.8, PI, { to: null, label: 'Mine õue', w: 1.4 }); K.uks(-6, 2.4, H2, { to: 'kook', label: 'Mine kööki' });
        tegu(K, 'tee', -1, 2.5, 'Vala samovarist teed (2 €)', () => { aur(K, -1, 1.7, 1.2); soo(K, p, 2, 'tee', 'jõid samovariteed', ['kange. keeda vett peale', 'soojendab varbad ka', 'viies tass, loen ise']); }, { r: 1.3 });
        tegu(K, 'supp', 3.5, 1.9, 'Söö sibulasuppi (5 €)', () => { aur(K, 3, 1, 3); soo(K, p, 5, 'supp', 'sõid sibulasuppi', ['silmad jooksevad. hea', 'sibul sibulaga sibulal', 'taldrik on puhas']); });
        tegu(K, 'kotlet', 3.5, -.1, 'Söö kalakotletti (6 €)', () => soo(K, p, 6, 'kotlet', 'sõid kalakotletti', ['krõbe pealt, pehme seest', 'nagu vanaema juures', 'võtan retsepti. ei anta']));
        tegu(K, 'lugu', 1.5, -.7, 'Küsi lugu', () => utle(K, p, kord(K, 'lg', ['siin külas räägib sibul ise', 'talvel sõideti jää peal naabrile külla', 'vanaisa püüdis haugi, pikem kui uks', 'igas majas oli oma sibulasort']), 3.2), { r: 1.2 });
        tegu(K, 'ahi', 8.4, -.7, 'Soojenda selga', () => { heli(K, 'fire'); mina(K, kord(K, 'ah', ['ahi teab, kus valutab', 'magaks ahju peal', 'püksid hakkavad suitsema'])); });
        tegu(K, 'menyy', 1.6, 4.9, 'Loe menüüd', () => mina(K, kord(K, 'mn', ['sibul, kala, sibul, kala', 'magustoit ka. sibulata v', 'võtan ülevalt alla kõik'])));
        K.asi('lill', 9.5, 5.3, 0);
      } },
      kook: { valgus: { taevas: 0xfff4e0, maa: 0x7a6048 }, tee(K) {
        pildid(K); MA.emissiveIntensity = .32; const P = Pliiats(K);
        tuba(K, P, -10.1, -3.4, -6.1, 5.8, 3, 0xd8e0d4, C.porand);
        ukspilt(P, -6.1, 2.4, -H2); siseaken(P, -10.1, -1, H2); siseaken(P, -8.1, 5.8, PI);
        P.kast(VALGE, -10.1, 0, 1, -9.2, .9, 3.4); P.kast(0x26262a, -10.1, .9, 1, -9.2, .95, 3.4); for (const z of [1.5, 2.2, 2.9]) P.toru(z == 2.2 ? 0x3a3a40 : HOBE, -9.65, .95, z, .2, .24, z == 2.2 ? .34 : .18, 8); P.kast(0x8a8a90, -10.1, 1.9, 1, -9.3, 2.2, 3.4); P.kast(0x8a8a90, -10.1, 2.2, 1.9, -9.75, 3, 2.5); K.takista(-10.1, 0, 1, -9.2, 1.2, 3.4);
        P.kast(HELE, -10.1, .82, -3.4, -7.6, .9, -2.5); for (const x of [-9.95, -7.75]) P.kast(PUU, x - .06, 0, -2.65, x + .06, .82, -2.53); P.kast(0xd8b880, -9, .9, -3, -8.4, .93, -2.6); for (let i = 0; i < 9; i++) sibul(P, -9.9 + i % 5 * .17, .9, -3.2 + (i / 5 | 0) * .18, 1, i % 4 == 2 ? LILLA : SIB); for (let i = 0; i < 6; i++) P.kast(0xf0e8d0, -8.3 + i * .08, .93, -2.9, -8.26 + i * .08, .96, -2.75); K.takista(-10.1, 0, -3.4, -7.6, 1, -2.5);
        for (const [x, z] of [[-9.6, -1.9], [-9.5, 4.9], [-8.8, 5.2]]) { P.toru(0xa8804a, x, 0, z, .24, .34, .38, 10); for (let i = 0; i < 9; i++) sibul(P, x + Math.sin(i * 2.4) * .18 * (i % 3) / 2, .34 + (i % 3 == 0 ? .05 : 0), z + Math.cos(i * 2.4) * .18 * (i % 3) / 2, 1.2, i % 5 ? SIB : LILLA); K.ring(x, z, .35, 0, .6); }
        for (let i = 0; i < 5; i++) vanik(P, -10, 2.7, -.2 + i * .28 - 2.9 + 3, 6 + i % 3, 0, 0);
        P.kast(PUU, -7.6, 2.3, -3.25, -6.2, 2.34, -3.21); for (let i = 0; i < 7; i++) kala(P, -7.5 + i * .2, 2.2, -3.23);
        P.toru(PUU, -6.6, 0, 4.9, .32, .4, .4, 10); P.toru(PUU, -6.6, .4, 4.9, .4, .32, .4, 10); for (const y of [.12, .68]) P.toru(0x3a3a40, -6.6, y, 4.9, .39, .39, .05, 10); P.toru(0x5a7a2a, -6.6, .8, 4.9, .28, .1, .05, 8); K.ring(-6.6, 4.9, .45, 0, 1);
        K.valgus(-8, 2.6, 1, 0xffe4b8, 8, 12); P.lopp();
        const k = K.inimene({ x: -8.7, z: .3, a: .3, nimi: 'kokk Agafja', pose: 'seisab', jutt: ['sibul ei oota', 'nutt käib asja juurde', 'kala suitsetan lepaga', 'käed puhtaks enne'], look: { top: 0xe8e4da, hair: 0x9a9088, age: 63 } });
        K.uks(-6.1, 2.4, -H2, { to: 'saal', label: 'Mine saali' });
        tegu(K, 'haki', -8.6, -1.7, 'Haki sibulat', () => { heli(K, 'paper'); const n = K.o.haki = (K.o.haki || 0) + 1; mina(K, ['ma ei nuta', 'see on sibul, ausalt', 'ei näe enam midagi', 'NÄPP'][(n - 1) % 4]); if (n == 3) { K.G.add(60, 'hakkisid sibulat ja nutsid'); utle(K, k, 'tubli. veel kolm kotti'); } });
        tegu(K, 'punu', -8.9, -.2, 'Punu sibulavanik', () => { heli(K, 'paper'); utle(K, k, kord(K, 'pu', ['liiga lõdvalt', 'juba meenutab vanikut', 'selle võid endale jätta'])); kord1(K, 'punus', 40, 'punusid sibulavaniku'); });
        tegu(K, 'kala', -6.9, -2.4, 'Näksi suitsukala (3 €)', () => soo(K, k, 3, 'suitsu', 'sõid suitsukala', ['sõrmed läigivad', 'luu kurgus. ei, läks alla', 'kuldne. päris kuldne']), { r: 1.3 });
        tegu(K, 'kurk', -7.2, 4.3, 'Võta soolakurk', () => { heli(K, 'gulp'); mina(K, kord(K, 'ku', ['krõmps', 'hapu nagu maksuamet', 'soolvett joon ka'])); });
        tegu(K, 'pada', -8.6, 2.2, 'Piilu potti', () => { aur(K, -9.65, 1.4, 2.2); utle(K, k, kord(K, 'pd', ['kaas tagasi', 'supp, mitte peegel', 'maitsta ei saa, maksa'])); });
      } }
    }
  });
}
