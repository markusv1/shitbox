// Tartu avaturg, the open market between the sheds by the Emajõgi on Soola street: rows of stalls under striped awnings with berries, horseradish, pickles and honey, and the sellers. Frame: the middle of the yard, +z south-east, +x north-east.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    const sein = (m, [ax, az], [bx, bz], y0, y1, w = 4, h = 4) => { const L = Math.hypot(bx - ax, bz - az) / w; nel(m, [ax, y0, az], [bx, y0, bz], [bx, y1, bz], [ax, y1, az], [[0, y0 / h], [L, y0 / h], [L, y1 / h], [0, y1 / h]]); };
    return {
      kolm, nel, sein,
      kast(m, x0, y0, z0, x1, y1, z1) { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      toru(m, x, y, z, r0, r1, h, n = 8, a0 = 0) { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } },
      lagi(m, pts, y) { for (const t of T.ShapeUtils.triangulateShape(pts.map(p => new T.Vector2(p[0], p[1])), [])) { const [a, b, c] = t.map(i => [pts[i][0], y, pts[i][1]]), up = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]); up > 0 ? kolm(m, a, b, c) : kolm(m, a, c, b); } },
      pilt(m, u, x, y, z, a, w, h) { const c = Math.cos(a) * w / 2, s = Math.sin(a) * w / 2; nel(m, [x - c, y, z + s], [x + c, y, z - s], [x + c, y + h, z - s], [x - c, y + h, z + s], u); },
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } B.clear(); }
    };
  };
  const ost = (K, muuja, id, n, hind, col, w, h, o = {}) => {
    const G = K.G; if (G.S.hand) return G.say(G.P, 'käed on täis', 2), 0; if (hind && !G.maksa?.(hind)) return G.say(muuja || G.P, 'raha on otsas', 2.2), 0;
    if (id != 'beer' && G.item) { G.item[id] ||= { n, joob: o.joob || 0, sook: o.sook, make: () => { const g = new T.Group(); g.add(new T.Mesh(new T.CylinderGeometry(w, w * .8, h, 8), K.mat(col))); return g; } }; } o.sook ? G.drink?.(id) : G.take?.(id); return 1;
  };
  const hiljem = (K, s, f) => K.G?.hiljem?.(s, f);
  Koht({
    id: 'tartu_avaturg', nimi: 'Tartu avaturg', x: 117915, z: 113800, a: PI / 4, r: 36, kaugus: 250, etak: [], takso: [117884, 113840, 2.48],
    valis(K) {
      const P = Pliiats(K), G = () => K.G, o = K.o, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      let s = 3; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
      const kast = (x, y, z, col, n, suur, pikk) => { P.kast(0xb89060, x - .3, y, z - .3, x + .3, y + .14, z + .3); for (let i = 0; i < n; i++) { const px = x - .22 + r() * .44, pz = z - .22 + r() * .44; if (pikk) P.kast(col, px - .025, y + .13 + r() * .08, pz - .2, px + .025, y + .18 + r() * .08, pz + .2); else P.toru(col, px, y + .12 + r() * .06, pz, suur, suur * .3, suur * 1.6, 5); } };
      const LETT = [[-11, -24, 0xd4232a, 0x2a7a3a, 'maasikas'], [-11, -14, 0xe8d8b0, 0x2a5aa0, 'madaroigas'], [-11, -4, 0x6a9a30, 0xd4232a, 'kurk'], [8, -24, 0xe8a820, 0xd8a030, 'mesi'], [8, -14, 0x303a8a, 0x2a7a3a, 'mustikas'], [8, -4, 0xc8a060, 0xd4232a, 'kartul'], [-11, 6, 0xe87820, 0x2a5aa0, 'porgand'], [8, 6, 0xb02048, 0x2a7a3a, 'vaarikas'], [-2, -19, 0xc83028, 0xd4232a, 'tomat'], [-2, -9, 0x3a7a34, 0x2a7a3a, 'kurk'], [-2, 1, 0xf0d030, 0x2a5aa0, 'oun']];
      for (const [x, z, col, kate, mis] of LETT) {
        const y = maa(x, z) - .03, side = x < 0 ? 1 : -1;
        P.kast(0x8a6440, x - .6, y + .78, z - 1.5, x + .6, y + .86, z + 1.5); for (const dz of [-1.35, 1.35]) for (const dx of [-.5, .5]) P.kast(0x5a3c24, x + dx - .04, y - .2, z + dz - .04, x + dx + .04, y + .78, z + dz + .04);
        for (const dz of [-1.6, 1.6]) for (const dx of [-1, .8]) P.kast(0x6a6e72, x + dx * side - .03, y - .2, z + dz - .03, x + dx * side + .03, y + (dx < 0 ? 2.55 : 2.15), z + dz + .03);
        for (let i = 0; i < 6; i++) { const z0 = z - 1.8 + i * .6, c = i % 2 ? 0xf0ece0 : kate, hi = [x - side * 1.15, y + 2.6, 0], lo = [x + side * 1.1, y + 2.1, 0], a = [hi[0], hi[1], z0], b = [lo[0], lo[1], z0], d = [lo[0], lo[1], z0 + .6], e = [hi[0], hi[1], z0 + .6]; P.nel(c, a, b, d, e); P.nel(c, e, d, b, a); P.nel(c, [lo[0], lo[1] - .18, z0], [lo[0], lo[1] - .18, z0 + .6], d, b); P.nel(c, b, d, [lo[0], lo[1] - .18, z0 + .6], [lo[0], lo[1] - .18, z0]); }
        for (const dz of [-1.05, -.35, .35, 1.05]) if (mis == 'mesi') { for (const dx of [-.2, .15]) { P.toru(0xe8a820, x + dx, y + .86, z + dz, .09, .09, .2, 8); P.toru(0xc83030, x + dx, y + 1.06, z + dz, .095, .095, .04, 8); } } else kast(x, y + .86, z + dz, col, 14, .05, mis == 'porgand' || mis == 'madaroigas' || mis == 'kurk');
        for (const dz of [-.8, .8]) kast(x + side * .95, y, z + dz, col, 8, .08, mis == 'porgand');
        P.kast(0xf4f0e0, x + side * .62, y + .5, z - .5, x + side * .64, y + .74, z + .5);
        K.takista(x - .65, y - 1, z - 1.55, x + .65, y + .95, z + 1.55); K.takista(x + side * .65, y - 1, z - 1.15, x + side * 1.25, y + .3, z + 1.15);
      }
      { const y = maa(-19, 14); for (const x of [-21, -17]) { P.kast(0x2a5a3a, x - .1, y - .3, 13.9, x + .1, y + 3.4, 14.1); K.ring(x, 14, .14, -2, 4); } const sh = K.silt('TARTU AVATURG', 4.4, .7, { bg: '#2a5a3a', fg: '#f4ecd0' }); sh.position.set(-19, y + 3, 14.02); const sb = K.silt('TULE TAGASI', 4.4, .7, { bg: '#2a5a3a', fg: '#f4ecd0' }); sb.position.set(-19, y + 3, 13.98); sb.rotation.y = PI; }
      { const x = 2, z = -30, y = maa(x, z) - .03; P.toru(0x4a4e54, x, y, z, .05, .05, 2.6, 6); const sh = K.silt('VÄRSKE KRAAM', 2.6, .5, { bg: '#f4ecd0', fg: '#a02028' }); sh.position.set(x, y + 2.8, z + .06); const sb = K.silt('VÄRSKE KRAAM', 2.6, .5, { bg: '#f4ecd0', fg: '#a02028' }); sb.position.set(x, y + 2.8, z - .06); sb.rotation.y = PI; K.ring(x, z, .1, -2, 3); }
      P.lopp();
      const M = (x, z, a, nimi, look, jutt) => K.inimene({ x, z, a, y: maa(x, z), pose: 'tootab', nimi, look, jutt });
      const marja = M(-12.3, -24, H2, 'marjamüüja Õie', { top: 0xa03040, hair: 0xd0ccc0, female: 1, age: 68 }, ['oma aia maasikas, ausalt', 'eile veel kasvas', 'maitse, aga ära tühjaks söö']);
      const roigas = M(-12.3, -14, H2, 'rõikamees Arvo', { top: 0x4a5a3a, hair: 0x8a8478, age: 63 }, ['mädarõigas teeb mehe nutma', 'nina saab kohe lahti', 'naine ütleb et liiga kange. tema ongi']);
      const kurk = M(-12.3, -4, H2, 'kurgimemm Linda', { top: 0x3a6a8a, hair: 0xb0b0b0, female: 1, age: 72 }, ['soolvesi ravib pohmelli', 'tünn on vanem kui sina', 'küüslauku panin rohkem']);
      const mesi = M(9.3, -24, -H2, 'mesinik Heino', { top: 0xd8c890, hair: 0x6a6a60, age: 59 }, ['mesilased tööl, mina müün', 'kristalliseerunud on õige mesi', 'nõelata sai ainult kaks korda']);
      M(9.3, 6, -H2, 'vaarikaneiu Kirke', { top: 0x3f8f45, hair: 0x9a5a2a, female: 1, age: 21 }, ['vaarikas lõppeb lõunaks', 'uss on tasuta kaasas', 'vanaema korjas, mina loen raha']);
      const ostmine = (id, x, z, label, muuja, item, n, hind, col, jutt, punktid, nimi2, joob) => K.tegu({ id, x, z, y: maa(x, z), r: 1.5, label, fn: () => { if (ost(K, muuja, item, n, hind, col, .07, .12, { sook: 1 })) { G().say(muuja, jutt, 2.4); joob?.(); if (!o[id]) { o[id] = 1; G().add(punktid, nimi2); } } } });
      ostmine('maasikad', -9.4, -24, 'Osta maasikaid 4 €', marja, 'turu_maasikad', 'karp maasikaid', 4, 0xd4232a, 'söö kohe, pehmeks läheb', 30, 'ostsid maasikaid');
      ostmine('roigas', -9.4, -14, 'Hammusta mädarõigast 1 €', roigas, 'turu_roigas', 'juurikas mädarõigast', 1, 0xe8d8b0, 'no nii, nüüd nutad', 60, 'pisarad turul', () => { G().fx?.('gulp'); hiljem(K, 1, () => G().say(G().P, 'AI MU NINA', 2.4)); G().varu.elu?.lahe(10); });
      ostmine('kurk', -9.4, -4, 'Osta hapukurk 1 €', kurk, 'turu_kurk', 'hapukurk', 1, 0x6a9a30, 'krõmps, nagu peab', 20, 'sõid hapukurki');
      ostmine('meelakk', 6.4, -24, 'Maitse mett', mesi, 'turu_mesi', 'lusikatäis mett', 0, 0xe8a820, 'teine lusikas maksab', 20, 'limpsisid mett');
      K.tegu({ id: 'kaalu', x: 6.4, z: -4, y: maa(6.4, -4), r: 1.5, label: 'Kaalu ennast kartulikaalul', fn: () => { const g = G(); g.say(g.P, K.pick(['93 kilo saapaid ka', 'kaal valetab', 'pool kotti kartuleid olen']), 2.4); if (!o.kaal) { o.kaal = 1; g.add(30, 'kaalusid ennast turul'); } } });
      K.tegu({ id: 'tingi', x: 6.4, z: -14, y: maa(6.4, -14), r: 1.5, label: 'Tingi hinda', fn: () => { const g = G(); g.say(g.P, 'kahe eest saab v', 1.8); hiljem(K, 1.8, () => g.say(marja, K.pick(['ei saa, poja', 'saad ühe ja naeratuse', 'mine poodi tingima']), 2.4)); } });
      for (const z of [-22, -4]) { const y = maa(-18, z) - .03, q = K.asi('pink', -18, z, H2, { y }); K.iste(q.x, z, H2, { h: .46, y }); }
    }, tapp: []
  });
}
