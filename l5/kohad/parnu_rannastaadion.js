// Pärnu rannastaadion: the long wooden stand with its roof by the beach, and a goal before it. Frame: the middle of the stand, +z onto the field.
{
  const T = THREE, PI = Math.PI, L = 62, C = 36, PU = 0x9a6a3c, HE = 0xc89a62, VA = 0xf0ead8, KA = 0x7a3a2c;
  const kere = (K, lahe) => {
    const M = c => K.mat(c), kast = (x0, y0, z0, x1, y1, z1, c) => K.box(x0, y0, z0, x1, y1, z1, M(c), false);
    for (let k = 0; k < 6; k++) { const z = 6 - k * 1.1, y = .4 * (k + 1); kast(-L, -.2, z - 1.1, L, y, z, k % 2 ? PU : 0x8a5c34); }
    kast(-L, -.2, -1.4, L, 4, -.6, KA);
    for (let x = -C; x <= C; x += 9) { kast(x - .1, 0, 6.05, x + .1, 5.4, 6.25, VA); kast(x - .1, 0, -1.6, x + .1, 6.2, -1.4, VA); }
    const r = K.mesh(new T.BoxGeometry(C * 2 + 3, .18, 9.2), M(KA), 0, 5.95, 2.3); r.rotation.x = .1;
    if (!lahe) return;
    for (let x = -C; x < C; x += 1.5) kast(x, 4.95, 6.6, x + .75, 5.4, 6.72, VA);
    for (let x = -L; x <= L; x += 3) kast(x - .06, .2, -.5, x + .06, 4, -.45, 0x5a2a20);
    for (let x = -L + 2; x < L; x += 7) for (let k = 1; k < 6; k++) kast(x, .4 * k, 6 - k * 1.1 - .7, x + 5, .4 * k + .12, 6 - k * 1.1 - .35, HE);
    for (const s of [-1, 1]) for (let k = 0; k < 6; k++) kast(s * L - .15, 0, 6 - (k + 1) * 1.1, s * L + .15, .4 * (k + 1) + 1, 6 - k * 1.1, VA);
  };
  Koht({
    id: 'parnu_rannastaadion', nimi: 'Pärnu rannastaadion', x: -12581.9, z: 117459.9, a: 2.687, r: 72, kaugus: 400, etak: [6970207], takso: [-12592, 117480, -2.03],
    valis(K) {
      kere(K, 1); const M = c => K.mat(c), o = K.o, G = () => K.G, heli = n => G().varu?.helid?.mangi(n, G().P?.p?.x, G().P?.p?.z, .8), kast = (x0, y0, z0, x1, y1, z1, c) => K.box(x0, y0, z0, x1, y1, z1, M(c), false);
      for (const s of [-1, 1]) K.takista(s * L - .2, -1, -1.4, s * L + .2, 5, 6);
      K.takista(-L, -1, -1.4, L, 6, -.6);
      K.pind(-L, -.6, L, 6, (x, z) => .4 * Math.min(6, Math.floor((6 - z) / 1.1) + 1));
      for (const x of [-C, -C + 9, -C + 18, -C + 27, 9, 18, 27, C]) K.takista(x - .12, 0, 6.05, x + .12, 5, 6.25);
      const s = K.silt('RANNASTAADION', 9, .9, { bg: '#7a3a2c', fg: '#f0ead8' }); s.position.set(4.5, 3.3, -.55);
      for (const [x, k] of [[-6, 1], [3, 2], [-2, 4], [7, 1]]) { const y = .4 * k; K.iste(x, 6 - (k + .5) * 1.1, 0, { h: .4, y }); }
      // the goal and the ball
      for (const x of [-3.6, 3.6]) { kast(x - .06, 0, 20, x + .06, 2.4, 20.12, 0xffffff); K.takista(x - .08, 0, 20, x + .08, 2.4, 20.12); } kast(-3.66, 2.34, 20, 3.66, 2.46, 20.12, 0xffffff);
      for (let x = -3.6; x <= 3.6; x += .72) kast(x - .012, 0, 21.3, x + .012, 2.3, 21.32, 0xd0d0d0); for (let y = .4; y < 2.4; y += .45) kast(-3.6, y, 21.3, 3.6, y + .024, 21.32, 0xd0d0d0);
      const pall = new T.Mesh(new T.IcosahedronGeometry(.16, 1), new T.MeshLambertMaterial({ color: 0xf4f4f4, flatShading: true })); pall.position.set(0, .16, 12); K.g.add(pall); K.lahti(pall);
      let lend = null; K.tick(dt => { if (!lend) return; lend.t += dt; const q = Math.min(1, lend.t / .9); pall.position.set(lend.x * q, .16 + Math.sin(q * PI) * lend.h, 12 + (lend.z - 12) * q); pall.rotation.x += dt * 9; if (lend.t > 3) { lend = null; pall.position.set(0, .16, 12); } });
      const poiss = K.inimene({ x: 1.5, z: 19, a: PI, nimi: 'väravavaht Tauno', pose: 'seisab', jutt: ['ma püüan kõik. peaaegu', 'liiv läks bussidesse, muru on päris', 'viimane värav tuli tuulega'], look: { top: 0x2a8a50, hair: 0xc8a050, age: 24 } });
      const taat = K.inimene({ x: -4.6, z: 4.35, y: .8, a: 0, nimi: 'fänn Ants', pose: 'seisab', jutt: ['PÄRNU, PÄRNU', 'see puutribüün on vanem kui mu põlved', 'vorstiputka on kinni, sellepärast kaotame', 'kohtunik on pimedam kui mina'], look: { top: 0x2a5ab0, hair: 0xb0b0b0, age: 64 } });
      const tegu = (id, x, z, label, fn, r = 1.6, x2 = {}) => K.tegu({ id, x, z, r, label, fn, ...x2 });
      tegu('loo', 0, 11, 'Löö palli', () => { if (lend) return; const g = G(), n = o.loogid = (o.loogid || 0) + 1, v = [1, 0, 2, 1, 1, 0][n % 6]; heli('kolks'); lend = v == 1 ? { t: 0, x: (n % 2 ? 2.4 : -2.4), z: 20.9, h: 1.4 } : v ? { t: 0, x: 8, z: 22, h: 3 } : { t: 0, x: .9, z: 19, h: .6 }; g.hiljem?.(1, () => { if (v == 1) { heli('juubel'); g.say(taat, 'VÄRAV', 2); if (!o.varav) { o.varav = 1; g.add(120, 'lõid rannastaadionil värava'); } } else g.say(v ? taat : poiss, v ? 'merre läks' : 'käes. liiga lahke', 2.2); }); });
      tegu('ela', 0, 7.2, 'Kaasaela', () => { const g = G(); heli('juubel'); g.say(g.P, K.pick(['PÄRNU ETTE', 'LÖÖ JU', 'KOHTUNIK PRILLID']), 2); g.hiljem?.(1.8, () => g.say(taat, 'vot nii karjutakse', 2.2)); });
      tegu('vile', 0, 3, 'Puhu vilet', () => { const g = G(); heli('vile'); g.say(poiss, 'mäng pole ju alanud', 2.4); }, 40, { sc: 1, on: () => !!G().P.sc?.iste && Math.hypot(G().P.p.x + 12581.9, G().P.p.z - 117459.9) < 20 });
    },
    kauge(K) { kere(K, 0); }, tapp: []
  });
}
