// Keila-Joa loss (1833): a neo-Gothic manor by the waterfall park, flat crenellated roof, pointed windows, two entrance wings to the east, octagonal tower on the south-west corner; inside a hall, the music room, a study, the wine cellar and coffee in the tower. Frame: +z the front (east), +x north.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, S8 = PI / 4;
  const SEIN = 0xdcb892, VALGE = 0xf2ece0, SOKKEL = 0x8f877a, KATUS = 0x5a5f66, MALM = 0x3a3d40, TUME = 0x4a2e1c, KULD = 0xc9a03a, PUNA = 0x8a2f2c, KREEM = 0xeee3c8, ROHE = 0x33503f, TELLIS = 0x9a5a40;
  const H = 10.2, TX = -10.3, TZ = -9.5, TR = 4.1, TH = 16.4, TY = 11.2;
  const OUT = [[15.8, -7.05], [15.75, .8], [14.4, .85], [14.4, 12.05], [7.25, 12.05], [7.3, 9.45], [-4, 9.45], [-4.05, 12.1], [-11.2, 12.1], [-11.2, 1.7], [-14.6, 1.75], [-14.6, -13.8], [-10.15, -13.8], [-10.15, -11.3], [-7.55, -11.3], [-6, -9.8], [-6, -7.05], [7.5, -7.05], [7.5, -12], [14.45, -12], [14.45, -7.05]];
  // pen: triangles by material, one mesh each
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
  const cell = (x, y, w, h) => { const a = (x + 1) / 512, b = (x + w - 1) / 512, c = 1 - (y + h - 1) / 512, d = 1 - (y + 1) / 512; return [[a, c], [b, c], [b, d], [a, d]]; };
  const C = { aken: cell(0, 0, 128, 256), uks: cell(128, 0, 128, 256), maal: [0, 1, 2].map(i => cell(256 + i * 64, 0, 64, 96)), vapp: cell(448, 0, 64, 96), silt: cell(256, 100, 256, 40), raamat: cell(0, 256, 256, 128), kiri: cell(256, 144, 256, 40), vitriin: cell(256, 192, 128, 64) };
  let MA;
  const pildid = K => {
    if (MA) return; let s = 11; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    MA = K.tex(512, 512, g => {
      const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, t = (x, y, w, q, z, c) => { g.fillStyle = c; g.font = `${z}px Georgia,serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, x, y, w); };
      F('#fff', 0, 0, 512, 512);
      // gothic window: coloured square panes round a plain middle
      F('#e8e4da', 0, 0, 128, 256); for (let i = 0; i < 6; i++) for (let j = 0; j < 12; j++) F(i % 5 == 0 || j % 6 == 0 ? ['#b8483a', '#3f74a8', '#d9a53a', '#4f8a52'][(i + j) % 4] : ['#3d5260', '#4a6373', '#587282'][(r() * 3) | 0], 5 + i * 20, 5 + j * 21, 17, 18); F('#e8e4da', 62, 0, 4, 256);
      F('#5a2a20', 128, 0, 128, 256); F('#2c140e', 190, 0, 4, 256); for (const x of [138, 202]) for (const y of [20, 100, 180]) { F('#3e1c14', x, y, 44, 64); g.strokeStyle = '#8a4a36'; g.lineWidth = 3; g.beginPath(); g.moveTo(x + 6, y + 60); g.lineTo(x + 6, y + 24); g.quadraticCurveTo(x + 8, y + 8, x + 22, y + 4); g.quadraticCurveTo(x + 36, y + 8, x + 38, y + 24); g.lineTo(x + 38, y + 60); g.stroke(); } F('#d8b050', 180, 128, 6, 12); F('#d8b050', 198, 128, 6, 12);
      for (let i = 0; i < 3; i++) { const X = 256 + i * 64; F('#b08a3a', X, 0, 64, 96); F(['#2a2a38', '#34402e', '#402a2a'][i], X + 6, 6, 52, 84); F(['#1c2a4a', '#1a1a1a', '#5a1c24'][i], X + 14, 58, 36, 32); g.fillStyle = '#d8ac88'; g.beginPath(); g.arc(X + 32, 40, 13, 0, 7); g.fill(); F(['#5a3a20', '#9a9a9a', '#2a1a10'][i], X + 19, 24, 26, 9); F('#d8b050', X + 22, 62, 5, 5); F('#222', X + 26, 38, 3, 3); F('#222', X + 36, 38, 3, 3); if (i == 1) F('#eee', X + 24, 47, 17, 4); }
      F('#e8dcc0', 448, 0, 64, 96); g.fillStyle = '#8a2a24'; g.beginPath(); g.moveTo(456, 14); g.lineTo(504, 14); g.lineTo(504, 52); g.quadraticCurveTo(500, 76, 480, 88); g.quadraticCurveTo(460, 76, 456, 52); g.fill(); F('#d8b050', 476, 22, 8, 56); F('#d8b050', 462, 40, 36, 8);
      F('#f1ebda', 256, 100, 256, 40); t(384, 121, 246, 'KEILA-JOA LOSS 1833', 24, '#4a2a18');
      F('#3a2414', 0, 256, 256, 128); for (let j = 0; j < 4; j++) { let x = 4; while (x < 246) { const w = 5 + r() * 9, h = 18 + r() * 9; F(['#7a2a24', '#2a4a3a', '#243a5a', '#8a6a2a', '#4a2a4a', '#c8b890'][(r() * 6) | 0], x, 256 + j * 32 + 29 - h, w - 1, h); F('rgba(255,230,160,.5)', x, 256 + j * 32 + 33 - h, w - 1, 2); x += w; } F('#8a5a32', 0, 256 + j * 32 + 29, 256, 3); }
      F('#f1ebda', 256, 144, 256, 40); t(384, 165, 246, 'PERSEVERANCE', 24, '#7a5c24');
      F('#d8cca8', 256, 192, 128, 64); F('#f4eeda', 266, 200, 46, 48); for (let j = 0; j < 7; j++) F('#5a4a3a', 270, 206 + j * 6, 36 - (j % 3) * 6, 2); F('#8a8a92', 326, 222, 46, 5); F('#d8b050', 322, 216, 8, 17);
    });
    MA.emissive = new T.Color(0xffffff); MA.emissiveMap = MA.map; MA.emissiveIntensity = .08;
  };
  // pointed shape on a wall that looks at a, d out of it; u the picture cell
  const lant = (P, m, u, x, y, z, a, w, h, d = .05) => {
    const c = Math.cos(a), s = Math.sin(a), k = h - w * .75, l = [[-w / 2, 0], [w / 2, 0], [w / 2, k], [w * .36, k + w * .42], [w * .18, k + w * .63], [0, h], [-w * .18, k + w * .63], [-w * .36, k + w * .42], [-w / 2, k]];
    const p = ([i, j]) => [x + i * c + d * s, y + j, z - i * s + d * c], t = ([i, j]) => u ? [u[0][0] + (u[1][0] - u[0][0]) * (i / w + .5), u[0][1] + (u[2][1] - u[0][1]) * j / h] : [0, 0], o = [0, h * .45];
    for (let i = 0; i < l.length; i++) { const A = l[i], B = l[(i + 1) % l.length]; P.kolm(m, p(o), p(A), p(B), [t(o), t(A), t(B)]); }
  };
  const plaat = (P, m, u, x, y, z, a, w, h, d = .03) => { const c = Math.cos(a), s = Math.sin(a), p = (i, j) => [x + i * c + d * s, y + j, z - i * s + d * c]; P.nel(m, p(-w / 2, 0), p(w / 2, 0), p(w / 2, h), p(-w / 2, h), u || undefined); };
  const aken = (P, x, y, z, a, w, h) => { lant(P, VALGE, null, x, y - .14, z, a, w + .36, h + .36, .04); lant(P, MA, C.aken, x, y, z, a, w, h, .08); plaat(P, VALGE, null, x, y - .28, z, a, w + .6, .14, .14); };
  // crenels along the top of a wall from p to q
  const sakid = (P, x0, z0, x1, z1, y, m = SEIN) => {
    const L = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.round(L / 1.5)), a = Math.atan2(-(z1 - z0), x1 - x0);
    for (let i = 0; i < n; i++) { const t = (i + .5) / n, x = x0 + (x1 - x0) * t, z = z0 + (z1 - z0) * t; for (const [b, q] of [[a, 0], [a + PI, .25]]) plaat(P, m, null, x - Math.sin(a) * q, y, z - Math.cos(a) * q, b, L / n * .56, .7, 0); plaat(P, VALGE, null, x, y + .7, z, a, L / n * .62, .12, .03); }
  };
  const kere = (P, lahe) => {
    for (let i = 0; i < OUT.length; i++) {
      const [px, pz] = OUT[(i + 1) % OUT.length], [qx, qz] = OUT[i], dx = qx - px, dz = qz - pz, L = Math.hypot(dx, dz), a = Math.atan2(-dz, dx), at = t => [px + dx * t, pz + dz * t];
      P.nel(SEIN, [px, lahe ? .9 : 0, pz], [qx, lahe ? .9 : 0, qz], [qx, H, qz], [px, H, pz]);
      if (!lahe) continue;
      P.nel(SOKKEL, [px, -3.5, pz], [qx, -3.5, qz], [qx, .9, qz], [px, .9, pz]);
      for (const [y, o, h] of [[4.95, .12, .2], [H - .25, .2, .3]]) plaat(P, VALGE, null, (px + qx) / 2, y, (pz + qz) / 2, a, L + o * 2, h, o);
      sakid(P, px, pz, qx, qz, H + .05);
      const n = Math.floor(L / 2.5); if (L < 1.9) continue;
      const uks = Math.abs(pz - 12.07) < .1 && Math.abs(qz - 12.07) < .1;
      for (let j = 0; j < Math.max(1, n); j++) { const [x, z] = at((j + .5) / Math.max(1, n)); if (uks) continue; aken(P, x, 1.5, z, a, Math.min(1.3, L * .55), 2.9); aken(P, x, 5.9, z, a, Math.min(1.3, L * .55), 3.1); }
    }
    // flat roof
    for (const [x0, z0, x1, z1] of [[-14.6, -7.05, 15.75, 1.7], [-11.2, 1.7, -4, 12.05], [-4, 1.7, 7.3, 9.45], [7.3, 1.7, 14.4, 12.05], [7.5, -12, 14.45, -7.05]]) P.nel(KATUS, [x0, H, z1], [x1, H, z1], [x1, H, z0], [x0, H, z0]);
    // the octagonal tower
    for (let i = 0; i < 8; i++) {
      const q = i * S8, c = Math.cos(S8 / 2), s = Math.sin(S8 / 2), rr = TR * c, w = TR * s * 2, x = TX + Math.sin(q) * rr, z = TZ + Math.cos(q) * rr;
      plaat(P, SEIN, null, x, lahe ? 0 : H, z, q, w, TH - (lahe ? 0 : H), 0);
      if (!lahe) continue;
      plaat(P, SOKKEL, null, x, -3.5, z, q, w, 4.4, .01); for (const y of [4.95, H, TH - .45]) plaat(P, VALGE, null, x, y, z, q, w + .2, .22, .14);
      const [ax, az, bx, bz] = [x - Math.cos(q) * w / 2, z + Math.sin(q) * w / 2, x + Math.cos(q) * w / 2, z - Math.sin(q) * w / 2];
      sakid(P, ax, az, bx, bz, TH);
      aken(P, x, 12.1, z, q, 1, 2.6); if (i >= 4) { aken(P, x, 1.6, z, q, .9, 2.6); aken(P, x, 6, z, q, .9, 2.8); }
    }
    P.toru(KATUS, TX, TH - .1, TZ, TR - .1, 1.2, .5, 8, S8 / 2);
    if (!lahe) return;
    P.toru(MALM, TX, TH + .4, TZ, .06, .04, 3.2, 5); P.nel(PUNA, [TX, TH + 3, TZ], [TX + 1.4, TH + 2.95, TZ], [TX + 1.4, TH + 3.55, TZ], [TX, TH + 3.6, TZ]); P.nel(PUNA, [TX + 1.4, TH + 2.95, TZ], [TX, TH + 3, TZ], [TX, TH + 3.6, TZ], [TX + 1.4, TH + 3.55, TZ]);
    // the two entrance wings: gable with a shield, doors under lacy cast-iron canopies, big window over them
    for (const x of [-7.62, 10.82]) {
      P.kolm(SEIN, [x - 2.6, H, 12.2], [x + 2.6, H, 12.2], [x, H + 2.6, 12.2]); P.kolm(SEIN, [x + 2.6, H, 11.9], [x - 2.6, H, 11.9], [x, H + 2.6, 11.9]);
      for (const k of [-1, 1]) { const a = [x + k * 2.8, H - .1, 12.3], b = [x, H + 2.7, 12.3], c = [x, H + 3, 12.3], d = [x + k * 2.8, H + .2, 12.3]; k < 0 ? P.nel(VALGE, a, b, c, d) : P.nel(VALGE, b, a, d, c); P.toru(VALGE, x + k * 3.45, 0, 12.1, .2, .2, H + 1, 6); P.toru(VALGE, x + k * 3.45, H + 1, 12.1, .3, 0, 1, 6); }
      plaat(P, MA, C.vapp, x, H + .5, 12.2, 0, .8, 1.2, .03);
      lant(P, VALGE, null, x, .2, 12.07, 0, 2.4, 3.9, .04); plaat(P, MA, C.uks, x, .2, 12.07, 0, 1.9, 3, .09); lant(P, MA, C.aken, x, 3.25, 12.07, 0, 1.6, .9, .1);
      aken(P, x, 5.8, 12.07, 0, 2.2, 3.5); for (const k of [-1, 1]) aken(P, x + k * 2.45, 1.5, 12.07, 0, .7, 2.6);
      P.kast(MALM, x - 1.9, 4.2, 12.05, x + 1.9, 4.34, 14); P.kolm(MALM, [x - 1.9, 4.34, 14], [x + 1.9, 4.34, 14], [x, 5, 14]);
      for (let j = 0; j < 13; j++) { const u = x - 1.8 + j * .3; plaat(P, MALM, null, u, 3.95 + (j % 2) * .1, 14.01, 0, .07, .25); }
      for (const k of [-1, 1]) { P.toru(MALM, x + k * 1.8, 0, 13.85, .07, .07, 4.2, 6); P.toru(MALM, x + k * 2.15, 0, 12.6, .09, .06, 2.2, 6); P.toru(0xfff0b0, x + k * 2.15, 2.2, 12.6, .18, .22, .35, 4); P.toru(MALM, x + k * 2.15, 2.55, 12.6, .26, 0, .25, 4); }
      P.kast(SOKKEL, x - 2, -3, 12.05, x + 2, .12, 14.3); P.kast(SOKKEL, x - 2.2, -3, 14.3, x + 2.2, -.04, 14.7);
    }
    // the open lacy balcony on the upper floor of the north-west wing
    P.kast(SOKKEL, 7.4, 4.85, -14, 14.55, 5.1, -12);
    for (let j = 0; j <= 22; j++) { const x = 7.5 + j * .318; for (const k of [-.03, .03]) plaat(P, MALM, null, x, 5.1, -13.95 + k, k < 0 ? PI : 0, .07, 1, 0); }
    P.kast(MALM, 7.4, 6.1, -14.02, 14.55, 6.18, -13.9); for (const x of [7.55, 11, 14.4]) P.toru(MALM, x, -1, -13.85, .09, .09, 6, 6);
    // a name board by the drive
    plaat(P, MA, C.silt, 1.6, 4.2, 9.45, 0, 5, .78, .12);
  };
  const G = K => K.G, heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8), hiljem = (K, s, f) => K.G?.hiljem?.(s, f);
  const ytle = (K, who, t, s = 2.4) => K.G?.say?.(who || K.G.P, t, s);
  const kord = (K, key, p, t) => { if (!K.o[key]) { K.o[key] = 1; K.G?.add?.(p, t); } };
  const jargmine = (K, key, l) => l[(K.o[key] = (K.o[key] || 0) + 1, K.o[key] - 1) % l.length];
  const joo = (K, k, n, joob, col) => { const g = K.G; if (!g) return; g.item ||= {}; g.item[k] ||= { n, joob, make: () => { const o = new g.T.Group(); g.mesh(new g.T.CylinderGeometry(.06, .045, .13, 8), g.mat(col), 0, .04, 0, o); return o; } }; if (g.drink) g.drink(k); else g.fx?.('gulp'); };
  // a plain room: walls looking in, panelling, floor, ceiling, collisions round it
  const tuba = (K, P, x0, z0, x1, z1, h, sein, paneel, p1, p2, lagi) => {
    for (const [ax, az, bx, bz] of [[x0, z0, x1, z0], [x1, z0, x1, z1], [x1, z1, x0, z1], [x0, z1, x0, z0]]) {
      P.nel(paneel, [ax, 0, az], [bx, 0, bz], [bx, 1.1, bz], [ax, 1.1, az]); P.nel(sein, [ax, 1.1, az], [bx, 1.1, bz], [bx, h, bz], [ax, h, az]);
      const L = Math.hypot(bx - ax, bz - az), a = Math.atan2(-(bz - az), bx - ax), mx = (ax + bx) / 2, mz = (az + bz) / 2; plaat(P, KULD, null, mx, 1.1, mz, a, L, .07, .02); plaat(P, VALGE, null, mx, h - .16, mz, a, L, .16, .02);
    }
    for (let i = 0, x = x0; x < x1 - .01; i++, x += .9) P.nel(i % 2 ? p1 : p2, [x, 0, z1], [Math.min(x1, x + .9), 0, z1], [Math.min(x1, x + .9), 0, z0], [x, 0, z0]);
    P.nel(lagi, [x0, h, z0], [x1, h, z0], [x1, h, z1], [x0, h, z1]);
    K.pind(x0, z0, x1, z1, 0);
    K.takista(x0 - .4, -1, z0 - .4, x1 + .4, h, z0); K.takista(x0 - .4, -1, z1, x1 + .4, h, z1 + .4); K.takista(x0 - .4, -1, z0, x0, h, z1); K.takista(x1, -1, z0, x1 + .4, h, z1);
  };
  // a door drawn on the wall at x, z, a into the room, and the way through it
  const uks = (K, P, x, z, a, to, label, y = 0) => { lant(P, TUME, null, x, y, z, a, 1.7, 3, .03); plaat(P, MA, C.uks, x, y, z, a, 1.35, 2.35, .05); K.uks(x, z, a, { to, label, w: 1.4, y }); };
  const lyhter = (P, x, y, z) => { P.toru(MALM, x, y, z, .02, .02, 1.1, 4); P.toru(KULD, x, y - .1, z, .1, .35, .25, 8); for (let i = 0; i < 8; i++) { const a = i * S8, X = x + Math.sin(a) * .75, Z = z + Math.cos(a) * .75; P.toru(KULD, X, y - .05, Z, .03, .09, .08, 5); P.toru(0xfff2c8, X, y + .03, Z, .035, .012, .24, 4); P.toru(KULD, (x + X) / 2, y - .03, (z + Z) / 2, .025, .025, .04, 4); } };

  Koht({
    id: 'keila_joa_loss', nimi: 'Keila-Joa loss', x: -25206, z: 3622, a: 1.705, r: 26, kaugus: 450, etak: [18994], takso: [-25186, 3626, -1.57],
    valis(K) {
      pildid(K); const P = Pliiats(K); kere(P, 1); P.lopp();
      for (const [x0, z0, x1, z1] of [[-14.6, -7.05, 15.75, 1.7], [-11.2, 1.7, -4.05, 12.1], [-4.05, 1.7, 7.3, 9.45], [7.3, 1.7, 14.4, 12.05], [7.5, -12, 14.45, -7.05]]) K.takista(x0, -4, z0, x1, H, z1);
      K.takista(-14.6, -4, -13.8, -10.15, H, -7); K.ring(TX, TZ, TR - .15, -4, TH);
      for (const x of [-7.62, 10.82]) { K.pind(x - 2, 12, x + 2, 14.3, .12); K.pind(x - 2.2, 14.3, x + 2.2, 14.7, -.04); }
      K.uks(-7.62, 12.2, 0, { to: 'esik', label: 'Astu lossi', w: 1.9 });
      const vaht = K.inimene({ x: -2.5, z: 12.6, y: K.G?.W?.ground ? K.G.W.ground(...K.linna(-2.5, 12.6)) - K.g.position.y : 0, a: -.4, nimi: 'majahoidja Arvi', pose: 'seisab', jutt: ['juga on sealpool, kuulata', 'torni kohv on kange', 'see uks vasakul on lukus', 'lossi ümber ei pissita, palun', 'vanasti oli siin raketivägi, nüüd kohv'], look: { top: 0x2c3a2e, hair: 0xb8b8b8, age: 63 } });
      K.tegu({ id: 'uks2', x: 10.82, z: 13, r: 1.5, label: 'Koputa uksele', fn() { heli(K, 'kolks'); ytle(K, vaht, jargmine(K, 'kop', ['seal magab sviit', 'teine uks, sõber', 'koputad nagu inkasso'])); kord(K, 'kopp', 30, 'koputasid lossi uksele'); } });
      K.tegu({ id: 'vapp', x: 1.6, z: 11.5, r: 1.8, label: 'Loe silti', fn() { ytle(K, null, jargmine(K, 'silt', ['1833. vanem kui mu auto', 'loss. minul on korter', 'torn on taga vasakul nurgas'])); } });
      let paev = -1; K.tick(() => { const d = World.paevas ?? 1; if (Math.abs(d - paev) > .01) { paev = d; if (!K.G?.P?.f) MA.emissiveIntensity = .06 + (1 - d) * .6; } });
    },
    kauge(K) { const P = Pliiats(K); kere(P, 0); P.lopp(); },
    sees: {
      esik: { h: 4.6, valgus: { taevas: 0xfff2dc, maa: 0x7a6248 }, tee(K) {
        pildid(K); MA.emissiveIntensity = .5; const P = Pliiats(K);
        tuba(K, P, -11, -6.7, -4.3, 11.7, 4.6, KREEM, TUME, 0x8a5a38, 0x744a2e, 0xf2ece0);
        P.nel(PUNA, [-8.4, .012, 11.6], [-6.8, .012, 11.6], [-6.8, .012, -6.6], [-8.4, .012, -6.6]);
        uks(K, P, -7.6, 11.7, PI, null, 'Mine välja');
        uks(K, P, -4.3, 2, -H2, 'saal', 'Mine saali');
        uks(K, P, -7.6, -6.7, 0, 'torn', 'Trepist torni');
        uks(K, P, -11, -2, H2, 'kelder', 'Mine keldrisse');
        [[7.5, 0], [4.5, 1], [1.5, 2]].forEach(([z, i]) => plaat(P, MA, C.maal[i], -11, 1.7, z, H2, 1.3, 1.95, .04));
        for (const z of [-4, 6]) { aken(P, -11, 1.4, z + 4, H2, .9, 2.6); }
        lyhter(P, -7.6, 3.5, 3);
        // an empty suit of armour
        { const x = -5.2, z = 8.5, R = 0x9aa0a8; P.kast(TUME, x - .4, 0, z - .4, x + .4, .25, z + .4); for (const k of [-.14, .14]) P.toru(R, x, .25, z + k, .09, .11, .8, 6); P.toru(R, x, 1.05, z, .22, .3, .65, 7); P.toru(R, x, 1.72, z, .15, .15, .3, 8); P.toru(R, x, 2.02, z, .17, 0, .16, 8); P.kast(0x1c1c20, x - .17, 1.86, z - .1, x - .13, 1.9, z + .1); for (const k of [-.38, .38]) P.toru(R, x, .95, z + k, .06, .09, .75, 6); P.toru(MALM, x - .1, .25, z + .52, .025, .025, 2.1, 4); P.toru(R, x - .1, 2.35, z + .52, .1, 0, .35, 4); K.ring(x, z, .5, 0, 2); }
        // guest book on a stand
        P.kast(TUME, -5.1, 0, -4.4, -4.6, 1, -3.8); P.kast(0xf4eede, -5.15, 1, -4.45, -4.55, 1.06, -3.75); K.takista(-5.2, 0, -4.5, -4.5, 1.1, -3.7);
        P.lopp(); K.valgus(-7.6, 3.4, 3, 0xffe0b0, 9, 16);
        const giid = K.inimene({ x: -5.3, z: -1, a: -H2, nimi: 'giid Merike', pose: 'seisab', jutt: ['tere tulemast, jalad puhtaks', 'saal on paremal, akustika on uhke', 'torni viib see uks, kohv on üleval', 'keldris on muuseum ja vein', 'krahv ei ole kodus juba ammu'], look: { top: 0x5a2a3a, hair: 0x8a5a32, glasses: 1, age: 46, female: 1 } });
        K.tegu({ id: 'ruutel', x: -6.2, z: 8.5, r: 1.3, label: 'Koputa raudrüüd', fn() { heli(K, 'kolks'); ytle(K, null, jargmine(K, 'rk', ['tühi. nagu mu rahakott', 'keegi koputas vastu v', 'Kerbi suurus oleks', 'ta vaatab mind'])); kord(K, 'rk1', 40, 'koputasid rüütlit'); } });
        K.tegu({ id: 'raamat', x: -5.7, z: -4.1, r: 1.2, label: 'Kirjuta külalisraamatusse', fn() { heli(K, 'sammud'); ytle(K, null, jargmine(K, 'kr', ['"siin käisin. juua ei antud"', '"ilus loss, võtaks üürile"', '"Torja oli siin"'])); kord(K, 'kr1', 60, 'jätsid lossi jälje'); hiljem(K, 2.4, () => ytle(K, giid, 'krahv loeb õhtul')); } });
        K.tegu({ id: 'maal', x: -9.9, z: 4.5, r: 1.5, label: 'Vaata portreesid', fn() { ytle(K, null, jargmine(K, 'pm', ['kolm härrat, null naeratust', 'keskmine on Boge vanaisa nägu', 'silmad käivad järele'])); } });
      } },
      saal: { h: 5.4, valgus: { taevas: 0xfffaf0, maa: 0x9a8668 }, tee(K) {
        pildid(K); MA.emissiveIntensity = .55; const P = Pliiats(K), o = K.o;
        tuba(K, P, -4, -6.7, 14, 9.1, 5.4, 0xf4efe2, 0xc9bb98, 0xa87848, 0x946838, 0xfbf7ea);
        uks(K, P, -4, 2, H2, 'esik', 'Mine esikusse');
        uks(K, P, 10.8, -6.7, 0, 'kabinet', 'Mine kabinetti');
        for (const x of [-1.5, 1.6, 4.7, 7.8]) aken(P, x, 1, 9.1, PI, 1.4, 3.6);
        for (const z of [-3.5, .8, 5.1]) aken(P, 14, 1, z, -H2, 1.4, 3.6);
        for (let i = 0; i < 4; i++) { const z = -6 + i * 4.6; for (const x of [-3.9, 13.9]) P.toru(VALGE, x, 0, z, .16, .14, 5.4, 6); }
        // marble fireplace
        P.kast(VALGE, 2.2, 0, -6.7, 4.6, 1.3, -6.1); P.kast(0x1c1614, 2.7, 0, -6.12, 4.1, .9, -6.08); P.kast(0xd8d0c0, 2, 1.3, -6.7, 4.8, 1.45, -6); plaat(P, MA, C.vapp, 3.4, 2.2, -6.7, 0, 1.2, 1.8, .05); for (let i = 0; i < 5; i++) P.toru(i % 2 ? 0xffb030 : 0xff7020, 2.85 + i * .28, .02, -6.05, .12, 0, .35 + (i % 3) * .1, 5); K.takista(2.1, 0, -6.7, 4.7, 1.5, -6.05);
        lyhter(P, 1.5, 4.1, 1.5); lyhter(P, 8.5, 4.1, 1.5);
        // grand piano
        const MU = 0x17171b; P.kast(MU, 10.2, .75, 4.6, 12.4, 1.05, 6.2); P.kast(MU, 11.2, .75, 6.2, 12.4, 1.05, 7.2); P.nel(MU, [12.4, 1.05, 7.2], [12.4, 1.05, 4.6], [12.9, 2, 4.6], [12.9, 2, 7.2]); P.nel(MU, [12.9, 2, 7.2], [12.9, 2, 4.6], [12.4, 1.05, 4.6], [12.4, 1.05, 7.2]); P.kast(0xf4f0e4, 9.95, .9, 4.75, 10.2, .96, 6.05); for (let i = 0; i < 7; i++) P.kast(MU, 10.05, .96, 4.88 + i * .17, 10.2, .99, 4.95 + i * .17); for (const [x, z] of [[10.35, 4.75], [10.35, 6.05], [12.1, 7]]) P.toru(MU, x, 0, z, .06, .09, .75, 6); P.kast(PUNA, 8.95, .42, 5, 9.5, .52, 5.8); for (const z of [5.05, 5.75]) P.kast(MU, 9.18, 0, z - .03, 9.26, .42, z + .03); K.takista(9.95, 0, 4.6, 12.9, 1.2, 7.2);
        // long table with glasses
        P.kast(0xf4f0e4, 1, .76, -2.4, 6, .86, -1.1); for (const x of [1.15, 5.75]) for (const z of [-2.3, -1.25]) P.kast(TUME, x, 0, z, x + .1, .76, z + .1); for (let i = 0; i < 9; i++) { const x = 1.4 + i * .52, z = -1.75 + (i % 2 ? .3 : -.3); P.toru(0xd8e8ee, x, .86, z, .035, .02, .1, 5); P.toru(0xe8d060, x, .96, z, .02, .055, .1, 5); } for (const x of [2, 5]) { P.toru(0x2e4a2a, x, .86, -1.75, .09, .09, .26, 7); P.toru(KULD, x, 1.12, -1.75, .09, .03, .14, 7); } K.takista(1, 0, -2.4, 6, .9, -1.1);
        P.lopp(); K.valgus(1.5, 4, 1.5, 0xffe8c0, 9, 16); K.valgus(9, 4, 1.5, 0xffe8c0, 9, 16); K.valgus(3.4, .7, -5.4, 0xff8030, 4, 6);
        const pian = K.inimene({ x: 12, z: 3.4, a: -.9, nimi: 'klaverimängija Ats', pose: 'seisab', jutt: ['siin kõlas üks hümn esimest korda', 'akustika andestab kõik', 'klahve on 88, sõrmi vähem', 'mängi vaikselt, juga juba müriseb'], look: { top: 0x141418, hair: 0x2a1a10, age: 34 } });
        const kelner = K.inimene({ x: .2, z: -3.4, a: .6, nimi: 'kelner Liis', pose: 'seisab', jutt: ['klaas vahuveini v', 'laud on pulmadeks kaetud', 'pruutpaar jäi sillale kinni', 'kahvliga väljast sissepoole'], look: { top: 0xf2f0ea, hair: 0xc8a060, age: 27, female: 1 } });
        K.tegu({ id: 'klaver', x: 8.6, z: 5.4, r: 1.3, label: 'Mängi klaverit', fn() { const g = G(K), c = g.koht?.(K, 9.22, 5.4, H2, 0); if (c && !g.P.sc) { const q = g.P.sc = { x: c.x, y: c.y + .57, z: c.z, face: c.face, cam: [c.face + PI - .8, .3, 4], out: [g.P.p.x, g.P.p.y, g.P.p.z, c.face], pose: (m, t) => { g.sit?.(m, t); m.armL?.rotation.set(-1.2 + Math.sin(t * 9) * .2, 0, .2); m.armR?.rotation.set(-1.2 - Math.sin(t * 8) * .2, 0, -.2); } }; hiljem(K, 6, () => { if (g.P.sc === q) { g.P.sc = null; g.P.p.set(...q.out.slice(0, 3)); } }); } heli(K, 'klaver'); hiljem(K, 2.4, () => heli(K, 'klaver')); hiljem(K, 4, () => ytle(K, pian, jargmine(K, 'kl', ['see oli julge', 'akustika tegi su töö', 'kirbuvalss, klassika']))); kord(K, 'klv', 120, 'andsid lossis kontserdi'); } });
        K.tegu({ id: 'kaja', x: 5.5, z: 2.5, r: 2, label: 'Proovi akustikat', fn() { ytle(K, null, 'HALLOOO'); heli(K, 'naer'); [0, 1, 2].forEach(i => hiljem(K, .7 + i * .7, () => G(K)?.toast?.(['...ALLOOO', '...looo', '...oo'][i]))); hiljem(K, 2.8, () => ytle(K, kelner, 'kaja on tasuta')); kord(K, 'kaj', 60, 'leidsid lossi kaja'); } });
        K.tegu({ id: 'vahu', x: 3.5, z: -.4, r: 1.3, label: 'Võta vahuvein 6 €', fn() { if (!G(K)?.maksa?.(6)) return ytle(K, kelner, 'raha enne, siis mullid'); joo(K, 'loss_vahu', 'vahuvein', 9, 0xe8d060); ytle(K, kelner, jargmine(K, 'vv', ['pruutpaari terviseks', 'mullid lähevad pähe', 'teine klaas sama hinnaga'])); } });
        K.tegu({ id: 'soojenda', x: 3.4, z: -5.2, r: 1.2, label: 'Soojenda käsi', fn() { ytle(K, null, jargmine(K, 'so', ['nii soe', 'kindad jäid Opelisse', 'krahvi elu'])); G(K)?.varu?.elu?.lahe?.(8); } });
        for (const x of [-.5, 1.3, 7]) K.iste(x, 8.3, PI, { h: .48 }); for (const x of [-.5, 1.3, 7]) K.asi('tool', x, 8.3, PI, { col: PUNA });
      } },
      kabinet: { h: 4.2, valgus: { taevas: 0xfff0d8, maa: 0x5a4a38 }, tee(K) {
        pildid(K); MA.emissiveIntensity = .45; const P = Pliiats(K), o = K.o;
        tuba(K, P, 7.8, -11.7, 14.2, -6.7, 4.2, ROHE, TUME, 0x6a4028, 0x5a3420, 0xd8cba8);
        uks(K, P, 10.8, -6.7, PI, 'saal', 'Mine saali');
        aken(P, 14.2, 1, -9.2, -H2, 1.3, 2.9); aken(P, 12.8, 1, -11.7, 0, 1, 2.9);
        for (const [z, w] of [[-10.6, 1.9], [-8.3, 1.9]]) { P.kast(TUME, 7.8, 0, z - w / 2 - .08, 8.2, 2.9, z + w / 2 + .08); plaat(P, MA, C.raamat, 8.2, .25, z, H2, w, 2.5, .02); } K.takista(7.8, 0, -11.65, 8.25, 2.9, -7.25);
        plaat(P, MA, C.kiri, 9.6, 2.7, -11.7, 0, 2.4, .4, .04); plaat(P, MA, C.maal[1], 9.6, 1.35, -11.7, 0, .8, 1.2, .04);
        P.kast(TUME, 11.3, .74, -10.6, 13, .84, -9.6); for (const x of [11.4, 12.8]) P.kast(TUME, x, 0, -10.5, x + .1, .74, -9.7); P.kast(0xf4eede, 11.8, .84, -10.3, 12.3, .86, -9.9); P.toru(MALM, 12.65, .84, -10.3, .07, .05, .1, 6); P.toru(0xe8e2d0, 11.5, .84, -10.4, .03, .03, .3, 5); P.toru(0xffd060, 11.5, 1.14, -10.4, .03, 0, .1, 5); K.takista(11.3, 0, -10.6, 13, .9, -9.6);
        const pudel = new T.Group(); for (const [r0, r1, y, h, c] of [[.07, .07, 0, .24, 0x6a3a1a], [.07, .025, .24, .08, 0x6a3a1a], [.025, .025, .32, .08, 0xd8b050]]) { const m = new T.Mesh(new T.CylinderGeometry(r1, r0, h, 8), K.mat(c)); m.position.y = y + h / 2; pudel.add(m); } pudel.position.set(8.5, 1.45, -9.4); pudel.visible = false; K.g.add(pudel); K.lahti(pudel);
        P.lopp(); K.valgus(11, 3.3, -9, 0xffd8a0, 7, 10);
        const arhiiv = K.inimene({ x: 9.3, z: -10.6, a: .7, nimi: 'arhivaar Kalju', pose: 'seisab', jutt: ['uksenupul on moto: püsivus', 'krahv kirjutas siin kirju', 'ära punast raamatut puutu', 'klaver oli ka gooti stiilis', 'kõik mööbel oli teravate kaartega'], look: { top: 0x4a3a2a, hair: 0xd8d8d8, glasses: 1, age: 71 } });
        K.tegu({ id: 'punane', x: 9, z: -8.6, r: 1.1, label: 'Tõmba punast raamatut', fn() { heli(K, 'kolks'); pudel.visible = true; ytle(K, arhiiv, o.pud ? 'seal on nüüd ainult tolm' : 'seda sa ei näinud'); if (!o.pud) { o.pud = 1; G(K)?.add?.(100, 'leidsid krahvi peidupudeli'); hiljem(K, 1.5, () => joo(K, 'loss_konjak', 'konjak', 18, 0x8a4a1a)); } } });
        K.tegu({ id: 'kirjuta', x: 12, z: -8.8, r: 1.1, label: 'Loe vana kirja', fn() { ytle(K, null, jargmine(K, 'kir', ['"kallis, juga teeb öösel lärmi"', '"saada raha, loss sööb ära"', '"külalised ei lähe koju"'])); kord(K, 'kir1', 40, 'lugesid võõrast kirja'); } });
        K.asi('tool', 12.1, -8.9, PI, { col: PUNA }); K.iste(12.1, -8.9, PI, { h: .48 });
      } },
      kelder: { h: 2.9, valgus: { taevas: 0xffe2c0, maa: 0x4a3428 }, tee(K) {
        pildid(K); MA.emissiveIntensity = .4; const P = Pliiats(K);
        tuba(K, P, -11, -5, 8, 1, 2.9, TELLIS, 0x6a4a3a, 0x8a8378, 0x7a7368, 0xa86a4a);
        uks(K, P, -11, -2, H2, 'esik', 'Trepist üles');
        for (const x of [-7, -3, 1, 5]) { for (const z of [-5, 1]) P.kast(0x7a4434, x - .25, 0, Math.min(z, z + (z < 0 ? .3 : -.3)), x + .25, 2.9, Math.max(z, z + (z < 0 ? .3 : -.3))); P.kast(0x7a4434, x - .25, 2.65, -5, x + .25, 2.9, 1); }
        // glass cases with the finds
        for (const x of [-7.6, -4.4, -1.2]) { P.kast(TUME, x - .8, 0, -4.9, x + .8, .85, -4.1); P.nel(MA, [x - .7, .87, -4.15], [x + .7, .87, -4.15], [x + .7, .93, -4.85], [x - .7, .93, -4.85], C.vitriin); plaat(P, MA, C.maal[(x < -5 ? 0 : x < -2 ? 1 : 2)], x, 1.35, -5, 0, .7, 1.05, .04); K.takista(x - .8, 0, -5, x + .8, 1, -4.1); }
        // wine barrels
        for (const [x, y] of [[3, .55], [4.3, .55], [5.6, .55], [6.9, .55], [3.65, 1.6], [4.95, 1.6], [6.25, 1.6]]) { const n = 10; for (let i = 0; i < n; i++) { const a = i / n * PI * 2, b = (i + 1) / n * PI * 2, q = (t, z) => [x + Math.sin(t) * .6, y + Math.cos(t) * .6, z]; P.nel(i % 2 ? 0x8a5a30 : 0x7a4e28, q(b, -3.6), q(a, -3.6), q(a, -4.9), q(b, -4.9)); P.kolm(0xa87848, q(a, -3.6), [x, y, -3.6], q(b, -3.6)); } P.kast(MALM, x - .05, y - .25, -3.6, x + .05, y - .15, -3.45); } K.takista(2.3, 0, -5, 7.6, 2.3, -3.45);
        P.lopp(); K.valgus(-6, 2.4, -2, 0xffc890, 7, 10); K.valgus(3, 2.4, -2, 0xffc890, 7, 10);
        const mees = K.inimene({ x: 1.6, z: -3.2, a: .5, nimi: 'keldrimees Toomas', pose: 'seisab', jutt: ['muuseum vasakul, vein paremal', 'siin on alati kaheksa kraadi', 'vaata silmadega', 'see vaat on krahvist noorem'], look: { top: 0x6a5a3a, hair: 0x4a3a2a, age: 52 } });
        K.tegu({ id: 'vein', x: 4.3, z: -2.6, r: 1.4, label: 'Proovi veini 4 €', fn() { if (!G(K)?.maksa?.(4)) return ytle(K, mees, 'proovimine maksab ka'); joo(K, 'loss_vein', 'klaas veini', 12, 0x7a1a2a); ytle(K, mees, jargmine(K, 'vn', ['1833. aasta lõhnaga', 'ära sülita, see on kallis', 'kelder kiidab heaks'])); kord(K, 'vn1', 60, 'proovisid lossi veini'); } });
        K.tegu({ id: 'vitriin', x: -4.4, z: -3.3, r: 1.5, label: 'Uuri vitriini', fn() { heli(K, 'sammud'); ytle(K, null, jargmine(K, 'vi', ['üks kiri ja üks võti', 'esimene omanik oli krahv', 'uksenupp kirjaga: püsivus', 'kahvel aastast ammu'])); kord(K, 'vi1', 50, 'käisid lossi muuseumis'); } });
      } },
      torn: { valis: true, auk: false, h: 4.6, valgus: { taevas: 0xfff6e4, maa: 0x8a7458 }, tee(K) {
        pildid(K); MA.emissiveIntensity = .4; const P = Pliiats(K), Y = TY, R = 3.7, c = Math.cos(S8 / 2), rr = R * c, w = R * Math.sin(S8 / 2) * 2, h = 4.4;
        for (let i = 0; i < 8; i++) {
          const q = i * S8, x = TX + Math.sin(q) * rr, z = TZ + Math.cos(q) * rr, cs = Math.cos(q), sn = Math.sin(q), p = (u, y) => [x + u * cs, Y + y, z - u * sn], a = q + PI;
          // wall with a pointed window hole, seen from inside
          const kv = (u0, y0, u1, y1, m) => P.nel(m, p(u1, y0), p(u0, y0), p(u0, y1), p(u1, y1));
          if (i == 0) kv(-w / 2, 0, w / 2, h, KREEM);
          else { kv(-w / 2, 0, w / 2, .8, KREEM); kv(-w / 2, .8, -.7, h, KREEM); kv(.7, .8, w / 2, h, KREEM); P.nel(KREEM, p(0, 3.5), p(-.7, 2.6), p(-.7, h), p(0, h)); P.nel(KREEM, p(.7, 2.6), p(0, 3.5), p(0, h), p(.7, h)); plaat(P, TUME, null, x, Y + .72, z, a, 1.55, .09, .1); plaat(P, TUME, null, x, Y + .8, z, a, .05, 2.6, .02); plaat(P, TUME, null, x, Y + 1.9, z, a, 1.4, .05, .02); }
          plaat(P, TUME, null, x, Y, z, a, w, .14, .02);
          for (let j = -3; j <= 3; j++) K.ring(TX + sn * (rr + .25) + cs * j * w / 6, TZ + cs * (rr + .25) - sn * j * w / 6, .3, Y - 1, Y + h);
          P.kolm(i % 2 ? 0x8a5a38 : 0x7a4e30, [TX + Math.sin(q - S8 / 2) * R, Y, TZ + Math.cos(q - S8 / 2) * R], [TX + Math.sin(q + S8 / 2) * R, Y, TZ + Math.cos(q + S8 / 2) * R], [TX, Y, TZ]);
          P.kolm(0xd8c8a0, [TX + Math.sin(q + S8 / 2) * R, Y + h, TZ + Math.cos(q + S8 / 2) * R], [TX + Math.sin(q - S8 / 2) * R, Y + h, TZ + Math.cos(q - S8 / 2) * R], [TX, Y + h + .9, TZ]);
        }
        K.pind(TX - 3.6, TZ - 3.6, TX + 3.6, TZ + 3.6, Y);
        uks(K, P, TX, TZ + rr, PI, 'esik', 'Trepist alla', Y);
        // round table and the coffee corner
        P.toru(TUME, TX, Y, TZ - .6, .28, .07, .7, 8); P.toru(0xf4f0e4, TX, Y + .7, TZ - .6, .55, .55, .06, 12); for (const k of [-.22, .22]) { P.toru(0xfaf7ee, TX + k, Y + .76, TZ - .55, .05, .065, .09, 8); P.toru(0x3a2010, TX + k, Y + .851, TZ - .55, .055, .055, .002, 8); } P.toru(0xc8a060, TX, Y + .76, TZ - .85, .12, .08, .07, 7); K.ring(TX, TZ - .6, .55, Y, Y + .8);
        P.kast(TUME, TX + 2.2, Y, TZ - .7, TX + 2.9, Y + .95, TZ + .7); P.kast(0xc8ced2, TX + 2.3, Y + .95, TZ - .2, TX + 2.75, Y + 1.4, TZ + .3); P.toru(0x1c1c20, TX + 2.5, Y + 1.4, TZ + .05, .1, .1, .18, 7); K.takista(TX + 2.2, Y, TZ - .7, TX + 2.9, Y + 1.4, TZ + .7);
        lyhter(P, TX, Y + 3.7, TZ);
        P.lopp(); K.valgus(TX, Y + 3.4, TZ, 0xffe0b0, 6, 9);
        const pr = K.inimene({ x: TX + 1.5, z: TZ + 1.1, y: Y, a: -2.2, nimi: 'kohvitädi Helju', pose: 'seisab', jutt: ['trepp on 60 astet, kohv on tasu', 'aknast näeb parki', 'juga on sealpool puid', 'koogi retsept on salajane', 'tass tagasi, krahv loeb üle'], look: { top: 0x3a5a6a, hair: 0xe0d8c8, age: 66, female: 1 } });
        K.tegu({ id: 'kohv', x: TX + 1.4, z: TZ - .2, y: Y, r: 1.2, label: 'Joo tornis kohvi 3 €', fn() { const g = G(K); if (!g?.maksa?.(3)) return ytle(K, pr, 'kohv ei ole heategevus'); joo(K, 'loss_kohv', 'tass kohvi', 0, 0xfaf7ee); if (g.S) g.S.drunk = Math.max(0, (g.S.drunk || 0) - 12); g.varu?.elu?.lahe?.(12); ytle(K, pr, jargmine(K, 'ko', ['kange nagu lossimüür', 'krahvi oma sort', 'nüüd näed juga selgemini'])); kord(K, 'kohv1', 100, 'jõid lossi tornis kohvi'); } });
        K.tegu({ id: 'vaade', x: TX - 2.6, z: TZ, y: Y, r: 1.3, label: 'Vaata aknast', fn() { heli(K, 'kajakas'); ytle(K, null, jargmine(K, 'va', ['park, jõgi ja puud', 'Opel paistab siit ilus', 'kuskil pruutpaar karjub'])); kord(K, 'va1', 30, 'vaatasid tornist alla'); } });
        for (const [x, z, a] of [[TX - 1.1, TZ - .6, H2], [TX + 1.1, TZ - .6, -H2]]) { K.asi('tool', x, z, a, { y: Y, col: PUNA }); K.iste(x, z, a, { h: .48, y: Y }); }
      } }
    }, tapp: []
  });
}
