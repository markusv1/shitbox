// Olustvere mõis: the manor house of red brick and cream plaster with its white porch and striped gable, the old distillery of fieldstone with the pottery, glass and bread workshops, and the ostrich yard between them. Frame: the middle of the park front of the house, +z out to the drive.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const KR = 0xe9dcae, VA = 0xf2efe6, TE = 0x3c4a55, KT = 0x7c3428, PU = 0x8a4a24, KO = 0xc89a32, PR = 0x5a3420, HA = 0x8d877c, TU = 0x4a2f1c, KU = 0xc9a03a;
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    const sein = (m, x0, z0, x1, z1, y0, y1) => { const w = Math.hypot(x1 - x0, z1 - z0) / 4; nel(m, [x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0], [[0, y0 / 4], [w, y0 / 4], [w, y1 / 4], [0, y1 / 4]]); };
    return {
      kolm, nel, sein,
      kast(m, x0, y0, z0, x1, y1, z1) { sein(m, x0, z1, x1, z1, y0, y1); sein(m, x1, z0, x0, z0, y0, y1); sein(m, x1, z1, x1, z0, y0, y1); sein(m, x0, z0, x0, z1, y0, y1); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      toru(m, x, y, z, r0, r1, h, n = 8, a0 = 0) { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } },
      kaar(m, x, y, z, a, w, h, d = .05) { const c = Math.cos(a), s = Math.sin(a), l = [[-w / 2, 0], [w / 2, 0]], k = h - w * .8; for (let i = 0; i <= 4; i++) { const q = i / 4; l.push([w / 2 * (1 - q * q), k + w * .8 * Math.sin(q * H2)]); } for (let i = 3; i >= 0; i--) { const q = i / 4; l.push([-w / 2 * (1 - q * q), k + w * .8 * Math.sin(q * H2)]); } const p = ([i, j]) => [x + i * c + d * s, y + j, z - i * s + d * c]; for (let i = 0; i < l.length; i++) kolm(m, p([0, h * .45]), p(l[i]), p(l[(i + 1) % l.length])); },
      ketas(m, x, y, z, a, r, d = .05, n = 14) { const c = Math.cos(a), s = Math.sin(a), p = (i, j) => [x + i * c + d * s, y + j, z - i * s + d * c]; for (let i = 0; i < n; i++) { const u = i / n * PI * 2, v = (i + 1) / n * PI * 2; kolm(m, p(0, 0), p(Math.cos(u) * r, Math.sin(u) * r), p(Math.cos(v) * r, Math.sin(v) * r)); } },
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } }
    };
  };
  const D = (u, v) => [63.9 + .967 * u - .255 * v, 168.6 + .255 * u + .967 * v], DA = -.258;
  const AED = [28, 166, 11, 9];
  let MK, MV, MT, MA;
  const pildid = K => {
    if (MK) return; let s = 31; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    const korda = (w, h, f) => { const m = K.tex(w, h, f); m.map.wrapS = m.map.wrapT = T.RepeatWrapping; return m; };
    MK = korda(128, 128, g => { g.fillStyle = '#d9b9a0'; g.fillRect(0, 0, 128, 128); for (let j = 0; j < 16; j++) for (let i = -1; i < 5; i++) { g.fillStyle = ['#b4553a', '#a84c34', '#bd6040', '#9e4630'][r() * 4 | 0]; g.fillRect(i * 32 + (j % 2) * 16 + 1, j * 8 + 1, 30, 6.5); } });
    MV = korda(256, 256, g => { g.fillStyle = '#a49a86'; g.fillRect(0, 0, 256, 256); for (let y = 0; y < 256; y += 32) { let x = r() * 30; const x0 = x; while (x < x0 + 256) { let w = 26 + r() * 30; if (x0 + 256 - x - w < 22) w = x0 + 256 - x; const c = ['#8e857a', '#a2988a', '#79746c', '#9a7e6c', '#b3a794', '#6f6a62'][r() * 6 | 0]; for (const k of [0, -256]) { g.fillStyle = c; g.beginPath(); g.ellipse(x + k + w / 2, y + 16, w / 2 - 2, 14, (r() - .5) * .2, 0, 7); g.fill(); } x += w; } } });
    MT = korda(128, 128, g => { g.fillStyle = '#8c3c2c'; g.fillRect(0, 0, 128, 128); for (let j = 0; j < 8; j++) for (let i = -1; i < 9; i++) { g.fillStyle = ['#94402e', '#82362a', '#9c4a34', '#76302a'][r() * 4 | 0]; g.fillRect(i * 16 + (j % 2) * 8 + .5, j * 16, 15, 14); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(i * 16 + (j % 2) * 8, j * 16 + 13, 16, 3); } });
    MA = K.tex(512, 256, g => { const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, t = (q, x, y, w, z, c) => { g.fillStyle = c; g.font = `bold ${z}px Georgia,serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, x, y, w); };
      ['KERAAMIKA JA KLAAS', 'LEIVAKODA', 'JAANALINNUD', 'OLUSTVERE MÕIS', 'KOJAD →'].forEach((q, i) => { F('#efe4c4', 0, i * 40, 320, 40); F('#4a2a18', 0, i * 40, 320, 3); F('#4a2a18', 0, i * 40 + 37, 320, 3); t(q, 160, i * 40 + 21, 300, 26, '#3a2010'); });
      for (let i = 0; i < 2; i++) { const x = 320 + i * 96; F('#c9a03a', x, 0, 96, 128); F(['#3a4a3a', '#4a2a2a'][i], x + 8, 8, 80, 112); F(['#2a2a40', '#5a3a2a'][i], x + 26, 62, 44, 58); F('#e0b890', x + 35, 34, 26, 30); F(['#d8d8d0', '#6a3a1a'][i], x + 31, 24, 34, 14); F('#222', x + 40, 45, 4, 4); F('#222', x + 52, 45, 4, 4); F(['#d8d8d0', '#4a2a10'][i], x + 36, 55, 24, 4); }
    });
    MA.emissive = new T.Color(0xffffff); MA.emissiveMap = MA.map; MA.emissiveIntensity = .2;
  };
  const uv = (x, y, w, h) => [[x / 512, 1 - (y + h) / 256], [(x + w) / 512, 1 - (y + h) / 256], [(x + w) / 512, 1 - y / 256], [x / 512, 1 - y / 256]];
  const silt = (P, i, x, y, z, a, w) => { const c = Math.cos(a) * w / 2, s = -Math.sin(a) * w / 2, h = w / 8; P.nel(MA, [x - c, y, z - s], [x + c, y, z + s], [x + c, y + h, z + s], [x - c, y + h, z - s], uv(0, i * 40, 320, 40)); };
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8);
  const aken = (P, x, y, z, a, w, h, nurk) => { const c = Math.cos(a), s = Math.sin(a), q = (col, x0, y0, x1, y1, d) => P.nel(col, ...[[x0, y0], [x1, y0], [x1, y1], [x0, y1]].map(([i, j]) => [x + i * c + d * s, y + j, z - i * s + d * c])); q(VA, -w / 2 - .15, -.15, w / 2 + .15, h + .2, .04); q(TE, -w / 2, 0, w / 2, h, .07); q(VA, -.04, 0, .04, h, .09); q(VA, -w / 2, h * .65, w / 2, h * .65 + .07, .09); if (nurk) for (let j = -.15; j < h; j += .56) { q(VA, -w / 2 - .4, j, -w / 2 - .1, j + .28, .05); q(VA, w / 2 + .1, j, w / 2 + .4, j + .28, .05); } };
  const viil = (P, x0, x1, z0, z1, y, h, m, ots, sein) => { const q = (x1 - x0) / 2, mx = x0 + q, u = (z1 - z0) / 2, v = Math.hypot(q, h) / 2; P.nel(MT, [x1 + ots, y - .15, z1], [x1 + ots, y - .15, z0], [mx, y + h, z0], [mx, y + h, z1], [[0, 0], [u, 0], [u, v], [0, v]]); P.nel(MT, [x0 - ots, y - .15, z0], [x0 - ots, y - .15, z1], [mx, y + h, z1], [mx, y + h, z0], [[0, 0], [u, 0], [u, v], [0, v]]); if (sein) { P.kolm(sein, [x0, y, z1 - .05], [x1, y, z1 - .05], [mx, y + h - .05, z1 - .05]); P.kolm(sein, [x1, y, z0 + .05], [x0, y, z0 + .05], [mx, y + h - .05, z0 + .05]); } };
  const maja = (P, K, lahe) => {
    const tel = lahe ? MK : 0xb4553a;
    for (const [x0, x1, z0, z1, H] of [[-9.5, 9.6, -23.8, 0, 8.2], [-15.6, -9.5, -24.8, -7.6, 7.6], [-14.4, 1, -49.6, -23.8, 7.6], [-.4, 11.6, -32, -23.8, 4.2]]) {
      const k = Math.min(H, 4.3); P.kast(HA, x0 - .08, -2, z0 - .08, x1 + .08, .8, z1 + .08); P.kast(tel, x0, .8, z0, x1, k, z1);
      if (H > k) { P.kast(KR, x0, k, z0, x1, H, z1); P.kast(VA, x0 - .15, k - .1, z0 - .15, x1 + .15, k + .15, z1 + .15); }
      P.kast(VA, x0 - .3, H, z0 - .3, x1 + .3, H + .25, z1 + .3);
    }
    viil(P, -15.6, -9.5, -24.8, -7.6, 7.85, 4, KT, .5, KR); viil(P, -14.4, 1, -49.6, -23.8, 7.85, 4.6, KT, .5, KR); viil(P, -.4, 11.6, -32, -23.8, 4.45, 2.2, KT, .4, KR);
    { const y = 8.3, h = 6, a = [-10, y, .5], b = [10.1, y, .5], c = [10.1, y, -24.3], d = [-10, y, -24.3], e = [-6, y + h, -11.9], f = [6.1, y + h, -11.9]; P.nel(MT, a, b, f, e, [[0, 0], [10, 0], [8, 6], [2, 6]]); P.nel(MT, c, d, e, f, [[0, 0], [10, 0], [8, 6], [2, 6]]); P.kolm(MT, b, c, f, [[0, 0], [12, 0], [6, 5]]); P.kolm(MT, d, a, e, [[0, 0], [12, 0], [6, 5]]); }
    for (const [x, z, y] of [[-3.5, -9, 12], [3.5, -14, 12], [-12.5, -17, 10]]) { P.kast(tel, x - .45, y, z - .35, x + .45, y + 3.4, z + .35); P.kast(HA, x - .55, y + 3.4, z - .45, x + .55, y + 3.6, z + .45); }
    { const y = 8.3, z = .35; P.kolm(KO, [-3.9, y, z], [3.9, y, z], [0, y + 4.4, z]); for (let x = -3.3; x < 3.4; x += .55) { const t = y + 4.4 * (1 - Math.abs(x) / 3.9) - .15; P.kast(PR, x - .1, y, z, x + .1, t, z + .04); }
      for (const s of [-1, 1]) { const a = [s * 4.4, y - .3, z + .4], b = [0, y + 4.55, z + .4], c = [0, y + 4.95, z + .4], d = [s * 4.4, y + .1, z + .4]; s < 0 ? P.nel(VA, a, b, c, d) : P.nel(VA, b, a, d, c); }
      P.nel(MT, [4.5, y - .2, z + .4], [4.5, y - .2, -6], [0, y + 4.9, -6], [0, y + 4.9, z + .4]); P.nel(MT, [-4.5, y - .2, -6], [-4.5, y - .2, z + .4], [0, y + 4.9, z + .4], [0, y + 4.9, -6]);
      P.kast(VA, -3.9, y - .1, z - .1, 3.9, y + .15, z + .12); }
    if (!lahe) return;
    aken(P, -.45, 9, .4, 0, .7, 1.5); aken(P, .45, 9, .4, 0, .7, 1.5);
    for (const x of [-7, 7.1]) { aken(P, x, 1.5, 0, 0, 1.3, 2.1, true); aken(P, x, 5.3, 0, 0, 1.1, 1.9); }
    aken(P, 0, 4.9, 0, 0, 2.4, 2); for (let i = 0; i < 8; i++) { const a = i / 8 * PI, b = (i + 1) / 8 * PI, p = (t, r) => [Math.cos(t) * r, 7.15 + Math.sin(t) * r * .7, .07]; P.nel(VA, p(a, 1.45), p(b, 1.45), p(b, 1.15), p(a, 1.15)); P.kolm(TE, [0, 7.15, .06], p(a, 1.15), p(b, 1.15)); }
    P.kast(VA, -1.1, .8, 0, 1.1, 3.9, .06); P.kast(0xb4722c, -.85, .8, .06, .85, 3.2, .12); P.kast(TU, -.02, .8, .12, .02, 3.2, .14); P.kast(TE, -.75, 3.3, .06, .75, 3.75, .1); for (const s of [-1, 1]) aken(P, s * 2.3, 1.5, 0, 0, .8, 2.1);
    for (const z of [-4, -12, -19]) { aken(P, 9.6, 1.5, z, H2, 1.2, 2, true); aken(P, 9.6, 5.3, z, H2, 1.1, 1.8); }
    for (const z of [-11.5, -16, -21]) { aken(P, -15.6, 1.5, z, -H2, 1.1, 2, true); aken(P, -15.6, 5, z, -H2, 1.1, 1.7); }
    for (const z of [-28, -34, -40, -46]) for (const [x, a] of [[-14.4, -H2], [1, H2]]) if (x < 0 || z < -33) { aken(P, x, 1.5, z, a, 1.1, 2, true); aken(P, x, 5, z, a, 1.1, 1.7); }
    for (const x of [-10.5, -6, -2]) { aken(P, x, 1.5, -49.6, PI, 1.1, 2); aken(P, x, 5, -49.6, PI, 1.1, 1.7); } for (const x of [-6, 0, 6]) aken(P, x, 5.3, -23.8 - (x > 0 ? 8.2 : 25.8), PI, 1.1, 1.6);
    const kaide = (x0, z0, x1, z1, y) => { const L = Math.hypot(x1 - x0, z1 - z0), n = Math.round(L / .35); for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, z = z0 + (z1 - z0) * i / n; P.kast(VA, x - .05, y, z - .05, x + .05, y + .8, z + .05); } P.kast(VA, Math.min(x0, x1) - .08, y + .8, Math.min(z0, z1) - .08, Math.max(x0, x1) + .08, y + .95, Math.max(z0, z1) + .08); };
    P.kast(HA, -4.2, -2, 0, 3.8, .6, 2.8); for (let i = 0; i < 3; i++) P.kast(0xa8a299, -1.4, -.5, 2.8 + i * .35, 1.4, .6 - (i + 1) * .15, 3.15 + i * .35);
    for (const x of [-3.9, -1.5, 1.4, 3.5]) { P.toru(VA, x, .6, 2.55, .17, .14, 3.5, 8); P.kast(VA, x - .22, 3.9, 2.33, x + .22, 4.1, 2.77); }
    P.kast(VA, -4.3, 4.1, 0, 3.9, 4.45, 2.85); kaide(-4.2, 2.7, 3.8, 2.7, 4.45); kaide(-4.2, .2, -4.2, 2.6, 4.45); kaide(3.8, .2, 3.8, 2.6, 4.45); kaide(-4.1, 2.6, -1.8, 2.6, .6); kaide(1.7, 2.6, 3.7, 2.6, .6);
    P.kast(HA, -13.4, -2, -7.6, -9.5, .8, -3.6); for (const x of [-13.2, -11.4, -9.7]) for (const y of [.8, 4.45]) P.toru(VA, x, y, -3.8, .12, .1, 3.2, 6); P.kast(VA, -13.5, 4, -7.6, -9.5, 4.45, -3.5); P.kast(VA, -13.6, 7.65, -7.6, -9.5, 7.95, -3.4); kaide(-13.3, -3.7, -9.6, -3.7, .8); kaide(-13.3, -3.7, -9.6, -3.7, 4.45); kaide(-13.3, -7.4, -13.3, -3.8, 4.45);
    for (const y of [.8, 4.5]) aken(P, -11.4, y, -7.6, 0, 1.6, 2.3);
  };
  const vabrik = (P, lahe, maa) => {
    const m = lahe ? MV : 0x938a7c, p = (u, v, y) => { const [x, z] = D(u, v); return [x, y, z]; }, h = maa(...D(13, 14)), sein = (u0, v0, u1, v1, y0, y1, mm = m) => { const [ax, az] = D(u0, v0), [bx, bz] = D(u1, v1); P.sein(mm, ax, az, bx, bz, h + y0, h + y1); };
    const ring = [[0, 0], [0, 27.5], [8.6, 27.5], [8.6, 11.4], [17.3, 11.4], [17.3, 27.2], [26.4, 27], [26.4, 0]];
    ring.forEach((a, i) => sein(...a, ...ring[(i + 1) % ring.length], -3, 5));
    const kt = (a, b, c, d) => P.nel(MT, a, b, c, d, [[0, 0], [8, 0], [8, 3], [0, 3]]);
    kt(p(26.8, -.4, h + 4.9), p(-.4, -.4, h + 4.9), p(4.3, 5.7, h + 8.4), p(22, 5.7, h + 8.4)); kt(p(8.6, 11.7, h + 4.9), p(17.3, 11.7, h + 4.9), p(22, 5.7, h + 8.4), p(4.3, 5.7, h + 8.4));
    for (const [u0, u1] of [[0, 8.6], [17.3, 26.4]]) { const q = (u0 + u1) / 2; kt(p(u0 - .4, 27.8, h + 4.9), p(u0 - .4, -.4, h + 4.9), p(q, 5.7, h + 8.4), p(q, 27.8, h + 8.4)); kt(p(u1 + .4, -.4, h + 4.9), p(u1 + .4, 27.8, h + 4.9), p(q, 27.8, h + 8.4), p(q, 5.7, h + 8.4)); P.kolm(m, p(u0, 27.4, h + 5), p(u1, 27.4, h + 5), p(q, 27.4, h + 8.3)); }
    { const [x, z] = D(13, -2.5); P.toru(lahe ? 0xa04a34 : 0xa04a34, x, h - 2, z, 1.2, .75, 20, 8); P.toru(0x3a3632, x, h + 18, z, .9, .9, .5, 8); }
    if (!lahe) return;
    const ava = (u, v, a, y, w, hh, col) => { const [x, z] = D(u, v), c = Math.cos(a), s = Math.sin(a), q = (k, x0, y0, x1, y1, d) => P.nel(k, ...[[x0, y0], [x1, y0], [x1, y1], [x0, y1]].map(([i, j]) => [x + i * c + d * s, h + y + j, z - i * s + d * c])); q(0xa4513c, -w / 2 - .25, -.1, w / 2 + .25, hh + .25, .04); q(col, -w / 2, 0, w / 2, hh, .07); for (let i = 0; i < 6; i++) { const t = i / 6 * PI, v2 = (i + 1) / 6 * PI, pp = (g, rr) => [x + Math.cos(g) * rr * c + .05 * s, h + y + hh + Math.sin(g) * rr * .55, z - Math.cos(g) * rr * s + .05 * c]; P.kolm(0xa4513c, pp(0, 0), pp(t, w / 2 + .25), pp(v2, w / 2 + .25)); } if (col == TE) q(VA, -.04, 0, .04, hh, .09); };
    const AV = DA - H2, AU = DA + H2;
    for (const v of [3.5, 8, 17.5, 25]) ava(0, v, AV, 1.2, 1.1, 1.8, TE); for (const v of [13.7, 21.5]) ava(0, v, AV, 0, 1.6, 2.5, PU);
    for (const u of [3, 9, 15, 21]) ava(u, 0, DA + PI, 1.2, 1.1, 1.8, TE); for (const v of [5, 12, 19]) ava(26.4, v, AU, 1.2, 1.1, 1.8, TE); for (const u of [4.3, 21.8]) ava(u, 27.4, DA, 1.2, 1.3, 1.9, TE); for (const u of [11, 15]) ava(u, 11.4, DA, 1.2, 1.1, 1.8, TE); for (const v of [16, 22]) { ava(8.6, v, AU, 1.2, 1.1, 1.8, TE); ava(17.3, v, AV, 1.2, 1.1, 1.8, TE); }
    for (const [i, v] of [[0, 13.7], [1, 21.5]]) { const [x, z] = D(-.14, v); silt(P, i, x, h + 3.6, z, AV, 3.2); }
  };
  let LM;
  const lind = (K, c, ots) => { LM ||= new T.MeshLambertMaterial({ vertexColors: true }); const g = new T.Group(), kael = new T.Group(), K0 = new T.Color();
    const sulata = (p, osad) => { const P = [], N = [], C = []; for (const [geo, col, x, y, z] of osad) { const q = geo.toNonIndexed(); q.translate(x, y, z); K0.set(col); P.push(...q.attributes.position.array); N.push(...q.attributes.normal.array); for (let i = 0; i < q.attributes.position.count; i++) C.push(K0.r, K0.g, K0.b); } const G = new T.BufferGeometry(); G.setAttribute('position', new T.Float32BufferAttribute(P, 3)); G.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); G.setAttribute('color', new T.Float32BufferAttribute(C, 3)); K.mesh(G, LM, 0, 0, 0, p); };
    const keha = [[new T.SphereGeometry(.5, 9, 7).scale(.85, .8, 1.15), c, 0, 1.3, 0], [new T.SphereGeometry(.25, 7, 5).scale(1, .8, 1), ots, 0, 1.45, -.58]];
    for (const s of [-1, 1]) keha.push([new T.CylinderGeometry(.07, .045, 1, 5), 0xd8a890, s * .2, .5, 0], [new T.BoxGeometry(.14, .06, .3), 0xc89880, s * .2, .03, .08]);
    const pea = [[new T.CylinderGeometry(.06, .11, 1.15, 6).rotateX(.24), 0xd8a890, 0, .52, .14], [new T.SphereGeometry(.13, 8, 6), 0xd8a890, 0, 1.12, .3], [new T.ConeGeometry(.07, .22, 5).rotateX(H2), 0xc08050, 0, 1.08, .5]];
    for (const s of [-1, 1]) pea.push([new T.SphereGeometry(.035, 5, 4), 0x101010, s * .1, 1.17, .35]);
    sulata(g, keha); sulata(kael, pea); kael.position.set(0, 1.5, .4); g.add(kael); g.scale.setScalar(1.25); K.g.add(g); K.lahti(g); return { g, kael };
  };

  Koht({
    id: 'olustvere_mois', nimi: 'Olustvere mõis', x: 48954.3, z: 96470.9, a: .839, r: 225, kaugus: 420, etak: [234423, 231118], takso: [48960.4, 96479.2, -0.73],
    valis(K) {
      pildid(K); const P = Pliiats(K), G = () => K.G, o = K.o, maa = (x, z) => G()?.W?.ground ? G().W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      maja(P, K, true); vabrik(P, true, maa);
      { const h = maa(9, 14); for (const x of [8, 10.4]) P.kast(TU, x - .06, h, 13.94, x + .06, h + 2.2, 14.06); silt(P, 3, 9.2, h + 1.75, 14.08, 0, 2.6); silt(P, 4, 9.2, h + 1.35, 14.08, 0, 2.6); K.takista(8, h, 13.9, 10.4, h + 2, 14.1); }
      for (const x of [-7, 7]) { const h = maa(x, 6); P.kast(TU, x - 1.1, h + .42, 5.7, x + 1.1, h + .5, 6.2); P.kast(TU, x - 1.1, h + .6, 5.62, x + 1.1, h + .95, 5.7); for (const u of [-.95, .85]) P.kast(0x2c2c30, x + u, h, 5.75, x + u + .1, h + .42, 6.15); K.takista(x - 1.1, h, 5.6, x + 1.1, h + .45, 6.2); K.iste(x, 6, 0, { h: .5, y: h }); }
      { const [cx, cz, w, d] = AED, nurk = [[cx - w, cz - d], [cx + w, cz - d], [cx + w, cz + d], [cx - w, cz + d]];
        nurk.forEach(([ax, az], i) => { const [bx, bz] = nurk[(i + 1) % 4], n = Math.round(Math.hypot(bx - ax, bz - az) / 2.2); for (let k = 0; k < n; k++) { const x = ax + (bx - ax) * k / n, z = az + (bz - az) * k / n, X = ax + (bx - ax) * (k + 1) / n, Z = az + (bz - az) * (k + 1) / n, h = maa(x, z), H = maa(X, Z); P.kast(PR, x - .08, h - .3, z - .08, x + .08, h + 1.5, z + .08); for (const y of [.55, 1.15]) { P.nel(0x8a6a44, [x, h + y, z], [X, H + y, Z], [X, H + y + .12, Z], [x, h + y + .12, z]); P.nel(0x8a6a44, [X, H + y, Z], [x, h + y, z], [x, h + y + .12, z], [X, H + y + .12, Z]); } K.kastR((x + X) / 2, (z + Z) / 2, Math.atan2(-(Z - z), X - x), Math.hypot(X - x, Z - z) / 2, .08, Math.min(h, H) - .3, Math.max(h, H) + 1.7, null); } });
        const h = maa(cx + w + .1, cz - 5); for (const z of [-6.4, -3.6]) P.kast(PR, cx + w + .02, h, cz + z - .07, cx + w + .14, h + 2.1, cz + z + .07); silt(P, 2, cx + w + .18, h + 1.65, cz - 5, H2, 2.8);
        const v = maa(cx - 7, cz - 5); P.kast(0x8a6a44, cx - 10, v - .3, cz - 8, cx - 4, v + 2.4, cz - 7.8); P.kast(0x8a6a44, cx - 10, v - .3, cz - 8, cx - 9.8, v + 2.4, cz - 4); P.nel(KT, [cx - 10.3, v + 2.3, cz - 3.6], [cx - 3.7, v + 2.3, cz - 3.6], [cx - 3.7, v + 2.9, cz - 8.3], [cx - 10.3, v + 2.9, cz - 8.3]);
        const q = maa(cx + 7, cz + 5); P.toru(0xc8a860, cx + 7, q - .05, cz + 5, .8, .6, .22, 9); for (const [u, vv] of [[0, 0], [.28, .12], [-.12, .3]]) { P.toru(0xf4eeda, cx + 7 + u, q + .15, cz + 5 + vv, .1, .16, .14, 7); P.toru(0xf4eeda, cx + 7 + u, q + .29, cz + 5 + vv, .16, .04, .16, 7); } }
      P.lopp();
      K.takista(-9.5, -3, -23.8, 9.6, 12, 0); K.takista(-15.6, -3, -24.8, -9.5, 11, -7.6); K.takista(-14.4, -3, -49.6, 1, 11, -23.8); K.takista(-.4, -3, -32, 11.6, 6, -23.8);
      K.takista(-4.2, -2, 0, -1.4, 1.6, 2.8); K.takista(1.4, -2, 0, 3.8, 1.6, 2.8); K.takista(-13.4, -2, -7.6, -9.5, 2, -3.6);
      K.pind(-1.4, -.1, 1.4, 4, (x, z) => .6 - Math.max(0, Math.min(.75, (z - 2.8) * .5)));
      { const h = maa(...D(13, 14)); for (const [u0, u1, v0, v1] of [[0, 8.6, 0, 27.5], [17.3, 26.4, 0, 27.2], [8.6, 17.3, 0, 11.4]]) K.kastR(...D((u0 + u1) / 2, (v0 + v1) / 2), DA, (u1 - u0) / 2, (v1 - v0) / 2, h - 4, h + 6, null); const [x, z] = D(13, -2.5); K.ring(x, z, 1.25, h - 3, h + 8); }
      K.uks(0, .55, 0, { to: 'maja', label: 'Astu mõisahäärberisse', w: 1.6, y: .6 });
      for (const [to, v, label] of [['kojad', 13.7, 'Astu töökotta'], ['leib', 21.5, 'Astu leivakotta']]) { const [x, z] = D(-.35, v); K.uks(x, z, DA - H2, { to, label, w: 1.7, y: maa(...D(-1.2, v)) }); }
      const inim = (x, z, q) => K.inimene({ x, z, y: maa(x, z), ...q });
      const giid = inim(-3.4, 7, { a: .4, nimi: 'giid Marleen', pose: 'seisab', jutt: ['alumine korrus punane, ülemine kreemjas. nagu tort', 'härra tahtis inglise stiili. inglased ei tea siiani', 'töökojad on sealpool, jälgi korstnat', 'jaanalinnud on päris. ma ka alguses ei uskunud', 'muru peal võib istuda, muru ei kaeba'], look: { top: 0x2f4a6a, hair: 0xb0782a, female: 1, age: 29 } });
      const pidaja = inim(AED[0] + AED[2] + 1.6, AED[1] + 3.5, { a: -H2, nimi: 'linnumees Peeter', pose: 'seisab', jutt: ['üks muna on kakskümmend kanamuna', 'ta jookseb 70 tunnis. sina mitte', 'ära näita talle läikivat asja', 'pea aia taga, pea jääb alles', 'see suur must on isane. arvab, et on boss'], look: { top: 0x5a5a30, hair: 0x6a6a6a, age: 52 } });
      const L = [lind(K, 0x1c1a1c, 0xf0ece0), lind(K, 0x7a6450, 0xb8a890), lind(K, 0x6e5a48, 0xc0b098)], koht = [[5, 0], [-3, 4], [-2, -3]]; let vaata = 0;
      K.tick((dt, t) => { vaata = Math.max(0, vaata - dt); L.forEach((l, i) => { const w = t * .12 + i * 2.1, x = AED[0] + koht[i][0] + Math.sin(w) * 2.6, z = AED[1] + koht[i][1] + Math.sin(w * 1.7) * 1.8; if (!vaata || i) { l.g.position.set(x, maa(x, z), z); l.g.rotation.y = Math.atan2(Math.cos(w) * 2.6, Math.cos(w * 1.7) * 3.06); l.kael.rotation.x = Math.max(0, Math.sin(t * .7 + i * 2)) * 1.6 * (i ? 1 : .4); } else { const X = AED[0] + AED[2] - 1.4, Z = AED[1]; l.g.position.set(X, maa(X, Z), Z); l.g.rotation.y = H2; l.kael.rotation.x = .7 + Math.sin(t * 9) * .18; } }); });
      const ax = AED[0] + AED[2] + 1.2, az = AED[1], tegu = (id, x, z, label, fn, r = 1.8) => K.tegu({ id, x, z, y: maa(x, z), r, label, fn });
      tegu('sooda', ax, az - .8, 'Sööda jaanalindu', () => { const g = G(), n = o.sooda = (o.sooda || 0) + 1; vaata = 4; g.say(g.P, ['võta, ilus lind', 'AI näpud', 'ta võttis mu mütsi... ma polnud mütsigi kandnud'][(n - 1) % 3], 2.4); g.hiljem?.(2.4, () => g.say(pidaja, ['talle meeldid', 'ta maitses sind', 'nüüd olete sõbrad'][(n - 1) % 3], 2.4)); if (n == 1) g.add(90, 'söötsid jaanalindu'); });
      tegu('haal', ax, az + 1.4, 'Häälitse nagu lind', () => { const g = G(); vaata = 3; g.say(g.P, 'BUU-BUU-BUUU', 2); g.hiljem?.(2.1, () => g.say(pidaja, K.pick(['ta arvab, et sa oled naine', 'vale murre', 'nüüd pead temaga kohtama minema']), 2.6)); if (!o.haal) { o.haal = 1; g.add(70, 'rääkisid jaanalinnuga'); } });
      K.tegu({ id: 'silt', x: 9.2, z: 15.3, y: maa(9, 15), r: 1.5, label: 'Loe silti', fn: () => { const g = G(); g.say(g.P, 'kojad ja linnud: vasakule ja kaugele', 2.8); if (!o.silt) { o.silt = 1; g.add(30, 'leidsid teeviida'); } } });
      tegu('poosita', 2.6, 5.4, 'Poseeri härrana', () => { const g = G(); g.say(g.P, K.pick(['mina olen siin peremees', 'tooge tõld ette', 'talurahvas, õlut']), 2.4); g.hiljem?.(2.5, () => g.say(giid, K.pick(['peremees maksab sissepääsu', 'härra, teil on king lahti', 'tõld on remondis. see on opel']), 2.6)); if (!o.poos) { o.poos = 1; g.add(60, 'olid minuti mõisahärra'); } }, 1.5);
    },
    kauge(K) { const P = Pliiats(K); P.kast(0xb4553a, -15.6, 0, -24.8, 9.6, 4.3, 0); P.kast(KR, -15.6, 4.3, -24.8, 9.6, 8.3, 0); viil(P, -15.6, 9.6, -24.8, 0, 8.3, 5.5, KT, .4, KR); const [x, z] = D(13, -2.5); P.toru(0xa04a34, x, -6, z, 1.2, .75, 20, 6); P.lopp(); },
    sees: {
      maja: { h: 5, valgus: { taevas: 0xfff0d8, maa: 0x7a6a56 }, tee(K) {
        pildid(K); const P = Pliiats(K), o = K.o, G = () => K.G, SE = K.mat(0xe6dcc0, { emissive: 0x282418 });
        const tk = (x0, z0, x1, z1, y0 = 0, y1 = 5) => K.takista(x0, y0, z0, x1, y1, z1), tegu = (id, x, z, label, fn, r = 1.5) => K.tegu({ id, x, z, r, label, fn });
        const sein = (x0, z0, x1, z1) => { P.nel(SE, [x0, 1.3, z0], [x1, 1.3, z1], [x1, 5, z1], [x0, 5, z0]); P.nel(0x6a4428, [x0, 0, z0], [x1, 0, z1], [x1, 1.3, z1], [x0, 1.3, z0]); };
        K.pind(-7, -14, 7, -.8, 0); for (let i = 0; i < 14; i++) P.nel(i % 2 ? 0x8a5c34 : 0x7c5230, [-7 + i, 0, -.8], [-6 + i, 0, -.8], [-6 + i, 0, -14], [-7 + i, 0, -14]);
        P.nel(0x7a2430, [-2, .01, -3], [2, .01, -3], [2, .01, -10], [-2, .01, -10]);
        sein(7, -.8, -7, -.8); sein(-7, -.8, -7, -14); sein(7, -14, 7, -.8); sein(-7, -14, 7, -14);
        P.nel(0xf2eee2, [-7, 5, -14], [7, 5, -14], [7, 5, -.8], [-7, 5, -.8]); for (const x of [-3.5, 0, 3.5]) P.kast(TU, x - .12, 4.75, -14, x + .12, 5, -.8);
        tk(-7.4, -14.4, -7, -.4); tk(7, -14.4, 7.4, -.4); tk(-7, -.7, 7, -.3); tk(-7, -14.4, 7, -14);
        P.kast(TU, -1.1, 0, -.82, 1.1, 2.9, -.8); P.kast(0xb4722c, -.9, 0, -.85, .9, 2.7, -.82); K.uks(0, -1, PI, { to: null, label: 'Mine välja', w: 1.8 });
        for (const x of [-4.5, 4.5]) { P.nel(VA, [x + .9, 1.4, -.83], [x - .9, 1.4, -.83], [x - .9, 3.8, -.83], [x + .9, 3.8, -.83]); P.nel(0xa8c4dc, [x + .75, 1.5, -.85], [x - .75, 1.5, -.85], [x - .75, 3.65, -.85], [x + .75, 3.65, -.85]); }
        for (let i = 0; i < 10; i++) P.kast(0x6a4428, -1.8, 0, -14 + (9 - i) * .34, 1.8, (i + 1) * .3, -13.66 + (9 - i) * .34); tk(-1.9, -14, 1.9, -10.6, 0, 4);
        for (const s of [-1, 1]) for (let i = 0; i < 10; i++) { const y = (i + 1) * .3, z = -14 + (9 - i) * .34 + .17; P.kast(TU, s * 1.75 - .05, y, z - .05, s * 1.75 + .05, y + .8, z + .05); P.kast(TU, s * 1.75 - .09, y + .8, z - .2, s * 1.75 + .09, y + .9, z + .17); }
        P.kast(0xe8e2d4, -7, 0, -8.2, -6.3, 1.7, -5.8); P.kast(0x1c1814, -6.32, .15, -7.6, -6.28, 1.1, -6.4); P.kast(TU, -7, 1.7, -8.4, -6.15, 1.85, -5.6); tk(-7, -8.4, -6.15, -5.6, 0, 2.5);
        for (const [i, z] of [[0, -9.6], [1, -4.4]]) P.nel(MA, [-6.97, 2, z + .6], [-6.97, 2, z - .6], [-6.97, 3.6, z - .6], [-6.97, 3.6, z + .6], uv(320 + i * 96, 0, 96, 128));
        for (const [i, x] of [[1, -4.5], [0, 4.5]]) P.nel(MA, [x - .7, 2, -13.97], [x + .7, 2, -13.97], [x + .7, 3.85, -13.97], [x - .7, 3.85, -13.97], uv(320 + i * 96, 0, 96, 128));
        P.kast(0x141214, 3.6, .75, -10.6, 5.6, 1.05, -9.2); P.kast(0xf4f0e6, 3.45, .78, -10.4, 3.6, .84, -9.4); for (const [x, z] of [[3.7, -10.5], [3.7, -9.3], [5.5, -9.9]]) P.kast(0x141214, x - .06, 0, z - .06, x + .06, .75, z + .06); P.kast(TU, 2.7, .4, -10.2, 3.2, .5, -9.6); tk(3.45, -10.7, 5.7, -9.1, 0, 1.2);
        K.asi('vastuvott', 5.3, -4.4, -H2); K.asi('diivan', -5.2, -2.6, H2, { col: 0x6a2a34 }); K.asi('diivan', -3.4, -12.6, 0, { col: 0x2a4a3a }); K.asi('lill', 6.3, -13.2); K.asi('lill', -6.3, -13.2);
        P.toru(0x8a6a2a, 0, 4.1, -6.5, .03, .03, .9, 4); P.toru(KU, 0, 3.6, -6.5, .1, .35, .6, 8); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; P.toru(KU, Math.sin(a) * .8, 3.85, -6.5 + Math.cos(a) * .8, .05, .1, .1, 5); P.toru(0xfff2c8, Math.sin(a) * .8, 3.95, -6.5 + Math.cos(a) * .8, .04, .02, .28, 5); }
        P.lopp(); K.valgus(0, 3.6, -6.5, 0xffe6bc, 12, 18); K.valgus(-5.6, .8, -7, 0xff8a30, 5, 6); K.valgus(0, 3, -12, 0xfff0d4, 5, 10);
        const leegid = [0, 1, 2].map(i => { const q = new T.Mesh(new T.ConeGeometry(.14 - i * .03, .55 - i * .08, 6), new T.MeshBasicMaterial({ color: [0xff7a18, 0xffa028, 0xffd860][i] })); q.position.set(-6.24 + i * .03, .42, -7 + (i - 1) * .28); K.g.add(q); K.lahti(q); return q; });
        K.tick((dt, t) => leegid.forEach((q, i) => q.scale.y = 1 + Math.sin(t * (4 + i)) * .15));
        const daam = K.inimene({ x: 6.2, z: -4.4, a: -H2, nimi: 'proua Tiina', pose: 'seisab', jutt: ['tere tulemast. jalad puhtaks', 'voldikuid on eesti ja mulgi keeles', 'töötoad on viinaköögis. jah, päriselt', 'trepp viib üles, sina jääd alla', 'härra portree vaatab sulle järele. ta on uudishimulik'], look: { top: 0x3a5a4a, hair: 0x9a5a2a, glasses: 1, female: 1, age: 48 } });
        tegu('info', 4.2, -4.4, 'Küsi mõisa kohta', () => { const g = G(), n = o.info = (o.info || 0) + 1; g.say(daam, ['maja sai teise korruse ja elektri sada aastat tagasi', 'kuivati oli omal ajal ime', 'leiba küpsetame ise, õlut mitte', 'pikem jutt maksab kaks eurot'][(n - 1) % 4], 3); if (n == 1) g.add(40, 'kuulasid infot lõpuni'); });
        tegu('klaver', 2.2, -9.9, 'Mängi klaverit', () => { const g = G(), n = o.klaver = (o.klaver || 0) + 1; heli(K, 'orel'); g.say(g.P, K.pick(['PLINN PLONN', 'kirbuvalss', 'ainult mustad klahvid']), 2.2); g.hiljem?.(2.3, () => g.say(daam, n > 2 ? 'ma panen kaane lukku' : 'huvitav tõlgendus', 2.4)); if (n == 1) g.add(60, 'kontsert häärberis'); });
        tegu('kamin', -5.3, -7, 'Soojenda käsi', () => { const g = G(); g.say(g.P, K.pick(['mmm, soe', 'kulmud lähevad', 'siia võiks jääda']), 2.2); g.varu?.elu?.lahe(6); if (!o.kamin) { o.kamin = 1; g.add(40, 'soojendasid mõisas'); } });
        tegu('portree', -5.8, -4.4, 'Vaata portreed', () => { const g = G(); g.say(g.P, K.pick(['ta teab, mida ma tegin', 'nagu Kerb, aga puhas', 'vuntsid on võimsad']), 2.4); if (!o.portree) { o.portree = 1; g.add(30, 'vaatasid härrale otsa'); } });
        tegu('trepp', 0, -9.8, 'Kuuluta trepilt', () => { const g = G(); g.say(g.P, K.pick(['BALL ALGAB', 'kõik mõisa sauna', 'mina maksan. homme']), 2.6); g.hiljem?.(2.7, () => g.say(daam, 'siin ei karjuta, siin sosistatakse', 2.6)); if (!o.ball) { o.ball = 1; g.add(70, 'kuulutasid balli'); } });
      } },
      kojad: { h: 4, valgus: { taevas: 0xfff0d8, maa: 0x7a6a56 }, tee(K) {
        pildid(K); const P = Pliiats(K), o = K.o, G = () => K.G;
        const tk = (x0, z0, x1, z1, y0 = 0, y1 = 4) => K.takista(x0, y0, z0, x1, y1, z1), tegu = (id, x, z, label, fn, r = 1.5) => K.tegu({ id, x, z, r, label, fn });
        K.pind(-6, 0, 6, 13, 0); P.nel(0x8a8076, [-6, 0, 13], [6, 0, 13], [6, 0, 0], [-6, 0, 0]); P.nel(TU, [-6, 4, 0], [6, 4, 0], [6, 4, 13], [-6, 4, 13]); for (let z = 2; z < 13; z += 2.6) P.kast(0x6a4a2c, -6, 3.75, z - .12, 6, 4, z + .12);
        for (const [x0, z0, x1, z1] of [[-6, 0, 6, 0], [6, 0, 6, 13], [6, 13, -6, 13], [-6, 13, -6, 0]]) P.sein(MV, x0, z0, x1, z1, 0, 4);
        tk(-6.4, -.4, -6, 13.4); tk(6, -.4, 6.4, 13.4); tk(-6, -.4, 6, 0); tk(-6, 13, 6, 13.4);
        P.kast(PR, -.9, 0, .01, .9, 2.5, .04); K.uks(0, .15, 0, { to: null, label: 'Mine välja', w: 1.7 });
        const potid = (x, y, z, c) => { P.toru(c, x, y, z, .1, .17, .14, 8); P.toru(c, x, y + .14, z, .17, .08, .14, 8); };
        for (const x of [3.2, 4.8]) { P.toru(0x5a5e62, x, 0, 4, .3, .22, .55, 8); P.toru(0x9a9ea2, x, .55, 4, .36, .36, .07, 12); tk(x - .36, 3.64, x + .36, 4.36, 0, .7); P.toru(0x6a4a2c, x, 0, 3, .22, .18, .46, 7); }
        for (const y of [1.1, 1.75, 2.4]) { P.kast(PR, 5.6, y, 5.6, 6, y + .06, 9.4); for (let i = 0; i < 7; i++) potid(5.8, y + .06, 5.9 + i * .52, [0x9a5a3a, 0x3a6a8a, 0xc8b890, 0x5a7a4a][(i + y * 10 | 0) % 4]); } tk(5.55, 5.6, 6, 9.4, 0, 3);
        P.kast(0xa04a34, 3.4, 0, 11.4, 6, 2.3, 13); P.kast(0x2c2c30, 4.1, .7, 11.36, 5.3, 1.7, 11.4); tk(3.4, 11.4, 6, 13, 0, 3);
        P.kast(0x8a8478, -6, 0, 9.6, -4, 2, 12.4); P.toru(0x8a8478, -5, 2, 11, 1.2, .45, .9, 8); P.toru(0x5a5650, -5, 2.9, 11, .3, .3, 1.1, 7); tk(-6, 9.6, -4, 12.4, 0, 3);
        for (let i = 0; i < 6; i++) { const x = -5.7 + i * .0, z = 3 + i * .55; P.toru([0x6ac0b0, 0xc8584a, 0x5a8ac8, 0xd8b048][i % 4], x, 1.1, z, .08, .13, .22, 8); P.toru([0x6ac0b0, 0xc8584a, 0x5a8ac8, 0xd8b048][i % 4], x, 1.32, z, .13, .04, .18, 8); }
        P.kast(PR, -6, 1.02, 2.6, -5.4, 1.1, 6.3); P.kast(PR, -6, 0, 2.6, -5.5, 1.02, 2.7); P.kast(PR, -6, 0, 6.2, -5.5, 1.02, 6.3); tk(-6, 2.6, -5.4, 6.3, 0, 1.6);
        K.asi('tookoda_pink', -2.6, 12.4, PI); for (let i = 0; i < 4; i++) P.kast(0xc8a870, -3.4 + i * .4, .95, 12, -3.3 + i * .4, 1, 12.5);
        P.lopp(); K.valgus(0, 3.4, 5, 0xfff0d4, 11, 15); K.valgus(-3.8, 1.3, 11, 0xff7a20, 8, 8); K.valgus(3, 3, 10, 0xffdca8, 5, 9);
        const suu = new T.Mesh(new T.CircleGeometry(.45, 12), new T.MeshBasicMaterial({ color: 0xffa030 })); suu.position.set(-3.98, 1.15, 11); suu.rotation.y = H2; K.g.add(suu); K.lahti(suu);
        const savi = [3.2, 4.8].map(x => { const q = K.mesh(new T.CylinderGeometry(.1, .17, .3, 9), K.mat(0x9a6a4a), x, .77, 4); K.lahti(q); return q; });
        let keeb = 0; K.tick((dt, t) => { keeb = Math.max(0, keeb - dt); savi.forEach((q, i) => { q.rotation.y = t * 5; if (!i) q.scale.set(1 + (keeb ? Math.sin(t * 6) * .3 : 0), 1 + (keeb ? Math.sin(t * 4) * .5 : 0), 1 + (keeb ? Math.sin(t * 6) * .3 : 0)); }); suu.scale.setScalar(1 + Math.sin(t * 3) * .04); });
        const sep = K.inimene({ x: 2.2, z: 5.6, a: 2.6, nimi: 'keraamik Anu', pose: 'seisab', jutt: ['savi andestab, ahi mitte', 'sinu pott on nagu pott, mis üritab', 'glasuur ütleb homme, mis ta arvab', 'valmis asi tuleb postiga kuu aja pärast'], look: { top: 0xa86a4a, hair: 0x3a2a1a, female: 1, age: 37 } });
        const puhuja = K.inimene({ x: -3, z: 9.4, a: -.6, nimi: 'klaasipuhuja Ott', pose: 'seisab', jutt: ['puhu välja, mitte sisse. tähtis', 'ahjus on üle tuhande kraadi', 'iga kõver klaas on disain', 'õlu maitseb oma puhutud klaasist paremini'], look: { top: 0x2a2a2e, hair: 0xa87a3a, age: 33 } });
        tegu('keda', 3.2, 3, 'Keda potti', () => { const g = G(), n = o.keda = (o.keda || 0) + 1, c = g.koht?.(K, 3.2, 3.05, 0, .46), v = g.koht?.(K, 2.3, 2.4, 0, 0); keeb = 4.5; if (c && v && !g.P.sc) { const q = g.P.sc = { x: c.x, y: c.y, z: c.z, face: c.face, cam: [c.face + PI - .8, .35, 4], out: [v.x, v.y, v.z, v.face], pose: (m, t) => { g.sit?.(m, t); m.armL?.rotation.set(-1.1 + Math.sin(t * 5) * .08, 0, .3); m.armR?.rotation.set(-1.1 - Math.sin(t * 5) * .08, 0, -.3); } }; g.hiljem?.(4.5, () => { if (g.P.sc === q) { g.P.sc = null; g.P.p.set(...q.out.slice(0, 3)); g.say(sep, ['see on tuhatoos', 'see on kauss. olgu, lame kauss', 'peaaegu kruus', 'sa leiutasid uue kuju'][(n - 1) % 4], 2.6); } }); } if (n == 1) g.add(110, 'kedrasid endale poti'); }, 1.3);
        K.tegu({ id: 'jalg', sc: 1, x: 3.2, z: 3, label: 'Tõuse püsti', fn: () => { const g = G(), q = g.P.sc; if (!q) return; g.P.sc = null; g.P.p.set(...q.out.slice(0, 3)); } });
        tegu('puhu', -3.2, 11, 'Puhu klaasi', () => { const g = G(), n = o.puhu = (o.puhu || 0) + 1; g.say(g.P, 'PFFFFFF', 2); g.hiljem?.(2.1, () => g.say(puhuja, ['tuli mull. ilus mull', 'see on nüüd vaas. kõver vaas', 'liiga palju, plahvatas ära', 'õlleklaas. lekib natuke'][(n - 1) % 4], 2.6)); if (n == 1) g.add(110, 'puhusid klaasi'); });
        tegu('lusikas', -2.6, 11.2, 'Voola lusikas', () => { const g = G(), n = o.lusikas = (o.lusikas || 0) + 1; heli(K, 'sammud'); g.say(g.P, ['krõps, krõps', 'see on rohkem nagu mõla', 'valmis. auk on ka sees'][(n - 1) % 3], 2.4); if (n == 3) g.add(90, 'voolisid puulusika'); });
        tegu('kruus', 4.7, 7.4, 'Osta kruus (3 €)', () => { const g = G(); if (!g.maksa?.(3)) return g.say(sep, 'raha enne, kruus pärast', 2.4); heli(K, 'klirin'); g.say(g.P, 'kruus emale. või mulle', 2.4); if (!o.kruus) { o.kruus = 1; g.add(60, 'ostsid savikruusi'); } });
      } },
      leib: { h: 3.6, valgus: { taevas: 0xffead0, maa: 0x6a5644 }, tee(K) {
        pildid(K); const P = Pliiats(K), o = K.o, G = () => K.G, SE = 0xefe6d0;
        const tk = (x0, z0, x1, z1, y0 = 0, y1 = 3.6) => K.takista(x0, y0, z0, x1, y1, z1), tegu = (id, x, z, label, fn, r = 1.5) => K.tegu({ id, x, z, r, label, fn });
        K.pind(-5, 0, 5, 10, 0); for (let i = 0; i < 10; i++) P.nel(i % 2 ? 0x8a6a48 : 0x7e6040, [-5 + i, 0, 10], [-4 + i, 0, 10], [-4 + i, 0, 0], [-5 + i, 0, 0]); P.nel(0x8a6a48, [-5, 3.6, 0], [5, 3.6, 0], [5, 3.6, 10], [-5, 3.6, 10]); for (let z = 2; z < 10; z += 2.4) P.kast(TU, -5, 3.4, z - .1, 5, 3.6, z + .1);
        for (const [x0, z0, x1, z1] of [[-5, 0, 5, 0], [5, 0, 5, 10], [5, 10, -5, 10], [-5, 10, -5, 0]]) { P.sein(SE, x0, z0, x1, z1, 1, 3.6); P.sein(MK, x0, z0, x1, z1, 0, 1); }
        tk(-5.4, -.4, -5, 10.4); tk(5, -.4, 5.4, 10.4); tk(-5, -.4, 5, 0); tk(-5, 10, 5, 10.4);
        P.kast(PR, -.9, 0, .01, .9, 2.4, .04); K.uks(0, .15, 0, { to: null, label: 'Mine välja', w: 1.7 });
        P.kast(MK, -2.2, 0, 8.2, 2.2, 2, 10); P.kast(0xefe6d0, -2.4, 2, 8, 2.4, 2.2, 10); P.kast(MK, -.6, 2.2, 8.8, .6, 3.6, 10); P.kast(0x1c1410, -.65, .9, 8.16, .65, 1.6, 8.2); for (let i = 0; i < 8; i++) { const a = i / 8 * PI, b = (i + 1) / 8 * PI, p = (t, r) => [Math.cos(t) * r, 1.6 + Math.sin(t) * r * .5, 8.15]; P.kolm(0x1c1410, p(0, 0), p(b, .65), p(a, .65)); } P.kast(0xa8a299, -.9, .75, 7.85, .9, .9, 8.2); tk(-2.4, 7.85, 2.4, 10, 0, 3);
        P.kast(0x9a7448, -4.8, .55, 3.4, -3.6, 1, 5.4); P.kast(0xe8dcc0, -4.7, 1, 3.5, -3.7, 1.02, 5.3); for (const z of [3.5, 5.2]) P.kast(PR, -4.6, 0, z, -3.8, .55, z + .1); tk(-4.8, 3.4, -3.6, 5.4, 0, 1.2);
        P.kast(0x9a7448, 2.2, .82, 3.6, 3.8, .9, 6.2); for (const [x, z] of [[2.3, 3.7], [3.7, 3.7], [2.3, 6.1], [3.7, 6.1]]) P.kast(PR, x - .06, 0, z - .06, x + .06, .82, z + .06); tk(2.2, 3.6, 3.8, 6.2, 0, 1.1);
        for (let i = 0; i < 6; i++) { const x = 2.6 + (i % 2) * .75, z = 4 + (i >> 1) * .75; P.toru(0x6a3c1c, x, .9, z, .26, .28, .1, 9); P.toru(0x8a5426, x, 1, z, .28, .12, .14, 9); }
        for (const y of [1.3, 1.9]) { P.kast(PR, 4.65, y, 7, 5, y + .05, 9.6); for (let i = 0; i < 6; i++) { P.toru(0xd89a20, 4.8, y + .05, 7.3 + i * .4, .11, .11, .24, 8); P.toru(VA, 4.8, y + .29, 7.3 + i * .4, .12, .12, .05, 8); } } tk(4.6, 7, 5, 9.6, 0, 2.4);
        for (const [x, z] of [[-4.4, 8.4], [-4.3, 9.3], [-3.5, 9.4]]) { P.toru(0xd8ccae, x, 0, z, .4, .34, .7, 8); P.toru(0xd8ccae, x, .7, z, .34, .08, .25, 8); K.ring(x, z, .4, 0, 1); }
        P.kast(0xb89058, 1.9, 1.1, 7.6, 2, 1.16, 8.2); P.kast(0xb89058, 1.75, 1.1, 7.2, 2.15, 1.14, 7.6);
        P.lopp(); K.valgus(0, 3.1, 4, 0xfff0d4, 9, 12); K.valgus(0, 1.3, 7.6, 0xff7a20, 7, 6);
        const sued = [0, 1, 2].map(i => { const q = new T.Mesh(new T.ConeGeometry(.16, .4 - i * .06, 6), new T.MeshBasicMaterial({ color: [0xff7a18, 0xffa028, 0xffd860][i] })); q.position.set((i - 1) * .3, 1.1, 8.12); K.g.add(q); K.lahti(q); return q; });
        K.tick((dt, t) => sued.forEach((q, i) => q.scale.y = 1 + Math.sin(t * (4 + i)) * .18));
        const emand = K.inimene({ x: -1.6, z: 6.6, a: 2.8, nimi: 'perenaine Ülle', pose: 'seisab', jutt: ['juuretis on vanem kui sina', 'leiba ei pillata maha. kui pillad, annad suud', 'ahi on hommikust saadik küdenud', 'jaanalinnumunast saab omleti kümnele', 'mett toob mesinik, sõimab ka'], look: { top: 0xd8d0c0, hair: 0xc0c0c0, female: 1, age: 63 } });
        tegu('sotku', -3, 4.4, 'Sõtku taigen', () => { const g = G(), n = o.sotku = (o.sotku || 0) + 1; g.say(g.P, ['mats. mats', 'see kleebib küünarnukini', 'käed väsisid, taigen mitte'][(n - 1) % 3], 2.4); if (n == 3) { g.add(100, 'sõtkusid leivataigna'); g.say(emand, 'nüüd oled poolik pagar', 2.6); } });
        tegu('ahju', 1.4, 7.2, 'Pane leib ahju', () => { const g = G(); o.ahjus = 1; heli(K, 'sammud'); g.say(g.P, 'sisse sa lähed', 2); g.hiljem?.(5, () => g.say(emand, K.pick(['lõhnab valmis', 'koorik on kuldne', 'see on sinu oma, näe, kõver']), 2.6)); if (!o.ahi) { o.ahi = 1; g.add(70, 'küpsetasid leiva'); } });
        tegu('soo', 1.7, 4.9, 'Söö sooja leiba', () => { const g = G(), n = o.soo = (o.soo || 0) + 1; g.fx?.('gulp'); g.say(g.P, ['soe leib ja või. OOO', 'veel üks viil', 'kõht on nagu leivakott'][(n - 1) % 3], 2.4); if (n == 1) g.add(60, 'sõid mõisa leiba'); });
        tegu('mesi', 3.9, 8.4, 'Proovi mett', () => { const g = G(); g.fx?.('gulp'); g.say(g.P, 'näpud kleebivad', 2.2); if (!o.mesi) { o.mesi = 1; g.add(30, 'limpsisid mett'); } });
        tegu('omlett', 0, 5.4, 'Telli munaroog (4 €)', () => { const g = G(); if (!g.maksa?.(4)) return g.say(emand, 'muna on suur, rahakott tühi', 2.4); g.fx?.('gulp'); g.say(g.P, 'see omlett ei lõpe kunagi', 2.8); if (!o.muna) { o.muna = 1; g.add(90, 'sõid jaanalinnumuna'); } });
      } }
    }, tapp: []
  });
}
