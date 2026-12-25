// Resort villas of the old seaside towns, allotment cottages and the Old Believer houses on Lake Peipsi.
(() => {
  const { min, max, abs, cos, sin, PI, round, floor, hypot } = Math, lim = (v, a, b) => max(a, min(b, v));
  const F = (g, c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
  const tri = (g, c, ...p) => { g.fillStyle = c; g.beginPath(); g.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.fill(); };
  const ring = (g, c, x, y, r) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
  const klaas = (g, x, y, w, h) => { const q = g.createLinearGradient(x, y, x + w * .5, y + h); q.addColorStop(0, '#8ea6b6'); q.addColorStop(.5, '#43535f'); q.addColorStop(1, '#29323a'); g.fillStyle = q; g.fillRect(x, y, w, h); };
  const laud = (g, W, H, r) => { F(g, '#efece4', 0, 0, W, H); for (let i = 0; i < 16; i++) { const y = i * 16, v = 228 + r() * 25 | 0; F(g, `rgb(${v},${v - 2},${v - 5})`, 0, y, W, 16); F(g, 'rgba(255,255,255,.6)', 0, y + 1, W, 2); F(g, 'rgba(40,30,20,.55)', 0, y + 14, W, 2); F(g, 'rgba(40,30,20,.3)', r() * W, y, 1, 14); } };
  // four windows, 128x128 each: tall villa window, veranda glazing, carved Peipsi frame, small cottage window
  const RAAM = (g, m) => {
    const V = (x, y, w, h, c = '#f7f4ea') => F(g, m ? '#111' : c, x, y, w, h), P = (x, y, w, h) => m ? F(g, '#eee', x, y, w, h) : klaas(g, x, y, w, h);
    if (!m) F(g, '#f4f1e6', 0, 0, 128, 128); P(16, 16, 96, 102); V(61, 16, 6, 102); V(16, 46, 96, 6); V(16, 82, 96, 3); V(38, 16, 3, 30); V(88, 16, 3, 30); if (!m) { F(g, '#b9b2a0', 6, 4, 116, 5); F(g, '#b9b2a0', 8, 119, 112, 4); tri(g, '#d6d0bf', 40, 13, 64, 2, 88, 13); }
    g.save(); g.translate(128, 0); if (!m) F(g, '#f4f1e6', 0, 0, 128, 128); P(8, 8, 112, 92); for (let x = 8 + 28; x < 120; x += 28) V(x - 2, 8, 4, 92); for (let y = 30; y < 100; y += 23) V(8, y, 112, 4); g.strokeStyle = m ? '#111' : '#f7f4ea'; g.lineWidth = 3; for (let x = 8; x < 120; x += 28) { g.beginPath(); g.moveTo(x, 19); g.lineTo(x + 14, 8); g.lineTo(x + 28, 19); g.lineTo(x + 14, 30); g.closePath(); g.stroke(); } if (!m) { F(g, '#cfc8b4', 0, 100, 128, 4); for (let x = 6; x < 128; x += 30) { F(g, '#bdb6a2', x, 108, 24, 16); F(g, '#e8e4d6', x + 3, 110, 19, 12); } } g.restore();
    g.save(); g.translate(0, 128); if (!m) { F(g, '#e9e6da', 0, 0, 128, 128); for (let x = 6; x < 128; x += 12) { ring(g, '#7a7466', x, 5, 3); ring(g, '#7a7466', x, 123, 3); } for (let y = 16; y < 116; y += 14) { tri(g, '#8a8374', 3, y, 13, y + 6, 3, y + 12); tri(g, '#8a8374', 125, y, 115, y + 6, 125, y + 12); } F(g, '#8a8374', 18, 14, 92, 101); F(g, '#fbf9f0', 21, 17, 86, 95); ring(g, '#8a8374', 64, 12, 7); ring(g, '#f4f1e6', 64, 12, 3); } P(29, 24, 70, 82); V(61, 24, 6, 82); V(29, 50, 70, 5); V(29, 79, 70, 4); g.restore();
    g.save(); g.translate(128, 128); if (!m) F(g, '#e2ded0', 0, 0, 128, 128); P(14, 14, 100, 100); V(60, 14, 8, 100); V(14, 60, 100, 8); if (!m) { F(g, 'rgba(225,215,190,.7)', 18, 18, 18, 40); F(g, 'rgba(225,215,190,.7)', 92, 18, 18, 40); ring(g, '#b8402c', 36, 110, 7); ring(g, '#b8402c', 50, 112, 5); F(g, '#aaa390', 8, 118, 112, 6); } g.restore();
  };
  // above: a frieze of carved lace. Below: a shutter
  const nikerdus = g => { F(g, '#f6f3ea', 0, 0, 256, 128); F(g, '#8d8676', 0, 6, 256, 4); for (let x = 0; x < 256; x += 32) { ring(g, '#57503f', x + 16, 46, 10); ring(g, '#f6f3ea', x + 16, 46, 4); ring(g, '#57503f', x, 28, 5); ring(g, '#57503f', x + 32, 28, 5); tri(g, '#57503f', x, 66, x + 10, 80, x, 94); tri(g, '#57503f', x + 32, 66, x + 22, 80, x + 32, 94); ring(g, '#57503f', x + 16, 96, 6); tri(g, '#3f3a30', x - 9, 128, x, 104, x + 9, 128); tri(g, '#3f3a30', x + 23, 128, x + 32, 104, x + 41, 128); }
    F(g, '#e6e2d6', 0, 128, 256, 128); for (let x = 0; x < 256; x += 64) { F(g, '#8d8676', x + 6, 136, 52, 112); F(g, '#f2efe4', x + 9, 139, 46, 106); for (const y of [166, 218]) { tri(g, '#8d8676', x + 32, y - 22, x + 50, y, x + 32, y + 22, x + 14, y); tri(g, '#ddd8c8', x + 32, y - 14, x + 43, y, x + 32, y + 14, x + 21, y); } } };

  function abi(b, E) {
    const r = b.rnd, pt = (e, s, y, o = 0) => [e.x1 + (e.x0 - e.x1) * s / e.len + e.nx * o, y, e.z1 + (e.z0 - e.z1) * s / e.len + e.nz * o];
    const N = (p0, p1, p2, p3, o) => E.nelik(p0, p1, p2, p3, o), kv = (e, s0, s1, a, c, o, x) => N(pt(e, s0, a, o), pt(e, s1, a, o), pt(e, s1, c, o), pt(e, s0, c, o), x);
    const aken = (e, s, y, w, h, i, col = 0xffffff, o = .06) => { const u = (i % 2) / 2 + floor(r() * 40), v = (i < 2 ? .5 : 0) + floor(r() * 40); kv(e, s - w / 2, s + w / 2, y, y + h, o, { layer: 'asum_aken', col, uv: [[u + .004, v + .004], [u + .496, v + .004], [u + .496, v + .496], [u + .004, v + .496]] }); };
    const pits = (e, s0, s1, a, c, o, col) => kv(e, s0, s1, a, c, o, { layer: 'asum_nikerdus', col, uv: [[0, .5], [(s1 - s0) / 1.6, .5], [(s1 - s0) / 1.6, 1], [0, 1]] });
    const luuk = (e, s0, s1, a, c, o, col) => kv(e, s0, s1, a, c, o, { layer: 'asum_nikerdus', col, uv: [[0, 0], [.25, 0], [.25, .5], [0, .5]] });
    const jalg = (col = 0x8d877c, h = .45) => { for (const e of b.edges) if (!e.shared) E.sein(e, 0, h, null, { col, off: .04 }); };
    const nurk = (y, col) => { for (const e of b.edges) { if (e.shared || e.len < 1.2) continue; kv(e, 0, .12, 0, y, .03, { col }); kv(e, e.len - .12, e.len, 0, y, .03, { col }); } };
    return { r, pt, N, kv, aken, pits, luuk, jalg, nurk };
  }
  // the outline's box turned so that the ridge (its w) runs along the longer side
  const piki = o => o.w >= o.d ? o : { x: o.x, z: o.z, a: o.a + PI / 2, w: o.d, d: o.w };
  const viiluS = (e, o) => abs(e.nx * cos(o.a) - e.nz * sin(o.a)) > .9, ristV = (o, x, z) => (x - o.x) * sin(o.a) + (z - o.z) * cos(o.a);
  const peaSein = b => { const d = b.doors[0]; return [...b.edges].filter(e => !e.shared).sort((p, q) => (q.street ? 1 : 0) - (p.street ? 1 : 0) || q.len - p.len)[0] || b.edges[0]; };

  const VILLA = [[0xeadfb9, 0x8a3b30], [0xcfe0cb, 0x5e6a58], [0xd3e3ec, 0x7a4238], [0xf1d6c0, 0x6a7072], [0xf0e2a0, 0x8a3b30], [0xe2cfdc, 0x596068], [0xf1eee4, 0x4f6a58], [0xbfd8d2, 0x8a4a38]], VALGE = 0xfbf8ef;
  function villa(b, E, A) {
    const { r, pt, N, kv, aken, pits, jalg, nurk } = A, [C, KA] = VILLA[r() * VILLA.length | 0], o = b.obb, f = lim(b.f || 1, 1, 3), kitsas = min(o.w, o.d), rh = lim(kitsas * .26, 1.1, min(3.2, b.h * .4)), Y = max(2.7, b.h - rh), pl = .5, fh = (Y - pl - .35) / f, t = r() < .55 ? 'kelp' : 'viil', ob = piki(o);
    E.seinad(b, 0, Y, 'asum_laud', { col: C }); E.katus(b, { t, h: rh, y: Y, eave: .55, layer: 'puit_plekk', col: KA, gable: 'asum_laud', gcol: C, obb: ob });
    if (E.kaugel) return;
    jalg(); nurk(Y, VALGE);
    const e0 = peaSein(b), lai = e0.len > 4 && f > 0 ? min(e0.len - .8, 3.4 + r() * 3) : 0, v0 = (e0.len - lai) / 2, ukses = (e, s, w) => b.doors.some(d => abs((d.x - e.x1) * e.nx + (d.z - e.z1) * e.nz) < .7 && abs(((d.x - e.x1) * (e.x0 - e.x1) + (d.z - e.z1) * (e.z0 - e.z1)) / e.len - s) < w / 2 + .8), h = min(1.75, fh - .85);
    let n = 0; for (const e of b.edges) { if (e.shared || e.len < 1.8) continue; pits(e, 0, e.len, Y - .42, Y, .05, VALGE); if (f > 1) kv(e, 0, e.len, pl + fh - .02, pl + fh + .14, .05, { col: VALGE });
      const k = max(1, floor((e.len - .4) / 2.3)); for (let i = 0; i < k && n < 30; i++) { const s = e.len * (i + .5) / k; if (lai && e == e0 && s > v0 - .6 && s < v0 + lai + .6) continue; for (let j = 0; j < f; j++, n++) if (j || !ukses(e, s, 1)) aken(e, s, pl + j * fh + .75, min(1.05, e.len - .6), h, 0); } }
    if (lai > 2) { // the veranda: a band of small panes, its own little gable
      const s0 = v0, s1 = v0 + lai, k = max(3, round(lai / .95)), w = lai / k, o1 = .14, m = (s0 + s1) / 2;
      for (let j = 0; j < min(f, 2); j++) { const ya = pl + j * fh, yb = ya + fh - .3; for (let i = 0; i < k; i++) { const s = s0 + w * (i + .5); if (!j && ukses(e0, s, w * .3)) continue; aken(e0, s, ya + .08, w - .06, yb - ya - .08, 1, 0xffffff, o1); }
        N(pt(e0, s0 - .25, yb + .26, .02), pt(e0, s0 - .25, yb + .02, o1 + .38), pt(e0, s1 + .25, yb + .02, o1 + .38), pt(e0, s1 + .25, yb + .26, .02), { col: KA }); N(pt(e0, s0 - .25, yb + .02, o1 + .38), pt(e0, s0 - .25, yb + .26, .02), pt(e0, s1 + .25, yb + .26, .02), pt(e0, s1 + .25, yb + .02, o1 + .38), { col: KA });
        pits(e0, s0, s1, yb - .22, yb + .04, o1 + .02, VALGE); }
      for (const s of [s0, m, s1]) if (!ukses(e0, s, .1)) kv(e0, s - .07, s + .07, 0, pl + min(f, 2) * fh - .2, o1 + .05, { col: VALGE });
      const ph = min(rh * .9, lai * .34), P0 = pt(e0, s0 - .2, Y, .6), P1 = pt(e0, s1 + .2, Y, .6), T = pt(e0, m, Y + ph, .6), Tt = pt(e0, m, Y + ph, -2.4), Q0 = pt(e0, s0 - .2, Y, -1), Q1 = pt(e0, s1 + .2, Y, -1);
      E.kolm(P0, P1, T, { layer: 'asum_laud', col: C }); N(P0, T, Tt, Q0, { col: KA }); N(Q0, Tt, T, P0, { col: KA }); N(T, P1, Q1, Tt, { col: KA }); N(Tt, Q1, P1, T, { col: KA }); aken(e0, m, Y + ph * .12, ph * .5, ph * .5, 3, 0xffffff, .63);
      for (const [a, c] of [[s0 - .2, m], [m, s1 + .2]]) { const ya = a < m - .01 ? Y : Y + ph, yc = a < m - .01 ? Y + ph : Y; N(pt(e0, a, ya - .2, .64), pt(e0, c, yc - .2, .64), pt(e0, c, yc + .04, .64), pt(e0, a, ya + .04, .64), { col: VALGE }); }
    }
    // a turret on the corner that is seen best
    const P = b.pts; if (abs(o.w * o.d) > 80 && r() < .7) { let best = null, q = -1e9; for (let i = 0; i < b.edges.length; i++) { const e = b.edges[i], g = b.edges[(i + 1) % b.edges.length]; if (e.shared || g.shared || e.len < 3.5 || g.len < 3.5 || abs(e.nx * g.nx + e.nz * g.nz) > .3) continue; const cx = [e.x0, e.x1].find(x => abs(x - g.x0) < .01 || abs(x - g.x1) < .01), cz = [e.z0, e.z1].find(z => abs(z - g.z0) < .01 || abs(z - g.z1) < .01); if (cx === undefined || cz === undefined) continue; const x = cx - (e.nx + g.nx) * .95, z = cz - (e.nz + g.nz) * .95; if (!World.inPoly(P, x, z)) continue; const v = (e.street ? 4 : 0) + (g.street ? 4 : 0) + e.len + g.len + (e == e0 || g == e0 ? 3 : 0); if (v > q) { q = v; best = { x, z, a: Math.atan2(e.nx + g.nx, e.nz + g.nz) }; } }
      if (best) { const { x, z, a } = best, R = 1.25, top = Y + 1.9 + r() * .7; E.toru(x, 0, z, R, R, top, 8, { col: C, layer: 'asum_laud' }); E.toru(x, top - .1, z, R + .1, R + .1, .2, 8, { col: VALGE }); E.toru(x, top + .1, z, R + .4, .05, 2.2 + r() * .8, 8, { col: KA }); E.toru(x, top + 2.2, z, .04, .04, 1.2, 4, { col: 0x3a3a3c });
        for (let i = -1; i <= 1; i++) { const q2 = (Math.round((a / (PI / 4)) - .5) + .5 + i) * PI / 4, d = R * cos(PI / 8) + .02, nx = sin(q2), nz = cos(q2), mx = x + nx * d, mz = z + nz * d, e = { x1: mx - nz * .36, z1: mz + nx * .36, x0: mx + nz * .36, z0: mz - nx * .36, len: .72, nx, nz }; aken(e, .36, top - 1.35, .66, 1.05, 0, 0xffffff, .01); } } }
    for (const d of b.doors) E.uks(d, { col: r() < .5 ? 0x7a4a30 : 0x4f6e5c, raam: VALGE, h: 2.3 });
    for (let i = 0; i < 2; i++) { const u = (i ? .24 : -.2) * ob.w, x = ob.x + u * cos(ob.a), z = ob.z - u * sin(ob.a); E.kast(x, Y + rh * .35, z, .5, rh * .65 + .7, .5, ob.a, { col: 0xa0604a }); }
  }

  const AIA = [0x8fb06a, 0x6f9ab8, 0xd8b04a, 0xb8604a, 0xe6dfc6, 0x5f9a92, 0xc98a5a, 0x93885f];
  function aiamaja(b, E) {
    const A = abi(b, E), { r, pt, N, kv, aken, pits, jalg, nurk } = A, C = E.pick(AIA), KA = E.pick([0x6a6e70, 0x7e3b2e, 0x54675a, 0x8a8c8a]), ob = piki(b.obb), H = max(2.8, b.h), Y = lim(H * .55, 1.9, max(2.1, b.f > 1 ? 4 : 2.6)), rh = lim(H - Y, .9, ob.d * .75), eav = .4;
    E.seinad(b, 0, Y, 'asum_laud', { col: C }); E.katus(b, { t: 'viil', h: rh, y: Y, eave: eav, layer: 'puit_plekk', col: KA, gable: 'asum_laud', gcol: C, obb: ob });
    if (E.kaugel) return;
    jalg(0x8a857a, .25); nurk(Y, VALGE);
    const vaba = (e, s) => !b.doors.some(d => hypot(d.x - pt(e, s, 0)[0], d.z - pt(e, s, 0)[2]) < 1.25);
    let n = 0; for (const e of b.edges) { if (e.shared || e.len < 1.7) continue; const k = max(1, floor(e.len / 3.2)); for (let i = 0; i < k && n < 10; i++) { const s = e.len * (i + .5) / k; if (vaba(e, s)) { aken(e, s, .85, min(1.05, e.len - .5), min(1.05, Y - 1), 3); n++; } }
      if (viiluS(e, ob) && e.len > 2.4 && rh > 1.2) { const v = ristV(ob, e.x1, e.z1), w = ristV(ob, e.x0, e.z0); if (v * w < 0) { const s = e.len * v / (v - w), k2 = min(.8, rh * .4); aken(e, s, Y + rh * .15, k2, k2, 3, 0xffffff, .03); } } }
    for (const d of b.doors) { E.uks(d, { col: E.pick([0x8a3a2c, 0x3e6a8a, 0x5a3a24]), raam: VALGE, h: 2, w: .95 }); const nx = sin(d.a), nz = cos(d.a), e = { x1: d.x - nz * .85, z1: d.z + nx * .85, x0: d.x + nz * .85, z0: d.z - nx * .85, len: 1.7, nx, nz }, y = d.y + 2.25; N(pt(e, 0, y + .28, 0), pt(e, 0, y, .85), pt(e, 1.7, y, .85), pt(e, 1.7, y + .28, 0), { col: KA }); N(pt(e, 0, y, .85), pt(e, 0, y + .28, 0), pt(e, 1.7, y + .28, 0), pt(e, 1.7, y, .85), { col: 0x8a7a60 }); for (const s of [.06, 1.64]) { const p = pt(e, s, 0, .78); E.kast(p[0], d.y, p[2], .09, 2.25, .09, d.a, { col: VALGE }); } }
    const e = b.edges.filter(q => !q.shared && q.len > 2.4).sort((p, q) => q.len - p.len)[0]; if (e) { const t = pt(e, .35, 0, .36); E.toru(t[0], 0, t[2], .28, .3, .85, 7, { col: 0x3f5a78 }); for (let i = 0; i < 2 + r() * 2; i++) { const p = pt(e, e.len - .4 - i * .5, 0, .35 + r() * .2), R = .14 + r() * .08; E.toru(p[0], 0, p[2], R, R * .8, R * 1.3, 6, { col: 0xd8741e }); } }
    E.kast(ob.x + cos(ob.a) * ob.w * .25, Y + rh * .4, ob.z - sin(ob.a) * ob.w * .25, .3, rh * .6 + .5, .3, ob.a, { col: 0x55504a });
  }

  const PEIPSI = [[0x8a5a38, 0x3f7a9a], [0x5f7f52, 0xb8503a], [0x5a86a6, 0xe0b23a], [0xc8953a, 0x3f6a50], [0x9a4434, 0x3f7a8a], [0x6f625a, 0x3a7aa0], [0x4f8478, 0xc8603a]];
  function peipsi(b, E) {
    const A = abi(b, E), { r, pt, N, kv, aken, pits, luuk, jalg, nurk } = A, [C, LUUK] = PEIPSI[r() * PEIPSI.length | 0], KA = E.pick([0x8e908e, 0x74503f, 0x6a6e70, 0x7e3b2e]), ob = piki(b.obb), rh = lim(ob.d * .38, 1.5, min(3.4, b.h * .5)), Y = max(2.5, b.h - rh), eav = .45;
    E.seinad(b, 0, Y, 'asum_laud', { col: C }); E.katus(b, { t: 'viil', h: rh, y: Y, eave: eav, layer: 'puit_plekk', col: KA, gable: 'asum_laud', gcol: C, obb: ob });
    if (E.kaugel) return;
    jalg(0x9a958c, .4); nurk(Y, VALGE);
    const nali = (e, s, y, w, h) => { aken(e, s, y, w, h, 2); E.kolm(pt(e, s - w / 2 - .05, y + h, .09), pt(e, s + w / 2 + .05, y + h, .09), pt(e, s, y + h + w * .32, .09), { layer: 'asum_nikerdus', uv: [[0, .55], [w / 1.6, .55], [w / 3.2, .95]], col: VALGE }); pits(e, s - w / 2, s + w / 2, y - .2, y, .08, VALGE); for (const q of [-1, 1]) { const a = s + q * (w / 2 + .02), c = a + q * w * .34; luuk(e, min(a, c), max(a, c), y + .04, y + h - .04, .07, LUUK); } };
    const vaba = (e, s) => !b.doors.some(d => hypot(d.x - pt(e, s, 0)[0], d.z - pt(e, s, 0)[2]) < 1.3);
    let n = 0; const kant = [...b.edges].sort((p, q) => (q.street ? 1 : 0) - (p.street ? 1 : 0) || q.len - p.len);
    for (const e of kant) { if (e.shared || e.len < 2) continue; const otsas = viiluS(e, ob), k = otsas ? lim(floor(e.len / 1.9), 1, 3) : max(1, floor(e.len / 3.1)), w = min(.9, e.len / k - .85), h = min(1.3, Y - 1.25); for (let i = 0; i < k && n < 14; i++) { const s = e.len * (i + .5) / k; if (w > .4 && vaba(e, s)) { nali(e, s, .9, w, h); n++; } }
      pits(e, 0, e.len, Y - .3, Y, .05, VALGE);
      if (!otsas || e.len < 2.5) continue; const v = ristV(ob, e.x1, e.z1), w1 = ristV(ob, e.x0, e.z0), yv = q => Y + rh * max(0, 1 - abs(q) / (ob.d / 2)); if (v * w1 >= 0) continue; const s = e.len * v / (v - w1);
      if (rh > 1.7) nali(e, s, Y + rh * .18, min(.75, rh * .28), min(.85, rh * .34));
      for (const [a, ya, c, yc] of [[0, yv(v), s, Y + rh], [s, Y + rh, e.len, yv(w1)]]) { const l = hypot(c - a, yc - ya) / 1.6, o = eav + .02; N(pt(e, a, ya - .32, o), pt(e, c, yc - .32, o), pt(e, c, yc + .03, o), pt(e, a, ya + .03, o), { layer: 'asum_nikerdus', col: VALGE, uv: [[0, .5], [l, .5], [l, 1], [0, 1]] }); }
      const P = pt(e, s, 0, eav); E.kast(P[0], Y + rh - .2, P[2], .1, .7, .1, 0, { col: VALGE }); }
    for (const d of b.doors) E.uks(d, { col: LUUK, raam: VALGE, h: 2.05 });
    E.kast(ob.x, Y + rh * .6, ob.z, .55, rh * .4 + .7, .55, ob.a, { col: 0xb0705a });
  }
  Fassaad({ s: ['suvila_vana'], kihid: { asum_laud: { w: 2.56, h: 2.56, joon: laud }, asum_aken: { w: 2, h: 2, joon: g => RAAM(g, 0), oo: g => RAAM(g, 1) }, asum_nikerdus: { w: 1.6, h: 1.6, joon: nikerdus } }, maja: (b, E) => villa(b, E, abi(b, E)) });
  Fassaad({ s: ['aiamaja'], maja: aiamaja });
  Fassaad({ s: ['peipsi'], maja: peipsi });
})();
