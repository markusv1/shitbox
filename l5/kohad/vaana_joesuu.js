// Vääna-Jõesuu rand: the long sand beach by the river mouth; a burger hut with a counter and stools where the road ends, parasols, a lifeguard chair, volleyball net. Frame: +z west to the sea.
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
    id: 'vaana_joesuu', nimi: 'Vääna-Jõesuu rand', x: -22033, z: -705, a: -H2, r: 40, kaugus: 300, etak: [9306520], takso: [-22010, -711, -1.61], tapp: [],
    valis(K) {
      const h = H(K), { B, F, maa, say, G } = h, PU = 0x9a7a52, TU = 0x5a4432, VA = 0xf0eee4;
      // the hut: counter towards the sea
      const y = maa(0, 0); B(-3, y - .6, -2.2, 3, y + 2.8, -.6, 0x2f7a86, true); for (const x of [-3, 2.82]) B(x, y - .6, -.6, x + .18, y + 2.8, 1.6, 0x2f7a86, true); B(-3, y - .6, 1.4, 3, y + 1.05, 1.6, 0xd8702a, true); B(-3.1, y + 1.05, 1.3, 3.1, y + 1.12, 1.95, PU); B(-3.3, y + 2.8, -2.4, 3.3, y + 3, 2.2, VA); B(-2.8, y + .9, -.6, 2.8, y + .95, .1, 0x8a8a90); for (let i = 0; i < 6; i++) B(-2.4 + i * .5, y + .95, -.5, -2.1 + i * .5, y + 1.12, -.2, i % 2 ? 0xc0442c : 0xd8a83a);
      const s = K.silt('BURKSIPUTKA', 4.2, .6, { bg: '#c0442c', fg: '#fff6d8' }); s.position.set(0, y + 3.35, 2.15);
      B(1.4, y + 3, 1.6, 2.6, y + 3.35, 2.1, 0xd8a83a); B(1.45, y + 3.35, 1.65, 2.55, y + 3.45, 2.05, 0x6a9a3a); B(1.4, y + 3.45, 1.6, 2.6, y + 3.75, 2.1, 0xd8a83a);
      K.inimene({ x: -.6, z: .5, y, a: 0, pose: 'tootab', nimi: 'burksimees Romet', look: { top: VA, hair: 0x2a1a10, age: 27, beard: 1 }, jutt: ['burks on 6, kajakas tasuta', 'jõesuu on sealpool, kivid ka', 'külma ilmaga ainult kuum burks', 'mine uju enne, siis söö'] });
      const soo = () => { const g = G(); if (!g.maksa?.(6)) return say('raha ei ole'); g.fx?.('gulp'); g.varu.elu?.soo?.(20, 0); say(K.pick(['mahl jookseb varrukasse', 'liiv krõbiseb hammaste all', 'parim burks rannas'])); h.once('burks', 40, 'sõid rannas burgerit'); };
      K.tegu({ id: 'burks', x: .7, z: 2.6, y: maa(.7, 2.6), r: 1.4, label: 'Osta burks (6 €)', fn: soo });
      for (const x of [-2.2, -1.2, 2]) { const g = maa(x, 2.4); K.mesh(new T.CylinderGeometry(.2, .2, .08, 10), K.mat(0xc0442c), x, g + .68, 2.4); B(x - .04, g - .2, 2.36, x + .04, g + .65, 2.44, 0x3a3a3e); K.iste(x, 2.4, PI, { h: .72, y: g }); }
      // parasols and towels
      for (const [x, z, c] of [[-9, 8, 0xc0442c], [7, 10, 0x2f6ac0], [13, 4, 0xd8a83a]]) { const g = maa(x, z); B(x - .04, g - .3, z - .04, x + .04, g + 2.1, z + .04, VA); K.mesh(new T.ConeGeometry(1.4, .5, 8), K.mat(c), x, g + 2.2, z); K.ring(x, z, .12, g - .5, g + 2); B(x + .5, g - .05, z - .9, x + 1.4, g + .06, z + .9, c); }
      // lifeguard chair
      { const x = -3, z = 13, g = maa(x, z); for (const u of [-.6, .6]) for (const v of [-.6, .6]) B(x + u - .06, g - .4, z + v - .06, x + u + .06, g + 1.9, z + v + .06, VA); B(x - .7, g + 1.9, z - .7, x + .7, g + 2, z + .7, 0xc0442c); B(x - .7, g + 2, z - .7, x + .7, g + 2.9, z - .62, 0xc0442c); K.takista(x - .7, g - .5, z - .7, x + .7, g + 2, z + .7);
        K.tegu({ id: 'vahivahti', x: x + 1.5, z, y: maa(x + 1.5, z), r: 1.4, label: 'Vaata vetelpäästetooli', fn: () => say(K.pick(['vetelpäästja on suvepuhkusel', 'toolil istub kajakas', 'vile on alles, tädi pole'])) }); }
      // volleyball
      { const z = 7, x0 = 14, x1 = 22; for (const x of [x0, x1]) { const g = maa(x, z); B(x - .06, g - .4, z - .06, x + .06, g + 2.4, z + .06, TU, true); } const g = maa(18, z); for (let i = 0; i <= 4; i++) B(x0, g + 1.6 + i * .18, z - .01, x1, g + 1.615 + i * .18, z + .01, 0x444448); for (let x = x0; x <= x1; x += .5) B(x, g + 1.6, z - .01, x + .015, g + 2.34, z + .01, 0x444448);
        const pall = K.mesh(new T.SphereGeometry(.14, 10, 8), K.mat(VA), 17, maa(17, 8.5) + .14, 8.5); K.lahti(pall); let t = 0; K.tegu({ id: 'pall', x: 17, z: 9.3, y: maa(17, 9.3), r: 1.4, on: () => t <= 0, label: 'Löö palli', fn: () => { t = 1.6; say(K.pick(['PÕMM', 'üle võrgu! peaaegu', 'pall läks merre. ei läinud'])); h.once('pall', 20, 'mängisid rannavolle üksi'); } }); K.tick(dt => { if (t <= 0) return; t = Math.max(0, t - dt); const k = 1 - t / 1.6, pz = 8.5 - Math.sin(k * PI) * 3; pall.position.set(17, maa(17, pz) + .14 + Math.sin(k * PI) * 3.4, pz); }); }
      { const x = 5, z = -1, g = maa(x, z); B(x - .06, g - .2, z - .06, x + .06, g + 2, z + .06, TU, true); const q = K.silt('← JÕESUU 1 km', 1.6, .4, { bg: '#2f6ac0', fg: '#fff' }); q.position.set(x, g + 1.85, z + .08); }
    }
  });
}
