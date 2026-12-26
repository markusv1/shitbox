// Paldiski Põhjasadam: the quay for the Sweden boat: a railing and bollards over the water, the white ferry that really sails off, a queue of lorries and their drivers. Frame: on the quay edge, +z out to sea.
{
  const T = THREE, PI = Math.PI, Q = 1.2;
  Koht({
    id: 'paldiski_sadam', nimi: 'Paldiski sadam', x: -39125, z: 9035, a: -1.1, r: 45, kaugus: 420, takso: [-38950, 8975, -1.6],
    valis(K) {
      const G = () => K.G, o = K.o, M = c => K.mat(c), meri = -K.g.position.y;
      const maa = (x, z) => { const W = K.G?.W; return W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : Q; }, pind = (x, z) => Math.max(Q, maa(x, z));
      const kast = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, M(c), s);
      // the quay: paving, edge beam, face down into the water, tyres, railing
      kast(-40, -3.6, -7, 40, Q, 4, 0x8d8a84); kast(-40, Q - .35, 3.9, 40, Q + .03, 4.25, 0xd8b23a);
      K.pind(-40, -8, 40, 4, pind);
      for (let u = -38; u <= 38; u += 5.4) { K.mesh(new T.TorusGeometry(.55, .22, 6, 10), M(0x1c1c1e), u, Q - 1, 4.2); }
      for (let u = -39; u <= 39; u += 2.6) kast(u - .05, Q, 3.55, u + .05, Q + 1.05, 3.65, 0xc8ccd0);
      for (const y of [.6, 1.05]) kast(-39, Q + y - .03, 3.56, 39, Q + y + .03, 3.64, 0xc8ccd0);
      K.takista(-40, -3, 3.55, 40, Q + 1.2, 4.2);
      for (const u of [-25, -9, 9, 25]) { K.mesh(K.cyl(.22, .3, .55, 10), M(0x2a2a2e), u, Q + .27, 2.9); K.mesh(K.cyl(.34, .34, .14, 10), M(0x2a2a2e), u, Q + .6, 2.9); K.ring(u, 2.9, .32, Q, Q + .5); }
      K.iste(-9, 2.9, 0, { h: .6, y: Q }); K.iste(9, 2.9, 0, { h: .6, y: Q });
      for (const u of [-30, 30]) { K.mesh(K.cyl(.12, .18, 9, 8), M(0x70757c), u, Q + 4.5, -1); kast(u - .7, Q + 8.9, -1.25, u + .7, Q + 9.2, -.75, 0xf2eecc); K.ring(u, -1, .25, 0, 6); }
      const s1 = K.silt('PÕHJASADAM\nROOTSI LAEVAD', 4.4, 1.3, { bg: '#1f4f8a' }); s1.position.set(-19, Q + 2.5, -3); for (const u of [-20.8, -17.2]) kast(u - .07, Q, -3.1, u + .07, Q + 1.9, -3.02, 0x60656c, true);
      // the ferry: its own group, one mesh a colour
      const laev = new T.Group(); K.g.add(laev);
      { const B = new Map(), lk = (c, x0, y0, z0, x1, y1, z1) => { const g = new T.BoxGeometry(x1 - x0, y1 - y0, z1 - z0).translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2).toNonIndexed(); (B.get(c) || B.set(c, []).get(c)).push(g); };
        const ly = meri, vool = (c, y0, y1) => { const s = new T.Shape(); for (const [i, [x, z]] of [[-40, 15], [-30, 8], [30, 8], [31, 9], [31, 22], [-30, 22]].entries()) i ? s.lineTo(x, -z) : s.moveTo(x, -z); const g = new T.ExtrudeGeometry(s, { depth: y1 - y0, bevelEnabled: false }).rotateX(-PI / 2).translate(0, y0, 0); (B.get(c) || B.set(c, []).get(c)).push(g.index ? g.toNonIndexed() : g); };
        vool(0x8c2a28, ly - 2, ly + .6); vool(0x1f3c6e, ly + .6, ly + 5);
        lk(0xf2f2ee, -28, ly + 5, 9, 26, ly + 9, 21); lk(0xf2f2ee, -26, ly + 9, 10, 14, ly + 11.6, 20); lk(0xe6e6e2, -27, ly + 11.6, 9, -18, ly + 14, 21);
        for (let y of [6.2, 7.6]) for (let x = -26; x < 25; x += 2.4) lk(0x22303c, x, ly + y, 8.9, x + 1.5, ly + y + .8, 21.1);
        lk(0x22303c, -27.1, ly + 12.4, 9.2, -17.9, ly + 13.4, 20.8);
        lk(0xe0b020, 6, ly + 11.6, 13, 11, ly + 16, 17); lk(0x1c1c1e, 6.2, ly + 16, 13.2, 10.8, ly + 17, 16.8);
        for (const x of [-20, 18]) lk(0xe06020, x, ly + 9, 8.7, x + 4, ly + 10.2, 9.4);
        lk(0x50555c, 31, ly + 1, 11, 31.6, ly + 8, 19);
        for (const [c, l] of B) { let n = 0; for (const g of l) n += g.attributes.position.count; const p = new Float32Array(n * 3), q = new Float32Array(n * 3); let i = 0; for (const g of l) { p.set(g.attributes.position.array, i); q.set(g.attributes.normal.array, i); i += g.attributes.position.count * 3; } const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('normal', new T.BufferAttribute(q, 3)); g.setAttribute('uv', new T.BufferAttribute(new Float32Array(n * 2), 2)); laev.add(K.mesh(g, M(c))); }
        const n = K.silt('DEFDS SEAWEED', 14, 1.6, { bg: '#1f3c6e' }); n.position.set(-4, meri + 3.2, 7.9); n.rotation.y = PI; laev.add(n); }
      K.lahti(laev);
      // lorries in the queue, noses to +u
      const veok = (u, v, c, k) => { const h = maa(u, v), k2 = (x0, y0, z0, x1, y1, z1, c) => kast(u + x0, h + y0, v + z0, u + x1, h + y1, v + z1, c);
        k2(-7, 1.1, -1.25, 2.2, 3.7, 1.25, k); k2(-7, .75, -1.1, 4.6, 1.1, 1.1, 0x2c2c30); k2(2.6, .9, -1.25, 5, 3.3, 1.25, c); k2(4.95, 2.05, -1.15, 5.04, 3, 1.15, 0x26343f);
        for (const z of [-1.27, 1.2]) k2(3.7, 2.05, z, 4.8, 3, z + .07, 0x26343f);
        for (const x of [-6, -4.6, 1.6, 4]) for (const z of [-1.1, 1.1]) K.mesh(K.cyl(.52, .52, .4, 10).rotateX(PI / 2), M(0x151517), u + x, h + .52, v + z);
        K.takista(u - 7, h - .5, v - 1.3, u + 5.05, h + 3.7, v + 1.3); };
      veok(-20, -12, 0xc23a2e, 0xd8d8d4); veok(-3, -12, 0x2e7a50, 0x9a4a2a); veok(15, -12, 0x2860a8, 0xd0c070); veok(-8, -19, 0xe0a020, 0x8890a0);
      // drivers and a deckhand
      const juht = (x, z, nimi, a, pose, jutt, look) => K.inimene({ x, z, y: pind(x, z), a, nimi, pose, jutt, look });
      const J = juht(3.9, -9.4, 'rekkajuht Priit', 0, 'seisab', ['laev läheb, mina ei lähe', 'kakskümmend tundi Rootsi, voodis', 'mul on koormas ainult küünlad', 'kohv termoses on esmaspäevast'], { top: 0x3a4a6a, hair: 0x5a4a3a, age: 46 });
      const M2 = juht(21.5, -9.5, 'rekkajuht Sven', -.4, 'seisab', ['ma olen rootslane ainult paberil', 'järjekord on mu teine kodu', 'kas teil on lihapalle v', 'raadio püüab ainult Soomet'], { top: 0xd8702a, hair: 0xd8c890, age: 52 });
      const D = juht(-23, .6, 'madrus', .9, 'seisab', ['pilet v', 'jalgsi ei saa, rekkaga saad', 'kai peal ei ujuta', 'laev ei oota kedagi. peale puhveti'], { top: 0xe8c020, hair: 0x2a2018, age: 29 });
      // the ferry sails: out from the quay, then away; comes back later
      let t = -1;
      K.tick(dt => { if (t < 0) return; t += dt; const s = t < 30 ? t : t < 36 ? 30 : Math.max(0, 66 - t); laev.position.set(-s * s * .35, 0, Math.min(s, 14) * 1.6 + Math.max(0, s - 14) * 4); laev.visible = !(t >= 30 && t < 36); if (t >= 66) { t = -1; G().say(D, 'tagasi. unustas kellegi', 2.4); } });
      K.tegu({ id: 'praam', x: 0, z: 2.4, y: Q, r: 1.8, label: 'Vaata praami minekut', on: () => t < 0, fn: () => { const g = G(); t = 0; g.varu?.helid?.mangi('klirin', g.P.p.x, g.P.p.z, .5); g.say(D, 'TUUUUUUT', 3); g.hiljem?.(3.5, () => g.say(g.P, K.pick(['sinna läheb minu puhkus', 'lehvita, ehk keegi viskab õlut', 'meie opel ei mahuks nagunii']), 2.6)); if (!o.praam) { o.praam = 1; g.add(90, 'saatsid praami ära'); } } });
      K.tegu({ id: 'lehvita', x: 0, z: 2.4, y: Q, r: 1.8, label: 'Lehvita', on: () => t >= 0, fn: () => { const g = G(); g.cheer?.(g.P); g.say(g.P, K.pick(['HEAD AEGA', 'too kommi', 'ära tagasi tule']), 1.8); } });
      K.tegu({ id: 'tuut', x: 10, z: -9.8, y: pind(10, -10), r: 1.6, label: 'Küsi tuututamist', fn: () => { const g = G(); g.say(J, 'TUUT TUUT', 1.8); g.varu?.helid?.mangi('klirin', g.P.p.x, g.P.p.z, 1); if (!o.tuut) { o.tuut = 1; g.add(40, 'said rekkatuudu'); } } });
      K.tegu({ id: 'kyyt', x: 3.9, z: -8.2, y: pind(3.9, -8), r: 1.3, label: 'Küsi küüti Rootsi', fn: () => { const g = G(), n = o.kyyt = (o.kyyt || 0) + 1; g.say(g.P, 'võta mind kaasa', 1.6); g.hiljem?.(1.7, () => g.say(J, ['haagis on täis', 'kas sul pass on v', 'ainult kui laulad', 'no ei'][(n - 1) % 4], 2.4)); if (n == 4) g.add(50, 'said ametliku ei'); } });
      K.tegu({ id: 'sylg', x: -16, z: 2.6, y: Q, r: 1.3, label: 'Sülita merre', taga: 2, fn: () => { const g = G(); g.say(g.P, K.pick(['PLÄKS', 'tuul tõi tagasi', 'rekord, vähemalt kolm meetrit']), 2); } });
    }, tapp: []
  });
}
