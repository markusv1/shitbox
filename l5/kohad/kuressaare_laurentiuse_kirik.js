// Kuressaare Laurentiuse kirik: pale yellow Lutheran town church on its real outline, red roof, a west tower with a clock; inside white vault, pews, altar, organ, candles. Frame: the middle of the church, +z west to the porch.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const maa = (K, x, z) => K.G?.W?.ground ? K.G.W.ground(...K.linna(x, z)) - K.g.position.y : 0;
  const sees = (Q, x, z) => { let s = false; for (let i = 0, j = Q.length - 1; i < Q.length; j = i++) { const [ax, az] = Q[i], [bx, bz] = Q[j]; if (az > z != bz > z && x < (bx - ax) * (z - az) / (bz - az) + ax) s = !s; } return s; };
  const tahk = (K, c, pts) => { const g = new T.BufferGeometry(), p = [], u = []; for (let i = 1; i + 1 < pts.length; i++) for (const t of [[0, i, i + 1], [0, i + 1, i]]) for (const k of t) { p.push(...pts[k]); u.push(0, 0); } g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); g.computeVertexNormals(); K.mesh(g, K.mat(c)); };
  const kaar = (K, c, x, y, z, a, w, h, d) => { const C = Math.cos(a), S = Math.sin(a), l = [[-w / 2, 0], [w / 2, 0]]; for (let i = 0; i <= 6; i++) { const q = i / 6 * PI; l.push([Math.cos(q) * w / 2, h - w / 2 + Math.sin(q) * w / 2]); } tahk(K, c, l.map(([i, j]) => [x + i * C + d * S, y + j, z - i * S + d * C])); };
  // walls on the real outline, with a plinth, a cornice and round-headed windows
  const muurid = (K, Q, H, y0, col, valge, aken, ust) => Q.forEach(([ax, az], i) => {
    const [bx, bz] = Q[(i + 1) % Q.length], L = Math.hypot(bx - ax, bz - az), a = Math.atan2(-(bz - az), bx - ax), mx = (ax + bx) / 2, mz = (az + bz) / 2; let nx = Math.sin(a), nz = Math.cos(a); if (sees(Q, mx + nx * .4, mz + nz * .4)) { nx = -nx; nz = -nz; } const o = Math.atan2(nx, nz);
    K.kastR(mx - nx * .2, mz - nz * .2, a, L / 2, .2, y0 - 1.5, H, K.mat(col), true);
    K.kastR(mx, mz, a, L / 2 + .06, .08, y0 - 1.5, y0 + .7, K.mat(0x9a968a), false); K.kastR(mx, mz, a, L / 2 + .15, .15, H - .35, H, K.mat(valge), false);
    K.kastR(ax, az, a, .22, .22, y0, H, K.mat(valge), false);
    if (L < 3.4 || ust(mx, mz)) return; const n = Math.max(1, Math.floor(L / 3.6));
    for (let k = 0; k < n; k++) { const t = (k + .5) / n, x = ax + (bx - ax) * t, z = az + (bz - az) * t; kaar(K, valge, x, y0 + 1.7, z, o, 1.7, 4.1, .03); kaar(K, aken, x, y0 + 1.9, z, o, 1.3, 3.7, .06); K.kastR(x + nx * .08, z + nz * .08, a, .04, .02, y0 + 1.9, y0 + 5.2, K.mat(valge), false); }
  });
  const viil = (K, x0, x1, z0, z1, y, h, col, sein) => { const m = (x0 + x1) / 2; tahk(K, col, [[x0 - .4, y, z0], [x0 - .4, y, z1], [m, y + h, z1], [m, y + h, z0]]); tahk(K, col, [[x1 + .4, y, z0], [x1 + .4, y, z1], [m, y + h, z1], [m, y + h, z0]]); for (const z of [z0, z1]) tahk(K, sein, [[x0, y, z], [x1, y, z], [m, y + h - .05, z]]); };
  const rist = (K, x, y, z, h, c) => { K.mesh(new T.BoxGeometry(.12, h, .12), K.mat(c), x, y + h / 2, z); K.mesh(new T.BoxGeometry(h * .55, .12, .12), K.mat(c), x, y + h * .68, z); };
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8);
  const Q = [[8.3, 16.1], [2.3, 16.3], [2.4, 20.3], [-2.8, 20.3], [-2.9, 16.3], [-8, 16.7], [-9, -3.8], [-15.1, -3.5], [-15.4, -18.6], [-6.7, -19.2], [-6.7, -21.2], [5.1, -21.3], [5.4, -13.1], [7.2, -13.1], [7.5, -3.1], [10, -3.1], [10.4, 6.9], [7.9, 7]];
  const KO = 0xe9c766, VA = 0xf4f1e4, KA = 0x9a3e30, AK = 0x44606e, PU = 0x5a3420, KU = 0xd8b040;
  function valis(K) {
    const y0 = maa(K, -.2, 21);
    muurid(K, Q, 8.2, y0, KO, VA, AK, (x, z) => z > 20);
    viil(K, -8.6, 7.4, -19, 16.4, 8.2, 4.8, KA, KO); viil(K, -15.3, -8.6, -18.6, -3.7, 8.2, 2.6, KA, KO); viil(K, 7.4, 10.2, -3.1, 7, 8.2, 1.4, KA, KO); viil(K, -2.8, 2.4, 16.3, 20.3, 8.2, 1.8, KA, KO);
    // the tower over the west end
    K.box(-3.6, 8.2, 9.5, 3.2, 19, 16.1, K.mat(KO), false); for (const y of [13.2, 19]) K.box(-3.9, y, 9.2, 3.5, y + .35, 16.4, K.mat(VA), false);
    for (const [x, z, a] of [[-.2, 16.1, 0], [-3.6, 12.8, -H2], [3.2, 12.8, H2], [-.2, 9.5, PI]]) { kaar(K, VA, x, 14, z, a, 1.9, 3.6, .03); kaar(K, PU, x, 14.2, z, a, 1.4, 3.1, .06); const c = K.mesh(new T.CircleGeometry(.75, 16), K.mat(VA), x + Math.sin(a) * .08, 18.2, z + Math.cos(a) * .08); c.rotation.y = a; for (const [w, h] of [[.08, .6], [.45, .08]]) { const s = K.mesh(new T.BoxGeometry(w, h, .04), K.mat(0x202020), x + Math.sin(a) * .12, 18.2 + h / 2 - .04, z + Math.cos(a) * .12); s.rotation.y = a; } }
    K.mesh(new T.CylinderGeometry(2.4, 4.7, 2.4, 4).rotateY(PI / 4), K.mat(KA), -.2, 20.5, 12.8); K.mesh(new T.CylinderGeometry(1.5, 1.5, 2.6, 8), K.mat(KO), -.2, 23, 12.8); K.mesh(new T.ConeGeometry(2, 4.2, 8), K.mat(KA), -.2, 26.4, 12.8); K.mesh(new T.SphereGeometry(.32, 8, 6), K.mat(KU), -.2, 28.7, 12.8); rist(K, -.2, 28.9, 12.8, 1.4, KU);
    // the door in the porch and the step
    kaar(K, VA, -.2, y0, 20.3, 0, 2.5, 3.6, .04); kaar(K, PU, -.2, y0, 20.3, 0, 1.9, 3.2, .08); K.box(-1.6, y0 - .8, 20.3, 1.2, y0 + .1, 21, K.mat(0x9a968a), false); K.pind(-1.6, 20.3, 1.2, 21, y0 + .1);
    K.uks(-.2, 20.4, 0, { to: 'kirik', label: 'Mine kirikusse', w: 1.6, y: y0 });
  }
  function kirik(K) {
    const G = () => K.G, o = K.o, h = maa(K, -.2, 21), c = col => K.mat(col, { emissive: new T.Color(col).multiplyScalar(.22).getHex() }), box = (x0, y0, z0, x1, y1, z1, col, s = true) => K.box(x0, y0, z0, x1, y1, z1, c(col), s);
    box(-7, h - .3, -18, 6.6, h, 16, 0x8a7a68, false); K.pind(-7, -18, 6.6, 16, h); box(-7, h + 7, -18, 6.6, h + 7.2, 16, 0xf0ece0, false);
    box(-7.2, h, -18.2, -7, h + 7, 16, 0xf0e2b0); box(6.6, h, -18.2, 6.8, h + 7, 16, 0xf0e2b0); box(-7, h, -18.2, 6.6, h + 7, -18, 0xf0e2b0); box(-7, h, 15.8, 6.6, h + 7, 16, 0xf0e2b0);
    box(-1.1, h, 15.74, .7, h + 2.8, 15.8, PU, false);
    for (const [x, a] of [[-7, H2], [6.6, -H2]]) for (const z of [-11, -4, 3, 10]) { kaar(K, VA, x, h + 1.8, z, a, 1.8, 4.2, .03); kaar(K, 0xbcd8e8, x, h + 2, z, a, 1.4, 3.8, .06); }
    for (const z of [-4, 6]) box(-7, h + 6.4, z - .15, 6.6, h + 7, z + .15, VA, false);
    // aisle, pews, altar rail and altar
    box(-1.1, h, -12, .7, h + .02, 15, 0x7a2a2a, false);
    for (let z = -7; z <= 9; z += 2.4) for (const x of [-3.7, 3.3]) K.asi('kirikupink', x, z, PI, { y: h, w: 3.4 });
    for (const [a, b] of [[-5, -1.4], [1, 4.6]]) { box(a, h + .75, -12.1, b, h + .85, -12, PU, false); for (let x = a; x <= b; x += .6) box(x, h, -12.08, x + .08, h + .75, -12.02, VA, false); K.takista(a, h, -12.15, b, h + .9, -11.95); }
    box(-2.2, h, -17.2, 1.8, h + 1.1, -16.2, VA); box(-2.3, h + 1.1, -17.3, 1.9, h + 1.18, -16.1, 0xe8e4da, false); box(-.9, h + .5, -16.2, .5, h + 1.19, -16.17, 0x8a2430, false);
    box(-1.7, h + 1.8, -18, 1.3, h + 5.2, -17.9, KU, false); box(-1.45, h + 2.05, -17.9, 1.05, h + 4.95, -17.86, 0x3a4a72, false); rist(K, -.2, h + 2.4, -17.8, 2.1, 0xf0e4c0);
    for (const x of [-1.8, 1.4]) { K.mesh(K.cyl(.03, .05, .3, 6), c(KU), x, h + 1.33, -16.6); K.mesh(new T.SphereGeometry(.04, 6, 4), c(0xffd870), x, h + 1.52, -16.6); }
    // organ loft corner and candle stand
    box(3.4, h, 12.4, 6.4, h + 1.2, 13.6, PU); box(3.4, h + 1.2, 13, 6.4, h + 1.45, 13.6, 0x2b1a10, false); for (let i = 0; i < 11; i++) K.mesh(K.cyl(.09, .09, 1.4 + Math.sin(i / 10 * PI) * 1.4, 8), c(0xd8d8e0), 3.6 + i * .26, h + 2.2 + Math.sin(i / 10 * PI) * .7, 14.2);
    box(-6.4, h, 11.6, -5.2, h + .9, 12.4, PU); const leek = []; for (let i = 0; i < 6; i++) { K.mesh(K.cyl(.02, .02, .18, 5), c(VA), -6.25 + i * .18, h + .99, 12); const m = new T.Mesh(new T.SphereGeometry(.035, 6, 4), new T.MeshBasicMaterial({ color: 0xffc040 })); m.position.set(-6.25 + i * .18, h + 1.11, 12); m.visible = i < (o.kyynal || 0); K.g.add(m); K.lahti(m); leek.push(m); }
    const tadi = K.inimene({ x: -3.6, z: 13.4, y: h, a: PI * .8, pose: 'seisab', nimi: 'kirikutädi Helve', look: { woman: true, top: 0x4a4a5a, hair: 0xd8d8d8, glasses: 1, age: 69 }, jutt: ['siin võib vaikselt olla', 'müts peast, palun', 'su sõber vajaks küünalt', 'laulatus on laupäeval, ära sega', 'tornikell käib. enam-vähem'] });
    K.tegu({ id: 'kyynal', x: -5.8, z: 11, y: h, r: 1.2, label: 'Süüta küünal', fn: () => { const g = G(), n = o.kyynal = Math.min(6, (o.kyynal || 0) + 1); leek.forEach((m, i) => m.visible = i < n); g.say(g.P, ['opeli eest', 'sõprade eest', 'et bensiini jätkuks', 'et keegi täna ei karjuks', 'iseenda eest ka', 'nii. rohkem ei mahu'][n - 1], 2.6); if (n == 1) g.add(40, 'süütasid kirikus küünla'); } });
    K.tegu({ id: 'orel', x: 4.9, z: 11.4, y: h, r: 1.3, label: 'Puuduta orelit', fn: () => { const g = G(); heli(K, 'klirin'); g.say(g.P, 'PÕÕÕMM', 1.8); g.hiljem?.(1.2, () => g.say(tadi, 'üks klahv piisab', 2.4)); if (!o.orel) { o.orel = 1; g.add(50, 'lasid orelil häält teha'); } } });
    K.tegu({ id: 'altar', x: -.2, z: -13, y: h, r: 1.3, label: 'Vaata altarit', fn: () => { const g = G(); g.say(g.P, K.pick(['ilus vaikne', 'siin on jahe ja hea', 'isegi mina olen vait']), 2.6); if (!o.altar) { o.altar = 1; g.add(30, 'käisid altari ees'); } } });
    for (const x of [-3.7, 3.3]) K.iste(x, -7, PI, { h: .48, y: h });
    K.uks(-.2, 15.6, PI, { to: null, label: 'Mine välja', w: 1.6, y: h });
    K.valgus(-.2, h + 5.5, -13, 0xfff0d0, 14, 18); K.valgus(-.2, h + 5.5, 7, 0xfff0d0, 12, 18);
  }
  Koht({ id: 'kuressaare_laurentiuse_kirik', nimi: 'Kuressaare Laurentiuse kirik', x: -130834.7, z: 129985.3, a: -1.484, r: 26, kaugus: 600, etak: [174615], takso: [-130866, 129975, 0], tapp: [], valis, sees: { kirik: { h: 7.2, tee: kirik } },
    kauge(K) { K.box(-8, 2, -19, 7, 10, 16, K.mat(KO), false); K.box(-3.6, 8, 9.5, 3.2, 20, 16, K.mat(KO), false); K.mesh(new T.ConeGeometry(3, 8, 8), K.mat(KA), -.2, 24, 12.8); } });
}
