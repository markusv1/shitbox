// Vaivara Sinimägede muuseum, Roheline 19c: the old manor granary and smithy, limestone below, plaster above, a red hip roof; inside a quiet room about the people and the three hills. Frame: the middle of the west front, +z out, +x along it.
{
  const PI = Math.PI, H2 = PI / 2, Y = .4, PAE = 0xb4aa94, KROHV = 0xe4dcc4, KAT = 0x9a3c2c, PUU = 0x5a3c24, VA = 0xf2eee4;
  const KUJU = [[-8.3, -18], [7.5, -18], [7.5, 0], [-8.3, 0]];
  Koht({
    id: 'sinimae_muuseum', nimi: 'Sinimägede mälestuse muuseum', x: 178096.7, z: 23.5, a: 4.66, r: 26, kaugus: 400, etak: [9598037], takso: [178090, 6, 4.7],
    valis(K) {
      const S = window.IDASK, P = S.Pliiats(K), maa = (x, z) => World.ground(...K.linna(x, z)) - K.raam.y;
      S.seinad(K, P, KUJU, { h: 5.6, sein: KROHV, sokkel: PAE, raam: VA, read: [[1.3, 1, 1.4], [3.7, .9, 1]], samm: 3.2, vahe: (x, z) => z > -.1 && Math.abs(x) < 2.4, karniis: PAE });
      P.kelp(KAT, -8.9, 8.1, -18.6, .6, 5.6, 4);
      for (let i = 0; i < 46; i++) { const x = -8.1 + (i * 3.7 % 15.4); if (Math.abs(x) < 1.6) continue; P.lapp(i % 2 ? 0xa49a82 : 0xc4baa4, x, .1 + (i % 4) * .28, .06, 0, .55 + (i % 3) * .2, .24, .02); }
      S.uksPilt(P, 0, Y, 0, 0, PUU, 1.8, 2.5); P.kaar(PAE, 0, Y + 2.4, 0, 0, 2.3, 1.1, .03);
      P.kast(PUU, -1.8, Y + 2.95, 0, 1.8, Y + 3.1, 1.3); for (const s of [-1.6, 1.6]) P.kast(PUU, s - .08, Y, 1.1, s + .08, Y + 2.95, 1.26);
      S.trepp(K, P, 0, 0, 3.6, Y);
      S.silt(K, 'SINIMÄGEDE MUUSEUM', 0, Y + 4.2, .14, 0, 5, .6, '#2e3a48', '#f2eee4');
      K.uks(0, .15, 0, { to: 'saal', label: 'Astu muuseumi', y: Y, w: 1.8 });
      const bx = -5, by = maa(bx, 1.8); S.pink(K, P, bx, 1.8, 0, by);
      const x = 5.5, y = maa(x, 2); P.toru(PAE, x, y - .2, 2, .9, .65, 1.1, 7); K.ring(x, 2, .9); S.silt(K, 'kodust lahkunutele', x, y + .5, 2.85, 0, 1.3, .25, '#2a2a2c', '#e8e4d8');
      P.lopp();
    },
    sees: {
      saal: { h: 3.6, valgus: { taevas: 0xf0ece4, maa: 0x6a6258 }, tee(K) {
        const S = window.IDASK, P = S.Pliiats(K), G = () => K.G, o = K.o;
        S.tuba(K, P, -8, 7.2, -17.7, -.2, 3.6, 0xd8d0bc, 0x6a4c34);
        K.uks(0, -.4, PI, { to: null, label: 'Mine välja', w: 1.8 }); S.uksPilt(P, 0, 0, -.22, PI, PUU, 1.6, 2.5);
        for (const z of [-6, -12]) { P.kast(PUU, -8, 3.35, z - .12, 7.2, 3.6, z + .12); for (const x of [-2.6, 2.4]) { P.toru(PUU, x, 0, z, .14, .14, 3.4, 6); K.ring(x, z, .18); } }
        P.kast(PUU, -2.2, 0, -10.6, 2.2, .85, -8.4); P.kast(0x6a7a4a, -2.15, .85, -10.55, 2.15, .9, -8.45); for (const [x, r, h] of [[-1.3, .55, .45], [0, .75, .65], [1.4, .6, .38]]) P.toru(0x4a5a32, x, .9, -9.5, r, r * .2, h, 10); P.kast(0x5a8aa8, -2.15, .9, -8.8, 2.15, .91, -8.65); K.takista(-2.2, 0, -10.6, 2.2, 1.6, -8.4);
        S.silt(K, 'kolm mäge', 0, .5, -8.37, 0, 1.3, .28);
        for (let i = 0; i < 6; i++) { const z = -2.8 - i * 2.4; P.lapp(PUU, -7.99, 1.3, z, H2, 1.3, 1, .02); P.lapp(0xc8bca0, -7.99, 1.4, z, H2, 1.1, .8, .04); P.kaar(0x6a5c48, -7.99, 1.5, z + .2 - (i % 2) * .4, H2, .3, .45, .06); P.lapp(0x6a5c48, -7.99, 1.45, z, H2, .9, .2, .07); }
        for (const z of [-4.5, -12.5]) { P.kast(PUU, 4.6, 0, z - .8, 6, .9, z + .8); for (let i = 0; i < 4; i++) P.kast(i % 2 ? 0xe8dcc0 : 0xd8c8a0, 4.8 + (i % 2) * .55, .9, z - .6 + i * .32, 5.25 + (i % 2) * .55, .93, z - .32 + i * .32); P.kast(0xcfe0e8, 4.6, 1.3, z - .8, 6, 1.32, z + .8); K.takista(4.6, 0, z - .8, 6, 1.4, z + .8); }
        const cz = -15.6; P.kast(0x7a5a38, -5.8, .55, cz - .7, -3.4, .65, cz + .7); for (const s of [-.75, .75]) { P.kast(0x7a5a38, -5.8, .65, cz + s - .06, -3.4, 1.05, cz + s + .06); P.toru(0x3a2c1c, -4.6, .15, cz + s * 1.1, .5, .5, .08, 10); P.toru(0x3a2c1c, -4.6, .55, cz + s * 1.1, .1, .1, .1, 8); } P.kast(0x8a6440, -5.5, .65, cz - .4, -4.7, 1.15, cz + .1); P.kast(0x5a4636, -4.5, .65, cz - .1, -3.8, 1, cz + .5); P.toru(0x8a8478, -5, .65, cz + .4, .28, .12, .5, 8); P.kast(0x7a5a38, -3.4, .55, cz - .06, -2.2, .62, cz + .06); K.takista(-6, 0, cz - .95, -2.2, 1.3, cz + .95);
        S.silt(K, '1944: kodust lahkumine', -4.2, 2.3, -17.65, 0, 2.8, .45, '#2e3a48', '#f2eee4'); S.silt(K, 'kirjad koju', -7.95, 2.7, -8.8, H2, 2, .45); S.silt(K, 'nimesid hoitakse', 3.4, 2.3, -17.65, 0, 2.4, .45);
        P.lapp(PUU, 3.4, .7, -17.69, 0, 2.6, 1.3, .02); P.lapp(VA, 3.4, .8, -17.69, 0, 2.4, 1.1, .04); for (let i = 0; i < 12; i++) P.lapp(0x8a8478, 2.7 + (i / 6 | 0) * 1.4, .92 + (i % 6) * .16, -17.69, 0, .9, .04, .06);
        S.pink(K, P, 6.6, -8.5, -H2);
        const giid = K.inimene({ x: 2.8, z: -7, a: -1.2, nimi: 'giid Marek', pose: 'seisab', jutt: ['siin räägime inimestest', 'kolm mäge, palju saatusi', 'pered läksid, mida kandsid', 'mõni ei saanudki koju', 'küsi rahulikult, ma vastan'], look: { top: 0x3a4450, hair: 0x6a4a2a, glasses: 1, age: 41 } });
        S.tegu(K, 'makett', 0, -7.6, 'Vaata maketti', g => g.say(giid, K.pick(['need on Sinimäed', 'sinine joon on jõgi', 'täna on seal vaikne mets']), 2.8), 1.5);
        S.tegu(K, 'kiri', -6.8, -7.6, 'Loe kirja', g => { g.say(g.P, K.pick(['"ema, ära muretse"', '"hoidke lehma eest"', '"kevadel tulen koju"']), 3); if (!o.kiri) { o.kiri = 1; g.add(40, 'lugesid vana kirja'); } });
        S.tegu(K, 'kohver', -4.2, -14.2, 'Vaata vankrit', g => g.say(g.P, K.pick(['kogu kodu ühel vankril', 'mida mina kaasa võtaks', 'lapse king jäi peale']), 2.8), 1.6);
        S.tegu(K, 'nimed', 3.4, -16.6, 'Seisa vaikselt', g => g.say(g.P, '...', 3), 1.5);
        P.lopp(); K.valgus(0, 3, -5, 0xfff2e0, 7, 12); K.valgus(0, 3, -13, 0xfff2e0, 7, 12);
      } }
    }, tapp: []
  });
}
