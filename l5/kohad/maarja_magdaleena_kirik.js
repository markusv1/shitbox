// Maarja-Magdaleena country church among the drumlins: fieldstone walls with brick trim, west tower with a tall dark spire, north porch at the end of the path; inside three aisles, altar and organ loft. Frame: the west end, +z out of it, +x south.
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
  const KA = 0x55585e, TE = 0x9c4a36, TI = 0x39424a, TU = 0x54331e, KU = 0xc9a03a, HE = 0xd8cfbc;
  let MK, MA;
  const pildid = K => {
    if (MK) return; let s = 5; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    MK = K.tex(256, 256, g => { g.fillStyle = '#c4bcae'; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 9; j++) { let x = -r() * 20; while (x < 256) { const w = 20 + r() * 34, c = [[134, 130, 122], [156, 140, 124], [112, 112, 114], [164, 156, 140], [146, 116, 104]][(r() * 5) | 0]; g.fillStyle = `rgb(${c.join()})`; for (const X of [x, x - 256]) { g.beginPath(); g.ellipse(X + w / 2, j * 28.4 + 14, w / 2 - 1.5, 12.5, 0, 0, 7); g.fill(); g.fillRect(X + 3, j * 28.4 + 4, w - 6, 20); } x += w; } } });
    MK.map.wrapS = MK.map.wrapT = T.RepeatWrapping;
    MA = K.tex(512, 512, g => {
      const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
      F('#3a2a1c', 0, 0, 256, 384); F('#7a5a7a', 10, 10, 236, 364); F('#d89a5a', 10, 190, 236, 100); F('#4a3a28', 10, 280, 236, 94);
      F('#4a2a16', 122, 40, 12, 260); F('#4a2a16', 68, 92, 120, 12); F('#e7c7a4', 121, 104, 14, 90); F('#e7c7a4', 80, 100, 96, 8); g.fillStyle = '#e7c7a4'; g.beginPath(); g.arc(128, 84, 13, 0, 7); g.fill(); F('#f2ece0', 116, 168, 24, 24);
      g.fillStyle = '#8a2430'; g.beginPath(); g.moveTo(96, 230); g.quadraticCurveTo(60, 300, 52, 340); g.lineTo(140, 340); g.lineTo(112, 240); g.fill(); g.fillStyle = '#e7c7a4'; g.beginPath(); g.arc(104, 222, 14, 0, 7); g.fill(); F('#b08040', 88, 214, 14, 44);
      F('#2a1a10', 256, 0, 128, 96); F('#f1ebda', 262, 6, 116, 84); g.fillStyle = '#1d1a16'; g.textAlign = 'center'; g.font = '26px Georgia,serif'; ['41', '205', '12'].forEach((q, i) => g.fillText(q, 320, 32 + i * 27));
    });
  };
  const RING = [[7.8, -41.4], [3.9, -45.9], [-3.8, -45.9], [-8.1, -41.4]];
  const kere = (P, lahe) => {
    const M = lahe ? MK : 0x99958c, sn = (x0, z0, x1, z1, y0, y1) => sein(P, M, x0, z0, x1, z1, y0, y1), pl = (x0, z0, x1, z1, y0, y1) => karp(P, M, x0, z0, x1, z1, y0, y1, KA);
    const E = 8.2, H = 15;
    sn(7.8, -3.6, 7.8, -41.4, 0, E); sn(-8.1, -41.4, -8.1, -3.6, 0, E); sn(-8.1, -3.6, 7.8, -3.6, 0, E);
    sn(7.8, -41.4, 3.9, -45.9, 0, E); sn(3.9, -45.9, -3.8, -45.9, 0, E); sn(-3.8, -45.9, -8.1, -41.4, 0, E);
    viil(P, TI, M, -8.1, 7.8, -41.4, -3.6, E, H, .4);
    for (let i = 0; i < 3; i++) { const a = RING[i], b = RING[i + 1]; P.kolm(TI, [a[0] * 1.05, E - .1, a[1] - .2], [b[0] * 1.05, E - .1, b[1] - .2], [-.15, H - 1, -41.4]); }
    pl(-3.8, -49.8, 4, -45.9, 0, 5); viil(P, TI, M, -3.8, 4, -49.8, -45.9, 5, 7.6, .3);
    pl(-3.7, -7, 3.8, 0, 0, 22);
    P.kast(TE, -3.95, 22, -7.25, 4.05, 22.5, .25);
    for (const [a, x, z] of [[0, .05, 0], [H2, 3.8, -3.5], [-H2, -3.7, -3.5], [PI, .05, -7]]) {
      P.kolm(M, [x - 3.75 * Math.cos(a), 22.5, z + 3.75 * Math.sin(a)], [x + 3.75 * Math.cos(a), 22.5, z - 3.75 * Math.sin(a)], [x, 25.6, z]);
      for (const i of [-1.1, 1.1]) aken(P, x + i * Math.cos(a), 17.4, z - i * Math.sin(a), a, 1.3, 3.8, TE, 0x24211e, 1);
      kaar(P, 0xf0ece0, x, 14.6, z, a, 2, 2, .04);
    }
    P.toru(TI, .05, 22.5, -3.5, 4.9, 2.7, 3, 4, PI / 4); P.toru(TI, .05, 25.5, -3.5, 2.7, 0, 13.5, 8, PI / 8);
    P.toru(KU, .05, 38.8, -3.5, .28, .28, .4, 6); rist(P, .05, 39.1, -3.5, 1.6, KU);
    if (!lahe) return;
    for (const s of [-1, 1]) {
      const X = s < 0 ? -8.1 : 7.8, a = s * H2;
      for (let i = 0; i < 4; i++) { const z = -9.5 - i * 8.6; if (!(s < 0 && i == 2)) aken(P, X, 2, z, a, 1.7, 5, TE, 0x3d5263, 1); if (i < 3) P.kast(TE, Math.min(X, X + s * .5), 0, z - 4.7, Math.max(X, X + s * .5), 7, z - 3.9); }
      P.kast(TE, Math.min(X, X + s * .2), E - .35, -41.4, Math.max(X, X + s * .2), E, -3.6);
      aken(P, s < 0 ? -5.9 : 5.95, 2.4, -3.6, 0, 1.3, 3.8, TE, 0x3d5263, 1);
      for (const x of [-3.7, 3.8]) P.kast(TE, x - .4, 0, -.4, x + .4, 13, .4);
    }
    aken(P, .05, 6, 0, 0, 1.6, 5.2, TE, 0x3d5263, 1); kaar(P, TE, .05, 1.2, 0, 0, 2.6, 3.4, .04, 1); kaar(P, M, .05, 1.2, 0, 0, 1.9, 2.9, .07, 1);
    aken(P, 0, 2, -49.8, PI, 1, 2.2, TE, 0x3d5263, 1);
    pl(-9.6, -26.2, -8.1, -21.6, 0, 3.9);
    P.kast(TE, -9.75, 3.9, -26.35, -8.1, 4.15, -21.45);
    P.kolm(M, [-9.6, 4.15, -26.2], [-9.6, 4.15, -21.6], [-9.6, 5.6, -23.9]); P.nel(TI, [-9.75, 4.1, -26.4], [-9.75, 5.65, -23.9], [-8.1, 5.65, -23.9], [-8.1, 4.1, -26.4]); P.nel(TI, [-9.75, 5.65, -23.9], [-9.75, 4.1, -21.4], [-8.1, 4.1, -21.4], [-8.1, 5.65, -23.9]);
    uksSein(P, -9.6, -23.9, -H2, 1.9, 3, 0x7a3a26, 1);
  };
  Koht({
    id: 'maarja_magdaleena_kirik', nimi: 'Maarja-Magdaleena kirik', x: 117252.15, z: 88098, a: -1.471, r: 56, kaugus: 800, etak: [362367], takso: [117263.5, 88030, 0],
    valis(K) {
      pildid(K); const P = Pliiats(K); kere(P, 1); P.lopp();
      K.takista(-8.1, -2, -41.4, 7.8, 10, -7); K.takista(-8.1, -2, -7, -3.7, 10, -3.6); K.takista(3.8, -2, -7, 7.8, 10, -3.6); K.takista(-3.7, -2, -7, 3.8, 10, 0); K.takista(-3.8, -2, -49.8, 4, 6, -41.4); K.takista(-9.6, -2, -26.2, -8.1, 5, -21.6);
      K.uks(-9.7, -23.9, -H2, { to: 'kirik', label: 'Astu kirikusse', w: 1.9 });
      const m = K.inimene({ x: -13, z: -20, a: -1.9, nimi: 'niitja Aivar', pose: 'seisab', jutt: ['torn paistab üle mägede', 'maakivi, igaüks ise korjatud', 'muru kasvab kiiremini kui jõuan', 'uks on siin külje peal'], look: { top: 0x4a5a34, hair: 0x6a5a40, age: 52 } });
      tegu(K, 'kivi', -11, -30, 'Loe müürikive', () => { K.G.say(K.G.P, K.pick(['kakssada kolm, või neli', 'see roosa on ilus', 'sassi läks, otsast peale']), 2.6); punkt(K, 'kivid', 40, 'lugesid müürikive'); hiljem(K, 2.4, () => jutt(K, m, ['terve kirik on neid täis', 'mina jäin kahesaja juures'])); }, 2.4);
    },
    kauge(K) { World.ground(117252, 88098); const P = Pliiats(K); kere(P, 0); P.lopp(); },
    sees: {
      kirik: { h: 10, valgus: { taevas: 0xfff6e4, maa: 0x8a7a66 }, tee(K) {
        pildid(K); const P = Pliiats(K), SE = 0xece6d6, o = K.o;
        saal(K, P, -7.6, 7.3, -40.8, -7.4, 9.2, SE, 0x8d7356, 0xd5c6a4);
        for (const s of [-1, 1]) { const x = s * 3.9 - .15; for (let i = 0; i < 4; i++) { const z = -11 - i * 7.4; P.toru(HE, x, 0, z, .42, .36, .6, 8); P.toru(SE, x, .6, z, .28, .26, 6.2, 8); P.toru(HE, x, 6.8, z, .3, .55, .5, 8); K.ring(x, z, .4, 0, 8); } P.kast(SE, x - .25, 7.9, -40.8, x + .25, 9.2, -7.4); for (let i = 0; i < 5; i++) { const z = -7.6 - i * 7.4; for (const [a, b] of [[0, 1], [1, 2]]) { const q = j => [z - j * 1.233, 7.3 + Math.sin(j / 6 * PI) * .9]; for (let j = 0; j < 6; j++) { const [z0, y0] = q(j), [z1, y1] = q(j + 1); if (a) continue; P.nel(HE, [x - .27, y0, z0], [x - .27, y1, z1], [x - .27, y1 + .25, z1], [x - .27, y0 + .25, z0]); P.nel(HE, [x + .27, y1, z1], [x + .27, y0, z0], [x + .27, y0 + .25, z0], [x + .27, y1 + .25, z1]); } } } }
        for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const z = -9.5 - i * 8.6; if (z < -40) continue; if (!(s < 0 && i == 2)) aken(P, s < 0 ? -7.59 : 7.29, 2, z, -s * H2, 1.7, 5, TE, 0xa8c4d4, 1); }
        uksSein(P, -7.59, -23.9, H2, 1.9, 3, 0x7a3a26, 1); K.uks(-7.4, -23.9, H2, { to: null, label: 'Mine välja', w: 1.9 });
        P.nel(0x7a2a30, [-1, .012, -8], [1, .012, -8], [1, .012, -36], [-1, .012, -36]);
        const pk = []; for (let i = 0; i < 9; i++) { const z = -13 - i * 2.2; if (Math.abs(z + 23.9) < 1.8) continue; for (const s of [-1, 1]) pk.push([s * 2.3 - .15, z, PI]); } K.kobar('kirikupink', pk, { w: 2.4, col: 0x7a5434 });
        for (let i = 0; i < 9; i++) K.kobar('kirikupink', [[5.7, -12 - i * 2.2, PI]], { w: 2.2, col: 0x7a5434 });
        K.iste(1.6, -15.2, PI, { h: .45 }); K.iste(-2.6, -28.4, PI, { h: .45 });
        P.kast(HE, -3.4, 0, -40.8, 3.4, .5, -40.2); P.kast(TU, -2.2, .5, -40.8, 2.2, 6, -40.5); maal(P, MA, lahter(0, 0, 256, 384), -1.6, 1.8, 1.6, 6, -40.48);
        P.kolm(TU, [-2.4, 6, -40.6], [2.4, 6, -40.6], [0, 8.6, -40.6]); rist(P, 0, 8.3, -40.55, .8, KU); for (const s of [-1, 1]) { P.kast(KU, s * 2.3 - .15, .5, -40.6, s * 2.3 + .15, 6.6, -40.3); P.toru(KU, s * 2.3, 6.6, -40.45, .25, 0, 1.2, 4, PI / 4); }
        P.kast(TU, -1.4, 0, -38.6, 1.4, 1, -37.8); P.kast(0xf4f1e8, -1.5, 1, -38.65, 1.5, 1.06, -37.75); K.takista(-1.5, 0, -38.7, 1.5, 1.2, -37.7); for (const s of [-1, 1]) { P.toru(KU, s, 1.06, -38.2, .1, .05, .35, 6); P.toru(0xfff0b0, s, 1.41, -38.2, .04, 0, .14, 5); }
        P.toru(TU, -5.6, 0, -37, .3, .25, 1.6, 8); P.toru(0x7a4a2a, -5.6, 1.6, -37, .9, .9, 1.1, 8, PI / 8); P.toru(KU, -5.6, 2.7, -37, 1, 1, .1, 8, PI / 8); K.ring(-5.6, -37, 1, 0, 3);
        P.toru(0xd8d0c0, 5, 0, -37.4, .4, .16, .75, 8); P.toru(0xd8d0c0, 5, .75, -37.4, .16, .55, .4, 8); K.ring(5, -37.4, .55, 0, 1.3);
        P.kast(0xe8e2d0, -3.6, 4.2, -9.2, 3.6, 4.5, -7.4); P.kast(0xb8a57c, -3.6, 4.5, -9.2, 3.6, 5.4, -9.05);
        P.kast(TU, -2.2, 4.5, -8.4, 2.2, 6, -7.5); for (let i = 0; i < 17; i++) { const x = -2 + i * .25; P.toru(0xc4ccd2, x, 6, -7.9, .09, .09, 2.6 - Math.abs(x) * .7 + (i % 2) * .2, 6); } P.kast(KU, -2.3, 5.95, -8.45, 2.3, 6.1, -7.5);
        uksSein(P, 0, -7.41, PI, 1.8, 3, 0x6a4528, 1); tegu(K, 'torniuks', 0, -8.4, 'Kangutad torniust', () => jutt(K, K.G.P, ['lukus. hea kah', 'seal on ainult trepp ja tuul']), 1.6);
        maal(P, MA, lahter(256, 0, 128, 96), -5.6, 2.2, -4.6, 2.95, -7.42, 1);
        P.kast(TU, -6, 0, -10, -4.8, 1, -9); P.kast(0xf4eede, -5.8, 1, -9.8, -5, 1.04, -9.2); K.takista(-6, 0, -10, -4.8, 1.2, -9);
        for (const z of [-17, -31]) { P.toru(0x8a6a2a, 0, 6.6, z, .03, .03, 2.6, 4); P.toru(KU, 0, 6, z, .1, .35, .6, 8); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2, x = Math.sin(a), Z = z + Math.cos(a); P.toru(KU, x, 6.2, Z, .05, .12, .08, 6); P.toru(0xfff2c8, x, 6.28, Z, .045, .02, .3, 5); } }
        P.lopp(); K.valgus(0, 7, -22, 0xfff0d4, 12, 30); K.valgus(0, 5, -37, 0xffe6bc, 9, 16); K.valgus(0, 3.5, -10, 0xffdca8, 4, 10);
        const op = K.inimene({ x: 2.8, z: -37, a: -.2, nimi: 'õpetaja Peeter', pose: 'seisab', jutt: ['kolm löövi, vali oma', 'seitsesada kohta, täna vaba', 'su sõbrad küsisid, kus puhvet on', 'voorte vahel on hea vaikne'], look: { top: 0x121214, hair: 0x5a4a3a, glasses: 1, age: 50 } });
        K.inimene({ x: -2.2, z: -19.6, a: PI, nimi: 'memm Vaike', pose: 'istub', jutt: ['istu siia, ma nihutan', 'orel teeb südame soojaks', 'müts võta peast'], look: { top: 0x44506a, hair: 0xd8d8d8, glasses: 1, age: 77, female: 1 } });
        tegu(K, 'kuunal', -5.4, -8.6, 'Süüta küünal', () => { const g = K.G; o.kuunal = 1; heli(K, 'sammud'); g.say(g.P, K.pick(['poiste eest', 'et pea homme ei valutaks', 'et Kak õigel ajal jõuaks']), 2.4); punkt(K, 'kuunal2', 50, 'süütasid küünla'); }, 1.6);
        tegu(K, 'orel', 2.6, -9.2, 'Hüüa orelit', () => { const g = K.G; g.say(g.P, 'HALLOO', 1.6); heli(K, 'orel'); hiljem(K, 1.8, () => jutt(K, op, ['orel vastas enne mind', 'kaja on siin tasuta'])); punkt(K, 'kaja', 40, 'proovisid kaja'); }, 1.6);
        tegu(K, 'onn', .2, -36.4, 'Küsi õnnistust', () => { jutt(K, op, ['mine rahuga ja sõida vaikselt', 'olgu su pohmell lühike', 'ja hoia oma sõpru']); punkt(K, 'onn', 70, 'said õnnistuse kaasa'); }, 1.8);
      } }
    }, tapp: []
  });
}
