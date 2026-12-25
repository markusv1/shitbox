// Tori kirik, Eesti sõjameeste mälestuskirik Pärnu jõe ääres: valge ristikujuline kirik, kõrge torn, püha Jüri kuju. Vaikne koht, nalja ei tehta. Frame: +x altari poole, +z lõuna.
{
  const PI = Math.PI, H2 = PI / 2, KAT = 0x8a3a2e, LIIST = 0xd8d0c0, PR = 0x3c4238;
  const tipp = P => { P.kast(LIIST, -20.65, 19, -3.85, -13.75, 19.35, 3.05); P.toru(KAT, -17.2, 19.35, -.4, 4.8, 0, 10.5, 8, PI / 8); P.toru(0xc9a03a, -17.2, 29.6, -.4, .25, .25, .4, 6); LAAS_M.rist(P, -17.2, 29.9, -.4, 1.5); };
  Koht({
    id: 'tori_kirik', nimi: 'Tori mälestuskirik', x: 5495, z: 105194, a: .555, r: 40, kaugus: 600, etak: [106677], takso: [5468, 105222, -2.57],
    valis(K) {
      const P = LAAS_K.pliiats(K), M = LAAS_M, va = LAAS_K.kivi(K, true);
      M.plokk(K, P, va, -14, -7, 5.3, 6.2, 9); LAAS_K.katus(P, -14, -7, 5.3, 6.2, 9, 15, KAT, va);
      M.plokk(K, P, va, 5.3, -13.5, 18.4, 12.2, 9); LAAS_K.katus(P, 5.3, -13.5, 18.4, 12.2, 9, 15, KAT, va);
      M.plokk(K, P, va, 18.4, -6.8, 24.4, 4.4, 7); LAAS_K.katus(P, 18.4, -6.8, 24.4, 4.4, 7, 11.5, KAT, va);
      M.plokk(K, P, va, -20.4, -3.6, -14, 2.8, 19); tipp(P);
      for (const [x, z, a] of [[-20.4, -.4, -H2], [-14, -.4, H2], [-17.2, 2.8, 0], [-17.2, -3.6, PI]]) LAAS_K.kaar(P, 0x2c2620, x, 15, z, a, 1.4, 2.8, .06);
      M.uks(P, -20.4, -.4, -H2, 1.9, 3.3); M.uks(P, 12, 12.2, 0, 1.5, 2.8);
      M.aknad(P, 0, 6.2, [-10.5, -5.5, -.5], 2, 1.3, 4.6); M.aknad(P, PI, -7, [-10.5, -5.5, -.5], 2, 1.3, 4.6); M.aknad(P, 0, 12.2, [8, 16], 2, 1.3, 4.6); M.aknad(P, PI, -13.5, [8.5, 12, 15.5], 2, 1.3, 4.6); M.aknad(P, H2, 24.4, [-3.8, 1.4], 2, 1, 3.6); M.aknad(P, 0, 2.8, [-17.2], 6, .9, 2.4);
      // the memorial plaques on the south wall and Saint George with the dragon
      for (const x of [-8, -3]) { P.kast(0x4a4c50, x - .7, .7, 6.2, x + .7, 1.7, 6.28); for (let i = 0; i < 5; i++) P.kast(0xb8a060, x - .55, .82 + i * .17, 6.28, x + .55, .86 + i * .17, 6.3); }
      const X = -5, Z = 15; P.kast(0x8a867c, X - 1.3, -.8, Z - .8, X + 1.3, 1, Z + .8); K.takista(X - 1.4, -2, Z - .9, X + 1.4, 3.5, Z + .9);
      P.kast(PR, X - .9, 1, Z - .3, X + .5, 1.4, Z + .3); P.toru(PR, X + .7, 1, Z, .28, .12, .8, 6); for (let i = 0; i < 4; i++) P.toru(PR, X - .9 - i * .14, 1.05 + Math.sin(i) * .1, Z + .15, .14 - i * .02, .1 - i * .02, .25, 5);
      P.toru(PR, X - .15, 1.4, Z, .28, .2, 1.1, 6); P.toru(PR, X - .15, 2.5, Z, .18, .14, .32, 6); P.kast(PR, X - .1, 1.2, Z - .05, X + .9, 1.3, Z + .05); P.kast(PR, X + .28, 1.1, Z - .04, X + .36, 3.2, Z + .04); P.toru(PR, X + .32, 3.2, Z, .08, 0, .3, 5);
      for (const [x, z] of [[-6, 9.5], [1, 9.5]]) { P.kast(0x6a5a40, x - .9, .4, z - .2, x + .9, .5, z + .2); for (const s of [-.75, .75]) P.kast(0x4a4a44, x + s - .06, -.4, z - .15, x + s + .06, .4, z + .15); K.takista(x - .9, -1, z - .2, x + .9, .48, z + .2); }
      P.lopp();
      K.uks(-20.55, -.4, -H2, { to: 'kirik', label: 'Astu kirikusse', w: 2.2 });
      const G = () => K.G, mees = K.inimene({ x: -22.5, z: 3, a: -H2 - .3, nimi: 'kirikuhoidja Uno', pose: 'seisab', jutt: ['see on sõjameeste mälestuskirik', 'põles 1944, taastati pärast', 'siin mäletatakse kõiki', 'astu sisse, vaikselt'], look: { top: 0x26282c, hair: 0xc8c8c8, age: 69 } });
      K.tegu({ id: 'kuju', x: -5, z: 17, r: 1.8, label: 'Vaata püha Jüri kuju', fn: () => G().say(G().P, 'püha Jüri ja lohe', 2.4) });
      K.tegu({ id: 'tahvlid', x: -5.5, z: 7.6, r: 2.2, label: 'Loe mälestustahvleid', fn: () => G().say(G().P, 'palju nimesid', 2.4) });
    },
    kauge(K) { const P = LAAS_K.pliiats(K); P.kast(0xe9e5da, -14, -1, -7, 24, 9, 6.2); LAAS_K.katus(P, -14, -7, 24, 6.2, 9, 15, KAT, 0xe9e5da); P.kast(0xe9e5da, -20.4, -1, -3.6, -14, 19, 2.8); P.toru(KAT, -17.2, 19, -.4, 4.8, 0, 10.5, 8, PI / 8); P.lopp(); },
    sees: {
      kirik: { h: 11, valgus: { taevas: 0xfff6e4, maa: 0x8a7a66 }, tee(K) {
        // the hall of the kit without its cheerful candle and coin lines
        const tegu = K.tegu; K.tegu = d => d.id == 'kuunal' || d.id == 'korjandus' ? null : tegu(d);
        const s = LAAS_M.saal(K, { L: 15, W: 6.6, h: 7, v: 2.4, lagi: 0xb8a888 }); K.tegu = tegu;
        const G = () => K.G, P = LAAS_K.pliiats(K), sx = -13.1, sz = 5.8;
        for (const z of [-6.55, 6.55]) for (const x of [-6, -2, 6]) { P.kast(0x4a4c50, x - .8, 1, z - .03, x + .8, 2, z + .03); for (let i = 0; i < 5; i++) P.kast(0xb8a060, x - .6, 1.14 + i * .16, z - (z > 0 ? .05 : -.03), x + .6, 1.17 + i * .16, z + (z > 0 ? -.03 : .05)); }
        P.lopp();
        const leek = new THREE.Mesh(new THREE.ConeGeometry(.045, .15, 5), new THREE.MeshBasicMaterial({ color: 0xffd060 })); leek.position.set(sx - .4, 1.3, sz); leek.visible = !!K.o.kuunal; K.g.add(leek); K.lahti(leek);
        const opet = K.inimene({ x: 12.4, z: 2.6, y: .34, a: -H2 - .4, nimi: 'õpetaja Rein', pose: 'seisab', jutt: ['siin palvetatakse kõigi langenute eest', 'istu, kui tahad vaikust', 'seintel on mälestustahvlid', 'kirik ehitati varemetest üles'], look: { top: 0x121214, hair: 0x9a9288, age: 60 } });
        s.tegu('kyynal', sx, sz - 1, 'Süüta mälestusküünal', () => { const g = G(); leek.visible = true; s.heli('sammud'); g.say(g.P, 'neile, kes koju ei jõudnud', 2.6); if (!K.o.kuunal) { K.o.kuunal = 1; g.add(50, 'süütasid mälestusküünla'); } });
        s.tegu('seina', -2, -5.2, 'Vaata tahvleid', () => G().say(G().P, 'vaikne hetk', 2.4), 1.8);
      } }
    }, tapp: []
  });
}
