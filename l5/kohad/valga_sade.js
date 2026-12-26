// Säde park in Valga: the pond with its fountain and ducks, the bronze wanderer showing the sole of his boot, benches and lanterns. Frame: the spot east of the pond, +x east, +z south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, TUME = 0x26282c, PUIT = 0x8a5c34, PRONKS = 0x6a5232, KIVI = 0x938e84, VESI = 0xd8eef8;
  Koht({
    id: 'valga_sade', nimi: 'Säde park', x: 79118, z: 182362, a: 0, r: 40, kaugus: 250, etak: [], jata: true, takso: [79118, 182410, 2.2], tapp: [],
    valis(K) {
      const c = K.mat, G = () => K.G, o = K.o, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      const B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(col), s), silt = (t, w, h, x, y, z, a) => { const s = K.silt(t, w, h, { bg: '#2f5a3a', fg: '#f4efdc' }); s.position.set(x, y, z); s.rotation.y = a; };
      const px = -10, pz = 15, vy = maa(px, pz) + 1.4;
      K.mesh(new T.CylinderGeometry(.7, .85, .5, 10), c(KIVI), px, vy + .15, pz); K.mesh(new T.CylinderGeometry(.12, .16, .5, 8), c(TUME), px, vy + .6, pz);
      const vm = c(VESI, { emissive: 0x5a7a90 }), joad = K.lahti(new T.Group()), sammas = new T.Mesh(new T.ConeGeometry(.22, 3.2, 8), vm); sammas.position.y = 1.6; joad.add(sammas);
      const tilgad = []; for (let i = 0; i < 36; i++) { const m = new T.Mesh(new T.OctahedronGeometry(.09), vm); joad.add(m); tilgad.push(m); } joad.position.set(px, vy + .8, pz); K.g.add(joad);
      K.tick((dt, t) => { sammas.scale.y = 1 + .08 * Math.sin(t * 5); tilgad.forEach((m, i) => { const u = (t * .7 + i * .137) % 1, a = i % 12 * PI / 6, d = u * 2.3; m.position.set(Math.cos(a) * d, 3.2 - 5 * u * u + u * 1.1 * (1 + i % 3 * .15), Math.sin(a) * d); }); });
      const pardid = [[-13, 11], [-8, 19], [-12.5, 17]].map(([x, z], i) => { const g = K.lahti(new T.Group()), add = (geo, col, a, b, d) => { const m = new T.Mesh(geo, c(col)); m.position.set(a, b, d); g.add(m); return m; }; add(K.sph(.22, 8, 6), i ? 0x8a6a48 : 0xd8d4c8, 0, .08, 0).scale.set(1, .7, 1.4); add(K.sph(.11, 8, 6), i ? 0x2a5a3a : 0xd8d4c8, 0, .3, .26); add(new T.ConeGeometry(.05, .14, 5), 0xe09028, 0, .29, .41).rotation.x = H2; K.g.add(g); return [g, x, z, i]; });
      K.tick((dt, t) => { for (const [g, x, z, i] of pardid) { const a = t * .22 + i * 2.1; g.position.set(x + Math.sin(a) * 1.4, vy, z + Math.cos(a) * 1.4); g.rotation.y = a + H2; } });
      const nx = -3, nz = -7, y = maa(nx, nz), osa = (geo, a, b, d, rx = 0, rz = 0, col = PRONKS) => { const m = K.mesh(geo, c(col), nx + a, y + b, nz + d); m.rotation.set(rx, 0, rz); return m; };
      osa(new T.CylinderGeometry(.55, .75, .55, 7), 0, .27, 0, 0, 0, KIVI); K.ring(nx, nz, .8, y - .5, y + 1.6);
      osa(new T.BoxGeometry(.52, .75, .34), 0, 1.05, -.15, -.15); osa(K.sph(.2, 10, 8), 0, 1.66, -.18); osa(new T.CylinderGeometry(.34, .34, .04, 10), 0, 1.81, -.18, -.1); osa(new T.CylinderGeometry(.15, .18, .18, 10), 0, 1.9, -.19, -.1);
      osa(new T.BoxGeometry(.17, .17, .75), .14, .8, .3, -.5); osa(new T.BoxGeometry(.2, .34, .09), .14, 1.04, .72, -.15); osa(new T.BoxGeometry(.18, .07, .03), .14, .93, .79, 0, 0, KIVI);
      osa(new T.BoxGeometry(.17, .17, .6), -.16, .7, .15); osa(new T.BoxGeometry(.16, .6, .16), -.16, .35, .55); osa(new T.BoxGeometry(.11, .7, .11), .36, 1, -.05, -.5, -.2); osa(new T.BoxGeometry(.11, .7, .11), -.36, 1, -.05, -.5, .2); osa(new T.CylinderGeometry(.035, .035, 1.9, 6), -.55, .95, .3, .15, 0, 0x4a3420);
      silt('NIPERNAADI', 1, .2, nx, y + .3, nz + .76, 0);
      K.tegu({ id: 'tald', x: nx + .2, z: nz + 1.5, y: maa(nx, nz + 1.5), r: 1.3, label: 'Vaata saapatalda', fn() { const g = G(); g.say(g.P, K.pick(['talla peal on teekond. minu oma ka', 'number 45, seiklused garanteeritud', 'pronksist mees, aga rohkem käinud kui mina']), 2.8); if (!o.tald) { o.tald = 1; g.add(20, 'uurisid rändaja saapatalda'); } } });
      for (const [x, z, a] of [[4, 9, -H2], [10, 19, -H2], [6, -3, PI]]) { const by = maa(x, z), s = Math.sin(a), q = Math.cos(a), k = (d, y0, y1, hw, hd, col) => K.kastR(x + s * d, z + q * d, a, hw, hd, by + y0, by + y1, c(col), false); k(0, .42, .49, .9, .23, PUIT); k(-.26, .65, 1.05, .9, .04, PUIT); k(0, 0, .42, .75, .15, TUME); K.takista(x - (a == PI ? .9 : .3), by, z - (a == PI ? .3 : .9), x + (a == PI ? .9 : .3), by + .8, z + (a == PI ? .3 : .9)); K.iste(x, z, a, { h: .49, y: by }); }
      for (const [x, z] of [[2, 1], [7, 14], [11, 27], [-8, -10]]) { const by = maa(x, z); B(x - .06, by - .3, z - .06, x + .06, by + 3, z + .06, TUME, true); K.mesh(K.sph(.24, 8, 6), c(0xfff0c0, { emissive: 0xb89040 }), x, by + 3.15, z); K.mesh(new T.ConeGeometry(.3, .18, 8), c(TUME), x, by + 3.42, z); }
      for (const [x, z, col] of [[6, 3, 0xc83a4a], [-7, -5, 0xe8c030], [13, 23, 0x8a4ab0]]) { const by = maa(x, z); K.mesh(new T.CylinderGeometry(1.1, 1.2, .24, 10), c(0x4a3426), x, by + .08, z); for (let i = 0; i < 14; i++) { const a = i * 2.4, d = .2 + i % 5 * .18; K.mesh(K.sph(.11, 5, 4), c(i % 3 ? col : 0x3f7a38), x + Math.cos(a) * d, by + .28, z + Math.sin(a) * d); } }
      const sy = maa(10, 34); for (const x of [9, 11]) B(x - .06, sy - .3, 33.94, x + .06, sy + 2.2, 34.06, TUME, true); silt('SÄDE PARK', 2.2, .55, 10, sy + 1.9, 34.08, 0); silt('SÄDE PARK', 2.2, .55, 10, sy + 1.9, 33.92, PI);
      K.tegu({ id: 'munt', x: 2.2, z: 13, y: maa(2.2, 13), r: 1.6, label: 'Viska münt vette 1 €', fn() { const g = G(); if (!g.maksa(1)) return g.say(g.P, 'soovin münti'); g.fx('splash'); g.say(g.P, K.pick(['soovisin, et opel käivituks', 'purskkaevuni ei ulatunud', 'part vaatas mind nagu idiooti']), 2.6); if (!o.munt) { o.munt = 1; g.add(15, 'viskasid Valga tiiki mündi'); } } });
      const taat = K.inimene({ x: 9.6, z: 25, y: maa(9.6, 25), a: -H2, nimi: 'pardivana Ülo', jutt: ['valget parti kutsun direktoriks', 'sai pole neile hea, annan kaera', 'purskkaev töötab, kirjuta üles'], look: { top: 0x5a5a42, age: 71, hair: 0xd0ccc0, glasses: 1 } });
      K.tegu({ id: 'pardid', x: 9, z: 23.4, y: maa(9, 23.4), r: 1.3, label: 'Toida parte', fn() { const g = G(); g.fx('splash'); g.say(taat, K.pick(['direktor võttis kõik endale', 'vaata, tulevad nagu pensionipäeval', 'ära ise söö, see on kaer'])); if (!o.pardid) { o.pardid = 1; g.add(15, 'toitsid Säde pargi parte'); } } });
      K.inimene({ x: -1.5, z: -3, y: maa(-1.5, -3), a: PI, nimi: 'jalutaja Triinu', jutt: ['tema on siit läbi rännanud', 'istu pingile, tiik ei jookse eest', 'suvel on siin kontsert'], look: { top: 0xb8603a, woman: true, age: 27, hair: 0x7a4a22 } });
    }
  });
}
