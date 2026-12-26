// Narva-Jõesuu, the Meresuu spa as "Merelõust": a tall glazed hotel over a low water centre with slides; inside the hall, the pool hall (slide, waves, bubble tub) and the saunas. Frame: the front door, +z out to Aia street.
{
  const PI = Math.PI, H = PI / 2;
  const P0 = [[39.9, -5.3], [37.1, -5.3], [37.1, 4.6], [16, 4.8], [16, .1], [-5.3, -.1], [-5.2, -6.5], [-17.2, -6.3], [-17.2, -24.5], [-26.1, -24.4], [-38.5, -37.4], [-42.1, -33.7], [-58, -50.2], [-32.8, -74.7], [-16.4, -58.1], [-19.9, -54.9], [-11.8, -46.3], [-19.7, -38.5], [-17.2, -37.3], [21.8, -37.2], [21.9, -30.2], [27.8, -30.3], [27.9, -23.8], [40, -23.7]];
  const klaas = (K, IDA) => IDA.muster(K, 128, 128, g => { g.fillStyle = '#eef1f2'; g.fillRect(0, 0, 128, 128); const q = g.createLinearGradient(0, 30, 128, 128); q.addColorStop(0, '#7fc4de'); q.addColorStop(.5, '#2f6f9a'); q.addColorStop(1, '#4f98bc'); g.fillStyle = q; g.fillRect(0, 34, 128, 94); g.fillStyle = '#dfe6e8'; g.fillRect(0, 34, 4, 94); g.fillRect(62, 34, 4, 94); g.fillStyle = 'rgba(255,255,255,.25)'; g.beginPath(); g.moveTo(14, 128); g.lineTo(44, 34); g.lineTo(58, 34); g.lineTo(28, 128); g.fill(); });
  const tube = (K, pts, r, col, a = 1) => { const T = K.T, c = new T.CatmullRomCurve3(pts.map(p => new T.Vector3(...p))), m = K.mat(col, { side: T.DoubleSide, ...(a < 1 ? { transparent: true, opacity: a } : {}) }); const q = K.mesh(new T.TubeGeometry(c, pts.length * 7, r, 9, false), m); return q; };
  const spiraal = (x, z, r, y0, y1, ring, a0 = 0) => Array.from({ length: Math.round(ring * 8) + 1 }, (_, i) => { const k = i / Math.round(ring * 8), a = a0 + k * ring * PI * 2; return [x + Math.sin(a) * r, y0 + (y1 - y0) * k, z + Math.cos(a) * r]; });

  Koht({
    id: 'narvajoesuu_meresuu', nimi: 'Merelõust spaa', x: 186281.6, z: -9319.8, a: 1.85, r: 85, kaugus: 800, etak: [631066], takso: [186297, -9324, 1.85],
    valis(K) {
      const IDA = window.IDA, P = IDA.pliiats(K), M = klaas(K, IDA), VA = K.mat(0xeef0ee), KA = K.mat(0x8f9aa0);
      IDA.hoone(K, P, P0, 0, 8.4, M, KA, { bw: 3.2, bh: 4.2, aar: VA, sokkel: K.mat(0x6a6f72) });
      const T0 = [[-15, -8], [19, -8], [20.5, -20], [19, -33], [-15, -33], [-16.5, -20]];
      IDA.hoone(K, P, T0, 8.4, 36.6, M, KA, { bw: 3, bh: 3.2, aar: VA, kova: false });
      for (let y = 14.8; y < 36; y += 6.4) for (let i = 0; i < T0.length; i++) { const a = T0[i], b = T0[(i + 1) % T0.length]; P.kast(VA, Math.min(a[0], b[0]) - .1, y, Math.min(a[1], b[1]) - .1, Math.min(a[0], b[0]) + .3, y + .25, Math.min(a[1], b[1]) + .3); }
      P.kast(VA, -12, 36.6, -28, 16, 39, -13); P.kast(0x2f6f9a, -16.8, 36.4, -10, 20.8, 36.9, -7.7);
      IDA.silt(K, 'MERELÕUST SPAA', 2, 37.8, -12.9, 0, 20, 2.2, { bg: '#14506e', fg: '#ffffff' }); IDA.silt(K, 'MERELÕUST', 16.1, 37.8, -20.5, H, 13, 2.2, { bg: '#14506e', fg: '#ffffff' });
      P.kast(VA, -4.4, 3.3, -.1, 4.4, 3.65, 3.6); P.kast(0x2f8fb8, -4.45, 3.38, 3.55, 4.45, 3.58, 3.66); for (const x of [-3.9, 3.9]) { P.toru(0xc8ced2, x, -.3, 3.1, .13, .13, 3.6, 8); K.ring(x, 3.1, .16, -1, 3); }
      IDA.uks(K, P, 0, .02, 0, 0x2a5a72, 2.6); IDA.silt(K, 'SPAA · SAUNAD · LIUTORU', 0, 4.15, 3.62, 0, 7.6, .75, { bg: '#eef0ee', fg: '#14506e' });
      for (const [c, x, z, r, y1, n] of [[0xff8a1f, -36, -52, 5.5, 8.6, 1.6], [0x1f9ad8, -28, -61, 4.2, 8.6, 2.1]]) { tube(K, [[x, 14.6, z], ...spiraal(x, z, r, 14, y1 + .8, n)], .8, c); P.toru(0xc8ced2, x, 8.4, z, .35, .35, 6.6, 8); P.kast(0x5a6268, x - 1.2, 14.6, z - 1.2, x + 1.2, 14.8, z + 1.2); P.toru(0xd0402f, x, 16.6, z, 1.9, 0, 1.1, 8); for (const d of [-1.1, 1.1]) P.toru(0xc8ced2, x + d, 14.8, z + d, .05, .05, 1.8, 5); }
      P.nel(0xb8b4aa, [-2.2, .05, 12], [2.2, .05, 12], [2.2, .05, 0], [-2.2, .05, 0]);
      for (const x of [-7, 7]) { P.kast(0xa89a88, x - .8, -.3, 5.6, x + .8, .45, 7.2); P.toru(0x3f7a44, x, .45, 6.4, .7, 0, 1.6, 7); K.takista(x - .8, -1, 5.6, x + .8, .7, 7.2); }
      P.lopp();
      K.pind(-2.2, -.2, 2.2, 2.2, .06);
      K.uks(0, .2, 0, { to: 'hall', label: 'Astu spaasse', w: 2.6 });
      const uksehoidja = K.inimene({ x: 4.6, z: 4.4, a: -.6, nimi: 'uksemees Sass', pose: 'seisab', jutt: ['sees on 30 kraadi, väljas elu', 'rätik kaasa v', 'liutoru paistab siia ka', 'meri on sealsamas, aga külm'], look: { top: 0x2f8fb8, hair: 0x6a4a2a, age: 31 } });
      K.tegu({ id: 'toru', x: -9, z: 5, r: 2, label: 'Vaata torni', fn: () => { K.G.say(K.G.P, K.pick(['kõrge nagu pohmell', 'üksteist korrust mulli', 'sealt näeb Venemaad ja merd', 'mina üles ei lähe']), 2.4); } });
    },
    kauge(K) { World.ground(186281.6, -9319.8); K.box(-16, 0, -33, 20, 38.8, -8, K.mat(0x6a9ab8), false); K.box(-20, 0, -37, 34, 8.4, 0, K.mat(0xdfe4e6), false); },
    sees: {
      hall: { h: 4, valgus: { taevas: 0xfff8ee, maa: 0x8a8478 }, tee(K) {
        const IDA = window.IDA, P = IDA.pliiats(K), G = () => K.G, o = K.o;
        const sein = K.mat(0xe4eef0), porand = K.mat(0xc9bfa8), lagi = K.mat(0xf6f6f2, { emissive: 0x33332e });
        IDA.tuba(K, P, -11, -13, 11, 0, 4, sein, porand, lagi);
        for (let x = -10; x <= 10; x += 2) P.nel(0x2f8fb8, [x, 2.7, -12.98], [x + 2, 2.7, -12.98], [x + 2, 2.9 + ((x / 2) & 1) * .14, -12.98], [x, 2.9 + ((x / 2) & 1) * .14, -12.98]);
        for (const x of [-5, 0, 5]) for (const z of [-10, -4]) P.kast(K.mat(0xffffff, { emissive: 0xfff2d8 }), x - .5, 3.92, z - .5, x + .5, 3.99, z + .5);
        IDA.uks(K, P, 0, -.02, PI, 0x2a5a72, 2.4); IDA.uks(K, P, -4, -12.97, 0, 0x2f8fb8, 2.2); IDA.uks(K, P, -10.97, -6.5, H, 0xa8764a);
        K.uks(0, 0, PI, { to: null, label: 'Mine välja', w: 2.4 }); K.uks(-4, -13, 0, { to: 'vesi', label: 'Mine vee äärde', w: 2.2 }); K.uks(-11, -6.5, H, { to: 'saun', label: 'Mine sauna' });
        IDA.silt(K, 'BASSEIN JA LIUTORU', -4, 3.3, -12.95, 0, 3.4, .5, { bg: '#14506e', fg: '#fff' }); IDA.silt(K, 'SAUNAD', -10.95, 3.1, -6.5, H, 2.2, .5, { bg: '#7a4a24', fg: '#fff' });
        P.kast(0x2f6f8a, 4.4, 0, -10.2, 9.4, 1.05, -9.4); P.kast(0xeee8da, 4.3, 1.05, -10.3, 9.5, 1.14, -9.3); K.takista(4.3, 0, -10.3, 9.5, 1.2, -9.3); K.asi('arvuti', 8.4, -9.85, PI, { y: 1.14 });
        IDA.silt(K, 'VASTUVÕTT', 6.9, 2.8, -12.95, 0, 3, .55, { bg: '#eef0ee', fg: '#14506e' });
        const liis = K.inimene({ x: 6.6, z: -11.1, a: 0, nimi: 'administraator Liis', pose: 'seisab', jutt: ['pilet on neli tundi, pohmell kauem', 'ujukad peavad olema. kõigil', 'rätik kaks eurot, häbi tasuta', 'liutorus söömine keelatud'], look: { woman: true, top: 0x14506e, hair: 0xd8b060, age: 29 } });
        K.tegu({ id: 'pilet', x: 6.6, z: -8.6, r: 1.6, label: () => o.pilet ? 'Küsi käepaela' : 'Osta pilet, 5 €', fn: () => { const g = G(); if (o.pilet) return g.say(liis, 'käepael on juba käes', 2); if (!g.maksa?.(5)) return g.say(liis, 'ilma rahata ei märjaks', 2.4); o.pilet = 1; g.say(liis, 'sinine pael, ära kaota', 2.4); g.add(40, 'said sinise käepaela'); } });
        P.kast(0x8a5a34, -10, 0, -3.4, -7.6, 1.05, -2.8); P.kast(0xeee8da, -10.1, 1.05, -3.5, -7.5, 1.12, -2.7); K.takista(-10.1, 0, -3.5, -7.5, 1.2, -2.7);
        for (const [x, c] of [[-9.6, 0xff8a1f], [-9.1, 0x5ab04a], [-8.6, 0xd0406f]]) P.toru(c, x, 1.12, -3.1, .1, .12, .32, 8);
        K.inimene({ x: -8.8, z: -1.6, a: PI, nimi: 'mahlamees Ats', pose: 'seisab', jutt: ['porgand, ingver, kahetsus', 'õlut ma ei pressi', 'vitamiin mõjub homme'], look: { top: 0x5ab04a, hair: 0x2a1c14, age: 24 } });
        K.tegu({ id: 'smuuti', x: -8.8, z: -4.3, r: 1.3, label: 'Joo smuutit, 3 €', fn: () => { const g = G(); if (!g.maksa?.(3)) return g.say(g.P, 'raha jäi autosse', 2); g.fx?.('gulp'); g.say(g.P, K.pick(['maitseb nagu muru', 'terve hakkab', 'kus siin õlu on']), 2.2); if (!o.mahl) { o.mahl = 1; g.add(30, 'jõid midagi tervislikku'); } } });
        for (const x of [2.5, 4.6]) { K.asi('diivan', x + 3, -1, PI, { col: 0x2f8fb8 }); }
        K.iste(5.5, -1.05, PI, { h: .45 }); K.iste(7.6, -1.05, PI, { h: .45 }); K.asi('lill', 10.3, -.8, 0); K.asi('lill', -10.3, -12.3, 0); K.asi('akvaarium', 10.4, -5, -H);
        K.asi('kapp', .2, -12.6, 0, { col: 0x5f8fa8 }); K.asi('kapp', 1.5, -12.6, 0, { col: 0x5f8fa8 });
        K.tegu({ id: 'kapp', x: .8, z: -11.4, r: 1.3, label: 'Proovi kappi', fn: () => { const g = G(); o.kapp = (o.kapp || 0) + 1; g.fx?.('hit'); g.say(g.P, ['number 69. muidugi', 'uks kinni, püksid vahele', 'keegi jättis siia vorsti'][(o.kapp - 1) % 3], 2.4); } });
        P.lopp(); K.valgus(0, 3.4, -7, 0xfff2dc, 10, 20);
      } },
      vesi: { h: 8, valgus: { taevas: 0xf2fbff, maa: 0x6a8a90 }, tee(K) {
        const IDA = window.IDA, P = IDA.pliiats(K), G = () => K.G, o = K.o, T = K.T;
        const x0 = -17, x1 = 17, z0 = -40, z1 = -13, h = 8;
        const kahl = IDA.muster(K, 64, 64, g => { g.fillStyle = '#e8f2f2'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#b8d4d8'; g.fillRect(0, 0, 64, 2); g.fillRect(0, 0, 2, 64); });
        const pohi = IDA.muster(K, 64, 64, g => { g.fillStyle = '#54c4d6'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#e8f8fa'; g.fillRect(0, 0, 64, 3); g.fillRect(0, 0, 3, 64); });
        const M = klaas(K, IDA);
        IDA.tuba(K, P, x0, z0, x1, z1, h, kahl, null, K.mat(0x9fc4d8, { emissive: 0x24404c }));
        P.sein(M, x0 + .02, z1 - 2, x0 + .02, z0 + 2, 1, 6.5, 3.2, 2.75); P.sein(M, x0 + 3, z0 + .02, x1 - 9, z0 + .02, 1, 6.5, 3.2, 2.75);
        for (let z = -37; z < z1; z += 6) { P.kast(0xc89a64, x0, 7.5, z - .18, x1, 7.85, z + .18); for (const x of [-8, 2, 12]) P.kast(K.mat(0xffffff, { emissive: 0xfff2d8 }), x - .6, 7.4, z - .12, x + .6, 7.5, z + .12); }
        const B = [-10, -36, 8, -20], [a, b, c, d] = B, deck = (u, v, w, q) => { P.nel(kahl, [u, 0, q], [w, 0, q], [w, 0, v], [u, 0, v], [[u, q], [w, q], [w, v], [u, v]]); K.pind(u, v, w, q, 0); };
        deck(x0, z0, a, z1); deck(c, z0, x1, z1); deck(a, z0, c, b); deck(a, d, c, z1);
        P.nel(pohi, [a, -1, d - 3], [c, -1, d - 3], [c, -1, b], [a, -1, b], [[0, 13], [18, 13], [18, 0], [0, 0]]);
        P.sein(pohi, a, b, c, b, -1, 0, 1, 1); P.sein(pohi, c, d, a, d, -1, 0, 1, 1); P.sein(pohi, a, d, a, b, -1, 0, 1, 1); P.sein(pohi, c, b, c, d, -1, 0, 1, 1);
        for (let i = 0; i < 6; i++) { const z = d - 3 + i * .5, y = -1 + (i + 1) / 6; P.kast(0xdfeef0, -4, -1, z, 2, y - .02, z + .5); }
        K.pind(a, b, c, d - 3, -1); K.pind(a, d - 3, c, d, (x, z) => x > -4 && x < 2 ? -1 + (z - (d - 3)) / 3 : -1);
        for (const [u, v, w, q] of [[a, b - .2, c, b], [a - .2, b, a, d], [c, b, c + .2, d], [a, d, -4, d + .2], [2, d, c, d + .2]]) { P.kast(0x2f8fb8, u, 0, v, w, .14, q); K.takista(u, -1, v, w, .8, q); }
        K.takista(-4.2, -1, d - 3, -4, .8, d); K.takista(2, -1, d - 3, 2.2, .8, d);
        for (const x of [-4.1, 2.1]) { P.kast(0xc8d0d4, x - .04, .9, d - 1.4, x + .04, .98, d + .6); for (const z of [d - 1.4, d + .55]) P.toru(0xc8d0d4, x, -1, z, .04, .04, 1.95, 6); }
        IDA.vesi(K, a, b, c, d, -.22);
        for (const x of [-5.5, 3.5]) for (let i = 0; i < 22; i++) P.kast(i % 3 ? 0xffffff : 0xd0402f, x - .08, -.24, b + .4 + i * .6, x + .08, -.12, b + .8 + i * .6);
        IDA.uks(K, P, -4, z1 - .02, PI, 0x2f8fb8, 2.2); K.uks(-4, z1, PI, { to: 'hall', label: 'Mine fuajeesse', w: 2.2 });
        IDA.silt(K, 'ÄRA KUSE BASSEINI', 4, 3.2, z1 - .04, PI, 5, .7, { bg: '#fff', fg: '#c02a20' });
        const tee = [[14, 5.2, -37.5], [9.5, 4.6, -38], [6.5, 3.9, -35], [9.5, 3.2, -31.5], [12.5, 2.5, -28.5], [10, 1.7, -25.5], [6.5, .9, -26], [4.6, .1, -28], [3.2, -.8, -29.5]];
        tube(K, tee.map(p => [p[0], p[1] + .45, p[2]]), .85, 0xff8a1f, .42);
        for (const [x, y, z] of [tee[2], tee[4], tee[5]]) { if (x > c + .6 || x < a) P.toru(0xc8d0d4, x, 0, z, .14, .14, y - .35, 7), K.ring(x, z, .2, 0, 3); }
        P.kast(0x5a6a72, 13, 4.9, -39.8, 16.8, 5.15, -36); for (const x of [13.2, 16.6]) for (const z of [-36.2, -39.6]) P.toru(0xc8d0d4, x, 0, z, .1, .1, 6.2, 7);
        for (let i = 0; i < 14; i++) P.kast(0x8a9aa2, 14, .1 + i * .36, -31.2 - i * .34, 15.8, .2 + i * .36, -30.8 - i * .34); K.takista(13, 0, -39.8, 16.8, 2, -31);
        IDA.silt(K, 'LIUTORU 45 M', 14.9, 1.9, -30.6, 0, 2.6, .55, { bg: '#ff8a1f', fg: '#1a1a1a' });
        K.tegu({ id: 'liug', x: 14.9, z: -29.7, r: 1.5, label: 'Lase liutorust', fn: () => { const g = G(); IDA.liug(K, tee, 4.5, [1, -27, 0, -1], () => { g.fx?.('splash'); const q = g.koht(K, 3, -29.5); g.puff?.(g.V(q.x, q.y, q.z), 40, 0xd6f4ff, { sp: 2.4, up: 5 }); o.liug = (o.liug || 0) + 1; g.say(g.P, ['AAAAAAA', 'ujukad jäid torusse', 'veel kord', 'vesi ninas, ajud puhtad'][(o.liug - 1) % 4], 2.4); if (o.liug == 1) g.add(150, 'lasid liutorust alla'); if (o.liug == 5) g.add(200, 'viis korda järjest'); }); g.say(g.P, 'ma tulen nüüd', 1.6); } });
        { const x = -13.4, z = -19.5; P.toru(0xdfeef0, x, 0, z, 2, 2, .7, 14); P.toru(0x54c4d6, x, .55, z, 1.75, 1.75, .02, 14); K.ring(x, z, 2.05, 0, 1.2); let aeg = 0; K.tick(dt => { if ((aeg -= dt) > 0) return; aeg = .5; const g = G(), q = g.koht(K, x + (K.rnd() - .5) * 2, z + (K.rnd() - .5) * 2, 0, .7); g.puff?.(g.V(q.x, q.y, q.z), 3, 0xf4fcff, { sp: .3, up: .6, s: .07, life: .8 }); });
          K.tegu({ id: 'mull', x: x + 2.7, z, r: 1.5, label: 'Istu mullivanni', fn: () => { const g = G(); IDA.hoia(K, { x: x + .9, z, y: .12, a: -H, out: [x + 2.7, z, H, 0], sek: 7, kylg: .9, kalle: .5, pose: (m, t) => { g.sitLow?.(m, t); m.armL?.rotation.set(-.3, 0, 1.2); m.armR?.rotation.set(-.3, 0, -1.2); }, lopp: () => { g.say(g.P, K.pick(['selg sulas ära', 'mullid läksid püksi', 'ma elan nüüd siin']), 2.4); if (g.S) g.S.stress = Math.max(0, (g.S.stress || 0) - 15); if (!o.mull) { o.mull = 1; g.add(60, 'ligunesid mullides'); } } }); } });
          IDA.ujuja(K, { x: x - 1, z, y: -.35, a: H, pose: 'seisab', naine: 1, varv: 0xd0406f, age: 66, hair: 0xd8d4cc, nimi: 'proua Valve', jutt: ['mina siit ei tõuse', 'mullid on kallimad kui mees', 'ära pritsi soengut'] }); }
        for (const z of [-34, -30.5, -27, -23.5]) { K.asi('ida_lamamistool', -14.6, z, H, { col: 0x2f8fb8 }); K.iste(-14.4, z, H, { h: .4 }); }
        IDA.ujuja(K, { x: -14.5, z: -34, y: .02, a: H, pose: 'istub', varv: 0x2a2a30, age: 52, belly: 1.3, nimi: 'onu Raivo', jutt: ['kolm tundi ja pole veel vees', 'kõht ujub ise', 'too mulle üks õlu', 'vesi on märg, ma kontrollisin'] });
        IDA.ujuja(K, { x: -6, z: -31, y: -1, a: .6, pose: 'seisab', varv: 0x2a8a4a, age: 30, nimi: 'ujuja Marko', jutt: ['ma ei uju, ma seisan', 'põhjas on kellegi plaaster', 'tule vette, soe nagu supp'] });
        IDA.ujuja(K, { x: 5.5, z: -23.5, y: -1, a: -2, pose: 'seisab', naine: 1, varv: 0xffc020, age: 27, nimi: 'ujuja Kaisa', jutt: ['liutoru on kiire, hoia ujukaid', 'lained tulevad täistunnil', 'ära hüppa pähe'] });
        const valve = K.inimene({ x: 11, z: -18, a: -2.2, nimi: 'rannavalve Joosep', pose: 'seisab', jutt: ['ära jookse, libe', 'vilet on, hääl on läinud', 'kui upud, siis vaikselt', 'ma näen kõike. kahjuks'], look: { top: 0xd0402f, pants: 0xd0402f, hair: 0xd8b060, age: 23 } });
        K.tegu({ id: 'uju', x: -1, z: -29, y: -1, r: 4, label: 'Uju selili', fn: () => { const g = G(), c0 = { x: g.P.p.x, z: g.P.p.z }; const sc = IDA.hoia(K, { x: -1, z: -29, y: -.95, a: 0, out: [-1, -27, 0, -1], sek: 7, kalle: .7, kaugus: 4.6, pose: (m, t) => { m.body.rotation.x = -H; m.body.position.set(0, .8, .85); m.armL.rotation.set(-2.6 + Math.sin(t * 2) * .7, 0, .5); m.armR.rotation.set(-2.6 - Math.sin(t * 2) * .7, 0, -.5); m.legL.rotation.x = Math.sin(t * 6) * .3; m.legR.rotation.x = -Math.sin(t * 6) * .3; }, iga: (q, t) => { const k = g.koht(K, -1, -29 + Math.sin(t * .8) * 4, 0, -.95); q.x = k.x; q.z = k.z; }, lopp: () => { g.say(g.P, K.pick(['ujusin peaaegu', 'lagi on ilus', 'kloor silmas']), 2.2); if (!o.uju) { o.uju = 1; g.add(60, 'ujusid selili'); } } }); if (sc) g.fx?.('splash'); } });
        let laine = 0; const vaht = []; for (let i = 0; i < 3; i++) { const q = K.mesh(new T.BoxGeometry(c - a - .6, .22, .3), K.mat(0xe8fbff), (a + c) / 2, -.3, b + 1); K.lahti(q); q.visible = false; vaht.push(q); }
        K.tick(dt => { laine = Math.max(0, laine - dt); vaht.forEach((q, i) => { q.visible = laine > 0; q.position.z = b + .5 + ((8 - laine) * 3 + i * 4) % 12; q.position.y = -.24 + Math.sin(laine * 3 + i) * .06; }); });
        P.kast(0xd0402f, 9.6, 1, -20.2, 10.2, 1.6, -20); P.toru(0x5a6268, 9.9, 0, -20.1, .06, .06, 1, 6); K.ring(9.9, -20.1, .2, 0, 1.6);
        K.tegu({ id: 'lained', x: 9.9, z: -19, r: 1.4, label: 'Vajuta lainenuppu', fn: () => { const g = G(); laine = 8; g.fx?.('splash'); g.toast?.('LAINED TULEVAD'); g.hiljem?.(1.2, () => g.say(valve, 'KES SEDA VAJUTAS', 2.4)); if (!o.laine) { o.laine = 1; g.add(70, 'tegid tormi siseruumis'); } } });
        IDA.valvur(K); P.lopp(); K.valgus(-2, 6.5, -28, 0xfff4e0, 12, 32); K.valgus(10, 4, -20, 0xdff4ff, 7, 18);
      } },
      saun: { h: 3, valgus: { taevas: 0xffe2bc, maa: 0x6a4a30 }, tee(K) {
        const IDA = window.IDA, P = IDA.pliiats(K), G = () => K.G, o = K.o;
        const laud = IDA.muster(K, 64, 128, g => { g.fillStyle = '#c99a62'; g.fillRect(0, 0, 64, 128); for (let i = 0; i < 4; i++) { g.fillStyle = i % 2 ? '#bd8c56' : '#d0a26c'; g.fillRect(i * 16, 0, 15, 128); g.fillStyle = '#7a5434'; g.fillRect(i * 16 + 15, 0, 1, 128); } });
        IDA.tuba(K, P, -22, -13, -11, -2, 3, laud, K.mat(0x8a6a4a), K.mat(0xb8864e, { emissive: 0x2a1a0a }));
        IDA.uks(K, P, -11.02, -6.5, -H, 0xa8764a); K.uks(-11, -6.5, -H, { to: 'hall', label: 'Mine fuajeesse' });
        for (let i = 0; i < 2; i++) { const x = -22 + 1.8 - i * .9; P.kast(0xdcae74, -22, .25 + (1 - i) * .45, -12.9, x, .45 + (1 - i) * .45, -4); K.takista(-22, 0, -12.9, x, .45 + (1 - i) * .45, -4); }
        for (const z of [-11, -8, -5]) K.iste(-20.6, z, H, { h: .45 });
        P.kast(0x3a3a3c, -16.8, 0, -12.6, -15.4, 1, -11.3); for (let i = 0; i < 18; i++) P.toru([0x55504a, 0x6a645c, 0x44403c][i % 3], -16.6 + (i % 5) * .26, 1 + (i % 2) * .06, -12.4 + (i >> 2) * .24, .15, .06, .2, 6); K.takista(-16.9, 0, -12.7, -15.3, 1.2, -11.2);
        P.toru(0x8a5a34, -12.2, 0, -11.8, .75, .85, 1.2, 12); for (const y of [.25, .95]) P.toru(0x3a3a3c, -12.2, y, -11.8, .86, .86, .07, 12, .0); P.toru(0x6ab8d8, -12.2, 1.1, -11.8, .8, .8, .12, 12); K.ring(-12.2, -11.8, .9, 0, 1.3);
        IDA.silt(K, '90 KRAADI', -16.1, 2.3, -12.97, 0, 1.8, .45, { bg: '#3a2414', fg: '#ffd890' });
        let kraad = 80; K.tick(dt => { kraad = Math.max(80, kraad - dt * .7); });
        const vana = IDA.ujuja(K, { x: -21, z: -9.5, y: .5, a: H, pose: 'istub', varv: 0x7a4a2a, age: 70, hair: 0xe0dcd4, belly: .9, nimi: 'saunataat Heino', jutt: ['uks kinni, soe läheb', 'leili visatakse, mitte ei valata', 'meri on kõrval, mine jahtu', 'enne mind istus siin mu isa. sama laud'] });
        K.tegu({ id: 'leil', x: -15.9, z: -10.4, r: 1.3, label: () => `Viska leili (${Math.round(kraad)}°)`, fn: () => { const g = G(); kraad = Math.min(125, kraad + 9); o.leil = (o.leil || 0) + 1; g.fx?.('sizzle'); const q = g.koht(K, -16, -11.9, 0, 1.3); g.puff?.(g.V(q.x, q.y, q.z), 26, 0xf4f4f0, { sp: 1.2, up: 2.6, g: -2, s: .16, life: 1.6, grow: 1.6 }); g.say(vana, kraad > 112 ? K.pick(['AITAB JUBA', 'mu kõrvad põlevad', 'kes sind saatis']) : K.pick(['noh, kõditab', 'veel üks', 'see oli vihm v']), 2.2); if (o.leil == 1) g.add(60, 'viskasid leili'); if (kraad > 112 && !o.kuum) { o.kuum = 1; g.add(200, 'ajasid taadi higile'); } } });
        K.tegu({ id: 'tynn', x: -12.4, z: -10.3, r: 1.2, label: 'Kasta pea tünni', fn: () => { const g = G(); g.fx?.('splash'); const q = g.koht(K, -12.2, -11.8, 0, 1.3); g.puff?.(g.V(q.x, q.y, q.z), 24, 0xbfeee8, { sp: 1.6, up: 2 }); g.say(g.P, K.pick(['AI KURAT', 'aju tegi restardi', 'nüüd näen selgelt']), 2.2); if (!o.tynn) { o.tynn = 1; g.add(50, 'jahutasid pea maha'); } } });
        K.asi('puuriit', -12, -2.5, PI);
        P.lopp(); K.valgus(-16, 2.5, -7, 0xffcf90, 7, 14); K.valgus(-16, 1.3, -10.8, 0xff7a30, 4, 6);
      } }
    }, tapp: []
  });
}
