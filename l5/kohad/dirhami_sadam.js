// Dirhami sadam: a small fishing harbour: smoke oven, a fish stall with flounder, net racks, bollards, two boats on the water, gulls. Frame: +z to the road, the sea behind (-z).
{
  const T = THREE, PI = Math.PI, X = -70642.5, Z = 24387, A = -2.3;
  Koht({
    id: 'dirhami_sadam', nimi: 'Dirhami sadam', x: X, z: Z, a: A, r: 45, kaugus: 500, etak: [], takso: [-70652, 24391, -.73],
    valis(K) {
      const L = LAAS_K, P = L.pliiats(K), o = K.o, G = () => K.G, y0 = World.ground(X, Z), pind = (x, z) => Math.max(World.ground(x, z), World.support(x, z, 3.5)), c = Math.cos(A), q = Math.sin(A), ilm = (x, z) => [X + x * c + z * q, Z - x * q + z * c], maa = (x, z) => pind(...ilm(x, z)) - y0;
      const say = (t, s = 2.4) => G().say(G().P, t, s), heli = (n, v = .6) => G().varu.helid?.mangi(n, G().P.p.x, G().P.p.z, v);
      // the smoke oven with its chimney
      const ax = -4, az = -1, ay = maa(ax, az);
      P.kast(0x3a2c22, ax - .8, ay - .3, az - .7, ax + .8, ay + 1.5, az + .7); L.katus(P, ax - .9, az - .8, ax + .9, az + .8, ay + 1.5, ay + 2.1, 0x2a2a2e, 0x3a2c22, .1); P.kast(0x55524c, ax + .3, ay + 1.6, az - .15, ax + .6, ay + 2.6, az + .15); P.kast(0x181410, ax - .5, ay + .2, az + .7, ax + .5, ay + 1.2, az + .73); K.takista(ax - .8, ay - 1, az - .7, ax + .8, ay + 2.1, az + .7);
      // the stall with a red awning and fish on it
      const lx = 1, lz = 0, ly = maa(lx, lz);
      P.kast(0x8a6a44, lx - 1.4, ly - .3, lz - .5, lx + 1.4, ly + .9, lz + .4); P.kast(0xd8d4c8, lx - 1.3, ly + .9, lz - .4, lx + 1.3, ly + .94, lz + .3);
      for (let i = 0; i < 9; i++) { const x = lx - 1.05 + (i % 5) * .5 + (i > 4 ? .25 : 0), z = lz - .2 + (i > 4 ? .35 : 0); P.toru(i % 3 ? 0xb8742a : 0x9a5a20, x, ly + .94, z, .17, .12, .05, 7, i); P.kolm(0x8a5220, [x, ly + .96, z - .14], [x - .07, ly + .96, z - .27], [x + .07, ly + .96, z - .27], [0, 1, 0]); }
      for (const s of [-1.4, 1.4]) P.kast(0x5a4636, lx + s - .05, ly, lz - .55, lx + s + .05, ly + 2.3, lz - .45);
      P.nel(K.mat(0xb03a2c, { side: T.DoubleSide }), [lx - 1.6, ly + 2.35, lz - .7], [lx + 1.6, ly + 2.35, lz - .7], [lx + 1.6, ly + 2.05, lz + .8], [lx - 1.6, ly + 2.05, lz + .8]);
      const sl = K.silt('SUITSUKALA\nlest 4 €', 1.4, .5, { bg: '#f0e8d0', fg: '#2a3a5a' }); sl.position.set(lx, ly + .5, lz + .42); K.g.add(sl);
      K.takista(lx - 1.4, ly - 1, lz - .55, lx + 1.4, ly + .95, lz + .4);
      // net racks, crates, bollards
      for (const x of [6, 9]) { const y = maa(x, -2); P.kast(0x5a4636, x - .06, y - .3, -2.06, x + .06, y + 1.6, -1.94); K.ring(x, -2, .15, y - 1, y + 1.6); }
      { const y = maa(7.5, -2); P.kast(0x5a4636, 6, y + 1.55, -2.04, 9, y + 1.62, -1.96); for (let i = 0; i < 12; i++) P.kast(0x4a6a5a, 6.1 + i * .25, y + .5 + (i % 3) * .1, -2.01, 6.12 + i * .25, y + 1.55, -1.99); for (const h of [.8, 1.15]) P.kast(0x4a6a5a, 6.1, y + h, -2.01, 8.9, y + h + .02, -1.99); }
      for (const [x, z, col] of [[-7, 1, 0x2a5a8a], [-7.2, 1.9, 0x8a6a2a], [4, -3, 0x2a5a8a]]) { const y = maa(x, z); P.kast(col, x - .35, y - .1, z - .3, x + .35, y + .4, z + .3); K.takista(x - .35, y - 1, z - .3, x + .35, y + .4, z + .3); }
      for (const x of [-6, -1, 4, 9]) { const y = maa(x, -6); P.toru(0x2a2c30, x, y - .2, -6, .18, .16, .7, 8); P.toru(0x2a2c30, x, y + .5, -6, .25, .25, .1, 8); K.ring(x, -6, .25, y - 1, y + .6); }
      // two boats where the water begins, and a red post light
      let v = 8; while (v < 50 && (pind(...ilm(0, -v)) > .4 || World.mask(...ilm(0, -v)) != 1)) v++;
      const paadid = [[-4, v + 4, 0x2a5a8a, .15], [6, v + 6, 0xb03a2c, -.25]].map(([x, d, col, a]) => {
        const g = new T.Group(), M = c => K.mat(c), lisa = (geo, m, px, py, pz) => { const e = new T.Mesh(geo, m); e.position.set(px, py, pz); g.add(e); return e; };
        lisa(new T.BoxGeometry(3.6, .6, 1.6), M(col), 0, .2, 0); const nina = lisa(new T.CylinderGeometry(0, .8, 1.3, 4), M(col), 2.4, .2, 0); nina.rotation.set(0, 0, -PI / 2); nina.scale.set(.4, 1, 1); lisa(new T.BoxGeometry(3.3, .08, 1.3), M(0x8a6a44), 0, .52, 0); lisa(new T.BoxGeometry(1, .9, 1), M(0xeeeae0), -.8, 1, 0); lisa(new T.BoxGeometry(.06, 1.8, .06), M(0x5a4636), .5, 1.4, 0);
        g.position.set(x, -y0, -d); g.rotation.y = a; g.scale.setScalar(1.6); K.g.add(g); K.lahti(g); return g;
      });
      P.lopp();
      // gulls
      const tiib = new T.BufferGeometry(); tiib.setAttribute('position', new T.Float32BufferAttribute([0, 0, .2, -.65, .14, -.08, 0, 0, -.12, 0, 0, .2, 0, 0, -.12, .65, .14, -.08], 3)); tiib.computeVertexNormals();
      const mm = K.mat(0xf4f4f0, { side: T.DoubleSide, emissive: 0x333333 }), linnud = [0, 1, 2, 3].map(i => { const m = new T.Mesh(tiib, mm); m.userData = { r: 5 + i * 2.5, f: i * 1.7 }; K.g.add(m); K.lahti(m); return m; });
      let suits = 0, sool = 0;
      K.tick((dt, t) => {
        paadid.forEach((p, i) => { p.position.y = -y0 + Math.sin(t * 1.1 + i * 2) * .07; p.rotation.z = Math.sin(t * .9 + i) * .03; });
        linnud.forEach((m, i) => { const { r, f } = m.userData, a = t * (2.4 / r) + f; m.position.set(Math.cos(a) * r, 4.5 + i * .8 + Math.sin(t + f) * .5 - sool * 2.4, -6 + Math.sin(a) * r); m.rotation.y = -a; });
        sool = Math.max(0, sool - dt * .25);
        if ((suits -= dt) < 0 && K.G) { suits = .8; const p = K.G.P.p, [wx, wz] = ilm(ax + .45, az); if (Math.hypot(p.x - wx, p.z - wz) < 40) K.G.puff?.(new T.Vector3(wx, y0 + ay + 2.7, wz), 1, 0xc8c8c8, { sp: .2, up: .6, g: -.4, s: .12, life: 2.5, grow: 1.5 }); }
      });
      const myyja = K.inimene({ x: lx, z: lz - 1.3, y: maa(lx, lz - 1.3), a: 0, nimi: 'suitsumees Arvo', pose: 'seisab', jutt: ['lest on täna hommikust', 'lepalaastud, muud saladust pole', 'kajakale ära anna, tuleb tagasi koos sugulastega', 'lesta silmad on ühel pool. ära küsi', 'sadam on väike, kala on suur'], look: { top: 0x2a3a2a, hat: 1, beard: 1, age: 57 } });
      const t = (id, x, z, label, fn, extra = {}) => K.tegu({ id, x, z, y: maa(x, z), r: 1.6, label, fn, ...extra });
      t('lest', lx, lz + 1.3, 'Osta suitsulest (4 €)', () => { const g = G(); if (g.item[g.S.hand]) return say('käed on täis'); if (!g.maksa(4)) return g.say(myyja, 'ilma rahata saad ainult lõhna', 2.4); g.item.dirhamilest ||= { n: 'suitsulest', sook: 1, make: () => { const m = new T.Group(), b = World.mesh(new T.SphereGeometry(.12, 8, 6), K.mat(0xb8742a), 0, .03, 0, m); b.scale.set(1, .25, 1.5); World.mesh(new T.BoxGeometry(.09, .025, .07), K.mat(0x8a5220), 0, .03, .2, m); return m; } }; g.take('dirhamilest'); g.say(myyja, 'veel soe. luud sülita kõrvale', 2.4); if (!o.lest) { o.lest = 1; g.add(100, 'ostsid Dirhamist lesta'); } });
      t('ahi', ax, az + 1.5, 'Piilu suitsuahju', () => { heli('sammud'); say(K.pick(['silmad kipitavad', 'seal ripub õnn', 'nüüd haisen nagu lest'])); }, { r: 1.3 });
      t('kajakas', -1, -4.2, 'Toida kajakaid', () => { sool = 1; heli('kajakas'); say(K.pick(['NAD TULEVAD KÕIK', 'üks võttis näpu ka', 'mina enam ei toida'])); });
      t('paat', 2, -5.4, 'Vaata paate', () => { heli('laev', .3); say(K.pick(['sinine on ilusam', 'selle paadiga saaks Rootsi. umbes', 'ankur on, kapten magab'])); });
    }
  });
}
