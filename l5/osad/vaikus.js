// Graves and memorials count as burial ground (mask 9): no gags, small talk, hitting, litter or climbing there. PAIGAD: x, z, radius; places are found by their name
{
  const PAIGAD = [[22365, -1695, 60], [-144906, 139275, 25]], NIMI = /kalm|surnuaed|mausoleum|memoriaal|mälestus/i;
  Osa(G => {
    let l = null;
    return {
      id: 'vaikus',
      tile(t) {
        if (!t.mask || !G.W.meta) return;
        l ||= PAIGAD.concat(G.W.meta.kohad.filter(k => k.x && NIMI.test(k.nimi) && !window.TASE?.tallinnas(k.x, k.z)).map(k => [k.x, k.z, k.r || 30]));
        for (const [X, Z, R] of l) {
          if (Math.abs(t.x + 128 - X) > 128 + R || Math.abs(t.z + 128 - Z) > 128 + R) continue;
          for (let z = 0; z < 256; z++) for (let x = 0; x < 256; x++) if (t.mask[z * 256 + x] < 20 && Math.hypot(t.x + x + .5 - X, t.z + z + .5 - Z) < R) t.mask[z * 256 + x] = 9;
        }
      }
    };
  });
}
