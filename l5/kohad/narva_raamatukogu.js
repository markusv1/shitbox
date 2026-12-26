// Narva city library (1987): red brick with tall narrow windows and a bilingual sign; inside the reading room where one has to be quiet. Frame: the front door, +z out to the west.
{
  const PI = Math.PI, H = PI / 2;
  const PTS = [[21.9, 2.7], [8.5, 2.9], [8.5, 0], [-8.5, 0], [-8.4, -31.5], [21.8, -31.3]];
  Koht({
    id: 'narva_raamatukogu', nimi: 'Narva raamatukogu', x: 196432.65, z: -1259.2, a: -1.228, r: 45, kaugus: 400, etak: [6128040], takso: [196428.3, -1257.7, -1.228],
    valis(K) {
      const I = window.IDA, P = I.pliiats(K), sein = I.muster(K, 128, 128, g => { g.fillStyle = '#a8553c'; g.fillRect(0, 0, 128, 128); g.fillStyle = 'rgba(0,0,0,.14)'; for (let j = 0; j < 128; j += 8) g.fillRect(0, j, 128, 1.5); g.fillStyle = '#e4dccc'; g.fillRect(42, 14, 44, 100); g.fillStyle = '#2c4658'; g.fillRect(47, 19, 34, 90); g.fillStyle = '#e4dccc'; g.fillRect(47, 46, 34, 4); });
      I.hoone(K, P, PTS, 0, 15, sein, K.mat(0x6a6e72), { bw: 2.6, bh: 3.75, aar: K.mat(0xd8d0c0), sokkel: K.mat(0x6a645e) });
      P.kast(0xd8d0c0, -3.6, 3, 0, 3.6, 3.4, 2); for (const x of [-3.3, 3.3]) { P.kast(0x8a3e2c, x - .2, -.2, 1.5, x + .2, 3, 1.9); K.takista(x - .2, -1, 1.5, x + .2, 3, 1.9); }
      I.uks(K, P, 0, .03, 0, 0x4a3424, 2.4);
      I.silt(K, 'RAAMATUKOGU', 0, 4.3, .15, 0, 7, .9, { bg: '#e4dccc', fg: '#4a2a1c' }); I.silt(K, 'БИБЛИОТЕКА', 0, 3.2, 2.03, 0, 3.4, .36, { bg: '#d8d0c0', fg: '#4a2a1c' });
      P.lopp();
      K.pind(-3.6, -.2, 3.6, 2.2, .05);
      K.uks(0, .2, 0, { to: 'saal', label: 'Astu raamatukokku', w: 2.4 });
      K.inimene({ x: 5, z: 4.6, a: -.5, nimi: 'üliõpilane Dima', pose: 'seisab', jutt: ['sees on wifi ja vaikus', 'mul on eksam homme', 'viivis on kakssada lehekülge'], look: { top: 0x3a5a3a, hair: 0x2a1a10, age: 21 } });
    },
    kauge(K) { World.ground(196432.65, -1259.2); K.box(-8, 0, -31, 21, 15, 0, K.mat(0xa8553c), false); },
    sees: {
      saal: { h: 4.2, valgus: { taevas: 0xfff6e4, maa: 0x8a7a66 }, tee(K) {
        const I = window.IDA, P = I.pliiats(K), G = () => K.G, o = K.o;
        I.tuba(K, P, -7, -14, 7, 0, 4.2, K.mat(0xe4dccc), K.mat(0x8d6b48), K.mat(0xf4f2ea, { emissive: 0x2e2c27 }));
        P.nel(0x3a5a48, [-1, .012, -.2], [1, .012, -.2], [1, .012, -10], [-1, .012, -10]);
        I.uks(K, P, 0, -.02, PI, 0x4a3424, 2.2);
        K.uks(0, 0, PI, { to: null, label: 'Mine välja', w: 2.2 });
        for (const z of [-4, -8]) K.asi('raamaturiiul', -6.6, z, H); for (const x of [-4.5, -1.5, 1.5, 4.5]) K.asi('raamaturiiul', x, -13.6, 0);
        K.asi('raamaturiiul', -3.6, -10.6, 0); K.asi('raamaturiiul', 3.6, -10.6, 0);
        K.asi('laud', 4, -6.5, 0); K.asi('tool', 4, -5.5, PI); K.iste(4, -5.5, PI, { h: .46 }); K.asi('lill', 6.4, -.8, 0); K.asi('tugitool', -4, -2.2, H); K.iste(-4, -2.2, H, { h: .42 });
        K.asi('vastuvott', 4.6, -2.6, -H);
        const hoidja = K.inimene({ x: 6, z: -2.6, a: -H, nimi: 'raamatukoguhoidja Irina', pose: 'seisab', jutt: ['tsss', 'тише, palun', 'sosinal võib', 'tagasi kolme nädalaga'], look: { top: 0x6a4a7a, hair: 0x8a8a8a, female: 1, glasses: 1, age: 58 } });
        K.inimene({ x: 5.1, z: -6.5, a: -H, nimi: 'vanaisa Heino', pose: 'istub', jutt: ['loen ajalehte, eelmist', 'vaikselt, poiss', 'siin on soe ja tasuta'], look: { top: 0x5a5a48, hair: 0xe0e0e0, glasses: 1, age: 78 } });
        const tss = t => { const g = G(); g.say(hoidja, t || 'TSSSSS', 2); };
        K.tegu({ id: 'karju', x: 0, z: -5, r: 1.6, label: 'Karju kõvasti', fn: () => { const g = G(), n = o.karju = (o.karju || 0) + 1; g.say(g.P, 'HALLOOO', 1.6); g.hiljem?.(.9, () => tss(['TSSSSS', 'siin on RAAMATUKOGU', 'veel korra ja viivis', 'ma helistan su emale'][Math.min(3, n - 1)])); if (n == 1) g.add(40, 'said tsss näkku'); } });
        K.tegu({ id: 'sosista', x: 3, z: -2.6, r: 1.4, label: 'Sosista soov', fn: () => { const g = G(); g.say(g.P, K.pick(['kus on koomiksid', 'raamat opeli remondist v', 'midagi õhukest palun']), 2.2); g.hiljem?.(2, () => g.say(hoidja, K.pick(['kolmas riiul, sosinal', 'opel on ulme all', 'võta telefoniraamat']), 2.4)); } });
        K.tegu({ id: 'loe', x: 0, z: -12.4, r: 1.8, label: 'Võta raamat', fn: () => { const g = G(), n = o.loe = (o.loe || 0) + 1; g.say(g.P, K.pick(['„Kevade", lugemata', '„Kalevipoeg", raske', 'kokaraamat, nälg tuli', '„Tõde ja õigus", viis köidet']), 2.6); if (n == 3) { g.add(100, 'lugesid kolm pealkirja'); tss('hästi, vaikne lugeja'); } } });
        let paus = 0; K.tick(dt => { paus = Math.max(0, paus - dt); const g = K.G; if (g?.P?.jooks && !paus) { paus = 5; tss('ära jookse'); } });
        P.lopp(); K.valgus(0, 3.6, -7, 0xfff0d4, 9, 16);
      } }
    }
  });
}
