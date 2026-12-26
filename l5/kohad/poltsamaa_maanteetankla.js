// The petrol station at the Põltsamaa crossroads halfway between Tallinn and Tartu ("Ollerex"): pumps under a canopy before the house of the map, a shop with pies behind its door. Frame: the house's door, +z out to the pumps.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const VA = 0xf4f1e8, PUN = 0xc8362c, KOLL = 0xf2c21c, TUME = 0x2b2a2e, HALL = 0x9da2a8, PUIT = 0x85522c;
  const abi = K => ({ B: (a, b, c, d, e, f, m, s = false) => K.box(a, b, c, d, e, f, K.mat(m), s), silt: (t, w, h, x, y, z, a, bg = '#c8362c', fg = '#ffffff') => { const q = K.silt(t, w, h, { bg, fg }); q.position.set(x, y, z); q.rotation.y = a; return q; } });
  Koht({
    id: 'poltsamaa_maanteetankla', nimi: 'Ollerexi tankla', x: 73432.2, z: 83628.3, a: 1.03, r: 34, kaugus: 400, etak: [357236], jata: true, takso: [73456, 83643, 0.2],
    valis(K) {
      const { B, silt } = abi(K), G = () => K.G, o = K.o, maa = (x, z) => K.G?.W?.ground ? K.G.W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      B(-4.3, 2.9, -.05, 4.3, 3.55, .3, PUN); silt('OLLEREX', 3.6, .55, 0, 3.22, .32, 0); silt('KOHV · PIRUKAD · WC', 3.6, .34, 0, 2.7, .12, 0, '#f2c21c', '#202020');
      K.uks(0, .1, 0, { to: 'pood', label: 'Mine tanklapoodi', w: 1.4 });
      const h = maa(0, 11);
      for (const x of [-5, 5]) B(x - .18, h - .5, 10.8, x + .18, h + 4.6, 11.2, VA, true);
      B(-7, h + 4.6, 7.5, 7, h + 5.3, 14.5, VA); B(-7.05, h + 4.75, 7.45, 7.05, h + 4.98, 14.55, PUN); silt('OLLEREX', 4, .6, 0, h + 5.02, 14.57, 0); silt('OLLEREX', 4, .6, 0, h + 5.02, 7.43, PI);
      for (const x of [-2.4, 2.4]) { B(x - .8, h - .3, 10.3, x + .8, h + .14, 11.7, HALL); B(x - .4, h + .14, 10.6, x + .4, h + 1.8, 11.4, x < 0 ? PUN : KOLL, true); for (const s of [-1, 1]) silt(x < 0 ? '95' : 'D', .5, .35, x, h + 1.4, 11 + s * .42, s > 0 ? 0 : PI, '#10141c', '#9fe07a'); K.tegu({ id: 'tankur' + (x < 0), x, z: 9.3, y: h, r: 1.1, label: 'Uuri tankurit', fn() { const g = G(); g.fx('click'); g.say(g.P, K.pick(['opel joob rohkem kui mina', 'hind muutus kui vaatasin', 'pool teed on veel minna', 'täis paaki pole ta näinud']), 2.4); } }); }
      { const x = 9.5, z = 16, y = maa(x, z); B(x - .14, y - .4, z - .14, x + .14, y + 3.4, z + .14, HALL, true); B(x - 1.1, y + 3.4, z - .12, x + 1.1, y + 5.6, z + .12, PUN); for (const s of [-1, 1]) silt('OLLEREX\n95  1.79\nD  1.69\npirukas 2', 2, 2, x, y + 4.5, z + s * .14, s > 0 ? 0 : PI, '#10141c', '#ffd23f');
        K.tegu({ id: 'hind', x, z: z - 1.2, y, r: 1.3, label: 'Vaata hindu', fn() { const g = G(); g.say(g.P, K.pick(['Tartus on senti võrra odavam', 'pirukas on ainus aus hind', 'sõidame tühjalt edasi']), 2.4); } }); }
      { const x = -5.5, z = 3, y = maa(x, z); B(x - 1, y + .42, z - .25, x + 1, y + .5, z + .25, PUIT); for (const e of [-.9, .8]) B(x + e, y - .2, z - .2, x + e + .1, y + .42, z + .2, TUME); K.takista(x - 1, y, z - .25, x + 1, y + .46, z + .25); K.iste(x, z, 0, { h: .5, y });
        const juht = K.inimene({ x: -7.6, z: 4, y: maa(-7.6, 4), a: .9, pose: 'joob', nimi: 'rekkajuht Arvo', look: { age: 52, hair: 0x8a8a8a, stache: true, belly: .5, top: 0x35607a }, jutt: ['Tallinnast tulen, Tartusse lähen', 'või vastupidi. vaatan kaarti', 'siin saab sooja piruka', 'kaheksa tundi ja üks kohv'] });
        K.tegu({ id: 'arvo', x: -7, z: 5.2, y, r: 1.2, label: 'Küsi teed', fn() { const g = G(); g.say(juht, K.pick(['otse. kogu aeg otse', 'kui näed Tartut, oled üle sõitnud', 'mina jään siia, sina mine']), 2.6); if (!o.tee) { o.tee = 1; g.add(20, 'küsisid rekkajuhilt teed'); } } }); }
      { const y = maa(6.5, 2); for (let i = 0; i < 6; i++) K.mesh(K.cyl(.17, .17, .85, 8), K.mat(i % 2 ? PUN : HALL), 5.2 + i * .4, y + .42, 2); K.takista(5, y, 1.75, 7.5, y + .9, 2.25);
        K.tegu({ id: 'gaas', x: 6.2, z: 3.2, y, r: 1.2, label: 'Koputa gaasiballooni', fn() { const g = G(); g.fx('clank'); g.say(g.P, K.pick(['täis. hea et ei suitseta', 'tühi kõla, täis hind']), 2.2); } }); }
    },
    sees: {
      pood: {
        h: 3, tee(K) {
          const { B, silt } = abi(K), G = () => K.G, o = K.o;
          K.pind(-4, -14, 4, .1, 0); B(-4, -.2, -14, 4, 0, .1, 0xc8c4b8); B(-4, 3, -14, 4, 3.15, .1, VA);
          B(-4.2, 0, -14, -4, 3, .1, VA, true); B(4, 0, -14, 4.2, 3, .1, VA, true); B(-4.2, 0, -14.2, 4.2, 3, -14, VA, true); B(-4, 0, 0, -.75, 3, .2, VA, true); B(.75, 0, 0, 4, 3, .2, VA, true); B(-.75, 2.4, 0, .75, 3, .2, VA);
          K.uks(0, -.05, PI, { to: null, label: 'Mine välja', w: 1.4 });
          B(-4, 2.4, -14, 4, 2.7, -13.96, PUN); silt('PIRUKAS ON SOE', 3, .4, 0, 2.2, -13.97, 0, '#f2c21c', '#202020');
          K.asi('kylmkapp', -1.6, -13.5, 0, { n: 4 }); K.asi('riiul_pood', -3.6, -8, H2, { w: 4 }); K.asi('riiul_pood', -.9, -8, H2, { w: 3 });
          B(1.6, 0, -9.6, 2.2, 1.05, -5, TUME, true); B(1.5, 1.05, -9.7, 2.3, 1.11, -4.9, KOLL); silt('KASSA', 1.4, .35, 1.58, .65, -7.3, -H2);
          B(1.7, 1.11, -6.4, 2.1, 1.5, -5.4, 0xbfe0f0); for (let i = 0; i < 4; i++) B(1.75, 1.14, -6.3 + i * .22, 2.05, 1.26, -6.15 + i * .22, 0xc8862c);
          K.asi('kohvimasin', 3.6, -11.4, -H2, { y: .9 }); B(3.2, 0, -12, 4, .9, -10.8, PUIT, true);
          const myyja = K.inimene({ x: 3, z: -7.6, a: -H2, pose: 'seisab', nimi: 'müüja Sirje', look: { age: 49, female: 1, hair: 0x9a4a2a, top: PUN }, jutt: ['kliendikaart on v', 'pirukad tulid just ahjust', 'WC on tasuta kui ostad', 'Tartusse veel tund', 'kes teist roolis on?'] });
          const OST = [['liha', 'Osta lihapirukas, 2 €', 2, .9, -5.6, 'liha oli täitsa olemas', 'sõid tanklapiruka'], ['kohv', 'Joo kohvi, 2 €', 2, 3, -11.4, 'silmad lahti Tartuni', 'jõid teekohvi'], ['viiner', 'Söö viinerisai, 3 €', 3, .9, -7.4, 'sinep läks pükstele', 'sõid viinerisaia']];
          for (const [id, label, hind, x, z, utle, tegi] of OST) K.tegu({ id, x, z, r: .9, label, fn() { const g = G(); if (!g.maksa(hind)) return g.say(myyja, 'raha pole, lõhna võid nuusutada', 2.4); g.fx('gulp'); g.say(g.P, utle, 2.4); o[id] = (o[id] || 0) + 1; if (o[id] == 1) g.add(30, tegi); } });
          K.tegu({ id: 'olu', x: -1.6, z: -12.4, r: 1.3, label: 'Võta õlu, 2 €', fn() { const g = G(); if (!g.maksa(2)) return g.say(myyja, 'see pole tasuta riiul', 2.4); g.take('beer'); g.say(myyja, 'roolis ei joo, eks', 2.4); } });
          B(-3.9, 0, -3.4, -2.6, .8, -2, PUIT, true); for (const z of [-3.9, -1.5]) { B(-3.6, 0, z - .25, -2.9, .45, z + .25, TUME, true); K.iste(-3.25, z, z < -2.7 ? 0 : PI, { h: .47 }); }
          silt('LOTO\nvõit on lähedal', 1.2, .8, -3.98, 1.8, -5, H2, '#f2c21c', '#202020');
          K.tegu({ id: 'loto', x: -2.9, z: -5, r: 1, label: 'Kraabi piletit, 1 €', fn() { const g = G(); if (!g.maksa(1)) return g.say(myyja, 'õnn maksab euro', 2.2); g.fx('click'); g.say(g.P, K.pick(['ei võitnud', 'jälle ei võitnud', 'kaks sama. kolmas on siil']), 2.4); } });
          K.valgus(-1.5, 2.6, -5, 0xfff0d8, 8, 10); K.valgus(0, 2.6, -11, 0xfff0d8, 8, 10);
        }
      }
    }
  });
}
