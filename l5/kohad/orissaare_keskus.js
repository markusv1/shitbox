// Orissaare sadam: a small wooden jetty with boats on the Väike väin, an ice cream stall on the shore and benches. Frame: +x east, +z south; the sea lies to the north.
{
  const T = THREE, PI = Math.PI, X = -95634, Z = 96354, PUU = 0x8a6a48, TUME = 0x4a3626, VA = 0xf2f0ea;
  Koht({
    id: 'orissaare_keskus', nimi: 'Orissaare sadam', x: X, z: Z, a: 0, r: 40, kaugus: 600, takso: [-95630, 96368, 1.9],
    valis(K) {
      const P = LAAS_K.pliiats(K), o = K.o, G = () => K.G, y0 = K.raam.y;
      const maa = (x, z) => World.ground(X + x, Z + z) - y0, meri = -y0, d = .75 - y0;
      // the jetty starts where the shore is as low as its deck
      let z1 = 2; while (z1 > -20 && maa(0, z1) > d) z1 -= .5; const z0 = z1 - 18;
      K.pind(-1.2, z0, 1.2, z1 + 1, (x, z) => Math.max(d, maa(x, z)));
      for (let z = z0; z < z1 + .9; z += .5) P.kast(Math.round(z * 2) % 2 ? PUU : 0x947452, -1.3, d - .12, z, 1.3, d, z + .46);
      for (let z = z0; z <= z1; z += 3) for (const x of [-1.2, 1.2]) P.kast(TUME, x - .1, meri - 2.2, z - .1, x + .1, d + .9, z + .1);
      for (const x of [-1.25, 1.25]) { P.kast(TUME, x - .04, d + .82, z0, x + .04, d + .9, z1); K.takista(x - .08, meri - 3, z0, x + .08, d + 1, z1); }
      P.kast(TUME, -1.25, d + .82, z0 - .04, 1.25, d + .9, z0 + .04); K.takista(-1.3, meri - 3, z0 - .1, 1.3, d + 1, z0 + .05);
      // boats tied to the jetty
      const paat = (x, z, col, nimi) => { const l = [[col, x, .22, z, 1.5, .4, 3.4], [col, x, .22, z - 2, 1, .4, .7], [col, x, .22, z - 2.5, .45, .4, .4], [VA, x, .45, z, 1.6, .08, 3.5], [TUME, x, .44, z, 1.2, .08, 2.8], [PUU, x, .52, z - .5, 1.3, .07, .3], [PUU, x, .52, z + .8, 1.3, .07, .3], [0x2c2c30, x, .6, z + 1.9, .3, .5, .3]]; return LAAS_L.kimp(K, l); };
      const paadid = [paat(-2.5, z0 + 4, 0x2f5f8a), paat(2.5, z0 + 7, 0xb8402c), paat(-2.6, z0 + 10.5, 0x5a8a52)];
      K.tick((dt, t) => paadid.forEach((p, i) => { p.position.y = meri - .1 + Math.sin(t * 1.4 + i * 2) * .05; p.rotation.z = Math.sin(t * 1.1 + i) * .025; }));
      // the ice cream stall with its striped roof
      const kx = -8, kz = 2, ky = maa(kx, kz);
      P.kast(0x8ac0d8, kx - 1.4, ky - .5, kz - 1.2, kx + 1.4, ky + 1.05, kz); P.kast(VA, kx - 1.5, ky + 1.05, kz - 1.25, kx + 1.5, ky + 1.12, kz + .25); P.kast(0x8ac0d8, kx - 1.4, ky - .5, kz - 1.3, kx + 1.4, ky + 2.5, kz - 1.2);
      for (const x of [-1.38, 1.38]) P.kast(VA, kx + x - .05, ky, kz - .05, kx + x + .05, ky + 2.5, kz + .05);
      for (let i = 0; i < 8; i++) P.kast(i % 2 ? VA : 0xd8483a, kx - 1.6 + i * .4, ky + 2.5, kz - 1.5, kx - 1.2 + i * .4, ky + 2.65, kz + .5);
      K.takista(kx - 1.5, ky - 1, kz - 1.3, kx + 1.5, ky + 2.7, kz + .25);
      { const s = K.silt('JÄÄTIS', 2.2, .55, { bg: '#f2c030', fg: '#5a1a10' }); s.position.set(kx, ky + 2.95, kz + .45); K.g.add(s); }
      { const y = maa(3.5, z1 + 3); P.kast(TUME, 3.42, y - .3, z1 + 2.92, 3.58, y + 1.3, z1 + 3.08); const s = K.silt('ORISSAARE SADAM', 2.2, .5, { bg: '#1f5c96', fg: '#ffffff' }); s.position.set(3.5, y + 1.55, z1 + 3.1); K.g.add(s); }
      P.lopp();
      const myyja = K.inimene({ x: kx, z: kz - .6, y: ky, a: 0, nimi: 'jäätisetädi Ruth', pose: 'seisab', jutt: ['vanilli on, muu sai otsa', 'tuul viib salvrätid väina', 'tamme juurde on sinnapoole', 'söö kähku, sulab'], look: { top: 0xe8e8e0, hair: 0xc89048, age: 51, female: 1 } });
      K.tegu({ id: 'jaatis', x: kx, z: kz + 1, y: maa(kx, kz + 1), r: 1.3, label: 'Osta jäätis, 2 €', fn: () => { const g = G(); if (!g.maksa(2)) return g.say(myyja, 'kaks euri, kallis', 2.2); g.fx?.('cash'); g.item.laas_jaatis ||= { n: 'jäätis', sook: 1, make() { const t = new T.Group(), c = World.mesh(new T.ConeGeometry(.045, .16, 8), K.mat(0xc8903a), 0, .08, 0, t); c.rotation.x = PI; World.mesh(new T.SphereGeometry(.055, 8, 6), K.mat(0xf6e8c8), 0, .18, 0, t); return t; } }; g.drink('laas_jaatis'); g.say(myyja, K.pick(['head isu', 'kajakas juba vaatab', 'teine pall on tuule eest']), 2.4); if (!o.jaatis) { o.jaatis = 1; g.add(40, 'sõid Orissaares jäätist'); } } });
      K.inimene({ x: .5, z: z0 + 2, y: d, a: PI, nimi: 'kalamees Uno', pose: 'seisab', jutt: ['ahven ei võta, mina ka mitte', 'sealt paistab Muhu', 'paat on laenatud, augud omad'], look: { top: 0x4a5a3a, hair: 0x9a9288, beard: 1, age: 70 } });
      K.tegu({ id: 'vesi', x: -.5, z: z0 + 1.2, y: d, r: 1.3, label: 'Vaata vette', fn: () => { const g = G(), n = o.vesi = (o.vesi || 0) + 1; g.say(g.P, ['üks särg. või saabas', 'vesi on madal, mõtted ka', 'oma nägu. väsinud'][(n - 1) % 3], 2.4); if (n == 1) g.add(20, 'vaatasid väina'); } });
      for (const x of [6, 9]) { const y = maa(x, 3); K.asi('pink', x, 3, PI, { y }); K.iste(x, 3, PI, { h: .45, y }); }
    }
  });
}
