// Holdre manor: the low Art Nouveau house with a steep red roof, curved gable, green window frames and little turrets; the tall tower of the plan was never built. Frame: the middle of the house, +z the entrance side (north-east).
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  Koht({
    id: 'holdre_mois', nimi: 'Holdre mõis', x: 61062, z: 164170, a: 2.461, r: 34, kaugus: 450, etak: [248805], takso: [61116, 164072, 1.0], tapp: [],
    valis(K) {
      const { M, G, maa, B, plokk, katus, aken, reas, silt, tegu, heli, pink, puu, lill } = LounaR3k(K), SE = 0xe6d6a8, KA = 0x8a3a2a, RO = 0x3f6a50, VV = 0xf4ecd4;
      const O = { s: 1, ra: VV }, A = { ra: RO };
      plokk(-25.4, -8.6, 16.1, 9.1, 5, SE, O); katus(-25.4, -8.6, 16.1, 9.1, 5.05, 5.4, KA, null, .6);
      plokk(-1.2, 8.8, 8.5, 15, 5.6, SE, O); katus(-1.2, 6, 8.5, 15, 5.65, 4.4, KA, SE, .4);
      plokk(0, -13.9, 8.4, -8.5, 4.6, SE, O); katus(0, -13.9, 8.4, -5, 4.65, 3, KA, SE);
      { const g = (r, c, z) => K.mesh(new T.CircleGeometry(r, 16, 0, PI), M(c), 3.65, 6.6, z); g(2.6, VV, 15.42); g(2.35, SE, 15.45); B(1.05, 5.6, 15, 6.25, 6.6, 15.4, SE); g(.7, RO, 15.48); g(.52, 0x30404e, 15.5); }
      for (const [x, z, h] of [[-1.2, 15, 7.2], [8.5, 15, 7.2], [-25.4, 9.1, 6.4], [16.1, 9.1, 6.4]]) { K.mesh(new T.CylinderGeometry(1.15, 1.15, h + 2, 10), M(SE), x, h / 2 - 1, z); K.ring(x, z, 1.2, -3, h); K.mesh(new T.CylinderGeometry(1.35, 1.35, .2, 10), M(VV), x, h, z); K.mesh(new T.ConeGeometry(1.45, 2.6, 10), M(KA), x, h + 1.4, z); K.mesh(K.sph(.16, 6, 4), M(0x3a3a3c), x, h + 2.85, z); }
      reas([-22, -18.5, -15, -11.5, -8, -4.5], 9.1, 1.7, 1.5, 2, 0, A); reas([11, 13.6], 9.1, 1.7, 1.3, 2, 0, A);
      reas([-22, -18, -14, -10, -6, -2, 11, 14], -8.6, 1.7, 1.4, 2, PI, A); reas([2, 6.4], -13.9, 1.6, 1.3, 1.8, PI, A);
      reas([-4.5, .5, 5], 0, 1.7, 1.4, 2, -H2, A, -25.4); reas([-4.5, .5, 5], 0, 1.7, 1.4, 2, H2, A, 16.1);
      reas([11.8], 0, 1.7, 1.2, 1.8, -H2, { ...A, kaar: 1 }, -1.2); reas([11.8], 0, 1.7, 1.2, 1.8, H2, { ...A, kaar: 1 }, 8.5);
      reas([1.1, 6.2], 15, 2, 1.1, 1.7, 0, { ...A, kaar: 1 });
      for (const x of [-18, -11, -4]) { B(x - .8, 6, 6.3, x + .8, 7.6, 8, SE); aken(x, 8, 6.3, .9, .9, 0, A); katus(x - .8, 5.8, x + .8, 8, 7.6, .7, KA, SE, .15); }
      for (const x of [-20, -9, 5, 12]) { B(x - .4, 8, -1, x + .4, 11.6, 0, 0xc8b890); B(x - .5, 11.6, -1.1, x + .5, 11.85, .1, KA); }
      const y = maa(3.65, 16), F = Math.max(y + .1, .25);
      for (let i = 0; i < 3; i++) B(1.9 - i * .25, -2, 15, 5.4 + i * .25, F - i * (F - y) / 3, 15.6 + i * .35, 0x9a948a); K.pind(1.9, 15, 5.4, 16.7, (x, z) => F - Math.max(0, Math.min(1, (z - 15.4) / 1.2)) * (F - y));
      B(2.45, F, 15, 4.85, F + 2.9, 15.06, VV); B(2.65, F, 15.06, 4.65, F + 2.7, 15.12, 0x3f5a44); K.mesh(new T.CircleGeometry(1.2, 12, 0, PI), M(VV), 3.65, F + 2.9, 15.07); K.mesh(new T.CircleGeometry(.98, 12, 0, PI), M(0x30404e), 3.65, F + 2.9, 15.12); B(3.62, F, 15.12, 3.68, F + 2.7, 15.14, 0x1c2a1e);
      silt('HOLDRE MÕIS', 2.6, .36, 3.65, F + 4.5, 15.08, 0, '#3f6a50');
      tegu('uks', 3.65, 16, F, 'Koputa uksele', ['keegi ei ava. parun puhkab', 'uks on eraomand, ma ainult silitan', 'seest kostis klaver v'], 20, 'koputasid Holdre mõisa uksele', () => heli('sammud'));
      const m = K.inimene({ x: 8, z: 19, y: maa(8, 19), a: -.5, nimi: 'aednik Meinhard', jutt: ['kõrget torni lubati. raha sai otsa', 'juugend, noormees. ükski joon pole sirge', 'muru ma niidan, ajalugu mitte'], look: { top: 0x4a6a3a, age: 64, hair: 0xb8b4a8 } });
      K.tegu({ id: 'torn', x: 7.2, z: 20.2, y: maa(7.2, 20.2), r: 1.4, label: 'Küsi torni kohta', fn: () => { const g = G(); g.say(m, K.pick(['oli joonisel. suur ja uhke', 'Taagepera sai torni, meie saime tornikesed', 'ehita ise, kivid on kuuris']), 2.8); if (!K.o.torn) { K.o.torn = 1; g.add(30, 'uurisid puuduva torni saatust'); } } });
      tegu('kujuta', -8, 22, maa(-8, 22), 'Kujuta torni ette', ['näen. väga kõrge. kadus ära', 'minu toas oleks vaade Lätti'], 25, 'ehitasid mõttes Holdrele torni', 0, 2);
      for (const x of [-9, 13]) pink(x, 19, 0);
      for (const x of [-.5, 7.8]) lill(x, 18.2, .9, 0xc83a4a);
      for (const [x, z] of [[-32, 14], [-22, 24], [21, 20], [24, -4], [-31, -12]]) puu(x, z, 9);
    }
  });
}
