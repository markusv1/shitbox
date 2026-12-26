// Kallaste fishing harbour on lake Peipsi: quay, two wooden piers with small boats, net racks, fish crates and a smoke shed one can enter. Frame: the quay edge, +z inland, water at -z.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    return {
      kolm, nel,
      kast(m, x0, y0, z0, x1, y1, z1) { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      toru(m, x, y, z, r0, r1, h, n = 8, a0 = 0) { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } },
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } B.clear(); }
    };
  };
  const sein = (P, m, x0, z0, x1, z1, y0, y1) => { const w = Math.hypot(x1 - x0, z1 - z0) / 4; P.nel(m, [x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0], [[0, y0 / 4], [w, y0 / 4], [w, y1 / 4], [0, y1 / 4]]); };
  const karp = (P, m, x0, z0, x1, z1, y0, y1, kate = m) => { sein(P, m, x0, z1, x1, z1, y0, y1); sein(P, m, x1, z0, x0, z0, y0, y1); sein(P, m, x1, z1, x1, z0, y0, y1); sein(P, m, x0, z0, x0, z1, y0, y1); P.nel(kate, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); };
  const viil = (P, m, g, x0, x1, z0, z1, e, r, o = .35) => {
    const xm = (x0 + x1) / 2, ey = e - o * (r - e) / ((x1 - x0) / 2);
    P.nel(m, [x1 + o, ey, z1 + o], [x1 + o, ey, z0 - o], [xm, r, z0 - o], [xm, r, z1 + o]);
    P.nel(m, [x0 - o, ey, z0 - o], [x0 - o, ey, z1 + o], [xm, r, z1 + o], [xm, r, z0 - o]);
    if (g != null) { P.kolm(g, [x0, e, z1], [x1, e, z1], [xm, r, z1]); P.kolm(g, [x1, e, z0], [x0, e, z0], [xm, r, z0]); }
  };
  const kaar = (P, m, x, y, z, a, w, h, d = .05, terav = 0, u) => {
    const c = Math.cos(a), s = Math.sin(a), l = [[-w / 2, 0], [w / 2, 0]], k = terav ? w * .75 : w / 2;
    for (let i = 0; i <= 8; i++) { const q = i / 8 * PI, X = Math.cos(q) * w / 2; l.push([X, h - k + (terav ? Math.pow(1 - Math.abs(X) / (w / 2), .7) : Math.sin(q)) * k]); }
    const p = ([i, j]) => [x + i * c + d * s, y + j, z - i * s + d * c], t = ([i, j]) => u ? [u[0] + (u[2] - u[0]) * (i / w + .5), u[1] + (u[3] - u[1]) * j / h] : [0, 0], o = [0, h * .45];
    for (let i = 0; i < l.length; i++) { const A = l[i], B = l[(i + 1) % l.length]; P.kolm(m, p(o), p(A), p(B), [t(o), t(A), t(B)]); }
  };
  const aken = (P, x, y, z, a, w, h, raam = 0xf0ece0, klaas = 0x3d5263, terav = 0) => {
    kaar(P, raam, x, y - .14, z, a, w + .32, h + .34, .03, terav); kaar(P, klaas, x, y, z, a, w, h, .06, terav);
    const c = Math.cos(a), s = Math.sin(a), riba = (i0, i1, j0, j1) => { const p = (i, j) => [x + i * c + .08 * s, y + j, z - i * s + .08 * c]; P.nel(raam, p(i0, j0), p(i1, j0), p(i1, j1), p(i0, j1)); };
    riba(-.03, .03, 0, h - w * (terav ? .35 : .15)); for (let j = 1; j < h - w * .7; j += .9) riba(-w / 2, w / 2, j, j + .05);
  };
  const rist = (P, x, y, z, h, m = 0x3a3c40) => { P.kast(m, x - .07, y, z - .07, x + .07, y + h, z + .07); P.kast(m, x - h * .28, y + h * .62, z - .06, x + h * .28, y + h * .74, z + .06); };
  const maal = (P, m, u, x0, y0, x1, y1, z, taha = 0) => { const [a, b, c, d] = u; taha ? P.nel(m, [x1, y0, z], [x0, y0, z], [x0, y1, z], [x1, y1, z], [[a, b], [c, b], [c, d], [a, d]]) : P.nel(m, [x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z], [[a, b], [c, b], [c, d], [a, d]]); };
  const lahter = (x, y, w, h) => [(x + 1) / 512, 1 - (y + h - 1) / 512, (x + w - 1) / 512, 1 - (y + 1) / 512];
  const saal = (K, P, x0, x1, z0, z1, h, m, por, lagi) => {
    K.pind(x0, z0, x1, z1, 0);
    const n = Math.max(2, Math.round((x1 - x0) / .9)), w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) P.nel(i % 2 ? por : new T.Color(por).multiplyScalar(.93).getHex(), [x0 + i * w, 0, z1], [x0 + (i + 1) * w, 0, z1], [x0 + (i + 1) * w, 0, z0], [x0 + i * w, 0, z0]);
    sein(P, m, x0, z0, x1, z0, 0, h); sein(P, m, x1, z1, x0, z1, 0, h); sein(P, m, x0, z1, x0, z0, 0, h); sein(P, m, x1, z0, x1, z1, 0, h);
    if (lagi != null) P.nel(lagi, [x0, h, z0], [x1, h, z0], [x1, h, z1], [x0, h, z1]);
    K.takista(x0 - .5, 0, z0 - .5, x0, h, z1 + .5); K.takista(x1, 0, z0 - .5, x1 + .5, h, z1 + .5); K.takista(x0, 0, z0 - .5, x1, h, z0); K.takista(x0, 0, z1, x1, h, z1 + .5);
  };
  const uksSein = (P, x, z, a, w = 1.8, h = 2.9, m = 0x6a4528, terav = 0) => {
    kaar(P, 0xd8cfbc, x, 0, z, a, w + .4, h + .25, .02, terav); kaar(P, m, x, .01, z, a, w, h, .05, terav);
    const c = Math.cos(a), s = Math.sin(a), p = (i, j) => [x + i * c + .07 * s, j, z - i * s + .07 * c];
    P.nel(0x3a2614, p(-.02, 0), p(.02, 0), p(.02, h - w * .4), p(-.02, h - w * .4)); for (const i of [-.16, .08]) P.nel(0x222222, p(i, 1), p(i + .08, 1), p(i + .08, 1.12), p(i, 1.12));
  };
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8), hiljem = (K, s, f) => K.G?.hiljem?.(s, f);
  const tegu = (K, id, x, z, label, fn, r = 1.6) => K.tegu({ id, x, z, r, label, fn });
  const jutt = (K, m, l, s = 2.4) => K.G.say(m, K.pick(l), s);
  const punkt = (K, k, n, txt) => { if (!K.o[k]) { K.o[k] = 1; K.G.add(n, txt); } };
  const BE = 0x9a968c, LAUD = 0x8a7458, TU = 0x54402c, VA = 0xe8e4d8, OX = 141705, OZ = 80456.5, AA = -1.825;
  const linn = (x, z) => [OX + x * Math.cos(AA) + z * Math.sin(AA), OZ - x * Math.sin(AA) + z * Math.cos(AA)];
  const paat = (P, x, y, z, a, v) => {
    const c = Math.cos(a), s = Math.sin(a), p = (i, j, k) => [x + i * c + k * s, y + j, z - i * s + k * c];
    const Y = [[0, 2.4], [.85, 1], [.85, -1.4], [.6, -1.9], [-.6, -1.9], [-.85, -1.4], [-.85, 1]], A = Y.map(([i, k]) => [i * .65, k * .85]);
    for (let n = 0; n < Y.length; n++) { const [i, k] = Y[n], [j, l] = Y[(n + 1) % Y.length], [ai, ak] = A[n], [bi, bk] = A[(n + 1) % Y.length]; P.nel(v, p(j, .55, l), p(i, .55, k), p(ai, -.1, ak), p(bi, -.1, bk)); P.nel(v, p(i, .55, k), p(j, .55, l), p(bi, -.1, bk), p(ai, -.1, ak)); P.kolm(0x6a5238, p(0, .12, 0), p(i * .9, .12, k * .9), p(j * .9, .12, l * .9)); P.nel(VA, p(i, .55, k), p(j, .55, l), p(j * .9, .57, l * .9), p(i * .9, .57, k * .9)); }
    for (const k of [-.9, .4]) P.nel(LAUD, p(-.78, .42, k + .14), p(.78, .42, k + .14), p(.78, .42, k - .14), p(-.78, .42, k - .14));
  };
  Koht({
    id: 'kallaste_sadam', nimi: 'Kallaste sadam', x: 141705, z: 80456.5, a: AA, r: 30, kaugus: 250, takso: [141625, 80423, 1.2],
    valis(K) {
      const P = Pliiats(K), y0 = World.ground(OX, OZ), vesi = World.vesi?.(...linn(0, -10)) ?? y0 + .5, D = vesi + .55 - y0, maa = x => World.ground(...linn(x, 4.5)) - y0;
      karp(P, BE, -15, 0, 11, 2.5, -3, D);
      const tous = (x, z) => z < 2.5 ? D : D + (maa(x) - D) * Math.min(1, (z - 2.5) / 2);
      for (let x = -15; x < 11; x += 2.6) P.nel(0xa89c88, [x, maa(x), 4.5], [x + 2.6, maa(x + 2.6), 4.5], [x + 2.6, D, 2.5], [x, D, 2.5]);
      K.pind(-15, 0, 11, 4.5, tous);
      for (let x = -14.6; x < 11; x += 2.4) P.toru(0x2c2c30, x, D, .25, .12, .16, .28, 6);
      const sild = (x, L) => {
        for (let z = 0; z > -L; z -= .5) P.kast(z % 1 ? LAUD : 0x7c684e, x - 1, D - .12, z - .47, x + 1, D, z);
        for (let z = -1.5; z > -L; z -= 3) for (const s of [-1, 1]) P.toru(TU, x + s * 1.05, D - 2.6, z, .14, .14, 2.9, 6);
        K.pind(x - 1, -L, x + 1, .05, D);
        for (const s of [-1, 1]) { P.kast(TU, x + s * 1 - .08, D, -L, x + s * 1 + .08, D + .16, -.1); K.takista(x + s * 1.02 - .1, D - 1, -L, x + s * 1.02 + .1, D + .8, -.2); }
        P.kast(TU, x - 1, D, -L - .1, x + 1, D + .16, -L + .06); K.takista(x - 1.1, D - 1, -L - .25, x + 1.1, D + .8, -L);
      };
      sild(-5, 13); sild(5, 9);
      K.takista(-15.3, D - 2, -.25, -6.1, D + .7, 0); K.takista(-3.9, D - 2, -.25, 3.9, D + .7, 0); K.takista(6.1, D - 2, -.25, 11.2, D + .7, 0); K.takista(11, D - 2, -.25, 11.3, D + 1, 3);
      for (let x = -15; x < 11; x += 1.3) if (Math.abs(x + 5) > 1.4 && Math.abs(x - 4.4) > 1.5) P.kast(TU, x, D, 0, x + .9, D + .14, .14);
      const vy = vesi - y0;
      paat(P, -8, vy, -5, .06, 0x2f5a7a); paat(P, -2, vy, -7.5, -.1, 0x9a3a2e); paat(P, 2.1, vy, -4, .05, 0x3a6a4a); paat(P, 8.2, vy, -5.5, -.04, 0xd8d0bc);
      for (const [x, z] of [[9, 1.3], [9.9, 1.3], [9.45, 1.35]]) P.kast(0x4a7aa0, x - .4, D + (x == 9.45 ? .36 : 0), z - .3, x + .4, D + (x == 9.45 ? .7 : .34), z + .3);
      K.takista(8.5, D, 1, 10.4, D + .8, 1.7);
      for (const x of [-13.5, -11.5]) { P.kast(TU, x - .06, D, 1.1, x + .06, D + 1.8, 1.22); }
      P.kast(TU, -13.6, D + 1.7, 1.1, -11.4, D + 1.8, 1.22);
      for (let x = -13.4; x < -11.5; x += .22) P.kast(0x5a6a58, x, D + .35, 1.15, x + .02, D + 1.7, 1.17);
      for (let y = .4; y < 1.7; y += .22) P.kast(0x5a6a58, -13.5, D + y, 1.14, -11.5, D + y + .02, 1.18);
      K.takista(-13.6, D, 1, -11.4, D + 1.8, 1.3);
      P.toru(0x3a3c40, 0, D, 1.9, .07, .07, 3.4, 6); P.toru(0xfff0c0, 0, D + 3.4, 1.9, .2, .25, .3, 8); K.ring(0, 1.9, .15, D, D + 3);
      const gy = World.ground(...linn(-9.8, 9)) - y0;
      karp(P, 0x7a4a34, -12, 7, -7.6, 11, gy - .5, gy + 2.6); for (let x = -11.7; x < -7.7; x += .4) P.kast(0x683c2a, x, gy, 6.98, x + .04, gy + 2.6, 7.02);
      viil(P, 0x55585e, 0x7a4a34, -12, -7.6, 7, 11, gy + 2.6, gy + 4, .35);
      P.kast(0x6a6660, -11.2, gy + 2.6, 9.4, -10.6, gy + 4.6, 10);
      P.kast(VA, -10.5, gy, 6.95, -9.1, gy + 2.3, 7); P.kast(0x3a5a6a, -10.4, gy, 6.92, -9.2, gy + 2.2, 6.95); P.kast(0x222222, -9.45, gy + 1, 6.89, -9.35, gy + 1.12, 6.92); aken(P, -8.4, gy + 1.1, 7, PI, .6, .8, VA, 0x2e3c48);
      K.takista(-12, gy - 1, 7, -7.6, gy + 3, 11);
      const s = K.silt('KALLASTE SADAM', 3.2, .55, { bg: '#1f4a66', fg: '#f0ecdc' }); s.position.set(-1.2, D + 2.6, 2.2); s.rotation.y = PI; K.g.add(s);
      const s2 = K.silt('KALLASTE SADAM', 3.2, .55, { bg: '#1f4a66', fg: '#f0ecdc' }); s2.position.set(-1.2, D + 2.6, 2.24); K.g.add(s2);
      for (const x of [-2.75, .35]) { P.toru(TU, x, D, 2.22, .08, .08, 2.9, 6); K.ring(x, 2.22, .12, D, D + 3); }
      P.lopp();
      K.uks(-9.8, 6.9, PI, { to: 'kuur', label: 'Astu suitsukuuri', w: 1.2, y: gy });
      const m = K.inimene({ x: 2.6, z: 1.5, y: D, a: PI + .4, nimi: 'kalamees Stepan', pose: 'seisab', jutt: ['räim on meres, siin on rääbis', 'järv ei anna iga päev', 'paati ära istu, loksub', 'jää peal käin ka', 'kuuris suitsetan kala'], look: { top: 0x3a4a3a, hair: 0x8a8a80, age: 63 } });
      K.tegu({ id: 'onge', x: -5, z: -12, y: D, r: 1.7, label: 'Viska õng vette', fn: () => { const g = K.G; g.say(g.P, '...', 2.6); hiljem(K, 3, () => { g.say(g.P, K.pick(['ahven! väike aga oma', 'saabas. number 43', 'midagi näkkas ja naeris']), 2.6); punkt(K, 'onge', 80, 'õngitsesid Peipsil'); }); } });
      K.tegu({ id: 'vaade', x: 5, z: -7.8, y: D, r: 1.6, label: 'Vaata üle järve', fn: () => { jutt(K, K.G.P, ['teist kallast ei paista', 'nagu meri, ainult mage', 'Alx otsib silmadega baari']); punkt(K, 'vaade', 30, 'vaatasid Peipsit'); } });
      K.tegu({ id: 'vork', x: -12.5, z: 2.3, y: D, r: 1.6, label: 'Kohenda võrku', fn: () => { jutt(K, K.G.P, ['sõlm läks sõlme', 'nüüd on sõrm ka võrgus', 'hea, et keegi ei näinud']); hiljem(K, 2.2, () => jutt(K, m, ['jäta, ma parandan ise', 'võrk oli enne terve'])); } });
    },
    sees: {
      kuur: { h: 2.8, valgus: { taevas: 0xffe4c0, maa: 0x5a4a3a }, tee(K) {
        const P = Pliiats(K), o = K.o;
        saal(K, P, -11.8, -7.8, 7.2, 10.8, 2.8, 0x6e4a34, 0x6a5844, 0x54402c);
        uksSein(P, -9.8, 7.21, 0, 1.2, 2.2, 0x3a5a6a); K.uks(-9.8, 7.4, 0, { to: null, label: 'Mine välja', w: 1.2 });
        P.kast(0x3a3630, -11.8, 0, 9.4, -10.6, 1.9, 10.8); P.kast(0x1a1612, -10.61, .2, 9.7, -10.57, .7, 10.4); P.kast(0xff7a20, -10.62, .25, 9.85, -10.59, .45, 10.25); P.toru(0x3a3630, -11.2, 1.9, 10.1, .18, .18, .9, 6); K.takista(-11.8, 0, 9.4, -10.6, 2, 10.8);
        for (const y of [1.9, 2.3]) { P.kast(TU, -10.4, y, 10.6, -7.9, y + .06, 10.68); for (let x = -10.2; x < -8; x += .28) P.toru(y > 2 ? 0xb8893c : 0xa8742c, x, y - .36, 10.6, .005, .07, .34, 5); }
        P.kast(LAUD, -8.5, .78, 8.6, -7.8, .86, 10); for (const z of [8.7, 9.9]) P.kast(TU, -8.45, 0, z - .06, -7.85, .78, z + .06); K.takista(-8.5, 0, 8.6, -7.8, .9, 10);
        for (let i = 0; i < 4; i++) P.kast(0xc89838, -8.4, .87, 8.75 + i * .3, -7.95, .93, 8.9 + i * .3);
        P.toru(0x6a5238, -11.3, 0, 7.8, .35, .4, .8, 10); K.ring(-11.3, 7.8, .45, 0, 1);
        P.lopp(); K.valgus(-9.8, 2.4, 9, 0xffd090, 5, 8); K.valgus(-10.4, .6, 10, 0xff8030, 3, 3);
        const n = K.inimene({ x: -9.6, z: 10, a: PI, nimi: 'suitsutaja Praskovja', pose: 'seisab', jutt: ['lepp annab õige suitsu', 'rääbis kaks eurot', 'sibul tuleb ka Peipsilt', 'su riided haisevad nädala'], look: { top: 0x8a3a34, hair: 0xc8c0b8, age: 59, female: 1 } });
        tegu(K, 'raabis', -9.2, 9.2, 'Osta suitsurääbist (2 €)', () => { const g = K.G; if (!g.maksa?.(2)) return jutt(K, n, ['raha enne, kala pärast', 'tühja taskuga ei saa']); g.fx?.('gulp'); g.say(g.P, K.pick(['soe ja rasvane. imeline', 'sõin koos sabaga', 'sõrmed läigivad']), 2.6); punkt(K, 'raabis', 70, 'sõid suitsurääbist'); }, 1.6);
        tegu(K, 'suits', -10.2, 9.2, 'Piilu ahju', () => jutt(K, K.G.P, ['silmad kipitavad', 'seal ripub õhtusöök', 'Kerb tahaks siia kolida']), 1.5);
      } }
    }, tapp: []
  });
}
