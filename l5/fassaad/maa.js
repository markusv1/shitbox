// Level 5, outsides of the collective farm and the village centre: 'laut' (byres, machine sheds, grain dryers), 'silo' (round towers, elevators), 'alevi' (small blocks of flats)
{
  const { min, max, round, floor, ceil, hypot, abs, cos, sin, PI } = Math;
  const R = (g, c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
  const hall = v => `rgb(${v},${v - 3},${v - 8})`;
  // silicate brick: 12 courses on 256 px, joints darker
  function tellised(g, rnd, W, H) { R(g, '#edeae2', 0, 0, W, H); const rh = H / 24, bw = W / 8; for (let j = 0; j < 24; j++) for (let i = -1; i < 8; i++) { const x = i * bw + (j % 2) * bw / 2; R(g, hall(222 + rnd() * 30 | 0), x + 1, j * rh + 1, bw - 2, rh - 2); } for (let k = 0; k < 7; k++) R(g, `rgba(90,80,60,${.04 + rnd() * .06})`, rnd() * W, rnd() * H, 6 + rnd() * 30, 14 + rnd() * 60); }
  function aken(g, x, y, w, h, n, rnd) { R(g, '#c9c4b8', x - 5, y - 5, w + 10, h + 12); R(g, '#35403f', x, y, w, h); for (let i = 0; i < n; i++) { const q = rnd(); R(g, q < .15 ? '#14100c' : q < .3 ? '#8f9a92' : '#56676b', x + i * w / n + 2, y + 2, w / n - 4, h - 4); R(g, 'rgba(235,240,235,.35)', x + i * w / n + 3, y + 3, w / n / 4, h - 6); } R(g, '#a8a396', x - 6, y + h + 5, w + 12, 4); }
  const mask = (g, W, H, l) => { R(g, '#000', 0, 0, W, H); for (const [x, y, w, h] of l) R(g, '#fff', x, y, w, h); };
  const kihid = {
    // one bay of a byre wall: brick with a piece of the ribbon of small windows high up
    maa_laut: { w: 3, h: 3.2, joon(g, W, H, rnd) { tellised(g, rnd, W, H); aken(g, 40, 58, 176, 44, 4, rnd); R(g, 'rgba(80,60,40,.18)', 0, H - 26, W, 26); }, oo(g, W, H) { mask(g, W, H, [[42, 60, 40, 40], [130, 60, 40, 40]]); } },
    // concrete panel of a machine shed: joints at the edges, window band with thin posts
    maa_paneel: { w: 6, h: 3.6, joon(g, W, H, rnd) { R(g, '#dedbd2', 0, 0, W, H); for (let i = 0; i < 1400; i++) R(g, `rgba(${rnd() < .5 ? '40,35,28' : '255,255,250'},${rnd() * .13})`, rnd() * W, rnd() * H, 2, 2); aken(g, 14, 44, 228, 46, 8, rnd); R(g, '#7d796f', 0, 0, 3, H); R(g, '#f4f2ea', 3, 0, 2, H); R(g, '#8a857a', 0, 118, W, 3); R(g, '#f4f2ea', 0, 121, W, 2); for (let i = 0; i < 4; i++) R(g, 'rgba(120,70,30,.16)', 20 + rnd() * 210, 122, 3 + rnd() * 6, 30 + rnd() * 80); }, oo(g, W, H) { mask(g, W, H, [[72, 46, 24, 42], [130, 46, 24, 42]]); } },
    maa_alevi: { w: 3, h: 2.8, joon(g, W, H, rnd) { tellised(g, rnd, W, H); R(g, '#8d887c', 62, 52, 132, 138); R(g, '#f6f4ee', 68, 58, 120, 126); for (const [x, c] of [[76, '#3c4a52'], [132, '#46555c']]) { R(g, c, x, 66, 48, 110); R(g, 'rgba(210,225,235,.35)', x + 4, 70, 13, 70); } R(g, '#c98d72', 80, 66, 16, 100); R(g, '#d8d2c0', 136, 66, 40, 34); R(g, '#f6f4ee', 132, 100, 48, 5); R(g, '#4f7a3c', 146, 160, 20, 16); R(g, '#b0aa9c', 58, 188, 140, 8); R(g, 'rgba(60,45,30,.2)', 58, 196, 140, 12); R(g, 'rgba(90,80,60,.25)', 0, H - 4, W, 4); }, oo(g, W, H) { mask(g, W, H, [[76, 66, 48, 110], [132, 66, 48, 110]]); } },
    maa_sein: { w: 3, h: 3, joon(g, W, H, rnd) { tellised(g, rnd, W, H); } },
    // corrugated eternit: waves up the slope, sheet laps across, moss
    maa_eterniit: { w: 2.2, h: 2.2, joon(g, W, H, rnd) { R(g, '#d8d6cf', 0, 0, W, H); for (let i = 0; i < 12; i++) { const x = i * W / 12; R(g, '#f3f1ea', x, 0, 8, H); R(g, '#aaa79e', x + 13, 0, 6, H); } for (const y of [2, 130]) { R(g, '#77746b', 0, y, W, 4); R(g, '#f6f4ee', 0, y + 4, W, 2); } for (let i = 0; i < 70; i++) { R(g, ['rgba(88,108,52,.35)', 'rgba(60,55,45,.22)', 'rgba(170,150,60,.25)'][i % 3], rnd() * W, rnd() * H, 4 + rnd() * 16, 3 + rnd() * 10); } } }
  };

  const tume = c => ((c >> 16 & 255) * .62 << 16) | ((c >> 8 & 255) * .62 << 8) | ((c & 255) * .62 | 0);
  const lyhike = b => e => e.len < b.obb.d * 1.25 && abs(e.nx * cos(b.obb.a) - e.nz * sin(b.obb.a)) > .8; // an end wall: looks along the long axis
  // a point in the frame of the house (u along, v across) and back
  const paik = o => { const c = cos(o.a), s = sin(o.a); return (u, v) => [o.x + u * c + v * s, o.z - u * s + v * c]; };
  // a flat gate on an end or a side wall, two wooden leaves with a brace
  function varav(E, e, at, w, h, col) {
    const tx = (e.x1 - e.x0) / e.len, tz = (e.z1 - e.z0) / e.len, p = (q, y, o) => [e.x0 + tx * q + e.nx * o, y, e.z0 + tz * q + e.nz * o];
    const ruut = (a, b, y0, y1, o, c) => E.nelik(p(b, y0, o), p(a, y0, o), p(a, y1, o), p(b, y1, o), { col: c });
    ruut(at - w / 2 - .12, at + w / 2 + .12, 0, h + .14, .03, 0x55524a); ruut(at - w / 2, at - .04, 0, h, .06, col); ruut(at + .04, at + w / 2, 0, h, .06, col);
    for (const y of [h * .18, h * .78]) ruut(at - w / 2, at + w / 2, y, y + .12, .08, tume(col));
  }

  function laut(b, E) {
    const r = b.rnd, nimi = String(b.name || '').toLowerCase(), o = b.obb, P = paik(o);
    const liik = /kuivati/.test(nimi) || b.h > 9.5 && o.w * o.d < 900 ? 'kuivati' : /laut|sigala|farm/.test(nimi) ? 'laut' : /kuur|hoidla|töökoda|garaa/.test(nimi) || b.k == 'ladu' || b.k == 'garaaz' || r() < .3 ? 'masin' : 'laut';
    const rh = max(.6, min(o.d * .19, b.h * .38, 3)), eh = max(2.2, b.h - rh);
    const col = liik == 'masin' ? E.pick([0xd8d5cc, 0xc9c6bc, 0xbfc2bd]) : E.pick([0xf1efe8, 0xe8e6de, 0xf1efe8, 0xd6c3a2, 0xb9765a]);
    const layer = liik == 'masin' || r() < .2 ? 'maa_paneel' : 'maa_laut', ots = lyhike(b), katus = E.pick([0x9b9a94, 0x8b8a84, 0xa8a49a, 0x8d5a4a, 0x7f8a80]);
    E.seinad(b, 0, eh, layer, { col, floors: max(1, round(eh / 3.4)) });
    E.katus(b, { t: 'viil', h: rh, y: eh, eave: .3, layer: 'maa_eterniit', col: katus, gable: 'maa_sein', gcol: liik == 'masin' ? col : E.pick([col, col, 0x8c7a62, 0xb9765a]) });
    if (E.kaugel) return;
    const puit = E.pick([0x6e5138, 0x4f6a48, 0x7a3f32, 0x5a6a78]), pikad = b.edges.filter(e => !e.shared && e.len > 3);
    const otsad = pikad.filter(ots).sort((a, c) => c.len - a.len).slice(0, 2);
    for (const e of otsad) if (e.len > 4.5) varav(E, e, e.len / 2, min(e.len - 1.2, liik == 'masin' ? 4.8 : 3), min(eh - .25, liik == 'masin' ? 4.2 : 2.7), puit);
    if (liik == 'masin') { const e = pikad.filter(e => !ots(e)).sort((a, c) => (c.street - a.street) || c.len - a.len)[0]; if (e && e.len > 8) for (let i = 0, n = min(4, floor(e.len / 7)); i < n; i++) varav(E, e, (i + .5) * e.len / n, 4, min(eh - .25, 3.8), puit); }
    else for (let i = 0, n = max(1, min(5, floor(o.w / 11))); i < n; i++) { const [x, z] = P((i - (n - 1) / 2) * o.w / (n + .4), 0); E.kast(x, b.h - .25, z, .9, .75, .9, o.a, { col: 0x9a968a }); E.kast(x, b.h + .5, z, 1.15, .14, 1.15, o.a, { col: 0x5e5a52 }); }
    if (liik == 'kuivati') { // the drying tower beside the ridge, a duct and a chimney
      const [x, z] = P(o.w * .22, 0), h = max(b.h + 3.5, 10), a = min(4.5, o.d * .5); E.kast(x, 0, z, a, h, a, o.a, { layer: 'maa_sein', col: 0xbdb8aa }); E.katus(b, { t: 'lame', y: h + .02, col: 0x6a6660, pts: [P(o.w * .22 - a / 2, -a / 2), P(o.w * .22 + a / 2, -a / 2), P(o.w * .22 + a / 2, a / 2), P(o.w * .22 - a / 2, a / 2)] });
      const [u, v] = P(o.w * .22 - a * .9, 0); E.toru(u, b.h - .4, v, .55, .55, 3, 6, { col: 0x8f9498 }); E.toru(u, b.h + 2.6, v, .8, .1, .5, 6, { col: 0x6a6e72 }); E.kast(x, h, z, .7, 1.4, .7, o.a, { col: 0x8a4a3a }); }
    for (const d of b.doors) E.uks(d, { w: 1.2, h: min(2.2, eh - .15), col: puit, raam: 0xb0aa9a });
  }

  function silo(b, E) {
    const o = b.obb, P = paik(o), r = b.rnd, y0 = min(0, b.all || 0);
    let A = 0; for (let i = 0; i < b.pts.length; i++) { const p = b.pts[i], q = b.pts[(i + 1) % b.pts.length]; A += p[0] * q[1] - q[0] * p[1]; }
    const taide = abs(A / 2) / (o.w * o.d), ymar = o.w < o.d * 1.25 && b.pts.length >= 7 && taide < .9;
    const metall = r() < .45, col = metall ? E.pick([0xc3c9cc, 0xaab4b8, 0xb9c0b4]) : E.pick([0xbab5a8, 0xcbc6b8, 0xd8d4ca, 0xaaa69c]);
    // one round bin with hoops and a cone of a roof
    const torn = (x, z, rad, H, n, voru = 4) => {
      const kh = min(rad * .45, H * .14), kere = H - kh;
      E.toru(x, y0, z, rad, rad, kere - y0, n, { layer: metall ? null : 'maa_sein', col });
      if (!E.kaugel) for (let k = 1, m = min(voru, floor(kere / 3.2)); k <= m; k++) E.toru(x, k * kere / (m + 1), z, rad + .06, rad + .06, .16, n, { col: tume(col) });
      E.toru(x, kere, z, rad + .18, 0, kh, n, { col: metall ? 0x8f989c : 0x77736a });
    };
    const redel = (x, z, H) => { if (E.kaugel) return; for (const s of [-.25, .25]) E.kast(x + s * cos(o.a), 0, z - s * sin(o.a), .06, H, .06, o.a, { col: 0x5a5650 }); for (let y = .6; y < H; y += 1.6) E.kast(x, y, z, .52, .05, .04, o.a, { col: 0x5a5650 }); };
    if (ymar) {
      const rad = (o.w + o.d) / 4; torn(o.x, o.z, rad, b.h, 14); const [x, z] = P(0, rad + .12); redel(x, z, min(b.h * .86, 14));
      E.kast(o.x, b.h - .3, o.z, .8, .7, .8, o.a, { col: 0x6a6660 });
    } else if (o.w > o.d * 1.6) { // an elevator: a row of bins, a gallery over them and the lift house at one end
      const tw = min(o.w * .24, max(4, o.d * .8)), L = o.w - tw, n = max(1, min(6, round(L / o.d))), rad = min(o.d / 2, L / n / 2), H = b.h * .76;
      for (let i = 0; i < n; i++) { const [x, z] = P(-o.w / 2 + (i + .5) * L / n, 0); torn(x, z, rad, H, 8, 2); }
      const [gx, gz] = P(-tw / 2, 0); E.kast(gx, H - .2, gz, L, min(2.2, b.h * .1), min(2.6, o.d * .45), o.a, { layer: 'maa_sein', col: 0x9a978e, all: 1 });
      const [tx, tz] = P(o.w / 2 - tw / 2, 0), d = o.d * .85; E.kast(tx, y0, tz, tw, b.h - y0, d, o.a, { layer: 'maa_paneel', col: 0xc4c0b4 });
      E.kast(tx, b.h, tz, tw + .5, .3, d + .5, o.a, { col: 0x55524c, all: 1 }); E.toru(tx, b.h + .3, tz, .12, .12, 2.2, 5, { col: 0x444444 });
    } else { // a square tower: blank walls, the head house on top, a pipe down the side
      const H = b.h - min(3, b.h * .16), mees = E.pick([0xc4c0b4, 0xe4e1d8, 0xb9765a]);
      E.seinad(b, 0, H, 'maa_sein', { col: mees, floors: max(1, round(H / 3)) }); E.katus(b, { t: 'lame', y: H, col: 0x6a6660, eave: .25 });
      E.kast(o.x, H, o.z, o.w * .55, b.h - H - .3, o.d * .55, o.a, { layer: 'maa_laut', col: mees }); E.kast(o.x, b.h - .3, o.z, o.w * .55 + .4, .3, o.d * .55 + .4, o.a, { col: 0x55524c, all: 1 });
      const [x, z] = P(o.w * .2, o.d / 2 + .25); E.toru(x, 0, z, .2, .2, H + .8, 6, { col: 0x7a8286 }); redel(...P(-o.w * .2, o.d / 2 + .08), H);
    }
    for (const d of b.doors) E.uks(d, { w: 1.1, h: 2.1, col: 0x5a626a, raam: 0x8a857a });
  }

  function alevi(b, E) {
    const r = b.rnd, o = b.obb, P = paik(o), f = max(1, b.f || 2), tellis = r();
    const col = tellis < .5 ? E.pick([0xf0eee6, 0xe6e2d6, 0xdcd6c6]) : tellis < .65 ? 0xbd7258 : E.pick([0xead7a0, 0xd9b39c, 0xbfcbb0, 0xc6d0d6, 0xe4c9a0]);
    const rh = r() < .2 ? 0 : max(1, min(o.d * .2, b.h * .26, 2.6)), eh = rh ? b.h - rh : b.h - .35, ots = lyhike(b), pime = r() < .5;
    const tyhi = e => pime && !e.shared && ots(e); // blank end walls
    E.seinad(b, 0, eh, 'maa_alevi', e => tyhi(e) ? null : { col, floors: max(1, min(f, round(eh / 2.4))) });
    for (const e of b.edges) if (tyhi(e)) E.sein(e, 0, eh, 'maa_sein', { col });
    if (rh) E.katus(b, { t: r() < .7 ? 'viil' : 'kelp', h: rh, y: eh, eave: .35, layer: 'maa_eterniit', col: E.pick([0x97968f, 0x85847e, 0x9a5a48, 0x6f7a70]), gable: 'maa_sein', gcol: col });
    else { E.katus(b, { t: 'lame', y: eh, col: 0x55524e }); E.seinad(b, eh, b.h, null, { col: 0x8f8a80 }); }
    if (E.kaugel) return;
    for (let i = 0, n = max(1, min(3, floor(o.w / 12))); i < n; i++) { const [x, z] = P((i - (n - 1) / 2) * o.w / n, o.d * .12); E.kast(x, eh - .1, z, .6, b.h - eh + .75, .6, o.a, { col: 0xa8685a }); E.kast(x, b.h + .65, z, .75, .1, .75, o.a, { col: 0x4a4642 }); }
    // balconies on the longest side away from the doors: a slab and a painted board
    const tagus = b.edges.filter(e => !e.shared && !ots(e) && e.len > 8 && !b.doors.some(d => abs((d.x - e.x0) * e.nx + (d.z - e.z0) * e.nz) < .6)).sort((a, c) => c.len - a.len)[0];
    if (tagus && f > 1) { const e = tagus, bays = max(1, round(e.len / 3)), a = Math.atan2(e.nx, e.nz), plats = E.pick([0x7f9a8c, 0xc9b46a, 0x9a6a5a, 0xd8d4c8, 0x6a86a0]); let n = 0; for (let k = 1; k < f && n < 8; k++) for (let i = 1; i < bays && n < 8; i += 3, n++) { const q = (i + .5) / bays, x = e.x0 + (e.x1 - e.x0) * q + e.nx * .45, z = e.z0 + (e.z1 - e.z0) * q + e.nz * .45, y = k * eh / f + .05; E.kast(x, y, z, 2.3, .95, .85, a, { col: k + i & 1 ? plats : 0xd8d4c8, all: 1 }); } }
    for (const d of b.doors) { E.uks(d, { w: 1.3, h: 2.15, col: E.pick([0x6e4a30, 0x4a6a58, 0x8a3f32]) }); E.kast(d.x + sin(d.a) * .55, d.y + 2.45, d.z + cos(d.a) * .55, 2.1, .14, 1.1, d.a, { col: 0x8f8a80, all: 1 }); }
  }

  Fassaad({ s: ['laut', 'silo', 'alevi'], kihid, maja(b, E) { ({ laut, silo, alevi })[b.s](b, E); } });
}
