// Tartu, the memorial of the War of Independence by Vabaduse puiestee: a bronze hero leaning on his sword on a granite block with steps. Quiet place. Frame: the middle of the block, +z the front.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  Koht({
    id: 'tartu_memoriaal_mook', nimi: 'Mõõgaga mälestussammas', x: 117330.6, z: 113413.8, a: 1.117, r: 14, kaugus: 300, etak: [], takso: [117302, 113424, -1.19],
    valis(K) {
      const G = () => K.G, o = K.o, V = TartuVM, PR = K.mat(0x46584c, { emissive: 0x0a0e0c }), HA = 0x9a9690, HT = 0x7e7a76;
      const b = (x0, y0, z0, x1, y1, z1, c, s = true) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), s);
      b(-4.2, -.5, -4.2, 4.2, .02, 4.6, 0xb0a89a, false);
      b(-2.4, -.5, -2.4, 2.4, .2, 2.4, HT); b(-1.9, .2, -1.9, 1.9, .4, 1.9, HA); b(-1.45, .4, -1.45, 1.45, .6, 1.45, HT);
      b(-1, .6, -1, 1, .9, 1, HT); b(-.85, .9, -.85, .85, 2.7, .85, HA); b(-1, 2.7, -1, 1, 2.95, 1, HT, false);
      V.silt(K, '1918 – 1920', 1.3, .4, 0, 1.85, .87, 0, { bg: '#9a9690', fg: '#2a2420', font: 'Georgia', helk: .05 });
      const cyl = (x0, y0, z0, x1, y1, z1, r0, r1 = r0) => { const A = new T.Vector3(x0, y0, z0), B = new T.Vector3(x1, y1, z1), d = B.clone().sub(A), q = K.mesh(new T.CylinderGeometry(r1, r0, d.length(), 9), PR, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); q.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); return q; };
      const pall = (x, y, z, r, sx = 1, sy = 1, sz = 1) => { const q = K.mesh(new T.SphereGeometry(r, 12, 9), PR, x, y, z); q.scale.set(sx, sy, sz); return q; };
      for (const s of [-1, 1]) { cyl(s * .34, 2.95, .02, s * .26, 3.75, .04, .11, .14); cyl(s * .26, 3.75, .04, s * .17, 4.5, 0, .14, .2); pall(s * .35, 3, .08, .13, 1, .7, 1.6); cyl(s * .42, 5.5, -.02, s * .48, 4.92, .1, .14, .11); cyl(s * .48, 4.92, .1, s * .06, 4.66, .42, .11, .08); pall(s * .06, 4.64, .43, .09); pall(s * .42, 5.5, -.02, .17); }
      cyl(0, 4.3, 0, 0, 4.75, 0, .42, .29); cyl(0, 4.7, 0, 0, 5.55, -.02, .27, .41); pall(0, 5.45, 0, .34, 1.25, .75, .8);
      cyl(0, 3.8, -.04, 0, 4.55, 0, .52, .34); for (const [x, z] of [[-.4, .12], [-.14, .34], [.18, .32], [.42, .06], [.2, -.3], [-.24, -.3]]) cyl(x, 3.5, z, x * .85, 4, z * .85, .02, .13);
      cyl(0, 5.55, 0, 0, 5.8, .01, .1); pall(0, 5.98, .02, .2, .95, 1.15, 1); pall(0, 6.06, -.05, .23, 1, 1, 1); pall(0, 5.86, .12, .12, 1.1, 1, .8);
      K.box(-.075, 2.98, .41, .075, 4.4, .47, PR, false); K.box(-.3, 4.4, .39, .3, 4.5, .49, PR, false); cyl(0, 4.5, .44, 0, 4.82, .43, .045); pall(0, 4.86, .43, .085);
      for (const s of [-1, 1]) for (let i = 0; i < 6; i++) b(s * 3.6 - .25, -.3, -3 + i * 1.1, s * 3.6 + .25, .5, -2.3 + i * 1.1, 0x3f5c36, false);
      for (const s of [-1, 1]) K.takista(s * 3.6 - .3, -1, -3, s * 3.6 + .3, .9, 3.2);
      const leek = new T.Group(), kyynal = new T.Group(); K.g.add(leek, kyynal);
      const k = K.mesh(new T.CylinderGeometry(.07, .07, .18, 8), K.mat(0xb02c24), 0, .09, 2.75); kyynal.add(k);
      const l = new T.Mesh(new T.ConeGeometry(.035, .11, 6), new T.MeshBasicMaterial({ color: 0xffc860 })); l.position.set(0, .24, 2.75); leek.add(l);
      const lill = new T.Group(); K.g.add(lill); for (let i = 0; i < 5; i++) { const x = -.9 + i * .1, v = K.mesh(new T.CylinderGeometry(.012, .012, .7, 5), K.mat(0x3a6a2c), x, .26, 2.3); v.rotation.x = -1.35; lill.add(v); lill.add(K.mesh(new T.SphereGeometry(.06, 7, 5), K.mat(i % 2 ? 0xf4f2ec : 0x2c5aa0), x, .34, 1.97)); }
      for (const q of [leek, kyynal, lill]) K.lahti(q);
      kyynal.visible = leek.visible = !!o.kyynal; lill.visible = !!o.lill;
      K.tick((dt, t) => { if (leek.visible) l.scale.y = 1 + Math.sin(t * 5) * .12; });
      let meie = false; K.tick(() => { const g = G(), v = g?.varu, p = g?.P?.p; if (!v || !p) return; const q = !g.P.f && Math.hypot(p.x - 117330.6, p.z - 113413.8) < 12; if (q && !v.rahu) { v.rahu = meie = true; } else if (!q && meie) { v.rahu = meie = false; } });
      K.tegu({ id: 'vaikus', x: 0, z: 3.9, r: 1.3, label: 'Seisa hetk vaikselt', fn() { G().say(G().P, '...', 3.5); } });
      K.tegu({ id: 'kyynal', x: .9, z: 3, r: 1.1, on: () => !o.kyynal, label: 'Süüta küünal', fn() { o.kyynal = 1; kyynal.visible = leek.visible = true; G().say(G().P, '...', 2.5); } });
      K.tegu({ id: 'lill', x: -1, z: 3, r: 1.1, on: () => !o.lill, label: 'Pane lilled', fn() { o.lill = 1; lill.visible = true; G().say(G().P, '...', 2.5); } });
      K.tegu({ id: 'loe', x: -2.9, z: 1, r: 1.1, label: 'Loe aastaarve', fn() { G().say(G().P, 'vabadussõjas langenute mälestuseks', 3.5); } });
    },
    tapp: []
  });
}
