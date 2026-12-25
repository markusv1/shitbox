// Hiiu churches and the wool mill: the shared pen (quads wound by the side they are seen from), walls with pointed openings, roofs, a sitting gaze, and hush by the Pühalepa graves.
{
  const T = THREE, PI = Math.PI;
  const pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, n, u = [[0, 0], [1, 0], [1, 1]]) => {
      if (n) { const p = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], q = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]; if ((p[1] * q[2] - p[2] * q[1]) * n[0] + (p[2] * q[0] - p[0] * q[2]) * n[1] + (p[0] * q[1] - p[1] * q[0]) * n[2] < 0) { [b, c] = [c, b]; u = [u[0], u[2], u[1]]; } }
      m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]);
    };
    const nel = (m, a, b, c, d, n, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, n, [u[0], u[1], u[2]]); kolm(m, a, c, d, n, [u[0], u[2], u[3]]); };
    const kast = (m, x0, y0, z0, x1, y1, z1) => { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], [0, 0, 1]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [0, 0, -1]); nel(m, [x1, y0, z0], [x1, y0, z1], [x1, y1, z1], [x1, y1, z0], [1, 0, 0]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], [-1, 0, 0]); nel(m, [x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1], [0, 1, 0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [0, -1, 0]); };
    const toru = (m, x, y, z, r0, r1, h, n = 8, a0 = 0) => { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2, o = [Math.sin((a + b) / 2), .3, Math.cos((a + b) / 2)], q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h), o); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z], [0, 1, 0]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z], o); } };
    return { kolm, nel, kast, toru, lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } B.clear(); } };
  };
  // a wall along x (axis 'x', at z = k) or along z (axis 'z', at x = k) from u0 to u1, t thick.
  // h: height or [[u, y], ...]; aken: [[middle, width, sill, spring, rise]], sill 0 is a doorway.
  // m: material of the + side, m2 of the - side, serv of the cuts; kylg: 1 only the + side, -1 only the - side; tahke: collisions
  const sein = (K, P, axis, k, u0, u1, h, { t = .9, m, m2 = m, serv = m, aken = [], y0 = 0, kylg = 0, tahke = 1, samm = 3 } = {}) => {
    const H = typeof h == 'number' ? () => h : u => { let i = 0; while (i < h.length - 2 && u > h[i + 1][0]) i++; const [a, ay] = h[i], [b, by] = h[i + 1]; return ay + (by - ay) * Math.max(0, Math.min(1, (u - a) / (b - a || 1))); };
    const p = (u, y, o) => axis == 'x' ? [u, y, k + o] : [k + o, y, u], N = s => axis == 'x' ? [0, 0, s] : [s, 0, 0], U = s => axis == 'x' ? [s, 0, 0] : [0, 0, s];
    const top = (a, u) => { const q = Math.min(1, Math.abs(u - a[0]) * 2 / a[1]); return a[3] + (a[4] || 0) * (1 - Math.pow(q, 1.6)); };
    const L = new Set([u0, u1]); for (let u = u0 + samm; u < u1; u += samm) L.add(u); if (typeof h != 'number') for (const [u] of h) if (u > u0 && u < u1) L.add(u);
    for (const a of aken) for (let i = 0; i <= 8; i++) L.add(a[0] - a[1] / 2 + a[1] * i / 8);
    const l = [...L].sort((a, b) => a - b), side = o => o > 0 ? m : m2, uv = (u, y) => [u / 4, y / 4];
    for (let i = 0; i + 1 < l.length; i++) {
      const a = l[i], b = l[i + 1]; if (b - a < .002) continue; const c = (a + b) / 2;
      const hs = aken.filter(q => Math.abs(c - q[0]) < q[1] / 2).sort((p, q) => p[2] - q[2]);
      let lo = [y0, y0]; const tk = [];
      for (const q of hs) { tk.push([lo, [Math.max(y0, q[2]), Math.max(y0, q[2])]]); lo = [top(q, a), top(q, b)]; }
      tk.push([lo, [H(a), H(b)]]);
      for (const [[ya, yb], [za, zb]] of tk) {
        if (za - ya < .01 && zb - yb < .01) continue;
        for (const s of [1, -1]) if (!kylg || s == kylg) P.nel(side(s), p(a, ya, s * t / 2), p(b, yb, s * t / 2), p(b, Math.max(yb, zb), s * t / 2), p(a, Math.max(ya, za), s * t / 2), N(s), [uv(a, ya), uv(b, yb), uv(b, zb), uv(a, za)]);
        P.nel(serv, p(a, za, -t / 2), p(b, zb, -t / 2), p(b, zb, t / 2), p(a, za, t / 2), [0, 1, 0]);
        if (ya > y0 + .01 || yb > y0 + .01) P.nel(serv, p(a, ya, -t / 2), p(b, yb, -t / 2), p(b, yb, t / 2), p(a, ya, t / 2), [0, -1, 0]);
      }
    }
    for (const a of aken) for (const s of [-1, 1]) { const u = a[0] + s * a[1] / 2; P.nel(serv, p(u, Math.max(y0, a[2]), -t / 2), p(u, Math.max(y0, a[2]), t / 2), p(u, a[3], t / 2), p(u, a[3], -t / 2), U(-s)); }
    for (const [u, s] of [[u0, -1], [u1, 1]]) P.nel(serv, p(u, y0, -t / 2), p(u, y0, t / 2), p(u, H(u), t / 2), p(u, H(u), -t / 2), U(s));
    if (tahke) { let q = u0; const tk = (a, b) => { if (b - a < .05) return; axis == 'x' ? K.takista(a, y0 - 1, k - t / 2, b, y0 + 3, k + t / 2) : K.takista(k - t / 2, y0 - 1, a, k + t / 2, y0 + 3, b); }; for (const a of aken.filter(a => a[2] < .3).sort((p, q) => p[0] - q[0])) { tk(q, a[0] - a[1] / 2); q = a[0] + a[1] / 2; } tk(q, u1); }
  };
  // a flat pointed shape on a wall that looks at a (0 = +z), standing d out of it
  const kaar = (P, m, x, y, z, a, w, h, d = .05, rise = w * .7) => {
    const c = Math.cos(a), s = Math.sin(a), l = [[-w / 2, 0], [w / 2, 0]], hs = h - rise; for (let i = 0; i <= 8; i++) { const q = 1 - i / 4; l.push([q * w / 2, hs + rise * (1 - Math.pow(Math.abs(q), 1.6))]); }
    const p = ([i, j]) => [x + i * c + d * s, y + j, z - i * s + d * c], n = [s, 0, c];
    for (let i = 0; i < l.length; i++) P.kolm(m, p([0, h * .4]), p(l[i]), p(l[(i + 1) % l.length]), n);
  };
  // a tall window: surround, glass, lead bars
  const aken = (P, x, y, z, a, w, h, serv = 0xc8c0ac, klaas = 0x34465a) => { const c = Math.cos(a), s = Math.sin(a); kaar(P, serv, x, y - .14, z, a, w + .36, h + .34, .03); kaar(P, klaas, x, y, z, a, w, h, .06); for (const [i, j, W, Hh] of [[0, 0, .07, h - .1], [-w / 4, 0, .04, h - w * .55], [w / 4, 0, .04, h - w * .55], [0, h * .3, w, .06], [0, h * .6, w, .06]]) { const q = (u, v) => [x + (i + u) * c + .09 * s, y + j + v, z - (i + u) * s + .09 * c]; P.nel(0xd8d4c8, q(-W / 2, 0), q(W / 2, 0), q(W / 2, Hh), q(-W / 2, Hh), [s, 0, c]); } };
  // a saddle roof over a rectangle, ridge along its longer side, with the two gable ends
  const katus = (P, x0, z0, x1, z1, ye, yr, m, ots, o = .35) => {
    if (x1 - x0 >= z1 - z0) { const c = (z0 + z1) / 2; for (const [z, s] of [[z0 - o, -1], [z1 + o, 1]]) P.nel(m, [x0 - o / 3, ye - .15, z], [x1 + o / 3, ye - .15, z], [x1 + o / 3, yr, c], [x0 - o / 3, yr, c], [0, 1, s * .5]); if (ots) for (const [x, s] of [[x0, -1], [x1, 1]]) P.kolm(ots, [x, ye, z0], [x, ye, z1], [x, yr - .1, c], [s, 0, 0]); }
    else { const c = (x0 + x1) / 2; for (const [x, s] of [[x0 - o, -1], [x1 + o, 1]]) P.nel(m, [x, ye - .15, z0 - o / 3], [x, ye - .15, z1 + o / 3], [c, yr, z1 + o / 3], [c, yr, z0 - o / 3], [s * .5, 1, 0]); if (ots) for (const [z, s] of [[z0, -1], [z1, 1]]) P.kolm(ots, [x0, ye, z], [x1, ye, z], [c, yr - .1, z], [0, 0, s]); }
  };
  // limestone rubble, or plaster with stones showing through
  const kivi = (K, valge) => { let s = 11; const r = () => (s = s * 16807 % 2147483647) / 2147483647; const m = K.tex(256, 256, g => {
    g.fillStyle = valge ? '#e9e5da' : '#a39a86'; g.fillRect(0, 0, 256, 256);
    if (valge) for (let i = 0; i < 260; i++) { g.fillStyle = r() < .5 ? 'rgba(150,140,118,.13)' : 'rgba(255,255,255,.25)'; g.fillRect(r() * 250, r() * 250, 3 + r() * 14, 2 + r() * 7); }
    else for (let j = 0; j < 20; j++) { let x = -r() * 20; while (x < 256) { const w = 12 + r() * 30, v = r(), c = v < .15 ? [176, 158, 130] : v < .5 ? [188, 180, 160] : v < .93 ? [205, 198, 178] : [230, 226, 214], q = r() * 18 - 9; g.fillStyle = `rgb(${c.map(k => k + q | 0).join()})`; g.fillRect(x, j * 12.8 + .8, w - 1.6, 11 + r() * 1.2); if (x + w > 256) g.fillRect(x - 256, j * 12.8 + .8, w - 1.6, 11); x += w; } }
  }); m.map.wrapS = m.map.wrapT = T.RepeatWrapping; return m; };
  // sit and look up (or out): the camera stays behind the head and tilts; a button gets one up
  const vaata = (K, x, z, a, { y = 0, h = .45, yles = .9, kaua = 30 } = {}) => {
    const G = K.G, P = G.P; if (P.sc) return; const c = G.koht(K, x, z, a, y), Y = c.y, q = P.sc = { x: c.x, y: Y + h, z: c.z, face: c.face, out: [c.x, Y, c.z, c.face], pose: (m, t) => G.sit?.(m, t) };
    let t0; q.vaade = (cam, dt, t) => { t0 ??= t; const d = Math.min(1, (t - t0) / 4), s = Math.sin(c.face), co = Math.cos(c.face), w = Math.sin(t * .13) * .5 * d; cam.position.set(c.x - s * 1.5 + co * .5, Y + 1.7 - d * .3, c.z - co * 1.5 - s * .5); cam.lookAt(c.x + Math.sin(c.face + w) * 6, Y + 1.2 + yles * 6 * d, c.z + Math.cos(c.face + w) * 6); };
    q.lopp = () => { if (P.sc !== q) return; P.sc = null; P.p.set(c.x, Y + .05, c.z); }; G.hiljem(kaua, q.lopp); return q;
  };
  window.LAAS_K = { pliiats, sein, kaar, aken, katus, kivi, vaata };
  // by the burial chapel and the graves of Pühalepa: no small talk, no gags
  Osa(G => { let oma = false; const lase = () => { if (oma) { G.varu.vait = G.varu.rahu = false; oma = false; } }; return { id: 'laas_kirikud', start() { oma = false; }, cont() { lase(); }, tick() { const d = G.P.f || G.W.ilm ? 1e9 : Math.hypot(G.P.p.x + 102238, G.P.p.z - 61550); if (d < 16 && !G.varu.vait && !G.varu.rahu) { G.varu.vait = 'laas_kirikud'; G.varu.rahu = true; oma = true; } else if (d > 20) lase(); } }; });
}
