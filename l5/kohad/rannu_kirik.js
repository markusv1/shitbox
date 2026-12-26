// Rannu Martini kirik in Neemisküla by Lake Võrtsjärv: low whitewashed walls under a steep brown-red roof, a half-timbered east gable, a white turret with a dark red spire, fieldstone wall, inside a dark board ceiling, grey-blue galleries. Frame: nave along z, west end +z, +x south.
{
  const PI = Math.PI, H2 = PI / 2, X = 85696.5, Z = 124700.7, A = -1.41;
  const kere = (TK, P, lahe) => {
    const W = lahe ? TK.krohv(0xf0eee6) : 0xe6e4da, R = lahe ? TK.plekk(0x84463a) : 0x744034, TU = 0x3e2a20, SP = 0x7a2e28;
    TK.kere(P, W, -8.5, -4, 8.5, 14, -3, 6); TK.katus(P, R, -8.5, -4, 8.5, 14, 6, 10, { viil: W, liig: .5 });
    TK.kere(P, W, -6, -13, 6, -4, -3, 5.6); TK.katus(P, R, -6, -13, 6, -4, 5.6, 7.4, { viil: W, liig: .4 });
    TK.kere(P, W, -2.3, 9.2, 2.3, 13.8, 10, 22);
    P.toru(SP, 0, 22, 11.5, 3.5, 2.1, 1.3, 8, PI / 8); P.toru(W, 0, 23.3, 11.5, 1.7, 1.7, 2.6, 8, PI / 8); P.toru(SP, 0, 25.9, 11.5, 2.2, .06, 7.4, 8, PI / 8);
    if (!lahe) return;
    TK.rist(P, 0, 33.1, 11.5, 1.2);
    for (const [a, x, z] of [[0, 0, 13.8], [H2, 2.3, 11.5], [-H2, -2.3, 11.5], [PI, 0, 9.2]]) TK.aken(P, x, 18, z, a, 1, 2.6, { u: TK.C.luuk, gooti: 0 });
    const palk = (x0, y0, x1, y1, z) => { const dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy), px = -dy / l * .11, py = dx / l * .11; P.nel(TU, [x1 - px, y1 - py, z], [x0 - px, y0 - py, z], [x0 + px, y0 + py, z], [x1 + px, y1 + py, z]); };
    for (const [z, hw, y, h] of [[-4.04, 8.5, 6, 10], [-13.04, 6, 5.6, 7.4]]) { for (const k of [0, .33, .64]) { const w = hw * (1 - k); palk(-w, y + h * k + .1, w, y + h * k + .1, z); } for (let i = -3; i <= 3; i++) { const x = i * hw / 4, top = y + h * (1 - Math.abs(x) / hw) - .1; palk(x, y, x, top, z); } for (const s of [-1, 1]) { palk(s * hw, y, s * hw * .5, y + h * .33, z); palk(s * hw * .5, y + h * .33, s * hw * .1, y + h * .64, z); palk(s * hw, y + .05, 0, y + h - .05, z); } }
    for (const s of [-1, 1]) { for (const z of [-.6, 5.2, 10.6]) TK.aken(P, s * 8.5, 1.5, z, s * H2, 1.1, 3.8); TK.aken(P, s * 6, 1.6, -8.6, s * H2, 1, 3.3); }
    TK.aken(P, 0, 1.8, -13, PI, 1.4, 3.6); TK.kuju(P, 0xd8d4c8, null, 0, 8, 14, 0, 1.6, 1.6, .03, 0); TK.kuju(P, TK.MA(), TK.C.ros, 0, 8.15, 14, 0, 1.3, 1.3, .07, 0);
    TK.kere(P, W, -9.9, -10.5, -6, -6, -3, 2.6); P.nel(R, [-10.2, 2.5, -10.8], [-10.2, 2.5, -5.7], [-6, 5, -5.7], [-6, 5, -10.8]); P.kolm(W, [-9.9, 2.6, -6], [-6, 2.6, -6], [-6, 4.8, -6]); P.kolm(W, [-6, 2.6, -10.5], [-9.9, 2.6, -10.5], [-6, 4.8, -10.5]);
  };
  Koht({
    id: 'rannu_kirik', nimi: 'Rannu kirik', x: X, z: Z, a: A, r: 40, kaugus: 600, etak: [351244], takso: [85661, 124672, .9],
    valis(K) {
      const TK = TartuKirik; TK.pildid(K); const P = TK.Pliiats(K), maa = TK.koht(X, Z, A); kere(TK, P, 1);
      K.takista(-8.5, -4, -4, 8.5, 9, 14); K.takista(-6, -4, -13, 6, 9, -4); K.takista(-9.9, -4, -10.5, -6, 3, -6);
      const kivi = [0x8a7a70, 0x9a928a, 0x7a706a, 0xa08878]; let n = 0;
      for (const [x0, x1] of [[-14, -2], [2, 14]]) for (let x = x0; x < x1; x += 1.2) { const g = maa(x + .6, 24); P.kast(kivi[n++ % 4], x, g - .4, 23.6, x + 1.18, g + .8 + (n % 3) * .12, 24.4); P.kast(0x9a4a34, x, g + .8 + (n % 3) * .12, 23.55, x + 1.18, g + 1 + (n % 3) * .12, 24.45); }
      for (const [x0, x1] of [[-14, -2], [2, 14]]) K.takista(x0, maa(x0, 24) - 1, 23.6, x1, maa(x0, 24) + 1.2, 24.4);
      const y = TK.aste(K, P, maa, 0, 14.05, 0, 2.8);
      TK.kuju(P, 0xc6bfae, null, 0, y, 14, 0, 2.6, 3.9, .04); TK.kuju(P, TK.MA(), TK.C.uks, 0, y, 14, 0, 2, 3.4, .08); P.lopp(); TK.oo(K);
      K.uks(0, 14.3, 0, { to: 'kirik', label: 'Astu kirikusse', w: 2.2, y });
      const taat = K.inimene({ x: 4, z: 18, a: -.3, y: maa(4, 18), nimi: 'kalamees Kalle', jutt: ['järv on sealpool, tunned lõhna v', 'pühapäeval püügile ei lähe', 'torn on 33 meetrit, ma mõõtsin silmaga', 'valge sein ja puust sõrestik', 'koha hammustas hommikul'], look: { top: 0x4a5a4a, hair: 0x9a8a6a, age: 61 } });
      TK.tegu(K, 'jarv', -6, 20, 'Nuusuta järvetuult', () => { K.G.say(K.G.P, K.pick(['kala ja muru', 'Võrts lõhnab', 'tahaks ujuma']), 2.2); TK.punkt(K, 'jv', 30, 'nuusutasid järvetuult'); TK.hiljem(K, 2.3, () => K.G.say(taat, 'vesi on külm, ära mõtle', 2.4)); }, 1.8, maa(-6, 20));
    },
    kauge(K) { World.ground(X, Z); const TK = TartuKirik, P = TK.Pliiats(K); kere(TK, P, 0); P.lopp(); },
    sees: {
      kirik: { h: 11, valgus: { taevas: 0xfff4e4, maa: 0x7a6c5c }, tee(K) {
        const TK = TartuKirik; TK.pildid(K); TK.MA().emissiveIntensity = .5; const P = TK.Pliiats(K);
        TK.saal(K, P, { w: 7.6, z0: -12.6, z1: 13.6, h: 6.8, kaar: 2.4, lagi: 'puit', lagiv: 0x5a4230, ribi: 0x2a1c10, sein: 0xf2f0ea, porand: 0x6e5238, pink: 0xa9b8a0, aknad: [-9, -3, 3, 9], u: TK.C.vit, rodu: [-1, 1], ah: 2, rc: 0x93a2a6, orel: 1, orelc: 0x8a9096, altar: 0x6a5038, kantsel: 0x93a2a6, ks: -1, tuled: [-6, 0, 6] });
        const opet = K.inimene({ x: 2.4, z: -8.4, a: -.2, y: 0, nimi: 'õpetaja Jaanus', jutt: ['lühtrid on messingist, ära kiiguta', 'väike kirik, soe kirik', 'järvel tormab, siin vaikus', 'kalameestel on siin oma pink', 'lagi on tume, mõte selge'], look: { top: 0x121214, hair: 0x5a4a3a, age: 50 } });
        K.inimene({ x: -1.6, z: .8, a: PI, pose: 'istub', nimi: 'memm Salme', jutt: ['mu mees püüdis latikat', 'istu, ma nihutan', 'see Boge magab püsti', 'küünal enne, jutt pärast'], look: { top: 0x6a3a3a, hair: 0xe8e8e8, age: 85, female: 1 } });
        TK.tegu(K, 'luhtrid', 0, -3, 'Loe lühtrituled', () => { K.G.say(K.G.P, K.pick(['kakskümmend neli', 'kakskümmend viis vist', 'silm läks kirjuks']), 2.4); TK.punkt(K, 'lh', 40, 'lugesid lühtrituled'); }, 1.6);
        TK.tegu(K, 'onn', 0, -8, 'Küsi head kalaõnne', () => { K.G.say(opet, K.pick(['õnne saab, kala ei luba', 'mine rahuga, võta uss kaasa', 'ja sõida järve äärest vaikselt']), 2.8); TK.punkt(K, 'on', 70, 'said kalaõnne kaasa'); }, 1.6);
        TK.kuunal(K, P, 5, -8.4, ['järvele läinute eest', 'et vesi oleks vaikne', 'Greg leidku koduteed']);
        TK.karp(K, P, -3.6, 11.2, ['sõrestiku parandamiseks', 'väike aga kindel']);
        TK.orel(K, 0, 7, 0, opet, ['lühtrid helisesid kaasa', 'järveni oli kuulda', 'ilus ja lühike, nagu vaja']);
        P.lopp();
      } }
    }, tapp: []
  });
}
