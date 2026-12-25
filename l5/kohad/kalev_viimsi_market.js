// Viimsi's local shopping centre: the dark house from the map stays with a lit sign over the door; inside a food shop where the basket fills up and is paid at the till. Frame: the main door, +z out.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, VA = 0xeef0ee, PU = 0xc0302a, TUM = 0x25282c;
  Koht({
    id: 'kalev_viimsi_market', nimi: 'Viimsi Marketikas', x: 4876.9, z: -8714.2, a: 5.672, r: 45, kaugus: 300, etak: [6941263], jata: true, takso: [4840, -8720, -2.19],
    valis(K) {
      const B = (x0, y0, z0, x1, y1, z1, col) => K.box(x0, y0, z0, x1, y1, z1, K.mat(col), false);
      const s = K.silt('VIIMSI MARKETIKAS', 6, .8, { bg: '#c0302a', fg: '#ffffff', helk: .8 }); s.position.set(0, 3.9, .22);
      B(-3.1, 3.45, 0, 3.1, 4.35, .2, TUM); B(-2, 2.85, 0, 2, 3, 1.5, PU);
      B(-1.1, 0, 0, 1.1, 2.6, .05, 0x8ab0c0); for (const x of [-1.1, 0, 1.1]) B(x - .04, 0, .05, x + .04, 2.6, .08, TUM);
      K.uks(0, .15, 0, { to: 'pood', label: 'Mine poodi', w: 1.8 });
    },
    sees: {
      pood: {
        h: 3.6, tee(K) {
          const G = () => K.G, o = K.o, c = x => K.mat(x), B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(col), s);
          K.pind(-8, -13, 8, 0, 0); B(-8, -.2, -13, 8, 0, 0, 0xc8c4bc); B(-8, 3.6, -13, 8, 3.75, 0, VA);
          B(-8.2, 0, -13, -8, 3.6, 0, VA, true); B(8, 0, -13, 8.2, 3.6, 0, VA, true); B(-8, 0, 0, 8, 3.6, .2, VA, true); B(-8, 0, -13.2, 8, 3.6, -13, VA, true);
          B(-8, 2.8, -13, 8, 3.2, -12.97, PU); B(-1.1, 0, 0, 1.1, 2.6, -.02, 0x8ab0c0);
          for (const x of [-4, 4]) for (const z of [-3.5, -9.5]) { B(x - 1.2, 3.5, z - .15, x + 1.2, 3.6, z + .15, 0xfffdf0); K.valgus(x, 3.1, z, 0xf4f6ff, 5, 9); }
          K.uks(0, -.08, PI, { to: null, label: 'Mine välja', w: 1.8 });
          for (const [x, z, w] of [[-3, -6, 3], [-3, -8.6, 3], [2, -8.6, 3]]) K.asi('riiul_pood', x, z, 0, { w });
          K.asi('leivariiul', -6.5, -12.6, 0); K.asi('leivariiul', -4.8, -12.6, 0); K.asi('kylmkapp', -1.5, -12.5, 0, { n: 4 }); K.asi('kylmlett', 3, -12.4, 0); K.asi('lihalett', 6, -12.4, 0); K.asi('puuviljalett', 5.5, -6, H2);
          for (const [x, z] of [[-7, -1.2], [-6.2, -1.2]]) K.asi('kary', x, z, PI);
          K.asi('kassalint', 4.6, -2.6, H2); K.asi('kassa', 3.5, -2.6, -H2, { y: .9 });
          const silt = (t, x, y, z) => { const s = K.silt(t, 1.5, .32, { bg: '#25282c', fg: '#ffe070' }); s.position.set(x, y, z); };
          silt('LEIB JA SAI', -5.6, 2.45, -12.9); silt('KASSA', 5.8, 2.4, -12.9);
          // things that go into the basket
          const sum = () => o.korv?.n || 0;
          [['leib', -5.6, -11.5, 'leiba', 2, 'soe, veel praksub'], ['piim', -1.5, -11.3, 'piima', 1, 'kuupäev on veel ees'], ['juust', 3, -11.2, 'juustu', 4, 'auke rohkem kui juustu'], ['vorst', 6, -11.1, 'vorsti', 3, 'koer vaatab kadedalt'], ['komm', -3, -4.9, 'komme', 2, 'üks läks kohe suhu'], ['kartul', -3, -7.3, 'krõpse', 2, 'kott on pool õhku'], ['supp', 2, -7.3, 'purgisuppi', 2, 'õhtusöök lahendatud'], ['mandariin', 4.1, -6, 'mandariine', 3, 'jõululõhn taskus']].forEach(([id, x, z, mis, hind, utle]) => K.tegu({ id, x, z, r: .9, label: `Pane korvi ${mis}`, fn() { const g = G(), k = o.korv ||= { n: 0, eur: 0, mis: {} }; if (k.mis[id]) return g.say(g.P, 'juba korvis', 1.8); k.mis[id] = 1; k.n++; k.eur += hind; g.fx('clank'); g.say(g.P, k.n == 8 ? 'KORV ON TÄIS' : utle, 2.2); if (k.n == 8 && !o.tais) { o.tais = 1; g.add(60, 'ladusid korvi ääreni täis'); } } }));
          const kassa = K.inimene({ x: 6, z: -2.6, a: -H2, pose: 'tootab', nimi: 'Reet', look: { age: 45, woman: true, hair: 0x3a2014, top: 0xc0302a }, jutt: ['kliendikaart on v', 'kotti soovite v', 'iseteenindus on seal, kus mind pole'] });
          K.tegu({ id: 'maksa', x: 3.2, z: -2.2, r: 1.1, label: () => sum() ? `Maksa korv (${o.korv.eur} €)` : 'Küsi kassast', fn() { const g = G(); if (!sum()) return g.say(kassa, 'korv on tühi, kallis', 2.4); if (!g.maksa(o.korv.eur)) { o.korv = null; return g.say(kassa, 'raha ei jätku. panen tagasi', 2.6); } g.fx('clank'); g.say(kassa, `${o.korv.n} asja. tšekk on pikem kui sina`, 2.8); o.korv = null; if (!o.makstud) { o.makstud = 1; g.add(50, 'tegid Viimsis suurostu'); } } });
          K.inimene({ x: .2, z: -10.5, a: 2.4, pose: 'seisab', nimi: 'Urmas', look: { age: 48, hair: 0x6a5a4a, top: 0x3a5a7a }, jutt: ['naine saatis piima järele', 'unustasin, mis ma unustasin', 'siin näeb kogu Viimsit'] });
        }
      }
    }
  });
}
