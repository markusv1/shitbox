// Narva Orthodox church of the Narva icon of the Mother of God: red brick below, pale wood above, green roofs, golden onion domes; inside the icon wall and candles. Frame: +z out of the side with the door, the tall part with the big dome on the -x end.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, OX = 196114, OZ = -2563, A = 17 * PI / 180;
  const TE = 0xa85a3c, PU = 0xe9d8a8, RA = 0xf8f4e6, KA = 0x3f6a5c, KL = 0x35485c, US = 0x5a3020;
  const rist = (P, m, x, y, z, h) => { P.kast(m, x - .06, y, z - .05, x + .06, y + h, z + .05); P.kast(m, x - h * .25, y + h * .66, z - .045, x + h * .25, y + h * .76, z + .045); P.kast(m, x - h * .16, y + h * .3, z - .04, x + h * .16, y + h * .37, z + .04); };
  const sibul = (K, P, x, y, z, r, kuld) => { P.toru(PU, x, y, z, r * .62, r * .62, r * 1.1, 8); const g = new T.LatheGeometry([[r * .62, 0], [r, r * .45], [r * 1.02, r * .8], [r * .78, r * 1.25], [r * .35, r * 1.65], [r * .08, r * 2], [0, r * 2.15]].map(q => new T.Vector2(...q)), 12); K.mesh(g, kuld, x, y + r * 1.1, z); rist(P, kuld, x, y + r * 3.15, z, r * 1.3); };
  const kuld = K => K.mat(0xf2c238, { emissive: 0x4a3404 });
  const kirik = (K, P, lahe) => {
    const ku = kuld(K);
    P.plokk(TE, -11.8, -.3, -8.5, -4, 3.6, 5.6); P.plokk(PU, -11.6, 3.6, -8.3, -4.2, 8.4, 5.4); P.toru(KA, -7.9, 8.4, -1.45, 7.4, 2.2, 2.6, 4, PI / 4); P.plokk(PU, -9.9, 9.6, -3.45, -5.9, 12.2, .55); P.toru(KA, -7.9, 12.2, -1.45, 3, 1.3, 1.1, 8); sibul(K, P, -7.9, 13.1, -1.45, 1.7, ku);
    P.plokk(TE, -4, -.3, -4.8, 13.3, 3, 4); P.plokk(PU, -4.05, 3, -4.7, 13.15, 5.6, 3.9); P.viil(KA, PU, -4.2, -4.7, 13.15, 3.9, 5.6, 8, 'x', .25); P.toru(PU, 10.5, 6.8, -.4, 1.1, 1.1, 2.2, 8); P.toru(KA, 10.5, 9, -.4, 1.35, .6, .6, 8); sibul(K, P, 10.5, 9.5, -.4, .75, ku);
    if (!lahe) return;
    const aken = (x, y, z, a, w, h) => { P.kaar(RA, x, y - .15, z, a, w + .32, h + .34, .04); P.kaar(KL, x, y, z, a, w, h, .08); P.ruut(RA, x, y, z, a, .07, h - .1, .1); };
    for (const x of [-10, -6]) { aken(x, 1.1, 5.6, 0, .9, 1.6); aken(x, 4.6, 5.4, 0, 1, 2.6); aken(x, 4.6, -8.3, PI, 1, 2.6); aken(x, 1.1, -8.5, PI, .9, 1.6); }
    for (const z of [-5.6, -1.45, 2.7]) { aken(-11.6, 4.6, z, -H2, 1, 2.6); aken(-11.8, 1.1, z, -H2, .9, 1.6); }
    for (const x of [-2, 1, 9, 12]) { aken(x, 3.5, 3.9, 0, .8, 1.7); aken(x, .9, 4, 0, .8, 1.4); }
    for (const x of [-1, 3, 7, 11]) aken(x, 2.4, -4.7, PI, .9, 2.4);
    aken(13.15, 3, -.4, H2, 1.2, 2.3);
    for (const [a, x, z] of [[0, -7.9, .55], [PI, -7.9, -3.45], [H2, -5.9, -1.45], [-H2, -9.9, -1.45]]) aken(x, 10.3, z, a, .7, 1.4);
    for (const [y, m] of [[3.55, RA], [8.3, RA]]) P.plokk(m, -11.85, y, -8.55, -3.95, y + .18, 5.65);
    for (const x of [3.6, 7.2]) P.plokk(RA, x - .14, -.3, 6, x + .14, 3, 6.28); P.viil(KA, PU, 3.4, 4, 7.4, 6.4, 3, 4.6); P.lagi(PU, 3.4, 4, 7.4, 6.4, 3); sibul(K, P, 5.4, 4.4, 6.2, .34, ku);
    P.kaar(RA, 5.4, 0, 4, 0, 2.2, 2.85, .05); P.kaar(US, 5.4, .02, 4, 0, 1.7, 2.6, .09); P.ruut(0xc9a03a, 5.4, .02, 4, 0, .05, 2.4, .11);
    P.ruut(0xc9a03a, 2.9, 1.9, 4, 0, .75, .95, .05); P.ruut(0x7a2a30, 2.9, 1.98, 4, 0, .6, .78, .07); P.ruut(0xe2b896, 2.9, 2.36, 4, 0, .2, .24, .09);
  };
  Koht({
    id: 'narva_puhakuju', nimi: 'Narva pühakuju kirik', x: OX, z: OZ, a: A, r: 20, kaugus: 700, etak: [5139530], takso: [196131, -2540, H2],
    valis(K) {
      const P = IDAN.pen(K); kirik(K, P, 1); P.porand(0xa89c88, 4, 4, 6.8, 9, .05); P.lopp();
      K.takista(-11.8, -2, -8.5, -4, 12, 5.6); K.takista(-4, -2, -4.8, 13.3, 8, 4); for (const x of [3.6, 7.2]) K.takista(x - .14, -1, 6, x + .14, 3, 6.28); K.pind(3.6, 3.8, 7.2, 9, .06);
      K.uks(5.4, 4, 0, { to: 'kirik', label: 'Astu kirikusse', w: 1.7 });
    },
    kauge(K) { World.ground(OX, OZ); const P = IDAN.pen(K); kirik(K, P, 0); P.lopp(); },
    sees: {
      kirik: { h: 7, valgus: { taevas: 0xfff0d8, maa: 0x8a7260 }, tee(K) {
        const P = IDAN.pen(K), G = () => K.G, o = K.o, utle = (t, s = 2.4) => G()?.say(G().P, t, s), ku = kuld(K), X0 = -3.5, X1 = 12.8, Z0 = -4.4, Z1 = 3.5;
        IDAN.tuba(K, P, X0, Z0, X1, Z1, 6, { sein: 0xf2e6c4, porand: [0x9a7248, 0x8d6840], sokkel: 0x8a4a34, lagi: 0x3a5a86 });
        P.porand(0x8f2e2c, 1, -.9, X1 - 2.6, .5, .012);
        for (const x of [-1.5, 2, 5.5, 9]) { P.kaar(0x9ac0dc, x, 2.2, Z0, 0, .8, 2.2, .04); P.kaar(ku, x, 2, Z1, PI, .9, 1.2, .03); P.kaar(0x7a2a30, x, 2.08, Z1, PI, .7, 1.02, .06); P.ruut(0xe2b896, x, 2.6, Z1, PI, .22, .28, .08); }
        for (let i = 0; i < 40; i++) P.ruut(ku, X0 + .5 + (i * 4.7 % 15), 5.99, 0, 0, .001, .001);
        P.kaar(US, 5.4, 0, Z1, PI, 1.7, 2.6, .04);
        const x = 10.8; P.plokk(0x8a5a2a, x, 0, Z0, x + .2, 3.6, -1.1); P.plokk(0x8a5a2a, x, 0, .3, x + .2, 3.6, Z1); P.plokk(ku, x - .04, 3.5, Z0, x + .24, 3.75, Z1); P.sein(ku, x, -1.1, x, .3, 2.9, 3.5);
        P.kaar(ku, x, 0, -.4, -H2, 1.4, 2.9, .02); P.ruut(0x6a4420, x, .02, -.4, -H2, .05, 2.6, .04); for (const z of [-.75, -.05]) P.kaar(0x7a2a30, x, 1.4, z, -H2, .4, .75, .05);
        for (const [z, c] of [[-3.6, 0x2a4a7a], [-2.6, 0x7a2a30], [-1.6, 0x3a6a4a], [.9, 0x7a2a30], [1.9, 0x2a4a7a], [2.9, 0x5a3a6a]]) for (const y of [.9, 2.25]) { P.kaar(ku, x, y - .08, z, -H2, .8, 1.16, .03); P.kaar(c, x, y, z, -H2, .64, .98, .06); P.ruut(0xe2b896, x, y + .5, z, -H2, .17, .22, .08); P.ruut(ku, x, y + .72, z, -H2, .28, .07, .08); }
        rist(P, ku, x + .1, 3.75, -.4, 1.2); K.takista(x - .1, 0, Z0, X1, 4, Z1);
        const sx = 7.6; P.plokk(0x8a5a2a, sx, 0, -3.6, sx + .6, 1.1, -2.6); P.ruut(ku, sx, 1.1, -3.1, -H2, .8, 1.05, .0); P.ruut(0x2a3a6a, sx, 1.18, -3.1, -H2, .62, .88, .02); P.ruut(0xe2b896, sx, 1.62, -3.1, -H2, .2, .26, .04); P.ruut(0xe2b896, sx, 1.42, -2.94, -H2, .12, .15, .05); K.takista(sx - .05, 0, -3.65, sx + .65, 2.2, -2.55);
        for (const z of [2.2, -2.2]) { const cx = 9.2; P.toru(ku, cx, 0, z, .12, .05, 1, 6); P.toru(ku, cx, 1, z, .1, .42, .14, 10); for (let i = 0; i < 9; i++) { const a = i * 2.4, r = .06 + i % 3 * .11; P.toru(0xe8c878, cx + Math.sin(a) * r, 1.14, z + Math.cos(a) * r, .014, .014, .2 + i % 4 * .03, 4); } K.ring(cx, z, .45, 0, 1.6); }
        P.toru(ku, 4, 5.2, -.4, .03, .03, .8, 4); P.toru(ku, 4, 4.5, -.4, .15, .7, .3, 10); P.toru(ku, 4, 4.8, -.4, .7, .1, .4, 10); for (let i = 0; i < 8; i++) P.toru(0xfff2c8, 4 + Math.sin(i * .785) * .66, 4.8, -.4 + Math.cos(i * .785) * .66, .04, 0, .25, 5);
        for (const bx of [-1, 3]) { K.asi('pink', bx, 2.9, PI); K.iste(bx, 2.9, PI, { h: .46 }); }
        P.lopp(); K.valgus(4, 4.4, -.4, 0xffd8a0, 10, 18); K.valgus(9, 2.4, 0, 0xffc880, 6, 9); K.valgus(-1, 4, 0, 0xfff0d4, 6, 12);
        const flame = K.mesh(new T.ConeGeometry(.035, .1, 5), K.mat(0xffcf60, { emissive: 0xffa030 }), 9.2, 1.46, 2.2); K.lahti(flame); flame.visible = !!o.kyynal;
        const baba = K.inimene({ x: -1.4, z: -3, a: .9, nimi: 'küünlamüüja Niina', look: { top: 0x3a3a5a, hair: 0xd8d4cc, age: 70 }, jutt: ['küünal üks euro', 'peas müts maha, poiss', 'see ikoon on linna oma', 'tasa, siin kuuleb hästi'] });
        K.tegu({ id: 'kyynal', x: 8.3, z: 2.2, r: 1.4, label: () => o.kyynal ? 'Vaata küünalt' : 'Süüta küünal (1 €)', fn: () => { if (o.kyynal) return utle('minu oma on kõige sirgem'); const g = G(); if (!g?.maksa?.(1)) return utle('euro on puudu'); o.kyynal = 1; flame.visible = true; g.fx?.('pick'); utle('sõprade terviseks'); g.add(30, 'süütasid küünla'); g.hiljem(2.2, () => g.say(baba, 'nii ongi õige', 2.2)); } });
        K.tegu({ id: 'ikoon', x: 6.6, z: -2.7, r: 1.4, label: 'Vaata ikooni', fn: () => { utle(K.pick(['kuld läigib kõvasti', 'ta vaatab otse hinge', 'käitun nüüd paremini'])); G()?.fx?.('choir'); } });
        K.uks(5.4, Z1, PI, { to: null, label: 'Mine välja', w: 1.7 });
      } }
    }
  });
}
