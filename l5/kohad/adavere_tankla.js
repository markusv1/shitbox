// The roadside stop of Adavere ("Aleksella") on the Tallinn-Tartu road: the eating house of the map with pumps on its car park, a sausage counter and the queue to the only toilet. Frame: the house's south door, +z out.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const VA = 0xf4f1e8, SIN = 0x1c4a9c, KOLL = 0xf2a21c, TUME = 0x2b2a2e, HALL = 0x9da2a8, PUIT = 0x85522c, WC = 0xbfd8dc;
  const abi = K => ({ B: (a, b, c, d, e, f, m, s = false) => K.box(a, b, c, d, e, f, K.mat(m), s), silt: (t, w, h, x, y, z, a, bg = '#1c4a9c', fg = '#ffffff') => { const q = K.silt(t, w, h, { bg, fg }); q.position.set(x, y, z); q.rotation.y = a; return q; } });
  Koht({
    id: 'adavere_tankla', nimi: 'Adavere tankla', x: 68120.9, z: 79124.2, a: .384, r: 40, kaugus: 400, etak: [242064], jata: true, takso: [68118, 79142, -1.95],
    valis(K) {
      const { B, silt } = abi(K), G = () => K.G, o = K.o, maa = (x, z) => K.G?.W?.ground ? K.G.W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      B(-4, 2.8, -.05, 2.2, 3.45, .25, SIN); silt('ALEKSELLA', 3.6, .55, -.9, 3.12, .27, 0); silt('VIINERISAI · KOHV · WC', 3.6, .34, -.9, 2.62, .12, 0, '#f2a21c', '#202020');
      K.uks(0, .1, 0, { to: 'pood', label: 'Mine tanklasse', w: 1.4 });
      const h = maa(-19, 9);
      for (const x of [-23, -15]) B(x - .18, h - .6, 8.8, x + .18, h + 4.6, 9.2, VA, true);
      B(-25, h + 4.6, 5.5, -13, h + 5.3, 12.5, VA); B(-25.05, h + 4.75, 5.45, -12.95, h + 4.98, 12.55, SIN); silt('ALEKSELLA', 4.4, .6, -19, h + 5.02, 12.57, 0); silt('ALEKSELLA', 4.4, .6, -19, h + 5.02, 5.43, PI);
      for (const x of [-21.4, -16.6]) { B(x - .8, h - .4, 8.3, x + .8, h + .14, 9.7, HALL); B(x - .4, h + .14, 8.6, x + .4, h + 1.8, 9.4, x < -19 ? SIN : KOLL, true); for (const s of [-1, 1]) silt(x < -19 ? '95' : 'D', .5, .35, x, h + 1.4, 9 + s * .42, s > 0 ? 0 : PI, '#10141c', '#9fe07a'); K.tegu({ id: 'tankur' + (x < -19), x, z: 7.3, y: h, r: 1.1, label: 'Uuri tankurit', fn() { const g = G(); g.fx('click'); g.say(g.P, K.pick(['püstol on kleepuv', 'kütus tilgub ketsidele', 'viie euro eest saab Põltsamaale', 'näidik näitab kurba nägu']), 2.4); } }); }
      { const x = -28, z = 12, y = maa(x, z); B(x - .14, y - .5, z - .14, x + .14, y + 3.4, z + .14, HALL, true); B(x - .12, y + 3.4, z - 1.1, x + .12, y + 5.6, z + 1.1, SIN); for (const s of [-1, 1]) silt('ALEKSELLA\n95  1.81\nD  1.71\nviiner 2', 2, 2, x + s * .14, y + 4.5, z, s * H2, '#10141c', '#ffd23f');
        K.tegu({ id: 'hind', x: x + 1.2, z, y: maa(x + 1.2, z), r: 1.3, label: 'Vaata hindu', fn() { const g = G(); g.say(g.P, K.pick(['viiner on kallim kui bensiin', 'maanteel pole valikut', 'numbrid vilguvad südames']), 2.4); } }); }
      { const x = -6.5, z = 3, y = maa(x, z); B(x - 1.1, y + .7, z - .45, x + 1.1, y + .78, z + .45, PUIT); for (const s of [-1, 1]) { B(x - 1.1, y + .42, z + s * .8 - .18, x + 1.1, y + .49, z + s * .8 + .18, PUIT); K.iste(x, z + s * .8, s > 0 ? PI : 0, { h: .5, y }); } for (const e of [-.9, .8]) B(x + e, y - .2, z - .9, x + e + .1, y + .7, z + .9, TUME); K.takista(x - 1.1, y, z - .95, x + 1.1, y + .76, z + .95);
        const perek = K.inimene({ x: -9, z: 3, y: maa(-9, 3), a: H2, pose: 'seisab', nimi: 'isa Indrek', look: { age: 41, hair: 0x5a3a2a, top: 0x3a7a5a, glasses: 1 }, jutt: ['lapsed tahtsid jälle pissile', 'kümme kilomeetrit ja jälle nälg', 'auto on kotte täis, mina ka'] });
        K.tegu({ id: 'indrek', x: -9, z: 4.4, y, r: 1.1, label: 'Küsi kuhu sõit', fn() { const g = G(); g.say(perek, K.pick(['ämma juurde. aeglaselt', 'Tartusse, kui WC lubab', 'enam ei mäleta']), 2.6); } }); }
      { const x = 5, z = 2, y = maa(x, z); B(x - .45, y - .2, z - .45, x + .45, y + 1, z + .45, 0x3a5a3a, true); silt('PRÜGI', .7, .25, x, y + .7, z + .47, 0, '#f4f1e8', '#222222'); K.tegu({ id: 'urn', x, z: z + 1.2, y, r: 1, label: 'Sobra prügikastis', fn() { const g = G(); g.fx('clank'); g.say(g.P, K.pick(['kümme topsi ja üks sokk', 'sinepitops. tühi', 'mähe. ei sobra enam']), 2.4); } }); }
    },
    sees: {
      pood: {
        h: 3.2, tee(K) {
          const { B, silt } = abi(K), G = () => K.G, o = K.o;
          K.pind(-9, -8, 3, .1, 0); B(-9, -.2, -8, 3, 0, .1, 0xb8b4a8); B(-9, 3.2, -8, 3, 3.35, .1, VA);
          B(-9.2, 0, -8, -9, 3.2, .1, VA, true); B(3, 0, -8, 3.2, 3.2, .1, VA, true); B(-9.2, 0, -8.2, 3.2, 3.2, -8, VA, true); B(-9, 0, 0, -.75, 3.2, .2, VA, true); B(.75, 0, 0, 3, 3.2, .2, VA, true); B(-.75, 2.4, 0, .75, 3.2, .2, VA);
          K.uks(0, -.05, PI, { to: null, label: 'Mine välja', w: 1.4 });
          B(-9, 2.6, -8, 3, 2.85, -7.96, SIN); silt('VIINERISAI 3 €', 2.6, .4, -3.5, 2.3, -7.97, 0, '#f2a21c', '#202020');
          B(-6.4, 0, -6.2, -1.6, 1.05, -5.6, SIN, true); B(-6.5, 1.05, -6.3, -1.5, 1.11, -5.5, KOLL);
          for (let i = 0; i < 6; i++) K.mesh(K.cyl(.04, .04, .45, 6), K.mat(0xb0562a), -5.6 + i * .2, 1.24, -5.9).rotation.x = H2; B(-5.8, 1.11, -6.15, -4.4, 1.19, -5.65, HALL);
          K.asi('kohvimasin', -7.8, -7.4, 0, { y: .9 }); B(-8.4, 0, -7.9, -7.2, .9, -7, PUIT, true);
          K.asi('kylmkapp', .6, -7.5, 0, { n: 3 }); K.asi('riiul_pood', -8.5, -3.6, H2, { w: 3.6 });
          const myyja = K.inimene({ x: -3.6, z: -7, a: 0, pose: 'seisab', nimi: 'müüja Kaie', look: { age: 57, female: 1, hair: 0xc8b070, top: SIN, glasses: 1 }, jutt: ['viiner tahab veel keerata', 'sinep või ketšup v', 'WC järjekord algab seal', 'võtit ei anna, uks on lahti'] });
          K.tegu({ id: 'viiner', x: -4.9, z: -4.7, r: 1, label: 'Söö viinerisai, 3 €', fn() { const g = G(); if (!g.maksa(3)) return g.say(myyja, 'viiner pole heategevus', 2.4); g.fx('gulp'); g.say(g.P, K.pick(['viiner tegi naks', 'sai oli eilne, tunne tänane', 'ketšup särgil']), 2.4); o.v = (o.v || 0) + 1; if (o.v == 1) g.add(40, 'sõid Adavere viinerisaia'); } });
          K.tegu({ id: 'kohv', x: -7.8, z: -6, r: 1.1, label: 'Joo kohvi, 2 €', fn() { const g = G(); if (!g.maksa(2)) return g.say(myyja, 'raha pole, vesi on kraanis', 2.4); g.fx('gulp'); g.say(g.P, 'nüüd on WC asja ka', 2.4); o.k = (o.k || 0) + 1; if (o.k == 1) g.add(20, 'jõid maanteekohvi'); } });
          K.tegu({ id: 'olu', x: .6, z: -6.4, r: 1.2, label: 'Võta õlu, 2 €', fn() { const g = G(); if (!g.maksa(2)) return g.say(myyja, 'see pole tasuta riiul', 2.4); g.take('beer'); g.say(myyja, 'kaasa, mitte siin', 2.4); } });
          silt('WC →', .9, .35, 2.96, 2.3, -1.6, -H2, '#f4f1e8', '#222222'); B(2.9, 0, -4.2, 3, 2.2, -3, PUIT); K.uks(2.9, -3.6, -H2, { to: 'wc', label: 'Mine WC-sse', w: 1.1 });
          const jarg = [['tädi Milvi', 1.7, -3.2, { age: 68, female: 1, hair: 0xd0d0d0, top: 0x7a3a5a }, 'ma olen siin teisipäevast'], ['bussijuht', .9, -2.6, { age: 50, hair: 0x333333, belly: .4, top: 0x35607a }, 'mu buss ootab. las ootab'], ['poiss kottpükstes', .2, -1.9, { age: 24, hair: 0x6a4a2a, top: 0x555a3a }, 'ära trügi, ma hoian ennast']].map(([nimi, x, z, look, t]) => K.inimene({ x, z, a: H2, pose: 'seisab', nimi, look, jutt: [t] }));
          K.tegu({ id: 'jarg', x: -.6, z: -2.8, r: 1.1, label: 'Küsi kes on viimane', fn() { const g = G(); g.say(jarg[2], K.pick(['mina. sina oled pärast mind', 'viimane olin mina, nüüd oled sina', 'järjekord on Tartuni']), 2.6); if (!o.j) { o.j = 1; g.add(30, 'võtsid järjekorra'); } } });
          K.valgus(-6, 2.8, -4, 0xfff0d8, 9, 11); K.valgus(0, 2.8, -4, 0xfff0d8, 9, 11);
        }
      },
      wc: {
        h: 2.6, tee(K) {
          const { B, silt } = abi(K), G = () => K.G;
          K.pind(3.3, -5, 6.3, -2, 0); B(3.3, -.2, -5, 6.3, 0, -2, 0x8a9a9c); B(3.3, 2.6, -5, 6.3, 2.75, -2, VA);
          B(3.1, 0, -5, 3.3, 2.6, -2, WC, true); B(6.3, 0, -5, 6.5, 2.6, -2, WC, true); B(3.1, 0, -5.2, 6.5, 2.6, -5, WC, true); B(3.1, 0, -2, 6.5, 2.6, -1.8, WC, true);
          B(3.3, 0, -4.2, 3.34, 2.2, -3, PUIT); K.uks(3.35, -3.6, H2, { to: 'pood', label: 'Mine poodi tagasi', w: 1.1 });
          K.asi('pott', 5.8, -4.4, -H2); K.asi('kraanikauss', 5.9, -2.6, -H2);
          silt('UKS EI LUKUSTU\nlaula valjult', 1.3, .6, 4.6, 1.6, -4.98, 0, '#f4f1e8', '#222222'); silt('GEG OLI SIIN', 1, .25, 5.4, 1.2, -2.02, PI, '#bfd8dc', '#2a3a6a');
          K.tegu({ id: 'pott', x: 4.9, z: -4.4, r: .9, label: 'Kasuta peldikut', fn() { const g = G(), q = g.varu.nupud; if (q) q.kusi = 0; g.fx('splash'); g.say(g.P, K.pick(['ohh. seda ootasin', 'prilllaud oli soe. imelik', 'ukse taga juba koputatakse']), 2.4); if (!K.o.wc) { K.o.wc = 1; g.add(30, 'said Adavere WC-sse'); } } });
          K.tegu({ id: 'kraan', x: 5, z: -2.7, r: .9, label: 'Pese käsi', fn() { const g = G(); g.fx('splash'); g.say(g.P, K.pick(['külm vesi ainult', 'seep on legend']), 2.2); } });
          K.valgus(4.8, 2.3, -3.5, 0xeaf4ff, 5, 6);
        }
      }
    }
  });
}
