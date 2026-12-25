// Narva's big shopping centre as "Asteri keskus": a long pale three-floor block with a red band and a glass ground floor, a 30 m lookout tower at its east end; inside the mall with shops and a cinema, the food court, and the tower's deck. Frame: the middle of the south front, +z out to Tallinna mnt.
{
  const PI = Math.PI, H = PI / 2, Y = 27, TX = 63, TZ = -5;
  const P0 = [[-65.4, -14.8], [-67.3, -118], [-20.2, -118.7], [-19.3, -80.2], [9.2, -80.9], [9.3, -69.6], [59.8, -70.7], [61.4, 0], [53.3, 0], [53.3, -2.1], [-53, 0], [-57.8, -1.7], [-60.9, -4.2], [-63.6, -8.2]];
  const asjad = K => {
    const I = K.G.item; if (!I) return; const T = K.T, teha = (f) => () => { const g = new T.Group(), m = (geo, col, x, y, z) => { const q = new T.Mesh(geo, K.mat(col)); q.position.set(x, y, z); g.add(q); return q; }; f(m); return g; };
    I.ida_burger ||= { n: 'burger', sook: 1, make: teha(m => { m(new T.CylinderGeometry(.11, .11, .04, 10), 0xd89a4a, 0, .02, 0); m(new T.CylinderGeometry(.12, .12, .035, 10), 0x6a3a22, 0, .06, 0); m(new T.CylinderGeometry(.125, .125, .012, 8), 0x6fae40, 0, .085, 0); m(new T.SphereGeometry(.115, 10, 6, 0, PI * 2, 0, H), 0xd89a4a, 0, .09, 0); }) };
    I.ida_pirukas ||= { n: 'pirukas', sook: 1, make: teha(m => { m(new T.SphereGeometry(.1, 8, 6), 0xc8883a, 0, .06, 0).scale.set(1.5, .7, .8); }) };
    I.ida_kohv ||= { n: 'kohv', make: teha(m => { m(new T.CylinderGeometry(.055, .045, .12, 10), 0xf4f0e4, 0, .06, 0); m(new T.CylinderGeometry(.05, .05, .005, 10), 0x4a2a1a, 0, .121, 0); }) };
  };
  const ost = (K, kes, q) => K.tegu({ id: q.id, x: q.x, z: q.z, y: q.y, r: q.r || 1.4, label: `${q.label}, ${q.hind} €`, on: () => !K.G.P?.sc, fn: () => { const g = K.G; if (!g.maksa?.(q.hind)) return g.say(kes, K.pick(['raha jäi koju v', 'kaart ütleb ei', 'tule palgapäeval']), 2.4); q.tee(g); } });
  const maja = (K, P, kova) => {
    const IDA = window.IDA;
    const sein = IDA.muster(K, 128, 256, g => { g.fillStyle = '#e8e2d4'; g.fillRect(0, 0, 128, 256); g.fillStyle = '#35505e'; g.fillRect(0, 186, 128, 64); g.fillStyle = '#7fb0c4'; g.fillRect(6, 192, 54, 24); g.fillStyle = '#d4d0c4'; for (const x of [0, 62, 124]) g.fillRect(x, 186, 4, 70); g.fillStyle = '#b8352c'; g.fillRect(0, 160, 128, 22); g.fillStyle = '#4a6a7a'; g.fillRect(14, 96, 100, 34); g.fillRect(14, 30, 100, 34); g.fillStyle = '#e8e2d4'; for (const x of [46, 80]) { g.fillRect(x, 96, 4, 34); g.fillRect(x, 30, 4, 34); } g.fillStyle = '#c8c2b4'; g.fillRect(0, 0, 128, 3); g.fillRect(0, 0, 2, 186); });
    const KA = K.mat(0x70747a), VA = K.mat(0xf0ece0), PU = K.mat(0xb8352c), KL = K.mat(0x9fd0e0, { emissive: 0x1c3c48 });
    IDA.hoone(K, P, P0, 0, 13, sein, KA, { bw: 6, bh: 13, aar: PU, sokkel: K.mat(0x5a5a5e), kova });
    for (const [x, z] of [[-45, -40], [-20, -55], [15, -40], [40, -50], [-40, -90], [30, -20]]) P.kast(0xc8ccd0, x - 3, 13, z - 2, x + 3, 14.4, z + 2);
    P.kast(PU, -11, 0, -.5, -10, 15, 2.2); P.kast(PU, 10, 0, -.5, 11, 15, 2.2); P.kast(PU, -11, 13.6, -.5, 11, 15, 2.2);
    P.sein(KL, -10, 1.6, 10, 1.6, 3.6, 13.6); for (let x = -10; x <= 10; x += 2.5) P.kast(VA, x - .05, 3.6, 1.55, x + .05, 13.6, 1.68); for (const y of [3.6, 7, 10.4]) P.kast(VA, -10, y - .08, 1.55, 10, y + .08, 1.7);
    P.sein(KL, -10, 1.6, -1.6, 1.6, 0, 3.6); P.sein(KL, 1.6, 1.6, 10, 1.6, 0, 3.6); P.kast(VA, -10, 3.35, 1.6, 10, 3.6, 4.2);
    for (const x of [-9.5, 9.5]) { P.toru(0xc8ced2, x, -.3, 3.9, .12, .12, 3.7, 8); if (kova) K.ring(x, 3.9, .16, -1, 3); }
    if (kova) K.takista(-11, -1, -.5, -1.6, 4, 1.7), K.takista(1.6, -1, -.5, 11, 4, 1.7);
    IDA.uks(K, P, 0, 1.62, 0, 0x2a5a72, 2.8);
    IDA.silt(K, 'ASTERI KESKUS', 0, 14.3, 2.24, 0, 17, 1.3, { bg: '#b8352c', fg: '#ffffff' });
    for (const [t, x, c] of [['SALVER toidupood', -38, '#1f7a3a'], ['LINDUS riided', -23, '#2a2a30'], ['POLO KINO', 24, '#6a2a8a'], ['POMBEI bowling', 40, '#c85a1a']]) IDA.silt(K, t, x, 4.3, .12, 0, 10, 1.1, { bg: c, fg: '#ffffff' });
    P.toru(0xd8d4c8, TX, -1, TZ, 3.1, 3.1, Y, 8, PI / 8); for (const y of [5, 10, 15, 20]) P.toru(PU, TX, y, TZ, 3.16, 3.16, .7, 8, PI / 8);
    for (let y = 2.2; y < 24; y += 2.6) P.kast(KL, TX - .5, y, TZ + 2.8, TX + .5, y + 1.6, TZ + 2.95);
    for (let i = 0; i < 16; i++) { const a = i / 16 * PI * 2, b = (i + 1) / 16 * PI * 2, q = (t, r) => [TX + Math.sin(t) * r, Y - .4, TZ + Math.cos(t) * r]; P.kolm(VA, q(a, 0), q(b, 4.8), q(a, 4.8)); }
    P.toru(VA, TX, Y - .4, TZ, 4.8, 4.8, .39, 16);
    for (let i = 0; i < 16; i++) { const a = (i + .5) / 16 * PI * 2, b = i / 16 * PI * 2; K.kastR(TX + Math.sin(a) * 4.7, TZ + Math.cos(a) * 4.7, a, .93, .04, Y + .95, Y + 1.05, K.mat(0x3a3e44), false); P.toru(0x3a3e44, TX + Math.sin(b) * 4.75, Y, TZ + Math.cos(b) * 4.75, .05, .05, 1, 4); }
    P.toru(0xd8d4c8, TX, Y - .02, TZ, 2, 2, 2.8, 8, PI / 8); P.toru(PU, TX, Y + 2.75, TZ, 5, .2, 1.3, 16); P.toru(0x8a8e94, TX, Y + 4, TZ, .1, .05, 2, 5);
    if (kova) K.ring(TX, TZ, 3.2, -2, 6); IDA.uks(K, P, TX, TZ + 3, 0, 0x2a5a72, 1.4);
    IDA.silt(K, 'VAATETORN', TX, 3.5, TZ + 3.1, 0, 3, .55, { bg: '#b8352c', fg: '#fff' });
  };
  Koht({
    id: 'narva_astri', nimi: 'Asteri keskus', x: 195193, z: -1905.5, a: -.38, r: 135, kaugus: 800, etak: [6129977], takso: [195249, -1861, -.38],
    valis(K) {
      const IDA = window.IDA, P = IDA.pliiats(K), o = K.o;
      maja(K, P, true);
      P.nel(0xa8a49a, [-3, .04, 12], [3, .04, 12], [3, .04, 1.7], [-3, .04, 1.7]);
      for (let i = 0; i < 4; i++) K.asi('kary', -14 - i * .7, 3, H);
      K.asi('pink', 14, 4, 0); K.iste(14, 4.05, 0, { h: .45 }); K.asi('prygikast', 17, 4, 0);
      P.lopp();
      K.pind(-3, 1.4, 3, 3, .05);
      K.uks(0, 1.75, 0, { to: 'saal', label: 'Mine keskusesse', w: 2.8 });
      K.uks(TX, TZ + 3.15, 0, { to: 'torn', label: 'Roni vaatetorni', w: 1.4 });
      K.inimene({ x: -5, z: 5.5, a: .4, nimi: 'tädi Ljuba', pose: 'seisab', jutt: ['sooduka viimane päev, jälle', 'torni lift käib, kui tuju on', 'ma tulin leiva järele, ostsin vaiba', 'parkida saab, lahkuda raskem'], look: { woman: true, top: 0x8a3a6a, hair: 0xb04a2a, age: 58 } });
      K.tegu({ id: 'kary', x: -15, z: 4.4, r: 1.6, label: 'Lükka käru', fn: () => { const g = K.G; g.fx?.('hit'); g.say(g.P, K.pick(['ratas viskab vasakule', 'euro jäi sisse', 'käru tahab koju minna']), 2.4); } });
    },
    kauge(K) { World.ground(195193, -1905.5); K.box(-64, 0, -118, -19, 13, -2, K.mat(0xe0dacb), false); K.box(-19, 0, -75, 60, 13, -2, K.mat(0xe0dacb), false); K.box(TX - 2.8, 0, TZ - 2.8, TX + 2.8, Y, TZ + 2.8, K.mat(0xd8d4c8), false); K.box(TX - 4.5, Y, TZ - 4.5, TX + 4.5, Y + 3.8, TZ + 4.5, K.mat(0xb8352c), false); },
    sees: {
      saal: { h: 4.4, valgus: { taevas: 0xfff8ee, maa: 0x8a847a }, tee(K) {
        const IDA = window.IDA, P = IDA.pliiats(K), G = () => K.G, o = K.o; asjad(K);
        const x0 = -18, x1 = 18, z0 = -22, z1 = 0, h = 4.4;
        const porand = IDA.muster(K, 64, 64, g => { g.fillStyle = '#d8d2c6'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#c4bcae'; g.fillRect(0, 0, 32, 32); g.fillRect(32, 32, 32, 32); });
        IDA.tuba(K, P, x0, z0, x1, z1, h, K.mat(0xeeeae0), null, K.mat(0xf6f6f2, { emissive: 0x34342e }));
        P.nel(porand, [x0, 0, z1], [x1, 0, z1], [x1, 0, z0], [x0, 0, z0], [[0, 0], [18, 0], [18, 11], [0, 11]]); K.pind(x0, z0, x1, z1, 0);
        for (const x of [-12, -4, 4, 12]) for (const z of [-17, -11, -5]) P.kast(K.mat(0xffffff, { emissive: 0xfff2d8 }), x - .9, h - .08, z - .25, x + .9, h - .01, z + .25);
        for (const x of [-6, 6]) for (const z of [-15, -7]) { P.toru(0xb8352c, x, 0, z, .28, .28, h, 10); K.ring(x, z, .32, 0, 3); }
        IDA.uks(K, P, 0, z1 - .02, PI, 0x2a5a72, 2.6); K.uks(0, z1, PI, { to: null, label: 'Mine välja', w: 2.6 });
        IDA.uks(K, P, 0, z0 + .02, 0, 0xc85a1a, 2.4); K.uks(0, z0, 0, { to: 'sook', label: 'Mine sööma', w: 2.4 });
        IDA.silt(K, 'TOIDUTÄNAV', 0, 3.3, z0 + .06, 0, 3.4, .6, { bg: '#c85a1a', fg: '#fff' });
        for (const [t, x, z, a, c] of [['LINDUS', x0 + .06, -15, H, '#2a2a30'], ['TELE KOLM', x0 + .06, -6, H, '#d0307a'], ['RAAMATUD', x1 - .06, -15, -H, '#1f4a8a'], ['POLO KINO', x1 - .06, -6, -H, '#6a2a8a']]) { IDA.silt(K, t, x, 3.4, z, a, 5, .7, { bg: c, fg: '#fff' }); const s = a > 0 ? 1 : -1; for (const dz of [-3, 3]) P.kast(0x5a5e64, x - .03, 0, z + dz - .1, x + s * .25, 3, z + dz + .1); }
        for (const z of [-17.5, -13]) K.asi('riidestange', -15.5, z, H); K.asi('mannekeen', -13, -11.5, H); K.asi('mannekeen', -13, -18.5, H);
        const mm = K.inimene({ x: -14, z: -15.2, a: H, nimi: 'müüja Kristina', pose: 'seisab', jutt: ['teil on vales suuruses naeratus', 'proovikabiin on lahti, peegel kahjuks ka', 'see sviiter sobib, ma ei valeta palju'], look: { woman: true, top: 0x222228, hair: 0xd8b060, age: 26 } });
        ost(K, mm, { id: 'sokid', x: -12.3, z: -15.2, label: 'Osta sokid', hind: 3, tee: g => { g.say(mm, K.pick(['kolm paari, üks on paarita', 'sokid roosade hirvedega, hea valik']), 2.6); g.add(20, 'ostsid sokid'); } });
        K.tegu({ id: 'proovi', x: -14.5, z: -9.2, r: 1.3, label: 'Proovi mütsi', fn: () => { const g = G(); g.say(g.P, ['näen välja nagu seen', 'tutt on suurem kui pea', 'ema oleks uhke'][(o.myts = (o.myts || 0) + 1) % 3], 2.4); if (o.myts == 1) g.add(20, 'proovisid mütsi'); } });
        for (const z of [-7.5, -4.5]) { P.kast(0xf4f4f2, -16, 0, z - .5, -13.5, .95, z + .5); K.takista(-16, 0, z - .5, -13.5, 1, z + .5); for (let i = 0; i < 4; i++) P.kast(0x1a1a1e, -15.7 + i * .55, .95, z - .12, -15.4 + i * .55, .98, z + .12); }
        K.tegu({ id: 'tele', x: -12.4, z: -6, r: 1.3, label: 'Näpi telefoni', fn: () => { const g = G(); g.say(g.P, K.pick(['jäi mu sõrmejälg peale', 'alarm piiksus, lahkun aeglaselt', 'maksab rohkem kui opel']), 2.4); } });
        for (const z of [-18, -15.5, -13]) K.asi('riiul_pood', 17.3, z, -H, { w: 2.2 });
        K.tegu({ id: 'raamat', x: 15.6, z: -15.5, r: 1.4, label: 'Sirvi raamatut', fn: () => { const g = G(); g.say(g.P, ['kuidas olla kaine, õhuke raamat', 'sada suppi, ükski pole õllesupp', 'lõpus sai koer koju'][(o.raamat = (o.raamat || 0) + 1) % 3], 2.6); if (o.raamat == 1) g.add(20, 'lugesid ühe lehe'); } });
        P.kast(0x6a2a8a, 14.8, 0, -3.2, 17.4, 1.05, -2.4); K.takista(14.8, 0, -3.2, 17.4, 1.2, -2.4);
        const kp = K.inimene({ x: 16, z: -1.4, a: PI, nimi: 'piletimüüja Vlad', pose: 'seisab', jutt: ['täna jookseb film autost', 'popkorn on soolasem kui elu', 'saalis ei norsata, kõvasti'], look: { top: 0x6a2a8a, hair: 0x2a1c14, age: 22 } });
        const ekr = K.tex(128, 64, g => { g.fillStyle = '#7ab4e0'; g.fillRect(0, 0, 128, 64); g.fillStyle = '#4a8a3a'; g.fillRect(0, 44, 128, 20); g.fillStyle = '#c8402a'; g.fillRect(44, 30, 40, 16); g.fillRect(52, 20, 22, 12); g.fillStyle = '#1a1a1a'; for (const x of [52, 76]) { g.beginPath(); g.arc(x, 46, 7, 0, 7); g.fill(); } g.fillStyle = '#fff'; g.font = 'bold 11px sans-serif'; g.fillText('OPEL 2: TAGASI', 24, 12); });
        const s = K.mesh(new K.T.PlaneGeometry(5, 2.5), ekr, x1 - .1, 2, -9.5); s.rotation.y = -H; K.lahti(s);
        for (const z of [-10.5, -8.5]) { K.asi('rongipink', 12.5, z, H); K.iste(12.55, z, H, { h: .45 }); }
        ost(K, kp, { id: 'pilet', x: 14.2, z: -3.8, label: 'Osta kinopilet', hind: 7, tee: g => { g.say(kp, 'istu maha, juba käib', 2.4); o.kino = 1; g.add(30, 'käisid kinos'); g.hiljem(3, () => g.say(g.P, K.pick(['peategelane on auto', 'ta jääb ellu, ma vaatasin lõppu', 'nutsin, aga popkorni pärast']), 2.8)); } });
        K.asi('automaat', 8, -21.4, 0); K.asi('lill', -17, -1, 0); K.asi('lill', 17, -21, 0); K.asi('pink', -6, -3, PI); K.iste(-6, -3.05, PI, { h: .45 });
        K.inimene({ x: 4, z: -9, a: -.8, nimi: 'turvamees Igor', pose: 'seisab', jutt: ['ma näen kõike, ka sokke', 'jooksmine on keelatud, kukkumine lubatud', 'vahetus lõpeb kolme tunni pärast'], look: { top: 0x1f2a3a, hair: 0x4a3a2a, age: 47 } });
        IDA.valvur(K); P.lopp(); K.valgus(-9, 3.8, -11, 0xfff2dc, 8, 20); K.valgus(9, 3.8, -11, 0xfff2dc, 8, 20);
      } },
      sook: { h: 4, valgus: { taevas: 0xfff0dc, maa: 0x8a7a66 }, tee(K) {
        const IDA = window.IDA, P = IDA.pliiats(K), G = () => K.G, o = K.o; asjad(K);
        const x0 = -12, x1 = 12, z0 = -40, z1 = -22, h = 4;
        IDA.tuba(K, P, x0, z0, x1, z1, h, K.mat(0xf0e2c8), K.mat(0x9a6a4a), K.mat(0xf6f4ee, { emissive: 0x302c24 }));
        IDA.uks(K, P, 0, z1 - .02, PI, 0xc85a1a, 2.4); K.uks(0, z1, PI, { to: 'saal', label: 'Mine tagasi poodidesse', w: 2.4 });
        const lett = (x, col, t) => { P.kast(col, x - 2.6, 0, -37.4, x + 2.6, 1.05, -36.6); P.kast(0xeee8da, x - 2.7, 1.05, -37.5, x + 2.7, 1.12, -36.5); K.takista(x - 2.7, 0, -37.5, x + 2.7, 1.2, -36.5); IDA.silt(K, t, x, 3, z0 + .06, 0, 4.6, .7, { bg: '#' + col.toString(16).padStart(6, '0'), fg: '#fff' }); };
        lett(-7.5, 0xc0302a, 'BURKSIMAJA'); lett(0, 0x2a7a4a, 'PIRUKAD'); lett(7.5, 0x6a4430, 'KOHVINURK');
        const a = K.inimene({ x: -7.5, z: -38.4, a: 0, nimi: 'kokk Dima', pose: 'seisab', jutt: ['pihv on kuum, sõrmed eemale', 'friikad saavad kohe, homme', 'kaste on saladus, ka mulle'], look: { top: 0xc0302a, hair: 0x2a1c14, age: 28 } });
        const b = K.inimene({ x: 0, z: -38.4, a: 0, nimi: 'pirukatädi Valja', pose: 'seisab', jutt: ['kapsaga või üllatusega', 'eile küpsetatud, südamega', 'sa oled kõhn, võta kaks'], look: { woman: true, top: 0x2a7a4a, hair: 0xd8d4cc, age: 63 } });
        const c = K.inimene({ x: 7.5, z: -38.4, a: 0, nimi: 'barista Anton', pose: 'seisab', jutt: ['nimi topsile v', 'piim on otsas, vaht mitte', 'kohv ei ravi pohmelli, aga üritab'], look: { top: 0x6a4430, hair: 0x8a5a2a, age: 23 } });
        for (const x of [-9, 6]) K.asi('kassa', x, -37, 0, { y: 1.12 }); K.asi('kohvimasin', 9, -37.1, 0, { y: 1.12 });
        const soo = (g, k, t, p, s) => { g.drink?.(k); g.say(g.P, t, 2.6); g.add(p, s); };
        ost(K, a, { id: 'burger', x: -7.5, z: -35.4, label: 'Söö burger', hind: 5, tee: g => soo(g, 'ida_burger', K.pick(['kaste jooksis varrukasse', 'kolm korrust nagu kuursaal', 'mõmm nämm']), 25, 'sõid burgeri') });
        ost(K, b, { id: 'pirukas', x: 0, z: -35.4, label: 'Söö pirukas', hind: 2, tee: g => soo(g, 'ida_pirukas', K.pick(['üllatus oli ka kapsas', 'nagu vanaema, ainult kiirem']), 15, 'sõid piruka') });
        ost(K, c, { id: 'kohv', x: 7.5, z: -35.4, label: 'Joo kohvi', hind: 2, tee: g => soo(g, 'ida_kohv', K.pick(['silmad käisid lahti', 'süda teeb trummi', 'nüüd jaksab veel poes käia']), 10, 'jõid kohvi') });
        for (const [x, z] of [[-8, -30], [-3, -27], [4, -31], [8.5, -26.5]]) { K.asi('laud_ymar', x, z, 0); K.asi('tool', x - .9, z, H); K.asi('tool', x + .9, z, -H); K.iste(x + .9, z, -H, { h: .45 }); }
        K.inimene({ x: -8.9, z: -30, a: H, pose: 'istub', nimi: 'onu Kolja', jutt: ['ma istun siin naist oodates', 'kolmas pirukas, naine veel poes', 'kui küsib, sa pole mind näinud'], look: { top: 0x5a6a8a, hair: 0x9a9a94, age: 61 } });
        K.tegu({ id: 'kolaveda', x: 10, z: -23.8, r: 1.3, label: 'Vii kandik ära', fn: () => { const g = G(); g.say(g.P, o.kandik ? 'see on nüüd mu töö v' : 'esimene kord elus', 2.4); if (!o.kandik) { o.kandik = 1; g.add(30, 'koristasid enda järelt'); } } });
        K.asi('prygikast', 11.4, -22.8, -H); K.asi('lill', -11.3, -22.8, 0);
        P.lopp(); K.valgus(0, 3.5, -31, 0xffe8c4, 10, 22);
      } },
      torn: { valis: true, auk: false, h: 4, valgus: { taevas: 0xf2f8ff, maa: 0x8a8a80 }, tee(K) {
        const IDA = window.IDA, P = IDA.pliiats(K), G = () => K.G, o = K.o;
        K.pind(TX - 4.7, TZ - 4.7, TX + 4.7, TZ + 4.7, (x, z) => { const r = Math.hypot(x - TX, z - TZ); return r > 1.8 && r < 4.8 ? Y : -1e9; });
        K.ring(TX, TZ, 2.05, Y - 1, Y + 3);
        for (let i = 0; i < 16; i++) { const a = (i + .5) / 16 * PI * 2; K.kastR(TX + Math.sin(a) * 4.8, TZ + Math.cos(a) * 4.8, a, .97, .12, Y - 1, Y + 1.2, null, true); }
        maja(K, P, false); IDA.uks(K, P, TX, TZ + 1.9, 0, 0x2a5a72, 1); P.lopp();
        K.uks(TX, TZ + 1.95, 0, { to: null, label: 'Mine alla', w: 1, y: Y });
        const jan = K.inimene({ x: TX - 3.4, z: TZ - 1, y: Y, a: -PI * .6, nimi: 'fotograaf Žanna', pose: 'seisab', jutt: ['siit paistab terve Narva', 'paneelmajad on päikeses ilusad', 'ära hinga, ma teen pilti'], look: { woman: true, top: 0xd0803a, hair: 0x2a1c14, age: 33 } });
        K.tegu({ id: 'linn', x: TX, z: TZ - 3.4, y: Y, r: 1.5, label: 'Vaata linna', fn: () => { const g = G(); g.say(g.P, ['nii palju aknaid, keegi vaatab vastu', 'autod on nagu kommid', 'kuskil seal on mu soodukupong'][(o.linn = (o.linn || 0) + 1) % 3], 2.6); if (o.linn == 1) g.add(40, 'vaatasid Narvat ülevalt'); } });
        K.tegu({ id: 'foto', x: TX - 2.6, z: TZ + 2.4, y: Y, r: 1.4, label: 'Tee selfi', fn: () => { const g = G(); g.say(jan, K.pick(['pöial oli ees', 'silmad kinni, ideaalne', 'torn jäi välja, sina mitte']), 2.4); if (!o.selfi) { o.selfi = 1; g.add(30, 'said pildi'); } } });
      } }
    }, tapp: []
  });
}
