// What the small places of Saaremaa and Muhu (Kaali, Asva, Muhu, Pädaste) share: a quad pen, a room behind a door, lines and prizes.
Asi({ laas_pakk: { w: .9, d: .9, h: .65, teeb(o, A) { const T = THREE; A.mesh(new T.CylinderGeometry(.4, .45, .65, 9), A.mat(0x6a4a2c), 0, .32, 0, o); A.mesh(new T.CylinderGeometry(.36, .36, .02, 9), A.mat(0xc8a066), 0, .66, 0, o); } } });
window.LaasSaare = K => {
  const T = THREE, PI = Math.PI, B = new Map();
  const nelik = (c, ...p) => { let q = B.get(c); if (!q) B.set(c, q = []); for (let i = 1; i + 1 < p.length; i++) q.push(...p[0], ...p[i], ...p[i + 1]); };
  const lopp = () => { for (const [c, v] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Array(v.length / 3 * 2).fill(0), 2)); g.computeVertexNormals(); K.mesh(g, K.mat(c, { side: T.DoubleSide })); } B.clear(); };
  const kast = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), s);
  const toru = (x, y, z, r0, r1, h, c, n = 8) => K.mesh(new T.CylinderGeometry(r1, r0, h, n), K.mat(c), x, y + h / 2, z);
  const silt = (t, w, h, x, y, z, a = 0, o = { bg: '#f1ebda', fg: '#23301f' }) => { const s = K.silt(t, w, h, o); s.position.set(x, y, z); s.rotation.y = a; K.g.add(s); return s; };
  const maa = (x, z) => { const [X, Z] = K.linna(x, z); return K.G.W.ground(X, Z) - K.raam.y; };
  const ytle = (id, l, kes, s = 2.6) => { const n = K.o[id] = (K.o[id] || 0) + 1; K.G.say(kes || K.G.P, l[(n - 1) % l.length], s); return n; };
  const korra = (id, p, t) => { if (!K.o['p_' + id]) { K.o['p_' + id] = 1; K.G.add(p, t); } };
  const ost = (hind, kes) => { if (K.G.maksa(hind)) return true; K.G.say(kes || K.G.P, 'raha on otsas', 2.2); return false; };
  // a room behind a door in the wall z = z1; the way out is at x = ux
  const tuba = (x0, x1, z0, z1, h, ux, porand, sein, lagi = 0xf1ede2) => {
    K.pind(x0, z0, x1, z1, 0); kast(x0, -.2, z0, x1, 0, z1, porand); kast(x0, h, z0, x1, h + .15, z1, lagi);
    for (const [a, b, c, d] of [[x0 - .2, z0, x0, z1], [x1, z0, x1 + .2, z1], [x0, z0 - .2, x1, z0], [x0, z1, x1, z1 + .2]]) kast(a, 0, b, c, h, d, sein, true);
    kast(ux - .6, 0, z1 - .04, ux + .6, 2.25, z1, 0x5a3c26); kast(ux + .3, 1, z1 - .09, ux + .42, 1.1, z1 - .04, 0xd8b050);
    K.uks(ux, z1, PI, { to: null, label: 'Mine välja' });
  };
  return { nelik, lopp, kast, toru, silt, maa, ytle, korra, ost, tuba };
};
