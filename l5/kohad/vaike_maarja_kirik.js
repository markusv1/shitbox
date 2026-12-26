// Väike-Maarja kirik: the slender white church with stepped buttresses, tall pointed windows and a red roof, the square west tower turning eight-sided into a thin green spire with a clock, rose window and sundial on the front; inside white three aisles, the altar painting, stained windows, the old organ on the gallery. Frame: the west front, +z out, +x south.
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
  const SEIN = 0xf4f2ec, PAAS = 0xb6b0a2, KATUS = 0x964436, TIPP = 0x486258, TU = 0x4a2e1c, KU = 0xc9a03a;
  let L;
  const pildid = K => L ||= leht(K, [
    // the altar painting: come to me
    [0, 0, 160, 240, (g, w, h) => { const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#e8c87a'); q.addColorStop(.5, '#6a7aa0'); q.addColorStop(1, '#3a3426'); g.fillStyle = q; g.fillRect(0, 0, w, h); g.fillStyle = '#f4efe2'; g.beginPath(); g.moveTo(66, 82); g.lineTo(94, 82); g.lineTo(112, 210); g.lineTo(48, 210); g.fill(); g.lineWidth = 14; g.lineCap = 'round'; g.strokeStyle = '#f4efe2'; g.beginPath(); g.moveTo(32, 128); g.lineTo(68, 94); g.lineTo(92, 94); g.lineTo(128, 128); g.stroke(); g.fillStyle = '#e6c4a0'; g.beginPath(); g.arc(80, 64, 15, 0, 7); g.arc(30, 132, 7, 0, 7); g.arc(130, 132, 7, 0, 7); g.fill(); g.fillStyle = '#6a4424'; g.beginPath(); g.arc(80, 58, 16, Math.PI, 0); g.fill(); g.fillStyle = '#8a2a34'; g.fillRect(70, 96, 10, 100); }],
    // the children window
    [160, 0, 128, 240, (g, w, h) => { g.fillStyle = '#35404a'; g.fillRect(0, 0, w, h); const c = ['#d9a53a', '#3f74a8', '#b8483a', '#5a8a52', '#7a5a96', '#e8dcb4']; for (let i = 0; i < 6; i++) for (let j = 0; j < 14; j++) { g.fillStyle = c[(i * 5 + j * 3) % 6]; g.fillRect(4 + i * 20, 4 + j * 17, 17, 14); } for (const [x, y, k, f] of [[64, 80, 1.3, '#f4efe2'], [34, 150, .8, '#b8483a'], [96, 156, .75, '#3f74a8']]) { g.fillStyle = f; g.beginPath(); g.moveTo(x - 14 * k, y + 14 * k); g.lineTo(x + 14 * k, y + 14 * k); g.lineTo(x + 24 * k, y + 80 * k); g.lineTo(x - 24 * k, y + 80 * k); g.fill(); g.fillStyle = '#e6c4a0'; g.beginPath(); g.arc(x, y, 13 * k, 0, 7); g.fill(); } }],
    // the rose window
    [288, 0, 224, 224, (g, w, h) => { g.fillStyle = '#e8e4d8'; g.fillRect(0, 0, w, h); const c = ['#3f74a8', '#d9a53a', '#b8483a', '#24507a']; for (let i = 0; i < 12; i++) { g.fillStyle = c[i % 4]; g.beginPath(); g.moveTo(112, 112); g.arc(112, 112, 108, i * Math.PI / 6 + .03, (i + 1) * Math.PI / 6 - .03); g.fill(); } for (let i = 0; i < 8; i++) { g.fillStyle = c[(i + 2) % 4]; g.strokeStyle = '#e8e4d8'; g.lineWidth = 6; g.beginPath(); g.arc(112 + Math.cos(i * Math.PI / 4) * 56, 112 + Math.sin(i * Math.PI / 4) * 56, 24, 0, 7); g.fill(); g.stroke(); } g.fillStyle = '#e8c860'; g.beginPath(); g.arc(112, 112, 30, 0, 7); g.fill(); g.stroke(); }],
    [0, 240, 384, 48, kiri('Tulge minu juurde', '#f2ecd8', '#6a4c1c', '30px Georgia,serif')]
  ]);
  const kell = (P, x, y, z, a) => { ketas(P, 0x2c2c30, x, y, z, a, .95, .06); ketas(P, 0xf4f0e0, x, y, z, a, .8, .09); lapp(P, 0x1a1a1c, x, y - .05, z, a, .09, .65, .11); lapp(P, 0x1a1a1c, x + Math.cos(a) * .22, y - .05, z - Math.sin(a) * .22, a, .5, .09, .11); };
  // outside
  const kere = (P, lahe) => {
    plokk(P, SEIN, -4.8, -2, -9, 4.8, 22, 0);
    P.toru(SEIN, 0, 22, -4.5, 4.9, 4.3, 10, 8, PI / 8);
    P.toru(TIPP, 0, 32, -4.5, 4.9, 2.5, 3, 8, PI / 8); P.toru(TIPP, 0, 35, -4.5, 2.5, 1.5, 4, 8, PI / 8); P.toru(TIPP, 0, 39, -4.5, 1.5, .12, 20, 8, PI / 8); P.toru(KU, 0, 58.6, -4.5, .35, .35, .45, 6); P.kast(KU, -.08, 59, -4.58, .08, 61.4, -4.42); P.kast(KU, -.6, 60.3, -4.56, .6, 60.5, -4.44);
    plokk(P, SEIN, -10.2, -2, -25.2, 10.3, 11, -9); for (const [x0, x1] of [[-10.2, -4.8], [4.8, 10.3]]) plokk(P, SEIN, x0, -2, -9, x1, 11, -.2);
    viil(P, KATUS, SEIN, -10.2, 10.3, -25.2, -.2, 11, 19.5);
    plokk(P, SEIN, -6.6, -2, -37, 9, 9, -25.2); viil(P, KATUS, SEIN, -6.6, 9, -37, -25.2, 9, 15, .35);
    plokk(P, SEIN, -21.2, -2, 1.3, -9.2, 4.5, 19.6); viil(P, KATUS, SEIN, -21.2, -9.2, 1.3, 19.6, 4.5, 9, .35); if (lahe) { kaar(P, TU, -15.2, .05, 19.6, 0, 1.8, 3, .06, 1); for (const z of [6, 11, 16]) aken(P, -9.2, 1.4, z, H2, 1, 2.6, 1, PAAS); }
    plokk(P, SEIN, -12, -2, -34.3, -6.6, 5, -27.5); P.toru(KATUS, -9.3, 5, -30.9, 4.6, .1, 3, 4, PI / 4);
    if (!lahe) { for (const [x, z, a] of [[0, 0, 0], [4.8, -4.5, H2], [-4.8, -4.5, -H2]]) kaar(P, 0x22262a, x, 16, z, a, 1.8, 4, .1); return; }
    for (const [x, z, a] of [[0, 0, 0], [4.8, -4.5, H2], [-4.8, -4.5, -H2], [0, -9, PI]]) {
      kaar(P, PAAS, x, 15.6, z, a, 2.1, 4.6, .04); kaar(P, 0x22262a, x, 15.8, z, a, 1.5, 4.1, .08);
      for (let i = 0; i < 5; i++) lapp(P, 0x8a8a86, x, 16.4 + i * .5, z, a, 1.45, .12, .1);
      lapp(P, PAAS, x, 21.6, z, a, 10, .45, .15);
    }
    for (const a of [0, H2, -H2, PI]) { const x = Math.sin(a) * 4.45, z = -4.5 + Math.cos(a) * 4.45; kell(P, x, 27.5, z, a); kaar(P, 0x22262a, x, 23, z, a, 1, 2.6, .05); }
    // west front: pointed portal, rose window above, sundial beside
    for (const [w, h, c, d] of [[3.9, 5, PAAS, .06], [3.1, 4.6, 0x928c80, .09]]) kaar(P, c, 0, .05, 0, 0, w, h, d, 1);
    kaar(P, TU, 0, .05, 0, 0, 2.4, 4.1, .12, 1); lapp(P, 0x2c1a10, 0, .05, 0, 0, .06, 3.8, .14);
    ketas(P, PAAS, 0, 9, 0, 0, 2.2, .05); ketas(P, 0x2f4458, 0, 9, 0, 0, 1.85, .08); for (let i = 0; i < 8; i++) { const q = i * PI / 4; ketas(P, i % 2 ? 0x8a3a34 : 0x3f6a98, Math.cos(q) * 1.15, 9 + Math.sin(q) * 1.15, 0, 0, .38, .11); } ketas(P, 0xd8b04a, 0, 9, 0, 0, .5, .12);
    ketas(P, 0xd8d2c0, 3.6, 4.6, 0, 0, .7, .08); lapp(P, 0x2a2a2c, 3.6, 4.6, 0, 0, .07, .6, .12); for (let i = 0; i < 7; i++) { const q = PI + i * PI / 6; lapp(P, 0x2a2a2c, 3.6 + Math.cos(q) * .55, 4.55 + Math.sin(q) * .55, 0, 0, .08, .08, .12); }
    for (const x of [-7.5, 7.5]) aken(P, x, 3, -.2, 0, 1.6, 6, 1, PAAS);
    for (const [X, a] of [[-10.2, -H2], [10.3, H2]]) for (let i = 0; i < 3; i++) { aken(P, X, 2.8, -6 - i * 7, a, 1.6, 6.4, 1, PAAS); P.kast(SEIN, X - (a < 0 ? .9 : 0), -2, -10.2 - i * 7, X + (a < 0 ? 0 : .9), 8, -9.2 - i * 7); P.kast(PAAS, X - (a < 0 ? 1 : 0), 8, -10.3 - i * 7, X + (a < 0 ? 0 : 1), 8.4, -9.1 - i * 7); }
    aken(P, 9, 2.6, -31, H2, 1.4, 4.6, 1, PAAS); aken(P, -6.6, 2.6, -36, -H2, 1, 4, 1, PAAS); aken(P, 1.2, 2.4, -37, PI, 2.2, 5.4, 1, PAAS);
  };

  Koht({
    id: 'vaike_maarja_kirik', nimi: 'Väike-Maarja kirik', x: 86756.2, z: 31219.6, a: -1.691, r: 48, kaugus: 900, etak: [323823, 324197], takso: [86723, 31249, 1.6],
    valis(K) {
      pildid(K); const P = Pliiats(K); kere(P, 1); P.nel(0x9c9484, [-1.6, .05, 12], [1.6, .05, 12], [1.6, .05, .1], [-1.6, .05, .1]); P.lopp();
      K.takista(-10.2, -2, -25.2, -1.3, 11, -.2); K.takista(1.3, -2, -25.2, 10.3, 11, -.2); K.takista(-1.3, -2, -25.2, 1.3, 11, -.4); K.takista(-6.6, -2, -37, 9, 9, -25.2); K.takista(-21.2, -2, 1.3, -9.2, 4.5, 19.6); K.takista(-12, -2, -34.3, -6.6, 5, -27.5);
      for (const [X, s] of [[-10.2, -1], [10.3, 1]]) for (let i = 0; i < 3; i++) K.takista(Math.min(X, X + s * .9), -2, -10.2 - i * 7, Math.max(X, X + s * .9), 8, -9.2 - i * 7);
      K.uks(0, .3, 0, { to: 'kirik', label: 'Astu kirikusse', w: 2.4 });
      const taat = K.inimene({ x: -4.2, z: 3.4, a: .5, nimi: 'kirikuvaht Kalju', pose: 'seisab', jutt: ['sale ja valge. nagu mina noorena', 'torm viis tipu minema. panime uue', 'torni tipp on kuuskümmend üks meetrit', 'seinad on paksud, jutud õhukesed'], look: { top: 0x2f4a3a, hair: 0xd0d0d0, age: 72 } });
      tee(K, 'korvaluks', -15.2, 20.4, 'Proovi ust', (G, n) => { heli(K, 'sammud'); G.say(G.P, ['lukus', 'kedagi pole kodus', 'koputasin viisakalt'][(n - 1) % 3], 2.2); }, 1.3);
      tee(K, 'paike', 3.6, 1.6, 'Vaata päikesekella', (G, n) => { const h = G.kell ?? 12, t = h > 8 && h < 17; G.say(G.P, t ? 'umbes ' + Math.floor(h) + '. või mitte' : 'öösel ta ei tööta', 2.4); if (n == 1) { G.add(40, 'lugesid seinalt kella'); hiljem(K, 2.5, () => G.say(taat, 'patareisid pole kunagi vaja', 2.4)); } }, 1.3);
      tee(K, 'tipp', 5, 7, 'Vaata torni tippu', (G, n) => { G.say(G.P, ['nii peenike', 'kuidas see püsti on', 'müts kukkus peast'][(n - 1) % 3], 2.2); if (n == 1) G.add(30, 'vaatasid kaela kangeks'); }, 1.8);
    },
    kauge(K) { World.ground(86756.2, 31219.6); const P = Pliiats(K); kere(P, 0); P.lopp(); },
    sees: {
      kirik: { h: 12, valgus: { taevas: 0xfffaf0, maa: 0x9a8a76 }, tee(K) {
        pildid(K); const P = Pliiats(K), S = 0xf8f6f0, Y = 4.2; ruum(K, P, -9, -35, 9, -1.2, 10.5, S, 0x9a7650);
        P.nel(0x7a2430, [-1, .012, -1.4], [1, .012, -1.4], [1, .012, -29], [-1, .012, -29]);
        K.uks(0, -1.4, PI, { to: null, label: 'Mine välja', w: 2.4 }); kaar(P, TU, 0, 0, -1.22, PI, 2.4, 3.6, .03, 1);
        // square pillars, pointed arches between them: three aisles
        for (const x of [-4.4, 4.4]) { for (const z of [-9, -18, -27]) { P.kast(S, x - .55, 0, z - .55, x + .55, 7, z + .55); P.kast(PAAS, x - .65, 5.6, z - .65, x + .65, 5.95, z + .65); P.kast(PAAS, x - .65, 0, z - .65, x + .65, .4, z + .65); K.takista(x - .55, 0, z - .55, x + .55, 8, z + .55); }
          for (const [z0, z1] of [[-1.2, -9], [-9, -18], [-18, -27], [-27, -35]]) for (let i = 0; i < 8; i++) { const p = k => { const t = k / 8, q = Math.pow(1 - Math.abs(2 * t - 1), .55); return [z0 + (z1 - z0) * t, 6 + q * 2.8]; }, [a, y] = p(i), [b, v] = p(i + 1); for (const s of [-1, 1]) { const X = x + s * .3; s > 0 ? P.nel(S, [X, y, a], [X, v, b], [X, 10.5, b], [X, 10.5, a]) : P.nel(S, [X, v, b], [X, y, a], [X, 10.5, a], [X, 10.5, b]); } P.nel(PAAS, [x - .3, y, a], [x + .3, y, a], [x + .3, v, b], [x - .3, v, b]); } }
        // altar
        P.kast(0xcac4b4, -5, 0, -34.9, 5, .16, -30); K.pind(-5, -34.9, 5, -30, .16);
        K.asi('altar', 0, -33.6, 0, { y: .16 });
        lapp(P, KU, 0, 3.4, -34.98, 0, 2.9, 4.4, .02); lapp(P, L.m, 0, 3.6, -34.98, 0, 2.6, 4, .04, L.u[0]); lapp(P, L.m, 0, 8.2, -34.98, 0, 4.4, .55, .03, L.u[3]);
        for (const x of [-6.6, 6.6]) lapp(P, L.m, x, 2.4, -34.98, 0, 2, 4, .03, L.u[1]);
        for (const [X, a] of [[-8.98, H2], [8.98, -H2]]) for (let i = 0; i < 4; i++) aken(P, X, 2.6 + (i < 1 ? 3 : 0), -5 - i * 8, a, 1.6, i < 1 ? 3 : 5.6, 1, 0xd8d2c0, 0xbcd8ea);
        // gallery with the organ, the rose window above it
        P.kast(0xe8e2d0, -9, Y - .35, -7, 9, Y, -1.2); for (const x of [-4.4, 4.4]) P.kast(0xe8e2d0, x - .15, 0, -6.9, x + .15, Y, -6.6); P.kast(0xe8e2d0, -9, Y, -7.1, 9, Y + .9, -6.95); P.kast(KU, -9, Y + .9, -7.16, 9, Y + 1.02, -6.9); K.takista(-9, Y, -7.2, 9, Y + 1.4, -6.95); K.pind(-9, -7, 9, -1.3, Y); for (const x of [-4.4, 4.4]) K.ring(x, -6.75, .2, 0, Y);
        K.asi('orel', 0, -2.4, PI, { y: Y });
        lapp(P, L.m, -6.4, 6.4, -1.22, PI, 3, 3, .03, L.u[2]);
        const pk = []; for (let i = 0; i < 10; i++) for (const s of [-1, 1]) pk.push([s * 2.4, -9.5 - i * 1.9, PI]); K.kobar('kirikupink', pk, { w: 2.6, col: 0xa8865a });
        for (const [x, z] of [[1.9, -11.4], [-1.9, -17.1], [1.9, -24.7], [-2.6, -26.6]]) K.iste(x, z, PI, { h: .45 });
        for (const z of [-13, -24]) K.asi('kroonlyhter', 0, z, 0, { y: 6.4 });
        // font
        P.toru(0xd8d0c0, 3, .16, -30.6, .4, .15, .75, 8); P.toru(0xd8d0c0, 3, .91, -30.6, .15, .5, .4, 8); P.toru(0x6a8aa0, 3, 1.31, -30.6, .42, .42, .02, 8); K.ring(3, -30.6, .52, 0, 1.4);
        const opet = K.inimene({ x: -2.4, z: -31.6, y: .16, a: .2, nimi: 'õpetaja Mart', pose: 'seisab', jutt: ['kõik on teretulnud. ka sina', 'altarimaalil on käed lahti. sinu jaoks', 'lastega aken on uus nagu vana', 'vaikne koht. hea pead puhata'], look: { top: 0x141416, hair: 0x8a7a68, age: 52 } });
        K.inimene({ x: -1.7, z: -13.3, a: PI, nimi: 'memm Aino', pose: 'istub', jutt: ['ma loen aknaruute', 'orel on vanem kui su vanaema vanaema', 'istu natuke. kuhu sul kiire'], look: { top: 0x6a3a4a, hair: 0xececec, age: 85, female: 1 } });
        const org = K.inimene({ x: 3.4, z: -3.4, y: Y, a: -2.4, nimi: 'organist Liis', pose: 'seisab', jutt: ['orel on aastast 1848', 'vilesid ära puutu, need on õrnad', 'vali lugu. mul on kaks'], look: { top: 0x3a3a5a, hair: 0x8a5a2a, age: 33, female: 1 } });
        const koht = (y, x, z, a) => { const G = K.G, c = G.koht?.(K, x, z, a, y); if (c) { G.P.p.set(c.x, c.y + .05, c.z); G.P.face = c.face; G.P.v.set(0, 0, 0); heli(K, 'sammud'); } };
        tee(K, 'yles', 7.6, -8.2, 'Mine rõdule', () => koht(Y, 7.6, -5, -H2), 1.6); tee(K, 'alla', 7.6, -5, 'Mine alla', () => koht(0, 7.6, -8.6, PI), 1.6, Y);
        kaar(P, TU, 7.6, 0, -1.22, PI, 1.4, 2.6, .03);
        tee(K, 'orel', -2.6, -4.6, 'Palu orelimängu', (G, n) => { for (const s of [0, 1.6, 3.2]) hiljem(K, s, () => heli(K, 'orel')); G.say(org, ['kohe, istu', 'veel üks, viimane', 'jalad väsisid'][(n - 1) % 3], 2.2); hiljem(K, 4.6, () => G.say(G.P, 'ilus. päriselt', 2.2)); if (n == 1) G.add(100, 'kuulasid vana orelit'); }, 1.6, Y);
        tee(K, 'maal', 0, -31.6, 'Vaata altarimaali', (G, n) => { G.say(G.P, ['käed on lahti', 'nagu ootaks mind', 'okei, ma olen parem inimene'][(n - 1) % 3], 2.4); if (n == 1) G.add(40, 'vaatasid altarimaali'); }, 1.6, .16);
        const leek = new T.Mesh(new T.ConeGeometry(.04, .14, 5), new T.MeshBasicMaterial({ color: 0xffd060 })); leek.position.set(-3.9, 1.4, -31.6); leek.visible = !!K.o.kuunal; K.g.add(leek); K.lahti(leek);
        tee(K, 'kuunal', -3.6, -30.8, 'Süüta küünal', (G, n) => { heli(K, 'sammud'); leek.visible = true; K.o.kuunal = n; G.say(G.P, K.pick(['vanaema jaoks', 'et sõbrad koju jõuaks', 'et opel käivituks']), 2.4); if (n == 1) G.add(50, 'süütasid küünla'); }, 1.4, .16);
        P.kast(0x2c2c30, -3.95, .16, -31.55, -3.85, 1.1, -31.45); P.kast(0x2c2c30, -4.3, 1.1, -31.75, -3.5, 1.16, -31.25); for (let i = 0; i < 6; i++) P.toru(0xf4eede, -4.15 + (i % 3) * .25, 1.16, -31.6 + (i > 2) * .2, .035, .035, .14 + (i % 3) * .04, 5); K.takista(-4.3, 0, -31.75, -3.5, 1.3, -31.25);
        P.lopp(); K.valgus(0, 8, -18, 0xfff4e0, 14, 30); K.valgus(0, 6, -32, 0xffe6bc, 9, 16);
      } }
    }, tapp: []
  });
}
