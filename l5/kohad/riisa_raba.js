// Riisa raba õpperada Soomaal: laudtee tee äärest rappa, laukad, rabamännid, väike vaatetorn. Laudtee on madal, maha saab astuda igalt poolt. Frame: +z rappa.
{
  const T = THREE, PI = Math.PI;
  Koht({
    id: 'riisa_raba', nimi: 'Riisa raba õpperada', x: 15262, z: 104436, a: 2.31, r: 75, kaugus: 350, etak: [], takso: [15253, 104444, -2.41],
    valis(K) {
      const G = () => K.G, o = K.o, P = LAAS_K.pliiats(K), maa = (x, z) => World.ground(...K.linna(x, z)) - K.g.position.y;
      // the boardwalk: straight runs of planks, out, a loop round the pools and back to the same road
      const tee = (x0, z0, x1, z1) => {
        const piki = Math.abs(z1 - z0) > Math.abs(x1 - x0), L = piki ? Math.abs(z1 - z0) : Math.abs(x1 - x0), n = Math.ceil(L / .5);
        for (let i = 0; i < n; i++) { const t = (i + .5) / n, x = x0 + (x1 - x0) * t, z = z0 + (z1 - z0) * t, y = maa(x, z) + .16, c = i % 3 ? 0xa89878 : 0x978767; piki ? P.kast(c, x - .7, y - .1, z - .22, x + .7, y, z + .22) : P.kast(c, x - .22, y - .1, z - .7, x + .22, y, z + .7); }
        K.pind(Math.min(x0, x1) - .7, Math.min(z0, z1) - .7, Math.max(x0, x1) + .7, Math.max(z0, z1) + .7, (x, z) => maa(x, z) + .16);
      };
      tee(0, 2, 0, 20); tee(0, 20, -20, 20); tee(-20, 20, -20, 56); tee(-20, 56, 18, 56); tee(18, 56, 18, 20); tee(18, 20, 0, 20);
      // pools: flat dark water just over the moss
      const laugas = (x, z, rx, rz) => { const y = maa(x, z) + .05, n = 12; for (let i = 0; i < n; i++) { const a = i / n * PI * 2, b = (i + 1) / n * PI * 2, q = (t, k) => [x + Math.sin(t) * rx * k, y, z + Math.cos(t) * rz * k]; P.kolm(0x1c2a30, [x, y, z], q(a, 1), q(b, 1), [0, 1, 0]); P.nel(0x8a5a34, q(a, 1), q(b, 1), q(b, 1.18), q(a, 1.18), [0, 1, 0]); } };
      for (const [x, z, a, b] of [[-9, 36, 7, 9], [7, 43, 8, 6], [-2, 29, 4, 3], [28, 34, 6, 10], [-31, 44, 7, 6]]) laugas(x, z, a, b);
      // bog pines, tussocks, cotton grass
      let s = 5; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
      for (const [x, z] of [[-6, 14], [8, 12], [-14, 27], [12, 30], [-26, 34], [23, 49], [3, 64], [-13, 63], [-27, 56], [26, 62], [10, 24], [-24, 14]]) { const y = maa(x, z), h = 1.8 + r() * 2.2; P.toru(0x6a4a34, x, y - .2, z, .11, .05, h, 5); for (let i = 0; i < 3; i++) P.toru(0x3c5a34, x, y + h * (.45 + i * .2), z, .8 - i * .2, 0, .8, 6); K.ring(x, z, .2, y - 1, y + h); }
      for (let i = 0; i < 90; i++) { const x = -32 + r() * 62, z = 6 + r() * 60; if (Math.abs(x) < 1.4 || Math.abs(x + 20) < 1.4 || Math.abs(x - 18) < 1.4 || Math.abs(z - 20) < 1.4 || Math.abs(z - 56) < 1.4) continue; const y = maa(x, z); P.toru([0x9a5a34, 0xb0883c, 0x7a7a34][i % 3], x, y - .05, z, .25 + r() * .3, .08, .18 + r() * .15, 5); if (i % 4 == 0) P.toru(0xf2efe6, x + .2, y + .35, z, .07, 0, .1, 5); }
      // the little tower by the far pools and the signboard at the start
      const TX = 0, TZ = 59, ty = maa(TX, TZ);
      for (const x of [-1, 1]) for (const z of [-1, 1]) { P.kast(0x6a5438, TX + x - .1, ty - .5, TZ + z - .1, TX + x + .1, ty + 4, TZ + z + .1); K.takista(TX + x - .1, ty - 1, TZ + z - .1, TX + x + .1, ty + 4, TZ + z + .1); }
      P.kast(0x8a7452, TX - 1.2, ty + 2.6, TZ - 1.2, TX + 1.2, ty + 2.75, TZ + 1.2); for (const z of [-1.15, 1.15]) P.kast(0x8a7452, TX - 1.2, ty + 3.6, TZ + z - .05, TX + 1.2, ty + 3.72, TZ + z + .05); for (let i = 0; i < 8; i++) P.kast(0x6a5438, TX + 1.2, ty + .25 + i * .33, TZ - .35, TX + 1.3, ty + .32 + i * .33, TZ + .35);
      for (const x of [1.3, 2.9]) P.kast(0x6a5438, x - .07, maa(2.1, 3) - .5, 2.93, x + .07, maa(2.1, 3) + 1.9, 3.07); K.takista(1.2, maa(2.1, 3) - 1, 2.85, 3, maa(2.1, 3) + 2, 3.15); P.kast(0x6a5438, 1.1, maa(2.1, 3) + 1.13, 2.91, 3.1, maa(2.1, 3) + 1.87, 2.96);
      P.lopp();
      const silt = K.silt('RIISA RABA · 4,8 km', 2, .7, { bg: '#2e5a34', fg: '#f4f0dc' }); silt.position.set(2.1, maa(2.1, 3) + 1.5, 2.9); silt.rotation.y = PI; K.g.add(silt);
      K.tegu({ id: 'silt', x: 2.1, z: 2, y: maa(2.1, 2), r: 1.6, label: 'Loe infotahvlit', fn: () => G().say(G().P, K.pick(['püsi laudteel, ütleb tahvel', 'laugas on sügavam kui paistab', 'rästik magab. ära ärata']), 2.8) });
      // up on the platform: he stands there and the camera sweeps the bog
      const roni = () => { const g = G(); if (g.P.sc) return; const c = g.koht(K, TX, TZ, PI, ty), Y = c.y + 2.75, q = torn = g.P.sc = { x: c.x, y: Y, z: c.z, face: c.face, out: [c.x, c.y, c.z, c.face], pose: () => {} }; q.vaade = (cam, dt, t) => { const w = c.face + Math.sin(t * .2) * .6; cam.position.set(c.x - Math.sin(w) * 3.5, Y + 3.2, c.z - Math.cos(w) * 3.5); cam.lookAt(c.x + Math.sin(w) * 14, Y - 1.5, c.z + Math.cos(w) * 14); }; g.say(g.P, K.pick(['laukad nagu peeglid', 'kuhu pilk ulatub, ainult raba', 'ilus. isegi ilma õlleta']), 2.8); if (!o.torn) { o.torn = 1; g.add(100, 'vaatasid Riisa raba tornist'); } };
      let torn = null;
      K.tegu({ id: 'torn', x: TX + 1.9, z: TZ, y: ty, r: 1.7, label: 'Roni torni', on: () => !G().P.sc, fn: roni });
      K.tegu({ id: 'alla', x: TX, z: TZ, sc: 1, label: 'Roni alla', on: () => !!torn && K.G.P.sc === torn, fn: () => { const g = G(); g.P.sc = null; const c = g.koht(K, TX + 1.9, TZ, -PI / 2, ty); g.P.p.set(c.x, c.y + .05, c.z); } });
      K.tegu({ id: 'vesi', x: -19.5, z: 36, y: maa(-19.5, 36), r: 1.8, label: 'Kasta käsi laukasse', on: () => !G().P.sc, fn: () => { const g = G(); g.say(g.P, K.pick(['külm nagu pühapäeva hommik', 'pruun aga puhas', 'midagi näksas']), 2.4); if (!o.vesi) { o.vesi = 1; g.add(40, 'katsusid laukavett'); } } });
      K.tegu({ id: 'murakas', x: 17.6, z: 34, y: maa(17.6, 34), r: 1.8, label: 'Korja murakaid', on: () => !G().P.sc, fn: () => { const g = G(), n = o.murakas = (o.murakas || 0) + 1; g.say(g.P, n < 4 ? 'mmm, rabakuld' : 'kõht hakkab juba rääkima', 2.4); if (n == 3) g.add(80, 'sõid rabast murakaid'); } });
      const mari = K.inimene({ x: 18, z: 48, y: maa(18, 48) + .16, a: PI, nimi: 'matkaja Siret', pose: 'seisab', jutt: ['ring viib tee äärde tagasi', 'vaikust on siin kilode kaupa', 'sääsed teavad, et sa tulid', 'torn on raja tagumises otsas', 'räätsad unustasin autosse'], look: { top: 0xc86a2a, hair: 0x6a3a1a, hat: 1, age: 33, female: 1 } });
    }, tapp: []
  });
}
