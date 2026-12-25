// Tsentraali centre of Jõhvi: the glass house on the square with a red canopy and big letters, the food hall below and clothes and toys upstairs. Frame: the entrance on the south-east wall, +z out, +x north-east.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X = 152139.3, Z = 3059.15, A = .794;
  const VALGE = 0xf1efe8, TUME = 0x2b2e34, HALL = 0x8a9098, PUIT = 0x8a5c34, PUNANE = 0xc4202c, KOLLANE = 0xf2c230, KLAAS = 0x9fc4d8, ROH = 0x3f8a3a;
  const osta = (K, id, x, z, label, hind, kes, read, p, t) => K.tegu({ id, x, z, r: 1.2, label: `${label} ${hind} €`, fn() { const g = K.G, s = K.o; if (!g.maksa(hind)) return g.say(kes || g.P, 'raha on otsas'); g.fx('gulp'); g.say(g.P, K.pick(read), 2.6); s[id] = (s[id] || 0) + 1; if (s[id] == 1) g.add(p, t); } });
  const utle = (K, id, x, z, label, kes, read, p, t) => K.tegu({ id, x, z, r: 1.3, label, fn() { const g = K.G, s = K.o; g.say(kes || g.P, K.pick(read), 2.6); if (p && !s[id]) { s[id] = 1; g.add(p, t); } } });
  const silt = (K, t, w, h, x, y, z, a, bg, fg = '#ffffff') => { const m = K.silt(t, w, h, { bg, fg }); m.position.set(x, y, z); m.rotation.y = a; return m; };
  const tuba = (K, x0, x1, z0, h, porand, sein) => { const B = (a, b, c, d, e, f, col, s = false) => K.box(a, b, c, d, e, f, K.mat(col), s); K.pind(x0, z0, x1, 0, 0); B(x0, -.2, z0, x1, 0, .1, porand); B(x0, h, z0, x1, h + .15, .1, VALGE); for (const [a, b, c, d] of [[x0 - .2, z0, x0, 0], [x1, z0, x1 + .2, 0], [x0, z0 - .2, x1, z0], [x0, 0, x1, .2]]) B(a, 0, b, c, h, d, sein, true); for (let x = x0 + 3; x < x1; x += 4) for (let z = z0 + 2; z < -1; z += 4) B(x - .6, h - .07, z - .12, x + .6, h, z + .12, 0xfff8e8); return B; };

  Koht({
    id: 'johvi_tsentraal', nimi: 'Jõhvi Tsentraal', x: X, z: Z, a: A, r: 30, kaugus: 350, etak: [296536], jata: true, takso: [152156, 3068, A],
    valis(K) {
      const maa = (x, z) => { const [a, b] = K.linna(x, z); return World.ground(a, b) - World.ground(X, Z); };
      const B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(col), s);
      const y = maa(0, 1);
      B(-6, y + 3.1, -.1, 6, y + 3.45, 2.8, PUNANE); B(-6.05, y + 3.16, 2.75, 6.05, y + 3.24, 2.85, VALGE); for (const x of [-5.6, 5.6]) B(x - .1, y - .3, 2.4, x + .1, y + 3.1, 2.6, HALL, true);
      B(-2, y, -.05, 2, y + 2.9, .18, TUME); for (const x of [-.95, .95]) { B(x - .85, y + .1, .18, x + .85, y + 2.75, .21, KLAAS); B(x - .04, y + .9, .21, x + .04, y + 1.6, .26, VALGE); }
      B(-9.4, y + 8.9, .05, 9.4, y + 11.1, .2, PUNANE); silt(K, 'TSENTRAAŽ', 17, 2, 0, y + 10, .23, 0, '#c4202c');
      silt(K, 'MAKSIIMA · РИМО · RÕIVAD · APTEEK', 10, .6, 0, y + 3.95, .23, 0, '#f1efe8', '#2b2e34');
      for (const [x, col] of [[-9, 0x2f6fb0], [9, ROH]]) { B(x - 2.6, y, -.05, x + 2.6, y + 2.8, .14, TUME); B(x - 2.45, y + .25, .14, x + 2.45, y + 2.65, .16, 0xfff2cc);
        for (const e of [-1.5, 0, 1.5]) { K.mesh(K.cyl(.14, .24, .8, 8), K.mat(e ? col : KOLLANE), x + e, y + 1.25, .3); K.mesh(new T.SphereGeometry(.14, 8, 6), K.mat(0xe4b08c), x + e, y + 1.85, .3); B(x + e - .03, y + .25, .27, x + e + .03, y + .85, .33, TUME); }
        silt(K, x < 0 ? 'ALLAHINDLUS -70%' : 'UUS HOOAEG', 3.6, .45, x, y + 2.4, .35, 0, '#c4202c'); }
      K.uks(0, .3, 0, { to: 'pood', label: 'Mine Tsentraaži', y, w: 2.6 });
      { const x = 6.6, z = 13.2, h = maa(x, z); for (const e of [-1.5, 1.5]) B(x + e - .08, h - .3, z - .08, x + e + .08, h + 3.2, z + .08, HALL, true); B(x - 1.9, h + 2, z - .1, x + 1.9, h + 3.2, z + .1, PUNANE); silt(K, 'TSENTRAAŽ', 3.6, .9, x, h + 2.6, z + .11, 0, '#c4202c'); silt(K, 'TSENTRAAŽ', 3.6, .9, x, h + 2.6, z - .11, PI, '#c4202c'); }
      for (let i = 0; i < 4; i++) K.asi('kary', 6.8, 1.2 + i * .34, H2, { y: maa(6.8, 1.5) });
      for (const x of [-4.2, 4.2]) { const h = maa(x, 3.2); B(x - .6, h - .2, 2.9, x + .6, h + .55, 3.5, TUME, true); for (let i = 0; i < 5; i++) K.mesh(new T.SphereGeometry(.2, 6, 5), K.mat(i % 2 ? ROH : 0x2f6a30), x - .4 + i * .2, h + .66, 3.2); }
      const lill = K.inimene({ x: -7.6, z: 3, y: maa(-7.6, 3), a: .2, pose: 'seisab', nimi: 'lillemüüja Tamara', look: { age: 62, woman: true, hair: 0x8a4a2a, top: ROH }, jutt: ['tulbid, värsked', 'naisele või endale', 'kolm õit, mitte kaks', 'tsentraal on linna süda'] });
      for (let i = 0; i < 3; i++) { const x = -9 - i * .55, h = maa(x, 3.3); K.mesh(K.cyl(.2, .16, .4, 8), K.mat(HALL), x, h + .2, 3.3); for (let j = 0; j < 5; j++) K.mesh(new T.SphereGeometry(.09, 6, 5), K.mat([PUNANE, KOLLANE, 0xe06aa0][i]), x + Math.sin(j * 1.26) * .12, h + .6 + j % 2 * .07, 3.3 + Math.cos(j * 1.26) * .12); }
      K.takista(-10.4, y - .5, 3.05, -8.75, y + .7, 3.55);
      K.tegu({ id: 'lill', x: -7.6, z: 4.2, y: maa(-7.6, 4.2), r: 1.3, label: 'Osta lill 3 €', fn() { const g = K.G, s = K.o; if (!g.maksa(3)) return g.say(lill, 'ilma rahata ainult nuusuta'); g.say(lill, K.pick(['anna kellelegi', 'vette pane', 'ilus poiss, ilus lill']), 2.6); if (!s.lill) { s.lill = 1; g.add(30, 'ostsid lille'); } } });
    },
    sees: {
      pood: {
        h: 3.9, tee(K) {
          const x0 = -13, x1 = 13, z0 = -18, B = tuba(K, x0, x1, z0, 3.9, 0xd8d4cc, 0xeceae2);
          B(-2.2, 0, -.06, 2.2, 2.9, 0, TUME); for (const x of [-1.05, 1.05]) B(x - .95, .1, -.08, x + .95, 2.75, -.06, KLAAS);
          K.uks(0, -.2, PI, { to: null, label: 'Mine välja', w: 2.6 });
          silt(K, 'MAKSIIMA', 7, .9, 0, 3.25, z0 + .03, 0, '#2f6fb0');
          for (const x of [-8, -3.5, 1]) for (const z of [-13, -9]) K.asi('riiul_pood', x, z, 0, { w: 3 });
          for (const x of [-10, -5]) K.asi('kylmlett', x, z0 + .7, 0, { w: 3.6 });
          K.asi('leivariiul', 5.5, z0 + .5, 0, { w: 3 }); K.asi('puuviljalett', 6.5, -11, H2, {}); K.asi('puuviljalett', 6.5, -8.5, H2, {});
          for (const z of [-4.2, -7]) K.asi('kassalint', -8, z, H2, {});
          const kassa = K.inimene({ x: -9.2, z: -4.2, a: H2, pose: 'tootab', nimi: 'kassapidaja Jelena', look: { age: 34, woman: true, hair: 0x2a1c14, top: 0x2f6fb0 }, jutt: ['kliendikaart on v', 'kotti soovite', 'kas see on kõik', 'kleepse kogute'] });
          utle(K, 'kassas', -6.6, -4.2, 'Seisa sabas', kassa, ['järgmine, palun', 'kaalumata banaan, tagasi', 'kilekott 10 senti'], 15, 'ootasid kassasabas');
          osta(K, 'leib', 5.5, z0 + 1.9, 'Osta saiake', 1, null, ['kaneeliga', 'söödud enne kassat', 'hea ja kleepuv'], 15, 'sõid poes saiakese');
          osta(K, 'mandariin', 4.6, -9.8, 'Osta mandariine', 2, null, ['lõhnab jõulude järele', 'kivid sees', 'üks oli pehme'], 15, 'ostsid mandariine');
          osta(K, 'kali', -5, z0 + 2, 'Joo kalja', 1, null, ['külm ja magus', 'mullid ninna', 'peaaegu õlu'], 10, 'jõid poes kalja');
          const proov = K.inimene({ x: -1.2, z: -11, a: -H2, pose: 'seisab', nimi: 'promotädi Olga', look: { age: 45, woman: true, hair: 0xd8b060, top: PUNANE }, jutt: ['maitske uut vorsti', 'täna kaks ühe hinnaga', 'proovimine on tasuta', 'ärge võtke kolme'] });
          B(-.3, 0, -11.4, .5, .9, -10.6, PUNANE, true); for (let i = 0; i < 6; i++) B(-.2 + i % 3 * .22, .9, -11.25 + (i >> 1) * .2, -.08 + i % 3 * .22, .96, -11.13 + (i >> 1) * .2, 0xb05a4a);
          utle(K, 'proov', 1.4, -11, 'Proovi vorsti', proov, ['võta veel üks', 'see on päris liha v', 'nüüd pead ostma'], 20, 'sõid tasuta vorsti');
          for (let i = 0; i < 8; i++) B(10.2, 0, -10.6 - i * .5, 12.6, .22 * (i + 1), -10.1 - i * .5, HALL); B(12.6, 0, -14.6, 12.75, 2.8, -10.1, KLAAS); B(10.05, 0, -14.6, 10.2, 2.8, -10.1, KLAAS); K.takista(10, 0, -14.6, 12.8, 2.5, -10.1);
          silt(K, 'II KORRUS ↑ RÕIVAD', 3, .45, 11.4, 3.2, -10.2, 0, '#2b2e34'); K.uks(11.4, -9.9, 0, { to: 'ulemine', label: 'Mine üles', w: 2 });
          K.valgus(-6, 3.3, -8, 0xfff6ea, 7, 14); K.valgus(6, 3.3, -8, 0xfff6ea, 7, 14); K.valgus(0, 3.3, -14, 0xfff6ea, 5, 12);
        }
      },
      ulemine: {
        h: 3.6, tee(K) {
          const x0 = -13, x1 = 13, z0 = -18, B = tuba(K, x0, x1, z0, 3.6, 0x9a7a5a, 0xf0e6da);
          B(10.2, 0, -10, 12.6, .03, -8, TUME); B(10.05, 0, -10, 10.2, 1, -6, KLAAS, true); B(12.6, 0, -10, 12.75, 1, -6, KLAAS, true);
          silt(K, '↓ TOIDUPOOD', 2.4, .4, 11.4, 2.6, -11.9, 0, '#2b2e34'); K.uks(11.4, -10, 0, { to: 'pood', label: 'Mine alla', w: 1.6 });
          for (const [x, z] of [[-8, -5], [-8, -9], [-3, -5], [-3, -9]]) K.asi('riidestange', x, z, 0, {});
          for (const x of [-11.8, -10.6, -9.4]) K.asi('mannekeen', x, z0 + .9, 0, {});
          silt(K, 'RÕIVAD · ОДЕЖДА', 5, .6, -6, 2.9, z0 + .03, 0, '#c4202c'); silt(K, 'MÄNGUASJAD', 4, .6, 6, 2.9, z0 + .03, 0, '#2f8a5a');
          for (const [a, c] of [[x0, x0 + .1], [x0 + 2, x0 + 2.1]]) B(a, 0, -15, c, 2.3, -13.4, PUIT, true); B(x0, 0, -15.1, x0 + 2.1, 2.3, -15, PUIT, true); B(x0 + .1, .4, -13.45, x0 + .9, 2.2, -13.4, PUNANE);
          const myyja = K.inimene({ x: -9.5, z: -13.6, a: .6, pose: 'seisab', nimi: 'müüja Kristi', look: { age: 27, woman: true, hair: 0x6a3a1a, top: TUME }, jutt: ['saan aidata v', 'see on teie suurus', 'proovikabiin on vaba', 'sulgeme kell seitse'] });
          utle(K, 'proovi', x0 + 2.9, -14.2, 'Proovi pükse selga', myyja, ['istub nagu valatud', 'natuke lühike, mine', 'te jäite kinni v'], 25, 'proovisid pükse');
          for (const z of [-15.5, -12.5]) { B(3, 0, z - .3, 9, .7, z + .3, VALGE, true); for (let i = 0; i < 7; i++) { const c = K.mat([PUNANE, KOLLANE, ROH, 0x2f6fb0][i % 4]); K.mesh(i % 2 ? new T.SphereGeometry(.22, 8, 6) : new T.BoxGeometry(.34, .34, .34), c, 3.5 + i * .83, .92, z); } }
          const poiss = K.inimene({ x: 5.5, z: -10.8, a: PI, pose: 'seisab', nimi: 'väike Artur', look: { age: 9, hair: 0xd8b060, top: KOLLANE }, jutt: ['ma tahan seda autot', 'ema ütles ei', 'see karu on suurem kui mina'] });
          utle(K, 'karu', 7.8, -14, 'Pigista mängukaru', null, ['PIIKS', 'ta ütleb я тебя люблю', 'silm tuli ära'], 15, 'pigistasid karu');
          utle(K, 'auto', 4.4, -10.8, 'Näita oma Opelit', poiss, ['minu mänguauto on uuem', 'kas see sõidab v', 'lahe, üleni roostes']);
          for (const [x, z] of [[4, -4], [8, -4.5]]) { K.mesh(K.cyl(.5, .5, .05, 12), K.mat(VALGE), x, .76, z); K.mesh(K.cyl(.06, .2, .76, 8), K.mat(TUME), x, .38, z); K.ring(x, z, .45, 0, .8); K.asi('tool', x, z - .9, 0, {}); K.asi('tool', x, z + .9, PI, {}); }
          K.asi('kohvimasin', 12.3, -3.5, -H2, { y: 1 }); B(11.9, 0, -4.4, 12.9, 1, -2.4, PUIT, true);
          osta(K, 'kohv', 10.8, -3.4, 'Joo kohvi', 2, null, ['vahuga, peen värk', 'kõrvetas keele', 'nüüd jaksab edasi'], 15, 'jõid Tsentraaži kohvi');
          K.valgus(-6, 3, -8, 0xfff0e0, 7, 14); K.valgus(6, 3, -8, 0xfff0e0, 7, 14);
        }
      }
    }
  });
}
