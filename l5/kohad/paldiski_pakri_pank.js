// Pakri pank south of the lighthouse: bands of limestone falling to the sea, a path and a low rope along the edge, three wind turbines inland. Frame: the edge of the path, +x inland, the sea to the west (-x).
{
  const T = THREE, PI = Math.PI, X = -39975, Z = 5050, TIPP = 23, AST = [4, 9, 14, 19, TIPP], VARV = [0x8f897a, 0xaaa390, 0x989282, 0xc0b8a2, 0xaea892];
  const TUUL = [[95, -80], [125, 15], [100, 105]];
  const tuulik = (K, x, y, z, lahe) => {
    const M = c => K.mat(c); K.mesh(new T.CylinderGeometry(1, 2.2, 56, lahe ? 9 : 5), M(0xe8e8e4), x, y + 28, z); K.mesh(new T.BoxGeometry(5.5, 2.4, 2.4), M(0xd8d8d4), x, y + 57, z);
    const r = new T.Group(); r.position.set(x - 3.2, y + 57, z); K.g.add(r); for (let i = 0; i < 3; i++) { const g = new T.BoxGeometry(.35, 25, 1.9).translate(0, 13, 0).rotateX(i * PI * 2 / 3); K.mesh(g, M(0xf2f2ee), 0, 0, 0, r); } return r;
  };
  Koht({
    id: 'paldiski_pakri_pank', nimi: 'Pakri pank', x: X, z: Z, a: 0, r: 95, kaugus: 450, takso: [-39961, 5049, -0.26],
    valis(K) {
      const G = () => K.G, o = K.o, M = c => K.mat(c), W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, abs = K.g.position.y;
      const heli = n => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8);
      const serv = (z, h) => { let x = -85; while (x < 30 && maa(x, z) < h - abs) x += .5; return x; };
      // the bands of the cliff, every stretch cut a little differently
      let s = 11; const juh = () => (s = s * 16807 % 2147483647) / 2147483647;
      for (let z = -66; z <= 66; z += 4) AST.forEach((t, i) => {
        const a = serv(z, t - 4.5) - juh() * 1.4, b = Math.max(a + 1.8, serv(z, t)), y1 = t - abs + (i < 4 ? juh() * .7 - .4 : 0), v = z + juh() * .6 - .3;
        K.box(a + .25, Math.min(y1 - 5.6, maa(a + .25, v) - .5), v - 2.1, b, y1, v + 2.1, M(VARV[i]));
        // thin beds of stone, each sticking out its own way
        let y = y1; for (let k = 0; k < 5; k++) { const h = .35 + juh() * .75, d = juh() * .5 - (k ? .15 : .35); K.box(a - d, y - h, v - 2 - juh() * .5, a + .4, y - .02, v + 2 + juh() * .5, M([0xc9c2ac, 0xa59e8a, 0x8a8474, 0xb8ae96, 0x6f6a5e][(i + k * 2 + (juh() < .25)) % 5]), false); y -= h; }
        if (i == 0) for (let k = 0; k < 2; k++) { const d = .6 + juh() * 1.6; K.kastR(a - 2 - juh() * 7, z - 2 + juh() * 4, juh() * 3, d / 2, d / 2, -abs - .5, -abs + d * .8, M(k % 2 ? 0x8a857a : 0x9d9788), false); }
      });
      // the path, the rope and the one gap to lean over
      const rx = z => serv(z, TIPP - .4) + .8;
      for (let z = -63; z < 63; z += 3) { const x = rx(z), x2 = rx(z + 3), y = maa(x, z); for (const u of [0, 1.5]) K.kastR(x + 2 + (x2 - x) * u / 3, z + u + .75, Math.atan2(x2 - x, 3), .65, .8, maa(x + 2, z + u) - .4, maa(x + 2, z + u + .75) + .06, M(0xa8946c), false);
        if (z == 0) continue; K.box(x - .07, y - .4, z - .07, x + .07, y + .85, z + .07, M(0x5a3e28), false); const q = K.mesh(new T.BoxGeometry(Math.hypot(x2 - x, 3), .05, .05), M(0xd8c8a0), (x + x2) / 2, (y + maa(x2, z + 3)) / 2 + .75, z + 1.5); q.rotation.y = Math.atan2(-3, x2 - x); K.kastR((x + x2) / 2, z + 1.5, Math.atan2(x2 - x, 3), .12, Math.hypot(x2 - x, 3) / 2, y - 1, y + 1.1, null); }
      const sx = rx(1.5), sy = maa(sx, 1.5); K.kastR(sx - .6, 1.5, .2, .8, 1.2, sy - .5, sy + .05, M(0xc0b8a2), false); K.takista(sx - 1.1, sy - 1, -.2, sx - .7, sy + 1, 3.2);
      K.tegu({ id: 'serv', x: sx + .9, z: 1.5, y: sy, r: 1.7, label: 'Astu servale', fn: () => { const g = G(), n = o.serv = (o.serv || 0) + 1; g.say(g.P, ['oi. põlved on pudrused', 'kivi kukkus. mina mitte', 'MITTE LIIGA', 'ema helistab kohe'][(n - 1) % 4], 2.6); if (n == 1) g.add(110, 'seisid Pakri panga serval'); } });
      K.tegu({ id: 'kivi', x: rx(-12) + 1.2, z: -12, y: maa(rx(-12) + 1.2, -12), r: 1.8, label: 'Viska kivi merre', fn: () => { const g = G(); heli('sammud'); g.say(g.P, 'lendaaab', 1.4); g.hiljem?.(2.4, () => g.say(g.P, K.pick(['PLARTS', 'meri ei märganudki', 'kajakas sai ehmatuse']), 2.2)); if (!o.kivi) { o.kivi = 1; g.add(40, 'viskasid kivi merre'); } } });
      { const x = rx(18) + 3.6, y = maa(x, 18); for (const [dx, dz, d] of [[0, 0, .7], [.8, .5, .4], [-.3, .9, .5]]) K.kastR(x + dx, 18 + dz, dx * 3 + 1, d / 2, d / 3, y - .2, y + d * .4, M(0xc8c0aa), false);
        K.tegu({ id: 'fossiil', x, z: 18.4, y, r: 1.7, label: 'Otsi kivistist', fn: () => { const g = G(), n = o.fos = (o.fos || 0) + 1; g.say(g.P, ['mingi tigu. väga vana', 'sirge sarv. kalmaari vanaisa', 'ainult närimiskumm', 'kivi nagu kivi'][(n - 1) % 4], 2.4); if (n == 2) g.add(60, 'leidsid paest kivistise'); } }); }
      // a bench that looks west, the sign by the road
      const pink = z => { const x = rx(z) + 4.2, y = maa(x, z); K.box(x - .3, y + .4, z - 1.1, x + .3, y + .48, z + 1.1, M(0x7a5432)); K.box(x + .25, y + .55, z - 1.1, x + .33, y + .95, z + 1.1, M(0x7a5432), false); for (const d of [-1, .9]) K.box(x - .25, y - .3, z + d, x + .25, y + .4, z + d + .1, M(0x4a2f1c), false); K.iste(x - .02, z, -PI / 2, { h: .48, y }); return [x, y]; };
      const [px, py] = pink(-4.5); pink(30);
      K.tegu({ id: 'loojang', x: px - 1, z: -6.5, y: py, r: 1.6, label: 'Vaata päikeseloojangut', fn: () => { const g = G(); g.say(g.P, K.pick(['päike läheb ujuma', 'ilus. ära räägi kellelegi', 'seal on Rootsi. kuskil', 'tuul viis mütsi']), 3); if (!o.loojang) { o.loojang = 1; g.add(90, 'vaatasid merd Pakri pangal'); } } });
      { const x = 9, z = -1, y = maa(x, z); for (const d of [-.9, .9]) K.box(x - .06, y - .3, z + d - .06, x + .06, y + 1.5, z + d + .06, M(0x4a2f1c)); const q = K.silt('PAKRI PANK. SERV VARISEB', 2.4, .55, { bg: '#f0e6cc', fg: '#4a2a18' }); q.position.set(x + .08, y + 1.6, z); q.rotation.y = PI / 2; K.g.add(q); K.lahti(q); }
      const ots = TUUL.map(([x, z]) => { const y = maa(x, z); K.ring(x, z, 2.3, y - 1, y + 8); return tuulik(K, x, y - .5, z, 1); });
      ots.forEach(r => K.lahti(r)); K.tick((dt, t) => ots.forEach((r, i) => r.rotation.x = t * .7 + i * 2));
      K.tegu({ id: 'vuhin', x: TUUL[1][0] - 4, z: TUUL[1][1], y: maa(TUUL[1][0] - 4, TUUL[1][1]), r: 3, label: 'Kuula tuulikut', fn: () => { const g = G(); g.say(g.P, K.pick(['vuhh. vuhh. vuhh', 'keegi laeb seal telefoni', 'ventikas. liiga suur']), 2.6); if (!o.vuhin) { o.vuhin = 1; g.add(30, 'kuulasid tuulikut'); } } });
      { const x = rx(8) + 3.5, y = maa(x, 8); K.inimene({ x, z: 8, y, a: -1.7, nimi: 'matkaja Piret', pose: 'seisab', jutt: ['serv on all tühi. ära usalda', 'paekivi loeb aastaid, mina samme', 'majakas on põhja pool, jala saab', 'tuulikud teevad voolu, mina pilte', 'mitte liiga ligi. ma tõsiselt'], look: { top: 0xc04a30, hair: 0x6a4a2a, age: 34, female: 1 } }); }
    },
    kauge(K) { TUUL.forEach(([x, z]) => tuulik(K, x, 24 - World.ground(X, Z), z, 0)); }, tapp: []
  });
}
