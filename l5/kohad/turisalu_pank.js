// Türisalu pank: the steep pale cliff by the road, a wooden viewing deck, benches for the sunset, a man with a camera. Frame: at the top of the cliff by the car park, +z inland, the sea to the north (-z).
{
  const T = THREE, PI = Math.PI, X = -23267, Z = 826, TIPP = 28, AST = [5, 10, 15, 20, 24.5, TIPP], VARV = [0x6f7a6a, 0x8a7a5a, 0xa39a84, 0xc4bca6, 0xb0a890, 0xd0c9b4];
  Koht({
    id: 'turisalu_pank', nimi: 'Türisalu pank', x: X, z: Z, a: 0, r: 90, kaugus: 400, takso: [-23264, 859, 1.98],
    valis(K) {
      const G = () => K.G, o = K.o, M = c => K.mat(c), W = K.G?.W, abs = K.g.position.y, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - abs : 0, TU = 0x4a2f1c, PU = 0x8a6438;
      const serv = (x, h) => { let z = -100; while (z < 40 && maa(x, z) < h - abs) z += .5; return z; };
      let s = 23; const juh = () => (s = s * 16807 % 2147483647) / 2147483647;
      for (let x = -60; x <= 60; x += 4) AST.forEach((t, i) => {
        const a = serv(x, t - 4.5) - juh() * 1.2, b = Math.max(a + 1.8, serv(x, t)), y1 = t - abs + (i < AST.length - 1 ? juh() * .7 - .4 : 0), u = x + juh() * .6 - .3;
        K.box(u - 2.1, Math.min(y1 - 5.4, maa(u, a + .25) - .5), a + .25, u + 2.1, y1, b, M(VARV[i]));
        // thin beds of stone: grey limestone on top, greenish and brown lower down
        let y = y1; for (let k = 0; k < 5; k++) { const h = .35 + juh() * .7, d = juh() * .5 - (k ? .15 : .35), v = i > 2 ? [0xd2ccb8, 0xaca690, 0x918b78, 0xc0b89e, 0x777264] : i > 0 ? [0xa89a74, 0x8f8a70, 0xbab092, 0x7a6e54, 0xa39a84] : [0x6f7a5a, 0x7c7458, 0x8a8468, 0x5f6a50, 0x938a70]; K.box(u - 2 - juh() * .5, y - h, a - d, u + 2 + juh() * .5, y - .02, a + .4, M(v[(k * 2 + i + (juh() < .25)) % 5]), false); y -= h; }
      });
      const rz = x => serv(x, TIPP - .3) + .7, ty = TIPP - abs, ez = serv(0, TIPP);
      // the wooden fence, open where the deck goes out
      for (let x = -48; x < 48; x += 3) { const z = rz(x), z2 = rz(x + 3); if (x >= -3 && x < 3) continue; const y = maa(x, z); K.box(x - .08, y - .4, z - .08, x + .08, y + 1, z + .08, M(TU), false); for (const h of [.55, .92]) { const q = K.mesh(new T.BoxGeometry(Math.hypot(3, z2 - z), .09, .07), M(PU), x + 1.5, (y + maa(x + 3, z2)) / 2 + h, (z + z2) / 2); q.rotation.y = Math.atan2(-(z2 - z), 3); } K.kastR(x + 1.5, (z + z2) / 2, Math.atan2(3, z2 - z), .12, Math.hypot(3, z2 - z) / 2, y - 1, y + 1.2, null); }
      // the deck: from the grass out over the edge
      const z0 = Math.min(rz(-3), rz(3), ez) - 4.5, z1 = Math.max(rz(-3), rz(3)) + 1.2, dy = Math.max(maa(0, z1), ty) + .08;
      K.box(-3, dy - .18, z0, 3, dy, z1, M(PU), false); K.pind(-3, z0, 3, z1, dy);
      for (let z = z0 + .5; z < z1; z += .6) K.box(-3, dy + .002, z, 3, dy + .01, z + .05, M(TU), false);
      for (const [ax, az, bx, bz] of [[-3, z0, 3, z0], [-3, z0, -3, z1], [3, z0, 3, z1]]) { const n = Math.ceil(Math.hypot(bx - ax, bz - az) / 1.5); for (let i = 0; i <= n; i++) { const x = ax + (bx - ax) * i / n, z = az + (bz - az) * i / n; K.box(x - .06, dy, z - .06, x + .06, dy + 1.1, z + .06, M(TU), false); } K.box(Math.min(ax, bx) - .08, dy + 1.05, Math.min(az, bz) - .08, Math.max(ax, bx) + .08, dy + 1.15, Math.max(az, bz) + .08, M(TU), false); K.takista(Math.min(ax, bx) - .1, dy - .5, Math.min(az, bz) - .1, Math.max(ax, bx) + .1, dy + 1.2, Math.max(az, bz) + .1); }
      for (const x of [-2.6, 2.6]) K.box(x - .15, dy - 4, z0 + 1.2, x + .15, dy - .18, z0 + 1.5, M(TU), false);
      let vaade = 0; const piilu = () => { const g = G(), p = g.P.p, [mx, mz] = K.linna(-14, z0 - 22); const q = g.P.sc = { x: p.x, y: p.y, z: p.z, face: PI, out: [p.x, p.y, p.z, g.P.face], k: 0, vaade: (cam, dt) => { q.k += dt; const [cx, cz] = K.linna(9 - Math.sin(q.k * .12) * 6, z0 + 9); cam.position.set(cx, abs + dy + 4, cz); cam.lookAt(mx, abs + dy - 9, mz); } }; vaade = q; g.say(g.P, K.pick(['päike vajub merre', 'oranž. nagu fanta', 'nüüd ma olen luuletaja', 'all on rand, jalad ei taha']), 3.4); if (!o.loojang) { o.loojang = 1; g.add(150, 'vaatasid Türisalu päikeseloojangut'); } };
      K.tegu({ id: 'loojang', x: 0, z: z0 + 1, y: dy, r: 1.8, label: 'Vaata päikeseloojangut', fn: piilu });
      K.tegu({ id: 'lopp', x: 0, z: 0, sc: 1, label: 'Lõpeta vaatamine', on: () => !!vaade && G()?.P?.sc === vaade, fn: () => { G().P.sc = null; vaade = 0; } });
      K.tegu({ id: 'pilt', x: 2, z: z0 + 2.6, y: dy, r: 1.4, label: 'Tee pilti', fn: () => { const g = G(), n = o.pilt = (o.pilt || 0) + 1; g.fx?.('flash'); g.say(g.P, ['sõrm oli ees', 'juust', 'see läheb profiili', 'aku tühi. tüüpiline'][(n - 1) % 4], 2.2); if (n == 1) g.add(50, 'tegid pangalt pildi'); } });
      K.tegu({ id: 'huika', x: -2, z: z0 + 2.6, y: dy, r: 1.4, label: 'Huika merele', fn: () => { const g = G(); g.say(g.P, 'ÕLUUUU', 1.8); g.hiljem?.(2, () => g.say(g.P, 'kaja ütles: ise too', 2.4)); if (!o.huik) { o.huik = 1; g.add(40, 'huikasid pangalt'); } } });
      // benches, the info board, the man with the camera
      for (const x of [-13, 12]) { const z = rz(x) + 2.4, y = maa(x, z); K.box(x - 1.1, y + .4, z - .3, x + 1.1, y + .48, z + .3, M(PU)); K.box(x - 1.1, y + .55, z + .25, x + 1.1, y + .95, z + .33, M(PU), false); for (const d of [-1, .9]) K.box(x + d, y - .3, z - .25, x + d + .1, y + .4, z + .25, M(TU), false); K.iste(x, z - .02, PI, { h: .48, y }); }
      { const x = 7, z = z1 + 4, y = maa(x, z); for (const d of [-1, 1]) K.box(x + d - .06, y - .3, z - .06, x + d + .06, y + 1.5, z + .06, M(TU)); const q = K.silt('TÜRISALU PANK 30 M', 2.4, .55, { bg: '#2f5a3a', fg: '#f0e6cc' }); q.position.set(x, y + 1.6, z + .08); K.g.add(q); K.lahti(q);
        K.tegu({ id: 'silt', x, z: z + 1, y, r: 1.3, label: 'Loe silti', fn: () => { const g = G(); g.say(g.P, K.pick(['pank on vanem kui meie võlad', 'ära kuku, seisab siin', 'paas, liivakivi, savi. kiht kihi peal']), 3); } }); }
      { const x = -5, z = z1 + 2, y = maa(x, z); K.inimene({ x, z, y, a: PI - .4, nimi: 'piltnik Kalle', pose: 'seisab', jutt: ['ootan päikest. kolmandat tundi', 'õhtul on siin kõige ilusam', 'liigu vasakule, sa oled mu meri', 'alla viib rada, üles viib kahetsus', 'sada pilti, kõik ühesugused'], look: { top: 0x3a4a5a, hair: 0x5a4a3a, age: 41 } }); }
    }, tapp: []
  });
}
