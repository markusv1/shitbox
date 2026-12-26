// Narva, the Fama shopping centre as "Faama keskus" (2006): a huge white box with a red band and a glass entrance; inside a mall hall with a massage chair, a claw machine, a fitting corner and a snack stall. Frame: the front door, +z south.
{
  const PI = Math.PI, H = PI / 2;
  const PTS = [[-12.8, .2], [-13, -3.6], [-54.6, -3.7], [-54.7, .8], [-76.5, 1], [-76.4, -23.6], [-73.1, -23.6], [-72.9, -84.5], [-37.5, -84.3], [-38.7, -99.5], [-49.3, -98.3], [-51.9, -117], [40.7, -127.9], [42.4, -112.7], [49.7, -113.7], [52.2, -83.9], [80.8, -83.8], [80.4, -22.6], [72.9, -22.7], [72.8, -7.9], [78.1, -7.8], [78, .2]];
  Koht({
    id: 'narva_fama', nimi: 'Faama keskus', x: 195860, z: -1805.9, a: .075, r: 140, kaugus: 600, etak: [5137458], takso: [195862.1, -1753.5, .075],
    valis(K) {
      const I = window.IDA, P = I.pliiats(K), sein = I.muster(K, 128, 128, g => { g.fillStyle = '#e9ebec'; g.fillRect(0, 0, 128, 128); g.fillStyle = '#c4c8cc'; g.fillRect(0, 0, 128, 2); g.fillRect(0, 64, 128, 2); g.fillRect(0, 0, 2, 128); });
      I.hoone(K, P, PTS, 0, 14, sein, K.mat(0x6a7076), { bw: 4, bh: 4, aar: K.mat(0xc8322c), sokkel: K.mat(0x55595e) });
      const klaas = I.muster(K, 64, 128, g => { g.fillStyle = '#c8ced2'; g.fillRect(0, 0, 64, 128); g.fillStyle = '#2f5f7c'; g.fillRect(3, 3, 58, 122); g.fillStyle = 'rgba(255,255,255,.22)'; g.fillRect(10, 3, 12, 122); });
      P.sein(klaas, -10, .3, -1.8, .3, .2, 10, 2, 3.4); P.sein(klaas, 1.8, .3, 10, .3, .2, 10, 2, 3.4); P.sein(klaas, -1.8, .3, 1.8, .3, 3.2, 10, 1.8, 3.4);
      P.sein(klaas, 16, .34, 70, .34, .4, 3.2, 3, 3); P.sein(klaas, -52, -3.5, -16, -3.5, .4, 3.2, 3, 3);
      for (const [a, b, z] of [[-12.6, 77.9, .4], [-54.6, -13, -3.45]]) P.kast(0xc8322c, a, 3.3, z - .5, b, 4.2, z);
      P.kast(0xc8322c, -10.4, 10, -.2, 10.4, 12.8, 1.4); P.kast(0xc8322c, -4, 2.9, 0, 4, 3.3, 2.8);
      I.uks(K, P, 0, .32, 0, 0x2a5a72, 3);
      I.silt(K, 'FAAMA KESKUS', 0, 11.4, 1.43, 0, 17, 2.2, { bg: '#c8322c', fg: '#ffffff' });
      I.silt(K, 'TOIT · RIIDED · KINGAD', 40, 8, .25, 0, 22, 1.6, { bg: '#e9ebec', fg: '#c8322c' });
      P.lopp();
      K.pind(-4, -.2, 4, 3, .05);
      K.uks(0, .45, 0, { to: 'hall', label: 'Astu keskusesse', w: 3 });
      K.inimene({ x: 6, z: 3, a: -.5, nimi: 'kärumees Žora', pose: 'seisab', jutt: ['käru tahab münti', 'parklas on tuul', 'kes jätab käru keset teed, on paha'], look: { top: 0xe8a020, hair: 0x3a2a1a, age: 34 } });
      for (let i = 0; i < 4; i++) K.asi('kary', -7 - i * .5, 3, PI / 2);
    },
    kauge(K) { World.ground(195860, -1805.9); K.box(-73, 0, -117, 80, 14, -4, K.mat(0xdfe2e4), false); },
    sees: {
      hall: { h: 6, valgus: { taevas: 0xfff8ee, maa: 0x8a8a88 }, tee(K) {
        const I = window.IDA, P = I.pliiats(K), G = () => K.G, o = K.o;
        I.tuba(K, P, -12, -16, 12, 0, 6, K.mat(0xe9ebec), K.mat(0xbcb6aa), K.mat(0xf6f6f2, { emissive: 0x33332e }));
        for (let x = -12; x < 12; x += 4) for (let z = -16; z < 0; z += 4) P.nel(0xa8a296, [x, .01, z + 2], [x + 2, .01, z + 2], [x + 2, .01, z], [x, .01, z]);
        for (const x of [-7, 0, 7]) for (const z of [-12, -5]) P.kast(K.mat(0xffffff, { emissive: 0xfff2d8 }), x - .8, 5.9, z - .8, x + .8, 5.99, z + .8);
        for (const [t, x, c] of [['KINGAKUUT', -7, '#2a5a8a'], ['KÄRTSU MOOD', 0, '#8a2a5a'], ['PIRAKAS', 7, '#c8322c']]) { I.silt(K, t, x, 3.4, -15.95, 0, 5, .8, { bg: c, fg: '#fff' }); P.nel(K.mat(0x3a5868, { emissive: 0x0a1a20 }), [x - 2.6, .1, -15.97], [x + 2.6, .1, -15.97], [x + 2.6, 2.8, -15.97], [x - 2.6, 2.8, -15.97]); }
        I.uks(K, P, 0, -.02, PI, 0x2a5a72, 2.8);
        K.uks(0, 0, PI, { to: null, label: 'Mine välja', w: 2.8 });
        P.kast(0x3a2a26, -10.4, 0, -6.8, -9.4, .45, -5.8); P.kast(0x5a3a32, -10.9, .45, -6.8, -10.4, 1.4, -5.8); for (const z of [-6.95, -5.8]) P.kast(0x2a1a16, -10.6, .45, z, -9.4, .75, z + .15); K.takista(-10.9, 0, -6.95, -10.4, 1.4, -5.65); K.iste(-9.8, -6.3, H, { h: .45 });
        K.tegu({ id: 'massaaz', x: -8.8, z: -5.2, r: 1.3, label: 'Toksi massaaži, 2 €', fn: () => { const g = G(); if (!g.maksa(2)) return g.say(g.P, 'peenraha otsas', 2); g.fx?.('cash'); g.say(g.P, 'vrrrr vrrr', 2); g.hiljem?.(2.2, () => g.say(g.P, K.pick(['ribid liiguvad', 'ära lõpeta, tool', 'neer vahetas kohta']), 2.4)); if (!o.massaaz) { o.massaaz = 1; g.add(70, 'said massaaži'); } } });
        K.asi('mangumasin', 10.8, -6, -H);
        K.tegu({ id: 'konks', x: 9.6, z: -6, r: 1.3, label: 'Püüa karu, 1 €', fn: () => { const g = G(); if (!g.maksa(1)) return g.say(g.P, 'tasku on tühi', 2); g.fx?.('cash'); const n = o.karu = (o.karu || 0) + 1; g.say(g.P, n % 4 == 0 ? 'SAIN KÄTTE' : K.pick(['libises ära', 'konks on laisk', 'peaaegu, peaaegu']), 2.2); if (n == 4) g.add(150, 'püüdsid kaisukaru'); } });
        K.asi('riidestange', -5, -13.4, 0); K.asi('mannekeen', -2.4, -13.6, 0); K.asi('peegel', 2.6, -15.7, 0); K.asi('riiul_pood', -8.6, -15.3, 0, { w: 3 });
        K.tegu({ id: 'proovi', x: 2.6, z: -14.6, r: 1.4, label: 'Vaata peeglisse', fn: () => { const g = G(); g.say(g.P, K.pick(['ilus mees, väsinud', 'jope vajaks pesu', 'peegel valetab']), 2.4); } });
        K.tegu({ id: 'kingad', x: -8.2, z: -14.1, r: 1.4, label: 'Proovi kingi', fn: () => { const g = G(), n = o.king = (o.king || 0) + 1; g.say(g.P, ['number 45, jalg 43', 'need piiksuvad', 'vasak sobib, parem mitte'][(n - 1) % 3], 2.4); if (n == 1) g.add(40, 'proovisid kingi'); } });
        K.asi('letid', 7, -12, 0); const tadi = K.inimene({ x: 7, z: -13.2, a: 0, nimi: 'pirukatädi Olga', pose: 'seisab', jutt: ['pelmeenid v pirukas', 'kohe tuleb kuum', 'vali kiiresti, saba kasvab'], look: { top: 0xf2f0ea, hair: 0xb05a2a, female: 1, age: 52 } });
        K.tegu({ id: 'tsebu', x: 7, z: -10.8, r: 1.4, label: 'Osta tšeburekk, 2 €', fn: () => { const g = G(); if (!g.maksa(2)) return g.say(tadi, 'kaks eurot, kullake', 2.2); g.fx?.('cash'); g.item.tsheburekk ||= { n: 'tšeburekk', sook: 1, make() { const t = new K.T.Group(), q = World.mesh(new K.T.CylinderGeometry(.1, .1, .03, 10, 1, false, 0, PI), K.mat(0xd8a048), 0, .06, 0, t); q.rotation.x = H; return t; } }; g.take('tsheburekk'); g.say(tadi, 'ettevaatust, rasv on kuum', 2.4); if (!o.tsebu) { o.tsebu = 1; g.add(50, 'ostsid tšebureki'); } } });
        K.asi('pink', 0, -8, 0); K.iste(0, -8, 0, { h: .46 }); K.asi('lill', -1.6, -8, 0); K.asi('lill', 1.6, -8, 0);
        K.inimene({ x: -3, z: -5, a: .8, nimi: 'ootav mees', pose: 'seisab', jutt: ['naine proovib kolmandat tundi', 'ma olen siin eilsest', 'istu, sina ka ootad'], look: { top: 0x4a4a52, hair: 0x6a5a4a, age: 48 } });
        P.lopp(); K.valgus(-6, 5, -8, 0xfff0e0, 9, 18); K.valgus(6, 5, -8, 0xfff0e0, 9, 18);
      } }
    }
  });
}
