// Papiniidu sild: the bridge itself is the map's; on the north bank under it a sign, two anglers, a bench and buckets. Frame: +z south to the river.
{
  const T = THREE, PI = Math.PI, OX = -9466, OZ = 116958;
  Koht({
    id: 'parnu_papiniidu_sild', nimi: 'Papiniidu sild', x: OX, z: OZ, a: 0, r: 20, kaugus: 250, takso: [-9466, 116927, 0],
    valis(K) {
      const G = () => K.G, o = K.o, g0 = World.ground(OX, OZ), y = (x, z) => World.ground(OX + x, OZ + z) - g0, PUU = K.mat(0x7a5a38);
      const post = (x, z) => K.box(x - .06, y(x, z) - .2, z - .06, x + .06, y(x, z) + 1.5, z + .06, PUU);
      post(-7.2, 0); post(-4.8, 0); const s = K.silt('PAPINIIDU SILD\nkala ei võta', 2.6, .9, { bg: '#24507a' }); s.position.set(-6, y(-6, 0) + 1.6, .08); K.g.add(s);
      const mees = (x, z, nimi, col, jutt) => { const Y = y(x, z), m = K.inimene({ x, z, y: Y, a: 0, nimi, pose: 'seisab', jutt, look: { top: col, hair: 0x999999, age: 61 } }); const r = K.mesh(new T.CylinderGeometry(.012, .02, 3, 4), PUU, x + .25, Y + 1.7, z + 1.5); r.rotation.x = 1.15; K.mesh(new T.CylinderGeometry(.004, .004, 2.2, 3), K.mat(0xdddddd), x + .25, Y + 1.2, z + 2.85); K.box(x - .7, Y, z - .1, x - .35, Y + .32, z + .25, K.mat(0x3f6f9a)); return m; };
      const ants = mees(0, 3, 'kalamees Ants', 0x55603e, ['autod käivad peal, kalad all', 'vanasti oli siin haugi', 'tasa. ta mõtleb', 'sild on teine, kala esimene']);
      mees(3.6, 3.4, 'kalamees Juku', 0x8a4a2a, ['mul on juba üks. väike', 'uss on väsinud', 'naine arvab, et olen tööl']);
      K.asi('pink', -2.4, -1, 0, { y: y(-2.4, -1) }); K.iste(-2.4, -1, 0, { h: .45, y: y(-2.4, -1) });
      K.tegu({ id: 'amber', x: -.8, z: 3, y: y(-.8, 3), r: 1.4, label: 'Piilu ämbrisse', fn: () => { const g = G(); g.say(g.P, 'üks särg ja vana kalosh', 2.4); g.hiljem?.(2.4, () => g.say(ants, 'kalosh on minu oma', 2.4)); if (!o.amber) { o.amber = 1; g.add(20, 'vaatasid teise mehe saaki'); } } });
      K.tegu({ id: 'kivi', x: 6.5, z: 2.5, y: y(6.5, 2.5), r: 1.8, label: 'Viska kivi vette', fn: () => { const g = G(); g.say(g.P, 'PLÄRTS', 1.6); g.hiljem?.(1.6, () => g.say(ants, 'NO MIDA SA TEED', 2.4)); if (!o.kivi) { o.kivi = 1; g.add(30, 'ajasid kalad laiali'); } } });
      K.tegu({ id: 'sild', x: -6, z: -1.4, y: y(-6, -1.4), r: 1.8, label: 'Vaata silda', fn: () => { const g = G(); g.say(g.P, K.pick(['pikk betoon. ilus', 'teine sild, aga tubli', 'all on kaja. HALLOO']), 2.4); } });
    }
  });
}
