// Kraavi Prophet Elijah church: a small Orthodox country church of fieldstone with brick round-arched windows, a porch tower with an onion dome and a second small dome on the roof. Frame: the west door, +z out.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, KIVI = [0x9a9084, 0x857d72, 0xaaa08e, 0x93786a], PU = 0x9e4a32, KT = 0x5a6a5e, VA = 0xeeeade, KU = 0xc9a03a, TE = 0x26303c, PR = 0x5a3822;
  Koht({
    id: 'kraavi_kirik', nimi: 'Kraavi kirik', x: 109718.2, z: 173705.2, a: -2.684, r: 35, kaugus: 450, etak: [508496], takso: [109708.5, 173690.5, 1.89], tapp: [],
    valis(K) {
      const M = c => K.mat(c), W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, o = K.o, G = () => K.G;
      let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
      const B = (a, b, c, d, e, f, m) => K.box(a, b, c, d, e, f, M(m), false);
      const tahk = (m, ...p) => { const q = []; for (let i = 1; i + 1 < p.length; i++) q.push(...p[0], ...p[i], ...p[i + 1]); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q, 3)); g.computeVertexNormals(); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(q.length / 3 * 2), 2)); g.setIndex([...Array(q.length / 3).keys()]); K.mesh(g, M(m)); };
      const kivid = (ax, az, bx, bz, y0, y1) => { const L = Math.hypot(bx - ax, bz - az), ux = (bx - ax) / L, uz = (bz - az) / L, nx = uz, nz = -ux, P = (u, y) => [ax + ux * u + nx * .03, y, az + uz * u + nz * .03];
        for (let y = y0; y < y1 - .1; y += .55) for (let u = .05; u < L - .2;) { const w = Math.min(L - .05 - u, .4 + r() * .55), h = Math.min(.48, y1 - y - .03), c = KIVI[r() * 4 | 0]; tahk(c, P(u, y + h * .45), P(u + .12, y + h), P(u + w - .12, y + h), P(u + w, y + h * .5), P(u + w - .1, y), P(u + .1, y)); u += w + .08; } };
      const plokk = (x0, x1, z0, z1, h) => { B(x0, -1.5, z0, x1, h, z1, 0xc4bcaa); kivid(x0, z1, x0, z0, 0, h - .3); kivid(x1, z0, x1, z1, 0, h - .3); kivid(x1, z1, x0, z1, 0, h - .3); kivid(x0, z0, x1, z0, 0, h - .3); B(x0 - .15, h - .3, z0 - .15, x1 + .15, h, z1 + .15, PU);
        for (const x of [x0, x1]) for (const z of [z0, z1]) B(x - .18, -1.5, z - .18, x + .18, h - .3, z + .18, PU); K.takista(x0, -2, z0, x1, h, z1); };
      const kaar = (x, y, z, a, w, h) => { const q = (m, ww, hh, y0, d) => { const c = Math.cos(a), sn = Math.sin(a), p = (u, v) => [x + u * c + d * sn, y0 + v, z - u * sn + d * c], pts = [p(-ww / 2, 0), p(ww / 2, 0)]; for (let i = 0; i <= 8; i++) { const t = i / 8 * PI; pts.push(p(Math.cos(t) * ww / 2, hh - ww / 2 + Math.sin(t) * ww / 2)); } tahk(m, ...pts); };
        q(PU, w + .45, h + .35, y - .15, .07); q(VA, w + .12, h + .08, y - .04, .09); q(TE, w, h, y, .11); const c = Math.cos(a), sn = Math.sin(a); for (const [u, v, uw, vh] of [[0, 0, .05, h - .1], [0, h * .5, w, .05]]) tahk(VA, [x + (u - uw / 2) * c + .13 * sn, y + v, z - (u - uw / 2) * sn + .13 * c], [x + (u + uw / 2) * c + .13 * sn, y + v, z - (u + uw / 2) * sn + .13 * c], [x + (u + uw / 2) * c + .13 * sn, y + v + vh, z - (u + uw / 2) * sn + .13 * c], [x + (u - uw / 2) * c + .13 * sn, y + v + vh, z - (u - uw / 2) * sn + .13 * c]); };
      const rist = (x, y, z) => { B(x - .04, y, z - .04, x + .04, y + 1.1, z + .04, KU); B(x - .3, y + .68, z - .035, x + .3, y + .76, z + .035, KU); B(x - .16, y + .9, z - .035, x + .16, y + .96, z + .035, KU); tahk(KU, [x - .2, y + .42, z + .04], [x + .2, y + .26, z + .04], [x + .2, y + .32, z + .04], [x - .2, y + .48, z + .04]); tahk(KU, [x + .2, y + .26, z - .04], [x - .2, y + .42, z - .04], [x - .2, y + .48, z - .04], [x + .2, y + .32, z - .04]); };
      const sibul = (x, y, z, k) => { const p = [[.5, 0], [.55, .25], [.92, .7], [.95, 1.05], [.6, 1.55], [.18, 1.9], [.05, 2.3]].map(([u, v]) => new T.Vector2(u * k, v * k)); K.mesh(new T.LatheGeometry(p, 10), M(0x3f7060), x, y, z); rist(x, y + 2.25 * k, z); };
      plokk(-3.65, 5.75, -23.5, -4, 5.4); plokk(-2.2, 4.3, -27.1, -23.5, 4.4); plokk(-2.1, 2.1, -4, 0, 7.6);
      const mx = 1.05; for (const [x0, x1, z0, z1, y, h] of [[-4.1, 6.2, -23.7, -3.8, 5.4, 3], [-2.6, 4.7, -27.5, -23.5, 4.4, 1.8]]) { tahk(KT, [x1, y, z1], [x1, y, z0], [mx, y + h, z0], [mx, y + h, z1]); tahk(KT, [x0, y, z0], [x0, y, z1], [mx, y + h, z1], [mx, y + h, z0]); tahk(0xc4bcaa, [x0 + .4, y, z1 - .15], [x1 - .4, y, z1 - .15], [mx, y + h - .15, z1 - .15]); tahk(0xc4bcaa, [x1 - .4, y, z0 + .15], [x0 + .4, y, z0 + .15], [mx, y + h - .15, z0 + .15]); }
      const tent = (y, h) => { const p = [[-2.4, y, .3], [2.4, y, .3], [2.4, y, -4.3], [-2.4, y, -4.3]]; for (let i = 0; i < 4; i++) tahk(KT, p[i], p[(i + 1) % 4], [0, y + h, -2]); };
      tent(7.6, 3.2); K.mesh(new T.CylinderGeometry(.62, .62, 1.2, 8), M(VA), 0, 10.9, -2); sibul(0, 11.5, -2, .8);
      K.mesh(new T.CylinderGeometry(.5, .5, 1.3, 8), M(VA), mx, 8.6, -20); sibul(mx, 9.25, -20, .65);
      for (const z of [-7.5, -11.8, -16.1, -20.4]) { kaar(-3.65, 1.4, z, -H2, 1, 2.8); kaar(5.75, 1.4, z, H2, 1, 2.8); }
      kaar(mx, 1.4, -27.1, PI, .9, 2.4); for (const a of [-H2, H2]) kaar(a * 2.1 / H2, 1.8, -2, a, .7, 2);
      for (const [x, z, a] of [[0, 0, 0], [-2.1, -2, -H2], [2.1, -2, H2]]) kaar(x, 5.4, z, a, .6, 1.5);
      kaar(0, 0, .02, 0, 1.7, 3); B(-.72, 0, .12, .72, 2.1, .18, PR); B(-.02, 0, .18, .02, 2.1, .2, TE); tahk(KT, [-1.5, 3.3, .1], [-1.5, 3.1, 1], [0, 3.8, 1], [0, 4, .1]); tahk(KT, [0, 4, .1], [0, 3.8, 1], [1.5, 3.1, 1], [1.5, 3.3, .1]);
      B(-1.2, -1, 0, 1.2, maa(0, .8) + .06, 1.3, 0x8e897f); K.pind(-1.2, 0, 1.2, 1.3, maa(0, .8) + .06);
      for (let z = 1.3; z < 9; z += 1.5) tahk(0xb0a690, [-.8, maa(-.8, z + 1.5) + .04, z + 1.5], [.8, maa(.8, z + 1.5) + .04, z + 1.5], [.8, maa(.8, z) + .04, z], [-.8, maa(-.8, z) + .04, z]);
      { const x = 4.6, z = 3, h = maa(x, z); B(x - 1, h + .4, z - .25, x + 1, h + .48, z + .2, PR); B(x - 1, h + .6, z - .33, x + 1, h + .95, z - .25, PR); for (const u of [-.85, .75]) B(x + u, h - .3, z - .2, x + u + .1, h + .42, z + .15, TE); K.takista(x - 1, h - .5, z - .35, x + 1, h + .45, z + .2); K.iste(x, z, 0, { h: .48, y: h }); }
      { const x = -4.2, z = 2.2, h = maa(x, z); for (const u of [-.8, .72]) B(x + u, h - .3, z - .04, x + u + .08, h + 1.7, z + .04, PR); B(x - .85, h + .9, z - .03, x + .85, h + 1.65, z + .03, PR); const t = K.silt('KRAAVI KIRIK\nprohvet Eelija, 1895', 1.6, .65, { bg: '#eeeade', fg: '#3a2a1c' }); t.position.set(x, h + 1.27, z + .05);
        K.tegu({ id: 'silt', x, z: z + 1.1, y: maa(x, z + 1.1), r: 1.3, label: 'Loe silti', fn: () => { const n = o.silt = (o.silt || 0) + 1; G().say(G().P, ['maakivi ja punane tellis', 'valmis 1895', 'väike, aga uhke'][(n - 1) % 3], 2.4); if (n == 1) G().add(30, 'leidsid Kraavi kiriku'); } }); }
      K.tegu({ id: 'uks', x: 0, z: 1, y: maa(0, .8), r: 1.1, label: 'Katsu ust', fn: () => G().say(G().P, ['lukus', 'vaikus vastu'][(o.uks = (o.uks || 0) + 1) % 2], 2) });
      K.tegu({ id: 'kuppel', x: -2.5, z: 6, y: maa(-2.5, 6), r: 1.5, label: 'Vaata kuplit', fn: () => G().say(G().P, ['nagu roheline sibul', 'rist läigib', 'kael jäi kangeks'][(o.kuppel = (o.kuppel || 0) + 1) % 3], 2.2) });
    },
    kauge(K) { const M = c => K.mat(c), B = (a, b, c, d, e, f, m) => K.box(a, b, c, d, e, f, M(m), false); B(-3.65, 0, -23.5, 5.75, 5.4, -4, 0x93897c); B(-2.1, 0, -4, 2.1, 7.6, 0, 0x93897c); K.mesh(new THREE.ConeGeometry(2.6, 3.2, 4), M(KT), 0, 9.2, -2).rotation.y = PI / 4; K.mesh(new THREE.SphereGeometry(.75, 6, 5), M(0x3f7060), 0, 12.4, -2); }
  });
}
