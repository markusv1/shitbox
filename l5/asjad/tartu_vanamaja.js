// Tartu centre, shared by a few places: a stone post, walls, windows and roofs on a real house outline, closed rooms and a bronze head.
{
  const T = THREE, PI = Math.PI;
  Asi({ tartu_post: { w: .3, d: .3, h: .75, teeb(o, A) { A.mesh(A.cyl(.1, .13, .66, 7), A.mat(0x55504c), 0, .33, 0, o); A.mesh(A.sph(.12, 8, 6), A.mat(0x55504c), 0, .72, 0, o); } } });
  const V = window.TartuVM = {};
  V.kohal = (X, Z, a, pts) => { const c = Math.cos(a), s = Math.sin(a); return pts.map(([x, z]) => [(x - X) * c - (z - Z) * s, (x - X) * s + (z - Z) * c]); };
  const sees = (p, x, z) => { let k = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if (p[i][1] > z != p[j][1] > z && x < (p[j][0] - p[i][0]) * (z - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) k = !k; return k; };
  V.servad = p => p.map((a, i) => { const b = p[(i + 1) % p.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), dx = (b[0] - a[0]) / L, dz = (b[1] - a[1]) / L; let nx = dz, nz = -dx; if (sees(p, (a[0] + b[0]) / 2 + nx * .1, (a[1] + b[1]) / 2 + nz * .1)) { nx = -nx; nz = -nz; } const e = { a, b, L, dx, dz, nx, nz, ang: Math.atan2(nx, nz), at: (u, o = 0) => [a[0] + dx * u + nx * o, a[1] + dz * u + nz * o] }; return e; });
  V.kolm = (K, m, tri) => { const g = new T.BufferGeometry(), p = tri.flat(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); return K.mesh(g, typeof m == 'number' ? K.mat(m) : m); };
  V.nelik = (K, m, a, b, c, d) => V.kolm(K, m, [a, b, c, a, c, d]);
  V.plaat = (K, e, m, u, y, w, h, o = .04, d = .06) => { const [x, z] = e.at(u, o); K.kastR(x, z, e.ang, w / 2, d / 2, y, y + h, typeof m == 'number' ? K.mat(m) : m, false); };
  V.seinad = (K, S, h, m, solid = true) => { for (const e of S) { const [x, z] = e.at(e.L / 2, -.2); K.kastR(x, z, e.ang, e.L / 2 + .02, .2, -2, h, K.mat(m), solid); } };
  V.aken = (K, e, u, y, w, h, raam, klaas, kaar) => { V.plaat(K, e, raam, u, y - .1, w + .24, h + .2, .02); V.plaat(K, e, klaas, u, y, w, h, .05); V.plaat(K, e, raam, u, y, .07, h, .08); V.plaat(K, e, raam, u, y + h * .68, w, .07, .08); if (kaar) V.plaat(K, e, raam, u, y + h + .14, w + .5, .16, .08, .14); };
  V.aknad = (K, e, ys, w, h, samm, raam, klaas, jata = [], kaar) => { const n = Math.floor((e.L - .6) / samm); for (let i = 0; i < n; i++) { const u = e.L / 2 + (i - (n - 1) / 2) * samm; for (const y of ys) if (!(y < 2.2 && jata.some(([a, b]) => u + w / 2 > a && u - w / 2 < b))) V.aken(K, e, u, y, w, h, raam, klaas, kaar); } };
  V.vöö = (K, S, y, h, m, o = .12) => { for (const e of S) V.plaat(K, e, m, e.L / 2, y, e.L + o, h, o / 2, o + .02); };
  V.katus = (K, S, y0, y1, sisse, m, o = .35) => {
    const ring = d => S.map((e, i) => { const q = S[(i + S.length - 1) % S.length], k = 1 + q.nx * e.nx + q.nz * e.nz, f = -d / Math.max(.35, k); return [e.a[0] + (q.nx + e.nx) * f, e.a[1] + (q.nz + e.nz) * f]; });
    const A = ring(-o), B = ring(sisse), n = S.length, t = [], P = (p, y) => [p[0], y, p[1]], up = (a, b, c) => (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]) < 0 ? [a, c, b] : [a, b, c];
    for (let i = 0; i < n; i++) { const j = (i + 1) % n, a = P(A[i], y0), b = P(A[j], y0), c = P(B[j], y1), d = P(B[i], y1), e = S[i]; for (const q of [[a, b, c], [a, c, d]]) { const u = q[1].map((v, k) => v - q[0][k]), w = q[2].map((v, k) => v - q[0][k]), N = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]]; t.push(...(N[0] * e.nx + N[2] * e.nz + N[1] * .5 < 0 ? [q[0], q[2], q[1]] : q)); } }
    for (const [i, j, k] of T.ShapeUtils.triangulateShape(B.map(p => new T.Vector2(p[0], p[1])), [])) t.push(...up(P(B[i], y1), P(B[j], y1), P(B[k], y1)));
    V.kolm(K, m, t);
  };
  V.tuba = (K, x0, z0, x1, z1, h, sein, porand, lagi = 0xf0ebe0) => {
    K.pind(x0, z0, x1, z1, 0); K.box(x0 - .2, -.2, z0 - .2, x1 + .2, 0, z1 + .2, K.mat(porand), false); K.box(x0 - .2, h, z0 - .2, x1 + .2, h + .1, z1 + .2, K.mat(lagi), false);
    for (const [a, b, c, d] of [[x0 - .2, z0, x0, z1], [x1, z0, x1 + .2, z1], [x0 - .2, z0 - .2, x1 + .2, z0], [x0 - .2, z1, x1 + .2, z1 + .2]]) K.box(a, 0, b, c, h, d, K.mat(sein));
  };
  V.uks = (K, x, z, a, w = 1.2, h = 2.4, m = 0x6a4426) => { const c = Math.cos(a), s = Math.sin(a), p = (u, o) => [x + u * c + o * s, z - u * s + o * c], k = (u, o, hw, y0, y1, col, d = .03) => { const [X, Z] = p(u, o); K.kastR(X, Z, a, hw, d, y0, y1, K.mat(col), false); }; k(0, .02, w / 2 + .1, 0, h + .12, 0xece4d0); k(0, .05, w / 2, 0, h, m); k(0, .08, .015, 0, h, 0x2a1a10); k(.14, .1, .04, 1, 1.12, 0xc9a24a); };
  V.pilt = (K, x, y, z, a, w, h, col) => { const c = Math.cos(a), s = Math.sin(a); K.kastR(x + s * .02, z + c * .02, a, w / 2 + .08, .02, y - .08, y + h + .08, K.mat(0x8a6a2a), false); K.kastR(x + s * .05, z + c * .05, a, w / 2, .02, y, y + h, K.mat(col), false); };
  V.silt = (K, text, w, h, x, y, z, a, o) => { const m = K.silt(text, w, h, o); m.position.set(x, y, z); m.rotation.y = a; return m; };
  V.pea = (K, x, y, z, m, s = 1, juuks = true) => { const o = (g, X, Y, Z, sx = 1, sy = 1, sz = 1) => { const q = K.mesh(g, m, x + X * s, y + Y * s, z + Z * s); q.scale.set(sx * s, sy * s, sz * s); return q; }; o(new T.CylinderGeometry(.2, .34, .3, 12), 0, .15, 0, 1.15, 1, .7); o(new T.SphereGeometry(.34, 12, 6, 0, PI * 2, 0, PI / 2), 0, .28, 0, 1.2, .55, .7); o(new T.CylinderGeometry(.09, .11, .16, 10), 0, .48, 0); o(new T.SphereGeometry(.17, 14, 11), 0, .68, .01, .95, 1.15, 1); o(new T.ConeGeometry(.032, .09, 6), 0, .66, .18); if (juuks) for (const q of [-1, 1]) o(new T.SphereGeometry(.09, 8, 6), q * .13, .66, -.02, .8, 1.5, 1.1); };
}
