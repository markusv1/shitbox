// Vällamägi matkarada in Haanja: the red-marked trail up the steep spruce hill from the parking, wooden steps and a rope on the steep part, the marker on top. Frame: the middle of the trail, +z south, +x east.
{
  const T = THREE, PI = Math.PI, PU = 0x8a6840, TU = 0x4a3826, PUN = 0xc0322a, VA = 0xeeeade, X = 140690, Z = 184690;
  const RADA = [[140752, 184826], [140728, 184800], [140705, 184765], [140680, 184728], [140662, 184690], [140650, 184645], [140632, 184590], [140621, 184543]].map(([x, z]) => [x - X, z - Z]);
  Koht({
    id: 'haanja_vallamagi', nimi: 'Vällamäe matkarada', x: X, z: Z, a: 0, r: 180, kaugus: 600, etak: [], jata: true, takso: [140735, 184863, 1.6], tapp: [],
    valis(K) {
      const M = c => K.mat(c), W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, o = K.o, G = () => K.G;
      let s = 5; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
      const B = (a, b, c, d, e, f, m) => K.box(a, b, c, d, e, f, M(m), false), punkt = (k, p, t) => { if (!o[k]) { o[k] = 1; G().add(p, t); } }, utle = (l, k, who) => { const n = o[k] = (o[k] || 0) + 1; G().say(who || G().P, l[(n - 1) % l.length], 2.4); };
      const tahk = (m, ...p) => { const q = []; for (let i = 1; i + 1 < p.length; i++) q.push(...p[0], ...p[i], ...p[i + 1]); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q, 3)); g.computeVertexNormals(); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(q.length / 3 * 2), 2)); g.setIndex([...Array(q.length / 3).keys()]); K.mesh(g, M(m)); };
      const tegu = (id, x, z, label, fn, rr = 1.6) => K.tegu({ id, x, z, y: maa(x, z), r: rr, label, fn });
      const P = []; for (let i = 0; i + 1 < RADA.length; i++) { const [ax, az] = RADA[i], [bx, bz] = RADA[i + 1], n = Math.round(Math.hypot(bx - ax, bz - az) / 3); for (let k = 0; k < n; k++) P.push([ax + (bx - ax) * k / n, az + (bz - az) * k / n]); } P.push(RADA[RADA.length - 1]);
      for (let i = 0; i + 1 < P.length; i++) { const [ax, az] = P[i], [bx, bz] = P[i + 1], L = Math.hypot(bx - ax, bz - az), ux = (bx - ax) / L, uz = (bz - az) / L, nx = -uz, nz = ux, a = Math.atan2(ux, uz), tous = (maa(bx, bz) - maa(ax, az)) / L;
        const q = (x, z, d) => [x + nx * d, maa(x + nx * d, z + nz * d) + .05, z + nz * d]; tahk(0x8a7452, q(ax, az, .7), q(bx, bz, .7), q(bx, bz, -.7), q(ax, az, -.7));
        if (tous > .09) { for (let k = 0; k < 5; k++) { const x = ax + ux * L * (k + .5) / 5, z = az + uz * L * (k + .5) / 5, h = maa(x, z); K.kastR(x, z, a, .8, .16, h - .2, h + .15, M(k % 2 ? PU : 0x76592f), false); }
          const x = ax + nx, z = az + nz, u = bx + nx, v = bz + nz, h = maa(x, z), h2 = maa(u, v); B(x - .06, h - .3, z - .06, x + .06, h + 1, z + .06, TU); for (const [p, q0] of [[1, 0], [0, 1]]) tahk(0xd8c890, [x, h + .85, z], p ? [u, h2 + .85, v] : [x, h + .93, z], [u, h2 + .93, v], p ? [x, h + .93, z] : [u, h2 + .85, v]); }
        if (i % 7 == 0) { const x = ax - nx * 1.3, z = az - nz * 1.3, h = maa(x, z); B(x - .08, h - .3, z - .08, x + .08, h + 1.1, z + .08, TU); B(x - .1, h + .75, z - .1, x + .1, h + 1, z + .1, VA); B(x - .11, h + .83, z - .11, x + .11, h + .92, z + .11, PUN); }
        for (const d of [-1, 1]) if (r() < .5) { const off = 3 + r() * 7, x = ax + nx * off * d, z = az + nz * off * d, h = maa(x, z), k = .8 + r() * .7; K.mesh(new T.CylinderGeometry(.16 * k, .28 * k, 4 * k, 5), M(TU), x, h + 2 * k - .2, z); K.mesh(new T.ConeGeometry(1.7 * k, 6.5 * k, 6), M(r() < .5 ? 0x2c4a24 : 0x38582a), x, h + 6 * k, z); K.ring(x, z, .3 * k, h - 1, h + 3); } }
      const [sx, sz] = P[0];
      { const x = sx + 2.5, z = sz - 1, h = maa(x, z); for (const u of [-1, .9]) B(x + u, h - .3, z - .05, x + u + .1, h + 2.1, z + .05, TU); B(x - 1.2, h + 2.1, z - .25, x + 1.2, h + 2.2, z + .25, 0x6a4a30);
        const t = K.silt('VÄLLAMÄE MATKARADA\n3,3 km, punane märk\njärsk! hoia köiest', 2, 1.1, { bg: '#2f5a34', fg: '#f4f0e0' }); t.position.set(x, h + 1.45, z + .06);
        tegu('silt', x, z + 1.3, 'Loe rajakaarti', () => { utle(['304 meetrit. peaaegu Himaalaja', 'suhteline kõrgus 84 m', 'kalded 35 kraadi. tore'], 'silt'); punkt('p_algus', 15, 'alustasid Vällamäe rada'); }); }
      { const x = sx - 3.2, z = sz + .5, h = maa(x, z); for (let i = 0; i < 5; i++) K.mesh(new T.CylinderGeometry(.025, .03, 1.5, 5), M(PU), x + i * .18, h + .7, z).rotation.z = (r() - .5) * .25; B(x - .1, h + .55, z + .06, x + .85, h + .65, z + .1, TU);
        tegu('kepp', x + .3, z + 1, 'Võta matkakepp', () => { utle(['nagu vanaisa', 'kõver kepp on parim', 'üles aitab, alla segab'], 'kepp'); }, 1.2); }
      { const [x, z] = P[Math.floor(P.length * .28)]; tegu('koiest', x, z, 'Hoia köiest', () => { G().fx?.('boing'); utle(['käed põlevad', 'üks samm üles, kaks mõttes alla', 'köis on märg ja aus'], 'koiest'); punkt('p_koiest', 25, 'ronisid köie toel'); }, 2.2); }
      { const [px, pz] = P[Math.floor(P.length * .52)], x = px + 2.6, z = pz, h = maa(x, z); K.mesh(new T.CylinderGeometry(.3, .3, 2.4, 8).rotateZ(PI / 2), M(0x6a4c30), x, h + .25, z); K.takista(x - 1.2, h - .5, z - .3, x + 1.2, h + .5, z + .3); K.iste(x, z, -PI / 2 * 0, { h: .5, y: h });
        tegu('mustikas', x, z + 1.4, 'Korja mustikaid', () => { utle(['sinine suu', 'üks mustikas, kaks sääske', 'kus karu istus v'], 'mustikas'); G().varu.elu?.ravi(3); punkt('p_mustikas', 10, 'sõid Haanja mustikaid'); }); }
      const [tx, tz] = P[P.length - 1], h = maa(tx, tz);
      for (const u of [-.7, .7]) B(tx + u - .07, h - .4, tz - 2.07, tx + u + .07, h + 1.9, tz - 1.93, TU);
      { const t = K.silt('VÄLLAMÄGI\n304 m', 1.9, .9, { bg: '#e8d8a8', fg: '#3a2410' }); t.position.set(tx, h + 1.45, tz - 1.9); }
      B(tx + 1.5, h - .3, tz - 1.6, tx + 1.62, h + 1.05, tz - 1.48, TU); B(tx + 1.3, h + 1.05, tz - 1.75, tx + 1.82, h + 1.4, tz - 1.33, 0x7a3a2a); K.ring(tx + 1.56, tz - 1.54, .3, h - .5, h + 1.4);
      tegu('tipp', tx, tz - .6, 'Karju tipus', () => { utle(['TEHTUD', 'MA OLEN MÄE KUNINGAS', 'vaadet pole, ainult kuused'], 'tipp'); punkt('p_tipp', 120, 'vallutasid Vällamäe'); }, 1.4);
      tegu('raamat', tx + 1.6, tz - .5, 'Kirjuta külalisraamatusse', () => { utle(['kirjutasin: olin siin, jalad ei', 'pastakas külmunud', 'keegi joonistas siia vorsti'], 'raamat'); punkt('p_raamat', 20, 'jätsid tipuraamatusse jälje'); }, 1.2);
      { const [px, pz] = P[P.length - 3], x = px - 2.4, mh = maa(x, pz), mees = K.inimene({ x, z: pz, y: mh, a: 1.6, nimi: 'matkaja Krista', pose: 'seisab', jutt: ['alla on hullem kui üles', 'kolmas kord täna', 'võtsin kaasa ainult võileiva', 'köiest ära lase lahti'], look: { top: 0xc8452a, hair: 0x8a5a2a, female: 1, age: 44, hat: 1 } });
        tegu('tee', x + 1.2, pz, 'Küsi teed', () => utle(['üles. muud siin pole', 'punased märgid, ära eksi', 'metsaonn on all, ahi ka'], 'tee', mees), 1.3); }
    }
  });
}
