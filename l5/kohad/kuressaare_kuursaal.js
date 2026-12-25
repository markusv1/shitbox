// Kuressaare kuursaal: the wooden lace spa hall of 1889 in the castle park, veranda to the moat; inside the white hall with a band, a dance floor and a café. Frame: the middle of the house, +z the park front (south).
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, KOLL = 0xeeddb0, VALGE = 0xf8f5ec, KATUS = 0x5c7268, KATUS2 = 0x4c6058, PUU = 0x6a4a30, TUME = 0x34302c;
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    return { kolm, nel,
      kast(m, x0, y0, z0, x1, y1, z1) { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      toru(m, x, y, z, r0, r1, h, n = 8, a0 = 0) { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } },
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } } };
  };
  const cell = (x, y, w, h) => { const a = (x + 1) / 512, b = (x + w - 1) / 512, c = 1 - (y + h - 1) / 512, d = 1 - (y + 1) / 512; return [[a, c], [b, c], [b, d], [a, d]]; };
  const C = { aken: cell(0, 0, 96, 160), uks: cell(96, 0, 128, 176), silt: cell(0, 176, 384, 64), tahvel: cell(0, 240, 192, 160), kella: cell(224, 0, 96, 96), sein: cell(320, 0, 128, 176), pits: cell(200, 240, 256, 128) };
  let MA;
  const pildid = K => {
    if (MA) return;
    MA = K.tex(512, 512, g => {
      const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, t = (x, y, w, q, z, c) => { g.fillStyle = c; g.font = `bold ${z}px Georgia,serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, x, y, w); };
      const kaar = (x, y, w, h, c) => { g.fillStyle = c; g.beginPath(); g.moveTo(x, y + h); g.lineTo(x, y + w / 2); g.arc(x + w / 2, y + w / 2, w / 2, PI, 0); g.lineTo(x + w, y + h); g.fill(); };
      F('#eeddb0', 0, 0, 512, 512);
      kaar(4, 0, 88, 160, '#f8f5ec'); kaar(14, 10, 68, 142, '#2e4450'); F('#f8f5ec', 46, 12, 4, 140); for (const y of [46, 90, 122]) F('#f8f5ec', 14, y, 68, 4); F('#f8f5ec', 0, 150, 96, 10);
      F('#f8f5ec', 96, 0, 128, 176); F('#6a4a30', 108, 12, 104, 164); F('#2e4450', 118, 24, 38, 90); F('#2e4450', 164, 24, 38, 90); F('#3c2a1c', 158, 12, 4, 164); F('#d8b050', 150, 120, 6, 8); F('#d8b050', 164, 120, 6, 8);
      F('#f8f5ec', 0, 176, 384, 64); F('#4c6058', 6, 182, 372, 52); t(192, 209, 355, 'KURESSAARE KUURSAAL', 34, '#f8f5ec');
      F('#2f3b30', 0, 240, 192, 160); ['KOHVIK', 'kohv ja kook .. 4 €', 'limonaad ...... 2 €', 'šampus ........ 6 €', 'tants ...... tasuta'].forEach((q, i) => t(96, 260 + i * 30, 182, q, i ? 18 : 26, i == 4 ? '#e0c070' : '#f2eede'));
      F('#eeddb0', 224, 0, 96, 96); g.fillStyle = '#f8f5ec'; g.beginPath(); g.arc(272, 48, 46, 0, 7); g.fill(); g.fillStyle = '#2e4450'; g.beginPath(); g.arc(272, 48, 32, 0, 7); g.fill(); for (let i = 0; i < 8; i++) { const a = i * PI / 8; g.strokeStyle = '#f8f5ec'; g.lineWidth = 4; g.beginPath(); g.moveTo(272 - Math.cos(a) * 32, 48 - Math.sin(a) * 32); g.lineTo(272 + Math.cos(a) * 32, 48 + Math.sin(a) * 32); g.stroke(); }
      // one bay of the wall: two floors of windows in white lace frames, boards behind
      g.save(); g.translate(320, 0); g.scale(1, 176 / 256); {
      const B = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
      B('#eeddb0', 0, 0, 128, 256); for (let y = 0; y < 256; y += 11) B('#dcc894', 0, y, 128, 2); B('#f8f5ec', 0, 0, 6, 256); B('#f8f5ec', 0, 122, 128, 10); B('#f8f5ec', 0, 0, 128, 12); for (let x = 4; x < 128; x += 12) { g.fillStyle = '#f8f5ec'; g.beginPath(); g.arc(x + 4, 13, 6, 0, PI); g.fill(); g.beginPath(); g.arc(x + 4, 133, 4, 0, PI); g.fill(); }
      for (const [y, h] of [[38, 66], [154, 78]]) { B('#f8f5ec', 26, y - 8, 76, h + 16); g.beginPath(); g.moveTo(22, y - 8); g.lineTo(64, y - 22); g.lineTo(106, y - 8); g.fill(); B('#2e4450', 36, y, 56, h); B('#f8f5ec', 62, y, 4, h); B('#f8f5ec', 36, y + h * .35, 56, 4); B('#f8f5ec', 20, y + h + 6, 88, 6); }
      B('#8d8a80', 0, 240, 128, 16);
      } g.restore();
      // the lace: see-through between the carving
      g.save(); g.translate(200, 240); {
      g.clearRect(0, 0, 256, 128); g.strokeStyle = g.fillStyle = '#fbf8f0'; g.fillRect(0, 0, 256, 10); g.lineWidth = 7;
      for (let x = 0; x < 256; x += 64) { g.beginPath(); g.arc(x + 32, 92, 30, PI, 0); g.stroke(); g.beginPath(); g.arc(x + 32, 36, 16, 0, 7); g.stroke(); g.beginPath(); g.arc(x, 34, 20, 0, H2); g.stroke(); g.beginPath(); g.arc(x + 64, 34, 20, H2, PI); g.stroke(); g.fillRect(x + 29, 8, 6, 14); g.fillRect(x - 4, 8, 8, 112); g.beginPath(); g.arc(x + 32, 36, 5, 0, 7); g.fill(); }
      g.fillRect(252, 8, 4, 112);
      } g.restore();
    });
    MA.alphaTest = .4; MA.side = T.DoubleSide; MA.emissive = new T.Color(0xffffff); MA.emissiveMap = MA.map; MA.emissiveIntensity = .08;
  };
  const pilt = (P, u, x, y, z, a, w, h, d = .05) => { const c = Math.cos(a), s = Math.sin(a), p = (i, j) => [x + i * c + d * s, y + j, z - i * s + d * c]; P.nel(MA, p(-w / 2, 0), p(w / 2, 0), p(w / 2, h), p(-w / 2, h), u); };
  const pits = (P, x0, z0, x1, z1, y, h) => { const n = Math.max(1, Math.round(Math.hypot(x1 - x0, z1 - z0) / 2.4)); for (let i = 0; i < n; i++) { const a = x0 + (x1 - x0) * i / n, b = z0 + (z1 - z0) * i / n, c = x0 + (x1 - x0) * (i + 1) / n, d = z0 + (z1 - z0) * (i + 1) / n; P.nel(MA, [a, y, b], [c, y, d], [c, y + h, d], [a, y + h, b], C.pits); } };
  const PIIR = [[22.2, -12.8], [22.3, 12.2], [7.5, 12.3], [7.4, 9.4], [-6.3, 9.4], [-6.3, 12.4], [-17.3, 12.4], [-17.2, 8], [-22.3, 8], [-22.4, 3.3], [-24.2, 3.3], [-24.1, -2.9], [-22, -2.9], [-22, -8.6], [-17.2, -8.6], [-17.2, -12.8]];
  // the whole house standing on floor f
  const maja = (P, f, lahe) => {
    PIIR.forEach(([x0, z0], i) => { const [x1, z1] = PIIR[(i + 1) % PIIR.length], L = Math.hypot(x1 - x0, z1 - z0), mz = (z0 + z1) / 2, mx = (x0 + x1) / 2, korge = mx < -17 ? 5.4 : mx > -6.4 && mx < 7.5 ? 8.6 : 6.8, n = Math.max(1, Math.round(L / 2.7));
      // the wall of an edge faces out whichever way the outline runs
      const [a, b] = [[x0, z0], [x1, z1]], nx = -(b[1] - a[1]) / L, nz = (b[0] - a[0]) / L, sees = inne(mx + nx * .2, mz + nz * .2), [p, q] = sees ? [b, a] : [a, b];
      const v = Math.min(1, korge / 6.8);
      if (lahe) { const at = k => [p[0] + (q[0] - p[0]) * k / n, p[1] + (q[1] - p[1]) * k / n], [u0, u1, u2] = C.sein, top = u0[1] + (u2[1] - u0[1]) * v; for (let k = 0; k < n; k++) { const [a0, a1] = at(k), [b0, b1] = at(k + 1); P.nel(MA, [a0, f - .3, a1], [b0, f - .3, b1], [b0, f + korge, b1], [a0, f + korge, a1], [u0, u1, [u1[0], top], [u0[0], top]]); } P.nel(0x8d8a80, [p[0], f - 3, p[1]], [q[0], f - 3, q[1]], [q[0], f - .3, q[1]], [p[0], f - .3, p[1]]); }
      else P.nel(KOLL, [p[0], f - 3, p[1]], [q[0], f - 3, q[1]], [q[0], f + korge, q[1]], [p[0], f + korge, p[1]]);
    });
    const kelp = (x0, z0, x1, z1, y, h) => { const w = (x1 - x0) / 2, d = (z1 - z0) / 2, r = Math.min(w, d), c = [(x0 + x1) / 2, (z0 + z1) / 2], a = [c[0] - (w - r), y + h, c[1] - (d - r)], b = [c[0] + (w - r), y + h, c[1] + (d - r)];
      if (w >= d) { P.nel(KATUS, [x0, y, z1], [x1, y, z1], [b[0], b[1], c[1]], [a[0], a[1], c[1]]); P.nel(KATUS, [x1, y, z0], [x0, y, z0], [a[0], a[1], c[1]], [b[0], b[1], c[1]]); P.kolm(KATUS2, [x1, y, z1], [x1, y, z0], [b[0], b[1], c[1]]); P.kolm(KATUS2, [x0, y, z0], [x0, y, z1], [a[0], a[1], c[1]]); }
      else { P.nel(KATUS2, [x1, y, z1], [x1, y, z0], [c[0], y + h, a[2]], [c[0], y + h, b[2]]); P.nel(KATUS2, [x0, y, z0], [x0, y, z1], [c[0], y + h, b[2]], [c[0], y + h, a[2]]); P.kolm(KATUS, [x0, y, z1], [x1, y, z1], [c[0], y + h, b[2]]); P.kolm(KATUS, [x1, y, z0], [x0, y, z0], [c[0], y + h, a[2]]); } };
    kelp(-24.6, -9, -16.8, 8.4, f + 5.4, 2.4); kelp(-6.6, -13.2, 7.7, 9.8, f + 8.6, 4.6);
    // the two wings with their gables to the park
    for (const [x0, x1] of [[-17.6, -6.3], [7.4, 22.7]]) { const c = (x0 + x1) / 2, y = f + 6.8, t = y + 3.4, z1 = 12.6, z0 = -13.2;
      P.nel(KATUS, [x0, y, z0], [x0, y, z1], [c, t, z1], [c, t, z0]); P.nel(KATUS2, [x1, y, z1], [x1, y, z0], [c, t, z0], [c, t, z1]);
      P.kolm(KOLL, [x0 + .4, y, 12.35], [x1 - .4, y, 12.35], [c, t - .25, 12.35]); P.kolm(KOLL, [x1 - .4, y, -12.85], [x0 + .4, y, -12.85], [c, t - .25, -12.85]);
      if (lahe) { pilt(P, C.kella, c, y + .5, 12.35, 0, 1.7, 1.7); for (const s of [-1, 1]) { const e = s < 0 ? x0 : x1; P.nel(VALGE, [e, y - .1, z1 + .02], [c, t - .1, z1 + .02], [c, t + .22, z1 + .02], [e, y + .22, z1 + .02]); P.nel(VALGE, [c, t - .1, z1 + .02], [e, y - .1, z1 + .02], [e, y + .22, z1 + .02], [c, t + .22, z1 + .02]); for (let i = 1; i < 8; i++) { const x = e + (c - e) * i / 8, h = y + 3.4 * i / 8; P.kolm(VALGE, [x - .3, h, z1], [x, h - .55, z1], [x + .3, h, z1]); } } P.toru(VALGE, c, t, z1, .12, 0, 1.4, 5); } }
    // the turret over the white hall
    const ty = f + 12.4; P.toru(KOLL, .55, ty, -1.7, 1.7, 1.7, 2.6, 8, PI / 8); P.toru(VALGE, .55, ty + 2.6, -1.7, 2.1, 2.1, .25, 8, PI / 8); P.toru(KATUS2, .55, ty + 2.85, -1.7, 1.9, .3, 2.4, 8, PI / 8); P.toru(VALGE, .55, ty + 5.2, -1.7, .08, .03, 1.8, 5); P.kast(0x3a6aa0, .6, ty + 6.4, -1.72, 1.8, ty + 7, -1.68);
    if (lahe) for (let i = 0; i < 4; i++) pilt(P, C.aken, .55 + Math.sin(i * H2) * 1.6, ty + .4, -1.7 + Math.cos(i * H2) * 1.6, i * H2, .9, 1.7);
  };
  const inne = (x, z) => { let s = false; for (let i = 0, j = PIIR.length - 1; i < PIIR.length; j = i++) { const [a, b] = PIIR[i], [c, d] = PIIR[j]; if ((b > z) != (d > z) && x < (c - a) * (z - b) / (d - b) + a) s = !s; } return s; };
  const asjad = K => { const I = K.G.item; if (!I) return;
    I.kuressaare_kook ||= { n: 'kohv ja kook', sook: 1, make: () => { const g = new T.Group(); for (const [a, h, y, c, x] of [[.1, .012, .006, 0xf4f2ea, 0], [.05, .06, .045, 0xd8a060, -.02], [.035, .09, .06, 0xf4f2ea, .07]]) { const q = new T.Mesh(new T.CylinderGeometry(a, a, h, 8), K.mat(c)); q.position.set(x, y, 0); g.add(q); } return g; } };
    I.kuressaare_sampus ||= { n: 'šampus', joob: 8, make: () => { const g = new T.Group(); for (const [a, b, h, y, c] of [[.045, .015, .1, .15, 0xf0dc90], [.008, .008, .09, .06, 0xd8e8f0], [.04, .04, .01, .01, 0xd8e8f0]]) { const q = new T.Mesh(new T.CylinderGeometry(a, b, h, 8), K.mat(c)); q.position.y = y; g.add(q); } return g; } };
    I.kuressaare_limps ||= { n: 'limonaad', make: () => { const g = new T.Group(), q = new T.Mesh(new T.CylinderGeometry(.045, .04, .16, 8), K.mat(0xe0a030)); q.position.y = .09; g.add(q); return g; } };
  };
  const kord = (K, k, l) => l[(K.o[k] = ((K.o[k] ?? -1) + 1) % l.length)];
  // floor height of the house over the frame's zero: a little above the highest ground under it
  const pohi = K => { let m = 0; const [X0, Z0] = K.linna(0, 0), g0 = World.ground(X0, Z0); for (const [x, z] of PIIR) { const [X, Z] = K.linna(x, z); m = Math.max(m, World.ground(X, Z) - g0); } return m + .12; };

  function valis(K) {
    pildid(K); asjad(K); const P = Pliiats(K), G = () => K.G, o = K.o, f = pohi(K);
    const maa = (x, z) => { const [X, Z] = K.linna(x, z), [A, B] = K.linna(0, 0); return World.ground(X, Z) - World.ground(A, B); };
    maja(P, f, 1);
    K.takista(-17.2, -3, -12.8, -6.3, f + 7, 12.4); K.takista(-6.3, -3, -12.8, 7.4, f + 9, 9.4); K.takista(7.4, -3, -12.8, 22.3, f + 7, 12.3); K.takista(-22.3, -3, -8.6, -17.2, f + 6, 8); K.takista(-24.2, -3, -2.9, -22.3, f + 6, 3.3);
    // the veranda between the wings: deck, posts, lace, a roof and steps down to the lawn
    const lopp = maa(.55, 17) + .02, ramp = (x, z) => z < 13 ? f : f + (lopp - f) * Math.min(1, (z - 13) / 4);
    P.kast(0x9a7650, -6.3, -3, 9.4, 7.4, f, 13); K.pind(-6.3, 9.4, 7.4, 13, f); K.pind(-1.6, 13, 2.7, 17, ramp);
    P.nel(0x8a6a48, [-1.6, lopp, 17], [2.7, lopp, 17], [2.7, f, 13], [-1.6, f, 13]);
    for (const x of [-6, -3.9, -1.6, 2.7, 5, 7.1]) { P.kast(VALGE, x - .09, f, 12.7, x + .09, f + 3.3, 12.9); K.takista(x - .12, f - .5, 12.68, x + .12, f + 3, 12.92); }
    for (const [a, b] of [[-6.3, -1.6], [2.7, 7.4]]) { pits(P, a, 12.86, b, 12.86, f + .1, .8); K.takista(a, f - .5, 12.75, b, f + .95, 12.95); }
    pits(P, -6.3, 12.95, 7.4, 12.95, f + 2.5, .95); P.kast(VALGE, -6.4, f + 3.4, 9.4, 7.5, f + 3.6, 13.1); P.nel(KATUS, [-6.4, f + 3.6, 13.1], [7.5, f + 3.6, 13.1], [7.5, f + 4.3, 9.4], [-6.4, f + 4.3, 9.4]);
    pilt(P, C.silt, .55, f + 3.55, 13.1, 0, 5.4, .9); pilt(P, C.uks, .55, f, 9.4, 0, 2, 2.75, .12);
    for (const x of [-4, 5.1]) { pilt(P, C.aken, x, f + .4, 9.4, 0, 1.4, 2.4, .12); P.kast(PUU, x - .9, f + .4, 9.7, x + .9, f + .48, 10.2); P.kast(PUU, x - .9, f + .48, 9.55, x + .9, f + 1, 9.65); K.takista(x - .9, f, 9.5, x + .9, f + .45, 10.2); K.iste(x, 10, 0, { h: .48, y: f }); }
    // lamps and flower beds on the lawn
    for (const x of [-9, 10]) { const y = maa(x, 15.5); P.toru(TUME, x, y - .2, 15.5, .1, .06, 3.2, 6); P.toru(0xfff0c0, x, y + 3, 15.5, .16, .22, .35, 6); P.toru(TUME, x, y + 3.35, 15.5, .3, 0, .25, 6); K.ring(x, 15.5, .18, y - .5, y + 3); }
    for (const x of [-13, 15]) { const y = maa(x, 15); P.toru(0x5a4030, x, y - .3, 15, 1.2, 1.1, .45, 10); for (let i = 0; i < 14; i++) { const a = i * 2.4, r = .2 + (i % 5) * .18; P.toru([0xd0404a, 0xe8c040, 0xf0f0f0][i % 3], x + Math.sin(a) * r, y + .15, 15 + Math.cos(a) * r, .1, 0, .2, 5); } K.ring(x, 15, 1.2, y - .5, y + .6); }
    P.lopp();
    K.uks(.55, 9.45, 0, { to: 'saal', label: 'Astu kuursaali', w: 1.8, y: f });
    const daam = K.inimene({ x: -2.6, z: 11.2, y: f, a: .3, nimi: 'suvitaja Alma', pose: 'seisab', jutt: ['tulin Peterburist muda võtma', 'sees mängib orkester', 'see pits on puust. KÕIK', 'härra, teie püksid on kortsus'], look: { woman: true, top: 0xf0e8e0, hair: 0x8a5a30, age: 41 } });
    K.tegu({ id: 'pits', x: 5, z: 14, y: maa(5, 14), r: 1.8, label: 'Imetle puitpitsi', fn: () => { const g = G(); g.say(g.P, kord(K, 'pits', ['keegi nikerdas seda aasta', 'vanaema laudlina, aga maja', 'üks jupp puudu. mitte mina']), 2.4); g.hiljem?.(1.8, () => g.say(daam, 'ainult silmadega, noormees', 2.2)); if (!o.pits) { o.pits = 1; g.add(50, 'imetlesid puitpitsi'); } } });
  }
  // ---------- the white hall: band on the stage, dance floor, café
  function saal(K) {
    pildid(K); asjad(K); const P = Pliiats(K), G = () => K.G, o = K.o, f = pohi(K), x0 = -13, x1 = 14, z0 = -10, z1 = 9.2, h = 4.8, H = f + h;
    K.pind(x0, z0, x1, z1, f);
    for (let i = 0; i < 27; i++) for (let j = 0; j < 16; j++) { const x = x0 + i, z = z0 + j * 1.2, t = x >= -5 && x < 6 && z >= -6 && z < 3.5; P.nel(t ? ((i + j) % 2 ? 0xc89858 : 0x8a5a30) : (i % 2 ? 0xa87c50 : 0x9c7248), [x, f, z + 1.2], [x + 1, f, z + 1.2], [x + 1, f, z], [x, f, z]); }
    const sein = (ax, az, bx, bz) => { P.nel(0xf2ecdc, [ax, f + 1, az], [bx, f + 1, bz], [bx, H, bz], [ax, H, az]); P.nel(0xc8b688, [ax, f, az], [bx, f, bz], [bx, f + 1, bz], [ax, f + 1, az]); };
    sein(x0, z0, x1, z0); sein(x1, z0, x1, z1); sein(x1, z1, x0, z1); sein(x0, z1, x0, z0); P.nel(0xe8e2d0, [x0, H, z0], [x1, H, z0], [x1, H, z1], [x0, H, z1]);
    K.takista(x0 - .3, f - 1, z0 - .3, x0, H, z1 + .3); K.takista(x1, f - 1, z0 - .3, x1 + .3, H, z1 + .3); K.takista(x0, f - 1, z0 - .3, x1, H, z0); K.takista(x0, f - 1, z1, x1, H, z1 + .3);
    for (const x of [-10, -6.5, -3, 4, 7.5, 11]) pilt(P, C.aken, x, f + .8, z1, PI, 1.8, 3);
    for (const z of [-6, -2, 2, 6]) { pilt(P, C.aken, x0, f + .8, z, H2, 1.8, 3); pilt(P, C.aken, x1, f + .8, z, -H2, 1.8, 3); }
    pilt(P, C.uks, .55, f, z1, PI, 2, 2.75); pilt(P, C.silt, .55, f + 3, z1, PI, 3.4, .57);
    for (const z of [z0 + .06, z1 - .06]) pits(P, x0, z, x1, z, H - .7, .7); for (const x of [x0 + .06, x1 - .06]) pits(P, x, z0, x, z1, H - .7, .7);
    // the stage with a piano, a drum and red curtains
    P.kast(0x6a3a24, -5.5, f, z0, 6.5, f + .4, -7); K.pind(-5.5, z0, 6.5, -7, f + .4);
    for (const s of [-1, 1]) for (let i = 0; i < 5; i++) { const x = (s < 0 ? -6.7 : 6.5) + i * .28; P.toru(i % 2 ? 0x8a1f2a : 0x9c2a34, x, f, z0 + .25, .17, .17, h - .3, 6); }
    P.kast(TUME, -4.6, f + .4, -9.6, -2.8, f + 1.6, -9); P.kast(TUME, -4.6, f + 1.05, -9, -2.8, f + 1.2, -8.6); P.kast(VALGE, -4.5, f + 1.2, -8.85, -2.9, f + 1.24, -8.62); K.takista(-4.6, f + .4, -9.6, -2.8, f + 1.6, -8.6);
    P.toru(0xb8332c, 3.8, f + .4, -9, .55, .55, .6, 10); P.toru(VALGE, 3.8, f + 1, -9, .57, .57, .06, 10); P.toru(0xd8b050, 4.8, f + 1.5, -9, .4, .02, .08, 8); P.toru(TUME, 4.8, f + .4, -9, .03, .03, 1.1, 5); K.ring(3.8, -9, .6, f, f + 1.4);
    // café tables along the walls, a counter and the slate
    for (const [x, z] of [[-10.5, -5], [-10.5, 0], [-10.5, 5], [11.5, -5], [11.5, 0]]) { P.toru(TUME, x, f, z, .05, .05, .75, 6); P.toru(VALGE, x, f + .72, z, .6, .6, .05, 10); P.toru(0xd0404a, x, f + .77, z, .07, .1, .18, 6); K.ring(x, z, .55, f, f + .85);
      for (const s of [-1, 1]) { const Z = z + s * 1.05; P.kast(PUU, x - .24, f + .42, Z - .24, x + .24, f + .48, Z + .24); P.kast(PUU, x - .24, f + .48, Z + s * .18, x + .24, f + 1, Z + s * .25); for (const i of [-.18, .18]) for (const j of [-.18, .18]) P.kast(TUME, x + i - .025, f, Z + j - .025, x + i + .025, f + .42, Z + j + .025); K.iste(x, Z, s > 0 ? PI : 0, { h: .48, y: f }); } }
    P.kast(0xf8f5ec, 9.5, f, 4.2, 10.3, f + 1.05, 8); P.kast(PUU, 9.4, f + 1.05, 4.1, 10.4, f + 1.13, 8.1); K.takista(9.4, f, 4.1, 10.4, f + 1.15, 8.1);
    for (let i = 0; i < 6; i++) P.toru(i % 2 ? 0xd8a060 : 0x5a2a1c, 9.9, f + 1.13, 4.6 + i * .55, .2, .18, .14, 8);
    pilt(P, C.tahvel, x1, f + 1.4, 6, -H2, 1.8, 1.5, .1);
    for (const [x, z] of [[.5, -1.2], [-7, 2], [8, -3]]) { P.toru(0xd8b050, x, H - .9, z, .03, .03, .9, 5); P.toru(0xd8b050, x, H - 1, z, .7, .7, .08, 10); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; P.toru(0xfff4cc, x + Math.sin(a) * .7, H - .92, z + Math.cos(a) * .7, .07, 0, .2, 5); P.toru(0xd8f0ff, x + Math.sin(a) * .55, H - 1.25, z + Math.cos(a) * .55, 0.001, .06, .2, 4); } }
    P.lopp(); K.valgus(.5, H - 1.2, -2, 0xffe2b0, 10, 16); K.valgus(-8, H - 1, 3, 0xffd9a0, 7, 12); K.valgus(9, H - 1, 4, 0xffd9a0, 7, 12);
    K.uks(.55, z1 - .1, PI, { to: null, label: 'Mine parki', w: 2, y: f });
    const kapell = K.inimene({ x: .6, z: -8.2, y: f + .4, a: 0, nimi: 'kapellmeister Arvi', pose: 'seisab', jutt: ['valss on kolmes, mitte kuues', 'trummar magab lahtiste silmadega', 'klaver on häälest ära aastast 1889', 'soovilugu maksab, vaikus ka'], look: { top: 0x1c1c22, hair: 0xd8d8d8, age: 63 } });
    K.inimene({ x: -3.6, z: -8.1, y: f + .4, a: PI, nimi: 'pianist Malle', pose: 'seisab', jutt: ['ma mängin kõike, mis on valss', 'see klahv jääb kinni'], look: { woman: true, top: 0x5a2a5a, hair: 0x4a3020, age: 52 } });
    const tadi = K.inimene({ x: 11, z: 6.2, y: f, a: -H2, nimi: 'kohvikuproua Helmi', pose: 'seisab', jutt: ['kringel on tänane. eilsest', 'šampus on külm, mina ka', 'tantsijatele vett ei anna', 'istu maha, tuuakse'], look: { woman: true, top: 0x2a2a30, hair: 0xc9a060, age: 57 } });
    const paar = [K.inimene({ x: -2.4, z: -1.5, y: f, a: H2, pose: 'tantsib', look: { woman: true, top: 0xb83a4a, hair: 0x2a1c14, age: 30 } }), K.inimene({ x: -1.6, z: -1.5, y: f, a: -H2, pose: 'tantsib', look: { top: 0x2a3448, hair: 0x8a6a4a, age: 34 } })];
    const vanarahu = K.inimene({ x: 4.4, z: -2.5, y: f, a: -.6, nimi: 'tantsuõpetaja Rein', pose: 'seisab', jutt: ['vasak. ei, teine vasak', 'selg sirgu, õlu käest', 'sa tantsid nagu kapp', 'väga hea. peaaegu'], look: { top: 0x3a2a22, hair: 0x777777, age: 60 } });
    const ost = (id, z, label, hind, k, utl, p) => K.tegu({ id, x: 8.8, z, y: f, r: .8, label: `${label}, ${hind} €`, fn: () => { const g = G(); if (!g.maksa?.(hind)) return g.say(tadi, 'võlgu ainult vaadata', 2); g.take?.(k); g.say(tadi, utl, 2.2); if (!o[id]) { o[id] = 1; g.add(20, p); } } });
    ost('kook', 4.8, 'Osta kohv ja kook', 4, 'kuressaare_kook', 'kringel on soe', 'jõid kuursaalis kohvi'); ost('limps', 6.1, 'Osta limonaad', 2, 'kuressaare_limps', 'kollane nagu maja', 'jõid limonaadi'); ost('sampus', 7.4, 'Osta šampus', 6, 'kuressaare_sampus', 'peenele härrale', 'jõid kuursaalis šampust');
    K.tegu({ id: 'soov', x: .6, z: -6.4, y: f, r: 1.3, label: 'Telli soovilugu, 2 €', fn: () => { const g = G(); if (!g.maksa?.(2)) return g.say(kapell, 'tasuta mängime ainult vaikust', 2.4); g.fx?.('boing'); g.say(kapell, kord(K, 'lugu', ['"Saaremaa valss". jälle', 'lugu vanast Opelist, aeglaselt', 'polka! hoidke toole', '"Üks õlu veel", kolmes osas']), 2.8); g.toast('pa-ra-raa, um-pa-pa'); if (!o.soov) { o.soov = 1; g.add(60, 'tellisid kapellilt loo'); } } });
    let tants = null, tt = 0;
    const lopeta = () => { const g = G(); if (g.P.sc === tants) g.pysti(); tants = null; };
    K.tegu({ id: 'tants', x: .5, z: 0, y: f, r: 2.6, label: 'Tantsi valssi', on: () => !G().P.sc, fn: () => { const g = G(), q = g.koht(K, .5, 0, 0, 0); tt = 0; tants = g.P.sc = { x: q.x, y: K.g.position.y + f, z: q.z, face: q.face, eye: 1.4, out: [g.P.p.x, g.P.p.y, g.P.p.z, g.P.face], pose: (m, t) => { m.body.position.y = Math.abs(Math.sin(t * 4.7)) * .07; m.armL.rotation.set(-1.5, 0, .6); m.armR.rotation.set(-1.1, 0, -.9); m.legL.rotation.x = Math.sin(t * 4.7) * .35; m.legR.rotation.x = -Math.sin(t * 4.7) * .35; } };
      g.say(vanarahu, kord(K, 'juhend', ['ja ÜKS kaks kolm', 'vaata silma, mitte jalgu', 'keeruta, ära kuku']), 2.6); if (!o.tants) { o.tants = 1; g.add(120, 'tantsisid kuursaalis valssi'); } } });
    K.tegu({ id: 'aitab', x: .5, z: 0, y: f, sc: 1, r: 5, label: 'Lõpeta tants', on: () => tants && G().P.sc === tants, fn: () => { lopeta(); G().say(G().P, 'pea käib ringi', 2); } });
    K.tick(dt => { paar.forEach((p, i) => { p.g.rotation.y += dt * .7; }); if (!tants || G().P.sc !== tants) return; tt += dt; const [X, Z] = K.linna(.5 + Math.sin(tt * .9) * 2.2, -1 + Math.cos(tt * .9) * 2.2); tants.x = X; tants.z = Z; tants.face = tt * 3.1; });
  }
  Koht({
    id: 'kuressaare_kuursaal', nimi: 'Kuressaare kuursaal', x: -131316, z: 130528, a: .064, r: 45, kaugus: 450, etak: [178342], takso: [-131352, 130479, -.57], tapp: [],
    valis, kauge(K) { const P = Pliiats(K); pildid(K); maja(P, .2, 0); P.lopp(); },
    sees: { saal: { h: 6, auk: false, valgus: { taevas: 0xfff2dc, maa: 0x8a7458 }, tee: saal } }
  });
}
