// St Paul's church on Riia hill in Tartu: dark red brick art nouveau by Saarinen, a steep tiled roof, tall narrow windows and a massive square tower with a copper cap; inside a white vault, concrete galleries, the organ, the marble Christ and a look-out up in the tower. Frame: a spot in the nave, +z to Riia street.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, TAU = PI * 2;
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    const sein = (m, x0, z0, x1, z1, y0, y1, u) => nel(m, [x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0], u);
    return {
      kolm, nel, sein,
      kast(m, x0, y0, z0, x1, y1, z1) { sein(m, x0, z1, x1, z1, y0, y1); sein(m, x1, z0, x0, z0, y0, y1); sein(m, x1, z1, x1, z0, y0, y1); sein(m, x0, z0, x0, z1, y0, y1); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      lagi(m, x0, z0, x1, z1, y) { nel(m, [x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]); },
      porand(m, x0, z0, x1, z1, y, u) { nel(m, [x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0], u); },
      silt(m, x, y, z, w, h, a, u) { const c = Math.cos(a) * w / 2, s = -Math.sin(a) * w / 2; sein(m, x - c, z - s, x + c, z + s, y, y + h, u); },
      toru(m, x, y, z, r0, r1, h, n = 8, a0 = 0) { for (let i = 0; i < n; i++) { const a = a0 + i / n * TAU, b = a0 + (i + 1) / n * TAU, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } },
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } B.clear(); }
    };
  };
  const uv = (x, y, w, h) => [[x / 512, 1 - (y + h) / 512], [(x + w) / 512, 1 - (y + h) / 512], [(x + w) / 512, 1 - y / 512], [x / 512, 1 - y / 512]];
  const atlas = (K, joon) => { const m = K.tex(512, 512, g => { const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, t = (x, y, w, q, z, c) => { g.fillStyle = c; g.font = `bold ${z}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, x, y, w); }; F('#fff', 0, 0, 512, 512); joon(g, F, t); }); m.emissive = new T.Color(0xffffff); m.emissiveMap = m.map; m.emissiveIntensity = .12; return m; };
  const mine = (K, t, s = 2.4) => K.G.say(K.G.P, t, s), punkt = (K, n, t) => K.G.add(n, t), heli = (K, n) => K.G.fx?.(n), hiljem = (K, s, f) => K.G.hiljem(s, f);
  const tuba = (K, P, x0, z0, x1, z1, y, h, sm, pm, lm) => {
    K.pind(x0, z0, x1, z1, y); P.porand(pm, x0, z0, x1, z1, y); if (lm != null) P.lagi(lm, x0, z0, x1, z1, y + h);
    P.sein(sm, x0, z0, x1, z0, y, y + h); P.sein(sm, x1, z1, x0, z1, y, y + h); P.sein(sm, x0, z1, x0, z0, y, y + h); P.sein(sm, x1, z0, x1, z1, y, y + h);
    K.takista(x0 - .4, y - 1, z0 - .4, x1 + .4, y + h, z0); K.takista(x0 - .4, y - 1, z1, x1 + .4, y + h, z1 + .4); K.takista(x0 - .4, y - 1, z0, x0, y + h, z1); K.takista(x1, y - 1, z0, x1 + .4, y + h, z1);
  };
  const hulknurk = (K, P, J, y0, y1, sein, seinad = true) => {
    let A = 0; for (let i = 0; i < J.length; i++) { const [x0, z0] = J[i], [x1, z1] = J[(i + 1) % J.length]; A += x0 * z1 - x1 * z0; }
    for (let i = 0; i < J.length; i++) { let a = J[i], b = J[(i + 1) % J.length]; if (A > 0) [a, b] = [b, a]; sein(a, b, Math.hypot(b[0] - a[0], b[1] - a[1]), i); if (seinad) K.kastR((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.atan2(-(b[1] - a[1]), b[0] - a[0]), Math.hypot(b[0] - a[0], b[1] - a[1]) / 2, .2, y0, y1, null); }
  };
  const katus = (P, J, y, m) => { for (const t of T.ShapeUtils.triangulateShape(J.map(p => new T.Vector2(p[0], p[1])), [])) { let [a, b, c] = t.map(i => [J[i][0], y, J[i][1]]); if ((b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]) < 0) [b, c] = [c, b]; P.kolm(m, a, b, c); } };
  const maapind = (K, x, z) => World.ground(...K.linna(x, z)) - K.g.position.y;
  let MT;
  const pildid = K => MT ||= atlas(K, (g, F, t) => {
    F('#a4503c', 0, 0, 256, 256); for (let j = 0; j < 32; j++) { F('#6e3024', 0, j * 8, 256, 1.6); for (let i = 0; i < 9; i++) { F('#6e3024', i * 30 + (j % 2) * 15, j * 8, 1.6, 8); if ((i * 7 + j * 3) % 5 == 0) F('#8a3c2c', i * 30 + (j % 2) * 15 + 2, j * 8 + 2, 26, 6); if ((i + j * 5) % 7 == 0) F('#b86048', i * 30 + (j % 2) * 15 + 2, j * 8 + 2, 26, 6); } }
    F('#d8d0c0', 256, 0, 64, 256); F('#2a3646', 264, 8, 48, 240); g.fillStyle = '#5a7088'; for (let j = 0; j < 14; j++) for (let i = 0; i < 3; i++) if ((i + j) % 2) g.fillRect(266 + i * 16, 12 + j * 17, 12, 14); F('#c8c0b0', 286, 8, 3, 240);
    F('#6a3a22', 320, 0, 128, 192); F('#8a5232', 328, 8, 52, 176); F('#8a5232', 388, 8, 52, 176); for (let j = 0; j < 4; j++) for (const x of [338, 398]) F('#52290f', x, 24 + j * 40, 32, 26); F('#e0b860', 374, 100, 6, 18); F('#e0b860', 388, 100, 6, 18);
    F('#f0ead8', 448, 0, 64, 64); g.fillStyle = '#222'; g.beginPath(); g.arc(480, 32, 29, 0, 7); g.fill(); g.fillStyle = '#f0ead8'; g.beginPath(); g.arc(480, 32, 25, 0, 7); g.fill(); F('#222', 478, 12, 4, 22); F('#222', 478, 30, 16, 4);
    F('#8a3a2c', 0, 256, 256, 256); for (let j = 0; j < 16; j++) { F('#6a281c', 0, 256 + j * 16, 256, 4); for (let i = 0; i < 16; i++) F('#a04a34', i * 16 + (j % 2) * 8, 262 + j * 16, 11, 8); }
    F('#efe8d8', 256, 256, 256, 64); t(384, 290, 240, 'PAULUSE KIRIK', 30, '#4a2a18');
    F('#3a2a20', 256, 320, 128, 96); t(320, 340, 120, 'LAULUD', 22, '#e8dcb0'); ['41', '175', '302'].forEach((q, i) => t(320, 366 + i * 20, 100, q, 22, '#fff'));
  });
  const U = { tellis: uv(2, 2, 252, 252), aken: uv(258, 2, 60, 252), uks: uv(320, 0, 128, 192), kell: uv(448, 0, 64, 64), katus: uv(2, 258, 252, 252), silt: uv(256, 256, 256, 64), laul: uv(256, 320, 128, 96) };
  const tel = (P, a, b, y0, y1, s = 3) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / s)), ny = Math.max(1, Math.round((y1 - y0) / s)); for (let i = 0; i < n; i++) for (let j = 0; j < ny; j++) { const f = t => [a[0] + (b[0] - a[0]) * t / n, a[1] + (b[1] - a[1]) * t / n]; P.sein(MT, ...f(i), ...f(i + 1), y0 + (y1 - y0) * j / ny, y0 + (y1 - y0) * (j + 1) / ny, U.tellis); } };
  const karp = (K, P, x0, z0, x1, z1, y0, y1, koll = true) => { for (const [a, b] of [[[x0, z1], [x1, z1]], [[x1, z0], [x0, z0]], [[x1, z1], [x1, z0]], [[x0, z0], [x0, z1]]]) tel(P, a, b, y0, y1); if (koll) K.takista(x0, y0, z0, x1, y1, z1); };
  const viil = (P, x0, z0, x1, z1, y, h, pikk) => {
    const m = (a, b, c, d) => P.nel(MT, a, b, c, d, U.katus), xm = (x0 + x1) / 2, zm = (z0 + z1) / 2;
    if (pikk) { m([x0, y, z1], [x0, y, z0], [xm, y + h, z0], [xm, y + h, z1]); m([x1, y, z0], [x1, y, z1], [xm, y + h, z1], [xm, y + h, z0]); for (const [z, a, b] of [[z1, x0, x1], [z0, x1, x0]]) P.kolm(0x9a4a38, [a, y, z], [b, y, z], [xm, y + h, z]); }
    else { m([x0, y, z1], [x1, y, z1], [x1, y + h, zm], [x0, y + h, zm]); m([x1, y, z0], [x0, y, z0], [x0, y + h, zm], [x1, y + h, zm]); for (const [x, a, b] of [[x1, z1, z0], [x0, z0, z1]]) P.kolm(0x9a4a38, [x, y, a], [x, y, b], [x, y + h, zm]); }
  };
  const TX = -13, TZ = 23, VASK = 0x7a5238;
  const kere = (K, P, lahe) => {
    karp(K, P, -5.7, -3, 17.2, 16.6, -2, 13, lahe); karp(K, P, -12.6, -24.6, 24.4, -3, -2, 12, lahe); karp(K, P, -21, 6, -5.7, 16, -2, 9, lahe);
    viil(P, -6.2, -4, 17.7, 17.1, 13, 10, true); viil(P, -13.1, -25.1, 24.9, -2.6, 12, 8, false); viil(P, -21.5, 5.6, -5.7, 16, 9, 4, false);
    karp(K, P, -20, 16, -6, 30, -2, 30, lahe);
    P.kast(0xd8d0c0, -20.4, 29.6, 15.6, -5.6, 30.2, 30.4);
    for (const x of [-19.6, -14.4, -12.8, -7.6]) for (const z of [16.4, 29.6]) P.kast(0x9a4a38, x - .5, 30.2, z - .5, x + .5, 35, z + .5);
    for (const z of [21.4, 24.6]) for (const x of [-19.6, -6.4]) P.kast(0x9a4a38, x - .4, 30.2, z - .5, x + .4, 35, z + .5);
    P.kast(0xd8d0c0, -20.4, 35, 15.6, -5.6, 35.8, 30.4);
    P.toru(VASK, TX, 35.8, TZ, 9.6, 6.2, 2.2, 8, PI / 8); P.toru(VASK, TX, 38, TZ, 6.2, 5.6, 2.6, 8, PI / 8); P.toru(0x8e6242, TX, 40.6, TZ, 6, 3.4, 2.4, 8, PI / 8); P.toru(VASK, TX, 43, TZ, 3.4, 1.4, 2.4, 8, PI / 8); P.toru(0x8e6242, TX, 45.4, TZ, 1, .8, 1.6, 8); P.toru(VASK, TX, 47, TZ, .7, 0, 3.4, 8);
    P.kast(0xd8b040, TX - .08, 50, TZ - .08, TX + .08, 52.4, TZ + .08); P.kast(0xd8b040, TX - .6, 51.4, TZ - .06, TX + .6, 51.6, TZ + .06);
    for (const [x, z, a] of [[TX, 30.45, 0], [TX, 15.55, PI], [-20.45, TZ, -H2], [-5.55, TZ, H2]]) P.silt(MT, x, 26, z, 2.6, 2.6, a, U.kell);
  };
  const aken = (P, x, z, a, y0 = 2.5, h = 8, w = 1.2) => P.silt(MT, x, y0, z, w, h, a, U.aken);
  Koht({
    id: 'tartu_pauluse', nimi: 'Pauluse kirik', x: 116866, z: 114647, a: .7156, r: 40, kaugus: 800, etak: [716185], takso: [116893, 114685, 2.27],
    valis(K) {
      pildid(K); const P = Pliiats(K); kere(K, P, 1);
      for (const x of [-2.5, .5, 12, 15]) aken(P, x, 16.67, 0);
      for (const x of [4.4, 6.4, 8.4]) aken(P, x, 16.67, 0, 6, 9, 1.3);
      for (let z = 0; z < 15; z += 3.4) { aken(P, -5.77, z - .5, -H2, 9.3, 3.4, .9); aken(P, 17.27, z, H2); }
      for (const x of [-10, -7, 19, 22]) { aken(P, x, -2.93, 0); aken(P, x, -24.67, PI); }
      for (const z of [-20, -16.5, -13, -9.5, -6]) { aken(P, -12.67, z, -H2); aken(P, 24.47, z, H2); }
      for (const x of [2, 6, 10]) aken(P, x, -24.67, PI, 3, 9);
      for (const z of [19, 23, 27]) { aken(P, -20.07, z, -H2, 8, 12, 1.1); aken(P, -5.93, z, H2, 14, 8, 1.1); }
      for (const x of [-17, -9]) aken(P, x, 30.07, 0, 8, 12, 1.1);
      for (let i = 0; i < 4; i++) P.toru(0xd8d0c0, 6.4, 0, 16.3, 3.3 - i * .1, 3.3 - i * .1, .12 + i * .02, 8);
      const u = maapind(K, 6.4, 17.6);
      P.kast(0xd8d0c0, 3.6, u - .5, 16.6, 4.4, u + 4.6, 17.3); P.kast(0xd8d0c0, 8.4, u - .5, 16.6, 9.2, u + 4.6, 17.3);
      for (let i = 0; i < 8; i++) { const a = i / 8 * PI, b = (i + 1) / 8 * PI, q = (r, t, z) => [6.4 - Math.cos(t) * r, u + 3.4 + Math.sin(t) * r, z]; P.nel(0xd8d0c0, q(2, a, 17.3), q(2, b, 17.3), q(2.8, b, 17.3), q(2.8, a, 17.3)); }
      P.silt(MT, 6.4, u, 16.68, 4, 5, 0, U.uks); P.silt(MT, 6.4, u + 6.4, 17.34, 5, 1.25, 0, U.silt);
      for (let i = 0; i < 2; i++) P.kast(0xb8b0a4, 2.8, u - .5, 16.6, 10, u + .16 - i * .08, 18.2 + i * .5);
      P.silt(MT, TX, maapind(K, TX, 30.8), 30.07, 2.6, 4, 0, U.uks);
      P.lopp();
      K.uks(6.4, 17, 0, { to: 'saal', label: 'Mine kirikusse', y: u, w: 3.6 });
      K.uks(TX, 30.2, 0, { to: 'torn', label: 'Mine torni', y: maapind(K, TX, 30.8), w: 2.6 });
      K.inimene({ x: 12, z: 20, y: maapind(K, 12, 20), a: -.5, nimi: 'kellamees', pose: 'seisab', jutt: ['torni trepp on pikk', 'kell käib õigesti, peaaegu', 'punane tellis, sada aastat', 'tasa, palve käib'], look: { top: 0x3a3f46, age: 63 } });
      K.tegu({ id: 'torn_vaata', x: -13, z: 33, y: maapind(K, -13, 33), r: 2, label: 'Vaata torni', fn: () => { mine(K, K.pick(['kael jääb kangeks', 'päris kõrge poiss', 'vask läigib kenasti'])); if (!K.o.torn) { K.o.torn = 1; punkt(K, 15, 'vahtisid Pauluse torni'); } } });
    },
    kauge(K) { pildid(K); const P = Pliiats(K); kere(K, P, 0); P.lopp(); },
    sees: {
      saal: { h: 13, valgus: { taevas: 0xffffff, maa: 0x9a8a7a }, tee(K) {
        pildid(K); const P = Pliiats(K), o = K.o, x0 = -4.6, x1 = 16, z0 = -22, z1 = 15.6, cx = 5.7, HALL = 0xb8b4aa, VALGE = 0xeeeae0;
        tuba(K, P, x0, z0, x1, z1, 0, 7.5, VALGE, 0x8a7a68, null);
        P.porand(0x8a3a30, cx - .9, -17, cx + .9, z1 - .4, .01);
        const n = 10, q = (i, z) => [cx - Math.cos(i / n * PI) * (x1 - x0) / 2, 7.5 + Math.sin(i / n * PI) * 4.6, z];
        for (let i = 0; i < n; i++) { P.nel(VALGE, q(i + 1, z1), q(i, z1), q(i, z0), q(i + 1, z0)); P.kolm(VALGE, [cx, 7.5, z0], q(i + 1, z0), q(i, z0)); P.kolm(VALGE, [cx, 7.5, z1], q(i, z1), q(i + 1, z1)); }
        for (let z = z0 + 4; z < z1; z += 5) for (let i = 1; i < n; i++) { const a = q(i, z), b = q(i + 1 > n - 1 ? i : i + 1, z); const h = (p, d) => [p[0], p[1] - .08, p[2] + d]; P.nel(0xd8d2c4, h(b, .5), h(a, .5), h(a, 0), h(b, 0)); }
        for (const [x, a] of [[x0 + .03, H2], [x1 - .03, -H2]]) for (let z = -18; z < 12; z += 4.2) if (Math.abs(z - 4) > 1.6 || x > 0) P.silt(MT, x, 1.6, z, 1.1, 5.6, a, U.aken);
        for (const x of [cx - 6, cx + 6]) P.silt(MT, x, 2, z0 + .03, 1.2, 7, 0, U.aken);
        for (const s of [-1, 1]) { const a = s < 0 ? x0 : x1 - 2.2; P.kast(HALL, a, 4.2, -12, a + 2.2, 4.5, z1); P.kast(HALL, s < 0 ? a + 2.05 : a, 4.5, -12, s < 0 ? a + 2.2 : a + .15, 5.4, z1 - 4); for (let z = -12; z < 12; z += 4) { P.kast(HALL, s < 0 ? a + 1.9 : a, 0, z, s < 0 ? a + 2.2 : a + .3, 4.2, z + .3); K.takista(s < 0 ? a + 1.9 : a, 0, z, s < 0 ? a + 2.2 : a + .3, 4.2, z + .3); } }
        P.kast(HALL, x0 + 2.2, 4.2, 11.5, x1 - 2.2, 4.5, z1); P.kast(HALL, x0 + 2.2, 4.5, 11.5, x1 - 2.2, 5.4, 11.65);
        P.kast(0x5a3a22, cx - 3.4, 4.5, 14.4, cx + 3.4, 6, z1); for (let i = 0; i < 19; i++) { const x = cx - 3.1 + i * .34, h = 1.2 + Math.abs(Math.sin(i * .7)) * 2.4; P.toru(0xc4c8cc, x, 6, 14.9, .12, .12, h, 6); P.toru(0x5a3a22, x, 6 + h, 14.9, .15, 0, .25, 6); }
        P.kast(0xd8d0c0, cx - 6.5, 0, z0, cx + 6.5, .36, -17); K.pind(cx - 6.5, z0, cx + 6.5, -17, .36); P.porand(0xd8d0c0, cx - 6.5, z0, cx + 6.5, -17, .365);
        P.kast(0xe8e0d0, cx - 2, .36, -20.9, cx + 2, 1.5, -19.9); P.kast(0x8a2a30, cx - 1.9, 1.5, -20.88, cx + 1.9, 1.56, -19.92); K.takista(cx - 2, .36, -21, cx + 2, 1.6, -19.9);
        for (const s of [-1, 1]) { P.toru(0xd8b040, cx + s * 1.5, 1.56, -20.3, .09, .03, .45, 6); P.toru(0xfff0c0, cx + s * 1.5, 2.01, -20.3, .03, 0, .14, 5); }
        const marm = 0xf8f6f0, jz = -21.4; P.kast(0xc8c4bc, cx - 1, .36, jz - .5, cx + 1, 2.2, jz + .3); P.toru(marm, cx, 2.2, jz, .62, .34, 2, 8); P.toru(marm, cx, 4.2, jz, .34, .26, .55, 8); K.mesh(new T.SphereGeometry(.27, 10, 8), K.mat(marm), cx, 5.02, jz); for (const s of [-1, 1]) { const q = [[cx + s * .24, 4.62], [cx + s * 1.05, 3.62], [cx + s * .98, 3.42], [cx + s * .24, 4.22]].map(([x, y]) => [x, y, jz + .32]); s > 0 ? P.nel(marm, q[3], q[2], q[1], q[0]) : P.nel(marm, q[0], q[1], q[2], q[3]); K.mesh(new T.SphereGeometry(.11, 6, 5), K.mat(marm), cx + s * 1.04, 3.48, jz + .32); }
        P.toru(0x6a4222, cx - 5, .36, -17.6, .5, .8, .3, 8); P.toru(0x8a5a32, cx - 5, .66, -17.6, .7, .9, 1.1, 8); K.ring(cx - 5, -17.6, .9, 0, 1.8);
        for (let r = 0; r < 9; r++) for (const s of [-1, 1]) { const z = -13 + r * 2.3, a = cx + s * 1.5, b = cx + s * 5.6, p = Math.min(a, b), t = Math.max(a, b); P.kast(0x8a5a32, p, .42, z - .25, t, .5, z + .2); P.kast(0x8a5a32, p, .5, z + .2, t, 1.05, z + .28); for (const x of [p, t - .08]) P.kast(0x6a4222, x, 0, z - .3, x + .08, .9, z + .3); K.takista(p, 0, z - .1, t, 1, z + .3); if (r % 2) K.iste(cx + s * 2.2, z - .05, PI, { h: .5 }); }
        P.silt(MT, x0 + .05, 1.8, 12.6, 1.6, 1.2, H2, U.laul);
        P.kast(0x3a2a20, 10.5, 0, 9.5, 11.6, .9, 10.2); K.takista(10.5, 0, 9.5, 11.6, 1, 10.2); P.kast(0xd8b040, 10.6, .9, 9.65, 11.5, .95, 10.05);
        const leegid = []; for (let i = 0; i < 6; i++) { P.toru(0xf8f0d8, 10.7 + i * .14, .95, 9.85, .025, .025, .2, 5); const f = new T.Mesh(new T.SphereGeometry(.035, 6, 5), new T.MeshBasicMaterial({ color: 0xffc050 })); f.position.set(10.7 + i * .14, 1.19, 9.85); f.scale.y = 1.6; f.visible = i < (o.kyynal || 0); K.g.add(f); K.lahti(f); leegid.push(f); }
        K.tick((dt, t) => leegid.forEach((f, i) => f.scale.y = 1.6 + Math.sin(t * 7 + i * 2) * .25));
        K.tegu({ id: 'kyynal', x: 11, z: 8.6, label: 'Süüta küünal', fn: () => { if ((o.kyynal || 0) >= 6) return mine(K, 'kõik juba põlevad'); o.kyynal = (o.kyynal || 0) + 1; leegid[o.kyynal - 1].visible = true; punkt(K, 15, 'süütasid küünla'); mine(K, K.pick(['ühe poistele', 'ühe Opelile', 'ühe vanaemale', 'ühe maksapoisile', 'ühe rahakotile', 'ühe homsele peale'])); } });
        K.tegu({ id: 'palve', x: cx, z: -16.2, y: .36, r: 2.2, label: 'Palveta vaikselt', fn: () => { mine(K, K.pick(['las opel käivituks', 'las pea homme ei valutaks', 'aitäh, et kõik kohal on']), 3); if (!o.palve) { o.palve = 1; punkt(K, 20, 'mõtlesid hetke vaikselt'); } } });
        K.tegu({ id: 'orel', x: cx, z: 9.5, label: 'Kuula orelit', fn: () => { heli(K, 'cheer'); K.G.toast('vuuuuuu... VUUUU'); mine(K, 'kananahk tuli peale', 3); if (!o.orel) { o.orel = 1; punkt(K, 25, 'kuulasid orelit'); } } });
        for (const x of [cx - 3.2, cx + 3.2]) P.toru(0xd8b040, x, 8.6, -4, .9, .9, .12, 10);
        for (const x of [cx - 3.2, cx + 3.2]) { P.kast(0x3a3632, x - .02, 8.7, -4.02, x + .02, 11, -3.98); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; P.toru(0xfff0c0, x + Math.sin(a) * .85, 8.72, -4 + Math.cos(a) * .85, .05, 0, .18, 5); } }
        P.silt(MT, x1 - .03, 0, 4, 0, 0, -H2, U.uks);
        P.silt(MT, cx, 0, z0 + .02, 0, 0, 0, U.uks);
        for (const x of [cx - 1.6, cx + 1.5]) P.kast(0x6a3a22, x, 0, z1 - .04, x + .1, 2.8, z1); P.kast(0x6a3a22, cx - 1.6, 2.8, z1 - .04, cx + 1.6, 2.95, z1); K.uks(cx, z1, PI, { to: null, label: 'Mine välja', w: 3 });
        P.silt(MT, x0 + .03, 0, 4, 1.5, 2.7, H2, U.uks); K.uks(x0, 4, H2, { to: 'torn', label: 'Mine torni', w: 1.6 });
        K.inimene({ x: 1, z: -18, y: .36, a: .4, nimi: 'köstriproua', pose: 'seisab', jutt: ['tere tulemast, võta aega', 'müts võiks peast ära', 'see Kristus on marmorist', 'galerii hoiab, betoon on', 'sinu sõbrad võivad ka tulla'], look: { woman: 1, age: 61, top: 0x3a3f46 } });
        K.inimene({ x: cx + 3.4, z: -3.9 + .1, y: 0, a: PI, nimi: 'vaikne vanamees', pose: 'istub', jutt: ['istun ja mõtlen', 'siin on hea vaikne', 'jalad puhkavad ka'], look: { age: 78 } });
        P.lopp(); K.valgus(cx, 9, -14, 0xfff4e0, 14, 26); K.valgus(cx, 9, 4, 0xfff4e0, 14, 26); K.valgus(cx, 3.5, -18, 0xffe0b0, 6, 8);
      } },
      torn: { h: 4.5, valis: true, auk: false, valgus: { taevas: 0xffffff, maa: 0x8a8078 }, tee(K) {
        pildid(K); const P = Pliiats(K), o = K.o, Y = 30.25, a = -19.2, b = -6.8, c = 16.8, d = 29.2;
        K.pind(a, c, b, d, Y); P.porand(0x9a8a74, a, c, b, d, Y + .005);
        for (const [p, q, r, s] of [[a, c, b, c + .3], [a, d - .3, b, d], [a, c, a + .3, d], [b - .3, c, b, d]]) { P.kast(0x9a4a38, p, Y, q, r, Y + 1.05, s); P.kast(0xd8d0c0, p, Y + 1.05, q, r, Y + 1.15, s); }
        K.takista(a - .4, Y - 1, c - .4, b + .4, Y + 3, c + .3); K.takista(a - .4, Y - 1, d - .3, b + .4, Y + 3, d + .4); K.takista(a - .4, Y - 1, c, a + .3, Y + 3, d); K.takista(b - .3, Y - 1, c, b + .4, Y + 3, d);
        for (const x of [a + .3, TX - 1.6, TX + 1.4, b - .5]) for (const z of [c + .3, d - .3]) P.kast(0x9a4a38, x - .15, Y + 1.15, z - .3, x + .35, Y + 4.7, z + .3);
        for (const z of [TZ - 1.6, TZ + 1.6]) for (const x of [a + .3, b - .3]) P.kast(0x9a4a38, x - .3, Y + 1.15, z - .2, x + .3, Y + 4.7, z + .2);
        P.kast(0xd8d0c0, a - .2, Y + 4.7, c - .2, b + .2, Y + 5.3, d + .2); for (const z of [TZ - 1, TZ, TZ + 1]) P.kast(0x5a3a22, a, Y + 4.35, z - .12, b, Y + 4.7, z + .12);
        P.kast(0x6a4222, b - 1.1, Y, 20.6, b - .3, Y + 2.3, 23.4); K.takista(b - 1.1, Y, 20.6, b - .3, Y + 2.3, 23.4); P.silt(MT, b - 1.12, Y, 22, 1.4, 2.2, -H2, U.uks); K.uks(b - 1.1, 22, -H2, { to: 'saal', label: 'Mine alla', w: 1.4, y: Y });
        P.toru(0xc8a040, TX, Y + 3, TZ, .9, .35, 1.1, 10); P.kast(0x5a3a22, TX - 1.6, Y + 4.1, TZ - .12, TX + 1.6, Y + 4.35, TZ + .12); P.kast(0x3a3632, TX - .03, Y + 1.9, TZ - .03, TX + .03, Y + 3.1, TZ + .03);
        K.tegu({ id: 'kell', x: TX, z: TZ, y: Y, r: 1.3, label: 'Tõmba kellanööri', fn: () => { heli(K, 'clank'); K.G.toast('PIMM... PAMM'); mine(K, K.pick(['kogu Riia mägi kuulis', 'kõrv jäi lukku', 'ups, liiga kõvasti'])); if (!o.kell) { o.kell = 1; punkt(K, 40, 'lõid Pauluse kella'); } } });
        P.kast(0x3a3f46, -14.1, Y, 28, -13.9, Y + 1.3, 28.2); P.kast(0x22262c, -14.3, Y + 1.3, 27.9, -13.7, Y + 1.55, 28.5); K.ring(-14, 28.1, .2, Y, Y + 1.6);
        K.tegu({ id: 'pikksilm', x: -14, z: 26.9, y: Y, label: 'Vaata pikksilmaga', fn: () => { mine(K, K.pick(['näe, raekoda paistab', 'keegi kuseb Toomemäel', 'Emajõgi voolab edasi', 'näen meie Opelit']), 3); if (!o.vaade) { o.vaade = 1; punkt(K, 30, 'vaatasid Tartut ülevalt'); } } });
        K.inimene({ x: -17.6, z: 27.6, y: Y, a: .8, nimi: 'tuulega mees', pose: 'seisab', jutt: ['siin puhub korralikult', 'trepil kaotasin kolm kilo', 'ära nõjatu, ma ei püüa'], look: { age: 47 } });
        P.lopp();
      } }
    }, tapp: []
  });
}
