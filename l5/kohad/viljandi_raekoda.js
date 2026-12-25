// Viljandi raekoda: the pale two-floor town hall with a small clock tower on its red hip roof, and the council room with the mayor's chair. Frame: the middle of the house, +z out of the front door (west).
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const SEIN = 0xe9dcc0, VALGE = 0xf6f2e6, KATUS = 0x9a4a38, TUME = 0x2e2a28, KIVI = 0x8d8a82, PUIT = 0x6a4426;
  Koht({
    id: 'viljandi_raekoda', nimi: 'Viljandi raekoda', x: 51742, z: 117723, a: -1.92, r: 26, kaugus: 350, etak: [220741], takso: [51727.4, 117718.7, -0.34],
    kauge(K) { K.mesh(new T.BoxGeometry(24, 7, 16), K.mat(SEIN), .8, 3.5, .5); K.mesh(new T.BoxGeometry(4, 7, 4), K.mat(SEIN), .9, 11, 5); K.mesh(new T.ConeGeometry(2.8, 4, 4), K.mat(TUME), .9, 16.5, 5).rotation.y = PI / 4; },
    valis(K) {
      const V = Vil2(K), { B, aken, G } = V;
      V.piir([[-11.5, -7.5], [-2.7, -7.5], [-2.7, -11.3], [3.8, -11.5], [3.9, -7.6], [12.9, -7.7], [13.2, 8.5], [-11.4, 8.6]], -1.4, 7.2, SEIN, { serv: VALGE, lagi: KATUS });
      V.kelp(-11.5, -7.6, 13.1, 8.6, 7.4, 3.8, KATUS); V.viil(-2.7, -11.4, 3.8, -5, 7.4, 2.2, KATUS, SEIN, 'z');
      B(-11.75, .05, 8.6, 13.4, .6, 8.9, KIVI); B(-11.75, 3.6, 8.6, 13.4, 3.85, 8.9, VALGE);
      for (const x of [-9.4, -6.3, -3.2, 5, 8.1, 11.2]) { aken(x, 8.82, 1.1, 1.3, 1.8, 0); aken(x, 8.82, 4.6, 1.3, 1.9, 0); }
      for (const x of [-9, -5.5, 6.5, 10]) for (const y of [1.1, 4.6]) aken(x, -7.85, y, 1.3, 1.8, PI);
      for (const z of [-4.5, 0, 4.5]) for (const y of [1.1, 4.6]) { aken(-11.7, z, y, 1.3, 1.8, -H2); aken(13.35, z, y, 1.3, 1.8, H2); }
      B(-1.6, .05, 8.7, 3.4, 7.2, 9.05, VALGE); for (const x of [-.2, 2]) aken(x, 9.08, 4.6, 1, 1.9, 0, { kaar: true });
      V.tahud([[[-2, 7.3, 9.2], [3.8, 7.3, 9.2], [.9, 9.1, 9.2]]], SEIN, [.9, 7, 0]);
      B(-.3, 0, 9.05, 2.1, 2.7, 9.12, PUIT); K.mesh(new T.CircleGeometry(1.2, 12, 0, PI), V.c(0x34465a), .9, 2.7, 9.13); B(.87, 0, 9.12, .93, 2.7, 9.14, TUME); B(-.8, -.4, 9, 2.6, .06, 10.3, KIVI);
      B(-.9, 7.4, 3.2, 2.7, 13.2, 6.8, SEIN); B(-1.15, 13.2, 2.95, 2.95, 13.5, 7.05, VALGE);
      for (const [x, z, a] of [[.9, 6.83, 0], [.9, 3.17, PI], [-.93, 5, -H2], [2.73, 5, H2]]) { const s = Math.sin(a), q = Math.cos(a), k = (g, m, o, y) => { K.mesh(g, V.c(m), x + s * o, y, z + q * o).rotation.y = a; }; k(new T.CircleGeometry(.95, 16), TUME, .02, 11.7); k(new T.CircleGeometry(.8, 16), VALGE, .05, 11.7); k(new T.BoxGeometry(.07, .65, .02), TUME, .09, 11.95); k(new T.BoxGeometry(.45, .07, .02), TUME, .09, 11.7); aken(x, z, 8.9, 1, 1.2, a, { kaar: true, rist: 0 }); }
      K.mesh(new T.ConeGeometry(2.8, 2.6, 4), V.c(TUME), .9, 14.8, 5).rotation.y = PI / 4; B(.82, 15.6, 4.92, .98, 17.8, 5.08, TUME); K.mesh(K.sph(.28), V.c(0xd8b040), .9, 16.5, 5); B(.9, 17.3, 4.98, 1.7, 17.75, 5.02, 0xd8b040);
      V.silt('RAEKODA', 3, .55, .9, 3.45, 9.15, 0, { bg: '#f6f2e6', fg: '#4a2a1c' });
      for (const [x, col] of [[-2.4, 0x1c6ad0], [4.2, 0xd4232a]]) { K.mesh(new T.CylinderGeometry(.04, .04, 2.4, 6), V.c(TUME), x, 5, 9.6).rotation.x = .9; B(x - .02, 3.6, 10.1, x + .02, 5.3, 11, col); }
      K.uks(.9, 9.15, 0, { to: 'saal', label: 'Mine raekotta', w: 2 });
      V.pink(-7, 9.6, 0, PUIT, V.maa(-7, 9.6));
      V.tegu('kell', 1, 13.5, 'Vaata kella', () => V.ytle(null, 'veel vara juua. ei ole', 'seierid seisavad v mina', 'nii hilja juba'), { y: V.maa(1, 13.5), r: 2 });
    },
    sees: {
      saal: {
        h: 4, tee(K) {
          const V = Vil2(K), { B, G } = V, o = K.o;
          V.tuba(-7, -5, 7, 5, 4, 0xefe4cc, 0x8a6038);
          for (const [x0, z0, x1, z1] of [[-7, -5, -6.96, 5], [6.96, -5, 7, 5], [-7, -5, 7, -4.96]]) B(x0, 0, z0, x1, 1.1, z1, PUIT);
          for (const x of [-4.5, -1.5, 1.5, 4.5]) { B(x - .7, 1.6, -4.99, x + .7, 3.4, -4.95, VALGE); B(x - .6, 1.7, -4.95, x + .6, 3.3, -4.93, 0x9ac4e8); }
          B(-2.6, 0, -2.4, 2.6, .76, -1.2, PUIT, true); B(-2.7, .76, -2.5, 2.7, .83, -1.1, 0x2a5a3a);
          for (const x of [-1.8, 0, 1.8]) K.asi('tool', x, -3.1, 0);
          B(-.35, 1.3, -4, .35, 1.55, -3.95, 0xd8b040);
          const mees = K.inimene({ x: -1.8, z: -3.1, a: 0, pose: 'istub', nimi: 'linnapea', look: { age: 51, hair: 0x7a6a50, top: 0x2a2a34 }, jutt: ['eelarves on auk. täpselt teie Opeli suurune', 'maasikaid teeme juurde', 'istungit pole, on kohv', 'trepimäest kurdetakse, liiga palju astmeid'] });
          V.tegu('tool', 0, -.3, 'Istu linnapea kohale', () => { G().fx('clank'); G().say(mees, K.pick(['see pole sinu koht', 'valimised on tulekul, oota', 'proovi, toeta selg'])); if (!o.tool) { o.tool = 1; G().add(30, 'olid hetke Viljandi linnapea'); } });
          V.tegu('tempel', 2, -.3, 'Löö tempel', () => { const n = o.tempel = (o.tempel || 0) + 1; G().fx('clank'); V.ytle(null, 'KINNITATUD', 'luba õlut juua. kehtib', n > 3 ? 'paber sai otsa' : 'tempel otsaette'); });
          for (const x of [-4, -2.4, 2.4, 4]) K.asi('tool', x, 1.4, PI);
          B(-7, 0, -2.6, -6.2, 1.05, -.2, PUIT, true);
          const sekr = K.inimene({ x: -6.6, z: .5, a: H2, nimi: 'sekretär Tiiu', look: { age: 58, woman: true, hair: 0xa86a3a, top: 0x4a6a8a, glasses: 1 }, jutt: ['avaldus kolmes eksemplaris', 'lõuna on kaheteistkümnest neljani', 'koera registreerid sina v'] });
          V.tegu('avaldus', -5.4, -1.4, 'Esita avaldus', () => { G().say(sekr, K.pick(['vale vorm', 'allkiri puudu', 'menetleme. aastal kaks tuhat nelikümmend', 'tasuta õlut linn ei anna'])); });
          B(6.3, 0, -1.6, 7, .9, -.4, VALGE, true); K.mesh(new T.CylinderGeometry(.16, .18, .3, 10), V.c(0xc8ced4), 6.65, 1.06, -1);
          V.tegu('kohv', 5.6, -1, 'Joo linna kohvi', () => { G().fx('gulp'); V.ytle(null, 'maksumaksja maik', 'lahja nagu eelarve', 'soe ja tasuta'); });
          K.uks(0, 4.92, PI, { to: null, label: 'Mine õue', w: 1.8 }); B(-1, 0, 4.94, 1, 2.6, 5, PUIT);
        }
      }
    }
  });
}
