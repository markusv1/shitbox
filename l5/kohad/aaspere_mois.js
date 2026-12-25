// Aaspere manor: the long yellow classicist house stays, with its middle risalit given six white columns and a pediment; in front a park lawn with an obelisk, benches and a gardener. Frame: the front door, +z out of the house (west).
{
  const T = THREE, PI = Math.PI;
  const silt = (K, t, w, h, x, y, z, ry, o) => { const m = K.silt(t, w, h, o); m.position.set(x, y, z); m.rotation.y = ry || 0; return m; };
  Koht({
    id: 'aaspere_mois', nimi: 'Aaspere mõis', x: 79393.2, z: -1106.3, a: 4.8, r: 55, kaugus: 420, jata: true, takso: [79381, -1095, -3.02],
    valis(K) {
      const G = () => K.G, maa = (x, z) => G()?.W?.ground ? G().W.ground(...K.linna(x, z)) - K.g.position.y : 0, M = c => K.mat(c), VA = 0xf2eee2, o = K.o;
      // portico
      for (let i = 0; i < 6; i++) { const x = -6 + i * 2.4, h = maa(x, 2.2); K.mesh(new T.CylinderGeometry(.27, .34, 5.6 - h, 10), M(VA), x, (5.6 + h) / 2, 2.2); K.box(x - .45, h - .2, 1.75, x + .45, h + .25, 2.65, M(0xc8c2b2), false); K.box(x - .4, 5.6, 1.8, x + .4, 5.85, 2.6, M(VA), false); K.ring(x, 2.2, .38, h - 1, 6); }
      K.box(-6.7, 5.85, 0, 6.7, 6.7, 2.7, M(VA), false);
      { const P = [], kolm = (a, b, c) => P.push(...a, ...b, ...c); kolm([-6.9, 6.7, 2.75], [6.9, 6.7, 2.75], [0, 8.9, 2.75]); const nel = (a, b, c, d) => { kolm(a, b, c); kolm(a, c, d); }; const g = l => { const q = new T.BufferGeometry(); q.setAttribute('position', new T.Float32BufferAttribute(l, 3)); q.computeVertexNormals(); return q; };
        K.mesh(g(P.splice(0)), M(0xe8c878)); nel([0, 8.9, 2.9], [0, 8.9, 0], [-7.1, 6.7, 0], [-7.1, 6.7, 2.9]); nel([0, 8.9, 0], [0, 8.9, 2.9], [7.1, 6.7, 2.9], [7.1, 6.7, 0]); K.mesh(g(P), M(0x8a4a3a)); }
      K.mesh(new T.CircleGeometry(.55, 14), M(VA), 0, 7.45, 2.78); K.mesh(new T.CircleGeometry(.4, 14), M(0x3a4a5a), 0, 7.45, 2.8);
      // the park in front: obelisk, benches, a gardener
      { const x = -9, z = 30, h = maa(x, z); K.box(x - 1, h - .3, z - 1, x + 1, h + .5, z + 1, M(0x8a867c)); K.box(x - .6, h + .5, z - .6, x + .6, h + 1.3, z + .6, M(0xa8a498), false); K.mesh(new T.CylinderGeometry(.2, .42, 4.2, 4).rotateY(PI / 4), M(0xb4b0a4), x, h + 3.4, z); K.mesh(new T.ConeGeometry(.28, .5, 4).rotateY(PI / 4), M(0xb4b0a4), x, h + 5.75, z);
        K.tegu({ id: 'obelisk', x, z: z - 1.9, y: h, r: 1.4, label: 'Vaata obeliski', fn: () => { const g = G(); g.say(g.P, K.pick(['kivist pliiats', 'keegi oli tähtis. vist', 'tuvi istus, tuvi lahkus']), 2.6); if (!o.obelisk) { o.obelisk = 1; g.add(40, 'jalutasid mõisapargis'); } } }); }
      for (const [x, z, s] of [[-4, 30, 1], [-14, 30, -1]]) { const h = maa(x, z); K.box(x - .25, h + .4, z - 1.1, x + .25, h + .48, z + 1.1, M(0x2a5a3a), false); K.box(x + s * .25, h + .48, z - 1.1, x + s * .32, h + .95, z + 1.1, M(0x2a5a3a), false); for (const d of [-.95, .85]) K.box(x - .2, h - .1, z + d, x + .2, h + .4, z + d + .1, M(0x2a2a2c), false); K.takista(x - .3, h, z - 1.1, x + .35, h + .46, z + 1.1); K.iste(x, z, -s * PI / 2, { h: .48, y: h }); }
      { const x = 8, z = 6, h = maa(x, z); K.inimene({ x, z, y: h, a: -.7, nimi: 'aednik Meeta', pose: 'seisab', jutt: ['kuus sammast, ma olen lugenud', '1966 põles, ehitati tagasi', 'park on suur, jalad on sul', 'muru peal võib, peenras ei'], look: { age: 58, hair: 0xa89878, top: 0x5a7a3a } }); }
      { const x = -8, z = 4, h = maa(x, z); K.box(x - .05, h, z - .05, x + .05, h + 1.2, z + .05, M(0x3a3a3c), false); K.box(x - .75, h + .9, z - .04, x + .75, h + 1.6, z + .04, M(0x3a3a3c), false); silt(K, 'AASPERE MÕIS', 1.45, .6, x, h + 1.25, z + .05, 0, { bg: '#3a3a3c', fg: '#f0d890' }); K.takista(x - .75, h, z - .1, x + .75, h + 1.6, z + .1); }
    }, tapp: []
  });
}
