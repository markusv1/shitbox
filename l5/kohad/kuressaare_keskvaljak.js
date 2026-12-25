// Kuressaare keskväljak: the baroque town hall with its two stone lions and the weigh house with the curly gable (both outside only), a café terrace, an old scale and a man who tells of Suur Tõll. Frame: the middle of the town hall, +z its front (north-west) towards the square.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, VALGE = 0xf0ead8, KOLL = 0xe6c87e, KIVI = 0xa9a79c, KIVI2 = 0x8f8d83, KATUS = 0xa2432f, KATUS2 = 0x8e3929, PUU = 0x4a2e1c, RAUD = 0x34363b, KULD = 0xd8b050;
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
  const C = { aken: cell(0, 0, 96, 144), uks: cell(96, 0, 128, 192), vapp: cell(224, 0, 112, 128), raad: cell(0, 192, 384, 56), vae: cell(0, 248, 256, 56), menuu: cell(0, 304, 192, 160), luuk: cell(336, 0, 96, 112), kell: cell(336, 112, 96, 96) };
  let MA;
  const pildid = K => {
    if (MA) return;
    MA = K.tex(512, 512, g => {
      const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, t = (x, y, w, q, z, c) => { g.fillStyle = c; g.font = `bold ${z}px Georgia,serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, x, y, w); };
      F('#fff', 0, 0, 512, 512);
      F('#a9a79c', 0, 0, 96, 144); F('#f6f2e8', 8, 8, 80, 128); for (const x of [14, 50]) for (const y of [14, 54, 94]) F('#2c3e4a', x, y, 32, 36);
      F('#8f8d83', 96, 0, 128, 192); F('#5a3420', 108, 14, 104, 178); F('#2e180c', 158, 14, 4, 178); for (const x of [116, 168]) for (const y of [26, 84, 142]) { F('#43240f', x, y, 36, 44); F('#6c4028', x + 5, y + 5, 26, 34); } F('#d8b050', 149, 110, 7, 7); F('#d8b050', 165, 110, 7, 7);
      F('#f0ead8', 224, 0, 112, 128); g.fillStyle = '#2b5a8a'; g.beginPath(); g.moveTo(238, 14); g.lineTo(322, 14); g.lineTo(322, 66); g.quadraticCurveTo(314, 104, 280, 118); g.quadraticCurveTo(246, 104, 238, 66); g.fill(); F('#e8e4d4', 262, 46, 36, 50); for (const x of [258, 274, 290]) F('#e8e4d4', x, 34, 12, 16); F('#2b5a8a', 274, 70, 12, 26); F('#d8b050', 238, 12, 84, 5);
      F('#3a2a1c', 0, 192, 384, 56); t(192, 221, 370, 'RAEKODA 1670', 34, '#f0dca0');
      F('#6a2a22', 0, 248, 256, 56); t(128, 277, 240, 'VAEKODA', 36, '#f6e6b0');
      F('#2f3b30', 0, 304, 192, 160); ['KOHVIK', 'õlu ........ 4 €', 'kali ........ 2 €', 'kapsasupp .. 5 €', 'Tõllu portsu ei ole'].forEach((q, i) => t(96, 324 + i * 30, 180, q, i ? 18 : 26, i == 4 ? '#e0b060' : '#f2eede'));
      F('#8f8d83', 336, 0, 96, 112); F('#6a4628', 344, 8, 80, 104); F('#3a2412', 382, 8, 4, 104); for (const y of [30, 80]) F('#26282c', 344, y, 80, 6);
      F('#f0ead8', 336, 112, 96, 96); g.fillStyle = '#26282c'; g.beginPath(); g.arc(384, 160, 44, 0, 7); g.fill(); g.fillStyle = '#f6f2e8'; g.beginPath(); g.arc(384, 160, 37, 0, 7); g.fill(); F('#26282c', 382, 130, 4, 32); F('#26282c', 382, 158, 24, 4);
    });
    MA.emissive = new T.Color(0xffffff); MA.emissiveMap = MA.map; MA.emissiveIntensity = .08;
  };
  const pilt = (P, u, x, y, z, a, w, h, d = .06) => { const c = Math.cos(a), s = Math.sin(a), p = (i, j) => [x + i * c + d * s, y + j, z - i * s + d * c]; P.nel(MA, p(-w / 2, 0), p(w / 2, 0), p(w / 2, h), p(-w / 2, h), u); };
  // the town hall: 28.8 x 15.6, two floors, a tall hipped roof
  const raekoda = (P, lahe) => {
    const x = 14.35, z = 7.75, H = 8.4, R = 15.6, rx = 8.5;
    P.kast(lahe ? VALGE : 0xe4deca, -x, -3, -z, x, H, z);
    for (const [a, b, c, d] of [[[-x - .5, H, z + .5], [x + .5, H, z + .5], [rx, R, 0], [-rx, R, 0]], [[x + .5, H, -z - .5], [-x - .5, H, -z - .5], [-rx, R, 0], [rx, R, 0]]]) P.nel(KATUS, a, b, c, d);
    P.kolm(KATUS2, [x + .5, H, z + .5], [x + .5, H, -z - .5], [rx, R, 0]); P.kolm(KATUS2, [-x - .5, H, -z - .5], [-x - .5, H, z + .5], [-rx, R, 0]);
    if (!lahe) return;
    P.kast(KIVI, -x - .55, H - .35, -z - .55, x + .55, H, z + .55); P.kast(KIVI, -x - .08, -.6, -z - .08, x + .08, .5, z + .08);
    for (let i = -3; i <= 3; i++) { const X = i * 3.7; pilt(P, C.aken, X, 4.9, z, 0, 1.5, 2.3); pilt(P, C.aken, X, 4.9, -z, PI, 1.5, 2.3); if (i) pilt(P, C.aken, X, 1.3, z, 0, 1.5, 2.3); pilt(P, C.aken, X, 1.3, -z, PI, 1.5, 2.3); }
    for (const s of [-1, 1]) for (const Z of [-4.2, 0, 4.2]) for (const y of [1.3, 4.9]) pilt(P, C.aken, s * x, y, Z, s * H2, 1.4, 2.2);
    for (const s of [-1, 1]) for (const X of [-x + .35, x - .35]) P.kast(KIVI, X - .35, .5, s * z - .12, X + .35, H - .35, s * z + .12);
    // the stone portal, the arms and the sign
    for (const s of [-1, 1]) { P.toru(KIVI, s * 1.45, .3, z + .25, .24, .2, 3.3, 8); P.kast(KIVI2, s * 1.45 - .35, 0, z, s * 1.45 + .35, .4, z + .6); }
    P.kast(KIVI, -1.9, 3.6, z - .1, 1.9, 3.95, z + .55); P.kolm(KIVI, [-1.9, 3.95, z + .3], [1.9, 3.95, z + .3], [0, 4.75, z + .3]);
    pilt(P, C.uks, 0, .3, z, 0, 2.3, 3.3, .1); pilt(P, C.vapp, 0, 4.85, z, 0, 1.3, 1.5, .34); pilt(P, C.raad, 0, 6.45, z, 0, 3.4, .5);
    P.kast(KIVI2, -2.1, -.5, z, 2.1, .15, z + 1.2); P.kast(KIVI, -1.5, .15, z, 1.5, .3, z + .7);
    // dormers, chimneys, the little turret with its clock
    for (const X of [-6, 0, 6]) { const Z = z - 1.6, y = H + 1.7; P.kast(VALGE, X - .6, y - .3, Z - 1.2, X + .6, y + 1, Z); pilt(P, C.aken, X, y - .15, Z, 0, .7, 1, .03); P.kolm(VALGE, [X - .75, y + 1, Z], [X + .75, y + 1, Z], [X, y + 1.7, Z]); P.nel(KATUS2, [X - .8, y + .95, Z + .15], [X, y + 1.75, Z + .15], [X, y + 1.75, Z - 2], [X - .8, y + .95, Z - 1.6]); P.nel(KATUS2, [X, y + 1.75, Z + .15], [X + .8, y + .95, Z + .15], [X + .8, y + .95, Z - 1.6], [X, y + 1.75, Z - 2]); }
    for (const X of [-7, 7]) P.kast(0xd8d2c0, X - .5, R - 2, -.5, X + .5, R + 1.2, .5);
    P.kast(VALGE, -1.1, R - 1, -1.1, 1.1, R + 1.2, 1.1); pilt(P, C.kell, 0, R - .1, 1.1, 0, 1.2, 1.2, .03); P.toru(0x3f6a5a, 0, R + 1.2, 0, 1.5, .4, 1.1, 8); P.toru(VALGE, 0, R + 2.3, 0, .4, .4, .8, 8); P.toru(0x3f6a5a, 0, R + 3.1, 0, .6, 0, 1.6, 8); P.toru(KULD, 0, R + 4.6, 0, .06, .06, 1, 5);
  };
  // a sitting stone lion on its plinth, looking to +z
  const lovi = (P, x, z, s) => {
    P.kast(KIVI2, x - .55, -.4, z - .75, x + .55, .75, z + .75); P.kast(KIVI, x - .62, .75, z - .82, x + .62, .9, z + .82);
    const S = 0xc2beb0, D = 0x9e9a8c; P.kast(S, x - .32, .9, z - .65, x + .32, 1.45, z - .05); P.kast(S, x - .26, .9, z - .2, x + .26, 1.85, z + .25);
    for (const i of [-.22, .22]) { P.kast(S, x + i - .09, .9, z + .15, x + i + .09, 1.45, z + .4); P.kast(D, x + i - .11, .9, z + .35, x + i + .11, 1.05, z + .7); }
    P.toru(D, x + s * .06, 1.65, z + .12, .42, .34, .75, 7); P.kast(S, x - .22, 1.9, z + .2, x + .22, 2.35, z + .55); P.kast(S, x - .14, 1.92, z + .5, x + .14, 2.1, z + .68); for (const i of [-.11, .11]) P.kast(RAUD, x + i - .035, 2.17, z + .55, x + i + .035, 2.24, z + .57); P.kast(RAUD, x - .06, 2.06, z + .68, x + .06, 2.11, z + .7); for (const i of [-.2, .2]) P.kast(D, x + i - .07, 2.35, z + .22, x + i + .07, 2.48, z + .34);
  };
  // the weigh house: its own long axis, u along it from the gable end, v across
  const V = (u, v, y) => [-19.4 - .425 * u - .905 * v, y, 40.45 + .905 * u - .425 * v], VA = Math.atan2(.425, -.905), VL = 47.2, VW = 5.2;
  const vaekoda = (P, lahe) => {
    const H = 6.4, R = 11.4, k = lahe ? KOLL : 0xd8bc78;
    const seina = (u0, v0, u1, v1) => P.nel(k, V(u0, v0, -3), V(u1, v1, -3), V(u1, v1, H), V(u0, v0, H));
    seina(0, -VW, 0, VW); seina(0, VW, VL, VW); seina(VL, VW, VL, -VW); seina(VL, -VW, 0, -VW);
    P.nel(KATUS, V(.3, VW + .4, H), V(VL + .3, VW + .4, H), V(VL + .3, 0, R), V(.3, 0, R)); P.nel(KATUS2, V(VL + .3, -VW - .4, H), V(.3, -VW - .4, H), V(.3, 0, R), V(VL + .3, 0, R));
    P.kolm(k, V(VL, VW, H), V(VL, -VW, H), V(VL, 0, R));
    // the curly gable: stacked steps with round shoulders, a finial on top
    const astmed = [[VW, H], [VW - .2, H + .5], [3.9, H + 1], [3.5, H + 2.2], [2.5, H + 2.8], [2.1, H + 4.4], [1.2, H + 5], [.7, H + 6], [0, H + 6.5]];
    for (let i = 0; i < astmed.length - 1; i++) { const [a, ya] = astmed[i], [b, yb] = astmed[i + 1]; for (const [u, d] of [[0, 1], [.45, -1]]) d > 0 ? P.nel(k, V(u, -a, ya), V(u, a, ya), V(u, b, yb), V(u, -b, yb)) : P.nel(k, V(u, a, ya), V(u, -a, ya), V(u, -b, yb), V(u, b, yb));
      if (lahe) for (const s of [-1, 1]) { const A = V(-.08, s * a, ya), B = V(-.08, s * b, yb), Cc = V(.55, s * b, yb), D = V(.55, s * a, ya); s > 0 ? P.nel(VALGE, A, D, Cc, B) : P.nel(VALGE, B, Cc, D, A); } }
    if (!lahe) return;
    for (const [v, y, r] of [[-4.2, H + .9, .55], [4.2, H + .9, .55], [-2.8, H + 2.7, .45], [2.8, H + 2.7, .45]]) { const p = V(.2, v, y - r); P.toru(VALGE, p[0], p[1], p[2], r, r, r * 2, 8); }
    { const p = V(.2, 0, H + 6.5); P.toru(VALGE, p[0], p[1], p[2], .25, .05, 1, 6); }
    const esi = (u, v, y, w, h, d) => { const p = V(0, v, y); pilt(P, u, p[0], p[1], p[2], VA, w, h, d); };
    esi(C.uks, 0, 0, 2, 3, .06); for (const v of [-3.3, 3.3]) esi(C.aken, v, 1.1, 1.3, 2); for (const v of [-3.3, 0, 3.3]) esi(C.aken, v, 4.1, 1.2, 1.8); esi(C.vae, 0, 3.25, 2.8, .6); esi(C.luuk, 0, H + .9, 1.2, 1.4); esi(C.aken, 0, H + 3.2, .8, 1.1);
    for (const s of [-1, 1]) for (let i = 0; i < 9; i++) { const u = 3.5 + i * 5, p = V(u, s * VW, 0), a = VA + s * H2; for (const y of [1.2, 4]) { const q = V(u, s * VW, y); pilt(P, C.aken, q[0], q[1], q[2], a, 1.2, 1.8); } if (i % 4 == 2) pilt(P, C.uks, p[0], 0, p[2], a, 1.3, 2.4, .1); }
    // the hoist beam above the hatch
    { const a = V(-1.2, 0, H + 2.55), b = V(0, 0, H + 2.55); for (let i = 0; i < 4; i++) { const x = a[0] + (b[0] - a[0]) * i / 3, z = a[2] + (b[2] - a[2]) * i / 3; P.kast(PUU, x - .14, H + 2.4, z - .14, x + .14, H + 2.65, z + .14); } P.kast(RAUD, a[0] - .03, H + 1.2, a[2] - .03, a[0] + .03, H + 2.4, a[2] + .03); P.toru(RAUD, a[0], H + .95, a[2], .18, .06, .25, 6); }
  };
  const asjad = K => { const I = K.G.item; if (!I) return;
    I.kuressaare_kali ||= { n: 'kali', make: () => { const g = new T.Group(), q = new T.Mesh(new T.CylinderGeometry(.06, .05, .17, 8), K.mat(0x6a3a1a)); q.position.y = .09; g.add(q); return g; } };
    I.kuressaare_supp ||= { n: 'kapsasupp', sook: 1, make: () => { const g = new T.Group(); for (const [a, b, h, y, c] of [[.11, .07, .08, .04, 0xc8a878], [.1, .1, .01, .085, 0xb8b25a]]) { const q = new T.Mesh(new T.CylinderGeometry(a, b, h, 10), K.mat(c)); q.position.y = y; g.add(q); } return g; } }; };
  const kord = (K, k, l) => l[(K.o[k] = ((K.o[k] ?? -1) + 1) % l.length)];
  const LUGU = ['elas kord Saaremaal hiiglane Suur Tõll', 'naine Piret keetis kapsasuppi', 'Tõll astus Muhusse kapsaid tooma', 'meri oli talle põlvini', 'vanapagan tuli, Tõll võttis vankriratta', 'kividega loopis. sellest meil need kivid', 'ja supp sai alati õigeks ajaks', 'lõpp. kes maksab mulle õlle v'];

  function valis(K) {
    pildid(K); asjad(K); const P = Pliiats(K), G = () => K.G, o = K.o, W = World;
    const maa = (x, z) => { const [X, Z] = K.linna(x, z); return W.ground(X, Z) - W.ground(-130912, 130104); };
    raekoda(P, 1); vaekoda(P, 1);
    K.takista(-14.4, -3, -7.8, 14.4, 9, 7.8); for (let u = 2.5; u < VL; u += 2.5) for (const v of [-2.6, 2.6]) { const p = V(u, v, 0); K.ring(p[0], p[2], 2.7, -3, 7); }
    for (const s of [-1, 1]) K.takista(s * 1.45 - .3, 0, 7.8, s * 1.45 + .3, 3.6, 8.35);
    K.pind(-2.1, 7.8, 2.1, 9, (x, z) => Math.max(maa(x, z), z < 8.5 ? .3 : .15));
    for (const s of [-1, 1]) { lovi(P, s * 3.2, 9.3, s); K.takista(s * 3.2 - .6, -1, 8.5, s * 3.2 + .6, 2.3, 10.1); }
    const lovile = (s, id) => K.tegu({ id, x: s * 3.2, z: 10.6, r: 1.2, label: 'Silita lõvi', fn: () => { const g = G(); g.say(g.P, kord(K, 'lovi', ['külm kiisu', 'nina on läikima hõõrutud', 'ta ei nurru', 'see toob õnne. vist']), 2.2); if (!o[id]) { o[id] = 1; g.add(30, 'silitasid raekoja lõvi'); if (o.lv && o.lp) g.add(100, 'mõlemad lõvid silitatud'); } } });
    lovile(-1, 'lv'); lovile(1, 'lp');
    K.tegu({ id: 'uks', x: 0, z: 9, r: 1.3, label: 'Koputa raekotta', fn: () => { const g = G(); g.fx?.('boing'); g.say(g.P, kord(K, 'kop', ['KOP KOP', 'linnapea, õlut on v', 'kedagi pole. või teeskleb']), 2.2); } });
    // the café on the square: tables with sunshades, the counter, the slate
    const laud = (x, z, c) => { const y = maa(x, z); P.toru(RAUD, x, y, z, .05, .05, 2.3, 6); P.toru(0xf0ead8, x, y + .72, z, .55, .55, .05, 10); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2, b = a + PI / 4, q = (t, r, h) => [x + Math.sin(t) * r, y + h, z + Math.cos(t) * r], m = i % 2 ? c : 0xf4f0e4; P.kolm(m, q(a, 1.25, 2.15), q(b, 1.25, 2.15), [x, y + 2.6, z]); P.kolm(m, q(b, 1.25, 2.15), q(a, 1.25, 2.15), [x, y + 2.6, z]); } K.ring(x, z, .5, y - .5, y + .85);
      for (const s of [-1, 1]) { const X = x + s * 1.0; P.kast(PUU, X - .24, y + .42, z - .24, X + .24, y + .48, z + .24); P.kast(PUU, X + s * .18, y + .48, z - .24, X + s * .25, y + .98, z + .24); for (const i of [-.18, .18]) for (const j of [-.18, .18]) P.kast(RAUD, X + i - .025, y - .1, z + j - .025, X + i + .025, y + .42, z + j + .025); K.iste(X, z, -s * H2, { h: .48, y }); } };
    laud(3.5, 27, 0xb8332c); laud(8.5, 28.5, 0x2f6a4a); laud(13.5, 27, 0xb8332c);
    { const x = 8.5, z = 33, y = maa(x, z); P.kast(0x7a5030, x - 1.4, y - .5, z - .4, x + 1.4, y + 1.05, z + .4); P.kast(PUU, x - 1.5, y + 1.05, z - .5, x + 1.5, y + 1.13, z + .5); for (const s of [-1.35, 1.35]) P.kast(PUU, x + s - .06, y, z + .35, x + s + .06, y + 2.5, z + .47); P.kast(0xb8332c, x - 1.6, y + 2.45, z - .6, x + 1.6, y + 2.6, z + .7); for (let i = 0; i < 5; i++) P.toru(i % 2 ? 0xd8a02a : 0x6a3a1a, x - 1 + i * .5, y + 1.13, z - .15, .07, .08, .2, 7); P.toru(RAUD, x + .9, y + 1.13, z + .15, .22, .26, .3, 10); K.takista(x - 1.5, y - 1, z - .5, x + 1.5, y + 1.2, z + .5);
      const tx = x + 2.6, ty = maa(tx, z - 1); P.kast(PUU, tx - .6, ty, z - 1.04, tx + .6, ty + 1.15, z - .96); pilt(P, C.menuu, tx, ty + .1, z - 1.04, PI, 1.1, .95, .01); K.takista(tx - .6, ty - .5, z - 1.1, tx + .6, ty + 1.15, z - .9); }
    // Tõll's pebble and the old scale
    { const x = 20, z = 25, y = maa(x, z); P.toru(0x8a8880, x, y - .2, z, 1.1, 1.25, .7, 7); P.toru(0x98968c, x, y + .5, z, 1.25, .5, .75, 7, .4); K.ring(x, z, 1.25, y - .5, y + 1.3); }
    const [kx, , kz] = V(-3.2, -3, 0), ky = maa(kx, kz);
    P.toru(PUU, kx, ky - .2, kz, .14, .11, 2.9, 7); P.kast(RAUD, kx - 1.2, ky + 2.55, kz - .05, kx + 1.2, ky + 2.65, kz + .05); for (const s of [-1, 1]) { P.kast(RAUD, kx + s * 1.15 - .02, ky + .5, kz - .02, kx + s * 1.15 + .02, ky + 2.55, kz + .02); P.kast(0x6a4628, kx + s * 1.15 - .45, ky + .4, kz - .45, kx + s * 1.15 + .45, ky + .5, kz + .45); } P.toru(RAUD, kx - 1.15, ky + .5, kz, .2, .2, .3, 8); K.ring(kx, kz, .2, ky - .5, ky + 2.6);
    P.lopp();
    const teenindaja = K.inimene({ x: 8.5, z: 33.9, y: maa(8.5, 33.9), a: PI, nimi: 'ettekandja Mari', pose: 'seisab', jutt: ['supp on nagu Piretil', 'istu julgelt, toolid on kuivad', 'kajakas saab ka arve', 'tänavu tuuline, hoia topsi'], look: { woman: true, top: 0x2a2a30, hair: 0xc9a060, age: 24 } });
    const vestja = K.inimene({ x: 18, z: 27, y: maa(18, 27), a: -1.9, nimi: 'jutumees Ants', pose: 'seisab', jutt: ['tahad Tõllust kuulda v', 'see kivi siin lendas Muhust', 'mu vanaisa nägi ta saabast', 'raekojas on lõvid, meres oli Tõll'], look: { top: 0x6a5a38, hair: 0xe8e8e8, age: 74 } });
    const kaal = K.inimene({ x: kx + 2.2, z: kz - .6, y: maa(kx + 2.2, kz - .6), a: -H2, nimi: 'kaalumeister Peeter', pose: 'seisab', jutt: ['kaal ei valeta', 'siin kaaluti rukist, nüüd turiste', 'vasikas oli kergem'], look: { top: 0x3a4a3a, hair: 0x5a4030, age: 51 } });
    const ost = (id, x, label, hind, k, utl, p) => K.tegu({ id, x, z: 31.7, y: maa(x, 31.7), r: .85, label: `${label}, ${hind} €`, fn: () => { const g = G(); if (!g.maksa?.(hind)) return g.say(teenindaja, 'võlgu ei kalla', 2); g.take?.(k); g.say(teenindaja, utl, 2.2); if (!o[id]) { o[id] = 1; g.add(20, p); } } });
    ost('olu', 7.1, 'Osta õlu', 4, 'beer', 'külm Saare õlu', 'jõid raekoja ees õlut'); ost('supp', 8.5, 'Osta kapsasupp', 5, 'kuressaare_supp', 'Piret keetis ise', 'said Tõllu suppi'); ost('kali', 9.9, 'Osta kali', 2, 'kuressaare_kali', 'see ei hakka pähe', 'jõid kalja nagu viisakas');
    K.tegu({ id: 'toll', x: 17.6, z: 27, y: maa(17.6, 27), r: 1.7, label: () => o.lugu ? 'Kuula edasi' : 'Kuula Suurt Tõllu', fn: () => { const g = G(), n = (o.lugu || 0) % LUGU.length; o.lugu = n + 1; g.say(vestja, LUGU[n], 3.2); if (n == LUGU.length - 1) { o.lugu = 0; if (!o.kuulas) { o.kuulas = 1; g.add(120, 'kuulasid Suure Tõllu loo ära'); } } } });
    K.tegu({ id: 'kaalu', x: kx + 1.2, z: kz - .9, y: ky, r: 1.5, label: 'Kaalu ennast', fn: () => { const g = G(), n = o.kaal = (o.kaal || 0) + 1; g.fx?.('boing'); g.say(kaal, kord(K, 'kaalud', ['seitse puuda ja üks õlu', 'raskem kui eile', 'kaal läks katki. ei, ikka töötab', 'pool Tõlla saabast']), 2.6); if (n == 1) g.add(50, 'lasid end vaekojas kaaluda'); } });
  }
  Koht({
    id: 'kuressaare_keskvaljak', nimi: 'Kuressaare keskväljak', x: -130912, z: 130104, a: -2.242, r: 60, kaugus: 450, etak: [179482, 5698155], takso: [-130935, 130098, 2.4], tapp: [],
    valis, kauge(K) { World.ground(-130912, 130104); const P = Pliiats(K); raekoda(P, 0); vaekoda(P, 0); P.lopp(); }
  });
}
