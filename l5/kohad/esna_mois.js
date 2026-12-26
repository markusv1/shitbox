// Esna mõisa peahoone: a long low white manor with a tall red hip roof and sawn wooden lace along the eaves and on the front veranda, where coffee is poured. Somebody may live in the house, so there is no inside. Frame: the front of the middle wing, +z out to the yard (east).
{
  const T = THREE, PI = Math.PI;
  Koht({
    id: 'esna_mois', nimi: 'Esna mõis', x: 60814.4, z: 48446.2, a: 1.779, r: 40, kaugus: 400, etak: [278308], takso: [60819, 48446, 0.2],
    valis(K) {
      const G = () => K.G, o = K.o, SE = 0xf0ede4, VA = 0xffffff, KT = 0x8a3c30, PU = 0x8a6a48, AK = 0x3a4a5c, H = 4.4;
      const maa = (x, z) => K.G?.W?.ground ? K.G.W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      const B = new Map(), kolm = (m, a, b, c) => { let q = B.get(m); if (!q) B.set(m, q = []); q.push(...a, ...b, ...c); }, nel = (m, a, b, c, d) => { kolm(m, a, b, c); kolm(m, a, c, d); };
      const sein = (m, x0, z0, x1, z1, y0, y1) => nel(m, [x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0]);
      const box = (m, x0, y0, z0, x1, y1, z1) => { sein(m, x0, z1, x1, z1, y0, y1); sein(m, x1, z0, x0, z0, y0, y1); sein(m, x1, z1, x1, z0, y0, y1); sein(m, x0, z0, x0, z1, y0, y1); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); };
      // the outline, clockwise seen from the front: walls with windows and the lace under the eaves
      const R = [[-23.3, -4.3], [-10, -4.3], [-10, 0], [5.5, 0], [5.5, -4.3], [23.3, -4.3], [23.3, -19.5], [2, -19.5], [2, -23], [-8, -23], [-8, -19.5], [-23.3, -19.5]];
      R.forEach(([x0, z0], i) => {
        const [x1, z1] = R[(i + 1) % R.length], L = Math.hypot(x1 - x0, z1 - z0), tx = (x1 - x0) / L, tz = (z1 - z0) / L, nx = -tz, nz = tx;
        const lapp = (m, u, y, w, h, d) => { const x = x0 + tx * u + nx * d, z = z0 + tz * u + nz * d; sein(m, x - tx * w / 2, z - tz * w / 2, x + tx * w / 2, z + tz * w / 2, y, y + h); };
        sein(SE, x0, z0, x1, z1, -2, H); lapp(0x8a8478, L / 2, -2, L, 2.5, .04); lapp(VA, L / 2, H - .35, L, .35, .1);
        for (let u = .3; u < L; u += .5) { const x = x0 + tx * u + nx * .14, z = z0 + tz * u + nz * .14; kolm(VA, [x - tx * .22, H - .35, z - tz * .22], [x, H - .72, z], [x + tx * .22, H - .35, z + tz * .22]); }
        for (let k = 0, n = Math.floor(L / 3); k < n; k++) { const u = (k + .5) * L / n; if (i == 2 && Math.abs(u - L / 2) < 1.6) continue; lapp(VA, u, .85, 1.55, 2.4, .05); lapp(AK, u, 1, 1.25, 2.05, .07); lapp(VA, u, 1, .08, 2.05, .09); lapp(VA, u, 2.3, 1.25, .08, .09); lapp(VA, u, 3.3, 1.9, .16, .12); kolm(VA, [x0 + tx * (u - .8) + nx * .11, 3.46, z0 + tz * (u - .8) + nz * .11], [x0 + tx * (u + .8) + nx * .11, 3.46, z0 + tz * (u + .8) + nz * .11], [x0 + tx * u + nx * .11, 3.85, z0 + tz * u + nz * .11]); }
      });
      // tall hip roofs
      const kelp = (x0, x1, z0, z1, rh) => { const w = x1 - x0, l = z1 - z0; if (w >= l) { const c = (z0 + z1) / 2, a = [x0 + l / 2, rh, c], b = [x1 - l / 2, rh, c]; nel(KT, [x0, H, z1], [x1, H, z1], b, a); nel(KT, [x1, H, z0], [x0, H, z0], a, b); kolm(KT, [x1, H, z1], [x1, H, z0], b); kolm(KT, [x0, H, z0], [x0, H, z1], a); } else { const c = (x0 + x1) / 2, a = [c, rh, z1 - w / 2], b = [c, rh, z0 + w / 2]; kolm(KT, [x0, H, z1], [x1, H, z1], a); kolm(KT, [x1, H, z0], [x0, H, z0], b); nel(KT, [x1, H, z1], [x1, H, z0], b, a); nel(KT, [x0, H, z0], [x0, H, z1], a, b); } };
      kelp(-23.7, 23.7, -19.9, -3.9, 10); kelp(-10.4, 5.9, -12, .4, 9); kelp(-8.4, 2.4, -23.4, -14, 8);
      for (const x of [-16, -3, 12]) { box(0xa86a50, x, 8, -12.4, x + 1, 11, -11.4); }
      // the door
      sein(VA, -3.55, .08, -.95, .08, 0, 3.35); sein(0x4a6a54, -3.3, .1, -1.2, .1, 0, 3.05); sein(0x2a3a30, -2.27, .12, -2.23, .12, 0, 3.05); box(0xc9a03a, -2.12, 1.15, .1, -2.02, 1.25, .16);
      // the veranda: a deck with steps, posts with lace arches, a rail
      const g0 = maa(-2.25, 5), deck = Math.max(maa(-2.25, .5), g0) + .35, D0 = -8.2, D1 = 3.7, Z = 3.6;
      box(PU, D0, -1.5, 0, D1, deck, Z); K.pind(D0 + .1, .05, D1 - .1, Z, deck); K.pind(-3.9, Z, -.6, Z + 1.6, (x, z) => Math.max(maa(x, z), deck - (z - Z) / 1.6 * (deck - maa(x, Z + 1.6))));
      for (let k = 0; k < 4; k++) box(0x7a5c3c, -3.9, g0 - .4, Z + k * .4, -.6, deck - (k + 1) * (deck - g0) / 5, Z + (k + 1) * .4);
      const posts = [D0 + .15, -6.1, -3.9, -.6, 1.6, D1 - .15];
      for (const x of posts) { box(VA, x - .1, deck, Z - .2, x + .1, deck + 3.1, Z); K.takista(x - .1, deck, Z - .2, x + .1, deck + 2.5, Z); }
      for (let i = 0; i < posts.length - 1; i++) { const a = posts[i] + .1, b = posts[i + 1] - .1; for (let k = 0; k < 8; k++) { const u = a + (b - a) * k / 8, v = a + (b - a) * (k + 1) / 8, y = k => deck + 2.45 + Math.sin(k / 8 * PI) * .45; nel(VA, [u, y(k), Z - .08], [v, y(k + 1), Z - .08], [v, deck + 3.1, Z - .08], [u, deck + 3.1, Z - .08]); kolm(VA, [u, y(k), Z - .08], [(u + v) / 2, (y(k) + y(k + 1)) / 2 - .16, Z - .08], [v, y(k + 1), Z - .08]); }
        if (i != 2) { box(VA, a, deck + .92, Z - .15, b, deck + 1, Z - .05); for (let u = a + .12; u < b; u += .24) box(VA, u - .03, deck, Z - .12, u + .03, deck + .92, Z - .08); K.takista(a - .1, deck, Z - .2, b + .1, deck + 1.1, Z); } }
      for (const x of [D0, D1 - .1]) { box(VA, x, deck + .92, 0, x + .1, deck + 1, Z); K.takista(x, deck, 0, x + .1, deck + 1.1, Z); }
      box(VA, D0 - .1, deck + 3.1, 0, D1 + .1, deck + 3.25, Z + .1); nel(KT, [D0 - .2, deck + 3.25, Z + .2], [D1 + .2, deck + 3.25, Z + .2], [D1 + .2, deck + 3.9, 0], [D0 - .2, deck + 3.9, 0]);
      for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q, 3)); g.computeVertexNormals(); K.mesh(g, K.mat(m)); }
      K.takista(-23.3, -3, -19.5, 23.3, H, -4.3); K.takista(-10, -3, -4.3, 5.5, H, 0); K.takista(-8, -3, -23, 2, H, -19.5);
      // the coffee table on the veranda
      const mesh = (geo, c, x, y, z) => K.mesh(geo, K.mat(c), x, y, z);
      for (const x of [-6.2, 1.2]) { mesh(new T.CylinderGeometry(.55, .55, .05, 14), VA, x, deck + .75, 1.8); mesh(new T.CylinderGeometry(.05, .12, .74, 8), 0x3a3a3c, x, deck + .37, 1.8); K.ring(x, 1.8, .5, deck, deck + .8); for (const q of [-1, 1]) { const X = x + q * .95; mesh(new T.BoxGeometry(.45, .06, .45), PU, X, deck + .45, 1.8); mesh(new T.BoxGeometry(.06, .55, .45), PU, X + q * .22, deck + .73, 1.8); mesh(new T.BoxGeometry(.1, .45, .1), 0x3a3a3c, X, deck + .22, 1.8); K.iste(X, 1.8, -q * PI / 2, { h: .48, y: deck }); } for (const q of [-.2, .2]) mesh(new T.CylinderGeometry(.06, .05, .09, 10), VA, x + q, deck + .82, 1.8 + q * .4); }
      const proua = K.inimene({ x: .2, z: .8, y: deck, a: 0, nimi: 'kohviproua Leena', pose: 'seisab', jutt: ['kohv on värske', 'pits on käsitöö', 'maja on vana, räägi tasa', 'kringel tuleb ahjust', 'sisse ei saa, rõdul saab'], look: { top: 0x3a5a7a, hair: 0xd8c8a0, female: 1, age: 54 } });
      const teo = (id, x, z, y, label, fn, p, tegi) => K.tegu({ id, x, z, y, r: 1.3, label, fn: () => { const n = o[id] = (o[id] || 0) + 1; fn(n, G()); if (n == 1 && p) G().add(p, tegi); } });
      const ost = (id, x, z, label, hind, utle, p, tegi) => teo(id, x, z, deck, label, (n, g) => { if (!g.maksa?.(hind)) { o[id]--; return g.say(proua, 'raha enne, kallis', 2.2); } g.fx?.('gulp'); g.say(g.P, utle, 2.4); if (n == 1) g.add(p, tegi); });
      ost('kohv', -5.2, 2.8, 'Joo kohvi (2 €)', 2, 'peenem kui bensukas', 60, 'jõid rõdul kohvi');
      ost('kringel', .3, 2.8, 'Söö kringlit (3 €)', 3, 'näpud on suhkrused', 60, 'sõid mõisa kringlit');
      teo('pits', -2.25, 3, deck, 'Imetle puitpitsi', (n, g) => g.say(n > 2 ? proua : g.P, ['keegi nikerdas kaua', 'saag ja kannatus', 'loe auke, kakssada'][(n - 1) % 3], 2.6), 40, 'imetlesid puitpitsi');
      teo('uks', -2.25, 1, deck, 'Vaata ust', (n, g) => g.say(g.P, ['lukus. siin elatakse vist', 'ei lähe piiluma', 'ilus roheline uks'][(n - 1) % 3], 2.6));
      // a park bench by the yard
      const x = 12, z = 4, j = maa(x, z); K.box(x - 1.2, j + .4, z - .25, x + 1.2, j + .48, z + .2, K.mat(PU), false); K.box(x - 1.2, j + .55, z - .35, x + 1.2, j + .95, z - .27, K.mat(PU), false); for (const q of [-1.1, 1]) K.box(x + q, j - .3, z - .25, x + q + .1, j + .4, z + .15, K.mat(0x3a3a3c), false); K.takista(x - 1.2, j - .3, z - .35, x + 1.2, j + .45, z + .2); K.iste(x, z, 0, { h: .48, y: j });
    }, tapp: []
  });
}
