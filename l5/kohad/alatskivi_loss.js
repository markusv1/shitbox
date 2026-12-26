// Alatskivi castle: the white Scottish baronial manor. Round tower west, domed octagonal tower east, turreted porch with a balcony, crow gables, dark roofs; hall, great hall, wax servants in the cellar. Frame: the middle of the house, +z the front lawn, +x east.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, VALGE = 0xf4f2ec, KOOR = 0xe4e0d4, KATUS = 0x46505c, PLEKK = 0x6f7884, KOONUS = 0xa9b8c4, KORSTEN = 0xd6bd84, PUU = 0x5a3a22, KULD = 0xc9a045;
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
  const C = { aken: cell(0, 0, 128, 224), uks: cell(128, 0, 128, 224), kivi: cell(256, 0, 256, 128), katus: cell(256, 128, 256, 96), silt: cell(0, 224, 384, 48), portree: [0, 1, 2].map(i => cell(i * 96, 272, 96, 128)), parkett: cell(384, 256, 128, 128), vaip: cell(0, 400, 256, 112) };
  let MA;
  const pildid = K => {
    if (MA) return; let s = 11; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    MA = K.tex(512, 512, g => {
      const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, el = (c, x, y, a, b) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b, 0, 0, 7); g.fill(); };
      F('#fff', 0, 0, 512, 512);
      F('#4a2c20', 0, 0, 128, 224); for (let i = 0; i < 2; i++) for (let j = 0; j < 4; j++) { const x = 10 + i * 58, y = 10 + j * 52; F('#2c3844', x, y, 50, 46); F('#56697a', x, y, 50, 12); F('#4a2c20', x + 23, y, 4, 46); }
      F('#3a2416', 128, 0, 128, 224); F('#1c110a', 191, 0, 3, 224); for (const x of [138, 202]) for (const y of [20, 92, 164]) { F('#543620', x, y, 44, 56); F('#2a190e', x + 6, y + 6, 32, 44); } F(KULD ? '#d8b050' : '', 180, 118, 7, 9); F('#d8b050', 198, 118, 7, 9);
      F('#9a9088', 256, 0, 256, 128); for (let j = 0; j < 4; j++) for (let x = 256 - r() * 30; x < 512;) { const w = 30 + r() * 46, v = 130 + r() * 60 | 0; F(`rgb(${v + 14},${v},${v - 6})`, Math.max(256, x + 2), j * 32 + 2, Math.min(w - 4, 510 - Math.max(256, x + 2)), 28); x += w; }
      F('#566270', 256, 128, 256, 96); for (let j = 0; j < 7; j++) { F('#38414c', 256, 128 + j * 14, 256, 2); for (let i = 0; i < 16; i++) F('#3e4854', 258 + i * 16 + j % 2 * 8, 130 + j * 14, 1.5, 12); }
      F('#2a1c14', 0, 224, 384, 48); g.fillStyle = '#e8cf8a'; g.font = 'bold 30px Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('ALATSKIVI LOSS', 192, 250, 360);
      for (let k = 0; k < 3; k++) { const X = k * 96; F('#c9a045', X, 272, 96, 128); F(['#3a2a30', '#22342c', '#2c2a44'][k], X + 9, 281, 78, 110); el(['#3c4a70', '#7a2a30', '#2a5040'][k], X + 48, 392, 34, 38); el('#e0b48c', X + 48, 325, 17, 23); el(['#5a3a20', '#b8b4ac', '#1f1610'][k], X + 48, 305, 21, 12); if (k == 1) { el('#b8b4ac', X + 29, 328, 6, 20); el('#b8b4ac', X + 67, 328, 6, 20); } el('#222', X + 41, 322, 2.4, 2.4); el('#222', X + 55, 322, 2.4, 2.4); F('#7a3a2a', X + 41, 338, 14, 2.5); if (k == 0) { F('#4a2a18', X + 35, 333, 26, 4); } }
      F('#a5713f', 384, 256, 128, 128); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { for (let q = 0; q < 4; q++) { const v = r() * 34 | 0, c = `rgb(${140 + v},${92 + v},${52 + v / 2 | 0})`; (i + j) % 2 ? F(c, 384 + i * 32 + q * 8, 256 + j * 32, 7, 31) : F(c, 384 + i * 32, 256 + j * 32 + q * 8, 31, 7); } }
      F('#7a1f2a', 0, 400, 256, 112); g.strokeStyle = '#d8b050'; g.lineWidth = 5; g.strokeRect(8, 408, 240, 96); g.lineWidth = 2; g.strokeRect(20, 420, 216, 72); for (let i = 0; i < 5; i++) { el(i % 2 ? '#2c4060' : '#c08030', 48 + i * 40, 456, 16, 24); el('#e8dcb4', 48 + i * 40, 456, 6, 9); }
    });
    MA.emissive = new T.Color(0xffffff); MA.emissiveMap = MA.map; MA.emissiveIntensity = .08;
  };
  const aken = (P, x, y, z, a, w = 1.15, h = 2.1, kulm = 1) => { P.plaat(KOOR, x, y - .14, z, a, w + .3, h + .3, null, .04); P.plaat(MA, x, y, z, a, w, h, C.aken, .07); if (kulm) { const c = Math.cos(a), s = Math.sin(a); P.kastR(KOOR, x + s * .08, y - .24, z + c * .08, a, w + .45, .12, .2); P.kastR(KOOR, x + s * .07, y + h + .16, z + c * .07, a, w + .5, .14, .18); } };
  const pikk = (P, m, x, y0, y1, z0, z1) => P.kast(m, x, y0, z0, x + .12, y1, z1);
  const viil = (P, x, y, z, w, h, s = 1, sh = .7, n = 5) => {
    const p = [[x - w / 2, y], [x + w / 2, y], [x + w / 2, y + sh], [x, y + sh + h], [x - w / 2, y + sh]], q = i => [p[i][0], p[i][1], z];
    for (let i = 1; i < 4; i++) s > 0 ? P.kolm(VALGE, q(0), q(i), q(i + 1)) : P.kolm(VALGE, q(0), q(i + 1), q(i));
    for (const k of [-1, 1]) for (let i = 0; i <= n; i++) { const t = i / (n + .6), X = x + k * (w / 2) * (1 - t), Y = y + sh + h * t; P.kast(KOOR, X - .17, Y - .05, z - .15, X + .17, Y + .3, z + .15); }
    P.kast(KOOR, x - .14, y + sh + h - .1, z - .14, x + .14, y + sh + h + .55, z + .14);
  };
  const harjaZ = (P, x, y, w, h, za, zb) => { P.nel(MA, [x + w / 2 + .15, y, za], [x + w / 2 + .15, y, zb], [x, y + h, zb], [x, y + h, za], C.katus); P.nel(MA, [x - w / 2 - .15, y, zb], [x - w / 2 - .15, y, za], [x, y + h, za], [x, y + h, zb], C.katus); };
  const kelp = (P, x0, z0, x1, z1, y0, y1, i, j) => {
    const a = [[x0, y0, z1], [x1, y0, z1], [x1, y0, z0], [x0, y0, z0]], b = [[x0 + i, y1, z1 - j], [x1 - i, y1, z1 - j], [x1 - i, y1, z0 + j], [x0 + i, y1, z0 + j]];
    for (let k = 0; k < 4; k++) P.nel(MA, a[k], a[(k + 1) % 4], b[(k + 1) % 4], b[k], C.katus);
    P.nel(PLEKK, b[0], b[1], b[2], b[3]); P.kast(KOOR, x0, y0 - .28, z0, x1, y0, z1);
  };
  const korsten = (P, x, z, y0, y1) => { P.kast(KORSTEN, x - .32, y0, z - .32, x + .32, y1, z + .32); P.kast(0xbfa670, x - .42, y1, z - .42, x + .42, y1 + .22, z + .42); };
  const tikk = (P, x, y, z, h) => { P.toru(PLEKK, x, y, z, .07, .03, h, 4); P.toru(KULD, x, y + h * .35, z, .02, .16, .14, 6); P.toru(KULD, x, y + h * .35 + .14, z, .16, .02, .14, 6); };
  const tornike = (P, x, z, y0, y1, r, tip) => { P.toru(VALGE, x, y0 - .7, z, .12, r, .7, 8, PI / 8); P.toru(VALGE, x, y0, z, r, r, y1 - y0, 8, PI / 8); P.toru(KOOR, x, y1 - .9, z, r + .1, r + .1, .16, 8, PI / 8); P.toru(KOOR, x, y1, z, r + .16, r + .16, .2, 8, PI / 8); P.toru(KOONUS, x, y1 + .2, z, r + .1, 0, tip - y1 - .2, 8, PI / 8); tikk(P, x, tip - .3, z, .9); P.plaat(MA, x, y1 - 2.3, z, 0, .28, 1, C.aken, r * .93); };
  const ymar = (P, x, z, r, y1, tip) => {
    for (let i = 0; i < 12; i++) { const q = k => [x + Math.sin(k / 12 * PI * 2) * (r + .12), z + Math.cos(k / 12 * PI * 2) * (r + .12)], [ax, az] = q(i), [bx, bz] = q(i + 1); P.sein(MA, ax, az, bx, bz, -3, 1.4, C.kivi); }
    P.toru(VALGE, x, 1.4, z, r, r, y1 - 1.4, 12); P.toru(KOOR, x, 6.3, z, r + .16, r + .16, .3, 12); P.toru(KOOR, x, y1 - .45, z, r, r + .3, .45, 12); P.toru(KOOR, x, y1, z, r + .3, r + .3, .18, 12); P.toru(KOONUS, x, y1 + .18, z, r + .28, 0, tip - y1 - .18, 12); tikk(P, x, tip - .4, z, 1.4);
    for (const a of [-.55, .55]) aken(P, x + Math.sin(a) * r, 2.25, z + Math.cos(a) * r, a, .75, 2.1, 0); for (const a of [-.55, .55, 2, -2]) P.plaat(MA, x + Math.sin(a) * r, 7.6, z + Math.cos(a) * r, a, .4, 1.3, C.aken, .06);
  };
  const kuppeltorn = (P, x, z) => {
    const a = PI / 8;
    P.toru(0x93887e, x, -3, z, 2.5, 2.5, 4.4, 8, a); P.toru(VALGE, x, 1.4, z, 2.35, 2.35, 8.6, 8, a); for (const y of [5.6, 9.7]) P.toru(KOOR, x, y, z, 2.5, 2.5, .28, 8, a);
    P.toru(VALGE, x, 10, z, 2.05, 1.85, 4.8, 8, a); P.toru(KOOR, x, 14.6, z, 1.85, 2.25, .55, 8, a); P.toru(KOOR, x, 15.15, z, 2.25, 2.25, .25, 8, a);
    for (let i = 0; i < 8; i++) { const q = i * PI / 4, X = x + Math.sin(q) * 2.05, Z = z + Math.cos(q) * 2.05; P.kastR(KOOR, X, 15.4, Z, q, .3, .45, .2); if (i % 2 == 0) { P.plaat(MA, x + Math.sin(q) * 1.82, 11.2, z + Math.cos(q) * 1.82, q, .42, 1.9, C.aken, .08); P.kastR(KOOR, x + Math.sin(q) * 1.85, 13.3, z + Math.cos(q) * 1.85, q, .75, .2, .2); } }
    P.toru(VALGE, x, 15.4, z, 1.35, 1.35, 1.7, 8, a); for (let i = 0; i < 4; i++) P.plaat(MA, x + Math.sin(i * H2) * 1.25, 15.7, z + Math.cos(i * H2) * 1.25, i * H2, .45, 1, C.aken, .05);
    P.toru(KOOR, x, 17.1, z, 1.55, 1.55, .2, 8, a);
    let y = 17.3; for (const [r0, r1, h] of [[1.4, 1.58, .45], [1.58, 1.4, .55], [1.4, .95, .55], [.95, .4, .4], [.4, .14, .3]]) { P.toru(KOONUS, x, y, z, r0, r1, h, 8, a); y += h; }
    tikk(P, x, y - .1, z, 1.7);
    for (const [q, yy, h] of [[0, 2.25, 2.1], [0, 6.9, 1.9], [H2, 2.25, 2.1], [H2, 6.9, 1.9]]) aken(P, x + Math.sin(q) * 2.17, yy, z + Math.cos(q) * 2.17, q, .8, h, 0);
  };
  const kere = (K, P) => {
    P.plokk(VALGE, -27.2, -10.5, -2.2, 9.85, 1.4, 6.3); kelp(P, -27.6, -10.75, -2.2, 10.1, 6.3, 10.2, 3.6, 5);
    P.plokk(VALGE, 7.3, -10.5, 28.65, 9.85, 1.4, 10); kelp(P, 7.3, -10.75, 28.6, 10.1, 10, 13.5, 3.4, 5);
    P.plokk(VALGE, 17.8, -14.9, 27.6, -10.5, 1.4, 9.2); harjaZ(P, 22.7, 9.2, 9.8, 3.4, -14.9, -8); viil(P, 22.7, 9.2, -14.9, 9.8, 3, -1, .3, 7);
    P.plokk(VALGE, -2.2, -13, 7.3, 9.85, 1.4, 10); harjaZ(P, 2.55, 10.6, 8.6, 5, 9.7, -12.85); viil(P, 2.55, 10, 9.87, 9.5, 5.7, 1, .7, 9); viil(P, 2.55, 10, -13.02, 9.5, 5.2, -1, .7, 7);
    for (const s of [-1, 1]) P.sein(VALGE, s > 0 ? 7.3 : -2.2, s > 0 ? 9.85 : -13, s > 0 ? 7.3 : -2.2, s > 0 ? -13 : 9.85, 10, 10.7);
    P.plaat(MA, 2.55, 12.2, 9.87, 0, .45, 1.9, C.aken, .05); P.kast(KOOR, 2.1, 14.2, 9.87, 3, 14.38, 10);
    for (const x of [-1.75, 6.85]) { tornike(P, x, 9.95, 9.4, 13, .9, 17); tornike(P, x, -13, 8.8, 11.6, .7, 14.4); }
    tornike(P, -27.6, -10.3, 6, 8.4, .75, 11.2); tornike(P, 7.5, -10.5, 9.4, 11.8, .6, 14.2);
    const sokkel = (x0, z0, x1, z1) => { const l = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.round(l / 4)), ox = -(z1 - z0) / l * .14, oz = (x1 - x0) / l * .14; for (let i = 0; i < n; i++) { const a = i / n, b = (i + 1) / n; P.sein(MA, x0 + (x1 - x0) * a + ox, z0 + (z1 - z0) * a + oz, x0 + (x1 - x0) * b + ox, z0 + (z1 - z0) * b + oz, -.2, 1.4, C.kivi); } P.sein(0x93887e, x0 + ox, z0 + oz, x1 + ox, z1 + oz, -3.2, -.2); P.nel(KOOR, [x0 + ox, 1.4, z0 + oz], [x1 + ox, 1.4, z1 + oz], [x1, 1.5, z1], [x0, 1.5, z0]); };
    sokkel(-27.2, 9.85, -2.2, 9.85); sokkel(7.3, 9.85, 28.65, 9.85); sokkel(28.65, 9.85, 28.65, -10.5); sokkel(27.6, -10.5, 27.6, -14.9); sokkel(27.6, -14.9, 17.8, -14.9); sokkel(17.8, -14.9, 17.8, -10.5); sokkel(17.8, -10.5, 7.3, -10.5); sokkel(7.3, -13, -2.2, -13); sokkel(-2.2, -13, -2.2, -10.5); sokkel(-2.2, -10.5, -27.2, -10.5); sokkel(-27.2, -10.5, -27.2, 9.85); sokkel(7.3, -10.5, 7.3, -13);
    for (const x of [-23.1, -19.9, -16.7, -13.5, -10.3, -7.1, -3.9]) { aken(P, x, 2.25, 9.85, 0); P.plaat(MA, x, .35, 10, 0, .85, .55, C.aken, .02); }
    for (const x of [-19.9, -13.5, -7.1]) { P.kast(VALGE, x - 1.15, 6.3, 9.2, x + 1.15, 7.6, 9.9); viil(P, x, 6.3, 9.92, 2.3, 1.5, 1, 1.2, 3); harjaZ(P, x, 7.5, 2.3, 1.5, 9.9, 6.6); aken(P, x, 5.6, 9.93, 0, 1, 1.7, 0); P.kast(KOOR, x - 1.3, 7.4, 9.9, x + 1.3, 7.55, 10.05); }
    for (const [x, w] of [[9.2, 1.15], [12.1, 1.75], [15.3, 1.15], [18.4, 1.75], [21.5, 1.15]]) { aken(P, x, 2.5, 9.85, 0, w, 2); aken(P, x, 6.7, 9.85, 0, w, 2.15); P.plaat(MA, x, .35, 10, 0, .85, .55, C.aken, .02); }
    for (const x of [12.1, 18.4]) { viil(P, x, 9.7, 9.95, 3.5, 2.4, 1, 1.2, 5); harjaZ(P, x, 10.9, 3.5, 2.4, 9.9, 6); P.kast(KOOR, x - 1.3, 5.7, 9.85, x + 1.3, 5.95, 10.05); P.kast(KOOR, x - 1.85, 9.7, 9.85, x + 1.85, 9.95, 10.1); for (let i = 0; i < 8; i++) P.kast(KOOR, x - 1.25 + i * .36, 5.52, 9.85, x - 1.05 + i * .36, 5.7, 10); }
    for (const x of [-25, -2.4, 7.5, 23.3]) pikk(P, PLEKK, x, 0, x < 0 ? 6.2 : 9.9, 9.9, 10.02);
    for (const x of [-23.5, -19.5, -15.5, -11.5, -7.5, -4.5]) aken(P, x, 2.25, -10.5, PI);
    for (const x of [-21.5, -13.5, -6]) { P.kast(VALGE, x - 1, 6.3, -10.55, x + 1, 7.5, -9.8); viil(P, x, 6.3, -10.57, 2, 1.3, -1, 1.2, 2); harjaZ(P, x, 7.4, 2, 1.4, -7.5, -10.55); aken(P, x, 5.7, -10.58, PI, .9, 1.6, 0); }
    for (const x of [9.5, 12.5, 15.5]) { aken(P, x, 2.5, -10.5, PI); aken(P, x, 6.7, -10.5, PI); }
    for (const x of [-.4, 2.55, 5.5]) { aken(P, x, 2.5, -13, PI); aken(P, x, 6.7, -13, PI); }
    for (const x of [20, 23]) { aken(P, x, 2.5, -14.9, PI); aken(P, x, 6.4, -14.9, PI, 1.1, 1.8); }
    for (const z of [-7.5, -4, -.5, 3]) { aken(P, 28.65, 2.5, z, H2); aken(P, 28.65, 6.7, z, H2); }
    for (const z of [-7.5, -3.5, .5, 4.5]) aken(P, -27.2, 2.25, z, -H2);
    ymar(P, -26.7, 8.9, 2.55, 10.3, 17.6); kuppeltorn(P, 26.2, 8.4); ymar(P, 27.5, -13.4, 2.1, 10.4, 16.4);
    for (const [x, z, a, b] of [[-19.4, 2, 9.8, 12], [-18.1, -2, 9.8, 11.6], [-17, 2.5, 9.8, 12], [-11.4, 1.5, 9.8, 12.2], [-8.3, -1.5, 9.8, 12.3], [-22, -6, 8, 11.8], [-5, -6, 8, 11.8], [12, 1, 13.2, 15.2], [15.6, -2, 13.2, 14.8], [19.5, 1.5, 13.2, 15], [21, -1, 13.2, 15.3], [11, -6, 12, 15], [2.55, -5, 14, 17], [22.7, -12, 11, 13.6]]) korsten(P, x, z, a, b);
    P.kast(0x93887e, 28.65, -3, -7, 31.6, 1.3, 3); P.kast(KOOR, 28.65, 1.3, -7.1, 31.7, 1.45, 3.1); for (let i = 0; i < 5; i++) P.kast(0xb5aca0, 28.9, -3, 3 + i * .34, 31.4, 1.1 - i * .24, 3.34 + i * .34);
    for (let z = -6.8; z < 3; z += .7) P.kast(VALGE, 31.45, 1.45, z, 31.6, 2.2, z + .15); P.kast(KOOR, 31.4, 2.2, -7, 31.65, 2.32, 3); P.plaat(MA, 28.65, 1.45, -2.2, H2, 1.5, 2.8, C.uks, .09);
  };
  const veranda = P => {
    for (const [x0, x1] of [[-1.5, .9], [4.2, 6.6]]) { P.plokk(VALGE, x0, 9.85, x1, 12.75, .9, 5.2); P.plokk(0x93887e, x0 - .1, 9.85, x1 + .1, 12.85, -.2, .9); P.nel(KOOR, [x0 - .1, .9, 12.85], [x1 + .1, .9, 12.85], [x1 + .1, .9, 9.85], [x0 - .1, .9, 9.85]); const m = (x0 + x1) / 2; P.toru(VALGE, x0 < 0 ? x0 + .2 : x1 - .2, -.2, 12.6, .55, .45, 5.2, 8, PI / 8); P.toru(KOOR, x0 < 0 ? x0 + .2 : x1 - .2, 4.9, 12.6, .62, .62, .22, 8, PI / 8); P.plaat(MA, m, 2.2, 12.75, 0, .35, 1.1, C.aken, .05); }
    const z = 12.75;
    for (let i = 0; i < 10; i++) { const q = k => [2.55 - Math.cos(k / 10 * PI) * 1.65, 3.1 + Math.sin(k / 10 * PI) * 1.65], [ax, ay] = q(i), [bx, by] = q(i + 1); P.nel(VALGE, [ax, ay, z], [bx, by, z], [bx, 5.2, z], [ax, 5.2, z]); P.nel(KOOR, [ax, ay, 10.2], [bx, by, 10.2], [bx, by, z], [ax, ay, z]); P.nel(0xcfc8b8, [ax, ay, z + .05], [bx, by, z + .05], [2.55 + (bx - 2.55) * 1.13, 3.1 + (by - 3.1) * 1.13, z + .05], [2.55 + (ax - 2.55) * 1.13, 3.1 + (ay - 3.1) * 1.13, z + .05]); }
    P.sein(KOOR, .9, 10.2, .9, 12.75, 0, 3.1); P.sein(KOOR, 4.2, 12.75, 4.2, 10.2, 0, 3.1); P.sein(VALGE, .9, 10.2, 4.2, 10.2, 0, 5.2);
    P.kaar(KOOR, 2.55, 0, 10.2, 0, 2.5, 4, .03); P.plaat(MA, 2.55, 0, 10.2, 0, 2.1, 3.3, C.uks, .07); P.plaat(MA, 2.55, 5.72, 12.8, 0, 3.4, .42, C.silt, .05);
    P.nel(0xa79c8e, [.9, .03, 12.9], [4.2, .03, 12.9], [4.2, .03, 10.2], [.9, .03, 10.2]);
    P.kast(KOOR, -1.65, 5.2, 9.85, 6.75, 5.55, 12.95); for (let x = -1.5; x < 6.5; x += .5) P.kast(KOOR, x, 4.95, 12.75, x + .25, 5.2, 12.9);
    P.plokk(VALGE, -1.5, 9.85, 6.6, 12.8, 5.55, 6.3); P.nel(PLEKK, [-1.5, 6.3, 12.8], [6.6, 6.3, 12.8], [6.6, 6.3, 9.85], [-1.5, 6.3, 9.85]);
    for (let x = .2; x < 4.9; x += .95) P.kast(VALGE, x, 6.3, 12.6, x + .5, 7.25, 12.8); P.kast(VALGE, .1, 6.3, 12.6, 5, 6.75, 12.8); for (const X of [-1.5, 6.4]) for (let zz = 10.1; zz < 11.9; zz += .9) P.kast(VALGE, X, 6.3, zz, X + .2, 7.25, zz + .5);
    for (const x of [-1.1, 6.2]) { P.toru(VALGE, x, 4.4, 12.55, .1, .85, 1.1, 10); P.toru(VALGE, x, 5.5, 12.55, .85, .85, 1.7, 10); P.toru(KOOR, x, 6.3, 12.55, .95, .95, .18, 10); P.toru(KOOR, x, 7.2, 12.55, .98, .98, .2, 10); for (let i = 0; i < 10; i += 2) { const q = i / 10 * PI * 2; P.kastR(VALGE, x + Math.sin(q) * .82, 7.4, 12.55 + Math.cos(q) * .82, q, .42, .42, .22); } }
    aken(P, 2.55, 7.1, 9.85, 0, 1.5, 1.6);
  };
  const kaugkuju = P => {
    const W = 0xf0eee8, R = 0x4a535e;
    for (const [x0, z0, x1, z1, h, k] of [[-27.2, -10.5, -2.2, 9.85, 6.3, 4], [7.3, -10.5, 28.65, 9.85, 10, 3.5], [-2.2, -13, 7.3, 9.85, 10, 0]]) {
      P.plokk(W, x0, z0, x1, z1, -1, h); if (k) { const a = [[x0, h, z1], [x1, h, z1], [x1, h, z0], [x0, h, z0]], b = [[x0 + 3, h + k, z1 - 5], [x1 - 3, h + k, z1 - 5], [x1 - 3, h + k, z0 + 5], [x0 + 3, h + k, z0 + 5]]; for (let i = 0; i < 4; i++) P.nel(R, a[i], a[(i + 1) % 4], b[(i + 1) % 4], b[i]); P.nel(PLEKK, b[0], b[1], b[2], b[3]); }
    }
    P.kolm(W, [-2.2, 10, 9.85], [7.3, 10, 9.85], [2.55, 16.4, 9.85]); P.nel(R, [7.4, 10, 9.7], [7.4, 10, -13], [2.55, 15.8, -13], [2.55, 15.8, 9.7]); P.nel(R, [-2.3, 10, -13], [-2.3, 10, 9.7], [2.55, 15.8, 9.7], [2.55, 15.8, -13]);
    for (const [x, z, r, h, t] of [[-26.7, 8.9, 2.5, 10.5, 17.6], [27.5, -13.4, 2.1, 10.5, 16.4]]) { P.toru(W, x, -1, z, r, r, h + 1, 6); P.toru(KOONUS, x, h, z, r + .2, 0, t - h, 6); }
    P.toru(W, 26.2, -1, 8.4, 2.3, 2, 16, 6); P.toru(W, 26.2, 15, 8.4, 1.35, 1.35, 2.3, 6); P.toru(KOONUS, 26.2, 17.3, 8.4, 1.6, .9, 1.4, 6); P.toru(KOONUS, 26.2, 18.7, 8.4, .9, 0, 1.6, 6);
    for (const x of [-1.75, 6.85]) { P.toru(W, x, 9, 9.95, .9, .9, 4, 4); P.toru(KOONUS, x, 13, 9.95, 1, 0, 4, 4); }
    P.plokk(W, -1.5, 9.85, 6.6, 12.8, -.5, 7);
  };
  const tuba = (K, P, x0, z0, x1, z1, h, o) => {
    const { sein = 0xe9ddc4, panel = 0x6a4426, porand = 1, lagi = 0xf2ecdd } = o;
    if (porand) for (let i = 0, n = Math.round((x1 - x0) / 3), m = Math.round((z1 - z0) / 3); i < n; i++) for (let j = 0; j < m; j++) { const a = x0 + (x1 - x0) * i / n, b = x0 + (x1 - x0) * (i + 1) / n, c = z0 + (z1 - z0) * j / m, d = z0 + (z1 - z0) * (j + 1) / m; P.nel(MA, [a, 0, d], [b, 0, d], [b, 0, c], [a, 0, c], C.parkett); }
    P.nel(lagi, [x0, h, z0], [x1, h, z0], [x1, h, z1], [x0, h, z1]); for (let x = x0 + 2; x < x1 - .5; x += 2.6) P.kast(o.tala ?? 0xd9cfb8, x - .14, h - .22, z0, x + .14, h, z1);
    for (const [a, b, c, d] of [[x0, z0, x1, z0], [x1, z1, x0, z1], [x0, z1, x0, z0], [x1, z0, x1, z1]]) { const l = Math.hypot(c - a, d - b), nx = -(d - b) / l, nz = (c - a) / l; P.sein(sein, a, b, c, d, 0, h); P.sein(panel, a + nx * .04, b + nz * .04, c + nx * .04, d + nz * .04, 0, 1.15); P.sein(KULD, a + nx * .05, b + nz * .05, c + nx * .05, d + nz * .05, 1.15, 1.21); P.sein(KOOR, a + nx * .05, b + nz * .05, c + nx * .05, d + nz * .05, h - .3, h); }
    K.pind(x0, z0, x1, z1, 0); K.takista(x0 - .4, 0, z0 - .4, x1 + .4, h, z0); K.takista(x0 - .4, 0, z1, x1 + .4, h, z1 + .4); K.takista(x0 - .4, 0, z0, x0, h, z1); K.takista(x1, 0, z0, x1 + .4, h, z1);
  };
  const uksPilt = (P, x, z, a, w = 1.7, h = 2.8) => { P.kaar(KOOR, x, 0, z, a, w + .35, h + .4, .06); P.plaat(MA, x, 0, z, a, w, h, C.uks, .09); };
  const vaip = (P, x0, z0, x1, z1) => P.nel(MA, [x0, .012, z1], [x1, .012, z1], [x1, .012, z0], [x0, .012, z0], C.vaip);
  const maal = (P, x, y, z, a, i, w = 1.2) => P.plaat(MA, x, y, z, a, w, w * 1.33, C.portree[i], .08);
  const tuli = (K, x, y, z) => { const g = new T.Group(); for (const [c, r, h, dx] of [[0xff7a20, .16, .55, -.18], [0xffb030, .2, .75, .05], [0xffd860, .11, .45, .22]]) { const m = new T.Mesh(new T.ConeGeometry(r, h, 6), K.mat(c, { emissive: c })); m.position.set(dx, h / 2, 0); g.add(m); } g.position.set(x, y, z); K.g.add(K.lahti(g)); K.tick((dt, t) => g.children.forEach((m, i) => { m.scale.y = 1 + Math.sin(t * (3 + i) + i * 2) * .18; })); };
  const lyhter = (K, P, x, y, z, h) => { const L = K.mat(0xfff0b8, { emissive: 0xffd070 }); P.toru(KULD, x, y, z, .04, .04, h - y, 5); for (const [r, yy, n] of [[1, y, 10], [.55, y + .5, 6]]) { for (let i = 0; i < n; i++) { const a = i / n * PI * 2, X = x + Math.sin(a) * r, Z = z + Math.cos(a) * r; P.kastR(KULD, x + Math.sin(a) * r / 2, yy, z + Math.cos(a) * r / 2, a, .05, .05, r); P.toru(VALGE, X, yy, Z, .04, .04, .22, 5); P.toru(L, X, yy + .22, Z, .06, 0, .16, 5); P.toru(0xd8e8f4, X, yy - .25, Z, 0.01, .06, .2, 4); } } P.toru(KULD, x, y - .35, z, .05, .22, .35, 8); };
  const heli = (K, n) => K.G.fx?.(n), utle = (K, o, t, s = 2.4) => K.G.say(o, t, s), mina = (K, t) => K.G.say(K.G.P, t, 2.4), kord = (K, k, l) => l[(K.o[k] = (K.o[k] ?? -1) + 1) % l.length];
  const tegu = (K, id, x, z, label, fn, o) => K.tegu({ id, x, z, r: 1.5, label, fn, ...o });
  const kord1 = (K, k, n, txt) => { if (!K.o[k]) { K.o[k] = 1; K.G.add(n, txt); } };
  let seis = null;
  const poos = (K, x, z, a, y, pose) => { const G = K.G, c = G.koht(K, x, z, a), sc = Array.isArray(c) ? { x: c[0], y: c[1], z: c[2], face: c[3] } : c; sc.y += y; sc.pose = pose; sc.out = [sc.x, sc.y - y, sc.z, sc.face]; G.P.sc = seis = sc; };
  const vaha = (P, x, z, a, o) => {
    const N = 0xe6c39a, c = Math.cos(a), s = Math.sin(a), k = (m, i, y, j, w, h, d) => P.kastR(m, x + i * c + j * s, y, z - i * s + j * c, a, w, h, d);
    P.toru(0x3a2a1c, x, 0, z, .6, .6, .12, 10);
    if (o.kleit) P.toru(o.kleit, x, .12, z, .42, .17, .93, 10); else for (const i of [-.11, .11]) { k(o.jalg, i, .12, 0, .16, .85, .18); k(0x17120e, i, .12, .05, .18, .1, .3); }
    k(o.yl, 0, .97, 0, .46, .62, .27); if (o.poll) k(0xf2eee4, 0, .6, .16, .34, .9, .04); if (o.lips) { k(0xf4f2ec, 0, 1.2, .14, .14, .36, .02); k(o.lips, 0, 1.52, .16, .18, .08, .03); }
    for (const i of [-.3, .3]) { k(o.yl, i, .98, 0, .13, .58, .16); k(N, i, .86, 0, .1, .12, .11); }
    k(N, 0, 1.59, 0, .12, .07, .12); P.toru(N, x, 1.66, z, .14, .14, .24, 8); for (const i of [-.05, .05]) k(0x2a1c14, i, 1.79, .135, .03, .03, .02); k(0x9a5a48, 0, 1.71, .137, .07, .02, .02);
    P.toru(o.juuks, x - s * .03, 1.86, z - c * .03, .15, .08, .09, 8); if (o.vunts) k(o.juuks, 0, 1.73, .14, .14, .035, .03);
    if (o.myts) P.toru(0xf6f4ee, x, 1.92, z, o.myts, o.myts * .7, o.myts > .15 ? .1 : .14, 8); if (o.kokk) P.toru(0xf6f4ee, x, 1.93, z, .12, .17, .34, 8);
    if (o.asi == 'kandik') { k(0xc8ccd0, .3, 1.02, .3, .46, .04, .34); P.toru(0x8a1a28, x + .3 * c + .3 * s, 1.06, z - .3 * s + .3 * c, .05, .05, .2, 6); }
    if (o.asi == 'pott') { P.toru(0x44484e, x + .3 * s, .95, z + .3 * c, .18, .2, .22, 8); k(0x8d6b48, .22, 1.1, .34, .04, .4, .04); }
    if (o.asi == 'hari') { k(0x8d6b48, .34, .3, .12, .04, 1.1, .04); k(0xc9a86a, .34, .12, .12, .26, .2, .1); }
    if (o.asi == 'sadul') k(0x5a3018, 0, .9, .28, .55, .2, .3);
  };
  const KUJUD = [
    ['ylemteener', 15, -4.2, 0, { jalg: 0x17171c, yl: 0x17171c, juuks: 0xb0aca4, lips: 0x17120e, asi: 'kandik' }, ['ülemteener. kandik aastast 1885', 'ta pole veini maha ajanud. kordagi', 'vaatab nagu sul oleks porised saapad']],
    ['toaneiu', 19.5, -5.6, .3, { kleit: 0x2a3a56, yl: 0x2a3a56, juuks: 0x6a3a1c, myts: .19, poll: 1, asi: 'hari' }, ['toaneiu. koristab juba sajandat aastat', 'tolm on temast ikka kiirem', 'kakssada akent, üks lapp']],
    ['kokk', 24, -4.4, -.3, { jalg: 0x54565c, yl: 0xf2f0ea, juuks: 0x3a2412, vunts: 1, kokk: 1, poll: 1, asi: 'pott' }, ['kokk. supp on jahtunud', 'soola pani südamega', 'ütleb et pärast kella kuut ei saa']],
    ['tallimees', 24.6, 2.6, -1.9, { jalg: 0x5a4a32, yl: 0x6a5436, juuks: 0x2a1a0e, vunts: 1, myts: .14, asi: 'sadul' }, ['tallimees. lõhnab nagu päriselt', 'hobune läks, sadul jäi', 'küsib kas su Opel joob kaeru']],
    ['pesunaine', 14.6, 5.4, 2.7, { kleit: 0x7a4a44, yl: 0xd8cfc0, juuks: 0x777068, myts: .16, poll: 1 }, ['pesunaine. käed punased', 'triikraud kaalus neli kilo', 'su särki ta ei puutu']]
  ];

  Koht({
    id: 'alatskivi_loss', nimi: 'Alatskivi loss', x: 139862, z: 87767, a: -.2203, r: 45, kaugus: 700, etak: [353041], takso: [139830.3, 87798.9, 2.27],
    valis(K) {
      pildid(K); const P = Pliiats(K); kere(K, P); veranda(P);
      for (const [x, z] of [[-31, 22], [-10, 24], [15, 24], [31, 20]]) { P.toru(0x2e3236, x, -1, z, .09, .07, 4.2, 6); P.toru(K.mat(0xfff6d8, { emissive: 0x8a7a50 }), x, 3.2, z, .18, .24, .25, 8); P.toru(K.mat(0xfff6d8, { emissive: 0x8a7a50 }), x, 3.45, z, .24, .05, .2, 8); K.ring(x, z, .2, 0, 3); }
      P.lopp();
      K.takista(-27.2, -3, -10.5, -2.2, 6.3, 9.85); K.takista(7.3, -3, -10.5, 28.65, 10, 9.85); K.takista(-2.2, -3, -13, 7.3, 10, 9.85); K.takista(17.8, -3, -14.9, 27.6, 9, -10.5);
      K.ring(-26.7, 8.9, 2.65, -3, 11); K.ring(27.5, -13.4, 2.2, -3, 11); K.ring(26.2, 8.4, 2.45, -3, 11); K.takista(28.65, -3, -7.1, 31.7, 2.3, 4.6);
      K.takista(-1.6, -1, 9.85, .9, 5.4, 12.95); K.takista(4.2, -1, 9.85, 6.7, 5.4, 12.95); K.takista(.9, 5.2, 9.85, 4.2, 6.3, 12.8);
      K.pind(.9, 9.85, 4.2, 13.1, .03);
      K.uks(2.55, 10.25, 0, { to: 'hall', label: 'Astu lossi', w: 2.2 });
      K.inimene({ x: -3.4, z: 14.2, a: .35, nimi: 'aednik Juhan', pose: 'seisab', jutt: ['muru peal ei istu', 'kuppel on parempoolne. vaata üles', 'šotimaa? ei, see on siinsamas', 'kakskümmend korstnat ja kõik tahmavad'], look: { top: 0x4a5a32, hair: 0x9a9a92, age: 60 } });
      tegu(K, 'loe', -9, 17, 'Loe torne', () => { mina(K, kord(K, 'torn', ['üks ümmargune, üks kupliga. ja need väikesed', 'üksteist. ei, kaksteist', 'kaotasin järje'])); kord1(K, 'loetud', 30, 'lugesid torne'); }, { r: 2 });
      let paev = -1; K.tick(() => { const d = World.paevas ?? 1; if (Math.abs(d - paev) > .01) { paev = d; if (!K.G?.P?.f) MA.emissiveIntensity = .06 + (1 - d) * .45; } });
    },
    kauge(K) { World.ground(139862, 87767); const P = Pliiats(K); kaugkuju(P); P.lopp(); },
    sees: {
      hall: { valgus: { taevas: 0xfff0d8, maa: 0x7a6248 }, tee(K) {
        pildid(K); MA.emissiveIntensity = .4; const P = Pliiats(K);
        tuba(K, P, -5, -3, 10, 9.4, 4.4, { sein: 0xd9c9a4 }); vaip(P, 1, -1, 4.1, 8.6);
        uksPilt(P, 2.55, 9.4, PI); uksPilt(P, -5, 3, H2); uksPilt(P, 10, 3, -H2, 1.4, 2.4); uksPilt(P, -2, -3, 0, 1.5, 2.6);
        for (let i = 0; i < 9; i++) { P.kast(PUU, 4.4, 0, -1.2 - i * .2, 7.8, .28 + i * .26, -1 - i * .2); P.kast(0x7a1f2a, 5.2, .28 + i * .26, -1.2 - i * .2, 7, .3 + i * .26, -1 - i * .2); }
        for (const x of [4.4, 7.8]) { P.kast(PUU, x - .1, 0, -1.05, x + .1, 1.35, -.85); P.toru(KULD, x, 1.35, -.95, .14, .02, .18, 6); } P.kast(0x8a1a28, 4.4, 1, -.98, 7.8, 1.08, -.92); K.takista(4.3, 0, -3, 7.9, 2.5, -.85);
        for (const x of [-.2, 5.3]) { const z = 8.8; P.kast(0x3a2a1c, x - .4, 0, z - .35, x + .4, .25, z + .35); for (const i of [-.14, .14]) P.toru(0xa8b0b8, x + i, .25, z, .1, .12, .8, 7); P.toru(0xb8c0c8, x, 1.05, z, .22, .3, .65, 8); P.toru(0xa8b0b8, x, 1.75, z, .16, .18, .3, 8); P.toru(0xb8c0c8, x, 2.05, z, .18, .03, .2, 8); P.toru(0x8a1a28, x, 2.2, z, .05, .09, .3, 6); for (const i of [-.34, .34]) P.kast(0xa8b0b8, x + i - .07, 1, z - .08, x + i + .07, 1.66, z + .08); P.kast(PUU, x + .42, 0, z - .03, x + .48, 2.5, z + .03); P.toru(0xc8ccd0, x + .45, 2.5, z, .1, 0, .35, 4); K.ring(x, z, .45, 0, 2.3); }
        P.kast(PUU, 6.8, 2.5, 9.3, 8.4, 3.2, 9.4); P.kast(0x8a5a32, 7.4, 2.5, 9, 7.8, 3.05, 9.32); for (const s of [-1, 1]) for (let i = 0; i < 4; i++) P.kast(0xd8c8a0, 7.6 + s * (.15 + i * .2) - .05, 3 + i * .14, 9.1, 7.6 + s * (.15 + i * .2) + .05, 3.5 + i * .2, 9.2);
        maal(P, 8.5, 1.7, -3, 0, 1); maal(P, 1.2, 1.7, -3, 0, 0, 1.5); maal(P, -5, 1.7, -.6, H2, 2); maal(P, 10, 1.7, -.6, -H2, 0);
        P.kast(PUU, -4, 0, 6, -2, 1.02, 6.7); P.kast(0x3a2414, -4.1, 1.02, 5.95, -1.9, 1.1, 6.75); P.kast(0xf2ead4, -3.3, 1.1, 6.2, -2.7, 1.14, 6.55); P.kast(KULD, -2.4, 1.1, 6.3, -2.2, 1.24, 6.5); K.takista(-4.1, 0, 5.95, -1.9, 1.2, 6.75);
        lyhter(K, P, 2.55, 3, 3, 4.4); K.valgus(2.55, 3, 3, 0xffd9a0, 9, 16); P.lopp();
        const t = K.inimene({ x: -3, z: 7.6, a: PI, nimi: 'uksehoidja Elmar', pose: 'seisab', jutt: ['jalad puhtaks, härrad', 'keldris seisavad vahakujud', 'suur saal on vasakul käel', 'rõdule saab tagumisest uksest'], look: { top: 0x1a1a20, hair: 0xc0bcb4, age: 64 } });
        K.uks(2.55, 9.4, PI, { to: null, label: 'Mine õue', w: 1.7 }); K.uks(-5, 3, H2, { to: 'saal', label: 'Mine suurde saali' }); K.uks(10, 3, -H2, { to: 'kelder', label: 'Mine vahakujude keldrisse' }); K.uks(-2, -3, 0, { to: 'rodu', label: 'Mine rõdule' });
        tegu(K, 'raamat', -3, 5.3, 'Kirjuta külalisraamatusse', () => { heli(K, 'paper'); mina(K, kord(K, 'kri', ['olin siin. kõik ilus', 'parun, helista mulle', 'vein võiks tugevam olla'])); kord1(K, 'kirjas', 40, 'kirjutasid raamatusse'); utle(K, t, 'ilus käekiri. nagu kanal'); });
        tegu(K, 'turvis', -.2, 7.9, 'Koputa turvisele', () => { heli(K, 'bonk'); mina(K, kord(K, 'kop', ['kõmiseb. tühi', 'keegi koputas vastu', 'mõõduline nagu mulle'])); });
        tegu(K, 'sarved', 7.6, 8.3, 'Vaata sarvi', () => mina(K, kord(K, 'sarv', ['põder, kes ei vaadanud ette', 'hea koht mütsile', 'vaatab mind'])));
        tegu(K, 'trepp', 6.1, -.3, 'Uuri treppi', () => utle(K, t, kord(K, 'trp', ['köie taha ei lähe', 'see trepp on vanem kui su auto', 'üles viib ainult rõdu uks'])));
        K.iste(8.9, 6, -H2, { h: .46 }); K.asi('tool', 8.9, 6, -H2); K.asi('lill', -4.3, -2.3, 0);
      } },
      saal: { valgus: { taevas: 0xfff2dc, maa: 0x7a6248 }, tee(K) {
        pildid(K); MA.emissiveIntensity = .4; const P = Pliiats(K), MARM = 0xd8d2c8;
        tuba(K, P, -23, -9.8, -5, 9.2, 4.8, { sein: 0x8e2f36, panel: 0x4a2c18, tala: 0xe2d6bc }); vaip(P, -20, -4, -10, 3);
        uksPilt(P, -5, 3, -H2);
        for (const z of [-6.5, -2.5, 1.5, 5.5]) { P.plaat(KOOR, -23, .95, z, H2, 1.6, 3, null, .06); P.plaat(MA, -23, 1.1, z, H2, 1.3, 2.7, C.aken, .09); for (const s of [-1, 1]) P.kast(0xc9a45a, -22.9, .8, z + s * 1 - .22, -22.75, 4.1, z + s * 1 + .22); P.kast(KULD, -22.95, 4.1, z - 1.35, -22.7, 4.25, z + 1.35); }
        for (const x of [-19, -14, -9]) maal(P, x, 1.9, 9.2, PI, x == -19 ? 1 : x == -14 ? 2 : 0);
        P.kast(MARM, -15.6, 0, -9.8, -14.9, 1.5, -9); P.kast(MARM, -13.1, 0, -9.8, -12.4, 1.5, -9); P.kast(MARM, -15.8, 1.5, -9.8, -12.2, 1.85, -8.8); P.kast(0x141010, -14.9, 0, -9.78, -13.1, 1.5, -9.7); P.kast(0x4a3a30, -14.9, 0, -9.7, -13.1, .1, -9); for (const x of [-14.5, -14, -13.5]) P.kast(PUU, x - .08, .1, -9.6, x + .08, .26, -9.1);
        P.plaat(MA, -14, 2.2, -9.8, 0, 1.4, 1.85, C.portree[1], .1); for (const x of [-15.3, -12.7]) { P.toru(KULD, x, 1.85, -9.3, .14, .05, .45, 6); P.toru(K.mat(0xfff0b8, { emissive: 0xffd070 }), x, 2.3, -9.3, .06, 0, .18, 5); }
        K.takista(-15.8, 0, -9.8, -12.2, 2, -8.8);
        P.kast(0x141416, -9, .72, -8.6, -6.6, 1.05, -7); P.kast(0x141416, -8.4, .72, -9.3, -6.6, 1.05, -8.6); P.kast(0xf4f2ea, -8.9, .8, -7, -6.7, .86, -6.75); for (let i = 0; i < 9; i++) P.kast(0x101012, -8.75 + i * .23, .86, -7, -8.65 + i * .23, .89, -6.85); for (const [x, z] of [[-8.8, -7.2], [-6.8, -7.2], [-7.4, -9.1]]) P.kast(0x141416, x - .07, 0, z - .07, x + .07, .72, z + .07); P.nel(0x222226, [-9, 1.08, -7.1], [-6.6, 1.08, -7.1], [-6.6, 2, -8.9], [-8.4, 2, -8.9]); P.kast(PUU, -8.2, 0, -6.2, -7.4, .48, -5.75);
        K.takista(-9, 0, -9.3, -6.6, 1.1, -6.75);
        P.kast(PUU, -17, .72, -1.4, -11, .8, .4); P.kast(0xf2eee2, -17.05, .8, -1.45, -10.95, .83, .45); P.kast(0x8a1a28, -16.9, .83, -.7, -11.1, .84, -.3); for (const x of [-16.7, -11.3]) for (const z of [-1.1, .1]) P.kast(PUU, x - .08, 0, z - .08, x + .08, .72, z + .08);
        for (let i = 0; i < 5; i++) { const x = -16.2 + i * 1.3; for (const z of [-1.05, .05]) { P.toru(0xfcfaf4, x, .83, z, .19, .19, .02, 8); P.toru(0x9a2030, x + .3, .95, z, .03, .06, .1, 6); P.toru(0xe0e8f0, x + .3, .83, z, .05, .01, .12, 5); } }
        for (const x of [-15.5, -12.5]) { P.toru(KULD, x, .83, -.5, .14, .04, .4, 6); for (const i of [-.14, 0, .14]) { P.toru(VALGE, x + i, 1.2, -.5, .025, .025, .22, 4); P.toru(K.mat(0xfff0b8, { emissive: 0xffd070 }), x + i, 1.42, -.5, .04, 0, .1, 4); } }
        P.toru(0xa85a22, -14, .83, -.5, .3, .38, .1, 10); P.toru(0x8a4418, -14, .93, -.5, .28, .1, .24, 10);
        K.takista(-17.05, 0, -1.45, -10.95, .9, .45);
        lyhter(K, P, -14, 3.3, -.5, 4.8); lyhter(K, P, -14, 3.6, 5.5, 4.8); K.valgus(-14, 3.2, -.5, 0xffd9a0, 10, 18); K.valgus(-14, 1.2, -8.2, 0xff8a3a, 5, 8); P.lopp(); tuli(K, -14, .25, -9.35);
        for (let i = 0; i < 4; i++) { const x = -15.9 + i * 1.3; for (const [z, a] of [[-2.1, 0], [1.1, PI]]) { K.asi('tool', x, z, a, { col: 0x6a2028 }); K.iste(x, z, a, { h: .46 }); } }
        const h = K.inimene({ x: -9, z: 2.5, a: -H2, nimi: 'majahärra', pose: 'seisab', jutt: ['tere tulemast minu vaesesse majja', 'kakssada tuba. ühtki ei leia', 'kamin sööb metsa ära', 'tantsige, parkett kannatab'], look: { top: 0x22304a, hair: 0x6a4a2a, age: 48 } });
        const d = K.inimene({ x: -17.5, z: 6, a: 2.4, nimi: 'proua Adele', pose: 'seisab', jutt: ['šotimaal käisime. tegime samasuguse', 'kas te valssi oskate v', 'ärge lööge klaasi katki'], look: { top: 0x6a3a6a, hair: 0xd8c090, age: 52 } });
        K.uks(-5, 3, -H2, { to: 'hall', label: 'Mine esikusse' });
        tegu(K, 'vein', -10.2, -.5, 'Joo mõisaveini (4 €)', () => { if (!K.G.maksa(4)) return utle(K, h, 'raha pole, joo vett'); heli(K, 'gulp'); K.G.S.drunk = Math.min(100, (K.G.S.drunk || 0) + 12); K.G.add(40, 'jõid mõisaveini'); utle(K, h, kord(K, 'vn', ['aasta 1885. või eile', 'härrasmees joob väikse sõrmega', 'pudel oli tolmune, järelikult hea'])); });
        tegu(K, 'kook', -14, 1.9, 'Söö mõisakooki', () => { heli(K, 'gulp'); mina(K, kord(K, 'kk', ['magus nagu parunielu', 'teine tükk ka', 'kolmas on juba häbi'])); kord1(K, 'kooki', 30, 'sõid mõisakooki'); }, { r: 1.3 });
        tegu(K, 'kamin', -14, -8, 'Soojenda käsi', () => { heli(K, 'fire'); mina(K, kord(K, 'km', ['oh. nagu saunas', 'kulm kõrbes ära', 'siia jääks magama'])); });
        tegu(K, 'klaver', -7.8, -5.4, 'Mängi klaverit', () => { heli(K, 'choir'); mina(K, kord(K, 'kl', ['ainult üks sõrm, aga tundega', 'see oli peaaegu lugu', 'mustad klahvid on raskemad'])); utle(K, d, 'aitäh. aitab küll'); kord1(K, 'mangis', 40, 'mängisid klaverit'); });
        tegu(K, 'valss', -14, 5.5, 'Tantsi valssi', () => { K.G.cheer?.(K.G.P); heli(K, 'cash'); utle(K, d, kord(K, 'vs', ['üks kaks kolm. ei, teine jalg', 'te tallate mu jalal', 'juba parem. natuke'])); kord1(K, 'tantsis', 50, 'tantsisid mõisasaalis'); }, { r: 2.2 });
        tegu(K, 'aken', -21.8, 1.5, 'Vaata aknast', () => mina(K, kord(K, 'ak', ['park. ja järv kuskil seal', 'keegi niidab veel', 'peipsi on sealpool'])));
      } },
      kelder: { valgus: { taevas: 0xfff0da, maa: 0x74624e }, tee(K) {
        pildid(K); MA.emissiveIntensity = .3; const P = Pliiats(K), V = 0x8a4a34;
        tuba(K, P, 10, -9.8, 27, 9.2, 3.2, { sein: 0xb9a890, panel: V, porand: 0, lagi: 0x9a5a40, tala: V });
        P.nel(0x8a7e70, [10, 0, 9.2], [27, 0, 9.2], [27, 0, -9.8], [10, 0, -9.8]); for (let x = 11; x < 27; x += 1.6) P.nel(0x776c60, [x, .006, 9.2], [x + .05, .006, 9.2], [x + .05, .006, -9.8], [x, .006, -9.8]);
        uksPilt(P, 10, 3, H2, 1.4, 2.4);
        for (const x of [14.5, 22.5]) for (const z of [-1.5]) { P.toru(V, x, 0, z, .45, .4, 2.4, 8); P.toru(0x9a5a40, x, 2.4, z, .4, .9, .8, 8); K.ring(x, z, .5, 0, 3); }
        P.kast(0x8a3a2a, 22.6, 0, -9.8, 26.4, 1, -8.6); P.kast(0x2a2a2e, 22.6, 1, -9.8, 26.4, 1.1, -8.6); P.kast(0x8a3a2a, 23.6, 1.9, -9.8, 25.4, 3.2, -9.2); P.kast(0x120c0a, 23.4, .2, -8.62, 24.4, .7, -8.58); K.takista(22.6, 0, -9.8, 26.4, 1.2, -8.6);
        for (const x of [23.2, 24.5, 25.8]) P.toru(0xc0703a, x, 1.1, -9.2, .26, .3, .34, 8);
        P.kast(0x8d6b48, 17.6, .8, -9.5, 21, .9, -8.5); for (const x of [17.8, 20.8]) P.kast(0x6a4a2c, x - .08, 0, -9.3, x + .08, .8, -8.7); for (let i = 0; i < 4; i++) P.toru(i % 2 ? 0xc0703a : 0xd8b060, 18.1 + i * .8, .9, -9, .2, .13, .2 + i % 3 * .1, 8); K.takista(17.6, 0, -9.5, 21, 1, -8.5);
        P.toru(0x7a5a3a, 12.6, 0, 7.3, .6, .75, .7, 10); P.toru(0xa8c8d8, 12.6, .7, 7.3, .66, .66, .03, 10); K.ring(12.6, 7.3, .75, 0, 1);
        for (let i = 0; i < 3; i++) P.kast(0xf0ece0, 16.6 + i * .7, 1.1, 8.9, 17.1 + i * .7, 2.1, 8.96); P.kast(0x6a4a2c, 16.4, 2.1, 8.85, 18.8, 2.16, 9);
        for (const [id, x, z, a, o] of KUJUD) if (id != 'toaneiu') { vaha(P, x, z, a, o); K.ring(x, z, .55, 0, 2.2); }
        K.valgus(18, 2.6, -3, 0xffb868, 9, 14); K.valgus(20, 2.6, 5, 0xffb868, 7, 12);
        const L = K.mat(0xfff0b8, { emissive: 0xffd070 }); for (const [x, z] of [[10.15, -5], [26.85, -1], [18, 9.05], [13, -9.65]]) { P.kast(0x2a2420, x - .1, 1.8, z - .1, x + .1, 1.9, z + .1); P.toru(L, x, 1.9, z, .08, .05, .25, 6); }
        P.lopp();
        const [, tx, tz, ta, to] = KUJUD[1], g = new T.Group(), Q = Pliiats(K); vaha(Q, 0, 0, 0, to); Q.lopp(g); g.position.set(tx, 0, tz); g.rotation.y = ta; K.g.add(K.lahti(g)); K.ring(tx, tz, .55, 0, 2.2);
        K.tick(dt => { const p = K.G.P, q = p.f ? null : g.getWorldPosition(new T.Vector3()); if (!q || !K.o.ellu) return; const w = Math.atan2(p.p.x - q.x, p.p.z - q.z), now = g.getWorldQuaternion(new T.Quaternion()), y = new T.Euler().setFromQuaternion(now, 'YXZ').y; g.rotation.y += Math.atan2(Math.sin(w - y), Math.cos(w - y)) * Math.min(1, dt * .5); });
        const v = K.inimene({ x: 12.2, z: -.6, a: .9, nimi: 'keldrivaht Helve', pose: 'seisab', jutt: ['kujud on vahast. enamik', 'ära näpi, sulavad', 'öösel loen nad üle', 'üks neist liigub. ma ei ütle milline'], look: { top: 0x3a3a44, hair: 0x8a7a6a, age: 57 } });
        K.uks(10, 3, H2, { to: 'hall', label: 'Mine üles esikusse' });
        for (const [id, x, z, a, , lood] of KUJUD) tegu(K, id, x + Math.sin(a) * 1.15, z + Math.cos(a) * 1.15, `Uuri kuju: ${id == 'ylemteener' ? 'ülemteener' : id}`, () => { mina(K, kord(K, id, lood)); const n = K.o.vaadatud = K.o.vaadatud || {}; n[id] = 1; if (Object.keys(n).length == KUJUD.length) kord1(K, 'koik', 80, 'vaatasid kõik vahakujud üle'); if (id == 'toaneiu') { K.o.ellu = 1; K.G.hiljem(2.5, () => utle(K, v, 'näed, vaatab sind')); } }, { r: 1.2 });
        tegu(K, 'nupi', 13.6, -4.2, 'Torgi ülemteenrit', () => { heli(K, 'bonk'); utle(K, v, kord(K, 'tg', ['ÄRA NÄPI', 'sõrmejälg jääb igaveseks', 'järgmine kord jääd siia'])); }, { r: 1.2 });
        tegu(K, 'kujuks', 17.5, 3.5, 'Seisa vahakujuks', () => { poos(K, 17.5, 3.5, 0, 0, m => { m.body.position.y = .86; }); utle(K, v, 'oi, uus eksponaat'); K.G.hiljem(3, () => { if (K.G.P.sc === seis) { utle(K, v, 'see paistab päris nagu loll'); kord1(K, 'vahaks', 60, 'olid vahakuju'); } }); });
        tegu(K, 'liigu', 17.5, 3.5, 'Liiguta end', () => { K.G.P.sc = null; utle(K, v, 'AI. jumal hoidku'); }, { sc: 1, r: 3 });
      } },
      rodu: { h: 14, valis: true, auk: false, tee(K) {
        pildid(K); const P = Pliiats(K); kere(K, P); veranda(P); P.lopp(); const y = 6.3; K.pind(-1.3, 10.05, 6.4, 12.55, y);
        K.takista(-1.6, y, 9.6, 6.7, y + 3, 10.05); K.takista(-1.6, y, 12.55, 6.7, y + 1.2, 12.95); K.takista(-1.7, y, 10, -1.3, y + 1.2, 12.6); K.takista(6.4, y, 10, 6.8, y + 1.2, 12.6); K.takista(-1.3, y, 11.7, -.2, y + 1.2, 12.6); K.takista(5.3, y, 11.7, 6.4, y + 1.2, 12.6);
        K.uks(2.55, 9.95, 0, { to: 'hall', label: 'Mine tuppa', y, w: 1.5 });
        tegu(K, 'lehvita', 2.55, 11.9, 'Lehvita rahvale', () => { K.G.cheer?.(K.G.P); mina(K, kord(K, 'lh', ['TERVITUSED, ALAMAD', 'all on ainult muru', 'aednik ei lehvitanud vastu'])); kord1(K, 'lehvitas', 50, 'lehvitasid lossi rõdult'); }, { y, r: 1.2 });
        tegu(K, 'muru', .2, 11.2, 'Vaata parki', () => mina(K, kord(K, 'pk', ['siit paistab kogu valdus', 'muru on nagu vaip', 'Opel paistab väike'])), { y, r: 1.2 });
      } }
    }
  });
}
