// The big houses of the countryside: manor main house (plaster, tall windows, portico), manor outbuildings (fieldstone, red brick arches), culture house (50s columns or 60s ribbon glass)
{
  const { min, max, round, floor, hypot, atan2 } = Math, cl = (v, a, b) => max(a, min(b, v)), VALGE = 0xf4f1e8;
  // ---- layers
  const rect = (g, c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, tera = (g, W, H, r, n, a) => { for (let i = 0; i < n; i++) rect(g, `rgba(${r() < .5 ? '0,0,0' : '255,255,255'},${r() * a})`, r() * W, r() * H, 1 + r() * 3, 1 + r() * 2); };
  const klaas = (g, x, y, w, h) => { const q = g.createLinearGradient(0, y, 0, y + h); q.addColorStop(0, '#8097a8'); q.addColorStop(.4, '#48555f'); q.addColorStop(1, '#28303a'); g.fillStyle = q; g.fillRect(x, y, w, h); };
  const munad = (g, W, H, r) => { rect(g, '#8d877c', 0, 0, W, H); const C = ['#a9a296', '#b7aa98', '#9a958c', '#b08f7e', '#c2bcae', '#8f9092', '#a89478']; for (let y = 0; y < H;) { let h = 26 + r() * 16 | 0; if (H - y - h < 24) h = H - y; const o = r() * W; for (let x = 0; x < W;) { let w = 28 + r() * 34 | 0; if (W - x - w < 24) w = W - x; const c = C[r() * C.length | 0]; for (const k of [0, -W]) { g.fillStyle = c; g.beginPath(); g.ellipse(x + o + k + w / 2, y + h / 2, w / 2 - 1.5, h / 2 - 1.5, (r() - .5) * .12, 0, 7); g.fill(); g.fillRect(x + o + k + w * .18, y + h * .18, w * .64, h * .64); } x += w; } y += h; } tera(g, W, H, r, 500, .18); };
  const AK = [[86, 46, 39, 146], [131, 46, 39, 146]];
  const lamp = (g, W, H, l) => { rect(g, '#000', 0, 0, W, H); for (const [x, y, w, h] of l) rect(g, '#ddd', x, y, w, h); };
  const kaar = (g, c, x0, x1, y0, y1) => { const r = (x1 - x0) / 2; g.fillStyle = c; g.beginPath(); g.moveTo(x0, y1); g.lineTo(x0, y0 + r * .7); g.ellipse(x0 + r, y0 + r * .7, r, r * .7, 0, Math.PI, 0); g.lineTo(x1, y1); g.fill(); };
  const kihid = {
    // one bay, one floor: a tall white window in a moulded surround
    mois_aken: { w: 2.9, h: 4, joon(g, W, H, r) { rect(g, '#e4e4e4', 0, 0, W, H); tera(g, W, H, r, 500, .09); rect(g, '#fbfbf7', 74, 32, 108, 172); rect(g, 'rgba(0,0,0,.22)', 70, 30, 116, 3); rect(g, '#fff', 66, 18, 124, 12); rect(g, '#ffffff', 70, 204, 116, 9); rect(g, 'rgba(0,0,0,.25)', 72, 213, 112, 4); for (const q of AK) klaas(g, ...q); for (const y of [88, 140]) rect(g, '#fbfbf7', 84, y, 88, 5); rect(g, 'rgba(236,230,214,.35)', 86, 50, 10, 140); }, oo(g, W, H) { lamp(g, W, H, AK); } },
    mois_kivi: { w: 2.6, h: 2.6, joon: munad },
    // fieldstone with one window or gate under a red brick arch
    mois_kaar: { w: 3.2, h: 3.4, joon(g, W, H, r) { munad(g, W, H, r); kaar(g, '#a5523c', 62, 194, 52, 214); for (let i = 0; i <= 12; i++) { const a = Math.PI + i * Math.PI / 12; g.strokeStyle = '#d8c6ac'; g.lineWidth = 2; g.beginPath(); g.moveTo(128, 98); g.lineTo(128 + Math.cos(a) * 68, 98 + Math.sin(a) * 50); g.stroke(); } for (let y = 100; y < 214; y += 11) rect(g, '#d8c6ac', 62, y, 132, 2); kaar(g, '#e6dfce', 80, 176, 70, 206); kaar(g, '#2c333a', 87, 169, 77, 200); rect(g, '#e6dfce', 126, 76, 4, 126); rect(g, '#e6dfce', 86, 134, 84, 4); rect(g, '#a5523c', 72, 206, 112, 10); }, oo(g, W, H) { rect(g, '#000', 0, 0, W, H); kaar(g, '#ccc', 87, 169, 77, 200); } },
    // ribbon glass of the sixties
    mois_lint: { w: 2.4, h: 3.3, joon(g, W, H, r) { rect(g, '#e8e8e4', 0, 0, W, H); tera(g, W, H, r, 300, .08); rect(g, 'rgba(0,0,0,.3)', 0, 62, W, 6); klaas(g, 0, 68, W, 128); for (const x of [0, 84, 170, 251]) rect(g, '#d8d4c8', x, 68, 5, 128); rect(g, '#d8d4c8', 0, 110, W, 4); rect(g, '#fff', 0, 196, W, 10); rect(g, 'rgba(0,0,0,.2)', 0, 206, W, 4); }, oo(g, W, H) { lamp(g, W, H, [[6, 70, 76, 124], [90, 70, 78, 124], [176, 70, 74, 124]]); } }
  };
  // ---- geometry: t runs along an edge from its left end seen from outside, o outwards
  const at = (e, t, y, o = 0) => [e.x1 + (e.x0 - e.x1) / e.len * t + e.nx * o, y, e.z1 + (e.z0 - e.z1) / e.len * t + e.nz * o];
  const tahv = (E, e, t0, t1, y0, y1, o, q) => E.nelik(at(e, t0, y0, o), at(e, t1, y0, o), at(e, t1, y1, o), at(e, t0, y1, o), q);
  const kast = (E, e, t, y, o, w, h, d, q) => { const p = at(e, t, y, o); E.kast(p[0], p[1], p[2], w, h, d, atan2(e.nx, e.nz), q); };
  // the front: a long side with the door, at a street
  const front = b => { let best = null, v = -1; for (const e of b.edges) { if (e.shared || e.len < 2) continue; const d = b.doors[0], t = d ? ((d.x - e.x1) * (e.x0 - e.x1) + (d.z - e.z1) * (e.z0 - e.z1)) / e.len : 0, uks = d && Math.abs((d.x - e.x1) * e.nx + (d.z - e.z1) * e.nz) < 1.2 && t > 0 && t < e.len, q = e.len * (uks ? 1.8 : 1) * (e.street ? 1.4 : 1); if (q > v) { v = q; best = { e, t: uks ? t : e.len / 2 }; } } return best; };
  const sokkel = (E, b) => b.edges.forEach(e => { if (!e.shared && e.len > .4) { tahv(E, e, 0, e.len, 0, .55, .07, { layer: 'mois_kivi', col: 0xc8c4bc }); E.nelik(at(e, 0, .55, .07), at(e, e.len, .55, .07), at(e, e.len, .55), at(e, 0, .55), { col: 0x8a867e }); } });
  const vohe = (E, b, y0, y1, o, col) => b.edges.forEach(e => { if (!e.shared && e.len > (b.edges.length > 10 ? 2.5 : .4)) { tahv(E, e, -o, e.len + o, y0, y1, o, { col }); E.nelik(at(e, -o, y1, o), at(e, e.len + o, y1, o), at(e, e.len, y1), at(e, 0, y1), { col }); E.nelik(at(e, 0, y0), at(e, e.len, y0), at(e, e.len + o, y0, o), at(e, -o, y0, o), { col: 0xb8b4a8 }); } });
  // corner strips on both ends of the long sides
  const nurgad = (E, b, y0, y1, w, col, hammas) => b.edges.forEach(e => { if (e.shared || e.len < (b.edges.length > 6 ? 6 : 3)) return; for (const [a, s] of [[0, 1], [e.len, -1]]) if (hammas && !E.kaugel && b.edges.length <= 8) for (let y = y0, i = 0; y < y1 - .1; y += .6, i++) { const q = i % 2 ? w * .65 : w; tahv(E, e, min(a, a + s * q), max(a, a + s * q), y, min(y1, y + .52), .04, { col }); } else tahv(E, e, min(a, a + s * w), max(a, a + s * w), y0, y1, .06, { col }); });
  // columns with a beam and a gable over them, standing before the wall
  const portikus = (E, e, t, w, n, yb, top, kat, sein) => { const o = 1.25, H = top - .55; kast(E, e, t, -1.2, o * .55, w + .5, 1.2 + yb * .4, o * 1.25, { col: 0xb0aaa0 });
    for (let i = 0; i < n; i++) { const q = t - w / 2 + .25 + i * (w - .5) / (n - 1), p = at(e, q, yb * .4, o); E.toru(p[0], p[1], p[2], .24, .19, H - yb * .4, 7, { col: VALGE }); kast(E, e, q, H - .12, o, .54, .12, .54, { col: VALGE }); }
    kast(E, e, t, H, o * .55, w + .2, .55, o * 1.2, { col: VALGE, all: 1 }); const h = min(2.2, w * .2), a = t - w / 2 - .3, c = t + w / 2 + .3, f = o * 1.16, y = top; E.kolm(at(e, a + .3, y, f - .06), at(e, c - .3, y, f - .06), at(e, t, y + h - .12, f - .06), { col: sein });
    E.nelik(at(e, a, y, f + .15), at(e, t, y + h, f + .15), at(e, t, y + h, -1.4), at(e, a, y, -1.4), { col: kat }); E.nelik(at(e, t, y + h, f + .15), at(e, c, y, f + .15), at(e, c, y, -1.4), at(e, t, y + h, -1.4), { col: kat });
    for (const [p, q] of [[[a, y], [t, y + h]], [[t, y + h], [c, y]]]) E.nelik(at(e, p[0], p[1] - .2, f + .16), at(e, q[0], q[1] - .2, f + .16), at(e, q[0], q[1], f + .16), at(e, p[0], p[1], f + .16), { col: VALGE });
    if (!E.kaugel) { const m = at(e, t, y + h * .36, f); E.kast(m[0], m[1] - .18, m[2], .5, .42, .04, atan2(e.nx, e.nz), { col: 0x5a4a3a }); } };
  const korstnad = (E, b, y, n, col) => { if (E.kaugel) return; const q = b.obb, pikk = q.w >= q.d, L = max(q.w, q.d), c = Math.cos(q.a), s = Math.sin(q.a); for (let i = 0; i < n; i++) { const u = ((i + .5) / n - .5) * L * .66, x = q.x + (pikk ? u * c : u * s), z = q.z + (pikk ? -u * s : u * c); E.kast(x, y, z, .7, 1.5, .55, q.a, { col }); E.kast(x, y + 1.5, z, .86, .18, .7, q.a, { col: 0x3a3632 }); } };
  // the roof along the long side
  const pikkObb = o => o.w >= o.d ? o : { x: o.x, z: o.z, a: o.a + Math.PI / 2, w: o.d, d: o.w };

  function mois(b, E) {
    const r = b.rnd, pick = l => l[r() * l.length | 0], F = cl(b.f || 2, 1, 3), col = pick([0xe9c66e, 0xf0e2bc, 0xe2a98a, 0xd5dcc4, 0xead9ae, 0xf2ece0, 0xdcae64]), kat = pick([0x8f4434, 0x7a3a30, 0x4a6a54, 0x50555a, 0x9a4c34]), O = pikkObb(b.obb);
    const mans = r() < .4, rh = cl(O.d * (mans ? .28 : .24), 1.8, mans ? 4.5 : 4), yt = cl(b.h - rh, max(3.6, F * 3.1), F * 4.4), fh = (yt - .55) / F, Fr = front(b);
    b.edges.forEach(e => { if (e.len < .05) return; const bays = max(1, round((e.len - .8) / 2.9)), ots = (e.len - bays * min(e.len / bays, 3.3)) / 2; E.sein(e, 0, .55, null, { col: 0x8a867e }); if (e.shared || e.len < 2.2) return E.sein(e, .55, yt, null, { col });
      if (ots > .05) { E.sein(e, .55, yt, null, { col, to: ots }); E.sein(e, .55, yt, null, { col, from: e.len - ots }); } E.sein(e, .55, yt, 'mois_aken', { col, from: ots, to: e.len - ots, bays, floors: F }); });
    sokkel(E, b); nurgad(E, b, .55, yt - .35, .5, VALGE, r() < .6); if (F > 1 && !E.kaugel) vohe(E, b, .55 + fh - .1, .55 + fh + .1, .09, VALGE); vohe(E, b, yt - .35, yt, .22, VALGE);
    E.katus(b, { t: mans ? 'mansard' : 'kelp', h: rh, y: yt, eave: .45, col: kat, obb: O }); korstnad(E, b, yt + rh * .55, cl(floor(O.w / 8), 1, 4), 0xe6ded0);
    if (Fr && Fr.e.len >= 7) { const L = Fr.e.len, w = min(L * .5, L > 22 ? 10 : 7), t = cl(Fr.t, w / 2 + .4, L - w / 2 - .4); tahv(E, Fr.e, t - w / 2, t + w / 2, .55, yt - .35, .04, { col: 0xf6eeda }); if (!E.kaugel) for (let f = 1; f < F; f++) { const n = max(2, round(w / 2.6)), q = w / n; for (let i = 0; i < n; i++) tahv(E, Fr.e, t - w / 2 + i * q + q * .24, t - w / 2 + i * q + q * .76, .55 + f * fh + .5, .55 + f * fh + min(fh - .7, 2.5), .07, { col: 0x3c4a55 }); } portikus(E, Fr.e, t, w, w > 8 ? 6 : 4, .55, yt, kat, VALGE); }
    b.doors.forEach((d, i) => E.uks(d, { w: i ? 1.3 : 1.8, h: i ? 2.4 : min(3.1, fh - .2), col: 0x4a2c1c, raam: VALGE }));
  }
  function abi(b, E) {
    const r = b.rnd, pick = l => l[r() * l.length | 0], O = pikkObb(b.obb), F = b.h > 7.5 && b.f > 1 ? 2 : 1, rh = cl(O.d * .32, 1.4, 4.2), yt = cl(b.h - rh, F * 3, F * 4.2), col = pick([0xffffff, 0xf0e8dc, 0xe4e0d8]), kat = pick([0x8f4434, 0x7a3a30, 0x55585a, 0x9a4c34]), TEL = 0xa4513c, valge = r() < .25; // some are limewashed between the brick
    const w = valge ? null : 'mois_kivi', wc = valge ? 0xe8e4d8 : col;
    b.edges.forEach(e => { if (e.len < .05) return; const n = e.shared || e.len < 3 ? 0 : floor((e.len - .6) / 3.2), ots = (e.len - n * 3.2) / 2; if (!n) return E.sein(e, 0, yt, w, { col: wc }); E.sein(e, 0, yt, w, { col: wc, to: ots }); E.sein(e, 0, yt, w, { col: wc, from: e.len - ots }); E.sein(e, 0, min(yt, 3.4), 'mois_kaar', { col, from: ots, to: e.len - ots, bays: n, floors: 1 }); if (yt > 3.45) E.sein(e, 3.4, yt, w, { col: wc, from: ots, to: e.len - ots });
      if (F > 1 && !E.kaugel) for (let i = 0; i < n; i++) { const t = ots + 1.6 + i * 3.2; tahv(E, e, t - .55, t + .55, 4, yt - .65, .03, { col: TEL }); tahv(E, e, t - .35, t + .35, 4.15, yt - .8, .05, { col: 0x2c333a }); } });
    nurgad(E, b, 0, yt, .55, TEL, true); vohe(E, b, yt - .3, yt, .1, TEL);
    E.katus(b, { t: r() < .55 ? 'viil' : 'kelp', h: rh, y: yt, eave: .35, col: kat, gable: w || undefined, gcol: wc, obb: O });
    b.doors.forEach(d => E.uks(d, { w: 1.9, h: min(2.7, yt - .2), col: 0x5a3422, raam: TEL })); if (r() < .4) korstnad(E, b, yt + rh * .5, 1, TEL);
  }
  function kultuur(b, E) {
    const r = b.rnd, pick = l => l[r() * l.length | 0], O = pikkObb(b.obb), F = cl(b.f || 1, 1, 3), Fr = front(b), moodne = b.year ? b.year >= 1958 : b.id % 2 == 0, nimi = b.name || 'RAHVAMAJA';
    if (moodne) { const yt = cl(b.h - .4, F * 3.3, F * 4.6), fh = (yt - .4) / F, col = pick([0xf2eee2, 0xe4dccb, 0xd8d4c8]), ots = pick([0xb06a4e, 0x9a8a78, 0xd9c9a4, 0xa85a44]), L = Fr ? Fr.e.len : 0;
      b.edges.forEach(e => { if (e.len < .05) return; const pikk = !e.shared && e.len > max(5, O.d * .8) || Fr && e.i === Fr.e.i; E.sein(e, 0, .4, null, { col: 0x6a6862 }); if (pikk) E.sein(e, .4, yt, 'mois_lint', { col, bays: max(1, round(e.len / 2.4)), floors: F }); else E.sein(e, .4, yt, r() < .6 ? 'stalin_tellis' : null, { col: r() < .5 ? 0xd8b0a0 : ots }); });
      vohe(E, b, yt, yt + .35, .15, 0xd4d0c4); E.katus(b, { t: 'lame', y: yt + .3, eave: .15, col: 0x55524e });
      if (Fr) { const e = Fr.e, t = cl(Fr.t, min(3, L / 2), max(L - 3, L / 2)), w = min(L, 6); tahv(E, e, t - w / 2, t + w / 2, .1, min(3, fh), .05, { col: ots }); kast(E, e, t, min(3, fh), .9, w + .6, .25, 2.1, { col: 0xe8e4da, all: 1 }); if (!E.kaugel) for (const s of [-1, 1]) { const p = at(e, t + s * w * .46, 0, 1.75); E.toru(p[0], 0, p[2], .09, .09, min(3, fh), 6, { col: 0x8a8a88 }); }
        E.silt(e, nimi, { x: t - L / 2, y: min(3, fh) + .7, w: min(L - .4, 7), h: .7, bg: 0x8a3a2a, fg: 0xf6eeda, off: .25 }); }
    } else { const rh = cl(O.d * .2, 1.6, 3.5), yt = cl(b.h - rh, F * 3.5, F * 4.4), col = pick([0xe9c66e, 0xf0e2bc, 0xe2b08a, 0xd5dcc4]), kat = pick([0x8f4434, 0x55585a, 0x7a3a30]);
      b.edges.forEach(e => { if (e.len < .05) return; E.sein(e, 0, .55, null, { col: 0x8a867e }); if (e.shared || e.len < 2.2) return E.sein(e, .55, yt, null, { col }); E.sein(e, .55, yt, 'mois_aken', { col, bays: max(1, round(e.len / 2.9)), floors: F }); });
      sokkel(E, b); nurgad(E, b, .55, yt - .3, .45, VALGE); vohe(E, b, yt - .35, yt, .2, VALGE); E.katus(b, { t: 'kelp', h: rh, y: yt, eave: .4, col: kat, obb: O });
      if (Fr) { const e = Fr.e, L = e.len, w = min(L - .4, 9), t = cl(Fr.t, w / 2 + .2, L - w / 2 - .2); if (w > 4) { tahv(E, e, t - w / 2, t + w / 2, .55, yt - .35, .04, { col: 0xf6eeda }); if (!E.kaugel) for (const s of [-1, 0, 1]) tahv(E, e, t + s * w / 3.4 - .55, t + s * w / 3.4 + .55, 3.4, yt - .9, .07, { col: 0x3c4a55 }); portikus(E, e, t, w, w > 7 ? 6 : 4, .55, yt, kat, 0xf6eeda); } E.silt(e, nimi, { x: t - L / 2, y: yt - .28, w: min(L - .4, max(3, w - .6)), h: .42, bg: 0xf4f1e8, fg: 0x7a2a22, off: 1.45 }); } }
    b.doors.forEach((d, i) => E.uks(d, { w: i ? 1.3 : 2.2, h: 2.6, col: 0x5a3422, raam: 0xe8e2d2, off: .09 }));
  }
  Fassaad({ s: ['mois', 'moisa_abi', 'kultuurimaja'], kihid, maja(b, E) { return (b.s == 'mois' ? mois : b.s == 'moisa_abi' ? abi : kultuur)(b, E); } });
}
