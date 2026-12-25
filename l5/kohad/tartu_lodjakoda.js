// Lodjakoda on the Emajõgi: the triangular dark timber barge shed with its big front doors, the smithy beside it and a square-sailed river barge at the jetty; inside a barge on the stocks, forge and counter. Frame: middle of the front, +z out to the river.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X0 = 116686.55, Z0 = 112488.25, A0 = -.357, CA = Math.cos(A0), SA = Math.sin(A0);
  const PU = 0x4a3a2e, KAT = 0x2c2e31, VAL = 0xd9b98a, HELE = 0xc69c66, TORV = 0x2a1d14, RAUD = 0x3a3d42, KLAAS = 0x6f8d9c, PURI = 0xe9e0c8, PUN = 0x9c3b2c;
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    const kast = (m, x0, y0, z0, x1, y1, z1) => { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); };
    return {
      kolm, nel, kast,
      tala(m, a, b, w) { const d = new T.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), u = new T.Vector3(-d.z, 0, d.x); if (u.lengthSq() < 1e-6) u.set(1, 0, 0); u.setLength(w / 2); const v = new T.Vector3().crossVectors(d, u).setLength(w / 2), p = (o, i, j) => [o[0] + u.x * i + v.x * j, o[1] + u.y * i + v.y * j, o[2] + u.z * i + v.z * j], q = [[-1, -1], [1, -1], [1, 1], [-1, 1]]; for (let k = 0; k < 4; k++) { const [i, j] = q[k], [n, l] = q[(k + 1) % 4]; nel(m, p(a, i, j), p(b, i, j), p(b, n, l), p(a, n, l)); nel(m, p(a, n, l), p(b, n, l), p(b, i, j), p(a, i, j)); } },
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } }
    };
  };
  let LAUD;
  const pilt = K => {
    if (LAUD) return; let s = 11; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    LAUD = K.tex(256, 256, g => { for (let i = 0; i < 16; i++) { const v = 205 + r() * 50 | 0; g.fillStyle = `rgb(${v},${v - 6},${v - 14})`; g.fillRect(i * 16, 0, 16, 256); g.fillStyle = 'rgba(20,10,0,.55)'; g.fillRect(i * 16, 0, 2, 256); for (let k = 0; k < 5; k++) { g.fillStyle = 'rgba(70,40,15,.18)'; g.fillRect(i * 16 + 3 + r() * 9, r() * 240, 2, 14 + r() * 30); } } });
    LAUD.map.wrapS = LAUD.map.wrapT = T.RepeatWrapping; LAUD.color.set(0x7a6250); LAUD.emissive = new T.Color(0x0c0906);
  };
  const sein = (P, x0, z0, x1, z1, y0, y1, m = LAUD, y1b = y1) => { const w = Math.hypot(x1 - x0, z1 - z0) / 3.2; P.nel(m, [x0, y0, z0], [x1, y0, z1], [x1, y1b, z1], [x0, y1, z0], [[0, y0 / 3], [w, y0 / 3], [w, y1b / 3], [0, y1 / 3]]); };
  const katus = x => 10.2 - Math.abs(x) * (10.2 - 3.6) / 26.4;
  const kere = (P, lahe) => {
    const m = lahe ? LAUD : PU;
    for (const s of [-1, 1]) {
      const C = [s * 26.4, 0], A = [0, -31.7];
      s < 0 ? sein(P, A[0], A[1], C[0], C[1], -1.6, 3.6, m) : sein(P, C[0], C[1], A[0], A[1], -1.6, 3.6, m);
      const a = [s * 27.2, 3.4, .9], b = [0, 10.5, .9], c = [0, 3.7, -32.8];
      s < 0 ? (P.kolm(KAT, a, b, c), P.kolm(VAL, b, a, c)) : (P.kolm(KAT, b, a, c), P.kolm(VAL, a, b, c));
      P.tala(HELE, [s * 27.2, 3.4, .95], [0, 10.5, .95], .34);
      const l = [[s * 7, 0], [s * 26.4, 0]]; if (s < 0) l.reverse(); sein(P, l[0][0], 0, l[1][0], 0, -1.6, katus(l[0][0]), m, katus(l[1][0]));
    }
    sein(P, -7, 0, 7, 0, 6, 8.45, m); P.kolm(m, [-7, 8.45, 0], [7, 8.45, 0], [0, 10.2, 0], [[0, 2.8], [4.4, 2.8], [2.2, 3.4]]);
    if (!lahe) { P.nel(0x1d1712, [-7, 0, .02], [7, 0, .02], [7, 6, .02], [-7, 6, .02]); return; }
    P.nel(0x17120e, [-7, 0, -.02], [7, 0, -.02], [7, 6, -.02], [-7, 6, -.02]); P.nel(0x5a4128, [-2.4, 0, .01], [2.4, 0, .01], [2.4, 3.4, .01], [-2.4, 3.4, .01]);
    for (let i = -2; i <= 2; i++) P.tala(TORV, [i * .9, .2, .06], [i * .25, 3.1, .06], .13);
    for (const s of [-1, 1]) { P.kast(HELE, s * 7 - .2, -.3, -.1, s * 7 + .2, 6.1, .25); const x = s * 7.3; for (let i = 0; i < 2; i++) { const a = x + s * i * 1.75, b = a + s * 1.6, l = Math.min(a, b), r = Math.max(a, b); P.kast(HELE, l, .05, .1 + i * .12, r, 5.9, .2 + i * .12); P.nel(KLAAS, [l + .2, .5, .22 + i * .12], [r - .2, .5, .22 + i * .12], [r - .2, 5.5, .22 + i * .12], [l + .2, 5.5, .22 + i * .12]); for (const y of [2.1, 3.8]) P.kast(HELE, l, y, .22 + i * .12, r, y + .1, .25 + i * .12); }
      for (let i = 0; i < 5; i++) { const X = s * (12 + i * 2.5); P.kast(HELE, X - .65, .6, .02, X + .65, 2.9, .08); P.nel(KLAAS, [X - .52, .74, .09], [X + .52, .74, .09], [X + .52, 2.76, .09], [X - .52, 2.76, .09]); P.kast(HELE, X - .04, .7, .09, X + .04, 2.8, .11); } }
    P.kast(HELE, -7.2, 6, -.1, 7.2, 6.3, .35);
    for (let i = -2; i <= 2; i++) P.nel(KLAAS, [i * 1.5 - .6, 6.6, .06], [i * 1.5 + .6, 6.6, .06], [i * 1.5 + .6, 8.2 - Math.abs(i) * .25, .06], [i * 1.5 - .6, 8.2 - Math.abs(i) * .25, .06]);
  };
  const SEPP = [[-54.6, -8.2], [-60.6, 17.1], [-30.8, 2.1]], KE = [-48.7, 3.7];
  const sepikoda = (P, lahe) => { for (let i = 0; i < 3; i++) { const [ax, az] = SEPP[i], [bx, bz] = SEPP[(i + 1) % 3], o = k => [KE[0] + (k[0] - KE[0]) * 1.1, 2.9, KE[1] + (k[1] - KE[1]) * 1.1]; sein(P, ax, az, bx, bz, -1.8, 3, lahe ? LAUD : PU); P.kolm(KAT, o(SEPP[i]), o(SEPP[(i + 1) % 3]), [KE[0], 5.4, KE[1]]); if (lahe) { const x = (ax + bx) / 2, z = (az + bz) / 2, nx = -(bz - az), nz = bx - ax, L = Math.hypot(nx, nz), d = .04, ux = (bx - ax) / L * 1.1, uz = (bz - az) / L * 1.1; P.nel(i == 1 ? 0xffb45a : KLAAS, [x - ux + nx / L * d, .7, z - uz + nz / L * d], [x + ux + nx / L * d, .7, z + uz + nz / L * d], [x + ux + nx / L * d, 2.3, z + uz + nz / L * d], [x - ux + nx / L * d, 2.3, z - uz + nz / L * d]); } } P.kast(0x8a4a36, -50.4, 3.5, 1.6, -49.4, 6.6, 2.6); P.kast(TORV, -50.55, 6.6, 1.45, -49.25, 6.8, 2.75); };
  const BX = -15, BZ = 44, DY = -1.7;
  const lodi = (P, lahe) => {
    const N = [[-10, 0, DY + 1.3], [-8, 1.7, DY + .55], [-5, 2.7, DY], [5, 2.7, DY], [8, 1.9, DY + .45], [10.2, 0, DY + 1.6]];
    for (let i = 0; i < 5; i++) for (const s of [-1, 1]) {
      const [a, w, h] = N[i], [b, v, j] = N[i + 1], p = [BX + a, h + .5, BZ + s * w], q = [BX + b, j + .5, BZ + s * v], r = [BX + b * .9, DY - 1.6, BZ + s * v * .7], t = [BX + a * .9, DY - 1.6, BZ + s * w * .7], M = lahe ? LAUD : PU;
      s > 0 ? P.nel(M, t, r, q, p, [[a / 3, 0], [b / 3, 0], [b / 3, .8], [a / 3, .8]]) : P.nel(M, r, t, p, q, [[b / 3, 0], [a / 3, 0], [a / 3, .8], [b / 3, .8]]);
      s > 0 ? P.nel(PU, [BX + a, h, BZ + s * w], p, q, [BX + b, j, BZ + s * v]) : P.nel(PU, p, [BX + a, h, BZ + s * w], [BX + b, j, BZ + s * v], q);
      P.tala(TORV, p, q, .2); const c = [BX + a, h, BZ], d = [BX + b, j, BZ], e = [BX + b, j, BZ + s * v], f = [BX + a, h, BZ + s * w];
      s > 0 ? P.nel(VAL, c, f, e, d) : P.nel(VAL, c, d, e, f);
    }
    P.tala(HELE, [BX, DY, BZ], [BX, 10.5, BZ], .34); P.tala(HELE, [BX, 9.4, BZ - 4], [BX, 9.4, BZ + 4], .2); P.tala(HELE, [BX, 2.1, BZ - 4.2], [BX, 2.1, BZ + 4.2], .16);
    for (let i = 0; i < 6; i++) { const a = -3.9 + i * 1.3, b = a + 1.3, bul = z => .9 * (1 - (z / 4) * (z / 4)), m = i == 1 || i == 4 ? PUN : PURI, p = [BX + bul(a), 2.15, BZ + a], q = [BX + bul(b), 2.15, BZ + b], r = [BX + bul(b), 9.3, BZ + b], t = [BX + bul(a), 9.3, BZ + a]; P.nel(m, p, q, r, t); P.nel(m, q, p, t, r); }
    if (!lahe) return;
    P.tala(TORV, [BX, 10.4, BZ], [BX + 10.2, DY + 1.6, BZ], .05); P.tala(TORV, [BX, 10.4, BZ], [BX - 10, DY + 1.3, BZ], .05);
    P.kast(PU, BX - 7.6, DY, BZ - 1.2, BX - 5.6, DY + 1.6, BZ + 1.2); P.kast(PUN, BX - 7.8, DY + 1.6, BZ - 1.4, BX - 5.4, DY + 1.85, BZ + 1.4);
    P.tala(TORV, [BX - 8.5, DY + 1.1, BZ], [BX - 12.5, -3, BZ + .8], .18); P.kast(PUN, BX, 10.5, BZ, BX + .05, 11, BZ + 1.2);
  };
  const tee = (K, o, i) => { const g = K.G, n = o[i] = (o[i] || 0) + 1; return { g, n }; };
  Koht({
    id: 'tartu_lodjakoda', nimi: 'Lodjakoda', x: X0, z: Z0, a: A0, r: 75, kaugus: 450, etak: [8010277, 8010278], takso: [116624, 112459, 1.13],
    valis(K) {
      pilt(K); const P = Pliiats(K), o = K.o, maa = (x, z) => World.ground(X0 + x * CA + z * SA, Z0 - x * SA + z * CA) - (K.raam || K).y;
      kere(P, 1); sepikoda(P, 1); lodi(P, 1);
      for (let i = 0; i < 12; i++) { const z = -30 + i * 2.6, w = 26.4 * (1 - (-z) / 31.7); if (w > .5) K.takista(-w - .2, -3, z, w + .2, 9, Math.min(-.15, z + 2.6)); }
      K.takista(-26.4, -3, -2, -2.5, 6, .05); K.takista(2.5, -3, -2, 26.4, 6, .05); for (const s of [-1, 1]) K.takista(s * 9 - 1.8, -2, 0, s * 9 + 1.8, 6, .4);
      for (const [x, z, r] of [[-53, -1, 4], [-48, 3, 5.5], [-55, 9, 5], [-39, 3, 3], [-56, 14, 2]]) K.ring(x, z, r, -3, 5);
      K.uks(0, .3, 0, { to: 'hall', label: 'Astu lodjakotta', w: 4 });
      const sild = (x, z) => z < 24 ? maa(BX, 24) : z < 31 ? maa(BX, 24) + (DY - maa(BX, 24)) * (z - 24) / 7 : DY;
      for (let i = 0; i < 18; i++) { const z = 24 + i; if (z > 40.6) break; const y = sild(BX, z), y2 = sild(BX, z + 1); P.nel(LAUD, [BX - 1.1, y + .04, z], [BX - 1.1, y2 + .04, z + 1], [BX + 1.1, y2 + .04, z + 1], [BX + 1.1, y + .04, z], [[0, z / 3], [0, (z + 1) / 3], [.7, (z + 1) / 3], [.7, z / 3]]); if (i % 3 == 0) for (const s of [-1.1, 1.1]) P.kast(TORV, BX + s - .12, -4.6, z - .12, BX + s + .12, y + .5, z + .12); }
      K.pind(BX - 1.1, 24, BX + 1.1, 41.4, (x, z) => sild(x, z)); K.pind(BX - 5.2, 41.4, BX + 6, 46.5, DY);
      for (const [a, b] of [[-5.2, -1.2], [1.2, 6]]) K.takista(BX + a, DY, BZ - 2.9, BX + b, DY + 1, BZ - 2.6); K.takista(BX - 5.4, DY, BZ + 2.6, BX + 6, DY + 1, BZ + 2.9); K.takista(BX - 7.6, DY, BZ - 2.7, BX - 5.2, DY + 1.8, BZ + 2.7); K.takista(BX + 6, DY, BZ - 2.7, BX + 6.4, DY + 1, BZ + 2.7); K.ring(BX, BZ, .3, DY, 9);
      for (let i = 0; i < 14; i++) { const x = 13 + (i % 4) * .45, y = (i >> 2) * .18; P.kast(i % 3 ? VAL : HELE, x, y, 4 + (i % 2) * .2, x + .38, y + .15, 9.5); } K.takista(13, -1, 4, 14.8, .8, 9.7);
      K.kobar('tynn', [[8.6, 1.4, 0], [9.7, 1.5, 1], [-25, 4, 2]]); K.asi('pink', -6, 9, 0); K.asi('pink', 6, 9, 0); K.iste(-6, 9, 0, { h: .45 });
      P.tala(RAUD, [18, 0, 7], [18, 2.2, 7], .18); P.tala(RAUD, [17.3, 1.8, 7], [18.7, 1.8, 7], .14); for (const s of [-1, 1]) P.tala(RAUD, [18, .15, 7], [18 + s, .8, 7], .18); K.ring(18, 7, .8);
      const s = K.silt('LODJAKODA', 6.4, .9, { bg: '#e8d8b0', fg: '#2a1d14' }); s.position.set(0, 6.75, .42); K.g.add(s);
      P.lopp();
      const meister = K.inimene({ x: 4.5, z: 4, a: -.4, nimi: 'paadimeister Ott', pose: 'seisab', jutt: ['lodi on lame, nagu nali', 'see puri püüab kogu Emajõe', 'tõrv on parim lõhnaõli', 'Opel ujub ka, korra', 'lodjaga Peipsile, kiiret pole'], look: { top: 0x39506a, hair: 0x8a5a2a, age: 50 } });
      K.tegu({ id: 'ahoi', x: BX + 3, z: 44, y: DY, r: 2, label: 'Hüüa AHOI', fn: () => { const { g, n } = tee(K, o, 'ahoi'); g.say(g.P, K.pick(['AHOIIII', 'ANKUR ÜLES', 'MAA PAISTAB, SEE ON ANNELINN']), 2.4); if (n == 1) g.add(60, 'olid korra kapten'); if (n == 3) g.say(meister, 'jõgi kuuleb, pole vaja karjuda', 2.4); } });
      K.tegu({ id: 'soud', x: BX - 3, z: 44, y: DY, r: 1.8, label: 'Tõuka tokiga', fn: () => { const { g, n } = tee(K, o, 'toki'); g.fx?.('splash'); g.say(g.P, ['lodi ei liikunudki', 'nüüd liikus, sentimeeter', 'keegi võiks köie lahti teha'][(n - 1) % 3], 2.4); if (n == 2) g.add(80, 'tõukasid lotja sentimeetri'); } });
      K.iste(BX + 4.5, 45.6, PI, { h: .4, y: DY });
      K.tegu({ id: 'ankur', x: 18, z: 8.3, r: 1.4, label: 'Tõsta ankrut', fn: () => { const g = K.G; g.fx?.('clank'); g.say(g.P, K.pick(['ei liigu', 'selg ütles ei', 'see on siin kinni kasvanud']), 2.2); } });
    },
    kauge(K) { World.ground(X0, Z0); const P = Pliiats(K); kere(P, 0); sepikoda(P, 0); lodi(P, 0); P.lopp(); },
    sees: {
      hall: { h: 7, valgus: { taevas: 0xfff0d8, maa: 0x6a5440 }, tee(K) {
        pilt(K); const P = Pliiats(K), o = K.o, tegu = (id, x, z, label, fn, r = 1.5) => K.tegu({ id, x, z, r, label, fn });
        K.pind(-13, -15, 13, -.3, 0);
        for (let i = 0; i < 20; i++) P.nel(i % 2 ? 0x8d6b48 : 0x83633f, [-13 + i * 1.3, 0, -.3], [-11.7 + i * 1.3, 0, -.3], [-11.7 + i * 1.3, 0, -15], [-13 + i * 1.3, 0, -15]);
        const W = (x0, z0, x1, z1) => { sein(P, x0, z0, x1, z1, 0, 7); };
        W(-13, -.3, -13, -15); W(13, -15, 13, -.3); W(-13, -15, 13, -15); W(13, -.3, -13, -.3);
        K.takista(-13.5, 0, -15.5, -13, 7, 0); K.takista(13, 0, -15.5, 13.5, 7, 0); K.takista(-13, 0, -15.5, 13, 7, -15); K.takista(-13, 0, -.3, 13, 7, .2);
        P.nel(0x6e5236, [-13, 7, -15], [13, 7, -15], [13, 7, -.3], [-13, 7, -.3]); for (let i = 0; i < 5; i++) { const z = -1.8 - i * 3; P.kast(HELE, -13, 6.5, z - .15, 13, 6.85, z + .15); for (const s of [-1, 1]) P.tala(HELE, [s * 12.9, 4.6, z], [s * 10.6, 6.6, z], .2); }
        for (const s of [-1, 1]) for (const z of [-4, -8, -12]) { P.nel(0xcfe6f2, [s * 12.97, 2.6, z - s], [s * 12.97, 2.6, z + s], [s * 12.97, 4.6, z + s], [s * 12.97, 4.6, z - s]); P.kast(HELE, s * 12.95 - .03, 2.6, z - .05, s * 12.95 + .03, 4.6, z + .05); }
        P.nel(0x17120e, [1.4, 0, -.32], [-1.4, 0, -.32], [-1.4, 2.7, -.32], [1.4, 2.7, -.32]); K.uks(0, -.5, PI, { to: null, label: 'Mine välja', w: 2.4 });
        for (let i = 0; i < 9; i++) { const z = -12.6 + i, w = 2.5 * Math.pow(Math.sin((i + .7) / 9.4 * PI), .55); for (const s of [-1, 1]) { P.tala(HELE, [0, .75, z], [s * w * .75, 1, z], .18); P.tala(HELE, [s * w * .75, 1, z], [s * w, 2.5, z], .16); } }
        P.tala(VAL, [0, .65, -13.4], [0, .65, -3.4], .34); P.tala(VAL, [0, .7, -3.6], [0, 2.9, -2.9], .28); P.tala(VAL, [0, .7, -13.2], [0, 2.7, -14], .28);
        for (const s of [-1, 1]) for (const y of [1.2, 1.65]) for (let i = 0; i < 8; i++) { if (s > 0 && y > 1.3 && i > 3) continue; const w = j => 2.5 * Math.pow(Math.sin((j + .7) / 9.4 * PI), .55) * (y > 1.3 ? .9 : .8) + .05; P.tala(LAUD, [s * w(i), y, -12.6 + i], [s * w(i + 1), y, -11.6 + i], .34); }
        for (const z of [-12, -8, -4.5]) P.kast(TORV, -1.2, 0, z - .2, 1.2, .5, z + .2); K.takista(-2.6, 0, -13.6, 2.6, 2.6, -3);
        P.kast(0x7a3b2a, 9.6, 0, -14.9, 12.6, 1.1, -13.2); P.kast(RAUD, 9.9, 1.1, -14.7, 12.3, 1.2, -13.4); P.kast(0x8a4636, 10.2, 2.6, -15, 12, 7, -14.2); K.takista(9.5, 0, -15, 12.7, 2, -13.1);
        const tuli = new T.Mesh(new T.ConeGeometry(.45, .7, 6), new T.MeshBasicMaterial({ color: 0xff8a2a })); tuli.position.set(11.1, 1.45, -14); K.g.add(tuli); K.lahti(tuli);
        P.kast(TORV, 8.6, 0, -11.9, 9.1, .6, -11.4); P.kast(RAUD, 8.35, .6, -11.85, 9.35, .9, -11.45); K.ring(8.85, -11.65, .55, 0, 1);
        K.asi('tookoda_pink', 12.3, -8, -H2); K.asi('tooriist', 12.6, -5.6, -H2); for (let i = 0; i < 8; i++) P.kast(i % 2 ? VAL : HELE, -12.9 + (i % 4) * .4, (i >> 2) * .16, -14.6, -12.55 + (i % 4) * .4, (i >> 2) * .16 + .14, -9); K.takista(-13, 0, -14.6, -11.3, .8, -9);
        K.asi('baarilett', -10.4, -5, H2, { w: 3.6 }); K.asi('pudeliriiul', -12.65, -5, H2, { w: 2.6 }); K.kobar('baaripukk', [[-9.3, -4.1, -H2], [-9.3, -5.9, -H2]]); K.iste(-9.3, -4.1, -H2, { h: .75 });
        K.asi('ahi', -10.5, -1.4, PI); K.asi('laud_baar', -6.5, -11, 0); K.asi('pink', -6.5, -12.2, 0); K.asi('pink', -6.5, -9.8, PI); K.iste(-6.5, -12.2, 0, { h: .45 });
        K.kobar('tynn', [[6.5, -14.2, 0], [5.4, -14.3, 1], [-3.6, -14.3, 2]]);
        P.lopp(); K.valgus(0, 5.5, -7, 0xffe2b4, 12, 24); K.valgus(10.8, 2, -13, 0xff8a3a, 7, 9); K.valgus(-10, 3.2, -5, 0xffd8a0, 5, 9);
        let loob = 0; K.tick((dt, t) => { loob = Math.max(0, loob - dt); tuli.scale.set(1, (loob ? 1.8 : 1) + Math.sin(t * 7) * .06, 1); });
        const meister = K.inimene({ x: 4.3, z: -5.5, a: -H2, nimi: 'laevaehitaja Mart', pose: 'tootab', jutt: ['24 meetrit tuleb pikk', 'enne nael, siis jutt', 'laev valmib siis kui valmib', 'ära istu värske tõrva peale'], look: { top: 0x5a4a32, hair: 0x3a2a1a, age: 38 } });
        const sepp = K.inimene({ x: 9.6, z: -10.3, a: 2.5, nimi: 'sepp Taavi', pose: 'tootab', jutt: ['naelad teeme ise', 'poest nael ei pea', 'kuum raud ei küsi nime'], look: { top: 0x2a2a2e, hair: 0x6a3a1a, age: 45 } });
        const baar = K.inimene({ x: -11.6, z: -5.6, a: H2, nimi: 'kambüüsi Liis', pose: 'seisab', jutt: ['kala täna ei näkanud', 'õlu on laevaehitaja vitamiin', 'joo enne kui loksuma hakkab'], look: { top: 0x8a3a3a, hair: 0xd0a860, female: 1, age: 30 } });
        tegu('nael', -3.4, -7.5, 'Löö nael laeva', () => { const { g, n } = tee(K, o, 'nael'); g.fx?.('hit'); g.say(g.P, ['KOPS', 'kõver', 'AI MU PÖIAL', 'see läks sisse', 'KOPS KOPS'][(n - 1) % 5], 1.8); if (n == 3) g.say(meister, 'pöial ei ole laeva osa', 2.4); if (n == 5) { g.add(150, 'lõid lodjale viis naela'); g.say(meister, 'nüüd oled meeskonnas', 2.4); } });
        tegu('tagu', 8, -12.3, 'Tagu rauda', () => { const { g, n } = tee(K, o, 'raud'); g.fx?.('clank'); loob = 1.2; g.say(g.P, K.pick(['TONKS', 'sädemed sokkides', 'tuli kõver nael, ilus']), 2); if (n == 2) { g.say(sepp, 'ankur sellest ei saa', 2.4); g.add(70, 'tagusid sepaga'); } });
        tegu('torv', -3.6, -13, 'Nuusuta tõrva', () => { const g = K.G; g.say(g.P, K.pick(['pea käib ringi', 'nagu vanaisa saun', 'seda võiks pudelisse panna']), 2.4); });
        tegu('olu', -9, -5, 'Võta õlu, 4 €', () => { const g = K.G; if (!g.maksa(4)) return g.say(baar, 'raha enne, siis vaht', 2.2); g.fx?.('cash'); g.take?.('beer'); g.say(baar, 'ära üle parda vala', 2); });
        tegu('lodi', 3.8, -12, 'Vaata joonist', () => { const g = K.G; g.say(g.P, K.pick(['joonis on tagurpidi', 'kaks masti, kolm arvamust', 'üheksa meetrit lai']), 2.4); });
      } }
    }, tapp: []
  });
}
