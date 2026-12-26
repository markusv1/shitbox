// The samovar house of Varnja on lake Peipsi: an Old Believer's green board house, gable to the street, carved white window frames; inside a tea table and a hall with hundreds of samovars on shelves. Frame: the middle of the house, +z the street side with the door.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, VALGE = 0xf2efe6, PUU = 0x6e3f22, SEIN = 0x6c8a62, KATUS = 0x5a5e66, KIVI = 0x8a8278;
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    return {
      kolm, nel,
      kast(m, x0, y0, z0, x1, y1, z1) { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      toru(m, x, y, z, r0, r1, h, n = 7) { for (let i = 0; i < n; i++) { const a = i / n * PI * 2, b = (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } },
      seinal(m, x, y, z, a, w, h, u, d = .05) { const c = Math.cos(a), s = Math.sin(a), p = (i, j) => [x + i * c + d * s, y + j, z - i * s + d * c]; nel(m, p(-w / 2, 0), p(w / 2, 0), p(w / 2, h), p(-w / 2, h), u); },
      lauk(m, x, y, z, a, w, h, d) { const c = Math.cos(a), s = Math.sin(a), p = (i, j, k) => [x + i * w / 2 * c + k * d / 2 * s, y + j * h, z - i * w / 2 * s + k * d / 2 * c]; for (const [q, r, t, v] of [[[-1, 0, 1], [1, 0, 1], [1, 1, 1], [-1, 1, 1]], [[1, 0, 1], [1, 0, -1], [1, 1, -1], [1, 1, 1]], [[-1, 0, -1], [-1, 0, 1], [-1, 1, 1], [-1, 1, -1]], [[-1, 1, 1], [1, 1, 1], [1, 1, -1], [-1, 1, -1]]]) nel(m, p(...q), p(...r), p(...t), p(...v)); },
      lopp() { for (const [m, q] of B) { const o = new T.BufferGeometry(); o.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); o.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); o.computeVertexNormals(); K.mesh(o, m); } B.clear(); }
    };
  };
  const tuba = (K, P, x0, z0, x1, z1, h, sein, porand, lagi) => {
    K.pind(x0, z0, x1, z1, 0);
    for (let i = 0, n = Math.round((x1 - x0) / .55), w = (x1 - x0) / n; i < n; i++) P.nel(i % 2 ? porand[0] : porand[1], [x0 + i * w, 0, z1], [x0 + i * w + w, 0, z1], [x0 + i * w + w, 0, z0], [x0 + i * w, 0, z0]);
    P.nel(lagi, [x0, h, z0], [x1, h, z0], [x1, h, z1], [x0, h, z1]);
    for (let x = x0 + 1.2; x < x1; x += 2.1) P.kast(PUU, x - .09, h - .16, z0, x + .09, h, z1);
    for (const [ax, az, bx, bz] of [[x0, z0, x1, z0], [x1, z0, x1, z1], [x1, z1, x0, z1], [x0, z1, x0, z0]]) { P.nel(sein, [ax, 0, az], [bx, 0, bz], [bx, h, bz], [ax, h, az]); const a = Math.atan2(-(bz - az), bx - ax), l = Math.hypot(bx - ax, bz - az); P.lauk(PUU, (ax + bx) / 2 + Math.sin(a) * .03, 0, (az + bz) / 2 + Math.cos(a) * .03, a, l, .16, .06); }
    K.takista(x0 - .4, -1, z0 - .4, x0, h, z1 + .4); K.takista(x1, -1, z0 - .4, x1 + .4, h, z1 + .4); K.takista(x0 - .4, -1, z0 - .4, x1 + .4, h, z0); K.takista(x0 - .4, -1, z1, x1 + .4, h, z1 + .4);
  };
  const ukseleht = (P, x, z, a) => { P.lauk(VALGE, x + Math.sin(a) * .03, 0, z + Math.cos(a) * .03, a, 1.4, 2.36, .06); P.lauk(PUU, x + Math.sin(a) * .07, 0, z + Math.cos(a) * .07, a, 1.16, 2.24, .06); for (const y of [.25, 1.3]) P.lauk(0x80502e, x + Math.sin(a) * .1, y, z + Math.cos(a) * .1, a, .8, .75, .04); P.lauk(0xd8b050, x + Math.sin(a) * .13 + Math.cos(a) * .4, 1.08, z + Math.cos(a) * .13 - Math.sin(a) * .4, a, .08, .12, .05); };
  const cell = (x, y, w, h, e = 1) => { const a = (x + e) / 512, b = (x + w - e) / 512, c = 1 - (y + h - e) / 512, d = 1 - (y + e) / 512; return [[a, c], [b, c], [b, d], [a, d]]; };
  const C = { silt: cell(0, 0, 512, 112), aken: cell(0, 112, 96, 128), hind: cell(96, 112, 256, 128), vaip: cell(0, 256, 256, 96), pits: cell(256, 256, 256, 64) };
  let MA, MT;
  const pildid = K => {
    if (MA) return;
    MA = K.tex(512, 512, g => {
      const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, t = (q, x, y, z, c, w = 490) => { g.fillStyle = c; g.font = `bold ${z}px Georgia,serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, x, y, w); };
      F('#fff', 0, 0, 512, 512);
      F('#f4e8c0', 0, 0, 512, 112); g.strokeStyle = '#6a2a14'; g.lineWidth = 7; g.strokeRect(6, 6, 500, 100); t('VARNJA SAMOVARIMAJA', 256, 42, 40, '#5a1e0a'); t('tee on kuum, istu maha', 256, 84, 26, '#5a1e0a');
      F('#f4f0e6', 0, 112, 96, 128); for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { F('#3a4a58', 9 + i * 42, 121 + j * 56, 36, 50); F('#8aa2b4', 9 + i * 42, 121 + j * 56, 36, 12); } F('#e8d8b0', 9, 121, 14, 106); F('#e8d8b0', 73, 121, 14, 106);
      F('#2e4a3a', 96, 112, 256, 128); t('TEE', 224, 134, 28, '#f4e8c0', 240); [['samovaritee  2 €', 168], ['põdrakanep  2 €', 190], ['keedusuhkur  1 €', 212]].forEach(([q, y]) => t(q, 224, y, 18, '#f4e8c0', 240));
      for (let j = 0; j < 12; j++) F(['#8a2a30', '#d8b050', '#2e4a6a', '#e8e0c8', '#3a6a44', '#c05a30'][j % 6], 0, 256 + j * 8, 256, 8);
      F('#f4f0e6', 256, 256, 256, 64); for (let i = 0; i < 16; i++) { const x = 264 + i * 16; g.fillStyle = '#b0302a'; g.beginPath(); g.moveTo(x, 270); g.lineTo(x + 6, 280); g.lineTo(x, 290); g.lineTo(x - 6, 280); g.fill(); F('#b0302a', x - 2, 300, 4, 12); }
    });
    MA.emissive = new T.Color(0xffffff); MA.emissiveMap = MA.map; MA.emissiveIntensity = .12;
    MT = [[0xd8a838, 0x4a3408], [0xcdd2da, 0x303438], [0xc47844, 0x3a1c08]].map(([c, e]) => ({ c, e }));
  };
  const samovar = (P, x, y, z, s, m, kuju = 0, korvad = false) => {
    const w = [1, 1.25, .8][kuju] * s, h = [1, .82, 1.22][kuju] * s;
    P.toru(m, x, y, z, .11 * w, .055 * w, .08 * h, 6); P.toru(m, x, y + .08 * h, z, .055 * w, .15 * w, .08 * h, 6); P.toru(m, x, y + .16 * h, z, .15 * w, .14 * w, .17 * h, 6); P.toru(m, x, y + .33 * h, z, .14 * w, .06 * w, .06 * h, 6); P.toru(m, x, y + .39 * h, z, .06 * w, .045 * w, .1 * h, 6); P.toru(m, x, y + .49 * h, z, .07 * w, 0, .08 * h, 6);
    P.nel(m, [x - .015, y + .15 * h, z + .2 * w], [x + .015, y + .15 * h, z + .2 * w], [x + .015, y + .19 * h, z + .2 * w], [x - .015, y + .19 * h, z + .2 * w]); P.nel(m, [x - .015, y + .19 * h, z + .2 * w], [x + .015, y + .19 * h, z + .2 * w], [x + .015, y + .19 * h, z + .13 * w], [x - .015, y + .19 * h, z + .13 * w]);
    if (korvad) for (const k of [-1, 1]) P.kast(0x3a2418, x + k * .17 * w - .02, y + .24 * h, z - .025, x + k * .17 * w + .02, y + .32 * h, z + .025);
  };
  const metall = K => MT.map(q => K.mat(q.c, { emissive: q.e }));
  const kere = (K, P) => {
    const X = 5.3, Z0 = -4.2, Z1 = 4.15, H = 3.5, R = 7.6;
    for (const [ax, az, bx, bz] of [[-X, Z1, X, Z1], [X, Z1, X, Z0], [X, Z0, -X, Z0], [-X, Z0, -X, Z1]]) {
      const a = Math.atan2(-(bz - az), bx - ax), l = Math.hypot(bx - ax, bz - az), nx = Math.sin(a), nz = Math.cos(a), mx = (ax + bx) / 2, mz = (az + bz) / 2;
      P.nel(KIVI, [ax, -1, az], [bx, -1, bz], [bx, .45, bz], [ax, .45, az]); for (let i = 0; i < 12; i++) { const y = .45 + i * (H - .45) / 12, y1 = .45 + (i + 1) * (H - .45) / 12; P.nel(i % 2 ? SEIN : 0x648058, [ax, y, az], [bx, y, bz], [bx, y1, bz], [ax, y1, az]); }
      P.lauk(VALGE, mx, H - .12, mz, a, l + .2, .2, .2); for (const [x, z] of [[ax, az], [bx, bz]]) P.lauk(VALGE, x, .45, z, a, .2, H - .45, .2);
      for (const d of l > 9 && Math.abs(az - Z1) < .1 && Math.abs(bz - Z1) < .1 ? [-3.7, -2, 2, 3.7] : [-2.4, 0, 2.4]) { const x = mx + d * Math.cos(a), z = mz - d * Math.sin(a), y = 1.25; P.lauk(VALGE, x + nx * .04, y - .14, z + nz * .04, a, 1.16, 1.58, .08); P.seinal(MA, x, y, z, a, .9, 1.3, C.aken, .09); const p = (i, j) => [x + i * Math.cos(a) + nx * .12, j, z - i * Math.sin(a) + nz * .12]; P.kolm(VALGE, p(-.72, y + 1.44), p(.72, y + 1.44), p(0, y + 1.82)); P.kolm(0x2e5a7a, p(-.25, y + 1.52), p(.25, y + 1.52), [x + nx * .13, y + 1.68, z + nz * .13]); P.lauk(VALGE, x + nx * .09, y - .24, z + nz * .09, a, 1.3, .12, .2); for (const k of [-1, 1]) P.lauk(0x2e5a7a, x + k * .68 * Math.cos(a) + nx * .06, y - .1, z - k * .68 * Math.sin(a) + nz * .06, a, .14, 1.5, .06); }
    }
    for (const k of [-1, 1]) { const x = k * (X + .5), a = [x, H - .15, Z1 + .4], b = [x, H - .15, Z0 - .4], c = [0, R, Z0 - .4], d = [0, R, Z1 + .4]; if (k > 0) P.nel(KATUS, a, b, c, d); else P.nel(KATUS, b, a, d, c); P.nel(0x3a3c42, ...(k > 0 ? [b, a, d, c] : [a, b, c, d])); for (const z of [Z1 + .42, Z0 - .42]) { const p = [x, H - .15, z], q = [0, R, z], p1 = [x, H - .4, z], q1 = [0, R - .25, z]; P.nel(VALGE, p1, p, q, q1); P.nel(VALGE, p, p1, q1, q); } }
    P.kolm(SEIN, [-X, H, Z1], [X, H, Z1], [0, R - .15, Z1]); P.kolm(SEIN, [X, H, Z0], [-X, H, Z0], [0, R - .15, Z0]);
    for (const [z, a] of [[Z1, 0], [Z0, PI]]) { P.lauk(VALGE, 0, H + .9, z, a, 1.2, 1.3, .08); P.seinal(MA, 0, H + 1, z, a, 1, 1.1, C.aken, .06); }
    P.kast(0x9a5a44, -2, 5.6, -1.4, -1.4, 8, -.8); P.kast(KIVI, -2.07, 8, -1.47, -1.33, 8.14, -.73);
  };
  Koht({
    id: 'varnja_samovarid', nimi: 'Varnja samovarimaja', x: 146691.4, z: 99384.6, a: 1.658, r: 14, kaugus: 450, etak: [740934], takso: [146700.9, 99389.7, -3.06],
    valis(K) {
      pildid(K); const P = Pliiats(K), [kuld] = metall(K); kere(K, P);
      ukseleht(P, -.1, 4.2, 0); P.kast(KIVI, -1.2, -.3, 4.15, 1, .08, 5.1); P.seinal(MA, -.1, 2.75, 4.2, 0, 3.2, .7, C.silt, .14);
      P.kast(PUU, 1.35, -.3, 4.5, 2.05, .62, 5.2); samovar(P, 1.7, .62, 4.85, 1.7, kuld, 0, true);
      const bx = -3, bz = 4.75; P.kast(PUU, bx - 1.1, .42, bz - .22, bx + 1.1, .5, bz + .22); for (const k of [-.9, .9]) P.kast(PUU, bx + k - .06, -.3, bz - .18, bx + k + .06, .42, bz + .18);
      P.lopp(); K.takista(-5.3, -2, -4.2, 5.3, 6, 4.17); K.takista(1.35, -1, 4.5, 2.05, 1.6, 5.2); K.iste(bx, bz, 0, { h: .5 });
      K.uks(-.1, 4.2, 0, { to: 'tuba', label: 'Astu samovarimajja', w: 1.4 });
    },
    sees: {
      tuba: { h: 3, valgus: { taevas: 0xffeccc, maa: 0x6a5038 }, tee(K) {
        pildid(K); const P = Pliiats(K), o = K.o, G = () => K.G, M = metall(K);
        tuba(K, P, -5, -4, 5, 4.1, 3, 0xd8c8a0, [0x94683c, 0x855c34], 0xefe6d0);
        ukseleht(P, -.1, 4.1, PI); K.uks(-.1, 4.1, PI, { to: null, label: 'Mine välja', w: 1.4 });
        ukseleht(P, 3.4, -4, 0); K.uks(3.4, -4, 0, { to: 'kamber', label: 'Mine samovarisaali', w: 1.4 });
        const lx = -1.6, lz = -.8; P.kast(VALGE, lx - 1.2, .76, lz - .65, lx + 1.2, .82, lz + .65); P.seinal(MA, lx, .5, lz + .65, 0, 2.4, .32, C.pits, .015); P.seinal(MA, lx, .5, lz - .65, PI, 2.4, .32, C.pits, .015); for (const [i, k] of [[-1, -.5], [1, -.5], [-1, .5], [1, .5]]) P.kast(PUU, lx + i - .06, 0, lz + k - .06, lx + i + .06, .76, lz + k + .06);
        samovar(P, lx, .82, lz, 1.3, M[0], 0, true); for (const [i, k] of [[-.8, .3], [-.5, -.35], [.5, .35], [.8, -.25]]) { P.toru(VALGE, lx + i, .82, lz + k, .09, .09, .012, 9); P.toru(0x2e5a7a, lx + i, .832, lz + k, .04, .055, .09, 8); } P.toru(0xd8b878, lx + .5, .82, lz - .05, .2, .2, .03, 10); for (let i = 0; i < 6; i++) P.kast(0xf4ecd4, lx + .42 + (i % 3) * .07, .85 + (i > 2) * .04, lz - .1 + (i % 2) * .06, lx + .47 + (i % 3) * .07, .9 + (i > 2) * .04, lz - .05 + (i % 2) * .06); K.takista(lx - 1.2, 0, lz - .65, lx + 1.2, .9, lz + .65);
        for (const k of [-1, 1]) { P.kast(PUU, lx - 1.1, .4, lz + k - .17, lx + 1.1, .46, lz + k + .17); for (const i of [-.9, .9]) P.kast(PUU, lx + i - .05, 0, lz + k - .13, lx + i + .05, .4, lz + k + .13); }
        K.iste(lx - .5, lz + 1, PI, { h: .46 }); K.iste(lx + .4, lz - 1, 0, { h: .46 });
        P.seinal(MA, 5, 1.1, .8, -H2, 1.8, .9, C.hind, .05); P.seinal(MA, -5, 1, -.5, H2, 2.4, 1, C.vaip, .05);
        for (const [y, n] of [[1.5, 0], [2.15, 1]]) { P.kast(PUU, -5, y - .06, -3.9, 1.8, y, -3.55); for (let i = 0; i < 13; i++) samovar(P, -4.7 + i * .5, y, -3.73, .7 + (i + n) % 3 * .08, M[(i + n) % 3], (i * 2 + n) % 3); }
        P.kast(PUU, -5, 0, -4, 1.8, .9, -3.55); K.takista(-5, 0, -4, 1.8, 1, -3.55);
        P.lopp(); K.valgus(-1.6, 2.5, -.6, 0xffdc9c, 9, 10); K.valgus(3, 2.6, 1.5, 0xfff0d4, 5, 8);
        const emand = K.inimene({ x: 2, z: -1.2, a: -1.1, nimi: 'perenaine Uljana', pose: 'seisab', jutt: ['samovari ei kiirustata', 'vesi keeb, söed sees, saabas peal', 'suhkur käib hamba vahele', 'saalis on veel paarsada tükki', 'ühtegi ma ei müü, ära küsi', 'kõige vanem on tsaari ajast'], look: { top: 0x8a3a4a, hair: 0x9a8a78, age: 61, female: 1 } });
        K.tegu({ id: 'tee', x: lx + 1.6, z: lz, r: 1.5, label: 'Joo teed (2 €)', fn: () => { const g = G(); if (!g.maksa(2)) return g.say(emand, 'võlgu teed ei vala', 2.4); g.fx?.('gulp'); const n = o.tass = (o.tass || 0) + 1; g.say(g.P, ['kuum ja hea', 'teine tass, hakkan inimeseks saama', 'Alx ütleks et õlu puudu', 'nüüd ma lähen iga viie minuti tagant'][Math.min(3, n - 1)], 2.6); if (n == 1) g.add(70, 'jõid samovariteed'); } });
      } },
      kamber: { h: 3.2, valgus: { taevas: 0xfff0d0, maa: 0x7a6040 }, tee(K) {
        pildid(K); const P = Pliiats(K), o = K.o, G = () => K.G, M = metall(K);
        tuba(K, P, -5, -13, 5, -4, 3.2, 0x7a3a2e, [0x94683c, 0x855c34], 0xefe6d0);
        ukseleht(P, 3.4, -4, PI); K.uks(3.4, -4, PI, { to: 'tuba', label: 'Mine tee tuppa', w: 1.4 });
        let n = 0; const rida = (x, z, dx, dz, l, a) => { for (let j = 0; j < 4; j++) { const y = .55 + j * .6, x1 = x + dx * l, z1 = z + dz * l, w = .2; P.kast(PUU, Math.min(x, x1) - (dz ? w : 0), y - .05, Math.min(z, z1) - (dx ? w : 0), Math.max(x, x1) + (dz ? w : 0), y, Math.max(z, z1) + (dx ? w : 0)); for (let q = .25; q < l - .1; q += .46, n++) { const s = .66 + (n * 7 % 5) * .05; samovar(P, x + dx * q, y, z + dz * q, s, M[(n + j) % 3], (n * 5 + j) % 3); } } };
        rida(-4.75, -12.6, 0, 1, 8.2); rida(4.75, -12.6, 0, 1, 7.4); rida(-4.4, -12.75, 1, 0, 8.8);
        for (const [x0, z0, x1, z1] of [[-5, -13, -4.5, -4], [4.5, -13, 5, -5], [-4.5, -13, 4.5, -12.5]]) { K.takista(x0, 0, z0, x1, 2.6, z1); P.kast(PUU, x0, 0, z0, x1, .5, z1); }
        const sx = 0, sz = -8.5; P.kast(PUU, sx - .7, 0, sz - .7, sx + .7, .7, sz + .7); P.seinal(MA, sx, .3, sz + .7, 0, 1.4, .4, C.pits, .012); samovar(P, sx, .7, sz, 2.6, M[0], 1, true); K.takista(sx - .75, 0, sz - .75, sx + .75, 2.2, sz + .75);
        P.lopp(); K.valgus(0, 2.8, -10, 0xffe0a0, 10, 10); K.valgus(0, 2.8, -6, 0xfff0d4, 7, 9);
        K.tegu({ id: 'loe', x: -3.4, z: -9, r: 1.8, label: 'Loe samovare', fn: () => { const g = G(), k = o.loe = (o.loe || 0) + 1; g.say(g.P, ['üks, kaks... kolmkümmend... sassis', 'sada kakskümmend... kurat, jälle sassis', 'palju. väga palju'][(k - 1) % 3], 2.8); if (k == 3) g.add(90, 'andsid samovaride lugemisele alla'); } });
        K.tegu({ id: 'suur', x: sx, z: sz + 1.4, r: 1.4, label: 'Koputa suurt samovari', fn: () => { const g = G(); g.fx?.('klirin'); g.say(g.P, K.pick(['KÕMM. tühi nagu mu rahakott', 'sinna mahub terve kast õlut', 'ära pane tähele, ma ainult koputasin']), 2.6); if (!o.kop) { o.kop = 1; g.add(30, 'kõlistasid suurt samovari'); } } });
      } }
    }, tapp: []
  });
}
