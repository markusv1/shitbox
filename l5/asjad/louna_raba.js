// Bog trails of south Estonia: what the handmade ones share, a boardwalk along a mapped line, a climbable lookout tower with stair flights, stunted bog pines and things to do.
{
  const T = THREE;
  Asi({ louna_pink: { w: 1.8, d: .44, h: .48, iste: [[0, 0, 0, .48]], teeb(o, A) { A.mesh(new T.BoxGeometry(1.8, .08, .44), A.mat(0x9a8466), 0, .44, 0); for (const x of [-.65, .65]) A.mesh(new T.BoxGeometry(.14, .6, .32), A.mat(0x43362a), x, .1, 0); } } });
  window.LounaRaba = K => {
    const M = c => K.mat(c);
    const box = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, M(c), s);
    const pane = (geo, c, x, y, z, rx = 0, ry = 0, rz = 0) => { const m = K.mesh(geo, M(c), x, y, z); m.rotation.set(rx, ry, rz, 'YXZ'); return m; };
    const maa = (x, z) => { const W = K.G?.W; return W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0; };
    const vork = (P, c) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(P.length / 3 * 2), 2)); g.computeVertexNormals(); return K.mesh(g, M(c)); };
    const rada = (pts, w = .75, g = maa) => {
      const S = [0]; for (let i = 1; i < pts.length; i++) S.push(S[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
      const L = S[S.length - 1], N = Math.ceil(L / 4), koht = s => { let i = 1; while (i < pts.length - 1 && S[i] < s) i++; const u = (s - S[i - 1]) / (S[i] - S[i - 1] || 1), [a, b] = [pts[i - 1], pts[i]]; return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]; };
      const Q = [...Array(N + 1)].map((_, i) => koht(L * i / N)), h = Q.map(q => Math.max(...[-w, 0, w].flatMap(a => [g(q[0] + a, q[1]), g(q[0], q[1] + a)]))), H = h.map((v, i) => Math.max(v, ((h[i - 1] ?? v) + v * 2 + (h[i + 1] ?? v)) / 4) + .2);
      const P = [[], []], nel = (j, a, b, c, d) => P[j].push(...a, ...b, ...c, ...a, ...c, ...d);
      for (let i = 0; i < N; i++) {
        const [a, b] = [Q[i], Q[i + 1]], len = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / len, uz = (b[1] - a[1]) / len, q = (s, v, dy = 0) => [a[0] + ux * s - uz * v, H[i] + (H[i + 1] - H[i]) * s / len + dy, a[1] + uz * s + ux * v];
        for (const [j, v0, v1] of [[0, -w, -.04], [1, .04, w]]) { nel(j, q(0, v0), q(0, v1), q(len - .06, v1), q(len - .06, v0)); nel(j, q(0, v0, -.1), q(len, v0, -.1), q(len, v0), q(0, v0)); nel(j, q(len, v1, -.1), q(0, v1, -.1), q(0, v1), q(len, v1)); }
        const m = q(len / 2, 0); K.kastR(m[0], m[2], Math.atan2(ux, uz), w, .12, m[1] - .45, m[1] - .09, M(0x43362a), false);
        K.pind(Math.min(a[0], b[0]) - 1, Math.min(a[1], b[1]) - 1, Math.max(a[0], b[0]) + 1, Math.max(a[1], b[1]) + 1, (px, pz) => { const s = (px - a[0]) * ux + (pz - a[1]) * uz, v = (pz - a[1]) * ux - (px - a[0]) * uz; return s < -.4 || s > len + .4 || Math.abs(v) > w + .1 ? -1e9 : H[i] + (H[i + 1] - H[i]) * Math.max(0, Math.min(1, s / len)); });
      }
      vork(P[0], 0x9a8466); vork(P[1], 0x8a7458);
      const at = s => { const u = Math.max(0, Math.min(N - 1e-4, s / L * N)), i = u | 0, [x, z] = koht(s); return [x, z, H[i] + (H[i + 1] - H[i]) * (u - i)]; };
      return { L, at, ligi: (x, z, d) => Q.some(q => Math.hypot(q[0] - x, q[1] - z) < d) };
    };
    const torn = (x, z, H, n, { post, aste, rist, far }) => {
      const h = H / n, b = Math.max(...[-3.3, 0, 3.3].flatMap(a => [-2, 0, 2].map(c => maa(x + a, z + c)))) + .15, ala = Math.min(...[-3.3, 0, 3.3].flatMap(a => [-2, 2].map(c => maa(x + a, z + c)))) - b;
      const k = (x0, y0, z0, x1, y1, z1, c) => box(x + x0, b + y0, z + z0, x + x1, b + y1, z + z1, c), ylal = H + (far ? 3.2 : 2.6);
      for (const px of [-3.45, 3.3]) for (const pz of [-2.15, 2]) k(px, ala - .5, pz, px + .15, ylal, pz + .15, post);
      for (let i = 0; i < n; i++) { const y = h * i; for (const pz of [-2.1, 2.1]) for (const s of [1, -1]) pane(new T.BoxGeometry(Math.hypot(6.6, h), .07, .07), rist, x, b + y + h / 2, z + pz, 0, 0, s * Math.atan2(h, 6.6)); for (const px of [-3.38, 3.38]) pane(new T.BoxGeometry(.07, .07, Math.hypot(4, h)), rist, x + px, b + y + h / 2, z, (i % 2 ? 1 : -1) * Math.atan2(h, 4)); }
      if (far) { k(-3.5, H - .14, -2.2, 3.5, H, 2.2, aste); k(-3.7, ylal, -2.4, 3.7, ylal + .15, 2.4, rist); return { b }; }
      for (let i = 0; i < n; i++) {
        const y0 = h * i, s = i % 2 ? -1 : 1, z0 = i % 2 ? .1 : -1.95, z1 = i % 2 ? 1.95 : -.1, m = Math.ceil(h / .24);
        K.pind(x - 2.05, z + z0 - .1, x + 2.05, z + z1 + .1, px => b + y0 + h * Math.max(0, Math.min(1, s * (px - x) / 4 + .5)));
        for (let j = 0; j < m; j++) { const u = (j + .5) / m, px = s * (u * 4 - 2); k(px - .13, y0 + h * u - .06, z0, px + .13, y0 + h * u, z1, aste); }
        for (const q of [z0 + .03, z1 - .03]) for (const [o, w] of [[-.12, .16], [1, .07]]) pane(new T.BoxGeometry(Math.hypot(4, h), w, .06), post, x, b + y0 + h / 2 + o, z + q, 0, 0, s * Math.atan2(h, 4));
        const y = y0 + h, [x0, x1] = s > 0 ? [2, 3.3] : [-3.3, -2];
        K.pind(x + x0, z - 2, x + x1, z + 2, b + y); k(x0, y - .12, -2, x1, y, 2, aste);
        if (i < n - 1) { for (const dy of [1, .55]) k(s > 0 ? 3.28 : -3.34, y + dy, -2, s > 0 ? 3.34 : -3.28, y + dy + .06, 2, post); }
      }
      const teine = n % 2 ? [-3.3, -2] : [2, 3.3]; K.pind(x + teine[0], z - 2, x + teine[1], z + 2, b + H); k(teine[0], H - .12, -2, teine[1], H, 2, aste);
      const vz = n % 2 ? [.05, 2] : [-2, -.05]; K.pind(x - 2.05, z + vz[0] - .1, x + 2.05, z + vz[1], b + H); k(-2, H - .12, vz[0], 2, H, vz[1], aste);
      for (const dy of [1.05, .55]) { for (const px of [-3.36, 3.3]) k(px, H + dy, -2, px + .06, H + dy + .07, 2, post); for (const pz of [-2.08, 2.02]) k(-3.3, H + dy, pz, 3.3, H + dy + .07, pz + .06, post); k(-2, H + dy, -.04, 2, H + dy + .07, .04, post); }
      const sein = (x0, z0, x1, z1, y0 = 0) => K.takista(x + x0, b + y0, z + z0, x + x1, b + H + 1.1, z + z1);
      sein(-3.45, -2.15, 3.45, -2); sein(-3.45, 2, 3.45, 2.15); sein(3.3, -2, 3.45, 2); sein(-3.45, 0, -3.3, 2); sein(-3.45, -2, -3.3, 0, 2.3); sein(-2, -.06, 2, .06);
      const l = Math.max(1.6, (b - maa(x - 5, z - 1)) * 1.8);
      const y0 = maa(x - 3.3 - l, z - 1); K.pind(x - 3.3 - l, z - 1.95, x - 3.2, z - .1, px => y0 + (b - y0) * Math.max(0, Math.min(1, (px - (x - 3.3 - l)) / l)));
      pane(new T.BoxGeometry(Math.hypot(l, b - y0), .1, 1.8), aste, x - 3.3 - l / 2, (y0 + b) / 2 - .06, z - 1.03, 0, 0, Math.atan2(b - y0, l));
      return { b, h };
    };
    const manni = (n, x0, z0, x1, z1, vaba, k = 1, g = maa) => { for (let i = 0, m = 0; i < n * 5 && m < n; i++) { const px = x0 + K.rnd() * (x1 - x0), pz = z0 + K.rnd() * (z1 - z0), r = K.rnd(), q = K.rnd(); if (!vaba(px, pz)) continue; m++; const y = g(px, pz), h = (.8 + r * r * 3.2) * k; if (q < .65) { pane(new T.CylinderGeometry(.04, .07, h * .6, 4), 0x7a5a40, px, y + h * .3 - .1, pz); pane(new T.ConeGeometry(h * .2, h * .65, 5), 0x4a5a32, px, y + h * .72, pz, 0, r * 6); } else pane(new T.SphereGeometry(.35 + r * .3, 5, 3).scale(1, .5, 1), q < .85 ? 0x8a7a3a : 0x6a4a3a, px, y + .05, pz); } };
    const tee = (id, x, z, y, label, lines, p, tegi, fx, r = 1.4) => K.tegu({ id, x, z, y, r, label, fn: () => { const g = K.G, o = K.o, n = o[id] = (o[id] || 0) + 1; fx?.(g, n); g.say(g.P, lines[(n - 1) % lines.length], 2.6); if (n == 1) g.add(p, tegi); } });
    const silt = (x, z, y, read, a = 0, bg = '#2e5a3a') => { const c = Math.cos(a), s = Math.sin(a); for (const q of [-.7, .7]) box(x + c * q - .05, y - .4, z - s * q - .05, x + c * q + .05, y + 1.2, z - s * q + .05, 0x43362a); const m = K.silt(read, 1.7, .75, { bg, fg: '#efe9d4' }); m.position.set(x + s * .07, y + 1.3, z + c * .07); m.rotation.y = a; K.g.add(m); };
    const pink = (x, z, y, a = 0) => K.asi('louna_pink', x, z, a, { y });
    const joo = (g, k) => { g.fx?.('gulp'); if (g.S) g.S.drunk = Math.max(0, Math.min(100, (g.S.drunk || 0) + k)); };
    return { T, M, box, pane, maa, vork, rada, torn, manni, tee, silt, pink, joo };
  };
}
