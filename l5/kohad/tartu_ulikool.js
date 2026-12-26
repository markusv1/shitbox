// Tartu Ülikooli peahoone (1809): cream classical house on Ülikooli street with six white columns and a pediment, inside a vestibule, the white colonnaded assembly hall and the student lock-up in the attic with drawings on the walls. Frame: the front of the portico, +z to the street, +x north.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const SE = 0xf2e2b6, AL = 0xdccaa0, VA = 0xf5f2e9, KA = 0x8d5446, TU = 0x4a2c1c, KU = 0xc9a03a;
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    return {
      kolm, nel,
      kast(m, x0, y0, z0, x1, y1, z1) { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      toru(m, x, y, z, r0, r1, h, n = 8, a0 = 0) { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } },
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } }
    };
  };
  const cell = (x, y, w, h, e = 1) => { const a = (x + e) / 512, b = (x + w - e) / 512, c = 1 - (y + h - e) / 512, d = 1 - (y + e) / 512; return [[a, c], [b, c], [b, d], [a, d]]; };
  const C = { aken: cell(0, 0, 80, 144), uks: cell(80, 0, 96, 160), kiri: cell(0, 160, 512, 40), sein: [0, 1, 2, 3].map(i => cell(i * 128, 208, 128, 128, 3)), joon: [0, 1, 2, 3].map(i => cell(i * 128, 336, 128, 96, 3)), silt: cell(0, 440, 384, 40), raam: cell(180, 0, 120, 150), taevas: cell(304, 0, 80, 144) };
  let MA;
  const pildid = K => {
    if (MA) return; let s = 11; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    MA = K.tex(512, 512, g => {
      const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, t = (x, y, w, q, z, c, f = 'Georgia,serif') => { g.fillStyle = c; g.font = `bold ${z}px ${f}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, x, y, w); };
      const joon = (c, w, ...p) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); p.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.stroke(); }, ring = (c, w, x, y, q) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.arc(x, y, q, 0, 7); g.stroke(); };
      F('#fff', 0, 0, 512, 512);
      const aken = (X, sky) => { F('#f5f2e9', X, 0, 80, 144); const q = g.createLinearGradient(X, 0, X + 80, 144); q.addColorStop(0, sky ? '#bcd4ea' : '#93a9bb'); q.addColorStop(.55, sky ? '#8fb4d8' : '#3c4e60'); q.addColorStop(1, sky ? '#d8e4ee' : '#6a8094'); F(q, X + 6, 6, 68, 132); F('#f5f2e9', X + 38, 6, 4, 132); for (const y of [40, 74, 108]) F('#f5f2e9', X + 6, y, 68, 4); };
      aken(0); aken(304, 1);
      F('#f5f2e9', 80, 0, 96, 160); F('#5b3a24', 85, 5, 86, 155); F('#3b2414', 127, 5, 2, 155); for (const x of [92, 134]) for (const [y, h] of [[14, 52], [74, 30], [112, 40]]) { F('#3b2414', x, y, 30, h); F('#6e492e', x + 4, y + 4, 22, h - 8); } F('#d8b050', 120, 86, 5, 8); F('#d8b050', 131, 86, 5, 8);
      F('#c9a03a', 180, 0, 120, 150); F('#8a6a20', 188, 8, 104, 134); F('#24342c', 194, 14, 92, 122); g.fillStyle = '#a07a50'; g.beginPath(); g.ellipse(240, 88, 30, 40, 0, 0, 7); g.fill(); for (const x of [228, 252]) { g.fillStyle = '#f4ecd8'; g.beginPath(); g.arc(x, 68, 13, 0, 7); g.fill(); g.fillStyle = '#1a1410'; g.beginPath(); g.arc(x, 68, 5, 0, 7); g.fill(); } g.fillStyle = '#d8a030'; g.beginPath(); g.moveTo(234, 80); g.lineTo(246, 80); g.lineTo(240, 92); g.fill(); F('#151515', 216, 40, 48, 8); joon('#d8b050', 2, [262, 44], [270, 62]);
      F('#e9dcbb', 0, 160, 512, 40); t(256, 182, 490, 'UNIVERSITAS TARTUENSIS', 30, '#6a5220');
      for (let k = 0; k < 4; k++) { const X = k * 128; F('#d8cfbc', X, 208, 128, 128); for (let i = 0; i < 90; i++) F('rgba(90,70,40,.08)', X + r() * 120, 208 + r() * 120, 6, 6); for (let i = 0; i < 4; i++) joon('#5a5248', 2, [X + 12 + i * 7, 312], [X + 14 + i * 7, 328]); joon('#5a5248', 2, [X + 8, 325], [X + 42, 315]); }
      const K0 = '#2a2420';
      ring(K0, 3, 46, 252, 20); joon(K0, 3, [38, 246], [42, 248]); joon(K0, 3, [52, 248], [56, 246]); ring(K0, 2, 46, 266, 6); t(72, 224, 110, 'ISTUN 3 PÄEVA', 15, K0, 'cursive'); t(78, 292, 90, 'süüdi pole', 14, '#7a2a24', 'cursive');
      joon(K0, 3, [170, 240], [170, 300], [214, 300], [214, 240], [170, 240]); ring(K0, 3, 220, 266, 12); for (const x of [180, 194, 206]) ring(K0, 2, x, 236, 8); t(192, 220, 110, 'ÕLU = TEADUS', 16, '#7a2a24', 'cursive'); t(192, 318, 110, 'laulis öösel', 15, K0, 'cursive');
      ring(K0, 3, 320, 244, 14); joon(K0, 3, [320, 258], [320, 294], [306, 320]); joon(K0, 3, [320, 294], [336, 318]); joon(K0, 3, [296, 262], [320, 272], [346, 252]); joon(K0, 3, [304, 226], [336, 226], [332, 214], [308, 214], [304, 226]); t(320, 330, 100, 'professor', 12, K0, 'cursive'); t(356, 290, 50, '1823', 14, K0, 'cursive');
      t(448, 232, 110, 'EMA, SAADA RAHA', 14, K0, 'cursive'); joon('#7a2a24', 3, [448, 290], [430, 268], [436, 256], [448, 266], [460, 256], [466, 268], [448, 290]); joon(K0, 2, [420, 300], [476, 258]); t(448, 316, 110, 'eksam kukkus läbi', 13, K0, 'cursive');
      for (let k = 0; k < 4; k++) { const X = k * 128; F('#d8cfbc', X, 336, 128, 96); }
      ring('#1a3a7a', 3, 40, 378, 16); joon('#1a3a7a', 3, [34, 374], [36, 374]); joon('#1a3a7a', 3, [45, 374], [47, 374]); joon('#1a3a7a', 3, [32, 385], [40, 390], [48, 385]); t(82, 372, 70, 'siin', 20, '#1a3a7a', 'cursive'); t(70, 412, 110, 'olin mina', 18, '#1a3a7a', 'cursive');
      joon('#1a3a7a', 3, [150, 395], [150, 372], [222, 372], [236, 395], [150, 395]); ring('#1a3a7a', 3, 165, 398, 9); ring('#1a3a7a', 3, 218, 398, 9); t(192, 420, 100, 'OPEL ELAB', 17, '#1a3a7a', 'cursive'); t(192, 352, 100, 'puks-puks', 13, '#1a3a7a', 'cursive');
      ring('#1a3a7a', 3, 320, 386, 26); joon('#1a3a7a', 3, [296, 370], [284, 350], [308, 362]); joon('#1a3a7a', 3, [344, 370], [356, 350], [332, 362]); ring('#1a3a7a', 2, 311, 380, 4); ring('#1a3a7a', 2, 329, 380, 4); joon('#1a3a7a', 3, [310, 398], [330, 398]); t(320, 422, 110, 'pedell', 15, '#1a3a7a', 'cursive');
      t(448, 368, 110, '5 + 5 =', 22, '#1a3a7a', 'cursive'); t(448, 402, 110, 'ÕLU', 30, '#7a2a24', 'cursive');
      F('#f5f2e9', 0, 440, 384, 40); t(192, 461, 370, 'ÜLIKOOLI 18', 24, '#6a5220');
    });
    MA.emissive = new T.Color(0xffffff); MA.emissiveMap = MA.map; MA.emissiveIntensity = .08;
  };
  const RING = [[22.6, -58.1], [22.6, -64.6], [39.8, -64.3], [39.7, -30.7], [35.6, -30.7], [35.5, -24.9], [36.7, -24.8], [36.5, -2.9], [11.7, -3], [11.7, 0], [-11.7, 0], [-11.7, -3], [-36.2, -3.2], [-35.9, -24.5], [-34.9, -24.5], [-34.8, -30.1], [-39.3, -30.3], [-38.9, -64], [-22.6, -63.9], [-22.7, -62.2], [-20.7, -62.3], [-20.8, -59], [-22.6, -58.8], [-23.1, -27.6], [-29.5, -27.5], [-29.6, -24.5], [-12.3, -24.2], [-12.4, -26.5], [11.6, -26.5], [11.6, -25.1], [22.5, -24.9], [22.6, -55.6], [21.3, -55.7], [21.3, -58.2]];
  const pealt = RING.filter((p, i) => !(i == 9 || i == 10));
  const aken = (P, x, y, z, a, w, h, u = C.aken) => { const c = Math.cos(a), s = Math.sin(a), q = (i, j, d) => [x + i * c + d * s, y + j, z - i * s + d * c]; P.nel(VA, q(-w / 2 - .16, -.14, .03), q(w / 2 + .16, -.14, .03), q(w / 2 + .16, h + .14, .03), q(-w / 2 - .16, h + .14, .03)); P.nel(MA, q(-w / 2, 0, .06), q(w / 2, 0, .06), q(w / 2, h, .06), q(-w / 2, h, .06), u); P.kast(VA, ...(Math.abs(s) < .5 ? [x - w / 2 - .25, y + h + .2, z - .02 + Math.min(0, c * .2), x + w / 2 + .25, y + h + .36, z + .02 + Math.max(0, c * .2)] : [x - .02 + Math.min(0, s * .2), y + h + .2, z - w / 2 - .25, x + .02 + Math.max(0, s * .2), y + h + .36, z + w / 2 + .25])); };
  const kere = P => {
    const n = pealt.length;
    for (let i = 0; i < n; i++) {
      const [bx, bz] = pealt[i], [ax, az] = pealt[(i + 1) % n], dx = bx - ax, dz = bz - az, L = Math.hypot(dx, dz); if (L < .05) continue;
      const a = Math.atan2(-dz, dx), nx = Math.sin(a), nz = Math.cos(a), o = (y, d) => [[ax + nx * d, y, az + nz * d], [bx + nx * d, y, bz + nz * d]];
      const riba = (m, y0, y1, d) => { const [p, q] = o(y0, d), [r, s] = o(y1, d); P.nel(m, p, q, s, r); };
      riba(AL, -4, 4.6, 0); riba(SE, 4.6, 14.4, 0); riba(VA, 4.5, 4.9, .12); riba(VA, 14.2, 15, .2); riba(0x8c8478, -4, .7, .08);
      for (const y of [1.6, 2.5, 3.4]) riba(0xb7a988, y, y + .06, .02);
      const k = Math.floor((L - .8) / 3.1); if (L > 3) for (let j = 0; j < k; j++) { const t = (j + .5) / k, x = ax + dx * t, z = az + dz * t; if (Math.abs(z + 3) < .5 && Math.abs(x) < 11.8) continue; aken(P, x, 1.4, z, a, 1.15, 2.1); aken(P, x, 6, z, a, 1.35, 3.2); aken(P, x, 10.9, z, a, 1.25, 2.3); }
    }
    const katus = (x0, z0, x1, z1, h) => { const d = Math.min(x1 - x0, z1 - z0) / 2, X = x1 - x0 > z1 - z0, r0 = X ? [x0 + d, 15 + h, (z0 + z1) / 2] : [(x0 + x1) / 2, 15 + h, z0 + d], r1 = X ? [x1 - d, 15 + h, (z0 + z1) / 2] : [(x0 + x1) / 2, 15 + h, z1 - d], a = [x0, 15, z1], b = [x1, 15, z1], c = [x1, 15, z0], e = [x0, 15, z0]; if (X) { P.nel(KA, a, b, r1, r0); P.nel(KA, c, e, r0, r1); P.kolm(KA, b, c, r1); P.kolm(KA, e, a, r0); } else { P.kolm(KA, a, b, r1); P.kolm(KA, c, e, r0); P.nel(KA, b, c, r0, r1); P.nel(KA, e, a, r1, r0); } };
    katus(-36.6, -27, 37, -2.6, 6.5); katus(-39.7, -64.4, -22, -24, 5); katus(21, -65, 40.2, -24, 5);
    for (const x of [-27, -14, 14, 27]) { P.kast(SE, x - .5, 17, -16, x + .5, 22.3, -14.8); P.kast(VA, x - .65, 22.3, -16.15, x + .65, 22.55, -14.65); }
    P.kast(0xa89f90, -12.2, -3, -3, 12.2, .4, .2); P.kast(0x9a9184, -12.6, -3, -3, 12.6, .2, .65);
    for (const x of [-10.7, -6.5, -2.4, 2.4, 6.5, 10.7]) { P.kast(VA, x - 1, .4, -1.35, x + 1, .7, .12); P.toru(VA, x, .7, -.65, .8, .66, 10.7, 12); P.toru(VA, x, 11.4, -.65, .68, .95, .4, 12); P.kast(VA, x - .95, 11.8, -1.6, x + .95, 12.2, .15); }
    P.kast(VA, -11.9, 12.2, -3, 11.9, 12.7, .2); P.kast(SE, -11.7, 12.7, -3, 11.7, 14.3, 0); P.nel(MA, [-9.5, 12.85, .03], [9.5, 12.85, .03], [9.5, 14.2, .03], [-9.5, 14.2, .03], C.kiri); P.kast(VA, -12.3, 14.3, -3, 12.3, 14.9, .55);
    P.kolm(SE, [-11.6, 14.9, .05], [11.6, 14.9, .05], [0, 19.2, .05]); P.kolm(AL, [-8.6, 15.35, .08], [8.6, 15.35, .08], [0, 18.55, .08]);
    for (const s of [-1, 1]) { const a = [s * 12.3, 14.9, .55], b = [0, 19.5, .55], c = [0, 20.1, .55], d = [s * 12.3, 15.45, .55]; s < 0 ? P.nel(VA, a, b, c, d) : P.nel(VA, b, a, d, c); s < 0 ? P.nel(KA, d, c, [0, 20.1, -12], [s * 12.3, 15.45, -12]) : P.nel(KA, c, d, [s * 12.3, 15.45, -12], [0, 20.1, -12]); }
    for (const x of [-4.4, 0, 4.4]) P.nel(MA, [x - 1.2, .4, -2.93], [x + 1.2, .4, -2.93], [x + 1.2, 4.2, -2.93], [x - 1.2, 4.2, -2.93], C.uks);
    for (const x of [-8.6, 8.6]) aken(P, x, 1.2, -3, 0, 1.3, 2.8);
    for (const x of [-8.6, -4.4, 0, 4.4, 8.6]) { aken(P, x, 6, -3, 0, 1.4, 3.3); aken(P, x, 10.4, -3, 0, 1.3, 1.6); }
  };
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8), hiljem = (K, s, f) => K.G?.hiljem?.(s, f);
  const tuba = (K, P, x0, z0, x1, z1, h, sm, pm, lm) => {
    P.nel(pm, [x0, 0, z1], [x1, 0, z1], [x1, 0, z0], [x0, 0, z0]); if (lm) P.nel(lm, [x0, h, z0], [x1, h, z0], [x1, h, z1], [x0, h, z1]);
    P.nel(sm, [x0, 0, z0], [x1, 0, z0], [x1, h, z0], [x0, h, z0]); P.nel(sm, [x1, 0, z1], [x0, 0, z1], [x0, h, z1], [x1, h, z1]); P.nel(sm, [x0, 0, z1], [x0, 0, z0], [x0, h, z0], [x0, h, z1]); P.nel(sm, [x1, 0, z0], [x1, 0, z1], [x1, h, z1], [x1, h, z0]);
    K.pind(x0, z0, x1, z1, 0); K.takista(x0 - .4, 0, z0 - .4, x1 + .4, h, z0); K.takista(x0 - .4, 0, z1, x1 + .4, h, z1 + .4); K.takista(x0 - .4, 0, z0, x0, h, z1); K.takista(x1, 0, z0, x1 + .4, h, z1);
  };
  const uks = (P, x, z, a, w = 2.2, h = 3.4) => { const c = Math.cos(a), s = Math.sin(a), q = (i, j) => [x + i * c + .03 * s, j, z - i * s + .03 * c]; P.nel(MA, q(-w / 2, 0), q(w / 2, 0), q(w / 2, h), q(-w / 2, h), C.uks); };

  Koht({
    id: 'tartu_ulikool', nimi: 'Tartu Ülikool', x: 117084.2, z: 113593.1, a: 1.763, r: 75, kaugus: 600, etak: [718647], takso: [117099, 113594, .18],
    valis(K) {
      pildid(K); const P = Pliiats(K); kere(P); P.lopp();
      for (let i = 0; i < pealt.length; i++) { const [ax, az] = pealt[i], [bx, bz] = pealt[(i + 1) % pealt.length], L = Math.hypot(bx - ax, bz - az), a = Math.atan2(-(bz - az), bx - ax); if (L > .05) K.kastR((ax + bx) / 2 + Math.sin(a) * .25, (az + bz) / 2 + Math.cos(a) * .25, a, L / 2, .25, -4, 14, null); }
      K.pind(-12.6, -3, 12.6, .65, .2); K.pind(-12.2, -3, 12.2, .2, .4);
      for (const x of [-10.7, -6.5, -2.4, 2.4, 6.5, 10.7]) K.ring(x, -.65, .78, -1, 12);
      for (const x of [0, -4.4, 4.4]) K.uks(x, -2.7, 0, { to: 'fuajee', label: 'Astu ülikooli', w: 2.4, y: .4 });
      const tudeng = K.inimene({ x: 8, z: 3.2, a: -.6, nimi: 'igavene tudeng', pose: 'seisab', jutt: ['üheteistkümnes aasta, peaaegu lõpp', 'loeng algas, ma ootan järgmist', 'sammaste vahelt leiab alati sõbra', 'kuus sammast, ma kontrollin igal hommikul', 'kartser on üleval, soovitan'], look: { top: 0x2f4a3a, hair: 0x5a3a20, age: 33 } });
      K.tegu({ id: 'sambad', x: -8, z: 3.5, r: 2.2, label: 'Loe sambaid', fn: () => { const n = K.o.sambad = (K.o.sambad || 0) + 1; K.G.say(K.G.P, ['kuus tükki', 'ikka kuus', 'kui näed kaksteist, mine koju'][Math.min(2, n - 1)], 2.2); if (n == 3) { K.G.say(tudeng, 'minu rekord on üheksa', 2.4); K.G.add(30, 'lugesid sambad üle'); } } });
    },
    sees: {
      fuajee: { h: 6, valgus: { taevas: 0xfff4de, maa: 0x9a8a70 }, tee(K) {
        pildid(K); const P = Pliiats(K), G = () => K.G;
        tuba(K, P, -8, -18, 8, -3, 6, K.mat(0xe8ddc0, { emissive: 0x26221a }), 0xb9b0a0, 0xf0ebdc);
        for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) if ((i + j) % 2) P.nel(0x6e665c, [-8 + i * 2, .008, -3 - j * 1.875], [-6 + i * 2, .008, -3 - j * 1.875], [-6 + i * 2, .008, -4.875 - j * 1.875], [-8 + i * 2, .008, -4.875 - j * 1.875]);
        for (const s of [-1, 1]) for (const z of [-7, -13.5]) { P.toru(VA, s * 4.6, 0, z, .38, .3, 5.6, 10); P.toru(VA, s * 4.6, 5.6, z, .3, .55, .4, 10); K.ring(s * 4.6, z, .45, 0, 6); }
        uks(P, 0, -3, PI, 2.4, 3.6); uks(P, 0, -18, 0, 2.6, 4); uks(P, -8, -10.5, H2, 1.6, 2.8);
        for (const z of [-6, -15]) aken(P, 8, 1.6, z, -H2, 1.5, 3, C.taevas);
        K.uks(0, -3.3, PI, { to: null, label: 'Mine välja', w: 2.4 });
        K.uks(0, -17.7, 0, { to: 'aula', label: 'Astu aulasse', w: 2.6 });
        K.uks(-7.7, -10.5, H2, { to: 'kartser', label: 'Mine pööningule', w: 1.8 });
        P.nel(MA, [-2, 4.3, -17.96], [2, 4.3, -17.96], [2, 4.75, -17.96], [-2, 4.75, -17.96], C.silt);
        P.kast(TU, 4.6, 0, -5.6, 7, 1.05, -4.7); P.kast(KU, 5.2, 1.05, -5.25, 5.45, 1.2, -5); K.takista(4.6, 0, -5.6, 7, 1.1, -4.7);
        for (let i = 0; i < 6; i++) { P.kast(0x3a3a3a, -7.98, 1.7, -13 - i * .6, -7.85, 1.76, -12.9 - i * .6); if (i % 2 == 0) P.kast([0x4a5a3a, 0x7a3a30, 0x2a3a5a][i / 2], -7.9, .7, -13.2 - i * .6, -7.65, 1.7, -12.75 - i * .6); }
        K.asi('rongipink', 6.8, -10.5, -H2, {}); K.iste(6.8, -10.5, -H2, { h: .45 });
        P.toru(KU, 0, 4.9, -10.5, .1, .6, .35, 8); P.toru(0xfff2c8, 0, 4.7, -10.5, .28, .1, .2, 8);
        const vaht = K.inimene({ x: 5.8, z: -6.3, a: 0, nimi: 'valvetädi Silvi', pose: 'seisab', jutt: ['aula on otse, ära karju', 'kartser on pööningul, pea ettevaatust', 'jope võib nagisse jätta', 'eksamile hilja, jälle', 'kella ei ole, aga hilja on'], look: { top: 0x5a3a4a, hair: 0xb8b0a8, glasses: 1, female: 1, age: 63 } });
        K.tegu({ id: 'kelluke', x: 5.3, z: -4.2, r: 1.4, label: 'Helista kellukest', fn: () => { heli(K, 'klirin'); G().say(vaht, K.pick(['ma olen siinsamas', 'veel korra ja lähed kartserisse', 'kuulen küll']), 2.4); } });
        K.tegu({ id: 'jope', x: -7, z: -14.5, r: 1.6, label: 'Kobi taskuid', fn: () => { if (K.o.jope) return G().say(G().P, 'taskud on juba tühjad', 2); K.o.jope = 1; G().fx?.('pick'); G().say(G().P, 'euro ja spikker', 2.2); G().eur += 1; G().add(30, 'leidsid võõra spikri'); } });
        P.lopp(); K.valgus(0, 5, -10.5, 0xffe8c0, 10, 20); K.valgus(0, 4, -16, 0xffe2b0, 5, 12);
      } },
      aula: { h: 11.5, valgus: { taevas: 0xfffaf0, maa: 0x9a8c74 }, tee(K) {
        pildid(K); MA.emissiveIntensity = .4; const P = Pliiats(K), G = () => K.G;
        tuba(K, P, -10, -34, 10, -8, 11.2, K.mat(0xf1e6c8, { emissive: 0x2c281e }), 0xa9825a, 0xf8f5ea);
        for (let i = 0; i < 10; i++) P.nel(0x96704a, [-10 + i * 2, .008, -8], [-9 + i * 2, .008, -8], [-9 + i * 2, .008, -34], [-10 + i * 2, .008, -34]);
        for (const s of [-1, 1]) { for (let i = 0; i < 6; i++) { const z = -10.5 - i * 4.4; P.toru(VA, s * 7, 0, z, .34, .28, 4.2, 10); P.toru(KU, s * 7, 4.2, z, .28, .48, .35, 10); K.ring(s * 7, z, .42, 0, 5); P.toru(VA, s * 7, 5.9, z, .24, .2, 4.6, 8); P.toru(KU, s * 7, 10.5, z, .2, .38, .3, 8); } P.kast(VA, Math.min(s * 6.6, s * 10), 4.55, -34, Math.max(s * 6.6, s * 10), 5, -8); P.kast(VA, s * 6.65 - .06, 5.75, -34, s * 6.65 + .06, 5.9, -8); for (let i = 0; i < 40; i++) P.kast(VA, s * 6.65 - .05, 5, -8.4 - i * .65, s * 6.65 + .05, 5.75, -8.28 - i * .65); P.kast(VA, s * 9.7 - .3, 10.8, -34, s * 9.7 + .3, 11.2, -8); }
        for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const z = -12 - i * 6; aken(P, s * 9.98, 1, z, -s * H2, 1.5, 2.8, C.taevas); aken(P, s * 9.98, 6.4, z, -s * H2, 1.5, 3, C.taevas); }
        for (const x of [-3, 3]) for (const z of [-14, -20, -26]) P.kast(VA, x - .08, 11.08, z - 2, x + .08, 11.19, z + 2);
        uks(P, 0, -8, PI, 2.8, 4); K.uks(0, -8.3, PI, { to: 'fuajee', label: 'Mine fuajeesse', w: 2.6 });
        P.kast(0x8f2e2c, -5, 0, -34, 5, .35, -29.6); K.pind(-5, -34, 5, -29.6, .35); K.pind(-2, -29.6, 2, -29, .18); P.kast(0x8f2e2c, -2, 0, -29.6, 2, .18, -29);
        P.nel(MA, [-1.5, 3.2, -33.96], [1.5, 3.2, -33.96], [1.5, 6.9, -33.96], [-1.5, 6.9, -33.96], C.raam);
        for (const x of [-4.2, -2.6, 2.6, 4.2]) { P.kast(VA, x - .3, .35, -33.99, x + .3, 8.4, -33.8); P.kast(KU, x - .4, 8.4, -33.99, x + .4, 8.8, -33.7); } P.kast(VA, -4.8, 8.8, -33.99, 4.8, 9.5, -33.65); P.kolm(VA, [-4.8, 9.5, -33.8], [4.8, 9.5, -33.8], [0, 10.8, -33.8]);
        P.kast(TU, -.55, .35, -31, .55, 1.45, -30.5); P.kast(KU, -.45, 1.45, -30.95, .45, 1.5, -30.55); K.takista(-.55, .35, -31, .55, 1.5, -30.5);
        const tool = []; for (let i = 0; i < 8; i++) for (const x of [-5, -4, -3, -2, 2, 3, 4, 5]) tool.push([x, -13 - i * 1.9, PI]); K.kobar('tool', tool, { col: 0x8a2a30 });
        for (const [x, z] of [[2, -13], [-2, -18.7], [3, -24.4], [-4, -22.5]]) K.iste(x, z, PI, { h: .46 });
        P.kast(0x151518, -8.6, .75, -32.6, -6.4, 1.05, -30.8); P.kast(0x151518, -8.4, 0, -32.4, -8.25, .75, -32.25); P.kast(0x151518, -6.75, 0, -32.4, -6.6, .75, -32.25); P.kast(0x151518, -7.6, 0, -31, -7.4, .75, -30.85); P.kast(0xf4f1e8, -8.4, .82, -30.8, -6.6, .9, -30.55); K.takista(-8.7, 0, -32.7, -6.3, 1.2, -30.5);
        for (const z of [-15, -25]) { P.toru(0x8a6a2a, 0, 9, z, .03, .03, 2.2, 4); P.toru(KU, 0, 8.3, z, .1, .4, .7, 8); for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2, x = Math.sin(a) * 1.1, Z = z + Math.cos(a) * 1.1; P.toru(KU, x / 2, 8.6, (Z + z) / 2, .04, .04, .05, 4); P.toru(KU, x, 8.55, Z, .05, .14, .1, 6); P.toru(0xfff2c8, x, 8.65, Z, .05, .02, .34, 5); } }
        const rektor = K.inimene({ x: 3.4, z: -30.6, y: .35, a: -.25, nimi: 'pedell Aksel', pose: 'seisab', jutt: ['aulas räägitakse vaikselt ja pikalt', 'see öökull on kõik eksamid näinud', 'rõdule ei roni, me teame teid', 'klaverit tohib, kui oskad', 'siin antakse diplomeid. teile mitte veel'], look: { top: 0x14141a, hair: 0xb0aaa0, glasses: 1, age: 66 } });
        K.inimene({ x: -3, z: -16.8, a: PI, nimi: 'tudeng Kadri', pose: 'istub', jutt: ['ootan loengut alates sügisest', 'kas sa oled õppejõud v', 'mul on homme kolm eksamit', 'konspekt on sõbra käes, sõber on Püssikeldris'], look: { top: 0x3a5a7a, hair: 0xc08a40, female: 1, age: 21 } });
        K.tegu({ id: 'kone', x: 0, z: -31.6, y: .35, r: 1.9, label: 'Pea kõne', fn: () => { const n = K.o.kone = (K.o.kone || 0) + 1, g = G(); ['austatud kuulajad', 'ma tahan rääkida Opelist', 'aitäh, küsimusi ei ole'].forEach((t, i) => hiljem(K, i * 2.2, () => g.say(g.P, t, 2))); hiljem(K, 6.8, () => { g.fx?.('hit'); g.say(rektor, K.pick(['aplaus üks inimene', 'see oli lühike, väga hea', 'tsitaate oleks võinud olla']), 2.4); if (n == 1) g.add(150, 'pidasid aulas kõne'); }); } });
        K.tegu({ id: 'klaver', x: -7.5, z: -29.9, y: .35, r: 1.6, label: 'Mängi klaverit', fn: () => { const g = G(); for (const s of [0, .9, 1.8]) hiljem(K, s, () => heli(K, 'orel')); hiljem(K, 2.6, () => g.say(rektor, K.pick(['see oli peaaegu hümn', 'klaver on häälest, sina ka', 'veel üks ja kaas läheb kinni']), 2.4)); if (!K.o.klaver) { K.o.klaver = 1; g.add(80, 'mängisid aulas klaverit'); } } });
        K.tegu({ id: 'diplom', x: 3.4, z: -29.6, y: .35, r: 1.4, label: 'Küsi diplomit', fn: () => { const g = G(); g.say(rektor, K.o.kone ? 'kõne eest saad aukirja' : 'enne pea üks kõne', 2.6); if (K.o.kone && !K.o.diplom) { K.o.diplom = 1; g.add(200, 'said aukirja, kirjaveaga'); } } });
        P.lopp(); K.valgus(0, 8, -15, 0xfff0d4, 12, 24); K.valgus(0, 8, -26, 0xfff0d4, 12, 24); K.valgus(0, 6, -32, 0xffe6bc, 6, 12);
      } },
      kartser: { h: 3.6, valgus: { taevas: 0xe8d8b8, maa: 0x6a5a48, jou: 1.5 }, tee(K) {
        pildid(K); MA.emissiveIntensity = .3; const P = Pliiats(K), G = () => K.G, o = K.o;
        tuba(K, P, -3.6, -17, 3.6, -9, 3.6, 0xd8cfbc, 0x6e5238, 0x8a6a48);
        const sein = (i, a, x, z, w = 1.9) => { const c = Math.cos(a), s = Math.sin(a), q = (u, v) => [x + u * c + .02 * s, v, z - u * s + .02 * c]; P.nel(MA, q(-w / 2, .55), q(w / 2, .55), q(w / 2, .55 + w), q(-w / 2, .55 + w), C.sein[i]); };
        sein(0, 0, -2.4, -17); sein(1, 0, -.3, -17); sein(2, 0, 1.9, -17); sein(3, H2, -3.6, -15.6); sein(1, H2, -3.6, -11); sein(0, -H2, 3.6, -15); sein(3, -H2, 3.6, -11); sein(2, PI, 2.2, -9);
        for (const z of [-10.5, -13, -15.5]) { P.kast(TU, -3.6, 3.05, z - .1, 3.6, 3.25, z + .1); for (const s of [-1, 1]) { const a = [s * 3.6, 1.9, z - .09], b = [s * 2.2, 3.6, z - .09], c = [s * 2.45, 3.6, z - .09], d = [s * 3.6, 2.2, z - .09], f = p => [p[0], p[1], z + .09]; s < 0 ? (P.nel(TU, a, b, c, d), P.nel(TU, f(b), f(a), f(d), f(c))) : (P.nel(TU, b, a, d, c), P.nel(TU, f(a), f(b), f(c), f(d))); } }
        uks(P, 0, -9, PI, 1.3, 2.4); K.uks(0, -9.3, PI, { to: 'fuajee', label: 'Mine alla', w: 1.6 });
        aken(P, -3.58, 1.9, -13.2, H2, .8, .8, C.taevas); for (const d of [-.2, 0, .2]) P.kast(0x222226, -3.55, 1.85, -13.2 + d - .02, -3.5, 2.75, -13.2 + d + .02);
        K.asi('nari', 2.5, -15.6, 0, {}); K.asi('laud', -2.3, -15.9, 0, { w: 1.2, d: .7 }); K.asi('taburet', -1.6, -15.1, 0, {}); K.iste(-1.6, -15.1, -H2 * 1.6, { h: .45 });
        P.toru(0x8a5a3a, -2.6, .76, -15.9, .09, .07, .22, 8); P.toru(0xf4eede, -2, .76, -16, .03, .03, .14, 6); P.toru(0xffd060, -2, .9, -16, .03, 0, .09, 5);
        const tudeng = K.inimene({ x: 1.7, z: -12.6, a: -1, nimi: 'kartsertudeng Juhan', pose: 'seisab', jutt: ['kolm päeva laulmise eest', 'raamatut lubati, õlu tõin ise', 'seina peale tohib, keegi ei loe', 'järgmine kord tulen talvel, siis on soe', 'ära ütle pedellile'], look: { top: 0x3a2e24, hair: 0x8a5a2a, age: 20 } });
        const uus = [[-2.2, 1, -9.03, PI], [-3.57, .45, -13.2, H2], [3.57, .9, -13, -H2], [.8, 2.45, -16.97, 0]].map(([x, y, z, a], k) => { const c = Math.cos(a), s = Math.sin(a), q = [[-.6, 0], [.6, 0], [.6, .9], [-.6, .9]].map(([u, v]) => [x + u * c, y + v, z - u * s]), g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([0, 1, 2, 0, 2, 3].flatMap(i => q[i]), 3)); g.setAttribute('uv', new T.Float32BufferAttribute([0, 1, 2, 0, 2, 3].flatMap(i => C.joon[k][i]), 2)); g.computeVertexNormals(); const m = K.mesh(g, MA); K.lahti(m); m.visible = (o.joonised || 0) > k; return m; });
        K.tegu({ id: 'joonista', x: -.2, z: -16, r: 1.3, label: 'Joonista seinale', fn: () => { const g = G(), n = o.joonised || 0; if (n >= 4) return g.say(tudeng, 'sein on täis, rohkem ei mahu', 2.4); o.joonised = n + 1; uus[n].visible = true; heli(K, 'sammud'); g.say(g.P, ['nägu. minu nägu', 'Opel, igaveseks', 'see pidi olema pedell', 'matemaatika'][n], 2.4); if (!n) g.add(100, 'kritseldasid kartseri seina'); } });
        K.tegu({ id: 'loe', x: 1.9, z: -13.6, r: 1.3, label: 'Loe seinu', fn: () => { const n = o.loetud = (o.loetud || 0) + 1; G().say(G().P, ['istun kolm päeva, süüdi pole', 'õlu võrdub teadus', 'ema, saada raha', 'eksam kukkus läbi. eksam, mitte mina'][(n - 1) % 4], 2.6); if (n == 4) G().add(50, 'lugesid terve seina läbi'); } });
        K.tegu({ id: 'olu', x: .9, z: -12, r: 1.4, label: 'Võta tudengi õlu', fn: () => { const g = G(); if (o.olu >= 2) return g.say(tudeng, 'rohkem pole, mine Püssikeldrisse', 2.6); o.olu = (o.olu || 0) + 1; g.take?.('beer'); g.say(tudeng, K.pick(['see oli madratsi all', 'võlg on püha']), 2.4); } });
        K.tegu({ id: 'lukk', x: 0, z: -10.4, r: 1.2, label: 'Lukusta uks', fn: () => { const g = G(); g.fx?.('hit'); g.say(g.P, 'nüüd olen kartseris', 2); hiljem(K, 2.4, () => g.say(tudeng, 'lukk on katki juba sajand', 2.6)); if (!o.lukk) { o.lukk = 1; g.add(60, 'panid ennast ise kinni'); } } });
        P.lopp(); K.valgus(-2, 1.6, -15.6, 0xffc070, 5, 9); K.valgus(0, 3, -11, 0xffe0b0, 4, 9);
      } }
    }, tapp: []
  });
}
