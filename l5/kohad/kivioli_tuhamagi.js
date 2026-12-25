// Kiviõli adventure centre on the man-made ash hill, the highest in the Baltics: dark wooden house at the foot with a café and a ski rental, two ski slopes, T-bar lift, zip line from the top, motor track with bikes, a tube run. Frame: the middle of the slope, +x east, +z south and uphill.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, OX = 125860, OZ = 3600, FY = 51.9;
  const M0 = [[27.8, -181.2], [10.5, -185.5], [1.3, -185.7], [-3.5, -184.5], [-19, -183.2], [-20.7, -204.5], [-10, -207], [-2.5, -208], [4, -207.7], [8.8, -206], [32.5, -200]];
  const UKS = [4, -185.62];
  const PUU = 0x3a302c, PUU2 = 0x4a3c34, OR = 0xe8781e, KL = 0x86b4c8, TU = 0x54565a, TUH = 0x6a675f, LUMI = 0xeef4f8, METALL = 0x9aa4ac, KOLL = 0xe8c030, VA = 0xf2eee4;
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    const kast = (m, x0, y0, z0, x1, y1, z1) => { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); };
    const latt = (m, a, b, r = .06) => { const d = new T.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), u = Math.abs(d.y) > d.length() * .9 ? new T.Vector3(1, 0, 0) : new T.Vector3(0, 1, 0), s = new T.Vector3().crossVectors(d, u).setLength(r), t = new T.Vector3().crossVectors(d, s).setLength(r), p = (q, i, j) => [q[0] + s.x * i + t.x * j, q[1] + s.y * i + t.y * j, q[2] + s.z * i + t.z * j]; for (const [i, j, k, l] of [[1, 1, -1, 1], [-1, 1, -1, -1], [-1, -1, 1, -1], [1, -1, 1, 1]]) nel(m, p(a, i, j), p(b, i, j), p(b, k, l), p(a, k, l)); };
    return { kolm, nel, kast, latt, lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } } };
  };
  const maa = (K, x, z) => World.ground(OX + x, OZ + z) - K.raam.y;
  const maaMin = (K, x, z) => Math.min(maa(K, x, z), maa(K, x + 1, z), maa(K, x, z + 1));
  const tees = (pts, s) => { const o = []; for (let i = 0; i + 1 < pts.length; i++) { const [ax, az] = pts[i], [bx, bz] = pts[i + 1], n = Math.max(1, Math.ceil(Math.hypot(bx - ax, bz - az) / s)); for (let j = 0; j < n; j++) o.push([ax + (bx - ax) * j / n, az + (bz - az) * j / n]); } o.push(pts[pts.length - 1]); return o; };
  const riba = (K, P, m, pts, w, lift = .35, n = 4) => { const l = tees(pts, 5), e = l.map((p, i) => { const a = l[Math.max(0, i - 1)], b = l[Math.min(l.length - 1, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, sx = -(b[1] - a[1]) / d, sz = (b[0] - a[0]) / d, q = []; for (let k = 0; k <= n; k++) { const t = (k / n - .5) * w, x = p[0] + sx * t, z = p[1] + sz * t; q.push([x, maa(K, x, z) + lift, z]); } return q; }); for (let i = 0; i + 1 < e.length; i++) for (let k = 0; k < n; k++) P.nel(m, e[i][k], e[i][k + 1], e[i + 1][k + 1], e[i + 1][k]); };
  const NOLV1 = [[16, 236], [0, 160], [-8, 60], [-14, -60], [-6, -130]], NOLV2 = [[38, 240], [52, 150], [46, 40], [44, -90], [36, -140]];
  const TOSTUK = [[-32, -138], [8, 248]], TROSS = [[34, 262], [58, -142]];
  const RADA = [[-60, -150], [-105, -160], [-128, -110], [-100, -80], [-118, -40], [-82, -20], [-52, -55], [-78, -95], [-55, -120], [-60, -150]];
  const RONGAS = [[-52, 70], [-58, 0], [-56, -100]];
  let PILT;
  const sildid = K => PILT ||= (() => { const m = K.tex(512, 256, g => { const t = (s, x, y, z, c, w = 500) => { g.fillStyle = c; g.font = `bold ${z}px "Lilita One","Arial Black",sans-serif`; g.textBaseline = 'middle'; g.fillText(s, x, y, w); }; g.fillStyle = '#e8781e'; g.fillRect(0, 0, 512, 80); t('TUHAMÄE SEIKLUS', 256, 42, 52, '#fff'); g.fillStyle = '#22262e'; g.fillRect(0, 80, 512, 60); t('KOHVIK  •  LAENUTUS', 256, 112, 34, '#f2eee4'); g.fillStyle = '#f2eee4'; g.fillRect(0, 140, 256, 116); t('TIPP 90 m', 128, 176, 40, '#22262e', 240); t('Baltimaade kõrgeim', 128, 220, 24, '#22262e', 240); g.fillStyle = '#c43a2a'; g.fillRect(256, 140, 256, 116); t('TROSS 700 m', 384, 176, 38, '#fff', 240); t('nutta võib all', 384, 220, 26, '#fff', 240); }); m.emissiveIntensity = .2; return m; })();
  const silt = (P, K, a, b, c, d, u0, v0, u1, v1) => P.nel(sildid(K), a, b, c, d, [[u0 / 512, 1 - v1 / 256], [u1 / 512, 1 - v1 / 256], [u1 / 512, 1 - v0 / 256], [u0 / 512, 1 - v0 / 256]]);
  const maja = (K, P, lahe, Y) => {
    for (let i = 0; i < M0.length; i++) {
      const a = M0[i], b = M0[(i + 1) % M0.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), dx = (b[0] - a[0]) / L, dz = (b[1] - a[1]) / L; let nx = dz, nz = -dx; if (nx * ((a[0] + b[0]) / 2 - 6) + nz * ((a[1] + b[1]) / 2 + 196) < 0) { nx = -nx; nz = -nz; }
      const p = (s, y, o = 0) => [a[0] + dx * s + nx * o, y, a[1] + dz * s + nz * o];
      const kv = (m, s0, s1, y0, y1, o) => { const q = [p(s0, y0, o), p(s1, y0, o), p(s1, y1, o), p(s0, y1, o)]; if (dx * nz - dz * nx > 0) P.nel(m, q[0], q[1], q[2], q[3]); else P.nel(m, q[1], q[0], q[3], q[2]); };
      kv(PUU, 0, L, Y - 3, Y + 9.6, 0); kv(OR, 0, L, Y + 6.3, Y + 7, .03); kv(TU, 0, L, Y + 9.6, Y + 11, .15); kv(TU, 0, L, Y - 3, Y + .2, .04);
      if (!lahe) continue;
      const lounas = nz > .7;
      for (let s = 1.4; s < L - 1.6; s += 2.6) { if (lounas) { kv(VA, s - .08, s + 1.98, Y + .2, Y + 3.45, .03); kv(KL, s, s + 1.9, Y + .28, Y + 3.37, .05); } else kv(KL, s, s + 1.4, Y + 1, Y + 2.6, .05); kv(KL, s, s + 1.4, Y + 4.2, Y + 5.8, .05); kv(KL, s, s + 1.4, Y + 7.5, Y + 8.9, .05); }
      for (let s = .7; s < L; s += 1.3) kv(PUU2, s, s + .12, Y + 7, Y + 9.6, .04);
    }
    for (let i = 1; i + 1 < M0.length; i++) { const t = p => [p[0], Y + 10.9, p[1]]; P.kolm(0x2e3034, t(M0[0]), t(M0[i]), t(M0[i + 1])); P.kolm(0x2e3034, t(M0[0]), t(M0[i + 1]), t(M0[i])); }
    if (lahe) {
      silt(P, K, [-.6, Y + 9, -185], [10.6, Y + 9, -185.2], [10.6, Y + 10.8, -185.2], [-.6, Y + 10.8, -185], 0, 0, 512, 80);
      silt(P, K, [1.3, Y + 3.55, -185.5], [6.7, Y + 3.55, -185.5], [6.7, Y + 4.15, -185.5], [1.3, Y + 4.15, -185.5], 0, 80, 512, 140);
      const [ux, uz] = UKS; P.kast(OR, ux - 1.35, Y, uz - .1, ux + 1.35, Y + 3, uz + .12); P.kast(0x202428, ux - 1.1, Y, uz + .1, ux + 1.1, Y + 2.75, uz + .15); P.kast(KL, ux - 1, Y + .1, uz + .14, ux - .05, Y + 2.65, uz + .17); P.kast(KL, ux + .05, Y + .1, uz + .14, ux + 1, Y + 2.65, uz + .17);
      P.kast(TU, ux - 2.5, Y + 3.2, uz - .1, ux + 2.5, Y + 3.45, uz + 1.6);
    }
  };
  const lumi = () => { const m = new Date().getMonth(); return m < 3 || m > 10; };
  const tipp = (K, P, lahe) => {
    const x = 20, z = 258, y = Math.max(maa(K, x - 6, z - 5), maa(K, x + 6, z - 5), maa(K, x - 6, z + 5), maa(K, x + 6, z + 5), maa(K, x, z)) + .3;
    for (const [i, j] of [[-6, -5], [6, -5], [-6, 5], [6, 5]]) P.kast(0x6a5030, x + i - .18, maaMin(K, x + i, z + j) - .5, z + j - .18, x + i + .18, y, z + j + .18);
    P.kast(0x8a6a44, x - 6.4, y - .25, z - 5.4, x + 6.4, y, z + 5.4);
    if (!lahe) return y;
    for (const [a, b, c, d] of [[-6.4, -5.4, 6.4, -5.4], [-6.4, 5.4, 6.4, 5.4], [-6.4, -5.4, -6.4, 5.4], [6.4, -5.4, 6.4, 5.4]]) { if (b == -5.4 && d == -5.4) continue; for (const h of [.6, 1.05]) P.latt(VA, [x + a, y + h, z + b], [x + c, y + h, z + d], .05); }
    for (const i of [-6.4, -2, 2, 6.4]) P.latt(VA, [x + i, y, z + 5.4], [x + i, y + 1.05, z + 5.4], .06);
    P.latt(METALL, [x - 5, y, z + 3], [x - 5, y + 7, z + 3], .1); P.kolm(0x1c6ab8, [x - 5, y + 7, z + 3], [x - 2.4, y + 6.4, z + 3], [x - 5, y + 5.8, z + 3]); P.kolm(0x1c6ab8, [x - 5, y + 7, z + 3], [x - 5, y + 5.8, z + 3], [x - 2.4, y + 6.4, z + 3]);
    P.kast(TU, x - 1.4, y, z + 4.6, x - 1.2, y + 1.6, z + 4.75); P.kast(TU, x + 1.2, y, z + 4.6, x + 1.4, y + 1.6, z + 4.75);
    silt(P, K, [x + 1.5, y + 1.1, z + 4.55], [x - 1.5, y + 1.1, z + 4.55], [x - 1.5, y + 2.4, z + 4.55], [x + 1.5, y + 2.4, z + 4.55], 0, 140, 256, 256);
    return y;
  };
  Koht({
    id: 'kivioli_tuhamagi', nimi: 'Kiviõli tuhamägi', x: OX, z: OZ, a: 0, r: 230, kaugus: 900, etak: [6716754], takso: [125850, 3440, 0],
    valis(K) {
      const G = () => K.G, o = K.o, P = Pliiats(K), Y = FY - K.raam.y, heli = n => G()?.fx?.(n), talv = lumi();
      maja(K, P, 1, Y);
      for (let i = 0; i < M0.length; i++) { const a = M0[i], b = M0[(i + 1) % M0.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]); K.kastR((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.atan2(-(b[1] - a[1]), b[0] - a[0]), L / 2, .15, Y - 3, Y + 11, null); }
      const R = maa(K, UKS[0], -180.5); K.pind(1, -185.7, 7, -183.4, Y); K.pind(1, -183.4, 7, -180.5, (x, z) => Y + (R - Y) * (z + 183.4) / 2.9);
      P.nel(0x8a6a44, [1, Y, -183.4], [7, Y, -183.4], [7, Y, -185.7], [1, Y, -185.7]); P.nel(0x8a6a44, [1, R + .03, -180.5], [7, R + .03, -180.5], [7, Y, -183.4], [1, Y, -183.4]);
      for (const x of [-7, -11, -15]) K.asi('pink', x, -181.4, 0, { y: maa(K, x, -181.4) });
      for (let i = 0; i < 9; i++) { const x = 12 + i * .55, z = -183.6 - i * .13, y = maa(K, x, z), c = [0xd8342c, 0x2f6fd8, 0xe8c030, 0x3a9a4a][i % 4]; P.latt(c, [x - .08, y, z + .35], [x - .08, y + 1.75, z - .15], .045); P.latt(c, [x + .12, y, z + .35], [x + .12, y + 1.75, z - .15], .045); }
      P.latt(METALL, [11.6, Y + .8, -183.55], [16.9, Y + .8, -184.85], .05);
      const nolv = talv ? LUMI : TUH; riba(K, P, nolv, NOLV1, 20); riba(K, P, nolv, NOLV2, 15);
      for (const l of [NOLV1, NOLV2]) tees(l, 32).forEach(([x, z], i) => { if (!i) return; for (const s of [-1, 1]) { const q = x + s * (l == NOLV1 ? 10.6 : 8), y = maa(K, q, z); P.latt(i % 2 ? 0xd8342c : 0x2f6fd8, [q, y, z], [q, y + 1.6, z], .05); } });
      for (const [x, z] of [[-20, -100], [-22, 20], [-16, 120], [62, -40], [66, 90], [56, 190]]) { const y = maa(K, x, z); P.latt(METALL, [x, y - .5, z], [x, y + 9, z], .14); P.kast(K.mat(0xfff6d0, { emissive: 0x6a6040 }), x - .8, y + 9, z - .25, x + .8, y + 9.5, z + .25); K.ring(x, z, .3, y - 1, y + 9); }
      { const [[ax, az], [bx, bz]] = TOSTUK, n = 11, at = t => [ax + (bx - ax) * t, az + (bz - az) * t]; let e = null; for (let i = 0; i <= n; i++) { const [x, z] = at(i / n), y = maa(K, x, z); P.latt(METALL, [x, y - .5, z], [x, y + 6, z], .18); P.latt(METALL, [x - 1.4, y + 6, z], [x + 1.4, y + 6, z], .1); K.ring(x, z, .3, y - 1, y + 6); if (e) for (const s of [-1.3, 1.3]) { P.latt(0x2a2c30, [e[0] + s, e[1] + 6.1, e[2]], [x + s, y + 6.1, z], .035); const m = [(e[0] + x) / 2 + s, (e[1] + y) / 2 + 6.1, (e[2] + z) / 2]; P.latt(0x2a2c30, m, [m[0], m[1] - 3.4, m[2]], .03); P.latt(KOLL, [m[0] - .5, m[1] - 3.4, m[2]], [m[0] + .5, m[1] - 3.4, m[2]], .06); } e = [x, y, z]; }
        const y = maa(K, ax, az); P.kast(0xc43a2a, ax - 3.6, y - .5, az - 3, ax - 1.8, y + 2.6, az - .6); P.kast(TU, ax - 3.8, y + 2.6, az - 3.2, ax - 1.6, y + 2.8, az - .4); K.takista(ax - 3.6, y - 1, az - 3, ax - 1.8, y + 2.6, az - .6); }
      const ty = tipp(K, P, 1); K.pind(13.6, 252.6, 26.4, 263.4, ty); K.pind(13.6, 248, 26.4, 252.6, (x, z) => { const t = (z - 248) / 4.6; return maa(K, x, 248) * (1 - t) + ty * t; });
      P.nel(0x8a6a44, [13.6, maa(K, 13.6, 248) + .05, 248], [13.6, ty, 252.6], [26.4, ty, 252.6], [26.4, maa(K, 26.4, 248) + .05, 248]);
      K.takista(13.5, ty - 1, 263.3, 26.5, ty + 1.2, 263.6); K.takista(13.4, ty - .4, 252.6, 13.7, ty + 1.2, 263.5);
      const [[zx, zz], [lx, lz]] = TROSS, zy = maa(K, zx, zz) + 9, ly = maa(K, lx, lz) + 4;
      for (const [x, z, y] of [[zx, zz, zy], [lx, lz, ly]]) { for (const s of [-1.3, 1.3]) { P.latt(0x6a5030, [x + s, maa(K, x + s, z) - .5, z], [x + s * .5, y + .6, z], .2); K.ring(x + s, z, .3, y - 10, y); } P.latt(0x6a5030, [x - .8, y + .4, z], [x + .8, y + .4, z], .18); }
      P.latt(0x1c1e22, [zx, zy + .3, zz], [lx, ly + .3, lz], .05);
      P.latt(0x1c1e22, [zx, zy + .3, zz], [zx, maa(K, zx, zz + 6), zz + 6], .04);
      { const x = zx - 2.4, z = zz - 2.6, y = maa(K, x, z); P.latt(TU, [x - .8, y, z], [x - .8, y + 1.2, z], .06); P.latt(TU, [x + .8, y, z], [x + .8, y + 1.2, z], .06); silt(P, K, [x + 1.1, y + .9, z - .02], [x - 1.1, y + .9, z - .02], [x - 1.1, y + 1.9, z - .02], [x + 1.1, y + 1.9, z - .02], 256, 140, 512, 256); }
      { const y = maa(K, lx, lz - 5); for (let i = -2; i <= 2; i++) P.kast(i % 2 ? 0x2f6fd8 : 0xd8342c, lx + i * .9 - .42, y - .2, lz - 5.4, lx + i * .9 + .42, y + 1.1, lz - 4.7); }
      riba(K, P, 0x7a5a3a, RADA, 7, .3, 3);
      for (const [x, z] of [[-105, -160], [-100, -80], [-82, -20], [-55, -120]]) { const y = maa(K, x, z); for (let i = -1; i <= 1; i++) { P.kast(0x1a1a1c, x + i * 1.1 - .5, y, z + 4.6, x + i * 1.1 + .5, y + .7, z + 5.6); } K.takista(x - 1.7, y - 1, z + 4.6, x + 1.7, y + .7, z + 5.6); }
      for (const [x, z] of [[-116, -135], [-90, -28], [-66, -75]]) { const y = maa(K, x, z); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2, b = (i + 1) / 8 * PI * 2; P.kolm(0x6a4a2e, [x + Math.cos(b) * 4, y, z + Math.sin(b) * 4], [x + Math.cos(a) * 4, y, z + Math.sin(a) * 4], [x, y + 1.6, z]); } }
      { const y = maa(K, -60, -150); for (const s of [-4.4, 4.4]) { P.latt(OR, [-60 + s * .4, y - .5, -150 + s], [-60 + s * .4, y + 4, -150 + s], .22); K.ring(-60 + s * .4, -150 + s, .3, y - 1, y + 4); } P.latt(OR, [-61.8, y + 4, -154.4], [-58.2, y + 4, -145.6], .35); }
      riba(K, P, talv ? 0xbcd4e6 : 0x3a7a3a, RONGAS, 4.5, .4, 2);
      for (const [x, z] of RONGAS) { const y = maa(K, x, z); for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2, b = (i + 1) / 10 * PI * 2, q = (t, r, h) => [x + 4 + Math.cos(t) * r, y + h, z + Math.sin(t) * r]; P.nel(i % 2 ? 0xd8342c : 0x2f6fd8, q(b, .9, .5), q(a, .9, .5), q(a, .35, .65), q(b, .35, .65)); P.nel(0x222222, q(a, .9, .5), q(b, .9, .5), q(b, .7, .1), q(a, .7, .1)); } }
      P.lopp();
      const pts = tees(RADA, 3), sõitjad = [0xd8342c, 0x2f9a4a, 0x2f6fd8].map((c, i) => { const g = new T.Group(), b = (x, y, z, w, h, d, col) => K.mesh(new T.BoxGeometry(w, h, d), K.mat(col), x, y, z, g); for (const z of [-.7, .7]) K.mesh(new T.CylinderGeometry(.36, .36, .18, 9).rotateZ(H2), K.mat(0x18181a), 0, .36, z, g); b(0, .7, 0, .3, .3, 1.3, c); b(0, 1.15, -.1, .45, .6, .3, c); K.mesh(new T.SphereGeometry(.2, 8, 6), K.mat(VA), 0, 1.6, 0, g); b(0, 1.05, .55, .7, .06, .06, 0x222222); g.userData.t = i * pts.length / 3; g.userData.v = 4.6 + i * .5; K.g.add(g); K.lahti(g); return g; });
      K.tick(dt => { for (const g of sõitjad) { const u = g.userData; u.t = (u.t + dt * u.v) % (pts.length - 1); const i = u.t | 0, f = u.t - i, [ax, az] = pts[i], [bx, bz] = pts[i + 1], x = ax + (bx - ax) * f, z = az + (bz - az) * f; g.position.set(x, maa(K, x, z) + .3, z); g.rotation.y = Math.atan2(bx - ax, bz - az); } });
      K.uks(UKS[0], -185.45, 0, { to: 'kohvik', label: 'Astu sisse', y: Y, w: 2 });
      const soit = (sek, tee, out, o2 = {}) => { const g = G(); if (g.P.sc) return; const koht = (x, y, z) => g.koht(K, x, z, 0, y); let t = 0; const [x0, y0, z0, f0] = tee(0), q = koht(x0, y0, z0), e = koht(...out.slice(0, 3)), sc = g.P.sc = { x: q.x, y: q.y, z: q.z, face: K.raam.a + f0, cam: [K.raam.a + f0 + PI, .22, 7], out: [e.x, e.y, e.z, K.raam.a + out[3]], pose: o2.pose || ((m, t) => { g.sit?.(m, t); }) };
        const lopp = () => { if (g.P.sc !== sc) return; g.P.sc = null; g.P.p.set(e.x, e.y + .1, e.z); g.P.v.set(0, 0, 0); g.P.face = sc.out[3]; o2.parast?.(); };
        K.tick(dt => { if (g.P.sc !== sc) return; t += dt; const [x, y, z, f] = tee(Math.min(1, t / sek)), v = koht(x, y, z); sc.x = v.x; sc.y = v.y; sc.z = v.z; sc.face = K.raam.a + f; if (t >= sek) lopp(); }); sc.lopp = lopp; };
      K.tegu({ id: 'maha', x: 0, z: 0, sc: 1, on: () => !!G().P.sc?.lopp, label: 'Hüppa maha', fn: () => G().P.sc?.lopp() });
      const yles = [-30, -137], yf = Math.atan2(TOSTUK[1][0] - TOSTUK[0][0], TOSTUK[1][1] - TOSTUK[0][1]);
      K.tegu({ id: 'tostuk', x: yles[0], z: yles[1], y: maa(K, ...yles), r: 2.6, label: 'Sõida tõstukiga üles', fn: () => { heli('clank'); soit(18, u => { const x = TOSTUK[0][0] + 1.3 + (TOSTUK[1][0] - TOSTUK[0][0]) * u, z = TOSTUK[0][1] + (TOSTUK[1][1] - TOSTUK[0][1]) * u; return [x, maa(K, x, z) + .3, z, yf]; }, [13, maa(K, 13, 247), 247, 0], { pose: () => {}, parast: () => { G().say(G().P, K.pick(['tagumik on külmunud', 'vaade on päris hea', 'nii kõrgel pole ma kaine olnud']), 2.6); if (!o.ule) { o.ule = 1; G().add(120, 'jõudsid tuhamäe tippu'); } } }); } });
      K.tegu({ id: 'tross', x: 24, z: 259, y: ty, r: 3.2, label: 'Lase trossiga alla 8 €', fn: () => { const g = G(); if (!g.maksa(8)) return g.say(g.P, 'raha pole, jalgsi siis', 2.4); heli('swing'); g.say(g.P, 'AAAAAAAAA', 3); soit(17, u => { const e = u * u * (3 - 2 * u); return [zx + (lx - zx) * e, zy + (ly - zy) * e - Math.sin(e * PI) * 2.5 - 2, zz + (lz - zz) * e, PI - .03]; }, [lx, maa(K, lx, lz - 3), lz - 3, PI], { pose: (m, t) => { m.armL?.rotation.set(-3, 0, .2); m.armR?.rotation.set(-3, 0, -.2); m.legL && (m.legL.rotation.x = -.7); m.legR && (m.legR.rotation.x = -.5 + Math.sin(t * 6) * .2); }, parast: () => { g.say(g.P, K.pick(['püksid on kuivad. vist', 'uuesti! või pigem mitte', 'kerge oli. ma ei nutnud']), 2.8); if (!o.tross) { o.tross = 1; g.add(200, 'lasid trossiga tuhamäelt alla'); } } }); } });
      K.tegu({ id: 'vaade', x: 17, z: 260, y: ty, r: 3, label: 'Vaata kaugele', fn: () => { const g = G(); g.say(g.P, ['näen Kiviõli korstnaid', 'seal on meri v', 'opel on sipelga suurune', 'tuhk, aga ilus tuhk'][(o.vaade = (o.vaade || 0) + 1) % 4], 2.6); if (o.vaade == 1) g.add(60, 'vaatasid üle Ida-Virumaa'); } });
      K.tegu({ id: 'karju', x: 22, z: 255, y: ty, r: 2.4, label: 'Karju tipust', fn: () => { const g = G(); g.say(g.P, 'ÕLLEEEEE', 2.4); K.G.hiljem?.(2.6, () => g.say(g.P, 'kaja vastas: ei ole', 2.4)); } });
      const rz = RONGAS[0]; K.tegu({ id: 'rongas', x: rz[0] + 4, z: rz[1], y: maa(K, rz[0] + 4, rz[1]), r: 2.4, label: 'Lase rõngaga alla', fn: () => { const g = G(); heli('swing'); g.say(g.P, 'IIIHAAA', 2); soit(9, u => { const s = u * 2, i = Math.min(1, s | 0), f = s - i, a = RONGAS[i], b = RONGAS[i + 1], x = a[0] + (b[0] - a[0]) * f, z = a[1] + (b[1] - a[1]) * f; return [x, maa(K, x, z) + .35, z, Math.atan2(b[0] - a[0], b[1] - a[1]) + u * 14]; }, [RONGAS[2][0] + 3, maa(K, RONGAS[2][0] + 3, RONGAS[2][1]), RONGAS[2][1], PI], { parast: () => { g.say(g.P, 'süda jäi poolele teele', 2.4); if (!o.rongas) { o.rongas = 1; g.add(90, 'keerlesid rõngaga'); } } }); } });
      const juht = K.inimene({ x: -46, z: -148, y: maa(K, -46, -148), a: -1.9, nimi: 'rajamees Taavi', pose: 'seisab', jutt: ['kiiver pähe, aju jääb sisse', 'see küngas on tehtud tuhast. põletatud kivist', 'kross käib, opel ei käi', 'hüppad hästi, maandud halvasti'], look: { top: 0xe8781e, hair: 0x4a3420, age: 31 } });
      K.tegu({ id: 'kross', x: -46, z: -145, y: maa(K, -46, -145), r: 2, label: 'Küsi krossiratast', fn: () => { const g = G(); g.say(juht, K.pick(['lubadega või ilma. ilma ei saa', 'puhu enne siia', 'sinu näoga? ei']), 2.6); } });
    },
    kauge(K) { World.ground(OX, OZ); World.ground(125865, 3405); const P = Pliiats(K); maja(K, P, 0, FY - K.raam.y); const y = tipp(K, P, 0); P.latt(METALL, [15, y, 261], [15, y + 8, 261], .4); P.lopp(); },
    sees: {
      kohvik: { h: 4.2, valgus: { taevas: 0xfff0dc, maa: 0x80705c }, tee(K) {
        const G = () => K.G, o = K.o, Y = FY - K.raam.y, P = Pliiats(K), x0 = -5, x1 = 14, z0 = -202, z1 = -186, h = 4.2;
        const say = (w, t) => G().say(w, t, 2.6), tegu = (id, x, z, label, fn, r = 1.5) => K.tegu({ id, x, z, y: Y, r, label, fn });
        K.pind(x0, z0, x1, -185.6, Y);
        K.box(x0, Y - .2, z0, x1, Y, -185.6, K.mat(0x9a7248), false); K.box(x0, Y + h, z0, x1, Y + h + .2, -185.6, K.mat(0xd8cbb0), false);
        for (const [a, b, c, d] of [[x0 - .2, z0, x0, -185.6], [x1, z0, x1 + .2, -185.6], [x0, z0 - .2, x1, z0], [x0, -185.6, x1, -185.4]]) K.box(a, Y, b, c, Y + h, d, K.mat(0xc8a878));
        for (let x = x0 + 1.5; x < x1; x += 3) K.box(x - .1, Y + h - .25, z0, x + .1, Y + h, -185.6, K.mat(PUU), false);
        const vaade = K.tex(256, 128, g => { g.fillStyle = '#a8c4dc'; g.fillRect(0, 0, 256, 128); g.fillStyle = '#7a7870'; g.beginPath(); g.moveTo(0, 110); g.lineTo(150, 22); g.lineTo(256, 80); g.lineTo(256, 128); g.lineTo(0, 128); g.fill(); g.fillStyle = '#eef4f8'; g.beginPath(); g.moveTo(140, 30); g.lineTo(160, 28); g.lineTo(100, 110); g.lineTo(66, 110); g.fill(); g.fillRect(0, 108, 256, 20); g.fillStyle = '#333'; g.fillRect(146, 8, 3, 22); }); vaade.emissiveIntensity = .5;
        for (const x of [-3.6, -.6, 8.4, 11.4]) { P.nel(vaade, [x + 2.4, Y + .5, -185.62], [x, Y + .5, -185.62], [x, Y + 3.2, -185.62], [x + 2.4, Y + 3.2, -185.62], [[(x + 3.6) / 17.4, 0], [(x + 6) / 17.4, 0], [(x + 6) / 17.4, 1], [(x + 3.6) / 17.4, 1]]); P.kast(PUU, x + 1.17, Y + .5, -185.66, x + 1.23, Y + 3.2, -185.62); }
        P.kast(0x202428, UKS[0] - 1.1, Y, -185.66, UKS[0] + 1.1, Y + 2.7, -185.6); P.kast(KL, UKS[0] - .95, Y + .1, -185.68, UKS[0] - .05, Y + 2.6, -185.66); P.kast(KL, UKS[0] + .05, Y + .1, -185.68, UKS[0] + .95, Y + 2.6, -185.66);
        K.uks(UKS[0], -185.7, PI, { to: null, label: 'Mine välja', y: Y, w: 2 });
        K.uks(x0 + .05, -192, H2, { to: 'laenutus', label: 'Laenutusse', y: Y, w: 1.4 });
        P.kast(PUU, x0, Y, -192.8, x0 + .06, Y + 2.4, -191.2);
        silt(P, K, [1.2, Y + 3.2, z0 + .05], [7.8, Y + 3.2, z0 + .05], [7.8, Y + 4.1, z0 + .05], [1.2, Y + 4.1, z0 + .05], 0, 0, 512, 80);
        K.asi('baarilett', 4, -199.2, 0, { y: Y, w: 5 }); K.asi('pudeliriiul', 3, -201.7, 0, { y: Y }); K.asi('pudeliriiul', 5.4, -201.7, 0, { y: Y }); K.asi('kohvimasin', 1.7, -199.3, 0, { y: Y + 1.1 }); K.asi('olletapp', 5.4, -199.3, PI, { y: Y + 1.1 });
        for (const x of [2.6, 3.8, 5]) K.asi('baaripukk', x, -198.2, 0, { y: Y });
        const tiina = K.inimene({ x: 3.6, z: -200.3, y: Y, a: 0, nimi: 'Kaja letis', pose: 'seisab', jutt: ['soe supp, külm õu', 'kukkujatele on plaaster tasuta', 'tipus õlut ei müüda, veeretad alla', 'su näpud on sinised'], look: { top: 0xc43a2a, hair: 0x8a5a2a, age: 34, female: 1 } });
        tegu('olu', 4.6, -198, 'Osta õlu 5 €', () => { const g = G(); if (!g.maksa(5)) return say(tiina, 'raha enne, siis vaht'); g.take('beer'); say(tiina, 'mäe hinnaga, mitte minu süü'); }, 1.3);
        tegu('supp', 2.2, -198, 'Söö hernesuppi 4 €', () => { const g = G(); if (!g.maksa(4)) return say(tiina, 'lusikat saab tasuta'); g.fx('gulp'); say(g.P, K.pick(['soe jõudis varvasteni', 'herned teevad tõstukis tööd', 'kauss tühi, süda soe'])); if (!o.supp) { o.supp = 1; g.add(70, 'sõid mäejala suppi'); } }, 1.3);
        K.asi('kamin', 13.6, -196, -H2, { y: Y }); K.box(13.45, Y + 1.2, -196.45, 14, Y + h, -195.55, K.mat(0x8a5a44), false); K.valgus(13, Y + .8, -196, 0xff8a30, 7, 7);
        K.asi('vaip', 11.6, -196, 0, { y: Y }); K.asi('tugitool', 11, -197.6, PI * .2, { y: Y }); K.asi('tugitool', 11, -194.3, PI * .8, { y: Y }); K.iste(11, -197.6, PI * .2 + .5, { h: .44, y: Y });
        tegu('kamin', 12.4, -196, 'Soojenda käsi', () => { const g = G(); g.say(g.P, K.pick(['näpud tulid tagasi', 'sokk hakkas suitsema', 'siia ma jäängi']), 2.4); if (!o.soe) { o.soe = 1; g.add(40, 'sulasid üles'); } });
        for (const [x, z] of [[-1.5, -195], [8.2, -195], [-1.5, -189.5], [9, -189.5]]) { K.asi('laud', x, z, 0, { y: Y }); K.asi('tool', x - 1, z, H2, { y: Y }); K.asi('tool', x + 1, z, -H2, { y: Y }); K.iste(x - 1, z, H2, { h: .45, y: Y }); }
        K.inimene({ x: 9.05, z: -195, y: Y, a: -H2, nimi: 'suusataja Marko', pose: 'istub', jutt: ['kipsi saan jõuluks', 'sõitsin alla nelja sekundiga. osaliselt', 'suusk on veel seal üleval', 'ära küsi põlvede kohta'], look: { top: 0x2f9a4a, hair: 0x2a1a10, age: 29 } });
        const kaart = K.tex(256, 160, g => { g.fillStyle = '#f2eee4'; g.fillRect(0, 0, 256, 160); g.fillStyle = '#8a867c'; g.beginPath(); g.moveTo(10, 140); g.lineTo(130, 24); g.lineTo(246, 140); g.fill(); const j = (c, l, w) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); l.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); }; j('#2f6fd8', [[126, 30], [100, 80], [112, 110], [80, 140]], 5); j('#d8342c', [[134, 30], [160, 90], [150, 140]], 5); j('#111', [[132, 26], [228, 134]], 2); j('#e8781e', [[16, 150], [40, 134], [60, 152], [90, 146]], 3); g.fillStyle = '#22262e'; g.font = 'bold 18px sans-serif'; g.fillText('RAJAD', 128, 16); });
        P.nel(kaart, [9, Y + 1.3, z0 + .04], [11.8, Y + 1.3, z0 + .04], [11.8, Y + 3, z0 + .04], [9, Y + 3, z0 + .04]);
        tegu('kaart', 10.4, -201, 'Uuri rajakaarti', () => say(G().P, K.pick(['sinine rada on lastele. sobib mulle', 'punane rada. punane nagu mu nina', 'kriips otse alla on tross'])));
        P.lopp(); K.valgus(3, Y + 3.6, -198, 0xffe4bc, 9, 14); K.valgus(5, Y + 3.6, -190, 0xfff0d8, 8, 14);
      } },
      laenutus: { h: 3.6, valgus: { taevas: 0xf4f0ea, maa: 0x706860 }, tee(K) {
        const G = () => K.G, o = K.o, Y = FY - K.raam.y, P = Pliiats(K), x0 = -18, x1 = -5.2, z0 = -197, z1 = -186, h = 3.6;
        const tegu = (id, x, z, label, fn, r = 1.5) => K.tegu({ id, x, z, y: Y, r, label, fn });
        K.pind(x0, z0, x1, z1, Y); K.box(x0, Y - .2, z0, x1, Y, z1, K.mat(0x6a6c70), false); K.box(x0, Y + h, z0, x1, Y + h + .2, z1, K.mat(0xd8d4cc), false);
        for (const [a, b, c, d] of [[x0 - .2, z0, x0, z1], [x1, z0, x1 + .2, z1], [x0, z0 - .2, x1, z0], [x0, z1, x1, z1 + .2]]) K.box(a, Y, b, c, Y + h, d, K.mat(0xb89468));
        K.uks(x1 - .05, -192, -H2, { to: 'kohvik', label: 'Kohvikusse', y: Y, w: 1.4 }); P.kast(PUU, x1 - .06, Y, -192.8, x1, Y + 2.4, -191.2);
        for (let i = 0; i < 16; i++) { const x = -17 + i * .62, c = [0xd8342c, 0x2f6fd8, 0xe8c030, 0x3a9a4a, 0x8a3ab8][i % 5]; if (i % 5 == 4) P.kast(c, x - .14, Y + .15, z0 + .1, x + .14, Y + 1.7, z0 + .16); else { P.latt(c, [x - .08, Y + .1, z0 + .3], [x - .08, Y + 2, z0 + .06], .04); P.latt(c, [x + .1, Y + .1, z0 + .3], [x + .1, Y + 2, z0 + .06], .04); } }
        P.kast(TU, -17.3, Y + 1.2, z0, -7.2, Y + 1.28, z0 + .3); K.takista(-17.4, Y, z0, -7, Y + 2, z0 + .4);
        for (const y of [.35, .95, 1.55]) { P.kast(PUU2, x0, Y + y, -195.5, x0 + .5, Y + y + .05, -188.5); for (let z = -195.1; z < -188.8; z += .55) { P.kast(y > 1.2 ? [0xd8342c, 0x2f6fd8, 0xf2eee4][Math.abs(z * 7 | 0) % 3] : 0x222428, x0 + .08, Y + y + .05, z - .17, x0 + .4, Y + y + (y > 1.2 ? .3 : .42), z + .17); } } K.takista(x0, Y, -195.6, x0 + .55, Y + 2, -188.4);
        K.asi('baarilett', -10, -189.4, PI, { y: Y, w: 2.4 }); K.asi('pink', -13.5, -193, 0, { y: Y }); K.iste(-13.5, -193, 0, { h: .45, y: Y });
        const uno = K.inimene({ x: -10, z: -188.2, y: Y, a: PI, nimi: 'laenutaja Uno', pose: 'seisab', jutt: ['jala number? ära valeta', 'suusad tagasi, mitte pooled suusad', 'kiiver on kohustuslik. pea ka', 'see saabas on juba soe. ära küsi'], look: { top: 0x2f3a58, hair: 0x9a9a9a, age: 57, glasses: 1 } });
        tegu('suusk', -12, -195.2, 'Laena suusad 10 €', () => { const g = G(); if (!g.maksa(10)) return g.say(uno, 'kümme euri, pane kokku', 2.4); g.say(uno, K.pick(['vasak on vasak. vist', 'kukkumine on hinna sees', 'mõlemad samast paarist, lubasin']), 2.6); if (!o.suusk) { o.suusk = 1; g.add(100, 'laenutasid suusad'); } }, 1.8);
        tegu('saabas', -16.4, -192, 'Nuusuta saabast', () => { const g = G(); g.say(g.P, K.pick(['OEH', 'keegi elab seal sees', 'see oli number 46 ja juust']), 2.4); if (!o.saabas) { o.saabas = 1; g.add(30, 'nuusutasid võõrast saabast'); } });
        tegu('kiiver', -16.4, -189.4, 'Proovi kiivrit', () => G().say(G().P, K.pick(['nagu kosmonaut', 'mu pea on kandiline v', 'nüüd võib ka trossile']), 2.4));
        P.lopp(); K.valgus(-11, Y + 3.2, -192, 0xfff2dc, 9, 12);
      } }
    }, tapp: []
  });
}
