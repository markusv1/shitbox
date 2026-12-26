// Ebavere mägi: the holy hill of Väike-Maarja with its ski trails: a wooden lookout tower to climb, the wishing tree with ribbons, a trail board and a fire ring. Frame: the top of the hill, +z south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, { max, min, sin, cos, hypot, atan2 } = Math;
  const LAUD = 0xa08660, POST = 0x6a5238, N = 4, DY = 2.8, TOP = N * DY;
  const torn = (K, lahe) => { const M = c => K.mat(c);
    for (const x of [-2.9, 2.75]) for (const z of [-2.9, 2.75]) K.box(x, -3, z, x + .2, TOP + 3, z + .2, M(POST), false);
    K.mesh(new T.ConeGeometry(4.4, 1.6, 4, 1, true).rotateY(PI / 4), K.mat(0x4a3c30, { side: T.DoubleSide }), 0, TOP + 3.8, 0);
    if (!lahe) K.box(-3, TOP - .2, -3, 3, TOP + 1, 3, M(LAUD), false); };
  Koht({
    id: 'ebavere_magi', nimi: 'Ebavere mägi', x: 85248, z: 34240, a: 0, r: 30, kaugus: 450, takso: [85079, 34446, 0], tapp: [],
    valis(K) {
      const M = c => K.mat(c), o = K.o, G = () => K.G, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.raam.y : 0;
      torn(K, 1);
      const lava = (x0, z0, x1, z1, y) => { K.pind(x0, z0, x1, z1, y); K.box(x0, y - .14, z0, x1, y - .005, z1, M(LAUD), false); };
      const aed = (x0, z0, x1, z1, y) => { K.box(x0, y + .95, z0, x1, y + 1.05, z1, M(POST), false); K.box(x0, y + .5, z0, x1, y + .56, z1, M(POST), false); K.takista(x0, y, z0, x1, y + 1.1, z1); };
      const Z = 1.5;
      for (let i = 0; i < N; i++) {
        const s = i % 2 ? -1 : 1, x = s * 1.2, z0 = s * Z, z1 = -s * Z, y0 = i * DY, y1 = y0 + DY, h = z => y0 + DY * max(0, min(1, (z - z0) / (z1 - z0)));
        K.pind(x - .7, -Z, x + .7, Z, (u, v) => h(v));
        for (let k = 0; k < 16; k++) { const z = z0 + (z1 - z0) * (k + .5) / 16; K.box(x - .7, h(z) - .07, z - .11, x + .7, h(z), z + .11, M(LAUD), false); }
        for (const q of [-.72, .72]) { const m = K.mesh(new T.BoxGeometry(.07, .08, hypot(DY, 2 * Z)), M(POST), x + q, (y0 + y1) / 2 + .98, 0); m.rotation.x = s * atan2(DY, 2 * Z);
          for (let k = 0; k < 6; k++) { const a = -Z + Z * 2 * k / 6, b = a + Z / 3; K.takista(x + q - .04, min(h(a), h(b)) + .35, a, x + q + .04, max(h(a), h(b)) + 1.1, b); } }
        if (i == 0) for (let k = 0; k < 6; k++) { const a = -Z + Z * 2 * k / 6, lo = min(h(a), h(a + Z / 3)); if (lo > 1.9) K.takista(x - .7, -1, a, x + .7, lo - .5, a + Z / 3); }
        if (i < N - 1) { const b = -s * Z, c = -s * 2.55; lava(-2.05, min(b, c), 2.05, max(b, c), y1); aed(-2.05, c - .04, 2.05, c + .04, y1); for (const q of [-2.05, 2.01]) aed(q, min(b, c), q + .05, max(b, c), y1); aed(-.48, b - .03, .48, b + .03, y1); }
      }
      // the top: N is even, the last flight is on the west going south
      lava(-.5, -3, 3, 3, TOP); lava(-3, 1.5, -.5, 3, TOP); lava(-3, -3, -.5, -1.5, TOP); lava(-3, -1.5, -1.9, 1.5, TOP);
      aed(-3, -3, 3, -2.92, TOP); aed(-3, 2.92, 3, 3, TOP); aed(-3, -3, -2.92, 3, TOP); aed(2.92, -3, 3, 3, TOP);
      aed(-.52, -1.5, -.46, 1.5, TOP); aed(-1.94, -1.5, -1.88, 1.5, TOP); aed(-1.9, -1.56, -.5, -1.5, TOP);
      let v = null;
      K.tegu({ id: 'vaata', x: 2, z: 1.4, y: TOP, label: 'Vaata kaugele', on: () => !G().P.sc, fn: () => { const g = G(), P = g.P; let t = 0; const [cx, cz] = K.linna(0, 0), yy = K.raam.y + TOP + 2;
        v = P.sc = { x: P.p.x, y: P.p.y, z: P.p.z, face: P.face, pose: () => {}, out: [P.p.x, P.p.y, P.p.z, P.face], vaade: (cam, dt) => { t += dt || 0; const a = t * .22; cam.position.set(cx + sin(a) * 4.8, yy, cz + cos(a) * 4.8); cam.lookAt(cx + sin(a) * 60, yy - 10, cz + cos(a) * 60); } };
        g.say(P, K.pick(['mets, mets, Väike-Maarja torn', 'püha värk. näen kodu v', 'nii kõrge, nii külm']), 3); if (!o.vaade) { o.vaade = 1; g.add(100, 'ronisid Ebavere tippu'); } } });
      K.tegu({ id: 'aitab', x: 0, z: 0, r: 99, sc: 1, on: () => !!v && G().P.sc === v, label: 'Aitab vaatamisest', fn: () => { v = null; G().P.sc = null; } });
      K.tegu({ id: 'huika', x: -1, z: 2.4, y: TOP, label: 'Huika mäelt', fn: () => G().say(G().P, K.pick(['HÕISSA', 'UKU, KUULED V', 'KUS MU SUUSAD ON']), 2.4) });
      // the wishing tree
      { const x = -8, z = -3, y = maa(x, z); K.mesh(K.cyl(.25, .42, 3.4, 8), M(0x6a5030), x, y + 1.6, z); for (const [u, h, w, r] of [[0, 4.4, 0, 1.8], [-1.1, 3.6, .4, 1.1], [1.1, 3.8, -.5, 1.2]]) K.mesh(K.sph(r, 8, 6), M(0x3c5a34), x + u, y + h, z + w);
        [0xc03a3a, 0xe8e4d8, 0x3a6ac0, 0xd8b040, 0xc03a3a, 0x3a8a5a, 0xe8e4d8].forEach((c, i) => { const a = i * .9; K.box(x + sin(a) * .42 - .03, y + 1.2 + i % 3 * .35, z + cos(a) * .42 - .03, x + sin(a) * .42 + .03, y + 1.75 + i % 3 * .35, z + cos(a) * .42 + .03, M(c), false); }); K.ring(x, z, .45, y - .5, y + 3);
        K.tegu({ id: 'pael', x: x + 1.2, z, y, label: 'Seo pael puule', fn: () => { const g = G(); g.say(g.P, K.pick(['soovin kuiva suusailma', 'et Opel talve üle elaks', 'sokipael. ajab asja ära']), 2.6); if (!o.pael) { o.pael = 1; g.add(40, 'sidusid soovipaela'); } } }); }
      // trail board, fire ring with logs, orange ski posts down the slope
      { const x = 4, z = 7, y = maa(x, z); for (const q of [-.9, .9]) K.box(x + q - .06, y - .3, z - .06, x + q + .06, y + 1.7, z + .06, M(POST)); const s = K.silt('EBAVERE MÄGI\nsuusarajad 1 2 3 5 km', 2.2, .9, { bg: '#2e5a3a', fg: '#f4ecd6' }); s.position.set(x, y + 1.25, z + .08);
        K.tegu({ id: 'silt', x, z: z + 1, y, label: 'Vali suusarada', fn: () => { const g = G(); g.say(g.P, K.pick(['üks kilomeeter. olen sportlane', 'viis km. hulluks läinud v', 'suuski mul pole niikuinii']), 2.6); } }); }
      { const x = -6, z = 7, y = maa(x, z); for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2; K.mesh(K.sph(.18, 6, 4), M(0x8a857c), x + sin(a) * .8, y + .08, z + cos(a) * .8); } K.ring(x, z, .9, y - .3, y + .4);
        for (const [a, c] of [[0, 0x6a4a2a], [1.05, 0x54381e], [2.1, 0x6a4a2a]]) K.mesh(new T.BoxGeometry(.14, .14, .9), M(c), x, y + .1, z).rotation.y = a;
        for (const s of [-1, 1]) { const u = x + s * 2, h = maa(u, z); K.box(u - .2, h + .25, z - .8, u + .2, h + .55, z + .8, M(0x7a5430)); K.iste(u, z, -s * H2, { h: .55, y: h }); }
        K.tegu({ id: 'vorst', x, z: z + 1.5, y, label: 'Grilli vorsti', fn: () => { const g = G(); g.fx?.('gulp'); g.say(g.P, K.pick(['väljast must, seest külm', 'mäe peal maitseb kõik']), 2.4); g.varu?.elu?.soo?.(10); if (!o.vorst) { o.vorst = 1; g.add(30, 'grillisid mäel'); } } }); }
      for (let i = 1; i <= 7; i++) { const x = 6 + i * 4, z = 2 + i * 1.5, y = maa(x, z); K.box(x - .05, y - .3, z - .05, x + .05, y + 1.1, z + .05, M(0xe07a20), false); }
    },
    kauge(K) { K.G?.W?.ground(85248, 34240); torn(K, 0); }, sees: {}
  });
}
