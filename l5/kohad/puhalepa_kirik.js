// Pühalepa kirik, the oldest stone church of Hiiumaa: whitewashed walls, reddish stone roof, massive west tower with a copper cupola and the only weathercock of the island, a small burial chapel in the churchyard; inside vaults, the dolomite pulpit on Saint Mark and his lion, Maltese crosses. Frame: the middle of the church, +x east.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const KATUS = 0x8e4c3a, VASK = 0x9a6248, SERV = 0xb9b09a, PUU = 0x6a4428, KULD = 0xc9a03a, KL = [0x3f74a8, 0xb8483a, 0x5a8a52];
  // the outside; lahe: with all the trimmings
  const kere = (K, P, lahe) => {
    const L = LAAS_K, M = lahe ? L.kivi(K, 1) : 0xe4e0d4;
    const pl = (x0, z0, x1, z1, h) => { for (const [ax, k, a, b, s] of [['x', z1, x0, x1, 1], ['x', z0, x0, x1, -1], ['z', x1, z0, z1, 1], ['z', x0, z0, z1, -1]]) { const p = (u, y) => ax == 'x' ? [u, y, k] : [k, y, u]; P.nel(M, p(a, 0), p(b, 0), p(b, h), p(a, h), ax == 'x' ? [0, 0, s] : [s, 0, 0], [[a / 4, 0], [b / 4, 0], [b / 4, h / 4], [a / 4, h / 4]]); } };
    pl(-10.4, -6.55, 20.5, 6.55, 8); L.katus(P, -10.4, -6.55, 20.5, 6.55, 8, 14.6, KATUS, M);
    pl(9.3, -10.8, 16.6, -6.55, 3.8); P.nel(KATUS, [9, 3.7, -11.1], [16.9, 3.7, -11.1], [16.9, 6, -6.55], [9, 6, -6.55], [0, 1, -1]); for (const x of [9.3, 16.6]) P.kolm(M, [x, 3.8, -10.8], [x, 3.8, -6.55], [x, 5.9, -6.55], [x < 12 ? -1 : 1, 0, 0]);
    pl(20.5, -3.8, 23, 4.3, 4.6); P.nel(KATUS, [23.2, 4.5, -4], [23.2, 4.5, 4.5], [20.5, 6.6, 4.5], [20.5, 6.6, -4], [1, 1, 0]); for (const z of [-3.8, 4.3]) P.kolm(M, [20.5, 4.6, z], [23, 4.6, z], [20.5, 6.6, z], [0, 0, z < 0 ? -1 : 1]);
    // tower, eight-sided drum, copper cupola, lantern, needle, ball and cock
    pl(-19.8, -5.4, -10.2, 5.4, 20); P.kast(SERV, -20.1, 20, -5.7, -9.9, 20.4, 5.7);
    P.toru(0xe4e0d4, -15, 20.4, 0, 4.4, 4.4, 3.2, 8, PI / 8); P.toru(SERV, -15, 23.6, 0, 4.7, 4.7, .3, 8, PI / 8);
    P.toru(VASK, -15, 23.9, 0, 5.1, 3.9, 1.6, 8, PI / 8); P.toru(VASK, -15, 25.5, 0, 3.9, 1.8, 2.6, 8, PI / 8); P.toru(VASK, -15, 28.1, 0, 1.6, 1.6, 2.6, 8, PI / 8); P.toru(VASK, -15, 30.7, 0, 2, .9, 1.2, 8, PI / 8); P.toru(VASK, -15, 31.9, 0, .9, .08, 5, 8, PI / 8);
    P.toru(KULD, -15, 36.6, 0, .1, .4, .35, 8); P.toru(KULD, -15, 36.95, 0, .4, .05, .35, 8); P.kast(KULD, -15.04, 37.3, -.04, -14.96, 38, .04);
    for (const s of [-1, 1]) { P.kolm(KULD, [-15.55, 38.25, 0], [-15, 37.85, 0], [-14.65, 38.1, 0], [0, 0, s]); P.kolm(KULD, [-14.8, 38.05, 0], [-14.5, 38.6, 0], [-14.45, 38, 0], [0, 0, s]); P.kolm(0xc03028, [-14.6, 38.5, 0], [-14.42, 38.75, 0], [-14.4, 38.45, 0], [0, 0, s]); }
    for (const [a, x, z] of [[0, -15, 5.4], [PI, -15, -5.4], [-H2, -19.8, 0]]) { L.kaar(P, 0x2a2e34, x, 14.8, z, a, 1.7, 3.4, .06, .85); if (lahe) { L.kaar(P, SERV, x, 14.65, z, a, 2.1, 3.75, .03, 1); L.kaar(P, 0x2a2e34, x, 10.2, z, a, .7, 1.6, .06); } }
    for (let i = 0; i < 4; i++) { const a = i * H2; L.kaar(P, 0x2a2e34, -15 + Math.sin(a) * 4.07, 21, Math.cos(a) * 4.07, a, 1, 2, .08, .5); }
    // east cross on the roof
    P.kast(0x3a3a3e, 20.2, 14.5, -.06, 20.32, 16.2, .06); P.kast(0x3a3a3e, 20.2, 15.4, -.45, 20.32, 15.55, .45);
    if (!lahe) return;
    for (const x of [-6, .5, 6.5, 14]) { L.aken(P, x, 2.2, 6.55, 0, 1.5, 4.6); if (x < 9) L.aken(P, x, 2.2, -6.55, PI, 1.5, 4.6); }
    L.aken(P, 20.5, 8.3, 0, H2, 1.2, 3); L.aken(P, 20.5, 2.5, -5.2, H2, .9, 3.4); L.aken(P, 13, 1.2, -10.8, PI, .8, 1.8);
    // the west door in its pointed surround, corner stones
    L.kaar(P, SERV, -19.8, 0, 0, -H2, 3, 4.3, .05, 1.6); L.kaar(P, 0xa49b86, -19.8, 0, 0, -H2, 2.5, 3.9, .08, 1.4); L.kaar(P, PUU, -19.8, 0, 0, -H2, 1.9, 3.3, .11, 1.1); P.kast(0x2a1a10, -19.94, 0, -.03, -19.9, 3.2, .03); P.kast(KULD, -19.98, 1.2, .14, -19.9, 1.35, .24);
    for (const [x, z] of [[-19.8, -5.4], [-19.8, 5.4], [-10.2, -5.4], [-10.2, 5.4], [20.5, -6.55], [20.5, 6.55]]) for (let i = 0; i < (x < 0 ? 24 : 9); i++) { const w = i % 2 ? .55 : .35; P.kast(0xc6beaa, x - w, i * .8 + .03, z - w, x + w, i * .8 + .74, z + w); }
  };
  // the burial chapel south-east of the church: white, hipped reddish roof, door towards the church
  const kabel = (K, P) => {
    const L = LAAS_K, M = L.kivi(K, 1), o = { t: .5, m: M, serv: SERV, tahke: 0 };
    L.sein(K, P, 'x', 19, 10, 17, 3.6, { ...o, aken: [[13.5, 1.3, 0, 2, .7]] }); L.sein(K, P, 'x', 26, 10, 17, 3.6, o); L.sein(K, P, 'z', 10.25, 19.25, 25.75, 3.6, o); L.sein(K, P, 'z', 16.75, 19.25, 25.75, 3.6, o);
    const h = [[9.6, 3.55, 18.4], [17.4, 3.55, 18.4], [17.4, 3.55, 26.6], [9.6, 3.55, 26.6]], a = [13.5, 6.4, 21.4], b = [13.5, 6.4, 23.6];
    P.kolm(KATUS, h[0], h[1], a, [0, 1, -1]); P.nel(KATUS, h[1], h[2], b, a, [1, 1, 0]); P.kolm(KATUS, h[2], h[3], b, [0, 1, 1]); P.nel(KATUS, h[3], h[0], a, b, [-1, 1, 0]);
    L.kaar(P, PUU, 13.5, 0, 19.1, PI, 1.2, 2.6, .05, .65); P.kast(0x3a3a3e, 13.45, 6.3, 21.35, 13.55, 7.3, 21.45); P.kast(0x3a3a3e, 13.2, 6.9, 21.35, 13.8, 7, 21.45);
    for (const x of [11.3, 15.7]) L.aken(P, x, 1.2, 18.75, PI, .55, 1.6);
  };
  // old stone crosses and slabs
  const hauad = (K, P) => { for (const [x, z, k] of [[-8, 13, 0], [-5.4, 13.4, 1], [-2.6, 12.8, 0], [.4, 13.2, 2], [3.2, 12.7, 0], [-6.8, 17, 2], [-3.8, 17.4, 0], [-.8, 16.8, 1], [2.4, 17.2, 0], [20, 17, 0], [20.4, 21, 1], [19.8, 25, 0], [6.6, 21.5, 2], [6.2, 25, 0]]) { const c = k == 1 ? 0x77746a : 0x9a958a; if (k == 2) { P.kast(c, x - .45, 0, z - .9, x + .45, .14, z + .9); } else { P.kast(c, x - .11, 0, z - .11, x + .11, 1.15, z + .11); P.kast(c, x - .4, .7, z - .1, x + .4, .92, z + .1); K.ring(x, z, .28, 0, 1.2); } P.nel(0x6a8248, [x - .6, .04, z - 1.1], [x + .6, .04, z - 1.1], [x + .6, .04, z + 1.1], [x - .6, .04, z + 1.1], [0, 1, 0]); } };
  const heli = (K, n, v = .7) => K.G.varu.helid?.mangi(n, K.G.P.p.x, K.G.P.p.z, v);
  const risti = (P, x, y, z, a, r, m = 0x8a2a24) => { const c = Math.cos(a), s = Math.sin(a), p = (i, j) => [x + i * c + .03 * s, y + j, z - i * s + .03 * c], n = [s, 0, c]; for (const [u, v] of [[1, 0], [0, 1], [-1, 0], [0, -1]]) { const q = (l, w) => p(u * l - v * w, v * l + u * w); P.kolm(m, p(0, 0), q(r, r * .42), q(r * .72, 0), n); P.kolm(m, p(0, 0), q(r * .72, 0), q(r, -r * .42), n); } };

  Koht({
    id: 'puhalepa_kirik', nimi: 'Pühalepa kirik', x: -102252.1, z: 61528.35, a: -.104, r: 40, kaugus: 800, etak: [155326], takso: [-102302, 61529, 1.6],
    valis(K) {
      const P = LAAS_K.pliiats(K); kere(K, P, 1); kabel(K, P); hauad(K, P);
      P.nel(0xb4ac96, [-32, .05, -1], [-19.8, .05, -1], [-19.8, .05, 1], [-32, .05, 1], [0, 1, 0]); P.lopp();
      for (const [x0, z0, x1, z1] of [[-19.8, -5.4, -10.2, 5.4], [-10.4, -6.55, 20.5, 6.55], [9.3, -10.8, 16.6, -6.55], [20.5, -3.8, 23, 4.3], [10, 19, 17, 26]]) K.takista(x0, -2, z0, x1, 12, z1);
      K.uks(-19.8, 0, -H2, { to: 'kirik', label: 'Astu kirikusse', w: 1.9 });
      K.uks(13.5, 19, PI, { to: 'kabel', label: 'Astu matusekabelisse', w: 1.3 });
      K.tegu({ id: 'kukk', x: -26, z: 5, r: 2.6, label: 'Vaata tornikukke', fn: () => { K.G.say(K.G.P, ['saare ainus tornikukk', 'ta ei kire kunagi', 'näitab, kust tuul tuleb'][(K.o.kukk = (K.o.kukk || 0) + 1) % 3], 2.6); if (!K.o.kukkP) { K.o.kukkP = 1; K.G.add(40, 'leidsid tornikuke'); } } });
      K.inimene({ x: -24, z: -3.4, a: -1.9, nimi: 'kirikumees Vello', pose: 'seisab', jutt: ['saare vanim kivikirik', 'kiiver sai uue vase peale', 'torni saab seestpoolt', 'kabeli juures räägi vaikselt', 'sõbrad võivad tulla, saapad pühi ära'], look: { top: 0x2e3a44, hair: 0xd0d0d0, age: 71 } });
    },
    kauge(K) { World.ground(-102252, 61528); const P = LAAS_K.pliiats(K); kere(K, P, 0); P.lopp(); },
    sees: {
      kirik: { h: 12, valgus: { taevas: 0xfff6e4, maa: 0x8a7a66 }, tee(K) {
        const L = LAAS_K, P = L.pliiats(K), o = K.o, V = K.mat(0xf1eee4, { emissive: 0x2a2824 }), G = () => K.G;
        const nel = (m, a, b, c, d, n) => P.nel(m, a, b, c, d, n), tk = (x0, z0, x1, z1, h = 4) => K.takista(x0, -1, z0, x1, h, z1);
        K.pind(-18.9, -4.6, -9.6, 4.6, 0); K.pind(-10.4, -5.8, 19.6, 5.8, 0);
        for (let i = 0; i < 19; i++) { const x0 = -18.9 + i * 2.03, x1 = x0 + 2.03; nel(i % 2 ? 0xa59c88 : 0x989080, [x0, 0, -5.8], [x1, 0, -5.8], [x1, 0, 5.8], [x0, 0, 5.8], [0, 1, 0]); }
        nel(0x8f2e2c, [-10, .012, -.8], [15.4, .012, -.8], [15.4, .012, .8], [-10, .012, .8], [0, 1, 0]);
        // tower ground floor and the arch into the nave
        const s = (ax, k, u0, u1, h, aken, kylg, t = .5) => L.sein(K, P, ax, k, u0, u1, h, { t, m: V, serv: 0xdad4c4, aken, kylg });
        s('z', -19.15, -4.6, 4.6, 7, [], 1); s('x', -4.85, -18.9, -10.1, 7, [], 1); s('x', 4.85, -18.9, -10.1, 7, [], -1);
        nel(V, [-18.9, 7, -4.6], [-10, 7, -4.6], [-10, 7, 4.6], [-18.9, 7, 4.6], [0, -1, 0]);
        s('z', -10.1, -5.8, 5.8, 11, [[0, 3.6, 0, 3.2, 1.8]], 0, .8);
        // side walls with the windows seen outside; east wall
        for (const e of [-1, 1]) { s('x', e * 6.05, -9.7, 19.6, 6, [], -e); [-6, .5, 6.5, 14].forEach((x, i) => { if (e < 0 && x > 9) return; L.aken(P, x, 1.7, e * 5.78, e > 0 ? PI : 0, 1.5, 3.9, SERV, KL[i % 3]); }); }
        s('z', 19.85, -5.8, 5.8, 11, [], -1);
        // the east window of stained glass
        L.kaar(P, SERV, 19.6, 2.4, 0, -H2, 2.6, 6, .02, 1.5); for (let i = 0; i < 3; i++) for (let j = 0; j < 9; j++) { const z = -.93 + i * .62, y = 2.6 + j * .52; P.nel(K.mat([0x3f74a8, 0xd9a53a, 0xb8483a, 0x5a8a52, 0x7a5a96][(i * 2 + j) % 5], { emissive: 0x333333 }), [19.55, y, z], [19.55, y, z + .58], [19.55, y + .48, z + .58], [19.55, y + .48, z], [-1, 0, 0]); }
        L.kaar(P, K.mat(0xd9a53a, { emissive: 0x443300 }), 19.6, 7.2, 0, -H2, 1.7, 1.1, .05, .9);
        // three pointed vaults with ribs
        const vp = i => { const z = -5.8 + i * 1.45, q = Math.abs(z) / 5.8; return [z, 6 + 4.6 * (1 - Math.pow(q, 1.7))]; };
        for (let i = 0; i < 8; i++) { const [az, ay] = vp(i), [bz, by] = vp(i + 1); nel(V, [-9.7, ay, az], [19.6, ay, az], [19.6, by, bz], [-9.7, by, bz], [0, -1, 0]); for (const x of [-9.5, .2, 10, 19.4]) nel(0xcfc8b6, [x - .18, ay - .05, az], [x + .18, ay - .05, az], [x + .18, by - .05, bz], [x - .18, by - .05, bz], [0, -1, 0]); }
        // the triumphal arch before the choir
        s('z', 10, -5.8, 5.8, 10.8, [[0, 6, 0, 4.2, 2.8]], 0, .7);
        // Maltese crosses on the walls, the consecration cross in the choir
        for (const x of [-8.4, -2.8, 3.6]) { risti(P, x, 3.4, -5.8, 0, .42); risti(P, x, 3.4, 5.8, PI, .42); }
        for (const z of [-4.4, 4.4]) risti(P, 9.65, 3.6, z, -H2, .5, 0x1c1c22); risti(P, 16, 2.6, -5.8, 0, .36);
        // altar with the old painting of Anne and Mary, rail and candles
        K.pind(15.4, -4, 19.4, 4, .3); K.pind(14.7, -4, 15.4, 4, .15); nel(0xc9c2b2, [15.4, .3, -4], [19.6, .3, -4], [19.6, .3, 4], [15.4, .3, 4], [0, 1, 0]); nel(0xa8a293, [15.4, 0, -4], [15.4, .3, -4], [15.4, .3, 4], [15.4, 0, 4], [-1, 0, 0]); nel(0xb8b1a0, [14.7, .15, -4], [15.4, .15, -4], [15.4, .15, 4], [14.7, .15, 4], [0, 1, 0]);
        P.kast(0xf4f1e8, 17.8, .3, -1.4, 18.7, 1.35, 1.4); P.kast(0x8a2430, 17.76, .5, -.6, 17.82, 1.33, .6); P.kast(KULD, 17.73, .9, -.05, 17.76, 1.2, .05); P.kast(KULD, 17.73, 1.05, -.16, 17.76, 1.1, .16); tk(17.7, -1.5, 18.8, 1.5, 2);
        P.kast(PUU, 19.2, .3, -1.6, 19.45, 2.35, 1.6); P.kast(0x2c4a6e, 19.14, 1.45, -1.3, 19.2, 2.2, 1.3); for (const [z, c] of [[-.45, 0x8a2a24], [.45, 0x24507a]]) { P.kast(c, 19.1, 1.45, z - .28, 19.14, 1.9, z + .28); P.toru(0xe7c7a4, 19.1, 1.9, z, .12, .12, .24, 7); }
        for (const z of [-1.1, 1.1]) { P.toru(KULD, 18.2, 1.35, z, .09, .04, .3, 6); P.toru(0xfff2c8, 18.2, 1.65, z, .04, .04, .22, 5); P.toru(0xffd060, 18.2, 1.87, z, .04, 0, .12, 5); }
        // the dolomite pulpit on Saint Mark with his lion
        { const x = 8.6, z = -4.5, D = 0xbfb8a4; P.toru(D, x, 0, z, .42, .36, .25, 8); P.toru(0xa89f8a, x, .25, z, .26, .2, 1.1, 8); P.toru(D, x, 1.35, z, .17, .17, .3, 8); P.toru(D, x, 1.65, z, .35, .95, .5, 8, PI / 8); P.toru(D, x, 2.15, z, .95, .95, 1.05, 8, PI / 8); P.toru(0x9c937e, x, 3.2, z, 1.06, 1.06, .12, 8, PI / 8); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2 + PI / 8; P.toru(0x9c937e, x + Math.sin(a) * .93, 2.15, z + Math.cos(a) * .93, .07, .07, 1.05, 5); } P.kast(0xa89f8a, x - .55, .25, z + .25, x - .2, .65, z + .85); P.toru(0x8a806c, x - .37, .65, z + .82, .2, .14, .26, 8); K.ring(x, z, 1.05, 0, 4); }
        // organ on the wall over the arch of the tower
        P.kast(0xe8e2d0, -9.7, 5.4, -2.6, -8.7, 5.9, 2.6); for (let i = 0; i < 15; i++) { const z = -2.1 + i * .3, h = 1.2 + Math.abs(Math.sin(i * .9)) * 1.3; P.toru(0xc4ccd2, -9.2, 5.9, z, .09, .09, h, 6); } P.kast(KULD, -9.72, 5.3, -2.7, -8.66, 5.42, 2.7);
        // benches, hymn board, donation box
        const pk = []; for (let i = 0; i < 9; i++) for (const z of [-3.1, 3.1]) if (!(i > 6 && z < 0)) pk.push([-7.6 + i * 1.75, z, H2]); K.kobar('kirikupink', pk, { w: 3.6, col: 0x8a6238 });
        for (const [x, z] of [[-5.8, 2], [1.2, -2], [4.7, 3]]) K.iste(x, z, H2, { h: .45 });
        P.kast(0x2a1a10, 9.55, 2, 4.2, 9.62, 2.9, 4.8); P.kast(PUU, -8.9, 0, 4.9, -8.5, 1.05, 5.3); P.kast(KULD, -8.8, 1.05, 5, -8.6, 1.08, 5.2); tk(-8.9, 4.9, -8.5, 5.3, 1.2);
        // the door to the tower
        L.kaar(P, PUU, -14, 0, -4.6, 0, 1.3, 2.7, .04, .65);
        P.lopp(); K.valgus(-2, 7.5, 0, 0xfff0d4, 14, 26); K.valgus(15, 6, 0, 0xffe6bc, 9, 14); K.valgus(-14.5, 4, 0, 0xffdca8, 5, 10);
        K.uks(-18.9, 0, H2, { to: null, label: 'Mine välja', w: 1.9 });
        K.uks(-14, -4.6, 0, { to: 'torn', label: 'Mine torni', w: 1.2 });
        const opet = K.inimene({ x: 16.4, z: 2.6, y: .3, a: -H2 - .4, nimi: 'õpetaja Liis', pose: 'seisab', jutt: ['kantsel on dolomiidist, ära koputa', 'apostel Markus hoiab seda üleval', 'lõvi ta jalgade juures on väsinud', 'malta ristid on seintel ammust ajast', 'siin tohib vaikselt olla, proovi'], look: { top: 0x121214, hair: 0x8a5a2a, age: 46, female: 1 } });
        K.tegu({ id: 'lovi', x: 7.6, z: -3, r: 1.8, label: 'Otsi lõvi', fn: () => { G().say(G().P, 'seal ta on, Markuse jalgade juures', 2.4); if (!o.lovi) { o.lovi = 1; G().add(60, 'leidsid kantsli alt lõvi'); } } });
        K.tegu({ id: 'euro', x: -8.7, z: 4.2, r: 1.5, label: 'Pane euro karpi', fn: () => { const g = G(); if (!g.maksa?.(1)) return g.say(g.P, 'tasku on tühi', 2); heli(K, 'klirin'); g.say(g.P, K.pick(['katuse jaoks', 'kuke kullaks', 'võta, ära küsi']), 2); if (!o.euro) { o.euro = 1; g.add(70, 'toetasid vana kirikut'); } } });
        K.tegu({ id: 'laul', x: 0, z: 0, r: 1.8, label: 'Laula kaasa', fn: () => { heli(K, 'laul'); G().say(G().P, 'LAA LAA LAAA', 2.2); G().hiljem(2.4, () => G().say(opet, K.pick(['südamest, see loeb', 'võlv kannab hästi', 'järgmine salm jäta vahele']), 2.4)); } });
      } },
      torn: { h: 26, valis: true, auk: false, valgus: { taevas: 0xfff2dc, maa: 0x6a5a48 }, tee(K) {
        const L = LAAS_K, P = L.pliiats(K), Y = 14, o = K.o, V = K.mat(0xd8d2c2, { emissive: 0x1c1a16 });
        K.pind(-19.2, -4.8, -10.8, 4.8, Y);
        for (let i = 0; i < 16; i++) { const z = -4.9 + i * .6125; P.nel(i % 2 ? 0x8a6a48 : 0x7e6040, [-19.3, Y, z], [-10.7, Y, z], [-10.7, Y, z + .6125], [-19.3, Y, z + .6125], [0, 1, 0]); }
        for (const [ax, k, a, b, s] of [['x', -5.1, -19.6, -10.4, 1], ['x', 5.1, -19.6, -10.4, -1], ['z', -19.5, -4.9, 4.9, 1], ['z', -10.5, -4.9, 4.9, -1]]) L.sein(K, P, ax, k, a, b, Y + 5, { t: .6, y0: Y, m: V, serv: SERV, kylg: s, aken: [[(a + b) / 2, 2.2, Y + 1.05, Y + 2.9, 1.1]] });
        for (const x of [-17.5, -12.5]) P.kast(PUU, x - .15, Y + 4.4, -4.9, x + .15, Y + 4.7, 4.9); P.kast(PUU, -17.5, Y + 4.1, -.14, -12.5, Y + 4.4, .14);
        for (let i = 0; i < 9; i++) P.nel(i % 2 ? PUU : 0x5a3a22, [-19.3, Y + 5, -5.4 + i * 1.2], [-10.7, Y + 5, -5.4 + i * 1.2], [-10.7, Y + 5, -4.2 + i * 1.2], [-19.3, Y + 5, -4.2 + i * 1.2], [0, -1, 0]);
        P.kast(PUU, -19.2, Y, -.8, -19.1, Y + 1, .8);
        P.lopp();
        const kell = new T.Group(), osa = (geo, c, y) => { const q = K.mesh(geo, K.mat(c), 0, y, 0); kell.add(q); }; osa(new T.CylinderGeometry(.3, .75, 1.1, 10), 0x8a7038, -.9); osa(new T.CylinderGeometry(.82, .82, .14, 10), 0x6e582c, -1.45); osa(new T.CylinderGeometry(.08, .08, .5, 6), 0x3a3a3e, -.15); osa(new T.CylinderGeometry(.025, .025, 1.3, 5), 0xc8b184, -2.1); kell.position.set(-15, Y + 4.1, 0); K.g.add(kell); K.lahti(kell);
        let hoog = 0; K.tick((dt, t) => { hoog = Math.max(0, hoog - dt); kell.rotation.x = Math.sin(t * 3) * Math.min(1, hoog / 2) * .5; });
        K.ring(-15, 0, .4, Y, Y + 2);
        K.uks(-19.1, 0, H2, { to: 'kirik', label: 'Mine alla', w: 1.4, y: Y });
        K.tegu({ id: 'kell', x: -13.8, z: .2, y: Y, r: 1.7, label: 'Löö kella', fn: () => { hoog = 5; for (let i = 0; i < 3; i++) K.G.hiljem(i * 1.4, () => heli(K, 'trammikell', .8)); K.G.toast('BIMM... BAMM...', ''); if (!o.kell) { o.kell = 1; K.G.add(120, 'lõid Pühalepa kella'); K.G.hiljem(3, () => K.G.say(K.G.P, 'nüüd teab terve küla', 2.4)); } } });
        K.tegu({ id: 'vaade', x: -12.4, z: 2.6, y: Y, r: 1.8, label: 'Vaata aknast', fn: () => { K.G.say(K.G.P, K.pick(['metsa jätkub', 'saar on lapik küll', 'seal võiks olla meri', 'opel paistab väike']), 2.6); if (!o.vaade) { o.vaade = 1; K.G.add(80, 'ronisid torni'); } } });
      } },
      kabel: { h: 4, valgus: { taevas: 0xe8e4dc, maa: 0x5a544a }, tee(K) {
        const L = LAAS_K, P = L.pliiats(K), V = K.mat(0xe4e0d6, { emissive: 0x201e1a });
        K.pind(10.5, 19.3, 16.5, 25.5, 0); for (let i = 0; i < 6; i++) P.nel(i % 2 ? 0x8c877a : 0x7e7a70, [10.5 + i, 0, 19.5], [11.5 + i, 0, 19.5], [11.5 + i, 0, 25.5], [10.5 + i, 0, 25.5], [0, 1, 0]);
        L.sein(K, P, 'x', 19.25, 10.5, 16.5, 3.6, { t: .5, m: V, kylg: 1, aken: [[13.5, 1.3, 0, 2, .7]] }); L.sein(K, P, 'x', 25.75, 10.5, 16.5, 3.6, { t: .5, m: V, kylg: -1 }); L.sein(K, P, 'z', 10.25, 19.5, 25.5, 3.6, { t: .5, m: V, kylg: 1 }); L.sein(K, P, 'z', 16.75, 19.5, 25.5, 3.6, { t: .5, m: V, kylg: -1 });
        P.nel(V, [10.5, 3.6, 19.5], [16.5, 3.6, 19.5], [16.5, 3.6, 25.5], [10.5, 3.6, 25.5], [0, -1, 0]);
        L.kaar(P, PUU, 13.5, 0, 19.5, 0, 1.2, 2.6, .03, .65);
        K.takista(12.8, -1, 19, 14.2, 3.6, 19.5);
        // the stone coffin on its step, a candle, a cross on the far wall
        P.kast(0x6e6a60, 12.3, 0, 22.3, 14.7, .2, 24.5); P.kast(0x4a4e50, 12.7, .2, 22.7, 14.3, .9, 24.1); P.kast(0x5c6062, 12.6, .9, 22.6, 14.4, 1.05, 24.2); P.kast(KULD, 13.45, 1.05, 22.9, 13.55, 1.07, 23.9); P.kast(KULD, 13.2, 1.05, 23.55, 13.8, 1.07, 23.65); K.takista(12.3, -1, 22.3, 14.7, 1.2, 24.5);
        risti(P, 13.5, 2.3, 25.5, PI, .5, 0x1c1c22);
        P.toru(0x3a3a3e, 15.6, 0, 24.6, .12, .05, 1.1, 6); P.toru(0xf4eede, 15.6, 1.1, 24.6, .05, .05, .24, 6);
        P.lopp(); const leek = new T.Mesh(new T.ConeGeometry(.035, .12, 5), new T.MeshBasicMaterial({ color: 0xffd060 })); leek.position.set(15.6, 1.4, 24.6); leek.visible = !!K.o.kuunal; K.g.add(leek); K.lahti(leek);
        K.valgus(13.5, 3, 22, 0xffe2b0, 6, 9);
        K.uks(13.5, 19.5, 0, { to: null, label: 'Mine välja', w: 1.3 });
        K.tegu({ id: 'kuunal', x: 15.2, z: 23.6, r: 1.6, label: 'Süüta küünal', fn: () => { leek.visible = true; K.o.kuunal = 1; K.G.say(K.G.P, 'puhaku rahus', 2.4); if (!K.o.p) { K.o.p = 1; K.G.add(30, 'süütasid kabelis küünla'); } } });
      } }
    }, tapp: []
  });
}
