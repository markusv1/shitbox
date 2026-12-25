// Järvakandi klaasimuuseum: the pale museum house with tall coloured windows, the yard with the open glass workshop where one blows a bubble, the storehouse; inside shelves of bottles and the story of the glass works. Frame: the middle of the museum house, -z the street, +z the yard.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, VA = 0xf2efe6, SE = 0xd8d2c0, PU = 0x8a6038, TU = 0x3a2a1a, KA = 0x45484e, PA = 0x9a4a38, HA = 0x8a8a86;
  const KL = [0x3f8a5a, 0x2a6aa8, 0xb87a28, 0x6ab0a0, 0x8a2a3a, 0xd8e8e0, 0x5a4a9a];
  const L = 8.4, V = 5.6, H = 5.8;
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = []); q.push(...a, ...b, ...c); };
    const nel = (m, a, b, c, d) => { kolm(m, a, b, c); kolm(m, a, c, d); };
    return { kolm, nel,
      kast(m, x0, y0, z0, x1, y1, z1) { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); },
      toru(m, x, y, z, r0, r1, h, n = 8) { for (let i = 0; i < n; i++) { const a = i / n * PI * 2, b = (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } },
      // a bottle: body, shoulder, neck
      pudel(m, x, y, z, s = 1) { this.toru(m, x, y, z, .075 * s, .075 * s, .2 * s, 6); this.toru(m, x, y + .2 * s, z, .075 * s, .025 * s, .06 * s, 6); this.toru(m, x, y + .26 * s, z, .025 * s, .03 * s, .09 * s, 5); },
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(q.length / 3 * 2), 2)); g.computeVertexNormals(); K.mesh(g, m); } } };
  };
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8), hiljem = (K, s, f) => K.G?.hiljem?.(s, f);
  const punkt = (K, k, n, t) => { if (!K.o[k]) { K.o[k] = 1; K.G.add(n, t); } };
  const jutt = (K, id, x, z, label, l, r = 1.3, tee) => K.tegu({ id, x, z, r, label, fn: () => { const n = K.o['n_' + id] = (K.o['n_' + id] || 0) + 1; K.G.say(K.G.P, l[(n - 1) % l.length], 2.6); tee?.(n); } });
  const hoob = m => { m.armR.rotation.set(-1.5, 0, -.35); m.armL.rotation.set(-1.25, 0, .35); m.head.rotation.x = -.08; };
  // ---------- outside
  function valis(K) {
    const P = Pliiats(K), G = () => K.G, o = K.o;
    const sein = (a, b, y0, y1, c) => P.nel(c, [a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]]);
    const maja = (x0, z0, x1, z1, h, c) => { for (const [a, b] of [[[x0, z1], [x1, z1]], [[x1, z0], [x0, z0]], [[x1, z1], [x1, z0]], [[x0, z0], [x0, z1]]]) { sein(a, b, -.4, .5, HA); sein(a, b, .5, h, c); } P.kast(KA, x0 - .25, h, z0 - .25, x1 + .25, h + .35, z1 + .25); K.takista(x0, -.4, z0, x1, h + .35, z1); };
    maja(-L, -V, L, V, H, SE);
    // tall windows with coloured panes on the street and yard sides, the doors, the sign
    const vit = (x, z, s, y0, y1, seed) => { P.kast(KA, x - .62, y0 - .1, z - .02 + s * .02, x + .62, y1 + .1, z + .02 + s * .02); const n = 6, d = (y1 - y0) / n; for (let i = 0; i < 2; i++) for (let j = 0; j < n; j++) P.kast(KL[(seed + i * 3 + j * 2) % KL.length], x - .52 + i * .54, y0 + j * d + .03, z - .02 + s * .05, x - .02 + i * .54, y0 + (j + 1) * d - .03, z + .02 + s * .05); };
    for (const s of [-1, 1]) { for (const [i, x] of (s < 0 ? [-6.8, -.6, 1.4, 3.4, 5.4] : [-6.6, -3.8, -1.2, 6.8]).entries()) vit(x, s * V, s, .8, 4.6, i * 2 + (s > 0)); }
    for (const [x, s] of [[-3.4, -1], [3.5, 1]]) { P.kast(KA, x - .95, 0, s * V - .02 + s * .02, x + .95, 2.6, s * V + .02 + s * .02); for (const q of [-.42, .42]) P.kast(0x7a9aaa, x + q - .36, .1, s * V - .02 + s * .05, x + q + .36, 2.4, s * V + .02 + s * .05); P.kast(VA, x - .06, 1, s * V - .02 + s * .08, x + .06, 1.3, s * V + .02 + s * .08); P.kast(KA, x - 1.4, 2.8, s > 0 ? V : -V - 1.2, x + 1.4, 2.98, s > 0 ? V + 1.2 : -V); }
    { const m = K.silt('JÄRVAKANDI KLAASIMUUSEUM', 8.4, .6, { bg: '#2a4a5a', fg: '#e8f8f4' }); m.position.set(1.4, 5.2, -V - .04); m.rotation.y = PI; }
    K.pind(-L - 2, -V - 3, L + 2, -V, 0); K.pind(-L - 2, V, L + 2, V + 3, 0);
    K.uks(-3.4, -V, PI, { to: 'sees', label: 'Astu muuseumi', w: 1.8 }); K.uks(3.5, V, 0, { to: 'sees', label: 'Astu muuseumi', w: 1.8 });
    // the storehouse on the east side of the yard
    maja(14.2, 3, 22, 22.6, 3.6, PA);
    for (const z of [5.5, 9, 16.5, 20]) { P.kast(VA, 14.14, 1, z - .7, 14.18, 2.5, z + .7); P.kast(0x2a3a44, 14.11, 1.1, z - .6, 14.14, 2.4, z + .6); P.kast(VA, 14.09, 1.1, z - .04, 14.11, 2.4, z + .04); }
    P.kast(TU, 14.14, 0, 12, 14.18, 2.5, 13.6); P.kast(PU, 14.11, 0, 12.12, 14.14, 2.38, 13.48);
    jutt(K, 'aken', 13, 9, 'Piilu lattu', ['kastid ja kastid ja pudelid', 'keegi on siin õlut hoidnud', 'klaaskaru vaatab vastu']);
    // the open workshop: back wall, ends, posts, a tin roof
    const X0 = -12, X1 = 9, Z0 = 17, Z1 = 23.6;
    for (const [x0, z0, x1, z1] of [[X0, Z1 - .2, X1, Z1], [X0, Z0 + .6, X0 + .2, Z1], [X1 - .2, Z0 + .6, X1, Z1]]) { P.kast(PA, x0, -.3, z0, x1, 3.1, z1); K.takista(x0, -.3, z0, x1, 3.1, z1); }
    for (const x of [X0 + .1, -5, 2, X1 - .1]) { P.kast(TU, x - .11, 0, Z0, x + .11, 3.15, Z0 + .22); K.takista(x - .11, 0, Z0, x + .11, 3, Z0 + .22); }
    P.nel(KA, [X0 - .5, 3.1, Z0 - .6], [X0 - .5, 4.2, Z1 + .4], [X1 + .5, 4.2, Z1 + .4], [X1 + .5, 3.1, Z0 - .6]); P.nel(0x6a5a48, [X0 - .5, 3.05, Z0 - .6], [X1 + .5, 3.05, Z0 - .6], [X1 + .5, 4.15, Z1 + .4], [X0 - .5, 4.15, Z1 + .4]);
    { const m = K.silt('KLAASIKODA', 3, .55, { bg: '#e8661a', fg: '#1c1008' }); m.position.set(-1.5, 3.05, Z0 - .65); m.rotation.y = PI; }
    K.pind(X0, Z0 - 1, X1, Z1, 0);
    // furnace
    P.kast(0x9a5a44, -10.6, 0, 20.6, -7.6, 1.7, 23.4); P.toru(0x9a5a44, -9.1, 1.7, 22, 1.4, .4, 1.1, 10); P.toru(KA, -9.1, 2.8, 22, .28, .28, 1.9, 8); P.kast(0x1c0c08, -9.7, .75, 20.56, -8.5, 1.55, 20.6); K.takista(-10.6, 0, 20.6, -7.6, 2.8, 23.4);
    const suu = new T.Mesh(new T.CircleGeometry(.36, 10), new T.MeshBasicMaterial({ color: 0xffb040 })); suu.position.set(-9.1, 1.15, 20.54); suu.rotation.y = PI; K.g.add(suu); K.lahti(suu); let kuum = 0; K.tick((dt, t) => { kuum = Math.max(0, kuum - dt); suu.scale.setScalar(1 + (kuum > 0 ? .25 : .05) * Math.sin(t * 5)); });
    // shelf with the made things, the bench with rails, tools
    for (const y of [1, 1.7]) { P.kast(PU, 3, y, 23, 8.4, y + .07, 23.38); for (let i = 0; i < 9; i++) i % 3 ? P.pudel(KL[(i + y * 3 | 0) % KL.length], 3.3 + i * .57, y + .07, 23.18, 1.1) : P.toru(KL[(i + 2) % KL.length], 3.3 + i * .57, y + .07, 23.18, .14, .08, .24, 8); }
    for (const x of [-3.4, -2.2]) { P.kast(TU, x, 0, 20.2, x + .1, .5, 21); P.kast(PU, x - .05, .5, 20.1, x + .15, .9, 20.25); } P.kast(PU, -3.4, .45, 20.3, -2.1, .52, 20.8); for (const z of [20.12, 20.98]) P.kast(HA, -3.5, .9, z, -2, .96, z + .08); K.takista(-3.5, 0, 20.1, -2, .9, 21);
    P.toru(HA, 1, 0, 21.6, .4, .42, .8, 10); P.toru(0x3a5a6a, 1, .8, 21.6, .38, .38, .02, 10); K.ring(1, 21.6, .45, 0, .9);
    // the glass pipe and the bubble at its end
    const toru = new T.Mesh(new T.CylinderGeometry(.022, .022, 1.1, 6), K.mat(HA)), mull = new T.Mesh(new T.SphereGeometry(.16, 10, 8), new T.MeshBasicMaterial({ color: 0xff9a30, transparent: true, opacity: .85 })); toru.rotation.x = H2; const pill = new T.Group(); pill.add(toru, mull); mull.position.z = .66; pill.visible = false; K.g.add(pill); K.lahti(pill);
    const puhuja = K.inimene({ x: -6, z: 20.6, a: PI, nimi: 'klaasipuhuja Tõnu', jutt: ['ahi on tuhat kraadi', 'puhu, ära ime. palun', 'esimesed kakskümmend vaasi lähevad kõveraks', 'klaas on vedelik kannatusega', 'vabrik andis tööd tervele alevile'], look: { top: 0x4a4a52, hair: 0x7a7a7a, age: 52 } });
    let puhub = 0;
    K.tick(dt => { if (!puhub) return; puhub += dt; mull.scale.setScalar(Math.min(1.6, .35 + puhub * .45)); if (puhub > 3.2) puhub = 0; });
    K.tegu({ id: 'puhu', x: -5, z: 18.6, r: 1.5, label: 'Puhu klaasi', fn: () => { const g = G(), P0 = g.P, c = g.koht?.(K, -5, 18.6, 0, 0); if (!c || P0.sc) return; const sc = P0.sc = { ...c, pose: hoob, cam: [c.face + H2 + .4, .15, 3.2], out: [P0.p.x, P0.p.y, P0.p.z, P0.face] }; pill.position.set(-5, 1.52, 19.25); pill.visible = true; mull.scale.setScalar(.35); puhub = .01; kuum = 3; heli(K, 'sammud'); g.say(P0, 'pffffffff', 2);
      hiljem(K, 3.4, () => { pill.visible = false; if (P0.sc === sc) P0.sc = null; const n = o.puhu = (o.puhu || 0) + 1, t = [['tuli vaas. vist', 'puhusid vaasi'], ['tuli klaasist kartul', 'puhusid klaaskartuli'], ['LÕHKES', 'puhusid klaasi puruks'], ['ilus sinine muna', 'puhusid sinise muna']][(n - 1) % 4]; heli(K, n % 4 == 3 ? 'klirin' : 'kolks'); g.say(P0, t[0], 2.6); g.say(puhuja, K.pick(['kunstnik', 'mina olen näinud hullemat', 'see läheb kappi, kaugele taha']), 2.6); if (n <= 4) g.add(60, t[1]); }); } });
    jutt(K, 'ahi', -9.1, 19.5, 'Soojenda ahju ees', ['kulmud kadusid', 'see on õige saun', 'liiv läheb siin vedelaks'], 1.3, () => { kuum = 3; G().varu?.elu?.lahe?.(8); punkt(K, 'ahi', 20, 'käisid klaasiahju juures'); });
    // the yard: a tower of glass balls, the bottle tree, a bench
    P.kast(HA, -11.6, 0, 9.4, -10.4, .4, 10.6); for (let i = 0; i < 6; i++) { const r = .46 - i * .055; P.toru(KL[i], -11, .4 + i * .46, 10, r * .6, r, .23, 9); P.toru(KL[i], -11, .63 + i * .46, 10, r, r * .6, .23, 9); } K.ring(-11, 10, .6, 0, 3);
    jutt(K, 'sammas', -11, 11.4, 'Vaata klaaskuju', ['kuus palli, üks mõte', 'kunst. ära küsi', 'päike paistab läbi, ilus']);
    P.kast(TU, 9.9, 0, 11.9, 10.1, 2.4, 12.1); for (let i = 0; i < 4; i++) { const a = i * H2 + .4, y = 1 + i * .36, x = 10 + Math.sin(a) * .5, z = 12 + Math.cos(a) * .5; P.kast(TU, Math.min(10, x), y, Math.min(12, z), Math.max(10, x) + .05, y + .05, Math.max(12, z) + .05); for (const d of [.55, 1]) P.pudel(KL[(i + d * 4 | 0) % KL.length], 10 + (x - 10) * d, y - .37, 12 + (z - 12) * d, 1.05); } P.pudel(KL[2], 10, 2.4, 12, 1.2); K.ring(10, 12, .6, 0, 2.5);
    jutt(K, 'pudelipuu', 10, 10.6, 'Kõlista pudelipuud', ['kling klong', 'see puu kannab hästi', 'kõik tühjad, kahju'], 1.3, () => heli(K, 'klirin'));
    P.kast(PU, -.4, .4, 9, 2, .48, 9.45); for (const x of [-.2, 1.7]) P.kast(TU, x, 0, 9.05, x + .1, .4, 9.4); K.takista(-.4, 0, 9, 2, .45, 9.45); K.iste(.8, 9.2, 0, { h: .48, y: 0 });
    P.lopp();
  }
  // ---------- inside
  function tee(K) {
    const P = Pliiats(K), G = () => K.G, o = K.o, u = L - .25, v = V - .25, h = 3.6;
    const sein = (x0, z0, x1, z1, q = {}) => K.sein(x0, z0, x1, z1, { h, t: .24, m: K.mat(0xe4e0d4), piit: K.mat(KA), ...q });
    sein(-u, -v, u, -v); sein(-u, v, u, v); sein(-u, -v, -u, v); sein(u, -v, u, v); sein(0, -v, 0, v, { uks: [[v, 1.8]] });
    P.nel(0x8a6a48, [-u, .01, v], [u, .01, v], [u, .01, -v], [-u, .01, -v]); P.nel(VA, [-u, h, -v], [u, h, -v], [u, h, v], [-u, h, v]); K.pind(-L, -V, L, V, 0);
    for (const [x, s] of [[-3.4, -1], [3.5, 1]]) { P.kast(KA, x - .9, 0, s * v - .02 - s * .14, x + .9, 2.45, s * v + .02 - s * .14); for (const q of [-.42, .42]) P.kast(0x9ac0d0, x + q - .34, .12, s * v - .01 - s * .17, x + q + .34, 2.32, s * v + .01 - s * .17); K.uks(x, s * (v - .1), s < 0 ? 0 : PI, { to: null, label: s < 0 ? 'Mine tänavale' : 'Mine hoovi', w: 1.8 }); }
    // ---- the bottle room: shelves on two walls and an island
    const riiul = (x0, z0, x1, z1, seed) => { const x = (x0 + x1) / 2, z = (z0 + z1) / 2, pikk = Math.max(x1 - x0, z1 - z0), ew = x1 - x0 > z1 - z0, n = Math.floor(pikk / .27); for (let k = 0; k < 4; k++) { const y = .3 + k * .55; P.kast(PU, x0, y - .05, z0, x1, y, z1); for (let i = 0; i < n; i++) { const t = -pikk / 2 + (i + .5) * pikk / n; P.pudel(KL[(seed + k * 2 + (i * i % 11)) % KL.length], ew ? x + t : x, y, ew ? z : z + t, .8 + ((i * 7 + k * 3) % 5) * .09); } } for (const [a, b] of [[x0, z0], [x1 - .06, z0], [x0, z1 - .06], [x1 - .06, z1 - .06]]) P.kast(TU, a, 0, b, a + .06, 2.35, b + .06); K.takista(x0, 0, z0, x1, 2.3, z1); };
    riiul(-u + .14, -4, -u + .5, 4, 0); riiul(-1.8, v - .5, -6.8, v - .14, 3); riiul(-5.6, -.25, -3, .25, 5);
    jutt(K, 'pudel', -7, 2, 'Vaata pudeleid', ['1930: limonaad', 'viinapudel. tühi, muidugi', 'rohupudel, lõhnab ikka', 'see on moosipurk. au sees', 'kokku sada pudelit, ühtegi täis'], 1.2, n => { if (n >= 3) punkt(K, 'pudelid', 60, 'uurisid pudelikogu'); });
    jutt(K, 'kopu', -4.3, 1.3, 'Koputa pudelit', ['DING', 'dong', 'ding ding. näpud eemale', 'see oli peaaegu lugu'], 1.1, n => { heli(K, 'klirin'); if (n == 4) punkt(K, 'lugu', 40, 'mängisid pudelitel loo'); });
    // the giant bottle
    P.toru(0x2f7a52, -1.4, 0, -3.9, .55, .55, 1.3, 12); P.toru(0x2f7a52, -1.4, 1.3, -3.9, .55, .18, .4, 12); P.toru(0x2f7a52, -1.4, 1.7, -3.9, .18, .18, .5, 10); P.toru(PU, -1.4, 2.2, -3.9, .2, .2, .15, 10); P.kast(VA, -1.8, .5, -3.38, -1, 1, -3.34); K.ring(-1.4, -3.9, .6, 0, 2.3);
    jutt(K, 'suur', -1.6, -2.7, 'Karju pudelisse', ['HUUU', 'kaja vastas: mine koju', 'põhjas on keegi v'], 1.1, () => punkt(K, 'karju', 30, 'karjusid hiidpudelisse'));
    K.inimene({ x: -2.3, z: -1.8, a: -1.2, nimi: 'giid Maie', jutt: ['siin puhuti klaasi ligi sada aastat', 'aknaklaas, pudelid, kõik oma alevist', 'palun midagi taskusse ei pane', 'puhuda saab hoovis', 'pooled purgid on vanaema keldrist'], look: { top: 0x2a6a6a, hair: 0xb8b0a0, age: 55, female: 1, glasses: 1 } });
    // ---- the story of the works: a model with a smoking chimney, the coloured window, the crooked mirror, glass under covers
    P.kast(PU, 2.4, .7, -1, 5.4, .8, 1); for (const x of [2.5, 5.2]) for (const z of [-.9, .8]) P.kast(TU, x, 0, z, x + .1, .7, z + .1); K.takista(2.4, 0, -1, 5.4, .85, 1); P.kast(0x5a7a4a, 2.45, .8, -.95, 5.35, .82, .95);
    for (const [x0, z0, x1, z1, y] of [[2.7, -.6, 4, .1, 1.15], [4.3, -.2, 5.1, .7, 1.05], [2.8, .4, 3.5, .8, 1]]) { P.kast(PA, x0, .82, z0, x1, y, z1); P.kast(KA, x0 - .04, y, z0 - .04, x1 + .04, y + .08, z1 + .04); for (let x = x0 + .1; x < x1 - .1; x += .26) P.kast(0xffe9a0, x, .9, z1, x + .12, y - .06, z1 + .01); }
    P.toru(PA, 4.6, .82, -.6, .09, .06, .85, 7);
    const suits = [0, 1, 2].map(i => { const m = new T.Mesh(new T.SphereGeometry(.07, 7, 5), K.mat(0xd8d8d4)); K.g.add(m); K.lahti(m); return m; }); K.tick((dt, t) => suits.forEach((m, i) => { const f = (t * .3 + i / 3) % 1; m.position.set(4.6 + f * .3, 1.72 + f * .7, -.6); m.scale.setScalar(.5 + f); }));
    jutt(K, 'mudel', 3.9, 2, 'Vaata vabriku mudelit', ['vabrik andis leiva', 'korsten suitseb päriselt. peaaegu', 'see väike mees on lõunal'], 1.3, () => punkt(K, 'mudel', 30, 'uurisid klaasivabrikut'));
    const x = u - .16; P.kast(KA, x - .02, .8, -1.7, x, 3, 1.7); for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) P.kast(KL[(i * 2 + j * 3) % KL.length], x - .05, .88 + j * .52, -1.62 + i * .55, x - .02, 1.34 + j * .52, -1.12 + i * .55);
    jutt(K, 'vitraaz', 7, 0, 'Vaata vitraaži', ['värviline nagu pohmell', 'seda on ilus vaadata', 'üks ruut on puudu. ära vaata mind'], 1.3);
    P.kast(KA, 1.2, .2, -v + .13, 2.8, 2.5, -v + .18); P.kast(0xc8e0e8, 1.32, .32, -v + .18, 2.68, 2.38, -v + .2); P.kast(0xeaf6fa, 1.6, .5, -v + .2, 1.75, 2.2, -v + .21);
    jutt(K, 'peegel', 2, -4, 'Vaata kõverpeeglisse', ['pea nagu arbuus', 'lõpuks ometi pikk', 'peegel naerab, mina mitte'], 1.1, () => punkt(K, 'peegel', 20, 'nägid end kõveras klaasis'));
    for (const [px, pz, c, i] of [[5.2, -3.8, KL[4], 0], [6.8, -3.2, KL[1], 1], [6.3, 3.6, KL[2], 2]]) { P.kast(VA, px - .35, 0, pz - .35, px + .35, 1, pz + .35); K.takista(px - .35, 0, pz - .35, px + .35, 1.5, pz + .35); if (i == 0) { P.toru(c, px, 1, pz, .1, .03, .12, 9); P.toru(c, px, 1.12, pz, .03, .22, .4, 9); } else if (i == 1) { P.toru(c, px, 1, pz, .12, .26, .2, 9); P.toru(c, px, 1.2, pz, .26, .08, .24, 9); P.toru(c, px, 1.44, pz, .08, .12, .12, 9); } else { P.toru(c, px, 1, pz, .24, .24, .18, 10); P.toru(c, px + .1, 1.18, pz, .11, .11, .2, 8); P.toru(c, px + .1, 1.38, pz, .08, .03, .08, 8); } }
    jutt(K, 'vaas', 5.4, -2.8, 'Vaata vaasi', ['puhutud käsitsi', 'maksab rohkem kui opel', 'ära aevasta'], 1.1);
    jutt(K, 'part', 6, 2.6, 'Vaata klaasparti', ['part vaatab vastu', 'töömehed tegid lõuna ajal', 'sellel pole nime. nüüd on: Peeter'], 1.1, () => punkt(K, 'part', 20, 'panid klaaspardile nime'));
    P.lopp(); for (const x of [-4, 4]) K.valgus(x, 3.2, 0, 0xfff0d8, 9, 12);
  }
  Koht({
    id: 'jarvakandi_klaasimuuseum', nimi: 'Järvakandi klaasimuuseum', x: 5354, z: 72369.3, a: -.078, r: 34, kaugus: 400, etak: [137372, 6134799, 6134798], takso: [5349.6, 72351.8, 0.25],
    valis, sees: { sees: { h: 3.6, valis: true, tee } }, tapp: []
  });
}
