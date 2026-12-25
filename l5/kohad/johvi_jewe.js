// Jeeve (the town knows it): the old familiar department store of Jõhvi by the central square, two floors on Raudtee street; inside clothes, a sweet counter, a hat stand, the photo booth and the old scales. Frame: the middle of the front wall, +z out to the square side.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const PUN = 0xa8323c, KREEM = 0xf0e6cc, TUME = 0x2b2e34, KLAAS = 0x5a7c90, KULD = 0xe8b830, PUIT = 0x8a5c34, HALL = 0x9aa0a6;
  Koht({
    id: 'johvi_jewe', nimi: 'Jõhvi Jeeve', x: 152291.5, z: 3160.2, a: -1.169, r: 40, kaugus: 350, etak: [285519], jata: true, takso: [152260, 3174, 2.2],
    valis(K) {
      const B = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), s);
      const silt = (t, w, h, x, y, z, a, bg, fg) => { const m = K.silt(t, w, h, { bg, fg }); m.position.set(x, y, z); m.rotation.y = a; return m; };
      B(-9.2, 3.2, .02, 9.2, 4.6, .3, PUN); silt('J E E V E', 8, 1.3, 0, 3.9, .32, 0, '#a8323c', '#ffffff'); silt('KAUBAMAJA · УНИВЕРМАГ', 6, .55, 0, 8.6, .12, 0, '#f0e6cc', '#a8323c'); B(-9.2, 9.3, -.1, 9.2, 9.75, .2, PUN);
      B(-9, 2.75, .05, 9, 2.9, 1.3, PUN); for (let i = 0; i < 9; i++) B(-9 + i * 2, 2.7, 1.3, -8 + i * 2, 2.9, 1.34, KREEM);
      for (const x of [-7, -4, 4, 7]) { B(x - 1.3, .4, .02, x + 1.3, 2.6, .1, KREEM); B(x - 1.15, .55, .1, x + 1.15, 2.45, .12, KLAAS); for (const e of [-.5, .5]) { B(x + e - .2, .9, .12, x + e + .2, 1.75, .15, e > 0 ? KULD : PUN); K.mesh(new T.SphereGeometry(.14, 8, 6), K.mat(0xd8b090), x + e, 1.95, .16).scale.z = .4; } }
      for (let i = 0; i < 6; i++) { const x = -7 + i * 2.8; B(x - .9, 5.3, .02, x + .9, 7.4, .1, KREEM); B(x - .75, 5.45, .1, x + .75, 7.25, .12, KLAAS); B(x - .03, 5.45, .12, x + .03, 7.25, .14, KREEM); }
      B(-1.45, -.3, .02, 1.45, 2.65, .1, TUME); for (const e of [-.68, .68]) B(e - .6, .1, .1, e + .6, 2.5, .13, 0x9fc4d8);
      silt('SOODUS -30%', 1.7, .5, -7, 2.15, .16, 0, '#f2c230', '#a8323c'); silt('SUKAD SOKID', 1.7, .4, 7, .8, .16, 0, '#f0e6cc', '#2b2e34');
      K.uks(0, .15, 0, { to: 'pood', label: 'Mine Jeevesse', w: 2.4 });
      const m = K.inimene({ x: 5.5, z: 1.8, a: -.3, pose: 'seisab', nimi: 'proua Galina', look: { age: 70, woman: true, hair: 0xb0a0c0, top: 0x4a6a5a }, jutt: ['ma siin juba nõuka ajast', 'saame Jeeve juures, nagu alati', 'see pood teab mu kingaNUMBRIT', 'bussini on veel aega'] });
      K.tegu({ id: 'kohtume', x: 4.4, z: 2.6, r: 1.5, label: 'Oota Jeeve ees', fn() { const g = K.G, o = K.o; g.say(g.P, K.pick(['keegi ei tulnud', 'kõik saavad siin kokku', 'pool linna käis mööda']), 2.6); g.say(m, 'noorhärra, seisa sirgelt', 2.6); if (!o.ootas) { o.ootas = 1; g.add(10, 'ootasid Jeeve ees'); } } });
    },
    sees: {
      pood: {
        h: 3.6, valgus: { taevas: 0xfff6e4, maa: 0x8a8070 }, tee(K) {
          const B = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), s), o = K.o, x0 = -8.6, x1 = 8.6, z0 = -15;
          const silt = (t, w, h, x, y, z, a, bg = '#a8323c', fg = '#ffffff') => { const m = K.silt(t, w, h, { bg, fg }); m.position.set(x, y, z); m.rotation.y = a; return m; };
          const punkt = (k, p, t) => { if (!o[k]) { o[k] = 1; K.G.add(p, t); } }, utle = t => K.G.say(K.G.P, t, 2.4);
          K.pind(x0, z0, x1, -.1, 0); B(x0, -.2, z0, x1, 0, -.1, 0xc9b89a); for (let x = x0; x < x1 - 1; x += 2.15) for (let i = 0; i < 7; i++) if ((Math.round((x - x0) / 2.15) + i) % 2) B(x, 0, z0 + i * 2.1, x + 2.15, .005, z0 + i * 2.1 + 2.1, 0xb8a486);
          B(x0, 3.6, z0, x1, 3.75, -.1, 0xf4f1e8); for (const [a, b, c, d] of [[x0 - .2, z0, x0, -.1], [x1, z0, x1 + .2, -.1], [x0, z0 - .2, x1, z0], [x0, -.1, x1, .1]]) B(a, 0, b, c, 3.6, d, KREEM, true);
          for (const [a, b, c, d] of [[x0, z0, x1, z0 + .02], [x0, z0, x0 + .02, -.1], [x1 - .02, z0, x1, -.1]]) B(a, 2.8, b, c, 3.05, d, PUN);
          B(-1.4, 0, -.14, 1.4, 2.5, -.1, TUME); B(-1.25, .05, -.17, 1.25, 2.4, -.14, 0x9fc4d8); K.uks(0, -.25, PI, { to: null, label: 'Mine välja', w: 2.4 });
          for (let x = -6; x <= 6; x += 4) for (const z of [-4, -10]) B(x - .8, 3.52, z - .3, x + .8, 3.6, z + .3, 0xfff8e0);
          silt('MAIUSTUSED', 2.6, .5, x0 + .05, 2.4, -5, H2); B(x0, 0, -7, x0 + 1.6, 1, -3, PUIT, true); B(x0, 1, -7.05, x0 + 1.7, 1.07, -2.95, 0xf1efe8);
          for (let i = 0; i < 10; i++) K.mesh(K.cyl(.13, .13, .26, 8), K.mat([0xd03a30, KULD, 0x3a7a4a, 0xe86aa0][i % 4]), x0 + 1.3, 1.2, -6.6 + i * .36);
          const myyja = K.inimene({ x: x0 + .6, z: -5, a: H2, pose: 'tootab', nimi: 'müüja Ljuba', look: { age: 52, woman: true, hair: 0x8a3a2a, top: PUN }, jutt: ['komme kaalu järgi', 'võta kirju koer', 'kilekotti tahad v', 'vanasti oli siin järjekord'] });
          K.tegu({ id: 'komm', x: x0 + 2.4, z: -5, label: 'Osta komme 2 €', fn() { if (!K.G.maksa(2)) return K.G.say(myyja, 'raha enne, kullake'); K.G.fx('gulp'); utle(K.pick(['hambaplomm jäi sisse', 'täitsa lapsepõlve maik', 'paber ka peaaegu söödud'])); punkt('komm', 20, 'ostsid Jeevest komme'); } });
          for (const [x, z] of [[-3.5, -7.5], [-3.5, -10.5], [3.5, -7.5]]) { for (const e of [-1.2, 1.2]) B(x + e - .04, 0, z - .04, x + e + .04, 1.6, z + .04, HALL); B(x - 1.25, 1.55, z - .03, x + 1.25, 1.62, z + .03, HALL); for (let i = 0; i < 9; i++) B(x - 1.1 + i * .27, .65, z - .28, x - .93 + i * .27, 1.5, z + .28, [PUN, 0x2f6fb0, 0x3a4438, KULD, 0x5a3a6a, 0xf1efe8][(i + x + z * 2 & 7) % 6]); K.takista(x - 1.3, 0, z - .35, x + 1.3, 1.7, z + .35); }
          silt('SOODUS -30%', 1.6, .45, -3.5, 2.1, -7.5, 0, '#f2c230', '#a8323c');
          K.tegu({ id: 'jakk', x: -3.5, z: -6.3, label: 'Proovi pintsakut', fn() { utle(K.pick(['varrukad põlvini', 'näen välja nagu direktor', 'see on naiste oma', 'lõhnab nagu 1987'])); punkt('jakk', 15, 'proovisid Jeeves pintsakut'); } });
          B(5.8, 0, -5.4, 6.6, 1.3, -4.6, PUIT, true); for (let i = 0; i < 3; i++) { K.mesh(K.cyl(.22, .25, .2, 10), K.mat([TUME, PUN, KULD][i]), 5.9 + i * .3, 1.4 + i * .14, -5); K.mesh(K.cyl(.36, .36, .04, 12), K.mat([TUME, PUN, KULD][i]), 5.9 + i * .3, 1.31 + i * .14, -5); }
          B(x1 - .06, .5, -5.8, x1 - .02, 2.3, -4.2, 0xbfe0ee);
          K.tegu({ id: 'kybar', x: 6.6, z: -3.8, label: 'Proovi kübarat', fn() { utle(K.pick(['olen nüüd härrasmees', 'pea on liiga suur', 'peegel naerab mu üle'])); punkt('kybar', 15, 'proovisid kübarat'); } });
          B(6.4, 0, -11.4, x1, 2.4, -9.4, TUME, true); B(6.35, .2, -11, 6.4, 2.2, -10.2, PUN); silt('FOTO 1 €', 1.6, .4, 6.32, 2.55, -10.4, -H2);
          K.tegu({ id: 'foto', x: 5.5, z: -10.4, label: 'Tee fotot 1 €', fn() { if (!K.G.maksa(1)) return utle('münti pole'); K.G.fx('cash'); utle(K.pick(['silmad kinni, ideaalne', 'neli pilti, neli lõuga', 'see pole mina'])); punkt('foto', 25, 'tegid passipildi'); } });
          B(-.5, 0, -14.3, .5, .15, -13.5, HALL, true); B(-.07, .15, -14.25, .07, 1.4, -14.1, HALL, true); K.mesh(K.cyl(.34, .34, .1, 14), K.mat(0xf4f4f0), 0, 1.6, -14.15).rotation.x = H2; B(-.015, 1.58, -14.09, .015, 1.88, -14.07, PUN);
          K.tegu({ id: 'kaal', x: 0, z: -13, label: 'Astu kaalule', fn() { utle(K.pick(['osuti läks ringiga', 'see kaal on nõukaaegne', 'jope kaalub kümme kilo'])); punkt('kaal', 10, 'kaalusid ennast Jeeves'); } });
          silt('II KORRUS: MÖÖBEL ↑', 3.2, .5, -5, 2.4, z0 + .06, 0, '#f0e6cc', '#a8323c'); for (let i = 0; i < 8; i++) B(-8.4 + i * .45, 0, z0 + .1, -7.95 + i * .45, .25 + i * .3, z0 + 1.6, 0xb4b0a6, true); B(-4.8, 0, z0 + 1.7, -4.7, 1, z0 + 1.8, HALL, true); B(-8.4, .9, z0 + 1.7, -4.7, 1, z0 + 1.8, PUN); silt('REMONT', 1.2, .4, -6.5, .9, z0 + 1.83, 0, '#f2c230', '#2b2e34'); K.takista(-8.4, 0, z0, -4.7, 1.2, z0 + 1.8);
          K.asi('diivan', 3, -14.2, 0, { col: PUN }); K.iste(2.6, -14.1, 0, { h: .45 });
          K.inimene({ x: 1.2, z: -9, a: 1.2, pose: 'seisab', nimi: 'ostja Kostja', look: { age: 34, hair: 0x3a2a1a, top: 0x2b4a7a }, jutt: ['naine saatis, ma ei tea miks', 'kus siin sokid on', 'ma ootan juba tund aega'] });
          K.valgus(-4, 3.2, -5, 0xfff4e0, 9, 14); K.valgus(4, 3.2, -10, 0xfff4e0, 9, 14);
        }
      }
    }
  });
}
