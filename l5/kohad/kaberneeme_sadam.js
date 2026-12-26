// Kaberneeme sadam: a small fishing harbour among pines and sand, plank jetties with boats, a smoked fish stall with its smoke oven. Frame: on the quay, +z out over the basin (east), +x north.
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
  const LAUD = 0x9a7a54, VAI = 0x4a3a2a;
  const paat = (K, x, z, a, c) => { const s = sin(a), q = cos(a); kast(K, x, -.15, z, 1.5, .55, 3, c, false, a); kast(K, x + 1.75 * s, -.1, z + 1.75 * q, 1.05, .5, .7, c, false, a); kast(K, x, .4, z, 1.62, .1, 3, VA, false, a); kast(K, x - .5 * s, .5, z - .5 * q, 1.2, .08, .35, PU, false, a); };
  Koht({ id: 'kaberneeme_sadam', nimi: 'Kaberneeme sadam', x: 30248, z: -10722, a: H2, r: 36, kaugus: 450, takso: [30222, -10760, H2],
    valis(K) {
      const P = Pliiats(K), maa = maaK(K), r = K.rnd, y0 = K.g.position.y, D = .6 - y0;
      // two jetties from the shore out into the water, sloping down from the quay
      for (const [x, z0, z1, y1, s0] of [[-4, 3.5, 26, 1.32, 5], [5, 3, 22, .8, 3]]) { const g = y1 - y0, h = z => z < s0 ? g : g + (D - g) * min(1, (z - s0) / 5); K.pind(x - 1, z0, x + 1, z1, (a, z) => h(z));
        for (let z = z0; z < z1 - .1; z += .5) { const a = h(z), b = h(z + .46); P.f(floor(z * 2) % 2 ? LAUD : 0x8a6a48, [x - 1, b, z + .46], [x + 1, b, z + .46], [x + 1, a, z], [x - 1, a, z]); }
        for (let z = z0 + 2; z <= z1; z += 3) for (const i of [-.95, .95]) sil(K, x + i, -2 - y0, z, .1, .1, h(z) + 2 + y0 + .25, VAI, 6); }
      for (const [x, z, a, c] of [[-6.4, 15, 0, 0x2a5a8a], [-1.7, 20, PI, 0xb8342a], [2.6, 14, 0, 0xf0ead8], [7.4, 18, PI, 0x3a6a4a]]) paat(K, x, z, a, c);
      teg(K, 'varvas', -4, 24.5, 'Proovi vett varbaga', () => { fx(K, 'pick'); mina(K, 'kümme kraadi. juuli keskel'); punkt(K, 'vesi', 20, 'proovisid merd'); }, { y: D });
      nali(K, 'kajut', 5, 18, 'Vaata paate', ['nimi on Tormilind. lekib', 'see punane ei käivitu', 'keegi magab presendi all'], 15, 'vaatasid paate', { y: D });
      // the fish stall and the smoke oven
      { const x = -9, z = -2, y = maa(x, z); for (const i of [-1.6, 1.6]) for (const j of [-1, 1]) kast(K, x + i, y - .3, z + j, .14, 2.8, .14, PU, true); kast(K, x, y + 2.45, z, 3.8, .14, 2.8, 0x7a3c30); kast(K, x, y - .3, z + .9, 3, 1.3, .6, LAUD, true);
        for (let i = 0; i < 9; i++) kera(K, x - 1.2 + i * .3, y + 1.06, z + .9, .1, i % 3 ? 0xb07828 : 0x8a5a20, .7, .5, 2.4);
        const s = K.silt('SUITSUKALA', 2.6, .5, { bg: '#f0e6c8', fg: '#2a3a5a' }); s.position.set(x, y + 2.2, z + 1.1); K.g.add(s);
        K.inimene({ x, z: z - .1, y: maa(x, z - .1), a: 0, nimi: 'kalamees Ants', jutt: ['lest on värske. eile ujus', 'angerjat ei ole. ära küsi', 'tuul on läänest. kala ka'], look: { top: 0x3a5a3a, hair: 0xb0b0b0, age: 66 } });
        for (const [id, i, label, hind, utle, p, tegi] of [['lest', -.9, 'Osta suitsulest (3 €)', 3, 'sõrmed rasvased. ime hea', 40, 'sõid suitsulesta'], ['raim', .9, 'Osta suitsuräim (1 €)', 1, 'pea ka või v', 25, 'sõid suitsuräime']])
          teg(K, id, x + i, z + 1.9, label, () => { if (!maksa(K, hind)) return; fx(K, 'gulp'); mina(K, utle); punkt(K, id, p, tegi); }, { y: maa(x + i, z + 1.9), r: .9 }); }
      { const x = -13, z = -2, y = maa(x, z); kast(K, x, y - .3, z, 1.1, 2.1, 1, 0x3a302a, true); kast(K, x, y + 1.8, z, 1.3, .12, 1.2, MUST); kast(K, x, y + .4, z + .51, .6, .8, .04, 0x6a5040); sil(K, x, y + 1.9, z, .12, .12, .5, MUST, 6);
        const suits = [0, 1, 2].map(i => K.lahti(K.mesh(K.sph(.18 + i * .05, 6, 4), K.mat(0xc8c8c4, { transparent: true, opacity: .55 }), x, y + 2.6 + i * .5, z))); K.tick((dt, t) => suits.forEach((m, i) => { const u = (t * .25 + i / 3) % 1; m.position.set(x + u * .8, y + 2.45 + u * 1.8, z); m.scale.setScalar(.5 + u); }));
        nali(K, 'ahi', x, 0, 'Piilu suitsuahju', ['lepp põleb. hea hais', 'silmad kipitavad', 'ära näpi. Ants näeb'], 10, 'piilusid suitsuahju', { y: maa(x, 0) }); }
      pink(K, -.5, 1, 0, 2, maa(-.5, 1));
      // crates, floats and a net heap
      for (const [x, z, c] of [[9, 0, 0x2a6a8a], [9.9, .3, 0x2a6a8a], [9.4, .1, 0xc88a20]]) { const y = maa(x, z) + (c == 0xc88a20 ? .5 : 0); kast(K, x, y, z, .8, .5, .6, c, true); }
      { const y = maa(12, 3); kera(K, 12, y + .2, 3, .7, 0x4a4a40, 1.3, .45, 1); for (const [i, j] of [[-.4, .2], [.3, -.3], [.5, .3]]) kera(K, 12 + i, y + .5, 3 + j, .14, 0xe05030); K.ring(12, 3, .8, y, y + .7); }
      { const y = maa(2, -4); for (const i of [-1.4, 1.4]) kast(K, 2 + i, y - .3, -4, .14, 2.2, .14, PU, true); const s = K.silt('KABERNEEME SADAM', 3, .55, { bg: '#1a4a7a', fg: '#ffffff' }); s.position.set(2, y + 1.65, -3.9); K.g.add(s); }
      for (const [x, z] of [[-17, -8], [-11, -11], [-3, -13], [8, -10], [15, -8], [19, -1], [-19, 1]]) mand(K, x + r(), z + r(), 8 + r() * 5, maa(x, z));
      P.lopp();
    }, tapp: []
  });
}
