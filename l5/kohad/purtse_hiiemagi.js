// Purtse hiiemäe mälestuspark: a quiet oak grove for those taken and killed, a standing memorial stone, a gravel map of Estonia with a stone for every county, benches and candles. Frame: the middle of the grove, +z towards the road.
{
  const PI = Math.PI, H2 = PI / 2, KIVI = 0x8a867c, HELE = 0xb8b2a4, TUVI = 0x4a3a2c, LEHT = [0x8a6a30, 0x74602c, 0x9a7a38];
  Koht({
    id: 'purtse_hiiemagi', nimi: 'Purtse hiiemäe mälestuspark', x: 129644, z: -2438, a: 0, r: 46, kaugus: 420, takso: [129679, -2122, PI],
    valis(K) {
      const S = window.IDASK, P = S.Pliiats(K), G = () => K.G, o = K.o, maa = (x, z) => World.ground(...K.linna(x, z)) - K.raam.y;
      const tamm = (x, z, s) => { const y = maa(x, z); P.toru(TUVI, x, y - .3, z, .42 * s, .26 * s, 3 * s, 7); for (const [dx, dy, dz, r, i] of [[0, 3.4, 0, 2.3, 0], [-1.6, 2.7, .4, 1.3, 1], [1.5, 3, -.5, 1.4, 2], [.2, 4.6, .2, 1.6, 1]]) { P.toru(LEHT[i], x + dx * s, y + (dy - .8) * s, z + dz * s, r * .35 * s, r * s, r * .55 * s, 8); P.toru(LEHT[i], x + dx * s, y + (dy - .8 + r * .55) * s, z + dz * s, r * s, r * .2 * s, r * .6 * s, 8); } K.ring(x, z, .45 * s); };
      for (let i = 0; i < 14; i++) { const a = i / 14 * PI * 2 + .22, r = 17 + (i % 3) * 2.2; if (Math.abs(Math.sin(a)) < .25 && Math.cos(a) > 0) continue; tamm(Math.sin(a) * r, Math.cos(a) * r, .85 + (i % 4) * .12); }
      for (const [x, z, s] of [[-28, -8, 1.3], [27, -14, 1.2], [-25, 18, 1], [29, 14, 1.1], [0, -30, 1.45], [-14, -27, .9], [16, -26, 1]]) tamm(x, z, s);
      const kivi = (x, y, z, w, h, d, c) => { const t = [[x - w * .35, y + h, z - d * .3], [x + w * .25, y + h * .92, z - d * .3], [x + w * .25, y + h * .92, z + d * .3], [x - w * .35, y + h, z + d * .3]], b = [[x - w / 2, y, z - d / 2], [x + w / 2, y, z - d / 2], [x + w / 2, y, z + d / 2], [x - w / 2, y, z + d / 2]]; P.nel(c, t[3], t[2], t[1], t[0]); P.nel(c, b[3], b[2], t[2], t[3]); P.nel(c, b[1], b[0], t[0], t[1]); P.nel(c, b[2], b[1], t[1], t[2]); P.nel(c, b[0], b[3], t[3], t[0]); };
      const y0 = maa(0, -6); kivi(0, y0 - .2, -6, 2.6, 3, 1, KIVI); K.takista(-1.3, y0 - 1, -6.5, 1.3, y0 + 3, -5.5);
      S.silt(K, 'küüditatute ja hukatute mälestuseks', -.1, y0 + 1.6, -5.6, 0, 1.9, .35, '#2a2a2c', '#e8e4d8').rotation.x = -.067;
      for (const [x, z] of [[-3, -7], [3.2, -6.6]]) { const y = maa(x, z); kivi(x, y - .2, z, 1.3, 1.1, .8, HELE); K.ring(x, z, .7); }
      const KAART = [[-6, 5], [-3, 3.4], [1, 3], [6, 3.4], [5, 6], [6, 9.6], [2, 10], [0, 8.4], [-2, 9.4], [-4.6, 8], [-6.4, 8.6]], my = maa(0, 6.5) + .05;
      for (let i = 1; i < KAART.length - 1; i++) P.kolm(HELE, [KAART[0][0], my, KAART[0][1]], [KAART[i + 1][0], my, KAART[i + 1][1]], [KAART[i][0], my, KAART[i][1]]);
      for (const [x, z] of [[-4.4, 5.4], [-2, 4.6], [.6, 4.2], [3.4, 4.4], [-.8, 6.4], [2.2, 6.2], [4.4, 7], [-3.6, 6.8], [-5, 7.6], [1.2, 8], [3.8, 8.8], [-1.4, 7.8]]) kivi(x, my - .05, z, .45, .35, .4, KIVI);
      const leegid = []; for (const x of [-1, -.35, .35, 1]) { const y = maa(x, -4.7); P.toru(0xa83028, x, y, -4.7, .09, .09, .18, 8); const l = new THREE.Mesh(new THREE.ConeGeometry(.035, .11, 5), new THREE.MeshBasicMaterial({ color: 0xffc050 })); l.position.set(x, y + .24, -4.7); l.visible = leegid.length < (o.kuunal || 0); K.g.add(l); K.lahti(l); leegid.push(l); }
      K.tick((dt, t) => leegid.forEach((l, i) => l.scale.y = 1 + Math.sin(t * 3 + i * 2) * .12));
      for (const [x, z, a] of [[-10, 2, H2], [10, 2, -H2], [-7, -12, .5]]) { S.pink(K, P, x, z, a, maa(x, z)); }
      const sx = 35, sz = 309, sy = maa(sx, sz); for (const s of [-1.3, 1.3]) P.kast(TUVI, sx + s - .1, sy - .5, sz - .1, sx + s + .1, sy + 1.9, sz + .1); P.kast(TUVI, sx - 1.5, sy + 1.1, sz - .08, sx + 1.5, sy + 2, sz + .08); K.lahti(S.silt(K, 'hiiemäe mälestuspark\n300 m', sx, sy + 1.55, sz + .1, 0, 2.8, .8, '#3a2c1c', '#f0e8d0')).userData.kaugelt = 1; K.takista(sx - 1.5, sy - 1, sz - .15, sx + 1.5, sy + 2, sz + .15);
      P.lopp();
      const hoidja = K.inimene({ x: 6, z: -3, y: maa(6, -3), a: -.8, nimi: 'pargihoidja Helmi', pose: 'seisab', jutt: ['siin on iga tamm kellegi jaoks', 'igal kivil on oma maakond', 'mu vanaema tuli Siberist tagasi', 'kõik ei tulnud', 'istu natuke, siin on vaikne'], look: { top: 0x3a3a44, hair: 0xd0ccc4, female: 1, age: 76 } });
      S.tegu(K, 'kuunal', 0, -3.8, 'Süüta küünal', g => { o.kuunal = Math.min(4, (o.kuunal || 0) + 1); leegid.forEach((l, i) => l.visible = i < o.kuunal); g.say(g.P, K.pick(['puhake rahus', 'me mäletame', 'neile, kes ei tulnud tagasi']), 2.8); }, 1.5, maa(0, -3.8));
      S.tegu(K, 'kivi', 1.8, -4.4, 'Loe kivi', g => g.say(g.P, K.pick(['nii palju inimesi', 'terved pered viidi ära', 'ei oska midagi öelda']), 2.8), 1.3, maa(1.8, -4.4));
      S.tegu(K, 'kaart', 0, 11.2, 'Vaata kivikaarti', g => g.say(hoidja, K.pick(['kivi iga maakonna eest', 'otsi oma kodukant üles', 'ükski kant ei jäänud puutumata']), 2.8), 1.8, maa(0, 11.2));
      S.tegu(K, 'tamm', 0, -28.4, 'Puuduta tamme', g => g.say(g.P, K.pick(['koor on kare ja soe', 'see elab meist kauem']), 2.6), 1.6, maa(0, -28.4));
    }, tapp: []
  });
}
