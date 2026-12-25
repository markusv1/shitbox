// Tartu university library on W. Struve street: a wide white dolomite block with tall narrow windows, a dark glass ground floor, a canopy over wide steps and rows of little glass domes on the roof; inside an atrium with a big chandelier and a reading room where students hide before exams. Frame: the middle of the house, +z the front with the door.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, TAU = PI * 2;
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    const sein = (m, x0, z0, x1, z1, y0, y1, u) => nel(m, [x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0], u);
    return {
      kolm, nel, sein,
      kast(m, x0, y0, z0, x1, y1, z1) { sein(m, x0, z1, x1, z1, y0, y1); sein(m, x1, z0, x0, z0, y0, y1); sein(m, x1, z1, x1, z0, y0, y1); sein(m, x0, z0, x0, z1, y0, y1); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      lagi(m, x0, z0, x1, z1, y) { nel(m, [x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]); },
      porand(m, x0, z0, x1, z1, y, u) { nel(m, [x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0], u); },
      silt(m, x, y, z, w, h, a, u) { const c = Math.cos(a) * w / 2, s = -Math.sin(a) * w / 2; sein(m, x - c, z - s, x + c, z + s, y, y + h, u); },
      toru(m, x, y, z, r0, r1, h, n = 8, a0 = 0) { for (let i = 0; i < n; i++) { const a = a0 + i / n * TAU, b = a0 + (i + 1) / n * TAU, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } },
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } B.clear(); }
    };
  };
  const uv = (x, y, w, h) => [[x / 512, 1 - (y + h) / 512], [(x + w) / 512, 1 - (y + h) / 512], [(x + w) / 512, 1 - y / 512], [x / 512, 1 - y / 512]];
  const atlas = (K, joon) => { const m = K.tex(512, 512, g => { const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, t = (x, y, w, q, z, c) => { g.fillStyle = c; g.font = `bold ${z}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, x, y, w); }; F('#fff', 0, 0, 512, 512); joon(g, F, t); }); m.emissive = new T.Color(0xffffff); m.emissiveMap = m.map; m.emissiveIntensity = .12; return m; };
  const mine = (K, t, s = 2.4) => K.G.say(K.G.P, t, s), punkt = (K, n, t) => K.G.add(n, t), heli = (K, n) => K.G.fx?.(n), hiljem = (K, s, f) => K.G.hiljem(s, f);
  const tuba = (K, P, x0, z0, x1, z1, y, h, sm, pm, lm) => {
    K.pind(x0, z0, x1, z1, y); P.porand(pm, x0, z0, x1, z1, y); if (lm != null) P.lagi(lm, x0, z0, x1, z1, y + h);
    P.sein(sm, x0, z0, x1, z0, y, y + h); P.sein(sm, x1, z1, x0, z1, y, y + h); P.sein(sm, x0, z1, x0, z0, y, y + h); P.sein(sm, x1, z0, x1, z1, y, y + h);
    K.takista(x0 - .4, y - 1, z0 - .4, x1 + .4, y + h, z0); K.takista(x0 - .4, y - 1, z1, x1 + .4, y + h, z1 + .4); K.takista(x0 - .4, y - 1, z0, x0, y + h, z1); K.takista(x1, y - 1, z0, x1 + .4, y + h, z1);
  };
  const hulknurk = (K, P, J, y0, y1, sein, seinad = true) => {
    let A = 0; for (let i = 0; i < J.length; i++) { const [x0, z0] = J[i], [x1, z1] = J[(i + 1) % J.length]; A += x0 * z1 - x1 * z0; }
    for (let i = 0; i < J.length; i++) { let a = J[i], b = J[(i + 1) % J.length]; if (A > 0) [a, b] = [b, a]; sein(a, b, Math.hypot(b[0] - a[0], b[1] - a[1]), i); if (seinad) K.kastR((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.atan2(-(b[1] - a[1]), b[0] - a[0]), Math.hypot(b[0] - a[0], b[1] - a[1]) / 2, .2, y0, y1, null); }
  };
  const katus = (P, J, y, m) => { for (const t of T.ShapeUtils.triangulateShape(J.map(p => new T.Vector2(p[0], p[1])), [])) { let [a, b, c] = t.map(i => [J[i][0], y, J[i][1]]); if ((b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]) < 0) [b, c] = [c, b]; P.kolm(m, a, b, c); } };
  const maapind = (K, x, z) => World.ground(...K.linna(x, z)) - K.g.position.y;
  const J = [[-44.4, -48.2], [-41.9, -50.7], [-.8, -50.4], [11.4, -52.8], [11.5, -50.2], [35, -50], [37.2, -47.7], [37.1, -24.4], [53.8, -24.3], [53.6, -18.2], [36.9, -18.3], [36.9, 11.7], [47.8, 11.8], [47.6, 42.4], [35.4, 42.4], [11.7, 43.5], [-.8, 42.2], [-42.1, 43], [-44.9, 40.9]];
  let MT;
  const pildid = K => MT ||= atlas(K, (g, F, t) => {
    F('#ebe7dc', 0, 0, 256, 256); for (let y = 0; y < 256; y += 32) F('#d8d2c4', 0, y, 256, 2); for (let i = 0; i < 4; i++) { F('#c8c2b4', i * 64 + 16, 22, 34, 204); F('#2c3c4a', i * 64 + 22, 28, 22, 192); F('rgba(200,225,255,.3)', i * 64 + 24, 34, 6, 180); F('#c8c2b4', i * 64 + 22, 120, 22, 5); }
    F('#22303a', 256, 0, 256, 256); for (let i = 0; i < 4; i++) { F('#8a949c', 256 + i * 64, 0, 5, 256); F('rgba(200,230,255,.22)', 268 + i * 64, 10, 18, 236); } F('#8a949c', 256, 60, 256, 5);
    F('#e8e4d8', 0, 256, 512, 64); t(256, 290, 490, 'ÜLIKOOLI RAAMATUKOGU', 36, '#33383e');
    F('#f4f2ea', 0, 320, 256, 96); t(128, 344, 240, 'VAIKUS', 34, '#8a2a2a'); t(128, 376, 240, 'sess käib', 24, '#333'); t(128, 402, 240, 'nutmine nurgas', 20, '#333');
    F('#2a4a3a', 256, 320, 256, 64); t(384, 353, 240, 'LUGEMISSAAL', 34, '#fff');
    F('#5a3a2a', 256, 384, 256, 64); t(384, 417, 240, 'KOHVIK', 36, '#ffe0a0');
  });
  const U = { sein: uv(2, 2, 252, 252), klaas: uv(258, 2, 252, 252), silt: uv(0, 256, 512, 64), vaikus: uv(0, 320, 256, 96), lugem: uv(256, 320, 256, 64), kohvik: uv(256, 384, 256, 64) };
  const kere = (K, P, lahe, u) => {
    hulknurk(K, P, J, -3, 16, (a, b, L) => {
      const n = Math.max(1, Math.round(L / (lahe ? 12 : 60))), f = t => [a[0] + (b[0] - a[0]) * t / n, a[1] + (b[1] - a[1]) * t / n], ees = a[1] > 40 && b[1] > 40;
      for (let k = 0; k < n; k++) { const p = f(k), q = f(k + 1); P.sein(0xc4beb0, ...p, ...q, -3, u + .2); P.sein(MT, ...p, ...q, u + .2, u + 4, ees ? U.klaas : U.sein); P.sein(0xd8d2c4, ...p, ...q, u + 4, u + 4.8); P.sein(MT, ...p, ...q, u + 4.8, 14.6, U.sein); P.sein(0xf0ece2, ...p, ...q, 14.6, 16); }
    }, lahe);
    katus(P, J, 15.6, 0x8a8a86);
    for (let x = -36; x < 32; x += lahe ? 7 : 14) for (let z = -42; z < 36; z += lahe ? 8 : 16) P.toru(0xbfe0ee, x, 15.6, z, 1.3, 0, 1, 4, PI / 4);
    P.kast(0xebe7dc, -20, 16, -20, 8, 18, 0);
  };
  Koht({
    id: 'tartu_raamatukogu', nimi: 'ülikooli raamatukogu', x: 117128, z: 114085, a: 5.358, r: 70, kaugus: 450, etak: [720023], takso: [117095, 114130, -2.45],
    valis(K) {
      pildid(K); const u = maapind(K, 23, 45), P = Pliiats(K); kere(K, P, 1, u);
      P.kast(0xf0ece2, 12, u + 4, 42.6, 35, u + 4.7, 49); for (const x of [13, 34]) { P.toru(0xd8d2c4, x, u - 2, 48.4, .3, .3, 6, 8); K.ring(x, 48.4, .35, u - 2, u + 4); }
      P.silt(MT, 23.5, u + 4.8, 49.02, 20, 2.5, 0, U.silt);
      for (let i = 0; i < 3; i++) P.kast(0xb8b4aa, 14 + i * .4, u - 2.5, 43, 33 - i * .4, u - .28 + i * .14, 47.5 - i * .7);
      for (const x of [20.6, 23, 25.4]) P.silt(MT, x, u, 43.45, 2.2, 3.2, 0, U.klaas);
      P.silt(MT, 30, u + 1.2, 43.5, 2.4, .9, 0, U.vaikus);
      const bx = 6, bz = 47, bu = maapind(K, bx, bz); for (let i = 0; i < 5; i++) { P.kast(0x3a3f46, bx + i * .9, bu - .2, bz - .5, bx + i * .9 + .06, bu + .7, bz + .5); } P.kast(0x3a3f46, bx, bu + .66, bz - .04, bx + 3.66, bu + .72, bz + .04); K.takista(bx, bu - 1, bz - .5, bx + 3.7, bu + .9, bz + .5);
      K.asi('jalgratas', bx + .5, bz, 0, { y: bu }); K.asi('jalgratas', bx + 2.3, bz, 0, { y: bu });
      for (const x of [-6, -13]) { const y = maapind(K, x, 46); K.asi('pink', x, 46, 0, { y }); K.iste(x, 46, 0, { h: .45, y }); }
      P.lopp();
      K.uks(23, 43.6, 0, { to: 'fuajee', label: 'Mine raamatukokku', y: u, w: 7 });
      K.inimene({ x: 29, z: 46.5, y: maapind(K, 29, 46.5), a: -.3, nimi: 'suitsupausil tudeng', pose: 'seisab', jutt: ['viies paus tunnis', 'eksam on homme kell kaheksa', 'ma pole raamatut avanud', 'kui küsitakse, olen sees'], look: { age: 21, top: 0x4a6a8a } });
    },
    kauge(K) { pildid(K); const P = Pliiats(K); kere(K, P, 0, 1); P.lopp(); },
    sees: {
      fuajee: { h: 9, valgus: { taevas: 0xffffff, maa: 0x9a9088 }, tee(K) {
        pildid(K); const P = Pliiats(K), o = K.o, u = maapind(K, 23, 45);
        tuba(K, P, 8, 22, 36, 43, u, 9, 0xebe7dc, 0x9a948a, 0xf4f2ec);
        for (let x = 11; x < 34; x += 4.5) for (let z = 25; z < 41; z += 4.5) P.lagi(new T.MeshBasicMaterial({ color: 0xd8f0ff }), x, z, x + 2, z + 2, u + 8.98);
        P.kast(0xd8d2c4, 8, u + 4.2, 22, 36, u + 4.6, 24); P.kast(0x3a3f46, 8, u + 4.6, 23.9, 36, u + 5.5, 24);
        for (let x = 11; x < 34; x += 3) P.kast(0x8a5a32, x, u + 4.6, 22.02, x + 1.6, u + 6.6, 22.2);
        const kx = 22, kz = 32; P.kast(0x3a3632, kx - .03, u + 6, kz - .03, kx + .03, u + 9, kz + .03);
        for (const [r, y, n] of [[1.8, 6, 14], [1.1, 5.4, 10], [.5, 4.8, 6]]) for (let i = 0; i < n; i++) { const a = i / n * TAU; P.toru(new T.MeshBasicMaterial({ color: i % 2 ? 0xfff2c0 : 0xffe490 }), kx + Math.sin(a) * r, u + y, kz + Math.cos(a) * r, .12, .02, .55, 5); }
        for (const x of [21.5, 23, 24.5]) P.kast(0xc4ccd2, x - .7, u, 42.96, x - .6, u + 2.9, 43); P.kast(0xc4ccd2, 20.8, u + 2.9, 42.96, 26, u + 3.05, 43);
        K.uks(23, 43, PI, { to: null, label: 'Mine välja', w: 4, y: u });
        P.silt(MT, 8.03, u + 3.1, 32, 3.2, .8, H2, U.lugem); for (const z of [30.4, 33.5]) P.kast(0x5a3a22, 8, u, z, 8.1, u + 2.9, z + .1); P.kast(0x5a3a22, 8, u + 2.9, 30.4, 8.1, u + 3.05, 33.6);
        K.uks(8, 32, H2, { to: 'lugem', label: 'Mine lugemissaali', w: 2.8, y: u });
        P.kast(0x8a5a32, 29, u, 24.5, 34.5, u + 1.05, 25.6); P.kast(0xd8d2c4, 28.9, u + 1.05, 24.4, 34.6, u + 1.12, 25.7); K.takista(29, u, 24.4, 34.6, u + 1.3, 25.7);
        P.silt(MT, 31.7, u + 2.4, 22.05, 3.6, .9, 0, U.kohvik); P.kast(0x2a2a30, 33.4, u + 1.12, 24.7, 34.2, u + 1.7, 25.3); for (let i = 0; i < 4; i++) P.toru(0xf4f4f0, 29.5 + i * .4, u + 1.12, 25.3, .06, .08, .12, 7);
        K.inimene({ x: 31.5, z: 23.4, y: u, a: 0, nimi: 'kohvitädi', pose: 'seisab', jutt: ['kohv on kange nagu eksam', 'kolmas tass, vaata ette', 'saiakesed said otsa', 'raamatukokku süüa ei vii'], look: { woman: 1, age: 50, top: 0x5a3a2a } });
        K.tegu({ id: 'kohv', x: 30.5, z: 26.6, y: u, label: 'Osta kohvi, 2 €', fn: () => { if (!K.G.maksa(2)) return mine(K, 'nuusutan niisama'); heli(K, 'cash'); heli(K, 'gulp'); K.G.varu.elu?.lahe(10); punkt(K, 15, 'jõid eksamikohvi'); mine(K, 'süda teeb trummi'); } });
        P.kast(0x6a4222, 11, u, 38, 12.2, u + 1.1, 41); K.takista(11, u, 38, 12.2, u + 1.3, 41);
        K.inimene({ x: 10, z: 39.5, y: u, a: H2, nimi: 'raamatukoguhoidja', pose: 'seisab', jutt: ['tsssst', 'viivis on 40 senti päevas', 'see raamat oli 2009 tagasi', 'telefon hääletuks', 'ei, lahendusi me ei laenuta'], look: { woman: 1, age: 64, top: 0x4a5a4a } });
        K.tegu({ id: 'viivis', x: 13.4, z: 39.5, y: u, label: () => o.viivis ? 'Küsi raamatut' : 'Maksa viivis, 3 €', fn: () => { if (o.viivis) return mine(K, K.pick(['kõik on välja laenutatud', 'ainult saksakeelne eksemplar', 'järjekorras 200. kohal'])); if (!K.G.maksa(3)) return mine(K, 'ma toon homme. kindlalt'); o.viivis = 1; heli(K, 'cash'); punkt(K, 40, 'maksid vana võla ära'); } });
        K.asi('nagi', 34.8, 40, -H2, { y: u }); K.asi('nagi', 34.8, 38, -H2, { y: u });
        for (const x of [14, 18]) { K.asi('pink', x, 23, 0, { y: u }); K.iste(x, 23, 0, { h: .45, y: u }); }
        K.asi('lill', 35, 28, 0, { y: u }); K.asi('lill', 9.2, 25, 0, { y: u });
        K.inimene({ x: 18, z: 23.05, y: u, a: 0, nimi: 'magav tudeng', pose: 'istub', jutt: ['nnnh... viis minutit', 'ma ei maga, ma kordan', 'äratage mind juunis'], look: { age: 22 } });
        P.lopp(); K.valgus(kx, u + 5, kz, 0xfff0c0, 16, 22); K.valgus(31, u + 3.5, 27, 0xffe0b0, 6, 9);
      } },
      lugem: { h: 5, valgus: { taevas: 0xfff4e4, maa: 0x7a6a5a }, tee(K) {
        pildid(K); const P = Pliiats(K), o = K.o, u = maapind(K, 23, 45);
        tuba(K, P, -20, 16, 8, 42, u, 5, 0xdcd4c4, 0x6a7a6a, 0xf0ece2);
        for (let x = -16; x < 6; x += 6) for (let z = 20; z < 40; z += 6) P.lagi(new T.MeshBasicMaterial({ color: 0xfff6dc }), x, z, x + 1.6, z + 1.6, u + 4.98);
        for (let x = -17; x < 5; x += 4.6) P.silt(MT, x, u + 1, 41.97, 2.6, 3, PI, U.klaas);
        for (const z of [30.4, 33.5]) P.kast(0x5a3a22, 7.9, u, z, 8, u + 2.9, z + .1); P.kast(0x5a3a22, 7.9, u + 2.9, 30.4, 8, u + 3.05, 33.6);
        K.uks(8, 32, -H2, { to: 'fuajee', label: 'Mine fuajeesse', w: 2.8, y: u });
        P.silt(MT, 7.97, u + 1.6, 27, 3, 1.1, -H2, U.vaikus);
        const VARV = [0xa83a30, 0x2a5a8a, 0x3a7a4a, 0xd8a030, 0x6a3a6a, 0xe8e0d0];
        const riiul = (x0, z, x1, k) => { P.kast(0x6a4a2a, x0, u, z - .03, x1, u + 2.4, z + .03); for (let y = .1; y < 2.4; y += .56) { P.kast(0x8a5a32, x0, u + y - .04, z - .28, x1, u + y, z + .28); for (const s of [-1, 1]) { let x = x0 + .05, i = k + y * 10 | 0; while (x < x1 - .5 && y < 2) { const w = .25 + (i % 4) * .11; P.sein(VARV[(i * 5 + k) % 6], s > 0 ? x : x + w, z + s * .2, s > 0 ? x + w : x, z + s * .2, u + y, u + y + .34 + (i % 3) * .05); x += w + .02; i++; } } } for (const x of [x0, x1 - .06]) P.kast(0x6a4a2a, x, u, z - .3, x + .06, u + 2.4, z + .3); K.takista(x0, u, z - .3, x1, u + 2.4, z + .3); };
        for (let i = 0; i < 4; i++) riiul(-18.8, 18.2 + i * 3, -10.6, i * 3);
        for (const [i, x, z] of [[0, -16, 33], [1, -10, 33], [2, -3, 33], [3, -16, 38], [4, -10, 38], [5, -3, 38], [6, -3, 21], [7, 2.5, 21]]) {
          P.kast(0xa8784a, x - 1.3, u + .72, z - .55, x + 1.3, u + .8, z + .55); for (const dx of [-1.2, 1.12]) for (const dz of [-.45, .4]) P.kast(0x5a3a22, x + dx, u, z + dz, x + dx + .08, u + .72, z + dz + .06); K.takista(x - 1.3, u, z - .55, x + 1.3, u + .85, z + .55);
          P.toru(0x2a5a4a, x, u + 1.05, z, .22, .1, .14, 8); P.toru(0xc8a040, x, u + .8, z, .03, .03, .26, 5);
          for (let j = 0; j < 3 + i % 4; j++) P.kast(VARV[(i + j) % 6], x + .6, u + .8 + j * .09, z - .2, x + 1, u + .88 + j * .09, z + .15);
          P.kast(0xf4f2ea, x - .65, u + .805, z - .15, x - .25, u + .815, z + .2);
          K.asi('tool', x - .5, z - 1.05, 0, { y: u }); K.iste(x - .5, z - 1.05, 0, { h: .45, y: u });
        }
        for (const [x, z, a, n, j, p] of [[-10.5, 34.05, PI, 'nutune tudeng', ['ma ei tea ühtegi vastust', 'miks ma üldse juurasse läksin', 'kas sul konspekti on'], 'istub'], [-3.5, 39.05, PI, 'markeriga tudeng', ['terve leht on kollane', 'alla joonin kõik, igaks juhuks', 'ära hinga nii valjult'], 'istub'], [-17.5, 19.7, .3, 'riiulite vahel peituja', ['tsst, õppejõud on siin', 'ma pole siin kunagi käinud', 'ütle, et ma läksin koju'], 'seisab'], [-12, 25.8, -1.2, 'energiajoogiga tudeng', ['olen üleval teisipäevast', 'näen juba värve', 'üks peatükk veel, kaksteist'], 'joob']]) K.inimene({ x, z, y: u, a, nimi: n, jutt: j, pose: p, look: { age: 22 } });
        K.inimene({ x: 2.5, z: 21, y: u - .05, a: PI, nimi: 'laua all tudeng', pose: 'magab', jutt: ['siit ei leia mind keegi', 'eksam on eile v', 'pane tool ette tagasi'], look: { age: 23 } });
        K.tegu({ id: 'opi', x: -16, z: 31, y: u, label: 'Õpi eksamiks', fn: () => { const n = o.opi = (o.opi || 0) + 1; heli(K, 'clank'); mine(K, ['lugesin ühe lause', 'sama lause uuesti', 'mis keeles see on', 'ma tean nüüd kõike, v mitte'][(n - 1) % 4], 3); if (n == 4) punkt(K, 90, 'õppisid terve peatüki'); else punkt(K, 5, 'pingutasid natuke'); } });
        K.tegu({ id: 'peida', x: -18, z: 25.8, y: u, label: 'Peitu riiulite vahele', fn: () => { mine(K, K.pick(['keegi ei näe mind', 'tolm läheb ninna', 'siin ma elan nüüd'])); if (!o.peida) { o.peida = 1; punkt(K, 25, 'peitsid ennast eksami eest'); } } });
        K.tegu({ id: 'raamat', x: -9.4, z: 23, y: u, label: 'Võta suvaline raamat', fn: () => { heli(K, 'hit'); mine(K, K.pick(['"Sigade pidamine", 1954', '"Kuidas mitte läbi kukkuda"', 'vahel oli kuivanud viiner', 'keegi on siia vuntsid joonistanud', 'telefoninumber servas, ei helista']), 3); punkt(K, 8, 'lappasid raamatut'); } });
        K.tegu({ id: 'karju', x: 4, z: 28, y: u, label: 'Karju AHHH', fn: () => { mine(K, 'AHHHHH'); K.G.toast('TSSSSSSST!'); heli(K, 'cheer'); if (!o.karje) { o.karje = 1; punkt(K, 20, 'said kogu saalilt pahase pilgu'); } } });
        P.lopp(); K.valgus(-12, u + 4.2, 28, 0xfff0d8, 12, 20); K.valgus(0, u + 4.2, 36, 0xfff0d8, 12, 20); K.valgus(0, u + 4.2, 22, 0xfff0d8, 8, 14);
      } }
    }, tapp: []
  });
}
