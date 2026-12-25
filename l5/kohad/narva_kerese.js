// Narva, Kerese shopping centre as "Keresse keskus" (1956, renovated): pale panels, a band of shop windows, red sign; inside one hall with shelves, a till and a hat stand. Frame: the front door, +z out to the west-southwest.
{
  const PI = Math.PI;
  const PTS = [[-28.2, -32.1], [-21.2, -31.9], [-21.3, -38.9], [28.5, -38.6], [28.3, 0], [-28.3, 0]];
  Koht({
    id: 'narva_kerese', nimi: 'Keresse keskus', x: 196151.4, z: -1393.1, a: -1.089, r: 50, kaugus: 450, etak: [635901], takso: [196170.5, -1368.5, -1.089],
    valis(K) {
      const I = window.IDA, P = I.pliiats(K), sein = I.muster(K, 128, 128, g => { g.fillStyle = '#e6dcc4'; g.fillRect(0, 0, 128, 128); g.fillStyle = '#8c8270'; g.fillRect(22, 24, 84, 74); g.fillStyle = '#35607a'; g.fillRect(27, 29, 74, 64); g.fillStyle = '#e6dcc4'; g.fillRect(62, 29, 4, 64); g.fillStyle = '#c9bfa4'; g.fillRect(0, 122, 128, 6); });
      I.hoone(K, P, PTS, 0, 10.8, sein, K.mat(0x70757a), { bw: 3.4, bh: 3.6, aar: K.mat(0xf4efe0), sokkel: K.mat(0x6a645a) });
      const klaas = K.mat(0x274a60, { emissive: 0x08151c });
      for (let x = -26.5; x < 26; x += 4) if (Math.abs(x + 1.7) > 4.5) P.nel(klaas, [x, .4, .06], [x + 3.4, .4, .06], [x + 3.4, 2.9, .06], [x, 2.9, .06]);
      P.kast(0xb83a30, -28.4, 3.15, -.05, 28.4, 3.75, .35);
      P.kast(0xb83a30, -3.6, 2.8, 0, 3.6, 3.2, 2.2);
      I.uks(K, P, 0, .03, 0, 0x2a5a72, 2.6);
      I.silt(K, 'KERESSE KESKUS', 0, 9.3, .2, 0, 14, 1.5, { bg: '#b83a30', fg: '#fff6e0' });
      I.silt(K, 'РИНОК · KAUBAD', 0, 3, 2.23, 0, 5.4, .38, { bg: '#b83a30', fg: '#fff' });
      P.lopp();
      K.pind(-3.6, -.2, 3.6, 2.4, .05);
      K.uks(0, .2, 0, { to: 'pood', label: 'Astu keskusesse', w: 2.6 });
      K.inimene({ x: 5, z: 2.2, a: -.5, nimi: 'onu Kolja', pose: 'seisab', jutt: ['sees on kõik olemas', 'naine ostab, mina ootan', 'kolm korrust sokke'], look: { top: 0x3a4a5a, hair: 0x9a9a9a, age: 61 } });
    },
    kauge(K) { World.ground(196151.4, -1393.1); K.box(-28, 0, -38, 28, 10.8, 0, K.mat(0xd8ceb8), false); },
    sees: {
      pood: { h: 4, valgus: { taevas: 0xfff8ee, maa: 0x8a8478 }, tee(K) {
        const I = window.IDA, P = I.pliiats(K), G = () => K.G, o = K.o;
        I.tuba(K, P, -8, -12, 8, 0, 4, K.mat(0xe8e0cc), K.mat(0xb8ac94), K.mat(0xf4f2ea, { emissive: 0x33332e }));
        for (const x of [-4, 4]) for (const z of [-9, -4]) P.kast(K.mat(0xffffff, { emissive: 0xfff2d8 }), x - .6, 3.92, z - .2, x + .6, 3.99, z + .2);
        I.uks(K, P, 0, -.02, PI, 0x2a5a72, 2.4);
        K.uks(0, 0, PI, { to: null, label: 'Mine välja', w: 2.4 });
        K.asi('riiul_pood', -7.4, -9, PI / 2, { w: 3 }); K.asi('riiul_pood', -7.4, -4.5, PI / 2, { w: 3 }); K.asi('riiul_pood', -2, -11.4, 0, { w: 3.4 });
        P.kast(0x8a6a48, 3.9, 0, -6, 4.6, .86, -4); P.kast(0xd8ceb4, 3.85, .86, -6.05, 4.65, .92, -3.95); K.takista(3.9, 0, -6, 4.6, .92, -4);
        K.asi('kassa', 4.25, -5, -PI / 2, { y: .92, kova: false });
        const muuja = K.inimene({ x: 5.4, z: -5, a: -PI / 2, nimi: 'müüja Sveta', pose: 'seisab', jutt: ['kott on kakskümmend senti', 'kohukesed on värsked', 'kaardiga v sulas'], look: { top: 0xb83a30, hair: 0x7a3a1a, female: 1, age: 44 } });
        K.tegu({ id: 'kohuke', x: 3.2, z: -5, r: 1.5, label: 'Osta kohuke, 1 €', fn: () => { const g = G(); if (!g.maksa(1)) return g.say(muuja, 'üks euro, kallis', 2); g.fx?.('cash'); g.item.kohuke ||= { n: 'kohuke', sook: 1, make() { const t = new K.T.Group(); World.mesh(new K.T.BoxGeometry(.05, .04, .12), K.mat(0x5a3418), 0, .06, 0, t); return t; } }; g.take('kohuke'); g.say(muuja, 'head isu', 2); if (!o.kohuke) { o.kohuke = 1; g.add(50, 'ostsid kohukese'); } } });
        P.toru(0x8a6a48, 1.5, 0, -10.4, .05, .05, 1.5, 6); P.toru(0xc03a30, 1.5, 1.5, -10.4, .26, .2, .14, 10); P.toru(0xc03a30, 1.5, 1.64, -10.4, .18, .02, .2, 10); K.ring(1.5, -10.4, .28, 0, 1.7);
        K.tegu({ id: 'myts', x: 1.5, z: -9.4, r: 1.3, label: 'Proovi mütsi', fn: () => { const g = G(), n = o.myts = (o.myts || 0) + 1; g.say(g.P, ['nagu päkapikk', 'peeglis on tundmatu', 'ei võta, pea sügeleb'][(n - 1) % 3], 2.4); g.hiljem?.(2, () => g.say(muuja, 'sobib küll, võtke', 2)); if (n == 1) g.add(60, 'proovisid mütsi'); } });
        K.tegu({ id: 'sokid', x: -6, z: -6.8, r: 1.5, label: 'Loe sokke', fn: () => { const g = G(); g.say(g.P, K.pick(['neli paari, üks hind', 'kõik mustad, õnneks', 'üks on paaritu']), 2.4); } });
        P.lopp(); K.valgus(0, 3.4, -6, 0xfff0d4, 9, 16);
      } }
    }
  });
}
