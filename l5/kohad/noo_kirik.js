// Nõo Püha Laurentsiuse kirik: old defensive brick church, plastered white, orange tile roofs, tall narrow chancel, wooden turret over the west gable, red brick gate, inside three aisles under ribbed vaults. Frame: nave along z, west end +z, +x south.
{
  const PI = Math.PI, H2 = PI / 2, X = 106695, Z = 125549.2, A = -1.49;
  const kere = (TK, P, lahe, maa) => {
    const W = lahe ? TK.krohv(0xebe7da) : 0xe4e0d2, R = lahe ? TK.plekk(0xd9723a) : 0xc4642e, PL = 0x8e867c, PU = 0x857a6e, TK2 = 0x848a90, TE = 0xa4523a;
    TK.kere(P, W, -8.8, -5.7, 8.8, 16.6, -3, 9.5); TK.katus(P, R, -8.8, -5.7, 8.8, 16.6, 9.5, 9.5, { viil: W, para: [W, W] });
    TK.kere(P, W, -6.8, -17, 7, -5.7, -3, 8.5); TK.katus(P, R, -6.8, -17, 7, -5.7, 8.5, 7.5, { viil: W, para: [W, null] });
    TK.kere(P, W, -11.7, -10, -8.8, -3.8, -3, 3.6); P.nel(R, [-12, 3.5, -10.2], [-12, 3.5, -3.6], [-8.8, 5.6, -3.6], [-8.8, 5.6, -10.2]); P.kolm(W, [-11.7, 3.6, -3.8], [-8.8, 3.6, -3.8], [-8.8, 5.4, -3.8]); P.kolm(W, [-8.8, 3.6, -10], [-11.7, 3.6, -10], [-8.8, 5.4, -10]);
    P.toru(PU, 0, 16, 13.6, 2.3, 2.3, 7.6, 8, PI / 8); P.toru(TK2, 0, 23.6, 13.6, 2.75, 1.6, 1.2, 8, PI / 8); P.toru(TK2, 0, 24.8, 13.6, 1.6, .08, 7.4, 8, PI / 8);
    if (!lahe) return;
    TK.rist(P, 0, 32.1, 13.6, 1.3); TK.rist(P, 0, 17, -17.45, 1.1);
    for (const a of [0, H2, PI, -H2]) TK.aken(P, Math.sin(a) * 2.13, 20.6, 13.6 + Math.cos(a) * 2.13, a, .8, 2, { u: TK.C.luuk, raam: PU });
    for (const s of [-1, 1]) { for (const z of [-2.2, 3.6, 9.4]) TK.aken(P, s > 0 ? 8.8 : -8.8, 2.8, z, s * H2, 1.3, 4.8, {}); for (const z of [-5.7, 16.6]) P.kast(W, s * 8.8 - .45, -3, z - .45, s * 8.8 + .45, 6.5, z + .45); }
    P.kast(PL, -8.95, -3, -5.85, 8.95, .7, 16.75); for (const z of [-13.6, -9]) TK.aken(P, 7, 2.6, z, H2, 1.2, 4.6); TK.aken(P, -6.8, 2.6, -13.6, -H2, 1.2, 4.6);
    TK.aken(P, .1, 2.4, -17, PI, 1.7, 5); for (const x of [-4, 4.2]) TK.aken(P, x, 2.8, -17, PI, 1, 4);
    for (const x of [-4.8, 4.8]) TK.aken(P, x, 3, 16.6, 0, 1.2, 4.4);
    for (const [x, h] of [[-3.6, 3.2], [-1.8, 4.6], [0, 5.6], [1.8, 4.6], [3.6, 3.2]]) { TK.kuju(P, 0xc6bfae, null, x, 10.6, 16.6, 0, .9, h, .06, 1); }
  };
  const varav = (K, TK, P, maa) => { const TE = TK.krohv(0xa9543a), R = TK.plekk(0xc4642e); for (const x of [-2.2, 2.2]) { const g = maa(x, 24); TK.kere(P, TE, x - .55, 23.5, x + .55, 24.5, g - .5, g + 3.2); P.toru(R, x, g + 3.2, 24, .9, 0, .9, 4, PI / 4); K.takista(x - .55, g - 1, 23.5, x + .55, g + 3.2, 24.5); } const g = maa(0, 24); P.kast(TE, -1.65, g + 2.7, 23.75, 1.65, g + 3.2, 24.25); TK.rist(P, 0, g + 3.2, 24, .8); };
  Koht({
    id: 'noo_kirik', nimi: 'Nõo kirik', x: X, z: Z, a: A, r: 45, kaugus: 600, etak: [671290], takso: [106652, 125582, 2.2],
    valis(K) {
      const TK = TartuKirik; TK.pildid(K); const P = TK.Pliiats(K), maa = TK.koht(X, Z, A); kere(TK, P, 1, maa); varav(K, TK, P, maa);
      K.takista(-8.8, -4, -5.7, 8.8, 12, 16.6); K.takista(-6.8, -4, -17, 7, 12, -5.7); K.takista(-11.7, -4, -10, -8.8, 5, -3.8);
      const y = TK.aste(K, P, maa, 0, 16.75, 0, 3);
      TK.kuju(P, 0xc6bfae, null, 0, y, 16.6, 0, 3.2, 4.4, .18); TK.kuju(P, 0xa9543a, null, 0, y, 16.6, 0, 2.6, 4, .2); TK.kuju(P, TK.MA(), TK.C.uks, 0, y, 16.6, 0, 2.1, 3.5, .22); P.lopp(); TK.oo(K);
      K.uks(0, 17, 0, { to: 'kirik', label: 'Astu kirikusse', w: 2.2, y });
      const taat = K.inimene({ x: 4, z: 20, a: -.3, y: maa(4, 20), nimi: 'kirikuvanem Jaan', jutt: ['13. sajandist, meie oleme noored', 'müürid on paksud, ära proovi', 'torn on puust, ära suitseta', 'Nõo on väike, kirik on suur', 'uks käib raskelt, lükka kõvemini'], look: { top: 0x4a3a2a, hair: 0xb8b0a0, age: 70 } });
      TK.tegu(K, 'sein', -4.5, 18.4, 'Koputa müüri', () => { K.G.say(K.G.P, K.pick(['paks mis paks', 'käsi sai haiget', 'kostab nagu kartulikott']), 2.2); TK.punkt(K, 'mr', 30, 'koputasid vana müüri'); TK.hiljem(K, 2.3, () => K.G.say(taat, '700 aastat vastu pidanud', 2.4)); }, 1.6, maa(-4.5, 18.4));
    },
    kauge(K) { World.ground(X, Z); const TK = TartuKirik, P = TK.Pliiats(K); kere(TK, P, 0); P.lopp(); },
    sees: {
      kirik: { h: 12, valgus: { taevas: 0xfff6e8, maa: 0x8a8076 }, tee(K) {
        const TK = TartuKirik; TK.pildid(K); TK.MA().emissiveIntensity = .5; const P = TK.Pliiats(K);
        TK.saal(K, P, { w: 7.8, z0: -16.4, z1: 16.2, h: 6.6, kaar: 3.6, lagi: 'volv', ribi: 0xc9a488, sein: 0xf1eee4, porand: 0x8a6c4c, kivi: 1, pink: 0xb8a684, aknad: [-13, -8, -2.5, 3, 8.5, 13], orel: 1, orelc: 0x5a4028, rc: 0x8e948c, altar: 0x8a6a46, kantsel: 0x3a2a20, ks: -1, sambad: [-3.7, 3.7], sz: [-5.5, .8, 7.1], lai: 2.2, tuled: [-3, 6] });
        for (const [x, c] of [[-2.55, 0x8a7a5a], [-2.05, 0x6a6a52], [2.05, 0x7a5a4a], [2.55, 0x5a6a72]]) { P.kast(0x8a6a46, x - .22, .2, -16.4, x + .22, 1.5, -16); P.toru(c, x, 1.5, -16.2, .2, .13, .95, 7); P.toru(0xd8b890, x, 2.45, -16.2, .12, .09, .28, 7); }
        const opet = K.inimene({ x: -2, z: -12.2, a: .3, y: 0, nimi: 'õpetaja Toomas', jutt: ['võlvid on päris keskaegsed', 'apostleid on altaril neli, ülejäänud puhkavad', 'kolm löövi, igale sõbrale pool', 'räägi vaikselt, võlv kordab', 'orel mängib pühapäeval, sina kuulad'], look: { top: 0x121214, hair: 0x4a3a2a, glasses: 1, age: 48 } });
        K.inimene({ x: 1.7, z: 5, a: PI, pose: 'istub', nimi: 'memm Aino', jutt: ['samba taga võib tukkuda', 'su emale ma ei räägi', 'külm põrand, soe süda', 'ma käin siin lapsest peale'], look: { top: 0x3a5a4a, hair: 0xd8d8d8, age: 83, female: 1 } });
        TK.tegu(K, 'kaja', 0, 2, 'Hüüa võlvi alla', () => { const g = K.G; g.say(g.P, 'HALLOOO', 1.4); for (const [s, t] of [[1.4, 'halloo...'], [2.4, 'alloo...'], [3.3, 'loo...']]) TK.hiljem(K, s, () => g.toast(t)); TK.hiljem(K, 4.2, () => g.say(opet, 'kirik vastab viisakalt', 2.4)); TK.punkt(K, 'kj', 60, 'proovisid võlvi kaja'); }, 1.6);
        TK.tegu(K, 'apostlid', 2.4, -12.6, 'Loe apostleid', () => { K.G.say(K.G.P, K.pick(['neli. kaheksa on puudu', 'ikka neli', 'meid on rohkem']), 2.4); TK.punkt(K, 'ap', 40, 'lugesid apostlid üle'); }, 1.5);
        TK.kuunal(K, P, 6, -11.5, ['Kaku maksa eest', 'et Boge ei magaks sisse', 'poiste tervise peale']);
        TK.karp(K, P, -5.6, 12, ['võlvide heaks', 'väike raha, suur maja']);
        TK.orel(K, 0, 11, 0, opet, ['võlv hoidis heli kaua', 'vana lugu, hea lugu', 'nüüd võid edasi minna']);
        P.lopp();
      } }
    }, tapp: []
  });
}
