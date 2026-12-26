// Ungru lossi varemed: the never finished neo-baroque castle in the field by the Haapsalu road; tall limestone walls with window holes and volute gables, the stump of the middle tower, one wanders between. Frame: +x east, +z south.
{
  const T = THREE, PI = Math.PI, X = -71774, Z = 56989, PAAS = 0xc9c3b2, KVOOT = 0xe0dac8, KILLU = 0xaaa390;
  // the outline of the real walls, and for each side its height, rows of windows, bays that are doorways, and gables
  const P0 = [[2.8, -22], [5.3, -18.2], [9.8, -21.5], [16.3, -12.5], [10.5, -8.5], [13, -5], [6, 0], [16.5, 14.8], [1, 23], [-17, -2.2], [.8, -15], [-2, -18.5]];
  const KYLG = [[11, 2, [], 0], [8, 2, [], 0], [12, 3, [1], 1], [6, 1, [0], 0], [9, 2, [], 0], [11, 2, [1], 1], [13, 3, [2, 3], 1], [4, 1, [2], 0], [12, 3, [3, 4], 2], [10, 2, [2], 1], [3, 0, [], 0], [9, 2, [], 0]];
  Koht({
    id: 'ungru_loss', nimi: 'Ungru lossi varemed', x: X, z: Z, a: 0, r: 34, kaugus: 700, etak: [204811], takso: [-71777, 56896, PI / 2],
    valis(K) {
      let s = 11; const R = () => (s = s * 16807 % 2147483647) / 2147483647;
      const kivi = K.tex(256, 256, g => { g.fillStyle = '#9d9684'; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 16; j++) { let x = -R() * 30; while (x < 256) { const w = 18 + R() * 34, v = 190 + R() * 34 | 0; g.fillStyle = `rgb(${v},${v - 5},${v - 20})`; g.fillRect(x, j * 16 + 1, w - 2, 14); if (x + w > 256) g.fillRect(x - 256, j * 16 + 1, w - 2, 14); x += w; } } });
      kivi.map.wrapS = kivi.map.wrapT = T.RepeatWrapping; kivi.side = T.DoubleSide; kivi.emissive = new T.Color(0x0c0c0a); kivi.color.set(0xd8d6d0);
      const B = { p: [], u: [] };
      // a quad with the stones laid by the metre
      const nel = (a, b, c, d, u, v) => { for (const [p, i] of [[a, 0], [b, 1], [c, 2], [a, 0], [c, 2], [d, 3]]) { B.p.push(...p); B.u.push(u(p) / 3.2, v(p) / 3.2); } };
      // a piece of wall from ax,az to bx,bz between y0 and y1 (top may slant to y2), with collision
      const plokk = (ax, az, bx, bz, y0, y1, y2 = y1, t = .4, kova = true) => {
        const L = Math.hypot(bx - ax, bz - az), dx = (bx - ax) / L, dz = (bz - az) / L, nx = -dz * t, nz = dx * t, u = p => (p[0] - ax) * dx + (p[2] - az) * dz, y = p => p[1];
        for (const k of [1, -1]) nel([ax + nx * k, y0, az + nz * k], [bx + nx * k, y0, bz + nz * k], [bx + nx * k, y2, bz + nz * k], [ax + nx * k, y1, az + nz * k], u, y);
        nel([ax + nx, y1, az + nz], [bx + nx, y2, bz + nz], [bx - nx, y2, bz - nz], [ax - nx, y1, az - nz], u, p => (p[0] - ax) * nx + (p[2] - az) * nz);
        for (const [px, pz, h] of [[ax, az, y1], [bx, bz, y2]]) nel([px + nx, y0, pz + nz], [px - nx, y0, pz - nz], [px - nx, h, pz - nz], [px + nx, h, pz + nz], p => (p[0] - px) * nx * 3 + (p[2] - pz) * nz * 3, y);
        if (kova && y0 < 2) K.kastR((ax + bx) / 2, (az + bz) / 2, Math.atan2(-dz, dx), L / 2, t, y0 - .5, Math.max(y1, y2), null);
      };
      // one side: bays of about three metres with a window on every floor, the top broken
      const sein = (a, b, H, read, uksed, viil) => {
        const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / 3)), w = L / n, p = d => [a[0] + (b[0] - a[0]) * d / L, a[1] + (b[1] - a[1]) * d / L];
        const rida = [[1.1, 3.3], [4.6, 7], [8.3, 10.2]].slice(0, read);
        for (let i = 0; i < n; i++) {
          const d0 = i * w, h = H * (i % 3 == 2 ? .82 : 1) + R() * .9 - .5, aw = Math.min(w - 1.1, 1.5), m0 = d0 + (w - aw) / 2, m1 = m0 + aw, uks = uksed.includes(i);
          plokk(...p(d0), ...p(m0), 0, h - R(), h); plokk(...p(m1), ...p(d0 + w), 0, h, h - R() * 1.4);
          let y = 0;
          for (const [q, r] of uks ? [[0, 3.3], ...rida.slice(1)] : rida) { if (r > h - .4) break; if (q > y) plokk(...p(m0), ...p(m1), y, q, q, .4); y = r; if (q) { plokk(...p(m0 - .12), ...p(m1 + .12), q - .18, q, q, .5, false); } plokk(...p(m0 - .12), ...p(m1 + .12), r, r + .22, r + .22, .5, false); }
          const yl = h - .3 - R() * 1.2; if (yl > y) plokk(...p(m0), ...p(m1), y, yl, yl - R() * .8, .4, y < 1);
          if (viil == 2 ? i % 3 == 1 : viil && i == (n >> 1)) gable(p(d0 + w / 2), [(b[0] - a[0]) / L, (b[1] - a[1]) / L], h - .2);
        }
        plokk(...p(0), ...p(L), 0, .7, .7, .52, false);
      };
      // a gable of curls: stepped, with scrolls, a round window and a knob on top
      const gable = ([x, z], [dx, dz], y) => {
        const q = [[-2.4, 0], [-2.3, .7], [-1.5, .9], [-1.2, 1.8], [-1.35, 2.3], [-.7, 2.5], [-.45, 3.4], [0, 3.8], [.45, 3.4], [.7, 2.5], [1.35, 2.3], [1.2, 1.8], [1.5, .9], [2.3, .7], [2.4, 0]];
        const P = (i, j, k) => [x + dx * i - dz * k, y + j, z + dz * i + dx * k];
        for (const k of [.3, -.3]) for (let i = 1; i < q.length - 1; i++) for (const [e, f] of [q[0], q[i], q[i + 1]]) { B.p.push(...P(e, f, k)); B.u.push(e / 3.2, f / 3.2); }
        for (let i = 0; i + 1 < q.length; i++) nel(P(...q[i], .36), P(...q[i + 1], .36), P(...q[i + 1], -.36), P(...q[i], -.36), p => p[0] + p[2], p => p[1]);
        for (const k of [.33, -.33]) for (let i = 0; i < 10; i++) { const u = i / 10 * PI * 2, v = (i + 1) / 10 * PI * 2; for (const [r0, r1] of [[.42, .65]]) nel(P(Math.cos(u) * r0, 1.5 + Math.sin(u) * r0, k), P(Math.cos(u) * r1, 1.5 + Math.sin(u) * r1, k), P(Math.cos(v) * r1, 1.5 + Math.sin(v) * r1, k), P(Math.cos(v) * r0, 1.5 + Math.sin(v) * r0, k), p => p[0] + p[2], p => p[1] * 3); }
        plokk(x - dx * .15, z - dz * .15, x + dx * .15, z + dz * .15, y + 3.8, y + 4.6, y + 4.6, .15, false);
      };
      P0.forEach((a, i) => sein(a, P0[(i + 1) % P0.length], ...KYLG[i]));
      // inner walls with wide openings
      sein([-9, -8.7], [1.5, -.6], 7, 2, [1, 2], 0); sein([3, 1.6], [-6.5, 10], 6, 1, [1], 0);
      // the stump of the four-storey tower in the middle
      { const c = [[2, 6], [8, 12], [3.5, 17], [-2.5, 11]]; sein(c[0], c[1], 15, 3, [1], 0); sein(c[1], c[2], 14, 3, [], 0); sein(c[2], c[3], 17, 3, [], 1); sein(c[3], c[0], 12, 3, [0], 0); }
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(B.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(B.u, 2)); g.computeVertexNormals(); K.mesh(g, kivi);
      // rubble, fallen blocks, grass tufts
      const kild = new T.DodecahedronGeometry(1, 0), tutt = new T.ConeGeometry(.16, .5, 4);
      for (const [x, z, n] of [[-9, 6, 9], [8, -14, 7], [14, 8, 6], [-4, -13, 6], [9, 3, 8], [-15, 6, 7], [20, 2, 5]]) for (let i = 0; i < n; i++) { const r = .15 + R() * .4, m = K.mesh(kild, K.mat(i % 3 ? KILLU : PAAS, { flatShading: true }), x + (R() - .5) * 2.4, r * .3, z + (R() - .5) * 2.4); m.scale.set(r, r * .65, r); m.rotation.set(R(), R() * 6, R()); }
      for (let i = 0; i < 160; i++) { const x = -20 + R() * 40, z = -24 + R() * 50, m = K.mesh(tutt, K.mat(i % 3 ? 0x6f8a3c : 0x93963f), x, .2, z); m.scale.setScalar(.6 + R()); m.rotation.y = R() * 6; }
      const M = K.mat(KVOOT); K.box(-6.4, 0, 1.3, -4.8, .46, 2.1, M); K.iste(-5.6, 2.1, 0, { h: .46 });
      for (const [a, b] of [[20, 4], [-14, 14]]) { K.box(a - .06, 0, b - .06, a + .06, 1.3, b + .06, K.mat(0x5a4636)); }
      const sl = K.silt('UNGRU LOSS\nei saanudki valmis', 1.7, .6, { bg: '#2e4a34', fg: '#f4ecd8' }); sl.position.set(-14, 1.5, 14.08); sl.rotation.y = -.7; K.g.add(sl);
      const sl2 = K.silt('VARISEB! ära roni', 1.6, .4, { bg: '#b8362a', fg: '#fff' }); sl2.position.set(20.08, 1.4, 4); sl2.rotation.y = PI / 2; K.g.add(sl2);
      const juss = K.inimene({ x: -13, z: 16, a: -.9, nimi: 'giid Siim', pose: 'seisab', jutt: ['parun ehitas, raha sai otsa. tuttav v', 'aknaid ei pandud kunagi ette', 'üksteist kaunist viilu, loe üle', 'torn oli nagu Niguliste oma, ainult väiksem', 'osa kive viidi lennurajale', 'räägitakse, et ehitati armastuse pärast. kallis lugu'], look: { top: 0x7a4a2a, hair: 0x3a2a1c, age: 35, glasses: 1 } });
      K.inimene({ x: 9, z: -2, a: -1.2, nimi: 'fotograaf Liisa', pose: 'seisab', jutt: ['seisa akna sisse, nii. ei, välja', 'siin on 40 akent ja mitte üht klaasi', 'valgus on hea, su nägu mitte'], look: { top: 0xc03a5a, hair: 0x2a1a10, female: 1, age: 29 } });
      LAAS.tegu(K, 'kaja', 2, 4, 'Hüüa saali', () => { const G = K.G, n = LAAS.ytle(K, 'kaja', ['HALLOOOO', 'KUS ON KATUS', 'PARUN, ÕLUT ON']); G.hiljem(1.6, () => G.say(G.P, ['...looo... ooo', '...tus... tus', '...on... on... on'][(n - 1) % 3], 2.2)); if (n == 1) G.add(40, 'kajasid lossis'); }, { r: 2.2 });
      LAAS.tegu(K, 'aare', -10.5, 3, 'Otsi paruni varandust', () => { const G = K.G; if (G.P.sc) return; LAAS.hoia(K, -10.5, 3, -PI / 2, { kaua: 3.5, cam: [2.4, .45, 4], pose: (m, t) => { G.sitLow?.(m, t); m.head.rotation.x = .5; m.armL.rotation.set(-1.1 + Math.sin(t * 6) * .3, 0, .2); m.armR.rotation.set(-1.1 - Math.sin(t * 6) * .3, 0, -.2); }, lopp: () => { const n = K.o.aare = (K.o.aare || 0) + 1; G.say(G.P, ['kivi', 'veel üks kivi', 'pudelikork. ajalooline', 'kivi, aga ilus'][(n - 1) % 4], 2.4); if (n == 1) G.add(50, 'kaevasid Ungru all'); } }); }, { r: 1.8 });
      LAAS.tegu(K, 'torn', 3, 11.5, 'Vaata torni sisse', () => LAAS.ytle(K, 'torn', ['neli korrust ja taevas peal', 'trepp läks minema', 'tuvi vaatab ülevalt alla']), { r: 2 });
    },
    sees: {}, tapp: []
  });
}
