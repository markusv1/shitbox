// Tartu Uspenski cathedral (1783): ochre-yellow early classicist church with an octagonal drum and dark dome, four small onion towers and a stepped bell tower with a tall spire over the west porch; inside the iconostasis, candle stands, white stoves and a painted dome. Frame: middle of the square nave, +z out of the west door.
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
        kaar(c, u, y, w, h, o, n = 7) { for (let i = 0; i < n; i++) { const a = i / n * PI, b = (i + 1) / n * PI; kolm(c, at(u, y, o), at(u + Math.cos(a) * w / 2, y + Math.sin(a) * h, o), at(u + Math.cos(b) * w / 2, y + Math.sin(b) * h, o)); } },
        aken(u, y, w, h, raam = 0xf2eee2, klaas = 0x3d5264, kaar = 0) { e.plaat(raam, u - w / 2 - .12, u + w / 2 + .12, y - .14, y + h + .12, .03); e.plaat(klaas, u - w / 2, u + w / 2, y, y + h, .05); e.plaat(raam, u - .035, u + .035, y, y + h, .07); e.plaat(raam, u - w / 2, u + w / 2, y + h * .66, y + h * .66 + .06, .07); if (kaar) { e.kaar(raam, u, y + h + .1, w + .28, w / 2 + .14, .04); e.kaar(klaas, u, y + h + .1, w, w / 2, .06); } } }; return e; },
      kelp(c, x0, z0, x1, z1, y, h, o = .4, k = 1) { x0 -= o; x1 += o; z0 -= o; z1 += o; const Y = y + h, lai = x1 - x0 >= z1 - z0, d = (lai ? z1 - z0 : x1 - x0) / 2 * k, a = lai ? [x0 + d, Y, (z0 + z1) / 2] : [(x0 + x1) / 2, Y, z0 + d], b = lai ? [x1 - d, Y, (z0 + z1) / 2] : [(x0 + x1) / 2, Y, z1 - d], p = [x0, y, z1], q = [x1, y, z1], r = [x1, y, z0], s = [x0, y, z0]; if (lai) { nel(c, p, q, b, a); nel(c, r, s, a, b); kolm(c, q, r, b); kolm(c, s, p, a); } else { nel(c, q, r, a, b); nel(c, s, p, b, a); kolm(c, p, q, b); kolm(c, r, s, a); } },
      porand(c, x0, z0, x1, z1, y) { nel(c, [x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0]); },
      lopp() { for (const [c, p] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); K.mesh(g, typeof c == 'number' ? K.mat(c) : c); } B.clear(); }
    }; return P;
  };
  const silt = (K, text, w, h, x, y, z, a = 0, o) => { const m = K.silt(text, w, h, o); m.position.set(x, y, z); m.rotation.y = a; return m; };
  const tuba = (K, P, x0, z0, x1, z1, h, sein, porand, lagi = 0xece6d8) => { K.pind(x0, z0, x1, z1, 0); P.porand(porand, x0, z0, x1, z1, 0); P.nel(lagi, [x0, h, z0], [x1, h, z0], [x1, h, z1], [x0, h, z1]); for (const [a, b, c, d] of [[x0, z0, x1, z0], [x1, z0, x1, z1], [x1, z1, x0, z1], [x0, z1, x0, z0]]) { const e = P.sein(a, b, c, d); e.plaat(sein, 0, e.L, 0, h); e.plaat(0x6a5a48, 0, e.L, 0, .14, .02); } K.takista(x0 - .3, 0, z0 - .3, x1 + .3, h, z0); K.takista(x0 - .3, 0, z1, x1 + .3, h, z1 + .3); K.takista(x0 - .3, 0, z0, x0, h, z1); K.takista(x1, 0, z0, x1 + .3, h, z1); };
  const uks = (P, x, z, a, w = 1.1, h = 2.2, c = 0x6a4428) => { const s = Math.sin(a), k = Math.cos(a), e = P.sein(x - k * (w / 2 + .15), z + s * (w / 2 + .15), x + k * (w / 2 + .15), z - s * (w / 2 + .15)); e.plaat(0xe8e0cc, 0, w + .3, 0, h + .14, .03); e.plaat(c, .15, w + .15, 0, h, .05); e.plaat(0xc9a24a, w - .1, w, 1, 1.1, .07); };
  const KO = 0xdca944, VA = 0xf1ead6, SO = 0x8d877c, KA = 0x2b2e34, KU = 0xd2a53c, TU = 0x4a2e1c;
  const kuppel = (P, c, x, y, z, R, H, n = 8, a0 = PI / 8) => { for (let i = 0; i < 4; i++) { const a = i / 4 * H2, b = (i + 1) / 4 * H2; P.toru(c, x, y + H * Math.sin(a), z, R * Math.cos(a), Math.max(.12, R * Math.cos(b)), H * (Math.sin(b) - Math.sin(a)), n, a0); } };
  const sibul = (P, x, y, z, r) => { for (const [a, b, h0, h1] of [[.6, 1, 0, .5], [1, .85, .5, 1], [.85, .35, 1, 1.45], [.35, .06, 1.45, 2]]) P.toru(KA, x, y + h0 * r, z, a * r, b * r, (h1 - h0) * r, 8); };
  const rist = (P, x, y, z, h) => { P.kast(KU, x - .07, y, z - .07, x + .07, y + h, z + .07); P.kast(KU, x - h * .28, y + h * .66, z - .06, x + h * .28, y + h * .75, z + .06); P.kast(KU, x - h * .16, y + h * .34, z - .06, x + h * .16, y + h * .42, z + .06); };
  const tahk = (P, x0, z0, x1, z1, n, h) => { const e = P.sein(x0, z0, x1, z1); e.plaat(SO, 0, e.L, -1.5, 1.2, .06); e.plaat(KO, 0, e.L, 1.2, h); e.plaat(VA, 0, e.L, h - .45, h, .14); e.plaat(VA, 0, e.L, 1.2, 1.42, .1); for (let i = 0; i <= n; i++) { const u = .3 + (e.L - .6) * i / n; e.plaat(VA, u - .28, u + .28, 1.4, h - .45, .08); } return e; };
  const kere = (P, lahe) => {
    if (!lahe) { P.kast(KO, -12, -1, -12.2, 12, 9, 11.6); P.kelp(KA, -12, -12.2, 12, 11.6, 9, 2.6); P.toru(KO, 0, 10, 0, 5.4, 5.4, 6.4, 8, PI / 8); kuppel(P, KA, 0, 16.4, 0, 5.8, 5); P.kast(KO, -3.2, -1, 12, 2.8, 15, 18.6); P.toru(VA, -.2, 15, 15.3, 2.6, 2.6, 4, 8, PI / 8); P.toru(KA, -.2, 19, 15.3, 2.7, .15, 12, 8, PI / 8); P.toru(KU, -.2, 31, 15.3, .15, .15, 2.4, 4); return; }
    for (const [a, b, c, d] of [[-12, 11.6, -4.6, 11.6], [4.2, 11.6, 12, 11.6], [12, 11.6, 12, -12.2], [12, -12.2, -12, -12.2], [-12, -12.2, -12, 11.6]]) { const L = Math.hypot(c - a, d - b), long = L > 12, e = tahk(P, a, b, c, d, long ? 6 : 2, 9); for (const u of long ? [3.4, 7.6, L / 2, L - 7.6, L - 3.4] : [L / 2]) { e.aken(u, 2.6, 1.3, 3, VA, 0x35485c, 1); e.aken(u, 7.1, .8, .8, VA, 0x35485c); } if (long) { const u = L / 2; P.kolm(VA, e.at(u - 5.2, 9, .16), e.at(u + 5.2, 9, .16), e.at(u, 11.9, .16)); P.kolm(KO, e.at(u - 4.4, 9.25, .2), e.at(u + 4.4, 9.25, .2), e.at(u, 11.45, .2)); e.kaar(VA, u, 9.5, 1.3, .65, .24); } }
    tahk(P, -4.6, 11.6, -4.6, 18.9, 2, 8).aken(3.6, 2.4, 1.1, 2.8, VA, 0x35485c, 1); tahk(P, 4.2, 18.9, 4.2, 11.6, 2, 8).aken(3.7, 2.4, 1.1, 2.8, VA, 0x35485c, 1);
    { const e = tahk(P, -4.6, 18.9, 4.2, 18.9, 3, 8); e.kaar(VA, 4.4, 3.4, 3, 1.5, .11); e.plaat(VA, 2.9, 5.9, 0, 3.4, .11); e.kaar(TU, 4.4, 3.4, 2.4, 1.2, .14); e.plaat(TU, 3.2, 5.6, .1, 3.4, .14); e.plaat(KA, 4.37, 4.43, .1, 3.4, .17); for (const u of [3.6, 4.9]) for (const y of [.5, 2]) e.plaat(0x66422a, u, u + .5, y, y + 1.1, .17); P.kolm(VA, e.at(1.9, 5.4, .2), e.at(6.9, 5.4, .2), e.at(4.4, 7, .2)); }
    P.kast(SO, -2.4, -1.5, 18.9, 2, .1, 20); P.kelp(KA, -12, -12.2, 12, 11.6, 9, 2.6); P.kelp(KA, -4.6, 8, 4.2, 18.9, 8, 1.8, .3);
    P.toru(KO, 0, 10, 0, 5.4, 5.4, 6.4, 8, PI / 8); P.toru(VA, 0, 16, 0, 5.75, 5.75, .45, 8, PI / 8);
    for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2, r = 5.05, t = 2.1, c = Math.cos(a), s = Math.sin(a), e = P.sein(s * r - c * t, c * r + s * t, s * r + c * t, c * r - s * t); e.aken(t, 12.3, 1.3, 2.4, VA, 0x35485c, 1); }
    kuppel(P, KA, 0, 16.4, 0, 5.8, 5); P.toru(KO, 0, 21.2, 0, 1.2, 1.2, 1.8, 8); sibul(P, 0, 23, 0, 1.3); rist(P, 0, 25.4, 0, 2.2);
    for (const [x, z] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const X = x * 4.7, Z = z * 4.7; P.toru(KO, X, 10.4, Z, 1.5, 1.5, 5, 8); P.toru(VA, X, 15.4, Z, 1.7, 1.7, .3, 8); kuppel(P, KA, X, 15.7, Z, 1.6, 1.2); sibul(P, X, 16.7, Z, .65); rist(P, X, 17.9, Z, 1); }
    const x = -.2, z = 15.3; P.kast(KO, -3.2, 8, 12.4, 2.8, 14.4, 18.4); P.kast(VA, -3.45, 14.4, 12.15, 3.05, 14.9, 18.65);
    for (const [a, b, c, d] of [[-3.2, 18.4, 2.8, 18.4], [2.8, 18.4, 2.8, 12.4], [-3.2, 12.4, -3.2, 18.4]]) { const e = P.sein(a, b, c, d); e.aken(3, 10.6, 1.6, 2.2, VA, 0x1c1e22, 1); }
    P.toru(KO, x, 14.9, z, 2.5, 2.5, 3.6, 8, PI / 8); for (let i = 0; i < 4; i++) { const a = i * H2, r = 2.34, c = Math.cos(a), s = Math.sin(a), e = P.sein(x + s * r - c, z + c * r + s, x + s * r + c, z + c * r - s); e.aken(1, 15.6, .9, 1.7, VA, 0x1c1e22, 1); }
    P.toru(VA, x, 18.5, z, 2.75, 2.75, .35, 8, PI / 8); kuppel(P, KA, x, 18.85, z, 2.6, 1.8); P.toru(KO, x, 20.4, z, 1.2, 1.2, 2.4, 8, PI / 8); P.toru(VA, x, 22.8, z, 1.4, 1.4, .25, 8, PI / 8); P.toru(KA, x, 23.05, z, 1.2, .12, 8, 8, PI / 8); P.toru(KU, x, 31, z, .1, .35, .35, 6); P.toru(KU, x, 31.35, z, .35, .08, .35, 6); rist(P, x, 31.6, z, 1.8);
  };
  const ikoon = (P, e, u, y, w, h, rüü) => { e.plaat(KU, u - w / 2 - .09, u + w / 2 + .09, y - .09, y + h + .09, .03); e.plaat(0x7a2e24, u - w / 2, u + w / 2, y, y + h, .05); e.kaar(0xe8c35a, u, y + h * .66, w * .62, w * .33, .07); e.kaar(rüü, u, y, w * .8, h * .5, .08); e.kaar(0xd9a47c, u, y + h * .6, w * .26, w * .17, .09); e.plaat(0xd9a47c, u - w * .13, u + w * .13, y + h * .5, y + h * .6, .09); };
  Koht({
    id: 'tartu_uspenski', nimi: 'Uspenski kirik', x: 117209.9, z: 113423.9, a: -1.353, r: 26, kaugus: 500, etak: [723311], takso: [117169, 113431, 0],
    valis(K) {
      const P = Pen(K); kere(P, 1); P.porand(0x9a948a, -2.6, 20, 2.2, 36, .06); P.lopp();
      K.takista(-12, -2, -12.2, 12, 9, 11.6); K.takista(-4.6, -2, 11.6, 4.2, 9, 18.9); K.pind(-2.4, 18.9, 2, 20, .1);
      K.uks(-.2, 18.95, 0, { to: 'kirik', label: 'Astu kirikusse', w: 2.2 });
      for (const x of [-7, 6.6]) { K.asi('lill', x, 20.5, 0); K.asi('pink', x * 1.25, 24, -Math.sign(x) * H2); }
      silt(K, 'UINUMISE KATEDRAAL', 3.6, .45, -.2, 7.35, 19.15, 0, { bg: '#f1ead6', fg: '#4a2e1c' });
      const memm = K.inimene({ x: 4.6, z: 22, a: -.7, nimi: 'memm Nadja', pose: 'seisab', jutt: ['kollane maja, must müts', 'sisse võid, tossud pühi', 'kellad lööb pühapäeval', 'vaata torni, aga ära komista'], look: { top: 0x4a3a5a, hair: 0xd8d8d8, age: 74, female: 1 } });
      K.tegu({ id: 'torn', x: -5, z: 24, r: 2, label: 'Loe kupleid', fn: () => { const n = K.o.torn = (K.o.torn || 0) + 1; K.G.say(K.G.P, ['üks suur, neli väikest', 'ja kellatorn pealekauba', 'kael on juba kange'][(n - 1) % 3], 2.4); if (n == 1) K.G.add(30, 'lugesid kuplid üle'); if (n == 3) K.G.say(memm, 'võta rahulikult, nad ei kao', 2.4); } });
    },
    kauge(K) { const P = Pen(K); kere(P, 0); P.lopp(); },
    sees: { kirik: { valgus: { taevas: 0xfff0d8, maa: 0x8a7662 }, tee(K) {
      const P = Pen(K), o = K.o, G = () => K.G, hiljem = (s, f) => G().hiljem(s, f);
      tuba(K, P, -9, -10, 9, 9, 7, 0xe9e0c8, 0x8a6a48);
      for (let i = 0; i < 9; i++) for (let j = i % 2; j < 9; j += 2) P.porand(0x7c5e40, -9 + i * 2, -10 + j * 2.1, -7 + i * 2, -7.9 + j * 2.1, .004);
      P.porand(0x8f2e2c, -1.1, -6, 1.1, 8.6, .012); P.porand(0xb8a890, -9, -10, 9, -5.6, .016);
      for (const [a, b, c, d] of [[-9, -10, 9, -10], [9, -10, 9, 9], [9, 9, -9, 9], [-9, 9, -9, -10]]) { const e = P.sein(a, b, c, d); e.plaat(KU, 0, e.L, 5.4, 5.55, .06); for (let u = 2.4; u < e.L - 1; u += 4.6) { e.kaar(0x6a8a9a, u, 4.2, 3.4, 1, .04); e.kaar(0xe9e0c8, u, 4.2, 3, .8, .05); } }
      for (const s of [-1, 1]) for (const z of [-1.5, 4]) { const e = P.sein(s * 8.98, z + s * .7, s * 8.98, z - s * .7); e.aken(.7, 1.6, 1.2, 2.2, 0xffffff, 0xcfe2f4, 1); }
      { const e = P.sein(-6.6, -6.6, 6.6, -6.6); e.plaat(TU, 0, 5.5, 0, 4.1); e.plaat(TU, 7.7, 13.2, 0, 4.1); e.plaat(TU, 5.5, 7.7, 2.9, 4.1); e.plaat(KU, 0, 13.2, 4.1, 4.3, .06); e.plaat(KU, 0, 5.5, .9, 1.02, .06); e.plaat(KU, 7.7, 13.2, .9, 1.02, .06);
        for (const [u, c] of [[.9, 0x3a6a4a], [2.7, 0x2c4a7a], [4.5, 0x8a3a5a], [8.7, 0x8a2a24], [10.5, 0x3a5a8a], [12.3, 0x5a4a2a]]) ikoon(P, e, u, 1.3, 1.15, 2.4, c);
        for (const s of [-1, 1]) { const u = 6.6 + s * .56; e.plaat(KU, u - .5, u + .5, .1, 2.6, .05); for (let i = 0; i < 4; i++) e.plaat(0x8a6a20, u - .4, u + .4, .3 + i * .55, .7 + i * .55, .07); }
        e.kaar(KU, 6.6, 2.6, 2.4, .7, .06); ikoon(P, e, 6.6, 3.1, .8, .9, 0x2c4a7a); for (let i = 0; i < 5; i++) ikoon(P, e, 1.5 + i * 2.55, 4.5, .9, 1.2, [0x3a6a4a, 0x8a2a24, 0x2c4a7a, 0x5a3a6a, 0x8a5a20][i]);
        K.takista(-6.6, 0, -7, 6.6, 4, -6.5); P.kast(KU, 6.55 - 6.6, 6.1, -6.62, .05, 6.9, -6.56); P.kast(KU, -.25, 6.55, -6.62, .25, 6.68, -6.56); }
      for (const s of [-1, 1]) for (const z of [-8.9, 7.9]) { const x = s * 8.2; P.kast(0xf6f4ee, x - .65, 0, z - .65, x + .65, 3.6, z + .65); for (const y of [.5, 2.4, 3.6]) P.kast(0xdcd8cc, x - .75, y, z - .75, x + .75, y + .16, z + .75); P.toru(0xf6f4ee, x, 3.76, z, .5, .1, .5, 8); P.kast(0x2a2a2c, x - s * .7, .6, z - .25, x - s * .64, 1.1, z + .25); K.takista(x - .75, 0, z - .75, x + .75, 3.6, z + .75); }
      { const v = (c, Y, l) => { for (let i = 1; i + 1 < l.length; i++) P.kolm(c, [l[0][0], Y, l[0][1]], [l[i][0], Y, l[i][1]], [l[i + 1][0], Y, l[i + 1][1]]); }, ring = (c, Y, x, z, r) => v(c, Y, [...Array(14)].map((_, i) => [x + Math.cos(i / 14 * PI * 2) * r, z + Math.sin(i / 14 * PI * 2) * r])); [KU, 0xf1ead6, 0x6a9ab8].forEach((c, i) => ring(c, 6.97 - i * .012, 0, -.5, [3.6, 3.2, 2.9][i])); v(0x2f5a80, 6.93, [[-2.4, -.4], [2.4, -.4], [1.8, 1.4], [0, 2.3], [-1.8, 1.4]]); v(0x6a4226, 6.91, [[-.9, -.5], [.9, -.5], [.6, .2], [-.6, .2]]); P.kast(0x6a4226, -.04, 6.9, -2.1, .04, 6.94, -.5); v(0xf6f2e6, 6.9, [[.04, -2], [1, -.7], [.04, -.7]]); ring(0xf2d46a, 6.89, 0, .9, .5); ring(0xf6f2e6, 6.88, 0, .9, .24); }
      for (const [x, z] of [[-3.6, -4.6], [3.6, -4.6], [0, -2.4]]) { P.toru(0x8a6a2a, x, 0, z, .3, .08, .25, 8); P.toru(0x8a6a2a, x, .25, z, .05, .05, .85, 6); P.toru(KU, x, 1.1, z, .1, .42, .12, 10); for (let i = 0; i < 9; i++) { const a = i / 9 * PI * 2; P.toru(0xf4e8c0, x + Math.sin(a) * .3, 1.2, z + Math.cos(a) * .3, .018, .018, .2 + i % 3 * .05, 4); } K.ring(x, z, .45, 0, 1.4); }
      P.toru(0x8a6a2a, 0, 4.9, 2.5, .03, .03, 2.1, 4); for (const [y, r] of [[4.3, 1], [4.9, .55]]) { P.toru(KU, 0, y, 2.5, r, r, .08, 12); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; P.toru(0xfff2c8, Math.sin(a) * r, y + .08, 2.5 + Math.cos(a) * r, .04, .02, .25, 4); } }
      P.kast(TU, -7.4, 0, 1.8, -6.6, 1.05, 2.6); P.kast(KU, -7.5, 1.05, 1.7, -6.5, 1.1, 2.7); K.takista(-7.4, 0, 1.8, -6.6, 1.2, 2.6);
      uks(P, 0, 8.98, PI, 2, 2.9); P.lopp();
      K.uks(0, 9, PI, { to: null, label: 'Mine välja', w: 2 });
      const leek = new T.Group(); for (let i = 0; i < 5; i++) { const m = new T.Mesh(new T.ConeGeometry(.03, .1, 5), new T.MeshBasicMaterial({ color: 0xffce60 })); m.position.set(-.3 + i * .15, 1.55, -2.4 + (i % 2) * .16); leek.add(m); } leek.visible = !!o.kuunal; K.g.add(leek); K.lahti(leek);
      K.tick((dt, t) => { if (leek.visible) leek.children.forEach((m, i) => m.scale.y = 1 + Math.sin(t * 4 + i * 2) * .12); });
      const isa = K.inimene({ x: 3, z: -5.4, a: -.3, nimi: 'isa Serafim', pose: 'seisab', jutt: ['siin seistakse, pinke ei ole', 'võta aega, kiiret pole', 'su sõbrad olid eile vaiksed. peaaegu', 'ahi on vana, aga soe', 'maalitud meri, märjaks ei saa'], look: { top: 0x18181c, hair: 0x8a8078, age: 60 } });
      K.inimene({ x: -5.8, z: 2.2, a: -1.57, nimi: 'küünlamüüja', pose: 'seisab', jutt: ['küünal on üks euro', 'sosinal, palun', 'müts võta maha, ka see Kerb'], look: { top: 0x3a4a5a, hair: 0x5a3a2a, age: 48, female: 1 } });
      const tegu = (id, x, z, label, fn, r = 1.5) => K.tegu({ id, x, z, r, label, fn });
      tegu('kuunal', 0, -1.3, 'Süüta küünal', () => { const g = G(); if (!g.maksa(1)) return g.say(g.P, 'sente pole, mõtlen niisama', 2.4); leek.visible = true; o.kuunal = 1; g.say(g.P, K.pick(['poiste terviseks', 'et opel käima läheks', 'et pea ei valutaks', 'vanaema jaoks']), 2.4); if (!o.k2) { o.k2 = 1; g.add(60, 'süütasid küünla'); } }, 1.8);
      tegu('lagi', 0, 2.2, 'Vaata lage', () => { const g = G(), n = o.lagi = (o.lagi || 0) + 1; g.cv.pitch = -.5; g.say(g.P, ['paat, lained ja rahu', 'maalitud nii kõrgele, kuidas', 'kael ütles aitab'][(n - 1) % 3], 2.6); if (n == 1) g.add(30, 'vaatasid kuplit'); });
      tegu('ahi', 6.6, 7.6, 'Soojenda käsi', () => { const g = G(); g.say(g.P, K.pick(['soe nagu saunas, aga viisakam', 'sõrmed tulid tagasi', 'siia jääks talveks']), 2.4); g.varu.elu?.lahe(8); }, 1.6);
      tegu('seis', -3, -3.4, 'Seisa vaikselt', () => { const g = G(); g.say(g.P, '...', 2); g.varu.elu?.lahe(15); hiljem(2.2, () => g.say(isa, 'hästi seisid', 2)); if (!o.seis) { o.seis = 1; g.add(50, 'olid minuti vait'); } });
    } } }
  });
}
