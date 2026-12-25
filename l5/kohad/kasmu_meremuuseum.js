// Käsmu meremuuseum: the long beige house with white cornices by the bay, anchors and boats in the yard, the little white wooden lighthouse on the shore; inside the captains' room with knots and the boat room. Frame: the middle of the house, +z the path and the porch, -z the sea, +x east-south-east.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, A = -.482;
  const tyk = list => { const p = []; for (const q of list) for (const k of q.length == 3 ? [0, 1, 2] : [0, 1, 2, 0, 2, 3]) p.push(...q[k]); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); return g; };
  // a boat: hull of planks, len along x, standing on 0
  const paat = (K, x, y, z, a, len, col, sees, kummuli) => {
    const n = 8, W = i => Math.sin(Math.min(1, (i + .6) / (n * .62)) * H2) * (i > n - 2 ? (n - i) / 2 : 1) * len * .17, S = i => -len / 2 + i * len / n, Y = i => i > n - 2 ? (i - n + 2) * .16 : 0, q = [], p = [], s = [];
    for (let i = 0; i < n; i++) for (const k of [-1, 1]) { const top = j => [S(j), .65 + Y(j), k * W(j)], low = j => [S(j), .08, k * W(j) * .5], f = [low(i), low(i + 1), top(i + 1), top(i)]; q.push(k > 0 ? f : [f[1], f[0], f[3], f[2]]); p.push(k > 0 ? [f[1], f[0], f[3], f[2]] : f); if (k > 0) s.push([[S(i), .08, W(i) * .5], [S(i), .08, -W(i) * .5], [S(i + 1), .08, -W(i + 1) * .5], [S(i + 1), .08, W(i + 1) * .5]]); }
    const t = [[S(0), .08, -W(0) * .5], [S(0), .08, W(0) * .5], [S(0), .65, W(0)], [S(0), .65, -W(0)]]; q.push(t); p.push([t[1], t[0], t[3], t[2]]);
    const g = new T.Group(); g.position.set(x, y, z); g.rotation.order = 'YXZ'; g.rotation.y = a; if (kummuli) { g.rotation.x = PI; g.position.y = y + .72; }
    for (const [l, c] of [[q.concat(s), col], [p.concat(s.map(f => [f[3], f[2], f[1], f[0]])), sees]]) g.add(new T.Mesh(tyk(l), K.mat(c)));
    if (!kummuli) for (const u of [-len * .2, len * .12]) { const m = new T.Mesh(new T.BoxGeometry(.28, .05, len * .3), K.mat(0xc8a878)); m.position.set(u, .46, 0); g.add(m); }
    K.g.add(g); return g;
  };
  const ankur = (K, x, y, z, a, h, col = 0x222428) => { const g = new T.Group(); g.position.set(x, y, z); g.rotation.y = a; const lisa = (geo, u, v, r = 0) => { const m = new T.Mesh(geo, K.mat(col)); m.position.set(u, v, 0); m.rotation.z = r; g.add(m); }; lisa(new T.BoxGeometry(h * .09, h, h * .09), 0, h / 2); lisa(new T.BoxGeometry(h * .6, h * .07, h * .07), 0, h * .82); lisa(new T.TorusGeometry(h * .11, h * .03, 5, 10), 0, h * 1.08); lisa(new T.TorusGeometry(h * .38, h * .05, 5, 12, PI), 0, h * .42, PI); for (const s of [-1, 1]) lisa(new T.ConeGeometry(h * .1, h * .2, 4), s * h * .38, h * .48); K.g.add(g); };
  const kulg = (K, x, y, z, n) => { for (let i = 0; i < n; i++) { const m = K.mesh(new T.SphereGeometry(.17, 8, 6), K.mat(i % 2 ? 0xd8462a : 0xf0ead8), x + i * .38, y, z); m.scale.y = 1.15; } };
  const silt = (K, t, w, h, x, y, z, a = 0, q = { bg: '#2a3a48', fg: '#f0ead8' }) => { const s = K.silt(t, w, h, q); s.position.set(x, y, z); s.rotation.y = a; };

  Koht({
    id: 'kasmu_meremuuseum', nimi: 'Käsmu meremuuseum', x: 66516, z: -21020, a: A, r: 90, kaugus: 450, etak: [519361, 9072355], takso: [66498, -20981, A], tapp: [],
    kauge(K) { K.mesh(new T.CylinderGeometry(1, 1.6, 7, 4), K.mat(0xf2f0e8), 57, -.5, -53); K.mesh(new T.ConeGeometry(1.5, 1.2, 4), K.mat(0xa8362a), 57, 4.4, -53); },
    valis(K) {
      const c = K.mat, G = () => K.G, o = K.o, W = K.G?.W;
      const maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      const B = (x0, y0, z0, x1, y1, z1, m, s = false) => K.box(x0, y0, z0, x1, y1, z1, typeof m == 'number' ? c(m) : m, s);
      const BEEZ = 0xd9c49a, VALGE = 0xf2efe4, KATUS = 0x4a4642, KIVI = 0x8f8a80, PUIT = 0x6a4a30, H = 3.6;
      // the three parts of the house
      const osad = [[-18.8, -7.2, 19.6, 7.1, H, 2.6], [-23.5, -4.35, -18.8, 3.6, 3, 1.6], [-1.6, 7.1, 3.4, 10.1, 3.2, 1.3]];
      for (const [x0, z0, x1, z1, h] of osad) { B(x0, -1.6, z0, x1, .45, z1, KIVI); B(x0 + .03, .45, z0 + .03, x1 - .03, h, z1 - .03, BEEZ); B(x0 - .15, h - .3, z0 - .15, x1 + .15, h, z1 + .15, VALGE); B(x0 - .02, .45, z0 - .02, x1 + .02, .55, z1 + .02, VALGE); for (const x of [x0, x1]) for (const z of [z0, z1]) B(x - .18, .45, z - .18, x + .18, h - .3, z + .18, VALGE); K.takista(x0, -1.6, z0, x1, h, z1); }
      // hipped roofs, dark tin with seams
      const lagi = (x0, z0, x1, z1, y, h) => { const zm = (z0 + z1) / 2, d = (z1 - z0) / 2, a = [x0 - .4, y, z1 + .4], b = [x1 + .4, y, z1 + .4], e = [x1 + .4, y, z0 - .4], f = [x0 - .4, y, z0 - .4], p = [x0 + d * .8, y + h, zm], q = [x1 - d * .8, y + h, zm]; K.mesh(tyk([[a, b, q, p], [e, f, p, q], [b, e, q], [f, a, p]]), c(KATUS)); K.mesh(tyk([[a, f, e, b]]), c(0x302c28)); B(p[0], y + h - .02, zm - .1, q[0], y + h + .1, zm + .1, 0x34302c); };
      lagi(-18.8, -7.2, 19.6, 7.1, H, 2.6); lagi(-23.5, -4.35, -19.6, 3.6, 3, 1.6);
      // the porch has a gable of its own
      { const y = 3.2, a = [-1.95, y, 10.45], b = [3.75, y, 10.45], m = [.9, y + 1.5, 10.45], u = [.9, y + 1.5, 6], d = [-1.95, y, 6], e = [3.75, y, 6]; K.mesh(tyk([[d, a, m, u], [b, e, u, m]]), c(KATUS)); K.mesh(tyk([[a, b, m]]), c(BEEZ)); B(-1.95, y - .06, 10.4, 3.75, y + .08, 10.52, VALGE); }
      for (const x of [-11, 8, 14]) { B(x - .4, 4.6, -.5, x + .4, 6.9, .5, 0x9a5a44); B(x - .48, 6.9, -.58, x + .48, 7.02, .58, 0x34302c); }
      // tall windows with white surrounds
      const aken = (x, z, n) => { const k = (u, y0, y1, w, t, col) => K.kastR(x + u * Math.cos(n) + t * Math.sin(n), z - u * Math.sin(n) + t * Math.cos(n), n, w / 2, .03, y0, y1, c(col), false); k(0, 1.05, 2.8, 1.3, .02, VALGE); k(0, 1.18, 2.67, 1.04, .04, 0x2e3f4c); k(0, 1.18, 2.67, .07, .06, VALGE); k(0, 2.18, 2.25, 1.04, .065, VALGE); k(0, .95, 1.07, 1.5, .08, VALGE); k(0, 2.82, 2.95, 1.45, .06, VALGE); };
      for (const x of [-16.5, -13.2, -9.9, -6.6, -3.6, 5.6, 8.9, 12.2, 15.5, 18]) aken(x, 7.1, 0); for (let x = -16.5; x < 19; x += 3.45) aken(x, -7.2, PI); for (const z of [-3.6, 0, 3.6]) aken(19.6, z, H2); aken(-23.5, -.4, -H2); aken(-1.6, 8.6, -H2); aken(3.4, 8.6, H2);
      // the door, the steps, the signs
      B(.15, 0, 10.1, 1.65, 2.55, 10.16, VALGE); B(.3, 0, 10.14, 1.5, 2.4, 10.19, 0x35566a); B(1.32, 1.1, 10.19, 1.4, 1.2, 10.24, 0xc8a040); B(-.3, -.4, 10.1, 2.1, .1, 11.2, KIVI);
      silt(K, 'MEREMUUSEUM', 2.8, .42, .9, 2.9, 10.56);
      K.uks(.9, 10.15, 0, { to: 'saal', label: 'Astu muuseumi', w: 1.4 });
      // the yard: anchors, buoys, boats, the flagpole, the bell, big stones
      for (const [x, z, a, h] of [[-5, 12, .3, 1.9], [6.5, 11.5, -.5, 1.4], [-15, -11, 2.6, 2.3]]) { const y = maa(x, z); ankur(K, x, y - .05, z, a, h); K.ring(x, z, h * .3, y - 1, y + h); }
      { const x = -10, z = 13, y = maa(x, z); paat(K, x, y, z, .15, 5, 0x2a5a74, 0x8a6a48, true); K.takista(x - 2.5, y - .5, z - .85, x + 2.5, y + .75, z + .85);
        K.tegu({ id: 'kummuli', x: x, z: z + 1.6, y, r: 1.5, label: 'Koputa paadile', fn() { G().say(G().P, K.pick(['keegi magab all', 'õõnes, nagu mu pea', 'all on kellegi kummikud']), 2.4); } }); }
      { const x = 13, z = -15, y = maa(x, z); paat(K, x, y, z, -.3, 6, 0xa8362a, 0xc8a878); K.takista(x - 3, y - .5, z - 1, x + 3, y + .7, z + 1); }
      kulg(K, 11.2, maa(12, 11) + .2, 11, 6);
      { const x = -20, z = 10, y = maa(x, z); K.mesh(new T.CylinderGeometry(.05, .09, 8, 6), c(VALGE), x, y + 4, z); for (const [i, col] of [[0, 0x2a68b8], [1, 0x1c1c20], [2, VALGE]]) B(x + .06, y + 7.8 - (i + 1) * .3, z - .02, x + 1.46, y + 7.8 - i * .3, z + .02, col); K.ring(x, z, .12, y - 1, y + 6); }
      { const x = 8, z = 14, y = maa(x, z); for (const u of [-.45, .45]) B(x + u - .06, y - .2, z - .06, x + u + .06, y + 2, z + .06, PUIT, true); B(x - .55, y + 2, z - .08, x + .55, y + 2.12, z + .08, PUIT); K.mesh(new T.CylinderGeometry(.1, .26, .4, 10), c(0xb08830), x, y + 1.7, z);
        K.tegu({ id: 'kell', x, z: z + 1, y, r: 1.2, label: 'Löö laevakella', fn() { const g = G(), n = o.kell = (o.kell || 0) + 1; g.fx('clank'); g.say(g.P, ['KÕLL', 'kõik mehed tekile', 'keegi karjus: söök', 'naaber paneb akna kinni'][(n - 1) % 4], 2.4); if (n == 1) g.add(20, 'lõid Käsmu laevakella'); } }); }
      for (const [x, z, s] of [[-27, -14, 1.3], [4, -24, 1.7], [30, -10, 1], [46, -44, 2.1], [63, -47, 1.2], [-8, -30, 2.4]]) { const y = maa(x, z); const k = K.mesh(new T.IcosahedronGeometry(s, 0), c(0x84807a), x, y + s * .3, z); k.scale.y = .65; K.ring(x, z, s * .85, y - 1, y + s); }
      { const y = maa(5, 17); for (const u of [-.6, .6]) B(5 + u - .04, y, 16.96, 5 + u + .04, y + 1.5, 17.04, PUIT, true); silt(K, 'KÄSMU\nKAPTENITE KÜLA', 1.6, .7, 5, y + 1.25, 17.05, 0, { bg: '#e8e0c8', fg: '#22384a' }); }
      // benches looking at the sea
      for (const x of [-2, 2.4]) { const z = -15, y = maa(x, z); B(x - .9, y + .4, z - .25, x + .9, y + .47, z + .25, 0x35566a); B(x - .9, y + .55, z + .22, x + .9, y + .95, z + .3, 0x35566a); for (const u of [-.75, .75]) B(x + u - .05, y - .2, z - .2, x + u + .05, y + .4, z + .2, KATUS); K.takista(x - .9, y - .5, z - .25, x + .9, y + .45, z + .3); K.iste(x, z, PI, { h: .47, y }); }
      // the lighthouse: a tapering white wooden tower with a red hat, the lamp turns slowly
      const MX = 57, MZ = -53, m0 = maa(MX, MZ), sil = (r0, r1, y0, y1, col, n = 4) => K.mesh(new T.CylinderGeometry(r1, r0, y1 - y0, n), c(col), MX, m0 + (y0 + y1) / 2, MZ).rotation.y = PI / 4;
      sil(2.6, 2.5, -.8, .5, KIVI); sil(2.25, 1.35, .5, 6.2, VALGE); sil(1.85, 1.85, 6.2, 6.4, PUIT); sil(.75, .75, 6.4, 7.6, 0x35485a, 8); sil(1.15, .05, 7.6, 8.8, 0xa8362a, 8);
      for (let y = 1.2; y < 6; y += .55) sil(2.27 - (y - .5) * .158, 2.27 - (y - .5) * .158, y, y + .04, 0xcfccc2);
      for (const u of [-1.2, 1.2]) for (const v of [-1.2, 1.2]) B(MX + u - .04, m0 + 6.4, MZ + v - .04, MX + u + .04, m0 + 7.2, MZ + v + .04, 0x2a2a2a); for (const s of [-1.2, 1.2]) { B(MX - 1.2, m0 + 7.16, MZ + s - .04, MX + 1.2, m0 + 7.22, MZ + s + .04, 0x2a2a2a); B(MX + s - .04, m0 + 7.16, MZ - 1.2, MX + s + .04, m0 + 7.22, MZ + 1.2, 0x2a2a2a); }
      B(MX - .45, m0 + .5, MZ + 1.55, MX + .45, m0 + 2.3, MZ + 1.66, 0x35566a); K.ring(MX, MZ, 1.8, m0 - 1, m0 + 6);
      const lamp = K.lahti(K.mesh(new T.BoxGeometry(.5, .45, .5), c(0x8a8668), MX, m0 + 7, MZ)), kiir = K.lahti(K.mesh(new T.BoxGeometry(14, .12, .5), c(0xfff4c0, { emissive: 0xfff0b0, transparent: true, opacity: .22 }), MX, m0 + 7, MZ)); kiir.visible = false;
      let poleb = 0;
      K.tick((dt) => { if (poleb > 0) { poleb -= dt; kiir.rotation.y += dt * .7; lamp.rotation.y += dt * .7; kiir.visible = poleb > 0; lamp.scale.setScalar(poleb > 0 ? 1.5 : 1); } });
      K.tegu({ id: 'majakas', x: MX - .7, z: MZ + 2.8, y: m0, r: 1.6, label: 'Süüta majakas', fn() { const g = G(); poleb = 25; g.say(g.P, K.pick(['laevad, siia', 'PÕLEB', 'naaber arvab et pidu']), 2.4); if (!o.majakas) { o.majakas = 1; g.add(90, 'süütasid Käsmu majaka'); } } });
      K.tegu({ id: 'vaata', x: MX + 1.4, z: MZ + 2.6, y: m0, r: 1.4, label: 'Roni majakasse', fn() { const g = G(), [X, Z] = K.linna(MX, MZ - .9), y = K.g.position.y + m0 + 6.4; g.P.sc = { x: X, y, z: Z, face: A + PI, out: [g.P.p.x, g.P.p.y, g.P.p.z, g.P.face], majakas: 1, pose() {}, cam: [A, .22, 5] }; g.say(g.P, K.pick(['Soome paistab. või udu', 'meri on suur', 'ma olen nüüd majakavaht']), 3); } });
      K.tegu({ id: 'alla', sc: 1, x: MX, z: MZ, y: m0, r: 9, on: () => !!G().P.sc?.majakas, label: 'Tule alla', fn() { const g = G(), q = g.P.sc.out; g.P.sc = null; g.P.p.set(q[0], q[1], q[2]); } });
    },
    sees: {
      // the captains' room: ship models, the wheel, charts, the knot board
      saal: {
        h: 3.3, tee(K) {
          const c = K.mat, G = () => K.G, o = K.o, H = 3.3, X0 = -1.4, X1 = 19.2, Z0 = -6.8, Z1 = 6.8, SEIN = 0xd9d0bc, PUIT = 0x7a5232, TUME = 0x3e2a1a, VALGE = 0xf2efe4;
          const B = (x0, y0, z0, x1, y1, z1, m, s = false) => K.box(x0, y0, z0, x1, y1, z1, typeof m == 'number' ? c(m) : m, s);
          K.pind(X0, Z0, X1, Z1, 0); K.pind(X0, Z1 - .1, 3.2, 10, 0);
          B(X0, -.2, Z0, X1, 0, Z1, 0x8a6844); B(X0, -.2, Z1, 3.2, 0, 10, 0x8a6844); for (let x = X0 + .4; x < X1; x += .45) B(x, 0, Z0, x + .012, .004, Z1, TUME);
          B(X0, H, Z0, X1, H + .15, Z1, 0xece6d8); B(X0, H, Z1, 3.2, H + .15, 10, 0xece6d8); for (let x = 2; x < X1; x += 3.4) B(x - .1, H - .18, Z0, x + .1, H, Z1, TUME);
          for (const [x0, z0, x1, z1] of [[X0 - .2, Z0 - .2, X0, 10.2], [X0, Z0 - .2, X1 + .2, Z0], [X1, Z0, X1 + .2, Z1 + .2], [3.2, Z1, X1, Z1 + .2], [3.2, Z1, 3.4, 10.2], [X0, 10, 3.2, 10.2]]) { B(x0, 0, z0, x1, H, z1, SEIN, true); B(x0 - .012, 0, z0 - .012, x1 + .012, .9, z1 + .012, PUIT); }
          K.uks(.9, 9.95, PI, { to: null, label: 'Mine õue', w: 1.3 }); B(.3, 0, 9.96, 1.5, 2.4, 9.99, 0x35566a);
          K.uks(X0 + .06, 1.5, H2, { to: 'paadid', label: 'Mine paadituppa', w: 1.3 }); B(X0, 0, .85, X0 + .03, 2.3, 2.15, 0x5a3a22); B(X0 + .03, 1.05, 1.9, X0 + .07, 1.15, 2, 0xc8a040);
          // windows
          const vesi = c(0xbcd8e4, { emissive: 0x5a7a8a }), aken = (x, z, n) => { const k = (u, y0, y1, w, t, m) => K.kastR(x + u * Math.cos(n) + t * Math.sin(n), z - u * Math.sin(n) + t * Math.cos(n), n, w / 2, .02, y0, y1, m, false); k(0, 1.05, 2.75, 1.3, .03, c(VALGE)); k(0, 1.15, 2.65, 1.1, .05, vesi); k(0, 1.15, 1.6, 1.1, .07, c(0x4a6a80, { emissive: 0x1a2a3a })); k(0, 1.15, 2.65, .06, .09, c(VALGE)); k(0, 2.1, 2.16, 1.1, .095, c(VALGE)); };
          for (const x of [5.6, 8.9, 12.2, 15.5]) aken(x, Z1, PI); for (const x of [2, 5.45, 8.9, 12.35, 15.8]) aken(x, Z0, 0); for (const z of [-3.6, 3.6]) aken(X1, z, -H2);
          for (const x of [4, 11, 16.5]) for (const z of [-2.5, 2.5]) { B(x - .02, 2.75, z - .02, x + .02, H, z + .02, TUME); B(x - .17, 2.55, z - .17, x + .17, 2.78, z + .17, c(0xffe0a0, { emissive: 0xd8a040 })); }
          for (const [x, z] of [[4, 0], [11, 0], [16.5, 0]]) K.valgus(x, 2.6, z, 0xffe4bc, 6, 10);
          // ship models in cases
          const laevuke = (x, z, col, masts) => { B(x - .75, 0, z - .35, x + .75, .9, z + .35, PUIT, true); B(x - .5, 1.02, z - .14, x + .45, 1.22, z + .14, col); K.mesh(new T.ConeGeometry(.14, .35, 4), c(col), x + .6, 1.12, z).rotation.z = -H2; B(x - .5, 1.22, z - .14, x + .5, 1.25, z + .14, 0xc8a878); for (let i = 0; i < masts; i++) { const u = x - .32 + i * .7 / Math.max(1, masts - 1); B(u - .012, 1.25, z - .012, u + .012, 2, z + .012, TUME); for (const [y, w] of [[1.42, .26], [1.7, .2]]) B(u - .008, y, z - w, u + .008, y + .22, z + w, VALGE); } B(x - .4, .9, z - .05, x - .3, 1.02, z + .05, TUME); B(x + .3, .9, z - .05, x + .4, 1.02, z + .05, TUME); };
          laevuke(5.5, -4.2, 0x1c2c3c, 3); laevuke(9, -4.2, 0x8a2a22, 2); laevuke(12.5, -4.2, 0x2a5a3a, 3);
          K.tegu({ id: 'mudel', x: 9, z: -3, r: 1.3, label: 'Uuri laevamudelit', fn() { const g = G(), n = o.mudel = (o.mudel || 0) + 1; g.say(g.P, ['kolm masti, null mootorit', 'keegi on siia närimiskummi pannud', 'sama laev, väiksem meeskond', 'kapten on näpust lühem'][(n - 1) % 4], 2.6); } });
          // the captain tells
          const juss = K.inimene({ x: 8, z: -1.6, a: 0, pose: 'seisab', nimi: 'kapten Juss', look: { age: 70, hair: 0xe8e8e0, beard: true, top: 0x1c2a4a }, jutt: ['siin küla igas majas kapten', 'mina olin ka. praamil', 'torm on kui supp loksub', 'piiritus tuli Soome paadiga', 'sõlm enne, õlu pärast'] });
          // the knot board: tie three knots
          B(12, .9, Z1 - .09, 15, 2.5, Z1 - .02, 0x2a4a5a); const KOIS = 0xd8c090;
          for (const [i, r] of [[0, .22], [1, .16], [2, .2]]) { const x = 12.6 + i * .9; K.mesh(new T.TorusGeometry(r, .035, 5, 14), c(KOIS), x, 1.85 + i % 2 * .15, Z1 - .12); K.mesh(new T.TorusGeometry(r * .6, .03, 5, 12), c(KOIS), x + r * .7, 1.75, Z1 - .13).rotation.y = .5; B(x - .02, 1.05, Z1 - .13, x + .02, 1.75, Z1 - .1, KOIS); }
          silt(K, 'MERESÕLMED', 1.6, .26, 13.5, 2.68, Z1 - .02, PI);
          K.tegu({ id: 'solm', x: 13.5, z: 5.6, r: 1.3, label: 'Seo meresõlm', fn() { const g = G(), n = o.solm = (o.solm || 0) + 1; if (g.S.drunk > 40) return g.say(g.P, 'sidusin näpud kokku', 2.6); g.say(g.P, ['see on kingapael', 'jänes jooksis augu juurde ja kadus', 'POOLSTEEK. vist'][(n - 1) % 3], 2.6); if (n == 3) { g.say(juss, 'hea küll, madruseks kõlbad', 2.8); g.add(80, 'sidusid meresõlme'); } } });
          // the ship's wheel, the globe, a chart, bottles with ships
          { const x = 17.6, z = -.4; B(x - .25, 0, z - .25, x + .25, 1, z + .25, PUIT, true); const g = K.lahti(new T.Group()); g.position.set(x - .35, 1.3, z); g.rotation.y = -H2; K.g.add(g); const r = new T.Group(); g.add(r); r.add(new T.Mesh(new T.TorusGeometry(.5, .045, 6, 16), c(TUME))); for (let i = 0; i < 4; i++) { const m = new T.Mesh(new T.BoxGeometry(1.3, .05, .05), c(PUIT)); m.rotation.z = i * PI / 4; r.add(m); } let p = 0; K.tick(dt => { if (p > 0) { r.rotation.z += dt * p; p -= dt * 2.5; } });
            K.tegu({ id: 'rool', x: x - 1.2, z, r: 1.2, label: 'Keera rooli', fn() { p = 6; const g2 = G(); g2.say(g2.P, K.pick(['PAREMPARDA', 'maja ei liigu', 'me sõidame Soome', 'iiveldab juba']), 2.4); } }); }
          B(17.6, 0, 4.6, 18.6, .8, 5.6, PUIT, true); K.mesh(new T.SphereGeometry(.34, 12, 9), c(0x3a78a8), 18.1, 1.22, 5.1); K.mesh(new T.SphereGeometry(.22, 7, 5), c(0x5a9a4a), 17.93, 1.33, 5.0); K.mesh(new T.TorusGeometry(.38, .015, 4, 16), c(0xb08830), 18.1, 1.22, 5.1);
          K.tegu({ id: 'gloobus', x: 16.9, z: 4.7, r: 1.1, label: 'Keeruta gloobust', fn() { G().say(G().P, K.pick(['näpp jäi Peruule', 'Eestit näeb luubiga', 'maailm on ümmargune, kahju']), 2.4); } });
          B(5, 1.1, Z0 + .02, 7.4, 2.5, Z0 + .05, 0xe8dcb0); for (const [x, y, w, h] of [[5.2, 1.3, .7, .5], [6.1, 1.9, 1, .4], [6.5, 1.3, .5, .3]]) B(x, y, Z0 + .05, x + w, y + h, Z0 + .06, 0x8aa878); for (let i = 0; i < 12; i++) B(5.3 + i * .16, 1.7 + Math.sin(i * .7) * .3, Z0 + .06, 5.38 + i * .16, 1.74 + Math.sin(i * .7) * .3, Z0 + .07, 0xa8362a);
          B(10, 1.3, Z0, 12.8, 1.36, Z0 + .3, PUIT); B(10, 2, Z0, 12.8, 2.06, Z0 + .3, PUIT); for (let i = 0; i < 8; i++) { const x = 10.3 + i % 4 * .7, y = i < 4 ? 1.48 : 2.18; K.mesh(new T.CylinderGeometry(.11, .11, .42, 8), c(0x9fd0c0, { transparent: true, opacity: .45 }), x, y, Z0 + .16).rotation.z = H2; B(x - .1, y - .05, Z0 + .13, x + .08, y - .01, Z0 + .19, 0x8a2a22); B(x, y - .01, Z0 + .155, x + .01, y + .08, Z0 + .165, VALGE); }
          K.tegu({ id: 'pudel', x: 11.4, z: Z0 + 1.1, r: 1.2, label: 'Raputa pudellaeva', fn() { G().say(G().P, K.pick(['laevahukk', 'kuidas ta sinna sai', 'pudel on tühi, pettumus']), 2.4); } });
          // the diving helmet, the captain's chair and table
          B(1.6, 0, Z0 + .1, 2.6, .8, Z0 + 1.1, PUIT, true); K.mesh(new T.SphereGeometry(.36, 12, 9), c(0xb87a3a), 2.1, 1.14, Z0 + .6); K.mesh(new T.TorusGeometry(.16, .035, 5, 12), c(0x6a4420), 2.1, 1.18, Z0 + .95);
          K.tegu({ id: 'kiiver', x: 2.1, z: Z0 + 1.8, r: 1.2, label: 'Proovi tuukrikiivrit', fn() { const g = G(); g.say(g.P, K.pick(['UMMMMF MMM', 'lõhnab nagu vana mees', 'pea jäi kinni. ei, tuli lahti']), 2.6); if (!o.kiiver) { o.kiiver = 1; g.add(40, 'kandsid tuukrikiivrit'); } } });
          K.asi('laud_ymar', 4.2, 4, 0); K.asi('tugitool', 4.2, 5.4, PI); K.iste(4.2, 5.35, PI, { h: .46 }); K.mesh(new T.CylinderGeometry(.06, .05, .12, 8), c(0xe8e0d0), 4.35, .82, 4);
          K.asi('raamaturiiul', .2, Z0 + .25, 0);
        }
      },
      // the boat room: a boat to sit in, nets, the smugglers' cask
      paadid: {
        h: 3.3, tee(K) {
          const c = K.mat, G = () => K.G, o = K.o, H = 3.3, X0 = -18.6, X1 = -1.6, Z0 = -6.8, Z1 = 6.8, PUIT = 0x7a5232, TUME = 0x3e2a1a, VORK = 0x9a9a80;
          const B = (x0, y0, z0, x1, y1, z1, m, s = false) => K.box(x0, y0, z0, x1, y1, z1, typeof m == 'number' ? c(m) : m, s);
          K.pind(X0, Z0, X1, Z1, 0);
          B(X0, -.2, Z0, X1, 0, Z1, 0x6e665a); B(X0, H, Z0, X1, H + .15, Z1, 0xb89468); for (let x = X0 + 1.5; x < X1; x += 3) B(x - .12, H - .2, Z0, x + .12, H, Z1, TUME);
          for (const [x0, z0, x1, z1] of [[X0 - .2, Z0, X0, Z1], [X0, Z0 - .2, X1, Z0], [X0, Z1, X1, Z1 + .2], [X1, Z0, X1 + .2, Z1]]) B(x0, 0, z0, x1, H, z1, 0x9a7a54, true);
          for (let y = .3; y < H; y += .3) { B(X0, y, Z0, X1, y + .012, Z0 + .012, TUME); B(X0, y, Z1 - .012, X1, y + .012, Z1, TUME); }
          K.uks(X1 - .06, 1.5, -H2, { to: 'saal', label: 'Mine kaptenituppa', w: 1.3 }); B(X1 - .03, 0, .85, X1, 2.3, 2.15, 0x5a3a22); B(X1 - .07, 1.05, 1.9, X1 - .03, 1.15, 2, 0xc8a040);
          for (const x of [-14, -6]) { B(x - .02, 2.7, -.02, x + .02, H, .02, TUME); B(x - .18, 2.5, -.18, x + .18, 2.72, .18, c(0xffd890, { emissive: 0xc88830 })); K.valgus(x, 2.5, 0, 0xffd49a, 8, 11); }
          // the big boat on trestles, one climbs in by the little steps
          paat(K, -10, .12, -1.2, 0, 6.4, 0x2a5a74, 0xb89468); for (const x of [-11.6, -8.4]) B(x - .12, 0, -2.1, x + .12, .2, -.3, TUME); K.takista(-13.2, 0, -2.3, -6.8, .75, -.1);
          B(-10.03, .5, -1.23, -9.97, 3, -1.17, PUIT); B(-9.95, 1.3, -1.22, -9.9, 2.8, -.1, 0xe8dcc0);
          for (const x of [-11.4, -9]) K.iste(x, -1.2, 0, { h: .62 });
          K.tegu({ id: 'souda', sc: 1, x: -10, z: -1.2, r: 3, label: 'Sõua', fn() { const g = G(), n = o.soud = (o.soud || 0) + 1; g.say(g.P, ['HEI ROHKEM', 'me ei liigu üldse', 'Soome on kohe siin', 'mul on villid', 'keegi teine sõudku'][(n - 1) % 5], 2.2); if (n == 5) g.add(60, 'sõudsid muuseumis Soome'); } });
          // oars, nets with floats, buoys, anchors
          for (let i = 0; i < 4; i++) { const k = K.mesh(new T.BoxGeometry(.07, 2.8, .05), c(0xc8a878), -17 + i * .4, 1.5, Z0 + .1); k.rotation.z = .12; B(-17.25 + i * .4, 2.6, Z0 + .07, -17.07 + i * .4, 3, Z0 + .12, 0xc8a878); }
          for (let x = -13; x < -7; x += .25) B(x, .9, Z0 + .03, x + .012, 2.6, Z0 + .045, VORK); for (let y = 1; y < 2.6; y += .25) B(-13, y, Z0 + .03, -7, y + .012, Z0 + .045, VORK);
          for (let i = 0; i < 9; i++) K.mesh(new T.SphereGeometry(.13, 7, 5), c(i % 3 ? 0x3a8a6a : 0xd87a2a), -12.6 + i * .66, 2.55 - Math.sin(i) * .15, Z0 + .18);
          kulg(K, -6, 2.3, Z0 + .2, 5); ankur(K, -17.6, 0, 3.2, H2, 1.8); K.ring(-17.6, 3.2, .45, 0, 2); ankur(K, -3, 1.1, Z0 + .15, 0, .9, 0x4a3a30);
          K.tegu({ id: 'vork', x: -10, z: Z0 + 1.6, r: 1.3, label: 'Lase end võrku', fn() { G().say(G().P, K.pick(['nüüd olen räim', 'aidake, kand jäi kinni', 'hea võrkkiik']), 2.4); } });
          // the smugglers' cask with a hidden drink
          K.mesh(new T.CylinderGeometry(.55, .48, 1.1, 12), c(0x8a5a2e), -16.6, .55, 5.2); for (const y of [.2, .9]) K.mesh(new T.CylinderGeometry(.57, .57, .07, 12), c(0x2a2a2a), -16.6, y, 5.2); K.ring(-16.6, 5.2, .58, 0, 1.2); silt(K, 'PIIRITUS 1929', 1.3, .3, -16.6, 1.9, Z1 - .02, PI, { bg: '#d8c8a0', fg: '#3a2414' });
          K.tegu({ id: 'vaat', x: -16.6, z: 4, r: 1.3, label: 'Nuusuta vaati', fn() { const g = G(), n = o.vaat = (o.vaat || 0) + 1; g.say(g.P, ['täitsa tühi. lõhn alles', 'vanaisa lõhn', 'juba käib pea ringi', 'keegi lakkus seda enne mind'][(n - 1) % 4], 2.4); if (n == 1) g.add(30, 'leidsid salakaubaveo vaadi'); } });
          const peeter = K.inimene({ x: -5, z: 4.6, a: PI, pose: 'tootab', nimi: 'paadimeister Enno', look: { age: 58, hair: 0x7a6a5a, top: 0x6a4a2a }, jutt: ['seda paati tõrvan kolmat aastat', 'ära istu märja peale', 'lekib ainult vees', 'aerud on seinal, pärast tagasi'] });
          B(-6, .75, 3.4, -4, .85, 4.2, PUIT, true); for (const x of [-5.9, -4.1]) B(x - .06, 0, 3.5, x + .06, .75, 4.1, TUME); B(-5.6, .85, 3.6, -5.3, .93, 3.8, 0x8a8a90); B(-4.8, .85, 3.55, -4.2, .9, 4, 0xc8a878);
          K.tegu({ id: 'torv', x: -5, z: 2.6, r: 1.1, label: 'Aita tõrvata', fn() { const g = G(); g.say(peeter, K.pick(['nüüd on käed aastaks mustad', 'paati, mitte püksse', 'tubli, järgmine paat ootab']), 2.6); if (!o.torv) { o.torv = 1; g.add(40, 'tõrvasid paati'); } } });
          K.asi('riiul', -2.4, -5.9, -H2); K.asi('tynn', -17.8, -5.8, 0);
        }
      }
    }
  });
}
