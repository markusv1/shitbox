// Salme: where the two Viking Age ships were found: their outlines in the grass, the story on a board, and a play ship to row in a helmet. Frame: the meadow, +z towards the road.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X = -144906, Z = 139275, PUU = 0x7a5230, TU = 0x54361e;
  Koht({
    id: 'salme_x', nimi: 'Salme viikingilaevade leiukoht', x: X, z: Z, a: H2, r: 25, kaugus: 400, takso: [-144881, 139272, 0], tapp: [],
    valis(K) {
      const G = () => K.G, W = K.G?.W, o = K.o, y0 = W ? W.ground(X, Z) : 4.5, maa = (x, z) => W ? W.ground(...K.linna(x, z)) - y0 : 0, c = K.mat, B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(col), s);
      const laius = u => 1 - u * u;
      // the two outlines of stones where the ships lay
      for (const [cx, cz, L, w] of [[-7, -6, 5.6, 1.1], [3, -8, 8, 1.7]]) for (let i = 0; i <= 20; i++) for (const s of i % 20 ? [-1, 1] : [1]) { const u = i / 10 - 1, x = cx + u * L, z = cz + s * laius(u) * w, m = K.mesh(new T.DodecahedronGeometry(.17), c(0xb4b0a2), x, maa(x, z) + .06, z); m.scale.y = .6; }
      // the board with the story
      { const x = 7, z = 1, h = maa(x, z); for (const u of [-1, 1]) B(x + u - .06, h - .4, z - .06, x + u + .06, h + 1.9, z + .06, TU, true); const s = K.silt('SALME LAEVAD\nkaks laeva ja mehed üle mere\numbes aastal 750', 2.3, 1.1, { bg: '#e8dcc0', fg: '#3a2414' }); s.position.set(x, h + 1.35, z + .09); K.g.add(s); B(x - 1.15, h + .8, z + .03, x + 1.15, h + 1.9, z + .08, TU); }
      // the play ship: planks in three strakes, high stems, a striped sail and shields
      const lx = -2, lz = 4, L = 4.6, w = 1.35, h = maa(lx, lz), P = LAAS_K.pliiats(K), N = 10;
      const ring = (i, k) => { const u = i / N * 2 - 1, r = [.35, .75, 1][k], tõus = u * u * u * u * .7; return [u * L, [.05, .4, .75][k] + tõus, laius(u) * w * r + .03]; };
      for (const s of [-1, 1]) for (let i = 0; i < N; i++) for (let k = 0; k < 2; k++) { const p = (a, b) => { const [x, y, z] = ring(a, b); return [lx + x, h + y, lz + s * z]; }; P.nel(k ? PUU : TU, p(i, k), p(i + 1, k), p(i + 1, k + 1), p(i, k + 1), [0, -.3, s]); }
      for (let i = 0; i < N; i++) { const a = ring(i, 0), b = ring(i + 1, 0); P.nel(TU, [lx + a[0], h + a[1], lz - a[2]], [lx + b[0], h + b[1], lz - b[2]], [lx + b[0], h + b[1], lz + b[2]], [lx + a[0], h + a[1], lz + a[2]], [0, 1, 0]); }
      for (const s of [-1, 1]) { const x = lx + s * L; P.toru(TU, x, h + .5, lz, .12, .08, 1.5, 6); P.toru(PUU, x + s * .12, h + 1.95, lz, .2, .05, .35, 6); }
      for (const x of [-2.4, -.8, .8, 2.4]) for (const s of [-1, 1]) { const u = x / L, z = lz + s * (laius(u) * w + .12), y = h + .75; for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2, b = (i + 1) / 10 * PI * 2; P.kolm(i % 4 < 2 ? 0xa83028 : 0xe8d8a8, [lx + x, y, z + s * .06], [lx + x + Math.cos(a) * .42, y + Math.sin(a) * .42, z], [lx + x + Math.cos(b) * .42, y + Math.sin(b) * .42, z], [0, 0, s]); } }
      P.toru(TU, lx, h, lz, .09, .07, 3.8, 8); P.kast(TU, lx - .06, h + 3.5, lz - 1.3, lx + .06, h + 3.62, lz + 1.3);
      for (let i = 0; i < 6; i++) P.nel(i % 2 ? 0xa83028 : 0xe8dcc0, [lx + .1, h + 1.9, lz - 1.2 + i * .4], [lx + .1, h + 1.9, lz - .8 + i * .4], [lx + .1, h + 3.5, lz - .8 + i * .4], [lx + .1, h + 3.5, lz - 1.2 + i * .4], [1, 0, 0]);
      for (const x of [-2.2, -1, 1.4]) P.kast(PUU, lx + x - .15, h + .38, lz - .85, lx + x + .15, h + .46, lz + .85);
      P.lopp(); K.takista(lx - L, h - .5, lz - w - .15, lx + L, h + 1, lz + w + .15);
      const jutu = K.inimene({ x: 4.6, z: 2.6, y: maa(4.6, 2.6), a: -.4, pose: 'seisab', nimi: 'jutuvestja Aime', look: { age: 63, female: 1, hair: 0xc8c0b0, top: 0x7a3a2c }, jutt: ['teetöölised kaevasid ja leidsid luu', 'kaks laeva, üks väike, teine suurem', 'mõõgad, mängunupud, koerad kaasas', 'need on Euroopa vanimate purjelaevade seas', 'kiiver pähe ja aerule, proovi ise'] });
      // the viking: a helmet on the head and an oar in the hands for as long as he rows
      let soud = null, kiiver = null, loo = 0;
      const maha = () => { kiiver?.removeFromParent(); kiiver = null; };
      const kyivri = m => { if (kiiver || !m.head) return; kiiver = new T.Group(); const kera = new T.Mesh(new T.SphereGeometry(.19, 10, 6, 0, PI * 2, 0, H2), c(0x8a929a)), nina = new T.Mesh(new T.BoxGeometry(.035, .14, .02), c(0x6a727a)), vöö = new T.Mesh(new T.CylinderGeometry(.195, .195, .04, 12, 1, true), c(0x5a4a30)); nina.position.set(0, -.05, .19); kiiver.add(kera, nina, vöö); kiiver.position.y = .23; m.head.add(kiiver); };
      const valja = () => { const g = G(); if (soud && g.P.sc === soud) { g.P.sc = null; g.P.p.set(...soud.out.slice(0, 3)); g.P.face = soud.out[3]; g.P.v.set(0, 0, 0); } soud = null; maha(); };
      K.tegu({ id: 'viiking', x: lx, z: lz + 2.4, y: maa(lx, lz + 2.4), r: 1.6, label: 'Mängi viikingit', on: () => !G().P.sc, fn: () => { const g = G(), q = g.koht(K, lx - 1, lz, -H2, h + .46), v = g.koht(K, lx, lz + 2.4, PI, maa(lx, lz + 2.4)); loo = 0;
        soud = g.P.sc = { ...q, pose: (m, t) => { g.sit(m, t); const k = Math.sin(t * 2.6); m.armL?.rotation.set(-1.2 + k * .5, 0, .15); m.armR?.rotation.set(-1.2 + k * .5, 0, -.15); kyivri(m); }, cam: [v.face - .6, .35, 4.6], eye: .8, out: [v.x, v.y, v.z, v.face] }; g.fx('big'); g.say(g.P, K.pick(['HOOGA', 'ODINI NIMEL, aeruta', 'kuhu me läheme? Ruhnu']), 2.4); if (!o.viiking) { o.viiking = 1; g.add(80, 'olid Salme viiking'); } } });
      K.tegu({ id: 'aeruta', x: lx, z: lz, r: 9, sc: 1, label: 'Tõmba aeru', on: () => !!soud && G().P.sc === soud, fn: () => { const g = G(); g.fx('splash'); loo++; g.say(g.P, ['muru on raske vesi', 'üks! kaks!', 'maa paistab. ikka veel', 'käed on läbi, pealik'][(loo - 1) % 4], 2); if (loo == 4) g.say(jutu, 'kohal. pool meetrit edasi', 2.6); } });
      K.tegu({ id: 'maha', x: lx, z: lz, r: 9, sc: 1, label: 'Tule laevast välja', on: () => !!soud && G().P.sc === soud, fn: valja });
      K.tick(() => { if (kiiver && G().P.sc !== soud) { maha(); soud = null; } });
      K.tegu({ id: 'nupud', x: 2.5, z: -5.2, y: maa(2.5, -5.2), r: 2, label: 'Vaata kive murus', fn: () => G().say(G().P, K.pick(['siin lebas suurem laev', 'pikkus kuusteist meetrit', 'mehed tulid kaugelt']), 2.6) });
    }
  });
}
