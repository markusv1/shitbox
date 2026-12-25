// Viljandi bussijaam: the low station house with a glass front, the covered platforms with buses behind it and a waiting hall with a kiosk. Frame: the middle of the house, +z the town side (west), -z the platforms.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const SEIN = 0xd8d4cc, TUME = 0x3a4048, VALGE = 0xf2f0ea, KLAAS = 0x34506a, SIN = 0x1f4a7a, KIVI = 0x8d8a82, ASF = 0x55565a;
  Koht({
    id: 'viljandi_bussijaam', nimi: 'Viljandi bussijaam', x: 51555, z: 117029, a: -1.717, r: 40, kaugus: 350, etak: [211970], takso: [51522.3, 117024.8, -0.08],
    valis(K) {
      const V = Vil2(K), { B, G } = V;
      V.piir([[11.9, -15.2], [-14.6, -15.3], [-14.9, 20.6], [16, 20.6], [16.1, -15.2]], -1.2, 4.8, SEIN, { serv: SIN, lagi: TUME });
      V.piir([[6.7, -26.3], [8.3, -27.8], [16.1, -27.6], [16.1, -15.2], [12, -15.2], [12, -20], [6.9, -25.3]], -1.2, 3.6, TUME, { serv: VALGE, lagi: TUME });
      B(-13, .2, 20.75, 14, 3.4, 20.85, KLAAS); for (let x = -13; x <= 14; x += 1.8) B(x - .05, .2, 20.85, x + .05, 3.4, 20.93, VALGE); B(-13.4, 3.4, 20.6, 14.4, 3.7, 22.4, SIN);
      B(-13, .2, -15.52, 5, 3, -15.42, KLAAS); for (let x = -13; x <= 5; x += 1.8) B(x - .05, .2, -15.6, x + .05, 3, -15.52, VALGE);
      for (let z = -12; z < 18; z += 4) for (const [x, a] of [[-15.05, -H2], [16.3, H2]]) V.aken(x, z, 1.2, 2.4, 1.7, a, { raam: VALGE, klaas: KLAAS });
      V.silt('BUSSIJAAM', 6, .9, 0, 4.25, 20.9, 0, { bg: '#1f4a7a' }); V.silt('BUSSIJAAM', 6, .9, -4, 3.9, -15.55, PI, { bg: '#1f4a7a' });
      B(-22, 3.3, -21, -2, 3.5, -16.5, VALGE); for (let x = -21.5; x <= -2; x += 4.8) B(x - .08, -.3, -20.4, x + .08, 3.3, -20.24, TUME, true);
      for (const x of [-19, -13, -7]) V.pink(x, -17.4, PI, 0x2a5a7a);
      const buss = (x, z, col, nr) => { B(x - 5, .5, z - 1.3, x + 5, 3.1, z + 1.3, col, true); B(x - 4.8, 1.6, z - 1.33, x + 3.6, 2.6, z + 1.33, KLAAS); B(x + 4.9, 1.2, z - 1.15, x + 5.03, 2.7, z + 1.15, KLAAS); B(x - 5, 3.1, z - 1.1, x + 5, 3.3, z + 1.1, VALGE); for (let u = -3; u < 4; u += 1.7) B(x + u, 1.6, z - 1.35, x + u + .08, 2.6, z + 1.35, col); B(x + 2.3, .55, z + 1.3, x + 3.3, 2.5, z + 1.34, TUME); for (const u of [-3.3, 3.3]) for (const s of [-1.2, 1.2]) K.mesh(new T.CylinderGeometry(.55, .55, .35, 10), V.c(0x1c1c20), x + u, .55, z + s).rotation.x = H2; const m = V.silt(nr, 1.7, .5, x + 3.6, 2.85, z + 1.36, 0, { bg: '#141414', fg: '#ffb020' }); return m; };
      buss(-17, -25.5, 0xd8b020, 'TARTU'); buss(-5, -30.5, 0x2a7a5a, 'PÄRNU');
      for (const [i, x] of [-20, -10].entries()) { B(x - .05, 0, -22.4, x + .05, 2.6, -22.3, TUME, true); B(x - .4, 2.2, -22.42, x + .4, 2.9, -22.32, SIN); B(x - .15, 2.45, -22.45, x + .15, 2.65, -22.29, VALGE); }
      const juht = K.inimene({ x: -13.4, z: -23.5, a: .3, nimi: 'bussijuht Raivo', look: { age: 55, hair: 0x8a8278, top: 0x2a5a9a, beard: true }, jutt: ['suits enne Tartut', 'peale ei võta, paus on', 'eile üks mees sõitis kolm ringi', 'jäätist bussi ei tooda'] });
      V.tegu('uks', -14.4, -23.6, 'Koputa bussi uksele', () => { G().fx('clank'); G().say(juht, K.pick(['ma seisan siin kõrval', 'uks ei solvu, mina küll', 'kümne minuti pärast'])); });
      K.uks(0, 20.95, 0, { to: 'saal', label: 'Mine ootesaali', w: 2.4 }); K.uks(-8, -15.65, PI, { to: 'saal', label: 'Mine ootesaali', w: 2.4 });
      const y = V.maa(8, 23); B(7.6, y, 22.4, 8.4, y + 1.1, 23.2, 0x2a6a3a, true);
      V.tegu('urn', 8, 24.4, 'Sobra prügikastis', () => { const o = K.o; if (o.pudel) return V.ytle(null, 'ainult piletid', 'banaanikoor tervitab'); o.pudel = 1; G().add(10, 'leidsid bussijaamast taarapudeli'); }, { y });
    },
    sees: {
      saal: {
        h: 3.4, tee(K) {
          const V = Vil2(K), { B, G } = V, o = K.o;
          V.tuba(-8, -6, 8, 6, 3.4, 0xe4e0d6, 0x9a948a);
          B(-8, 0, -6, 8, .006, 6, 0x9a948a); for (let x = -7; x < 7; x += 1.6) for (let z = -5; z < 5; z += 1.6) B(x, 0, z, x + .8, .009, z + .8, 0x86807a);
          for (const x of [-6, -3, 3, 6]) { B(x - 1.2, 1, 5.96, x + 1.2, 2.8, 6, KLAAS); B(x - .04, 1, 5.94, x + .04, 2.8, 5.96, VALGE); }
          for (const x of [-5, -2]) for (const z of [-.6, 1.8]) V.pink(x, z, z < 0 ? 0 : PI, 0x2a5a7a);
          B(-6.4, 1.3, -5.99, -2.4, 2.9, -5.94, 0x0e141c); V.silt('TARTU  12:10\nPÄRNU  12:40\nTALLINN  13:05\nKUU  varsti', 3.7, 1.45, -4.4, 2.1, -5.92, 0, { bg: '#0e141c', fg: '#ffcc40', font: 'monospace' });
          V.tegu('tabel', -4.4, -4.6, 'Loe sõiduplaani', () => V.ytle(null, 'Tallinna oma läks just', 'kuu peale saab ümberistumisega', 'aeg on vale v mina'));
          B(3.4, 0, -4.6, 8, 1, -3.8, TUME, true); B(3.3, 1, -4.7, 8, 1.07, -3.7, VALGE); B(3.4, 2.5, -4.7, 8, 2.9, -3.8, SIN); V.silt('KIOSK', 2, .36, 5.7, 2.7, -3.68, 0, { bg: '#1f4a7a' }); for (const x of [3.5, 7.9]) B(x - .05, 1, -3.9, x + .05, 2.5, -3.8, TUME);
          for (let x = 3.9; x < 7.8; x += .45) { B(x, 1.3, -5.96, x + .3, 1.75, -5.7, [0xd83a2a, 0xf4c030, 0x3a8a4a, 0x2a6ad4][Math.round(x * 4) & 3]); K.mesh(new T.CylinderGeometry(.06, .06, .24, 7), V.c(0x8a5a1a), x + .15, 1.19, -4.2); }
          const muuja = K.inimene({ x: 5.6, z: -5.1, a: 0, nimi: 'kioskitädi Sirje', look: { age: 52, woman: true, hair: 0xc84a2a, top: 0x3a6a5a }, jutt: ['pirukad on soojad, kui puhud', 'piletit saad bussist', 'ristsõnad on poolikud, odavam'] });
          V.tegu('pirukas', 4.3, -2.9, 'Osta pirukas 2 €', () => { if (!G().maksa(2)) return G().say(muuja, 'raha enne'); G().fx('gulp'); V.ytle(null, 'jaamapirukas, klassika', 'porgand jooksis välja', 'kõht on täis ja mures'); });
          V.tegu('kali', 6.8, -2.9, 'Osta õlu 3 €', () => { if (!G().maksa(3)) return G().say(muuja, 'võlgu ei anna'); G().drink('beer'); G().say(muuja, 'bussis ära loksuta'); });
          B(7.3, 0, .4, 8, 1.9, 1.6, 0x8a2a2a, true); B(7.26, .9, .55, 7.3, 1.7, 1.45, 0x1c2430);
          V.tegu('automaat', 6.4, 1, 'Raputa kohviautomaati', () => { const n = o.rap = (o.rap || 0) + 1; G().fx('clank'); if (n == 3) { G().add(15, 'said automaadist münte'); return V.ytle(null, 'MÜNT KUKKUS'); } V.ytle(null, 'võttis raha, andis vaikust', 'tass tuli, kohv mitte', 'mats külje pihta'); });
          K.inimene({ x: -5.4, z: -.6, a: 0, pose: 'istub', nimi: 'vanamemm Linda', look: { age: 81, woman: true, hair: 0xe0e0e0, top: 0x6a3a5a, glasses: 1 }, jutt: ['ootan Mustla bussi, neljapäevast', 'poisid, aidake kotid peale', 'mul on kurgid kaasas, ei anna'] });
          K.uks(0, 5.92, PI, { to: null, label: 'Mine linna', w: 2.4 }); B(-1.3, 0, 5.94, 1.3, 2.6, 6, KLAAS);
          K.uks(0, -5.92, 0, { to: null, label: 'Mine perroonile', w: 2 }); B(-1.1, 0, -6, 1.1, 2.6, -5.94, KLAAS);
          K.valgus(0, 3, 0, 0xfff6e8, 8, 16);
        }
      }
    }
  });
}
