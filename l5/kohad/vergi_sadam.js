// Vergi sadam: the small boat harbour among boulders; a plank pier from the quay with moored boats, nets and fish boxes on the quay, an old man fishing, a green hut and the harbour sign. Frame: +z north along the pier.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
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
  Koht({
    id: 'vergi_sadam', nimi: 'Vergi sadam', x: 76612, z: -20797, a: 0, r: 45, kaugus: 350, takso: [76518, -20857, 2.7], tapp: [],
    valis(K) {
      const h = H(K), { B, F, maa, say, G } = h, PU = 0x9a7a52, TU = 0x5a4432, VA = 0xf0eee4, vesi = -K.g.position.y;
      let zv = 0; while (zv < 40 && maa(0, zv) > vesi - .4) zv += 1;
      const dk = vesi + .7, z1 = zv + 16, ramp = z => { const u = Math.max(0, Math.min(1, (z - zv + 5) / 4)); return Math.max(maa(0, z) + .05, maa(0, zv - 5) * (1 - u) + dk * u); };
      for (let z = zv - 5; z < z1; z += .5) { const y = ramp(z + .25); B(-1.1, y - .1, z, 1.1, y, z + .46, PU); }
      for (let z = zv; z <= z1; z += 3) for (const x of [-1, 1]) B(x - .1, maa(x, z) - .3, z - .1, x + .1, dk + .35, z + .1, TU);
      K.pind(-1.15, zv - 5, 1.15, z1, (x, z) => ramp(z));
      B(-1.1, dk + .5, z1 - .1, 1.1, dk + .6, z1, TU); K.takista(-1.25, vesi - 2, z1 - .1, 1.25, dk + 1.5, z1 + .2);
      // boats
      const paat = (x, z, c, a) => { const g = new T.Group(), p = [[-.75, -1.8], [.75, -1.8], [.85, .6], [0, 2.1], [-.85, .6]], l = []; for (let i = 0; i < 5; i++) { const [ax, az] = p[i], [bx, bz] = p[(i + 1) % 5]; l.push([[ax, .5, az], [bx, .5, bz], [bx * .7, 0, bz * .85], [ax * .7, 0, az * .85]], [[bx, .5, bz], [ax, .5, az], [ax * .7, 0, az * .85], [bx * .7, 0, bz * .85]]); } g.add(F(l, c)); g.add(F([[[-.55, .08, -1.5], [-.6, .08, .5], [.6, .08, .5], [.55, .08, -1.5]], [[-.6, .08, .5], [0, .08, 1.8], [.6, .08, .5]]], 0x8a7a5a)); for (const w of [-.9, .2]) { const q = K.mesh(new T.BoxGeometry(1.4, .06, .25), K.mat(PU), 0, .38, w); g.add(q); } g.position.set(x, vesi - .1, z); g.rotation.y = a; K.g.add(g); K.lahti(g); return g; };
      const P = [paat(2.3, zv + 4, VA, 0), paat(-2.3, zv + 7, 0x2f6ac0, .06), paat(2.4, zv + 11, 0xc0442c, -.05)];
      K.tick((dt, t) => P.forEach((p, i) => { p.position.y = vesi - .1 + Math.sin(t * 1.3 + i * 2) * .05; p.rotation.z = Math.sin(t + i) * .04; }));
      // fishing from the end of the pier
      let ootab = 0; K.tegu({ id: 'ong', x: 0, z: z1 - .9, y: dk, r: 1.3, on: () => !ootab, label: 'Viska õng', fn: () => { ootab = 3; say('vait, kala kuuleb'); } });
      { const q = K.mesh(new T.SphereGeometry(.09, 8, 6), K.mat(0xe03a2a), 0, vesi + .05, z1 + 2); q.visible = false; K.lahti(q); K.tick((dt, t) => { q.visible = ootab > 0; if (ootab <= 0) return; q.position.y = vesi + .05 + Math.sin(t * 5) * .04; ootab -= dt; if (ootab <= 0) { const k = K.pick([['räim!', 1], ['ahven!', 1], ['vana saabas', 0], ['mitte midagi', 0], ['adru. palju adru', 0]]); say(k[0]); if (k[1]) { K.o.kala = (K.o.kala || 0) + 1; h.once('kala', 60, 'püüdsid Vergis kala'); } } }); }
      { const x = -.6, z = z1 - 3; K.inimene({ x, z, y: ramp(z), a: -H2, pose: 'seisab', nimi: 'taat Arvo', look: { top: 0xd8a83a, hair: 0xc0c0c0, beard: 1, age: 71 }, jutt: ['kala ei näkka, kui lobised', 'kivide vahel on ahven', 'kolm tundi, üks räim', 'paat on naabri oma'] }); }
      // boulders along the shore, the quay things
      for (let i = 0; i < 16; i++) { const x = (i % 2 ? 1 : -1) * (5 + (i >> 1) * 1.7), z = zv + (i % 3) - 1.5, r = .5 + (i * 7 % 5) * .17, q = K.mesh(new T.DodecahedronGeometry(r), K.mat(0x8f8b84), x, Math.max(maa(x, z), vesi - .5) + r * .3, z); q.scale.y = .7; q.rotation.y = i; K.ring(x, z, r * .8, vesi - 2, vesi + 2); }
      for (const [x, z] of [[2.6, -3], [3.5, -3], [3, -2.9]].map(([a, b], i) => [a, zv - 6 + b + 3])) { const g = maa(x, z), c = x == 3 ? .32 : 0; B(x - .4, g + c - (c ? 0 : .2), z - .28, x + .4, g + c + .3, z + .28, 0x2f7a86, !c); }
      { const x = -6, z = zv - 8, g = maa(x, z); B(x - 1.8, g - .6, z - 1.4, x + 1.8, g + 2.4, z + 1.4, 0x3f6a46, true); F([[[x - 2, g + 2.4, z + 1.6], [x + 2, g + 2.4, z + 1.6], [x + 2, g + 3.4, z], [x - 2, g + 3.4, z]], [[x + 2, g + 2.4, z - 1.6], [x - 2, g + 2.4, z - 1.6], [x - 2, g + 3.4, z], [x + 2, g + 3.4, z]], [[x + 1.8, g + 2.4, z + 1.4], [x + 1.8, g + 2.4, z - 1.4], [x + 1.8, g + 3.35, z]], [[x - 1.8, g + 2.4, z - 1.4], [x - 1.8, g + 2.4, z + 1.4], [x - 1.8, g + 3.35, z]]], 0x8e4034); B(x + 1.8, g, z - .5, x + 1.86, g + 2, z + .4, VA);
        K.tegu({ id: 'kuur', x: x + 2.8, z, y: maa(x + 2.8, z), r: 1.3, label: 'Proovi kuuri ust', fn: () => say(K.pick(['lukus. lõhnab kalaga', 'seal suitsutatakse midagi'])) });
        const s = K.silt('VERGI SADAM', 2.4, .5, { bg: '#1f3a5a', fg: '#fff' }); s.position.set(x, g + 1.9, z + 1.42); }
    }
  });
}
