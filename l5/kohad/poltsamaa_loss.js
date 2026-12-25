// Põltsamaa ordulinnus: the roofed convent ruin with its yard and tower, the long wing, the craft workshops with the gate through them, the wine cellar and the walls round the castle yard. Frame: the middle of the big yard, +x south-east, +z south-west.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const PK = 0xb9b3a4, TL = 0x9a4a32, PN = 0x8a4632, KT = 0x5a4a3e, VL = 0xe6dfcc, PU = 0x6a4628, TU = 0x33261c, HA = 0x70767c, RA = 0x3c4046;
  let KIVI, AT;
  const pildid = K => {
    if (KIVI) return; let s = 11; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    KIVI = K.tex(512, 512, g => {
      g.fillStyle = '#a89e8a'; g.fillRect(0, 0, 512, 512);
      for (let j = 0; j < 22; j++) { let x = -r() * 30; while (x < 512) { const w = 24 + r() * 50, q = r() * 24 - 12 | 0, c = r() < .2 ? [170, 160, 138] : [200, 193, 176]; g.fillStyle = `rgb(${c.map(k => k + q).join()})`; g.fillRect(x, j * 23.3 + 1, w - 2.5, 21); if (x + w > 512) g.fillRect(x - 512, j * 23.3 + 1, w - 2.5, 21); x += w; } }
      for (const [X, Y, W, H] of [[60, 80, 64, 44], [310, 320, 70, 56]]) for (let y = 0; y < H; y += 11) for (let x = (y / 11 % 2) * 12 - r() * 8; x < W - r() * 20; x += 24) { g.fillStyle = `rgb(${155 + r() * 30 | 0},${82 + r() * 20 | 0},${58 + r() * 14 | 0})`; g.fillRect(X + x, Y + y, 22, 9.5); }
    });
    KIVI.map.wrapS = KIVI.map.wrapT = T.RepeatWrapping;
    AT = K.tex(512, 256, g => {
      const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, kaar = (c, x, y, w, h) => { g.fillStyle = c; g.beginPath(); g.moveTo(x, y + h); g.lineTo(x, y + w / 2); g.arc(x + w / 2, y + w / 2, w / 2, PI, 0); g.lineTo(x + w, y + h); g.fill(); };
      F('#cfc8b6', 0, 0, 512, 256);
      F('#9a5038', 0, 0, 96, 160); F('#e6dfcc', 10, 10, 76, 140); F('#2a3440', 16, 16, 64, 128); F('#e6dfcc', 46, 16, 4, 128); for (let j = 1; j < 4; j++) F('#e6dfcc', 16, 16 + j * 32, 64, 4);
      F('#c6bca6', 96, 0, 96, 160); kaar('#9a5038', 102, 6, 84, 150); kaar('#1d1a18', 112, 16, 64, 134); F('#8a8270', 106, 146, 76, 14);
      F('#c6bca6', 192, 0, 128, 192); kaar('#9a5038', 196, 4, 120, 188); kaar('#5a3a22', 208, 16, 96, 176); for (let i = 1; i < 6; i++) F('#3c2616', 208 + i * 16, 40, 2.5, 152); F('#222', 210, 80, 40, 6); F('#222', 210, 140, 40, 6); F('#d8b050', 288, 118, 8, 8);
      const t = (q, x, y, w, z, a, b) => { F(a, x - w / 2, y - 24, w, 48); g.fillStyle = b; g.font = `bold ${z}px Georgia,serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, x, y + 1, w - 12); };
      t('VEINIKELDER', 416, 24, 192, 28, '#4a1c22', '#f0dca0'); t('KÄSITÖÖKOJAD', 416, 72, 192, 26, '#2e3a2a', '#eee4c4'); t('LOSSIHOOV', 416, 120, 192, 30, '#3a2a1c', '#eee4c4'); t('LOSSITORN', 416, 168, 192, 30, '#33363c', '#eee4c4');
    });
    AT.emissive = new T.Color(0xffffff); AT.emissiveMap = AT.map; AT.emissiveIntensity = .06;
  };
  const cell = (x, y, w, h) => { const a = (x + 1) / 512, b = (x + w - 1) / 512, c = 1 - (y + h - 1) / 256, d = 1 - (y + 1) / 256; return [[a, c], [b, c], [b, d], [a, d]]; };
  const C = { aken: cell(0, 0, 96, 160), auk: cell(96, 0, 96, 160), uks: cell(192, 0, 128, 192), vein: cell(320, 0, 192, 48), koda: cell(320, 48, 192, 48), hoov: cell(320, 96, 192, 48), torn: cell(320, 144, 192, 48) };
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    const sein = (m, x0, z0, x1, z1, y0, y1) => { const w = Math.hypot(x1 - x0, z1 - z0) / 6, o = (x0 + z0) / 6; nel(m, [x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0], [[o, y0 / 6], [o + w, y0 / 6], [o + w, y1 / 6], [o, y1 / 6]]); };
    const plokk = (m, x0, y0, z0, x1, y1, z1, kaas = PK) => { sein(m, x0, z1, x1, z1, y0, y1); sein(m, x1, z0, x0, z0, y0, y1); sein(m, x1, z1, x1, z0, y0, y1); sein(m, x0, z0, x0, z1, y0, y1); if (kaas !== null) nel(kaas, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); };
    const lapp = (u, x, y, z, a, w, h, d = .05, m = AT) => { const c = Math.cos(a), s = Math.sin(a), p = (i, j) => [x + i * c + d * s, y + j, z - i * s + d * c]; nel(m, p(-w / 2, 0), p(w / 2, 0), p(w / 2, h), p(-w / 2, h), u); };
    const viil = (m, x0, z0, x1, z1, y, h, telg, ots = KIVI, e = .5) => {
      if (telg == 'x') { const c = (z0 + z1) / 2; nel(m, [x0 - e, y, z1 + e], [x1 + e, y, z1 + e], [x1 + e, y + h, c], [x0 - e, y + h, c]); nel(m, [x1 + e, y, z0 - e], [x0 - e, y, z0 - e], [x0 - e, y + h, c], [x1 + e, y + h, c]); kolm(ots, [x0, y, z0], [x0, y, z1], [x0, y + h, c], [[z0 / 6, y / 6], [z1 / 6, y / 6], [c / 6, (y + h) / 6]]); kolm(ots, [x1, y, z1], [x1, y, z0], [x1, y + h, c], [[z0 / 6, y / 6], [z1 / 6, y / 6], [c / 6, (y + h) / 6]]); }
      else { const c = (x0 + x1) / 2; nel(m, [x1 + e, y, z1 + e], [x1 + e, y, z0 - e], [c, y + h, z0 - e], [c, y + h, z1 + e]); nel(m, [x0 - e, y, z0 - e], [x0 - e, y, z1 + e], [c, y + h, z1 + e], [c, y + h, z0 - e]); kolm(ots, [x0, y, z1], [x1, y, z1], [c, y + h, z1], [[x0 / 6, y / 6], [x1 / 6, y / 6], [c / 6, (y + h) / 6]]); kolm(ots, [x1, y, z0], [x0, y, z0], [c, y + h, z0], [[x0 / 6, y / 6], [x1 / 6, y / 6], [c / 6, (y + h) / 6]]); }
    };
    return { kolm, nel, sein, plokk, lapp, viil, lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } } };
  };
  const rong = (P, m, o, r, i, y, h) => { const n = (q, k) => [[q[0], k, q[1]], [q[2], k, q[1]], [q[2], k, q[3]], [q[0], k, q[3]]], O = n(o, y), R = n(r, y + h), I = n(i, y); for (let k = 0; k < 4; k++) { const l = (k + 1) % 4; P.nel(m, O[l], O[k], R[k], R[l]); P.nel(m, I[k], I[l], R[l], R[k]); } };
  const TX0 = 15.4, TX1 = 24.6, TZ0 = -23.6, TZ1 = -14.4, TY = 21, TX = 20, TZ = -19;
  const torn = (P, lahe) => {
    const m = lahe ? KIVI : PK;
    P.plokk(m, TX0, -1, TZ0, TX1, 17, TZ1, null); P.plokk(lahe ? m : TL, TX0 + .3, 17, TZ0 + .3, TX1 - .3, TY, TZ1 - .3, HA);
    for (const [y, c] of [[17, TL], [TY, RA]]) P.plokk(c, TX0 - .2, y - .25, TZ0 - .2, TX1 + .2, y, TZ1 + .2, c);
    for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2 + PI / 8, x = TX + Math.sin(a) * 3.4, z = TZ + Math.cos(a) * 3.4; P.plokk(RA, x - .1, TY, z - .1, x + .1, TY + 3.2, z + .1, null); }
    const k = (r, y, i) => { const a = i / 8 * PI * 2 + PI / 8; return [TX + Math.sin(a) * r, y, TZ + Math.cos(a) * r]; };
    for (let i = 0; i < 8; i++) { const R = [[4, 3.2], [3.5, 4.4], [2.4, 5.3], [.9, 5.8], [.25, 6.6], [.05, 8.2]]; for (let j = 0; j < 5; j++) { P.nel(j < 3 ? HA : RA, k(R[j][0], TY + R[j][1], i), k(R[j][0], TY + R[j][1], i + 1), k(R[j + 1][0], TY + R[j + 1][1], i + 1), k(R[j + 1][0], TY + R[j + 1][1], i)); } P.nel(TU, k(4, TY + 3.2, i + 1), k(4, TY + 3.2, i), k(.1, TY + 3.2, i), k(.1, TY + 3.2, i + 1)); }
    if (!lahe) return;
    for (const [a, x, z] of [[0, TX, TZ1], [-H2, TX0, TZ], [PI, TX, TZ0], [H2, TX1, TZ]]) { for (const y of [5, 9.5, 14]) if (a || y > 9) P.lapp(C.aken, x, y, z, a, 1.1, 1.9); P.lapp(C.auk, x, 17.8, z, a, 1.3, 2.4, -.24); }
  };
  const kere = (P, lahe) => {
    const M = lahe ? KIVI : PK, VA = VL;
    const Y = 9;
    P.sein(M, 16, -15, 28.3, -15, -1, Y); P.sein(M, 31.4, -15, 55, -15, -1, Y); P.sein(M, 28.3, -15, 31.4, -15, 3.4, Y);
    P.sein(M, 55, -15, 55, -53.4, -1, Y); P.sein(M, 55, -53.4, 16, -53.4, -1, Y); P.sein(M, 16, -53.4, 16, -15, -1, Y);
    P.sein(M, 41, -27, 31.4, -27, -1, Y); P.sein(M, 30, -39.4, 41, -39.4, -1, Y); P.sein(M, 41, -39.4, 41, -27, -1, Y); P.sein(M, 30, -29, 30, -39.4, -1, Y);
    P.sein(M, 28.3, -15, 28.3, -29, -1, 3.4); P.sein(M, 31.4, -27, 31.4, -15, -1, 3.4); P.sein(M, 28.3, -29, 30, -29, -1, 3.4);
    P.sein(M, 30, -27, 30, -29, 3.4, Y); P.sein(M, 31.4, -27, 30, -27, 3.4, Y);
    P.nel(PU, [28.3, 3.4, -29], [31.4, 3.4, -29], [31.4, 3.4, -15], [28.3, 3.4, -15]);
    rong(P, PN, [15.5, -53.9, 55.5, -14.5], [23, -46.4, 48, -21], [30.3, -39.1, 40.7, -27.3], Y, 4.6);
    torn(P, lahe);
    P.plokk(VA, -40, -1, -53.4, 6, 6.5, -39, null); P.viil(TL, -40, -53.4, 6, -39, 6.5, 4.2, 'x', VA);
    P.plokk(M, 6, -1, -53.4, 16, 7.5, -42.7, null); P.viil(TL, 6, -53.4, 16, -42.7, 7.5, 3.5, 'x', M);
    P.plokk(VA, -54, -1, -53.5, -40, 6.5, -29.5, null); P.viil(TL, -54, -53.5, -40, -29.5, 6.5, 5, 'z', VA);
    P.plokk(M, -54, -1, -16, -41, 4.6, 18.5, null); P.viil(TL, -54, -16, -41, 18.5, 4.6, 5.2, 'z', M);
    P.plokk(VA, -25, -1, 36, -5, 4.4, 51, null); P.plokk(VA, 1, -1, 36, 19, 4.4, 51, null); P.sein(VA, -5, 36, 1, 36, 3.3, 4.4); P.sein(VA, 1, 51, -5, 51, 3.3, 4.4);
    P.nel(PU, [-5, 3.3, 36], [1, 3.3, 36], [1, 3.3, 51], [-5, 3.3, 51]); P.viil(PN, -25, 36, 19, 51, 4.4, 4.8, 'x', VA);
    for (const [x0, z0, x1, z1] of [[-54.5, 18.5, -53.5, 50.6], [-54.5, -29.5, -53.5, -16], [-54.5, 50.1, -25, 51.1], [19, 50.5, 54.8, 51.5], [53.6, 3, 54.6, 51.5], [53.6, -15, 54.6, -10.8]]) {
      const x = x1 - x0 > z1 - z0, L = x ? x1 - x0 : z1 - z0, n = lahe ? Math.ceil(L / 3.5) : 1;
      for (let i = 0; i < n; i++) { const a = i * L / n, b = a + L / n, h = lahe ? 2.6 + (i * 7 % 5) * .28 : 3; P.plokk(M, x ? x0 + a : x0, -2, x ? z0 : z0 + a, x ? x0 + b : x1, h, x ? z1 : z0 + b); }
    }
  };
  const akenrida = (P, u, x0, z0, x1, z1, y, n, w = 1.2, h = 1.9) => { const L = Math.hypot(x1 - x0, z1 - z0), a = Math.atan2(z0 - z1, x1 - x0); for (let i = 0; i < n; i++) { const k = (i + .5) / n; P.lapp(u, x0 + (x1 - x0) * k, y, z0 + (z1 - z0) * k, a, w, h); } };

  Koht({
    id: 'poltsamaa_loss', nimi: 'Põltsamaa loss', x: 72193.6, z: 84681.8, a: -.675, r: 80, kaugus: 600, etak: [238312, 230302, 238309, 229566], takso: [72135, 84753, 2.48],
    valis(K) {
      pildid(K); const P = Pliiats(K), G = () => K.G, o = K.o, V = (x, y, z) => { const [X, Z] = K.linna(x, z); return G().V(X, K.g.position.y + y, Z); };
      const maa = (x, z) => K.G?.W?.ground ? K.G.W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      kere(P, 1);
      for (const [y, u] of [[1.6, C.aken], [5.4, C.auk]]) { akenrida(P, u, 16, -15, 28.3, -15, y, 3); akenrida(P, u, 31.4, -15, 55, -15, y, 6); akenrida(P, u, 55, -15, 55, -53.4, y, 9); akenrida(P, u, 55, -53.4, 16, -53.4, y, 9); akenrida(P, u, 30, -39.4, 41, -39.4, y, 3); akenrida(P, u, 41, -39.4, 41, -27, y, 3); akenrida(P, u, 30, -29, 30, -39.4, y, 2); }
      akenrida(P, C.auk, 16, -53.4, 16, -23.6, 1.6, 6); akenrida(P, C.auk, 16, -53.4, 16, -23.6, 5.4, 6);
      akenrida(P, C.aken, -40, -39, 6, -39, .9, 12); akenrida(P, C.aken, -40, -39, 6, -39, 3.9, 12, 1, 1.5); akenrida(P, C.aken, 6, -53.4, -40, -53.4, 1.4, 10); akenrida(P, C.aken, -40, -29.5, -54, -29.5, 1.2, 4); akenrida(P, C.aken, -54, -53.5, -54, -29.5, 1.4, 6);
      akenrida(P, C.aken, -41, 18.5, -41, 6, 1.4, 3, 1, 1.4); akenrida(P, C.aken, -41, -2, -41, -16, 1.4, 3, 1, 1.4); akenrida(P, C.aken, -54, -16, -54, 18.5, 1.4, 7, 1, 1.4);
      akenrida(P, C.aken, 19, 36, 13, 36, 1, 2); akenrida(P, C.aken, 7, 36, 1, 36, 1, 2); akenrida(P, C.aken, -5, 36, -25, 36, 1, 6); akenrida(P, C.aken, -25, 51, -5, 51, 1, 5); akenrida(P, C.aken, 1, 51, 19, 51, 1, 5);
      P.lapp(C.uks, -41, 0, 2, H2, 2.6, 3.5); P.lapp(C.vein, -41, 3.65, 2, H2, 4, .9, .08); P.lapp(C.uks, 10, 0, 36, PI, 2.4, 3.3); P.lapp(C.koda, 10, 3.4, 36, PI, 4, .9, .08);
      P.lapp(C.hoov, -2, 3.35, 51, 0, 3.6, .9, .09); P.lapp(C.uks, TX, 0, TZ1, 0, 2.2, 3.2); P.lapp(C.torn, TX, 3.4, TZ1, 0, 3.4, .85, .08); P.lapp(C.uks, -14, 0, -39, 0, 2.2, 3.1, .08);
      const tk = (x0, z0, x1, z1, h = 9, y0 = -2) => K.takista(x0, y0, z0, x1, h, z1);
      tk(16, -23.6, 28.3, -15); tk(31.4, -29, 55, -15); tk(16, -53.4, 55, -39.4); tk(16, -39.4, 30, -29); tk(16, -29, 28.3, -23.6); tk(41, -39.4, 55, -29); tk(31.4, -29, 41, -27); tk(15.4, -23.6, 24.6, -14.4, 20);
      tk(-40, -53.4, 6, -39); tk(6, -53.4, 16, -42.7); tk(-54, -53.5, -40, -29.5); tk(-54, -16, -41, 18.5); tk(-25, 36, -5, 51, 5); tk(1, 36, 19, 51, 5);
      for (const [x0, z0, x1, z1] of [[-54.5, 18.5, -53.5, 50.6], [-54.5, -29.5, -53.5, -16], [-54.5, 50.1, -25, 51.1], [19, 50.5, 54.8, 51.5], [53.6, 3, 54.6, 51.5], [53.6, -15, 54.6, -10.8]]) tk(x0, z0, x1, z1, 3.5);
      { const x = -22, z = -31; P.plokk(PU, x - 7, -.3, z - 5, x + 7, .45, z + 3, 0x9a7a50); for (const q of [-6.6, 6.6]) { P.plokk(PU, x + q - .2, .45, z - 4.8, x + q + .2, 4.6, z - 4.4, null); P.plokk(PU, x + q - .2, .45, z + .8, x + q + .2, 5.4, z + 1.2, null); } P.plokk(0x8a6a44, x - 6.8, .45, z - 4.9, x + 6.8, 4.4, z - 4.6, PU);
        P.nel(KT, [x - 7.4, 5.7, z + 1.8], [x + 7.4, 5.7, z + 1.8], [x + 7.4, 4.5, z - 5.2], [x - 7.4, 4.5, z - 5.2]); P.nel(0xa8845a, [x - 7.4, 4.45, z - 5.2], [x + 7.4, 4.45, z - 5.2], [x + 7.4, 5.65, z + 1.8], [x - 7.4, 5.65, z + 1.8]);
        K.pind(x - 7, z - 4.6, x + 7, z + 3, .45); tk(x - 6.8, z - 5, x + 6.8, z - 4.5, 4.4); for (const q of [-6.6, 6.6]) { tk(x + q - .2, z + .8, x + q + .2, z + 1.2, 5); }
        K.tegu({ id: 'laul', x, z: z + .5, r: 2.2, y: .45, label: 'Laula lavalt', fn: () => { const g = G(), n = o.laul = (o.laul || 0) + 1; g.fx?.('choir'); g.say(g.P, ['MU ISAMAA... edasi ei mäleta', 'LAAAA. kaja laulis paremini', 'üks vares plaksutas', 'kogu hoov on minu', 'hääl läks ära. õnneks'][(n - 1) % 5], 3); if (n == 1) g.add(60, 'laulsid lossihoovis'); } }); }
      for (const [x, z] of [[-26, -19], [-19, -19], [-12, -19]]) K.asi('pink', x, z, PI, {});
      { for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; K.kastR(Math.sin(a) * 1.05, -2 + Math.cos(a) * 1.05, a, .46, .14, -.2, .85, K.mat(0x8c867a), false); } P.nel(0x1c2830, [-.9, .1, -1.1], [.9, .1, -1.1], [.9, .1, -2.9], [-.9, .1, -2.9]); for (const q of [-1.15, 1.15]) P.plokk(TU, q - .08, 0, -2.08, q + .08, 2.4, -1.92, TU); P.viil(TL, -1.4, -2.8, 1.4, -1.2, 2.4, .7, 'x', PU, 0); K.ring(0, -2, 1.2, -1, 1);
        K.tegu({ id: 'kaev', x: 0, z: -.3, r: 1.4, label: 'Viska münt', fn: () => { const g = G(); if (!g.maksa(1)) return g.say(g.P, 'mündid otsas', 2); const n = o.kaev = (o.kaev || 0) + 1; g.fx?.('splash'); g.puff?.(V(0, 1, -2), 6, 0x9ad0e0); g.say(g.P, ['soovisin, et Opel käivituks', 'soovisin õlut. veel', 'kaev ütles plõks', 'ordurüütel vist viskas tagasi'][(n - 1) % 4], 3); g.add(20, 'viskasid mündi kaevu'); } }); }
      { const x = -10, z = 30, m = (g, c, px, py, pz, rx = 0, rz = 0) => { const q = K.mesh(g, K.mat(c), px, py, pz); q.rotation.set(rx, 0, rz); return q; }; m(new T.CylinderGeometry(.2, .3, 2.2, 10), 0x2a2c2e, x, .9, z, -H2 + .12); for (const q of [-.45, .45]) m(new T.CylinderGeometry(.55, .55, .14, 12), PU, x + q, .55, z + .3, 0, H2); m(new T.BoxGeometry(.6, .25, 1.6), TU, x, .55, z + .5); K.takista(x - .6, -1, z - 1.1, x + .6, 1.3, z + 1.3);
        K.tegu({ id: 'kahur', x, z: z + 2, r: 1.4, label: 'Tulista kahurit', fn: () => { const g = G(), n = o.kahur = (o.kahur || 0) + 1; g.fx?.(n % 3 ? 'clank' : 'big'); g.puff?.(V(x, 1.1, z - 1.4), n % 3 ? 3 : 25, 0xb8b4ac); g.say(g.P, n % 3 ? ['klõpsti. tühi', 'püssirohi on muuseumis'][n % 3 - 1] : 'PAUH. tuvid on solvunud', 2.6); if (n == 3) g.add(70, 'lasid lossi kahurist'); } }); }
      { const x = 11, z = 29; K.asi('letid', x, z, PI, {}); for (let i = 0; i < 5; i++) K.mesh(new T.CylinderGeometry(.09 + i % 2 * .04, .07, .24 + i % 3 * .06, 8), K.mat([0x9a5a34, 0x3a6a7a, 0x8a3a2a][i % 3]), x - .8 + i * .4, 1.1, z);
        const pott = K.inimene({ x, z: z + .9, a: PI, nimi: 'pottsepp Tiiu', pose: 'seisab', jutt: ['kõik kruusid on käsitsi', 'see viltune on kõige kallim', 'ära koputa, koputa oma pead', 'savi on kannatlik. mina mitte'], look: { top: 0x8a5a3a, hair: 0x7a4a2a, age: 46, female: 1 } });
        K.tegu({ id: 'kruus', x, z: z - 1.3, r: 1.4, label: 'Osta savikruus (6 €)', fn: () => { const g = G(); if (!g.maksa(6)) return g.say(pott, 'raha enne', 2); g.fx?.('cash'); g.say(pott, K.pick(['sobib õllele ka', 'sangaga. see on boonus', 'ära kukuta. no nii']), 2.4); g.add(o.kruus ? 10 : 80, 'ostsid savikruusi'); o.kruus = 1; } }); }
      const juht = K.inimene({ x: -6, z: 18, a: .3, nimi: 'giid Margus', pose: 'seisab', jutt: ['1272 tehti algust, siiamaani pooleli', 'katus saadi peale. 80 aastat ootas', 'torn on seitse korrust. trepp on aus', 'veinikelder on vasakut kätt. sa juba tead'], look: { top: 0x2e4a6a, hair: 0x5a4a3a, age: 38 } });
      K.tegu({ id: 'giid', x: -6, z: 19.4, r: 1.5, label: 'Küsi lossist', fn: () => { const g = G(), n = o.giid = (o.giid || 0) + 1; g.say(juht, ['ordu ehitas, rootslased tegid koduks', 'kirik on vana suurtükitorni sees', '1941 põles. nüüd on korras, enamvähem', 'kummitus on küll. ta on puhkusel'][(n - 1) % 4], 3.2); if (n == 4) g.add(50, 'kuulasid giidi lõpuni'); } });
      K.tegu({ id: 'sisehoov', x: 35, z: -33, r: 3, label: 'Hüüa varemetes', fn: () => { const g = G(), n = o.kaja = (o.kaja || 0) + 1; g.say(g.P, 'HALLOOO', 1.6); g.hiljem?.(1.2, () => g.say(g.P, ['kaja: ...looo', 'kaja: mine koju', 'kaja: õlut pole'][(n - 1) % 3], 2.6)); if (n == 1) g.add(40, 'ärritasid varemeid'); } });
      P.lopp();
      K.uks(-41, 2, H2, { to: 'vein', label: 'Lasku veinikeldrisse', w: 2.6 }); K.uks(10, 36, PI, { to: 'koda', label: 'Astu töökotta', w: 2.4 }); K.uks(TX, TZ1, 0, { to: 'torn', label: 'Roni torni', w: 2.2 });
    },
    kauge(K) { World.ground(72193.6, 84681.8); const P = Pliiats(K); kere(P, 0); P.lopp(); },
    sees: {
      vein: { h: 4.2, valgus: { taevas: 0xe8c8a0, maa: 0x4a3828, jou: .8 }, tee(K) {
        pildid(K); const P = Pliiats(K), G = () => K.G, o = K.o, X0 = -53.4, X1 = -41.6, Z0 = -15.4, Z1 = 17.9, XM = (X0 + X1) / 2, TL2 = 0x8a5a42;
        K.pind(X0, Z0, X1, Z1, 0);
        for (let i = 0; i < 12; i++) P.nel(i % 2 ? 0x6e6258 : 0x665a50, [X0, 0, Z1 - i * (Z1 - Z0) / 12], [X1, 0, Z1 - i * (Z1 - Z0) / 12], [X1, 0, Z1 - (i + 1) * (Z1 - Z0) / 12], [X0, 0, Z1 - (i + 1) * (Z1 - Z0) / 12]);
        P.sein(KIVI, X0, Z1, X0, Z0, 0, 2.2); P.sein(KIVI, X1, Z0, X1, Z1, 0, 2.2); P.sein(KIVI, X0, Z0, X1, Z0, 0, 2.2); P.sein(KIVI, X1, Z1, X0, Z1, 0, 2.2);
        const v = i => { const q = PI - i / 8 * PI; return [XM + Math.cos(q) * (X1 - X0) / 2, 2.2 + Math.sin(q) * 1.9]; };
        for (let i = 0; i < 8; i++) { const [ax, ay] = v(i), [bx, by] = v(i + 1); P.nel(TL2, [ax, ay, Z0], [bx, by, Z0], [bx, by, Z1], [ax, ay, Z1]); P.kolm(KIVI, [XM, 2.2, Z0], [bx, by, Z0], [ax, ay, Z0]); P.kolm(KIVI, [XM, 2.2, Z1], [ax, ay, Z1], [bx, by, Z1]); for (const z of [-7.5, 1, 9.5]) P.nel(0x9a9284, [ax * .998 + XM * .002, ay - .08, z - .3], [bx * .998 + XM * .002, by - .08, z - .3], [bx * .998 + XM * .002, by - .08, z + .3], [ax * .998 + XM * .002, ay - .08, z + .3]); }
        K.takista(X0 - .4, -1, Z0, X0, 5, Z1); K.takista(X1, -1, Z0, X1 + .4, 5, Z1); K.takista(X0, -1, Z0 - .4, X1, 5, Z0); K.takista(X0, -1, Z1, X1, 5, Z1 + .4);
        P.lapp(C.uks, X1, 0, 2, -H2, 2.6, 3); P.lapp(C.vein, XM, 2.5, Z0, 0, 3.6, .8, .06);
        const vaat = (x, y, z) => { const m = K.mesh(new T.CylinderGeometry(.62, .62, 1.5, 12), K.mat(PU), x, y, z); m.rotation.z = H2; for (const q of [-.55, 0, .55]) { const r = K.mesh(new T.CylinderGeometry(q ? .645 : .7, q ? .645 : .7, .1, 12), K.mat(RA), x + q, y, z); r.rotation.z = H2; } };
        for (let i = 0; i < 9; i++) { const z = -13 + i * 1.55; vaat(X0 + .85, .68, z); if (i % 2 == 0 && i < 8) vaat(X0 + .85, 1.8, z + .78); } K.takista(X0, 0, -13.7, X0 + 1.65, 2.4, .2);
        for (const z of [5, 8, 11]) { P.plokk(TU, X0, 0, z, X0 + .6, 2, z + 2.4, TU); for (let j = 0; j < 4; j++) for (let k = 0; k < 7; k++) { const m = K.mesh(new T.CylinderGeometry(.07, .07, .3, 6), K.mat([0x2a4a22, 0x4a1a1e, 0x6a4a18][(j + k) % 3]), X0 + .66, .35 + j * .45, z + .25 + k * .32); m.rotation.z = H2; } K.takista(X0, 0, z, X0 + .85, 2, z + 2.4); }
        K.asi('baarilett', XM, -10.5, 0, { w: 3.4 }); const som = K.inimene({ x: XM, z: -11.6, a: 0, nimi: 'keldrimeister Aadu', pose: 'seisab', jutt: ['Põltsamaa vein. marjast, mitte viinamarjast', 'nuusuta enne, kurda pärast', 'vanad pudelid on klaasi taga. sinu eest', 'kolmas klaas on juba ajalugu'], look: { top: 0x4a1c22, hair: 0x9a9a9a, age: 62 } });
        if (G()?.item) G().item.poltsamaa_vein = { n: 'klaas veini', joob: 10, make: () => { const g = new T.Group(); for (const [r0, r1, h, y, c] of [[.045, .025, .09, .13, 0x7a1630], [.008, .008, .09, .045, 0xd8e0e4], [.035, .035, .008, 0, 0xd8e0e4]]) { const m = new T.Mesh(new T.CylinderGeometry(r0, r1, h, 8), K.mat(c)); m.position.y = y; g.add(m); } return g; } };
        for (const [i, [id, label, hind, utle]] of [['rabarber', 'Proovi rabarberiveini (2 €)', 2, 'hapu nagu ämm'], ['sostar', 'Proovi sõstraveini (3 €)', 3, 'must, magus, ohtlik'], ['ounaveini', 'Proovi õunaveini (2 €)', 2, 'õun, aga täiskasvanud']].entries()) K.tegu({ id, x: XM - 1.3 + i * 1.3, z: -9.4, r: .8, label, fn: () => { const g = G(); if (!g.maksa(hind)) return g.say(som, 'proov maksab', 2); g.drink('poltsamaa_vein'); g.say(som, utle, 2.4); (o.maitsed ||= {})[id] = 1; if (Object.keys(o.maitsed).length == 3 && !o.koik) { o.koik = 1; g.add(120, 'maitsesid terve keldri läbi'); } } });
        K.tegu({ id: 'vaat', x: X0 + 2.3, z: -6, r: 1.4, label: 'Koputa vaati', fn: () => { const g = G(), n = o.kopp = (o.kopp || 0) + 1; g.fx?.('hit'); g.say(g.P, ['tümm. täis', 'tõmm. ka täis', 'kõmm. tühi. kahtlane', 'keegi koputas vastu'][(n - 1) % 4], 2.4); if (n == 4) g.add(40, 'koputasid vaadid läbi'); } });
        K.tegu({ id: 'vanad', x: X0 + 1.7, z: 9.2, r: 1.4, label: 'Vaata vanu pudeleid', fn: () => { const g = G(); g.say(g.P, K.pick(['1936. vanem kui vanaema kapp', 'silt on ilusam kui minu pass', 'keegi pole julgenud avada']), 2.8); if (!o.vanad) { o.vanad = 1; g.add(30, 'vaatasid vanu pudeleid'); } } });
        for (const z of [8, 13]) { K.asi('laud_ymar', -44.2, z, 0, {}); for (const q of [-1, 1]) { K.asi('taburet', -44.2 + q * .9, z, 0, {}); K.iste(-44.2 + q * .9, z, -q * H2, { h: .45 }); } K.mesh(new T.CylinderGeometry(.04, .04, .18, 6), K.mat(0xf0e0b0, { emissive: 0xffb050 }), -44.2, .9, z); }
        K.inimene({ x: -45.1, z: 13, a: H2, nimi: 'turist Raivo', pose: 'istub', jutt: ['ma tulin ainult vaatama', 'buss läks tund aega tagasi', 'see on uurimistöö'], look: { top: 0x3a6a4a, hair: 0x6a5a4a, age: 51 }, y: 0 });
        for (const z of [-10, -1, 9]) K.valgus(XM, 3.4, z, 0xffc078, 7, 12);
        P.lopp(); K.uks(X1, 2, -H2, { to: null, label: 'Mine õue', w: 2.6 });
      } },
      koda: { h: 3.6, valgus: { taevas: 0xfff2dc, maa: 0x7a6650 }, tee(K) {
        pildid(K); const P = Pliiats(K), G = () => K.G, o = K.o, X0 = 1.5, X1 = 18.5, Z0 = 36.4, Z1 = 50.5, H = 3.5;
        K.pind(X0, Z0, X1, Z1, 0);
        for (let i = 0; i < 14; i++) { const a = X0 + i * (X1 - X0) / 14, b = a + (X1 - X0) / 14; P.nel(i % 2 ? 0x8a6a48 : 0x826242, [a, 0, Z1], [b, 0, Z1], [b, 0, Z0], [a, 0, Z0]); }
        for (const [a, b, c, d] of [[X0, Z1, X0, Z0], [X1, Z0, X1, Z1], [X0, Z0, X1, Z0], [X1, Z1, X0, Z1]]) { P.sein(VL, a, b, c, d, 1, H); P.sein(KIVI, a, b, c, d, 0, 1); }
        P.nel(0xc8b48c, [X0, H, Z0], [X1, H, Z0], [X1, H, Z1], [X0, H, Z1]); for (const x of [5, 8.5, 12, 15.5]) P.plokk(TU, x - .12, H - .22, Z0, x + .12, H - .01, Z1, null);
        K.takista(X0 - .4, -1, Z0, X0, 5, Z1); K.takista(X1, -1, Z0, X1 + .4, 5, Z1); K.takista(X0, -1, Z0 - .4, X1, 5, Z0); K.takista(X0, -1, Z1, X1, 5, Z1 + .4);
        P.lapp(C.uks, 10, 0, Z0, 0, 2.4, 3); for (const x of [4, 7, 13, 16]) { P.lapp(C.aken, x, 1.1, Z1, PI, 1.2, 1.7); }
        const tk = (g, c, x, y, z, rx = 0, ry = 0, rz = 0) => { const m = K.mesh(g, K.mat(c), x, y, z); m.rotation.set(rx, ry, rz); return m; };
        const ketas = K.lahti(new T.Group()); ketas.position.set(4, .82, 40); K.g.add(ketas); const savi = new T.Mesh(new T.CylinderGeometry(.09, .17, .3, 9), K.mat(0x9a6a48)); savi.position.y = .17; ketas.add(savi, new T.Mesh(new T.CylinderGeometry(.34, .34, .05, 14), K.mat(0x55585c))); const nupp = new T.Mesh(new T.BoxGeometry(.07, .07, .07), K.mat(0x8a5a38)); nupp.position.set(.11, .2, 0); ketas.add(nupp);
        P.plokk(PU, 3.7, 0, 39.7, 4.3, .8, 40.3, PU); K.takista(3.6, 0, 39.6, 4.4, 1, 40.4);
        for (let j = 0; j < 3; j++) { P.plokk(PU, X0, .7 + j * .6, 43, X0 + .45, .76 + j * .6, 47, PU); for (let i = 0; i < 8; i++) tk(new T.CylinderGeometry(.11, .08, .2 + (i + j) % 3 * .08, 8), [0x9a5a34, 0x3a6a7a, 0x8a3a2a, 0xd8cca8][(i + j * 3) % 4], X0 + .24, .87 + j * .6, 43.3 + i * .48); } K.takista(X0, 0, 43, X0 + .5, 2.4, 47);
        const potter = K.inimene({ x: 4, z: 41, a: PI, nimi: 'õpipoiss Kert', pose: 'tootab', jutt: ['neljas kauss täna. kolm on tuhatoosid', 'savi läks lakke. vaata üles', 'käed peavad märjad olema, nina kuiv'], look: { top: 0xb8a080, hair: 0xc08a3a, age: 22 } });
        let keerab = 0; K.tegu({ id: 'savi', x: 4, z: 38.7, r: 1.2, label: 'Vooli potti', fn: () => { const g = G(), n = o.pott = (o.pott || 0) + 1; keerab = 4; g.fx?.('swing'); g.say(potter, ['rahulikult... RAHULIKULT', 'see on vaas. olgu, tuhatoos', 'sul on anne. veider anne', 'see seisab püsti!'][(n - 1) % 4], 3); if (n == 4) { g.add(100, 'voolisid poti, mis seisab püsti'); g.fx?.('pick'); } } });
        P.plokk(0x8a4a38, 14.6, 0, 47.6, 17.6, 2.2, Z1, 0x6a3a2c); P.plokk(0x7a4434, 15.6, 2.2, 48.6, 16.6, H, Z1, null); tk(new T.CircleGeometry(.5, 12), 0x201008, 16.1, 1.15, 47.58, 0, PI); K.mesh(new T.CircleGeometry(.36, 12), K.mat(0xffa030, { emissive: 0xff7010 }), 16.1, 1.15, 47.56).rotation.y = PI; K.takista(14.6, 0, 47.6, 17.6, 2.4, Z1); K.valgus(16.1, 1.4, 46.8, 0xff8830, 6, 7);
        const klaas = K.inimene({ x: 14.2, z: 46.6, a: .9, nimi: 'klaasimeister Liina', pose: 'seisab', jutt: ['1100 kraadi. ära nuusuta', 'klaas ei anna teist võimalust', 'ma puhun, sina imetle'], look: { top: 0x3a3a44, hair: 0x2a1a10, age: 34, female: 1 } });
        const mull = K.lahti(new T.Mesh(new T.SphereGeometry(.1, 10, 8), K.mat(0x60c0d8, { transparent: true, opacity: .75 }))); mull.position.set(13.2, 1.25, 45.4); K.g.add(mull); const toru = tk(new T.CylinderGeometry(.018, .018, 1.3, 6), 0x55585c, 13.2, 1.25, 45.95, H2);
        let suurus = o.mull || 1; mull.scale.setScalar(suurus);
        K.tegu({ id: 'puhu', x: 13.2, z: 44.6, r: 1.2, label: 'Puhu klaasi', fn: () => { const g = G(); suurus += .35; g.fx?.('swing'); if (suurus > 2.3) { suurus = 1; g.fx?.('smash'); g.puff?.((([X, Z]) => g.V(X, K.g.position.y + 1.3, Z))(K.linna(13.2, 45.4)), 14, 0x90d8e8); g.say(klaas, 'see oli viimane kord. jälle', 2.6); g.add(30, 'puhusid klaasi puruks'); } else g.say(klaas, suurus > 1.8 ? 'aitab küll. või veel v' : K.pick(['veel natuke', 'tasa', 'põsed punni']), 2); o.mull = suurus; mull.scale.setScalar(suurus); } });
        K.asi('tookoda_pink', 15, 37.4, 0, {}); for (let i = 0; i < 6; i++) tk(new T.BoxGeometry(.06, .4 + i % 3 * .1, .04), i % 2 ? 0x55585c : PU, 13.8 + i * .35, 1.8, Z0 + .04);
        K.tegu({ id: 'puu', x: 15, z: 38.9, r: 1.2, label: 'Voola puulusikas', fn: () => { const g = G(), n = o.lusikas = (o.lusikas || 0) + 1; g.fx?.('crank'); g.say(g.P, ['pind sõrmes', 'sellest saab lusikas. või kiil', 'lusikas! auguga, aga lusikas'][(n - 1) % 3], 2.6); if (n == 3) g.add(70, 'voolisid lusika'); } });
        K.asi('laud', 7, 47.5, 0, {}); for (let i = 0; i < 5; i++) tk(new T.TorusGeometry(.1, .03, 5, 10), [0xc03a3a, 0x3a5aa0, 0xd8a830][i % 3], 6.4 + i * .3, .82, 47.5, H2);
        const memm = K.inimene({ x: 7, z: 48.6, a: PI, nimi: 'kangur Õie', pose: 'seisab', jutt: ['vöökiri on salasõnum', 'siin on kudumid, mitte õlu', 'kolm kuud ühe vöö peal'], look: { top: 0x8a2a3a, hair: 0xd8d8d8, age: 71, female: 1 } });
        K.tegu({ id: 'voo', x: 7, z: 46.4, r: 1.2, label: 'Proovi vööd', fn: () => { const g = G(); g.say(memm, K.pick(['kõht ette, siis mahub', 'sobib. ära nüüd hinga', 'see oli lapse oma']), 2.4); if (!o.voo) { o.voo = 1; g.add(30, 'proovisid rahvariidevööd'); } } });
        K.tick(dt => { if (keerab > 0) { keerab -= dt; ketas.rotation.y += dt * 9; } });
        K.valgus(5, 3, 42, 0xfff0d0, 6, 11); K.valgus(12, 3, 41, 0xfff0d0, 6, 11);
        P.lopp(); K.uks(10, Z0, 0, { to: null, label: 'Mine õue', w: 2.4 });
      } },
      torn: { h: 3.2, valis: true, auk: false, valgus: { taevas: 0xeaf0ff, maa: 0x8a8070 }, tee(K) {
        const G = () => K.G, o = K.o, y = TY + .05;
        K.pind(TX0 + .3, TZ0 + .3, TX1 - .3, TZ1 - .3, y); K.box(TX0 + .2, y - .2, TZ0 + .2, TX1 - .2, y - .01, TZ1 - .2, K.mat(HA), false);
        const aed = (x0, z0, x1, z1) => { K.box(x0, y + 1, z0, x1, y + 1.08, z1, K.mat(RA), false); K.takista(x0, y - 1, z0, x1, y + 2, z1); const L = Math.max(x1 - x0, z1 - z0), n = Math.ceil(L / .7); for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0 - .08) * i / n, z = z0 + (z1 - z0 - .08) * i / n; K.box(x, y, z, x + .08, y + 1, z + .08, K.mat(RA), false); } };
        aed(TX0 + .3, TZ0 + .3, TX1 - .3, TZ0 + .42); aed(TX0 + .3, TZ1 - .42, TX1 - .3, TZ1 - .3); aed(TX0 + .3, TZ0 + .3, TX0 + .42, TZ1 - .3); aed(TX1 - .42, TZ0 + .3, TX1 - .3, TZ1 - .3);
        const vaata = (id, x, z, label, read, p, tegi) => K.tegu({ id, x, z, y, r: 1.1, label, fn: () => { const g = G(), n = o[id] = (o[id] || 0) + 1; g.say(g.P, read[(n - 1) % read.length], 3); if (n == 1) g.add(p, tegi); } });
        vaata('kirik', TX1 - 1.1, TZ, 'Vaata kirikut', ['valge torn. kukk otsas', 'kirik on kahuritorni sees', 'kell näitab õlleaega'], 30, 'vaatasid kirikut ülevalt');
        vaata('jogi', TX, TZ0 + 1.1, 'Vaata jõge', ['Põltsamaa jõgi. ujutaks', 'paat v part. kaugelt sama', 'vallikraavis on vesi alles'], 30, 'vaatasid jõge ülevalt');
        vaata('hoov', TX0 + 1.1, TZ, 'Vaata hoovi', ['laululava paistab. keegi laulab valesti', 'seal all on veinikelder', 'inimesed on nagu herned'], 30, 'vaatasid lossihoovi ülevalt');
        K.tegu({ id: 'sylita', x: TX - 2.2, z: TZ1 - 1.1, y, r: 1, label: 'Lase lennuk lendu', fn: () => { const g = G(), n = o.lennuk = (o.lennuk || 0) + 1; g.fx?.('swing'); g.say(g.P, ['maandus giidile pähe', 'lendas Jõgevale', 'kukkus nagu Opeli summuti'][(n - 1) % 3], 3); if (n == 1) g.add(40, 'lasid tornist paberlennuki'); } });
        K.inimene({ x: TX + 2.6, z: TZ + 2.6, y, a: PI * .25, nimi: 'ronija Juku', pose: 'seisab', jutt: ['seitse korrust. jalad on all', 'tuul viis mütsi', 'ma ei karda. hoian lihtsalt kinni'], look: { top: 0xc8502a, hair: 0xb08040, age: 30 } });
        K.uks(TX, TZ1 - .9, PI, { to: null, label: 'Mine alla', w: 1.2, y });
      } }
    }
  });
}
