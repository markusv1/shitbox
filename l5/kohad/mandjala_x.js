// Mändjala rand: the long sand beach under the pines: a tent to put up and sleep in, the sea to swim in. Frame: the sand, +z out to the sea.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X = -140497, Z = 134423, A = .74, MERI = 0;
  Koht({
    id: 'mandjala_x', nimi: 'Mändjala rand', x: X, z: Z, a: A, r: 45, kaugus: 420, takso: [-140535, 134385, A], tapp: [],
    valis(K) {
      const G = () => K.G, W = K.G?.W, o = K.o, y0 = W ? W.ground(X, Z) : 1, maa = (x, z) => W ? W.ground(...K.linna(x, z)) - y0 : 0, c = K.mat, B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(col), s);
      const silt = K.silt('MÄNDJALA RAND', 2.2, .55, { bg: '#2f6a8a', fg: '#fff6e0' }); silt.position.set(3, maa(3, -8) + 1.7, -8.08); silt.rotation.y = PI; K.g.add(silt); for (const x of [2.1, 3.9]) B(x - .06, maa(x, -8) - .4, -8.06, x + .06, maa(x, -8) + 1.9, -7.96, 0x7a5a38, true);
      // the changing cabin, a bench, towels and a ball
      { const x = 8, z = -2, h = maa(x, z); for (const s of [-1, 1]) B(x + s * .9 - .04, h + .3, z - .9, x + s * .9 + .04, h + 2, z + .9, 0x3a7aa0, true); B(x - .9, h + .3, z - .95, x + .9, h + 2, z - .87, 0x3a7aa0, true); for (const u of [-.9, .9]) for (const v of [-.9, .9]) B(x + u - .05, h - .3, z + v - .05, x + u + .05, h + 2.1, z + v + .05, 0x6a4a2c); }
      { const h = maa(-6, 1); B(-7, h + .4, .8, -5, h + .47, 1.25, 0x9a7448, true); for (const x of [-6.8, -5.25]) B(x, h - .3, .9, x + .08, h + .4, 1.15, 0x6a4a2c); K.iste(-6, 1.05, 0, { h: .47, y: h }); }
      for (const [x, z, col] of [[1.5, 4, 0xd8442a], [3.2, 4.5, 0xf0c030]]) B(x - .45, maa(x, z) - .02, z - .9, x + .45, maa(x, z) + .04, z + .9, col);
      K.mesh(new T.SphereGeometry(.18, 10, 8), c(0x2a9a8a), -1, maa(-1, 3) + .18, 3);
      // the tent: folded in its bag until somebody puts it up
      const tx = -5, tz = -6, th = maa(tx, tz), kott = K.lahti(new T.Mesh(new T.CylinderGeometry(.2, .2, .9, 8), c(0x3a6a3a))); kott.rotation.z = H2; kott.position.set(tx, th + .2, tz); K.g.add(kott);
      const telk = K.lahti(new T.Group()); telk.position.set(tx, th, tz); K.g.add(telk);
      { const nurk = (p, col) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p.flat(), 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Array(p.length * 2).fill(0), 2)); g.computeVertexNormals(); telk.add(new T.Mesh(g, c(col, { side: T.DoubleSide }))); };
        for (const s of [-1, 1]) nurk([[s * 1.1, .02, -1.2], [s * 1.1, .02, 1.2], [0, 1.35, 1.2], [s * 1.1, .02, -1.2], [0, 1.35, 1.2], [0, 1.35, -1.2]], s < 0 ? 0x4a8a4a : 0x3f7a42); nurk([[-1.1, .02, -1.2], [1.1, .02, -1.2], [0, 1.35, -1.2]], 0x346a38); nurk([[-1.1, .03, -1.2], [1.1, .03, -1.2], [1.1, .03, 1.2], [-1.1, .03, -1.2], [1.1, .03, 1.2], [-1.1, .03, 1.2]], 0x55604a); }
      const paika = () => { telk.visible = !!o.telk; kott.visible = !o.telk; }; paika();
      K.takista(tx - .5, th - .5, tz - 1.2, tx + .5, th + .5, tz - .7);
      K.tegu({ id: 'telk', x: tx, z: tz + 2, y: th, r: 1.5, label: 'Pane telk püsti', on: () => !o.telk, fn: () => { const g = G(); g.say(g.P, 'kus see kolmas vai on', 2.2); g.fx('swing'); g.hiljem(2.2, () => { o.telk = 1; paika(); g.fx('pick'); g.say(g.P, K.pick(['püsti. enam-vähem', 'viltu, aga oma', 'üks vai jäi üle']), 2.4); g.add(50, 'panid telgi püsti'); }); } });
      let uni = null, uju = null, faas = 0;
      const valja = q => { const g = G(); if (q && g.P.sc === q) { g.P.sc = null; g.P.p.set(...q.out.slice(0, 3)); g.P.face = q.out[3]; g.P.v.set(0, 0, 0); } };
      const valjas = (x, z) => { const q = G().koht(K, x, z, 0, maa(x, z)); return [q.x, q.y, q.z, q.face]; };
      K.tegu({ id: 'maga', x: tx, z: tz + 2, y: th, r: 1.5, label: 'Maga telgis', on: () => !!o.telk && !G().P.sc, fn: () => { const g = G(), q = g.koht(K, tx, tz, 0, th + .06);
        uni = g.P.sc = { ...q, pose: m => { m.body.rotation.x = -H2; m.body.position.set(0, .16, .85); }, cam: [q.face + PI - .6, .5, 4], eye: .4, out: valjas(tx, tz + 2) }; g.say(g.P, K.pick(['käbi on selja all', 'meri kohiseb. või naaber', 'krrr']), 2.4);
        g.hiljem(4, () => { if (!uni || g.P.sc !== uni) return; g.kell = 7; g.S.drunk = 0; g.varu.elu?.ravi(60); g.varu.elu?.lahe(50); g.toast('hommik rannas'); if (!o.uni) { o.uni = 1; g.add(70, 'magasid Mändjalas telgis'); } }); } });
      K.tegu({ id: 'telgist', x: tx, z: tz, y: th, r: 8, sc: 1, label: 'Roni telgist välja', on: () => !!uni && G().P.sc === uni, fn: () => { valja(uni); uni = null; } });
      // the posts that mark the swimming water
      for (const x of [-11, 11]) { B(x - .07, -2.4 - y0, 23.9, x + .07, 1.1 - y0, 24.1, 0x6a4a2c, true); B(x - .12, 1.1 - y0, 23.85, x + .12, 1.4 - y0, 24.15, 0xd8442a); }
      // swimming: walk in at the water's edge
      const UJU = (m, t) => { m.body.rotation.x = 1.3; m.body.position.set(0, .2, -.8); const k = Math.sin(t * 3.5); m.armL?.rotation.set(-2.5 + k * .9, 0, .3); m.armR?.rotation.set(-2.5 - k * .9, 0, -.3); m.legL?.rotation.set(k * .3, 0, 0); m.legR?.rotation.set(-k * .3, 0, 0); };
      K.tegu({ id: 'uju', x: 0, z: 17, y: maa(0, 17), r: 4, label: 'Mine ujuma', on: () => !G().P.sc, fn: () => { const g = G(), q = g.koht(K, 0, 34, H2, 0); faas = 0; q.y = MERI - .3;
        uju = g.P.sc = { ...q, pose: UJU, cam: [K.raam.a + PI - .5, .4, 5], eye: .7, out: valjas(0, 17) }; g.fx('splash'); g.say(g.P, K.pick(['KÜLM', 'põlvini veel kilomeeter', 'meri on soe, kui valetada']), 2.4); g.varu.elu?.lahe(20); g.S.drunk = Math.max(0, (g.S.drunk || 0) - 20); if (!o.uju) { o.uju = 1; g.add(80, 'ujusid Mändjalas'); } } });
      K.tick(dt => { if (!uju || G().P.sc !== uju) return; faas += dt * .4; const q = G().koht(K, Math.sin(faas) * 5, 34 + (1 - Math.cos(faas)) * 2, faas + H2, 0); uju.x = q.x; uju.z = q.z; uju.face = K.raam.a + H2 - faas; });
      K.tegu({ id: 'veest', x: 0, z: 34, r: 14, sc: 1, label: 'Tule veest välja', on: () => !!uju && G().P.sc === uju, fn: () => { valja(uju); uju = null; G().say(G().P, 'brrr. rätik, ruttu', 2.2); } });
      K.tegu({ id: 'liiv', x: -1, z: 5, y: maa(-1, 5), r: 1.6, label: 'Ehita liivaloss', on: () => !G().P.sc && !o.loss, fn: () => { o.loss = 1; loss(); G().fx('pick'); G().say(G().P, 'torn on viltu nagu meie elu', 2.4); G().add(30, 'ehitasid liivalossi'); } });
      const loss = () => { const g = K.lahti(new T.Group()); g.position.set(-1, maa(-1, 4), 4); K.g.add(g); for (const [x, z, h] of [[0, 0, .5], [-.35, -.3, .32], [.35, -.3, .32], [-.35, .3, .32], [.35, .3, .32]]) { const a = new T.Mesh(new T.CylinderGeometry(.13, .17, h, 8), c(0xd9c48c)), b = new T.Mesh(new T.ConeGeometry(.15, .18, 8), c(0xc8b07a)); a.position.set(x, h / 2, z); b.position.set(x, h + .09, z); g.add(a, b); } }; if (o.loss) loss();
      K.inimene({ x: 5, z: 3, y: maa(5, 3), a: -.3, pose: 'seisab', nimi: 'suvitaja Ülle', look: { age: 47, female: 1, hair: 0xd8b060, top: 0xe06a8a }, jutt: ['kümme kilomeetrit liiva, vali koht', 'männikäbi on siin valuuta', 'vesi on madal, mine aga kaugele', 'päike on. kuskil'] });
    }
  });
}
