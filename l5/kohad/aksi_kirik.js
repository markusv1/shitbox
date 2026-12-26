// Aksi church by lake Saadjarv: white neo-gothic church with a tall slender west tower and red roofs; inside pointed arches, altar painting, pews. Frame: the west door, +z out of it.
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
  const VA = 0xf1eee6, KA = 0xa2453a, HA = 0x9a9a94, TU = 0x54331e, KU = 0xc9a03a;
  const kere = (P, lahe) => {
    const pl = (x0, z0, x1, z1, y0, y1) => karp(P, VA, x0, z0, x1, z1, y0, y1);
    pl(-7.4, -23.7, 7.6, -5.8, 0, 7); viil(P, KA, VA, -7.4, 7.6, -23.7, -5.8, 7, 12.6);
    pl(-9.1, -43, 9.5, -23.6, 0, 7.6); viil(P, KA, VA, -9.1, 9.5, -43, -23.6, 7.6, 14.4);
    pl(-4.6, -50.3, 5, -42.9, 0, 6); viil(P, KA, VA, -4.6, 5, -50.3, -42.9, 6, 10.4, .3); pl(-4.4, -54.9, 5, -50.3, 0, 4); viil(P, KA, VA, -4.4, 5, -54.9, -50.3, 4, 6, .2);
    pl(-3.5, -6.2, 3.6, 0, 0, 19);
    for (const [a, x, z, w] of [[0, .05, 0, 3.55], [H2, 3.6, -3.1, 3.1], [-H2, -3.5, -3.1, 3.1], [PI, .05, -6.2, 3.55]]) { P.kolm(VA, [x - w * Math.cos(a), 19, z + w * Math.sin(a)], [x + w * Math.cos(a), 19, z - w * Math.sin(a)], [x, 23.4, z]); aken(P, x, 13.6, z, a, 1.5, 4.2, HA, 0x2a2826, 1); kaar(P, HA, x, 19.2, z, a, 1.5, 1.5, .05); kaar(P, 0x22262c, x, 19.4, z, a, 1.1, 1.1, .08); }
    P.toru(KA, .05, 19, -3.1, 4.5, 2.5, 4.4, 4, PI / 4); P.toru(VA, .05, 22, -3.1, 2.2, 2.2, 4.5, 8, PI / 8); P.toru(HA, .05, 26.5, -3.1, 2.5, 2.5, .3, 8, PI / 8);
    if (lahe) for (let i = 0; i < 4; i++) { const a = i * H2; aken(P, .05 + Math.sin(a) * 2.04, 23.4, -3.1 + Math.cos(a) * 2.04, a, .8, 2.6, HA, 0x2a2826, 1); }
    P.toru(KA, .05, 26.8, -3.1, 2.3, 0, 15.5, 8, PI / 8); P.toru(KU, .05, 41.9, -3.1, .25, .25, .35, 6); rist(P, .05, 42.1, -3.1, 1.5, KU);
    if (!lahe) return;
    for (const s of [-1, 1]) {
      for (let i = 0; i < 3; i++) { const z = -9.2 - i * 5.4; aken(P, s < 0 ? -7.4 : 7.6, 1.6, z, s * H2, 1.4, 4.4, HA, 0x3d5263, 1); }
      for (let i = 0; i < 3; i++) { const z = -27.5 - i * 5.8, X = s < 0 ? -9.1 : 9.5; aken(P, X, 1.6, z, s * H2, 1.6, 5, HA, 0x3d5263, 1); P.kast(HA, Math.min(X, X + s * .5), 0, z - 3.2, Math.max(X, X + s * .5), 6, z - 2.6); }
      for (const x of [-3.5, 3.6]) P.kast(HA, x - .4, 0, -.4, x + .4, 11, .4);
      aken(P, s * 5.5, 2, -5.8, 0, 1.1, 3.6, HA, 0x3d5263, 1);
    }
    aken(P, .05, 6, 0, 0, 1.5, 5, HA, 0x3d5263, 1);
    P.kolm(HA, [-2, 3.6, .08], [2.1, 3.6, .08], [.05, 5.4, .08]);
    uksSein(P, .05, 0, 0, 2, 3.2, 0x6a4528, 1);
  };
  let MA;
  const pilt = K => MA || (MA = K.tex(512, 512, g => {
    const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, O = (c, x, y, r) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
    F('#4a3420', 0, 0, 256, 384); F('#31466a', 10, 10, 236, 364); O('#f2dc9a', 128, 100, 70); O('#31466a', 128, 100, 52); F('#efe8da', 100, 120, 56, 190); O('#e7c7a4', 128, 98, 20); F('#6a4020', 108, 78, 40, 14); F('#a8323a', 100, 160, 56, 30); F('#e7c7a4', 66, 150, 34, 12); F('#e7c7a4', 156, 150, 34, 12); F('#5a6a3a', 10, 310, 236, 64);
    F('#2a1a10', 256, 0, 128, 96); F('#f1ebda', 262, 6, 116, 84); g.fillStyle = '#1d1a16'; g.textAlign = 'center'; g.font = '26px Georgia,serif'; ['7', '156', '30'].forEach((q, i) => g.fillText(q, 320, 32 + i * 27));
  }));
  Koht({
    id: 'aksi_kirik', nimi: 'Äksi kirik', x: 111723.5, z: 97212.75, a: -1.15, r: 60, kaugus: 900, etak: [362389], takso: [111725, 97240, 3.14],
    valis(K) {
      const P = Pliiats(K); kere(P, 1); P.nel(0xa89c88, [-1.3, .05, 9], [1.4, .05, 9], [1.4, .05, .1], [-1.3, .05, .1]); P.lopp();
      K.takista(-3.5, -2, -5.8, 3.6, 10, 0); K.takista(-7.4, -2, -23.7, 7.6, 8, -5.8); K.takista(-9.1, -2, -43, 9.5, 8, -23.7); K.takista(-4.6, -2, -50.3, 5, 7, -43); K.takista(-4.4, -2, -54.9, 5, 5, -50.3);
      K.pind(-1.3, 0, 1.4, 1.5, .08);
      K.uks(.05, .15, 0, { to: 'kirik', label: 'Astu kirikusse', w: 2 });
      const m = K.inimene({ x: 4.8, z: 2.6, a: -.6, nimi: 'kirikuvaht Malle', pose: 'seisab', jutt: ['Saadjärv on kohe siin taga', 'torni näeb teiselt kaldalt', 'tule sisse, sooja ei luba', 'ujuda saab pärast'], look: { top: 0x6a3a4a, hair: 0xb0a898, age: 58, female: 1 } });
      tegu(K, 'torn', -4.6, 3, 'Vaata torni', () => { K.G.say(K.G.P, K.pick(['nii peenike ja nii pikk', 'Torja kõrval oleks ka pikk', 'kael jäi kangeks']), 2.6); punkt(K, 'torn', 30, 'vaatasid torni'); hiljem(K, 2.4, () => jutt(K, m, ['üles ei saa, ära küsi', 'tuule käes natuke laulab'])); }, 2);
    },
    kauge(K) { World.ground(111723.5, 97212.75); const P = Pliiats(K); kere(P, 0); P.lopp(); },
    sees: {
      kirik: { h: 9, valgus: { taevas: 0xfff6e4, maa: 0x8a7a66 }, tee(K) {
        const P = Pliiats(K), M = pilt(K), SE = 0xeee8da, o = K.o;
        saal(K, P, -6.9, 7.1, -42.4, -6.4, 8.4, SE, 0x7c5c3e, null);
        for (const [a, b, c, d] of [[-6.9, -2.4, 8.4, 10.8], [-2.4, 2.6, 10.8, 10.8], [2.6, 7.1, 10.8, 8.4]]) P.nel(0x8a6844, [a, c, -42.4], [b, d, -42.4], [b, d, -6.4], [a, c, -6.4]);
        for (const [z, t] of [[-6.4, 1], [-42.4, 0]]) { const l = [[-6.9, 8.4, z], [-2.4, 10.8, z], [2.6, 10.8, z], [7.1, 8.4, z]]; for (let i = 1; i < 3; i++) t ? P.kolm(SE, l[0], l[i], l[i + 1]) : P.kolm(SE, l[0], l[i + 1], l[i]); }
        for (let z = -10; z > -42; z -= 6) { for (const [a, b, c, d] of [[-6.9, -2.4, 8.2, 10.55], [-2.4, 2.6, 10.55, 10.55], [2.6, 7.1, 10.55, 8.2]]) { P.nel(TU, [a, c, z], [b, d, z], [b, d + .25, z], [a, c + .25, z]); P.nel(TU, [b, d, z - .2], [a, c, z - .2], [a, c + .25, z - .2], [b, d + .25, z - .2]); } for (const s of [-1, 1]) P.kast(0xd8cfbc, s < 0 ? -6.9 : 6.85, 0, z - .25, s < 0 ? -6.65 : 7.1, 8.2, z + .05); }
        for (const s of [-1, 1]) for (let i = 0; i < 5; i++) aken(P, s < 0 ? -6.89 : 7.09, 1.6, -12.8 - i * 6, -s * H2, 1.4, 4.8, HA, 0xaac8da, 1);
        uksSein(P, .05, -6.41, PI, 2, 3.2, 0x6a4528, 1); K.uks(.05, -6.6, PI, { to: null, label: 'Mine välja', w: 2 });
        P.nel(0x7a2a30, [-.9, .012, -6.6], [1, .012, -6.6], [1, .012, -36], [-.9, .012, -36]);
        const pk = []; for (let i = 0; i < 10; i++) for (const s of [-1, 1]) pk.push([s * 3.4 + .05, -13 - i * 2.2, PI]); K.kobar('kirikupink', pk, { w: 4, col: 0x6e4a2c });
        K.iste(1.8, -15.2, PI, { h: .45 }); K.iste(-2.2, -24, PI, { h: .45 });
        kaar(P, 0x6e4a2c, 0, .4, -42.38, 0, 5.4, 8.6, .02, 1); maal(P, M, lahter(0, 0, 256, 384), -1.5, 2, 1.5, 6.4, -42.3);
        for (const s of [-1, 1]) { P.kast(TU, s * 2.1 - .18, 0, -42.3, s * 2.1 + .18, 6.6, -42); P.toru(KU, s * 2.1, 6.6, -42.15, .28, 0, 1.5, 4, PI / 4); }
        rist(P, 0, 6.5, -42.25, 1.2, KU);
        P.kast(TU, -1.4, 0, -40.2, 1.4, 1, -39.4); P.kast(0xf4f1e8, -1.5, 1, -40.25, 1.5, 1.06, -39.35); K.takista(-1.5, 0, -40.3, 1.5, 1.2, -39.3); for (const s of [-1, 1]) { P.toru(KU, s, 1.06, -39.8, .1, .05, .35, 6); P.toru(0xfff0b0, s, 1.41, -39.8, .04, 0, .14, 5); }
        P.toru(TU, -5.2, 0, -38, .3, .25, 1.5, 8); P.toru(0x6e4a2c, -5.2, 1.5, -38, .9, .9, 1.1, 8, PI / 8); P.toru(KU, -5.2, 2.6, -38, 1, 1, .1, 8, PI / 8); K.ring(-5.2, -38, 1, 0, 3);
        P.toru(0xd8d0c0, 4.8, 0, -38.4, .4, .16, .75, 8); P.toru(0xd8d0c0, 4.8, .75, -38.4, .16, .55, .4, 8); K.ring(4.8, -38.4, .55, 0, 1.3);
        maal(P, M, lahter(256, 0, 128, 96), 4.4, 2.2, 5.4, 2.95, -6.42, 1);
        P.kast(TU, -5.4, 0, -9.4, -4.2, 1, -8.4); P.kast(0xf4eede, -5.2, 1, -9.2, -4.4, 1.04, -8.6); K.takista(-5.4, 0, -9.4, -4.2, 1.2, -8.4);
        for (const z of [-18, -32]) { P.toru(0x8a6a2a, 0, 6.4, z, .03, .03, 4.4, 4); P.toru(KU, 0, 5.8, z, .1, .35, .6, 8); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2, x = Math.sin(a), Z = z + Math.cos(a); P.toru(KU, x, 6, Z, .05, .12, .08, 6); P.toru(0xfff2c8, x, 6.08, Z, .045, .02, .3, 5); } }
        P.lopp(); K.valgus(0, 7, -23, 0xfff0d4, 12, 30); K.valgus(0, 4.5, -39, 0xffe6bc, 9, 14); K.valgus(0, 3.5, -10, 0xffdca8, 4, 10);
        const op = K.inimene({ x: 2.7, z: -38.6, a: -.2, nimi: 'õpetaja Toomas', pose: 'seisab', jutt: ['järv ja kirik, rohkem pole vaja', 'su sõbrad tulid ujumisriietes. peaaegu', 'jutlus on lühike, suvi ka', 'laulge julgelt, keegi ei kuule'], look: { top: 0x121214, hair: 0x9a9288, age: 62 } });
        K.inimene({ x: -2.8, z: -17.4, a: PI, nimi: 'onu Kalju', pose: 'istub', jutt: ['puhkan jalgu', 'hommikul käisin järve ääres', 'kell lööb, kui keegi tõmbab'], look: { top: 0x3a4a3a, hair: 0x8a8a8a, age: 71 } });
        tegu(K, 'maal', 0, -37.6, 'Vaata maali', () => { const g = K.G; g.say(g.P, K.pick(['ilus. natuke vaatab mind', 'sinine nagu Saadjärv', 'vaikseks võtab']), 2.6); punkt(K, 'maal', 60, 'vaatasid altarimaali'); }, 2);
        tegu(K, 'kuunal', -4.8, -7.6, 'Süüta küünal', () => { const g = K.G; o.kuunal = 1; heli(K, 'sammud'); g.say(g.P, K.pick(['poiste eest', 'et opel peaks vastu', 'Boge eest, igaks juhuks']), 2.4); punkt(K, 'kuunal2', 50, 'süütasid küünla'); }, 1.6);
        tegu(K, 'laul', .05, -20, 'Laula kaasa', () => { const g = K.G; g.fx?.('choir'); g.say(g.P, 'LAA LAA LAAAA', 2.2); hiljem(K, 2.2, () => jutt(K, op, ['valesti, aga südamest', 'sõnad on tahvlil'])); }, 1.6);
      } }
    }, tapp: []
  });
}
