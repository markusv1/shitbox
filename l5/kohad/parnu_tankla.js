// Filling station "Oleräks" at the edge of town: a canopy, two pumps and a hatch that sells sausage in a bun. Frame: +z towards the street.
{
  const T = THREE, PI = Math.PI, OX = -10450, OZ = 115318, A = -2.09;
  Koht({
    id: 'parnu_tankla', nimi: 'Oleräksi tankla', x: OX, z: OZ, a: A, r: 20, kaugus: 300, takso: [-10488, 115312, .5],
    valis(K) {
      const G = () => K.G, o = K.o, g0 = World.ground(OX, OZ), c = Math.cos(A), s = Math.sin(A), y = (x, z) => World.ground(OX + x * c + z * s, OZ - x * s + z * c) - g0;
      const VA = K.mat(0xeeece4), PU = K.mat(0xc83028), HA = K.mat(0x777a80), MU = K.mat(0x222428);
      for (const x of [-4.5, 4.5]) K.box(x - .15, y(x, 0) - .3, -.15, x + .15, 4.2, .15, HA);
      K.box(-6, 4.2, -3.2, 6, 4.75, 3.2, VA, false); K.box(-6.05, 4.3, -3.25, 6.05, 4.5, 3.25, PU, false);
      for (const [a, z] of [[0, 3.28], [PI, -3.28]]) { const q = K.silt('OLERÄKS', 4, .7, { bg: '#c83028' }); q.position.set(0, 4.5, z); q.rotation.y = a; K.g.add(q); }
      for (const x of [-2, 2]) { const Y = y(x, 0); K.box(x - .7, Y - .2, -.35, x + .7, Y + .15, .35, HA); K.box(x - .35, Y + .15, -.25, x + .35, Y + 1.6, .25, PU); K.box(x - .25, Y + 1, .25, x + .25, Y + 1.35, .27, MU, false); K.box(x + .35, Y + .5, -.04, x + .43, Y + 1.2, .04, MU, false); }
      // the hatch
      const Y = y(0, -6); K.box(-2.5, Y - .3, -8, 2.5, Y + 2.8, -6, VA); K.box(-2.7, Y + 2.8, -8.2, 2.7, Y + 3, -5.6, PU, false); K.box(-1.2, Y + 1.05, -6, 1.2, Y + 2.2, -5.97, MU, false); K.box(-1.3, Y + .95, -6, 1.3, Y + 1.05, -5.7, HA, false);
      const q = K.silt('VIINER SAIAS 3 €', 2.6, .45, { bg: '#f0c020', fg: '#222222' }); q.position.set(0, Y + 2.5, -5.95); K.g.add(q);
      const Yp = y(3.4, -5.2), myyja = K.inimene({ x: 3.4, z: -5.2, y: Yp, a: -.4, nimi: 'tanklamees Raivo', pose: 'seisab', jutt: ['kaart või sula', 'viiner on eilne, sai täna', 'opel v. võta kaks liitrit korraga', 'linna piir. edasi on põld'], look: { top: 0xc83028, hair: 0x4a3020, age: 42 } });
      K.tegu({ id: 'viiner', x: 0, z: -5, y: y(0, -5), r: 1.6, label: 'Osta viiner saias', fn: () => { const g = G(); if (g.item[g.S.hand]) return g.say(g.P, 'käed on täis', 2); if (!g.maksa(3)) return g.say(g.P, 'raha on otsas', 2); g.item.parnu_viiner ||= { n: 'viiner saias', sook: 1, make: () => { const m = new T.Group(), sai = new T.Mesh(new T.CylinderGeometry(.05, .05, .17, 8), K.mat(0xd8a050)), vi = new T.Mesh(new T.CylinderGeometry(.027, .027, .25, 7), K.mat(0xa84028)); m.add(sai, vi); sai.position.y = .04; vi.position.y = .08; return m; } }; g.take('parnu_viiner'); g.say(myyja, 'sinepit sai palju. ole lahke', 2.4); if (!o.viiner) { o.viiner = 1; g.add(30, 'sõid tankla viinerit'); } } });
      K.tegu({ id: 'pump', x: -2, z: 1.3, y: y(-2, 1.3), r: 1.4, label: 'Nuusuta bensiini', fn: () => { const g = G(); g.say(g.P, K.pick(['ahh. lapsepõlv', 'diisel 95. ei, 98', 'hind teeb rohkem uimaseks']), 2.4); } });
    }
  });
}
