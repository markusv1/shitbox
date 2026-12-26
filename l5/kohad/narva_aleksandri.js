// Narva Aleksandri suurkirik (1884): suur kaheksanurkne punasest tellisest kirik, viiluga tahud, keskne latern, lääne pool ligi 61 m torn rõduga; sees avar saal valgusmänguga, trepid torni ja vaade linnale. Raam: kupli keskpunkt, x itta (altar), z lõunasse.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, OX = 196741.5, OZ = -896;
  const KR = 0xd9ccae, TK = 0x8c3626, VK = 0x5d7a6a, TV = 0x6b4234, KU = 0xc9a03a, TU = 0x4a2a1a, KI = 0x8a847a;
  const OKT = [[-17.4, -7.3], [-7.4, -17.6], [7.5, -17.5], [17.4, -7], [17.2, 6.8], [6.8, 17.8], [-8.4, 17.4], [-17.6, 7.2]];
  const CX = -29.3, CZ = -.9, HK = 5.7, RODU = 34;
  const Pliiats = K => {
    const B = new Map(), Q = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = Q(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    const sein = (m, a, b, y0, y1) => { const w = Math.hypot(b[0] - a[0], b[1] - a[1]) / 4; nel(m, [a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], [[0, y0 / 4], [w, y0 / 4], [w, y1 / 4], [0, y1 / 4]]); };
    const kast = (m, x0, y0, z0, x1, y1, z1) => { sein(m, [x0, z1], [x1, z1], y0, y1); sein(m, [x1, z0], [x0, z0], y0, y1); sein(m, [x1, z1], [x1, z0], y0, y1); sein(m, [x0, z0], [x0, z1], y0, y1); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); };
    const toru = (m, x, y, z, r0, r1, h, n = 8, a0 = 0) => { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r], u = i / n * 4, v = (i + 1) / n * 4; if (r1 > .001) nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h), [[u * r0 / 3, 0], [v * r0 / 3, 0], [v * r0 / 3, h / 4], [u * r0 / 3, h / 4]]); else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } };
    const kaar = (m, u, x, y, z, a, w, h, d = .05, round) => {
      const c = Math.cos(a), s = Math.sin(a), l = []; if (round) for (let i = 0; i < 16; i++) { const q = i / 16 * PI * 2; l.push([Math.cos(q) * w / 2, h / 2 + Math.sin(q) * w / 2]); } else { l.push([-w / 2, 0], [w / 2, 0]); for (let i = 0; i <= 8; i++) { const q = i / 8 * PI; l.push([Math.cos(q) * w / 2, h - w / 2 + Math.sin(q) * w / 2]); } }
      const p = ([i, j]) => [x + i * c + d * s, y + j, z - i * s + d * c], t = ([i, j]) => u ? [u[0] + (u[1] - u[0]) * (i / w + .5), u[2] + (u[3] - u[2]) * j / h] : [0, 0], o = [0, h * (round ? .5 : .45)];
      for (let i = 0; i < l.length; i++) { const A = l[i], B = l[(i + 1) % l.length]; kolm(m, p(o), p(A), p(B), [t(o), t(A), t(B)]); }
    };
    return { kolm, nel, sein, kast, toru, kaar, lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } B.clear(); } };
  };
  const cell = (x, y, w, h) => [(x + 1) / 512, (x + w - 1) / 512, 1 - (y + h - 1) / 512, 1 - (y + 1) / 512];
  const C = { aken: cell(0, 0, 96, 256), roos: cell(96, 0, 256, 256), uks: cell(352, 0, 128, 256), maal: cell(0, 256, 160, 256) };
  let MK, MA;
  const pildid = K => {
    if (MK) return; let s = 5; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    MK = K.tex(256, 256, g => { g.fillStyle = '#6a2a1e'; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 32; j++) for (let i = -1; i < 16; i++) { const v = r() * 26 - 13 | 0; g.fillStyle = `rgb(${158 + v * 1.5 | 0},${62 + v},${44 + v})`; g.fillRect(i * 16 + j % 2 * 8, j * 8 + 1, 14.6, 6.6); } });
    MK.map.wrapS = MK.map.wrapT = T.RepeatWrapping; MK.map.needsUpdate = true;
    MA = K.tex(512, 512, g => {
      const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, O = (c, x, y, r) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
      F('#fff', 0, 0, 512, 512); F('#27343e', 0, 0, 96, 256); for (let i = 0; i < 4; i++) for (let j = 0; j < 14; j++) F(['#3f5262', '#4c6474', '#5a7486', '#8a5a34'][(r() * 4) | 0], 4 + i * 23, 4 + j * 18, 20, 15); F('#d9ccae', 46, 0, 4, 256); for (let y = 60; y < 256; y += 66) F('#d9ccae', 0, y, 96, 4);
      F('#27343e', 96, 0, 256, 256); for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2; O(['#4c6474', '#8a5a34', '#5a7486', '#7a3a34'][i % 4], 224 + Math.cos(a) * 84, 128 + Math.sin(a) * 84, 28); g.strokeStyle = '#d9ccae'; g.lineWidth = 6; g.beginPath(); g.moveTo(224, 128); g.lineTo(224 + Math.cos(a + .26) * 128, 128 + Math.sin(a + .26) * 128); g.stroke(); } O('#d9ccae', 224, 128, 30); O('#c9a03a', 224, 128, 20);
      F('#5a2c1a', 352, 0, 128, 256); F('#2e140a', 415, 0, 3, 256); for (const x of [362, 426]) for (const y of [20, 100, 180]) { F('#48210f', x, y, 44, 62); F('#6b3720', x + 6, y + 6, 32, 50); } F('#d8b050', 403, 140, 6, 10); F('#d8b050', 424, 140, 6, 10);
      const q = g.createLinearGradient(0, 256, 0, 512); q.addColorStop(0, '#1f2b4a'); q.addColorStop(.55, '#d79a58'); q.addColorStop(1, '#2e241c'); F(q, 0, 256, 160, 256); F('#3a2418', 74, 290, 12, 190); F('#3a2418', 40, 330, 80, 12); O('#f4e2b0', 80, 336, 14); F('#2e241c', 0, 470, 160, 42);
    });
    for (const m of [MA]) { m.emissive = new T.Color(0xffffff); m.emissiveMap = m.map; m.emissiveIntensity = .08; m.needsUpdate = true; }
  };
  const korista = (p, q) => { const dx = q[0] - p[0], dz = q[1] - p[1], L = Math.hypot(dx, dz); return { L, a: Math.atan2(-dz, dx), at: k => [p[0] + dx * k, p[1] + dz * k], nx: -dz / L, nz: dx / L }; };
  const tahud = OKT.map((p, i) => [p, OKT[(i + 1) % 8]]).map(([p, q]) => korista(q, p).nx * (p[0] + q[0]) + korista(q, p).nz * (p[1] + q[1]) > 0 ? [q, p] : [p, q]);
  const kere = (P, lahe) => {
    const M = lahe ? MK : TK, Y = 15;
    for (const [p, q] of tahud) {
      const e = korista(p, q), [mx, mz] = e.at(.5), out = (x, d) => [x[0] + e.nx * d, x[1] + e.nz * d];
      P.sein(M, p, q, -2, Y); P.kolm(M, [p[0], Y, p[1]], [q[0], Y, q[1]], [mx, Y + 5.2, mz], [[0, 0], [e.L / 4, 0], [e.L / 8, 1.3]]);
      const R = k => [k[0] * .34, 23, k[1] * .34], bk = [mx * .7, Y + 4.6, mz * .7];
      P.kolm(TV, [p[0], Y, p[1]], [mx, Y + 5.2, mz], bk); P.kolm(TV, [mx, Y + 5.2, mz], [q[0], Y, q[1]], bk); P.kolm(TV, [p[0], Y, p[1]], bk, R(p)); P.kolm(TV, bk, [q[0], Y, q[1]], R(q)); P.kolm(TV, bk, R(q), R(p));
      if (!lahe) continue;
      for (const [a, b] of [[p, [mx, mz]], [[mx, mz], q]]) { const y0 = a === p ? Y : Y + 5.2, y1 = a === p ? Y + 5.2 : Y, A = out(a, .25), B = out(b, .25); P.nel(KR, [A[0], y0, A[1]], [B[0], y1, B[1]], [B[0], y1 + .4, B[1]], [A[0], y0 + .4, A[1]]); }
      const a = e.a; P.sein(KR, out(p, .12), out(q, .12), 5.2, 5.5); P.sein(TK, out(p, .2), out(q, .2), Y - .8, Y - .2); P.sein(KI, out(p, .15), out(q, .15), -2, .9);
      for (let i = -2; i <= 2; i++) { const [x, z] = e.at(.5 + i * 2.6 / e.L); P.kaar(KR, null, x, 1.6, z, a, 1.55, 3.2, .05); P.kaar(MA, C.aken, x, 1.75, z, a, 1.15, 2.85, .09); }
      for (const [dx, h] of [[-2.9, 6], [0, 7.4], [2.9, 6]]) { const [x, z] = e.at(.5 + dx / e.L); P.kaar(KR, null, x, 6.6, z, a, 2.5, h + .4, .05); P.kaar(MA, C.aken, x, 6.8, z, a, 2, h, .09); }
      P.kaar(KR, null, mx, Y + .5, mz, a, 2.9, 2.9, .06, 1); P.kaar(MA, C.roos, mx, Y + .7, mz, a, 2.5, 2.5, .1, 1);
      for (let i = 0; i < 12; i++) { const [x, z] = e.at((i + .5) / 12); P.kaar(KR, null, x, Y - 1.8, z, a, e.L / 17, 1, .1); }
    }
    if (lahe) for (const [x, z] of OKT) { P.toru(M, x, -2, z, 1.1, 1.1, Y + 3, 8); P.toru(KR, x, Y + 1, z, 1.3, 1.3, .35, 8); P.toru(TV, x, Y + 1.35, z, 1.15, 0, 2.6, 8); }
    P.toru(M, 0, 22, 0, 6.2, 6.2, 5, 8, PI / 8); P.toru(KR, 0, 26.7, 0, 6.5, 6.5, .4, 8, PI / 8); P.toru(TV, 0, 27.1, 0, 6.6, 2.2, 3.4, 8, PI / 8); P.toru(M, 0, 30.5, 0, 1.7, 1.7, 2, 8, PI / 8); P.toru(VK, 0, 32.5, 0, 2, 0, 2.6, 8, PI / 8); P.kast(KU, -.07, 35, -.07, .07, 36.8, .07); P.kast(KU, -.5, 35.9, -.07, .5, 36.05, .07);
    if (lahe) for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2 + PI / 4, d = 6.2 * Math.cos(PI / 8); for (const s of [-1.1, 1.1]) P.kaar(MA, C.aken, Math.sin(a) * d + s * Math.cos(a), 23.2, Math.cos(a) * d - s * Math.sin(a), a, 1.2, 2.9, .08); }
    P.kast(M, 17, -2, -4.2, 21.3, 10, 5); P.nel(TV, [21.6, 10, 5.2], [21.6, 10, -4.4], [17, 13.5, -4.4], [17, 13.5, 5.2]); P.kolm(M, [17, 10, 5], [21.3, 10, 5], [17, 13.5, 5]); P.kolm(M, [21.3, 10, -4.2], [17, 10, -4.2], [17, 13.5, -4.2]);
    if (lahe) for (const z of [-2.3, .4, 3.1]) P.kaar(MA, C.aken, 21.3, 3, z, H2, 1.4, 5);
    const x0 = CX + HK, z0 = CZ - HK, z1 = CZ + HK;
    P.sein(M, [x0, z1], [-16.8, z1], -2, 12); P.sein(M, [-16.8, z0], [x0, z0], -2, 12); P.nel(TV, [x0, 12, z1 + .3], [-16.8, 12, z1 + .3], [-16.8, 16, CZ], [x0, 16, CZ]); P.nel(TV, [-16.8, 12, z0 - .3], [x0, 12, z0 - .3], [x0, 16, CZ], [-16.8, 16, CZ]);
    if (lahe) for (const [z, a] of [[z1, 0], [z0, PI]]) for (const x of [-21.8, -19.2]) { P.kaar(KR, null, x, 2.8, z, a, 1.9, 6.4, .04); P.kaar(MA, C.aken, x, 3, z, a, 1.5, 6, .08); }
    P.kast(M, CX - HK, -2, z0, CX + HK, RODU - .1, z1);
    P.kast(KR, CX - HK - .35, RODU - .5, z0 - .35, CX + HK + .35, RODU, z1 + .35);
    if (lahe) {
      for (const [dx, dz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { P.kast(M, CX + dx * HK - .7, -2, CZ + dz * HK - .7, CX + dx * HK + .7, 28, CZ + dz * HK + .7); P.toru(TV, CX + dx * HK, 28, CZ + dz * HK, 1, 0, 2.4, 4, PI / 4); P.kast(M, CX + dx * (HK - .1) - .35, RODU, CZ + dz * (HK - .1) - .35, CX + dx * (HK - .1) + .35, RODU + 1.6, CZ + dz * (HK - .1) + .35); }
      for (const y of [9, 19, 28.5]) P.kast(KR, CX - HK - .15, y, z0 - .15, CX + HK + .15, y + .3, z1 + .15);
      for (let i = 0; i < 4; i++) { const a = i * H2, q = (u, d = HK) => [CX + u * Math.cos(a) + d * Math.sin(a), CZ - u * Math.sin(a) + d * Math.cos(a)];
        for (const u of [-1.7, 1.7]) { const [x, z] = q(u); P.kaar(KR, null, x, 21, z, a, 2.3, 6.6, .04); P.kaar(MA, C.aken, x, 21.2, z, a, 1.8, 6.2, .08); }
        const [x, z] = q(0); P.kaar(KR, null, x, 29.3, z, a, 3, 3, .05, 1); P.kaar(MA, C.roos, x, 29.5, z, a, 2.6, 2.6, .09, 1); if (i != 1) { P.kaar(KR, null, x, 11, z, a, 3.2, 6.8, .05); P.kaar(MA, C.aken, x, 11.2, z, a, 2.7, 6.4, .09); }
        for (let u = -3.6; u < 4; u += 1.2) { const [X, Z] = q(u, HK - .15); P.kast(M, X - .2, RODU, Z - .2, X + .2, RODU + .8, Z + .2); }
        P.sein(KR, q(-HK + .2, HK - .15), q(HK - .2, HK - .15), RODU + .9, RODU + 1.1); P.sein(KR, q(HK - .2, HK - .35), q(-HK + .2, HK - .35), RODU + .9, RODU + 1.1); }
    }
    P.toru(M, CX, RODU, CZ, 3.7, 3.7, 9.4, 8, PI / 8); P.toru(KR, CX, RODU + 9.4, CZ, 4.1, 4.1, .5, 8, PI / 8);
    if (lahe) for (let i = 0; i < 8; i++) { const a = i * PI / 4, d = 3.7 * Math.cos(PI / 8), x = CX + Math.sin(a) * d, z = CZ + Math.cos(a) * d; P.kaar(KR, null, x, RODU + 3, z, a, 1.9, 5.4, .05); P.kaar(0x1a1a1e, null, x, RODU + 3.2, z, a, 1.4, 5, .1); P.kolm(M, ...[[-1.4, 9.9], [1.4, 9.9], [0, 12.6]].map(([u, y]) => [x + u * Math.cos(a) + .25 * Math.sin(a), RODU + y, z - u * Math.sin(a) + .25 * Math.cos(a)])); }
    P.toru(VK, CX, RODU + 9.9, CZ, 3.9, .25, 13.6, 8, PI / 8); P.toru(KU, CX, 57.3, CZ, .5, .5, .8, 8); P.kast(KU, CX - .11, 58, CZ - .11, CX + .11, 60.9, CZ + .11); P.kast(KU, CX - .11, 59.6, CZ - .9, CX + .11, 59.85, CZ + .9);
    const x = CX - HK; if (!lahe) return;
    P.kast(M, x - .5, -2, CZ - 3.2, x, 7, CZ - 2.2); P.kast(M, x - .5, -2, CZ + 2.2, x, 7, CZ + 3.2); P.kolm(M, [x - .5, 7, CZ - 3.2], [x - .5, 7, CZ + 3.2], [x - .5, 10.2, CZ]); P.kast(KR, x - .55, 6.8, CZ - 3.3, x, 7, CZ + 3.3);
    for (const [w, h, c, d] of [[4.4, 5.9, KR, .1], [3.8, 5.5, TK, .16], [3.2, 5.1, KR, .22]]) P.kaar(c, null, x, 0, CZ, -H2, w, h, d); P.kaar(MA, C.uks, x, 0, CZ, -H2, 2.6, 4.7, .28);
    P.kast(KU, x - .62, 10, CZ - .08, x - .46, 11.6, CZ + .08); P.kast(KU, x - .62, 10.9, CZ - .45, x - .46, 11.05, CZ + .45);
  };
  const heli = (K, n, v = .8) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, v), hiljem = (K, s, f) => K.G?.hiljem?.(s, f);

  Koht({
    id: 'narva_aleksandri', nimi: 'Aleksandri kirik', x: OX, z: OZ, a: 0, r: 40, kaugus: 800, etak: [634339], takso: [196688, -897, H2],
    valis(K) {
      pildid(K); const P = Pliiats(K), o = K.o; kere(P, 1);
      P.nel(0xa89c88, [-48, .05, CZ + 1.6], [CX - HK, .05, CZ + 1.6], [CX - HK, .05, CZ - 1.6], [-48, .05, CZ - 1.6]); P.lopp();
      for (const [p, q] of tahud) { const e = korista(p, q), [mx, mz] = e.at(.5); K.kastR(mx - e.nx * .5, mz - e.nz * .5, e.a, e.L / 2, .5, -3, 15, null); }
      for (const [x, z] of OKT) K.ring(x, z, 1.1, -3, 15);
      K.takista(CX - HK, -3, CZ - HK, CX + HK, 34, CZ + HK); K.takista(CX + HK, -3, CZ - HK, -16.6, 12, CZ + HK); K.takista(17, -3, -4.2, 21.3, 10, 5);
      for (const s of [-2.7, 2.7]) K.takista(CX - HK - .5, -2, CZ + s - .5, CX - HK, 6, CZ + s + .5);
      K.uks(CX - HK - .4, CZ, -H2, { to: 'kirik', label: 'Astu kirikusse', w: 2.4 });
      const sass = K.inimene({ x: -40, z: 3, a: -1.9, nimi: 'kirikuvaht Arvo', pose: 'seisab', jutt: ['torn on kuuskümmend meetrit', 'ehitati vabriku töölistele', 'torn sai sõjas pihta, nüüd uus', 'trepid on tasuta, hingeldamine ka', 'kaheksa nurka, loe üle'], look: { top: 0x3a3a42, hair: 0xb0aaa0, age: 63 } });
      K.tegu({ id: 'torn', x: -41, z: -5, r: 2.2, label: 'Vaata torni', fn: () => { const G = K.G; G.say(G.P, K.pick(['kael läheb kangeks', 'see on kõrgem kui mu palk', 'sinna üles v. jala v']), 2.4); if (!o.torn) { o.torn = 1; G.add(30, 'vaatasid torni'); hiljem(K, 2.2, () => G.say(sass, 'jala jah, lift puudub', 2.4)); } } });
      let paev = -1; K.tick(() => { const d = World.paevas ?? 1; if (Math.abs(d - paev) > .01) { paev = d; if (!K.G?.P?.f) MA.emissiveIntensity = .06 + (1 - d) * .7; } });
    },
    kauge(K) { World.ground(OX, OZ); const P = Pliiats(K); kere(P, 0); P.lopp(); },
    sees: {
      kirik: { h: 18, valgus: { taevas: 0xfff4e2, maa: 0x8a7462 }, tee(K) {
        pildid(K); MA.emissiveIntensity = .5; const P = Pliiats(K), o = K.o, G = () => K.G, SE = K.mat(0xece4d4, { emissive: 0x2a2822 }), tk = (x0, z0, x1, z1, y0 = 0, y1 = 4) => K.takista(x0, y0, z0, x1, y1, z1), tegu = (id, x, z, label, fn, r = 1.6) => K.tegu({ id, x, z, r, label, fn });
        const S = OKT.map(([x, z]) => [x * .95, z * .95]);
        K.pind(-17, -17, 17, 17, 0);
        const V = [];
        tahud.forEach(([p, q], i) => {
          const a = [p[0] * .95, p[1] * .95], b = [q[0] * .95, q[1] * .95], e = korista(b, a), [mx, mz] = e.at(.5);
          P.kolm(i % 2 ? 0x8a6a4a : 0x826244, [0, 0, 0], [a[0], 0, a[1]], [b[0], 0, b[1]]);
          P.sein(SE, b, a, 0, 12); P.sein(MK, [b[0] * .998, b[1] * .998], [a[0] * .998, a[1] * .998], 0, 1.4);
          const r = x => [x[0] * .34, 19.5, x[1] * .34]; P.nel(SE, [b[0], 12, b[1]], [a[0], 12, a[1]], r(a), r(b)); P.nel(MK, [b[0], 11.9, b[1]], [b[0] * .97, 12.5, b[1] * .97], [a[0] * .97, 12.5, a[1] * .97], [a[0], 11.9, a[1]]);
          const L = [a[0] * .34, a[1] * .34], N = [b[0] * .34, b[1] * .34]; P.sein(SE, N, L, 19.5, 22); P.kolm(SE, [L[0], 22, L[1]], [0, 22.6, 0], [N[0], 22, N[1]]);
          const lm = [(L[0] + N[0]) / 2, (L[1] + N[1]) / 2], la = Math.atan2(-lm[0], -lm[1]); P.kaar(MA, C.roos, lm[0], 19.7, lm[1], la, 2, 2, .06, 1);
          K.kastR(mx + (mx / Math.hypot(mx, mz)) * .5, mz + (mz / Math.hypot(mx, mz)) * .5, e.a, e.L / 2 + .5, .4, 0, 14, null);
          const n = Math.atan2(-mx, -mz), c = Math.cos(n), s = Math.sin(n); if (Math.abs(Math.atan2(mz, mx)) > .3 && Math.abs(Math.abs(Math.atan2(mz, mx)) - PI) > .3) for (const [dx, h] of [[-2.9, 5.4], [0, 6.6], [2.9, 5.4]]) { const x = mx + dx * c + .05 * s, z = mz - dx * s + .05 * c; P.kaar(KR, null, x, 3.6, z, n, 2.4, h + .4, .03); P.kaar(MA, C.aken, x, 3.8, z, n, 2, h, .06); }
          V.push([mx, mz, n]);
        });
        for (const [x, z] of S) { P.toru(SE, x * .93, 0, z * .93, .45, .38, 11.2, 8); P.toru(KU, x * .93, 11.2, z * .93, .4, .65, .6, 8); K.ring(x * .93, z * .93, .5, 0, 8); }
        P.nel(0x8f2e2c, [-15.8, .012, 1], [13, .012, 1], [13, .012, -1], [-15.8, .012, -1]);
        K.pind(12, -5, 16.4, 5, .34); K.pind(11.4, -5, 12, 5, .17);
        P.kast(0xc9c2b2, 12, 0, -5, 16.4, .34, 5); P.kast(0xb8b0a0, 11.4, 0, -5, 12, .17, 5);
        P.kast(TU, 15.6, .34, -2.6, 16.2, 9.6, 2.6);
        P.nel(MA, [15.56, 3, -1.8], [15.56, 3, 1.8], [15.56, 8.6, 1.8], [15.56, 8.6, -1.8], [[C.maal[0], C.maal[2]], [C.maal[1], C.maal[2]], [C.maal[1], C.maal[3]], [C.maal[0], C.maal[3]]]);
        P.kast(KU, 15.4, 9.6, -2.9, 16.2, 9.95, 2.9); P.kast(KU, 15.6, 10, -.1, 15.8, 11.6, .1); P.kast(KU, 15.6, 10.9, -.5, 15.8, 11.1, .5);
        P.kast(0xf4f1e8, 13.6, .34, -1.6, 14.6, 1.4, 1.6); P.kast(KU, 13.5, 1.4, -.25, 13.7, 1.43, .25); for (const z of [-1.2, 1.2]) { P.toru(KU, 14.1, 1.4, z, .1, .05, .45, 6); P.toru(0xffe9a0, 14.1, 1.85, z, .06, 0, .2, 5); }
        tk(13.5, -1.7, 14.7, 1.7, 0, 2); tk(15.3, -2.9, 17, 2.9, 0, 10);
        const pk = []; for (let i = 0; i < 9; i++) for (const s of [-1, 1]) pk.push([-8.6 + i * 1.95, s * 4.6, H2]); K.kobar('kirikupink', pk, { w: 5.4, col: 0x8a6238 });
        for (const [x, z] of [[-8.6, 2.6], [-2.75, -3], [3.1, 4], [7, -2.6]]) K.iste(x, z, H2, { h: .45 });
        P.kast(SE, -16.2, 6, -6, -12.8, 6.4, 6); P.kast(TU, -12.95, 6.4, -6, -12.8, 7.4, 6); for (const z of [-5.4, 5.4]) { P.toru(SE, -13.2, 0, z, .25, .25, 6, 8); K.ring(-13.2, z, .3, 0, 7); }
        P.kast(TU, -16, 6.4, -4.4, -14.6, 8.2, 4.4);
        for (const [cz, n, h] of [[0, 11, 4.2], [-3.1, 7, 3], [3.1, 7, 3]]) { for (let i = 0; i < n; i++) { const q = i / (n - 1) - .5; P.toru(0xc4ccd2, -14.9, 8.2, cz + q * 2.2, .1, .1, h * (1 - Math.abs(q) * .5), 6); } P.kast(KU, -15.4, 8.2 + h + .1, cz - 1.3, -14.7, 8.2 + h + .35, cz + 1.3); }
        P.toru(0x8a6a2a, 0, 10, 0, .04, .04, 12, 4); P.toru(KU, 0, 9, 0, .15, .6, 1, 8); for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2, x = Math.sin(a) * 2, z = Math.cos(a) * 2; P.toru(KU, x, 9.3, z, .06, .16, .12, 6); P.toru(0xfff2c8, x, 9.42, z, .05, .02, .4, 5); P.kast(KU, Math.min(0, x), 9.3, Math.min(0, z) - .02, Math.min(0, x) + .05, 9.34, Math.min(0, z) + .02); }
        K.uks(-15.6, 0, H2, { to: null, label: 'Mine välja', w: 2.4 }); P.kaar(MA, C.uks, -16.45, 0, 0, H2, 2.8, 4.4, .08);
        const [tx, tz, tn] = V[tahud.findIndex((_, i) => V[i][0] < -8 && V[i][1] < -8)]; P.kaar(KR, null, tx, 0, tz, tn, 2, 3.4, .05); P.kaar(MA, C.uks, tx, 0, tz, tn, 1.6, 3.1, .09);
        K.uks(tx + Math.sin(tn) * .5, tz + Math.cos(tn) * .5, tn, { to: 'torn', label: 'Mine torni', w: 1.8 });
        P.kast(0x2c2c30, 9.6, 0, -9.6, 9.7, 1, -9.5); P.kast(0x2c2c30, 9, 1, -9.9, 10.3, 1.06, -9.2); tk(9, -9.9, 10.3, -9.2, 0, 1.3); for (let i = 0; i < 8; i++) P.toru(0xf4eede, 9.2 + (i % 4) * .3, 1.06, -9.7 + (i >> 2) * .3, .035, .035, .14 + (i % 3) * .04, 5);
        P.kast(TU, -10.6, 0, 8.6, -10.1, 1.05, 9.1); P.kast(KU, -10.45, 1.05, 8.75, -10.25, 1.08, 8.95); tk(-10.6, 8.6, -10.1, 9.1, 0, 1.3);
        const sel = new T.MeshBasicMaterial({ color: 0x404890, transparent: true, opacity: .5, depthWrite: false });
        const valgus = []; for (const [mx, mz, n] of V) if (Math.abs(mx) > 8 && Math.abs(mz) > 8 && !(mx < 0 && mz < 0)) { const q = K.mesh(new T.PlaneGeometry(8, 8), sel, mx + Math.sin(n) * .14, 7.4, mz + Math.cos(n) * .14); q.rotation.y = n; q.visible = false; K.lahti(q); valgus.push(q); }
        let mang = 0; K.tick((dt, t) => { if (mang <= 0) return; mang -= dt; sel.color.setHSL((t * .04) % 1, .6, .45); sel.opacity = Math.min(.55, mang, (16 - mang) * .5); if (mang <= 0) for (const q of valgus) q.visible = false; });
        const leek = new T.Mesh(new T.ConeGeometry(.04, .14, 5), new T.MeshBasicMaterial({ color: 0xffd060 })); leek.position.set(9.5, 1.3, -9.4); leek.visible = !!o.kuunal; K.g.add(leek); K.lahti(leek);
        const opet = K.inimene({ x: 12.8, z: 3.4, y: .34, a: -H2, nimi: 'õpetaja Toomas', pose: 'seisab', jutt: ['siia mahub viis tuhat inimest', 'orel on uus, vana jäi sõtta', 'kuppel kaheksa nurgaga, nagu pirukas', 'su sõbrad võivad ka tulla', 'kütet maksame aeglaselt'], look: { top: 0x121214, hair: 0x8a7a60, age: 49 } });
        K.inimene({ x: -4.8, z: 3.4, a: H2, nimi: 'koristaja Nadja', pose: 'istub', jutt: ['pühkisin kolm päeva, pool tehtud', 'istu, aga jalad põrandal', 'tornis on tuul, pane müts pähe', 'vanaema laulatati siin'], look: { top: 0x3a5a6a, hair: 0xd8d0c0, age: 70, female: 1 } });
        tegu('mang', 0, 0, 'Pane valgusmäng', () => { mang = 16; for (const q of valgus) q.visible = true; heli(K, 'orel'); G().say(G().P, K.pick(['seinad lähevad lilla', 'nagu disko, aga viisakas', 'ma olen kaine, ausalt']), 2.6); if (!o.mang) { o.mang = 1; G().add(100, 'panid seinad särama'); } }, 1.8);
        tegu('kuunal', 9.5, -8.4, 'Süüta küünal', () => { leek.visible = true; o.kuunal = 1; G().say(G().P, K.pick(['vanaemale', 'et opel käima läheks', 'sõpradele, ka Torjale']), 2.4); if (!o.kuunal2) { o.kuunal2 = 1; G().add(50, 'süütasid küünla'); } });
        tegu('karp', -10.3, 7.8, 'Pane euro karpi', () => { const g = G(); if (!g.maksa?.(1)) return g.say(g.P, 'tasku on tühi', 2); heli(K, 'klirin'); g.say(g.P, K.pick(['torni jaoks', 'küttele', 'see oli õlleraha']), 2); if (!o.euro) { o.euro = 1; g.add(80, 'toetasid kirikut'); } }, 1.3);
        tegu('onn', 11, 3, 'Küsi õnnistust', () => { G().say(opet, K.pick(['mine rahuga, sõida tasa', 'olgu su pea homme selge', 'hoia sõpru ja rattaid']), 2.8); if (!o.onn) { o.onn = 1; G().add(70, 'said õnnistuse'); } });
        K.tick(() => { if (leek.visible) leek.scale.y = 1 + Math.sin(performance.now() / 200) * .1; });
        P.lopp(); K.valgus(0, 11, 0, 0xfff0d4, 16, 30); K.valgus(12, 6, 0, 0xffe6bc, 9, 16); K.valgus(-9, 4, 0, 0xffdca8, 5, 12);
      } },
      torn: { h: 9, valgus: { taevas: 0xffecd0, maa: 0x6a5040 }, tee(K) {
        pildid(K); const P = Pliiats(K), o = K.o, G = () => K.G, W = 4.9, X0 = CX - W, X1 = CX + W, Z0 = CZ - W, Z1 = CZ + W, PL = 0x8a6238;
        K.pind(X0, Z0, X1, Z1, 0); P.nel(0x7a5a3a, [X0, 0, Z1], [X1, 0, Z1], [X1, 0, Z0], [X0, 0, Z0]);
        P.sein(MK, [X0, Z0], [X1, Z0], 0, 9); P.sein(MK, [X1, Z1], [X0, Z1], 0, 9); P.sein(MK, [X0, Z1], [X0, Z0], 0, 9); P.sein(MK, [X1, Z0], [X1, Z1], 0, 9);
        P.nel(TU, [X0, 9, Z0], [X1, 9, Z0], [X1, 9, Z1], [X0, 9, Z1]);
        K.takista(X0 - .5, 0, Z0 - .5, X1 + .5, 9, Z0); K.takista(X0 - .5, 0, Z1, X1 + .5, 9, Z1 + .5); K.takista(X0 - .5, 0, Z0, X0, 9, Z1); K.takista(X1, 0, Z0, X1 + .5, 9, Z1);
        const ax = X0 + 1.6, bx = X1 - 1.8, az = Z0 + 1.8, bz = Z1 - 2.4;
        K.pind(ax, Z0, bx, az, x => (x - ax) / (bx - ax) * 2.6); K.pind(bx, Z0, X1, az, 2.6); K.pind(bx, az, X1, bz, (x, z) => 2.6 + (z - az) / (bz - az) * 2.6); K.pind(bx, bz, X1, Z1, 5.2);
        for (let i = 0; i < 12; i++) { const x = ax + i * (bx - ax) / 12, y = (i + 1) * 2.6 / 12; P.kast(PL, x, y - .25, Z0, x + (bx - ax) / 12, y, az); K.takista(x, -.5, az, x + (bx - ax) / 12, y + .9, az + .12); P.kast(TU, x, y + .85, az, x + (bx - ax) / 12, y + .95, az + .08); if (i % 3 == 0) P.kast(TU, x, y - .1, az, x + .1, y + .9, az + .08); if (i > 2) K.takista(x, 0, Z0, x + (bx - ax) / 12, y - .45, az); }
        P.kast(PL, bx, 2.35, Z0, X1, 2.6, az); K.takista(bx, 0, Z0, X1, 2.1, az);
        for (let i = 0; i < 12; i++) { const z = az + i * (bz - az) / 12, y = 2.6 + (i + 1) * 2.6 / 12; P.kast(PL, bx, y - .25, z, X1, y, z + (bz - az) / 12); K.takista(bx - .12, y - 1, z, bx, y + .9, z + (bz - az) / 12); P.kast(TU, bx - .08, y + .85, z, bx, y + .95, z + (bz - az) / 12); if (i % 3 == 0) P.kast(TU, bx - .08, y - .1, z, bx, y + .9, z + .1); }
        P.kast(PL, bx, 4.95, bz, X1, 5.2, Z1); P.kast(TU, bx - .08, 6.05, bz, bx, 6.15, Z1); P.kast(TU, bx, 0, Z1 - .2, bx + .2, 4.95, Z1); K.takista(bx - .12, 4, bz, bx, 6.2, Z1);
        P.kaar(MA, C.uks, X1 - .02, 5.2, Z1 - 1.2, -H2, 1.6, 3); K.uks(X1 - .2, Z1 - 1.2, -H2, { to: 'vaade', label: 'Roni rõdule', w: 1.6, y: 5.2 });
        K.uks(CX, Z1 - .2, PI, { to: 'kirik', label: 'Mine alla kirikusse', w: 2 }); P.kaar(MA, C.uks, CX, 0, Z1 - .02, PI, 2, 3.2);
        for (const y of [2.4, 6]) { P.kaar(KR, null, X0 + .02, y, CZ, H2, 1.7, 2.6, .02); P.kaar(MA, C.aken, X0 + .02, y + .15, CZ, H2, 1.3, 2.3, .05); }
        P.kast(TU, X0, 7.9, CZ - .2, X1, 8.2, CZ + .2);
        const kellad = [];
        for (const [x, s] of [[CX - 1.6, 1], [CX + .6, .7]]) { const g = new T.Group(); g.add(K.mesh(new T.CylinderGeometry(.35 * s, .8 * s, 1.2 * s, 10), K.mat(0x9a7a34), 0, -.6 * s - .1, 0)); g.add(K.mesh(new T.CylinderGeometry(.84 * s, .84 * s, .14, 10), K.mat(0xb08c3c), 0, -1.2 * s - .1, 0)); g.position.set(x, 7.9, CZ); K.g.add(g); K.lahti(g); kellad.push(g); }
        const koos = K.mesh(new T.CylinderGeometry(.035, .035, 5.6, 5), K.mat(0xc8b184), CX - 1.6, 3.9, CZ); K.lahti(koos);
        let kiigub = 0; K.tick((dt, t) => { kiigub = Math.max(0, kiigub - dt); kellad.forEach((g, i) => g.rotation.x = Math.sin(t * 2.6 + i) * .4 * Math.min(1, kiigub)); });
        K.tegu({ id: 'kell', x: CX - 1.6, z: CZ + .5, r: 1.6, label: 'Tõmba kellaköit', fn: () => { const g = G(), n = o.kell = (o.kell || 0) + 1; kiigub = 4; for (let i = 0; i < 4; i++) hiljem(K, i * 1.2, () => heli(K, 'kell', 1)); g.toast(['BIMM... BAMM...', 'kogu Narva kuuleb', 'keegi arvas, et on pühapäev'][(n - 1) % 3], n == 1 ? 'huge' : ''); if (n == 1) g.add(150, 'helistasid Narva üles'); } });
        K.tegu({ id: 'astmed', x: X0 + 1, z: Z0 + 1, r: 1.6, label: 'Loe astmeid', fn: () => G().say(G().P, K.pick(['kakssada ja midagi, kaotasin järje', 'iga aste on üks õlu', 'jalad juba protestivad']), 2.4) });
        P.lopp(); K.valgus(CX, 6.6, CZ + 2, 0xffdca8, 9, 16); K.valgus(CX - 2, 3, CZ - 1, 0xffdca8, 4, 10);
      } },
      vaade: { valis: true, auk: false, h: 8, tee(K) {
        pildid(K); const o = K.o, G = () => K.G, Y = RODU, H = HK - .3, P = Pliiats(K); kere(P, 1);
        K.pind(CX - H, CZ - H, CX + H, CZ + H, Y); P.nel(0x6a6660, [CX - H, Y + .01, CZ + H], [CX + H, Y + .01, CZ + H], [CX + H, Y + .01, CZ - H], [CX - H, Y + .01, CZ - H]);
        K.ring(CX, CZ, 3.75, Y - 1, Y + 9); for (const s of [-1, 1]) { K.takista(CX - HK, Y - 1, CZ + s * H - .1, CX + HK, Y + 1.4, CZ + s * H + .1); K.takista(CX + s * H - .1, Y - 1, CZ - HK, CX + s * H + .1, Y + 1.4, CZ + HK); }
        K.uks(CX - 3.7, CZ, -H2, { to: 'torn', label: 'Mine alla', w: 1.4, y: Y }); P.kast(TU, CX - 3.7, Y, CZ - .6, CX - 3.45, Y + 2.4, CZ + .6); P.lopp();
        const juri = K.inimene({ x: CX + 4.5, z: CZ + 3.4, y: Y, a: .9, nimi: 'kellamees Juri', pose: 'seisab', jutt: ['seal on jõgi, teisel pool teine riik', 'kindlus paistab, kaks tükki', 'vabriku tornid on lõunas', 'ära midagi alla viska', 'tuul viib mõtted ära'], look: { top: 0x2f4666, hair: 0xa0a0a0, age: 60 } });
        const vaata = (id, x, z, label, txt, pt, pl) => K.tegu({ id, x, z, y: Y, r: 1.6, label, fn: () => { heli(K, 'tuul'); G().say(G().P, K.pick(txt), 2.6); if (!o[id]) { o[id] = 1; G().add(pt, pl); } } });
        vaata('ida', CX + 4.6, CZ, 'Vaata jõe poole', ['kaks kindlust vahivad teineteist', 'jõgi on kitsam kui arvasin', 'seal on juba Venemaa, lehvitan viisakalt'], 80, 'nägid üle Narva jõe');
        vaata('louna', CX, CZ + 4.6, 'Vaata vabrikut', ['Kreenholm, punased korstnad puudu', 'nii palju aknaid, kes neid peseb', 'vanaema töötas seal, ütleb igaüks'], 60, 'leidsid vabriku');
        vaata('pohi', CX, CZ - 4.6, 'Vaata linna', ['maju nagu klotse', 'mu auto on see täpp', 'ma näen Torja korterit, ei näe'], 40, 'vaatasid linna');
        K.tegu({ id: 'huik', x: CX - 3.9, z: CZ + 4.4, y: Y, r: 1.6, label: 'Hüüa alla', fn: () => { G().say(G().P, K.pick(['TERE NARVA', 'MA OLEN KÕRGEL', 'KUS MU AUTO ON']), 2); hiljem(K, 2.2, () => G().say(juri, 'linn ei vasta', 2)); } });
      } }
    }, tapp: []
  });
}
