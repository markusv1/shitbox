// Kolkja Old Believers' museum on lake Peipsi: pale two storey L-shaped house with white window frames and a red roof; inside the icon corner with eight-pointed cross, folk clothes, a home room with white stove, samovar, loom and fishing nets. Frame: the middle of the house, +z the door side.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, VALGE = 0xf2efe6, PUU = 0x6e3f22, KULD = 0xd0a94a, SEIN = 0xe6d9a8, KATUS = 0x8e3c2e, KIVI = 0x8a8278;
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    return {
      kolm, nel,
      kast(m, x0, y0, z0, x1, y1, z1) { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      toru(m, x, y, z, r0, r1, h, n = 7) { for (let i = 0; i < n; i++) { const a = i / n * PI * 2, b = (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } },
      seinal(m, x, y, z, a, w, h, u, d = .05) { const c = Math.cos(a), s = Math.sin(a), p = (i, j) => [x + i * c + d * s, y + j, z - i * s + d * c]; nel(m, p(-w / 2, 0), p(w / 2, 0), p(w / 2, h), p(-w / 2, h), u); },
      lauk(m, x, y, z, a, w, h, d) { const c = Math.cos(a), s = Math.sin(a), p = (i, j, k) => [x + i * w / 2 * c + k * d / 2 * s, y + j * h, z - i * w / 2 * s + k * d / 2 * c]; for (const [q, r, t, v] of [[[-1, 0, 1], [1, 0, 1], [1, 1, 1], [-1, 1, 1]], [[1, 0, 1], [1, 0, -1], [1, 1, -1], [1, 1, 1]], [[-1, 0, -1], [-1, 0, 1], [-1, 1, 1], [-1, 1, -1]], [[-1, 1, 1], [1, 1, 1], [1, 1, -1], [-1, 1, -1]]]) nel(m, p(...q), p(...r), p(...t), p(...v)); },
      lopp() { for (const [m, q] of B) { const o = new T.BufferGeometry(); o.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); o.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); o.computeVertexNormals(); K.mesh(o, m); } B.clear(); }
    };
  };
  const tuba = (K, P, x0, z0, x1, z1, h, sein, porand, lagi) => {
    K.pind(x0, z0, x1, z1, 0);
    for (let i = 0, n = Math.round((x1 - x0) / .55), w = (x1 - x0) / n; i < n; i++) P.nel(i % 2 ? porand[0] : porand[1], [x0 + i * w, 0, z1], [x0 + i * w + w, 0, z1], [x0 + i * w + w, 0, z0], [x0 + i * w, 0, z0]);
    P.nel(lagi, [x0, h, z0], [x1, h, z0], [x1, h, z1], [x0, h, z1]);
    for (let x = x0 + 1.2; x < x1; x += 2.1) P.kast(PUU, x - .09, h - .16, z0, x + .09, h, z1);
    for (const [ax, az, bx, bz] of [[x0, z0, x1, z0], [x1, z0, x1, z1], [x1, z1, x0, z1], [x0, z1, x0, z0]]) { P.nel(sein, [ax, 0, az], [bx, 0, bz], [bx, h, bz], [ax, h, az]); const a = Math.atan2(-(bz - az), bx - ax), l = Math.hypot(bx - ax, bz - az); P.lauk(PUU, (ax + bx) / 2 + Math.sin(a) * .03, 0, (az + bz) / 2 + Math.cos(a) * .03, a, l, .16, .06); }
    K.takista(x0 - .4, -1, z0 - .4, x0, h, z1 + .4); K.takista(x1, -1, z0 - .4, x1 + .4, h, z1 + .4); K.takista(x0 - .4, -1, z0 - .4, x1 + .4, h, z0); K.takista(x0 - .4, -1, z1, x1 + .4, h, z1 + .4);
  };
  const ukseleht = (P, x, z, a) => { P.lauk(VALGE, x + Math.sin(a) * .03, 0, z + Math.cos(a) * .03, a, 1.4, 2.36, .06); P.lauk(PUU, x + Math.sin(a) * .07, 0, z + Math.cos(a) * .07, a, 1.16, 2.24, .06); for (const y of [.25, 1.3]) P.lauk(0x80502e, x + Math.sin(a) * .1, y, z + Math.cos(a) * .1, a, .8, .75, .04); P.lauk(0xd8b050, x + Math.sin(a) * .13 + Math.cos(a) * .4, 1.08, z + Math.cos(a) * .13 - Math.sin(a) * .4, a, .08, .12, .05); };
  const cell = (x, y, w, h, e = 1) => { const a = (x + e) / 512, b = (x + w - e) / 512, c = 1 - (y + h - e) / 512, d = 1 - (y + e) / 512; return [[a, c], [b, c], [b, d], [a, d]]; };
  const C = { silt: cell(0, 0, 512, 96), ikoon: [0, 1, 2, 3].map(i => cell(i * 128, 96, 128, 168)), lina: cell(0, 264, 256, 96), aken: cell(256, 264, 96, 128), vaip: cell(0, 392, 256, 112), tahvel: cell(352, 264, 160, 128) };
  let MA;
  const pildid = K => {
    if (MA) return;
    MA = K.tex(512, 512, g => {
      const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, t = (q, x, y, z, c, w = 500) => { g.fillStyle = c; g.font = `bold ${z}px Georgia,serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, x, y, w); }, o = (c, x, y, a, b) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b, 0, 0, 7); g.fill(); };
      F('#fff', 0, 0, 512, 512);
      F('#f4efdc', 0, 0, 512, 96); g.strokeStyle = '#5a2e18'; g.lineWidth = 6; g.strokeRect(5, 5, 502, 86); t('VANAUSULISTE MUUSEUM', 256, 34, 36, '#4a2010'); t('МУЗЕЙ СТАРОВЕРОВ', 256, 71, 28, '#4a2010');
      for (let i = 0; i < 4; i++) { const x = i * 128; F('#5a3216', x, 96, 128, 168); F('#c99a3c', x + 9, 105, 110, 150); g.strokeStyle = '#8a5a1c'; g.lineWidth = 2; g.strokeRect(x + 15, 111, 98, 138); o('#e9c466', x + 64, 148, 30, 30); g.strokeStyle = '#7a2a1a'; g.lineWidth = 2.5; g.beginPath(); g.arc(x + 64, 148, 30, 0, 7); g.stroke(); const r = ['#7a2430', '#24406a', '#2e5034', '#5a2a4a'][i]; g.fillStyle = r; g.beginPath(); g.moveTo(x + 28, 249); g.quadraticCurveTo(x + 32, 170, x + 64, 162); g.quadraticCurveTo(x + 96, 170, x + 100, 249); g.fill(); o('#a86a40', x + 64, 148, 13, 17); o(r, x + 64, 138, 16, 9); F('#e9c466', x + 61, 180, 6, 62); F('#e9c466', x + 46, 196, 36, 5); }
      F('#f6f2e8', 0, 264, 256, 96); for (let i = 0; i < 20; i++) { const x = 6 + i * 13; for (const [y, h] of [[318, 8], [332, 14]]) { F('#b0302a', x, y, 8, h); F('#f6f2e8', x + 3, y + 3, 2, h - 6); } F('#b0302a', x + 2, 350, 3, 10); }
      F('#6e3f22', 256, 264, 96, 128); for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) { F('#3a4a58', 264 + i * 42, 272 + j * 38, 38, 34); F('#8aa2b4', 264 + i * 42, 272 + j * 38, 38, 9); }
      for (let j = 0; j < 14; j++) F(['#8a2a30', '#d8b050', '#2e4a6a', '#e8e0c8', '#3a6a44', '#c05a30', '#2a1a20'][j % 7], 0, 392 + j * 8, 256, 8);
      F('#f4ecd4', 352, 264, 160, 128); t('VANAUSULISED', 432, 284, 19, '#3a1a0a', 150); [['kaks sõrme ristis', 312], ['Peipsi ääres sajandeid', 334], ['oma ikoonid, oma tee', 356], ['vaikselt, palun', 378]].forEach(([q, y]) => t(q, 432, y, 13, '#3a1a0a', 150));
    });
    MA.emissive = new T.Color(0xffffff); MA.emissiveMap = MA.map; MA.emissiveIntensity = .12;
  };
  const rist8 = (P, x, y, z, h, m = KULD) => { const w = h * .07; P.kast(m, x - w / 2, y, z - .02, x + w / 2, y + h, z + .02); P.kast(m, x - h * .28, y + h * .6, z - .02, x + h * .28, y + h * .6 + w, z + .02); P.kast(m, x - h * .13, y + h * .8, z - .02, x + h * .13, y + h * .8 + w, z + .02); P.nel(m, [x - h * .17, y + h * .3, z + .025], [x + h * .17, y + h * .18, z + .025], [x + h * .17, y + h * .18 + w, z + .025], [x - h * .17, y + h * .3 + w, z + .025]); };
  const samovar = (P, x, y, z, s = 1, m = 0xd0a030) => { P.toru(m, x, y, z, .12 * s, .07 * s, .07 * s); P.toru(m, x, y + .07 * s, z, .07 * s, .17 * s, .09 * s); P.toru(m, x, y + .16 * s, z, .17 * s, .17 * s, .16 * s); P.toru(m, x, y + .32 * s, z, .17 * s, .08 * s, .07 * s); P.toru(m, x, y + .39 * s, z, .08 * s, .05 * s, .09 * s); P.toru(0xf4eede, x, y + .48 * s, z, .07 * s, .04 * s, .05 * s); P.toru(m, x, y + .53 * s, z, .06 * s, 0, .09 * s); P.kast(m, x - .015 * s, y + .14 * s, z + .16 * s, x + .015 * s, y + .18 * s, z + .24 * s); for (const k of [-1, 1]) P.kast(0x3a2418, x + k * .17 * s - .025 * s, y + .24 * s, z - .025, x + k * .17 * s + .025 * s, y + .3 * s, z + .025); };
  const PIIR = [[10.7, -1.5], [10.6, 12.5], [-3.2, 12.4], [-3.3, -.2], [-11.2, 0], [-11.2, -11.3], [6, -11.2], [5.9, -1.5]];
  const kere = (K, P) => {
    PIIR.forEach((q, i) => {
      const p = PIIR[(i + 1) % PIIR.length], a = Math.atan2(-(q[1] - p[1]), q[0] - p[0]), l = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.round(l / 2.7), nx = Math.sin(a), nz = Math.cos(a);
      P.nel(SEIN, [p[0], .5, p[1]], [q[0], .5, q[1]], [q[0], 5.6, q[1]], [p[0], 5.6, p[1]]); P.nel(KIVI, [p[0], -1, p[1]], [q[0], -1, q[1]], [q[0], .5, q[1]], [p[0], .5, p[1]]);
      P.lauk(VALGE, (p[0] + q[0]) / 2, 2.9, (p[1] + q[1]) / 2, a, l, .12, .1); P.lauk(VALGE, (p[0] + q[0]) / 2, 5.45, (p[1] + q[1]) / 2, a, l + .1, .2, .24);
      for (const [X, Z] of [p, q]) P.lauk(VALGE, X, .5, Z, a, .22, 5.1, .22);
      for (let k = 0; k < n; k++) { const f = (k + .5) / n, x = p[0] + (q[0] - p[0]) * f, z = p[1] + (q[1] - p[1]) * f, uks = Math.abs(z - 12.45) < .2 && Math.abs(x - 3.7) < 1.8; for (const y of uks ? [] : [1, 3.6]) { P.lauk(VALGE, x + nx * .03, y - .12, z + nz * .03, a, 1.22, 1.64, .06); P.seinal(MA, x, y, z, a, 1, 1.4, C.aken, .08); P.lauk(VALGE, x + nx * .08, y + 1.52, z + nz * .08, a, 1.34, .14, .14); } }
    });
    const katus = (x0, z0, x1, z1) => { const e = .5, w = x1 - x0, d = z1 - z0, piki = w > d, r = Math.min(w, d) / 2, a = piki ? [x0 + r, 8.2, (z0 + z1) / 2] : [(x0 + x1) / 2, 8.2, z0 + r], b = piki ? [x1 - r, 8.2, (z0 + z1) / 2] : [(x0 + x1) / 2, 8.2, z1 - r], A = [x0 - e, 5.6, z1 + e], B = [x1 + e, 5.6, z1 + e], D = [x1 + e, 5.6, z0 - e], E = [x0 - e, 5.6, z0 - e];
      if (piki) { P.nel(KATUS, A, B, b, a); P.nel(KATUS, D, E, a, b); P.kolm(KATUS, E, A, a); P.kolm(KATUS, B, D, b); } else { P.nel(KATUS, B, D, a, b); P.nel(KATUS, E, A, b, a); P.kolm(KATUS, A, B, b); P.kolm(KATUS, D, E, a); } };
    katus(-3.3, -1.5, 10.7, 12.45); katus(-11.2, -11.3, 6, -.1);
    for (const [x, z] of [[3.7, 4], [-6, -5.7]]) { P.kast(0x9a5a44, x - .35, 7, z - .35, x + .35, 9, z + .35); P.kast(KIVI, x - .42, 9, z - .42, x + .42, 9.15, z + .42); }
  };
  Koht({
    id: 'kolkja_muuseum', nimi: 'Kolkja vanausuliste muuseum', x: 145478, z: 93653.5, a: 1.7802, r: 17, kaugus: 450, etak: [345911], takso: [145500, 93648.9, .21],
    valis(K) {
      pildid(K); const P = Pliiats(K); kere(K, P);
      ukseleht(P, 3.7, 12.45, 0); P.kast(KIVI, 2.6, -.3, 12.45, 4.8, .06, 13.6); P.nel(KATUS, [2.5, 2.7, 13.5], [4.9, 2.7, 13.5], [4.9, 3.05, 12.45], [2.5, 3.05, 12.45]); P.nel(KATUS, [4.9, 2.7, 13.5], [2.5, 2.7, 13.5], [2.5, 3.05, 12.45], [4.9, 3.05, 12.45]); for (const x of [2.6, 4.8]) P.kast(PUU, x - .06, 0, 13.3, x + .06, 2.75, 13.42);
      P.seinal(MA, 3.7, 3.5, 12.45, 0, 5.2, .98, C.silt, .14);
      const bx = 8, bz = 13.4; P.kast(PUU, bx - 1, .42, bz - .25, bx + 1, .5, bz + .25); for (const k of [-.85, .85]) P.kast(PUU, bx + k - .06, -.3, bz - .2, bx + k + .06, .42, bz + .2);
      P.lopp();
      const tk = (x0, z0, x1, z1) => K.takista(x0, -2, z0, x1, 6, z1); tk(-3.25, -.2, 10.65, 12.42); tk(-11.2, -11.3, 5.95, -.1);
      K.iste(8, 13.4, 0, { h: .5 });
      K.uks(3.7, 12.45, 0, { to: 'saal', label: 'Astu muuseumi', w: 1.6 });
    },
    sees: {
      saal: { h: 3.4, valgus: { taevas: 0xfff0d8, maa: 0x7a6248 }, tee(K) {
        pildid(K); const P = Pliiats(K), o = K.o, G = () => K.G;
        tuba(K, P, -3, 2, 10.4, 12.4, 3.4, 0xe9e1cc, [0x9a7248, 0x8c6640], 0xf2ecdc);
        ukseleht(P, 3.7, 12.4, PI); K.uks(3.7, 12.4, PI, { to: null, label: 'Mine välja', w: 1.6 });
        ukseleht(P, 7.6, 2, 0); K.uks(7.6, 2, 0, { to: 'kodu', label: 'Mine elutuppa', w: 1.6 });
        const ix = -.2;
        P.kast(PUU, ix - 1.9, 1.35, 2.03, ix + 1.9, 1.43, 2.5); [[-1.35, 1.55, .62, .82], [-.55, 1.6, .7, .92], [.45, 1.6, .7, .92], [1.3, 1.55, .62, .82]].forEach(([d, y, w, h], i) => P.seinal(MA, ix + d, y, 2, 0, w, h, C.ikoon[i], .08));
        rist8(P, ix, 2.45, 2.1, .85); P.seinal(MA, ix, .55, 2, 0, 3.2, .8, C.lina, .07);
        for (const d of [-1, -.05, .9]) { P.toru(0x8a2a2a, ix + d, 1.43, 2.35, .05, .07, .09); P.toru(0xffd060, ix + d, 1.54, 2.35, .025, 0, .08, 5); }
        K.takista(ix - 1.9, 0, 2, ix + 1.9, 1.5, 2.55);
        P.seinal(MA, 10.4, 1.2, 4.6, -H2, 1.8, 1.45, C.tahvel, .06);
        const kuju = (x, z, seelik, sark, ratt, mees) => { P.toru(PUU, x, 0, z, .3, .3, .06, 9); P.toru(PUU, x, .06, z, .04, .04, .5, 5); if (mees) { P.toru(0x2a2a30, x - .1, .1, z, .08, .1, .75); P.toru(0x2a2a30, x + .1, .1, z, .08, .1, .75); P.toru(sark, x, .8, z, .27, .2, .75, 9); P.toru(seelik, x, 1.05, z, .258, .25, .07, 9); } else { P.toru(seelik, x, .2, z, .5, .17, 1, 11); P.toru(KULD, x, .36, z, .455, .44, .05, 11); P.toru(sark, x, 1.2, z, .17, .24, .3, 9); P.toru(sark, x, 1.5, z, .24, .07, .1, 9); } for (const k of [-1, 1]) P.toru(sark, x + k * .27, .95, z, .05, .08, .55, 6); P.toru(0xd8c4a0, x, 1.55, z, .07, .07, .1, 7); P.toru(0xd8c4a0, x, 1.62, z, .1, .12, .12, 8); P.toru(ratt, x, 1.74, z, .14, .07, .1, 8); P.toru(ratt, x, 1.84, z, .07, 0, .05, 8); K.ring(x, z, .4, 0, 2); };
        kuju(9.6, 7.4, 0x8a2430, 0xf4f0e6, 0x2e5a7a); kuju(9.6, 8.8, 0x24406a, 0xf0e8d8, 0xb0302a); kuju(9.6, 10.2, 0x1c1c20, 0xa83a30, 0x1c1c20, 1);
        for (let i = 0; i < 3; i++) P.seinal(MA, -3, 1.1, 4.2 + i * 2.6, H2, 1.7, .75, C.vaip, .05);
        const lx = 1.2, lz = 7.6; P.kast(PUU, lx - 1.1, .82, lz - .45, lx + 1.1, .9, lz + .45); for (const [i, k] of [[-1, -.35], [1, -.35], [-1, .35], [1, .35]]) P.kast(PUU, lx + i - .05, 0, lz + k - .05, lx + i + .05, .82, lz + k + .05);
        P.nel(0xbfd4dc, [lx - 1.05, 1.02, lz + .42], [lx + 1.05, 1.02, lz + .42], [lx + 1.05, 1.02, lz - .42], [lx - 1.05, 1.02, lz - .42], [[0, 0], [0, 0], [0, 0], [0, 0]]);
        K.takista(lx - 1.1, 0, lz - .45, lx + 1.1, 1.05, lz + .45);
        P.kast(0x5a2a1a, lx - .7, .9, lz - .25, lx - .2, .99, lz + .1); P.kast(0xf0e6cc, lx - .68, .99, lz - .23, lx - .22, 1.0, lz + .08); for (let i = 0; i < 22; i++) { const a = i / 22 * PI * 2; P.toru(i % 6 ? 0x3a2418 : KULD, lx + .45 + Math.cos(a) * .3, .9, lz + Math.sin(a) * .18, .03, .02, .05, 5); }
        const tabz = 9.4; for (const x of [-.6, 1.8]) { P.kast(PUU, x - .9, .4, tabz - .2, x + .9, .47, tabz + .2); for (const k of [-.75, .75]) P.kast(PUU, x + k - .05, 0, tabz - .16, x + k + .05, .4, tabz + .16); K.iste(x, tabz, PI, { h: .47 }); }
        P.lopp(); K.valgus(.2, 2.6, 4, 0xffdc9c, 7, 8); K.valgus(5, 3, 8, 0xfff0d4, 9, 12);
        const giid = K.inimene({ x: 4.6, z: 4, a: -.3, nimi: 'giid Anfissa', pose: 'seisab', jutt: ['ikoonid on peredest, vaata silmadega', 'need riided õmmeldi kodus, pidupäevaks', 'lestovka on palvehelmed, nahast', 'meil loetakse ridade, mitte sõprade järgi', 'elutuba on tagapool, samovar ootab', 'su sõbrad võtsid ise mütsi maha, tubli'], look: { top: 0x3a5a7a, hair: 0x8a6a48, age: 54, female: 1 } });
        K.tegu({ id: 'ikoon', x: ix, z: 3.3, r: 1.5, label: 'Vaata ikoone', fn: () => { const g = G(); g.say(g.P, K.pick(['poisid, müts maha', 'nii vana ja nii särav', 'siin ma ei ropenda']), 2.6); if (!o.ikoon) { o.ikoon = 1; g.add(50, 'vaatasid ikoone vaikselt'); } } });
        K.tegu({ id: 'riided', x: 8.6, z: 8.8, r: 1.7, label: 'Vaata rahvariideid', fn: () => { const g = G(), n = o.riided = (o.riided || 0) + 1; g.say(g.P, ['Kerb küsib kas seelik on tema suurus', 'mina kannan ainult dressi', 'see särk on ilusam kui mu pulmaülikond'][(n - 1) % 3], 2.8); if (n == 1) g.add(30, 'uurisid rahvariideid'); } });
        K.tegu({ id: 'lestovka', x: lx, z: 8.5, r: 1.3, label: 'Loe palvehelmeid', fn: () => { const g = G(); g.say(giid, 'vaata, aga ära näpi', 2.4); if (!o.helmed) { o.helmed = 1; g.say(g.P, 'sorry, käed tahtsid ise', 2.4); } } });
      } },
      kodu: { h: 3, valgus: { taevas: 0xffe8c8, maa: 0x6a5038 }, tee(K) {
        pildid(K); const P = Pliiats(K), o = K.o, G = () => K.G;
        tuba(K, P, -3, -8, 10.4, 2, 3, 0xc9a878, [0x8a6438, 0x7c5a32], 0xe8dcc0);
        ukseleht(P, 7.6, 2, PI); K.uks(7.6, 2, PI, { to: 'saal', label: 'Mine saali', w: 1.6 });
        P.kast(0xf4f2ea, -3, 0, -8, -.6, 1.5, -5.6); P.kast(0xf4f2ea, -3, 1.5, -8, -1.6, 3, -6.8); P.kast(0x2a1a14, -.62, .5, -7.3, -.57, 1.15, -6.4); P.kast(0xff8a30, -.6, .55, -7.15, -.56, .75, -6.55); P.kast(VALGE, -3, 1.5, -5.7, -.55, 1.58, -5.55); K.takista(-3, 0, -8, -.55, 2.5, -5.55);
        const lx = 3.6, lz = -4; P.kast(VALGE, lx - 1.2, .76, lz - .7, lx + 1.2, .82, lz + .7); P.seinal(MA, lx, .46, lz + .7, 0, 2.4, .36, C.lina, .015); P.seinal(MA, lx, .46, lz - .7, PI, 2.4, .36, C.lina, .015); for (const [i, k] of [[-1, -.55], [1, -.55], [-1, .55], [1, .55]]) P.kast(PUU, lx + i - .06, 0, lz + k - .06, lx + i + .06, .76, lz + k + .06);
        samovar(P, lx - .5, .82, lz, 1.25); for (const [i, k] of [[.2, .35], [.7, -.25], [.3, -.4], [.95, .3]]) { P.toru(VALGE, lx + i, .82, lz + k, .09, .09, .01, 9); P.toru(0xb0302a, lx + i, .83, lz + k, .04, .055, .09, 8); } P.toru(0xc8923a, lx + .65, .82, lz + .15, .16, .1, .09, 9); K.takista(lx - 1.2, 0, lz - .7, lx + 1.2, .9, lz + .7);
        for (const k of [-1.05, 1.05]) { P.kast(PUU, lx - 1.1, .4, lz + k - .18, lx + 1.1, .46, lz + k + .18); for (const i of [-.9, .9]) P.kast(PUU, lx + i - .05, 0, lz + k - .14, lx + i + .05, .4, lz + k + .14); }
        K.iste(lx - .3, lz + 1.05, PI, { h: .46 }); K.iste(lx + .4, lz - 1.05, 0, { h: .46 });
        const kx = 9, kz = -5.8; for (const x of [kx - 1, kx + 1]) for (const z of [kz - .8, kz + .8]) P.kast(PUU, x - .07, 0, z - .07, x + .07, 1.7, z + .07); for (const y of [.8, 1.65]) { P.kast(PUU, kx - 1.07, y, kz - .87, kx + 1.07, y + .1, kz - .73); P.kast(PUU, kx - 1.07, y, kz + .73, kx + 1.07, y + .1, kz + .87); } P.seinal(MA, kx, .6, kz, 0, 1.9, .85, C.vaip, 0); P.seinal(MA, kx, .6, kz, PI, 1.9, .85, C.vaip, 0); K.takista(kx - 1.1, 0, kz - .9, kx + 1.1, 1.8, kz + .9);
        for (let i = 0; i < 14; i++) { const x = 1 + i * .28; P.nel(0x6a6a58, [x, .9, -7.96], [x + .03, .9, -7.96], [x + .53, 2.5, -7.96], [x + .5, 2.5, -7.96]); P.nel(0x6a6a58, [x + .5, .9, -7.95], [x + .53, .9, -7.95], [x + .03, 2.5, -7.95], [x, 2.5, -7.95]); } P.kast(PUU, .8, 2.5, -8, 5.6, 2.58, -7.9); for (let i = 0; i < 6; i++) P.toru(0xb8702e, 1.2 + i * .75, .95, -7.85, .09, .05, .12, 7);
        const nz = -.9; P.kast(PUU, -3, .15, nz - 1, -1.9, .55, nz + 1); P.kast(VALGE, -2.95, .55, nz - .95, -1.95, .68, nz + .95); P.kast(0xb0302a, -2.95, .68, nz - .35, -1.95, .74, nz + .95); P.kast(VALGE, -2.85, .68, nz - .9, -2.05, .86, nz - .45); K.takista(-3, 0, nz - 1, -1.9, .8, nz + 1);
        P.seinal(MA, 10.4, 1.55, -1.6, -H2, .6, .8, C.ikoon[1], .07); rist8(P, 4, 2.2, -7.9, .6);
        P.lopp(); K.valgus(3, 2.4, -3.6, 0xffd89c, 9, 10); K.valgus(-.2, 1, -6.6, 0xff9040, 4, 4);
        const memm = K.inimene({ x: .6, z: -5.6, a: .6, nimi: 'memm Agafja', pose: 'seisab', jutt: ['ahi köeb, istu lauda', 'tee on kange, nagu peab', 'sibul kuivab, ära puutu', 'võrgud paikas kevadeks', 'poisid, jalad puhtaks'], look: { top: 0x6a2a3a, hair: 0xd8d8d8, age: 77, female: 1 } });
        K.tegu({ id: 'tee', x: lx - .5, z: lz + 1.4, r: 1.5, label: 'Joo samovariteed', fn: () => { const g = G(); g.fx?.('gulp'); g.say(g.P, K.pick(['kuum! keel läks', 'see on parem kui õlu. peaaegu', 'kolmas tass juba']), 2.4); if (!o.tee) { o.tee = 1; g.add(60, 'jõid samovariteed'); g.say(memm, 'suhkrutükk hamba vahele', 2.6); } } });
        K.tegu({ id: 'ahi', x: .2, z: -6.4, r: 1.3, label: 'Soojenda käsi', fn: () => { const g = G(); g.say(g.P, K.pick(['nüüd tunnen sõrmi', 'ahi on parem kui opeli soojendus']), 2.4); } });
      } }
    }, tapp: []
  });
}
