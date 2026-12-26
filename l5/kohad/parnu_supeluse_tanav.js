// Supeluse tänav: puiestee linnast randa. Päris villad jäävad kaardilt; siia tee serva puust verandaga pannkoogimaja, tänavasildid ja vanad laternad. Frame: origin pannkoogimaja ees, +z tänava poole.
{
  const PI = Math.PI, H2 = PI / 2, VALGE = 0xf4f0e2, ROH = 0x6a9a82, KATUS = 0x9a4a36, PUU = 0xb08450, TUME = 0x2a2e2c;
  Koht({
    id: 'parnu_supeluse_tanav', nimi: 'Supeluse tänav', x: -12911.4, z: 117171, a: 1.013, r: 45, kaugus: 250, etak: [], jata: true, takso: [-12897, 117180, -.557],
    valis(K) {
      const T = K.T, G = () => K.G, o = K.o, M = c => K.mat(c), gy = (x, z) => { const [u, v] = K.linna(x, z); return K.G.W.ground(u, v) - K.raam.y; };
      const box = (x0, y0, z0, x1, y1, z1, c, solid = false) => K.box(x0, y0, z0, x1, y1, z1, M(c), solid);
      const kolm = (p, c) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p.flat(), 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length * 2), 2)); g.computeVertexNormals(); K.mesh(g, M(c), 0, 0, 0); };
      // villa with a serving hatch
      box(-4, -.8, -5, 4, 3.4, -2, ROH, true); for (let x = -3.9; x < 4; x += .5) box(x, 0, -2.02, x + .06, 3.4, -1.96, 0x5a8a72);
      box(-1.3, 1.05, -2.05, 1.3, 2.4, -1.94, 0x2c3a40); box(-1.45, 1, -2, 1.45, 1.08, -1.6, PUU); box(-1.45, 2.4, -2, 1.45, 2.52, -1.9, VALGE);
      for (const x of [-3, 3]) { box(x - .6, .9, -2.05, x + .6, 2.6, -1.93, VALGE); box(x - .48, 1.02, -2, x + .48, 2.48, -1.9, 0x3a5262); box(x - .03, 1.02, -1.95, x + .03, 2.48, -1.87, VALGE); }
      const A = [-4.5, 3.4, -1.5], B = [4.5, 3.4, -1.5], C = [4.5, 3.4, -5.5], D = [-4.5, 3.4, -5.5], E = [-2.4, 5.4, -3.5], F = [2.4, 5.4, -3.5];
      kolm([A, B, F, A, F, E, C, D, E, C, E, F, B, C, F, D, A, E], KATUS);
      // veranda
      box(-4.3, -.6, -2, 4.3, .08, 2.2, PUU); K.pind(-4.3, -2, 4.3, 2.3, .08);
      for (const x of [-4.2, -1.6, 1.6, 4.2]) { box(x - .08, 0, 2, x + .08, 2.7, 2.16, VALGE); K.ring(x, 2.08, .12, 0, 2.6); }
      kolm([[-4.6, 2.7, 2.5], [4.6, 2.7, 2.5], [4.6, 3.35, -2], [-4.6, 2.7, 2.5], [4.6, 3.35, -2], [-4.6, 3.35, -2]], 0xe8e0cc);
      for (let x = -4.4; x < 4.4; x += .5) box(x, 2.52, 2.4, x + .25, 2.7, 2.46, VALGE);
      const s = K.silt('SUPELSAIA PANNKOOGID', 4.6, .55, { bg: '#7a3a2a', fg: '#fff2d0' }); s.position.set(0, 3.0, 2.56);
      for (const x of [-2.9, 2.9]) { K.mesh(K.cyl(.45, .45, .06, 10), M(VALGE), x, .83, .5); K.mesh(K.cyl(.05, .05, .75, 6), M(TUME), x, .45, .5); K.ring(x, .5, .42, 0, .85); for (const s of [-1, 1]) { box(x + s * .8 - .2, .5, .3, x + s * .8 + .2, .54, .7, PUU); box(x + s * .8 - .04, .08, .46, x + s * .8 + .04, .5, .54, TUME); K.iste(x + s * .8, .5, -s * H2, { h: .46, y: .08 }); } }
      const I = G().item;
      if (I) I.parnu_pannkook ||= { n: 'pannkook moosiga', sook: 1, make: () => { const g = new T.Group(), m = (geo, c, y) => { const q = new T.Mesh(geo, M(c)); q.position.y = y; g.add(q); }; m(new T.CylinderGeometry(.13, .13, .015, 12), VALGE, .07); m(new T.CylinderGeometry(.1, .1, .03, 10), 0xd8a44a, .095); m(new T.CylinderGeometry(.045, .045, .025, 8), 0x9a2438, .12); return g; } };
      const kokk = K.inimene({ x: 0, z: -1.45, a: 0, y: .08, nimi: 'pannkoogitädi Viive', pose: 'tootab', jutt: ['moosi või moosiga', 'esimene pannkook läks aia taha', 'randa on otse, kupli peale sihi', 'need villad on vanemad kui su vanaema', 'kajakas seisab järjekorras sinu taga'], look: { top: 0xf2e8d0, female: 1, hair: 0xd0a860, age: 56 } });
      K.tegu({ id: 'pannkook', x: 0, z: .1, y: .08, r: 1.6, label: 'Osta pannkook, 3 €', fn: () => { const g = G(); if (g.S.hand) return g.toast('Käed on täis', 'bad'); if (!g.maksa(3)) return g.say(kokk, 'raha enne, moos pärast', 2.4); g.take('parnu_pannkook'); g.say(kokk, K.pick(['kuum, ära ahmi', 'moos on omast aiast', 'võta salvrätt, sa oled selline']), 2.4); if (!o.kook) { o.kook = 1; g.add(60, 'ostsid Supelusest pannkoogi'); } } });
      K.inimene({ x: -3.7, z: .5, a: H2, y: .08, nimi: 'suvitaja Kalev', pose: 'istub', jutt: ['kolmas taldrik, ära ütle naisele', 'puiestee lõpus on mudaravila', 'pärnakad kõnnivad siit randa, mitte ei sõida'], look: { top: 0x4a7ab0, hair: 0x888888, age: 64 } });
      K.tegu({ id: 'soo', x: 0, z: 0, r: 40, label: 'Söö pannkook ära', on: () => G().S.hand === 'parnu_pannkook' && !G().P.drink, fn: () => { G().drink('parnu_pannkook'); G().say(G().P, K.pick(['oi kui hea moos', 'see kadus ruttu', 'vanaema tegi täpselt nii']), 2.4); } });
      // old-style lamps by the pavement and the street signs
      for (const x of [-18, -9, 9, 18]) { const g = gy(x, 6); K.mesh(K.cyl(.06, .1, 3.4, 6), M(TUME), x, g + 1.5, 6); box(x - .2, g + 3.2, 5.8, x + .2, g + 3.65, 6.2, 0xfff0c0); K.mesh(K.cyl(.02, .34, .25, 6), M(TUME), x, g + 3.8, 6); K.ring(x, 6, .14, g - 1, g + 3); }
      const g = gy(6, 5); K.mesh(K.cyl(.05, .05, 3, 6), M(TUME), 6, g + 1.2, 5); K.ring(6, 5, .1, g - 1, g + 2);
      for (const [t, y, r] of [['SUPELUSE\ntänav', 2.55, 0], ['RANDA ➜', 2.05, 0], ['⬅ LINNA', 2.05, PI]]) { const s = K.silt(t, 1.3, .42, { bg: '#1f4a7a' }); s.position.set(6, g + y, 5 + (r ? -.07 : .07)); s.rotation.y = r; }
      K.tegu({ id: 'silt', x: 6, z: 4.2, y: g, r: 1.2, label: 'Uuri teeviita', fn: () => { const n = o.silt = (o.silt || 0) + 1; G().say(G().P, ['rand sinnapoole, õlu igale poole', 'linn on selja taga', 'viit on kindlam kui Kerb'][(n - 1) % 3], 2.4); if (n == 1) G().add(20, 'leidsid tee randa'); } });
    }
  });
}
