// Pühtitsa (Kuremäe) convent: the Dormition cathedral of red brick and white trim with five green onion domes, the Holy Gates with their bell tower, the fieldstone wall, convent houses with green roofs, round firewood ricks and the holy spring downhill. Quiet place: the jokes are only about our own crew. Frame: the west door of the cathedral, +z out to the west.
{
  const T = THREE, PI = Math.PI, OX = 159875.5, OZ = 20368.7, A = -1.403, CA = Math.cos(A), SA = Math.sin(A);
  const TE = 0xa85a42, VA = 0xeee8da, RO = 0x3f7258, KU = 0xd8ac3c, KI = 0x8f897e, PU = 0x7a5a3a, TU = 0x2c2420;
  const L = (X, Z) => [(X - OX) * CA - (Z - OZ) * SA, (X - OX) * SA + (Z - OZ) * CA];
  const WALLS = [[159841,20446,187,444],[159836,20402,187,444],[159830,20358,187,444],[159972,20313,70,122],[159980,20320,21,112],[159849,20323,98,370],[159872,20324,56,103],[159996,20357,28,206],[159893,20321,150,81],[159914,20315,99,371],[159939,20634,214,502],[159909,20597,224,446],[159878,20565,224,446],[159858,20529,193,417],[159848,20488,193,417],[160066,20464,46,76],[160011,20380,38,343],[160026,20396,53,90],[160036,20415,24,357],[160077,20547,297,305]];
  const HOUSES = [ // outline, wall height, colour
    [[[159862.5,20324.3],[159862.8,20326],[159864.5,20325.8],[159866,20335.8],[159861,20336.8],[159861.3,20338.3],[159857.5,20338.8],[159857.3,20337.3],[159852.5,20338],[159852,20335],[159849,20335.5],[159848.3,20331],[159851.3,20330.5],[159850.8,20327.8],[159856,20327],[159855.8,20325.5]], 5, VA],
    [[[159899.3,20321],[159904,20320.3],[159903.8,20318.5],[159907.3,20318],[159907.5,20319.5],[159912.8,20318.8],[159914.5,20329],[159909.8,20329.8],[159910,20331],[159906,20331.8],[159905.8,20330.3],[159900.8,20331]], 5, TE],
    [[[159924.5,20354],[159922.5,20340.5],[159932.8,20339],[159933,20340.8],[159934.8,20340.5],[159935.8,20347],[159934,20347.3],[159934.8,20352.5],[159931.5,20353],[159931.8,20354.8],[159928,20355.3],[159927.8,20353.5]], 5, VA],
    [[[159937.5,20360],[159940.5,20383],[159932.3,20384],[159932,20381.8],[159927.3,20382.3],[159924.3,20359],[159933.8,20357.8],[159934.3,20360.3]], 5.4, VA],
    [[[159926.3,20392.3],[159926.8,20396],[159923.5,20396.5],[159924.5,20402.8],[159927.8,20402.3],[159928.3,20406],[159901.5,20410],[159899.5,20396]], 6.4, TE],
    [[[159966.5,20311],[159953.8,20363],[159940.5,20359.8],[159950.5,20318],[159939.3,20317.3],[159939.5,20316],[159938.5,20316],[159938.8,20318.8],[159934.5,20319.3],[159934.3,20316.8],[159932.8,20316.8],[159931.8,20309.5],[159939.3,20308.5]], 6, VA],
    [[[159946.8,20406.5],[159944.8,20392],[159957.5,20390.3],[159958.8,20399.3],[159954.5,20399.8],[159955.3,20405.3]], 3.6, PU],
    [[[159945.8,20424],[159935.3,20425.5],[159935,20422.8],[159933,20423],[159932.3,20418.3],[159945.8,20416.5],[159946.3,20419.3],[159945,20419.3]], 3.4, PU],
    [[[159859.3,20401.5],[159859.8,20409],[159861.8,20408.8],[159862.3,20414.5],[159860.3,20414.5],[159860.8,20422.3],[159844.8,20423.5],[159844,20416],[159846.5,20415.8],[159846,20409.8],[159843.8,20410],[159843,20402.8]], 4.6, VA],
    [[[159845.8,20350.8],[159845.8,20352.3],[159849,20352],[159850.8,20366],[159840,20367.3],[159838.3,20353.5],[159842,20353],[159841.8,20351.3]], 5, TE],
    [[[159852.3,20377.8],[159854.3,20391.5],[159840.3,20393.5],[159838.5,20382.8],[159842.8,20382.3],[159842.3,20379.3]], 5, VA],
    [[[159830.8,20326],[159831.3,20335.5],[159827.3,20335.8],[159827.3,20333.8],[159824.8,20333.8],[159824.3,20326.3]], 8, VA],
    [[[159862.5,20437],[159849,20438.5],[159848,20431],[159861.8,20429.5]], 3.4, PU],
    [[[159859.3,20368.8],[159860.3,20369.5],[159860.3,20371.3],[159859.5,20372.3],[159857.5,20372.5],[159856.8,20371.8],[159856.5,20369.8],[159857.3,20368.8]], 3, VA]
  ];
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    const toru = (m, x, y, z, r0, r1, h, n = 8, a0 = 0, uk = 0) => { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r], u = [[i * uk, 0], [(i + 1) * uk, 0], [(i + 1) * uk, h / 1.6], [i * uk, h / 1.6]]; if (r1 > .001) nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h), uk ? u : undefined); else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } };
    return {
      kolm, nel, toru,
      kast(m, x0, y0, z0, x1, y1, z1) { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); },
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } }
    };
  };
  const sibul = (P, x, y, z, r, n = 10) => {
    const p = [[.72, 0], [1.08, .35], [1.16, .75], [.92, 1.2], [.5, 1.6], [.18, 1.95], [.04, 2.3]];
    for (let i = 1; i < p.length; i++) P.toru(RO, x, y + p[i - 1][1] * r, z, p[i - 1][0] * r, p[i][0] * r, (p[i][1] - p[i - 1][1]) * r, n);
    const t = y + 2.3 * r, h = r * .9; P.toru(KU, x, t - .1, z, r * .12, r * .12, r * .2, 6); P.kast(KU, x - .06, t, z - .06, x + .06, t + h, z + .06); P.kast(KU, x - .05, t + h * .62, z - h * .28, x + .05, t + h * .74, z + h * .28);
  };
  const trumm = (P, x, y, z, r, h, k = 8) => { P.toru(VA, x, y, z, r * 1.06, r * 1.06, .25, k); P.toru(TE, x, y + .25, z, r, r, h - .5, k); P.toru(VA, x, y + h - .25, z, r * 1.12, r * 1.12, .25, k); for (let i = 0; i < k; i++) { const a = (i + .5) / k * PI * 2, s = Math.sin(a), c = Math.cos(a), R = r * Math.cos(PI / k) + .04, w = r * .16, q = (u, v) => [x + s * R + c * u, y + .25 + v, z + c * R - s * u]; P.nel(TU, q(-w, h * .15), q(w, h * .15), q(w, h * .6), q(-w, h * .6)); } };
  const kaar = (P, m, x, y, z, a, w, h, d = .04) => { const c = Math.cos(a), s = Math.sin(a), l = [[-w / 2, 0], [w / 2, 0]]; for (let i = 0; i <= 6; i++) { const q = i / 6 * PI; l.push([Math.cos(q) * w / 2, h - w / 2 + Math.sin(q) * w / 2]); } const p = ([i, j]) => [x + i * c + d * s, y + j, z - i * s + d * c]; for (let i = 0; i < l.length; i++) P.kolm(m, p([0, h * .45]), p(l[i]), p(l[(i + 1) % l.length])); };
  const aken = (P, x, y, z, a, w, h) => { kaar(P, VA, x, y - .12, z, a, w + .36, h + .3, .03); kaar(P, 0x2e3a48, x, y, z, a, w, h, .06); };
  const sein = (P, m, a, b, y0, y1) => P.nel(m, [a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]]);
  const kirik = (P, lahe) => {
    const karp = (x0, z0, x1, z1, h) => { sein(P, TE, [x0, z1], [x1, z1], -1, h); sein(P, TE, [x1, z0], [x0, z0], -1, h); sein(P, TE, [x1, z1], [x1, z0], -1, h); sein(P, TE, [x0, z0], [x0, z1], -1, h); if (lahe) { P.kast(KI, x0 - .12, -1, z0 - .12, x1 + .12, .8, z1 + .12); P.kast(VA, x0 - .2, h - .5, z0 - .2, x1 + .2, h, z1 + .2); } };
    const telk = (x0, z0, x1, z1, y, h) => { const X = (x0 + x1) / 2, Z = (z0 + z1) / 2, t = [X, y + h, Z]; P.kolm(RO, [x0, y, z1], [x1, y, z1], t); P.kolm(RO, [x1, y, z0], [x0, y, z0], t); P.kolm(RO, [x1, y, z1], [x1, y, z0], t); P.kolm(RO, [x0, y, z0], [x0, y, z1], t); };
    karp(-9.2, -30, 9.2, -8, 11); telk(-9.5, -30.3, 9.5, -7.7, 11, 3.4);
    karp(-5.2, -8, 5.2, -.6, 8.4); telk(-5.5, -8, 5.5, -.3, 8.4, 2.6);
    const AP = [[-7, -30], [-6, -34.5], [-2.5, -37.2], [2.5, -37.2], [6, -34.5], [7, -30]];
    for (let i = 0; i < 5; i++) { const a = AP[i], b = AP[i + 1]; sein(P, TE, b, a, -1, 8); P.kolm(RO, [b[0] * 1.04, 8, b[1]], [a[0] * 1.04, 8, a[1]], [0, 11.4, -30]); if (lahe) { const w = Math.atan2(b[1] - a[1], -(b[0] - a[0])); sein(P, VA, b, a, 7.5, 8.02); aken(P, (a[0] + b[0]) / 2, 2.6, (a[1] + b[1]) / 2, Math.atan2(a[1] - b[1], b[0] - a[0]), 1, 3.2); } }
    sein(P, TE, [-2.6, 2.6], [-1.3, 2.6], -.5, 4.2); sein(P, TE, [1.3, 2.6], [2.6, 2.6], -.5, 4.2); sein(P, TE, [-1.3, 2.6], [1.3, 2.6], 3.2, 4.2);
    sein(P, TE, [2.6, 2.6], [2.6, -.6], -.5, 4.2); sein(P, TE, [-2.6, -.6], [-2.6, 2.6], -.5, 4.2); P.kast(VA, -2.8, 4.2, -.6, 2.8, 4.55, 2.8); telk(-2.9, -.8, 2.9, 2.9, 4.55, 3.2); sibul(P, 0, 7.5, 1.05, .55, 8);
    for (const s of [-1, 1]) P.kast(VA, s * 1.3 - .18, 0, 2.45, s * 1.3 + .18, 3.2, 2.75);
    P.nel(VA, [-1.3, 3.2, 2.62], [1.3, 3.2, 2.62], [0, 4.1, 2.62], [0, 4.1, 2.62]);
    kaar(P, KU, 0, 4.9, -.6, 0, 1.9, 2.3, .05); kaar(P, 0x2a5a8a, 0, 5.05, -.6, 0, 1.55, 2, .09);
    kaar(P, 0x4a3022, 0, 0, -.6, 0, 2, 3, .06);
    trumm(P, 0, 12.6, -19, 4, 6.4, 10); sibul(P, 0, 19, -19, 3.7, lahe ? 12 : 8);
    for (const x of [-6.4, 6.4]) for (const z of [-11.5, -26.5]) { trumm(P, x, 10.8, z, 1.9, 4.6); sibul(P, x, 15.4, z, 1.9, 8); }
    if (!lahe) return;
    const kok = (x, z, a, w) => { kaar(P, VA, x, 11, z, a, w, w * .66, .06); kaar(P, TE, x, 11.1, z, a, w - .5, w * .66 - .35, .1); };
    for (const s of [-1, 1]) {
      for (const z of [-11.7, -19, -26.3]) { kok(s * 9.2, z, s * PI / 2, 6.6); aken(P, s * 9.2, 6.6, z - 1.1, s * PI / 2, 1.1, 2.9); aken(P, s * 9.2, 6.6, z + 1.1, s * PI / 2, 1.1, 2.9); aken(P, s * 9.2, 1.6, z, s * PI / 2, 1.2, 2.4); }
      for (const z of [-15.35, -22.65]) P.kast(VA, s * 9.2 - .25, .8, z - .28, s * 9.2 + .25, 11, z + .28);
      aken(P, s * 5.2, 2, -4.3, s * PI / 2, 1.3, 3.4);
      aken(P, s * 3.7, 2.2, -.6, 0, 1, 3); aken(P, s * 7.2, 2.2, -8, 0, 1.2, 3); aken(P, s * 7.2, 6.8, -8, 0, 1, 2.6);
      kok(s * 6, -8, 0, 5.6); kok(s * 6, -30, PI, 5.6);
    }
    kok(0, -8, 0, 5.4);
  };
  const maja = (K, P, [pts, h, col], gy) => {
    const p = pts.map(q => L(...q)), n = p.length, y0 = Math.max(...p.map(q => gy(...q))), lo = Math.min(...p.map(q => gy(...q))) - .4, H = y0 + h;
    const norm = i => { const a = p[i], b = p[(i + 1) % n], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) || 1; return [-dz / l, dx / l, l]; };
    const ins = p.map((q, i) => { const u = norm((i + n - 1) % n), v = norm(i), k = Math.max(.35, 1 + u[0] * v[0] + u[1] * v[1]), o = Math.min(2.4, Math.max(1, Math.min(u[2], v[2]) * .6)); return [q[0] + (u[0] + v[0]) / k * o, q[1] + (u[1] + v[1]) / k * o]; });
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n, a = p[i], b = p[j], [nx, nz, l] = norm(i), w = Math.atan2(-nx, -nz);
      sein(P, col, b, a, lo, H); sein(P, KI, [b[0] - nx * .05, b[1] - nz * .05], [a[0] - nx * .05, a[1] - nz * .05], lo, y0 + .5); sein(P, col == VA ? RO : VA, [b[0] - nx * .08, b[1] - nz * .08], [a[0] - nx * .08, a[1] - nz * .08], H - .3, H);
      P.nel(RO, [b[0] - nx * .3, H, b[1] - nz * .3], [a[0] - nx * .3, H, a[1] - nz * .3], [ins[i][0], H + 2.1, ins[i][1]], [ins[j][0], H + 2.1, ins[j][1]]);
      for (let k = 0, m = Math.floor((l - .6) / 2.8); k < m; k++) { const t = (k + .5) / m, X = a[0] + (b[0] - a[0]) * t, Z = a[1] + (b[1] - a[1]) * t; aken(P, X, y0 + 1.1, Z, w, .8, 1.5); if (h > 4.5) aken(P, X, y0 + 3.4, Z, w, .8, 1.4); }
      K.kastR((a[0] + b[0]) / 2 + nx * .3, (a[1] + b[1]) / 2 + nz * .3, Math.atan2(-(b[1] - a[1]), b[0] - a[0]), l / 2, .3, lo, H, null);
    }
    for (const t of T.ShapeUtils.triangulateShape(ins.map(q => new T.Vector2(...q)), [])) { const [a, b, c] = t.map(i => [ins[i][0], H + 2.1, ins[i][1]]); (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]) > 0 ? P.kolm(RO, a, b, c) : P.kolm(RO, a, c, b); }
  };
  const muur = (K, P, gy) => {
    for (const [X, Z, d, len] of WALLS) {
      const r = d * PI / 180, ux = Math.sin(r), uz = Math.cos(r), l = len / 10, n = Math.ceil(l / 5);
      for (let i = 0; i < n; i++) {
        const q = k => L(X + ux * l * (k / n - .5), Z + uz * l * (k / n - .5)), a = q(i), b = q(i + 1), m = q(i + .5), ang = Math.atan2(-(b[1] - a[1]), b[0] - a[0]), y = gy(...m), dx = b[0] - a[0], dz = b[1] - a[1], s = Math.hypot(dx, dz), ox = -dz / s * .35, oz = dx / s * .35;
        const ya = gy(...a), yb = gy(...b), c = [[a[0] + ox, a[1] + oz, ya], [b[0] + ox, b[1] + oz, yb], [b[0] - ox, b[1] - oz, yb], [a[0] - ox, a[1] - oz, ya]], v = (k, h) => [c[k][0], c[k][2] + h, c[k][1]];
        for (const [i0, i1] of [[0, 1], [1, 2], [2, 3], [3, 0]]) { P.nel(KI, v(i0, -.6), v(i1, -.6), v(i1, 2.3), v(i0, 2.3)); P.nel(VA, v(i0, 2.3), v(i1, 2.3), v(i1, 2.55), v(i0, 2.55)); }
        P.nel(RO, v(0, 2.55), v(1, 2.55), v(2, 2.55), v(3, 2.55));
        K.kastR(m[0], m[1], ang, s / 2, .35, y - 1.5, y + 2.55, null);
      }
    }
    for (const [X, Z] of [[159831,20323], [159966,20308], [160074,20468], [159958,20649], [159828,20337]]) { const [x, z] = L(X, Z), y = gy(x, z); P.toru(VA, x, y - 1, z, 2, 2, 5.4, 10); P.toru(RO, x, y + 4.4, z, 2.35, 0, 2.8, 10); sibul(P, x, y + 7, z, .4, 6); K.ring(x, z, 2, y - 2, y + 5); }
  };
  const varav = (K, P, gy) => {
    const y = gy(...L(159883, 20330)), [cx, cz] = L(159883.3, 20329.8), b = L(159893, 20328.6), ux = b[0] - cx, uz = b[1] - cz, ul = Math.hypot(ux, uz), ex = [ux / ul, uz / ul], ez = [-ex[1], ex[0]];
    const p = (u, v) => [cx + ex[0] * u + ez[0] * v, cz + ex[1] * u + ez[1] * v], W = (m, u0, v0, u1, v1, h0, h1) => sein(P, m, p(u0, v0), p(u1, v1), y + h0, y + h1);
    const karp = (m, u0, v0, u1, v1, h0, h1) => { W(m, u0, v1, u1, v1, h0, h1); W(m, u1, v0, u0, v0, h0, h1); W(m, u1, v1, u1, v0, h0, h1); W(m, u0, v0, u0, v1, h0, h1); P.nel(m, ...[[u0, v1], [u1, v1], [u1, v0], [u0, v0]].map(q => { const r = p(...q); return [r[0], y + h1, r[1]]; })); };
    for (const s of [-1, 1]) { karp(VA, s < 0 ? -9 : 2.6, -4, s < 0 ? -2.6 : 9, 4, -1.2, 5.4); karp(TE, s < 0 ? -9.15 : 2.6, -4.15, s < 0 ? -2.6 : 9.15, 4.15, 4.6, 5); karp(RO, s < 0 ? -9.4 : 2.6, -4.4, s < 0 ? -2.6 : 9.4, 4.4, 5.4, 5.9); const c = p(s * 5.8, 0); K.kastR(c[0], c[1], Math.atan2(-ex[1], ex[0]), 3.2, 4, y - 1, y + 9, null); for (const v of [-4, 4]) { const q = p(s * 5.8, v), a = Math.atan2(ez[0] * Math.sign(v), ez[1] * Math.sign(v)); kaar(P, TE, q[0], y + .9, q[1], a, 2.2, 3.2, .05); kaar(P, 0xc8b070, q[0], y + 1.2, q[1], a, 1.5, 2.4, .1); } }
    karp(VA, -2.6, -3.6, 2.6, 3.6, 4.4, 7.2); for (const v of [-3.6, 3.6]) { const q = p(0, v), a = Math.atan2(ez[0] * Math.sign(v), ez[1] * Math.sign(v)); kaar(P, KU, q[0], y + 4.7, q[1], a, 1.8, 2.2, .06); kaar(P, 0x2a5a8a, q[0], y + 4.85, q[1], a, 1.45, 1.9, .1); }
    karp(TE, -3, -3, 3, 3, 7.2, 7.7); karp(VA, -2.4, -2.4, 2.4, 2.4, 7.7, 12.2);
    for (let i = 0; i < 4; i++) { const a = i * PI / 2 + Math.atan2(ez[0], ez[1]), s = Math.sin(a), c = Math.cos(a); for (const k of [-.9, .9]) kaar(P, TU, cx + s * 2.4 + c * k, y + 8.6, cz + c * 2.4 - s * k, a, 1.1, 2.6, .04); }
    const m = p(0, 0); P.toru(TE, m[0], y + 12.2, m[1], 3.3, 3.3, .5, 8); P.toru(RO, m[0], y + 12.7, m[1], 3.2, .55, 5, 8); trumm(P, m[0], y + 17.4, m[1], .75, 1.8); sibul(P, m[0], y + 19.2, m[1], .9, 8);
  };
  const riidad = [[159876, 20398], [159885, 20405], [159945, 20508], [159954, 20514], [159963, 20508], [159972, 20515], [159955, 20524], [159966, 20525]];
  const palgid = K => K.tex(256, 256, g => { let s = 11; const r = () => (s = s * 16807 % 2147483647) / 2147483647; g.fillStyle = '#4a3824'; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 11; j++) for (let i = 0; i < 11; i++) { const x = i * 23.3 + (j % 2) * 11.6 + r() * 3, y = j * 23.3 + 11 + r() * 3, R = 9.5 + r() * 2.5; for (const d of [0, -256]) { g.fillStyle = '#6a4a28'; g.beginPath(); g.arc(x + d, y, R, 0, 7); g.fill(); g.fillStyle = ['#d9b47a', '#c99f66', '#e4c590'][(i + j * 2) % 3]; g.beginPath(); g.arc(x + d, y, R - 2.2, 0, 7); g.fill(); g.strokeStyle = '#a07844'; g.lineWidth = 1; g.beginPath(); g.arc(x + d, y, R * .4, 0, 7); g.stroke(); } } });
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .6), hiljem = (K, s, f) => K.G?.hiljem?.(s, f);
  const SP = [159727, 20268];

  Koht({
    id: 'kuremae_klooster', nimi: 'Pühtitsa klooster', x: OX, z: OZ, a: A, r: 95, kaugus: 700, takso: [159882, 20296, 0],
    etak: [322686, 312601, 326151, 312602, 6136836, 322442, 321395, 318794, 319143, 323653, 321394, 324166, 326158, 322680, 324568, 7036017],
    valis(K) {
      const P = Pliiats(K), gy = (x, z) => World.ground(...K.linna(x, z)) - K.g.position.y, o = () => K.o, G = () => K.G;
      kirik(P, 1); for (const h of HOUSES) maja(K, P, h, gy); muur(K, P, gy); varav(K, P, gy);
      K.takista(-9.2, -2, -30, 9.2, 12, -8); K.takista(-5.2, -2, -8, 5.2, 9, -.6); K.takista(-6.5, -2, -36, 6.5, 9, -30); for (const s of [-1, 1]) K.takista(Math.min(s * 1.45, s * 2.8), -1, -.6, Math.max(s * 1.45, s * 2.8), 4.4, 2.7);
      K.pind(-1.5, -.6, 1.5, 2.8, .06);
      K.uks(0, -.3, 0, { to: 'kirik', label: 'Astu kirikusse', w: 2.2 });
      const puu = palgid(K); puu.map.wrapS = puu.map.wrapT = T.RepeatWrapping;
      riidad.forEach(([X, Z], i) => { const [x, z] = L(X, Z), y = gy(x, z) - .1, r = i < 2 ? 1.5 : 2.3, h = i < 2 ? 2.2 : 3.6; P.toru(puu, x, y, z, r, r * .97, h, 14, 0, r * .55); P.toru(puu, x, y + h, z, r * .97, r * .62, h * .34, 14, 0, r * .45); P.toru(0x8a6a40, x, y + h * 1.34, z, r * .66, 0, h * .3, 14); K.ring(x, z, r, y - 1, y + h + 2); });
      {
        const [sx, sz] = L(...SP), y = gy(sx, sz), Y = Math.max(y, gy(sx - 3, sz), gy(sx + 3, sz), gy(sx, sz - 3), gy(sx, sz + 3));
        const q = (x0, z0, x1, z1, m, y0, y1) => sein(P, m, [sx + x0, sz + z0], [sx + x1, sz + z1], Y + y0, Y + y1);
        for (let i = 0; i < 9; i++) { const m = i % 2 ? 0x8a623c : 0x765030, a = i * .32 - 1, b = a + .32; q(-2.4, 2, -.7, 2, m, a, b); q(.7, 2, 2.4, 2, m, a, b); if (i > 6) q(-.7, 2, .7, 2, m, a, b); q(2.4, -2, -2.4, -2, m, a, b); q(2.4, 2, 2.4, -2, m, a, b); q(-2.4, -2, -2.4, 2, m, a, b); }
        const yl = Y + 1.88; for (const s of [-1, 1]) { const a = [sx + s * 2.8, yl - .1, sz - 2.3], b = [sx + s * 2.8, yl - .1, sz + 2.3], c = [sx, yl + 1.6, sz + 2.3], d = [sx, yl + 1.6, sz - 2.3]; s > 0 ? P.nel(RO, b, a, d, c) : P.nel(RO, a, b, c, d); }
        for (const s of [-1, 1]) { const a = [sx - 2.4, yl, sz + s * 2], b = [sx + 2.4, yl, sz + s * 2], c = [sx, yl + 1.45, sz + s * 2]; s > 0 ? P.kolm(0x765030, a, b, c) : P.kolm(0x765030, b, a, c); }
        P.toru(VA, sx, yl + 1.5, sz + 1.6, .35, .35, .5, 6); sibul(P, sx, yl + 1.95, sz + 1.6, .36, 8);
        K.takista(sx - 2.4, y - 2, sz - 2, sx + 2.4, Y + 3, sz - 1.8); for (const s of [-1, 1]) { K.takista(sx + s * 2.2 - .2, y - 2, sz - 2, sx + s * 2.2 + .2, Y + 3, sz + 2); K.takista(sx + s * 1.55 - .85, y - 2, sz + 1.8, sx + s * 1.55 + .85, Y + 3, sz + 2); }
        K.pind(sx - 2.2, sz - 1.8, sx + 2.2, sz + 3, Y + .05); P.kast(0x9a8a6a, sx - 1.2, Y - 1.4, sz + 2, sx + 1.2, Y + .05, sz + 3);
        K.uks(sx, sz + 2.3, 0, { to: 'allikas', label: 'Astu allikamajja', w: 1.3, y: Y });
        const wx = sx + 4.6, wz = sz + 1; P.toru(KI, wx, y - .8, wz, 1.5, 1.5, 1.2, 10); P.toru(0x4a7a90, wx, y + .42, wz, 1.3, 0, .02, 10); P.kast(PU, wx - .05, y - .5, wz - 1.9, wx + .05, y + 2.1, wz - 1.8); P.kast(PU, wx - .5, y + 1.6, wz - 1.9, wx + .5, y + 1.75, wz - 1.8); K.ring(wx, wz, 1.55, y - 2, y + 1.2);
        K.tegu({ id: 'joo', x: wx, z: wz, y, r: 2.6, label: 'Joo allikavett', fn: () => { const g = G(), n = o().joodud = (o().joodud || 0) + 1; g.fx?.('gulp'); g.say(g.P, ['oi KÜLM', 'hambad tulitavad', 'parem kui kraanivesi', 'pohmell taganeb'][(n - 1) % 4], 2.4); if (n == 1) g.add(100, 'jõid püha allika vett'); } });
        const memm = K.inimene({ x: sx + 3.6, z: sz + 4, y: gy(sx + 3.6, sz + 4), a: -.6, nimi: 'kanistritega Lidia', pose: 'seisab', jutt: ['kümme kanistrit, kõik lastelastele', 'vesi ei külmu ka talvel', 'järjekorda ei trügi', 'su sõbrad võiks ka vett juua'], look: { top: 0x4a5a7a, hair: 0xd8d8d8, age: 74, female: 1 } });
        K.asi('pink', sx - 4, sz + 2, PI / 2, { y: gy(sx - 4, sz + 2) });
        K.tegu({ id: 'kanister', x: sx + 3.6, z: sz + 4, y: gy(sx + 3.6, sz + 4), r: 1.8, taga: 1, label: 'Aita kanistreid', fn: () => { const g = G(); if (o().kanister) return g.say(memm, 'juba aitasid, puhka', 2.4); o().kanister = 1; heli(K, 'sammud'); g.say(memm, 'tubli poiss, aitäh', 2.6); g.add(80, 'tassisid memme vett'); } });
      }
      const [vx, vz] = L(159887.5, 20341), ode = K.inimene({ x: vx, z: vz, y: gy(vx, vz), a: 1.6, nimi: 'õde Serafima', pose: 'seisab', jutt: ['tere. siin räägime tasa', 'puud on meil endal laotud', 'allikas on mäest alla, lääne pool', 'kirik on lahti, astuge', 'viina jätke autosse'], look: { top: 0x141416, hair: 0x141416, age: 52, female: 1 } });
      K.inimene({ x: L(159950, 20499)[0], z: L(159950, 20499)[1], y: gy(...L(159950, 20499)), a: 3, nimi: 'õde Varvara', pose: 'tootab', jutt: ['iga halg omal kohal', 'riit seisab, kui süda on rahul', 'talv on pikk, puid on palju'], look: { top: 0x141416, hair: 0x141416, age: 40, female: 1 } });
      const [hx, hz] = L(159945, 20503.5); P.toru(PU, hx, gy(hx, hz), hz, .4, .4, .5, 8);
      K.tegu({ id: 'halg', x: hx, z: hz, y: gy(hx, hz), r: 2.6, label: 'Lisa halg riita', fn: () => { const g = G(), n = o().halg = (o().halg || 0) + 1; heli(K, 'sammud'); g.say(g.P, ['päris viltu läks', 'nüüd juba parem', 'peaaegu nagu nunnadel', 'Kak laoks tagurpidi'][(n - 1) % 4], 2.4); if (n == 3) g.add(120, 'ladusid kolm halgu sirgelt'); } });
      K.tegu({ id: 'vaata', x: L(159876, 20402)[0], z: L(159876, 20402)[1], y: gy(...L(159876, 20402)), r: 4, taga: 1, label: 'Uuri puuriita', fn: () => { const g = G(); g.say(g.P, K.pick(['nagu joonlauaga tehtud', 'meil kuuris nii ei ole', 'ära puutu, kukub']), 2.4); if (!o().riit) { o().riit = 1; g.add(40, 'imetlesid puuriitu'); } } });
      K.tegu({ id: 'vaikus', x: vx, z: vz, y: gy(vx, vz), r: 2.2, taga: 1, label: 'Küsi teed', fn: () => G().say(ode, 'kirik otse, allikas alt', 2.8) });
      P.lopp();
    },
    kauge(K) { const P = Pliiats(K); trumm(P, 0, 6, -19, 4, 13, 8); sibul(P, 0, 19, -19, 3.7, 6); for (const x of [-6.4, 6.4]) for (const z of [-11.5, -26.5]) { P.toru(TE, x, 6, z, 1.9, 1.9, 9.4, 4); sibul(P, x, 15.4, z, 1.9, 4); } P.lopp(); },
    sees: {
      kirik: { h: 14, valgus: { taevas: 0xd8c4a0, maa: 0x4a3c2c }, tee(K) {
        const P = Pliiats(K), o = K.o, G = () => K.G, SE = K.mat(0xd2c8b2), KD = K.mat(KU, { emissive: 0x4a3608 });
        const ik = K.tex(256, 128, g => { g.fillStyle = '#6a4418'; g.fillRect(0, 0, 256, 128); for (let i = 0; i < 4; i++) { const x = i * 64; g.fillStyle = '#d8ac3c'; g.fillRect(x + 4, 4, 56, 120); g.fillStyle = ['#6e2a2a', '#24466e', '#2e5a3c', '#5a2a5a'][i]; g.fillRect(x + 10, 10, 44, 108); g.fillStyle = '#f0cc60'; g.beginPath(); g.arc(x + 32, 42, 17, 0, 7); g.fill(); g.fillStyle = '#d8a880'; g.beginPath(); g.arc(x + 32, 44, 10, 0, 7); g.fill(); g.fillStyle = ['#c8a050', '#a83a3a', '#d8d0b8', '#3a6a9a'][i]; g.beginPath(); g.moveTo(x + 18, 112); g.quadraticCurveTo(x + 20, 56, x + 32, 55); g.quadraticCurveTo(x + 44, 56, x + 46, 112); g.fill(); g.fillStyle = '#3a2410'; g.fillRect(x + 27, 41, 3, 2); g.fillRect(x + 35, 41, 3, 2); } });
        const ikoon = (i, x, y, z, a, w, h) => { const c = Math.cos(a), s = Math.sin(a), q = (u, v) => [x + u * c, y + v, z - u * s], U = i / 4; P.nel(ik, q(-w / 2, 0), q(w / 2, 0), q(w / 2, h), q(-w / 2, h), [[U, 0], [U + .25, 0], [U + .25, 1], [U, 1]]); };
        K.pind(-8.6, -29.4, 8.6, -.4, 0); K.pind(-4.8, -7.5, 4.8, -.2, 0);
        for (let i = 0; i < 10; i++) for (let j = 0; j < 14; j++) { const x = -9 + i * 1.8, z = -2 * j; P.nel((i + j) % 2 ? 0x9a7048 : 0x86603e, [x, 0, z], [x + 1.8, 0, z], [x + 1.8, 0, z - 2], [x, 0, z - 2]); }
        P.nel(0x8a2c2c, [-1, .012, -.5], [1, .012, -.5], [1, .012, -27], [-1, .012, -27]);
        sein(P, SE, [-9, -8], [-9, -28], 0, 11); sein(P, SE, [9, -28], [9, -8], 0, 11); sein(P, SE, [-5, -8], [-9, -8], 0, 11); K.takista(-9.4, -1, -28, -9, 8, -8); K.takista(9, -1, -28, 9.4, 8, -8);
        sein(P, SE, [-5, 0], [-5, -8], 0, 7); sein(P, SE, [5, -8], [5, 0], 0, 7); sein(P, SE, [5, 0], [-5, 0], 0, 7); K.takista(-5.4, -1, -8, -5, 8, 0); K.takista(5, -1, -8, 5.4, 8, 0); K.takista(-9, -1, -8.3, -5, 8, -8); K.takista(5, -1, -8.3, 9, 8, -8); K.takista(-5, -1, 0, 5, 8, .4);
        sein(P, SE, [9, -8], [5, -8], 0, 11); sein(P, SE, [5, -8], [-5, -8], 7, 11);
        P.nel(SE, [-5, 7, -8], [5, 7, -8], [5, 7, 0], [-5, 7, 0]); P.nel(SE, [-9, 11, -28], [9, 11, -28], [9, 11, -8], [-9, 11, -8]);
        P.toru(0x3a5a8a, 0, 10.98, -18, 4.2, 0, -.05, 12); P.toru(KD, 0, 10.9, -18, 1.3, 0, -.05, 12);
        for (const x of [-4.6, 4.6]) for (const z of [-12.5, -22]) { P.toru(SE, x, 0, z, .65, .65, 11, 8); P.toru(KD, x, 3.2, z, .68, .68, .12, 8); ikoon(x < 0 ? 1 : 2, x, 1.6, z + .68, 0, .8, 1.4); K.ring(x, z, .7, -1, 9); }
        for (const s of [-1, 1]) for (const [i, z] of [[0, -11], [1, -17], [2, -23]]) { const a = -s * PI / 2; kaar(P, KD, s * 9, 1, z, a, 1.9, 3.4, .04); ikoon((i + (s > 0 ? 1 : 0)) % 4, s * 8.9, 1.4, z, a, 1.3, 2.4); kaar(P, 0xbcd4e8, s * 9, 6, z, a, 1.3, 3.4, .03); }
        P.kast(0x6a4418, -9, 0, -28.4, 9, 5.8, -28);
        for (let i = 0; i < 10; i++) { const x = -8.1 + i * 1.8; if (Math.abs(x) > 1.2) ikoon(i % 4, x, .9, -27.95, 0, 1.35, 2.3); ikoon((i + 2) % 4, x, 3.7, -27.95, 0, 1.2, 1.7); P.toru(KD, x + .9, 0, -27.9, .1, .1, 5.8, 6); }
        for (const y of [0, .7, 3.4, 5.6]) P.kast(KD, -9, y, -28, 9, y + .18, -27.8);
        kaar(P, KD, 0, .25, -27.95, 0, 2.3, 3.9, .12); for (const s of [-1, 1]) ikoon(s < 0 ? 0 : 1, s * .5, .8, -27.79, 0, .85, 2.2);
        kaar(P, KD, 0, 5.8, -28, 0, 3, 3.6, .08); ikoon(3, 0, 6.1, -27.85, 0, 1.6, 2.4);
        P.kast(KD, -.06, 9.4, -28, .06, 10.6, -27.9); P.kast(KD, -.4, 10.1, -28, .4, 10.22, -27.9);
        sein(P, SE, [-9, -28.2], [9, -28.2], 5.6, 11); K.takista(-9, -1, -29, 9, 7, -27.3);
        P.toru(0x8a6a2a, 0, 6.8, -18, .03, .03, 4.2, 4); P.toru(KD, 0, 6.4, -18, .3, .5, .5, 10); for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2, x = Math.sin(a) * 1.7, z = -18 + Math.cos(a) * 1.7; P.toru(KD, x, 6.2, z, .09, .14, .12, 6); P.toru(0xfff0b8, x, 6.32, z, .035, .02, .34, 4); P.kast(KD, x / 2 - .03, 6.3, (z - 18) / 2 - .03, x / 2 + .03, 6.36, (z - 18) / 2 + .03); }
        for (const x of [-3, 3]) { P.toru(KD, x, 0, -25, .25, .08, 1.05, 8); P.toru(KD, x, 1.05, -25, .45, .45, .08, 10); for (let i = 0; i < 9; i++) { const a = i * 2.4; P.toru(0xf0d890, x + Math.sin(a) * .3 * (i % 3) / 2, 1.13, -25 + Math.cos(a) * .3 * (i % 3) / 2, .015, .015, .2 + (i % 3) * .05, 4); P.toru(0xfff0a0, x + Math.sin(a) * .3 * (i % 3) / 2, 1.33 + (i % 3) * .05, -25 + Math.cos(a) * .3 * (i % 3) / 2, .025, 0, .07, 4); } K.ring(x, -25, .5, 0, 1.6); }
        P.kast(0x5a3a1a, -.4, 0, -24.4, .4, 1.1, -23.9); P.nel(ik, [-.35, 1.11, -23.9], [.35, 1.11, -23.9], [.35, 1.45, -24.4], [-.35, 1.45, -24.4], [[.25, 0], [.5, 0], [.5, 1], [.25, 1]]); K.takista(-.45, 0, -24.45, .45, 1.2, -23.85);
        P.kast(0x5a3a1a, -4.6, 0, -3.4, -3.4, 1.05, -2.6); for (let i = 0; i < 8; i++) P.toru(0xf0d890, -4.45 + i * .13, 1.05, -3, .02, .02, .3, 4); K.takista(-4.6, 0, -3.4, -3.4, 1.2, -2.6);
        aken(P, 0, 0, -.02, PI, 2.2, 3.2); K.uks(0, -.6, PI, { to: null, label: 'Mine välja', w: 2 });
        for (const s of [-1, 1]) { K.asi('pink', s * 8.35, -14, -s * PI / 2, {}); K.asi('pink', s * 8.35, -20, -s * PI / 2, {}); }
        P.lopp(); K.valgus(0, 6, -18, 0xffd8a0, 6, 24); K.valgus(0, 4, -26, 0xffc870, 4, 12); K.valgus(0, 4, -4, 0xffd8b0, 3, 10);
        const nunn = K.inimene({ x: -3.6, z: -3.9, a: .9, nimi: 'õde Magdalena', pose: 'seisab', jutt: ['tasa, palun', 'küünal on siin, euro karpi', 'pinke on vähe, meie seisame', 'su sõber võiks mütsi maha võtta', 'seinamaalid on vanad, ära katsu'], look: { top: 0x141416, hair: 0x141416, age: 61, female: 1 } });
        K.inimene({ x: 2.4, z: -24.2, a: PI, nimi: 'memm Zoja', pose: 'seisab', jutt: ['olen siin igal pühapäeval', 'seisa sirgelt, poiss', 'hea vaikne, eks'], look: { top: 0x3a4a6a, hair: 0xe8e8e8, age: 78, female: 1 } });
        K.tegu({ id: 'kuunal', x: -4, z: -2.3, r: 1.4, label: 'Süüta küünal', fn: () => { const g = G(); if (!g.maksa?.(1)) return g.say(nunn, 'võta ikka, pärast tood', 2.6); heli(K, 'klirin'); g.say(g.P, K.pick(['et Opel vastu peaks', 'poiste terviseks', 'Torjale natuke rahu', 'et ema ei muretseks']), 2.6); if (!o.kuunal) { o.kuunal = 1; g.add(70, 'süütasid küünla'); } } });
        K.tegu({ id: 'ikoon', x: 0, z: -22.8, r: 1.6, label: 'Seisa vaikselt', fn: () => { const g = G(); g.fx?.('choir'); g.say(g.P, '...', 3); hiljem(K, 3.2, () => g.say(g.P, K.pick(['süda jäi rahulikuks', 'isegi kõht ei korise', 'nii vaikne, imelik']), 2.6)); if (!o.vaikus) { o.vaikus = 1; g.add(90, 'seisid terve minuti vait'); } } });
        K.tegu({ id: 'vaata', x: -7.4, z: -17, r: 1.8, label: 'Vaata ikoone', fn: () => G().say(G().P, K.pick(['kuldne igalt poolt', 'see vaatab otse mulle', 'keegi on kaua nikerdanud']), 2.6) });
        K.tegu({ id: 'muts', x: 0, z: -6, r: 1.6, taga: 1, label: 'Võta müts maha', fn: () => { const g = G(); g.say(g.P, o.muts ? 'juba maas' : 'Kerb, sina ka', 2.4); if (!o.muts) { o.muts = 1; g.add(40, 'käitusid ilusasti'); } } });
      } },
      allikas: { h: 3, valgus: { taevas: 0xfff4e0, maa: 0x6a5a40 }, tee(K) {
        const P = Pliiats(K), o = K.o, G = () => K.G;
        K.pind(-2.2, -3.8, 2.2, -.1, 0);
        for (let i = 0; i < 9; i++) { const m = i % 2 ? 0x9a724a : 0x84603c, a = i * .31, b = a + .31; sein(P, m, [-2.2, -3.8], [2.2, -3.8], a, b); sein(P, m, [-2.2, 0], [-2.2, -3.8], a, b); sein(P, m, [2.2, -3.8], [2.2, 0], a, b); sein(P, m, [2.2, 0], [-2.2, 0], a, b); }
        for (let i = 0; i < 10; i++) P.nel(i % 2 ? 0x8a6a46 : 0x7a5c3c, [-2.2 + i * .44, 0, 0], [-1.76 + i * .44, 0, 0], [-1.76 + i * .44, 0, -3.8], [-2.2 + i * .44, 0, -3.8]);
        P.nel(0x6a4a30, [-2.2, 2.79, -3.8], [2.2, 2.79, -3.8], [2.2, 2.79, 0], [-2.2, 2.79, 0]);
        K.takista(-2.6, -1, -3.8, -2.2, 3, 0); K.takista(2.2, -1, -3.8, 2.6, 3, 0); K.takista(-2.2, -1, -4.2, 2.2, 3, -3.8); K.takista(-2.2, -1, 0, 2.2, 3, .4);
        P.kast(KI, -1.5, 0, -3.7, 1.5, .3, -1.9); P.nel(0x4a7a90, [-1.3, .31, -2.05], [1.3, .31, -2.05], [1.3, .31, -3.55], [-1.3, .31, -3.55]); K.takista(-1.5, 0, -3.8, 1.5, .9, -1.9);
        kaar(P, KU, 0, 1.2, -3.8, 0, .7, 1, .05); kaar(P, 0x2a5a8a, 0, 1.28, -3.8, 0, .52, .82, .08); aken(P, -2.2, 1.2, -2.6, PI / 2, .6, .8); aken(P, 2.2, 1.2, -2.6, -PI / 2, .6, .8);
        aken(P, 0, 0, -.02, PI, 1.2, 2.3); K.uks(0, -.5, PI, { to: null, label: 'Mine välja', w: 1.2 });
        K.asi('pink', -1.75, -1, PI / 2, { w: 1.3 }); K.iste(-1.75, -1, PI / 2, { h: .45 });
        P.lopp(); K.valgus(0, 2.4, -2, 0xffe8c0, 6, 8);
        const tadi = K.inimene({ x: 1.6, z: -1.3, a: -2.2, nimi: 'supleja Nina', pose: 'seisab', jutt: ['kolm korda pea alla', 'vesi on neli kraadi', 'terve aasta ei nohuta', 'riided jätad selga, on jah'], look: { top: 0xe0dcd0, hair: 0xc0c0c0, age: 63, female: 1 } });
        K.tegu({ id: 'vesi', x: 0, z: -1.3, r: 1.2, label: 'Kasta käed vette', fn: () => { const g = G(); g.say(g.P, 'sõrmi enam ei tunne', 2.4); if (!o.kaed) { o.kaed = 1; g.add(50, 'katsusid püha vett'); } } });
        K.tegu({ id: 'suple', x: .9, z: -1.4, r: 1.2, label: 'Suple riietega', fn: () => { const g = G(), n = o.suplus = (o.suplus || 0) + 1; g.toast('SULPSTI... KÜÜÜLM', n == 1 ? 'huge' : ''); hiljem(K, 1.2, () => g.say(tadi, n > 1 ? 'juba harjunud mees' : 'näe, silmad läksid selgeks', 2.6)); if (n == 1) g.add(150, 'käisid allikas ära'); } });
      } }
    }, tapp: []
  });
}
