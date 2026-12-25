// Kuressaare keskväljak: the baroque town hall with its two stone lions and the weigh house with the curly gable (a gallery and council hall behind the town hall door, a home brew pub behind the weigh house door), a café terrace, an old scale and a man who tells of Suur Tõll. Frame: the middle of the town hall, +z its front (north-west) towards the square.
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
  const pilt = (P, u, x, y, z, a, w, h, d = .06, m = MA) => { const c = Math.cos(a), s = Math.sin(a), p = (i, j) => [x + i * c + d * s, y + j, z - i * s + d * c]; P.nel(m, p(-w / 2, 0), p(w / 2, 0), p(w / 2, h), p(-w / 2, h), u); };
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
  const vaekoda = (P, lahe, ux = 0) => {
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
    esi(C.uks, 0, ux, 2, 3 - ux, .06); for (const v of [-3.3, 3.3]) esi(C.aken, v, 1.1, 1.3, 2); for (const v of [-3.3, 0, 3.3]) esi(C.aken, v, 4.1, 1.2, 1.8); esi(C.vae, 0, 3.25, 2.8, .6); esi(C.luuk, 0, H + .9, 1.2, 1.4); esi(C.aken, 0, H + 3.2, .8, 1.1);
    for (const s of [-1, 1]) for (let i = 0; i < 9; i++) { const u = 3.5 + i * 5, p = V(u, s * VW, 0), a = VA + s * H2; for (const y of [1.2, 4]) { const q = V(u, s * VW, y); pilt(P, C.aken, q[0], q[1], q[2], a, 1.2, 1.8); } if (i % 4 == 2) pilt(P, C.uks, p[0], 0, p[2], a, 1.3, 2.4, .1); }
    // the hoist beam above the hatch
    { const a = V(-1.2, 0, H + 2.55), b = V(0, 0, H + 2.55); for (let i = 0; i < 4; i++) { const x = a[0] + (b[0] - a[0]) * i / 3, z = a[2] + (b[2] - a[2]) * i / 3; P.kast(PUU, x - .14, H + 2.4, z - .14, x + .14, H + 2.65, z + .14); } P.kast(RAUD, a[0] - .03, H + 1.2, a[2] - .03, a[0] + .03, H + 2.4, a[2] + .03); P.toru(RAUD, a[0], H + .95, a[2], .18, .06, .25, 6); }
  };
  const asjad = K => { const I = K.G.item; if (!I) return;
    I.kuressaare_kali ||= { n: 'kali', make: () => { const g = new T.Group(), q = new T.Mesh(new T.CylinderGeometry(.06, .05, .17, 8), K.mat(0x6a3a1a)); q.position.y = .09; g.add(q); return g; } };
    I.kuressaare_supp ||= { n: 'kapsasupp', sook: 1, make: () => { const g = new T.Group(); for (const [a, b, h, y, c] of [[.11, .07, .08, .04, 0xc8a878], [.1, .1, .01, .085, 0xb8b25a]]) { const q = new T.Mesh(new T.CylinderGeometry(a, b, h, 10), K.mat(c)); q.position.y = y; g.add(q); } return g; } }; };
  const joogid = K => { const I = K.G.item; if (!I) return; const j = (n, joob) => ({ n, joob, make: () => Drinks.make('beer', 1.5) }); I.kuressaare_kodu ||= j('koduõlu', 9); I.kuressaare_kadak ||= j('kadakaõlu', 11); I.kuressaare_nap ||= { ...j('kadakanaps', 14), make: () => Drinks.make('laua', 1.5) }; };
  const kord = (K, k, l) => l[(K.o[k] = ((K.o[k] ?? -1) + 1) % l.length)];
  const LUGU = ['elas kord Saaremaal hiiglane Suur Tõll', 'naine Piret keetis kapsasuppi', 'Tõll astus Muhusse kapsaid tooma', 'meri oli talle põlvini', 'vanapagan tuli, Tõll võttis vankriratta', 'kividega loopis. sellest meil need kivid', 'ja supp sai alati õigeks ajaks', 'lõpp. kes maksab mulle õlle v'];

  function valis(K) {
    pildid(K); asjad(K); joogid(K); const P = Pliiats(K), G = () => K.G, o = K.o, W = World;
    const maa = (x, z) => { const [X, Z] = K.linna(x, z); return W.ground(X, Z) - W.ground(-130912, 130104); };
    raekoda(P, 1); const ux = Math.min(0, maa(...[V(-.3, 0, 0)].map(q => [q[0], q[2]])[0])); vaekoda(P, 1, ux);
    K.takista(-14.4, -3, -7.8, 14.4, 9, 7.8); { const p = V(VL / 2, 0, 0); K.kastR(p[0], p[2], VA, VW, VL / 2, -3, 7, null); }
    for (const s of [-1, 1]) K.takista(s * 1.45 - .3, 0, 7.8, s * 1.45 + .3, 3.6, 8.35);
    K.pind(-2.1, 7.8, 2.1, 9, (x, z) => Math.max(maa(x, z), z < 8.5 ? .3 : .15));
    for (const s of [-1, 1]) { lovi(P, s * 3.2, 9.3, s); K.takista(s * 3.2 - .6, -1, 8.5, s * 3.2 + .6, 2.3, 10.1); }
    const lovile = (s, id) => K.tegu({ id, x: s * 3.2, z: 10.6, r: 1.2, label: 'Silita lõvi', fn: () => { const g = G(); g.say(g.P, kord(K, 'lovi', ['külm kiisu', 'nina on läikima hõõrutud', 'ta ei nurru', 'see toob õnne. vist']), 2.2); if (!o[id]) { o[id] = 1; g.add(30, 'silitasid raekoja lõvi'); if (o.lv && o.lp) g.add(100, 'mõlemad lõvid silitatud'); } } });
    lovile(-1, 'lv'); lovile(1, 'lp');
    K.uks(0, 7.9, 0, { to: 'raekoda', label: 'Astu raekotta', w: 2.2 }); { const p = V(-.1, 0, 0); K.uks(p[0], p[2], VA, { to: 'vaekoda', label: 'Astu vaekõrtsi', w: 2, y: ux }); }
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
  // ---------- inside: one atlas of its own, lit by itself
  let MB;
  const sisepildid = K => {
    if (MB) return;
    MB = K.tex(512, 512, g => {
      const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, t = (x, y, w, q, z, c) => { g.fillStyle = c; g.font = `bold ${z}px Georgia,serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, x, y, w); };
      const O = (x, y, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }, K3 = (c, ...p) => { g.fillStyle = c; g.beginPath(); g.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.fill(); };
      F('#fff', 0, 0, 512, 512);
      for (let i = 0; i < 8; i++) { F('#b8933f', i % 4 * 128, (i >> 2) * 128, 128, 128); F('#e9e2cc', i % 4 * 128 + 8, (i >> 2) * 128 + 8, 112, 112); }
      F('#9cc0d8', 10, 10, 108, 60); F('#2f5f80', 10, 70, 108, 48); K3('#f4f0e4', 62, 28, 62, 72, 92, 72); K3('#5a3420', 40, 74, 100, 74, 88, 86, 50, 86);
      F('#c8d8e0', 138, 10, 108, 76); F('#6a8a40', 138, 86, 108, 32); K3('#6a4628', 176, 96, 208, 96, 200, 52, 184, 52); g.strokeStyle = '#2a1a10'; g.lineWidth = 5; g.beginPath(); g.moveTo(164, 26); g.lineTo(220, 82); g.moveTo(220, 26); g.lineTo(164, 82); g.stroke();
      F('#d8c8a0', 266, 10, 108, 108); O(320, 42, 18, '#d8a878'); K3('#7a4a20', 302, 44, 338, 44, 320, 84); F('#3a5a3a', 292, 62, 56, 56); K3('#7a4a20', 304, 52, 336, 52, 320, 90); O(362, 96, 18, '#6a3a1a'); O(362, 96, 5, '#d8b050');
      F('#7a2a30', 394, 10, 108, 108); O(448, 56, 36, '#a8702a'); O(448, 62, 24, '#d8a850'); O(438, 54, 4, '#222'); O(458, 54, 4, '#222'); K3('#4a2a1a', 440, 66, 456, 66, 448, 76); F('#d8a850', 428, 92, 40, 26);
      F('#e8b080', 10, 138, 108, 50); F('#4a6a8a', 10, 188, 108, 58); F('#8a887c', 30, 160, 68, 50); for (const x of [30, 52, 74]) { F('#8a887c', x, 148, 14, 14); } K3('#a2432f', 88, 150, 106, 172, 70, 172);
      F('#3a6a7a', 138, 138, 108, 108); g.fillStyle = '#c8b890'; g.beginPath(); g.ellipse(190, 192, 38, 15, 0, 0, 7); g.fill(); K3('#c8b890', 222, 192, 242, 176, 242, 208); O(168, 188, 4, '#222');
      F('#e8e0c8', 266, 138, 108, 108); for (const [x, y, r, c] of [[320, 196, 44, '#6a8a3a'], [306, 190, 28, '#8aaa4a'], [332, 192, 28, '#9aba5a'], [320, 186, 22, '#c0d880']]) O(x, y, r, c); t(320, 148, 100, 'KAPSAS nr 4', 13, '#5a4a2a');
      F('#8a98a8', 394, 138, 108, 108); O(448, 180, 24, '#e0b890'); F('#1a1a22', 420, 204, 56, 42); K3('#e8e4d8', 440, 204, 456, 204, 448, 222); F('#1a1a22', 424, 150, 48, 16); O(440, 178, 3, '#222'); O(456, 178, 3, '#222'); F('#5a3420', 436, 190, 24, 4);
      F('#c8c0a8', 0, 256, 128, 160); F('#bcd8ea', 10, 266, 108, 140); F('#f6f2e8', 61, 266, 6, 140); for (const y of [310, 358]) F('#f6f2e8', 10, y, 108, 6);
      F('#8f8d83', 128, 256, 128, 192); F('#5a3420', 140, 268, 104, 180); F('#2e180c', 190, 268, 4, 180); for (const x of [148, 200]) for (const y of [280, 338, 396]) { F('#43240f', x, y, 36, 44); F('#6c4028', x + 5, y + 5, 26, 34); } O(184, 366, 4, '#d8b050'); O(200, 366, 4, '#d8b050');
      F('#3a2a1c', 256, 256, 256, 48); t(384, 281, 244, 'RAEGALERII', 32, '#f0dca0'); F('#6a2a22', 256, 304, 256, 48); t(384, 329, 244, 'RAESAAL', 32, '#f6e6b0');
      F('#2f3b30', 256, 352, 256, 160); ['VAEKÕRTS', 'koduõlu ..... 3 €', 'kadakaõlu ... 4 €', 'kuivatatud latikas', 'võlgu ei kaalu'].forEach((q, i) => t(384, 372 + i * 30, 240, q, i ? 19 : 28, i == 4 ? '#e0b060' : '#f2eede'));
      F('#f0ead8', 0, 416, 128, 96); K3('#2b5a8a', 34, 424, 94, 424, 94, 470, 64, 506, 34, 470); F('#e8e4d4', 52, 450, 24, 34); for (const x of [48, 60, 72]) F('#e8e4d4', x, 440, 8, 12);
    });
    MB.emissive = new T.Color(0xffffff); MB.emissiveMap = MB.map; MB.emissiveIntensity = .5;
  };
  const maal = i => cell(i % 4 * 128, (i >> 2) * 128, 128, 128), D = { aken: cell(0, 256, 128, 160), uks: cell(128, 256, 128, 192), gal: cell(256, 256, 256, 48), saal: cell(256, 304, 256, 48), menuu: cell(256, 352, 256, 160), vapp: cell(0, 416, 128, 96) };
  // a room drawn in its own axes: X to the left looking in, Z inwards; Q puts a point of it into the frame, a0 is its turn
  const ruum = (K, P, Q, a0) => {
    const q = (X, y, Z) => Q(X, y, Z), nel = (m, a, b, c, d, u) => P.nel(m, q(...a), q(...b), q(...c), q(...d), u);
    const at = (X, Z) => { const p = q(X, 0, Z); return [p[0], p[2]]; };
    return { nel, at,
      sein: (m, x0, z0, x1, z1, y0, y1) => nel(m, [x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0]),
      tk(x0, z0, x1, z1, y0 = 0, y1 = 4) { const [x, z] = at((x0 + x1) / 2, (z0 + z1) / 2); K.kastR(x, z, a0, (x1 - x0) / 2, (z1 - z0) / 2, y0, y1, null); },
      kast(m, x0, y0, z0, x1, y1, z1, solid) { const [x, z] = at((x0 + x1) / 2, (z0 + z1) / 2); K.kastR(x, z, a0, (x1 - x0) / 2, (z1 - z0) / 2, y0, y1, typeof m == 'number' ? K.mat(m) : m, !!solid); },
      pilt(u, X, y, Z, a, w, h, d = .03) { const p = q(X, y, Z); pilt(P, u, p[0], p[1], p[2], a + a0, w, h, d, MB); },
      asi: (n, X, Z, a = 0, o) => { const [x, z] = at(X, Z); return K.asi(n, x, z, a + a0, o); },
      iste: (X, Z, a, o) => K.iste(...at(X, Z), a + a0, o),
      inimene: o => { const [x, z] = at(o.x, o.z); return K.inimene({ ...o, x, z, a: o.a + a0 }); },
      tegu: (id, X, Z, label, fn, r = 1.3) => { const [x, z] = at(X, Z); K.tegu({ id, x, z, r, label, fn }); } };
  };
  const hiljem = (K, s, f) => K.G?.hiljem?.(s, f), heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8);
  const kord1 = (K, id, n, t) => { if (!K.o[id]) { K.o[id] = 1; K.G.add(n, t); } };

  function raekodaSees(K) {
    pildid(K); asjad(K); joogid(K); sisepildid(K); const P = Pliiats(K), G = () => K.G, o = K.o, R = ruum(K, P, (x, y, z) => [x, y, z], 0), H = 4.4, SE = K.mat(0xf2eee2, { emissive: 0x302e28 }), RI = 0xc9b878;
    K.pind(-13.8, -7.2, 13.8, 7.2, 0);
    for (let i = 0; i < 23; i++) for (let j = 0; j < 12; j++) { const x = -13.8 + i * 1.2, z = -7.2 + j * 1.2; R.nel((i + j) % 2 ? 0x77736a : 0xcfc8b6, [x, 0, z + 1.2], [x + 1.2, 0, z + 1.2], [x + 1.2, 0, z], [x, 0, z]); }
    R.sein(SE, -13.8, -7.2, 13.8, -7.2, 0, H); R.sein(SE, 13.8, 7.2, -13.8, 7.2, 0, H); R.sein(SE, -13.8, 7.2, -13.8, -7.2, 0, H); R.sein(SE, 13.8, -7.2, 13.8, 7.2, 0, H);
    R.nel(SE, [-13.8, H, -7.2], [13.8, H, -7.2], [13.8, H, 7.2], [-13.8, H, 7.2]);
    R.tk(-14.2, -7.6, 14.2, -7.2); R.tk(-14.2, 7.2, 14.2, 7.6); R.tk(-14.2, -7.6, -13.8, 7.6); R.tk(13.8, -7.6, 14.2, 7.6);
    for (let i = -6; i <= 6; i++) P.kast(PUU, i * 2.1 - .1, H - .22, -7.2, i * 2.1 + .1, H - .001, 7.2);
    for (const s of [-1, 1]) { const x = s * 4.8; for (const [z0, z1] of [[-7.2, -1.6], [1.6, 7.2]]) R.kast(SE, x - .15, 0, z0, x + .15, H, z1, true); R.kast(SE, x - .15, 3.2, -1.6, x + .15, H, 1.6); R.pilt(s < 0 ? D.gal : D.saal, x - s * .16, 3.35, 0, -s * H2, 2.4, .48); for (const z of [-1.6, 1.6]) P.toru(RI, x - s * .25, 0, z, .14, .12, 3.2, 8); }
    for (const x of [6.5, 9, 12, -3, 3]) { R.pilt(D.aken, x, 1.1, -7.2, 0, 1.3, 2.1); if (x > 3) R.pilt(D.aken, x, 1.1, 7.2, PI, 1.3, 2.1); }
    R.pilt(D.uks, 0, 0, 7.2, PI, 2.2, 3.2); K.uks(0, 7.15, PI, { to: null, label: 'Mine välja', w: 2.2 });
    // the entrance hall: the desk, the guest book, two small lions
    R.asi('kirjutuslaud', 2.8, -3.2, 0); const leida = R.inimene({ x: 2.8, z: -4.3, a: 0, nimi: 'proua Leida', pose: 'seisab', jutt: ['galerii vasakul, saal paremal', 'jalad puhtaks, põrand on vana', 'lõvisid siia ei lubata', 'linnapea on lõunal. eilsest saati'], look: { woman: true, top: 0x33415a, hair: 0xd8d0c0, age: 63, glasses: 1 } });
    for (const s of [-1, 1]) { R.kast(KIVI2, s * 2.2 - .35, 0, 5.4, s * 2.2 + .35, .7, 6.3, true); const x = s * 2.2, z = 5.85; P.kast(0xc2beb0, x - .22, .7, z - .25, x + .22, 1.15, z + .25); P.toru(0x9e9a8c, x, 1.05, z - .12, .28, .22, .45, 7); P.kast(0xc2beb0, x - .15, 1.2, z - .45, x + .15, 1.55, z - .15); }
    R.kast(PUU, -3.4, 0, -3.5, -2.4, 1, -2.9, true); R.kast(0xf6f2e4, -3.15, 1, -3.4, -2.65, 1.05, -3.05); R.pilt(D.vapp, 0, 2.3, -7.2, 0, 1.6, 1.2);
    R.tegu('raamat', -2.9, -2.4, 'Kirjuta külalisraamatusse', () => { G().say(G().P, kord(K, 'raamat', ['"lõvid head. 10/10"', '"Kerb oli siin"', '"õlu puudu. muidu ilus"', '"mitte keegi ei uskunud et me galeriisse läheme"']), 2.8); kord1(K, 'kirjutas', 30, 'jätsid raekotta autogrammi'); });
    R.tegu('klaas', 2.8, -2.2, 'Võta tervitusnaps', () => { const g = G(); if (o.naps >= 1 && g.S.drunk > 40) return g.say(leida, 'sulle aitab, see on raekoda', 2.4); o.naps = (o.naps || 0) + 1; g.take?.('kuressaare_nap'); g.say(leida, 'kadakanaps. linna poolt', 2.4); });
    // the gallery: eight pictures, a bench, the keeper
    const PILD = [['meri ja paat', 'paat on minust kainem'], ['Angla tuuleveski', 'tuulab ka pildil'], ['Suur Tõll', 'vankriratas on päris suur'], ['lõvi portree', 'tal on minu soeng'], ['linnus õhtul', 'seal oli vist pood'], ['latikas', 'näljaseks teeb'], ['kapsas nr 4', 'kus on nr 1 kuni 3 v'], ['üks tähtis härra', 'vaatab ainult mind']];
    const kohad = [[-12.3, -7.2, 0], [-9.5, -7.2, 0], [-6.9, -7.2, 0], [-13.8, -3.5, H2], [-13.8, 0, H2], [-13.8, 3.5, H2], [-9.5, 7.2, PI], [-6.9, 7.2, PI]];
    kohad.forEach(([x, z, a], i) => { if (i != 4) R.pilt(maal(i), x, 1.2, z, a, 1.3, 1.3, .06); R.tegu('pilt' + i, x + Math.sin(a) * 1.2, z + Math.cos(a) * 1.2, 'Vaata pilti', () => { const g = G(); o.nahtud = (o.nahtud || 0) | 1 << i; g.say(g.P, `${PILD[i][0]}. ${PILD[i][1]}`, 2.8); if (o.nahtud == 255) kord1(K, 'koik', 120, 'vaatasid kogu galerii läbi'); }, 1.1); });
    const viltu = new T.Mesh(new T.PlaneGeometry(1.3, 1.3), MB); { const g = viltu.geometry.attributes.uv, u = maal(4); [u[3], u[2], u[0], u[1]].forEach((p, i) => g.setXY(i, p[0], p[1])); } viltu.position.set(-13.76, 1.85, 0); viltu.rotation.set(0, H2, 0); viltu.rotateZ(o.sirge ? 0 : .22); K.g.add(viltu); K.lahti(viltu);
    R.tegu('kohenda', -11.2, 1.2, () => o.sirge ? 'Keera pilt viltu' : 'Kohenda pilti', () => { const g = G(); o.sirge = !o.sirge; viltu.rotation.set(0, H2, 0); viltu.rotateZ(o.sirge ? 0 : .22); heli(K, 'klirin'); g.say(mari, o.sirge ? 'oi aitäh. aasta oli viltu' : 'ÄRA PUUTU', 2.4); if (o.sirge) kord1(K, 'kohendas', 50, 'panid kunsti sirgeks'); }, 1.1);
    R.asi('pink', -9.4, 0, 0); R.iste(-9.4, 0, -H2, { h: .46 });
    const mari = R.inimene({ x: -7.2, z: 3.6, a: -2.2, nimi: 'giid Maimu', pose: 'seisab', jutt: ['näpud taskus', 'see kapsas maksab rohkem kui teie auto', 'raekoda on 1670. aastast', 'pildid on Saaremaa omad, nagu õlugi'], look: { woman: true, top: 0x6a2a40, hair: 0x8a5a30, age: 47 } });
    // the council hall: the long table, the mayor's chair, the bell
    R.kast(0x5a3a22, 7.6, .7, -1, 11.4, .78, 1, true); R.kast(PUU, 7.9, 0, -.7, 8.1, .7, .7); R.kast(PUU, 10.9, 0, -.7, 11.1, .7, .7); R.kast(0x2f6a4a, 7.8, .78, -.8, 11.2, .79, .8);
    for (const x of [8.2, 9.5, 10.8]) for (const s of [-1, 1]) { R.asi('tool', x, s * 1.5, s > 0 ? PI : 0); R.iste(x, s * 1.5, s > 0 ? PI : 0, { h: .46 }); }
    R.kast(0x8e2430, 12.6, 0, -.45, 13.2, .48, .45); R.kast(PUU, 13.2, 0, -.55, 13.4, 1.9, .55, true); R.kast(RI, 13.15, 1.9, -.6, 13.45, 2.1, .6); R.iste(12.85, 0, -H2, { h: .48 }); R.pilt(D.vapp, 13.8, 2.4, 0, -H2, 1.6, 1.2);
    P.toru(KULD, 9, .79, 0, .11, .04, .16, 8); P.toru(PUU, 9, .95, 0, .025, .025, .1, 5);
    const sekr = R.inimene({ x: 7, z: -4.6, a: .5, nimi: 'sekretär Juhan', pose: 'seisab', jutt: ['istung algab siis kui kell heliseb', 'päevakorras on ainult lõvide pesu', 'linnapea tool on polsterdatud. ainuke', 'protokolli läheb kõik'], look: { top: 0x23252c, hair: 0x3a2a1c, age: 39 } });
    R.tegu('kell', 9, -2.3, 'Helista istungikella', () => { const g = G(), n = o.kell = (o.kell || 0) + 1; heli(K, 'kell'); g.toast(['ISTUNG ON AVATUD', 'jälle istung v', 'volikogu jookseb kokku'][(n - 1) % 3], n == 1 ? 'huge' : ''); hiljem(K, 1.6, () => g.say(sekr, K.pick(['esimene punkt: kes selle õlle maksab', 'hääletame. kes on poolt', 'protokollin: keegi helistas niisama']), 2.8)); kord1(K, 'istung', 80, 'avasid linnavolikogu istungi'); }, 1.5);
    R.tegu('kone', 11.8, -1.4, 'Pea linnapea kõne', () => { const g = G(); g.say(g.P, kord(K, 'kone', ['KALLID SAARLASED', 'luban igale majale õlletoru', 'sild mandrile. või vähemalt juttu sillast', 'aitäh. nüüd sööma']), 2.8); if (o.kone == 2) { heli(K, 'sammud'); kord1(K, 'pidas', 100, 'pidasid raekojas kõne'); } }, 1.3);
    R.asi('kroonlyhter', 9.5, 0, 0, { y: 2.9 }); R.asi('lill', -3.8, 6.4, 0); R.asi('lill', 3.8, 6.4, 0);
    P.lopp(); K.valgus(-9, 3.6, 0, 0xfff4e0, 8, 14); K.valgus(0, 3.6, 0, 0xffeccc, 8, 14); K.valgus(9, 3.4, 0, 0xffe6bc, 8, 14);
  }

  function vaekodaSees(K) {
    pildid(K); asjad(K); joogid(K); sisepildid(K); const P = Pliiats(K), G = () => K.G, o = K.o, a0 = VA + PI, R = ruum(K, P, (X, y, Z) => V(Z, -X, y), a0), H = 3.8, SE = K.mat(0xd8c39a, { emissive: 0x2a2418 }), W = 4.8, L = 18;
    const pp = [[-W, .3], [W, .3], [W, L], [-W, L]].map(p => R.at(...p)), xs = pp.map(p => p[0]), zs = pp.map(p => p[1]);
    K.pind(Math.min(...xs), Math.min(...zs), Math.max(...xs), Math.max(...zs), (x, z) => { const dx = x + 19.4, dz = z - 40.45, u = -.425 * dx + .905 * dz, v = -.905 * dx - .425 * dz; return u > .2 && u < L + .1 && Math.abs(v) < W + .1 ? 0 : -1e9; });
    for (let i = 0; i < 12; i++) { const x = -W + i * .8; R.nel(i % 2 ? 0x7a5a38 : 0x6c4e30, [x, 0, L], [x + .8, 0, L], [x + .8, 0, .4], [x, 0, .4]); }
    R.sein(SE, -W, L, -W, .4, 0, H); R.sein(SE, W, .4, W, L, 0, H); R.sein(SE, -W, .4, W, .4, 0, H); R.sein(SE, W, L, -W, L, 0, H);
    R.nel(0x8a6a44, [-W, H, .4], [W, H, .4], [W, H, L], [-W, H, L]);
    R.tk(-W - .4, 0, W + .4, .4); R.tk(-W - .4, L, W + .4, L + .4); R.tk(-W - .4, 0, -W, L + .4); R.tk(W, 0, W + .4, L + .4);
    for (let z = 2; z < L; z += 2.6) { R.kast(PUU, -W, H - .28, z - .14, W, H - .02, z + .14); for (const s of [-1, 1]) R.kast(PUU, s * W - .12, 0, z - .12, s * W + .12, H - .28, z + .12); }
    for (const z of [3.3, 8.5, 13.5]) { R.pilt(D.aken, W, 1.1, z, -H2, 1.1, 1.5); if (z > 12) R.pilt(D.aken, -W, 1.1, z, H2, 1.1, 1.5); }
    R.pilt(D.uks, 0, 0, .4, 0, 1.8, 2.8); { const [x, z] = R.at(0, .5); K.uks(x, z, a0, { to: null, label: 'Mine välja', w: 1.8 }); }
    // the counter with the taps, barrels behind it
    R.asi('baarilett', -2.9, 7.5, H2, { w: 4.4 }); R.asi('olletapp', -2.9, 6.6, H2, { y: 1.1 }); R.asi('olletapp', -2.9, 8.4, H2, { y: 1.1 });
    for (const z of [6, 7.3, 8.6]) R.asi('tynn', -4.4, z, 0); for (const z of [6.2, 7.5, 8.8]) { R.asi('baaripukk', -2.1, z, -H2); }
    R.pilt(D.menuu, -W, 1.7, 10.6, H2, 1.9, 1.2);
    const peremees = R.inimene({ x: -3.75, z: 7.9, a: H2, nimi: 'pruulija Aivar', pose: 'seisab', jutt: ['õlu on oma tehtud, ära küsi millest', 'retsept on vanaemalt. vanaema enam ei mäleta', 'siin kaaluti vanasti vilja, nüüd mehi', 'kolmandast kruusist räägid saare keelt', 'kadakas annab maitse ja peavalu'], look: { top: 0x6a5a3a, hair: 0xb06a30, age: 58 } });
    const kruus = (k, hind, utl) => () => { const g = G(); if (!g.maksa?.(hind)) return g.say(peremees, 'võlgu ei kaalu', 2); const n = o.kruusid = (o.kruusid || 0) + 1; g.take?.(k); g.say(peremees, n == 3 ? 'nüüd oled kohalik' : utl, 2.4); kord1(K, 'koduolu', 40, 'proovisid Saare koduõlut'); if (n == 3) kord1(K, 'kolm', 100, 'said kõrtsis saarlaseks'); };
    R.tegu('kodu', -1.7, 6.8, 'Osta koduõlu, 3 €', kruus('kuressaare_kodu', 3, 'vahtu on, järelikult elus'), 1); R.tegu('kadakas', -1.7, 8.2, 'Osta kadakaõlu, 4 €', kruus('kuressaare_kadak', 4, 'see torkab natuke'), 1);
    // the barrel that works too hard
    R.asi('tynn', 3.9, 16.6, 0); R.asi('tynn', 2.9, 16.9, 0); R.tegu('punn', 3.3, 15.7, 'Katsu käärivat tünni', () => { const g = G(), n = o.punn = (o.punn || 0) + 1, [x, z] = R.at(3.9, 16.6); g.say(g.P, n % 3 ? K.pick(['see mühiseb', 'kuulen seal keegi elab']) : 'PUNN LENDAS', 2.4); if (!(n % 3)) { heli(K, 'klirin'); g.fx?.('boing'); const q = g.koht?.(K, x, z, 0); if (q && g.puff) g.puff(new T.Vector3(q.x, q.y + 1.1, q.z), 40, 0xf2e8c8, { sp: 2.5, up: 4, s: .12 }); hiljem(K, 1.2, () => g.say(peremees, 'NO TORE. see oli reedene', 2.6)); kord1(K, 'lendas', 80, 'lasid tünnil punni välja'); } }, 1.3);
    // tables with benches
    for (const [x, z] of [[2.6, 4.6], [2.6, 9.4], [-2.4, 13.4]]) { R.asi('laud_baar', x, z, 0, { n: 1 }); for (const s of [-1, 1]) { R.asi('tool', x, z + s * .85, s > 0 ? PI : 0); R.iste(x, z + s * .85, s > 0 ? PI : 0, { h: .46 }); } }
    R.inimene({ x: 2.6, z: 10.25, a: PI, nimi: 'vana Jüri', pose: 'istub', jutt: ['istun siin Tõllu ajast', 'mandril pidid olema inimesed. ei usu', 'su sõber jõi mu kruusi', 'hea õlu, halb tool'], look: { top: 0x44464a, hair: 0xe4e4e4, age: 82 } });
    // the old beam scale from the ceiling, and darts at the far end
    R.kast(RAUD, -.03, 2.5, 12.47, .03, H - .28, 12.53); R.kast(PUU, 1.2 - 2.6, 2.42, 12.42, 1.4, 2.52, 12.58); for (const x of [-1.3, 1.3]) { R.kast(RAUD, x - .02, .5, 12.48, x + .02, 2.42, 12.52); R.kast(0x6a4628, x - .45, .42, 12.05, x + .45, .5, 12.95); R.tk(x - .45, 12.05, x + .45, 12.95, 0, .5); }
    R.tegu('kaal', 1.3, 11.5, 'Kaalu end õlle vastu', () => { const g = G(), n = o.kruusid || 0; g.say(peremees, n ? `täpselt ${n * 7} kruusi raskune` : 'joo enne, muidu pole ausat kaalu', 2.6); heli(K, 'klirin'); kord1(K, 'kaalus', 40, 'vaekoda kaalus su üle'); }, 1.2);
    R.asi('noolelaud', 0, L - .1, PI); R.tegu('nool', 0, L - 2.2, 'Viska noolt', () => { const g = G(); heli(K, 'sammud'); g.say(g.P, K.pick(['kümme!', 'seina', 'lakke', 'peremehe mütsi', 'KESKELE. kogemata']), 2.2); o.nool = (o.nool || 0) + 1; if (o.nool == 3) kord1(K, 'viskas', 50, 'viskasid kõrtsis nooli'); }, 1.3);
    R.tegu('laul', 0, 4.6, 'Laula Saaremaa valssi', () => { const g = G(); g.fx?.('choir'); g.say(g.P, 'tii-ra-raa TII-RA-RAA', 2.4); hiljem(K, 2.4, () => g.say(peremees, K.pick(['valesti, aga valju', 'tantsida võib ka', 'lehmad tulid koju']), 2.4)); }, 1.3);
    P.lopp(); { const l = (X, y, Z, c, p, r) => { const [x, z] = R.at(X, Z); K.valgus(x, y, z, c, p, r); }; l(0, 3.2, 4, 0xffcc88, 7, 11); l(-2, 3, 9, 0xffbb70, 7, 11); l(0, 3.2, 14, 0xffcc88, 6, 11); }
  }
  Koht({
    id: 'kuressaare_keskvaljak', nimi: 'Kuressaare keskväljak', x: -130912, z: 130104, a: -2.242, r: 60, kaugus: 450, etak: [179482, 5698155], takso: [-130935, 130098, 2.4], tapp: [],
    valis, kauge(K) { World.ground(-130912, 130104); const P = Pliiats(K); raekoda(P, 0); vaekoda(P, 0); P.lopp(); },
    sees: { raekoda: { h: 4.4, valgus: { taevas: 0xfff6e4, maa: 0x8a7a66 }, tee: raekodaSees }, vaekoda: { h: 3.8, valgus: { taevas: 0xffe2b8, maa: 0x6a5238 }, tee: vaekodaSees } }
  });
}
