// Rakvere tammik: a ring of very old thick oaks off Tammiku tn with acorns, a path, benches, a board, a squirrel and a signpost to Palermo. Frame: the middle of the glade, +z south.
{
  const T = THREE, PI = Math.PI;
  // x, z, size
  const TAMMED = [[-9, -8, 1.2], [2, -12, 1], [11, -6, .9], [13, 7, 1.15], [1, 12, .95], [-11, 8, 1.05], [-15, -1, .8]];
  Koht({
    id: 'rakvere_tammik', nimi: 'Rakvere tammik', x: 91796, z: 7905, a: 0, r: 25, kaugus: 250, takso: [91873, 7932, 0], tapp: [],
    valis(K) {
      const G = () => K.G, o = K.o, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, M = c => K.mat(c);
      const tegu = (id, x, z, label, fn, r = 1.5) => K.tegu({ id: 'tammik_' + id, x, z, y: maa(x, z), r, label, fn });
      const osa = (geo, c, x, y, z, rx = 0, ry = 0, rz = 0) => { const m = K.mesh(geo, M(c), x, y, z); m.rotation.set(rx, ry, rz, 'YXZ'); return m; };
      TAMMED.forEach(([x, z, s], i) => {
        const h = maa(x, z);
        osa(new T.CylinderGeometry(.55 * s, .85 * s, 5 * s, 9), 0x5a4a38, x, h + 2.4 * s, z);
        for (let k = 0; k < 4; k++) { const a = k * 1.6 + i; osa(new T.CylinderGeometry(.12 * s, .3 * s, 3.8 * s, 6), 0x52432f, x + Math.sin(a) * 1.3 * s, h + 5.6 * s, z + Math.cos(a) * 1.3 * s, .72, a); osa(new T.IcosahedronGeometry(2.4 * s, 1).scale(1.15, .72, 1.15), k % 2 ? 0x4f7a2c : 0x5c8a34, x + Math.sin(a) * 2.6 * s, h + (7.2 + k % 2) * s, z + Math.cos(a) * 2.6 * s); }
        osa(new T.IcosahedronGeometry(2.9 * s, 1).scale(1.2, .8, 1.2), 0x67903a, x, h + 9 * s, z);
        K.ring(x, z, .8 * s, h - 1, h + 5);
      });
      // the path round the glade
      for (let i = 0; i < 40; i++) { const a = i / 40 * PI * 2, x = Math.sin(a) * 6.5, z = Math.cos(a) * 6.5; osa(new T.CylinderGeometry(.75, .75, .04, 8), 0xb09a70, x, maa(x, z) + .02 + (i % 2) * .004, z); }
      for (const [x, z, a] of [[-4.6, -2, PI / 2], [4.6, 2, -PI / 2]]) { const h = maa(x, z); K.asi('pink', x, z, a, { y: h }); K.iste(x, z, a, { h: .48, y: h }); }
      { const h = maa(8, 3.2); for (const x of [7.4, 8.6]) K.box(x - .06, h - .3, 3.14, x + .06, h + 1.7, 3.26, M(0x5a4028)); const s = K.silt('RAKVERE TAMMIK\nvanim vend: 220\nära nikerda', 1.6, 1.1, { bg: '#2e4a2a', fg: '#f0e8d0' }); s.position.set(8, h + 1.2, 3.27); K.box(7.2, h + .65, 3.18, 8.8, h + 1.75, 3.25, M(0x5a4028), false); }
      { const h = maa(7, -2.5); K.box(6.95, h - .3, -2.55, 7.05, h + 2, -2.45, M(0x5a4028)); const s = K.silt('PALERMO →\nmitte see', 1.3, .6, { bg: '#e8e0c8', fg: '#2a2a2a' }); s.position.set(7, h + 1.75, -2.43); }
      tegu('palermo', 7, -1.6, 'Loe viita', () => { const g = G(); g.say(g.P, o.pal ? 'ikka mitte see' : 'Itaaliasse on siit kaks tuhat', 2.6); o.pal = 1; });
      TAMMED.slice(0, 3).forEach(([x, z, s], i) => { const d = Math.hypot(x, z), X = x - x / d * (1.3 * s), Z = z - z / d * (1.3 * s); tegu('kalli' + i, X, Z, 'Kallista tamme', () => { const g = G(); g.say(g.P, ['käed ei ulatu ümber', 'puu on soe. imelik', 'ta on vanem kui su võlad'][i], 2.6); g.varu?.elu?.lahe(10); if (!(o.kalli ||= []).includes(i)) { o.kalli.push(i); g.add(30, 'kallistasid tamme'); } }, 1.3); });
      tegu('toru', -1.5, 8.5, 'Korja tõrusid', () => { const g = G(), n = o.toru = (o.toru || 0) + 1; g.fx?.('pick'); g.say(g.P, n > 5 ? 'taskud on täis' : 'tõru number ' + n, 2); if (n == 5) g.add(60, 'kogusid viis tõru'); }, 1.6);
      // a squirrel that runs round the biggest trunk
      const orav = new T.Group(); for (const [geo, x, y, z] of [[new T.SphereGeometry(.13, 8, 6).scale(1, 1, 1.5), 0, 0, 0], [new T.SphereGeometry(.09, 8, 6), 0, .08, .2], [new T.SphereGeometry(.11, 8, 6).scale(.8, 1.9, .8), 0, .18, -.22]]) { const m = K.mesh(geo, M(0xb0602a), x, y, z); orav.add(m); } K.g.add(orav); K.lahti(orav);
      const [ox, oz, os] = TAMMED[3], oh = maa(ox, oz); let kiire = 0;
      K.tick((dt, t) => { kiire = Math.max(0, kiire - dt); const a = t * (kiire ? 3 : .35); orav.position.set(ox + Math.sin(a) * .86 * os, oh + 1.6 + Math.sin(a * 2) * .3 + kiire * .5, oz + Math.cos(a) * .86 * os); orav.rotation.y = a + PI / 2; });
      tegu('orav', ox - 2, oz - 1.2, 'Hüüa oravat', () => { const g = G(); kiire = 4; g.say(g.P, K.pick(['kõtsu kõtsu', 'mul pole pähkleid', 'tule siia, punane']), 2.2); if (!o.orav) { o.orav = 1; g.add(40, 'ehmatasid orava üles'); } }, 2);
    }
  });
}
