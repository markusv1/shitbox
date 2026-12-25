// Võnnu Jakobi kirik: a long pale country church with a broad cross arm, the west tower with a curved spire behind a straight attic that carries two little wooden turrets; inside white vault, pews, pulpit, crucifixion altar, angel memorial, organ. Frame: the west front, +z out, +x south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const KR = 0xe9e2cf, VA = 0xf6f2e6, SK = 0x8d8a82, KT = 0x8e4436, TK = 0x6f8a80, KL = 0x35434f, KU = 0xc9a03a, TU = 0x4a2e1c, PU = 0x8a2c30;
  const Pliiats = K => {
    const B = new Map(), kolm = (m, a, b, c) => { let q = B.get(m); if (!q) B.set(m, q = []); q.push(...a, ...b, ...c); }, nel = (m, a, b, c, d) => { kolm(m, a, b, c); kolm(m, a, c, d); };
    return { kolm, nel,
      kast(m, x0, y0, z0, x1, y1, z1) { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      toru(m, x, y, z, r0, r1, h, n = 8, a0 = 0) { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } },
      lopp() { for (const [m, p] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); K.mesh(g, typeof m == 'number' ? K.mat(m) : m); } } };
  };
  const kaar = (P, m, x, y, z, a, w, h, d) => { const c = Math.cos(a), s = Math.sin(a), l = [[-w / 2, 0], [w / 2, 0]]; for (let i = 0; i <= 8; i++) { const q = i / 8 * PI; l.push([Math.cos(q) * w / 2, h - w / 2 + Math.sin(q) * w / 2]); } const p = ([i, j]) => [x + i * c + d * s, y + j, z - i * s + d * c]; for (let i = 0; i < l.length; i++) P.kolm(m, p([0, h * .45]), p(l[i]), p(l[(i + 1) % l.length])); };
  const aken = (P, x, y, z, a, w, h) => { kaar(P, VA, x, y - .2, z, a, w + .45, h + .45, .04); kaar(P, KL, x, y, z, a, w, h, .08); const c = Math.cos(a), s = Math.sin(a), kp = (i0, j0, i1, j1) => { const p = (i, j) => [x + i * c + .1 * s, y + j, z - i * s + .1 * c]; P.nel(VA, p(i0, j0), p(i1, j0), p(i1, j1), p(i0, j1)); }; kp(-.04, 0, .04, h - .1); for (let j = 1; j < h - .3; j += 1) kp(-w / 2, j, w / 2, j + .07); };
  const taht = (P, x, y, z) => { for (let i = 0; i < 3; i++) { const a = i / 3 * PI, c = Math.cos(a) * .42, s = Math.sin(a) * .42, c2 = -Math.sin(a) * .07, s2 = Math.cos(a) * .07; P.nel(KU, [x - c, y - s, z], [x + c2, y + s2, z], [x + c, y + s, z], [x - c2, y - s2, z]); } };
  const viil = (P, x0, x1, z0, z1, e, r, m = KT) => { const c = (x0 + x1) / 2; P.nel(m, [x1 + .4, e - .2, z1], [x1 + .4, e - .2, z0], [c, r, z0], [c, r, z1]); P.nel(m, [x0 - .4, e - .2, z0], [x0 - .4, e - .2, z1], [c, r, z1], [c, r, z0]); P.kolm(KR, [x0, e, z1], [x1, e, z1], [c, r, z1]); P.kolm(KR, [x1, e, z0], [x0, e, z0], [c, r, z0]); };
  const sein = (P, x0, z0, x1, z1, h) => { P.nel(KR, [x0, 0, z0], [x1, 0, z1], [x1, h, z1], [x0, h, z0]); P.nel(SK, ...[[x0, z0, -.3], [x1, z1, -.3], [x1, z1, .7], [x0, z0, .7]].map(([x, z, y]) => { const L = Math.hypot(x1 - x0, z1 - z0); return [x - (z1 - z0) / L * .1, y, z + (x1 - x0) / L * .1]; })); P.nel(VA, ...[[x0, z0, h - .35], [x1, z1, h - .35], [x1, z1, h], [x0, z0, h]].map(([x, z, y]) => { const L = Math.hypot(x1 - x0, z1 - z0); return [x - (z1 - z0) / L * .15, y, z + (x1 - x0) / L * .15]; })); };
  const RING = [[-8.2, 0], [8.2, 0], [8.2, -24], [19.7, -25.5], [19.7, -43.3], [3.6, -43.3], [3.6, -48], [-7.7, -48], [-7.7, -41.4], [-22, -41.2], [-22, -24], [-8.2, -24]];
  const kere = (P, lahe) => {
    for (let i = 0; i < RING.length; i++) { const [ax, az] = RING[i], [bx, bz] = RING[(i + 1) % RING.length]; if (lahe) sein(P, ax, az, bx, bz, 10.5); else P.nel(KR, [ax, 0, az], [bx, 0, bz], [bx, 10.5, bz], [ax, 10.5, az]); }
    viil(P, -8.2, 8.2, -38, -.3, 10.5, 16.8);
    { const z0 = -43.3, z1 = -24.5, c = -34; P.nel(KT, [-22.4, 10.3, z1 + .4], [19.9, 10.3, z1 - .6], [19.9, 16, c], [-22.4, 16, c]); P.nel(KT, [19.9, 10.3, z0 - .4], [-22.4, 10.3, z0 + 1.7], [-22.4, 16, c], [19.9, 16, c]); P.kolm(KR, [19.7, 10.5, z1 - 1], [19.7, 10.5, z0], [19.7, 16, c]); P.kolm(KR, [-22, 10.5, z0 + 2], [-22, 10.5, z1 + .5], [-22, 16, c]); }
    viil(P, -7.7, 3.6, -48, -40, 8.8, 13.5);
    P.kast(KR, -8.2, 10.5, -.6, 8.2, 14, 0); P.kast(VA, -8.5, 14, -.75, 8.5, 14.45, .25); P.kast(VA, -8.4, 10.3, -.1, 8.4, 10.75, .2);
    for (const x of [-7.3, 7.3]) { P.toru(0xb08a5c, x, 14.4, -.25, .75, .75, 1.7, 6); P.toru(VA, x, 16.1, -.25, .9, .9, .18, 6); P.toru(TK, x, 16.28, -.25, .85, 0, 1.7, 6); if (lahe) { P.kast(TU, x - .04, 17.9, -.29, x + .04, 18.7, -.21); taht(P, x, 18.9, -.25); kaar(P, KL, x, 14.8, .4, 0, .45, 1, .05); } }
    P.kast(KR, -4, 10, -8, 4, 21.5, -.35); P.kast(VA, -4.3, 21.5, -8.3, 4.3, 22, -.1); P.kast(VA, -4.15, 16.2, -8.15, 4.15, 16.5, -.2);
    P.toru(TK, 0, 22, -4.2, 4.6 * Math.SQRT1_2 * 1.3, 2.6, 1.6, 8, PI / 8); P.toru(TK, 0, 23.6, -4.2, 2.6, 1.5, 2, 8, PI / 8); P.toru(TK, 0, 25.6, -4.2, 1.5, .8, 2.6, 8, PI / 8); P.toru(TK, 0, 28.2, -4.2, .8, .12, 3.6, 8, PI / 8); P.toru(KU, 0, 31.7, -4.2, .28, .28, .45, 6); P.kast(KU, -.06, 32, -4.26, .06, 33.4, -4.14); P.kast(KU, -.45, 32.8, -4.25, .45, 32.93, -4.15);
    if (!lahe) { for (const [a, x, z] of [[0, 0, -.3], [H2, 4.05, -4.2], [-H2, -4.05, -4.2], [PI, 0, -8.05]]) kaar(P, KL, x, 17.2, z, a, 1.8, 3.6, .05); return; }
    for (const [a, x, z] of [[0, 0, -.35], [H2, 4, -4.2], [-H2, -4, -4.2], [PI, 0, -8]]) { const c = Math.cos(a), s = Math.sin(a); for (const i of [-.95, .95]) aken(P, x + i * c, 17, z - i * s, a, 1.1, 3.3); }
    aken(P, 0, 11.3, 0, 0, 1.5, 2.6);
    for (const x of [-5.4, 5.4]) aken(P, x, 2.4, 0, 0, 1.6, 5);
    kaar(P, SK, 0, 0, 0, 0, 3.6, 5, .06); kaar(P, VA, 0, 0, 0, 0, 3, 4.6, .09); kaar(P, TU, 0, 0, 0, 0, 2.4, 4.1, .12); P.kast(0x2a1a10, -.04, 0, .1, .04, 3, .15); for (const x of [-.25, .25]) P.kast(KU, x - .05, 1.2, .1, x + .05, 1.35, .17);
    for (const s of [-1, 1]) { for (const z of [-5, -12, -19]) aken(P, s * 8.2, 2.6, z, s * H2, 1.7, 5.4); P.kast(SK, s * 8.2 - .4, 0, -15.9, s * 8.2 + .4, 6.5, -15.1); P.kast(SK, s * 8.2 - .4, 0, -8.9, s * 8.2 + .4, 6.5, -8.1); }
    kaar(P, SK, 8.2, 0, -22, H2, 2.4, 3.6, .08); kaar(P, TU, 8.2, 0, -22, H2, 1.6, 3.1, .12);
    for (const [a, x] of [[H2, 19.7], [-H2, -22]]) { for (const z of [-29, -39]) aken(P, x, 2.6, z, a, 1.7, 5.2); aken(P, x, 3.6, -34, a, 2.1, 5.6); aken(P, x, 11.3, -34, a, 1.1, 2.2); }
    for (const x of [-15, 14]) { aken(P, x, 2.6, x > 0 ? -25.5 + .7 : -24, 0, 1.6, 5); aken(P, x, 2.6, -43.3, PI, 1.6, 5); }
    for (const x of [-4.8, .8]) aken(P, x, 2.4, -48, PI, 1.3, 4.2);
  };
  const h = (K, n) => K.G?.fx?.(n);
  Koht({
    id: 'vonnu_kirik', nimi: 'Võnnu kirik', x: 136357, z: 123589.4, a: -1.1345, r: 60, kaugus: 900, etak: [703449], takso: [136303, 123593, 1.9], tapp: [],
    valis(K) {
      const P = Pliiats(K); kere(P, 1);
      P.toru(0x5a4632, 15, 0, 12, .8, .55, 4.5, 8); for (const [x, y, z, r] of [[15, 3.8, 12, 4.2], [17.5, 5.5, 11, 3], [12.8, 5.8, 13.5, 2.8]]) { P.toru(0x4c6a34, x, y, z, r * .6, r, r * .6, 8); P.toru(0x57773a, x, y + r * .6, z, r, 0, r * .9, 8); } K.ring(15, 12, .9, -1, 5);
      P.nel(0xa59a86, [-1.6, .05, 14], [1.6, .05, 14], [1.6, .05, .2], [-1.6, .05, .2]); P.lopp();
      for (const [x0, z0, x1, z1] of [[-8.2, -24, 8.2, -.1], [-22, -41.2, 19.7, -24], [-7.7, -48, 3.6, -41]]) K.takista(x0, -2, z0, x1, 12, z1);
      K.pind(-1.8, -.2, 1.8, 2, .05);
      K.uks(0, .3, 0, { to: 'kirik', label: 'Astu kirikusse', w: 2.4 });
      const mees = K.inimene({ x: 4.6, z: 4, a: -.4, nimi: 'kirikuvaht', pose: 'seisab', look: { top: 0x3c4434, hair: 0xb8b8b8, age: 66 }, jutt: ['kaks torni. need väikesed loevad ka', 'suur torn keskel, pojad kõrval', 'maakirik, aga mahub terve vald', 'tule sisse, tasa', 'tamm on vanem kui su opel'] });
      K.tegu({ id: 'tornid', x: -5, z: 6, r: 2, label: 'Loe torne', fn: () => { const n = K.o.torn = (K.o.torn || 0) + 1; K.G.say(K.G.P, ['üks suur, kaks tillukest', 'kokku kolm v', 'ütleme kaks ja pool'][Math.min(2, n - 1)], 2.4); if (n == 3) { K.G.say(mees, 'ära hakka vaidlema', 2.4); K.G.add(30, 'lugesid tornid üle'); } } });
      K.tegu({ id: 'tamm', x: 13.6, z: 12, r: 2, label: 'Kallista tamme', fn: () => { K.G.say(K.G.P, K.pick(['käed ei ulatu ümber', 'hea jahe tamm', 'tamm ei kallista vastu']), 2.4); if (!K.o.tamm) { K.o.tamm = 1; K.G.add(40, 'kallistasid tamme'); } } });
    },
    kauge(K) { World.ground(136357, 123589.4); const P = Pliiats(K); kere(P, 0); P.lopp(); },
    sees: {
      kirik: { valgus: { taevas: 0xfff6e4, maa: 0x8a7a66 }, tee(K) {
        const P = Pliiats(K), o = K.o, G = () => K.G, SE = K.mat(0xf1ede0, { emissive: 0x2c2a25 }), tk = (x0, z0, x1, z1, y1 = 6) => K.takista(x0, 0, z0, x1, y1, z1);
        const tegu = (id, x, z, label, fn, r = 1.6) => K.tegu({ id, x, z, r, label, fn }), Y = 8.5;
        const W = [[-7.8, -.5], [7.8, -.5], [7.8, -24], [15, -26], [15, -40], [6, -40], [3.5, -45], [-3.5, -45], [-6, -40], [-15, -40], [-15, -24], [-7.8, -24]];
        for (let i = 0; i < W.length; i++) { const [ax, az] = W[i], [bx, bz] = W[(i + 1) % W.length], L = Math.hypot(bx - ax, bz - az), nx = -(bz - az) / L, nz = (bx - ax) / L; P.nel(SE, [bx, 0, bz], [ax, 0, az], [ax, Y, az], [bx, Y, bz]); K.kastR((ax + bx) / 2 + nx * .3, (az + bz) / 2 + nz * .3, Math.atan2(nx, nz), L / 2, .25, 0, Y, K.mat(0xf1ede0), true); }
        K.pind(-15, -45, 15, -.5, 0);
        P.nel(0x96795a, [-15, 0, -.5], [15, 0, -.5], [15, 0, -45], [-15, 0, -45]); P.nel(0x8f2e2c, [-.8, .012, -1], [.8, .012, -1], [.8, .012, -36], [-.8, .012, -36]); P.nel(0xbdb6a6, [-6, .02, -36], [6, .02, -36], [3.5, .02, -45], [-3.5, .02, -45]);
        for (let i = 0; i < 8; i++) { const p = i => { const q = PI - i / 8 * PI; return [Math.cos(q) * 7.8, Y + Math.sin(q) * 3]; }, [ax, ay] = p(i), [bx, by] = p(i + 1); P.nel(SE, [ax, ay, -.5], [ax, ay, -40], [bx, by, -40], [bx, by, -.5]); P.kolm(SE, [0, Y, -.5], [ax, ay, -.5], [bx, by, -.5]); P.kolm(SE, [0, Y, -40], [bx, by, -40], [ax, ay, -40]); for (const z of [-8, -16, -24, -32]) P.nel(0xcbb98f, [ax, ay - .12, z + .12], [ax, ay - .12, z - .12], [bx, by - .12, z - .12], [bx, by - .12, z + .12]); }
        for (const s of [-1, 1]) { P.nel(SE, ...(s < 0 ? [[-15, Y, -24], [-15, Y, -40], [-7.8, Y, -40], [-7.8, Y, -24]] : [[7.8, Y, -24], [7.8, Y, -40], [15, Y, -40], [15, Y, -24]])); P.nel(SE, [-7.8, Y, -40], [7.8, Y, -40], [3.5, Y, -45], [-3.5, Y, -45]);
          for (const z of [-5, -12, -19]) aken(P, s * 7.78, 1.8, z, -s * H2, 1.5, 4.8); for (const z of [-29, -36]) aken(P, s * 14.98, 1.8, z, -s * H2, 1.5, 4.6); aken(P, s * 4.75, 1.8, -42.45, -s * 1.11, 1.1, 4.2); }
        kaar(P, TU, 0, 0, -.5, PI, 2.4, 3.6, .04); K.uks(0, -.8, PI, { to: null, label: 'Mine välja', w: 2.4 });
        const pk = []; for (let i = 0; i < 9; i++) for (const s of [-1, 1]) pk.push([s * 3.6, -9 - i * 2.1, PI]); K.kobar('kirikupink', pk, { w: 4.6, col: 0x8a6a45 });
        for (const s of [-1, 1]) K.kobar('kirikupink', [0, 1, 2].map(i => [s * 11.6, -31.6 - i * 2.8, -s * H2]), { w: 2.6, col: 0x8a6a45 });
        for (const [x, z] of [[1.8, -9], [-1.8, -15.3], [3, -21.6], [-3, -25.8]]) K.iste(x, z, PI, { h: .45 });
        P.kast(0xf4f1e8, -1.4, 0, -42, 1.4, 1.05, -41.1); P.kast(PU, -.45, .3, -41.11, .45, 1.06, -41.08); P.kast(KU, -.05, .4, -41.08, .05, .95, -41.06); P.kast(KU, -.25, .72, -41.08, .25, .82, -41.06); tk(-1.5, -42.1, 1.5, -41, 1.5);
        P.kast(TU, -2.2, 0, -44.9, 2.2, 1.6, -44.5); P.kast(TU, -1.9, 1.6, -44.9, 1.9, 6.6, -44.65); P.kast(KU, -1.5, 2, -44.66, 1.5, 6.1, -44.62); P.kast(0x2b3556, -1.32, 2.18, -44.63, 1.32, 5.92, -44.6); P.kast(0x8a5a40, -1.32, 2.18, -44.605, 1.32, 3, -44.59);
        P.kast(0x3a2418, -.07, 2.6, -44.6, .07, 5.5, -44.57); P.kast(0x3a2418, -.8, 4.6, -44.6, .8, 4.72, -44.57); P.kast(0xe7c7a4, -.11, 3.4, -44.57, .11, 4.6, -44.55); P.kast(0xe7c7a4, -.7, 4.55, -44.57, .7, 4.67, -44.55); P.kast(0xe7c7a4, -.12, 4.72, -44.57, .12, 4.98, -44.55);
        for (const [x, c] of [[-.75, 0x2c4a6e], [.7, PU], [.35, 0x3c5a34]]) P.toru(c, x, 2.5, -44.56, .25, .06, 1.1, 5);
        for (const s of [-1, 1]) { P.toru(KU, s * 1.9, 1.6, -44.6, .14, .12, 4.8, 8); P.toru(KU, s * 1.9, 6.4, -44.6, .28, 0, .7, 6); P.toru(KU, s * .9, 1.05, -41.5, .09, .04, .35, 6); P.toru(0xffe9a0, s * .9, 1.4, -41.5, .05, 0, .16, 5); tk(s * 2 - .5, -45, s * 2 + .5, -44.4, 3); }
        P.kolm(KU, [-1.9, 6.6, -44.63], [1.9, 6.6, -44.63], [0, 7.8, -44.63]);
        { const x = -6.2, z = -23; P.toru(TU, x, 0, z, .3, .25, 1.6, 8); P.toru(KU, x, 1.4, z, .3, .9, .4, 8, PI / 8); P.toru(TU, x, 1.8, z, .95, .95, 1.05, 8, PI / 8); P.toru(KU, x, 2.85, z, 1.02, 1.02, .08, 8, PI / 8); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; P.kast(KU, x + Math.sin(a) * .9 - .06, 2.05, z + Math.cos(a) * .9 - .06, x + Math.sin(a) * .9 + .06, 2.55, z + Math.cos(a) * .9 + .06); } P.toru(TU, x, 5, z, 1.1, .1, .8, 8, PI / 8); K.ring(x, z, 1, 0, 4); }
        { const x = 12.2, z = -27.8; P.kast(0xd9d6cf, x - .8, 0, z - .5, x + .8, 1.1, z + .5); P.kast(0xbfbab0, x - .5, 1.1, z - .3, x + .5, 1.3, z + .3); P.toru(0xf4f2ec, x, 1.3, z, .34, .16, 1.1, 8); P.toru(0xf4f2ec, x, 2.45, z, .15, .15, .3, 8); for (const s of [-1, 1]) P.kolm(0xf4f2ec, [x, 2.3, z - .05], [x + s * .9, 2.9, z - .05], [x + s * .35, 1.7, z - .05]), P.kolm(0xf4f2ec, [x, 2.3, z - .06], [x + s * .35, 1.7, z - .06], [x + s * .9, 2.9, z - .06]); tk(x - .85, z - .55, x + .85, z + .55, 3); }
        { const y = 4.6; P.kast(SE, -7.8, y - .35, -5, 7.8, y, -.5); P.kast(0xb8a57c, -7.8, y, -5.1, 7.8, y + .9, -4.95); P.kast(TU, -7.8, y + .9, -5.15, 7.8, y + 1.02, -4.9); for (const x of [-3, 3]) { P.toru(SE, x, 0, -4.9, .18, .16, y - .35, 8); K.ring(x, -4.9, .22, 0, 4); }
          P.kast(0xe8e2d0, -3.6, y, -2, 3.6, y + 1.4, -.55); for (const [cx, w, hh, n] of [[0, 2, 2.9, 7], [-2.4, 1.8, 2.3, 6], [2.4, 1.8, 2.3, 6]]) { for (let i = 0; i < n; i++) { const q = i / (n - 1) - .5; P.toru(0xc4ccd2, cx + q * (w - .25), y + 1.4, -1.3, .1, .1, hh * (1 - Math.abs(q) * .5), 6); } P.kast(KU, cx - w / 2, y + hh + 1.4, -1.55, cx + w / 2, y + hh + 1.65, -1.05); } }
        for (const z of [-12, -27]) { P.toru(0x8a6a2a, 0, 8.2, z, .03, .03, 3.2, 4); P.toru(KU, 0, 7.5, z, .1, .3, .7, 8); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2, X = Math.sin(a), Z = z + Math.cos(a); P.kast(KU, X * .5 - .04, 7.9, z + Math.cos(a) * .5 - .04, X * .5 + .04, 7.98, z + Math.cos(a) * .5 + .04); P.toru(KU, X, 7.9, Z, .04, .12, .1, 6); P.toru(0xfff2c8, X, 8, Z, .045, .02, .35, 5); } }
        P.kast(0x2c2c30, -6.6, 0, -6.7, -6.5, 1, -6.6); P.kast(0x2c2c30, -7.1, 1, -6.95, -6, 1.06, -6.35); tk(-7.15, -7, -5.95, -6.3, 1.3); for (let i = 0; i < 8; i++) P.toru(0xf4eede, -6.95 + (i % 4) * .26, 1.06, -6.8 + (i >> 2) * .3, .035, .035, .14 + (i % 3) * .04, 5);
        P.kast(TU, 2.1, 0, -3.2, 2.55, 1.05, -2.8); P.kast(KU, 2.2, 1.05, -3.08, 2.45, 1.07, -2.92); tk(2.1, -3.2, 2.55, -2.8, 1.2);
        P.toru(0xc8b184, 6.8, 1.4, -2.2, .03, .03, 6, 5); P.toru(PU, 6.8, 1.2, -2.2, .08, .08, .5, 8);
        P.lopp(); K.valgus(0, 7, -18, 0xfff0d4, 14, 28); K.valgus(0, 6, -40, 0xffe6bc, 9, 16); K.valgus(0, 3, -4, 0xffdca8, 3, 9);
        const leek = new T.Mesh(new T.ConeGeometry(.04, .14, 5), new T.MeshBasicMaterial({ color: 0xffd060 })); leek.position.set(-6.15, 1.3, -6.5); leek.visible = !!o.kuunal; K.g.add(leek); K.lahti(leek);
        const opet = K.inimene({ x: 2.8, z: -39.5, a: -.2, nimi: 'õpetaja', pose: 'seisab', look: { top: 0x121214, hair: 0x8a8278, age: 52 }, jutt: ['ristikujuline, mahub palju rahvast', 'su sõbrad võivad ka tulla', 'ingel valvab, ära näpi', 'opeli eest võin ka palvetada'] });
        K.inimene({ x: -2.6, z: -13.2, a: PI, nimi: 'memm', pose: 'istub', look: { top: 0x4a3a5a, hair: 0xe0e0e0, glasses: 1, age: 80, female: 1 }, jutt: ['tasem, poeg', 'see pink on soojem', 'ma istun siin igal pühapäeval', 'kas sa sõid midagi v'] });
        const org = K.inimene({ x: 4.4, z: -3, a: PI, nimi: 'organist', pose: 'seisab', look: { top: 0x2f3a58, hair: 0x6a4a2a, age: 40 }, jutt: ['orel on väga selge häälega', 'ära puutu registreid', 'ma harjutan, kuni keegi nuriseb'] });
        tegu('orel', 0, -6, 'Palu orelimängu', () => { for (const s of [0, 1.4, 2.8]) G().hiljem(s, () => G().varu.helid?.mangi('orel', G().P.p.x, G().P.p.z, .8)); G().say(org, K.pick(['kuula nüüd', 'see on lühike lugu', 'jalad ka mängivad']), 2.6); if (!o.orel) { o.orel = 1; G().add(70, 'kuulasid orelit'); } });
        tegu('kell', 6.4, -2.6, 'Tõmba kellaköit', () => { const n = o.kell = (o.kell || 0) + 1; for (let i = 0; i < 4; i++) G().hiljem(i * 1.1, () => G().varu.helid?.mangi('kell', G().P.p.x, G().P.p.z, .8)); G().toast(['BIMM... BAMM...', 'vald kuulis ära', 'keegi pani juba lipsu ette'][(n - 1) % 3]); if (n == 1) G().add(120, 'helistasid Võnnu kella'); }, 1.8);
        tegu('kuunal', -6.5, -5.8, 'Süüta küünal', () => { leek.visible = true; o.kuunal = 1; G().say(G().P, K.pick(['poiste eest', 'et opel käiks', 'et pea ei valutaks']), 2.4); if (!o.kuunal2) { o.kuunal2 = 1; G().add(50, 'süütasid küünla'); } }, 1.4);
        tegu('korjandus', 2.3, -2.3, 'Pane euro karpi', () => { if (!G().maksa?.(1)) return G().say(G().P, 'tasku on tühi', 2); h(K, 'cash'); G().say(G().P, K.pick(['katuse jaoks', 'võta, ära küsi', 'see oli õlleraha']), 2); if (!o.euro) { o.euro = 1; G().add(80, 'toetasid kirikut'); } }, 1.3);
        tegu('ingel', 12.2, -29.4, 'Vaata inglit', () => { G().say(G().P, K.pick(['väga valge', 'ta vaatab mulle otsa', 'ma ei tee midagi']), 2.4); if (!o.ingel) { o.ingel = 1; G().add(30, 'vaatasid marmoringlit'); } });
        tegu('laul', 1.2, -18, 'Laula kaasa', () => { h(K, 'choir'); G().say(G().P, 'LAA LAA LAAAA', 2.2); G().hiljem(2.2, () => G().say(opet, K.pick(['valesti, aga südamest', 'natuke vaiksemalt', 'jätka, võlv kannatab']), 2.4)); });
        tegu('onn', 0, -38.4, 'Küsi õnnistust', () => { G().say(opet, K.pick(['mine rahuga ja sõida vaikselt', 'olgu su pohmell lühike', 'hoia oma sõpru']), 2.8); if (!o.onn) { o.onn = 1; G().add(70, 'said õnnistuse kaasa'); } }, 1.8);
      } }
    }
  });
}
