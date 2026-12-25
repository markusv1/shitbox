// Kunda harbour seen from the end of the public beach: a plank deck with binoculars and a bench, the tall cement silos behind the port fence and a ship going slowly on the sea. Frame: the deck, +x east towards the port, -z out to sea.
{
  const T = THREE, PI = Math.PI;
  const silt = (K, t, w, h, x, y, z, ry, o) => { const m = K.silt(t, w, h, o); m.position.set(x, y, z); m.rotation.y = ry || 0; return m; };
  const SILOD = [[85, -90], [85, -72], [85, -54]];
  Koht({
    id: 'kunda_sadam', nimi: 'Kunda sadam', x: 101815, z: -12895, a: 0, r: 45, kaugus: 420, takso: [101803, -12815, -1.2],
    valis(K) {
      const G = () => K.G, maa = (x, z) => G()?.W?.ground ? G().W.ground(...K.linna(x, z)) - K.g.position.y : 0, M = c => K.mat(c), o = K.o;
      const y = Math.max(maa(-4, -3), maa(4, -3), maa(-4, 3), maa(4, 3), maa(0, 0)) + .12;
      for (let i = 0; i < 16; i++) K.box(-4 + i * .5, y - .12, -3, -3.52 + i * .5, y, 3, M(i % 2 ? 0x9a7a52 : 0x8a6c48), false); K.pind(-4, -3, 4, 3, y);
      for (const x of [-3.9, -1.3, 1.3, 3.9]) for (const z of [-2.9, 2.9]) K.box(x - .1, y - 1.4, z - .1, x + .1, y - .1, z + .1, M(0x5a4432), false);
      // rail on the sea side and the sides, open towards land
      for (const [x0, z0, x1, z1] of [[-4, -3, 4, -2.9], [-4, -3, -3.9, 1], [3.9, -3, 4, 1]]) { K.box(x0, y + .95, z0, x1, y + 1.05, z1, M(0x5a4432), false); K.takista(x0, y, z0, x1, y + 1.05, z1); const dx = x1 - x0, dz = z1 - z0, n = Math.round(Math.max(dx, dz) / 1.3); for (let i = 0; i <= n; i++) K.box(x0 + (dx - .1) * i / n * (dx > 1), y, z0 + (dz - .1) * i / n * (dz > 1), x0 + (dx - .1) * i / n * (dx > 1) + .1, y + .95, z0 + (dz - .1) * i / n * (dz > 1) + .1, M(0x5a4432), false); }
      // coin binoculars
      K.box(1.95, y, -2.45, 2.15, y + 1.1, -2.25, M(0x3a3a3c), false); K.box(1.75, y + 1.1, -2.6, 2.35, y + 1.4, -2.15, M(0x1e5a8a), false); for (const x of [1.82, 2.12]) K.box(x, y + 1.18, -2.72, x + .16, y + 1.33, -2.6, M(0x1a1a1c), false); K.takista(1.75, y, -2.6, 2.35, y + 1.4, -2.15);
      K.tegu({ id: 'binokkel', x: 2, z: -1.3, y, r: 1.3, label: 'Vaata laevu', fn: () => { const g = G(); const n = o.laevad = (o.laevad || 0) + 1; g.say(g.P, ['klinkrilaev. haigutab', 'see on Rootsist, sinine', 'kapten sööb võileiba', 'kajakas istub objektiivil', 'laev nimega KUNDA KUNN'][(n - 1) % 5], 2.8); if (n == 3) g.add(50, 'lugesid laevu'); } });
      K.box(-3, y + .4, -1.9, -.8, y + .48, -1.4, M(0x2a6a5a), false); K.box(-3, y + .55, -1.4, -.8, y + .95, -1.32, M(0x2a6a5a), false); for (const x of [-2.9, -1]) K.box(x, y, -1.85, x + .1, y + .4, -1.4, M(0x2a2a2c), false); K.takista(-3, y, -1.9, -.8, y + .46, -1.32); K.iste(-1.9, -1.6, PI, { h: .48, y });
      { const h = maa(6, 2); K.box(5.5, h, 1.95, 5.6, h + 1.7, 2.05, M(0x3a3a3c), false); K.box(7.4, h, 1.95, 7.5, h + 1.7, 2.05, M(0x3a3a3c), false); K.box(5.4, h + .8, 1.93, 7.6, h + 1.9, 2.07, M(0xe8e4d8), false); silt(K, 'KUNDA SADAM\nrand lahti, kai kinni', 2.1, 1, 6.5, h + 1.35, 2.08, 0, { bg: '#e8e4d8', fg: '#1e3a5a' }); K.takista(5.4, h, 1.9, 7.6, h + 1.9, 2.1); }
      K.inimene({ x: -2.6, z: 1.2, y, a: PI - .5, nimi: 'kalamees Valdur', pose: 'seisab', jutt: ['silod olid enne mind', 'kala ei näkka, laev segab', 'vanasti oli kõik tolmune, kala ka', 'kaile ei lasta, ja õige kah'], look: { age: 62, hair: 0xa8a8a0, top: 0x4a5a32, beard: true } });
      // silos behind the fence
      for (const [x, z] of SILOD) { const h = maa(x, z); K.mesh(new T.CylinderGeometry(7, 7, 31, 14), M(0xc4c2ba), x, h + 15, z); K.mesh(new T.ConeGeometry(7.3, 3, 14), M(0x8a8a88), x, h + 32, z); for (const q of [8, 18, 28]) K.mesh(new T.CylinderGeometry(7.1, 7.1, .5, 14), M(0x9a988e), x, h + q, z); K.ring(x, z, 7, h - 2, h + 31); }
      { const h = maa(85, -72); K.box(83.5, h + 33, -94, 86.5, h + 35.5, -50, M(0x55606a), false); K.box(76, h, -74, 78.5, h + 40, -71, M(0x8a8e92), false); K.box(76, h + 36, -74, 85, h + 39, -71, M(0x8a8e92), false); K.takista(76, h - 2, -74, 78.5, h + 10, -71); }
      // the ship out on the sea
      const laev = new T.Group(), osa = (w, h, d, c, x, y, z) => { const q = K.mesh(new T.BoxGeometry(w, h, d), M(c), x, y, z); laev.add(q); };
      osa(34, 3.4, 8, 0x8a2a24, 0, 1.2, 0); osa(34.4, .8, 8.4, 0x22262c, 0, 3.2, 0); osa(6, 5, 6.4, 0xe8e8e4, -12, 6, 0); osa(6.4, .8, 7, 0x2a4a6a, -12, 7.6, 0); osa(1.6, 3, 1.6, 0x222222, -13, 10, 0); for (const x of [-3, 4, 11]) osa(5, 1.2, 6, 0x5a6a52, x, 4.1, 0); const nina = K.mesh(new T.ConeGeometry(4, 6, 4).rotateZ(-PI / 2).rotateX(PI / 4), M(0x8a2a24), 19.9, 1.4, 0); laev.add(nina);
      const meri = -K.g.position.y; laev.position.set(-40, meri, -190); K.g.add(laev); K.lahti(laev); K.tick((dt, t) => { const u = (t * 1.2) % 440; laev.position.x = u < 220 ? u - 150 : 290 - u; laev.rotation.y = u < 220 ? 0 : PI; laev.position.y = meri + Math.sin(t * .8) * .15; });
    }, tapp: []
  });
}
