// Jõgeva kultuurikeskus: the pale house of culture of 1961 with its tall hall and columned entrance, the lobby, the dance hall with a stage and the cinema inside. Frame: the middle of the house, +z its front (east), towards Sauna street.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const RING = [[31.6, 6.6], [21.9, 5.4], [21.9, 8.9], [21.1, 8.8], [21.2, 13.8], [7.4, 14], [7.3, 7.1], [-11.2, 7], [-11.1, 12.9], [-27, 12.9], [-27.2, -13.3], [-15.8, -13.4], [-16, -15.8], [-12.3, -15.9], [-12.4, -13.2], [8.3, -13.2], [8.1, -10.6], [21.1, -10.7], [21, -8], [31.5, -7.9]];
  const SEIN = 0xe6d8b4, VALGE = 0xf4f0e4, SOKKEL = 0x8a8074, KLAAS = 0x46606e, TUME = 0x3a2e28, PUNA = 0x8a2430;
  const silt = (K, t, w, h, x, y, z, a, o) => { const q = K.silt(t, w, h, o); q.position.set(x, y, z); q.rotation.y = a; };
  const ruum = (K, x0, z0, x1, z1, h, sein, porand, lagi) => { const B = (a, b, c, d, e, f, m, s = false) => K.box(a, b, c, d, e, f, K.mat(m), s); K.pind(x0, z0, x1, z1, 0); B(x0, -.2, z0, x1, 0, z1, porand); B(x0, h, z0, x1, h + .15, z1, lagi); B(x0 - .2, 0, z0, x0, h, z1, sein, true); B(x1, 0, z0, x1 + .2, h, z1, sein, true); B(x0, 0, z0 - .2, x1, h, z0, sein, true); B(x0, 0, z1, x1, h, z1 + .2, sein, true); return B; };
  Koht({
    id: 'jogeva_kultuurikeskus', nimi: 'Jõgeva kultuurikeskus', x: 96716, z: 73508, a: 1.902, r: 60, kaugus: 450, etak: [522580], jata: false, takso: [96744, 73494, -2.85], tapp: [],
    valis(K) {
      const G = () => K.G, B = (a, b, c, d, e, f, m, s = false) => K.box(a, b, c, d, e, f, K.mat(m), s), maa = (x, z) => K.G?.W?.ground ? K.G.W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      const kate = (pts, y, m) => { const s = new T.Shape(pts.map(([x, z]) => new T.Vector2(x, -z))), g = new T.ShapeGeometry(s); g.rotateX(-H2); K.mesh(g, K.mat(m), 0, y, 0); };
      for (let i = 0; i < RING.length; i++) { const [x0, z0] = RING[i], [x1, z1] = RING[(i + 1) % RING.length]; K.sein(x0, z0, x1, z1, { h: 9, y: -1.5, t: .3, m: K.mat(SEIN) }); K.sein(x0, z0, x1, z1, { h: 2, y: -1.5, t: .4, m: K.mat(SOKKEL) }); K.sein(x0, z0, x1, z1, { h: .35, y: 7.2, t: .56, m: K.mat(VALGE) }); }
      kate(RING, 7.5, 0x6a5a50);
      B(-26, 7.4, -12, -12, 12.4, 6, SEIN); B(-26.3, 12.4, -12.3, -11.7, 12.8, 6.3, VALGE); for (let x = -24; x < -13; x += 3.4) B(x, 9, 6, x + 1.4, 11.2, 6.08, KLAAS);
      const aken = (x, y, z, w, h, s) => { B(x - w / 2 - .12, y - .12, z - .02, x + w / 2 + .12, y + h + .12, z + s * .08, VALGE); B(x - w / 2, y, z, x + w / 2, y + h, z + s * .12, KLAAS); B(x - .04, y, z, x + .04, y + h, z + s * .15, VALGE); B(x - w / 2, y + h * .68, z, x + w / 2, y + h * .68 + .07, z + s * .15, VALGE); };
      for (const x of [-24, -21, -18, -14]) aken(x, 2, 13.05, 1.4, 4, 1);
      for (const x of [9.6, 12.6, 15.8, 18.8]) { aken(x, 1.3, 14.15, 1.3, 2, 1); aken(x, 4.6, 14.15, 1.3, 1.8, 1); }
      for (let x = -23; x < 30; x += 4.4) { const z = x < -12 ? -13.5 : x < 8 ? -13.35 : x < 21 ? -10.85 : -8.1; aken(x, 1.3, z, 1.4, 1.9, -1); aken(x, 4.5, z, 1.4, 1.8, -1); }
      for (const x of [-8.6, -5.4, 1.4, 4.6]) aken(x, 4.2, 7.22, 1.6, 2.4, 1);
      B(-11.2, 6.8, 7, 7.4, 7.9, 12.4, VALGE); B(-11.4, 7.9, 6.9, 7.6, 8.2, 12.6, SOKKEL);
      for (const x of [-10.4, -7, -4, 0, 3, 6.6]) { K.mesh(new T.CylinderGeometry(.3, .34, 6.9, 12), K.mat(VALGE), x, 3.4, 11.8); B(x - .42, -.6, 11.38, x + .42, .2, 12.22, SOKKEL); K.takista(x - .34, 0, 11.46, x + .34, 3, 12.14); }
      silt(K, 'KULTUURIKESKUS', 11, 1, -2, 7.35, 12.45, 0, { bg: '#f4f0e4', fg: '#7a2430' }); silt(K, 'KINO', 3, .9, 14, 3.9, 14.3, 0, { bg: '#2a1c2a', fg: '#ffd23a' }); silt(K, 'TANTS', 3, .9, -19, 6.6, 13.2, 0, { bg: '#7a2430', fg: '#ffe0a0' });
      B(-3.4, 0, 7.14, -.6, 3.3, 7.28, VALGE); for (const s of [0, 1]) { B(-3.2 + s * 1.25, 0, 7.2, -2.05 + s * 1.25, 3, 7.34, 0x6a4028); B(-3 + s * 1.25, 1.2, 7.3, -2.25 + s * 1.25, 2.6, 7.37, KLAAS); }
      K.uks(-2, 7.45, 0, { to: 'fuajee', label: 'Mine kultuurikeskusse', w: 2.3 });
      { const y = maa(3.4, 9); B(2.5, -.6, 7.3, 4.6, 2.3, 7.45, TUME); silt(K, 'TÄNA KINOS\n„KÜLM NAGU HUNT“\nhiljem TANTSUÕHTU', 1.9, 1.3, 3.55, 1.55, 7.47, 0, { bg: '#f4e8c0', fg: '#2a1c2a' });
        K.tegu({ id: 'kuulutus', x: 3.5, z: 8.6, y, r: 1.2, label: 'Loe kuulutust', fn() { G().say(G().P, K.pick(['pilet kaks eurot, hunt tasuta', 'tantsuõhtu kuni viimase mehe kukkumiseni', 'keegi on juurde kirjutanud: tule, Malle']), 2.8); } }); }
      for (const x of [-15, 11]) { const y = maa(x, 19); B(x - 1, y + .42, 18.6, x + 1, y + .5, 19.1, 0xb8824a); B(x - 1, y + .55, 18.55, x + 1, y + .95, 18.62, 0xb8824a); for (const e of [-.85, .77]) B(x + e, y - .2, 18.65, x + e + .08, y + .42, 19.05, TUME); K.takista(x - 1, y, 18.55, x + 1, y + .48, 19.1); K.iste(x, 18.85, 0, { h: .5, y }); }
      for (const x of [-8, 4]) { const y = maa(x, 17); B(x - .5, y - .2, 16.5, x + .5, y + .5, 17.5, SOKKEL, true); K.mesh(new T.ConeGeometry(.6, 1.6, 8), K.mat(0x2a5a34), x, y + 1.3, 17); for (let i = 0; i < 6; i++) K.mesh(new T.SphereGeometry(.07, 6, 4), K.mat([0xd03030, 0xe8c030, 0x3060c0][i % 3]), x + Math.sin(i * 2.1) * .34, y + .85 + i * .17, 17 + Math.cos(i * 2.1) * .34); }
      { const y = maa(-2, 20), m = K.inimene({ x: -6, z: 14, y: maa(-6, 14), a: 0, pose: 'seisab', nimi: 'Kaido', look: { age: 39, hair: 0x8a6a3a, top: 0x2a2a3a, skin: 0xe4b08c }, jutt: ['tulin tantsima, jalad ei tulnud', 'sees on soe ja Malle', 'mul on ülikond, aga see on venna oma'] });
        K.tegu({ id: 'kaido', x: -6, z: 15.6, y: maa(-6, 15.6), r: 1.3, label: 'Julgusta teda', fn() { G().say(m, K.pick(['hea küll. veel viis minutit', 'aga kui ta ütleb ei', 'mine sina ees']), 2.4); } }); }
    },
    sees: {
      fuajee: {
        h: 3.8, tee(K) {
          const G = () => K.G, o = () => K.o, B = ruum(K, -10.8, -9, 7, 6.8, 3.8, SEIN, 0x9a8a74, VALGE);
          for (let x = -10.8; x < 6.6; x += 1.4) for (let z = -9; z < 6.4; z += 1.4) if ((Math.round((x + 10.8) / 1.4) + Math.round((z + 9) / 1.4)) % 2) B(x, 0, z, Math.min(x + 1.4, 7), .004, Math.min(z + 1.4, 6.8), 0x6a5444);
          K.uks(-2, 6.72, PI, { to: null, label: 'Mine õue', w: 2.3 });
          B(-10.79, 0, -1.8, -10.72, 2.7, .2, PUNA); K.uks(-10.7, -.8, H2, { to: 'saal', label: 'Mine tantsusaali' }); silt(K, 'SAAL', 1.6, .4, -10.72, 3.1, -.8, H2, { bg: '#7a2430', fg: '#ffe0a0' });
          B(6.92, 0, -1.8, 6.99, 2.7, .2, 0x2a1c2a); K.uks(6.9, -.8, -H2, { to: 'kino', label: 'Mine kinno' }); silt(K, 'KINO', 1.6, .4, 6.92, 3.1, -.8, -H2, { bg: '#2a1c2a', fg: '#ffd23a' });
          for (const x of [-6, 2]) K.valgus(x, 3.3, -1, 0xffe4b8, 8, 14);
          for (const x of [-7.5, 3.5]) { K.mesh(new T.CylinderGeometry(.28, .28, 3.8, 10), K.mat(VALGE), x, 1.9, -3); K.takista(x - .28, 0, -3.28, x + .28, 3, -2.72); }
          B(-9, 0, -8.99, -4, 1.05, -8, 0x6a4028, true); B(-9.1, 1.05, -9, -3.9, 1.12, -7.9, TUME); for (let x = -8.6; x < -4.2; x += .55) { B(x, 2, -8.99, x + .08, 2.08, -8.8, 0xc8a03a); if (x % 1.1 < -.3) B(x - .18, 1.2, -8.96, x + .26, 2, -8.8, [0x3a4a6a, 0x6a3a2a, 0x4a5a3a][Math.abs(Math.round(x * 2)) % 3]); }
          silt(K, 'GARDEROOB', 2.6, .4, -6.5, 2.7, -8.95, 0, { bg: '#f4f0e4', fg: '#7a2430' });
          const gard = K.inimene({ x: -6.5, z: -8.5, a: 0, pose: 'tootab', nimi: 'garderoobitädi Luule', look: { age: 73, woman: true, hair: 0xd8d0c4, top: 0x4a3a5a, skin: 0xecc4a4 }, jutt: ['jope siia, mure ka', 'number ära kaota', 'mul on siin ka kaks mütsi aastast ammu', 'sokkides ei lasta saali'] });
          K.tegu({ id: 'jope', x: -6.5, z: -6.9, r: 1.3, label: () => o().jo ? 'Võta jope tagasi' : 'Anna jope hoiule', fn() { const g = G(), s = o(); s.jo = !s.jo; g.fx('clank'); g.say(gard, s.jo ? 'number seitse. õnnenumber' : K.pick(['see on vist sinu oma', 'taskust leiti kurk']), 2.4); if (!s.jog) { s.jog = 1; g.add(20, 'käisid garderoobis viisakalt'); } } });
          B(2, 0, -8.99, 6, 1.05, -7.8, 0x7a5432, true); B(1.9, 1.05, -9, 6.1, 1.12, -7.7, VALGE); silt(K, 'PUHVET\nlimps 1 €  õlu 2 €\nkiluvõileib 1 €', 2.8, 1.1, 4, 2.5, -8.95, 0, { bg: '#2e2a26', fg: '#ffd98a' });
          const puhv = K.inimene({ x: 4, z: -8.45, a: 0, pose: 'tootab', nimi: 'puhvetipidaja Enn', look: { age: 58, hair: 0x6a6a68, beard: true, top: 0xf0ece0, skin: 0xd9a27c }, jutt: ['kiluvõileib on kultuur', 'klaasid tagasi', 'vaheajal on järjekord, praegu olen sinu'] });
          K.tegu({ id: 'olu', x: 3, z: -6.8, r: 1, label: 'Osta õlu 2 €', fn() { const g = G(); if (!g.maksa(2)) return g.say(puhv, 'kultuur maksab', 2.2); g.fx('gulp'); if (g.S) { g.S.drunk = Math.min(100, (g.S.drunk || 0) + 10); g.S.joodud = (g.S.joodud || 0) + 1; } g.say(g.P, K.pick(['julgus tõuseb', 'nüüd võib tantsida', 'aaah, kultuurne']), 2.2); } });
          K.tegu({ id: 'kilu', x: 5.2, z: -6.8, r: 1, label: 'Söö kiluvõileib 1 €', fn() { const g = G(); if (!g.maksa(1)) return g.say(puhv, 'kilu ei ole võlgu', 2.2); g.fx('gulp'); g.say(g.P, K.pick(['saba jäi suust välja', 'tantsupartnerid hoiavad nüüd eemale', 'muna oli ka peal, luksus']), 2.4); } });
          B(-.6, 1.1, -8.99, .6, 2.6, -8.94, 0x9fc4d8); B(-.7, 1, -9, .7, 1.1, -8.92, 0xc8a03a); K.tegu({ id: 'peegel', x: 0, z: -7.8, r: 1.1, label: 'Kammi ennast peeglis', fn() { G().say(G().P, K.pick(['ilus mees. peaaegu', 'kammi piid jäid pähe', 'sellise näoga saab tasuta sisse']), 2.4); } });
          for (const x of [-8.6, 4.8]) { K.asi('diivan', x, 5.6, PI, { vana: 1 }); K.asi('lill', x + 1.7, 6.2, 0); }
        }
      },
      saal: {
        h: 5.2, tee(K) {
          const G = () => K.G, o = () => K.o, B = ruum(K, -26.6, -12.6, -11, 12.4, 5.2, 0xd8c49a, 0xa47440, VALGE);
          for (let z = -12; z < 12; z += .6) B(-26.6, 0, z, -11, .004, z + .025, 0x7a5028);
          B(-11.07, 0, -1.8, -11.02, 2.7, .2, PUNA); K.uks(-11.1, -.8, -H2, { to: 'fuajee', label: 'Mine fuajeesse' });
          B(-26.6, 0, -12.6, -11, .45, -8, 0x6a4028); K.pind(-26.6, -12.6, -11, -8, .45); for (let i = 0; i < 2; i++) { B(-20.3, 0, -8 + i * .32, -17.3, .3 - i * .15, -7.68 + i * .32, 0x5a3420); K.pind(-20.3, -8 + i * .32, -17.3, -7.68 + i * .32, .3 - i * .15); }
          for (const [x0, x1] of [[-26.6, -24], [-13.6, -11]]) for (let x = x0; x < x1 - .1; x += .42) B(x, .45, -12.6, x + .36, 4.6, -12.3 + (Math.round(x * 3) % 2) * .1, PUNA); B(-26.6, 4.4, -12.6, -11, 5.2, -12.2, PUNA);
          silt(K, 'PEO ÕHTU', 5, .9, -18.8, 3.6, -12.55, 0, { bg: '#1c2440', fg: '#ffd23a' });
          for (const [x, z] of [[-18.8, -8.5], [-23, 3], [-14.5, 3]]) K.valgus(x, 4.6, z, x == -18.8 ? 0xffc0d0 : 0xffe0b0, 9, 16);
          K.asi('jukebox', -26, 8, H2); K.mesh(new T.SphereGeometry(.45, 10, 8), K.mat(0xc8d4e0, { emissive: 0x303848 }), -18.8, 4.4, 0); B(-18.82, 4.8, -.02, -18.78, 5.2, .02, TUME);
          const lugu = K.inimene({ x: -20.5, z: -10, y: .45, a: 0, pose: 'tootab', nimi: 'lõõtsamees Ants', look: { age: 66, hair: 0xc8c4bc, beard: true, top: 0x6a2a2a, skin: 0xd9a27c }, jutt: ['valss v polka, muud ei oska', 'lõõts on vanem kui sina', 'tellimuslugu maksab ühe õlle'] });
          B(-20.9, 1.35, -9.75, -20.1, 1.9, -9.55, 0x8a2a2a); for (let x = -20.7; x < -20.2; x += .14) B(x, 1.35, -9.55, x + .05, 1.9, -9.53, VALGE);
          K.tegu({ id: 'telli', x: -20.5, z: -7, y: 0, r: 1.3, label: 'Telli lugu 1 €', fn() { const g = G(); if (!g.maksa(1)) return g.say(lugu, 'tasuta ma ainult häälestan', 2.4); g.fx('cheer'); g.say(lugu, K.pick(['ÜKS VALSS PÕHJAMAALT', 'polka, hoia mütsist', 'see lugu on külmarekordist', 'mängin aeglaselt, sa oled väsinud']), 2.8); } });
          K.tegu({ id: 'laula', x: -17, z: -9, y: .45, r: 1.3, label: 'Laula laval', fn() { const g = G(), s = o(); g.fx('cheer'); g.say(g.P, K.pick(['ÕLU SA OLED MU ARMAS', 'ma ei tea sõnu, LALALAA', 'kõrge noot, aken värises']), 2.8); if (!s.la) { s.la = 1; g.add(60, 'esinesid Jõgeva laval'); } } });
          for (const [x, z, a, n, l] of [[-21, -3, .6, 'Sirje', { age: 62, woman: true, hair: 0xa8582a, top: 0x2a6a8a }], [-20.2, -2, -2.5, 'Uudo', { age: 68, hair: 0xd8d0c4, top: 0x2a2a3a }], [-15, 4, 2, 'Piret', { age: 34, woman: true, hair: 0x2a1c12, top: 0xc03060 }]]) K.inimene({ x, z, a, pose: 'tantsib', nimi: n, look: { ...l, skin: 0xecc4a4 }, jutt: ['üks samm vasakule, kaks õlle poole', 'ära astu varba peale', 'tantsi või lahku'] });
          const malle = K.inimene({ x: -13, z: 9, a: -2.3, pose: 'seisab', nimi: 'Malle', look: { age: 41, woman: true, hair: 0xd8b060, top: 0x8a2a6a, skin: 0xf0c8a8 }, jutt: ['keegi ei julge tantsima kutsuda', 'ma ootan juba kolmandat lugu', 'sul on kingad jalas v'] });
          K.tegu({ id: 'malle', x: -14, z: 8, r: 1.3, label: 'Kutsu Malle tantsima', fn() { const g = G(), s = o(); s.ma = (s.ma || 0) + 1; g.say(malle, s.ma == 1 ? 'no lõpuks ometi' : K.pick(['jälle sina. olgu', 'aga seekord juhin mina', 'mu varbad ei ole veel toibunud']), 2.6); if (s.ma == 1) g.add(60, 'tantsisid Mallega'); g.cheer?.(g.P); } });
          K.tegu({ id: 'polka', x: -19, z: 2, r: 2.4, label: 'Tantsi põrandal', fn() { const g = G(); g.cheer?.(g.P); g.fx('cheer'); g.say(g.P, K.pick(['puusad ärkasid', 'see oli polka, mitte võitlus', 'põrand on libe, mina ka']), 2.4); } });
          for (const z of [-4, 0, 4]) { for (const dz of [-.6, 0, .6]) K.asi('tool', -25.9, z + dz, H2); K.iste(-25.9, z, H2, { h: .46 }); }
        }
      },
      kino: {
        h: 4.2, tee(K) {
          const G = () => K.G, o = () => K.o, B = ruum(K, 7.2, -10.4, 20.8, 12.8, 4.2, 0x5a2a3a, 0x3a2c2c, 0x241c28);
          B(7.22, 0, -1.8, 7.27, 2.7, .2, TUME); K.uks(7.3, -.8, H2, { to: 'fuajee', label: 'Mine fuajeesse' });
          for (const z of [-4, 7]) K.valgus(14, 3.6, z, 0xa8b8ff, 5, 14);
          B(9.4, .9, 12.7, 18.6, 3.9, 12.8, TUME); const ekr = K.mat(0xdfe8f4, { emissive: 0x8090a8 }); K.box(9.6, 1.1, 12.64, 18.4, 3.7, 12.7, ekr, false);
          B(11.6, 1.1, 12.6, 13, 2.1, 12.64, 0x70787e); K.mesh(new T.ConeGeometry(.3, .5, 4), K.mat(0x70787e), 11.8, 2.3, 12.62); B(14.8, 1.1, 12.6, 15.5, 2.7, 12.64, 0x3a4a6a); K.mesh(new T.SphereGeometry(.3, 8, 6), K.mat(0xd9a27c), 15.15, 3, 12.62);
          for (const z of [1.5, 4, 6.5]) { for (const x of [10, 11, 12, 13, 15, 16, 17, 18]) { B(x - .4, .34, z - .25, x + .4, .46, z + .25, PUNA); B(x - .4, .46, z - .35, x + .4, 1.05, z - .25, PUNA); B(x - .06, 0, z - .1, x + .06, .34, z + .1, TUME); } for (const [a, b] of [[9.6, 13.4], [14.6, 18.4]]) K.takista(a, 0, z - .35, b, .9, z + .25); for (const x of [11, 13, 15, 17]) K.iste(x, z, 0, { h: .46 }); }
          B(13.6, 0, -10.4, 14.4, 1.2, -9.4, TUME, true); B(13.75, 1.2, -10, 14.25, 1.55, -9.3, 0x8a9096); K.mesh(new T.CylinderGeometry(.22, .22, .06, 14), K.mat(0xb8bcc2), 14, 1.85, -9.8).rotation.set(0, 0, H2);
          K.tegu({ id: 'masin', x: 14, z: -8.4, r: 1.2, label: 'Näpi filmiaparaati', fn() { const g = G(); g.fx('clank'); g.say(g.P, K.pick(['film läks tagurpidi', 'kinomehaanik sööb, ma juhin', 'lint on nüüd sõlmes']), 2.4); } });
          silt(K, '„KÜLM NAGU HUNT“', 3.6, .4, 14, .65, 12.63, PI, { bg: '#101018', fg: '#f4f0e4' });
          const vaataja = K.inimene({ x: 12, z: 4, a: 0, pose: 'istub', nimi: 'härra Kalju', look: { age: 70, hair: 0xb8b4ac, top: 0x4a4a3a, skin: 0xd9a27c }, jutt: ['pst, film käib', 'ma olen seda näinud. hunt jääb ellu', 'ära söö nii kõvasti', 'heli on vaikne, mina ka'] });
          K.tegu({ id: 'film', x: 14, z: 8.2, r: 2, label: 'Vaata filmi', fn() { const g = G(), s = o(); s.fi = (s.fi || 0) + 1; g.say(g.P, ['mees läheb õue. miinus nelikümmend', 'hunt tuleb. tal on ka külm', 'nad jagavad vorsti', 'LÕPP. ma nutan'][(s.fi - 1) % 4], 2.8); if (s.fi == 4) g.add(60, 'vaatasid terve filmi ära'); } });
          K.tegu({ id: 'sosista', x: 12, z: 2.6, r: 1.1, label: 'Räägi kõva häälega', fn() { G().say(vaataja, K.pick(['TSSS', 'kino on, mitte turg', 'ma kutsun garderoobitädi']), 2.4); } });
          B(8, 0, -5.4, 9, 1.1, -4.4, 0xb02a2a, true); B(8.1, 1.1, -5.3, 8.9, 1.7, -4.5, 0xf8e8b0); silt(K, 'POPKORN\n1 €', .7, .5, 9.02, .7, -4.9, H2, { bg: '#f4f0e4', fg: '#b02a2a' });
          K.tegu({ id: 'popkorn', x: 10, z: -4.9, r: 1.2, label: 'Osta popkorn 1 €', fn() { const g = G(); if (!g.maksa(1)) return g.say(g.P, 'ainult lõhn siis', 2.2); g.fx('gulp'); g.say(g.P, K.pick(['pool läks krae vahele', 'soolane nagu piletihind', 'krõbiseb, Kalju vihkab']), 2.4); } });
        }
      }
    }
  });
}
