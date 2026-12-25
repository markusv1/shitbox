// Rannamõisa cliff: the edge over the sea with a wooden rail, a viewing deck with a telescope, benches looking across the bay to Tallinn, a board. Frame: on the top near the edge, +x along it, +z inland.
{
  const T = THREE, PI = Math.PI, LAUD = 0xa9865a, TU = 0x54402c, PAE = 0xc4bda8;
  Koht({
    id: 'tabasalu_pank', nimi: 'Rannamõisa pank', x: -11420, z: -1022, a: -.657, r: 40, kaugus: 300, takso: [-11433, -820, .9],
    valis(K) {
      const G = () => K.G, o = K.o, W = K.G?.W, c = x => K.mat(x), maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      const B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(col), s);
      const serv = x => { let z = 0; while (z > -40 && maa(x, z - .5) > -.9) z -= .5; return z; };
      // the rail along the edge, post by post, and bare limestone under it
      let e = [-24, serv(-24) + .8];
      for (let x = -21; x <= 24; x += 3) { const q = [x, serv(x) + .8], n = 6; for (let i = 0; i < n; i++) { const a = e[0] + (q[0] - e[0]) * i / n, b = e[0] + (q[0] - e[0]) * (i + 1) / n, z = e[1] + (q[1] - e[1]) * (i + .5) / n, y = maa((a + b) / 2, z); K.takista(a, y - 1, z - .12, b, y + 1.1, z + .12); B(a, y + .95, z - .05, b, y + 1.05, z + .05, LAUD); B(a, y + .5, z - .03, b, y + .57, z + .03, LAUD); }
        const y = maa(e[0], e[1]); B(e[0] - .07, y - .4, e[1] - .07, e[0] + .07, y + 1.08, e[1] + .07, TU);
        for (let k = 0; k < 3; k++) { const z = e[1] - 2.2 - k * 2.3, h = maa(e[0] + 1.5, z); const s = K.mesh(new T.BoxGeometry(2.4 + K.rnd() * 1.4, .7, 1.6), c([PAE, 0xb0a890, 0xd2ccb8][k]), e[0] + 1.5, h - .45, z); s.rotation.y = K.rnd() - .5; }
        e = q; }
      const y = maa(e[0], e[1]); B(e[0] - .07, y - .4, e[1] - .07, e[0] + .07, y + 1.08, e[1] + .07, TU);
      // telescope on the deck
      const z0 = Math.max(serv(-2), serv(2), serv(0)) + 1.6;
      { const y = maa(0, z0 + 1); for (let i = 0; i < 8; i++) B(-2 + i * .5, y - .3, z0 - .4, -1.52 + i * .5, y + .04, z0 + 2.6, i % 2 ? LAUD : 0x94744c);
        B(-.07, y, z0 - .07, .07, y + 1.25, z0 + .07, 0x4a5056, true); const t = K.mesh(new T.CylinderGeometry(.13, .09, .7, 10), c(0x2a5a7a), 0, y + 1.38, z0); t.rotation.x = -1.5;
        K.tegu({ id: 'toru', x: 0, z: z0 + .9, y, r: 1.3, label: 'Vaata Tallinna', fn() { const g = G(), n = o.toru = (o.toru || 0) + 1; g.say(g.P, ['Toompea on paigas', 'näen teletorni. tema mind mitte', 'üks aken põleb. Kak v', 'kraanad, kraanad, meri'][(n - 1) % 4], 2.8); if (n == 1) g.add(50, 'vaatasid pangalt Tallinna'); } }); }
      // benches
      for (const x of [-8, 8]) { const z = serv(x) + 3.4, y = maa(x, z); B(x - .9, y + .39, z - .23, x + .9, y + .46, z + .23, LAUD); B(x - .9, y + .62, z + .23, x + .9, y + .95, z + .3, LAUD); for (const s of [-.75, .75]) B(x + s - .05, y - .2, z - .15, x + s + .05, y + .62, z + .25, 0x33363b); K.takista(x - .9, y - .3, z - .2, x + .9, y + .45, z + .3); K.iste(x, z, PI, { h: .46, y }); }
      // board and a stone to sit and think by
      { const x = 4.5, z = serv(4.5) + 6, y = maa(x, z); for (const s of [-.9, .9]) B(x + s - .06, y - .3, z - .06, x + s + .06, y + 1.9, z + .06, TU, true); B(x - 1, y + .9, z - .05, x + 1, y + 1.9, z + .02, TU);
        const s = K.silt('RANNAMÕISA PANK\n35 m mereni, otse alla', 1.85, .85, { bg: '#e8e2cc', fg: '#2a3a2a' }); s.position.set(x, y + 1.42, z + .04);
        K.tegu({ id: 'silt', x, z: z + 1, y, r: 1.2, label: 'Loe silti', fn() { G().say(G().P, K.pick(['paekivi, vana nagu maailm', 'ära roni. keegi ronib ikka', 'all on meri. usun']), 2.6); } }); }
      K.tegu({ id: 'hoika', x: -13, z: serv(-13) + 1.8, y: maa(-13, serv(-13) + 1.8), r: 1.5, label: 'Hõika üle mere', fn() { const g = G(); g.say(g.P, 'HEI TALLINN', 2); g.hiljem(1.8, () => g.say(g.P, K.pick(['kaja: hei maamees', 'Tallinn ei vasta', 'kajakas solvus']), 2.4)); if (!o.hoik) { o.hoik = 1; g.add(30, 'hõikasid pangalt'); } } });
      K.inimene({ x: 11, z: serv(11) + 2, y: maa(11, serv(11) + 2), a: PI, pose: 'seisab', nimi: 'Aivar', look: { age: 55, hair: 0x8a8a84, top: 0x6a3a2a }, jutt: ['siit on linn kõige ilusam. kaugelt', 'mul on siin maal. vaatan', 'tuul viis mütsi, jälle'] });
    }
  });
}
