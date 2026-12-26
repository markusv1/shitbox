// Viru-Nigula St Nicholas church: white walls, red roof, west tower with a dark spire, south porch; inside pews, altar, a coloured window and the bell rope. Second place in the file: the ruins of the Maarja chapel, the tall end gable over low walls in a cross. Frame: +x east, +z south.
{
  const T = THREE, PI = Math.PI, VA = 0xe8e4d8, KA = 0x8a4438, TU = 0x3a2a20, KI = 0xb8b0a0;
  const pliiats = K => { const B = new Map(), kolm = (c, a, b, d) => { let q = B.get(c); if (!q) B.set(c, q = []); q.push(...a, ...b, ...d); }, nel = (c, a, b, d, e) => { kolm(c, a, b, d); kolm(c, a, d, e); };
    return { kolm, nel, lopp() { for (const [c, p] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.computeVertexNormals(); K.mesh(g, K.mat(c)); } } }; };
  // a roof with the ridge along x, gables closed
  const katus = (P, x0, z0, x1, z1, y, h, c = KA) => { const zm = (z0 + z1) / 2; P.nel(c, [x0 - .3, y, z1 + .4], [x1 + .3, y, z1 + .4], [x1 + .3, y + h, zm], [x0 - .3, y + h, zm]); P.nel(c, [x1 + .3, y, z0 - .4], [x0 - .3, y, z0 - .4], [x0 - .3, y + h, zm], [x1 + .3, y + h, zm]); P.kolm(VA, [x0, y, z0], [x0, y, z1], [x0, y + h, zm]); P.kolm(VA, [x1, y, z1], [x1, y, z0], [x1, y + h, zm]); };
  // a pointed window on a wall looking at a
  const aken = (P, x, y, z, a, w, h, c = 0x3a4a5a) => { const u = Math.cos(a), v = -Math.sin(a), n = Math.sin(a), m = Math.cos(a), p = (i, j, d) => [x + u * i + n * d, y + j, z + v * i + m * d];
    for (const [W, k, d, col] of [[w + .3, .15, .03, 0xcfc8b8], [w, 0, .06, c]]) { P.nel(col, p(-W / 2, -k, d), p(W / 2, -k, d), p(W / 2, h - w, d), p(-W / 2, h - w, d)); P.kolm(col, p(-W / 2, h - w, d), p(W / 2, h - w, d), p(0, h - w / 2 + k + .2, d)); } };
  const silt = (K, t, w, h, x, y, z, ry, o) => { const m = K.silt(t, w, h, o); m.position.set(x, y, z); m.rotation.y = ry || 0; return m; };
  Koht({
    id: 'viru_nigula_kirik', nimi: 'Viru-Nigula kirik', x: 110527, z: -4892, a: 0, r: 40, kaugus: 420, etak: [508588], takso: [110537, -4937, -1.74],
    valis(K) {
      const G = () => K.G, maa = (x, z) => G()?.W?.ground ? G().W.ground(...K.linna(x, z)) - K.g.position.y : 0, M = c => K.mat(c), P = pliiats(K);
      const plokk = (x0, z0, x1, z1, h) => K.box(x0, -1.5, z0, x1, h, z1, M(VA));
      // nave, chancel, tower, porch
      plokk(-10, -9, 12, 9, 7.5); katus(P, -10, -9, 12, 9, 7.5, 6.5);
      plokk(12, -9.5, 19, 5, 6); katus(P, 12, -9.5, 19, 5, 6, 4);
      plokk(-18, -5, -10, 5, 17); for (const y of [7.5, 13.5, 16.8]) K.box(-18.25, y, -5.25, -9.75, y + .25, 5.25, M(0xcfc8b8), false);
      { const s = (r, y, k) => [[-14 - r, y, k], [-14, y, k + r]]; const q = (y0, r0, y1, r1, c) => { const k = [[1, 1], [1, -1], [-1, -1], [-1, 1]]; for (let i = 0; i < 4; i++) { const a = k[i], b = k[(i + 1) % 4]; P.nel(c, [-14 + a[0] * r0, y0, a[1] * r0], [-14 + b[0] * r0, y0, b[1] * r0], [-14 + b[0] * r1, y1, b[1] * r1], [-14 + a[0] * r1, y1, a[1] * r1]); } };
        q(17, 4.4, 20, 2.8, 0x4a5a54); q(20, 2.2, 23, 2.2, VA); q(23, 2.8, 33, .05, 0x4a5a54); K.box(-14.08, 33, -.08, -13.92, 35.2, .08, M(0xc8a040), false); K.box(-14.08, 34.2, -.6, -13.92, 34.36, .6, M(0xc8a040), false);
        for (const [a, x, z] of [[0, -14, 2.2], [PI, -14, -2.2], [PI / 2, -11.8, 0], [-PI / 2, -16.2, 0]]) aken(P, x, 20.5, z, a, 1, 2.2, TU);
        for (const [a, x, z] of [[0, -14, 5], [PI, -14, -5], [-PI / 2, -18, 0]]) { aken(P, x, 13.9, z, a, 1.2, 2.5, TU); aken(P, x, 8.5, z, a, .8, 2.2); } }
      for (const x of [-6.5, 2.5, 8]) { aken(P, x, 2, 9, 0, 1.5, 4.2); aken(P, x, 2, -9, PI, 1.5, 4.2); }
      aken(P, -2, 2, -9, PI, 1.5, 4.2); aken(P, 19, 1.8, -2, PI / 2, 1.4, 3.4); aken(P, 15.5, 1.6, 5, 0, 1, 2.6); aken(P, -18, 0, 0, -PI / 2, 2, 3.4, TU);
      for (const x of [-9.6, -4.5, 5, 11.6]) for (const s of [-1, 1]) { const z = s * 9; K.box(x - .45, -1, Math.min(z, z + s * .7), x + .45, 3.5, Math.max(z, z + s * .7), M(VA)); P.nel(KA, ...(s > 0 ? [[x - .5, 3.5, z + .75], [x + .5, 3.5, z + .75], [x + .5, 4.6, z], [x - .5, 4.6, z]] : [[x + .5, 3.5, z - .75], [x - .5, 3.5, z - .75], [x - .5, 4.6, z], [x + .5, 4.6, z]])); }
      // the south porch with the door
      plokk(-4.6, 9, .6, 13.5, 4); for (const [x, s] of [[-4.6, -1], [.6, 1]]) { const a = [x + s * .3, 4, 9], b = [x + s * .3, 4, 13.8], c = [-2, 6.2, 13.8], d = [-2, 6.2, 9]; s > 0 ? P.nel(KA, b, a, d, c) : P.nel(KA, a, b, c, d); }
      P.kolm(VA, [-4.6, 4, 13.5], [.6, 4, 13.5], [-2, 6.2, 13.5]); const u = maa(-2, 14); aken(P, -2, Math.max(0, u), 13.5, 0, 1.9, 3.3, 0x5a3424);
      P.lopp();
      K.uks(-2, 13.6, 0, { to: 'kirik', label: 'Astu kirikusse', w: 1.8 });
      K.tegu({ id: 'torniuks', x: -18.9, z: 0, y: maa(-18.9, 0), r: 1.3, label: 'Proovi torniust', fn: () => G().say(G().P, K.pick(['lukus. köstril on võti', 'sisse saab lõuna poolt']), 2.4) });
      { const h = maa(3, 15); K.inimene({ x: 3, z: 15, y: h, a: -.5, nimi: 'köster Aavo', pose: 'seisab', jutt: ['vanim kivikirik siinkandis', 'torn sai uue tipu, ilus v', 'kabel on üle põllu, ida pool', 'talvel peame teenistust väikses toas'], look: { age: 61, hair: 0xb8b4ac, top: 0x2a2a30 } }); }
    },
    sees: {
      kirik: { h: 9, valgus: { taevas: 0xfff6e4, maa: 0x8a7a66 }, tee(K) {
        const G = () => K.G, M = c => K.mat(c), E = (c, e) => K.mat(c, { emissive: e }), o = K.o, P = pliiats(K);
        K.pind(-10, -7, 10, 7, 0); K.pind(10, -7, 13, 7, .2);
        for (let i = 0; i < 20; i++) K.box(-10 + i, -.2, -7, -9 + i, 0, 7, M(i % 2 ? 0x8d6b48 : 0x84643f), false); K.box(10, 0, -7, 13, .2, 7, M(0xc9c2b2), false); K.box(-9.5, .005, -.8, 10, .015, .8, M(0x8f2e2c), false);
        K.box(-10.3, 0, -7.3, 13.3, 7, -7, M(VA)); K.box(-10.3, 0, 7, 13.3, 7, 7.3, M(VA)); K.box(-10.3, 0, -7, -10, 7, 7, M(VA)); K.box(13, 0, -7, 13.3, 7, 7, M(VA)); K.box(10, 0, -7, 10.3, 7, -5, M(VA)); K.box(10, 0, 5, 10.3, 7, 7, M(VA)); K.box(10, 5.5, -5, 10.3, 7, 5, M(VA), false);
        for (let z = -7; z < 6; z += 1.75) { const h = q => 7 + Math.sin((q + 7) / 14 * PI) * 2; P.nel(0xd8cfbc, [-10, h(z), z], [13, h(z), z], [13, h(z + 1.75), z + 1.75], [-10, h(z + 1.75), z + 1.75]); }
        for (const x of [-10, 13]) for (let z = -7; z < 6; z += 1.75) { const h = q => 7 + Math.sin((q + 7) / 14 * PI) * 2; x < 0 ? P.nel(VA, [x, 7, z + 1.75], [x, 7, z], [x, h(z), z], [x, h(z + 1.75), z + 1.75]) : P.nel(VA, [x, 7, z], [x, 7, z + 1.75], [x, h(z + 1.75), z + 1.75], [x, h(z), z]); }
        K.box(-2.9, 0, 6.97, -1.1, 2.7, 7.01, M(0x5a3424), false);
        for (const x of [-6, 2, 7]) { aken(P, x, 1.8, -6.99, 0, 1.3, 3.8, 0x8aa8c0); aken(P, x, 1.8, 6.99, PI, 1.3, 3.8, 0x8aa8c0); }
        // altar, rail, the painting and the coloured window
        K.box(11.6, .2, -1.3, 12.5, 1.25, 1.3, M(0xf4f1e8)); K.box(11.59, .7, -.3, 11.6, 1.2, .3, M(0x8a2430), false); K.box(12.85, 1.5, -1.4, 13, 4.6, 1.4, M(TU), false); K.box(12.82, 1.7, -1.2, 12.85, 4.4, 1.2, M(0x2a3152), false);
        K.box(12.79, 2, -.08, 12.82, 4.1, .08, M(0x6a4028), false); K.box(12.79, 3.5, -.7, 12.82, 3.66, .7, M(0x6a4028), false); K.box(12.77, 2.5, -.11, 12.79, 3.5, .11, M(0xe7c7a4), false); K.box(12.77, 3.52, -.6, 12.79, 3.62, .6, M(0xe7c7a4), false); K.box(12.76, 3.66, -.12, 12.79, 3.9, .12, M(0xe7c7a4), false);
        for (const z of [-.9, .9]) { K.box(12.1, 1.25, z - .04, 12.18, 1.7, z + .04, M(0xc8a040), false); K.mesh(new T.ConeGeometry(.045, .14, 5), E(0xffe9a0, 0xc08820), 12.14, 1.82, z); }
        for (const z of [-4.6, -1.8, 1.8, 4.6]) K.box(10.2, .2, z - .04, 10.28, 1, z + .04, M(TU), false); for (const [a, b] of [[-5, -1.4], [1.4, 5]]) { K.box(10.15, 1, a, 10.33, 1.08, b, M(TU), false); K.takista(10.15, 0, a, 10.33, 1.1, b); }
        { const k = [0x3a6aa8, 0xc8a040, 0x8a2a30, 0x4a8a5a]; for (let i = 0; i < 4; i++) for (let j = 0; j < 7; j++) { const x = 8.9 + i * .26; K.box(x, 2 + j * .42, -6.99, x + .23, 2.38 + j * .42, -6.97, E(k[(i + j * 3) % 4], 0x282018), false); } }
        // pews and the pulpit
        const pk = []; for (let i = 0; i < 7; i++) for (const s of [-1, 1]) pk.push([-6 + i * 2, s * 3.4, PI / 2]); K.kobar('kirikupink', pk, { w: 4.2, col: 0x9a7248 });
        for (const [x, z] of [[-6, -3], [0, 3], [4, -2.6]]) K.iste(x, z, PI / 2, { h: .45 });
        K.box(9, 0, 5.3, 10, 1.3, 6.7, M(TU)); K.box(8.9, 1.3, 5.2, 10, 1.42, 6.8, M(0x8a6a2a), false); K.box(9.2, 1.42, 5.8, 9.7, 1.5, 6.2, M(0xf4eede), false);
        // candle table by the door and the bell rope
        K.box(.4, 0, 5.8, 1.8, .9, 6.6, M(TU)); const tuli = [0, 1, 2, 3].map(i => { K.box(.6 + i * .3, .9, 6.16, .66 + i * .3, 1.08, 6.22, M(0xf4eede), false); const q = K.mesh(new T.ConeGeometry(.035, .1, 5), E(0xffe9a0, 0xd09030), .63 + i * .3, 1.16, 6.19); K.lahti(q); q.visible = !!o.kyynal; return q; });
        K.tegu({ id: 'kyynal', x: 1.1, z: 4.9, r: 1.2, label: 'Süüta küünal', fn: () => { const g = G(); o.kyynal = 1; tuli.forEach(q => q.visible = true); g.say(g.P, K.pick(['vaikselt. põleb', 'soovisin midagi head', 'ühe sõpradele ka']), 2.4); } });
        K.box(-9.02, 1.3, -5.52, -8.98, 7, -5.48, M(0xc8b184), false); K.box(-9.07, 1.1, -5.57, -8.93, 1.5, -5.43, M(0x8a2430), false); K.ring(-9, -5.5, .15, 0, 7);
        K.tegu({ id: 'kell', x: -8.3, z: -5, r: 1.3, label: 'Tõmba kellanööri', fn: () => { const g = G(); g.fx?.('choir'); g.say(g.P, K.pick(['pomm. terve küla kuulis', 'üks löök, rohkem ei julge', 'köster vaatab altkulmu']), 2.6); if (!o.kell) { o.kell = 1; g.add(30, 'lõid kirikukella'); } } });
        K.tegu({ id: 'altar', x: 9.2, z: 0, r: 1.3, label: 'Vaata altarit', fn: () => { const g = G(); g.say(g.P, K.pick(['maalitud rist. vaikne', 'siin ei taha karjuda', 'aken paistab värviliselt']), 2.6); } });
        P.lopp(); K.valgus(0, 6, 0, 0xfff0d4, 10, 18); K.valgus(11, 4, 0, 0xffe6bc, 6, 8);
        K.uks(-2, 7, PI, { to: null, label: 'Mine välja', w: 1.8 });
      } }
    }, tapp: []
  });
  Koht({
    id: 'viru_nigula_kirik_kabel', nimi: 'Maarja kabeli varemed', x: 111245, z: -4720, a: 0, r: 22, kaugus: 350, etak: [470418], takso: [111265, -4745, .9],
    valis(K) {
      const G = () => K.G, maa = (x, z) => G()?.W?.ground ? G().W.ground(...K.linna(x, z)) - K.g.position.y : 0, M = c => K.mat(c), kivi = [0xb8b0a0, 0xa8a090, 0xc4bcac];
      // broken walls stone by stone, a cross in plan
      const muur = (x0, z0, x1, z1, h) => { const L = Math.hypot(x1 - x0, z1 - z0), n = Math.round(L); for (let i = 0; i < n; i++) { const a = i / n, b = (i + 1) / n, X0 = x0 + (x1 - x0) * a, Z0 = z0 + (z1 - z0) * a, X1 = x0 + (x1 - x0) * b, Z1 = z0 + (z1 - z0) * b, y = maa((X0 + X1) / 2, (Z0 + Z1) / 2), H = h * (.6 + ((i * 7) % 5) * .2); K.box(Math.min(X0, X1) - .35, y - .4, Math.min(Z0, Z1) - .35, Math.max(X0, X1) + .35, y + H, Math.max(Z0, Z1) + .35, M(kivi[(i * 5) % 3])); } };
      muur(-8, -2.5, -3, -2.5, 1.1); muur(-8, 2.5, -3, 2.5, .9); muur(-8, -2.5, -8, -.9, 1.3); muur(-8, .9, -8, 2.5, 1.1);
      muur(-3, -2.5, -3, -6, 1); muur(3, -6, 3, -2.5, 1.2); muur(-3, -6, 3, -6, .8);
      muur(-3, 2.5, -3, 6, .9); muur(3, 2.5, 3, 6, 1); muur(-3, 6, -1, 6, .9); muur(1, 6, 3, 6, .9);
      muur(3, -2.5, 6, -2.5, 1.6); muur(3, 2.5, 6, 2.5, 1.6);
      // the end gable still standing
      const y = maa(6, 0), P = pliiats(K); K.box(5.6, y - .5, -3, 6.5, y + 5, 3, M(0xb8b0a0));
      for (const [x, s] of [[5.6, -1], [6.5, 1]]) { const a = [x, y + 5, -3], b = [x, y + 5, 3], c = [x, y + 8.4, 0]; s < 0 ? P.kolm(0xb8b0a0, a, b, c) : P.kolm(0xb8b0a0, b, a, c); aken(P, x, y + 2, 0, s * PI / 2, 1.1, 3.2, 0x55504a); }
      for (const s of [-1, 1]) { const a = [5.55, y + 5, s * 3.1], b = [6.55, y + 5, s * 3.1], c = [6.55, y + 8.55, 0], d = [5.55, y + 8.55, 0]; s > 0 ? P.nel(0x8a8478, a, b, c, d) : P.nel(0x8a8478, b, a, d, c); }
      P.lopp();
      { const z = 8.2, x = 2.6, h = maa(x, z); K.box(x - .05, h, z - .05, x + .05, h + 1.1, z + .05, M(0x3a3a3c), false); K.box(x - .6, h + .85, z - .04, x + .6, h + 1.45, z + .04, M(0x3a3a3c), false); silt(K, 'Maarja kabel', 1.15, .5, x, h + 1.15, z + .05, 0, { bg: '#3a3a3c', fg: '#e8e4d8' }); K.takista(x - .6, h, z - .1, x + .6, h + 1.5, z + .1);
        K.tegu({ id: 'silt', x, z: z + 1, y: h, r: 1.3, label: 'Loe silti', fn: () => G().say(G().P, 'vana palvekoht. ole vaikselt', 2.6) }); }
    }, tapp: []
  });
}
