// Ilumäe kabel (1843): a long late classical chapel of pale stone by the road, red hipped roof, west porch with a gable and pillars, rounded east end, churchyard stones. Frame: +z west (the porch), +x south.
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
    id: 'ilumae_kabel', nimi: 'Ilumäe kabel', x: 65051, z: -12914, a: -1.71, r: 35, kaugus: 300, etak: [432], takso: [64987, -12938, 2.63], tapp: [],
    valis(K) {
      const h = H(K), { B, F, maa, say } = h, SE = 0xe6dcc0, VA = 0xf1eee4, KA = 0x8e4034, KI = 0x8f8a7c;
      const kere = (x0, z0, x1, z1, y) => { B(x0, -1.5, z0, x1, y, z1, SE, true); B(x0 - .12, -1.5, z0 - .12, x1 + .12, .6, z1 + .12, KI); B(x0 - .2, y - .3, z0 - .2, x1 + .2, y, z1 + .2, VA); };
      kere(-6.4, -11, 6.4, 11.2, 4.6); kere(-3.6, -15.4, 3.6, -11, 3.8); kere(-4.4, 11.2, 4.4, 15.4, 3.9);
      const kelp = (x, z0, z1, e, r, a, b) => F([[[-x, e, z0], [-x, e, z1], [0, r, z1 - b], [0, r, z0 + a]], [[x, e, z1], [x, e, z0], [0, r, z0 + a], [0, r, z1 - b]], [[x, e, z0], [-x, e, z0], [0, r, z0 + a]], [[-x, e, z1], [x, e, z1], [0, r, z1 - b]]], KA);
      kelp(6.9, -11.5, 11.7, 4.6, 8.6, 4, 4); kelp(4, -15.9, -11, 3.8, 5.8, 2.4, 0);
      F([[[-4.6, 3.9, 11.2], [-4.6, 3.9, 15.6], [0, 6.4, 15.6], [0, 6.4, 11.2]], [[4.6, 3.9, 15.6], [4.6, 3.9, 11.2], [0, 6.4, 11.2], [0, 6.4, 15.6]]], KA);
      F([[[-4.4, 3.9, 15.4], [4.4, 3.9, 15.4], [0, 6.3, 15.4]]], SE); B(-.06, 6.3, 15.3, .06, 7.5, 15.42, 0x222222); B(-.35, 7, 15.31, .35, 7.12, 15.41, 0x222222);
      // tall round-headed windows along the sides
      const aken = (x, z, n, y, hh) => { const s = Math.sin(n), c = Math.cos(n); K.kastR(x, z, n, .75, .03, y - .12, y + hh + .1, K.mat(VA), false); K.kastR(x + s * .02, z + c * .02, n, .6, .035, y, y + hh, K.mat(0x3a4c5c), false); const d = K.mesh(new T.CircleGeometry(.75, 10, 0, PI), K.mat(VA), x + s * .04, y + hh, z + c * .04); d.rotation.y = n; const e = K.mesh(new T.CircleGeometry(.6, 10, 0, PI), K.mat(0x3a4c5c), x + s * .06, y + hh, z + c * .06); e.rotation.y = n; K.kastR(x + s * .05, z + c * .05, n, .035, .035, y, y + hh, K.mat(VA), false); };
      for (const z of [-8, -4, 0, 4, 8]) { aken(6.4, z, H2, 1.2, 1.9); aken(-6.4, z, -H2, 1.2, 1.9); } aken(0, -15.4, PI, 1, 1.5);
      // the porch: two white pillars each side of the door
      for (const x of [-3.6, -2.2, 2.2, 3.6]) B(x - .18, 0, 15.4, x + .18, 3.6, 15.58, VA);
      B(-1, 0, 15.4, 1, 2.8, 15.46, 0x5a3a24); B(-.02, 0, 15.46, .02, 2.8, 15.48, 0x222222); B(-1.6, -.8, 15.4, 1.6, .08, 16.3, KI);
      K.tegu({ id: 'uks', x: 0, z: 16.4, r: 1.4, label: 'Proovi ust', fn: () => say(K.pick(['kinni', 'vaikselt, siin puhatakse', 'uks on vanem kui vanaisa'])) });
      // the churchyard: old stones and iron crosses on the south side, a low stone wall
      for (let i = 0; i < 18; i++) { const x = 10 + (i % 3) * 2.6 + K.rnd() * .5, z = -10 + (i / 3 | 0) * 3.4 + K.rnd(), y = maa(x, z); if (i % 3 == 1) { B(x - .04, y - .2, z - .04, x + .04, y + 1.1, z + .04, 0x26262a); B(x - .04, y + .7, z - .28, x + .04, y + .78, z + .28, 0x26262a); } else B(x - .08, y - .2, z - .3, x + .08, y + .7 + K.rnd() * .3, z + .3, 0xa8a69c); K.ring(x, z, .25, y - .3, y + 1); }
      for (let z = -14; z <= 14; z += 1.6) for (const x of [19]) { const y = maa(x, z), s = K.mesh(new T.DodecahedronGeometry(.62), K.mat(KI), x, y + .25, z); s.scale.set(.8, .75, 1.3); s.rotation.y = K.rnd(); } K.takista(18.6, maa(19, 0) - 4, -14.5, 19.4, maa(19, 0) + 1, 14.5);
      { const x = 9, z = 14, y = maa(x, z); B(x - 1, y + .4, z - .22, x + 1, y + .47, z + .22, 0x8a6a44); for (const u of [-.8, .8]) B(x + u - .06, y - .2, z - .18, x + u + .06, y + .4, z + .18, 0x4a3a2a); K.iste(x, z, PI, { h: .47, y }); }
    }
  });
}
