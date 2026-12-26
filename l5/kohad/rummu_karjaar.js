// Rummu karjäär: the pale ash hill, the turquoise water with roofless sunken limestone houses, a sand beach, a jetty and SUP boards for rent. Frame: the beach on the west shore, +z south, the water to the east.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, PU = 0x8a6038, TU = 0x4a2f1c, VA = 0xeae6da, PA = 0xa8a394, MU = 0x1c1a18;
  // the sunken house of the map: the corners of its outline
  const MAJA = [[36.8, 9.8], [58.8, 13.3], [57.8, 19.8], [44.5, 17.5], [42.8, 29], [33.8, 27.5]];
  let MT, MK;
  const tekstuurid = K => {
    if (MT) return; let s = 9; const r = () => (s = s * 16807 % 2147483647) / 2147483647, kordub = (m, k) => { m.map.wrapS = m.map.wrapT = T.RepeatWrapping; m.map.repeat.set(k, k); return m; };
    MT = kordub(K.tex(256, 256, g => { g.fillStyle = '#d9d6cb'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 900; i++) { const q = r(); g.fillStyle = q < .5 ? '#cbc7ba' : q < .8 ? '#e8e5da' : '#b9b4a6'; g.fillRect(r() * 256, r() * 256, 2 + r() * 5, 2 + r() * 9); } for (let i = 0; i < 26; i++) { g.fillStyle = 'rgba(120,112,96,.25)'; const x = r() * 256, y = r() * 256; g.fillRect(x, y, 2.5, 30 + r() * 90); } }), 1 / 24);
    MK = kordub(K.tex(256, 256, g => { g.fillStyle = '#948f80'; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 16; j++) { let x = -r() * 30; while (x < 256) { const w = 18 + r() * 34, q = r() * 30 - 15; g.fillStyle = `rgb(${176 + q | 0},${171 + q | 0},${154 + q | 0})`; g.fillRect(x, j * 16 + 1, w - 2, 14); x += w; } } }), 1 / 4);
    MT.side = MK.side = T.DoubleSide;
  };
  const vorm = (K, m, p, uv) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.computeVertexNormals(); return K.mesh(g, m); };
  // a sheet over the real ground, on the grid of the map itself (its squares split the same way), where ok says so
  const laotus = (K, m, x0, z0, x1, z1, s, lift, ok) => {
    const W = K.G?.W || World, ox = K.g.position.x, oz = K.g.position.z, p = [], uv = [], q = (X, Z) => [X - ox, W.ground(X, Z) - K.g.position.y + lift, Z - oz, X, Z];
    for (let X = Math.floor((ox + x0) / s) * s; X < ox + x1; X += s) for (let Z = Math.floor((oz + z0) / s) * s; Z < oz + z1; Z += s) {
      const a = q(X, Z), b = q(X + s, Z), c = q(X + s, Z + s), d = q(X, Z + s);
      for (const t of [[a, d, b], [c, b, d]]) if (ok(t.map(v => v[1] + K.g.position.y - lift))) for (const v of t) { p.push(v[0], v[1], v[2]); uv.push(v[3] % 960, v[4] % 960); }
    }
    if (p.length) vorm(K, m, p, uv);
  };
  // a roofless wall with window holes from (x0, z0) to (x1, z1), standing in the water
  const muur = (K, x0, z0, x1, z1, y0, y1, seed) => {
    let s = seed * 733 + 41; const r = () => (s = s * 16807 % 2147483647) / 2147483647, L = Math.hypot(x1 - x0, z1 - z0), a = Math.atan2(-(z1 - z0), x1 - x0), n = Math.max(1, Math.round(L / 2.6)), w = L / n;
    const osa = (q, lai, a0, a1) => K.kastR(x0 + (x1 - x0) * q / L, z0 + (z1 - z0) * q / L, a, lai / 2, .32, a0, a1, MK);
    for (let i = 0; i < n; i++) { const k = y1 - r() * 1.3; osa(i * w + w * .18, w * .36, y0, k); osa(i * w + w * .82, w * .36, y0, k - r() * .8); osa(i * w + w * .5, w * .3, y0, y0 + 2.3 + r() * .2); if (k > y0 + 4.3) osa(i * w + w * .5, w * .32, y0 + 3.9, k - .2); }
  };

  Koht({
    id: 'rummu_karjaar', nimi: 'Rummu karjäär', x: -30862, z: 22598, a: 0, r: 190, kaugus: 420, etak: [5904806], takso: [-30896, 22528, 1.2],
    valis(K) {
      tekstuurid(K);
      const G = () => K.G, o = K.o, M = c => K.mat(c), W = K.G?.W || World, Y = K.g.position.y, maa = (x, z) => W.ground(...K.linna(x, z)) - Y;
      // the level of the water, as the sea part draws it
      const VT = 22; const vesi = () => { const t = K.G?.varu?.meri?.tase?.(...K.linna(20, 8)); return t == null || Math.abs(t - VT) > 1.2 ? VT : t; }, vy = vesi() - Y;
      const heli = n => G()?.varu?.helid?.mangi(n, G().P?.p?.x, G().P?.p?.z, .8), kast = (x0, y0, z0, x1, y1, z1, c, solid = false) => K.box(x0, y0, z0, x1, y1, z1, typeof c == 'number' ? M(c) : c, solid);
      // the ash hill and the beach
      laotus(K, MT, -235, -200, -30, 40, 8, .14, h => Math.min(...h) > 24.6 && Math.max(...h) > 26);
      laotus(K, M(0xdcc48e), -48, -40, 44, 46, 4, .07, h => Math.min(...h) < 23 && Math.max(...h) > 21.2);
      // the sunken house: walls go down to the bottom
      MAJA.forEach(([x, z], i) => { const [u, v] = MAJA[(i + 1) % MAJA.length]; muur(K, x, z, u, v, vy - 2.2, vy + 4.6, i + 2); });
      muur(K, 46, 11.3, 45, 17.6, vy - 2.2, vy + 3, 9);
      // more of them farther out: a gable end, a row of pillars, a corner
      muur(K, 24, 46, 33, 49, vy - 2.2, vy + 3.6, 11); muur(K, 33, 49, 31, 55, vy - 2.2, vy + 2.4, 12);
      for (let i = 0; i < 5; i++) kast(52 + i * 3.2, vy - 2.2, 37 + i * .4, 52.8 + i * 3.2, vy + .5 + (i * 7 % 4) * .45, 37.8 + i * .4, MK, true);
      muur(K, 70, 24, 71, 34, vy - 2.2, vy + 3, 13);
      vorm(K, MK, [58, vy - .3, 27, 62, vy + .7, 27, 62, vy + .7, 31, 58, vy - .3, 27, 62, vy + .7, 31, 58, vy - .3, 31], [0, 0, 4, 1, 4, 4, 0, 0, 4, 4, 0, 4]);
      // the jetty from the sand into the water
      const lx0 = -6, lx1 = 13, lz = 6, ly = vy + 1.08;
      for (let x = lx0; x < lx1; x += .7) kast(x, ly - .12, lz - 1.1, x + .62, ly, lz + 1.1, PU); for (let x = lx0 + .5; x < lx1; x += 3) for (const z of [-1, 1]) kast(x - .1, vy - 2, lz + z - .1, x + .1, ly + .25, lz + z + .1, TU);
      K.pind(lx0 - .6, lz - 1.1, lx1, lz + 1.1, ly); K.pind(lx0 - 4, lz - 1.1, lx0 - .6, lz + 1.1, (x, z) => maa(x, z) + (ly - maa(x, z)) * Math.max(0, Math.min(1, (x - lx0 + 4) / 3.4)));
      for (let i = 0; i < 6; i++) { const x = lx0 - 3.6 + i * .6, q = maa(x, lz) + (ly - maa(x, lz)) * Math.min(1, (x - lx0 + 4) / 3.4); kast(x - .3, q - .2, lz - 1.1, x + .28, q, lz + 1.1, PU); }
      // the rent hut and its boards
      { const x = -14, z = -5, y = maa(x, z); kast(x - 2.2, y - .6, z - 1.8, x + 2.2, y + .08, z + 1.8, 0x6a5a48); kast(x - 2.1, y, z - 1.7, x - 1.9, y + 2.6, z + 1.7, 0x3a7a8a, true); kast(x - 2.1, y, z - 1.7, x + 1.9, y + 2.6, z - 1.5, 0x3a7a8a, true); kast(x - 2.1, y, z + 1.5, x + 1.9, y + 2.6, z + 1.7, 0x3a7a8a, true); kast(x - 2.5, y + 2.6, z - 2.1, x + 2.8, y + 2.78, z + 2.1, 0x2a4a54); kast(x + 1.5, y, z - 1.5, x + 1.9, y + 1, z + .4, PU, true); kast(x + 1.4, y + 1, z - 1.6, x + 2.05, y + 1.08, z + .5, VA);
        const s = K.silt('SUPI LAUAD', 3.2, .6, { bg: '#f0e6cc', fg: '#1a5a6a' }); s.position.set(x + 2.82, y + 2.35, z); s.rotation.y = H2; K.g.add(s); K.lahti(s);
        for (let i = 0; i < 4; i++) K.mesh(new T.SphereGeometry(.5, 10, 6).scale(.7, 2.4, .14), M([0xf0a030, 0x30a0c0, 0xe85a6a, 0x70b050][i]), x - 1.4 + i * .85, y + 1.3, z + 1.95);
        for (let i = 0; i < 3; i++) { const bx = -5.4, bz = -2 + i * 1.3, b = maa(bx, bz); K.mesh(new T.SphereGeometry(.5, 12, 6).scale(3, .14, .75), M([0x30a0c0, 0xf0a030, 0xe85a6a][i]), bx, b + .14, bz); } }
      // towels, an umbrella, the ice cream box
      for (const [x, z, c] of [[-13, 11, 0xd8483a], [-17, 19, 0x3a6ac0], [-19, 25, 0xe8b830]]) { const y = maa(x, z); kast(x - .9, y - .2, z - .5, x + .9, y + .1, z + .5, c); }
      { const x = -15, z = 13, y = maa(x, z); kast(x - .04, y, z - .04, x + .04, y + 2.1, z + .04, VA); K.mesh(new T.ConeGeometry(1.4, .55, 8), M(0xe85a3a), x, y + 2.3, z); K.ring(x, z, .15, y, y + 2); }
      { const x = -14, z = 4, y = maa(x, z); kast(x - .8, y, z - .5, x + .8, y + .95, z + .5, 0xf4f0e4, true); kast(x - .8, y + .95, z - .5, x + .8, y + 1.02, z + .5, 0x3a8a9a); const s = K.silt('JÄÄTIS 2 €', 1.4, .36, { bg: '#fff', fg: '#c83a5a' }); s.position.set(x + .82, y + .65, z); s.rotation.y = H2; K.g.add(s); K.lahti(s); }
      // the board under his feet
      const laud = new T.Group(); { const q = new T.Mesh(new T.SphereGeometry(.5, 12, 6).scale(.85, .16, 3), M(0x30a0c0)), aer = new T.Mesh(new T.BoxGeometry(.05, 1.9, .05), M(TU)), leht = new T.Mesh(new T.BoxGeometry(.05, .45, .22), M(0xf0a030)); aer.position.set(.45, .9, .3); aer.rotation.x = -.25; leht.position.set(.45, -.03, .53); laud.add(q, aer, leht); } laud.visible = false; K.g.add(laud); K.lahti(laud);
      // ---- on the water: he steers with the keys or the stick
      let soit = null;
      const vette = ujub => {
        const g = G(), [x, z] = K.linna(ujub ? 7 : lx1 + 1.8, ujub ? 13 : lz), [ox, oz] = K.linna(-6, 2);
        const q = soit = g.P.sc = { x, y: Y + vy + (ujub ? -.3 : .1), z, face: H2, v: 0, ujub, cam: [H2, .32, 6.2], eye: ujub ? .6 : 1.5, out: [ox, Y + maa(-6, 2), oz, -H2], pose: (m, t) => {
          if (q.ujub) { m.body.rotation.x = 1.3; m.body.position.set(0, .15, -.8); const k = Math.sin(t * (3 + Math.abs(q.v) * 2)); m.armL?.rotation.set(-2.6 + k * .9, 0, .3); m.armR?.rotation.set(-2.6 - k * .9, 0, -.3); m.legL?.rotation.set(k * .25, 0, 0); m.legR?.rotation.set(-k * .25, 0, 0); }
          else { const k = q.v > .2 ? Math.sin(t * 4) * .3 : 0; m.armL?.rotation.set(-.9 + k, 0, -.25); m.armR?.rotation.set(-1.1 + k, 0, -.2); }
        } };
        heli('splash'); g.fx?.('splash'); g.say(g.P, ujub ? K.pick(['KÜLM', 'ui ui ui', 'karastav. valetan']) : K.pick(['seisan. veel', 'kapten mis kapten', 'ära nüüd kõiguta']), 2.6);
      };
      K.tick((dt, t) => {
        const q = soit, g = G(); if (!q) return; if (g.P.sc !== q) { soit = null; laud.visible = false; return; }
        const i = g.inp || { x: 0, y: 0 }, max = q.ujub ? 2.2 : 3.6; q.v += (i.y * max - q.v) * Math.min(1, dt * 1.6); q.face -= i.x * dt * 1.7;
        const nx = q.x + Math.sin(q.face) * q.v * dt, nz = q.z + Math.cos(q.face) * q.v * dt, sygav = (x, z) => W.ground(x, z) < Y + vy - .35 && !W.hits(x, Y + vy - .1, z, .45, 1.2);
        if (sygav(nx + Math.sin(q.face) * Math.sign(q.v) * .9, nz + Math.cos(q.face) * Math.sign(q.v) * .9)) { q.x = nx; q.z = nz; } else q.v *= -.3;
        q.cam[0] = q.face; laud.visible = !q.ujub; laud.position.set(q.x - K.g.position.x, vy + .06 + Math.sin(t * 1.7) * .02, q.z - K.g.position.z); laud.rotation.y = q.face;
        if (!o.maja && Math.hypot(q.x - K.linna(46, 18)[0], q.z - K.linna(46, 18)[1]) < 17) { o.maja = 1; g.add(180, 'sõudsid uppunud majade juurde'); g.say(g.P, 'keegi unustas maja vette', 3); }
      });
      const kaldale = () => { const g = G(), s = soit; soit = null; g.P.sc = null; if (s) { g.P.p.set(...s.out.slice(0, 3)); g.P.p.y += .1; g.P.v.set(0, 0, 0); g.P.face = g.cv.yaw = s.out[3]; } laud.visible = false; heli('splash'); g.say(g.P, 'maa. armas maa', 2.2); };
      K.tegu({ id: 'kaldale', x: 0, z: 0, sc: 1, label: 'Tule kaldale', on: () => !!soit && G()?.P?.sc === soit, fn: kaldale });
      K.tegu({ id: 'sukeldu', x: 0, z: 0, sc: 1, label: () => soit?.ujub ? 'Sukeldu' : 'Hüppa vette', on: () => !!soit && G()?.P?.sc === soit, fn: () => { const g = G(); heli('splash'); g.fx?.('splash'); if (soit.ujub) { g.say(g.P, K.pick(['BULBULBUL', 'all on vana aken', 'nägin ahvenat']), 2.4); if (!o.suka) { o.suka = 1; g.add(90, 'sukeldusid karjääris'); } } else { soit.ujub = 1; soit.y -= .4; soit.eye = .6; laud.visible = false; g.say(g.P, 'PLARTS', 2); } } });
      const laenutaja = K.inimene({ x: -11.4, z: -5.4, y: maa(-11.4, -5.4), a: H2, nimi: 'laenutaja Rasmus', pose: 'seisab', jutt: ['laud on viis eurot, kukkumine tasuta', 'ära sõua seina sisse, sein on vana', 'vesi on selge. näed oma vigu põhjas', 'mäe otsast näeb kõike. ka mind', 'müüri otsa ei roni, kuuled'], look: { top: 0x2aa0b0, hair: 0xd8b050, age: 24 } });
      K.tegu({ id: 'sup', x: -5.4, z: -.6, y: maa(-5.4, -.6), r: 2.4, label: 'Rendi SUP (5 €)', fn: () => { const g = G(); if (!o.sup && !g.maksa?.(5)) return g.say(laenutaja, 'viis eurot ennem', 2.4); if (!o.sup) { o.sup = 1; g.add(70, 'rentisid SUP laua'); } vette(0); } });
      K.tegu({ id: 'sup2', x: lx1 - .6, z: lz, y: ly, r: 1.6, label: () => o.sup ? 'Astu SUP lauale' : 'Rendi SUP (5 €)', fn: () => { const g = G(); if (!o.sup && !g.maksa?.(5)) return g.say(g.P, 'raha jäi autosse', 2.4); if (!o.sup) { o.sup = 1; g.add(70, 'rentisid SUP laua'); } vette(0); } });
      K.tegu({ id: 'ujuma', x: -12, z: 15.6, y: maa(-12, 15.6), r: 2.6, label: 'Mine ujuma', fn: () => { vette(1); if (!o.uju) { o.uju = 1; G().add(90, 'ujusid Rummu karjääris'); } } });
      K.tegu({ id: 'jaatis', x: -12.4, z: 4, y: maa(-12.4, 4), r: 1.4, label: 'Osta jäätis (2 €)', fn: () => { const g = G(); if (!g.maksa?.(2)) return g.say(g.P, 'ainult päike on tasuta', 2.4); g.fx?.('gulp'); g.say(g.P, K.pick(['ajukülm', 'vanilje ja liiv', 'sulas enne suhu']), 2.4); if (!o.jaa) { o.jaa = 1; g.add(40, 'sõid rannajäätist'); } } });
      K.tegu({ id: 'paevitaja', x: -13, z: 11, y: maa(-13, 11), r: 1.4, label: 'Päevita', fn: () => { const g = G(), p = g.P.p, [x, z] = K.linna(-13, 11); g.P.sc = { x, y: Y + maa(-13, 11) + .1, z, face: -H2, out: [p.x, p.y, p.z, g.P.face], iste: 1, pose: m => { m.body.rotation.x = -H2; m.body.position.set(0, .16, .85); } }; g.say(g.P, K.pick(['külg küpseb', 'äratage õlleks', 'see on töö, mida oskan']), 2.6); if (!o.paev) { o.paev = 1; g.add(40, 'päevitasid karjääri rannas'); } } });
      const memm = K.inimene({ x: -16, z: 18, y: maa(-16, 18) + .02, a: 1.2, nimi: 'ujuja Maie', pose: 'istub', jutt: ['vesi on kakskümmend. vist viisteist', 'olen kolm korda üle ujunud. mõttes', 'ära pritsi', 'valge mägi, ja mitte lumi', 'su püksid on märjad juba ette'], look: { top: 0xd8486a, hair: 0xd8d8d8, glasses: 1, age: 68, female: 1 } });
      // ---- the top of the ash hill: flag, view, slide down
      { const tx = -139, tz = -102, ty = maa(tx, tz); kast(tx - .06, ty - .2, tz - .06, tx + .06, ty + 3.4, tz + .06, TU); kast(tx + .06, ty + 2.6, tz - .02, tx + 1.3, ty + 3.35, tz + .02, 0xd8483a); K.ring(tx, tz, .15, ty, ty + 3);
        const s = K.silt('TUHAMÄGI', 2, .5, { bg: '#f0e6cc', fg: '#4a2a18' }); s.position.set(tx + 2.5, maa(tx + 2.5, tz) + 1.2, tz + 2); s.rotation.y = 1.2; K.g.add(s); K.lahti(s); kast(tx + 2.45, maa(tx + 2.5, tz) - .2, tz + 1.9, tx + 2.55, maa(tx + 2.5, tz) + 1, tz + 2.1, TU);
        K.tegu({ id: 'tipp', x: tx + 1, z: tz + 1, y: maa(tx + 1, tz + 1), r: 3, label: 'Vaata ümber', fn: () => { const g = G(); g.say(g.P, K.pick(['ma olen mäe kuningas', 'all on sinine supitaldrik', 'tuhk kingades']), 2.8); if (!o.tipp) { o.tipp = 1; g.add(150, 'ronisid tuhamäe otsa'); } } });
        let lask = null;
        K.tegu({ id: 'liug', x: tx + 3, z: tz - 1, y: maa(tx + 3, tz - 1), r: 3, label: 'Lase tuhast alla', fn: () => { const g = G(), p = g.P.p, a = K.linna(tx + 3, tz - 1), b = K.linna(tx + 66, tz + 30); const q = lask = g.P.sc = { x: a[0], y: p.y, z: a[1], face: Math.atan2(b[0] - a[0], b[1] - a[1]), k: 0, a, b, cam: [Math.atan2(b[0] - a[0], b[1] - a[1]), .4, 6], out: [p.x, p.y, p.z, g.P.face], pose: (m, t) => { g.sit?.(m, t); m.armL?.rotation.set(-2.4, 0, .5); m.armR?.rotation.set(-2.4, 0, -.5); } }; g.say(g.P, 'JUHUUUU', 2.6); heli('sammud'); } });
        K.tick(dt => { const q = lask, g = G(); if (!q) return; if (g.P.sc !== q) { lask = null; return; } q.k = Math.min(1, q.k + dt / 6); const e = q.k * q.k * (3 - 2 * q.k); q.x = q.a[0] + (q.b[0] - q.a[0]) * e; q.z = q.a[1] + (q.b[1] - q.a[1]) * e; q.y = W.ground(q.x, q.z) + .05; if (Math.random() < dt * 14) g.puff?.(g.V(q.x, q.y + .2, q.z), 2, 0xe0ddd2); if (q.k >= 1) { lask = null; g.P.sc = null; g.P.p.set(q.x, q.y + .1, q.z); g.P.face = q.face; g.say(g.P, 'püksid on valged', 2.6); if (!o.liug) { o.liug = 1; g.add(120, 'liuglesid tuhamäelt alla'); } } });
        K.tegu({ id: 'pidur', x: 0, z: 0, sc: 1, label: 'Pidurda', on: () => !!lask && G()?.P?.sc === lask, fn: () => { const g = G(), q = lask; lask = null; g.P.sc = null; g.P.p.set(q.x, q.y + .1, q.z); g.say(g.P, 'kannad põlevad', 2.2); } }); }
    },
    kauge(K) { World.ground(-30862, 22598); for (const [x, z, u, v] of [[36.8, 9.8, 58.8, 13.3], [42.8, 29, 33.8, 27.5], [24, 46, 33, 49]]) K.kastR((x + u) / 2, (z + v) / 2, Math.atan2(-(v - z), u - x), Math.hypot(u - x, v - z) / 2, .4, -2, 3.5, K.mat(0xa8a394), false); },
    tapp: []
  });
}
