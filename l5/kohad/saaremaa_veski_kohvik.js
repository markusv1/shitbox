// Tuuliku kõrts in Kuressaare: a tavern in a real Dutch windmill: limestone foot, a gallery, a shingled tower with slowly turning sails and low stone wings; eat inside or on the gallery under the sails. Frame: the mill's footprint, +z the yard (south-west).
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, KIVI = 0xc9c4b2, KIVI2 = 0xaaa593, PUU = 0x6e4a2c, PUU2 = 0x5d3d24, TUME = 0x3a281a, KATUS = 0xa2432f, KATUS2 = 0x8c3828, VALGE = 0xf0ead8, RAUD = 0x2e3034;
  const TX = -2, R = 6, Y = 4.35; // tower's middle, the radius of its stone foot, the gallery floor
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = []); q.push(...a, ...b, ...c); };
    const nel = (m, a, b, c, d) => { kolm(m, a, b, c); kolm(m, a, c, d); };
    return { kolm, nel,
      kast(m, x0, y0, z0, x1, y1, z1) { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      toru(m, x, y, z, r0, r1, h, n = 8, a0 = 0) { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } },
      lopp() { for (const [m, p] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.computeVertexNormals(); K.mesh(g, m); } } };
  };
  const asi = (P, x, y, z, a, w, h, col, d = .06) => { const c = Math.cos(a), s = Math.sin(a), p = (i, j) => [x + i * c + d * s, y + j, z - i * s + d * c]; P.nel(col, p(-w / 2, 0), p(w / 2, 0), p(w / 2, h), p(-w / 2, h)); };
  const aken = (P, x, y, z, a, w, h) => { asi(P, x, y - .08, z, a, w + .2, h + .16, VALGE, .04); asi(P, x, y, z, a, w, h, 0x2c3e4a, .07); asi(P, x, y, z, a, .07, h, VALGE, .09); asi(P, x, y + h * .6, z, a, w, .07, VALGE, .09); };
  // a low stone house with a red gable roof, ridge along its longer side
  const tiib = (P, x0, z0, x1, z1, H, lahe) => {
    P.kast(KIVI, x0, -3, z0, x1, H, z1); const r = 2.6, o = .35;
    if (x1 - x0 > z1 - z0) { const zm = (z0 + z1) / 2; P.nel(KATUS, [x0 - o, H, z1 + o], [x1 + o, H, z1 + o], [x1 + o, H + r, zm], [x0 - o, H + r, zm]); P.nel(KATUS2, [x1 + o, H, z0 - o], [x0 - o, H, z0 - o], [x0 - o, H + r, zm], [x1 + o, H + r, zm]); P.kolm(KIVI2, [x1, H, z1], [x1, H, z0], [x1, H + r, zm]); P.kolm(KIVI2, [x0, H, z0], [x0, H, z1], [x0, H + r, zm]); }
    else { const xm = (x0 + x1) / 2; P.nel(KATUS, [x1 + o, H, z1 + o], [x1 + o, H, z0 - o], [xm, H + r, z0 - o], [xm, H + r, z1 + o]); P.nel(KATUS2, [x0 - o, H, z0 - o], [x0 - o, H, z1 + o], [xm, H + r, z1 + o], [xm, H + r, z0 - o]); P.kolm(KIVI2, [x0, H, z1], [x1, H, z1], [xm, H + r, z1]); P.kolm(KIVI2, [x1, H, z0], [x0, H, z0], [xm, H + r, z0]); }
    if (!lahe) return;
    for (let x = x0 + 2; x <= x1 - 1.5; x += 3) { if (Math.hypot(x - TX, z1) > R + 1) aken(P, x, 1, z1, 0, 1, 1.3); aken(P, x, 1, z0, PI, 1, 1.3); }
    for (let z = z0 + 2; z <= z1 - 1.5; z += 3.2) { aken(P, x1, 1, z, H2, 1, 1.3); aken(P, x0, 1, z, -H2, 1, 1.3); }
  };
  const nurk = i => PI / 8 + i * PI / 4, pt = (r, i, y) => [TX + Math.sin(nurk(i)) * r, y, Math.cos(nurk(i)) * r];
  const veski = (P, lahe) => {
    tiib(P, -16.5, -12, -7, 3, 3.2, lahe); tiib(P, -7, -12, 8, -5, 3, lahe); tiib(P, 8, -9, 20, 6.5, 3.2, lahe);
    P.toru(KIVI, TX, -3, 0, R + .15, R, 7.2, 8, PI / 8);
    P.toru(PUU2, TX, 4.2, 0, 7.6, 7.6, .15, 8, PI / 8);
    for (let i = 0; i < 8; i++) P.nel(i % 2 ? PUU : PUU2, pt(4.8, i, 4.2), pt(4.8, i + 1, 4.2), pt(3.3, i + 1, 12.6), pt(3.3, i, 12.6));
    P.toru(TUME, TX, 12.6, 0, 3.8, 3.3, 1.2, 8, PI / 8); P.toru(RAUD, TX, 13.8, 0, 3.3, 0, 2.6, 8, PI / 8);
    if (!lahe) return;
    for (let i = 0; i < 8; i++) { const a = i * PI / 4, s = Math.sin(a), c = Math.cos(a); // windows, shingle lines, railing
      if (i) aken(P, TX + s * R * .93, 1.1, c * R * .93, a, 1, 1.4);
      if (i % 2) { aken(P, TX + s * 4.22, 5.6, c * 4.22, a, .8, 1.1); aken(P, TX + s * 3.48, 9.4, c * 3.48, a, .7, .9); }
      for (let k = 1; k < 7; k++) { const y = 4.2 + k * 1.2, r = 4.82 - k * 1.2 / 8.4 * 1.5; P.nel(TUME, pt(r + .01, i, y), pt(r + .01, i + 1, y), pt(r - .005, i + 1, y + .07), pt(r - .005, i, y + .07)); }
      const A = pt(7.5, i, 0), B = pt(7.5, i + 1, 0);
      for (let k = 0; k < 4; k++) { const x = A[0] + (B[0] - A[0]) * k / 4, z = A[2] + (B[2] - A[2]) * k / 4; P.kast(PUU, x - .06, 4.35, z - .06, x + .06, 5.4, z + .06); }
      for (const y of [5.3, 4.85]) { P.nel(PUU, [A[0], y, A[2]], [B[0], y, B[2]], [B[0], y + .1, B[2]], [A[0], y + .1, A[2]]); P.nel(PUU, [B[0], y, B[2]], [A[0], y, A[2]], [A[0], y + .1, A[2]], [B[0], y + .1, B[2]]); }
      const F = pt(7.1, i, 4.2), D = pt(5.95, i, 2.2); for (let k = 0; k < 5; k++) { const x = D[0] + (F[0] - D[0]) * k / 4, y = D[1] + (F[1] - D[1]) * k / 4, z = D[2] + (F[2] - D[2]) * k / 4; P.kast(PUU2, x - .14, y - .25, z - .14, x + .14, y + .2, z + .14); } }
  };
  // the sails: a lattice on four arms, turning round the axle that looks at +z
  const tiivad = (K, lahe) => {
    const g = new T.Group(); g.position.set(TX, 13.35, 5.3); g.scale.set(.9, .9, 1); K.g.add(g);
    const b = (p, w, h, d, c, x, y, z = 0) => K.mesh(new T.BoxGeometry(w, h, d), K.mat(c), x, y, z, p);
    for (let i = 0; i < 4; i++) { const t = new T.Group(); t.rotation.z = i * H2 + .4; g.add(t); b(t, .28, 7.6, .2, PUU2, 0, 3.8);
      if (lahe) { for (let y = 1.8; y <= 7.5; y += .7) b(t, 1.7, .1, .08, VALGE, .85, y); for (const x of [.9, 1.65]) b(t, .08, 5.9, .08, VALGE, x, 4.55); } else b(t, 1.6, 5.9, .06, 0xd8d2c0, .85, 4.55); }
    b(g, .7, .7, .9, RAUD, 0, 0, -.2); b(g, .5, .5, 1.6, PUU2, 0, 0, -1.2);
    return g;
  };
  const poorlevad = K => { const g = tiivad(K, 1); K.lahti(g); K.tick((dt, t) => { g.rotation.z = -t * .35; }); };
  const asjad = K => { const I = K.G.item; if (!I) return; const toit = (n, f) => ({ n, sook: 1, make: () => { const g = new T.Group(); const m = (geo, c, x, y, z) => { const q = new T.Mesh(geo, K.mat(c)); q.position.set(x, y, z); g.add(q); return q; }; f(m); return g; } });
    I.saaremaa_kiluleib ||= toit('kiluleib', m => { m(new T.BoxGeometry(.2, .05, .12), 0x3a2418, 0, .05, 0); m(new T.BoxGeometry(.17, .025, .035), 0xb8c4cc, 0, .09, .02); m(new T.BoxGeometry(.05, .02, .05), 0xf2e08a, -.04, .09, -.03); });
    I.saaremaa_koduolu ||= { n: 'Saaremaa koduõlu', joob: 11, make: () => { const g = new T.Group(); const q = new T.Mesh(new T.CylinderGeometry(.075, .065, .18, 9), K.mat(0x9a6a34)); q.position.y = .1; g.add(q); const v = new T.Mesh(new T.CylinderGeometry(.078, .078, .04, 9), K.mat(0xf2ead4)); v.position.y = .21; g.add(v); return g; } };
  };
  const kord = (K, k, l) => l[(K.o[k] = ((K.o[k] ?? -1) + 1) % l.length)];
  const maaT = K => (x, z) => { const [X, Z] = K.linna(x, z); return World.ground(X, Z) - World.ground(-130678, 130187); };
  const osta = (K, kes, id, x, z, y, label, hind, k, utl, p, r = 1.2) => K.tegu({ id, x, z, y, r, label: `${label}, ${hind} €`, fn: () => { const g = K.G; if (!g.maksa?.(hind)) return g.say(kes, 'raha enne, toit pärast', 2); g.take?.(k); g.say(kes, utl, 2.4); if (!K.o[id]) { K.o[id] = 1; g.add(30, p); } } });

  function valis(K) {
    asjad(K); const P = Pliiats(K), maa = maaT(K), G = () => K.G;
    veski(P, 1); poorlevad(K);
    // door and sign
    asi(P, TX, -.1, R * .925 + .02, 0, 1.6, 2.6, VALGE, .12); asi(P, TX, 0, R * .925 + .02, 0, 1.3, 2.4, TUME, .16); P.kast(0xd8b050, TX + .35, 1.1, R * .925 + .16, TX + .46, 1.2, R * .925 + .24);
    const s = K.silt('TUULIKU KÕRTS', 3.6, .65, { bg: '#4a2e1c', fg: '#f6e6b0' }); s.position.set(TX, 3.2, R * .94 + .15);
    K.pind(TX - 1.2, R * .9, TX + 1.2, R + 1.4, (x, z) => Math.max(maa(x, z), .04));
    K.takista(-16.5, -3, -12, -7, 6, 3); K.takista(-7, -3, -12, 8, 6, -5); K.takista(8, -3, -9, 20, 6, 6.5);
    K.ring(TX, 0, R * .94, -3, 16); for (let i = -1; i <= 1; i += 2) K.takista(TX + i * 3.4 - .8, -3, 3, TX + i * 3.4 + .8, 4, 4.4);
    // tables in the yard, a millstone and barrels
    const laud = (x, z) => { const y = maa(x, z); P.toru(PUU2, x, y - .2, z, .1, .1, .92, 6); P.toru(PUU, x, y + .72, z, .65, .65, .07, 9); K.ring(x, z, .6, y - .5, y + .85); for (const s of [-1, 1]) { const X = x + s * 1.05; P.toru(PUU, X, y - .2, z, .24, .2, .67, 8); K.iste(X, z, -s * H2, { h: .47, y }); } };
    laud(3.5, 9.5); laud(-7, 9);
    { const x = 4.4, z = 6.6, y = maa(x, z); P.toru(0x9a968a, x - .2, y, z, .9, .9, .3, 12); P.toru(RAUD, x - .2, y + .3, z, .15, .15, .03, 8); K.ring(x - .2, z, .9, y - .5, y + .35); }
    for (const [x, z] of [[9, 7.3], [10.1, 7.2], [-10, 3.8]]) { const y = maa(x, z); P.toru(PUU, x, y - .1, z, .42, .5, .6, 9); P.toru(PUU, x, y + .5, z, .5, .42, .55, 9); P.toru(RAUD, x, y + .45, z, .52, .52, .1, 9); K.ring(x, z, .52, y - .5, y + 1.1); }
    P.lopp();
    K.uks(TX, R * .94 + .08, 0, { to: 'trahter', label: 'Astu veskisse', w: 1.4 });
    const mees = K.inimene({ x: 1.4, z: 8, y: maa(1.4, 8), a: -.4, nimi: 'mölder Ants', pose: 'seisab', jutt: ['tuul on, jahu tuleb', 'tiivad ei ole kiikumiseks', 'sees on soe ja õlu', 'vaata ülevalt, rõdu on lahti'], look: { top: 0xd8d0b8, hair: 0x9a9a92, age: 61 } });
    K.tegu({ id: 'tiivad', x: TX + 4, z: 10, r: 2.2, label: 'Vaata tiibu', fn: () => { const g = G(); g.say(g.P, kord(K, 'tiib', ['need päriselt käivad', 'pea hakkab ringi käima', 'nagu Kaku jutud, ring ringis']), 2.4); g.hiljem?.(1.8, () => g.say(mees, 'haarad kinni, lendad Sõrve', 2.4)); if (!K.o.vaatas) { K.o.vaatas = 1; g.add(50, 'vaatasid tuulikutiibu'); } } });
  }
  // ---------- the tavern in the foot of the mill
  function trahter(K) {
    asjad(K); const P = Pliiats(K), G = () => K.G, o = K.o, h = 3.9, r = 5.6, SE = K.mat(0xd9d2bc, { emissive: 0x1e1b14 });
    for (let i = 0; i < 8; i++) { const A = pt(r, i, 0), B = pt(r, i + 1, 0); P.nel(SE, B, A, [A[0], h, A[2]], [B[0], h, B[2]]); P.kolm(i % 2 ? 0x8d6b48 : 0x80603f, [TX, 0, 0], A, B); P.kolm(0x6a4a2c, [B[0], h, B[2]], [A[0], h, A[2]], [TX, h, 0]); const m = [(A[0] + B[0]) / 2, (A[2] + B[2]) / 2]; for (let k = -2; k <= 2; k++) { const x = m[0] + (B[0] - A[0]) * k / 5, z = m[1] + (B[2] - A[2]) * k / 5, d = 1.03; K.takista(TX + (x - TX) * d - .4, 0, z * d - .4, TX + (x - TX) * d + .4, h, z * d + .4); }
      for (let k = 1; k < 5; k++) P.nel(0xbdb49c, [TX + (B[0] - TX) * .995, k * .8, B[2] * .995], [TX + (A[0] - TX) * .995, k * .8, A[2] * .995], [TX + (A[0] - TX) * .995, k * .8 + .04, A[2] * .995], [TX + (B[0] - TX) * .995, k * .8 + .04, B[2] * .995]); }
    K.pind(TX - 5.3, -5.3, TX + 5.3, 5.3, 0);
    for (const z of [-3.2, 0, 3.2]) P.kast(TUME, TX - (z ? 4 : 5.3), h - .3, z - .14, TX + (z ? 4 : 5.3), h - .02, z + .14);
    for (const a of [3 * PI / 4, -3 * PI / 4, -H2, -PI / 4, PI / 4]) aken(P, TX + Math.sin(a) * 5.15, 1.4, Math.cos(a) * 5.15, a + PI, 1.1, 1.2);
    asi(P, TX, 0, 5.15, PI, 1.4, 2.5, TUME, .02);
    // the shaft and the millstones in the middle
    P.toru(PUU2, TX, 0, 0, .28, .28, h, 8); P.toru(0x9a968a, TX, 0, 0, 1.05, 1.05, .45, 12); P.toru(0xb0aca0, TX, .45, 0, .9, .9, .35, 12); K.ring(TX, 0, 1.1, 0, h);
    const hammas = new T.Group(); hammas.position.set(TX, 2.6, 0); K.g.add(hammas); K.mesh(new T.CylinderGeometry(.85, .85, .18, 14), K.mat(PUU), 0, 0, 0, hammas); for (let i = 0; i < 14; i++) { const a = i / 14 * PI * 2; K.mesh(new T.BoxGeometry(.14, .14, .22), K.mat(PUU2), Math.sin(a) * .93, 0, Math.cos(a) * .93, hammas).rotation.y = a; } K.lahti(hammas); K.tick((dt, t) => { hammas.rotation.y = t * .5; });
    // the counter, flour sacks, tables
    const bx = TX - 3.5; P.kast(PUU, bx - .35, 0, -1.6, bx + .35, 1.05, 1.6); P.kast(TUME, bx - .45, 1.05, -1.7, bx + .45, 1.13, 1.7); K.takista(bx - .45, 0, -1.7, bx + .45, 1.15, 1.7); P.kast(PUU2, TX - 5.15, 1.5, -1.4, TX - 4.85, 1.56, 1.4);
    for (let i = 0; i < 7; i++) P.toru(i % 2 ? 0x8a5a24 : 0x6a3a1a, TX - 5, 1.56, -1.2 + i * .4, .09, .09, .24, 7); for (let i = 0; i < 3; i++) { P.toru(0x6a3a1a, bx, 1.13, -1.1 + i * .3, .07, .07, .16, 8); P.toru(0xf2ead4, bx, 1.29, -1.1 + i * .3, .075, .075, .04, 8); } P.kast(0x3a2418, bx - .2, 1.13, .7, bx + .2, 1.24, 1.3);
    for (const [x, z] of [[TX - 2.4, -3.7], [TX - 1.6, -4.1], [TX - 2, -3.9]]) { P.toru(0xc9b48a, x, 0, z, .34, .28, .7, 8); P.toru(0xc0a878, x, .7, z, .28, .08, .2, 8); K.ring(x, z, .34, 0, .9); }
    for (const [x, z] of [[TX + 2.2, 2.6], [TX - 2, 2.9], [TX + 1.8, -2.9]]) { P.toru(PUU2, x, 0, z, .1, .1, .72, 6); P.toru(PUU, x, .72, z, .6, .6, .07, 9); P.toru(0xf2e0a0, x, .79, z, .04, .03, .16, 6); K.ring(x, z, .55, 0, .85); for (const s of [-1, 1]) { const X = x + s * .95; P.toru(PUU, X, 0, z, .22, .18, .47, 8); K.iste(X, z, -s * H2, { h: .47 }); } }
    P.lopp(); K.valgus(TX + 2, 3, 2, 0xffd8a0, 8, 11); K.valgus(TX - 2.5, 3, -1.5, 0xffc880, 7, 10); K.valgus(TX + 1, 2.4, -3.5, 0xffb060, 3, 7);
    K.uks(TX, 5, PI, { to: null, label: 'Mine õue', w: 1.3 });
    K.uks(TX + 5.05, 0, -H2, { to: 'rodu', label: 'Roni rõdule', w: 1.2 });
    for (let i = 0; i < 9; i++) K.mesh(new T.BoxGeometry(.08, .08, .9), K.mat(PUU), TX + 5.1, .3 + i * .42, 0);
    const emand = K.inimene({ x: TX - 4.45, z: 0, a: H2, nimi: 'kõrtsiemand Ülle', pose: 'seisab', jutt: ['istu, veski ei jahvata sind', 'leib on oma ahjust', 'õlu on tugev, räägin ette', 'tiibu näed rõdult', 'jahu tolmab, ära imesta'], look: { woman: true, top: 0x8a2a2a, hair: 0xb06a3a, age: 48 } });
    K.inimene({ x: TX + 3.15, z: 2.6, a: -H2, nimi: 'kalamees Jüri', pose: 'istub', jutt: ['kilu oli eile veel meres', 'kolmas kann ja veski seisab', 'mina istun tuule vari all'], look: { top: 0x2a4a6a, hair: 0x777777, age: 58 } });
    osta(K, emand, 'leib', bx + 1, -.9, 0, 'Osta kiluleib', 3, 'saaremaa_kiluleib', 'kilu vaatab sulle otsa', 'sõid veskis kiluleiba', .8);
    osta(K, emand, 'olu', bx + 1, .9, 0, 'Osta koduõlu', 4, 'saaremaa_koduolu', 'ettevaatust, see on kodune', 'jõid Saaremaa koduõlut', .8);
    K.tegu({ id: 'kivi', x: TX, z: 1.6, r: 1, label: 'Proovi veskikivi', fn: () => { const g = G(); g.fx?.('boing'); g.say(g.P, kord(K, 'kivi', ['ei liigu. üldse ei liigu', 'mu näpud peaaegu jahuks', 'tuul teeb selle töö paremini']), 2.4); if (!o.kivi) { o.kivi = 1; g.add(40, 'aitasid möldrit, vist'); } } });
  }
  // ---------- the gallery round the tower; the city stays, so the mill is drawn again
  function rodu(K) {
    asjad(K); const P = Pliiats(K), G = () => K.G, o = K.o;
    veski(P, 1); poorlevad(K);
    asi(P, TX + 4.72, Y, 0, H2, 1.1, 2.1, TUME, .1);
    const laud = (a) => { const x = TX + Math.sin(a) * 6.15, z = Math.cos(a) * 6.15, c = Math.cos(a), s = Math.sin(a); P.toru(PUU2, x, Y, z, .07, .07, .72, 6); P.toru(PUU, x, Y + .72, z, .4, .4, .06, 8); K.ring(x, z, .38, Y, Y + .85); const sx = x + c * .85, sz = z - s * .85; P.toru(PUU, sx, Y, sz, .2, .17, .46, 8); K.iste(sx, sz, a, { h: .46, y: Y }); };
    laud(.45); laud(-.9);
    P.lopp();
    K.pind(TX - 7.6, -7.6, TX + 7.6, 7.6, (x, z) => { const d = Math.hypot(x - TX, z); return d > 4.3 && d < 7.3 ? Y : -1e9; });
    K.ring(TX, 0, 4.75, Y - .2, Y + 3); for (let i = 0; i < 48; i++) { const a = i / 48 * PI * 2; K.takista(TX + Math.sin(a) * 7.45 - .5, Y, Math.cos(a) * 7.45 - .5, TX + Math.sin(a) * 7.45 + .5, Y + 1.1, Math.cos(a) * 7.45 + .5); }
    K.uks(TX + 4.8, 0, H2, { to: 'trahter', label: 'Roni tagasi tuppa', w: 1.2, y: Y });
    K.tegu({ id: 'tiibu', x: TX, z: 6, y: Y, r: 1.6, label: 'Vaata tiibu lähedalt', fn: () => { const g = G(); g.say(g.P, kord(K, 'tiib', ['VUHH. üks läks mööda', 'käed rinnal, pea maas', 'siit paistab terve Kuressaare']), 2.4); if (!o.tiib) { o.tiib = 1; g.add(90, 'seisid tuulikutiibade all'); } } });
    K.tegu({ id: 'sulita', x: TX - 6.2, z: 0, y: Y, r: 1.4, label: 'Hüüa rõdult', fn: () => { const g = G(); g.say(g.P, kord(K, 'hyya', ['JAHU ON OTSAS', 'MÖLDER, ÜKS VEEL', 'TUULT ON']), 2.2); } });
  }
  Koht({
    id: 'saaremaa_veski_kohvik', nimi: 'Tuuliku kõrts', x: -130678, z: 130187, a: -.75, r: 30, kaugus: 600, etak: [177945], takso: [-130686, 130214, 2.4], tapp: [],
    valis, kauge(K) { World.ground(-130678, 130187); const P = Pliiats(K); veski(P, 0); P.lopp(); tiivad(K, 0); },
    sees: { trahter: { h: 4, valgus: { taevas: 0xffe8c8, maa: 0x6a5440 }, tee: trahter }, rodu: { h: 3, valis: true, auk: false, tee: rodu } }
  });
}
