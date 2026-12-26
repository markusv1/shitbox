// Jõgeva jaam: the old wooden railwaymen's house of the station (the station house itself is long gone) with an old waiting room and a poet's study, and the platform with its sign, shelter and cold record thermometer. Frame: the middle of the house, +z its door (east-south-east), the rails along x at z -17, the platform at x 180.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const PUIT = 0x8a9a6a, VALGE = 0xf0ece0, KATUS = [0x7a3a30, 0x88453a], KLAAS = 0x354858, PRUUN = 0x6a4a2c;
  const nurk = (K, m, pts, o) => { const p = [], [a, b, c] = pts, u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], d = (u[1] * v[2] - u[2] * v[1]) * o[0] + (u[2] * v[0] - u[0] * v[2]) * o[1] + (u[0] * v[1] - u[1] * v[0]) * o[2], q = d < 0 ? [...pts].reverse() : pts; for (let i = 2; i < q.length; i++) p.push(...q[0], ...q[i - 1], ...q[i]); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); K.mesh(g, K.mat(m)); };
  const raam = (K, x, y, z, a) => { const s = Math.sin(a), c = Math.cos(a), k = (dx, dy, w, h, out, m) => K.kastR(x + dx * c + s * out, z - dx * s + c * out, a, w / 2, .03, y + dy, y + dy + h, K.mat(m), false); k(0, -.14, 1.3, 1.82, .02, VALGE); k(0, 0, 1, 1.55, .05, KLAAS); k(0, 0, .07, 1.55, .08, VALGE); k(0, 1.05, 1, .06, .08, VALGE); k(0, 1.68, 1.5, .2, .09, VALGE); for (const e of [-.84, .84]) k(e, -.05, .3, 1.65, .05, 0x5a6a44); };
  const ruum = (K, x0, z0, x1, z1, h, sein, porand, lagi) => { const B = (a, b, c, d, e, f, m, s = false) => K.box(a, b, c, d, e, f, K.mat(m), s); K.pind(x0, z0, x1, z1, 0); B(x0, -.2, z0, x1, 0, z1, porand); for (let z = z0 + .4; z < z1; z += .45) B(x0, 0, z, x1, .004, z + .02, 0x5a3a22); B(x0, h, z0, x1, h + .15, z1, lagi); B(x0 - .2, 0, z0, x0, h, z1, sein, true); B(x1, 0, z0, x1 + .2, h, z1, sein, true); B(x0, 0, z0 - .2, x1, h, z0, sein, true); B(x0, 0, z1, x1, h, z1 + .2, sein, true); return B; };
  const silt = (K, t, w, h, x, y, z, a, o) => { const q = K.silt(t, w, h, o); q.position.set(x, y, z); q.rotation.y = a; };
  Koht({
    id: 'jogeva_jaam', nimi: 'Jõgeva jaam', x: 96975.9, z: 73615.8, a: 1.972, r: 225, kaugus: 500, etak: [518026], jata: false, takso: [96996, 73607, 1.97], tapp: [],
    valis(K) {
      const G = () => K.G, B = (a, b, c, d, e, f, m, s = false) => K.box(a, b, c, d, e, f, K.mat(m), s), maa = (x, z) => K.G?.W?.ground ? K.G.W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      B(-12.6, -1.5, -6.1, 12.6, .6, 6.1, 0x77726a, true); B(-12.55, .6, -6.05, 12.55, 3.8, 6.05, PUIT, true); B(-12.65, 3.65, -6.15, 12.65, 3.85, 6.15, VALGE);
      for (const x of [-12.55, -4.2, 4.2, 12.55]) for (const z of [-6.05, 6.05]) B(x - .12, .6, z - .06, x + .12, 3.7, z + .06, VALGE);
      for (let x = -12.2; x < 12.3; x += .45) for (const [z, s] of [[6.05, 1], [-6.05, -1]]) B(x, .65, z, x + .04, 3.65, z + s * .025, 0x768658);
      const h = 6.6; for (const s of [-1, 1]) { for (let i = 0; i < 6; i++) { const p = i / 6, q = (i + 1) / 6, y = a => 3.75 + (h - 3.75) * a, z = a => s * 6.7 * (1 - a); nurk(K, KATUS[i % 2], [[-13.1, y(p), z(p)], [13.1, y(p), z(p)], [13.1, y(q), z(q)], [-13.1, y(q), z(q)]], [0, 1, s]); } nurk(K, 0x4a3426, [[-13.1, 3.74, s * 6.7], [13.1, 3.74, s * 6.7], [13.1, 3.74, 0], [-13.1, 3.74, 0]], [0, -1, 0]); nurk(K, PUIT, [[s * 12.55, 3.8, -6.05], [s * 12.55, 3.8, 6.05], [s * 12.55, h - .2, 0]], [s, 0, 0]); raam(K, s * 12.6, 4, 0, s * H2); for (const e of [-1, 1]) { const k = K.mesh(new T.BoxGeometry(.14, .18, 7.4), K.mat(VALGE), s * 13.1, (3.75 + h) / 2, e * 3.35); k.rotation.x = e * Math.atan2(h - 3.75, 6.7); } }
      for (const x of [-7, 6]) B(x - .35, 5.4, -.4, x + .35, 7.5, .3, 0xa4523a);
      for (const x of [-10.3, -7.4, -4.7, 4.7, 7.4, 10.3]) { raam(K, x, 1.5, 6.05, 0); raam(K, x, 1.5, -6.05, PI); } raam(K, -1.5, 1.5, -6.05, PI); raam(K, 1.5, 1.5, -6.05, PI);
      for (const z of [-3, 3]) for (const s of [-1, 1]) raam(K, s * 12.55, 1.5, z, s * H2);
      B(-1.05, .6, 6.05, 1.05, 3.1, 6.1, VALGE); B(-.8, .6, 6.05, .8, 2.9, 6.14, PRUUN); B(-.02, .6, 6.05, .02, 2.9, 6.16, 0x3a2410); for (const x of [-.5, .5]) B(x - .18, 1.9, 6.05, x + .18, 2.6, 6.17, KLAAS);
      for (let i = 0; i < 3; i++) B(-1.3, -.5, 6.1 + i * .34, 1.3, .6 - i * .2, 6.1 + (i + 1) * .34, 0x8d877b); K.pind(-1.3, 6.1, 1.3, 7.4, (x, z) => Math.max(maa(x, z), Math.min(.6, .6 - (z - 6.4) * .6)));
      for (const x of [-1.6, 1.6]) B(x - .07, 0, 7.5, x + .07, 3, 7.64, VALGE, true); nurk(K, KATUS[0], [[-2, 3, 8], [0, 3.8, 8], [0, 3.8, 6], [-2, 3, 6]], [-1, 2, 0]); nurk(K, KATUS[0], [[0, 3.8, 8], [2, 3, 8], [2, 3, 6], [0, 3.8, 6]], [1, 2, 0]); nurk(K, PUIT, [[-1.9, 3, 7.9], [1.9, 3, 7.9], [0, 3.72, 7.9]], [0, 0, 1]);
      silt(K, 'JAAMAMAJA', 2, .36, 4.7, 3.45, 6.24, 0, { bg: '#2c3a2c', fg: '#f0ece0' });
      silt(K, 'BETTI ALVERI MUUSEUM', 2, .26, 4.7, 3.1, 6.24, 0, { bg: '#f0ece0', fg: '#2c3a2c' });
      K.uks(0, 6.15, 0, { to: 'saal', label: 'Mine vanasse ootesaali', y: .6, w: 1.6 });
      for (const x of [-8.8, 8.8]) { const y = maa(x, 7.2); B(x - .9, y + .42, 7, x + .9, y + .5, 7.45, 0x5a6a44); B(x - .9, y + .55, 6.95, x + .9, y + 1, 7.02, 0x5a6a44); for (const e of [-.75, .7]) B(x + e, y, 7.05, x + e + .08, y + .42, 7.4, 0x3a3a3c); K.takista(x - .9, y, 6.95, x + .9, y + .48, 7.45); K.iste(x, 7.22, 0, { h: .5, y }); }
      const py = maa(182, -24), P = Math.max(py + .55, maa(170, -24) + .2);
      B(150, P - 2, -28.4, 215, P, -20.4, 0x8d8a84, true); for (const z of [-28.4, -20.55]) B(150, P, z, 215, P + .012, z + .15, 0xe8e6e0); for (const z of [-27.6, -21.3]) B(150, P, z, 215, P + .012, z + .12, 0xe6c22e);
      K.pind(150, -28.4, 215, -20.4, P);
      for (const [e, s] of [[150, -1], [215, 1]]) for (let i = 0; i < 4; i++) { const a = e + s * i * .5, b = e + s * (i + 1) * .5; B(a, P - 2, -26, b, P - (i + 1) * .14, -23, 0x7d7a74); K.pind(Math.min(a, b), -26, Math.max(a, b), -23, P - (i + 1) * .14); }
      B(183, P + 2.6, -27.4, 189, P + 2.75, -25, 0x3a4a5a); for (const x of [183.1, 186, 188.9]) B(x - .05, P, -27.3, x + .05, P + 2.6, -27.2, 0x9aa0a6); K.takista(183, P, -27.35, 189, P + 2.3, -27.2); K.mesh(new T.BoxGeometry(5.8, 1.6, .05), K.mat(0x9fc4d8, { transparent: true, opacity: .35 }), 186, P + 1.4, -27.25);
      B(184, P + .42, -27, 188, P + .5, -26.5, 0xc98a3a); K.takista(184, P, -27, 188, P + .48, -26.5); K.iste(185, -26.75, 0, { h: .5, y: P }); K.iste(187, -26.75, 0, { h: .5, y: P });
      for (const x of [165, 196]) { for (const e of [-1.2, 1.2]) B(x + e - .05, P, -24.05, x + e + .05, P + 2.7, -23.95, 0x9aa0a6, true); B(x - 1.35, P + 2.05, -24.06, x + 1.35, P + 2.7, -23.94, 0x1f3550); for (const [z, a] of [[-23.93, 0], [-24.07, PI]]) silt(K, 'JÕGEVA', 2.5, .55, x, P + 2.38, z, a, { bg: '#f4f2ea', fg: '#17181a' }); }
      for (let x = 154; x <= 214; x += 12) { B(x - .06, P, -22.3, x + .06, P + 4.4, -22.18, 0x9aa0a6, true); B(x - .3, P + 4.4, -22.45, x + .3, P + 4.55, -22.05, 0xd8dce0); }
      B(178.95, P, -25.05, 179.05, P + 1.2, -24.95, 0x6a6a70, true); B(178.6, P + 1.2, -25.05, 179.4, P + 2.6, -24.95, 0xe8e6de); B(178.96, P + 1.35, -24.94, 179.04, P + 2.4, -24.93, 0xc02a20); K.mesh(new T.SphereGeometry(.09, 8, 6), K.mat(0xc02a20), 179, P + 1.35, -24.93);
      silt(K, '-43,5', .7, .24, 179, P + 2.72, -24.93, 0, { bg: '#1f3550', fg: '#bfe4ff' });
      K.tegu({ id: 'kraad', x: 179, z: -23.8, y: P, r: 1.3, label: 'Vaata kraadiklaasi', fn() { const g = G(), s = K.o; s.kr = (s.kr || 0) + 1; g.say(g.P, K.pick(['siin on Eesti külmarekord', 'miinus nelikümmend kolm. ja mina teksades', 'brr juba sildist', 'siin külmub isegi õlu']), 2.6); if (s.kr == 1) g.add(30, 'käisid Eesti külmapoolusel'); } });
      K.tegu({ id: 'keel', x: 177.8, z: -24.6, y: P, r: 1.1, label: 'Lakku külma posti', fn() { const g = G(); g.fx('ow'); g.say(g.P, K.pick(['KEEL ON KINNI', 'ei. mitte enam kunagi', 'ää üle ellele']), 2.6); } });
      silt(K, 'RONGID\nTALLINN  v\nTARTU  v', 1.6, 1.1, 191.5, P + 1.6, -26.9, 0, { bg: '#0b1018', fg: '#ffd23a' }); B(190.6, P, -27.05, 192.4, P + 2.2, -26.92, 0x22262c, true);
      K.tegu({ id: 'tabel', x: 191.5, z: -25.8, y: P, r: 1.3, label: 'Loe sõiduplaani', fn() { G().say(G().P, K.pick(['rong tuleb siis kui tuleb', 'Tartu on alla mäge v', 'üks läks just. muidugi']), 2.4); } });
      const ootaja = K.inimene({ x: 185, z: -26.75, y: P, a: 0, pose: 'istub', nimi: 'taat Arvo', look: { age: 74, hair: 0xd8d0c4, beard: true, top: 0x3a4a5a, skin: 0xd9a27c }, jutt: ['külm pole, kui talvel oli külmem', 'ootan rongi. v bussi. ükskõik', 'vana jaam oli puust ja ilus, mina kuulsin', 'kindad on poja omad'] });
      K.tegu({ id: 'arvo', x: 185, z: -25.4, y: P, r: 1.2, label: 'Küsi ilma kohta', fn() { G().say(ootaja, K.pick(['soe. ainult kümme miinust', 'Jõgeval pole halba ilma, on ainult paha riie', 'sula tuleb. juunis']), 2.6); } });
    },
    sees: {
      saal: {
        h: 3.2, tee(K) {
          const G = () => K.G, o = () => K.o, B = ruum(K, -12, -5.6, 2.4, 5.8, 3.2, 0xc8b890, 0x7a5432, 0xece6d6), c = K.mat;
          K.uks(0, 5.72, PI, { to: null, label: 'Mine õue' }); B(2.33, 0, -1.6, 2.38, 2.3, -.2, PRUUN); K.uks(2.3, -.9, -H2, { to: 'tuba', label: 'Mine tuppa' });
          for (const [x0, z0, x1, z1] of [[-12, -5.6, -11.95, 5.8], [2.35, .4, 2.4, 5.8], [-12, -5.6, 2.4, -5.55]]) B(x0, 0, z0, x1, 1.1, z1, 0x5a6a44);
          for (const x of [-9, -5, -1]) { B(x - .65, .95, -5.55, x + .65, 2.65, -5.5, VALGE); B(x - .55, 1.05, -5.5, x + .55, 2.55, -5.48, 0xa8c8d8); B(x - .03, 1.05, -5.48, x + .03, 2.55, -5.46, VALGE); }
          for (const z of [-2.5, 2.5]) K.valgus(-5, 2.7, z, 0xffe8c0, 7, 12);
          B(-12, 0, 1, -10.2, 1.05, 4.2, PRUUN, true); B(-12, 1.05, .95, -10.12, 1.12, 4.25, 0x4a3018); for (const z of [1.05, 2.6, 4.15]) B(-10.3, 1.12, z - .05, -10.2, 2.3, z + .05, VALGE); B(-10.3, 2.3, 1, -10.2, 2.4, 4.2, VALGE); silt(K, 'PILETID', 1.6, .34, -10.18, 2.62, 2.6, H2, { bg: '#f0ece0', fg: '#4a2a18' });
          const kassa = K.inimene({ x: -11, z: 2, a: H2, pose: 'tootab', nimi: 'kassiir Linda', look: { age: 64, woman: true, hair: 0xc8c0b4, top: 0x2a3a5a, skin: 0xecc4a4 }, jutt: ['pilet Tartusse on papist', 'raha letile, küsimused koju', 'rong jääb hiljaks juba sada aastat', 'mina templit ei laena'] });
          K.tegu({ id: 'pilet', x: -9.4, z: 2.6, r: 1.3, label: 'Osta papist pilet 1 €', fn() { const g = G(), s = o(); if (!g.maksa(1)) return g.say(kassa, 'võlgu sõidavad ainult jänesed'); s.pi = (s.pi || 0) + 1; g.fx('clank'); g.say(kassa, K.pick(['tempel peal. ei kehti kuskil', 'kolmas klass, püsti', 'suveniir, ära rongis näita']), 2.6); if (s.pi == 1) g.add(30, 'ostsid muuseumipileti'); } });
          K.asi('ahi', 1.9, 3.4, -H2, { vana: 1 });
          K.tegu({ id: 'ahi', x: .8, z: 3.4, r: 1.2, label: 'Soojenda näppe', fn() { G().say(G().P, K.pick(['tundlikkus tuli tagasi', 'siin võiks talvituda', 'kahhel kõrvetab, aga armastusega']), 2.2); } });
          for (const x of [-7.6, -3.6]) { B(x - 1.2, .42, -.3, x + 1.2, .5, .3, 0x9a6a38); B(x - 1.2, .5, -.04, x + 1.2, 1.1, .04, 0x9a6a38); for (const e of [-1.1, 1.05]) B(x + e, 0, -.25, x + e + .06, .42, .25, PRUUN); K.takista(x - 1.2, 0, -.3, x + 1.2, 1, .3); K.iste(x, .18, 0, { h: .5 }); K.iste(x, -.18, PI, { h: .5 }); }
          B(-.3, .9, -5.55, .3, 1.5, -5.4, PRUUN); K.mesh(new T.SphereGeometry(.2, 10, 7), c(0xc8a03a), 0, 2, -5.3);
          K.tegu({ id: 'kell', x: 0, z: -4.5, r: 1.3, label: 'Löö jaamakella', fn() { const g = G(); g.fx('bell'); g.say(kassa, K.pick(['KOLM LÖÖKI ON VÄLJUMINE, LOLL', 'nüüd jooksevad kõik rongile, mida pole']), 2.6); } });
          B(-6.4, 0, 4.9, -5, .55, 5.7, 0x6a3a22, true); B(-6.2, .55, 5, -5.4, .95, 5.6, 0x8a5a2a, true);
          K.tegu({ id: 'kohver', x: -5.7, z: 4, r: 1.2, label: 'Ava võõras kohver', fn() { G().say(G().P, K.pick(['ainult villased sokid. targad inimesed', 'kirjas seisab: ära näpi', 'leib aastast enne sind']), 2.4); } });
        }
      },
      tuba: {
        h: 3.2, tee(K) {
          const G = () => K.G, o = () => K.o, B = ruum(K, 2.6, -5.6, 12, 5.8, 3.2, 0xb8a4a0, 0x8a6036, 0xece6d6);
          B(2.62, 0, -1.6, 2.67, 2.3, -.2, PRUUN); K.uks(2.7, -.9, H2, { to: 'saal', label: 'Mine ootesaali' });
          K.valgus(7, 2.6, 0, 0xffd8a0, 8, 12);
          for (const z of [-3, 1.5]) { B(11.92, .95, z - .65, 11.98, 2.65, z + .65, VALGE); B(11.9, 1.05, z - .55, 11.92, 2.55, z + .55, 0xa8c8d8); for (const e of [-.8, .55]) B(11.8, .8, z + e, 11.9, 2.8, z + e + .25, 0x8a3a3a); }
          K.asi('kirjutuslaud', 11.2, -.8, -H2, { vana: 1 }); K.asi('tool', 10.2, -.8, H2, { vana: 1 }); K.iste(10.2, -.8, H2, { h: .46 });
          B(11, .76, -1.1, 11.4, .79, -.7, 0xf6f2e4); K.mesh(new T.CylinderGeometry(.05, .06, .09, 8), K.mat(0x1c2438), 11.2, .82, -.4);
          for (const x of [4.6, 5.7, 6.8]) K.asi('raamaturiiul', x, -5.4, 0, { vana: 1 });
          K.asi('diivan', 5.5, 5.1, PI, { vana: 1 }); K.asi('laud_ymar', 5.5, 3.4, 0, { vana: 1 }); K.asi('lill', 11.3, 5.1, 0, { vana: 1 });
          K.tegu({ id: 'luule', x: 10, z: .2, r: 1.3, label: 'Kirjuta luuletus', fn() { const g = G(), s = o(); s.lu = (s.lu || 0) + 1; g.say(g.P, ['roosid on punased, õlu on kuld', 'Jõgeval külm on, kõval on muld', 'ootasin rongi, ei tulnud ta', 'jõin ära pileti, käin jala ka'][(s.lu - 1) % 4], 2.8); if (s.lu == 4) g.add(80, 'kirjutasid Jõgeval luuletuse'); } });
          const giid = K.inimene({ x: 8.2, z: 1.6, a: -2.4, pose: 'seisab', nimi: 'giid Marju', look: { age: 52, woman: true, hair: 0x6a3a22, top: 0x5a2a4a, skin: 0xf0c8a8 }, jutt: ['siin majas on luule kodus', 'palun vaikselt, riim magab', 'ma loen ette, kui sa ära ei jookse', 'jalanõud pühi ära'] });
          K.tegu({ id: 'giid', x: 7.4, z: .8, r: 1.3, label: 'Loe talle oma luuletus ette', on: () => (o().lu || 0) > 0, fn() { G().say(giid, K.pick(['see riimus kogemata', 'hmm. proovi proosat', 'mul tuli pisar. naljast']), 2.6); } });
          K.tegu({ id: 'raamat', x: 5.7, z: -4.4, r: 1.3, label: 'Sirvi raamatut', fn() { G().say(G().P, K.pick(['pilte pole', 'keegi on siia lehe vahele lille pannud', 'ma lugesin terve rea. puhkan']), 2.4); } });
        }
      }
    }
  });
}
