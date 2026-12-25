// Plaani Püha Nikolai kirik (1873): a Greek-cross church of fieldstone and red brick on the Haanja heights, one big onion dome, four small ones and the bell tower at the west door. Frame: the west door, +z out.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, KIVI = [0x9a9084, 0x857d72, 0xaaa08e, 0x93786a], PU = 0xa84a34, KT = 0x7a4438, VA = 0xeeeade, KU = 0xc9a03a, TE = 0x26303c, PR = 0x5a3822, KP = 0x3f6a58, SO = 0xb8ae9c;
  Koht({
    id: 'plaani_kirik', nimi: 'Plaani kirik', x: 141876.2, z: 191479.1, a: -1.449, r: 40, kaugus: 700, etak: [63603], takso: [141861, 191477, 0.05], tapp: [],
    valis(K) {
      const M = c => K.mat(c), W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, o = K.o, G = () => K.G;
      let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
      const B = (a, b, c, d, e, f, m) => K.box(a, b, c, d, e, f, M(m), false);
      const tahk = (m, ...p) => { const q = []; for (let i = 1; i + 1 < p.length; i++) q.push(...p[0], ...p[i], ...p[i + 1]); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q, 3)); g.computeVertexNormals(); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(q.length / 3 * 2), 2)); g.setIndex([...Array(q.length / 3).keys()]); K.mesh(g, M(m)); };
      const kivid = (ax, az, bx, bz, y0, y1) => { const L = Math.hypot(bx - ax, bz - az), ux = (bx - ax) / L, uz = (bz - az) / L, nx = uz, nz = -ux, P = (u, y) => [ax + ux * u + nx * .03, y, az + uz * u + nz * .03];
        for (let y = y0; y < y1 - .1; y += .55) for (let u = .05; u < L - .2;) { const w = Math.min(L - .05 - u, .45 + r() * .6), h = Math.min(.48, y1 - y - .03), c = KIVI[r() * 4 | 0]; tahk(c, P(u, y + h * .45), P(u + .12, y + h), P(u + w - .12, y + h), P(u + w, y + h * .5), P(u + w - .1, y), P(u + .1, y)); u += w + .08; } };
      const plokk = (x0, x1, z0, z1, h) => { B(x0, -1.5, z0, x1, h, z1, SO); kivid(x0, z1, x0, z0, 0, h - .35); kivid(x1, z0, x1, z1, 0, h - .35); kivid(x1, z1, x0, z1, 0, h - .35); kivid(x0, z0, x1, z0, 0, h - .35); B(x0 - .18, h - .35, z0 - .18, x1 + .18, h, z1 + .18, PU);
        for (const x of [x0, x1]) for (const z of [z0, z1]) B(x - .2, -1.5, z - .2, x + .2, h - .35, z + .2, PU); K.takista(x0, -2, z0, x1, h, z1); };
      const kaar = (x, y, z, a, w, h) => { const c = Math.cos(a), sn = Math.sin(a), p = (u, v, d) => [x + u * c + d * sn, v, z - u * sn + d * c];
        const q = (m, ww, hh, y0, d) => { const pts = [p(-ww / 2, y0, d), p(ww / 2, y0, d)]; for (let i = 0; i <= 8; i++) { const t = i / 8 * PI; pts.push(p(Math.cos(t) * ww / 2, y0 + hh - ww / 2 + Math.sin(t) * ww / 2, d)); } tahk(m, ...pts); };
        q(PU, w + .5, h + .4, y - .18, .07); q(VA, w + .12, h + .08, y - .04, .09); q(TE, w, h, y, .11); tahk(VA, p(-.03, y, .13), p(.03, y, .13), p(.03, y + h - .1, .13), p(-.03, y + h - .1, .13)); };
      const rist = (x, y, z) => { B(x - .04, y, z - .04, x + .04, y + 1.1, z + .04, KU); B(x - .3, y + .68, z - .035, x + .3, y + .76, z + .035, KU); B(x - .16, y + .9, z - .035, x + .16, y + .96, z + .035, KU); };
      const sibul = (x, y, z, k) => { K.mesh(new T.LatheGeometry([[.5, 0], [.55, .25], [.95, .75], [.98, 1.1], [.62, 1.6], [.18, 1.95], [.05, 2.35]].map(([u, v]) => new T.Vector2(u * k, v * k)), 10), M(KP), x, y, z); rist(x, y + 2.3 * k, z); };
      const trumm = (x, y, z, rr, h, k) => { K.mesh(new T.CylinderGeometry(rr, rr, h, 8), M(VA), x, y + h / 2, z); for (let i = 0; i < 8; i++) { const a = i * H2 / 2 + PI / 8, d = rr * Math.cos(PI / 8) + .02; K.mesh(new T.BoxGeometry(rr * .25, h * .6, .04), M(TE), x + Math.sin(a) * d, y + h * .5, z + Math.cos(a) * d).rotation.y = a; } K.mesh(new T.CylinderGeometry(rr + .12, rr + .12, .18, 8), M(PU), x, y + h, z); sibul(x, y + h + .09, z, k); };
      const viil = (x0, x1, z0, z1, y, h, telg) => { if (telg == 'z') { const m = (x0 + x1) / 2; tahk(KT, [x1 + .2, y, z1 + .2], [x1 + .2, y, z0 - .2], [m, y + h, z0 - .2], [m, y + h, z1 + .2]); tahk(KT, [x0 - .2, y, z0 - .2], [x0 - .2, y, z1 + .2], [m, y + h, z1 + .2], [m, y + h, z0 - .2]); tahk(SO, [x0, y, z1], [x1, y, z1], [m, y + h - .1, z1]); tahk(SO, [x1, y, z0], [x0, y, z0], [m, y + h - .1, z0]); }
        else { const m = (z0 + z1) / 2; tahk(KT, [x0 - .2, y, z1 + .2], [x1 + .2, y, z1 + .2], [x1 + .2, y + h, m], [x0 - .2, y + h, m]); tahk(KT, [x1 + .2, y, z0 - .2], [x0 - .2, y, z0 - .2], [x0 - .2, y + h, m], [x1 + .2, y + h, m]); tahk(SO, [x0, y, z0], [x0, y, z1], [x0, y + h - .1, m]); tahk(SO, [x1, y, z1], [x1, y, z0], [x1, y + h - .1, m]); } };
      plokk(-4.4, 4.4, -5.2, 0, 5); plokk(-5.2, 5.2, -14.3, -5.2, 6.4); plokk(-7.1, 7.1, -12.2, -5.2, 6.4); plokk(-3.1, 3.1, -18, -14.3, 4.6);
      viil(-4.4, 4.4, -5.2, 0, 5, 1.7, 'z'); viil(-7.1, 7.1, -12.2, -5.2, 6.4, 2.2, 'x'); viil(-5.2, 5.2, -14.3, -5.2, 6.4, 2.3, 'z'); viil(-3.1, 3.1, -18, -14.3, 4.6, 1.4, 'z');
      trumm(0, 8, -9.2, 2, 3, 2.2); for (const x of [-4.2, 4.2]) for (const z of [-6.2, -13.1]) trumm(x, 6.3, z, .62, 1.9, .7);
      plokk(-2.3, 2.3, -4.6, -.05, 9.2); for (const [x, z, a] of [[0, -.05, 0], [-2.3, -2.3, -H2], [2.3, -2.3, H2], [0, -4.6, PI]]) kaar(x, 6.6, z, a, 1, 1.9);
      { const p = [[-2.5, 9.2, .15], [2.5, 9.2, .15], [2.5, 9.2, -4.8], [-2.5, 9.2, -4.8]]; for (let i = 0; i < 4; i++) tahk(KT, p[i], p[(i + 1) % 4], [0, 11.6, -2.3]); } trumm(0, 11, -2.3, .8, 1.4, .95);
      for (const x of [-3.35, 3.35]) kaar(x, 1.4, 0, 0, .75, 2.4);
      for (const z of [-7, -10.4]) { kaar(-7.1, 1.5, z, -H2, 1.1, 3); kaar(7.1, 1.5, z, H2, 1.1, 3); }
      for (const x of [-4.4, 4.4]) { kaar(x, 1.4, -2.6, x < 0 ? -H2 : H2, .9, 2.6); kaar(x * 5.2 / 4.4, 1.4, -13.2, x < 0 ? -H2 : H2, .8, 2.4); }
      kaar(0, 1.2, -18, PI, 1, 2.3); for (const x of [-4.1, 4.1]) kaar(x, 1.4, -14.3, PI, .8, 2.4);
      kaar(0, 0, -.03, 0, 1.9, 3.3); B(-.8, 0, .1, .8, 2.35, .16, PR); B(-.02, 0, .16, .02, 2.35, .18, TE);
      tahk(KT, [-1.6, 3.5, .1], [-1.6, 3.3, 1.1], [0, 4.1, 1.1], [0, 4.3, .1]); tahk(KT, [0, 4.3, .1], [0, 4.1, 1.1], [1.6, 3.3, 1.1], [1.6, 3.5, .1]); for (const x of [-1.5, 1.4]) B(x, -.5, .95, x + .1, 3.35, 1.05, PR);
      B(-1.6, -1, 0, 1.6, maa(0, 1.1) + .08, 1.4, 0x8e897f); K.pind(-1.6, 0, 1.6, 1.4, maa(0, 1.1) + .08);
      for (let z = 1.4; z < 12; z += 1.5) tahk(0xb0a690, [-.9, maa(-.9, z + 1.5) + .05, z + 1.5], [.9, maa(.9, z + 1.5) + .05, z + 1.5], [.9, maa(.9, z) + .05, z], [-.9, maa(-.9, z) + .05, z]);
      { const x = 4.6, z = 3.4, h = maa(x, z); B(x - 1, h + .4, z - .25, x + 1, h + .48, z + .2, PR); B(x - 1, h + .6, z - .33, x + 1, h + .95, z - .25, PR); for (const u of [-.85, .75]) B(x + u, h - .3, z - .2, x + u + .1, h + .42, z + .15, TE); K.takista(x - 1, h - .5, z - .35, x + 1, h + .45, z + .2); K.iste(x, z, 0, { h: .48, y: h }); }
      { const x = -4.6, z = 3, h = maa(x, z); for (const u of [-.9, .82]) B(x + u, h - .3, z - .04, x + u + .08, h + 1.7, z + .04, PR); B(x - .95, h + .9, z - .03, x + .95, h + 1.65, z + .03, PR); const t = K.silt('PLAANI KIRIK\nPüha Nikolai, 1873', 1.8, .65, { bg: '#eeeade', fg: '#3a2a1c' }); t.position.set(x, h + 1.27, z + .05);
        K.tegu({ id: 'silt', x, z: z + 1.1, y: maa(x, z + 1.1), r: 1.3, label: 'Loe silti', fn: () => { const n = o.silt = (o.silt || 0) + 1; G().say(G().P, ['maakivi ja punane tellis', 'Haanja kõrgustikul, tuul käib', 'kuus kuplit kokku. rehkendasin'][(n - 1) % 3], 2.4); if (n == 1) G().add(30, 'leidsid Plaani kiriku'); } }); }
      K.tegu({ id: 'uks', x: 0, z: 1.1, y: maa(0, 1.1), r: 1.1, label: 'Koputa vaikselt', fn: () => G().say(G().P, ['lukus. ja õigustatult', 'vaikus. küünlalõhn pilust'][(o.uks = (o.uks || 0) + 1) % 2], 2.2) });
      K.tegu({ id: 'kuplid', x: -3, z: 10, y: maa(-3, 10), r: 1.6, label: 'Loenda kupleid', fn: () => { G().say(G().P, ['üks suur, neli väikest, üks tornis', 'kuus. ei, seitse... kuus', 'kael jäi kangeks'][(o.kupl = (o.kupl || 0) + 1) % 3], 2.4); if (!o.p_k) { o.p_k = 1; G().add(20, 'loendasid Plaani kupleid'); } } });
    },
    kauge(K) { const M = c => K.mat(c), B = (a, b, c, d, e, f, m) => K.box(a, b, c, d, e, f, M(m), false); B(-7.1, -1, -12.2, 7.1, 6.4, -5.2, 0x93897c); B(-5.2, -1, -18, 5.2, 6.4, -12.2, 0x93897c); B(-2.3, -1, -5.2, 2.3, 9.2, 0, 0x93897c); for (const [x, y, z, k] of [[0, 12.2, -9.2, 2], [0, 13.2, -2.3, .9]]) K.mesh(new THREE.SphereGeometry(k, 6, 5), M(0x3f6a58), x, y, z); }
  });
}
