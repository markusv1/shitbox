// Loksa Maarja kirik (1853): a small plain village church among pines, square tower at the west end, wide arched windows; inside a beam ceiling, six-sided pulpit, altar painting, organ. Frame: the middle of the house, +z out of the west front.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, { sin, cos, min, max, abs, floor, hypot, atan2 } = Math, PU = 0x8a6238, TU = 0x4a2a1a, KU = 0xc9a03a, KLAAS = 0x34424e, VA = 0xf2efe6, HALL = 0x8d8a82, MUST = 0x1c1c20;
  const M = (K, c) => typeof c == 'number' ? K.mat(c) : c;
  // flat faces gathered by colour
  const Pliiats = K => { const B = new Map(), f = (c, ...p) => { const m = M(K, c); let l = B.get(m); if (!l) B.set(m, l = []); for (let i = 2; i < p.length; i++) l.push(...p[0], ...p[i - 1], ...p[i]); };
    return { f, lopp() { for (const [m, l] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(l, 3)); const u = new Float32Array(l.length / 3 * 2); for (let i = 0; i < l.length / 3; i++) { u[i * 2] = (l[i * 3] + l[i * 3 + 2]) / 3; u[i * 2 + 1] = l[i * 3 + 1] / 3; } g.setAttribute('uv', new T.BufferAttribute(u, 2)); g.computeVertexNormals(); K.mesh(g, m); } B.clear(); } }; };
  // a wall from p to q ([x, z]), seen from its front p is on the left
  const lai = (P, p, q) => { const L = hypot(q[0] - p[0], q[1] - p[1]), ux = (q[0] - p[0]) / L, uz = (q[1] - p[1]) / L, nx = -uz, nz = ux, at = (t, y, o = 0) => [p[0] + ux * t + nx * o, y, p[1] + uz * t + nz * o];
    const r = (c, t0, t1, y0, y1, o = 0) => P.f(c, at(t0, y0, o), at(t1, y0, o), at(t1, y1, o), at(t0, y1, o));
    // an opening with a round (k 1) or pointed (k 2) head
    const kaar = (c, t, w, y0, y1, k = 1, o = 0) => { const p = [at(t - w / 2, y0, o), at(t + w / 2, y0, o)]; for (let i = 0; i <= 8; i++) { const u = i / 8; p.push(at(t + cos(u * PI) * w / 2, y1 + (k == 2 ? (1 - abs(1 - 2 * u)) ** .7 * w * .7 : sin(u * PI) * w / 2), o)); } P.f(c, ...p); };
    return { L, at, r, kaar, a: atan2(nx, nz), b: atan2(-uz, ux), mid: [p[0] + ux * L / 2, p[1] + uz * L / 2] }; };
  // walls round a ring of the plan (outward faces) with their collisions; o(i, W) draws on edge i and returns its height
  const ringi = (K, P, ring, o) => { const s = ring.reduce((s, p, i) => { const q = ring[(i + 1) % ring.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0), r = s > 0 ? [...ring].reverse() : ring; r.forEach((p, i) => { const q = r[(i + 1) % r.length], W = lai(P, p, q), h = o(i, W) ?? 6; K.kastR(W.mid[0] - sin(W.a) * .15, W.mid[1] - cos(W.a) * .15, W.b, W.L / 2 + .05, .15, -3, h, null); }); };
  const jaod = (L, samm, serv = .6) => { const n = max(0, floor((L - 2 * serv) / samm)); return Array.from({ length: n }, (_, i) => L / 2 + (i - (n - 1) / 2) * samm); };
  const aken = (W, t, y, w, h, raam = VA, k = 0, klaas = KLAAS, o = .03) => { if (k) { W.kaar(raam, t, w + .24, y - .12, y + h - w * .4, k, o); W.kaar(klaas, t, w, y, y + h - w * .4, k, o + .015); } else { W.r(raam, t - w / 2 - .12, t + w / 2 + .12, y - .12, y + h + .12, o); W.r(klaas, t - w / 2, t + w / 2, y, y + h, o + .015); } W.r(raam, t - .03, t + .03, y, y + h - (k ? w * .4 : 0), o + .03); W.r(raam, t - w / 2, t + w / 2, y + h * .5, y + h * .5 + .05, o + .03); W.r(raam, t - w / 2 - .18, t + w / 2 + .18, y - .2, y - .1, o + .05); };
  // a roof over a rectangle, the ridge along the longer side; hipped, or with gables of colour gc
  const katus = (P, x0, z0, x1, z1, y, h, c, gc, o = .35) => { const piki = x1 - x0 >= z1 - z0, s = gc == null ? min(x1 - x0, z1 - z0) / 2 : -o, A = [x0 - o, y, z0 - o], B = [x1 + o, y, z0 - o], C = [x1 + o, y, z1 + o], D = [x0 - o, y, z1 + o];
    if (piki) { const m = (z0 + z1) / 2, R = [x0 + s, y + h, m], Q = [x1 - s, y + h, m]; P.f(c, D, C, Q, R); P.f(c, B, A, R, Q); if (gc == null) { P.f(c, A, D, R); P.f(c, C, B, Q); } else { P.f(gc, [x0, y, z0], [x0, y, z1], [x0, y + h, m]); P.f(gc, [x1, y, z1], [x1, y, z0], [x1, y + h, m]); } }
    else { const m = (x0 + x1) / 2, R = [m, y + h, z0 + s], Q = [m, y + h, z1 - s]; P.f(c, C, B, R, Q); P.f(c, A, D, Q, R); if (gc == null) { P.f(c, D, C, Q); P.f(c, B, A, R); } else { P.f(gc, [x0, y, z1], [x1, y, z1], [m, y + h, z1]); P.f(gc, [x1, y, z0], [x0, y, z0], [m, y + h, z0]); } } };
  const kast = (K, x, y, z, w, h, d, c, solid = false, a) => a === undefined ? K.box(x - w / 2, y, z - d / 2, x + w / 2, y + h, z + d / 2, M(K, c), solid) : K.kastR(x, z, a, w / 2, d / 2, y, y + h, M(K, c), solid);
  const sil = (K, x, y, z, r0, r1, h, c, n = 8) => K.mesh(K.cyl(r0, r1, h, n), M(K, c), x, y + h / 2, z);
  const kera = (K, x, y, z, r, c, sx = 1, sy = 1, sz = 1) => { const m = K.mesh(K.sph(r, 7, 5), M(K, c), x, y, z); m.scale.set(sx, sy, sz); return m; };
  const maaK = K => (x, z) => K.G?.W?.ground ? K.G.W.ground(...K.linna(x, z)) - K.g.position.y : 0;
  const mand = (K, x, z, h, y) => { sil(K, x, y - .2, z, .1, .2, h * .7, 0x8a5a36, 5); for (let i = 0; i < 3; i++) K.mesh(new T.ConeGeometry(h * (.2 - i * .04), h * .28, 6), M(K, i % 2 ? 0x2f5a36 : 0x37663c), x, y + h * (.6 + i * .17), z); K.ring(x, z, .22, y - 1, y + 3); };
  // doing things
  const mina = (K, t, s = 2.6) => K.G.say?.(K.G.P, t, s), toast = (K, t) => K.G.toast?.(t), fx = (K, n) => K.G.fx?.(n);
  const punkt = (K, key, n, t) => { if (K.o[key]) return toast(K, t); K.o[key] = 1; K.G.add?.(n, t); };
  const maksa = (K, n) => { if (K.G.maksa?.(n)) { fx(K, 'cash'); return true; } mina(K, 'raha otsas'); return false; };
  const teg = (K, id, x, z, label, fn, o = {}) => { let kuni = 0; return K.tegu({ id, x, z, r: 1.4, label, on: () => performance.now() > kuni, fn: () => { kuni = performance.now() + 1200; fn(); }, ...o }); };
  const nali = (K, id, x, z, label, l, n, tegi, o, heli = 'pick') => { let i = floor(K.rnd() * l.length); teg(K, id, x, z, label, () => { fx(K, heli); mina(K, l[i++ % l.length]); punkt(K, id, n, tegi); }, o); };
  const pink = (K, x, z, a, w = 1.8, y = 0, c = PU) => { const s = sin(a), q = cos(a); kast(K, x, y + .4, z, w, .07, .42, c, false, a); kast(K, x - s * .2, y + .55, z - q * .2, w, .35, .06, c, false, a); for (const i of [-1, 1]) kast(K, x + i * (w / 2 - .1) * q, y - .3, z - i * (w / 2 - .1) * s, .08, .7, .36, TU, false, a); K.takista(x - abs(q) * w / 2 - abs(s) * .2, y, z - abs(s) * w / 2 - abs(q) * .2, x + abs(q) * w / 2 + abs(s) * .2, y + .45, z + abs(s) * w / 2 + abs(q) * .2); for (const i of w > 1.3 ? [-w / 4, w / 4] : [0]) K.iste(x + i * q, z - i * s, a, { h: .47, y }); };
  // a plain room x0..x1, z0..z1: floor, ceiling, walls seen from inside and their collisions
  const tuba = (K, P, x0, x1, z0, z1, h, { sein = VA, porand = 0x8a6238, porand2 = 0x7c5630, lagi = VA, liist = 0xd8d0bc } = {}) => {
    for (let x = x0, i = 0; x < x1 - .01; x += .8, i++) { const b = min(x1, x + .8); P.f(i % 2 ? porand : porand2, [x, 0, z1], [b, 0, z1], [b, 0, z0], [x, 0, z0]); }
    P.f(lagi, [x0, h, z0], [x1, h, z0], [x1, h, z1], [x0, h, z1]); K.pind(x0, z0, x1, z1, 0);
    const S = { N: [[x0, z0], [x1, z0]], S: [[x1, z1], [x0, z1]], E: [[x1, z0], [x1, z1]], W: [[x0, z1], [x0, z0]] }, o = {};
    for (const k in S) { const W = o[k] = lai(P, ...S[k]); W.r(sein, 0, W.L, 0, h); W.r(liist, 0, W.L, 0, .16, .012); W.r(liist, 0, W.L, h - .14, h, .012); K.kastR(W.mid[0] - sin(W.a) * .15, W.mid[1] - cos(W.a) * .15, W.b, W.L / 2 + .3, .15, 0, h, null); }
    return o; };
  // a door leaf drawn on a wall, t metres along it
  const uksl = (W, t, w = 1.3, y = 2.3, c = TU) => { W.r(VA, t - w / 2 - .1, t + w / 2 + .1, 0, y + .1, .02); W.r(c, t - w / 2, t + w / 2, 0, y, .035); W.r(MUST, t - .02, t + .02, 0, y, .05); W.r(KU, t + .1, t + .17, 1.05, 1.13, .06); };
  const SEIN = 0xf0e8d4, NURK = 0xc8bca0, KATUS = 0x8a3a2e, AKNAD = [0x7a3a40, 0x3a5a7a, 0x8a7a30, 0x3a6a4a];
  const RING = [[7.3, -11.5], [6.9, 16.2], [-8.2, 16.1], [-7.9, -11.5], [-4.2, -16.6], [2.8, -16.6]];
  function torn(K) { const P = Pliiats(K), x0 = -3.6, x1 = 2.6, z0 = 10.4, z1 = 16.55, r = [[x0, z1], [x1, z1], [x1, z0], [x0, z0]];
    r.forEach((p, i) => { const W = lai(P, p, r[(i + 1) % 4]); W.r(SEIN, 0, W.L, 5.4, 13); W.r(VA, -.12, W.L + .12, 9, 9.3, .1); W.r(VA, -.15, W.L + .15, 12.7, 13.1, .14); W.kaar(VA, W.L / 2, 1.7, 9.9, 11.4, 1, .03); W.kaar(MUST, W.L / 2, 1.35, 10, 11.4, 1, .05); for (let k = -2; k <= 2; k++) W.r(VA, W.L / 2 + k * .28 - .03, W.L / 2 + k * .28 + .03, 10, 10.7, .09); W.r(VA, W.L / 2 - .7, W.L / 2 + .7, 10.7, 10.8, .1); });
    const cx = -.5, cz = (z0 + z1) / 2, tip = [cx, 17.6, cz]; r.forEach((p, i) => { const q = r[(i + 1) % 4]; P.f(KATUS, [p[0] + (p[0] - cx) * .08, 13.1, p[1] + (p[1] - cz) * .08], [q[0] + (q[0] - cx) * .08, 13.1, q[1] + (q[1] - cz) * .08], tip); });
    kera(K, cx, 17.7, cz, .25, KU); kast(K, cx, 17.8, cz, .1, 1.5, .1, KU); kast(K, cx, 18.7, cz, .8, .1, .1, KU); P.lopp(); }
  Koht({ id: 'loksa_kirik', nimi: 'Loksa Maarja kirik', x: 55457, z: -17450, a: -1.449, r: 34, kaugus: 500, etak: [58826], takso: [55492, -17450, 0],
    valis(K) {
      const P = Pliiats(K), maa = maaK(K);
      ringi(K, P, RING, (i, W) => { const h = 5.6; W.r(HALL, 0, W.L, -3, .6, .05); W.r(SEIN, 0, W.L, .6, h); W.r(VA, -.15, W.L + .15, h - .35, h, .18); if (W.L > 3) { W.r(NURK, 0, .45, .6, h, .06); W.r(NURK, W.L - .45, W.L, .6, h, .06); }
        const west = abs(W.a) < .1; if (!west) for (const t of jaod(W.L, 5.4, .2)) { aken(W, t, 1.4, 1.8, 3, VA, 1); for (let k = 0; k < 4; k++) W.r(AKNAD[k], t + (k % 2 ? .08 : -.5), t + (k % 2 ? .5 : -.08), k < 2 ? 1.55 : 2.2, k < 2 ? 2.05 : 2.7, .055); }
        else for (const t of [W.L / 2 - 5.3, W.L / 2 + 5.3]) aken(W, t, 1.5, 1.4, 2.6, VA, 1);
        return h; });
      // nave roof, the apse roof as a fan
      katus(P, -8, -11.5, 7.1, 16.1, 5.6, 4.2, KATUS, SEIN); { const t = [-.5, 9, -11.5]; const a = [RING[3], RING[4], RING[5], RING[0]].map(p => [p[0], 5.6, p[1]]); for (let i = 0; i < 3; i++) P.f(KATUS, t, a[i + 1], a[i]); }
      { const W = lai(P, [-8.2, 16.55], [7.2, 16.55]), t = 7.7; W.r(SEIN, t - 3.1, t + 3.1, -3, 5.6); W.r(VA, t - 3.2, t + 3.2, 5.3, 5.6, .1); W.kaar(VA, t, 2.3, 0, 2.6, 1, .03); W.kaar(TU, t, 1.9, 0, 2.6, 1, .05); W.r(MUST, t - .02, t + .02, 0, 3.4, .07); for (const s of [-.5, .5]) for (const [a, b] of [[.3, 1.2], [1.4, 2.4]]) W.r(PU, t + s - .3, t + s + .3, a, b, .08); aken(W, t, 6.6, 1, 1.5, VA, 1); }
      P.lopp(); torn(K);
      kast(K, -.5, maa(-.5, 17.4) - .3, 17.3, 3, .42, 1.4, HALL);
      // pines round the churchyard
      const r = K.rnd; for (const [x, z] of [[-13, 18], [11, 20], [14, 9], [-15, 7], [13, -4], [-14, -8], [11, -17], [-12, -20], [1, -23], [-19, 17], [18, 17]]) mand(K, x + r() * 2, z + r() * 2, 9 + r() * 5, maa(x, z));
      { const x = 6, z = 20, y = maa(x, z); pink(K, x, z, PI, 1.8, y); }
      K.uks(-.5, 16.55, 0, { to: 'saal', label: 'Astu kirikusse', y: maa(-.5, 17.5) });
    },
    kauge(K) { const P = Pliiats(K); ringi(K, P, RING, (i, W) => { W.r(SEIN, 0, W.L, -1, 5.6); return 5.6; }); katus(P, -8, -11.5, 7.1, 16.1, 5.6, 4.2, KATUS, SEIN); P.lopp(); torn(K); },
    sees: { saal: { h: 5.6, tee(K) {
      const P = Pliiats(K), S = tuba(K, P, -7, 6, -13.5, 13, 5.6, { sein: 0xf2ecdc, porand: 0x9a6a40, porand2: 0x8a5c36, lagi: 0xd8c8a0 });
      for (let z = -11; z < 13; z += 3) kast(K, -.5, 5.3, z, 13, .3, .3, TU);
      for (const k of ['E', 'W']) { const W = S[k]; for (const d of [5, 11.5, 18, 23]) { aken(W, d, 1.4, 1.7, 3, VA, 1, 0xa8c8e0); for (let i = 0; i < 4; i++) W.r(AKNAD[i], d + (i % 2 ? .1 : -.48), d + (i % 2 ? .48 : -.1), i < 2 ? 1.55 : 3, i < 2 ? 2 : 3.45, .055); } }
      uksl(S.S, 6.5, 1.8, 2.6);
      // altar, the painting of the resurrection, candles
      kast(K, -.5, 0, -11.8, 5, .25, 2.4, PU); kast(K, -.5, .25, -12.2, 2.6, 1, .9, VA, true); kast(K, -.5, .8, -11.72, .9, .9, .04, 0x8a2a30);
      { const W = S.N; W.r(KU, 5.1, 7.9, 1.7, 5.1, .02); W.r(0x283a5a, 5.3, 7.7, 1.9, 4.9, .03); W.kaar(0xf0d880, 6.5, 1.6, 2.6, 3.8, 1, .035); W.r(0xf4f0e8, 6.25, 6.75, 2.6, 3.9, .05); W.kaar(0xe0b490, 6.5, .36, 3.9, 4.1, 1, .06); W.r(0xf4f0e8, 5.8, 7.2, 3.4, 3.6, .055); W.r(0x6a6a5a, 5.5, 7.5, 1.95, 2.45, .045); }
      for (const x of [-1.5, .5]) { sil(K, x, 1.25, -12.2, .03, .08, .4, KU, 6); sil(K, x, 1.65, -12.2, .025, .025, .2, VA, 5); }
      const leek = K.lahti(new T.Group()); K.g.add(leek); for (const x of [-1.5, .5]) K.mesh(K.sph(.04, 6, 4), K.mat(0xffc84a, { emissive: 0xffa020 }), x, 1.9, -12.2, leek); leek.visible = false;
      teg(K, 'kyynal', -.5, -10.4, 'Süüta küünlad', () => { leek.visible = true; fx(K, 'pick'); mina(K, 'vaikne hetk'); punkt(K, 'kyynal', 30, 'süütasid küünlad'); });
      // the six-sided pulpit with a lily on its roof
      sil(K, 4, 0, -9, .3, .5, 1.3, PU, 6); sil(K, 4, 1.3, -9, .95, .75, 1.1, VA, 6); sil(K, 4, 2.4, -9, 1.02, 1.02, .1, KU, 6); sil(K, 4, 4.1, -9, .9, 1.05, .2, PU, 6); K.mesh(new T.ConeGeometry(.2, .5, 6), M(K, KU), 4, 4.55, -9); sil(K, 4, 4.3, -9, .03, .03, 1.3, TU, 5); K.ring(4, -9, 1, 0, 2.5);
      nali(K, 'kantsel', 3.2, -7.8, 'Vaata kantslit', ['liilia katuse peal', 'kuus nurka. lugesin üle', 'siit näeb, kes magab'], 15, 'uurisid kantslit');
      for (const z of [-7, -5.2, -3.4, -1.6, .2, 2, 3.8, 5.6]) for (const x of [-4.1, 2.9]) { kast(K, x, .42, z, 3.8, .06, .4, PU); kast(K, x, .48, z + .2, 3.8, .45, .06, PU); for (const i of [-1.85, 1.85]) kast(K, x + i, 0, z, .07, 1, .5, TU); K.takista(x - 1.9, 0, z - .2, x + 1.9, .5, z + .25); if (z == -3.4 || z == 2) for (const i of [-1, 1]) K.iste(x + i, z, PI, { h: .48 }); }
      // the organ on its gallery and the old harmonium
      kast(K, -.5, 3, 11.9, 13, .2, 2.2, PU); for (let x = -6.4; x < 5.6; x += .6) kast(K, x, 3.2, 10.85, .1, .8, .1, VA); kast(K, -.5, 4, 10.85, 13, .08, .14, PU);
      kast(K, -.5, 3.2, 12.4, 2.6, .9, .8, TU); for (let i = 0; i < 9; i++) sil(K, -1.6 + i * .275, 4.1, 12.3, .08, .08, 1.3 - abs(i - 4) * .12, 0xc8ced2, 6);
      kast(K, -5.6, 0, -10, 1.1, 1.05, .6, TU, true); kast(K, -5.6, .75, -9.65, .9, .05, .2, VA);
      nali(K, 'harm', -5.6, -8.9, 'Mängi harmooniumi', ['puhh... pihh...', 'üle saja aasta vana. kõlab nii', 'köster vaatab halvasti'], 25, 'mängisid harmooniumi', undefined, 'klirin');
      for (const z of [-5, 3]) { sil(K, -.5, 4.2, z, .012, .012, 1.4, MUST, 4); sil(K, -.5, 4.1, z, .55, .55, .06, KU, 10); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; sil(K, -.5 + sin(a) * .55, 4.14, z + cos(a) * .55, .02, .02, .16, VA, 4); kera(K, -.5 + sin(a) * .5, 3.9, z + cos(a) * .5, .045, 0xd8ecf4, 1, 1.8, 1); } }
      K.inimene({ x: -3.2, z: -9.5, a: .5, nimi: 'kirikutädi', jutt: ['kroonlühtrid peideti sõja ajal ära', 'võta müts peast', 'harmooniumit ära torgi', 'pühapäeval tule ka'], look: { female: 1, top: 0x4a4a62, hair: 0xd0d0d0, age: 68 } });
      K.uks(-.5, 13, PI, { to: null, label: 'Mine välja' });
      K.valgus(-.5, 4, -9, 0xfff0d0, 7, 12); K.valgus(-.5, 3.8, 2, 0xfff0d8, 8, 15);
      P.lopp();
    } } }, tapp: []
  });
}
