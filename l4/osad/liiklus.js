// The traffic of the city: a graph of lanes made from the streets of the loaded tiles (G.varu.teed gives it to others), up to 24 cars that keep to it, parked cars by the kerb and in car parks.
Osa(G => {
  const { T, W, P, clamp, rnd, pick, wrap } = G, PI = Math.PI, EI = [], tykid = new Map(), solmed = new Map(), tk = (i, j) => i * 4096 + j, tykk = (x, z) => tykid.get(tk(Math.floor(x / 256), Math.floor(z / 256))); let eN = 1;

  // ---------- streets into edges, their ends into nodes. An edge: pts x[], z[], length so far s[], L, class c, width w, A and B, yks 1 or -1 when it runs one way only
  const vota = (x, z) => { const k = Math.round(x * 10 + 2e6) * 8e6 + Math.round(z * 10 + 2e6); let n = solmed.get(k); if (!n) solmed.set(k, n = { k, x, z, e: [] }); return n; };
  function loeTeed(t) {
    const q = { t, e: [], vork: new W.Vork(24), roopad: new W.Vork(16), yle: [], peat: [], seis: [], pesad: [], must: true, valmis: false }; tykid.set(tk(t.i, t.j), q);
    for (const r of t.r) {
      if (r.c > 2) { if ((r.c == 5 || r.c == 6) && !r.lvl) for (let i = 1; i < r.pts.length; i++) { const [a, b] = r.pts[i - 1], [c, d] = r.pts[i], g = { x0: a + t.x, z0: b + t.z, x1: c + t.x, z1: d + t.z, c: r.c }; q.roopad.add(g, Math.min(a, c), Math.min(b, d), Math.max(a, c), Math.max(b, d)); } continue; }
      if (r.w < 2.4) continue; const x = [], z = [], s = []; let L = 0; for (const [a, b] of r.pts) { const X = a + t.x, Z = b + t.z, n = x.length; if (n) { const l = Math.hypot(X - x[n - 1], Z - z[n - 1]); if (l < .05) continue; L += l; } x.push(X); z.push(Z); s.push(L); } if (x.length < 2) continue;
      const m = x.length - 1, e = { id: eN++, q, c: r.c, w: r.w, lvl: r.lvl, nimi: r.street, x, z, s, L, yks: 0, haal: 0, A: vota(x[0], z[0]), B: vota(x[m], z[m]), a0: Math.atan2(x[1] - x[0], z[1] - z[0]), a1: Math.atan2(x[m] - x[m - 1], z[m] - z[m - 1]), auto: r.c < 2 && r.w >= 4, n: 1, park: 0, tramm: 0 }; e.A.e.push(e); if (e.B !== e.A) e.B.e.push(e); q.e.push(e);
      for (let i = 1; i <= m; i++) q.vork.add({ e, i }, Math.min(x[i - 1], x[i]) - t.x, Math.min(z[i - 1], z[i]) - t.z, Math.max(x[i - 1], x[i]) - t.x, Math.max(z[i - 1], z[i]) - t.z);
    }
    for (const o of t.o) if (o.t == 3) q.yle.push({ x: o.x + t.x, z: o.z + t.z, a: o.a, foor: o.nimi ? 1 : 0 }); else if (o.t == 2) q.peat.push({ x: o.x + t.x, z: o.z + t.z }); for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const n = tykid.get(tk(t.i + a, t.j + b)); if (n) n.must = true; } return q;
  }
  function unusta(q) { tykid.delete(tk(q.t.i, q.t.j)); for (const e of q.e) { e.surnud = 1; for (const n of [e.A, e.B]) { n.e = n.e.filter(f => f !== e); if (!n.e.length) solmed.delete(n.k); } } for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const n = tykid.get(tk(q.t.i + a, q.t.j + b)); if (n) n.valmis = false; } }
  // everything of one kind near a place, over the borders of the tiles
  function* umber(x, z, r, kes) { for (let i = Math.floor((x - r) / 256); i <= Math.floor((x + r) / 256); i++) for (let j = Math.floor((z - r) / 256); j <= Math.floor((z + r) / 256); j++) { const q = tykid.get(tk(i, j)); if (q) yield* q[kes].near(x - q.t.x, z - q.t.z, r); } }
  const lapik = (x, z) => W.olemas.has(tk(Math.floor(x / 256), Math.floor(z / 256))) && !tykk(x, z), koik9 = q => { for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const k = tk(q.t.i + a, q.t.j + b); if (W.olemas.has(k) && !tykid.has(k)) return false; } return true; };

  // big streets are drawn as two lines, one for each way: the other one is on the left hand, that tells which way a line runs
  function haaleta(e) {
    let v = 0, n = 0; const m = clamp(Math.ceil(e.L / 12), 1, 9); for (let k = 0; k < m; k++) { const [x, z, a] = kohal(e, e.L * (k + .5) / m), sx = Math.sin(a), cz = Math.cos(a); let d = 34, sg = 0; n++; for (const { e: f, i } of umber(x, z, 34, 'vork')) { if (f === e || f.c || f.lvl != e.lvl || f.nimi != e.nimi) continue; const dx = f.x[i] - f.x[i - 1], dz = f.z[i] - f.z[i - 1], l = Math.hypot(dx, dz); if (Math.abs(dx * sx + dz * cz) < l * .93) continue; const u = ((x - f.x[i - 1]) * dx + (z - f.z[i - 1]) * dz) / l / l; if (u < 0 || u > 1) continue; const px = f.x[i - 1] + dx * u - x, pz = f.z[i - 1] + dz * u - z, r = -px * cz + pz * sx, q = Math.abs(r); if (q > 4 && q < d) { d = q; sg = r < 0 ? 1 : -1; } } v += sg; } return v / n;
  }
  function suuna(q) { // which way, how many lanes, where cars may stand
    for (const e of q.e) e.haal = !e.c && e.nimi ? haaleta(e) : 0; for (const e of q.e) { let y = Math.abs(e.haal) >= .5 ? Math.sign(e.haal) : 0; if (!y && !e.c && e.nimi) { let v = 0; for (const [n, me] of [[e.A, 1], [e.B, -1]]) for (const f of n.e) { if (f === e || f.c || f.nimi != e.nimi || Math.abs(f.haal) < .5) continue; const h = f.A === n ? f.a0 : f.a1 + PI, g = me > 0 ? e.a0 : e.a1 + PI; if (Math.cos(h - g) > -.8) continue; const sisse = (f.A === n ? -1 : 1) * Math.sign(f.haal); v += sisse * me; } y = Math.sign(v); } e.yks = y; e.n = y ? clamp((e.w - .3) / 3.1 | 0, 1, 3) : clamp((e.w / 2 - .1) / 2.9 | 0, 1, 2); }
    q.must = false; q.valmis = koik9(q);
  }
  // a place on an edge by its length: x, z and the way it runs
  function kohal(e, s) { let i = 1; const m = e.s.length - 1; while (i < m && e.s[i] < s) i++; const l = e.s[i] - e.s[i - 1], u = (s - e.s[i - 1]) / l, dx = e.x[i] - e.x[i - 1], dz = e.z[i] - e.z[i - 1]; return [e.x[i - 1] + dx * u, e.z[i - 1] + dz * u, Math.atan2(dx, dz)]; }
  // how far to the right of the line lane i runs (0 is by the kerb)
  function nihe(e, i = 0) { i = Math.min(i, e.n - 1); if (e.yks) { const l = Math.min(3.6, e.w / e.n); return l * (e.n / 2 - i - .5); } if (e.n > 1) return Math.min(3.5, e.w / 4) * (1.5 - i); return e.park ? 1.5 : e.w < 4 ? e.w * .18 : clamp(e.w / 4, 1, 1.9); }
  const voib = (e, d) => !e.yks || e.yks == d, algus = (e, d) => d > 0 ? e.A : e.B, ots = (e, d) => d > 0 ? e.B : e.A, suund0 = (e, d) => d > 0 ? e.a0 : e.a1 + PI, suund1 = (e, d) => d > 0 ? e.a1 : e.a0 + PI;
  // the lane as points, from s0 to s1 metres in the direction of travel
  function rada(e, d, off, s0, s1, out = []) {
    const m = e.x.length, L = e.L, N = []; if (d < 0) [s0, s1] = [L - s1, L - s0]; const lisa = (x, z, nx, nz) => out0.push([x + nx * off * d, z + nz * off * d]), out0 = [], nor = i => { if (N[i]) return N[i]; const a = Math.max(0, i - 1), b = Math.min(m - 1, i + 1), n = (p, q) => { const l = Math.hypot(e.x[q] - e.x[p], e.z[q] - e.z[p]); return [-(e.z[q] - e.z[p]) / l, (e.x[q] - e.x[p]) / l]; }, p = n(a, i > a ? i : b), r = n(i < b ? i : a, b), k = Math.max(.5, 1 + p[0] * r[0] + p[1] * r[1]); return N[i] = [(p[0] + r[0]) / k, (p[1] + r[1]) / k]; };
    const otsas = s => { let i = 1; while (i < m - 1 && e.s[i] < s) i++; const l = e.s[i] - e.s[i - 1], u = (s - e.s[i - 1]) / l, dx = (e.x[i] - e.x[i - 1]) / l, dz = (e.z[i] - e.z[i - 1]) / l; lisa(e.x[i - 1] + dx * l * u, e.z[i - 1] + dz * l * u, -dz, dx); }; otsas(s0); for (let i = 1; i < m - 1; i++) if (e.s[i] > s0 + .3 && e.s[i] < s1 - .3) lisa(e.x[i], e.z[i], ...nor(i)); otsas(s1); if (d < 0) out0.reverse(); out.push(...out0); return out;
  }

  // ---------- G.varu.teed: the nearest lane and the way from A to B, for the police and whoever needs it
  function lahimE(x, z, a, ok = () => true) {
    let b = null; for (const R of [20, 60, 160, 320]) { for (const { e, i } of umber(x, z, R, 'vork')) { if (!ok(e)) continue; const ax = e.x[i - 1], az = e.z[i - 1], dx = e.x[i] - ax, dz = e.z[i] - az, l = e.s[i] - e.s[i - 1], u = clamp(((x - ax) * dx + (z - az) * dz) / l / l, 0, 1), h = Math.atan2(dx, dz); for (const d of [1, -1]) { if (!voib(e, d)) continue; const f = d > 0 ? h : h + PI, o = nihe(e) * d, px = ax + dx * u - dz / l * o, pz = az + dz * u + dx / l * o, D = Math.hypot(px - x, pz - z), k = D + (e.c > 1 ? 3 : 0) + (a === undefined ? 0 : 7 * (1 - Math.cos(f - a))); if (!b || k < b.k) b = { k, D, e, d, s: d > 0 ? e.s[i - 1] + l * u : e.L - e.s[i - 1] - l * u, x: px, z: pz, a: wrap(f) }; } } if (b && b.D < R) break; } return b;
  }
  function otsi(a, b, vabalt) { // A* over the nodes; vabalt: against the one way streets too
    const g = new Map(), ava = [], tuli = new Map(), H = n => Math.hypot(n.x - b.x, n.z - b.z), pane = (n, c, kust) => { if (c >= (g.get(n) ?? 1e9)) return; g.set(n, c); tuli.set(n, kust); const q = [c + H(n), c, n]; let i = ava.length; ava.push(q); while (i) { const p = i - 1 >> 1; if (ava[p][0] <= q[0]) break; ava[i] = ava[p]; i = p; } ava[i] = q; }, vota1 = () => { const r = ava[0], q = ava.pop(), n = ava.length; if (n) { let i = 0; for (;;) { let c = 2 * i + 1; if (c >= n) break; if (c + 1 < n && ava[c + 1][0] < ava[c][0]) c++; if (ava[c][0] >= q[0]) break; ava[i] = ava[c]; i = c; } ava[i] = q; } return r; }, hind = e => e.c > 1 ? 1.7 : 1;
    if (a.e === b.e && a.d == b.d && b.s >= a.s) return [[a.e, a.d, a.s, b.s]]; for (const d of [a.d, -a.d]) if (d == a.d || vabalt || voib(a.e, d)) pane(ots(a.e, d), (d == a.d ? a.e.L - a.s : a.s + 12) * hind(a.e), [a.e, d, d == a.d ? a.s : a.e.L - a.s, a.e.L, 1]);
    const siht = new Map([b.d, -b.d].filter(d => d == b.d || vabalt || voib(b.e, d)).map(d => [algus(b.e, d), d])); let parim = null, pc = 1e9, n = 0; while (ava.length && n++ < 6000) { const [f, c, s] = vota1(); if (f >= pc) break; if (c > g.get(s)) continue; const d1 = siht.get(s); if (d1) { const k = c + (d1 == b.d ? b.s : b.e.L - b.s); if (k < pc) { pc = k; parim = [s, d1]; } } for (const e of s.e) for (const d of e.A === e.B ? [1, -1] : [e.A === s ? 1 : -1]) if (vabalt || voib(e, d)) pane(ots(e, d), c + e.L * hind(e) + 1, [e, d, 0, e.L]); }
    if (!parim) return null; const l = [[b.e, parim[1], 0, parim[1] == b.d ? b.s : b.e.L - b.s]]; let s = parim[0]; for (let k = 0; k < 3000; k++) { const q = tuli.get(s); l.push(q); if (q[4]) break; s = algus(q[0], q[1]); } return l.reverse();
  }
  function tee(x0, z0, x1, z1) { const a = lahimE(x0, z0), b = lahimE(x1, z1); if (!a || !b) return null; const l = otsi(a, b) || otsi(a, b, 1); if (!l) return null; const o = []; l.forEach(([e, d, s0, s1], i) => { const r0 = i ? Math.min(tagasi(e, algus(e, d)), e.L * .4) : 0, r1 = i < l.length - 1 ? Math.min(tagasi(e, ots(e, d)), e.L * .4) : 0; s0 = Math.max(s0, r0); s1 = Math.min(s1, e.L - r1); if (s1 - s0 > .2) rada(e, d, nihe(e), s0, s1, o); }); return o.map(p => [Math.round(p[0] * 100) / 100, Math.round(p[1] * 100) / 100]); }
  // how far from a node the lane ends and the crossing begins
  function tagasi(e, n) { let r = 0, k = 0; const a = e.A === n ? e.a0 : e.a1 + PI; for (const f of n.e) { if (f === e || !f.auto) continue; k++; const s = Math.abs(Math.sin((f.A === n ? f.a0 : f.a1 + PI) - a)); if (s > .3) r = Math.max(r, Math.min(15, f.w / 2 / s + 2)); } return k > 1 ? Math.max(r, 3) : k ? clamp(r * .6, 2, 4) : 0; }
  G.varu.teed = { lahim(x, z, a) { const b = lahimE(x, z, a); return b && { id: b.e.id * 2 + (b.d < 0), x: b.x, z: b.z, a: b.a, d: b.D, w: b.e.w }; }, tee, autod: () => EI };

  let must = 0; const tood = () => { for (const q of tykid.values()) if (q.must || !q.valmis && koik9(q)) return q; return null; };
  return { id: 'liiklus', tile: t => loeTeed(t), tileOff(t) { const q = tykid.get(tk(t.i, t.j)); if (q) unusta(q); }, tick() { const q = tood(); if (q) suuna(q); } };
});
