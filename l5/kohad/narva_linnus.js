// Narva Hermanni linnus: the white 51 m Pikk Hermann with its wooden gallery in the north-west, the square convent house round its yard, the walled north yard, above the river; inside the museum, a spiral stair and the view from the gallery. Frame: the middle of the convent house, +z south, +x towards the river.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X0 = 196693, Z0 = -1421, A = -.2413, B = -16;
  const KR = 0xd9ceb0, VA = 0xf1eee4, KA = 0x8a8272, PU = 0x6e4a2c, TU = 0x3f2a1a, RO = 0xa4492f, RT = 0x5a4034, RA = 0x34343a, KU = 0xc9a03a;
  const Pliiats = K => {
    const M0 = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = M0.get(m); if (!q) M0.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    const kast = (m, x0, y0, z0, x1, y1, z1) => { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); };
    const toru = (m, x, y, z, r0, r1, h, n = 8, a0 = 0) => { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } };
    return { kolm, nel, kast, toru, lopp() { for (const [m, q] of M0) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } } };
  };
  const cell = (x, y, w, h) => { const a = (x + 1) / 512, b = (x + w - 1) / 512, c = 1 - (y + h - 1) / 512, d = 1 - (y + 1) / 512; return [[a, c], [b, c], [b, d], [a, d]]; };
  const C = { aken: cell(0, 0, 80, 128), pilu: cell(80, 0, 32, 128), uks: cell(112, 0, 112, 160), lipp: cell(224, 0, 64, 160), muuseum: cell(0, 168, 320, 56), munt: cell(0, 232, 256, 56), kriips: cell(0, 296, 128, 96), maal: cell(288, 0, 160, 128) };
  let MA, MK, MV;
  const pildid = K => {
    if (MA) return; let s = 11; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    MA = K.tex(512, 512, g => {
      const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, t = (x, y, w, q, z, c) => { g.fillStyle = c; g.font = `bold ${z}px Georgia,serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, x, y, w); };
      F('#fff', 0, 0, 512, 512);
      F('#b9ab8c', 0, 0, 80, 128); F('#232a33', 10, 26, 60, 94); g.fillStyle = '#232a33'; g.beginPath(); g.arc(40, 30, 30, PI, 0); g.fill(); F('#6e4a2c', 37, 4, 6, 116); F('#6e4a2c', 10, 62, 60, 5);
      F('#b9ab8c', 80, 0, 32, 128); F('#1c1c20', 90, 14, 12, 100);
      F('#b9ab8c', 112, 0, 112, 160); g.fillStyle = '#5a3a22'; g.beginPath(); g.moveTo(122, 160); g.lineTo(122, 56); g.arc(168, 56, 46, PI, 0); g.lineTo(214, 160); g.fill(); for (let x = 126; x < 214; x += 15) F('#3f2716', x, 24, 2, 136); F('#222', 122, 70, 92, 7); F('#222', 122, 126, 92, 7); F('#d0a840', 160, 98, 6, 10); F('#d0a840', 172, 98, 6, 10);
      F('#8a2a2a', 224, 0, 64, 160); F('#e8e0c8', 224, 66, 64, 28); F('#d8b050', 246, 30, 20, 24);
      F('#3a2a1c', 0, 168, 320, 56); t(160, 197, 300, 'MUUSEUM · МУЗЕЙ', 30, '#f0dca0');
      F('#e8dcb4', 0, 232, 256, 56); t(128, 261, 240, 'PÕHJAÕU', 32, '#5a2a18');
      F('#c8bc9c', 0, 296, 128, 96); g.strokeStyle = '#4a4030'; g.lineWidth = 3; for (let i = 0; i < 17; i++) { const x = 12 + (i % 6) * 18 + (i % 6 > 4 ? 0 : r() * 3), y = 312 + (i / 6 | 0) * 28; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 4, y + 20); g.stroke(); } t(70, 380, 110, 'olin siin', 18, '#4a4030');
      { const q = g.createLinearGradient(0, 0, 0, 128); q.addColorStop(0, '#8fb0d0'); q.addColorStop(1, '#d8d0b0'); F(q, 288, 0, 160, 128); F('#4a6a8a', 288, 92, 160, 36); F('#f1eee4', 320, 30, 26, 66); F('#6e4a2c', 316, 38, 34, 9); F('#a4492f', 346, 62, 60, 14); F('#d9ceb0', 346, 76, 60, 22); g.strokeStyle = '#7a5c24'; g.lineWidth = 8; g.strokeRect(292, 4, 152, 120); }
    });
    MA.emissive = new T.Color(0xffffff); MA.emissiveMap = MA.map; MA.emissiveIntensity = .08;
    MK = K.tex(256, 256, g => { g.fillStyle = '#b4a98e'; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 20; j++) { let x = -r() * 20; while (x < 256) { const w = 14 + r() * 34, v = r(), c = v < .12 ? [190, 170, 136] : v < .5 ? [206, 197, 172] : [222, 214, 192], q = r() * 16 - 8; g.fillStyle = `rgb(${c.map(k => k + q | 0).join()})`; g.fillRect(x, j * 12.8 + .7, w - 1.4, 11.4); if (x + w > 256) g.fillRect(x - 256, j * 12.8 + .7, w - 1.4, 11.4); x += w; } } });
    MV = K.tex(256, 256, g => { g.fillStyle = '#efece2'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(${r() < .5 ? '150,140,110' : '255,255,255'},${.08 + r() * .14})`; g.fillRect(r() * 250, r() * 250, 3 + r() * 14, 2 + r() * 8); } });
    for (const m of [MK, MV]) m.map.wrapS = m.map.wrapT = T.RepeatWrapping;
  };
  const sein = (P, m, x0, z0, x1, z1, y0, y1) => { const w = Math.hypot(x1 - x0, z1 - z0) / 5, v = y0 / 5, h = (y1 - y0) / 5; P.nel(m, [x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0], [[0, v], [w, v], [w, v + h], [0, v + h]]); };
  const plokk = (P, x0, y0, z0, x1, y1, z1, m = MK, top = KA) => { sein(P, m, x0, z1, x1, z1, y0, y1); sein(P, m, x1, z0, x0, z0, y0, y1); sein(P, m, x1, z1, x1, z0, y0, y1); sein(P, m, x0, z0, x0, z1, y0, y1); P.nel(top, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); };
  const pilt = (P, u, x, y, z, a, w, h, d = .06) => { const c = Math.cos(a), s = Math.sin(a), q = (i, j) => [x + i * c + d * s, y + j, z - i * s + d * c]; P.nel(MA, q(-w / 2, 0), q(w / 2, 0), q(w / 2, h), q(-w / 2, h), u); };
  const viil = (P, x0, z0, x1, z1, y, h, ax, m = RO, o = .5) => {
    if (ax) { const c = (z0 + z1) / 2; P.nel(m, [x0 - o, y, z1 + o], [x1 + o, y, z1 + o], [x1 + o, y + h, c], [x0 - o, y + h, c]); P.nel(m, [x1 + o, y, z0 - o], [x0 - o, y, z0 - o], [x0 - o, y + h, c], [x1 + o, y + h, c]); P.kolm(MK, [x1, y, z1], [x1, y, z0], [x1, y + h, c]); P.kolm(MK, [x0, y, z0], [x0, y, z1], [x0, y + h, c]); }
    else { const c = (x0 + x1) / 2; P.nel(m, [x1 + o, y, z1 + o], [x1 + o, y, z0 - o], [c, y + h, z0 - o], [c, y + h, z1 + o]); P.nel(m, [x0 - o, y, z0 - o], [x0 - o, y, z1 + o], [c, y + h, z1 + o], [c, y + h, z0 - o]); P.kolm(MK, [x0, y, z1], [x1, y, z1], [c, y + h, z1]); P.kolm(MK, [x1, y, z0], [x0, y, z0], [c, y + h, z0]); }
  };
  const hamb = (P, x0, z0, x1, z1, y, m = MK) => { const l = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, l / 2.4 | 0); for (let i = 0; i < n; i++) { const t = (i + .5) / n, x = x0 + (x1 - x0) * t, z = z0 + (z1 - z0) * t, a = Math.abs(x1 - x0) > Math.abs(z1 - z0); plokk(P, x - (a ? .6 : .45), y, z - (a ? .45 : .6), x + (a ? .6 : .45), y + .9, z + (a ? .45 : .6), m, KR); } };
  const Tx = -21, Tz = -8;
  const kere = (P, lahe) => {
    const M = lahe ? MK : KR, V = lahe ? MV : VA, se = lahe ? sein : (P, m, x0, z0, x1, z1, y0, y1) => P.nel(m, [x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0]);
    const pl = (x0, y0, z0, x1, y1, z1, m = M) => { se(P, m, x0, z1, x1, z1, y0, y1); se(P, m, x1, z0, x0, z0, y0, y1); se(P, m, x1, z1, x1, z0, y0, y1); se(P, m, x0, z0, x0, z1, y0, y1); };
    pl(Tx - 6, B, Tz - 6, Tx + 6, 38, Tz + 6, V);
    P.kast(PU, Tx - 8.2, 37.6, Tz - 8.2, Tx + 8.2, 38, Tz + 8.2);
    for (let i = 0; i <= 4; i++) { const u = -8.05 + i * 4.025; for (const [x, z] of [[u, -8.05], [u, 8.05], [-8.05, u], [8.05, u]]) P.kast(TU, Tx + x - .14, 38, Tz + z - .14, Tx + x + .14, 41.6, Tz + z + .14); }
    for (const [x0, z0, x1, z1] of [[-8.15, 8, 8.15, 8.15], [-8.15, -8.15, 8.15, -8], [8, -8, 8.15, 8], [-8.15, -8, -8, 8]]) { P.kast(PU, Tx + x0, 38.95, Tz + z0, Tx + x1, 39.12, Tz + z1); P.kast(PU, Tx + x0, 38.05, Tz + z0, Tx + x1, 38.55, Tz + z1); }
    pl(Tx - 6, 38, Tz - 6, Tx + 6, 41.8, Tz + 6, V);
    P.toru(RT, Tx, 41.6, Tz, 8.8 * Math.SQRT2, .15, 9.4, 4, PI / 4); P.nel(PU, [Tx - 8.8, 41.6, Tz - 8.8], [Tx + 8.8, 41.6, Tz - 8.8], [Tx + 8.8, 41.6, Tz + 8.8], [Tx - 8.8, 41.6, Tz + 8.8]);
    P.kast(RA, Tx - .08, 50.8, Tz - .08, Tx + .08, 53.4, Tz + .08); P.nel(0x2a4a8a, [Tx, 52.9, Tz], [Tx + 1.6, 52.9, Tz], [Tx + 1.6, 53.35, Tz], [Tx, 53.35, Tz]); P.nel(VA, [Tx, 52, Tz], [Tx + 1.6, 52, Tz], [Tx + 1.6, 52.45, Tz], [Tx, 52.45, Tz]); P.nel(RA, [Tx, 52.45, Tz], [Tx + 1.6, 52.45, Tz], [Tx + 1.6, 52.9, Tz], [Tx, 52.9, Tz]);
    pl(-19, B, 2.5, 25, 15, 15.3); viil(P, -19, 2.5, 25, 15.3, 15, 6.5, 1);
    pl(-19, B, -14, -8.5, 15, 2.5); viil(P, -19, -13.6, -8.5, 6, 15, 5.5, 0);
    pl(13, B, -14, 25, 15, 2.5); viil(P, 13, -14, 25, 6, 15, 6, 0);
    pl(-8.5, B, -14, -.5, 10, -10); pl(4, B, -14, 13, 10, -10); pl(-.5, 4, -14, 4, 10, -10); P.nel(KA, [-8.5, 10, -10], [13, 10, -10], [13, 10, -14], [-8.5, 10, -14]);
    if (lahe) { hamb(P, -8.5, -13.6, 13, -13.6, 10); hamb(P, -8.5, -10.4, 13, -10.4, 10); P.nel(TU, [-.5, 4, -10], [4, 4, -10], [4, 4, -14], [-.5, 4, -14]); }
    pl(25, B, -14, 36, 9, -5); P.toru(RO, 30.5, 9, -9.5, 6.1 * Math.SQRT2, .1, 7, 4, PI / 4);
    P.toru(M, -19, B, 15.3, 2.8, 2.8, 34, 8, PI / 8); P.toru(RO, -19, 18, 15.3, 3.3, .05, 5, 8, PI / 8);
    pl(-25, B, -81, -16, 8, -34); pl(-25, B, -30, -16, 8, -14); pl(-25, 5.4, -34, -16, 8, -30); viil(P, -25, -81, -16, -14, 8, 4.5, 0);
    pl(-16, B, -81, 18, 3, -79.8); P.nel(KA, [-16, 3, -79.8], [18, 3, -79.8], [18, 3, -81], [-16, 3, -81]);
    pl(18, B, -81, 19.5, 2.2, -14); P.nel(KA, [18, 2.2, -14], [19.5, 2.2, -14], [19.5, 2.2, -81], [18, 2.2, -81]);
    if (!lahe) return;
    hamb(P, -16, -80.4, 18, -80.4, 3); hamb(P, 18.75, -79, 18.75, -15, 2.2);
    for (const z of [-72, -52, -32]) P.toru(M, 18.75, B, z, 2.4, 2.4, B * -1 + 3.4, 8), P.toru(RO, 18.75, 3.4, z, 2.8, .05, 3, 8);
    for (const y of [3.4, 7.8, 11.6]) {
      for (let x = -15; x <= 22; x += 5.2) pilt(P, C.aken, x, y, 15.3, 0, 1.3, 2.1);
      for (let z = -11; z <= 12; z += 5.6) { pilt(P, C.aken, 25, y, z, H2, 1.3, 2.1); if (z > -1) pilt(P, C.aken, -19, y, z, -H2, 1.3, 2.1); }
    }
    for (const y of [5.2, 9.6]) { for (const z of [-7.5, -3, 0]) { pilt(P, C.aken, -8.5, y, z, H2, 1, 1.7); pilt(P, C.aken, 13, y, z, -H2, 1, 1.7); } for (const x of [-4.5, 8.5]) pilt(P, C.aken, x, y, 2.5, PI, 1.1, 1.8); for (const x of [-12, -4, 9, 17]) pilt(P, C.pilu, x, y, -14, PI, .5, 1.6); }
    for (const [y, k] of [[12, 1], [21, 0], [29, 1], [34.5, 2]]) for (const [a, x, z] of [[0, Tx, Tz + 6], [H2, Tx + 6, Tz], [-H2, Tx - 6, Tz], [PI, Tx, Tz - 6]]) { if (y < 22 && (a == H2 || !a && y < 13)) continue; const c = Math.cos(a), s = Math.sin(a); if (k == 2) for (const i of [-2.2, 2.2]) pilt(P, C.aken, x + i * c, y, z - i * s, a, 1.1, 1.8); else pilt(P, k ? C.pilu : C.aken, x + (k - .5) * c * 2.4, y, z - (k - .5) * s * 2.4, a, k ? .5 : 1, k ? 2 : 1.6); }
    for (const z of [-72, -64, -56, -48, -40, -24, -19]) { pilt(P, C.aken, -16, 4, z, H2, 1, 1.6); pilt(P, C.pilu, -25, 4, z, -H2, .5, 1.6); }
    for (const y of [1, 5]) for (const x of [27.5, 33]) { pilt(P, C.pilu, x, y, -5, 0, .5, 1.8); pilt(P, C.pilu, x, y, -14, PI, .5, 1.8); }
    pilt(P, C.uks, 2, -.2, 2.5, PI, 2.4, 3.6); pilt(P, C.muuseum, 2, 3.7, 2.5, PI, 3.8, .66); for (const x of [-1.4, 5.4]) pilt(P, C.lipp, x, 3, 2.5, PI, 1, 2.6);
    pilt(P, C.munt, -25, 5.6, -32, -H2, 3.6, .8); pilt(P, C.munt, -1.5, 1.6, -81, PI, 4, .88);
    pilt(P, C.lipp, -21, 17, -14, PI, 2.4, 6);
  };
  const O = (x, z) => [X0 + x * Math.cos(A) + z * Math.sin(A), Z0 - x * Math.sin(A) + z * Math.cos(A)];
  const porand = y0 => (x, z) => Math.max(World.ground(...O(x, z)) - y0 + .22, z > -14 ? -.4 : -3);
  const laam = (P, F, x0, z0, x1, z1, s = 3) => { const nx = Math.ceil((x1 - x0) / s), nz = Math.ceil((z1 - z0) / s); for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { const a = x0 + (x1 - x0) * i / nx, b = x0 + (x1 - x0) * (i + 1) / nx, c = z0 + (z1 - z0) * j / nz, d = z0 + (z1 - z0) * (j + 1) / nz; P.nel((i + j) % 2 ? 0x8d877a : 0x827c70, [a, F(a, d), d], [b, F(b, d), d], [b, F(b, c), c], [a, F(a, c), c]); } };
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8), hiljem = (K, s, f) => K.G?.hiljem?.(s, f);
  const tegu = (K, id, x, z, label, fn, y = 0, r = 1.6) => K.tegu({ id, x, z, y, r, label, fn });
  const modu = K => K.G.item.modu ||= { n: 'mõdukann', joob: 1, make() { const g = new T.Group(); World.mesh(new T.CylinderGeometry(.07, .06, .16, 10), K.mat(0x8a5a2a), 0, .08, 0, g); World.mesh(new T.TorusGeometry(.05, .012, 4, 10), K.mat(0x8a5a2a), .08, .08, 0, g); World.mesh(new T.CylinderGeometry(.065, .065, .02, 10), K.mat(0xf2e8c0), 0, .165, 0, g); return g; } };

  Koht({
    id: 'narva_linnus', nimi: 'Narva linnus', x: X0, z: Z0, a: A, r: 95, kaugus: 700, etak: [635013], takso: [196662, -1459, 1.8],
    valis(K) {
      pildid(K); const P = Pliiats(K), y0 = World.ground(X0, Z0), F = porand(y0), G = () => K.G, o = K.o; kere(P, 1);
      laam(P, F, -8.5, -14, 13, 2.5); laam(P, F, -16, -79.8, 18, -14, 3.5); laam(P, F, -25, -34, -16, -30);
      K.pind(-8.5, -14, 13, 2.5, F); K.pind(-16, -80, 18, -14, F); K.pind(-27, -34, -16, -30, F);
      const tk = (x0, z0, x1, z1, y0 = B, y1 = 16) => K.takista(x0, y0, z0, x1, y1, z1);
      tk(-19, 2.5, 25, 15.3); tk(-19, -14, -8.5, 2.5); tk(13, -14, 25, 2.5); tk(-27, -14, -15, -2, B, 40); tk(25, -14, 36, -5); tk(-21.6, 13, -16.4, 17.8);
      tk(-8.5, -14, -.5, -10); tk(4, -14, 13, -10); tk(-25, -81, -16, -34); tk(-25, -30, -16, -14); tk(-16, -81, 18, -79.8, B, 4); tk(18, -81, 19.5, -14, B, 4); for (const z of [-72, -52, -32]) K.ring(18.75, z, 2.4, B, 5);
      K.uks(2, 2.4, PI, { to: 'muuseum', label: 'Astu muuseumi', w: 2.4, y: F(2, 1.4) });
      { const x = 8, z = -3.5, y = F(x, z); P.toru(MK, x, y - .5, z, 1.1, 1.1, 1.4, 10); P.toru(0x20303a, x, y + .91, z, .85, .85, .02, 10); for (const s of [-1, 1]) P.kast(PU, x + s * 1 - .09, y + .9, z - .09, x + s * 1 + .09, y + 2.6, z + .09); P.kast(PU, x - 1.1, y + 2.4, z - .07, x + 1.1, y + 2.54, z + .07); viil(P, x - 1.4, z - 1, x + 1.4, z + 1, y + 2.6, .9, 1, RO, .1); K.ring(x, z, 1.15, y - 1, y + 2);
        tegu(K, 'kaev', 6.3, -3.5, 'Viska münt kaevu', () => { const g = G(); if (!g.maksa(1)) return g.say(g.P, 'taskus ainult prügi', 2); g.fx?.('cash'); hiljem(K, 1.6, () => g.say(g.P, K.pick(['PLUMPS', 'ei kuulnud põhja', 'keegi ütles aitäh']), 2.2)); if (!o.kaev) { o.kaev = 1; g.add(60, 'toitsid kaevu'); } }, y, 1.5); }
      { const x = -6.4, z = -4, y = F(x, z); K.asi('pink', x, z, H2, { y }); K.iste(x, z, H2, { h: .46, y }); }
      const tiit = K.inimene({ x: -5, z: 0, y: F(-5, 0), a: 2.4, nimi: 'piletimüüja Tiit', pose: 'seisab', look: { top: 0x6a2a2a, hair: 0x8a7a5a, age: 52 }, jutt: ['muuseum on uksest sisse', 'torn on viiskümmend üks meetrit', 'trepp on keerdus, pea ka', 'priviet ja tere, pilet sama'] });
      tegu(K, 'torn', -3, -8, 'Vaata torni', () => { const g = G(), n = o.torn = (o.torn || 0) + 1; g.say(g.P, ['kurat kui valge', 'kael jääb kangeks', 'seal üleval on rõdu'][(n - 1) % 3], 2.2); if (n == 1) { g.add(40, 'vaatasid Pikka Hermanni'); hiljem(K, 2.3, () => g.say(tiit, 'tema vaatab vastu', 2.2)); } }, F(-3, -8), 1.8);
      P.lopp();
      let paev = -1; K.tick(() => { const d = World.paevas ?? 1; if (Math.abs(d - paev) > .01) { paev = d; if (!K.G?.P?.f) MA.emissiveIntensity = .06 + (1 - d) * .6; } });
    },
    kauge(K) { World.ground(X0, Z0); const P = Pliiats(K); kere(P, 0); P.lopp(); },
    sees: {
      muuseum: { h: 7, valgus: { taevas: 0xfff0d8, maa: 0x7a6a56 }, tee(K) {
        pildid(K); MA.emissiveIntensity = .5; const P = Pliiats(K), G = () => K.G, o = K.o, x0 = -18, x1 = 24, z0 = 3.7, z1 = 14.2, H = 5.6, tk = (a, b, c, d, y = 1.6) => K.takista(a, 0, b, c, y, d);
        K.pind(x0, z0, x1, z1, 0);
        for (let i = 0; i < 21; i++) for (let j = 0; j < 5; j++) P.nel((i + j) % 2 ? 0x9a8c74 : 0x8a7c66, [x0 + i * 2, 0, z0 + (j + 1) * 2.1], [x0 + (i + 1) * 2, 0, z0 + (j + 1) * 2.1], [x0 + (i + 1) * 2, 0, z0 + j * 2.1], [x0 + i * 2, 0, z0 + j * 2.1]);
        sein(P, MK, x0, z0, x1, z0, 0, 7); sein(P, MK, x1, z1, x0, z1, 0, 7); sein(P, MK, x0, z1, x0, z0, 0, 7); sein(P, MK, x1, z0, x1, z1, 0, 7);
        K.takista(x0 - .5, 0, z0 - .5, x1 + .5, 7, z0); K.takista(x0 - .5, 0, z1, x1 + .5, 7, z1 + .5); K.takista(x0 - .5, 0, z0, x0, 7, z1); K.takista(x1, 0, z0, x1 + .5, 7, z1);
        P.nel(0xe8e2d0, [x0, 6.6, z0], [x1, 6.6, z0], [x1, 6.6, z1], [x0, 6.6, z1]);
        const c = (z0 + z1) / 2, W = (z1 - z0) / 2;
        for (let x = -12; x <= 18; x += 6) for (let i = 0; i < 10; i++) { const p = i => { const q = i / 10 * PI; return [c - Math.cos(q) * W, 3 + Math.sin(q) * 3.5]; }, [az, ay] = p(i), [bz, by] = p(i + 1); P.nel(0xc4b898, [x - .2, ay, az], [x + .2, ay, az], [x + .2, by, bz], [x - .2, by, bz]); P.nel(0xa89c80, [x + .2, ay, az], [x + .2, ay + .35, az], [x + .2, by + .35, bz], [x + .2, by, bz]); P.nel(0xa89c80, [x - .2, ay + .35, az], [x - .2, ay, az], [x - .2, by, bz], [x - .2, by + .35, bz]); }
        for (const x of [-13, -5, 9, 17]) pilt(P, C.aken, x, 1.8, z1, PI, 1.2, 2);
        pilt(P, C.uks, 2, 0, z0, 0, 2.4, 3.4); pilt(P, C.uks, x0, 0, 9, H2, 2.4, 3.4); pilt(P, C.maal, 8, 1.6, z0, 0, 2.6, 2.1); for (const x of [-6, 14]) pilt(P, C.lipp, x, 2, z0, 0, 1.2, 3);
        K.uks(2, z0 + .05, 0, { to: null, label: 'Mine õue', w: 2.4 }); K.uks(x0 + .05, 9, H2, { to: 'trepp', label: 'Mine torni', w: 2.4 });
        P.kast(TU, -9.6, 0, 8, -6.4, .85, 10.4); P.kast(0x6a8a5a, -9.5, .85, 8.1, -6.5, .9, 10.3); P.kast(VA, -9, .9, 8.5, -8.6, 2.1, 8.9); P.toru(RT, -8.8, 2.1, 8.7, .42, .02, .4, 4, PI / 4); P.kast(KR, -8.9, .9, 8.9, -7.4, 1.35, 9.8); P.toru(RO, -8.15, 1.35, 9.35, .95, .02, .35, 4, PI / 4); P.kast(KR, -9, .9, 8.2, -6.9, 1.05, 8.3); P.kast(0x4a6a8a, -6.7, .9, 8.1, -6.5, .92, 10.3); tk(-9.6, 8, -6.4, 10.4);
        const ryy = x => { const z = 12.9, m = 0x9aa2aa; P.kast(TU, x - .5, 0, z - .4, x + .5, .3, z + .4); for (const s of [-.17, .17]) P.toru(m, x + s, .3, z, .11, .13, .85, 7); P.toru(m, x, 1.15, z, .24, .34, .65, 8); for (const s of [-.45, .45]) { P.toru(m, x + s, 1.1, z, .08, .12, .65, 6); P.toru(m, x + s * .9, 1.68, z, .17, .05, .15, 7); } P.toru(m, x, 1.82, z, .2, .18, .25, 8); P.toru(m, x, 2.07, z, .18, .02, .18, 8); P.kast(RA, x - .12, 1.93, z - .21, x + .12, 1.98, z - .17); P.toru(0x8a2a2a, x, 2.22, z, .05, .09, .25, 5); P.kast(PU, x + .6, .3, z - .03, x + .66, 2.6, z + .03); P.toru(m, x + .63, 2.6, z, .09, 0, .35, 4); tk(x - .55, z - .45, x + .7, z + .45, 2); };
        ryy(-3); ryy(-.4);
        { const x = 10, z = 11.6, g = new T.Group(); P.kast(PU, x - .9, .2, z - .5, x + .9, .6, z + .5); for (const s of [-.6, .6]) for (const q of [-.55, .55]) { const w = K.mesh(new T.CylinderGeometry(.32, .32, .14, 10), K.mat(TU), x + q, .32, z + s); w.rotation.x = H2; } const t = K.mesh(new T.CylinderGeometry(.2, .3, 2.2, 10), K.mat(RA), x + .2, .85, z); t.rotation.z = -H2 + .08; for (let i = 0; i < 3; i++) P.toru(0x202024, x - 1.6 + (i % 2) * .3, 0, z - .2 + i * .22, .16, .1, .22, 7); tk(-.2 + x - 1.6, z - .75, x + 1.4, z + .75, 1.2); }
        K.asi('laud_baar', 18.5, 11, 0); for (let i = 0; i < 4; i++) P.toru(0x8a5a2a, 18.2 + (i % 2) * .5, .76, 10.8 + (i >> 1) * .35, .07, .08, .18, 7); P.toru(PU, 20.3, 0, 12.6, .45, .45, 1, 9); P.toru(RA, 20.3, .2, 12.6, .47, .47, .08, 9); K.ring(20.3, 12.6, .5, 0, 1.2);
        P.kast(TU, 22.6, 0, 8.4, 23.4, .48, 9.6); P.kast(TU, 23.3, 0, 8.4, 23.6, 2.1, 9.6); P.kast(0x8a2a2a, 22.65, .48, 8.5, 23.28, .54, 9.5); P.toru(KU, 23.45, 2.1, 9, .25, .05, .35, 6); for (const z of [8.35, 9.53]) P.kast(TU, 22.6, .48, z, 23.3, .75, z + .12); K.iste(22.9, 9, -H2, { h: .52 });
        K.kobar('pink', [[14, 13.6, PI], [6, 13.6, PI], [-14, 13.6, PI]]); K.iste(6, 13.6, PI, { h: .46 }); K.iste(-14, 13.6, PI, { h: .46 });
        const giid = K.inimene({ x: -5.4, z: 11.6, a: PI - .3, nimi: 'giid Larissa', pose: 'seisab', look: { top: 0x2a4a5a, hair: 0x8a3a22, glasses: 1, age: 47, female: 1 }, jutt: ['palun eksponaate mitte lakkuda', 'rüütel oli sinust lühem', 'see kahur on puhkusel', 'orden ehitas, teised parandasid', 'torni uks on seal otsas'] });
        const aita = K.inimene({ x: 18.6, z: 12.6, a: PI, nimi: 'kõrtsmik Sass', pose: 'seisab', look: { top: 0x6a5a3a, hair: 0x4a3a2a, age: 39 }, jutt: ['mõdu on mee oma', 'keskaegne hind, tänane raha', 'troon on proovimiseks', 'kannu võid pärast tuua'] });
        tegu(K, 'makett', -8, 7.3, 'Vaata maketti', () => { const g = G(), n = o.makett = (o.makett || 0) + 1; g.say(g.P, ['me oleme siin sees v', 'torn on sõrme pikkune', 'kus siin vets on'][(n - 1) % 3], 2.2); if (n == 1) { g.add(50, 'uurisid maketti'); hiljem(K, 2.3, () => g.say(giid, 'jah, see punkt oled sina', 2.4)); } });
        tegu(K, 'ryy', -1.7, 11.6, 'Koputa rüüle', () => { const g = G(), n = o.ryy = (o.ryy || 0) + 1; g.fx?.('hit'); g.say(g.P, n % 4 ? K.pick(['KOLL', 'keegi kodus v', 'tühi nagu minu konto']) : 'see koputas vastu', 2); if (n == 4) g.add(80, 'äratasid rüütli'); });
        tegu(K, 'kahur', 8, 10.6, 'Süüta kahur', () => { const g = G(), n = o.kahur = (o.kahur || 0) + 1; g.say(g.P, 'kolm, kaks, üks', 1.6); hiljem(K, 1.8, () => { g.fx?.('hit'); const c = g.koht(K, 11.6, 11.6, 0); g.puff(new T.Vector3(c.x, c.y + 1, c.z), 16, 0x9a9a9a, { sp: 1.2, up: 1.6, g: -.5, s: .14, grow: .6 }); g.toast(n % 2 ? 'PÕMM (suuga tehtud)' : 'kahur ei viitsi', n == 1 ? 'huge' : ''); if (n == 1) g.add(90, 'tulistasid suuga'); hiljem(K, 1, () => g.say(giid, 'JÄLLE või', 2)); }); });
        tegu(K, 'modu', 18.5, 9.9, 'Võta mõdu, 4 €', () => { const g = G(); if (!g.maksa(4)) return g.say(aita, 'neli. või pese kanne', 2.4); g.fx?.('cash'); modu(K); g.take('modu'); g.say(aita, K.pick(['terviseks, isand', 'aeglaselt, see on mäslik', 'mesilased tänavad']), 2.4); if (!o.modu) { o.modu = 1; g.add(70, 'ostsid keskaegse joogi'); } });
        P.lopp(); K.valgus(-8, 4.6, 9, 0xffd9a0, 9, 16); K.valgus(6, 4.6, 9, 0xffe8c4, 9, 16); K.valgus(19, 4, 9.5, 0xffb870, 7, 14);
      } },
      trepp: { h: 13, valgus: { taevas: 0xe8e0d0, maa: 0x6a6054 }, tee(K) {
        pildid(K); MA.emissiveIntensity = .5; const P = Pliiats(K), G = () => K.G, o = K.o, TAU = PI * 2, R = 5, V = 6, pt = (a, r, y) => [Tx + Math.sin(a) * r, y, Tz + Math.cos(a) * r];
        const ring = (x, z) => { const r = Math.hypot(x - Tx, z - Tz); return r < R + .2 ? (Math.atan2(x - Tx, z - Tz) + TAU) % TAU : null; };
        K.pind(Tx - R, Tz - R, Tx + R, Tz + R, 0);
        K.pind(Tx - R, Tz - R, Tx + R, Tz + R, (x, z) => { const a = ring(x, z); return a === null ? -1e9 : a / TAU * V; });
        K.pind(Tx - R, Tz - R, Tx + R, Tz + R, (x, z) => { const a = ring(x, z); return a === null || a > PI + .5 ? -1e9 : V + Math.min(a, PI) / TAU * V; });
        for (let i = 0; i < 16; i++) { const a = i / 16 * TAU, b = (i + 1) / 16 * TAU, m = (a + b) / 2, l = R * Math.sin(PI / 16); P.nel(MK, pt(b, R, 0), pt(a, R, 0), pt(a, R, 13), pt(b, R, 13), [[0, 0], [.4, 0], [.4, 2.6], [0, 2.6]]); K.kastR(Tx + Math.sin(m) * (R + .25), Tz + Math.cos(m) * (R + .25), m, l, .25, 0, 13, K.mat(KA), false); for (const t of [a, m]) K.ring(Tx + Math.sin(t) * (R + .6), Tz + Math.cos(t) * (R + .6), .65, 0, 13); P.kolm(0x6e665a, pt(a, R, 0), pt(b, R, 0), [Tx, 0, Tz]); P.kolm(0x4a3a2a, pt(b, R, 13), pt(a, R, 13), [Tx, 13, Tz]); }
        const N = 48; for (let i = 0; i < N * 1.5 + 4; i++) { const a = i / N * TAU, b = (i + 1) / N * TAU, y = Math.min(9, (i + 1) / N * V), p = (i < 72 ? y - V / N : 8.8), m = i % 2 ? 0xb0a690 : 0xa29882; P.nel(m, pt(a, 1.2, y), pt(a, R, y), pt(b, R, y), pt(b, 1.2, y)); P.nel(0x7a7262, pt(a, 1.2, p), pt(a, R, p), pt(a, R, y), pt(a, 1.2, y)); P.nel(0x5e574a, pt(b, 1.2, p - .1), pt(b, R, p - .1), pt(a, R, p - .1), pt(a, 1.2, p - .1)); }
        P.toru(MK, Tx, 0, Tz, 1.2, 1.2, 11.5, 12); K.ring(Tx, Tz, 1.25, 0, 13);
        for (const [a, y] of [[1.6, 2.6], [3.5, 4.6], [5.4, 6.4], [.9, 8], [2.6, 10.4]]) pilt(P, C.pilu, ...pt(a, R - .12, y), a + PI, .55, 1.7, 0);
        pilt(P, C.kriips, ...pt(4.3, R - .14, 5.4), 4.3 + PI, 1.5, 1.1, 0);
        K.kastR(Tx + Math.sin(-.85) * 3.1, Tz + Math.cos(-.85) * 3.1, -.85 + H2, 1.9, .08, .95, 1.05, K.mat(PU), false); K.kastR(Tx + Math.sin(-.85) * 3.1, Tz + Math.cos(-.85) * 3.1, -.85 + H2, 1.9, .08, 0, 2, null, true);
        const uks = (a, y, k, o2) => { const [x, , z] = pt(a, 3.3, 0), [u, , v] = pt(a, R - .12, 0); K.uks(x, z, a + k * H2, { y, w: 1.6, ...o2 }); pilt(P, C.uks, u, y, v, a + PI, 1.7, 2.5, 0); };
        uks(-.55, 0, 1, { to: 'muuseum', label: 'Mine saali' }); uks(PI + .4, 9, -1, { to: 'rodu', label: 'Mine rõdule' });
        const kl = pt(4.3, 3.6, 0); tegu(K, 'kriips', kl[0], kl[2], 'Loe kriipse', () => { const g = G(), n = o.kriips = (o.kriips || 0) + 1; g.say(g.P, ['seitseteist kriipsu', 'keegi loendas õllesid', 'kriibin ühe juurde'][(n - 1) % 3], 2.2); if (n == 3) g.add(50, 'jätsid jälje'); }, 4.3 / TAU * V, 1.5);
        const kj = pt(2.2, 3.4, 0); tegu(K, 'huuda', kj[0], kj[2], 'Karju trepikojas', () => { const g = G(); g.say(g.P, 'HALLOOO', 1.6); for (const [s, t] of [[1.4, 'hallooo'], [2.4, 'looo'], [3.4, 'oo']]) hiljem(K, s, () => g.toast(t)); if (!o.kaja) { o.kaja = 1; g.add(60, 'leidsid kaja'); } }, 2.2 / TAU * V, 1.5);
        const [ix, , iz] = pt(1.1, 4.3, 0), iy = 1.1 / TAU * V; P.toru(PU, ix, iy - .2, iz, .3, .28, .65, 8); K.iste(ix, iz, 1.1 + PI, { h: .45, y: iy });
        P.lopp(); K.valgus(Tx + 3, 4, Tz + 2, 0xffc880, 8, 12); K.valgus(Tx - 3, 9, Tz - 1, 0xffd9a0, 8, 12); K.valgus(Tx, 11.5, Tz + 3, 0xd8e8ff, 6, 12);
      } },
      rodu: { h: 45, valis: true, tee(K) {
        pildid(K); const P = Pliiats(K), G = () => K.G, o = K.o, Y = 38, y0 = World.ground(X0, Z0), F = porand(y0); kere(P, 1); laam(P, F, -8.5, -14, 13, 2.5, 5); laam(P, F, -16, -79.8, 18, -14, 8); P.lopp();
        K.pind(Tx - 8, Tz + 6, Tx + 8, Tz + 8, Y); K.pind(Tx - 8, Tz - 8, Tx + 8, Tz - 6, Y); K.pind(Tx + 6, Tz - 8, Tx + 8, Tz + 8, Y); K.pind(Tx - 8, Tz - 8, Tx - 6, Tz + 8, Y);
        const tk = (a, b, c, d) => K.takista(a, Y, b, c, Y + 3, d);
        tk(Tx - 6, Tz - 6, Tx + 6, Tz + 6); tk(Tx - 8.5, Tz + 7.9, Tx + 8.5, Tz + 8.5); tk(Tx - 8.5, Tz - 8.5, Tx + 8.5, Tz - 7.9); tk(Tx + 7.9, Tz - 8, Tx + 8.5, Tz + 8); tk(Tx - 8.5, Tz - 8, Tx - 7.9, Tz + 8);
        pilt(P, C.uks, Tx, Y, Tz + 6, 0, 1.7, 2.6); const Q = Pliiats(K); pilt(Q, C.uks, Tx, Y, Tz + 6, 0, 1.7, 2.6, .08);
        K.uks(Tx, Tz + 6.05, 0, { to: 'trepp', label: 'Mine alla', y: Y, w: 1.6 });
        Q.toru(RA, Tx + 7.4, Y, Tz, .06, .06, 1.2, 6); Q.kast(KU, Tx + 7.15, Y + 1.2, Tz - .1, Tx + 7.85, Y + 1.38, Tz + .1); K.ring(Tx + 7.4, Tz, .2, Y, Y + 1.5);
        Q.kast(PU, Tx - 2, Y + .4, Tz - 6.55, Tx + 2, Y + .48, Tz - 6.05); for (const x of [-1.9, 1.8]) Q.kast(TU, Tx + x, Y, Tz - 6.5, Tx + x + .1, Y + .4, Tz - 6.1); K.iste(Tx - 1, Tz - 6.35, PI, { h: .48, y: Y });
        const tuvi = [Tx + 2.5, Y + 1.12, Tz + 8.05]; Q.toru(0x8a8e98, tuvi[0], tuvi[1], tuvi[2], .1, .13, .18, 7); Q.toru(0x6a6e7a, tuvi[0] + .1, tuvi[1] + .16, tuvi[2], .07, .04, .12, 6); Q.toru(0xd89a20, tuvi[0] + .18, tuvi[1] + .2, tuvi[2], .025, 0, .05, 4); Q.lopp();
        const vaht = K.inimene({ x: Tx + 7, z: Tz - 6.6, y: Y, a: .9, nimi: 'tornivaht Arvo', pose: 'seisab', look: { top: 0x3a4a3a, hair: 0xc8c8c8, age: 63 }, jutt: ['teisel pool on teine linnus', 'jõgi voolab põhja poole', 'tuul on tasuta', 'Kreenholmi korstnad paistavad ära', 'ära midagi alla viska'] });
        const vaata = (id, x, z, label, l, p, mis) => tegu(K, id, x, z, label, () => { const g = G(), n = o[id] = (o[id] || 0) + 1; g.say(g.P, l[(n - 1) % l.length], 2.4); if (n == 1) g.add(p, mis); }, Y, 1.5);
        vaata('pikksilm', Tx + 6.8, Tz, 'Vaata pikksilmaga', ['teisel pool kalamehed', 'üks lehvitas vastu', 'näen ainult oma sõrme', 'vesi, vesi, part'], 80, 'vaatasid üle jõe');
        vaata('vaade', Tx - 3, Tz + 7, 'Imetle vaadet', ['oi kui kõrge', 'kogu Narva on peos', 'põlved on imelikud'], 150, 'jõudsid Pika Hermanni otsa');
        vaata('tuvi', Tx + 2.5, Tz + 7, 'Räägi tuviga', ['tere, härra tuvi', 'ta ei räägi enne lõunat', 'kurr kurr ise kurr'], 40, 'vestlesid tuviga');
        vaata('opel', Tx - 7, Tz - 2, 'Otsi opelit', ['kuskil seal see roostetab', 'see täpp võib olla', 'keegi teeb trahvi v'], 30, 'otsisid opelit');
        tegu(K, 'vaht', Tx + 6.4, Tz - 6.6, 'Küsi tornivahilt', () => { G().say(vaht, K.pick(['sada kolmkümmend astet ja sa hingad veel', 'ilusa ilmaga näeb mere poole', 'mina käin siin liftita']), 2.6); }, Y, 1.5);
      } }
    }, tapp: []
  });
}
