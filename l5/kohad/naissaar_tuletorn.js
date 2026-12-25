// Naissaare tuletorn (1960): the tall eight-sided concrete tower, white below and red above, two galleries and the lantern; beside it a stretch of the island's narrow gauge track with a hand trolley. Frame: +z west to the road, +x north.
{
  const T = THREE, PI = Math.PI;
  const H = K => {
    const W = K.G?.W, G = () => K.G, m = c => typeof c == 'number' ? K.mat(c) : c;
    return {
      G, m,
      maa: (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0,
      B: (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, m(c), s),
      F(list, c) { const p = []; for (const q of list) for (const k of q.length == 3 ? [0, 1, 2] : [0, 1, 2, 0, 2, 3]) p.push(...q[k]); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); return K.mesh(g, m(c)); },
      say: (t, s = 2.4) => G().say(G().P, t, s),
      once(k, n, t) { if (!K.o[k]) { K.o[k] = 1; G().add(n, t); } }
    };
  };
  const osa = (K, y0, y1, r0, r1, col) => K.mesh(new T.CylinderGeometry(r1, r0, y1 - y0, 8), K.mat(col), 0, (y0 + y1) / 2, 0);
  const torn = K => { osa(K, -1, 2.4, 4.7, 4.5, 0xbab6aa); osa(K, 2.4, 22, 4.1, 3.2, 0xf0eee8); osa(K, 22, 39, 3.2, 2.5, 0xb4362c); osa(K, 39, 39.4, 3.8, 3.8, 0x8a8a86); osa(K, 39.4, 42, 2.1, 2.1, 0xf0eee8); osa(K, 42, 42.3, 3, 3, 0x8a8a86); osa(K, 42.3, 44.4, 1.5, 1.5, 0x9ccad6); K.mesh(new T.ConeGeometry(1.9, 1.5, 8), K.mat(0xb4362c), 0, 45.1, 0); };
  Koht({
    id: 'naissaar_tuletorn', nimi: 'Naissaare tuletorn', x: -13167, z: -19477, a: -PI / 2, r: 30, kaugus: 900, takso: [-13176, -19490, 2.78], tapp: [],
    valis(K) {
      const h = H(K), { B, maa, say } = h, o = K.o;
      torn(K); K.ring(0, 0, 4.4, -2, 30);
      for (const y of [39.4, 42.3]) { const r = y > 40 ? 2.9 : 3.7; for (let i = 0; i < 16; i++) { const a = i / 16 * PI * 2; B(Math.sin(a) * r - .04, y, Math.cos(a) * r - .04, Math.sin(a) * r + .04, y + 1, Math.cos(a) * r + .04, 0x333333); } const q = K.mesh(new T.TorusGeometry(r, .05, 4, 24), K.mat(0x333333), 0, y + 1, 0); q.rotation.x = PI / 2; }
      for (const [y, r] of [[8, 3.83], [15, 3.51], [27, 2.95], [34, 2.66]]) B(-.3, y, r * .9, .3, y + .9, r * .93 + .05, 0x2a3440);
      B(-.8, 0, 4.1, .8, 2.3, 4.55, 0x5a6066); B(-.65, 0, 4.55, .65, 2.1, 4.58, 0x3a4a58); B(-1.1, -.5, 4.2, 1.1, .06, 5.4, 0x9a968a);
      K.tegu({ id: 'uks', x: 0, z: 5.6, r: 1.4, label: 'Logista ust', fn: () => say(K.pick(['lukus. majakavaht on lõunal', 'üles viib 200 astet ja võti', 'tuli põleb ilma sinuta'])) });
      // lamp turning slowly
      const tuli = new T.Mesh(new T.BoxGeometry(2.6, .5, .5), new T.MeshBasicMaterial({ color: 0xfff0a0 })); tuli.position.y = 43.4; K.g.add(tuli); K.lahti(tuli); K.tick((dt) => { tuli.rotation.y += dt * .8; });
      // narrow gauge track behind the tower, with sleepers on the ground, and the trolley
      const X = -10, z0 = -22, z1 = 16, y = z => maa(X, z);
      for (let z = z0; z <= z1; z += .9) { B(X - .7, y(z) - .1, z - .12, X + .7, y(z) + .07, z + .12, 0x5a4432); for (const u of [-.375, .375]) B(X + u - .035, y(z) + .07, z - .46, X + u + .035, y(z) + .15, z + .46, 0x6e6a66); }
      for (const z of [z0 - .6, z1 + .6]) B(X - .7, y(z) - .2, z - .12, X + .7, y(z) + .6, z + .12, 0x8a2a22);
      const v = new T.Group(), t = (a, b, c, col, px, py, pz, par = v) => { const q = K.mesh(new T.BoxGeometry(a, b, c), K.mat(col), px, py, pz); par.add(q); return q; };
      t(1.3, .14, 1.9, 0x8a6a44, 0, .46, 0); for (const u of [-.375, .375]) for (const w of [-.65, .65]) { const q = K.mesh(new T.CylinderGeometry(.24, .24, .08, 10), K.mat(0x2c2c30), u, .39, w); q.rotation.z = PI / 2; v.add(q); } t(.16, .7, .16, 0x2c2c30, 0, .88, 0); const kang = new T.Group(); t(.1, .1, 1.3, 0xb4362c, 0, 0, 0, kang); for (const s of [-.62, .62]) t(.8, .07, .07, 0x2c2c30, 0, 0, s, kang); kang.position.y = 1.25; v.add(kang);
      let pz = 6, siht = 0, suund = -1; v.position.set(X, y(pz), pz); K.g.add(v); K.lahti(v);
      K.tegu({ id: 'dresiin', x: X + 1.4, z: 6, y: y(6), r: 1.8, on: () => !siht, label: 'Pumpa dresiini', fn: () => { siht = 1; say('üks, kaks! üks, kaks!'); h.once('dresiin', 60, 'sõitsid Naissaare kitsarööpmelisel'); } });
      K.tick((dt, tt) => { if (!siht) return; const sh = siht == 1 ? z0 + 2 : 6, d = sh - pz; pz += Math.sign(d) * Math.min(Math.abs(d), dt * 4); v.position.set(X, y(pz), pz); kang.rotation.x = Math.sin(tt * 6) * .3; if (Math.abs(sh - pz) < .05) { if (siht == 1) siht = 2; else { siht = 0; kang.rotation.x = 0; say(K.pick(['käed on läbi', 'saar on pikem kui arvasin', 'rong sai otsa enne mind'])); } } });
      { const x = 6, z = 9, g = maa(x, z); B(x - .06, g, z - .06, x + .06, g + 1.8, z + .06, 0x6a4a2e, true); const s = K.silt('TULETORN 45 m', 1.6, .4, { bg: '#2e5a34', fg: '#f4eede' }); s.position.set(x, g + 1.75, z + .08); K.tegu({ id: 'kael', x, z: z + 1.2, y: g, r: 1.4, label: 'Vaata üles', fn: () => { say(K.pick(['kael jäi kangeks', 'ülemine ots on punane, jah', 'sealt näeks Tallinna'])); h.once('kael', 15, 'vaatasid majakat alt üles'); } }); }
    },
    kauge(K) { World.ground(-13167, -19477); torn(K); }
  });
}
