// Kambja Martini kirik: white church with grey metal roofs, the tall white tower with its grey spire on the north arm, pointed windows, inside a flat ceiling, crucifix altar, bell ropes. Frame: nave along z, west end +z, +x south.
{
  const PI = Math.PI, H2 = PI / 2, X = 116558.6, Z = 129785.1, A = -1.858;
  const kere = (TK, P, lahe) => {
    const W = lahe ? TK.krohv(0xf1efe8) : 0xeceae2, R = lahe ? TK.plekk(0xc6ccd0) : 0xb8bec2, V = 0xf6f4ee, MET = 0xd2d8dc;
    TK.kere(P, W, -7.7, 1, 7.7, 25, -3, 9); TK.katus(P, R, -7.7, -16.6, 7.7, 25, 9, 7, { viil: W });
    TK.kere(P, W, -16.2, -16.6, 16.7, 1, -3, 9); TK.katus(P, R, -16.2, -16.6, 16.7, 1, 9, 6.6, { viil: W, risti: 1 });
    TK.kere(P, W, -8, -22.5, 6, -16.6, -3, 7); TK.katus(P, R, -8, -22.5, 6, -16.6, 7, 5, { viil: W });
    TK.kere(P, W, -17.2, -11, -10.2, -4, -3, 26);
    P.toru(MET, -13.7, 26, -7.5, 5.3, 3.6, 1.2, 4, PI / 4); P.toru(MET, -13.7, 27.2, -7.5, 3.6, .12, 16.3, 8, PI / 8);
    if (lahe) { P.toru(0xc9a03a, -13.7, 43.4, -7.5, .3, .3, .4, 6); TK.rist(P, -13.7, 43.7, -7.5, 1.4); P.kast(V, -17.45, 25.7, -11.25, -9.95, 26.05, -3.75); P.kast(V, -17.3, 17.8, -11.1, -10.1, 18, -3.9); }
    for (const [a, x, z] of [[-H2, -17.2, -7.5], [H2, -10.2, -7.5], [0, -13.7, -4], [PI, -13.7, -11]]) for (const i of [-1.1, 0, 1.1]) TK.aken(P, x + i * Math.cos(a), 21.5 + (i ? 0 : .25), z - i * Math.sin(a), a, .65, 2.6, { u: TK.C.luuk, gooti: 0 });
    if (!lahe) return;
    for (const z of [-14.2, -.8]) { TK.kuju(P, V, null, -16.2, 4.9, z, -H2, 1.7, 1.7, .03); TK.kuju(P, TK.MA(), TK.C.ros, -16.2, 5.05, z, -H2, 1.4, 1.4, .07); TK.aken(P, -16.2, 1.2, z, -H2, .8, 2); }
    TK.aken(P, -17.2, 9.5, -7.5, -H2, 1.3, 4.2);
    for (const s of [-1, 1]) for (const z of [5, 10.5, 16, 21.5]) TK.aken(P, s * 7.7, 2.4, z, s * H2, 1.5, 4.8);
    for (const z of [-13, -8, -3]) TK.aken(P, 16.7, 2.4, z, H2, 1.5, 4.8);
    for (const x of [-4.5, 2.5]) TK.aken(P, x, 1.6, -22.5, PI, 1.2, 3.8);
    for (const x of [-3.4, 3.4]) TK.aken(P, x, 2.4, 25, 0, 1.4, 4.6); TK.aken(P, 0, 10, 25, 0, 1.2, 3); TK.rist(P, 0, 16.2, 25.2, 1.3);
  };
  Koht({
    id: 'kambja_kirik', nimi: 'Kambja kirik', x: X, z: Z, a: A, r: 45, kaugus: 700, etak: [663174], takso: [116546, 129734, 1.67],
    valis(K) {
      const TK = TartuKirik; TK.pildid(K); const P = TK.Pliiats(K), maa = TK.koht(X, Z, A); kere(TK, P, 1);
      K.takista(-7.7, -4, 1, 7.7, 14, 25); K.takista(-16.2, -4, -16.6, 16.7, 14, 1); K.takista(-17.2, -4, -11, -16.2, 20, -4); K.takista(-8, -4, -22.5, 6, 10, -16.6);
      const y = TK.aste(K, P, maa, -17.2, -7.5, -H2, 3.2);
      TK.kuju(P, 0xd8d4ca, null, -17.2, y, -7.5, -H2, 2.6, 3.9, .04); TK.kuju(P, TK.MA(), TK.C.uks, -17.2, y, -7.5, -H2, 2.1, 3.5, .08); P.lopp(); TK.oo(K);
      K.uks(-17.3, -7.5, -H2, { to: 'kirik', label: 'Astu kirikusse', w: 2.2, y });
      const taat = K.inimene({ x: -21, z: -3, a: -H2 - .5, y: maa(-21, -3), nimi: 'kirikumees Ülo', jutt: ['valge torn, näed Võru teelt', 'kella lööme kolm korda päevas', 'põhja poolt on uks, lõuna poolt tuul', 'opel jäta müüri taha', 'torni ehitati 1937, mina hiljem'], look: { top: 0x2f3a46, hair: 0xc8c8c8, age: 66 } });
      TK.tegu(K, 'torn', -23, -11, 'Vaata torni', () => { K.G.say(K.G.P, K.pick(['kael jääb kinni', 'valge nagu uus särk', 'sealt näeks koduni']), 2.2); TK.punkt(K, 'tn', 30, 'vaatasid torni'); TK.hiljem(K, 2.3, () => K.G.say(taat, 'ära ronima hakka', 2.2)); }, 2, maa(-23, -11));
    },
    kauge(K) { World.ground(X, Z); const TK = TartuKirik, P = TK.Pliiats(K); kere(TK, P, 0); P.lopp(); },
    sees: {
      kirik: { h: 11, valgus: { taevas: 0xfff8ec, maa: 0x8a8076 }, tee(K) {
        const TK = TartuKirik; TK.pildid(K); TK.MA().emissiveIntensity = .5; const P = TK.Pliiats(K);
        TK.saal(K, P, { w: 7.4, z0: -16.2, z1: 24.6, h: 8, lagi: 'lame', sein: 0xf2f0e8, porand: 0x8a6c4c, pink: 0xd2cfc2, aknad: [-13.6, -1, 4, 9.5, 15, 20.5], orel: 1, altar: 0x6a4a32, kantsel: 0xe4e0d2, ks: 1, tiib: { s: -1, x: 16, z0: -11, z1: -4 } });
        const opet = K.inimene({ x: 2.4, z: -12, a: 0, y: 0, nimi: 'õpetaja Mart', jutt: ['kolm kella: usk, lootus, armastus', 'lagi on uus, vaata julgelt', 'su sõbrad pole ammu käinud', 'orel tuli Rootsist, räägib eesti keelt', 'istu, keegi ei aja ära'], look: { top: 0x121214, hair: 0x8a8278, age: 52 } });
        K.inimene({ x: -2.6, z: 4.5, a: PI, pose: 'istub', nimi: 'memm Linda', jutt: ['valge kirik, puhtad kingad', 'Torja köhis poole jutluse ajal', 'ma hoian kohta', 'kell kolm lööb kell'], look: { top: 0x4a4a6a, hair: 0xe0e0e0, glasses: 1, age: 79, female: 1 } });
        TK.kell(K, -13.5, -5.4, ['USK', 'LOOTUS', 'ARMASTUS'], 150);
        TK.kuunal(K, P, -5.8, -11.5, ['Torja köha vastu', 'et opel peaks vastu', 'kõigile kuuele pojale']);
        TK.karp(K, P, 3.2, 20, ['katuse jaoks', 'võta, ära küsi']);
        TK.tegu(K, 'laul', 0, -6, 'Laula kaasa', () => TK.laul(K, opet, ['südamest tuli', 'kambjas lauldi alati kõvemini', 'üks noot oli õige']));
        TK.orel(K, 0, 19, 0, opet, ['all on kuulda, et proovid', 'rootslased ehitasid tugeva', 'nüüd teab kogu alevik']);
        P.lopp();
      } }
    }, tapp: []
  });
}
