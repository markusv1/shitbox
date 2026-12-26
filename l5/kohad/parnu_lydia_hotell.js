// Rannapargi purskkaev: a round fountain in the beach park with benches round it. Frame: the middle of the fountain.
{
  const T = THREE, PI = Math.PI;
  Koht({
    id: 'parnu_lydia_hotell', nimi: 'Rannapargi purskkaev ja pingid', x: -12700, z: 117568, a: 0, r: 12, kaugus: 250, etak: [], jata: true, takso: [-12625.3, 117509.1, .54],
    valis(K) {
      const M = c => K.mat(c), o = K.o, G = () => K.G, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, heli = n => G().varu?.helid?.mangi(n, G().P?.p?.x, G().P?.p?.z, .8);
      K.mesh(new T.CylinderGeometry(3.2, 3.35, .65, 20, 1, true), M(0xc8c2b4), 0, .2, 0); const aar = K.mesh(new T.TorusGeometry(3.2, .18, 6, 24), M(0xe4ded0), 0, .52, 0); aar.rotation.x = PI / 2;
      const vesi = K.mesh(new T.CircleGeometry(3.15, 20), M(0x4a8ab0), 0, .42, 0); vesi.rotation.x = -PI / 2;
      K.mesh(new T.CylinderGeometry(.3, .45, 1.2, 8), M(0xe4ded0), 0, .9, 0); K.mesh(new T.CylinderGeometry(.9, .4, .3, 12), M(0xe4ded0), 0, 1.6, 0); K.mesh(new T.CylinderGeometry(.82, .82, .03, 12), M(0x4a8ab0), 0, 1.75, 0);
      K.ring(0, 0, 3.4, -1, 2);
      const tilk = new T.InstancedMesh(new T.SphereGeometry(.07, 5, 4), new T.MeshLambertMaterial({ color: 0xcfeaf6, emissive: 0x28404c }), 72), D = new T.Object3D(); K.g.add(tilk); K.lahti(tilk); tilk.frustumCulled = false;
      let aeg = 0, suur = 0; K.tick(dt => { aeg += dt; suur = Math.max(0, suur - dt); for (let i = 0; i < 72; i++) { const a = i % 9 / 9 * PI * 2, q = (aeg * .8 + (i / 9 | 0) / 8) % 1, h = suur ? 2.6 : 1.5; D.position.set(Math.sin(a) * q * 2.2, 1.8 + q * (1 - q) * 4 * h * .6 - q * q * 1.3, Math.cos(a) * q * 2.2); D.updateMatrix(); tilk.setMatrixAt(i, D.matrix); } tilk.instanceMatrix.needsUpdate = true; });
      // benches facing the water
      for (let i = 0; i < 6; i++) { const a = i / 6 * PI * 2 + PI / 6, s = Math.sin(a), c = Math.cos(a), R = 6.2, x = s * R, z = c * R, y = maa(x, z), f = a + PI; const osa = (d, hw, hd, y0, y1, col, u = 0, solid = false) => K.kastR(x + s * d + c * u, z + c * d - s * u, a, hw, hd, y + y0, y + y1, M(col), solid); osa(0, .9, .23, .38, .45, 0xa8753e); osa(.3, .9, .05, .55, .95, 0xa8753e, 0, true); for (const u of [-.75, .75]) osa(.05, .06, .26, 0, .4, 0x2c2c30, u); K.iste(x, z, f, { h: .45, y }); }
      const memm = (() => { const a = PI / 6 + PI * 2 / 3, x = Math.sin(a) * 6.1, z = Math.cos(a) * 6.1; return K.inimene({ x: x + .5 * Math.cos(a), z: z - .5 * Math.sin(a), y: maa(x, z), a: a + PI, nimi: 'memm Salme', pose: 'istub', jutt: ['pingil on ruumi, aga kott on minu', 'purskkaev pritsib, kui tuul on lõunast', 'tuvid said mu saia', 'noorena kastsin siin jalgu'], look: { top: 0x6a8a5a, hair: 0xe0e0e0, glasses: 1, age: 82, female: 1 } }); })();
      const tegu = (id, x, z, label, fn, x2 = {}) => K.tegu({ id, x, z, y: maa(x, z), r: 1.5, label, fn, ...x2 });
      tegu('munt', 0, 4, 'Viska münt (1 €)', () => { const g = G(); if (!g.maksa?.(1)) return g.say(g.P, 'viskan nööbi', 2); heli('tilk'); suur = 4; g.say(g.P, K.pick(['soovin, et Opel käivituks', 'soovin külma õlut', 'soovin, et keegi ei küsi raha tagasi']), 2.6); if (!o.munt) { o.munt = 1; g.add(70, 'soovisid purskkaevus'); } });
      tegu('jalad', 4, 0, 'Kasta jalad', () => { const g = G(), n = o.jalad = (o.jalad || 0) + 1; heli('tilk'); g.say(g.P, ['AI külm', 'varbad kadusid ära', 'vesi läks halliks'][(n - 1) % 3], 2.2); if (n == 1) { g.add(40, 'jahutasid jalgu'); g.say(memm, 'sokid võta enne ära', 2.4); } });
      tegu('joo', -4, 0, 'Joo purskkaevust', () => { const g = G(); g.fx?.('gulp'); g.say(g.P, 'maitseb mündi moodi', 2.2); g.hiljem?.(2, () => g.say(memm, 'koer jõi sealt ka', 2.4)); });
      K.tegu({ id: 'uinak', x: 0, z: 0, r: 8, sc: 1, on: () => !!G().P.sc?.iste && Math.hypot(G().P.p.x + 12700, G().P.p.z - 117568) < 9, label: 'Kuula vett', fn: () => { const g = G(); heli('tilk'); g.say(g.P, 'sulin teeb uniseks', 2.6); if (!o.uni) { o.uni = 1; g.add(40, 'puhkasid purskkaevu ääres'); } } });
    }, tapp: []
  });
}
