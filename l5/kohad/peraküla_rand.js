// Peraküla rand: white sand by the sea where the long hiking trail begins: a signboard, a tent, a campfire with sausages, logs to sit on. Frame: +z to the sea.
{
  const T = THREE, PI = Math.PI, X = -64702, Z = 23040, A = -2.356;
  Koht({
    id: 'peraküla_rand', nimi: 'Peraküla rand', x: X, z: Z, a: A, r: 45, kaugus: 500, etak: [], takso: [-64670, 23164, -1],
    valis(K) {
      const L = LAAS_K, P = L.pliiats(K), o = K.o, G = () => K.G, y0 = World.ground(X, Z), c = Math.cos(A), q = Math.sin(A), maa = (x, z) => World.ground(X + x * c + z * q, Z - x * q + z * c) - y0;
      const say = (t, s = 2.4) => G().say(G().P, t, s), heli = n => G().varu.helid?.mangi(n, G().P.p.x, G().P.p.z, .5);
      // the start of the trail
      { const x = -7, z = -8, y = maa(x, z); for (const i of [-1.1, 1.1]) P.kast(0x6a4a30, x + i - .08, y - .5, z - .08, x + i + .08, y + 2.2, z + .08); const s = K.silt('MATKARADA ALGAB SIIT\nAegviidu: jala väga kaua\nõlu: seljakotis', 2.3, 1.1, { bg: '#2e5a3a' }); s.position.set(x, y + 1.6, z + .1); K.g.add(s); K.takista(x - 1.2, y - 1, z - .1, x + 1.2, y + 2.2, z + .1);
        for (let i = 1; i < 6; i++) { const X1 = x - 2.4, Z1 = z - i * 2.5, Y = maa(X1, Z1); P.kast(0xf4f4f0, X1 - .07, Y - .2, Z1 - .07, X1 + .07, Y + .9, Z1 + .07); P.kast(0x2e8a4a, X1 - .08, Y + .62, Z1 - .08, X1 + .08, Y + .8, Z1 + .08); } }
      // the tent: two orange slopes, open towards the fire
      const tx = 5, tz = -4, ty = maa(tx, tz);
      for (const s of [-1, 1]) P.nel(K.mat(0xd8742a, { side: T.DoubleSide }), [tx + s * 1.25, ty - .05, tz - 1.3], [tx + s * 1.25, ty - .05, tz + 1.3], [tx, ty + 1.35, tz + 1.3], [tx, ty + 1.35, tz - 1.3]);
      P.kolm(K.mat(0xb05a1e, { side: T.DoubleSide }), [tx - 1.25, ty - .05, tz - 1.3], [tx + 1.25, ty - .05, tz - 1.3], [tx, ty + 1.35, tz - 1.3]); P.kast(0x3a5a8a, tx - .8, ty - .05, tz - 1.2, tx + .8, ty + .06, tz + 1.2);
      K.takista(tx - 1.2, ty - 1, tz - 1.35, tx - .65, ty + 1.2, tz + 1.3); K.takista(tx + .65, ty - 1, tz - 1.35, tx + 1.2, ty + 1.2, tz + 1.3); K.takista(tx - .7, ty - 1, tz - 1.35, tx + .7, ty + 1.2, tz - 1.1);
      // the fire ring and two logs
      const fx = 0, fz = 0, fy = maa(fx, fz);
      for (let i = 0; i < 9; i++) { const a = i / 9 * PI * 2; P.toru(i % 2 ? 0x76726a : 0x9a948a, fx + Math.sin(a) * .6, fy - .05, fz + Math.cos(a) * .6, .18, .1, .2, 6, i); }
      for (const a of [0, 1.05, 2.1]) { const m = K.mesh(new T.CylinderGeometry(.07, .07, .8, 6), K.mat(0x4a3420), fx, fy + .12, fz); m.rotation.set(PI / 2, a, 0, 'YXZ'); } K.ring(fx, fz, .7, fy - 1, fy + .6);
      for (const [lx, lz, a] of [[-2, .2, PI / 2], [.2, 2.1, PI]]) { const y = maa(lx, lz), piki = a == PI; const m = K.mesh(new T.CylinderGeometry(.22, .22, 1.8, 8), K.mat(0x8a6a48), lx, y + .2, lz); m.rotation.set(piki ? 0 : PI / 2, 0, piki ? PI / 2 : 0); K.takista(lx - (piki ? .9 : .22), y - 1, lz - (piki ? .22 : .9), lx + (piki ? .9 : .22), y + .42, lz + (piki ? .22 : .9)); K.iste(lx, lz, a, { h: .45, y }); }
      // drift wood and beach grass
      let s = 9; const R = () => (s = s * 16807 % 2147483647) / 2147483647;
      for (let i = 0; i < 70; i++) { const x = R() * 44 - 22, z = -8 - R() * 8, y = maa(x, z); if (Math.abs(x + 7) < 3 || Math.abs(x - 5) < 2) continue; P.toru(i % 2 ? 0xa8a468 : 0x8a9458, x, y - .05, z, .16, 0, .35 + R() * .3, 5); }
      for (const [x, z, a] of [[-9, 6, .4], [11, 4, -1], [3, 11, 1.3]]) { const y = maa(x, z), m = K.mesh(new T.CylinderGeometry(.09, .14, 2.2, 6), K.mat(0xb4a890), x, y + .1, z); m.rotation.set(PI / 2, a, 0, 'YXZ'); K.ring(x, z, .3, y - 1, y + .3); }
      P.lopp();
      const leegid = new T.Group(); for (const [r, h, col, x] of [[.26, .7, 0xff8a20, 0], [.17, .55, 0xffc040, .12], [.1, .4, 0xfff0a0, -.08]]) { const m = new T.Mesh(new T.ConeGeometry(r, h, 6), new T.MeshBasicMaterial({ color: col, transparent: true, opacity: .85 })); m.position.set(x, h / 2, x * .5); leegid.add(m); }
      leegid.position.set(fx, fy + .15, fz); leegid.visible = !!o.loke; K.g.add(leegid); K.lahti(leegid);
      K.tick((dt, t) => { if (leegid.visible) leegid.children.forEach((m, i) => m.scale.set(1, 1 + Math.sin(t * (5 + i * 2) + i * 2) * .14, 1)); });
      const matkaja = K.inimene({ x: -5.5, z: -6.4, y: maa(-5.5, -6.4), a: .6, nimi: 'matkaja Priit', pose: 'seisab', jutt: ['alustan homme. kolmandat nädalat', 'seljakott on raskem kui mina', 'liiv on valge, sokid mitte', 'telk käib püsti viie minutiga. või kahe tunniga', 'lõket tee ainult lõkkekohas. see on siin'], look: { top: 0x8a3a2e, hat: 1, beard: 1, age: 33 } });
      const t = (id, x, z, label, fn, extra = {}) => K.tegu({ id, x, z, y: maa(x, z), r: 1.6, label, fn, ...extra });
      t('loke', 0, -1.1, 'Süüta lõke', () => { o.loke = 1; leegid.visible = true; G().fx('clank'); say('PÕLEB. ma olen ürginimene'); if (!o.pols) { o.pols = 1; G().add(80, 'tegid rannas lõkke'); } }, { on: () => !o.loke });
      t('vorst', 0, -1.1, 'Küpseta vorsti', () => { const g = G(); if (g.item[g.S.hand]) return say('käed on täis'); g.item.lokkevorst ||= { n: 'lõkkevorst', sook: 1, make: () => { const m = new T.Group(); World.mesh(new T.CylinderGeometry(.035, .035, .22, 7), K.mat(0x8a3a22), 0, .05, 0, m); World.mesh(new T.CylinderGeometry(.008, .008, .3, 4), K.mat(0x6a5038), 0, -.14, 0, m); return m; } }; g.take('lokkevorst'); say(K.pick(['üks pool must, teine toores', 'täiuslik', 'liiva on ka peal. krõmpsub'])); }, { on: () => !!o.loke });
      t('rada', -7, -6.6, 'Astu matkarajale', () => { say(['esimene samm tehtud', 'teine ka. aitab', 'jalad ütlesid ei', 'matk on läbi. 2 meetrit'][(o.rada = (o.rada || 0) + 1) % 4]); if (!o.radaP) { o.radaP = 1; G().add(60, 'alustasid pikka matka'); } g_(); }, { r: 1.8 });
      const g_ = () => G().hiljem(2.6, () => G().say(matkaja, K.pick(['tubli. 300 km veel', 'mina jõudsin eile sama kaugele']), 2.4));
      t('telk', tx, tz + 1.9, 'Poe telki pikutama', () => { LAAS.hoia(K, tx, tz, 0, { y: ty + .06, kaua: 7, cam: [PI - .1, .35, 4.2], pose: m => { m.body.rotation.x = -PI / 2; m.body.position.set(0, .16, .85); } }); say('viis minutit ainult', 2); G().hiljem(3, () => say('zzz... zzz...', 3)); if (!o.uni) { o.uni = 1; G().add(50, 'magasid telgis'); } }, { r: 1.3 });
      t('liiv', 2, 8, 'Sõelu valget liiva', () => { heli('sammud'); say(K.pick(['nii peen, et läheb igale poole', 'see tuleb koju kaasa. saabaste sees', 'valge nagu Torja sääred'])); });
    }
  });
}
