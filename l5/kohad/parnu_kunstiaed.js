// Raeküla rand ja park: the quiet beach at the edge of the pines, a sand patch, pines, a tent, a campfire ring and a blanket.
{
  const T = THREE, PI = Math.PI, OX = -9862, OZ = 119052;
  Koht({
    id: 'parnu_kunstiaed', nimi: 'Raeküla rand ja park', x: OX, z: OZ, a: 0, r: 26, kaugus: 250, takso: [-9700, 119112, 2.3],
    valis(K) {
      const G = () => K.G, o = K.o, g0 = World.ground(OX, OZ), y = (x, z) => World.ground(OX + x, OZ + z) - g0;
      const LIIV = K.mat(0xe6d29a), TYVI = K.mat(0x9a5a32), OKAS = K.mat(0x2f5a34), TELK = K.mat(0x2f8a7a, { side: T.DoubleSide }), KIVI = K.mat(0x777772), PUU = K.mat(0x5a3a20);
      // the sand follows the ground
      const geo = new T.CircleGeometry(11, 24, 0, PI * 2); geo.rotateX(-PI / 2); const p = geo.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, y(p.getX(i), p.getZ(i)) + .05); geo.computeVertexNormals(); K.mesh(geo, LIIV, 0, 0, 0);
      for (const [x, z, h] of [[9, -6, 9], [12, -1, 11], [8, -11, 8], [2, -13, 10], [-6, -12, 9], [13, 6, 8], [-11, -8, 10], [6, -15, 11], [-2, -17, 8], [15, -9, 9]]) { const Y = y(x, z); K.mesh(new T.CylinderGeometry(.14, .24, h * .75, 6), TYVI, x, Y + h * .37, z); for (let i = 0; i < 3; i++) K.mesh(new T.ConeGeometry(1.7 - i * .4, 1.9, 7), OKAS, x, Y + h * .65 + i * 1.1, z); K.ring(x, z, .3); }
      // tent: two slopes, open to the west
      const tx = 4, tz = -5, Y = y(tx, tz), v = (a) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(a, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(a.length / 3 * 2), 2)); g.computeVertexNormals(); K.mesh(g, TELK, tx, Y, tz); };
      v([-1.3, 0, -1.1, 1.3, 0, -1.1, 1.3, 1.3, 0, -1.3, 0, -1.1, 1.3, 1.3, 0, -1.3, 1.3, 0]); v([1.3, 0, 1.1, -1.3, 0, 1.1, -1.3, 1.3, 0, 1.3, 0, 1.1, -1.3, 1.3, 0, 1.3, 1.3, 0]); v([1.3, 0, -1.1, 1.3, 0, 1.1, 1.3, 1.3, 0]);
      K.takista(tx - .2, Y - .5, tz - 1, tx + 1.3, Y + 1.2, tz + 1);
      const fy = y(0, -2); for (let i = 0; i < 8; i++) K.mesh(new T.SphereGeometry(.14, 6, 5), KIVI, Math.sin(i * PI / 4) * .55, fy + .1, -2 + Math.cos(i * PI / 4) * .55);
      for (const a of [.5, 2.6, 4.2]) { const q = K.mesh(new T.CylinderGeometry(.06, .06, .7, 5), PUU, 0, fy + .14, -2); q.rotation.set(0, a, PI / 2); }
      const by = y(-4, 2); K.box(-5, by + .02, 1.2, -3, by + .09, 2.8, K.mat(0xc8483a), false);
      const my = y(-2.4, -3.4), mees = K.inimene({ x: -2.4, z: -3.4, y: my, a: .9, nimi: 'telkija Mati', pose: 'seisab', jutt: ['vaikne. ära riku', 'rannas on rahvast, siin on sääsed', 'telk lekib ainult vihmaga', 'muru all on meri, peaaegu'], look: { top: 0x6a7a3a, hair: 0x8a6a40, age: 38 } });
      K.tegu({ id: 'telk', x: 2, z: -5, y: y(2, -5), r: 1.4, label: 'Piilu telki', fn: () => { const g = G(); g.say(g.P, 'üks sokk ja kolm purki', 2.4); g.hiljem?.(2.4, () => g.say(mees, 'mõlemad on minu kodu', 2.4)); if (!o.telk) { o.telk = 1; g.add(20, 'piilusid võõrasse telki'); } } });
      K.tegu({ id: 'tekk', x: -4, z: 2, y: by, r: 1.5, label: 'Viska pikali', fn: () => { const g = G(), c = g.koht?.(K, -4, 2, 0, by); if (!c || g.P.sc) return; g.P.sc = { x: c.x, y: c.y + .1, z: c.z, face: c.face, cam: [c.face + .8, .5, 4], out: [c.x, c.y, c.z, c.face], iste: 1, pose: (m) => { m.body.rotation.x = -PI / 2; m.body.position.set(0, .16, .85); } }; g.say(g.P, K.pick(['männid. taevas. rahu', 'siia võiks jäädagi', 'liiv on püksis']), 2.6); g.varu.elu?.lahe?.(15); if (!o.puhkas) { o.puhkas = 1; g.add(30, 'puhkasid männi all'); } } });
      K.tegu({ id: 'lokke', x: 0, z: -.8, y: y(0, -.8), r: 1.4, label: 'Puhu süsi', fn: () => { const g = G(); g.say(g.P, 'PFFF. tuhk näos', 2.2); } });
    }
  });
}
