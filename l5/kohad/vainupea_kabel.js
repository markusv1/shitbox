// Vainupea kabel (1893): a small white chapel right on the beach, red roof, a slim west tower with a pointed spire, the bell and stones by the sea. Frame: +z west (the tower), +x south.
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
    id: 'vainupea_kabel', nimi: 'Vainupea kabel', x: 86336.8, z: -19141.5, a: -1.816, r: 30, kaugus: 600, etak: [470279], takso: [86316, -19138, -2.96], tapp: [],
    valis(K) {
      const h = H(K), { B, F, maa, say } = h, VA = 0xefede4, KA = 0x9e4636, TU = 0x3a3432, A = 4;
      // nave with a many-sided east end
      const P = [[-A, 5.2], [A, 5.2], [A, -7.5], [2, -10.3], [-2, -10.3], [-A, -7.5]];
      for (let i = 0; i < 6; i++) { const [ax, az] = P[i], [bx, bz] = P[(i + 1) % 6]; F([[[ax, -1.2, az], [bx, -1.2, bz], [bx, 4.4, bz], [ax, 4.4, az]]], VA); F([[[ax * 1.02, -1.2, az * 1.01], [bx * 1.02, -1.2, bz * 1.01], [bx * 1.02, .5, bz * 1.01], [ax * 1.02, .5, az * 1.01]]], 0x9a978c); }
      const R = 7.6, E = 4.3, o = A + .4;
      F([[[-o, E, -7.6], [-o, E, 5.3], [0, R, 5.3], [0, R, -7.6]], [[o, E, 5.3], [o, E, -7.6], [0, R, -7.6], [0, R, 5.3]], [[o, E, -7.6], [2.2, E, -10.6], [0, R, -7.6]], [[2.2, E, -10.6], [-2.2, E, -10.6], [0, R, -7.6]], [[-2.2, E, -10.6], [-o, E, -7.6], [0, R, -7.6]]], KA);
      F([[[-A, 4.4, 5.2], [A, 4.4, 5.2], [0, R - .1, 5.2]]], VA);
      // the tower and its spire
      B(-2.1, -1, 4.6, 2.1, 10.5, 8.4, VA); B(-2.3, 10.5, 4.4, 2.3, 10.8, 8.6, 0xd8d4c8);
      B(-1.6, 10.8, 4.9, 1.6, 13.4, 8.1, VA);
      const k = (y, r) => [[-r, y, 6.5 - r], [r, y, 6.5 - r], [r, y, 6.5 + r], [-r, y, 6.5 + r]], [a, b, c, d] = k(13.4, 2), t = [0, 20.2, 6.5];
      F([[d, c, t], [c, b, t], [b, a, t], [a, d, t]], TU); B(-.06, 20, 6.44, .06, 21.4, 6.56, 0x222222); B(-.45, 20.8, 6.46, .45, 20.92, 6.54, 0x222222);
      for (const [x, z, n] of [[0, 8.1, 0], [1.6, 6.5, H2], [-1.6, 6.5, -H2]]) K.kastR(x, z, n, .45, .05, 11.3, 12.9, K.mat(TU), false);
      const aken = (x, z, n, y, w) => { K.kastR(x, z, n, w / 2 + .1, .03, y - .1, y + 1.8, K.mat(0x8a8478), false); K.kastR(x + Math.sin(n) * .02, z + Math.cos(n) * .02, n, w / 2, .035, y, y + 1.65, K.mat(0x35485a), false); K.kastR(x + Math.sin(n) * .04, z + Math.cos(n) * .04, n, .03, .035, y, y + 1.65, K.mat(VA), false); };
      for (const z of [-5.6, -2.4, 2.4]) { aken(A, z, H2, 1.3, .8); aken(-A, z, -H2, 1.3, .8); } aken(0, -10.3, PI, 1.4, .8); aken(0, 8.4, 0, 6.5, .6);
      // the west door in the tower and the south door
      B(-.85, 0, 8.4, .85, 2.6, 8.46, 0x6a4a2e); B(-.02, 0, 8.46, .02, 2.6, 8.48, TU); B(-1.2, -.6, 8.4, 1.2, .1, 9.2, 0x9a978c);
      B(4, 0, 3.8, 4.06, 2.3, 5, 0x6a4a2e);
      K.takista(-A, -2, -7.5, A, 5, 5.2); K.takista(-2, -2, -10.3, 2, 5, -7.5); K.takista(-2.1, -2, 5.2, 2.1, 8, 8.4);
      K.tegu({ id: 'uks', x: 0, z: 9.4, r: 1.3, label: 'Proovi ust', fn: () => say(K.pick(['kinni, aga vaikselt', 'võti on küla käes', 'pühapäeval tehakse lahti'])) });
      K.tegu({ id: 'kylguks', x: 5, z: 4.4, r: 1.2, label: 'Koputa küljeuksele', fn: () => say('meri koputab vastu') });
      // stones by the shore and a bench towards the sea
      for (const [x, z, r] of [[9, -5, .9], [11.5, -1, .55], [10.2, 3.5, .7], [12.5, 8, 1.1], [8.5, -10, .6]]) { const y = maa(x, z), s = K.mesh(new T.DodecahedronGeometry(r), K.mat(0x8f8b84), x, y + r * .35, z); s.scale.y = .65; K.ring(x, z, r * .85, y - .5, y + r); }
      { const x = 6.8, z = 1, y = maa(x, z); B(x - .2, y + .4, z - 1, x + .25, y + .47, z + 1, 0x8a6a44); B(x - .26, y + .55, z - 1, x - .2, y + 1, z + 1, 0x8a6a44); for (const u of [-.8, .8]) B(x - .15, y - .2, z + u - .06, x + .15, y + .4, z + u + .06, 0x4a3a2a); K.iste(x, z, H2, { h: .47, y }); }
      K.tegu({ id: 'meri', x: 8.6, z: 1.5, y: maa(8.6, 1.5), r: 1.6, label: 'Kuula merd', fn: () => { say(K.pick(['kohh... kohh...', 'siin ei taha karjuda', 'lained loevad palveid']), 2.8); h.once('meri', 20, 'seisid vaikselt mere ääres'); } });
    },
    kauge(K) { K.box(-4, 0, -9, 4, 5, 5, K.mat(0xefede4), false); K.box(-2, 0, 5, 2, 13, 8.4, K.mat(0xefede4), false); K.mesh(new T.ConeGeometry(2.6, 7, 4), K.mat(0x3a3432), 0, 16.5, 6.5).rotation.y = PI / 4; K.box(-3, 5, -9, 3, 6.6, 5, K.mat(0x9e4636), false); }
  });
}
