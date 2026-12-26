// Tartu viltune maja: the leaning house at the river end of the town hall square, three pale floors and a red hip roof tipped a few degrees to the left, now the art museum; inside a gallery with a sloping floor and paintings that hang straight, and a back room where the head spins. Frame: the middle of the house, +z the front to the square.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const Pliiats = (K, k = 0, D = 0) => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m, C = Math.cos(k), S = Math.sin(k), t = p => k ? [p[0] * C - p[1] * S, p[0] * S + p[1] * C, p[2]] : p;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...t(a), ...t(b), ...t(c)); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    const kast = (m, x0, y0, z0, x1, y1, z1) => { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); };
    const toru = (m, x, y, z, r0, r1, h, n = 8, a0 = 0) => { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2, q = (r, v, j) => [x + Math.sin(v) * r, y + j, z + Math.cos(v) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } };
    const pulk = (m, a, b, r, n = 5, r1 = r) => { const d = new T.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize(), u = new T.Vector3(Math.abs(d.y) > .9 ? 1 : 0, Math.abs(d.y) > .9 ? 0 : 1, 0).cross(d).normalize(), v = d.clone().cross(u), q = (p, s, i) => { const w = i / n * PI * 2; return [p[0] + (u.x * Math.cos(w) + v.x * Math.sin(w)) * s, p[1] + (u.y * Math.cos(w) + v.y * Math.sin(w)) * s, p[2] + (u.z * Math.cos(w) + v.z * Math.sin(w)) * s]; }; for (let i = 0; i < n; i++) { nel(m, q(a, r, i), q(a, r, i + 1), q(b, r1, i + 1), q(b, r1, i)); kolm(m, q(b, r1, i), q(b, r1, i + 1), b); } };
    const pall = (m, x, y, z, r, n = 7) => { toru(m, x, y, z, r, r * .7, r * .7, n); toru(m, x, y + r * .7, z, r * .7, 0, r * .3, n); toru(m, x, y, z, r, r * .7, -r * .7, n); toru(m, x, y - r * .7, z, r * .7, 0, -r * .3, n); };
    const at = (x, z, a) => (i, y, d = 0) => [x + i * Math.cos(a) + d * Math.sin(a), y, z - i * Math.sin(a) + d * Math.cos(a)];
    const lapp = (m, x, y, z, a, w, h, d = 0, u) => { const p = at(x, z, a); d += D; nel(m, p(-w / 2, y, d), p(w / 2, y, d), p(w / 2, y + h, d), p(-w / 2, y + h, d), u); };
    const kaar = (m, x, y, z, a, w, h, d = 0) => { d += D; const p = at(x, z, a), l = [[-w / 2, 0], [w / 2, 0]]; for (let i = 0; i <= 8; i++) { const q = i / 8 * PI; l.push([Math.cos(q) * w / 2, h - w / 2 + Math.sin(q) * w / 2]); } for (let i = 0; i < l.length; i++) { const A = l[i], E = l[(i + 1) % l.length]; kolm(m, p(0, y + h * .45, d), p(A[0], y + A[1], d), p(E[0], y + E[1], d)); } };
    const lopp = () => { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } B.clear(); };
    return { kolm, nel, kast, toru, pulk, pall, at, lapp, kaar, lopp };
  };
  const cell = (x, y, w, h, e = 1) => { const a = (x + e) / 512, b = (x + w - e) / 512, c = 1 - (y + h - e) / 512, d = 1 - (y + e) / 512; return [[a, c], [b, c], [b, d], [a, d]]; };
  const maapind = K => { const [X, Z] = K.linna(0, 0), h = World.ground(X, Z); return (x, z) => World.ground(...K.linna(x, z)) - h; };
  const SE = 0xeee4c6, SK = 0xd8ccaa, VA = 0xf8f4e8, HA = 0x8c8880, KA = 0x9e4c38, TU = 0x4a2c1c, KU = 0xc9a03a, L = .101, TN = Math.tan(L);
  let PILT;
  const C = { silt: cell(0, 0, 512, 56), aken: cell(0, 64, 64, 96), uks: cell(64, 64, 80, 144), pealkiri: cell(160, 64, 352, 40), spiraal: cell(384, 112, 128, 128, 3), m: [0, 1, 2, 3].map(i => cell(i * 128, 256, 128, 160, 3)), m2: [0, 1].map(i => cell(i * 160, 416, 160, 96, 3)) };
  const pildid = K => PILT ||= K.tex(512, 512, g => {
    let s = 11; const r = () => (s = s * 16807 % 2147483647) / 2147483647, F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, t = (q, x, y, z, c, w = 500, f = 'Georgia,serif') => { g.fillStyle = c; g.font = `bold ${z}px ${f}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, x, y, w); }, o = (c, x, y, a, b = a) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b, 0, 0, 7); g.fill(); };
    F('#fff', 0, 0, 512, 512); F('#f4efe2', 0, 0, 512, 56); t('TARTU KUNSTIMUUSEUM', 256, 30, 34, '#3a2a22', 496);
    F('#3e566a', 0, 64, 64, 96); F('#566f84', 3, 67, 28, 42); for (const y of [64, 108, 156]) F('#f8f4e8', 0, y, 64, 4); for (const x of [0, 30, 61]) F('#f8f4e8', x, 64, 3, 96); F('rgba(255,255,255,.18)', 36, 70, 10, 30);
    F('#5a3422', 64, 64, 80, 144); for (const x of [70, 108]) for (const y of [112, 160]) { F('#442616', x, y, 30, 40); F('#6a3e28', x + 4, y + 4, 22, 32); } F('#2c3c4a', 72, 72, 64, 30); F('#5a3422', 103, 64, 3, 144); o('#d8ac3c', 98, 152, 3); o('#d8ac3c', 112, 152, 3);
    F('#f4efe2', 160, 64, 352, 40); t('PILDID ON SIRGED', 336, 85, 26, '#7a2a24', 340);
    F('#f4efe2', 384, 112, 128, 128); g.strokeStyle = '#1c1c28'; g.lineWidth = 7; for (let a0 = 0; a0 < 3; a0++) { g.strokeStyle = ['#b8362c', '#24507a', '#1c1c28'][a0]; g.beginPath(); for (let i = 0; i < 80; i++) { const a = i / 80 * 12 + a0 * 2.094, q = i / 80 * 60; g[i ? 'lineTo' : 'moveTo'](448 + Math.cos(a) * q, 176 + Math.sin(a) * q); } g.stroke(); }
    const raam = (x, y, w, h, fn) => { F('#b88a32', x, y, w, h); F('#e0b95a', x + 4, y + 4, w - 8, h - 8); g.save(); g.beginPath(); g.rect(x + 10, y + 10, w - 20, h - 20); g.clip(); g.translate(x + 10, y + 10); fn(w - 20, h - 20); g.restore(); };
    raam(0, 256, 128, 160, (w, h) => { F('#2c3a2c', 0, 0, w, h); o('#d8a884', w / 2, 52, 24, 30); o('#3a2416', w / 2, 30, 27, 16); F('#6a2030', 20, 84, w - 40, 80); o('#fff', w / 2 - 9, 48, 4); o('#fff', w / 2 + 9, 48, 4); o('#111', w / 2 - 9, 48, 2); o('#111', w / 2 + 9, 48, 2); F('#8a4a3a', w / 2 - 8, 66, 16, 3); });
    raam(128, 256, 128, 160, (w, h) => { F('#9cc4d8', 0, 0, w, h); F('#5a7a3a', 0, 90, w, 60); F('#4a7ab0', 0, 112, w, 16); o('#f4f0e0', 30, 28, 18, 9); g.fillStyle = '#c8b890'; g.fillRect(58, 58, 24, 34); g.fillStyle = '#9e3c2c'; g.beginPath(); g.moveTo(54, 60); g.lineTo(70, 40); g.lineTo(86, 60); g.fill(); });
    raam(256, 256, 128, 160, (w, h) => { F('#e8d8b0', 0, 0, w, h); for (let i = 0; i < 16; i++) F(['#b8362c', '#24507a', '#d8a832', '#1c1c28'][(r() * 4) | 0], r() * w, r() * h, 8 + r() * 44, 8 + r() * 30); });
    raam(384, 256, 128, 160, (w, h) => { F('#6a5a8a', 0, 0, w, h); F('#3a2c20', 0, 110, w, 40); o('#d8d0c0', 54, 92, 30, 20); o('#d8d0c0', 80, 70, 14, 14); F('#3a2c20', 36, 104, 6, 24); F('#3a2c20', 68, 104, 6, 24); o('#111', 85, 67, 3); o('#f4d84a', 20, 22, 12); });
    raam(0, 416, 160, 96, (w, h) => { F('#c86a3a', 0, 0, w, h); F('#24384a', 0, 46, w, 40); o('#f4d84a', 70, 46, 20); for (let i = 0; i < 6; i++) F('#e8a050', 40 + i * 6, 52 + i * 5, 60 - i * 8, 2); });
    raam(160, 416, 160, 96, (w, h) => { F('#3a4a3a', 0, 0, w, h); for (let i = 0; i < 7; i++) { o(['#c02c30', '#e0a828', '#7a9a3a'][i % 3], 24 + i * 16, 50 - (i % 2) * 10, 11); } F('#e8e0cc', 0, 62, w, 14); });
  });
  const X0 = z => -7.93 + 4.81 * (z + 17.25) / 34.47, X1 = z => 5.54 - .12 * (z + 17.25) / 34.47, Z0 = -17.25, Z1 = 17.22, H = 11.6;
  const kere = (P, lahe, m) => {
    const { nel, kolm, lapp, kast, toru } = P, A = [X1(Z1), Z1], B = [X0(Z1), Z1], C2 = [X0(Z0), Z0], D = [X1(Z0), Z0];
    const sein = (col, a, b, y0, y1) => nel(col, [a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]]);
    for (const [a, b] of [[B, A], [A, D], [D, C2], [C2, B]]) { sein(SE, a, b, -2, H); if (!lahe) continue; const n = Math.atan2(a[1] - b[1], b[0] - a[0]), len = Math.hypot(b[0] - a[0], b[1] - a[1]), mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2; lapp(HA, mx, -2, mz, n, len + .12, 2.55, .05); lapp(VA, mx, 4.1, mz, n, len + .2, .28, .09); lapp(SK, mx, .55, mz, n, len + .06, 3.55, .025); lapp(VA, mx, H - .35, mz, n, len + .5, .45, .2);
      const k = len > 20 ? 9 : 3; for (let i = 0; i < k; i++) { const t = (i + .5) / k, x = a[0] + (b[0] - a[0]) * t, z = a[1] + (b[1] - a[1]) * t, uks = len < 10 && a == B && i == 1; for (const [y, h] of [[1.25, 2.2], [5.1, 2.4], [8.3, 2.2]]) { if (uks && y < 2) continue; lapp(VA, x, y - .14, z, n, 1.44, h + .28, .07); lapp(m, x, y, z, n, 1.16, h, .11, C.aken); if (y == 5.1) { const p = P.at(x, z, n); kolm(VA, p(-.82, y + h + .24, .12), p(.82, y + h + .24, .12), p(0, y + h + .66, .12)); } } }
      for (const t of [.012, .988]) lapp(VA, a[0] + (b[0] - a[0]) * t, .55, a[1] + (b[1] - a[1]) * t, n, .4, H - .9, .1); }
    const o = .55, a = [X0(Z1) - o, H, Z1 + o], b = [X1(Z1) + o, H, Z1 + o], c = [X1(Z0) + o, H, Z0 - o], d = [X0(Z0) - o, H, Z0 - o], e = [.9, 16.4, 11.5], f = [-1.1, 16.4, -11];
    kolm(KA, a, b, e); nel(KA, b, c, f, e); kolm(KA, c, d, f); nel(KA, d, a, e, f); nel(VA, d, c, b, a);
    for (const [x, z] of [[.6, 6], [-.6, -5]]) { kast(VA, x - .45, 13, z - .35, x + .45, 17.4, z + .35); kast(KA, x - .55, 17.4, z - .45, x + .55, 17.6, z + .45); }
    if (!lahe) return;
    lapp(VA, 1.15, 0, Z1, 0, 2.1, 3.55, .12); lapp(m, 1.15, .1, Z1, 0, 1.6, 3.2, .16, C.uks); lapp(VA, 1.15, 3.6, Z1, 0, 2.6, .2, .3); lapp(m, 1.15, 4.42, Z1, 0, 6, .66, .18, C.silt);
  };
  const kamber = (K, P, x0, z0, x1, z1, h, sein, pn) => {
    const xm = (x0 + x1) / 2, zm = (z0 + z1) / 2, w = x1 - x0, d = z1 - z0, n = Math.round(w / .45);
    for (let i = 0; i < n; i++) { const a = x0 + w * i / n, b = x0 + w * (i + 1) / n; P.nel(pn[i % 2], [a, 0, z1], [b, 0, z1], [b, 0, z0], [a, 0, z0]); }
    P.nel(0xf4efe0, [x0, h, z0], [x1, h, z0], [x1, h, z1], [x0, h, z1]);
    for (const [x, z, a, l] of [[xm, z0, 0, w], [xm, z1, PI, w], [x0, zm, H2, d], [x1, zm, -H2, d]]) { P.lapp(sein, x, -.1, z, a, l, h + .2); P.lapp(VA, x, 0, z, a, l, .2, .08); P.lapp(VA, x, h - .24, z, a, l, .24, .08); }
    const y0 = x0 * TN, y1 = x1 * TN; K.takista(x0 - .9, y0 - 1, z0, x0 + .1, y0 + h, z1); K.takista(x1 - .25, y1 - 1, z0, x1 + .5, y1 + h, z1); K.takista(x0, y0 - 1, z0 - .4, x1, y1 + h, z0); K.takista(x0, y0 - 1, z1, x1, y1 + h, z1 + .4); K.pind(x0, z0, x1, z1, x => x * TN);
  };
  const loe = (K, k) => K.o[k] = (K.o[k] || 0) + 1, mina = (K, t, s = 2.6) => K.G.say(K.G.P, t, s), punkt = (K, k, p, t) => { if (!K.o[k]) { K.o[k] = 1; K.G.add(p, t); } };
  const paus = (K, x, z, a, sek, pose, cam, vaade, lopp) => { const g = K.G, c = g.koht?.(K, x, z, a); if (!c || g.P.sc) return; const sc = g.P.sc = { x: c.x, y: K.g.position.y + x * TN, z: c.z, face: c.face, pose, cam: [c.face + cam[0], cam[1], cam[2]], vaade, out: [g.P.p.x, g.P.p.y, g.P.p.z, g.P.face] }; g.hiljem(sek, () => { if (g.P.sc === sc) { g.P.sc = null; g.P.p.set(...sc.out.slice(0, 3)); } lopp?.(); }); };
  const maal = (Q, m, x, y, z, a, w, h, u) => { Q.lapp(m, x, y + x * TN, z, a, w, h, .1, u); Q.lapp(0x2a2a2a, x, y + h + x * TN, z, a, .03, .45, .09); };

  Koht({
    id: 'tartu_viltune_maja', nimi: 'Viltune maja', x: 117325.8, z: 113622.8, a: .421, r: 22, kaugus: 450, etak: [642094], takso: [117334.5, 113652, 3.56],
    valis(K) {
      const m = pildid(K), P = Pliiats(K, L); kere(P, 1, m); P.lopp();
      for (let i = 0; i < 8; i++) { const a = Z0 + i * (Z1 - Z0) / 8, b = a + (Z1 - Z0) / 8; K.takista(X0(b) - .1, -3, a, X1(a) - .1, 13, b); }
      const Q = Pliiats(K); Q.toru(0x2e3034, 7.2, -.4, 18.6, .14, .08, 5, 8); Q.toru(0x2e3034, 7.2, 4.6, 18.6, .1, .3, .2, 6); Q.toru(0xfff0b0, 7.2, 4.8, 18.6, .3, .22, .45, 6); Q.toru(0x2e3034, 7.2, 5.25, 18.6, .34, 0, .25, 6); Q.lopp(); K.ring(7.2, 18.6, .16, -1, 5);
      K.uks(1.1, 17.7, 0, { to: 'saal', label: 'Astu muuseumi', w: 1.8 });
      K.tegu({ id: 'toeta', x: -4.2, z: 18, r: 2, label: 'Toeta maja püsti', fn: () => { const n = loe(K, 'toeta'); K.G.fx?.('crank'); paus(K, -3.6, 17.95, PI, 3, (mm, t) => { mm.armL?.rotation.set(-1.55, 0, .15); mm.armR?.rotation.set(-1.55, 0, -.15); mm.legL?.rotation.set(.4 + Math.sin(t * 9) * .05, 0, 0); mm.legR?.rotation.set(-.4, 0, 0); }, [-1.9, .12, 4], null, () => mina(K, ['ei liigu. ma liigun', 'sentimeeter tuli. vist', 'kui ma lahti lasen, kukub', 'see on nüüd minu elutöö'][(n - 1) % 4])); mina(K, 'hoian, hoian', 2); punkt(K, 'p_t', 80, 'päästsid maja ümberkukkumisest'); } });
      K.inimene({ x: 4.6, z: 21, a: -2.6, nimi: 'giid Marju', pose: 'seisab', jutt: ['maja on viltu, sina oled ka. maja on kauem', 'üks külg seisab vanal linnamüüril, teine lootusel', 'Pisa tornist viltum. meie oma', 'ehitatud 1793. vajuma hakkas pärast, ausalt', 'kalluta pead, siis on kõik korras'], look: { top: 0x7a3a5a, hair: 0x6a3a1a, age: 39, female: 1, glasses: 1 } });
    },
    kauge(K) { World.ground(117325.8, 113622.8); const P = Pliiats(K, L); kere(P, 0); P.lopp(); },
    sees: {
      saal: { h: 4.4, valgus: { taevas: 0xfff8ec, maa: 0x8a7a66 }, tee(K) {
        const m = pildid(K), P = Pliiats(K, L, .06), Q = Pliiats(K), x0 = -2.9, x1 = 5.1;
        kamber(K, P, x0, 1, x1, 16.8, 3.9, 0x8a2f34, [0xa8804e, 0x9a7444]);
        for (const [z, i] of [[5, 0], [9, 1], [13, 2]]) { P.lapp(m, x0, 1.1, z, H2, 1.5, 1.9, .06, C.m[i]); }
        P.lapp(m, x1, 1.2, 9.5, -H2, 2.6, 1.55, .06, C.m2[0]); P.lapp(m, x1, 1.2, 13.4, -H2, 1.5, 1.9, .06, C.m[3]);
        P.lapp(TU, 2.6, 0, 1, 0, 1.5, 2.8, .08); P.lapp(0x1a100a, 2.6, 0, 1, 0, 1.2, 2.6, .12);
        P.lapp(TU, 1.1, 0, 16.8, PI, 1.8, 3.2, .06); P.lapp(m, 1.1, .05, 16.8, PI, 1.6, 3, .1, C.uks);
        P.lapp(m, x1, 3, 5, -H2, 3.4, .42, .08, C.pealkiri);
        maal(Q, m, -1.4, 1.2, 1.06, 0, 1.5, 1.9, C.m[1]); maal(Q, m, .5, 1.2, 1.06, 0, 1.2, 1.5, C.m[0]); maal(Q, m, 4, 1.3, 16.74, PI, 1.5, 1.1, C.m2[1]); maal(Q, m, -1.7, 1.3, 16.74, PI, 1.4, 1.8, C.m[2]);
        P.kast(TU, .5, .36, 7.5, 1.5, .48, 10.5); for (const z of [7.7, 10.2]) P.kast(TU, .6, 0, z, 1.4, .36, z + .1); K.takista(.5, -.5, 7.5, 1.5, .5, 10.5); for (const z of [8.3, 9.7]) K.iste(1, z, -H2, { h: .5, y: 1 * TN });
        P.kast(0x5a3a22, -2.7, 0, 13.6, -1.6, 1, 15.2); P.kast(VA, -2.75, 1, 13.55, -1.55, 1.06, 15.25); K.takista(-2.75, -1, 13.55, -1.55, .9, 15.25); P.kast(KU, -2, 1.06, 14.9, -1.75, 1.2, 15.1);
        for (let i = 0; i < 4; i++) { const z = 4 + i * 3.6; P.toru(KU, -1.7, 0, z, .14, .05, .95, 8); if (i < 3) P.pulk(0x6a1a2a, [-1.7, .9, z], [-1.7, .9, z + 3.6], .03, 4); }
        P.lopp(); Q.lopp(); K.valgus(1, 3.4, 5, 0xfff0d8, 7, 11); K.valgus(1, 3.4, 12, 0xfff0d8, 7, 11);
        const kassa = K.inimene({ x: -2.3, z: 14.3, y: -2.3 * TN, a: H2, nimi: 'piletimüüja Hilde', pose: 'seisab', jutt: ['pilet on kolm eurot, pearinglus tasuta', 'põrand on viltu, raha ära maha pane', 'pildid on sirged. sina vaata ennast', 'tagumine tuba on tugevatele', 'kohvi me ei paku. voolab tassist välja'], look: { top: 0x2a3a4a, hair: 0xc8c8c8, age: 66, female: 1, glasses: 1 } });
        const pall = K.mesh(new T.SphereGeometry(.16, 10, 8), K.mat(0xd8342c), 3.6, 3.6 * TN + .16, 4); K.lahti(pall); let v = 0, veereb = false;
        K.tick(dt => { if (!veereb) return; v += dt * 1.3; pall.position.x -= v * dt; pall.position.y = pall.position.x * TN + .16; pall.rotation.z += v * dt / .16; if (pall.position.x < -2.5) { pall.position.x = -2.5; veereb = false; K.G.say(kassa, 'jälle pall. kolmas tänane', 2.4); } });
        K.uks(1.1, 16.4, PI, { to: null, label: 'Mine välja', w: 1.8, y: 1.1 * TN }); K.uks(2.6, 1.3, 0, { to: 'pea', label: 'Mine tagumisse tuppa', w: 1.2, y: 2.6 * TN });
        K.tegu({ id: 'pall', x: 3.6, z: 4.4, y: 3.6 * TN, r: 1.3, on: () => !veereb, label: 'Lase pall veerema', fn: () => { pall.position.set(3.6, 3.6 * TN + .16, 4); v = 0; veereb = true; mina(K, 'see läheb ise', 2); punkt(K, 'p_p', 50, 'tõestasid et põrand on viltu'); } });
        for (const [id, z, label, jutud] of [['daam', 5, 'Vaata portreed', ['ta vaatab mind. igalt poolt', 'sama nägu kui maakler', 'kulmud on kahtlased']], ['maastik', 9, 'Vaata maastikku', ['jõgi voolab raamist välja', 'ainus sirge asi siin majas', 'ma tahan sinna puhkama']], ['abstrakt', 13, 'Vaata moodsat', ['ma oskaks ka. ei oska', 'see on kindlasti tagurpidi', 'kunstnik istus värvidele']]]) K.tegu({ id, x: x0 + 1, z, y: (x0 + 1) * TN, r: 1.2, label, fn: () => { mina(K, jutud[(loe(K, id) - 1) % 3]); punkt(K, 'p_' + id, 20, 'käisid näitusel'); } });
      } },
      pea: { h: 4.4, valgus: { taevas: 0xf0e8ff, maa: 0x6a5a66 }, tee(K) {
        const m = pildid(K), P = Pliiats(K, L, .06), Q = Pliiats(K), x0 = -4.4, x1 = 5, z0 = -16.5, z1 = .8;
        kamber(K, P, x0, z0, x1, z1, 4, 0x2f4a5a, [0x8a6a48, 0x6a4a30]);
        for (const [z, i] of [[-12, 0], [-8, 1], [-4, 0]]) P.lapp(m, x0, 1.2, z, H2, 2.4, 1.45, .06, C.m2[i]);
        for (const [z, i] of [[-11, 3], [-5, 2]]) P.lapp(m, x1, 1.1, z, -H2, 1.5, 1.9, .06, C.m[i]);
        P.lapp(TU, 2.6, 0, z1, PI, 1.5, 2.8, .08); P.lapp(0x1a100a, 2.6, 0, z1, PI, 1.2, 2.6, .12);
        maal(Q, m, -2.6, 1.2, z1 - .06, PI, 1.4, 1.8, C.m[0]); maal(Q, m, -2.8, 1.2, z0 + .06, 0, 1.3, 1.6, C.m[2]); maal(Q, m, 3.2, 1.2, z0 + .06, 0, 1.3, 1.6, C.m[1]);
        Q.pulk(KU, [0, 3.95, -8], [0, 2.9, -8], .02, 4); Q.toru(KU, 0, 2.75, -8, .5, .08, .18, 8); for (let i = 0; i < 6; i++) Q.toru(0xfff4c8, Math.sin(i) * .46, 2.9, -8 + Math.cos(i) * .46, .06, .02, .22, 5);
        Q.pulk(0xcccccc, [3.4, 4.3, -2.6], [3.4, 1.2, -2.6], .008, 3); Q.toru(KU, 3.4, 1.0, -2.6, 0, .09, .22, 6);
        for (const [a, b] of [[-.45, -.1], [.45, .1]]) P.pulk(TU, [-2.4 + a, 0, -5], [-2.4 + b, 2, -5.1], .04, 4); P.pulk(TU, [-2.4, 0, -5.8], [-2.4, 1.9, -5.1], .04, 4); P.lapp(VA, -2.4, .9, -4.96, 0, 1, .8, 0); K.ring(-2.4, -5.2, .55, -1, 1.5);
        P.kast(TU, -.7, .36, -9.6, .7, .48, -8.9); for (const x of [-.6, .5]) P.kast(TU, x, 0, -9.5, x + .1, .36, -9); K.takista(-.7, -.5, -9.6, .7, .5, -8.9); K.iste(0, -9.2, PI, { h: .5, y: 0 });
        P.lopp(); Q.lopp(); K.valgus(0, 3, -8, 0xfff0d8, 8, 13); K.valgus(0, 3, -14, 0xc8d8ff, 5, 9);
        const spir = K.mesh(new T.CircleGeometry(1.2, 24), m, 0, 2.1, z0 + .14); { const u = spir.geometry.attributes.uv, c = C.spiraal; for (let i = 0; i < u.count; i++) u.setXY(i, c[0][0] + u.getX(i) * (c[1][0] - c[0][0]), c[0][1] + u.getY(i) * (c[2][1] - c[0][1])); } K.lahti(spir); K.tick((dt) => spir.rotation.z -= dt * 1.1);
        K.uks(2.6, .5, PI, { to: 'saal', label: 'Mine tagasi saali', w: 1.2, y: 2.6 * TN });
        K.tegu({ id: 'pea', x: 0, z: -13, y: 0, r: 1.8, label: 'Vaata keerist', fn: () => { const n = loe(K, 'keeris'), f = K.g.position; let t0 = 0; paus(K, 0, -13.2, PI, 7, (mm, t) => { if (mm.body) mm.body.rotation.z = Math.sin(t * 1.6) * .14; mm.armL?.rotation.set(0, 0, .7); mm.armR?.rotation.set(0, 0, -.7); }, [0, .1, 3.4], (cam, dt) => { t0 += dt; const [X, Z] = K.linna(0, -9.8), [U, V] = K.linna(0, -16.4); cam.position.set(X, f.y + 2.4, Z); cam.lookAt(U, f.y + 1.8, V); cam.rotateZ(Math.sin(t0 * 1.2) * .5); }, () => mina(K, ['maailm käib ringi. tasuta', 'kumb meist viltu on', 'ma näen kahte maali. üks on uks', 'see on parem kui kuus õlut'][(n - 1) % 4])); K.G.fx?.('trip'); punkt(K, 'p_k', 120, 'pea hakkas kunstist ringi käima'); } });
        K.tegu({ id: 'maali', x: -2.4, z: -3.8, y: -2.4 * TN, r: 1.3, label: 'Maali pilt', fn: () => { mina(K, ['tuli koer. pidi olema raekoda', 'see on autoportree. kahjuks', 'maalisin sirge maja, valetasin', 'keegi pakkus kaks eurot, et ma lõpetaks'][(loe(K, 'maal') - 1) % 4]); K.G.fx?.('milk'); punkt(K, 'p_ma', 40, 'maalisid meistriteose'); } });
        K.tegu({ id: 'lood', x: 3.4, z: -2.1, y: 3.4 * TN, r: 1.3, label: 'Uuri loodinööri', fn: () => { mina(K, ['nöör on sirge. kõik muu valetab', 'viis koma kaheksa kraadi', 'lõpuks keegi aus'][(loe(K, 'nöör') - 1) % 3]); punkt(K, 'p_l', 25, 'mõõtsid maja ära'); } });
      } }
    }, tapp: []
  });
}
