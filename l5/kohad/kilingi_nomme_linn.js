// Kilingi-Nõmme market square: cobbles, a bun stall, a pump, benches and a signpost towards the Latvian border. Frame: the middle of the square, +z the road (east).
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const sai = K => () => { const g = new T.Group(), m = World.mesh(new T.SphereGeometry(.11, 10, 7), K.mat(0xd89a44), 0, .05, 0, g); m.scale.y = .65; World.mesh(new T.TorusGeometry(.05, .015, 5, 10), K.mat(0x6a3a1c), 0, .12, 0, g).rotation.x = H2; return g; };
  Koht({
    id: 'kilingi_nomme_linn', nimi: 'Kilingi-Nõmme turuplats', x: 14534, z: 142266, a: H2, r: 14, kaugus: 250, takso: [14547, 142262, -H2],
    valis(K) {
      const y = LAAS_E.maa(K);
      for (let i = -5; i < 5; i++) for (let j = -5; j < 5; j++) { const x = i * 1.6, z = j * 1.6, p = [[x, z + 1.6], [x + 1.6, z + 1.6], [x + 1.6, z], [x, z]].map(([a, b]) => [a, y(a, b) + .05, b]), g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([0, 1, 2, 0, 2, 3].flatMap(n => p[n]), 3)); g.setAttribute('uv', new T.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1], 2)); g.computeVertexNormals(); K.mesh(g, K.mat([0x9a968e, 0x8c887f, 0xa39e94][(i * i + j * 3 + 30) % 3])); }
      const lx = -3, lz = -4, ly = y(lx, lz); K.asi('laas_lett', lx, lz, 0, { y: ly, col: 0x3a6a8a });
      for (let i = 0; i < 8; i++) { const m = K.mesh(new T.SphereGeometry(.11, 8, 6), K.mat(0xd89a44), lx - .85 + i * .24, ly + 1.03, lz + .1 - (i % 2) * .22); m.scale.y = .65; }
      const t = K.inimene({ x: lx, z: lz - .8, a: 0, y: ly, nimi: 'saiamüüja Ülle', pose: 'seisab', jutt: ['kaneeliga. teisi ei ole', 'Läti on seal all. seal on odavam, aga sai on siin', 'turg on väike, jutt on suur', 'kirik on siit kagus, järve ääres'], look: { top: 0xf0e8d8, hair: 0x7a5432, age: 50 } });
      K.tegu({ id: 'sai', x: lx, z: lz + 1.2, y: ly, r: 1.4, label: 'Osta saiake (1 €)', fn: () => LAAS_E.ost(K, 'kilingi_sai', 'kaneelisai', 1, sai(K), t, { sook: 1, t: 'veel soe. ära pillu' }) });
      K.asi('laas_lett', 3.5, -4, 0, { y: y(3.5, -4), col: 0x4a7a3a });
      for (let i = 0; i < 24; i++) K.mesh(new T.SphereGeometry(.09, 7, 5), K.mat([0xc8302a, 0xe0a020, 0x6a9a30][i % 3]), 2.7 + (i % 8) * .23, y(3.5, -4) + 1.05, -4.2 + (i >> 3) * .2);
      // the pump in the middle
      const py = y(0, 0); K.mesh(K.cyl(.7, .75, .35, 12), K.mat(0x8a867e), 0, py + .17, 0); K.mesh(K.cyl(.12, .16, 1.3, 8), K.mat(0x2e4a3a), 0, py + .9, 0); K.box(-.05, py + 1.25, 0, .05, py + 1.35, .5, K.mat(0x2e4a3a), false); K.box(-.04, py + 1.5, -.55, .04, py + 1.58, 0, K.mat(0x2e4a3a), false); K.ring(0, 0, .75, py - 1, py + 1.6);
      K.tegu({ id: 'pump', x: 0, z: 1.4, y: py, r: 1.1, label: 'Pumpa vett', fn: () => { const g = K.G; g.fx('splash'); g.say(g.P, K.pick(['külm vesi. pea selgeks', 'ainult vesi. petukaup', 'kingad märjad']), 2.4); } });
      for (const x of [-5, 5]) { const by = y(x, 1), a = x < 0 ? H2 : -H2; K.box(x - .25, by + .42, 0, x + .25, by + .5, 2, K.mat(0x7a5432), false); K.box(x + Math.sign(x) * .2, by + .6, 0, x + Math.sign(x) * .28, by + 1, 2, K.mat(0x7a5432), false); for (const z of [.1, 1.9]) K.box(x - .2, by, z - .05, x + .2, by + .42, z + .05, K.mat(0x333333), false); K.takista(x - .25, by - 1, 0, x + .3, by + .5, 2); K.iste(x, 1, a, { h: .5, y: by }); }
      LAAS_E.silt(K, 'TURUPLATS', 0, y(0, 6), 6, 0);
      LAAS_E.silt(K, '← LÄTI PIIR', -6, y(-6, 5), 5, 0, 2);
      K.inimene({ x: 3, z: -2, a: -.6, y: y(3, -2), nimi: 'turumees Aadu', pose: 'seisab', jutt: ['õunad oma aiast. enamus', 'maitsta võib, joosta ei või', 'lätlane käib siin, mina käin Lätis. keegi ei võida'], look: { top: 0x4a5a3a, hair: 0x888888, age: 64 } });
    }
  });
}
