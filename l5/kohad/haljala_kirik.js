// Haljala Mauritiuse kirik: the fortress church by the road, massive west tower turning eight-sided with a tall dark spire, straight plastered limestone walls with tall pointed windows, coats of arms by the portal; inside the tower room with a fireplace and firing slits to hide in, and the three-aisled vaulted church with a gallery, organ and pulpit. Frame: the west front, +z out, +x south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  // the pen: flat triangles gathered by material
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
  // flat shapes on a wall that looks at a, d out of it: round or pointed arch, circle, rectangle
  const kuju = (P, m, x, y, z, a, d, l, o, u) => { const c = Math.cos(a), s = Math.sin(a), p = ([i, j]) => [x + i * c + d * s, y + j, z - i * s + d * c]; for (let i = 0; i < l.length; i++) { const A = l[i], B = l[(i + 1) % l.length]; P.kolm(m, p(o), p(A), p(B), u ? [u(o), u(A), u(B)] : undefined); } };
  const kaar = (P, m, x, y, z, a, w, h, d = .03, terav) => { const l = [[-w / 2, 0], [w / 2, 0]]; if (terav) l.push([w / 2, h - w * .75], [w * .3, h - w * .28], [0, h], [-w * .3, h - w * .28], [-w / 2, h - w * .75]); else for (let i = 0; i <= 8; i++) { const q = i / 8 * PI; l.push([Math.cos(q) * w / 2, h - w / 2 + Math.sin(q) * w / 2]); } kuju(P, m, x, y, z, a, d, l, [0, h * .45]); };
  const ketas = (P, m, x, y, z, a, r, d = .05) => kuju(P, m, x, y, z, a, d, Array.from({ length: 12 }, (_, i) => [Math.cos(i / 6 * PI) * r, Math.sin(i / 6 * PI) * r]), [0, 0]);
  const lapp = (P, m, x, y, z, a, w, h, d = .05, u) => kuju(P, m, x, y, z, a, d, [[-w / 2, 0], [w / 2, 0], [w / 2, h], [-w / 2, h]], [0, h / 2], u && (([i, j]) => [u[0][0] + (u[1][0] - u[0][0]) * (i / w + .5), u[0][1] + (u[2][1] - u[0][1]) * j / h]));
  const aken = (P, x, y, z, a, w, h, terav, trim = 0xf2efe6, klaas = 0x34485a) => { kaar(P, trim, x, y - .15, z, a, w + .34, h + .3, .03, terav); kaar(P, klaas, x, y, z, a, w, h, .05, terav); lapp(P, trim, x, y, z, a, .07, h - .15, .07); for (const k of [.3, .58]) lapp(P, trim, x, y + h * k, z, a, w, .06, .075); };
  // gable roof, ridge along z, with both gable walls
  const viil = (P, m, g, x0, x1, z0, z1, y0, y1, o = .45) => { const c = (x0 + x1) / 2, k = (y1 - y0) / (c - x0) * o; P.nel(m, [x0 - o, y0 - k, z1 + .3], [c, y1, z1 + .3], [c, y1, z0 - .3], [x0 - o, y0 - k, z0 - .3]); P.nel(m, [c, y1, z1 + .3], [x1 + o, y0 - k, z1 + .3], [x1 + o, y0 - k, z0 - .3], [c, y1, z0 - .3]); P.kolm(g, [x0, y0, z1], [x1, y0, z1], [c, y1 - .05, z1]); P.kolm(g, [x1, y0, z0], [x0, y0, z0], [c, y1 - .05, z0]); };
  // four walls of a block seen from outside, without top
  const plokk = (P, m, x0, y0, z0, x1, y1, z1) => { P.nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); P.nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); P.nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); P.nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); };
  // a room seen from inside: boards on the floor, four walls, a flat ceiling, the collisions
  const ruum = (K, P, x0, z0, x1, z1, h, sein, porand = 0x8d6b48, lagi = 0xf0ede4) => {
    const n = Math.max(2, Math.round((x1 - x0) / 1.4)), w = (x1 - x0) / n; for (let i = 0; i < n; i++) P.nel(porand - (i % 2) * 0x080604, [x0 + i * w, 0, z1], [x0 + (i + 1) * w, 0, z1], [x0 + (i + 1) * w, 0, z0], [x0 + i * w, 0, z0]);
    P.nel(sein, [x0, 0, z0], [x1, 0, z0], [x1, h, z0], [x0, h, z0]); P.nel(sein, [x1, 0, z1], [x0, 0, z1], [x0, h, z1], [x1, h, z1]); P.nel(sein, [x0, 0, z1], [x0, 0, z0], [x0, h, z0], [x0, h, z1]); P.nel(sein, [x1, 0, z0], [x1, 0, z1], [x1, h, z1], [x1, h, z0]);
    P.nel(lagi, [x0, h, z0], [x1, h, z0], [x1, h, z1], [x0, h, z1]);
    K.takista(x0 - .5, -1, z0 - .5, x0, h, z1 + .5); K.takista(x1, -1, z0 - .5, x1 + .5, h, z1 + .5); K.takista(x0, -1, z0 - .5, x1, h, z0); K.takista(x0, -1, z1, x1, h, z1 + .5); K.pind(x0, z0, x1, z1, 0);
  };
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8), hiljem = (K, s, f) => K.G?.hiljem?.(s, f);
  // an action that counts how often it has been done
  const tee = (K, id, x, z, label, fn, r = 1.5, y = 0) => K.tegu({ id, x, z, y, r, label, fn: () => fn(K.G, K.o[id] = (K.o[id] || 0) + 1) });
  // one picture sheet: cells are drawn by name and put on walls
  const leht = (K, w) => { const u = (x, y, a, b) => [[(x + 1) / 512, 1 - (y + b - 1) / 512], [(x + a - 1) / 512, 1 - (y + b - 1) / 512], [(x + a - 1) / 512, 1 - (y + 1) / 512], [(x + 1) / 512, 1 - (y + 1) / 512]]; const m = K.tex(512, 512, g => { g.fillStyle = '#fff'; g.fillRect(0, 0, 512, 512); for (const [x, y, a, b, f] of w) { g.save(); g.translate(x, y); g.beginPath(); g.rect(0, 0, a, b); g.clip(); f(g, a, b); g.restore(); } }); m.emissive = new T.Color(0xffffff); m.emissiveMap = m.map; m.emissiveIntensity = .25; return { m, u: w.map(([x, y, a, b]) => u(x, y, a, b)) }; };
  const kiri = (q, bg = '#f2ecd8', fg = '#2a1e14', f = 'bold 44px Georgia,serif') => (g, w, h) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = fg; g.lineWidth = 4; g.strokeRect(4, 4, w - 8, h - 8); g.fillStyle = fg; g.font = f; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, w / 2, h / 2 + 2, w - 24); };
  const SEIN = 0xdcd6c6, PAAS = 0xa8a190, KATUS = 0x8a4234, TIPP = 0x3a4246, VA = 0xf0ecdf, TU = 0x4a2e1c, KU = 0xc9a03a;
  let L;
  const pildid = K => L ||= leht(K, [
    [0, 0, 160, 220, (g, w, h) => { g.fillStyle = '#2a2440'; g.fillRect(0, 0, w, h); g.fillStyle = '#c9954a'; g.fillRect(0, h * .72, w, h); g.fillStyle = '#4a2a18'; g.fillRect(74, 24, 12, 170); g.fillRect(40, 56, 80, 12); g.fillStyle = '#e6c4a0'; g.fillRect(72, 70, 16, 62); g.fillRect(46, 58, 68, 6); g.beginPath(); g.arc(80, 52, 10, 0, 7); g.fill(); g.fillStyle = '#f4efe2'; g.fillRect(68, 118, 24, 18); }],
    [160, 0, 96, 128, (g, w, h) => { g.fillStyle = '#7a2430'; g.fillRect(0, 0, w, h); g.fillStyle = '#e0c060'; g.beginPath(); g.moveTo(16, 16); g.lineTo(80, 16); g.lineTo(80, 70); g.quadraticCurveTo(70, 110, 48, 118); g.quadraticCurveTo(26, 110, 16, 70); g.fill(); g.fillStyle = '#24507a'; g.fillRect(26, 34, 44, 36); g.fillStyle = '#e8e4d8'; g.beginPath(); g.moveTo(48, 36); g.lineTo(66, 68); g.lineTo(30, 68); g.fill(); }],
    [256, 0, 256, 48, kiri('ÄRA KARDA', '#3a2418', '#e8c860', '30px Georgia,serif')]
  ]);
  // outside
  const kere = (P, lahe) => {
    plokk(P, SEIN, -7.6, -2, -8, 8.1, 24, 0);
    P.toru(SEIN, .25, 24, -4, 7.2, 5.6, 10, 8, PI / 8);
    P.toru(TIPP, .25, 34, -4, 6, 3.4, 3, 8, PI / 8); P.toru(TIPP, .25, 37, -4, 3.4, .2, 15, 8, PI / 8); P.toru(KU, .25, 51.6, -4, .4, .4, .5, 6); P.kast(TIPP, .15, 52, -4.1, .35, 54.4, -3.9); P.kast(TIPP, -.5, 53.3, -4.08, 1, 53.55, -3.92);
    P.nel(KATUS, [-8, 23.8, .4], [8.5, 23.8, .4], [5.5, 25.8, -1.4], [-5, 25.8, -1.4]); P.nel(KATUS, [8.5, 23.8, -8.4], [-8, 23.8, -8.4], [-5, 25.8, -6.6], [5.5, 25.8, -6.6]); P.nel(KATUS, [8.5, 23.8, .4], [8.5, 23.8, -8.4], [5.5, 25.8, -6.6], [5.5, 25.8, -1.4]); P.nel(KATUS, [-8, 23.8, -8.4], [-8, 23.8, .4], [-5, 25.8, -1.4], [-5, 25.8, -6.6]);
    plokk(P, SEIN, -9.7, -2, -42, 8.1, 12, -8); viil(P, KATUS, SEIN, -9.7, 8.1, -42, -8, 12, 21.5);
    plokk(P, SEIN, 8.1, -2, -36, 13.7, 7, -8); P.nel(KATUS, [14.2, 6.7, -7.7], [14.2, 6.7, -36.3], [8.1, 11.6, -36.3], [8.1, 11.6, -7.7]); for (const z of [-8, -36]) P.kolm(SEIN, ...(z > -20 ? [[8.1, 7, z], [13.7, 7, z], [8.1, 11.4, z]] : [[13.7, 7, z], [8.1, 7, z], [8.1, 11.4, z]]));
    plokk(P, SEIN, -5.2, -2, -45.2, 8.1, 9, -42); viil(P, KATUS, SEIN, -5.2, 8.1, -45.2, -42, 9, 15, .3);
    if (!lahe) { for (const [x, z, a] of [[.25, 1.3 - 1.25, 0], [8.15, -4, H2], [-7.65, -4, -H2]]) kaar(P, 0x22262a, x, 17, z, a, 2, 4, .1, 1); return; }
    // belfry openings and slits of the tower
    for (const [x, z, a, k] of [[.25, 0, 0, 1], [8.1, -4, H2, 0], [-7.6, -4, -H2, 0], [.25, -8, PI, 0]]) {
      const c = Math.cos(a), s = Math.sin(a);
      for (const i of [-1.8, 1.8]) { kaar(P, PAAS, x + i * c, 17.6, z - i * s, a, 1.9, 4.6, .04, 1); kaar(P, 0x22262a, x + i * c, 17.8, z - i * s, a, 1.4, 4.1, .08, 1); }
      for (const [i, y] of [[-3.2, 9.5], [3, 12.5], [0, 14.2]]) lapp(P, 0x1c1a18, x + i * c, y, z - i * s, a, .28, 1.3, .06);
      lapp(P, PAAS, x, 23.5, z, a, 8 + (k ? 7.9 : 0), .5, .14);
    }
    for (const a of [0, H2, -H2, PI]) kaar(P, 0x22262a, .25 + Math.sin(a) * 6.02, 27.5, -4 + Math.cos(a) * 6.02, a, 1.1, 3.6, .5, 1);
    // west portal: stepped pointed arch, red-brown doors, two coats of arms
    for (const [w, h, c, d] of [[4.4, 5.4, PAAS, .06], [3.7, 5, 0x8c8676, .09], [3, 4.6, 0xbab4a2, .12]]) kaar(P, c, 0, .05, 0, 0, w, h, d, 1);
    kaar(P, TU, 0, .05, 0, 0, 2.4, 4.1, .16, 1); lapp(P, 0x2c1a10, 0, .05, 0, 0, .06, 3.8, .18); for (const x of [-.2, .2]) ketas(P, KU, x, 1.5, 0, 0, .09, .2);
    for (const x of [-3.2, 3.2]) { lapp(P, PAAS, x, 2.6, 0, 0, 1.1, 1.4, .1); lapp(P, L.m, x, 2.7, 0, 0, .85, 1.15, .14, L.u[1]); }
    kaar(P, PAAS, 0, 6.6, 0, 0, 2, 5.4, .05, 1); kaar(P, 0x34485a, 0, 6.8, 0, 0, 1.5, 5, .08, 1); lapp(P, PAAS, 0, 6.8, 0, 0, .1, 4.4, .1);
    // tall pointed windows of the nave, no buttresses
    for (let i = 0; i < 4; i++) aken(P, -9.7, 3.6, -13 - i * 8, -H2, 1.6, 6.6, 1, PAAS);
    for (let i = 0; i < 3; i++) aken(P, 13.7, 2.4, -13 - i * 8, H2, 1.2, 3.2, 1, PAAS);
    aken(P, 8.1, 3.6, -39, H2, 1.4, 4.6, 1, PAAS);
    aken(P, 1.4, 3, -45.2, PI, 2, 5, 1, PAAS);
    lapp(P, TU, -9.7, 0, -24, -H2, 1.6, 2.9, .08); P.kast(PAAS, -9.9, 0, -24.9, -9.7, 3.3, -24.8); P.kast(PAAS, -9.9, 0, -23.2, -9.7, 3.3, -23.1);
  };

  Koht({
    id: 'haljala_kirik', nimi: 'Haljala kirik', x: 86703.5, z: -2364.5, a: -1.39, r: 50, kaugus: 800, etak: [466681], takso: [86668, -2354, 1.6],
    valis(K) {
      pildid(K); const P = Pliiats(K); kere(P, 1); P.nel(0x9c9484, [-1.6, .05, 9], [1.6, .05, 9], [1.6, .05, .1], [-1.6, .05, .1]); P.lopp();
      K.takista(-7.6, -2, -8, -1.3, 20, 0); K.takista(1.3, -2, -8, 8.1, 20, 0); K.takista(-1.3, -2, -8, 1.3, 20, -.2); K.takista(-9.7, -2, -42, 8.1, 12, -8); K.takista(8.1, -2, -36, 13.7, 7, -8); K.takista(-5.2, -2, -45.2, 8.1, 9, -42);
      K.uks(0, .3, 0, { to: 'torn', label: 'Astu kirikusse', w: 2.4 });
      const taat = K.inimene({ x: 4.4, z: 3.4, a: -.5, nimi: 'kellamees Juhan', pose: 'seisab', jutt: ['see torn on ehitatud vaenlase jaoks', 'seinad paksemad kui su vabandused', 'tornis on koht, kuhu peituda', 'maantee ääres, kõik näevad. keegi ei peatu'], look: { top: 0x4a4434, hair: 0xb8b8b8, age: 66 } });
      tee(K, 'vaatatorn', -5, 5, 'Vaata torni', (G, n) => { G.say(G.P, ['see on jäme', 'aknad on nagu pilud', 'kael läks kangeks'][(n - 1) % 3], 2.2); if (n == 1) { G.add(30, 'imetlesid Haljala torni'); hiljem(K, 2.3, () => G.say(taat, 'viiskümmend meetrit kindlust', 2.4)); } }, 2);
      tee(K, 'kulguks', -10.6, -24, 'Proovi külgust', (G, n) => { heli(K, 'sammud'); G.say(G.P, ['lukus. käin eest', 'krigiseb, aga ei anna', 'siit käib vist ainult kass'][(n - 1) % 3], 2.2); }, 1.4);
      tee(K, 'koputa', 5.5, 1.5, 'Koputa müüri', (G, n) => { heli(K, 'sammud'); G.say(G.P, ['tumm. täiesti tumm', 'siit läbi ei murra', 'sõrm valus'][(n - 1) % 3], 2.2); }, 1.3);
    },
    kauge(K) { World.ground(86703.5, -2364.5); const P = Pliiats(K); kere(P, 0); P.lopp(); },
    sees: {
      torn: { h: 7, valgus: { taevas: 0xd8c8b0, maa: 0x4a4038, jou: .8 }, tee(K) {
        pildid(K); const P = Pliiats(K), S = 0xc4bcaa; ruum(K, P, -5.5, -7.4, 6, -.8, 6.4, S, 0x8a8478, 0x6a4a30);
        for (let i = 0; i < 6; i++) P.kast(TU, -5.5 + i * 2.1, 6.1, -7.4, -5.2 + i * 2.1, 6.4, -.8);
        // doors
        kaar(P, PAAS, 0, 0, -.82, PI, 3, 4, .03, 1); kaar(P, TU, 0, 0, -.82, PI, 2.3, 3.6, .06, 1); kaar(P, PAAS, 0, 0, -7.38, 0, 3, 3.9, .03, 1); kaar(P, TU, 0, 0, -7.38, 0, 2.3, 3.5, .06, 1);
        K.uks(0, -1, PI, { to: null, label: 'Mine välja', w: 2.4 }); K.uks(0, -7.3, 0, { to: 'kirik', label: 'Mine kirikusse', w: 2.4 });
        // firing slits with daylight behind them
        for (const [x, z, a] of [[-5.48, -2.4, H2], [-5.48, -5.6, H2], [3.6, -.82, PI], [-3.6, -.82, PI]]) { lapp(P, 0x6a6458, x, 1.1, z, a, 1, 1.5, .03); lapp(P, K.mat(0xdfeaf2, { emissive: 0x9ab0c0 }), x, 1.3, z, a, .22, 1.1, .06); }
        // fireplace
        P.kast(PAAS, 4.6, 0, -5.9, 6, 2.2, -5.4); P.kast(PAAS, 4.6, 0, -3.4, 6, 2.2, -2.9); P.kast(PAAS, 4.4, 2.2, -6, 6, 2.5, -2.8); P.kast(0x8a8272, 5.1, 2.5, -5.3, 6, 6.4, -3.5); lapp(P, 0x161210, 5.97, 0, -4.4, -H2, 2, 2, .02); for (const [z, r] of [[-4.9, .3], [-4, -.4]]) P.kast(0x4a3020, 4.9 + r * .2, .02, z, 5.8, .18, z + .2); K.takista(4.4, 0, -6, 6, 3, -2.8);
        const tuli = new T.Group(); for (const [c, h, z] of [[0xff8a20, .8, -4.6], [0xffc040, .6, -4.3], [0xff6a10, .5, -4]]) { const q = new T.Mesh(new T.ConeGeometry(.2, h, 6), new T.MeshBasicMaterial({ color: c })); q.position.set(5.3, .15 + h / 2, z); tuli.add(q); } tuli.visible = !!K.o.tuli; K.g.add(tuli); K.lahti(tuli); K.tick((dt, t) => { if (tuli.visible) tuli.children.forEach((q, i) => q.scale.y = 1 + Math.sin(t * 6 + i * 2) * .12); });
        tee(K, 'tuli', 3.7, -4.4, 'Süüta kamin', G => { tuli.visible = !tuli.visible; K.o.tuli = tuli.visible ? 1 : 0; heli(K, 'sammud'); G.say(G.P, tuli.visible ? 'nüüd on kodune' : 'puhusin ära', 2); if (tuli.visible && !K.o.tulip) { K.o.tulip = 1; G.add(40, 'tegid tornis tule'); } }, 1.3);
        K.valgus(3.8, 1.6, -4.4, 0xffa850, 5, 8); K.valgus(-1, 5, -4, 0xfff0d8, 6, 14);
        // barrels and a chest to hide behind
        for (const [x, z] of [[-4.6, -6.5], [-3.5, -6.7]]) { P.toru(0x7a5430, x, 0, z, .48, .55, .65, 10); P.toru(0x7a5430, x, .65, z, .55, .46, .65, 10); for (const y of [.15, 1.05]) P.toru(0x3a3a3c, x, y, z, .56, .56, .07, 10); K.ring(x, z, .55, 0, 1.4); }
        P.kast(TU, -5.4, 0, -4.6, -4.6, .7, -3.2); P.kast(PAAS, -5.42, .45, -4.62, -4.58, .55, -3.18); K.takista(-5.4, 0, -4.6, -4.6, .7, -3.2);
        K.iste(-4.2, -3.9, H2, { h: .45 }); P.kast(TU, -4.5, .38, -4.3, -3.9, .45, -3.5);
        // ladder to the upper floor
        for (const x of [2.6, 3.4]) P.kast(TU, x - .05, 0, -7.3, x + .05, 6.4, -7.18); for (let i = 1; i < 16; i++) P.kast(0x8a6238, 2.6, i * .4, -7.29, 3.4, i * .4 + .07, -7.2);
        tee(K, 'redel', 3, -6.4, 'Vaata redelit üles', (G, n) => G.say(G.P, ['luuk on kinni', 'üleval keegi norskab v', 'need olid tuvid'][(n - 1) % 3], 2.4), 1.3);
        tee(K, 'pilu', -4.4, -2.4, 'Piilu laskeavast', (G, n) => { G.say(G.P, ['maantee paistab', 'keegi parkis opeli viltu', 'vaenlasi pole. kahjuks', 'lehm vaatab vastu'][(n - 1) % 4], 2.4); if (n == 1) G.add(30, 'valvasid tornist maanteed'); }, 1.3);
        const vaht = K.inimene({ x: 2, z: -2.2, a: -2.2, nimi: 'tornivaht Elmar', pose: 'seisab', jutt: ['siin varjuti sõja eest', 'kamin on ehtne. soojus oli luksus', 'kui keegi otsib, sa pole siin', 'seinad on üle kahe meetri'], look: { top: 0x5a3a2a, hair: 0x6a6a6a, age: 59 } });
        tee(K, 'peitu', -3.4, -5.6, 'Peitu torni', (G, n) => { if (G.P.sc) return; const c = G.koht(K, -4.2, -5.6, .9), o = G.koht(K, -2.8, -5, .9);
          const q = G.P.sc = { x: c.x, y: c.y, z: c.z, face: c.face, cam: [c.face + .2, .4, 3], out: [o.x, o.y, o.z, o.face], pose: m => G.sitLow?.(m) };
          G.say(G.P, 'tsss. mind pole siin', 2);
          hiljem(K, 2.6, () => { if (G.P.sc == q) G.say(vaht, 'keegi küsis sind. ütlesin, et surnud', 2.6); });
          hiljem(K, 5.6, () => { if (G.P.sc == q) G.say(G.P, 'mitte keegi ei leia', 2.4); });
          if (n == 1) G.add(80, 'peitsid end kindluskirikus'); }, 1.5);
        K.tegu({ id: 'valja', x: -4.2, z: -5.6, r: 3, sc: 1, label: 'Tule välja', fn: () => { const G = K.G, q = G.P.sc; if (!q) return; G.P.sc = null; G.P.p.set(q.out[0], q.out[1], q.out[2]); G.say(vaht, 'leidsin su. võitsin', 2.2); } });
        P.lopp();
      } },
      kirik: { h: 11, valgus: { taevas: 0xfff6e4, maa: 0x8a7a66 }, tee(K) {
        pildid(K); const P = Pliiats(K), S = 0xf2eee2, Y = 4; ruum(K, P, -9, -41, 7.4, -9, 11, S);
        P.nel(0x8f2e2c, [-1.2, .012, -9.4], [.8, .012, -9.4], [.8, .012, -34], [-1.2, .012, -34]);
        K.uks(0, -9.1, PI, { to: 'torn', label: 'Mine torni', w: 2.4 }); kaar(P, TU, 0, 0, -9.02, PI, 2.4, 3.6, .03, 1);
        // four eight-sided piers and the ribs of the vaults
        for (const x of [-4.6, 3.6]) for (const z of [-19, -29]) { P.toru(S, x, 0, z, .7, .7, 11, 8, PI / 8); P.toru(PAAS, x, 0, z, .95, .85, .6, 8, PI / 8); P.toru(PAAS, x, 7.6, z, .75, 1, .5, 8, PI / 8); K.ring(x, z, .85, 0, 9); }
        for (const x of [-4.6, 3.6]) for (const [z0, z1] of [[-9, -19], [-19, -29], [-29, -35]]) for (let i = 0; i < 6; i++) { const p = k => { const q = k / 6; return [z0 + (z1 - z0) * q, 8 + Math.sin(q * PI) * 2.6]; }, [a, y] = p(i), [b, v] = p(i + 1); P.nel(PAAS, [x - .15, y, a], [x + .15, y, a], [x + .15, v, b], [x - .15, v, b]); }
        for (const z of [-19, -29, -35]) for (const [x0, x1] of [[-9, -4.6], [-4.6, 3.6], [3.6, 7.4]]) for (let i = 0; i < 6; i++) { const p = k => { const q = k / 6; return [x0 + (x1 - x0) * q, 8 + Math.sin(q * PI) * 2.8]; }, [a, y] = p(i), [b, v] = p(i + 1); P.nel(PAAS, [a, y, z - .15], [b, v, z - .15], [b, v, z + .15], [a, y, z + .15]); }
        // chancel arch and the choir one step up
        for (const [x0, x1] of [[-9, -4], [3, 7.4]]) { P.kast(S, x0, 0, -35, x1, 11, -34.4); K.takista(x0, 0, -35, x1, 11, -34.4); }
        P.kast(S, -4, 7.4, -35, 3, 11, -34.4); for (let i = 0; i < 6; i++) { const p = k => { const q = PI - k / 6 * PI; return [-.5 + Math.cos(q) * 3.5, 5.4 + Math.sin(q) * 2]; }, [a, y] = p(i), [b, v] = p(i + 1); P.nel(S, [a, y, -34.42], [b, v, -34.42], [b, 7.4, -34.42], [a, 7.4, -34.42]); }
        lapp(P, L.m, -.5, 8.4, -34.4, 0, 3.6, .68, .03, L.u[2]);
        P.kast(0xc6c0b0, -4, 0, -40.9, 3, .16, -35.6); K.pind(-4, -40.9, 3, -35.6, .16);
        K.asi('altar', -.5, -39.8, 0, { y: .16 }); lapp(P, L.m, -.5, 3.6, -40.98, 0, 2.2, 3, .02, L.u[0]); lapp(P, KU, -.5, 3.45, -40.99, 0, 2.5, 3.3, .01);
        for (const x of [-6.8, 5.6]) aken(P, x, 3, -40.96, 0, 1.3, 4.4, 1, PAAS, 0x6a8ab0);
        for (const [X, a] of [[-8.98, H2], [7.38, -H2]]) for (const z of [-13, -21, -29, -38]) aken(P, X, 3.6 + (z < -34 ? 0 : 1.4), z, a, 1.5, 5, 1, PAAS, 0xa8c8dc);
        // wooden gallery on three sides
        const rinn = (x0, z0, x1, z1) => { P.kast(0x8a6238, x0, Y, z0, x1, Y + .9, z1); P.kast(TU, x0 - .05, Y + .9, z0 - .05, x1 + .05, Y + 1.02, z1 + .05); };
        for (const [x0, x1] of [[-9, -6.8], [5.2, 7.4]]) { P.kast(TU, x0, Y - .3, -34, x1, Y, -14); P.kast(TU, x0 < 0 ? -7 : 5.2, 0, -24.1, x0 < 0 ? -6.8 : 5.4, Y, -23.9); rinn(x0 < 0 ? -6.9 : 5.2, -34, x0 < 0 ? -6.8 : 5.3, -14); K.ring(x0 < 0 ? -6.9 : 5.3, -24, .2, 0, Y); }
        P.kast(TU, -9, Y - .3, -14, 7.4, Y, -9); rinn(-9, -14.1, 7.4, -14);
        K.asi('orel', -.5, -10.6, PI, { y: Y });
        const pk = []; for (let i = 0; i < 9; i++) for (const x of [-3, 1.6]) pk.push([x - .1, -15 - i * 1.9, PI]); K.kobar('kirikupink', pk, { w: 2.4, col: 0x8a6238 });
        for (const [x, z] of [[-2.6, -16.9], [1.9, -22.6], [-3.5, -28.3]]) K.iste(x, z, PI, { h: .45 });
        // pulpit on a pier, arms on the sounding board and an archangel with a trumpet on top
        { const x = 3.6, z = -31.2; P.toru(TU, x, 0, z, .3, .25, 1.4, 7); P.toru(TU, x, 1.4, z, .85, .85, 1.1, 8, PI / 8); P.toru(KU, x, 2.5, z, .92, .92, .1, 8, PI / 8); P.toru(TU, x, 4.3, z, 1.1, 1.1, .2, 8, PI / 8); P.toru(KU, x, 4.5, z, .9, .2, .5, 8, PI / 8); lapp(P, L.m, x, 1.6, z + .8, 0, .6, .8, .03, L.u[1]); lapp(P, L.m, x - .8, 1.6, z, -H2, .6, .8, .03, L.u[1]);
          P.toru(KU, x, 4.9, z, .28, .1, .8, 6); P.toru(0xe8c8a8, x, 5.68, z, .14, .12, .24, 7); for (const s of [-1, 1]) P.kolm(0xf4f0e4, [x + s * .1, 5.5, z], [x + s * .8, 6.1, z - .05], [x + s * .2, 4.9, z]); P.kast(KU, x - .05, 5.74, z, x + .7, 5.8, z + .06); P.toru(KU, x + .75, 5.68, z + .03, .13, .13, .18, 6); K.ring(x, z, .95, 0, 5); }
        for (const z of [-19, -30]) K.asi('kroonlyhter', -.5, z, 0, { y: 6.2 });
        const opet = K.inimene({ x: -2.6, z: -37.5, y: .16, a: .2, nimi: 'õpetaja Toomas', pose: 'seisab', jutt: ['Mauritius kaitseb. torn ka', 'pasunaga ingel äratab magajad', 'võlvid on kõverad, aga püsivad', 'kolm löövi, vali oma'], look: { top: 0x141416, hair: 0x6a5a48, age: 47 } });
        K.inimene({ x: 1.3, z: -18.8, a: PI, nimi: 'memm Salme', pose: 'istub', jutt: ['ma istun siin, kus alati', 'torni mine peitu, mitte siia', 'su sõber köhib nagu orel'], look: { top: 0x3a4a5a, hair: 0xe4e4e4, glasses: 1, age: 83, female: 1 } });
        tee(K, 'pasun', 2.4, -31.2, 'Vaata inglit', (G, n) => { G.say(G.P, ['tal on pasun', 'ta vaatab mind v', 'okei, käitun'][(n - 1) % 3], 2.2); if (n == 1) { G.add(30, 'vaatasid pasunaga inglit'); hiljem(K, 2.4, () => G.say(opet, 'peaingel Miikael. ole viisakas', 2.6)); } }, 1.6);
        tee(K, 'kuunal', -.5, -37.6, 'Süüta küünal', (G, n) => { G.say(G.P, K.pick(['poiste eest', 'et torn püsiks', 'et keegi mind ei leiaks']), 2.4); heli(K, 'sammud'); if (n == 1) G.add(50, 'süütasid küünla'); }, 1.6, .16);
        tee(K, 'kaja', -.5, -24, 'Hüüa hei', (G, n) => { G.say(G.P, 'HEI', 1.4); hiljem(K, .9, () => G.toast('hei... hei... ei')); hiljem(K, 2.4, () => G.say(opet, n > 2 ? 'aitab nüüd' : 'kaja on tasuta', 2.2)); }, 1.6);
        P.lopp(); K.valgus(0, 8, -22, 0xfff0d4, 14, 30); K.valgus(-.5, 6, -38, 0xffe6bc, 9, 16);
      } }
    }, tapp: []
  });
}
