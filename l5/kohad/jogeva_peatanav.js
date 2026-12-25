// Jõgeva Pae keskus: the big flat new shopping house on Aia street with its glass front, the food shop and the canteen inside, and the street stalls before the door. Frame: the middle of the plot, +z the front door (south-west).
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const SEIN = 0xe4e2dc, TUME = 0x3c4044, PUIT = 0xb8824a, PUNA = 0xc0392b, KLAAS = 0x50707f, VALGE = 0xf4f4f0;
  const RING = [[-41.4, -12.8], [-11.7, -12.8], [-11.7, 4.8], [-.4, 4.8], [19.6, -51.6], [47.5, -42.1], [19.2, 40], [-41.4, 40]];
  const silt = (K, t, w, h, x, y, z, a, o) => { const q = K.silt(t, w, h, o); q.position.set(x, y, z); q.rotation.y = a; };
  const ruum = (K, x0, z0, x1, z1, h, sein, porand) => { const B = (a, b, c, d, e, f, m, s = false) => K.box(a, b, c, d, e, f, K.mat(m), s); K.pind(x0, z0, x1, z1, 0); B(x0, -.2, z0, x1, 0, z1, porand); for (let x = x0 + 1.2; x < x1; x += 1.2) B(x, 0, z0, x + .02, .004, z1, 0xb8b4aa); B(x0, h, z0, x1, h + .15, z1, 0xdcdcd8); for (let x = x0 + 2.5; x < x1 - 1; x += 4.5) for (let z = z0 + 3; z < z1 - 2; z += 6) K.box(x - .15, h - .06, z - 1.2, x + .15, h, z + 1.2, K.mat(0xffffff, { emissive: 0xf0f4ff }), false); B(x0 - .2, 0, z0, x0, h, z1, sein, true); B(x1, 0, z0, x1 + .2, h, z1, sein, true); B(x0, 0, z0 - .2, x1, h, z0, sein, true); B(x0, 0, z1, x1, h, z1 + .2, sein, true); return B; };
  Koht({
    id: 'jogeva_peatanav', nimi: 'Jõgeva Pae keskus', x: 95510, z: 74095, a: 3.77, r: 75, kaugus: 400, etak: [7028830], jata: false, takso: [95516, 74036, -2.51], tapp: [],
    valis(K) {
      const G = () => K.G, B = (a, b, c, d, e, f, m, s = false) => K.box(a, b, c, d, e, f, K.mat(m), s), maa = (x, z) => K.G?.W?.ground ? K.G.W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      for (let i = 0; i < RING.length; i++) { const [x0, z0] = RING[i], [x1, z1] = RING[(i + 1) % RING.length]; K.sein(x0, z0, x1, z1, { h: 9, y: -1.5, t: .3, m: K.mat(SEIN) }); K.sein(x0, z0, x1, z1, { h: .7, y: 6.8, t: .44, m: K.mat(TUME) }); K.sein(x0, z0, x1, z1, { h: 1.9, y: -1.5, t: .4, m: K.mat(0x8a8880) }); }
      { const s = new T.Shape(RING.map(([x, z]) => new T.Vector2(x, -z))), g = new T.ShapeGeometry(s); g.rotateX(-H2); K.mesh(g, K.mat(0x55585c), 0, 7.3, 0); }
      for (const [x, z] of [[-30, 10], [-5, 20], [8, 25], [30, -25]]) B(x - 2, 7.3, z - 1.4, x + 2, 8.3, z + 1.4, 0x9aa0a4);
      B(-24, .2, 40.1, 4, 3.5, 40.22, KLAAS); for (let x = -24; x <= 4.1; x += 2) B(x - .05, .2, 40.2, x + .05, 3.5, 40.28, TUME); B(-24, 2.7, 40.2, 4, 2.78, 40.28, TUME);
      B(-24.2, 3.5, 40, 4.2, 3.8, 42.4, TUME); for (const x of [-23.8, -15, -7.2, 3.8]) B(x - .09, -.5, 42, x + .09, 3.5, 42.18, 0x9aa0a6, true);
      B(-13, 0, 40.2, -9.2, 2.9, 40.3, VALGE); B(-12.8, 0, 40.25, -11.15, 2.7, 40.34, 0x8fb8c8); B(-11.05, 0, 40.25, -9.4, 2.7, 40.34, 0x8fb8c8);
      for (let x = 7; x < 18; x += 1) B(x, 0, 40.14, x + .7, 5.4, 40.22, x % 2 ? PUIT : 0xa4703c);
      for (const x of [-37, -32.5, -28]) { B(x - 1.3, 1, 40.14, x + 1.3, 3, 40.2, KLAAS); B(x - .04, 1, 40.2, x + .04, 3, 40.24, VALGE); }
      silt(K, 'PAE KESKUS', 11, 1.5, -11, 5.3, 40.3, 0, { bg: '#f4f4f0', fg: '#c0392b' }); silt(K, 'PAE KÖÖK', 4, .8, 12.5, 3.9, 40.26, 0, { bg: '#2e2a26', fg: '#ffd98a' }); silt(K, 'toit  õlu  sokid', 4.6, .5, -11, 3.05, 42.45, 0, { bg: '#3c4044', fg: '#ffffff' });
      K.uks(-11.1, 40.4, 0, { to: 'pood', label: 'Mine poodi', w: 2 }); K.uks(12.5, 40.25, 0, { to: 'kook', label: 'Mine sööklasse', w: 1.6 }); B(11.7, 0, 40.2, 13.3, 2.7, 40.3, 0x4a3420);
      { const y = maa(-20, 45); B(-21.4, y - .3, 43.6, -18.6, y + 1, 45.4, 0xd8c090, true); for (const x of [-21.3, -18.7]) B(x - .05, y, 45.3, x + .05, y + 2.5, 45.4, VALGE); for (let i = 0; i < 6; i++) B(-21.7 + i * .57, y + 2.4, 43.6, -21.13 + i * .57, y + 2.55, 45.8, i % 2 ? PUNA : VALGE); silt(K, 'JÄÄTIS', 1.6, .4, -20, y + 2.8, 45.8, 0, { bg: '#f4d8e0', fg: '#8a2a5a' });
        const m = K.inimene({ x: -20, z: 43.1, y: maa(-20, 43.1), a: 0, pose: 'seisab', nimi: 'jäätisetädi Ruth', look: { age: 59, woman: true, hair: 0xa8582a, top: 0xf0d0d8, skin: 0xecc4a4 }, jutt: ['talvel müün kiiremini, ei sula', 'vanill v vanill', 'Jõgeval on jäätis soojem kui õhk', 'lusikas maksab eraldi'] });
        K.tegu({ id: 'jaatis', x: -20, z: 46.6, y: maa(-20, 46.6), r: 1.4, label: 'Osta jäätis 2 €', fn() { const g = G(); if (!g.maksa(2)) return g.say(m, 'raha ka v', 2); g.fx('gulp'); g.say(g.P, K.pick(['AJU KÜLMUB', 'külm jäätis külmas linnas, geniaalne', 'keel jäi torbiku külge']), 2.4); } }); }
      { const y = maa(2, 45); for (let i = 0; i < 3; i++) K.asi('kary', 1 + i * .5, 44.6, H2, { y }); K.tegu({ id: 'karu', x: 2, z: 46, y, r: 1.4, label: 'Sõida ostukäruga', fn() { const g = G(), s = K.o; s.ka = (s.ka || 0) + 1; g.fx('clank'); g.say(g.P, K.pick(['VIUHH', 'ratas käib vasakule, nagu alati', 'see oli peaaegu auto', 'münt jäi kärusse kinni']), 2.4); if (s.ka == 1) g.add(30, 'käisid kärurallil'); } }); }
      for (const x of [-32, 9]) { const y = maa(x, 44); B(x - 1, y + .42, 43.8, x + 1, y + .5, 44.3, PUIT); B(x - 1, y + .55, 43.75, x + 1, y + .95, 43.82, PUIT); for (const e of [-.85, .8]) B(x + e, y - .2, 43.85, x + e + .08, y + .42, 44.25, TUME); K.takista(x - 1, y, 43.75, x + 1, y + .48, 44.3); K.iste(x, 44.02, 0, { h: .5, y }); }
      for (const x of [-40, -26, 16]) { const y = maa(x, 47); B(x - .07, y - .2, 46.9, x + .07, y + 3.6, 47.04, TUME, true); B(x - .5, y + 2.2, 46.95, x + .5, y + 3.5, 47, x == -26 ? PUNA : 0x2f7a4a); }
      const y = maa(-30, 45.5), taat = K.inimene({ x: -30, z: 45.4, y, a: .4, pose: 'seisab', nimi: 'Endel', look: { age: 71, hair: 0xc8c4bc, top: 0x4a5236, skin: 0xd9a27c }, jutt: ['peatänaval on täna rahvast, kolm inimest', 'ma ootan naist poest. teine tund', 'vanasti oli siin ka midagi', 'külm? see on Jõgeva suvi'] });
      K.tegu({ id: 'endel', x: -30, z: 46.8, y, r: 1.3, label: 'Küsi linna uudiseid', fn() { G().say(taat, K.pick(['poes on kurk allahindlusega', 'naabri kass käis bussiga Tartus', 'midagi ei juhtunud. räägin pikemalt', 'keegi nägi põtra apteegi ees']), 2.8); } });
    },
    sees: {
      pood: {
        h: 4, tee(K) {
          const G = () => K.G, o = () => K.o, B = ruum(K, -36, 14, 0, 39.7, 4, 0xe8e6de, 0xd4d0c6);
          K.uks(-11.1, 39.62, PI, { to: null, label: 'Mine õue', w: 2 }); B(-.07, 0, 21.2, -.02, 2.4, 22.8, TUME); K.uks(-.1, 22, -H2, { to: 'kook', label: 'Mine sööklasse' });
          for (const [x, z] of [[-27, 22], [-9, 22], [-18, 32]]) K.valgus(x, 3.5, z, 0xf0f4ff, 9, 20);
          for (const x of [-30, -25, -20, -15]) for (const z of [20, 23, 26]) K.asi('riiul_pood', x, z, H2, { w: 2.8 });
          for (let x = -33; x < -10; x += 3.2) K.asi('kylmkapp', x, 14.5, 0, { n: 3 });
          for (const z of [18, 21.5, 25, 28.5]) K.asi('kylmlett', -35.4, z, H2, { w: 3 });
          for (const x of [-30, -26.5]) K.asi('puuviljalett', x, 33, 0);
          K.asi('leivariiul', -22, 33, 0); K.asi('lihalett', -5, 15, 0, { w: 4 });
          for (const x of [-19, -16]) K.asi('kassalint', x, 34.2, H2); K.asi('isekassa', -4, 34, PI); K.asi('korv', -8.6, 37.8, 0); K.asi('kary', -7.4, 37.8, 0);
          silt(K, 'ÕLU', 2.2, .6, -27, 3.2, 14.3, 0, { bg: '#c0392b', fg: '#ffffff' }); silt(K, 'LIHA', 1.8, .5, -5, 3.2, 14.05, 0, { bg: '#f4f4f0', fg: '#c0392b' });
          const myyja = K.inimene({ x: -17.6, z: 34.4, a: H2, pose: 'tootab', nimi: 'kassapidaja Sirje', look: { age: 48, woman: true, hair: 0x5a2a18, top: 0xc0392b, skin: 0xecc4a4 }, jutt: ['kliendikaart v', 'kilekotti v', 'dokumenti palun. nali, näost näha', 'järgmine kassa on kinni, see ka varsti'] });
          K.tegu({ id: 'olu', x: -27, z: 15.6, r: 1.6, label: 'Võta õlu 2 €', fn() { const g = G(); if (!g.maksa(2)) return g.say(myyja, 'ilma rahata ainult vaatad', 2.2); g.fx('gulp'); if (g.S) { g.S.drunk = Math.min(100, (g.S.drunk || 0) + 10); g.S.joodud = (g.S.joodud || 0) + 1; } g.say(g.P, K.pick(['külm nagu Jõgeva', 'riiuli ees joodud, riiuli ees makstud', 'ahh']), 2.2); } });
          K.tegu({ id: 'kurk', x: -28.2, z: 34.6, r: 1.4, label: 'Näpi kurke', fn() { G().say(myyja, K.pick(['NÄPUD EEMALE', 'kui katsud, siis ostad', 'see on kurk, mitte käepigistus']), 2.4); } });
          K.tegu({ id: 'iseteenindus', x: -4, z: 32.6, r: 1.3, label: 'Proovi iseteeninduskassat', fn() { const g = G(), s = o(); s.ise = (s.ise || 0) + 1; g.fx('beep'); g.say(g.P, K.pick(['ootamatu ese kotialal', 'ta ootab abi. mina ka', 'piiksus kaks korda, maksin üks', 'kutsus valvuri, ta on lõunal']), 2.6); if (s.ise == 3) g.add(30, 'võitsid iseteeninduskassa'); } });
          K.tegu({ id: 'sokid', x: -10, z: 24.4, r: 1.6, label: 'Otsi sokke', fn() { G().say(G().P, K.pick(['sokid on siin kuskil kruvide kõrval', 'leidsin ühe. vasaku', 'selles poes on kõik peale selle, mida vaja']), 2.4); } });
          K.inimene({ x: -22.5, z: 24.4, a: -H2, pose: 'seisab', nimi: 'Ülle', look: { age: 67, woman: true, hair: 0xd8d0c4, top: 0x3a5a7a, skin: 0xecc4a4 }, jutt: ['hapukoor oli eile odavam', 'mu mees ootab väljas, las ootab', 'sina siit kurki ei saa, ma võtsin viimased'] });
        }
      },
      kook: {
        h: 3.6, tee(K) {
          const G = () => K.G, o = () => K.o, B = ruum(K, .2, 14, 18, 39.7, 3.6, 0xf0dcb0, 0xb89870);
          K.uks(12.5, 39.62, PI, { to: null, label: 'Mine õue', w: 1.6 }); B(.22, 0, 21.2, .27, 2.4, 22.8, TUME); K.uks(.3, 22, H2, { to: 'pood', label: 'Mine poodi' });
          for (const z of [21, 32]) K.valgus(9, 3, z, 0xffe8c0, 8, 15);
          B(5, 0, 17.5, 14, 1, 18.4, PUIT, true); B(4.9, 1, 17.45, 14.1, 1.08, 18.5, VALGE); for (const [x, c] of [[6.2, 0x8a3a20], [8, 0xd8c070], [9.8, 0x5a7a30], [11.6, 0xb02a3a]]) { B(x - .6, 1.08, 17.65, x + .6, 1.24, 18.25, 0xb8bcc0); B(x - .52, 1.2, 17.72, x + .52, 1.26, 18.18, c); }
          silt(K, 'PÄEVAPRAAD 4 €\nSUPP 2 €\nKOHUKE ON OTSAS', 3.4, 1.4, 9, 2.6, 14.05, 0, { bg: '#2e2a26', fg: '#ffd98a' });
          const kokk = K.inimene({ x: 9, z: 16.4, a: 0, pose: 'tootab', nimi: 'kokk Tiiu', look: { age: 55, woman: true, hair: 0x6a4a2a, top: 0xf4f4f0, skin: 0xe4b08c }, jutt: ['kartul on värske, kaste on kogenud', 'taldrik tagasi letile', 'kes ei söö, see ei saa magustoitu', 'lisa ei anta. no hea küll'] });
          K.tegu({ id: 'praad', x: 7.5, z: 19.6, r: 1.4, label: 'Söö päevapraad 4 €', fn() { const g = G(), s = o(); if (!g.maksa(4)) return g.say(kokk, 'vaatamine on tasuta', 2.2); s.pr = (s.pr || 0) + 1; g.fx('gulp'); g.say(g.P, K.pick(['kaste katab kõik mured', 'nagu vanaema juures, ainult maksab', 'kotlet vaatas vastu']), 2.4); if (s.pr == 1) g.add(30, 'sõid Jõgeval kõhu täis'); } });
          K.tegu({ id: 'supp', x: 11, z: 19.6, r: 1.3, label: 'Söö suppi 2 €', fn() { const g = G(); if (!g.maksa(2)) return g.say(kokk, 'supp ei ole võlgu', 2.2); g.fx('gulp'); g.say(g.P, K.pick(['seljanka päästis mu elu', 'kuum KUUM', 'selles on kõik eilne, ja see on hea']), 2.4); } });
          for (const x of [4.5, 13.5]) for (const z of [23, 27.5, 32]) { K.asi('laud_ymar', x, z, 0); for (const [dz, a] of [[-.9, 0], [.9, PI]]) { K.asi('tool', x, z + dz, a); K.iste(x, z + dz, a, { h: .46 }); } }
          const mees = K.inimene({ x: 5.4, z: 27.5, a: -H2, pose: 'seisab', nimi: 'Margus', look: { age: 44, hair: 0x3a2a1c, beard: true, top: 0xd8782a, skin: 0xd9a27c }, jutt: ['ma olen teeäärselt lõunal', 'kolmas supp täna, ära ütle naisele', 'soola pole, keegi viis ära'] });
          K.tegu({ id: 'sool', x: 7, z: 27.5, r: 1.3, label: 'Vii soolatops ära', fn() { const g = G(), s = o(); g.say(mees, K.pick(['TOO TAGASI', 'see oligi sina', 'ma tean su autot']), 2.4); if (!s.so) { s.so = 1; g.add(20, 'varastasid soola'); } } });
        }
      }
    }
  });
}
