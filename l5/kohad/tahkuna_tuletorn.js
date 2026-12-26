// Tahkuna tuletorn: the tall white cast iron tower at the north tip of Hiiumaa, the gallery on top and the pebble beach below. Frame: the door looks +z (north), +x west; the Estonia memorial stands apart and is not built here.
{
  const PI = Math.PI, VA = 0xf2f1ec, V2 = 0xd9d8d2, PU = 0xa83028, AK = 0x2a3038, X = -123035, Z = 36849, H = 36, r = y => 3.6 - 1.25 * Math.max(0, y) / 35;
  const keha = (K, P, lahe) => {
    if (!lahe) { P.toru(VA, 0, -2, 0, 3.7, 2.35, 37, 8); P.toru(0x3a3a3e, 0, 35, 0, 3.8, 3.8, 1, 8); P.toru(0x9fd0e0, 0, 36, 0, 1.9, 1.9, 3, 8); P.toru(PU, 0, 39, 0, 2.3, .1, 2.2, 8); return; }
    P.toru(0x9a958a, 0, -2, 0, 4.3, 4.3, 2.4, 16); P.ketas(0x8a857a, 0, .4, 0, 4.3, 16); P.toru(VA, 0, .4, 0, r(0) + .15, r(1.4), 1, 16);
    for (let i = 0, y = 1.4; y < 35; i++, y += 4.2) { const y1 = Math.min(35, y + 4.2); P.toru(i % 2 ? VA : 0xeceae4, 0, y, 0, r(y), r(y1), y1 - y, 16); P.toru(V2, 0, y1 - .12, 0, r(y1) + .08, r(y1) + .08, .14, 16); }
    for (let i = 0; i < 7; i++) { const y = 5 + i * 4.2, a = (i % 3 - 1) * .9, R = r(y) + .05, c = Math.cos(a), s = Math.sin(a), q = (u, v, o) => [s * (R + o) + c * u, y + v, c * (R + o) - s * u]; P.nel(V2, q(-.42, -.12, 0), q(.42, -.12, 0), q(.42, 1, 0), q(-.42, 1, 0)); P.nel(AK, q(-.28, 0, .04), q(.28, 0, .04), q(.28, .86, .02), q(-.28, .86, .02)); }
    LAAS.latern(K, P, { y: H, g: 3.7, r: 1.9, h: 3, kate: PU, sein: VA });
  };
  const uks = P => { P.kast(V2, -.95, .4, 3.2, .95, 3, 3.62); P.kast(0x44525e, -.65, .4, 3.4, .65, 2.6, 3.68); P.kast(0x222222, .3, 1.4, 3.68, .42, 1.52, 3.72); P.kast(0x8d887e, -1, -1, 3.6, 1, .2, 4.8); };
  Koht({
    id: 'tahkuna_tuletorn', nimi: 'Tahkuna tuletorn', x: X, z: Z, a: PI, r: 30, kaugus: 700, takso: [-123048, 36832, 0],
    valis(K) {
      const P = LAAS.pliiats(K), y0 = World.ground(X, Z), maa = (x, z) => World.ground(X - x, Z - z) - y0; let s = 11; const R = () => (s = s * 16807 % 2147483647) / 2147483647;
      keha(K, P, 1); uks(P);
      // pebbles along the shore to the north and east
      const KIVI = [0x8e8a84, 0xa7a29a, 0x716d68, 0xbdb3a2, 0x9a8478];
      const kivi = (x, y, z, q, h, col) => { const a = R() * PI, c = Math.cos(a) * q, d = Math.sin(a) * q, p = [[x + c, y, z + d], [x - d * .7, y, z + c * .7], [x - c, y, z - d], [x + d * .7, y, z - c * .7]], t = [x, y + h, z]; for (let i = 0; i < 4; i++) P.kolm(col, p[i], t, p[(i + 1) % 4]); };
      for (let i = 0, n = 0; i < 9000 && n < 900; i++) { const a = R() * 2.6 - 1.9, d = 22 + R() * 55, x = Math.sin(a) * d, z = Math.cos(a) * d, y = maa(x, z), W = y + y0; if (W < -.15 || W > 1.3) continue; n++; const q = .09 + R() * R() * .45; kivi(x, y - .02, z, q, q * (.4 + R() * .5), KIVI[n % 5]); }
      let d = 20; while (d < 90 && maa(-.62 * d, .78 * d) + y0 > 1.3) d += .5; const rx = -.62 * d, rz = .78 * d, ry = maa(rx, rz);
      for (const [x, z, q] of [[rx + 2.4, rz + .6, .9], [rx - 2.6, rz - 1.4, .7], [rx + .8, rz + 3.2, .55]]) { const y = maa(x, z); P.toru(0x86827c, x, y - .3, z, q, q * .7, q * .9, 7); P.toru(0x928e86, x, y - .3 + q * .9, z, q * .7, .05, q * .35, 7); K.ring(x, z, q * .9, y - 1, y + 1); }
      P.lopp(); LAAS.kiir(K, H + 1.6);
      K.ring(0, 0, 3.75, -3, 50); K.takista(-.95, -1, 3.2, .95, 3, 3.62);
      K.uks(0, 3.9, 0, { to: 'rodu', label: 'Roni üles torni', w: 1.4 });
      LAAS.tegu(K, 'vaata', 3.5, 6, 'Vaata torni', () => LAAS.ytle(K, 'torn', ['puha malm. toodi laevaga ja keerati kokku', 'valge nagu uus. roostet ei näita', 'kõrge kui pikk kael ei tee']));
      // the stack of stones on the beach
      const torn = new THREE.Group(); K.g.add(torn); K.lahti(torn); const lao = i => { const q = .34 - i * .033, m = new THREE.Mesh(new THREE.DodecahedronGeometry(q, 0), K.mat(KIVI[i % 5])); m.scale.y = .55; m.position.set(rx - .9, ry + .12 + i * .25, rz - .9); m.rotation.y = i; torn.add(m); };
      for (let i = 0; i < (K.o.hunnik || 0); i++) lao(i);
      LAAS.tegu(K, 'hunnik', rx - .9, rz - .9, 'Lao kivihunnik', () => { const G = K.G; G.fx('pick'); if ((K.o.hunnik || 0) >= 7) { torn.clear(); K.o.hunnik = 0; return G.say(G.P, 'KRT kukkus', 2.2); } lao(K.o.hunnik || 0); K.o.hunnik = (K.o.hunnik || 0) + 1; if (K.o.hunnik == 5 && !K.o.viis) { K.o.viis = 1; G.add(60, 'ladusid viis kivi püsti'); } }, { y: ry });
      LAAS.tegu(K, 'rand', rx + 1.6, rz - 1.6, 'Vaata randa', () => LAAS.ytle(K, 'rand', ['ainult kivid. liiv jäi Pärnusse', 'siin lained käivad kahest küljest', 'ilus. ja külm kuni varbaküüneni']), { y: maa(rx + 1.6, rz - 1.6), r: 1.6 });
    },
    kauge(K) { World.ground(X, Z); const P = LAAS.pliiats(K); keha(K, P, 0); P.lopp(); },
    sees: {
      rodu: { h: 9, valis: true, auk: false, tee(K) {
        const P = LAAS.pliiats(K); keha(K, P, 1); uks(P); P.kast(0x44525e, -.5, H, 1.82, .5, H + 2.1, 1.96); P.lopp(); LAAS.kiir(K, H + 1.6); LAAS.rodu(K, H, 3.7, 1.9);
        K.uks(0, 2, 0, { to: null, label: 'Roni alla', w: 1.1, y: H });
        if (!K.o.kaidud) { K.o.kaidud = 1; K.G.hiljem(.8, () => { K.G.add(150, 'ronisid Tahkuna torni otsa'); K.G.say(K.G.P, 'puhh. põlved on malmist', 2.6); }); }
        [[-PI / 4, 'Vaata kivist randa', ['rand on täis kive, mitte ühtki lamamistooli', 'need täpid seal on kivid. või inimesed, kes külmusid']], [0, 'Vaata merele', ['meri lõpeb alles Soomes', 'laev v. ei, laine']], [PI, 'Vaata maale', ['mets nagu vaip, Opel kuskil all', 'sealt me tulime. vist']]].forEach(([a, l, t], i) => { const x = Math.sin(a) * 3.1, z = Math.cos(a) * 3.1; LAAS.tegu(K, 'v' + i, x, z, l, () => { LAAS.hoia(K, x, z, a, { y: H, kaua: 3, cam: [PI, .25, 3.2] }); LAAS.ytle(K, 'v' + i, t); }, { y: H, r: 1.2 }); });
      } }
    }, tapp: []
  });
}
