// Ugala theatre in Viljandi: the big house of red brick from 1981 on its real outline, low wings stepping up to the stage tower, glass foyer, a foyer inside and the great hall with a stage one can climb on. Frame: inside the long wing, +z out of the front (west).
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const TELL = 0xa4472f, TUME = 0x7e3626, VALGE = 0xe8e4da, KATUS = 0x4a4644, KLAAS = 0x2c4050, KIVI = 0x8d8a82, PUIT = 0x7a5232;
  Koht({
    id: 'viljandi_ugala', nimi: 'Ugala teater', x: 50925, z: 117840, a: -1.5496, r: 90, kaugus: 800, etak: [227177], takso: [50905.2, 117880.4, 0.04],
    kauge(K) { K.mesh(new T.BoxGeometry(24, 25, 20), K.mat(TELL), 14, 12.5, -10); K.mesh(new T.BoxGeometry(95, 8, 20), K.mat(TUME), -22, 4, 9); K.mesh(new T.BoxGeometry(58, 8, 20), K.mat(TUME), 54, 4, 8); },
    valis(K) {
      const V = Vil2(K), { B, G, piir } = V;
      piir([[-70, 12.5], [-68.5, 12.6], [-68.5, -.8], [-25, -1.1], [-25, 19.6], [-69.6, 19.7]], -2, 6.4, TELL, { serv: VALGE, lagi: KATUS });
      piir([[-43.5, -1.2], [-1.6, -44.3], [8.7, -33.8], [10.3, -35.8], [15.6, -30.5], [15.6, -20], [2, -20], [2, -1.1]], -2, 7.4, TUME, { serv: VALGE, lagi: KATUS });
      piir([[-25, -1.1], [2, -1.1], [2, 19.6], [-25, 19.6]], -2, 10.5, TELL, { serv: VALGE, lagi: KATUS });
      piir([[2, -20], [37, -20], [37, 3], [2, 3]], -2, 24.6, TELL, { serv: TUME, lagi: KATUS });
      piir([[36.7, -16.7], [45.9, -16.8], [45.7, -31.3], [37, -20]], -2, 9, TUME, { serv: VALGE, lagi: KATUS });
      piir([[2, 3], [55.3, -.6], [55.9, 18.7], [24.9, 19.7], [2, 19.6]], -2, 8.4, TELL, { serv: VALGE, lagi: KATUS });
      piir([[55.4, 4.2], [82.7, 3.5], [83.2, 16], [56, 16.9]], -2, 5.2, TUME, { serv: VALGE, lagi: KATUS });
      for (let x = 5; x < 36; x += 3.8) for (const z of [-20.25, 3.25]) B(x, 11, z - .1, x + 1.2, 23, z + .1, TUME);
      for (let z = -17; z < 2; z += 3.8) for (const x of [1.75, 37.25]) B(x - .1, 11, z, x + .1, 23, z + 1.2, TUME);
      const rida = (x0, x1, z, y, h, step, a = 0) => { for (let x = x0; x <= x1; x += step) V.aken(x, z, y, step - 1, h, a, { raam: TUME, klaas: KLAAS, rist: 0 }); };
      for (const y of [1.1, 3.9]) { rida(-66, -28, 19.9, y, 1.5, 3.4); rida(-64, -46, -1.25, y, 1.5, 3.4, PI); }
      rida(-22, 0, 19.85, 1, 7.6, 3.2); rida(59, 80, 16.95, 1.4, 2.2, 3.4);
      rida(5, 24, 19.85, .5, 6.6, 3); rida(48, 53, 19.2, 1, 6, 3);
      B(27, -.1, 19.4, 46, 3.3, 19.65, KLAAS); for (let x = 27; x <= 46; x += 1.9) B(x - .06, -.1, 19.65, x + .06, 3.3, 19.75, VALGE);
      B(26, 3.4, 19.4, 47, 4.1, 23.6, VALGE); for (const x of [26.6, 33, 46.4]) { B(x - .25, -.5, 22.8, x + .25, 3.4, 23.3, TUME, true); }
      V.silt('UGALA', 8, 1.9, 36.5, 5.4, 19.95, 0, { bg: '#f0ece0', fg: '#a4472f' });
      V.silt('TEATER', 3.4, .8, -12, 9.6, 19.95, 0, { bg: '#f0ece0', fg: '#3a2a22' });
      const y = V.maa(40, 22);
      B(37.5, y - 1, 19.5, 43, .08, 23, KIVI);
      K.uks(40, 19.85, 0, { to: 'fuajee', label: 'Mine teatrisse', w: 3 });
      for (const x of [14, 52]) V.pink(x, 23.5, 0, PUIT, V.maa(x, 23.5));
      const py = V.maa(30, 26); B(29, py - .5, 25.9, 29.15, py + 2.4, 26.05, TUME, true); B(31, py - .5, 25.9, 31.15, py + 2.4, 26.05, TUME, true); B(29, py + .8, 25.92, 31.15, py + 2.4, 26.03, VALGE); V.silt('TÄNA ÕHTUL\nKAKS MEEST JA SAUN', 1.9, 1.4, 30.07, py + 1.6, 26.06, 0, { bg: '#2a1c40', fg: '#ffd860' });
      V.tegu('afiss', 30, 27.2, 'Loe afišši', () => V.ytle(null, 'kestab neli tundi, kaks vaheaega', 'saun on päris v', 'peaosas keegi habemega'), { y: py });
    },
    sees: {
      fuajee: {
        h: 4.5, tee(K) {
          const V = Vil2(K), { B, G } = V, o = K.o;
          V.tuba(-9, -6, 9, 6, 4.5, TELL, 0x8a847a);
          for (let y = .5; y < 4.4; y += .5) for (const z of [-5.99, 5.98]) B(-9, y, z, 9, y + .03, z + .01, TUME);
          for (const x of [-4.5, 4.5]) B(x - .3, 0, -.3, x + .3, 4.5, .3, TUME, true);
          B(-9, 0, -5.2, -5.6, 1.1, -4.4, PUIT, true); for (let x = -8.6; x < -5.8; x += .5) { B(x, 1.3, -5.96, x + .34, 2.3, -5.8, [0x3a3a44, 0x6a2a2a, 0x2a4a6a, 0x5a5a3a][Math.round(x * 2) & 3]); }
          B(-9, 2.35, -5.96, -5.6, 2.4, -5.7, 0xd8c8a0);
          const gard = K.inimene({ x: -7.2, z: -5.55, a: 0, nimi: 'garderoobitädi Vaike', look: { age: 69, woman: true, hair: 0xd0d0d0, top: 0x2a2a34, glasses: 1 }, jutt: ['number ära kaota', 'jope võtan, õlut ei võta', 'esimene kell on juba olnud'] });
          V.tegu('jope', -7.2, -3.4, 'Anna jope hoida', () => { const n = o.jope = (o.jope || 0) + 1; G().fx('clank'); G().say(gard, n % 2 ? 'number seitse. ära söö ära' : 'siin see on. haiseb suitsukala järele'); });
          B(5.4, 0, -5.2, 9, 1.1, -4.4, PUIT, true); for (let x = 5.8; x < 8.8; x += .35) K.mesh(new T.CylinderGeometry(.07, .07, .34, 7), V.c([0x6a3a10, 0x2f6a3a, 0xc8a040][Math.round(x * 3) % 3]), x, 1.27, -5);
          const baar = K.inimene({ x: 7.2, z: -5.55, a: 0, nimi: 'puhvetipidaja Ants', look: { age: 38, hair: 0x2a1c10, top: 0xf0ece0, beard: true }, jutt: ['vaheajal on järjekord, nüüd on vaba', 'kiluvõileib on kultuur', 'klaasiga saali ei lasta'] });
          V.tegu('olu', 6.2, -3.5, 'Osta õlu 4 €', () => { if (!G().maksa(4)) return G().say(baar, 'kultuur maksab'); G().drink('beer'); G().say(baar, 'joo enne kolmandat kella'); });
          V.tegu('kilu', 8.2, -3.5, 'Osta kiluleib 2 €', () => { if (!G().maksa(2)) return G().say(baar, 'kilu ka maksab'); G().fx('gulp'); V.ytle(null, 'muna peal. luksus', 'sabaga', 'kultuurne amps'); });
          B(-9, .9, -2, -8.95, 3.2, 2, 0x22242c); for (let i = 0; i < 12; i++) B(-8.95, 1.1 + (i / 4 | 0) * .7, -1.75 + i % 4 * .95, -8.93, 1.65 + (i / 4 | 0) * .7, -1.15 + i % 4 * .95, [0xe0c0a0, 0xc8a890, 0xf0d0b0][i % 3]);
          V.tegu('naitlejad', -7.8, 0, 'Vaata näitlejaid', () => V.ytle(null, 'see on mu ema v', 'kõik naeratavad, keegi pole palka saanud', 'habemega on parim'));
          for (const x of [-2.5, 2.5]) V.pink(x, 2.4, PI, 0x8a2a2a);
          K.inimene({ x: 2.2, z: -2.4, a: .5, nimi: 'piletikontroll Mari', look: { age: 22, woman: true, hair: 0x6a3a1a, top: 0x1c1c22 }, jutt: ['pilet v', 'saal on otse, tasa', 'te lõhnate nagu neljas vaatus'] });
          K.uks(0, 5.92, PI, { to: null, label: 'Mine õue', w: 2.4 }); B(-1.3, 0, 5.94, 1.3, 2.8, 6, KLAAS);
          K.uks(0, -5.92, 0, { to: 'saal', label: 'Mine saali', w: 2 }); B(-1.1, 0, -6, 1.1, 2.8, -5.94, PUIT); V.silt('SUUR SAAL', 2.2, .4, 0, 3.15, -5.92, 0, { bg: '#22262e' });
          K.valgus(0, 3.6, 0, 0xfff0d0, 9, 18);
        }
      },
      saal: {
        h: 7, tee(K) {
          const V = Vil2(K), { B, G } = V, o = K.o;
          V.tuba(-9, -11, 9, 7, 7, 0x4a2a24, 0x3a2e2a, 0x221c1c);
          B(-9, 0, -11, 9, .7, -5, 0x9a7048, true); K.pind(-9, -11, 9, -5, .7);
          for (let i = 0; i < 2; i++) { const z = -5 + i * .45; B(7, 0, z, 8.6, .47 - i * .23, z + .45, PUIT); } K.pind(7, -5, 8.6, -4.1, (x, z) => Math.max(0, .7 * (-4.1 - z) / .9));
          for (const s of [-1, 1]) for (let i = 0; i < 5; i++) B(s * (9 - i * .55) - .3, .7, -6.2 - i * .12, s * (9 - i * .55) + .3, 6.2, -5.9 - i * .12, i % 2 ? 0x8a1c24 : 0xa0242c);
          B(-9, 5.6, -6, 9, 6.4, -5.7, 0x8a1c24);
          B(-4, .7, -10.9, 4, 4.6, -10.8, 0x3a5a8a); K.mesh(new T.CircleGeometry(.6, 14), V.c(0xffe890, { emissive: 0x806020 }), 2.4, 3.6, -10.78); for (const x of [-3, -1.6, 2.8]) K.mesh(new T.ConeGeometry(.6, 1.8, 7), V.c(0x2a5a34), x, 1.6, -10.3);
          B(-.9, .7, -9.6, .9, 1.15, -9, PUIT, true); K.mesh(new T.CylinderGeometry(.18, .15, .3, 10), V.c(0x8a6a40), .4, 1.3, -9.3);
          for (let r = 0; r < 4; r++) for (const x0 of [-7, 1]) { const z = -2.4 + r * 2; B(x0, .42, z - .25, x0 + 6, .48, z + .2, 0x9a2030); B(x0, .48, z + .2, x0 + 6, 1.05, z + .3, 0x7a1824); for (let x = x0; x <= x0 + 6; x += 1) B(x - .04, 0, z - .25, x + .04, .65, z + .3, 0x1c1618); K.takista(x0, 0, z - .25, x0 + 6, .9, z + .3); for (const u of [1.5, 4.5]) K.iste(x0 + u, z - .05, PI, { h: .48 }); }
          const lav = K.inimene({ x: -2.6, z: -8, y: .7, a: .3, nimi: 'näitleja Kaarel', pose: 'seisab', look: { age: 45, hair: 0x4a3220, beard: true, top: 0xe8e0c8 }, jutt: ['olla või mitte olla, ütle sina', 'mul läks tekst meelest', 'proovis oli see naljakam', 'tule lavale, partnerit pole'] });
          V.tegu('mangi', 1.2, -7.6, 'Mängi peaosa', () => { G().fx('horn'); G().say(G().P, K.pick(['KUS ON MU AUTO', 'ma armastasin seda saunakivi', 'kes jõi mu õlle. KES', 'isa... ma olen Opel'])); G().hiljem(2.2, () => G().say(lav, K.pick(['BRAVO', 'ma nutan', 'liiga palju, aga hea']))); if (!o.mang) { o.mang = 1; G().add(70, 'mängisid Ugalas peaosa'); } }, { y: .7, r: 1.8 });
          V.tegu('pott', .4, -8.5, 'Piilu potti', () => V.ytle(null, 'butafooria. kurat', 'päris supp', 'keegi hoiab siin oma võtmeid'), { y: .7, r: 1 });
          V.tegu('plaksu', 0, -3.6, 'Plaksuta', () => { G().fx('clank'); V.ytle(null, 'BRAVO', 'LISAKS', 'ainult mina plaksutan'); });
          const uni = K.inimene({ x: -5.5, z: 3.55, a: PI, pose: 'istub', nimi: 'pealtvaataja Enn', look: { age: 61, hair: 0x8a8078, top: 0x3a4a6a }, jutt: ['kas juba vaheaeg', 'ma ei maganud, ma kuulasin', 'naine tõi mu siia'] });
          V.tegu('arata', -3.9, 4.3, 'Ärata naaber', () => G().say(uni, K.pick(['BRAVO. mis, pole läbi v', 'kas puhvet on lahti'])), { r: 1 });
          K.uks(0, 6.92, PI, { to: 'fuajee', label: 'Mine fuajeesse', w: 2 }); B(-1.1, 0, 6.94, 1.1, 2.6, 7, PUIT);
          K.valgus(0, 5, -8, 0xfff0c0, 10, 14); K.valgus(0, 5, 1, 0xffd8a0, 9, 18);
        }
      }
    }
  });
}
