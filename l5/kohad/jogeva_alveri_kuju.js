// Jõgeva Betti Alveri mälestusmärk "Rotunde": three pale columns in the park, a dark arch over two of them, a black field stone on the third, benches beside it. A quiet place. Frame: the middle of the monument, +z towards Kesk street (east-south-east).
{
  const T = THREE, PI = Math.PI;
  const HELE = 0xd9d5c8, TUME = 0x34363a, KIVI = 0x17181b, KRUUS = 0xb4a890, PUIT = 0x8a6a44, RAUD = 0x2a2c30;
  Koht({
    id: 'jogeva_alveri_kuju', nimi: 'Betti Alveri mälestusmärk', x: 96854, z: 73584, a: 2.0, r: 16, kaugus: 250, etak: [], jata: true, takso: [96887, 73568, 0.39], tapp: [],
    valis(K) {
      const G = () => K.G, o = () => K.o, B = (a, b, c, d, e, f, m, s = false) => K.box(a, b, c, d, e, f, K.mat(m), s), maa = (x, z) => K.G?.W?.ground ? K.G.W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      const silt = (t, w, h, x, y, z, a, so) => { const q = K.silt(t, w, h, so); q.position.set(x, y, z); q.rotation.y = a; };
      { const n = 16, r = 4.2, p = [], at = i => { const u = i / n * PI * 2, x = Math.sin(u) * r, z = Math.cos(u) * r; return [x, maa(x, z) + .04, z]; }; for (let i = 0; i < n; i++) p.push(0, maa(0, 0) + .06, 0, ...at(i), ...at(i + 1)); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); K.mesh(g, K.mat(KRUUS)); }
      const y = maa(0, 0), S = [[-1.15, -.5], [1.15, -.5], [0, 1.1]];
      for (const [x, z] of S) { B(x - .3, y - .5, z - .3, x + .3, y + .18, z + .3, 0x8d8a84, true); K.mesh(new T.CylinderGeometry(.17, .2, 3, 12), K.mat(HELE), x, y + 1.68, z); K.ring(x, z, .24); }
      { const t = K.mesh(new T.TorusGeometry(1.15, .13, 8, 24, PI), K.mat(TUME), 0, y + 3.15, -.5); t.scale.y = .8; }
      B(-.2, y + 3.18, .9, .2, y + 3.28, 1.3, 0xf2e6b0);
      { const s = K.mesh(new T.SphereGeometry(.46, 9, 7), K.mat(KIVI, { flatShading: true }), 0, y + 3.66, 1.1); s.scale.set(1.15, .8, 1); }
      silt('Betti Alver', .5, .14, 0, y + .62, 1.31, 0, { bg: '#d9d5c8', fg: '#2a2a30' });
      for (const [x, z, a] of [[-3, 1.4, PI / 2], [3, 1.4, -PI / 2], [0, -3.2, 0]]) { const by = maa(x, z), s = Math.sin(a), c = Math.cos(a), k = (dx, dz, w, d, y0, y1, m) => K.kastR(x + dx * c + dz * s, z - dx * s + dz * c, a, w, d, by + y0, by + y1, K.mat(m), false);
        k(0, 0, .8, .22, .42, .48, PUIT); k(0, -.25, .8, .03, .55, .95, PUIT); for (const e of [-.68, .68]) k(e, -.04, .04, .24, -.2, .5, RAUD); K.ring(x, z, .3); K.iste(x + s * .05, z + c * .05, a, { h: .5, y: by }); }
      { const bx = -3.1, bz = 2.55, by = maa(bx, bz); B(bx - .02, by + .2, bz - .02, bx + .02, by + 1.1, bz + .02, RAUD); K.mesh(new T.ConeGeometry(.55, .25, 8), K.mat(0xb02a28), bx, by + 1.2, bz); }
      { const lx = .8, lz = 1.8, ly = maa(lx, lz), l = new T.Group(); K.g.add(l); K.lahti?.(l); for (let i = 0; i < 5; i++) { const m = new T.Mesh(new T.SphereGeometry(.07, 7, 5), K.mat(i % 2 ? 0xf0e8f0 : 0xc0304a)); m.position.set(lx + (i - 2) * .11, ly + .12, lz + (i % 2) * .08); l.add(m); } l.visible = !!o().lill;
        K.tegu({ id: 'lill', x: .8, z: 2.6, y: ly, r: 1.1, label: 'Pane lilled maha', on: () => !o().lill, fn() { const g = G(), s = o(); s.lill = 1; l.visible = true; g.add(30, 'viisid luuletajale lilli'); g.say(g.P, 'aitäh luule eest', 2.6); } }); }
      K.tegu({ id: 'kiri', x: -.9, z: 2.3, y, r: 1.1, label: 'Vaata allkirja', fn() { G().say(G().P, K.pick(['tema enda käekiri, kivis', 'ilus käekiri. mul on kole', 'kolm sammast ja üks must kivi', 'kivi püsib õhus. nagu luuletus']), 2.8); } });
      K.tegu({ id: 'kaar', x: 0, z: -1.9, y, r: 1.2, label: 'Seisa vaikselt', fn() { G().say(G().P, K.pick(['...', 'siin võib vait olla', 'tuul käib sammaste vahelt läbi']), 3); } });
      K.tegu({ id: 'vari', x: -2.6, z: 3.1, y: maa(-2.6, 3.1), r: 1, label: 'Uuri punast vihmavarju', fn() { G().say(G().P, K.pick(['keegi jättis luuletaja mälestuseks', 'punane. paistab kaugele', 'vihma ei saja. las olla']), 2.6); } });
    }
  });
}
