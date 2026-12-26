// Raja old believers' bell tower: the lone wooden tower (10 m) that survived the 1944 fire, with its bells, a small onion dome and the stones of the lost church behind it. Frame: the middle of the tower, +z west to the village street.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, VA = 0xf0ece0, ROH = 0x3f6a50, KU = 0xd8b040;
  const ALUS = [[128108, 64129], [128110, 64139], [128117, 64138], [128120, 64140], [128125, 64138], [128127, 64135], [128132, 64134], [128130, 64123], [128123, 64123], [128117, 64119], [128114, 64126], [128108, 64127]];
  const X = 128106, Z = 64133.3, A = -1.39;
  Koht({
    id: 'raja_kellatorn', nimi: 'Raja kellatorn', x: X, z: Z, a: A, r: 30, kaugus: 400, etak: [398202], takso: [128051, 64142, 1.6], tapp: [],
    kauge(K) { const c = K.mat; K.box(-2.3, -1, -2.3, 2.3, 7, 2.3, c(0xc8a870), false); K.mesh(new T.ConeGeometry(3.2, 1.8, 4), c(ROH), 0, 7.9, 0).rotation.y = PI / 4; K.mesh(K.sph(.8, 8, 6), c(ROH), 0, 9.9, 0); },
    valis(K) {
      const q = LounaR3q(K), { M, G, maa, B, aken, uks, mur, rist, ust, aste, tegu, kell, pink, puu, silt } = q, LA = q.laud('#c9a86c', '#8a6c40'), y0 = maa(0, 3.2);
      mur(-2.3, -2.3, 2.3, 2.3, -2, 4.3, LA, { rep: 2 });
      for (const [x, z] of [[-2.3, -2.3], [2.3, -2.3], [-2.3, 2.3], [2.3, 2.3]]) B(x - .14, -.2, z - .14, x + .14, 4.3, z + .14, VA);
      for (const [y, o] of [[.4, .08], [2.9, .06], [4.3, .28]]) B(-2.3 - o, y, -2.3 - o, 2.3 + o, y + .18, 2.3 + o, VA);
      for (let a = 0; a < 4; a++) { const g = a * H2, s = Math.sin(g), c = Math.cos(g), k = (u, hw, y1, y2, col, d = 2.34) => K.kastR(s * d + c * u, c * d - s * u, g, hw, .05, y1, y2, M(col), false);
        for (let u = -2; u <= 2.01; u += .4) { k(u, .11, 3.96, 4.28, VA, 2.4); k(u, .05, 3.82, 3.96, VA, 2.4); }
        if (a) aken(s * 2.3, c * 2.3, 1.3, .8, 1.3, g, { ymar: 1, raam: VA });
        for (const u of [-1.9, -.04, 1.9]) k(u, .17, 4.48, 6.6, 0xc9a86c, 1.9);
        k(0, 2.05, 6.3, 6.75, 0xc9a86c, 1.9); k(0, 2.1, 6.75, 6.92, VA, 1.95); k(0, 1.9, 5.15, 5.25, VA, 1.9);
        for (let u = -1.8; u <= 1.81; u += .3) if (Math.abs(u) > .1) k(u, .04, 4.48, 5.15, VA, 1.9);
        for (const u of [-.97, .97]) { for (const e of [-1, 1]) K.kastR(s * 1.92 + c * (u + e * .62), c * 1.92 - s * (u + e * .62), g, .2, .04, 5.98, 6.3, M(VA), false);
          const x = s * 1.45 + c * u, z = c * 1.45 - s * u; K.mesh(new T.CylinderGeometry(.14, .36, .5, 10), M(0x8a6a30), x, 5.72, z); K.mesh(K.sph(.16, 8, 6), M(0x8a6a30), x, 5.97, z); B(x - .02, 6.05, z - .02, x + .02, 6.32, z + .02, 0x26282c); } }
      B(-2.1, 4.45, -2.1, 2.1, 4.55, 2.1, 0x6a5030); B(-2.1, 6.85, -2.1, 2.1, 6.97, 2.1, VA);
      K.mesh(new T.ConeGeometry(3.45, 1.7, 4), M(ROH), 0, 7.8, 0).rotation.y = PI / 4;
      K.mesh(new T.CylinderGeometry(.55, .65, 1, 8), M(0xc9a86c), 0, 8.8, 0); K.mesh(new T.CylinderGeometry(.68, .68, .12, 8), M(VA), 0, 9.32, 0);
      K.mesh(new T.LatheGeometry([[.5, 0], [.85, .3], [.9, .55], [.7, .9], [.3, 1.2], [.08, 1.5], [0, 1.6]].map(p => new T.Vector2(p[0], p[1])), 12), M(ROH), 0, 9.35, 0);
      K.mesh(new T.CylinderGeometry(.04, .04, .5, 6), M(KU), 0, 11.1, 0); rist(0, 11.2, 0, 1.2); K.mesh(new T.BoxGeometry(.44, .07, .07), M(KU), 0, 11.58, 0).rotation.z = .35;
      uks(0, 2.3, 0, y0, 1.2, 2.3, { ymar: 1, raam: VA }); aste(0, 2.35, 0, 1.8, y0);
      silt('RAJA KELLATORN', 2, .3, 0, y0 + 3.15, 2.45, 0, '#f0ece0', '#3a2a20');
      ust('uks', 0, 2.6, 0, ['kinni. trepp on vana', 'vaikus', 'lukus, hoitakse'], 'koputasid Raja kellatorni uksele', 15);
      const c = Math.cos(A), s = Math.sin(A), L = ([x, z]) => [(x - X) * c - (z - Z) * s, (x - X) * s + (z - Z) * c];
      ALUS.forEach((p, i) => { const [ax, az] = L(p), [bx, bz] = L(ALUS[(i + 1) % ALUS.length]), l = Math.hypot(bx - ax, bz - az), n = Math.ceil(l / .9), a = Math.atan2(bx - ax, bz - az);
        for (let j = 0; j < n; j++) { const x = ax + (bx - ax) * (j + .5) / n, z = az + (bz - az) * (j + .5) / n; if (Math.abs(x) < 3 && Math.abs(z) < 3) continue; const y = maa(x, z); K.kastR(x, z, a, .28 + (j % 3) * .03, l / n / 2 - .04, y - .4, y + .22 + ((i + j) % 3) * .07, M((i + j) % 2 ? 0x8a867e : 0x9a9288), false); } });
      const mh = maa(-3.4, 4.4), m = K.inimene({ x: -3.4, z: 4.4, y: mh, a: .5, nimi: 'kellahoidja Fevronia', jutt: ['kirik põles sõjas. torn jäi', 'kellasid oli üheksa. nüüd on kaheksa', 'tasa. siin mäletatakse', 'torn sai jälle püsti. hoiame'], look: { top: 0x3a3a52, age: 76, hair: 0xd8d4cc, female: 1 } });
      K.tegu({ id: 'kell', x: 3, z: 3.4, y: maa(3, 3.4), r: 1.3, label: 'Palu kella lüüa', fn: () => { const g = G(); g.say(m, 'korra. tasakesi', 2.2); kell(0, 0, 440, 3); if (!K.o.kell) { K.o.kell = 1; g.add(30, 'kuulasid Raja kellasid'); } } });
      tegu('kellad', -1.5, 8, maa(-1.5, 8), 'Vaata kellasid', ['kaheksa tükki', 'tumedad ja rasked', 'nikerdatud ääred ümber'], 15, 'vaatasid Raja kellasid', 0, 1.5);
      tegu('alus', 0, -5, maa(0, -5), 'Seisa vaikselt', ['siin oli kirik', '...', 'kivid näitavad, kui suur see oli'], 20, 'seisid Raja kiriku kohal', 0, 1.6);
      pink(4.5, 6, 0); puu(-6, -6, 7); puu(-7, 7, 8, 0x4a7a40);
    }
  });
}
