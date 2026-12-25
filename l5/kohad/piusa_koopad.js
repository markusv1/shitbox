// Piusa koopad: the bat-shaped visitor centre of the sand caves, a yellow sandstone bank with dark cave mouths behind it; inside the centre (keskus) and the viewing opening of the museum cave (koobas). Frame: the middle of the centre, +z south.
{
  const T = THREE, PI = Math.PI;
  let LIIV, LAUD;
  const pildid = K => {
    if (LIIV) return; let s = 5; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    const muster = (w, h, f) => { const m = K.tex(w, h, f); m.map.wrapS = m.map.wrapT = T.RepeatWrapping; return m; };
    LIIV = muster(256, 256, g => { g.fillStyle = '#e2c68e'; g.fillRect(0, 0, 256, 256); for (let y = 0; y < 256;) { const h = 4 + r() * 18; g.fillStyle = ['#d9b476', '#ead6a4', '#c99a62', '#efe0b8', '#d6a86e'][r() * 5 | 0]; g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= 256; x += 32) g.lineTo(x, y + (x % 256 ? r() * 9 - 4 : 0)); g.lineTo(256, y + h); g.lineTo(0, y + h); g.fill(); y += h; } for (let i = 0; i < 1400; i++) { g.fillStyle = r() < .5 ? 'rgba(255,245,210,.5)' : 'rgba(130,90,40,.3)'; g.fillRect(r() * 256, r() * 256, 2, 2); } });
    LIIV.color.set(0xb9ad9c);
    LAUD = muster(256, 256, g => { for (let x = 0; x < 256; x += 21.3) { const v = r() * 22; g.fillStyle = `rgb(${82 + v | 0},${62 + v * .8 | 0},${48 + v * .6 | 0})`; g.fillRect(x, 0, 21.3, 256); g.fillStyle = '#2a1e16'; g.fillRect(x, 0, 2, 256); } });
  };
  const Pliiats = K => {
    const B = new Map(), kolm = (m, p, u) => { let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...p[0], ...p[1], ...p[2]); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, k = 3) => { const L = Math.hypot(b[0] - a[0], b[2] - a[2]), u = [[0, a[1] / k], [L / k, b[1] / k], [L / k, c[1] / k], [0, d[1] / k]]; kolm(m, [a, b, c], [u[0], u[1], u[2]]); kolm(m, [a, c, d], [u[0], u[2], u[3]]); };
    return { kolm, nel, lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, typeof m == 'number' ? K.mat(m) : m); } } };
  };
  const N = [[-15.7, -16.7], [20.5, -10.2], [18.3, -4.5], [15.5, -2.2], [12.5, -1.5], [10, .5], [8, 2.8], [7, 5.5], [4.3, 6], [2.3, 7.8], [1, 10.5], [-5, 9.5], [-5.7, 7.8], [-7, 5.8], [-9.2, 5], [-9.2, 2], [-9.7, -1.5], [-11, -5], [-12.7, -7.7], [-13.5, -10.7]];
  const korpus = (P, h, seina, klaas) => {
    for (let i = 0; i < N.length; i++) {
      const [ax, az] = N[i], [bx, bz] = N[(i + 1) % N.length], L = Math.hypot(bx - ax, bz - az), p = (u, y) => [ax + (bx - ax) * u, h + y, az + (bz - az) * u], nx = (bz - az) / L * .06, nz = -(bx - ax) / L * .06, q = (u, y) => [p(u, y)[0] + nx, h + y, p(u, y)[2] + nz];
      P.nel(seina, p(1, -2), p(0, -2), p(0, 4.6), p(1, 4.6), 2.5); P.nel(0x3a2c22, p(1, 4.6), p(0, 4.6), p(0, 5), p(1, 5));
      if (klaas && L > 2.4) for (let k = 0, n = Math.floor(L / 2.2); k < n; k++) { const u = (k + .5) / n, d = .55 / L, y = i % 2 ? 1 : .5; P.nel(0x7fb0c4, q(u + d, y), q(u - d, y), q(u - d, 3.4), q(u + d, 3.4)); }
    }
    for (const t of T.ShapeUtils.triangulateShape(N.map(q => new T.Vector2(...q)), [])) { const [a, b, c] = t.map(i => [N[i][0], h + 5, N[i][1]]), up = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]) > 0; P.kolm(0x4a4038, up ? [a, b, c] : [a, c, b], [[0, 0], [1, 0], [1, 1]]); }
    const R = [[-9, h + 5, -13], [12, h + 5, -9], [3, h + 5, 6], [-4, h + 5, 6]], C = [0, h + 7.8, -6];
    for (let i = 0; i < 4; i++) P.kolm(0x5a4a3e, [R[i], C, R[(i + 1) % 4]], [[0, 0], [1, 1], [1, 0]]);
    for (const x of [-4.5, 3]) { const a = [x - 1.4, h + 5, -12.5], b = [x + 1.4, h + 5, -12], c = [x, h + 5, -9.5], t = [x + (x < 0 ? -.8 : .8), h + 9, -12.4]; P.kolm(0x2e241c, [a, t, b], [[0, 0], [.5, 1], [1, 0]]); P.kolm(0x3a2e24, [b, t, c], [[0, 0], [.5, 1], [1, 0]]); P.kolm(0x3a2e24, [c, t, a], [[0, 0], [.5, 1], [1, 0]]); }
  };

  Koht({
    id: 'piusa_koopad', nimi: 'Piusa koopad', x: 163792, z: 171631, a: 0, r: 55, kaugus: 400, etak: [82951], takso: [163769.0, 171609.0, 1.57],
    valis(K) {
      pildid(K); const P = Pliiats(K), o = K.o, G = () => K.G, W = K.G?.W;
      const maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, h = maa(-15.1, -15.2);
      korpus(P, h, LAUD, true);
      for (let i = 0; i < N.length; i++) { const [ax, az] = N[i], [bx, bz] = N[(i + 1) % N.length]; K.kastR((ax + bx) / 2, (az + bz) / 2, Math.atan2(az - bz, bx - ax), Math.hypot(bx - ax, bz - az) / 2, .2, h - 2, h + 5, null); }
      { const [ax, az] = N[19], [bx, bz] = N[0], L = Math.hypot(bx - ax, bz - az), ux = (bx - ax) / L, uz = (bz - az) / L, nx = uz, nz = -ux, cx = (ax + bx) / 2, cz = (az + bz) / 2, dh = maa(cx + nx, cz + nz), p = (s, y, k) => [cx + ux * s + nx * k, dh + y, cz + uz * s + nz * k];
        const tahv = (c, x0, x1, y0, y1, o) => P.nel(c, p(x1, y0, o), p(x0, y0, o), p(x0, y1, o), p(x1, y1, o)); tahv(0x1c1612, -1.15, 1.15, -.3, 2.75, .1); tahv(0x8ab8c8, -1, -.05, 0, 2.6, .14); tahv(0x8ab8c8, .05, 1, 0, 2.6, .14);
        const s = K.silt('PIUSA KOOBASTE\nKÜLASTUSKESKUS', 3.4, 1, { bg: '#2e241c', fg: '#f0d898' }); s.position.set(...p(0, 3.55, .14)); s.rotation.y = Math.atan2(nx, nz);
        K.uks(cx + nx * .5, cz + nz * .5, Math.atan2(nx, nz), { to: 'keskus', label: 'Astu keskusesse', w: 2, y: dh }); }
      let s = 3; const r = () => (s = s * 16807 % 2147483647) / 2147483647, BZ = -30, n = 26, X = i => -18 + i * 1.5, ees = [], korg = [];
      for (let i = 0; i <= n; i++) { const e = Math.sin(i / n * PI); ees.push(BZ + r() * 1.1 - .5); korg.push(.4 + Math.pow(e, .5) * (4.6 + r() * 1.3)); }
      const suud = [[5, 3, 2.1], [12, 4, 3], [19, 3, 2.3]];
      for (let i = 0; i < n; i++) {
        const x0 = X(i), x1 = X(i + 1), z0 = ees[i], z1 = ees[i + 1], g0 = maa(x0, z0), g1 = maa(x1, z1), suu = suud.find(q => i >= q[0] && i < q[0] + q[1]);
        const lo = k => { if (!suu) return -1; const u = (k - suu[0]) / suu[1]; return Math.sin(u * PI) * suu[2]; }, a = lo(i), b = lo(i + 1);
        P.nel(LIIV, [x0, g0 + a, z0], [x1, g1 + b, z1], [x1, g1 + korg[i + 1], z1 - .7], [x0, g0 + korg[i], z0 - .7], 4);
        P.nel(0x6a7a3a, [x0, g0 + korg[i], z0 - .7], [x1, g1 + korg[i + 1], z1 - .7], [x1, g1 + korg[i + 1] + .2, z1 - 2], [x0, g0 + korg[i] + .2, z0 - 2]);
        P.nel(0x8a7a4a, [x0, g0 + korg[i] + .2, z0 - 2], [x1, g1 + korg[i + 1] + .2, z1 - 2], [x1, maa(x1, z1 - 8) - .3, z1 - 8], [x0, maa(x0, z0 - 8) - .3, z0 - 8]);
        if (suu) { P.nel(0x1a120c, [x0, g0 - .5, z0 - 1.6], [x1, g1 - .5, z1 - 1.6], [x1, g1 + b + .1, z1 - 1.6], [x0, g0 + a + .1, z0 - 1.6]); P.nel(0x8a6c46, [x0, g0 + a, z0], [x0, g0 + a, z0 - 1.6], [x1, g1 + b, z1 - 1.6], [x1, g1 + b, z1]); P.nel(0xc8a870, [x0, g0 + .04, z0], [x1, g1 + .04, z1], [x1, g1 + .04, z1 - 1.6], [x0, g0 + .04, z0 - 1.6]); }
        K.takista(x0, Math.min(g0, g1) - 1, BZ - 8, x1, Math.max(g0, g1) + 3.5, Math.min(z0, z1) - 1);
      }
      const mz = BZ + 1.9, mg = maa(-1, mz);
      for (let x = -3; x <= 3; x += 1.5) if (x != 0) K.box(x - 1.06, mg - .3, mz - .05, x - .96, mg + 1.05, mz + .05, K.mat(0x8a6a44));
      K.box(-4.1, mg + .95, mz - .06, -2, mg + 1.05, mz + .06, K.mat(0x8a6a44)); K.box(.6, mg + .95, mz - .06, 2.1, mg + 1.05, mz + .06, K.mat(0x8a6a44));
      { const g = maa(-.7, BZ); K.uks(-.7, BZ + .3, 0, { to: 'koobas', label: 'Vaata koopasse', w: 2, y: g }); }
      { const x = 6, z = -25, g = maa(x, z); K.box(x - .8, g - .2, z - .05, x - .7, g + 1.9, z + .05, K.mat(0x54361f)); K.box(x + .7, g - .2, z - .05, x + .8, g + 1.9, z + .05, K.mat(0x54361f)); K.box(x - .9, g + 1.1, z - .06, x + .9, g + 1.95, z + .06, K.mat(0x54361f)); const q = K.silt('ÄRA RONI\nVARINGUOHT', 1.6, .7, { bg: '#f0d040', fg: '#1c1814' }); q.position.set(x, g + 1.52, z + .08);
        K.tegu({ id: 'silt', x, z: z + 1.2, y: g, label: 'Loe silti', fn: () => { const q = G(), k = o.silt = (o.silt || 0) + 1; q.say(q.P, ['liiv kukub pähe', 'keegi on juba kraapinud', 'mitte minna, väga huvitav'][(k - 1) % 3], 2.4); } }); }
      P.lopp();
      K.tegu({ id: 'liiv', x: -9, z: BZ + 2, y: maa(-9, BZ + 2), r: 2, label: 'Kraabi liivakivi', fn: () => { const g = G(), k = o.liiv = (o.liiv || 0) + 1; g.fx?.('pick'); g.say(g.P, ['pudeneb nagu suhkur', 'taskus on nüüd klaas', 'sellest saaks pudeli teha'][(k - 1) % 3], 2.4); if (k == 1) g.add(50, 'kraapisid liivakivi'); } });
      const gh = maa(-19, -9); K.inimene({ x: -19, z: -9, y: gh, a: -1.9, nimi: 'valvur Aivo', pose: 'seisab', jutt: ['maja on nahkhiire kuju. ülalt näha', 'liiv läks klaasivabrikusse', 'koobastesse ei minda. vaadatakse', 'talvel magavad seal tuhanded', 'kõrvu näed katusel', 'uks on tiiva all'], look: { top: 0x3a5a3a, hair: 0x6a5a4a, age: 52 } });
      { const x = -20, z = -20, g = maa(x, z); K.box(x - .08, g - .3, z - .08, x + .08, g + 2.4, z + .08, K.mat(0x54361f)); const B = Pliiats(K), y = g + 2.7;
        for (const q of [-1, 1]) for (const d of [.02, -.02]) { const a = [x, y + .25, z + d], b = [x + q * 1.5, y + .7, z + d], c = [x + q * 1.1, y + .05, z + d], e = [x + q * .65, y + .15, z + d], f = [x, y - .35, z + d], fr = q * d > 0; for (const t of [[a, b, c], [a, c, e], [a, e, f]]) B.kolm(0x2a2028, fr ? [t[0], t[2], t[1]] : t, [[0, 0], [1, 0], [1, 1]]); }
        B.lopp(); K.mesh(K.sph(.24, 8, 6), K.mat(0x3a2c34), x, y, z); for (const q of [-.13, .13]) K.mesh(new T.ConeGeometry(.08, .25, 4), K.mat(0x3a2c34), x + q, y + .3, z); }
    },
    kauge(K) { const h = World.ground(163776.9, 171615.8) - K.g.position.y, P = Pliiats(K); korpus(P, h, 0x5a4434, false); P.lopp(); },
    sees: {
      keskus: { h: 5, valgus: { taevas: 0xfff4de, maa: 0x7a6248 }, tee(K) {
        pildid(K); const o = K.o, G = () => K.G, SE = K.mat(0xe8dcc4), PU = K.mat(0x8a6038), TU = K.mat(0x3a2a1c), MU = K.mat(0x1c1a20);
        K.box(-8, -.2, 0, 8, 0, 12, K.mat(0x9a7a52), false); K.pind(-8, 0, 8, 12); K.box(-8, 5, 0, 8, 5.15, 12, LAUD, false);
        K.sein(-8.1, 0, -8.1, 12, { h: 5, m: SE, aken: [[3, 2.2, 1, 3.4], [8.5, 2.2, 1, 3.4]] }); K.sein(8.1, 12, 8.1, 0, { h: 5, m: SE }); K.sein(-8, 12.1, 8, 12.1, { h: 5, m: SE, uks: [[3, 1.5]], uksH: 2.6 }); K.sein(8, -.1, -8, -.1, { h: 5, m: SE, uks: [[8, 1.5]], uksH: 2.6 });
        for (const [x, z] of [[0, -.14], [-5, 12.14]]) { K.box(x - .75, 0, z - .03, x + .75, 2.6, z + .03, TU, false); K.box(x + .45, 1.1, z - .08, x + .53, 1.2, z + .08, SE, false); }
        K.uks(0, .1, 0, { to: null, label: 'Mine õue', w: 1.5 }); K.uks(-5, 11.95, PI, { to: 'koobas', label: 'Mine vaateavale', w: 1.5 });
        { const s = K.silt('MUUSEUMIKOOBAS →', 2.6, .5, { bg: '#2e241c', fg: '#f0d898' }); s.position.set(-5, 3.1, 11.98); s.rotation.y = PI; }
        K.box(4, 0, 2, 4.8, 1.05, 6, PU); K.box(3.9, 1.05, 1.9, 4.9, 1.12, 6.1, TU, false);
        for (const z of [2.6, 3.1, 3.6]) K.mesh(K.cyl(.07, .055, .13, 8), K.mat(0xf2eee2), 4.3, 1.19, z); K.box(4.1, 1.12, 4.6, 4.7, 1.4, 5.5, K.mat(0xa8c8d8, { transparent: true, opacity: .45 }), false); for (let i = 0; i < 4; i++) K.mesh(K.sph(.1, 8, 5), K.mat(0xc8903a), 4.4, 1.2, 4.75 + i * .2);
        const mall = K.inimene({ x: 5.8, z: 4, a: -PI / 2, nimi: 'kohvikutädi Luule', pose: 'seisab', jutt: ['kohv on kuum, koobas on külm', 'kook on liivakook. päriselt kook', 'pileti saad minult', 'film algab, kui istud'], look: { top: 0xc87840, hair: 0xb8a890, age: 58, female: 1 } });
        K.takista(4.8, 0, 1.6, 8, 2, 1.8);
        const VV = [0x3aa0b0, 0xd87830, 0x6a4ab0, 0x58a058, 0xc04060, 0xe0c040];
        for (let i = 0; i < 6; i++) { const x = 2.4 + i % 3 * 1.7, z = 8 + (i / 3 | 0) * 2.2, m = K.mat(VV[i], { transparent: true, opacity: .75, emissive: VV[i], emissiveIntensity: .3 });
          K.box(x - .3, 0, z - .3, x + .3, .95, z + .3, K.mat(0xf2eee2));
          if (i % 3 == 0) { K.mesh(K.cyl(.09, .22, .5, 10), m, x, 1.2, z); K.mesh(K.cyl(.14, .09, .18, 10), m, x, 1.54, z); } else if (i % 3 == 1) K.mesh(K.sph(.24, 12, 9), m, x, 1.2, z); else { K.mesh(new T.ConeGeometry(.16, .6, 7), m, x - .08, 1.25, z); K.mesh(new T.ConeGeometry(.12, .45, 7), m, x + .14, 1.17, z + .08); } }
        K.box(-7.98, 1, 2.6, -7.9, 3.4, 6.6, MU, false); const film = K.tex(256, 160, g => { g.fillStyle = '#14202e'; g.fillRect(0, 0, 256, 160); g.fillStyle = '#e8dcb0'; g.beginPath(); g.arc(200, 40, 22, 0, 7); g.fill(); const nah = (x, y, s) => { g.fillStyle = '#05080c'; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x - 20 * s, y - 22 * s, x - 44 * s, y - 8 * s); g.quadraticCurveTo(x - 30 * s, y - 6 * s, x - 26 * s, y + 4 * s); g.quadraticCurveTo(x - 14 * s, y - 2 * s, x, y + 12 * s); g.quadraticCurveTo(x + 14 * s, y - 2 * s, x + 26 * s, y + 4 * s); g.quadraticCurveTo(x + 30 * s, y - 6 * s, x + 44 * s, y - 8 * s); g.quadraticCurveTo(x + 20 * s, y - 22 * s, x, y); g.fill(); }; nah(90, 80, 1.3); nah(180, 100, .7); nah(50, 36, .5); g.fillStyle = '#f0e8d0'; g.font = 'bold 20px Georgia'; g.textAlign = 'center'; g.fillText('NAHKHIIRE TALVEUNI', 128, 148); });
        film.emissive = new T.Color(0xffffff); film.emissiveMap = film.map; film.emissiveIntensity = .5; const ekr = K.mesh(new T.PlaneGeometry(3.8, 2.2), film, -7.88, 2.2, 4.6); ekr.rotation.y = PI / 2;
        for (const x of [-5.6, -4.2]) { K.box(x - .2, .4, 3, x + .2, .47, 6.2, PU); K.box(x - .12, 0, 3.2, x + .12, .4, 6, TU, false); for (const z of [3.6, 5.6]) K.iste(x, z, -PI / 2, { h: .47 }); }
        K.box(-6.6, 0, 8.6, -4.4, .85, 10, PU); { const L = K.mat(0xd8b87a); K.box(-6.5, .85, 8.7, -4.5, .9, 9.9, L, false); for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) K.box(-6.35 + i * .48, .9, 8.8 + j * .4, -6.1 + i * .48, 1.12, 9 + j * .4, L, false); }
        K.valgus(0, 4.2, 4, 0xffeccc, 9, 13); K.valgus(3, 3.4, 9, 0xfff2e0, 7, 9); K.valgus(-5, 3.4, 9, 0xffd8a0, 6, 9);
        K.tegu({ id: 'kohv', x: 3.2, z: 2.8, r: 1.3, label: 'Joo kohvi (2 €)', fn: () => { const g = G(); if (!g.maksa?.(2)) return g.say(mall, 'raha enne, siis kofeiin', 2.4); g.fx?.('gulp'); if (g.S) g.S.drunk = Math.max(0, (g.S.drunk || 0) - 10); g.say(g.P, K.pick(['silmad lahti, ka koopas', 'nahkhiir ärkaks ka', 'kange nagu liivakivi']), 2.4); if (!o.kohv) { o.kohv = 1; g.add(40, 'jõid koopakohvi'); } } });
        K.tegu({ id: 'kook', x: 3.2, z: 5, r: 1.3, label: 'Söö liivakooki (3 €)', fn: () => { const g = G(); if (!g.maksa?.(3)) return g.say(mall, 'kook ootab, tasku on tühi', 2.4); g.fx?.('gulp'); g.say(g.P, K.pick(['krõmpsub. kas see on kook', 'liiva on sobivalt', 'parem kui koopasein']), 2.4); } });
        K.tegu({ id: 'klaas', x: 4.1, z: 9.1, r: 1.1, label: 'Imetle klaasi', fn: () => { const g = G(), n = o.klaas = (o.klaas || 0) + 1; g.say(g.P, ['kõik see oli kunagi liiv', 'see pall on ilus. ära puutu', 'pudel oleks parem kuju'][(n - 1) % 3], 2.6); if (n == 1) g.add(60, 'vaatasid klaasikunsti'); if (n == 3) g.say(mall, 'näppudega EI', 2); } });
        K.tegu({ id: 'makett', x: -5.5, z: 7.9, r: 1.3, label: 'Katsu maketti', fn: () => { const g = G(); g.say(g.P, K.pick(['sammast sambani liiv', 'labürint nagu Lasnamäe', 'siin ma eksiks ka kainelt']), 2.4); if (!o.makett) { o.makett = 1; g.add(40, 'katsusid koopa maketti'); } } });
        K.tegu({ id: 'film', x: -3, z: 4.6, r: 1.3, label: 'Vaata filmi', fn: () => { const g = G(), t = ['nahkhiir magab pea alaspidi', 'südant lööb harva, raha ei kulu', 'ärata teda, ja ta nälgib', 'kevadel lendab ära, nagu Kreeka']; t.forEach((q, i) => g.hiljem?.(i * 2.6, () => g.toast(q))); if (!o.film) { o.film = 1; g.hiljem?.(10.4, () => g.add(90, 'vaatasid nahkhiirefilmi lõpuni')); } } });
      } },
      koobas: { h: 6, valgus: { taevas: 0x8a7a68, maa: 0x2a2018 }, tee(K) {
        pildid(K); const o = K.o, G = () => K.G, P = Pliiats(K); let s = 9; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
        K.box(-5, -.2, 0, 5, 0, 6, K.mat(0x8a6a44), false); K.pind(-5, 0, 5, 6); K.takista(-5.6, 0, -.6, -5, 6, 6); K.takista(5, 0, -.6, 5.6, 6, 6); K.takista(-5, 0, -.6, -.75, 6, -.05); K.takista(.75, 0, -.6, 5, 6, -.05);
        K.uks(0, .1, 0, { to: 'keskus', label: 'Mine keskusesse', w: 1.5 }); K.uks(-3.4, .1, 0, { to: null, label: 'Mine õue', w: 1.3 });
        for (const [x, w] of [[0, .75], [-3.4, .65]]) { K.box(x - w, 0, .01, x + w, 2.6, .06, K.mat(0x54361f), false); K.box(x + w - .3, 1.1, .06, x + w - .2, 1.2, .1, K.mat(0xc8b890), false); }
        P.nel(LIIV, [-5, 0, 6], [-5, 0, 0], [-5, 4.2, 0], [-5, 4.2, 6]); P.nel(LIIV, [5, 0, 0], [5, 0, 6], [5, 4.2, 6], [5, 4.2, 0]); P.nel(LIIV, [.75, 0, 0], [5, 0, 0], [5, 4.2, 0], [.75, 4.2, 0]); P.nel(LIIV, [-5, 0, 0], [-.75, 0, 0], [-.75, 4.2, 0], [-5, 4.2, 0]); P.nel(LIIV, [-.75, 2.6, 0], [.75, 2.6, 0], [.75, 4.2, 0], [-.75, 4.2, 0]); P.nel(0xb8945e, [-5, 4.2, 0], [5, 4.2, 0], [5, 4.2, 6], [-5, 4.2, 6]);
        P.nel(0x9a7a50, [-11, -1.6, 26], [11, -1.6, 26], [11, -1.6, 6], [-11, -1.6, 6]); P.nel(0x6a5234, [-5, -1.6, 6], [5, -1.6, 6], [5, 0, 6], [-5, 0, 6]);
        P.nel(LIIV, [-11, -1.6, 26], [-11, -1.6, 6], [-11, 7, 6], [-11, 7, 26]); P.nel(LIIV, [11, -1.6, 6], [11, -1.6, 26], [11, 7, 26], [11, 7, 6]); P.nel(0x3a2a1a, [11, -1.6, 26], [-11, -1.6, 26], [-11, 7, 26], [11, 7, 26]); P.nel(0x8a6c46, [-11, 6.5, 6], [11, 6.5, 6], [11, 6.5, 26], [-11, 6.5, 26]); P.nel(LIIV, [5, 4.2, 6], [-5, 4.2, 6], [-5, 6.5, 6], [5, 6.5, 6]); for (const q of [-1, 1]) P.nel(LIIV, q < 0 ? [-5, 0, 6] : [11, 0, 6], q < 0 ? [-11, 0, 6] : [5, 0, 6], q < 0 ? [-11, 6.5, 6] : [5, 6.5, 6], q < 0 ? [-5, 6.5, 6] : [11, 6.5, 6]);
        const sammas = (x, z, w) => { const H = [[-1.6, 1.35], [0, 1], [1.6, .72], [3.2, .8], [4.6, 1.25], [6.5, 2.1]]; for (let k = 0; k < H.length - 1; k++) for (let i = 0; i < 7; i++) { const p = (j, a) => [x + Math.sin(a / 7 * PI * 2) * w * H[j][1], H[j][0], z + Math.cos(a / 7 * PI * 2) * w * H[j][1]]; P.nel(LIIV, p(k, i), p(k, i + 1), p(k + 1, i + 1), p(k + 1, i)); } };
        for (const [x, z, w] of [[-4.5, 9.5, 1.1], [3.8, 11, 1.3], [-6.5, 16, 1.4], [1, 17, 1.2], [8, 18, 1.2], [-2, 22, 1.5], [6, 24, 1.3], [8.5, 8.5, 1], [-9, 10, 1]]) sammas(x, z, w);
        for (let i = 0; i < 12; i++) { const x = -9 + r() * 18, z = 8 + r() * 16, h = .2 + r() * .5; K.mesh(new T.ConeGeometry(h * 1.6, h, 7), K.mat(0xd8b87a), x, -1.6 + h / 2, z); }
        P.lopp();
        const TU = K.mat(0x54361f); for (let x = -5; x <= 5; x += 1) K.box(x - .04, 0, 5.82, x + .04, 1.05, 5.9, TU, false); K.box(-5, 1, 5.8, 5, 1.1, 5.92, TU, false); K.box(-5, .5, 5.83, 5, .56, 5.89, TU, false); K.takista(-5, 0, 5.8, 5, 1.6, 6.4);
        const uks = (x, y, z) => { K.mesh(new T.ConeGeometry(.11, .34, 6), K.mat(0x2a1e22), x, y, z).rotation.x = PI; K.mesh(K.sph(.08, 6, 5), K.mat(0x3a2a30), x, y - .2, z); };
        for (let i = 0; i < 26; i++) uks(-4.5 + r() * 9, 4.03, 3 + r() * 2.9); for (let i = 0; i < 14; i++) uks(-3 + r() * 6, 6.3, 7 + r() * 6);
        const lend = new T.Group(); for (const q of [-1, 1]) { const t = new T.Mesh(new T.PlaneGeometry(.45, .2), new T.MeshBasicMaterial({ color: 0x14100e, side: 2 })); t.position.x = q * .22; t.rotation.x = -PI / 2; lend.add(t); } K.g.add(lend); K.lahti(lend); lend.visible = false; let lennab = 0;
        K.tick((dt, t) => { lennab = Math.max(0, lennab - dt); lend.visible = lennab > 0; if (!lennab) return; lend.position.set(Math.sin(t * 2.2) * 4, 3 + Math.sin(t * 5) * .4, 10 + Math.cos(t * 2.2) * 5); lend.rotation.y = t * 2.2 + PI / 2; lend.children.forEach((c, i) => c.rotation.y = (i ? 1 : -1) * Math.sin(t * 11) * .6); });
        K.valgus(0, 3.6, 2.5, 0xffe0b0, 5, 8); K.valgus(-4, 3.5, 12, 0xffb860, 10, 13); K.valgus(5, 2.5, 19, 0xff9850, 10, 14);
        const gi = K.inimene({ x: -3.4, z: 4, a: .5, nimi: 'giid Kaja', pose: 'seisab', jutt: ['sees on kuus kraadi, aasta ringi', 'edasi ei minda, lagi variseb', 'käsitsi kaevasid, labidaga', 'ära karju, nad magavad', 'sambad jäid, et lagi püsiks', 'klaasiks läks liiv, koobas jäi'], look: { top: 0x2a5a7a, hair: 0xa85a2a, age: 34, female: 1 } });
        K.tegu({ id: 'vaata', x: 0, z: 5, r: 1.5, label: 'Vaata sisse', fn: () => { const g = G(), n = o.vaata = (o.vaata || 0) + 1; g.say(g.P, K.pick(['nagu kirik, aga liivast', 'keegi kaevas terve katedraali', 'külm tuleb vastu']), 2.6); if (n == 1) g.add(100, 'vaatasid Piusa koopasse'); } });
        K.tegu({ id: 'karju', x: 2.5, z: 5, r: 1.3, label: 'Karju koopasse', fn: () => { const g = G(); lennab = 9; g.say(g.P, 'TERE HIIRED', 1.6); g.hiljem?.(1.7, () => g.say(gi, 'ŠŠŠ. sa äratasid Volli', 2.6)); if (!o.karju) { o.karju = 1; g.add(30, 'äratasid ühe nahkhiire'); } } });
        K.tegu({ id: 'loe', x: -2, z: 5, r: 1.2, label: 'Loenda nahkhiiri', fn: () => { const g = G(), n = o.loe = (o.loe || 0) + 1; g.say(g.P, ['üks, kaks, kolm... palju', 'see üks vaatas mind', 'jäin ise magama'][(n - 1) % 3], 2.4); } });
      } }
    }, tapp: []
  });
}
