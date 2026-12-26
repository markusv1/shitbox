// Hinni kanjon ja Rõuge paljandid: a narrow gorge of layered Devonian sandstone along the Enni brook, a boardwalk with rails, a spring, a little cave. Frame: the middle of the gorge trail, +z south, +x east.
{
  const T = THREE, PI = Math.PI, LIIV = [0xd9b27a, 0xc98f58, 0xe6cfa0, 0xb9683f, 0xd29f66], PU = 0x7a5a38, TU = 0x4a3826, ROH = 0x4a6a30;
  const X = 129270, Z = 181855, RADA = [[129228, 181838], [129237, 181848], [129252, 181862], [129269, 181866], [129292, 181863], [129310, 181861], [129322, 181859], [129331, 181846]].map(([x, z]) => [x - X, z - Z]);
  Koht({
    id: 'rouge_hinni_kanjon', nimi: 'Hinni kanjon', x: X, z: Z, a: 0, r: 80, kaugus: 450, etak: [], jata: true, takso: [129213, 181805, 1.0], tapp: [],
    valis(K) {
      const M = c => K.mat(c), W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, o = K.o, G = () => K.G;
      let s = 11; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
      const tahk = (m, ...p) => { const q = []; for (let i = 1; i + 1 < p.length; i++) q.push(...p[0], ...p[i], ...p[i + 1]); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q, 3)); g.computeVertexNormals(); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(q.length / 3 * 2), 2)); g.setIndex([...Array(q.length / 3).keys()]); K.mesh(g, typeof m == 'number' ? M(m) : m); };
      const B = (a, b, c, d, e, f, m) => K.box(a, b, c, d, e, f, M(m), false);
      const punkt = (k, p, t) => { if (!o[k]) { o[k] = 1; G().add(p, t); } }, utle = (l, k) => { const n = o[k] = (o[k] || 0) + 1; G().say(G().P, l[(n - 1) % l.length], 2.4); };
      const P = []; for (let i = 0; i + 1 < RADA.length; i++) { const [ax, az] = RADA[i], [bx, bz] = RADA[i + 1], n = Math.max(1, Math.round(Math.hypot(bx - ax, bz - az) / 3)); for (let k = 0; k < n; k++) P.push([ax + (bx - ax) * k / n, az + (bz - az) * k / n]); } P.push(RADA[RADA.length - 1]);
      const N = P.length, nrm = i => { const a = P[Math.max(0, i - 1)], b = P[Math.min(N - 1, i + 1)], L = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / L, (b[0] - a[0]) / L]; };
      for (const side of [-1, 1]) {
        const col = P.map(([x, z], i) => { const [nx, nz] = nrm(i), e = Math.min(1, Math.min(i, N - 1 - i) / 6 + .25), H = (5 + r() * 2.5) * e, d = 5.2 + r() * 1.2, h0 = maa(x + nx * d * side, z + nz * d * side);
          const q = (dd, y) => [x + nx * dd * side, y, z + nz * dd * side], rida = [q(d, h0 - 1.2)]; let off = d; for (let k = 1; k <= 5; k++) { off += .15 + r() * .55 - (k == 3 ? .5 : 0); rida.push(q(off, h0 + H * k / 5 + (r() - .5) * .35)); }
          const top = rida[5]; rida.push(q(off + 1.4, top[1] + .25), q(off + 6, maa(x + nx * (off + 6) * side, z + nz * (off + 6) * side) - .3)); return { rida, d, h0, H, nx, nz, x, z }; });
        for (let i = 0; i + 1 < N; i++) { const a = col[i].rida, b = col[i + 1].rida;
          for (let k = 0; k < 7; k++) { const c = k < 5 ? LIIV[(k + (r() < .25 ? 1 : 0)) % 5] : k == 5 ? ROH : 0x55713a; tahk(K.mat(c, { side: T.DoubleSide }), a[k], b[k], b[k + 1], a[k + 1]); }
          const p = col[i], q = col[i + 1]; for (const f of [0, .5]) { K.ring(p.x + (q.x - p.x) * f + (p.nx * (p.d + .7) * (1 - f) + q.nx * (q.d + .7) * f) * side, p.z + (q.z - p.z) * f + (p.nz * (p.d + .7) * (1 - f) + q.nz * (q.d + .7) * f) * side, 1, Math.min(p.h0, q.h0) - 1, Math.max(p.h0 + p.H, q.h0 + q.H)); if (Math.min(i, N - 1 - i) >= 3) K.ring(p.x + (p.nx * (p.d + 4) * (1 - f) + q.nx * (q.d + 4) * f) * side + (q.x - p.x) * f, p.z + (p.nz * (p.d + 4) * (1 - f) + q.nz * (q.d + 4) * f) * side + (q.z - p.z) * f, 2.3, Math.min(p.h0, q.h0) - 1, Math.max(p.h0 + p.H, q.h0 + q.H)); } }
        for (const i of [0, N - 1]) { const a = col[i].rida; tahk(K.mat(LIIV[2], { side: T.DoubleSide }), a[0], a[1], a[5], a[7]); }
        for (let i = 2; i < N - 2; i += 3) { const c = col[i], h = maa(c.x + c.nx * (c.d + 2.5) * side, c.z + c.nz * (c.d + 2.5) * side) + c.H, x = c.x + c.nx * (c.d + 3) * side, z = c.z + c.nz * (c.d + 3) * side; K.mesh(new T.CylinderGeometry(.14, .24, 4, 5), M(TU), x, h + 1, z); K.mesh(new T.ConeGeometry(1.5, 4.6, 7), M(r() < .5 ? 0x2f5228 : 0x3e6230), x, h + 4.6, z); }
        if (side < 0) { const i = 9, c = col[i], x = c.x - c.nx * (c.d - .12), z = c.z - c.nz * (c.d - .12), h = maa(x, z), [nx, nz] = [c.nx, c.nz], a = Math.atan2(nx, nz);
          const koobas = K.mesh(new T.CircleGeometry(1, 10, 0, PI), K.mat(0x1c120c, { side: T.DoubleSide }), x, h + .02, z); koobas.rotation.y = a; koobas.scale.set(.95, 1.25, 1);
          K.tegu({ id: 'koobas', x: x + nx * 1.2, z: z + nz * 1.2, y: maa(x + nx * 1.2, z + nz * 1.2), r: 1.4, label: 'Piilu koopasse', fn: () => { utle(['pime ja märg', 'keegi hingas vastu v', 'mahub ainult rebane', 'AUU. kaja vastas'], 'koopas'); punkt('p_koobas', 30, 'piilusid Hinni koopasse'); } }); }
        else { const c = col[18], x = c.x + c.nx * (c.d - .3), z = c.z + c.nz * (c.d - .3), h = maa(x - c.nx * .5, z - c.nz * .5);
          K.mesh(new T.CylinderGeometry(.09, .09, 1, 6).rotateX(PI / 2), M(PU), x - c.nx * .4, h + .85, z - c.nz * .4).rotation.y = Math.atan2(c.nx, c.nz);
          const juga = new T.Mesh(new T.BoxGeometry(.07, .8, .07), K.mat(0xbfe4f0, { emissive: 0x305060 })); juga.position.set(x - c.nx * .9, h + .45, z - c.nz * .9); K.g.add(juga); K.lahti(juga); K.tick((dt, t) => juga.scale.x = 1 + Math.sin(t * 7) * .25);
          K.mesh(new T.CylinderGeometry(.55, .65, .16, 10), M(0x6aa8c0), x - c.nx * .95, h + .08, z - c.nz * .95);
          K.tegu({ id: 'allikas', x: x - c.nx * 1.8, z: z - c.nz * 1.8, y: maa(x - c.nx * 1.8, z - c.nz * 1.8), r: 1.3, label: 'Joo allikavett', fn: () => { G().fx('gulp'); utle(['hambad külmast valusad', 'tundsin end 3 minutit noorem', 'raviv. pohmell sai löögi', 'maitseb nagu kivi'], 'allikas'); G().varu.elu?.ravi(8); punkt('p_allikas', 30, 'jõid Hinni tervendavat allikavett'); } }); }
      }
      for (let i = 0; i + 1 < N; i++) { const [ax, az] = P[i], [bx, bz] = P[i + 1], L = Math.hypot(bx - ax, bz - az), n = Math.ceil(L / .75), a = Math.atan2(bx - ax, bz - az);
        for (let k = 0; k < n; k++) { const x = ax + (bx - ax) * (k + .5) / n, z = az + (bz - az) * (k + .5) / n, h = maa(x, z); K.kastR(x, z, a, .8, L / n / 2 - .04, h - .1, h + .07, M((i + k) % 2 ? PU : 0x8a6a44), false); }
        const [nx, nz] = nrm(i), x = ax + nx * 1.1, z = az + nz * 1.1, h = maa(x, z); if (i > 1 && i < N - 3 && i % 6 < 4) { B(x - .06, h - .3, z - .06, x + .06, h + 1, z + .06, TU); const u = bx + nrm(i + 1)[0] * 1.1, v = bz + nrm(i + 1)[1] * 1.1, h2 = maa(u, v); tahk(PU, [x, h + .9, z], [u, h2 + .9, v], [u, h2 + 1, v], [x, h + 1, z]); tahk(PU, [x, h + 1, z], [u, h2 + 1, v], [u, h2 + .9, v], [x, h + .9, z]); } }
      { const [x, z] = [P[1][0] - 1.8, P[1][1] + 1], h = maa(x, z), a = -.8; for (const u of [-.7, .7]) B(x + u * Math.cos(a) - .05, h - .3, z - u * Math.sin(a) - .05, x + u * Math.cos(a) + .05, h + 1.8, z - u * Math.sin(a) + .05, TU);
        const t = K.silt('HINNI KANJON\nliivakivi 400 milj a\nkoeraga mitte', 1.7, .9, { bg: '#2f5a34', fg: '#f4f0e0' }); t.position.set(x, h + 1.4, z); t.rotation.y = a;
        K.tegu({ id: 'silt', x: x - .6, z: z + .7, y: maa(x - .6, z + .7), r: 1.4, label: 'Loe silti', fn: () => { utle(['devoni liivakivi. vanem kui su vanaema', 'all voolab Enni oja', 'eramaa, ära lärma'], 'silt'); punkt('p_silt', 20, 'leidsid Hinni kanjoni'); } }); }
      { const i = 14, [x, z] = P[i]; K.tegu({ id: 'sein', x, z, y: maa(x, z), r: 2, label: 'Kraabi nimi liivakivisse', fn: () => utle(['ei tohi. panin käe taskusse', 'seal juba keegi oli, karistamata', 'liiv pudeneb, jätan rahule'], 'sein') });
        const [u, v] = P[23]; K.tegu({ id: 'seinad', x: u, z: v, y: maa(u, v), r: 2, label: 'Vaata paljandit', fn: () => { utle(['triibud nagu peekon', 'kollane, punane, kollane', 'mõni kiht on rooste värvi'], 'paljand'); punkt('p_paljand', 25, 'uurisid Rõuge paljandit'); } }); }
    }
  });
}
