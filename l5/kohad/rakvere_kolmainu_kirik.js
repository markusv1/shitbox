// Rakvere Kolmainu kirik: cream-white town church with a red roof and the tall west tower, clocks, eight-sided belfry, lantern and a slender dark spire; the parish house beside it; inside the tower hall with the bell ropes and clockwork, and the white church with two tiers of galleries, Golgotha over the altar, pulpit and organ. Frame: the west front, +z out to Pikk street, +x south.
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
  const SEIN = 0xefe8d6, PAAS = 0xb0a896, KATUS = 0x8e3f30, TIPP = 0x2f4740, VA = 0xfbf8f0, TU = 0x4a2e1c, KU = 0xc9a03a;
  let L;
  const pildid = K => L ||= leht(K, [
    // Golgotha over the altar
    [0, 0, 192, 256, (g, w, h) => { const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#1c2038'); q.addColorStop(.6, '#8a5a4a'); q.addColorStop(1, '#2a2018'); g.fillStyle = q; g.fillRect(0, 0, w, h); g.fillStyle = '#2a1c12'; g.beginPath(); g.moveTo(0, 256); g.quadraticCurveTo(96, 180, 192, 256); g.fill(); for (const [x, y, k] of [[96, 40, 1], [34, 84, .66], [158, 84, .66]]) { g.fillStyle = '#4a2c18'; g.fillRect(x - 4 * k, y - 16 * k, 8 * k, 180 * k); g.fillRect(x - 30 * k, y + 6 * k, 60 * k, 8 * k); g.fillStyle = '#e2c09c'; g.fillRect(x - 7 * k, y + 14 * k, 14 * k, 62 * k); g.fillRect(x - 30 * k, y + 8 * k, 60 * k, 5 * k); g.beginPath(); g.arc(x, y + 6 * k, 9 * k, 0, 7); g.fill(); g.fillStyle = '#f2ece0'; g.fillRect(x - 10 * k, y + 56 * k, 20 * k, 16 * k); } for (const [x, f] of [[66, '#2c4a6e'], [128, '#7a2a30']]) { g.fillStyle = f; g.beginPath(); g.moveTo(x, 176); g.lineTo(x - 20, 238); g.lineTo(x + 20, 238); g.fill(); g.beginPath(); g.arc(x, 174, 9, 0, 7); g.fill(); } }],
    // the choir windows
    [192, 0, 96, 256, (g, w, h) => { g.fillStyle = '#2c343c'; g.fillRect(0, 0, w, h); const c = ['#3f74a8', '#d9a53a', '#b8483a', '#5a8a52', '#8a6aa8']; for (let i = 0; i < 4; i++) for (let j = 0; j < 16; j++) { g.fillStyle = c[(i + j * 2) % 5]; g.beginPath(); g.moveTo(14 + i * 23, j * 16); g.lineTo(25 + i * 23, 8 + j * 16); g.lineTo(14 + i * 23, 16 + j * 16); g.lineTo(3 + i * 23, 8 + j * 16); g.fill(); } g.fillStyle = '#f0e8c8'; g.fillRect(43, 40, 10, 150); g.fillRect(20, 80, 56, 10); }],
    [288, 0, 224, 48, kiri('PÜHA, PÜHA, PÜHA', '#f2ecd8', '#6a4c1c', 'bold 22px Georgia,serif')]
  ]);
  const kell = (P, x, y, z, a) => { ketas(P, KU, x, y, z, a, 1.15, .06); ketas(P, 0x1c2a30, x, y, z, a, 1, .09); lapp(P, KU, x, y - .05, z, a, .1, .85, .11); lapp(P, KU, x + Math.cos(a) * .28, y - .05, z - Math.sin(a) * .28, a, .65, .1, .11); };
  // outside; the ground falls away to the east, so the walls go deep
  const kere = (P, lahe) => {
    plokk(P, SEIN, -5, -6, -9, 5, 29, .05);
    P.toru(TIPP, 0, 29, -4.45, 7.3, 4.6, 1.6, 4, PI / 4); P.toru(SEIN, 0, 30, -4.45, 4.1, 3.9, 8, 8, PI / 8);
    P.toru(TIPP, 0, 38, -4.45, 4.5, 2.2, 2.6, 8, PI / 8); P.toru(SEIN, 0, 40.6, -4.45, 1.9, 1.9, 2.6, 8, PI / 8); P.toru(TIPP, 0, 43.2, -4.45, 2.4, .1, 15.5, 8, PI / 8); P.toru(KU, 0, 57.4, -4.45, .4, .4, .5, 6); P.kast(KU, -.08, 57.8, -4.53, .08, 60.2, -4.37); P.kast(KU, -.6, 59.1, -4.51, .6, 59.3, -4.39);
    plokk(P, SEIN, -12.6, -6, -33, 7.1, 10, -3.5); viil(P, KATUS, SEIN, -12.6, 7.1, -33, -3.5, 10, 18);
    for (const [x0, x1] of [[-7.3, -5], [5, 7.4]]) { plokk(P, SEIN, x0, -6, -3.6, x1, 6, 0); P.nel(KATUS, [x0, 6.9, -3.6], [x0, 5.9, .3], [x1, 5.9, .3], [x1, 6.9, -3.6]); }
    plokk(P, SEIN, -9.3, -6, -38, 3.5, 9, -33); viil(P, KATUS, SEIN, -9.3, 3.5, -38, -33, 9, 13.5, .35);
    // the long parish house beside
    { const l = [[6.4, 5.1], [35.9, 9.2], [37.5, -2.9], [8.3, -6.9]]; for (let i = 0; i < 4; i++) { const [ax, az] = l[i], [bx, bz] = l[(i + 1) % 4]; P.nel(0xe4dcc4, [ax, -6, az], [bx, -6, bz], [bx, 3.8, bz], [ax, 3.8, az]); if (lahe && i != 3) for (let k = 1, n = Math.round(Math.hypot(bx - ax, bz - az) / 3.4); k < n; k++) { const q = k / n; aken(P, ax + (bx - ax) * q, 1, az + (bz - az) * q, Math.atan2(az - bz, bx - ax), 1.1, 1.8, 0, VA); } }
      const u = [7.35, 6.9, -.9], v = [36.7, 6.9, 3.15]; P.nel(KATUS, [6.4, 3.8, 5.1], [35.9, 3.8, 9.2], v, u); P.nel(KATUS, [37.5, 3.8, -2.9], [8.3, 3.8, -6.9], u, v); P.kolm(0xe4dcc4, [8.3, 3.8, -6.9], [6.4, 3.8, 5.1], u); P.kolm(0xe4dcc4, [35.9, 3.8, 9.2], [37.5, 3.8, -2.9], v); }
    if (!lahe) { for (const [x, z, a] of [[0, .05, 0], [5, -4.45, H2], [-5, -4.45, -H2]]) kaar(P, 0x22262a, x, 21, z, a, 1.8, 4, .1); return; }
    for (const [x, z, a] of [[0, .05, 0], [5, -4.45, H2], [-5, -4.45, -H2]]) {
      for (const i of [-1.3, 1.3]) { const c = Math.cos(a), s = Math.sin(a); kaar(P, PAAS, x + i * c, 20.8, z - i * s, a, 1.6, 4.4, .04); kaar(P, 0x22262a, x + i * c, 21, z - i * s, a, 1.15, 3.9, .08); }
      kell(P, x, 27.2, z, a); for (const y of [13.5, 19.5, 28.7]) lapp(P, PAAS, x, y, z, a, 10.2, .4, .15);
    }
    for (let i = 0; i < 4; i++) { const a = i * H2; kaar(P, 0x22262a, Math.sin(a) * 3.78, 31.5, -4.45 + Math.cos(a) * 3.78, a, 1.5, 4.8, .05); kaar(P, 0x22262a, Math.sin(a) * 1.77, 41, -4.45 + Math.cos(a) * 1.77, a, .7, 1.7, .06); }
    for (const [w, h, c, d] of [[3.6, 4.9, PAAS, .06], [3, 4.5, VA, .09]]) kaar(P, c, 0, .05, .05, 0, w, h, d, 1);
    kaar(P, TU, 0, .05, .05, 0, 2.3, 4, .12, 1); lapp(P, 0x2c1a10, 0, .05, .05, 0, .06, 3.7, .14); aken(P, 0, 7.5, .05, 0, 1.8, 4.5, 1, PAAS);
    for (const x of [-6.2, 6.2]) aken(P, x, 1.6, 0, 0, .9, 2.6, 1, PAAS);
    for (const [X, a] of [[-12.6, -H2], [7.1, H2]]) for (let i = 0; i < 4; i++) aken(P, X, 2.6, -11 - i * 6, a, 1.8, 6, 1, PAAS);
    for (const [X, s] of [[-12.6, -1], [7.1, 1]]) for (let i = 0; i < 4; i++) { const z = -8 - i * 6.2; P.kast(SEIN, Math.min(X, X + s * .8), -6, z - .5, Math.max(X, X + s * .8), 7.4, z + .5); P.kast(KATUS, Math.min(X, X + s * .9), 7.4, z - .6, Math.max(X, X + s * .9), 7.7, z + .6); }
    for (const x of [-6.6, 1]) aken(P, x, 2, -38, PI, 1.4, 5, 1, PAAS);
  };
  // the carillon: a short tune on the church bells
  const MANG = [0, .7, 1.4, 2.8, 3.5, 4.2, 5.6, 6.3, 7];

  Koht({
    id: 'rakvere_kolmainu_kirik', nimi: 'Rakvere kirik', x: 92000.5, z: 6832.5, a: -1.434, r: 45, kaugus: 1000, etak: [276865, 275872], takso: [91988, 6846, 0],
    valis(K) {
      pildid(K); const P = Pliiats(K); kere(P, 1); P.lopp();
      K.takista(-5, -6, -9, -1.3, 20, .05); K.takista(1.3, -6, -9, 5, 20, .05); K.takista(-1.3, -6, -9, 1.3, 20, -.2); K.takista(-7.3, -6, -3.6, -5, 6, 0); K.takista(5, -6, -3.6, 7.4, 6, 0); K.takista(-12.6, -6, -33, 7.1, 10, -3.6); K.takista(-9.3, -6, -38, 3.5, 9, -33);
      for (const [X, s] of [[-12.6, -1], [7.1, 1]]) for (let i = 0; i < 4; i++) K.takista(Math.min(X, X + s * .8), -6, -8.5 - i * 6.2, Math.max(X, X + s * .8), 7, -7.5 - i * 6.2);
      // the parish house as three boxes, a little askew
      for (let i = 0; i < 3; i++) { const x = 12.2 + i * 9.8; K.takista(x - 4.9, -6, -6 + i * 1.36, x + 4.9, 4, 5.6 + i * 1.36); }
      K.uks(0, .35, 0, { to: 'torn', label: 'Astu kirikusse', w: 2.3 });
      const taat = K.inimene({ x: -4, z: 3.4, a: .5, nimi: 'kellassepp Arvo', pose: 'seisab', jutt: ['kell näitab õiget aega. peaaegu alati', 'torn on kuuskümmend meetrit, trepid loetud', 'keskpäeval mängib kellamäng', 'linnus on seal all. meie oleme kõrgemal'], look: { top: 0x3a3a48, hair: 0xa8a8a8, glasses: 1, age: 64 } });
      tee(K, 'kellaaeg', 4, 5, 'Vaata tornikella', (G, n) => { const h = Math.floor(G.kell ?? 12); G.say(G.P, 'kell on umbes ' + (h % 12 || 12), 2.4); if (n == 1) { G.add(30, 'vaatasid tornist aega'); hiljem(K, 2.5, () => G.say(taat, 'telefon taskus, mees vaatab torni', 2.6)); } }, 1.8);
    },
    kauge(K) { World.ground(92000.5, 6832.5); const P = Pliiats(K); kere(P, 0); P.lopp(); },
    sees: {
      torn: { h: 8, valgus: { taevas: 0xf0e8d8, maa: 0x6a5a4a }, tee(K) {
        pildid(K); const P = Pliiats(K); ruum(K, P, -4.6, -8.6, 4.6, -.6, 7, 0xe8e0cc, 0x8a7a66, 0x8a6a48);
        kaar(P, TU, 0, 0, -.62, PI, 2.2, 3.4, .03, 1); kaar(P, TU, 0, 0, -8.58, 0, 2.6, 3.6, .03, 1);
        K.uks(0, -.8, PI, { to: null, label: 'Mine välja', w: 2.3 }); K.uks(0, -8.5, 0, { to: 'kirik', label: 'Mine saali', w: 2.4 });
        // bell ropes
        const koied = new T.Group(); for (const x of [-3.4, -2.6, -1.8]) { const a = K.mesh(new T.CylinderGeometry(.035, .035, 5.6, 5), K.mat(0xc8b184), x, 4.2, -5); const b = K.mesh(new T.CylinderGeometry(.08, .08, .5, 8), K.mat(x < -3 ? 0xa03c32 : x < -2 ? 0x2f5a8a : 0x3a6a3a), x, 1.5, -5); koied.add(a, b); } K.g.add(koied); K.lahti(koied);
        // the clockwork with its pendulum
        P.kast(TU, 3.1, 0, -5.6, 4.6, 1, -3.4); P.kast(TU, 3.9, 1, -5.6, 4.6, 3.2, -3.4); for (const [z, y, r] of [[-5, 2.4, .5], [-4.1, 2, .34], [-4.4, 2.9, .28]]) { ketas(P, KU, 3.88, y, z, -H2, r, .03 + r * .03); ketas(P, TU, 3.88, y, z, -H2, r * .25, .08); } K.takista(3.1, 0, -5.6, 4.6, 3.2, -3.4);
        const pendel = new T.Group(); pendel.position.set(3.4, 4.6, -2.6); const vars = new T.Mesh(new T.BoxGeometry(.04, 1.8, .04), K.mat(0x3a3a3c)); vars.position.y = -.9; const lat = new T.Mesh(new T.CylinderGeometry(.24, .24, .08, 12), K.mat(KU)); lat.rotation.z = PI / 2; lat.position.y = -1.8; pendel.add(vars, lat); K.g.add(pendel); K.lahti(pendel);
        let kiigub = 0; K.tick((dt, t) => { kiigub = Math.max(0, kiigub - dt); pendel.rotation.x = Math.sin(t * PI) * .25; koied.position.y = kiigub ? -Math.abs(Math.sin(t * 4)) * .35 : 0; });
        P.kast(TU, -4.4, .42, -2.8, -3.6, .5, -1.2); K.iste(-4, -2, H2, { h: .5 });
        const kellamees = K.inimene({ x: -2.4, z: -6.6, a: .5, nimi: 'kellamees Ants', pose: 'seisab', jutt: ['kolm köit, kolm häält', 'mina tõmban, linn ärkab', 'pendel ei maga kunagi', 'kõrvad on juba harjunud. vist'], look: { top: 0x6a4a32, hair: 0x5a4a3a, age: 45 } });
        tee(K, 'kellamang', -2.6, -4, 'Mängi kellamängu', (G, n) => { kiigub = 7.5; MANG.forEach(s => hiljem(K, s, () => heli(K, 'kell'))); G.toast(['BIMM... BOMM... BIMM...', 'kogu Rakvere kuulab', 'turul vaadatakse üles'][(n - 1) % 3], n == 1 ? 'huge' : ''); hiljem(K, 8, () => G.say(kellamees, n > 2 ? 'nüüd aitab küll' : 'peaaegu noodis', 2.4)); if (n == 1) G.add(150, 'mängisid Rakvere kellamängu'); }, 1.6);
        tee(K, 'vart', 2, -3, 'Keera kella', (G, n) => { heli(K, 'klirin'); G.say(G.P, ['keerasin tunni edasi', 'keerasin tagasi. keegi ei märka', 'vedru ägises'][(n - 1) % 3], 2.4); hiljem(K, 2.4, () => G.say(kellamees, 'näpud eemale hammasratastest', 2.4)); if (n == 1) G.add(40, 'keerasid tornikella'); }, 1.4);
        P.lopp(); K.valgus(0, 5, -4.5, 0xffe8c0, 8, 14);
      } },
      kirik: { h: 12, valgus: { taevas: 0xfffaf0, maa: 0x9a8a76 }, tee(K) {
        pildid(K); const P = Pliiats(K), S = 0xf6f0e0, H = 0xe0e4e0; ruum(K, P, -11.8, -32.6, 6.3, -9.4, 11, S, 0x8a6a48, 0xfbf8f0);
        P.nel(0x8f2e2c, [-3.75, .012, -9.6], [-1.75, .012, -9.6], [-1.75, .012, -28], [-3.75, .012, -28]);
        K.uks(-2.75, -9.6, PI, { to: 'torn', label: 'Mine torni', w: 2.4 }); kaar(P, TU, -2.75, 0, -9.42, PI, 2.4, 3.4, .03, 1);
        // two tiers of side galleries on white posts
        for (const [x0, x1, e, a] of [[-11.8, -8.8, -8.8, H2], [3.3, 6.3, 3.3, -H2]]) { for (const y of [3.6, 6.9]) { P.kast(H, x0, y - .25, -26, x1, y, -9.4); P.kast(S, e - .07, y, -26, e + .07, y + .85, -9.4); P.kast(KU, e - .1, y + .85, -26, e + .1, y + .95, -9.4); for (let i = 0; i < 6; i++) lapp(P, H, e + Math.sin(a) * .07, y + .15, -11 - i * 2.8, a, 2.2, .55, .02); }
            for (let i = 0; i < 4; i++) { const z = -10.6 - i * 5.1; P.toru(S, e, 0, z, .18, .16, 8, 8); K.ring(e, z, .22, 0, 8); } }
        for (const [X, a] of [[-11.78, H2], [6.28, -H2]]) for (let i = 0; i < 4; i++) aken(P, X, 2.6, -11 - i * 6, a, 1.8, 6, 1, VA, 0xbcd8ea);
        // the choir: a step, the altar, Golgotha and the coloured windows
        P.kast(0xcac4b4, -8.5, 0, -32.5, 3, .16, -28.4); K.pind(-8.5, -32.5, 3, -28.4, .16);
        K.asi('altar', -2.75, -31.4, 0, { y: .16 });
        P.kast(S, -5.2, 0, -32.58, -.3, 8.2, -32.4); lapp(P, KU, -2.75, 3.2, -32.38, 0, 2.9, 4, .02); lapp(P, L.m, -2.75, 3.4, -32.38, 0, 2.6, 3.6, .04, L.u[0]); P.kolm(S, [-5.2, 8.2, -32.39], [-.3, 8.2, -32.39], [-2.75, 9.8, -32.39]);
        for (const x of [-7.6, 2.1]) lapp(P, L.m, x, 2.4, -32.58, 0, 1.8, 5, .03, L.u[1]);
        lapp(P, L.m, -2.75, 7.2, -32.38, 0, 4.4, .9, .02, L.u[2]);
        // pulpit
        { const x = 2, z = -27.2; P.toru(S, x, 0, z, .3, .25, 1.6, 7); P.toru(VA, x, 1.6, z, .9, .9, 1.05, 8, PI / 8); P.toru(KU, x, 2.65, z, .97, .97, .1, 8, PI / 8); P.toru(KU, x, 1.5, z, .4, .95, .12, 8, PI / 8); P.toru(VA, x, 4.3, z, 1.1, 1.1, .2, 8, PI / 8); P.toru(KU, x, 4.5, z, .8, .06, .7, 8, PI / 8); P.kast(VA, x + .8, 2.6, z - .25, x + 1, 4.3, z + .25); K.ring(x, z, .98, 0, 4.6); }
        // organ loft over the door
        P.kast(H, -11.8, 3.35, -14, 6.3, 3.6, -9.4); P.kast(S, -11.8, 3.6, -14.05, 6.3, 4.45, -13.9); P.kast(KU, -11.8, 4.45, -14.1, 6.3, 4.55, -13.85); for (const x of [-6.5, 1]) { P.toru(S, x, 0, -13.8, .18, .18, 3.4, 8); K.ring(x, -13.8, .22, 0, 3.4); } K.takista(-11.8, 3.6, -14.2, 6.3, 5, -13.85);
        K.pind(-11.8, -14, 6.3, -9.4, 3.6);
        K.asi('orel', -2.75, -10.5, PI, { y: 3.6 });
        const pk = []; for (let i = 0; i < 9; i++) for (const s of [-1, 1]) pk.push([-2.75 + s * 2.55, -15.4 - i * 1.4, PI]); K.kobar('kirikupink', pk, { w: 2.8, col: 0xe8e2d0 });
        for (const [x, z] of [[-.8, -15.9], [-4.6, -21.5], [-1, -24.3], [-5.2, -17.3]]) K.iste(x, z, PI, { h: .45 });
        for (const z of [-17, -25]) K.asi('kroonlyhter', -2.75, z, 0, { y: 7.4 });
        const opet = K.inimene({ x: -5.6, z: -30, y: .16, a: .3, nimi: 'õpetaja Peeter', pose: 'seisab', jutt: ['Kolmainu. kolm ühes, nagu teie kamp', 'maal on Kolgata. vaata vaikselt', 'kaks rõdu, kohti jätkub', 'oled oodatud ka kolmapäeval'], look: { top: 0x141416, hair: 0x6a6258, age: 50 } });
        K.inimene({ x: -.9, z: -18.2, a: PI, nimi: 'memm Linda', pose: 'istub', jutt: ['tornis mängib kell, siin on vaikne', 'su juuksed on kirikusse liiga sassis', 'ma hoian sulle kohta'], look: { top: 0x3a5a4a, hair: 0xdcdcdc, glasses: 1, age: 80, female: 1 } });
        const org = K.inimene({ x: 1.6, z: -11.2, y: 3.6, a: -2.2, nimi: 'organist Kadri', pose: 'seisab', jutt: ['aastast 1925, käib siiani', 'pealt valge, seest mürtsub', 'tule kuula, ära puutu'], look: { top: 0x5a2a3a, hair: 0x3a2a1a, age: 29, female: 1 } });
        const koht = (y, x, z, a) => { const G = K.G, c = G.koht?.(K, x, z, a, y); if (c) { G.P.p.set(c.x, c.y + .05, c.z); G.P.face = c.face; G.P.v.set(0, 0, 0); heli(K, 'sammud'); } };
        P.kast(TU, 5.3, 0, -9.5, 6.3, 2.6, -9.42);
        tee(K, 'yles', 5, -10.4, 'Mine oreli juurde', () => koht(3.6, 5, -11.4, -H2), 1.4); tee(K, 'alla', 5, -11.4, 'Mine alla', () => koht(0, 5, -10.6, PI), 1.4, 3.6);
        tee(K, 'orel', -2.75, -13, 'Palu orelimängu', (G, n) => { for (const s of [0, 1.6, 3.2]) hiljem(K, s, () => heli(K, 'orel')); G.say(org, ['istu. see on ilus koht', 'veel üks, viimane', 'viled tahavad puhata'][(n - 1) % 3], 2.4); if (n == 1) G.add(100, 'kuulasid Rakvere orelit'); }, 1.7, 3.6);
        tee(K, 'maal', -2.75, -29.6, 'Vaata altarimaali', (G, n) => { G.say(G.P, ['kolm risti', 'jään korraks vait', 'see on suur maal'][(n - 1) % 3], 2.4); if (n == 1) G.add(40, 'seisid vaikselt maali ees'); }, 1.6, .16);
        tee(K, 'laul', -2.75, -20, 'Laula kaasa', (G, n) => { G.fx?.('choir'); G.say(G.P, 'la laa laaa', 2.2); hiljem(K, 2.3, () => G.say(opet, K.pick(['vaikselt on ka ilus', 'sõnad on lihtsad', 'jätka, hea kaja']), 2.4)); }, 1.5);
        P.lopp(); K.valgus(-2.75, 8, -20, 0xfff4e0, 14, 28); K.valgus(-2.75, 6, -30, 0xffe6bc, 9, 14);
      } }
    }, tapp: []
  });
}
