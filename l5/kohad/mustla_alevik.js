// The main street of Mustla: the old market square and Posti street with their wooden houses as generated, and between them a street sign, a bus shelter, an ice cream stall, benches and people. Frame: the crossing, +z down Posti street to the south-east.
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
    id: 'mustla_alevik', nimi: 'Mustla alevik', x: 67277, z: 131440, a: .73, r: 45, kaugus: 300, etak: [], takso: [67268.9, 131449.7, 2.3],
    valis(K) {
      const G = () => K.G, o = K.o, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, P = Pliiats(K);
      const loc = (X, Z) => { const [x0, z0] = K.linna(0, 0), [ax, az] = K.linna(1, 0), [bx, bz] = K.linna(0, 1); return [(X - x0) * (ax - x0) + (Z - z0) * (az - z0), (X - x0) * (bx - x0) + (Z - z0) * (bz - z0)]; };
      const tegu = (id, x, z, label, fn, r = 1.5, y = maa(x, z)) => K.tegu({ id, x, z, y, r, label, fn });
      const silt = (text, w, h, x, y, z, a, bg = '#e8dfc4', fg = '#2a2620') => { const m = K.silt(text, w, h, { bg, fg }); m.position.set(x, y, z); m.rotation.y = a; };
      const post = (text, w, x, z, a, bg, fg) => { const y = maa(x, z); for (const i of [-w / 2 + .1, w / 2 - .1]) P.kast(0x54402c, x + i * Math.cos(a) - .05, y - .3, z - i * Math.sin(a) - .05, x + i * Math.cos(a) + .05, y + 1.7, z - i * Math.sin(a) + .05); silt(text, w, .55, x + Math.sin(a) * .08, y + 1.5, z + Math.cos(a) * .08, a, bg, fg); K.ring(x, z, .25, y - 1, y + 2); };
      const vaba = (x, z) => { if (!W?.hits) return [x, z]; for (let r = 0; r < 9; r += 1) for (let q = 0; q < 8; q++) { const X = x + Math.sin(q * PI / 4) * r, Z = z + Math.cos(q * PI / 4) * r, [a, b] = K.linna(X, Z), y = K.g.position.y + maa(X, Z); if (!W.hits(a, y + .1, b, 1.4, 1.8)) return [X, Z]; } return [x, z]; };
      { const [x, z] = vaba(-7, 9); post('MUSTLA\nPosti tänav', 2, x, z, PI / 2, '#f4f1e8', '#1c3c6a');
        tegu('nimi', x + 1.4, z, 'Loe tänavasilti', () => { const g = G(); g.say(g.P, K.pick(['Mustla. mitte mustikas', 'Posti tänav, postkaste null', 'alevik, mitte küla!']), 2.4); if (!o.nimi) { o.nimi = 1; g.add(30, 'jõudsid Mustla peatänavale'); } }); }
      { const [x, z] = vaba(8, 16), y = maa(x, z); for (const j of [-1.6, 1.6]) P.kast(0x2e4a6a, x + .5, y - .3, z + j - .07, x + .64, y + 2.4, z + j + .07); P.kast(0x8ab0c8, x + .62, y + .5, z - 1.55, x + .68, y + 2.2, z + 1.55); P.kast(0x2e4a6a, x - .8, y + 2.4, z - 1.9, x + .9, y + 2.55, z + 1.9); K.takista(x + .5, y - 1, z - 1.7, x + .7, y + 2.4, z + 1.7); K.asi('pink', x + .1, z, -PI / 2, { y });
        silt('BUSS\nViljandi', 1, .5, x - .82, y + 2.2, z, -PI / 2, '#f0d040');
        tegu('buss', x - 1.4, z + 1.4, 'Oota bussi', () => { const g = G(), n = o.buss = (o.buss || 0) + 1; g.say(g.P, ['järgmine on homme', 'sõiduplaan on ära kulunud', 'kõnnin parem'][(n - 1) % 3], 2.4); if (n == 1) g.add(20, 'ootasid Mustlas bussi'); }); }
      { const [x, z] = vaba(8, -10), y = maa(x, z); P.kast(0xf0ece0, x - .9, y - .2, z - .8, x + .9, y + 1.05, z + .8); P.kast(0x9a6a3a, x - 1, y + 1.05, z - .9, x + 1, y + 1.12, z + .9); for (const i of [-.9, .9]) for (const j of [-.8, .8]) P.kast(0x8a8a8a, x + i - .04, y + 1.1, z + j - .04, x + i + .04, y + 2.3, z + j + .04); for (let k = 0; k < 8; k++) P.kast(k & 1 ? 0xf4f0e4 : 0xc84a3a, x - 1.2 + k * .3, y + 2.3, z - 1.1, x - .9 + k * .3, y + 2.45, z + 1.1); K.takista(x - 1, y - 1, z - .9, x + 1, y + 1.2, z + .9); silt('JÄÄTIS', 1.4, .35, x - 1.02, y + .7, z, -PI / 2, '#f8e8f0', '#9a2a5a');
        const m = K.inimene({ x, z: z - 1.5, y: maa(x, z - 1.5), a: -PI / 2, nimi: 'jäätisemüüja Kaja', pose: 'seisab', jutt: ['koorene on otsas, võta koorene', 'talvel ka. mulk ei karda', 'kaks palli, üks hind. vale hind'], look: { female: 1, age: 41, hair: 0x8a5a2a, top: 0xd87a9a } });
        tegu('jaatis', x - 1.9, z, 'Osta jäätis (2 €)', () => { const g = G(); if (!g.maksa?.(2)) return g.say(m, 'raha enne', 2); g.fx?.('gulp'); g.say(g.P, K.pick(['aju külmus ära', 'vanilje nagu lapsena', 'näpud kleebivad']), 2.4); if (!o.jaa) { o.jaa = 1; g.add(50, 'sõid Mustla jäätist'); } }); }
      { const [x, z] = vaba(-8, -6), y = maa(x, z); K.asi('pink', x, z, PI / 2, { y }); const [u, v] = vaba(-9, -3); K.asi('jalgratas', u, v, .3, { y: maa(u, v) });
        K.inimene({ x, z: z + 2, y: maa(x, z + 2), a: PI / 2, nimi: 'memm Õie', pose: 'seisab', jutt: ['siin oli vanasti turg', 'puumajad, igaühel oma viltus', 'kõik tunnevad kõiki. sind veel mitte', 'Võrtsjärv on sealpool'], look: { female: 1, age: 76, hair: 0xd8d8d8, top: 0x6a7a9a } });
        tegu('kellat', x + 1.3, z - 1.2, 'Uuri alevi uudiseid', () => { const g = G(); g.say(g.P, K.pick(['naabri kana jooksis ära', 'keegi nägi võõrast Opelit', 'laupäeval simman']), 2.6); }); }
      P.lopp();
    },
    tapp: []
  });
}
