// Puhja Dionysiuse kirik: rough whitewashed country church with red tile roofs and stepped white gables, the yellow west tower with its dark baroque spire, inside white vaults, a white neo-Gothic altar and pulpit. Frame: nave along z, west end +z, +x south.
{
  const PI = Math.PI, H2 = PI / 2, X = 93532.8, Z = 119286.7, A = -1.413;
  const kere = (TK, P, lahe) => {
    const W = lahe ? TK.krohv(0xf0ede2) : 0xe8e4d8, R = lahe ? TK.plekk(0xa8583c) : 0x94503a, KO = lahe ? TK.krohv(0xd8b45c) : 0xc8a452, TU = 0x54392a, VA = 0xece6d4;
    TK.kere(P, W, -7.6, -5.7, 7.6, 14.4, -3, 8); TK.katus(P, R, -7.6, -5.7, 7.6, 14.4, 8, 9, { viil: W, para: [W, null] });
    TK.kere(P, W, -5.2, -14.8, 5.4, -5.7, -3, 7.6); TK.katus(P, R, -5.2, -14.8, 5.4, -5.7, 7.6, 6.6, { viil: W, para: [W, null] });
    TK.kere(P, W, -9.1, -11, -5.2, -5.9, -3, 3.2); P.nel(R, [-9.4, 3.1, -11.2], [-9.4, 3.1, -5.6], [-5.2, 6, -5.6], [-5.2, 6, -11.2]); P.kolm(W, [-9.1, 3.2, -5.9], [-5.2, 3.2, -5.9], [-5.2, 5.8, -5.9]); P.kolm(W, [-5.2, 3.2, -11], [-9.1, 3.2, -11], [-5.2, 5.8, -11]);
    TK.kere(P, KO, -2.8, 9, 2.8, 14.5, 8, 23);
    P.toru(TU, 0, 23, 11.75, 4.3, 2.5, 1.5, 8, PI / 8); P.toru(TU, 0, 24.5, 11.75, 2.2, 2.7, 1.3, 8, PI / 8); P.toru(TU, 0, 25.8, 11.75, 2.7, 1, 2, 8, PI / 8); P.toru(TU, 0, 27.8, 11.75, 1, 1, 1.3, 8, PI / 8); P.toru(TU, 0, 29.1, 11.75, 1.35, .06, 6.6, 8, PI / 8);
    if (!lahe) return;
    P.toru(0xc9a03a, 0, 35.5, 11.75, .25, .25, .35, 6); TK.rist(P, 0, 35.8, 11.75, 1.1);
    for (const y of [16.2, 22.7]) P.kast(VA, -3.05, y, 8.75, 3.05, y + .3, 14.75);
    for (const [a, x, z] of [[0, 0, 14.5], [H2, 2.8, 11.75], [-H2, -2.8, 11.75], [PI, 0, 9]]) { TK.aken(P, x, 18.4, z, a, 1.1, 3, { u: TK.C.luuk, gooti: 0 }); TK.kuju(P, VA, null, x, 13.6, z, a, 1.3, 1.3, .03, 0); TK.kuju(P, TK.MA(), TK.C.ros, x, 13.75, z, a, 1, 1, .07, 0); }
    for (const s of [-1, 1]) for (const z of [-2, 4.4, 10]) TK.aken(P, s * 7.6, 2.4, z, s * H2, .95, 4.4);
    TK.aken(P, 5.4, 2.4, -10.2, H2, .95, 4); TK.kuju(P, 0xd6d0c2, null, .1, 2, -14.8, PI, 2.4, 5.4, .05, 0); TK.aken(P, -5.2, 2.4, -12.8, -H2, .8, 3.6);
    for (const [x, z] of [[-7.6, -5.7], [7.6, -5.7], [-7.6, 14.4], [7.6, 14.4], [7.6, 4]]) { P.kast(W, x - .5, -3, z - .5, x + .5, 4.6, z + .5); P.kolm(W, [x - .5, 4.6, z + .5], [x + .5, 4.6, z + .5], [x, 6, z]); P.kolm(W, [x + .5, 4.6, z - .5], [x - .5, 4.6, z - .5], [x, 6, z]); P.kolm(W, [x + .5, 4.6, z + .5], [x + .5, 4.6, z - .5], [x, 6, z]); P.kolm(W, [x - .5, 4.6, z - .5], [x - .5, 4.6, z + .5], [x, 6, z]); }
  };
  Koht({
    id: 'puhja_kirik', nimi: 'Puhja kirik', x: X, z: Z, a: A, r: 40, kaugus: 600, etak: [669200], takso: [93496, 119299, .73],
    valis(K) {
      const TK = TartuKirik; TK.pildid(K); const P = TK.Pliiats(K), maa = TK.koht(X, Z, A); kere(TK, P, 1);
      K.takista(-7.6, -4, -5.7, 7.6, 12, 14.4); K.takista(-2.8, -4, 14.4, 2.8, 12, 14.5); K.takista(-5.2, -4, -14.8, 5.4, 12, -5.7); K.takista(-9.1, -4, -11, -5.2, 4, -5.9);
      const y = TK.aste(K, P, maa, 0, 14.55, 0, 2.8);
      TK.kuju(P, 0xc6bfae, null, 0, y, 14.5, 0, 2.5, 3.6, .04, 0); TK.kuju(P, TK.MA(), TK.C.uks, 0, y, 14.5, 0, 1.9, 3.2, .08, 0); P.lopp(); TK.oo(K);
      K.uks(0, 14.8, 0, { to: 'kirik', label: 'Astu kirikusse', w: 2, y });
      const taat = K.inimene({ x: -4, z: 18, a: .4, y: maa(-4, 18), nimi: 'torniuurija Peeter', jutt: ['kollane torn, ei eksi ära', 'kiiver on barokne, mina mitte', 'torni saab ronida, teinekord', 'vana tall seisab kõrval', 'valge sein, ära toetu'], look: { top: 0x3a4438, hair: 0x6a5a4a, age: 58 } });
      TK.tegu(K, 'torn', 4.5, 18.5, 'Vaata torni', () => { K.G.say(K.G.P, K.pick(['kollane nagu muna', 'sibul on tornis', 'sealt näeks Võrtsjärve v']), 2.2); TK.punkt(K, 'tn', 30, 'vaatasid torni'); TK.hiljem(K, 2.3, () => K.G.say(taat, 'selge ilmaga näeb kaugele', 2.4)); }, 1.8, maa(4.5, 18.5));
    },
    kauge(K) { World.ground(X, Z); const TK = TartuKirik, P = TK.Pliiats(K); kere(TK, P, 0); P.lopp(); },
    sees: {
      kirik: { h: 11, valgus: { taevas: 0xfffaf0, maa: 0x8a8580 }, tee(K) {
        const TK = TartuKirik; TK.pildid(K); TK.MA().emissiveIntensity = .5; const P = TK.Pliiats(K);
        TK.saal(K, P, { w: 6.4, z0: -14.4, z1: 14, h: 6, kaar: 3, lagi: 'volv', ribi: 0xd4cfc0, sein: 0xf4f2ec, porand: 0x8a8478, kivi: 1, vaip: 0x8a2a30, pink: 0xe2ded0, aknad: [-10, -3.5, 2.5, 8.5], orel: 1, orelc: 0x8a7a5a, rc: 0xc9c5b6, altar: 0xece8dc, kuld: 0xece8dc, kantsel: 0xe6e2d4, ks: -1, aw: 1, tuled: [-4.5, 4.5] });
        const opet = K.inimene({ x: 2.4, z: -10.2, a: -.2, y: 0, nimi: 'õpetaja Kadri', jutt: ['orel on mehaaniline, nagu su opel', 'siin kõlab hästi, proovi vaikselt', 'kivipõrand, käi aeglaselt', 'altar on valge nagu pulmakleit', 'maalil on Kristus, Münchenist toodud'], look: { top: 0x121214, hair: 0x6a3a1a, age: 41, female: 1 } });
        K.inimene({ x: -1.6, z: 3.4, a: PI, pose: 'istub', nimi: 'taat Elmar', jutt: ['ma ainult puhkan jalgu', 'Kerb võtku müts maha', 'siin on jahe, hea', 'lõõtsa ma enam ei talla'], look: { top: 0x4a4438, hair: 0xc0c0c0, age: 77 } });
        P.kast(0x6a4a2a, 3.4, 0, 9.2, 4.4, .9, 9.9); P.kast(0x3e2e20, 3.6, .9, 9.35, 4.2, 1.05, 9.75); K.takista(3.4, 0, 9.2, 4.4, 1.2, 9.9);
        TK.tegu(K, 'loots', 3.9, 8.4, 'Vajuta lõõtsa', () => { const g = K.G, n = K.o.loots = (K.o.loots || 0) + 1; TK.heli(K, 'sammud'); g.say(g.P, ['PHUUH', 'oot see on päris töö', 'käed juba krampis'][Math.min(2, n - 1)], 2); if (n == 3) { TK.heli(K, 'orel'); TK.punkt(K, 'lt', 100, 'pumpasid oreli täis'); TK.hiljem(K, 1.6, () => g.say(opet, 'nüüd jätkub õhku kauaks', 2.4)); } }, 1.3);
        TK.tegu(K, 'laul', 0, -6, 'Laula kaasa', () => TK.laul(K, opet, ['päris ilus, ausalt', 'Torja võiks bassi teha', 'võlv andis andeks']));
        TK.kuunal(K, P, 4.6, -9.6, ['koduse rahu eest', 'et keegi ei kaotaks telefoni', 'Alxi põlvede eest']);
        TK.karp(K, P, -3.6, 11.6, ['torni värviks', 'kollane värv maksab']);
        P.lopp();
      } }
    }, tapp: []
  });
}
