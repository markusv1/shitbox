// Keila's middle: the round paved spot in the park where the paths meet, a fountain with slow jets, benches, flower beds, an ice cream cart and pigeons. Frame: the fountain, +z south.
{
  const T = THREE, PI = Math.PI;
  Koht({
    id: 'keila_keskvaljak', nimi: 'Keila keskväljak', x: -18039, z: 13451, a: 0, r: 22, kaugus: 250, takso: [-18041, 13401, 1.30],
    valis(K) {
      const G = () => K.G, o = K.o, M = c => K.mat(c), W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      const heli = n => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8);
      const kast = (x0, x1, z0, z1, y0, y1, c, solid = false) => { const y = maa((x0 + x1) / 2, (z0 + z1) / 2); K.box(x0, y + y0, z0, x1, y + y1, z1, M(c), solid); };
      // paving in rings on the ground
      for (const [r, n, w, c] of [[5, 22, .75, 0xbcb4a4], [6.6, 30, .72, 0x9c9488], [8.2, 36, .75, 0xbcb4a4]]) for (let i = 0; i < n; i++) { const a = i / n * PI * 2, x = Math.sin(a) * r, z = Math.cos(a) * r; K.kastR(x, z, a, w, .82, maa(x, z) - .4, maa(x, z) + .05, M(c), false); }
      // the basin, the bowl and the jets
      const y = maa(0, 0); K.mesh(new T.CylinderGeometry(3.4, 3.6, .9, 24, 1, true), M(0xa8a298), 0, y + .15, 0); K.mesh(new T.TorusGeometry(3.4, .18, 6, 28).rotateX(PI / 2), M(0xc8c2b4), 0, y + .6, 0); K.mesh(new T.CircleGeometry(3.35, 24).rotateX(-PI / 2), K.mat(0x4a90b0, { emissive: 0x103038 }), 0, y + .48, 0);
      K.mesh(new T.CylinderGeometry(.25, .4, 1.4, 10), M(0xa8a298), 0, y + .9, 0); K.mesh(new T.CylinderGeometry(1, .35, .35, 14), M(0xc8c2b4), 0, y + 1.7, 0);
      K.ring(0, 0, 3.55, y - 1, y + .7);
      const vesi = K.mat(0xd8f0ff, { emissive: 0x406878 }), joad = [[0, 0, 1.3]]; for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; joad.push([Math.sin(a) * 2.3, Math.cos(a) * 2.3, .8]); }
      const J = joad.map(([x, z, h], i) => { const g = new T.Group(); g.position.set(x, y + (i ? .5 : 1.85), z); K.g.add(g); K.mesh(new T.ConeGeometry(.09, h, 6).translate(0, h / 2, 0), vesi, 0, 0, 0, g); K.mesh(new T.SphereGeometry(.1, 6, 4), vesi, 0, h, 0, g); K.lahti(g); return g; });
      K.tick((dt, t) => J.forEach((g, i) => g.scale.y = .8 + .25 * Math.sin(t * 2.2 + i * .9)));
      // benches round about, flower beds and lamps
      for (const a of [PI / 4, PI * 3 / 4, -PI / 4, -PI * 3 / 4]) { const x = Math.sin(a) * 7.2, z = Math.cos(a) * 7.2, h = maa(x, z), at = (u, v) => [x + u * Math.cos(a) + v * Math.sin(a), z - u * Math.sin(a) + v * Math.cos(a)];
        K.kastR(x, z, a, 1.1, .3, h + .4, h + .48, M(0x7a5432)); K.kastR(...at(0, .3), a, 1.1, .04, h + .55, h + .95, M(0x7a5432), false); for (const u of [-1, 1]) K.kastR(...at(u, 0), a, .05, .26, h - .2, h + .4, M(0x2c2a28), false); K.iste(...at(0, -.02), a + PI, { h: .48, y: h });
        const b = a + .42, bx = Math.sin(b) * 9.8, bz = Math.cos(b) * 9.8, bh = maa(bx, bz); K.kastR(bx, bz, b, 1.2, .55, bh - .2, bh + .3, M(0x6a5a48)); for (let k = 0; k < 9; k++) K.mesh(new T.SphereGeometry(.19, 6, 4), M([0xd83a4a, 0xf0c030, 0xb060c0][k % 3]), bx + (k - 4) * .25 * Math.cos(b), bh + .42, bz - (k - 4) * .25 * Math.sin(b));
        const lx = Math.sin(a - .4) * 9.6, lz = Math.cos(a - .4) * 9.6, lh = maa(lx, lz); K.box(lx - .07, lh, lz - .07, lx + .07, lh + 3.4, lz + .07, M(0x2c2a28)); K.mesh(new T.SphereGeometry(.25, 8, 6), K.mat(0xfff2c8, { emissive: 0x6a5a28 }), lx, lh + 3.55, lz); }
      // the ice cream cart and its seller
      { const cx = 7.6, cz = -.2; kast(cx - .55, cx + .55, cz - 1, cz + 1, .35, 1.15, 0xf0e0e8, true); kast(cx - .58, cx + .58, cz - 1.03, cz + 1.03, 1.15, 1.22, 0xd86080); for (const d of [-.7, .7]) { K.mesh(new T.CylinderGeometry(.35, .35, 1.25, 10).rotateZ(PI / 2), M(0x2c2a28), cx, maa(cx, cz) + .35, cz + d); }
        kast(cx - .03, cx + .03, cz + .97, cz + 1.03, 1.2, 2.5, 0xd8d8d8); K.mesh(new T.ConeGeometry(1.5, .55, 8), M(0xd86080), cx, maa(cx, cz) + 2.7, cz + .7);
        const q = K.silt('JÄÄTIS', 1.4, .42, { bg: '#f8e8a0', fg: '#8a2040' }); q.position.set(cx - .57, maa(cx, cz) + .78, cz); q.rotation.y = -PI / 2; K.g.add(q); K.lahti(q);
        const myyja = K.inimene({ x: 8.7, z: -.2, y: maa(8.7, -.2), a: -PI / 2, nimi: 'jäätisemüüja Kertu', pose: 'seisab', jutt: ['vanilli on, teisi ka väidetavalt', 'sulab kiiremini kui palk', 'purskkaev pole joogivesi', 'talvel müün sama asja soojalt'], look: { top: 0xe86a8a, hair: 0xe0c060, age: 22, female: 1 } });
        K.tegu({ id: 'jaatis', x: 6.2, z: -.2, y: maa(6.2, 0), r: 1.3, label: 'Osta jäätist (2 €)', fn: () => { const g = G(); if (!g.maksa?.(2)) return g.say(myyja, 'raha enne, siis pall', 2.4); g.fx?.('gulp'); const n = o.jaatis = (o.jaatis || 0) + 1; g.say(g.P, ['külm otsaette', 'vanilje. klassika', 'teine pall läks maha', 'aju külmus'][(n - 1) % 4], 2.4); if (n == 1) g.add(60, 'sõid Keila jäätist'); } }); }
      K.tegu({ id: 'munt', x: 0, z: 4.2, y: maa(0, 4.2), r: 1.3, label: 'Viska münt purskkaevu (1 €)', fn: () => { const g = G(); if (!g.maksa?.(1)) return g.say(g.P, 'soovin münti', 2); heli('klirin'); g.say(g.P, K.pick(['soovisin: õlut', 'soovisin: uut opelit', 'soovisin midagi. ei ütle']), 2.6); if (!o.munt) { o.munt = 1; g.add(50, 'soovisid midagi ära'); } } });
      K.tegu({ id: 'jalad', x: -4.3, z: 0, y: maa(-4.3, 0), r: 1.3, label: 'Kasta jalad vette', fn: () => { const g = G(); g.say(g.P, K.pick(['AAAH. külm', 'sokid jäid jalga', 'kalu pole. kontrollisin']), 2.4); if (g.S) g.S.stress = Math.max(0, (g.S.stress || 0) - 10); if (!o.jalad) { o.jalad = 1; g.add(40, 'jahutasid jalgu purskkaevus'); } } });
      // the pigeons hop away
      const tuvid = []; for (let i = 0; i < 6; i++) { const x = -3 + i * .7 + (i % 2) * .3, z = -5.4 - (i % 3) * .5, g = new T.Group(); g.position.set(x, maa(x, z) + .05, z); g.rotation.y = i * 2.1; K.g.add(g); K.mesh(new T.SphereGeometry(.13, 7, 5).scale(.8, .8, 1.35), M(0x7a808c), 0, .14, 0, g); K.mesh(new T.SphereGeometry(.07, 6, 4), M(0x565c68), 0, .27, .13, g); K.lahti(g); tuvid.push({ g, y: g.position.y, x, k: 0 }); }
      K.tick((dt, t) => tuvid.forEach((q, i) => { if (q.k > 0) { q.k = Math.max(0, q.k - dt); q.g.position.y = q.y + Math.sin(q.k / 3 * PI) * 3; q.g.position.x = q.x + Math.sin(q.k / 3 * PI) * (i - 2.5); } else q.g.rotation.x = Math.max(0, Math.sin(t * 3 + i * 2)) * .4; }));
      K.tegu({ id: 'tuvid', x: -1.2, z: -6.4, y: maa(-1.2, -6.4), r: 1.6, label: 'Aja tuvid lendu', fn: () => { const g = G(); tuvid.forEach(q => q.k = 3); g.say(g.P, K.pick(['KSSS', 'lennake koju', 'see oli minu pirukas']), 2); if (!o.tuvi) { o.tuvi = 1; g.add(30, 'hirmutasid tuvisid'); } } });
    }, tapp: []
  });
}
