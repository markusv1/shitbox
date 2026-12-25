// Narva Mihkli church: a small Lutheran church in the newer town, pale walls, a brown gable roof and a little tower with a cross by the door; inside pews, an altar, candles and a pastor. Frame: the front door, +z south.
{
  const PI = Math.PI;
  const PTS = [[-2.5, -21.2], [13.4, -20.7], [13.1, -12.5], [15.2, -12.5], [15.1, -5.8], [10.8, -5.8], [10.9, -1.8], [3.2, -2.1], [3.2, 0], [-3.2, 0]];
  Koht({
    id: 'narva_mihkli', nimi: 'Narva Mihkli kirik', x: 195528.3, z: -1056.35, a: .37, r: 30, kaugus: 450, etak: [634338], takso: [195530.6, -1050.8, .37],
    valis(K) {
      const I = window.IDA, P = I.pliiats(K), KA = K.mat(0x7a4232), VA = K.mat(0xf2ecdc), sein = K.mat(0xe6dcc0), aken = K.mat(0x2e4a66, { emissive: 0x0a141e });
      I.hoone(K, P, PTS, 0, 5, sein, KA, { aar: VA, sokkel: K.mat(0x8a8276) });
      const viil = (x0, x1, z0, z1, y, h) => { const m = (x0 + x1) / 2; P.nel(KA, [x0, y, z1], [m, y + h, z1], [m, y + h, z0], [x0, y, z0]); P.nel(KA, [m, y + h, z1], [x1, y, z1], [x1, y, z0], [m, y + h, z0]); P.kolm(sein, [x0, y, z1], [x1, y, z1], [m, y + h, z1]); P.kolm(sein, [x1, y, z0], [x0, y, z0], [m, y + h, z0]); };
      viil(-3, 11, -20.8, -2, 5, 4.2);
      P.kast(sein, -2.6, 5, -5.4, 2.6, 11, -.04); P.kast(VA, -2.8, 11, -5.6, 2.8, 11.3, .14);
      P.toru(0x4a7a66, 0, 11.3, -2.7, 3.6, 0, 5.2, 4, PI / 4); P.kast(0xd8b850, -.07, 16.4, -2.77, .07, 18, -2.63); P.kast(0xd8b850, -.45, 17.3, -2.76, .45, 17.44, -2.64);
      const kaar = (x, y, z, w, h) => { P.nel(VA, [x - w / 2 - .12, y - .12, z], [x + w / 2 + .12, y - .12, z], [x + w / 2 + .12, y + h, z], [x - w / 2 - .12, y + h, z]); P.kolm(VA, [x - w / 2 - .12, y + h, z], [x + w / 2 + .12, y + h, z], [x, y + h + w * .8, z]); P.nel(aken, [x - w / 2, y, z + .02], [x + w / 2, y, z + .02], [x + w / 2, y + h, z + .02], [x - w / 2, y + h, z + .02]); P.kolm(aken, [x - w / 2, y + h, z + .02], [x + w / 2, y + h, z + .02], [x, y + h + w * .6, z + .02]); };
      kaar(0, 7.6, -.02, 1, 2); kaar(-2.2, 1.4, .04, .7, 1.8); kaar(2.2, 1.4, .04, .7, 1.8);
      for (const z of [-19, -15.5, -12, -8.5, -5]) { const x = -3.2 + (z / -21.2) * .7 - .03; P.nel(aken, [x, 1.4, z - .45], [x, 1.4, z + .45], [x, 3.8, z + .45], [x, 3.8, z - .45]); }
      I.uks(K, P, 0, .03, 0, 0x5a3420, 1.8);
      I.silt(K, 'MIHKLI KIRIK', 0, 3.2, .08, 0, 3.4, .5, { bg: '#f2ecdc', fg: '#3a2a1c' });
      P.lopp();
      K.pind(-1.8, -.2, 1.8, 1.4, .05);
      K.uks(0, .2, 0, { to: 'kirik', label: 'Astu kirikusse', w: 1.8 });
      K.inimene({ x: 4.2, z: 2.6, a: -.6, nimi: 'kirikuema Helju', pose: 'seisab', jutt: ['uks on lahti, tule', 'väike kirik, soe kirik', 'pühapäeval on kohvi ka'], look: { top: 0x3a4a6a, hair: 0xd8d8d8, female: 1, age: 72 } });
    },
    kauge(K) { World.ground(195528.3, -1056.35); K.box(-3, 0, -21, 11, 8, -2, K.mat(0xd8ceb4), false); K.box(-2.6, 0, -5, 2.6, 13, 0, K.mat(0xd8ceb4), false); },
    sees: {
      kirik: { h: 6, valgus: { taevas: 0xfff6e4, maa: 0x8a7a66 }, tee(K) {
        const I = window.IDA, P = I.pliiats(K), G = () => K.G, o = K.o, TU = 0x5a3420;
        I.tuba(K, P, -6, -16, 6, 0, 6, K.mat(0xf0ecdf, { emissive: 0x22201c }), K.mat(0x8d6b48), K.mat(0xc9a878, { emissive: 0x241c12 }));
        P.nel(0x8f2e2c, [-.7, .012, -.3], [.7, .012, -.3], [.7, .012, -12.6], [-.7, .012, -12.6]);
        I.uks(K, P, 0, -.02, PI, 0x5a3420, 1.8);
        K.uks(0, 0, PI, { to: null, label: 'Mine välja', w: 1.8 });
        for (const x of [-5.98, 5.98]) for (const z of [-4, -8, -12]) { const s = x < 0 ? 1 : -1; P.nel(K.mat(0x8ab0d0, { emissive: 0x3a5068 }), [x, 1.6, z + s * .5], [x, 1.6, z - s * .5], [x, 4, z - s * .5], [x, 4, z + s * .5]); }
        const pk = []; for (let i = 0; i < 5; i++) for (const s of [-1, 1]) pk.push([s * 2.7, -3.6 - i * 1.7, PI]);
        K.kobar('kirikupink', pk, { w: 3, col: 0x9a7248 }); K.iste(1.8, -3.6, PI, { h: .45 }); K.iste(-2.4, -8.7, PI, { h: .45 });
        K.asi('altar', 0, -15, 0);
        P.kast(TU, -.09, 1.9, -15.98, .09, 4.6, -15.9); P.kast(TU, -.8, 3.5, -15.98, .8, 3.68, -15.9);
        P.kast(0x2c2c30, 3.9, 0, -13.5, 4, 1, -13.4); P.kast(0x2c2c30, 3.4, 1, -13.75, 4.5, 1.06, -13.15); K.takista(3.4, 0, -13.75, 4.5, 1.2, -13.15); for (let i = 0; i < 6; i++) P.toru(0xf4eede, 3.55 + (i % 3) * .35, 1.06, -13.6 + (i >> 1 & 1) * .3, .035, .035, .16, 5);
        const leek = new K.T.Mesh(new K.T.ConeGeometry(.04, .14, 5), new K.T.MeshBasicMaterial({ color: 0xffd060 })); leek.position.set(3.55, 1.3, -13.6); leek.visible = !!o.kuunal; K.g.add(leek); K.lahti(leek);
        const opet = K.inimene({ x: -2.2, z: -13.8, a: .4, nimi: 'õpetaja Margus', pose: 'seisab', jutt: ['rahu sulle', 'tule millal tahad', 'su sõbrad on ka oodatud', 'pink on kõva, süda pehme'], look: { top: 0x121214, hair: 0x7a6a5a, glasses: 1, age: 49 } });
        K.tegu({ id: 'kuunal', x: 3.8, z: -12.4, r: 1.4, label: 'Süüta küünal', fn: () => { const g = G(); leek.visible = true; o.kuunal = 1; g.say(g.P, K.pick(['ema terviseks', 'poiste eest', 'et opel vastu peaks']), 2.4); if (!o.punkt) { o.punkt = 1; g.add(50, 'süütasid küünla'); } } });
        K.tegu({ id: 'onn', x: -1, z: -12.6, r: 1.5, label: 'Küsi õnnistust', fn: () => { const g = G(); g.say(opet, K.pick(['mine rahuga', 'hoia oma sõpru', 'sõida vaikselt']), 2.6); if (!o.onn) { o.onn = 1; g.add(70, 'said õnnistuse'); } } });
        P.lopp(); K.valgus(0, 4.6, -10, 0xffeccc, 9, 16);
      } }
    }
  });
}
