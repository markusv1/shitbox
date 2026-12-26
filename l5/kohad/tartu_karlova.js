// Karlova: a little corner of the wooden suburb between the coloured houses: a yellow cafe stall with a striped awning, benches, small tables, a painted fence, a book box and the local cat. Frame: the stall, +z west, +x south.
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
  Koht({
    id: 'tartu_karlova', nimi: 'Karlova kohvik', x: 117810, z: 114636, a: -PI / 2, r: 22, kaugus: 200, etak: [], takso: [117761, 114636, 1.57],
    valis(K) {
      const P = Pliiats(K), G = () => K.G, o = K.o, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      const Y = maa(0, -1), KL = 0xe8b830, SI = 0x3a7a78, VA = 0xf4eede, PU = 0xa84a38;
      P.kast(KL, -1.8, Y - .4, -2.6, 1.8, Y + 1.05, -.6); P.kast(0x8a5a30, -1.95, Y + 1.05, -.75, 1.95, Y + 1.13, -.3);
      P.kast(KL, -1.8, Y + 1.05, -2.6, 1.8, Y + 2.7, -2.45); for (const x of [-1.8, 1.65]) { P.kast(KL, x, Y + 1.05, -2.45, x + .15, Y + 2.7, -1.75); P.kast(VA, x - .02, Y + 1.05, -.74, x + .17, Y + 2.7, -.58); }
      for (let x = -1.65; x < 1.7; x += .42) P.kast(0xd89820, x, Y, -.6, x + .03, Y + 1.05, -.585);
      P.kast(SI, -2.05, Y + 2.7, -2.85, 2.05, Y + 2.85, -.45); P.kolm(SI, [-2.05, Y + 2.85, -.45], [2.05, Y + 2.85, -.45], [0, Y + 3.55, -.45]); P.kolm(SI, [2.05, Y + 2.85, -2.85], [-2.05, Y + 2.85, -2.85], [0, Y + 3.55, -2.85]); P.nel(PU, [2.15, Y + 2.82, -.35], [2.15, Y + 2.82, -2.95], [0, Y + 3.62, -2.95], [0, Y + 3.62, -.35]); P.nel(PU, [-2.15, Y + 2.82, -2.95], [-2.15, Y + 2.82, -.35], [0, Y + 3.62, -.35], [0, Y + 3.62, -2.95]);
      for (let i = 0; i < 8; i++) { const x = -1.95 + i * .49, c = i % 2 ? VA : PU, a = [x, Y + 2.65, -.5], b = [x + .49, Y + 2.65, -.5], d = [x + .49, Y + 2.25, .35], e = [x, Y + 2.25, .35]; P.nel(c, e, d, b, a); P.nel(c, a, b, d, e); }
      P.kast(0x8a5a30, -1.6, Y + 1.7, -2.45, 1.6, Y + 1.76, -2.2); for (let x = -1.4; x < 1.5; x += .35) P.toru(x % .7 ? VA : SI, x, Y + 1.76, -2.32, .06, .07, .14, 6);
      P.kast(0x50545a, .7, Y + 1.13, -.75, 1.3, Y + 1.55, -.45); P.toru(0xc8ccd0, 1, Y + 1.55, -.6, .1, .06, .18, 8); for (const x of [-1.2, -.85, -.5]) P.toru(0xb87838, x, Y + 1.13, -.5, .12, .08, .09, 8);
      K.takista(-1.95, Y - 1, -2.85, 1.95, Y + 2.8, -.3);
      const sh = (t, w, h, x, y, z, a, bg, fg) => { const q = K.silt(t, w, h, { bg, fg }); q.position.set(x, y, z); q.rotation.y = a || 0; return q; };
      sh('KARLOVA KOHV', 3, .46, 0, Y + 2.98, -.42, 0, '#f4eede', '#3a5a58');
      { const x = 4.6, z = 3.2, y = maa(x, z); P.kast(0x54361f, x - .06, y - .3, z - .06, x + .06, y + 2.3, z + .06); sh('KARLOVA', 1.5, .4, x, y + 2.1, z + .08, 0, '#2a5a8a', '#ffffff'); sh('TÄHE TN →', 1.3, .3, x, y + 1.7, z + .08, 0, '#f4eede', '#333333'); K.ring(x, z, .12, -2, 3); }
      const VARV = [0x3a7a78, 0xe8b830, 0xa84a38, 0x6a8a48, 0x7a6aa0];
      for (let x = -6, i = 0; x < 6.1; x += .3, i++) { const y = maa(x, -5), c = VARV[(i / 4 | 0) % 5]; P.kast(c, x - .09, y - .2, -5.02, x + .09, y + .95, -4.96); P.kolm(c, [x - .09, y + .95, -4.96], [x + .09, y + .95, -4.96], [x, y + 1.12, -4.96]); }
      for (let x = -6; x < 5.9; x += 2) K.takista(x, maa(x, -5) - 1, -5.08, x + 2.1, maa(x, -5) + 1.1, -4.9);
      for (const x of [-2.6, 2.6]) { const y = maa(x, -.6) - .02; P.toru(0x8a5a30, x, y, -.6, .3, .38, .5, 10); for (const [dx, dz, c] of [[0, 0, 0xd8406a], [.18, .1, 0xf4d040], [-.16, .08, 0xf4f0f8], [.02, -.18, 0xd8406a]]) { P.toru(0x4a7a3a, x + dx, y + .48, -.6 + dz, .02, .02, .22, 4); P.toru(c, x + dx, y + .7, -.6 + dz, .09, .03, .1, 6); } K.ring(x, -.6, .4, -2, 2); }
      for (const x of [-4.2, 4.2]) { const y = maa(x, 1.6) - .02; P.toru(0x2a2c30, x, y, 1.6, .28, .05, .05, 10); P.toru(0x2a2c30, x, y, 1.6, .05, .05, .72, 6); P.toru(VA, x, y + .72, 1.6, .45, .45, .05, 12); P.toru(SI, x + .1, y + .77, 1.6, .05, .06, .11, 7); K.ring(x, 1.6, .46, -2, 2); for (const s of [-1, 1]) { const z = 1.6 + s * .8, yy = maa(x, z); P.kast(0x8a5a30, x - .22, yy + .4, z - .22, x + .22, yy + .46, z + .22); P.kast(0x8a5a30, x - .22, yy + .46, z + s * .18 - .03, x + .22, yy + .95, z + s * .18 + .03); for (const dx of [-.18, .18]) P.kast(0x54361f, x + dx - .03, yy - .2, z - .03, x + dx + .03, yy + .4, z + .03); K.iste(x, z, s > 0 ? PI : 0, { h: .46, y: yy }); } }
      for (const x of [-5.5, 5.5]) { const y = maa(x, -2) - .02, q = K.asi('pink', x, -2, x < 0 ? H2 : -H2, { y }); if (x < 0) K.iste(q.x, -2.5, H2, { h: .46, y }); else K.iste(q.x, -2.5, -H2, { h: .46, y }); }
      { const x = -3.4, z = -3.8, y = maa(x, z); P.kast(0x54361f, x - .05, y - .3, z - .05, x + .05, y + .9, z + .05); P.kast(PU, x - .35, y + .9, z - .22, x + .35, y + 1.4, z + .18); P.kolm(SI, [x - .4, y + 1.4, z + .2], [x + .4, y + 1.4, z + .2], [x, y + 1.65, z + .2]); for (let i = 0; i < 5; i++) P.kast(VARV[i], x - .28 + i * .12, y + .98, z + .18, x - .19 + i * .12, y + 1.3, z + .19); K.ring(x, z, .3, -2, 2); }
      P.lopp();
      const kass = new T.Group(), osa = (g, c, w, h, d, x, y, z) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), K.mat(c)); m.position.set(x, y, z); g.add(m); return m; }, pea = new T.Group(), saba = new T.Group();
      osa(kass, 0xd8863a, .22, .2, .4, 0, .12, 0); osa(pea, 0xd8863a, .2, .17, .17, 0, 0, 0); for (const s of [-1, 1]) { osa(pea, 0xd8863a, .06, .08, .04, s * .06, .11, 0); osa(pea, 0x2a2a20, .03, .03, .01, s * .05, .02, .09); } pea.position.set(0, .29, .2); osa(saba, 0xb86a28, .06, .06, .34, 0, 0, -.17); saba.position.set(0, .1, -.19); kass.add(pea, saba);
      const ky = maa(2.4, .9); kass.position.set(2.4, ky, .9); kass.rotation.y = .5; K.lahti(kass); K.g.add(kass); K.tick((dt, t) => { saba.rotation.y = Math.sin(t * 1.7) * .7; pea.rotation.y = Math.sin(t * .5) * .5; });
      const barista = K.inimene({ x: -.3, z: -1.4, y: Y, a: 0, pose: 'tootab', nimi: 'barista Tuule', look: { top: 0x3a7a78, hair: 0xc86a2a, female: 1, age: 25 }, jutt: ['kaerapiim on otsas, kogu Karlova nutab', 'saiad tulid just ahjust', 'kass ei ole müügiks', 'siin on kõik majad eri värvi, meelega'] });
      const helmi = K.inimene({ x: -5.2, z: -1.6, y: maa(-5.2, -1.6), a: H2, pose: 'istub', nimi: 'vanaproua pingil', look: { top: 0x7a6aa0, hair: 0xd8d4cc, female: 1, age: 77 }, jutt: ['enne oli siin kuur, nüüd on latte', 'kass käib igas hoovis söömas', 'ahjuküte on kõige parem küte'] });
      K.tegu({ id: 'kohv', x: -.4, z: .5, y: Y, r: 1.5, label: 'Osta kohv 3 €', fn: () => { const g = G(); if (ost(K, barista, 'karlova_kohv', 'tops kohvi', 3, 0xf4eede, .05, .13)) { g.say(barista, K.pick(['ettevaatust, kuum', 'süda joonistatud peale']), 2.2); if (!o.kohv) { o.kohv = 1; g.add(30, 'kohv Karlovas'); } } } });
      K.tegu({ id: 'sai', x: -1.5, z: .5, y: Y, r: 1.3, label: 'Osta kaneelisai 2 €', fn: () => { const g = G(); if (ost(K, barista, 'karlova_sai', 'kaneelisai', 2, 0xb87838, .09, .08, { sook: 1 })) g.say(g.P, 'soe ja kleepuv', 2.2); } });
      K.tegu({ id: 'kass', x: 2.4, z: 1.2, y: ky, r: 1.4, label: 'Paita kassi', fn: () => { const g = G(), n = o.kass = (o.kass || 0) + 1; g.say(g.P, ['kiisu kiisu', 'nurrub nagu Opel', 'hammustas. armastusest'][(n - 1) % 3], 2.4); g.toast?.('mjäu'); G().varu.elu?.lahe(8); if (n == 1) g.add(30, 'paitasid kassi'); } });
      K.tegu({ id: 'raamat', x: -3.4, z: -3, y: maa(-3.4, -3), r: 1.3, label: 'Võta raamat riiulist', fn: () => { const g = G(); g.say(g.P, K.pick(['mootoriõpetus 1976, kuld', 'kokaraamat, pildid näljased', 'luulekogu. panin tagasi']), 2.6); if (!o.raamat) { o.raamat = 1; g.add(20, 'lugesid hoovis'); } } });
    }, tapp: []
  });
}
