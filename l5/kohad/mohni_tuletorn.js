// Mohni tuletorn (1852, rebuilt 1871): a round red brick tower with a white lantern gallery on a small island; a boat ride back to Viinistu. Frame: the foot of the tower, +z south to the path.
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
  const TELLIS = 0xa4503a, VUUK = 0x8a4230, VALGE = 0xf0ece2;
  function torn(K, y) { sil(K, 0, y - 1, 0, 3.3, 3.55, 3, 0x8d8a82, 14); sil(K, 0, y + 2, 0, 2.3, 3.2, 20, TELLIS, 16); for (let h = 4; h < 22; h += 2.2) sil(K, 0, y + h, 0, 3.2 - (h - 1.9) * .045, 3.2 - (h - 2) * .045, .08, VUUK, 16);
    sil(K, 0, y + 22, 0, 3, 2.4, .8, VALGE, 16); sil(K, 0, y + 22.8, 0, 3.2, 3.2, .18, VALGE, 16); for (let i = 0; i < 16; i++) { const a = i / 16 * PI * 2; kast(K, sin(a) * 3.05, y + 22.98, cos(a) * 3.05, .07, .9, .07, MUST, false, a); } const m = K.mesh(new T.TorusGeometry(3.05, .05, 4, 24), M(K, MUST), 0, y + 23.9, 0); m.rotation.x = H2;
    sil(K, 0, y + 23, 0, 1.7, 1.7, 1, VALGE, 12); sil(K, 0, y + 24, 0, 1.6, 1.6, 2, 0x8ac0d0, 10); for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2; kast(K, sin(a) * 1.62, y + 24, cos(a) * 1.62, .08, 2, .08, MUST, false, a); } K.mesh(new T.ConeGeometry(2, 1.6, 10), M(K, 0x8a2a24), 0, y + 26.8, 0); kera(K, 0, y + 27.7, 0, .28, MUST); }
  Koht({ id: 'mohni_tuletorn', nimi: 'Mohni tuletorn', x: 59135.9, z: -29660, a: 0, r: 25, kaugus: 900, etak: [8275409], takso: [59136, -29644.5, H2],
    valis(K) {
      const P = Pliiats(K), maa = maaK(K), y = maa(0, 0), r = K.rnd;
      torn(K, y); K.ring(0, 0, 3.5, y - 2, y + 5);
      { const W = lai(P, [-1, 3.55], [1, 3.55]); W.r(VALGE, .2, 1.8, y - .2, y + 2.3); W.kaar(VALGE, 1, 1.6, y + 2.2, y + 2.3, 1); W.r(0x3a4a3a, .4, 1.6, y, y + 2.2, .02); W.r(KU, 1.35, 1.43, y + 1.05, y + 1.15, .04); }
      for (const [h, R] of [[7, 2.98], [12, 2.76], [17, 2.53]]) { kast(K, 0, y + h, R, .75, 1.1, .12, VALGE); kast(K, 0, y + h + .12, R + .07, .45, .85, .04, KLAAS); }
      const tuli = K.lahti(K.mesh(K.sph(.7, 8, 6), K.mat(0xfff0a0, { emissive: 0xffd860 }), 0, y + 25, 0)); K.tick((dt, t) => { tuli.visible = t % 3 < 1.5; });
      teg(K, 'uks', 0, 4.4, 'Proovi ust', () => { fx(K, 'pick'); mina(K, 'lukus. 27 meetrit treppi jääb ära'); punkt(K, 'uks', 40, 'jõudsid Mohni majakani'); }, { y: maa(0, 4.4) });
      nali(K, 'ring', -4.6, 0, 'Vaata üles', ['kael jääb kangeks', 'punane tellis. käsitsi laotud', 'kajakas sihib'], 20, 'vaatasid majakale üles', { y: maa(-4.6, 0) });
      // the boat's post: the way back to the mainland
      { const x = 7, z = 9, g = maa(x, z); kast(K, x, g - .3, z, .14, 2, .14, PU, true); const s = K.silt('PAAT VIINISTUSSE', 2.2, .45, { bg: '#1a4a7a', fg: '#ffffff' }); s.position.set(x, g + 1.55, z + .1); K.g.add(s); kera(K, x + .5, g + .2, z, .28, 0xe05030);
        teg(K, 'paat', x, z + 1.1, 'Sõida paadiga Viinistusse', () => { fx(K, 'pick'); toast(K, 'mootor köhis ja läks käima'); punkt(K, 'paat', 30, 'sõitsid Mohnilt paadiga'); K.G.tele?.(56880, -25446, 0); }, { y: maa(x, z + 1.1) }); }
      for (const [x, z, s] of [[-9, -5, 1.3], [8, -8, .9], [-7, 9, .7], [11, 2, .6]]) { const g = maa(x, z); kera(K, x, g + s * .35, z, s, 0x8a8780, 1.2, .75, 1); K.ring(x, z, s, g - 1, g + s); }
      pink(K, -6, 6, 2.4, 1.8, maa(-6, 6));
      for (const [x, z] of [[-14, -6], [-12, 6], [14, -5], [-4, -13]]) mand(K, x, z, 7 + r() * 4, maa(x, z));
      P.lopp();
    },
    kauge(K) { torn(K, 0); }, tapp: []
  });
}
