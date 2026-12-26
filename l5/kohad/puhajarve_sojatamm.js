// Pühajärve sõjatamm: the old oak by the pond, seven metres round with an iron band on the trunk, the legend stone, a low rail and benches. Frame: the trunk, +z south.
{
  const T = THREE, PI = Math.PI, X0 = 103136, Z0 = 151528;
  const KOOR = 0x5a4634, LEHT = [0x3f6a30, 0x4c7a34, 0x35602c], PU = 0x8a6840;
  const maa = (x, z) => World.ground(X0 + x, Z0 + z) - World.ground(X0, Z0);
  Koht({
    id: 'puhajarve_sojatamm', nimi: 'Pühajärve sõjatamm', x: X0, z: Z0, a: 0, r: 16, kaugus: 350, jata: true, takso: [103083, 151429.5, 2.06],
    valis(K) {
      const g = () => K.G, o = K.o, V = (x, y, z) => new T.Vector3(x, y, z);
      const oks = (p, q, r0, r1) => { const d = q.clone().sub(p), m = K.mesh(K.cyl(r1, r0, d.length(), 8), K.mat(KOOR), (p.x + q.x) / 2, (p.y + q.y) / 2, (p.z + q.z) / 2); m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); };
      oks(V(0, -.6, 0), V(0, 1.2, 0), 1.6, 1.15); oks(V(0, 1.2, 0), V(.1, 7, 0), 1.15, .85); oks(V(.1, 7, 0), V(.3, 15, .2), .8, .3);
      for (let i = 0; i < 7; i++) { const a = i * .9, x = Math.sin(a), z = Math.cos(a); oks(V(x * 1.3, -.4, z * 1.3), V(x * .7, .9, z * .7), .35, .2); oks(V(x * 1.9, maa(x * 2, z * 2) - .1, z * 1.9), V(x * 1.2, .1, z * 1.2), .08, .3); }
      const tipud = [[-6.5, 10, 1], [6, 11, -2], [1, 12, 6.5], [-2, 13, -6], [5, 15, 3], [-4.5, 16, 2], [0, 19, 0], [3, 17, -3.5]];
      tipud.forEach(([x, y, z], i) => { if (i < 6) oks(V(0, 5 + i * .9, 0), V(x, y, z), .5, .14); const n = K.mesh(new T.IcosahedronGeometry(i == 6 ? 4.2 : 3.4, 1), K.mat(LEHT[i % 3]), x, y + 1, z); n.scale.y = .72; n.rotation.y = i; });
      for (const [x, y, z] of [[-4, 13, 5], [4.5, 13.5, -5], [7, 13, 2], [-7, 13, -2.5]]) { const n = K.mesh(new T.IcosahedronGeometry(2.4, 1), K.mat(LEHT[(x > 0) + 1]), x, y, z); n.scale.y = .7; }
      K.mesh(K.cyl(1.06, 1.09, .22, 14), K.mat(0x34363a), .04, 2.9, 0);
      K.ring(0, 0, 1.45, -1, 6);
      for (let i = 0; i < 16; i++) { const a = i / 16 * PI * 2, x = Math.sin(a) * 4.4, z = Math.cos(a) * 4.4; if (i == 0 || i == 15 || i == 1) continue; const y = maa(x, z); K.box(x - .07, y - .2, z - .07, x + .07, y + .75, z + .07, K.mat(PU)); const b = a + PI / 16; if (i < 14) K.kastR(Math.sin(b) * 4.32, Math.cos(b) * 4.32, b, .8, .05, maa(Math.sin(b) * 4.3, Math.cos(b) * 4.3) + .55, maa(Math.sin(b) * 4.3, Math.cos(b) * 4.3) + .68, K.mat(PU)); }
      { const x = 3.4, z = 5.4, y = maa(x, z), k = K.mesh(new T.DodecahedronGeometry(.75), K.mat(0x8c8a84), x, y + .35, z); k.scale.set(1.1, 1, .6); K.ring(x, z, .7, y - 1, y + 1);
        const s = K.silt('SÕJATAMM\n1841 mäss mõisa vastu', 1.2, .55, { bg: '#77756f', fg: '#f2efe6' }); s.position.set(x, y + .55, z + .5);
        K.tegu({ id: 'kivi', x, z: z + 1.3, y, r: 1.2, label: 'Loe kivi', fn: () => { g().say(g().P, K.pick(['1841 tõusid talumehed mõisa vastu', 'ümbermõõt seitse meetrit. peaaegu', 'vanust mitusada aastat, ei ütle täpselt', 'nimi on mässust, mitte tamme iseloomust']), 2.8); if (!o.kivi) { o.kivi = 1; g().add(30, 'lugesid tamme lugu'); } } }); }
      K.tegu({ id: 'kallista', x: 0, z: 2.2, y: maa(0, 2.2), r: 1.2, label: 'Kallista tamme', fn: () => { const G = g(); G.cheer?.(G.P); G.say(G.P, K.pick(['käed ei ulatu ümber', 'viis meest oleks vaja', 'ta ei kallista vastu', 'koor kratsib, aga hea']), 2.4); if (!o.kalli) { o.kalli = 1; G.add(60, 'kallistasid sõjatamme'); } } });
      K.tegu({ id: 'toru', x: -2.6, z: 2.6, y: maa(-2.6, 2.6), r: 1.2, label: 'Korja tammetõru', fn: () => { const G = g(); if (G.item) { G.item.sojatoru ||= { n: 'tammetõru', joob: 0, make: () => { const m = new T.Group(); m.add(new T.Mesh(new T.SphereGeometry(.05, 8, 6), K.mat(0xa87a34))); return m; } }; G.take('sojatoru'); } G.say(G.P, K.pick(['istutan koju. millalgi', 'väike tamm taskus', 'orav vaatas pahaselt']), 2.2); } });
      for (const [x, z, a] of [[-6.2, 2, PI / 2], [6.2, 1, -PI / 2]]) { const y = maa(x, z); K.asi('pink', x, z, a, { y }); K.iste(x, z, a, { h: .45, y }); }
      { const x = -3.4, z = 6; const m = K.inimene({ x, z, y: maa(x, z), a: .2, nimi: 'matkajuht Siiri', jutt: ['see tamm on näinud kõike', 'vöö hoiab teda koos, nagu mind', 'palun mitte ronida', 'järv on sealsamas, ära eksi', 'mõni pildistab, mõni pissib. ära pissi'], look: { top: 0x3f7a4a, hair: 0x8a5a2a, age: 45, female: 1 } });
        K.tegu({ id: 'legend', x: x + 1.2, z: z + .8, y: maa(x + 1.2, z + .8), r: 1.2, label: 'Küsi legendi', fn: () => g().say(m, K.pick(['talumehed said peksa, tamm jäi', 'öeldakse, et okste all peeti nõu', 'kes kolm korda ümber käib, saab janu', 'mõisnik ei tulnud kunagi kallistama']), 3) }); }
    },
    kauge(K) { K.mesh(K.cyl(.8, 1.3, 9, 6), K.mat(KOOR), 0, 4, 0); const n = K.mesh(new T.IcosahedronGeometry(9, 1), K.mat(LEHT[0]), 0, 14, 0); n.scale.y = .7; }
  });
}
