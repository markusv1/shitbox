// Vändra Martini kirik (1787, torn 1841): lihtne hele alevikirik, suured kaaraknad, torn läänes, väike käärkamber idas. Frame: +x itta, +z lõunasse.
{
  const PI = Math.PI, H2 = PI / 2, KAT = 0x6a3a30, KOLL = 0xd6b56a, LIIST = 0xece6d6;
  const tipp = P => { P.kast(LIIST, -14.85, 15, -2.75, -8.35, 15.3, 3.75); P.toru(KAT, -11.6, 15.3, .5, 4.55, 3, 1.2, 4, PI / 4); P.toru(LIIST, -11.6, 16.5, .5, 2, 2, 2.4, 8, PI / 8); P.toru(KAT, -11.6, 18.9, .5, 2.4, 0, 5.5, 8, PI / 8); LAAS_M.rist(P, -11.6, 24.2, .5, 1.5); };
  Koht({
    id: 'vandra_kirik', nimi: 'Vändra kirik', x: 18443, z: 86366, a: .48, r: 40, kaugus: 600, etak: [449339], takso: [18428, 86358, -.95],
    valis(K) {
      const P = LAAS_K.pliiats(K), M = LAAS_M, va = LAAS_K.kivi(K, true);
      M.plokk(K, P, va, -9, -6.8, 11.2, 7.8, 7.2); LAAS_K.katus(P, -9, -6.8, 11.2, 7.8, 7.2, 12.4, KAT, va);
      M.plokk(K, P, va, 11.2, -4.6, 18.3, 4.8, 4.4); LAAS_K.katus(P, 11.2, -4.6, 18.3, 4.8, 4.4, 7.2, KAT, va);
      M.plokk(K, P, va, -14.6, -2.5, -8.6, 3.5, 15); tipp(P);
      for (const [z, s] of [[-6.84, -1], [7.84, 1]]) P.kast(KOLL, -9, 6.7, Math.min(z, z + s * .12), 11.2, 7.1, Math.max(z, z + s * .12));
      for (const [x, z, a] of [[-14.6, .5, -H2], [-8.6, .5, H2], [-11.6, 3.5, 0], [-11.6, -2.5, PI]]) LAAS_K.kaar(P, 0x2c2620, x, 11.6, z, a, 1.3, 2.4, .06, .65);
      for (const [a, z] of [[0, 7.8], [PI, -6.8]]) for (const x of [-5.5, -.8, 3.9, 8.6]) { LAAS_K.kaar(P, KOLL, x, 1.3, z, a, 2.1, 4.9, .03, 1); LAAS_K.kaar(P, 0x34465a, x, 1.5, z, a, 1.6, 4.5, .06, .8); P.kast(LIIST, x - .04, 1.5, z + (a ? -.1 : .02), x + .04, 5.9, z + (a ? -.02 : .1)); for (const y of [2.6, 3.7]) P.kast(LIIST, x - .8, y, z + (a ? -.1 : .02), x + .8, y + .07, z + (a ? -.02 : .1)); }
      M.uks(P, -14.6, .5, -H2, 1.8, 3); M.uks(P, 18.3, .2, H2, 1.3, 2.4); M.aknad(P, 0, 3.5, [-11.6], 5, .9, 2.2);
      M.ristid(K, [[22, -5], [23, 5, 1.2], [-4, 13, .9]]); P.lopp();
      K.uks(-14.75, .5, -H2, { to: 'kirik', label: 'Astu kirikusse', w: 2.1 });
      K.inimene({ x: -16.5, z: 4, a: -H2 - .3, nimi: 'kirikuvanem Helju', pose: 'seisab', jutt: ['1787 ehitatud, torn tuli hiljem', 'lihtne kirik, lihtsad inimesed', 'karu on alevis, mitte siin', 'uks on torni all', 'müts maha, kui sisse lähed'], look: { top: 0x4a4a5a, skirt: 1, hair: 0xd8d8d8, age: 72, female: 1 } });
    },
    kauge(K) { const P = LAAS_K.pliiats(K); P.kast(0xe9e5da, -9, -1, -6.8, 11.2, 7.2, 7.8); LAAS_K.katus(P, -9, -6.8, 11.2, 7.8, 7.2, 12.4, KAT, 0xe9e5da); P.kast(0xe9e5da, -14.6, -1, -2.5, -8.6, 15, 3.5); P.toru(KAT, -11.6, 15, .5, 4.3, 0, 9, 4, PI / 4); P.lopp(); },
    sees: {
      kirik: { h: 10, valgus: { taevas: 0xfff6e4, maa: 0x8a7a66 }, tee(K) {
        const s = LAAS_M.saal(K, { L: 13, W: 6.6, h: 5.8, v: 2.2, lagi: 0x9a7a52 }), G = () => K.G, P = LAAS_K.pliiats(K);
        P.kast(0xece6d6, -13, 3.4, -3, -12.1, 3.65, 3); P.kast(0xece6d6, -12.2, 3.65, -3, -12.1, 4.4, 3); for (let i = 0; i < 9; i++) P.toru(0xb8bcc4, -12.7, 3.65, -1.4 + i * .35, .09, .09, 2.2 - Math.abs(i - 4) * .25, 6); P.lopp();
        const opet = K.inimene({ x: 10.6, z: -2.6, y: .34, a: -H2 + .4, nimi: 'õpetaja Kadri', pose: 'seisab', jutt: ['Martini kirik. mardipäeval on rahvast', 'vaikne koht, ka alevi kohta', 'pingid on kõvad, mõte ärgas', 'su sõbrad küsisid, kas siin karu käib', 'ei käi'], look: { top: 0x121214, hair: 0x6a3a1a, age: 41, female: 1 } });
        s.tegu('kell', -11.4, -3, 'Kuula torni kella', () => { const g = G(); for (let i = 0; i < 3; i++) g.hiljem(i * 1.1, () => s.heli('kell')); g.say(g.P, 'BIMM... BAMM', 2.4); if (!K.o.kell) { K.o.kell = 1; g.add(70, 'kuulasid Vändra kirikukella'); } });
        s.tegu('onn', 9.4, 0, 'Küsi õnnistust', () => { const g = G(); g.say(opet, K.pick(['mine rahuga, sõida tasa', 'hoia oma sõpru', 'olgu pea homme selge']), 2.8); if (!K.o.onn) { K.o.onn = 1; g.add(60, 'said Vändrast õnnistuse'); } }, 1.6);
      } }
    }, tapp: []
  });
}
