// Vormsi Olavi kirik: the white stone church without a tower, the bell under the high gable over the west door, and the old ring crosses in the churchyard. A quiet place. Frame: +x east (the choir), +z south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X = -86061, Z = 47706, A = .107, VA = 0xf1efe8, KAT = 0x7a3c2e, KAT2 = 0x6a3428, PUU = 0x6a4a30, TU = 0x3c2a1c, KI = 0xa29c8e, KL = 0x44586a;
  // the churchyard inside the stone walls, and the paths across it (map metres)
  const AED = [[-86040, 47682], [-86074, 47673], [-86108, 47664], [-86130, 47702], [-86104, 47731], [-86077, 47761], [-86048, 47734], [-86046, 47714]];
  const TEED = [[[-86041, 47731], [-86072, 47720], [-86092, 47711], [-86110, 47699], [-86126, 47691]], [[-86061, 47651], [-86130, 47649]]];
  const sees = (x, z) => AED.reduce((c, [ax, az], i) => { const [bx, bz] = AED[(i + 7) % 8]; return (az > z) != (bz > z) && x < (bx - ax) * (z - az) / (bz - az) + ax ? !c : c; }, false);
  const teel = (x, z) => TEED.some(p => p.some(([ax, az], i) => { if (!i) return false; const [bx, bz] = p[i - 1], dx = bx - ax, dz = bz - az, k = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz))); return Math.hypot(x - ax - dx * k, z - az - dz * k) < 1.7; }));
  // a pointed window on a wall that looks at a
  const aken = (P, m, x, y, z, a, w, h, d) => { const c = Math.cos(a), s = Math.sin(a), p = (i, j) => [x + i * c + d * s, y + j, z - i * s + d * c], l = [[-w / 2, 0], [w / 2, 0], [w / 2, h - w * .8], [w * .32, h - w * .32], [0, h], [-w * .32, h - w * .32], [-w / 2, h - w * .8]]; for (let i = 1; i < 6; i++) P.kolm(m, p(...l[0]), p(...l[i]), p(...l[i + 1])); };
  Koht({
    id: 'vormsi_kirik', nimi: 'Vormsi Olavi kirik', x: X, z: Z, a: A, r: 75, kaugus: 600, etak: [20343], takso: [-86036, 47644, 0],
    valis(K) {
      const P = LAAS.pliiats(K), M = c => K.mat(c, { side: T.DoubleSide }), va = M(VA), kat = M(KAT), kat2 = M(KAT2);
      const y0 = World.ground(X, Z), c = Math.cos(A), q = Math.sin(A), maa = (x, z) => World.ground(X + x * c + z * q, Z - x * q + z * c) - y0;
      // walls on the real outline: the almost square nave and the narrower choir
      const karp = (x0, z0, x1, z1, h) => { P.kast(va, x0, -1.2, z0, x1, h, z1); P.kast(M(KI), x0 - .08, -1.2, z0 - .08, x1 + .08, .45, z1 + .08); K.takista(x0, -2, z0, x1, h, z1); };
      karp(-14.1, -8.8, 2, 8.6, 5.5); karp(2, -6.3, 11.3, 5, 4.8);
      // steep roofs
      const katus = (x0, x1, z0, z1, h, r, v = .5) => { const zk = (z0 + z1) / 2, e = h - .2; P.nel(kat, [x0 - v, e, z1 + v], [x1 + v, e, z1 + v], [x1 + v, r, zk], [x0 - v, r, zk]); P.nel(kat2, [x1 + v, e, z0 - v], [x0 - v, e, z0 - v], [x0 - v, r, zk], [x1 + v, r, zk]); for (const x of [x0, x1]) P.kolm(va, [x, h, z0], [x, h, z1], [x, r - .3, zk]); P.kast(M(TU), x0 - v, r - .08, zk - .1, x1 + v, r + .14, zk + .1); };
      katus(-14.1, 2, -8.8, 8.6, 5.5, 13.6); katus(2, 11.3, -6.3, 5, 4.8, 10.6, .35);
      // the hood of the gable and the bell under it
      { const zk = -.1; P.nel(kat, [-15.7, 10.9, zk + 2.2], [-14.6, 10.9, zk + 2.2], [-14.6, 13.6, zk], [-15.7, 13.6, zk]); P.nel(kat2, [-14.6, 10.9, zk - 2.2], [-15.7, 10.9, zk - 2.2], [-15.7, 13.6, zk], [-14.6, 13.6, zk]); P.kast(M(TU), -15.4, 11.1, zk - 1, -15, 11.25, zk + 1); P.toru(M(0x6a5a30), -15.2, 10.2, zk, .42, .2, .7, 8); P.toru(M(0x6a5a30), -15.2, 10.9, zk, .2, .05, .2, 8); }
      // the west door with the saint in a niche above it
      aken(P, M(TU), -14.1, 0, -.1, -H2, 2, 3, .06); aken(P, M(PUU), -14.1, 0, -.1, -H2, 1.7, 2.75, .09); P.kast(M(TU), -14.22, 0, -.14, -14.18, 2.4, -.06);
      aken(P, M(KI), -14.1, 3.6, -.1, -H2, 1.1, 1.8, .05); P.toru(M(0xd8d0c0), -14.28, 3.75, -.1, .24, .14, .95, 6); P.toru(M(0xd8d0c0), -14.28, 4.7, -.1, .13, .13, .26, 6); P.kast(M(KI), -14.32, 3.75, -.45, -14.28, 5.2, -.4);
      for (const z of [-5, 4.8]) aken(P, M(KL), -14.1, 1.6, z, -H2, 1.3, 2.8, .05);
      for (const x of [-11, -6, -1]) for (const [z, a] of [[8.6, 0], [-8.8, PI]]) { aken(P, M(KI), x, 1.3, z, a, 1.7, 3.5, .03); aken(P, M(KL), x, 1.45, z, a, 1.4, 3.15, .06); P.kast(M(0xf8f6f0), x - .04, 1.45, z + (a ? -.09 : .07), x + .04, 4.1, z + (a ? -.07 : .09)); }
      for (const x of [5, 8.5]) for (const [z, a] of [[5, 0], [-6.3, PI]]) aken(P, M(KL), x, 1.4, z, a, 1.2, 2.8, .05);
      aken(P, M(KL), 11.3, 1.4, -.65, H2, 1.4, 3, .05);
      P.kast(M(KI), -15.3, -.6, -1.4, -14.1, .08, 1.2);
      K.uks(-14.15, -.1, -H2, { to: 'kirik', label: 'Astu kirikusse', w: 1.9 });
      // two pines at the gate, the low granite stone by the way in
      for (const [x, z] of [[-24, -8], [-24, 7.6]]) { const y = maa(x, z); P.toru(M(0x6a4a34), x, y - .2, z, .3, .2, 5.5, 7); for (const [h, r, k] of [[3.2, 2.2, 2.6], [4.8, 1.7, 2.4], [6.3, 1.1, 2]]) P.toru(M(0x2f4a34), x, y + h, z, r, 0, k, 9); K.ring(x, z, .35, y - 1, y + 5); }
      { const x = -19, z = -9.5, y = maa(x, z); P.kast(M(0x8a8884), x - .5, y - .2, z - .35, x + .5, y + .5, z + .35); P.toru(M(0x9a928e), x, y + .5, z, .42, .25, 1.3, 4, PI / 4); K.ring(x, z, .6, y - 1, y + 2); LAAS.tegu(K, 'sammas', x, z + 1.1, 'Seisa vaikselt', () => LAAS.ytle(K, 'sammas', ['Vabadussõjas langenutele', 'seisan hetke']), { y, r: 1.4 }); }
      P.lopp();
      // ring crosses: stone, three sizes, in loose rows in the churchyard
      const rist = () => {
        const g = [], n = (a, b, c, d) => g.push(...a, ...b, ...c, ...a, ...c, ...d), t = .07, cy = .78, kast = (x0, y0, x1, y1) => { for (const z of [t, -t]) n([x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]); n([x0, y1, t], [x1, y1, t], [x1, y1, -t], [x0, y1, -t]); for (const x of [x0, x1]) n([x, y0, t], [x, y0, -t], [x, y1, -t], [x, y1, t]); };
        kast(-.09, -.1, .09, .5); kast(-.075, .5, .075, 1.22); kast(-.43, cy - .075, .43, cy + .075);
        for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2, b = (i + 1) / 12 * PI * 2, p = (u, r, z) => [Math.cos(u) * r, cy + Math.sin(u) * r, z]; for (const z of [t * .9, -t * .9]) n(p(a, .23, z), p(a, .36, z), p(b, .36, z), p(b, .23, z)); n(p(a, .36, t), p(a, .36, -t), p(b, .36, -t), p(b, .36, t)); n(p(a, .23, t), p(a, .23, -t), p(b, .23, -t), p(b, .23, t)); }
        const G = new T.BufferGeometry(); G.setAttribute('position', new T.Float32BufferAttribute(g, 3)); G.computeVertexNormals(); return G;
      };
      let s = 3; const R = () => (s = s * 16807 % 2147483647) / 2147483647, koht = [[], [], []];
      for (let X1 = -86126; X1 < -86040; X1 += 4.3) for (let Z1 = 47668; Z1 < 47760; Z1 += 3.4) {
        const x = X1 + R() * 1.4, z = Z1 + R() * 1.2, lx = (x - X) * c - (z - Z) * q, lz = (x - X) * q + (z - Z) * c;
        if (!sees(x, z) || teel(x, z) || lx > -27 && lx < 14 && lz > -12 && lz < 12 || R() < .6) continue; koht[(R() * 3) | 0].push([lx, lz, .55 + R() * .6]);
      }
      const G = rist(), o = new T.Object3D();
      koht.forEach((l, i) => { const m = new T.InstancedMesh(G, K.mat([0xbab4a4, 0x9e9888, 0xb4a488][i], { side: T.DoubleSide }), l.length); l.forEach(([x, z, k], j) => { const y = maa(x, z); o.position.set(x, y, z); o.rotation.set((R() - .5) * .14, H2 + (R() - .5) * .3, (R() - .5) * .14); o.scale.setScalar(k); o.updateMatrix(); m.setMatrixAt(j, o.matrix); K.ring(x, z, .14, y - 1, y + 1.2 * k); }); m.computeBoundingSphere(); K.g.add(m); K.lahti(m); });
      const sl = K.silt('RÕNGASRISTID', 1.6, .34, { bg: '#4a4438', fg: '#f4ecd8' }), sy = maa(-19, 9); sl.position.set(-19, sy + 1.1, 9); sl.rotation.y = -H2; K.g.add(sl); K.box(-18.98, sy - .2, 8.95, -18.9, sy + 1.3, 9.05, K.mat(PUU));
      K.inimene({ x: -18, z: 3.5, y: maa(-18, 3.5), a: -1.6, nimi: 'kirikuhooldaja Maria', pose: 'seisab', jutt: ['tere tulemast. uks on lahti', 'vanimad ristid on siin mitusada aastat seisnud', 'need tegid talumehed oma kätega', 'torni meil ei ole, kell ripub viilu all', 'ristide vahel käi tasa'], look: { top: 0x3a4a5a, hair: 0xc8c0b0, female: 1, age: 63 } });
      LAAS.tegu(K, 'ristid', -20, 9, 'Vaata riste', () => LAAS.ytle(K, 'ristid', ['ringiga rist, käsitsi raiutud', 'peal talu märk ja aasta', 'mõnes kirjas on viga sees. jäi alles']), { y: sy, r: 1.8 });
    },
    sees: {
      kirik: { h: 7, valgus: { taevas: 0xfff6e8, maa: 0x8a7a66 }, tee(K) {
        const P = LAAS.pliiats(K), M = c => K.mat(c, { side: T.DoubleSide }), S = K.mat(0xf1efe8, { side: T.DoubleSide, emissive: 0x262522 }), puu = M(0x8a6a44), tu = M(TU), G = () => K.G;
        const nel = (m, ...p) => P.nel(m, ...p), sein = (x0, z0, x1, z1, y0 = 0, y1 = 5.5, m = S) => nel(m, [x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0]), tk = (x0, z0, x1, z1, y1 = 5.5) => K.takista(x0, 0, z0, x1, y1, z1);
        // floor, walls, the arch to the choir, the flat beamed ceiling
        K.pind(-13.8, -8.5, 2.2, 8.3, 0); K.pind(1.7, -6, 11, 4.7, 0);
        for (let i = 0; i < 16; i++) nel(M(i % 2 ? 0x8d6b48 : 0x86653f), [-13.8 + i, 0, -8.5], [-12.8 + i, 0, -8.5], [-12.8 + i, 0, 8.3], [-13.8 + i, 0, 8.3]);
        nel(M(0xc6bfae), [2.2, .005, -6], [11, .005, -6], [11, .005, 4.7], [2.2, .005, 4.7]); nel(M(0x8a2e2c), [-13.6, .012, -.9], [6.6, .012, -.9], [6.6, .012, .7], [-13.6, .012, .7]);
        sein(-13.8, -8.5, 2, -8.5); sein(2, 8.3, -13.8, 8.3); sein(-13.8, 8.3, -13.8, -8.5);
        sein(2, -8.5, 2, -4); sein(2, 2.8, 2, 8.3); sein(2, -4, 2, 2.8, 4.4); tk(1.8, -8.5, 2.3, -4); tk(1.8, 2.8, 2.3, 8.3);
        P.kolm(S, [2, 3.4, -4], [2, 4.4, -4], [2, 4.4, -2]); P.kolm(S, [2, 3.4, 2.8], [2, 4.4, 2.8], [2, 4.4, .8]);
        sein(2, -6, 11, -6, 0, 5); sein(11, -6, 11, 4.7, 0, 5); sein(11, 4.7, 2, 4.7, 0, 5); sein(2, -4, 2, -6, 0, 5); sein(2, 4.7, 2, 2.8, 0, 5);
        tk(-14.3, -9, 2, -8.5); tk(-14.3, 8.3, 2, 8.8); tk(-14.3, -8.5, -13.8, 8.3); tk(1.8, -6.5, 11.5, -6); tk(1.8, 4.7, 11.5, 5.2); tk(11, -6, 11.5, 4.7);
        nel(M(0xc8b088), [-13.8, 5.5, -8.5], [2, 5.5, -8.5], [2, 5.5, 8.3], [-13.8, 5.5, 8.3]);
        for (let x = -12; x < 2; x += 2.6) P.kast(puu, x - .1, 5.25, -8.5, x + .1, 5.5, 8.3);
        // two rows of wooden columns carry the beams: three aisles
        for (const z of [-3.6, 3.4]) { P.kast(puu, -13.8, 5.05, z - .17, 2, 5.28, z + .17); for (const x of [-9.6, -5.2, -.8]) { P.toru(puu, x, 0, z, .24, .2, 5.1, 8); P.kast(tu, x - .32, 0, z - .32, x + .32, .25, z + .32); K.ring(x, z, .28, 0, 5); } }
        // the painted choir ceiling: a blue sky with stars and two pale clouds
        nel(M(0x6a86a8), [2, 5, -6], [11, 5, -6], [11, 5, 4.7], [2, 5, 4.7]);
        for (let i = 0; i < 36; i++) { const x = 2.6 + (i % 6) * 1.5 + (i % 4) * .15, z = -5.3 + (i / 6 | 0) * 1.8; for (const a of [0, PI / 4]) { const c = Math.cos(a) * .14, s = Math.sin(a) * .14; nel(M(0xe8c860), [x - c, 4.98, z - s], [x + s, 4.98, z - c], [x + c, 4.98, z + s], [x - s, 4.98, z + c]); } }
        for (const [x, z] of [[5, -.6], [8, -.6]]) P.toru(M(0xd8d8e0), x, 4.95, z, 1.1, 1.1, .02, 10);
        // windows
        const klaas = K.mat(0xc8dce8, { emissive: 0x58707c, side: T.DoubleSide });
        for (const x of [-11, -6, -1]) for (const [z, a] of [[8.27, PI], [-8.47, 0]]) aken(P, klaas, x, 1.45, z, a, 1.4, 3.15, 0);
        for (const x of [5, 8.5]) for (const [z, a] of [[4.67, PI], [-5.97, 0]]) aken(P, klaas, x, 1.4, z, a, 1.2, 2.8, 0);
        // the door out
        aken(P, tu, -13.77, 0, -.1, H2, 1.9, 2.9, 0); K.uks(-13.75, -.1, H2, { to: null, label: 'Mine välja', w: 1.7 });
        // pews in the three aisles
        K.kobar('kirikupink', [0, 1, 2, 3, 4, 5].flatMap(i => [[-10.6 + i * 1.8, -6.1, H2], [-10.6 + i * 1.8, 5.9, H2]]), { w: 3.6, col: 0x8a6a48 }); K.kobar('kirikupink', [0, 1, 2, 3, 4].flatMap(i => [[-10.2 + i * 1.8, -2.1, H2], [-10.2 + i * 1.8, 1.9, H2]]), { w: 2, col: 0x8a6a48 });
        for (const [x, z] of [[-8.4, -2.1], [-4.8, 1.9], [-7, -6.1]]) K.iste(x, z, H2, { h: .45 });
        // altar, the painting with a cross, candles, rail
        P.kast(M(0xf4f1e8), 9, 0, -1.9, 9.9, 1.05, .7); P.kast(M(0x7a2430), 8.97, .55, -1.2, 9, 1.05, 0); tk(9, -1.9, 9.9, .7, 1.2);
        P.kast(tu, 10.8, .8, -2, 10.95, 4.2, .8); P.kast(M(0x2e3a58), 10.76, 1.2, -1.6, 10.8, 3.8, .4); P.kast(M(0xd8b050), 10.73, 1.5, -.68, 10.76, 3.5, -.52); P.kast(M(0xd8b050), 10.73, 2.8, -1.15, 10.76, 2.96, -.05);
        for (const z of [-1.6, .4]) { P.toru(M(0x9a7a30), 9.4, 1.05, z, .1, .05, .35, 6); P.toru(M(0xffe9a0), 9.4, 1.4, z, .05, 0, .16, 5); }
        for (const [a, b] of [[-5.6, -1.6], [.4, 4.4]]) { P.kast(tu, 7.4, .85, a, 7.55, .95, b); for (let z = a + .2; z < b; z += .5) P.kast(M(0xe8e2d0), 7.43, 0, z, 7.52, .85, z + .09); tk(7.4, a, 7.55, b, 1); }
        // pulpit and font
        { const x = 3.2, z = -4.8; P.toru(tu, x, 0, z, .3, .25, 1.4, 7); P.toru(puu, x, 1.4, z, .85, .85, 1, 8, PI / 8); P.toru(M(0x9a7a30), x, 2.4, z, .92, .92, .09, 8, PI / 8); P.toru(tu, x, 3.9, z, 1, 1, .15, 8, PI / 8); P.kast(tu, x - .15, 2.4, z - .95, x + .15, 3.9, z - .82); K.ring(x, z, .9, 0, 3); }
        { const x = 3.6, z = 3; P.toru(M(0xcfc8b8), x, 0, z, .35, .14, .8, 8); P.toru(M(0xcfc8b8), x, .8, z, .14, .45, .35, 8); P.toru(M(0x6a8aa0), x, 1.16, z, .38, .38, .01, 8); K.ring(x, z, .48, 0, 1.3); }
        // candle stand, brass chandelier, hymn board
        P.kast(M(0x2c2c30), -11.9, 0, 6.9, -11.8, 1, 7); P.kast(M(0x2c2c30), -12.4, 1, 6.7, -11.3, 1.06, 7.2); tk(-12.5, 6.6, -11.2, 7.3, 1.2); for (let i = 0; i < 8; i++) P.toru(M(0xf4eede), -12.25 + (i % 4) * .28, 1.06, 6.83 + (i >> 2) * .24, .03, .03, .14 + (i % 3) * .04, 5);
        P.toru(M(0x8a6a2a), -5, 4.3, -.1, .02, .02, 1.2, 4); P.toru(M(0xc9a03a), -5, 3.9, -.1, .06, .2, .4, 8); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2, x = -5 + Math.sin(a) * .7, z = -.1 + Math.cos(a) * .7; P.toru(M(0xc9a03a), x, 3.92, z, .05, .09, .07, 6); P.toru(M(0xfff2c8), x, 3.98, z, .04, .02, .28, 5); }
        const t = K.silt('LAUL 141', .8, .5, { bg: '#2a1a10', fg: '#f1ebda' }); t.position.set(1.75, 2.3, 4.6); t.rotation.y = -H2; K.g.add(t);
        P.lopp(); K.valgus(-6, 4.4, 0, 0xfff0d4, 12, 22); K.valgus(7, 4, -.6, 0xffe6bc, 8, 14); K.valgus(-11.6, 1.8, 6.4, 0xffc070, 2, 5);
        const leek = new T.Mesh(new T.ConeGeometry(.035, .12, 5), new T.MeshBasicMaterial({ color: 0xffd060 })); leek.position.set(-11.97, 1.32, 6.83); leek.visible = !!K.o.kuunal; K.g.add(leek); K.lahti(leek);
        K.inimene({ x: 5.6, z: 1.6, a: -1.9, nimi: 'õpetaja Toomas', pose: 'seisab', jutt: ['tere tulemast Olavi kirikusse', 'vaata lage, seal on vana maaling', 'saar on väike, uks on kõigile lahti', 'istu nii kaua kui soovid'], look: { top: 0x121214, hair: 0x8a8278, age: 52 } });
        K.inimene({ x: -7, z: 5.9, a: H2, nimi: 'memm Agneta', pose: 'istub', jutt: ['siin on hea vaikne', 'minu vanaema laulis rootsi keeles', 'olavipäeval on kirik täis'], look: { top: 0x3a3a52, hair: 0xe4e4e0, female: 1, age: 83, glasses: 1 } });
        LAAS.tegu(K, 'kuunal', -11.8, 6, 'Süüta küünal', () => { const g = G(); leek.visible = true; g.say(g.P, K.pick(['vaikne mõte', 'kodustele', 'nendele, keda pole']), 2.4); if (!K.o.kuunal) { K.o.kuunal = 1; g.add(50, 'süütasid küünla'); } }, { r: 1.4 });
        LAAS.tegu(K, 'lagi', 6, -.4, 'Vaata lage', () => LAAS.ytle(K, 'lagi', ['sinine taevas ja tähed', 'keegi maalis selle käsitsi']), { r: 1.6 });
      } }
    }, tapp: []
  });
}
