// Tapa station: the long red brick house of 1928 between the tracks, platforms on both sides, the depot with two water tanks on top, a train and timber wagons; inside the waiting hall and the buffet. Frame: the middle of the house, +z the south tracks, -z the north ones, +x east.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, A = .2003;
  const tyk = (list, uvs) => { const p = [], u = []; list.forEach((q, i) => { const w = uvs?.[i] || q.map(() => [0, 0]); for (const k of q.length == 3 ? [0, 1, 2] : [0, 1, 2, 0, 2, 3]) { p.push(...q[k]); u.push(...w[k]); } }); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); g.computeVertexNormals(); return g; };
  const telliskivi = K => { let s = 5; const r = () => (s = s * 16807 % 2147483647) / 2147483647; const m = K.tex(256, 256, g => { g.fillStyle = '#b59684'; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 24; j++) for (let i = -1; i < 8; i++) { const v = r() * 34 | 0; g.fillStyle = `rgb(${132 + v},${54 + v / 2 | 0},${42 + v / 3 | 0})`; g.fillRect(i * 32 + j % 2 * 16 + 1, j * 256 / 24 + 1, 30, 256 / 24 - 1.6); } }); m.emissive?.setHex(0); m.emissiveMap = null; m.map.wrapS = m.map.wrapT = T.RepeatWrapping; m.needsUpdate = true; return m; };
  const mur = (K, m, x0, z0, x1, z1, y0, y1) => { const l = Math.hypot(x1 - x0, z1 - z0); K.mesh(tyk([[[x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0]]], [[[0, y0 / 2], [l / 2, y0 / 2], [l / 2, y1 / 2], [0, y1 / 2]]]), m, 0, 0, 0); };
  const silt = (K, t, w, h, x, y, z, a = 0, q = { bg: '#f2f0e6', fg: '#17181a' }) => { const s = K.silt(t, w, h, q); s.position.set(x, y, z); s.rotation.y = a; return s; };

  Koht({
    id: 'tapa_jaam', nimi: 'Tapa jaam', x: 69852, z: 16664, a: A, r: 130, kaugus: 600, etak: [740791, 527358], takso: [69852, 16600, A], tapp: [],
    kauge(K) { for (const x of [98, 112]) { K.mesh(new T.CylinderGeometry(5.6, 5.6, 15, 8), K.mat(0x8c4232), x, 7.5, 2.4); K.mesh(new T.ConeGeometry(6.4, 3.4, 8), K.mat(0x3b3d43), x, 16.7, 2.4); } },
    valis(K) {
      const c = K.mat, G = () => K.G, o = K.o, tellis = telliskivi(K);
      const B = (x0, y0, z0, x1, y1, z1, m, s = false) => K.box(x0, y0, z0, x1, y1, z1, typeof m == 'number' ? c(m) : m, s);
      const VALGE = 0xeeeae0, KLAAS = 0x34485c, KATUS = 0x45474d, KIVI = 0x87837a, PUNA = 0x8e3226, TUME = 0x2b2420;
      const karp = (x0, z0, x1, z1, h) => { mur(K, tellis, x0, z1, x1, z1, .5, h); mur(K, tellis, x1, z0, x0, z0, .5, h); mur(K, tellis, x0, z0, x0, z1, .5, h); mur(K, tellis, x1, z1, x1, z0, .5, h); B(x0 - .08, -.3, z0 - .08, x1 + .08, .5, z1 + .08, KIVI); B(x0 - .25, h - .3, z0 - .25, x1 + .25, h, z1 + .25, VALGE); K.takista(x0, -.5, z0, x1, h, z1); };
      const lagi = (x0, z0, x1, z1, y, h) => { const zm = (z0 + z1) / 2, d = (z1 - z0) / 2, k = Math.min(d, (x1 - x0) / 2 - .5), a = [x0 - .5, y, z1 + .5], b = [x1 + .5, y, z1 + .5], e = [x1 + .5, y, z0 - .5], f = [x0 - .5, y, z0 - .5], p = [x0 + k * .8, y + h, zm], q = [x1 - k * .8, y + h, zm]; K.mesh(tyk([[a, b, q, p], [e, f, p, q], [b, e, q], [f, a, p]]), c(KATUS)); K.mesh(tyk([[a, f, e, b]]), c(TUME)); B(p[0], y + h - .03, zm - .12, q[0], y + h + .12, zm + .12, TUME); };
      // the two wings and the tall middle with a gable on both sides
      karp(-34, -8.4, -10, 6.6, 5.4); karp(10, -8.4, 34.8, 6, 5.4); karp(-10, -9, 10, 7, 8.4);
      lagi(-34, -8.4, -10, 6.6, 5.4, 3); lagi(10, -8.4, 34.8, 6, 5.4, 3); lagi(-10, -9, 10, 7, 8.4, 3.4);
      for (const s of [-1, 1]) { const z = s > 0 ? 7.02 : -9.02, q = [[-4.4, 8.4, z], [4.4, 8.4, z], [0, 11.6, z]], uv = [[0, 4.2], [4.4, 4.2], [2.2, 5.8]]; K.mesh(tyk([s > 0 ? q : [q[1], q[0], q[2]]], [s > 0 ? uv : [uv[1], uv[0], uv[2]]]), tellis);
        for (const e of [-1, 1]) { const r = [[e * 4.9, 8.25, z + s * .4], [0, 11.85, z + s * .4], [0, 11.85, z - s * 5], [e * 4.9, 8.25, z - s * 5]]; K.mesh(tyk([e * s > 0 ? r : [r[1], r[0], r[3], r[2]]]), c(KATUS)); const t = [[e * 4.9, 8.05, z + s * .4], [0, 11.65, z + s * .4], [0, 11.85, z + s * .4], [e * 4.9, 8.25, z + s * .4]]; K.mesh(tyk([e * s > 0 ? t : [t[1], t[0], t[3], t[2]]]), c(VALGE)); } }
      for (const x of [-27, -17, 17, 27]) { B(x - .45, 7, -1.5, x + .45, 9.6, -.5, 0x9a5040); B(x - .55, 9.6, -1.6, x + .55, 9.75, -.4, TUME); }
      // windows
      const aken = (x, z, n, y, w = 1.3, h = 2.3) => { const k = (u, y0, y1, ww, t, col) => K.kastR(x + u * Math.cos(n) + t * Math.sin(n), z - u * Math.sin(n) + t * Math.cos(n), n, ww / 2, .03, y0, y1, c(col), false); k(0, y - .12, y + h + .12, w + .24, .02, VALGE); k(0, y + h + .12, y + h + .34, w * .7, .02, VALGE); k(0, y, y + h, w, .045, KLAAS); k(0, y, y + h, .07, .065, VALGE); k(0, y + h * .66, y + h * .66 + .07, w, .07, VALGE); k(0, y - .22, y - .1, w + .4, .09, VALGE); };
      for (const x of [-31, -27, -23, -19, -15]) { aken(x, 6.6, 0, 1.3); aken(x, -8.4, PI, 1.3); }
      for (const x of [13.5, 17.5, 21.5, 25.5, 29.5]) { aken(x, 6, 0, 1.3); aken(x, -8.4, PI, 1.3); }
      for (const x of [-7.6, -4, 4, 7.6]) { aken(x, 7, 0, 1.2, 1.5, 2.6); aken(x, -9, PI, 1.2, 1.5, 2.6); }
      for (const x of [-7.6, -4, 0, 4, 7.6]) { aken(x, 7, 0, 5.3, 1.1, 1.7); aken(x, -9, PI, 5.3, 1.1, 1.7); }
      for (const z of [-5, -1, 3]) { aken(-34, z, -H2, 1.3); aken(34.8, z, H2, 1.3); }
      // doors, the name, the clock
      for (const [z, s] of [[7, 1], [-9, -1]]) {
        const k = (x0, y0, x1, y1, a, b, m) => B(x0, y0, Math.min(z + s * a, z + s * b), x1, y1, Math.max(z + s * a, z + s * b), m);
        k(-1.3, 0, 1.3, 3.5, 0, .06, VALGE); k(-1.05, 0, 1.05, 3.2, .06, .09, 0x4a3020); for (const x of [-.55, .55]) k(x - .35, 1.3, x + .35, 2.7, .09, .1, KLAAS); k(-.02, 0, .02, 3.2, .09, .11, TUME); k(-1.7, -.3, 1.7, .06, 0, .9, KIVI);
        silt(K, 'TAPA', 3.2, .8, 0, 4.45, z + s * .07, s > 0 ? 0 : PI);
        K.mesh(new T.CylinderGeometry(.6, .6, .1, 16), c(TUME), 0, 9.4, z + s * .1).rotation.x = H2; K.mesh(new T.CylinderGeometry(.5, .5, .1, 16), c(VALGE), 0, 9.4, z + s * .13).rotation.x = H2; B(-.03, 9.4, z + s * .19 - .01, .03, 9.82, z + s * .19 + .01, TUME); B(0, 9.37, z + s * .19 - .01, .3, 9.43, z + s * .19 + .01, TUME);
      }
      K.uks(0, 7.05, 0, { to: 'saal', label: 'Mine ootesaali', w: 1.8 }); K.uks(0, -9.05, PI, { to: 'saal', label: 'Mine ootesaali', w: 1.8 });
      // canopies on posts along the wings on the south side
      for (const [x0, x1, z] of [[-33, -11, 6.6], [11, 33, 6]]) { K.mesh(tyk([[[x0, 3.6, z + 2.6], [x1, 3.6, z + 2.6], [x1, 4.1, z], [x0, 4.1, z]], [[x1, 3.52, z + 2.6], [x0, 3.52, z + 2.6], [x0, 4.02, z], [x1, 4.02, z]]]), c(KATUS)); B(x0, 3.45, z + 2.5, x1, 3.62, z + 2.62, VALGE); for (let x = x0 + .6; x < x1; x += 4.2) { B(x - .09, 0, z + 2.2, x + .09, 3.55, z + 2.38, 0x2f4a3a, true); B(x - .5, 3.2, z + 2.25, x + .5, 3.3, z + 2.33, 0x2f4a3a); } }
      // benches and a bin on the platform
      const pink = (x, z, a, y = 0) => { const cs = Math.cos(a), sn = Math.sin(a), p = (h, dz, w, hh, d, col) => { const k = K.mesh(new T.BoxGeometry(w, hh, d), c(col), x + dz * sn, y + h, z + dz * cs); k.rotation.y = a; }; p(.43, 0, 2, .07, .46, 0x8a5a2e); p(.8, -.22, 2, .34, .06, 0x8a5a2e); p(.2, 0, 1.8, .4, .1, TUME); K.takista(x - 1, y, z - .25, x + 1, y + .45, z + .25); K.iste(x, z, a, { h: .46, y }); };
      for (const x of [-25, -17, 18, 26]) pink(x, x < 0 ? 7.5 : 6.9, 0);
      for (const x of [-22, -8, 16]) pink(x, -10, PI);
      // platforms on both sides, with their white and yellow edges
      const perroon = (x0, x1, z0, z1) => { B(x0, -.4, z0, x1, .3, z1, 0x8f8c86, true); for (const z of [z0, z1 - .14]) B(x0, .3, z, x1, .312, z + .14, VALGE); B(x0, .3, z0 + .5, x1, .312, z0 + .62, 0xe6c22e); B(x0, .3, z1 - .62, x1, .312, z1 - .5, 0xe6c22e); };
      perroon(-52, 48, 14.6, 19.2); perroon(-52, 48, -14.4, -11.2);
      for (let x = -44; x <= 44; x += 22) { B(x - .06, .3, 17.9, x + .06, 4.6, 18.02, 0x8a9096, true); B(x - .45, 4.6, 17.8, x + .45, 4.74, 18.12, 0xd8dce0); }
      for (const x of [-30, 30]) { for (const e of [-1.1, 1.1]) B(x + e - .05, .3, 17, x + e + .05, 2.7, 17.1, 0x8a9096, true); B(x - 1.25, 2.1, 16.98, x + 1.25, 2.75, 17.12, 0x2a3a4a); }
      silt(K, 'TAPA', 2.3, .5, -30, 2.42, 17.13); silt(K, 'TAPA', 2.3, .5, 30, 2.42, 17.13);
      // the standing train on the far south track: orange and white, our own
      { const g = new T.Group(); g.position.set(12, 0, 22.45); g.rotation.y = -.0115; K.g.add(g); const k = (x, y, z, w, h, d, col) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), c(col)); m.position.set(x, y, z); g.add(m); return m; };
        for (const x of [-14.2, 0, 14.2]) { k(x, 1.1, 0, 13.9, .9, 2.85, 0xee6b16); k(x, 1.9, 0, 13.9, .7, 2.8, 0xf2f1ec); k(x, 2.6, 0, 13.9, .7, 2.76, 0x1c252e); k(x, 3.2, 0, 13.9, .5, 2.8, 0xf2f1ec); k(x, 3.55, 0, 13.3, .2, 2.3, 0x8b9096); for (let u = -5.6; u < 6; u += 2.24) k(x + u, 2.6, 0, .24, .72, 2.82, 0xf2f1ec); for (const u of [-3.4, 3.4]) k(x + u, 1.85, 0, 1.3, 2.3, 2.9, 0xc8581a); for (const u of [-4.6, 4.6]) { k(x + u, .48, 0, 3, .36, 2.1, 0x1c1d20); for (const d of [-.9, .9]) for (const s of [-.78, .78]) { const w = new T.Mesh(new T.CylinderGeometry(.42, .42, .14, 10), c(0x3b3d40)); w.rotation.x = H2; w.position.set(x + u + d, .45, s); g.add(w); } } }
        for (const s of [-1, 1]) for (const z of [-.6, .6]) k(s * 21.18, 1.2, z, .06, .18, .3, 0xfff0b0);
        K.takista(-9.3, -.5, 20.9, 33.3, 3.6, 23.8); }
      // timber wagons on the north side
      for (const x of [-52, -38, -24]) { const z = -22; B(x, .7, z - 1.2, x + 12.5, 1.05, z + 1.2, 0x3a3430); for (const u of [1.6, 3.2, 9.3, 10.9]) K.mesh(new T.CylinderGeometry(.45, .45, 2, 8), c(0x26272a), x + u, .45, z).rotation.x = H2;
        for (const u of [.3, 4.2, 8.2, 12.2]) for (const s of [-1.1, 1.1]) B(x + u - .08, 1.05, z + s - .08, x + u + .08, 3, z + s + .08, 0x4a4440);
        for (let i = 0; i < 9; i++) { const rida = i < 4 ? 0 : i < 7 ? 1 : 2, n = i - [0, 4, 7][rida]; const m = K.mesh(new T.CylinderGeometry(.27, .27, 11.6, 8), c(i % 2 ? 0x8a6a46 : 0x9a7a52), x + 6.25, 1.35 + rida * .46, z - .83 + n * .55 + rida * .28); m.rotation.z = H2; } K.takista(x, -.5, z - 1.3, x + 12.5, 3, z + 1.3); }
      // the depot with the two water tanks on top
      karp(91.4, -5.6, 120, 10.4, 6.8);
      for (const x of [98.2, 112.6]) { const z = 2.4, R = 5.6, cyl = (r0, r1, y0, y1, m) => K.mesh(new T.CylinderGeometry(r1, r0, y1 - y0, 16, 1), m, x, (y0 + y1) / 2, z);
        const q = new T.CylinderGeometry(R, R, 7.4, 16, 1, true), u = q.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * 16, u.getY(i) * 3.7); K.mesh(q, tellis, x, 10.5, z);
        cyl(R + .35, R + .35, 6.8, 7.3, c(VALGE)); cyl(R + .3, R + .3, 13.9, 14.4, c(VALGE)); cyl(R + .8, .5, 14.4, 17.8, c(KATUS)); cyl(.5, .5, 17.8, 18.8, c(VALGE)); cyl(.7, .05, 18.8, 19.6, c(KATUS));
        for (let i = 0; i < 8; i++) { const a = i * PI / 4 + PI / 8, k = K.mesh(new T.BoxGeometry(.9, 1.6, .08), c(VALGE), x + Math.sin(a) * R, 11, z + Math.cos(a) * R); k.rotation.y = a; const l = K.mesh(new T.BoxGeometry(.65, 1.35, .1), c(TUME), x + Math.sin(a) * (R + .02), 11, z + Math.cos(a) * (R + .02)); l.rotation.y = a; } }
      for (const x of [95, 101, 107, 113, 117]) for (const [z, s] of [[10.4, 1], [-5.6, -1]]) { const k = (u0, y0, u1, y1, t, col) => B(x + u0, y0, Math.min(z, z + s * t), x + u1, y1, Math.max(z, z + s * t), col); k(-1.5, 0, 1.5, 4, .05, VALGE); k(-1.3, 0, 1.3, 3.75, .09, 0x4a3a2c); k(-.02, 0, .02, 3.75, .11, TUME); k(-.8, 4.9, .8, 6, .06, KLAAS); }
      K.tegu({ id: 'torn', x: 91.4 - 1, z: 2.4, r: 2, label: 'Koputa veetornile', fn() { const g = G(), n = o.torn = (o.torn || 0) + 1; g.fx('clank'); g.say(g.P, ['kaks paaki, mõlemad kuivad', 'keegi koputas vastu', 'siit joodi vedureid', 'TÜHI NAGU RAHAKOTT'][(n - 1) % 4], 2.6); if (n == 1) g.add(30, 'kontrollisid Tapa veevarustust'); } });
      // people on the platforms, changing trains: run round the house in time
      const saatja = K.inimene({ x: 2, z: 16, y: .3, a: PI, pose: 'seisab', nimi: 'vagunisaatja', look: { age: 45, woman: true, hair: 0x6a2a18, top: 0xe06a1c }, jutt: ['siin kõik istuvad ümber', 'Narva rong läheb teisalt', 'vaata silte, mitte mind', 'puhvet on majas, paremal'] });
      K.inimene({ x: -18, z: 7.5, y: 0, a: 0, pose: 'istub', nimi: 'Aivar', look: { age: 57, hair: 0x8a8278, top: 0x3a4a5a }, jutt: ['ootan Tartu rongi. vist', 'Tapal peab ümber istuma', 'istusin ümber, tagasi ka', 'kolm tundi siin, hea koht'] });
      const sihtaeg = () => (K.G?.t || 0) - (o.umber || -99);
      K.tegu({ id: 'teade', x: 4, z: 15.8, y: .3, r: 1.6, label: 'Kuula teadaannet', fn() { const g = G(); o.umber = g.t; g.say(saatja, 'ÜMBERISTUMINE TEISEL POOL, 30 SEKUNDIT', 3); } });
      K.tegu({ id: 'joudsid', x: -8, z: -12.6, y: .3, r: 2.2, label: 'Istu ümber', fn() { const g = G(); if (sihtaeg() > 30) return g.say(g.P, o.umber === undefined ? 'kuhu, keegi ei öelnud' : 'rong läks, ainult palgid jäid', 2.6); o.umber = -99; g.say(g.P, 'JÕUDSIN. see on palgirong', 2.6); g.add(o.joudis ? 20 : 90, 'istusid Tapal ümber'); o.joudis = 1; } });
    },
    sees: {
      // the waiting hall: the ticket window, the departures board, benches, the luggage scales
      saal: {
        h: 4.6, tee(K) {
          const c = K.mat, G = () => K.G, o = K.o, H = 4.6, X0 = -9.7, X1 = 9.7, Z0 = -8.7, Z1 = 6.7, SEIN = 0xd9c9a0, PUIT = 0x6a4426, VALGE = 0xeeeae0, TUME = 0x2b2420;
          const B = (x0, y0, z0, x1, y1, z1, m, s = false) => K.box(x0, y0, z0, x1, y1, z1, typeof m == 'number' ? c(m) : m, s);
          K.pind(X0, Z0, X1, Z1, 0);
          B(X0, -.2, Z0, X1, 0, Z1, 0x9a5a44); for (let x = X0; x < X1; x += 1.2) for (let z = Z0; z < Z1; z += 1.2) B(x, 0, z, Math.min(X1, x + .6), .005, Math.min(Z1, z + .6), 0xd8c8a8);
          B(X0, H, Z0, X1, H + .15, Z1, 0xeee8da); for (const z of [-4.5, 0, 3.5]) B(X0, H - .2, z - .12, X1, H, z + .12, VALGE);
          for (const [x0, z0, x1, z1] of [[X0 - .2, Z0, X0, Z1], [X1, Z0, X1 + .2, Z1], [X0, Z0 - .2, X1, Z0], [X0, Z1, X1, Z1 + .2]]) { B(x0, 0, z0, x1, H, z1, SEIN, true); B(x0 - .012, 0, z0 - .012, x1 + .012, 1.3, z1 + .012, 0x4a6a54); B(x0 - .03, 1.3, z0 - .03, x1 + .03, 1.38, z1 + .03, PUIT); }
          const klaas = c(0xbcd4e4, { emissive: 0x5a7488 });
          for (const [z, s] of [[Z0, 1], [Z1, -1]]) { const k = (x0, y0, x1, y1, a, b, m) => B(x0, y0, Math.min(z + s * a, z + s * b), x1, y1, Math.max(z + s * a, z + s * b), m); k(-1.2, 0, 1.2, 3.1, 0, .04, VALGE); k(-1.05, 0, 1.05, 2.95, .04, .05, PUIT); for (const x of [-7.6, -4, 4, 7.6]) { k(x - .8, 1.5, x + .8, 4.1, 0, .03, VALGE); k(x - .68, 1.6, x + .68, 4, .03, .045, klaas); k(x - .04, 1.6, x + .04, 4, .045, .06, VALGE); k(x - .68, 3.2, x + .68, 3.28, .045, .06, VALGE); } }
          K.uks(0, Z1 - .08, PI, { to: null, label: 'Mine lõunaperroonile', w: 1.6 }); K.uks(0, Z0 + .08, 0, { to: null, label: 'Mine põhjaperroonile', w: 1.6 });
          K.uks(X1 - .06, 1.5, -H2, { to: 'puhvet', label: 'Mine puhvetisse', w: 1.4 }); B(X1 - .03, 0, .8, X1, 2.5, 2.2, 0x5a3a22); B(X1 - .07, 1.05, 1.95, X1 - .03, 1.15, 2.05, 0xc8a040); silt(K, 'PUHVET', 1.6, .4, X1 - .05, 2.85, 1.5, -H2, { bg: '#8e3226', fg: '#f4f2ea' });
          for (const x of [-4.5, 4.5]) for (const z of [-4.5, 3]) { B(x - .02, 3.7, z - .02, x + .02, H, z + .02, TUME); K.mesh(new T.SphereGeometry(.24, 9, 7), c(0xfff0c8, { emissive: 0xffdc90 }), x, 3.55, z); }
          for (const [x, z] of [[-4, -3], [4, -3], [0, 3]]) K.valgus(x, 3.5, z, 0xffe8c0, 7, 11);
          // the ticket window
          B(X0 + 1.35, 0, -3.4, X0 + 1.8, 1.1, -.2, PUIT, true); B(X0 + 1.3, 1.1, -3.45, X0 + 1.9, 1.17, -.15, TUME); for (const z of [-3.4, -.3]) B(X0, 0, z, X0 + 1.35, 1.1, z + .1, PUIT, true); for (const z of [-3.35, -1.8, -.25]) B(X0 + 1.7, 1.17, z - .05, X0 + 1.8, 2.6, z + .05, VALGE); B(X0 + 1.7, 2.6, -3.4, X0 + 1.8, 2.72, -.2, VALGE);
          silt(K, 'PILETIKASSA', 2.2, .34, X0 + 1.82, 2.95, -1.8, H2);
          const linda = K.inimene({ x: X0 + 1, z: -1.8, a: H2, pose: 'tootab', nimi: 'Linda', look: { age: 63, woman: true, hair: 0xb8b0a8, top: 0x6a2a4a, glasses: 1 }, jutt: ['kassa on kohe lõuna', 'pilet osta rongist', 'ümberistumine on tasuta, jooksmine ka', 'kohver jäi siia 1987. ootame'] });
          K.tegu({ id: 'kassa', x: X0 + 2.8, z: -1.8, r: 1.3, label: 'Küsi piletit', fn() { G().say(linda, K.pick(['kuhu? siit saab igale poole', 'Narva, Tartu või koju', 'raha pane sinna, pilet on otsas', 'sina ja rong? huvitav']), 2.8); } });
          // the departures board
          B(-7.6, 2, Z0 + .02, -2.6, 4.3, Z0 + .07, 0x14161a); silt(K, 'VÄLJUB\nTALLINN varsti\nTARTU kunagi\nNARVA teisel pool', 4.7, 2.1, -5.1, 3.15, Z0 + .09, 0, { bg: '#14161a', fg: '#f4b92a', helk: .8 });
          K.tegu({ id: 'tabloo', x: -5.1, z: Z0 + 1.6, r: 1.4, label: 'Loe tabloot', fn() { const g = G(), n = o.tab = (o.tab || 0) + 1; g.say(g.P, ['kolm suunda, null selgust', 'Tartu rong on kunagi', 'keegi on kirjutanud: kannata', 'vahetus Tapal, muidugi'][(n - 1) % 4], 2.6); } });
          // long double benches, the sleeper, lost luggage
          const pink = (x, z, a) => { const cs = Math.cos(a), sn = Math.sin(a); K.kastR(x, z, a, 1.3, .25, .4, .48, c(PUIT), false); K.kastR(x - sn * .28, z - cs * .28, a, 1.3, .04, .48, 1.05, c(PUIT), false); K.kastR(x, z, a, 1.2, .08, 0, .4, c(TUME), false); K.takista(x - 1.3, 0, z - .3, x + 1.3, .46, z + .3); for (const u of [-.7, .7]) K.iste(x + u * cs, z - u * sn, a, { h: .48 }); };
          pink(-3.6, -3, PI); pink(-3.6, -2.3, 0); pink(3.6, -3, PI); pink(3.6, -2.3, 0); pink(-3.6, 3.6, PI);
          const mees = K.inimene({ x: 3.2, z: -2.3, a: 0, pose: 'istub', nimi: 'magaja', look: { age: 48, hair: 0x3a2a1a, top: 0x4a4a42, beard: true }, jutt: ['mm... kas juba Narva', 'äratage Tartus', 'ma ei maga, ma ootan silmad kinni'] });
          K.tegu({ id: 'arata', x: 2, z: -1.4, r: 1.2, label: 'Ärata mees üles', fn() { G().say(mees, K.pick(['MIS. KUS. RONG', 'viis minutit veel', 'ma olen juba kolmandat päeva siin']), 2.6); } });
          for (const [x, y, z, w, h, col] of [[7.6, 0, -7.6, 1.1, .7, 0x7a4a2a], [8.6, 0, -6.8, .9, .6, 0x3a5a6a], [7.8, .7, -7.6, .8, .45, 0x8a3a2a], [8.7, .6, -6.8, .6, .35, 0xa88a4a], [6.6, 0, -7.9, .5, .9, 0x2f4a3a]]) B(x - w / 2, y, z - .3, x + w / 2, y + h, z + .3, col, true);
          K.tegu({ id: 'kohver', x: 7.4, z: -6, r: 1.3, label: 'Sobra leidkohvreid', fn() { const g = G(), n = o.kohver = (o.kohver || 0) + 1; g.say(g.P, ['üks sokk ja kalender 1987', 'kummist part', 'kellegi hambad. tagasi', 'soe müts, nüüd minu', 'midagi liigutas'][(n - 1) % 5], 2.6); if (n == 2) g.add(30, 'leidsid jaamast pardi'); } });
          // the big scales for luggage
          B(6.4, 0, 3.6, 7.8, .12, 5, 0x55585e); B(7.6, .12, 4.2, 7.75, 1.7, 4.4, 0x2f4a3a, true); K.mesh(new T.CylinderGeometry(.32, .32, .12, 14), c(VALGE), 7.6, 1.85, 4.3).rotation.z = H2;
          K.tegu({ id: 'kaal', x: 6.4, z: 4.3, r: 1.3, label: 'Kaalu ennast', fn() { const g = G(); g.fx('clank'); g.say(g.P, K.pick(['94 kilo, pool on õlu', 'kaal ütles: üks korraga', 'kohvri hinnaga 3 eurot', 'nool keeras ringi peale']), 2.6); if (!o.kaal) { o.kaal = 1; g.add(30, 'kaalusid ennast pagasina'); } } });
          // the stove in the corner
          K.mesh(new T.CylinderGeometry(.6, .6, 3.4, 12), c(0x2e3a34), -8.6, 1.7, 5.6); for (const y of [.15, 1.2, 2.6, 3.4]) K.mesh(new T.CylinderGeometry(.66, .66, .12, 12), c(0x1c2420), -8.6, y, 5.6); K.ring(-8.6, 5.6, .66, 0, 3.4);
          K.tegu({ id: 'ahi', x: -7.4, z: 4.8, r: 1.2, label: 'Soojenda käsi', fn() { G().say(G().P, K.pick(['külm nagu peroon', 'viimati köeti 2006', 'vähemalt ilus'] ), 2.4); } });
        }
      },
      // the buffet: the counter, pies, coffee, round tables
      puhvet: {
        h: 4, tee(K) {
          const c = K.mat, G = () => K.G, o = K.o, H = 4, X0 = 10.2, X1 = 34.4, Z0 = -8.1, Z1 = 5.7, SEIN = 0xc9a878, PUIT = 0x6a4426, VALGE = 0xeeeae0, TUME = 0x2b2420;
          const B = (x0, y0, z0, x1, y1, z1, m, s = false) => K.box(x0, y0, z0, x1, y1, z1, typeof m == 'number' ? c(m) : m, s);
          K.pind(X0, Z0, X1, Z1, 0);
          B(X0, -.2, Z0, X1, 0, Z1, 0x7a5a3a); for (let z = Z0 + .5; z < Z1; z += .5) B(X0, 0, z, X1, .004, z + .014, TUME);
          B(X0, H, Z0, X1, H + .15, Z1, 0xeee8da);
          for (const [x0, z0, x1, z1] of [[X0 - .2, Z0, X0, Z1], [X1, Z0, X1 + .2, Z1], [X0, Z0 - .2, X1, Z0], [X0, Z1, X1, Z1 + .2]]) { B(x0, 0, z0, x1, H, z1, SEIN, true); B(x0 - .012, 0, z0 - .012, x1 + .012, 1.2, z1 + .012, 0x8e3226); }
          const klaas = c(0xbcd4e4, { emissive: 0x5a7488 });
          for (const [z, s] of [[Z0, 1], [Z1, -1]]) for (const x of [13.5, 17.5, 21.5, 25.5, 29.5]) { const k = (x0, y0, x1, y1, a, b, m) => B(x0, y0, Math.min(z + s * a, z + s * b), x1, y1, Math.max(z + s * a, z + s * b), m); k(x - .75, 1.3, x + .75, 3.5, 0, .03, VALGE); k(x - .63, 1.4, x + .63, 3.4, .03, .045, klaas); k(x - .04, 1.4, x + .04, 3.4, .045, .06, VALGE); k(x - .8, 3.3, x + .8, 3.7, .05, .16, 0x8e3226); }
          K.uks(X0 + .06, 1.5, H2, { to: 'saal', label: 'Mine ootesaali', w: 1.4 }); B(X0, 0, .8, X0 + .03, 2.5, 2.2, 0x5a3a22); B(X0 + .03, 1.05, 1.95, X0 + .07, 1.15, 2.05, 0xc8a040);
          for (const x of [15, 22, 29]) { B(x - .02, 3.1, -1.2, x + .02, H, -1.16, TUME); B(x - .3, 2.85, -1.48, x + .3, 3.1, -.88, c(0xffd890, { emissive: 0xd89838 })); K.valgus(x, 2.8, -1.2, 0xffd8a0, 7, 10); }
          // the counter at the far end with the woman behind it
          const X = 30.8;
          B(X, 0, -4.6, X + .8, 1.05, 2.4, PUIT, true); B(X - .08, 1.05, -4.65, X + .85, 1.12, 2.45, TUME);
          B(X + .1, 1.12, -3.8, X + .65, 1.55, -1.8, c(0x9fc4d8, { transparent: true, opacity: .35 })); for (let i = 0; i < 6; i++) K.mesh(new T.SphereGeometry(.13, 7, 5).scale(1, .6, 1.5), c(0xc8903a), X + .37, 1.2, -3.55 + i * .32);
          K.mesh(new T.CylinderGeometry(.24, .24, .6, 12), c(0xc8ced2), X + .4, 1.42, 1.2); K.mesh(new T.CylinderGeometry(.07, .07, .14, 8), c(TUME), X + .12, 1.32, 1.2).rotation.z = H2;
          for (const y of [1.6, 2.2]) { B(X1 - .4, y, -4.5, X1, y + .06, 2.3, PUIT); for (let z = -4.2; z < 2; z += .42) K.mesh(new T.CylinderGeometry(.08, .09, .36, 7), c([0x3a5a2a, 0x8a5a1a, 0xa8362a, 0xd8d0b0][Math.round((z + 9) * 2.4 + y * 3) % 4]), X1 - .2, y + .24, z); }
          silt(K, 'PIRUKAS 2 €  KOHV 1 €\nÕLU 4 €  SUPP 3 €', 4.4, .9, X1 - .02, 3.25, -1.1, -H2, { bg: '#22303a', fg: '#f4f2ea' });
          const milvi = K.inimene({ x: 32.6, z: -1, a: -H2, pose: 'tootab', nimi: 'puhvetipidaja Milvi', look: { age: 56, woman: true, hair: 0xd88a3a, top: 0xf2f0ea }, jutt: ['pirukas on tänane. ühest otsast', 'supp on kuum, mina ka', 'rong ei oota, supp ootab', 'raha enne, kaebused pärast'] });
          const osta = (id, z, label, hind, fn) => K.tegu({ id, x: X - .8, z, r: 1, label, fn() { const g = G(); if (!g.maksa(hind)) return g.say(milvi, 'võlga ei anna, rong viib ära', 2.6); fn(g); } });
          osta('pirukas', -2.8, 'Osta pirukas (2 €)', 2, g => { g.fx('gulp'); g.varu.elu?.soo?.(8); g.say(g.P, K.pick(['liha oli nurgas', 'kapsas, mitte liha', 'kuum keskelt']), 2.4); if (!o.pirukas) { o.pirukas = 1; g.add(40, 'sõid jaamapiruka'); } });
          osta('supp', -.6, 'Söö suppi (3 €)', 3, g => { g.fx('gulp'); g.varu.elu?.soo?.(15); g.say(g.P, K.pick(['seljanka, päästab elu', 'sidrun on eraldi teenus', 'SOE']), 2.4); });
          osta('kohv', 1.2, 'Joo kohvi (1 €)', 1, g => { g.fx('gulp'); g.S.drunk = Math.max(0, g.S.drunk - 8); g.say(g.P, K.pick(['nagu pigi', 'silmad lahti, mõlemad', 'ümberistumiseks valmis']), 2.4); });
          osta('olu', 2.1, 'Võta õlu (4 €)', 4, g => { g.take('beer'); g.say(milvi, 'vaguni peale kaasa ei võta', 2.4); });
          // round tables with chairs
          for (const [x, z] of [[14.5, -4.5], [14.5, 3], [19.5, -.5], [24.5, -4.5], [24.5, 3]]) { K.asi('laud_ymar', x, z, 0); K.asi('tool', x, z - .85, 0); K.asi('tool', x, z + .85, PI); K.iste(x, z - .82, 0, { h: .46 }); K.iste(x, z + .82, PI, { h: .46 }); K.mesh(new T.CylinderGeometry(.05, .04, .11, 8), c(0xe8e0d0), x + .15, .82, z - .1); }
          const kalju = K.inimene({ x: 24.5, z: -3.7, a: PI, pose: 'istub', nimi: 'Kalju', look: { age: 66, hair: 0xd0d0c8, top: 0x4a3a2a }, jutt: ['mina olin vedurijuht', 'Tapal ei jää keegi. peale minu', 'sõitsin korra valele poole, meeldis', 'osta mulle supp'] });
          K.tegu({ id: 'lugu', x: 23, z: -3.6, r: 1.1, label: 'Küsi veduritest', fn() { const g = G(), n = o.lugu = (o.lugu || 0) + 1; g.say(kalju, ['aur, tahm ja kisa', 'vett võtsime tornist, kahest paagist', 'üks kord sõitis vedur ilma minuta', 'leidsin selle Lehtsest'][(n - 1) % 4], 3); if (n == 4) g.add(50, 'kuulasid vedurijuhi jutu ära'); } });
          // the radio and the model train on a shelf
          B(16.5, 1.8, Z0, 19.5, 1.86, Z0 + .4, PUIT); B(16.9, 1.86, Z0 + .08, 17.7, 2.3, Z0 + .34, 0x8a5a2e); B(17, 2, Z0 + .34, 17.35, 2.2, Z0 + .36, 0xd8c8a0); B(18.2, 1.9, Z0 + .12, 18.9, 2.15, Z0 + .3, 0x1c1c20); B(19, 1.9, Z0 + .14, 19.4, 2.08, Z0 + .28, 0xa8362a); for (const x of [18.3, 18.75, 19.1, 19.3]) K.mesh(new T.CylinderGeometry(.06, .06, .2, 8), c(TUME), x, 1.92, Z0 + .21).rotation.x = H2;
          K.tegu({ id: 'raadio', x: 17.3, z: Z0 + 1.2, r: 1.2, label: 'Keera raadiot', fn() { G().say(G().P, K.pick(['ilmateade: vihm ja rong', 'tantsumuusika aastast 1976', 'ainult krõbin']), 2.4); } });
        }
      }
    }
  });
}
