// Värska Seto talumuuseum: the closed Seto farmyard of log buildings with its big gate, well and swing, the threshing barn, pottery house, smithy and tsäimaja; inside the farmhouse (tare) and the tea house (tsaimaja). Frame: the yard, +z south.
{
  const T = THREE, PI = Math.PI;
  let PALK, KATUS, soled = [];
  const pildid = K => {
    if (PALK) return; let s = 13; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    const muster = f => { const m = K.tex(256, 256, f); m.map.wrapS = m.map.wrapT = T.RepeatWrapping; return m; };
    PALK = muster(g => { g.fillStyle = '#3a2a1c'; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 8; j++) { const y = j * 32, v = r() * 26 | 0; const q = g.createLinearGradient(0, y, 0, y + 30); q.addColorStop(0, `rgb(${150 + v},${116 + v},${80 + v})`); q.addColorStop(1, `rgb(${88 + v},${66 + v},${46 + v})`); g.fillStyle = q; g.fillRect(0, y + 2, 256, 29); for (let i = 0; i < 26; i++) { g.fillStyle = 'rgba(40,24,12,.35)'; g.fillRect(r() * 256, y + 5 + r() * 22, 8 + r() * 30, 1.5); } } });
    KATUS = muster(g => { g.fillStyle = '#8c8272'; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 12; j++) for (let x = -r() * 9; x < 256; x += 9 + r() * 7) { const v = 95 + r() * 60 | 0; g.fillStyle = `rgb(${v + 8},${v},${v - 14})`; g.fillRect(x, j * 21.33, 8 + r() * 6, 19 + r() * 3); } });
    PALK.color.set(0xc8c2bc); KATUS.color.set(0xbab6b0);
  };
  const Pliiats = K => {
    const B = new Map(), kolm = (m, p, u) => { let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...p[0], ...p[1], ...p[2]); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, k = 2) => { const L = Math.hypot(b[0] - a[0], b[2] - a[2]), H = Math.hypot(d[0] - a[0], d[1] - a[1], d[2] - a[2]), u = [[0, 0], [L / k, 0], [L / k, H / k], [0, H / k]]; kolm(m, [a, b, c], [u[0], u[1], u[2]]); kolm(m, [a, c, d], [u[0], u[2], u[3]]); };
    return { kolm, nel, lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, typeof m == 'number' ? K.mat(m) : m); } } };
  };
  const HOONED = [
    [-13.6, 2.9, -19.75, -12, 8.3, 2.7, 3], [-14.6, -10.25, 6.25, -19, 7, 2.6, 2.6], [13.6, -10.5, 19.75, -13, 4.3, 2.3, 1.6], [3.15, 15.15, 17.8, 9.4, 7.8, 3, 2.9], [-13.7, 7.5, -6.5, 23, 4.4, 2.4, 1.8], [-6.5, 21, 0, 17.8, 5.6, 2.4, 2],
    [-67.85, -84.2, -56.6, -56.5, 10.5, 3, 4.4], [-62.1, -100.2, -38.5, -109.7, 14, 3.6, 4], [-7, -82, 1, -85, 5.8, 2.4, 2], [-8.75, -103.35, -6.45, -97.25, 4.8, 2.3, 1.8]
  ];
  const paik = q => { const [x0, z0, x1, z1] = q, L = Math.hypot(x1 - x0, z1 - z0), ux = (x1 - x0) / L, uz = (z1 - z0) / L; return { L, ux, uz, at: (u, v) => [(x0 + x1) / 2 + ux * u - uz * v, (z0 + z1) / 2 + uz * u + ux * v] }; };
  const hoone = (P, q, h, lahe) => {
    const { L, at } = paik(q), W = q[4], H = q[5], R = q[6], l = L / 2, w = W / 2, p = (u, v, y) => { const [x, z] = at(u, v); return [x, h + y, z]; }, sein = lahe ? PALK : 0x6a5038, katus = lahe ? KATUS : 0x8a8070;
    for (const [a, b] of [[[-l, w], [l, w]], [[l, w], [l, -w]], [[l, -w], [-l, -w]], [[-l, -w], [-l, w]]]) P.nel(sein, p(...a, -1.5), p(...b, -1.5), p(...b, H), p(...a, H));
    for (const s of [-1, 1]) {
      const a = p(s * l, s * w, H), b = p(s * l, -s * w, H), c = p(s * l, 0, H + R); P.kolm(sein, [a, b, c], [[0, 0], [W / 2, 0], [W / 4, R / 2]]);
      const e = l + .5, f = w + .55, y = H - .2; P.nel(katus, p(-s * e, s * f, y), p(s * e, s * f, y), p(s * e, 0, H + R + .1), p(-s * e, 0, H + R + .1));
      P.nel(0x4a3e30, p(s * e, s * f, y - .02), p(-s * e, s * f, y - .02), p(-s * e, 0, H + R), p(s * e, 0, H + R));
    }
    if (lahe) for (const u of [-l, l]) for (const v of [-w, w]) for (let y = .2; y < H; y += .5) { const [x, z] = at(u, v); P.nel(0x8a6844, [x - .2, h + y, z + .2], [x + .2, h + y, z + .2], [x + .2, h + y + .25, z + .2], [x - .2, h + y + .25, z + .2]); P.nel(0x8a6844, [x + .2, h + y, z - .2], [x - .2, h + y, z - .2], [x - .2, h + y + .25, z - .2], [x + .2, h + y + .25, z - .2]); }
  };
  const aken = (P, q, h, u, s, w = .8, y = 1, k = .95, uks) => {
    const { at } = paik(q), v = s * (q[4] / 2), p = (du, yy, o) => { const [x, z] = at(u + s * du, v + s * o); return [x, h + yy, z]; }, nel = (m, a, b, c, d, o) => P.nel(m, p(a, c, o), p(b, c, o), p(b, d, o), p(a, d, o));
    if (uks) { nel(0x2a1c10, -w / 2 - .12, w / 2 + .12, -.3, k + .12, .05); nel(0x8a6a48, -w / 2, w / 2, 0, k, .08); nel(0x54402c, -.02, .02, 0, k, .1); nel(0x222222, w / 2 - .25, w / 2 - .15, 1, 1.15, .11); return; }
    nel(0xeae4d4, -w / 2 - .14, w / 2 + .14, y - .14, y + k + .14, .05); nel(0x2a3a46, -w / 2, w / 2, y, y + k, .08); nel(0xeae4d4, -.03, .03, y, y + k, .1); nel(0xeae4d4, -w / 2, w / 2, y + k / 2, y + k / 2 + .05, .1); nel(0x8a3a30, -w / 2 - .14, w / 2 + .14, y + k + .14, y + k + .3, .06);
  };
  const solg = (K, o, y, z, r) => { const m = new T.MeshLambertMaterial({ color: 0xe4e8ee, emissive: 0x3a3e44 }), a = new T.Mesh(new T.CylinderGeometry(r, r, .03, 14), m), b = new T.Mesh(new T.SphereGeometry(r * .45, 8, 6), m), c = new T.Mesh(new T.TorusGeometry(r * 1.5, .012, 4, 16), m); a.rotation.x = PI / 2; a.position.set(0, y, z); b.position.set(0, y, z + .02); c.position.set(0, y + r * 1.3, z - .02); o.add(a, b, c); return [a, b, c]; };
  const maha = () => { for (const q of soled) q.removeFromParent(); soled = []; };

  Koht({
    id: 'varska_setomuuseum', nimi: 'Seto talumuuseum', x: 174172, z: 159808, a: 0, r: 140, kaugus: 450, etak: [639935, 637120, 639771, 639772, 5243330, 5243325, 5241890, 5241892, 5241891], takso: [174089.9, 159707.6, 1.57],
    valis(K) {
      pildid(K); const P = Pliiats(K), o = K.o, G = () => K.G, W = K.G?.W;
      const maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, hs = [];
      HOONED.forEach(q => { const { L, ux, uz } = paik(q), cx = (q[0] + q[2]) / 2, cz = (q[1] + q[3]) / 2, h = maa(cx, cz); hs.push(h); hoone(P, q, h, true); K.kastR(cx, cz, Math.atan2(-uz, ux), L / 2 + .1, q[4] / 2 + .1, h - 1.5, h + q[5] + 1, null); });
      for (const [i, u, s, uks] of [[0, -3, -1], [0, 2, -1, 1], [0, 4, 1], [1, -6, 1, 1], [1, 0, 1, 1], [1, 6, 1, 1], [1, -4, -1], [1, 4, -1], [2, 0, 1, 1], [4, -3, -1, 1], [4, 3, -1], [4, 0, 1], [5, 0, -1, 1], [6, -8, -1, 1], [6, 2, -1], [6, 8, -1], [6, -4, 1], [6, 5, 1], [8, -1.5, 1, 1], [8, 2, 1], [9, -1, -1, 1]]) uks ? aken(P, HOONED[i], hs[i], u, s, i == 6 ? 2.4 : 1.1, 0, i == 6 ? 2.6 : 2, 1) : aken(P, HOONED[i], hs[i], u, s);
      for (const u of [-5, -2.4, 2.4, 5]) for (const s of [-1, 1]) aken(P, HOONED[3], hs[3], u, s);
      for (const u of [-9, -5.5, -2, 5.5, 9]) { aken(P, HOONED[7], hs[7], u, 1, 1.1, 1, 1.2); aken(P, HOONED[7], hs[7], u, -1, 1.1, 1, 1.2); }
      const uks = (i, u, s, to, label) => { const q = HOONED[i], { at } = paik(q), [x, z] = at(u, s * q[4] / 2), [X, Z] = at(u, s * (q[4] / 2 + .4)), h = maa(X, Z); aken(P, q, h, u, s, 1.2, 0, 2.2, 1); K.uks(X, Z, Math.atan2(X - x, Z - z), { to, label, w: 1.4, y: h }); };
      uks(3, 0, -1, 'tare', 'Astu tarre'); uks(7, 0, 1, 'tsaimaja', 'Astu tsäimajja');
      { const q = HOONED[7], [x, z] = paik(q).at(0, 7.06), s = K.silt('SETO TSÄIMAJA', 3.2, .55, { bg: '#4a1a14', fg: '#f4ecd8', font: 'Georgia' }); s.position.set(x, maa(x, z) + 2.9, z); s.rotation.y = Math.atan2(.37, .93); }
      const aed = (x0, z0, x1, z1, H = 2) => { const L = Math.hypot(x1 - x0, z1 - z0), a = Math.atan2(z0 - z1, x1 - x0), n = Math.max(1, Math.round(L / .42)); for (let i = 0; i < n; i++) { const t = (i + .5) / n, x = x0 + (x1 - x0) * t, z = z0 + (z1 - z0) * t, h = maa(x, z); K.kastR(x, z, a, L / n / 2 - .025, .045, h - .4, h + H + (i % 3) * .06, K.mat([0x8a7258, 0x7a6248, 0x96806a][i % 3]), false); } const h = maa((x0 + x1) / 2, (z0 + z1) / 2); K.kastR((x0 + x1) / 2, (z0 + z1) / 2, a, L / 2, .08, h - 1.5, h + H, null); };
      aed(20.6, -10.6, 20, -5); aed(19.3, .6, 18.6, 7.4); aed(.2, 16.4, 2, 15.6); aed(-13.6, 3.4, -13.7, 6.6); aed(8.2, -18.5, 13, -13);
      { const x = 19.65, h = maa(x, -2.2), TU = K.mat(0x4a3420), PU = K.mat(0x8a6a48), a = Math.atan2(5.6, -.7);
        for (const z of [-5, .6]) { const X = z < 0 ? 20 : 19.3; K.box(X - .22, h - .4, z - .22, X + .22, h + 3.2, z + .22, TU); }
        K.kastR(x, -2.2, a, 3.1, .16, h + 2.9, h + 3.2, TU, false);
        for (const s of [-1, 1]) { const q = K.mesh(new T.BoxGeometry(6.8, .1, .75), K.mat(0x6a6458), x + s * .28, h + 3.55, -2.2); q.rotation.set(s * .6, a, 0, 'YXZ'); }
        for (const [X, z] of [[21.3, -4.7], [20.6, .3]]) { K.kastR(X, z, -.12, 1.25, .06, h, h + 2.3, PU); for (const y of [.5, 1.7]) K.kastR(X, z + .08, -.12, 1.2, .04, h + y, h + y + .16, TU, false); }
        const g = maa(22.5, 2.6); K.box(21.9, g - .2, 2.55, 22, g + 1.6, 2.65, TU); K.box(23, g - .2, 2.55, 23.1, g + 1.6, 2.65, TU); const s = K.silt('SETO TALUMUUSEUM', 1.9, .6, { bg: '#e8dcc0', fg: '#8a2420', font: 'Georgia' }); s.position.set(22.5, g + 1.3, 2.68);
        K.tegu({ id: 'silt', x: 22.5, z: 3.8, y: g, label: 'Loe silti', fn: () => { const q = G(); q.say(q.P, K.pick(['tere tulõmast Setomaale', 'pererahvas on kodus', 'jalad pühi puhtaks']), 2.4); } }); }
      { const x = 8, z = -4, h = maa(x, z), TU = K.mat(0x4a3420), PU = K.mat(0x8a6a48);
        for (const [dx, dz, w, d] of [[0, .6, .7, .1], [0, -.6, .7, .1], [.6, 0, .1, .7], [-.6, 0, .1, .7]]) K.box(x + dx - w, h - .2, z + dz - d, x + dx + w, h + .85, z + dz + d, PU);
        K.box(x - .5, h + .5, z - .5, x + .5, h + .52, z + .5, K.mat(0x1c2a34), false); K.box(x + 2.4, h - .3, z - .12, x + 2.65, h + 2.8, z + .12, TU);
        const k = K.mesh(new T.BoxGeometry(5.4, .14, .14), TU, x + 1.6, h + 3.1, z); k.rotation.z = -.36; K.mesh(K.cyl(.015, .015, 2.3, 4), TU, x, h + 2.9, z); K.mesh(K.cyl(.2, .16, .34, 9), PU, x, h + 1.6, z);
        K.tegu({ id: 'kaev', x, z: z + 1.5, y: h, r: 1.3, label: 'Võta kaevust vett', fn: () => { const g = G(), n = o.kaev = (o.kaev || 0) + 1; g.fx?.('gulp'); if (g.S) g.S.drunk = Math.max(0, (g.S.drunk || 0) - 12); g.say(g.P, K.pick(['külm nagu jaanuar', 'hambad kangestusid', 'parem kui poe oma']), 2.4); if (n == 1) g.add(50, 'jõid Seto kaevuvett'); } }); }
      { const x = -3, z = -2, h = maa(x, z), TU = K.mat(0x4a3420);
        for (const s of [-1.9, 1.9]) { for (const d of [-.9, .9]) { const m = K.mesh(new T.BoxGeometry(.14, 3.4, .14), TU, x + s, h + 1.55, z + d / 2); m.rotation.x = -d * .3; } K.takista(x + s - .15, h, z - .9, x + s + .15, h + 3, z + .9); }
        K.box(x - 2.2, h + 3, z - .08, x + 2.2, h + 3.16, z + .08, TU, false);
        const kiik = new T.Group(); kiik.position.set(x, h + 3, z); K.g.add(kiik); K.lahti(kiik); K.mesh(new T.BoxGeometry(3, .1, .5), K.mat(0xa8845a), 0, -2.45, 0, kiik); for (const s of [-1.4, 1.4]) K.mesh(new T.BoxGeometry(.06, 2.45, .06), TU, s, -1.22, 0, kiik);
        let hoog = 0; K.tick((dt, t) => { hoog = Math.max(0, hoog - dt * .09); kiik.rotation.x = Math.sin(t * 2) * hoog * .45; });
        K.tegu({ id: 'kiik', x, z: z + 1.4, y: h, r: 1.5, label: 'Lükka kiike', fn: () => { const g = G(), n = o.kiik = (o.kiik || 0) + 1; hoog = Math.min(1.2, hoog + .7); g.say(g.P, K.pick(['HOPPAA', 'kõrgemale veel', 'kõht jäi alla']), 2); if (n == 3) g.add(80, 'kiigutasid külakiike'); } }); }
      { const h = maa(-10, -3); for (let i = 0; i < 6; i++) for (let j = 0; j < 4 - (i % 2); j++) K.mesh(K.cyl(.14, .14, .9, 7), K.mat([0xc8a878, 0xb89868][(i + j) % 2]), -12 + i * .29, h + .14 + j * .27, -3.5).rotation.x = PI / 2; K.takista(-12.2, h, -4, -10.3, h + 1.1, -3);
        const g = maa(10, -13); K.box(9, g + .55, -13.9, 11.4, g + .65, -12.7, K.mat(0x8a6a48)); for (const z of [-13.9, -12.7]) K.box(9, g + .65, z - .04, 11.4, g + .95, z + .04, K.mat(0x7a5a3a), false); for (const z of [-14, -12.6]) K.mesh(new T.TorusGeometry(.45, .06, 5, 14), K.mat(0x3a2a1c), 9.6, g + .45, z); K.mesh(new T.BoxGeometry(1.8, .08, .08), K.mat(0x3a2a1c), 12.2, g + .5, -13.3).rotation.z = -.2; }
      { const h = maa(11, 4), m = K.inimene({ x: 11, z: 4, y: h, a: .9, nimi: 'perenaine Maarja', pose: 'seisab', jutt: ['tereq, tulkõ sisse', 'tarõ uks on lahti', 'sõlg on suur, sõlg on uhke', 'meil lauldakse, teil ka kõlbab', 'värav olgu kinni, kitsed', 'sõir on tsäimajas värske'], look: { top: 0xf4f0e6, hair: 0x6a4a2a, age: 46, female: 1 } }); solg(K, m.g, 1.18, .2, .11); K.mesh(K.cyl(.15, .17, .12, 10), K.mat(0xf4f0e6), 0, 1.66, -.02, m.g); K.mesh(K.cyl(.175, .175, .035, 10), K.mat(0xb02a24), 0, 1.63, -.02, m.g); }
      { const x = -10.5, z = -97, h = maa(x, z), MU = K.mat(0x2a2a2e); K.box(x - .25, h - .2, z - .25, x + .25, h + .55, z + .25, K.mat(0x6a4a30)); K.box(x - .4, h + .55, z - .14, x + .4, h + .78, z + .14, MU, false); K.mesh(new T.ConeGeometry(.12, .35, 6), MU, x - .55, h + .68, z).rotation.z = PI / 2;
        const sepp = K.inimene({ x: -11.6, z: -97, y: maa(-11.6, -97), a: PI / 2, nimi: 'sepp Ivvan', pose: 'tootab', jutt: ['raud tahab kuuma pead', 'hobust pole, raud on', 'löö siis, kui küsitakse', 'sõlge ma ei tee, see on hõbe'], look: { top: 0x5a4a3a, hair: 0x8a8a8a, age: 60 } });
        K.tegu({ id: 'sepp', x, z: z + 1.2, y: h, r: 1.3, label: 'Löö haamriga', fn: () => { const g = G(), n = o.sepp = (o.sepp || 0) + 1; g.fx?.('hit'); g.say(sepp, ['KÕLL', 'mööda. alasi on suurem', 'juba peaaegu nael', 'see on nüüd kõver nael'][(n - 1) % 4], 2); if (n == 4) g.add(90, 'tagusid kõvera naela'); } }); }
      { const x = -1.2, z = -79.6, h = maa(x, z), SA = K.mat(0xa85a34); K.box(x - .45, h - .2, z - .45, x + .45, h + .6, z + .45, K.mat(0x6a4a30)); K.mesh(K.cyl(.34, .34, .06, 14), K.mat(0x8a8a86), x, h + .64, z); const pott = K.lahti(K.mesh(new T.LatheGeometry([[0, 0], [.13, 0], [.2, .14], [.12, .28], [.15, .34]].map(q => new T.Vector2(...q)), 9), SA, x, h + .67, z));
        for (let i = 0; i < 6; i++) { const X = -3.9 + i * .42, Z = -80.6 + i * -.02, g = maa(X, Z); K.mesh(K.cyl(.1, .14, .24 + (i % 3) * .08, 9), SA, X, g + .15, Z); }
        let keerab = 0; K.tick(dt => { if (keerab > 0) { keerab -= dt; pott.rotation.y += dt * 9; pott.scale.y = 1 + Math.sin(keerab * 3) * .35; } else pott.scale.y = 1; });
        K.tegu({ id: 'savi', x, z: z + 1.3, y: h, r: 1.3, label: 'Keera savipotti', fn: () => { const g = G(), n = o.savi = (o.savi || 0) + 1; keerab = 4; g.say(g.P, 'näpud on mudased', 1.8); g.hiljem?.(4, () => g.say(g.P, K.pick(['see on tuhatoos', 'pott? pigem lapik', 'ema oleks uhke']), 2.4)); if (n == 1) g.add(70, 'keerasid savipoti'); } }); }
      { const [x, z] = paik(HOONED[6]).at(4, -6.6), h = maa(x, z); K.box(x - .5, h - .2, z - 1.2, x + .5, h + .8, z + 1.2, K.mat(0x8a6a48)); for (let i = 0; i < 5; i++) K.box(x - .3, h + .8, z - 1.05 + i * .45, x + .3, h + .9, z - .75 + i * .45, K.mat([0xb02a24, 0xf4f0e6, 0x2a2a30, 0xc8a050, 0x4a6a8a][i]), false);
        const mm = K.inimene({ x: x - 1, z, y: maa(x - 1, z), a: PI / 2, nimi: 'käsitöömemm Anne', pose: 'seisab', jutt: ['vöö on käsitsi kootud', 'punane kaitseb halva eest', 'kinnas sobib ka juulis', 'rehi on nüüd pood'], look: { top: 0x7a2a28, hair: 0xd8d8d8, age: 72, female: 1 } });
        K.tegu({ id: 'voo', x: x + 1.2, z, y: h, r: 1.3, label: 'Osta vöö (7 €)', fn: () => { const g = G(); if (!g.maksa?.(7)) return g.say(mm, 'vöö ootab, rahakott magab', 2.4); g.say(g.P, 'püksid püsivad nüüd', 2.2); if (!o.voo) { o.voo = 1; g.add(90, 'ostsid Seto vöö'); } } }); }
      P.lopp();
    },
    kauge(K) { const h = World.ground(174172, 159808) - K.g.position.y, P = Pliiats(K); for (const i of [0, 1, 3, 6, 7]) hoone(P, HOONED[i], h, false); P.lopp(); },
    sees: {
      tare: { h: 3.2, valgus: { taevas: 0xfff0d4, maa: 0x6a4a30 }, tee(K) {
        pildid(K); const o = K.o, G = () => K.G, PU = K.mat(0xa8845a), TU = K.mat(0x3a2a1c), VA = K.mat(0xf0ebe0), PU2 = K.mat(0xb02a24), MU = K.mat(0x1c1a20);
        K.box(-5, -.2, 0, 5, 0, 8, K.mat(0x8a6a48), false); K.pind(-5, 0, 5, 8); K.box(-5, 3.2, 0, 5, 3.35, 8, K.mat(0x6a4a32), false); for (const z of [2, 4, 6]) K.box(-5, 3.02, z - .1, 5, 3.2, z + .1, TU, false);
        K.sein(-5.1, 0, -5.1, 8, { h: 3.2, m: PALK, aken: [[2, 1, 1, 2.1], [5.5, 1, 1, 2.1]] }); K.sein(5.1, 8, 5.1, 0, { h: 3.2, m: PALK, aken: [[5, 1, 1, 2.1]] }); K.sein(-5, 8.1, 5, 8.1, { h: 3.2, m: PALK, aken: [[3, 1, 1, 2.1]] }); K.sein(5, -.1, -5, -.1, { h: 3.2, m: PALK, uks: [[5, 1.2]] });
        K.uks(0, .1, 0, { to: null, label: 'Mine õue', w: 1.2 }); K.box(-.6, 0, -.17, .6, 2.1, -.11, TU, false); K.box(.3, 1, -.11, .4, 1.1, -.06, MU, false);
        K.box(2.6, 0, .1, 4.9, 1.5, 2.8, VA); K.box(3.8, 1.5, .1, 4.9, 3.2, 1.2, VA); K.box(2.56, .5, 1, 2.62, 1.05, 1.7, MU, false); const tuli = K.lahti(K.mesh(new T.ConeGeometry(.16, .35, 6), K.mat(0xffa030, { emissive: 0xd05010 }), 2.55, .7, 1.35)); K.tick((dt, t) => { tuli.scale.y = 1 + Math.sin(t * 6) * .2; });
        K.box(-4.1, .74, 5.2, -2.3, .82, 6.9, PU); K.box(-3.3, 0, 5.9, -3.1, .74, 6.2, TU, false);
        K.box(-4.95, .4, 4.6, -4.5, .48, 7.9, PU); K.box(-4.5, .4, 7.4, -2, .48, 7.9, PU); K.iste(-4.7, 5.8, PI / 2, { h: .48 }); K.iste(-3.2, 7.65, PI, { h: .48 });
        for (const [x, z, r] of [[-3.6, 6, .16], [-2.8, 6.4, .12], [-2.9, 5.6, .2]]) K.mesh(K.cyl(r, r * .8, .1, 10), K.mat(0xa85a34), x, .87, z);
        K.box(-4.98, 1.9, 7.2, -4.9, 2.5, 7.6, K.mat(0xc8a050), false); K.box(-4.88, 2, 7.28, -4.86, 2.4, 7.52, K.mat(0x7a3a20), false); K.box(-4.96, 1.5, 6.9, -4.93, 1.92, 7.15, VA, false); K.box(-4.96, 1.5, 7.65, -4.93, 1.92, 7.9, VA, false); for (const z of [6.9, 7.65]) K.box(-4.95, 1.56, z, -4.92, 1.66, z + .25, PU2, false);
        for (const [x, z, sar] of [[1, 7.3, 0x22222c], [2.6, 7.3, 0x7a1e1e]]) { K.mesh(K.cyl(.22, .42, 1.05, 10), K.mat(sar), x, .55, z); K.mesh(K.cyl(.19, .23, .55, 10), VA, x, 1.35, z); for (const y of [.14, .24]) K.mesh(K.cyl(.41 - y * .18, .42 - y * .17, .05, 10), PU2, x, y, z); for (const q of [-.27, .27]) { K.mesh(new T.BoxGeometry(.12, .6, .12), VA, x + q, 1.25, z); K.mesh(new T.BoxGeometry(.125, .12, .125), PU2, x + q, 1.05, z); } K.mesh(K.sph(.13, 10, 8), K.mat(0xd8c8a8), x, 1.8, z); K.mesh(K.cyl(.14, .15, .12, 10), VA, x, 1.9, z); K.mesh(K.cyl(.155, .155, .04, 10), PU2, x, 1.87, z); const s = new T.Group(); solg(K, s, 0, 0, .11); s.position.set(x, 1.32, z - .23); s.rotation.y = PI; K.g.add(s); for (let i = 0; i < 9; i++) { const u = (i - 4) / 4; K.mesh(K.sph(.026, 6, 4), K.mat(0xd8dce4), x + u * .16, 1.55 - (1 - u * u) * .12, z - .2 - (1 - u * u) * .02); } K.ring(x, z, .42, 0, 1.9); }
        K.box(-4.8, 0, 1, -3.9, .6, 2.6, K.mat(0x5a3a22)); for (const z of [1.3, 2.3]) K.box(-4.82, 0, z - .06, -3.88, .62, z + .06, MU, false);
        for (const x of [3.5, 4.8]) for (const z of [4.2, 5.8]) K.box(x - .06, 0, z - .06, x + .06, 1.4, z + .06, TU, false); for (const z of [4.2, 5.8]) K.box(3.5, 1.34, z - .06, 4.8, 1.44, z + .06, TU, false); K.box(3.55, .8, 4.3, 4.75, .83, 5.7, VA, false); for (let i = 0; i < 5; i++) K.box(3.55, .835, 4.4 + i * .28, 4.75, .84, 4.48 + i * .28, PU2, false); K.takista(3.4, 0, 4.1, 4.9, 1.4, 5.9);
        K.valgus(0, 2.8, 3, 0xffd8a0, 7, 10); K.valgus(-3.4, 2.6, 6.4, 0xffc880, 5, 7); K.valgus(2, 1.2, 1.4, 0xff9040, 3, 4);
        const taat = K.inimene({ x: -1, z: 6.6, a: PI - .3, nimi: 'peremees Vassil', pose: 'seisab', jutt: ['istu, jalad on pikad küll', 'ahju peal magab vanim', 'nurgas olgu vaikus', 'leelot lauldakse mitmekesi', 'kangas valmib talve jooksul'], look: { top: 0xf0ece0, hair: 0xb0a898, age: 70 } });
        K.tegu({ id: 'solg', x: 1.8, z: 6, r: 1.4, label: () => soled.length ? 'Pane sõlg tagasi' : 'Proovi sõlge', fn: () => { const g = G(); if (soled.length) { maha(); return g.say(g.P, 'hoidsin hästi', 2); } const m = g.ALL?.[g.who]?.m; if (!m) return; soled = solg(K, m.torso, .08, .25, .12); g.say(g.P, 'kaalub nagu õllekruus', 2.4); g.hiljem?.(2.5, () => g.say(taat, 'kanna uhkusega, pärast tagasi', 2.6)); if (!o.solg) { o.solg = 1; g.add(100, 'proovisid Seto sõlge'); } } });
        K.tegu({ id: 'ahi', x: 1.9, z: 1.9, r: 1.3, label: 'Soojenda käsi', fn: () => { const g = G(); g.say(g.P, K.pick(['oi kui hea', 'ahi on parem kui opeli soojendus', 'tahaks siia magama']), 2.4); if (!o.ahi) { o.ahi = 1; g.add(30, 'soojendasid käsi Seto ahju juures'); } } });
        K.tegu({ id: 'leelo', x: -1.2, z: 4.6, r: 1.4, label: 'Palu leelot laulda', fn: () => { const g = G(); g.fx?.('choir'); g.say(taat, 'eestütleja alustab, koor vastab', 2.6); g.hiljem?.(2.8, () => g.say(g.P, K.pick(['nahk läks kananahale', 'ma ei julge segada', 'see jääb kõrvu']), 2.6)); if (!o.leelo) { o.leelo = 1; g.add(90, 'kuulasid leelot'); } } });
      } },
      tsaimaja: { h: 4, valgus: { taevas: 0xfff4e0, maa: 0x7a5a3a }, tee(K) {
        pildid(K); const o = K.o, G = () => K.G, PU = K.mat(0xa8845a), TU = K.mat(0x4a3420), VA = K.mat(0xf0ebe0), PU2 = K.mat(0xb02a24), SA = K.mat(0xa85a34);
        K.box(-6, -.2, 0, 6, 0, 10, K.mat(0x8a6a48), false); K.pind(-6, 0, 6, 10); K.box(-6, 4, 0, 6, 4.15, 10, K.mat(0x6a4a32), false);
        K.sein(-6.1, 0, -6.1, 10, { h: 4, m: PALK, aken: [[2.5, 1.4, 1, 2.4], [6.5, 1.4, 1, 2.4]] }); K.sein(6.1, 10, 6.1, 0, { h: 4, m: PALK, aken: [[3.5, 1.4, 1, 2.4], [7.5, 1.4, 1, 2.4]] }); K.sein(-6, 10.1, 6, 10.1, { h: 4, m: PALK }); K.sein(6, -.1, -6, -.1, { h: 4, m: PALK, uks: [[6, 1.4]], uksH: 2.4 });
        K.uks(0, .1, 0, { to: null, label: 'Mine õue', w: 1.4 }); K.box(-.7, 0, -.17, .7, 2.4, -.11, TU, false); K.box(.4, 1.1, -.11, .5, 1.2, -.06, VA, false);
        K.box(-3, 0, 8, 3, 1.05, 8.7, PU); K.box(-3.1, 1.05, 7.9, 3.1, 1.12, 8.8, TU, false); K.box(-3, .7, 7.97, 3, .85, 8, VA, false); for (let i = 0; i < 20; i++) K.box(-2.9 + i * .3, .73, 7.95, -2.76 + i * .3, .82, 7.97, PU2, false); K.takista(-6, 0, 8.2, -3, 2, 8.5); K.takista(3, 0, 8.2, 6, 2, 8.5);
        K.mesh(K.cyl(.24, .28, .45, 12), K.mat(0xc8ccd4), -2.2, 1.35, 8.35); K.mesh(K.cyl(.08, .2, .14, 10), K.mat(0xc8ccd4), -2.2, 1.64, 8.35); for (let i = 0; i < 4; i++) K.mesh(K.cyl(.1, .08, .1, 9), SA, -1 + i * .35, 1.17, 8.2); K.mesh(K.cyl(.22, .22, .12, 14), K.mat(0xf4e8b0), 1.2, 1.18, 8.3); for (let i = 0; i < 3; i++) K.mesh(K.cyl(.2, .2, .06, 8), K.mat(0xd89848), 2.2, 1.15 + i * .07, 8.3);
        for (const [x, z] of [[-3.6, 2.8], [3.6, 2.8], [-3.6, 6], [3.6, 6]]) { K.box(x - .8, .74, z - .5, x + .8, .8, z + .5, VA); K.box(x - .81, .72, z - .14, x + .81, .805, z + .14, PU2, false); K.box(x - .1, 0, z - .1, x + .1, .74, z + .1, TU, false); for (const s of [-1, 1]) { K.box(x - .75, .4, z + s * .85 - .17, x + .75, .46, z + s * .85 + .17, PU); K.box(x - .65, 0, z + s * .85 - .06, x + .65, .4, z + s * .85 + .06, TU, false); K.iste(x, z + s * .85, s < 0 ? 0 : PI, { h: .46 }); } K.mesh(K.cyl(.14, .1, .1, 10), SA, x - .3, .85, z); K.mesh(K.cyl(.06, .05, .12, 8), SA, x + .35, .86, z + .1); }
        K.valgus(0, 3.4, 3, 0xffe2b8, 9, 12); K.valgus(0, 3.2, 8, 0xffd8a0, 7, 9);
        const naine = K.inimene({ x: 0, z: 9.3, a: PI, nimi: 'kokk Darja', pose: 'seisab', jutt: ['sõir on täna tehtud', 'külm supp ehk suulliim', 'piirak tuleb kohe ahjust', 'savikausist maitseb parem', 'kõht täis, siis räägime'], look: { top: 0xf4f0e6, hair: 0x4a3020, age: 40, female: 1 } }); solg(K, naine.g, 1.18, .2, .09);
        K.inimene({ x: 3.6, z: 6.85, a: PI, nimi: 'külaline Toivo', pose: 'istub', jutt: ['kolmas kausitäis', 'ma tulin ainult teele', 'siit ei taha ära minna'], look: { top: 0x3a5a7a, hair: 0x9a9a9a, age: 63 } });
        [['soir', -2, 'Söö sõira (3 €)', 3, 'krudiseb hamba all, hea', 'sõid Seto sõira'], ['piirak', 0, 'Söö piirakat (2 €)', 2, 'vanaema tase', 'sõid Seto piirakut'], ['tsai', 2, 'Joo tsäid (1 €)', 1, 'metsa maitse, soe kõht', 'jõid tsäid'], ['hansa', -3.4, 'Võta hansat (4 €)', 4, 'oi, see on kange', 'proovisid hansat']].forEach(([id, x, label, hind, utle, tegi]) => K.tegu({ id, x: x < -3 ? -5 : x, z: x < -3 ? 7.6 : 7.3, r: .95, label, fn: () => { const g = G(); if (!g.maksa?.(hind)) return g.say(naine, 'raha enne, kõht pärast', 2.4); g.fx?.('gulp'); if (g.S) g.S.drunk = Math.max(0, Math.min(100, (g.S.drunk || 0) + (id == 'hansa' ? 14 : -6))); g.say(g.P, utle, 2.4); if (!o[id]) { o[id] = 1; g.add(50, tegi); } } }));
        K.mesh(K.cyl(.12, .2, .5, 10), K.mat(0x8ab0a0), -5.4, 1.25, 8.35); K.box(-5.8, 0, 8.1, -5, 1, 8.6, PU);
      } }
    }, tapp: []
  });
}
