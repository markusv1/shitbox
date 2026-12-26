// Karksi-Nuia centre: the new town square beside the culture house, with the wooden club the town is named for, a fountain, a poster wall and an ice cream stall. Frame: the middle of the square, +z south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  Koht({
    id: 'karksi_nuia_keskus', nimi: 'Karksi-Nuia keskus', x: 49186, z: 146480, a: 0, r: 30, kaugus: 250, etak: [], jata: true, takso: [49194.5, 146500, 1.8], tapp: [],
    valis(K) {
      const { M, G, maa, B, kate, silt, tegu, heli, pink, puu, lill, lamp } = LounaR3k(K);
      kate(-11, -11, 11, 11, 0xb0a89c); for (let i = -9; i <= 9; i += 6) kate(i - .25, -11, i + .25, 11, 0x8a5048, .07);
      { const y = maa(0, -3); K.mesh(new T.CylinderGeometry(1.1, 1.25, .4, 12), M(0x8a8478), 0, y + .1, -3); K.asi('louna_r3k_nui', 0, -3, 0, { y: y + .3 }); K.ring(0, -3, 1.2, y - .3, y + 2); silt('NUIA', 1.2, .3, 0, y + .15, -1.74, 0); }
      tegu('nui', 0, -1, maa(0, -1), 'Tõsta nuia', ['EI LIIGU', 'selg ütles krõks', 'kõrtsmik pani selle vist poltidega', 'peaaegu! peaaegu mitte'], 40, 'proovisid Nuia nuia tõsta', g => g.varu.elu?.pinge?.(3), 1.6);
      { const x = -6.5, z = 3, y = maa(x, z); K.mesh(new T.CylinderGeometry(1.7, 1.85, .5, 14), M(0x938e84), x, y + .15, z); K.mesh(new T.CylinderGeometry(1.5, 1.5, .04, 14), M(0x6ab0d8), x, y + .42, z); K.ring(x, z, 1.8, y - .3, y + .5);
        const g = K.lahti(new T.Group()), vm = K.mat(0xd8eef8, { emissive: 0x5a7a90 }), tilk = []; for (let i = 0; i < 24; i++) { const m = new T.Mesh(new T.OctahedronGeometry(.07), vm); g.add(m); tilk.push(m); } g.position.set(x, y + .5, z); K.g.add(g);
        K.tick((dt, t) => tilk.forEach((m, i) => { const u = (t * .8 + i * .137) % 1, a = i % 8 * PI / 4; m.position.set(Math.cos(a) * u * 1.2, 4 * u * (1 - u) * 1.6, Math.sin(a) * u * 1.2); }));
        tegu('munt', x + 2.4, z, maa(x + 2.4, z), 'Viska münt', ['soovisin uut summutit', 'mööda. purskkaev naeris', 'soov läks posti'], 15, 'soovisid Nuia purskkaevu ääres', () => heli('klirin')); }
      { const y = maa(-4, -10); for (const x of [-7.4, -1.6]) B(x - .1, y - .3, -10.1, x + .1, y + 2.9, -9.9, 0x26282c, true); B(-7.4, y + .8, -10.05, -1.6, y + 2.6, -9.95, 0x54361f, true); silt('← KULTUURIKESKUS', 4.4, .4, -4.5, y + 2.85, -9.9, 0);
        [['REEDEL TANTS', '#f0d878'], ['MEESKOOR', '#a8d0e8'], ['KADUNUD KITS', '#f4f4ee']].forEach(([t, c], i) => silt(t, 1.6, .9, -6.3 + i * 1.8, y + 1.7, -9.93, 0, c, '#222'));
        tegu('kuulutus', -4.5, -8.8, maa(-4.5, -8.8), 'Loe kuulutusi', ['reedel tants, laupäeval vabandamine', 'meeskoor otsib teist meest', 'kadunud kits. vastab nimele Ei'], 20, 'lugesid Nuia kuulutusi', 0, 1.8); }
      for (const [x, z, a] of [[8.5, -3, -H2], [8.5, 1, -H2], [-2, 8.5, PI], [2, 8.5, PI]]) pink(x, z, a);
      for (const [x, z] of [[-12.5, -12], [12.5, -12], [-12.5, 12], [13, 6]]) puu(x, z, 6.5);
      for (const [x, z] of [[-10, -6], [10, -8], [-10, 9], [10, 9]]) lamp(x, z);
      for (const [x, c] of [[-4, 0xc83a4a], [4.5, 0x8a4ab0]]) lill(x, -6.5, .9, c);
      { const x = 7, z = 6.5, y = maa(x, z); B(x - .7, y + .25, z - .45, x + .7, y + 1.05, z + .45, 0xf0e8d8, true); B(x - .7, y + .8, z - .46, x + .7, y + .9, z + .46, 0xd86a80); for (const q of [-.5, .5]) K.mesh(new T.CylinderGeometry(.22, .22, .1, 10), M(0x26282c), x + q, y + .22, z + .48).rotation.x = H2; B(x - .03, y + 1.05, z - .03, x + .03, y + 2.3, z + .03, 0xd8d8d8); K.mesh(new T.ConeGeometry(1.1, .45, 10), M(0xd86a80), x, y + 2.45, z); silt('JÄÄTIS 2 €', 1.1, .3, x, y + .55, z + .47, 0, '#3a6a8a');
        const m = K.inimene({ x: x + 1.2, z: z - .2, y: maa(x + 1.2, z - .2), a: -.3, nimi: 'jäätisepoiss Robin', jutt: ['vanilje on otsas, on vanilje', 'talvel müün sama asja', 'ema ütles, et ära söö kasumit'], look: { top: 0xf4f0e8, age: 19, hair: 0xc8a050 } });
        K.tegu({ id: 'jaatis', x, z: z + 1.3, y, r: 1.3, label: 'Osta jäätis 2 €', fn: () => { const g = G(); if (!g.maksa(2)) return g.say(m, 'kaks euri, onu'); g.fx?.('gulp'); g.say(g.P, K.pick(['AJU KÜLMUS', 'detsembris maitseb paremini', 'tilkus saapale']), 2.4); if (!K.o.jaatis) { K.o.jaatis = 1; g.add(25, 'sõid Nuia väljakul jäätist'); } } }); }
      K.inimene({ x: 2.4, z: -.5, y: maa(2.4, -.5), a: -2, nimi: 'vanaproua Silvi', jutt: ['siin oli kõrts, ukse kohal nui', 'väljak on uus, kuulujutud vanad', 'mu mees tõstis seda nuia. ühe korra'], look: { top: 0x6a3a5a, woman: true, age: 74, hair: 0xd8d8d0, glasses: 1 } });
    }
  });
}
