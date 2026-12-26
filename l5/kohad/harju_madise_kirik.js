// Harju-Madise kirik, the white church on the edge of the old sea cliff and an old seamark: a square west tower with open bell arches and a tall dark spire, a red roof, a many-sided east end; inside a white nave with pews and the pulpit, a bell rope, and up the tower a view over the bay. Frame: the middle of the nave, +x east, +z south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, VA = 0xf2efe6, KIVI = 0xb9b2a2, KAT = 0xa04430, TU = 0x2c3638, PU = 0x6a4428, Y = 17.6;
  const abi = K => {
    const M = c => K.mat(c), kast = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, M(c), s);
    const tahk = (c, ...p) => { const g = new T.BufferGeometry(), v = []; for (let i = 1; i + 1 < p.length; i++) v.push(...p[0], ...p[i], ...p[i + 1]); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(v.length / 3 * 2, 2)); g.computeVertexNormals(); return K.mesh(g, K.mat(c, { side: 2 })); };
    // a round-headed window flat on a wall that looks along a
    const aken = (x, y, z, a, w, h) => { for (const [c, o, d] of [[KIVI, .16, .03], [0x263440, 0, .06]]) { const W = w / 2 + o, s = new T.Shape(); s.moveTo(-W, -o); s.lineTo(W, -o); s.lineTo(W, h - w / 2); s.absarc(0, h - w / 2, W, 0, PI); s.lineTo(-W, -o); const q = K.mesh(new T.ShapeGeometry(s, 8), M(c), x + Math.sin(a) * d, y, z + Math.cos(a) * d); q.rotation.y = a; } };
    return { M, kast, tahk, aken };
  };
  // the tower from the ground to the top of the spire; the belfry is four corner piers, so one sees out from inside
  const torn = K => {
    const { M, kast, tahk, aken } = abi(K), x0 = -18.3, x1 = -13, z0 = -1.9, z1 = 4.05, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
    kast(x0, -3, z0, x1, Y, z1, VA, true);
    for (const y of [7.5, 13, Y - .3]) kast(x0 - .15, y, z0 - .15, x1 + .15, y + .3, z1 + .15, KIVI);
    for (const x of [x0, x1 - .9]) for (const z of [z0, z1 - .9]) kast(x, Y, z, x + .9, 21.4, z + .9, VA, true);
    for (const [a, b, c, d] of [[x0, z0, x1, z0 + .7], [x0, z1 - .7, x1, z1], [x0, z0, x0 + .7, z1], [x1 - .7, z0, x1, z1]]) kast(a, 20.6, b, c, 21.5, d, VA);
    kast(x0 - .25, 21.5, z0 - .25, x1 + .25, 21.85, z1 + .25, KIVI);
    const ring = (r, y, k = 8) => Array.from({ length: k }, (_, i) => { const a = (i + .5) / k * PI * 2; return [cx + Math.sin(a) * r, y, cz + Math.cos(a) * r]; });
    let e = ring(4.0, 21.85, 4); for (const [r, y] of [[2.3, 23.6], [2.1, 25], [2.55, 26], [1.5, 28], [.55, 29], [.7, 30.4], [.06, 36]]) { const n = ring(r, y, e.length == 4 ? 4 : 8); for (let i = 0; i < n.length; i++) tahk(TU, e[i], e[(i + 1) % n.length], n[(i + 1) % n.length], n[i]); e = n; }
    kast(cx - .05, 36, cz - .05, cx + .05, 37.6, cz + .05, 0xc8a040); kast(cx - .05, 36.9, cz - .45, cx + .05, 37, cz + .45, 0xc8a040);
    // clock faces and small windows
    for (const [a, x, z] of [[-H2, x0, cz], [0, cx, z1], [PI, cx, z0]]) { aken(x, 9.2, z, a, .8, 1.8); aken(x, 14.2, z, a, 1, 2.2); }
    return { cx, cz };
  };
  Koht({
    id: 'harju_madise_kirik', nimi: 'Harju-Madise kirik', x: -34998.5, z: 15558.5, a: .4636, r: 30, kaugus: 420, etak: [12703], takso: [-35032, 15553, 1.1],
    kauge(K) { const { kast, tahk } = abi(K); kast(-13, 0, -4.2, 13, 7, 6.6, VA); kast(-18.3, 0, -1.9, -13, 22, 4.05, VA); for (const [a, b] of [[[-18.3, 22, 4.05], [-13, 22, 4.05]], [[-13, 22, 4.05], [-13, 22, -1.9]], [[-13, 22, -1.9], [-18.3, 22, -1.9]], [[-18.3, 22, -1.9], [-18.3, 22, 4.05]]]) tahk(TU, a, b, [-15.65, 36, 1.07]); tahk(KAT, [-13, 7, 6.6], [13, 7, 6.6], [13, 12.5, 1.2], [-13, 12.5, 1.2]); tahk(KAT, [13, 7, -4.2], [-13, 7, -4.2], [-13, 12.5, 1.2], [13, 12.5, 1.2]); },
    valis(K) {
      const G = () => K.G, o = K.o, { M, kast, tahk, aken } = abi(K);
      const maa = (x, z) => { const W = K.G?.W; return W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0; };
      torn(K);
      // nave, chancel, sacristy
      kast(-13, -3, -4.25, 13.3, 7, 6.66, VA, true);
      const E = [[13.3, -3.1], [16.14, -1.43], [16.01, 3.31], [13.4, 5.6]];
      for (let i = 0; i < 3; i++) { const [a, b] = E[i], [c, d] = E[i + 1]; tahk(VA, [a, -3, b], [c, -3, d], [c, 7, d], [a, 7, b]); tahk(KAT, [a, 7, b], [c, 7, d], [13.3, 11.4, 1.2]); }
      for (const [x, z, r] of [[14.2, -.7, 1.7], [14.2, 2.9, 1.7], [15.2, 1.1, 1]]) K.ring(x, z, r, -3, 7);
      const R = 12.6, mz = 1.2; tahk(KAT, [-13.1, 6.9, 7.1], [13.4, 6.9, 7.1], [13.4, R, mz], [-13.1, R, mz]); tahk(KAT, [13.4, 6.9, -4.7], [-13.1, 6.9, -4.7], [-13.1, R, mz], [13.4, R, mz]);
      for (const x of [-13, 13.3]) tahk(VA, [x, 7, 6.66], [x, 7, -4.25], [x, R - .1, mz]);
      tahk(KAT, [13.4, 7, -3.1], [13.4, R, mz], [13.4, 7, 5.6]);
      kast(5.46, -3, -8.7, 11.6, 4, -4.25, VA, true); tahk(KAT, [5.3, 3.9, -8.9], [8.5, 6.4, -8.9], [8.5, 6.4, -4.25], [5.3, 3.9, -4.25]); tahk(KAT, [8.5, 6.4, -8.9], [11.8, 3.9, -8.9], [11.8, 3.9, -4.25], [8.5, 6.4, -4.25]); tahk(VA, [5.46, 4, -8.7], [11.6, 4, -8.7], [8.5, 6.3, -8.7]); aken(8.5, 1.2, -8.7, PI, .9, 1.6);
      // plinth, buttresses and windows
      kast(-13.1, -3, -4.35, 13.4, .5, 6.76, KIVI);
      for (const x of [-9, -2.5, 4, 10.5]) aken(x, 2, 6.66, 0, 1.4, 3.6); for (const x of [-9, -2.5]) aken(x, 2, -4.25, PI, 1.4, 3.6); aken(16.08, 2.2, .9, H2, 1, 2.8);
      for (const x of [-12.9, -5.8, .8, 7.3, 12.6]) kast(x - .4, -3, 6.6, x + .4, 4.6, 7.25, VA, true);
      // the west door at the foot of the tower, at the height of the ground there, with two stone steps
      { const h = maa(-19, 1.07); aken(-18.3, h, 1.07, -H2, 2.2, 3.6); kast(-18.4, h - .3, .27, -18.32, h + 2.6, 1.87, 0x5a3422); kast(-18.43, h - .3, 1.05, -18.4, h + 2.6, 1.09, 0x2a1a10); kast(-19.1, h - 1, -.2, -18.3, h + .06, 2.34, 0x9a9488);
        K.uks(-18.3, 1.07, -H2, { to: 'kirik', label: 'Astu kirikusse', y: h }); }
      K.tegu({ id: 'pank', x: -20.3, z: 3.6, y: maa(-20.3, 3.6), r: 2.2, label: 'Vaata panga poole', fn: () => { const g = G(); g.say(g.P, K.pick(['meri oli kunagi siinsamas', 'tuul puhub aju puhtaks', 'siit kukuks pikalt']), 2.4); if (!o.pank) { o.pank = 1; g.add(40, 'seisid panga peal'); } } });
    },
    sees: {
      kirik: { valgus: { taevas: 0xfff6e4, maa: 0x8a7a64, jou: 1 }, tee(K) {
        const G = () => K.G, o = K.o, { M, kast, tahk, aken } = abi(K), H = 6;
        K.pind(-12.6, -3.8, 12.6, 6.2, 0);
        kast(-13, -.1, -4.2, 13, 0, 6.6, 0x8a8478); for (let x = -12; x < 12.5; x += 2) kast(x, 0, .5, x + 1, .005, 1.9, 0x7a2a30);
        kast(-13, 0, -4.2, 13, H, -3.8, VA, true); kast(-13, 0, 6.2, 13, H, 6.6, VA, true); kast(-13, 0, -3.8, -12.6, H, 6.2, VA, true); kast(12.6, 0, -3.8, 13, H, 6.2, VA, true);
        // a flat wooden vault
        tahk(0xd8c8a4, [-12.6, H, -3.8], [12.6, H, -3.8], [12.6, H + 1.4, -.6], [-12.6, H + 1.4, -.6]); tahk(0xd8c8a4, [-12.6, H + 1.4, -.6], [12.6, H + 1.4, -.6], [12.6, H + 1.4, 3], [-12.6, H + 1.4, 3]); tahk(0xd8c8a4, [-12.6, H + 1.4, 3], [12.6, H + 1.4, 3], [12.6, H, 6.2], [-12.6, H, 6.2]); for (const x of [-12.6, 12.6]) tahk(VA, [x, H, -3.8], [x, H + 1.4, -.6], [x, H + 1.4, 3], [x, H, 6.2]);
        for (let x = -9; x <= 9; x += 4.5) kast(x - .1, H + 1.2, -.6, x + .1, H + 1.4, 3, PU);
        for (const x of [-9, -3, 3, 9]) { aken(x, 1.6, 6.2, PI, 1.2, 3.4); aken(x, 1.6, -3.8, 0, 1.2, 3.4); }
        K.valgus(-6, 4.5, 1.2, 0xfff0d0, 9, 14); K.valgus(5, 4.5, 1.2, 0xfff0d0, 9, 14); K.valgus(11, 3, 1.2, 0xffd890, 6, 6);
        kast(-12.6, 0, .6, -12.55, 2.5, 1.8, 0x4a2a1a); K.uks(-12.6, 1.2, H2, { to: null, label: 'Mine välja' });
        kast(-12.6, 0, -3.3, -12.55, 2.3, -2.2, 0x4a2a1a); K.uks(-12.6, -2.75, H2, { to: 'torn', label: 'Roni torni' });
        // pews
        for (let x = -7.5; x <= 4.5; x += 1.6) for (const [z0, z1] of [[-3.4, .2], [2.2, 5.8]]) { kast(x - .25, .4, z0, x + .25, .48, z1, PU); kast(x - .32, .48, z0, x - .22, 1.05, z1, PU); for (const z of [z0, z1 - .1]) kast(x - .32, 0, z, x + .28, .7, z + .1, 0x54341c); K.takista(x - .32, 0, z0, x + .25, .6, z1); }
        K.iste(-2.7, -.05, H2, { h: .48 }); K.iste(-2.7, 2.45, H2, { h: .48 });
        // altar with the painted shrine, candles, the carved pulpit
        kast(9.6, 0, -.8, 12.6, .2, 3.2, 0x9a9488); K.pind(9.6, -.8, 12, 3.2, .2); kast(11.5, .2, .1, 12.4, 1.2, 2.3, VA, true); kast(11.45, 1.2, .05, 12.45, 1.26, 2.35, 0x8a2430);
        kast(12.45, 1.3, 0, 12.6, 4.4, 2.4, 0xc8a040); kast(12.4, 1.6, .4, 12.46, 3.9, 2, 0x2a3458); kast(12.37, 1.9, 1.15, 12.41, 3.6, 1.25, 0xf0d8a0); kast(12.37, 3.0, .75, 12.41, 3.1, 1.65, 0xf0d8a0); tahk(0xc8a040, [12.5, 4.4, -.1], [12.5, 4.4, 2.5], [12.5, 5.3, 1.2]);
        const leegid = []; for (const z of [.4, 2]) { kast(11.6, 1.26, z - .03, 11.66, 1.7, z + .03, 0xf4f0e0); const f = K.mesh(new T.ConeGeometry(.04, .12, 6), K.mat(0xffc040, { emissive: 0xff9020 }), 11.63, 1.78, z); K.lahti(f); f.visible = !!o.kuunal; leegid.push(f); }
        K.tegu({ id: 'kuunal', x: 10.8, z: 1.2, y: .2, r: 1.2, label: 'Süüta küünlad', on: () => !o.kuunal, fn: () => { const g = G(); o.kuunal = 1; leegid.forEach(f => f.visible = true); g.say(g.P, 'tulgu Opelile tervist', 2.4); g.add(50, 'süütasid küünlad'); } });
        K.mesh(K.cyl(.75, .6, 1.1, 8), M(0x8a5a2a), 8.4, 1.75, -2.9); K.mesh(K.cyl(.14, .2, 1.2, 8), M(0x54341c), 8.4, .6, -2.9); for (let i = 0; i < 5; i++) kast(7.85 + i * .26, 1.45, -2.22, 8.01 + i * .26, 2.05, -2.2, 0xc8a040); kast(7.6, 3.4, -3.6, 9.2, 3.6, -2.2, 0x8a5a2a); K.ring(8.4, -2.9, .8, 0, 2.5);
        K.tegu({ id: 'kantsel', x: 8.4, z: -1.5, r: 1.1, label: 'Vaata kantslit', fn: () => { const g = G(); g.say(g.P, K.pick(['nikerdatud nagu vanaema kapp', 'sinna ma ei roni', 'siit saaks hea toosti']), 2.4); } });
        const Kk = K.inimene({ x: 6.6, z: 3.4, a: -1.9, nimi: 'köster Jüri', pose: 'seisab', jutt: ['siin on vaikne, hoia nii', 'meremehed sihtisid meie torni', 'torn on kõrgemal kui sinu plaanid', 'köis on kella jaoks, mitte kiikumiseks', 'Matiase legend: pääses merehädast, ehitas kiriku'], look: { top: 0x22262c, hair: 0xc0c0c0, age: 69, glasses: 1 } });
        kast(-11.63, 1.1, -3.45, -11.57, H, -3.39, 0xc8b080); K.mesh(new T.TorusGeometry(.12, .035, 5, 10), M(0x8a2430), -11.6, 1.1, -3.42);
        K.tegu({ id: 'kell', x: -11.2, z: -2.9, r: .9, label: 'Tõmba kellaköit', fn: () => { const g = G(), n = o.kell = (o.kell || 0) + 1; g.varu?.helid?.mangi('klirin', g.P.p.x, g.P.p.z, 1); g.say(g.P, n > 3 ? 'aitab, küla ärkab' : 'PIM PAMM', 2); if (n > 3) g.say(Kk, 'LASE LAHTI', 2.2); if (n == 1) g.add(70, 'lõid kirikukella'); } });
      } },
      torn: { auk: false, valis: true, valgus: { taevas: 0xeef2ff, maa: 0x8a8a80, jou: 1 }, tee(K) {
        const G = () => K.G, o = K.o, { M, kast } = abi(K);
        torn(K);
        K.pind(-17.4, -3, -13.9, 3.15, Y); kast(-17.9, Y, -1.5, -13.4, Y + .03, 3.65, 0x8a6a48);
        for (const [a, b, c, d] of [[-17.95, -1.55, -13.35, -1.45], [-17.95, 3.6, -13.35, 3.7], [-17.95, -1.55, -17.85, 3.7], [-13.45, -1.55, -13.35, 3.7]]) { kast(a, Y + 1, b, c, Y + 1.1, d, PU); K.takista(a - .25, Y - .2, b - .25, c + .25, Y + 1.4, d + .25); }
        kast(-14.3, Y + .03, -3, -13.5, Y + .06, -.2, 0x3a2a1c); K.uks(-13.9, -.6, -H2, { to: 'kirik', label: 'Mine alla', y: Y });
        const kell = K.mesh(K.cyl(.3, .55, .8, 12), M(0x8a6a2a), -15.65, 20, 1.07); kast(-16.6, 20.45, 1.02, -14.7, 20.55, 1.12, PU); K.lahti(kell);
        let t = 0; K.tick(dt => { if (t <= 0) return; t -= dt; kell.rotation.x = Math.sin(t * 6) * .35 * Math.min(1, t); });
        K.tegu({ id: 'vaade', x: -17, z: 1.07, y: Y, r: 1.4, label: 'Vaata Pakri lahte', fn: () => { const g = G(); g.say(g.P, K.pick(['näen merd. ja veel merd', 'seal kuskil on Paldiski', 'Opel on siit sipelgas', 'meremehed, siin ma olen']), 2.6); if (!o.vaade) { o.vaade = 1; g.add(100, 'ronisid kiriku torni'); } } });
        K.tegu({ id: 'kelluke', x: -15.65, z: 1.07, y: Y, r: 1.2, label: 'Koputa vastu kella', fn: () => { const g = G(); t = 2.5; g.varu?.helid?.mangi('klirin', g.P.p.x, g.P.p.z, 1); g.say(g.P, 'kõrvad undavad', 1.8); } });
      } }
    }, tapp: []
  });
}
