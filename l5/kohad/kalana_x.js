// Kalana harbour beach at the tip of Kõpu: limestone slabs and boulders on the shore, fossils, a bench for the sunset over the sea. Frame: +x east, +z south, the sea lies west.
{
  const PI = Math.PI, X = -153975, Z = 55095, KIVI = [0x8e8a84, 0xaaa496, 0x716d68, 0xc2bba8, 0x9a9080], PUU = 0x7a5a3c;
  Koht({
    id: 'kalana_x', nimi: 'Kalana sadam ja rand', x: X, z: Z, a: 0, r: 40, kaugus: 250, takso: [-153944, 54999, 0], tapp: [],
    valis(K) {
      const P = LAAS_K.pliiats(K), G = K.G, y0 = World.ground(X, Z), maa = (x, z) => World.ground(X + x, Z + z) - y0; let s = 23; const R = () => (s = s * 16807 % 2147483647) / 2147483647;
      const kivi = (x, y, z, q, h, col, n = 5) => { const a0 = R() * PI, p = []; for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, k = q * (.7 + R() * .5); p.push([x + Math.sin(a) * k, y, z + Math.cos(a) * k]); } for (let i = 0; i < n; i++) { const b = p[i], c = p[(i + 1) % n], o = [b[0] + c[0] - 2 * x, q, b[2] + c[2] - 2 * z], t = v => [x + (v[0] - x) * .7, y + h, z + (v[2] - z) * .7]; P.nel(col, b, c, t(c), t(b), o); P.kolm(col, t(b), t(c), [x, y + h * 1.08, z], [0, 1, 0]); } };
      // pebbles along the water line, flat slabs of limestone, big boulders
      for (let i = 0, n = 0; i < 5000 && n < 420; i++) { const x = -34 + R() * 48, z = -18 + R() * 56, y = maa(x, z), W = y + y0; if (W < -.3 || W > 1.3 || Math.hypot(x, z) > 40) continue; n++; const q = .08 + R() * R() * .4; kivi(x, y - .03, z, q, q * (.35 + R() * .4), KIVI[n % 5]); }
      for (let i = 0, n = 0; i < 600 && n < 26; i++) { const x = -30 + R() * 40, z = -12 + R() * 46, y = maa(x, z), W = y + y0; if (W < -.1 || W > .9) continue; n++; kivi(x, y - .08, z, .7 + R(), .14, n % 2 ? 0xc2bba8 : 0xb4ac98, 7); }
      for (const [x, z, q] of [[-27, -3, 1.3], [-24, 9, .8], [-19, 16, 1.6], [-30, 3, 1], [-12, 23, 1.1], [-5, 29, .9], [-33, -8, 1.5], [-22, 20, .7]]) { const y = maa(x, z); kivi(x, y - .3, z, q, q * 1.1, 0x827e78, 7); K.ring(x, z, q * .85, y - 1, y + 2); }
      // bench facing west, a signpost, an upturned boat
      const by = maa(-7, 3); P.kast(PUU, -7.3, by + .38, 2, -6.8, by + .47, 4); P.kast(PUU, -6.82, by + .55, 2, -6.72, by + 1, 4); for (const z of [2.2, 3.8]) P.kast(0x3a2c20, -7.2, by - .4, z - .06, -6.8, by + .4, z + .06);
      const sy = maa(3, -4); P.kast(0x5a4632, 2.94, sy - .4, -4.06, 3.06, sy + 1.9, -3.94);
      { const y = maa(-5, -10); for (const d of [-1, 1]) { P.nel(0x2f6a8a, [-8, y, -10 + d * .1], [-6.6, y, -10 + d * 1], [-3.6, y, -10 + d * .9], [-2.4, y, -10 + d * .1], [0, .2, d]); P.nel(0x3a7a9a, [-8, y, -10 + d * .1], [-7, y + .75, -10], [-3, y + .75, -10], [-6.6, y, -10 + d * 1], [0, 1, d]); P.nel(0x3a7a9a, [-6.6, y, -10 + d * 1], [-3, y + .75, -10], [-2.4, y, -10 + d * .1], [-3.6, y, -10 + d * .9], [0, 1, d]); } K.takista(-7.6, y - 1, -10.8, -2.8, y + .8, -9.2); }
      P.lopp();
      const silt = K.silt('KALANA RAND', 2, .45, { bg: '#2e4a5a' }); silt.position.set(3, sy + 1.7, -3.9);
      K.tegu({ id: 'loojang', x: -6, z: 3, r: 1.6, label: 'Vaata loojangut', on: () => !G.P.sc, fn: () => { const vara = G.kell > 8 && G.kell < 17.9; if (vara) G.kell = 17.9; LAAS.hoia(K, -7.05, 3, -PI / 2, { y: by + .45, kaua: 11, pose: (m, t) => G.sit(m, t), cam: [0, .06, 4.2] }); G.say(G.P, vara ? 'istusime õhtuni ära' : K.pick(['päike läheb ujuma', 'vaikus. kajakas ka vait']), 3); G.hiljem(4, () => G.say(G.P, 'pool Eestit sõidab seda vaatama', 3)); G.hiljem(8, () => { if (!K.o.loojang) { K.o.loojang = 1; G.add(60, 'vaatasid Kalana loojangu ära'); } }); } });
      const leiud = ['kivistunud vetikas. 430 miljonit aastat vana', 'korall. vanem kui su vanaema', 'teokarp kivi sees', 'see on lihtsalt kivi', 'meriliilia vars. nagu kivist nööp', 'näts. mitte nii vana'];
      [[-13, 6], [-9, 17], [-17, -6]].forEach(([x, z], i) => { const y = maa(x, z), m = new THREE.Group(); K.g.add(m); kivi0(K, m, x, y, z); K.tegu({ id: 'fossiil' + i, x, z, y, r: 1.5, label: 'Otsi kivistist', fn: () => { G.fx('pick'); const n = K.o.leitud = (K.o.leitud || 0) + 1; G.say(G.P, leiud[(n - 1) % leiud.length], 2.8); if (n == 3 && !K.o.punkt) { K.o.punkt = 1; G.add(70, 'leidsid Kalanast kivistisi'); } } }); });
      // skipping stones
      let kx = -16; while (kx > -40 && maa(kx, 2) + y0 > .2) kx -= .5;
      const luts = new THREE.Mesh(new THREE.SphereGeometry(.09, 8, 4), K.mat(0x55524c)); luts.scale.y = .4; luts.visible = false; K.g.add(luts); K.lahti(luts); let lend = -1, pikk = 0;
      K.tick(dt => { if (lend < 0) return; lend += dt; const k = lend / 2.2, d = pikk * (1 - (1 - k) * (1 - k)); luts.position.set(kx - d, -y0 + .05 + Math.abs(Math.sin(k * PI * pikk / 2)) * (1 - k) * .8, 2); if (k >= 1) { lend = -1; luts.visible = false; G.say(G.P, pikk > 7 ? `${pikk} hüpet. KÕVA` : pikk > 3 ? `${pikk} hüpet` : 'plumps. üks', 2.4); } });
      K.tegu({ id: 'luts', x: kx + 1, z: 2, y: maa(kx + 1, 2), r: 1.8, label: 'Viska lutsu kividelt', on: () => lend < 0, fn: () => { G.fx('swing'); pikk = 1 + Math.floor(K.rnd() * 10); lend = 0; luts.visible = true; G.hiljem(.5, () => G.fx('splash')); } });
      K.inimene({ x: -2, z: 8, a: -PI / 2, y: maa(-2, 8), nimi: 'kivimees Ülo', pose: 'seisab', jutt: ['vaata jalge ette, kivid räägivad', 'siit leiti maailma vanimaid vetikaid', 'loojang on tasuta, parkimine ka', 'igaüks viib ühe kivi. ära vii', 'lutsu viskamiseks võta lapik'], look: { top: 0x4a5a3a, hair: 0xd0d0d0, age: 70 } });
    }
  });
  // the little pile of flat stones that marks a good place to look
  function kivi0(K, g, x, y, z) { for (const [dx, dz, q] of [[0, 0, .45], [.5, .25, .3], [-.35, .4, .25]]) { const m = new THREE.Mesh(new THREE.CylinderGeometry(q * .8, q, .12, 6), K.mat(0xd2cab4)); m.position.set(x + dx, y + .05, z + dz); m.rotation.y = q * 9; g.add(m); } }
}
