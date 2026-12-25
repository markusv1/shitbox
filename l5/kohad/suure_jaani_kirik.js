// Suure-Jaani Johannese kirik: rough whitewashed stone, a massive west tower with a red spire, round rose window and pointed portal, brick gate posts; inside three aisles under a wooden ceiling, organ loft, bell rope, altar. Frame: the west front of the tower, +z out to the path.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const VA = 0xf1ece0, PU = 0xa5402f, KT = 0x6e3428, TE = 0x9c4a34, KU = 0xc9a03a, TU = 0x4a2f1c, KOL = 0xc9a640;
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    const sein = (m, x0, z0, x1, z1, y0, y1) => { const w = Math.hypot(x1 - x0, z1 - z0) / 4; nel(m, [x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0], [[0, y0 / 4], [w, y0 / 4], [w, y1 / 4], [0, y1 / 4]]); };
    return {
      kolm, nel, sein,
      kast(m, x0, y0, z0, x1, y1, z1) { sein(m, x0, z1, x1, z1, y0, y1); sein(m, x1, z0, x0, z0, y0, y1); sein(m, x1, z1, x1, z0, y0, y1); sein(m, x0, z0, x0, z1, y0, y1); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      toru(m, x, y, z, r0, r1, h, n = 8, a0 = 0) { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } },
      kaar(m, x, y, z, a, w, h, d = .05) { const c = Math.cos(a), s = Math.sin(a), l = [[-w / 2, 0], [w / 2, 0]], k = h - w * .8; for (let i = 0; i <= 4; i++) { const q = i / 4; l.push([w / 2 * (1 - q * q), k + w * .8 * Math.sin(q * H2)]); } for (let i = 3; i >= 0; i--) { const q = i / 4; l.push([-w / 2 * (1 - q * q), k + w * .8 * Math.sin(q * H2)]); } const p = ([i, j]) => [x + i * c + d * s, y + j, z - i * s + d * c]; for (let i = 0; i < l.length; i++) kolm(m, p([0, h * .45]), p(l[i]), p(l[(i + 1) % l.length])); },
      ketas(m, x, y, z, a, r, d = .05, n = 14) { const c = Math.cos(a), s = Math.sin(a), p = (i, j) => [x + i * c + d * s, y + j, z - i * s + d * c]; for (let i = 0; i < n; i++) { const u = i / n * PI * 2, v = (i + 1) / n * PI * 2; kolm(m, p(0, 0), p(Math.cos(u) * r, Math.sin(u) * r), p(Math.cos(v) * r, Math.sin(v) * r)); } },
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } }
    };
  };
  let MK, MA;
  const pildid = K => {
    if (MK) return; let s = 11; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    MK = K.tex(256, 256, g => { g.fillStyle = '#ece6d8'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 240; i++) { const x = r() * 256, y = r() * 256, v = r(); g.fillStyle = v < .12 ? 'rgba(130,112,90,.35)' : v < .55 ? 'rgba(170,160,140,.18)' : 'rgba(255,255,250,.4)'; for (const X of [x, x - 256]) for (const Y of [y, y - 256]) { g.beginPath(); g.ellipse(X, Y, 3 + v * 9, 2 + v * 5, r() * 3, 0, 7); g.fill(); } } });
    MK.map.wrapS = MK.map.wrapT = T.RepeatWrapping;
    MA = K.tex(256, 256, g => { const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
      const q = g.createLinearGradient(0, 0, 0, 200); q.addColorStop(0, '#1c2038'); q.addColorStop(.7, '#8a5a40'); q.addColorStop(1, '#2a1c14'); F(q, 0, 0, 128, 200); F('#4a2c18', 60, 30, 8, 160); F('#4a2c18', 30, 62, 68, 8); F('#e8c8a4', 59, 72, 10, 56); F('#e8c8a4', 36, 67, 56, 5); g.fillStyle = '#e8c8a4'; g.beginPath(); g.arc(66, 58, 7, 0, 7); g.fill(); F('#f4eee0', 55, 108, 18, 16); F('#4a2c18', 56, 128, 16, 40);
      F('#f2ecdc', 128, 0, 128, 60); g.fillStyle = '#3a2412'; g.font = 'bold 17px Georgia,serif'; g.textAlign = 'center'; g.fillText('LAULUD', 192, 20); g.fillText('212   64   8', 192, 46);
      F('#2a2a30', 128, 64, 128, 40); g.fillStyle = '#e8dcb4'; g.font = '14px Georgia,serif'; g.fillText('HELILOOJATE LINN', 192, 89, 118);
    });
    MA.emissive = new T.Color(0xffffff); MA.emissiveMap = MA.map; MA.emissiveIntensity = .22;
  };
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8);

  Koht({
    id: 'suure_jaani_kirik', nimi: 'Suure-Jaani kirik', x: 43492.3, z: 98882.2, a: -1.438, r: 48, kaugus: 600, etak: [228548], takso: [43457.8, 98881.3, 0.13],
    valis(K) {
      pildid(K); const P = Pliiats(K), G = () => K.G, o = K.o, maa = (x, z) => G()?.W?.ground ? G().W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      P.kast(MK, -3.75, -1.5, -6.8, 3.75, 23.6, 0); P.kast(TU, -4.05, 23.6, -7.1, 4.05, 24, .3);
      P.toru(PU, 0, 24, -3.4, 5.9, 3.5, 2.2, 4, PI / 4); P.toru(PU, 0, 26.2, -3.4, 3.1, .14, 10.2, 8, PI / 8); P.toru(KU, 0, 36.3, -3.4, .08, .08, 1.3, 5); P.toru(KU, 0, 37.2, -3.4, .12, .4, .3, 7); P.toru(KU, 0, 37.5, -3.4, .4, .05, .3, 7); P.kast(KU, -.6, 38.1, -3.45, .5, 38.45, -3.35);
      for (const [x, y, z, a] of [[0, 21, 0, 0], [3.75, 21, -3.4, H2], [-3.75, 21, -3.4, -H2]]) { P.kaar(0x8a4a30, x, y, z, a, .9, 1.3, .03); P.kaar(TE, x, y + .08, z, a, .65, 1.05, .06); }
      for (const y of [12, 16.3]) { P.kaar(0xc4bcae, 0, y - .1, 0, 0, .55, 1.2, .03); P.kaar(0x1c1c22, 0, y, 0, 0, .3, .9, .06); }
      P.ketas(0xb08a48, 0, 7.8, 0, 0, 1.55, .04, 18); P.ketas(0xd0a45a, 0, 7.8, 0, 0, 1.35, .07, 18); P.ketas(0x8a6230, 0, 7.8, 0, 0, 1.1, .1); P.ketas(0x30425a, 0, 7.8, 0, 0, .2, .13, 8); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; P.ketas(i % 2 ? 0x30425a : 0x3c5670, Math.cos(a) * .66, 7.8 + Math.sin(a) * .66, 0, 0, .27, .13, 8); }
      for (const [w, h, c, d] of [[3.4, 4.5, 0x8d8176, .05], [2.95, 4.25, 0xa39585, .08], [2.5, 4, 0x6c6058, .11]]) P.kaar(c, 0, 0, 0, 0, w, h, d);
      P.kast(KOL, -1.05, 0, 0, 1.05, 2.55, .16); P.kaar(0x2a2620, 0, 2.55, 0, 0, 2.05, 1.3, .14); for (const x of [-.5, 0, .5]) P.kast(KOL, x - .03, 2.55, .12, x + .03, 3.55, .17); P.kast(TU, -.03, 0, .16, .03, 2.55, .19);
      for (const x of [-.55, .55]) for (const y of [.65, 1.85]) { P.ketas(0xf0e4b4, x, y, .16, 0, .34, .02, 4); }
      P.sein(MK, -9.2, -6.8, -3.75, -6.8, -1.5, 10); P.sein(MK, 3.75, -6.8, 9.3, -6.8, -1.5, 10);
      P.sein(MK, 9.3, -6.8, 9.3, -30.3, -1.5, 10); P.sein(MK, -9.2, -30.3, -9.2, -6.8, -1.5, 10); P.sein(MK, 9.3, -30.3, -9.2, -30.3, -1.5, 10);
      P.kolm(MK, [-9.2, 10, -6.82], [9.3, 10, -6.82], [0, 17.2, -6.82], [[0, 2.5], [4.6, 2.5], [2.3, 4.3]]); P.kolm(MK, [9.3, 10, -30.28], [-9.2, 10, -30.28], [0, 17.2, -30.28], [[0, 2.5], [4.6, 2.5], [2.3, 4.3]]);
      P.nel(KT, [9.9, 9.7, -6.5], [9.9, 9.7, -30.6], [0, 17.5, -30.6], [0, 17.5, -6.5]); P.nel(KT, [-9.8, 9.7, -30.6], [-9.8, 9.7, -6.5], [0, 17.5, -6.5], [0, 17.5, -30.6]);
      for (const x of [9.3, -9.2]) P.kast(VA, x - .35, 9.6, -30.3, x + .35, 10, -6.8);
      P.sein(MK, 5.3, -30.3, 5.3, -41.2, -1.5, 8); P.sein(MK, 5.3, -41.2, -5.3, -41.2, -1.5, 8); P.sein(MK, -5.3, -41.2, -5.3, -30.3, -1.5, 8);
      P.kolm(MK, [5.3, 8, -41.18], [-5.3, 8, -41.18], [0, 13.4, -41.18]); P.nel(KT, [5.8, 7.8, -30.3], [5.8, 7.8, -41.5], [0, 13.7, -41.5], [0, 13.7, -30.3]); P.nel(KT, [-5.8, 7.8, -41.5], [-5.8, 7.8, -30.3], [0, 13.7, -30.3], [0, 13.7, -41.5]);
      P.sein(MK, -5.3, -41, -10.9, -41, -1.5, 4); P.sein(MK, -10.9, -41, -10.9, -30.2, -1.5, 4); P.sein(MK, -10.9, -30.2, -9.2, -30.2, -1.5, 4);
      P.nel(KT, [-11.3, 3.9, -41.3], [-11.3, 3.9, -30], [-5.3, 6.2, -30], [-5.3, 6.2, -41.3]); P.kolm(MK, [-10.9, 4, -41], [-5.3, 6.2, -41], [-5.3, 4, -41]); P.kolm(MK, [-10.9, 4, -30.2], [-5.3, 4, -30.2], [-5.3, 6.2, -30.2]);
      const aken = (x, y, z, a, w, h) => { P.kaar(0x9a5238, x, y - .15, z, a, w + .35, h + .4, .03); P.kaar(0x3d4a58, x, y, z, a, w, h, .07); const c = Math.cos(a), s = Math.sin(a); for (let j = 1; j < h - 1; j += .8) P.nel(VA, ...[[-w / 2, j], [w / 2, j], [w / 2, j + .05], [-w / 2, j + .05]].map(([i, k]) => [x + i * c + .09 * s, y + k, z - i * s + .09 * c])); };
      for (const z of [-10.5, -15.8, -21.1, -26.4]) { aken(9.3, 3, z, H2, 1.15, 5.4); aken(-9.2, 3, z, -H2, 1.15, 5.4); }
      aken(5.3, 2.8, -35.5, H2, 1.1, 4); aken(0, 3, -41.2, PI, 1.6, 5); aken(-10.9, 1.2, -35.5, -H2, .9, 1.8);
      P.kaar(0x9a5238, 9.3, 0, -18.4, H2, 1.9, 3.3, .06); P.kaar(TE, 9.3, 0, -18.4, H2, 1.4, 2.95, .1);
      for (const x of [-4.2, 4.2]) { const h = maa(x, 14); P.kast(0xa04a34, x - .55, h - .4, 13.45, x + .55, h + 2.1, 14.55); for (let y = .3; y < 2; y += .3) P.kast(0xc8a890, x - .56, h + y, 13.44, x + .56, h + y + .03, 14.56); P.toru(0x8a9094, x, h + 2.1, 14, .9, 0, .55, 4, PI / 4); K.takista(x - .55, h - .5, 13.45, x + .55, h + 2.3, 14.55); }
      let n = 0; for (const s of [-1, 1]) for (let x = 5.4; x < 16; x += .95, n++) { const X = s * x, h = maa(X, 14), v = (n * 37 % 11) / 11; P.toru([0x8c857a, 0xa29a8c, 0x7c766e, 0x9a8676][n % 4], X, h - .2, 14 + v * .2 - .1, .55 + v * .12, .34, .7 + v * .3, 6, n); K.ring(X, 14, .52, h - .5, h + 1); }
      for (let z = .3; z < 16; z += 2) P.nel(0xb0a89a, [-1.2, maa(-1.2, z + 2) + .05, z + 2], [1.2, maa(1.2, z + 2) + .05, z + 2], [1.2, maa(1.2, z) + .05, z], [-1.2, maa(-1.2, z) + .05, z]);
      { const h = maa(-7.5, 6); P.kast(TU, -8.7, h + .42, 5.7, -6.3, h + .5, 6.2); P.kast(TU, -8.7, h + .6, 5.62, -6.3, h + .95, 5.7); for (const x of [-8.5, -6.6]) P.kast(0x2c2c30, x, h, 5.75, x + .1, h + .42, 6.15); K.takista(-8.7, h, 5.6, -6.3, h + .45, 6.2); K.iste(-7.5, 6, 0, { h: .5, y: h }); }
      P.lopp();
      K.takista(-3.75, -2, -6.8, 3.75, 20, 0); K.takista(-9.2, -2, -30.3, 9.3, 10, -6.8); K.takista(-5.3, -2, -41.2, 5.3, 8, -30.3); K.takista(-10.9, -2, -41, -5.3, 4, -30.2);
      K.pind(-2, -.1, 2, 1, .04);
      K.uks(0, .4, 0, { to: 'kirik', label: 'Astu kirikusse', w: 2.4 });
      K.uks(9.55, -18.4, H2, { to: 'kirik', label: 'Astu kõrvaluksest', w: 1.6, y: maa(9.8, -18.4) });
      const h = maa(3.6, 5), mees = K.inimene({ x: 3.6, z: 5, y: h, a: -.4, nimi: 'koorijuht Taavi', pose: 'seisab', jutt: ['siin linnas laulab isegi postkast', 'tornist näeb järve ja naabri sauna', 'roosaken on ümmargune, nagu minu kõht', 'kui sa viisi ei pea, hoia vähemalt rütmi', 'punane tipp. nii leiad kodutee'], look: { top: 0x2c3a52, hair: 0x8a7a6a, age: 57, glasses: 1 } });
      K.tegu({ id: 'torn', x: -2.6, z: 7, r: 1.8, label: 'Vaata tornitippu', fn: () => { const g = G(), k = o.torn = (o.torn || 0) + 1; g.say(g.P, ['kael jäi kangeks', 'kikas vaatab vastu', 'päris kõrge latv'][(k - 1) % 3], 2.2); if (k == 1) g.add(30, 'vaatasid kikkale silma'); } });
      K.tegu({ id: 'viis', x: 3, z: 8, r: 1.8, label: 'Ümise viisi', fn: () => { const g = G(); heli(K, 'orel'); g.say(g.P, K.pick(['mm-mm MMM', 'tii-ri-ri', 'see oli vist õllereklaam']), 2.2); g.hiljem?.(2.3, () => g.say(mees, K.pick(['pool tooni mööda', 'heliloojad nutavad mullas', 'bravo, ainult vaiksemalt']), 2.4)); if (!o.viis) { o.viis = 1; g.add(60, 'ümisesid heliloojate linnas'); } } });
    },
    kauge(K) { const P = Pliiats(K); P.kast(0xe4ded0, -3.75, 0, -6.8, 3.75, 24, 0); P.toru(PU, 0, 24, -3.4, 5.6, 3.3, 2.2, 4, PI / 4); P.toru(PU, 0, 26.2, -3.4, 3.1, .1, 10.5, 6); P.kast(0xe4ded0, -9.2, 0, -30.3, 9.3, 10, -6.8); P.nel(KT, [9.9, 9.7, -6.5], [9.9, 9.7, -30.6], [0, 17.5, -30.6], [0, 17.5, -6.5]); P.nel(KT, [-9.8, 9.7, -30.6], [-9.8, 9.7, -6.5], [0, 17.5, -6.5], [0, 17.5, -30.6]); P.lopp(); },
    sees: {
      kirik: { h: 11, valgus: { taevas: 0xfff6e4, maa: 0x8a7a66 }, tee(K) {
        pildid(K); const P = Pliiats(K), o = K.o, G = () => K.G, SE = K.mat(0xf2eee2, { emissive: 0x2a2822 }), LA = 0x9a7a54;
        const tk = (x0, z0, x1, z1, y0 = 0, y1 = 8) => K.takista(x0, y0, z0, x1, y1, z1), tegu = (id, x, z, label, fn, r = 1.5, y = 0) => K.tegu({ id, x, z, y, r, label, fn });
        const porand = (x0, z0, x1, z1, y, m) => P.nel(m, [x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0]), lagi = (x0, z0, x1, z1, y, m) => P.nel(m, [x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]);
        const sein = (x0, z0, x1, z1, y0 = 0, y1 = 7.6) => P.nel(SE, [x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0]);
        K.pind(-3.4, -7.4, 3.4, -.8, 0); porand(-3.4, -7.2, 3.4, -.8, 0, 0x8a8478); lagi(-3.4, -7.2, 3.4, -.8, 4, LA);
        sein(3.4, -.8, -3.4, -.8, 0, 4); sein(-3.4, -.8, -3.4, -7.2, 0, 4); sein(3.4, -7.2, 3.4, -.8, 0, 4);
        tk(-3.8, -7.2, -3.4, -.6); tk(3.4, -7.2, 3.8, -.6); tk(-3.4, -.7, 3.4, -.4);
        P.kaar(TU, 0, 0, -.8, PI, 2.2, 3.4, .03); P.kaar(KOL, 0, 0, -.8, PI, 1.9, 3.1, .06); K.uks(0, -1, PI, { to: null, label: 'Mine välja', w: 2.2 });
        K.pind(-8.4, -29.8, 8.4, -7, 0); for (let i = 0; i < 12; i++) porand(-8.4 + i * 1.4, -29.8, -7 + i * 1.4, -7.2, 0, i % 2 ? 0x8d6b48 : 0x846240); porand(-.8, -29.8, .8, -7.2, .01, 0x8f2e2c);
        sein(-3.4, -7.2, -8.4, -7.2); sein(8.4, -7.2, 3.4, -7.2); sein(3.4, -7.2, -3.4, -7.2, 4, 7.6); sein(-8.4, -7.2, -8.4, -29.8); sein(8.4, -29.8, 8.4, -7.2);
        tk(-8.8, -30, -8.4, -7); tk(8.4, -30, 8.8, -7); tk(-8.4, -7.3, -3.4, -6.9); tk(3.4, -7.3, 8.4, -6.9); tk(-8.4, -30, -4.4, -29.6); tk(4.4, -30, 8.4, -29.6);
        sein(-8.4, -29.8, -4.4, -29.8); sein(4.4, -29.8, 8.4, -29.8); sein(-4.4, -29.8, 4.4, -29.8, 6.4, 7.6);
        lagi(-8.4, -29.8, 8.4, -7.2, 7.6, LA); for (let z = -8; z > -29.5; z -= 1.8) P.kast(TU, -8.4, 7.35, z - .12, 8.4, 7.6, z + .12);
        for (const x of [-3.9, 3.9]) { P.kast(TU, x - .15, 7.05, -29.8, x + .15, 7.35, -7.2); for (const z of [-12.5, -18.5, -24.5]) { P.kast(SE, x - .45, 0, z - .45, x + .45, 7.1, z + .45); P.kast(0x9a5238, x - .52, 0, z - .52, x + .52, .5, z + .52); P.kast(0xb8ae9a, x - .55, 5.6, z - .55, x + .55, 5.9, z + .55); tk(x - .5, z - .5, x + .5, z + .5); } }
        for (const s of [-1, 1]) for (const z of [-10.5, -15.8, -21.1, -26.4]) { P.kaar(0x9a5238, s * 8.4, 2.4, z, -s * H2, 1.5, 4.6, .02); P.kaar(0x9ab4cc, s * 8.4, 2.55, z, -s * H2, 1.15, 4.2, .05); }
        const pk = []; for (let i = 0; i < 8; i++) for (const s of [-1, 1]) pk.push([s * 2.1, -12.5 - i * 1.9, PI]); K.kobar('kirikupink', pk, { w: 2.4, col: 0x8a6440 });
        const pk2 = []; for (let i = 0; i < 6; i++) pk2.push([-6.3, -14.8 - i * 2.2, PI], [6.3, -14.8 - i * 2.2, PI]); K.kobar('kirikupink', pk2, { w: 2.8, col: 0x8a6440 });
        K.pind(-4.4, -38.6, 4.4, -29.8, (x, z) => z < -31 ? .36 : .18); porand(-4.4, -31, 4.4, -29.8, .18, 0xb8b0a0); porand(-4.4, -38.6, 4.4, -31, .36, 0xc4bcac); P.sein(0x9a9488, -4.4, -29.8, 4.4, -29.8, 0, .18); P.sein(0x9a9488, -4.4, -31, 4.4, -31, .18, .36);
        sein(-4.4, -29.8, -4.4, -38.6); sein(4.4, -38.6, 4.4, -29.8); sein(-4.4, -38.6, 4.4, -38.6); lagi(-4.4, -38.6, 4.4, -29.8, 7.6, LA);
        tk(-4.8, -38.8, -4.4, -30); tk(4.4, -38.8, 4.8, -30); tk(-4.4, -39, 4.4, -38.5);
        P.kast(0xf4f1e8, -1.4, .36, -37.8, 1.4, 1.4, -36.9); P.kast(0x8a2430, -.5, .7, -36.9, .5, 1.42, -36.86); tk(-1.5, -37.9, 1.5, -36.8, 0, 2);
        P.kast(TU, -1.7, 1.5, -38.55, 1.7, 5.9, -38.4); P.kast(KU, -1.9, 5.9, -38.55, 1.9, 6.2, -38.3); P.kolm(KU, [-1.2, 6.2, -38.35], [1.2, 6.2, -38.35], [0, 7.1, -38.35]);
        for (const s of [-1, 1]) { P.toru(0xeae4d4, s * 1.55, 1.5, -38.3, .14, .12, 4.4, 8); P.toru(KU, s * .9, 1.4, -37.3, .08, .05, .4, 6); P.toru(0xffe9a0, s * .9, 1.8, -37.3, .05, 0, .16, 5); P.kaar(0x9ab4cc, s * 3, 2.2, -38.6, 0, 1, 3.8, .03); }
        P.nel(MA, [-1.15, 2, -38.38], [1.15, 2, -38.38], [1.15, 5.6, -38.38], [-1.15, 5.6, -38.38], [[0, .22], [.5, .22], [.5, 1], [0, 1]]);
        P.kast(0xb8b2a6, 3.5, .36, -34.4, 4.2, 1.5, -33.7); P.toru(0xe8e6e0, 3.85, 1.5, -34.05, .14, .34, .45, 10); P.toru(0xe8e6e0, 3.85, 1.95, -34.05, .34, .08, .35, 10); tk(3.45, -34.45, 4.25, -33.65, 0, 2.2);
        for (const s of [-1, 1]) P.nel(MA, [s * 3.9 - .42, 2.1, -12.04], [s * 3.9 + .42, 2.1, -12.04], [s * 3.9 + .42, 2.7, -12.04], [s * 3.9 - .42, 2.7, -12.04], [[.5, .77], [1, .77], [1, 1], [.5, 1]]);
        const Y = 4.2; K.pind(-8.4, -11, 8.4, -7.2, Y); K.pind(6.9, -18.2, 8.4, -11, (x, z) => Y * Math.min(1, (z + 18.2) / 7.2));
        P.kast(SE, -8.4, Y - .3, -11, 6.9, Y, -7.2); P.kast(SE, 6.9, Y - .3, -11, 8.4, Y - .25, -10.99);
        for (let i = 0; i < 18; i++) { const z = -18.2 + i * .4; P.kast(0x7a5c3c, 6.9, i * Y / 18, z, 8.4, (i + 1) * Y / 18, z + .4); }
        P.nel(0x8a6a48, [6.9, 0, -18.2], [6.9, 0, -11], [6.9, Y, -11], [6.9, 0, -18.2]); tk(6.75, -15.5, 6.9, -11, 0, 1.6); tk(6.75, -11, 6.9, -10.9, 0, 3.8);
        P.kast(0xb8a57c, -8.4, Y, -11.05, 6.9, Y + .95, -10.9); P.kast(TU, -8.4, Y + .95, -11.1, 6.9, Y + 1.05, -10.85); tk(-8.4, -11.1, 6.9, -10.85, Y - .2, Y + 1.6);
        for (const x of [-6, -2, 2, 6]) { P.toru(SE, x, 0, -10.9, .14, .14, Y - .3, 8); K.ring(x, -10.9, .18, 0, 3); }
        P.kast(0xeee8d8, -3, Y, -8.2, 3, Y + 1.2, -7.2); P.kast(KU, -3.1, Y + 1.2, -8.25, 3.1, Y + 1.32, -7.2); tk(-3, -8.3, 3, -7.2, Y, Y + 2.4);
        for (const [cx, w, h, n] of [[0, 1.9, 2, 7], [-2.1, 1.5, 1.6, 6], [2.1, 1.5, 1.6, 6]]) { for (let i = 0; i < n; i++) { const q = i / (n - 1) - .5; P.toru(0xc4ccd2, cx + q * (w - .2), Y + 1.32, -7.7, .09, .09, h * (1 - Math.abs(q) * .45), 6); } P.kast(KU, cx - w / 2 - .1, Y + h + 1.34, -7.95, cx + w / 2 + .1, Y + h + 1.55, -7.4); }
        P.kast(0x2c2c30, -5.6, 0, -9.1, -5.5, 1, -9); P.kast(0x2c2c30, -6.1, 1, -9.35, -5, 1.05, -8.75); tk(-6.15, -9.4, -4.95, -8.7, 0, 1.3); for (let i = 0; i < 8; i++) P.toru(0xf4eede, -5.95 + (i % 4) * .25, 1.05, -9.2 + (i >> 2) * .28, .03, .03, .13 + (i % 3) * .04, 5);
        P.toru(0x8a6a2a, 0, 5.8, -20, .03, .03, 1.8, 4); P.toru(KU, 0, 5.1, -20, .1, .35, .7, 8); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; P.toru(KU, Math.sin(a) * .9, 5.4, -20 + Math.cos(a) * .9, .05, .1, .1, 5); P.toru(0xfff2c8, Math.sin(a) * .9, 5.5, -20 + Math.cos(a) * .9, .04, .02, .3, 5); }
        P.lopp(); K.valgus(0, 6, -18, 0xfff0d4, 14, 26); K.valgus(0, 5.5, -34, 0xffe6bc, 9, 14); K.valgus(0, 3, -4, 0xffdca8, 5, 10);
        const koos = new T.Group(), osa = (geo, m, y) => { koos.add(K.mesh(geo, m, 0, y, 0)); }; osa(new T.CylinderGeometry(.035, .035, 2.8, 5), K.mat(0xc8b184), 2.6); osa(new T.CylinderGeometry(.09, .09, .5, 8), K.mat(PU), 1.3); koos.position.set(-1.9, 0, -5.6); K.g.add(koos); K.lahti(koos);
        const leek = new T.Mesh(new T.ConeGeometry(.04, .14, 5), new T.MeshBasicMaterial({ color: 0xffd060 })); leek.position.set(-5.2, 1.35, -9.2); leek.visible = !!o.kuunal; K.g.add(leek); K.lahti(leek);
        let kiigub = 0; K.tick((dt, t) => { kiigub = Math.max(0, kiigub - dt); koos.position.y = kiigub ? Math.abs(Math.sin(t * 3.4)) * -.4 : 0; if (leek.visible) leek.scale.y = 1 + Math.sin(t * 5) * .1; });
        const opet = K.inimene({ x: -2, z: -33, y: .36, a: .3, nimi: 'õpetaja Mart', pose: 'seisab', jutt: ['kolm löövi, igaühele oma nurk', 'lagi on puust, võlvid kadusid sõjas', 'altaripildi all on allkiri. keegi ei loe välja', 'tule rahus, mine rahus, ukse pane kinni', 'kirikus lauldakse, baaris ka. vahe on sõnades'], look: { top: 0x121214, hair: 0x5a4a3a, age: 46 } });
        K.inimene({ x: 2.2, z: -16.3, a: PI, nimi: 'memm Aino', pose: 'istub', jutt: ['ma tulin orelit kuulama', 'pink on kõva, aga hing pehme', 'nooremana laulsin ma kooris kõige valjemini'], look: { top: 0x6a3a4a, hair: 0xe4e4e4, glasses: 1, age: 79, female: 1 } });
        const org = K.inimene({ x: 2.4, z: -9.4, y: Y, a: -.9, nimi: 'organist Leelo', pose: 'seisab', jutt: ['orelil on vana nägu ja uuem süda', 'pill on siin vanem kui su vanavanaema', 'selle linna lapsed sünnivad noot suus'], look: { top: 0x2f4a3a, hair: 0x8a5a2a, female: 1, age: 39 } });
        tegu('kell', -1.3, -5.2, 'Tõmba kellaköit', () => { const g = G(), n = o.kell = (o.kell || 0) + 1; kiigub = 3.6; for (let i = 0; i < 3; i++) g.hiljem?.(i * 1.2, () => heli(K, 'kell')); g.toast(['BOMM... BOMM...', 'järv tegi lained', 'koer haugub vastu'][(n - 1) % 3], n == 1 ? 'huge' : ''); if (n == 1) g.add(120, 'lõid Suure-Jaani kella'); });
        tegu('kuunal', -5.5, -8.1, 'Süüta küünal', () => { const g = G(); leek.visible = true; o.kuunal = 1; heli(K, 'sammud'); g.say(g.P, K.pick(['sõprade eest', 'et homme oleks parem', 'et Boge ei laulaks']), 2.4); if (!o.kuunal2) { o.kuunal2 = 1; g.add(50, 'süütasid küünla'); } });
        tegu('orel', 0, -9.3, 'Mängi orelit', () => { const g = G(), n = o.orel = (o.orel || 0) + 1; for (const s of [0, 1.4, 2.8]) g.hiljem?.(s, () => heli(K, 'orel')); g.say(g.P, 'DUUUM', 1.6); g.hiljem?.(3.6, () => g.say(org, n > 1 ? 'nüüd juba kaks sõrme' : 'kirik jäi püsti, tubli', 2.4)); if (n == 1) g.add(120, 'mängisid heliloojate linnas orelit'); }, 1.6, Y);
        tegu('urn', 2.9, -33.2, 'Vaata urni', () => { const g = G(); g.say(g.P, 'kindrali süda. las puhkab', 2.6); }, 1.3, .36);
        tegu('onn', .6, -35.4, 'Küsi õnnistust', () => { const g = G(); g.say(opet, K.pick(['mine rahuga', 'sõida tasa, koju jõuad ikka', 'hoia sõpru ja hoia häält']), 2.8); if (!o.onn) { o.onn = 1; g.add(70, 'said õnnistuse'); } }, 1.6, .36);
        tegu('laul', 0, -22, 'Laula kaasa', () => { const g = G(); g.fx?.('choir'); g.say(g.P, 'LAA LAA LAAA', 2.2); g.hiljem?.(2.3, () => g.say(opet, K.pick(['südamega, aga mööda', 'jätka, lagi peab vastu', 'linn on seda kuulnud, andestab']), 2.4)); });
      } }
    }, tapp: []
  });
}
