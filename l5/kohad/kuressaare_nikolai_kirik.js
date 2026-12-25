// Kuressaare Nikolai kirik: white Orthodox church on its real outline, green roofs, green onion domes with gold crosses, west bell tower; inside iconostasis, candle stand, incense, quiet. Frame: the middle of the church, +z west to the door.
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
  const Q = [[-6.3, 14.9], [-6.8, 1.1], [-9.3, 1], [-9.4, -5.2], [-6.9, -5.1], [-7, -9.9], [-4.3, -10.1], [-4.2, -15.9], [3.5, -16.1], [3.8, -10.3], [6.6, -10.5], [6.9, -5.7], [8.9, -5.6], [9.2, .4], [6.9, .5], [7.4, 14.4], [3.7, 14.4], [3.6, 16.9], [-2.9, 17], [-3.1, 14.7]];
  const VA = 0xf4f1e6, KO = 0xe6d8a8, RO = 0x3f7a5c, AK = 0x34505e, PU = 0x5a3420, KU = 0xe0b43c;
  const sibul = (K, x, y, z, r, c) => { const p = [[r * .65, 0], [r, r * .45], [r * .96, r * .85], [r * .65, r * 1.3], [r * .25, r * 1.7], [.02, r * 2.2]].map(([a, b]) => new T.Vector2(a, b)); K.mesh(new T.LatheGeometry(p, 12), K.mat(c), x, y, z); K.mesh(new T.SphereGeometry(r * .14, 6, 4), K.mat(KU), x, y + r * 2.2, z); rist(K, x, y + r * 2.2, z, r * .9 + .3, KU); };
  function valis(K) {
    const y0 = maa(K, .3, 18);
    muurid(K, Q, 7.4, y0, VA, KO, AK, (x, z) => z > 16);
    viil(K, -7, 7, -10, 14.6, 7.4, 3, RO, VA); viil(K, -9.3, -6.6, -5.1, 1, 7.4, 1, RO, VA); viil(K, 6.6, 9.1, -5.7, .4, 7.4, 1, RO, VA); viil(K, -4.2, 3.6, -16, -10, 7.4, 1.8, RO, VA);
    // the middle drum and its dome
    K.mesh(new T.CylinderGeometry(3.6, 3.6, 4.6, 8), K.mat(VA), 0, 11.5, -3); for (let i = 0; i < 8; i++) { const a = i * PI / 4 + PI / 8; kaar(K, AK, Math.sin(a) * 3.33, 11, -3 + Math.cos(a) * 3.33, a, .9, 2.2, .06); }
    K.mesh(new T.CylinderGeometry(3.9, 3.9, .3, 8), K.mat(KO), 0, 13.9, -3); sibul(K, 0, 14, -3, 3.5, RO);
    // the bell tower over the west door
    K.box(-3, 7.4, 10, 3.6, 14.5, 16.6, K.mat(VA), false); K.box(-3.3, 14.5, 9.7, 3.9, 14.85, 16.9, K.mat(KO), false);
    K.box(-1.9, 14.85, 11.1, 2.5, 18.5, 15.5, K.mat(VA), false); for (const [x, z, a] of [[.3, 15.5, 0], [-1.9, 13.3, -H2], [2.5, 13.3, H2], [.3, 11.1, PI]]) kaar(K, PU, x, 15.3, z, a, 1.5, 2.6, .05);
    K.box(-2.2, 18.5, 10.8, 2.8, 18.8, 15.8, K.mat(KO), false); K.mesh(new T.CylinderGeometry(1.4, 2.8, 1.8, 8), K.mat(RO), .3, 19.7, 13.3); K.mesh(new T.CylinderGeometry(.9, .9, 1.2, 8), K.mat(VA), .3, 21.1, 13.3); sibul(K, .3, 21.6, 13.3, 1.3, RO);
    kaar(K, KO, .3, y0, 17, 0, 2.6, 3.6, .04); kaar(K, PU, .3, y0, 17, 0, 1.9, 3.2, .08); rist(K, .3, y0 + 4, 17.1, 1.1, KU);
    K.box(-1.2, y0 - .8, 17, 1.8, y0 + .1, 17.7, K.mat(0x9a968a), false); K.pind(-1.2, 17, 1.8, 17.7, y0 + .1);
    K.uks(.3, 17.1, 0, { to: 'kirik', label: 'Mine kirikusse', w: 1.6, y: y0 });
  }
  function kirik(K) {
    const G = () => K.G, o = K.o, h = maa(K, .3, 18), c = col => K.mat(col, { emissive: new T.Color(col).multiplyScalar(.2).getHex() }), box = (x0, y0, z0, x1, y1, z1, col, s = true) => K.box(x0, y0, z0, x1, y1, z1, c(col), s);
    box(-6, h - .3, -9, 6, h, 13, 0x7a5a40, false); K.pind(-6, -9, 6, 13, h); box(-6, h + 6, -9, 6, h + 6.2, 13, 0xf0ece0, false);
    box(-6.2, h, -9.2, -6, h + 6, 13, 0xf2ecd8); box(6, h, -9.2, 6.2, h + 6, 13, 0xf2ecd8); box(-6, h, -9.2, 6, h + 6, -9, 0x3a2a50); box(-6, h, 12.8, 6, h + 6, 13, 0xf2ecd8);
    box(-.6, h, 12.74, 1.2, h + 2.8, 12.8, PU, false);
    for (const [x, a] of [[-6, H2], [6, -H2]]) for (const z of [-3, 4, 9.5]) { kaar(K, KO, x, h + 1.6, z, a, 1.6, 3.6, .03); kaar(K, 0xbcd8e8, x, h + 1.8, z, a, 1.2, 3.2, .06); }
    // iconostasis: a gilded wall with painted panels and the royal doors
    box(-6, h, -6.2, 6, h + 3.6, -6, 0x8a5a28); box(-6, h + 3.6, -6.2, 6, h + 3.85, -5.95, KU, false); box(-6, h + 1, -6, 6, h + 1.1, -5.96, KU, false);
    for (const [i, x] of [-4.8, -3.2, -1.7, 1.7, 3.2, 4.8].entries()) { kaar(K, KU, x, h + 1.3, -6, 0, 1.2, 2.1, .02); kaar(K, [0x7a2a30, 0x2a4a7a, 0x3a6a4a][i % 3], x, h + 1.4, -6, 0, .9, 1.8, .04); K.mesh(new T.CircleGeometry(.2, 10), c(KU), x, h + 2.75, -5.94); K.mesh(new T.CircleGeometry(.11, 10), c(0xe8c09a), x, h + 2.73, -5.93); }
    for (const x of [-.52, .52]) { kaar(K, KU, x, h, -6, 0, 1, 3, .03); rist(K, x, h + 1.4, -5.9, .7, 0x7a2a30); }
    rist(K, 0, h + 3.85, -6.05, 1.3, KU);
    box(-1.6, h, -5.95, 1.6, h + .02, -4.6, 0x8a2430, false); box(-.7, h, 2, .7, h + .02, 12.6, 0x8a2430, false);
    // candle stand, icon stand and benches by the walls
    K.mesh(K.cyl(.35, .45, .1, 12), c(KU), -2.4, h + .05, -2.6); K.mesh(K.cyl(.05, .05, 1, 8), c(KU), -2.4, h + .55, -2.6); K.mesh(K.cyl(.45, .45, .06, 14), c(KU), -2.4, h + 1.05, -2.6); K.ring(-2.4, -2.6, .45);
    const leek = []; for (let i = 0; i < 7; i++) { const a = i / 7 * PI * 2, x = -2.4 + Math.sin(a) * .28, z = -2.6 + Math.cos(a) * .28, g = new T.Group(); K.g.add(g); K.lahti(g); const k = new T.Mesh(new T.CylinderGeometry(.015, .015, .28, 5), c(0xe8c060)); k.position.set(x, h + 1.22, z); const t = new T.Mesh(new T.SphereGeometry(.03, 6, 4), new T.MeshBasicMaterial({ color: 0xffc040 })); t.position.set(x, h + 1.39, z); g.add(k, t); g.visible = i < 2 + (o.kyynal || 0); leek.push(g); }
    box(1.9, h, -3, 3, h + 1.05, -2.3, PU); box(2.05, h + 1.05, -2.95, 2.85, h + 1.12, -2.35, KU, false); box(2.15, h + 1.12, -2.88, 2.75, h + 1.14, -2.42, 0x7a2a30, false);
    for (const x of [-5.4, 5.4]) for (const z of [1, 6.6]) { box(x - .3, h + .4, z - 1, x + .3, h + .48, z + 1, PU); box(x - .25, h, z - .9, x + .25, h + .4, z - .75, PU, false); box(x - .25, h, z + .75, x + .25, h + .4, z + .9, PU, false); K.iste(x * .93, z, x < 0 ? H2 : -H2, { h: .48, y: h }); }
    for (const z of [-1, 7]) { K.mesh(K.cyl(.02, .02, 1.8, 5), c(KU), 0, h + 5.1, z); K.mesh(new T.TorusGeometry(.7, .05, 6, 18).rotateX(H2), c(KU), 0, h + 4.2, z); for (let i = 0; i < 8; i++) { const a = i * PI / 4; K.mesh(new T.SphereGeometry(.07, 6, 4), c(0xffe090), Math.sin(a) * .7, h + 4.33, z + Math.cos(a) * .7); } }
    const isa = K.inimene({ x: 4.2, z: -4.4, y: h, a: -.5, pose: 'seisab', nimi: 'isa Nikon', look: { top: 0x1c1a20, hair: 0x9a9a9a, age: 58, beard: 1 }, jutt: ['tere tulemast. vaikselt', 'siin ei ole vaja kiirustada', 'küünal on väike asi, aga soe', 'su sõbrad näevad väsinud välja', 'mine rahuga, sõida aeglaselt'] });
    K.tegu({ id: 'kyynal', x: -2.4, z: -1.5, y: h, r: 1.2, label: 'Pane küünal, 1 €', fn: () => { const g = G(); if (!g.maksa?.(1)) return g.say(isa, 'pole hullu. mõtle soojalt', 2.6); const n = o.kyynal = Math.min(5, (o.kyynal || 0) + 1); leek.forEach((q, i) => q.visible = i < 2 + n); g.say(g.P, ['oma kamba eest', 'ema ei pea teadma', 'opeli tervise eest', 'et kõik koju jõuaks', 'aitäh'][n - 1], 2.6); if (n == 1) g.add(40, 'panid küünla põlema'); } });
    K.tegu({ id: 'ikoon', x: 2.45, z: -1.4, y: h, r: 1.2, label: 'Vaata ikooni', fn: () => { const g = G(); g.say(g.P, K.pick(['ta vaatab otse mulle', 'kuld läigib vaikselt', 'keegi on seda kaua maalinud']), 2.6); if (!o.ikoon) { o.ikoon = 1; g.add(30, 'vaatasid ikooni'); g.hiljem?.(1.8, () => g.say(isa, 'vaata rahus', 2.2)); } } });
    K.uks(.3, 12.6, PI, { to: null, label: 'Mine välja', w: 1.6, y: h });
    K.valgus(0, h + 4.5, -3, 0xffd8a0, 11, 14); K.valgus(0, h + 4.5, 7, 0xffe8c0, 9, 14);
  }
  Koht({ id: 'kuressaare_nikolai_kirik', nimi: 'Kuressaare Nikolai kirik', x: -131057.9, z: 130292.6, a: -1.536, r: 24, kaugus: 600, etak: [177865], takso: [-131021, 130286, .45], tapp: [], valis, sees: { kirik: { h: 6.2, tee: kirik } },
    kauge(K) { K.box(-7, 2, -10, 7, 10, 14.6, K.mat(VA), false); K.mesh(new T.SphereGeometry(3.6, 8, 6), K.mat(RO), 0, 16, -3); K.box(-3, 7, 10, 3.6, 19, 16.6, K.mat(VA), false); K.mesh(new T.ConeGeometry(2, 5, 8), K.mat(RO), .3, 22, 13.3); } });
}
