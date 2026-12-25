// Pärnu kuursaal ja rannapromenaad: kollane puidust kuursaal päris piirjoonel, sees suur õllesaal lavaga, taga puust kõlakoda laulupeoks, mere pool promenaad. Frame: origin eesukse ees, +z mere poole (Mere pst), +x piki fassaadi.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, H = 6.4;
  const KOLL = 0xe8c97a, VALGE = 0xf4f0e2, KATUS = 0x8a3f30, PUU = 0x9a6c3c, TUME = 0x4a2c1a, ROH = 0x3f6a52;
  const NURGAD = [[-10.5, -25.1], [17.4, -25], [17.4, -38.6], [29.4, -38.7], [29.1, 0], [-31.8, 0], [-31.8, -40.3], [-10.4, -40.4]];
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    return { kolm, nel, kast(m, x0, y0, z0, x1, y1, z1) { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } } };
  };
  let AK;
  const aknad = K => { if (AK) return AK; AK = K.tex(256, 256, g => { const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }; F('#e8c97a', 0, 0, 256, 256); for (let x = 0; x < 256; x += 18) F('#d4b262', x, 0, 2, 256); F('#f4f0e2', 0, 0, 256, 14); F('#f4f0e2', 0, 244, 256, 12); F('#f4f0e2', 0, 0, 12, 256); g.fillStyle = '#f4f0e2'; g.fillRect(58, 66, 140, 156); g.beginPath(); g.arc(128, 90, 70, PI, 0); g.fill(); g.fillStyle = '#3a5262'; g.fillRect(70, 90, 116, 122); g.beginPath(); g.arc(128, 90, 58, PI, 0); g.fill(); F('#f4f0e2', 125, 32, 6, 180); F('#f4f0e2', 70, 118, 116, 6); F('#f4f0e2', 70, 164, 116, 5); }); AK.map.wrapS = AK.map.wrapT = T.RepeatWrapping; return AK; };
  // hipped roof over a rectangle
  const katus = (P, x0, z0, x1, z1, y, h) => {
    const o = .7; x0 -= o; x1 += o; z0 -= o; z1 += o; const w = x1 - x0, d = z1 - z0, k = Math.min(w, d) / 2, A = [x0, y, z1], B = [x1, y, z1], C = [x1, y, z0], D = [x0, y, z0];
    if (w >= d) { const m = (z0 + z1) / 2, E = [x0 + k, y + h, m], F = [x1 - k, y + h, m]; P.nel(KATUS, A, B, F, E); P.nel(KATUS, C, D, E, F); P.kolm(KATUS, B, C, F); P.kolm(KATUS, D, A, E); }
    else { const m = (x0 + x1) / 2, E = [m, y + h, z1 - k], F = [m, y + h, z0 + k]; P.nel(KATUS, B, C, F, E); P.nel(KATUS, D, A, E, F); P.kolm(KATUS, A, B, E); P.kolm(KATUS, C, D, F); }
  };
  const kere = (K, P, lahe) => {
    NURGAD.forEach(([ax, az], i) => {
      const [bx, bz] = NURGAD[(i + 1) % NURGAD.length], L = Math.hypot(bx - ax, bz - az);
      P.nel(lahe ? aknad(K) : KOLL, [bx, -.8, bz], [ax, -.8, az], [ax, H, az], [bx, H, bz], [[0, -.25], [Math.round(L / 3), -.25], [Math.round(L / 3), 2], [0, 2]]);
    });
    katus(P, -31.8, -25, 29.3, 0, H, 4.6); katus(P, -31.8, -40.3, -10.4, -24, H, 3.6); katus(P, 17.4, -38.7, 29.4, -24, H, 3.2);
    // middle pavilion with gable and tower on the front
    P.kast(KOLL, -6, H - .1, -5, 6, 9.2, .25); P.kolm(KOLL, [-6, 9.2, .25], [6, 9.2, .25], [0, 12.4, .25]);
    P.nel(KATUS, [-6.6, 9.1, .6], [0, 12.7, .6], [0, 12.7, -9], [-6.6, 9.1, -9]); P.nel(KATUS, [0, 12.7, .6], [6.6, 9.1, .6], [6.6, 9.1, -9], [0, 12.7, -9]);
    P.kast(VALGE, -1.6, 11.6, -4, 1.6, 14.4, -.8); P.kolm(KATUS, [-2, 14.4, -.4], [2, 14.4, -.4], [0, 17.2, -2.4]); P.kolm(KATUS, [2, 14.4, -.4], [2, 14.4, -4.4], [0, 17.2, -2.4]); P.kolm(KATUS, [2, 14.4, -4.4], [-2, 14.4, -4.4], [0, 17.2, -2.4]); P.kolm(KATUS, [-2, 14.4, -4.4], [-2, 14.4, -.4], [0, 17.2, -2.4]);
    for (const x of [-4.2, 0, 4.2]) { P.kast(VALGE, x - 1.1, 6.7, .25, x + 1.1, 8.9, .32); P.kast(0x3a5262, x - .85, 6.95, .25, x + .85, 8.65, .36); P.kast(VALGE, x - .05, 6.95, .3, x + .05, 8.65, .4); }
  };
  Koht({
    id: 'parnu_rannasalong', nimi: 'Pärnu kuursaal ja rannapromenaad', x: -13116, z: 117229.3, a: -.6283, r: 90, kaugus: 450, etak: [104382], takso: [-13110, 117242, -.6283],
    valis(K) {
      const P = Pliiats(K), G = () => K.G, o = K.o, gy = (x, z) => { const [u, v] = K.linna(x, z); return K.G.W.ground(u, v) - K.raam.y; };
      kere(K, P, 1);
      K.takista(-31.8, -2, -25, 29.4, H, -.05); K.takista(-31.8, -2, -40.3, -10.4, H, -25); K.takista(17.4, -2, -38.7, 29.4, H, -25);
      // terrace on the sea side
      K.pind(-12, -.1, 12, 4.6, .1); P.kast(PUU, -12, -.6, 0, 12, .1, 4.6);
      for (const x of [-12, -8, -4, 4, 8, 12]) { P.kast(VALGE, x - .12, .1, 4.3, x + .12, 3.3, 4.55); K.ring(x, 4.42, .16, 0, 3); }
      P.nel(ROH, [-12.4, 3.3, 4.8], [12.4, 3.3, 4.8], [12.4, 4.2, .05], [-12.4, 4.2, .05]); P.kast(VALGE, -12.4, 3.2, 4.6, 12.4, 3.34, 4.85);
      P.kast(TUME, -1.1, .1, -.05, 1.1, 2.7, .08); P.kast(VALGE, -1.3, 2.7, -.05, 1.3, 2.9, .14); P.kast(0xd8b050, -.14, 1.2, .08, -.04, 1.4, .13); P.kast(0xd8b050, .04, 1.2, .08, .14, 1.4, .13);
      const s = K.silt('PÄRNU KUURSAAL', 7, .8, { bg: '#4a2c1a', fg: '#f6e6b0' }); s.position.set(0, 4.65, .5);
      for (const x of [-7.5, -3.5, 5.5, 9.5]) { P.kast(PUU, x - .5, .78, 1.9, x + .5, .84, 2.9); P.kast(TUME, x - .06, .1, 2.34, x + .06, .78, 2.46); P.kast(0xe8a828, x - .15, .84, 2.3, x + .01, 1.08, 2.46); P.kast(VALGE, x - .15, 1.08, 2.3, x + .01, 1.14, 2.46); K.takista(x - .5, 0, 1.9, x + .5, .85, 2.9); K.iste(x - .9, 2.4, H2, { h: .45, y: .1 }); P.kast(PUU, x - 1.1, .1, 2.15, x - .7, .55, 2.65); }
      K.uks(0, .3, 0, { to: 'saal', label: 'Mine õllesaali', y: .1, w: 2.2 });
      K.inimene({ x: 3, z: 3.4, a: -.3, y: .1, nimi: 'uksehoidja Raivo', pose: 'seisab', jutt: ['Eesti suurim kõrts, mõtle selle üle', 'papud jalas, võib küll', 'sees on kõvem kui meri', 'su sõber küsis juba garderoobis õlut', 'kõlakoda on maja taga'], look: { top: 0x1a1a1e, hair: 0x555048, age: 46 } });
      // kõlakoda behind the house, facing into the courtyard
      const Z = -49, g0 = gy(3, Z + 3), Y = g0 + .45, n = 10, R = 7, kaar = (i, r, d) => { const a = -H2 + i / n * PI; return [3 + Math.sin(a) * r, Y + Math.cos(a) * r * .75, Z + d]; };
      P.kast(PUU, -4.4, g0 - .8, Z - 2.6, 10.4, Y, Z + 2.6); K.pind(-4.4, Z - 2.6, 10.4, Z + 2.6, Y);
      for (let i = 0; i < n; i++) { const c = i % 2 ? 0xc49a5c : 0xb0854a; P.nel(c, kaar(i, R * .55, -2.5), kaar(i + 1, R * .55, -2.5), kaar(i + 1, R * .8, -.4), kaar(i, R * .8, -.4)); P.nel(c, kaar(i, R * .8, -.4), kaar(i + 1, R * .8, -.4), kaar(i + 1, R, 2.2), kaar(i, R, 2.2)); P.nel(0x7a5a34, kaar(i + 1, R * .55, -2.5), kaar(i, R * .55, -2.5), kaar(i, R, 2.2), kaar(i + 1, R, 2.2)); P.kolm(c, [3, Y, Z - 2.5], kaar(i, R * .55, -2.5), kaar(i + 1, R * .55, -2.5)); P.nel(VALGE, kaar(i, R, 2.22), kaar(i + 1, R, 2.22), kaar(i + 1, R + .35, 2.22), kaar(i, R + .35, 2.22)); }
      K.takista(-4.2, g0, Z - 2.7, 10.2, Y + 4, Z - 2.1); K.takista(-4.4, g0, Z - 2.2, -3.6, Y + 3, Z + 2); K.takista(9.6, g0, Z - 2.2, 10.4, Y + 3, Z + 2);
      for (let r = 0; r < 4; r++) for (const x of [-1.6, 7.6]) { const z = -42.6 + r * 3.2, g = gy(x, z); P.kast(PUU, x - 3, g + .36, z - .2, x + 3, g + .45, z + .2); for (const d of [-2.7, 2.7]) P.kast(TUME, x + d - .1, g - .3, z - .15, x + d + .1, g + .36, z + .15); K.takista(x - 3, g - .5, z - .2, x + 3, g + .44, z + .2); if (r % 2) K.iste(x + 1, z, PI, { h: .45, y: g }); }
      const juht = K.inimene({ x: 3, z: Z + .6, a: 0, y: Y, nimi: 'dirigent Helmi', pose: 'seisab', jutt: ['tenorid puudu, sina kõlbad', 'vaata kätt, mitte õlut', 'kaks tuhat häält, tule ise kolmandaks', 'mere tuul viib alti minema'], look: { top: 0xf4f0e2, female: 1, hair: 0xb8b0a0, age: 63, glasses: 1 } });
      K.inimene({ x: -.6, z: Z, a: .2, y: Y, nimi: 'laulja Tiit', pose: 'seisab', jutt: ['mina laulan bassi ja ka sopranit', 'sõnad kirjutasin käe peale, käsi higistas', 'pärast on õlu, enne ka'], look: { top: 0x2f4a78, age: 57 } });
      K.tegu({ id: 'laula', x: 3, z: Z + 2, y: Y, r: 2.4, label: 'Laula laulupeol', fn: () => { const k = o.laul = (o.laul || 0) + 1; G().fx?.('choir'); G().say(G().P, ['MU ISAMAA ON MINU ÕLU', 'LAA LAA KOSE ÄÄRES', 'refrään tuli, sõnad mitte', 'ÜKS VEEL, KÕIK KOOS'][(k - 1) % 4], 3); G().hiljem(3.2, () => G().say(juht, ['südamest, aga mööda', 'pool publikut nuttis', 'järgmine kord suu lahti', 'peaaegu nagu koor'][(k - 1) % 4], 2.6)); if (k == 1) G().add(150, 'laulsid Pärnu kõlakojas'); } });
      // promenade on the sea side: lamps, benches, a low rail and the sign
      for (let x = -28; x <= 28; x += 8) { const g = gy(x, 62); P.kast(TUME, x - .08, g - .5, 61.9, x + .08, g + 3.3, 62.06); P.kast(0xfff0c0, x - .22, g + 3.3, 61.76, x + .22, g + 3.75, 62.2); P.kast(TUME, x - .3, g + 3.75, 61.68, x + .3, g + 3.85, 62.28); K.ring(x, 62, .14, g - 1, g + 3); }
      for (const x of [-24, -8, 8, 24]) { const g = gy(x, 61); P.kast(VALGE, x - 1.1, g + .4, 60.7, x + 1.1, g + .47, 61.2); P.kast(VALGE, x - 1.1, g + .6, 60.62, x + 1.1, g + .95, 60.7); for (const d of [-.9, .9]) P.kast(TUME, x + d - .06, g - .3, 60.65, x + d + .06, g + .6, 61.15); K.takista(x - 1.1, g - .5, 60.6, x + 1.1, g + .47, 61.2); K.iste(x, 60.95, 0, { h: .46, y: g }); }
      const sg = gy(-14, 63); P.kast(TUME, -15.8, sg - .5, 63, -15.65, sg + 2, 63.15); P.kast(TUME, -12.35, sg - .5, 63, -12.2, sg + 2, 63.15);
      const s2 = K.silt('RANNAPROMENAAD\nkõnni aeglaselt, sa puhkad', 3.8, .9, { bg: '#2f6f8f' }); s2.position.set(-14, sg + 2, 63.2);
      const daam = K.inimene({ x: 4, z: 63.5, a: PI, y: gy(4, 63.5), nimi: 'jalutaja proua Leida', pose: 'seisab', jutt: ['suvepealinn, noormees, sirge selg', 'ma käin siin iga päev edasi-tagasi', 'jäätis sulab kiiremini kui pension', 'te lõhnate kuursaali järele'], look: { top: 0xb04a6a, female: 1, hair: 0xe4e0da, age: 74, glasses: 1 } });
      K.tegu({ id: 'jaluta', x: 0, z: 62, y: gy(0, 62), r: 3, label: 'Hinga mereõhku', fn: () => { const k = o.ohk = (o.ohk || 0) + 1; G().varu.elu?.lahe(10); G().say(G().P, ['oo see on meri', 'vetika lõhn, ehtne', 'kopsud ehmatasid ära'][(k - 1) % 3], 2.4); if (k == 1) { G().add(40, 'jalutasid promenaadil'); G().say(daam, 'näete, polnudki valus', 2.4); } } });
      P.lopp();
    },
    kauge(K) { const P = Pliiats(K); kere(K, P, 0); P.lopp(); },
    sees: {
      saal: { h: 6, valgus: { taevas: 0xffe8c8, maa: 0x6a4a30 }, tee(K) {
        const P = Pliiats(K), G = () => K.G, o = K.o, X0 = -28, X1 = 26, Z0 = -23, Z1 = -.4, h = 5.6, SE = K.mat(0xd9b06a, { emissive: 0x2a2010 });
        K.pind(X0, Z0, X1, Z1, 0); for (let i = 0; i < 27; i++) P.nel(i % 2 ? 0x8d6b48 : 0x7e5c3c, [X0 + i * 2, 0, Z1], [X0 + i * 2 + 2, 0, Z1], [X0 + i * 2 + 2, 0, Z0], [X0 + i * 2, 0, Z0]);
        P.nel(SE, [X0, 0, Z0], [X1, 0, Z0], [X1, h, Z0], [X0, h, Z0]); P.nel(SE, [X1, 0, Z1], [X0, 0, Z1], [X0, h, Z1], [X1, h, Z1]); P.nel(SE, [X0, 0, Z1], [X0, 0, Z0], [X0, h, Z0], [X0, h, Z1]); P.nel(SE, [X1, 0, Z0], [X1, 0, Z1], [X1, h, Z1], [X1, h, Z0]); P.nel(0xc8a878, [X0, h, Z0], [X1, h, Z0], [X1, h, Z1], [X0, h, Z1]);
        for (let x = X0 + 6; x < X1; x += 6) P.kast(TUME, x - .15, h - .35, Z0, x + .15, h, Z1);
        K.takista(X0 - 1, -1, Z0 - 1, X1 + 1, h, Z0); K.takista(X0 - 1, -1, Z1, X1 + 1, h, Z1 + .3); K.takista(X0 - 1, -1, Z0, X0, h, Z1); K.takista(X1, -1, Z0, X1 + 1, h, Z1);
        for (let x = X0 + 4; x < X1 - 2; x += 5) if (Math.abs(x) > 3) { P.kast(VALGE, x - 1, 1.2, Z1 - .04, x + 1, 3.6, Z1 + .02); P.kast(0x9cc4dc, x - .85, 1.35, Z1 - .08, x + .85, 3.45, Z1); P.kast(VALGE, x - .05, 1.35, Z1 - .1, x + .05, 3.45, Z1); }
        P.kast(TUME, -1.1, 0, Z1 - .06, 1.1, 2.7, Z1 + .02); K.uks(0, -.7, PI, { to: null, label: 'Mine välja', w: 2.2 });
        // long bar with taps and barrels
        P.kast(PUU, -20, 0, -20.6, -6, 1.05, -19.8); P.kast(TUME, -20.2, 1.05, -20.7, -5.8, 1.13, -19.7); K.takista(-20.2, 0, -20.7, -5.8, 1.15, -19.7);
        for (let i = 0; i < 6; i++) { const x = -18.5 + i * 2.2; K.mesh(K.cyl(.55, .55, 1.1, 10), K.mat(PUU), x, 2.2, Z0 + .6).rotation.x = H2; P.kast(TUME, x - .6, 1.55, Z0, x + .6, 1.65, Z0 + 1.2); P.kast(0xc8ccd0, x - .05, 1.13, -20.3, x + .05, 1.55, -20.2); P.kast(0xd8b050, x - .08, 1.55, -20.3, x + .08, 1.72, -20.14); }
        const s = K.silt('ÕLU ON. KÜSI VEEL', 6, .7, { bg: '#2c4a34', fg: '#f6e6b0' }); s.position.set(-13, 3.9, Z0 + .05);
        // long tables and benches
        for (const x of [-20, -12, -4, 4]) for (const z of [-13.5, -6.5]) { P.kast(PUU, x - 2.4, .74, z - .5, x + 2.4, .82, z + .5); for (const d of [-2, 2]) P.kast(TUME, x + d - .1, 0, z - .35, x + d + .1, .74, z + .35); K.takista(x - 2.4, 0, z - .5, x + 2.4, .83, z + .5); for (const s of [-1, 1]) { P.kast(PUU, x - 2.4, .38, z + s * 1.05 - .2, x + 2.4, .45, z + s * 1.05 + .2); for (const d of [-2.1, 2.1]) P.kast(TUME, x + d - .08, 0, z + s * 1.05 - .15, x + d + .08, .38, z + s * 1.05 + .15); K.takista(x - 2.4, 0, z + s * 1.05 - .2, x + 2.4, .44, z + s * 1.05 + .2); } for (const d of [-1.5, .4, 1.6]) { P.kast(0xe8a828, x + d - .09, .82, z - .1, x + d + .09, 1.08, z + .08); P.kast(VALGE, x + d - .09, 1.08, z - .1, x + d + .09, 1.15, z + .08); } K.iste(x - .8, z + 1.05, PI, { h: .45 }); }
        // stage at the far end
        P.kast(TUME, 17, 0, -20, X1, .45, -4); K.pind(17, -20, X1, -4, .45); P.kast(0x8a2430, X1 - .1, .45, -20, X1, 4.6, -4); for (let i = 0; i < 9; i++) P.kast(0x6e1a26, X1 - .2, .45, -19.6 + i * 1.8, X1 - .1, 4.6, -19 + i * 1.8);
        for (const z of [-18.5, -5.5]) { P.kast(0x202024, 23.5, .45, z - .6, 24.5, 2, z + .6); K.takista(23.5, 0, z - .6, 24.5, 2, z + .6); }
        P.lopp(); K.valgus(-13, 4.6, -15, 0xffd8a0, 12, 24); K.valgus(3, 4.6, -9, 0xffe0b0, 12, 24); K.valgus(20, 4, -12, 0xff9a70, 9, 16);
        const baarman = K.inimene({ x: -13, z: -21.6, a: 0, nimi: 'baarmen Kadri', pose: 'tootab', jutt: ['suur või väga suur', 'liitrist väiksemat ma ei näe', 'kuursaalis ei nuteta, siin lauldakse', 'kolm minutit sulgemiseni, nali, pole'], look: { top: 0x2c4a34, female: 1, hair: 0x8a4a2a, age: 29 } });
        const laulik = K.inimene({ x: 21, z: -12, y: .45, a: -H2, nimi: 'ansambli Vello', pose: 'tootab', jutt: ['järgmine lugu on sama mis eelmine', 'soovilugu maksab õlle', 'mul on akordion ja kannatus'], look: { top: 0xb8342a, hair: 0x999999, age: 61 } });
        K.inimene({ x: 20, z: -8, y: .45, a: -H2 - .3, nimi: 'taustalaulja Merle', pose: 'tantsib', jutt: ['tantsi, põrand kannatab', 'ma laulan ainult refrääne'], look: { top: 0x3a5ab0, female: 1, age: 38 } });
        const onu = K.inimene({ x: -12.8, z: -12.45, a: PI, nimi: 'onu Ants', pose: 'istub', jutt: ['ma tulin üheks, see oli teisipäeval', 'su sõbrad võlgnevad mulle kannu', 'pink on pikk, räägi sama pikalt'], look: { top: 0x55684a, hair: 0xc0c0c0, age: 69 } });
        K.inimene({ x: 4.8, z: -5.45, a: PI, nimi: 'turist Jaana', pose: 'istub', jutt: ['meillä on sauna, teillä õlu', 'kippis või terviseks', 'ma jäin praamist maha'], look: { top: 0xd85a8a, female: 1, age: 41 } });
        K.tegu({ id: 'olu', x: -13, z: -18.9, r: 1.8, label: 'Osta õlu, 4 €', fn: () => { const g = G(); if (g.S.hand) return g.toast('Käed on täis', 'bad'); if (!g.maksa(4)) return g.say(baarman, 'tasku tühi, kraan kinni', 2.4); g.take('beer'); g.say(baarman, K.pick(['palun, ära vala', 'vaht on tasuta', 'see on väike, meie mõistes']), 2.4); if (!o.olu) { o.olu = 1; g.add(50, 'ostsid kuursaalist õlut'); } } });
        K.tegu({ id: 'kokku', x: -4, z: -10, r: 1.8, label: 'Löö kannud kokku', fn: () => { const g = G(), k = o.kokku = (o.kokku || 0) + 1; g.fx?.('clank'); g.say(g.P, ['TERVISEKS', 'PÕHJANI', 'üks kild lendas'][(k - 1) % 3], 2); g.hiljem(1.2, () => g.say(onu, K.pick(['elagu suvi', 'mina juba löön', 'kõvemini, ma ei kuulnud']), 2.2)); if (k == 1) g.add(40, 'lõid võõrastega kokku'); } });
        K.tegu({ id: 'kaasa', x: 16, z: -12, r: 2, label: 'Laula kaasa', fn: () => { const g = G(), k = o.kaasa = (o.kaasa || 0) + 1; g.fx?.('accordion'); g.say(g.P, ['SAAREMAA VALSS, PEAAEGU', 'OOO MERI MERI', 'na na na, sõnu pole'][(k - 1) % 3], 3); g.hiljem(2.6, () => g.say(laulik, K.pick(['mikker on minu', 'sina jää saali', 'publik andis andeks']), 2.4)); if (k == 1) g.add(90, 'laulsid õllesaalis'); } });
      } }
    }, tapp: []
  });
}
