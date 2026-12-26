// Maasilinna order castle by the Väike väin: ragged limestone walls on a low mound, the conserved part under a turf roof and a vaulted cellar below it. Frame: +x east-northeast along the ruin, +z south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X = -98023.4, Z = 94732.8, MURU = 0x6a8a44;
  Koht({
    id: 'maasi_linnus', nimi: 'Maasilinna varemed', x: X, z: Z, a: .271, r: 40, kaugus: 600, etak: [163917], takso: [-98052, 94687, .6],
    valis(K) {
      const P = LAAS_K.pliiats(K), ki = LAAS_K.kivi(K, false), o = K.o, G = () => K.G;
      const maa = (x, z) => { const [a, b] = K.linna(x, z); return World.ground(a, b) - K.raam.y; };
      // a ragged wall along x or z, in pieces that follow the ground
      const sein = (x0, z0, x1, z1, hs, t = 1.2) => {
        const L = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.round(L / 1.6)), ux = (x1 - x0) / L, uz = (z1 - z0) / L;
        for (let i = 0; i < n; i++) { const a = i * L / n, b = (i + 1) * L / n, ax = x0 + ux * a, az = z0 + uz * a, bx = x0 + ux * b, bz = z0 + uz * b, g = maa((ax + bx) / 2, (az + bz) / 2), h = g + hs[i % hs.length], w = t / 2, p = [Math.min(ax, bx) - Math.abs(uz) * w, Math.min(az, bz) - Math.abs(ux) * w, Math.max(ax, bx) + Math.abs(uz) * w, Math.max(az, bz) + Math.abs(ux) * w];
          const [c, d, e, f] = p; for (const [qx, qz, rx, rz, nn] of [[c, f, e, f, [0, 0, 1]], [e, d, c, d, [0, 0, -1]], [e, f, e, d, [1, 0, 0]], [c, d, c, f, [-1, 0, 0]]]) { const l = Math.hypot(rx - qx, rz - qz); P.nel(ki, [qx, g - 2, qz], [rx, g - 2, rz], [rx, h, rz], [qx, h, qz], nn, [[0, 0], [l / 4, 0], [l / 4, (h - g + 2) / 4], [0, (h - g + 2) / 4]]); }
          P.nel(0x9a9684, [c, h, d], [e, h, d], [e, h, f], [c, h, f], [0, 1, 0]); K.takista(c, g - 3, d, e, h, f); }
      };
      // the conserved block with its turf roof
      const y = maa(5, 7), top = Math.max(y, maa(-2, 0), maa(14, 0)) + 3.3;
      for (const [ax, az, bx, bz, nn] of [[-2, 7.6, 14, 7.6, [0, 0, 1]], [14, -7.6, -2, -7.6, [0, 0, -1]], [14, 7.6, 14, -7.6, [1, 0, 0]], [-2, -7.6, -2, 7.6, [-1, 0, 0]]]) { const l = Math.hypot(bx - ax, bz - az); P.nel(ki, [ax, -3, az], [bx, -3, bz], [bx, top, bz], [ax, top, az], nn, [[0, 0], [l / 4, 0], [l / 4, (top + 3) / 4], [0, (top + 3) / 4]]); }
      K.takista(-2, -5, -7.6, 14, top + 1, 7.6);
      LAAS_K.katus(P, -2, -7.6, 14, 7.6, top, top + 2.2, MURU, 0x5a4432, .5);
      LAAS_K.kaar(P, 0xcfc8b6, 5.1, y - .1, 7.6, 0, 2.3, 2.9, .03); LAAS_K.kaar(P, 0x3a281a, 5.1, y - .1, 7.6, 0, 1.6, 2.5, .07);
      for (const x of [0, 10.5]) LAAS_K.kaar(P, 0x1c1814, x, maa(x, 7.6) + 1.3, 7.6, 0, .5, 1, .04);
      // the open ruin to the west and the stump of the east end
      sein(-22, -7, -3.2, -7, [2.6, 1.8, 3.2, 1.2, 2.2]); sein(-22, 7, -13, 7, [1.4, 2.8, 2, .9]); sein(-9, 7, -3.2, 7, [1.6, 2.6, 2.1]); sein(-22, -6, -22, 6, [3.6, 4.2, 2.4, 1.1, 2]); sein(-12, -6, -12, -1.5, [1.1, .8, 1.4]);
      sein(17, -7, 23, -7, [1.8, 1.1, .7]); sein(23, -6, 23, 3, [1.2, 2.2, 1.5]); sein(17, 7, 21, 7, [.8, 1.3]);
      for (const [x, z, r] of [[-18, 2, .6], [-6, -3, .45], [19, 2, .7], [-25, 9, .5], [-15, -10, .55]]) { const g = new T.DodecahedronGeometry(r, 0), m = K.mesh(g, K.mat(0xb0a894), x, maa(x, z) + r * .3, z); m.rotation.set(x, z, r); K.ring(x, z, r, maa(x, z) - 1, maa(x, z) + r); }
      { const gy = maa(8, 9.4); P.kast(0x5a4430, 7.9, gy - .3, 9.3, 8.1, gy + 1.1, 9.5); const s = K.silt('MAASILINNA\nordulinnus, 14. saj', 2, .8, { bg: '#5a3a24', fg: '#f4ecd8' }); s.position.set(8, gy + 1.55, 9.52); K.g.add(s); }
      P.lopp();
      K.uks(5.1, 7.7, 0, { to: 'kelder', label: 'Astu keldrisse', y, w: 1.7 });
      K.tegu({ id: 'silt', x: 8, z: 10.5, y: maa(8, 10.5), r: 1.5, label: 'Loe silti', fn: () => { const g = G(), n = o.silt = (o.silt || 0) + 1; g.say(g.P, ['ordu ehitas, et saarlasi valvata', '1576 lasti õhku. taanlaste käsul', 'keegi teine ei tohtinud saada'][(n - 1) % 3], 3); if (n == 1) g.add(40, 'said Maasilinnaga targemaks'); } });
      const vaht = K.inimene({ x: -16, z: -1, y: maa(-16, -1), a: H2, nimi: 'rüütel Margus', pose: 'seisab', jutt: ['nädalavahetusel olen rüütel', 'turvis on plekk, töö on päris', 'sealt paistab meri, sealt tuli vaenlane', 'kelder on terve, ülejäänu mitte eriti'], look: { top: 0x9aa0a4, hair: 0x5a3a20, beard: 1, age: 37 } });
      K.tegu({ id: 'moos', x: -14.4, z: -1, y: maa(-14.4, -1), r: 1.4, label: 'Löö mõõgaga õhku', fn: () => { const g = G(), n = o.mook = (o.mook || 0) + 1; g.fx?.('throw'); g.say(vaht, ['õhk sai surma', 'randmest, mitte seljast', 'rüütlit sinust ei saa, aga kokk võib'][(n - 1) % 3], 2.6); if (n == 1) g.add(30, 'vehkisid puumõõgaga'); } });
    },
    sees: {
      kelder: { h: 4, valgus: { taevas: 0xc8a880, maa: 0x4a3a2a }, tee(K) {
        const P = LAAS_K.pliiats(K), ki = LAAS_K.kivi(K, false), o = K.o, G = () => K.G, X0 = .5, X1 = 9.7, Z0 = -2.5, Z1 = 7.6, C = (X0 + X1) / 2, W = (X1 - X0) / 2, N = 8;
        const V = i => { const q = PI - i / N * PI; return [C + Math.cos(q) * W, 1.7 + Math.sin(q) * 2]; };
        K.pind(X0, Z0, X1, Z1, 0);
        for (let i = 0; i < 8; i++) for (let j = 0; j < 9; j++) { const x = X0 + i * W / 4, z = Z0 + j * 1.122; P.nel((i + j) % 3 ? 0x7a7468 : 0x6a655c, [x, 0, z], [x + W / 4, 0, z], [x + W / 4, 0, z + 1.122], [x, 0, z + 1.122], [0, 1, 0]); }
        for (const [x, n] of [[X0, 1], [X1, -1]]) P.nel(ki, [x, 0, Z0], [x, 0, Z1], [x, 1.7, Z1], [x, 1.7, Z0], [n, 0, 0], [[0, 0], [2.5, 0], [2.5, .43], [0, .43]]);
        for (let i = 0; i < N; i++) { const [ax, ay] = V(i), [bx, by] = V(i + 1); P.nel(ki, [ax, ay, Z0], [ax, ay, Z1], [bx, by, Z1], [bx, by, Z0], [C - (ax + bx) / 2, 1.7 - (ay + by) / 2, 0], [[0, i / 5], [2.5, i / 5], [2.5, (i + 1) / 5], [0, (i + 1) / 5]]); for (const [z, n] of [[Z0, 1], [Z1, -1]]) P.kolm(ki, [C, 1.7, z], [ax, ay, z], [bx, by, z], [0, 0, n]); }
        for (const [z, n] of [[Z0, 1], [Z1, -1]]) P.nel(ki, [X0, 0, z], [X1, 0, z], [X1, 1.7, z], [X0, 1.7, z], [0, 0, n], [[0, 0], [2.3, 0], [2.3, .43], [0, .43]]);
        K.takista(X0 - .4, 0, Z0 - .4, X0, 4, Z1); K.takista(X1, 0, Z0 - .4, X1 + .4, 4, Z1); K.takista(X0, 0, Z0 - .4, X1, 4, Z0); K.takista(X0, 0, Z1, X1, 4, Z1 + .4);
        LAAS_K.kaar(P, 0x3a281a, 5.1, 0, Z1, PI, 1.6, 2.5, .03);
        // torches, barrels, a table with mugs and a heap of stone shot
        const leegid = []; for (const [x, z] of [[X0 + .15, 1], [X1 - .15, 1], [X0 + .15, 5], [X1 - .15, 5]]) { P.toru(0x4a3020, x, 1.3, z, .04, .06, .45, 6); const f = new T.Mesh(new T.ConeGeometry(.09, .28, 6), new T.MeshBasicMaterial({ color: 0xffa030 })); f.position.set(x, 1.9, z); K.g.add(f); K.lahti(f); leegid.push(f); }
        K.tick((dt, t) => leegid.forEach((f, i) => f.scale.y = 1 + Math.sin(t * 7 + i * 2) * .12));
        for (const [x, z] of [[1.3, -1.6], [2.2, -1.7], [1.2, -.7]]) K.asi('tynn', x, z, 0);
        for (const [x, y, z] of [[8.6, .25, -1.6], [9.1, .25, -1.3], [8.9, .25, -2], [8.85, .65, -1.6]]) K.mesh(new T.SphereGeometry(.26, 8, 6), K.mat(0x9a9684), x, y, z); K.takista(8.2, 0, -2.4, X1, .9, -1);
        K.asi('laud', 7.4, 2.6, H2); for (const d of [-.8, .8]) { K.asi('pink', 7.4 + d, 2.6, d < 0 ? H2 : -H2, { w: 1.4 }); K.iste(7.4 + d, 2.6, d < 0 ? H2 : -H2, { h: .45 }); }
        K.uks(5.1, Z1 - .15, PI, { to: null, label: 'Mine välja', w: 1.6 });
        P.lopp(); K.valgus(3, 3, 1, 0xffb060, 7, 14); K.valgus(7, 3, 5, 0xffb060, 7, 14);
        const mees = K.inimene({ x: 3.4, z: -.6, a: .4, nimi: 'keldrimeister Toomas', pose: 'seisab', jutt: ['siin püsib õlu külm ka augustis', 'võlv on vanem kui su kindlustus', 'kuulid on kivist, ära proovi taskusse', 'kummitust pole. köhin mina'], look: { top: 0x5a3a2a, hair: 0x6a6a6a, beard: 1, age: 58 } });
        K.tegu({ id: 'kali', x: 3.9, z: .6, r: 1.3, label: 'Võta ordukali', fn: () => { const g = G(); g.item.laas_kali ||= { n: 'ordukali', joob: 3, make: () => new T.Mesh(new T.CylinderGeometry(.06, .055, .14, 9), K.mat(0x7a5430)) }; g.drink('laas_kali'); g.say(mees, K.pick(['ordu retsept, pärm eilne', 'ära küsi, mis põhjas on', 'rüütli ports']), 2.4); if (!o.kali) { o.kali = 1; g.add(30, 'jõid keldris kalja'); } } });
        K.tegu({ id: 'kaja', x: 5.1, z: 3, r: 1.5, label: 'Hõika võlvi all', fn: () => { const g = G(), n = o.kaja = (o.kaja || 0) + 1; g.say(g.P, 'HÕIII', 1.6); g.hiljem(1.2, () => g.say(mees, ['hõiii... õiii... iii', 'kaja vastas viisakamalt', 'veel kord ja võlv annab järele. nali'][(n - 1) % 3], 2.6)); if (n == 1) g.add(30, 'proovisid keldri kaja'); } });
      } }
    }
  });
}
