// Illuka manor house (1888), today a school: white, two floors with arched windows, stepped gables, a risalit and a tower with a tall roof. Frame: the middle of the house, +z the yard side (north-north-east). Outside only.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, VA = 0xf4f1e8, VL = 0xd8d2c2, KA = 0x8a4a3c, KL = 0x34485a, KI = 0x9a958a, PU = 0x5a3a24, H = 8;
  const kuju = (K, lahe) => {
    const B = new Map(), kolm = (c, a, b, d) => { let p = B.get(c); if (!p) B.set(c, p = []); p.push(...a, ...b, ...d); }, nel = (c, a, b, d, e) => { kolm(c, a, b, d); kolm(c, a, d, e); };
    const kast = (c, x0, y0, z0, x1, y1, z1) => { nel(c, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(c, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(c, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(c, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(c, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); };
    const kaar = (c, x, y, z, a, w, h, d) => { const C = Math.cos(a), S = Math.sin(a), l = [[-w / 2, 0], [w / 2, 0]]; for (let i = 0; i <= 6; i++) { const q = i / 6 * PI; l.push([Math.cos(q) * w / 2, h - w / 2 + Math.sin(q) * w / 2]); } const p = ([i, j]) => [x + i * C + d * S, y + j, z - i * S + d * C]; for (let i = 0; i < l.length; i++) kolm(c, p([0, h * .45]), p(l[i]), p(l[(i + 1) % l.length])); };
    const aken = (x, y, z, a, w = 1.2, h = 2.4) => { kaar(VL, x, y - .15, z, a, w + .4, h + .35, .03); kaar(KL, x, y, z, a, w, h, .06); if (lahe) { kaar(VA, x, y, z, a, .08, h * .95, .08); const C = Math.cos(a), S = Math.sin(a); nel(VA, [x - w / 2 * C + .08 * S, y + h * .6, z + w / 2 * S + .08 * C], [x + w / 2 * C + .08 * S, y + h * .6, z - w / 2 * S + .08 * C], [x + w / 2 * C + .08 * S, y + h * .66, z - w / 2 * S + .08 * C], [x - w / 2 * C + .08 * S, y + h * .66, z + w / 2 * S + .08 * C]); } };
    const katus = (x0, x1, z0, z1, y, h) => { const m = (z0 + z1) / 2, i = (z1 - z0) / 2, a = [x0 + i, y + h, m], b = [x1 - i, y + h, m]; nel(KA, [x0, y, z1], [x1, y, z1], b, a); nel(KA, [x1, y, z0], [x0, y, z0], a, b); kolm(KA, [x1, y, z1], [x1, y, z0], b); kolm(KA, [x0, y, z0], [x0, y, z1], a); };
    const astmik = (x, z, s, w, y) => { for (let i = 0; i < 4; i++) { const u = w / 2 - i * w / 9; kast(VA, x - u, y + i * .85, z - .35, x + u, y + (i + 1) * .85, z + .05); kast(VL, x - u - .1, y + (i + 1) * .85, z - .4, x + u + .1, y + (i + 1) * .85 + .12, z + .1); for (const q of [-1, 1]) if (lahe) kast(VA, x + q * u - .14, y + (i + 1) * .85, z - .3, x + q * u + .14, y + (i + 1) * .85 + .5, z); } kaar(KL, x, y + .6, z + .05 * (s > 0 ? 1 : 0), s > 0 ? 0 : PI, .8, 1.5, s > 0 ? .02 : .37); };
    kast(KI, -22.35, -.6, -10.55, 22.15, .8, 10.05); kast(KI, -14.35, -.6, 10, -4.05, .8, 14.95);
    kast(VA, -22.2, .8, -10.4, 22, H, 9.9); kast(VA, -14.2, .8, 9.8, -4.2, H, 14.7);
    for (const [y, c] of [[4.2, VL], [H - .15, VL]]) { kast(c, -22.4, y, -10.6, 22.2, y + .25, 10.1); kast(c, -14.4, y, 10, -4, y + .25, 14.9); }
    katus(-22.6, 22.4, -10.8, 10.3, H + .1, 3.6);
    { const x0 = -14.4, x1 = -4, m = -9.2; nel(KA, [x0, H + .1, 14.6], [m, H + 3.4, 14.6], [m, H + 3.4, 2], [x0, H + .1, 8]); nel(KA, [m, H + 3.4, 14.6], [x1, H + .1, 14.6], [x1, H + .1, 8], [m, H + 3.4, 2]); }
    astmik(-9.2, 14.7, 1, 10.2, H + .1); astmik(6, -10.4, -1, 8, H + .1);
    kast(VA, -4.1, H, 5.4, .9, 14, 10.4); kast(VA, -4, .8, 9.8, .8, H, 10.4); kast(VL, -4.35, 13.8, 5.15, 1.15, 14.15, 10.65);
    { const t = [-1.6, 20, 7.9], k = [[-4.3, 14.15, 10.6], [1.1, 14.15, 10.6], [1.1, 14.15, 5.2], [-4.3, 14.15, 5.2]]; for (let i = 0; i < 4; i++) kolm(KA, k[i], k[(i + 1) % 4], t); kast(0x2e2e32, -1.66, 19.6, 7.84, -1.54, 21.4, 7.96); if (lahe) nel(0x3a7ac0, [-1.54, 21.3, 7.9], [-.7, 21.3, 7.9], [-.7, 20.8, 7.9], [-1.54, 20.8, 7.9]); }
    for (const [a, x, z] of [[0, -1.6, 10.4], [H2, .9, 7.9], [-H2, -4.1, 7.9], [PI, -1.6, 5.4]]) { aken(x, 11.4, z, a, 1.1, 2); if (lahe) kaar(VA, x, 9.6, z, a, 1.1, 1.1, .07); }
    for (const y of [1.6, 5]) { for (let x = -19.8; x < 20; x += 3.3) aken(x, y, -10.4, PI); for (const x of [-20.2, -16.8, 3, 6.4, 9.8, 13.2, 16.6, 19.8]) aken(x, y, 9.9, 0); for (const x of [-12.2, -6.2]) aken(x, y, 14.7, 0, 1.3); for (const s of [-1, 1]) for (const z of [-7, -2.5, 2.5, 7]) aken(s < 0 ? -22.2 : 22, y, z, s * H2); }
    aken(-9.2, 5, 14.7, 0, 1.6, 2.6); aken(-1.6, 5, 10.4, 0);
    for (const [x, z] of [[-9.2, 14.7], [-1.6, 10.4]]) { kaar(VL, x, .2, z, 0, 2.3, 3.7, .05); kaar(PU, x, .2, z, 0, 1.8, 3.3, .09); kast(0x2e2418, x - .03, .2, z + .09, x + .03, 2.6, z + .11); for (let i = 0; i < 3; i++) kast(KI, x - 1.6 + i * .2, -.3, z + .1, x + 1.6 - i * .2, .1 + i * .12, z + 1.5 - i * .4); }
    for (const [c, p] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); K.mesh(g, K.mat(c)); }
  };
  Koht({
    id: 'illuka_mois', nimi: 'Illuka mõis', x: 157314.5, z: 16392.5, a: 2.686, r: 45, kaugus: 500, etak: [512738], takso: [157293, 16371, 0],
    valis(K) {
      const G = () => K.G, o = K.o, maa = (x, z) => K.G?.W?.ground ? K.G.W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      kuju(K, 1);
      K.takista(-22.2, -2, -10.4, 22, 9, 9.9); K.takista(-14.2, -2, 9.8, -4.2, 9, 14.7); K.takista(-4.1, -2, 9.8, .9, 9, 10.4);
      const s = K.silt('ILLUKA KOOL', 3.2, .55, { bg: '#2e4a34', fg: '#f4f0dc' }); s.position.set(-9.2, 4.15, 14.95); K.g.add(s);
      { const x = 8, z = 18, h = maa(x, z); K.box(x - .07, h - .2, z - .07, x + .07, h + 9, z + .07, K.mat(0xe8e8e4), true); for (const [y, c] of [[8.55, 0x2a6ab0], [8.15, 0x1c1c1e], [7.75, 0xf4f4f0]]) K.box(x + .08, h + y, z - .02, x + 1.9, h + y + .4, z + .02, K.mat(c), false); }
      for (const x of [-15.5, 3.5]) { const h = maa(x, 17); K.box(x - 1.4, h - .2, 16.3, x + 1.4, h + .25, 17.7, K.mat(0x8a8478), true); for (let i = 0; i < 10; i++) K.mesh(new T.IcosahedronGeometry(.16, 0), K.mat([0xd8504a, 0xf0c040, 0x5a8a3a][i % 3]), x - 1.15 + i * .26, h + .34, 16.75 + (i % 2) * .5); }
      for (const x of [-3, 12]) { const h = maa(x, 17.5); K.asi('pink', x, 17.5, 0, { y: h }); K.iste(x, 17.5, 0, { h: .45, y: h }); }
      { const h = maa(15, 12); for (let i = 0; i < 2; i++) K.asi('jalgratas', 14 + i * .8, 12, 0, { y: h }); }
      const m = K.inimene({ x: 1, z: 19, y: maa(1, 19), a: 2.6, nimi: 'majahoidja Arvo', pose: 'seisab', look: { top: 0x44583a, hair: 0x9a9288, age: 62 }, jutt: ['tunnid käivad, tasa', 'mõis on kool, mitte hotell', 'torni võti on minul', 'muru peal ei sõida', 'lapsed koristavad paremini kui sina'] });
      K.tegu({ id: 'torn', x: -1.6, z: 22, y: maa(-1.6, 22), r: 1.8, label: 'Vaata torni', fn: () => { const g = G(); g.say(g.P, K.pick(['ilus valge maja', 'sellises koolis käiks küll', 'astmed katuse peal']), 2.4); if (!o.torn) { o.torn = 1; g.add(30, 'imetlesid mõisa'); } } });
      K.tegu({ id: 'uks', x: -9.2, z: 16.6, y: maa(-9.2, 16.6), r: 1.4, label: 'Piilu uksest', fn: () => { const g = G(); g.say(g.P, K.pick(['seal on tund', 'lõhnab kooli supp', 'parem ei sega']), 2.4); } });
      K.tegu({ id: 'klass', x: 9, z: 12.5, y: maa(9, 12.5), r: 1.6, label: 'Kuula akna all', fn: () => { const g = G(); g.say(g.P, K.pick(['loevad korrutustabelit', 'keegi laulab valesti', 'seitse korda kaheksa... ei tea']), 2.4); if (!o.klass) { o.klass = 1; g.add(30, 'said targemaks'); } } });
      K.tegu({ id: 'jalutus', x: 11, z: 20, y: maa(11, 20), r: 1.6, label: 'Küsi mõisa kohta', fn: () => { const g = G(); g.say(m, K.pick(['ehitati kaheksakümnendatel, vanadel', 'parunist jäi maja, meile kool', 'remont tehti korralik']), 2.6); if (!o.kysi) { o.kysi = 1; g.add(30, 'kuulasid majahoidjat'); } } });
    },
    kauge(K) { kuju(K, 0); }
  });
}
