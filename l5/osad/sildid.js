// Road signs of the country: the name of the settlement where a main road enters it, boards with the towns and the kilometres before junctions of main roads, and the number of the road when the map has it. The places come from l5/viidad.json (tools/l5/viidad.js).
Osa(G => {
  const { T, W, mat, mesh } = G, RU = 256, wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), osad = new Set();
  let ruudud = null, sihid = [];
  const voti = (x, z) => Math.floor(x / RU) + '_' + Math.floor(z / RU), pane = (x, z, o) => { const k = voti(x, z); (ruudud.get(k) || ruudud.set(k, []).get(k)).push(o); };
  fetch('l5/viidad.json').then(r => { if (!r.ok) throw Error(r.status); return r.json(); }).then(d => {
    sihid = d.sihid; ruudud = new Map(); for (const [x, z, a, n] of d.sildid) pane(x, z, { x, z, a, n });
    // one board before every arm of a junction, telling where the other arms go
    for (const [, , harud] of d.ristid) for (const [x, z] of harud) pane(x, z, { x, z, harud });
    for (const s of osad) s.teha = true;
  }).catch(e => G.viga('viidad.json', e));
  // the nearest road of the tile to a place: its width, number and direction
  function tee(t, x, z) { let b = null; for (const r of t.r) if (r.c <= 1 && !r.lvl) for (let i = 1; i < r.pts.length; i++) { const [ax, az] = r.pts[i - 1], dx = r.pts[i][0] - ax, dz = r.pts[i][1] - az, u = G.clamp(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1), 0, 1), d = Math.hypot(x - ax - dx * u, z - az - dz * u); if (d < 8 && (!b || d < b.d)) b = { d, w: r.w, nr: r.nr || 0, x: ax + dx * u, z: az + dz * u, a: Math.atan2(dx, dz) }; } return b; }
  // the mask knows only the roads on the ground: a bridge deck is one too
  const teel = (t, x, z) => t.r.some(r => r.lvl && r.c <= 2 && r.pts.some((p, i) => { if (!i) return false; const [ax, az] = r.pts[i - 1], dx = p[0] - ax, dz = p[1] - az, u = G.clamp(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1), 0, 1); return Math.hypot(x - ax - dx * u, z - az - dz * u) < r.w / 2 + .5; }));
  // a place beside the road, on the right of who drives towards a; never on another road, and inside the tile (the ground beyond it is not known here)
  function serv(t, q, a, lai) { for (const m of [0, 9, -9]) for (const s of [1, -1]) for (const o of [q.w / 2 + .9 + lai / 2, q.w / 2 + 3 + lai / 2]) { const x = q.x + Math.sin(q.a) * m - Math.cos(a) * o * s, z = q.z + Math.cos(q.a) * m + Math.sin(a) * o * s; if ([-.5, -.25, 0, .25, .5].every(k => { const px = x - Math.cos(a) * lai * k, pz = z + Math.sin(a) * lai * k; if (px < 0 || pz < 0 || px >= RU || pz >= RU) return false; const v = t.mask[Math.floor(pz) * RU + Math.floor(px)]; return !(v >= 20 && v < 23 || v == 2) && !teel(t, px, pz); })) return [x, z]; } return null; }
  const taga = mat(0x8a8d90), post = mat(0x6c6f73);
  // a board on one or two posts, its face towards whoever drives the way a
  function tahvel(t, g, x, z, a, lai, korgus, alt, m) {
    const y = t.kork(G.clamp(x, 0, 255), G.clamp(z, 0, 255)), r = new T.Group(); r.position.set(x, y, z); r.rotation.y = a + Math.PI; g.add(r);
    for (const s of lai > 2 ? [-.35, .35] : [0]) { mesh(W.cyl(.06, .06, alt + korgus, 6), post, s * lai, (alt + korgus) / 2, -.08, r); t.ring(x + Math.cos(a) * s * lai, z - Math.sin(a) * s * lai, .1, 3); }
    mesh(new T.BoxGeometry(lai, korgus, .06), taga, 0, alt + korgus / 2, -.02, r); const p = mesh(new T.PlaneGeometry(lai - .04, korgus - .04), m, 0, alt + korgus / 2, .02, r); p.castShadow = false;
  }
  const kiri = (g, t, x, y, w) => { const m = g.measureText(t).width; g.save(); g.translate(x, y); if (m > w) g.scale(w / m, 1); g.fillText(t, 0, 0); g.restore(); };
  const number = (g, nr, x, y) => { if (!nr) return; const s = String(nr); g.font = '44px "Lilita One","Arial Black",sans-serif'; const w = Math.max(60, g.measureText(s).width + 24); g.fillStyle = nr < 12 ? '#c4231b' : nr < 96 ? '#e8b422' : '#f3f1ea'; g.fillRect(x - w / 2, y - 28, w, 56); g.fillStyle = nr < 12 ? '#fff' : '#111'; g.textAlign = 'center'; g.fillText(s, x, y + 16); };
  const asula = (nimi, nr) => W.label(512, 160, (g, w, h) => { g.fillStyle = '#111'; g.fillRect(0, 0, w, h); g.fillStyle = '#f7f6f1'; g.fillRect(10, 10, w - 20, h - 20); g.fillStyle = '#111'; g.font = '84px "Lilita One","Arial Black",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; kiri(g, nimi, w / 2, 110, w - 44); });
  const viit = read => W.label(512, read.length * 84 + 16, (g, w, h) => {
    g.fillStyle = '#f7f6f1'; g.fillRect(0, 0, w, h); g.fillStyle = '#1b4f9c'; g.fillRect(6, 6, w - 12, h - 12);
    read.forEach(([n, km, suund, nr], i) => { const y = 8 + i * 84 + 42; g.fillStyle = '#fff'; g.textBaseline = 'alphabetic'; g.font = '60px "Lilita One","Arial Black",sans-serif'; g.textAlign = 'center'; g.fillText(suund < 0 ? '←' : suund > 0 ? '→' : '↑', 40, y + 21); g.textAlign = 'left'; kiri(g, n, 82, y + 21, nr ? 240 : 320); g.textAlign = 'right'; g.fillStyle = '#fff'; g.font = '60px "Lilita One","Arial Black",sans-serif'; g.fillText(String(km), w - 22, y + 21); if (nr) number(g, nr, 368, y); });
  });
  function ehita(s) {
    const t = s.t, g = new T.Group(); s.g = g; s.teha = false; t.g.add(g);
    for (const o of ruudud.get(t.i + '_' + t.j) || []) {
      const x = o.x - t.x, z = o.z - t.z, q = tee(t, x, z); if (!q) continue;
      if (o.n) { const a = Math.cos(q.a - o.a) < 0 ? q.a + Math.PI : q.a, p = serv(t, q, a, 3); if (p) tahvel(t, g, p[0], p[1], a, 3, .95, 1.2, asula(o.n)); continue; }
      // coming along this arm one drives towards the junction: against the way the arm leaves it
      const [jx, jz] = kese(o.harud), d = Math.atan2(jx - o.x, jz - o.z), a = Math.cos(q.a - d) < 0 ? q.a + Math.PI : q.a, read = [];
      for (const h of o.harud) { if (h[0] == o.x && h[1] == o.z) continue; const r = wrap(Math.atan2(h[0] - jx, h[1] - jz) - a), suund = r > .7 ? -1 : r < -.7 ? 1 : 0; if (Math.abs(r) > 2.6) continue;
        const u = tee(t, h[0] - t.x, h[1] - t.z); h[2].slice(0, 2).forEach(([n, km], i) => { if (!read.some(q => q[0] == sihid[n])) read.push([sihid[n], km, suund, i ? 0 : u?.nr || 0]); }); }
      if (!read.length) continue; read.sort((p, q) => p[2] - q[2] || p[1] - q[1]); const l = read.slice(0, 5), h = l.length * .55 + .1, p = serv(t, q, a, 3.6); if (p) tahvel(t, g, p[0], p[1], a, 3.6, h, 1.4, viit(l));
    }
    if (!g.children.length) g.removeFromParent();
  }
  // the middle of a junction, seen from its arms
  const kese = harud => [harud.reduce((s, h) => s + h[0], 0) / harud.length, harud.reduce((s, h) => s + h[1], 0) / harud.length];
  return {
    id: 'sildid', fresh: () => ({}),
    tile(t) { if (window.TASE?.tallinnas(t.x + 128, t.z + 128)) return null; const s = { t, teha: true, g: null }; osad.add(s); return s; },
    tileOff(t) { if (t.osad.sildid) osad.delete(t.osad.sildid); },
    // one tile a step: a board is a canvas and a few meshes
    tick() { if (!ruudud) return; const p = G.P.p; let b = null, bd = 500; for (const s of osad) if (s.teha && s.t.st == 2) { const d = Math.hypot(s.t.x + 128 - p.x, s.t.z + 128 - p.z); if (d < bd) { bd = d; b = s; } } if (b) ehita(b); }
  };
});
