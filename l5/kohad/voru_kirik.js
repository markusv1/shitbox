// Võru Katariina kirik (1793): ochre plaster with white pilasters, the pedimented west front and the stepped tower with a tall spire towards the square; inside pews, altar, pulpit, organ loft, bell rope. Frame: the middle of the west front, +z out.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const KO = 0xd6b267, VA = 0xf0ecdd, SK = 0x8f8a80, RK = 0x87503f, TK = 0x47564f, TU = 0x533520, KU = 0xc9a03a, SE = 0xf2eee2, PU = 0x8c5d34;
  const pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    return { kolm, nel,
      kast(m, x0, y0, z0, x1, y1, z1) { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      toru(m, x, y, z, r0, r1, h, n = 8, a0 = 0) { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } },
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } } };
  };
  const cell = (x, w) => { const a = (x + 1) / 512, b = (x + w - 1) / 512; return [[a, .5], [b, .5], [b, .999], [a, .999]]; };
  const C = { aken: cell(0, 96), uks: cell(96, 128), maal: cell(224, 144), num: cell(368, 72), kell: cell(440, 72) };
  let MA;
  const pildid = K => MA ||= K.tex(512, 512, g => {
    const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, ring = (c, x, y, r) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }, t = (x, y, q, z, c, w = 70) => { g.fillStyle = c; g.font = `bold ${z}px Georgia,serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, x, y, w); };
    F('#fff', 0, 0, 512, 512); F('#e8e4d6', 0, 0, 96, 256); for (let i = 0; i < 4; i++) for (let j = 0; j < 11; j++) F((i + j) % 3 ? '#52697a' : '#6d8797', 5 + i * 22, 6 + j * 23, 20, 21);
    F('#6a4326', 96, 0, 128, 256); F('#3b2413', 158, 0, 4, 256); for (const x of [106, 170]) for (const y of [20, 96, 176]) { F('#4a2d18', x, y, 44, 62); F('#7a5030', x + 6, y + 6, 32, 50); } F('#e0c060', 148, 138, 7, 10); F('#e0c060', 166, 138, 7, 10);
    const q = g.createLinearGradient(0, 0, 0, 256); q.addColorStop(0, '#141a30'); q.addColorStop(.65, '#7a4a3a'); q.addColorStop(1, '#2a1c16'); F(q, 224, 0, 144, 256); F('#4a3020', 290, 30, 12, 210); F('#4a3020', 248, 74, 96, 11); F('#e3c2a0', 289, 92, 14, 78); F('#e3c2a0', 254, 80, 84, 7); ring('#e3c2a0', 298, 70, 10); F('#f0eadc', 284, 144, 24, 20); F('#7a2a30', 250, 196, 24, 44); ring('#e3c2a0', 262, 188, 9); F('#2c4a6e', 320, 200, 24, 40); ring('#e3c2a0', 332, 192, 9);
    F('#3a2416', 368, 0, 72, 256); F('#f4efe0', 374, 6, 60, 244); ['LAUL', '27', '114', '8'].forEach((s, i) => t(404, 40 + i * 58, s, i ? 30 : 18, '#1c1914'));
    F('#d6b267', 440, 0, 72, 256); ring('#2a2a2a', 476, 128, 36); ring('#f6f2e4', 476, 128, 32); for (let i = 0; i < 12; i++) F('#222', 475 + Math.sin(i / 12 * 6.283) * 27, 127 - Math.cos(i / 12 * 6.283) * 27, 3, 3);
  });
  const kaar = (P, m, u, x, y, z, a, w, h, d = .05) => {
    const c = Math.cos(a), s = Math.sin(a), l = [[-w / 2, 0], [w / 2, 0]]; for (let i = 0; i <= 8; i++) { const q = i / 8 * PI; l.push([Math.cos(q) * w / 2, h - w / 2 + Math.sin(q) * w / 2]); }
    const p = ([i, j]) => [x + i * c + d * s, y + j, z - i * s + d * c], t = ([i, j]) => u ? [u[0][0] + (u[1][0] - u[0][0]) * (i / w + .5), u[0][1] + (u[2][1] - u[0][1]) * j / h] : [0, 0], o = [0, h * .45];
    for (let i = 0; i < l.length; i++) { const A = l[i], B = l[(i + 1) % l.length]; P.kolm(m, p(o), p(A), p(B), [t(o), t(A), t(B)]); }
  };
  const pilt = (P, u, x, y, z, a, w, h, m = MA) => { const c = Math.cos(a) * w / 2, s = Math.sin(a) * w / 2; P.nel(m, [x - c, y, z + s], [x + c, y, z - s], [x + c, y + h, z - s], [x - c, y + h, z + s], u); };
  const aken = (P, x, y, z, a, w, h, d = .06) => { kaar(P, VA, null, x, y - .18, z, a, w + .45, h + .4, d - .03); kaar(P, MA, C.aken, x, y, z, a, w, h, d); };
  const rist = (P, x, y, z, h, m = KU) => { P.kast(m, x - .08, y, z - .08, x + .08, y + h, z + .08); P.kast(m, x - h * .28, y + h * .6, z - .07, x + h * .28, y + h * .72, z + .07); };
  const kere = (P, lahe) => {
    const Z = -3.3;
    P.kast(KO, -3.4, 8, -6.8, 3.4, 17.4, .02); P.kast(VA, -3.75, 17.4, -7.1, 3.75, 17.85, .3); P.kast(KO, -2.8, 17.85, -6.1, 2.8, 23, -.5); P.kast(VA, -3.15, 23, -6.45, 3.15, 23.4, -.15);
    P.toru(TK, 0, 23.4, Z, 4.1, 2.2, 1.5, 4, PI / 4); P.toru(TK, 0, 24.9, Z, 2.2, .12, 10.5, 4, PI / 4); P.toru(KU, 0, 35.3, Z, .15, .4, .35, 6); P.toru(KU, 0, 35.65, Z, .4, .05, .3, 6); if (lahe) rist(P, 0, 35.9, Z, 1.6);
    P.kast(KO, -7.2, -1, -37.6, 7.2, 8.6, lahe ? -.02 : 0);
    for (const s of [-1, 1]) { const a = [s * 7.7, 8.75, 0], b = [s * 7.7, 8.75, -38], c = [0, 14.6, -32.5], d = [0, 14.6, -.3]; s > 0 ? P.nel(RK, a, b, c, d) : P.nel(RK, b, a, d, c); }
    P.kolm(RK, [7.7, 8.75, -38], [-7.7, 8.75, -38], [0, 14.6, -32.5]); P.kolm(KO, [-7.5, 8.7, -.02], [7.5, 8.7, -.02], [0, 14.5, -.3]);
    if (!lahe) return;
    P.kast(VA, -7.4, 8.3, -37.8, 7.4, 8.8, .18); P.kast(SK, -7.3, -1, -37.7, 7.3, .7, .06);
    for (const s of [-1, 1]) { const a = [s * 7.8, 8.8, .2], b = [0, 14.7, .2], c = [0, 15.15, .2], d = [s * 7.8, 9.25, .2]; s < 0 ? P.nel(VA, a, b, c, d) : P.nel(VA, b, a, d, c); }
    kaar(P, VA, null, 0, 9.5, 0, 0, 2, 2.4, .04); kaar(P, MA, C.aken, 0, 9.7, 0, 0, 1.5, 2, .08);
    for (const x of [-6.9, -5.9, -2.5, -1.65, 1.65, 2.5, 5.9, 6.9]) { P.kast(VA, x - .3, .7, 0, x + .3, 8.3, .2); P.kast(VA, x - .42, 7.9, 0, x + .42, 8.3, .28); P.kast(SK, x - .4, 0, 0, x + .4, .7, .26); }
    P.kast(VA, -1.45, 4.9, 0, 1.45, 5.2, .3); P.kolm(VA, [-1.6, 5.2, .25], [1.6, 5.2, .25], [0, 6.3, .25]); P.kolm(KO, [-1.1, 5.32, .27], [1.1, 5.32, .27], [0, 6.05, .27]);
    kaar(P, VA, null, 0, .1, 0, 0, 2.5, 4.55, .08); kaar(P, MA, C.uks, 0, .1, 0, 0, 1.95, 4.2, .12); P.kast(SK, -1.7, -.5, 0, 1.7, .1, .9);
    for (const x of [-4.2, 4.2]) { aken(P, x, 2.4, 0, 0, 1.3, 3.6); kaar(P, VA, null, x, 6.5, 0, 0, 1.2, 1.2, .04); }
    for (const x of [-3.1, 3.1]) P.kast(VA, x - .2, 8.8, -.2, x + .2, 9.5, .15);
    for (const [a, x, z] of [[0, 0, -.5], [H2, 2.8, Z], [-H2, -2.8, Z], [PI, 0, -6.1]]) { kaar(P, VA, null, x, 18.2, z, a, 1.7, 2.9, .04); kaar(P, 0x34383a, null, x, 18.35, z, a, 1.35, 2.6, .07); pilt(P, C.kell, x + Math.sin(a) * .06, 21.2, z + Math.cos(a) * .06, a, .95, 3.4 * .95 / .95 / 2); }
    for (const [a, x, z] of [[0, 0, .02], [H2, 3.4, Z], [-H2, -3.4, Z]]) kaar(P, MA, C.aken, x, 12.6, z, a, 1.1, 2.8, .06);
    for (const sx of [-1, 1]) for (const [x, z] of [[3.1, -.35], [3.1, -6.45]]) P.kast(VA, sx * x - .35, 9, z - .35, sx * x + .35, 17.4, z + .35);
    for (const s of [-1, 1]) { const X = s * 7.2, a = s * H2;
      for (let i = 0; i < 6; i++) { const z = i == 0 ? -.5 : i == 5 ? -37.2 : -.5 - i * 7.34; P.kast(VA, Math.min(X, X + s * .16), .7, z - .35, Math.max(X, X + s * .16), 8.3, z + .35); }
      for (let i = 0; i < 5; i++) { const z = -4.2 - i * 7.34; aken(P, X, 2.3, z, a, 1.7, 4.8); } }
    for (const x of [-3.6, 3.6]) aken(P, x, 2.3, -37.6, PI, 1.7, 4.8);
    P.kast(VA, -.9, 2.6, -37.72, .9, 6.4, -37.6); P.kast(SK, -.12, 3.2, -37.76, .12, 5.8, -37.72); P.kast(SK, -.6, 4.8, -37.76, .6, 5.05, -37.72);
  };
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8);

  Koht({
    id: 'voru_kirik', nimi: 'Võru Katariina kirik', x: 135790.3, z: 172179.25, a: -.714, r: 42, kaugus: 700, etak: [524367], takso: [135759.9, 172165.4, -0.71],
    valis(K) {
      pildid(K); MA.emissive = new T.Color(0xffffff); MA.emissiveMap = MA.map; MA.emissiveIntensity = .08; const P = pliiats(K); kere(P, 1); P.lopp();
      K.takista(-7.3, -2, -37.7, 7.3, 9, 0);
      K.pind(-1.7, -.2, 1.7, .9, .1);
      K.uks(0, .15, 0, { to: 'kirik', label: 'Astu kirikusse', w: 2.2 });
      const taat = K.inimene({ x: 4.6, z: 3, a: -.5, nimi: 'köster Aadu', pose: 'seisab', jutt: ['torn näitab linnale aega', 'mina näitan linnale näpuga', 'sisse võib, lärmata ei või', 'su sõbrad käisid. ühel oli õlu põues', 'torni ma sind ei lase. põlved'], look: { top: 0x2c3442, hair: 0xb8b8b8, age: 66 } });
      K.tegu({ id: 'torn', x: -4.5, z: 7, r: 2.2, label: 'Vaata tornikella', fn: () => { const G = K.G, h = Math.floor(G.kell ?? 12), n = K.o.torn = (K.o.torn || 0) + 1; G.say(G.P, h >= 22 || h < 6 ? 'kell ütleb: mine koju' : h < 11 ? 'liiga vara õlle jaoks. vist' : 'kell on ' + h + '. aeg läheb', 2.4); if (n == 1) G.add(30, 'vaatasid Võru tornikella'); if (n == 3) G.say(taat, 'kael jääb nii kangeks', 2.4); } });
    },
    kauge(K) { World.ground(135790.3, 172179.25); const P = pliiats(K); P.kast(KO, -3.4, 8, -6.8, 3.4, 23, 0); P.toru(TK, 0, 23, -3.3, 4.2, .1, 12.5, 4, PI / 4); P.kast(KO, -7.2, -1, -37.6, 7.2, 8.6, -.1); for (const s of [-1, 1]) { const a = [s * 7.7, 8.7, 0], b = [s * 7.7, 8.7, -38], c = [0, 14.6, -32], d = [0, 14.6, -.3]; s > 0 ? P.nel(RK, a, b, c, d) : P.nel(RK, b, a, d, c); } P.lopp(); },
    sees: {
      kirik: { h: 10, valgus: { taevas: 0xfff6e4, maa: 0x8a7a66 }, tee(K) {
        pildid(K); MA.emissive = new T.Color(0xffffff); MA.emissiveMap = MA.map; MA.emissiveIntensity = .5; const P = pliiats(K), G = () => K.G, o = K.o, H = 8.4, W = 6.9, tk = (x0, z0, x1, z1, y0 = 0, y1 = 4) => K.takista(x0, y0, z0, x1, y1, z1), tegu = (id, x, z, label, fn, r = 1.3) => K.tegu({ id, x, z, r, label, fn });
        const sm = K.mat(SE, { emissive: 0x2c2a25 }), nel = (m, a, b, c, d, u) => P.nel(m, a, b, c, d, u);
        K.pind(-6.8, -37.2, 6.8, -.4, 0); K.pind(-4.5, -37.2, 4.5, -31.5, (x, z) => z < -32.2 ? .34 : .17);
        tk(-7.4, -38, -W, 0, 0, 9); tk(W, -38, 7.4, 0, 0, 9); tk(-7.4, -38, 7.4, -37.3, 0, 9); tk(-7.4, -.3, 7.4, 0, 0, 9);
        for (let i = 0; i < 12; i++) nel(i % 2 ? 0x8d6b48 : 0x83633e, [-W + i * 1.15, 0, -.3], [-W + (i + 1) * 1.15, 0, -.3], [-W + (i + 1) * 1.15, 0, -37.3], [-W + i * 1.15, 0, -37.3]);
        nel(0x8f2e2c, [-.75, .012, -.6], [.75, .012, -.6], [.75, .012, -31.5], [-.75, .012, -31.5]);
        for (const [z, y] of [[-31.5, .17], [-32.2, .34]]) { nel(0xc9c2b2, [-4.5, y, z], [4.5, y, z], [4.5, y, y > .2 ? -37.3 : z - .7], [-4.5, y, y > .2 ? -37.3 : z - .7]); nel(0xa8a293, [-4.5, y - .17, z], [4.5, y - .17, z], [4.5, y, z], [-4.5, y, z]); }
        nel(sm, [-W, 0, -37.3], [W, 0, -37.3], [W, H, -37.3], [-W, H, -37.3]); nel(sm, [W, 0, -.3], [-W, 0, -.3], [-W, H, -.3], [W, H, -.3]);
        nel(sm, [-W, 0, -.3], [-W, 0, -37.3], [-W, H, -37.3], [-W, H, -.3]); nel(sm, [W, 0, -37.3], [W, 0, -.3], [W, H, -.3], [W, H, -37.3]);
        const V = [[-W, H], [-5.6, H + 1], [-3, H + 1.5], [3, H + 1.5], [5.6, H + 1], [W, H]];
        for (let i = 0; i < 5; i++) { const [ax, ay] = V[i], [bx, by] = V[i + 1]; nel(sm, [ax, ay, -.3], [ax, ay, -37.3], [bx, by, -37.3], [bx, by, -.3]); }
        for (const [z, k] of [[-37.3, 1], [-.3, -1]]) for (let i = 1; i < 5; i++) { const p = j => [V[j][0], V[j][1], z]; k > 0 ? P.kolm(sm, p(0), p(i + 1), p(i)) : P.kolm(sm, p(0), p(i), p(i + 1)); }
        for (const s of [-1, 1]) { for (let i = 0; i < 5; i++) aken(P, s * (W - .02), 2.3, -4.2 - i * 7.34, -s * H2, 1.7, 4.8); for (let i = 0; i < 6; i++) { const z = i == 0 ? -.5 : i == 5 ? -37 : -.5 - i * 7.34; P.kast(VA, s > 0 ? W - .12 : -W, 0, z - .3, s > 0 ? W : -W + .12, H - .4, z + .3); } P.kast(VA, s > 0 ? W - .2 : -W, H - .4, -37.3, s > 0 ? W : -W + .2, H, -.3); }
        P.kast(VA, -W, 3.7, -6, W, 4, -.3); P.kast(VA, -W, 4, -6.1, W, 4.95, -5.9); P.kast(KU, -W, 4.95, -6.14, W, 5.02, -5.86); for (let i = -6; i <= 6; i++) P.kast(PU, i - .3, 4.15, -6.14, i + .3, 4.75, -6.1);
        for (const x of [-3, 3]) { K.mesh(K.cyl(.17, .2, 3.7, 8), K.mat(VA), x, 1.85, -5.8); K.ring(x, -5.8, .25, 0, 3); }
        P.kast(PU, -2.6, 4, -1.6, 2.6, 5.2, -.4); for (let i = -12; i <= 12; i++) { const h = 1.1 + Math.abs(Math.sin(i * .52)) * 1.7; K.mesh(K.cyl(.07, .07, h, 6), K.mat(0xc6ccd2, { emissive: 0x222428 }), i * .2, 5.2 + h / 2, -1); } for (const x of [-2.6, 0, 2.6]) P.kast(PU, x - .14, 5.2, -1.2, x + .14, 8.2, -.7); P.kast(PU, -2.75, 8.2, -1.3, 2.75, 8.5, -.6);
        for (const s of [-1, 1]) for (let i = 0; i < 10; i++) { const z = -8.6 - i * 2.05, x0 = s > 0 ? 1.1 : -5.7, x1 = s > 0 ? 5.7 : -1.1; P.kast(PU, x0, .4, z - .25, x1, .48, z + .2); P.kast(PU, x0, .5, z + .24, x1, 1.05, z + .32); for (const x of [x0, x1 - .08]) P.kast(TU, x, 0, z - .3, x + .08, .95, z + .34); K.takista(x0, 0, z - .2, x1, .48, z + .32); }
        for (const [x, z] of [[1.55, -8.65], [-1.55, -12.75], [1.55, -22.9], [-1.55, -27]]) K.iste(x, z, PI, { h: .48 });
        P.kast(VA, -1.7, .34, -36.2, 1.7, 1.35, -35.3); P.kast(0x8a2430, -1.75, 1.35, -36.25, 1.75, 1.42, -35.25); P.kast(0x8a2430, -.6, .7, -35.3, .6, 1.36, -35.27); rist(P, 0, 1.42, -35.6, .55); tk(-2.6, -37.3, 2.6, -35.2, 0, 3);
        P.kast(SE, -2.6, .34, -37.3, 2.6, 7.2, -37.1); pilt(P, C.maal, 0, 2.1, -37.08, 0, 2.3, 4.1); for (const [x0, y0, x1, y1] of [[-1.3, 1.95, -1.15, 6.35], [1.15, 1.95, 1.3, 6.35], [-1.3, 6.2, 1.3, 6.4], [-1.3, 1.95, 1.3, 2.1]]) P.kast(KU, x0, y0, -37.14, x1, y1, -37.02);
        for (const x of [-2.1, -1.65, 1.65, 2.1]) { K.mesh(K.cyl(.13, .15, 4.8, 8), K.mat(VA), x, 3.3, -36.85); P.kast(KU, x - .2, 5.7, -37.1, x + .2, 5.95, -36.65); P.kast(KU, x - .2, .7, -37.1, x + .2, .9, -36.65); }
        P.kast(VA, -2.5, 5.95, -37.15, 2.5, 6.6, -36.7); P.kolm(VA, [-2, 6.6, -36.9], [2, 6.6, -36.9], [0, 7.8, -36.9]); rist(P, 0, 7.7, -36.9, .7);
        for (const x of [-1.3, 1.3]) { K.mesh(K.cyl(.03, .08, .5, 6), K.mat(KU), x, 1.67, -35.7); K.mesh(K.cyl(.025, .025, .25, 6), K.mat(0xf6f0da), x, 2.04, -35.7); }
        for (const s of [-1, 1]) { P.kast(TU, s * 4.2 - (s > 0 ? 3 : 0), 1, -32.75, s * 4.2 + (s > 0 ? 0 : 3), 1.08, -32.65); for (let i = 0; i < 9; i++) P.kast(VA, s * (1.25 + i * .36) - .05, .34, -32.75, s * (1.25 + i * .36) + .05, 1, -32.65); tk(s > 0 ? 1.2 : -4.2, -32.75, s > 0 ? 4.2 : -1.2, -32.65, .3, 1.1); }
        P.toru(PU, -5.7, 1.6, -30, .95, 1.05, 1.25, 8); P.toru(KU, -5.7, 2.85, -30, 1.1, 1.1, .1, 8); P.toru(TU, -5.7, 0, -30, .25, .25, 1.6, 8); P.toru(PU, -5.7, 5, -30, 1.2, .2, .7, 8); P.kast(PU, -6.9, 2.9, -30.5, -6.75, 5, -29.5); for (let i = 0; i < 6; i++) P.kast(PU, -6.9, 0, -28.9 + i * .28, -5.9, 1.9 - i * .3, -28.62 + i * .28); tk(-6.9, -31, -4.7, -27.3, 0, 3);
        P.toru(VA, 4.6, .0, -30, .35, .18, .8, 8); P.toru(VA, 4.6, .8, -30, .2, .48, .3, 8); P.toru(0x8ab4c4, 4.6, 1.1, -30, .4, .4, .02, 8); K.ring(4.6, -30, .5, 0, 1.2);
        for (const s of [-1, 1]) pilt(P, C.num, s * (W - .14), 1.9, -31.2, -s * H2, .65, 2.1);
        for (const z of [-10, -19, -28]) { P.kast(TU, -.02, 7, z - .02, .02, H + 1.5, z + .02); P.toru(KU, 0, 6.4, z, .1, .1, .7, 6); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2, x = Math.sin(a) * .8, q = z + Math.cos(a) * .8; P.kast(KU, x / 2 - .04 - Math.abs(x) / 2 * .0, 6.5, (z + q) / 2 - .04, x / 2 + .04, 6.56, (z + q) / 2 + .04); P.toru(KU, x, 6.45, q, .08, .11, .08, 6); P.toru(0xfff2c0, x, 6.53, q, .025, .02, .25, 5); } K.mesh(new T.TorusGeometry(.8, .035, 5, 20), K.mat(KU), 0, 6.5, z).rotation.x = H2; }
        K.valgus(0, 6, -10, 0xffe6b8, 7, 14); K.valgus(0, 6, -30, 0xffe6b8, 8, 14);
        P.kast(TU, -5, 0, -34.2, -4.2, .9, -33.6); tk(-5, -34.2, -4.2, -33.6, 0, 1); const leek = [0, 1, 2, 3, 4].map(i => { const x = -4.9 + i * .15; P.kast(0xf6f0da, x - .02, .9, -33.92, x + .02, 1.1, -33.88); const m = K.mesh(new T.SphereGeometry(.03, 5, 4).scale(1, 1.8, 1), new T.MeshBasicMaterial({ color: 0xffc050 }), x, 1.16, -33.9); K.lahti(m); m.visible = i < (o.kyynlad || 0); return m; });
        P.kast(KU, 2, 0, -.9, 2.5, 1, -.5); P.kast(0x222222, 2.1, 1, -.75, 2.4, 1.01, -.65); tk(2, -.9, 2.5, -.5, 0, 1);
        K.mesh(K.cyl(.03, .03, 6.6, 5), K.mat(0xbfa878), -5.6, 4.4, -2.4); K.mesh(K.cyl(.07, .07, .5, 6), K.mat(0x8a2430), -5.6, 1.2, -2.4);
        const kant = K.inimene({ x: 2.6, z: -7, a: -.3, nimi: 'organist Linda', pose: 'seisab', jutt: ['orel on vanem kui su auto', 'vilesid on rohkem kui sul sõpru', 'ma mängin, sina vaiki', 'pedaale on siin rohkem kui opelis'], look: { top: 0x3a2c48, hair: 0x9a9a9a, glasses: 1, age: 61, female: 1 } });
        K.inimene({ x: -3, z: -18.55, a: PI, y: -.02, nimi: 'vanamees pingis', pose: 'istub', jutt: ['ma ei maga. ma mõtlen', 'jutlus oli pikk. eelmisel aastal', 'su sõber norskas siin paremini'], look: { top: 0x4a4438, hair: 0xd0d0d0, age: 80 } });
        tegu('orel', 0, -7.4, 'Palu orelit mängida', () => { const g = G(); g.fx?.('choir'); g.say(kant, K.pick(['ainult üks lugu', 'palun, aga ära tantsi', 'see on tasuta. naudi']), 2.4); if (!o.orel) { o.orel = 1; g.add(60, 'kuulasid Võru orelit'); } });
        tegu('kyynal', -4.6, -33, 'Süüta küünal', () => { const g = G(), n = o.kyynlad || 0; if (n >= 5) return g.say(g.P, 'kõik juba põlevad', 2); leek[n].visible = true; o.kyynlad = n + 1; heli(K, 'klirin'); g.say(g.P, ['ema eest', 'sõprade maksade eest', 'opeli läbimineku eest', 'et Torja ei laulaks', 'ja üks varuks'][n], 2.4); if (!n) g.add(40, 'süütasid küünla'); });
        tegu('karp', 2.2, -1.5, 'Pane karpi (1 €)', () => { const g = G(); if (!g.maksa?.(1)) return g.say(g.P, 'taskus on ainult nööp', 2.2); heli(K, 'klirin'); g.say(g.P, 'kõlises ilusasti', 2); if (!o.karp) { o.karp = 1; g.add(50, 'panid korjandusse'); } });
        tegu('koos', -4.8, -2.6, 'Tõmba kellanööri', () => { const g = G(), n = o.kell = (o.kell || 0) + 1; if (n > 3) return g.say(kant, 'AITAB küll', 2); heli(K, 'klirin'); g.fx?.('ring'); g.say(n == 3 ? kant : g.P, ['BOMM', 'BOMM BOMM', 'terve linn vaatab nüüd kella'][n - 1], 2.2); if (n == 1) g.add(50, 'helistasid kirikukella'); });
        tegu('numbrid', 5.7, -31.2, 'Loe laulunumbreid', () => { const g = G(); g.say(g.P, K.pick(['27, 114, 8. lotoks sobib', 'laul 8. nii palju ma jaksan', '114. liiga palju salme']), 2.4); });
        tegu('maal', 0, -34.2, 'Vaata altarimaali', () => { const g = G(); g.say(g.P, 'vaikne koht. isegi mina olen vait', 2.6); if (!o.maal) { o.maal = 1; g.add(40, 'seisid vaikselt altari ees'); } });
        P.lopp(); K.uks(0, -.3, PI, { to: null, label: 'Mine välja', w: 2 });
      } }
    }, tapp: []
  });
}
