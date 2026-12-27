// The hangar on the west apron of Tallinn airport: a hall for the 737 and its paint, and an open shed where the Opel and Kerb's Lada get their wings (l4/osad/tuunimine.js). Frame: +z looks south to the taxiway.
// TUUNIMINE below is where a car has to stand, in the metres of the frame.
(() => {
  const T = THREE, KO = { x: 3985, z: 1190 };
  Koht({ id: 'lennukiangaar', nimi: 'Lennukiangaar', x: KO.x, z: KO.z, a: 0, r: 98, kaugus: 900, etak: [], jata: true, takso: [KO.x + 30, KO.z + 44, 0], tapp: [],
    valis(K) {
      const m = K.mat, sein = m(0x9fb0ba), triip = m(0xd8262b), tume = m(0x3a4148), kollane = m(0xf2c230), hall = m(0x7d858b), W = World, y0 = -1.2, v = (x0, a0, z0, x1, a1, z1, q, s = true) => K.box(x0, a0, z0, x1, a1, z1, q, s);
      // the hall: 46 wide, 42 deep, open to the south
      v(-23, y0, -22, 23, 13, -21.5, sein); v(-23, y0, -22, -22.5, 13, 20, sein); v(22.5, y0, -22, 23, 13, 20, sein); v(-23.4, 13, -22.4, 23.4, 13.6, 20.6, tume); v(-23, 11.4, 19.4, 23, 13, 20.4, triip, false); for (let z = -15; z < 20; z += 8) { v(-22.5, 12.4, z, 22.5, 12.9, z + .4, hall, false); for (const s of [-1, 1]) v(s * 22.4 - .2, y0, z, s * 22.4 + .2, 12.9, z + .4, hall, false); }
      for (const s of [-1, 1]) { v(s * 23.05 - .06, 2, -21, s * 23.05 + .06, 3, 19.5, triip, false); }
      const silt = (t, w, h, x, y, z, a, o) => { const q = K.silt(t, w, h, o); q.position.set(x, y, z); q.rotation.y = a; K.g.add(q); return q; };
      silt('LAUDUR AIRWAYS TEHNIKA', 26, 1.4, 0, 12.2, 20.46, 0, { bg: '#d8262b', fg: '#fff' }); silt('SIIN SAAB LENNUKIT VÄRVIDA', 15, 1.8, -13.5, 9.2, -21.42, 0, { bg: '#f2c230', fg: '#241a12' }); silt('SIIN SAAB VÄRVIDA', 3.4, .8, 20.2, 2.6, 20.6, 0, { bg: '#f2c230', fg: '#241a12' }); v(18.4, y0, 20.3, 22, 3.1, 20.5, kollane);
      // paint: tins, a compressor, a ladder on wheels
      const VARV = [0xe0383a, 0x7cc6ea, 0x7c1a2c, 0x103f94, 0xf2c230]; for (let i = 0; i < 14; i++) K.cyl && (() => { const c = new T.Mesh(new T.CylinderGeometry(.28, .28, .6, 12), m(VARV[i % 5])); c.position.set(16 + i % 5 * .7, .3 + (i / 5 | 0) * .6 - .1, -19 + (i / 5 | 0) * .1); K.g.add(c); })(); K.takista(15.6, -1, -19.4, 19.2, 1.4, -18.5);
      for (const s of [-1, 1]) for (let i = 0; i < 6; i++) v(s * 13 - .6, i * .55, 8 - i * .4, s * 13 + .6, i * .55 + .08, 8.4 - i * .4, kollane, false);
      // the shed: a back wall, two sides, a roof; bottles of gas and a bench
      v(72, y0, -9, 90, 6, -8.6, sein); v(72, y0, -9, 72.4, 6, 8, sein); v(89.6, y0, -9, 90, 6, 8, sein); v(71.6, 6, -9.4, 90.4, 6.4, 8.6, tume); silt('TÖÖKODA: TIIVAD AUTOLE', 15, 1.3, 81, 5.3, 8.72, 0, { bg: '#241a12', fg: '#f2c230' }); v(73, 4.6, 8.4, 89, 6, 8.6, tume, false); silt('TOO SIIA OPEL VÕI KERBI LADA', 9, .9, 81, 4, -8.52, 0, { bg: '#f2c230', fg: '#241a12' });
      v(74, y0, -8.2, 80, .95, -7, hall); for (const [x, c] of [[86.6, 0x2f6fb0], [87.3, 0xb8c0c6]]) { const q = new T.Mesh(new T.CylinderGeometry(.24, .24, 1.6, 12), m(c)); q.position.set(x, .8, -7.8); K.g.add(q); } K.takista(86.2, -1, -8.2, 87.7, 1.8, -7.4);
      const maa = (x, z) => W.ground(KO.x + x, KO.z + z) - K.raam.y + .035; for (const [x0, z0, x1, z1] of [[77.4, -5, 77.6, 6], [84.4, -5, 84.6, 6], [77.4, 5.8, 84.6, 6]]) { const g = new T.PlaneGeometry(x1 - x0, z1 - z0, 1, 6).rotateX(-Math.PI / 2).translate((x0 + x1) / 2, 0, (z0 + z1) / 2), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, maa(p.getX(i), p.getZ(i))); K.g.add(new T.Mesh(g, kollane)); }
    } });
})();
