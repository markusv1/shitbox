// Shared building blocks of the Viljandi town houses (Kondas, Jaani, town hall, Ugala, bus and railway station), and the painter's easel.
{
  const T = THREE, PI = Math.PI;
  Asi({ vil2_molbert: { w: .9, d: .7, h: 1.8, teeb(o, A) {
    const m = A.mat(0x8a6236);
    for (const [x, z, rx, rz] of [[-.35, .15, -.1, -.12], [.35, .15, -.1, .12], [0, -.25, .25, 0]]) { const j = A.mesh(new T.BoxGeometry(.06, 1.75, .06), m, x, .86, z, o); j.rotation.set(rx, 0, rz); }
    A.mesh(new T.BoxGeometry(.85, .06, .12), m, 0, .72, .2, o); A.mesh(new T.BoxGeometry(.72, .72, .03), A.mat(0xf4f0e4), 0, 1.13, .17, o);
  } } });
  window.Vil2 = K => {
    const c = K.mat, col = m => typeof m == 'number' ? c(m) : m, W = K.G?.W;
    const B = (x0, y0, z0, x1, y1, z1, m, s = false) => K.box(x0, y0, z0, x1, y1, z1, col(m), s);
    const maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
    const geo = p => { const g = new T.BufferGeometry(), u = []; for (let i = 0; i < p.length; i += 3) u.push(p[i] / 4, p[i + 2] / 4); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); g.computeVertexNormals(); return g; };
    const tahud = (list, m, sees) => { const p = []; for (const q of list) for (let i = 1; i + 1 < q.length; i++) { const [a, b, d] = [q[0], q[i], q[i + 1]], u = b.map((v, k) => v - a[k]), w = d.map((v, k) => v - a[k]), n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], out = a.reduce((s, v, k) => s + n[k] * ((v + b[k] + d[k]) / 3 - sees[k]), 0); p.push(...a, ...(out < 0 ? d : b), ...(out < 0 ? b : d)); } return K.mesh(geo(p), col(m)); };
    const viil = (x0, z0, x1, z1, y, h, kat, ots, piki = 'x', r = .4) => {
      const xm = (x0 + x1) / 2, zm = (z0 + z1) / 2, s = [xm, y - 3, zm];
      if (piki == 'x') { tahud([[[x0 - r, y, z1 + r], [x1 + r, y, z1 + r], [x1 + r, y + h, zm], [x0 - r, y + h, zm]], [[x0 - r, y, z0 - r], [x1 + r, y, z0 - r], [x1 + r, y + h, zm], [x0 - r, y + h, zm]]], kat, s); if (ots != null) for (const x of [x0, x1]) tahud([[[x, y, z0], [x, y, z1], [x, y + h, zm]]], ots, [xm, y, zm]); }
      else { tahud([[[x1 + r, y, z0 - r], [x1 + r, y, z1 + r], [xm, y + h, z1 + r], [xm, y + h, z0 - r]], [[x0 - r, y, z0 - r], [x0 - r, y, z1 + r], [xm, y + h, z1 + r], [xm, y + h, z0 - r]]], kat, s); if (ots != null) for (const z of [z0, z1]) tahud([[[x0, y, z], [x1, y, z], [xm, y + h, z]]], ots, [xm, y, zm]); }
    };
    const kelp = (x0, z0, x1, z1, y, h, kat, r = .5) => {
      x0 -= r; x1 += r; z0 -= r; z1 += r; const xm = (x0 + x1) / 2, zm = (z0 + z1) / 2, d = Math.min(x1 - x0, z1 - z0) / 2, p = x1 - x0 > z1 - z0 ? [[x0 + d, y + h, zm], [x1 - d, y + h, zm]] : [[xm, y + h, z0 + d], [xm, y + h, z1 - d]];
      const a = [x0, y, z1], b = [x1, y, z1], e = [x1, y, z0], f = [x0, y, z0], [P, Q] = p, faces = x1 - x0 > z1 - z0 ? [[a, b, Q, P], [e, f, P, Q], [b, e, Q], [f, a, P]] : [[b, e, P, Q], [f, a, Q, P], [a, b, Q], [e, f, P]];
      tahud(faces, kat, [xm, y - 3, zm]);
    };
    const piir = (pts, y0, y1, m, { lagi, serv } = {}) => {
      pts.forEach(([x0, z0], i) => { const [x1, z1] = pts[(i + 1) % pts.length], L = Math.hypot(x1 - x0, z1 - z0), a = Math.atan2(z0 - z1, x1 - x0); K.kastR((x0 + x1) / 2, (z0 + z1) / 2, a, L / 2 + .15, .2, y0, y1, col(m), true); if (serv != null) K.kastR((x0 + x1) / 2, (z0 + z1) / 2, a, L / 2 + .25, .3, y1 - .15, y1 + .2, c(serv), false); });
      if (lagi != null) { const f = T.ShapeUtils.triangulateShape(pts.map(([x, z]) => new T.Vector2(x, z)), []); tahud(f.map(t => t.map(i => [pts[i][0], y1 - .1, pts[i][1]])), lagi, [0, -500, 0]); }
    };
    const aken = (x, z, y, w, h, a, { kaar, raam = 0xf4f0e4, klaas = 0x34465a, rist = 1 } = {}) => {
      const s = Math.sin(a), q = Math.cos(a), k = (u, o, wd, y0, y1, m) => K.kastR(x + q * u + s * o, z - s * u + q * o, a, wd / 2, .02, y0, y1, c(m), false);
      k(0, .02, w + .26, y - .13, y + h + .1, raam); k(0, .05, w, y, y + h, klaas); if (rist) { k(0, .08, .07, y, y + h, raam); k(0, .08, w, y + h * .66, y + h * .66 + .07, raam); }
      if (kaar) for (const [r, o, m] of [[w / 2 + .13, .03, raam], [w / 2, .06, klaas]]) K.mesh(new T.CircleGeometry(r, 10, 0, PI), c(m), x + s * o, y + h + .08, z + q * o).rotation.y = a;
    };
    const silt = (t, w, h, x, y, z, a, o) => { const m = K.silt(t, w, h, o); m.position.set(x, y, z); m.rotation.y = a; return m; };
    const tuba = (x0, z0, x1, z1, h, sein, porand, lagi = 0xf2eee0) => {
      K.pind(x0, z0, x1, z1, 0); B(x0, -.2, z0, x1, 0, z1, porand); B(x0, h, z0, x1, h + .15, z1, lagi);
      B(x0 - .2, 0, z0, x0, h, z1, sein, true); B(x1, 0, z0, x1 + .2, h, z1, sein, true); B(x0, 0, z0 - .2, x1, h, z0, sein, true); B(x0, 0, z1, x1, h, z1 + .2, sein, true);
    };
    const pink = (x, z, a, m = 0x8a5a30, y = 0) => {
      const s = Math.sin(a), q = Math.cos(a), k = (o, y0, y1, hw, hd, v) => K.kastR(x + s * o, z + q * o, a, hw, hd, y + y0, y + y1, c(v), false);
      k(0, .4, .47, .85, .23, m); k(-.25, .5, .95, .85, .04, m); k(0, 0, .4, .7, .17, 0x2b2622); K.takista(x - Math.abs(q) * .85 - Math.abs(s) * .25, y, z - Math.abs(s) * .85 - Math.abs(q) * .25, x + Math.abs(q) * .85 + Math.abs(s) * .25, y + .9, z + Math.abs(s) * .85 + Math.abs(q) * .25); K.iste(x, z, a, { h: .47, y });
    };
    const G = () => K.G, ytle = (kes, ...l) => G().say(kes || G().P, K.pick(l));
    const tegu = (id, x, z, label, fn, o) => K.tegu({ id, x, z, r: 1.3, label, fn, ...o });
    return { c, B, maa, tahud, viil, kelp, piir, aken, silt, tuba, pink, G, ytle, tegu };
  };
}
