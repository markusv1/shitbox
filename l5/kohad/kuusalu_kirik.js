// Kuusalu Laurentsiuse kirik: old limestone church, cross-shaped, buttresses, a western tower with a baroque spire; inside vaults, a black and gold altar, chandeliers, organ, a bell rope. Frame: the crossing, +z out of the west door.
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
  const SEIN = 0xe4dfd0, PAAS = 0xb4ac98, KATUS = 0x6a4440, KIIVER = 0x3e5a52;
  const RING = [[13.4, 4.9], [7.2, 4.7], [7.3, 12.6], [4.6, 12.5], [4.3, 19.5], [-3.2, 19.4], [-3.3, 12.7], [-5, 12.6], [-5, 5.4], [-13.8, 5.1], [-13.7, -4.3], [-11, -4.1], [-10.7, -11.4], [-6, -11.2], [-6, -18.3], [-2.7, -21.9], [1.5, -21.8], [4.4, -18.6], [4.4, -5.9], [13.8, -5.9]];
  const paed = (W, h, r) => { for (let i = 0; i < W.L * .7; i++) { const t = r() * (W.L - 1) + .2, y = r() * min(h - 1, 7); W.r(i % 2 ? PAAS : 0x9e9682, t, t + .4 + r() * .5, y, y + .2 + r() * .15, .012 + i % 3 * .002); } };
  function torn(K) { const P = Pliiats(K), x0 = -3.3, x1 = 4.4, z0 = 12, z1 = 19.5, r = [[x0, z1], [x1, z1], [x1, z0], [x0, z0]], cx = .55, cz = (z0 + z1) / 2;
    r.forEach((p, i) => { const W = lai(P, p, r[(i + 1) % 4]); W.r(SEIN, 0, W.L, 7, 17); W.r(PAAS, -.12, W.L + .12, 11.6, 11.95, .1); W.r(PAAS, -.2, W.L + .2, 16.6, 17.1, .16); W.kaar(PAAS, W.L / 2, 1.8, 12.9, 14.8, 1, .03); W.kaar(MUST, W.L / 2, 1.4, 13, 14.8, 1, .05); for (const y of [13.4, 13.9, 14.4, 14.9]) W.r(HALL, W.L / 2 - .65, W.L / 2 + .65, y, y + .14, .08); W.kaar(VA, W.L / 2, 1.3, 15.7, 15.75, 1, .04); W.r(KU, W.L / 2 - .04, W.L / 2 + .04, 15.75, 16.3, .07); W.r(KU, W.L / 2, W.L / 2 + .42, 15.74, 15.8, .07); });
    // the baroque cap: a bulb, a lantern, a thin spire
    for (const [y, h, a, b] of [[17.1, 1.2, 5.2, 4.3], [18.3, 1.4, 4.3, 3.5], [19.7, 1, 3.5, 1.6], [20.7, 1.9, 1.3, 1.3], [22.6, .8, 2, 1.1], [23.4, .7, 1.1, .5], [24.1, 3.4, .5, .05]]) sil(K, cx, y, cz, b, a, h, y == 20.7 ? VA : KIIVER, 8);
    for (let i = 0; i < 4; i++) kast(K, cx + sin(i * H2) * 1.3, 21, cz + cos(i * H2) * 1.3, .5, 1.3, .1, MUST, false, i * H2);
    kera(K, cx, 27.7, cz, .3, KU); kast(K, cx, 27.9, cz, .09, 1.4, .09, KU); kast(K, cx, 28.7, cz, .8, .12, .06, KU); P.lopp(); }
  const katused = P => { katus(P, -5, -5.9, 4.4, 12.6, 7, 5.6, KATUS, SEIN); katus(P, -13.8, -5.9, 13.6, 5.1, 7, 4.6, KATUS, SEIN, .25); katus(P, -6, -18.3, 4.4, -5.9, 6.4, 4.4, KATUS, SEIN); katus(P, -10.9, -11.3, -6, -4, 4, 1.8, KATUS, SEIN, .15);
    const t = [-.8, 9, -18.3]; for (const [a, b] of [[[4.4, -18.6], [1.5, -21.8]], [[1.5, -21.8], [-2.7, -21.9]], [[-2.7, -21.9], [-6, -18.3]]]) P.f(KATUS, t, [a[0], 6.4, a[1]], [b[0], 6.4, b[1]]); };
  Koht({ id: 'kuusalu_kirik', nimi: 'Kuusalu Laurentsiuse kirik', x: 39502, z: -2569, a: 4.852, r: 34, kaugus: 700, etak: [555605], takso: [39452, -2562, 0],
    valis(K) {
      const P = Pliiats(K), maa = maaK(K), r = K.rnd;
      ringi(K, P, RING, (i, W) => { const [x, z] = W.mid, h = z < -11 ? 6.4 : x < -6 && z < -4 ? 4 : 7; W.r(PAAS, 0, W.L, -3, .7, .05); W.r(SEIN, 0, W.L, .7, h); paed(W, h, r); W.r(PAAS, -.1, W.L + .1, h - .3, h, .14);
        if (W.L > 3.2 && !(z > 18 && abs(x - .55) < 2)) for (const t of jaod(W.L, 4.4, .2)) aken(W, t, 1.8, 1.2, h - 2.6, PAAS, 2);
        return h; });
      // buttresses
      for (const [x, z, a] of [[-5.3, 9, -H2], [4.9, 9, H2], [-6.3, -14.5, -H2], [4.7, -14.5, H2], [-13.9, 5.2, -PI / 4], [13.9, 5, PI / 4], [-13.9, -4.4, -3 * PI / 4], [13.9, -6, 3 * PI / 4], [-3.6, 19.8, -PI / 4], [4.6, 19.8, PI / 4]]) { const y = maa(x, z); kast(K, x, y - 1, z, .8, 5, 1.2, PAAS, true, a); kast(K, x, y + 4, z, .7, 1.3, .7, SEIN, false, a); }
      katused(P);
      { const W = lai(P, [-3.3, 19.5], [4.4, 19.5]), t = 3.85; W.r(SEIN, 0, W.L, -3, 7); paed(W, 7, r); W.kaar(PAAS, t, 2.8, 0, 2.6, 2, .04); W.kaar(TU, t, 2, 0, 2.6, 2, .06); W.r(MUST, t - .02, t + .02, 0, 3.6, .08); for (const s of [-.5, .5]) for (const y of [.5, 1.5, 2.5]) W.r(MUST, t + s - .4, t + s + .4, y, y + .08, .09); aken(W, t, 5, 1, 1.6, PAAS, 1); }
      P.lopp(); torn(K);
      kast(K, .55, maa(.55, 20.3) - .3, 20.3, 3, .42, 1.5, PAAS);
      nali(K, 'paas', -5.2, 17, 'Katsu vana paasi', ['külm ja vana', 'siin on keegi 700 aastat ehitanud', 'sammal. päris sammal'], 15, 'katsusid keskaega', { y: maa(-5.2, 17), x: -4.2, r: 1.8 });
      { const x = 8, z = 18, y = maa(x, z); pink(K, x, z, -H2, 1.8, y); }
      K.uks(.55, 19.5, 0, { to: 'saal', label: 'Astu kirikusse', y: maa(.55, 20.5) });
    },
    kauge(K) { const P = Pliiats(K); ringi(K, P, RING, (i, W) => { W.r(SEIN, 0, W.L, -1, 7); return 7; }); katused(P); P.lopp(); torn(K); },
    sees: { saal: { h: 7.5, tee(K) {
      const P = Pliiats(K), x0 = -4.6, x1 = 4, z0 = -17.5, z1 = 12, h = 7.5, sein = 0xf0ecdf, liist = PAAS;
      // nave and choir with the two arms of the cross opening off them
      for (const [a, b, c, d] of [[x0, z0, x1, z1], [-12.8, -5, x0, 4.4], [x1, -5, 12.8, 4.4]]) { for (let x = a, i = 0; x < c - .01; x += .9, i++) for (let z = b, j = 0; z < d - .01; z += .9, j++) { const e = min(c, x + .9), f = min(d, z + .9); P.f((i + j) % 2 ? 0x9a9486 : 0x87827a, [x, 0, f], [e, 0, f], [e, 0, z], [x, 0, z]); } K.pind(a, b, c, d, 0); P.f(sein, [a, h, b], [c, h, b], [c, h, d], [a, h, d]); }
      const sm = (p, q, y = h) => { const W = lai(P, p, q); W.r(sein, 0, W.L, 0, y); W.r(liist, 0, W.L, 0, .25, .012); K.kastR(W.mid[0] - sin(W.a) * .15, W.mid[1] - cos(W.a) * .15, W.b, W.L / 2 + .15, .15, 0, y, null); return W; };
      const N = sm([x0, z0], [x1, z0]), S = sm([x1, z1], [x0, z1]), v = [sm([x1, z0], [x1, -5]), sm([x1, 4.4], [x1, z1]), sm([x0, z1], [x0, 4.4]), sm([x0, -5], [x0, z0])];
      for (const [W, l] of [[v[0], [3, 9]], [v[3], [3.5, 9.5]], [v[1], [3.8]], [v[2], [3.8]]]) for (const t of l) aken(W, t, 2.2, 1.2, 3.6, PAAS, 2, 0xa8c8e0);
      for (const s of [-1, 1]) { const a = s < 0 ? x0 : x1, b = s * 12.8; const e = sm(s < 0 ? [b, -5] : [a, -5], s < 0 ? [a, -5] : [b, -5]), f = sm(s < 0 ? [a, 4.4] : [b, 4.4], s < 0 ? [b, 4.4] : [a, 4.4]), g = sm(s < 0 ? [b, 4.4] : [b, -5], s < 0 ? [b, -5] : [b, 4.4]); aken(g, 4.7, 2, 1.6, 4, PAAS, 2, 0xa8c8e0); for (const W of [e, f]) aken(W, W.L / 2, 2.2, 1.2, 3.4, PAAS, 2, 0xa8c8e0); }
      // vault ribs
      for (const z of [-11, -5, 4.4]) { for (const x of [x0 + .15, x1 - .15]) kast(K, x, 0, z, .3, 4.6, .45, PAAS, z < -5); for (let i = 0; i < 10; i++) { const p = i => [-.3 - cos(i / 10 * PI) * 4.15, 4.6 + sin(i / 10 * PI) * 2.85]; const [a, b] = p(i), [c, d] = p(i + 1); P.f(PAAS, [a, b, z], [c, d, z], [c, d + .3, z], [a, b + .3, z]); P.f(PAAS, [c, d, z], [a, b, z], [a, b + .3, z], [c, d + .3, z]); } }
      uksl(S, 4.3, 1.8, 2.8);
      // the old altar wall: black with gold, a painting, columns
      kast(K, -.3, 0, -15.8, 5.6, .3, 2.6, PAAS); kast(K, -.3, .3, -16.4, 2.8, 1, .9, VA, true);
      { const t = 4.3; N.r(MUST, t - 2.4, t + 2.4, 1, 5, .02); N.r(KU, t - 2.6, t + 2.6, 5, 5.25, .05); N.r(MUST, t - 1.3, t + 1.3, 5.25, 6.4, .02); N.kaar(KU, t, 1.4, 5.4, 6.2, 1, .04); N.r(0x5a2a20, t - 1, t + 1, 2, 4.6, .04); N.r(0xe0c890, t - .08, t + .08, 2.4, 4.3, .06); N.r(0xe0c890, t - .6, t + .6, 3.6, 3.76, .06); for (const s of [-1.9, -1.35, 1.35, 1.9]) { N.r(KU, t + s - .12, t + s + .12, 1.4, 4.9, .08); for (let y = 1.7; y < 4.8; y += .5) N.r(0x8a6a20, t + s - .12, t + s + .12, y, y + .14, .09); } }
      for (const x of [-1.4, .8]) { sil(K, x, 1.3, -16.4, .05, .12, .5, 0xb8bcc0, 6); sil(K, x, 1.8, -16.4, .03, .03, .22, VA, 5); }
      const leek = K.lahti(new T.Group()); K.g.add(leek); for (const x of [-1.4, .8]) K.mesh(K.sph(.045, 6, 4), K.mat(0xffc84a, { emissive: 0xffa020 }), x, 2.07, -16.4, leek); leek.visible = false;
      teg(K, 'kyynal', -.3, -14.2, 'Süüta küünlad', () => { leek.visible = true; fx(K, 'pick'); mina(K, 'vaikne. hea on'); punkt(K, 'kyynal', 30, 'süütasid küünlad'); });
      nali(K, 'altar', 2.6, -14.2, 'Vaata altarit', ['aasta 1665. kuld läigib', 'sambad on keerdus', 'nii peent asja kodus ei ole'], 15, 'vaatasid vana altarit');
      // pews with a way down the middle and across the crossing
      for (const z of [-9, -7.4, 5.4, 7, 8.6]) for (const x of [-2.8, 2.2]) { kast(K, x, .42, z, 2.8, .06, .4, PU); kast(K, x, .48, z + .2, 2.8, .5, .06, PU); for (const i of [-1.35, 1.35]) kast(K, x + i, 0, z, .07, 1.05, .5, TU); K.takista(x - 1.4, 0, z - .2, x + 1.4, .5, z + .25); if (z == 5.4 || z == -7.4) K.iste(x, z, PI, { h: .48 }); }
      for (const z of [-6.5, .5, 6.5]) { sil(K, -.3, 4.4, z, .012, .012, 3, MUST, 4); kera(K, -.3, 4.4, z, .18, KU); for (const [R, y] of [[.7, 4.3], [.45, 4.75]]) for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; kast(K, -.3 + sin(a) * R / 2, y, z + cos(a) * R / 2, .03, .03, R, KU, false, a); sil(K, -.3 + sin(a) * R, y, z + cos(a) * R, .02, .02, .18, VA, 4); } }
      // organ loft over the door
      kast(K, -.3, 3.4, 10.9, 8.6, .22, 2.2, PU); for (let x = -4.3; x < 3.8; x += .55) kast(K, x, 3.6, 9.85, .1, .8, .1, VA); kast(K, -.3, 4.4, 9.85, 8.6, .08, .14, PU);
      kast(K, -.3, 3.6, 11.4, 3, .8, .8, VA); for (let i = 0; i < 11; i++) sil(K, -1.55 + i * .25, 4.4, 11.3, .07, .07, 1.8 - abs(i - 5) * .18, 0xc8ced2, 6);
      // the bell rope by the door
      sil(K, 3.3, 1, 10.8, .025, .025, 6.5, 0xb09060, 5); sil(K, 3.3, .95, 10.8, .07, .07, .25, 0x8a2a30, 6);
      nali(K, 'kell', 3.3, 10, 'Tõmba kellaköit', ['PÕMM', 'PÕMM. kogu alevik teab', 'kell on valatud 1759'], 30, 'helistasid kella', undefined, 'klirin');
      K.inimene({ x: 6, z: -1.5, a: -1.2, nimi: 'köster', jutt: ['tinanõud on vanemad kui su vanavanaisa', 'köit võib korra. mitte kaks', 'tasa, orel magab'], look: { top: 0x26262c, hair: 0x8a8a8a, age: 61 } });
      for (const x of [-9, 8.5]) { pink(K, x, -2.5, 0, 2.2); pink(K, x, 1.5, PI, 2.2); }
      K.uks(-.3, z1, PI, { to: null, label: 'Mine välja' });
      K.valgus(-.3, 5, -13, 0xfff0d0, 9, 13); K.valgus(-.3, 5, 0, 0xfff0d8, 10, 18); K.valgus(-.3, 4, 8, 0xffe8c8, 6, 10);
      P.lopp();
    } } }, tapp: []
  });
}
