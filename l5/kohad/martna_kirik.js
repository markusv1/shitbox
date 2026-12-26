// Martna Püha Martini kirik: a wide white country church, the porch with the door on the north side, a small west tower, medieval paintings in the choir. Frame: +x east, +z south.
{
  const PI = Math.PI, H2 = PI / 2, KAT = 0x44464a, KAT2 = 0x3a3c40;
  Koht({
    id: 'martna_kirik', nimi: 'Martna kirik', x: -53841.6, z: 63867.4, a: 0, r: 40, kaugus: 600, etak: [192785], takso: [-53835, 63825, -1.8],
    valis(K) {
      const P = LAAS_K.pliiats(K), M = LAAS_M, va = LAAS_K.kivi(K, true);
      M.plokk(K, P, va, -17, -8, 17, 8, 7); LAAS_K.katus(P, -17, -8, 17, 8, 7, 13.5, KAT, va);
      // the north porch
      M.plokk(K, P, va, 4.6, -10.6, 11.1, -8, 4); LAAS_K.katus(P, 4.6, -10.6, 11.1, -8, 4, 5.8, KAT2, va); M.uks(P, 7.85, -10.6, PI, 1.7, 2.9);
      // the west tower of the 1860s standing on the gable
      P.kast(va, -16.6, 7, -2.8, -11, 18, 2.8); P.kast(0xd8d0c0, -16.85, 15.6, -3.05, -10.75, 15.9, 3.05); P.kast(0xd8d0c0, -16.85, 18, -3.05, -10.75, 18.3, 3.05);
      for (const [x, z, a] of [[-16.6, 0, -H2], [-11, 0, H2], [-13.8, 2.8, 0], [-13.8, -2.8, PI]]) LAAS_K.kaar(P, 0x2c2620, x, 13, z, a, 1.3, 2.3, .06);
      P.toru(KAT2, -13.8, 18.3, 0, 4.1, 0, 9, 4, PI / 4); P.toru(0xc9a03a, -13.8, 27.2, 0, .25, .25, .4, 6); M.rist(P, -13.8, 27.4, 0, 1.4);
      // the narrow east windows and the round one in the west gable
      M.aknad(P, 0, 8, [-12, -5, 2, 9], 2.2, 1.2, 3.4); M.aknad(P, PI, -8, [-12, -4], 2.6, .9, 2.8); M.aknad(P, H2, 17, [-3.5, 0, 3.5], 2.4, .8, 3.6);
      P.toru(0x34465a, -17.02, 3.6, 0, .01, .01, .01, 4); LAAS_K.kaar(P, 0xc8c0ac, -17, 3, 0, -H2, 1.6, 1.6, .04, .8); LAAS_K.kaar(P, 0x34465a, -17, 3.15, 0, -H2, 1.3, 1.3, .07, .65);
      M.ristid(K, [[-22, -4], [-23, 3, 1.3], [-9, 14], [3, 15, .8], [20, 11], [22, -3, 1.2]]);
      P.nel(0xa89c88, [6.9, .05, -16], [8.8, .05, -16], [8.8, .05, -10.6], [6.9, .05, -10.6], [0, 1, 0]); P.lopp();
      K.uks(7.85, -10.75, PI, { to: 'kirik', label: 'Astu kirikusse', w: 2 });
      const G = () => K.G, mees = K.inimene({ x: 11.5, z: -13.5, a: -2.4, nimi: 'kirikuvaht Ülo', pose: 'seisab', jutt: ['uks on põhja pool', 'sees on maalingud, vaata üles', 'lai maja, üksainus lööv', 'torn on noorem kui ülejäänu', 'tule, sees pole tuult'], look: { top: 0x3a4438, hair: 0xc8c8c8, age: 70 } });
    },
    sees: {
      kirik: { h: 10, valgus: { taevas: 0xfff6e4, maa: 0x8a7a66 }, tee(K) {
        const s = LAAS_M.saal(K, { L: 14, W: 6.8, h: 5.6, v: 2.8, maal: true, uks: 'pohi' }), G = () => K.G;
        // the old painted band and the bishop's arms on the walls of the choir
        const opet = K.inimene({ x: 11.8, z: 2.6, y: .34, a: -H2 - .4, nimi: 'õpetaja Mart', pose: 'seisab', jutt: ['kolm kihti maalinguid, üksteise peal', 'punane, must ja hall. rohkem polnudki vaja', 'tähed on sirkliga tehtud, kõik ühesuurused', 'mustri nimi on kalaluu. ära küsi kala kohta', 'su sõbrad vaatasid lakke. üks jäi magama'], look: { top: 0x121214, hair: 0x9a9288, age: 58 } });
        s.tegu('maal', 9, -2.2, 'Küsi maalingute kohta', () => { const g = G(), n = K.o.maal = (K.o.maal || 0) + 1; g.say(opet, ['keskaja meister. pintsel jäme, käsi julge', 'vahepeal võõbati üle, 2005 saadi jälle välja', 'täpsemalt ei tea keegi. nagu sinu eilne õhtu'][(n - 1) % 3], 3); if (n == 1) g.add(60, 'kuulasid maalingute loo'); }, 2);
      } }
    }, tapp: []
  });
}
