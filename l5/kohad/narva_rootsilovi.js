// Narva, the Swedish lion on the bank above the river: a bronze lion with a paw on a ball, on a granite pedestal with "SVECIA MEMOR" and "MDCC"; one takes a picture from behind it. Frame: +x east, the lion looks west.
{
  const PI = Math.PI;
  Koht({
    id: 'narva_rootsilovi', nimi: 'Rootsi lõvi', x: 196662, z: -1130, a: 0, r: 14, kaugus: 250, etak: [], jata: true, takso: [196678, -1115.6, 0],
    valis(K) {
      const T = K.T, G = () => K.G, o = K.o, y0 = World.ground(196662, -1130), h = (x, z) => World.ground(196662 + x, -1130 + z) - y0;
      const PR = K.mat(0x4f6e62), PT = K.mat(0x3c554c), GR = K.mat(0x9a8e88), GT = K.mat(0x776c68);
      K.box(-2.1, -1, -1.5, 2.1, .25, 1.5, GT); K.box(-1.6, .25, -1.05, 1.6, .5, 1.05, GR, false); K.box(-1.2, .5, -.7, 1.2, 2.5, .7, GR); K.box(-1.4, 2.5, -.9, 1.4, 2.75, .9, GT, false);
      const osa = (g, m, x, y, z, sx = 1, sy = 1, sz = 1, rz = 0) => { const q = K.mesh(g, m, x, y, z); q.scale.set(sx, sy, sz); q.rotation.z = rz; return q; };
      const pall = r => new T.SphereGeometry(r, 9, 7), jalg = (r, l) => new T.CylinderGeometry(r, r * .8, l, 7);
      osa(pall(.42), PR, .25, 3.45, 0, 1.75, 1, .95); osa(pall(.46), PR, -.3, 3.55, 0, 1, 1.15, 1); osa(pall(.4), PR, .8, 3.35, 0, 1, 1.05, 1.05);
      osa(new T.DodecahedronGeometry(.5, 1), PT, -.68, 3.98, 0, .9, 1.1, 1); osa(pall(.27), PR, -1, 4.08, 0); osa(new T.BoxGeometry(.28, .2, .24), PR, -1.26, 3.98, 0); osa(new T.BoxGeometry(.05, .07, .14), PT, -1.42, 4.04, 0);
      for (const s of [-1, 1]) { osa(pall(.09), PT, -.9, 4.4, s * .22); osa(jalg(.13, .75), PR, -.55, 3.12, s * .25); osa(jalg(.13, .6), PR, .85, 3.05, s * .3, 1, 1, 1, -.3); osa(new T.BoxGeometry(.34, .13, .22), PR, .66, 2.82, s * .3); }
      osa(new T.BoxGeometry(.34, .13, .22), PR, -.66, 2.82, .25); osa(pall(.2), PT, -.82, 2.95, -.25); osa(new T.BoxGeometry(.3, .12, .2), PR, -.8, 3.17, -.25);
      K.mesh(new T.TubeGeometry(new T.CatmullRomCurve3([[1.1, 3.4, 0], [1.45, 3.1, .1], [1.35, 2.82, .45], [.7, 2.82, .6]].map(p => new T.Vector3(...p))), 12, .06, 6, false), PR, 0, 0, 0); osa(pall(.13), PT, .66, 2.84, .6);
      for (const [a, z] of [[0, .71], [PI, -.71]]) { const s = K.silt('SVECIA MEMOR', 2, .4, { bg: '#776c68', fg: '#e8d8a0' }); s.position.set(0, 1.75, z); s.rotation.y = a; K.g.add(s); const n = K.silt('MDCC', 1, .34, { bg: '#776c68', fg: '#e8d8a0' }); n.position.set(0, 1.25, z); n.rotation.y = a; K.g.add(n); }
      for (const [x, z] of [[-3.5, -3], [-3.5, 3], [3.5, -3.4]]) { const y = h(x, z); K.box(x - .06, y - .3, z - .06, x + .06, y + .8, z + .06, K.mat(0x2c3038)); }
      const I = window.IDA; I.valvur(K);
      const turist = K.inimene({ x: -3.2, z: 1.8, y: h(-3.2, 1.8), a: PI / 2, nimi: 'turist Pekka', pose: 'seisab', jutt: ['lõvi on pronksist, ära sõida', 'Stockholmis on suurem vend', 'saba poolt on ka ilus', 'ta vaatab läände, rahulikult'], look: { top: 0x2a6a9a, hair: 0xc8a860, age: 50 } });
      K.tegu({ id: 'pilt', x: 2.6, z: 0, y: h(2.6, 0), r: 1.5, label: 'Poseeri lõvi taga', fn: () => { const g = G(); if (!I.hoia(K, { x: 2.3, z: 0, y: h(2.3, 0), a: PI / 2, sek: 6, kylg: 0, kalle: .02, kaugus: 5.2, out: [2.8, 0, PI / 2, h(2.8, 0)], pose: m => { m.armR?.rotation.set(-1.5, 0, -.3); m.armL?.rotation.set(-.2, 0, .5); }, lopp: () => { g.say(g.P, K.pick(['saba jäi pähe', 'lõvi tagumik, klassika', 'see läheb profiilipildiks']), 2.6); if (!o.pilt) { o.pilt = 1; g.add(120, 'said pildi lõvi tagant'); } } })) return; g.say(turist, 'naerata. üks kaks kolm', 2.4); g.hiljem?.(2.6, () => g.toast('KLÕPS')); } });
      K.tegu({ id: 'kiri', x: 0, z: 2.2, y: h(0, 2.2), r: 1.4, label: 'Loe kirja', fn: () => { const g = G(); g.say(g.P, K.pick(['MDCC on aasta 1700', 'Rootsi mäletab, ilus', 'siin võitis Karl lahingu']), 2.4); } });
    }
  });
}
