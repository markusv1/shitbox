// Kirbla Püha Nikolause kirik: a small plain limestone church of about 1500 on its hill, steep red roof, no tower, a late baroque altar inside, old crosses in the churchyard. Frame: +x east along the church, +z south.
{
  const PI = Math.PI, H2 = PI / 2, KAT = 0x8a4032;
  Koht({
    id: 'kirbla_kirik', nimi: 'Kirbla kirik', x: -45382.9, z: 78103.1, a: .133, r: 30, kaugus: 600, etak: [441045], takso: [-45369, 78064, .4],
    valis(K) {
      const P = LAAS_K.pliiats(K), M = LAAS_M, ki = LAAS_K.kivi(K, true), G = () => K.G;
      M.plokk(K, P, ki, -12, -5.8, 12, 5.8, 6); LAAS_K.katus(P, -12, -5.8, 12, 5.8, 6, 12.5, KAT, ki);
      M.plokk(K, P, ki, 3, -9.2, 8.4, -5.8, 3.2); LAAS_K.katus(P, 3, -9.2, 8.4, -5.6, 3.2, 5, KAT, ki);
      M.aknad(P, 0, 5.8, [-7, -1, 5], 1.9, 1.1, 3.1); M.aknad(P, PI, -5.8, [-7, -1], 1.9, 1, 3); M.aknad(P, H2, 12, [0], 2.2, 1.5, 3.4);
      M.uks(P, -12, 0, -H2, 1.7, 2.8); M.rist(P, 12, 12.4, 0, 1.3); M.rist(P, -12, 12.4, 0, .8);
      for (const x of [-12, 12]) for (const z of [-5.8, 5.8]) { P.kast(0xb4ae9c, x - .5, -.8, z - .5, x + .5, 3.4, z + .5); P.kast(KAT, x - .55, 3.4, z - .55, x + .55, 3.55, z + .55); K.takista(x - .5, -2, z - .5, x + .5, 4, z + .5); }
      M.ristid(K, [[-17, 7], [-14, 11, .8], [-6, 10, 1.1], [1, 12, .9], [9, 9], [16, 6, 1.2], [18, -3, .8], [-18, -6]]);
      P.lopp();
      K.uks(-12.15, 0, -H2, { to: 'kirik', label: 'Astu kirikusse', w: 1.8 });
      K.inimene({ x: -15, z: -2.5, a: -1, nimi: 'kirikuhoidja Õie', pose: 'seisab', jutt: ['väike kirik, aga vana', 'räägitakse, et koha näitas välk', 'uks on lahti, pühi jalad', 'mäe otsas on tuul alati'], look: { top: 0x5a4a6a, hair: 0xd8d8d8, age: 72, female: 1 } });
      K.tegu({ id: 'valk', x: -15, z: 2.5, r: 1.8, label: 'Vaata taevasse', fn: () => { const g = G(), n = K.o.valk = (K.o.valk || 0) + 1; g.say(g.P, ['välku ei paista', 'hea. opel ei ole maandatud', 'ainult pilved'][(n - 1) % 3], 2.4); if (n == 1) g.add(20, 'otsisid Kirbla välku'); } });
    },
    sees: {
      kirik: { h: 9, valgus: { taevas: 0xfff6e4, maa: 0x8a7a66 }, tee(K) {
        const s = LAAS_M.saal(K, { L: 10.8, W: 4.8, h: 4.6, v: 1.8 });
        const memm = K.inimene({ x: 6.6, z: 2.6, a: -H2 - .4, nimi: 'köster Hillar', pose: 'seisab', jutt: ['altar on 1783. aasta töö', 'siia mahub terve küla, kui küla on väike', 'sosinal kostab ka taha', 'orelit ma ei puutu, see puutub ise'], look: { top: 0x1c1c20, hair: 0x8a8a8a, glasses: 1, age: 66 } });
        s.tegu('altar', 7.2, 0, 'Vaata altarit', () => { const g = K.G, n = K.o.altar = (K.o.altar || 0) + 1; g.say(memm, ['hilisbarokk. tähendab: palju keerdu', 'puu, värv ja kannatus'][(n - 1) % 2], 2.8); if (n == 1) g.add(40, 'uurisid vana altarit'); }, 1.3);
      } }
    }
  });
}
