// Viljandi raudteejaam, end of the line: the pale station house of 1953 with pilasters and a gabled middle, the platform, a train waiting and the buffer stop and the hall with a ticket window and buffet. Frame: the middle of the house, +z the town side, -z the track. The rides are l5/osad/rong.js.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const SEIN = 0xe4c890, VALGE = 0xf4f0e4, KATUS = 0x7a4436, TUME = 0x2b2622, KIVI = 0x8d8a82, PUIT = 0x7a4c28, ORANZ = 0xe8661a, KLAAS = 0x34465a;
  const RZ = x => -20.9 + x * .04, KALD = -.04;
  Koht({
    id: 'viljandi_jaam', nimi: 'Viljandi jaam', x: 50135, z: 118366.5, a: 1.154, r: 55, kaugus: 450, etak: [509148], takso: [50150, 118354, -0.45],
    valis(K) {
      const V = Vil2(K), { B, G, aken } = V;
      V.piir([[21.2, -4.5], [21, 6.6], [-21.2, 5.3], [-20.8, -6.3]], -1, 5.8, SEIN, { serv: VALGE, lagi: KATUS });
      V.kelp(-21, -6, 21.1, 6, 6, 3, KATUS);
      V.piir([[-6, -7.6], [6, -7.2], [6, 7.2], [-6, 6.8]], -1, 7.6, SEIN, { serv: VALGE, lagi: KATUS }); V.viil(-6, -7.4, 6, 7, 7.8, 2.8, KATUS, SEIN, 'z');
      for (const [z, s, a] of [[7.35, 1, 0], [-7.75, -1, PI]]) {
        for (const x of [-5.6, -2, 2, 5.6]) B(x - .25, 0, z - .1, x + .25, 7.2, z + .1, VALGE);
        for (const x of [-3.8, 3.8]) { aken(x, z, 1.2, 1.5, 3, a, { kaar: true }); aken(x, z, 5.5, 1.2, 1.2, a); }
        aken(0, z, 5.2, 1.6, 1.4, a, { kaar: true });
        K.mesh(new T.CircleGeometry(.6, 14), V.c(VALGE), 0, 8.8, s > 0 ? 7.06 : -7.46).rotation.y = a; K.mesh(new T.BoxGeometry(.07, .45, .03), V.c(TUME), 0, 8.95, s > 0 ? 7.1 : -7.5); K.mesh(new T.BoxGeometry(.32, .07, .03), V.c(TUME), .12, 8.8, s > 0 ? 7.1 : -7.5);
        B(-1.3, 0, z - .08, 1.3, 3.5, z + s * .06, VALGE); B(-1.05, 0, z, 1.05, 3.2, z + s * .1, PUIT); B(-.03, 0, z, .03, 3.2, z + s * .12, TUME);
      }
      for (const x of [-18.5, -15, -11.5, -8.4, 8.4, 11.5, 15, 18.5]) { aken(x, 5.95 + x * .031 - .05, 1.2, 1.4, 2.4, 0); aken(x, -5.6 - x * .045 - .1, 1.2, 1.4, 2.4, PI); }
      for (const z of [-2.5, 2.5]) { aken(-21.25, z, 1.2, 1.4, 2.4, -H2); aken(21.35, z, 1.2, 1.4, 2.4, H2); }
      V.silt('VILJANDI', 4.4, .8, 0, 4.4, 7.55, 0, { bg: '#f4f0e4', fg: '#17181a' }); V.silt('VILJANDI', 4.4, .8, 0, 4.4, -7.95, PI, { bg: '#f4f0e4', fg: '#17181a' });
      const riba = (x0, x1, dz, w, y0, y1, col, s = false) => K.kastR((x0 + x1) / 2, RZ((x0 + x1) / 2) + dz, KALD, (x1 - x0) / 2, w / 2, y0, y1, V.c(col), s);
      riba(-36, 34, 5.5, 8, -.4, .18, 0x8d8a84); K.pind(-36, -19.5, 34, -12, (x, z) => z > RZ(x) + 1.5 ? .18 : -1e9);
      riba(-36, 34, 1.6, .2, .18, .192, VALGE); riba(-36, 34, 2.2, .15, .18, .192, 0xe6c22e);
      for (let x = -30; x <= 30; x += 10) { B(x - .06, .18, -13, x + .06, 3.6, -12.88, 0x2e4a3a, true); B(x - .3, 3.6, -13.15, x + .3, 3.8, -12.7, VALGE); }
      for (const x of [-16, -9, 13, 19]) V.pink(x, -12.4, PI, PUIT, .18);
      for (const d of [-.8, .8]) riba(-72.6, -72, d, .3, 0, 1.1, 0x8a2a20, true); riba(-72.5, -72, 0, 2.4, .8, 1.1, VALGE, true);
      const vx = -22, L = 14; riba(vx - L / 2, vx + L / 2, 0, 2.8, .8, 3.6, ORANZ, true); riba(vx - L / 2 - .1, vx + L / 2 + .1, 0, 2.86, 1.9, 2.9, KLAAS); riba(vx - L / 2, vx + L / 2, 0, 2.5, 3.6, 3.95, 0xd8d8dc); riba(vx - L / 2, vx + L / 2, 0, 2.9, 1.35, 1.65, VALGE);
      for (const u of [-5, -1.7, 1.7, 5]) { riba(vx + u - .06, vx + u + .06, 0, 2.9, 1.65, 3.6, ORANZ); for (const d of [-1.1, 1.1]) K.mesh(new T.CylinderGeometry(.45, .45, .15, 10), V.c(TUME), vx + u, .6, RZ(vx + u) + d).rotation.x = H2; }
      riba(vx + 2.6, vx + 3.9, 1.4, .1, .8, 3, 0x22262c);
      const vj = K.inimene({ x: -13.5, z: -15.5, y: .18, a: .4, nimi: 'vedurijuht Kalev', look: { age: 47, hair: 0x5a4a3a, top: 0x2a3a5a }, jutt: ['siit edasi ainult rohi', 'lõpp-peatus, mine maha', 'vile annan kahe õlle eest', 'ma ei maga, ma ootan graafikut'] });
      V.tegu('vile', -13, -18, 'Anna rongivilet', () => { G().fx('horn'); G().say(vj, K.pick(['KURAT, MINE ÄRA SEALT', 'see oli minu töö', 'nüüd arvavad et läheb'])); }, { y: .18, r: 1.6 });
      V.tegu('puhver', -72, -21.5, 'Koputa tupikule', () => { const o = K.o; V.ytle(null, 'edasi ei saa', 'siin saabki Eesti otsa. peaaegu', 'raud on külm'); if (!o.tupik) { o.tupik = 1; G().add(30, 'jõudsid rööbaste lõppu'); } }, { y: V.maa(-72, -21.5), r: 2.4 });
      K.uks(0, 7.55, 0, { to: 'saal', label: 'Mine ootesaali', w: 2 }); K.uks(0, -7.95, PI, { to: 'saal', label: 'Mine ootesaali', w: 2 });
      V.tegu('kell', 0, 11.5, 'Vaata jaamakella', () => V.ytle(null, 'rong läks v tuleb', 'kell käib jaama aja järgi', 'poole õlle pealt on täpne'), { y: V.maa(0, 11.5), r: 2 });
    },
    sees: {
      saal: {
        h: 5, tee(K) {
          const V = Vil2(K), { B, G } = V, o = K.o;
          V.tuba(-7, -5.5, 7, 5.5, 5, 0xead8b0, 0xa89880);
          for (const [x0, z0, x1, z1] of [[-7, -5.5, -6.96, 5.5], [6.96, -5.5, 7, 5.5], [-7, -5.5, 7, -5.46], [-7, 5.46, 7, 5.5]]) { B(x0, 0, z0, x1, 1.3, z1, PUIT); B(x0, 4.4, z0, x1, 4.6, z1, VALGE); }
          for (const x of [-4.5, 4.5]) for (const z of [-5.44, 5.44]) { B(x - 1, 1.8, z - .02, x + 1, 4, z + .02, 0xbcd4ec); B(x - .04, 1.8, z - .04, x + .04, 4, z + .04, VALGE); }
          B(-.02, 3.9, -.02, .02, 5, .02, TUME); for (let i = 0; i < 8; i++) K.mesh(K.sph(.1, 6, 4), V.c(0xfff0c0, { emissive: 0xffd878 }), Math.cos(i * PI / 4) * .7, 3.9, Math.sin(i * PI / 4) * .7); K.mesh(new T.TorusGeometry(.7, .04, 5, 16), V.c(0xd8b040), 0, 3.85, 0).rotation.x = H2;
          B(-7, 0, -3.6, -5.4, 1.05, -1.2, PUIT, true); for (const z of [-3.55, -1.25]) B(-5.5, 1.05, z - .05, -5.4, 2.4, z + .05, VALGE); B(-5.5, 2.4, -3.6, -5.4, 2.8, -1.2, VALGE); V.silt('KASSA', 1.6, .34, -5.38, 2.6, -2.4, H2, { bg: '#7a2a20', fg: '#ffe0a0' });
          const kassa = K.inimene({ x: -6.3, z: -2.4, a: H2, nimi: 'kassiir Õie', look: { age: 60, woman: true, hair: 0xb89a70, top: 0x4a5a7a, glasses: 1 }, jutt: ['kassa on kinni, ma lihtsalt istun', 'pilet rongist', 'siit saab ainult tagasi', 'vanasti käis rong Riiga'] });
          V.tegu('pilet', -4.6, -2.4, 'Küsi piletit', () => G().say(kassa, K.pick(['kuhu? siit on üks suund', 'uksest välja ja vasakule, küsi juhilt', 'mul on ainult kommid'])));
          B(5.4, 0, -3.8, 6.1, 1.05, -.8, PUIT, true); B(5.3, 1.05, -3.9, 6.2, 1.12, -.7, TUME); V.silt('PUHVET', 2.2, .42, 6.93, 3, -2.3, -H2, { bg: '#7a2a20', fg: '#ffe0a0' }); for (const y of [1.4, 1.95]) { B(6.6, y - .06, -3.6, 7, y, -1, PUIT); for (let z = -3.4; z < -1.1; z += .3) K.mesh(new T.CylinderGeometry(.07, .07, .34, 7), V.c([0x6a3a10, 0x2f6a3a, 0xc8a040][Math.abs(Math.round(z * 9)) % 3]), 6.8, y + .17, z); }
          const puh = K.inimene({ x: 6.55, z: -2.3, a: -H2, nimi: 'puhvetimees Arvi', look: { age: 50, hair: 0x2a2018, beard: true, top: 0xf0ece0 }, jutt: ['seljanka on tänane', 'rongini on aega, istu', 'mulgikapsas otsas, mulgi pudru on'] });
          V.tegu('olu', 4.4, -3, 'Osta õlu 3 €', () => { if (!G().maksa(3)) return G().say(puh, 'raha enne'); G().drink('beer'); G().say(puh, K.pick(['rongiks jõudu', 'klaas tagasi', 'lõpp-peatuse terviseks'])); });
          V.tegu('puder', 4.4, -1.4, 'Söö mulgiputru 3 €', () => { if (!G().maksa(3)) return G().say(puh, 'puder maksab'); G().fx('gulp'); V.ytle(null, 'MULK', 'kõht on täis nädalaks', 'kruubid ja kartul, armastus'); if (!o.puder) { o.puder = 1; G().add(30, 'sõid Viljandi jaamas mulgiputru'); } });
          for (const x of [-2.6, 2.2]) { V.pink(x, 1.2, PI, PUIT); V.pink(x, 2.1, 0, PUIT); }
          K.inimene({ x: -2.2, z: 2.1, a: 0, pose: 'istub', nimi: 'tudeng Liisi', look: { age: 21, woman: true, hair: 0x2a2a6a, top: 0x8a3a3a }, jutt: ['pillikott käib ka piletiga', 'folk on suvel, ma lihtsalt harjutan', 'sõidan ema juurde pesu pesema'] });
          B(-7, 0, 2, -6.3, 2, 4.4, 0x5a6a72, true); for (let z = 2.1; z < 4.3; z += .55) for (let y = .2; y < 1.9; y += .6) B(-6.3, y, z, -6.26, y + .5, z + .46, 0x7a8a92);
          V.tegu('kapp', -5.2, 3.2, 'Proovi pagasikappi', () => { G().fx('clank'); V.ytle(null, 'kinni. seest tuleb kandlehäält', 'tühi', 'keegi unustas ühe saapa'); });
          K.uks(0, 5.42, PI, { to: null, label: 'Mine linna', w: 2 }); B(-1.1, 0, 5.44, 1.1, 2.8, 5.5, PUIT);
          K.uks(0, -5.42, 0, { to: null, label: 'Mine perroonile', w: 2 }); B(-1.1, 0, -5.5, 1.1, 2.8, -5.44, PUIT);
          K.valgus(0, 3.8, 0, 0xfff0d0, 9, 16);
        }
      }
    }
  });
}
