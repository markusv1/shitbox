// Matsalu nature centre in Penijõe manor: the yellow two-floor house with a red hipped roof, the bird tower with real stairs, geese on the meadow and the bird exhibition inside. Frame: +z the front door.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const SEIN = 0xe3cd8e, VALGE = 0xf4efe0, KATUS = 0x9a4232, KATUS2 = 0xa84e3a, KLAAS = 0x34495a, KIVI = 0x8a857a, PUIT = 0x8a6a45, PUIT2 = 0x6a5034;
  const tahk = (K, q, col, two) => { const p = [], add = l => { for (let i = 1; i < l.length - 1; i++) p.push(...l[0], ...l[i], ...l[i + 1]); }; add(q); if (two) add([...q].reverse()); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); return K.mesh(g, K.mat(col)); };
  const kera = (K, col, x, y, z, rx, ry = rx, rz = rx) => { const m = K.mesh(new T.SphereGeometry(1, 8, 6), K.mat(col), x, y, z); m.scale.set(rx, ry, rz); return m; };
  // a bird of a few balls, facing a; k: how big
  const lind = (K, x, y, z, a, keha, pea, k = 1) => { const s = Math.sin(a), c = Math.cos(a), p = (d, h) => [x + s * d * k, y + h * k, z + c * d * k];
    kera(K, keha, ...p(0, .3), .17 * k, .15 * k, .26 * k).rotation.y = a; kera(K, pea, ...p(.26, .58), .07 * k, .07 * k, .09 * k); const kael = K.mesh(new T.CylinderGeometry(.035 * k, .05 * k, .28 * k, 5), K.mat(pea), ...p(.21, .45)); kael.rotation.set(.35, a, 0, 'YXZ'); kera(K, 0xe08a2a, ...p(.36, .57), .025 * k, .02 * k, .05 * k).rotation.y = a; for (const e of [-.06, .06]) K.mesh(new T.CylinderGeometry(.012 * k, .012 * k, .18 * k, 4), K.mat(0xd8782a), x + c * e * k, y + .09 * k, z - s * e * k); };
  const teksti = (K, t, x, y, z, a, w, h, o) => { const m = K.silt(t, w, h, o); m.position.set(x, y, z); m.rotation.y = a; return m; };
  const korda = (K, k, l) => { const i = K.o[k] = (K.o[k] || 0) + 1; return [i, l[(i - 1) % l.length]]; };
  const loend = (K, g) => { const n = K.pick(['41', '312', '7 ja pool', '1206', '3000 umbes', '58', 'üks. väga suur']); g.say(g.P, 'sain ' + n, 2.4); return n; };

  Koht({
    id: 'matsalu_keskus', nimi: 'Matsalu looduskeskus (Penijõe mõis)', x: -52673, z: 79657, a: .82, r: 60, kaugus: 600, etak: [519228], takso: [-52650.6, 79678.6, .82], tapp: [],
    kauge(K) { K.mesh(new T.BoxGeometry(27.5, 6.6, 16), K.mat(SEIN), -.2, 3.3, .4); K.mesh(new T.ConeGeometry(13, 4, 4), K.mat(KATUS), -.2, 8.6, .4).rotation.y = PI / 4; K.mesh(new T.BoxGeometry(4, 9, 4), K.mat(PUIT), -30, 4.5, 13); },
    valis(K) {
      const G = () => K.G, c = K.mat, B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(col), s);
      const W = K.G?.W, y0 = W ? W.ground(-52673, 79657) : 0, maa = (x, z) => W ? W.ground(...K.linna(x, z)) - y0 : 0;
      // the manor house
      const X0 = -14, X1 = 13.4, Z0 = -7.6, Z1 = 8.5, H = 6.6;
      B(X0, -1.5, Z0, X1, H, Z1, SEIN, true); B(-5, -1.5, Z1, 4.6, H, 10.5, SEIN, true);
      for (const [x0, z0, x1, z1] of [[X0, Z0, X1, Z1], [-5, Z1 - .2, 4.6, 10.5]]) { B(x0 - .1, -1.5, z0 - .1, x1 + .1, .7, z1 + .1, KIVI); B(x0 - .12, H - .35, z0 - .12, x1 + .12, H, z1 + .12, VALGE); B(x0 - .06, 3.4, z0 - .06, x1 + .06, 3.6, z1 + .06, VALGE); }
      for (const [x, z] of [[X0, Z0], [X1, Z0], [X0, Z1], [X1, Z1], [-5, 10.5], [4.6, 10.5]]) for (let y = .7; y < H - .4; y += .5) { const w = y / .5 % 2 < 1 ? .4 : .28; B(x - w, y, z - w, x + w, y + .42, z + w, VALGE); }
      const aken = (x, z, a, y, h = 1.8) => { const m = (w, hh, col, d, dy) => { const q = K.mesh(new T.BoxGeometry(w, hh, .06), c(col), x + Math.sin(a) * d, y + h / 2 + dy, z + Math.cos(a) * d); q.rotation.y = a; }; m(1.35, h + .25, VALGE, .02, 0); m(1.1, h, KLAAS, .05, 0); m(.06, h, VALGE, .08, 0); m(1.1, .06, VALGE, .08, h * .18); m(1.5, .1, VALGE, .08, -h / 2 - .14); m(1.55, .16, VALGE, .08, h / 2 + .22); };
      for (const x of [-12, -9.4, -6.8, 6.4, 9, 11.6]) for (const y of [1.2, 4.1]) aken(x, Z1, 0, y);
      for (const x of [-12, -9, -6, -3, 0, 3, 6, 9, 11.6]) for (const y of [1.2, 4.1]) aken(x, Z0, PI, y);
      for (const z of [-5, -1.6, 1.8, 5.2]) for (const y of [1.2, 4.1]) { aken(X0, z, -H2, y); aken(X1, z, H2, y); }
      for (const x of [-3.4, 3]) for (const y of [1.2, 4.1]) aken(x, 10.5, 0, y); aken(-.2, 10.5, 0, 4.1);
      B(-1.2, 0, 10.5, .8, 3, 10.58, VALGE); B(-1, 0, 10.58, .6, 2.8, 10.6, 0x6a3a22); B(-.22, 0, 10.6, -.18, 2.8, 10.62, PUIT2); for (const x of [-.4, 0]) B(x - .04, 1.25, 10.6, x + .04, 1.4, 10.65, 0xc9a03a);
      B(-2.2, -.5, 10.5, 1.8, .12, 11.6, KIVI); for (const x of [-2, 1.6]) { B(x - .14, 0, 11.2, x + .14, 3, 11.48, VALGE); K.takista(x - .16, 0, 11.18, x + .16, 3, 11.5); } B(-2.4, 3, 10.5, 2, 3.25, 11.7, VALGE);
      tahk(K, [[-5.3, H, 10.75], [4.9, H, 10.75], [-.2, H + 2.6, 10.75]], SEIN); for (const s of [-1, 1]) { const x = -.2 + s * 5.4; tahk(K, [[x, H - .05, 10.9], [-.2, H + 2.75, 10.9], [-.2, H + 2.95, 10.9], [x, H + .2, 10.9]], VALGE, 1); tahk(K, [[x, H + .2, 10.9], [-.2, H + 2.95, 10.9], [-.2, H + 2.95, 3], [x, H + .2, 7]], KATUS, 1); }
      K.mesh(new T.CylinderGeometry(.6, .6, .06, 14), c(VALGE), -.2, H + 1, 10.78).rotation.x = H2; K.mesh(new T.CylinderGeometry(.45, .45, .08, 14), c(KLAAS), -.2, H + 1, 10.8).rotation.x = H2;
      const R = [[X0 - .6, H, Z1 + .6], [X1 + .6, H, Z1 + .6], [X1 + .6, H, Z0 - .6], [X0 - .6, H, Z0 - .6]], A = [-7, H + 4.2, .45], Bb = [6.4, H + 4.2, .45];
      tahk(K, [R[0], R[1], Bb, A], KATUS); tahk(K, [R[2], R[3], A, Bb], KATUS); tahk(K, [R[1], R[2], Bb], KATUS2); tahk(K, [R[3], R[0], A], KATUS2);
      for (const x of [-7, 6.4]) { B(x - .45, H + 3.4, 0, x + .45, H + 5.4, .9, 0xb8563e); B(x - .55, H + 5.4, -.1, x + .55, H + 5.55, 1, KIVI); }
      teksti(K, 'MATSALU LOODUSKESKUS', -.2, 3.5, 11.73, 0, 3.8, .42, { bg: '#2f5a3c', fg: '#f4efe0' });
      K.uks(-.2, 10.65, 0, { to: 'naitus', label: 'Mine looduskeskusse', w: 1.8 });
      // the bird tower: two flights up, a landing between, the platform at eight metres
      const TB = Math.min(maa(-30, 13.8), maa(-30, 11.8)), P4 = TB + 4, P8 = TB + 8, yl = x => Math.max(0, Math.min(1, (-30 - x) / 7));
      K.pind(-37, 13, -30, 14.6, x => TB + 4 * yl(x)); K.pind(-39.2, 11, -37, 14.6, P4); K.pind(-37, 11, -30, 12.6, x => P8 - 4 * yl(x)); K.pind(-30, 10.6, -26, 15, P8);
      for (let i = 0; i < 14; i++) { const x = -30 - (i + 1) * .5; B(x, TB + 4 * (i + 1) / 14 - .12, 13, x + .5, TB + 4 * (i + 1) / 14, 14.6, PUIT); B(x, P4 + 4 * (14 - i) / 14 - .12 - 4 / 14, 11, x + .5, P4 + 4 * (14 - i) / 14 - 4 / 14, 12.6, PUIT); }
      B(-39.2, P4 - .14, 11, -37, P4, 14.6, PUIT); B(-30, P8 - .16, 10.6, -26, P8, 15, PUIT);
      for (const x of [-39.1, -37, -33.5, -30, -26.1]) for (const z of [10.7, 14.8]) { B(x - .1, TB - 1, z - .1, x + .1, x >= -30 ? P8 + 1.1 : P4 + 4.6 * (x + 39.1 < .1 ? .3 : 1), z + .1, PUIT2); K.takista(x - .1, TB - 1, z - .1, x + .1, x >= -30 ? P8 : P4, z + .1); }
      const aed = (x0, z0, x1, z1, y) => { const n = Math.max(1, Math.round(Math.hypot(x1 - x0, z1 - z0))); for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, z = z0 + (z1 - z0) * i / n; B(x - .04, y, z - .04, x + .04, y + 1.05, z + .04, PUIT2); } B(Math.min(x0, x1) - .05, y + 1, Math.min(z0, z1) - .05, Math.max(x0, x1) + .05, y + 1.1, Math.max(z0, z1) + .05, PUIT); K.takista(Math.min(x0, x1) - .08, y, Math.min(z0, z1) - .08, Math.max(x0, x1) + .08, y + 1.1, Math.max(z0, z1) + .08); };
      aed(-39.2, 11, -39.2, 14.6, P4); aed(-39.2, 14.6, -37, 14.6, P4); aed(-39.2, 11, -37, 11, P4);
      aed(-30, 10.6, -26, 10.6, P8); aed(-30, 15, -26, 15, P8); aed(-26, 10.6, -26, 15, P8); aed(-30, 12.6, -30, 15, P8); aed(-30, 10.6, -30, 11, P8);
      for (let i = 0; i < 7; i++) { const a = -30 - i, b = a - 1, lo = 4 * i / 7, hi = 4 * (i + 1) / 7;
        for (const [z, y] of [[14.6, TB + lo], [12.8, TB + lo], [11, P8 - hi]]) { K.takista(b, y + .1, z - .06, a, y + 1.7, z + .06); B(a - .55, y, z - .04, a - .47, y + 1.4, z + .04, PUIT2); }
        for (const [z, p, q] of [[14.6, TB + lo, TB + hi], [12.8, TB + lo, TB + hi], [11, P8 - lo, P8 - hi]]) tahk(K, [[a, p + .95, z], [b, q + .95, z], [b, q + 1.07, z], [a, p + 1.07, z]], PUIT, 1); }
      teksti(K, 'LINNUTORN\nära karju, haned ehmuvad', -28.6, TB + 1.8, 15.12, 0, 2.4, .8, { bg: '#2f5a3c', fg: '#f4efe0' });
      // geese on the meadow
      for (let i = 0; i < 22; i++) { const x = -30 + (i * 13.7 + i * i * 1.9) % 22, z = 27 + (i * 7.9 + i * i * .83) % 15; lind(K, x, maa(x, z), z, i * 2.3, i % 6 ? 0x8a847a : 0xe8e4da, i % 6 ? 0x3a3630 : 0xf0ece2, 1.2); }
      for (const x of [-3.6, 3.2]) { B(x - .9, .38, 12.9, x + .9, .45, 13.3, PUIT); for (const e of [-.75, .75]) B(x + e - .05, -.3, 12.95, x + e + .05, .38, 13.25, PUIT2); K.iste(x, 13.1, 0, { h: .45 }); }
      const linnumees = K.inimene({ x: -23.5, z: 14, a: 2.4, nimi: 'linnumees Jaan', pose: 'seisab', jutt: ['35 aastat loen. üks on puudu', 'tasa, see seal on haruldane v tuvi', 'torni saad trepist, hingelda vaikselt', 'haned lähevad lõunasse, mina ei lähe', 'kevadel on neid miljon, umbes'], look: { top: 0x4a5a3a, hair: 0x9a9288, glasses: 1, age: 62 } });
      K.tegu({ id: 'haned', x: -20, z: 24, r: 3.5, label: 'Loe hanesid', fn() { const g = G(); g.varu.helid?.mangi('kajakas', g.P.p.x, g.P.p.z, .8); loend(K, g); const [n] = korda(K, 'haned', ['']); if (n == 2) g.say(linnumees, 'vale. proovi uuesti', 2.4); if (n == 1) g.add(60, 'lugesid hanesid'); } });
      K.tegu({ id: 'torn', x: -27.5, z: 13.6, y: P8, r: 2.2, label: 'Loe linde binokliga', fn() { const g = G(), [n, s] = korda(K, 'torn', ['kogu laht on linde täis', 'üks vaatab binokliga vastu', 'Lihula paistab, linde rohkem']); g.say(g.P, s, 2.4); g.fx('pick'); if (n == 1) g.add(150, 'ronisid linnutorni ja lugesid linnud üle'); else g.hiljem(2, () => loend(K, g)); } });
      K.tegu({ id: 'hyya', x: -27.5, z: 11.6, y: P8, r: 2.2, label: 'Karju tornist', fn() { const g = G(), [n, s] = korda(K, 'karje', ['HANEEED', 'MA NÄEN TEID', 'KELLEL ÕLUT ON']); g.fx('karje'); g.varu.helid?.mangi('tuvilend', g.P.p.x, g.P.p.z, 1); g.say(g.P, s, 2.2); if (n == 2) g.say(linnumees, 'torni keelatakse ära', 2.4); } });
    },
    sees: {
      // the exhibition: birds on stands, a painted bay, a scope, coffee
      naitus: {
        h: 3.8, tee(K) {
          const G = () => K.G, c = K.mat, B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(col), s), X0 = -9, X1 = 9, Z0 = -4, Z1 = 9;
          K.pind(X0, Z0, X1, Z1, 0); B(X0, -.2, Z0, X1, 0, Z1, 0x9a7a52); for (let x = X0 + .4; x < X1; x += .4) B(x, 0, Z0, x + .015, .003, Z1, 0x6a5034); B(X0, 3.8, Z0, X1, 3.95, Z1, 0xf1ead8); for (const z of [-1, 2.5, 6]) B(X0, 3.62, z - .12, X1, 3.8, z + .12, PUIT);
          for (const [x0, z0, x1, z1] of [[X0 - .2, Z0, X0, Z1], [X1, Z0, X1 + .2, Z1], [X0, Z0 - .2, X1, Z0], [X0, Z1, X1, Z1 + .2]]) B(x0, 0, z0, x1, 3.8, z1, 0xe8dfc2, true);
          // the bay painted over the far wall
          B(X0 + .1, .9, Z0, X1 - .1, 2.1, Z0 + .03, 0x5a86a0); B(X0 + .1, 2.1, Z0, X1 - .1, 3.6, Z0 + .03, 0xa8cce0); B(X0 + .1, .9, Z0 + .03, X1 - .1, 1.15, Z0 + .05, 0xa89a52); for (let i = 0; i < 60; i++) { const x = X0 + .3 + (i * 3.77) % 17.4; B(x, 1.1, Z0 + .03, x + .03, 1.3 + (i % 5) * .09, Z0 + .06, 0x8a7a3a); }
          for (let i = 0; i < 16; i++) { const x = X0 + 1 + (i * 2.9) % 16, y = 2.4 + (i * .37) % 1; for (const s of [-1, 1]) tahk(K, [[x, y, Z0 + .05], [x + s * .22, y + .12, Z0 + .05], [x + s * .1, y - .02, Z0 + .05]], 0x3a4048, 1); }
          for (const x of [-6, -2, 2, 6]) for (const [y, w] of [[1.3, 1.3]]) { B(x - w / 2, y, Z1 - .05, x + w / 2, y + 1.6, Z1, 0xf4efe0); if (Math.abs(x) > 3) B(x - w / 2 + .1, y + .1, Z1 - .07, x + w / 2 - .1, y + 1.5, Z1 - .05, 0x9fc4d8); }
          // stands with stuffed birds
          const alus = (x, z, keha, pea, k, a, nimi) => { B(x - .5, 0, z - .5, x + .5, .8, z + .5, 0x6a5034, true); B(x - .52, .8, z - .52, x + .52, .86, z + .52, 0x8a9a5a); lind(K, x, .86, z, a, keha, pea, k); teksti(K, nimi, x, .55, z + .51, 0, .8, .2, { bg: '#f4efe0', fg: '#2a2a2a' }); };
          alus(-5.5, 1, 0x8a847a, 0x3a3630, 1.3, .4, 'hallhani'); alus(-2, -1.5, 0xe8e4da, 0xf4f0e8, 1.6, -.3, 'luik. kuri'); alus(2, -1.5, 0x6a5030, 0x2f5a40, 1, .2, 'part'); alus(5.5, 1, 0x9aa0a6, 0xa02a2a, 1.8, -.6, 'kurg');
          // the scope, the nest to sit by, the coffee corner
          B(6.9, 0, -2.66, 7.1, 1.2, -2.5, 0x2a2e34); K.mesh(new T.CylinderGeometry(.07, .12, .8, 10), c(0x2f5a3c), 7, 1.35, -2.6).rotation.x = H2 - .1; K.takista(6.8, 0, -3, 7.2, 1.3, -2.2);
          K.mesh(new T.TorusGeometry(.8, .24, 6, 14), c(0x7a5a30), -6.3, .2, 5.5).rotation.x = H2; for (const [x, z] of [[-6.5, 5.4], [-6.1, 5.3], [-6.2, 5.75]]) kera(K, 0xe8e2cc, x, .22, z, .16, .2, .16); K.iste(-6.3, 6.25, PI, { h: .42 });
          B(7.6, 0, 3.6, 9, 1, 6, PUIT, true); B(7.55, 1, 3.55, 9, 1.07, 6.05, PUIT2); K.asi('kohvimasin', 8.4, 4.2, -H2, { y: 1.07 }); for (const z of [5, 5.3, 5.6]) K.mesh(new T.CylinderGeometry(.05, .04, .1, 8), c(0xf4efe0), 8.1, 1.12, z);
          K.asi('pink', -2.5, 3, 0); K.asi('pink', 2.5, 3, 0);
          for (const x of [-4.5, 4.5]) { B(x - .35, 3.72, 2.2, x + .35, 3.8, 2.8, 0xfff6e0); K.valgus(x, 3.2, 2.5, 0xfff2da, 7, 12); }
          teksti(K, 'LINNULAHT\nloe ise üle', 0, 3.2, Z0 + .09, 0, 2.8, .7, { bg: '#2f5a3c', fg: '#f4efe0' });
          K.uks(-.2, Z1 - .08, PI, { to: null, label: 'Mine õue', w: 1.6 });
          const giid = K.inimene({ x: .9, z: -2.6, a: 0, nimi: 'giid Tiina', pose: 'seisab', jutt: ['Matsalu laht. linde rohkem kui inimesi', 'ära luike näpi, ta mäletab', 'kured tantsivad kevadel, tasuta', 'see topis on vanem kui sina', 'torn on õues, mine loe'], look: { top: 0x3a5a4a, hair: 0xb06a3a, age: 41, female: 1 } });
          K.tegu({ id: 'skoop', x: 7, z: -1.6, r: 1.2, label: 'Vaata torusse', fn() { const g = G(), [n, s] = korda(K, 'skoop', ['maalitud lind. väga rahulik', 'näen iseenda ripsmeid', 'seal on part, part teab']); g.say(g.P, s, 2.4); if (n == 1) g.add(30, 'vaatlesid maalitud linde'); } });
          K.tegu({ id: 'haal', x: -5.5, z: 2, r: 1.3, label: 'Tee hanehäält', fn() { const g = G(), [n, s] = korda(K, 'haal', ['KAA-GAA-GAA', 'GAGAGA', 'KRÄÄÄKS']); g.varu.helid?.mangi('kajakas', g.P.p.x, g.P.p.z, .9); g.say(g.P, s, 2.2); if (n == 2) g.say(giid, 'hani solvus', 2.4); if (n == 1) g.add(40, 'rääkisid hanega'); } });
          K.tegu({ id: 'kohv', x: 6.9, z: 4.6, r: 1.3, label: 'Joo kohvi 2 €', fn() { const g = G(); if (!g.maksa(2)) return g.toast('kohv maksab raha', 'bad'); g.fx('gulp'); g.say(g.P, K.pick(['nüüd näen kaks korda rohkem linde', 'maitseb nagu pilliroog', 'kuum, keel läks ära']), 2.4); } });
          K.tegu({ id: 'muna', x: -6.3, z: 4.2, r: 1.3, label: 'Koputa suurele munale', fn() { const g = G(), [n, s] = korda(K, 'muna', ['keegi koputas vastu', 'see on kips', 'ära haudu, sul pole aega']); g.fx('click'); g.say(g.P, s, 2.4); if (n == 1) g.add(20, 'kontrollisid muna'); } });
        }
      }
    }
  });
}
