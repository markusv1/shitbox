// Vihula mõis: the cream historicist manor with its corner turret, the manor spa, the whisky house in the old distillery, a wooden bridge to the island on the pond and a hot tub there. Frame: the middle of the main house, +z to the front door.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, { sin, cos, min, max, abs, hypot, atan2, floor, ceil } = Math;
  const SEIN = 0xeee3c6, VA = 0xf8f4ea, KATUS = 0x7e3d30, KLAAS = 0x33424e, KIVI = 0x8f8a7e, PUIT = 0x6b4a2c, TUME = 0x3a2616;
  // the outline of the house, rectilinear, from the map
  const RING = [[22, -7], [22, 9], [.5, 9], [.5, 12.8], [-9, 12.8], [-9, 9.5], [-16, 9.5], [-16, -8], [-6.8, -8], [-6.8, -6.8], [-1.5, -6.8], [-1.5, -9.7], [6.2, -9.7], [6.2, -7]];
  const tyk = list => { const p = [], u = []; for (const q of list) for (const k of q.length == 3 ? [0, 1, 2] : [0, 1, 2, 0, 2, 3]) { p.push(...q[k]); u.push(0, 0); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); g.computeVertexNormals(); return g; };
  const tool = K => ({ B: (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, typeof c == 'number' ? K.mat(c) : c, s), C: (x, y, z, r0, r1, h, c, n = 10) => K.mesh(K.cyl(r0, r1, h, n), typeof c == 'number' ? K.mat(c) : c, x, y + h / 2, z) });
  const viski = (G, K) => G.item && (G.item.vk_viski ||= { n: 'viski', joob: 16, make() { const g = new T.Group(); World.mesh(new T.CylinderGeometry(.04, .033, .08, 9), K.mat(0xc8862a), 0, 0, 0, g); World.mesh(new T.CylinderGeometry(.043, .043, .015, 9), K.mat(0xdfeef4), 0, .047, 0, g); return g; } });
  const hoia = (K, x, z, a, y, pose, q = {}) => { const g = K.G, P = g.P, c = g.koht(K, x, z, a, y); return P.sc = { ...c, pose, cam: [c.face + PI, .3, 3.6], eye: 1, out: [P.p.x, P.p.y, P.p.z, P.face], ...q }; };
  const valja = (K, id, x, z, y, kes, label = 'Tõuse püsti') => K.tegu({ id, x, z, y, r: 30, sc: 1, label, on: () => !!kes() && K.G.P.sc === kes(), fn: () => K.G.pysti() });
  const lamab = (m, t) => { m.body.rotation.x = -H2; m.body.position.set(0, .16 + sin(t * 2) * .005, .85); };

  function maja(K) {
    const { B, C } = tool(K), c = K.mat, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
    const Y = 9;
    RING.forEach((p, i) => {
      const q = RING[(i + 1) % RING.length], L = hypot(q[0] - p[0], q[1] - p[1]), ux = (q[0] - p[0]) / L, uz = (q[1] - p[1]) / L, n = [-uz, ux];
      // outward: the ring goes so that (-uz, ux) points into the house
      const nx = -n[0], nz = -n[1], b = atan2(-uz, ux), mx = (p[0] + q[0]) / 2, mz = (p[1] + q[1]) / 2;
      const riba = (t, w, y0, y1, o, col, s = false) => K.kastR(p[0] + ux * t + nx * o, p[1] + uz * t + nz * o, b, w / 2, .04, y0, y1, col == null ? null : c(col), s);
      K.kastR(mx - nx * .15, mz - nz * .15, b, L / 2, .15, -5, Y, c(SEIN), true);
      riba(L / 2, L, -5, .7, .02, KIVI); riba(L / 2, L + .1, 4.4, 4.62, .03, VA); riba(L / 2, L + .5, Y - .35, Y, .1, VA);
      for (const t of [.2, L - .2]) riba(t, .4, .7, Y - .35, .02, VA);
      const k = floor((L - .5) / 2.3); for (let j = 0; j < k; j++) {
        const t = L / 2 + (j - (k - 1) / 2) * min(2.8, (L - .6) / k), x = p[0] + ux * t, z = p[1] + uz * t;
        for (const [y0, y1, kaar] of [[1.4, 3.6, 0], [5.4, 7.9, 1]]) { if (!y0 || (abs(x + 4.3) < 1.6 && z > 12 && y0 < 2)) continue; riba(t, 1.34, y0 - .14, y1 + .14, .02, VA); riba(t, 1.04, y0, y1, .05, KLAAS); riba(t, .07, y0, y1, .08, VA); riba(t, 1.04, y0 + (y1 - y0) * .64, y0 + (y1 - y0) * .64 + .07, .08, VA); riba(t, 1.6, y1 + .24, y1 + .36, .09, VA); if (kaar) riba(t, .9, y1 + .36, y1 + .55, .08, VA); }
      }
    });
    const kelp = (x0, z0, x1, z1, h) => { const dx = x1 - x0, dz = z1 - z0, o = .5, a = [x0 - o, Y, z1 + o], b = [x1 + o, Y, z1 + o], d = [x1 + o, Y, z0 - o], e = [x0 - o, Y, z0 - o], s = min(dx, dz) / 2; const p = dx > dz ? [x0 + s, Y + h, (z0 + z1) / 2] : [(x0 + x1) / 2, Y + h, z1 - s], q = dx > dz ? [x1 - s, Y + h, (z0 + z1) / 2] : [(x0 + x1) / 2, Y + h, z0 + s];
      K.mesh(tyk(dx > dz ? [[a, b, q, p], [d, e, p, q], [b, d, q], [e, a, p]] : [[a, b, p], [b, d, q, p], [d, e, q], [e, a, p, q]]), c(KATUS)); K.mesh(tyk([[a, e, d, b]]), c(0xbdb4a0)); };
    kelp(-16, -8, .5, 9.5, 5); kelp(.5, -7, 22, 9, 4.4); kelp(-1.5, -9.7, 6.2, -5, 2.8);
    // the front gable over the door with its round window
    const g0 = [-9.3, Y, 13], g1 = [.8, Y, 13], gt = [-4.25, Y + 3.3, 13]; K.mesh(tyk([[g0, g1, gt]]), c(SEIN)); K.mesh(tyk([[[-9.6, Y, 13.2], gt.map((v, i) => i == 2 ? 13.2 : v), [-4.25, Y + 3.5, 6], [-9.6, Y, 6]], [gt.map((v, i) => i == 2 ? 13.2 : v), [1.1, Y, 13.2], [1.1, Y, 6], [-4.25, Y + 3.5, 6]]]), c(KATUS));
    K.mesh(new T.TorusGeometry(.6, .09, 5, 16), c(VA), -4.25, Y + 1.2, 13.04); K.mesh(new T.CircleGeometry(.58, 16), c(KLAAS), -4.25, Y + 1.2, 13.02);
    // the turret on the corner
    C(-16, -4, 9.5, 2.1, 2.1, 16.2, SEIN, 8); K.ring(-16, 9.5, 2.1, -4, 12); C(-16, 12.2, 9.5, 2.35, 2.35, .3, VA, 8); C(-16, 8.6, 9.5, 2.3, 2.3, .3, VA, 8); C(-16, 12.5, 9.5, .04, 2.3, 4.4, KATUS, 8); C(-16, 16.8, 9.5, .05, .05, 1.3, 0x222222, 5); B(-15.95, 17.6, 9.47, -15.15, 18.05, 9.53, 0xc9a03a);
    for (let i = 0; i < 8; i++) { const a = i * PI / 4 + PI / 8; K.kastR(-16 + sin(a) * 1.97, 9.5 + cos(a) * 1.97, a, .35, .05, 9.8, 11.6, c(KLAAS), false); }
    for (const [x, z] of [[-10, 0], [-1, 1], [9, 1], [17, 1]]) { B(x - .45, Y + 2, z - .45, x + .45, Y + 6.2, z + .45, 0xb8745a); B(x - .55, Y + 6.2, z - .55, x + .55, Y + 6.4, z + .55, TUME); }
    // the porch: four white columns, steps and the sign
    const h = maa(-4.3, 14); for (const x of [-7.6, -6, -2.6, -1]) { C(x, h - .2, 15, .2, .24, 3.7 - h, VA, 10); K.ring(x, 15, .24, h - .5, 3); }
    B(-8.2, 3.5, 12.8, -.4, 3.9, 15.5, VA); B(-8, 3.9, 12.9, -.6, 4.05, 15.3, KATUS);
    B(-8, h - 1, 12.8, -.6, h + .06, 15.6, KIVI); K.pind(-8, 12.8, -.6, 15.6, h + .06);
    B(-5.3, h, 12.82, -3.3, h + 2.9, 12.9, VA); B(-5.15, h, 12.9, -3.35, h + 2.75, 12.95, 0x5a3420); B(-4.28, h, 12.95, -4.22, h + 2.75, 12.97, TUME); for (const x of [-4.45, -4.1]) B(x, h + 1.2, 12.95, x + .07, h + 1.35, 13.02, 0xc9a03a);
    const s = K.silt('VIHULA MÕIS · SPAA', 4.4, .36, { bg: '#eee3c6', fg: '#4a2a18' }); s.position.set(-4.3, 3.7, 15.52);
    K.uks(-4.3, 13, 0, { to: 'hall', label: 'Astu mõisa', w: 1.8, y: h });
  }

  // a room of the house: floor, ceiling, walls with windows of daylight
  function ruum(K, x0, z0, x1, z1, h, sein, porand, aknad = [], lagi = 0xf4efe2) {
    const { B } = tool(K), c = K.mat;
    K.pind(x0, z0, x1, z1, 0); B(x0, -.2, z0, x1, 0, z1, porand); B(x0, h, z0, x1, h + .15, z1, lagi);
    for (const [a, b, d, e] of [[x0 - .2, z0, x0, z1], [x1, z0, x1 + .2, z1], [x0, z0 - .2, x1, z0], [x0, z1, x1, z1 + .2]]) B(a, 0, b, d, h, e, sein, true);
    for (const [x, z, n] of aknad) { const k = (u, y0, y1, w, t, m) => K.kastR(x + u * cos(n) + t * sin(n), z - u * sin(n) + t * cos(n), n, w / 2, .02, y0, y1, m, false); k(0, .8, h - .5, 1.3, .03, c(VA)); k(0, .9, h - .6, 1.1, .05, c(0xcfe4f0, { emissive: 0x6a8a9a })); k(0, .9, h - .6, .06, .07, c(VA)); k(0, 1.9, 1.96, 1.1, .075, c(VA)); for (const s of [-1, 1]) k(s * .75, .2, h - .3, .3, .09, c(0x8a2a38)); }
  }
  // a door on a wall inside: a looks into the room
  const uks = (K, x, z, a, to, label) => { const k = (u, y1, w, t, col) => K.kastR(x + u * cos(a) + t * sin(a), z - u * sin(a) + t * cos(a), a, w / 2, .02, 0, y1, K.mat(col), false); k(0, 2.5, 1.5, .02, VA); k(0, 2.36, 1.24, .05, PUIT); k(0, 2.36, .05, .08, TUME); K.uks(x + sin(a) * .1, z + cos(a) * .1, a, { to, label, w: 1.4 }); };
  const lamp = (K, x, z, h) => { const { B } = tool(K); B(x - .01, h - .5, z - .01, x + .01, h, z + .01, TUME); K.mesh(K.sph(.22, 9, 6), K.mat(0xffe4b0, { emissive: 0xd8a040 }), x, h - .65, z); };

  Koht({
    id: 'vihula_mois', nimi: 'Vihula mõis', x: 81444, z: -15010, a: -1.972, r: 135, kaugus: 420, etak: [311009], takso: [81425, -15004, 1.3], tapp: [],
    valis(K) {
      const { B, C } = tool(K), c = K.mat, G = () => K.G, o = K.o, W = K.G?.W, f = K.raam;
      const maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      const loc = (X, Z) => { const dx = X - f.x, dz = Z - f.z; return [dx * f.c - dz * f.s, dx * f.s + dz * f.c]; };
      maja(K);
      // ---- the whisky house: a door and a sign on the old distillery
      { const x = -82.5, z = 41.3, a = 1.34, h = maa(x + sin(a), z + cos(a)), at = (u, t) => [x + u * cos(a) + t * sin(a), z - u * sin(a) + t * cos(a)];
        const k = (u, y0, y1, w, t, col) => K.kastR(...at(u, t), a, w / 2, .04, h + y0, h + y1, c(col), false); k(0, 0, 2.5, 1.6, .04, TUME); k(0, 0, 2.35, 1.3, .09, PUIT); k(.4, 1, 1.15, .1, .15, 0xc9a03a);
        const s = K.silt('VISKIKODA', 2.2, .46, { bg: '#3a2414', fg: '#f0d890' }); const [sx, sz] = at(0, .2); s.position.set(sx, h + 2.85, sz); s.rotation.y = a;
        for (const u of [-1.5, 1.6]) { const [bx, bz] = at(u, .9); C(bx, h - .2, bz, .42, .42, 1.15, 0x8a5a2e, 12); for (const y of [.1, .7]) C(bx, h + y, bz, .45, .45, .06, 0x333336, 12); K.ring(bx, bz, .45, h - .3, h + 1); }
        K.uks(...at(0, .08), a, { to: 'viskikoda', label: 'Astu viskikotta', w: 1.4, y: h }); }
      // ---- the bridge to the island in the pond
      const Z = -15106, IX = 81519; let bx = 81511; while (bx > 81440 && W?.vesi?.(bx, Z) != null) bx -= 1; bx -= 1.5;
      const vy = (W?.vesi?.(81495, Z) ?? W?.ground?.(81495, Z) ?? 0) - K.g.position.y, [ax, az] = loc(bx, Z), [ix, iz] = loc(IX, Z), [ex, ez] = loc(IX - 6, Z);
      const y0 = max(maa(ax, az), vy + .35), y1 = vy + .45, L = hypot(ex - ax, ez - az), ux = (ex - ax) / L, uz = (ez - az) / L, ba = atan2(ux, uz);
      // the deck stays above what the core takes for deep water (ground + 1.4 m) and climbs to it gently
      const H = []; for (let i = 0; i <= 100; i++) { const t = i / 100, w = W?.vesi?.(...K.linna(ax + ux * L * t, az + uz * L * t)); H[i] = max(y0 + (y1 - y0) * t + sin(PI * t) * 1.3, w == null ? -1e9 : w - K.g.position.y - .4); } for (let i = 99; i >= 0; i--) H[i] = max(H[i], H[i + 1] - L * .0012);
      const sild = t => { const q = max(0, min(99.999, t * 100)), i = q | 0; return H[i] + (H[i + 1] - H[i]) * (q - i); }, pikk = (x, z) => ((x - ax) * ux + (z - az) * uz) / L, kylg = (x, z) => (x - ax) * uz - (z - az) * ux;
      const N = max(8, ceil(L / .55)); for (let i = 0; i < N; i++) { const t = (i + .5) / N; K.kastR(ax + ux * L * t, az + uz * L * t, ba, 1.05, L / N / 2 - .02, sild(t) - .09, sild(t), c(i % 3 ? 0x9a7448 : 0x8a6840), false); }
      for (let i = 0; i < 16; i++) { const t0 = i / 16, t1 = (i + 1) / 16, x0 = ax + ux * L * t0, z0 = az + uz * L * t0, x = ax + ux * L * (t0 + t1) / 2, z = az + uz * L * (t0 + t1) / 2, y = sild((t0 + t1) / 2);
        for (const s of [-1.05, 1.05]) { K.kastR(x + uz * s, z - ux * s, ba, .06, L / 32 + .03, y + .85, y + .97, c(VA), false); K.kastR(x + uz * s, z - ux * s, ba, .03, L / 32, y + .45, y + .52, c(VA), false); K.kastR(x0 + uz * s, z0 - ux * s, ba, .07, .07, sild(t0) - .1, sild(t0) + 1, c(VA), false); K.kastR(x + uz * s, z - ux * s, ba, .08, L / 32 + .05, y - .1, y + 1, null, true); }
        if (i % 4 == 2) for (const s of [-.8, .8]) B(x + uz * s - .1, vy - 1.6, z - ux * s - .1, x + uz * s + .1, y - .08, z - ux * s + .1, TUME); }
      K.pind(min(ax, ex) - 1.2, min(az, ez) - 1.2, max(ax, ex) + 1.2, max(az, ez) + 1.2, (x, z) => { const t = pikk(x, z); return t < -.02 || t > 1.02 || abs(kylg(x, z)) > 1.1 ? -1e9 : sild(max(0, min(1, t))); });
      // the island: a round lawn with a kümblustünn
      const R = 7; C(ix, vy - 1.8, iz, R, R + .6, 2.22, 0x6a8a48, 24); C(ix, vy - 1.8, iz, R + .8, R + 1.1, 2, KIVI, 24);
      K.pind(ix - R, iz - R, ix + R, iz + R, (x, z) => hypot(x - ix, z - iz) < R ? y1 - .03 : -1e9);
      for (const [u, v] of [[-3.5, -4.5], [4.5, -2], [2.5, 5]]) { C(ix + u, y1, iz + v, .15, .22, 2.4, 0xe8e4d8, 7); for (const [dy, r] of [[2.6, 1.3], [3.6, 1]]) K.mesh(new T.IcosahedronGeometry(r, 0), c(0x5a7a34), ix + u, y1 + dy, iz + v); K.ring(ix + u, iz + v, .25, y1 - .5, y1 + 2); }
      const tx = ix + 1.2, tz = iz - .6;
      for (let i = 0; i < 16; i++) { const a = i * PI / 8; K.kastR(tx + sin(a) * 1.15, tz + cos(a) * 1.15, a, .23, .07, y1 - .05, y1 + .95 + (i % 2) * .04, c(i % 2 ? 0x8a5a2e : 0x7a4c26), false); }
      K.mesh(new T.CircleGeometry(1.1, 16), c(0x49b8d0, { emissive: 0x2a7080 }), tx, y1 + .72, tz).rotation.x = -H2; K.mesh(new T.TorusGeometry(1.2, .045, 4, 20), c(0x333336), tx, y1 + .75, tz).rotation.x = H2; K.ring(tx, tz, 1.22, y1 - .2, y1 + 1);
      B(tx + 1.5, y1, tz - .3, tx + 2.1, y1 + .9, tz + .3, 0x34343a, true); C(tx + 1.8, y1 + .9, tz, .09, .09, 1.2, 0x222226, 6);
      let tunnis = null; const tnn = [ix - 2.6, iz - .6];
      K.tegu({ id: 'tynn', x: tx - 1.7, z: tz, y: y1, r: 1.5, label: 'Roni kümblustünni', on: () => !G().P.sc, fn: () => { const g = G(); tunnis = hoia(K, tx - .45, tz, H2, y1 + .3, g.sit, { cam: [f.a + H2 + PI, .55, 3.8], out: [...(q => [q.x, q.y, q.z, q.face])(g.koht(K, ...tnn, H2, y1))] }); g.fx?.('splash'); g.say(g.P, K.pick(['ooo jaa', 'munad keevad', 'siit ma ei tõuse', 'nagu supp, mina olen liha']), 2.6); g.varu.elu?.lahe?.(30); if (!o.tynn) { o.tynn = 1; g.add(90, 'ligunesid saarel tünnis'); } } });
      K.tegu({ id: 'ahi', x: tx, z: tz, y: y1, r: 9, sc: 1, on: () => !!tunnis && G().P.sc === tunnis, label: 'Viska puid alla', fn: () => G().say(G().P, K.pick(['läks kuumemaks', 'keegi teine võiks tõusta', 'krt, põhi põletab']), 2.2) });
      valja(K, 'tynnist', tx, tz, y1, () => tunnis, 'Roni välja');
      K.tegu({ id: 'sillalt', x: (ax + ex) / 2, z: (az + ez) / 2, y: sild(.5), r: 1.6, label: 'Sülita tiiki', fn: () => { const g = G(); g.say(g.P, K.pick(['plöks', 'karpkala vaatas solvunult', 'ringid. ilus', 'part tuli kontrollima']), 2.2); if (!o.sild) { o.sild = 1; g.add(25, 'ületasid mõisa silla'); } } });
      // ducks
      const pardid = []; for (let i = 0; i < 3; i++) { const d = K.lahti(new T.Group()); const m = new T.Mesh(new T.SphereGeometry(.2, 8, 6), c(i ? 0x8a6a4a : 0xf0ece0)); m.scale.set(.75, .65, 1.2); d.add(m); const p = new T.Mesh(new T.SphereGeometry(.1, 7, 5), c(i ? 0x2e5a3a : 0xf0ece0)); p.position.set(0, .2, .2); d.add(p); const n = new T.Mesh(new T.BoxGeometry(.07, .03, .1), c(0xe8a020)); n.position.set(0, .19, .32); d.add(n); K.g.add(d); pardid.push(d); }
      K.tick((dt, t) => pardid.forEach((d, i) => { const a = t * .12 + i * 2.1, [x, z] = loc(81490 + cos(a) * (7 + i * 2), -15088 + sin(a) * (5 + i)); d.position.set(x, vy + .1, z); d.rotation.y = atan2(-sin(a), cos(a)) - f.a; }));
      // ---- in front of the house: a bench, lanterns, the gardener
      const pink = (x, z, a) => { const h = maa(x, z); K.kastR(x, z, a, .9, .2, h + .4, h + .47, c(PUIT), false); K.kastR(x - sin(a) * .22, z - cos(a) * .22, a, .9, .03, h + .55, h + .95, c(PUIT), false); K.kastR(x, z, a, .8, .15, h - .2, h + .4, c(TUME), false); K.kastR(x, z, a, .9, .22, h, h + .47, null, true); K.iste(x, z, a, { h: .47, y: h }); };
      pink(2.5, 15, 0); pink(-12, 14, 0);
      for (const x of [-10, 1.4]) { const h = maa(x, 17.5); C(x, h, 17.5, .05, .08, 2.6, 0x222226, 6); B(x - .18, h + 2.6, 17.32, x + .18, h + 2.95, 17.68, c(0xffe0a0, { emissive: 0x906820 })); K.ring(x, 17.5, .1, h - .2, h + 2); }
      { const h = maa(6, 18); K.inimene({ x: 6, z: 18, y: h, a: -.6, pose: 'tootab', nimi: 'aednik Ilmar', look: { age: 63, hair: 0xc8c4b8, top: 0x3a5a3a }, jutt: ['muru on vanem kui sina', 'saarele pääseb silla kaudu', 'viskikoda on tiigi taga', 'pardid varastavad küpsist'] }); }
    },
    sees: {
      hall: {
        h: 4.2, tee(K) {
          const { B, C } = tool(K), c = K.mat, G = () => K.G, o = K.o, H = 4.2;
          ruum(K, -9, -7, 6, 9, H, 0xe8d8b4, 0x8a6238, [[-7.6, 9, PI], [1.2, 9, PI], [4, 9, PI], [-6.5, -7, 0], [3.5, -7, 0]]);
          for (let z = -6.4; z < 9; z += .7) B(-9, 0, z, 6, .004, z + .02, TUME);
          B(-6.5, .005, -1, 2.5, .012, 4.5, 0x8a2a32);
          uks(K, -4.3, 9, PI, null, 'Mine õue'); uks(K, 6, 1, -H2, 'spaa', 'Mine mõisaspaasse'); uks(K, -9, 1, H2, 'viskikoda', 'Mine viskikotta');
          for (const x of [-5, 2]) { lamp(K, x, 1, H); K.valgus(x, 3.2, 1, 0xffd090, 7, 10); }
          // the reception
          B(1.6, 0, 5.2, 4.4, 1.08, 5.9, PUIT, true); B(1.5, 1.08, 5.1, 4.5, 1.15, 6, TUME); C(2.2, 1.15, 5.5, .07, .09, .08, 0xc9a03a);
          for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) B(5.9, 1.4 + j * .3, 5.6 + i * .5, 6, 1.6 + j * .3, 5.9 + i * .5, i + j & 1 ? TUME : 0xc9a03a);
          const vv = K.inimene({ x: 3, z: 6.6, a: PI, pose: 'seisab', nimi: 'administraator Liis', look: { age: 31, female: 1, hair: 0x7a4a2a, top: 0x2a2a3a }, jutt: ['hommikumantel on kohustuslik', 'spaa on paremal', 'viski on vasakul', 'tünn on saarel, üle silla'] });
          K.tegu({ id: 'kell', x: 2.2, z: 4.4, r: 1.1, label: 'Löö kella', fn: () => { const g = G(); g.fx?.('beep'); g.say(vv, K.pick(['ma olen siinsamas', 'ühest piisab', 'järgmine kord viin ära']), 2.4); } });
          K.tegu({ id: 'mantel', x: 3.9, z: 4.4, r: 1, label: 'Küsi hommikumantlit', fn: () => { const g = G(); g.say(vv, o.mantel ? 'üks mantel inimese kohta' : 'palun. XS on ainus', 2.6); if (!o.mantel) { o.mantel = 1; g.add(20, 'said liiga väikse mantli'); } } });
          // the fireplace and the armchairs
          B(-3, 0, -7, .2, 1.6, -6.3, 0xf2eee2, true); B(-3.2, 1.6, -7, .4, 1.75, -6.2, 0x8a867e); B(-2.3, .1, -6.32, -.5, 1.1, -6.28, 0x1c1614); for (const [x, y] of [[-1.9, .35], [-1.4, .45], [-.9, .3]]) K.mesh(new T.ConeGeometry(.2, .55, 6), c(0xff8a20, { emissive: 0xc05000 }), x, y, -6.25); K.valgus(-1.4, 1, -5.6, 0xff8a40, 5, 6);
          B(-2.3, 2.1, -7, -.5, 3.4, -6.92, 0xc9a03a); B(-2.15, 2.25, -6.92, -.65, 3.25, -6.9, 0x3a3a2a); K.mesh(K.sph(.28, 9, 6), c(0xe0b490), -1.4, 2.75, -6.9).scale.set(1, 1.2, .1);
          for (const [x, a] of [[-4.2, H2 * .55], [1.4, -H2 * .55]]) { K.kastR(x, -4.4, a, .45, .42, 0, .42, c(0x7a2830), true); K.kastR(x - sin(a) * .36, -4.4 - cos(a) * .36, a, .45, .09, .42, 1.15, c(0x7a2830), false); for (const s of [-1, 1]) K.kastR(x + s * cos(a) * .42, -4.4 - s * sin(a) * .42, a, .08, .4, .42, .68, c(0x6a2028), false); K.iste(x, -4.35, a, { h: .45 }); }
          K.tegu({ id: 'kamin', x: -1.4, z: -5.2, r: 1.2, label: 'Soojenda käsi', fn: () => { const g = G(); g.say(g.P, K.pick(['mõisahärra tunne', 'kulm kõrbes ära', 'soe. jään siia']), 2.2); g.varu.elu?.lahe?.(8); } });
          // the café tables
          for (const [x, z] of [[-6.5, -3.5], [-6.5, 4.2], [3.8, -3.5]]) { C(x, 0, z, .06, .2, .74, TUME, 8); C(x, .74, z, .65, .65, .05, 0xf2eee2, 14); C(x, .79, z, .03, .04, .18, 0x8fd0d8, 8); K.ring(x, z, .65, 0, .8); for (const s of [-1, 1]) { const q = x + s * .95; B(q - .22, .42, z - .22, q + .22, .48, z + .22, PUIT); B(q + s * .18, .48, z - .22, q + s * .23, 1, z + .22, PUIT); B(q - .18, 0, z - .18, q + .18, .42, z + .18, TUME, true); K.iste(q, z, -s * H2, { h: .48 }); } }
          K.inimene({ x: -7.45, z: 4.2, a: H2, y: -.02, pose: 'istub', nimi: 'puhkaja Raivo', look: { age: 55, top: 0xf0f0f0, hair: 0x888880, beard: true }, jutt: ['kolmas päev mantlis', 'naine arvab, et olen koolitusel', 'ma ei tea enam mis päev on', 'saunas on üks mees, kes ei lahku'] });
          K.tegu({ id: 'kook', x: -5.2, z: -3.5, r: 1.1, label: 'Telli kook (5 €)', fn: () => { const g = G(); if (!g.maksa(5)) return g.say(g.P, 'koogiraha pole', 2); g.fx?.('gulp'); g.say(g.P, K.pick(['rabarber. jälle', 'kolm ampsu, viis eurot', 'nii peen, et ei näinudki']), 2.4); g.varu.elu?.soo?.(10); if (!o.kook) { o.kook = 1; g.add(30, 'sõid mõisas kooki'); } } });
          // the piano
          B(-8.7, .7, -6.6, -7.2, 1.05, -5, 0x221812, true); B(-7.2, .76, -6.4, -7, .82, -5.2, 0xf4f0e4); for (let i = 0; i < 9; i++) B(-7.14, .82, -6.3 + i * .12, -7, .85, -6.25 + i * .12, 0x141414); for (const [x, z] of [[-8.6, -6.5], [-8.6, -5.1], [-7.35, -5.8]]) B(x, 0, z, x + .09, .7, z + .09, 0x221812);
          K.tegu({ id: 'klaver', x: -6.4, z: -5.8, r: 1, label: 'Mängi klaverit', fn: () => { const g = G(); g.fx?.('beep'); g.say(g.P, K.pick(['kirbuvalss, maestro', 'üks klahv on katki', 'Raivo nutab']), 2.4); if (!o.klaver) { o.klaver = 1; g.add(30, 'mängisid mõisa klaverit'); } } });
        }
      },
      spaa: {
        h: 3.6, tee(K) {
          const { B, C } = tool(K), c = K.mat, G = () => K.G, o = K.o, H = 3.6, X0 = 6, X1 = 21.2, Z0 = -6.4, Z1 = 8.4;
          ruum(K, X0, Z0, X1, Z1, H, 0xcfe0da, 0xb8b4a8, [[10, Z1, PI], [14, Z1, PI], [18, Z1, PI]]);
          uks(K, 6, 1, H2, 'hall', 'Mine halli');
          for (const x of [10, 17]) { lamp(K, x, 2, H); K.valgus(x, 2.8, 2, 0xd8f4ff, 6, 10); }
          // the pool
          B(9.5, 0, -1, 16.5, .5, -.6, 0xf0ece0, true); B(9.5, 0, 5.6, 16.5, .5, 6, 0xf0ece0, true); B(9.5, 0, -.6, 9.9, .5, 5.6, 0xf0ece0, true); B(16.1, 0, -.6, 16.5, .5, 5.6, 0xf0ece0, true);
          B(9.9, 0, -.6, 16.1, .28, 5.6, c(0x49b8d0, { emissive: 0x0c4050 })); K.takista(9.9, 0, -.6, 16.1, 1.2, 5.6);
          for (const z of [1.5, 3.2]) B(10, .28, z, 16, .3, z + .05, VA);
          for (const z of [.2, .8]) B(16.2, .5, z, 16.3, 1.2, z + .08, 0xc8ccd0);
          let ujub = null, faas = 0;
          K.tegu({ id: 'bassein', x: 17.2, z: .5, r: 1.3, label: 'Hüppa basseini', on: () => !G().P.sc, fn: () => { const g = G(); faas = 0; ujub = hoia(K, 14.5, 2.4, 0, -.2, (m, t) => { m.body.rotation.x = 1.25; m.body.position.set(0, .55, -.8); const k = sin(t * 3); m.armL?.rotation.set(-2.6 + k * .9, 0, .3); m.armR?.rotation.set(-2.6 - k * .9, 0, -.3); m.legL?.rotation.set(k * .25, 0, 0); m.legR?.rotation.set(-k * .25, 0, 0); }, { cam: [K.raam.a + PI - .7, .85, 3], eye: .6 }); g.fx?.('splash'); g.say(g.P, K.pick(['PLARTS', 'vesi on märg', 'kloor silmas']), 2.2); g.varu.elu?.lahe?.(20); if (!o.ujus) { o.ujus = 1; g.add(60, 'ujusid mõisa basseinis'); } } });
          valja(K, 'basseinist', 13, 2.5, 0, () => ujub, 'Roni välja');
          K.tick((dt) => { if (!ujub || G()?.P.sc !== ujub) return; faas += dt * .5; const q = G().koht(K, 13 + cos(faas) * 1.7, 2.5 + sin(faas) * 1.7, -faas, -.2); ujub.x = q.x; ujub.z = q.z; ujub.face = q.face; });
          // the sauna in the corner, open front
          B(15.4, 0, -6.4, 15.6, 2.6, -2.9, 0xb8895a, true); B(15.4, 2.25, -3.05, X1, 2.4, -2.9, 0x8a6238); B(15.4, 2.25, -6.4, 15.6, 2.4, -2.9, 0x8a6238); B(15.6, 0, -3.05, 16.6, 2.4, -2.9, 0xb8895a, true); B(19.8, 0, -3.05, X1, 2.4, -2.9, 0xb8895a, true);
          B(15.6, 0, -6.4, X1, .006, -3, 0x9a6a3a); for (let y = .2; y < 2.4; y += .25) B(15.6, y, -6.4, X1, y + .02, -6.38, 0x8a6238);
          B(16.6, .4, -6.4, 19.6, .46, -5.55, 0x8a5a2e); B(16.6, 0, -6.4, 19.6, .4, -5.9, 0x7a4c26, true); K.takista(16.6, 0, -6.4, 19.6, .46, -5.55);
          B(20.3, 0, -5.4, 20.9, .7, -4.6, 0x333338, true); for (let i = 0; i < 9; i++) K.mesh(new T.IcosahedronGeometry(.11, 0), c(0x6a6660), 20.45 + i % 3 * .16, .76, -5.25 + (i / 3 | 0) * .25); K.valgus(19, 1.8, -4.6, 0xff9040, 4, 5);
          for (const x of [17.1, 18, 18.9]) K.iste(x, -5.8, 0, { h: .46 });
          K.tegu({ id: 'leil', x: 19.9, z: -4.3, r: 1.1, label: 'Viska leili', fn: () => { const g = G(); o.leil = (o.leil || 0) + 1; g.puff?.(new T.Vector3(...(q => [q.x, q.y, q.z])(g.koht(K, 20.6, -5, 0, 1.1))), 14, 0xeef4f6, { sp: .8, up: .7, s: .09, life: 1.6 }); g.say(g.P, ['pshhhh', 'kõrvad põlevad', 'VEEL ÜKS', 'ma näen esivanemaid'][(o.leil - 1) % 4], 2.4); g.varu.elu?.lahe?.(12); if (o.leil == 4) g.add(70, 'viskasid neli leili'); } });
          K.inimene({ x: 16.9, z: -5.75, a: 0, y: -.02, pose: 'istub', nimi: 'mees saunas', look: { age: 68, hair: 0xd8d8d0, top: 0xd8b0a0 }, jutt: ['ma olen siin neljapäevast', 'uks kinni, leil läheb', 'kurat, jahe on'] });
          // the massage bed and the mud
          B(8, .55, -5.2, 10, .75, -4.2, 0xf4f0e8); for (const [x, z] of [[8.1, -5.1], [9.8, -5.1], [8.1, -4.4], [9.8, -4.4]]) B(x, 0, z, x + .1, .55, z + .1, PUIT); K.takista(8, 0, -5.2, 10, .75, -4.2); C(9.7, .75, -4.7, .1, .1, .2, 0xffffff);
          let massaaz = null;
          const meri = K.inimene({ x: 9, z: -5.85, a: 0, pose: 'tootab', nimi: 'massöör Kaja', look: { age: 45, female: 1, hair: 0x2a2a2a, top: 0xffffff }, jutt: ['selg nagu vana uks', 'muda on kohalik', 'hinga, ära oiga'] });
          K.tegu({ id: 'massaaz', x: 9, z: -3.5, r: 1.1, label: 'Telli massaaž (10 €)', on: () => !G().P.sc, fn: () => { const g = G(); if (!g.maksa(10)) return g.say(meri, 'kümme eurot enne', 2.4); massaaz = hoia(K, 9.1, -4.7, H2, .78, lamab, { cam: [K.raam.a + PI, .6, 3.4], eye: .5 }); g.say(g.P, 'ai. AI. oi jaa', 2.6); g.hiljem(2.8, () => g.say(meri, K.pick(['seal on sul mingi õlu', 'krõks. normaalne', 'järgmine kord too uus selg']), 2.8)); g.varu.elu?.ravi?.(30); g.varu.elu?.lahe?.(30); if (!o.mass) { o.mass = 1; g.add(80, 'lasid selja sirgeks sõtkuda'); } } });
          valja(K, 'laualt', 9, -4.5, 0, () => massaaz);
          B(6.2, 0, 5.8, 7.6, .7, 7.6, PUIT, true); C(6.9, .7, 6.7, .5, .4, .35, 0x6a4a34, 12); C(6.9, 1.02, 6.7, .46, .46, .05, 0x4a3628, 12);
          K.tegu({ id: 'muda', x: 8.4, z: 6.7, r: 1.2, label: 'Määri muda näkku', fn: () => { const g = G(); g.say(g.P, K.pick(['nüüd olen ilus', 'lõhnab nagu tiik', 'ema ei tunneks ära']), 2.4); if (!o.muda) { o.muda = 1; g.add(30, 'kandsid mõisa muda'); } } });
          for (const x of [12, 14]) { B(x - .4, .25, 7.1, x + .4, .34, 8.3, VA); B(x - .4, .34, 7.95, x + .4, .95, 8.1, VA); B(x - .35, 0, 7.2, x + .35, .25, 8.2, 0x8a9aa0, true); K.iste(x, 7.55, PI, { h: .36, low: 1 }); }
        }
      },
      viskikoda: {
        h: 3.2, tee(K) {
          const { B, C } = tool(K), c = K.mat, G = () => K.G, o = K.o, H = 3.2, X0 = -23, X1 = -9, Z0 = -5, Z1 = 7;
          ruum(K, X0, Z0, X1, Z1, H, 0xa89a82, 0x5a4a3c, [[-20, Z1, PI], [-12, Z1, PI]], 0x6a5238);
          for (let x = X0 + 2.5; x < X1; x += 3) B(x - .12, H - .22, Z0, x + .12, H, Z1, TUME);
          uks(K, -9, 1, -H2, 'hall', 'Mine halli'); uks(K, -16, Z1, PI, null, 'Mine õue');
          for (const x of [-19, -13]) { lamp(K, x, 1, H); K.valgus(x, 2.3, 1, 0xffb860, 6, 9); }
          const vaat = (x, y, z) => { K.mesh(new T.CylinderGeometry(.48, .48, 1.1, 12), c(0x8a5a2e), x, y, z).rotation.x = H2; for (const q of [-.4, .4]) K.mesh(new T.TorusGeometry(.49, .03, 4, 14), c(0x2a2a2e), x, y, z + q); K.mesh(new T.CircleGeometry(.4, 12), c(0x9a6a38), x, y, z + .56); };
          for (let i = 0; i < 5; i++) { vaat(-21.6 + i * 1.05, .5, -4.35); if (i < 4) vaat(-21.1 + i * 1.05, 1.42, -4.35); } K.takista(-22.2, 0, -5, -16.8, 2, -3.7);
          // the copper pot still
          { const x = -21, z = 3.6, v = 0xc0743a; B(x - .9, 0, z - .9, x + .9, .5, z + .9, 0x8a5448); C(x, .5, z, .75, .85, .9, v, 14); K.mesh(K.sph(.75, 14, 8), c(v), x, 1.4, z).scale.y = .7; C(x, 1.75, z, .16, .36, .8, v, 10); const t = K.mesh(new T.CylinderGeometry(.1, .14, 1.6, 8), c(v), x + .75, 2.35, z); t.rotation.z = -1.35; C(x + 1.55, .5, z, .28, .28, 1.75, 0x9a5a30, 10); K.ring(x, z, .9, 0, 2); K.ring(x + 1.55, z, .3, 0, 2);
            K.tegu({ id: 'katel', x, z: z - 1.5, r: 1.2, label: 'Nuusuta katelt', fn: () => { const g = G(); g.say(g.P, K.pick(['juba aurust purjus', 'lõhnab nagu jõulud', 'kraan on lukus, kahjuks']), 2.4); } }); }
          // the tasting table
          B(-13.6, .9, 2.6, -11, .98, 3.5, PUIT); for (const x of [-13.4, -11.3]) B(x, 0, 2.75, x + .12, .9, 3.35, TUME); K.takista(-13.6, 0, 2.6, -11, 1, 3.5);
          for (let i = 0; i < 5; i++) { C(-13.2 + i * .45, .98, 3.2, .04, .033, .09, c(0xc8862a, { emissive: 0x301800 })); } for (const x of [-11.25, -13.45]) { C(x, .98, 3.1, .09, .09, .3, 0x3a5a3a, 8); C(x, 1.28, 3.1, .03, .03, .14, 0x3a5a3a, 8); }
          const mees = K.inimene({ x: -12.3, z: 4.3, a: PI, pose: 'seisab', nimi: 'viskimeister Enn', look: { age: 59, hair: 0xa8a098, beard: true, top: 0x5a3a24 }, jutt: ['kolm aastat tammes, siis räägime', 'jääd ei pane, ma näen', 'inglid võtavad oma osa, mina ka', 'nuusuta enne, neela pärast'] });
          let n = 0;
          K.tegu({ id: 'degu', x: -12.3, z: 1.8, r: 1.2, label: 'Võta viski (6 €)', fn: () => { const g = G(); if (!g.maksa(6)) return g.say(mees, 'kuus eurot, klaas on peen', 2.4); viski(g, K); g.take('vk_viski'); g.say(mees, ['see on noor ja vihane', 'siin on turvast ja kahetsust', 'see oli mu isiklik', 'nüüd oled ekspert'][n++ % 4], 2.8); if (!o.viski) { o.viski = 1; g.add(60, 'degusteerisid mõisa viskit'); } } });
          K.tegu({ id: 'koputa', x: -19.5, z: -3, r: 1.3, label: 'Koputa vaadile', fn: () => { const g = G(); g.fx?.('pick'); g.say(g.P, K.pick(['täis. mina ka varsti', 'tümps', 'keegi koputas vastu']), 2.2); } });
          for (const x of [-12.5, -11]) { C(x, 0, -3, .34, .34, .46, 0x8a5a2e, 10); K.ring(x, -3, .34, 0, .46); K.iste(x, -3, 0, { h: .46 }); }
          C(-11.75, 0, -1.9, .42, .42, .75, 0x7a4c26, 12); K.ring(-11.75, -1.9, .42, 0, .8);
        }
      }
    }
  });
}
