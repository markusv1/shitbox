// Narva-Jõesuu Püha Vladimiri kirik, Vabaduse 63: a small white Orthodox church with a green roof, a golden onion dome on a drum and a little bell tower over the door; inside the icon wall, candles and a bench. Frame: the middle of the door end, +z out, +x along it.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, Y = .4, VA = 0xf0ece0, KAT = 0x3c6a52, KU = 0xe8b830, PU = 0x8a2a30, PUU = 0x6a4428, SIN = 0x2c4a7a;
  const KUJU = [[-4, -15.7], [4, -15.7], [4, 0], [-4, 0]];
  const kullane = K => K.mat(KU, { emissive: 0x5a4008 });
  const rist = (P, m, x, y, z) => { P.kast(m, x - .05, y, z - .05, x + .05, y + 1.1, z + .05); P.kast(m, x - .3, y + .72, z - .04, x + .3, y + .82, z + .04); P.kast(m, x - .17, y + .92, z - .04, x + .17, y + .99, z + .04); P.kast(m, x - .2, y + .34, z - .04, x + .2, y + .42, z + .04); };
  const kuplid = (P, m, lahe) => {
    P.toru(VA, 0, 6, -8.5, 2, 2, 4, 8, PI / 8); P.toru(m, 0, 10, -8.5, 2.2, 2.2, .2, 8, PI / 8); P.sibul(m, 0, 10.2, -8.5, 1.9); if (lahe) rist(P, m, 0, 14.6, -8.5);
    P.kast(VA, -1.6, 0, -3.2, 1.6, 9.2, 0); P.toru(KAT, 0, 9.2, -1.6, 2.45, .9, 2, 4, PI / 4); P.toru(VA, 0, 11, -1.6, .55, .55, .8, 8); P.sibul(m, 0, 11.8, -1.6, .75); if (lahe) rist(P, m, 0, 13.5, -1.6);
    for (const [x, z] of [[-2.8, -13.8], [2.8, -13.8]]) { P.toru(VA, x, 5, z, .6, .6, 2.4, 8); P.sibul(m, x, 7.4, z, .65); if (lahe) rist(P, m, x, 8.8, z); }
  };
  Koht({
    id: 'narvajoesuu_kirik', nimi: 'Vladimiri kirik', x: 186174.5, z: -9101.85, a: 2.426, r: 24, kaugus: 450, etak: [9830144], takso: [186184, -9072, 2.4],
    kauge(K) { const S = window.IDASK, P = S.Pliiats(K); P.kast(VA, -4, 0, -15.7, 4, 5, 0); P.kelp(KAT, -4.4, 4.4, -16, .2, 5, 2.4); kuplid(P, kullane(K)); P.lopp(); },
    valis(K) {
      const S = window.IDASK, P = S.Pliiats(K), G = () => K.G, o = K.o, m = kullane(K), maa = (x, z) => World.ground(...K.linna(x, z)) - K.raam.y;
      S.seinad(K, P, KUJU, { h: 5.2, sein: VA, read: [], karniis: 0xd8d0bc });
      for (const s of [-1, 1]) for (const z of [-4.8, -8.5, -12.2]) { const x = s * 4, a = s * H2; P.kaar(0xd8c8a0, x, 1.3, z, a, 1.3, 2.7, .07); P.kaar(SIN, x, 1.45, z, a, 1, 2.45, .1); P.lapp(VA, x, 1.45, z, a, .07, 2.3, .12); P.lapp(VA, x, 2.9, z, a, 1, .07, .12); }
      P.kelp(KAT, -4.5, 4.5, -16.2, .1, 5.2, 2.6); kuplid(P, m, 1);
      S.uksPilt(P, 0, Y, 0, 0, PUU, 1.6, 2.4); P.kaar(KU, 0, Y + 2.55, 0, 0, 1.9, 1, .05); P.kaar(SIN, 0, Y + 2.65, 0, 0, 1.5, .78, .09); P.lapp(KU, 0, Y + 2.75, .1, 0, .08, .5, .01); P.lapp(KU, 0, Y + 3, .1, 0, .32, .08, .01);
      for (const s of [-1, 1]) { P.kaar(SIN, s * 2.8, 1.6, 0, 0, .9, 1.9, .09); P.kaar(SIN, s * .7, 6.6, 0, 0, .8, 1.7, .09); }
      for (const a of [0, H2, -H2]) P.kaar(0x1c1c20, Math.sin(a) * 1.61, 6.4, a ? -1.6 : 0, a, a ? .9 : 0, 1.6, .06);
      for (let i = 0; i < 8; i++) { const a = i * PI / 4; P.kaar(SIN, Math.sin(a) * 1.86, 7.4, -8.5 + Math.cos(a) * 1.86, a, .6, 1.7, .04); }
      S.trepp(K, P, 0, 0, 3, Y);
      S.silt(K, 'Püha Vladimiri kirik', 0, Y + 4, .14, 0, 3, .45, '#2c4a7a', '#f0d890');
      K.uks(0, .15, 0, { to: 'kirik', label: 'Mine kirikusse', y: Y, w: 1.6 });
      const bx = -6.5, by = maa(bx, -2); S.pink(K, P, bx, -2, -H2, by);
      P.lopp();
      S.tegu(K, 'kuppel', 4, 4, 'Vaata kupleid', g => { g.say(g.P, K.pick(['kuld. päris kuld v', 'nagu sibulad, aga uhked', 'kael jäi kangeks']), 2.4); if (!o.kuppel) { o.kuppel = 1; g.add(40, 'vaatasid kuldkupleid'); } }, 2, maa(4, 4));
    },
    sees: {
      kirik: { h: 5.2, valgus: { taevas: 0xfff0d4, maa: 0x6a5440 }, tee(K) {
        const S = window.IDASK, P = S.Pliiats(K), G = () => K.G, o = K.o, m = kullane(K);
        S.tuba(K, P, -3.8, 3.8, -15.5, -.2, 5.2, 0xe8e0c8, 0x8a6a48, 0x2c4a7a);
        K.uks(0, -.4, PI, { to: null, label: 'Mine välja', w: 1.6 }); S.uksPilt(P, 0, 0, -.22, PI, PUU, 1.5, 2.4);
        for (const [x, y, z] of [[-2, 0, -4], [2, 0, -7], [-1, 0, -10], [1.5, 0, -12]]) P.kast(m, x - .05, 5.19, z - .05, x + .05, 5.195, z + .05);
        const ikoon = (x, y, z, a, w, c) => { P.lapp(m, x, y, z, a, w, w * 1.4, .03); P.lapp(c, x, y + w * .1, z, a, w * .8, w * 1.2, .05); P.kaar(m, x, y + w * .65, z, a, w * .5, w * .55, .07); P.kaar(0xc89868, x, y + w * .72, z, a, w * .28, w * .4, .09); };
        P.kast(PUU, -3.8, .2, -13, -.8, 3.6, -12.8); P.kast(PUU, .8, .2, -13, 3.8, 3.6, -12.8); P.kast(m, -3.8, 3.6, -13.05, 3.8, 3.8, -12.75); P.kaar(m, 0, 0, -13, 0, 1.7, 3.4, .02); P.kaar(PU, 0, .2, -13, 0, 1.4, 3, .04); P.lapp(m, 0, .2, -13, 0, .06, 2.9, .06);
        for (const x of [-3.1, -1.7, 1.7, 3.1]) ikoon(x, 1, -12.8, 0, .95, Math.abs(x) > 2 ? PU : SIN); for (let i = 0; i < 6; i++) ikoon(-3 + i * 1.2, 4, -12.9, 0, .6, i % 2 ? PU : KAT);
        for (let i = 0; i < 3; i++) ikoon(-3.79, 1.5, -3.5 - i * 3.2, H2, .8, [SIN, PU, KAT][i]); ikoon(3.79, 1.5, -3.5, -H2, .8, PU); ikoon(3.79, 1.5, -9.9, -H2, .8, SIN);
        P.kast(PU, -.7, .01, -12.4, .7, .03, -1); K.takista(-3.8, 0, -13.1, 3.8, 3, -12.6);
        const sx = -2.4, sz = -10.6; P.toru(m, sx, 0, sz, .3, .06, .1, 10); P.toru(m, sx, .1, sz, .05, .05, .9, 6); P.toru(m, sx, 1, sz, .45, .45, .06, 12); K.ring(sx, sz, .5);
        const leegid = []; for (let i = 0; i < 7; i++) { const a = i * .9, x = sx + Math.sin(a) * .3, z = sz + Math.cos(a) * .3; P.toru(0xf4e8c0, x, 1.06, z, .02, .015, .25, 5); const l = new T.Mesh(new T.ConeGeometry(.03, .1, 5), new T.MeshBasicMaterial({ color: 0xffc040 })); l.position.set(x, 1.37, z); l.visible = i < 2 + (o.kuunal || 0); K.g.add(l); K.lahti(l); leegid.push(l); }
        K.tick((dt, t) => leegid.forEach((l, i) => l.scale.y = 1 + Math.sin(t * 4 + i) * .12));
        P.toru(m, 0, 3.9, -8, .5, .7, .2, 10); P.toru(m, 0, 4.1, -8, .03, .03, 1.1, 4); for (let i = 0; i < 8; i++) P.toru(0xfff2c8, Math.sin(i * PI / 4) * .65, 4.1, -8 + Math.cos(i * PI / 4) * .65, .03, .02, .25, 5);
        S.pink(K, P, 3.2, -6.8, -H2);
        P.kast(PUU, 2.4, 0, -2.4, 3.6, 1, -1.6); P.kast(0xf4e8c0, 2.6, 1, -2.2, 3.1, 1.08, -1.9); K.takista(2.4, 0, -2.4, 3.6, 1.1, -1.6);
        const isa = K.inimene({ x: 1.6, z: -11.6, a: -.3, nimi: 'preester isa Sergi', pose: 'seisab', jutt: ['tere. müts maha, palun', 'vana kirik lasti sõjas õhku', 'kuplid säravad ka pilvega', 'palveta oma opeli eest ka'], look: { top: 0x141418, hair: 0x6a6258, age: 52 } });
        const memm = K.inimene({ x: -2.6, z: -2, a: 2.2, nimi: 'küünlamemm Nina', pose: 'seisab', jutt: ['küünal on üks euro', 'seisa vaikselt, siis kuuled', 'su sõber küsis, kus istuda saab', 'mina käin siin iga päev'], look: { top: 0x4a3a5a, hair: 0xe0e0e0, female: 1, age: 79 } });
        S.tegu(K, 'kuunal', sx + .9, sz, 'Süüta küünal', g => { if (!g.maksa?.(1)) return g.say(memm, 'võta niisama, seekord', 2.6); o.kuunal = Math.min(5, (o.kuunal || 0) + 1); leegid.forEach((l, i) => l.visible = i < 2 + o.kuunal); g.say(g.P, K.pick(['poiste terviseks', 'et opel käima läheks', 'emale']), 2.4); if (!o.k1) { o.k1 = 1; g.add(50, 'süütasid küünla'); } });
        S.tegu(K, 'ikoon', 0, -11.4, 'Vaata ikoone', g => g.say(g.P, K.pick(['kõik vaatavad otsa', 'kuldne sein, ilus', 'vaikus on päris paks']), 2.6), 1.2);
        S.tegu(K, 'onn', 1.6, -10.4, 'Küsi õnnistust', g => { g.say(isa, K.pick(['mine rahuga', 'sõida ettevaatlikult', 'ja joo vahel vett ka']), 2.6); if (!o.onn) { o.onn = 1; g.add(60, 'said õnnistuse'); } }, 1.3);
        P.lopp(); K.valgus(0, 3.8, -8, 0xffdca0, 9, 14); K.valgus(sx, 1.8, sz, 0xffb850, 4, 5); K.valgus(0, 3.5, -2.5, 0xfff0d8, 4, 8);
      } }
    }, tapp: []
  });
}
