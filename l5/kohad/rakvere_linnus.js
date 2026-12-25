// Rakvere linnus: the Order castle ruin on Vallimägi, now a medieval theme park: south wing with two square towers and the flag, broken limestone walls round the upper ward, forecourt with tavern, stalls and gate rondel; inside the alchemist, the nurse and the torture chamber. Outlines from the map. Frame: the middle of the south face, x east, +z south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const KR = 0xb9ae94, PU = 0x6e4a2a, TU = 0x44301c, PA = 0xd8b45a, PN = 0x9a3a2a, RA = 0x36363a, VA = 0xe8e4d8;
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
  const cell = (x, y, w, h) => { const a = (x + 1) / 512, b = (x + w - 1) / 512, c = 1 - (y + h - 1) / 512, d = 1 - (y + 1) / 512; return [[a, c], [b, c], [b, d], [a, d]]; };
  const SILDID = ['ALKEEMIK', 'AMM', 'PIINAKAMBER', 'KÕRTS', 'SEPIKODA', 'SISSE 2 MÜNTI... NALI'];
  const C = { aken: cell(0, 0, 64, 128), uks: cell(64, 0, 96, 128), laud: cell(160, 0, 128, 128), s: SILDID.map((_, i) => cell(0, 128 + i * 56, 384, 56)) };
  let MA, MK;
  const pildid = K => {
    if (MA) return; let s = 11; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    MA = K.tex(512, 512, g => {
      const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
      F('#c9bea2', 0, 0, 512, 512);
      g.fillStyle = '#8d8270'; g.beginPath(); g.moveTo(4, 128); g.lineTo(4, 34); g.quadraticCurveTo(32, -18, 60, 34); g.lineTo(60, 128); g.fill(); g.fillStyle = '#1c1a18'; g.beginPath(); g.moveTo(12, 122); g.lineTo(12, 38); g.quadraticCurveTo(32, 2, 52, 38); g.lineTo(52, 122); g.fill(); F('#55504a', 30, 20, 4, 102); F('#55504a', 12, 66, 40, 4);
      F('#6e4a2a', 64, 0, 96, 128); for (let i = 1; i < 6; i++) F('#4a3018', 64 + i * 16, 0, 2, 128); for (const y of [24, 92]) { F('#222', 64, y, 96, 7); for (let i = 0; i < 6; i++) F('#888', 70 + i * 16, y + 2, 3, 3); } F('#222', 140, 62, 7, 14);
      F('#8a6236', 160, 0, 128, 128); for (let i = 0; i < 8; i++) { F('#5a3c1e', 160 + i * 16, 0, 2, 128); for (let k = 0; k < 5; k++) F('rgba(40,20,0,.18)', 162 + i * 16, r() * 110, 12, 3 + r() * 14); }
      SILDID.forEach((t, i) => { const y = 128 + i * 56; F('#4a2e16', 0, y, 384, 56); F('#2e1c0c', 4, y + 4, 376, 48); g.fillStyle = '#ecd9a6'; g.font = 'bold 34px Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, 192, y + 30, 360); });
    });
    MK = K.tex(256, 256, g => { g.fillStyle = '#8f8674'; g.fillRect(0, 0, 256, 256); let y = 0; while (y < 256) { const h = Math.min(256 - y, 9 + r() * 9); let x = -r() * 20; while (x < 256) { const w = 12 + r() * 34, v = r(), c = v < .1 ? [176, 144, 112] : v < .4 ? [176, 170, 154] : v < .5 ? [150, 144, 132] : [200, 192, 172], q = r() * 18 - 9; g.fillStyle = `rgb(${c.map(k => k + q | 0).join()})`; for (const d of [0, 256]) { g.beginPath(); g.moveTo(x + d + 2, y + 1); g.lineTo(x + d + w - 2, y + 1 + r() * 2); g.lineTo(x + d + w - 1, y + h - 2); g.lineTo(x + d + 1, y + h - 1); g.fill(); } x += w; } y += h; } });
    MK.map.wrapS = MK.map.wrapT = T.RepeatWrapping;
  };
  // one piece of a wall from p0 to p1, t thick, standing from yb, its top running from ya to yc
  const tykk = (P, m, x0, z0, x1, z1, t, yb, ya, yc, kate = KR) => {
    const L = Math.hypot(x1 - x0, z1 - z0); if (L < .01) return; const nx = -(z1 - z0) / L * t / 2, nz = (x1 - x0) / L * t / 2, A = [x0 + nx, z0 + nz], B = [x1 + nx, z1 + nz], Cc = [x1 - nx, z1 - nz], D = [x0 - nx, z0 - nz], v = (p, y) => [p[0], y, p[1]];
    const k = (p, q, y0, y1, l) => P.nel(m, v(p, yb), v(q, yb), v(q, y1), v(p, y0), [[0, yb / 4], [l / 4, yb / 4], [l / 4, y1 / 4], [0, y0 / 4]]);
    k(A, B, ya, yc, L); k(Cc, D, yc, ya, L); k(B, Cc, yc, yc, t); k(D, A, ya, ya, t); P.nel(kate, v(A, ya), v(B, yc), v(Cc, yc), v(D, ya));
  };
  const MUST = [0, .9, -.5, .4, -1.3, .2, 1.1, -.8, .6, -.2];
  // the broken walls of the upper ward and the forecourt: [x0, z0, x1, z1, thick, height at the start, at the end]; heights count from the ground at each end
  const MYYRID = [
    [-24.3, -3, -25.9, -40, 2, 14, 12], [-26.5, -40, -5.5, -40.2, 1.8, 12, 9], [-5.5, -40.2, 5.5, -40.3, 1.8, 9, 3],
    [22.6, -3, 19, -21.6, 1.8, 13.5, 11], [19, -21.6, 15.3, -36, 1.8, 8, 1.6],
    [-13.6, -16.2, -13.6, -21, 1.2, 9, 6], [-13.6, -23.6, -13.6, -26.6, 1.2, 5, 4], [-13.6, -26.6, -7.4, -26.6, 1.2, 5, 7], [-4.6, -26.6, 3.9, -26.6, 1.2, 7, 3], [3.9, -26.6, 3.9, -22.8, 1.2, 3, 4], [3.9, -20.2, 3.9, -16.2, 1.2, 5, 8]
  ];
  const AED = [[-16.3, 40.5], [-18.7, 38], [-25.8, 2.1], [-27.9, -33.8], [-32.1, -33.6], [-34.2, -47.1], [-16, -47.2], [-16.1, -51.2], [-5.7, -51], [-5.5, -40.6]];
  const myyr = (P, K, maa, x0, z0, x1, z1, t, h0, h1, k, lahe = true, m = MK) => {
    const L = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.round(L / (lahe ? 3 : 18))), a = Math.atan2(-(z1 - z0), x1 - x0);
    for (let i = 0; i < n; i++) {
      const p = i / n, q = (i + 1) / n, X0 = x0 + (x1 - x0) * p, Z0 = z0 + (z1 - z0) * p, X1 = x0 + (x1 - x0) * q, Z1 = z0 + (z1 - z0) * q, mx = (X0 + X1) / 2, mz = (Z0 + Z1) / 2, g = maa(mx, mz), H = j => g + h0 + (h1 - h0) * j / n + (lahe && j % n ? MUST[(j + k) % 10] * Math.min(1, h0 / 8) : 0);
      tykk(P, m, X0, Z0, X1, Z1, t, Math.min(maa(X0, Z0), maa(X1, Z1), g) - 1.2, H(i), H(i + 1));
      if (lahe) K.kastR(mx, mz, a, L / n / 2 + .05, t / 2, g - 2, Math.max(H(i), H(i + 1)), null);
    }
  };
  // a square tower with a parapet
  const torn = (P, m, x0, z0, x1, z1, y0, y1, hambad) => {
    for (const [a, b, c, d] of [[x0, z1, x1, z1], [x1, z1, x1, z0], [x1, z0, x0, z0], [x0, z0, x0, z1]]) { const L = Math.hypot(c - a, d - b); P.nel(m, [a, y0, b], [c, y0, d], [c, y1, d], [a, y1, b], [[0, y0 / 4], [L / 4, y0 / 4], [L / 4, y1 / 4], [0, y1 / 4]]); }
    P.nel(0x8b8272, [x0, y1 - .1, z1], [x1, y1 - .1, z1], [x1, y1 - .1, z0], [x0, y1 - .1, z0]);
    if (hambad) { const q = .5; for (let i = 0; i < 3; i++) { const u = x0 + i * (x1 - x0 - q * 2) / 2, w = z0 + i * (z1 - z0 - q * 2) / 2; for (const z of [z0, z1 - q]) P.kast(KR, u, y1, z, u + q * 2, y1 + .8, z + q); if (i == 1) for (const x of [x0, x1 - q]) P.kast(KR, x, y1, w, x + q, y1 + .8, w + q * 2); } }
  };
  // a house of the forecourt: stone walls, a steep roof of red tiles
  const maja = (P, K, maa, x0, z0, x1, z1, h, rh, lahe) => {
    const g = maa((x0 + x1) / 2, (z0 + z1) / 2), y = g + h; torn(P, lahe ? MK : 0xb3aa94, x0, z0, x1, z1, g - 1.5, y, 0);
    const pikk = x1 - x0 > z1 - z0, a = x0 - .4, b = z0 - .4, c = x1 + .4, d = z1 + .4;
    if (pikk) { const m = (z0 + z1) / 2; P.nel(PN, [a, y - .2, d], [c, y - .2, d], [c, y + rh, m], [a, y + rh, m]); P.nel(PN, [c, y - .2, b], [a, y - .2, b], [a, y + rh, m], [c, y + rh, m]); P.kolm(PU, [x0, y, z0], [x0, y, z1], [x0, y + rh, m]); P.kolm(PU, [x1, y, z1], [x1, y, z0], [x1, y + rh, m]); }
    else { const m = (x0 + x1) / 2; P.nel(PN, [c, y - .2, d], [c, y - .2, b], [m, y + rh, b], [m, y + rh, d]); P.nel(PN, [a, y - .2, b], [a, y - .2, d], [m, y + rh, d], [m, y + rh, b]); P.kolm(PU, [x0, y, z1], [x1, y, z1], [m, y + rh, z1]); P.kolm(PU, [x1, y, z0], [x0, y, z0], [m, y + rh, z0]); }
    if (lahe) K.takista(x0, g - 2, z0, x1, y + rh, z1);
  };
  const lame = (P, m, u, x, y, z, a, w, h) => { const c = Math.cos(a) * w / 2, s = Math.sin(a) * w / 2; P.nel(m, [x - c, y, z + s], [x + c, y, z - s], [x + c, y + h, z - s], [x - c, y + h, z + s], u); };
  // the whole outside; lahe with everything, else the shape seen from far
  const kere = (P, K, maa, lahe) => {
    const m = lahe ? MK : 0xb3aa94, g0 = maa(0, 3), g = Math.min(g0, maa(-20, 2), maa(20, 2)) - 1.5;
    // the south wing, its wall walk and the two corner towers
    torn(P, m, -21, -16, 21, -.2, g, 14.4, 0);
    for (let i = 0; i < 14; i++) { const x = -21 + i * 3, h = [1.2, .5, 1.6, .8, 1.3, .3, .9][i % 7]; if (lahe) { tykk(P, m, x, -.8, x + 2.2, -.8, 1.2, 14.3, 14.4 + h, 14.4 + h * .7); tykk(P, m, x, -15.4, x + 2.4, -15.4, 1.2, 14.3, 14.4 + h * 1.3, 14.4 + h * .4); } }
    torn(P, m, -25.3, -4, -20.6, 1, g, 19.4, lahe); torn(P, m, 20.8, -3, 26.2, 2.8, Math.min(g, maa(26, 3) - 1.5), 19, lahe);
    // the broken west tower
    torn(P, m, -27.4, -31, -20.5, -22, maa(-27, -26) - 1.5, 15, 0); if (lahe) { tykk(P, m, -27.4, -30.4, -23, -30.4, 1.2, 15, 18, 16); tykk(P, m, -26.8, -31, -26.8, -25, 1.2, 15, 18, 15.4); K.takista(-27.4, -3, -31, -20.5, 18, -22); }
    // the flag on the south-east tower
    P.kast(RA, 23.4, 19, -.2, 23.55, 25, -.05); [0x0072ce, 0x141414, 0xf4f4f4].forEach((c, i) => { const y = 24.3 - i * .5; P.nel(c, [23.55, y, -.1], [26.2, y - .1, -.1], [26.2, y + .4, -.1], [23.55, y + .5, -.1]); P.nel(c, [26.2, y - .1, -.14], [23.55, y, -.14], [23.55, y + .5, -.14], [26.2, y + .4, -.14]); });
    MYYRID.forEach((w, i) => { if (lahe || w[5] > 7) myyr(P, K, maa, ...w.slice(0, 4), w[4], w[5], w[6], i * 3, lahe, m); });
    // the gate rondel and the houses of the forecourt
    { const y = Math.min(maa(41, 13), maa(47, 7), maa(41, 1)) - 1.5; P.toru(m, 41.2, y, 7.1, 6.2, 5.9, 6.5 - y, lahe ? 14 : 8); P.toru(PN, 41.2, 6.4, 7.1, 6.7, .2, 5, lahe ? 14 : 8); if (lahe) K.ring(41.2, 7.1, 6.3, y, 9); }
    torn(P, m, 33, -5, 37, 3, maa(35, -1) - 1.5, maa(35, -1) + 6, 0); if (lahe) K.takista(33, -8, -5, 37, 8, 3);
    maja(P, K, maa, -16, 40.6, -4, 68.6, 4.2, 4, lahe);
    if (!lahe) return;
    maja(P, K, maa, 35.3, 52.8, 41, 58.4, 3, 1.8, 1);
    // forecourt walls with the gate in the east
    for (let i = 0; i + 1 < AED.length; i++) myyr(P, K, maa, ...AED[i], ...AED[i + 1], 1.1, 2.6, 2.6, i * 2);
    myyr(P, K, maa, -4, 69, 41.7, 63.3, 1.2, 2.8, 2.8, 1); myyr(P, K, maa, 41.7, 63.3, 41.7, 31, 1.2, 2.8, 3.4, 4); myyr(P, K, maa, 41.7, 21, 41.4, 13, 1.2, 3.4, 4, 7);
    for (const z of [21, 31]) { const y = maa(41.6, z); P.kast(MK, 40.5, y - 2, z - 1.2, 43, y + 5.5, z + 1.2); P.toru(PN, 41.75, y + 5.5, z, 1.9, 0, 2, 4, PI / 4); K.takista(40.5, y - 3, z - 1.2, 43, y + 6, z + 1.2); }
    { const y = Math.max(maa(41.6, 22), maa(41.6, 30)); P.kast(PU, 40.8, y + 4, 22.2, 42.6, y + 4.6, 29.8); for (const [z, q] of [[22.4, 1], [29.6, -1]]) { P.kast(TU, 37.6, maa(39, z), z - .08, 40.6, maa(39, z) + 3.6, z + .08 * q + .08); } for (let i = 0; i < 8; i++) P.kast(RA, 41.6, y + 3.4, 22.7 + i * .96, 41.75, y + 4.1, 22.8 + i * .96); }
    // south face: windows, the three doors with their signs
    for (const x of [-18, -9, -4.5, 4.5, 9, 18]) lame(P, MA, C.aken, x, 8.2, -.14, 0, 1.3, 3.6);
    for (const x of [-18, -9, -4.5, 4.5, 9, 18]) lame(P, MA, C.aken, x, 3.4, -.14, 0, .8, 1.6);
    for (const x of [-13.5, 0, 13.5]) lame(P, MA, C.aken, x, 9, -.14, 0, 1.6, 3.4);
    [-13.5, 0, 13.5].forEach((x, i) => { const y = maa(x, .6); P.kast(KR, x - 1.3, y - .5, -.3, x - 1, y + 3, .1); P.kast(KR, x + 1, y - .5, -.3, x + 1.3, y + 3, .1); P.kast(KR, x - 1.4, y + 3, -.3, x + 1.4, y + 3.35, .14); lame(P, MA, C.uks, x, y, -.12, 0, 2, 3); lame(P, MA, C.s[i], x, y + 3.55, -.08, 0, 3, .46); K.uks(x, .3, 0, { to: ['alkeemik', 'amm', 'piin'][i], label: ['Astu alkeemiku juurde', 'Astu amme juurde', 'Astu piinakambrisse'][i], w: 2, y }); });
    for (const [x, a] of [[-14, H2], [-5, H2]]) lame(P, MA, C.aken, -3.96, maa(-3, 50) + 1.2, 52 + x, a, 1, 1.8);
    { const y = maa(-3, 47); lame(P, MA, C.uks, -3.94, y, 47, H2, 1.8, 2.7); lame(P, MA, C.s[3], -3.9, y + 3, 47, H2, 2.6, .5); }
  };

  Koht({
    id: 'rakvere_linnus', nimi: 'Rakvere linnus', x: 91778, z: 6797, a: 0, r: 75, kaugus: 1100, etak: [285040, 6620496, 6620494, 4305018, 4305848, 4305748, 6620493, 9710728], takso: [91866, 6822, 0],
    kauge(K) { pildid(K); const P = Pliiats(K); kere(P, K, () => 0, 0); P.lopp(); },
    valis(K) {
      pildid(K); const P = Pliiats(K), W = K.G?.W, o = K.o, G = () => K.G;
      const maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      kere(P, K, maa, 1);
      const tegu = (id, x, z, label, fn, r = 1.6, e = {}) => K.tegu({ id, x, z, y: maa(x, z), r, label, fn, ...e }), heli = n => G()?.varu?.helid?.mangi(n, G().P?.p?.x, G().P?.p?.z, .8), ytle = (kes, q, s = 2.4) => G().say(kes, q, s), kord = (k, p, mis) => { if (!o[k]) { o[k] = 1; G().add(p, mis); } };
      const inimene = (x, z, a, nimi, look, jutt, pose = 'seisab') => K.inimene({ x, z, y: maa(x, z), a, nimi, pose, look, jutt });
      // a well in the courtyard
      { const x = -4, z = -20, y = maa(x, z); P.toru(MK, x, y - .5, z, 1.3, 1.3, 1.4, 10); P.toru(0x101418, x, y + .91, z, .95, .95, .01, 10); for (const q of [-1.2, 1.2]) P.kast(PU, x + q - .1, y, z - .1, x + q + .1, y + 2.6, z + .1); P.kast(PU, x - 1.4, y + 2.5, z - .1, x + 1.4, y + 2.7, z + .1); K.ring(x, z, 1.35, y - 1, y + 2);
        tegu('kaev', x, z + 2.1, 'Hüüa kaevu', () => { const g = G(); ytle(g.P, K.pick(['HALLOO', 'KUS MU ÕLU ON', 'TORJA, OLED SEAL V']), 2); g.hiljem(1.6, () => g.toast(K.pick(['...halloo... lloo... loo', '...õlu... lu... lu', '...ei... ei... ei'])), 0); kord('kaev', 40, 'rääkisid kaevuga'); }); }
      // the walk into the ruin and the climb up the tower
      const vaatama = () => { const g = G(); if (g.P.sc) return; const q = g.koht(K, 23.5, .2, H2, 19), p = g.P.p; const sc = g.P.sc = { mis: 'torn', x: q.x, y: q.y, z: q.z, face: q.face, out: [p.x, p.y, p.z, g.P.face], vaade: cam => { const c = g.koht(K, 18.5, 3.5, 0, 23.4), v = g.koht(K, 34, -3, 0, 14); cam.position.set(c.x, c.y, c.z); cam.lookAt(v.x, v.y, v.z); }, pose: m => { m.armR?.rotation.set(-2.5, 0, -.2); } }; heli('sammud'); o.torn = (o.torn || 0) + 1; g.say(g.P, K.pick(['kogu Rakvere paistab', 'härg on siit väike', 'kus mu auto on', 'põlved värisevad']), 3); kord('tornis', 120, 'ronisid linnuse torni'); g.hiljem(30, () => { if (g.P.sc === sc) alla(); }); };
      const on = m => () => K.G.P.sc?.mis == m, alla = () => { const g = G(), q = g.P.sc?.out; g.P.sc = null; if (q) { g.P.p.set(q[0], q[1], q[2]); g.P.v.set(0, 0, 0); g.P.wasG = true; } };
      tegu('torni', 24.5, 4.6, 'Roni torni', vaatama, 1.8); K.tegu({ id: 'tornialla', x: 24.5, z: 4.6, r: 1.8, sc: 1, on: on('torn'), label: 'Tule alla', fn: alla }); K.tegu({ id: 'tornisylg', x: 24.5, z: 4.6, r: 1.8, sc: 1, on: on('torn'), label: 'Lehvita alla', fn: () => ytle(G().P, K.pick(['TERE, MADALAD', 'keegi ei vaata', 'ma olen ordumeister']), 2) });
      // catapult that throws cabbage
      { const x = 24, z = 30, y = maa(x, z); for (const q of [-1.1, 1.1]) { P.kast(PU, x - 2.2, y + .35, z + q - .15, x + 2.2, y + .65, z + q + .15); for (const u of [-1.6, 1.6]) P.kast(TU, x + u - .5, y, z + q - .28, x + u + .5, y + .8, z + q - .18 + .1); P.kast(PU, x - .2, y + .6, z + q - .12, x + .1, y + 2.4, z + q + .12); } P.kast(TU, x - .2, y + 2.2, z - 1.2, x + .1, y + 2.45, z + 1.2);
        const arm = new T.Group(); arm.position.set(x, y + 2, z); const osa = (geo, c, ax, ay) => arm.add(K.mesh(geo, K.mat(c), ax, ay, 0)); osa(new T.BoxGeometry(4.2, .22, .22), 0x6e4a2a, -.7, 0); osa(new T.BoxGeometry(.8, .25, .8), 0x44301c, -2.8, .12); osa(new T.BoxGeometry(.8, .8, .8), 0x55555a, 1.5, -.4); const kapsas = K.mesh(new T.SphereGeometry(.32, 8, 6), K.mat(0x8ab04a), -2.8, .5, 0); arm.add(kapsas); arm.rotation.z = .5; K.g.add(arm); K.lahti(arm); K.takista(x - 2.3, y - 1, z - 1.4, x + 2.3, y + 1.2, z + 1.4);
        const lend = K.mesh(new T.SphereGeometry(.32, 8, 6), K.mat(0x8ab04a), x, y, z); lend.visible = false; K.lahti(lend); let t = -1;
        K.tick(dt => { if (t < 0) return; t += dt; arm.rotation.z = t < .25 ? .5 - t * 5.2 : Math.min(.5, -.8 + Math.max(0, t - 1.6) * .8); kapsas.visible = t > 2.6; lend.visible = t > .2 && t < 2.6; if (lend.visible) { const q = t - .2; lend.position.set(x + q * 9, y + 3.6 + q * 7 - q * q * 4.6, z + q * 1.5); lend.rotation.x += dt * 7; } if (t > 2.7) t = -1; });
        tegu('katapult', x - 3.4, z, 'Lase katapuldiga', () => { const g = G(); if (t >= 0) return; t = 0; heli('kolks'); g.hiljem(2.4, () => { g.toast(K.pick(['kapsas lendas üle müüri', 'keegi Vallikraavi tänaval karjus', 'PLATS. supp on valmis']), 'huge'); }); kord('katapult', 90, 'tulistasid kapsast'); }, 1.6); }
      // the stocks
      { const x = 6, z = 22, y = maa(x, z); for (const q of [-1, 1]) P.kast(TU, x + q - .12, y - .5, z - .12, x + q + .12, y + 1.7, z + .12); P.kast(PU, x - 1, y + .95, z - .08, x + 1, y + 1.55, z + .08); for (const [q, r] of [[0, .2], [-.6, .11], [.6, .11]]) lame(P, 0x17130e, undefined, x + q, y + 1.25 - r, z + .09, 0, r * 2, r * 2); K.takista(x - 1.1, y - 1, z - .15, x + 1.1, y + 1.8, z + .15);
        const lahti = () => alla();
        tegu('post', x, z + 1.3, 'Pane pea häbiposti', () => { const g = G(); if (g.P.sc) return; const q = g.koht(K, x, z - .32, 0, y), p = g.P.p; const sc = g.P.sc = { mis: 'post', x: q.x, y: q.y, z: q.z, face: q.face, cam: [q.face + PI - .5, .12, 3.6], out: [p.x, p.y, p.z, g.P.face], pose: (m, t) => { m.torso.rotation.x = .5; m.armL.rotation.set(-1.7, 0, .55); m.armR.rotation.set(-1.7, 0, -.55); m.head && (m.head.rotation.z = Math.sin(t * 2) * .15); } }; g.say(g.P, K.pick(['ma ei teinud midagi', 'see oli Kak', 'kaua siin seisma peab']), 2.6); kord('post', 70, 'seisid häbipostis'); g.hiljem(2.8, () => g.say(vaht, K.pick(['müts maha ja häbene', 'eile seisis siin üks peigmees', 'muna maksab münt tükk']), 2.6)); g.hiljem(20, () => { if (g.P.sc === sc) lahti(); }); });
        K.tegu({ id: 'postist', x, z: z + 1.3, r: 1.6, sc: 1, on: on('post'), label: 'Rabele lahti', fn: lahti }); }
      // the tavern yard: barrels, benches, the alewife
      { const y = maa(-1.5, 47); for (const [x, z] of [[-2.6, 41.8], [-2.6, 43], [-2.7, 52.4]]) { const h = maa(x, z); P.toru(PU, x, h - .2, z, .48, .48, 1.2, 9); for (const k of [.25, .75]) P.toru(RA, x, h + k, z, .51, .51, .07, 9); K.ring(x, z, .55, h - 1, h + 1.1); }
        for (const z of [46, 51]) { const h = maa(1.6, z); P.kast(PU, .8, h + .74, z - .5, 3.4, h + .82, z + .5); for (const x of [1, 3.1]) P.kast(TU, x, h - .3, z - .3, x + .2, h + .74, z + .3); K.takista(.8, h - 1, z - .5, 3.4, h + .85, z + .5); for (const q of [-1, 1]) { P.kast(PU, .8, h + .42, z + q * .95 - .17, 3.4, h + .5, z + q * .95 + .17); for (const x of [1, 3.1]) P.kast(TU, x, h - .3, z + q * .95 - .12, x + .16, h + .42, z + q * .95 + .12); K.iste(2.1, z + q * .95, q > 0 ? PI : 0, { h: .5, y: h }); } for (const x of [1.4, 2.6]) P.toru(0xb8a888, x, h + .82, z, .1, .11, .2, 7); }
        const liis = inimene(-1.8, 45.6, H2, 'kõrtsinaine Lagle', { female: 1, age: 41, top: 0x7a3a2a, hair: 0x9a6a30 }, ['mõdu on tänane, supp on keskaegne', 'kahvlit pole veel leiutatud', 'jootraha võib ka hõbedas', 'Torja küsis viina. viina pole veel leiutatud']);
        tegu('modu', -1.8, 47, 'Joo mõdu (2 €)', () => { const g = G(); if (!g.maksa(2)) return ytle(liis, 'münt enne, mõdu pärast', 2.2); g.fx('gulp'); if (g.S) g.S.drunk = Math.min(100, (g.S.drunk || 0) + 9); ytle(g.P, K.pick(['magus ja kahtlane', 'mesi lööb jalgadesse', 'rüütli moodi hea']), 2); kord('modu', 60, 'jõid keskaegset mõdu'); }, 1.3);
        tegu('supp', -1.8, 44.2, 'Söö rüütlisuppi (3 €)', () => { const g = G(); if (!g.maksa(3)) return ytle(liis, 'tühja kõhuga tühi kukkur', 2.2); g.fx('gulp'); g.varu.elu?.soo?.(15); ytle(g.P, K.pick(['kaalikas. jälle kaalikas', 'kont on suurem kui kauss', 'soe ja soolane']), 2.2); kord('supp', 60, 'sõid rüütlisuppi'); }, 1.3); }
      // the stalls along the south wall: the smithy and the archery butt
      { for (let i = 0; i < 7; i++) { const x = -1 + i * 5.8, h = maa(x, 58); P.kast(PU, x, h - .5, 53, x + .2, h + 2.8, 53.2); K.takista(x, h - 1, 53, x + .2, h + 3, 53.2); P.kast(TU, x, h - .5, 59.6, x + .2, h + 3.6, 59.8); if (i < 6) { const k = maa(x + 5.8, 58); P.nel(PN, [x + 5.9, k + 2.8, 52.4], [x - .1, h + 2.8, 52.4], [x - .1, h + 3.8, 60.2], [x + 5.9, k + 3.8, 60.2]); P.nel(TU, [x - .1, h + 2.78, 52.4], [x + 5.9, k + 2.78, 52.4], [x + 5.9, k + 3.78, 60.2], [x - .1, h + 3.78, 60.2]); } }
        const x = 7, z = 56, h = maa(x, z); P.kast(RA, x - .5, h + .6, z - .2, x + .5, h + .85, z + .2); P.kast(TU, x - .25, h - .3, z - .2, x + .25, h + .6, z + .2); P.kast(MK, x + 1.4, h - .5, z, x + 3, h + 1, z + 1.6); P.toru(0xff8830, x + 2.2, h + 1, z + .8, .5, .1, .25, 6); K.takista(x - .5, h - 1, z - .2, x + .5, h + .9, z + .2); K.takista(x + 1.4, h - 1, z, x + 3, h + 1.3, z + 1.6);
        lame(P, MA, C.s[4], x + .5, h + 2.3, 53, PI, 2.4, .42);
        const sepp = inimene(x - 1.1, z, H2, 'sepp Raud-Ruudi', { age: 52, top: 0x3a2a20, hair: 0x2a2018 }, ['raud on kuum, pea ka', 'hobuserauda opelile ei tee', 'löö siia, mitte sinna', 'sõrmi on mul veel üheksa ja pool']);
        tegu('sepis', x, z - 1.4, 'Tao rauda', () => { const g = G(), n = o.taud = (o.taud || 0) + 1; heli('haamer'); g.fx('clank'); if (n % 5 == 0) { ytle(sepp, K.pick(['valmis. see on... konks', 'valmis. õlleavaja', 'valmis. ma ei tea, mis'])); kord('sepis', 110, 'tagusid keskaegse õlleavaja'); } else ytle(g.P, ['KLÕNN', 'KLÕNN KLÕNN', 'ai, näpp', 'peaaegu sirge'][n % 4], 1.4); }, 1.4);
        const mx = 20, mz = 57.5, mh = maa(mx, mz); P.toru(0xc9a860, mx, mh - .2, mz + 1, .1, .1, 1.2, 6); for (const [r, c, d] of [[.8, VA, 0], [.55, PN, .01], [.3, VA, .02], [.12, PN, .03]]) for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2, b = (i + 1) / 12 * PI * 2; P.kolm(c, [mx, mh + 1.4, mz + .9 - d], [mx + Math.cos(b) * r, mh + 1.4 + Math.sin(b) * r, mz + .9 - d], [mx + Math.cos(a) * r, mh + 1.4 + Math.sin(a) * r, mz + .9 - d]); } K.takista(mx - .9, mh - 1, mz + .8, mx + .9, mh + 2.3, mz + 1.1);
        tegu('vibu', mx, 49.5, 'Lase vibuga', () => { const g = G(), n = o.vibu = (o.vibu || 0) + 1, q = [2, 0, 1, 0, 3, 1, 2][n % 7]; heli('kolks'); g.toast(['mööda. sepp kükitab', 'serva sees', 'peaaegu keskel', 'KESKELE'][q], q == 3 ? 'huge' : ''); if (q == 3) kord('vibu', 150, 'lasid vibuga kümnesse'); }, 1.8); }
      // people and seats of the forecourt
      const vaht = inimene(36.5, 28.5, -H2, 'väravavaht Henn', { age: 47, top: 0x7a2f28, hair: 0x6a5a48, hat: 1 }, ['pilet on südametunnistuse küsimus', 'tornid on lõuna pool, kaks tükki', 'põhjas on härg. ära narri', '1605 lasti õhku. siiani koristame']);
      inimene(-9, 6, .4, 'rüütel Kuno', { age: 33, top: 0x8a9096, hair: 0xc8a060, hat: 1 }, ['turvis roostetab, ilm on selline', 'ma otsin hobust. Opelit pole näinud', 'daame pole, ainult turistid', 'mõõk on puust, ära ütle kellelegi']);
      tegu('mook', -6, 8, 'Võitle rüütliga', () => { const g = G(), n = o.mook = (o.mook || 0) + 1; heli('kolks'); g.fx('swing'); g.toast(['sa lõid tema mõõga pikali', 'tema lõi sind kaikaga persse', 'viik. mõlemad hingeldavad', 'sa hüüdsid KAKS ÕLUT ja ta alistus'][(n - 1) % 4]); if (n == 4) g.add(130, 'alistasid rüütli õllega'); }, 1.5);
      for (const x of [-9, 9]) { const z = 12, h = maa(x, z); P.kast(PU, x - 1.3, h + .42, z - .25, x + 1.3, h + .5, z + .25); for (const q of [-1.1, .9]) P.kast(MK, x + q, h - .4, z - .2, x + q + .22, h + .42, z + .2); K.takista(x - 1.3, h - 1, z - .25, x + 1.3, h + .5, z + .25); K.iste(x, z, 0, { h: .5, y: h }); }
      P.lopp();
      K.takista(-21, -8, -16, 21, 18, -.25); K.takista(-25.3, -8, -4, -20.6, 21, 1); K.takista(20.8, -9, -3, 26.2, 21, 2.8);
    },
    sees: Object.fromEntries(['alkeemik', 'amm', 'piin'].map((tuba, i) => {
      const X = [-13.5, 0, 13.5][i], x0 = X - 6.5, x1 = X + 6.5, z0 = -14, H = 5.2;
      return [tuba, { h: H, valgus: { taevas: [0xcfe0c0, 0xfff0d8, 0xe0c0b0][i], maa: 0x6a5a4a }, tee(K) {
        pildid(K); const P = Pliiats(K), o = K.o, G = () => K.G;
        const tk = (a, b, c, d, h = 2) => K.takista(a, 0, b, c, h, d), heli = n => G()?.varu?.helid?.mangi(n, G().P?.p?.x, G().P?.p?.z, .8), ytle = (kes, q, s = 2.4) => G().say(kes, q, s), kord = (k, p, mis) => { if (!o[k]) { o[k] = 1; G().add(p, mis); } }, tegu = (id, x, z, label, fn, r = 1.4, e = {}) => K.tegu({ id, x, z, r, label, fn, ...e });
        const sein = (a, b, c, d) => { const L = Math.hypot(c - a, d - b); P.nel(MK, [a, 0, b], [c, 0, d], [c, H, d], [a, H, b], [[0, 0], [L / 3, 0], [L / 3, H / 3], [0, H / 3]]); };
        sein(x1, 0, x0, 0); sein(x0, z0, x1, z0); sein(x0, 0, x0, z0); sein(x1, z0, x1, 0);
        K.takista(x0 - .4, 0, z0, x0, H, 0); K.takista(x1, 0, z0, x1 + .4, H, 0); K.takista(x0, 0, z0 - .4, x1, H, z0); K.takista(x0, 0, -.1, x1, H, .4); K.pind(x0, z0, x1, -.1, 0);
        for (let k = 0; k < 13; k++) P.nel(k % 2 ? 0x877c6a : 0x7c7262, [x0 + k, 0, 0], [x0 + k + 1, 0, 0], [x0 + k + 1, 0, z0], [x0 + k, 0, z0]);
        P.nel(MA, [x0, H, z0], [x1, H, z0], [x1, H, 0], [x0, H, 0], C.laud); for (let k = 1; k < 5; k++) P.kast(TU, x0, H - .25, z0 * k / 5 - .15, x1, H, z0 * k / 5 + .15);
        lame(P, MA, C.uks, X, 0, -.03, PI, 2, 3); K.uks(X, -.6, PI, { to: null, label: 'Mine välja', w: 2 });
        for (const x of [X - 4, X + 4]) lame(P, MA, C.aken, x, 1.8, z0 + .02, 0, 1, 2.2);
        const torvik = (x, z) => { P.kast(RA, x - .05, 2.2, z - .05, x + .05, 2.8, z + .05); P.toru(tuli, x, 2.8, z, .12, 0, .35, 6); }, tuli = new T.MeshBasicMaterial({ color: 0xffb040 });
        for (const x of [x0 + .2, x1 - .2]) { torvik(x, -3); torvik(x, -11); }
        // the doors between the rooms
        if (i < 2) { lame(P, MA, C.uks, x1 - .02, 0, -7, -H2, 1.6, 2.7); lame(P, MA, C.s[i + 1], x1 - .03, 2.9, -7, -H2, 2.4, .4); K.uks(x1 - .1, -7, -H2, { to: ['amm', 'piin'][i], label: ['Mine amme juurde', 'Mine piinakambrisse'][i], w: 1.6 }); }
        if (i > 0) { lame(P, MA, C.uks, x0 + .02, 0, -7, H2, 1.6, 2.7); lame(P, MA, C.s[i - 1], x0 + .03, 2.9, -7, H2, 2.4, .4); K.uks(x0 + .1, -7, H2, { to: ['alkeemik', 'amm'][i - 1], label: ['Mine alkeemiku juurde', 'Mine amme juurde'][i - 1], w: 1.6 }); }
        const laud = (x, z, w, d, h = .9) => { P.kast(PU, x - w / 2, h - .1, z - d / 2, x + w / 2, h, z + d / 2); for (const a of [-1, 1]) for (const b of [-1, 1]) P.kast(TU, x + a * (w / 2 - .15) - .07, 0, z + b * (d / 2 - .15) - .07, x + a * (w / 2 - .15) + .07, h - .1, z + b * (d / 2 - .15) + .07); tk(x - w / 2, z - d / 2, x + w / 2, z + d / 2, h); };
        if (i == 0) {
          laud(X - 1, -10, 3.4, 1.3); for (let k = 0; k < 9; k++) { const x = X - 2.5 + k * .37, c = [0x50c060, 0x8a50c0, 0xd0a020, 0x3090c0][k % 4]; P.toru(c, x, .9, -10 + (k % 3 - 1) * .3, .12, .1, .18, 7); P.toru(0xc8d8d8, x, 1.08, -10 + (k % 3 - 1) * .3, .04, .04, .2 + k % 2 * .12, 6); }
          P.kast(MK, X + 3, 0, z0 + .1, X + 5.6, 1.2, z0 + 1.6); P.toru(0xff7020, X + 4.3, 1.2, z0 + .9, .4, .1, .3, 6); P.toru(0x303438, X + 4.3, 1.45, z0 + .9, .45, .65, .7, 9); P.toru(0x60e070, X + 4.3, 2.1, z0 + .9, .58, .58, .06, 9); tk(X + 3, z0, X + 5.6, z0 + 1.7);
          for (let k = 0; k < 3; k++) { P.kast(TU, x0, 1.2 + k * .8, -12.6, x0 + .5, 1.28 + k * .8, -9); for (let j = 0; j < 8; j++) P.toru([0x8a9a50, 0x9a5a30, 0x507080, 0xb0a080][(j + k) % 4], x0 + .25, 1.28 + k * .8, -12.3 + j * .43, .13, .09, .3, 6); } tk(x0, -12.7, x0 + .55, -8.9, 3);
          const meister = K.inimene({ x: X + 1.2, z: -11.2, a: .1, nimi: 'alkeemik Mauritius', pose: 'tootab', look: { age: 66, top: 0x2a3a6a, hair: 0xd8d8d8 }, jutt: ['kulda pole. veel', 'retsept: elavhõbe, kärbseseen, lootus', 'eile plahvatas ainult korra', 'kulmud kasvavad tagasi', 'tarkade kivi oli taskus. pesin ära'] });
          let suits = 0; const pilv = new T.Group(); for (let k = 0; k < 6; k++) pilv.add(K.mesh(new T.SphereGeometry(.45, 7, 5), K.mat(0x78d078), (k % 3 - 1) * .5, k * .3, (k % 2) * .3)); pilv.position.set(X + 4.3, 2.4, z0 + .9); pilv.visible = false; K.g.add(pilv); K.lahti(pilv);
          K.tick(dt => { if (suits <= 0) return; suits -= dt; pilv.visible = suits > 0; pilv.position.y = 2.4 + (3 - suits) * .5; pilv.scale.setScalar(.6 + (3 - suits) * .35); });
          tegu('kuld', X + 4.3, z0 + 2.4, 'Tee kulda', () => { const g = G(), n = o.kuld = (o.kuld || 0) + 1; suits = 3; g.fx(n % 3 == 0 ? 'big' : 'splash'); ytle(meister, ['roheline suits. hea märk', 'natuke veel. või palju', 'PAUH. kulm läks'][(n - 1) % 3]); if (n == 4) { g.add(160, 'tegid peaaegu kulda'); g.toast('see on messing. aga ilus', 'huge'); } });
          tegu('eliksiir', X - 1, -8.6, 'Joo eliksiiri', () => { const g = G(); g.fx('gulp'); if (g.S) g.S.drunk = Math.min(100, (g.S.drunk || 0) + 6); ytle(g.P, K.pick(['maitseb nagu vana sokk', 'keel läks roheliseks', 'ma näen läbi seinte. seal on sein', 'tunnen end 500 aastat noorem']), 2.6); kord('eliksiir', 60, 'jõid alkeemiku eliksiiri'); });
          tegu('raamat', X - 4.4, -5, 'Loe loitsu', () => { ytle(G().P, K.pick(['abra... kadabra... õlle too', 'hokus pokus pudel tagasi', 'simsalabim, Kak vait']), 2.4); G().hiljem(2.2, () => ytle(meister, K.pick(['valesti loed, hea et ei toimi', 'ära seda kolm korda ütle', 'nüüd läks piim hapuks']))); kord('loits', 40, 'lugesid loitsu'); });
          laud(X - 4.4, -6, 1.2, .8, 1); P.kast(0x5a2a22, X - 4.8, 1, -6.25, X - 4, 1.12, -5.75); P.kast(VA, X - 4.75, 1.12, -6.2, X - 4.05, 1.15, -5.8);
        }
        if (i == 1) {
          // the cradle, big enough for a grown man
          const hall = new T.Group(), os = (a, b, c, m, x, y, z) => hall.add(K.mesh(new T.BoxGeometry(a, b, c), K.mat(m), x, y, z)); os(1.3, .15, 2.4, 0x6e4a2a, 0, .45, 0); for (const q of [-.65, .65]) os(.12, .6, 2.4, 0x8a6236, q, .75, 0); for (const q of [-1.2, 1.2]) { os(1.42, .85, .12, 0x8a6236, 0, .85, q); os(1.8, .1, .14, 0x44301c, 0, .08, q); os(.1, .4, .1, 0x44301c, 0, .25, q); } os(1.1, .14, 2.1, 0xe8e4d8, 0, .6, 0); os(.7, .18, .5, 0xffffff, 0, .74, -.7); hall.position.set(X - 2.5, 0, -10.5); K.g.add(hall); K.lahti(hall); tk(X - 3.4, -11.8, X - 1.6, -9.2, 1.1);
          let kiigub = 0; K.tick((dt, t) => { kiigub = Math.max(0, kiigub - dt); hall.rotation.z = Math.sin(t * 2.6) * Math.min(.12, kiigub * .05); });
          P.kast(MK, X + 2, 0, z0 + .1, X + 5, .7, z0 + 1.4); P.kast(MK, X + 2, 1.9, z0 + .1, X + 5, 2.6, z0 + 1.4); for (const x of [X + 2, X + 4.6]) P.kast(MK, x, .7, z0 + .1, x + .4, 1.9, z0 + 1.4); P.toru(0xff7020, X + 3.5, .7, z0 + .8, .35, 0, .5, 6); P.toru(0x2c2c30, X + 3.5, .95, z0 + .8, .3, .5, .6, 9); tk(X + 2, z0, X + 5, z0 + 1.5);
          for (let k = 0; k < 14; k++) { const x = X - 5 + k * .75; P.kast(RA, x, H - 1.1, z0 + 1, x + .02, H - .25, z0 + 1.02); P.toru(k % 3 ? 0x6a7a3a : 0x8a5a7a, x, H - 1.5, z0 + 1, .02, .2, .4, 6); }
          laud(X + 3.5, -5, 2.4, 1.1); for (const x of [X + 2.9, X + 4]) P.toru(0xb8a888, x, .9, -5, .16, .2, .16, 8);
          P.kast(PU, X + 2.4, .4, -6.3, X + 4.6, .48, -5.9); for (const x of [X + 2.5, X + 4.3]) P.kast(TU, x, 0, -6.25, x + .15, .4, -5.95); K.iste(X + 3.5, -6.1, 0, { h: .48 });
          const amm = K.inimene({ x: X, z: -10.2, a: .3, nimi: 'amm Kadri', pose: 'seisab', look: { female: 1, age: 58, top: 0x6a4a6a, hair: 0xb0a090 }, jutt: ['oi kui suureks sa kasvanud oled', 'häll kannab kuni sada kilo. vist', 'puder on tasuta, pahandus maksab', 'kummel aitab kõige vastu, pohmelli vastu ka', 'nii kaua juua ei tohi, pojake'] });
          tegu('puder', X + 3.5, -3.9, 'Söö putru', () => { const g = G(), n = o.puder = (o.puder || 0) + 1; if (n > 3) return ytle(amm, 'kõht läheb lõhki, aitab'); g.fx('gulp'); g.varu.elu?.soo?.(10); ytle(amm, ['lusikas emme eest', 'lusikas Kerbi mütsi eest', 'lusikas opeli eest'][n - 1]); kord('puder', 50, 'sõid amme putru'); });
          tegu('halli', X - 2.5, -8.4, 'Kiiguta hälli', () => { kiigub = 5; heli('kiik'); ytle(amm, K.pick(['ÄÄ-ÄÄ, tudu nüüd', 'tühi häll kiigutab õnnetust. või õlut', 'kõvemini, seal pole kedagi'])); kord('hall', 30, 'kiigutasid suurt hälli'); });
          const maga = () => { const g = G(), q = g.P.sc?.out; g.P.sc = null; if (q) { g.P.p.set(q[0], q[1], q[2]); g.P.v.set(0, 0, 0); g.P.wasG = true; } };
          tegu('tudu', X - 1.1, -10.5, 'Roni hälli', () => { const g = G(); if (g.P.sc) return; const q = g.koht(K, X - 2.5, -10.6, 0, .72), p = g.P.p; g.P.sc = { mis: 'hall', x: q.x, y: q.y, z: q.z, face: q.face, cam: [q.face + 1.2, .9, 4], out: [p.x, p.y, p.z, g.P.face], pose: m => { m.body.rotation.x = -H2; m.body.position.set(0, .16, .85); m.armL.rotation.set(-.4, 0, .3); m.armR.rotation.set(-2.4, 0, -.2); } }; kiigub = 6; ytle(amm, 'magama, suur poiss', 2.6); kord('tudu', 90, 'magasid hällis'); });
          K.tegu({ id: 'arka', x: X - 1.1, z: -10.5, r: 1.6, sc: 1, on: () => K.G.P.sc?.mis == 'hall', label: 'Roni välja', fn: maga });
          tegu('tee', X - 4.6, -5, 'Joo ravimteed', () => { const g = G(); g.fx('gulp'); if (g.S) g.S.drunk = Math.max(0, (g.S.drunk || 0) - 12); ytle(g.P, K.pick(['pea lööb klaariks', 'maitseb nagu heinamaa']), 2.2); kord('tee', 40, 'jõid amme teed'); }); laud(X - 4.6, -6, 1, .8, .85); P.toru(0x8a5030, X - 4.6, .85, -6, .2, .14, .3, 8);
        }
        if (i == 2) {
          // the rack with a straw man on it
          const R = X - 2.5; laud(R, -10, 1.5, 3, .9); for (const z of [-11.7, -8.3]) { P.kast(TU, R - .9, .9, z - .08, R + .9, 1.3, z + .08); P.toru(RA, R - 1, 1.1, z, .2, .2, .12, 8); }
          const olg = new T.Group(), ol = (geo, c, x, y, z) => { const q = K.mesh(geo, K.mat(c), x, y, z); olg.add(q); return q; }; ol(new T.BoxGeometry(.5, .28, .9), 0x8a5a3a, 0, 0, 0); ol(new T.SphereGeometry(.24, 8, 6), 0xd8b860, 0, .02, -.75); for (const q of [-.18, .18]) { ol(new T.BoxGeometry(.18, .18, 1), 0xc8a850, q, 0, .9); ol(new T.BoxGeometry(.14, .14, .8), 0xc8a850, q * 2.2, 0, -.75); } olg.position.set(R, 1.08, -10); K.g.add(olg); K.lahti(olg);
          let venib = 1; K.tick(dt => { olg.scale.z += (venib - olg.scale.z) * Math.min(1, dt * 3); });
          // pillars of the block, the chains, the iron cage
          for (let k = 0; k < 12; k++) { const a = k / 12 * PI * 2; P.kast(RA, X + 4 + Math.cos(a) * .8 - .04, 0, -11.4 + Math.sin(a) * .8 - .04, X + 4 + Math.cos(a) * .8 + .04, 2.4, -11.4 + Math.sin(a) * .8 + .04); } P.toru(RA, X + 4, 2.4, -11.4, .9, .1, .4, 12); tk(X + 3.1, -12.3, X + 4.9, -10.5, 2.6);
          for (let k = 0; k < 7; k++) { const x = x1 - .12, z = -3.5 - (k % 3) * .2; P.kast(RA, x, 3.2 - k * .26, z - .06, x + .06, 3.42 - k * .26, z + .06); }
          P.kast(TU, x1 - 1.2, 0, -5.4, x1 - .1, .9, -4.2); for (let k = 0; k < 6; k++) P.toru([VA, 0xd04040, 0x40a040][k % 3], x1 - .9 + (k % 2) * .5, .9, -5.2 + k * .18, .02, .1, .5, 5); tk(x1 - 1.25, -5.45, x1, -4.15, 1);
          P.kast(PU, X + 1.4, .4, -5.3, X + 2.2, .5, -4.5); for (const x of [X + 1.45, X + 2.05]) P.kast(TU, x, 0, -5.2, x + .1, .4, -4.6); K.iste(X + 1.8, -4.9, -H2, { h: .5 });
          const timukas = K.inimene({ x: X + .8, z: -9.4, a: -.7, nimi: 'timukas Volli', pose: 'seisab', look: { age: 45, top: 0x6a1a1a, hair: 0x101010, hat: 1 }, jutt: ['ma olen väga õrn timukas', 'ainult sulega. muu keelas muuseum', 'õlgmees pole veel midagi üles tunnistanud', 'mul on vilets selg, see amet ei sobi', 'puuris istumine on peres kõigile meeldinud'] });
          tegu('pink', R, -7.3, 'Keera pinki', () => { const g = G(), n = o.pink = (o.pink || 0) + 1; venib = 1 + (n % 4) * .14; heli('kolks'); ytle(g.P, ['krõks', 'krõõks', 'KRÕÕÕKS', 'oi. läks tagasi'][(n - 1) % 4], 1.6); if (n == 3) { g.add(80, 'venitasid õlgmehe pikemaks'); g.hiljem(1.8, () => ytle(timukas, 'nüüd ta on korvpallur')); } });
          tegu('kodi', x1 - 1.9, -4.8, 'Võta kõditussulg', () => { const g = G(); ytle(timukas, K.pick(['tunnista, kus sa õlle peitsid', 'kõdi-kõdi. räägi', 'jalatallad paljaks'])); g.hiljem(2, () => ytle(g.P, K.pick(['HIHIHII, KÜLMKAPIS', 'MA EI UTLE... hahaha', 'KAK JÕI ÄRA, AU ÕIGE']))); kord('kodi', 70, 'tunnistasid sule all üles'); });
          const valja = () => { const g = G(), q = g.P.sc?.out; g.P.sc = null; if (q) { g.P.p.set(q[0], q[1], q[2]); g.P.v.set(0, 0, 0); g.P.wasG = true; } };
          tegu('puur', X + 4, -9.8, 'Astu puuri', () => { const g = G(); if (g.P.sc) return; const q = g.koht(K, X + 4, -11.4, 0, 0), p = g.P.p; g.P.sc = { mis: 'puur', x: q.x, y: q.y, z: q.z, face: q.face, cam: [q.face + PI - .5, .25, 3.6], out: [p.x, p.y, p.z, g.P.face], pose: m => { m.armL.rotation.set(-1.4, 0, .35); m.armR.rotation.set(-1.4, 0, -.35); } }; heli('kolks'); ytle(g.P, K.pick(['lase välja', 'siin on täitsa hubane', 'tooge õlu trellide vahelt']), 2.4); kord('puur', 60, 'istusid raudpuuris'); });
          K.tegu({ id: 'puurist', x: X + 4, z: -9.8, r: 1.6, sc: 1, on: () => K.G.P.sc?.mis == 'puur', label: 'Lükka uks lahti', fn: () => { ytle(timukas, 'ta polnudki lukus'); valja(); } });
        }
        P.lopp(); K.valgus(X, 4, -8, [0xc0ffc8, 0xffe0b0, 0xffb080][i], 10, 14); K.valgus(X + [4, 3.5, -3][i], 2, -11, [0x70ff80, 0xff8830, 0xff7030][i], 5, 7); K.valgus(X, 3, -2.5, 0xffd0a0, 4, 9);
      } }];
    })), tapp: []
  });
}
