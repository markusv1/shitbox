// Tartu toomkirik on Toomemägi: the red brick ruin of the cathedral, two cut-down west towers with a view from their tops, roofless arcades, and the old choir rebuilt as the university museum with a white hall. Frame: the west front of the museum, +z west along the ruined nave, +x south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, KV = 0xc9b89a, KT = 0x6a4a3a, VA = 0xefeae0, PU = 0x4a2f1f, MU = 0x3a3a3c, KU = 0xc9a03a, KATUS = 0x5a5f62;
  let TE, AT;
  const cell = (x, y, w, h) => { const a = (x + 1) / 512, b = (x + w - 1) / 512, c = 1 - (y + h - 1) / 256, d = 1 - (y + 1) / 256; return [[a, c], [b, c], [b, d], [a, d]]; };
  const C = { aken: cell(0, 0, 96, 192), uks: cell(96, 0, 96, 160), raamat: cell(192, 0, 128, 96), silt: cell(192, 96, 320, 40), pilt: cell(320, 0, 96, 96), kaart: cell(416, 0, 96, 96), silt2: cell(192, 136, 320, 40) };
  const pildid = K => {
    if (TE) return; let s = 11; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    TE = K.tex(256, 256, g => { g.fillStyle = '#c9b7a4'; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 24; j++) { let x = -(j % 2) * 12; while (x < 256) { const w = j % 2 ? 24 : 24, v = r(), c = v < .1 ? [112, 62, 48] : v < .25 ? [188, 112, 80] : [160, 80, 58], q = r() * 20 - 10; g.fillStyle = `rgb(${c.map(k => k + q | 0).join()})`; g.fillRect(x + .8, j * 10.67 + .9, w - 1.6, 9); x += w; } } for (let i = 0; i < 24; i++) { g.fillStyle = `rgba(${r() < .5 ? '60,30,20' : '220,200,170'},.14)`; g.beginPath(); g.ellipse(r() * 256, r() * 256, 8 + r() * 24, 6 + r() * 14, 0, 0, 7); g.fill(); } });
    TE.map.wrapS = TE.map.wrapT = T.RepeatWrapping;
    AT = K.tex(512, 256, g => {
      const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, t = (q, x, y, w, z, c) => { g.fillStyle = c; g.font = `bold ${z}px Georgia,serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, x, y, w); };
      F('#fff', 0, 0, 512, 256); F('#d8cbb0', 0, 0, 96, 192); for (let i = 0; i < 3; i++) for (let j = 0; j < 15; j++) F(['#33444f', '#44596a', '#566d7c'][(i + j) % 3], 6 + i * 29, 4 + j * 12.6, 26, 11);
      F('#4a2e1c', 96, 0, 96, 160); F('#2a180e', 143, 0, 2, 160); for (const x of [103, 150]) for (const y of [20, 68, 116]) { F('#5e3b24', x, y, 34, 38); } F('#d8b354', 136, 88, 4, 7); F('#d8b354', 149, 88, 4, 7);
      F('#2e1c10', 192, 0, 128, 96); for (let j = 0; j < 4; j++) { let x = 194; while (x < 316) { const w = 4 + r() * 6, h = 15 + r() * 6; F(['#7a2f24', '#2f4a3a', '#8a6a34', '#33405a', '#d9cba4'][r() * 5 | 0], x, j * 24 + 22 - h, w - 1, h); x += w; } F('#6a4426', 192, j * 24 + 22, 128, 2); }
      F('#c9a85a', 320, 0, 96, 96); F('#3a2a22', 326, 6, 84, 84); g.fillStyle = '#dcb08c'; g.beginPath(); g.arc(368, 40, 17, 0, 7); g.fill(); F('#222', 348, 58, 40, 32); F('#eee', 362, 58, 12, 16); F('#888', 350, 24, 36, 9); F('#888', 348, 30, 8, 22); F('#888', 380, 30, 8, 22);
      F('#e6d8b4', 416, 0, 96, 96); g.strokeStyle = '#7a5a34'; g.lineWidth = 2; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(420, 10 + i * 15); g.bezierCurveTo(440, i * 20, 470, 30 + i * 10, 508, 8 + i * 15); g.stroke(); } F('#a03c32', 456, 42, 10, 10); t('DORPAT', 464, 82, 80, 14, '#5a3a20');
      F('#f1ead8', 192, 96, 320, 40); t('ÜLIKOOLI MUUSEUM', 352, 117, 300, 26, '#6a2a1f'); F('#2a1a10', 192, 136, 320, 40); t('VAIKUST, RAAMAT MAGAB', 352, 157, 300, 22, '#f0dca0');
    });
    AT.emissive = new T.Color(0xffffff); AT.emissiveMap = AT.map; AT.emissiveIntensity = .12;
  };
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); if (!u) { const x = b[0] - a[0], y = b[1] - a[1], z = b[2] - a[2], X = c[0] - a[0], Y = c[1] - a[1], Z = c[2] - a[2], nx = Math.abs(y * Z - z * Y), ny = Math.abs(z * X - x * Z), nz = Math.abs(x * Y - y * X); u = [a, b, c].map(v => ny > nx && ny > nz ? [v[0] / 3, v[2] / 3] : nx > nz ? [v[2] / 3, v[1] / 3] : [v[0] / 3, v[1] / 3]); } q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u) => { kolm(m, a, b, c, u && [u[0], u[1], u[2]]); kolm(m, a, c, d, u && [u[0], u[2], u[3]]); };
    return {
      kolm, nel,
      kast(m, x0, y0, z0, x1, y1, z1) { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      toru(m, x, y, z, r0, r1, h, n = 8, a0 = 0) { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } },
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } }
    };
  };
  const kaar = (P, m, u, x, y, z, a, w, h, d = .05) => {
    const c = Math.cos(a), s = Math.sin(a), sp = h - .866 * w, l = [[-w / 2, 0], [w / 2, 0]]; for (let i = 0; i <= 8; i++) { const q = w / 2 - w * i / 8; l.push([q, sp + Math.sqrt(Math.max(0, w * w - (w / 2 + Math.abs(q)) ** 2))]); }
    const p = ([i, j]) => [x + i * c + d * s, y + j, z - i * s + d * c], t = ([i, j]) => u ? [u[0][0] + (u[1][0] - u[0][0]) * (i / w + .5), u[0][1] + (u[2][1] - u[0][1]) * j / h] : null, o = [0, h * .45];
    for (let i = 0; i < l.length; i++) { const A = l[i], B = l[(i + 1) % l.length]; P.kolm(m, p(o), p(A), p(B), u && [t(o), t(A), t(B)]); }
  };
  const sein = (P, a, b, y0, y1, t, augud = [], M = TE) => {
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz), ex = dx / L, ez = dz / L, nx = -ez, nz = ex, p = (u, y, k) => [a[0] + ex * u + nx * t / 2 * k, y, a[1] + ez * u + nz * t / 2 * k];
    const q = (u0, v0, u1, v1, w0 = y1, w1 = y1) => { P.nel(M, p(u0, v0, 1), p(u1, v1, 1), p(u1, w1, 1), p(u0, w0, 1)); P.nel(M, p(u1, v1, -1), p(u0, v0, -1), p(u0, w0, -1), p(u1, w1, -1)); };
    let c = 0;
    for (const [s, w, sill, spring] of augud) {
      const l = s - w / 2, r = s + w / 2; q(c, y0, l, y0); if (sill > y0) q(l, y0, r, y0, sill, sill);
      const pts = []; for (let i = 0; i <= 6; i++) { const u = l + w * i / 6; pts.push([u, Math.min(y1 - .1, spring + Math.sqrt(Math.max(0, w * w - (w / 2 + Math.abs(u - s)) ** 2)))]); }
      for (let i = 0; i < 6; i++) { const [u0, v0] = pts[i], [u1, v1] = pts[i + 1]; q(u0, v0, u1, v1); P.nel(M, p(u1, v1, 1), p(u0, v0, 1), p(u0, v0, -1), p(u1, v1, -1)); }
      P.nel(M, p(l, sill, -1), p(l, spring, -1), p(l, spring, 1), p(l, sill, 1)); P.nel(M, p(r, spring, -1), p(r, sill, -1), p(r, sill, 1), p(r, spring, 1));
      if (sill > y0) P.nel(KV, p(r, sill, 1), p(r, sill, -1), p(l, sill, -1), p(l, sill, 1));
      c = r;
    }
    q(c, y0, L, y0); P.nel(KV, p(0, y1, 1), p(L, y1, 1), p(L, y1, -1), p(0, y1, -1));
    P.nel(M, p(0, y0, -1), p(0, y0, 1), p(0, y1, 1), p(0, y1, -1)); P.nel(M, p(L, y0, 1), p(L, y0, -1), p(L, y1, -1), p(L, y1, 1));
  };
  const AUK = 18.4;
  const KANN = [[-16, -12], [-16, -4.5], [16, -4.5], [16, -12]];
  const vare = (P, lahe) => {
    for (const s of [-1, 1]) {
      const x = s * 15.4;
      for (let i = 0; i < 5; i++) { const z0 = i * 7.4, z1 = z0 + 7.4, h = [13, 12.2, 11.4, 12.6, 13.4][(i + (s > 0 ? 0 : 2)) % 5]; sein(P, [x, z0], [x, z1], -3, h, 1.2, lahe ? [[3.7, i == 2 ? 3.2 : 3.4, i == 2 ? -3 : 2.4, i == 2 ? 2.8 : 7.2]] : []); if (lahe) P.kast(TE, x + s * .5, -3, z0 - .5, x + s * 1.4, h - 2.4, z0 + .5); }
      const ax = s * 7;
      sein(P, [ax, 0], [ax, 37], -3, 16.4, 1.1, lahe ? [0, 1, 2, 3, 4].map(i => [3.7 + i * 7.4, 5.6, -3, 9.6]) : []);
      if (lahe) for (let i = 0; i <= 5; i++) { const z = Math.max(.9, Math.min(36.1, i * 7.4)); P.toru(TE, ax, -3, z, 1.05, 1.05, 12.2, 8, PI / 8); P.toru(KV, ax, 9.2, z, 1.1, 1.35, .45, 8, PI / 8); }
    }
    sein(P, [-5.9, 46], [5.9, 46], -3, 19.5, 1.2, lahe ? [[5.9, 4.6, 9.6, 12.6]] : []);
    if (lahe) for (const [a, z] of [[0, 46.6], [PI, 45.4]]) { kaar(P, KV, null, 0, -2, z, a, 5.6, 10.6, .04); kaar(P, 0x8a4a38, null, 0, -2, z, a, 4.8, 9.9, .07); kaar(P, 0x74402f, null, 0, -2, z, a, 3.6, 8.2, .1); }
    for (const s of [-1, 1]) {
      const x0 = s < 0 ? -16.6 : 5.6, x1 = x0 + 11, z0 = 37, z1 = 48.4;
      for (const [a, b] of [[[x0, z1], [x1, z1]], [[x1, z0], [x0, z0]], [[x1, z1], [x1, z0]], [[x0, z0], [x0, z1]]]) P.nel(TE, [a[0], -3, a[1]], [b[0], -3, b[1]], [b[0], 22, b[1]], [a[0], 22, a[1]]);
      P.nel(0x8a8478, [x0, 22, z1], [x1, 22, z1], [x1, 22, z0], [x0, 22, z0]);
      if (!lahe) continue;
      for (const y of [7.6, 14.8, 21.6]) P.kast(KV, x0 - .25, y, z0 - .25, x1 + .25, y + .4, z1 + .25);
      for (const [x, z] of [[x0, z0], [x1, z0], [x0, z1], [x1, z1]]) P.kast(TE, x - .7, -3, z - .7, x + .7, 19, z + .7);
      const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
      for (const [a, X, Z] of [[0, cx, z1], [PI, cx, z0], [H2, x1, cz], [-H2, x0, cz]]) {
        const c = Math.cos(a), q = Math.sin(a), at = i => [X + i * c, Z - i * q];
        for (const i of [-2.9, 0, 2.9]) { const [u, w] = at(i); kaar(P, KV, null, u, 15.8, w, a, 1.9, 5, .03); kaar(P, 0x6a3426, null, u, 16, w, a, 1.5, 4.6, .06); kaar(P, KV, null, u, 8.8, w, a, 1.6, 4.6, .03); kaar(P, i ? 0x6a3426 : 0x1c1a1c, null, u, 9, w, a, 1.2, 4.2, .06); }
        for (const i of [-1.6, 1.6]) { const [u, w] = at(i); kaar(P, 0x1c1a1c, null, u, 2, w, a, .7, 2.6, .04); }
      }
      for (const [a, b, c, d] of [[x0, z0, x1, z0 + .4], [x0, z1 - .4, x1, z1], [x0, z0, x0 + .4, z1], [x1 - .4, z0, x1, z1]]) { P.kast(TE, a, 22, b, c, 22.75, d); P.kast(MU, a + .14, 23.2, b + .14, c - .14, 23.3, d - .14); }
      for (let i = 0; i <= 8; i++) { const u = x0 + .2 + i * 1.325, v = z0 + .2 + i * 1.375; for (const [X, Z] of [[u, z0 + .2], [u, z1 - .2], [x0 + .2, v], [x1 - .2, v]]) P.kast(MU, X - .04, 22.7, Z - .04, X + .04, 23.25, Z + .04); }
    }
  };
  const OUT = [[-15.6, 0], [16.4, 0], [16.4, -13.3], [13.4, -13.3], [13.3, -34], [11.8, -38], [8, -43], [.5, -44.8], [-6.5, -43.3], [-10.2, -39.2], [-12.5, -34], [-12.7, -14], [-15.5, -14]];
  const muuseum = (P, lahe) => {
    const H = 19, R = 27, ridge = z => [.5, R, Math.max(-34, Math.min(-6, z))];
    for (let i = 0; i < OUT.length; i++) {
      const a = OUT[i], b = OUT[(i + 1) % OUT.length];
      P.nel(TE, [a[0], -3, a[1]], [b[0], -3, b[1]], [b[0], H, b[1]], [a[0], H, a[1]]);
      const ra = ridge(a[1]), rb = ridge(b[1]), A = [a[0], H, a[1]], Bq = [b[0], H, b[1]];
      if (i == 0) P.kolm(TE, A, Bq, [.5, R, 0]); else P.nel(KATUS, A, Bq, rb, ra);
      if (!lahe) continue;
      const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz), an = Math.atan2(-dz, dx), at = k => [a[0] + dx * k, a[1] + dz * k];
      P.nel(KV, [a[0], H - .3, a[1]], [b[0], H - .3, b[1]], [b[0], H + .05, b[1]], [a[0], H + .05, a[1]]);
      if (i == 0) { kaar(P, KV, null, 0, -1, 0, 0, 9, 18, .04); kaar(P, 0x8a4a38, null, 0, -1, 0, 0, 8.2, 17.3, .08); for (const x of [-4.4, 0, 4.4]) kaar(P, AT, C.aken, x * .7, 7, 0, 0, 1.7, 6.4, .12); continue; }
      const n = Math.max(1, Math.round(L / 5.4)); if (L < 3.6) continue;
      for (let j = 0; j < n; j++) { const [x, z] = at((j + .5) / n); if (i == 1 && z > -6) continue; kaar(P, KV, null, x, 3.6, z, an, 2.9, 13.4, .03); kaar(P, AT, C.aken, x, 3.9, z, an, 2.4, 12.8, .07); kaar(P, AT, C.aken, x, -1.4, z, an, 1.3, 3.2, .07); }
      if (i > 2) { const [x, z] = a; P.toru(TE, x, -3, z, .8, .8, 18, 4, an); P.toru(KV, x, 15, z, .85, 0, 1.6, 4, an); }
    }
  };
  const laulud = ['kaja: ...uuu', 'kaja: ...ise oled', 'kaja: ...õlut'];
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8);
  const too = (K, x, z, a, y) => { const g = K.G, c = g.koht(K, x, z, a, y); g.P.p.set(c.x, c.y + .05, c.z); g.P.face = c.face; g.P.v.set(0, 0, 0); g.cv && (g.cv.yaw = c.face); heli(K, 'sammud'); };

  Koht({
    id: 'tartu_toomkirik', nimi: 'Tartu toomkirik', x: 116790, z: 113700, a: -H2, r: 62, kaugus: 700, etak: [718609, 5693769], takso: [116772, 113734, PI],
    valis(K) {
      pildid(K); const P = Pliiats(K), o = K.o; vare(P, 1); muuseum(P, 1);
      const maa = (x, z) => { const [X, Z] = K.linna(x, z); return World.ground(X, Z) - (K.raam || K).y; };
      kaar(P, KV, null, 16.4, -.8, -3.3, H2, 2.8, 5, .08); P.nel(AT, [16.53, -.8, -2.3], [16.53, -.8, -4.3], [16.53, 3, -4.3], [16.53, 3, -2.3], C.uks); P.nel(AT, [16.54, 4.3, -.8], [16.54, 4.3, -5.8], [16.54, 4.95, -5.8], [16.54, 4.95, -.8], C.silt);
      P.lopp();
      K.takista(-15.6, -4, -13.6, 16.4, 20, 0); K.takista(-12.7, -4, -34, 13.4, 20, -13.6); K.takista(-10.4, -4, -40, 11.6, 20, -34); K.takista(-6.5, -4, -44.6, 8, 20, -40);
      for (const s of [-1, 1]) {
        const x = s * 15.4; for (let i = 0; i < 5; i++) { const z = i * 7.4; if (i == 2) { K.takista(x - .6, -4, z, x + .6, 13, z + 2.1); K.takista(x - .6, -4, z + 5.3, x + .6, 13, z + 7.4); } else K.takista(x - .6, -4, z, x + .6, 13, z + 7.4); K.takista(x + s * .5 - .5, -4, z - .5, x + s * .9 + .5, 10, z + .5); }
        for (let i = 0; i <= 5; i++) { const z = Math.max(.9, Math.min(36.1, i * 7.4)); K.takista(s * 7 - .9, -4, z - .9, s * 7 + .9, 16, z + .9); }
        const x0 = s < 0 ? -16.6 : 5.6; K.takista(x0, -4, 37, x0 + 11, 21.9, 48.4);
        K.pind(x0, 37, x0 + 11, 48.4, 22);
        for (const [a, b, c, d] of [[x0, 37, x0 + 11, 37.4], [x0, 48, x0 + 11, 48.4], [x0, 37, x0 + .4, 48.4], [x0 + 10.6, 37, x0 + 11, 48.4]]) K.takista(a, 22, b, c, 23.6, d);
      }
      K.takista(-5.9, -4, 45.4, 5.9, 19, 46.6);
      K.uks(16.5, -3.3, H2, { to: 'muuseum', label: 'Astu muuseumi', w: 2 });
      for (const [x, z, a] of [[-3, 6, H2], [3, 13, -H2], [-3, 27, H2], [3, 30, -H2]]) { const y = maa(x, z); K.asi('pink', x, z, a, { y }); }
      const Q = Pliiats(K); for (let i = 0; i < 9; i++) { const z = 3 + i * 3.7, y = maa(0, z); Q.kast(0x9a9488, -.9, y - .5, z - .9, .9, y + .03, z + .9); }
      for (const s of [-1, 1]) { const x = s * 11, y = maa(x, 36); kaar(Q, KV, null, x, y - .1, 37, PI, 1.9, 3.4, .08); Q.nel(AT, [x + .7, y, 36.86], [x - .7, y, 36.86], [x - .7, y + 2.4, 36.86], [x + .7, y + 2.4, 36.86], C.uks); Q.nel(AT, [x - .7, 22, 37.45], [x + .7, 22, 37.45], [x + .7, 22.7, 37.45], [x - .7, 22.7, 37.45], C.uks); }
      Q.lopp();
      for (const s of [-1, 1]) {
        const x = s * 11, n = s < 0 ? 'p' : 'l', y = maa(x, 36);
        K.tegu({ id: 'torni' + n, x, z: 36, y, r: 1.7, label: s < 0 ? 'Roni põhjatorni' : 'Roni lõunatorni', fn: () => { too(K, x, 39.4, 0, 22); K.G.say(K.G.P, K.pick(['puh, sada astet', 'jalad on pudru', 'no on vaade']), 2.4); if (!o.torn) { o.torn = 1; K.G.add(80, 'ronisid toomkiriku torni'); } } });
        K.tegu({ id: 'alla' + n, x, z: 39, y: 22, r: 1.8, label: 'Mine alla', fn: () => too(K, x, 35.6, PI, maa(x, 35.6)) });
        K.tegu({ id: 'vaata' + n, x, z: 46.6, y: 22, r: 2.2, label: 'Vaata üle linna', fn: () => {
          const g = K.G; if (g.P.sc) return; const c = g.koht(K, x, 46.9, 0, 22); let k = 0;
          g.P.sc = { torn: n, x: c.x, y: c.y, z: c.z, face: c.face, out: [c.x, c.y, c.z, c.face], pose: m => { m.armR?.rotation.set(-2.4, 0, .5); }, vaade: (cam, dt) => { k += dt || 0; const f = K.raam || K, [X, Z] = World.linna(f, x, 49.2), a = f.a - .25 + Math.sin(k * .16) * .9; cam.position.set(X, f.y + 25.2, Z); cam.lookAt(X + Math.sin(a) * 40, f.y + 14, Z + Math.cos(a) * 40); } };
          g.say(g.P, K.pick(['kogu Tartu on peo peal', 'seal all on Emajõgi', 'kas opel paistab v', 'raekoda näeb siit väike']), 3); } });
        K.tegu({ id: 'vaatalopp' + n, x, z: 46.6, y: 22, r: 4, sc: 1, on: () => K.G.P.sc?.torn == n, label: 'Lõpeta vaatamine', fn: () => { const g = K.G, q = g.P.sc; if (!q) return; g.P.sc = null; g.P.p.set(q.out[0], q.out[1] + .05, q.out[2]); } });
      }
      const giid = K.inimene({ x: 3.4, z: 17, a: -H2, nimi: 'giid Marit', pose: 'seisab', jutt: ['katust pole, taevas on tasuta', 'tornid lõigati madalaks, siis mahtus suurtükk', 'muuseum on seal, kus oli altar', 'sambaid ära lükka, nad on vanad', 'tornist näed kogu linna'] });
      K.tegu({ id: 'kaja', x: 0, z: 22, y: maa(0, 22), r: 2.6, label: 'Hõika kaarte all', fn: () => { const g = K.G; o.kaja = (o.kaja || 0) + 1; g.say(g.P, 'HALLOOO', 1.6); g.hiljem(1.4, () => g.toast(laulud[(o.kaja - 1) % 3])); if (o.kaja == 1) g.add(40, 'äratasid vana kaja'); if (o.kaja == 4) g.say(giid, 'kaja väsis juba ära', 2.4); } });
      K.tegu({ id: 'sambad', x: -4.6, z: 14.8, y: maa(-4.6, 14.8), r: 1.8, label: 'Loenda sambaid', fn: () => { o.loe = (o.loe || 0) + 1; K.G.say(K.G.P, ['kaksteist, vist', 'nüüd sain kolmteist', 'üks neist oli mina'][Math.min(2, o.loe - 1)], 2.4); if (o.loe == 3) K.G.add(30, 'loendasid sambad üle'); } });
    },
    kauge(K) { World.ground(116790, 113700); pildid(K); const P = Pliiats(K); vare(P, 0); muuseum(P, 0); P.lopp(); },
    sees: {
      muuseum: { h: 5.6, valgus: { taevas: 0xfff2dc, maa: 0x6a5a4a }, tee(K) {
        pildid(K); const P = Pliiats(K), o = K.o, G = () => K.G, tk = (x0, z0, x1, z1, h = 3) => K.takista(x0, 0, z0, x1, h, z1), tegu = (id, x, z, label, fn, r = 1.5) => K.tegu({ id, x, z, r, label, fn }), SE = 0xe4d8c4;
        K.pind(-12, -13.4, 15.8, -.6, 0); for (let i = 0; i < 14; i++) P.nel(i % 2 ? 0x8a6a48 : 0x7e6040, [-12 + i * 2, 0, -.6], [-10 + i * 2, 0, -.6], [-10 + i * 2, 0, -13.4], [-12 + i * 2, 0, -13.4]);
        for (const [a, b] of [[[15.9, -.6], [-12, -.6]], [[-12, -13.4], [15.9, -13.4]], [[-12, -.6], [-12, -13.4]], [[15.9, -13.4], [15.9, -.6]]]) { P.nel(SE, [a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], 5.6, b[1]], [a[0], 5.6, a[1]]); const L = Math.hypot(b[0] - a[0], b[1] - a[1]), ox = -(b[1] - a[1]) / L * .01, oz = (b[0] - a[0]) / L * .01; P.nel(0x8f4a3a, [a[0] + ox, 0, a[1] + oz], [b[0] + ox, 0, b[1] + oz], [b[0] + ox, 1, b[1] + oz], [a[0] + ox, 1, a[1] + oz]); }
        P.nel(0xd8ccb8, [-12, 5.6, -13.4], [15.9, 5.6, -13.4], [15.9, 5.6, -.6], [-12, 5.6, -.6]);
        tk(-12.4, -14, 16.2, -13.4, 6); tk(-12.4, -.6, 16.2, 0, 6); tk(-12.4, -14, -12, 0, 6); tk(15.9, -14, 16.4, 0, 6);
        for (const x of [-6, 1, 8]) { P.toru(VA, x, 0, -7, .28, .24, 5.6, 8); P.toru(KV, x, 5.2, -7, .26, .5, .4, 8); K.ring(x, -7, .35, 0, 5); }
        for (const x of [-9, -4.5, 4.5, 9, 13]) kaar(P, AT, C.aken, x, 1.2, -.6, PI, 1.6, 3.8, .03);
        P.nel(AT, [15.87, 0, -4.3], [15.87, 0, -2.3], [15.87, 3, -2.3], [15.87, 3, -4.3], C.uks); P.nel(AT, [-1.2, 0, -13.37], [1.2, 0, -13.37], [1.2, 3.4, -13.37], [-1.2, 3.4, -13.37], C.uks); P.nel(AT, [-2.6, 3.7, -13.36], [2.6, 3.7, -13.36], [2.6, 4.4, -13.36], [-2.6, 4.4, -13.36], C.silt);
        K.uks(15.8, -3.3, -H2, { to: null, label: 'Mine välja', w: 2 }); K.uks(0, -13.3, 0, { to: 'valge', label: 'Mine valgesse saali', w: 2.4 });
        for (const x of [-10.5, -7.8, -5.1, 4.6, 7.3, 10, 12.7]) { P.kast(PU, x - 1.25, 0, -13.4, x + 1.25, 2.9, -12.9); P.nel(AT, [x - 1.15, .2, -12.88], [x + 1.15, .2, -12.88], [x + 1.15, 2.75, -12.88], [x - 1.15, 2.75, -12.88], C.raamat); } tk(-11.8, -13.4, -3.8, -12.8); tk(3.3, -13.4, 14, -12.8);
        for (const z of [-3, -6, -9]) P.nel(AT, [-11.97, 1.9, z + .7], [-11.97, 1.9, z - .7], [-11.97, 3.5, z - .7], [-11.97, 3.5, z + .7], z == -6 ? C.kaart : C.pilt);
        const vitriin = (x, z, asi) => { P.kast(PU, x - .8, 0, z - .5, x + .8, .9, z + .5); P.kast(0x5a1f28, x - .72, .9, z - .42, x + .72, .94, z + .42); asi(x, z); for (const [i, j] of [[-.78, -.48], [.78, -.48], [-.78, .48], [.78, .48]]) P.kast(KU, x + i - .025, .9, z + j - .025, x + i + .025, 1.6, z + j + .025); P.kast(KU, x - .8, 1.57, z - .5, x + .8, 1.6, z - .46); P.kast(KU, x - .8, 1.57, z + .46, x + .8, 1.6, z + .5); tk(x - .8, z - .5, x + .8, z + .5, 1.6); };
        vitriin(-6, -3.8, (x, z) => { P.toru(0xe8e0cc, x, .94, z, .2, .22, .22, 8); P.toru(0xe8e0cc, x, 1.16, z, .22, .08, .16, 8); P.kast(0x222222, x - .12, 1.08, z + .18, x - .04, 1.17, z + .23); P.kast(0x222222, x + .04, 1.08, z + .18, x + .12, 1.17, z + .23); });
        vitriin(-6, -10.2, (x, z) => { P.toru(KU, x - .3, .94, z, .05, .05, .45, 6); P.toru(0x8a6a2a, x - .3, 1.3, z, .12, .12, .18, 8); P.kast(0xe8e0cc, x + .1, .94, z - .25, x + .55, 1.02, z + .25); });
        vitriin(8, -10.2, (x, z) => { for (let i = 0; i < 5; i++) P.toru([0x6a8aa0, 0x8a3a5a, 0x5a8a4a, 0xc9a03a, 0x8a8a92][i], x - .5 + i * .25, .94, z, .09, .04, .3 + i % 2 * .12, 6); });
        { const x = 4.5, z = -4; P.toru(PU, x, 0, z, .4, .1, .7, 6); K.ring(x, z, .55, 0, 1.8); const g = new T.Group(); g.position.set(x, 1.3, z); K.g.add(g); K.lahti(g); const m1 = K.mesh(new T.SphereGeometry(.55, 14, 10), K.mat(0x3f6f94)); g.add(m1); for (let i = 0; i < 7; i++) { const a = i * 2.2, b = Math.sin(i * 3.1); const m2 = K.mesh(new T.SphereGeometry(.16, 6, 4), K.mat(0xc2a864), Math.cos(a) * Math.cos(b) * .45, Math.sin(b) * .45, Math.sin(a) * Math.cos(b) * .45); g.add(m2); }
          let keer = 0; K.tick(dt => { keer = Math.max(0, keer - dt); g.rotation.y += dt * keer * 3; });
          tegu('gloobus', x, z + 1, 'Keeruta gloobust', () => { keer = 3; G().say(G().P, K.pick(['näpp peatus Võrul', 'näpp peatus keset ookeani', 'leidsin Austraalia, sinna ei lähe', 'maailm käib ringi nagu eile']), 2.6); if (!o.gl) { o.gl = 1; G().add(30, 'keerutasid maailma'); } }, 1.4); }
        K.asi('kirjutuslaud', 12, -8.5, -H2, { col: 0x4a2f1f }); P.toru(0xfff0b0, 12, .8, -7.9, .05, .02, .2, 6);
        tegu('paber', 11, -8.5, 'Loe professori märkmeid', () => { G().say(G().P, K.pick(['"üliõpilane X magas jälle"', '"õlu ei ole teadus"', '"laenasin viis rubla, ei näe neid enam"', '"katus jookseb, kirik ikka vare"']), 3); });
        { const x = 13.6, z = -11.6, B = 0xe8e0cc; P.toru(MU, x, 0, z, .3, .3, .08, 8); P.kast(B, x - .03, .08, z - .03, x + .03, 1.5, z + .03); for (const s of [-1, 1]) { P.kast(B, x + s * .14 - .035, .1, z - .03, x + s * .14 + .035, .95, z + .03); P.kast(B, x + s * .28 - .03, .85, z - .03, x + s * .28 + .03, 1.45, z + .03); } for (let i = 0; i < 4; i++) P.kast(B, x - .22, 1.12 + i * .1, z - .08, x + .22, 1.17 + i * .1, z + .08); P.kast(B, x - .15, .92, z - .07, x + .15, 1.02, z + .07); P.toru(B, x, 1.55, z, .1, .14, .2, 8); P.toru(B, x, 1.75, z, .14, .05, .08, 8); K.ring(x, z, .4, 0, 2);
          tegu('luukere', x - .8, z + .8, 'Tervita luukeret', () => { G().say(G().P, 'tere, kuidas elu', 2); G().hiljem(2, () => G().toast('luukere ei vasta. viisakas')); if (!o.lk) { o.lk = 1; G().add(30, 'tegid uue sõbra'); } }, 1.4); }
        P.kast(PU, 11.2, 0, -2.6, 12.6, 1.05, -1.7); tk(11.2, -2.6, 12.6, -1.7, 1.2);
        P.lopp(); K.valgus(2, 4.8, -7, 0xfff0d4, 9, 22); K.valgus(-8, 3.6, -7, 0xffdca8, 4, 10);
        const t1 = K.inimene({ x: 11.9, z: -1.2, a: PI, nimi: 'piletimüüja Ene', pose: 'seisab', jutt: ['pilet on täna naeratus', 'käed klaasi küljest ära', 'valge saal on seal, sosinal palun', 'garderoobi õlut ei võeta'] });
        tegu('pilet', 11.9, -3.4, 'Osta pilet', () => { const g = G(); if (o.pilet) return g.say(t1, 'sul on juba, tasku vaata', 2.2); if (!g.maksa(3)) return g.say(t1, 'raha pole, vaata siis ühe silmaga', 2.6); o.pilet = 1; heli(K, 'klirin'); g.say(t1, 'aitäh, katus jääb ikka puudu', 2.4); g.add(60, 'ostsid muuseumipileti'); });
        K.inimene({ x: -3, z: -6, a: H2 + .4, nimi: 'tudeng Ott', pose: 'seisab', jutt: ['see kolju vaatab mind nagu õppejõud', 'eksam on homme, olen siin peidus', 'raamatud on vanemad kui su opel'] });
      } },
      valge: { h: 9, valgus: { taevas: 0xffffff, maa: 0xb0a690 }, tee(K) {
        pildid(K); const P = Pliiats(K), o = K.o, G = () => K.G, tk = (x0, z0, x1, z1, h = 3) => K.takista(x0, 0, z0, x1, h, z1), tegu = (id, x, z, label, fn, r = 1.5) => K.tegu({ id, x, z, r, label, fn }), SE = K.mat(0xf4f1e8, { emissive: 0x302e28 });
        K.pind(-11, -33.6, 12, -14.4, 0);
        for (let i = 0; i < 16; i++) for (let j = 0; j < 13; j++) P.nel((i + j) % 2 ? 0xb99668 : 0xa9865a, [-11 + i * 1.4375, 0, -14.4 - j * 1.4769], [-11 + (i + 1) * 1.4375, 0, -14.4 - j * 1.4769], [-11 + (i + 1) * 1.4375, 0, -14.4 - (j + 1) * 1.4769], [-11 + i * 1.4375, 0, -14.4 - (j + 1) * 1.4769]);
        for (const [a, b] of [[[12, -14.4], [-11, -14.4]], [[-11, -33.6], [12, -33.6]], [[-11, -14.4], [-11, -33.6]], [[12, -33.6], [12, -14.4]]]) P.nel(SE, [a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], 9, b[1]], [a[0], 9, a[1]]);
        P.nel(SE, [-11, 9, -33.6], [12, 9, -33.6], [12, 9, -14.4], [-11, 9, -14.4]); for (let i = 0; i < 5; i++) P.kast(VA, -11, 8.7, -17 - i * 3.6, 12, 9, -16.6 - i * 3.6);
        tk(-11.4, -34, 12.4, -33.6, 10); tk(-11.4, -14.4, 12.4, -14, 10); tk(-11.4, -34, -11, -14, 10); tk(12, -34, 12.4, -14, 10);
        for (const s of [-1, 1]) for (let i = 0; i < 5; i++) { const z = -16.8 - i * 3.6, x = .5 + s * 6.5; P.toru(SE, x, 0, z, .3, .24, 8.2, 10); P.toru(KU, x, 8.1, z, .26, .48, .4, 8); P.toru(VA, x, 0, z, .46, .34, .4, 8); K.ring(x, z, .38, 0, 8); }
        for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const z = -18.6 - i * 3.6, x = s < 0 ? -11 : 12; kaar(P, AT, C.aken, x, 2.6, z, -s * H2, 1.7, 5.4, .04); P.kast(PU, x - (s < 0 ? 0 : .5), 0, z - 1.3, x + (s < 0 ? .5 : 0), 2.2, z + 1.3); P.nel(AT, [x - s * .52, .15, z - s * 1.2], [x - s * .52, .15, z + s * 1.2], [x - s * .52, 2.05, z + s * 1.2], [x - s * .52, 2.05, z - s * 1.2], C.raamat); tk(x - (s < 0 ? 0 : .55), z - 1.3, x + (s < 0 ? .55 : 0), z + 1.3, 2.4); }
        for (const x of [-4, 0, 4]) kaar(P, AT, C.aken, x, 2.4, -33.6, 0, 1.8, 5.6, .04);
        P.nel(AT, [1.2, 0, -14.43], [-1.2, 0, -14.43], [-1.2, 3.4, -14.43], [1.2, 3.4, -14.43], C.uks); P.nel(AT, [2.6, 3.7, -14.44], [-2.6, 3.7, -14.44], [-2.6, 4.4, -14.44], [2.6, 4.4, -14.44], C.silt2);
        K.uks(0, -14.5, PI, { to: 'muuseum', label: 'Mine tagasi', w: 2.4 });
        for (const z of [-20.5, -26]) { P.kast(PU, -2.6, .74, z - .65, 3.6, .84, z + .65); for (const x of [-2.4, 3.4]) for (const d of [-.5, .5]) P.kast(PU, x - .08, 0, z + d - .08, x + .08, .74, z + d + .08); P.kast(0x2f5a3a, -2.2, .84, z - .4, 3.2, .85, z + .4); for (const x of [-1, 2]) { P.toru(KU, x, .85, z, .12, .02, .4, 6); P.toru(0x3a7a4a, x, 1.2, z, .25, .08, .18, 8); P.kast(0xf4eede, x + .4, .85, z - .2, x + .9, .9, z + .2); } tk(-2.6, z - .65, 3.6, z + .65, .9); for (const x of [-1.6, .5, 2.6]) { K.asi('tool', x, z + 1.15, PI, { col: 0x6a2a2a }); } }
        for (const z of [-23, -30]) { P.toru(MU, .5, 7, z, .03, .03, 2, 4); P.toru(KU, .5, 6.6, z, .7, .7, .08, 10); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; P.toru(0xfff2c8, .5 + Math.sin(a) * .66, 6.68, z + Math.cos(a) * .66, .045, .02, .3, 5); } }
        P.toru(VA, -4.5, 0, -31.5, .35, .25, 1.1, 8); P.toru(VA, -4.5, 1.1, -31.5, .32, .18, .35, 8); P.toru(VA, -4.5, 1.45, -31.5, .14, .2, .2, 8); P.toru(VA, -4.5, 1.65, -31.5, .2, .06, .2, 8); K.ring(-4.5, -31.5, .45, 0, 2);
        P.lopp(); K.valgus(.5, 7, -20, 0xfff6e4, 9, 22); K.valgus(.5, 7, -29, 0xfff6e4, 9, 22);
        const prl = K.inimene({ x: 5.2, z: -17.2, a: -.5, nimi: 'raamatukoguhoidja Tiiu', pose: 'seisab', jutt: ['šš', 'siin ei krõbistata', 'raamat tagasi samale kohale', 'viivis jookseb aastast 1810'] });
        K.inimene({ x: 2.6, z: -24.85, a: PI, nimi: 'tudeng Liis', pose: 'istub', jutt: ['loen sama lehte teist tundi', 'ära hinga nii kõvasti', 'kui ma magama jään, ärata'] });
        K.iste(-1.6, -19.35, PI, { h: .47 }); K.iste(.5, -24.85, PI, { h: .47 });
        tegu('raamat', -9.6, -22.2, 'Võta raamat', () => { o.rmt = (o.rmt || 0) + 1; G().say(G().P, K.pick(['ladina keeles, väga huvitav', 'pilte pole ühtegi', 'vahel on kuivatatud lill', '"kuidas pruulida õlut", võtan meelde']), 3); if (o.rmt == 1) G().add(40, 'lugesid terve lehekülje'); }, 1.7);
        tegu('karju', .5, -29, 'Karju raamatukogus', () => { const g = G(); g.say(g.P, 'ÕLUT', 1.4); g.hiljem(1.2, () => g.say(prl, 'ŠŠŠŠ', 2)); if (!o.karju) { o.karju = 1; g.add(20, 'said noomida'); } }, 1.8);
        tegu('pea', -4.5, -30.4, 'Patsuta kuju', () => { G().say(G().P, K.pick(['kiilas ja tark', 'ei tea kes, aga tähtis nina', 'vaatab mind pahaselt']), 2.4); }, 1.4);
      } }
    }, tapp: []
  });
}
