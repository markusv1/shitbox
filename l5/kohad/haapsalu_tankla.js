// A small filling station at the edge of Haapsalu: canopy over two pumps, a shop window with sausages and coffee. Frame: +z towards Tallinna maantee.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, OX = -67027, OZ = 54848, SIN = 0x1f4f8a, VA = 0xf2f1ea, KO = 0xf0b020;
  const sook = (K, id, nimi, hind, make, repl) => { const g = K.G; if (g.item[g.S.hand]) return g.say(g.P, 'käed on täis', 2); if (!g.maksa(hind)) return g.say(g.P, 'raha on otsas', 2); g.item[id] ||= { n: nimi, sook: 1, make }; g.take(id); g.fx('pick'); g.say(g.P, repl, 2.4); return true; };
  Koht({
    id: 'haapsalu_tankla', nimi: 'Bensukoda', x: OX, z: OZ, a: PI, r: 20, kaugus: 320, takso: [-67027, 54815, H2], tapp: [],
    valis(K) {
      const G = () => K.G, W = K.G?.W, y0 = W ? W.ground(OX, OZ) : 3.7, maa = (x, z) => W ? W.ground(...K.linna(x, z)) - y0 : 0, c = K.mat, B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(col), s);
      const silt = (t, x, y, z, a, w, h, o) => { const m = K.silt(t, w, h, o); m.position.set(x, y, z); m.rotation.y = a; };
      // canopy on two posts
      B(-6.5, 4.5, -3, 6.5, 5.1, 3, VA); B(-6.55, 4.6, -3.05, 6.55, 4.9, 3.05, SIN); B(-6.4, 4.47, -2.9, 6.4, 4.5, 2.9, 0xfff6d8);
      silt('BENSUKODA', 0, 4.78, 3.07, 0, 5, .55, { bg: '#1f4f8a', fg: '#ffd24a' }); silt('BENSUKODA', 0, 4.78, -3.07, PI, 5, .55, { bg: '#1f4f8a', fg: '#ffd24a' });
      for (const x of [-4, 4]) { const y = maa(x, 0); B(x - .9, y - .4, -.55, x + .9, y + .15, .55, 0xb8b4aa, true); B(x - .14, y, -.14, x + .14, 4.5, .14, VA, true);
        for (const d of [-.55, .55]) { B(x + d - .25, y + .15, -.25, x + d + .25, y + 1.6, .25, KO, true); for (const s of [-1, 1]) { B(x + d - .18, y + 1.1, s * .25 - .012, x + d + .18, y + 1.45, s * .25 + .012, 0x1d2a20); B(x + d + .1, y + .55, s * .27 - .03, x + d + .19, y + .95, s * .27 + .03, 0x1d1f22); } } }
      // the shop box
      const Y = maa(-10, 0);
      B(-12, Y - .5, -2.6, -8.4, Y + 2.9, 2.6, VA, true); B(-12.15, Y + 2.9, -2.75, -8.25, Y + 3.2, 2.75, SIN);
      B(-8.4, Y + 1.05, -1.8, -8.37, Y + 2.2, 1, 0x33495a); B(-8.4, Y + .95, -1.9, -8.1, Y + 1.05, 1.1, 0x55504a); B(-8.4, Y, 1.4, -8.37, Y + 2.2, 2.3, 0x33495a);
      silt('VIINER 3 €\nKOHV 2 €', -8.36, Y + 2.5, -.4, H2, 2, .7, { bg: '#f0b020', fg: '#1d1f22' });
      // price post
      const Z = maa(9.5, 2); B(9.3, Z - .3, 1.8, 9.5, Z + 3.6, 2, 0x55585e, true); silt('95   kallis\n98   väga\nD    ära küsi', 9.4, Z + 2.9, 2.03, 0, 1.9, 1.4, { bg: '#1d1f22', fg: '#ffd24a' }); silt('95   kallis\n98   väga\nD    ära küsi', 9.4, Z + 2.9, 1.77, PI, 1.9, 1.4, { bg: '#1d1f22', fg: '#ffd24a' });
      K.asi('prygikast', 6, .9, 0, { y: maa(6, .9) });
      const myyja = K.inimene({ x: -7.7, z: 1.8, y: maa(-7.7, 1.8), a: H2, nimi: 'tankur Raivo', pose: 'seisab', jutt: ['paagi täis v ainult hinge', 'viiner on rullis juba hommikust', 'Haapsallu sisse otse edasi', 'see opel joob rohkem kui teie', 'kaardimasin mõtleb'], look: { top: 0x1f4f8a, hair: 0x5a3a20, age: 41 } });
      const vorst = () => { const m = new T.Group(); World.mesh(new T.CylinderGeometry(.03, .03, .22, 7), c(0xb04a2a), 0, .04, 0, m).rotation.z = H2; World.mesh(new T.BoxGeometry(.17, .04, .07), c(0xe0b060), 0, .02, 0, m); return m; };
      const tops = () => { const m = new T.Group(); World.mesh(new T.CylinderGeometry(.05, .035, .12, 8), c(0xf2f1ea), 0, .06, 0, m); return m; };
      K.tegu({ id: 'viiner', x: -7.7, z: -1, y: maa(-7.7, -1), r: 1.3, label: 'Osta viiner (3 €)', fn() { if (sook(K, 'tanklaviiner', 'tankla viiner', 3, vorst, 'maailma parim, kell kolm öösel') && !K.o.viiner) { K.o.viiner = 1; G().add(30, 'sõid tankla viineri'); } } });
      K.tegu({ id: 'kohv', x: -7.7, z: .2, y: maa(-7.7, .2), r: 1, label: 'Osta kohv (2 €)', fn() { sook(K, 'tanklakohv', 'tankla kohv', 2, tops, 'maitseb nagu diisel'); } });
      for (const x of [-4, 4]) K.tegu({ id: 'tangi' + (x > 0 ? 2 : 1), x, z: 1.4, y: maa(x, 1.4), r: 1.5, label: 'Tangi 5 euro eest', fn() { const g = G(); if (!g.maksa(5)) return g.say(myyja, 'viis eurot enne', 2.4); g.fx('gulp'); g.say(g.P, 'klõks. klõks. klõks', 2.2); g.hiljem(2.3, () => g.say(myyja, K.pick(['viis eurot. pool teed koju', 'nii vähe? nuusutasid vä', 'paak ütles aitäh']), 2.6)); if (!K.o.tank) { K.o.tank = 1; g.add(40, 'tankisid Haapsalus'); } } });
    }
  });
}
