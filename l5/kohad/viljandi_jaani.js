// Viljandi Jaani kirik: the white church with its west tower and red roof at the edge of the castle park, the nave with an organ and the bells up in the tower. Frame: the middle of the church, +x the altar end (east), +z south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const VALGE = 0xf2f0e8, VARI = 0xd8d4c8, KATUS = 0x9a4434, TUME = 0x3a3632, KIVI = 0x8d8a82, PUIT = 0x7a5232;
  const TORN = -21.6, TZ = .9, koonus = (V, K, x, y, z, r, h, col, n = 4) => { K.mesh(new T.ConeGeometry(r, h, n), V.c(col), x, y + h / 2, z).rotation.y = PI / n; };
  Koht({
    id: 'viljandi_jaani', nimi: 'Jaani kirik', x: 51438, z: 117836, a: -.182, r: 40, kaugus: 800, etak: [215361], takso: [51475, 117813, -0.75],
    kauge(K) { K.mesh(new T.BoxGeometry(9, 26, 9), K.mat(VALGE), TORN, 13, TZ); K.mesh(new T.ConeGeometry(5, 11, 8), K.mat(TUME), TORN, 31.5, TZ); K.mesh(new T.BoxGeometry(42, 10, 14), K.mat(VALGE), 4, 5, 1); K.mesh(new T.BoxGeometry(42, 4, 9), K.mat(KATUS), 4, 12, 1); },
    valis(K) {
      const V = Vil2(K), { B, aken, viil, G, piir } = V;
      piir([[-17.2, 8.7], [-17.2, -6.8], [8.5, -6.6], [8.7, 5.8], [9.7, 5.8], [9.7, 8.7]], -1.6, 9.5, VALGE, { serv: VARI, lagi: VARI });
      viil(-17.2, -6.8, 9.2, 8.7, 9.7, 6.4, KATUS, VALGE);
      piir([[8.7, -6.2], [18.8, -5.7], [24.8, -6.3], [26.4, -2], [25.7, 2.4], [23.4, 5.7], [8.7, 5.8]], -1.6, 8, VALGE, { serv: VARI, lagi: KATUS });
      viil(8.7, -5.9, 22.5, 5.6, 8.2, 4.8, KATUS, VALGE);
      V.tahud([[[22.9, 8.2, -6.1], [26.4, 8.2, -2], [22.5, 13, -.15]], [[26.4, 8.2, -2], [25.7, 8.2, 2.4], [22.5, 13, -.15]], [[25.7, 8.2, 2.4], [22.9, 8.2, 5.9], [22.5, 13, -.15]]], KATUS, [18, 0, 0]);
      piir([[8.5, -6.4], [8.6, -10.4], [18.9, -10.6], [18.8, -5.7]], -1.2, 4.6, VALGE, { serv: VARI }); viil(8.6, -10.5, 18.9, -6, 4.8, 2.2, KATUS, VALGE);
      for (const x of [-13, -7.6, -2.2, 3.2]) { aken(x, 8.9, 2.4, 1.6, 4.4, 0, { kaar: true }); B(x + 2.3, -1, 8.7, x + 3.1, 6.6, 9.5, VALGE, true); B(x + 2.25, 6.6, 8.7, x + 3.15, 6.95, 9.55, KATUS); }
      for (const x of [-13, -7.6, -2.2, 3.2]) aken(x, -6.92, 2.4, 1.6, 4.4, PI, { kaar: true });
      for (const x of [13, 18]) aken(x, 6, 2.2, 1.4, 3.6, 0, { kaar: true });
      aken(21, -6.3, 2.2, 1.4, 3.6, PI, { kaar: true }); aken(26.3, .2, 2.4, 1.3, 3.8, 1.4, { kaar: true });
      piir([[-25.9, 5.2], [-25.9, -3.4], [-17.2, -3.4], [-17.2, 5.2]], -1.8, 24, VALGE);
      for (const y of [9.8, 17, 23.7]) B(-26.25, y, -3.75, -16.85, y + .35, 5.55, VARI);
      for (const [x, z, a] of [[-26.15, TZ, -H2], [TORN, -3.65, PI], [TORN, 5.45, 0], [-16.95, TZ, H2]]) { aken(x, z, 18.6, 2, 3, a, { kaar: true, klaas: TUME }); K.mesh(new T.CircleGeometry(1, 14), V.c(0x2a3440), x + Math.sin(a) * .04, 15, z + Math.cos(a) * .04).rotation.y = a; K.mesh(new T.RingGeometry(1, 1.25, 14), V.c(VARI), x + Math.sin(a) * .06, 15, z + Math.cos(a) * .06).rotation.y = a; }
      aken(-26.15, TZ, 6, 1.4, 2.6, -H2, { kaar: true });
      koonus(V, K, TORN, 24.1, TZ, 6.4, 4, KATUS); B(TORN - 2, 25.5, TZ - 2, TORN + 2, 29.5, TZ + 2, VALGE); for (const [x, z, a] of [[-2.05, 0, -H2], [2.05, 0, H2], [0, -2.05, PI], [0, 2.05, 0]]) aken(TORN + x, TZ + z, 26.6, 1, 1.6, a, { kaar: true, klaas: TUME, rist: 0 });
      koonus(V, K, TORN, 29.5, TZ, 2.9, 9.5, TUME, 8); K.mesh(K.sph(.35), V.c(0xd8b040), TORN, 39.2, TZ); B(TORN - .06, 39.2, TZ - .06, TORN + .06, 41.4, TZ + .06, 0xd8b040); B(TORN - .55, 40.6, TZ - .06, TORN + .55, 40.75, TZ + .06, 0xd8b040);
      B(-26.35, 0, TZ - 1.4, -26.1, 3.2, TZ + 1.4, VARI); B(-26.42, 0, TZ - 1.1, -26.32, 3, TZ + 1.1, 0x5a3a22); K.mesh(new T.CircleGeometry(1.1, 12, 0, PI), V.c(0x5a3a22), -26.43, 3, TZ).rotation.y = -H2; B(-26.46, 0, TZ - .03, -26.42, 3.8, TZ + .03, TUME);
      B(-27.6, -1.2, TZ - 1.8, -26.1, .05, TZ + 1.8, KIVI);
      V.silt('JAANI KIRIK', 2.2, .45, -26.2, 2.2, TZ + 3, -H2, { bg: '#f2ead8', fg: '#3a3632' });
      K.uks(-26.45, TZ, -H2, { to: 'kirik', label: 'Mine kirikusse', w: 2.2 });
      for (const x of [-10, 2]) V.pink(x, 13.5, 0, 0x6a4a2a, V.maa(x, 13.5));
      V.tegu('torn', -28.5, TZ + 2.5, 'Vaata torni', () => V.ytle(null, 'kell näitab vanadust', 'valge nagu uus särk', 'sealt näeks järve ära'), { y: V.maa(-28.5, TZ + 2.5), r: 1.8 });
    },
    sees: {
      kirik: {
        h: 7, tee(K) {
          const V = Vil2(K), { B, G } = V, o = K.o;
          V.tuba(-12, -6, 13, 6, 7, 0xf4f2ea, 0x8a7a68, 0xece6d4);
          B(-12, 0, -1.1, 8, .012, 1.1, 0x8a2a2a);
          for (const x of [-8, -3, 2, 7]) for (const [z, a] of [[-5.98, 0], [5.98, PI]]) { K.kastR(x, z, a, .8, .02, 1.8, 4.8, V.c(0xbcd4ec), false); K.kastR(x, z + Math.cos(a) * .03, a, .05, .02, 1.8, 4.8, V.c(VALGE), false); K.mesh(new T.CircleGeometry(.8, 12, 0, PI), V.c(0xbcd4ec), x, 4.8, z + Math.cos(a) * .02).rotation.y = a; }
          for (let x = -5.6; x <= 4.5; x += 2) for (const z of [-3.1, 3.1]) { B(x - .25, .42, z - 1.6, x + .25, .49, z + 1.6, PUIT); B(x - .32, .49, z - 1.6, x - .25, 1.1, z + 1.6, PUIT); for (const e of [-1.6, 1.52]) B(x - .34, 0, z + e, x + .28, .9, z + e + .08, PUIT); K.takista(x - .34, 0, z - 1.6, x + .28, 1.05, z + 1.6); K.iste(x + .04, z - Math.sign(z) * 1, H2, { h: .49 }); }
          B(9, 0, -6, 13, .15, 6, 0x9a8a78); K.pind(9, -6, 13, 6, .15);
          B(11.4, .15, -1.3, 12.3, 1.15, 1.3, VALGE, true); B(11.35, 1.15, -1.45, 12.35, 1.2, 1.45, 0xfaf8f2);
          B(12.93, 1.6, -1.2, 13, 4.8, 1.2, PUIT); B(12.9, 2.4, -.1, 12.93, 4.3, .1, 0xd8b040); B(12.9, 3.6, -.6, 12.93, 3.8, .6, 0xd8b040);
          const leegid = [-.9, -.65, .65, .9].map(z => { K.mesh(new T.CylinderGeometry(.035, .035, .34, 6), V.c(VALGE), 11.8, 1.37, z); const f = K.lahti(K.mesh(new T.ConeGeometry(.04, .12, 6), V.c(0xffd060, { emissive: 0xffa020 }), 11.8, 1.61, z)); f.visible = !!o.kuunal; return f; });
          V.tegu('kuunal', 10.3, 0, 'Süüta küünlad', () => { leegid.forEach(f => f.visible = true); G().fx('clank'); V.ytle(null, 'ilus', 'ema eest', 'nii'); if (!o.kuunal) { o.kuunal = 1; G().add(25, 'süütasid Jaani kirikus küünlad'); } });
          B(-12, 3.3, -6, -8.6, 3.5, 6, PUIT); for (const z of [-4.5, 4.5]) B(-8.9, 0, z - .15, -8.6, 3.3, z + .15, PUIT, true); B(-8.7, 3.5, -6, -8.6, 4.4, 6, VALGE);
          for (let i = -8; i <= 8; i++) { const h = 2.6 - Math.abs(i) * .13 - (i % 2 ? .25 : 0); K.mesh(new T.CylinderGeometry(.09, .09, h, 7), V.c(0xc8ccd4), -11.6, 3.9 + h / 2, i * .26); } B(-11.9, 3.5, -2.4, -11.3, 3.95, 2.4, PUIT);
          B(-9.9, 0, 2.6, -9, 1, 4, PUIT, true); B(-9.85, 1, 2.7, -9.05, 1.06, 3.9, TUME); for (let z = 2.75; z < 3.85; z += .11) B(-9.2, 1.06, z, -9.05, 1.08, z + .07, VALGE);
          V.tegu('orel', -8.2, 3.3, 'Vajuta orelit', () => { G().fx('horn'); const n = o.orel = (o.orel || 0) + 1; G().say(mees, n > 2 ? 'aitab küll, pojad' : K.pick(['see oli madal fa', 'jalad ka, või ära üldse', 'tasakesi, kirik ikka'])); });
          const mees = K.inimene({ x: 8, z: 2.8, a: -H2, nimi: 'köster Hillar', look: { age: 63, hair: 0xb0a898, top: 0x22262c, glasses: 1 }, jutt: ['tere tulemast, mütsid peast', 'tornis on kellamäng, mine vaata', 'su sõbrad vaatavad lage. õigesti teevad', 'õlut siin ei pakuta, armu küll'] });
          V.tegu('lagi', 0, 0, 'Vaata lage', () => V.ytle(null, 'kõrge', 'kaja kaja kaja', 'siin räägi vaiksemalt'));
          K.uks(-11.92, 0, H2, { to: null, label: 'Mine õue', w: 2 }); B(-12, 0, -1.1, -11.94, 2.8, 1.1, 0x5a3a22);
          K.uks(-11.92, -4.6, H2, { to: 'kellad', label: 'Roni kellade juurde', w: 1.1 }); B(-12, 0, -5.2, -11.94, 2.3, -4, PUIT);
          K.valgus(10, 4.5, 0, 0xfff2d8, 7, 14); K.valgus(-2, 5.5, 0, 0xfff2d8, 7, 16);
        }
      },
      kellad: {
        h: 4, tee(K) {
          const V = Vil2(K), { B, G } = V, o = K.o;
          V.tuba(-3.6, -3.6, 3.6, 3.6, 4, 0xc8bca8, PUIT, 0x5a4028);
          for (const z of [-2.2, -.8]) B(-3.6, 3, z - .1, 3.6, 3.2, z + .1, 0x4a3420);
          const kellad = []; for (let i = 0; i < 11; i++) { const s = .42 - (i % 6) * .045, x = -2.6 + (i % 6) * 1.05 + (i > 5 ? .5 : 0), z = i > 5 ? -.8 : -2.2, g = new T.Group(); g.position.set(x, 3, z); K.g.add(g); K.mesh(new T.CylinderGeometry(s * .45, s, s * 1.5, 10), V.c(0xa88440), x, 3 - s * .9, z); kellad.push(g); }
          for (const x of [-3.58, 3.58]) { K.kastR(x, .6, H2, .9, .02, 1.1, 2.6, V.c(0x9ac4e8), false); for (let y = 1.3; y < 2.6; y += .35) B(x - .05, y, -.3, x + .05, y + .07, 1.5, PUIT); }
          B(-.9, 0, -3.4, .9, 1, -2.9, 0x5a3a22, true); for (let i = 0; i < 9; i++) B(-.8 + i * .2, 1, -3.1, -.7 + i * .2, 1.06, -2.7, VALGE);
          let lugu = 0, t = 0; const read = ['BIM BAM BOM', 'DING DONG DING', 'BIMM... BOMMM'];
          V.tegu('mang', 0, -2, 'Mängi kellamängu', () => { t = 3; G().fx('clank'); G().toast(read[lugu++ % 3]); G().hiljem(.5, () => G().fx('clank')); G().hiljem(1, () => G().fx('clank')); if (!o.mang) { o.mang = 1; G().add(40, 'mängisid Viljandi kellasid'); } });
          V.tegu('vaata', 2.5, .6, 'Piilu luugist', () => V.ytle(null, 'järv on alles', 'lossimäed. ja keegi otsib autot', 'Viljandi on väike ja punane'));
          V.tegu('suurim', -2.4, -1.4, 'Loe kellasid', () => V.ytle(null, 'kakskümmend viis, üks on peidus', 'üksteist, siis läks sassi', 'kõige suurem on Torja mõõtu'));
          K.inimene({ x: 2.2, z: 2.2, a: -2.4, nimi: 'kellamees Priidik', look: { age: 41, hair: 0x6a4a2a, top: 0x5a6a3a }, jutt: ['kõrvaklapid ma andsin eile ära', 'kella kaheteistkümnest mängib ise', 'ära nööri küljes kiigu'] });
          K.uks(-2.4, 3.52, PI, { to: 'kirik', label: 'Mine alla', w: 1.1 }); B(-3, 0, 3.54, -1.8, 2.3, 3.6, PUIT);
          K.valgus(0, 2.2, 1, 0xfff0d0, 6, 9);
        }
      }
    }
  });
}
