// Sangaste Andrease kirik: white stone church of 1742 with a red roof, arched windows, the classicist west portal and the wooden tower of 1873 with four gables, a shingled spire and a gilt cockerel. Frame: the middle of the house, +x east (the altar), +z south.
{
  const T = THREE, PI = Math.PI, X0 = 96257, Z0 = 165112;
  const VA = 0xeeeade, KA = 0x9c3e2c, TU = 0x4a3426, SI = 0x5a4a3e, KU = 0xd8ac38, KI = 0x8a857c;
  const maa = K => (x, z) => World.ground(...K.linna(x, z)) - World.ground(X0, Z0);
  const viil = (K, p, m) => { const G = new T.BufferGeometry(); G.setAttribute('position', new T.Float32BufferAttribute(p.flat(), 3)); G.computeVertexNormals(); K.mesh(G, m); };
  const hoone = (K, taie) => {
    const R = K.mat(KA, { side: T.DoubleSide }), W = K.mat(VA);
    const plokk = (x0, z0, x1, z1, h) => K.box(x0, -1.5, z0, x1, h, z1, W, !!taie);
    const katus = (x0, z0, x1, z1, y, h, s) => { const m = (z0 + z1) / 2, a = [x0, y, z0], b = [x1, y, z0], c = [x1, y, z1], d = [x0, y, z1], e = [x0 + s, y + h, m], f = [x1 - s, y + h, m]; viil(K, [d, c, f, d, f, e, b, a, e, b, e, f, a, d, e, c, b, f], R); };
    plokk(-16.5, -8.8, 6, 9.3, 7.6); katus(-17, -9.3, 6.5, 9.8, 7.6, 7.2, 4.5);
    plokk(6, -6.8, 18.1, 7.2, 7); katus(5.8, -7.2, 18.6, 7.6, 7, 5.6, 4);
    plokk(5.8, -10.5, 12.9, -6.8, 4); katus(5.5, -10.8, 13.2, -6.6, 4, 2, 1.5);
    const X = -12.4, k = 4.1, H = 19;
    K.box(X - k, 0, -k, X + k, H, k, W, !!taie); K.box(X - k - .25, H, -k - .25, X + k + .25, H + .35, k + .25, K.mat(SI), false);
    for (let i = 0; i < 4; i++) { const q = i * PI / 2, c = Math.round(Math.cos(q)), s = Math.round(Math.sin(q)), p = (u, y, v) => [X + u * c + v * s, y, -u * s + v * c];
      viil(K, [p(-k, H + .35, k), p(k, H + .35, k), p(0, H + 4.4, k)], K.mat(VA, { side: T.DoubleSide })); viil(K, [p(-k - .3, H + .35, k + .2), p(0, H + 4.8, k + .2), p(0, H + 4.8, 0), p(-k - .3, H + .35, k + .2), p(0, H + 4.8, 0), p(-.1, H + .35, 0), p(0, H + 4.8, k + .2), p(k + .3, H + .35, k + .2), p(.1, H + .35, 0), p(0, H + 4.8, k + .2), p(.1, H + .35, 0), p(0, H + 4.8, 0)], K.mat(SI, { side: T.DoubleSide })); }
    const tahk = (r0, r1, y0, y1, c) => { const m = K.mesh(new T.CylinderGeometry(r1, r0, y1 - y0, 8), K.mat(c), X, (y0 + y1) / 2, 0); m.rotation.y = PI / 8; };
    tahk(3.6, 2.2, H + 2.4, H + 6, SI); tahk(1.7, 1.7, H + 6, H + 8.6, VA); tahk(2.2, 1.5, H + 8.6, H + 9.6, SI); tahk(1.5, .06, H + 9.6, H + 15, SI);
    K.mesh(K.sph(.35, 8, 6), K.mat(KU), X, H + 15, 0); K.box(X - .05, H + 15, -.05, X + .05, H + 16.4, .05, K.mat(KU), false);
    K.box(X - .5, H + 16.4, -.05, X + .4, H + 16.8, .05, K.mat(KU), false); K.box(X + .25, H + 16.7, -.05, X + .55, H + 17.15, .05, K.mat(KU), false); K.box(X - .8, H + 16.6, -.04, X - .45, H + 17.2, .04, K.mat(KU), false);
  };
  Koht({
    id: 'sangaste_andrease_kirik', nimi: 'Sangaste kirik', x: X0, z: Z0, a: .09, r: 30, kaugus: 450, etak: [464978], takso: [96219.5, 165122.3, 0.21],
    valis(K) {
      const g = () => K.G, o = K.o, M = maa(K);
      hoone(K, 1);
      const aken = K.tex(64, 160, c => { const kaar = (p, v) => { c.fillStyle = v; c.beginPath(); c.moveTo(p, 160 - p); c.lineTo(p, 32); c.arc(32, 32, 32 - p, PI, 0); c.lineTo(64 - p, 160 - p); c.fill(); }; c.fillStyle = '#eeeade'; c.fillRect(0, 0, 64, 160); kaar(1, '#b8b2a4'); kaar(7, '#2c3844'); c.fillStyle = '#d8d4c8'; c.fillRect(30, 10, 4, 148); for (let y = 36; y < 155; y += 24) c.fillRect(7, y, 50, 3); });
      const A = (x, y, z, ry, w, h) => { const m = K.mesh(new T.PlaneGeometry(w, h), aken, x, y, z); m.rotation.y = ry; };
      for (const x of [-6.6, -2.2, 2.2]) { A(x, 4, 9.32, 0, 1.6, 4.4); A(x, 4, -8.82, PI, 1.6, 4.4); }
      for (const x of [9, 14.6]) A(x, 3.8, 7.22, 0, 1.5, 4); A(15.6, 3.8, -6.82, PI, 1.5, 4); A(18.12, 3.8, -3.6, PI / 2, 1.3, 3.6); A(18.12, 3.8, 3.8, PI / 2, 1.3, 3.6); A(9.3, 2, -10.52, PI, 1, 2);
      for (const s of [[-12.4, 4.12, 0], [-12.4, -4.12, PI], [-16.52, 0, -PI / 2]]) { A(s[0], 15, s[1], s[2], 1.3, 2.8); if (s[2]) A(s[0], 10, s[1], s[2], 1, 2.2); }
      const W = K.mat(VA), x = -16.5, y = M(x - 1, 0);
      K.box(x - .12, y - .3, -1.2, x, 3.2, 1.2, K.mat(TU), false); K.box(x - .16, 0, -.03, x - .12, 3.2, .03, K.mat(KU), false);
      for (const z of [-1.7, 1.45]) { K.box(x - .3, y - .3, z, x, 3.4, z + .25, W, false); K.box(x - .36, 3.3, z - .06, x, 3.5, z + .31, K.mat(KI), false); }
      K.box(x - .4, 3.5, -1.9, x, 3.85, 1.9, K.mat(KI), false); { const m = K.mesh(new T.CylinderGeometry(1.7, 1.7, .25, 14, 1, false, 0, PI), W, x - .14, 3.85, 0); m.rotation.z = PI / 2; m.scale.x = .55; }
      K.box(x - 1.4, y - .5, -1.8, x, y + .16, 1.8, K.mat(KI), false);
      { const s = K.silt('SANGASTE ANDREASE KIRIK', 3.4, .45, { bg: '#eeeade', fg: '#3a2a1a', font: 'Georgia' }); s.position.set(x - .1, 5.4, 0); s.rotation.y = -PI / 2; }
      K.tegu({ id: 'uks', x: x - 1.1, z: 0, y, r: 1.3, label: 'Koputa kirikuuksele', fn: () => { g().fx?.('hit'); g().say(g().P, K.pick(['lukus. pühapäeval uuesti', 'keegi ei vasta, orel puhkab', 'sees on vaikne, väga hea']), 2.4); if (!o.uks) { o.uks = 1; g().add(20, 'koputasid Sangaste kirikusse'); } } });
      { const bx = -20.5, bz = 5.5, by = M(bx, bz); for (const s of [-.8, .8]) K.box(bx - .08, by - .3, bz + s - .08, bx + .08, by + 2.3, bz + s + .08, K.mat(TU)); K.box(bx - .1, by + 2.3, bz - 1, bx + .1, by + 2.45, bz + 1, K.mat(TU), false);
        const kell = new T.Group(); kell.position.set(bx, by + 2.3, bz); K.mesh(K.cyl(.18, .42, .6, 10), K.mat(0x8a6a2a), 0, -.45, 0, kell); K.g.add(kell); K.lahti(kell); let v = 0;
        K.tick(dt => { if (v > 0) { v = Math.max(0, v - dt); kell.rotation.x = Math.sin(v * 5) * .4 * v / 4; } });
        K.tegu({ id: 'kell', x: bx - 1.1, z: bz, y: by, r: 1.3, label: 'Löö kella', fn: () => { if (v > 1) return; v = 4; g().fx?.('clank'); g().say(g().P, K.pick(['PAUH. kogu küla kuulis', 'üks löök, aitab küll', 'sõbrad, koju, kell on']), 2.4); if (!o.kell) { o.kell = 1; g().add(50, 'lõid Sangaste kirikukella'); } } }); }
      { const px = -23, pz = -3, py = M(px, pz); const m = K.inimene({ x: px, z: pz, y: py, a: -1.3, nimi: 'kellamees Arvo', jutt: ['vaikselt, see on pühakoda', 'torni kukk on jälle kuldne', 'orelil on kakskümmend neli häält', 'su sõbrad võiks ka korra käia', 'Torjale paneks ennetavalt küünla'], look: { top: 0x2a2a30, hair: 0xd0d0d0, age: 71 } });
        K.tegu({ id: 'kukk', x: px - 1.4, z: pz - .6, y: M(px - 1.4, pz - .6), r: 1.3, label: 'Vaata tornikukke', fn: () => g().say(m, K.pick(['kuldne. ära näpi', 'tema ärkab esimesena', 'tuul näitab, kust õlut tuuakse']), 2.6) }); }
      for (const [px, pz] of [[-6, 14], [3, 14]]) { const py = M(px, pz); K.asi('pink', px, pz, PI, { y: py }); K.iste(px, pz, PI, { h: .45, y: py }); }
    },
    kauge(K) { hoone(K, 0); }
  });
}
