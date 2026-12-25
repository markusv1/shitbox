// Alevi kalmistu: the old graveyard off Riia mnt, a quiet corner of crosses and stones, an iron fence, a bench and a candle.
{
  const T = THREE, PI = Math.PI, OX = -11262, OZ = 116746, A = -.63;
  Koht({
    id: 'parnu_alevi_kalmistu', nimi: 'Alevi kalmistu', x: OX, z: OZ, a: A, r: 16, kaugus: 200, takso: [-11268, 116766, 2.2],
    valis(K) {
      const G = () => K.G, o = K.o, g0 = World.ground(OX, OZ), c = Math.cos(A), s = Math.sin(A), y = (x, z) => World.ground(OX + x * c + z * s, OZ - x * s + z * c) - g0;
      const KIVI = K.mat(0x8c8a84), TUM = K.mat(0x55544f), RAUD = K.mat(0x26282a), PUU = K.mat(0x4a3424), SAMMAL = K.mat(0x55684a), LILL = K.mat(0xe8e4f0);
      const haud = (x, z, t) => { const Y = y(x, z); K.box(x - .55, Y - .2, z - .2, x + .55, Y + .1, z + 1.3, SAMMAL, false);
        if (t == 0) { K.box(x - .05, Y, z - .1, x + .05, Y + 1.25, z, RAUD); K.box(x - .32, Y + .85, z - .1, x + .32, Y + .95, z, RAUD, false); }
        else if (t == 1) { K.box(x - .35, Y, z - .15, x + .35, Y + .75, z + .03, KIVI); const q = K.mesh(new T.CylinderGeometry(.35, .35, .18, 12, 1, false, -PI / 2, PI), KIVI, x, Y + .75, z - .06); q.rotation.x = -PI / 2; }
        else { K.box(x - .3, Y, z - .2, x + .3, Y + .2, z + .1, TUM); K.box(x - .1, Y + .2, z - .12, x + .1, Y + 1.1, z + .02, TUM); K.box(x - .3, Y + .7, z - .12, x + .3, Y + .9, z + .02, TUM, false); } };
      let n = 0; for (const z of [-5, -1.6]) for (const x of [-6, -3.6, -1.2, 2.4, 4.8]) haud(x, z, (n++ * 7) % 3);
      // low iron fence on three sides, open towards the path
      const post = (x, z) => { const Y = y(x, z); K.box(x - .04, Y - .2, z - .04, x + .04, Y + .8, z + .04, RAUD); };
      for (let x = -8; x <= 7; x += 1.5) post(x, -6.5); for (let z = -5; z <= 2.5; z += 1.5) { post(-8, z); post(7, z); }
      for (let x = -8; x < 7; x += 1.5) K.box(x, y(x + .75, -6.5) + .6, -6.52, x + 1.5, y(x + .75, -6.5) + .66, -6.48, RAUD);
      for (const x of [-8, 7]) for (let z = -6.5; z < 2.5; z += 1.5) K.box(x - .02, y(x, z + .75) + .6, z, x + .02, y(x, z + .75) + .66, z + 1.5, RAUD);
      for (const x of [-.6, 1.6]) { const Y = y(x, 3); K.box(x - .15, Y - .2, 2.85, x + .15, Y + 1.7, 3.15, KIVI); }
      const silt = K.silt('ALEVI KALMISTU', 1.8, .35, { bg: '#2c3a2c', fg: '#e8e4d0' }); silt.position.set(.5, y(.5, 3) + 1.9, 3); K.g.add(silt); K.box(-.75, y(.5, 3) + 1.68, 2.95, 1.75, y(.5, 3) + 1.74, 3.05, PUU, false);
      const by = y(4.6, 1.6); K.asi('pink', 4.6, 1.6, PI, { y: by }); K.iste(4.6, 1.6, PI, { h: .45, y: by });
      const leek = new T.Mesh(new T.ConeGeometry(.035, .12, 5), new T.MeshBasicMaterial({ color: 0xffd060 })), ly = y(-1.2, -1); K.box(-1.28, ly + .1, -1.08, -1.12, ly + .24, -.92, K.mat(0xb03028), false);
      leek.position.set(-1.2, ly + .32, -1); leek.visible = !!o.kuunal; K.g.add(leek); K.lahti(leek);
      for (let i = 0; i < 7; i++) K.mesh(new T.SphereGeometry(.05, 6, 4), LILL, 2.15 + (i % 3) * .2, y(2.4, -1) + .14, -1.1 + (i % 4) * .14);
      const vanaema = K.inimene({ x: -4.8, z: .4, y: y(-4.8, .4), a: PI, nimi: 'proua Linda', pose: 'seisab', jutt: ['siin on vaikne', 'need puud on neist vanemad', 'ma käin siin lilli kastmas', 'mõni nimi on juba kulunud'], look: { top: 0x2c2c34, hair: 0xd8d8d8, female: 1, age: 76 } });
      K.tegu({ id: 'kuunal', x: -1.2, z: 0, y: y(-1.2, 0), r: 1.3, label: 'Süüta küünal', fn: () => { leek.visible = true; o.kuunal = 1; G().say(G().P, 'puhaku rahus', 2.4); } });
      K.tegu({ id: 'kivi', x: 2.4, z: 0, y: y(2.4, 0), r: 1.3, label: 'Loe hauakivi', fn: () => { G().say(G().P, K.pick(['aastaarv on 1887', 'siin puhkab madrus', 'armas ema. mäletame', 'sammal on nime ära katnud']), 2.8); } });
      K.tegu({ id: 'vaikus', x: .5, z: 2, y: y(.5, 2), r: 1.3, label: 'Seisa vaikselt', fn: () => { G().say(vanaema, 'aitäh, et vaikselt käid', 2.6); } });
    }
  });
}
