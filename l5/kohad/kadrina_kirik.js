// Kadrina Katariina kirik: pale limestone hall church with buttresses and red roof, a west tower with a tall slender spire, side porches; inside square pillars, the low pointed chancel arch, neo-gothic altar and pulpit, traces of wall paintings. Frame: the west front, +z out, the church runs to -z.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, SEIN = 0xd9d3c2, NURK = 0xb8b09a, KAT = 0x9a4a36, KIIVER = 0x3a4448, AKEN = 0x3c4e60, PUU = 0x4a2e1c, KULD = 0xc9a03a;
  const kaar = (K, c, x, y, z, a, w, h) => { const s = new T.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(w / 2, h - w * .8); s.quadraticCurveTo(w / 2, h - w * .2, 0, h); s.quadraticCurveTo(-w / 2, h - w * .2, -w / 2, h - w * .8); K.mesh(new T.ShapeGeometry(s, 4), K.mat(c), x + Math.sin(a) * .05, y, z + Math.cos(a) * .05).rotation.y = a; };
  const katus = (K, x, y, z0, z1, w, h) => { const s = new T.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(0, h); K.mesh(new T.ExtrudeGeometry(s, { depth: z1 - z0, bevelEnabled: false }), K.mat(SEIN), x, y, z0);
    for (const q of [-1, 1]) K.mesh(new T.BoxGeometry(Math.hypot(w / 2, h) + .4, .16, z1 - z0 + .4), K.mat(KAT), x + q * (w / 4 + .06), y + h / 2 + .08, (z0 + z1) / 2).rotation.z = -q * Math.atan2(h, w / 2); };
  const kere = (K, lahe) => { const M = c => K.mat(c), B = (x0, y0, z0, x1, y1, z1, c) => K.box(x0, y0, z0, x1, y1, z1, M(c), false);
    B(-4.2, -3, -8, 4.2, 24, 0, SEIN); B(-8.8, -3, -26, 8.8, 9, -1.5, SEIN); katus(K, 0, 9, -26, -1.5, 17.6, 7.6); B(-5.2, -3, -36, 5.2, 7.5, -26, SEIN); katus(K, 0, 7.5, -36, -26, 10.4, 5);
    K.mesh(new T.ConeGeometry(Math.SQRT1_2, 4, 4, 1, true).rotateY(PI / 4).scale(9, 1, 8.6), M(KIIVER), 0, 26, -4); K.mesh(K.cyl(1.8, 2.2, 3, 8), M(SEIN), 0, 28, -4); K.mesh(K.cyl(.05, 2.2, 14, 8), M(KIIVER), 0, 36.4, -4); B(-.07, 43, -4.07, .07, 45, -3.93, KULD); B(-.5, 44.1, -4.06, .5, 44.25, -3.94, KULD);
    if (!lahe) return;
    B(-4.4, 23.6, -8.2, 4.4, 24, .2, NURK); B(-4.3, 15, -8.1, 4.3, 15.3, .1, NURK);
    for (const x of [-4.2, 4.2]) for (const z of [0, -8]) for (let y = 0; y < 23.4; y += 1) B(x - (x > 0 ? (y % 2 ? .7 : .45) : -0), y, z - .03, x + (x < 0 ? (y % 2 ? .7 : .45) : 0), y + .6, z + .03, NURK);
    for (let i = 0; i < 4; i++) { const a = i * H2, x = Math.sin(a) * 4.2, z = -4 + Math.cos(a) * 4; for (const u of [-1, 1]) kaar(K, AKEN, x + Math.cos(a) * u, 18.4, z - Math.sin(a) * u, a, 1.2, 3.8); }
    K.mesh(new T.CircleGeometry(.9, 12), M(0xf0ece0), 0, 16.8, .05);
    kaar(K, NURK, 0, 0, 0, 0, 3.6, 5.4); kaar(K, PUU, 0, 0, .04, 0, 2.4, 4.4); kaar(K, AKEN, 0, 7, 0, 0, 1.9, 5.4);
    for (const s of [-1, 1]) { kaar(K, AKEN, s * 6.5, 2.2, -1.5, 0, 1.4, 5);
      for (const q of [-4, -10, -19.5, -24]) kaar(K, AKEN, s * 8.8, 2.4, q, s * H2, 1.5, 5.4); for (const q of [-1.9, -7, -12, -18, -25.6]) { B(s * 8.8 - .5, -3, q - .4, s * 8.8 + .5, 6.4, q + .4, NURK); B(s * 8.8 - .25, 6.4, q - .35, s * 8.8 + .25, 7.6, q + .35, NURK); }
      for (const q of [-29, -33.5]) kaar(K, AKEN, s * 5.2, 2, q, s * H2, 1.2, 4.2);
      // porches on the south and north sides
      const x0 = s * 8.8, x1 = s * 11.6; B(Math.min(x0, x1), -3, -17, Math.max(x0, x1), 3.6, -13, SEIN); K.mesh(new T.ConeGeometry(Math.SQRT1_2, 2, 4, 1, true).rotateY(PI / 4).scale(3.4, 1, 4.6), M(KAT), s * 10.2, 4.6, -15); kaar(K, PUU, x1, 0, -15, s * H2, 1.8, 3); }
    kaar(K, AKEN, 0, 2, -36, PI, 1.8, 5); };
  Koht({
    id: 'kadrina_kirik', nimi: 'Kadrina kirik', x: 79071, z: 7720, a: -1.287, r: 50, kaugus: 700, etak: [277546], takso: [79032, 7695, 0], tapp: [],
    valis(K) {
      kere(K, 1);
      K.takista(-4.2, -3, -8, 4.2, 24, 0); K.takista(-9.3, -3, -26, 9.3, 9, -1.5); K.takista(-5.2, -3, -36, 5.2, 8, -26); for (const s of [-1, 1]) K.takista(Math.min(s * 9, s * 11.6), -3, -17, Math.max(s * 9, s * 11.6), 4, -13);
      K.pind(-1.8, 0, 1.8, 1.6, .06); K.box(-1.8, -2, 0, 1.8, .06, 1.6, K.mat(NURK), false);
      K.uks(0, .1, 0, { to: 'kirik', label: 'Astu kirikusse', w: 2.4 });
      for (const s of [-1, 1]) K.tegu({ id: 'kylguks' + (s + 1), x: s * 12.3, z: -15, r: 1.3, label: 'Proovi küljeust', fn: () => K.G.say(K.G.P, K.pick(['lukus. peauks on ees', 'siit käib ainult köster']), 2.4) });
    },
    kauge(K) { K.G?.W?.ground(79071, 7720); kere(K, 0); },
    sees: {
      kirik: { h: 9, valgus: { taevas: 0xfff6e4, maa: 0x8a7a66 }, tee(K) {
        const M = c => K.mat(c), o = K.o, G = () => K.G, B = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, M(c), s);
        K.pind(-8, -25, 8, -1, 0); K.pind(-4.5, -34, 4.5, -25, 0); B(-8.2, -.2, -25.2, 8.2, 0, -.8, 0x8a8478); B(-4.7, -.2, -34.2, 4.7, 0, -25, 0x9a9488); B(-.9, 0, -30, .9, .012, -1.2, 0x8f2e2c);
        B(-8.2, 9, -25.2, 8.2, 9.1, -.8, 0xeae4d4); B(-4.7, 7.4, -34.2, 4.7, 7.5, -25, 0xeae4d4);
        for (const [a, b, c, d, h] of [[-8.3, -25, -8.3, -1, 9], [8.3, -25, 8.3, -1, 9], [-8.5, -.7, 8.5, -.7, 9], [-4.8, -34, -4.8, -25.3, 7.5], [4.8, -34, 4.8, -25.3, 7.5], [-5, -34.3, 5, -34.3, 7.5]]) K.sein(a, b, c, d, { h, t: .6, m: M(0xece7d8) });
        // the low pointed chancel arch
        for (const s of [-1, 1]) B(Math.min(s * 3.4, s * 8.6), 0, -25.6, Math.max(s * 3.4, s * 8.6), 9, -25, 0xece7d8, true);
        { const s = new T.Shape(); s.moveTo(-3.4, 9); s.lineTo(-3.4, 3.6); s.quadraticCurveTo(-2.8, 6, 0, 6.8); s.quadraticCurveTo(2.8, 6, 3.4, 3.6); s.lineTo(3.4, 9); K.mesh(new T.ExtrudeGeometry(s, { depth: .6, bevelEnabled: false, curveSegments: 8 }), M(0xece7d8), 0, 0, -25.6); }
        for (const x of [-3.6, 3.6]) B(x - .25, 3.4, -25.7, x + .25, 3.75, -24.9, NURK);
        // four square pillars of the three aisles
        for (const x of [-3.8, 3.8]) for (const z of [-8, -17]) { B(x - .55, 0, z - .55, x + .55, 9, z + .55, 0xe6e0d0, true); B(x - .7, 6.3, z - .7, x + .7, 6.65, z + .7, NURK); B(x - .65, 0, z - .65, x + .65, .4, z + .65, NURK); }
        for (const s of [-1, 1]) for (const q of [-4, -12.5, -21]) kaar(K, 0xaac4dc, s * 8, 2.4, q, -s * H2, 1.5, 5);
        kaar(K, NURK, 0, 0, -1, PI, 3.2, 4.6); kaar(K, PUU, 0, 0, -1.05, PI, 2.4, 4.2); K.uks(0, -1.1, PI, { to: null, label: 'Mine välja', w: 2.4 });
        const pk = []; for (let i = 0; i < 8; i++) for (const s of [-1, 1]) pk.push([s * 2.1, -6.5 - i * 2, PI]); K.kobar('kirikupink', pk, { w: 2.1, col: 0x8a6a48 });
        K.iste(1.6, -8.5, PI, { h: .45 }); K.iste(-1.6, -14.5, PI, { h: .45 });
        // neo-gothic altar with the descent from the cross
        B(-3, 0, -32.6, 3, .2, -30.4, 0xc9c2b2); K.pind(-3, -32.6, 3, -30.4, .2); B(-1.5, .2, -32.4, 1.5, 1.3, -31.6, 0xf4f1e8, true); B(-2.2, .2, -33.9, 2.2, 3, -33.5, PUU); B(-1.4, 3, -33.9, 1.4, 6, -33.5, PUU);
        for (const [x, y, h] of [[-2, 3, 1.6], [2, 3, 1.6], [-1.45, 6, 1], [1.45, 6, 1], [0, 6, 1.4]]) K.mesh(new T.ConeGeometry(.22, h, 4), M(PUU), x, y + h / 2, -33.7);
        kaar(K, KULD, 0, 3.1, -33.55, 0, 2.2, 2.8); kaar(K, 0x2a3152, 0, 3.2, -33.5, 0, 1.9, 2.55); B(-.06, 3.5, -33.43, .06, 5.3, -33.41, 0x7a5030); B(-.6, 4.7, -33.43, .6, 4.82, -33.41, 0x7a5030); B(-.35, 3.9, -33.41, .1, 4.1, -33.39, 0xe7c7a4); B(.1, 3.5, -33.41, .45, 4.3, -33.39, 0x8a2430); B(-.55, 3.3, -33.41, -.2, 4, -33.39, 0x2c4a6e);
        for (const x of [-1.1, 1.1]) { K.mesh(K.cyl(.03, .05, .4, 6), M(KULD), x, 1.5, -32); K.mesh(new T.ConeGeometry(.04, .13, 5), K.mat(0xffd060, { emissive: 0x886020 }), x, 1.77, -32); }
        // pulpit by the arch
        { const x = -4.6, z = -23.6; K.mesh(K.cyl(.25, .35, 1.6, 8), M(PUU), x, .8, z); K.mesh(K.cyl(.95, .7, 1.3, 8), M(PUU), x, 2.2, z); K.mesh(K.cyl(1, 1, .12, 8), M(KULD), x, 2.85, z); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; kaar(K, KULD, x + Math.sin(a) * .83, 1.8, z + Math.cos(a) * .83, a, .34, .8); } K.mesh(new T.ConeGeometry(1.1, 1.3, 8), M(PUU), x, 5.3, z); K.ring(x, z, 1, 0, 4); }
        // faint old paintings under the limewash
        for (const [z, c] of [[-10, 0xc8a090], [-11, 0xa8b0a0], [-18.5, 0xc8b080]]) kaar(K, c, -8, 2 + (z % 3) * .2, z, H2, .7, 2.2);
        K.tegu({ id: 'maaling', x: -6.8, z: -10.5, label: 'Uuri seinamaali', fn: () => { const g = G(); g.say(g.P, K.pick(['lubja all on keegi', 'kas see on ingel v kartul', 'keskaegne ja kahvatu']), 2.6); if (!o.maal) { o.maal = 1; g.add(40, 'leidsid vana maalingu'); } } });
        // organ above the door
        B(-3.6, 4.6, -3.2, 3.6, 4.9, -1, 0x8a6a46); for (const x of [-3.4, 3.4]) { K.mesh(K.cyl(.14, .14, 4.6, 8), M(SEIN), x, 2.3, -3.1); K.ring(x, -3.1, .2, 0, 5); }
        B(-2.6, 4.9, -2.1, 2.6, 6.1, -1, 0xece6d6); for (let i = 0; i < 17; i++) { const u = (i - 8) * .29, h = 1.1 + Math.abs(Math.sin(i * PI / 8)) * 1.3; K.mesh(K.cyl(.1, .1, h, 6), M(0xc4ccd2), u, 6.1 + h / 2, -1.6); }
        const org = K.inimene({ x: 2.2, z: -4, a: PI, nimi: 'organist Liis', pose: 'seisab', jutt: ['orelit remonditi pikalt', 'see kaar on madal. kummarda', 'kirik on Katariina oma', 'tornikell käib täpselt'], look: { top: 0x2f3a58, hair: 0x7a4a2a, female: 1, age: 37 } });
        K.tegu({ id: 'orel', x: 0, z: -3.6, label: 'Palu orelit', fn: () => { const g = G(); g.varu?.helid?.mangi('orel', g.P.p.x, g.P.p.z, .8); g.say(org, K.pick(['üks lugu. ainult üks', 'see toru vajab veel raha']), 2.4); if (!o.orel) { o.orel = 1; g.add(60, 'kuulasid Kadrina orelit'); } } });
        B(5.6, 0, -23, 6.1, 1.05, -22.5, PUU, true); B(5.7, 1.05, -22.83, 6, 1.07, -22.67, KULD);
        K.tegu({ id: 'korjandus', x: 5.8, z: -21.5, label: 'Pane euro karpi', fn: () => { const g = G(); if (!g.maksa?.(1)) return g.say(g.P, 'tasku on tühi', 2); g.say(g.P, K.pick(['oreli jaoks', 'kolks. heli on ilus']), 2); if (!o.euro) { o.euro = 1; g.add(60, 'toetasid orelit'); } } });
        K.tegu({ id: 'palve', x: 0, z: -29.4, label: 'Seisa vaikselt', fn: () => { const g = G(); g.say(g.P, K.pick(['...', 'mõtlen sõprade peale', 'rahu. isegi Opel on rahus']), 3); if (!o.vaikus) { o.vaikus = 1; g.add(30, 'olid hetke vaikselt'); } } });
        K.valgus(0, 7.5, -13, 0xfff0d4, 13, 26); K.valgus(0, 5, -30, 0xffe6bc, 8, 13);
      } }
    }
  });
}
