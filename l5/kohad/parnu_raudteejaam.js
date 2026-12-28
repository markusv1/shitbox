// Pärnu raudteejaam (Papiniidu): the station place where the big new railway is still awaited: a platform, a short stub of track, a sign, a shelter. Frame: +z south-west, the track on that side.
{
  const T = THREE, PI = Math.PI, OX = -9562, OZ = 117708, A = -PI / 4;
  Koht({
    id: 'parnu_raudteejaam', nimi: 'Pärnu raudteejaam (Papiniidu)', x: OX, z: OZ, a: A, r: 22, kaugus: 250, takso: [-9575, 117682, .1],
    valis(K) {
      const G = () => K.G, o = K.o, g0 = World.ground(OX, OZ), c = Math.cos(A), s = Math.sin(A), y = (x, z) => World.ground(OX + x * c + z * s, OZ - x * s + z * c) - g0;
      let H = 0; for (let x = -11; x <= 11; x += 2) for (let z = -2; z <= 4; z += 2) H = Math.max(H, y(x, z)); H += .25;
      const BET = K.mat(0xb8b4aa), KOL = K.mat(0xe8c020), RAU = K.mat(0x5a4a40), PUU = K.mat(0x6a4a30), SIN = K.mat(0x1f3f6a);
      K.box(-9, -.8, -2, 9, H, 1.6, BET, false); K.box(-9, H, 1.3, 9, H + .012, 1.6, KOL, false); K.pind(-9, -2, 9, 1.6, H);
      for (const [a, b] of [[-11, -9], [9, 11]]) { const q = K.mesh(new T.BoxGeometry(Math.hypot(2, H + .1), .12, 3.6), BET, (a + b) / 2, H / 2 - .1, -.2); q.rotation.z = (a < 0 ? 1 : -1) * Math.atan2(H + .1, 2); K.pind(a, -2, b, 1.6, (x) => H * (a < 0 ? (x + 11) / 2 : (11 - x) / 2)); }
      for (let x = -10.5; x <= 10.5; x += .9) K.box(x - .12, y(x, 2.9) - .1, 1.9, x + .12, y(x, 2.9) + .1, 4, PUU, false);
      for (const z of [2.25, 3.65]) K.box(-11, y(0, z) + .1, z - .04, 11, y(0, z) + .22, z + .04, RAU, false);
      for (const x of [-11.3, 11.3]) { for (const z of [2.25, 3.65]) K.box(x - .1, y(x, z) - .1, z - .1, x + .1, y(x, z) + .7, z + .1, RAU); K.box(x - .12, y(x, 2.9) + .55, 2, x + .12, y(x, 2.9) + .75, 3.9, K.mat(0xb03028), false); }
      // shelter and station sign
      for (const x of [-5, -1]) K.box(x - .07, H, -1.85, x + .07, H + 2.5, -1.71, SIN); K.box(-5.4, H + 2.5, -2.1, -.6, H + 2.62, -.4, SIN, false); K.box(-5, H + .3, -1.9, -1, H + 2, -1.84, K.mat(0xa8c8d8, { transparent: true, opacity: .4 }), false);
      const silt = (q, x, yy, z, w, h) => { const m = K.silt(q, w, h, { bg: '#1f3f6a' }); m.position.set(x, yy, z); K.g.add(m); const n = K.silt(q, w, h, { bg: '#1f3f6a' }); n.position.set(x, yy, z - .02); n.rotation.y = PI; K.g.add(n); };
      for (const x of [2.2, 5.8]) K.box(x - .06, H, -.96, x + .06, H + 2.6, -.84, SIN); silt('PÄRNU\nPAPINIIDU', 4, H + 2.3, -.82, 3.4, 1);
      silt('uus raudtee: kõnni 900 m', -3, H + 2.2, -.38, 3.6, .45);
      K.asi('pink', -3, -1.2, 0, { y: H }); K.iste(-3, -1.2, 0, { h: .45, y: H });
      const oot = K.inimene({ x: 1, z: -.6, y: H, a: .2, nimi: 'ootaja Elmar', pose: 'seisab', jutt: ['rong tuleb. kohe', 'ootan 2018. aastast', 'rahvas räägib, et uus jaam on seal eemal. valetavad', 'Riiga saab ühe tunniga. kunagi', 'vend läks uude jaama. mina olen truu'], look: { top: 0x5a5048, hair: 0xd0d0d0, age: 72 } });
      K.asi('kohver', 1.7, -.5, .3, { y: H });
      K.tegu({ id: 'rong', x: 7, z: .6, y: H, r: 1.8, label: 'Vaata, kas rong tuleb', fn: () => { const g = G(), n = o.n = (o.n || 0) + 1; g.say(g.P, ['ei tule', 'ikka ei tule', 'seal on... ei, vares'][(n - 1) % 3], 2.2); if (n == 3) { g.say(oot, 'tere tulemast klubisse', 2.6); g.add(60, 'ootasid rongi'); } } });
      K.tegu({ id: 'tuut', x: -8, z: .4, y: H, r: 1.6, label: 'Tee rongi häält', fn: () => { const g = G(); g.say(g.P, 'TUUT TUUT', 1.8); g.hiljem?.(1.8, () => g.say(oot, 'KUS?! kus ta on?!', 2.4)); } });
    }
  });
}
