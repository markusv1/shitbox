// Toila, the spa hotel in the pine wood as "Tola Spaa": the old sanatorium block, lobby with herbal tea, warm baths with a waterfall, a sauna world with salt, steam and mud. Frame: the front door, +z out (south).
{
  const PI = Math.PI, H = PI / 2;
  const P0 = [[-78.8, -56.6], [-54.8, -56.4], [-54.9, -58.7], [-52.2, -59], [-52, -52.5], [-39.7, -52.4], [-39.8, -49.4], [-10.3, -49.5], [-10.4, -61], [20.6, -61.1], [20.5, -39.5], [37.8, -39.6], [37.7, -30.1], [34.4, -30], [34.3, -3], [16.6, -2.9], [16.4, 5.6], [6.9, 5.7], [6.9, 0], [-38.3, 0], [-38.5, -9.8], [-71, -9.8], [-71, -31.8], [-79, -32.1]];
  const sein = (K, IDA) => IDA.muster(K, 128, 128, g => { g.fillStyle = '#e6dcc4'; g.fillRect(0, 0, 128, 128); g.fillStyle = '#c4b598'; g.fillRect(0, 120, 128, 8); g.fillStyle = '#f6f3ea'; g.fillRect(16, 26, 96, 70); g.fillStyle = '#35505c'; g.fillRect(21, 31, 86, 60); g.fillStyle = '#6a8fa0'; g.fillRect(21, 31, 40, 26); g.fillStyle = '#f6f3ea'; g.fillRect(62, 31, 4, 60); g.fillStyle = '#8a4a36'; g.fillRect(0, 26, 8, 100); });
  const mand = (K, P, x, z, h) => { P.toru(0x8a5a3a, x, -.5, z, .28, .14, h * .75, 6); P.toru(0x2f5a38, x, h * .5, z, h * .2, .2, h * .28, 7); P.toru(0x35653e, x, h * .68, z, h * .17, .15, h * .25, 7); P.toru(0x3b6e44, x, h * .83, z, h * .12, 0, h * .24, 7); K.ring(x, z, .35, -1, 4); };

  Koht({
    id: 'toila_spa', nimi: 'Tola spaa', x: 157388.1, z: -4691.4, a: -.035, r: 85, kaugus: 700, etak: [308362], takso: [157391, -4668, -.035],
    valis(K) {
      const IDA = window.IDA, P = IDA.pliiats(K), M = sein(K, IDA), VA = K.mat(0xf2efe4), KA = K.mat(0x7a7470), PR = K.mat(0x8a4a36);
      IDA.hoone(K, P, P0, 0, 9.6, M, KA, { bw: 3.4, bh: 3.2, aar: PR, sokkel: K.mat(0x8a8478) });
      const T0 = [[-36, -10], [8, -10], [8, -32], [-36, -32]];
      IDA.hoone(K, P, T0, 9.6, 28.8, M, KA, { bw: 3.4, bh: 3.2, aar: PR, kova: false });
      P.kast(PR, -5, 9.6, -10, 1, 32, -9.4); P.kast(VA, -4.4, 10.4, -9.5, .4, 31, -9.3); for (let y = 11; y < 30; y += 3.2) P.kast(0x35505c, -3.6, y, -9.35, -.4, y + 1.9, -9.25);
      P.kast(VA, -30, 28.8, -26, -20, 31, -16); for (const x of [-14, -10, 3]) { P.toru(0x5a6268, x, 28.8, -20, .08, .05, 3, 5); }
      for (let x = -33; x < 8; x += 6.8) if (x < -6 || x > 1) for (let y = 12.8; y < 28; y += 3.2) P.kast(0xc4b598, x - 1.4, y - .12, -10, x + 1.4, y + .05, -9.3), P.kast(0x8a4a36, x - 1.4, y + .05, -9.38, x + 1.4, y + .9, -9.3);
      IDA.silt(K, 'TOLA SPAA', -18, 29.9, -9.9, 0, 17, 2.1, { bg: '#f2efe4', fg: '#8a2a1a' });
      P.kast(VA, -3.8, 3.1, -.1, 4.2, 3.45, 4); P.kast(PR, -3.85, 3.18, 3.95, 4.25, 3.38, 4.06); for (const x of [-3.3, 3.7]) { P.toru(0x8a4a36, x, -.2, 3.5, .16, .16, 3.4, 8); K.ring(x, 3.5, .2, -1, 3); }
      IDA.uks(K, P, 0, .02, 0, 0x35505c, 2.6); IDA.silt(K, 'SPAA · TERMID · SAUNAD', 0, 3.95, 4, 0, 7.2, .7, { bg: '#f2efe4', fg: '#2f5a38' });
      P.nel(0xb8ae9c, [-2.2, .05, 16], [2.2, .05, 16], [2.2, .05, 0], [-2.2, .05, 0]);
      for (const [x, z, h] of [[-9, 9, 11], [-15, 6, 13], [-24, 11, 12], [-33, 7, 10], [21, 11, 12], [28, 4, 14], [25, 14, 10], [-42, 4, 13], [41, -14, 12], [42, -28, 11]]) mand(K, P, x, z, h);
      P.toru(0x8a5a34, 9.5, -.1, 10, 1.3, 1.45, 1, 12); P.toru(0x54b4c6, 9.5, .82, 10, 1.3, 1.3, .03, 12); K.ring(9.5, 10, 1.5, -1, 1.4);
      P.lopp();
      K.pind(-2.2, -.2, 2.2, 2.2, .06);
      K.uks(0, .2, 0, { to: 'hall', label: 'Astu spaasse', w: 2.6 });
      K.inimene({ x: -4.8, z: 4.6, a: .5, nimi: 'kuurortravil Ilmar', pose: 'seisab', jutt: ['ma tulin nädalaks, olen kolmandat', 'männiõhk ravib kõike peale naise', 'lõunaks on jälle tatar', 'meri on panga all, ära astu üle'], look: { top: 0x6a3a5a, hair: 0xd0ccc4, age: 71 } });
      K.tegu({ id: 'vaat', x: 9.5, z: 12.3, r: 1.5, label: 'Katsu kümblustünni', fn: () => { const g = K.G; g.fx?.('splash'); g.say(g.P, K.pick(['39 kraadi, keegi on sees käinud', 'soe nagu supp', 'kaas jäi panemata']), 2.4); } });
    },
    kauge(K) { World.ground(157388.1, -4691.4); K.box(-36, 0, -32, 8, 30, -10, K.mat(0xdcd2ba), false); K.box(-70, 0, -48, 34, 9.6, -4, K.mat(0xd4c8ae), false); },
    sees: {
      hall: { h: 4, valgus: { taevas: 0xfff4e4, maa: 0x8a7a66 }, tee(K) {
        const IDA = window.IDA, P = IDA.pliiats(K), G = () => K.G, o = K.o;
        IDA.tuba(K, P, -14, -13, 9, 0, 4, K.mat(0xeee4cc), K.mat(0x9a7a5a), K.mat(0xf4f0e4, { emissive: 0x302c24 }));
        P.nel(0x8a2e2c, [-1.2, .012, -.2], [1.2, .012, -.2], [1.2, .012, -12.6], [-1.2, .012, -12.6]);
        for (const x of [-9, -2, 5]) for (const z of [-9.5, -3.5]) { P.toru(0x8a6a2a, x, 3.5, z, .02, .02, .5, 4); P.toru(K.mat(0xfff0c0, { emissive: 0xffe0a0 }), x, 3.2, z, .42, .18, .3, 8); }
        IDA.uks(K, P, 0, -.02, PI, 0x35505c, 2.4); IDA.uks(K, P, 0, -12.97, 0, 0x2f8a8a, 2.2); IDA.uks(K, P, -13.97, -6.5, H, 0xa8764a);
        K.uks(0, 0, PI, { to: null, label: 'Mine välja', w: 2.4 }); K.uks(0, -13, 0, { to: 'termid', label: 'Mine termidesse', w: 2.2 }); K.uks(-14, -6.5, H, { to: 'saunad', label: 'Mine saunamaailma' });
        IDA.silt(K, 'TERMID', 0, 3.3, -12.95, 0, 2.2, .5, { bg: '#2f8a8a', fg: '#fff' }); IDA.silt(K, 'SAUNAMAAILM', -13.95, 3.1, -6.5, H, 2.6, .5, { bg: '#7a4a24', fg: '#fff' });
        P.kast(0x6a3a24, 2.6, 0, -10.4, 7.6, 1.05, -9.6); P.kast(0xeee8da, 2.5, 1.05, -10.5, 7.7, 1.14, -9.5); K.takista(2.5, 0, -10.5, 7.7, 1.2, -9.5); K.asi('arvuti', 6.6, -10, PI, { y: 1.14 });
        IDA.silt(K, 'REGISTRATUUR', 5.1, 2.8, -12.95, 0, 3.2, .55, { bg: '#f2efe4', fg: '#8a2a1a' });
        const tiiu = K.inimene({ x: 4.8, z: -11.3, a: 0, nimi: 'registraator Tiiu', pose: 'seisab', jutt: ['teil on kell kuus mudaravi', 'hommikumantel tagasi, mitte koju', 'toad on täis, pensionärid tulid bussiga', 'võti on raske, et ei kaotaks'], look: { woman: true, top: 0xf4f0e4, hair: 0x8a4a2a, age: 54 } });
        K.tegu({ id: 'kittel', x: 4.8, z: -8.7, r: 1.6, label: () => o.kittel ? 'Küsi kava' : 'Küsi hommikumantlit', fn: () => { const g = G(); if (o.kittel) return g.say(tiiu, K.pick(['kell kaks vesivõimlemine', 'õhtul tantsuõhtu, akordion', 'vaba aega ei ole, puhkate']), 2.6); o.kittel = 1; g.say(tiiu, 'suurus on kõigil sama, vale', 2.6); g.add(40, 'said valge mantli'); } });
        P.kast(0x8a5a34, -11.5, 0, -3, -9.5, .95, -2.2); K.takista(-11.5, 0, -3, -9.5, 1.3, -2.2); P.toru(0xc8ced2, -10.9, .95, -2.6, .24, .24, .55, 10); P.toru(0x3a3a3c, -10.9, 1.5, -2.6, .26, .1, .14, 10); for (let i = 0; i < 4; i++) P.toru(0xf4f0e4, -10.3 + i * .2, .95, -2.6, .06, .07, .12, 7);
        K.tegu({ id: 'tee', x: -10.5, z: -3.9, r: 1.4, label: 'Joo männiteed', fn: () => { const g = G(); o.tee = (o.tee || 0) + 1; g.fx?.('gulp'); g.say(g.P, ['maitseb nagu jõulupuu', 'kolmas tass, nüüd ma näen okkaid', 'arst kiidaks, kõht mitte'][(o.tee - 1) % 3], 2.4); if (o.tee == 1) g.add(30, 'jõid ravitee ära'); } });
        for (const [x, z] of [[-7, -10.5], [-10.5, -10.5]]) { K.asi('laud_ymar', x, z, 0); K.asi('tool', x - .9, z, H); K.asi('tool', x + .9, z, -H); K.iste(x + .9, z, -H, { h: .45 }); }
        K.inimene({ x: -11.4, z: -10.5, a: H, pose: 'istub', nimi: 'proua Leida', jutt: ['ma ootan lõunat hommikust saati', 'kaardid on märgitud, ära mängi temaga', 'mu puus on uus, käitumine vana'], look: { woman: true, top: 0x5a7a9a, hair: 0xe0dcd4, age: 79 } });
        const akk = K.inimene({ x: 6.8, z: -2.2, a: -2.3, nimi: 'akordionist Ants', pose: 'seisab', jutt: ['tantsuõhtu algab kohe, kell on kõik', 'valss või valss', 'ma tean kolme lugu, kõik on valsid'], look: { top: 0x8a2a2a, hair: 0x4a3a2a, age: 63 } });
        P.kast(0x8a2030, 6.3, .9, -2.7, 6.9, 1.4, -2.5); P.kast(0xf4f0e4, 6.35, .95, -2.72, 6.85, 1.35, -2.7);
        K.tegu({ id: 'tants', x: 4.6, z: -3.4, r: 1.5, label: 'Tantsi valssi', fn: () => { const g = G(); const sc = IDA.hoia(K, { x: 4.6, z: -3.4, a: 0, sek: 6, pose: (m, t) => { m.armL?.rotation.set(-1.4, 0, .6); m.armR?.rotation.set(-1.4, 0, -.2); m.g.rotation.y += t * 2; }, lopp: () => { g.say(akk, K.pick(['jalad ei klapi, hing küll', 'tubli, keegi ei kukkunud', 'veel üks v']), 2.4); if (!o.tants) { o.tants = 1; g.add(80, 'tantsisid sanatooriumi valssi'); } } }); if (sc) g.say(akk, 'ja üks kaks kolm', 2); } });
        K.asi('lill', 8.3, -12.3, 0); K.asi('lill', -13.3, -.8, 0); K.asi('diivan', -4, -.8, PI, { col: 0x8a4a36 }); K.iste(-4, -.85, PI, { h: .45 });
        IDA.valvur(K); P.lopp(); K.valgus(-2, 3, -6.5, 0xffe8c4, 10, 22);
      } },
      termid: { h: 5, valgus: { taevas: 0xfdf6ea, maa: 0x7a8a7a }, tee(K) {
        const IDA = window.IDA, P = IDA.pliiats(K), G = () => K.G, o = K.o;
        const x0 = -12, x1 = 14, z0 = -36, z1 = -13, h = 5;
        const kivi = IDA.muster(K, 64, 64, g => { g.fillStyle = '#d8ccb4'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#b8ac94'; g.fillRect(0, 0, 64, 2); g.fillRect(0, 0, 2, 64); g.fillStyle = 'rgba(120,100,70,.15)'; g.fillRect(8, 10, 22, 12); g.fillRect(36, 38, 20, 16); });
        const pohi = IDA.muster(K, 64, 64, g => { g.fillStyle = '#4aa89a'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#c8ecdc'; g.fillRect(0, 0, 64, 3); g.fillRect(0, 0, 3, 64); });
        const mets = IDA.muster(K, 256, 256, g => { const q = g.createLinearGradient(0, 0, 0, 256); q.addColorStop(0, '#a8cce4'); q.addColorStop(.7, '#e4ecec'); q.addColorStop(1, '#8a9a7a'); g.fillStyle = q; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 9; i++) { const x = i * 29 + (i % 3) * 7, t = 30 + (i * 37) % 60; g.fillStyle = '#7a4a30'; g.fillRect(x + 8, t, 4, 256 - t); g.fillStyle = i % 2 ? '#2f5a38' : '#3b6e44'; for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(x + 10, t + k * 20 - 16); g.lineTo(x - 6 - k * 3, t + k * 20 + 18); g.lineTo(x + 26 + k * 3, t + k * 20 + 18); g.fill(); } } g.fillStyle = '#e8e4d8'; g.fillRect(0, 0, 8, 256); g.fillRect(0, 0, 256, 8); });
        IDA.tuba(K, P, x0, z0, x1, z1, h, kivi, null, K.mat(0xc89a64, { emissive: 0x2a1c0c }));
        P.sein(mets, x1 - .02, z0 + 1, x1 - .02, z1 - 1, .4, 4.4, 5.3, 4); P.sein(mets, x0 + 1, z0 + .02, x1 - 1, z0 + .02, .4, 4.4, 4.8, 4);
        const [a, b, c, d] = [-6, -32, 8, -18], deck = (u, v, w, q) => { P.nel(kivi, [u, 0, q], [w, 0, q], [w, 0, v], [u, 0, v], [[u, q], [w, q], [w, v], [u, v]]); K.pind(u, v, w, q, 0); };
        deck(x0, z0, a, z1); deck(c, z0, x1, z1); deck(a, z0, c, b); deck(a, d, c, z1);
        P.nel(pohi, [a, -1, d - 3], [c, -1, d - 3], [c, -1, b], [a, -1, b], [[0, 11], [14, 11], [14, 0], [0, 0]]);
        P.sein(pohi, a, b, c, b, -1, 0, 1, 1); P.sein(pohi, c, d, a, d, -1, 0, 1, 1); P.sein(pohi, a, d, a, b, -1, 0, 1, 1); P.sein(pohi, c, b, c, d, -1, 0, 1, 1);
        for (let i = 0; i < 6; i++) { const z = d - 3 + i * .5, y = -1 + (i + 1) / 6; P.kast(0xe8e0cc, -2, -1, z, 3, y - .02, z + .5); }
        K.pind(a, b, c, d - 3, -1); K.pind(a, d - 3, c, d, (x, z) => x > -2 && x < 3 ? -1 + (z - (d - 3)) / 3 : -1);
        for (const [u, v, w, q] of [[a, b - .2, c, b], [a - .2, b, a, d], [c, b, c + .2, d], [a, d, -2, d + .2], [3, d, c, d + .2]]) { P.kast(0xa8927a, u, 0, v, w, .14, q); K.takista(u, -1, v, w, .8, q); }
        K.takista(-2.2, -1, d - 3, -2, .8, d); K.takista(3, -1, d - 3, 3.2, .8, d);
        IDA.vesi(K, a, b, c, d, -.22, 0x4ab8a8);
        IDA.uks(K, P, 0, z1 - .02, PI, 0x2f8a8a, 2.2); K.uks(0, z1, PI, { to: 'hall', label: 'Mine fuajeesse', w: 2.2 });
        for (let i = 0; i < 5; i++) P.kast(i % 2 ? 0x9a9486 : 0xb4ae9e, -1.6 - i * .06, -1 + i * .7, b - .1, 3.6 + i * .06, -.3 + i * .7, b + 1.1 - i * .1); K.takista(-1.9, -1, b, 3.9, 2.6, b + 1.2);
        P.kast(K.mat(0xbfeef8, { transparent: true, opacity: .55, emissive: 0x24505c }), .2, -.25, b + .8, 1.8, 2.5, b + .9);
        let aeg = 0; K.tick(dt => { if ((aeg -= dt) > 0) return; aeg = .35; const g = G(), q = g.koht(K, .4 + K.rnd() * 1.2, b + 1.1, 0, -.1); g.puff?.(g.V(q.x, q.y, q.z), 3, 0xe8fbff, { sp: .8, up: 1, s: .07, life: .6 }); });
        K.tegu({ id: 'juga', x: 1, z: b + 2.2, y: -1, r: 1.7, label: 'Seisa joa all', fn: () => { const g = G(); IDA.hoia(K, { x: 1, z: b + 1.5, y: -1, a: 0, out: [1, b + 2.6, 0, -1], sek: 5, kylg: .4, iga: (sc, t, dt) => { if (((t * 5) | 0) != (((t - dt) * 5) | 0)) { const q = g.koht(K, 1, b + 1.5, 0, .9); g.puff?.(g.V(q.x, q.y, q.z), 5, 0xd6f4ff, { sp: 1, up: .5 }); } }, lopp: () => { g.say(g.P, K.pick(['turi sai korda', 'kael on nüüd lühem', 'nagu vihm, aga maksab', 'kõrvad täis']), 2.4); if (g.S) g.S.stress = Math.max(0, (g.S.stress || 0) - 20); if (!o.juga) { o.juga = 1; g.add(90, 'massaaž joa all'); } } }); g.fx?.('splash'); } });
        K.tegu({ id: 'hulbi', x: -3, z: -25, y: -1, r: 3, label: 'Hulbi soojas vees', fn: () => { const g = G(); IDA.hoia(K, { x: -3, z: -25, y: -.95, a: 0, out: [-2, -24, 0, -1], sek: 7, kalle: .7, kaugus: 4.4, pose: (m, t) => { m.body.rotation.x = -H; m.body.position.set(0, .82 + Math.sin(t) * .03, .85); m.armL.rotation.set(0, 0, 1.3); m.armR.rotation.set(0, 0, -1.3); }, lopp: () => { g.say(g.P, K.pick(['jäin peaaegu magama', 'ma olen pelmeen', 'kes mu siit välja saab']), 2.4); if (!o.hulp) { o.hulp = 1; g.add(60, 'hulpisid nagu pelmeen'); } } }); } });
        const tr = IDA.ujuja(K, { x: 10, z: -25, a: -H, pose: 'tantsib', naine: 1, varv: 0x8a2a9a, age: 38, nimi: 'treener Kersti', jutt: ['käed üles, põlved vette', 'pensionärid teevad paremini', 'veel kakskend korda, valetan, nelikümmend'] });
        const R = [[-3.5, -21.5, 0xd0406f, 1], [3.5, -23, 0x2a5ab0, 0], [5.5, -27.5, 0x2a8a4a, 1]].map(([x, z, c, n], i) => IDA.ujuja(K, { x, z, y: -1, a: H, pose: i == 1 ? 'seisab' : 'tantsib', naine: n, varv: c, age: 68 + i * 4, hair: 0xd8d4cc, nimi: ['memm Aino', 'taat Kalju', 'memm Õie'][i], jutt: [['mu põlv ütleb aitäh', 'ma ujun mütsiga'], ['vesi on 34, ma kontrollisin varbaga', 'ära lärma, ma ravin'], ['treener on range, mulle meeldib', 'pärast läheme kohvile']][i] }));
        K.tegu({ id: 'voim', x: 9, z: -23.6, r: 1.6, label: 'Tee vesivõimlemist', fn: () => { const g = G(); const sc = IDA.hoia(K, { x: 9, z: -23.6, a: H, sek: 6, kylg: .2, pose: (m, t) => { const s = Math.sin(t * 5); m.armL?.rotation.set(0, 0, 1.6 + s); m.armR?.rotation.set(0, 0, -1.6 - s); m.legL.rotation.x = Math.max(0, s) * -.9; m.legR.rotation.x = Math.max(0, -s) * -.9; }, lopp: () => { g.say(R[0], 'noored on nii kanged', 2.4); if (!o.voim) { o.voim = 1; g.add(70, 'võimlesid memmedega'); } } }); if (sc) g.say(tr, 'JA ÜKS JA KAKS', 2.4); } });
        for (const z of [-33, -29.5, -26]) { K.asi('ida_lamamistool', -10, z, H, { col: 0x2f8a8a }); K.iste(-9.8, z, H, { h: .4 }); }
        for (const [x, z] of [[12.5, -34], [-10.5, -15]]) K.asi('lill', x, z, 0);
        IDA.valvur(K); P.lopp(); K.valgus(1, 4.2, -25, 0xfff0d4, 11, 28); K.valgus(1, 1.5, -30, 0xbfeee0, 4, 8);
      } },
      saunad: { h: 3.2, valgus: { taevas: 0xffe6c4, maa: 0x6a5040 }, tee(K) {
        const IDA = window.IDA, P = IDA.pliiats(K), G = () => K.G, o = K.o;
        const laud = IDA.muster(K, 64, 128, g => { g.fillStyle = '#b8864e'; g.fillRect(0, 0, 64, 128); for (let i = 0; i < 4; i++) { g.fillStyle = i % 2 ? '#a87844' : '#c49058'; g.fillRect(i * 16, 0, 15, 128); g.fillStyle = '#6a4428'; g.fillRect(i * 16 + 15, 0, 1, 128); } });
        const sool = IDA.muster(K, 64, 64, g => { g.fillStyle = '#e8a890'; g.fillRect(0, 0, 64, 64); for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { g.fillStyle = ['#f0b8a0', '#e09880', '#f8ccb8', '#d88c74'][(i * 3 + j) % 4]; g.fillRect(i * 16 + (j % 2) * 8, j * 16, 14, 14); } });
        const x0 = -30, x1 = -14, z0 = -16, z1 = -1;
        IDA.tuba(K, P, x0, z0, x1, z1, 3.2, laud, K.mat(0x8a7a68), K.mat(0x8a5a34, { emissive: 0x1c1006 }));
        IDA.uks(K, P, x1 - .02, -6.5, -H, 0xa8764a); K.uks(x1, -6.5, -H, { to: 'hall', label: 'Mine fuajeesse' });
        const vahesein = (x) => { P.kast(0x6a4428, x - .08, 0, z0, x + .08, 2.6, -10.5); K.takista(x - .1, 0, z0, x + .1, 2.6, -10.5); };
        vahesein(-24.6); vahesein(-19.2);
        P.sein(sool, x0 + .03, -10.5, x0 + .03, z0, 0, 3.2, 1, 1); P.sein(sool, x0, z0 + .03, -24.7, z0 + .03, 0, 3.2, 1, 1); P.sein(sool, -24.69, z0, -24.69, -10.5, 0, 3.2, 1, 1);
        P.kast(0xdcae74, -29.9, .25, -15.9, -25, .45, -14.9); K.takista(-29.9, 0, -15.9, -25, .45, -14.9); for (const x of [-28.8, -26.2]) K.iste(x, -15.3, 0, { h: .45 });
        for (let i = 0; i < 6; i++) P.toru(K.mat(0xffb088, { emissive: 0xc85a30 }), -29.4 + i * .06, 0, -13.6 + i * .5, .22, .08, .3 + (i % 3) * .12, 5);
        IDA.silt(K, 'SOOLASAUN', -27.3, 2.6, z0 + .06, 0, 2.6, .45, { bg: '#f8ccb8', fg: '#5a2a1a' }); IDA.silt(K, 'AURUSAUN', -21.9, 2.6, z0 + .06, 0, 2.4, .45, { bg: '#d8ecf0', fg: '#1a3a4a' }); IDA.silt(K, 'MUDARAVI', -16.6, 2.6, z0 + .06, 0, 2.4, .45, { bg: '#5a4430', fg: '#f0e0c0' });
        P.kast(0xe4eef0, -24, .25, -15.9, -19.8, .45, -15); K.takista(-24, 0, -15.9, -19.8, .45, -15); for (const x of [-22.9, -20.9]) K.iste(x, -15.4, 0, { h: .45 });
        let aur = 0, paks = 0; K.tick(dt => { paks = Math.max(0, paks - dt); if ((aur -= dt) > 0) return; aur = paks ? .25 : 1.6; const g = G(), q = g.koht(K, -23.6 + K.rnd() * 3.8, -15 + K.rnd() * 3, 0, .2); g.puff?.(g.V(q.x, q.y, q.z), paks ? 6 : 2, 0xf4f8f8, { sp: .3, up: .7, g: -.3, s: paks ? .22 : .12, life: 2, grow: 1.6 }); });
        const siim = IDA.ujuja(K, { x: -28.8, z: -15.2, y: -.03, a: 0, pose: 'istub', varv: 0x3a4a5a, age: 58, belly: 1.1, nimi: 'köhija Siim', jutt: ['hinga sügavalt, see on makstud', 'ma lakkusin seina. soolane', 'kakskend aastat suitsu, üks tund soola, korras'] });
        K.tegu({ id: 'sool', x: -27.3, z: -12.6, r: 1.5, label: 'Hinga soola', fn: () => { const g = G(); o.sool = (o.sool || 0) + 1; g.say(g.P, ['kopsud küsivad mis toimub', 'tahaks kohe õlut', 'olen nüüd soolatud'][(o.sool - 1) % 3], 2.4); if (o.sool == 1) g.add(40, 'hingasid merd seinast'); } });
        K.tegu({ id: 'aur', x: -21.9, z: -12.6, r: 1.5, label: 'Lase auru juurde', fn: () => { const g = G(); paks = 6; g.fx?.('sizzle'); g.say(g.P, K.pick(['KUS UKS ON', 'ma ei näe oma nina', 'keegi siin on veel v']), 2.4); if (!o.aur) { o.aur = 1; g.add(60, 'tegid udu'); } } });
        P.kast(0xf4f0e4, -17.5, .55, -14.8, -16, .7, -12.6); for (const x of [-17.4, -16.1]) for (const z of [-14.7, -12.7]) P.toru(0x8a8a90, x, 0, z, .05, .05, .55, 6); K.takista(-17.5, 0, -14.8, -16, .7, -12.6); P.toru(0x8a8a90, -15, 0, -15, .28, .34, .55, 10); P.toru(0x4a3424, -15, .55, -15, .32, .2, .12, 10); K.ring(-15, -15, .4, 0, 1);
        const ode = K.inimene({ x: -18.4, z: -13.2, a: H, nimi: 'õde Galina', pose: 'seisab', jutt: ['muda on merest, ära küsi millisest', 'pikali ja vait', 'kakskümmend minutit, siis keeran', 'eelmine jäi magama ja kuivas kinni'], look: { woman: true, top: 0xf4f4f0, hair: 0x2a1c14, age: 49 } });
        K.tegu({ id: 'muda', x: -16.7, z: -11.6, r: 1.5, label: 'Lase muda määrida', fn: () => { const g = G(); const sc = IDA.hoia(K, { x: -16.75, z: -13.7, y: .72, a: 0, out: [-16.7, -11.6, PI, 0], sek: 7, kylg: 1.2, kalle: .8, pose: m => { m.body.rotation.x = -H; m.body.position.set(0, .16, .85); }, iga: (q, t, dt) => { if (((t * 2) | 0) != (((t - dt) * 2) | 0)) { const p = g.koht(K, -16.75, -14.2 + K.rnd() * 1.2, 0, 1.05); g.puff?.(g.V(p.x, p.y, p.z), 5, 0x4a3424, { sp: .25, up: .2, s: .09 }); } }, lopp: () => { g.say(g.P, K.pick(['ma olen kartul', 'muda läks kõrva', 'nahk nagu beebil, haisen nagu sadam']), 2.6); if (!o.muda) { o.muda = 1; g.add(120, 'võtsid mudaravi'); } } }); if (sc) g.say(ode, 'ära niheleda', 2.4); } });
        IDA.silt(K, 'ÄRA LAKU SEINA', -24.61, 1.7, -11.6, H, 1.8, .4, { bg: '#fff', fg: '#c02a20' });
        K.asi('pink', -22, -1.6, PI); K.iste(-22, -1.65, PI, { h: .45 }); K.asi('lill', -29.3, -1.7, 0);
        IDA.valvur(K); P.lopp(); K.valgus(-27.3, 1.8, -13.5, 0xff9a70, 5, 7); K.valgus(-21.9, 2.6, -13, 0xd8f0ff, 4, 7); K.valgus(-19, 2.9, -6, 0xffdcae, 8, 18);
      } }
    }, tapp: []
  });
}
