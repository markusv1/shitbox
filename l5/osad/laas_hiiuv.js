// Orjaku linnutorn at its real spot on Käina bay: a wooden tower to climb, part of the place orjaku_sadam (which removes the map's house there).
Osa(G => {
  const T = G.T, X = -112927, Z = 70096, H = 4; let d = 0;
  return {
    id: 'laas_hiiuv', fresh: () => ({}), start() {}, cont() {},
    tile(t) {
      if (X < t.x || X >= t.x + 256 || Z < t.z || Z >= t.z + 256) return;
      const x = X - t.x, z = Z - t.z, z0 = z - 9.6, z1 = z - 2.6, a = t.kork(x - 1.5, z0), b = t.kork(x, z); d = b + H;
      const pos = [], col = [], c = new T.Color(), up = new T.Vector3(0, 1, 0), v = new T.Vector3(), m = new T.Matrix4(), q = new T.Quaternion(), yks = new T.Vector3(1, 1, 1);
      const lisa = (g, hex) => { c.setHex(hex); const P = g.toNonIndexed().attributes.position; for (let i = 0; i < P.count; i++) { pos.push(P.getX(i), P.getY(i), P.getZ(i)); col.push(c.r, c.g, c.b); } g.dispose(); };
      const B = (x0, y0, z0, x1, y1, z1, hex) => lisa(new T.BoxGeometry(x1 - x0, y1 - y0, z1 - z0).translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2), hex);
      const latt = (p, r, w, hex) => { v.set(r[0] - p[0], r[1] - p[1], r[2] - p[2]); const l = v.length(); q.setFromUnitVectors(up, v.normalize()); m.compose(new T.Vector3((p[0] + r[0]) / 2, (p[1] + r[1]) / 2, (p[2] + r[2]) / 2), q, yks); lisa(new T.BoxGeometry(w, l, w).applyMatrix4(m), hex); };
      const PUIT = 0x9a7a52, TUME = 0x5a4632;
      // the stairs from the north, the deck, rails, legs and a roof
      t.tekk(x - 1.5, z0, x - 1.5, z1 + .2, 1.4, a, d); t.tekk(x - 2.6, z, x + 2.6, z, 5.2, d, d);
      for (let i = 0; i < 18; i++) { const u = z0 + (i + .5) * 7 / 18, y = a + (d - a) * (i + .5) / 18; B(x - 2.2, y - .09, u - .17, x - .8, y, u + .17, PUIT); }
      for (const u of [x - 2.25, x - .75]) { latt([u, a + .9, z0], [u, d + .9, z1], .08, TUME); latt([u, a - .1, z0], [u, d - .1, z1], .1, TUME); for (let i = 0; i < 7; i++) { const w = z0 + i + .5, y = a + (d - a) * (i + .5) / 7; latt([u, y - .1, w], [u, y + .95, w], .07, TUME); } t.sein(u, z0 + .2, u, z1, H + 1.3); }
      for (let i = -2.6; i < 2.5; i += .52) B(x + i, d - .14, z - 2.6, x + i + .48, d, z + 2.6, PUIT);
      for (const i of [-2.55, 2.55]) for (const j of [-2.55, 2.55]) { latt([x + i * 1.12, t.kork(x + i, z + j) - .5, z + j * 1.12], [x + i, d, z + j], .22, TUME); latt([x + i, d, z + j], [x + i, d + 2.4, z + j], .14, TUME); }
      for (const [ax, az, bx, bz] of [[-2.6, 2.6, 2.6, 2.6], [-2.6, -2.6, -2.6, 2.6], [2.6, -2.6, 2.6, 2.6], [-.75, -2.6, 2.6, -2.6]]) { for (const y of [.55, 1]) latt([x + ax, d + y, z + az], [x + bx, d + y, z + bz], .08, TUME); t.sein(x + ax, z + az, x + bx, z + bz, H + 1.3); }
      for (const s of [1, -1]) { c.setHex(0x6a5236); const p = [x - 3, d + 2.3, z + s * 3], r = [x + 3, d + 2.3, z + s * 3], o = [x + 3, d + 3.5, z], n = [x - 3, d + 3.5, z]; for (const w of [p, r, o, p, o, n, p, o, r, p, n, o]) { pos.push(...w); col.push(c.r, c.g, c.b); } }
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new T.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); t.g.add(new T.Mesh(g, G.W.vmat({ vertexColors: true })));
    },
    opts(o) { const p = G.P.p; if (G.P.car || Math.hypot(p.x - X, p.z - Z) > 3.5 || p.y < d - .5) return; o.push(G.op('linnud', 'Vaata linde', () => { const s = G.S.laas_hiiuv, l = ['luiged! kaks tükki, kaelad püsti', 'haned arutavad midagi', 'üks kormoran kuivatab kaenlaaluseid', 'tuhat lindu ja mitte ühtegi kana']; s.n = (s.n || 0) + 1; G.say(G.P, l[(s.n - 1) % l.length], 2.8); G.varu.elu?.lahe(6); if (s.n == 1) G.add(40, 'vaatasid linde tornist'); })); }
  };
});
