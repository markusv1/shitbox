// Loksa rand ja kraanad: liivarand lahe ääres, jäätiseputka, riietuskabiin, ujumine; põhja pool laevatehase kraanad. Frame: on the sand, +z out to sea (west), +x south.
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
  // the yard cranes stand 500 m north of the beach, on the quay of the old shipyard
  const kraanad = K => { const y = 2.6 - K.g.position.y; for (const [x, z, a, h] of [[-530, 117, .5, 34], [-575, 167, -.4, 28], [-505, 197, 2.2, 24]]) { const c = 0xd8a020;
    for (const i of [-4, 4]) for (const j of [-4, 4]) kast(K, x + i, y, z + j, 1.1, 10, 1.1, c); kast(K, x, y + 10, z, 10, 1.6, 10, c); kast(K, x, y + 11.6, z, 3, h - 11, 3, c); kast(K, x, y + h, z, 6, 4, 6, 0xd8d4c8);
    kast(K, x + sin(a) * 12, y + h + 3, z + cos(a) * 12, 1.6, 1.6, 30, c, false, a); kast(K, x - sin(a) * 7, y + h + 2, z - cos(a) * 7, 4, 3, 8, 0x55555a, false, a); kast(K, x + sin(a) * 26, y + h - 9, z + cos(a) * 26, .3, 12, .3, MUST); } };
  const vette = K => { const g = K.G, P = g.P, c = g.koht?.(K, 0, 23, 0); if (!c || P.sc) return; const tagasi = K.linna(0, 11); c.y = .12;
    const q = P.sc = { ...c, pose: (m, t) => { m.body.rotation.x = -H2; m.body.position.set(0, .16, .85); m.armL.rotation.set(-1.6 + sin(t * 2) * 1.4, 0, .4); m.armR.rotation.set(-1.6 - sin(t * 2) * 1.4, 0, -.4); }, cam: [c.face + PI * .75, .45, 4.5], out: [tagasi[0], g.W.ground(...tagasi), tagasi[1], c.face] };
    g.hiljem?.(14, () => { if (P.sc === q) P.sc = null; }); fx(K, 'pick'); mina(K, 'KÜLM! ... ei, hea'); punkt(K, 'ujumine', 80, 'käisid ujumas'); };
  Koht({ id: 'loksa_keskus', nimi: 'Loksa rand', x: 54495, z: -17900, a: -H2, r: 40, kaugus: 800, takso: [54556, -17982, -H2],
    valis(K) {
      const P = Pliiats(K), maa = maaK(K);
      // the ice cream stall
      { const x = -8, z = -6, y = maa(x, z); K.box(x - 1.5, y - .4, z - 1.2, x + 1.5, y + 2.4, z, M(K, 0x6fb8c8)); kast(K, x, y + 1, z + .15, 3.1, .1, .5, VA); K.takista(x - 1.5, y, z, x + 1.5, y + 1.1, z + .4);
        kast(K, x, y + 1.25, z + .02, 2.2, .85, .04, 0x2a3a44); for (let i = 0; i < 8; i++) kast(K, x - 1.4 + i * .4, y + 2.4, z + .1, .4, .1, 1.1, i % 2 ? VA : 0xd8504a);
        for (const [i, c] of [[-.7, 0xf4a0b8], [0, 0xf6ecc0], [.7, 0x8a5a3a]]) kera(K, x + i, y + 1.18, z + .2, .14, c);
        const s = K.silt('JÄÄTIS', 2, .5, { bg: '#f8f2dc', fg: '#c03040' }); s.position.set(x, y + 2.75, z + .2); K.g.add(s);
        K.inimene({ x: x - 1.9, z: z + .2, y, a: .3, nimi: 'jäätisetädi', jutt: ['vanill sai otsa. võta vanill', 'kraana juht käib iga päev', 'vesi on soe. ma ei ole proovinud'], look: { female: 1, top: 0xf0f0ea, hair: 0xd8b060, age: 55 } });
        teg(K, 'jaatis', x, z + 1.2, 'Osta jäätis (2 €)', () => { if (!maksa(K, 2)) return; fx(K, 'gulp'); mina(K, ['mmm. plombiir', 'aju külmus ära', 'kajakas vaatab. ei anna'][floor(K.rnd() * 3)]); punkt(K, 'jaatis', 30, 'sõid rannas jäätist'); }, { y }); }
      // the changing cabin, open towards the sea
      { const x = 7, z = -5, y = maa(x, z), c = 0x4a86b8; for (const [a, b, d, e] of [[-.8, -.8, .8, -.72], [-.8, -.8, -.72, .8], [.72, -.8, .8, .8]]) K.box(x + a, y + .25, z + b, x + d, y + 2, z + e, M(K, c)); for (const i of [-.76, .76]) for (const j of [-.76, .76]) kast(K, x + i, y - .3, z + j, .08, 2.4, .08, VA);
        nali(K, 'kabiin', x, z + 1.3, 'Vaheta riided', ['aluspüksid jäid koju', 'keegi vaatab altpoolt', 'valed püksid. kellegi omad'], 20, 'vahetasid rannas püksid', { y }); }
      // towels, umbrellas, a ball and the net
      for (const [x, z, c, d] of [[-3, 3, 0xd8504a, 0xf2c040], [4, 4.5, 0x3a7ac0, 0xd8504a]]) { const y = maa(x, z); kast(K, x, y + .02, z, 1, .06, 1.9, c, false, .2); sil(K, x + 1, y - .2, z - .4, .03, .03, 2.1, VA, 5); K.mesh(new T.ConeGeometry(1.1, .45, 10), M(K, d), x + 1, y + 2.05, z - .4); K.ring(x + 1, z - .4, .08, y, y + 2); }
      { const y = maa(-3, 3); teg(K, 'ratik', -3, 3, 'Peesita rätikul', () => { fx(K, 'pick'); mina(K, 'liiv on püksis'); punkt(K, 'peesit', 20, 'peesitasid Loksa rannas'); }, { y }); }
      for (const x of [13, 19]) { const y = maa(x, 1); sil(K, x, y - .3, 1, .06, .06, 2.6, TU, 6); K.ring(x, 1, .08, y, y + 2.3); } { const y = maa(16, 1); for (const h of [1.5, 1.9, 2.2]) kast(K, 16, y + h, 1, 6, .04, .03, VA); for (let i = 0; i < 12; i++) kast(K, 13.4 + i * .48, y + 1.5, 1, .02, .72, .02, VA);
        kera(K, 14.5, maa(14.5, 3) + .16, 3, .16, 0xf6f0d8); nali(K, 'pall', 14.5, 3, 'Löö palli', ['merre. mine too', 'võrku. klassika', 'kajakale pähe'], 25, 'mängisid võrku', { y }, 'klirin'); }
      { const x = -1, z = -8, y = maa(x, z); pink(K, x, z, 0, 2, y); sil(K, x + 1.8, y - .2, z, .3, .25, 1, 0x3a5a3a, 8); K.ring(x + 1.8, z, .32, y, y + .8); }
      { const x = 2, z = -10, y = maa(x, z); for (const i of [-1.6, 1.6]) kast(K, x + i, y - .3, z, .14, 2.2, .14, PU, true); const s = K.silt('LOKSA RAND', 3.4, .65, { bg: '#f2ead0', fg: '#1a5a7a' }); s.position.set(x, y + 1.6, z + .1); K.g.add(s); }
      // a buoy to swim to, a gull on a post
      kera(K, 3, .1 - K.g.position.y, 31, .35, 0xe05030); { const y = maa(-13, 9); sil(K, -13, y - .5, 9, .12, .14, 1.6, TU, 6); kera(K, -13, y + 1.25, 9, .18, VA, 1, .8, 1.4); kera(K, -13, y + 1.42, 9.2, .1, VA); kast(K, -13, y + 1.4, 9.34, .04, .04, .14, 0xe0a020); K.ring(-13, 9, .15, y, y + 1.4);
        nali(K, 'kajakas', -13, 8, 'Räägi kajakaga', ['kajakas: anna saia', 'kajakas teab, kus rahakott on', 'ta ei vasta. uhke'], 15, 'rääkisid kajakaga', { y }); }
      teg(K, 'ujuma', 0, 13, 'Mine ujuma', () => vette(K), { r: 2.5, y: maa(0, 13) });
      teg(K, 'veest', 0, 23, 'Tule veest välja', () => { K.G.P.sc = null; }, { sc: 1 });
      kraanad(K);
      P.lopp();
    },
    kauge(K) { kraanad(K); }, tapp: []
  });
}
