// Lohusuu kirik (1882): neo-gothic brick church with a tall west tower and slender spire, a polygonal east end and a side sacristy. Frame: +z west (the tower), +x south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, KA = 0x4a5258, VA = 0xe4dccb;
  Koht({
    id: 'lohusuu_kirik', nimi: 'Lohusuu kirik', x: 133230, z: 49322.5, a: -1.45, r: 32, kaugus: 900, etak: [2235], takso: [133171, 49336, 1.9], tapp: [],
    kauge(K) { const c = K.mat; K.box(-8.6, -2, -15, 9.3, 8.5, 16, c(0x9a5040), false); K.box(-2.7, -2, 15, 3.9, 27, 21.8, c(0x9a5040), false); K.mesh(new T.ConeGeometry(3.9, 21, 8), c(KA), .6, 37.5, 18.5); },
    valis(K) {
      const q = LounaR3q(K), { M, G, maa, B, katus, aken, uks, mur, viil, rist, tipp, tugi, ust, aste, tegu, pink, puu, silt, heli } = q, TE = q.tellis('#c9b8a4', ['#a0503c', '#94483a', '#ab5a42', '#8c4032']), y0 = maa(.6, 23);
      mur(-8.6, -8.5, 9.3, 17, -3, 8.5, TE); katus(-8.6, -8.5, 9.3, 17, 8.45, 6.8, KA, 0x9a5040, .45); viil(-8.62, -8.52, 9.32, 17.02, 8.5, 6.75, TE);
      mur(-9, -15.5, 9.2, -8.5, -3, 7.5, TE); katus(-9, -15.5, 9.2, -8.5, 7.45, 4.6, KA, 0x9a5040, .35); viil(-9.02, -15.52, 9.22, -8.48, 7.5, 4.55, TE);
      mur(-14, -15.3, -9, -8.5, -3, 4.2, TE); katus(-14, -15.3, -9, -8.5, 4.15, 2.6, KA, null, .3);
      mur(-4, -18.5, 3.8, -15.5, -3, 6.6, TE); mur(-2.4, -20.6, 2.2, -18.5, -3, 6.6, TE); katus(-4, -20.7, 3.8, -15.4, 6.55, 3.4, KA, null, .3);
      mur(-2.7, 15.2, 3.9, 21.8, -3, 27, TE);
      for (const y of [8.6, 17, 26.5]) B(-2.95, y, 14.95, 4.15, y + .4, 22.05, VA);
      B(-8.8, 8.1, -8.7, 9.5, 8.45, 15, VA);
      for (const s of [[-8.6, -H2], [9.3, H2]]) { for (const z of [-5, .4, 5.8, 11.2]) aken(s[0], z, 2, 1.5, 4.8, s[1], { raam: VA }); for (const z of [-7.8, -2.3, 3.1, 8.5, 14]) tugi(s[0], z, s[1], 6.8, { m: 0x94483a, ra: VA }); }
      for (const [x, z, a] of [[-9, -12, -H2], [9.2, -12, H2]]) aken(x, z, 2, 1.3, 4, a, { raam: VA });
      for (const [x, z, a] of [[-4, -17, -H2], [3.8, -17, H2], [-.1, -20.6, PI]]) aken(x, z, 1.8, 1.1, 3.8, a, { raam: VA });
      aken(-14, -12, 1.2, 1, 2.2, -H2, { raam: VA });
      for (const x of [-6, 6.7]) aken(x, 17, 2.2, 1.3, 4.2, 0, { raam: VA });
      for (const x of [-2.7, 3.9]) for (const z of [15.4, 21.6]) tugi(x, z, x < 0 ? -H2 : H2, 12, { m: 0x94483a, ra: VA });
      for (const [x, z, a] of [[.6, 21.8, 0], [-2.7, 18.5, -H2], [3.9, 18.5, H2], [.6, 15.2, PI]]) { for (const d of [-.9, .9]) aken(x + Math.cos(a) * d, z - Math.sin(a) * d, 20, 1.1, 5, a, { raam: VA, klaas: 0x262220 }); aken(x, z, 13, 1.2, 3, a, { raam: VA }); const g = (r, c, d) => { const m = K.mesh(new T.CircleGeometry(r, 16), M(c), x + Math.sin(a) * d, 27.9, z + Math.cos(a) * d); m.rotation.y = a; }; g(.95, VA, .42); g(.75, 0x262830, .43); K.kastR(x + Math.sin(a) * .46, z + Math.cos(a) * .46, a, .035, .01, 27.9, 28.45, M(0xd8b040), false); }
      mur(-2.2, 15.7, 3.4, 21.3, 26.9, 29.2, TE, { ohk: 1 });
      tipp(.6, 18.5, 29.15, 3.1, 19.2, KA, { rist: 2.1 });
      rist(.35, 15.3, -15.5, 1.2);
      uks(.6, 21.8, 0, y0, 2.2, 3.6, { raam: VA }); aste(.6, 21.85, 0, 3.2, y0); aken(.6, 21.8, 6, 1.6, 2.2, 0, { raam: VA, ymar: 1 });
      silt('LOHUSUU KIRIK', 3, .4, .6, y0 + 4.7, 21.92, 0, '#e8e0d0', '#3a2a20');
      ust('uks', .6, 22.2, 0, ['keegi ei vasta. torn kõrge küll', 'lukus. pühapäeval vast', 'koputus kajas kuni järveni'], 'koputasid Lohusuu kiriku uksele');
      const mh = maa(-5, 25), m = K.inimene({ x: -5, z: 25, y: mh, a: .6, nimi: 'kirikumees Kalju', jutt: ['torni näeb järvelt. kalamees teab, kus kodu on', 'viiskümmend meetrit. ära roni', 'sadam on all jõe suudmes', 'kala ja kirik. muud meil vaja pole'], look: { top: 0x2e3a48, age: 72, hair: 0xd4d0c8 } });
      K.tegu({ id: 'sadamatee', x: -3.8, z: 26, y: maa(-3.8, 26), r: 1.3, label: 'Küsi sadama kohta', fn: () => { const g = G(); g.say(m, K.pick(['jõge mööda alla. haise järgi leiad', 'paadid on suudme juures', 'suitsukala saab, kui Vello tuju on']), 2.8); if (!K.o.sad) { K.o.sad = 1; g.add(20, 'küsisid teed sadamasse'); } } });
      tegu('torn', 5.5, 28, maa(5.5, 28), 'Vaata torni', ['pea kukkus kuklasse', 'tipp kaob peaaegu pilve', 'ilus peenike kiiver'], 15, 'vaatasid Lohusuu torni', 0, 1.6);
      tegu('tuuled', 11, 2.8, maa(11, 2.8), 'Nuusuta järvetuult', ['kala ja muru', 'jahe. Peipsilt', 'hea värske. erinevalt Opelist'], 15, 'nuusutasid järvetuult', () => heli('sammud'));
      pink(-7.5, 27, 0); pink(8, 25, -.4);
      for (const [x, z] of [[-13, 0], [-13, 14], [14, -12], [14, 6], [13, 20], [-15, -22]]) puu(x, z, 10);
    }
  });
}
