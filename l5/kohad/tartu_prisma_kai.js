// The landing on the Emajõgi nearest to the Sõbra Prisma: boards down the bank, a low jetty, a man who catches nothing. Frame: +z out over the water (east), +x north.
{
  const PI = Math.PI;
  Koht({
    id: 'tartu_prisma_kai', nimi: 'Prisma paadikai', x: 118786, z: 115360, a: PI / 2, r: 14, kaugus: 220, etak: [], jata: true, takso: [118762, 115346, 1.57], tapp: [],
    valis(K) {
      const W = K.G.W, y0 = W.ground(118786, 115360), g = z => W.ground(118786 + z, 115360) - y0, d = 31.15 - y0, puu = K.mat(0x8a6238), tume = K.mat(0x5a3a22), post = K.mat(0x4a3020);
      // the steps lie on the bank
      for (let z = -8; z < 1; z += .75) { const h = Math.max(d, g(z + .35)) + .07; K.box(-1.1, h - .16, z, 1.1, h, z + .7, puu, false); K.pind(-1.1, z, 1.1, z + .75, h); K.box(-1.1, h - .2, z, 1.1, h - .14, z + .06, tume, false); }
      K.pind(-1.6, 1, 1.6, 7.6, d); for (let z = 1; z < 7.6; z += .42) K.box(-1.6, d - .09, z, 1.6, d, z + .38, puu, false);
      for (const x of [-1.6, 1.6]) for (const z of [1.2, 4.3, 7.4]) K.box(x - .1, d - 1.6, z - .1, x + .1, d + .45, z + .1, post, false);
      for (let z = -7; z < 1.5; z += 2.6) { const h = g(z); K.box(-1.25, h - .2, z, -1.12, h + .9, z + .13, post, false); }
      const s = K.silt('PRISMA 260 m', 2.2, .5, { bg: '#0c7a4c', fg: '#ffffff' }); s.position.set(-2.2, g(-6) + 1.5, -6); s.rotation.y = PI; K.box(-2.26, g(-6), -6.04, -2.14, g(-6) + 1.25, -5.96, post, false);
      K.inimene({ x: -1.2, z: 6.2, y: d, a: -.5, nimi: 'kalamees', pose: 'seisab', jutt: ['kala ei ole. poes on', 'kolm tundi, üks saabas', 'teie paadiga poodi v. normaalne'] });
      K.box(-1.15, d + 1, 6.4, -1.11, d + 1.04, 9, tume, false);
    }
  });
}
