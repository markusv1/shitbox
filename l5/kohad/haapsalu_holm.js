// Holmi kaldapealne and the old harbour of Haapsalu: stone quay, a wooden jetty with moored yachts, a bench towards the evening sun and a short trip on a small sailing boat. Frame: the quay, +z out to the water.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, OX = -69096, OZ = 52676;
  Koht({
    id: 'haapsalu_holm', nimi: 'Holmi kaldapealne ja sadam', x: OX, z: OZ, a: -2.64, r: 40, kaugus: 420, takso: [-69060, 52722, -2.3], tapp: [],
    valis(K) {
      const G = () => K.G, W = K.G?.W, y0 = W ? W.ground(OX, OZ) : .3, Y = v => v - y0, c = K.mat, B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(col), s);
      // quay of stones and the jetty
      B(-9, Y(-.8), -3, 9, Y(.6), 3, 0x8f897c, true); K.pind(-9, -3, 9, 3, Y(.6));
      for (let x = -9; x < 9; x += 1.5) B(x + .05, Y(.6), 2.55, x + 1.4, Y(.66), 2.98, 0xaaa498);
      K.pind(-9, -4.4, 9, -3, (x, z) => Y(.6) - Math.max(0, -3 - z) / 1.4 * .4);
      B(-9, Y(-.8), -4.4, 9, Y(.25), -3, 0x9a9484);
      K.pind(-1.4, 3, 1.4, 25, Y(.55)); for (let z = 3; z < 25; z += .55) B(-1.4, Y(.45), z, 1.4, Y(.55), z + .5, 0x9a7448);
      for (let z = 5; z < 26; z += 4) for (const x of [-1.5, 1.3]) B(x, Y(-1.6), z - .1, x + .2, Y(.95), z + .1, 0x4a3a2a, true);
      K.takista(-1.6, Y(0), 25, 1.6, Y(1.6), 25.2); for (const x of [-1.55, 1.45]) K.takista(x, Y(0), 3, x + .1, Y(1.4), 25);
      // yachts
      const jaht = (col, puri) => { const g = new T.Group(), q = (geo, m, x, y, z) => K.mesh(geo, c(m), x, y, z, g); const kuju = new T.Shape([[-1, -2.4], [1, -2.4], [1.1, .6], [0, 2.8], [-1.1, .6]].map(p => new T.Vector2(...p))); const h = q(new T.ExtrudeGeometry(kuju, { depth: .7, bevelEnabled: false }), col, 0, .6, 0); h.rotation.x = H2; q(new T.BoxGeometry(1.3, .35, 1.8), 0xf4f1e8, 0, .75, -.3); q(new T.CylinderGeometry(.05, .06, 6, 6), 0xc8ccd0, 0, 3.6, .4); q(new T.BoxGeometry(.06, .06, 2.6), 0xc8ccd0, 0, 1.3, -.9);
        if (puri) { const s = new T.BufferGeometry(); s.setAttribute('position', new T.Float32BufferAttribute([0, 6.4, .35, 0, 1.4, .35, 0, 1.4, -2, 0, 6.4, .35, 0, 1.4, -2, 0, 1.4, .35, 0, 6, .45, 0, 1, 2.6, 0, 1.2, .5, 0, 6, .45, 0, 1.2, .5, 0, 1, 2.6], 3)); s.setAttribute('uv', new T.Float32BufferAttribute(new Array(24).fill(0), 2)); s.computeVertexNormals(); q(s, 0xfff6e4, 0, 0, 0); } else q(new T.CylinderGeometry(.14, .14, 2.4, 6), 0x2f4a7a, 0, 1.45, -.9).rotation.x = H2; return g; };
      for (const [x, z, col] of [[-3.4, 12, 0xf2efe4], [3.4, 17, 0x2f4a7a], [-3.4, 21, 0xa03c32]]) { const g = jaht(col); g.position.set(x, Y(-.05), z); K.g.add(g); K.takista(x - 1.1, Y(-1), z - 2.4, x + 1.1, Y(1.2), z + 2.8); }
      // benches to the sunset, lamps and the board
      for (const x of [-6, 5]) { B(x - 1, Y(1.02), 1, x + 1, Y(1.1), 1.5, 0x7a5230); B(x - 1, Y(1.2), .9, x + 1, Y(1.65), .98, 0x7a5230); for (const e of [-.85, .8]) B(x + e, Y(.6), 1, x + e + .06, Y(1.02), 1.45, 0x2b2e33); K.takista(x - 1, Y(.6), .9, x + 1, Y(1.1), 1.5); K.iste(x, 1.25, 0, { h: .5, y: Y(.6) }); }
      for (const x of [-8.5, 8.5]) { B(x - .06, Y(.6), -2.6, x + .06, Y(3.4), -2.48, 0x2b2e33, true); K.mesh(new T.SphereGeometry(.18, 8, 6), c(0xffe2a0), x, Y(3.55), -2.54); }
      B(2.2, Y(.6), -2.4, 2.3, Y(2.4), -2.3, 0x4a3a2a, true); const m = K.silt('HOLMI SADAM\npaadisõit 5 €', 2, 1, { bg: '#1d3a52', fg: '#f3ecda' }); m.position.set(2.25, Y(2.35), -2.27);
      const kapten = K.inimene({ x: 2.4, z: 5, y: Y(.55), a: PI - .4, nimi: 'kapten Uudo', pose: 'seisab', jutt: ['õhtupäike on tasuta, paat mitte', 'tuul on paras. mitte kellegi jaoks', 'parem parras, vasak parras, ära kuku', 'holm tähendab saarekest. rohkem ei tea'], look: { top: 0x1d3a52, hair: 0xd8d8d8, age: 66 } });
      K.inimene({ x: -7.5, z: -1, y: Y(.6), a: .2, nimi: 'kalamees Aivo', pose: 'seisab', jutt: ['ahven ei võta, mina võtan', 'kuuendat tundi', 'ole vaikselt, kala kuuleb'], look: { top: 0x4a5a2a, hair: 0x6a5a3a, age: 51 } });
      // the boat trip: a loop out on the bay and back
      const paat = jaht(0xf2efe4, 1); K.g.add(paat); K.lahti(paat);
      const RADA = [[3.6, 27], [3, 34], [-8, 46], [-22, 40], [-20, 28], [-8, 26], [3.6, 27]], KEST = 26;
      const koht = u => { const n = RADA.length - 1, i = Math.min(n - 1, Math.floor(u * n)), k = u * n - i, a = RADA[i], b = RADA[i + 1]; return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, Math.atan2(b[0] - a[0], b[1] - a[1])]; };
      let mina = null, t0 = 0, suund = 0;
      const sea = (u, t) => { const [x, z, a] = koht(u); suund += Math.atan2(Math.sin(a - suund), Math.cos(a - suund)) * .06; const y = Y(-.05) + Math.sin(t * 1.7) * .05; paat.position.set(x, y, z); paat.rotation.set(0, suund, Math.sin(t * 1.1) * .04); if (mina) { const [X, Z] = K.linna(x - Math.sin(suund) * 1.7, z - Math.cos(suund) * 1.7); mina.x = X; mina.z = Z; mina.y = y0 + y + 1; mina.face = -2.64 + suund; mina.cam[0] = mina.face + PI + .5; } };
      sea(0, 0); suund = koht(0)[2];
      const maha = () => { const g = G(); if (!mina) return; if (g.P.sc === mina) { g.P.sc = null; g.P.p.set(...mina.out.slice(0, 3)); g.P.face = mina.out[3]; g.P.v.set(0, 0, 0); } mina = null; sea(0, 0); };
      K.tick((dt, t) => { if (mina && K.G.P.sc !== mina) mina = null; if (!mina) { sea(0, t); return; } t0 += dt; if (t0 >= KEST) { maha(); G().say(kapten, 'kohal. kedagi üle parda ei läinud', 2.6); if (!K.o.soit) { K.o.soit = 1; G().add(150, 'käisid merel'); } return; } sea(t0 / KEST, t); });
      K.tegu({ id: 'paat', x: .4, z: 23.5, y: Y(.55), r: 1.8, label: 'Mine paadisõidule (5 €)', fn() { const g = G(); if (g.P.sc) return; if (!g.maksa(5)) return g.say(kapten, 'viis eurot enne', 2.4); const [ux, uz] = K.linna(.4, 23); t0 = 0; suund = koht(0)[2]; mina = g.P.sc = { x: 0, y: 0, z: 0, face: 0, cam: [0, .28, 9], out: [ux, y0 + Y(.55), uz, -2.64], pose: (m, t) => g.sit?.(m, t) }; sea(0, 0); g.say(kapten, 'istu ahtrisse ja hoia kinni', 2.6); g.fx('splash'); } });
      K.tegu({ id: 'tagasi', x: 0, z: 23, r: 2, sc: 1, on: () => !!mina && K.G.P.sc === mina, label: 'Tagasi sadamasse', fn: maha });
      K.tegu({ id: 'paike', x: -3, z: 2, y: Y(.6), r: 1.4, label: 'Vaata õhtupäikest', fn() { const g = G(); g.say(g.P, K.pick(['nagu postkaart', 'päike läheb vanaema juurde', 'ilus. ära räägi kellelegi']), 2.6); g.varu.elu?.lahe(10); if (!K.o.paike) { K.o.paike = 1; g.add(40, 'vaatasid loojangut'); } } });
    }
  });
}
