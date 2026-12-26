// Rõngu Mihkli kirik: sandy neo-Gothic church with rusty roofs, tall west tower with corner pinnacles and a silver spire, round-windowed wings beside it, wide cross arm and many-sided east end, inside a timber vault and green pews. Frame: nave along z, west end +z, +x south.
{
  const PI = Math.PI, H2 = PI / 2, X = 90219.1, Z = 141057.4, A = -1.382;
  const kere = (TK, P, lahe) => {
    const W = lahe ? TK.krohv(0xd9c498) : 0xd0bc90, R = lahe ? TK.plekk(0xa87060) : 0x946456, VA = 0xece2c8, HB = 0xc4ced6;
    TK.kere(P, W, -7.1, -4.8, 7.1, 12.8, -4, 9); TK.katus(P, R, -7.1, -6, 7.1, 12.8, 9, 7.4, { viil: W });
    TK.kere(P, W, -11, -24, 11, -4.8, -4, 9); TK.katus(P, R, -11, -24, 11, -4.8, 9, 7.4, { viil: W });
    TK.katus(P, R, -11.3, -19, 11.3, -10, 9, 6.4, { viil: W, risti: 1, liig: .3 });
    P.toru(W, 0, -4, -24.2, 4.6, 4.6, 11, 8, PI / 8); P.toru(R, 0, 7, -24.2, 5, .1, 4.2, 8, PI / 8);
    for (const s of [-1, 1]) { P.toru(W, s * 6.1, -4, 14.2, 3.9, 3.9, 12, 8, PI / 8); P.toru(R, s * 6.1, 8, 14.2, 4.2, .1, 3.4, 8, PI / 8); }
    TK.kere(P, W, -3.2, 12.2, 3.2, 18.6, -4, 24); TK.kere(P, W, -2.9, 12.5, 2.9, 18.3, 24, 28);
    P.toru(HB, 0, 28, 15.4, 3.9, .08, 16, 8, PI / 8);
    for (const x of [-2.9, 2.9]) for (const z of [12.5, 18.3]) { P.toru(W, x, 27, z, .42, .42, 2.4, 6); P.toru(HB, x, 29.4, z, .48, 0, 2.6, 6); }
    if (!lahe) return;
    P.toru(0xc9a03a, 0, 43.6, 15.4, .3, .3, .4, 6); TK.rist(P, 0, 43.9, 15.4, 1.4);
    for (const [y, o] of [[9, .2], [17.2, .15], [23.8, .25], [27.8, .15]]) { const e = y > 24 ? 2.9 : 3.2; P.kast(VA, -e - o, y, 15.4 - e - o, e + o, y + .25, 15.4 + e + o); }
    for (const [a, x, z, e] of [[0, 0, 15.4, 2.9], [H2, 0, 15.4, 2.9], [-H2, 0, 15.4, 2.9], [PI, 0, 15.4, 2.9]]) for (const i of [-.8, .8]) TK.aken(P, x + Math.sin(a) * e + i * Math.cos(a), 24.5, z + Math.cos(a) * e - i * Math.sin(a), a, .9, 3, { u: TK.C.luuk, raam: VA });
    for (const i of [-.75, .75]) { TK.aken(P, i, 18.6, 18.6, 0, .95, 3.8, { u: TK.C.luuk, raam: VA }); TK.aken(P, i, 11.4, 18.6, 0, .9, 3.6, { raam: VA }); }
    TK.kuju(P, VA, null, 0, 6.3, 18.6, 0, 1.8, 1.8, .03, 0); TK.kuju(P, TK.MA(), TK.C.ros, 0, 6.45, 18.6, 0, 1.5, 1.5, .07, 0);
    for (const s of [-1, 1]) {
      for (const k of [-1, 0, 1]) { const a = k * PI / 4, x = s * 6.1 + Math.sin(a) * 3.6, z = 14.2 + Math.cos(a) * 3.6; TK.aken(P, x, 5.2, z, a, .8, 1.9, { gooti: 0, raam: VA }); TK.aken(P, x, 1.3, z, a, .6, 1.5, { gooti: 0, raam: VA }); }
      for (const z of [-1.4, 4.4, 9.4]) TK.aken(P, s * 7.1, 2.2, z, s * H2, 1.4, 5.4, { raam: VA });
      for (const [z, y, h] of [[-14.5, 2.4, 8], [-16.6, 2.4, 6], [-12.4, 2.4, 6], [-21.5, 2.2, 5.2], [-7.4, 2.2, 5.2]]) TK.aken(P, s * 11, y, z, s * H2, 1.2, h, { raam: VA });
    }
    TK.kere(P, W, -13.4, -23, -11, -18.5, -4, 3.4); P.nel(R, [-13.7, 3.3, -23.3], [-13.7, 3.3, -18.2], [-11, 5.6, -18.2], [-11, 5.6, -23.3]); P.kolm(W, [-13.4, 3.4, -18.5], [-11, 3.4, -18.5], [-11, 5.4, -18.5]); P.kolm(W, [-11, 3.4, -23], [-13.4, 3.4, -23], [-11, 5.4, -23]);
  };
  Koht({
    id: 'rongu_kirik', nimi: 'Rõngu kirik', x: X, z: Z, a: A, r: 45, kaugus: 800, etak: [381535], takso: [90139, 141039, 1.16],
    valis(K) {
      const TK = TartuKirik; TK.pildid(K); const P = TK.Pliiats(K), maa = TK.koht(X, Z, A); kere(TK, P, 1);
      K.takista(-7.1, -5, -4.8, 7.1, 12, 12.8); K.takista(-11, -5, -24, 11, 12, -4.8); K.takista(-13.4, -5, -23, -11, 5, -18.5); K.takista(-4, -5, -28.4, 4, 9, -24); for (const s of [-1, 1]) K.takista(s * 6.1 - 3.5, -5, 11, s * 6.1 + 3.5, 10, 17.6); K.takista(-3.2, -5, 12.2, 3.2, 20, 18.6);
      const y = TK.aste(K, P, maa, 0, 18.65, 0, 3);
      TK.kuju(P, 0xece2c8, null, 0, y, 18.6, 0, 3, 4.6, .04); TK.kuju(P, 0xb8a47c, null, 0, y, 18.6, 0, 2.5, 4.2, .06); TK.kuju(P, TK.MA(), TK.C.uks, 0, y, 18.6, 0, 2, 3.6, .09); P.lopp(); TK.oo(K);
      K.uks(0, 18.8, 0, { to: 'kirik', label: 'Astu kirikusse', w: 2.2, y });
      const taat = K.inimene({ x: 4.5, z: 22, a: -.4, y: maa(4.5, 22), nimi: 'kellamees Ants', jutt: ['torni näeb Valga maanteelt', 'neli väikest tippu ja üks suur', 'katus roostetab väärikalt', 'kirik on põlenud ja jälle püsti', 'opel pargi maantee poole'], look: { top: 0x26303a, hair: 0x8a8a8a, age: 63 } });
      TK.tegu(K, 'tipud', -5, 23, 'Loe tornitippe', () => { K.G.say(K.G.P, K.pick(['neli pluss üks', 'viis. vist', 'kael on kange']), 2.2); TK.punkt(K, 'tp', 30, 'lugesid tipud üle'); TK.hiljem(K, 2.3, () => K.G.say(taat, 'viis jah, hinne ka viis', 2.4)); }, 1.8, maa(-5, 23));
    },
    kauge(K) { World.ground(X, Z); const TK = TartuKirik, P = TK.Pliiats(K); kere(TK, P, 0); P.lopp(); },
    sees: {
      kirik: { h: 14, valgus: { taevas: 0xfff2dc, maa: 0x80705c }, tee(K) {
        const TK = TartuKirik; TK.pildid(K); TK.MA().emissiveIntensity = .5; const P = TK.Pliiats(K);
        TK.saal(K, P, { w: 7, z0: -22, z1: 12.4, h: 8, kaar: 3.4, lagi: 'puit', lagiv: 0x9a7650, ribi: 0x4e3424, sein: 0xeee4c8, porand: 0x7a5a3c, pink: 0x5f8a62, aknad: [-18, -12, -6, 0, 6], u: TK.C.vit, rodu: [-1, 1], rc: 0x8a9a86, orel: 1, orelc: 0x8a6a46, altar: 0x5a3c28, kantsel: 0x6a4a30, ks: -1, tuled: [-13, -5, 3] });
        const opet = K.inimene({ x: -2.2, z: -17.8, a: .2, y: 0, nimi: 'õpetaja Riina', jutt: ['altaril on Kolgata, aastast 1901', 'kirik põles, seinad jäid püsti', 'klaasid toodi Riiast', 'kell on Tartus valatud', 'istu roheliselt pingilt teisele'], look: { top: 0x121214, hair: 0xc8a060, age: 46, female: 1 } });
        K.inimene({ x: 2.2, z: -3.4, a: PI, pose: 'istub', nimi: 'onu Vello', jutt: ['lagi nagu laeva põhi', 'kummuli paat, ütlen ma', 'Torja istus siin ja pink nagises', 'vaikus on siin tasuta'], look: { top: 0x5a4a32, hair: 0x9a9a9a, glasses: 1, age: 72 } });
        TK.tegu(K, 'klaas', 3.6, -11, 'Seisa värvilises valguses', () => { K.G.say(K.G.P, K.pick(['nina läks punaseks', 'olen nagu vitraaž', 'soe tunne']), 2.4); TK.punkt(K, 'vl', 40, 'seisid vitraaži valguses'); }, 1.6);
        TK.tegu(K, 'altar', 0, -18.4, 'Vaata altarimaali', () => { K.G.say(K.G.P, 'vaatan kaua', 2); TK.punkt(K, 'al', 50, 'vaatasid altarimaali'); TK.hiljem(K, 2.2, () => K.G.say(opet, 'võta aega, tema ootab', 2.6)); }, 1.6, .2);
        TK.kell(K, 5.6, 11, ['BOMM... BOMM...', 'kogu Rõngu kuuleb', 'koer vastas maantee äärest'], 150);
        TK.kuunal(K, P, 4.8, -16.8, ['Kerbi mütsi eest', 'et tee koju oleks sile', 'poiste eest, kõigi eest']);
        TK.karp(K, P, -4.2, 9.6, ['katuse rooste vastu', 'viimane münt, võta']);
        TK.orel(K, 0, 6.4, 0, opet, ['vana orel, kindel hääl', 'pingid värisesid', 'sellest jätkub nädalaks']);
        P.lopp();
      } }
    }, tapp: []
  });
}
