// The Sinimäe memorial field counts as burial ground (mask 9): no gags, small talk, hitting or climbing there.
{
  const X = 177206, Z = -187, R = 55;
  Osa(() => ({
    id: 'ida_vaikus',
    tile(t) {
      if (!t.mask || Math.abs(t.x + 128 - X) > 128 + R || Math.abs(t.z + 128 - Z) > 128 + R) return;
      for (let z = 0; z < 256; z++) for (let x = 0; x < 256; x++) if (t.mask[z * 256 + x] < 20 && Math.hypot(t.x + x + .5 - X, t.z + z + .5 - Z) < R) t.mask[z * 256 + x] = 9;
    }
  }));
}
