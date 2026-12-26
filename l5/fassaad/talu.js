// The old farm: barn-dwellings (rehi) under a huge half-hipped roof with the threshing-floor gate, small log barns, granaries and cellars (palk), log saunas (saun), some without a chimney.
{
  const { sin, cos, abs, min, max, hypot, atan2 } = Math, clamp = (v, a, b) => max(a, min(b, v));
  const palk = (g, W, H, r) => { for (let i = 0; i < 8; i++) { const y = i * 32, v = 226 + r() * 26 | 0; const l = g.createLinearGradient(0, y, 0, y + 32); l.addColorStop(0, `rgb(${v},${v - 6},${v - 16})`); l.addColorStop(.3, '#fffaf0'); l.addColorStop(1, `rgb(${v - 70},${v - 80},${v - 92})`); g.fillStyle = l; g.fillRect(0, y, W, 32); g.fillStyle = '#4a4034'; g.fillRect(0, y + 29, W, 3); g.fillStyle = 'rgba(120,130,80,.45)'; for (let k = 0; k < 5; k++) g.fillRect(r() * W | 0, y + 27, 6 + r() * 20, 3); g.fillStyle = 'rgba(50,34,20,.35)'; for (let k = 0; k < 4; k++) g.fillRect(r() * W | 0, y + 7 + r() * 17, 12 + r() * 50, 1); if (r() < .7) { const x = 6 + r() * 240; g.beginPath(); g.ellipse(x, y + 14 + r() * 8, 5, 3, 0, 0, 7); g.fill(); } } };
  const paas = (g, W, H, r) => { g.fillStyle = '#aaa494'; g.fillRect(0, 0, W, H); for (let j = 0; j < 8; j++) { let x = r() * 30; const y = j * 32; for (const e = x + W; x < e - 4;) { const w = min(e - x, 34 + r() * 50), v = 208 + r() * 46 | 0; g.fillStyle = `rgb(${v},${v - 3},${v - 12})`; for (const q of [x, x - W]) { g.beginPath(); g.roundRect(q + 2, y + 2 + r() * 3, w - 4, 26 + r() * 3, 7); g.fill(); } x += w; } } g.fillStyle = 'rgba(70,64,48,.18)'; for (let i = 0; i < 260; i++) g.fillRect(r() * W, r() * H, 3, 2); };
  const olg = (g, W, H, r) => { g.fillStyle = '#d8d2c0'; g.fillRect(0, 0, W, H); for (let i = 0; i < 1500; i++) { const x = r() * W, y = r() * H, v = 150 + r() * 105 | 0; g.strokeStyle = `rgb(${v},${v - 8},${v - 30})`; g.lineWidth = 1 + r() * 1.5; const dx = r() * 6 - 3, l = 12 + r() * 22; for (const ox of [0, -W, W]) for (const oy of [0, -H]) { g.beginPath(); g.moveTo(x + ox, y + oy); g.lineTo(x + ox + dx, y + oy + l); g.stroke(); } } for (let j = 0; j < 4; j++) { g.fillStyle = 'rgba(40,30,10,.3)'; g.fillRect(0, j * 64 + 58, W, 6); g.fillStyle = 'rgba(255,250,230,.2)'; g.fillRect(0, j * 64 + 50, W, 6); } };
  const laast = (g, W, H, r) => { g.fillStyle = '#bbb6ac'; g.fillRect(0, 0, W, H); for (let j = 0; j < 8; j++) { let x = -r() * 20; while (x < W) { const w = 14 + r() * 16, v = 188 + r() * 66 | 0, y = j * 32, h = 30 + r() * 2; g.fillStyle = `rgb(${v},${v - 4},${v - 10})`; for (const q of [x, x + W]) g.fillRect(q, y, w - 2, h); x += w; } g.fillStyle = 'rgba(20,16,10,.38)'; g.fillRect(0, j * 32 + 28, W, 4); } };
  // left half: a small window of four panes; right half: a plank door with iron hinges
  const ava = (g, W, H, r) => { g.fillStyle = '#cfc6b4'; g.fillRect(0, 0, 128, H); g.fillStyle = '#f2ecdc'; g.fillRect(8, 16, 112, 224); g.fillStyle = '#2e3a40'; for (const x of [22, 70]) for (const y of [32, 134]) { g.fillRect(x, y, 36, 90); g.fillStyle = '#72878f'; g.fillRect(x + 4, y + 6, 9, 50); g.fillStyle = '#2e3a40'; } for (let x = 128; x < 256; x += 21) { const v = 190 + r() * 55 | 0; g.fillStyle = `rgb(${v},${v - 14},${v - 34})`; g.fillRect(x, 0, 21, H); g.fillStyle = 'rgba(20,12,4,.55)'; g.fillRect(x, 0, 3, H); g.fillStyle = 'rgba(40,24,10,.25)'; for (let k = 0; k < 4; k++) g.fillRect(x + 4 + r() * 14, r() * H, 1, 30 + r() * 50); } g.fillStyle = '#2b2620'; for (const y of [34, 196]) { g.fillRect(130, y, 96, 9); g.fillRect(132, y - 3, 8, 15); } g.fillRect(228, 118, 8, 30); g.fillStyle = '#6a5a44'; g.fillRect(128, 0, 3, H); g.fillRect(253, 0, 3, H); };
  const ava_oo = g => { g.fillStyle = '#fff'; for (const x of [22, 70]) for (const y of [32, 134]) g.fillRect(x, y, 36, 90); };

  const PALK = [0x9a8466, 0x8d7c68, 0xa68a68, 0x7e6c58, 0xb09a7a], PAAS = [0xcfc8b4, 0xbcb6a6, 0xd8d0ba], OLG = [0xc2aa74, 0xa8936a, 0x948a6e, 0x8a8a5c], LAAST = [0x8d857a, 0x767068, 0x9a8a72], PUU = [0x7a5a3c, 0x66503a, 0x8a3c2c, 0x5a6a4a];
  function maja(b, E) {
    const r = b.rnd, pick = l => l[r() * l.length | 0], id = +b.id || 0, st = b.s, far = E.kaugel;
    // the frame follows the longest wall, u along it
    let lw = b.edges[0]; for (const e of b.edges) if (e.len > lw.len) lw = e; const an = atan2(-(lw.z1 - lw.z0), lw.x1 - lw.x0), ca = cos(an), sa = sin(an), ox = b.obb.x, oz = b.obb.z, to = (x, z) => [(x - ox) * ca - (z - oz) * sa, (x - ox) * sa + (z - oz) * ca], P = (u, y, v) => [ox + u * ca + v * sa, y, oz - u * sa + v * ca], pts = b.pts.map(p => to(p[0], p[1]));
    // the outline cut along its corners, the biggest free rectangle first
    const jooned = k => { const l = pts.map(p => p[k]).sort((a, c) => a - c), q = [l[0]]; for (const x of l) if (x - q[q.length - 1] > .9) q.push(x); q[q.length - 1] = l[l.length - 1]; return q; }, U = jooned(0), V = jooned(1), inside = (u, v) => { let q = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [a, c] = pts[i], [d, e] = pts[j]; if (c > v != e > v && u < (d - a) * (v - c) / (e - c) + a) q = !q; } return q; };
    const G = []; for (let i = 0; i + 1 < U.length; i++) { G.push([]); for (let j = 0; j + 1 < V.length; j++) G[i].push(inside((U[i] + U[i + 1]) / 2, (V[j] + V[j + 1]) / 2)); }
    const R = []; for (let n = 0; n < 3; n++) { let best = null, ba = 5; for (let i = 0; i < G.length; i++) for (let j = 0; j < V.length - 1; j++) { let lim = V.length - 1; for (let k = i; k < G.length && G[k][j]; k++) { let l = j; while (l < lim && G[k][l]) l++; lim = l; const w = U[k + 1] - U[i], d = V[lim] - V[j]; if (lim > j && min(w, d) > 1.4 && w * d > ba) { ba = w * d; best = [i, k, j, lim]; } } } if (!best) break; const [i, k, j, l] = best; for (let p = i; p <= k; p++) for (let q = j; q < l; q++) G[p][q] = false; R.push({ u0: U[i], u1: U[k + 1], v0: V[j], v1: V[l] }); }
    if (!R.length) R.push({ u0: U[0], u1: U[U.length - 1], v0: V[0], v1: V[V.length - 1] });
    const M = R[0], hu0 = (M.u1 - M.u0) / 2, hv0 = (M.v1 - M.v0) / 2, cu = (M.u0 + M.u1) / 2, cv = (M.v0 + M.v1) / 2, swap = hv0 > hu0, hw = min(hu0, hv0), H = b.h;
    // what kind of house
    const rehi = st == 'rehi', saun = st == 'saun', suits = saun && id * 7919 % 100 < 28, q = id * 13 % 10, kelder = st == 'palk' && b.k == 'kuur' && q < 2 && hw < 4, ait = st == 'palk' && !kelder && (q < 8 || b.f > 1);
    const eh = rehi ? clamp(H * .46, 2.4, 2.8) : saun ? clamp(H * .55, 2.05, 2.4) : kelder ? 1.55 : clamp(H * .6, 2.1, max(2.6, b.f * 2.2));
    const rise = w => rehi ? clamp(w * .85, 2, 5.2) : clamp(H - eh, w * .45, w * (kelder ? .7 : .85));
    const kivi = rehi && r() < .28 || kelder, wl = kivi ? 'talu_paas' : 'talu_palk', col = kivi ? pick(PAAS) : suits ? pick([0x55483c, 0x4a4038]) : pick(PALK);
    const thatch = rehi ? r() < .7 : r() < .2, rl = kelder || thatch ? 'talu_katus' : 'talu_laast', rc = kelder ? pick([0x6f8a44, 0x7c8c50]) : thatch ? pick(OLG) : pick(LAAST), half = rehi;
    E.seinad(b, 0, eh, wl, { col, sokkel: 0x77706a });
    const korsten = !suits && (saun || rehi && r() < .45);
    if (far) { E.katus(b, { t: half ? 'kelp' : 'viil', h: rise(hw), y: eh, eave: .5, layer: rl, col: rc, gable: wl, gcol: col }); return; }
    // ---- the door decides where the porch is ----
    const d0 = b.doors[0], dq = d0 ? to(d0.x, d0.z) : [cu, M.v1]; let porch = null;
    if (saun || ait) { const du = dq[0] - cu, dv = dq[1] - cv; porch = abs(du) / hu0 > abs(dv) / hv0 ? { ax: 0, s: du > 0 ? 1 : -1 } : { ax: 1, s: dv > 0 ? 1 : -1 }; }
    // ---- roofs ----
    R.forEach((q, n) => {
      const along = q.u1 - q.u0 >= q.v1 - q.v0, L = (along ? q.u1 - q.u0 : q.v1 - q.v0) / 2, W = (along ? q.v1 - q.v0 : q.u1 - q.u0) / 2, mu = (q.u0 + q.u1) / 2, mv = (q.v0 + q.v1) / 2;
      // p: along the ridge, y, across
      const Q = along ? (a, y, c) => P(mu + a, y, mv + c) : (a, y, c) => P(mu + c, y, mv - a), Rr = n ? min(rise(W), rise(hw) * .8) : rise(W), k = Rr / W, main = !n;
      const o = main ? (rehi ? .6 : .45) : .25, ge = main ? (rehi ? .45 : .35) : .15, ex = [o, o], gx = [ge, ge], th = thatch ? .22 : .1;
      if (main && porch) { const onSide = porch.ax == (along ? 1 : 0), s = !along && porch.ax == 1 ? -porch.s : porch.s; if (onSide) ex[s > 0 ? 0 : 1] = min(1.1, max(o, (eh - 1.75) / k)); else gx[s > 0 ? 0 : 1] = 1.1; }
      const hh = half && main ? Rr * .52 : Rr, vk = W * (1 - hh / Rr), cut = half && main ? min(L * .5, (Rr - hh) * 1.1) : 0;
      const uv = (a, s) => [a / (thatch ? 2.4 : 1.6), s / (thatch ? 2.4 : 1.6)], roof = { layer: rl, col: rc }, serv = { layer: rl, col: new E.T.Color(rc).multiplyScalar(.62).getHex() }, under = { layer: 'talu_palk', col: 0x5a4c3c };
      for (const s of [1, -1]) { // s = 1: the side towards +across
        const i = s > 0 ? 0 : 1, e = ex[i], g0 = gx[s > 0 ? 1 : 0], g1 = gx[s > 0 ? 0 : 1], ye = eh - e * k, p = (a, y, c) => Q(a * s, y + th, c * s), a0 = -L - g0, a1 = L + g1, sl = hypot(W + e - vk, hh - ye + eh);
        E.nelik(p(a0, ye, W + e), p(a1, ye, W + e), p(a1, eh + hh, vk), p(a0, eh + hh, vk), { ...roof, uv: [uv(a0, 0), uv(a1, 0), uv(a1, sl), uv(a0, sl)] });
        if (cut) { const s2 = sl + hypot(vk, Rr - hh); E.nelik(p(a0, eh + hh, vk), p(a1, eh + hh, vk), p(L - cut, eh + Rr, 0), p(-L + cut, eh + Rr, 0), { ...roof, uv: [uv(a0, sl), uv(a1, sl), uv(L - cut, s2), uv(-L + cut, s2)] }); }
        E.nelik(p(a0, ye - th, W + e), p(a1, ye - th, W + e), p(a1, ye, W + e), p(a0, ye, W + e), serv);
        if (e > .3) E.nelik(p(a1, ye - th, W + e), p(a0, ye - th, W + e), p(-L, eh - th, W), p(L, eh - th, W), under);
        for (const w of [1, -1]) { const a = w > 0 ? a1 : a0, A = p(a, ye - th, W + e), B = p(a, eh + hh - th, vk), C = p(a, eh + hh, vk), D = p(a, ye, W + e); w > 0 ? E.nelik(A, B, C, D, serv) : E.nelik(B, A, D, C, serv); }
      }
      for (const w of [1, -1]) { // the gable ends
        const p = (a, y, t) => Q(a * w, y, -t * w), l = wl, gu = (t, y) => [t / 2.4, y / (kivi ? 1.8 : 2.4)], go = { layer: l, col: n ? col : new E.T.Color(col).multiplyScalar(.9).getHex() };
        if (vk > .05) E.nelik(p(L, eh, -W), p(L, eh, W), p(L, eh + hh, vk), p(L, eh + hh, -vk), { ...go, uv: [gu(-W, 0), gu(W, 0), gu(vk, hh), gu(-vk, hh)] }); else E.kolm(p(L, eh, -W), p(L, eh, W), p(L, eh + Rr, 0), { ...go, uv: [gu(-W, 0), gu(W, 0), gu(0, Rr)] });
        if (cut) { const g = gx[w > 0 ? 0 : 1]; E.kolm(p(L + g, eh + hh + th, -vk), p(L + g, eh + hh + th, vk), p(L - cut, eh + Rr + th, 0), { ...roof, uv: [uv(-vk, 0), uv(vk, 0), uv(0, hypot(cut + g, Rr - hh))] }); }
      }
      if (main && thatch && !kelder) { const n2 = clamp((L - cut) * 2 / 1.6 | 0, 2, 7), y = eh + Rr + th; for (let i = 0; i < n2; i++) { const a = (i + .5) / n2 * 2 * (L - cut) - (L - cut); for (const s of [1, -1]) { const p = (da, yy, c) => Q((a + da) * s, yy, c * s); E.nelik(p(-.06, y - .55 * k + .06, .55), p(.06, y - .55 * k + .06, .55), p(.06, y + .28 * k + .12, -.28), p(-.06, y + .28 * k + .12, -.28), { col: 0x5c5044 }); } } }
      // posts under a deep porch
      if (main && porch) { const onSide = porch.ax == (along ? 1 : 0), s = !along && porch.ax == 1 ? -porch.s : porch.s, i = s > 0 ? 0 : 1; for (const t of [-1, 1]) { const p = onSide ? Q(t * (L - .15), 0, s * (W + ex[i] - .12)) : Q(s * (L + gx[i] - .15), 0, t * (W - .15)), top = onSide ? eh - (ex[i] - .12) * k : eh; if (onSide ? ex[i] > .6 : gx[i] > .6) E.kast(p[0], 0, p[2], .14, top, .14, an, { layer: 'talu_palk', col: 0x7a6650 }); } }
      if (main && korsten) { const a = L * (rehi ? .45 : .5) * (id % 2 ? 1 : -1), c = W * .22, p = Q(a, 0, c), y0 = eh + Rr * .5, top = eh + Rr + .55; E.kast(p[0], y0, p[2], .5, top - y0, .5, an, { layer: 'talu_paas', col: saun ? 0xa89484 : 0xcfc8b4 }); E.kast(p[0], top, p[2], .62, .1, .62, an, { col: 0x3a3632 }); }
    });
    // ---- crossed log ends on the corners ----
    if (!kivi) { const c = new E.T.Color(col).multiplyScalar(.78).getHex(); for (const [x, z] of b.pts.slice(0, b.pts.length > 4 ? 6 : 4)) E.kast(x, .06, z, .3, eh - .12, .3, an, { layer: 'talu_palk', col: c }); }
    // ---- doors, gates and windows ----
    const dc = pick(PUU), ukseH = min(2.1, eh - .08);
    for (const d of b.doors) E.uks(d, { w: kelder ? .9 : 1, h: ukseH, col: dc, raam: 0x6e5c46, aste: 0 });
    const cell = (x0, w) => { const i = r() * 40 | 0, j = r() * 40 | 0; return [[i + x0, j], [i + x0 + w, j], [i + x0 + w, j + 1], [i + x0, j + 1]]; };
    // a quad on an outline wall, t metres along it
    const seinal = (e, t, w, y, h, o, off) => { const ux = (e.x1 - e.x0) / e.len, uz = (e.z1 - e.z0) / e.len, p = (q, yy) => [e.x0 + ux * q + e.nx * off, yy, e.z0 + uz * q + e.nz * off]; E.nelik(p(t + w / 2, y), p(t - w / 2, y), p(t - w / 2, y + h), p(t + w / 2, y + h), o); };
    const vaba = (e, t, w) => !b.doors.some(d => { const ux = (e.x1 - e.x0) / e.len, uz = (e.z1 - e.z0) / e.len, q = (d.x - e.x0) * ux + (d.z - e.z0) * uz; return abs((d.x - e.x0) * e.nx + (d.z - e.z0) * e.nz) < 1 && abs(q - t) < w / 2 + .8; });
    const aken = (e, t, y, w, h) => { if (t < w / 2 + .3 || t > e.len - w / 2 - .3 || !vaba(e, t, w)) return false; seinal(e, t, w, y, h, { layer: 'talu_ava', uv: cell(0, .5), col: 0xffffff }, .05); return true; };
    const pikad = b.edges.filter(e => !e.shared && e.len > 2.5).sort((a, c) => c.len - a.len);
    if (rehi) {
      const gs = id % 2 ? 1 : -1, gw = min(3.1, hu0 * .5), gh = min(2.35, eh - .15); let n = 0, w = 0;
      for (const e of pikad) { const a = to(e.x0, e.z0), c = to(e.x1, e.z1); if (abs(c[1] - a[1]) > abs(c[0] - a[0]) * .4) continue; const tU = u => (u - a[0]) / (c[0] - a[0]) * e.len;
        if (n < 2) { const t = tU(cu + gs * hu0 * .3); if (t > gw / 2 + .2 && t < e.len - gw / 2 - .2 && vaba(e, t, gw)) { for (const s of [-1, 1]) seinal(e, t + s * gw / 4, gw / 2 - .04, .02, gh, { layer: 'talu_ava', uv: cell(.5, .5), col: dc }, .06); seinal(e, t, gw + .36, gh + .02, .2, { col: 0x4a3c2e }, .07); n++; } }
        for (let k = 0; k < 4 && w < 7; k++) if (aken(e, tU(cu - gs * (hu0 * .12 + k * 2.3)), .95, .8, .75)) w++; }
      if (!w) for (const e of pikad) { if (aken(e, e.len * .25, .95, .8, .75) | aken(e, e.len * .75, .95, .8, .75)) break; }
    } else if (saun) {
      let n = 0; for (const e of pikad) if (n < 2 && aken(e, e.len * (n ? .7 : .28), 1.05, .55, .5)) n++;
      if (suits && d0) { const s = sin(d0.a), c = cos(d0.a), p = (u, y) => [d0.x + u * c + s * .12, y, d0.z - u * s + c * .12]; E.nelik(p(-.55, ukseH + .1), p(.55, ukseH + .1), p(.3, eh - .02), p(-.3, eh - .02), { col: 0x14100e }); }
      // the woodpile against a wall
      const e = pikad.find(e => vaba(e, e.len / 2, 2.6)); if (e && e.len > 3.5) { const x = (e.x0 + e.x1) / 2 + e.nx * .22, z = (e.z0 + e.z1) / 2 + e.nz * .22; E.kast(x, 0, z, min(2.4, e.len - 1.4), .95, .34, atan2(e.nx, e.nz), { layer: 'talu_paas', col: 0xb08a5c }); }
    } else if (ait) { const e = pikad.find(e => d0 && e.nx * sin(d0.a) + e.nz * cos(d0.a) > .8); if (e) aken(e, e.len * .2, 1.2, .4, .4); if (b.f > 1) for (const e of pikad.slice(0, 2)) for (const t of [.3, .7]) aken(e, e.len * t, 2.5, .55, .5); }
    else if (!kelder) for (const e of pikad.slice(0, 2)) seinal(e, e.len / 2, min(1.4, e.len * .3), eh - .75, .42, { col: 0x221c16 }, .05);
  }
  Fassaad({ s: ['rehi', 'palk', 'saun'], kihid: { talu_palk: { w: 2.4, h: 2.4, joon: palk }, talu_paas: { w: 2.4, h: 1.8, joon: paas }, talu_katus: { w: 2.4, h: 2.4, joon: olg }, talu_laast: { w: 1.6, h: 1.6, joon: laast }, talu_ava: { w: 2, h: 1.2, joon: ava, oo: ava_oo } }, maja });
}
