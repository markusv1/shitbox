// The students' house on Tõnissoni street (1902): red brick with white plaster bands, tall tent roofs, arched windows, a bay with a round corner column and the blue, black and white flag; inside only the black and gold hall. Frame: the front door, +z out to the street.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, VA = 0xece6d8, KA = 0x8a4636, KA2 = 0x7a3c2e, KL = 0x2c3a4c, PU = 0x4a2a1c, KV = 0x8d877c, KU = 0xc9a03a, MU = 0x1c1a1e;
  let TE;
  const Pliiats = K => {
    const B = new Map();
    const kolm = (c, a, b, d) => { let q = B.get(c); if (!q) B.set(c, q = { p: [], u: [] }); const x = b[0] - a[0], y = b[1] - a[1], z = b[2] - a[2], X = d[0] - a[0], Y = d[1] - a[1], Z = d[2] - a[2], nx = Math.abs(y * Z - z * Y), ny = Math.abs(z * X - x * Z), nz = Math.abs(x * Y - y * X); q.p.push(...a, ...b, ...d); for (const v of [a, b, d]) q.u.push(...ny > nx && ny > nz ? [v[0] / 2, v[2] / 2] : nx > nz ? [v[2] / 2, v[1] / 2] : [v[0] / 2, v[1] / 2]); }, nel = (c, a, b, d, e) => { kolm(c, a, b, d); kolm(c, a, d, e); };
    return {
      kolm, nel,
      kast(c, x0, y0, z0, x1, y1, z1) { nel(c, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(c, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(c, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(c, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(c, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(c, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      toru(c, x, y, z, r0, r1, h, n = 8) { for (let i = 0; i < n; i++) { const a = i / n * PI * 2, b = (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(c, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(c, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(c, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } },
      plaat(c, x, y, z, a, w, h, d = .05) { const C = Math.cos(a), S = Math.sin(a), p = (i, j) => [x + i * C + d * S, y + j, z - i * S + d * C]; nel(c, p(-w / 2, 0), p(w / 2, 0), p(w / 2, h), p(-w / 2, h)); },
      kaar(c, x, y, z, a, w, h, d = .05) { const C = Math.cos(a), S = Math.sin(a), p = (i, j) => [x + i * C + d * S, y + j, z - i * S + d * C], l = [[-w / 2, 0], [w / 2, 0]]; for (let i = 0; i <= 8; i++) { const q = i / 8 * PI; l.push([Math.cos(q) * w / 2, h - w / 2 + Math.sin(q) * w / 2]); } for (let i = 0; i < l.length; i++) kolm(c, p(0, h / 2), p(...l[i]), p(...l[(i + 1) % l.length])); },
      lopp() { for (const [c, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, typeof c == 'number' ? K.mat(c) : c); } }
    };
  };
  const OSAD = [[-11.6, -10.2, -4.5, -1.9, 7, 3], [4.6, -8.3, 13, -1.9, 7, 3], [-4.6, -10.2, 4.8, -.2, 9, 5], [13, -8.3, 17.4, -2.6, 4, 1.8], [-10.2, -19, 3.1, -10.2, 6.5, 3], [-13.4, -26.4, -1.2, -16.6, 6.5, 3.6], [3.2, -34.8, 17.7, -8.3, 8.2, 4.5]];
  const aken = (P, x, y, z, a, w, h, kaar) => { P[kaar ? 'kaar' : 'plaat'](VA, x, y - .14, z, a, w + .3, h + .28, .05); P[kaar ? 'kaar' : 'plaat'](KL, x, y, z, a, w, h, .08); P.plaat(VA, x, y, z, a, .07, h, .1); P.plaat(VA, x, y + h * .62, z, a, w, .07, .1); };
  const maja = (P, M, lahe) => {
    for (const [x0, z0, x1, z1, h, k] of OSAD) {
      for (const [a, b] of [[[x0, z1], [x1, z1]], [[x1, z0], [x0, z0]], [[x1, z1], [x1, z0]], [[x0, z0], [x0, z1]]]) P.nel(M, [a[0], -2, a[1]], [b[0], -2, b[1]], [b[0], h, b[1]], [a[0], h, a[1]]);
      const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, W = x1 - x0, D = z1 - z0, e = .5, pikk = W > D, r0 = pikk ? [x0 + D * .45, h + k, cz] : [cx, h + k, z0 + W * .45], r1 = pikk ? [x1 - D * .45, h + k, cz] : [cx, h + k, z1 - W * .45];
      const A = [x0 - e, h, z1 + e], B = [x1 + e, h, z1 + e], C = [x1 + e, h, z0 - e], E = [x0 - e, h, z0 - e];
      if (pikk) { P.nel(KA, A, B, r1, r0); P.nel(KA, C, E, r0, r1); P.kolm(KA2, B, C, r1); P.kolm(KA2, E, A, r0); }
      else { P.nel(KA2, B, C, r0, r1); P.nel(KA2, E, A, r1, r0); P.kolm(KA, A, B, r1); P.kolm(KA, C, E, r0); }
      if (!lahe) continue;
      P.kast(VA, x0 - .12, h - .55, z0 - .12, x1 + .12, h - .1, z1 + .12); P.kast(KV, x0 - .14, -2, z0 - .14, x1 + .14, .75, z1 + .14);
      if (h > 6) P.kast(VA, x0 - .08, 3.6, z0 - .08, x1 + .08, 3.85, z1 + .08);
    }
  };
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8);
  const lipp = (P, x, y, z, w, h) => [[0x1f6fc4], [0x141416], [0xf4f4f0]].forEach(([c], i) => P.kast(c, x, y - (i + 1) * h, z - .03, x + w, y - i * h, z + .03));
  Koht({
    id: 'tartu_seltsimaja', nimi: 'Üliõpilaste maja', x: 116534.5, z: 114150.9, a: .3665, r: 40, kaugus: 350, etak: [719797], takso: [116542, 114158.3, -1.35],
    valis(K) {
      TE ||= (() => { const m = K.tex(256, 256, g => { g.fillStyle = '#c8b4a0'; g.fillRect(0, 0, 256, 256); let s = 9; const r = () => (s = s * 16807 % 2147483647) / 2147483647; for (let j = 0; j < 24; j++) for (let x = -(j % 2) * 14; x < 256; x += 28) { const q = r() * 24 - 12; g.fillStyle = `rgb(${160 + q | 0},${70 + q | 0},${52 + q | 0})`; g.fillRect(x + 1, j * 10.67 + 1, 26, 8.8); } }); m.map.wrapS = m.map.wrapT = T.RepeatWrapping; return m; })();
      const P = Pliiats(K); maja(P, TE, 1);
      for (const x of [-10, -6.6]) { aken(P, x, 1.2, -1.9, 0, 1.3, 1.9); aken(P, x, 4.3, -1.9, 0, 1.3, 2, 1); }
      for (const x of [7, 10.4]) { aken(P, x, 1.2, -1.9, 0, 1.3, 1.9); aken(P, x, 4.3, -1.9, 0, 1.3, 2, 1); }
      for (const x of [-8.4, -4.5 - .9, 5.7, 12]) P.kast(VA, x - .15, .75, -1.95, x + .15, 6.5, -1.82);
      aken(P, 15.2, 1.2, -2.6, 0, 2, 1.8);
      for (const x of [-2.2, 0, 2.2]) aken(P, x, 4.4, -.2, 0, 1.4, 3, 1);
      for (const x of [-3.4, -1.1, 1.1, 3.4]) P.kast(VA, x - .12, 3.85, -.25, x + .12, 8.45, -.1);
      for (let i = 0; i < 24; i++) P.plaat(i % 2 ? KA2 : MU, -4.4 + i * .385, 8.52, -.2, 0, .22, .3, .14);
      for (const x of [-2.6, 2.4]) aken(P, x, 1.2, -.2, 0, 1.2, 1.8);
      P.kaar(VA, 0, 0, -.2, 0, 2.3, 3.4, .06); P.kaar(PU, 0, 0, -.2, 0, 1.7, 3, .1); P.plaat(KU, .3, 1.2, -.2, 0, .1, .3, .12);
      P.kast(VA, -1.6, 3.35, -.2, 1.6, 3.6, .55); P.kast(KV, -1.5, -.6, -.2, 1.5, .06, .7);
      P.toru(VA, 4.6, -.6, -.2, .75, .7, 4.4, 12); P.toru(KV, 4.6, -1, -.2, .85, .85, 1.6, 12); P.toru(VA, 4.6, 3.8, -.2, 1, 1, .3, 12); P.toru(KA, 4.6, 4.1, -.2, 1.1, 0, 1.8, 12);
      for (const z of [-13, -18, -23, -28, -32]) { aken(P, 17.7, 3.6, z, H2, 1.5, 3.4, 1); aken(P, 17.7, 1, z, H2, 1.2, 1.4); }
      for (const x of [6, 10.4, 14.8]) aken(P, x, 3.6, -34.8, PI, 1.5, 3.4, 1);
      for (const z of [-14, -19, -24, -30]) aken(P, 3.2, 3.6, z - (z > -30 ? 0 : 1), -H2, 1.2, 2.6, 1);
      for (const x of [-11, -7, -3.6]) { aken(P, x, 1.2, -26.4, PI, 1.3, 1.8); aken(P, x, 4, -26.4, PI, 1.3, 1.8); }
      for (const z of [-23, -20]) { aken(P, -13.4, 1.2, z, -H2, 1.3, 1.8); aken(P, -13.4, 4, z, -H2, 1.3, 1.8); }
      for (const z of [-4, -7.5]) { aken(P, -11.6, 1.2, z, -H2, 1.3, 1.9); aken(P, -11.6, 4.3, z, -H2, 1.3, 2, 1); }
      P.kast(KV, -.05, 3.6, -.2, .05, 3.7, 1.5); lipp(P, .06, 5.6, 1.4, 1.9, .42); P.kast(KV, -.03, 3.6, 1.37, .03, 5.75, 1.43);
      P.lopp();
      K.silt('ÜLIÕPILASTE MAJA', 3, .42, { bg: '#ece6d8', fg: '#3a2a1c', helk: .1 }).position.set(-3.1, 3.05, -1.75);
      for (const [x0, z0, x1, z1, h] of OSAD) K.takista(x0, -3, z0, x1, h + 2, z1);
      K.ring(4.6, -.2, .8, -2, 5);
      K.uks(0, -.1, 0, { to: 'saal', label: 'Astu majja', w: 1.7 });
      const o = K.o, G = () => K.G;
      K.tegu({ id: 'lipp', x: 2.2, z: 2.4, r: 1.8, label: 'Tervita lippu', fn: () => { G().say(G().P, K.pick(['sini-must-valge, ilus', 'müts maha, Kerb', 'tuul teeb oma töö']), 2.4); if (!o.lipp) { o.lipp = 1; G().add(30, 'tervitasid lippu'); } } });
      K.inimene({ x: -3.4, z: 2, a: .4, nimi: 'tudeng Karl-Erik', pose: 'seisab', jutt: ['saal on sees, tule', 'vanem kui su vanaisa maja', 'punane tellis, valged triibud', 'jalad pühi ära'], look: { top: 0x23262e, age: 24 } });
    },
    kauge(K) { World.ground(116534.5, 114150.9); const P = Pliiats(K); maja(P, KA, 0); P.lopp(); },
    sees: {
      saal: { h: 6, valgus: { taevas: 0xfff0d8, maa: 0x5a4a3a }, tee(K) {
        const P = Pliiats(K), o = K.o, G = () => K.G, tk = (x0, z0, x1, z1, h = 3) => K.takista(x0, 0, z0, x1, h, z1), tegu = (id, x, z, label, fn, r = 1.5) => K.tegu({ id, x, z, r, label, fn }), SE = K.mat(0x222026, { emissive: 0x0c0a10 });
        K.pind(-6, -14, 6, -.4, 0);
        for (let i = 0; i < 12; i++) P.nel(i % 2 ? 0x9a6e42 : 0x8d643c, [-6 + i, 0, -.4], [-5 + i, 0, -.4], [-5 + i, 0, -14], [-6 + i, 0, -14]);
        const S = [[[-6, -.4], [6, -.4]], [[6, -14], [-6, -14]], [[-6, -14], [-6, -.4]], [[6, -.4], [6, -14]]];
        for (const [a, b] of S) { const p = (q, y) => [q[0], y, q[1]]; P.nel(SE, p(b, 0), p(a, 0), p(a, 4.6), p(b, 4.6)); const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz), nx = dz / L * .02, nz = -dx / L * .02, c = [a[0] + nx, a[1] + nz], d = [b[0] + nx, b[1] + nz]; for (const [y, h] of [[.95, .06], [1.1, .03], [3.95, .08], [4.3, .2]]) P.nel(KU, p(d, y), p(c, y), p(c, y + h), p(d, y + h)); for (let i = 0; i < L / 1.2; i++) { const k = (i + .5) * 1.2 / L, x = c[0] + dx * k + nx, z = c[1] + dz * k + nz, an = Math.atan2(nx, nz); P.kaar(KU, x, 3.3, z, an, .34, .55, 0); P.kaar(MU, x, 3.36, z, an, .2, .4, .01); P.plaat(KU, x, 1.2, z, an, .03, 2.1, .01); } }
        const e = 1.5, Y0 = 4.6, Y1 = 6, V = [[-6, -.4], [6, -.4], [6, -14], [-6, -14]], U = [[-6 + e, -.4 - e], [6 - e, -.4 - e], [6 - e, -14 + e], [-6 + e, -14 + e]];
        for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; P.nel(0xd9cfb4, [V[j][0], Y0, V[j][1]], [V[i][0], Y0, V[i][1]], [U[i][0], Y1, U[i][1]], [U[j][0], Y1, U[j][1]]); }
        P.nel(0xefe8d4, [U[3][0], Y1, U[3][1]], [U[2][0], Y1, U[2][1]], [U[1][0], Y1, U[1][1]], [U[0][0], Y1, U[0][1]]);
        tk(-6.4, -.4, 6.4, 0, 6); tk(-6.4, -14.4, 6.4, -14, 6); tk(-6.4, -14.4, -6, 0, 6); tk(6, -14.4, 6.4, 0, 6);
        P.kaar(PU, 0, 0, -.4, PI, 1.7, 3, .05); K.uks(0, -.5, PI, { to: null, label: 'Mine välja', w: 1.7 });
        for (const z of [-3, -7, -11]) { P.kaar(VA, 5.98, 1.3, z, -H2, 2, 3.3, .04); P.kaar(0x8fb4d8, 5.98, 1.45, z, -H2, 1.7, 3, .07); P.plaat(VA, 5.98, 1.45, z, -H2, .08, 3, .09); P.plaat(VA, 5.98, 3.2, z, -H2, 1.7, .08, .09); }
        lipp(P, -1, 3.4, -13.95, 2, .45); P.kast(KU, -1.15, 3.42, -13.98, 1.15, 3.5, -13.9);
        P.kast(KV, -5.98, 0, -8.2, -5.5, 1.6, -5.8); P.kast(MU, -5.52, .15, -7.6, -5.49, 1, -6.4); P.kast(PU, -5.98, 1.6, -8.4, -5.4, 1.75, -5.6); tk(-6, -8.4, -5.4, -5.6, 2);
        const tuli = new T.Group(); K.g.add(tuli); K.lahti(tuli); for (const [dz, h] of [[-.3, .45], [0, .65], [.3, .4]]) { const q = K.mesh(new T.ConeGeometry(.14, h, 6), K.mat(0xffa830, { emissive: 0xd85a10 }), -5.45, .2 + h / 2, -7 + dz); tuli.add(q); }
        let puud = 0; K.tick((dt, t) => { puud = Math.max(0, puud - dt); tuli.scale.y = 1 + (puud ? .5 : 0) + Math.sin(t * 2.2) * .08; });
        tegu('kamin', -4.6, -7, 'Viska halg kaminasse', () => { puud = 6; G().say(G().P, K.pick(['nüüd on soe', 'sädemed lendavad', 'see oli vist tooli jalg']), 2.4); if (!o.kamin) { o.kamin = 1; G().add(30, 'kütsid saali soojaks'); } });
        P.kast(PU, -1, .74, -10.8, 1, .84, -4.8); for (const x of [-.85, .85]) for (const z of [-10.6, -5]) P.kast(PU, x - .08, 0, z - .08, x + .08, .74, z + .08); tk(-1, -10.8, 1, -4.8, 1);
        for (let i = 0; i < 8; i++) { const x = i % 2 ? .6 : -.6, z = -5.4 - i * .66; P.toru(0xd8a030, x, .84, z, .1, .1, .22, 8); P.toru(0xfffaf0, x, 1.06, z, .11, .08, .06, 8); }
        for (const z of [-6, -7.8, -9.6]) for (const s of [-1, 1]) { K.asi('tool', s * 1.5, z, -s * H2, { col: 0x4a2a1c }); }
        tegu('olu', 0, -3.8, 'Võta kruus', () => { const g = G(); o.olu = (o.olu || 0) + 1; if (o.olu > 4) return g.say(kaja, 'aitab, sul on juba kaks nina', 2.4); g.take('beer'); g.say(kaja, K.pick(['vivat, lahkelt', 'võta, aga joo istudes', 'ära pillu põrandale']), 2.4); }, 1.4);
        P.kast(MU, 3, 0, -13.8, 5.2, 1.25, -13.1); P.kast(VA, 3.1, .75, -13.12, 5.1, .82, -12.85); for (let i = 0; i < 12; i++) P.kast(MU, 3.2 + i * .16, .82, -13.05, 3.28 + i * .16, .84, -12.88); tk(3, -14, 5.2, -12.85, 1.5);
        tegu('klaver', 4.1, -12.1, 'Mängi klaverit', () => { const g = G(); heli(K, 'orel'); g.say(g.P, 'plim. plim. PLÕNN', 2.2); g.hiljem(2.4, () => g.say(mart, K.pick(['see ei olnud hümn', 'kaunis, lõpeta ära', 'klahv kukkus ära']), 2.4)); if (!o.klaver) { o.klaver = 1; g.add(30, 'mängisid seltsi klaverit'); } });
        P.kast(PU, -5.8, 0, -13.98, -2.4, 3, -13.5); for (let j = 0; j < 4; j++) { P.kast(0x6a4426, -5.8, .65 * j + .4, -13.5, -2.4, .65 * j + .46, -13.42); for (let i = 0; i < 16; i++) P.kast([0x7a2f24, 0x2f4a3a, 0x8a6a34, 0x33405a, 0xd9cba4][(i + j * 2) % 5], -5.7 + i * .2, .65 * j + .46, -13.55, -5.54 + i * .2, .65 * j + .86 + (i % 3) * .05, -13.46); } tk(-5.9, -14, -2.3, -13.3);
        tegu('raamat', -4.1, -12.4, 'Loe laulikut', () => G().say(G().P, K.pick(['kõik salmid on joomisest', 'lehekülg 40 on õlle all kannatanud', 'keegi on vuntsid joonistanud']), 2.6));
        tegu('laul', 0, -12, 'Laula seltsiga', () => { const g = G(); g.fx?.('choir'); g.say(g.P, 'GAU-DE-AA-MUS', 2.4); g.hiljem(2.4, () => g.say(mart, K.pick(['nii, kõik koos veel', 'sa laulad valet keelt', 'kõrgemalt, lagi kannatab']), 2.4)); if (!o.laul) { o.laul = 1; g.add(50, 'laulsid saalis kaasa'); } }, 1.6);
        for (const z of [-4.5, -10]) { P.toru(MU, 0, 4.4, z, .03, .03, 1.6, 4); P.toru(KU, 0, 4.3, z, .6, .6, .1, 10); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; P.toru(0xfff2c8, Math.sin(a) * .56, 4.4, z + Math.cos(a) * .56, .05, .02, .26, 5); } }
        P.lopp(); K.valgus(0, 4.3, -4.5, 0xffe6bc, 9, 16); K.valgus(0, 4.3, -10, 0xffe6bc, 9, 16);
        const kaja = K.inimene({ x: -3.2, z: -3.4, a: .8, nimi: 'tudeng Kaja', pose: 'seisab', jutt: ['seinad värviti mustaks, ilus v', 'kuld seinas on käsitöö', 'kamin küdeb, istu maha', 'raamatukogu on üleval, vaikselt'], look: { female: 1, age: 22 } });
        const mart = K.inimene({ x: 2.7, z: -11.8, a: -.5, nimi: 'vilistlane Aksel', pose: 'seisab', jutt: ['minu ajal oli laul pikem', 'selts on eluaeg, õlu ka', 'klaver on häälest ära aastast 1968'], look: { top: 0x2a2a30, hair: 0xd8d8d8, age: 74 } });
      } }
    }, tapp: []
  });
}
