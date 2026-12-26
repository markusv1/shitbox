// Sillamäe kultuurikeskus (1949): ochre Stalin-era culture house on its real outline, a portico of eight white columns on Kesk tänav; inside a foyer with cloakroom and buffet and the columned hall with chandeliers, stage, piano and dancing. Frame: the middle of the south-west front, +z out to Kesk tänav.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, OX = 171703, OZ = -2216.45, A = -.437;
  const SE = 0xd9b366, VA = 0xf2ecdc, KI = 0x9a948a, KL = 0x2a3440, KA = 0x8a4a38, TU = 0x54301c, KU = 0xd8ac48, PU = 0x8a1f28;
  const Pliiats = K => {
    const B = new Map();
    const kolm = (m, a, b, c) => { const M = typeof m == 'number' ? K.mat(m) : m; let q = B.get(M); if (!q) B.set(M, q = []); q.push(...a, ...b, ...c); };
    const nel = (m, a, b, c, d) => { kolm(m, a, b, c); kolm(m, a, c, d); };
    const kast = (m, x0, y0, z0, x1, y1, z1) => { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); };
    const toru = (m, x, y, z, r0, r1, h, n = 8) => { for (let i = 0; i < n; i++) { const a = i / n * PI * 2, b = (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } };
    return { kolm, nel, kast, toru, lopp() { for (const [m, p] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); K.mesh(g, m); } } };
  };
  const aken = (P, x, y, z, a, w, h, kaar = 1) => {
    const c = Math.cos(a), s = Math.sin(a), p = (i, j, d) => [x + i * c + d * s, y + j, z - i * s + d * c], q = (m, i0, j0, i1, j1, d) => P.nel(m, p(i0, j0, d), p(i1, j0, d), p(i1, j1, d), p(i0, j1, d));
    q(VA, -w / 2 - .18, -.2, w / 2 + .18, h + .18, .04); q(KL, -w / 2, 0, w / 2, h, .06); q(VA, -.04, 0, .04, h, .08); q(VA, -w / 2, h * .68, w / 2, h * .68 + .07, .08);
    if (kaar) for (let i = 0; i < 6; i++) { const u = i / 6 * PI, v = (i + 1) / 6 * PI; for (const [m, r, d] of [[VA, w / 2 + .18, .04], [KL, w / 2, .06]]) P.kolm(m, p(0, h, d), p(Math.cos(u) * r, h + Math.sin(u) * r, d), p(Math.cos(v) * r, h + Math.sin(v) * r, d)); }
  };
  const heli = (K, n, v = .7) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, v), hiljem = (K, s, f) => K.G?.hiljem?.(s, f);
  const kere = (K, P, gy, lahe) => {
    const lo = Math.min(gy(-24, 0), gy(24, 0), gy(-24, -28.6), gy(24, -28.6), 0) - .6, gf = Math.max(gy(-12, 2), gy(0, 2), gy(12, 2), gy(-12, 4.4), gy(12, 4.4), 0), y0 = gf + .45, E = y0 + 11;
    P.kast(SE, -23.8, lo, -28.6, 23.8, E, 0); P.kast(KI, -23.9, lo, -28.7, 23.9, y0 + .5, .1);
    P.kast(VA, -24.3, E, -29.1, 24.3, E + .55, .5);
    const X = 24.3, z0 = -29.1, z1 = .5, y = E + .55, h = 4.4, m = -14.3, r = 12;
    P.nel(KA, [-X, y, z1], [X, y, z1], [r, y + h, m], [-r, y + h, m]); P.nel(KA, [X, y, z0], [-X, y, z0], [-r, y + h, m], [r, y + h, m]); P.kolm(KA, [X, y, z1], [X, y, z0], [r, y + h, m]); P.kolm(KA, [-X, y, z0], [-X, y, z1], [-r, y + h, m]);
    for (let i = 0; i < 8; i++) { const x = -11.2 + i * 3.2; P.kast(VA, x - .55, y0, 2.25, x + .55, y0 + .35, 3.35); P.toru(VA, x, y0 + .35, 2.8, .42, .34, 7.9, lahe ? 12 : 6); P.kast(VA, x - .55, y0 + 8.25, 2.25, x + .55, y0 + 8.65, 3.35); }
    P.kast(VA, -12.2, y0 + 8.65, 0, 12.2, y0 + 10.1, 3.45);
    const t = y0 + 10.1, hh = 3.2; P.kolm(SE, [-12, t, 3.3], [12, t, 3.3], [0, t + hh, 3.3]); for (const s of [-1, 1]) { const a = [s * 12.5, t, 3.5], b = [0, t + hh + .15, 3.5], c = [0, t + hh + .6, 3.5], d = [s * 12.5, t + .45, 3.5]; s < 0 ? P.nel(VA, a, b, c, d) : P.nel(VA, b, a, d, c); }
    { const e = [-12.5, t + .45, 3.5], f = [0, t + hh + .6, 3.5], g = [12.5, t + .45, 3.5]; P.nel(KA, e, f, [0, t + hh + .6, 0], [-12.5, t + .45, 0]); P.nel(KA, f, g, [12.5, t + .45, 0], [0, t + hh + .6, 0]); }
    P.toru(KU, 0, t + 1.1, 3.35, .5, .5, .3, 10);
    if (!lahe) return { gf, y0, lo };
    for (let i = 0; i < 8; i++) { const xm = -9.6 + i * 3.2; if (i < 7 && Math.abs(xm) > 1) { aken(P, xm, y0 + 1, 0, 0, 1.4, 3); aken(P, xm, y0 + 5.6, 0, 0, 1.4, 2.4); } }
    for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const x = s * (13.8 + i * 2.8); aken(P, x, y0 + 1.2, 0, 0, 1.3, 2.7, 0); aken(P, x, y0 + 5.6, 0, 0, 1.3, 2.6); P.kast(VA, x + s * 1.3, y0 + .5, -.05, x + s * 1.55, E, .15); }
    for (const [X0, a] of [[23.8, H2], [-23.8, -H2]]) for (let i = 0; i < 8; i++) { const z = -2.6 - i * 3.4; aken(P, X0, y0 + 1.2, z, a, 1.3, 2.7, 0); aken(P, X0, y0 + 5.6, z, a, 1.3, 2.6); }
    for (let i = 0; i < 13; i++) { const x = -21 + i * 3.5; aken(P, x, y0 + 1.2, -28.6, PI, 1.3, 2.7, 0); aken(P, x, y0 + 5.6, -28.6, PI, 1.3, 2.6); }
    { P.kast(VA, -1.7, y0, -.05, 1.7, y0 + 4.2, .1); P.kast(TU, -1.35, y0, .05, 1.35, y0 + 3.6, .16); P.kast(VA, -.04, y0, .16, .04, y0 + 3.6, .19); for (const s of [-.3, .3]) P.kast(KU, s - .05, y0 + 1.2, .16, s + .05, y0 + 1.7, .22); }
    return { gf, y0, lo };
  };

  Koht({
    id: 'sillamae_kultuurikeskus', nimi: 'Sillamäe kultuurikeskus', x: OX, z: OZ, a: A, r: 34, kaugus: 600, etak: [474152], takso: [171690, -2205, -.437],
    valis(K) {
      const P = Pliiats(K), gy = (x, z) => World.ground(...K.linna(x, z)) - K.g.position.y, { gf, y0, lo } = kere(K, P, gy, 1);
      for (let i = 0; i < 3; i++) P.kast(0xb4aea2, -13, lo, 3.5 + i * .4, 13, y0 - .15 * (i + 1), 3.9 + i * .4);
      P.kast(0xb4aea2, -13, lo, 0, 13, y0, 3.5);
      K.pind(-13, 0, 13, 4.7, (x, z) => z < 3.5 ? y0 : y0 - .15 * Math.min(3, Math.ceil((z - 3.5) / .4)));
      K.takista(-23.8, lo, -28.6, 23.8, y0 + 12, -.02);
      for (let i = 0; i < 8; i++) K.ring(-11.2 + i * 3.2, 2.8, .45, lo, y0 + 9);
      const s = K.silt('KULTUURIKESKUS', 11, .95, { bg: '#efe8d8', fg: '#6a2a1c' }); s.position.set(0, y0 + 9.38, 3.47);
      const p = K.silt('TANTSUÕHTU\nIGA KORD', 1.2, 1.5, { bg: '#8a1f28', fg: '#f4e6b0' }); p.position.set(4.8, y0 + 2.6, .14);
      P.lopp();
      K.uks(0, .25, 0, { to: 'fuajee', label: 'Astu kultuurimajja', w: 2.6, y: y0 });
      const vaht = K.inimene({ x: -6.4, z: 1.4, y: y0, a: .2, nimi: 'onu Valeri', pose: 'seisab', jutt: ['kaheksa sammast, loe üle', 'täna on tantsuõhtu nagu eile', 'sandaalides saali ei saa', 'lühtrid on vanemad kui mina'], look: { top: 0x2f3a46, hair: 0xbcbcbc, age: 66 } });
      K.tegu({ id: 'sammas', x: 9.6, z: 3, y: y0, r: 1.5, label: 'Kallista sammast', fn: () => { const g = K.G; g.say(g.P, K.pick(['jahe ja kindel', 'see ei kalista vastu', 'kaks meest ümbert ei võta']), 2.4); if (!K.o.sammas) { K.o.sammas = 1; g.add(40, 'kallistasid sammast'); g.say(vaht, 'ära lükka, maja hoiab', 2.4); } } });
    },
    kauge(K) { World.ground(OX, OZ); const P = Pliiats(K), gy = () => 0; kere(K, P, gy, 0); P.lopp(); },
    sees: {
      fuajee: { h: 5, valgus: { taevas: 0xfff0d8, maa: 0x7a6650 }, tee(K) {
        const P = Pliiats(K), o = K.o, G = () => K.G;
        K.pind(-9, -9, 9, -.3, 0);
        for (let i = 0; i < 18; i++) for (let j = 0; j < 9; j++) P.nel((i + j) % 2 ? 0xd8d0c0 : 0x8a3a34, [-9 + i, 0, -9.3 + j + 1], [-8 + i, 0, -9.3 + j + 1], [-8 + i, 0, -9.3 + j], [-9 + i, 0, -9.3 + j]);
        K.box(-9.3, 0, -9.3, -9, 5, -.3, K.mat(0xe8dcb8)); K.box(9, 0, -9.3, 9.3, 5, -.3, K.mat(0xe8dcb8)); K.box(-9, 0, -.3, 9, 5, 0, K.mat(0xe8dcb8)); K.box(-9, 0, -9.5, 9, 5, -9.2, K.mat(0xe8dcb8));
        P.nel(0xf2ecdc, [-9, 5, -9.2], [9, 5, -9.2], [9, 5, -.3], [-9, 5, -.3]);
        for (const [z, d] of [[-.32, -1], [-9.18, 1]]) { P.kast(VA, -1.6, 0, Math.min(z, z + d * .06), 1.6, 3.6, Math.max(z, z + d * .06)); P.kast(TU, -1.3, 0, Math.min(z, z + d * .1), 1.3, 3.3, Math.max(z, z + d * .1)); P.kast(VA, -.03, 0, Math.min(z, z + d * .12), .03, 3.3, Math.max(z, z + d * .12)); }
        for (const x of [-4.4, 4.4]) for (const z of [-2.6, -7]) { P.toru(VA, x, 0, z, .34, .28, 4.7, 10); P.toru(KU, x, 4.7, z, .3, .46, .3, 10); K.ring(x, z, .34, 0, 5); }
        const nimi = K.silt('SAAL', 1.4, .4, { bg: '#4a2a1c', fg: '#f0dca0' }); nimi.position.set(0, 4.1, -9.12);
        const gar = K.silt('GARDEROOB', 2.6, .4, { bg: '#4a2a1c', fg: '#f0dca0' }); gar.position.set(-8.94, 3.2, -4.6); gar.rotation.y = H2;
        P.kast(TU, -7.4, 0, -7, -6.8, 1.05, -2.4); K.takista(-7.4, 0, -7, -6.8, 1.1, -2.4); for (let i = 0; i < 9; i++) { const z = -6.8 + i * .52; P.kast(KU, -8.98, 1.9, z, -8.85, 1.96, z + .06); if (i % 2 == 0) P.kast([0x3a3a40, 0x5a3a2a, 0x2a4a3a][i % 3], -8.95, .8, z - .14, -8.6, 1.9, z + .2); }
        const memm = K.inimene({ x: -8, z: -4.4, a: H2, nimi: 'garderoobitädi Ljuba', pose: 'seisab', jutt: ['number kolmteist, jälle', 'mantel siia, häbi võta kaasa', 'kalossid on mul veel alles'], look: { top: 0x5a2a4a, hair: 0xc8a878, glasses: 1, age: 63, female: 1 } });
        K.tegu({ id: 'jope', x: -6, z: -4.4, r: 1.5, label: () => o.jope ? 'Võta jope tagasi' : 'Anna jope hoiule', fn: () => { const g = G(); o.jope = !o.jope; g.say(memm, o.jope ? 'number 13. ära kaota' : 'see polegi sinu oma v', 2.4); if (o.jope && !o.jope1) { o.jope1 = 1; g.add(40, 'andsid jope garderoobi'); } } });
        P.kast(TU, 6.6, 0, -7.2, 7.3, 1.05, -2.2); K.takista(6.6, 0, -7.2, 7.3, 1.1, -2.2); P.kast(VA, 6.5, 1.05, -7.3, 7.4, 1.12, -2.1);
        K.asi('pudeliriiul', 8.8, -4.7, -H2, { w: 4 }); K.asi('kohvimasin', 6.95, -2.8, -H2, { y: 1.12 }); for (let i = 0; i < 4; i++) P.toru(0xe8d890, 6.95, 1.12, -4 - i * .4, .05, .09, .22, 8);
        const puh = K.silt('PUHVET', 1.8, .4, { bg: '#8a1f28', fg: '#f4e6b0' }); puh.position.set(8.94, 3.2, -4.7); puh.rotation.y = -H2;
        const vera = K.inimene({ x: 8, z: -5, a: -H2, nimi: 'puhvetipidaja Vera', pose: 'tootab', jutt: ['kiluvõileib on eilne, hea', 'šampus on soe nagu süda', 'tants enne, joo pärast'], look: { top: 0xeeeae0, hair: 0x8a3a2a, age: 49, female: 1 } });
        K.tegu({ id: 'olu', x: 5.8, z: -4.2, r: 1.5, label: 'Osta õlu €2', fn: () => { const g = G(); if (g.S.hand) return g.say(vera, 'käed on juba täis', 2); if (!g.maksa?.(2)) return g.say(vera, 'raha enne, poisu', 2); g.take('beer'); g.say(vera, 'klaas too tagasi', 2.2); } });
        K.tegu({ id: 'kilu', x: 5.8, z: -6.2, r: 1.5, label: 'Söö kiluvõileib €1', fn: () => { const g = G(); if (!g.maksa?.(1)) return g.say(vera, 'ilma rahata ainult lõhn', 2); g.fx?.('gulp'); g.say(g.P, K.pick(['kilu vaatas vastu', 'sool teeb janu', 'nagu vanaema juures']), 2.4); if (!o.kilu) { o.kilu = 1; g.add(40, 'sõid puhveti kilu'); } } });
        for (const x of [-6.5, 6]) { K.asi('pink', x, -.9, PI); }
        P.lopp(); K.valgus(0, 4.4, -4.6, 0xffe6bc, 9, 16);
        K.uks(0, -.55, PI, { to: null, label: 'Mine välja', w: 2.4 }); K.uks(0, -9, 0, { to: 'saal', label: 'Mine saali', w: 2.4 });
      } },
      saal: { h: 8.5, valgus: { taevas: 0xfff0d0, maa: 0x6a5440 }, tee(K) {
        const P = Pliiats(K), o = K.o, G = () => K.G, SN = K.mat(0xe6d6a8);
        K.pind(-12, -23, 12, -9.6, 0); K.pind(-7, -23.6, 7, -23, .25); K.pind(-9, -27.6, 9, -23.6, .9); K.pind(-9, -23.6, -7, -22.4, .3); K.pind(-9, -24.2, -7, -23.6, .6); K.pind(7, -23.65, 9, -23, 0);
        for (let i = 0; i < 24; i++) for (let j = 0; j < 18; j++) { const x = -12 + i, z = -27.6 + j; P.nel((i + j) % 2 ? 0xb08250 : 0x9a6e40, [x, 0, z + 1], [x + 1, 0, z + 1], [x + 1, 0, z], [x, 0, z]); }
        K.box(-12.3, 0, -28, -12, 8.5, -9.3, SN); K.box(12, 0, -28, 12.3, 8.5, -9.3, SN); K.box(-12, 0, -9.4, 12, 8.5, -9.1, SN); K.box(-12, 0, -27.9, 12, 8.5, -27.6, SN);
        P.nel(0xf2ecdc, [-12, 8.5, -27.6], [12, 8.5, -27.6], [12, 8.5, -9.4], [-12, 8.5, -9.4]);
        P.kast(VA, -1.6, 0, -9.48, 1.6, 3.6, -9.4); P.kast(TU, -1.3, 0, -9.52, 1.3, 3.3, -9.4);
        for (const s of [-1, 1]) { P.kast(VA, s * 12 - .12, 7.6, -27.6, s * 12 + .12, 8, -9.4); for (let i = 0; i < 5; i++) { const z = -11.6 - i * 3; P.toru(VA, s * 10, 0, z, .42, .42, .4, 10); P.toru(VA, s * 10, .4, z, .3, .24, 6.9, 10); P.toru(KU, s * 10, 7.3, z, .26, .46, .4, 10); P.kast(VA, s * 10 - .5, 7.7, z - .5, s * 10 + .5, 8.5, z + .5); K.ring(s * 10, z, .4, 0, 8); }
          for (let i = 0; i < 4; i++) { const z = -13.1 - i * 3; aken(P, s * 11.98, 2.2, z, -s * H2, 1.3, 3.2); for (const d of [-.95, .95]) P.kast(PU, s * 11.8 - .06, 1.6, z + d - .2, s * 11.8 + .06, 6.2, z + d + .2); } }
        P.kast(TU, -9, 0, -27.6, 9, .9, -23.6); P.kast(0x8a6a44, -9, .9, -27.6, 9, .92, -23.6); P.kast(TU, -7, 0, -23.6, 7, .25, -23); P.kast(TU, -9, 0, -23.6, -7, .6, -23); P.kast(TU, -9, 0, -23, -7, .3, -22.4);
        K.takista(-7, 0, -23.65, 9, .9, -23.55); for (const x of [-9, 9]) K.takista(x - .05, 0, -27.6, x + .05, .85, -23.6); for (const x of [-12, 9]) K.pind(x, -27.6, x + 3, -23, 0);
        for (let i = 0; i < 30; i++) { const x = -10.5 + i * .72; P.kast(i % 2 ? PU : 0x701820, x, .9, -27.55 + (i % 2) * .1, x + .74, 7.2, -27.3 + (i % 2) * .12); }
        for (const s of [-1, 1]) for (let i = 0; i < 5; i++) { const x = s * (10.2 - i * .45); P.kast(i % 2 ? PU : 0x701820, x - .24, .9, -23.9 + (i % 2) * .1, x + .24, 7.4, -23.6); }
        P.kast(PU, -10.8, 6.9, -23.9, 10.8, 7.8, -23.55);
        P.kast(0x141418, 3.4, 1.55, -26.6, 6, 2, -25); for (const [x, z] of [[3.6, -26.4], [5.8, -26.4], [4.7, -25.2]]) P.kast(0x141418, x - .07, .9, z - .07, x + .07, 1.55, z + .07); P.kast(0xf4f0e4, 3.6, 1.72, -25, 5.8, 1.8, -24.75); P.kast(0x141418, 4.2, 1.35, -24.4, 5.2, 1.45, -24); K.takista(3.4, .9, -26.6, 6, 2.1, -24.7);
        const silt = K.silt('KULTUUR KÕIGILE', 7, .8, { bg: '#8a1f28', fg: '#f4e6b0' }); silt.position.set(0, 6.3, -27.1);
        for (const z of [-13.5, -18.5]) { const x = 0; P.toru(0x8a6a2a, x, 6.7, z, .03, .03, 1.8, 4); P.toru(KU, x, 6, z, .12, .34, .7, 8); for (const [r, y, n] of [[1.5, 5.8, 14], [.8, 6.45, 8]]) for (let i = 0; i < n; i++) { const a = i / n * PI * 2, b = (i + 1) / n * PI * 2, X = x + Math.sin(a) * r, Z = z + Math.cos(a) * r; P.nel(KU, [X, y, Z], [x + Math.sin(b) * r, y, z + Math.cos(b) * r], [x + Math.sin(b) * r, y + .09, z + Math.cos(b) * r], [X, y + .09, Z]); P.nel(KU, [x + Math.sin(b) * r, y, z + Math.cos(b) * r], [X, y, Z], [X, y + .09, Z], [x + Math.sin(b) * r, y + .09, z + Math.cos(b) * r]); P.toru(K.mat(0xfff2c8, { emissive: 0xffd870 }), X, y + .09, Z, .05, .03, .3, 5); P.toru(K.mat(0xdff0ff, { emissive: 0x506a80 }), X, y - .35, Z, .01, .09, .24, 4); } }
        for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { const z = -11 - i * 2.1; K.asi('tool', s * 11.2, z, -s * H2); }
        for (const z of [-13, -17.3]) K.iste(-11.2, z, H2, { h: .45 });
        P.lopp(); K.valgus(0, 5.6, -13.5, 0xffe6b0, 11, 18); K.valgus(0, 5.6, -19, 0xffe6b0, 10, 18); K.valgus(0, 5, -25, 0xffd0c0, 7, 10);
        const bajaan = K.inimene({ x: -4, z: -25.4, y: .9, a: 0, nimi: 'akordionist Kolja', pose: 'seisab', jutt: ['oskan kolm lugu', 'neljas on esimene tagurpidi', 'tantsige, muidu lähen koju'], look: { top: 0x223a2a, hair: 0x6a4a2a, age: 51 } });
        const paar = [K.inimene({ x: -4.5, z: -17, a: H2, nimi: 'tantsutädi Nadja', pose: 'tantsib', jutt: ['poiss, sa astud varbale', 'juhi või lase juhtida', 'selles saalis abiellusin kaks korda'], look: { top: 0xb83a5a, hair: 0xd8c090, age: 68, female: 1 } }), K.inimene({ x: -3.5, z: -17, a: -H2, nimi: 'härra Arvo', pose: 'tantsib', jutt: ['neljas lugu jalad surevad', 'mu põlv on siin kaasa tantsinud'], look: { top: 0x2a2a34, hair: 0xc0c0c0, age: 72 } })];
        let tants = null;
        const lopeta = () => { const g = G(); if (!tants) return; if (g.P.sc === tants) { g.P.sc = null; g.P.p.set(tants.x, tants.y + .05, tants.z); } tants = null; };
        K.tegu({ id: 'tantsi', x: 0, z: -16, r: 4.5, label: 'Tantsi', fn: () => { const g = G(), c = g.koht?.(K, 0, -16, 0, 0); if (!c || g.P.sc) return; const q = tants = g.P.sc = { x: c.x, y: c.y, z: c.z, face: c.face, cam: [c.face + PI, .32, 5], out: [c.x, c.y, c.z, c.face], pose: (m, t) => { q.face = c.face + Math.sin(t * 1.7) * 2.2; m.armL?.rotation.set(-1.3 + Math.sin(t * 6) * .5, 0, .6); m.armR?.rotation.set(-1.3 - Math.sin(t * 6) * .5, 0, -.6); m.legL?.rotation.set(Math.max(0, Math.sin(t * 6)) * -.5, 0, 0); m.legR?.rotation.set(Math.max(0, -Math.sin(t * 6)) * -.5, 0, 0); } }; o.tantse = (o.tantse || 0) + 1; heli(K, 'muss', .5); g.say(bajaan, K.pick(['valss!', 'polka!', 'see on aeglane, hoia kinni']), 2.4); if (o.tantse == 1) g.add(150, 'tantsisid kultuurimajas'); hiljem(K, 4, () => tants === q && g.say(paar[0], K.pick(['päris kenasti', 'puus liigub veel', 'ära loe samme valju häälega']), 2.4)); hiljem(K, 14, () => tants === q && lopeta()); } });
        K.tegu({ id: 'aitab', x: 0, z: -16, r: 6, sc: 1, on: () => !!tants, label: 'Lõpeta tants', fn: lopeta });
        K.tegu({ id: 'klaver', x: 4.7, z: -23.9, y: .9, r: 1.5, label: 'Klimberda klaverit', fn: () => { const g = G(); heli(K, 'klaver', .9); g.say(bajaan, K.pick(['see klahv on katki', 'peaaegu viis', 'mitte nii kõvasti']), 2.4); if (!o.klaver) { o.klaver = 1; g.add(60, 'mängisid klaverit'); } } });
        K.tegu({ id: 'kone', x: 0, z: -24.6, y: .9, r: 2, label: 'Pea lavalt kõne', fn: () => { const g = G(); g.say(g.P, K.pick(['kallid kaasmaalased, kus siin vets on', 'mul on üks ettepanek: õlu', 'tänan auhinna eest, mida pole']), 3); hiljem(K, 3, () => g.say(paar[1], K.pick(['BRAAVO', 'istu maha', 'pikemalt enam ei saa v']), 2.4)); if (!o.kone) { o.kone = 1; g.add(80, 'pidasid lavalt kõne'); } } });
        K.uks(0, -9.55, PI, { to: 'fuajee', label: 'Mine fuajeesse', w: 2.4 });
      } }
    }, tapp: []
  });
}
