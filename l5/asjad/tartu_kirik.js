// Shared kit of the Tartu county country churches: the triangle pen, window pictures, roofs, towers, the church room and its doings, and a visitor board prop.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u) => { if (!u) { const w = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) / 4, h = Math.hypot(d[0] - a[0], d[1] - a[1], d[2] - a[2]) / 4; u = [[0, 0], [w, 0], [w, h], [0, h]]; } kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    const P = {
      kolm, nel,
      kast(m, x0, y0, z0, x1, y1, z1) { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      toru(m, x, y, z, r0, r1, h, n = 8, a0 = 0) { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } },
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } B.clear(); }
    };
    return P;
  };
  const cell = (x, y, w, h, e = 1) => { const a = (x + e) / 512, b = (x + w - e) / 512, c = 1 - (y + h - e) / 512, d = 1 - (y + e) / 512; return [[a, c], [b, c], [b, d], [a, d]]; };
  const C = { aken: cell(0, 0, 96, 192), vit: cell(96, 0, 96, 192), uks: cell(192, 0, 96, 192), luuk: cell(288, 0, 64, 128), maal: cell(352, 0, 160, 240), ros: cell(0, 192, 96, 96), tahvel: cell(96, 192, 64, 96), laud: cell(160, 192, 128, 128, 3), kivi: cell(0, 320, 128, 128, 3) };
  let MA, MK, MR;
  const pildid = K => {
    if (!MA) {
      let s = 11; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
      MA = K.tex(512, 512, g => {
        const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, O = (c, x, y, q) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, q, 0, 7); g.fill(); };
        F('#fff', 0, 0, 512, 512);
        F('#e8e6de', 0, 0, 96, 192); for (let i = 0; i < 4; i++) for (let j = 0; j < 14; j++) F(['#3a4c5c', '#475d6e', '#56707f'][(i + j * 2) % 3], 7 + i * 21, 6 + j * 13.3, 19, 11.6); F('#e8e6de', 45, 0, 6, 192); F('#e8e6de', 0, 74, 96, 4);
        F('#d8d4ca', 96, 0, 96, 192); for (let i = 0; i < 4; i++) for (let j = 0; j < 14; j++) F(['#a9bcc4', '#c9d4d2', '#8fa8b8', '#e6e2c8'][(r() * 4) | 0], 103 + i * 21, 6 + j * 13.3, 19, 11.6); O('#b03028', 144, 56, 30); O('#e8b830', 144, 56, 22); for (let i = 0; i < 6; i++) O('#b03028', 144 + Math.cos(i * PI / 3) * 12, 56 + Math.sin(i * PI / 3) * 12, 7); O('#3868a0', 144, 56, 7); F('#d8d4ca', 141, 90, 6, 102);
        F('#7a5236', 192, 0, 96, 192); for (let i = 0; i < 8; i++) F('#4e3220', 192 + i * 12, 0, 1.6, 192); for (const y of [38, 96, 160]) F('#26201c', 192, y, 96, 6); F('#26201c', 239, 0, 3, 192); O('#c8a040', 230, 112, 5); O('#c8a040', 251, 112, 5);
        F('#2a2420', 288, 0, 64, 128); for (let j = 0; j < 11; j++) F('#5a4a3c', 291, 6 + j * 11.4, 58, 4);
        { const q = g.createLinearGradient(0, 0, 0, 240); q.addColorStop(0, '#242c4a'); q.addColorStop(.62, '#a8684a'); q.addColorStop(1, '#2e2418'); F(q, 352, 0, 160, 240); F('#4a2e1c', 428, 40, 10, 180); F('#4a2e1c', 394, 74, 78, 9); F('#e8c8a4', 427, 84, 12, 66); F('#e8c8a4', 398, 78, 68, 6); O('#e8c8a4', 438, 70, 9); F('#f2ece0', 422, 126, 22, 18); g.fillStyle = '#7a2a30'; g.beginPath(); g.moveTo(396, 160); g.lineTo(374, 224); g.lineTo(416, 224); g.fill(); O('#e0c0a0', 396, 156, 9); g.fillStyle = '#2c4a6e'; g.beginPath(); g.moveTo(470, 164); g.lineTo(450, 224); g.lineTo(494, 224); g.fill(); O('#e0c0a0', 470, 160, 9); }
        F('#e8e6de', 0, 192, 96, 96); O('#3a4c5c', 48, 240, 38); for (let i = 0; i < 8; i++) { g.strokeStyle = '#e8e6de'; g.lineWidth = 4; g.beginPath(); g.moveTo(48, 240); g.lineTo(48 + Math.cos(i * PI / 4) * 40, 240 + Math.sin(i * PI / 4) * 40); g.stroke(); } O('#e8e6de', 48, 240, 10);
        F('#2a1a10', 96, 192, 64, 96); F('#f1ebda', 100, 196, 56, 88); g.fillStyle = '#1d1a16'; g.textAlign = 'center'; ['LAUL', '46', '118', '7'].forEach((q, i) => { g.font = `${i ? 18 : 12}px Georgia,serif`; g.fillText(q, 128, 214 + i * 21); });
        F('#e4d8c0', 160, 192, 128, 128); for (let i = 0; i < 8; i++) { F('#a8987c', 160 + i * 16, 192, 1.6, 128); for (let k = 0; k < 4; k++) F('rgba(110,80,40,.1)', 162 + i * 16, 192 + r() * 100, 12, 28); }
        F('#8a8478', 0, 320, 128, 128); for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) F(['#c2bcb0', '#b4aea2', '#ccc6ba'][(r() * 3) | 0], i * 32 + (j % 2) * 9 + 1.5, 320 + j * 32 + 1.5, 29, 29);
      });
      MA.emissive = new T.Color(0xffffff); MA.emissiveMap = MA.map;
      MK = K.tex(256, 256, g => { g.fillStyle = '#f4f4f2'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(${r() < .5 ? '90,80,60' : '255,255,255'},${.015 + r() * .04})`; g.fillRect(r() * 256, r() * 256, 3 + r() * 14, 2 + r() * 9); } });
      MR = K.tex(256, 256, g => { g.fillStyle = '#f0f0f0'; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 16; j++) { g.fillStyle = 'rgba(0,0,0,.28)'; g.fillRect(0, j * 16, 256, 2.5); for (let i = 0; i < 16; i++) { g.fillStyle = `rgba(0,0,0,${r() * .2})`; g.fillRect(i * 16 + (j % 2) * 8, j * 16, 15, 14); g.fillStyle = 'rgba(0,0,0,.2)'; g.fillRect(i * 16 + (j % 2) * 8, j * 16, 1.5, 16); } } });
      for (const m of [MK, MR]) m.map.wrapS = m.map.wrapT = T.RepeatWrapping;
    }
  };
  const toonid = new Map();
  const toon = (b, c) => { const k = b.uuid + c; let m = toonid.get(k); if (!m) { m = b.clone(); m.color = new T.Color(c); toonid.set(k, m); } return m; };
  const krohv = c => toon(MK, c), plekk = c => toon(MR, c);
  const kuju = (P, m, u, x, y, z, a, w, h, d, gooti) => {
    const c = Math.cos(a), s = Math.sin(a), l = [[-w / 2, 0], [w / 2, 0]];
    if (gooti) { const k = h - w * .866; for (let i = 0; i <= 5; i++) { const q = i / 5 * PI / 3; l.push([-w / 2 + Math.cos(q) * w, k + Math.sin(q) * w]); } for (let i = 4; i >= 0; i--) { const q = i / 5 * PI / 3; l.push([w / 2 - Math.cos(q) * w, k + Math.sin(q) * w]); } }
    else for (let i = 0; i <= 8; i++) { const q = i / 8 * PI; l.push([Math.cos(q) * w / 2, h - w / 2 + Math.sin(q) * w / 2]); }
    const p = ([i, j]) => [x + i * c + d * s, y + j, z - i * s + d * c], t = ([i, j]) => u ? [u[0][0] + (u[1][0] - u[0][0]) * (i / w + .5), u[0][1] + (u[2][1] - u[0][1]) * j / h] : [0, 0], o = [0, h * .45];
    for (let i = 0; i < l.length; i++) { const A = l[i], B = l[(i + 1) % l.length]; P.kolm(m, p(o), p(A), p(B), [t(o), t(A), t(B)]); }
  };
  const aken = (P, x, y, z, a, w, h, o = {}) => { kuju(P, o.raam ?? 0xf2efe4, null, x, y - .14, z, a, w + .34, h + .34, .03, o.gooti ?? 1); kuju(P, MA, o.u || C.aken, x, y, z, a, w, h, .07, o.gooti ?? 1); };
  const pilt = (P, x, y, z, a, w, h, u, d = .05) => { const c = Math.cos(a), s = Math.sin(a), p = (i, j) => [x + i * c + d * s, y + j, z - i * s + d * c]; P.nel(MA, p(-w / 2, 0), p(w / 2, 0), p(w / 2, h), p(-w / 2, h), u); };
  const sein = (P, m, x0, z0, x1, z1, y0, y1) => P.nel(m, [x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0]);
  const kere = (P, m, x0, z0, x1, z1, y0, y1) => { sein(P, m, x0, z1, x1, z1, y0, y1); sein(P, m, x1, z0, x0, z0, y0, y1); sein(P, m, x1, z1, x1, z0, y0, y1); sein(P, m, x0, z0, x0, z1, y0, y1); };
  const katus = (P, m, x0, z0, x1, z1, y, h, o = {}) => {
    const l = o.liig ?? .35, k = o.viil, para = o.para;
    if (o.risti) { const c = (z0 + z1) / 2, Z0 = z0 - l, Z1 = z1 + l, Y = y - l * h / ((z1 - z0) / 2); P.nel(m, [x0 - l, Y, Z1], [x1 + l, Y, Z1], [x1 + l, y + h, c], [x0 - l, y + h, c]); P.nel(m, [x1 + l, Y, Z0], [x0 - l, Y, Z0], [x0 - l, y + h, c], [x1 + l, y + h, c]); if (k) { P.kolm(k, [x1, y, z1], [x1, y, z0], [x1, y + h, c], [[0, 0], [(z1 - z0) / 4, 0], [(z1 - z0) / 8, h / 4]]); P.kolm(k, [x0, y, z0], [x0, y, z1], [x0, y + h, c], [[0, 0], [(z1 - z0) / 4, 0], [(z1 - z0) / 8, h / 4]]); } return; }
    const c = (x0 + x1) / 2, X0 = x0 - l, X1 = x1 + l, Y = y - l * h / ((x1 - x0) / 2);
    P.nel(m, [X1, Y, z1], [X1, Y, z0], [c, y + h, z0], [c, y + h, z1]); P.nel(m, [X0, Y, z0], [X0, Y, z1], [c, y + h, z1], [c, y + h, z0]);
    if (k) { P.kolm(k, [x0, y, z1], [x1, y, z1], [c, y + h, z1], [[0, 0], [(x1 - x0) / 4, 0], [(x1 - x0) / 8, h / 4]]); P.kolm(k, [x1, y, z0], [x0, y, z0], [c, y + h, z0], [[0, 0], [(x1 - x0) / 4, 0], [(x1 - x0) / 8, h / 4]]); }
    for (const [z, on, s] of [[z1, para?.[1], 1], [z0, para?.[0], -1]]) if (on) { const zz = z + s * .45; for (const q of [-1, 1]) { const a = [c + q * ((x1 - x0) / 2 + .25), y - .1, zz], b = [c, y + h + .35, zz], d = [c, y + h + .85, zz], e = [c + q * ((x1 - x0) / 2 + .25), y + .4, zz], f = q * s > 0 ? [b, a, e, d] : [a, b, d, e]; P.nel(on, ...f); const g = p => [p[0], p[1], zz - s * .5]; P.nel(on, g(f[1]), g(f[0]), g(f[3]), g(f[2])); P.nel(on, ...(q * s > 0 ? [e, g(e), g(d), d] : [d, g(d), g(e), e])); } }
  };
  const rist = (P, x, y, z, h, m = 0x3a3a40) => { P.kast(m, x - .07, y, z - .07, x + .07, y + h, z + .07); P.kast(m, x - h * .28, y + h * .6, z - .06, x + h * .28, y + h * .72, z + .06); };
  const koht = (x, z, a) => { const c = Math.cos(a), s = Math.sin(a), at = (lx, lz) => World.ground(x + lx * c + lz * s, z - lx * s + lz * c); return (lx, lz) => at(lx, lz) - at(0, 0); };
  const aste = (K, P, maa, x, z, a, w) => {
    const s = Math.sin(a), c = Math.cos(a), g = maa(x + s * 3, z + c * 3), y = Math.max(0, maa(x + s * .4, z + c * .4));
    const p = (i, d, yy) => [x + i * c + d * s, yy, z - i * s + d * c], L = Math.max(1.2, Math.min(5, Math.abs(y - g) * 2.5 + 1.2)), yy = (i, d) => d <= 1 ? y + .06 : y + (g - y) * Math.min(1, (d - 1) / L) + .06;
    P.nel(0xa8a298, p(-w / 2, 0, y + .06), p(-w / 2, 1, y + .06), p(w / 2, 1, y + .06), p(w / 2, 0, y + .06)); P.nel(0x989288, p(-w / 2, 1, y + .06), p(-w / 2, 1 + L, g + .04), p(w / 2, 1 + L, g + .04), p(w / 2, 1, y + .06));
    for (const q of [-1, 1]) { const A = p(q * w / 2, 0, y + .06), B = p(q * w / 2, 1, y + .06), D = p(q * w / 2, 1 + L, g + .04), E = p(q * w / 2, 0, Math.min(g, y) - .3); if (q > 0) { P.kolm(0x88827a, E, D, B); P.kolm(0x88827a, E, B, A); } else { P.kolm(0x88827a, E, B, D); P.kolm(0x88827a, E, A, B); } }
    const xs = [x + (-w / 2) * c, x + (w / 2) * c, x + (-w / 2) * c + (1 + L) * s, x + (w / 2) * c + (1 + L) * s], zs = [z + (w / 2) * s, z - (w / 2) * s, z + (w / 2) * s + (1 + L) * c, z - (w / 2) * s + (1 + L) * c];
    K.pind(Math.min(...xs), Math.min(...zs), Math.max(...xs), Math.max(...zs), (X, Z) => yy(0, (X - x) * s + (Z - z) * c));
    return y;
  };
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8), hiljem = (K, s, f) => K.G?.hiljem?.(s, f);
  const tegu = (K, id, x, z, label, fn, r = 1.5, y = 0) => K.tegu({ id, x, z, y, r, label, fn });
  const punkt = (K, id, p, txt) => { const o = K.o; if (!o[id]) { o[id] = 1; K.G.add(p, txt); } };
  const kuunal = (K, P, x, z, lines) => {
    P.kast(0x2c2c30, x - .05, 0, z - .05, x + .05, 1, z + .05); P.kast(0x2c2c30, x - .55, 1, z - .28, x + .55, 1.05, z + .28); for (let i = 0; i < 8; i++) P.toru(0xf4eede, x - .38 + (i % 4) * .25, 1.05, z - .12 + (i >> 2) * .24, .03, .03, .13 + (i % 3) * .04, 5); K.takista(x - .6, 0, z - .35, x + .6, 1.3, z + .35);
    const leek = new T.Mesh(new T.ConeGeometry(.04, .13, 5), new T.MeshBasicMaterial({ color: 0xffd060 })); leek.position.set(x - .13, 1.3, z - .12); leek.visible = !!K.o.leek; K.g.add(leek); K.lahti(leek); K.tick((dt, t) => { if (leek.visible) leek.scale.y = 1 + Math.sin(t * 5) * .1; });
    tegu(K, 'kuunal', x, z + .8, 'Süüta küünal', () => { leek.visible = true; K.o.leek = 1; heli(K, 'sammud'); K.G.say(K.G.P, K.pick(lines), 2.4); punkt(K, 'kp', 50, 'süütasid küünla'); });
  };
  const nooriist = (P, x, y, z, m = 0xd8b050) => { P.kast(m, x - .05, y, z - .05, x + .05, y + .8, z + .05); P.kast(m, x - .25, y + .45, z - .04, x + .25, y + .55, z + .04); };
  const tuled = (K, P, x, y, z, h) => { const m = 0xc9a03a; P.toru(0x8a6a2a, x, y + .7, z, .02, .02, h - y - .7, 4); P.toru(m, x, y, z, .07, .26, .45, 8); P.toru(m, x, y + .45, z, .26, .06, .35, 8); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2, X = x + Math.sin(a) * .75, Z = z + Math.cos(a) * .75; P.kast(m, Math.min(x, X) - .02, y + .42, Math.min(z, Z) - .02, Math.min(x, X) + .02 + Math.abs(X - x) * .02, y + .45, Math.min(z, Z) + .02); P.toru(m, X, y + .42, Z, .03, .1, .08, 6); P.toru(0xfff2c8, X, y + .5, Z, .035, .02, .28, 5); P.toru(m, (X + x) / 2, y + .43, (Z + z) / 2, .025, .025, .03, 4); } };
  const saal = (K, P, c) => {
    const { w, z0, z1, h } = c, SE = K.mat(c.sein, { emissive: new T.Color(c.sein).multiplyScalar(.2).getHex() }), RI = c.ribi ?? 0xc9bfa6, t = c.tiib, L = z1 - z0;
    const tk = (a, b, d, e, y0 = 0, y1 = 5) => K.takista(a, y0, b, d, y1, e), F = c.porand;
    K.pind(-w, z0, w, z1, 0); if (c.kivi) for (let x = -w; x < w - .1; x += 2) for (let z = z0; z < z1 - .1; z += 2) P.nel(MA, [x, 0, Math.min(z1, z + 2)], [Math.min(w, x + 2), 0, Math.min(z1, z + 2)], [Math.min(w, x + 2), 0, z], [x, 0, z], C.kivi); else for (let i = 0; i < 10; i++) P.nel(i % 2 ? F : F - 0x080806, [-w + i * w / 5, 0, z1], [-w + (i + 1) * w / 5, 0, z1], [-w + (i + 1) * w / 5, 0, z0], [-w + i * w / 5, 0, z0]);
    P.nel(c.vaip ?? 0x8f2e2c, [-.7, .012, z1 - .2], [.7, .012, z1 - .2], [.7, .012, z0 + 3], [-.7, .012, z0 + 3]);
    const kyl = s => { const X = s * w, osad = t && t.s == s ? [[z0, t.z0], [t.z1, z1]] : [[z0, z1]]; for (const [a, b] of osad) { if (s < 0) sein(P, SE, X, b, X, a, 0, h); else sein(P, SE, X, a, X, b, 0, h); tk(s < 0 ? X - .4 : X, a, s < 0 ? X : X + .4, b); } if (t && t.s == s) { if (s < 0) sein(P, SE, X, t.z1, X, t.z0, 3.6, h); else sein(P, SE, X, t.z0, X, t.z1, 3.6, h); } };
    kyl(-1); kyl(1); sein(P, SE, w, z1, -w, z1, 0, h); sein(P, SE, -w, z0, w, z0, 0, h); tk(-w - .4, z1, w + .4, z1 + .4); tk(-w - .4, z0 - .4, w + .4, z0);
    if (t) { const X = t.s * w, E = t.s * t.x; K.pind(Math.min(X, E), t.z0, Math.max(X, E), t.z1, 0); P.nel(F, [Math.min(X, E), 0, t.z1], [Math.max(X, E), 0, t.z1], [Math.max(X, E), 0, t.z0], [Math.min(X, E), 0, t.z0]); P.nel(SE, [Math.min(X, E), 3.6, t.z0], [Math.max(X, E), 3.6, t.z0], [Math.max(X, E), 3.6, t.z1], [Math.min(X, E), 3.6, t.z1]); if (t.s < 0) { sein(P, SE, E, t.z0, X, t.z0, 0, 3.6); sein(P, SE, X, t.z1, E, t.z1, 0, 3.6); sein(P, SE, E, t.z1, E, t.z0, 0, 3.6); } else { sein(P, SE, X, t.z0, E, t.z0, 0, 3.6); sein(P, SE, E, t.z1, X, t.z1, 0, 3.6); sein(P, SE, E, t.z0, E, t.z1, 0, 3.6); } tk(Math.min(X, E), t.z0 - .4, Math.max(X, E), t.z0, 0, 3.6); tk(Math.min(X, E), t.z1, Math.max(X, E), t.z1 + .4, 0, 3.6); tk(t.s < 0 ? E - .4 : E, t.z0, t.s < 0 ? E : E + .4, t.z1, 0, 3.6); pilt(P, E - t.s * .02, 0, (t.z0 + t.z1) / 2, -t.s * H2, 2, 3, C.uks); K.uks(E - t.s * .25, (t.z0 + t.z1) / 2, -t.s * H2, { to: null, label: 'Mine välja', w: 2 }); }
    else { kuju(P, MA, C.uks, 0, 0, z1, PI, 2.2, 3.3, .04, 1); K.uks(0, z1 - .25, PI, { to: null, label: 'Mine välja', w: 2.2 }); }
    for (const s of [-1, 1]) for (const z of c.aknad) { if (t && t.s == s && z > t.z0 - 1 && z < t.z1 + 1) continue; aken(P, s * (w - .01), c.rodu?.includes(s) ? 4.6 : 1.8, z, -s * H2, c.aw ?? 1.3, c.ah ?? (c.rodu?.includes(s) ? h - 5.2 : h - 3), { u: c.u }); if (c.rodu?.includes(s)) aken(P, s * (w - .01), .9, z, -s * H2, 1, 1.9, { u: C.aken, gooti: 0 }); }
    const rise = c.kaar ?? 2.6, V = 8, pv = i => { const q = PI - i / V * PI; return [Math.cos(q) * w, h + Math.pow(Math.sin(q), c.lagi == 'volv' ? .75 : 1) * rise]; };
    if (c.lagi == 'lame') { P.nel(MA, [-w, h, z0], [w, h, z0], [w, h, z1], [-w, h, z1], C.laud); for (let z = z0 + 2.2; z < z1 - 1; z += 3.2) P.kast(c.ribi ?? 0xe8e2d2, -w, h - .22, z - .12, w, h - .001, z + .12); }
    else {
      const n = Math.round(L / 4.4), d = L / n, m = c.lagi == 'puit';
      for (let i = 0; i < V; i++) { const [ax, ay] = pv(i), [bx, by] = pv(i + 1); for (let j = 0; j < n; j++) { const a = z0 + j * d, b = a + d; P.nel(m ? (c.lagiv ? K.mat(c.lagiv) : MA) : SE, [ax, ay, b], [ax, ay, a], [bx, by, a], [bx, by, b], m ? C.laud : undefined); } for (let j = 0; j <= n; j++) { const z = Math.max(z0 + .13, Math.min(z1 - .13, z0 + j * d)); P.nel(RI, [ax, ay - .17, z - .12], [ax, ay - .17, z + .12], [bx, by - .17, z + .12], [bx, by - .17, z - .12]); if (c.lagi == 'volv' && j < n) for (const [p, q] of [[z0 + j * d, z0 + j * d + d], [z0 + j * d + d, z0 + j * d]]) { const u = p + (q - p) * i / V, v = p + (q - p) * (i + 1) / V; P.nel(RI, [ax, ay - .12, u - .08], [ax, ay - .12, u + .08], [bx, by - .12, v + .08], [bx, by - .12, v - .08]); } } }
      for (const [z, s] of [[z0, 1], [z1, -1]]) for (let i = 0; i < V; i++) { const [ax, ay] = pv(i), [bx, by] = pv(i + 1), p = [0, h, z]; s > 0 ? P.kolm(SE, p, [bx, by, z], [ax, ay, z]) : P.kolm(SE, p, [ax, ay, z], [bx, by, z]); }
    }
    for (const x of c.sambad || []) for (const z of c.sz) { P.toru(SE, x, 0, z, .42, .42, h + rise * .55, 8, PI / 8); P.toru(RI, x, 0, z, .58, .48, .4, 8, PI / 8); P.toru(RI, x, h - .7, z, .44, .62, .5, 8, PI / 8); K.ring(x, z, .5, 0, 6); }
    const Y = 3.6, RC = c.rc ?? 0x9aa29a, rinn = (a, b, d, e) => { P.kast(RC, a, Y - .35, b, d, Y + .8, e); P.kast(0x5a4430, a - .04, Y + .8, b - .04, d + .04, Y + .9, e + .04); };
    for (const s of c.rodu || []) { const x0 = s < 0 ? -w : w - 2.4, x1 = s < 0 ? -w + 2.4 : w, X = s < 0 ? x1 : x0, a = z0 + 8, b = z1 - 4.4; if (t && t.s == s) continue; rinn(Math.min(X, X + s * .14), a, Math.max(X, X + s * .14), b); P.kast(RC, x0, Y - .35, a, x1, Y - .2, b); for (let z = a + .2; z < b; z += 3.1) { P.toru(RC, X + s * .1, 0, z, .12, .12, Y - .3, 7); K.ring(X + s * .1, z, .16, 0, 3); for (const q of [.55, 1.55, 2.5]) P.kast(0x6a726a, X - s * .02 - .02, Y - .05, z + q - .35, X - s * .02 + .02, Y + .6, z + q + .35); } }
    if (c.orel) { const a = z1 - 3.4; rinn(-w, a, w, a + .14); P.kast(RC, -w, Y - .35, a, w, Y - .2, z1); for (const s of [-1, 1]) { P.toru(RC, s * (w - 2.6), 0, a + .1, .14, .14, Y - .3, 7); K.ring(s * (w - 2.6), a + .1, .18, 0, 3); } const oc = c.orelc ?? 0xe8e2d0; P.kast(oc, -2.6, Y - .2, z1 - 1.1, 2.6, Y + 1, z1 - .1); for (const [cx, W, H, N] of [[0, 1.6, 2.6, 7], [-1.7, 1.3, 2, 6], [1.7, 1.3, 2, 6]]) { for (let i = 0; i < N; i++) { const q = i / (N - 1) - .5, x = cx + q * (W - .2); P.toru(0xc4ccd2, x, Y + 1, z1 - .65, .08, .08, H * (1 - Math.abs(q) * .5), 6); } P.kast(oc, cx - W / 2 - .1, Y + 1, z1 - .6, cx - W / 2 + .02, Y + H + 1.1, z1 - .4); P.kast(oc, cx + W / 2 - .02, Y + 1, z1 - .6, cx + W / 2 + .1, Y + H + 1.1, z1 - .4); P.kast(0xc9a03a, cx - W / 2 - .15, Y + H + 1.1, z1 - .85, cx + W / 2 + .15, Y + H + 1.3, z1 - .35); } }
    const lai = c.lai ?? (w - (c.rodu ? 2.6 : 1) - 1), pk = []; for (let z = z0 + 8.2; z < z1 - 5; z += c.samm ?? 1.9) for (const s of [-1, 1]) if (!(t && t.s == s && z > t.z0 - .8 && z < t.z1 + .8)) pk.push([s * (1 + lai / 2), z, PI]);
    K.kobar('kirikupink', pk, { w: lai, col: c.pink });
    for (let i = 0; i < pk.length; i += 3) K.iste(Math.sign(pk[i][0]) * 1.5, pk[i][1], PI, { h: .45 });
    P.kast(c.aste ?? 0xc9c2b2, -w + 1.4, 0, z0, w - 1.4, .2, z0 + 3); K.pind(-w + 1.4, z0, w - 1.4, z0 + 3, .2);
    P.kast(0xf4f1e8, -1.2, .2, z0 + .9, 1.2, 1.2, z0 + 1.7); P.kast(0x7a2430, -.45, .4, z0 + 1.68, .45, 1.21, z0 + 1.73); tk(-1.3, z0, 1.3, z0 + 1.8, 0, 2);
    for (const s of [-1, 1]) { for (const x of [2, 2.6, 3.2]) P.toru(0xe8e2d0, s * x, .2, z0 + 2.6, .06, .05, .75, 6); P.kast(0x5a4430, Math.min(s * 1.7, s * 3.5), .95, z0 + 2.52, Math.max(s * 1.7, s * 3.5), 1.05, z0 + 2.68); tk(Math.min(s * 1.7, s * 3.5), z0 + 2.5, Math.max(s * 1.7, s * 3.5), z0 + 2.7, 0, 1.3); P.toru(0xc9a03a, s * .85, 1.2, z0 + 1.2, .08, .04, .3, 6); P.toru(0xffe9a0, s * .85, 1.5, z0 + 1.2, .045, 0, .16, 5); }
    const A = c.altar; P.kast(A, -1.5, .2, z0, 1.5, 2.2, z0 + .25); pilt(P, 0, 2.2, z0 + .15, 0, 2, 3, C.maal); for (const s of [-1, 1]) { P.kast(A, Math.min(s, s * 1.3), 2.1, z0, Math.max(s, s * 1.3), 5.4, z0 + .3); P.toru(A, s * 1.6, .2, z0 + .25, .16, .14, 5.2, 8); P.toru(c.kuld ?? 0xc9a03a, s * 1.6, 5.4, z0 + .25, .2, 0, 1.1, 6); } P.kast(A, -1.75, 5.2, z0, 1.75, 5.5, z0 + .35); P.kolm(A, [-1.5, 5.5, z0 + .2], [1.5, 5.5, z0 + .2], [0, Math.min(h + rise - .9, 7.6), z0 + .2]); nooriist(P, 0, Math.min(h + rise - 1.1, 7.3), z0 + .25);
    { const s = c.ks ?? -1, x = s * (w - 2.2), z = z0 + 5, k = c.kantsel; P.toru(k, x, 0, z, .3, .22, 1.5, 7); P.toru(k, x, 1.3, z, .3, .85, .5, 8, PI / 8); P.toru(k, x, 1.8, z, .85, .85, .9, 8, PI / 8); P.toru(0xc9a03a, x, 2.7, z, .93, .93, .08, 8, PI / 8); P.kast(k, x + s * .7, 1.8, z - .3, x + s * .85, 4, z + .3); P.toru(k, x, 4, z, 1, 1, .2, 8, PI / 8); P.toru(k, x, 4.2, z, .8, .05, .9, 8, PI / 8); K.ring(x, z, .9, 0, 4); }
    pilt(P, (c.ks ?? -1) * -(w - .02), 1.9, z0 + 4, (c.ks ?? -1) * H2, .7, 1.05, C.tahvel);
    for (const z of c.tuled || [z0 + 9, z1 - 7]) tuled(K, P, 0, Math.min(h - .6, 4.6), z, h + rise - .2);
    K.valgus(0, h - .5, (z0 + z1) / 2, 0xfff0d4, 11, Math.max(26, L)); K.valgus(0, h - 1.5, z0 + 4, 0xffe6bc, 7, 14); K.valgus(0, 3, z1 - 4, 0xffdca8, 3, 9);
  };
  const oo = K => { let d0 = -1; K.tick(() => { const d = World.paevas ?? 1; if (Math.abs(d - d0) > .01) { d0 = d; if (!K.G?.P?.f && MA) MA.emissiveIntensity = .04 + (1 - d) * .7; } }); };
  const laul = (K, kes, lines) => { K.G?.fx?.('choir'); K.G.say(K.G.P, 'LAA LAA LAAAA', 2.2); hiljem(K, 2.2, () => K.G.say(kes, K.pick(lines), 2.4)); };
  const karp = (K, P, x, z, lines) => { P.kast(0x4a2a1a, x - .22, 0, z - .2, x + .22, 1.05, z + .2); P.kast(0xc9a03a, x - .12, 1.05, z - .08, x + .12, 1.07, z + .08); K.takista(x - .25, 0, z - .25, x + .25, 1.2, z + .25); tegu(K, 'karp', x, z - .7, 'Pane euro karpi', () => { if (!K.G.maksa?.(1)) return K.G.say(K.G.P, 'tasku on tühi', 2); heli(K, 'klirin'); K.G.say(K.G.P, K.pick(lines), 2); punkt(K, 'eu', 80, 'toetasid kirikut'); }, 1.2); };
  const orel = (K, x, z, y, kes, lines) => tegu(K, 'orel', x, z, 'Palu orelilugu', () => { for (const s of [0, 1.4, 2.8]) hiljem(K, s, () => heli(K, 'orel')); hiljem(K, 3.4, () => K.G.say(kes, K.pick(lines), 2.4)); punkt(K, 'or', 120, 'kuulasid orelit'); }, 1.6, y);
  const kell = (K, x, z, teade, p) => { const koos = new T.Group(), osa = (geo, c, y) => koos.add(K.mesh(geo, K.mat(c), 0, y, 0)); osa(new T.CylinderGeometry(.03, .03, 3, 5), 0xc8b184, 2.6); osa(new T.CylinderGeometry(.07, .07, .45, 8), 0xa03c32, 1.3); koos.position.set(x, 0, z); K.g.add(koos); K.lahti(koos); let v = 0; K.tick((dt, t) => { v = Math.max(0, v - dt); koos.position.y = v ? Math.abs(Math.sin(t * 3.4)) * -.4 : 0; }); tegu(K, 'kell', x, z, 'Tõmba kellanööri', () => { const n = K.o.kell = (K.o.kell || 0) + 1; v = 4; for (let i = 0; i < 3; i++) hiljem(K, i * 1.1, () => heli(K, 'kell')); K.G.toast(teade[(n - 1) % teade.length], n == 1 ? 'huge' : ''); punkt(K, 'kl', p, 'lõid kirikukella'); }, 1.3); };
  const tahvlikuju = (o, A, opts) => { const M = A.mat; A.mesh(new T.BoxGeometry(.1, 1.5, .1), M(0x5a3a26), -.55, .75, 0); A.mesh(new T.BoxGeometry(.1, 1.5, .1), M(0x5a3a26), .55, .75, 0); A.mesh(new T.BoxGeometry(1.3, .8, .08), M(0xe8e2cc), 0, 1.15, 0); for (let i = 0; i < 5; i++) A.mesh(new T.BoxGeometry(i ? 1.05 - (i % 3) * .2 : .7, .05, .02), M(0x4a4438), 0, 1.45 - i * .14, .05); A.mesh(new T.BoxGeometry(1.45, .08, .3), M(0x9a4434), 0, 1.66, 0); };
  Asi({ tartu_infotahvel: { w: 1.4, d: .3, h: 1.7, teeb: tahvlikuju } });
  window.TartuKirik = { Pliiats, C, pildid, krohv, plekk, kuju, aken, pilt, sein, kere, katus, rist, koht, aste, heli, hiljem, tegu, punkt, kuunal, tuled, saal, oo, laul, karp, orel, kell, MA: () => MA };
}
