// Juminda majakas (1937): a slim white concrete tower, red on top, two galleries and a lantern, in the pines at the tip of the peninsula; big stones. Frame: the foot of the tower, +z south to the track.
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
  const VALGE = 0xf4f2ea, PUNA = 0xb8342a;
  function torn(K, y) { sil(K, 0, y - 1, 0, 1.45, 1.55, 14, VALGE, 14); sil(K, 0, y + 13, 0, 1.2, 1.45, 8, VALGE, 14); sil(K, 0, y + 17, 0, 1.28, 1.34, 4.2, PUNA, 14);
    for (const [h, r] of [[21, 2.2], [23.6, 1.8]]) { sil(K, 0, y + h, 0, r, r - .2, .25, HALL, 14); for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2; kast(K, sin(a) * (r - .1), y + h + .25, cos(a) * (r - .1), .05, .8, .05, MUST, false, a); } const m = K.mesh(new T.TorusGeometry(r - .1, .04, 4, 20), M(K, MUST), 0, y + h + 1.05, 0); m.rotation.x = H2; }
    sil(K, 0, y + 21.2, 0, 1.15, 1.15, 2.4, PUNA, 12); sil(K, 0, y + 23.8, 0, .9, .9, 1.4, 0x8ac0d0, 8); K.mesh(new T.ConeGeometry(1.15, 1, 8), M(K, PUNA), 0, y + 25.7, 0); sil(K, 0, y + 26.1, 0, .03, .03, 2.6, MUST, 4); }
  Koht({ id: 'juminda_tuletorn', nimi: 'Juminda majakas', x: 43172.5, z: -25115, a: 0, r: 22, kaugus: 600, takso: [43160, -25071.5, 2],
    valis(K) {
      const P = Pliiats(K), maa = maaK(K), y = maa(0, 0), r = K.rnd;
      torn(K, y); K.ring(0, 0, 1.55, y - 2, y + 4);
      // the door and two little windows
      { const W = lai(P, [-.65, 1.57], [.65, 1.57]); W.r(HALL, 0, 1.3, -.2 + y, y + 2.45); W.r(0x5a2a22, .15, 1.15, y, y + 2.25, .02); W.r(KU, .9, .98, y + 1.05, y + 1.15, .04); }
      for (const h of [6, 11.5]) kast(K, 0, y + h, 1.5, .4, .7, .12, KLAAS);
      const tuli = K.lahti(K.mesh(K.sph(.45, 8, 6), K.mat(0xfff0a0, { emissive: 0xffd860 }), 0, y + 24.5, 0)); K.tick((dt, t) => { tuli.visible = t % 2 < 1; });
      teg(K, 'uks', 0, 2.5, 'Proovi ust', () => { fx(K, 'pick'); mina(K, 'lukus. majakavaht läks seenele'); punkt(K, 'uks', 20, 'koputasid majakale'); }, { y });
      nali(K, 'patsuta', -2.3, .6, 'Patsuta majakat', ['betoon aastast 1937', 'peenike nagu kurk', 'kukkumist pole karta. ehk'], 15, 'patsutasid majakat', { y: maa(-2.3, .6) });
      // erratic boulders round about
      for (const [x, z, s] of [[-7, -4, 1.6], [6, -7, 1.1], [9, 4, .8], [-5, 8, .6], [3, -13, 2.1], [-11, -11, 1], [13, -10, 1.4]]) { const g = maa(x, z); const m = kera(K, x, g + s * .35, z, s, r() < .5 ? 0x8a8780 : 0x9a8a82, 1.2, .75, 1); m.rotation.y = r() * 3; K.ring(x, z, s, g - 1, g + s); }
      nali(K, 'kivi', -7, -1.6, 'Vaata kive', ['see tuli jääga Soomest', 'kivi nagu auto', 'all elab sisalik', 'ronida ei julge'], 25, 'vaatasid rändrahne', { y: maa(-7, -1.6), r: 2 });
      pink(K, 5, 5, -2.3, 1.8, maa(5, 5));
      { const x = -3, z = 6, g = maa(x, z); kast(K, x, g - .3, z, .12, 1.7, .12, PU, true); const s = K.silt('JUMINDA NEEM', 1.8, .4, { bg: '#3a5a3a', fg: '#f4f0d8' }); s.position.set(x, g + 1.35, z + .08); K.g.add(s); }
      for (const [x, z] of [[-14, 3], [-12, 12], [13, 11], [16, -3], [-15, -9], [8, 15]]) mand(K, x, z, 8 + r() * 5, maa(x, z));
      P.lopp();
    },
    kauge(K) { torn(K, 0); }, tapp: []
  });
}
