// AHHAA science centre in Tartu: grey zinc base, the big ribbed dome, the half dome, the glass box, the planetarium globe on its neck and a rocket model outside; inside the high-wire bicycle, plasma ball, hatching chicks and the planetarium. Frame: the middle of the house, +z the entrance side.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, TAU = PI * 2;
  const JOON = [[29.3, -22.4], [41.4, 21.9], [12.2, 29.8], [-18.7, 29.7], [-18.4, 16.9], [-24.6, 14.2], [-23.8, 7.6], [-26.9, 5.1], [-32.6, 18.6], [-52, 9.9], [-36.5, -25.5], [-45.1, -25.7], [-44.7, -34.8], [1.2, -33.6], [11.4, -30], [26, -31.2], [26.1, -33.9], [41.3, -33.8], [41.3, -22.3]];
  const Pliiats = (K, g = null) => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    const P = {
      kolm, nel,
      kast(m, x0, y0, z0, x1, y1, z1) { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      toru(m, x, y, z, r0, r1, h, n = 8, a0 = 0, sis = 0) { for (let i = 0; i < n; i++) { const a = a0 + i / n * TAU, b = a0 + (i + 1) / n * TAU, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r], l = [q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)]; if (sis) l.reverse(); nel(m, ...l); if (r1 > .001 && !sis) kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } },
      kuppel(m, x, y, z, r, h, n, k, a0 = 0, da = TAU, sis = 0) { for (let j = 0; j < k; j++) for (let i = 0; i < n; i++) { const p = (i, j) => { const a = a0 + i / n * da, b = j / k * H2; return [x + Math.sin(a) * Math.cos(b) * r, y + Math.sin(b) * h, z + Math.cos(a) * Math.cos(b) * r]; }, l = [p(i, j), p(i + 1, j), p(i + 1, j + 1), p(i, j + 1)]; if (sis) l.reverse(); nel(m, ...l); } },
      pall(m, x, y, z, r, n = 12, k = 8) { for (let j = 0; j < k; j++) for (let i = 0; i < n; i++) { const p = (i, j) => { const a = i / n * TAU, b = j / k * PI - H2; return [x + Math.sin(a) * Math.cos(b) * r, y + Math.sin(b) * r, z + Math.cos(a) * Math.cos(b) * r]; }; nel(m, p(i, j), p(i + 1, j), p(i + 1, j + 1), p(i, j + 1)); } },
      lopp() { for (const [m, q] of B) { const ge = new T.BufferGeometry(); ge.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); ge.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); ge.computeVertexNormals(); if (g) g.add(new T.Mesh(ge, m)); else K.mesh(ge, m); } B.clear(); }
    };
    return P;
  };
  let MT, MK;
  const pildid = K => {
    if (MT) return;
    MT = K.tex(512, 512, g => {
      const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, t = (x, y, w, q, z, c) => { g.fillStyle = c; g.font = `bold ${z}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, x, y, w); };
      F('#fff', 0, 0, 512, 512);
      F('#1c2630', 0, 0, 512, 96); t(256, 50, 490, 'AHHAA', 78, '#f4f6f8'); F('#e8582a', 40, 86, 432, 5);
      F('#4f7182', 0, 100, 256, 156); for (let i = 0; i < 5; i++) { F('rgba(220,240,250,.25)', i * 51 + 8, 104, 14, 148); F('#dfe4e6', i * 51, 100, 4, 156); } F('#dfe4e6', 0, 100, 256, 5); F('#dfe4e6', 0, 176, 256, 4);
      F('#22303a', 256, 100, 128, 156); F('#8fc0d8', 264, 110, 52, 146); F('#8fc0d8', 324, 110, 52, 146); F('#dfe4e6', 304, 180, 6, 30); F('#dfe4e6', 330, 180, 6, 30);
      F('#f4f1e6', 384, 100, 128, 156); t(448, 124, 120, 'PILET 8 €', 26, '#1c2630'); t(448, 160, 120, 'ära katsu', 20, '#c23a20'); t(448, 184, 120, 'tegelikult katsu', 16, '#1c2630'); t(448, 226, 120, 'uudishimu tasuta', 16, '#1c2630');
      F('#101838', 0, 260, 256, 120); let s = 5; const r = () => (s = s * 16807 % 2147483647) / 2147483647; for (let i = 0; i < 160; i++) F(['#fff', '#ffe9b0', '#b0ccff'][i % 3], r() * 254, 262 + r() * 116, 1 + (i % 7 == 0), 1 + (i % 7 == 0));
      F('#2a2a30', 256, 260, 256, 60); t(384, 290, 244, 'KOORUMINE', 34, '#ffd94a'); F('#f4f1e6', 256, 320, 256, 60); t(384, 350, 244, 'PLANETAARIUM →', 26, '#101838');
      F('#c8ccd0', 0, 384, 128, 128); for (let i = 0; i < 4; i++) { F('#8a9298', i * 32, 384, 3, 128); F('#e2e6e8', i * 32 + 3, 384, 2, 128); } F('#a0a8ae', 0, 447, 128, 2);
      F('#d8c8a8', 128, 384, 128, 128); for (let i = 0; i < 8; i++) F('#b8a47c', 128 + i * 16, 384, 2, 128);
    });
    MT.emissive = new T.Color(0xffffff); MT.emissiveMap = MT.map; MT.emissiveIntensity = .12;
    MK = K.tex(128, 128, g => { g.fillStyle = '#b4bbc0'; g.fillRect(0, 0, 128, 128); for (let i = 0; i < 4; i++) { g.fillStyle = '#7d868d'; g.fillRect(i * 32, 0, 3, 128); g.fillStyle = '#d5dadd'; g.fillRect(i * 32 + 3, 0, 3, 128); g.fillStyle = i % 2 ? '#a9b0b6' : '#bcc3c8'; g.fillRect(i * 32 + 6, 0, 26, 128); } g.fillStyle = '#99a1a7'; g.fillRect(0, 62, 128, 2); });
    MK.map.wrapS = MK.map.wrapT = T.RepeatWrapping;
  };
  const uv = (x, y, w, h) => [[x / 512, 1 - (y + h) / 512], [(x + w) / 512, 1 - (y + h) / 512], [(x + w) / 512, 1 - y / 512], [x / 512, 1 - y / 512]];
  const U = { silt: uv(0, 0, 512, 96), klaas: uv(2, 102, 252, 152), uks: uv(258, 102, 124, 152), pilet: uv(386, 102, 124, 152), tahed: uv(1, 261, 254, 118), koor: uv(257, 261, 254, 58), plan: uv(257, 321, 254, 58), plekk: uv(1, 385, 126, 126) };
  const sein = (P, m, x0, z0, x1, z1, y0, y1, u) => P.nel(m, [x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0], u);
  const rk = (P, x0, z0, x1, z1, y0, y1) => { const w = Math.hypot(x1 - x0, z1 - z0) / 4; sein(P, MK, x0, z0, x1, z1, y0, y1, [[0, y0 / 4], [w, y0 / 4], [w, y1 / 4], [0, y1 / 4]]); };
  const katused = (P, lahe) => {
    const Z = lahe ? MK : 0xaab2b8, n = lahe ? 24 : 10, k = lahe ? 6 : 2, ax = -27, az = -12, R = 13;
    P.toru(Z, ax, 8, az, R, R, 1, n); P.kuppel(Z, ax, 9, az, R, 9.9, n, k);
    if (lahe) for (let i = 0; i < 12; i++) for (let j = 0; j < 8; j++) { const a = i / 12 * TAU, p = j => { const b = j / 8 * H2; return [ax + Math.sin(a) * Math.cos(b) * (R + .08), 9 + Math.sin(b) * 10, az + Math.cos(a) * Math.cos(b) * (R + .08)]; }, A = p(j), B = p(j + 1), dx = Math.cos(a) * .14, dz = -Math.sin(a) * .14; P.nel(0x6e777e, [A[0] - dx, A[1], A[2] - dz], [A[0] + dx, A[1], A[2] + dz], [B[0] + dx, B[1], B[2] + dz], [B[0] - dx, B[1], B[2] - dz]); }
    P.toru(0x5a646c, ax, 18.7, az, 1.4, 1, .7, lahe ? 10 : 6);
    P.kuppel(Z, 3, 9, -8, 11.5, 8.5, n / 2 | 0, k, H2, PI);
    for (let i = 0; i < 8; i++) { const p = i => [3 + Math.cos(i / 8 * PI) * 11.5, 9 + Math.sin(i / 8 * PI) * 8.5, -8]; P.kolm(lahe ? MT : 0x4f7182, [3, 9, -8], p(i), p(i + 1), lahe ? [U.klaas[0], U.klaas[1], U.klaas[2]] : undefined); }
    const G = lahe ? MT : 0x55798a;
    for (const [a, b, c, d] of [[20, -1, 36, -1], [36, -1, 36, -17], [36, -17, 20, -17], [20, -17, 20, -1]]) sein(P, G, a, b, c, d, 9, 16, lahe ? U.klaas : undefined);
    P.kast(0xdfe4e6, 19.6, 16, -17.4, 36.4, 16.5, -.6);
    P.toru(0x8a949b, 18, 8, 14, 1.8, 1.4, 3.4, lahe ? 12 : 6); P.pall(Z, 18, 15.2, 14, 5.2, lahe ? 20 : 10, lahe ? 12 : 5);
    if (lahe) { P.toru(0xe8582a, 18, 15, 14, 5.28, 5.28, .4, 20); }
  };
  const kere = P => {
    let A = 0; for (let i = 0; i < JOON.length; i++) { const [x0, z0] = JOON[i], [x1, z1] = JOON[(i + 1) % JOON.length]; A += x0 * z1 - x1 * z0; }
    for (let i = 0; i < JOON.length; i++) { let a = JOON[i], b = JOON[(i + 1) % JOON.length]; if (A > 0) [a, b] = [b, a]; rk(P, a[0], a[1], b[0], b[1], -3, 8); sein(P, 0xe4e8ea, a[0], a[1], b[0], b[1], 8, 9); }
    for (const t of T.ShapeUtils.triangulateShape(JOON.map(p => new T.Vector2(p[0], p[1])), [])) { let [a, b, c] = t.map(i => [JOON[i][0], 8.9, JOON[i][1]]); if ((b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]) < 0) [b, c] = [c, b]; P.kolm(0x6a7178, a, b, c); }
  };
  const tokked = K => { for (let i = 0; i < JOON.length; i++) { const [x0, z0] = JOON[i], [x1, z1] = JOON[(i + 1) % JOON.length], L = Math.hypot(x1 - x0, z1 - z0); K.kastR((x0 + x1) / 2, (z0 + z1) / 2, Math.atan2(-(z1 - z0), x1 - x0), L / 2, .15, -3, 9, null); } };
  const mine = (K, t, s = 2.4) => K.G.say(K.G.P, t, s), punkt = (K, n, t) => K.G.add(n, t), hiljem = (K, s, f) => K.G.hiljem(s, f), heli = (K, n) => K.G.fx?.(n);
  const rada = K => {
    let q = null; const lopp = () => { const G = K.G, r = q; q = null; if (!r) return; if (G.P.sc === r.sc) { G.P.sc = null; G.P.p.set(...r.valja); G.P.v.set(0, 0, 0); G.P.wasG = true; } r.done?.(); };
    const samm = (r, t) => { const [x, y, z, a] = r.tee(t), c = K.G.koht(K, x, z, a, y); Object.assign(r.sc, { x: c.x, y: c.y, z: c.z, face: c.face }); };
    K.tick(dt => { if (!q) return; if (K.G.P.sc !== q.sc) { q = null; return; } q.t += dt; if (q.t >= q.kestus) return lopp(); samm(q, q.t); });
    K.tegu({ id: 'maha', x: 0, z: 0, sc: 1, on: () => !!q, label: 'Tule maha', fn: lopp });
    return (kestus, tee, pose, done, cam) => { const G = K.G, P = G.P; if (P.sc) return false; const sc = { pose, eye: 1, cam }; q = { t: 0, kestus, tee, done, sc, valja: [P.p.x, P.p.y, P.p.z] }; samm(q, 0); sc.out = [...q.valja, P.face]; P.sc = sc; return true; };
  };
  const tuba = (K, P, x0, z0, x1, z1, h, sm, pm, lm = 0x2a3038) => {
    K.pind(x0, z0, x1, z1, 0); sein(P, sm, x0, z0, x1, z0, 0, h); sein(P, sm, x1, z1, x0, z1, 0, h); sein(P, sm, x0, z1, x0, z0, 0, h); sein(P, sm, x1, z0, x1, z1, 0, h);
    P.nel(pm, [x0, 0, z1], [x1, 0, z1], [x1, 0, z0], [x0, 0, z0]); P.nel(lm, [x0, h, z0], [x1, h, z0], [x1, h, z1], [x0, h, z1]);
    K.takista(x0 - .4, -1, z0 - .4, x1 + .4, h, z0); K.takista(x0 - .4, -1, z1, x1 + .4, h, z1 + .4); K.takista(x0 - .4, -1, z0, x0, h, z1); K.takista(x1, -1, z0, x1 + .4, h, z1);
  };

  Koht({
    id: 'tartu_ahhaa', nimi: 'AHHAA teaduskeskus', x: 117948, z: 114066, a: 2.339, r: 62, kaugus: 450, etak: [6244524], takso: [117920, 113984, .77],
    valis(K) {
      pildid(K); const P = Pliiats(K); kere(P); katused(P, 1); tokked(K);
      const maa = (x, z) => World.ground(...K.linna(x, z)) - K.g.position.y, u = maa(-3, 31), v = maa(-3, 33);
      sein(P, MT, -17, 29.84, -5, 29.84, u, u + 5.6, U.klaas); sein(P, MT, -1, 29.84, 11, 29.84, u, u + 5.6, U.klaas);
      sein(P, MT, -5, 29.86, -1, 29.86, u, u + 3.4, U.uks); P.kast(0xdfe4e6, -5.6, u + 3.6, 29.7, -.4, u + 3.85, 32.4); for (const x of [-5.4, -.6]) { P.toru(0x8a949b, x, u - .5, 32.1, .09, .09, 4.2, 6); K.ring(x, 32.1, .12, u - 1, u + 4); }
      sein(P, MT, -11, 29.88, 5, 29.88, u + 5.6, u + 8.6, U.silt); sein(P, MT, -16.4, 29.9, -14, 29.9, u + .6, u + 3.6, U.pilet);
      const rx = 17, rz = 34, ry = maa(rx, rz);
      P.toru(0x6a7178, rx, ry - .5, rz, 2, 2, .8, 10); P.toru(0xf4f4f2, rx, ry + .3, rz, .8, .8, 9, 10); P.toru(0xf4f4f2, rx, ry + 9.3, rz, .8, 1, 1, 10); P.toru(0xf4f4f2, rx, ry + 10.3, rz, 1, 0, 2.8, 10);
      for (const y of [2.5, 6.8]) P.toru(0x2a4a9a, rx, ry + y, rz, .82, .82, .6, 10); for (const s of [-1, 1]) { P.toru(0xdfe0e2, rx + s * 1.1, ry + .3, rz, .38, .38, 5, 8); P.toru(0xe8582a, rx + s * 1.1, ry + 5.3, rz, .38, 0, 1.1, 8); }
      K.ring(rx, rz, 2, ry - 1, ry + 9); P.lopp();
      K.uks(-3, 30, 0, { to: 'saal', label: 'Astu AHHAA-sse', y: v, w: 3 });
      K.tegu({ id: 'rakett', x: rx, z: rz + 3, y: ry, r: 1.8, label: 'Loenda raketti alla', fn: () => { mine(K, 'kolm, kaks, üks...', 1.8); hiljem(K, 2, () => { heli(K, 'hit'); K.G.puff?.(K.g.localToWorld(new T.Vector3(rx, ry + .8, rz + 1)), 24, 0xdddddd, { sp: 3, up: 1 }); mine(K, K.pick(['ei läinud. küte sai otsa', 'see on mudel, loll', 'peaaegu lendas'])); punkt(K, 30, 'lasid raketi õhku, mõttes'); }); } });
      K.inimene({ x: -8.5, z: 33, y: maa(-8.5, 33), a: .5, nimi: 'ootaja', pose: 'seisab', jutt: ['lapsed läksid sisse, mina puhkan', 'see kera seal on planetaarium', 'kuppel on nagu pooleks lõigatud muna'], look: { top: 0x3f5a6a, age: 44 } });
    },
    kauge(K) { World.ground(117948, 114066); pildid(K); const P = Pliiats(K); katused(P, 0); for (const [a, b, c, d] of [[-45, 28, 41, 28], [41, 28, 41, -33], [41, -33, -45, -33], [-45, -33, -45, 28]]) sein(P, 0xaab2b8, a, b, c, d, -3, 9); P.nel(0x6a7178, [-45, 9, 28], [41, 9, 28], [41, 9, -33], [-45, 9, -33]); P.lopp(); },
    sees: {
      saal: { h: 10, valgus: { taevas: 0xffffff, maa: 0x8a8478 }, tee(K) {
        pildid(K); const P = Pliiats(K), o = K.o, s = rada(K);
        tuba(K, P, -16, 2, 12, 29.4, 10, 0xd9dde0, 0x9a8f80, 0x39424c);
        for (let z = 6; z < 29; z += 5.5) P.kast(0xb88a50, -16, 9.6, z, 12, 9.9, z + .3);
        sein(P, MT, -5, 29.37, -1, 29.37, 0, 3.4, U.uks); K.uks(-3, 29.4, PI, { to: null, label: 'Mine välja', w: 3 });
        sein(P, MT, -5.5, 29.35, -.5, 29.35, 4, 5, U.silt);
        sein(P, MT, -15.97, 20, -15.97, 16, 0, 3.6, U.uks); sein(P, MT, -15.95, 21, -15.95, 15, 4, 5.4, U.koor); K.uks(-16, 18, H2, { to: 'loodus', label: 'Mine loodussaali', w: 2.4 });
        sein(P, MT, 11.97, 12, 11.97, 16, 0, 3.6, U.uks); sein(P, MT, 11.95, 11, 11.95, 17, 4, 5.4, U.plan); K.uks(12, 14, -H2, { to: 'planet', label: 'Mine planetaariumi', w: 2.4 });
        P.kast(0x2c5a70, 3, 0, 24, 8, 1.1, 25); P.kast(0xe8e4da, 2.8, 1.1, 23.8, 8.2, 1.2, 25.2); K.takista(3, 0, 24, 8, 1.3, 25); sein(P, MT, 7, 23.97, 4, 23.97, 1.4, 3.2, U.pilet);
        K.inimene({ x: 5.5, z: 26, a: PI, nimi: 'piletimüüja', pose: 'seisab', jutt: ['pilet kaheksa eurot, imestus hinna sees', 'ratas on üleval, rahakott jääb alla', 'tibud kooruvad kui tuju on', 'ära küsi miks, küsi kuidas'], look: { top: 0xe8582a, woman: 1, age: 27 } });
        K.tegu({ id: 'pilet', x: 5.5, z: 22.9, label: () => o.pilet ? 'Näita piletit' : 'Osta pilet, 8 €', fn: () => { if (o.pilet) { punkt(K, 5, 'näitasid piletit uhkelt'); return mine(K, 'mul on täiesti päris pilet'); } if (!K.G.maksa(8)) return mine(K, 'raha pole, vaatan niisama'); o.pilet = 1; heli(K, 'cash'); punkt(K, 60, 'ostsid pileti teaduse juurde'); } });
        const Y = 5.2, X0 = -13, X1 = 8, Z = 8;
        for (const [x, d] of [[X0, -1], [X1, 1]]) { P.toru(0x5a646c, x + d, 0, Z, .25, .2, Y + 1.4, 10); P.kast(0xe8582a, x + Math.min(0, d), Y - .3, Z - .7, x + Math.max(0, d), Y - .15, Z + .7); K.ring(x + d, Z, .35, 0, 8); }
        P.kast(0x22252a, X0 - 1, Y - .04, Z - .02, X1 + 1, Y, Z + .02); P.kast(0x3a7a9a, -11, 0, Z - 1.4, 6, .03, Z + 1.4);
        const ratas = new T.Group(), R = Pliiats(K, ratas);
        for (const x of [-.55, .55]) for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, b = (i + 1) / 12 * TAU, p = (a, r) => [x + Math.cos(a) * r, .34 + Math.sin(a) * r, 0]; R.nel(0x22252a, p(a, .34), p(b, .34), p(b, .26), p(a, .26)); R.nel(0x22252a, p(b, .34), p(a, .34), p(a, .26), p(b, .26)); }
        R.kast(0xd03028, -.55, .58, -.03, .55, .66, .03); R.kast(0xd03028, -.2, .34, -.03, -.12, .9, .03); R.kast(0x22252a, -.34, .9, -.1, -.02, .97, .1); R.kast(0xd03028, .4, .34, -.03, .48, 1.15, .03); R.kast(0x22252a, .4, 1.12, -.32, .48, 1.18, .32);
        for (const z of [-.05, .05]) R.kast(0x8a9298, -.03, -2.6, z - .03, .03, .34, z + .03); R.kast(0x3a3f46, -.5, -3.2, -.25, .5, -2.6, .25); R.lopp();
        K.g.add(ratas); K.lahti(ratas); let rx = X0 + .8; const pane = () => ratas.position.set(rx, Y - .02, Z); pane(); let sõit = 0;
        K.tick((dt, t) => { ratas.rotation.x = sõit ? Math.sin(t * 2.2) * .05 : 0; if (!sõit) { rx += (X0 + .8 - rx) * Math.min(1, dt); pane(); } else if (!K.G.P.sc) sõit = 0; });
        const sõida = (m, t) => { K.G.sit?.(m, t); for (const [l, f] of [[m.legL, 0], [m.legR, PI]]) { l.rotation.x = -1.2 + Math.sin(t * 6 + f) * .35; l.userData.k.rotation.x = 1.2 + Math.cos(t * 6 + f) * .4; } m.armL.rotation.set(-1, 0, .1); m.armR.rotation.set(-1, 0, -.1); };
        K.tegu({ id: 'koiel', x: X0 + 1.6, z: Z + 1.8, r: 2, on: () => !K.G.P.sc, label: 'Sõida köiel rattaga', fn: () => { mine(K, K.pick(['ma ei vaata alla', 'kas see vastukaal on tõsine', 'ema, vaata']), 2.6); sõit = 1; if (!s(16, t => { const k = t < 2 ? 0 : t > 14 ? 1 : (t - 2) / 12, q = .5 - .5 * Math.cos(k * TAU); rx = X0 + .8 + q * (X1 - X0 - 1.6); pane(); const tõus = Math.min(1, t / 2, (16 - t) / 2); return [rx - .18, Y + .94 * tõus - .02 - (1 - tõus) * (Y - .5), Z + (1 - tõus) * 1.2, t < 8 ? H2 : -H2]; }, sõida, () => { sõit = 0; punkt(K, 150, 'sõitsid viie meetri kõrgusel rattaga'); mine(K, 'jalad on nagu kissell'); })) sõit = 0; else hiljem(K, 6, () => { if (sõit) K.G.toast('ÄRA ALLA VAATA'); }); } });
        P.toru(0x3a3f46, -10, 0, 18, .5, .35, 1, 10); K.ring(-10, 18, .75, 0, 2.4); const kera = K.lahti(K.mesh(new T.SphereGeometry(.55, 16, 12), new T.MeshBasicMaterial({ color: 0x8a5cf0, transparent: true, opacity: .45 }), -10, 1.55, 18)), sade = new T.Group(), sm = new T.MeshBasicMaterial({ color: 0xe8d8ff });
        for (let i = 0; i < 7; i++) { const m = new T.Mesh(new T.BoxGeometry(.015, .5, .015), sm); m.geometry.translate(0, .25, 0); m.rotation.set(i * 1.9 % 3 - 1.5, 0, i * 2.7 % 4 - 2); sade.add(m); } sade.position.set(-10, 1.55, 18); K.g.add(sade); K.lahti(sade); K.tick((dt, t) => { sade.rotation.y = t * .7; kera.scale.setScalar(1 + Math.sin(t * 2) * .01); });
        K.tegu({ id: 'plasma', x: -10, z: 19.2, label: 'Katsu plasmakera', fn: () => { heli(K, 'clank'); mine(K, K.pick(['juuksed püsti, isegi kiilal', 'näpp käib surr-surr', 'ma olen nüüd laetud inimene']), 2.6); punkt(K, 30, 'said elektrit, teaduse nimel'); } });
        P.toru(0x3a7a9a, -3, 0, 17, 1.2, 1.2, .25, 16); const mull = K.lahti(K.mesh(new T.CylinderGeometry(.85, .85, 2.2, 16, 1, true), new T.MeshBasicMaterial({ color: 0xbfe8ff, transparent: true, opacity: .3, side: T.DoubleSide }), -3, 1.35, 17)); mull.visible = false; let mt = 0; K.tick(dt => { if (mt > 0) { mt -= dt; mull.scale.y = Math.min(1, (6 - mt) / 2); mull.position.y = .25 + 1.1 * mull.scale.y; if (mt <= 0) { mull.visible = false; heli(K, 'hit'); } } });
        K.tegu({ id: 'mull', x: -3, z: 17, r: 1.1, label: 'Tõmba mull ümber', fn: () => { if (mt > 0) return; mt = 6; mull.visible = true; mine(K, 'ma olen seebimulli sees'); punkt(K, 40, 'elasid kuus sekundit mullis'); hiljem(K, 6.2, () => mine(K, 'plõks. suu on seepi täis')); } });
        sein(P, 0x9fc4d4, -15.9, 27, -15.9, 24, .3, 2.8); P.kast(0x3a3f46, -15.95, .2, 23.8, -15.85, .3, 27.2);
        K.tegu({ id: 'peegel', x: -14.6, z: 25.5, label: 'Vaata kõverpeeglit', fn: () => { mine(K, K.pick(['pea on nagu arbuus', 'lõpuks ometi pikk mees', 'see olen mina pärast kolmandat õlut', 'Torja oleks siin normaalne'])); punkt(K, 20, 'nägid ennast teistmoodi'); } });
        P.kast(0x7a5030, 4, 0, 16.6, 8, .6, 18); for (let i = 0; i < 40; i++) P.toru(0xc4ccd2, 4.3 + (i % 10) * .38, .6, 16.8 + (i / 10 | 0) * .34, .025, 0, .14, 4); K.takista(4, 0, 16.6, 8, .75, 18);
        K.tegu({ id: 'naelad', x: 6, z: 19, label: 'Heida naelavoodile', fn: () => { if (!s(5, () => [6.9, .72, 17.3, H2], m => { if (!m.body) return; m.body.rotation.x = -H2; m.body.position.set(0, .16, .85); }, () => { punkt(K, 60, 'lamasid naeltel, ellu jäid'); mine(K, 'selg on nagu sõel'); })) return; mine(K, 'ai. ai. tegelikult okei', 2.6); } });
        K.inimene({ x: -7, z: 12, a: .3, nimi: 'giid Mari', pose: 'seisab', jutt: ['ratas ei kuku, raskus on all', 'füüsika töötab ka pühapäeval', 'vastukaal kaalub rohkem kui sina. vist', 'küsimusi on lubatud küsida, nutta ka'], look: { top: 0x2a7a8a, woman: 1, age: 24 } });
        K.inimene({ x: 9, z: 4, a: -.6, nimi: 'väga uudishimulik isa', pose: 'seisab', jutt: ['tulin lapsega. laps läks koju', 'olen kolmandat korda rattaga käinud', 'ära ütle naisele, et mull mulle meeldis'], look: { top: 0x6a3b3b, belly: 1.2, age: 46 } });
        P.lopp(); K.valgus(-8, 7, 10, 0xfff2da, 14, 24); K.valgus(3, 7, 22, 0xfff2da, 14, 24); K.valgus(-10, 3, 20, 0xc8a8ff, 5, 8);
      } },
      loodus: { h: 5, valgus: { taevas: 0xfff4e0, maa: 0x6a7a5a }, tee(K) {
        pildid(K); const P = Pliiats(K), o = K.o;
        tuba(K, P, -30, 9, -16, 27, 5, 0xbfd8b0, 0x8a7a5a, 0xe8ecd8);
        sein(P, MT, -16.03, 16, -16.03, 20, 0, 3.4, U.uks); K.uks(-16, 18, -H2, { to: 'saal', label: 'Mine tagasi saali', w: 2.4 });
        sein(P, MT, -27, 9.03, -21, 9.03, 3, 4.4, U.koor);
        P.kast(0x7a5a3a, -26, 0, 11, -22, .9, 13); P.kast(0xd8b060, -25.8, .9, 11.2, -22.2, .96, 12.8); K.takista(-26, 0, 11, -22, 1.6, 13); for (const x of [-25.95, -22.05]) for (const z of [11.05, 12.95]) P.kast(0x8a9298, x - .04, .9, z - .04, x + .04, 1.9, z + .04); P.kast(0x8a9298, -26, 1.9, 11, -22, 1.96, 11.1); P.kast(0xff8a40, -24.6, 1.82, 11.8, -23.4, 1.9, 12.2);
        const yks = (geo, c, x, y, z, g) => { const m = new T.Mesh(geo, K.mat(c)); m.position.set(x, y, z); g.add(m); return m; }, munad = [], tibud = [];
        for (let i = 0; i < 6; i++) { const x = -25.3 + i * .55, z = 11.7 + (i % 2) * .6, e = new T.Group(), c = new T.Group(); yks(new T.SphereGeometry(.14, 8, 6), 0xf2e6cc, 0, .14, 0, e).scale.y = 1.3; yks(new T.SphereGeometry(.12, 8, 6), 0xffd83a, 0, .13, 0, c); yks(new T.SphereGeometry(.08, 8, 6), 0xffe05a, 0, .27, .06, c); yks(new T.ConeGeometry(.025, .07, 4), 0xf08020, 0, .26, .16, c).rotation.x = H2; for (const s of [-.035, .035]) yks(new T.SphereGeometry(.014, 5, 4), 0x111111, s, .3, .13, c); for (const g of [e, c]) { g.position.set(x, .96, z); K.g.add(g); K.lahti(g); } c.visible = false; c.rotation.y = i * 1.3 - 3; munad.push(e); tibud.push(c); }
        let koor = o.koor ? 6 : 0, aeg = -1; const näita = () => { for (let i = 0; i < 6; i++) { munad[i].visible = i >= koor; tibud[i].visible = i < koor; } }; näita();
        K.tick((dt, t) => { if (aeg >= 0) { aeg += dt; const n = Math.min(6, aeg / 1.3 | 0); if (n > koor) { koor = n; näita(); heli(K, 'clank'); } if (koor < 6) munad[koor].rotation.z = Math.sin(t * 16) * .25; else { aeg = -1; o.koor = 1; punkt(K, 90, 'kuus tibu koorus sinu silme all'); mine(K, 'ma olen nüüd vist ema'); } } for (let i = 0; i < koor; i++) tibud[i].position.y = .96 + Math.max(0, Math.sin(t * 3 + i * 2)) * .06; });
        K.tegu({ id: 'koorumine', x: -24, z: 14.2, label: () => koor >= 6 ? 'Silita tibu' : 'Vaata koorumist', fn: () => { if (koor >= 6) { heli(K, 'clank'); punkt(K, 15, 'silitasid tibu ühe näpuga'); return mine(K, K.pick(['piiks ise ka', 'pehme nagu sai', 'see nokkis mind'])); } if (aeg >= 0) return; aeg = 0; mine(K, 'midagi koputab seestpoolt', 2.4); } });
        K.inimene({ x: -20.5, z: 12, a: -.3, nimi: 'kanatädi', pose: 'seisab', jutt: ['enne oli muna, vähemalt täna', 'kakskümmend üks päeva ja kõik', 'ära koputa vastu, nad vastavad', 'soe peab olema, nagu saunas'], look: { top: 0x8a6a2a, woman: 1, age: 58 } });
        P.kast(0x3a3f46, -29.9, 0, 15, -28.4, .9, 22); P.kast(0x3a3f46, -29.9, 2.6, 15, -28.4, 2.75, 22); sein(P, 0x2a6a8a, -29.85, 22, -29.85, 15, .9, 2.6); K.takista(-30, 0, 15, -28.4, 2.8, 22);
        K.mesh(new T.BoxGeometry(1.4, 1.7, 7), new T.MeshBasicMaterial({ color: 0x60b8e0, transparent: true, opacity: .25 }), -29.15, 1.75, 18.5);
        const kalad = []; for (let i = 0; i < 6; i++) { const g = new T.Group(), c = [0xf08020, 0xe8d040, 0xd05040][i % 3]; yks(new T.SphereGeometry(.14, 8, 6), c, 0, 0, 0, g).scale.set(.5, 1, 1.8); yks(new T.ConeGeometry(.12, .2, 4), c, 0, 0, -.33, g).rotation.x = H2; K.g.add(g); K.lahti(g); kalad.push(g); }
        K.tick((dt, t) => kalad.forEach((g, i) => { const a = t * (.3 + i * .05) + i * 1.7; g.position.set(-29.2 + (i % 3 - 1) * .25, 1.2 + i * .22 + Math.sin(a * 3) * .05, 18.5 + Math.sin(a) * 3); g.rotation.y = Math.cos(a) > 0 ? 0 : PI; }));
        K.tegu({ id: 'kalad', x: -27.4, z: 18.5, label: 'Koputa akvaariumile', fn: () => { heli(K, 'clank'); mine(K, K.pick(['kala vaatas mind nagu lolli', 'see oranž on vist ülemus', 'ei tohtinud, teen veel'])); punkt(K, 10, 'häirisid kalu'); } });
        P.kast(0x6a4a30, -21, .9, 23.5, -18.8, 1.9, 24.6); for (const x of [-20.9, -19]) for (const z of [23.6, 24.4]) P.kast(0x4a3422, x, 0, z, x + .16, .9, z + .16); P.kast(0x6a4a30, -19.1, 1.6, 23.8, -18.5, 2.7, 24.3); P.kast(0x54402c, -18.8, 2.4, 23.85, -18, 2.8, 24.25); for (const z of [23.3, 24.4]) { P.kast(0xd8c8a0, -18.9, 2.85, z, -18.7, 3.3, z + .4); P.kast(0xd8c8a0, -19.3, 3.3, z, -18.6, 3.45, z + .4); } K.takista(-21, 0, 23.3, -18, 2.4, 24.8);
        K.tegu({ id: 'poder', x: -19.8, z: 22.4, label: 'Räägi põdraga', fn: () => { mine(K, 'tere, härra põder', 2); hiljem(K, 2, () => { K.G.toast('MÖÖÖÖ'); punkt(K, 25, 'põder vastas, giid ka'); }); } });
        P.toru(0x5a3a22, -27.5, 0, 24.8, 1.3, .1, 1.4, 12); K.ring(-27.5, 24.8, 1.3, 0, 1.6);
        K.tegu({ id: 'kuklased', x: -25.8, z: 23.8, label: 'Pista näpp pesasse', fn: () => { heli(K, 'hit'); mine(K, 'AI kurat, nad hammustavad', 2.4); punkt(K, 25, 'sipelgad võitsid'); } });
        K.asi('pink', -21, 17.5, H2); K.iste(-21, 17.5, H2, { h: .45 });
        P.lopp(); K.valgus(-24, 2.4, 13, 0xffc070, 8, 9); K.valgus(-23, 4.2, 20, 0xfff2da, 12, 18); K.valgus(-28, 2.4, 18.5, 0x80c8ff, 5, 7);
      } },
      planet: { h: 9, valgus: { taevas: 0xb0c0ff, maa: 0x4a4e70 }, tee(K) {
        pildid(K); const P = Pliiats(K), o = K.o, cx = 21, cz = 14, R = 9, N = 16, a0 = -H2 - PI / N;
        K.pind(cx - R, cz - R, cx + R, cz + R, 0);
        P.toru(0x252a44, cx, 0, cz, R, R, 2.8, N, a0, 1); for (let i = 0; i < N; i++) { const a = a0 + i / N * TAU, b = a0 + (i + 1) / N * TAU, p = a => [cx + Math.sin(a) * R, cz + Math.cos(a) * R], [x0, z0] = p(a), [x1, z1] = p(b); P.kolm(0x32364e, [cx, 0, cz], [x0, 0, z0], [x1, 0, z1]); K.kastR((x0 + x1) / 2, (z0 + z1) / 2, Math.atan2(-(z1 - z0), x1 - x0), Math.hypot(x1 - x0, z1 - z0) / 2 + .1, .2, -1, 6, null); }
        const taevas = new T.Group(), tm = new T.MeshBasicMaterial({ map: MT.map }), ge = new T.SphereGeometry(R, 32, 8, 0, TAU, 0, H2), u = ge.attributes.uv; for (let i = 0; i < u.count; i++) { const [[x0, y0], , [x1, y1]] = U.tahed, q = u.getX(i) * 4 % 2, p = q > 1 ? 2 - q : q; u.setXY(i, x0 + p * (x1 - x0), y0 + u.getY(i) * (y1 - y0)); } ge.scale(-1, .65, 1); taevas.add(new T.Mesh(ge, tm)); taevas.position.set(cx, 2.8, cz); K.g.add(taevas); K.lahti(taevas);
        const x = 12.02; P.nel(MT, [x, 0, 12.6], [x, 0, 15.4], [x, 2.7, 15.4], [x, 2.7, 12.6], U.uks); K.uks(12, 14, H2, { to: 'saal', label: 'Mine tagasi saali', w: 2.4 });
        P.toru(0x3a3f46, cx, 0, cz, .8, .6, .9, 12); P.toru(0x5a646c, cx, .9, cz, .25, .25, .5, 8); P.pall(0x22252a, cx, 1.7, cz, .42, 12, 8); K.ring(cx, cz, 1, 0, 2.3);
        const pl = [[0xffd040, .7, 0, 0], [0xc0a890, .16, 1.6, 1.4], [0xe8b060, .24, 2.4, 1.05], [0x4a8ae0, .26, 3.3, .8], [0xd05030, .2, 4.2, .62], [0xd8b080, .5, 5.5, .35], [0xe8d8a0, .42, 6.8, .25]].map(([c, r, d, v]) => { const m = new T.Mesh(new T.SphereGeometry(r, 12, 8), new T.MeshBasicMaterial({ color: c })); K.g.add(m); K.lahti(m); return { m, d, v }; });
        let show = -1; const read = [['see kollane on päike, ära katsu', 'see sinine täpp on Tartu', 'tegelikult on terve Maa'], ['Marss. seal pole ühtegi poodi', 'Jupiter, suurem kui su kõht', 'Saturnil on rõngas, sul ei ole'], ['need tähed surid ammu ära', 'keegi norskab tagareas', 'aitäh, ärge ununege oma juppe']];
        K.tick((dt, t) => { const v = show >= 0 ? 1 : .12; taevas.rotation.y += dt * (show >= 0 ? .12 : .015); pl.forEach((p, i) => { const a = i * 2.1 + t * p.v * v; p.m.position.set(cx + Math.sin(a) * p.d, 4.6 + (i ? Math.sin(a) * p.d * .12 : .2), cz + Math.cos(a) * p.d); }); if (show >= 0) { const k = show; show += dt; if ((show / 3 | 0) > (k / 3 | 0)) { const i = (show / 3 | 0) - 1; if (i < 9) K.G.toast(read[i / 3 | 0][i % 3]); else { show = -1; o.etendus = 1; punkt(K, 120, 'vaatasid universumi ära'); mine(K, 'väike tunne on'); } } } });
        for (let i = 0; i < 10; i++) { const a = PI * .15 + i / 9 * PI * 1.7 - H2 + PI, x = cx + Math.sin(a) * 6.6, z = cz + Math.cos(a) * 6.6; K.kastR(x, z, a, .45, .45, 0, .4, K.mat(0x6a2440), false); K.kastR(x + Math.sin(a) * .42, z + Math.cos(a) * .42, a, .45, .1, .4, 1.15, K.mat(0x7a2a4a), false); K.iste(x, z, a + PI, { h: .45 }); }
        K.tegu({ id: 'etendus', x: 17.4, z: 14, label: 'Alusta tähesõitu', on: () => show < 0, fn: () => { show = 0; heli(K, 'open'); K.G.toast('TULED KUSTU, SUUD KINNI'); } });
        K.tegu({ id: 'soov', x: 21, z: 8, label: 'Soovi langevat tähte', fn: () => { mine(K, K.pick(['soovin, et opel käiks', 'soovin ühte külma õlut', 'soovin Kakule mõistust'])); punkt(K, 20, 'saatsid soovi kosmosesse'); } });
        K.inimene({ x: 16, z: 9, a: .8, nimi: 'täheonu', pose: 'seisab', jutt: ['istu ja pea püsti, ära jää magama', 'mina olen neid tähti lugenud, üks on puudu', 'kera on üheksa meetrit, ego suurem'], look: { top: 0x20263a, glasses: 1, age: 63 } });
        P.lopp(); K.valgus(cx, 3.5, cz, 0x8090ff, 11, 18); K.valgus(13.5, 2.4, 14, 0xffd8a0, 6, 8);
      } }
    }, tapp: []
  });
}
