// Mustvee luteri kirik (1880): stone hall church with stepped buttresses and white plaster corners, two side porches and a square brick west tower with a tent spire. Frame: +z west (the tower), +x south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, KA = 0x56646a, VA = 0xf0ece0, PL = 0x8c4638;
  Koht({
    id: 'mustvee_kirik', nimi: 'Mustvee luteri kirik', x: 127325, z: 61085.5, a: -1.255, r: 28, kaugus: 600, etak: [399033], takso: [127334, 61119, 1.6], tapp: [],
    kauge(K) { const c = K.mat; K.box(-7.5, -2, -16, 9, 8, 15, c(0xa49c90), false); K.box(-4.2, -2, 13.6, 1.6, 17, 19.4, c(0xb0604a), false); K.mesh(new T.ConeGeometry(3.3, 12, 8), c(KA), -1.3, 23, 16.5); },
    valis(K) {
      const q = LounaR3q(K), { M, G, maa, B, katus, aken, uks, mur, viil, rist, tipp, tugi, ust, aste, tegu, pink, puu, silt, lamp } = q, KV = q.muster('#c4bcb0', g => { for (let j = 0; j < 10; j++) for (let i = -1; i < 8; i++) { g.fillStyle = ['#a8a094', '#b3a48f', '#9c988e', '#b0a89c', '#a39080'][(i + 9 + j * 3) % 5]; g.fillRect(i * 36 + (j % 3) * 13 + 2, j * 25.6 + 2, 32, 22); } }), TE = q.tellis('#c9b8a4', ['#a85a44', '#9c503e', '#b0644a']);
      mur(-7.5, -10.2, 9, 15, -3, 8, KV); katus(-7.5, -10.2, 9, 15, 7.95, 5.6, KA, 0xa49c90, .45); viil(-7.52, -10.22, 9.02, 15.02, 8, 5.55, KV);
      mur(-6, -16.4, 7.2, -10.2, -3, 7, KV); katus(-6, -16.4, 7.2, -10.2, 6.95, 4.4, KA, 0xa49c90, .35); viil(-6.02, -16.42, 7.22, -10.18, 7, 4.35, KV);
      for (const [x0, z0, x1, z1] of [[6.6, -10.2, 9.7, -5], [-8.9, -15.9, -6, -10.2]]) { mur(x0, z0, x1, z1, -3, 4.2, KV); katus(x0, z0, x1, z1, 4.15, 2.2, KA, VA, .25); }
      mur(-4.2, 13.6, 1.6, 19.4, -3, 17, TE);
      for (const y of [8.2, 16.7]) B(-4.45, y, 13.35, 1.85, y + .35, 19.65, VA);
      for (const [x, z, h] of [[-7.5, -10.2, 8], [9, -10.2, 8], [-7.5, 15, 8], [9, 15, 8], [-4.2, 13.7, 17], [1.6, 13.7, 17], [-4.2, 19.4, 17], [1.6, 19.4, 17], [-6, -16.4, 7], [7.2, -16.4, 7]]) for (let i = 0; i * .7 < h - .5; i++) B(x - (i % 2 ? .42 : .24), i * .7, z - (i % 2 ? .24 : .42), x + (i % 2 ? .42 : .24), i * .7 + .55, z + (i % 2 ? .24 : .42), VA);
      for (const s of [[-7.5, -H2], [9, H2]]) { for (const z of [-2.4, 2.6, 7.6, 12]) aken(s[0], z, 1.9, 1.5, 4.6, s[1]); for (const z of [-4.9, .1, 5.1, 9.8]) tugi(s[0], z, s[1], 6.4, { ra: VA }); }
      for (const [x, z, a] of [[-6, -13.3, -H2], [7.2, -13.3, H2]]) aken(x, z, 1.8, 1.2, 3.8, a);
      aken(.6, -16.4, 2.2, 1.6, 4.2, PI); aken(.6, -16.4, 8, 1, 1.8, PI, { ymar: 1 });
      for (const x of [-6, 5.4]) aken(x, 15, 2, 1.3, 3.8, 0);
      for (const [x, z, a] of [[-1.3, 19.4, 0], [-4.2, 16.5, -H2], [1.6, 16.5, H2], [-1.3, 13.6, PI]]) { for (const d of [-.8, .8]) aken(x + Math.cos(a) * d, z - Math.sin(a) * d, 12.4, 1, 3.4, a, { klaas: 0x2a2624 }); const g = (r, c, d) => { const m = K.mesh(new T.CircleGeometry(r, 14), M(c), x + Math.sin(a) * d, 10.4, z + Math.cos(a) * d); m.rotation.y = a; }; g(.8, VA, .04); g(.62, 0x2a2c32, .05); }
      tipp(-1.3, 16.5, 17.05, 3.1, 12.4, KA, { rist: 1.8 });
      rist(.75, 13.5, -10.3, 1.2);
      const y1 = maa(-1.3, 20.6), y2 = maa(10.8, -7.6);
      uks(-1.3, 19.4, 0, y1, 2, 3.2, { raam: VA }); aste(-1.3, 19.45, 0, 3, y1); aken(-1.3, 19.4, 5, 1.2, 2.4, 0);
      uks(9.7, -7.6, H2, y2, 1.6, 2.6, { raam: VA }); aste(9.75, -7.6, H2, 2.4, y2);
      silt('MUSTVEE LUTERI KIRIK', 3.4, .4, -1.3, y1 + 4.3, 19.52, 0, '#f0ece0', '#2a3038');
      ust('uks', -1.3, 19.8, 0, ['vaikus. ainult tuvi torkas pead', 'lukus. torn valvab ise', 'koputasin. vastas kaja'], 'koputasid Mustvee luteri kiriku uksele');
      ust('kulguks', 10.1, -7.6, H2, ['küljeuks on ka kinni', 'võti on kellelgi vanatädil', 'link on külm'], 'proovisid kiriku küljeust', 15);
      const mh = maa(3.5, 22.5), m = K.inimene({ x: 3.5, z: 22.5, y: mh, a: -.5, nimi: 'koristaja Helju', jutt: ['torn sai korda. nüüd on puhas', 'ehitamise ajal kukkus korra ümber', 'järv on sealpool. tuul ka', 'jalad puhtaks, kui sisse tuled. homme'], look: { top: 0x3a5a5e, age: 66, hair: 0xc8c0b4, female: 1 } });
      K.tegu({ id: 'torniloog', x: 2.6, z: 23.6, y: maa(2.6, 23.6), r: 1.3, label: 'Küsi torni kohta', fn: () => { const g = G(); g.say(m, K.pick(['kõigepealt kukkus, siis tehti tellisest', 'tulekahju oli ka. plekk on uuem', 'tipus on rist. ära sinna mõtle']), 2.8); if (!K.o.torn) { K.o.torn = 1; g.add(25, 'kuulasid Mustvee tornist'); } } });
      tegu('vaata', -6, 25, maa(-6, 25), 'Vaata torni', ['puhas ja sirge', 'punane tellis, valged nurgad', 'kiiver läheb kaheksakandiliseks'], 15, 'vaatasid Mustvee luteri torni', 0, 1.6);
      pink(13, 2, H2); pink(13, -2, H2); lamp(11.5, 7); lamp(3.5, 26);
      for (const [x, z] of [[-13, -10], [-13, 3], [-13, 16], [14, 13], [13, -17], [-10, 25]]) puu(x, z, 8);
    }
  });
}
