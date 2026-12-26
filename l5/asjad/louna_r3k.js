// Shared blocks of the small Mulgimaa places (squares, church, manors, museum): ground-following paving, houses from boxes, roofs, windows; and the wooden club of Nuia.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  Asi({ louna_r3k_nui: { w: 1.1, d: 1.1, h: 2.9, teeb(o, A) {
    const m = A.mat(0x7a5230), k = A.mat(0x4a3220);
    A.mesh(new T.CylinderGeometry(.16, .12, 1.3, 9), m, 0, .65, 0, o); A.mesh(new T.CylinderGeometry(.5, .18, 1.1, 9), m, 0, 1.85, 0, o); A.mesh(new T.SphereGeometry(.5, 9, 6, 0, PI * 2, 0, H2), m, 0, 2.4, 0, o);
    for (let i = 0; i < 9; i++) { const a = i * 2.4, y = 1.75 + i % 3 * .25, r = .36 + i % 3 * .1, s = A.mesh(new T.ConeGeometry(.08, .2, 5), k, Math.sin(a) * r, y, Math.cos(a) * r, o); s.rotation.set(H2, a, 0, 'YXZ'); }
  } } });
  window.LounaR3k = K => {
    const M = c => K.mat(c), G = () => K.G;
    const maa = (x, z) => { const W = K.G?.W; return W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0; };
    const B = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, M(c), s);
    const geo = (p, c) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); return K.mesh(g, M(c)); };
    const tahud = (list, c, sees) => { const p = []; for (const q of list) for (let i = 1; i + 1 < q.length; i++) { const [a, b, d] = [q[0], q[i], q[i + 1]], u = b.map((v, k) => v - a[k]), w = d.map((v, k) => v - a[k]), n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], out = a.reduce((s, v, k) => s + n[k] * ((v + b[k] + d[k]) / 3 - sees[k]), 0); p.push(...a, ...(out < 0 ? d : b), ...(out < 0 ? b : d)); } return geo(p, c); };
    const kate = (x0, z0, x1, z1, c, t = .05) => { const nx = Math.max(1, Math.ceil((x1 - x0) / 2)), nz = Math.max(1, Math.ceil((z1 - z0) / 2)), p = [], P = (i, j) => { const x = x0 + (x1 - x0) * i / nx, z = z0 + (z1 - z0) * j / nz; return [x, maa(x, z) + t, z]; }; for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) p.push(...P(i, j), ...P(i, j + 1), ...P(i + 1, j), ...P(i + 1, j), ...P(i, j + 1), ...P(i + 1, j + 1)); return geo(p, c); };
    const plokk = (x0, z0, x1, z1, h, c, o = {}) => { B(x0 - .08, -3, z0 - .08, x1 + .08, o.s ?? .6, z1 + .08, o.kivi ?? 0x8a8478); B(x0, o.s ?? .6, z0, x1, h, z1, c); K.takista(x0, -3, z0, x1, h, z1); if (o.ra != null) B(x0 - .2, h - .18, z0 - .2, x1 + .2, h + .08, z1 + .2, o.ra); };
    const katus = (x0, z0, x1, z1, y, h, c, ots, r = .35) => {
      const xm = (x0 + x1) / 2, zm = (z0 + z1) / 2, X = x1 - x0 >= z1 - z0, d = ots == null ? Math.min(x1 - x0, z1 - z0) / 2 : -r, s = [xm, y - 4, zm];
      const a = [x0 - r, y, z0 - r], b = [x1 + r, y, z0 - r], e = [x1 + r, y, z1 + r], f = [x0 - r, y, z1 + r], p = X ? [x0 + d, y + h, zm] : [xm, y + h, z0 + d], q = X ? [x1 - d, y + h, zm] : [xm, y + h, z1 - d];
      const kuljed = X ? [[a, b, q, p], [f, e, q, p]] : [[a, f, q, p], [b, e, q, p]], otsad = X ? [[a, f, p], [b, e, q]] : [[a, b, p], [f, e, q]];
      tahud(ots == null ? [...kuljed, ...otsad] : kuljed, c, s);
      if (ots != null) for (const t of X ? [[[x0, y, z0], [x0, y, z1], [x0, y + h, zm]], [[x1, y, z0], [x1, y, z1], [x1, y + h, zm]]] : [[[x0, y, z0], [x1, y, z0], [xm, y + h, z0]], [[x0, y, z1], [x1, y, z1], [xm, y + h, z1]]]) tahud([t], ots, [xm, y, zm]);
    };
    const aken = (x, z, y, w, h, a, o = {}) => { const s = Math.sin(a), c = Math.cos(a), R = o.ra ?? 0xf0ece0, kl = o.kl ?? 0x30404e, k = (d, wd, y0, y1, col) => K.kastR(x + s * d, z + c * d, a, wd / 2, .02, y0, y1, M(col), false), v = (d, r, col) => { const m = K.mesh(new T.CircleGeometry(r, 10, 0, PI), M(col), x + s * d, y + h, z + c * d); m.rotation.y = a; };
      k(.02, w + .24, y - .12, y + h + (o.kaar ? 0 : .12), R); k(.05, w, y, y + h, kl); k(.08, .06, y, y + h, R); k(.08, w, y + h * .62, y + h * .62 + .06, R); if (o.kaar) { v(.035, w / 2 + .12, R); v(.07, w / 2, kl); } };
    const reas = (list, z, y, w, h, a, o, x) => { for (const q of list) aken(x == null ? q : x, x == null ? z : q, y, w, h, a, o); };
    const silt = (t, w, h, x, y, z, a, bg = '#2f4a3a', fg = '#f4efdc') => { const m = K.silt(t, w, h, { bg, fg }); m.position.set(x, y, z); m.rotation.y = a; return m; };
    const tegu = (id, x, z, y, label, lines, p, tegi, fx, r = 1.3) => K.tegu({ id, x, z, y, r, label, fn: () => { const g = G(), n = K.o[id] = (K.o[id] || 0) + 1; fx && fx(g, n); g.say(g.P, lines[(n - 1) % lines.length], 2.6); if (n == 1) g.add(p, tegi); } });
    const heli = n => G().varu?.helid?.mangi(n, G().P?.p?.x, G().P?.p?.z, .8);
    const pink = (x, z, a) => { const y = maa(x, z), s = Math.sin(a), c = Math.cos(a), k = (d, y0, y1, hw, hd, col) => K.kastR(x + s * d, z + c * d, a, hw, hd, y + y0, y + y1, M(col), false); k(0, .4, .48, .9, .23, 0x8a5c34); k(-.27, .65, 1, .9, .04, 0x8a5c34); k(0, -.3, .4, .75, .15, 0x26282c); K.ring(x, z, .4, y, y + .8); K.iste(x, z, a, { h: .48, y }); };
    const puu = (x, z, h = 6, c = 0x3f7a38) => { const y = maa(x, z); K.mesh(new T.CylinderGeometry(.16, .26, h * .55, 7), M(0x5a4030), x, y + h * .25, z); K.mesh(K.sph(h * .28, 8, 6), M(c), x, y + h * .68, z); K.ring(x, z, .25, y - .5, y + 2); };
    const lill = (x, z, r, c) => { const y = maa(x, z); K.mesh(new T.CylinderGeometry(r, r + .1, .3, 10), M(0x4a3426), x, y + .08, z); for (let i = 0; i < 16; i++) { const a = i * 2.4, d = r * (.2 + i % 5 * .17); K.mesh(K.sph(.11, 5, 4), M(i % 3 ? c : 0x3f7a38), x + Math.cos(a) * d, y + .3, z + Math.sin(a) * d); } K.ring(x, z, r, y, y + .35); };
    const lamp = (x, z) => { const y = maa(x, z); B(x - .06, y - .3, z - .06, x + .06, y + 3.2, z + .06, 0x26282c, true); K.mesh(K.sph(.22, 8, 6), K.mat(0xfff0c0, { emissive: 0xb89040 }), x, y + 3.35, z); };
    return { M, G, maa, B, tahud, kate, plokk, katus, aken, reas, silt, tegu, heli, pink, puu, lill, lamp };
  };
}
