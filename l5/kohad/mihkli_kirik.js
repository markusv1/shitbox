// Mihkli Miikaeli kirik: a long low old country church with a square west tower of the 18th century, in a grove of big oaks. Frame: +x east along the nave, +z south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, KAT = 0x8a3c2e;
  Koht({
    id: 'mihkli_kirik', nimi: 'Mihkli kirik', x: -36759.6, z: 90256.1, a: .39, r: 55, kaugus: 600, etak: [149372], takso: [-36786, 90270, 2.02],
    valis(K) {
      const P = LAAS_K.pliiats(K), M = LAAS_M, va = LAAS_K.kivi(K, true);
      M.plokk(K, P, va, -18.4, -5.6, 4, 7.6, 6); LAAS_K.katus(P, -18.4, -5.6, 4, 7.6, 6, 11.6, KAT, va);
      M.plokk(K, P, va, 4, -5.4, 18.4, 7.8, 5.6); LAAS_K.katus(P, 4, -5.4, 18.4, 7.8, 5.6, 10.4, KAT, va);
      M.plokk(K, P, va, 4.3, -10.9, 11.4, -5.4, 3.4); LAAS_K.katus(P, 4.3, -10.9, 11.4, -5.4, 3.4, 5.6, KAT, va);
      // the square tower over the west end
      P.kast(va, -18.4, 6, -1.8, -12.6, 16, 3.8); P.kast(0xd8d0c0, -18.65, 16, -2.05, -12.35, 16.35, 4.05);
      for (const [x, z, a] of [[-18.4, 1, -H2], [-12.6, 1, H2], [-15.5, 3.8, 0], [-15.5, -1.8, PI]]) LAAS_K.kaar(P, 0x2c2620, x, 12.6, z, a, 1.3, 2.4, .06);
      P.toru(0x4a3c34, -15.5, 16.35, 1, 4.3, 1.4, 2.6, 4, PI / 4); P.toru(0x4a3c34, -15.5, 18.9, 1, 1.4, 0, 5.4, 8); M.rist(P, -15.5, 24.2, 1, 1.4);
      M.aknad(P, 0, 7.8, [7.5, 13], 1.8, 1.1, 2.9); M.aknad(P, 0, 7.6, [-12, -5, 0], 2, 1.1, 3); M.aknad(P, PI, -5.6, [-12, -4], 2.2, .9, 2.6); M.aknad(P, H2, 18.4, [-1.6, 4], 1.8, .8, 2.8);
      M.uks(P, -18.4, 1, -H2, 1.8, 3);
      P.nel(0xa89c88, [-24.5, .05, .1], [-18.4, .05, .1], [-18.4, .05, 1.9], [-24.5, .05, 1.9], [0, 1, 0]);
      M.ristid(K, [[-9, 12], [-4, 13, 1.2], [3, 11, .9], [12, 13], [-10, -10, 1.1]]); P.lopp();
      K.uks(-18.55, 1, -H2, { to: 'kirik', label: 'Astu kirikusse', w: 2 });
      // the oak grove
      let s = 3; const r = () => (s = s * 16807 % 2147483647) / 2147483647, tuvi = K.mat(0x5b4a38), leht = [0x55702e, 0x66802f, 0x4c6630].map(c => K.mat(c, { flatShading: true }));
      const maa = (x, z) => World.ground(...K.linna(x, z)) - World.ground(-36759.6, 90256.1);
      for (const [x, z, k = 1] of [[-27, -9, 1.2], [-25, 11], [-16, 19, 1.3], [-3, 22], [10, 20, 1.15], [24, 14], [29, 1, 1.25], [25, -12], [13, -20], [-2, -18, 1.3], [-16, -19], [-35, 7], [-33, -18], [19, 27], [-12, 30, 1.1]]) {
        const y = maa(x, z) - .2; K.mesh(new T.CylinderGeometry(.38 * k, .65 * k, 4.6 * k, 7), tuvi, x, y + 2.3 * k, z);
        for (let i = 0; i < 4; i++) K.mesh(new T.IcosahedronGeometry((i ? 2.1 : 3) * k * (.85 + r() * .3), 0), leht[(r() * 3) | 0], x + (i ? (r() - .5) * 5.4 * k : 0), y + (i ? 5.2 + r() * 2 : 6.8) * k, z + (i ? (r() - .5) * 5.4 * k : 0));
        K.ring(x, z, .6 * k, -3, y + 4);
      }
      const G = () => K.G, o = K.o;
      K.asi('pink', -22, 9, 2.2, { y: maa(-22, 9) }); K.iste(-22, 9, 2.2, { h: .45, y: maa(-22, 9) });
      K.tegu({ id: 'toru', x: -23.5, z: 12.5, y: maa(-23.5, 12.5), r: 1.8, label: 'Korja tõru', fn: () => { const g = G(), n = o.toru = (o.toru || 0) + 1; g.say(g.P, ['tõru. taskusse', 'teine tõru. rikas mees', 'sellest saab tamm. 300 aasta pärast', 'tasku on tõrusid täis'][Math.min(3, n - 1)], 2.4); if (n == 3) g.add(50, 'korjasid tammikus tõrusid'); } });
      K.inimene({ x: -23, z: -2.5, a: -2, nimi: 'kirikuvaht Peeter', pose: 'seisab', jutt: ['tammik on vanem kui su opel', 'need tammed on näinud kõike. vaikivad', 'uks on torni all', 'lehti riisun oktoobrist maini', 'istu pingile, puhka jalga'], look: { top: 0x4a4438, hair: 0xb8b0a0, age: 66 } });
    },
    sees: {
      kirik: { h: 10, valgus: { taevas: 0xfff6e4, maa: 0x8a7a66 }, tee(K) {
        const s = LAAS_M.saal(K, { L: 15, W: 5.4, h: 4.8, v: 2.4, vapid: true }), G = () => K.G;
        const opet = K.inimene({ x: 12.8, z: 2.2, y: .34, a: -H2 - .4, nimi: 'õpetaja Liisa', pose: 'seisab', jutt: ['maakirik. vaikne ja pikk', 'peaingel Miikael hoiab silma peal', 'müürid on 13. sajandist, pingid nooremad', 'su sõbrad küsisid, kus on puhvet'], look: { top: 0x121214, hair: 0x8a5a3a, age: 44, female: 1 } });
        s.tegu('vapp', 2.4, -4, 'Uuri vappe seinal', () => { const g = G(); g.say(g.P, K.pick(['kellegi vana suguvõsa', 'rist ja kilp. tõsine värk', 'meie vapil oleks õllekruus']), 2.6); if (!K.o.vapp) { K.o.vapp = 1; g.add(40, 'uurisid vappe'); } }, 1.6);
        s.tegu('onn', 10.4, 1.2, 'Küsi õnnistust', () => { G().say(opet, K.pick(['mine rahuga', 'hoia oma sõpru', 'sõida tasa, tammed ei hüppa eest ära']), 2.8); if (!K.o.onn) { K.o.onn = 1; G().add(60, 'said õnnistuse'); } }, 1.8);
      } }
    }, tapp: []
  });
}
