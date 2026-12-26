// The seated bronze scholar of 1886 on a red granite pedestal on Toomemägi, a book on his knee; students wash his bald head with champagne. Frame: the pedestal, +z where he looks.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X0 = 116838.8, Z0 = 113626, GR = 0x8a5a4c, GT = 0x6e463c, PR = 0x46564a, PH = 0x5a6e5e;
  Koht({
    id: 'tartu_teadlase_kuju', nimi: 'Teadlase kuju', x: X0, z: Z0, a: -1.9, r: 12, kaugus: 200, etak: [], takso: [116827, 113611, .45],
    valis(K) {
      const o = K.o, G = () => K.G, maa = (x, z) => { const [X, Z] = K.linna(x, z); return World.ground(X, Z) - K.raam.y; };
      const m = c => K.mat(c), box = (x0, y0, z0, x1, y1, z1, c) => K.box(x0, y0, z0, x1, y1, z1, m(c), false);
      const jupp = (geo, c, x, y, z, rx = 0, rz = 0) => { const q = K.mesh(geo, m(c), x, y, z); q.rotation.set(rx, 0, rz); return q; }, toru = (r0, r1, h, c, x, y, z, rx, rz, n = 8) => jupp(new T.CylinderGeometry(r1, r0, h, n), c, x, y, z, rx, rz), kera = (r, c, x, y, z) => jupp(new T.SphereGeometry(r, 10, 8), c, x, y, z);
      box(-1.7, -.6, -1.7, 1.7, .18, 1.7, GT); box(-1.3, .18, -1.3, 1.3, .36, 1.3, GR); box(-.95, .36, -.95, .95, .75, .95, GT); box(-.78, .75, -.78, .78, 2.25, .78, GR); box(-.92, 2.25, -.92, .92, 2.45, .92, GT);
      box(-.55, 1.05, .78, .55, 1.95, .8, 0x2e241c); for (let i = 0; i < 4; i++) box(-.4 + i * .03, 1.75 - i * .18, .8, .4 - i * .03, 1.8 - i * .18, .81, 0xc9a85a);
      K.takista(-1, -1, -1, 1, 4.5, 1); K.pind(-1.7, -1.7, 1.7, 1.7, .18); K.pind(-1.3, -1.3, 1.3, 1.3, .36);
      box(-.6, 2.45, -.6, .6, 2.55, .45, PR); box(-.55, 2.55, -.55, .55, 3, .15, PR); box(-.55, 3, -.62, .55, 3.95, -.45, PR);
      for (const s of [-1, 1]) { box(s * .62 - .08, 2.55, -.55, s * .62 + .08, 3.28, .2, PR); toru(.14, .13, .66, PH, s * .22, 3.08, .24, H2, 0); toru(.11, .13, .66, PH, s * .22, 2.76, .57, 0, 0); box(s * .22 - .12, 2.45, .48, s * .22 + .12, 2.56, .82, PH); toru(.11, .1, .55, PH, s * .46, 3.55, -.08, -.35, s * .2); toru(.09, .08, .5, PH, s * .36, 3.28, .2, H2 - .25, -s * .45); kera(.08, PH, s * .2, 3.23, .43); }
      toru(.3, .36, .8, PH, 0, 3.45, -.16, .1, 0, 10); toru(.36, .5, .5, PH, 0, 3.02, -.12, .1, 0, 10);
      const Yp = 4.14; kera(.2, PH, 0, Yp, -.08); kera(.12, PR, -.14, Yp - .06, -.15); kera(.12, PR, .14, Yp - .06, -.15); kera(.05, PH, 0, Yp - .03, .12);
      for (const s of [-1, 1]) jupp(new T.BoxGeometry(.3, .04, .36), 0x76886f, s * .15, 3.27, .42, -.5, s * .18);
      for (let i = 0; i < 16; i++) { const a = i / 16 * PI * 2, x = Math.sin(a) * 2.35, z = Math.cos(a) * 2.35; if (z > 1.4) continue; const y = maa(x, z); K.mesh(new T.SphereGeometry(.2, 6, 4), m(0x3f6a34), x, y + .1, z); K.mesh(new T.SphereGeometry(.09, 6, 4), m([0xc8423a, 0xf2d23a, 0xf4f0e8][i % 3]), x, y + .3, z); }
      for (const s of [-1, 1]) { const x = s * 4.2, y = maa(x, .4); box(x - .28, y + .4, -.6, x + .28, y + .48, 1.4, 0x9a7248); box(x + s * .24, y + .65, -.6, x + s * .32, y + 1, 1.4, 0x9a7248); for (const z of [-.5, 1.3]) box(x - .26, y - .4, z - .05, x + .26, y + .4, z + .05, 0x2e3034); K.takista(x - .3, y - .5, -.6, x + .32, y + .48, 1.4); K.iste(x, .4, -s * H2, { h: .48, y }); }
      const vaht = new T.Group(); K.g.add(vaht); K.lahti(vaht); for (let i = 0; i < 14; i++) { const a = i * 2.4, q = K.mesh(new T.SphereGeometry(.05 + (i % 3) * .025, 6, 4), m(0xfffaf0), Math.sin(a) * .17 * (i % 4) / 3, Yp + .17 - (i % 5) * .03, -.08 + Math.cos(a) * .17 * (i % 4) / 3); vaht.add(q); } vaht.visible = false;
      const redel = new T.Group(); K.g.add(redel); K.lahti(redel); for (const s of [-1, 1]) { const q = K.mesh(new T.BoxGeometry(.08, 3.6, .08), m(0x9a7248), 1.5 + s * .28, 1.7, -.1); q.rotation.z = .22; redel.add(q); } for (let i = 0; i < 9; i++) redel.add(K.mesh(new T.BoxGeometry(.56, .05, .07), m(0x9a7248), 1.87 - i * .085, .2 + i * .38, -.1));
      let aeg = 0; K.tick(dt => { if (aeg <= 0) return; aeg -= dt; vaht.visible = aeg > 0; vaht.position.y = -Math.max(0, 3 - aeg) * .05; });
      const karl = K.inimene({ x: 2.7, z: .9, y: maa(2.7, .9), a: -1.9, nimi: 'tudeng Hendrik', pose: 'seisab', jutt: ['volbriööl peseme ta pead', 'šampus on teaduse jaoks', 'redel on laenatud, ära küsi', 'kiilas pea läigib eksamini'], look: { top: 0x7a2a30, age: 22 } });
      K.tegu({ id: 'pese', x: 0, z: 2.4, y: maa(0, 2.4), r: 1.8, label: 'Pese pead šampaniga', fn: () => { const g = G(); if (!g.maksa(5)) return g.say(karl, 'šampus maksab viis euri', 2.4); aeg = 5; vaht.visible = true; g.say(g.P, K.pick(['PUHTAKS, PROFESSOR', 'head pesu, onu', 'pool pudelit läks mööda']), 2.6); g.hiljem(2.6, () => g.say(karl, 'nüüd läheb eksam läbi', 2.4)); if (!o.pesu) { o.pesu = 1; g.add(100, 'pesid teadlase pea puhtaks'); } } });
      K.tegu({ id: 'raamat', x: -2.4, z: 1.2, y: maa(-2.4, 1.2), r: 1.6, label: 'Vaata raamatut', fn: () => G().say(G().P, K.pick(['sama lehekülg aastast 1886', 'ta loeb ja mina mitte', 'väga tark nägu']), 2.4) });
    }
  });
}
