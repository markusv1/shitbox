// Shared bits of the Ida-Viru spas and the Narva-Jõesuu beach (window.IDA): a triangle pen, walls on a real outline, bathers in swimming clothes, water, holding poses, slides; and a sun lounger.
{
  const PI = Math.PI;
  const IDA = window.IDA = {};
  Asi({ ida_lamamistool: { w: .8, d: 1.9, h: .7, teeb(o, A) { const m = (w, h, d, x, y, z, c, rx = 0) => { const q = A.mesh(new A.T.BoxGeometry(w, h, d), A.mat(c), x, y, z, o); q.rotation.x = rx; return q; }; m(.72, .08, 1.25, 0, .34, .25, 0xf2efe4); m(.72, .08, .75, 0, .55, -.62, 0xf2efe4, .75); for (const x of [-.32, .32]) for (const z of [-.6, .75]) m(.07, .34, .07, x, .17, z, 0x8a6a48); m(.5, .03, .6, 0, .395, .35, A.o?.col ?? 0x2f8fb8); } } });

  IDA.pliiats = K => {
    const T = K.T, B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    const P = {
      kolm, nel,
      kast(m, x0, y0, z0, x1, y1, z1) { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      toru(m, x, y, z, r0, r1, h, n = 8, a0 = 0) { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } },
      sein(m, x0, z0, x1, z1, y0, y1, bw = 0, bh = 0) { const L = Math.hypot(x1 - x0, z1 - z0), u = bw ? Math.max(1, Math.round(L / bw)) : L / 2, v0 = bh ? y0 / bh : y0 / 2, v1 = bh ? y1 / bh : y1 / 2; nel(m, [x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0], [[0, v0], [u, v0], [u, v1], [0, v1]]); },
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } B.clear(); }
    };
    return P;
  };
  IDA.muster = (K, w, h, joon) => { const m = K.tex(w, h, g => joon(g, w, h)); m.map.wrapS = m.map.wrapT = K.T.RepeatWrapping; return m; };
  IDA.hoone = (K, P, pts, y0, y1, wall, roof, o = {}) => {
    let ala = 0; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; ala += a[0] * b[1] - b[0] * a[1]; }
    const l = ala > 0 ? [...pts].reverse() : pts;
    for (let i = 0; i < l.length; i++) {
      const [ax, az] = l[i], [bx, bz] = l[(i + 1) % l.length], L = Math.hypot(bx - ax, bz - az), nx = -(bz - az) / L, nz = (bx - ax) / L;
      P.sein(wall, ax, az, bx, bz, y0, y1, o.bw, o.bh);
      if (o.aar != null) P.sein(o.aar, ax + nx * .12, az + nz * .12, bx + nx * .12, bz + nz * .12, y1 - .35, y1 + .15);
      if (o.sokkel != null) P.sein(o.sokkel, ax + nx * .06, az + nz * .06, bx + nx * .06, bz + nz * .06, -1.5, .6);
      if (o.kova !== false) K.kastR((ax + bx) / 2 - nx * .2, (az + bz) / 2 - nz * .2, Math.atan2(-(bz - az), bx - ax), L / 2, .2, -2, Math.min(y1, 8), null, true);
    }
    const c = l.map(p => new K.T.Vector2(p[0], p[1]));
    for (const f of K.T.ShapeUtils.triangulateShape(c, [])) { const [a, b, d] = f.map(i => [l[i][0], y1, l[i][1]]), yles = (b[2] - a[2]) * (d[0] - a[0]) - (b[0] - a[0]) * (d[2] - a[2]) > 0; yles ? P.kolm(roof, a, b, d) : P.kolm(roof, a, d, b); }
  };
  IDA.ujuja = (K, q) => {
    const T = K.T, { varv = 0xd0402f, naine = 0, skin = 0xe0ac88, hair, age, belly, ...r } = q;
    const wear = m => { const k = K.mat(varv), pane = (g, x, y, z, p, sx = 1, sy = 1, sz = 1) => { const b = new T.Mesh(g, k); b.position.set(x, y, z); b.scale.set(sx, sy, sz); p.add(b); }; pane(new T.CylinderGeometry(.245, .25, .24, 10), 0, -.02, 0, m.torso, 1, 1, .95); if (naine) pane(new T.CylinderGeometry(.262, .25, .5, 12), 0, .25, .012, m.torso, 1.02, 1, .9); else for (const p of [m.legL, m.legR]) pane(new T.CylinderGeometry(.14, .128, .24, 10), 0, -.1, 0, p); };
    return K.inimene({ ...r, look: { woman: naine || undefined, skin, hair, age, belly, wear } });
  };
  IDA.vesi = (K, x0, z0, x1, z1, y, col = 0x3fc0d8, a = .8) => { const m = K.mat(col, { transparent: true, opacity: a, emissive: 0x0c3a44 }); const q = K.mesh(new K.T.PlaneGeometry(x1 - x0, z1 - z0).rotateX(-PI / 2), m, (x0 + x1) / 2, y, (z0 + z1) / 2); K.lahti(q); K.tick((dt, t) => { q.position.y = y + Math.sin(t * 1.7 + x0) * .018; }); return q; };
  IDA.hoia = (K, q) => {
    const G = K.G, P = G?.P; if (!P || P.sc) return null;
    const c = G.koht(K, q.x, q.z, q.a, q.y || 0), v = G.koht(K, ...(q.out || [q.x, q.z, q.a, 0]));
    const sc = P.sc = { ...c, cam: [c.face + PI + (q.kylg ?? .7), q.kalle ?? .3, q.kaugus ?? 3.4], out: [v.x, v.y, v.z, v.face], pose: q.pose || ((m, t) => { m.armL?.rotation.set(-.4 + Math.sin(t * 2) * .15, 0, .9); m.armR?.rotation.set(-.4 - Math.sin(t * 2) * .15, 0, -.9); }), ida: { t: 0, sek: q.sek || 6, K, iga: q.iga, lopp: q.lopp } };
    return sc;
  };
  IDA.lase = K => { const G = K.G, P = G?.P, sc = P?.sc; if (!sc?.ida || sc.ida.K !== K) return; P.sc = null; P.p.set(sc.out[0], sc.out[1] + .05, sc.out[2]); P.face = sc.out[3]; sc.ida.lopp?.(); };
  IDA.valvur = (K, nupp = []) => {
    K.tick(dt => { const sc = K.G?.P?.sc; if (!sc?.ida || sc.ida.K !== K) return; const s = sc.ida; s.t += dt; s.iga?.(sc, s.t, dt); if (s.t >= s.sek) IDA.lase(K); });
    K.tegu({ id: 'ida_valja', x: 0, z: 0, r: 500, sc: 1, on: () => K.G?.P?.sc?.ida?.K === K, label: 'Aitab küll', fn: () => IDA.lase(K) });
  };
  IDA.liug = (K, tee, sek, out, lopp) => {
    const G = K.G, punkt = k => { const n = tee.length - 1, i = Math.min(n - 1, Math.floor(k * n)), f = k * n - i, a = tee[i], b = tee[i + 1]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f, Math.atan2(b[0] - a[0], b[2] - a[2])]; };
    const [x, y, z, a] = punkt(0);
    return IDA.hoia(K, { x, y, z, a, out, sek, lopp, kylg: .2, kalle: .45, kaugus: 4.2, pose: (m, t) => { G.sitLow?.(m, t); m.armL?.rotation.set(-2.7, 0, .4); m.armR?.rotation.set(-2.7, 0, -.4); }, iga: (sc, t) => { const [X, Y, Z, A] = punkt(Math.min(.999, (t / sek) ** 1.4)), c = G.koht(K, X, Z, A, Y); sc.x = c.x; sc.y = c.y; sc.z = c.z; sc.face = c.face; sc.cam[0] = c.face + PI + .2; } });
  };
  IDA.tuba = (K, P, x0, z0, x1, z1, h, wall, floor, ceil) => {
    P.sein(wall, x0, z0, x1, z0, 0, h); P.sein(wall, x1, z1, x0, z1, 0, h); P.sein(wall, x0, z1, x0, z0, 0, h); P.sein(wall, x1, z0, x1, z1, 0, h);
    if (floor != null) { P.nel(floor, [x0, 0, z1], [x1, 0, z1], [x1, 0, z0], [x0, 0, z0]); K.pind(x0, z0, x1, z1, 0); }
    if (ceil != null) P.nel(ceil, [x0, h, z0], [x1, h, z0], [x1, h, z1], [x0, h, z1]);
    K.takista(x0 - .4, -2, z0 - .4, x1 + .4, h, z0); K.takista(x0 - .4, -2, z1, x1 + .4, h, z1 + .4); K.takista(x0 - .4, -2, z0, x0, h, z1); K.takista(x1, -2, z0, x1 + .4, h, z1);
  };
  IDA.uks = (K, P, x, z, a, col = 0x8a5a34, w = 1.7) => { const c = Math.cos(a), s = Math.sin(a), q = (i, y, d) => [x + i * c + d * s, y, z - i * s + d * c], n = (m, i0, i1, y0, y1, d) => P.nel(m, q(i0, y0, d), q(i1, y0, d), q(i1, y1, d), q(i0, y1, d)); n(0xe8e4da, -w / 2 - .12, w / 2 + .12, 0, 2.52, .02); n(col, -w / 2, w / 2, 0, 2.4, .04); n(0x2a2a2c, -.02, .02, 0, 2.4, .05); for (const i of [-.18, .1]) n(0xd8c060, i, i + .08, 1.05, 1.13, .06); };
  IDA.silt = (K, text, x, y, z, a, w, h, o) => { const q = K.silt(text, w, h, o); q.position.set(x, y, z); q.rotation.y = a; return q; };
}
