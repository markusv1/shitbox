// Valaste waterfall, the highest in Estonia: the brook over the edge of the limestone cliff, the striped face, the pool, the metal stair tower with its viewing platform, ice in winter. Frame: the brook at the old lip, +x east, -z out over the cliff to the sea.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, OX = 147140, OZ = -6256;
  const ME = 0x4a5a64, ME2 = 0x8a969e, JA = 0xdcecf4, KIVI = 0x9a958a, PU = 0x7a5a38;
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    const kast = (m, x0, y0, z0, x1, y1, z1) => { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); };
    const latt = (m, a, b, r = .06) => { const d = new T.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), u = Math.abs(d.y) > d.length() * .9 ? new T.Vector3(1, 0, 0) : new T.Vector3(0, 1, 0), s = new T.Vector3().crossVectors(d, u).setLength(r), t = new T.Vector3().crossVectors(d, s).setLength(r), p = (q, i, j) => [q[0] + s.x * i + t.x * j, q[1] + s.y * i + t.y * j, q[2] + s.z * i + t.z * j]; for (const [i, j, k, l] of [[1, 1, -1, 1], [-1, 1, -1, -1], [-1, -1, 1, -1], [1, -1, 1, 1]]) nel(m, p(a, i, j), p(b, i, j), p(b, k, l), p(a, k, l)); };
    return { kolm, nel, kast, latt, lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } } };
  };
  const maa = (K, x, z) => World.ground(OX + x, OZ + z) - K.raam.y;
  const talv = () => { const m = new Date().getMonth(); return m < 3 || m > 10; };
  const XS = [-66, -56, -46, -36, -27, -18, -11, -6, -3, 0, 4, 8, 12.4, 17, 23, 30, 38, 48, 58, 66];
  const ZF = [-4, -16, -28, -34, -39, -37, -40, -40, -38.5, -40, -40, -40, -40, -40, -36, -39, -33, -27, -15, -4];
  const vahe = (L, x) => { let i = 0; while (i < XS.length - 2 && x > XS[i + 1]) i++; const f = Math.max(0, Math.min(1, (x - XS[i]) / (XS[i + 1] - XS[i]))); return L[i] + (L[i + 1] - L[i]) * f; };
  let MK, MV, SI;
  const pildid = K => {
    if (MK) return; let s = 5; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    MK = K.tex(256, 512, g => { let y = 0; while (y < 512) { const q = y / 512, h = q < .52 ? 6 + r() * 11 : 14 + r() * 24, c = q < .52 ? [180, 174, 158] : q < .6 ? [112, 122, 92] : q < .84 ? [164, 116, 78] : [112, 116, 122], k = r() * 34 - 17; g.fillStyle = `rgb(${c.map(v => v + k | 0).join()})`; g.fillRect(0, y, 256, h); g.fillStyle = 'rgba(30,24,16,.45)'; g.fillRect(0, y + h - 1.6, 256, 2); if (q < .52) for (let x = r() * 30; x < 256; x += 14 + r() * 40) g.fillRect(x, y, 1.6, h); y += h; } });
    MK.map.wrapS = T.RepeatWrapping; MK.emissiveIntensity = .05;
    MV = K.tex(128, 256, g => { g.fillStyle = '#a88a62'; g.fillRect(0, 0, 128, 256); for (let i = 0; i < 260; i++) { const x = r() * 128, y = r() * 256, h = 14 + r() * 60; g.fillStyle = `rgba(${r() < .5 ? '255,250,238' : '120,84,50'},${.25 + r() * .5})`; for (const Y of [y, y - 256]) g.fillRect(x, Y, 1 + r() * 4, h); } });
    MV.map.wrapS = MV.map.wrapT = T.RepeatWrapping; MV.emissiveIntensity = .3;
    SI = K.tex(512, 128, g => { g.fillStyle = '#1f4a3a'; g.fillRect(0, 0, 512, 128); g.fillStyle = '#f2eee4'; g.font = 'bold 52px "Lilita One","Arial Black",sans-serif'; g.textBaseline = 'middle'; g.fillText('VALASTE JUGA', 256, 40, 490); g.font = '30px "Lilita One",sans-serif'; g.fillText('Eesti kõrgeim • umbes 30 m', 256, 96, 490); });
  };
  const kalju = (K, P, lahe) => {
    const xs = []; for (let i = 0; i + 1 < XS.length; i++) { const n = Math.ceil((XS[i + 1] - XS[i]) / 5); for (let j = 0; j < n; j++) xs.push(XS[i] + (XS[i + 1] - XS[i]) * j / n); } xs.push(66);
    const top = x => maa(K, x, 1), Y = (x, z) => Math.max(top(x), maa(K, x, z) + .06);
    xs.forEach((a, i) => {
      if (!i) return; const x = xs[i - 1], b = a, za = vahe(ZF, x), zb = vahe(ZF, b), ta = top(x), tb = top(b), ba = Math.min(ta - 1, maa(K, x, za - 3) - 2), bb = Math.min(tb - 1, maa(K, b, zb - 3) - 2), k = (i * 7 % 5) / 5;
      const tase = (t, bot, f) => t + (bot - t) * f, nihe = [0, -.9 - k, .5, -.3, -2.2], osad = [0, .12, .45, .75, 1];
      for (let q = 0; q < 4; q++) { const f0 = osad[q], f1 = osad[q + 1], n0 = nihe[q], n1 = nihe[q + 1], v = f => 1 - f; P.nel(MK, [b, tase(tb, bb, f1), zb + n1], [x, tase(ta, ba, f1), za + n1], [x, tase(ta, ba, f0), za + n0], [b, tase(tb, bb, f0), zb + n0], [[b / 24, v(f1)], [x / 24, v(f1)], [x / 24, v(f0)], [b / 24, v(f0)]]); }
      for (let j = 0; j < 8; j++) { const z = (zz, f) => zz * f, f0 = j / 8, f1 = (j + 1) / 8, p = (u, zz) => [u, Y(u, zz), zz]; P.nel(j % 3 ? 0x66743e : 0x6c7a44, p(x, z(za, f0)), p(b, z(zb, f0)), p(b, z(zb, f1)), p(x, z(za, f1))); }
    });
    for (let i = 0; i < 40; i++) { const x = -52 + i * 2.7 + (i * 13 % 7) * .3, z = vahe(ZF, x) - 2.5 - (i * 11 % 6), s = .7 + (i * 7 % 9) * .18; if ((x > -7 && x < 1) || (x > 6 && x < 15)) continue; const y = maa(K, x, z), p = [[x - s, y - .4, z], [x, y - .4, z - s], [x + s, y - .4, z], [x, y - .4, z + s]], t = [x + .2, y + s * .9, z]; for (let j = 0; j < 4; j++) P.kolm(j % 2 ? KIVI : 0x84807a, p[(j + 1) % 4], p[j], t); }
    return { top, Y };
  };
  const puu = (K, P, x, z, h) => { const y = z < 0 && z > vahe(ZF, x) && x > -66 && x < 66 ? Math.max(maa(K, x, 1), maa(K, x, z)) : maa(K, x, z); P.latt(PU, [x, y - .5, z], [x, y + h * .5, z], .18); for (let j = 0; j < 3; j++) { const b = y + h * (.22 + j * .22), r = h * (.22 - j * .045); for (let i = 0; i < 6; i++) { const a = i / 6 * PI * 2, c = (i + 1) / 6 * PI * 2; P.kolm(j % 2 ? 0x2a4a32 : 0x33563a, [x + Math.sin(a) * r, b, z + Math.cos(a) * r], [x + Math.sin(c) * r, b, z + Math.cos(c) * r], [x, b + h * .36, z]); } } K.ring(x, z, .25, y - 1, y + h); };
  Koht({
    id: 'valaste_juga', nimi: 'Valaste juga', x: OX, z: OZ, a: 0, r: 100, kaugus: 500, etak: [], takso: [147162, -6238, 0],
    valis(K) {
      K.tick(() => { const f = World.kohtS.get('valaste_juga')?.f; if (f?.pinnad) f.pinnad = null; });
      pildid(K); const G = () => K.G, o = K.o, P = Pliiats(K), K2 = kalju(K, P, 1), yT = K2.top(10), yW = K2.top(-3), W = talv();
      K.pind(-66, -40, 66, 0, (x, z) => z < vahe(ZF, x) - .1 ? -1e9 : K2.Y(x, z));
      for (let x = -66; x < 66; x += 2) { const a = x, b = x + 2, za = vahe(ZF, a), zb = vahe(ZF, b), t = Math.min(K2.top(a), K2.top(b)), r = Math.atan2(-(zb - za), 2), L = Math.hypot(2, zb - za), zc = (za + zb) / 2, open = a >= 2 && a < 12;
        K.kastR(a + 1, zc + .25, r, L / 2, .2, Math.min(maa(K, a + 1, zc - 3), t - 2) - 2, t - .8, null);
        if (!open) { const ya = K2.Y(a, za + .3), yb = K2.Y(b, zb + .3); P.latt(ME, [a, ya + 1.05, za + .3], [b, yb + 1.05, zb + .3], .045); P.latt(ME, [a, ya + .55, za + .3], [b, yb + .55, zb + .3], .03); P.latt(ME, [a, ya, za + .3], [a, ya + 1.05, za + .3], .045); K.kastR(a + 1, zc + .3, r, L / 2, .1, (ya + yb) / 2 - .5, (ya + yb) / 2 + 1.1, null); } }
      const uks = (x, z) => [x, K2.Y(x, z) + .1, z];
      { const tee = [[4.5, 0], [3, -8], [0, -16], [-2, -26], [-3, -32], [-3, -38.7]]; for (let i = 0; i + 1 < tee.length; i++) { const [ax, az] = tee[i], [bx, bz] = tee[i + 1]; P.nel(MV, uks(ax - 1.6, az), uks(ax + 1.6, az), uks(bx + 1.6, bz), uks(bx - 1.6, bz), [[0, 0], [1, 0], [1, 1], [0, 1]]); } }
      const yB = maa(K, 10, -41) + .15, n = Math.max(2, 2 * Math.ceil((yT - yB) / 8)), d = (yT - yB) / n, AX = 9, BX = 11.3;
      K.pind(2, -43, 12.4, -39.9, yT); P.kast(ME2, 2, yT - .15, -43, 7.9, yT, -39.9); P.kast(ME2, 7.9, yT - .15, -42, 12.4, yT, -39.9);
      const reel = (x0, z0, x1, z1, y) => { P.latt(ME, [x0, y + 1.1, z0], [x1, y + 1.1, z1], .05); P.latt(ME, [x0, y + .6, z0], [x1, y + .6, z1], .03); const m = Math.ceil(Math.hypot(x1 - x0, z1 - z0) / 1.5); for (let i = 0; i <= m; i++) { const x = x0 + (x1 - x0) * i / m, z = z0 + (z1 - z0) * i / m; P.latt(ME, [x, y, z], [x, y + 1.1, z], .04); } K.takista(Math.min(x0, x1) - .08, y - .3, Math.min(z0, z1) - .08, Math.max(x0, x1) + .08, y + 1.2, Math.max(z0, z1) + .08); };
      { const kald = (x, z) => K2.Y(x, z) + Math.max(0, yT - K2.Y(x, z)) * Math.min(1, Math.max(0, (-35 - z) / 5));
        K.pind(2, -40.05, 12.4, -35, kald);
        for (let x = 2; x < 12; x += 2) for (let z = -40; z < -35; z += 1) { const p = (u, v) => [u, kald(u, v) + .05, v]; P.nel(ME2, p(x, z + .92), p(x + 2, z + .92), p(x + 2, z), p(x, z)); }
        for (let z = -40; z < -35; z += 1) P.nel(ME, [2, K2.Y(2, z) - .1, z], [2, K2.Y(2, z + 1) - .1, z + 1], [2, kald(2, z + 1) + .05, z + 1], [2, kald(2, z) + .05, z]), P.nel(ME, [2, K2.Y(2, z + 1) - .1, z + 1], [2, K2.Y(2, z) - .1, z], [2, kald(2, z) + .05, z], [2, kald(2, z + 1) + .05, z + 1]);
        P.latt(ME, [2, yT + 1.1, -40], [2, K2.Y(2, -37) + 1.2, -37], .05); P.latt(ME, [2, kald(2, -37), -37], [2, K2.Y(2, -37) + 1.2, -37], .045);
        K.takista(1.9, K2.Y(2, -40) - .5, -40, 2.08, yT + 1.1, -37); }
      reel(2, -43, 7.9, -43, yT); reel(2, -43, 2, -40, yT); reel(12.4, -42, 12.4, -40, yT); reel(10.1, -42, 12.4, -42, yT);
      for (let i = 0; i < n; i++) {
        const y0 = yT - i * d, y1 = y0 - d, A = !(i % 2), x = A ? AX : BX, x0 = x - 1.1, x1 = x + 1.1, za = A ? -42 : -50, zb = A ? -50 : -42;
        K.pind(x0, -50, x1, -42, (px, pz) => y0 + (y1 - y0) * Math.max(0, Math.min(1, (pz - za) / (zb - za))));
        for (let j = 0; j < 16; j++) { const z = za + (zb - za) * (j + .5) / 16, y = y0 - d * (j + .5) / 16; P.kast(ME2, x0 + .12, y - .06, z - .2, x1 - .12, y + .03, z + .2); }
        for (const s of [x0 + .06, x1 - .06]) { P.latt(ME, [s, y0 - .15, za], [s, y1 - .15, zb], .09); P.latt(ME, [s, y0 + 1.05, za], [s, y1 + 1.05, zb], .04); for (let j = 0; j <= 4; j++) { const z = za + (zb - za) * j / 4, y = y0 - d * j / 4; P.latt(ME, [s, y, z], [s, y + 1.05, z], .03); } }
        const zl = A ? [-52, -50] : [-42, -39.9], zo = A ? -52 : -40;
        K.pind(7.9, zl[0], 12.4, zl[1], y1); P.kast(ME2, 7.9, y1 - .14, zl[0], 12.4, y1, zl[1]);
        if (A) reel(7.9, zo, 12.4, zo, y1);
      }
      K.takista(10.02, yB + 2.2, -50, 10.18, yT - 1.4, -42); K.takista(10.02, yT - 1.4, -50, 10.18, yT + 1.1, -42);
      K.takista(12.4, yB + 1.8, -52.2, 12.55, yT - .3, -39.9); K.takista(12.4, yT - .3, -52.2, 12.55, yT + 1.2, -42);
      K.takista(7.75, yB + 2.2, -52.2, 7.9, yT - 1.2, -39.9); K.takista(7.75, yT - 1.2, -52.2, 7.9, yT + 1.2, -43);
      for (const [x, z] of [[7.85, -52.1], [12.45, -52.1], [7.85, -42], [12.45, -42], [2.1, -42.9]]) { P.latt(ME, [x, maa(K, x, z) - 1, z], [x, yT + (z < -50 ? .3 : -.1), z], .16); }
      for (let y = yT - d * 2; y > yB; y -= d * 2) for (const x of [7.85, 12.45]) P.latt(ME, [x, y, -52.1], [x, y + d * 2, -42], .05);
      { const y = Math.max(maa(K, 17, 1), maa(K, 17, -3)); for (const x of [15.2, 18.8]) { P.latt(PU, [x, y - .3, -3], [x, y + 2.3, -3], .08); } P.nel(SI, [19, y + 1.2, -3.05], [15, y + 1.2, -3.05], [15, y + 2.2, -3.05], [19, y + 2.2, -3.05]); P.nel(SI, [15, y + 1.2, -2.9], [19, y + 1.2, -2.9], [19, y + 2.2, -2.9], [15, y + 2.2, -2.9]); K.takista(15.1, y - 1, -3.15, 18.9, y + 2.2, -2.85); }
      for (const [x, z, a] of [[16, -14, -H2], [-14, -30, PI], [24, -28, PI]]) K.asi('pink', x, z, a, { y: K2.Y(x, z) });
      for (const [x, z, h] of [[-24, -14, 9], [-33, -24, 11], [-46, -12, 8], [-16, -8, 10], [30, -18, 9], [40, -24, 11], [50, -10, 8], [28, -6, 7], [-20, -54, 8], [-30, -48, 10], [24, -52, 9], [34, -50, 7], [-44, -38, 9], [46, -40, 10], [-14, -60, 6], [-52, -62, 10], [-38, -70, 12], [-62, -30, 9], [30, -68, 11], [46, -62, 9], [58, -34, 10], [62, -16, 11], [-28, -86, 9], [20, -88, 10], [-58, -10, 8], [-22, -60, 8], [-17, -72, 9]]) puu(K, P, x, z, h);
      P.lopp();
      const xw = -3, zw = -39.3, yb = maa(K, xw, -43) + .1, H = yW - yb + .1;
      const jm = MV, veed = new T.Group(); const leht = (w, z, rep) => { const g = new T.PlaneGeometry(w, H, 1, 8), p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) { const f = (H / 2 - p.getY(i)) / H; p.setZ(i, f * f * 3.2); p.setX(i, p.getX(i) * (1 + f * .7)); u.setXY(i, u.getX(i) * rep, u.getY(i) * 3); } g.rotateY(PI); g.computeVertexNormals(); const q = K.mesh(g, jm, xw, yb + H / 2, z, veed); return q; }; leht(3, zw - .5, 1); leht(1.6, zw - .75, 2); K.g.add(veed); K.lahti(veed);
      K.tick(dt => { MV.map.offset.y = (MV.map.offset.y + dt * .55) % 1; });
      const bass = K.mat(0x6a5238, { emissive: 0x201408 }); K.mesh(new T.CylinderGeometry(4.6, 3.6, .5, 14), bass, xw, yb - .15, -44);
      const vaht = []; for (let i = 0; i < 9; i++) { const a = i / 9 * PI * 2, q = K.mesh(new T.SphereGeometry(.45 + (i % 3) * .15, 7, 5), K.mat(0xf2ece0, { emissive: 0x505050 }), xw + Math.sin(a) * 1.7, yb, -43 + Math.cos(a) * 1.2); K.lahti(q); vaht.push(q); }
      K.tick((dt, t) => vaht.forEach((q, i) => q.scale.setScalar(.85 + Math.sin(t * 3 + i * 1.7) * .2)));
      if (W) { const I = Pliiats(K), JM = K.mat(JA, { emissive: 0x3a4a58 }), purikas = (x, y, z, r, h) => { for (let i = 0; i < 5; i++) { const a = i / 5 * PI * 2, b = (i + 1) / 5 * PI * 2; I.kolm(JM, [x + Math.sin(b) * r, y, z + Math.cos(b) * r], [x + Math.sin(a) * r, y, z + Math.cos(a) * r], [x, y - h, z]); } };
        for (let i = 0; i < 70; i++) { const x = -26 + i * .72; if (x > 1.5 && x < 13) continue; const z = vahe(ZF, x) - .25; purikas(x, K2.top(x) - .15 - (i * 5 % 3) * .1, z, .12 + (i * 3 % 4) * .07, .8 + (i * 7 % 11) * .42); }
        for (let i = 0; i < 18; i++) { const s = i % 2 ? 1 : -1, x = xw + s * (1.8 + (i % 5) * .5); purikas(x, yW - .3 - (i * 3 % 7) * 1.4, zw - .6 - (i % 3) * .3, .35, 2.5 + (i % 4)); }
        for (let i = 0; i < 14; i++) { const a = i / 14 * PI * 2, x = xw + Math.sin(a) * (3 + i % 3 * .5), z = -44 + Math.cos(a) * 2.6, y = yb - .4, h = .7 + (i % 4) * .55, r = .8; for (let j = 0; j < 5; j++) { const p = j / 5 * PI * 2, q = (j + 1) / 5 * PI * 2; I.kolm(JM, [x + Math.sin(p) * r, y, z + Math.cos(p) * r], [x + Math.sin(q) * r, y, z + Math.cos(q) * r], [x, y + h + .5, z]); } }
        I.lopp(); }
      K.ring(xw, -44, 4.2, yb - 3, yb + 1.2);
      const giid = K.inimene({ x: 14, z: -37, y: K2.Y(14, -37), a: -H2, nimi: 'joavaht Aili', pose: 'seisab', jutt: ['kolmkümmend meetrit, Eesti kõrgeim', 'vesi on pruun, sest tuleb põllult ja soost', 'talvel on kogu pank jääs', 'trepp on jäine, käsipuust kinni', 'viimane, kes jääpurikat lakkus, on veel seal'], look: { top: 0x2a6a8a, hair: 0xc8b070, age: 45, female: 1 } });
      const tegu = (id, x, z, y, label, fn, r = 1.6) => K.tegu({ id, x, z, y, r, label, fn });
      tegu('vaata', 3.6, -42, yT, 'Vaata juga', () => { const g = G(); g.say(g.P, K.pick(['OOO. nii palju vett', 'tahaks pissile', W ? 'nagu hiiglase habe' : 'pruun nagu kali', 'kõrge. põlved värisevad']), 2.6); if (!o.vaata) { o.vaata = 1; g.add(100, 'nägid Valaste juga'); } });
      tegu('munt', 5.8, -42, yT, 'Viska münt jukka', () => { const g = G(); if (!g.maksa(1)) return g.say(g.P, 'pole münti, viskan pilgu', 2.4); g.fx('splash'); g.say(g.P, K.pick(['läks. enam ei näe', 'soovin kuiva sokki', 'kuskil all sai keegi mündiga pähe v']), 2.6); if (!o.munt) { o.munt = 1; g.add(40, 'toitsid juga mündiga'); } }, 1.1);
      tegu('karju', 2.8, -40.8, yT, 'Karju alla', () => { const g = G(); g.say(g.P, 'HALLOOO', 2); g.hiljem?.(2.4, () => g.say(g.P, K.pick(['juga karjus üle', 'vastus: PLADIN']), 2.4)); }, 1.1);
      const by = maa(K, xw + 5.6, -44);
      tegu('katsu', xw + 5.4, -44, by, W ? 'Murra jääpurikas' : 'Katsu vett', () => { const g = G(); g.say(g.P, W ? K.pick(['külm. lakun ikka', 'see on nüüd minu mõõk', 'keel jäi kinni']) : K.pick(['külm', 'maitseb nagu põld']), 2.6); if (!o.all) { o.all = 1; g.add(120, 'käisid joa all ära'); } }, 2);
    }, tapp: []
  });
}
