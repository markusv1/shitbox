// The miner's helmet from the Kohtla mine museum: on the head of whoever you are, while at the mine.
Osa(G => {
  let g = null;
  const tee = () => {
    const T = THREE; g = new T.Group(); const osa = (geo, col, x, y, z, m) => { const q = new T.Mesh(geo, m || G.mat(col)); q.position.set(x, y, z); g.add(q); return q; };
    osa(new T.SphereGeometry(.2, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2), 0xf2b51d, 0, .255, -.005).scale.set(1, .9, 1.08); osa(new T.CylinderGeometry(.225, .235, .03, 14), 0xf2b51d, 0, .26, .005);
    osa(new T.BoxGeometry(.11, .09, .06), 0x2c2c30, 0, .33, .2); osa(new T.CircleGeometry(.035, 10), 0, 0, .33, .232, new T.MeshBasicMaterial({ color: 0xfff4c0 }));
    return g;
  };
  return {
    id: 'ida_kiiver', fresh: () => ({ on: 0 }), seesKa: 1, start() {}, cont() {},
    tick() {
      const on = G.S.ida_kiiver?.on && (G.kus?.sees?.id == 'kohtla_kaevandus' || Math.hypot(G.P.p.x - 138369, G.P.p.z - 4426) < 220), m = G.ALL[G.who]?.m;
      if (!on || !m) { g?.removeFromParent(); return; }
      if (!g) tee(); if (g.parent !== m.head) m.head.add(g);
    }
  };
});
