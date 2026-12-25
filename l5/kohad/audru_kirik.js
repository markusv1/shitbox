// Audru Püha Risti kirik (1680): a plastered baroque country church, the tall slim red brick tower with its spire, golden orb and cross. Frame: +x east along the nave, +z south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, KAT = 0x8a3a2c, KU = 0xd8ae3c;
  Koht({
    id: 'audru_kirik', nimi: 'Audru kirik', x: -21279.8, z: 113223.4, a: .189, r: 45, kaugus: 700, etak: [423339], takso: [-21309, 113269, 1.63],
    valis(K) {
      const P = LAAS_K.pliiats(K), M = LAAS_M, va = LAAS_K.kivi(K, true);
      let s = 9; const r = () => (s = s * 16807 % 2147483647) / 2147483647, tel = K.tex(256, 256, g => { g.fillStyle = '#c9a896'; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 32; j++) for (let i = -1; i < 9; i++) { const q = r() * 30 - 15; g.fillStyle = `rgb(${162 + q | 0},${70 + q * .6 | 0},${52 + q * .4 | 0})`; g.fillRect(i * 32 + (j % 2) * 16 + 1, j * 8 + 1, 30, 6.4); } });
      tel.map.wrapS = tel.map.wrapT = T.RepeatWrapping;
      M.plokk(K, P, va, -15, -7.5, 7.5, 7.5, 7); LAAS_K.katus(P, -15, -7.5, 7.5, 7.5, 7, 13.6, KAT, va);
      M.plokk(K, P, va, 7.5, -6, 17, 5.4, 6.4); LAAS_K.katus(P, 7.5, -6, 17, 5.4, 6.4, 11.4, KAT, va);
      M.plokk(K, P, va, 7.5, -10.7, 14, -6, 3.6); LAAS_K.katus(P, 7.5, -10.7, 14, -6, 3.6, 5.6, KAT, va);
      // the red tower in front of the west gable
      M.plokk(K, P, tel, -20, -3, -15, 3, 19); for (const y of [7, 13.5, 19]) P.kast(0xe8e2d4, -20.25, y, -3.25, -14.75, y + .35, 3.25);
      for (const [x, z, a] of [[-20, 0, -H2], [-15, 0, H2], [-17.5, 3, 0], [-17.5, -3, PI]]) { LAAS_K.kaar(P, 0x2c2620, x, 15, z, a, 1.3, 2.8, .07); LAAS_K.kaar(P, 0x2c2620, x, 9.4, z, a, .8, 1.8, .07); }
      P.toru(0x9a3428, -17.5, 19.35, 0, 3.9, 2, 2.4, 4, PI / 4); P.toru(0x9a3428, -17.5, 21.75, 0, 1.9, 0, 14, 8);
      P.toru(KU, -17.5, 35.4, 0, .15, .55, .45, 8); P.toru(KU, -17.5, 35.85, 0, .55, .08, .45, 8); M.rist(P, -17.5, 36.2, 0, 1.9, KU);
      M.aknad(P, 0, 7.5, [-11, -5, 1], 2, 1.4, 3.6); M.aknad(P, PI, -7.5, [-11, -5, 1], 2, 1.4, 3.6); M.aknad(P, 0, 5.4, [12], 2, 1.2, 3); M.aknad(P, H2, 17, [-2.5, 2], 2, 1, 3.2);
      M.uks(P, -20, 0, -H2, 1.8, 3.2);
      P.nel(0xa89c88, [-27, .05, -1], [-20, .05, -1], [-20, .05, 1], [-27, .05, 1], [0, 1, 0]);
      M.ristid(K, [[-10, 13], [-2, 14, 1.2], [6, 12.5, .9], [-6, -13], [3, -14, 1.1], [22, -2]]); P.lopp();
      K.uks(-20.15, 0, -H2, { to: 'kirik', label: 'Astu kirikusse', w: 2 });
      const G = () => K.G, o = K.o;
      K.tegu({ id: 'muna', x: -24, z: 4, r: 2.2, label: 'Vaata torni tippu', fn: () => { const g = G(); g.say(g.P, K.pick(['uus muna säravkollane', 'rist sai uue kuue', 'kael jäi kangeks', 'sinna küll ei roni']), 2.6); if (!o.muna) { o.muna = 1; g.add(40, 'vaatasid kuldmuna'); } } });
      K.inimene({ x: -23, z: -4, a: -1.9, nimi: 'kirikuvaht Mati', pose: 'seisab', jutt: ['1680. vanem kui enamik maakirikuid', 'torn on peenike ja uhke', 'muna pandi äsja tagasi', 'uks on torni all, astu sisse'], look: { top: 0x3a4438, hair: 0x9a948a, age: 61 } });
    },
    kauge(K) { const P = LAAS_K.pliiats(K); World.ground(-21279.8, 113223.4); P.kast(0xe4e0d4, -15, 0, -7.5, 17, 7, 7.5); LAAS_K.katus(P, -15, -7.5, 17, 7.5, 7, 13, KAT); P.kast(0xa24634, -20, 0, -3, -15, 19, 3); P.toru(0x9a3428, -17.5, 19, 0, 2.6, 0, 16.5, 8); P.toru(KU, -17.5, 35.4, 0, .5, .1, .9, 6); P.lopp(); },
    sees: {
      kirik: { h: 10, valgus: { taevas: 0xfff6e4, maa: 0x8a7a66 }, tee(K) {
        const s = LAAS_M.saal(K, { L: 13.5, W: 6.4, h: 5.4, v: 2.8, lagi: 0xb8a684 }), G = () => K.G;
        const opet = K.inimene({ x: 11.3, z: 2.8, y: .34, a: -H2 - .4, nimi: 'õpetaja Toomas', pose: 'seisab', jutt: ['altaripilt kingiti 1872', 'võlv kannab hästi häält', 'orel on seal taga üleval', 'pingid on 19. sajandist, ära kraabi'], look: { top: 0x121214, hair: 0x6a5a48, age: 49 } });
        s.tegu('pilt', 9.6, -1.4, 'Vaata altaripilti', () => { G().say(opet, K.pick(['Kristus ristil. Biermanni maal', 'proua kinkis kirikule', 'vaata rahulikult, kiiret pole']), 2.8); if (!K.o.pilt) { K.o.pilt = 1; G().add(40, 'vaatasid altaripilti'); } }, 1.8);
        s.tegu('laul', -6, 0, 'Laula kaasa', () => { const g = G(); g.fx('choir'); g.say(g.P, 'LAA LAA LAAAA', 2.2); g.hiljem(2.2, () => g.say(opet, K.pick(['valesti, aga südamest', 'võlv andis andeks', 'jätka kodus']), 2.4)); }, 1.6);
      } }
    }, tapp: []
  });
}
