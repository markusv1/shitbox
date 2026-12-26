// Purtse vassal castle (16th century, restored 1987-90): a thick square house of pale limestone under a tall red tile roof, loopholes, shutters, a wooden stair to the door on the second floor; inside the great hall with its fireplace and the cellar with the stove that warmed it. Frame: the middle of the house, +z out of the door front.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const X0 = -13, X1 = 5.5, Z0 = -11, Z1 = 11.4, KY = 3.2, UX = -8.4, KX = .8;
  const PU = 0x6a4830, PU2 = 0x8a6440, PUNA = 0x8a3226, TUME = 0x22201e, KIVI = 0xbdb6a4, VA = 0xeee8d8, KU = 0xc9a03a, RAUD = 0x8a9096;
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    const kast = (m, x0, y0, z0, x1, y1, z1) => { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); };
    const latt = (m, a, b, r = .06) => { const d = new T.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), u = Math.abs(d.y) > d.length() * .9 ? new T.Vector3(1, 0, 0) : new T.Vector3(0, 1, 0), s = new T.Vector3().crossVectors(d, u).setLength(r), t = new T.Vector3().crossVectors(d, s).setLength(r), p = (q, i, j) => [q[0] + s.x * i + t.x * j, q[1] + s.y * i + t.y * j, q[2] + s.z * i + t.z * j]; for (const [i, j, k, l] of [[1, 1, -1, 1], [-1, 1, -1, -1], [-1, -1, 1, -1], [1, -1, 1, 1]]) nel(m, p(a, i, j), p(b, i, j), p(b, k, l), p(a, k, l)); };
    return { kolm, nel, kast, latt, lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } } };
  };
  let MK, MR, SI;
  const pildid = K => {
    if (MK) return; let s = 11; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    MK = K.tex(256, 256, g => { g.fillStyle = '#9c968a'; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 16; j++) { let x = -r() * 20; while (x < 256) { const w = 12 + r() * 34, v = r(), c = v < .1 ? [176, 156, 128] : v < .4 ? [190, 186, 174] : [214, 210, 198], q = r() * 18 - 9; g.fillStyle = `rgb(${c.map(k => k + q | 0).join()})`; for (const X of [x, x - 256]) g.fillRect(X, j * 16 + 1 + r(), w - 2, 13 + r()); x += w; } } });
    MR = K.tex(128, 128, g => { g.fillStyle = '#7a2c1e'; g.fillRect(0, 0, 128, 128); for (let j = 0; j < 8; j++) for (let i = -1; i < 9; i++) { const q = r() * 30 - 15; g.fillStyle = `rgb(${168 + q | 0},${70 + q / 2 | 0},${46 + q / 3 | 0})`; g.beginPath(); g.roundRect(i * 16 + (j % 2) * 8 + 1, j * 16, 14, 15, [0, 0, 7, 7]); g.fill(); } });
    for (const m of [MK, MR]) { m.map.wrapS = m.map.wrapT = T.RepeatWrapping; m.emissiveIntensity = .06; }
    SI = K.tex(256, 128, g => { g.fillStyle = '#4a2a18'; g.fillRect(0, 0, 256, 128); g.fillStyle = '#e8dcb4'; g.font = 'bold 40px Georgia,serif'; g.textBaseline = 'middle'; g.fillText('PURTSE KINDLUS', 128, 40, 240); g.font = '26px Georgia,serif'; g.fillText('ronida pole lubatud', 128, 92, 240); });
  };
  const uvq = (a, b, c, d) => { const w = Math.hypot(b[0] - a[0], b[2] - a[2]) / 4, v = a[1] / 4, h = (d[1] - a[1]) / 4; return [[0, v], [w, v], [w, v + h], [0, v + h]]; };
  const kivisein = (P, x0, z0, x1, z1, y0, y1) => { const a = [x0, y0, z0], b = [x1, y0, z1], c = [x1, y1, z1], d = [x0, y1, z0]; P.nel(MK, a, b, c, d, uvq(a, b, c, d)); };
  const laik = (P, m, x, y, z, a, w, h, d = .04, u) => { const c = Math.cos(a), s = Math.sin(a), p = (i, j) => [x + i * c + d * s, y + j, z - i * s + d * c]; P.nel(m, p(-w / 2, 0), p(w / 2, 0), p(w / 2, h), p(-w / 2, h), u); };
  const aken = (P, x, y, z, a, w, h, luuk) => { laik(P, VA, x, y - .12, z, a, w + .28, h + .24, .03); laik(P, TUME, x, y, z, a, w, h, .05); laik(P, VA, x, y, z, a, .05, h, .06); laik(P, VA, x, y + h * .55, z, a, w, .05, .06); if (luuk) { const c = Math.cos(a), s = Math.sin(a); for (const k of [-1, 1]) laik(P, PUNA, x + k * (w * .5 + .38) * c, y, z - k * (w * .5 + .38) * s, a, w * .5 + .2, h, .08); } };
  const RINGI = [[X0, Z1], [X1, Z1], [X1, Z0], [X0, Z0]];
  const kere = (P, lahe) => {
    const W = 10.4, se = lahe ? kivisein : (P, x0, z0, x1, z1, y0, y1) => P.nel(0xcdc8b8, [x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0]);
    for (let i = 0; i < 4; i++) { const [ax, az] = RINGI[i], [bx, bz] = RINGI[(i + 1) % 4]; se(P, ax, az, bx, bz, -.6, W); }
    se(P, X1, -.6, 7.6, -.6, -.6, 7.4); se(P, 7.6, -.6, 7.6, Z0, -.6, 7.4); se(P, 7.6, Z0, X1, Z0, -.6, 7.4); P.nel(lahe ? MR : 0x9a4630, [X1, 9.2, -.6], [8, 7.3, -.3], [8, 7.3, -11.4], [X1, 9.2, -11.4]); P.kolm(0xcdc8b8, [X1, 7.4, -.6], [7.6, 7.4, -.6], [X1, 9.1, -.6]); P.kolm(0xcdc8b8, [7.6, 7.4, Z0], [X1, 7.4, Z0], [X1, 9.1, Z0]);
    const e = .7, A = [X0 - e, W - .15, Z1 + e], B = [X1 + e, W - .15, Z1 + e], C = [X1 + e, W - .15, Z0 - e], D = [X0 - e, W - .15, Z0 - e], mx = (X0 + X1) / 2, R1 = [mx, 19.2, 3.6], R2 = [mx, 19.2, -3.2], M = lahe ? MR : 0x9a4630, U = (w, h) => [[0, 0], [w, 0], [w / 2, h]];
    P.kolm(M, A, B, R1, U(10, 6)); P.kolm(M, C, D, R2, U(10, 6)); P.nel(M, B, C, R2, R1, [[0, 0], [12, 0], [8, 6], [4, 6]]); P.nel(M, D, A, R1, R2, [[0, 0], [12, 0], [8, 6], [4, 6]]);
    P.latt(0x7a2c1e, R1, R2, .18); for (const [p, q] of [[A, R1], [B, R1], [C, R2], [D, R2]]) P.latt(0x7a2c1e, p, q, .12);
    for (const [a, b, c, d] of [[A, B], [B, C], [C, D], [D, A]]) P.latt(PU, a, b, .14);
    for (const [x, z] of [[mx - 3.2, 1.5], [mx + 3.2, -2]]) { P.kast(KIVI, x - .55, 13, z - .45, x + .55, 19.6, z + .45); P.kast(PUNA, x - .7, 19.6, z - .6, x + .7, 19.85, z + .6); }
    if (!lahe) return;
    for (const [x, z, a] of [[mx, Z1 - 1.5, 0], [mx, Z0 + 1.5, PI]]) { const c = Math.cos(a); P.kast(VA, x - .7, 12, z - .9 * c - .6, x + .7, 13.4, z - .9 * c + .6); laik(P, TUME, x, 12.2, z - .9 * c + .6 * c, a, .8, .9, .02); P.kolm(PUNA, [x - .95 * c, 13.4, z - .25 * c], [x + .95 * c, 13.4, z - .25 * c], [x, 14.4, z - .25 * c]); }
    const pooled = [[(X0 + X1) / 2, Z1, 0, X1 - X0], [X1, (Z0 + Z1) / 2, H2, Z1 - Z0], [(X0 + X1) / 2, Z0, PI, X1 - X0], [X0, (Z0 + Z1) / 2, -H2, Z1 - Z0]];
    pooled.forEach(([x, z, a, L], i) => {
      const c = Math.cos(a), s = Math.sin(a), q = k => [x + k * c, z - k * s];
      for (const k of [-.36, -.12, .13, .37]) { const [u, v] = q(k * L); if (!(i == 1 && v < -.5)) { if (!(i == 0 && u < -6 && u > -11)) aken(P, u, 4.5, v, a, .8, 1.25, i == 0 || k == .13); aken(P, u, 7.4, v, a, .55, .8); } }
      for (let k = -2; k <= 2; k++) { const [u, v] = q(k * L * .19 + .9); laik(P, TUME, u, 9, v, a, .14, .7); laik(P, TUME, u, 9.28, v, a, .42, .14, .045); }
      for (const k of [-.3, .05]) { const [u, v] = q(k * L); if (i) { laik(P, VA, u, .9, v, a, .5, .75, .03); laik(P, TUME, u, 1, v, a, .28, .55, .05); } }
      if (!(i == 1)) laik(P, VA, x, 3.05, z, a, L, .16, .03);
    });
    for (const [x, y, h] of [[UX, KY, 2.35], [KX, 0, 2.3]]) { laik(P, KIVI, x, y, Z1, 0, 1.9, h + .35, .06); for (let i = 0; i <= 6; i++) { const a = i / 7 * PI, b = (i + 1) / 7 * PI; P.kolm(KIVI, [x, y + h + .3, Z1 + .065], [x + Math.cos(a) * .95, y + h + .3 + Math.sin(a) * .55, Z1 + .065], [x + Math.cos(b) * .95, y + h + .3 + Math.sin(b) * .55, Z1 + .065]); } laik(P, PU, x, y, Z1, 0, 1.35, h, .09); for (const k of [.5, 1.6]) laik(P, TUME, x, y + k, Z1, 0, 1.25, .1, .1); laik(P, KU, x + .42, y + 1.1, Z1, 0, .12, .12, .11); }
    laik(P, SI, -3.5, 1.3, Z1, 0, 2.2, 1.1, .08, [[0, 0], [1, 0], [1, 1], [0, 1]]);
    const tz = Z1 + 1.8;
    P.kast(PU2, UX - 1.6, KY - .2, Z1, UX + 1.6, KY, tz);
    for (let i = 0; i < 12; i++) { const x = UX + 1.6 + i * .42; P.kast(i % 2 ? PU2 : PU, x, KY - (i + 1) * KY / 12 - .12, Z1 + .1, x + .44, KY - (i + 1) * KY / 12 + .04, tz); }
    for (const [x, z] of [[UX - 1.5, tz - .1], [UX + 1.5, tz - .1]]) { P.latt(PU, [x, -.2, z], [x, KY + 2.8, z], .1); }
    P.latt(PU, [UX - 1.6, KY + 1.05, tz], [UX + 1.6, KY + 1.05, tz]); P.latt(PU, [UX + 1.6, KY + 1.05, tz], [UX + 6.6, 1.05, tz]); P.latt(PU, [UX - 1.6, KY + 1.05, tz], [UX - 1.6, KY + 1.05, Z1]); for (let i = 1; i < 5; i++) P.latt(PU, [UX + 1.6 + i * 1.26, KY - i * .8, tz], [UX + 1.6 + i * 1.26, KY + 1.05 - i * .8, tz], .05);
    P.nel(MR, [UX - 1.9, KY + 2.7, tz + .4], [UX + 1.9, KY + 2.7, tz + .4], [UX + 1.9, KY + 3.5, Z1 + .05], [UX - 1.9, KY + 3.5, Z1 + .05], [[0, 0], [2, 0], [2, 1.2], [0, 1.2]]);
  };
  const hoov = (K, P) => {
    P.nel(0xa89c88, [KX - 1, .05, 26], [KX + 1, .05, 26], [KX + 1, .05, Z1], [KX - 1, .05, Z1]); P.nel(0xa89c88, [-3.8, .06, 14.4], [KX - 1, .06, 14.4], [KX - 1, .06, 12.6], [-3.8, .06, 12.6]);
    for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2, b = (i + 1) / 8 * PI * 2, p = (t, y) => [7 + Math.sin(t) * .9, y, 17 + Math.cos(t) * .9]; P.nel(MK, p(a, -.2), p(b, -.2), p(b, .9), p(a, .9), [[0, 0], [.18, 0], [.18, .3], [0, .3]]); P.kolm(0x1a2a34, [7, .7, 17], p(a, .7), p(b, .7)); }
    for (const s of [-1, 1]) P.latt(PU, [7 + s * .85, 0, 17], [7 + s * .85, 2.3, 17], .09); P.latt(PU, [6.1, 1.8, 17], [7.9, 1.8, 17], .07); P.nel(MR, [5.8, 2.1, 17.8], [8.2, 2.1, 17.8], [8.2, 2.8, 17], [5.8, 2.8, 17]); P.nel(MR, [8.2, 2.1, 16.2], [5.8, 2.1, 16.2], [5.8, 2.8, 17], [8.2, 2.8, 17]);
    K.ring(7, 17, 1, -1, 1.2);
    for (const [x0, x1] of [[-15, -2], [3.6, 11]]) { kivisein(P, x0, 24.4, x1, 24.4, -.3, .8); kivisein(P, x1, 23.9, x0, 23.9, -.3, .8); P.nel(KIVI, [x0, .8, 24.4], [x1, .8, 24.4], [x1, .8, 23.9], [x0, .8, 23.9]); K.takista(x0, -.5, 23.9, x1, .9, 24.4); }
    for (const [x, z] of [[3.6, 12.3], [4.5, 12.4], [4, 13.2]]) K.asi('tynn', x, z, 0);
  };
  const ukse = (P, x, y, z, a) => { laik(P, KIVI, x, y, z, a, 1.7, 2.55, .02); laik(P, PU, x, y, z, a, 1.3, 2.3, .04); laik(P, TUME, x, y + 1.6, z, a, 1.2, .09, .05); laik(P, TUME, x, y + .45, z, a, 1.2, .09, .05); };
  const karp = (K, P, x0, x1, z0, z1, y, h, m, porand, lagi) => {
    K.pind(x0, z0, x1, z1, y); K.box(x0, y - .2, z0, x1, y, z1, K.mat(porand), false); K.box(x0, y + h, z0, x1, y + h + .15, z1, K.mat(lagi), false);
    for (const [a, b, c, d] of [[x0 - .3, z0, x0, z1], [x1, z0, x1 + .3, z1], [x0, z0 - .3, x1, z0], [x0, z1, x1, z1 + .3]]) K.takista(a, y, b, c, y + h, d);
    const se = m === 1 ? (a, b, c, d) => kivisein(P, a, b, c, d, y, y + h) : (a, b, c, d) => P.nel(m, [a, y, b], [c, y, d], [c, y + h, d], [a, y + h, b]);
    se(x0, z0, x1, z0); se(x1, z1, x0, z1); se(x0, z1, x0, z0); se(x1, z0, x1, z1);
  };
  const leegid = (K, x, y, z, a, n) => { const g = new T.Group(); for (let i = 0; i < n; i++) { const c = new T.Mesh(new T.ConeGeometry(.13, .6 + (i % 3) * .18, 5), new T.MeshBasicMaterial({ color: [0xff8a20, 0xffc040, 0xe85010][i % 3] })); c.position.set((i - (n - 1) / 2) * .2, .3 + (i % 3) * .08, (i % 2) * .08); g.add(c); } g.position.set(x, y, z); g.rotation.y = a; K.g.add(g); K.lahti(g); K.tick((dt, t) => g.children.forEach((c, i) => c.scale.y = 1 + Math.sin(t * 7 + i * 2.1) * .15)); return g; };

  Koht({
    id: 'purtse_kindlus', nimi: 'Purtse kindlus', x: 129003.2, z: -2641, a: 2.513, r: 45, kaugus: 700, etak: [507532], takso: [128965, -2590, 0],
    valis(K) {
      pildid(K); const G = () => K.G, o = K.o, P = Pliiats(K); kere(P, 1); hoov(K, P); P.lopp();
      K.takista(X0, -2, Z0, X1, 12, Z1); K.takista(X1, -2, Z0, 7.6, 8, -.6);
      const tz = Z1 + 1.8, a = UX + 1.6, b = a + 5.04;
      K.pind(UX - 1.6, Z1, a, tz, KY); K.pind(a, Z1, b, tz, x => KY * (1 - (x - a) / 5.04));
      K.takista(UX - 1.7, -1, Z1, UX - 1.55, KY + 1.1, tz); K.takista(UX - 1.6, KY - .5, tz, a, KY + 1.1, tz + .12);
      for (let i = 0; i < 6; i++) { const x = a + i * .84, y = KY * (1 - i / 6); K.takista(x, y - 1.2, tz, x + .84, y + .9, tz + .12); K.takista(x, -1, Z1, x + .84, y - .9, tz); }
      K.uks(UX, Z1 + .15, 0, { to: 'saal', label: 'Astu saali', y: KY, w: 1.5 });
      K.uks(KX, Z1 + .15, 0, { to: 'kelder', label: 'Mine keldrisse', w: 1.5 });
      const vaht = K.inimene({ x: -1.6, z: 16, a: .3, nimi: 'linnusehoidja Mart', pose: 'seisab', jutt: ['uks on üleval. vanasti tõmmati redel ära', 'all on kelder, sealt köeti saali', 'see maja on mitu korda maha põlenud', 'seinad on paksemad kui su sõber', 'katus on uus, kivid samast karjäärist'], look: { top: 0x5a4030, hair: 0x9a9a9a, age: 62 } });
      K.tegu({ id: 'kaev', x: 7, z: 18.6, r: 1.6, label: 'Viska münt kaevu', fn: () => { const g = G(); if (!g.maksa(1)) return g.say(g.P, 'taskus on ainult nööp', 2.2); g.say(g.P, K.pick(['soovin, et opel käiks', 'soovin külma õlut', 'PLÄRTS. soov on tehtud']), 2.6); g.fx('splash'); if (!o.munt) { o.munt = 1; g.add(50, 'soovisid midagi kaevu'); } } });
      K.tegu({ id: 'redel', x: -3.5, z: 14, r: 1.6, label: 'Loe silti', fn: () => G().say(G().P, K.pick(['ronida ei tohi. kahju', 'ehitatud 16. sajandil', 'trepp on kõrval, ole mees']), 2.4) });
    },
    kauge(K) { World.ground(129003.2, -2641); const P = Pliiats(K); kere(P, 0); P.lopp(); },
    sees: {
      saal: { h: 4.6, valgus: { taevas: 0xffe8c8, maa: 0x6a5444 }, tee(K) {
        pildid(K); const G = () => K.G, o = K.o, P = Pliiats(K), x0 = -12.4, x1 = 4.9, z0 = -10.4, z1 = 10.8, Y = KY, h = 4.6;
        const tegu = (id, x, z, label, fn, r = 1.5) => K.tegu({ id, x, z, y: Y, r, label, fn });
        karp(K, P, x0, x1, z0, z1, Y, h, 0xe6dcc2, 0x8a5f3a, 0x5a3c24);
        for (let z = z0 + 2; z < z1; z += 3) P.kast(PU, x0, Y + h - .35, z - .16, x1, Y + h - .02, z + .16);
        for (let i = 0; i < 12; i++) P.nel(i % 2 ? 0x8a5f3a : 0x7a5232, [x0 + i * 1.44, Y + .005, z1], [x0 + i * 1.44 + 1.44, Y + .005, z1], [x0 + i * 1.44 + 1.44, Y + .005, z0], [x0 + i * 1.44, Y + .005, z0]);
        for (const z of [-6, 0, 6]) for (const [x, a] of [[x0, H2], [x1, -H2]]) { const s = Math.sin(a); laik(P, KIVI, x, Y + .9, z, a, 1.7, 2.4, .02); laik(P, K.mat(0x9cc4e0, { emissive: 0x405868 }), x, Y + 1.1, z, a, 1.1, 1.9, .04); laik(P, PU, x, Y + 1.1, z, a, .08, 1.9, .05); laik(P, PU, x, Y + 2.2, z, a, 1.1, .08, .05); P.kast(KIVI, Math.min(x, x + s * .25), Y + .9, z - .9, Math.max(x, x + s * .25), Y + 1.02, z + .9); }
        ukse(P, UX, Y, z1, PI); K.uks(UX, z1 - .1, PI, { to: null, label: 'Mine õue', y: Y, w: 1.5 });
        ukse(P, KX, Y, z1, PI); K.uks(KX, z1 - .1, PI, { to: 'kelder', label: 'Mine keldritrepist', y: Y, w: 1.5 });
        const fx = -3.8;
        for (const s of [-1, 1]) P.kast(KIVI, fx + s * 1.9 - .35, Y, z0, fx + s * 1.9 + .35, Y + 2.2, z0 + 1.1);
        P.kast(KIVI, fx - 2.5, Y + 2.2, z0, fx + 2.5, Y + 2.6, z0 + 1.3); P.kast(VA, fx - 2.6, Y + 2.6, z0, fx + 2.6, Y + 2.75, z0 + 1.4);
        P.nel(KIVI, [fx - 2.2, Y + 2.75, z0 + 1.2], [fx + 2.2, Y + 2.75, z0 + 1.2], [fx + 1, Y + h, z0 + .7], [fx - 1, Y + h, z0 + .7]); P.kolm(KIVI, [fx + 2.2, Y + 2.75, z0 + 1.2], [fx + 2.2, Y + 2.75, z0], [fx + 1, Y + h, z0 + .7]); P.kolm(KIVI, [fx - 2.2, Y + 2.75, z0], [fx - 2.2, Y + 2.75, z0 + 1.2], [fx - 1, Y + h, z0 + .7]);
        laik(P, TUME, fx, Y, z0, 0, 3.1, 2.2, .02); P.kast(0x44403a, fx - 1.9, Y, z0, fx + 1.9, Y + .15, z0 + 1.4);
        for (const [a, b] of [[-1, .1], [1, -.1], [.3, .25]]) P.latt(0x3a2414, [fx - .8 * a, Y + .25, z0 + .5 + b], [fx + .8 * a, Y + .3, z0 + .5 - b], .11);
        leegid(K, fx, Y + .25, z0 + .55, 0, 7); K.valgus(fx, Y + 1.2, z0 + 1.8, 0xff8a30, 10, 10); K.takista(fx - 2.3, Y, z0, fx + 2.3, Y + 2.6, z0 + 1.4);
        P.kolm(PUNA, [fx - .5, Y + 2.15, z0 + 1.32], [fx + .5, Y + 2.15, z0 + 1.32], [fx, Y + 2.58, z0 + 1.32]);
        tegu('kamin', fx, z0 + 2.3, 'Soojenda end', () => { const g = G(); g.say(g.P, K.pick(['tagumik soe, elu hea', 'siin võiks vorsti grillida', 'vanad mehed teadsid, kuidas elada']), 2.6); if (!o.soe) { o.soe = 1; g.add(60, 'soojendasid rüütlitulel'); } }, 1.7);
        for (const [x, c] of [[-10.2, PUNA], [-7.4, 0x2a4a7a], [-.4, 0x2a4a7a], [2.6, PUNA]]) { P.latt(KU, [x - .65, Y + 3.9, z0 + .12], [x + .65, Y + 3.9, z0 + .12], .04); laik(P, c, x, Y + 2, z0, 0, 1.1, 1.9, .06); P.kolm(c, [x - .55, Y + 2, z0 + .06], [x, Y + 1.55, z0 + .06], [x + .55, Y + 2, z0 + .06]); laik(P, KU, x, Y + 2.8, z0, 0, .5, .5, .07); }
        P.kast(PU2, -5.1, Y + .72, -4, -2.5, Y + .82, 3.4); for (const z of [-3.4, 0, 2.8]) P.kast(PU, -4.6, Y, z - .1, -3, Y + .72, z + .1); K.takista(-5.1, Y, -4, -2.5, Y + .82, 3.4);
        for (const x of [-5.9, -1.7]) { P.kast(PU, x - .2, Y + .4, -3.8, x + .2, Y + .47, 3.2); for (const z of [-3.4, -.3, 2.8]) P.kast(PU, x - .12, Y, z - .08, x + .12, Y + .4, z + .08); K.takista(x - .2, Y, -3.8, x + .2, Y + .45, 3.2); }
        for (const [x, z, a] of [[-5.9, -1.5, H2], [-5.9, 1.5, H2], [-1.7, -1.5, -H2], [-1.7, 1.5, -H2]]) K.iste(x, z, a, { h: .47, y: Y });
        for (let z = -3.2; z < 3; z += 1.25) for (const x of [-4.6, -3]) { P.kast(0x9a9ea4, x - .2, Y + .82, z - .2, x + .2, Y + .85, z + .2); P.kast(KU, x - .05, Y + .82, z + .3, x + .09, Y + 1.02, z + .44); }
        P.kast(0x8a4a20, -4.1, Y + .82, -.5, -3.5, Y + 1.05, .5); for (const z of [-2.2, 2]) { P.kast(KU, -3.85, Y + .82, z - .05, -3.75, Y + 1.15, z + .05); P.kast(VA, -3.83, Y + 1.15, z - .03, -3.77, Y + 1.4, z + .03); P.kast(K.mat(0xffd060, { emissive: 0x806020 }), -3.82, Y + 1.4, z - .02, -3.78, Y + 1.5, z + .02); }
        P.kast(PU, -4.3, Y, -5.3, -3.3, Y + .5, -4.55); P.kast(PU, -4.35, Y + .5, -5.4, -3.25, Y + 1.7, -5.25); P.kast(PUNA, -4.2, Y + .5, -5.25, -3.4, Y + .58, -4.6); K.takista(-4.35, Y, -5.4, -3.25, Y + 1.7, -5.15); K.iste(-3.8, -4.9, 0, { h: .58, y: Y });
        tegu('troon', -3.8, -5.9, 'Istu isanda toolile', () => { const g = G(); g.say(g.P, K.pick(['MINA OLEN PURTSE ISAND', 'tooge mulle õlut, talupojad', 'tool on kõva, võim ka']), 2.8); if (!o.isand) { o.isand = 1; g.add(90, 'olid hetke Purtse isand'); } });
        tegu('moodu', -1.2, .2, 'Joo mõdu 4 €', () => { const g = G(); if (!g.maksa(4)) return g.say(emand, 'võlgu jooja läheb keldrisse', 2.4); g.take('beer'); g.say(emand, K.pick(['mõdu. õlle nime all, ära kaeba', 'joo, aga sarve ära varasta']), 2.6); }, 1.3);
        const emand = K.inimene({ x: .2, z: -.4, y: Y, a: -H2, nimi: 'emand Kersti', pose: 'seisab', jutt: ['tere tulemast minu saali', 'kahvlit pole veel leiutatud', 'põrand on soe, kelder kütab', 'mu mees läks 1533 poodi', 'laud mahutab kakskümmend, kui keegi ei mölise'], look: { top: 0x7a1f34, hair: 0xb87830, age: 41, female: 1 } });
        K.inimene({ x: 2.6, z: -8, y: Y, a: -.6, nimi: 'pillimees Juss', pose: 'seisab', jutt: ['torupilli ei võtnud, naabrite pärast', 'tean kahte lugu. teine on sama', 'mängin vorsti eest'], look: { top: 0x3a5a34, hair: 0x5a3a1a, age: 33 } });
        tegu('laul', 2, -6.8, 'Telli lugu', () => { const g = G(); g.fx('accordion'); g.say(g.P, 'TRALLALLAA', 2.2); if (!o.lugu) { o.lugu = 1; g.add(50, 'tellisid rüütliloo'); } });
        { const x = 3.9, z = 8.8; P.kast(0x44403a, x - .45, Y, z - .45, x + .45, Y + .15, z + .45); for (const s of [-.14, .14]) P.kast(RAUD, x + s - .09, Y + .15, z - .1, x + s + .09, Y + .95, z + .1); P.kast(RAUD, x - .3, Y + .95, z - .18, x + .3, Y + 1.6, z + .18); for (const s of [-.4, .4]) P.kast(RAUD, x + s - .08, Y + .9, z - .09, x + s + .08, Y + 1.55, z + .09); P.kast(RAUD, x - .17, Y + 1.66, z - .17, x + .17, Y + 2, z + .17); P.kast(TUME, x - .18, Y + 1.8, z - .18, x + .12, Y + 1.85, z - .165); P.kast(PUNA, x - .03, Y + 2, z - .12, x + .03, Y + 2.25, z + .12); P.latt(PU, [x - .55, Y, z], [x - .55, Y + 2.3, z], .03); K.takista(x - .6, Y, z - .45, x + .5, Y + 2, z + .45);
          tegu('ruutel', x - .9, z - .5, 'Koputa rüütlile', () => { const g = G(), n = o.koll = (o.koll || 0) + 1; g.fx('clank'); g.say(g.P, ['KÕMM. tühi', 'ikka tühi', 'ta vist vaatas mind'][Math.min(2, n - 1)], 2.4); if (n == 3) g.add(40, 'tülitasid tühja rüütlit'); }); }
        for (const z of [-4.5, 4.5]) { P.latt(TUME, [-3.8, Y + h - .3, z], [-3.8, Y + 3.3, z], .025); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2, b = (i + 1) / 8 * PI * 2; P.latt(TUME, [-3.8 + Math.sin(a) * .8, Y + 3.3, z + Math.cos(a) * .8], [-3.8 + Math.sin(b) * .8, Y + 3.3, z + Math.cos(b) * .8], .04); P.kast(K.mat(0xffd060, { emissive: 0x806020 }), -3.83 + Math.sin(a) * .8, Y + 3.34, z - .03 + Math.cos(a) * .8, -3.77 + Math.sin(a) * .8, Y + 3.52, z + .03 + Math.cos(a) * .8); } }
        P.lopp(); K.valgus(-4, Y + 3, -3, 0xffd8a0, 9, 14); K.valgus(-5, Y + 3, 6, 0xffe4c0, 8, 14);
      } },
      kelder: { h: 2.9, valgus: { taevas: 0xc8b8a0, maa: 0x40342c }, tee(K) {
        pildid(K); const G = () => K.G, o = K.o, P = Pliiats(K), x0 = -9, x1 = 4.9, z0 = -4, z1 = 10.8, h = 3;
        const tegu = (id, x, z, label, fn, r = 1.5) => K.tegu({ id, x, z, r, label, fn });
        karp(K, P, x0, x1, z0, z1, 0, h, 1, 0x6a6258, 0x8a8478);
        for (const x of [-4.4, .3]) { P.kast(KIVI, x - .3, 0, 2.7, x + .3, 2.2, 3.3); K.takista(x - .3, 0, 2.7, x + .3, 2.2, 3.3); for (const [a, b] of [[-2.3, 0], [2.3, 0], [0, -2.6], [0, 2.6]]) P.latt(KIVI, [x, 2.1, 3], [x + a, h, 3 + b], .22); }
        ukse(P, KX, 0, z1, PI); K.uks(KX, z1 - .1, PI, { to: null, label: 'Mine õue', w: 1.5 });
        ukse(P, x0, 0, 8, H2); K.uks(x0 + .1, 8, H2, { to: 'saal', label: 'Mine saali', w: 1.5 });
        { const x = -5, z = z0 + 1.1; P.kast(0x8a5a44, x - 1.6, 0, z - 1.1, x - 1, 1.8, z + .9); P.kast(0x8a5a44, x + 1, 0, z - 1.1, x + 1.6, 1.8, z + .9); P.kast(0x8a5a44, x - 1.6, 1.3, z - 1.1, x + 1.6, 1.8, z + .9); laik(P, TUME, x, 0, z - 1.05, 0, 2, 1.3, .02); K.takista(x - 1.6, 0, z - 1.1, x + 1.6, 1.8, z + .9);
          for (let i = 0; i < 14; i++) { const X = x - .9 + (i % 5) * .45, Y = 1.82 + (i / 5 | 0) * .18, Z = z - .5 + (i % 3) * .35; P.kast(i % 4 ? 0x55504a : K.mat(0xd05020, { emissive: 0x701800 }), X - .18, Y, Z - .16, X + .18, Y + .24, Z + .16); }
          leegid(K, x, .1, z + .1, 0, 6); K.valgus(x, 1, z + 1.5, 0xff6a20, 9, 9);
          tegu('ahi', x, z + 1.9, 'Viska halg ahju', () => { const g = G(); g.fx('sizzle'); g.say(g.P, K.pick(['nüüd on isandal soe', 'see küte võidab radiaatori', 'kulm sai pruuniks']), 2.4); if (!o.halg) { o.halg = 1; g.add(70, 'kütsid linnust'); } }, 1.6); }
        K.asi('puuriit', -7.8, -.5, H2);
        for (const [x, z] of [[3.9, -2.8], [3.9, -1.5], [3.9, -.2], [2.6, -3], [3.9, 1.1]]) K.asi('tynn', x, z, 0);
        tegu('vaat', 2.7, -.6, 'Koputa tünnile', () => { const g = G(); g.say(g.P, K.pick(['kõlab täis', 'see on tühi. tragöödia', 'keegi koputas vastu']), 2.4); });
        tegu('maitse', 2.4, 1.3, 'Maitse keldriõlut 3 €', () => { const g = G(); if (!g.maksa(3)) return g.say(g.P, 'tasku on sama tühi kui tünn', 2.4); g.take('beer'); g.say(g.P, 'aastakäik 1533', 2.4); });
        P.kast(PU, -8.6, 0, 3.4, -7.8, .6, 4.9); P.kast(TUME, -8.62, .6, 3.4, -7.78, .72, 4.9); P.kast(KU, -7.8, .35, 4.05, -7.76, .55, 4.25); K.takista(-8.7, 0, 3.4, -7.8, .75, 4.9);
        const vaim = new T.Group(), VM = K.mat(0xe8ecf0, { emissive: 0x505864 }); K.mesh(new T.ConeGeometry(.42, 1.5, 9), VM, 0, .85, 0, vaim); K.mesh(new T.SphereGeometry(.22, 9, 7), VM, 0, 1.62, 0, vaim); for (const s of [-.08, .08]) K.mesh(new T.SphereGeometry(.035, 5, 4), K.mat(TUME), s, 1.66, .2, vaim); vaim.position.set(-7, 0, 1.6); vaim.rotation.y = H2; vaim.visible = false; K.g.add(vaim); K.lahti(vaim);
        let aeg = 0; K.tick((dt, t) => { if (!vaim.visible) return; aeg -= dt; vaim.position.y = .15 + Math.sin(t * 2) * .12; if (aeg <= 0) vaim.visible = false; });
        tegu('kirst', -7.1, 4.2, 'Ava kirst', () => { const g = G(); vaim.visible = true; aeg = 4; g.say(g.P, K.pick(['AAI. kummitus', 'ta küsis suitsu v', 'kirstus oli ainult vaim ja sokk']), 2.8); if (!o.vaim) { o.vaim = 1; g.add(100, 'äratasid linnuse vaimu'); } });
        P.lopp(); K.valgus(-1, 2.5, 6, 0xffd0a0, 8, 12);
      } }
    }, tapp: []
  });
}
