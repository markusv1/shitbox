// The island's big shop on the Kärdla square: a three floor house of the seventies with shop windows below, and inside what the ferry brought. Frame: +z out of the front door.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, SEIN = 0xe6e2d6, SININE = 0x1c5aa8, TUME = 0x2b2e34;
  const Q = [[-17.6, 0], [-17.7, -39.7], [5.8, -39.7], [5.9, 0]];
  Koht({
    id: 'kardla_pood', nimi: 'Kärdla kauplus Hiiu Konsa', x: -114032.5, z: 47378.1, a: 4.677, r: 50, kaugus: 500, etak: [5790], jata: false, takso: [-114045, 47378, 0], tapp: [],
    valis(K) {
      const { B, silt, ytle, maa, maja, nelik } = LaasKardla(K), y = maa(0, 2);
      maja(Q, y + 12.4, SEIN, [[y + 5, 1.8], [y + 8.6, 1.8]], { samm: 2.3, w: 1.5, y0: y }); maja(Q, y + 3.6, SEIN, [[y + .5, 2.3]], { samm: 3.4, w: 2.9, y0: y, uks: 2.6 });
      nelik([[-17.7, y + 12.4, 0], [5.9, y + 12.4, 0], [5.8, y + 12.4, -39.7], [-17.7, y + 12.4, -39.7]], 0x55585e); B(-17.9, y + 12.3, -39.9, 6.1, y + 12.6, -39.6, 0x9a9690); B(-17.9, y + 12.3, -.1, 6.1, y + 12.6, .2, 0x9a9690);
      B(-17.8, y + 3.3, -.1, 6.1, y + 4.3, .5, SININE); silt('KOOBI HIIU KONSA', 12, .9, -5.8, y + 3.8, .52, 0, { bg: '#1c5aa8' });
      B(-1.3, y, 0, 1.3, y + 2.7, .08, TUME); for (const x of [-.6, .6]) { B(x - .55, y + .1, .08, x + .55, y + 2.55, .1, 0x9fc4d8); B(x - .03, y + .9, .1, x + .03, y + 1.5, .14, 0xeeeeee); }
      K.uks(0, .3, 0, { to: 'pood', label: 'Mine poodi', y, w: 2.2 });
      for (let i = 0; i < 4; i++) K.asi('kary', 3 + i * .34, .8, H2, { y });
      silt('PRAAM TÕI\nbanaanid · sink · õlu', 2.6, 1.2, -8, y + 1.6, .14, 0, { bg: '#f2c230', fg: '#7a1a14' });
      const vend = K.inimene({ x: -3.4, z: 1.2, y: maa(-3.4, 1.2), a: 0, nimi: 'poe ees Juss', jutt: ['laena kaks eurot, saad reedel tagasi', 'praam tuli, riiulid täis', 'kes reedel ei osta, see nädal aega ei söö'], look: { top: 0x3a4a2a, beard: 1, age: 50 } });
      K.tegu({ id: 'laen', x: -3.4, z: 2.5, y, label: 'Anna Jussile 2 €', fn: () => { if (!K.G.maksa(2)) return K.G.say(vend, 'sul on hullem kui mul', 2.4); ytle('laen', ['aitäh. reede on lai mõiste', 'hea mees. kirjutan seinale', 'nüüd oleme sugulased'], vend); } });
    },
    sees: {
      pood: {
        h: 3.6, tee(K) {
          const { B, silt, ytle, korra, osta, olu, tuba } = LaasKardla(K), x0 = -15, x1 = 4.6, z0 = -17;
          tuba(x0, x1, z0, 3.6, 0xd8d4cc, 0xeceae2); for (const [a, b, c, d] of [[x0, z0, x0 + .04, 0], [x1 - .04, z0, x1, 0], [x0, z0, x1, z0 + .04]]) B(a, 2.7, b, c, 2.9, d, SININE);
          silt('HIIU KONSA · saare suurim', 6, .55, -5, 3.2, z0 + .06, 0, { bg: '#1c5aa8' });
          for (const x of [-10, -5.4]) for (const z of [-11.4, -7.6]) K.asi('riiul_pood', x, z, 0, { w: 3 });
          for (const x of [-12.6, -8.8]) K.asi('kylmlett', x, z0 + .65, 0, { w: 3.4 });
          K.asi('leivariiul', -3.6, z0 + .5, 0, { w: 3 }); K.asi('puuviljalett', 3.4, -12.4, H2, {}); K.asi('puuviljalett', 3.4, -9.8, H2, {});
          for (const z of [-3.2, -5.8]) K.asi('kassalint', -9.6, z, H2, {});
          const kassa = K.inimene({ x: -10.9, z: -3.2, a: H2, pose: 'tootab', nimi: 'kassapidaja Sirje', jutt: ['kliendikaart v. ei, tean su ema', 'kott maksab, naeratus ka', 'sularaha. kaart jäi mandrile', 'kas see on kõik. terveks nädalaks v'], look: { top: SININE, woman: true, hair: 0x6a3a1a, age: 41 } });
          K.tegu({ id: 'saba', x: -8.2, z: -3.2, label: 'Seisa sabas', fn: () => { ytle('saba', ['ees memm loeb sente', 'järgmine, palun', 'kõik teavad, mis sa ostad'], kassa); korra('saba', 15, 'seisid Kärdla kassasabas'); } });
          // what the ferry brought
          B(-.6, 0, -15.2, 2.6, .18, -13.6, 0x9a7a4a, true); for (let i = 0; i < 9; i++) { const x = -.4 + i % 3 * 1, z = -15 + (i / 3 | 0) * .45; B(x, .18, z, x + .8, .65 + (i % 2) * .4, z + .4, [0xb8905a, 0xa87c48, 0xc8a878][i % 3]); }
          silt('PRAAMI KAUP', 2.6, .5, 1, 2.2, z0 + .06, 0, { bg: '#f2c230', fg: '#7a1a14' });
          let ladu = ['banaanid. rohelised nagu praam', 'sink, veel külm', 'ajaleht. teisipäevane', 'kalossid, number 46', 'üks arbuus. detsembris'];
          K.tegu({ id: 'kaup', x: 1, z: -12.8, label: 'Ava praami kast', fn: () => { K.G.fx('clank'); if (ytle('kaup', ladu) == 3) korra('kaup', 25, 'pakkisid praami kaupa lahti'); } });
          osta('banaan', 2.4, -11, 'Osta praamibanaan', 1, null, ['hapu aga mereline', 'küpseb kõhus edasi', 'koor läks taskusse'], 10, 'sõid praamibanaani');
          osta('leib', -3.6, z0 + 1.8, 'Osta saare leib', 2, null, ['soe veel. ime', 'pool söödud enne kassat', 'köömned hammaste vahel'], 15, 'ostsid saare leiba');
          olu(-10.6, z0 + 1.9, 2, kassa);
          K.inimene({ x: -2.4, z: -9.4, a: H2, nimi: 'ostja Valve', jutt: ['pärmi pole. jälle', 'ostsin kolm, äkki praam ei tule', 'sa oled see opeliga v'], look: { top: 0x44546a, woman: true, hair: 0xc0c0c0, glasses: 1, age: 67 } });
          K.tegu({ id: 'riiul', x: -7.6, z: -9.5, label: 'Otsi pärmi', fn: () => ytle('parm', ['tühi koht ja silt "praamiga"', 'leidsid tikud', 'memm jõudis enne']) });
          K.valgus(-10, 3, -7, 0xfff6ea, 8, 14); K.valgus(0, 3, -10, 0xfff6ea, 8, 14); K.valgus(-6, 3, -14, 0xfff6ea, 5, 12);
        }
      }
    }
  });
}
