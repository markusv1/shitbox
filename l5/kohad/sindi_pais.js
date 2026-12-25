// Sindi: the rapids in the Pärnu river where the dam by the cloth mill was pulled down, with a piece of the old pier on the bank, a dugout to shoot the rapids and a place to fish. Frame: on the south bank, +z out over the river, +x downstream.
{
  const T = THREE, PI = Math.PI, BE = 0x9a968c, PU = 0x7a5a38, TU = 0x3a2c20;
  Koht({
    id: 'sindi_pais', nimi: 'Sindi kärestik', x: -3760, z: 113358, a: PI, r: 90, kaugus: 500, etak: [], takso: [-3760, 113382, -PI / 2],
    valis(K) {
      const G = () => K.G, o = K.o, V = LAAS_V, W = K.G?.W || World, Y = K.g.position.y, maa = (x, z) => W.ground(...K.linna(x, z)) - Y, vesi = (x, z) => W.vesi?.(...K.linna(x, z)), mat = c => K.mat(c), B = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, mat(c), s);
      const vy = (x, z) => { const v = vesi(x, z); return v == null ? -2.4 : v - Y; };
      // boulders and white water in rows across the river, a lane left for the boat
      const vaht = [0, 1, 2].map(() => { const g = new T.Group(); K.g.add(g); K.lahti(g); return g; }), vm = K.mat(0xf0f6f8, { emissive: 0x5a666a }), vp = [[], [], []];
      let s = 17; const r = () => (s = s * 16807 % 2147483647) / 2147483647, kg = [0, 1, 2].map(i => new T.DodecahedronGeometry(.8 + i * .45).scale(1.2, .65, 1)), fg = new T.IcosahedronGeometry(.3, 0).scale(1.6, .28, .7).toNonIndexed().attributes.position.array;
      for (let i = 0; i < 9; i++) for (let j = 0; j < 9; j++) {
        const x = -40 + i * 10 + (r() - .5) * 4, z = 24 + j * 10 + (i % 2) * 4 + (r() - .5) * 4, k = r() * 3 | 0; if (vesi(x, z) == null) continue; const y = vy(x, z);
        const m = K.mesh(kg[k], mat([0x6e6a62, 0x85807a, 0x57544e][(i + j) % 3]), x, y + .05, z); m.rotation.y = r() * 6;
        for (let n = 0; n < 4; n++) { const fx = x + 1 + k * .5 + n * .55 + r() * .4, fz = z + (r() - .5) * 1.8, p = vp[(n + i) % 3]; for (let q = 0; q < fg.length; q += 3) p.push(fg[q] + fx, fg[q + 1] + y + .05, fg[q + 2] + fz); }
      }
      vp.forEach((p, i) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.computeVertexNormals(); vaht[i].add(new T.Mesh(g, vm)); });
      // what is left of the dam: a concrete pier with a board, the bank paved by the water
      { const y = maa(-9, -3); B(-11, y - 2, -5, -8.6, y + 1.9, -1.6, BE, true); B(-11.2, y + 1.9, -5.2, -8.4, y + 2.1, -1.4, 0x7e7a72); for (const x of [-10.4, -9.6]) B(x, y + 2.1, -3.4, x + .08, y + 2.7, -3.32, 0x6a3a24);
        const q = K.silt('SINDI PAIS 1834–2018\nnüüd saavad kalad läbi', 2.3, .8, { bg: '#2c3a44', fg: '#f0ead8' }); q.position.set(-9.8, y + 1.25, -5.02); q.rotation.y = PI; K.g.add(q);
        K.tegu({ id: 'tahvel', x: -9.8, z: -6.1, y: maa(-9.8, -6.1), r: 1.6, label: 'Loe tahvlit', fn: () => { G().say(G().P, K.pick(['kaua seisis ees, nüüd voolab', 'lõhe ütles aitäh', 'vabrik jäi, pais läks']), 2.8); if (!o.tahvel) { o.tahvel = 1; G().add(40, 'uurisid Sindi paisu lugu'); } } }); }
      for (let x = -14; x <= 16; x += 1.3) { const z = 4 + (r() - .5) * 2.5, m = K.mesh(kg[0], mat(0x8a857c), x, maa(x, z) - .1, z); m.scale.setScalar(.35 + r() * .3); }
      for (const x of [13, -3]) V.pink(K, x, -4, 0, maa(x, -4));
      { const y = maa(6, -6); B(5.9, y, -6.1, 6.1, y + 2.4, -5.9, TU, true); const q = K.silt('SINDI KÄRESTIK', 2.4, .6, { bg: '#1f4a6a', fg: '#ffffff' }); q.position.set(6, y + 2.6, -6); q.rotation.y = PI; K.g.add(q); }
      // the boat and the run down the rapids
      let kz = 9; while (kz < 30 && vesi(2, kz) == null) kz += .5; kz += 1.2;
      const d = K.asi('laas_haabjas', 2, kz, PI / 2, { y: vy(2, kz) }); K.lahti(d.g);
      let sz = kz - 2.4; while (sz > -4 && vesi(2, sz) != null) sz -= .4;
      const soida = V.soit(K, { g: d.g, koju: [2, kz, PI / 2], tee: [[2, kz], [-14, kz + 5], [-30, 29], [-25, 48], [-10, 40], [4, 55], [18, 39], [32, 52], [44, 34], [30, 19], [14, kz + 3], [2, kz]], vee: vy, out: [2, sz, maa(2, sz)], kiirus: 5, lopp: () => { G().say(G().P, K.pick(['PÜKSID MÄRJAD', 'veel! veel!', 'ma ei karjunud. see oli lind']), 2.6); if (!o.soit) { o.soit = 1; G().add(200, 'sõitsid Sindi kärestikust alla'); } } });
      const inst = K.inimene({ x: 5.5, z: sz - 1, y: maa(5.5, sz - 1), a: -.5, nimi: 'kanuumees Priit', pose: 'seisab', jutt: ['enne oli siin betoonsein', 'vest selga, ego kaldale', 'kivi ees? aeruta kõvemini', 'slaalomimehed käivad siin trennis', 'kalad ujuvad nüüd Türini välja'], look: { top: 0xd8622a, hair: 0x5a3a22, age: 31 } });
      K.tegu({ id: 'paat', x: 2, z: sz - .5, y: maa(2, sz - .5), r: 2, label: 'Lase kärestikust alla', on: () => !G().P.sc, fn: () => { if (soida()) { G().say(inst, 'hoia keskele. või kuhu iganes', 2.6); G().varu.helid?.mangi('vile', G().P.p.x, G().P.p.z, .3); } } });
      // fishing from the bank
      let oz = 9; while (oz > -4 && vesi(11, oz) != null) oz -= .4; const oy = maa(11, oz), oh = vy(11, oz + 6);
      B(11.9, oy - .3, oz - .5, 12.4, oy + .3, oz, 0x5a7a9a);
      let kz2 = 9; while (kz2 > -4 && vesi(14.5, kz2) != null) kz2 -= .4; kz2 -= .5;
      const kalur = K.inimene({ x: 14.5, z: kz2, y: maa(14.5, kz2), a: 0, nimi: 'kalamees Kalle', pose: 'seisab', jutt: ['vimb tuleb, kui ei räägi', 'lõhe hüppas. sa ei näinud', 'enne paisu lammutamist oli siin vaikne', 'ma ei maga, ma õngitsen'], look: { top: 0x4a5a3a, hair: 0x9a9a92, age: 67, hat: 1 } });
      const ritv = new T.Group(); ritv.visible = false; K.g.add(ritv); K.lahti(ritv);
      { const a = new T.Vector3(11, oy + 1.1, oz + .4), b = new T.Vector3(11, oy + 2.4, oz + 3), c = new T.Vector3(11, oh + .05, oz + 6), joon = (p, q, r, col) => { const L = p.distanceTo(q), m = new T.Mesh(new T.CylinderGeometry(r, r, L, 4), mat(col)); m.position.copy(p).add(q).multiplyScalar(.5); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), q.clone().sub(p).normalize()); ritv.add(m); }; joon(a, b, .03, PU); joon(b, c, .008, 0xd8d8d0); const u = new T.Mesh(new T.SphereGeometry(.09, 6, 4), mat(0xd8302a)); u.position.copy(c); ritv.add(u); }
      let pyyab = 0; K.tick((dt, t) => { vaht.forEach((g, i) => { g.position.set(Math.sin(t * 1.1 + i * 2) * .35, Math.sin(t * 2.2 + i * 2.1) * .07, 0); }); ritv.visible = pyyab > 0; pyyab -= dt; });
      K.tegu({ id: 'kala', x: 11, z: oz - .4, y: oy, r: 1.7, label: 'Püüa kala', on: () => !G().P.sc, fn: () => { const g = G(); if (!V.hoia(K, 11, oy, oz - .2, 0, 5, (m, t) => { g.pose(m, t, 0); m.armL.rotation.set(-1.25, 0, .25); m.armR.rotation.set(-1.25 + Math.sin(t * 2) * .08, 0, -.2); }, () => { pyyab = 0; const n = o.kala = (o.kala || 0) + 1; g.say(kalur, ['vimb! päris vimb', 'vana saabas. paisu ajast', 'LÕHE... lasime lahti', 'ahven, sõrmepikkune', 'jälle tühi'][(n - 1) % 5], 2.8); if (n == 1) g.add(100, 'püüdsid Sindi kärestikust vimma'); })) return; pyyab = 5; g.say(g.P, 'näkkab v', 2); } });
    },
    sees: {}, tapp: []
  });
}
