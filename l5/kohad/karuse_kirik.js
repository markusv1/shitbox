// Karuse Margareeta kirik: an old bare stone church with strong buttresses and the west tower of 1859; inside lies a letter nobody has claimed. Frame: +x east along the nave, +z south.
{
  const PI = Math.PI, H2 = PI / 2, KAT = 0x4a4c50;
  Koht({
    id: 'karuse_kirik', nimi: 'Karuse kirik', x: -59978, z: 88309, a: .02, r: 40, kaugus: 600, etak: [140887], takso: [-60017, 88315, .2],
    valis(K) {
      const P = LAAS_K.pliiats(K), M = LAAS_M, kv = LAAS_K.kivi(K, false), maa = (x, z) => World.ground(...K.linna(x, z)) - K.g.position.y;
      // the yard is not level: a plinth under the walls, everything else follows the ground
      for (const [x0, z0, x1, z1] of [[-16, -6, 5, 5.6], [5, -5.8, 15, 4.8]]) P.kast(0x8a857a, x0, -2.2, z0, x1, -.8, z1);
      M.plokk(K, P, kv, -16, -6, 5, 5.6, 7.4); LAAS_K.katus(P, -16, -6, 5, 5.6, 7.4, 13.4, KAT, kv);
      M.plokk(K, P, kv, 5, -5.8, 15, 4.8, 6.6); LAAS_K.katus(P, 5, -5.8, 15, 4.8, 6.6, 12, KAT, kv);
      // the tower on the west gable
      P.kast(kv, -16.4, 7, -3, -11.4, 16.5, 2.6); P.kast(0xd8d0c0, -16.65, 16.5, -3.25, -11.15, 16.85, 2.85);
      for (const [x, z, a] of [[-16.4, -.2, -H2], [-11.4, -.2, H2], [-13.9, 2.6, 0], [-13.9, -3, PI]]) LAAS_K.kaar(P, 0x2c2620, x, 13.4, z, a, 1.1, 2.3, .06);
      P.toru(0x3a3c40, -13.9, 16.85, -.2, 3.8, 0, 10, 4, PI / 4); M.rist(P, -13.9, 26.6, -.2, 1.5);
      // buttresses
      for (const x of [-12, -4, 4, 14]) for (const [z, d] of [[-6, -1], [x > 5 ? 4.8 : 5.6, 1]]) M.plokk(K, P, kv, x - .55, Math.min(z, z + d * 1.1), x + .55, Math.max(z, z + d * 1.1), 4.6), P.kast(0x8a857a, x - .55, -2.2, Math.min(z, z + d * 1.1), x + .55, -.8, Math.max(z, z + d * 1.1));
      M.aknad(P, 0, 5.6, [-8, 0], 2.2, 1.2, 3.4); M.aknad(P, 0, 4.8, [10], 2.2, 1, 3); M.aknad(P, PI, -6, [-8, 0], 2.4, .9, 3); M.aknad(P, H2, 15, [-1.6, .6], 2.2, .8, 3.4);
      const uy = maa(-16.5, -.2); for (const [c, w, h, d, y] of [[0xcfc8b6, 2.6, 3.7, .03, -.1], [0x3c2a1c, 2, 3.2, .06, 0], [0x7a5432, 1.7, 3, .09, 0]]) LAAS_K.kaar(P, c, -16, uy + y, -.2, -H2, w, h, d);
      for (let x = -23; x < -16; x++) P.nel(0xa89c88, [x, maa(x, -.2) + .05, -1.1], [x + 1, maa(x + 1, -.2) + .05, -1.1], [x + 1, maa(x + 1, -.2) + .05, .7], [x, maa(x, -.2) + .05, .7], [0, 1, 0]);
      // the fieldstone wall of the churchyard, open towards the road
      for (const [z, x0, x1] of [[-14, -20, 22], [14, -20, 22]]) for (let x = x0; x < x1; x += 1.5) { const y = maa(x + .7, z); P.kast(x % 3 ? 0x8a857a : 0x9c968a, x, y - .6, z - .35, x + 1.4, y + .75 + (x % 2 ? .15 : 0), z + .35); K.takista(x, y - 2, z - .35, x + 1.5, y + .9, z + .35); }
      for (const [x, z, s = 1] of [[-9, -10], [-2, 10.5, 1.3], [8, -10.5], [11, 10], [20, 2], [19, -6, .9]]) K.asi('laas_kivirist', x, z, 0, { y: maa(x, z) - .15, w: .25 * s, d: .85 * s }); P.lopp();
      K.uks(-16.15, -.2, -H2, { to: 'kirik', label: 'Astu kirikusse', w: 2.2 });
      K.inimene({ x: -20, z: 3.5, y: maa(-20, 3.5), a: -2.2, nimi: 'kirikuvaht Juhan', pose: 'seisab', jutt: ['paksud müürid. ehitati kindluseks', 'torn tuli alles 1859', 'sees on üks kiri. keegi pole järele tulnud', 'räägi vaikselt, siin puhatakse'], look: { top: 0x3a3f48, hair: 0xc0c0c0, age: 72 } });
    },
    sees: {
      kirik: { h: 10, valgus: { taevas: 0xf4f0e4, maa: 0x7a7066 }, tee(K) {
        const s = LAAS_M.saal(K, { L: 13.5, W: 5, h: 5.4, v: 2.6, lagi: 0x6a5038 }), G = () => K.G, o = K.o;
        const koster = K.inimene({ x: -8.4, z: -3.6, a: .5, nimi: 'köster Anna', pose: 'seisab', jutt: ['kiri leiti pingi vahelt', 'aadressi pole, nime pole', 'loe, äkki tunned käekirja', 'hoiame alles. kunagi tuleb omanik'], look: { top: 0x3a2a3a, hair: 0xd0d0d0, glasses: 1, age: 63, female: 1 } });
        // the letter on its small table by the door
        const x = -10, z = -3; K.box(x - .45, .72, z - .35, x + .45, .8, z + .35, K.mat(0x5a3e28)); K.box(x - .07, 0, z - .07, x + .07, .72, z + .07, K.mat(0x3c2a1c), false); K.box(x - .22, .8, z - .15, x + .22, .815, z + .15, K.mat(0xf1e8cc), false); K.box(x - .04, .815, z - .04, x + .04, .83, z + .04, K.mat(0x9a2a24), false);
        const READ = ['«armas leidja!»', '«läksin sõpradega linna üheks õhtuks»', '«see oli kolm nädalat tagasi»', '«ütle emale, et müts on mul peas»', '«raha sai otsa Virtsus. tuju mitte»', 'allkiri on õllega laiali läinud'];
        s.tegu('kiri', x, z + 1, 'Loe kirja', () => { const g = G(), n = o.kiri = (o.kiri || 0) + 1, i = (n - 1) % READ.length; g.say(g.P, READ[i], 3); if (n == READ.length) { g.add(120, 'lugesid leitud kirja lõpuni'); g.hiljem(2.6, () => g.say(koster, 'see on vist su sõbra käekiri', 2.8)); } }, 1.5);
      } }
    }, tapp: []
  });
}
