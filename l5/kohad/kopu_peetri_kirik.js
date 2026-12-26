// Kõpu Peetri church: the small white classicist country church of 1825 with its strong west tower and spire. Frame: the middle of the church, +z the tower (west, the road).
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  Koht({
    id: 'kopu_peetri_kirik', nimi: 'Kõpu Peetri kirik', x: 34516, z: 122293, a: -1.71, r: 26, kaugus: 600, etak: [205651], takso: [34489.5, 122286, 3.0], tapp: [],
    kauge(K) { const c = K.mat; K.box(-7, 0, -16, 7.6, 11, 13, c(0xeeeae0), false); K.box(-3.3, 0, 11, 4, 22, 17.6, c(0xeeeae0), false); K.mesh(new T.ConeGeometry(4.8, 11, 4), c(0x7a3428), .35, 27.5, 14.3).rotation.y = PI / 4; },
    valis(K) {
      const { M, G, maa, B, plokk, katus, aken, silt, tegu, heli, pink, puu } = LounaR3k(K), VA = 0xeeeae0, KA = 0x7a3428, VV = 0xfaf8f0;
      plokk(-7, -16, 7.6, 13.2, 7.6, VA, { ra: VV }); katus(-7, -16, 7.6, 13.2, 7.65, 5.6, KA, VA, .45);
      plokk(-3.1, 10.8, 3.8, 17.6, 19, VA, { ra: VV }); for (const y of [11, 15]) B(-3.3, y, 10.6, 4, y + .25, 17.8, VV);
      for (const [x, z, a] of [[.35, 17.6, 0], [-3.1, 14.2, -H2], [3.8, 14.2, H2], [.35, 10.8, PI]]) aken(x, z, 16, 1.3, 1.6, a, { kaar: 1, kl: 0x2a2a28 });
      for (const [x, z, a] of [[.35, 17.62, 0], [-3.12, 14.2, -H2], [3.82, 14.2, H2]]) { const g = (r, c, d) => { const m = K.mesh(new T.CircleGeometry(r, 14), M(c), x + Math.sin(a) * d, 13.1, z + Math.cos(a) * d); m.rotation.y = a; }; g(.85, 0x26282c, .02); g(.72, VV, .03); K.kastR(x + Math.sin(a) * .05, z + Math.cos(a) * .05, a, .04, .01, 13.1, 13.65, M(0x26282c), false); }
      K.mesh(new T.ConeGeometry(4.95, 10.5, 4), M(KA), .35, 24.3, 14.2).rotation.y = PI / 4;
      K.mesh(new T.CylinderGeometry(.08, .08, 3, 6), M(0x3a3a3c), .35, 30.5, 14.2); K.mesh(K.sph(.35, 8, 6), M(0xd8b040), .35, 30.6, 14.2); B(.28, 31.6, 14.13, .42, 33, 14.27, 0xd8b040); B(-.15, 32.3, 14.13, .85, 32.44, 14.27, 0xd8b040);
      for (const z of [-11.5, -4.5, 2.5, 9]) { aken(-7, z, 2.2, 1.4, 2.8, -H2, { kaar: 1 }); aken(7.6, z, 2.2, 1.4, 2.8, H2, { kaar: 1 }); }
      for (const x of [-3.8, .3, 4.4]) aken(x, -16, 2.2, 1.3, 2.8, PI, { kaar: 1 });
      for (const x of [-5, 5.6]) aken(x, 13.2, 2.2, 1.1, 2.4, 0, { kaar: 1 });
      aken(.35, 17.6, 6, 1.2, 1.8, 0, { kaar: 1 });
      const y = maa(.35, 18.6);
      B(-1, -2, 17.6, 1.7, y + .14, 18.7, 0x8a8478); K.pind(-1, 17.6, 1.7, 18.7, y + .14);
      B(-.8, y, 17.6, 1.5, y + 3, 17.66, VV); B(-.6, y + .1, 17.66, 1.3, y + 2.8, 17.72, 0x5a3a26); K.mesh(new T.CircleGeometry(1.15, 12, 0, PI), M(VV), .35, y + 3, 17.67); K.mesh(new T.CircleGeometry(.95, 12, 0, PI), M(0x30404e), .35, y + 3, 17.72); B(.32, y + .1, 17.72, .38, y + 2.8, 17.74, 0x2a1a10);
      silt('KÕPU PEETRI KIRIK', 3.2, .36, .35, y + 4.6, 17.63, 0, '#eeeae0', '#3a2a20');
      tegu('uks', .35, 19, y, 'Koputa kirikuuksele', ['kaja vastas viisakalt', 'lukus. Peetrusel on võtmed', 'koputasin tasakesi, igaks juhuks'], 20, 'koputasid Kõpu kiriku uksele', () => heli('sammud'));
      const kh = maa(3.5, 21), m = K.inimene({ x: 3.5, z: 21, y: kh, a: -.3, nimi: 'köstrionu Arvo', jutt: ['torni saab, kui jalgu on', 'orel on vanem kui su auto', 'kella lööme pühapäeval, mitte sinu pärast'], look: { top: 0x2a2a30, age: 70, hair: 0xd0ccc4, glasses: 1 } });
      K.tegu({ id: 'torn', x: 2.6, z: 22.2, y: maa(2.6, 22.2), r: 1.4, label: 'Küsi torni kohta', fn: () => { const g = G(); g.say(m, K.pick(['üle kolmekümne meetri. mõõtsin silmaga', 'trepp kriuksub iga sammu kohta', 'pööningul on saal. ja tuvid']), 2.8); if (!K.o.torn) { K.o.torn = 1; g.add(30, 'kuulasid Kõpu tornist'); } } });
      for (const x of [-5.5, 6.2]) pink(x, 20, 0);
      tegu('vaata', -2.5, 23, maa(-2.5, 23), 'Vaata torni', ['kael jäi kangeks', 'ilus valge. nagu pulmas', 'tipus läigib kuld v'], 15, 'vaatasid Kõpu torni', 0, 1.6);
      for (const [x, z] of [[-11, -12], [-11, 2], [12, -12], [12, 3], [-10, 17], [11, 18]]) puu(x, z, 8);
    }
  });
}
