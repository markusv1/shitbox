// Jussi nõmm: a sandy heath with little dark lakes; on the west shore of one of them a plank walk, sand, bare dead pines, heather tufts, a hikers' tent and way posts. Frame: +x east over the lake.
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
    id: 'jussi_nommed', nimi: 'Jussi nõmm', x: 47740, z: 4500, a: 0, r: 60, kaugus: 350, takso: [47494, 4453, 3.03], tapp: [],
    valis(K) {
      const h = H(K), { B, F, maa, say } = h, PU = 0x9a7a52, TU = 0x5a4432, W = K.G?.W;
      const marg = (x, z) => W?.mask?.(...K.linna(x, z)) == 2;
      let xv = 0; while (xv < 60 && !marg(xv, 0)) xv += 1; if (xv >= 60) xv = 18; while (xv > -20 && marg(xv, 0)) xv -= 1;
      const vesi = maa(xv + 2, 0) + 1.5;
      // boardwalk from the west to the water and out onto it
      // the game's water stands 1.4 above the ground of each point: the planks over the lake stay above that
      const tekk = x => Math.max(vesi + .3, maa(x, 0) + 1.2), y = x => { if (x >= xv - .5) return tekk(x); const u = Math.max(0, (x - xv + 5) / 4.5); return maa(x, 0) + .08 + (tekk(xv) - maa(x, 0) - .08) * u; }, x1 = xv + 7;
      for (let x = xv - 26; x < x1; x += .55) B(x, y(x + .25) - .08, -.7, x + .48, y(x + .25), .7, x % 3 > 1.5 ? PU : 0x8a6c48);
      K.pind(xv - 26, -.75, x1, .75, x => y(x));
      for (let x = xv; x <= x1; x += 2.5) for (const z of [-.6, .6]) B(x - .07, maa(x, z) - .3, z - .07, x + .07, y(x) - .05, z + .07, TU);
      B(x1 - .1, y(x1) + .6, -.75, x1, y(x1) + .7, .75, TU); for (const z of [-.75, .67]) B(x1 - .1, maa(x1, z) - .3, z, x1, y(x1) + .7, z + .08, TU); K.takista(x1 - .1, maa(x1, 0) - 2, -.9, x1 + .2, y(x1) + 1.5, .9);
      K.tegu({ id: 'vesi', x: x1 - .7, z: 0, y: y(x1 - 1), r: 1.3, label: 'Joo järvevett', fn: () => { say(K.pick(['pruun ja mõnus', 'maitseb nagu turvas', 'kõht korises vastu'])); h.once('vesi', 25, 'maitsesid Jussi järve'); } });
      // sand, heather and dead pines
      const liiv = (cx, cz, r) => { const l = []; for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2, b = (i + 1) / 10 * PI * 2, p = t => { const x = cx + Math.sin(t) * r, z = cz + Math.cos(t) * r; return [x, maa(x, z) + .06, z]; }; l.push([[cx, maa(cx, cz) + .09, cz], p(a), p(b)]); } F(l, 0xd8c596); };
      liiv(xv - 6, 6, 4); liiv(xv - 12, -7, 3); liiv(xv - 18, 5, 2.5);
      for (let i = 0; i < 90; i++) { const x = xv - 2 - K.rnd() * 28, z = (K.rnd() < .5 ? -1 : 1) * (1.4 + K.rnd() * 14); if (marg(x, z)) continue; const q = K.mesh(new T.ConeGeometry(.28 + K.rnd() * .2, .3, 5), K.mat(i % 3 ? 0x7a5a6e : 0x6e7a42), x, maa(x, z) + .12, z); q.rotation.y = K.rnd() * 3; }
      for (const [x, z, hh] of [[-4, -5, 4.5], [-15, 8, 3.6], [-9, 12, 5], [-22, -6, 4], [-2.5, 9, 2.8]]) { const X = xv + x, g = maa(X, z); K.mesh(new T.CylinderGeometry(.06, .2, hh, 6), K.mat(0x9a948a), X, g + hh / 2 - .1, z); for (let i = 0; i < 4; i++) { const q = K.mesh(new T.CylinderGeometry(.02, .05, 1.1, 4), K.mat(0x9a948a), X + (i % 2 ? .4 : -.4), g + hh * (.45 + i * .13), z); q.rotation.z = i % 2 ? -1 : 1; } K.ring(X, z, .25, g - .5, g + 2); }
      // the hikers
      { const x = xv - 7, z = 7, g = maa(x, z), a = [x - 1.2, g, z - 1], b = [x + 1.2, g, z - 1], c = [x + 1.2, g, z + 1], d = [x - 1.2, g, z + 1], e = [x - 1.2, g + 1.2, z], f = [x + 1.2, g + 1.2, z]; F([[b, a, e, f], [d, c, f, e], [a, d, e], [c, b, f]], 0x3f6a86); K.takista(x - 1.2, g - .5, z - 1, x + 1.2, g + 1.1, z + 1);
        const lx = x - 3, lg = maa(lx, z); B(lx - .2, lg - .3, z - 1, lx + .2, lg + .4, z + 1, 0x6a4a2e); K.iste(lx, z, H2, { h: .4, y: lg });
        K.inimene({ x: lx, z: z - 2, y: maa(lx, z - 2), a: H2, nimi: 'matkaja Sander', look: { top: 0x4a6a3a, hair: 0x4a2a1a, beard: 1, age: 29 }, jutt: ['siin põles kunagi, nüüd kasvab kanarbik', 'liiv saapas on matka osa', 'järvi on kokku kuus, loe üle', 'jäta prügi taskusse'] });
        K.tegu({ id: 'putukas', x: x + 2, z, y: maa(x + 2, z), r: 1.4, label: 'Otsi matkamoona', fn: () => { say(K.pick(['üks sõir, natuke soe', 'šokolaad on sulanud', 'siin on ainult sokid'])); h.once('moon', 10, 'tuhnisid võõras kotis'); } }); }
      { const x = xv - 24, z = 1.4, g = maa(x, z); B(x - .06, g - .2, z - .06, x + .06, g + 1.7, z + .06, TU, true); const s = K.silt('JUSSI MATKARADA', 1.5, .34, { bg: '#2e5a34', fg: '#f4eede' }); s.position.set(x, g + 1.55, z + .08); const s2 = K.silt('JÄRVE 24 m →', 1.2, .3, { bg: '#f4eede', fg: '#2e2a20' }); s2.position.set(x, g + 1.15, z + .08); K.tegu({ id: 'post', x, z: z + 1, y: maa(x, z + 1), r: 1.3, label: 'Loe viita', fn: () => say('järv on seal, kust märg algab') }); }
    }
  });
}
