// Ruins (style vare: what the map calls a ruin): low broken walls along the outline, stones at their feet, no roof; a church keeps them higher.
Fassaad({ s: 'vare', maja(b, E) {
  const KIVI = [0xa8a092, 0x968e82, 0xb4ab98, 0x8a857c], col = E.pick(KIVI), korge = b.k == 'kirik' ? Math.min(7, Math.max(4, b.h)) : Math.min(2.6, b.h), A = b.all || 0;
  for (const d of b.doors) E.uks(d, { w: .9, h: .02, col: 0x8a857c, raam: 0x8a857c, aste: 0 }); // the engine draws a door nobody has drawn: here a threshold stone
  if (E.kaugel) { for (const e of b.edges) E.sein(e, A, korge * .6, null, { col }); return; }
  for (const e of b.edges) {
    const dx = (e.x1 - e.x0) / e.len, dz = (e.z1 - e.z0) / e.len, a = Math.atan2(-dz, dx), n = Math.max(1, Math.min(8, Math.round(e.len / 2.2))), l = e.len / n;
    for (let i = 0; i < n; i++) {
      const q = E.rnd(), h = E.rnd(), x = e.x0 + dx * l * (i + .5) - e.nx * .25, z = e.z0 + dz * l * (i + .5) - e.nz * .25, y = E.kork(x, z) - .4;
      if (q < .14) { E.kast(x + e.nx * .4, y + .3, z + e.nz * .4, .6, .3 + h * .3, .5, a + h * 3, { col: KIVI[(i + 1) % 4] }); continue; } // a gap, what fell from it in front
      const H = korge * (i == 0 || i == n - 1 ? .65 + h * .35 : .2 + h * .7);
      E.kast(x, y, z, l + .05, H + .4, .5, a, { col });
      if (h > .6 && l > 1) E.kast(x + dx * l * .2, y + H + .4, z + dz * l * .2, l * .35, .25 + q * .4, .45, a, { col: KIVI[(i + 2) % 4] });
    }
  }
} });
