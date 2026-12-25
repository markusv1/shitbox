// Sangaste loss: the red brick neo-gothic castle of the rye count, gate tower over the porch, round tower, battlements; hall of echoes, ballroom, hunting hall, library and the tower roof. Frame: the middle of the house, +z to the courtyard (north-east).
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const VA = 0xe6dcc6, KV = 0x4a3a36, TU = 0x3a241a, KU = 0xd0a840, TY = 24;
  let TEL, AKN;
  const pildid = K => {
    if (TEL) return; let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    TEL = K.tex(256, 256, g => { g.fillStyle = '#b59a86'; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 24; j++) for (let x = -(j % 2) * 16; x < 256; x += 32) { g.fillStyle = `rgb(${148 + r() * 34 | 0},${58 + r() * 20 | 0},${40 + r() * 16 | 0})`; g.fillRect(x + 1, j * 10.66 + 1, 30, 9); } });
    TEL.map.wrapS = TEL.map.wrapT = T.RepeatWrapping;
    AKN = K.tex(128, 256, g => { const kaar = (p, v) => { g.fillStyle = v; g.beginPath(); g.moveTo(p, 256 - p); g.lineTo(p, 76); g.quadraticCurveTo(p, 30, 64, p); g.quadraticCurveTo(128 - p, 30, 128 - p, 76); g.lineTo(128 - p, 256 - p); g.fill(); }; g.fillStyle = '#9a4a34'; g.fillRect(0, 0, 128, 256); kaar(0, '#e6dcc6'); kaar(14, '#22303c'); g.fillStyle = '#e6dcc6'; g.fillRect(60, 40, 8, 205); g.fillRect(14, 120, 100, 7); g.fillStyle = '#6a86a0'; g.fillRect(22, 132, 20, 60); g.fillRect(76, 60, 14, 40); });
  };
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    const kylg = (m, a, b, y0, y1) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]); nel(m, [a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], [[0, y0 / 2.6], [L / 2.6, y0 / 2.6], [L / 2.6, y1 / 2.6], [0, y1 / 2.6]]); };
    const kast = (m, x0, y0, z0, x1, y1, z1) => { kylg(m, [x0, z1], [x1, z1], y0, y1); kylg(m, [x1, z1], [x1, z0], y0, y1); kylg(m, [x1, z0], [x0, z0], y0, y1); kylg(m, [x0, z0], [x0, z1], y0, y1); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); };
    const toru = (m, x, z, y0, y1, r0, r1, n = 10) => { for (let i = 0; i < n; i++) { const a = i / n * PI * 2, b = (i + 1) / n * PI * 2, q = (r, t, y) => [x + Math.sin(t) * r, y, z + Math.cos(t) * r], L = r0 * PI * 2 / n / 2.6, u = [[i * L, y0 / 2.6], [(i + 1) * L, y0 / 2.6], [(i + 1) * L, y1 / 2.6], [i * L, y1 / 2.6]]; if (r1 > .01) nel(m, q(r0, a, y0), q(r0, b, y0), q(r1, b, y1), q(r1, a, y1), u); else kolm(m, q(r0, a, y0), q(r0, b, y0), [x, y1, z]); } };
    return { kolm, nel, kylg, kast, toru, lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } } };
  };
  const hammas = (P, x0, z0, x1, z1, y) => { for (const [a, b] of [[[x0, z1], [x1, z1]], [[x1, z1], [x1, z0]], [[x1, z0], [x0, z0]], [[x0, z0], [x0, z1]]]) { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(2, Math.round(L / 1.5)); for (let i = 0; i < n; i++) { const t = (i + .25) / n, u = (i + .65) / n, p = k => a[0] + (b[0] - a[0]) * k, q = k => a[1] + (b[1] - a[1]) * k; P.kast(TEL, Math.min(p(t), p(u)) - .15, y, Math.min(q(t), q(u)) - .15, Math.max(p(t), p(u)) + .15, y + .8, Math.max(q(t), q(u)) + .15); } } };
  const aken = (P, x, z, nx, nz, y, w, h) => { const tx = nz * w / 2, tz = -nx * w / 2, X = x + nx * .07, Z = z + nz * .07; P.nel(AKN, [X - tx, y, Z - tz], [X + tx, y, Z + tz], [X + tx, y + h, Z + tz], [X - tx, y + h, Z - tz]); };
  const read = (P, x0, z0, x1, z1, nx, nz, ys, samm, w, h) => { const L = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.floor(L / samm)); for (let i = 0; i < n; i++) for (const y of ys) aken(P, x0 + (x1 - x0) * (i + .5) / n, z0 + (z1 - z0) * (i + .5) / n, nx, nz, y, w, h); };
  const viil = (P, x0, z0, x1, z1, y, h, ots = true) => { const xs = x1 - x0 > z1 - z0; if (xs) { const m = (z0 + z1) / 2; P.nel(KV, [x0, y, z1], [x1, y, z1], [x1, y + h, m], [x0, y + h, m]); P.nel(KV, [x1, y, z0], [x0, y, z0], [x0, y + h, m], [x1, y + h, m]); if (ots) { P.kolm(TEL, [x1, y, z1], [x1, y, z0], [x1, y + h, m]); P.kolm(TEL, [x0, y, z0], [x0, y, z1], [x0, y + h, m]); } } else { const m = (x0 + x1) / 2; P.nel(KV, [x1, y, z1], [x1, y, z0], [m, y + h, z0], [m, y + h, z1]); P.nel(KV, [x0, y, z0], [x0, y, z1], [m, y + h, z1], [m, y + h, z0]); if (ots) { P.kolm(TEL, [x0, y, z1], [x1, y, z1], [m, y + h, z1]); P.kolm(TEL, [x1, y, z0], [x0, y, z0], [m, y + h, z0]); } } };
  const aste = (P, x, z, nz, y, w) => { for (let k = 0; k < 4; k++) { const d = w / 2 * (1 - k * .22); P.kast(TEL, x - d, y + k * 1.1, z - .35, x + d, y + (k + 1) * 1.1, z + .35); P.kast(VA, x - d - .08, y + (k + 1) * 1.1, z - .42, x + d + .08, y + (k + 1) * 1.1 + .16, z + .42); } aken(P, x, z + nz * .35, 0, nz, y + .5, 1, 1.8); };
  const tipp = (P, x, z, y, r, h) => { P.toru(TEL, x, z, y - 2.2, y, r * .6, r, 8); P.toru(TEL, x, z, y, y + 2.4, r, r, 8); P.toru(VA, x, z, y + 2.4, y + 2.7, r + .15, r + .15, 8); P.toru(KV, x, z, y + 2.7, y + 2.7 + h, r + .2, 0, 8); };
  const linnaM = K => { const W = K.G?.W; return (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0; };

  const valised = K => {
    pildid(K); const P = Pliiats(K), maa = linnaM(K), G = () => K.G, o = K.o;
    const plokk = (x0, z0, x1, z1, h, solid = true) => { P.kast(TEL, x0, -3, z0, x1, h, z1); P.kast(VA, x0 - .12, h, z0 - .12, x1 + .12, h + .3, z1 + .12); if (solid) K.takista(x0, -3, z0, x1, h, z1); };
    plokk(-8, -13.4, 5.2, 16, 12.5); plokk(5.2, -7.7, 12.6, 16, 12.5); viil(P, -8, -13.4, 5.2, 16, 12.8, 5); viil(P, 5.2, -7.7, 12.6, 16, 12.8, 3.6);
    plokk(12.6, -7.7, 29.3, 8.2, 9); viil(P, 12.6, -7.7, 29.3, 8.2, 9.3, 4.4);
    plokk(-28.7, -8.8, -8, 10, 8); viil(P, -28.7, -8.8, -8, 10, 8.3, 4);
    plokk(-17.3, -12.2, -8, -8.8, 6); plokk(-3.5, 16, 3.1, 16.3, 4.4, false);
    read(P, -8, 16, -3.6, 16, 0, 1, [1.1, 5, 9], 2.2, 1.2, 2.6); read(P, 3.2, 16, 12.6, 16, 0, 1, [1.1, 5, 9], 2.3, 1.2, 2.6); read(P, -3.4, 16.3, 3, 16.3, 0, 1, [6.5], 2, 1.1, 2.6);
    read(P, 12.8, 8.2, 29, 8.2, 0, 1, [1, 5.3], 2.7, 1.3, 2.7); read(P, -28.4, 10, -8.2, 10, 0, 1, [1, 4.6], 2.9, 1.2, 2.4);
    read(P, 12.6, -7.7, 29.3, -7.7, 0, -1, [1, 5.3], 2.8, 1.3, 2.7); read(P, -28.7, -8.8, -17.5, -8.8, 0, -1, [1, 4.6], 2.8, 1.2, 2.4); read(P, -8, -13.4, 5.2, -13.4, 0, -1, [1.2, 6], 2.6, 1.6, 3.6);
    read(P, -8, -13.4, -8, -12.3, -1, 0, [9], 1, .7, 2); read(P, 12.6, 8.4, 12.6, 16, 1, 0, [1.1, 5, 9], 2.5, 1.2, 2.6); read(P, -8, 10.1, -8, 16, -1, 0, [1.1, 5, 9], 2.9, 1.2, 2.6); read(P, 33.7, -1.5, 33.7, 8.2, 1, 0, [1.2, 5.6, 10], 3, 1.2, 2.4);
    aste(P, -1.4, -13.2, -1, 12.8, 8); aste(P, 8.8, 15.8, 1, 12.8, 6); aste(P, 21, 8, 1, 9.3, 6); aste(P, -18, 9.8, 1, 8.3, 6); aste(P, 21, -7.5, -1, 9.3, 6); aste(P, -23, -8.6, -1, 8.3, 5);
    for (const [x, z] of [[-8, 16], [12.6, 16], [-8, -13.4], [5.2, -13.4]]) tipp(P, x, z, 12.6, 1, 3.6);
    for (const [x, z] of [[-17, 1], [17, -1], [24, 1], [1, -6]]) { const y = x > 12 ? 12.4 : x < -8 ? 11.4 : 16.6; P.kast(TEL, x - .4, y - 2, z - .4, x + .4, y + 2, z + .4); P.kast(VA, x - .5, y + 2, z - .5, x + .5, y + 2.25, z + .5); }
    plokk(29.3, -9.4, 33.7, -1.5, 14); plokk(29.3, -1.6, 33.7, 8.3, 11.5); hammas(P, 29.3, -9.4, 33.7, -1.5, 14.3); hammas(P, 29.3, -1.5, 33.7, 8.3, 11.8); read(P, 29.6, -9.4, 33.4, -9.4, 0, -1, [2, 7, 11], 3, 1.1, 2.2); read(P, 33.7, -9.2, 33.7, -1.7, 1, 0, [2, 7, 11], 3, 1.1, 2.2);
    { const cx = -32, cz = -5.8, R = 4; P.toru(TEL, cx, cz, -3, 15, R, R, 14); P.toru(VA, cx, cz, 9, 9.3, R + .12, R + .12, 14); P.toru(VA, cx, cz, 15, 15.5, R + .45, R + .45, 14); for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2; P.kast(TEL, cx + Math.sin(a) * (R + .15) - .4, 15.5, cz + Math.cos(a) * (R + .15) - .4, cx + Math.sin(a) * (R + .15) + .4, 16.4, cz + Math.cos(a) * (R + .15) + .4); } P.toru(KV, cx, cz, 15.5, 23, R - .2, 0, 14); P.toru(KU, cx, cz, 22.8, 24.2, .1, .1, 5);
      for (let i = 0; i < 7; i++) { const a = -PI + i * .75, nx = Math.sin(a), nz = Math.cos(a); for (const y of [2, 6, 11]) aken(P, cx + nx * R, cz + nz * R, nx, nz, y + (i % 2) * .4, .8, 2); } K.ring(cx, cz, R, -3, 15); plokk(-30.2, -9.8, -28.7, -1.8, 8); }
    for (const x of [-3.5, 2.3]) for (const z of [16.3, 21.3]) { P.kast(TEL, x, -3, z, x + .8, 4.4, z + 1.2); P.kast(VA, x - .1, 2.9, z - .1, x + .9, 3.15, z + 1.3); K.takista(x, -3, z, x + .8, 4.4, z + 1.2); }
    for (const [a, b] of [[-2.7, 2.3]]) for (let k = 0; k < 8; k++) { const t = k / 8, u = (k + 1) / 8, x = a + (b - a) * t, X = a + (b - a) * u, y = v => 2.9 + Math.sin(v * PI) * 1.3; P.nel(TEL, [x, y(t), 22.5], [X, y(u), 22.5], [X, 4.6, 22.5], [x, 4.6, 22.5]); P.nel(VA, [x, y(t) - .2, 22.55], [X, y(u) - .2, 22.55], [X, y(u), 22.55], [x, y(t), 22.55]); }
    P.kast(TEL, -3.5, 4.4, 16.3, 3.1, TY, 22.5); for (const y of [9.6, 16.6, TY - .3]) P.kast(VA, -3.7, y, 16.1, 2.9 + .4, y + .3, 22.7);
    for (const y of [5.8, 11]) { aken(P, -.2, 22.5, 0, 1, y, 2.2, 4); for (const q of [-1, 1]) aken(P, q < 0 ? -3.5 : 3.1, 19.4, q, 0, y, 1.6, 3.2); }
    aken(P, -1.4, 22.5, 0, 1, 18, 1.2, 3); aken(P, 1, 22.5, 0, 1, 18, 1.2, 3); for (const q of [-1, 1]) aken(P, q < 0 ? -3.5 : 3.1, 19.4, q, 0, 18, 1.4, 3);
    hammas(P, -3.5, 16.3, 3.1, 22.5, TY); for (const [x, z] of [[-3.5, 16.3], [3.1, 16.3], [-3.5, 22.5], [3.1, 22.5]]) tipp(P, x, z, TY - .4, .75, 3);
    tipp(P, -4.6, 16.4, 24.6, 1.6, 6.5); P.toru(TEL, -4.6, 16.4, 12, 22.4, 1.2, 1.2, 8);
    P.toru(KV, -.2, 19.4, TY + 1, TY + 1.2, .1, .1, 5);
    P.kast(0x8a5a2a, -1.35, 0, 16.3, .95, 3.3, 16.42); P.kast(TU, -1.1, 0, 16.4, -.25, 3, 16.47); P.kast(TU, -.15, 0, 16.4, .7, 3, 16.47);
    P.nel(0x8d857a, [-4, maa(-.2, 23) + .02, 23], [3.6, maa(-.2, 23) + .02, 23], [3.6, .05, 16.3], [-4, .05, 16.3]);
    P.lopp();
    K.uks(-.2, 16.5, 0, { to: 'fuajee', label: 'Astu lossi', w: 2 });
    { const s = K.silt('SANGASTE LOSS', 3, .5, { bg: '#e6dcc6', fg: '#5a2a1a', font: 'Georgia' }); s.position.set(-.2, 4.85, 22.62); }
    const h = maa(-9, 25); for (let i = 0; i < 90; i++) { const x = -12 + (i % 15) * .42 + (i % 7) * .03, z = 24 + (i / 15 | 0) * .45, y = maa(x, z); K.mesh(K.cyl(.015, .02, 1.1, 4), K.mat(0xc8a84a), x, y + .55, z); K.mesh(K.cyl(.045, .02, .22, 5), K.mat(0xe0bc52), x, y + 1.2, z); }
    const aednik = K.inimene({ x: -4.8, z: 26, y: maa(-4.8, 26), a: .4, nimi: 'aednik Ilmar', pose: 'seisab', jutt: ['see rukis on krahvi mälestuseks', 'loss on punane, mitte häbist', 'üheksakümmend üheksa tuba, koristan üksi', 'torni otsast näeb järve', 'ära rukkis maga'], look: { top: 0x4a6a3a, hair: 0x9a9a9a, age: 66 } });
    K.tegu({ id: 'rukis', x: -9, z: 23, y: h, r: 1.6, label: 'Nopi rukkipea', fn: () => { const g = G(), n = o.rukis = (o.rukis || 0) + 1; g.say(g.P, K.pick(['sellest saaks leiba', 'sellest saaks viina', 'kõditab ninas']), 2.4); if (n > 2) g.hiljem?.(1.5, () => g.say(aednik, 'JÄTA MIDAGI KASVAMA', 2.4)); if (n == 1) g.add(50, 'noppisid krahvi rukist'); } });
    { const x = 6, z = 24, y = maa(x, z); for (const q of [-.7, .7]) K.box(x + q - .06, y - .3, z - .06, x + q + .06, y + 1.1, z + .06, K.mat(TU)); const s = K.silt('SANGASTE LOSS\nehitatud 1879-1881', 1.8, .8, { bg: '#e8dcc0', fg: '#4a2a18' }); s.position.set(x, y + 1.4, z + .08);
      K.tegu({ id: 'silt', x, z: z + 1.3, y, label: 'Loe silti', fn: () => { const g = G(); g.say(g.P, K.pick(['99 tuba oli algselt', 'eeskuju olevat Windsor', 'rukkikrahv aretas rukist']), 2.6); } }); }
  };

  const tuba = (K, x0, z0, x1, z1, h, { sein = 0xd8c8a8, porand = 0x6a4a30, lagi = 0xe8e0d0 } = {}) => {
    const S = K.mat(sein); K.box(x0, -.2, z0, x1, 0, z1, K.mat(porand), false); K.pind(x0, z0, x1, z1); K.box(x0, h, z0, x1, h + .15, z1, K.mat(lagi), false);
    for (const [k, a, b] of [['n', [x0, z0 - .1], [x1, z0 - .1]], ['s', [x1, z1 + .1], [x0, z1 + .1]], ['w', [x0 - .1, z1], [x0 - .1, z0]], ['e', [x1 + .1, z0], [x1 + .1, z1]]]) K.sein(...a, ...b, { h, m: S });
    for (const [a, b, c, d] of [[x0, z0, x1, z0 + .04], [x0, z1 - .04, x1, z1], [x0, z0, x0 + .04, z1], [x1 - .04, z0, x1, z1]]) K.box(a, 2.95, b, c, 3.05, d, K.mat(TU), false);
  };
  const lyhter = (K, x, y, z, r, top) => { K.mesh(K.cyl(.02, .02, top - y, 5), K.mat(TU), x, (y + top) / 2, z); K.mesh(new T.TorusGeometry(r, .05, 5, 18), K.mat(KU), x, y, z).rotation.x = H2; for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; K.mesh(K.cyl(.03, .03, .2, 5), K.mat(0xf2ead0), x + Math.sin(a) * r, y + .12, z + Math.cos(a) * r); K.mesh(new T.ConeGeometry(.03, .1, 5), K.mat(0xffc860, { emissive: 0xd08020 }), x + Math.sin(a) * r, y + .28, z + Math.cos(a) * r); } };
  const kaaraken = (K, x, y, z, ry, w = 1.2, h = 2.6) => { const m = K.mesh(new T.PlaneGeometry(w, h), AKN, x, y, z); m.rotation.y = ry; };

  Koht({
    id: 'sangaste_loss', nimi: 'Sangaste loss', x: 93180.6, z: 167907.9, a: 2.286, r: 45, kaugus: 900, etak: [373561], takso: [93200.6, 167890.4, -0.86],
    valis: valised,
    kauge(K) { const b = (x0, z0, x1, z1, h, c = 0x96402c) => K.box(x0, -3, z0, x1, h, z1, K.mat(c), false); b(-8, -13.4, 12.6, 16, 13); b(12.6, -7.7, 33.7, 8.3, 10); b(-30, -8.8, -8, 10, 9); b(-3.5, 16.3, 3.1, 22.5, TY + 1); for (const [x, z, y, r, h] of [[-32, -5.8, 16, 4, 7], [-4.6, 16.4, 27, 1.8, 6]]) { K.mesh(K.cyl(r, r, y + 3, 8), K.mat(0x96402c), x, (y - 3) / 2, z); K.mesh(new T.ConeGeometry(r + .2, h, 8), K.mat(KV), x, y + h / 2, z); } K.mesh(new T.ConeGeometry(9, 5, 4), K.mat(KV), 2, 15.5, 0).rotation.y = PI / 4; },
    sees: {
      fuajee: { h: 6, valgus: { taevas: 0xffefd4, maa: 0x5a3a28 }, tee(K) {
        pildid(K); const o = K.o, G = () => K.G;
        tuba(K, -6, 6, 5.6, 16, 5.4, { porand: 0x8a5a44 });
        K.uks(-.2, 15.9, PI, { to: null, label: 'Mine õue', w: 1.4 }); K.uks(-.2, 6.1, 0, { to: 'saal', label: 'Mine ballisaali', w: 1.4 }); K.uks(5.5, 11, -H2, { to: 'jaht', label: 'Mine jahisaali', w: 1.4 }); K.uks(-5.9, 11, H2, { to: 'raamat', label: 'Mine raamatukokku', w: 1.4 }); K.uks(4.4, 15.9, PI, { to: 'torn', label: 'Roni torni', w: 1.2 });
        for (let i = 0; i < 6; i++) K.box(-6 + i * 2, .001, 6, -5 + i * 2 - .02, .012, 16, K.mat(0x6a3a2c), false);
        for (const x of [-2.2, 1.8]) { const M = K.mat(0x9aa4aa), S = K.mat(0x4a5258); K.box(x - .35, 0, 6.15, x + .35, .25, 6.75, K.mat(TU)); for (const q of [-.12, .12]) K.mesh(K.cyl(.09, .07, .75, 8), M, x + q, .62, 6.45); K.mesh(K.cyl(.28, .2, .7, 10), M, x, 1.34, 6.45); K.mesh(K.sph(.17, 10, 8), M, x, 1.86, 6.45); K.box(x - .1, 1.84, 6.59, x + .1, 1.87, 6.63, S, false); K.mesh(new T.ConeGeometry(.06, .2, 6), K.mat(0xa02a2a), x, 2.1, 6.45); for (const q of [-.34, .34]) K.mesh(K.cyl(.06, .06, .65, 6), M, x + q, 1.3, 6.45); K.mesh(K.cyl(.02, .02, 2.2, 5), S, x + .42, 1.25, 6.55); }
        K.box(-5.99, 1.4, 6.9, -5.93, 3.3, 8.5, K.mat(KU), false); K.box(-5.93, 1.55, 7.05, -5.9, 3.15, 8.35, K.mat(0x2a3428), false); K.box(-5.9, 1.55, 7.35, -5.88, 2.3, 8.05, K.mat(0x1c1a22), false); K.mesh(K.sph(.24, 10, 8), K.mat(0xd8b090), -5.9, 2.55, 7.7).scale.x = .2; K.mesh(K.sph(.2, 8, 6), K.mat(0xe8e4da), -5.9, 2.32, 7.7).scale.set(.2, 1.2, .9);
        K.box(4.4, 0, 6.3, 5.4, .5, 7.1, K.mat(TU)); for (let i = 0; i < 14; i++) { const a = i / 14 * PI * 2, m = K.mesh(K.cyl(.015, .025, 1.1, 4), K.mat(0xd8b850), 4.9 + Math.sin(a) * .12, 1.05, 6.7 + Math.cos(a) * .12); m.rotation.set(Math.cos(a) * .25, 0, -Math.sin(a) * .25); }
        K.mesh(K.cyl(.19, .19, .08, 10), K.mat(0x8a3a2a), 4.9, 1.0, 6.7);
        lyhter(K, -.2, 4.1, 11, .9, 5.4); K.valgus(-.2, 4, 11, 0xffd8a0, 9, 14); K.valgus(-4, 2.6, 8, 0xffc880, 3, 7);
        const hoidja = K.inimene({ x: -3.4, z: 13.6, a: 1.9, nimi: 'uksehoidja Arnold', pose: 'seisab', jutt: ['tere tulemast. jalad puhtaks', 'siin kostab sosin teise nurka', 'krahv ei võta vastu, on surnud', 'pilet on üheksa. sulle üheksa', 'torni trepp on seal nurgas', 'raudrüü sees pole kedagi. vist'], look: { top: 0x3a1c1c, hair: 0x8a8a8a, age: 61 } });
        K.tegu({ id: 'sosin', x: 3.6, z: 13, r: 1.4, label: 'Sosista nurka', fn: () => { const g = G(), n = o.sosin = (o.sosin || 0) + 1, t = ['kakk on loll', 'mul pole raha', 'kes mu õlle jõi'][(n - 1) % 3]; g.say(g.P, t, 1.6); g.hiljem?.(1.7, () => g.say(hoidja, '"' + t + '". kuulsin küll', 2.6)); if (n == 1) g.add(70, 'proovisid lossi akustikat'); } });
        K.tegu({ id: 'ryy', x: 1.8, z: 7.6, r: 1.2, label: 'Koputa raudrüüd', fn: () => { const g = G(), n = o.koputa = (o.koputa || 0) + 1; g.varu?.helid?.mangi('klirin', g.P.p.x, g.P.p.z, .8); g.say(g.P, ['kõmiseb nagu opel', 'KEDAGI KODUS V', 'keegi koputas vastu'][(n - 1) % 3], 2.4); if (n == 3) g.add(60, 'äratasid raudrüü'); } });
        K.tegu({ id: 'krahv', x: -4.6, z: 7.7, r: 1.3, label: 'Tervita krahvi maali', fn: () => { const g = G(); g.say(g.P, K.pick(['tere, härra krahv', 'ilus habe, härra', 'laenaks tonni v']), 2.4); g.hiljem?.(2.5, () => g.say(hoidja, K.pick(['ta vaikib väärikalt', 'krahv laenu ei anna']), 2.2)); if (!o.krahv) { o.krahv = 1; g.add(30, 'tervitasid krahvi'); } } });
        K.tegu({ id: 'vihk', x: 4.6, z: 8, r: 1.2, label: 'Haista rukkivihku', fn: () => { const g = G(); g.say(g.P, K.pick(['lõhnab nagu leib', 'AH-TSIH', 'suvi karbis']), 2.2); if (!o.vihk) { o.vihk = 1; g.add(20, 'haistsid rukist'); } } });
      } },
      saal: { h: 8, valgus: { taevas: 0xfff4e0, maa: 0x6a4a3a }, tee(K) {
        pildid(K); const o = K.o, G = () => K.G, ROI = K.mat(0x8a6a4a), H = 7.4;
        tuba(K, -8, -12, 7.6, 6, H, { porand: 0xa8743c, sein: 0xe4d4b0 });
        K.uks(-.2, 5.9, PI, { to: 'fuajee', label: 'Mine fuajeesse', w: 1.4 });
        for (let i = -3; i <= 3; i++) K.box(-.2 + i * 2.2, .001, -12, -.2 + i * 2.2 + .06, .012, 6, K.mat(0x7a5228), false);
        for (const z of [-7.5, 1.5]) { const cx = -.2; for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2 + PI / 8, ex = cx + Math.sin(a) * 7.8, ez = z + Math.cos(a) * 4.4, L = Math.hypot(ex - cx, ez - z), m = K.mesh(new T.BoxGeometry(.14, .14, Math.hypot(L, 1.6)), ROI, (cx + ex) / 2, H - .9, (z + ez) / 2); m.rotation.set(Math.atan2(1.6, L), a, 0, 'YXZ'); } K.mesh(K.cyl(.35, .35, .12, 8), K.mat(KU), cx, H - .1, z); lyhter(K, cx, 5, z, 1.1, H); }
        for (const x of [-7.95, 7.55]) for (const z of [-9, -4.5, 0]) { kaaraken(K, x, 3.6, z, x < 0 ? H2 : -H2, 1.6, 3.6); K.box(x - .05, 0, z + 1.9, x + .05, 3, z + 2.5, ROI, false); }
        K.box(-3, 0, -12, 2.6, .28, -9.4, K.mat(0x5a3a24)); K.pind(-3, -12, 2.6, -9.4, .28);
        { const M = K.mat(0x151216); K.box(-1.5, 1.0, -11.5, .2, 1.2, -9.9, M); for (const [x, z] of [[-1.4, -11.3], [.1, -11.3], [-.65, -10]]) K.box(x - .06, .28, z - .06, x + .06, 1, z + .06, M, false); K.box(-1.4, 1.02, -9.9, .1, 1.1, -9.7, K.mat(0xf4f1e6), false); }
        for (const x of [-6.9, 6.5]) for (const z of [-7, -5.6, -4.2, -2.8, -1.4]) { const a = x < 0 ? H2 : -H2; K.asi('tool', x, z, a); K.iste(x, z, a, { h: .46 }); }
        K.valgus(0, 5.6, -7.5, 0xffe2b8, 12, 16); K.valgus(0, 5.6, 1.5, 0xffe2b8, 10, 16);
        const pianist = K.inimene({ x: 1.4, z: -10.5, y: .28, a: -.6, nimi: 'pianist Helve', pose: 'seisab', jutt: ['valss on kolm sammu, mitte neli', 'krahvi ajal siin ei röögitud', 'lagi on tähtvõlv. tähti saab hiljem', 'klaver on häälest ära nagu teiegi'], look: { top: 0x2a2440, hair: 0xc8c8c8, age: 70, female: 1 } });
        K.tegu({ id: 'valss', x: -.2, z: -3, r: 3, label: 'Tantsi valssi', fn: () => { const g = G(), n = o.valss = (o.valss || 0) + 1; g.cheer?.(g.P); g.say(g.P, K.pick(['üks kaks kolm KURAT', 'ma juhin', 'põrand libiseb ise']), 2.4); g.hiljem?.(2.5, () => g.say(pianist, K.pick(['graatsiline nagu traktor', 'peaaegu takti', 'braavo, ainult kaks kukkumist']), 2.4)); if (n == 1) g.add(100, 'tantsisid ballisaalis valssi'); } });
        K.tegu({ id: 'klaver', x: -.6, z: -8.8, r: 1.4, label: 'Vajuta klahve', fn: () => { const g = G(); g.varu?.helid?.mangi('klirin', g.P.p.x, g.P.p.z, .5); g.say(g.P, 'PLÄNN', 1.4); g.hiljem?.(1.5, () => g.say(pianist, K.pick(['näpud eemale', 'see oli mitte midagi', 'mine õpi enne']), 2.2)); if (!o.klaver) { o.klaver = 1; g.add(30, 'mängisid klaverit'); } } });
        K.tegu({ id: 'laes', x: 3.4, z: -3, r: 1.5, label: 'Loe võlvi tähti', fn: () => { const g = G(), n = o.tahed = (o.tahed || 0) + 1; g.say(g.P, ['üks, kaks, kolm', 'kael jäi kinni', 'kaheksa haru. või kuusteist'][(n - 1) % 3], 2.4); if (n == 3) g.add(40, 'lugesid võlvi ära'); } });
      } },
      jaht: { h: 6, valgus: { taevas: 0xffe8c8, maa: 0x4a2a1c }, tee(K) {
        pildid(K); const o = K.o, G = () => K.G, PU = K.mat(0x6a3c22), TM = K.mat(TU);
        tuba(K, 5.6, 4, 18, 16, 4.8, { sein: 0x6a7a58 });
        for (const [a, b, c, d] of [[5.6, 4, 18, 4.06], [5.6, 15.94, 18, 16], [17.94, 4, 18, 16]]) K.box(a, 0, b, c, 1.3, d, PU, false);
        K.uks(5.7, 11, H2, { to: 'fuajee', label: 'Mine fuajeesse', w: 1.4 });
        K.box(9.4, .74, 9.3, 15.2, .82, 10.7, PU); for (const x of [9.8, 14.8]) K.box(x - .1, 0, 9.6, x + .1, .74, 10.4, TM, false);
        for (const x of [10.2, 11.5, 12.8, 14.1]) for (const [z, a] of [[8.7, 0], [11.3, PI]]) { K.asi('tool', x, z, a); K.iste(x, z, a, { h: .46 }); K.mesh(K.cyl(.17, .14, .02, 12), K.mat(0xe8e0cc), x, .83, z + (a ? -.85 : .85)); }
        for (let i = 0; i < 3; i++) { K.box(10.7 + i * 1.5, .82, 9.85, 11.15 + i * 1.5, .98, 10.1, K.mat(0x4a2c18), false); K.mesh(K.cyl(.05, .07, .3, 8), K.mat(0xc8d8c0), 11.4 + i * 1.5, .97, 10.3); }
        for (const [z, y] of [[5.8, 2.6], [8, 3.3], [12.4, 2.7], [14.4, 3.3]]) { K.box(17.85, y - .25, z - .18, 17.95, y + .15, z + .18, TM, false); for (const q of [-1, 1]) for (const [dy, dz, l, r] of [[.3, .22, .65, .7], [.55, .5, .4, .1], [.3, .48, .3, 1.3]]) { const m = K.mesh(K.cyl(.015, .03, l, 5), K.mat(0xd8c8a0), 17.75, y + dy, z + q * dz); m.rotation.x = q * r; } }
        K.box(10.4, 0, 15.3, 13.6, 1.7, 16, K.mat(0xd8d0c0)); K.box(10.9, .1, 15.27, 13.1, 1.2, 15.33, K.mat(0x1c1410), false); K.box(10.2, 1.7, 15.15, 13.8, 1.85, 16, TM, false);
        for (let i = 0; i < 5; i++) K.mesh(new T.ConeGeometry(.13, .45 + i % 2 * .25, 5), K.mat(0xffa030, { emissive: 0xd06010 }), 11.4 + i * .3, .4, 15.2);
        K.valgus(12, 3.8, 10, 0xffd8a0, 10, 13); K.valgus(12, .8, 14.6, 0xff8830, 5, 6);
        const kokk = K.inimene({ x: 16.3, z: 7, a: -.8, nimi: 'kokk Virve', pose: 'seisab', jutt: ['rukkileib on tänane, mina mitte', 'põder seinal ei hammusta', 'sööge, või annan krahvi koerale', 'leib enne, viin pärast'], look: { top: 0xe8e4da, hair: 0x5a3a22, age: 52, female: 1 } });
        K.tegu({ id: 'leib', x: 8.4, z: 10, r: 1.4, label: 'Söö rukkileiba', fn: () => { const g = G(); g.fx?.('gulp'); g.say(g.P, K.pick(['krahv teadis asja', 'koorik krõmpsub', 'see leib on relv']), 2.4); if (!o.leib) { o.leib = 1; g.add(80, 'sõid rukkikrahvi leiba'); } } });
        K.tegu({ id: 'viin', x: 16, z: 10, r: 1.4, label: 'Joo rukkiviina', fn: () => { const g = G(); g.fx?.('gulp'); if (g.S) g.S.drunk = Math.min(100, (g.S.drunk || 0) + 12); g.say(g.P, K.pick(['nüüd olen ka krahv', 'põleb nagu peab', 'jahile ma enam ei lähe']), 2.4); if (!o.viin) { o.viin = 1; g.add(60, 'jõid jahisaalis viina'); } } });
        K.tegu({ id: 'tuli', x: 12, z: 14, r: 1.5, label: 'Soojenda käsi', fn: () => { const g = G(); g.say(g.P, K.pick(['soe, lõpuks', 'kulm kõrbes', 'siia jääkski']), 2.2); g.hiljem?.(2.3, () => g.say(kokk, 'puid too ise', 2)); if (!o.tuli) { o.tuli = 1; g.add(20, 'soojendasid kamina ees'); } } });
      } },
      raamat: { h: 6, valgus: { taevas: 0xf4ecd8, maa: 0x3a2a22 }, tee(K) {
        pildid(K); const o = K.o, G = () => K.G, PU = K.mat(0x4a2c1a);
        tuba(K, -18, 4, -6, 16, 4.8, { sein: 0x7a3a34 });
        K.uks(-6.1, 11, -H2, { to: 'fuajee', label: 'Mine fuajeesse', w: 1.4 });
        for (const x of [-16, -13.4, -10.8, -8.2]) { K.box(x - 1.15, 0, 4, x + 1.15, 3, 4.35, PU); for (let j = 0; j < 4; j++) for (let k = 0; k < 9; k++) K.box(x - 1.05 + k * .235, .25 + j * .7, 4.33, x - .87 + k * .235, .68 + j * .7 + (k * 7 + j) % 3 * .08, 4.39, K.mat([0x2a4a3a, 0x8a2a22, 0x2a3458, 0xc0a060][(k + j * 3) % 4]), false); }
        K.mesh(K.cyl(.65, .65, 3.4, 14), K.mat(0x1e4a96), -17.1, 1.7, 14.9); for (const y of [.15, 1.2, 2.3, 3.4]) K.mesh(K.cyl(.72, .72, .14, 14), K.mat(0xe8e8f0), -17.1, y, 14.9); K.mesh(new T.ConeGeometry(.6, .5, 14), K.mat(0x1e4a96), -17.1, 3.7, 14.9); K.ring(-17.1, 14.9, .75, 0, 3.4);
        K.box(-15.2, .7, 8.6, -12.2, .86, 10.2, PU); K.box(-15.08, .86, 8.72, -12.32, .88, 10.08, K.mat(0x1e6a40), false); for (const x of [-15, -12.4]) for (const z of [8.8, 10]) K.box(x - .08, 0, z - .08, x + .08, .7, z + .08, PU, false);
        for (let i = 0; i < 7; i++) K.mesh(K.sph(.045, 8, 6), K.mat([0xf4f1e6, 0xc02020, 0xe0b020, 0x1c1c20][i % 4]), -14.6 + i * .33, .925, 9 + (i * 5 % 7) * .13);
        K.box(-10.4, 0, 14.6, -8.4, .9, 15.4, PU); K.box(-10.35, .9, 14.65, -8.45, .93, 15.35, K.mat(0xc8d8d8), false); for (let i = 0; i < 12; i++) { const m = K.mesh(K.cyl(.012, .012, .55, 4), K.mat(0xd8b850), -10.1 + i * .14, .95, 15); m.rotation.x = H2 - .1; }
        for (const z of [6.8, 12.8]) { kaaraken(K, -17.95, 2.7, z, H2); }
        K.asi('tugitool', -8.6, 7, -.5); K.iste(-8.6, 7, -.5, { h: .44 }); K.asi('tugitool', -16.4, 12.6, 2.4); K.iste(-16.4, 12.6, 2.4, { h: .44 });
        K.valgus(-12, 3.9, 10, 0xffe0b0, 10, 13); K.valgus(-16.4, 2, 14, 0xffb060, 3, 5);
        const hoidja = K.inimene({ x: -9.4, z: 9.6, a: -1.4, nimi: 'proua Lehte', pose: 'seisab', jutt: ['tasa. raamatud magavad', 'krahv aretas rukist, mitte sind', 'piljardikepp pole mõõk', 'ahi on koobaltsinine, mitte puutuda', 'rukis läks isegi maailmanäitusele'], look: { top: 0x3a4a5a, hair: 0xb0a898, glasses: 1, age: 64, female: 1 } });
        K.tegu({ id: 'raamat', x: -12, z: 5.6, r: 2, label: 'Loe raamatut', fn: () => { const g = G(), n = o.raamat = (o.raamat || 0) + 1; g.say(g.P, ['"Rukki hingeelu"', '"Sada viisi oodata"', 'keegi on vahele kuivatanud vorsti'][(n - 1) % 3], 2.6); if (n == 3) g.add(50, 'lugesid terve kolm pealkirja'); } });
        K.tegu({ id: 'piljard', x: -13.7, z: 11, r: 1.5, label: 'Löö piljardit', fn: () => { const g = G(), n = o.loog = (o.loog || 0) + 1; g.varu?.helid?.mangi('klirin', g.P.p.x, g.P.p.z, .5); g.say(g.P, K.pick(['AUKU', 'mööda, laud on viltu', 'must läks sisse. kurat']), 2.2); if (n == 3) g.add(40, 'mängisid krahvi piljardit'); } });
        K.tegu({ id: 'ahi', x: -16, z: 14.4, r: 1.4, label: 'Toeta selg ahju vastu', fn: () => { const g = G(); g.say(g.P, K.pick(['selg ütleb aitäh', 'ahi on külm. suvi ju', 'ilusad plaadid']), 2.4); if (!o.ahi) { o.ahi = 1; g.add(20, 'toetasid lossi ahju'); } } });
        K.tegu({ id: 'vitriin', x: -9.4, z: 13.6, r: 1.4, label: 'Uuri rukkivitriini', fn: () => { const g = G(); g.say(g.P, 'pead on pikemad kui mul', 2.4); g.hiljem?.(2.5, () => g.say(hoidja, K.pick(['see on kuulus sort', 'krahv töötas, mitte ei vahtinud']), 2.4)); if (!o.sort) { o.sort = 1; g.add(40, 'uurisid rukkisorti'); } } });
      } },
      torn: { valis: true, auk: false, tee(K) {
        const o = K.o, G = () => K.G, y = TY + .32;
        K.pind(-3.4, 16.4, 3, 22.4, y); K.box(-3.4, y - .06, 16.4, 3, y - .01, 22.4, K.mat(0x6a6460), false);
        for (const [a, b, c, d] of [[-3.5, 16.3, 3.1, 16.55], [-3.5, 22.25, 3.1, 22.5], [-3.5, 16.3, -3.25, 22.5], [2.85, 16.3, 3.1, 22.5]]) K.takista(a, y - 1, b, c, y + 1.6, d);
        K.uks(1.9, 16.7, 0, { to: 'fuajee', label: 'Mine trepist alla', w: 1, y }); pildid(K); for (const [a, b, c, d] of [[-3.5, 16.3, 3.1, 16.5], [-3.5, 22.3, 3.1, 22.5], [-3.5, 16.5, -3.3, 22.3], [2.9, 16.5, 3.1, 22.3]]) { K.box(a, y - .4, b, c, y + .6, d, K.mat(0x96402c), false); const n = Math.round(Math.max(c - a, d - b) / 1.2); for (let i = 0; i < n; i++) { const xs = c - a > d - b, p = (i + .2) / n, q = (i + .7) / n; K.box(xs ? a + (c - a) * p : a, y + .6, xs ? b : b + (d - b) * p, xs ? a + (c - a) * q : c, y + 1.1, xs ? d : b + (d - b) * q, K.mat(0x96402c), false); K.box(xs ? a + (c - a) * p : a, y + 1.1, xs ? b : b + (d - b) * p, xs ? a + (c - a) * q : c, y + 1.18, xs ? d : b + (d - b) * q, K.mat(VA), false); } }
        K.mesh(K.cyl(.05, .05, 3.4, 6), K.mat(0xd8d8d8), -.2, y + 1.7, 19.4); const lipp = K.lahti(K.mesh(new T.BoxGeometry(1.4, .8, .04), K.mat(0xd8b040), .55, y + 2.9, 19.4)); K.tick((dt, t) => { lipp.rotation.y = Math.sin(t * 1.3) * .25; }); K.ring(-.2, 19.4, .15, y, y + 3);
        K.tegu({ id: 'vaata', x: -.2, z: 21.4, y, r: 1.5, label: 'Vaata alla', fn: () => { const g = G(); g.say(g.P, K.pick(['rukis, park, järv, rukis', 'opel paistab nagu leib', 'pea käib ringi']), 2.6); if (!o.torn) { o.torn = 1; g.add(120, 'ronisid lossi torni'); } } });
        K.tegu({ id: 'hyyd', x: -2.4, z: 19.4, y, r: 1.3, label: 'Hõika krahviks', fn: () => { const g = G(); g.cheer?.(g.P); g.say(g.P, K.pick(['MINA OLEN KRAHV', 'KÕIK SEE ON MINU', 'TOOGE MULLE LEIBA']), 2.4); if (!o.krahviks) { o.krahviks = 1; g.add(50, 'kuulutasid end krahviks'); } } });
      } }
    }, tapp: []
  });
}
