// Jõgeva kaubakas: the big shopping house on Kesk street, with the food shop and the coffee corner inside and the trolley bay before the door. Frame: the middle of the house, +z its front door (east-north-east), towards Kesk street.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const RING = [[27.4, -28], [27.3, 25.6], [-29, 25.6], [-27.9, -24.9], [3, -25.1], [3, -28]];
  const SEIN = 0xd9d4c8, TELL = 0xa4523a, TUME = 0x3a3e44, KLAAS = 0x56798a, VALGE = 0xf2f2ee, ROH = 0x2f7a4a;
  const silt = (K, t, w, h, x, y, z, a, o) => { const q = K.silt(t, w, h, o); q.position.set(x, y, z); q.rotation.y = a; };
  const ruum = (K, x0, z0, x1, z1, h, sein, porand) => { const B = (a, b, c, d, e, f, m, s = false) => K.box(a, b, c, d, e, f, K.mat(m), s); K.pind(x0, z0, x1, z1, 0); B(x0, -.2, z0, x1, 0, z1, porand); for (let x = x0 + 1.2; x < x1; x += 1.2) B(x, 0, z0, x + .02, .004, z1, 0xb8b4aa); B(x0, h, z0, x1, h + .15, z1, 0xdcdcd8); for (let x = x0 + 2.5; x < x1 - 1; x += 4.5) for (let z = z0 + 3; z < z1 - 2; z += 6) K.box(x - .15, h - .06, z - 1.2, x + .15, h, z + 1.2, K.mat(0xffffff, { emissive: 0xf0f4ff }), false); B(x0 - .2, 0, z0, x0, h, z1, sein, true); B(x1, 0, z0, x1 + .2, h, z1, sein, true); B(x0, 0, z0 - .2, x1, h, z0, sein, true); B(x0, 0, z1, x1, h, z1 + .2, sein, true); return B; };
  Koht({
    id: 'jogeva_kaubakas', nimi: 'Jõgeva kaubakas', x: 96772, z: 73433, a: 1.94, r: 60, kaugus: 400, etak: [9827790, 6084358], jata: false, takso: [96847, 73468, 0.37], tapp: [],
    valis(K) {
      const G = () => K.G, B = (a, b, c, d, e, f, m, s = false) => K.box(a, b, c, d, e, f, K.mat(m), s), maa = (x, z) => K.G?.W?.ground ? K.G.W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      for (let i = 0; i < RING.length; i++) { const [x0, z0] = RING[i], [x1, z1] = RING[(i + 1) % RING.length]; K.sein(x0, z0, x1, z1, { h: 9.6, y: -1.5, t: .3, m: K.mat(SEIN) }); K.sein(x0, z0, x1, z1, { h: .6, y: 7.7, t: .44, m: K.mat(TUME) }); K.sein(x0, z0, x1, z1, { h: 1.9, y: -1.5, t: .4, m: K.mat(TELL) }); }
      { const s = new T.Shape(RING.map(([x, z]) => new T.Vector2(x, -z))), g = new T.ShapeGeometry(s); g.rotateX(-H2); K.mesh(g, K.mat(0x55585c), 0, 8.1, 0); }
      for (const [x, z] of [[-14, -8], [8, 6], [14, -16]]) B(x - 2, 8.1, z - 1.4, x + 2, 9.1, z + 1.4, 0x9aa0a4);
      for (let x = -25; x < 25; x += 4) { B(x, 5, 25.7, x + 2.6, 6.8, 25.8, KLAAS); B(x + 1.27, 5, 25.78, x + 1.33, 6.8, 25.84, VALGE); }
      B(-10, 0, 25.7, 10, 3.6, 25.84, KLAAS); for (let x = -10; x <= 10.1; x += 2) B(x - .05, 0, 25.82, x + .05, 3.6, 25.9, TUME); B(-10, 2.8, 25.82, 10, 2.88, 25.9, TUME);
      for (let x = -26; x < -11; x += 4.6) { B(x, 1, 25.7, x + 3.2, 3.2, 25.8, KLAAS); silt(K, ['ÕLU', 'VORST', 'SOKID', 'KAPSAS'][Math.round((x + 26) / 4.6)], 2.4, .6, x + 1.6, 1.5, 25.83, 0, { bg: '#c0392b', fg: '#ffffff' }); }
      B(-11, 3.7, 25.6, 11, 4, 28.4, TUME); for (const x of [-10.7, -4, 4, 10.7]) B(x - .1, -.5, 28, x + .1, 3.7, 28.2, 0x9aa0a6, true);
      silt(K, 'KAUBAKAS', 13, 2, 0, 4.9, 28.45, 0, { bg: '#2f7a4a', fg: '#ffffff' }); silt(K, 'pood  ·  kohvinurk', 6, .55, 16, 4.2, 25.8, 0, { bg: '#3a3e44', fg: '#ffd98a' }); silt(K, 'KOHVINURK', 3.6, .7, 18, 3.3, 25.8, 0, { bg: '#4a2e1a', fg: '#ffd98a' });
      B(-1.3, 0, 25.82, 1.3, 2.75, 25.94, VALGE); for (const s of [-1, 1]) B(s * .06, .05, 25.9, s * 1.18, 2.6, 25.98, 0x9fc4d4);
      B(17.1, 0, 25.7, 18.9, 2.7, 25.86, 0x6a4a2c); B(17.35, 1.2, 25.84, 18.65, 2.4, 25.9, 0xffd9a0);
      K.uks(0, 26.1, 0, { to: 'pood', label: 'Mine poodi', w: 2.4 }); K.uks(18, 26, 0, { to: 'kohvik', label: 'Mine kohvinurka', w: 1.6 });
      { const y = maa(-8, 31); for (const x of [-10, -6]) B(x, y - .2, 29.6, x + .08, y + 1, 32.4, 0x9aa0a6, true); for (let i = 0; i < 4; i++) K.asi('kary', -8, 30 + i * .6, PI, { y });
        K.tegu({ id: 'karu', x: -8, z: 33, y, r: 1.4, label: 'Võta ostukäru', fn() { const g = G(), s = K.o; s.ka = (s.ka || 0) + 1; g.fx('clank'); g.say(g.P, K.pick(['neli kärru kinni koos', 'münt jäi sisse igaveseks', 'ratas karjub terve parkla peale']), 2.4); if (s.ka == 1) g.add(20, 'võitlesid käruga'); } }); }
      { const y = maa(8, 31); B(7, y - .3, 30, 9.4, y + .9, 31.4, 0xc89a5a, true); for (let i = 0; i < 9; i++) K.mesh(new T.SphereGeometry(.2, 8, 6), K.mat(0xc8ccd0 + (i % 2) * 0x102008), 7.3 + (i % 5) * .45, y + 1.05 + (i > 4 ? .22 : 0), 30.7); silt(K, 'hapukapsas 2 €', 2, .34, 8.2, y + .6, 31.45, 0, { bg: '#f4f2ea', fg: '#2a5a2a' });
        const m = K.inimene({ x: 8.2, z: 29.2, y: maa(8.2, 29.2), a: 0, pose: 'seisab', nimi: 'kapsatädi Vaike', look: { age: 69, woman: true, hair: 0xc8c0b4, top: 0x7a2a2a, skin: 0xe4b08c }, jutt: ['oma aia oma', 'külm teeb kapsa magusaks', 'proovi, ega ta hammusta'] });
        K.tegu({ id: 'kapsas', x: 8.2, z: 32.6, y: maa(8.2, 32.6), r: 1.4, label: 'Maitse hapukapsast 2 €', fn() { const g = G(); if (!g.maksa(2)) return g.say(m, 'proovimine ka maksab', 2.2); g.fx('gulp'); g.say(g.P, K.pick(['HAPU', 'vitamiinid lõid pähe', 'kõht teeb juba plaane']), 2.4); } }); }
      for (const x of [-16, 12.5]) { const y = maa(x, 28); B(x - 1, y + .42, 27.6, x + 1, y + .5, 28.1, 0xb8824a); B(x - 1, y + .55, 27.55, x + 1, y + .95, 27.62, 0xb8824a); for (const e of [-.85, .77]) B(x + e, y - .2, 27.65, x + e + .08, y + .42, 28.05, TUME); K.takista(x - 1, y, 27.55, x + 1, y + .48, 28.1); K.iste(x, 27.85, 0, { h: .5, y }); }
      for (const x of [-22, 22]) { const y = maa(x, 34); B(x - .07, y - .2, 34, x + .07, y + 4, 34.14, TUME, true); B(x - .55, y + 2.6, 34.05, x + .55, y + 3.9, 34.1, ROH); }
    },
    sees: {
      pood: {
        h: 4, tee(K) {
          const G = () => K.G, o = () => K.o, B = ruum(K, -18, 3, 13.8, 25.3, 4, 0xe8e6de, 0xd4d0c6);
          K.uks(0, 25.22, PI, { to: null, label: 'Mine õue', w: 2.4 }); B(13.73, 0, 16.2, 13.78, 2.4, 17.8, TUME); K.uks(13.7, 17, -H2, { to: 'kohvik', label: 'Mine kohvinurka' });
          for (const [x, z] of [[-11, 10], [7, 10], [-2, 20]]) K.valgus(x, 3.5, z, 0xf0f4ff, 9, 20);
          for (const x of [-12, -7, -2, 3]) for (const z of [9, 12, 15]) K.asi('riiul_pood', x, z, H2, { w: 2.8 });
          for (let x = -16; x < 9; x += 3.2) K.asi('kylmkapp', x, 3.5, 0, { n: 3 });
          for (const z of [7, 10.5, 14, 17.5]) K.asi('kylmlett', -17.4, z, H2, { w: 3 });
          K.asi('puuviljalett', -13, 20.5, 0); K.asi('puuviljalett', -9.5, 20.5, 0); K.asi('leivariiul', -5, 20.5, 0); K.asi('lihalett', 9.5, 4.4, 0, { w: 4 });
          for (const x of [4, 7]) K.asi('kassalint', x, 20.5, H2); K.asi('isekassa', 11, 20.5, PI); K.asi('korv', 3, 23.6, 0); K.asi('kary', -3.5, 23.6, 0);
          silt(K, 'ÕLU JA SIIDER', 3.4, .6, -10, 3.2, 3.3, 0, { bg: '#c0392b', fg: '#ffffff' }); silt(K, 'LETT', 1.8, .5, 9.5, 3.2, 3.05, 0, { bg: '#f4f4f0', fg: '#2f7a4a' });
          const myyja = K.inimene({ x: 5.5, z: 20.5, a: H2, pose: 'tootab', nimi: 'kassapidaja Aili', look: { age: 44, woman: true, hair: 0x3a2a1c, top: 0x2f7a4a, skin: 0xecc4a4 }, jutt: ['kaart v sularaha', 'kilekott maksab', 'järjekord on seal otsas', 'täna on ainult üks kassa ja see olen mina'] });
          K.tegu({ id: 'olu', x: -10, z: 4.8, r: 1.5, label: 'Võta õlu 2 €', fn() { const g = G(); if (!g.maksa(2)) return g.say(myyja, 'kõigepealt raha', 2.2); g.fx('gulp'); if (g.S) { g.S.drunk = Math.min(100, (g.S.drunk || 0) + 10); g.S.joodud = (g.S.joodud || 0) + 1; } g.say(g.P, K.pick(['riiulikülm', 'see oli proov', 'ahh, kaubakas']), 2.2); } });
          K.tegu({ id: 'vorst', x: 9.5, z: 6, r: 1.3, label: 'Küsi letist vorsti', fn() { const g = G(), s = o(); s.vo = (s.vo || 0) + 1; g.say(g.P, K.pick(['pool kilo seda punast', 'viil proovimiseks v', 'see vorst vaatas mind']), 2.4); if (s.vo == 3) g.add(30, 'sõid kolm proovivorsti'); } });
          K.tegu({ id: 'kaart', x: 11, z: 22.2, r: 1.3, label: 'Piiksuta iseteeninduses', fn() { const g = G(); g.fx('beep'); g.say(g.P, K.pick(['ootamatu ese kotialal', 'banaan on nüüd ananass', 'kaalub mind ka']), 2.4); } });
          K.tegu({ id: 'leib', x: -5, z: 22, r: 1.2, label: 'Nuusuta leiba', fn() { G().say(myyja, K.pick(['NINA EEMALE', 'kui nuusutad, siis ostad', 'see on eilne, nuusuta rahuga']), 2.4); } });
          const mees = K.inimene({ x: -4.5, z: 12, a: 0, pose: 'seisab', nimi: 'Heino', look: { age: 72, hair: 0xd8d4cc, top: 0x4a5a6a, skin: 0xd9a27c }, jutt: ['naine saatis piima järele', 'ma ei leia piima. kolmas tund', 'vanasti oli piim pudelis ja leti taga'] });
          K.tegu({ id: 'piim', x: -4.5, z: 13.4, r: 1.2, label: 'Näita taadile piima', fn() { const g = G(), s = o(); if (s.pm) return g.say(mees, 'juba unustasin jälle', 2.4); s.pm = 1; g.say(mees, 'päästsid mu abielu', 2.6); g.add(40, 'leidsid taadile piima'); } });
        }
      },
      kohvik: {
        h: 3.4, tee(K) {
          const G = () => K.G, o = () => K.o, B = ruum(K, 14, 9, 26.8, 25.3, 3.4, 0xe8cfa8, 0x9a6a42);
          K.uks(18, 25.22, PI, { to: null, label: 'Mine õue', w: 1.6 }); B(14.02, 0, 16.2, 14.07, 2.4, 17.8, TUME); K.uks(14.1, 17, H2, { to: 'pood', label: 'Mine poodi' });
          for (const z of [13, 21]) K.valgus(20.5, 2.9, z, 0xffdca8, 8, 13);
          B(17, 0, 11.6, 24, 1, 12.4, 0x7a4a2a, true); B(16.9, 1, 11.55, 24.1, 1.08, 12.5, VALGE); K.asi('kohvimasin', 18, 11.9, 0, { y: 1.08 }); K.asi('vitriin', 25.3, 12, 0);
          for (const [x, c] of [[20, 0xc8903a], [21.2, 0xf0d8b0], [22.4, 0x8a3a2a]]) { K.mesh(new T.CylinderGeometry(.4, .42, .04, 12), K.mat(VALGE), x, 1.1, 12); for (let i = 0; i < 4; i++) K.mesh(new T.SphereGeometry(.12, 8, 5), K.mat(c), x - .15 + (i % 2) * .3, 1.2, 11.85 + (i > 1) * .28); }
          silt(K, 'KOHV 1 €\nPIRUKAS 2 €\nKOOK 3 €', 2.8, 1.3, 20.5, 2.4, 9.05, 0, { bg: '#2e2a26', fg: '#ffd98a' });
          const leti = K.inimene({ x: 20.5, z: 10.5, a: 0, pose: 'tootab', nimi: 'kohvitädi Õie', look: { age: 57, woman: true, hair: 0xa8582a, top: 0xf4f4f0, skin: 0xecc4a4 }, jutt: ['pirukas on veel soe', 'kohvi saab juurde, kui naeratad', 'linna uudised käivad siit läbi', 'lusikas tagasi'] });
          const osta = (id, x, hind, label, ei, utle) => K.tegu({ id, x, z: 13.4, r: 1.1, label, fn() { const g = G(); if (!g.maksa(hind)) return g.say(leti, ei, 2.2); g.fx('gulp'); g.say(g.P, K.pick(utle), 2.4); } });
          osta('kohv', 18, 1, 'Joo kohvi 1 €', 'euro puudu', ['silmad lahti', 'kange nagu Jõgeva talv', 'puru hammaste vahel']);
          osta('pirukas', 20.6, 2, 'Söö pirukat 2 €', 'lõhn on tasuta', ['liha oli sees, üllatus', 'põletasin suulae', 'vanaema tase']);
          osta('kook', 23, 3, 'Söö kooki 3 €', 'kook ootab raha', ['kreem ninas', 'dieet algab esmaspäeval', 'tahan veel']);
          for (const x of [17, 23.5]) for (const z of [16.5, 21]) { K.asi('laud_ymar', x, z, 0); for (const [dz, a] of [[-.85, 0], [.85, PI]]) { K.asi('tool', x, z + dz, a); K.iste(x, z + dz, a, { h: .46 }); } }
          const klatsi = K.inimene({ x: 23.5, z: 20.15, a: 0, pose: 'istub', nimi: 'proua Ester', look: { age: 70, woman: true, hair: 0xe0dcd4, top: 0x5a3a6a, skin: 0xecc4a4 }, jutt: ['kas sa kuulsid v', 'mina ei räägi midagi, aga', 'see Volvoga mees käib jälle siin'] });
          K.tegu({ id: 'klats', x: 22.2, z: 19.4, r: 1.2, label: 'Kuula külajuttu', fn() { const g = G(), s = o(); s.kl = (s.kl || 0) + 1; g.say(klatsi, K.pick(['apteeker ostis paadi. järve pole', 'ühe mehe kukk laulab öösel', 'bussijaamas nähti lõõtsa', 'külmarekord tehti meelega, et kuulsaks saada']), 3); if (s.kl == 4) g.add(30, 'tead nüüd kõiki Jõgeva asju'); } });
          K.asi('lill', 26.2, 24.6, 0);
        }
      }
    }
  });
}
