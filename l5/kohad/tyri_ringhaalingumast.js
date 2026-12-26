// The yard of the broadcasting museum at Türi: a small model of the radio mast (the real one is gone) and an open booth with an old microphone to read the news from. Frame: the foot of the model, +z to the road.
{
  const T = THREE, PI = Math.PI;
  Koht({
    id: 'tyri_ringhaalingumast', nimi: 'Türi raadiomast', x: 40594, z: 68851, a: -1.67, r: 14, kaugus: 250, takso: [40598, 68819, 1.6],
    valis(K) {
      const W = K.G?.W, c = K.mat, G = () => K.G, o = K.o, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, B = (x0, y0, z0, x1, y1, z1, m, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(m), s);
      // a red and white lattice mast, a copy about ten times smaller
      const y = maa(-3, -1), H = 16, post = (p, q, r, col) => { const d = new T.Vector3().subVectors(q, p), m = K.mesh(new T.CylinderGeometry(r, r, d.length(), 4), c(col), (p.x + q.x) / 2, (p.y + q.y) / 2, (p.z + q.z) / 2); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); };
      const P = (i, k) => { const w = .8 - k / H * .65, a = i * PI / 2 + PI / 4; return new T.Vector3(-3 + Math.cos(a) * w, y + k, -1 + Math.sin(a) * w); };
      for (let s = 0; s < 8; s++) { const k = s * 2, col = s % 2 ? 0xe8e6e0 : 0xc0362a; for (let i = 0; i < 4; i++) { post(P(i, k), P(i, k + 2), .045, col); post(P(i, k), P(i + 1, k + 2), .022, col); post(P(i, k + 2), P(i + 1, k + 2), .022, col); } }
      post(new T.Vector3(-3, y + H, -1), new T.Vector3(-3, y + H + 2, -1), .03, 0x50565c);
      B(-4, y - .4, -2, -2, y + .15, 0, 0x8a877e, true); K.takista(-3.9, y, -1.9, -2.1, y + 3, -.1);
      // the news booth: a board floor on the lawn, a table, the microphone, a red lamp
      const h = maa(2, 0) + .12; B(.4, h - .9, -1.6, 3.6, h, 1.6, 0x7a5232); K.pind(.4, -1.6, 3.6, 1.6, h);
      B(.4, h, -1.6, 3.6, h + 2.6, -1.45, 0x3a4a6a, true); for (const x of [.4, 3.45]) B(x, h, 1.45, x + .15, h + 2.6, 1.6, 0x6a4228, true); B(.2, h + 2.6, -1.8, 3.8, h + 2.76, 1.8, 0x8a3f30);
      B(1.3, h + .72, -.5, 2.7, h + .8, .2, 0x6a4228, true); for (const x of [1.4, 2.5]) B(x, h, -.4, x + .1, h + .72, -.3, 0x3a2a1c);
      K.mesh(new T.CylinderGeometry(.025, .025, .3, 6), c(0x2c2c30), 2, h + .95, -.1); K.mesh(new T.TorusGeometry(.13, .03, 6, 12), c(0xb8bcc0), 2, h + 1.22, -.1); K.mesh(new T.CylinderGeometry(.08, .08, .05, 10), c(0x3a3a40), 2, h + 1.22, -.1).rotation.x = PI / 2;
      const M = K.tex(512, 128, g => { g.fillStyle = '#e8e0c8'; g.fillRect(0, 0, 512, 64); g.fillStyle = '#b8231a'; g.fillRect(0, 64, 512, 64); g.font = 'bold 40px Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#20262c'; g.fillText('MAST 196 m (koopia)', 256, 34, 490); g.fillStyle = '#fff'; g.fillText('EETRIS', 256, 98); });
      const silt = (alu, x, yy, z, w, hh) => { const q = new T.PlaneGeometry(w, hh), uv = q.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setY(k, uv.getY(k) / 2 + alu); K.mesh(q, M, x, yy, z); };
      silt(0, 2, h + 2.2, -1.44, 1.6, .4); silt(.5, -3, y + .55, .9, 2, .25); B(-3.05, y - .2, .85, -2.95, y + .42, .89, 0x50565c);
      const UUDIS = ['TÄHELEPANU, siin Türi!', 'opel nähtud. sõidab veel', 'ilm: pilves, õlu jahe', 'lehm leidis tee koju', 'Kerbil on uus müts', 'uudised läbi. tsau'];
      K.tegu({ id: 'uudised', x: 2, z: 1, y: h, r: 1.3, label: 'Loe uudiseid eetrisse', fn() { const g = G(), n = o.uudis = (o.uudis || 0) + 1; g.varu?.helid?.mangi('klirin', g.P.p.x, g.P.p.z, .8); g.say(g.P, UUDIS[(n - 1) % UUDIS.length], 2.8); if (n == 1) g.add(60, 'lugesid Türil uudiseid'); if (n == 6) g.add(80, 'vedasid terve saate välja'); } });
      K.tegu({ id: 'mast', x: -3, z: 2.2, y, r: 1.5, label: 'Vaata masti', fn() { const g = G(); g.say(g.P, K.pick(['päris oli kümme korda pikem', 'kukal jäi kangeks', 'siit sai terve maa kuulda']), 2.8); } });
    }
  });
}
