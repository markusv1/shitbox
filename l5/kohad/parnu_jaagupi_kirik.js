// Pärnu-Jaagupi kirik: valge ühelööviline maakirik punase katusega, neljakandiline torn läänes. Frame: +x itta, +z lõunasse.
{
  const PI = Math.PI, H2 = PI / 2, KAT = 0x8e3f30, LIIST = 0xd8d0c0;
  const kere = (K, P, va) => {
    const M = LAAS_M;
    M.plokk(K, P, va, -11.5, -6.7, 17.7, 9.2, 8); LAAS_K.katus(P, -11.5, -6.7, 17.7, 9.2, 8, 14.5, KAT, va);
    M.plokk(K, P, va, 6, -11, 17.7, -6.7, 4.6); LAAS_K.katus(P, 6, -11, 17.7, -6.7, 4.6, 7, KAT, va);
    M.plokk(K, P, va, -19, -2.8, -11, 5.2, 19);
  };
  const tipp = P => { P.kast(LIIST, -19.25, 19, -3.05, -10.75, 19.35, 5.45); P.toru(KAT, -15, 19.35, 1.2, 5.9, 0, 9, 4, PI / 4); P.toru(0xc9a03a, -15, 28.2, 1.2, .25, .25, .4, 6); LAAS_M.rist(P, -15, 28.4, 1.2, 1.6); };
  Koht({
    id: 'parnu_jaagupi_kirik', nimi: 'Pärnu-Jaagupi kirik', x: -12636, z: 91070.5, a: .128, r: 40, kaugus: 600, etak: [97262], takso: [-12672, 91046, 2.28],
    valis(K) {
      const P = LAAS_K.pliiats(K), M = LAAS_M, va = LAAS_K.kivi(K, true); kere(K, P, va); tipp(P);
      for (const [x, z, a] of [[-19, 1.2, -H2], [-11, 1.2, H2], [-15, 5.2, 0], [-15, -2.8, PI]]) { LAAS_K.kaar(P, 0x2c2620, x, 14.8, z, a, 1.6, 2.6, .06); P.toru(0xd8d0c0, x, 12.6, z, .01, .01, .01, 4); }
      M.uks(P, -19, 1.2, -H2, 1.9, 3.2); M.uks(P, 14.6, -11, PI, 1.4, 2.5);
      M.aknad(P, 0, 9.2, [-7, -1, 5, 11, 15.5], 2.2, 1.4, 4.2); M.aknad(P, PI, -6.7, [-7, -1, 3.5], 2.2, 1.4, 4.2); M.aknad(P, H2, 17.7, [-1.5, 4], 2.4, 1.2, 4); M.aknad(P, 0, 5.2, [-15], 5.5, .8, 2.2);
      for (const x of [-10.5, -4, 2, 8, 17]) P.kast(va, x - .4, -.8, 9.2, x + .4, 5.6, 9.9);
      for (const x of [-10.5, -4, 2]) P.kast(va, x - .4, -.8, -7.4, x + .4, 5.6, -6.7);
      M.ristid(K, [[22, -4], [23, 6, 1.2], [-7, 15], [6, 16, .8]]); P.lopp();
      K.uks(-19.15, 1.2, -H2, { to: 'kirik', label: 'Astu kirikusse', w: 2.2 });
      K.inimene({ x: -22, z: 4.5, a: -H2 - .3, nimi: 'kellamees Arvo', pose: 'seisab', jutt: ['neljakandiline torn, kindel värk', 'noorim gooti kirik Eestis, öeldakse', 'maantee peal näed torni ammu enne alevit', 'uks on torni all', 'kingad pühi ära'], look: { top: 0x3a3a44, hair: 0xb8b8b8, age: 66 } });
    },
    kauge(K) { const P = LAAS_K.pliiats(K); P.kast(0xe4e0d4, -11.5, -1, -6.7, 17.7, 8, 9.2); LAAS_K.katus(P, -11.5, -6.7, 17.7, 9.2, 8, 14.5, KAT, 0xe4e0d4); P.kast(0xe4e0d4, -19, -1, -2.8, -11, 19, 5.2); P.toru(KAT, -15, 19, 1.2, 5.9, 0, 9, 4, PI / 4); P.lopp(); },
    sees: {
      kirik: { h: 10, valgus: { taevas: 0xfff6e4, maa: 0x8a7a66 }, tee(K) {
        const s = LAAS_M.saal(K, { L: 14, W: 6.8, h: 6, v: 2.6 }), G = () => K.G, P = LAAS_K.pliiats(K);
        P.kast(0x6a4a2a, -14, 3.5, -2.6, -13.2, 3.75, 2.6); for (let i = 0; i < 11; i++) P.toru(0xb8bcc4, -13.75, 3.75, -1.75 + i * .35, .09, .09, 2.3 - Math.abs(i - 5) * .22, 6); P.kast(0x6a4a2a, -13.95, 6.1, -2.1, -13.6, 6.3, 2.1); P.lopp();
        const opet = K.inimene({ x: 11.6, z: 2.6, y: .34, a: -H2 - .4, nimi: 'õpetaja Toomas', pose: 'seisab', jutt: ['kantslil on neli evangelisti, puust', 'altarimaali maalis kuulus kunstnik', 'orel on Riiast, aastast 1895', 'istu natuke, maantee ootab', 'su sõbrad olid vaiksed. imestan'], look: { top: 0x121214, hair: 0x6a5a4a, age: 52 } });
        s.tegu('orel', -11.8, 0, 'Mängi orelit', () => { const g = G(); s.heli('orel'); g.say(g.P, 'PÕÕÕM', 2); g.hiljem(2.2, () => g.say(opet, 'see oli üks noot. ilus noot', 2.6)); if (!K.o.orel) { K.o.orel = 1; g.add(80, 'vajutasid kirikuorelit'); } }, 1.6);
        s.tegu('maal', 9.4, -1.8, 'Uuri altarimaali', () => { const g = G(); g.say(g.P, K.pick(['Kristus ristil. tõsine pilt', 'raam on uhkem kui minu korter', 'keegi on kaua vaeva näinud']), 2.6); if (!K.o.maal) { K.o.maal = 1; g.add(40, 'vaatasid altarimaali'); } }, 1.8);
      } }
    }, tapp: []
  });
}
