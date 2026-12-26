// Tartu, the small park by Ülikooli street: a bronze bust of a general on a tall red granite pedestal, flower beds, chain posts, benches; students dress him up. Frame: the middle of the pedestal, +z the face.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  Koht({
    id: 'tartu_park_byst', nimi: 'Büst pargis', x: 117263.5, z: 113831.8, a: 2.81, r: 12, kaugus: 200, etak: [], takso: [117249.7, 113839.9, -2.61],
    valis(K) {
      const G = () => K.G, o = K.o, V = TartuVM, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, PR = K.mat(0x4f6a58, { emissive: 0x0c120e }), KI = 0x9a6a60, HA = 0x8a8580, KU = 0xc9a03a;
      const b = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), s);
      K.mesh(new T.CylinderGeometry(3.6, 3.6, .1, 24), K.mat(0xb8ac98), 0, .01, 0);
      b(-1.15, -.5, -1.15, 1.15, .22, 1.15, HA, true); b(-.9, .22, -.9, .9, .44, .9, HA, true); b(-.65, .44, -.65, .65, .8, .65, KI, true); b(-.5, .8, -.5, .5, 2.7, .5, KI); b(-.64, 2.7, -.64, .64, 2.9, .64, HA); b(-.3, 2.9, -.3, .3, 3.05, .3, HA);
      b(-.34, 1.55, .5, .34, 2.25, .53, 0x3c4a40); for (const y of [1.72, 1.9, 2.08]) b(-.24, y, .53, .24, y + .05, .54, KU);
      V.pea(K, 0, 3.05, 0, PR, 1.15);
      for (const s of [-1, 1]) { const e = K.mesh(new T.CylinderGeometry(.13, .13, .06, 10), PR, s * .36, 3.4, 0); e.rotation.z = -s * .25; const l = K.mesh(new T.TorusGeometry(.3, .05, 6, 14, PI * .8), PR, s * .06, 1.2, .53); l.rotation.z = s * H2 - (s < 0 ? PI * .8 - PI : 0); }
      const post = []; for (let i = 0; i < 14; i++) { const a = i / 14 * PI * 2 + PI / 14; post.push([Math.sin(a) * 2.5, Math.cos(a) * 2.5, 0]); }
      for (let i = 0; i < 14; i++) { if (i == 13) continue; const [x0, z0] = post[i], [x1, z1] = post[(i + 1) % 14], a = Math.atan2(z0 - z1, x1 - x0); K.kastR((x0 + x1) / 2, (z0 + z1) / 2, a, Math.hypot(x1 - x0, z1 - z0) / 2, .02, .5, .54, K.mat(0x3a3834), false); }
      K.kobar('tartu_post', post);
      for (const s of [-1, 1]) for (const z of [-1.6, 1.6]) { const x = s * 1.6; K.mesh(new T.CylinderGeometry(.45, .5, .18, 10), K.mat(0x4a6a34), x, .12, z); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; K.mesh(new T.SphereGeometry(.07, 6, 4), K.mat(i % 2 ? 0xd8443a : 0xf2c83a), x + Math.sin(a) * .28, .27, z + Math.cos(a) * .28); } }
      for (const [x, z, a] of [[-4.2, 1, H2], [4.2, 1, -H2]]) { const y = maa(x, z); K.asi('pink', x, z, a, { y }); K.iste(x + Math.sin(a) * .05, z, a, { h: .45, y }); }
      const asjad = { muts: new T.Group(), sall: new T.Group(), prillid: new T.Group() };
      const os = (g, geo, c, x, y, z) => { const q = K.mesh(geo, K.mat(c), x, y, z); g.add(q); return q; };
      os(asjad.muts, new T.SphereGeometry(.22, 12, 6, 0, PI * 2, 0, H2), 0xc8342c, 0, 3.92, 0); os(asjad.muts, new T.SphereGeometry(.08, 8, 6), 0xf4f0e4, 0, 4.17, 0);
      os(asjad.sall, new T.TorusGeometry(.15, .07, 6, 14), 0x2a5aa8, 0, 3.6, 0).rotation.x = H2; os(asjad.sall, new T.BoxGeometry(.13, .5, .06), 0x2a5aa8, .14, 3.33, .28);
      for (const s of [-1, 1]) os(asjad.prillid, new T.TorusGeometry(.065, .016, 5, 12), 0x141414, s * .08, 3.87, .23); os(asjad.prillid, new T.BoxGeometry(.05, .016, .016), 0x141414, 0, 3.87, .23);
      for (const k in asjad) { K.g.add(asjad[k]); K.lahti(asjad[k]); asjad[k].visible = !!o[k]; }
      const uli = K.inimene({ x: 3.2, z: 2.6, y: maa(3.2, 2.6), a: -2.3, nimi: 'tudeng Mari', pose: 'seisab', jutt: ['meil on eksam, tema aitab', 'eelmine nädal tal olid ujumisprillid', 'kindral ei kaeba kunagi', 'sall on külma vastu, ausalt'], look: { age: 21, female: 1, top: 0x8a3a6a, hair: 0xb0803a } });
      K.inimene({ x: -3.1, z: 2.9, y: maa(-3.1, 2.9), a: 2.2, nimi: 'tudeng Siim', pose: 'seisab', jutt: ['ma olen valves, keegi ei näinud midagi', 'sessi ajal ta saab rohkem riideid kui mina', 'kui mütsi paned, saad arvestuse', 'tegelt ma ei õpi siin'], look: { age: 22, top: 0x3a5a3a, hair: 0x3a2a1a, glasses: 1 } });
      const pane = (id, x, label, lause, vastus) => K.tegu({ id, x, z: 1.6, r: 1.3, on: () => !o[id], label, fn() { o[id] = 1; asjad[id].visible = true; G().fx?.('pick'); G().say(G().P, lause, 2.4); G().hiljem(1.8, () => G().say(uli, vastus, 2.4)); if (!o['p_' + id]) { o['p_' + id] = 1; G().add(30, 'riietasid büsti'); } } });
      pane('muts', 0, 'Pane talle müts', 'kõrvad külmetavad ju', 'jõuluvana on teenistuses');
      pane('sall', -1.5, 'Seo sall kaela', 'ära haigeks jää', 'nüüd ta on meie mees');
      pane('prillid', 1.5, 'Pane talle prillid', 'nüüd näeb targem välja', 'professor valmis');
      K.tegu({ id: 'ara', x: 0, z: -2.9, r: 1.4, on: () => o.muts || o.sall || o.prillid, label: 'Võta riided ära', fn() { for (const k in asjad) { o[k] = 0; asjad[k].visible = false; } G().say(G().P, 'koristaja tuleb, kiiresti', 2.2); } });
      K.tegu({ id: 'au', x: 0, z: 3.1, r: 1.1, label: 'Anna au', fn() { G().say(G().P, K.pick(['härra kindral', 'vabalt, ma ise ka', 'kas tohib istuda v']), 2.2); } });
    },
    tapp: []
  });
}
