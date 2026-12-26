// Kanepi St John's church: the long fieldstone country church with white dressed stone corners, the eight-sided tower in the middle of the south side with the morning star, and the hall inside. Frame: the middle of the church, +z south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, KIVI = 0x8a8278, VV = 0xf0ece0, KA = 0x8e4230, VASK = 0xc8804a;
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8);
  Koht({
    id: 'kanepi_kirik', nimi: 'Kanepi Jaani kirik', x: 121212.5, z: 157446, a: .053, r: 35, kaugus: 800, etak: [673081], takso: [121179, 157480, 2.5], tapp: [],
    kauge(K) { const c = K.mat; K.box(-17, 0, -9, 17, 7.5, 7.8, c(KIVI), false); K.box(-16, 7.5, -5, 16, 11.5, 4, c(KA), false); K.box(-3, 7, 6, 3, 17, 12.4, c(KIVI), false); K.mesh(new T.ConeGeometry(3.4, 12, 8), c(0x54605a), 0, 23, 9.3); },
    valis(K) {
      const { M, G, maa, B, katus, aken, silt, tegu, pink, puu } = LounaR3k(K);
      const y = maa(0, 0), h = y + 7.4;
      const kivid = (x0, z0, x1, z1, a, lo, hi, n, s) => { for (let i = 0; i < n; i++) { const t = (i * .6180339 + s) % 1, u = (i * .7548776 + s) % 1, x = x0 + (x1 - x0) * t, z = z0 + (z1 - z0) * t; K.kastR(x + Math.sin(a) * .01, z + Math.cos(a) * .01, a, .2 + i % 3 * .07, .02, lo + u * (hi - lo), lo + u * (hi - lo) + .22 + i % 2 * .1, M([0x6e675e, 0xa29888, 0x9a7a6a, 0x777066][i % 4]), false); } };
      const nurk = (x, z, lo, hi) => { for (let q = lo, i = 0; q < hi - .1; q += .42, i++) B(x - (i % 2 ? .22 : .4), q, z - (i % 2 ? .4 : .22), x + (i % 2 ? .22 : .4), q + .36, z + (i % 2 ? .4 : .22), VV); };
      B(-16.9, y - 3, -9.1, 17, h, 7.8, KIVI); K.takista(-16.9, y - 3, -9.1, 17, h, 7.8);
      for (const [x0, z0, x1, z1, a, n] of [[-16.9, -9.1, 17, -9.1, PI, 200], [-16.9, 7.8, -3, 7.8, 0, 85], [3.1, 7.8, 17, 7.8, 0, 85], [-16.9, -9.1, -16.9, 7.8, -H2, 100], [17, -9.1, 17, 7.8, H2, 100]]) kivid(x0, z0, x1, z1, a, y, h - .4, n, a * .13 + .1);
      for (const [x, z] of [[-16.9, -9.1], [17, -9.1], [-16.9, 7.8], [17, 7.8]]) nurk(x, z, y, h);
      B(-17.1, h - .15, -9.3, 17.2, h + .15, 8, VV);
      katus(-16.9, -9.1, 17, 7.8, h + .1, 5.2, KA, null, .5);
      for (const x of [-13, -8.5, -5, 5.2, 9, 13.2]) { aken(x, 7.8, y + 2, 1.5, 3, 0, { kaar: 1 }); }
      for (const x of [-13, -8, -3, 2, 7, 12]) aken(x, -9.1, y + 2, 1.5, 3, PI, { kaar: 1 });
      for (const z of [-5, 3.6]) { aken(-16.9, z, y + 2, 1.3, 2.8, -H2, { kaar: 1 }); aken(17, z, y + 2, 1.3, 2.8, H2, { kaar: 1 }); }
      B(-3, y - 3, 7.8, 3.1, y + 14, 12.5, KIVI); K.takista(-3, y - 3, 7.8, 3.1, y + 14, 12.5);
      for (const [x0, z0, x1, z1, a, n] of [[-3, 12.5, 3.1, 12.5, 0, 70], [-3, 7.8, -3, 12.5, -H2, 50], [3.1, 7.8, 3.1, 12.5, H2, 50]]) kivid(x0, z0, x1, z1, a, y, y + 13.6, n, a * .21 + .3);
      for (const x of [-3, 3.1]) nurk(x, 12.5, y, y + 14); B(-3.2, y + 13.8, 7.6, 3.3, y + 14.15, 12.7, VV);
      aken(.05, 12.5, y + 2, 1.3, 2.6, 0, { kaar: 1 }); aken(.05, 12.5, y + 10, 1, 1.4, 0, { kaar: 1, kl: 0x2a2a28 }); for (const [x, a] of [[-3, -H2], [3.1, H2]]) aken(x, 10.2, y + 10, 1, 1.4, a, { kaar: 1, kl: 0x2a2a28 });
      const cyl = (r0, r1, hh, c, yy) => K.mesh(new T.CylinderGeometry(r1, r0, hh, 8), M(c), .05, yy + hh / 2, 10.15).rotation.y = PI / 8;
      cyl(2.9, 2.9, 3.4, KIVI, y + 14.1); cyl(3.15, 3.15, .3, VV, y + 17.5); for (let i = 0; i < 8; i++) { const a = i * PI / 4; aken(.05 + Math.sin(a) * 2.68, 10.15 + Math.cos(a) * 2.68, y + 14.9, .7, 1.4, a, { kaar: 1, kl: 0x2a2a28 }); }
      cyl(3.1, 1.5, 2.6, 0x54605a, y + 17.8); cyl(1.3, 1.3, 1.4, VV, y + 20.4); cyl(1.6, .08, 7, 0x54605a, y + 21.8);
      K.mesh(K.sph(.28, 8, 6), M(VASK), .05, y + 29, 10.15); B(0, y + 29, 10.1, .1, y + 30.2, 10.2, VASK);
      for (let i = 0; i < 8; i++) { const m = K.mesh(new T.ConeGeometry(.12, i % 2 ? .55 : .9, 4), M(0xe0a050), .05, y + 30.5, 10.15), a = i * PI / 4, d = i % 2 ? .28 : .45; m.position.x += Math.sin(a) * d; m.position.y += Math.cos(a) * d; m.rotation.z = -a; }
      const fy = Math.max(y, maa(-18, -.8)) + .14, g0 = maa(-18.6, -.8);
      B(-17.05, fy, -2, -16.9, fy + 3, .4, VV); B(-17.1, fy + .05, -1.8, -17.02, fy + 2.75, .2, 0x4a2e1e); B(-17.12, fy + .05, -.83, -17.1, fy + 2.75, -.77, 0x26180e);
      { const m = K.mesh(new T.CircleGeometry(1.2, 12, 0, PI), M(VV), -17.04, fy + 3, -.8); m.rotation.y = -H2; const q = K.mesh(new T.CircleGeometry(.9, 12, 0, PI), M(0x30404e), -17.07, fy + 3, -.8); q.rotation.y = -H2; }
      B(-18, g0 - 1, -2.2, -16.9, fy, .6, 0x9a9488); K.pind(-18, -2.2, -16.9, .6, fy); if (fy - g0 > .42) { B(-18.45, g0 - 1, -2, -18, (fy + g0) / 2, .4, 0x9a9488); K.pind(-18.45, -2, -18, .4, (fy + g0) / 2); }
      K.uks(-17.15, -.8, -H2, { to: 'saal', label: 'Astu kirikusse', w: 1.6, y: fy });
      silt('KANEPI JAANI KIRIK', 3, .36, -17.02, fy + 4.6, -.8, -H2, '#f0ece0', '#3a2a20');
      tegu('taht', 0, 19, maa(0, 19), 'Vaata koidutähte', ['kuke asemel täht. uhke', 'ainus Eestis, räägitakse', 'kael kange, täht läigib'], 30, 'vaatasid Kanepi koidutähte', 0, 1.8);
      const vh = maa(-20, 6), m = K.inimene({ x: -20, z: 4, y: maa(-20, 4), a: -1.6, nimi: 'köster Aksel', pose: 'seisab', jutt: ['torn on keset lõunaseina. harv asi', 'välk on siia korra löönud', 'uks on lahti, müts maha', 'orel mängib, kui viisakalt küsid'], look: { top: 0x2a2a30, hair: 0xb8b4ac, age: 68, glasses: 1 } });
      pink(-9, 14, PI); pink(9, 14, PI);
      for (let x = -24; x <= 24; x += 1.1) { const g = maa(x, 22); if (Math.abs(x) > 3) { B(x - .55, g - .4, 21.8, x + .55, g + .8 + (x * 3 % 2 > 1 ? .12 : 0), 22.3, x * 7 % 3 > 1 ? 0x8a8278 : 0x9a8e80); B(x - .57, g + .78, 21.75, x + .57, g + .98, 22.35, KA); K.takista(x - .55, g - .5, 21.8, x + .55, g + 1, 22.3); } }
      for (const [x, z] of [[-22, -15], [-10, -17], [4, -18], [18, -15], [23, 0], [22, 15], [-23, 16]]) puu(x, z, 8 + Math.abs(x % 3));
    },
    sees: {
      saal: { h: 7, valgus: { taevas: 0xfff4e4, maa: 0x8a7a66 }, tee(K) {
        const { M, silt, tegu } = LounaR3k(K), B = (a, b, c, d, e, f, col, s) => K.box(a, b, c, d, e, f, M(col), !!s), PU = 0x8a6a48, SE = 0xeee8da;
        B(-16.4, -.2, -8.6, 16.5, 0, 7.3, 0x9a9084); K.pind(-16.4, -8.6, 16.5, 7.3, 0);
        B(-16.7, 0, -8.9, 16.8, 6, -8.6, SE, 1); B(-16.7, 0, 7.3, 16.8, 6, 7.6, SE, 1); B(-16.7, 0, -8.6, -16.4, 8, 7.3, SE, 1); B(16.5, 0, -8.6, 16.8, 8, 7.3, SE, 1);
        const lagi = K.mesh(new T.CylinderGeometry(8.1, 8.1, 33, 16, 1, true, 0, PI), K.mat(0xa8886a, { side: T.DoubleSide }), 0, 6, -.65); lagi.rotation.set(0, 0, H2, 'XYZ'); lagi.scale.x = .24;
        for (const x of [-13, -8, -3, 2, 7, 12]) for (const [z, d] of [[-8.6, 1], [7.3, -1]]) { B(x - .75, 2, z, x + .75, 4.8, z + d * .02, 0xbcd8ee); B(x - .04, 2, z, x + .04, 4.8, z + d * .04, 0xffffff); B(x - .75, 3.6, z, x + .75, 3.68, z + d * .04, 0xffffff); }
        B(-16.4, 0, -1.1, 10.5, .015, .1, 0x8a2a2a);
        for (let i = 0; i < 10; i++) { const x = -8.4 + i * 1.6; for (const [z0, z1] of [[-7.6, -1.7], [.7, 6.4]]) { B(x, .4, z0, x + .45, .48, z1, PU); B(x - .08, .4, z0, x, 1.05, z1, PU); B(x - .08, 0, z0, x + .45, .9, z0 + .07, 0x6a4e34); B(x - .08, 0, z1 - .07, x + .45, .9, z1, 0x6a4e34); K.takista(x - .08, 0, z0, x + .45, .9, z1); } }
        for (const [x, z] of [[-.4, -2.2], [6, 1.2], [-6.8, -2.2]]) K.iste(x + .25, z, H2, { h: .48 });
        B(11, 0, -5, 16.5, .3, 3.7, 0xa89e90); K.pind(11, -5, 16.5, 3.7, .3);
        B(15.6, .3, -2.6, 16.45, 1.5, 1.3, VV, 1); B(15.5, 1.5, -2.8, 16.45, 1.6, 1.5, 0x7a2430);
        B(16.3, 1.6, -2.2, 16.46, 5.2, .9, 0x6a4a30); for (const z of [-2.3, -1.6, .3, 1]) { B(16.2, 1.6, z - .1, 16.4, 4.8 + (z > -2 && z < .5 ? .8 : 0), z + .1, 0x8a6a40); K.mesh(new T.ConeGeometry(.16, .7, 4), M(0xd8b040), 16.3, 5.2 + (z > -2 && z < .5 ? .8 : 0), z); }
        B(16.24, 2.1, -1.4, 16.28, 4.4, .1, 0x2a3a5a); B(16.2, 2.6, -.7, 16.24, 4, -.6, 0xf0d8a0); B(16.2, 3.4, -1.05, 16.24, 3.5, -.25, 0xf0d8a0); K.mesh(K.sph(.14, 8, 6), M(0xf0d8a0), 16.18, 4.15, -.65);
        for (const z of [-2.3, 1]) { K.mesh(K.cyl(.04, .14, .5, 8), M(PU), 15.9, 1.85, z); K.mesh(K.cyl(.035, .035, .25, 6), M(0xf6f0da), 15.9, 2.22, z); K.mesh(new T.SphereGeometry(.04, 5, 4).scale(1, 1.8, 1), new T.MeshBasicMaterial({ color: 0xffc050 }), 15.9, 2.42, z); }
        B(12.2, .3, 2.6, 13.2, 1.45, 3.5, VV, 1); B(12.15, 1.45, 2.55, 13.25, 1.55, 3.55, 0x6a4a30);
        K.asi('tool', 13.5, -4.2, 0, { y: .3 }); K.iste(13.5, -4.2, 0, { h: .48, y: .3 });
        B(-16.4, 3, -8.6, -12.6, 3.25, 7.3, PU); for (const z of [-5.4, -2.8, 1.2, 4]) { B(-12.85, 0, z - .12, -12.6, 3, z + .12, SE); K.ring(-12.72, z, .18, 0, 3); } B(-12.7, 3.25, -8.6, -12.6, 4.1, 7.3, VV);
        B(-16.4, 3.25, -4, -15.2, 4.6, 2.4, VV); for (let i = 0; i < 17; i++) { const z = -3.6 + i * .35, hh = 1 + Math.sin(i / 16 * PI) * 1.4 + (i % 2) * .15; K.mesh(K.cyl(.08, .08, hh, 8), M(0xc8ccd0), -15.3, 4.6 + hh / 2, z); }
        B(-14.6, 0, 5.2, -13.6, .75, 6.6, PU, 1); B(-14.5, .75, 5.3, -13.7, .8, 6.5, 0x26180e); for (let i = 0; i < 7; i++) B(-14.45, .8, 5.4 + i * .15, -13.9, .82, 5.5 + i * .15, VV); K.asi('taburet', -12.9, 5.9, -H2);
        silt('LAUL 1·6·9', 1.2, .5, 11.4, 2.6, -8.58, 0, '#3a2a1a', '#f4efdc');
        K.inimene({ x: 12, z: -2.8, a: -H2, nimi: 'köster Aksel', pose: 'seisab', jutt: ['altar on 1857. aasta maaliga', 'kasepuust tugitool on üle 200 aasta vana', 'lagi on puust võlv. vaata üles', 'mina laulan, sina ära sega'], look: { top: 0x2a2a30, hair: 0xb8b4ac, age: 68, glasses: 1 } });
        const t = K.inimene({ x: 2.2, z: 3, a: H2, nimi: 'tädi Ellen', pose: 'seisab', jutt: ['istu, pink on tasuta', 'su vend käis. magas jutluse ajal', 'vaikselt räägi, jumal kuuleb niikuinii'], look: { top: 0x5a4a6a, hair: 0xd8d4cc, age: 74, female: 1 } });
        tegu('kuunal_', 11.8, 3, .3, 'Süüta küünal', ['soe valgus. hea', 'soovisin, et Opel käivituks', 'teine küünal. igaks juhuks'], 30, 'süütasid Kanepi kirikus küünla');
        tegu('orel', -12.9, 4.6, 0, 'Vajuta oreliklahvi', ['BÕÕÕÕ', 'tädi Ellen võpatas. mina ka', 'peaaegu koraal'], 40, 'mängisid Kanepi orelil', () => { heli(K, 'klirin'); });
        tegu('annetus', -14.5, -1, 0, 'Poeta münt karpi', ['kõlises ausalt', 'üks euro. patud soodsalt', 'karp ütles aitäh. vist'], 20, 'toetasid kiriku katust');
        tegu('altar', 11.3, -.7, .3, 'Vaata altarit', ['kuldsed teravikud. ilus', 'vaikus. isegi mina', 'maal vaatab leebelt'], 20, 'seisid altari ees');
        K.uks(-16.4, -.8, H2, { to: null, label: 'Mine välja', w: 1.6 });
      } }
    }
  });
}
