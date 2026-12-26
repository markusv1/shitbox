// Tehumardi: the great concrete sword by the road, a quiet place of remembrance. Frame: the sword, +z towards the road.
{
  const T = THREE, PI = Math.PI, BE = 0xb4b0a6, TU = 0x8c887e, DO = 0x9a968a;
  Koht({
    id: 'tehumardi_x', nimi: 'Tehumardi mälestusmärk', x: -144746, z: 138228, a: -PI / 2, r: 25, kaugus: 300, takso: [-144768, 138212, 0], tapp: [],
    valis(K) {
      const G = () => K.G, W = K.G?.W, y0 = W ? W.ground(-144746, 138228) : 5, maa = (x, z) => W ? W.ground(...K.linna(x, z)) - y0 : 0;
      mõõk(K, 1);
      K.box(-1.7, -.4, -.9, 1.7, .3, .9, K.mat(DO)); K.takista(-.9, -1, -.35, .9, 20, .35);
      // the paved way from the road and low stones in the grass behind
      for (let z = 1.4; z < 13; z += 1.3) K.box(-1.1, maa(0, z) - .1, z, 1.1, maa(0, z) + .05, z + 1.15, K.mat(DO), false);
      for (let i = -3; i <= 3; i++) for (const z of [-5, -8]) if (i) { const x = i * 2.1, y = maa(x, z); K.box(x - .5, y - .2, z - .35, x + .5, y + .14, z + .35, K.mat(0xa8a498), false); }
      const y = maa(4, 4); for (const x of [3.3, 4.7]) K.box(x - .06, y - .4, 3.95, x + .06, y + .9, 4.05, K.mat(0x55524a));
      const s = K.silt('TEHUMARDI 1944\nsiinsamas lahingus langenute mälestuseks', 1.8, .7, { bg: '#d8d4c8', fg: '#24221e' }); s.position.set(4, y + 1.15, 4.06); K.g.add(s); K.box(3.1, y + .8, 4, 4.9, y + 1.5, 4.05, K.mat(0x55524a), false);
      const lill = K.lahti(new T.Group()); K.g.add(lill); for (const [dx, c] of [[-.12, 0xf4f2ea], [0, 0xc03028], [.12, 0xf4f2ea]]) { const v = new T.Mesh(new T.CylinderGeometry(.012, .012, .34, 4), K.mat(0x3a6a30)), h = new T.Mesh(new T.SphereGeometry(.055, 7, 5), K.mat(c)); v.position.set(dx, .06, 0); v.rotation.x = 1.45; h.position.set(dx, .08, -.18); lill.add(v, h); } lill.position.set(0, .3, .72); lill.visible = !!K.o.lill;
      K.tegu({ id: 'vaikus', x: -2.2, z: 3, y: maa(-2.2, 3), r: 1.6, label: 'Seisa vaikselt', fn: () => G().say(G().P, '...', 3) });
      K.tegu({ id: 'lill', x: 0, z: 2, y: maa(0, 2), r: 1.2, label: 'Pane lill', on: () => !lill.visible, fn: () => { lill.visible = true; K.o.lill = 1; G().say(G().P, 'puhaku rahus', 2.6); } });
      K.tegu({ id: 'tahvel', x: 4, z: 5.2, y: maa(4, 5.2), r: 1.4, label: 'Loe tahvlit', fn: () => G().say(G().P, 'oktoobriöö 1944. palju noori mehi ei tulnud tagasi', 3.5) });
    },
    kauge(K) { mõõk(K, 0); }
  });
  // the sword stands point down, the faces are on the cross-guard
  function mõõk(K, lahi) {
    const P = LAAS_K.pliiats(K);
    const prisma = (m, w0, w1, y0, y1, d) => { const a = [[-w0, y0, d], [w0, y0, d], [w1, y1, d], [-w1, y1, d]], b = a.map(([x, y]) => [x, y, -d]); P.nel(m, ...a, [0, 0, 1]); P.nel(m, b[1], b[0], b[3], b[2], [0, 0, -1]); P.nel(m, a[1], b[1], b[2], a[2], [1, 0, 0]); P.nel(m, b[0], a[0], a[3], b[3], [-1, 0, 0]); P.nel(m, a[3], a[2], b[2], b[3], [0, 1, 0]); };
    prisma(BE, .12, .75, .2, 2.4, .28); prisma(BE, .75, .95, 2.4, 14.6, .28); prisma(TU, .09, .09, 2.2, 14.6, .31);
    prisma(BE, 3.3, 3.1, 14.6, 16.6, .42); prisma(BE, .55, .5, 16.6, 19.6, .28); prisma(BE, .9, .65, 19.6, 21, .34);
    if (lahi) for (const x of [-2.2, -.75, .75, 2.2]) for (const s of [-1, 1]) { const z = s * .43, q = .5, n = [0, 0, s]; P.nel(TU, [x - q, 14.8, z], [x + q, 14.8, z], [x + q, 16.4, z], [x - q, 16.4, z], n); const Z = z + s * .02; P.nel(DO, [x - .32, 14.95, Z], [x + .32, 14.95, Z], [x + .38, 16, Z], [x - .38, 16, Z], n); P.nel(TU, [x - .46, 16, Z + s * .02], [x + .46, 16, Z + s * .02], [x + .3, 16.35, Z + s * .02], [x - .3, 16.35, Z + s * .02], n); P.nel(0x5a564e, [x - .24, 15.65, Z + s * .01], [x + .24, 15.65, Z + s * .01], [x + .24, 15.75, Z + s * .01], [x - .24, 15.75, Z + s * .01], n); P.nel(BE, [x - .05, 15.25, Z + s * .03], [x + .05, 15.25, Z + s * .03], [x + .04, 15.65, Z + s * .03], [x - .04, 15.65, Z + s * .03], n); P.nel(0x5a564e, [x - .18, 15.08, Z + s * .01], [x + .18, 15.08, Z + s * .01], [x + .18, 15.14, Z + s * .01], [x - .18, 15.14, Z + s * .01], n); }
    P.lopp();
  }
}
