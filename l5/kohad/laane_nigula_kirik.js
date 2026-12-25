// Lääne-Nigula kirik by Taebla: a 13th century limewashed nave under a red roof and the square west tower of 1760 with its dark baroque cap and spire. Frame: +x east, +z south.
{
  const PI = Math.PI, H2 = PI / 2, KAT = 0x8a3c30, KATE = 0x34383c;
  const X = -54689, Z = 51920.2;
  const torn = (P, va, lahe) => {
    P.kast(va, -14, -.8, -3.8, -6.4, 23, 3.8);
    P.kast(0xd8d0c0, -14.3, 14, -4.1, -6.1, 14.35, 4.1); P.kast(0xd8d0c0, -14.3, 23, -4.1, -6.1, 23.4, 4.1);
    if (lahe) for (const [x, z, a] of [[-14, 0, -H2], [-6.4, 0, H2], [-10.2, 3.8, 0], [-10.2, -3.8, PI]]) { LAAS_K.kaar(P, 0x2c2620, x, 18, z, a, 1.6, 3.4, .08); LAAS_K.kaar(P, 0xf4f0e0, x, 15, z, a, 1.8, 1.8, .06, .9); LAAS_K.kaar(P, 0x2a2620, x, 15.25, z, a, .12, .9, .1, .06); }
    P.toru(KATE, -10.2, 23.4, 0, 5.6, 4, 2, 8, PI / 8); P.toru(KATE, -10.2, 25.4, 0, 4, 1.7, 2.6, 8, PI / 8); P.toru(va, -10.2, 28, 0, 1.7, 1.7, 3.4, 8, PI / 8); P.toru(KATE, -10.2, 31.4, 0, 2.3, 1.2, 1.2, 8, PI / 8); P.toru(KATE, -10.2, 32.6, 0, 1.2, 0, 14, 8, PI / 8); P.toru(0xc9a03a, -10.2, 46.4, 0, .3, .3, .5, 6);
  };
  Koht({
    id: 'laane_nigula_kirik', nimi: 'Lääne-Nigula kirik', x: X, z: Z, a: 0, r: 35, kaugus: 700, etak: [206204], takso: [-54721, 51960, 1.16],
    valis(K) {
      const P = LAAS_K.pliiats(K), M = LAAS_M, va = LAAS_K.kivi(K, true);
      torn(P, va, 1); M.rist(P, -10.2, 46.8, 0, 1.5); K.takista(-14, -2, -3.8, -6.4, 20, 3.8);
      M.plokk(K, P, va, -6.4, -6.8, 12, 7, 8); LAAS_K.katus(P, -6.4, -6.8, 12, 7, 8, 14.5, KAT, va);
      M.plokk(K, P, va, 12, -5.8, 21, 4.8, 6.5); LAAS_K.katus(P, 12, -5.8, 21, 4.8, 6.5, 11.5, KAT, va);
      // the low stair house west of the tower with the baroque portal
      M.plokk(K, P, va, -18, -3.3, -14, 3.8, 4.5); LAAS_K.katus(P, -18, -3.3, -14, 3.8, 4.5, 6.3, KAT, va);
      M.uks(P, -18, .25, -H2, 1.9, 3.1); for (const z of [-1.25, 1.75]) P.kast(0xd8d0c0, -18.14, 0, z - .18, -18, 3.6, z + .18); P.kast(0xd8d0c0, -18.2, 3.6, -1.6, -18, 3.9, 2.1); P.kolm(0xd8d0c0, [-18.1, 3.9, -1.2], [-18.1, 3.9, 1.7], [-18.1, 4.8, .25], [-1, 0, 0]);
      M.aknad(P, 0, 7, [-3, 2.8, 8.6], 2.4, 1.3, 3.9); M.aknad(P, PI, -6.8, [-3, 2.8, 8.6], 2.4, 1.3, 3.9); M.aknad(P, 0, 4.8, [16.5], 2.1, 1.1, 3.2); M.aknad(P, PI, -5.8, [16.5], 2.1, 1.1, 3.2); M.aknad(P, H2, 21, [-.5], 2.1, 1.3, 3.4);
      M.rist(P, 20.8, 11.3, -.5, 1);
      M.ristid(K, [[-22, 9], [-14, 12, 1.2], [0, 13, .9], [15, 11], [26, 4, 1.2], [8, -13], [-20, -10, .8]]);
      P.lopp();
      K.uks(-18.15, .25, -H2, { to: 'kirik', label: 'Astu kirikusse', w: 2 });
      K.inimene({ x: -21, z: 4.5, a: -1.9, nimi: 'kirikuvaht Ants', pose: 'seisab', jutt: ['pühakoda juba 13. sajandist', 'torn tuli juurde 1760', 'Taeblast on siia kiviga visata. ära viska', 'uks on torni all, lääne pool'], look: { top: 0x2f3a58, hair: 0xb0b0b0, glasses: 1, age: 66 } });
    },
    kauge(K) { World.ground(X, Z); const P = LAAS_K.pliiats(K), va = 0xe8e4da; torn(P, va, 0); P.kast(va, -6.4, 0, -6.8, 12, 8, 7); LAAS_K.katus(P, -6.4, -6.8, 12, 7, 8, 14.5, KAT, va); P.lopp(); },
    sees: {
      kirik: { h: 11, valgus: { taevas: 0xfff6e4, maa: 0x8a7a66 }, tee(K) {
        const s = LAAS_M.saal(K, { L: 13, W: 6, h: 6.4, v: 2.6, lagi: 0xc8b890 }), G = () => K.G;
        const org = K.inimene({ x: -9.6, z: -3.6, a: H2 - .5, nimi: 'organist Liis', pose: 'seisab', jutt: ['orel on rõdul, mina alati mitte', 'vana maja, soojaks ei lähe', 'kantsel on põhja pool, sealt kuuleb hästi', 'ümise kaasa, keegi ei pane pahaks'], look: { top: 0x5a3a3a, hair: 0x6a4a2a, age: 41, female: 1 } });
        s.tegu('orel', -9, 0, 'Palu orelilugu', () => { const g = G(), n = K.o.orel = (K.o.orel || 0) + 1; g.say(org, n > 1 ? 'veel üks, siis lähen koju' : 'olgu, üks lühike', 2.4); for (let i = 0; i < 3; i++) g.hiljem(1 + i * 1.5, () => s.heli('orel')); g.hiljem(5.6, () => g.say(g.P, 'käed läksid kananahale', 2.4)); if (n == 1) g.add(60, 'kuulasid orelit'); }, 1.6);
        s.tegu('onn', 9.6, 0, 'Seisa altari ees', () => { const g = G(); g.say(g.P, K.pick(['palun, et me kõik koju jõuaks', 'aitäh, et opel veel sõidab', 'olen natuke parem inimene v']), 2.8); if (!K.o.onn) { K.o.onn = 1; g.add(50, 'mõtlesid vaikselt järele'); } }, 1.6);
      } }
    }, tapp: []
  });
}
