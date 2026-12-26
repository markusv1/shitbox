// Ida-Viru smaller places: the stone lion of a manor door, and the pen they are built with (window.IDASK): flat shapes by material, house walls on an outline, hip roofs, rooms
{
  const T = THREE, PI = Math.PI;
  const Pliiats = (K, g) => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = []); q.push(...a, ...b, ...c); };
    const nel = (m, a, b, c, d) => { kolm(m, a, b, c); kolm(m, a, c, d); };
    const kast = (m, x0, y0, z0, x1, y1, z1) => { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); };
    const toru = (m, x, y, z, r0, r1, h, n = 8, a0 = 0) => { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } };
    const lapp = (m, x, y, z, a, w, h, d = .04) => { const c = Math.cos(a), s = Math.sin(a), p = (i, j) => [x + i * c + d * s, y + j, z - i * s + d * c]; nel(m, p(-w / 2, 0), p(w / 2, 0), p(w / 2, h), p(-w / 2, h)); };
    const kaar = (m, x, y, z, a, w, h, d = .05) => { const c = Math.cos(a), s = Math.sin(a), p = ([i, j]) => [x + i * c + d * s, y + j, z - i * s + d * c], l = [[-w / 2, 0], [w / 2, 0]]; for (let i = 0; i <= 8; i++) l.push([Math.cos(i / 8 * PI) * w / 2, h - w / 2 + Math.sin(i / 8 * PI) * w / 2]); for (let i = 0; i < l.length; i++) kolm(m, p([0, h * .45]), p(l[i]), p(l[(i + 1) % l.length])); };
    const sibul = (m, x, y, z, r) => { toru(m, x, y, z, r * .6, r, r * .5, 10); toru(m, x, y + r * .5, z, r, r * .85, r * .5, 10); toru(m, x, y + r, z, r * .85, r * .35, r * .6, 10); toru(m, x, y + r * 1.6, z, r * .35, .04, r * .7, 10); };
    const kelp = (m, x0, x1, z0, z1, y, h) => { const w = x1 - x0, d = z1 - z0; if (w >= d) { const a = [x0 + d / 2, y + h, (z0 + z1) / 2], b = [x1 - d / 2, y + h, (z0 + z1) / 2]; nel(m, [x0, y, z1], [x1, y, z1], b, a); nel(m, [x1, y, z0], [x0, y, z0], a, b); kolm(m, [x1, y, z1], [x1, y, z0], b); kolm(m, [x0, y, z0], [x0, y, z1], a); } else { const a = [(x0 + x1) / 2, y + h, z0 + w / 2], b = [(x0 + x1) / 2, y + h, z1 - w / 2]; nel(m, [x1, y, z1], [x1, y, z0], a, b); nel(m, [x0, y, z0], [x0, y, z1], b, a); kolm(m, [x0, y, z1], [x1, y, z1], b); kolm(m, [x1, y, z0], [x0, y, z0], a); } };
    const lopp = () => { for (const [m, q] of B) { const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(q, 3)); geo.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(q.length / 3 * 2), 2)); geo.computeVertexNormals(); K.mesh(geo, m, 0, 0, 0, g); } B.clear(); };
    return { kolm, nel, kast, toru, lapp, kaar, sibul, kelp, lopp };
  };
  const seinad = (K, P, pts, o) => {
    let s = 0; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; s += a[0] * b[1] - b[0] * a[1]; }
    const q = s > 0 ? [...pts].reverse() : pts, { h, sein, sokkel = 0x8a847a, raam = 0xf2eee4, klaas = 0x4a6478, read = [], samm = 2.8, vahe, karniis = raam } = o;
    for (let i = 0; i < q.length; i++) {
      const a = q[i], b = q[(i + 1) % q.length], dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz), an = Math.atan2(-dz, dx), mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2;
      P.nel(sein, [a[0], -2, a[1]], [b[0], -2, b[1]], [b[0], h, b[1]], [a[0], h, a[1]]); P.lapp(sokkel, mx, -2, mz, an, L + .1, 2.7, .05); P.lapp(karniis, mx, h - .35, mz, an, L + .3, .35, .14);
      for (let j = 0, n = Math.floor(L / samm); j < n; j++) { const t = L / 2 + (j - (n - 1) / 2) * samm, x = a[0] + dx * t / L, z = a[1] + dz * t / L; if (vahe?.(x, z)) continue; for (const [y, w, hh] of read) { P.lapp(raam, x, y - .1, z, an, w + .24, hh + .24, .07); P.lapp(klaas, x, y, z, an, w, hh, .1); P.lapp(raam, x, y, z, an, .07, hh, .12); P.lapp(raam, x, y + hh * .62, z, an, w, .07, .12); } }
      K.kastR(mx, mz, an, L / 2, .2, -2, h, null);
    }
  };
  const trepp = (K, P, x, z, w, Y) => {
    const g = World.ground(...K.linna(x, z + 1.5)) - K.raam.y, n = Math.max(1, Math.ceil(Math.abs(Y - g) / .16)), h = (Y - g) / n;
    P.kast(0xaaa090, x - w / 2, -2, z, x + w / 2, Y, z + 1.2); for (let i = 1; i <= n; i++) P.kast(0x968c7c, x - w / 2, -2, z + 1.2 + (i - 1) * .33, x + w / 2, Y - i * h, z + 1.2 + i * .33);
    K.pind(x - w / 2, z - .1, x + w / 2, z + 1.2, Y); K.pind(x - w / 2, z + 1.2, x + w / 2, z + 1.2 + n * .33, (X, Z) => Y - Math.min(n, Math.ceil((Z - z - 1.2) / .33)) * h);
  };
  const tuba = (K, P, x0, x1, z0, z1, h, sein, porand, lagi = 0xf2eee4) => {
    K.pind(x0, z0, x1, z1, 0); K.box(x0, -.2, z0, x1, 0, z1, K.mat(porand), false); K.box(x0, h, z0, x1, h + .2, z1, K.mat(lagi), false);
    for (const [a, b, c, d] of [[x0 - .2, z0 - .2, x0, z1 + .2], [x1, z0 - .2, x1 + .2, z1 + .2], [x0, z0 - .2, x1, z0], [x0, z1, x1, z1 + .2]]) K.box(a, -.2, b, c, h, d, K.mat(sein));
  };
  const uksPilt = (P, x, y, z, a, col = 0x7a5230, w = 1.5, h = 2.4) => { P.lapp(0xf2eee4, x, y, z, a, w + .3, h + .15, .05); P.lapp(col, x, y, z, a, w, h, .08); P.lapp(0x2a2a2a, x, y, z, a, .05, h, .1); };
  const silt = (K, t, x, y, z, a, w, h, bg = '#f2eee4', fg = '#2a2622') => { const m = K.silt(t, w, h, { bg, fg }); m.position.set(x, y, z); m.rotation.y = a; K.g.add(m); return m; };
  const tegu = (K, id, x, z, label, fn, r = 1.5, y = 0) => K.tegu({ id, x, z, y, r, label, fn: () => fn(K.G) });
  const pink = (K, P, x, z, a, y = 0) => { const c = Math.cos(a), s = Math.sin(a), r = (u, v) => [x + u * c + v * s, z - u * s + v * c], kast = (m, u0, u1, v0, v1, h0, h1) => { const A = r(u0, v1), B = r(u1, v1), C = r(u1, v0), D = r(u0, v0), q = (p, h) => [p[0], y + h, p[1]]; P.nel(m, q(A, h1), q(B, h1), q(C, h1), q(D, h1)); for (const [e, f] of [[A, B], [B, C], [C, D], [D, A]]) P.nel(m, q(e, h0), q(f, h0), q(f, h1), q(e, h1)); }; kast(0x8a6440, -.8, .8, -.22, .22, .39, .45); kast(0x8a6440, -.8, .8, -.28, -.22, .6, .92); for (const u of [-.7, .7]) { kast(0x2c2c30, u - .04, u + .04, -.28, -.22, 0, .9); kast(0x2c2c30, u - .04, u + .04, .14, .2, 0, .39); } K.kastR(x, z, a, .8, .28, y, y + .5, null); K.iste(x, z, a, { h: .45, y }); };
  window.IDASK = { Pliiats, seinad, trepp, tuba, uksPilt, silt, tegu, pink };
  Asi({ ida_lovi: { w: .7, d: 1.3, h: 1.4, teeb(o, A) {
    const m = A.mat(0x8a6a3a), k = A.mat(0x9a968c), box = (x, y, z, w, h, d, q) => A.mesh(new A.T.BoxGeometry(w, h, d), q, x, y + h / 2, z, o);
    box(0, 0, 0, .7, .5, 1.3, k); box(0, .5, -.25, .5, .35, .6, m); box(0, .5, .2, .45, .6, .35, m); box(0, .95, .28, .55, .45, .4, m); box(0, 1.02, .52, .25, .22, .14, m); for (const s of [-.15, .15]) box(s, .5, .48, .13, .12, .3, m);
  } } });
}
