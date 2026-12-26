// Nõva Püha Olevi kirik: a tiny board-clad log church in the woods, grey roof, small west tower with a pointed metal spire and a rooster; inside pale blue boards, an organ loft, brass chandeliers. Frame: +z west (the door), +x south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X = -59755, Z = 23268, SE = 0xbfc9cc, NURK = 0xdfe4e2, KAT = 0x55524e, PLEKK = 0x6c747a, SIN = 0x2c4468, TU = 0x3c2a1c, VA = 0xeef0ea, KL = 0x5a6a78;
  const aken = (P, x, y, z, a, w = .9, h = 1.7, klaas = KL) => {
    const c = Math.cos(a), s = Math.sin(a), L = LAAS_K; L.kaar(P, SIN, x, y - .12, z, a, w + .28, h + .26, .04, w / 2 + .1); L.kaar(P, klaas, x, y, z, a, w, h, .07, w / 2);
    const q = (u, v) => [x + u * c + .1 * s, y + v, z - u * s + .1 * c];
    for (const [u, v, W, H] of [[0, 0, .05, h - .05], [0, h * .3, w, .045], [0, h * .62, w, .045]]) P.nel(VA, q(u - W / 2, v), q(u + W / 2, v), q(u + W / 2, v + H), q(u - W / 2, v + H), [s, 0, c]);
  };
  const keha = (P, lahe) => {
    const L = LAAS_K;
    P.kast(SE, -4.6, -.8, -7, 4.6, 3.8, 7); L.katus(P, -4.6, -7, 4.6, 7, 3.8, 8.2, KAT, SE, .45);
    P.kast(SE, -1.9, -.8, 6, 1.9, 9.2, 9.4); P.kast(NURK, -2.1, 9.1, 5.8, 2.1, 9.35, 9.6);
    P.toru(PLEKK, 0, 9.35, 7.7, 2.9, 1.7, 1.1, 4, PI / 4); P.toru(PLEKK, 0, 10.45, 7.7, 1.7, .08, 5, 8, PI / 8);
    P.toru(TU, 0, 15.3, 7.7, .16, .16, .3, 6); P.kast(TU, -.03, 15.6, 7.67, .03, 16.1, 7.73); P.kast(0x9a7a2a, -.03, 16.1, 7.45, .03, 16.42, 7.95); P.kast(0x9a7a2a, -.03, 16.35, 7.42, .03, 16.62, 7.56); P.kast(0x9a7a2a, -.03, 16.2, 7.9, .03, 16.7, 8.15);
    if (!lahe) return;
    for (const [x, z] of [[-4.6, -7], [4.6, -7], [-4.6, 7], [4.6, 7], [-1.9, 9.4], [1.9, 9.4]]) P.kast(NURK, x - .16, -.8, z - .16, x + .16, Math.abs(z) > 8 ? 9.1 : 3.8, z + .16);
    for (let y = .5; y < 3.8; y += .42) P.kast(0xa9b4b8, -4.62, y, -7.02, 4.62, y + .025, 7.02);
    P.kast(0x8d867a, -4.75, -.8, -7.15, 4.75, .25, 7.15);
  };
  Koht({
    id: 'nova_kirik', nimi: 'Nõva kirik', x: X, z: Z, a: -1.676, r: 30, kaugus: 400, etak: [493372], takso: [-59778, 23262, 0],
    valis(K) {
      const P = LAAS_K.pliiats(K); keha(P, 1);
      for (const s of [-1, 1]) for (const z of [-3.6, 2.4]) aken(P, s * 4.62, 1.15, z, s * H2);
      for (const x of [-2.3, 2.3]) aken(P, x, 1.15, -7.02, PI);
      aken(P, 0, 6.4, 9.41, 0, .7, 1.2);
      P.kast(SIN, -.95, 0, 9.4, .95, 2.55, 9.45); P.kast(VA, -.8, 0, 9.44, .8, 2.4, 9.49); P.kast(TU, -.02, 0, 9.49, .02, 2.4, 9.5);
      P.kast(0x8d867a, -1.2, -.8, 9.4, 1.2, .06, 10.3);
      K.takista(-4.6, -3, -7, 4.6, 5, 7); K.takista(-1.9, -3, 7, 1.9, 9, 9.4);
      P.lopp(); K.uks(0, 9.45, 0, { to: 'kirik', label: 'Astu kirikusse', w: 1.6 });
      LAAS.tegu(K, 'kukk', 2.6, 10, 'Vaata kukke', () => LAAS.ytle(K, 'kukk', ['kukk torni otsas. ei laula', 'meremehed lubasid kuke püsti panna', 'see näitab tuult. tuul näitab meile koha']));
    },
    kauge(K) { World.ground(X, Z); const P = LAAS_K.pliiats(K); keha(P, 0); P.lopp(); },
    sees: {
      kirik: { h: 4.6, valgus: { taevas: 0xfff6e8, maa: 0x8a7a66 }, tee(K) {
        const P = LAAS_K.pliiats(K), G = () => K.G, o = K.o, S = K.mat(0xd3dce0, { emissive: 0x1e2224 }), nel = (m, a, b, c, d, n) => P.nel(m, a, b, c, d, n), tk = (x0, z0, x1, z1, h = 4) => K.takista(x0, 0, z0, x1, h, z1);
        K.pind(-4.2, -6.6, 4.2, 6.6, 0);
        for (let i = 0; i < 12; i++) nel(i % 2 ? 0x8a6a46 : 0x7e603e, [-4.2 + i * .7, 0, 6.6], [-3.5 + i * .7, 0, 6.6], [-3.5 + i * .7, 0, -6.6], [-4.2 + i * .7, 0, -6.6], [0, 1, 0]);
        // pale boards with a dark blue stripe
        for (const [a, b, n] of [[[-4.2, -6.6], [4.2, -6.6], [0, 0, 1]], [[-4.2, 6.6], [4.2, 6.6], [0, 0, -1]], [[-4.2, -6.6], [-4.2, 6.6], [1, 0, 0]], [[4.2, -6.6], [4.2, 6.6], [-1, 0, 0]]]) {
          const w = (m, y0, y1, d = 0) => nel(m, [a[0] + n[0] * d, y0, a[1] + n[2] * d], [b[0] + n[0] * d, y0, b[1] + n[2] * d], [b[0] + n[0] * d, y1, b[1] + n[2] * d], [a[0] + n[0] * d, y1, a[1] + n[2] * d], n);
          w(S, 0, 4.4); w(0x8d9ca6, 0, 1, .006); w(SIN, 1, 1.12, .01); w(SIN, 4, 4.1, .01);
        }
        tk(-4.6, -7, 4.6, -6.6); tk(-4.6, 6.6, 4.6, 7); tk(-4.6, -6.6, -4.2, 6.6); tk(4.2, -6.6, 4.6, 6.6);
        nel(0xe4e2d8, [-4.2, 4.4, -6.6], [4.2, 4.4, -6.6], [4.2, 4.4, 6.6], [-4.2, 4.4, 6.6], [0, -1, 0]);
        for (const x of [-2, 0, 2]) P.kast(0xb8b4a8, x - .08, 4.25, -6.6, x + .08, 4.4, 6.6);
        for (const s of [-1, 1]) for (const z of [-3.6, 2.4]) aken(P, s * 4.19, 1.35, z, -s * H2, .9, 1.7, K.mat(0xbcd8ee, { emissive: 0x556a80 }));
        const VIT = [0x7a2a34, 0x2a5a7a];
        [-2.3, 2.3].forEach((x, i) => { aken(P, x, 1.35, -6.57, 0, .9, 1.8, K.mat(VIT[i], { emissive: 0x2a1a20 })); for (let j = 0; j < 6; j++) P.kast([0xd8a83a, 0x4a8a5a, 0xe8dcb4][(i + j) % 3], x - .3 + (j % 2) * .38, 1.55 + (j >> 1) * .42, -6.5, x - .08 + (j % 2) * .38, 1.85 + (j >> 1) * .42, -6.47); });
        // the balustrade across the chancel, the altar
        P.kast(VA, -4.2, 3.05, -3.6, 4.2, 3.2, -3.4); P.kast(VA, -4.2, 3.8, -3.62, 4.2, 3.95, -3.38); for (let x = -4; x <= 4; x += .4) P.kast(0xdfe4e2, x - .05, 3.2, -3.55, x + .05, 3.8, -3.45);
        for (const s of [-1, 1]) { P.kast(VA, s * 3.9 - .12, 0, -3.62, s * 3.9 + .12, 3.1, -3.38); K.ring(s * 3.9, -3.5, .2, 0, 3); }
        P.kast(TU, -1, 1, -6.58, 1, 2.9, -6.45); P.kast(0x3a5a7a, -.6, 1.3, -6.45, .6, 2.6, -6.43); P.kast(0xe8d8b0, -.05, 1.45, -6.43, .05, 2.45, -6.41); P.kast(0xe8d8b0, -.3, 2.05, -6.43, .3, 2.15, -6.41); P.toru(0xc8a24a, 0, 2.9, -6.5, .5, .05, .5, 4);
        P.kast(0xf4f1e8, -.9, 0, -6.3, .9, 1, -5.7); P.kast(0x7a2a30, -.3, .35, -5.71, .3, 1.01, -5.69); tk(-.9, -6.6, .9, -5.7, 1.2);
        for (const x of [-.65, .65]) { P.toru(0xc8a24a, x, 1, -6, .08, .04, .28, 6); P.toru(0xfff2c8, x, 1.28, -6, .025, .02, .2, 5); }
        // pulpit
        P.toru(TU, -3.3, 0, -4.9, .22, .18, 1, 6); P.toru(VA, -3.3, 1, -4.9, .6, .68, .95, 6); P.toru(SIN, -3.3, 1.95, -4.9, .72, .72, .08, 6); K.ring(-3.3, -4.9, .7, 0, 2.2);
        // organ loft over the door on wooden posts
        P.kast(0x96754f, -4.2, 2.75, 4.8, 4.2, 2.9, 6.6); P.kast(VA, -4.2, 2.9, 4.8, 4.2, 3.0, 4.9); P.kast(VA, -4.2, 3.55, 4.76, 4.2, 3.65, 4.94); for (let x = -4; x <= 4; x += .42) P.kast(0xdfe4e2, x - .05, 3, 4.8, x + .05, 3.55, 4.9);
        for (const x of [-2.2, 2.2]) { P.kast(0x8d9ca6, x - .1, 0, 4.8, x + .1, 2.75, 5); K.ring(x, 4.9, .16, 0, 2.7); }
        P.kast(0x8a5a30, -1.3, 2.9, 6, 1.3, 3.7, 6.58); for (let i = 0; i < 11; i++) { const x = -1.1 + i * .22; P.toru(0xc4ccd2, x, 3.7, 6.3, .07, .07, .65 - Math.abs(i - 5) * .06, 6); }
        // brass chandeliers
        for (const z of [-1.5, 2.5]) { P.toru(0x8a6a2a, 0, 3.5, z, .02, .02, .9, 4); P.toru(0xc8a24a, 0, 3.3, z, .06, .16, .3, 8); for (let i = 0; i < 6; i++) { const a = i / 6 * PI * 2, x = Math.sin(a) * .55, Z1 = z + Math.cos(a) * .55; P.toru(0xc8a24a, x / 2, 3.4, (z + Z1) / 2, .03, .03, .04, 4); P.toru(0xc8a24a, x, 3.36, Z1, .03, .08, .08, 6); P.toru(0xfff2c8, x, 3.44, Z1, .025, .02, .2, 5); } }
        aken(P, 0, 0, 6.59, PI, 1.4, 2.4, TU); K.uks(0, 6.5, PI, { to: null, label: 'Mine välja', w: 1.6 });
        const pk = []; for (const x of [-2.4, 2.4]) for (let i = 0; i < 6; i++) pk.push([x, -2.6 + i * 1.25, PI]); K.kobar('kirikupink', pk, { w: 2.5, d: .6, col: 0x7e8c9a });
        for (const [x, z] of [[2.4, -2.6], [-2.4, -.1], [2.4, 2.4]]) K.iste(x, z, PI, { h: .45 });
        const taat = K.inimene({ x: 1.9, z: -4.6, a: -.3, nimi: 'kirikuvaht Juhan', pose: 'seisab', jutt: ['väike kirik, aga oma', 'mehi mahub siia täpselt ühe poissmeesteõhtu jagu', 'aknad on pärgamendile maalitud. ära hinga lähedalt', 'meremehed lubasid kiriku, kui ellu jäävad. jäidki', 'mets on ümberringi, vaikus on hinna sees'], look: { top: 0x3a4438, hair: 0xc8c8c8, age: 72 } });
        P.lopp(); K.valgus(0, 3.4, 0, 0xfff0d4, 7, 14); K.valgus(0, 2.8, -5, 0xffe6bc, 4, 8);
        LAAS.tegu(K, 'aken', 2.5, -5.2, 'Vaata maalitud akent', () => { if (LAAS.ytle(K, 'aken', ['näeb välja nagu vitraaž, on paber', 'keegi on siin vaeva näinud', 'Torja küsis, kas see on kleeps']) == 1) G().add(60, 'vaatasid maalitud aknaid'); }, { r: 1.3 });
        LAAS.tegu(K, 'kell', 1.2, 5.6, 'Löö tornikella', () => { const g = G(); for (const s of [0, 1.2]) g.hiljem(s, () => g.varu.helid?.mangi('kell', g.P.p.x, g.P.p.z, .8)); g.say(g.P, 'BIMM... BAMM', 2); g.hiljem(2.6, () => g.say(taat, K.pick(['nüüd teab terve mets', 'kaks lööki on küll', 'põder vaatas üles']), 2.4)); if (!o.kell) { o.kell = 1; g.add(80, 'lõid Nõva kella'); } }, { r: 1.3 });
        LAAS.tegu(K, 'vaikus', 0, -4.4, 'Seisa hetk vaikselt', () => { LAAS.ytle(K, 'vaikus', ['puidu lõhn', 'kell tiksub peas', 'sõbrad on vait. esimest korda täna']); }, { r: 1.2 });
      } }
    }, tapp: []
  });
}
