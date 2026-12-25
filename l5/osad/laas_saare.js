// Saaremaa churches: outward stone blocks and buttresses, groin vaults, inward walls, and the little carved devils (builds on the LAAS_K pen).
{
  const T = THREE, PI = Math.PI, uv = (w, h) => [[0, 0], [w / 4, 0], [w / 4, h / 4], [0, h / 4]];
  // a block seen from outside, solid; top: material of a flat cap
  const plokk = (K, P, m, x0, z0, x1, z1, h, top, y0 = -1) => {
    const q = (ax, az, bx, bz, n) => P.nel(m, [ax, y0, az], [bx, y0, bz], [bx, h, bz], [ax, h, az], n, uv(Math.hypot(bx - ax, bz - az), h - y0));
    q(x0, z0, x1, z0, [0, 0, -1]); q(x1, z0, x1, z1, [1, 0, 0]); q(x1, z1, x0, z1, [0, 0, 1]); q(x0, z1, x0, z0, [-1, 0, 0]);
    if (top !== undefined) P.nel(top, [x0, h, z0], [x1, h, z0], [x1, h, z1], [x0, h, z1], [0, 1, 0]);
    K.takista(x0, y0, z0, x1, h, z1);
  };
  // a buttress standing out of a wall towards a, with a sloping cap
  const tugi = (K, P, m, x, z, a, h, w = 1.2, d = 1) => {
    const s = Math.round(Math.sin(a)), c = Math.round(Math.cos(a)), p = (i, o, y) => [x + i * c + o * s, y, z - i * s + o * c];
    P.nel(m, p(-w / 2, d, -1), p(w / 2, d, -1), p(w / 2, d, h - 1.4), p(-w / 2, d, h - 1.4), [s, 0, c], uv(w, h));
    P.nel(0xa8a08c, p(-w / 2, d, h - 1.4), p(w / 2, d, h - 1.4), p(w / 2, 0, h), p(-w / 2, 0, h), [s, 1, c]);
    for (const k of [-1, 1]) { const n = [k * c, 0, -k * s]; P.nel(m, p(k * w / 2, 0, -1), p(k * w / 2, d, -1), p(k * w / 2, d, h - 1.4), p(k * w / 2, 0, h - 1.4), n, uv(d, h)); P.kolm(m, p(k * w / 2, 0, h - 1.4), p(k * w / 2, d, h - 1.4), p(k * w / 2, 0, h), n); }
    const A = p(-w / 2, 0, 0), B = p(w / 2, d, 0); K.takista(Math.min(A[0], B[0]), -1, Math.min(A[2], B[2]), Math.max(A[0], B[0]), h, Math.max(A[2], B[2]));
  };
  // an inner wall face from (ax, az) to (bx, bz); n looks into the room
  const tahk = (P, m, ax, az, bx, bz, y0, y1, n) => P.nel(m, [ax, y0, az], [bx, y0, bz], [bx, y1, bz], [ax, y1, az], n, uv(Math.hypot(bx - ax, bz - az), y1 - y0));
  // a groin vault over a bay: springs at ys, rises to yc; ribs: colour of the diagonal ribs, or none
  const volv = (P, m, x0, z0, x1, z1, ys, yc, ribi, n = 8) => {
    const p = t => 1 - Math.pow(Math.abs(2 * t - 1), 1.7), Y = (u, v) => ys + (yc - ys) * Math.max(p(u), p(v)), at = (u, v, d = 0) => [x0 + (x1 - x0) * u, Y(u, v) - d, z0 + (z1 - z0) * v];
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const a = i / n, b = (i + 1) / n, c = j / n, d = (j + 1) / n; P.nel(m, at(a, c), at(b, c), at(b, d), at(a, d), [0, -1, 0], [[a * 2, c * 2], [b * 2, c * 2], [b * 2, d * 2], [a * 2, d * 2]]); }
    if (ribi !== undefined) for (const k of [0, 1]) for (let i = 0; i < n * 2; i++) { const a = i / n / 2, b = (i + 1) / n / 2, e = .012, v = t => k ? 1 - t : t; P.nel(ribi, at(a, v(a) - e, .1), at(a, v(a) + e, .1), at(b, v(b) + e, .1), at(b, v(b) - e, .1), [0, -1, 0]); }
    // the arches that close the bay against its neighbours
    if (ribi !== undefined) for (let i = 0; i < n * 2; i++) { const a = i / n / 2, b = (i + 1) / n / 2; for (const v of [.012, .988]) { P.nel(ribi, at(a, v - .012, .09), at(a, v + .012, .09), at(b, v + .012, .09), at(b, v - .012, .09), [0, -1, 0]); P.nel(ribi, at(v - .012, a, .09), at(v + .012, a, .09), at(v + .012, b, .09), at(v - .012, b, .09), [0, -1, 0]); } }
  };
  // a small carved devil looking towards a
  const kurat = (P, x, y, z, a, k = 1) => {
    const s = Math.sin(a), c = Math.cos(a), p = (i, j, o) => [x + (i * c + o * s) * k, y + j * k, z + (-i * s + o * c) * k], n = [s, 0, c];
    const q = (col, i0, j0, i1, j1, o) => P.nel(col, p(i0, j0, o), p(i1, j0, o), p(i1, j1, o), p(i0, j1, o), n);
    q(0xa89878, -.17, -.17, .17, .17, .09); q(0x968666, -.21, -.21, .21, .21, .05);
    for (const d of [-1, 1]) { P.kolm(0x7c6a4c, p(d * .06, .13, .1), p(d * .17, .13, .1), p(d * .22, .36, .1), n); P.kolm(0xa89878, p(d * .17, .02, .1), p(d * .31, .1, .1), p(d * .17, .1, .1), n); q(0x2a2118, d * .085 - .03, .02, d * .085 + .03, .065, .1); }
    q(0x3a2a1c, -.09, -.1, .09, -.06, .1); q(0x9a4238, -.03, -.17, .035, -.09, .105);
  };
  const tekst = (K, q, w, h, x, y, z, a) => { const s = K.silt(q, w, h, { bg: '#2e3a34' }); s.position.set(x, y, z); s.rotation.y = a; return s; };
  const heli = (K, n, v = .7) => K.G.varu.helid?.mangi(n, K.G.P.p.x, K.G.P.p.z, v);
  window.LAAS_S = { plokk, tugi, tahk, volv, kurat, tekst, heli };
  // the map has two ordinary trees where the Orissaare oak stands: they must be gone before the trees are made (l4/osad/loodus runs first, so its tile is wrapped once)
  const tammele = t => { if (Math.abs(t.x + 95532) < 300 && Math.abs(t.z - 96641) < 300 && t.trees) t.trees = t.trees.filter(([x, z]) => Math.hypot(t.x + x + 95532.5, t.z + z - 96641.5) > 5); };
  // the map's fuel point at the Pihtla road station would put the street's own pumps among those of the handmade place
  const tanklale = t => { if (Math.abs(t.x + 129860) < 400 && Math.abs(t.z - 130016) < 400 && t.o) t.o = t.o.filter(o => o.t != 12 || Math.hypot(t.x + o.x + 129859.75, t.z + o.z - 130016) > 12); };
  const puhasta = t => { tammele(t); tanklale(t); };
  Osa(G => { const haagitud = {}, haagi = () => { for (const n of ['loodus', 'tanav']) { const l = G.W.OSAD?.[n]; if (haagitud[n] || !l?.tile) continue; haagitud[n] = true; const vana = l.tile; l.tile = q => { puhasta(q); return vana.call(l, q); }; } }; haagi(); return { id: 'laas_saare', tile(t) { haagi(); puhasta(t); } }; });
}
