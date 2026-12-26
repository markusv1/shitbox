// Tartu Jaani kirik (14th century): red brick gothic basilica with a tall west tower and slim spire, the west portal under a gable full of terracotta figures, small heads round the cornices; inside pillars, the triumphal arch with its crucifix group, and the tower one can climb. Frame: the west front, +z out, +x south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const TK = 0xbf7b4e, TH = 0xd39464, VA = 0xece6d8, KA = 0x8e4a36, KI = 0x45564e, KU = 0xc9a03a, TU = 0x4a2c1c, TUM = 0x4a2a22;
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    return {
      kolm, nel,
      kast(m, x0, y0, z0, x1, y1, z1) { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      toru(m, x, y, z, r0, r1, h, n = 8, a0 = 0) { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } },
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } }
    };
  };
  const cell = (x, y, w, h, e = 1) => { const a = (x + e) / 512, b = (x + w - e) / 512, c = 1 - (y + h - e) / 512, d = 1 - (y + e) / 512; return [[a, c], [b, c], [b, d], [a, d]]; };
  const C = { aken: cell(0, 0, 96, 256, 2), vit: cell(96, 0, 96, 256, 2), uks: cell(192, 0, 128, 192, 2), kiri: cell(0, 260, 384, 40) };
  let MA, MK;
  const pildid = K => {
    if (MA) return; let s = 5; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    MA = K.tex(512, 512, g => {
      const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
      F('#fff', 0, 0, 512, 512);
      F('#2e3a44', 0, 0, 96, 256); for (let i = 0; i < 4; i++) for (let j = 0; j < 20; j++) F(['#3d5262', '#4d6878', '#5a7686', '#394a58'][(r() * 4) | 0], 3 + i * 23, 3 + j * 13, 20, 11); F('#d8d0c0', 46, 0, 4, 256); F('#d8d0c0', 0, 90, 96, 4);
      F('#3a2a2a', 96, 0, 96, 256); for (let i = 0; i < 4; i++) for (let j = 0; j < 20; j++) F(['#d9a53a', '#3f74a8', '#b8483a', '#5a8a52', '#e8dcb4', '#7a5a96'][(r() * 6) | 0], 99 + i * 23, 3 + j * 13, 20, 11); F('#3a2a2a', 142, 0, 4, 256);
      F('#4a2a18', 192, 0, 128, 192); for (let i = 0; i < 8; i++) F(i % 2 ? '#62391f' : '#55311b', 192 + i * 16, 0, 15, 192); for (const y of [30, 90, 150]) { F('#23201e', 192, y, 54, 5); F('#23201e', 266, y, 54, 5); } F('#1c1210', 255, 0, 3, 192); F('#c9a03a', 244, 108, 6, 10); F('#c9a03a', 262, 108, 6, 10);
      F('#efe7d4', 0, 260, 384, 40); g.fillStyle = '#6a2a1f'; g.font = 'bold 26px Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('TERVE TARTU MAHUB SISSE', 192, 281, 370);
    });
    MA.emissive = new T.Color(0xffffff); MA.emissiveMap = MA.map; MA.emissiveIntensity = .06;
    MK = K.tex(256, 256, g => { g.fillStyle = '#c9b8a6'; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 24; j++) for (let x = -(j % 2) * 12 - r() * 4; x < 256; x += 24) { const v = r(), c = v < .1 ? [104, 52, 40] : v < .4 ? [162, 78, 54] : [182, 92, 60], q = r() * 18 - 9; g.fillStyle = `rgb(${c.map(k => k + q | 0).join()})`; g.fillRect(x, j * 10.67 + .8, 22.4, 9.2); if (x < 0) g.fillRect(x + 264, j * 10.67 + .8, 22.4, 9.2); } });
    MK.map.wrapS = MK.map.wrapT = T.RepeatWrapping;
  };
  const sein = (P, x0, z0, x1, z1, y0, y1, m = MK) => { const L = Math.hypot(x1 - x0, z1 - z0) / 4; P.nel(m, [x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0], [[0, y0 / 4], [L, y0 / 4], [L, y1 / 4], [0, y1 / 4]]); };
  const plokk = (P, x0, y0, z0, x1, y1, z1) => { sein(P, x0, z1, x1, z1, y0, y1); sein(P, x1, z0, x0, z0, y0, y1); sein(P, x1, z1, x1, z0, y0, y1); sein(P, x0, z0, x0, z1, y0, y1); P.nel(TUM, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); };
  const teravik = (P, m, u, x, y, z, a, w, h, d = .05) => {
    const c = Math.cos(a), s = Math.sin(a), k = Math.min(h * .5, w * .85), l = [[-w / 2, 0], [w / 2, 0]];
    for (let i = 0; i <= 5; i++) { const q = i / 5; l.push([w / 2 * (1 - q * q), h - k + k * Math.sin(q * H2)]); } for (let i = 4; i >= 0; i--) { const q = i / 5; l.push([-w / 2 * (1 - q * q), h - k + k * Math.sin(q * H2)]); }
    const p = ([i, j]) => [x + i * c + d * s, y + j, z - i * s + d * c], t = ([i, j]) => u ? [u[0][0] + (u[1][0] - u[0][0]) * (i / w + .5), u[0][1] + (u[2][1] - u[0][1]) * j / h] : [0, 0], o = [0, h * .4];
    for (let i = 0; i < l.length; i++) { const A = l[i], B = l[(i + 1) % l.length]; P.kolm(m, p(o), p(A), p(B), [t(o), t(A), t(B)]); }
  };
  const aken = (P, x, y, z, a, w, h, u = C.aken) => { teravik(P, TK, null, x, y - .2, z, a, w + .5, h + .5, .04); teravik(P, TUM, null, x, y - .08, z, a, w + .18, h + .22, .07); teravik(P, MA, u, x, y, z, a, w, h, .1); };
  const kuju = (P, x, y, z, a, s, d = .1, nis = true) => {
    const c = Math.cos(a), q = Math.sin(a), p = (i, j, k) => [x + i * s * c + k * q, y + j * s, z - i * s * q + k * c], m = (x * 7 + y * 13 + z * 3 & 1) ? TK : TH;
    if (nis) teravik(P, TUM, null, x, y - .04, z, a, s * .62, s * 1.18, d - .04);
    P.kolm(m, p(-.22, 0, d), p(.22, 0, d), p(.1, .66, d + .06)); P.kolm(m, p(-.22, 0, d), p(.1, .66, d + .06), p(-.1, .66, d + .06));
    P.kolm(TH, p(-.12, .78, d + .06), p(0, .66, d + .1), p(.12, .78, d + .06)); P.kolm(TH, p(-.12, .78, d + .06), p(.12, .78, d + .06), p(0, .94, d + .04));
  };
  const pead = (P, x0, z0, x1, z1, y, step = .8, s = .42) => { const L = Math.hypot(x1 - x0, z1 - z0), a = Math.atan2(-(z1 - z0), x1 - x0), n = Math.floor(L / step); for (let i = 0; i < n; i++) { const t = (i + .5) / n; kuju(P, x0 + (x1 - x0) * t, y, z0 + (z1 - z0) * t, a, s, .08); } };
  const rist = (P, x, y, z, h, m = KU) => { P.kast(m, x - .07, y, z - .07, x + .07, y + h, z + .07); P.kast(m, x - h * .28, y + h * .62, z - .06, x + h * .28, y + h * .74, z + .06); };
  const RING = [[-15.6, -50.6], [-10.5, -50.5], [-10.3, -55], [-5.8, -57.4], [-1.6, -57.3], [2.1, -55], [2.1, -44.1], [15.1, -44.4], [15.1, -37.6], [13.3, -37.6], [13.5, -20.5], [7, -20.4], [7.3, -6.4], [8.8, -6.2], [8.9, 0], [-8.9, 0], [-8.9, -5.2], [-13.7, -5.2], [-13.9, -41.9], [-15.3, -41.8]];
  const korgus = (x, z) => z > -7 ? 8 : x > 2 && z < -37 ? 7 : z < -42 ? 13 : 11;
  const TZ = -6.2, DY = 30;
  const kere = P => {
    for (let i = 0; i < RING.length; i++) {
      const [bx, bz] = RING[i], [ax, az] = RING[(i + 1) % RING.length], L = Math.hypot(bx - ax, bz - az), a = Math.atan2(-(bz - az), bx - ax), h = korgus((ax + bx) / 2, (az + bz) / 2), nx = Math.sin(a), nz = Math.cos(a);
      sein(P, ax, az, bx, bz, -3, h); P.nel(0x74493a, [ax + nx * .1, -3, az + nz * .1], [bx + nx * .1, -3, bz + nz * .1], [bx + nx * .1, .8, bz + nz * .1], [ax + nx * .1, .8, az + nz * .1]);
      P.nel(TK, [ax + nx * .14, h - .4, az + nz * .14], [bx + nx * .14, h - .4, bz + nz * .14], [bx + nx * .14, h, bz + nz * .14], [ax + nx * .14, h, az + nz * .14]);
      if (Math.abs(az - bz) < .5 && az > -1) continue;
      if (h > 7.5 && L > 3) { pead(P, ax, az, bx, bz, h - 1.3, .95, .55); const n = Math.floor(L / 6.4) || (L > 3.4 ? 1 : 0); for (let j = 0; j < n; j++) { const t = (j + .5) / n; aken(P, ax + (bx - ax) * t, 2.4, az + (bz - az) * t, a, 1.6, h - 4.6, az < -42 ? C.vit : C.aken); } if (L > 6) for (let j = 0; j <= n; j++) { const t = j / Math.max(1, n), x = ax + (bx - ax) * t + nx * .3, z = az + (bz - az) * t + nz * .3; plokk(P, x - .4, -3, z - .4, x + .4, h - 2.2, z + .4); } }
    }
    for (const s of [-1, 1]) {
      const X = s * 13.6, x = s * 7.4, za = s > 0 ? -20.4 : -7; s > 0 ? P.nel(KA, [X + .3, 11, za], [X + .3, 11, -42], [x, 15, -42], [x, 15, za]) : P.nel(KA, [X - .3, 11, -42], [X - .3, 11, za], [x, 15, za], [x, 15, -42]);
      sein(P, x, s > 0 ? -12.4 : -42, x, s > 0 ? -42 : -12.4, 11, 17.5); for (let j = 0; j < 5; j++) aken(P, x, 14.9, -15.4 - j * 5.8, s * H2, .9, 2.2);
      s > 0 ? P.nel(KA, [7.9, 17.3, -12.4], [7.9, 17.3, -42], [0, 24.5, -42], [0, 24.5, -12.4]) : P.nel(KA, [-7.9, 17.3, -42], [-7.9, 17.3, -12.4], [0, 24.5, -12.4], [0, 24.5, -42]);
      s > 0 ? P.kolm(MK, [x, 11, za], [13.9, 11, za], [x, 15, za]) : P.kolm(MK, [-13.9, 11, za], [x, 11, za], [x, 15, za]);
    }
    sein(P, 7.4, -42, -7.4, -42, 11, 17.5); P.kolm(MK, [7.4, 17.4, -42], [-7.4, 17.4, -42], [0, 24.3, -42], [[0, 0], [3.7, 0], [1.8, 1.7]]); rist(P, 0, 24.4, -42.1, 1.6);
    const AP = [[-13.6, -42], [-15.6, -50.6], [-10.5, -50.5], [-10.3, -55], [-5.8, -57.4], [-1.6, -57.3], [2.1, -55], [2.1, -42]]; for (let i = 0; i < AP.length - 1; i++) P.kolm(KA, [AP[i + 1][0], 13, AP[i + 1][1]], [AP[i][0], 13, AP[i][1]], [-4.5, 20, -46]);
    for (let i = 0; i < AP.length - 1; i++) P.kolm(KA, [AP[i][0], 13, AP[i][1]], [AP[i + 1][0], 13, AP[i + 1][1]], [-4.5, 20, -46]);
    P.nel(KA, [2, 7, -37.6], [15.4, 7, -37.6], [15.4, 9.5, -41], [2, 9.5, -41]); P.nel(KA, [15.4, 7, -44.4], [2, 7, -44.4], [2, 9.5, -41], [15.4, 9.5, -41]); P.nel(KA, [-8.9, 8, -.1], [8.9, 8, -.1], [8.9, 10, -5], [-8.9, 10, -5]);
    plokk(P, -6.2, -3, -12.4, 6.2, DY, -.05);
    for (const s of [-1, 1]) for (const z of [-.6, -11.8]) plokk(P, s * 6.2 - .6, -3, z - .6, s * 6.2 + .6, 24, z + .6);
    for (const [a, X, Z] of [[0, 0, -.05], [H2, 6.2, TZ], [-H2, -6.2, TZ], [PI, 0, -12.4]]) {
      const c = Math.cos(a), q = Math.sin(a), at = (i, d = 0) => [X + i * c + d * q, Z - i * q + d * c];
      for (const [y, h] of [[19, 7]]) for (const i of [-2.8, 0, 2.8]) { const [x, z] = at(i); aken(P, x, y, z, a, 1.3, h, C.aken); }
      for (const y of [17.4, 27.4]) { const [x0, z0] = at(-5.6), [x1, z1] = at(5.6); pead(P, x0, z0, x1, z1, y, .9, .6); }
      { const [x0, z0] = at(-6.3, .2), [x1, z1] = at(6.3, .2); P.nel(TK, [x0, DY - .7, z0], [x1, DY - .7, z1], [x1, DY, z1], [x0, DY, z0]); P.nel(VA, [x0, 16.9, z0], [x1, 16.9, z1], [x1, 17.2, z1], [x0, 17.2, z0]); }
    }
    for (const s of [-1, 1]) { P.kast(TK, s * 6.2 - .2, DY, -12.4, s * 6.2 + .2, DY + 1.1, -.05); P.kast(VA, s * 6.2 - .28, DY + 1.1, -12.48, s * 6.2 + .28, DY + 1.2, .03); P.kast(TK, -6.2, DY, s > 0 ? -.45 : -12.4, 6.2, DY + 1.1, s > 0 ? -.05 : -12); P.kast(VA, -6.28, DY + 1.1, s > 0 ? -.53 : -12.48, 6.28, DY + 1.2, s > 0 ? .03 : -11.92); }
    P.nel(0x7a6a5e, [-6.2, DY + .02, -.05], [6.2, DY + .02, -.05], [6.2, DY + .02, -12.4], [-6.2, DY + .02, -12.4]);
    P.toru(MK, 0, DY, TZ, 3.5, 3.5, 4.6, 8, PI / 8); P.toru(VA, 0, DY + 4.6, TZ, 3.75, 3.75, .3, 8, PI / 8);
    for (let i = 0; i < 4; i++) { const a = i * H2, x = Math.sin(a) * 3.25, z = TZ + Math.cos(a) * 3.25; teravik(P, TUM, null, x, DY + 2.2, z, a, 1, 2, .05); }
    P.toru(KI, 0, DY + 4.9, TZ, 3.6, 1.7, 7, 8, PI / 8); P.toru(KI, 0, DY + 11.9, TZ, 1.7, .12, 14, 8, PI / 8);
    P.toru(KU, 0, DY + 25.6, TZ, .05, .45, .4, 8); P.toru(KU, 0, DY + 26, TZ, .45, .05, .4, 8); rist(P, 0, DY + 26.3, TZ, 1.8);
    for (const [w, h, m, d] of [[6, 7.4, TK, .1], [5.4, 7, TUM, .14], [4.9, 6.6, TH, .18], [4.3, 6.2, TUM, .22]]) teravik(P, m, null, 0, 0, -.05, 0, w, h, d);
    P.nel(MA, [-1.7, .05, .2], [1.7, .05, .2], [1.7, 4, .2], [-1.7, 4, .2], C.uks); teravik(P, TK, null, 0, 4, -.05, 0, 3.4, 1.9, .26);
    for (let i = 0; i < 5; i++) kuju(P, -1.2 + i * .6, 4.15, .23, 0, .72, .05, false);
    for (let i = 0; i < 24; i++) { const s = i % 2 ? 1 : -1, q = (i >> 1) / 11; kuju(P, s * 2.55 * (1 - q * q * .9), .6 + (q < .55 ? q * 7.4 : 4.1 + 2.6 * Math.sin((q - .55) / .45 * H2)), .17, 0, .42, .06, false); }
    P.kolm(MK, [-4.6, 7.2, .1], [4.6, 7.2, .1], [0, 14.6, .1], [[0, 0], [2.3, 0], [1.15, 1.85]]);
    for (const s of [-1, 1]) { const a = [s * 4.9, 7.05, .3], b = [0, 14.7, .3], c = [0, 15.2, .3], d = [s * 4.9, 7.55, .3]; s < 0 ? P.nel(VA, a, b, c, d) : P.nel(VA, b, a, d, c); }
    rist(P, 0, 15.1, .25, 1.3, TH);
    [5, 4, 3, 2, 1].forEach((n, j) => { for (let i = 0; i < n; i++) kuju(P, (i - (n - 1) / 2) * 1.12, 7.5 + j * 1.18, .12, 0, .9, .1); });
    for (const s of [-1, 1]) for (const y of [2.6, 4.4, 6.2]) for (let i = 0; i < 3; i++) kuju(P, s * (4 + i * .85), y, .04, 0, .9);
    pead(P, -8.6, -.02, 8.6, -.02, 8.05, .6, .48); pead(P, -6, -.02, 6, -.02, 15.8, .65, .55);
    aken(P, -6.9, 1.2, -.02, 0, .8, 1.3); aken(P, 6.6, 0, .02, 0, 1.3, 2.6, C.uks);
  };
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8), hiljem = (K, s, f) => K.G?.hiljem?.(s, f);

  Koht({
    id: 'tartu_jaani_kirik', nimi: 'Tartu Jaani kirik', x: 117051.25, z: 113428.9, a: -1.315, r: 62, kaugus: 500, etak: [730797], takso: [117038, 113428, .45],
    valis(K) {
      pildid(K); const P = Pliiats(K); kere(P); P.lopp();
      for (let i = 0; i < RING.length; i++) { const [ax, az] = RING[i], [bx, bz] = RING[(i + 1) % RING.length], L = Math.hypot(bx - ax, bz - az), a = Math.atan2(-(bz - az), bx - ax), nx = Math.sin(a), nz = Math.cos(a), s = (nx * ((ax + bx) / 2) + nz * ((az + bz) / 2 + 25)) > 0 ? -1 : 1; K.kastR((ax + bx) / 2 + nx * .3 * s, (az + bz) / 2 + nz * .3 * s, a, L / 2, .3, -3, 12, null); }
      for (const s of [-1, 1]) K.takista(s * 6.2 - .6, -3, -1.2, s * 6.2 + .6, 12, 0);
      K.uks(0, .35, 0, { to: 'kirik', label: 'Astu kirikusse', w: 2.6 });
      K.uks(6.6, .15, 0, { to: 'torn', label: 'Roni torni', w: 1.3 });
      const mees = K.inimene({ x: -4.6, z: 3, a: .5, nimi: 'kujude lugeja', pose: 'seisab', jutt: ['neid on sadu, ma olen 312 peal', 'igaühel oma nägu, nagu linnas', 'see seal on täpselt mu naaber', 'vanasti oli neid üle tuhande', 'torni uks on paremal, hinga sügavalt'], look: { top: 0x4a4a3a, hair: 0x9a9080, glasses: 1, age: 58 } });
      K.tegu({ id: 'loenda', x: -3, z: 2.5, r: 2.2, label: 'Loe kujusid', fn: () => { const n = K.o.loe = (K.o.loe || 0) + 1; K.G.say(K.G.P, ['üks, kaks... kakskümmend...', '...sada kuus, sada seitse', 'kus ma olingi'][(n - 1) % 3], 2.4); if (n == 3) { K.G.say(mees, 'alusta otsast, ma ootan', 2.4); K.G.add(40, 'lugesid savikujusid'); } } });
    },
    kauge(K) { World.ground(117051.25, 113428.9); const P = Pliiats(K); P.kast(0x9a4e36, -6.2, -3, -12.4, 6.2, DY, 0); P.toru(0x9a4e36, 0, DY, TZ, 3.5, 3.5, 4.8, 8, PI / 8); P.toru(KI, 0, DY + 4.8, TZ, 3.6, 1.7, 7, 8, PI / 8); P.toru(KI, 0, DY + 11.8, TZ, 1.7, .12, 14.5, 8, PI / 8); P.kast(0x9a4e36, -13.7, -3, -42, 13.7, 13, -12.4); P.kolm(KA, [-7.6, 17, -12.4], [7.6, 17, -12.4], [0, 24.5, -12.4]); for (const s of [-1, 1]) s > 0 ? P.nel(KA, [13.7, 13, -12.4], [13.7, 13, -42], [0, 24.5, -42], [0, 24.5, -12.4]) : P.nel(KA, [-13.7, 13, -42], [-13.7, 13, -12.4], [0, 24.5, -12.4], [0, 24.5, -42]); P.lopp(); },
    sees: {
      torn: { h: 40, valis: true, auk: false, tee(K) {
        pildid(K); const P = Pliiats(K), G = () => K.G; kere(P); P.lopp();
        K.pind(-6.1, -12.3, 6.1, -.15, DY);
        for (const s of [-1, 1]) { K.takista(s * 6.2 - .25, DY, -12.4, s * 6.2 + .25, DY + 3, 0); K.takista(-6.2, DY, s > 0 ? -.45 : -12.4, 6.2, DY + 3, s > 0 ? 0 : -12); }
        K.ring(0, TZ, 3.3, DY, DY + 5);
        P.lopp(); const uks = K.box(-.6, DY, -3.02, .6, DY + 2.2, -2.85, K.mat(TU), false);
        K.uks(0, -2.8, 0, { to: null, label: 'Mine alla', w: 1.4, y: DY });
        const vaht = K.inimene({ x: -4.6, z: -2.4, y: DY, a: -.6, nimi: 'tornivaht Ants', pose: 'seisab', jutt: ['135 astet, sa loed hiljem uuesti', 'siit näeb kogu vanalinna', 'Emajõgi on seal, ära hüppa', 'tuul on siin tasuta', 'torn ehitati uuesti, võtsime aega'], look: { top: 0x3a4a5a, hair: 0xc8c8c8, age: 63 } });
        const vaata = (id, x, z, label, l, p) => K.tegu({ id, x, z, y: DY, r: 1.7, label, fn: () => { const n = K.o[id] = (K.o[id] || 0) + 1; G().say(G().P, l[(n - 1) % l.length], 2.6); if (n == 1) G().add(p, 'vaatasid tornist alla'); } });
        vaata('linn', -5, -7, 'Vaata linna', ['terve Tartu peo peal', 'meie Opel on täpike', 'kuskil seal on õlu'], 120);
        vaata('jogi', 5, -7, 'Otsi Emajõge', ['seal ta voolab', 'jõgi nagu pruun lint', 'ujuma ei lähe'], 40);
        vaata('toome', 0, -11, 'Otsi Toomemäge', ['puud ja varemed', 'seal peaks üks kelder olema', 'poisid istuvad juba kuskil'], 40);
        K.tegu({ id: 'huika', x: 4, z: -1.8, y: DY, r: 1.6, label: 'Huika alla', fn: () => { G().say(G().P, 'HEEEI TARTU', 2.2); hiljem(K, 2, () => G().say(vaht, K.pick(['kirikus vaiksemalt', 'all vastati, ära kuula', 'tuvid said šoki']), 2.4)); } });
      } },
      kirik: { h: 16, valgus: { taevas: 0xfff3e0, maa: 0x8a7464 }, tee(K) {
        pildid(K); MA.emissiveIntensity = .5; const P = Pliiats(K), o = K.o, G = () => K.G, SE = K.mat(0xf0ebdc, { emissive: 0x2a2620 });
        const tegu = (id, x, z, label, fn, r = 1.6) => K.tegu({ id, x, z, r, label, fn }), tk = (x0, z0, x1, z1, h = 6) => K.takista(x0, 0, z0, x1, h, z1);
        K.pind(-12, -50, 12, -3, 0); K.pind(-7, -50, 7, -41.5, .3); K.pind(-3, -41.5, 3, -40.9, .15);
        for (let i = 0; i < 12; i++) for (let j = 0; j < 19; j++) P.nel((i + j) % 2 ? 0x8a7c6e : 0x9a8c7c, [-12 + i * 2, 0, -3 - j * 2], [-10 + i * 2, 0, -3 - j * 2], [-10 + i * 2, 0, -5 - j * 2], [-12 + i * 2, 0, -5 - j * 2]);
        P.kast(0xb0a494, -7, 0, -50, 7, .3, -41.5); P.kast(0xb0a494, -3, 0, -41.5, 3, .15, -40.9); P.nel(0x8f2e2c, [-.9, .012, -3], [.9, .012, -3], [.9, .012, -40.9], [-.9, .012, -40.9]);
        sein(P, 12, -3, -12, -3, 0, 15); sein(P, -12, -3, -12, -50, 0, 11.1); sein(P, 12, -50, 12, -3, 0, 11.1); sein(P, -12, -50, 12, -50, 0, 15);
        tk(-12.5, -3, 12.5, -2.6); tk(-12.5, -50.4, 12.5, -50); tk(-12.5, -50, -12, -3); tk(12, -50, 12.5, -3);
        for (const s of [-1, 1]) {
          for (let j = 0; j < 6; j++) { const z = -8 - j * 6.2; if (j < 5) { const a = [s * 6, 8.6, z], m = [s * 6, 11, z - 3.1], b = [s * 6, 8.6, z - 6.2]; for (const [p, q] of [[a, m], [m, b]]) { const u = [p[0], 15, p[2]], v = [q[0], 15, q[2]], uv = [[0, p[1] / 4], [.8, q[1] / 4], [.8, 15 / 4], [0, 15 / 4]]; s > 0 ? P.nel(MK, q, p, u, v, [uv[1], uv[0], uv[3], uv[2]]) : P.nel(MK, p, q, v, u, uv); s > 0 ? P.nel(MK, p, q, v, u, uv) : P.nel(MK, q, p, u, v, [uv[1], uv[0], uv[3], uv[2]]); } }
              plokk(P, s * 6 - .55, 0, z - .55, s * 6 + .55, 8.6, z + .55); P.kast(TK, s * 6 - .7, 8.2, z - .7, s * 6 + .7, 8.6, z + .7); P.kast(TUM, s * 6 - .7, 0, z - .7, s * 6 + .7, .5, z + .7); tk(s * 6 - .65, z - .65, s * 6 + .65, z + .65, 9);
              kuju(P, s * 6 - s * .56, 3, z, -s * H2, 1.3, .08); kuju(P, s * 6, 3, z + .56, 0, 1.3, .08); }
          for (const [z0, z1] of [[-3, -8], [-39, -50]]) { sein(P, s * 6, s > 0 ? z0 : z1, s * 6, s > 0 ? z1 : z0, 11, 15); sein(P, s * 6, s > 0 ? z1 : z0, s * 6, s > 0 ? z0 : z1, 11, 15); }
          P.nel(SE, [s * 6, 11.1, -3], [s * 12, 11.1, -3], [s * 12, 11.1, -50], [s * 6, 11.1, -50]); P.nel(SE, [s * 12, 11.1, -3], [s * 6, 11.1, -3], [s * 6, 11.1, -50], [s * 12, 11.1, -50]);
          for (let i = 0; i < 6; i++) aken(P, s * 11.98, 2.4, -8 - i * 7, -s * H2, 1.6, 6, i % 2 ? C.vit : C.aken);
          pead(P, s * 11.98, s > 0 ? -44 : -4, s * 11.98, s > 0 ? -4 : -44, 8.9, .85, .55);
          for (const x of [-9, 9]) if (s > 0) aken(P, x * .72, 3, -49.98, 0, 1.3, 7, C.vit);
        }
        const v = i => { const q = PI - i / 8 * PI; return [Math.cos(q) * 6, 15 + Math.sin(q) * 3]; };
        for (let i = 0; i < 8; i++) { const [ax, ay] = v(i), [bx, by] = v(i + 1); P.nel(SE, [ax, ay, -3], [ax, ay, -50], [bx, by, -50], [bx, by, -3]); P.kolm(SE, [0, 15, -3], [ax, ay, -3], [bx, by, -3]); P.kolm(SE, [0, 15, -50], [bx, by, -50], [ax, ay, -50]); for (let j = 0; j < 6; j++) { const z = -8 - j * 6.2; P.nel(TK, [ax, ay - .1, z + .18], [ax, ay - .1, z - .18], [bx, by - .1, z - .18], [bx, by - .1, z + .18]); } }
        aken(P, 0, 5, -49.98, 0, 2.6, 9, C.vit);
        { const z = -40.6, p = i => { const q = PI - i / 8 * PI; return [Math.cos(q) * 5.4, 7 + Math.sin(q) * 4.4]; }; for (let i = 0; i < 8; i++) { const [ax, ay] = p(i), [bx, by] = p(i + 1), uv = [[ax / 4, ay / 4], [bx / 4, by / 4], [bx / 4, 4.5], [ax / 4, 4.5]]; P.nel(MK, [ax, ay, z], [bx, by, z], [bx, 18, z], [ax, 18, z], uv); P.nel(TK, [ax, ay, z + .02], [ax * .9, ay - .45, z + .02], [bx * .9, by - .45, z + .02], [bx, by, z + .02]); }
          for (const s of [-1, 1]) { sein(P, s > 0 ? 5.4 : -12, z, s > 0 ? 12 : -5.4, z, 0, 11.1); tk(s > 0 ? 5.4 : -12, z - .3, s > 0 ? 12 : -5.4, z + .1, 10); }
          P.kast(TU, -.1, 11.6, z + .05, .1, 15, z + .2); P.kast(TU, -1.3, 14, z + .05, 1.3, 14.2, z + .2); P.kast(0xd8b08a, -.16, 12.4, z + .2, .16, 14.1, z + .3); P.kast(0xd8b08a, -1.1, 14, z + .2, 1.1, 14.14, z + .28); P.kast(0xd8b08a, -.15, 14.15, z + .2, .15, 14.5, z + .3); P.kast(VA, -.2, 13, z + .2, .2, 13.3, z + .32);
          for (const x of [-2.2, 2.2]) kuju(P, x, 11.5, z + .1, 0, 2.4, .12, false); P.kast(TK, -3, 11.3, z, 3, 11.55, z + .45); }
        P.kast(0xf4f1e8, -1.6, .3, -48.3, 1.6, 1.4, -47.4); P.kast(KU, -.06, 1.4, -47.9, .06, 2.4, -47.8); P.kast(KU, -.3, 2.05, -47.9, .3, 2.17, -47.8); tk(-1.7, -48.4, 1.7, -47.3, 1.6);
        for (const s of [-1, 1]) { P.toru(KU, s * 1.1, 1.4, -47.8, .09, .05, .4, 6); P.toru(0xffe9a0, s * 1.1, 1.8, -47.8, .05, 0, .16, 5); }
        const pk = []; for (let i = 0; i < 13; i++) for (const s of [-1, 1]) pk.push([s * 3.1, -9.5 - i * 2.2, PI]); K.kobar('kirikupink', pk, { w: 3.8, col: 0x8a6238 });
        for (const [x, z] of [[1.6, -9.5], [-2, -18.3], [3, -27.1], [-3.5, -33.7]]) K.iste(x, z, PI, { h: .45 });
        { const x = -9, z = -43; P.toru(0xd8d0c0, x, 0, z, .45, .18, .8, 8); P.toru(0xd8d0c0, x, .8, z, .18, .6, .4, 8); P.toru(0x6a8aa0, x, 1.21, z, .5, .5, .01, 8); K.ring(x, z, .6, 0, 1.4); }
        P.kast(TU, -4.6, 5.6, -5.4, 4.6, 6, -3.02); P.kast(TU, -4.6, 6, -5.5, 4.6, 6.9, -5.35); for (let i = 0; i < 17; i++) { const x = -3.6 + i * .45, h = 4.4 - Math.abs(i - 8) * .22; P.toru(0xc4ccd2, x, 6, -3.5, .13, .13, h, 6); } P.kast(KU, -4, 10.5, -3.7, 4, 10.75, -3.05);
        for (const x of [-4.3, 4.3]) { P.toru(TU, x, 0, -5.2, .18, .18, 5.6, 6); K.ring(x, -5.2, .25, 0, 6); }
        aken(P, 0, 0, -3.02, PI, 2.6, 4.6, C.uks); K.uks(0, -3.4, PI, { to: null, label: 'Mine välja', w: 2.4 });
        P.nel(MA, [3, 4.3, -5.52], [-3, 4.3, -5.52], [-3, 4.9, -5.52], [3, 4.9, -5.52], C.kiri);
        P.kast(0x2c2c30, 9.4, 0, -36.3, 9.5, 1, -36.2); P.kast(0x2c2c30, 8.8, 1, -36.6, 10.1, 1.06, -35.9); tk(8.7, -36.7, 10.2, -35.8, 1.3); for (let i = 0; i < 8; i++) P.toru(0xf4eede, 8.95 + (i % 4) * .32, 1.06, -36.45 + (i >> 2) * .35, .035, .035, .14 + (i % 3) * .04, 5);
        P.kast(TU, 3, 0, -5.9, 3.45, 1.05, -5.5); P.kast(KU, 3.1, 1.05, -5.78, 3.35, 1.07, -5.62); tk(3, -5.9, 3.45, -5.5, 1.2);
        P.lopp(); K.valgus(0, 9, -18, 0xfff0d4, 14, 28); K.valgus(0, 9, -34, 0xfff0d4, 14, 28); K.valgus(0, 6, -46, 0xffe6bc, 9, 16);
        const leek = new T.Mesh(new T.ConeGeometry(.045, .15, 5), new T.MeshBasicMaterial({ color: 0xffd060 })); leek.position.set(9.6, 1.35, -36.1); leek.visible = !!o.kuunal; K.g.add(leek); K.lahti(leek);
        K.tick((dt, t) => { if (leek.visible) leek.scale.y = 1 + Math.sin(t * 5) * .1; });
        const opet = K.inimene({ x: -2.2, z: -45, y: .3, a: .2, nimi: 'õpetaja Toomas', pose: 'seisab', jutt: ['rahu teile, ka Kakule', 'kujud vaatavad, käitu viisakalt', 'see võlv on kõrgem kui su mured', 'torni uks on õues', 'istu natuke, keegi ei kiirusta'], look: { top: 0x121214, hair: 0x8a8278, age: 49 } });
        K.inimene({ x: 2.6, z: -13.9, a: PI, nimi: 'memm Leida', pose: 'istub', jutt: ['tasa, poiss, ma mõtlen', 'see kuju seal on minu moodi', 'pärast sõda oli siin ainult müür', 'nii ilusaks tehti uuesti'], look: { top: 0x3a4a6a, hair: 0xe6e6e6, female: 1, age: 82 } });
        tegu('kuunal', 9.2, -35, 'Süüta küünal', () => { const g = G(); leek.visible = true; o.kuunal = 1; heli(K, 'sammud'); g.say(g.P, K.pick(['ema terviseks', 'poiste eest', 'et jalad koju viiks']), 2.4); if (!o.kp) { o.kp = 1; g.add(50, 'süütasid küünla'); } });
        tegu('kujud', 7.6, -20.4, 'Vaata kujusid', () => { const g = G(); g.say(g.P, K.pick(['see on täpselt Torja', 'üks vaatab mulle otsa', 'igaühel oma mure']), 2.6); if (!o.kj) { o.kj = 1; g.add(60, 'leidsid oma näo savist'); } }, 2.2);
        tegu('karp', 3.2, -6.6, 'Pane euro karpi', () => { const g = G(); if (!g.maksa?.(1)) return g.say(g.P, 'tasku on tühi', 2); heli(K, 'klirin'); g.say(g.P, K.pick(['uute kujude jaoks', 'võta, ära küsi']), 2); if (!o.euro) { o.euro = 1; g.add(80, 'toetasid kirikut'); } }, 1.3);
        tegu('onn', 0, -40, 'Küsi õnnistust', () => { const g = G(); g.say(opet, K.pick(['mine rahuga', 'sõitke vaikselt', 'hoidke üksteist']), 2.8); if (!o.onn) { o.onn = 1; g.add(70, 'said õnnistuse kaasa'); } }, 1.8);
      } }
    }, tapp: []
  });
}
