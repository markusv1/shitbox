// What the small Hiiumaa places share: boxes, signs, rooms, windows, gable roofs of tile or reed.
Asi({});
window.LaasHiiuv = K => {
  const T = THREE, PI = Math.PI;
  const B = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), s);
  const toru = (x, y, z, r0, r1, h, c, n = 8) => K.mesh(new T.CylinderGeometry(r1, r0, h, n), K.mat(c), x, y + h / 2, z);
  // a bar from one point to another
  const latt = (a, b, r, c) => { const d = new T.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), m = K.mesh(new T.BoxGeometry(r, d.length(), r), K.mat(c), (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); return m; };
  const silt = (t, w, h, x, y, z, a, o) => { const s = K.silt(t, w, h, o); s.position.set(x, y, z); s.rotation.y = a; return s; };
  const ytle = (id, l, kes, s = 2.8) => { const n = K.o[id] = (K.o[id] || 0) + 1; K.G.say(kes || K.G.P, l[(n - 1) % l.length], s); return n; };
  const korra = (id, p, t) => { if (!K.o['p_' + id]) { K.o['p_' + id] = 1; K.G.add(p, t); } };
  const maa = (x, z) => { const [X, Z] = K.linna(x, z); return K.G.W.ground(X, Z) - K.raam.y; };
  const nelik = (p, c) => { const g = new T.BufferGeometry(), v = []; for (let i = 1; i + 1 < p.length; i++) v.push(...p[0], ...p[i], ...p[i + 1]); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Array(v.length / 3 * 2).fill(0), 2)); g.computeVertexNormals(); return K.mesh(g, K.mat(c, { side: T.DoubleSide })); };
  // a window on a wall that looks towards a
  const aken = (x, y, z, a, w = 1, h = 1.2, piit = 0xf2efe6, klaas = 0x2c3e4c) => { for (const [dw, dh, o, c] of [[w + .18, h + .18, .02, piit], [w, h, .05, klaas], [.07, h, .08, piit], [w, .07, .08, piit]]) { const m = K.mesh(new T.BoxGeometry(dw, dh, .04), K.mat(c), x + Math.sin(a) * o, y + h / 2, z + Math.cos(a) * o); m.rotation.y = a; } };
  const uksJ = (x, y, z, a, w, h, c) => { for (const [dw, dh, o, col, dx, dy] of [[w + .2, h + .1, .02, 0xd8d2c0, 0, 0], [w, h, .06, c, 0, 0], [.05, h, .09, 0x2a1c12, 0, 0], [.12, .12, .1, 0x1a1a1a, .2, 1]]) { const m = K.mesh(new T.BoxGeometry(dw, dh, .04), K.mat(col), x + Math.sin(a) * o + Math.cos(a) * dx, y + (dy || dh / 2), z + Math.cos(a) * o - Math.sin(a) * dx); m.rotation.y = a; } };
  // gable roof over a rectangle, ridge along 'x' or 'z'; roo: reed, thick with darker courses
  const katus = (x0, z0, x1, z1, e, r, telg, c, viil, { yle = .5, roo = 0 } = {}) => {
    const X = telg == 'x', a0 = (X ? x0 : z0) - yle * .6, a1 = (X ? x1 : z1) + yle * .6, b0 = X ? z0 : x0, b1 = X ? z1 : x1, m = (b0 + b1) / 2, p = (a, b, y) => X ? [a, y, b] : [b, y, a], k = (r - e) / ((b1 - b0) / 2), ey = e - yle * k;
    for (const [b, s] of [[b0 - yle, 1], [b1 + yle, -1]]) { nelik([p(a0, b, ey), p(a1, b, ey), p(a1, m, r), p(a0, m, r)], c);
      if (roo) { nelik([p(a0, b, ey - .28), p(a1, b, ey - .28), p(a1, b, ey), p(a0, b, ey)], 0x6e5e3a); for (let i = 1; i < 6; i++) { const q = i / 6, u = b + (m - b) * q, y = ey + (r - ey) * q; nelik([p(a0, u, y + .03), p(a1, u, y + .03), p(a1, u + s * .09, y + .03 + .09 * k), p(a0, u + s * .09, y + .03 + .09 * k)], 0x6e5e3a); } } }
    for (const a of [X ? x0 : z0, X ? x1 : z1]) nelik([p(a, b0, e), p(a, b1, e), p(a, m, r)], viil);
    latt(p(a0, m, r + .03), p(a1, m, r + .03), roo ? .4 : .18, roo ? 0x54462c : 0x5a2a20);
  };
  // solid walls around a rectangle from below the ground to h
  const sein = (x0, z0, x1, z1, h, c) => B(x0, -1.6, z0, x1, h, z1, c, true);
  // a closed room, the door out in the wall at z1
  const tuba = (x0, z0, x1, z1, h, ux, porand, seinv, lagi = 0xd8ccb0) => { K.pind(x0, z0, x1, z1, 0); B(x0 - .2, -.2, z0 - .2, x1 + .2, 0, z1 + .2, porand); B(x0 - .2, h, z0 - .2, x1 + .2, h + .15, z1 + .2, lagi);
    for (const [a, b, c, d] of [[x0 - .2, z0, x0, z1], [x1, z0, x1 + .2, z1], [x0 - .2, z0 - .2, x1 + .2, z0], [x0 - .2, z1, x1 + .2, z1 + .2]]) B(a, 0, b, c, h, d, seinv, true);
    uksJ(ux, 0, z1, PI, 1.1, 2.15, 0x6a4a30); K.uks(ux, z1, PI, { to: null, label: 'Mine välja' }); };
  return { B, toru, latt, silt, ytle, korra, maa, nelik, aken, uksJ, katus, sein, tuba };
};
