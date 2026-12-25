// Kärdla Johannese kirik (1863): the whitewashed limestone hall church of the cloth mill workers, pointed windows and the big wooden tower of 1929 over the west end; inside pews, pillars, pulpit, altar painting and organ loft. Frame: the real outline, +x east.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, VALGE = 0xece8dc, PUIT = 0x6e3426, TUME = 0x3e2018, KATUS = 0x7a2e24, KLAAS = 0x34465a;
  Koht({
    id: 'kardla_kirik', nimi: 'Kärdla Johannese kirik', x: -113691.5, z: 46903.7, a: -.245, r: 30, kaugus: 600, etak: [465845], jata: false, takso: [-113718, 46890, 1.3], tapp: [],
    valis(K) {
      const { B, maa, silt } = LaasKardla(K), L = LAAS_K, P = L.pliiats(K), m = K.mat(VALGE), y = maa(-19.6, .2);
      const Q = [[-16.8, -7], [12, -7], [11.8, -4.3], [15.7, -4.3], [18.1, -1.6], [18.1, 2.3], [15.6, 4.7], [15.8, 8.3], [-16.8, 8.3]];
      Q.forEach(([ax, az], i) => { const [bx, bz] = Q[(i + 1) % Q.length], l = Math.hypot(bx - ax, bz - az); K.kastR((ax + bx) / 2, (az + bz) / 2, Math.atan2(az - bz, bx - ax), l / 2 + .1, .2, y - 1, y + 6, m, true); });
      // tall pointed windows
      for (const x of [-12.6, -7.2, -1.8, 3.6, 9]) { L.aken(P, x, y + 1.7, -7.2, PI, 1.4, 3.4); L.aken(P, x, y + 1.7, 8.5, 0, 1.4, 3.4); }
      L.aken(P, 18.3, y + 1.8, .35, H2, 1.3, 3.2);
      L.katus(P, -16.8, -7, 12, 8.3, y + 6, y + 10.8, KATUS, m, .45); L.katus(P, 12, -4.3, 17, 4.7, y + 6, y + 8.6, KATUS, m, .3);
      P.kast(KATUS, 11.8, y + 6, 4.6, 15.9, y + 6.25, 8.5); P.kast(KATUS, 16.8, y + 6, -1.7, 18.3, y + 6.2, 2.4);
      // west porch with the door
      for (const [a, b, c, d] of [[-19.7, -1.7, -16.8, -1.4], [-19.7, 1.8, -16.8, 2.1], [-19.7, -1.4, -19.4, 1.8]]) B(a, y - .5, b, c, y + 3.2, d, VALGE, true);
      L.katus(P, -19.7, -1.7, -16.8, 2.1, y + 3.2, y + 4.7, KATUS, m, .25);
      L.kaar(P, 0xc8c0ac, -19.72, y, .2, -H2, 1.9, 2.8, .03); L.kaar(P, PUIT, -19.72, y, .2, -H2, 1.6, 2.6, .06); P.kast(TUME, -19.82, y, .18, -19.78, y + 2.2, .22); P.kast(0xd8b050, -19.86, y + 1.1, .35, -19.8, y + 1.2, .45);
      // the wooden tower: four sides, wide bell shutters, a spire with a cross
      P.kast(PUIT, -16.2, y + 6.5, -1.9, -11.4, y + 14.4, 2.9);
      P.kast(TUME, -16.4, y + 10.9, -2.1, -11.2, y + 11.2, 3.1); P.kast(TUME, -16.4, y + 14.4, -2.1, -11.2, y + 14.7, 3.1);
      for (const [x, z, a] of [[-16.2, .5, -H2], [-11.4, .5, H2], [-13.8, -1.9, PI], [-13.8, 2.9, 0]]) { L.kaar(P, VALGE, x, y + 11.4, z, a, 3, 2.7, .02); L.kaar(P, TUME, x, y + 11.55, z, a, 2.6, 2.4, .05); for (let j = 0; j < 4; j++) { const c = Math.cos(a) * 1.2, s = -Math.sin(a) * 1.2, ox = Math.sin(a) * .09, oz = Math.cos(a) * .09, h = y + 11.8 + j * .4; P.nel(PUIT, [x - c + ox, h, z - s + oz], [x + c + ox, h, z + s + oz], [x + c + ox, h + .14, z + s + oz], [x - c + ox, h + .14, z - s + oz], [Math.sin(a), 0, Math.cos(a)]); } }
      P.toru(KATUS, -13.8, y + 14.7, .5, 3.5, .5, 4.4, 4, PI / 4); P.toru(KATUS, -13.8, y + 19.1, .5, .5, .03, 1.6, 4, PI / 4);
      P.kast(0x2a2a2e, -13.87, y + 20.4, .43, -13.73, y + 22, .57); P.kast(0x2a2a2e, -13.86, y + 21.3, -.05, -13.74, y + 21.45, 1.05);
      // flagstones at the door and a bench by the wall
      P.kast(0xb4ac98, -22.5, y - .1, -1.2, -19.6, y + .04, 1.6);
      P.lopp(); K.asi('laas_pink', -20.5, 5, -H2, { y: maa(-20.5, 5) });
      const s = silt('KÄRDLA JOHANNESE KIRIK\n1863', 1.6, .7, -19.73, y + 1.7, -1.05, -H2, { bg: '#2e3a4a' }); s.scale.set(.42, .6, 1);
      K.uks(-19.6, .2, -H2, { to: 'saal', label: 'Mine kirikusse', y, w: 1.6 });
      K.tegu({ id: 'torn', x: -23, z: .2, y, r: 2, label: 'Vaata torni', fn: () => K.G.say(K.G.P, K.pick(['torn on puust, luugid lahti', 'kell elab seal üleval', '1929. tehti uus ja suur']), 2.6) });
    },
    sees: {
      saal: {
        h: 6.6, tee(K) {
          const { B, silt, ytle, korra } = LaasKardla(K), L = LAAS_K, P = L.pliiats(K), G = K.G, o = K.o, heli = (n, x, z) => G.varu.helid?.mangi(n, ...K.linna(x, z), .6);
          K.pind(-16.6, -6.6, 11.6, 7.9, 0); K.pind(11.6, -3.9, 17.6, 4.3, (x) => x > 12.6 ? .3 : .15);
          B(-16.8, -.2, -6.8, 11.6, 0, 8.1, 0x8a6a48); B(11.6, -.2, -4.1, 12.6, .15, 4.5, 0x9a9486); B(12.6, -.2, -4.1, 17.8, .3, 4.5, 0x9a9486); B(-16.6, 0, -.2, 11.6, .012, 1.5, 0x8c2c26);
          B(-16.8, 6.6, -6.8, 11.6, 6.75, 8.1, 0xc8a878); B(11.6, 5.6, -4.1, 17.8, 5.75, 4.5, 0xc8a878); for (let x = -13; x < 11; x += 4) B(x - .12, 6.4, -6.6, x + .12, 6.6, 7.9, 0x8a6440);
          for (const [a, b, c, d] of [[-16.8, -6.8, 11.6, -6.6], [-16.8, 7.9, 11.6, 8.1], [-16.8, -6.6, -16.6, 7.9], [11.6, -6.6, 11.8, -3.9], [11.6, 4.3, 11.8, 7.9], [11.6, -4.1, 17.8, -3.9], [11.6, 4.3, 17.8, 4.5], [17.6, -3.9, 17.8, 4.3]]) B(a, 0, b, c, 6.6, d, VALGE, true);
          B(11.6, 5.6, -3.9, 11.8, 6.6, 4.3, VALGE);
          for (const x of [-12.6, -7.2, -1.8, 3.6, 9]) { L.aken(P, x, 1.7, -6.6, 0, 1.4, 3.4, 0xc8c0ac, 0xa8c4d8); L.aken(P, x, 1.7, 7.9, PI, 1.4, 3.4, 0xc8c0ac, 0xa8c4d8); }
          for (const z of [-3, 4.3]) for (const x of [-8.6, -3.2, 2.2, 7.6]) { P.kast(0xe0d8c4, x - .18, 0, z - .18, x + .18, 6.6, z + .18); P.kast(0x8a6440, x - .25, 4.4, z - .25, x + .25, 4.65, z + .25); K.takista(x - .2, -1, z - .2, x + .2, 3, z + .2); }
          K.kobar('kirikupink', [-9.8, -7.4, -5, -2.2, .2, 2.6, 5, 7.2].flatMap(x => [[x, -1.9, H2], [x, 3.2, H2]]), { w: 2.8, col: 0x8a6440 });
          K.iste(5, -1.6, H2, { h: .45 }); K.iste(.2, 2.8, H2, { h: .45 });
          // altar: table, neo-gothic frame, the painting of the cross
          B(15.6, .3, -1.1, 16.4, 1.3, 1.5, 0xf4f2ea, true); B(15.55, 1.3, -1.2, 16.45, 1.36, 1.6, 0xfaf8f0); B(15.58, .7, -.2, 15.62, 1.25, .6, 0x8c2c26);
          L.kaar(P, TUME, 17.58, 1.4, .2, -H2, 2.6, 3.9, .03); L.kaar(P, 0x2e3a50, 17.58, 1.7, .2, -H2, 1.9, 3.1, .07);
          P.kast(0x5a3a22, 17.44, 2, .12, 17.5, 4.2, .28); P.kast(0x5a3a22, 17.44, 3.55, -.45, 17.5, 3.7, .85); P.kast(0xd8b898, 17.4, 2.6, .1, 17.44, 3.55, .3); P.kast(0xd8b898, 17.4, 3.55, -.35, 17.44, 3.65, .75); P.kast(0xf0ece0, 17.39, 2.75, .08, 17.44, 3, .32);
          for (const x of [-1.6, 2]) { P.kast(TUME, 17.45, 1.3, x - .1, 17.58, 5.2, x + .1); P.toru(TUME, 17.5, 5.2, x, .14, .01, .6, 4); }
          for (const z of [-.8, 1.2]) { P.toru(0xc9a03a, 16, 1.36, z, .12, .04, .3, 6); P.toru(0xfff2c0, 16, 1.66, z, .03, .03, .25, 5); P.toru(K.mat(0xffc040, { emissive: 0xc07000 }), 16, 1.91, z, .045, 0, .14, 5); }
          // carved pulpit
          P.toru(TUME, 10.4, 0, -5.4, .18, .18, 1.2, 8); P.toru(0x7a5030, 10.4, 1.2, -5.4, .75, .9, 1.1, 8); P.toru(0xc9a03a, 10.4, 2.3, -5.4, .95, .95, .1, 8); P.toru(0x7a5030, 10.4, 4.1, -5.4, 1, .3, .4, 8); K.ring(10.4, -5.4, .95);
          // organ loft over the door
          B(-16.6, 3.1, -6.6, -13.4, 3.3, 7.9, 0x8a6440); B(-13.5, 3.3, -6.6, -13.4, 4.1, 7.9, 0x7a5030);
          for (const z of [-3, 4.3]) { P.kast(0x8a6440, -13.65, 0, z - .12, -13.4, 3.1, z + .12); K.takista(-13.7, -1, z - .15, -13.35, 3, z + .15); }
          P.kast(PUIT, -16.55, 3.3, -1.8, -15.6, 5.2, 3); for (let i = 0; i < 11; i++) { const z = -1.35 + i * .38, h = 1.3 - Math.abs(i - 5) * .12; P.toru(0xc8ccd2, -15.5, 4, z, .11, .11, h, 6); }
          // hanging lamps
          for (const x of [-6, 4.8]) { P.kast(0x2a2a2e, x - .02, 4.6, .63, x + .02, 6.6, .67); P.toru(0xc9a03a, x, 4.5, .65, .6, .6, .08, 10); for (let i = 0; i < 6; i++) { const a = i / 6 * PI * 2; P.toru(K.mat(0xfff2c0, { emissive: 0x9a8040 }), x + Math.sin(a) * .58, 4.58, .65 + Math.cos(a) * .58, .05, .03, .2, 5); } }
          P.lopp();
          K.tegu({ id: 'maal', x: 13.8, z: .2, y: .3, r: 1.5, label: 'Vaata altarimaali', fn: () => { ytle('maal', ['"Kristus ristil", 1889', 'vaikne pilt. seisad natuke', 'isegi mootor peas jääb vait']); korra('maal', 40, 'vaatasid altarimaali'); G.varu.elu?.lahe(6); } });
          B(-12.1, 0, 5.8, -11.1, .9, 6.3, 0x5a3a22, true); B(-12, .9, 5.85, -11.2, .94, 6.25, 0xc8b070); for (let i = 0; i < 5; i++) B(-11.9 + i * .16, .94, 6, -11.86 + i * .16, 1.14, 6.04, 0xfff2c0);
          K.tegu({ id: 'kuunal', x: -11.6, z: 5, r: 1.3, label: 'Süüta küünal', fn: () => { if (!o.kuunal) { o.kuunal = 1; G.add(40, 'süütasid küünla'); G.varu.elu?.lahe(8); } ytle('kuunal', ['...', 'memme eest', 'ja et Opel käima läheks']); } });
          K.tegu({ id: 'orel', x: -12.4, z: .2, r: 1.5, label: 'Kuula orelit', fn: () => { heli('orel', -15, .5); G.hiljem(1.5, () => G.say(G.P, K.pick(['kõlab kaugele', 'seinad laulavad kaasa', 'siin on hea kõla']), 2.6)); korra('orel', 40, 'kuulasid orelit'); } });
          K.inimene({ x: 9.2, z: 2.2, a: -H2, nimi: 'köster Helju', pose: 'seisab', jutt: ['vabrikurahvas kogus ise selle kiriku raha', 'torn sai suurem aastal 29', 'mütsi võid peast võtta', 'su sõber võib ka istuda, vaikselt'], look: { top: 0x3a3a48, hair: 0xc8c4bc, age: 66, woman: true, glasses: 1 } });
          B(-16.6, 0, -.55, -16.55, 2.4, .95, TUME); B(-16.55, 1.1, .6, -16.5, 1.2, .7, 0xd8b050); K.uks(-16.6, .2, H2, { to: null, label: 'Mine välja' });
          K.valgus(-8, 5, .6, 0xfff0d8, 8, 18); K.valgus(4, 5, .6, 0xfff0d8, 8, 18); K.valgus(14, 4.5, .2, 0xffe0b0, 6, 10);
        }
      }
    }
  });
}
