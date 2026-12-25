// Tartu's small Catholic church (1899), Veski street: red brick neo-gothic, one front tower with a silver spire and four pinnacles, low nave, side chapels and a many-sided choir behind a brick gate; inside a plain vault, pews, the altar painting, candles and the organ. Frame: the front of the tower, +z out to the crossroads.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const Pen = K => {
    const B = new Map(), kolm = (c, a, b, d) => { let q = B.get(c); if (!q) B.set(c, q = []); q.push(...a, ...b, ...d); };
    const nel = (c, a, b, d, e) => { kolm(c, a, b, d); kolm(c, a, d, e); };
    const P = {
      kolm, nel,
      kast(c, x0, y0, z0, x1, y1, z1) { nel(c, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(c, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(c, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(c, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(c, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(c, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      toru(c, x, y, z, r0, r1, h, n = 8, a0 = 0) { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(c, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(c, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(c, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } },
      sein(x0, z0, x1, z1) { const L = Math.hypot(x1 - x0, z1 - z0), dx = (x1 - x0) / L, dz = (z1 - z0) / L, at = (u, y, o = 0) => [x0 + dx * u - dz * o, y, z0 + dz * u + dx * o], e = { L, at, plaat: (c, u0, u1, y0, y1, o = 0) => nel(c, at(u0, y0, o), at(u1, y0, o), at(u1, y1, o), at(u0, y1, o)),
        kaar(c, u, y, w, h, o, n = 6) { for (let i = 0; i < n; i++) { const a = i / n * PI, b = (i + 1) / n * PI; kolm(c, at(u, y, o), at(u + Math.cos(a) * w / 2, y + Math.sin(a) * h, o), at(u + Math.cos(b) * w / 2, y + Math.sin(b) * h, o)); } },
        ava(c, u, y, w, h, o, terav) { const k = terav ? w * .75 : w / 2, y1 = y + h - k; e.plaat(c, u - w / 2, u + w / 2, y, y1, o); if (!terav) return e.kaar(c, u, y1, w, k, o); const l = [[w / 2, 0], [w * .38, k * .55], [0, k], [-w * .38, k * .55], [-w / 2, 0]]; for (let i = 0; i < 4; i++) kolm(c, at(u, y1, o), at(u + l[i][0], y1 + l[i][1], o), at(u + l[i + 1][0], y1 + l[i + 1][1], o)); },
        aken(u, y, w, h, raam, klaas, kaar, terav) { const q = kaar || terav; if (q) { e.ava(raam, u, y - .14, w + .28, h + .3, .04, terav); e.ava(klaas, u, y, w, h, .06, terav); } else { e.plaat(raam, u - w / 2 - .12, u + w / 2 + .12, y - .14, y + h + .12, .04); e.plaat(klaas, u - w / 2, u + w / 2, y, y + h, .06); } e.plaat(raam, u - .035, u + .035, y, y + h - (q ? w * .7 : 0), .08); e.plaat(raam, u - w / 2, u + w / 2, y + h * .55, y + h * .55 + .06, .08); } }; return e; },
      porand(c, x0, z0, x1, z1, y) { nel(c, [x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0]); },
      lagi(c, x0, z0, x1, z1, y) { nel(c, [x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]); },
      lopp() { for (const [c, p] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); K.mesh(g, typeof c == 'number' ? K.mat(c) : c); } B.clear(); }
    }; return P;
  };
  const silt = (K, text, w, h, x, y, z, a = 0, o) => { const m = K.silt(text, w, h, o); m.position.set(x, y, z); m.rotation.y = a; return m; };
  const uks = (P, x, z, a, w, h, c, raam = 0xe8e0cc) => { const s = Math.sin(a), k = Math.cos(a), e = P.sein(x - k * (w / 2 + .15), z + s * (w / 2 + .15), x + k * (w / 2 + .15), z - s * (w / 2 + .15)); e.plaat(raam, 0, w + .3, 0, h + .14, .03); e.plaat(c, .15, w + .15, 0, h, .05); e.plaat(0x2a2a2a, w / 2 + .13, w / 2 + .17, .1, h, .07); e.plaat(0xc9a24a, w / 2 + .26, w / 2 + .34, 1, 1.12, .08); };
  const mass = (K, p, y1) => { for (let i = 0; i < p.length; i++) { const [x0, z0] = p[i], [x1, z1] = p[(i + 1) % p.length]; K.kastR((x0 + x1) / 2, (z0 + z1) / 2, Math.atan2(-(z1 - z0), x1 - x0), Math.hypot(x1 - x0, z1 - z0) / 2, .2, -3, y1, null); } };
  const KI = 0xb4523a, TK = 0x93402c, SH = 0xbfc4ca, KA = 0x6f767e, VA = 0xe8e0d0, KL = 0x34465a, KU = 0xd8aa40, TU = 0x4a2a1a;
  const rist = (P, x, y, z, h, c = KU) => { P.kast(c, x - .07, y, z - .07, x + .07, y + h, z + .07); P.kast(c, x - h * .3, y + h * .6, z - .06, x + h * .3, y + h * .72, z + .06); };
  const viil = (P, c, ots, x0, x1, z0, z1, y, h) => { const m = (x0 + x1) / 2; P.nel(c, [x1 + .3, y - .1, z1], [x1 + .3, y - .1, z0], [m, y + h, z0], [m, y + h, z1]); P.nel(c, [x0 - .3, y - .1, z0], [x0 - .3, y - .1, z1], [m, y + h, z1], [m, y + h, z0]); P.kolm(ots, [x0, y, z1], [x1, y, z1], [m, y + h, z1]); P.kolm(ots, [x1, y, z0], [x0, y, z0], [m, y + h, z0]); };
  const tugi = (P, x, z, a, y) => { const s = Math.sin(a), c = Math.cos(a); for (const [d, y1] of [[.7, y * .55], [.45, y * .8], [.25, y]]) { const e = P.sein(x + s * d - c * .35, z + c * d + s * .35, x + s * d + c * .35, z + c * d - s * .35), l = P.sein(x - c * .35, z + s * .35, x + s * d - c * .35, z + c * d + s * .35), r = P.sein(x + s * d + c * .35, z + c * d - s * .35, x + c * .35, z - s * .35); e.plaat(KI, 0, e.L, 0, y1); l.plaat(KI, 0, l.L, 0, y1); r.plaat(KI, 0, r.L, 0, y1); P.nel(SH, e.at(0, y1), e.at(e.L, y1), r.at(r.L, y1 + .35), l.at(0, y1 + .35)); } };
  const LAEV = [[5.8, -6.9], [5.8, -21.9], [10.4, -21.9], [10.5, -28], [6.3, -28], [4.9, -31.8], [1, -33.8], [-2.8, -33.9], [-6, -31.7], [-7, -28.1], [-11.6, -28.1], [-11.6, -22.2], [-7, -22.1], [-5.8, -6.9]];
  const kere = (P, lahe) => {
    for (let i = 0; i < LAEV.length - 1; i++) { const [x0, z0] = LAEV[i], [x1, z1] = LAEV[i + 1], e = P.sein(x0, z0, x1, z1), tr = Math.abs(x0) > 8 || Math.abs(x1) > 8; e.plaat(KI, 0, e.L, -1, tr ? 6 : 9.5); if (!lahe) continue; e.plaat(TK, 0, e.L, -1, .7, .05); e.plaat(TK, 0, e.L, (tr ? 6 : 9.5) - .35, tr ? 6 : 9.5, .08); const n = e.L > 10 ? 4 : e.L > 3.4 ? 1 : 0; for (let j = 0; j < n; j++) e.aken((j + .5) * e.L / n, 2, 1.1, tr ? 3 : 5, TK, KL, 0, 1); }
    viil(P, KA, KI, -5.8, 5.8, -28, -6.5, 9.5, 6);
    viil(P, KA, KI, -11.5, -5.5, -28.1, -22, 6, 2.6); viil(P, KA, KI, 5.5, 10.4, -28, -21.9, 6, 2.6);
    for (let i = 4; i < 9; i++) { const [x0, z0] = LAEV[i], [x1, z1] = LAEV[i + 1]; P.kolm(KA, [x0, 9.4, z0], [x1, 9.4, z1], [0, 15.3, -28]); }
    for (const [a, b, c, d] of [[5.8, -21.9, 6.3, -28], [-7, -28.1, -7, -22.1]]) { const e = P.sein(a, b, c, d); e.plaat(KI, 0, e.L, 5.5, 9.5); }
    for (const [a, b, c, d, n] of [[-3.6, 0, 3.6, 0, 1], [3.6, 0, 3.6, -6.9, 0], [-3.6, -6.9, -3.6, 0, 0], [3.6, -6.9, -3.6, -6.9, 0]]) { const e = P.sein(a, b, c, d), m = e.L / 2; e.plaat(KI, 0, e.L, -1, 21); if (!lahe) { e.plaat(KL, m - 1.3, m + 1.3, 15.5, 19.5, .06); continue; }
      for (const y of [10.9, 14.3, 20.4]) e.plaat(TK, 0, e.L, y, y + .35, .1); e.plaat(VA, 0, e.L, 20.75, 21, .14); for (let i = 0; i < 12; i++) e.plaat(VA, i * e.L / 12 + .15, i * e.L / 12 + .4, 20.1, 20.4, .11);
      for (const s of [-.9, .9]) e.aken(m + s, 15.2, .8, 4.6, TK, 0x241c1c, 0, 1);
      if (n) { for (const s of [-.95, .95]) e.aken(m + s, 6.7, 1.15, 3.7, VA, KL, 0, 1); e.kaar(VA, m, 12.6, 2, 1, .07); e.kaar(KL, m, 12.6, 1.6, .8, .09); e.ava(VA, m, 11.75, 2, .9, .05); for (let i = 0; i < 12; i++) { const q = i / 12 * PI * 2; P.kolm(VA, e.at(m, 12.6, .11), e.at(m + Math.cos(q - .06) * .9, 12.6 + Math.sin(q - .06) * .9, .11), e.at(m + Math.cos(q + .06) * .9, 12.6 + Math.sin(q + .06) * .9, .11)); }
        e.ava(VA, m, 0, 3.4, 5.1, .05, 1); e.ava(TK, m, 0, 3, 4.7, .08, 1); e.ava(VA, m, 0, 2.5, 4.2, .11, 1); e.ava(TU, m, 0, 2.2, 3.8, .14, 1); e.plaat(0x2a1a10, m - .03, m + .03, 0, 3.2, .16); for (const s of [-.25, .25]) e.plaat(KU, m + s - .05, m + s + .05, 1.1, 1.25, .17);
        for (const s of [-1, 1]) { const A = e.at(m + s * 2.2, 3.7, .2), B = e.at(m, 6.1, .2), C = e.at(m, 6.4, .2), D = e.at(m + s * 2.2, 4, .2); s < 0 ? P.nel(VA, A, B, C, D) : P.nel(VA, B, A, D, C); } rist(P, 0, 6.2, .2, .9); } }
    for (const x of [-3.6, 3.6]) { tugi(P, x * .9, 0, 0, 14.3); tugi(P, x, -.5, x > 0 ? H2 : -H2, 14.3); }
    for (const x of [-4.7, 4.7]) { P.kast(KI, x - .9, -1, -3, x + .9, 9, -1); P.toru(SH, x, 9, -2, 1.45, 0, 2.6, 4, PI / 4); if (lahe) { const e = P.sein(x - .9, -1, x + .9, -1); for (const y of [2.4, 5.8]) e.aken(.9, y, .35, 1.6, VA, KL, 0, 1); } }
    P.toru(SH, 0, 21, -3.45, 3.4, .7, 11, 8, PI / 8); P.toru(KA, 0, 32, -3.45, .7, .08, 3.6, 8, PI / 8); rist(P, 0, 35.5, -3.45, 1.8);
    for (const [x, z] of [[-3, -.6], [3, -.6], [-3, -6.3], [3, -6.3]]) { P.toru(SH, x, 21, z, .85, 0, 5.6, 6); if (lahe) rist(P, x, 26.5, z, .7); }
    if (lahe) { P.kast(TK, -.65, 22.3, -1.2, .65, 23.9, -.45); P.kolm(TK, [-.8, 23.9, -.4], [.8, 23.9, -.4], [0, 25.4, -.4]); P.sein(-.65, -.44, .65, -.44).aken(.65, 22.6, .5, .9, VA, 0x241c1c, 1); }
  };
  Koht({
    id: 'tartu_katoliku', nimi: 'Tartu katoliku kirik', x: 116479.8, z: 113466.15, a: -.236, r: 36, kaugus: 450, etak: [724869], takso: [116488.1, 113477.1, 2.42],
    valis(K) {
      const P = Pen(K); kere(P, 1);
      for (const x of [-2.2, 2.2]) { P.kast(KI, x - .45, 0, 6.6, x + .45, 2.8, 7.5); P.kast(VA, x - .55, 2.8, 6.5, x + .55, 3, 7.6); P.toru(TK, x, 3, 7.05, .65, 0, .7, 4, PI / 4); K.takista(x - .5, -.5, 6.6, x + .5, 3, 7.5); }
      for (const [a, b] of [[-9, -2.65], [2.65, 8]]) { P.kast(KI, a, 0, 6.9, b, .7, 7.2); for (let x = a + .2; x < b; x += .35) P.kast(0x26282c, x, .7, 7.02, x + .06, 1.7, 7.08); P.kast(0x26282c, a, 1.5, 7, b, 1.58, 7.1); K.takista(a, -.5, 6.9, b, 1.7, 7.2); }
      P.porand(0xa8988a, -1.7, 0, 1.7, 8, .04); P.lopp();
      mass(K, LAEV, 8); mass(K, [[3.6, 0], [3.6, -6.9], [-3.6, -6.9], [-3.6, 0]], 14); for (const x of [-4.7, 4.7]) K.takista(x - .9, -1, -3, x + .9, 7, -1); for (const x of [-3.25, 3.25]) K.takista(x - .45, -1, 0, x + .45, 8, .75);
      silt(K, 'KATOLIKU KIRIK\nmissa pühapäeval', 1.1, .7, -2.2, 1.8, 7.52, 0, { bg: '#e8e0d0', fg: '#3a2a1a' });
      K.uks(0, .2, 0, { to: 'kirik', label: 'Astu kirikusse', w: 2.2 });
      K.inimene({ x: 2.9, z: 2.8, a: -.4, nimi: 'kirikuvaht Albert', pose: 'seisab', jutt: ['väike kirik, suur torn', 'astu sisse, sosista natuke', 'torn sai roosi ja teravad nurgad', 'sõbrad võivad ka tulla', 'uksel võta müts maha'], look: { top: 0x3a3a46, hair: 0xb8b8b8, age: 66 } });
    },
    kauge(K) { const P = Pen(K); kere(P, 0); P.lopp(); },
    sees: {
      kirik: { h: 10, valgus: { taevas: 0xfff2dc, maa: 0x8a7660 }, tee(K) {
        const P = Pen(K), o = K.o, G = () => K.G, S = 0xefe6d4, x0 = -5.4, x1 = 5.4, z0 = -31, z1 = -7;
        K.pind(x0, z0, x1, z1, 0); P.porand(0x8a6a4a, x0, z0, x1, z1, 0); P.porand(0x8f2e2c, -.8, -26, .8, z1, .012); K.pind(-4, z0, 4, -26.6, .18); P.porand(0xb8ae9c, -4, z0, 4, -26.6, .18);
        for (const [a, b, c, d] of [[x0, z1, x0, z0], [x0, z0, x1, z0], [x1, z0, x1, z1], [x1, z1, x0, z1]]) { const e = P.sein(a, b, c, d); e.plaat(S, 0, e.L, 0, 7); e.plaat(TK, 0, e.L, 0, 1.1, .02); e.plaat(TU, 0, e.L, 1.1, 1.22, .04); }
        K.takista(x0 - .4, 0, z0, x0, 9, z1); K.takista(x1, 0, z0, x1 + .4, 9, z1); K.takista(x0, 0, z0 - .4, x1, 9, z0); K.takista(x0, 0, z1, x1, 9, z1 + .4);
        const V = [[x0, 7], [-3.6, 8.7], [0, 9.8], [3.6, 8.7], [x1, 7]];
        for (let i = 0; i < 4; i++) { const [a, b] = V[i], [c, d] = V[i + 1]; P.nel(0xdcd2be, [a, b, z0], [c, d, z0], [c, d, z1], [a, b, z1]); P.kolm(S, [0, 7, z0], [c, d, z0], [a, b, z0]); P.kolm(S, [0, 7, z1], [a, b, z1], [c, d, z1]); for (const z of [-11, -16, -21, -26]) P.nel(TK, [a, b - .15, z + .12], [c, d - .15, z + .12], [c, d - .15, z - .12], [a, b - .15, z - .12]); }
        for (const [x, a] of [[x0 + .02, H2], [x1 - .02, -H2]]) for (const z of [-11, -16, -21]) { const s = Math.sin(a), e = P.sein(x, z + s, x, z - s); e.aken(1, 2.4, 1.1, 3.8, 0xc9bca0, z == -16 ? 0x8a4a3a : 0x5a7aa0, 0, 1); e.plaat(0xd8aa40, .5, 1.5, 3, 3.7, .075); }
        uks(P, 0, z1 - .02, PI, 2.2, 3, TU); K.uks(0, z1 - .2, PI, { to: null, label: 'Mine välja', w: 2.2 });
        const pk = []; for (let i = 0; i < 9; i++) for (const s of [-1, 1]) pk.push([s * 2.9, -11.5 - i * 1.6, PI]); K.kobar('kirikupink', pk, { w: 3.2, col: 0x8a6038 });
        K.iste(1.8, -11.5, PI, { h: .45 }); K.iste(-2.2, -16.3, PI, { h: .45 });
        P.kast(0xf4f1e8, -1.3, .18, -29.2, 1.3, 1.25, -28.4); P.kast(KU, -1.35, 1.05, -28.42, 1.35, 1.12, -28.38); K.takista(-1.4, 0, -29.3, 1.4, 1.6, -28.3);
        P.kast(TU, -2.1, .18, -31, 2.1, 6.4, -30.75); P.kolm(TU, [-2.4, 6.4, -30.74], [2.4, 6.4, -30.74], [0, 8.4, -30.74]); rist(P, 0, 8.2, -30.6, 1);
        { const e = P.sein(-1.4, -30.73, 1.4, -30.73); e.ava(KU, 1.4, 2, 2.8, 4, .01, 1); e.ava(0x2c3c66, 1.4, 2.15, 2.5, 3.65, .02, 1); e.ava(0x7a2a34, 1.4, 2.2, 1.6, 2.2, .03, 1); e.ava(0x2a4a8a, 1.15, 2.2, .9, 2, .04, 1); e.kaar(KU, 1.45, 4.55, .9, .45, .045); e.ava(0xe8c4a0, 1.45, 4.05, .42, .55, .05); e.ava(0xe8c4a0, 1.8, 3.5, .3, .36, .06); e.ava(0xf0ece0, 1.8, 2.8, .45, .7, .055); }
        for (const x of [-1.9, 1.9]) { P.toru(KU, x, .18, -28.8, .2, .06, 1.4, 6); P.toru(0xfff0c0, x, 1.58, -28.8, .05, .02, .35, 5); }
        for (const x of [-3.4, 3.4]) { P.kast(TU, x - .7, .18, -30.4, x + .7, 1.1, -29.8); for (let i = 0; i < 8; i++) P.toru(i % 2 ? 0xd8486a : 0xf4f0e0, x - .5 + (i % 4) * .33, 1.1, -30.25 + (i >> 2) * .3, .14, .02, .35, 5); K.takista(x - .75, 0, -30.5, x + .75, 1.3, -29.7); }
        P.kast(0x2c2c30, 4.3, 0, -10, 4.4, .95, -9.9); P.kast(0x2c2c30, 3.9, .95, -10.3, 4.8, 1.02, -9.6); for (let i = 0; i < 8; i++) P.toru(0xf4eede, 4.05 + (i % 4) * .2, 1.02, -10.15 + (i >> 2) * .3, .03, .03, .12 + (i % 3) * .04, 5); K.takista(3.9, 0, -10.3, 4.8, 1.2, -9.6);
        P.toru(VA, -4.3, 0, -9.6, .25, .12, .9, 8); P.toru(VA, -4.3, .9, -9.6, .16, .45, .2, 8); P.toru(0x6a9ac0, -4.3, 1.1, -9.6, .38, .38, .01, 8); K.ring(-4.3, -9.6, .45, 0, 1.2);
        P.kast(TU, -5.35, 0, -25.4, -4.5, 3, -22.8); P.kast(0x5a2a3a, -4.49, 0, -24.3, -4.46, 2.3, -23.3); P.kolm(TU, [-4.48, 3, -22.8], [-4.48, 3, -25.4], [-4.48, 3.8, -24.1]); K.takista(-5.4, 0, -25.4, -4.45, 3, -22.8);
        K.pind(-5.4, -9.4, 5.4, -7, 4); P.kast(TU, -5.4, 3.6, -9.4, 5.4, 3.8, -7.02); P.kast(0x8a6a44, -5.4, 3.8, -9.45, 5.4, 4.5, -9.3);
        for (let i = 0; i < 9; i++) { const q = i / 8 - .5; P.toru(SH, q * 3.4, 4.5, -7.7, .13, .13, 2.6 - Math.abs(q) * 2.4, 6); } P.kast(0xe8e2d0, -1.9, 3.8, -8, 1.9, 4.5, -7.2);
        P.kast(TU, 4.1, 0, -15.4, 4.9, 1, -14.8);
        P.lopp(); K.valgus(0, 7.5, -18, 0xfff0d4, 12, 26); K.valgus(0, 4, -28.5, 0xffe0b0, 8, 10); K.valgus(4.2, 1.7, -9.9, 0xffb860, 3, 4);
        const leek = new T.Mesh(new T.ConeGeometry(.04, .13, 5), new T.MeshBasicMaterial({ color: 0xffc050 })); leek.position.set(4.25, 1.24, -9.85); leek.visible = !!o.kuunal; K.g.add(leek); K.lahti(leek); K.tick((dt, t) => { if (leek.visible) leek.scale.y = 1 + Math.sin(t * 6) * .15; });
        const isa = K.inimene({ x: 2.4, z: -27.6, y: .18, a: -.3, nimi: 'preester Benedikt', pose: 'seisab', jutt: ['tere tulemast, vaikselt', 'meil mahuvad kõik ühte tuppa', 'kas su sõbrad käivad korralikult', 'opel vajab palvet, ma näen'], look: { top: 0x121214, hair: 0x6a5a4a, age: 48 } });
        K.inimene({ x: -2.6, z: -19.5, a: PI, nimi: 'vanaproua Leida', pose: 'istub', jutt: ['istu, siin on rahu', 'palvetan poiste eest', 'Kak võiks vahel tulla'], look: { top: 0x3a4a6a, hair: 0xe4e4e4, glasses: 1, age: 79, female: 1 } });
        K.tegu({ id: 'kuunal', x: 4.2, z: -10.9, r: 1.3, label: 'Süüta küünal', fn: () => { leek.visible = true; o.kuunal = 1; G().say(G().P, K.pick(['poiste tervise eest', 'et koju jõuaks', 'et Torja saaks mõistust']), 2.4); if (!o.k1) { o.k1 = 1; G().add(50, 'süütasid küünla'); } } });
        K.tegu({ id: 'vesi', x: -3.5, z: -9.6, r: 1.3, label: 'Kasta sõrm vette', fn: () => { G().say(G().P, K.pick(['külm aga kosutav', 'pea läks kohe selgemaks', 'juua ei tohi, tean']), 2.2); if (!o.vesi) { o.vesi = 1; G().add(20, 'said värske alguse'); } } });
        K.tegu({ id: 'piht', x: -3.8, z: -23.8, r: 1.4, label: 'Astu pihitooli ette', fn: () => { const n = o.piht = (o.piht || 0) + 1; G().say(G().P, ['sõin Kaku friikad ära', 'naersin Boge soengu üle', 'ütlesin et tulen viie minuti pärast'][(n - 1) % 3], 2.6); G().hiljem?.(2.6, () => G().say(isa, ['osta talle uued', 'see on andestatav', 'seda teevad kõik'][(n - 1) % 3], 2.4)); if (n == 1) G().add(70, 'kergendasid südant'); } });
        K.tegu({ id: 'orel', x: 3.6, z: -15.1, r: 1.4, label: 'Vajuta orelinuppu', fn: () => { G().fx?.('choir'); G().say(G().P, 'see kostis üle kiriku', 2.2); if (!o.orel) { o.orel = 1; G().add(40, 'mängisid ühte nooti'); } } });
        silt(K, 'ärge puudutage', .7, .2, 4.09, .75, -15.1, -H2, { bg: '#e8e0d0', fg: '#3a2a1a' });
      } }
    }, tapp: []
  });
}
