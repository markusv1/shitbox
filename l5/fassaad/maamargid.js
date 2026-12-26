// Tall landmarks of the countryside: lighthouses (and the keepers' houses the map files under them), windmills and water towers.
(() => {
  const { min, max, abs, cos, sin, PI, hypot, floor, ceil } = Math, lim = (v, a, b) => max(a, min(b, v)), VALGE = 0xf4f2ea, TUME = 0x2e3438;
  // the outline as a ring around its middle, at most 16 corners
  function kuju(b) { let P = b.pts; if (P.length > 16) P = [...Array(16)].map((_, i) => b.pts[floor(i * b.pts.length / 16)]); let cx = 0, cz = 0; for (const p of P) { cx += p[0] / P.length; cz += p[1] / P.length; } const R = P.reduce((a, p) => a + hypot(p[0] - cx, p[1] - cz) / P.length, 0); return { P, cx, cz, R }; }
  function abi(b, E) {
    const K = kuju(b), { P, cx, cz, R } = K, n = P.length, at = (i, k, y) => [cx + (P[i % n][0] - cx) * k, y, cz + (P[i % n][1] - cz) * k];
    // the sides of a (tapering) storey
    const vöö = (y0, y1, k0, k1, col, layer, lk = 2) => { let u = 0; for (let i = 0; i < n; i++) { const l = hypot(P[(i + 1) % n][0] - P[i][0], P[(i + 1) % n][1] - P[i][1]) * k0, uv = layer && [[u / lk, y0 / lk], [(u + l) / lk, y0 / lk], [(u + l) / lk, y1 / lk], [u / lk, y1 / lk]]; E.nelik(at(i + 1, k0, y0), at(i, k0, y0), at(i, k1, y1), at(i + 1, k1, y1), { col, layer, uv }); u += l; } };
    const laud = (y, k, col) => E.katus(b, { t: 'lame', y, pts: P.map((p, i) => { const q = at(i, k, 0); return [q[0], q[2]]; }), col });
    // a small window on the side of a round wall, looking towards a
    const auk = (a, y, r, w, h) => { const nx = sin(a), nz = cos(a), x = cx + nx * r, z = cz + nz * r, q = (s, yy, o) => [x + nz * s + nx * o, yy, z - nx * s + nz * o]; E.nelik(q(-w / 2 - .1, y - .1, .03), q(w / 2 + .1, y - .1, .03), q(w / 2 + .1, y + h + .1, .03), q(-w / 2 - .1, y + h + .1, .03), { col: VALGE }); E.nelik(q(-w / 2, y, .06), q(w / 2, y, .06), q(w / 2, y + h, .06), q(-w / 2, y + h, .06), { col: TUME }); };
    // how far the wall is from the middle in that direction
    const kaugus = a => { const dx = sin(a), dz = cos(a); let d = 0; for (let i = 0; i < n; i++) { const p = P[i], q = P[(i + 1) % n], ex = q[0] - p[0], ez = q[1] - p[1], D = dx * ez - dz * ex; if (abs(D) < 1e-6) continue; const t = ((p[0] - cx) * ez - (p[1] - cz) * ex) / D, s = ((p[0] - cx) * dz - (p[1] - cz) * dx) / D; if (t > d && s >= 0 && s <= 1) d = t; } return d || R; };
    return { ...K, at, vöö, laud, auk, kaugus, alla: min(0, b.all || 0) };
  }
  const uksed = (b, E, col) => { for (const d of b.doors) E.uks(d, { col, raam: VALGE }); };
  // a low house that carries a landmark style: walls, a gable roof, a few windows
  function majake(b, E, col, katus, layer) {
    const o = b.obb.w >= b.obb.d ? b.obb : { x: b.obb.x, z: b.obb.z, a: b.obb.a + PI / 2, w: b.obb.d, d: b.obb.w }, rh = lim(o.d * .32, .7, max(.7, b.h * .42)), Y = max(2, b.h - rh);
    E.seinad(b, 0, Y, layer, { col }); E.katus(b, { t: 'viil', h: rh, y: Y, eave: .3, col: katus, gable: layer, gcol: col, obb: o });
    if (E.kaugel) return;
    for (const e of b.edges) { if (e.shared || e.len < 2) continue; const k = max(1, floor(e.len / 3)); for (let i = 0; i < k; i++) { const s = e.len * (i + .5) / k, x = e.x1 + (e.x0 - e.x1) * s / e.len, z = e.z1 + (e.z0 - e.z1) * s / e.len; if (b.doors.some(d => hypot(d.x - x, d.z - z) < 1.3)) continue; const u = floor(E.rnd() * 4) / 4, v = floor(E.rnd() * 30); E.sein(e, .9, min(Y - .25, 2.2), 'puit_aken', { from: s - .45, to: s + .45, off: .06, bays: .235, floors: .49, v0: v + .004, nihe: u + .008 }); } }
    uksed(b, E, 0x6a3a28);
  }
  function tuletorn(b, E) {
    if (b.h < 11 || max(b.obb.w, b.obb.d) > 22) return majake(b, E, E.pick([VALGE, 0xe8dcc0, 0xa8503a]), 0x8a3a2e, null);
    const A = abi(b, E), { cx, cz, R, vöö, laud, auk, kaugus, alla } = A, H = b.h, T = H - 5.2, liik = b.id % 3, V = liik == 1 ? [0xb8362c, VALGE] : liik == 2 ? [VALGE, 0x2b2b2e] : [VALGE, VALGE], n = liik == 0 ? 1 : 5, kk = y => 1 - .22 * y / T;
    if (E.kaugel) { E.toru(cx, 0, cz, R, R * .78, T + 1, 8, { col: V[0] }); E.toru(cx, T + 1, cz, R * .55, R * .55, 2.4, 8, { col: liik ? 0x2b2b2e : 0xb8362c }); return; }
    vöö(alla, .8, 1.02, 1.02, 0x8d877c); vöö(.8, T / n, kk(.8), kk(T / n), V[0]); for (let i = 1; i < n; i++) vöö(i * T / n, (i + 1) * T / n, kk(i * T / n), kk((i + 1) * T / n), V[i % 2]);
    const a = b.doors[0].a; for (let y = 4, i = 0; y < T - 2; y += 4.2, i++) auk(a + (i % 3 - 1) * .7, y, kaugus(a + (i % 3 - 1) * .7) * kk(y + .5) + .02, .55, .9);
    // gallery, railing, lantern, cap
    const g = max(.95, .78 * 1.3); vöö(T, T + .35, .78, g, 0x4a4a4c); vöö(T + .35, T + .6, g, g, 0x3a3a3c); laud(T + .6, g, 0x55555a);
    const Rg = R * g * .96; for (let i = 0; i < 10; i++) { const q = i / 10 * PI * 2, p = (i + 1) / 10 * PI * 2; E.kast(cx + sin(q) * Rg, T + .6, cz + cos(q) * Rg, .07, 1, .07, q, { col: TUME }); const P = [cx + sin(q) * Rg, cz + cos(q) * Rg], Q = [cx + sin(p) * Rg, cz + cos(p) * Rg]; E.nelik([P[0], T + 1.52, P[1]], [Q[0], T + 1.52, Q[1]], [Q[0], T + 1.62, Q[1]], [P[0], T + 1.62, P[1]], { col: TUME }); }
    const L = R * .48; E.toru(cx, T + .6, cz, L, L, .5, 8, { col: liik ? V[1] : 0xb8362c }); E.toru(cx, T + 1.1, cz, L * .92, L * .92, 1.8, 8, { col: 0x9fd0e0 }); E.toru(cx, T + 1.35, cz, L * .35, L * .35, 1.1, 6, { col: 0xfff2a8 });
    for (let i = 0; i < 8; i++) { const q = i / 8 * PI * 2; E.kast(cx + sin(q) * L * .95, T + 1.1, cz + cos(q) * L * .95, .08, 1.8, .08, q, { col: TUME }); }
    E.toru(cx, T + 2.9, cz, L * 1.3, L * .2, 1.6, 8, { col: liik ? 0x2b2b2e : 0xb8362c }); E.toru(cx, T + 4.4, cz, .25, .25, .35, 6, { col: TUME }); E.toru(cx, T + 4.7, cz, .05, .05, 1, 4, { col: TUME });
    uksed(b, E, 0x6a3a28);
  }
  // four lattice sails on a hub, turned towards a: they stand still
  function tiivad(E, x, y, z, a, L, col) {
    const nx = sin(a), nz = cos(a), q = (u, v, o) => [x + nz * u + nx * o, y + v, z - nx * u + nz * o];
    for (let k = 0; k < 4; k++) { const t = .5 + k * PI / 2, d = [cos(t), sin(t)], p = [-d[1], d[0]], riba = (s0, s1, w0, w1, o, c) => { const C = [[s0, w0], [s1, w0], [s1, w1], [s0, w1]].map(([s, w]) => q(d[0] * s + p[0] * w, d[1] * s + p[1] * w, o)); E.nelik(...C, { col: c }); E.nelik(C[1], C[0], C[3], C[2], { col: c }); };
      riba(0, L, -.1, .1, k * .012, 0x5a4636); const w = L * .2; riba(L * .24, L, w - .07, w, .05, col); riba(L * .24, L, w * .5 - .03, w * .5 + .03, .06, col); for (let i = 0; i <= 5; i++) { const s = L * (.24 + i * .152); riba(s - .04, s + .04, .1, w, .04, col); } }
    E.toru(x, y - .2, z, .22, .22, .4, 6, { col: 0x3a2e24 }); E.kast(x - nx * .3, y - .15, z - nz * .3, .3, .3, .7, a, { col: 0x3a2e24 });
  }
  function tuulik(b, E) {
    const A = abi(b, E), { cx, cz, R, vöö, laud, auk, kaugus, alla } = A, a = b.doors[0].a, H = max(5, b.h), o = b.obb;
    if (max(o.w, o.d) > 14) { // a long house that carries the style: stone walls and small sails at the gable
      majake(b, E, 0xc4bcaa, 0x4f463e, 'puit_kivi'); if (!E.kaugel) tiivad(E, cx + sin(a) * (kaugus(a) + .7), max(b.h * .75, 3.6), cz + cos(a) * (kaugus(a) + .7), a, max(b.h * .75, 3.6) - .8, 0xd8ccb4); return;
    }
    if (b.pts.length >= 8 || max(o.w, o.d) >= 7) { // a Dutch mill: the stone stump and the wooden cap
      const kivi = b.pts.length >= 8, T = H * (kivi ? .72 : .68), k = .72;
      if (E.kaugel) { E.toru(cx, 0, cz, R, R * k, H + 1, 8, { col: 0xb8b0a0 }); return; }
      vöö(alla, T, 1, k, kivi ? 0xc4bcaa : 0xe8e2d2, 'puit_kivi', 1.6); vöö(T, T + .3, k + .06, k + .06, 0x5a4636); vöö(T + .3, T + (H - T) * .6, k + .03, k * .8, 0x6a5240, 'puit_laud'); vöö(T + (H - T) * .6, H, k * .8, .06, 0x55463a); laud(T + .3, k + .06, 0x5a4636);
      for (const q of [a + 1.6, a - 1.6, a + PI]) auk(q, H * .35, kaugus(q) * (1 - (1 - k) * .4), .5, .7);
      const hub = T + (H - T) * .35, f = kaugus(a) * k + .75; tiivad(E, cx + sin(a) * f, max(hub, 4), cz + cos(a) * f, a, lim(H * .75, 3.5, max(hub, 4) - .7), 0xd8ccb4);
    } else { // a post mill: the whole wooden house turns on a post
      const w = o.w * .84, d = o.d * .84, T = max(3.6, H - 1.5), rect = [[-w / 2, -d / 2], [w / 2, -d / 2], [w / 2, d / 2], [-w / 2, d / 2]].map(([u, v]) => [o.x + u * cos(o.a) + v * sin(o.a), o.z - u * sin(o.a) + v * cos(o.a)]);
      if (E.kaugel) { E.kast(o.x, 0, o.z, o.w, T, o.d, o.a, { col: 0x8a7058 }); return; }
      vöö(alla, .7, 1, .9, 0x9a948a, 'puit_kivi', 1.6); laud(.7, .9, 0x8d877c); E.kast(o.x, .7, o.z, .6, .8, .6, o.a, { col: 0x5a4636 }); for (const q of [0, PI / 2]) E.kast(o.x, .75, o.z, w * .9, .25, .25, o.a + q + PI / 4, { col: 0x5a4636 });
      E.kast(o.x, 1.4, o.z, w, T - 1.4, d, o.a, { layer: 'puit_laud', col: 0xa88a68, all: 1 }); E.katus(b, { t: 'viil', h: 1.5, y: T, eave: .3, col: 0x4f463e, gable: 'puit_laud', gcol: 0x9a7e60, pts: rect, obb: { x: o.x, z: o.z, a: o.a, w, d } });
      const q = o.a + Math.round((a - o.a) / (PI / 2)) * PI / 2, f = (abs(sin(q - o.a)) > .5 ? w : d) / 2, nx = sin(q), nz = cos(q), ak = (s, y) => { const x = o.x + nx * (f + .03) + nz * s, z = o.z + nz * (f + .03) - nx * s; E.nelik([x - nz * .3, y, z + nx * .3], [x + nz * .3, y, z - nx * .3], [x + nz * .3, y + .6, z - nx * .3], [x - nz * .3, y + .6, z + nx * .3], { col: TUME }); };
      ak(-f * .4, 2.2); tiivad(E, o.x + nx * (f + .55), T - .3, o.z + nz * (f + .55), q, lim(H * .8, 2.6, T - .9), 0xe2d8c0);
    }
    uksed(b, E, 0x5a3a24);
  }
  function veetorn(b, E) {
    if (b.h < 9) return majake(b, E, 0xa8553e, 0x55504c, 'puit_kivi');
    const A = abi(b, E), { cx, cz, R, vöö, laud, auk, kaugus, alla } = A, H = b.h, a = b.doors[0].a, metall = b.year >= 1955 || !b.year && b.id % 2;
    if (E.kaugel) { E.toru(cx, 0, cz, R * .75, R * .75, H * .65, 8, { col: metall ? 0xa8aca8 : 0xa8553e }); E.toru(cx, H * .65, cz, R * 1.1, R * 1.1, H * .35, 8, { col: metall ? 0x8c9498 : 0x6a4a34 }); return; }
    if (metall) { // the steel kind of the collective farms: a pipe with a drum on it
      const k = min(.8, 2 / R), T = H * .66, B = min(1.15, max(.8, 2.8 / R));
      vöö(alla, .5, 1, 1, 0x8d877c); laud(.5, 1, 0x8d877c); vöö(.5, T, k, k, 0x9aa29e); vöö(T, T + H * .07, k, B, 0x7c8488); vöö(T + H * .07, H * .9, B, B, 0x8c9498); vöö(H * .77, H * .79, B + .02, B + .02, 0xb0603a); vöö(H * .9, H, B, .05, 0x6a7074);
      const q = a + PI, f = kaugus(q) * k + .12, nx = sin(q), nz = cos(q); for (const s of [-.25, .25]) E.kast(cx + nx * f + nz * s, 2.2, cz + nz * f - nx * s, .06, T - 2.2, .06, q, { col: TUME }); for (let y = 2.4; y < T - .2; y += .7) E.kast(cx + nx * f, y, cz + nz * f, .5, .05, .05, q, { col: TUME });
    } else { // the old brick kind by stations and manors, with a boarded tank
      const T = H * .62, k = .82;
      vöö(alla, 1, 1, 1, 0x9a958a, 'puit_kivi', 1.6); laud(1, 1, 0x8d877c); vöö(1, T - .6, k + .08, k, 0xb4604a, 'puit_kivi', 1.6); vöö(T - .6, T, k, 1.06, 0x9a4e3c, 'puit_kivi', 1.6);
      vöö(T - .04, T, 1.06, 1.14, 0x3a2a1e); vöö(T, T + .25, 1.14, 1.14, 0x4a3628); laud(T + .25, 1.14, 0x4a3628); vöö(T + .25, H * .84, 1.06, 1.06, 0x8a6246, 'puit_laud'); vöö(H * .83, H * .84, 1.06, 1.2, 0x3a2a1e); vöö(H * .84, H * .86, 1.2, 1.2, 0x4a3628); vöö(H * .86, H, 1.24, .05, 0x55483e);
      for (let i = 0; i < 4; i++) { auk(a + i * PI / 2, T * .45, kaugus(a + i * PI / 2) * (k + .05), .7, 1.2); auk(a + i * PI / 2, H * .7, kaugus(a + i * PI / 2) * 1.06, .5, .8); }
      E.toru(cx, H - .3, cz, .05, .05, 1.6, 4, { col: TUME });
    }
    uksed(b, E, 0x5a3a24);
  }
  Fassaad({ s: ['tuletorn'], maja: tuletorn }); Fassaad({ s: ['tuulik'], maja: tuulik }); Fassaad({ s: ['veetorn'], maja: veetorn });
})();
