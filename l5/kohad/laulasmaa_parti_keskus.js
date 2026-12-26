// Arvo Pärdi keskus (2018, Laulasmaa): a low winding house among pines, glass and thin white posts under a folding grey zinc roof, a courtyard with a small concrete chapel, a slim spiral tower; inside the hall of the café, the library, the oak concert hall and the top of the tower. Frame: +z south, the middle of the house.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const VALGE = 0xf1efe8, TSINK = 0x8a9298, SERV = 0xb8bec2, KLAAS = 0x34505c, BETOON = 0xbdbab2, TAMM = 0xc79a62, TAMM2 = 0xb48852, TUME = 0x2e2a28, PAE = 0xa8a49a;
  const OUT = [[27.4, -3.2], [41.6, 22.8], [29.3, 36.2], [18.4, 30.6], [20, 17.7], [10.9, 13.9], [4.4, 20.6], [.5, 18.8], [-12.2, 33.6], [-33.9, 23.2], [-30.1, -3.4], [-16.8, -5.6], [12.9, -36.8], [30.3, -28.5]];
  const HOOV = [[-19.6, 12.1], [-16.9, 13.4], [-14.3, 12.8], [-8, 11.8], [-4.1, 15.1], [-1.4, 12.2], [-3.2, 8.3], [-7.3, 9.3], [-6.8, 5.1], [-12.9, 2.2], [-17.6, 7.2], [-19.2, 9.2]];
  const TX = -17, TZ = -14, TY = 26;
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = []); q.push(...a, ...b, ...c); };
    const nel = (m, a, b, c, d) => { kolm(m, a, b, c); kolm(m, a, c, d); };
    return {
      kolm, nel,
      kast(m, x0, y0, z0, x1, y1, z1) { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      toru(m, x, y, z, r0, r1, h, n = 8, a0 = 0) { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } },
      lopp() { for (const [m, p] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); K.mesh(g, m); } }
    };
  };
  // a closed outline with its corners rounded off (k points a side)
  const pehme = (l, k) => { const o = [], n = l.length; for (let i = 0; i < n; i++) { const [a, b, c, d] = [-1, 0, 1, 2].map(j => l[(i + j + n) % n]); for (let s = 0; s < k; s++) { const t = s / k, f = j => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t); o.push([f(0) * .5 + (b[0] + (c[0] - b[0]) * t) * .5, f(1) * .5 + (b[1] + (c[1] - b[1]) * t) * .5]); } } return o; };
  const lagi = (x, z) => 5 + Math.sin(x * .11 + 1) * .9 + Math.cos(z * .13) * .7;
  // walls of a ring: n faces out (s = 1) or into the ring (s = -1)
  const ring = (P, l, s, lahe) => {
    for (let i = 0; i < l.length; i++) {
      let [ax, az] = l[i], [bx, bz] = l[(i + 1) % l.length]; const L = Math.hypot(bx - ax, bz - az); if (L < .05) continue;
      const nx = (bz - az) / L * s, nz = -(bx - ax) / L * s, sise = (q, y0, y1, m, d = 0) => { const p = (t, y) => [ax + (bx - ax) * t + nx * d, y, az + (bz - az) * t + nz * d]; s > 0 ? P.nel(m, p(q[1], y0), p(q[0], y0), p(q[0], y1), p(q[1], y1)) : P.nel(m, p(q[0], y0), p(q[1], y0), p(q[1], y1), p(q[0], y1)); };
      const ha = lagi(ax, az), hb = lagi(bx, bz), h = Math.min(ha, hb) - .5, klaas = i % 8 < 5;
      sise([0, 1], -2.5, .25, BETOON);
      sise([0, 1], .25, h, klaas ? KLAAS : VALGE);
      // the thick folded edge of the roof
      { const d = .9, A = [ax + nx * d, az + nz * d], Bp = [bx + nx * d, bz + nz * d], p = (q, y) => [q[0], y, q[1]];
        s > 0 ? P.nel(SERV, p(Bp, hb - .55), p(A, ha - .55), p(A, ha), p(Bp, hb)) : P.nel(SERV, p(A, ha - .55), p(Bp, hb - .55), p(Bp, hb), p(A, ha));
        s > 0 ? P.nel(VALGE, p([ax, az], ha - .55), p(A, ha - .55), p(Bp, hb - .55), p([bx, bz], hb - .55)) : P.nel(VALGE, p(A, ha - .55), p([ax, az], ha - .55), p([bx, bz], hb - .55), p(Bp, hb - .55));
        s > 0 ? P.nel(TSINK, p(A, ha), p([ax, az], ha), p([bx, bz], hb), p(Bp, hb)) : P.nel(TSINK, p([ax, az], ha), p(A, ha), p(Bp, hb), p([bx, bz], hb)); }
      if (!lahe) continue;
      if (klaas) { sise([0, 1], 1.1, 1.18, SERV, .02); sise([0, .05], .25, h, SERV, .03); }
      for (let t = .25; t < L; t += 1.7) P.toru(VALGE, ax + (bx - ax) * t / L + nx * .65, -.4, az + (bz - az) * t / L + nz * .65, .07, .07, lagi(ax, az) - .1, 5);
    }
  };
  const katus = (P, o, h) => {
    const V = l => l.map(p => new T.Vector2(p[0], p[1])), a = V(o), b = V(h), tri = T.ShapeUtils.triangulateShape(a, [b]), all = a.concat(b);
    tri.forEach((f, i) => { let [p, q, r] = f.map(i => all[i]); if ((q.x - p.x) * (r.y - p.y) - (q.y - p.y) * (r.x - p.x) > 0) [q, r] = [r, q]; P.kolm([TSINK, 0x7f878d, 0x969ea4][i % 3], ...[p, q, r].map(v => [v.x, lagi(v.x, v.y), v.y])); });
  };
  const torn = (P, lahe) => {
    for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; P.toru(SERV, TX + Math.sin(a) * 2.6, -.5, TZ + Math.cos(a) * 2.6, .09, .09, TY + 3.2, 5); }
    P.toru(SERV, TX, -.5, TZ, .3, .3, TY + .5, 8);
    const n = lahe ? 96 : 24, tous = TY / n;
    for (let i = 0; i < n; i++) {
      const a = i * (PI * 2 / (lahe ? 20 : 8)), b = a + PI * 2 / (lahe ? 20 : 8), y = i * tous, q = (r, t, k) => [TX + Math.sin(t) * r, y + k, TZ + Math.cos(t) * r];
      P.nel(TSINK, q(.3, a, 0), q(2.3, a, 0), q(2.3, b, tous), q(.3, b, tous)); P.nel(TSINK, q(.3, b, tous), q(2.3, b, tous), q(2.3, a, 0), q(.3, a, 0));
      P.nel(VALGE, q(2.35, a, .1), q(2.35, b, tous + .1), q(2.35, b, tous + 1), q(2.35, a, 1)); P.nel(VALGE, q(2.35, b, tous + .1), q(2.35, a, .1), q(2.35, a, 1), q(2.35, b, tous + 1));
    }
    P.toru(SERV, TX, TY - .3, TZ, 3, 3, .3, 12); P.toru(TSINK, TX, TY + 2.7, TZ, 3.2, .3, .7, 12);
  };
  const kabel = (P, x, z) => {
    P.toru(BETOON, x, -.3, z, 2.3, 2.3, 4, 10); P.toru(BETOON, x, 3.7, z, 2.3, 1.6, .7, 10); P.toru(BETOON, x, 4.4, z, 1.5, .4, 1, 10);
    P.kast(TUME, x - .5, 0, z + 2.15, x + .5, 2.2, z + 2.34); P.kast(0xc9a03a, x - .05, 5.4, z - .05, x + .05, 6.3, z + .05); P.kast(0xc9a03a, x - .28, 5.92, z - .04, x + .28, 6.02, z + .04); P.kast(0xc9a03a, x - .18, 6.12, z - .04, x + .18, 6.2, z + .04);
  };
  const G = K => K.G, heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .7), hiljem = (K, s, f) => K.G?.hiljem?.(s, f);
  const ytle = (K, who, t, s = 2.4) => K.G?.say?.(who || K.G.P, t, s);
  const kord = (K, key, p, t) => { if (!K.o[key]) { K.o[key] = 1; K.G?.add?.(p, t); } };
  const jargmine = (K, key, l) => l[(K.o[key] = (K.o[key] || 0) + 1, K.o[key] - 1) % l.length];
  const joo = (K, k, n, col) => { const g = K.G; if (!g) return; g.item ||= {}; g.item[k] ||= { n, joob: 0, make: () => { const o = new g.T.Group(); g.mesh(new g.T.CylinderGeometry(.06, .045, .11, 8), g.mat(col), 0, .04, 0, o); return o; } }; if (g.drink) g.drink(k); else g.fx?.('gulp'); };
  // a room: walls looking in, oak floor, ceiling; glass: the sides of z1 and x1 that are windows on the pines
  const tuba = (K, P, x0, z0, x1, z1, h, sein, p1, p2, lm, klaas = []) => {
    [[x0, z0, x1, z0], [x1, z0, x1, z1], [x1, z1, x0, z1], [x0, z1, x0, z0]].forEach(([ax, az, bx, bz], i) => {
      const k = klaas.includes(i), L = Math.hypot(bx - ax, bz - az), ux = (bx - ax) / L, uz = (bz - az) / L, nx = -uz, nz = ux;
      const sm = (t0, t1, y0, y1, m, d = 0) => { const p = (t, y) => [ax + ux * t + nx * d, y, az + uz * t + nz * d]; P.nel(m, p(t0, y0), p(t1, y0), p(t1, y1), p(t0, y1)); };
      sm(0, L, 0, h, k ? 0xa9c8cc : sein);
      if (!k) return;
      for (let t = 0; t < L; t += 2.2) { sm(t + .3, t + 1.1, 0, 1.2 + (t * 7 % 3) * .5, 0x3d5a3a, .01); sm(t + .62, t + .76, 0, h * .8, 0x7a4a34, .012); sm(t + .2, t + 1.2, h * .55, h * .82, 0x2f4a34, .014); }
      for (let t = .5; t < L; t += 1.1) sm(t, t + .09, 0, h, VALGE, .05);
    });
    for (let i = 0, x = x0; x < x1 - .01; i++, x += .8) P.nel(i % 2 ? p1 : p2, [x, 0, z1], [Math.min(x1, x + .8), 0, z1], [Math.min(x1, x + .8), 0, z0], [x, 0, z0]);
    P.nel(lm, [x0, h, z0], [x1, h, z0], [x1, h, z1], [x0, h, z1]);
    K.pind(x0, z0, x1, z1, 0);
    K.takista(x0 - .4, -1, z0 - .4, x1 + .4, h, z0); K.takista(x0 - .4, -1, z1, x1 + .4, h, z1 + .4); K.takista(x0 - .4, -1, z0, x0, h, z1); K.takista(x1, -1, z0, x1 + .4, h, z1);
  };
  const uks = (K, P, x, z, a, to, label) => { const c = Math.cos(a), s = Math.sin(a), q = (u, y, d) => [x + u * c + d * s, y, z - u * s + d * c]; for (const [w, h, m, d] of [[1.8, 2.75, TUME, .07], [1.5, 2.6, TAMM2, .09]]) P.nel(m, q(-w / 2, 0, d), q(w / 2, 0, d), q(w / 2, h, d), q(-w / 2, h, d)); P.nel(0xd8d8d8, q(.45, 1.05, .11), q(.55, 1.05, .11), q(.55, 1.35, .11), q(.45, 1.35, .11)); K.uks(x, z, a, { to, label, w: 1.4 }); };
  const klaver = (K, P, x, z) => { const MU = 0x17171b; P.kast(MU, x - 1.1, .75, z - .8, x + 1.1, 1.05, z + .7); P.kast(MU, x - 1.1, .75, z - 1.6, x - .1, 1.05, z - .8); P.kast(0xf4f0e4, x - 1, .92, z + .7, x + 1, .97, z + .95); for (let i = 0; i < 9; i++) P.kast(MU, x - .9 + i * .21, .97, z + .7, x - .82 + i * .21, 1, z + .85); for (const [u, v] of [[-.95, .55], [.95, .55], [-.9, -1.4]]) P.toru(MU, x + u, 0, z + v, .06, .09, .75, 6); P.kast(TUME, x - .4, .42, z + 1.25, x + .4, .52, z + 1.65); for (const u of [-.34, .28]) P.kast(TUME, x + u, 0, z + 1.4, x + u + .06, .42, z + 1.5); K.takista(x - 1.1, 0, z - 1.6, x + 1.1, 1.1, z + .95); };

  Koht({
    id: 'laulasmaa_parti_keskus', nimi: 'Arvo Pärdi keskus', x: -28783, z: 4996, a: 0, r: 46, kaugus: 450, etak: [7530378, 7530380, 7530428], takso: [-28821.8, 5087.6, 2.74],
    valis(K) {
      const P = Pliiats(K), o = pehme(OUT, 4), h = pehme(HOOV, 2);
      ring(P, o, 1, 1); ring(P, h, 1, 1); katus(P, o, h); torn(P, 1); kabel(P, -11, 8);
      // collisions: the wall in short pieces
      for (const [l, w] of [[o, .5], [h, .3]]) for (let i = 0; i < l.length; i++) { const [ax, az] = l[i], [bx, bz] = l[(i + 1) % l.length], n = Math.ceil(Math.hypot(bx - ax, bz - az) / .8); for (let j = 0; j <= n; j++) K.ring(ax + (bx - ax) * j / Math.max(1, n), az + (bz - az) * j / Math.max(1, n), w, -3, 6); }
      K.ring(TX, TZ, 2.7, -3, TY); K.ring(-11, 8, 2.35, -3, 5);
      // entrance: a porch of white posts, glass doors
      const ex = 15.45, ez = 15.8, ea = -.396, c = Math.cos(ea), s = Math.sin(ea), at = (u, d) => [ex + u * c + d * s, ez - u * s + d * c], seinake = (u0, u1, y0, y1, m, d) => { const [ax, az] = at(u0, d), [bx, bz] = at(u1, d); P.nel(m, [ax, y0, az], [bx, y0, bz], [bx, y1, bz], [ax, y1, az]); };
      seinake(-1.5, 1.5, 0, 3, VALGE, .65); seinake(-1.2, -.04, 0, 2.6, 0x21363f, .69); seinake(.04, 1.2, 0, 2.6, 0x21363f, .69); for (const u of [-.14, .08]) seinake(u, u + .06, 1, 1.4, 0xd8d8d8, .72);
      { const [x, z] = at(0, 1.3); K.pind(x - 1.4, z - 1.2, x + 1.4, z + 1.2, .06); K.uks(x - s * .2, z - c * .2, ea, { to: 'fuajee', label: 'Astu keskusesse', w: 2 }); }
      // paths, the sign by the path, the tower door
      { const l = [[12, 22], [12, 31], [11, 40], [7, 50]]; for (let i = 0; i + 1 < l.length; i++) { const [ax, az] = l[i], [bx, bz] = l[i + 1], maa = (x, z) => (K.G?.W?.ground ? K.G.W.ground(...K.linna(x, z)) - K.g.position.y : 0) + .06; P.nel(PAE, [ax - 1.2, maa(ax - 1.2, az), az], [bx - 1.2, maa(bx - 1.2, bz), bz], [bx + 1.2, maa(bx + 1.2, bz), bz], [ax + 1.2, maa(ax + 1.2, az), az]); P.nel(PAE, [ax + 1.2, maa(ax + 1.2, az), az], [bx + 1.2, maa(bx + 1.2, bz), bz], [bx - 1.2, maa(bx - 1.2, bz), bz], [ax - 1.2, maa(ax - 1.2, az), az]); } }
      P.lopp();
      { const t = K.silt('ARVO PÄRDI KESKUS', 3.4, .6, { bg: '#f1efe8', fg: '#2e2a28' }); t.position.set(15.6, 1.1, 27); t.rotation.y = -H2; K.g.add(t); K.box(15.62, -.5, 25.5, 15.75, .85, 25.65, K.mat(TSINK)); K.box(15.62, -.5, 28.35, 15.75, .85, 28.5, K.mat(TSINK)); }
      const aednik = K.inimene({ x: 9, z: 26, a: .5, nimi: 'aednik Ilme', pose: 'seisab', jutt: ['siin räägitakse vaikselt', 'ukse juures on kohvik', 'torn on metsast kõrgem', 'ühtegi mändi ei võetud niisama maha', 'kuula, meri on seal'], look: { top: 0x47603a, hair: 0xc8c8c8, age: 59, female: 1 } });
      K.uks(TX, TZ - 2.75, PI, { to: 'torn', label: 'Mine torni', w: 1.6, y: 0 });
      K.tegu({ id: 'kabel', x: -11, z: 11.4, r: 1.8, label: 'Seisa vaikselt', fn() { ytle(K, null, '...', 3); heli(K, 'kell'); kord(K, 'kab', 80, 'seisid kabeli juures vaikselt'); } });
      // a door through the wing into the courtyard, where the chapel is
      { const maa = (x, z) => K.G?.W?.ground ? K.G.W.ground(...K.linna(x, z)) - K.g.position.y : 0;
        for (const [id, x, z, a, tx, tz, ta, label] of [['hoovi', -3.78, 24.34, .95, -9.75, 10.8, -2.7, 'Mine hoovi'], ['hoovist', -9.6, 11.99, -3.02, -2.8, 25.05, .95, 'Mine hoovist välja']]) {
          const c = Math.cos(a), s = Math.sin(a), y0 = maa(x, z), D = new T.Group(); D.position.set(x, y0, z); D.rotation.y = a;
          for (const [w, h, m, d] of [[1.8, 2.75, TUME, .1], [1.5, 2.6, TAMM2, .13], [.1, .3, 0xd8d8d8, .16]]) { const q = K.mesh(new T.PlaneGeometry(w, h), K.mat(m), m == 0xd8d8d8 ? .5 : 0, m == 0xd8d8d8 ? 1.2 : h / 2, d, D); q.castShadow = false; } K.g.add(D);
          K.tegu({ id, x: x + s * 1.1, z: z + c * 1.1, y: maa(x + s * 1.1, z + c * 1.1), r: 1.4, label, fn() { const g = K.G, [X, Z] = K.linna(tx, tz); g.P.p.set(X, K.g.position.y + maa(tx, tz) + .1, Z); g.P.v.set(0, 0, 0); g.P.face = g.cv.yaw = ta; heli(K, 'kolks'); } }); } }
      K.tegu({ id: 'manni', x: 6, z: 40, r: 3, label: 'Kuula metsa', fn() { heli(K, 'tihane'); ytle(K, null, jargmine(K, 'me', ['ainult männid ja mina', 'tihane hoiab rütmi', 'isegi Torja jääks vait'])); kord(K, 'met', 40, 'kuulasid metsa'); } });
    },
    kauge(K) { const P = Pliiats(K); ring(P, OUT, 1, 0); ring(P, HOOV, 1, 0); torn(P, 0); P.lopp(); },
    sees: {
      fuajee: { h: 4.2, valgus: { taevas: 0xffffff, maa: 0x9a8a72 }, tee(K) {
        const P = Pliiats(K);
        tuba(K, P, -2, -6, 17, 12, 4.2, VALGE, TAMM, TAMM2, 0xf8f6f0, [1]);
        for (const [x, z] of [[2, 3], [12, -1], [7, 7]]) { P.toru(VALGE, x, 0, z, .14, .14, 4.2, 8); K.ring(x, z, .16, 0, 4); }
        uks(K, P, 13, 12, PI, null, 'Mine välja');
        uks(K, P, 1, -6, 0, 'raamatud', 'Mine raamatukokku');
        uks(K, P, -2, 4, H2, 'saal', 'Mine saali');
        // café counter
        P.kast(TAMM2, 9, 0, -4.6, 13.5, 1.05, -3.8); P.kast(TUME, 8.9, 1.05, -4.7, 13.6, 1.11, -3.7); P.kast(0xc8ced2, 12.3, 1.11, -4.5, 13, 1.55, -4); for (let i = 0; i < 5; i++) P.toru(0xfaf7ee, 9.4 + i * .35, 1.11, -4.1, .05, .06, .09, 7); P.toru(0xc8903a, 11.6, 1.11, -4.2, .22, .18, .1, 9); K.takista(8.9, 0, -4.7, 13.6, 1.2, -3.7);
        for (const x of [4, 8.5]) { P.toru(TUME, x, 0, 1.6, .05, .05, .72, 6); P.toru(VALGE, x, .72, 1.6, .55, .55, .05, 12); K.ring(x, 1.6, .55, 0, .8); for (const k of [-1, 1]) { K.asi('tool', x + k * .95, 1.6, -k * H2, { col: 0x8a8a84 }); K.iste(x + k * .95, 1.6, -k * H2, { h: .48 }); } }
        P.lopp(); K.valgus(5, 3.6, 2, 0xfff4dc, 8, 18); K.valgus(12, 3.2, -2, 0xfff4dc, 5, 10);
        const barista = K.inimene({ x: 11, z: -5.3, a: 0, nimi: 'kohviku Maarja', pose: 'seisab', jutt: ['tee on männikasvust', 'kook on eilne, aga väärikas', 'saal on vasakul', 'siin ei karjuta, isegi arvet'], look: { top: 0x2a2a2e, hair: 0xa8702e, age: 29, female: 1 } });
        K.inimene({ x: -.8, z: 9, a: 2.2, nimi: 'külastaja Peeter', pose: 'seisab', jutt: ['tulin tunniks, olen kolm', 'vaata neid mände', 'ma ei julge köhida'], look: { top: 0x6a5a4a, hair: 0x9a9a9a, glasses: 1, age: 64 } });
        K.tegu({ id: 'tee', x: 10, z: -3, r: 1.3, label: 'Joo teed 3 €', fn() { if (!G(K)?.maksa?.(3)) return ytle(K, barista, 'siis vaata niisama'); joo(K, 'part_tee', 'tass teed', 0xe8e2d0); G(K)?.varu?.elu?.lahe?.(15); ytle(K, barista, jargmine(K, 't', ['puhu enne', 'rahu tuleb tassist', 'tass on laenuks'])); kord(K, 'tee1', 60, 'jõid rahulikult teed'); } });
        K.tegu({ id: 'kook', x: 12, z: -3, r: 1.3, label: 'Söö kooki 4 €', fn() { if (!G(K)?.maksa?.(4)) return ytle(K, barista, 'kook ootab palgapäeva'); G(K)?.fx?.('gulp'); ytle(K, null, jargmine(K, 'kk', ['väga hea kook', 'puru läks särgile'])); kord(K, 'kook1', 40, 'sõid keskuses kooki'); } });
        K.tegu({ id: 'aken', x: 15.8, z: 3, r: 1.5, label: 'Vaata männikut', fn() { ytle(K, null, jargmine(K, 'ak', ['puud on toas peaaegu', 'orav vaatab vastu', 'nii roheline, pea ei valuta'])); G(K)?.varu?.elu?.lahe?.(5); } });
      } },
      raamatud: { h: 4, valgus: { taevas: 0xfff8ea, maa: 0x8a7458 }, tee(K) {
        const P = Pliiats(K);
        tuba(K, P, -3, -28, 14, -12, 4, VALGE, TAMM, TAMM2, TAMM, [1]);
        uks(K, P, 1, -12, PI, 'fuajee', 'Mine fuajeesse');
        const V = [0x8a3a30, 0x2e4a6a, 0x3f5a3a, 0xc8b078, 0x3a3a42, 0xe8e0cc];
        const riiul = (x0, z0, x1) => { P.kast(TAMM2, x0, 0, z0 - .2, x1, 2.4, z0 + .2); for (let j = 0; j < 4; j++) for (const s of [-1, 1]) { let x = x0 + .15, i = j * 5 + (s > 0 ? 2 : 0); while (x < x1 - .3) { const w = .14 + (i * 7 % 5) * .04, h = .32 + (i * 3 % 4) * .04, z = z0 + s * .21; const q = [[x, .2 + j * .55, z], [x + w - .02, .2 + j * .55, z], [x + w - .02, .2 + j * .55 + h, z], [x, .2 + j * .55 + h, z]]; s > 0 ? P.nel(V[i % 6], ...q) : P.nel(V[i % 6], q[1], q[0], q[3], q[2]); x += w; i++; } } K.takista(x0, 0, z0 - .25, x1, 2.4, z0 + .25); };
        riiul(-2.9, -24, 4); riiul(-2.9, -19.5, 4); riiul(5.8, -26.6, 13);
        P.kast(TAMM2, 6.5, .72, -18.5, 10.5, .8, -17); for (const x of [6.6, 10.3]) P.kast(TAMM2, x, 0, -18.4, x + .1, .72, -17.1); for (const x of [7.3, 9.6]) { P.kast(0xf4f0e4, x - .3, .8, -17.9, x + .3, .83, -17.45); P.toru(TUME, x + .4, .8, -18.1, .09, .09, .05, 8); } K.takista(6.5, 0, -18.5, 10.5, .85, -17);
        for (const x of [7.3, 9.6]) { K.asi('tool', x, -16.4, PI, { col: 0x8a8a84 }); K.iste(x, -16.4, PI, { h: .48 }); }
        P.lopp(); K.valgus(2, 3.4, -20, 0xfff0d8, 8, 16); K.valgus(9, 3, -18, 0xfff0d8, 6, 12);
        const hoidja = K.inimene({ x: 12, z: -22, a: -H2, nimi: 'raamatukogu Tiiu', pose: 'seisab', jutt: ['noodid on kõik olemas', 'sosinal palun', 'kõrvaklapid on laual', 'võta raamat ja istu maha'], look: { top: 0x3a4a5a, hair: 0xd8d8d8, glasses: 1, age: 57, female: 1 } });
        K.tegu({ id: 'klapid', x: 7.3, z: -16.2, r: 1, label: 'Kuula muusikat', fn() { heli(K, 'klaver'); hiljem(K, 3, () => heli(K, 'klaver')); ytle(K, null, '...', 3); hiljem(K, 4, () => ytle(K, null, jargmine(K, 'kp', ['kananahk', 'ma ei joo täna... vist', 'nii vähe noote, nii palju mõtteid']))); G(K)?.varu?.elu?.lahe?.(25); kord(K, 'kp1', 120, 'kuulasid muusikat lõpuni'); } });
        K.tegu({ id: 'noot', x: 4.9, z: -21.7, r: 1.4, label: 'Sirvi noote', fn() { heli(K, 'sammud'); ytle(K, null, jargmine(K, 'no', ['täpid ja jooned', 'siin on pause rohkem kui noote', 'Torja hoiab tagurpidi'])); kord(K, 'no1', 40, 'sirvisid noote'); } });
        K.tegu({ id: 'sosin', x: 11.4, z: -22, r: 1.2, label: 'Küsi sosinal', fn() { ytle(K, null, 'kus vets on v', 1.8); hiljem(K, 2, () => ytle(K, hoidja, 'ssst. vasakul')); } });
      } },
      saal: { h: 6, valgus: { taevas: 0xffefd4, maa: 0x8a6a48 }, tee(K) {
        const P = Pliiats(K), o = K.o;
        tuba(K, P, -30, -2, -14, 20, 6, TAMM, TAMM2, 0xa87c48, 0x6a5a48);
        for (let z = -1; z < 20; z += 1.4) { P.kast(TAMM2, -30, 0, z, -29.8, 5.6, z + .5); P.kast(TAMM2, -14.2, 0, z, -14, 5.6, z + .5); }
        for (let i = 0; i < 6; i++) P.kast(i % 2 ? TAMM : 0xd8b078, -28.5, 5.3 - (i % 2) * .25, 1 + i * 3, -15.5, 5.5 - (i % 2) * .25, 3 + i * 3);
        uks(K, P, -14, 12, -H2, 'fuajee', 'Mine fuajeesse');
        klaver(K, P, -22, 2.4);
        for (let j = 0; j < 5; j++) for (const x of [-27, -25.8, -24.6, -23.4, -20.6, -19.4, -18.2, -17]) { const z = 8 + j * 1.7; P.kast(0x8a8a84, x - .26, .42, z - .25, x + .26, .48, z + .25); P.kast(0x8a8a84, x - .26, .48, z + .2, x + .26, .95, z + .26); P.kast(TUME, x - .22, 0, z - .02, x + .22, .42, z + .02); }
        for (let j = 0; j < 5; j++) for (const [a, b] of [[-27.3, -23.1], [-20.9, -16.7]]) K.takista(a, 0, 7.8 + j * 1.7, b, .9, 8.3 + j * 1.7);
        for (const x of [-23.4, -20.6]) K.iste(x, 8, PI, { h: .48 });
        P.lopp(); K.valgus(-22, 5, 3, 0xffe8c0, 10, 18); K.valgus(-22, 4.6, 13, 0xffe8c0, 7, 16);
        const haal = K.inimene({ x: -18.5, z: 3, a: -.8, nimi: 'häälestaja Ott', pose: 'seisab', jutt: ['150 kohta, kõik kuulevad', 'tamm teeb heli soojaks', 'ära klaverile klaasi pane', 'üks noot korraga'], look: { top: 0x3a3a34, hair: 0x5a4030, age: 41 } });
        K.tegu({ id: 'noot1', x: -22, z: 5, r: 1.2, label: 'Mängi üks noot', fn() { heli(K, 'klaver'); ytle(K, null, '...', 2.5); hiljem(K, 2.8, () => ytle(K, haal, jargmine(K, 'n1', ['ilus. ära teist riku', 'see jäi õhku', 'pool teosest tehtud']))); kord(K, 'n11', 80, 'mängisid saalis ühe noodi'); } });
        K.tegu({ id: 'vaikus', x: -23.4, z: 8, r: 1.3, label: 'Kuula vaikust', fn() { const n = o.vai = (o.vai || 0) + 1; hiljem(K, 2, () => ytle(K, null, '...', 2)); hiljem(K, 5, () => { if (n == o.vai) { ytle(K, null, jargmine(K, 'vv', ['kuulsin oma südant', 'kõht korises kõvasti', 'see oli ilus'])); G(K)?.varu?.elu?.lahe?.(30); kord(K, 'vai1', 100, 'pidasid vaikuse vastu'); } }); } });
      } },
      torn: { valis: true, auk: false, h: 3, tee(K) {
        const P = Pliiats(K), Y = TY;
        P.toru(TAMM2, TX, Y - .05, TZ, 2.8, 2.8, .05, 12);
        K.pind(TX - 2.4, TZ - 2.4, TX + 2.4, TZ + 2.4, Y);
        for (let i = 0; i < 16; i++) { const a = i / 16 * PI * 2, b = (i + 1) / 16 * PI * 2, x = TX + Math.sin(a) * 2.75, z = TZ + Math.cos(a) * 2.75, x1 = TX + Math.sin(b) * 2.75, z1 = TZ + Math.cos(b) * 2.75; P.toru(VALGE, x, Y, z, .04, .04, 1.1, 4); for (const q of [[[x, z], [x1, z1]], [[x1, z1], [x, z]]]) P.nel(SERV, [q[0][0], Y + 1.05, q[0][1]], [q[1][0], Y + 1.05, q[1][1]], [q[1][0], Y + 1.15, q[1][1]], [q[0][0], Y + 1.15, q[0][1]]); K.ring((x + x1) / 2, (z + z1) / 2, .55, Y, Y + 1.2); }
        P.lopp();
        K.uks(TX, TZ - 2.2, 0, { to: null, label: 'Mine alla', w: 1.2, y: Y });
        K.inimene({ x: TX + 1.6, z: TZ + .6, y: Y, a: .9, nimi: 'kajavaatleja Ants', pose: 'seisab', jutt: ['meri on seal, männid siin', 'tuul laulab ise', 'alla on kergem', 'siit näeb su Opelit... vist'], look: { top: 0x4a5a6a, hair: 0xd0d0d0, age: 68 } });
        K.tegu({ id: 'vaade', x: TX, z: TZ + 1.6, y: Y, r: 1.4, label: 'Vaata merele', fn() { heli(K, 'kajakas'); ytle(K, null, jargmine(K, 'va', ['meri. päris meri', 'ainult puud ja vesi', 'siin jääks vait igaüks'])); kord(K, 'va1', 100, 'käisid keskuse tornis'); } });
        K.tegu({ id: 'huua', x: TX - 1.4, z: TZ, y: Y, r: 1.3, label: 'Hüüa alla', fn() { ytle(K, null, 'HALLOO', 1.6); hiljem(K, 1.8, () => G(K)?.toast?.('alt kostab: ssst')); } });
      } }
    }, tapp: []
  });
}
