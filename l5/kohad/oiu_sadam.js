// Oiu harbour on the Tänassilma river by lake Võrtsjärv: the boat basin's wooden jetties on the lines of the map, moored boats, a slip, a sign and a fisherman. Frame: city axes, +z towards the river.
{
  const T = THREE, PI = Math.PI;
  const Pliiats = K => {
    const B = new Map();
    const kolm = (c, p, q, r, s) => {
      if (s) { const ux = q[0] - p[0], uy = q[1] - p[1], uz = q[2] - p[2], vx = r[0] - p[0], vy = r[1] - p[1], vz = r[2] - p[2]; if ((uy * vz - uz * vy) * (p[0] - s[0]) + (uz * vx - ux * vz) * (p[1] - s[1]) + (ux * vy - uy * vx) * (p[2] - s[2]) < 0) [q, r] = [r, q]; }
      let l = B.get(c); if (!l) B.set(c, l = []); l.push(...p, ...q, ...r);
    };
    const nel = (c, p, q, r, t, s) => { kolm(c, p, q, r, s); kolm(c, p, r, t, s); };
    return {
      kolm, nel,
      kast(c, x0, y0, z0, x1, y1, z1) { const s = [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2]; nel(c, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], s); nel(c, [x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], s); nel(c, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], s); nel(c, [x1, y0, z0], [x1, y0, z1], [x1, y1, z1], [x1, y1, z0], s); nel(c, [x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1], s); },
      koonus(c, x, y, z, r, h, n = 8, a0 = PI / n) { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2; kolm(c, [x + Math.sin(a) * r, y, z + Math.cos(a) * r], [x + Math.sin(b) * r, y, z + Math.cos(b) * r], [x, y + h, z], [x, y, z]); } },
      lopp() { for (const [c, l] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(l, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Array(l.length / 3 * 2).fill(0), 2)); g.computeVertexNormals(); K.mesh(g, K.mat(c)); } }
    };
  };

  Koht({
    id: 'oiu_sadam', nimi: 'Oiu sadam', x: 73500, z: 113190, a: 0, r: 45, kaugus: 350, etak: [], takso: [73474.8, 113136.5, 0.0],
    valis(K) {
      const G = () => K.G, o = K.o, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, P = Pliiats(K);
      const loc = (X, Z) => { const [x0, z0] = K.linna(0, 0), [ax, az] = K.linna(1, 0), [bx, bz] = K.linna(0, 1); return [(X - x0) * (ax - x0) + (Z - z0) * (az - z0), (X - x0) * (bx - x0) + (Z - z0) * (bz - z0)]; };
      const tegu = (id, x, z, label, fn, r = 1.5, y = maa(x, z)) => K.tegu({ id, x, z, y, r, label, fn });
      const silt = (text, w, h, x, y, z, a, bg = '#e8dfc4', fg = '#2a2620') => { const m = K.silt(text, w, h, { bg, fg }); m.position.set(x, y, z); m.rotation.y = a; };
      const post = (text, w, x, z, a, bg, fg) => { const y = maa(x, z); for (const i of [-w / 2 + .1, w / 2 - .1]) P.kast(0x54402c, x + i * Math.cos(a) - .05, y - .3, z - i * Math.sin(a) - .05, x + i * Math.cos(a) + .05, y + 1.7, z - i * Math.sin(a) + .05); silt(text, w, .55, x + Math.sin(a) * .08, y + 1.5, z + Math.cos(a) * .08, a, bg, fg); K.ring(x, z, .25, y - 1, y + 2); };
      const LAUD = [0x9a7a54, 0x8a6c48], vesiY = W?.vesi?.(...K.linna(0, 26)), vesi = vesiY == null ? maa(0, 26) + 1.4 : vesiY - K.g.position.y;
      const L1 = [[[73469.5, 113176.6], [73486.5, 113183.7], [73490.5, 113186.7], [73492.8, 113183.7]], [[73490.5, 113186.7], [73512.1, 113202.9], [73514.3, 113199.6]], [[73512.1, 113202.9], [73522.9, 113211.1], [73530.7, 113200.7]]];
      const G0 = [[73468, 113161], [73469.5, 113176.6]], tase = (X, Z) => { const w = W?.vesi?.(X, Z); return w == null ? -1e9 : w - K.g.position.y; };
      let pea = vesi + .3; for (const l of [G0, ...L1]) for (let s = 1; s < l.length; s++) for (let i = 0; i <= 24; i++) pea = Math.max(pea, tase(...[0, 1].map(j => l[s - 1][j] + (l[s][j] - l[s - 1][j]) * i / 24)) - .45);
      const sild = (pts, w) => { for (let s = 1; s < pts.length; s++) { const [ax, az] = loc(...pts[s - 1]), [bx, bz] = loc(...pts[s]), L = Math.hypot(bx - ax, bz - az), m = Math.ceil(L / .8), k = Math.atan2(-(bz - az), bx - ax); for (let i = 0; i <= m; i++) { const t = i / m, x = ax + (bx - ax) * t, z = az + (bz - az) * t; K.kastR(x, z, k, .42, w / 2, pea - .14, pea, K.mat(LAUD[i & 1]), false); K.pind(x - .9, z - .9, x + .9, z + .9, pea); if (!(i % 4)) for (const e of [-1, 1]) K.kastR(x + Math.sin(k) * e * w / 2, z + Math.cos(k) * e * w / 2, k, .1, .1, vesi - 2.5, pea + .3, K.mat(0x4a3a2a), false); } } };
      sild(G0, 1.8); for (const l of L1) sild(l, 2);
      const paat = (X, Z, a, c, mast) => { const [x, z] = loc(X, Z), co = Math.cos(a), s = Math.sin(a), h = Math.max(vesi, tase(X, Z)), at = (u, y, v) => [x + u * co + v * s, h + y, z - u * s + v * co], mid = [x, h + .3, z]; const R = [[-1, -2], [1, -2], [1.05, .8], [0, 2.4], [-1.05, .8]]; for (let i = 0; i < 5; i++) { const [p, q] = [R[i], R[(i + 1) % 5]]; P.nel(c, at(p[0], .5, p[1]), at(q[0], .5, q[1]), at(q[0] * .7, -.1, q[1] * .9), at(p[0] * .7, -.1, p[1] * .9), mid); P.kolm(0xb8a888, at(0, .3, 0), at(p[0] * .9, .45, p[1] * .9), at(q[0] * .9, .45, q[1] * .9), [x, h - 2, z]); } if (mast) { P.kast(0xd8d8d0, x - .05, h, z - .05, x + .05, h + 6, z + .05); P.nel(0xf0ece0, at(0, 1, -.1), at(0, 1, -1.9), at(0, 5.6, -.1), at(0, 5.7, -.1), at(-1, 3, -1)); P.nel(0xf0ece0, at(0, 1, -.1), at(0, 1, -1.9), at(0, 5.6, -.1), at(0, 5.7, -.1), at(1, 3, -1)); } };
      paat(73478, 113185, 2, 0x3a6a9a, 1); paat(73487, 113192, 2.2, 0xc84a3a); paat(73498, 113196.5, -.93, 0xe8e4d8, 1); paat(73506, 113192, -.93, 0x4a7a4a); paat(73520, 113203, 2.4, 0xd8a030);
      post('OIU SADAM', 2.4, -13, -18, -PI / 2, '#1c3c6a', '#f4f1e8');
      tegu('silt', -14.4, -18, 'Loe silti', () => { const g = G(); g.say(g.P, K.pick(['Võrtsjärv kolmsada meetrit', 'purjekad siia', 'paadisilla peal ära hüppa']), 2.4); if (!o.silt) { o.silt = 1; g.add(20, 'leidsid Oiu sadama'); } });
      const s0 = loc(73490.5, 113186.7), s1 = loc(73512.1, 113202.9);
      tegu('vaata', s0[0], s0[1], 'Vaata paate', () => { const g = G(); g.say(g.P, K.pick(['see punane lekib', 'ilus purjekas. mitte sinu', 'kõik kinni köidetud']), 2.4); }, 1.6, pea);
      tegu('ong', s1[0], s1[1], 'Viska õng vette', () => { const g = G(), n = o.kala = (o.kala || 0) + 1; g.toast(n % 3 ? K.pick(['näkkab...', 'vaikus', 'konksu otsas on rohi']) : 'AHVEN!'); if (n == 3) g.add(80, 'püüdsid Oiust ahvena'); }, 1.6, pea);
      { const [x, z] = loc(73477, 113158); K.asi('pink', x, z, .4, { y: maa(x, z) }); K.inimene({ x: x + 2.2, z: z + 1, y: maa(x + 2.2, z + 1), a: -.8, nimi: 'sadamakapten Ülo', pose: 'seisab', jutt: ['see on Tänassilma jõgi', 'järv on kohe siinsamas', 'ilma päästevestita ei lähe', 'tuul on Viljandi poolt, halb märk'], look: { age: 60, hair: 0x8a8a84, top: 0x1c2c4a } }); }
      P.lopp();
    },
    tapp: []
  });
}
