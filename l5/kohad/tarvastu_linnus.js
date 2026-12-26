// The ruins of the order castle of Tarvastu: broken fieldstone walls on the lines of the map, above the mill pond and the river valley. Frame: city axes round the wall corner.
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
    id: 'tarvastu_linnus', nimi: 'Tarvastu ordulinnuse varemed', x: 69797, z: 131444, a: 0, r: 26, kaugus: 300, etak: [], takso: [69794.6, 131484.5, 1.2],
    valis(K) {
      const G = () => K.G, o = K.o, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, P = Pliiats(K);
      const loc = (X, Z) => { const [x0, z0] = K.linna(0, 0), [ax, az] = K.linna(1, 0), [bx, bz] = K.linna(0, 1); return [(X - x0) * (ax - x0) + (Z - z0) * (az - z0), (X - x0) * (bx - x0) + (Z - z0) * (bz - z0)]; };
      const tegu = (id, x, z, label, fn, r = 1.5, y = maa(x, z)) => K.tegu({ id, x, z, y, r, label, fn });
      const silt = (text, w, h, x, y, z, a, bg = '#e8dfc4', fg = '#2a2620') => { const m = K.silt(text, w, h, { bg, fg }); m.position.set(x, y, z); m.rotation.y = a; };
      const post = (text, w, x, z, a, bg, fg) => { const y = maa(x, z); for (const i of [-w / 2 + .1, w / 2 - .1]) P.kast(0x54402c, x + i * Math.cos(a) - .05, y - .3, z - i * Math.sin(a) - .05, x + i * Math.cos(a) + .05, y + 1.7, z - i * Math.sin(a) + .05); silt(text, w, .55, x + Math.sin(a) * .08, y + 1.5, z + Math.cos(a) * .08, a, bg, fg); K.ring(x, z, .25, y - 1, y + 2); };
      const KIVI = [0x8a8278, 0x9a8f80, 0x7c756c, 0x96705e];
      let n = 0;
      const myyr = (pts, h, paks) => { for (let s = 1; s < pts.length; s++) { const [ax, az] = loc(...pts[s - 1]), [bx, bz] = loc(...pts[s]), L = Math.hypot(bx - ax, bz - az), m = Math.max(1, Math.round(L / 1.1)), k = Math.atan2(-(bz - az), bx - ax); for (let i = 0; i < m; i++, n++) { const t = (i + .5) / m, x = ax + (bx - ax) * t, z = az + (bz - az) * t, y = maa(x, z), H = h * (.55 + .45 * Math.abs(Math.sin(n * 1.7))); let y0 = y - 1.5; for (let j = 0; y0 < y + H; j++, y0 += .9) { const q = y0 + .9 > y + H; K.kastR(x + (j & 1) * .05, z, k, L / m / 2 + (q ? -.15 : .04), paks - (j % 3) * .04, y0, Math.min(y0 + .88, y + H), K.mat(KIVI[(n + j * 3) % 4]), true); } } } };
      myyr([[69786.2, 131449.1], [69794, 131438.8], [69796.7, 131435.2], [69793, 131432.7]], 4.5, .7);
      myyr([[69794, 131438.8], [69802.2, 131443.4]], 6, .8); myyr([[69802.2, 131443.4], [69804.3, 131436.5]], 3, .6);
      myyr([[69807.7, 131448.8], [69802.5, 131458.4]], 2.4, .7);
      for (let i = 0; i < 16; i++) { const x = -9 + (i * 5.3) % 13, z = 7 + (i * 3.1) % 7, y = maa(x, z), s = .15 + (i % 4) * .08; K.kastR(x, z, i, s, s * .8, y - .2, y + s, K.mat(KIVI[i % 4]), false); }
      post('TARVASTU ORDULINNUS\n14. sajand', 2.2, -3, 14, 0);
      tegu('silt', -3, 15.4, 'Loe silti', () => { const g = G(), n = o.silt = (o.silt || 0) + 1; g.say(g.P, ['rüütlid ehitasid', 'sõjad lammutasid', 'nüüd hoitakse püsti'][(n - 1) % 3], 2.4); if (n == 3) g.add(40, 'lugesid linnuse loo läbi'); });
      tegu('kivi', 2, 10, 'Otsi aaret', () => { const g = G(), n = o.aare = (o.aare || 0) + 1; g.say(g.P, n == 3 ? 'vana münt! peaaegu' : K.pick(['ainult kivi', 'jälle kivi', 'pudelikork. keskaegne v']), 2.4); if (n == 3) g.add(70, 'leidsid ordu pudelikorgi'); });
      tegu('kaja', -8, 10, 'Hüüa müüri poole', () => { const g = G(); g.say(g.P, 'HALLOO!', 1.8); g.hiljem?.(1.2, () => g.toast('...alloo... loo...')); if (!o.kaja) { o.kaja = 1; g.add(30, 'müür vastas'); } });
      { const x = 5, z = 14, y = maa(x, z); K.asi('pink', 7, 14, PI, { y: maa(7, 14) }); K.inimene({ x: 3.5, z: 14.5, y: maa(3.5, 14.5), a: -2.6, nimi: 'ajaloohuviline Mati', pose: 'seisab', jutt: ['müür on maakivist', 'vallikraavi täitis veski', 'kive koju ei võta', 'all orus on Tarvastu jõgi'], look: { age: 57, hair: 0x6a5a4a, glasses: 1, top: 0x5a6a3a } }); }
      P.lopp();
    },
    tapp: []
  });
}
