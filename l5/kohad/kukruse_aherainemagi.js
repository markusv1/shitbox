// Kukruse aherainemägi by the Tallinn-Narva road: the old spoil heap, 43 m of burnt shale waste grown over; a gravel path up, a deck with a big flag and a bench on top, a bottom-first slide down. Frame: the summit, +x east towards the road, +z south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    const kast = (m, x0, y0, z0, x1, y1, z1) => { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); };
    const toru = (m, x, y, z, r0, r1, h, n = 8, a0 = 0) => { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } };
    const lapp = (m, x, y, z, a, w, h, d = .04, u) => { const c = Math.cos(a), s = Math.sin(a), p = (i, j) => [x + i * c + d * s, y + j, z - i * s + d * c]; nel(m, p(-w / 2, 0), p(w / 2, 0), p(w / 2, h), p(-w / 2, h), u); };
    const kaar = (m, x, y, z, a, w, h, d = .05) => { const c = Math.cos(a), s = Math.sin(a), p = ([i, j]) => [x + i * c + d * s, y + j, z - i * s + d * c], l = [[-w / 2, 0], [w / 2, 0]]; for (let i = 0; i <= 8; i++) l.push([Math.cos(i / 8 * PI) * w / 2, h - w / 2 + Math.sin(i / 8 * PI) * w / 2]); for (let i = 0; i < l.length; i++) kolm(m, p([0, h * .45]), p(l[i]), p(l[(i + 1) % l.length])); };
    const lagi = (m, pts, y) => { for (const f of T.ShapeUtils.triangulateShape(pts.map(p => new T.Vector2(p[0], p[1])), [])) { let [a, b, c] = f.map(i => pts[i]); if ((b[1] - a[1]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[1] - a[1]) < 0) [b, c] = [c, b]; kolm(m, [a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]]); } };
    const lopp = () => { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } };
    return { kolm, nel, kast, toru, lapp, kaar, lagi, lopp };
  };
  const seinad = (pts, fn) => { let s = 0; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; s += a[0] * b[1] - b[0] * a[1]; } const q = s > 0 ? [...pts].reverse() : pts; for (let i = 0; i < q.length; i++) { const a = q[i], b = q[(i + 1) % q.length], dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz), an = Math.atan2(-dz, dx); fn(a, b, L, an, t => [a[0] + dx * t / L, a[1] + dz * t / L], i); } };
  const taka = (K, a, b, y0, y1, t = .2) => K.kastR((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.atan2(-(b[1] - a[1]), b[0] - a[0]), Math.hypot(b[0] - a[0], b[1] - a[1]) / 2, t, y0, y1, null);
  const silt = (K, t, x, y, z, a, w, h, bg, fg) => { const m = K.silt(t, w, h, { bg, fg }); m.position.set(x, y, z); m.rotation.y = a; K.g.add(m); return m; };
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .7), hiljem = (K, s, f) => K.G?.hiljem?.(s, f);
  const KRUUS = 0x948a78, TUH = 0x8a6a58, PUU = 0x8a6a44, MET = 0xb0b8bc, VA = 0xf2eee4, KIVI = 0x6a625a;
  const OX = 147701, OZ = -707;
  const TEE = [[121, -34], [104, -44], [84, -48], [62, -40], [46, -24], [34, -6], [22, 4], [10, 3], [5, 1]];
  const maa = (K, x, z) => World.ground(OX + x, OZ + z) - K.raam.y;
  const tees = (pts, s) => { const o = []; for (let i = 0; i + 1 < pts.length; i++) { const [ax, az] = pts[i], [bx, bz] = pts[i + 1], n = Math.max(1, Math.ceil(Math.hypot(bx - ax, bz - az) / s)); for (let j = 0; j < n; j++) o.push([ax + (bx - ax) * j / n, az + (bz - az) * j / n]); } o.push(pts[pts.length - 1]); return o; };
  const tipuY = K => Math.max(...[[-5, -4], [5, -4], [-5, 4], [5, 4], [0, 0]].map(p => maa(K, ...p))) + .25;
  const tekk = (K, P, lahe) => {
    const y = tipuY(K); for (const [x, z] of [[-5, -4], [5, -4], [-5, 4], [5, 4], [0, -4], [0, 4]]) P.kast(0x6a5030, x - .15, maa(K, x, z) - .6, z - .15, x + .15, y, z + .15);
    P.kast(PUU, -5.3, y - .2, -4.3, 5.3, y, 4.3);
    P.toru(MET, -3.5, y, -2.5, .14, .06, lahe ? 9 : 11, 6);
    for (const [i, c] of [[0, 0x1c6ab8], [1, 0x141416], [2, VA]]) { const t = y + 9 - i * .7; P.kast(c, -3.4, t - .7, -2.53, .1, t, -2.47); }
    return y;
  };
  Koht({
    id: 'kukruse_aherainemagi', nimi: 'Kukruse aherainemägi', x: OX, z: OZ, a: 0, r: 140, kaugus: 700, takso: [147822, -740, 0],
    valis(K) {
      const P = Pliiats(K), G = () => K.G, o = K.o, y = tekk(K, P, 1);
      const l = tees(TEE, 3), e = l.map((p, i) => { const a = l[Math.max(0, i - 1)], b = l[Math.min(l.length - 1, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, sx = -(b[1] - a[1]) / d * 1.1, sz = (b[0] - a[0]) / d * 1.1; return [-1, 0, 1].map(k => [p[0] + sx * k, maa(K, p[0] + sx * k, p[1] + sz * k) + .22, p[1] + sz * k]); });
      for (let i = 0; i + 1 < e.length; i++) for (let k = 0; k < 2; k++) P.nel(i % 2 ? KRUUS : 0x8a806e, e[i][k], e[i][k + 1], e[i + 1][k + 1], e[i + 1][k]);
      for (let i = 6; i < l.length - 4; i += 6) { const [a, b] = [e[i][0], e[i + 3][0]]; for (const q of [a, b]) P.kast(PUU, q[0] - .07, q[1] - .8, q[2] - .07, q[0] + .07, q[1] + .9, q[2] + .07); const d = [b[0] - a[0], b[2] - a[2]], L = Math.hypot(...d), nx = -d[1] / L * .05, nz = d[0] / L * .05; for (const s of [1, -1]) P.nel(PUU, [a[0] + nx * s, a[1] + .72, a[2] + nz * s], [b[0] + nx * s, b[1] + .72, b[2] + nz * s], [b[0] + nx * s, b[1] + .86, b[2] + nz * s], [a[0] + nx * s, a[1] + .86, a[2] + nz * s]); }
      for (let i = 0; i < 70; i++) { const a = i * 2.4, r = 9 + (i * 13 % 37), x = Math.cos(a) * r, z = Math.sin(a) * r; if (l.some(p => Math.hypot(p[0] - x, p[1] - z) < 3)) continue; P.toru(i % 3 ? TUH : KIVI, x, maa(K, x, z) - .2, z, .3 + (i % 4) * .18, .08, .4 + (i % 3) * .15, 5, i); }
      K.pind(-5.3, -4.3, 5.3, 4.3, (x, z) => { const g = maa(K, x, z); return Math.max(g, y - Math.max(0, x - 3.2, -3.2 - x, z - 2.6, -2.6 - z) * .9); });
      K.ring(-3.5, -2.5, .25, y - 1, y + 9);
      for (const [a, b, c, d] of [[-5.3, -4.3, 5.3, -4.3], [-5.3, -4.3, -5.3, 4.3], [-5.3, 4.3, 5.3, 4.3]]) { for (const h of [.6, 1.05]) P.kast(VA, Math.min(a, c) - .04, y + h, Math.min(b, d) - .04, Math.max(a, c) + .04, y + h + .08, Math.max(b, d) + .04); taka(K, [a, b], [c, d], y - .3, y + 1.1, .08); }
      for (const x of [-5.3, -2.6, 0, 2.6, 5.3]) for (const z of [-4.3, 4.3]) P.kast(VA, x - .05, y, z - .05, x + .05, y + 1.1, z + .05);
      const fx = 117, fz = -30, fy = maa(K, fx, fz); for (const s of [-1.5, 1.5]) P.kast(PUU, fx - .1, fy - .5, fz + s - .1, fx + .1, fy + 2.4, fz + s + .1); P.kast(0x4a3420, fx - .08, fy + 1.1, fz - 1.8, fx + .02, fy + 2.3, fz + 1.8);
      silt(K, 'KUKRUSE MÄGI 43 m', fx + .06, fy + 1.95, fz, H2, 3.3, .5, '#4a3420', '#f4e4b0'); silt(K, 'sees oli kunagi tuli', fx + .06, fy + 1.4, fz, H2, 2.8, .4, '#f2eee4', '#8a2a1a');
      K.asi('pink', 114, -35, 0, { y: maa(K, 114, -35) }); K.asi('pink', 1.5, -3.2, 0, { y });
      K.iste(1.5, -3.2, 0, { h: .45, y });
      const soe = [3.5, -8.5], sy = maa(K, ...soe); P.toru(0x3a322c, soe[0], sy - .3, soe[1], 1, .5, .9, 7); P.toru(TUH, soe[0] + .7, sy - .3, soe[1] + .5, .5, .2, .7, 6); K.ring(soe[0], soe[1], .9, sy - 1, sy + 1);
      P.lopp();
      const aur = [0, 1, 2].map(i => { const m = new T.Mesh(new T.SphereGeometry(.22, 6, 5), new T.MeshBasicMaterial({ color: 0xe8e8e8, transparent: true, opacity: .3, depthWrite: false })); K.g.add(m); K.lahti(m); return m; });
      K.tick((dt, t) => aur.forEach((m, i) => { const u = (t * .25 + i / 3) % 1; m.position.set(soe[0] + u * .8, sy + .7 + u * 2.2, soe[1]); m.scale.setScalar(.6 + u * 1.6); m.material.opacity = .35 * (1 - u); }));
      const taat = K.inimene({ x: -1, z: 1.8, y, a: 2.3, nimi: 'taat Vello', pose: 'seisab', jutt: ['see mägi põles kaheksakümnendatel', 'all on veel soe, mõtle', 'mu naine arvab, et käin poes', 'lipp on suurem kui mu korter', 'sealt paistab Jõhvi, kahjuks'], look: { top: 0x3a5a3a, hair: 0xd0d0d0, age: 74, glasses: 1 } });
      const tegu = (id, x, z, yy, label, fn, r = 1.6) => K.tegu({ id, x, z, y: yy, r, label, fn });
      tegu('tipp', -3.5, -1.5, y, 'Tervita lippu', () => { const g = G(); g.cheer(g.P); g.say(g.P, K.pick(['TIPUS', 'ma olen kõrgel', 'sini-must-valge, ilus'])); if (!o.tipp) { o.tipp = 1; g.add(200, 'ronisid Kukruse mäele'); } });
      tegu('vaata', 4.6, -2, y, 'Vaata kaugele', () => { const g = G(); g.say(g.P, ['maantee nagu pael', 'sealt tuleb Narva rekka', 'Opel on täpp', 'korstnad suitsevad usinasti'][(o.v = (o.v || 0) + 1) % 4], 2.6); });
      tegu('karju', -4.2, 3.4, y, 'Karju alla', () => { const g = G(); g.say(g.P, 'ÕLUUUT', 2.4); hiljem(K, 2.6, () => g.say(taat, 'ei kuule keegi, rekkad', 2.4)); });
      tegu('soe', 3.5, -7, sy, 'Katsu sooja kivi', () => { const g = G(); g.say(g.P, K.pick(['oi, soe', 'istuks, aga püksid', 'mägi hingab']), 2.4); if (!o.soe) { o.soe = 1; g.add(50, 'soojendasid käsi mäe peal'); } });
      const kott = new T.Group(); K.mesh(new T.BoxGeometry(.7, .1, 1), K.mat(0x2a6ac8), 0, .05, 0, kott); K.g.add(kott); K.lahti(kott); const algus = [7, 6], lopp = [52, 26], ay = maa(K, ...algus); kott.position.set(algus[0], ay + .1, algus[1]); kott.rotation.y = Math.atan2(lopp[0] - algus[0], lopp[1] - algus[1]);
      let soit = null; const valmis = () => { const g = G(), s = soit; if (!s) return; soit = null; kott.position.set(algus[0], ay + .1, algus[1]); if (g.P.sc === s.sc) { g.P.sc = null; g.P.p.set(...s.sc.out.slice(0, 3)); g.P.v.set(0, 0, 0); g.P.face = s.sc.out[3]; } };
      K.tegu({ id: 'liug', x: algus[0], z: algus[1], y: ay, r: 1.8, label: 'Lase tagumikul alla', fn: () => { const g = G(); if (g.P.sc) return; const f = K.raam.a + kott.rotation.y, c = g.koht(K, algus[0], algus[1], 0, ay), d = g.koht(K, lopp[0], lopp[1], 0, maa(K, ...lopp)); const sc = g.P.sc = { x: c.x, y: c.y, z: c.z, face: f, cam: [f + PI, .3, 6], out: [d.x, d.y + .1, d.z, f], pose: (m, t) => g.sitLow(m, t) }; soit = { sc, t: 0 }; heli(K, 'sammud'); g.say(g.P, 'IIIIIHAAA', 2.5); } });
      K.tick(dt => { const s = soit; if (!s) return; const g = G(); if (g.P.sc !== s.sc) return valmis(); s.t += dt; const u = Math.min(1, s.t / 6), q = u * u * (3 - 2 * u), x = algus[0] + (lopp[0] - algus[0]) * q, z = algus[1] + (lopp[1] - algus[1]) * q, h = maa(K, x, z), c = g.koht(K, x, z, 0, h + .1); s.sc.x = c.x; s.sc.y = c.y; s.sc.z = c.z; kott.position.set(x, h + .15, z); if (u >= 1) { valmis(); g.say(g.P, K.pick(['püksid said otsa', 'veel kord! või mitte', 'kiirem kui Opel']), 2.6); if (!o.liug) { o.liug = 1; g.add(150, 'lasid tagumikul mäest alla'); } } });
      K.tegu({ id: 'pidur', x: 0, z: 0, sc: 1, on: () => !!soit, label: 'Pidurda', fn: () => { const g = G(); soit.sc.out = [g.P.p.x, g.P.p.y + .2, g.P.p.z, g.P.face]; valmis(); } });
    },
    kauge(K) { World.ground(OX, OZ); const P = Pliiats(K); tekk(K, P, 0); P.lopp(); }
  });
}
