// Küüni street and the central park of Tartu: the walking axis from the town hall square to Riia street with lamps, benches, flower beds, a kiosk, a busker and a fountain in the park; no houses are touched. Frame: on the street by the department store, +z towards Riia, +x the park side.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X = 117466, Z = 113967, A = .744, TU = 0x2a2e30;
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    return { kolm, nel,
      sein(m, x0, z0, x1, z1, y0, y1, u) { nel(m, [x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0], u); },
      rida(m, x0, z0, x1, z1, y0, y1, u, lai = 4) { const n = Math.max(1, Math.round(Math.hypot(x1 - x0, z1 - z0) / lai)), dx = (x1 - x0) / n, dz = (z1 - z0) / n; for (let i = 0; i < n; i++) this.sein(m, x0 + dx * i, z0 + dz * i, x0 + dx * (i + 1), z0 + dz * (i + 1), y0, y1, u); },
      kast(m, x0, y0, z0, x1, y1, z1) { this.sein(m, x0, z1, x1, z1, y0, y1); this.sein(m, x1, z0, x0, z0, y0, y1); this.sein(m, x1, z1, x1, z0, y0, y1); this.sein(m, x0, z0, x0, z1, y0, y1); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      kere(m, pts, y0, y1, u, lai) { pts.forEach(([x, z], i) => { const [a, b] = pts[(i + 1) % pts.length]; this.rida(m, x, z, a, b, y0, y1, u, lai); }); },
      lagi(m, pts, y, alla) { for (const t of T.ShapeUtils.triangulateShape(pts.map(([x, z]) => new T.Vector2(x, z)), [])) { let [a, b, c] = t.map(i => [pts[i][0], y, pts[i][1]]); if (((b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]) < 0) != !!alla) [b, c] = [c, b]; kolm(m, a, b, c); } },
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } B.clear(); }
    };
  };
  const cell = (x, y, w, h) => { const a = (x + 1) / 512, b = (x + w - 1) / 512, c = 1 - (y + h - 1) / 512, d = 1 - (y + 1) / 512; return [[a, c], [b, c], [b, d], [a, d]]; };
  const piirid = (K, pts, y0, y1) => pts.forEach(([x, z], i) => { const [a, b] = pts[(i + 1) % pts.length], l = Math.hypot(a - x, b - z); if (l > .05) K.kastR((x + a) / 2, (z + b) / 2, Math.atan2(-(b - z), a - x), l / 2, .15, y0, y1, null); });
  const joonis = (g) => ({ F(c, x, y, w, h) { g.fillStyle = c; g.fillRect(x, y, w, h); }, t(q, x, y, px, c, w = 500) { g.fillStyle = c; g.font = `${px}px "Lilita One","Arial Black",sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, x, y, w); } });
  const C = { silt: cell(0, 0, 512, 128), kiosk: cell(0, 128, 512, 96), male: cell(0, 224, 256, 256), suund: cell(256, 224, 256, 192) };
  let PILT;
  const pildid = K => PILT ||= K.tex(512, 512, g => {
    const { F, t } = joonis(g);
    F('#1f3a30', 0, 0, 512, 128); F('#c8a848', 8, 8, 496, 4); F('#c8a848', 8, 116, 496, 4); t('KÜÜNI', 256, 68, 80, '#f4ecd0', 470);
    F('#c4262c', 0, 128, 512, 96); for (let x = 0; x < 512; x += 64) F('#f4ecd8', x, 128, 32, 20); t('JÄÄTIS', 256, 184, 58, '#fff', 490);
    for (let i = 0; i < 64; i++) F((i + (i >> 3)) % 2 ? '#e8dcc0' : '#4a3424', (i % 8) * 32, 224 + (i >> 3) * 32, 32, 32);
    F('#2a3a4a', 256, 224, 256, 192); ['← RAEKOJA PLATS', 'KAUBAKAS →', '↑ KESKPARK', '↓ EMAJÕGI', 'TALLINN 186 km'].forEach((q, i) => t(q, 384, 246 + i * 36, 24, i == 4 ? '#ffd23a' : '#fff', 240));
  });

  Koht({
    id: 'tartu_kyynitanav', nimi: 'Küüni tänav', x: X, z: Z, a: A, r: 18, kaugus: 260, etak: [], takso: [117487, 114060, 2.36],
    valis(K) {
      const M = pildid(K), P = Pliiats(K), G = () => K.G, o = K.o; M.emissiveIntensity = .2;
      const maa = (x, z) => G()?.W?.ground ? G().W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      const kast = (m, x, z, w, d, y0, y1, solid) => { const h = maa(x, z); P.kast(m, x - w, h + y0, z - d, x + w, h + y1, z + d); if (solid) K.takista(x - w, h + y0, z - d, x + w, h + y1, z + d); };
      const lill = K.mat(0x3a7a3a), lamp = K.mat(0xfff2c8, { emissive: 0x907840 });
      for (let z = -138, i = 0; z <= 36; z += 14.5, i++) for (const x of z > -54 && z < -24 ? [] : [-8.6, 8.6]) { kast(TU, x, z, .07, .07, 0, 4.2, 1); kast(lamp, x, z, .22, .22, 4.2, 4.6); kast(TU, x, z, .28, .28, 4.6, 4.7); if (x < 0 && i % 2) kast(0x9a2a3a, x + .45, z, .38, .03, 2.6, 3.9); }
      for (let z = -130, i = 0; z <= 30; z += 29, i++) for (const x of z > -60 && z < -24 ? [] : [-7.2, 7.2]) { const h = maa(x, z + 5); K.asi('rongipink', x, z + 5, x < 0 ? H2 : -H2, { y: h }); kast(0x8a8680, x, z + 9, .8, 1.3, 0, .55, 1); kast(lill, x, z + 9, .7, 1.2, .55, .75); for (let k = 0; k < 6; k++) kast([0xe83a5a, 0xf2c83a, 0xf4f4f0, 0xd86ae0][(i + k) % 4], x - .35 + (k % 2) * .7, z + 8.2 + (k >> 1) * .8, .14, .14, .75, .95); }
      const h = (x, z) => maa(x, z);
      { const y = h(-8.3, -2); kast(TU, -8.3, -3.6, .08, .08, 0, 3.6, 1); kast(TU, -8.3, -.4, .08, .08, 0, 3.6, 1); P.sein(M, -8.2, -.3, -8.2, -3.7, y + 2.7, y + 3.55, C.silt); P.sein(M, -8.4, -3.7, -8.4, -.3, y + 2.7, y + 3.55, C.silt); }
      { const y = h(7.6, -18); kast(TU, 7.6, -18, .08, .08, 0, 3.2, 1); P.sein(M, 7.5, -19.2, 7.5, -16.8, y + 1.5, y + 3.3, C.suund); P.sein(M, 7.7, -16.8, 7.7, -19.2, y + 1.5, y + 3.3, C.suund); }
      K.tegu({ id: 'suund', x: 6.4, z: -18, y: h(6.4, -18), r: 1.5, label: 'Loe viidaposti', fn() { const g = G(); g.say(g.P, K.pick(['tallinn on liiga kaugel', 'kõik teed viivad kaubakasse', 'emajõgi on allamäge. peaaegu']), 2.4); } });
      { const y = h(-7, 16); kast(0xf4ecd8, -7.4, 16, 1, 1.4, 0, 1.05, 1); kast(0xc4262c, -7.4, 16, 1.3, 1.8, 2.5, 2.75); for (const [x, z] of [[-8.3, 14.7], [-8.3, 17.3]]) kast(0xc8ccd0, x, z, .05, .05, 1, 2.5); P.sein(M, -6.05, 17.6, -6.05, 14.4, y + 2.45, y + 3.05, C.kiosk); for (let i = 0; i < 4; i++) kast([0xf6d0d8, 0x8a5a3a, 0xf4ecc0, 0xd86a8a][i], -6.7, 15.1 + i * .6, .2, .2, 1.05, 1.2); }
      const myyja = K.inimene({ x: -8, z: 16, y: h(-8, 16), a: H2, nimi: 'jäätisemüüja Pille', pose: 'seisab', look: { age: 23, woman: true, top: 0xf4ecd8, hair: 0xd8b060 }, jutt: ['vanillil on järjekord, teistel mitte', 'talvel müün sama asja, lihtsalt kõvemalt'] });
      K.tegu({ id: 'jaatis', x: -5.3, z: 16, y: h(-5.3, 16), r: 1.6, label: 'Osta jäätis (2 €)', fn() { const g = G(); if (!g.maksa?.(2)) return g.say(myyja, 'lakkuda saab silmadega', 2.2); g.fx?.('gulp'); g.say(g.P, K.pick(['aju külmus ära', 'pall kukkus maha, teine jäi', 'see oli õhtusöök']), 2.4); if (!o.jaatis) { o.jaatis = 1; g.add(40, 'sõid Küünil jäätist'); } } });
      const pillimees = K.inimene({ x: 7.2, z: -12, y: h(7.2, -12), a: -H2, nimi: 'tänavamuusik Ants', pose: 'seisab', look: { age: 52, top: 0x6a4a2a, hair: 0x8a8a8a }, jutt: ['mul on kolm lugu ja kõik aeglased', 'müts on maas, vihje on peen', 'raekoja juures maksti paremini'] });
      kast(0x2a1c14, 6.3, -11.2, .25, .2, 0, .08); K.tegu({ id: 'myts', x: 5.4, z: -12, y: h(5.4, -12), r: 1.6, label: 'Viska münt mütsi (1 €)', fn() { const g = G(); if (!g.maksa?.(1)) return g.say(pillimees, 'pole hullu, plaksuta', 2.2); g.fx?.('accordion'); g.say(pillimees, K.pick(['see lugu on nüüd sinu', 'aitäh, härra miljonär']), 2.4); if (!o.myts) { o.myts = 1; g.add(50, 'toetasid tänavamuusikut'); } } });
      { const cx = 26, cz = -84, y = h(cx, cz), ring = (r, y0, y1, m) => { for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2, b = (i + 1) / 12 * PI * 2, p = (t, k) => [cx + Math.sin(t) * r, y + k, cz + Math.cos(t) * r]; P.nel(m, p(a, y0), p(b, y0), p(b, y1), p(a, y1)); P.kolm(m, p(a, y1), p(b, y1), [cx, y + y1, cz]); } };
        ring(3.2, -.3, .5, K.mat(0xb8b4aa)); const vesi = K.mat(0x7ac8e8, { emissive: 0x205060 }); ring(2.8, .5, .56, vesi); ring(.5, .5, 1.3, K.mat(0x9a968c)); K.ring(cx, cz, 3.2, y, y + 1.3);
        const juga = Array.from({ length: 8 }, () => { const q = new T.Mesh(new T.SphereGeometry(.09, 5, 4), vesi); K.g.add(q); K.lahti(q); return q; }); K.tick((dt, t) => juga.forEach((q, i) => { const s = (t * .7 + i / 8) % 1, a = i * PI / 4; q.position.set(cx + Math.cos(a) * s * 2.2, y + 1.3 + s * 2.4 - s * s * 3.2, cz + Math.sin(a) * s * 2.2); }));
        K.tegu({ id: 'vesi', x: cx, z: cz + 4.2, y, r: 1.7, label: 'Pese nägu purskkaevus', fn() { const g = G(); g.fx?.('splash'); g.say(g.P, K.pick(['KÜLM', 'nüüd olen ärkvel', 'vesi maitses nagu kaks eurot']), 2.4); if (!o.vesi) { o.vesi = 1; g.add(40, 'pesid keskpargis nägu'); } } });
        for (const a of [PI, H2, -H2]) { const x = cx + Math.sin(a) * 6, z = cz + Math.cos(a) * 6; K.asi('rongipink', x, z, a + PI, { y: h(x, z) }); } }
      { const x = 17, z = -72, y = h(x, z); kast(0x6a6a68, x, z, .12, .12, 0, .72, 1); kast(0x8a6a4a, x, z, .55, .55, .72, .8); P.nel(M, [x - .5, y + .81, z + .5], [x + .5, y + .81, z + .5], [x + .5, y + .81, z - .5], [x - .5, y + .81, z - .5], C.male); for (let i = 0; i < 6; i++) kast(i % 2 ? 0x1a1a1a : 0xf0ead8, x - .3 + (i % 3) * .3, z - .25 + (i / 3 | 0) * .5, .04, .04, .81, .95);
        K.asi('taburet', x - 1.1, z, H2, { y }); K.asi('taburet', x + 1.1, z, -H2, { y });
        const vana = K.inimene({ x: x + 1.1, z, y, a: -H2, nimi: 'maletaja Ilmar', pose: 'istub', look: { age: 74, top: 0x55606c, hair: 0xd8d8d8, glasses: 1 }, jutt: ['sinu käik. juba aprillist', 'ratsu on kadunud, asendab kork', 'vaikust, ma mõtlen lõunast'] });
        K.tegu({ id: 'male', x: x - 1.8, z, y: h(x - 1.8, z), r: 1.6, label: 'Tee malekäik', fn() { const g = G(), n = o.male = (o.male || 0) + 1; g.fx?.('pick'); g.say(vana, ['hm. julge', 'sa lõid oma etturi', 'MATT. sinule'][(n - 1) % 3], 2.4); if (n == 3) g.add(60, 'kaotasid keskpargis males'); } }); }
      for (const [x, z] of [[18, -92], [34, -92], [34, -76], [18, -86], [26, -96]]) { const y = h(x, z); kast(0x6a5a44, x, z, 1.4, .8, -.2, .25); kast(0x3a7a3a, x, z, 1.3, .7, .25, .4); for (let i = 0; i < 5; i++) kast([0xe83a5a, 0xf2c83a, 0xd86ae0][i % 3], x - 1 + i * .5, z + (i % 2 - .5) * .6, .15, .15, .4, .6); K.takista(x - 1.4, y, z - .8, x + 1.4, y + .6, z + .8); }
      P.lopp();
    },
    sees: {}, tapp: []
  });
}
