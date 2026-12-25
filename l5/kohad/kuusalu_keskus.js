// Kuusalu alevik: the two storey shop and eating house by the bus stop on Kuusalu tee, inside a pie counter, shelves and tables. Frame: the middle of the house, +z the front to the road.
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
  const SEIN = 0xd8cfb8, TUME = 0x9a5040;
  const RING = [[-9.7, 13.9], [-9.9, 2.9], [-17.4, 2.8], [-17.5, -4.5], [-12.2, -4.5], [-12, -7.4], [-6.3, -7.3], [-6.2, -9.2], [5.4, -9.2], [5.4, -4.8], [9.5, -4.7], [9.6, -2.8], [18.4, -3.1], [18.4, 9.7], [6.1, 9.7], [6, 13.8]];
  Koht({ id: 'kuusalu_keskus', nimi: 'Kuusalu söögikoht ja pood', x: 39305, z: -2586, a: .838, r: 30, kaugus: 450, etak: [555918], takso: [39335.5, -2596, .5],
    valis(K) {
      const P = Pliiats(K), maa = maaK(K);
      ringi(K, P, RING, (i, W) => { W.r(HALL, 0, W.L, -3, .5, .05); W.r(SEIN, 0, W.L, .5, 7.4); W.r(TUME, -.1, W.L + .1, 3.4, 4, .1); W.r(TUME, -.1, W.L + .1, 7.1, 7.6, .12);
        const ees = abs(W.a) < .1 && W.mid[1] > 13; for (const t of jaod(W.L, 3.1)) { aken(W, t, 4.6, 1.5, 1.5, VA); if (!ees) aken(W, t, 1, 1.5, 1.6, VA); } return 7.4; });
      for (const [a, b, c, d] of [[-9.9, -7.3, 6, 13.9], [6, -4.7, 18.4, 9.7], [-17.5, -4.5, -9.9, 2.9], [-6.2, -9.2, 5.4, -7.3]]) P.f(0x5a5654, [a, 7.4 + b * .001, d], [c, 7.4 + b * .001, d], [c, 7.4 + b * .001, b], [a, 7.4 + b * .001, b]);
      // the shop front: big panes, the door, a canopy
      { const W = lai(P, [-9.7, 13.9], [6, 13.85]), t = 7.7; for (const [a, b] of [[1, 5.6], [10, 14.8]]) { W.r(TU, a - .1, b + .1, .55, 2.85, .02); W.r(0x6a92a8, a, b, .65, 2.75, .035); for (let u = a + 1.15; u < b - .2; u += 1.15) W.r(TU, u - .03, u + .03, .65, 2.75, .05); }
        W.r(VA, t - 1, t + 1, 0, 2.6, .03); W.r(0x3a5a6a, t - .85, t + .85, 0, 2.45, .045); W.r(VA, t - .03, t + .03, 0, 2.45, .06); for (const s of [-.14, .14]) W.r(KU, t + s - .03, t + s + .03, .9, 1.35, .065);
        kast(K, -2, 3, 14.6, 6, .18, 1.5, TUME); }
      P.lopp();
      { const s = K.silt('KUUSALU SÖÖGIKOHT', 6.4, .75, { bg: '#f4eed8', fg: '#8a2a20' }); s.position.set(-2, 3.72, 14.02); K.g.add(s); const t = K.silt('PIRUKAD · KOHV · POOD', 4.2, .45, { bg: '#8a2a20', fg: '#ffffff' }); t.position.set(-6.6, 3.02, 13.98); K.g.add(t); }
      { const x = 2.6, z = 15.2, y = maa(x, z); kast(K, x, y - .2, z, .7, 1.2, .06, TU, false, .4); kast(K, x, y + .25, z + .05, .55, .6, .02, VA, false, .4); K.ring(x, z, .3, y, y + 1); nali(K, 'tahvel', x, 16, 'Loe tahvlit', ['täna: hakklihakaste. eile ka', 'pirukas 1 euro. kaks ka 2', 'koer ootab õues'], 10, 'lugesid päevapakkumist', { y }); }
      for (const x of [-7.5, 4.5]) { const y = maa(x, 16.5); pink(K, x, 16.3, 0, 1.6, y); }
      // the bus shelter
      { const x = 11, z = 15, y = maa(x, z), c = 0x2a6a8a; kast(K, x, y - .3, z - .9, 3, 2.7, .1, c, true); for (const i of [-1.5, 1.5]) kast(K, x + i, y - .3, z - .25, .08, 2.7, 1.3, c, true); kast(K, x, y + 2.35, z, 3.3, .1, 2.2, 0x55555a); pink(K, x, z - .45, 0, 2.4, y);
        const s = K.silt('KUUSALU KESKUS', 2.2, .34, { bg: '#ffffff', fg: '#123' }); s.position.set(x, y + 2.15, z - .83); K.g.add(s);
        nali(K, 'buss', x + 2.2, z, 'Oota bussi', ['buss Tallinna läks 2 min tagasi', 'järgmine on homme. või täna', 'sõiduplaan on ära rebitud'], 15, 'ootasid bussi', { y: maa(x + 2.2, z) }); }
      K.uks(-2, 13.87, 0, { to: 'pood', label: 'Astu sisse', y: maa(-2, 14.8) });
    },
    sees: { pood: { h: 3.2, tee(K) {
      const P = Pliiats(K), S = tuba(K, P, -9.4, 5.6, -5, 13.4, 3.2, { sein: 0xe8d8b0, porand: 0xc8c0b0, porand2: 0xb4ac9c });
      uksl(S.S, 7.6, 1.6, 2.4, 0x3a5a6a); for (const t of [3, 12.2]) aken(S.S, t, .9, 3, 1.7, VA, 0, 0xa8d0e8);
      for (const t of [4, 9, 14]) aken(S.E, t, 1.1, 1.8, 1.4, VA, 0, 0xa8d0e8);
      // the food counter with the pies
      kast(K, -5, 0, 1.2, 5.4, 1.05, .8, 0x8a5030, true); kast(K, -5, 1.05, 1.2, 5.6, .07, .9, 0xd8d4c8);
      for (let i = 0; i < 12; i++) kera(K, -7.2 + i % 6 * .28, 1.18 + floor(i / 6) * .001, 1.05 + floor(i / 6) * .3, .13, i % 4 ? 0xc8903a : 0xb07028, 1, .55, .7);
      K.asi('kohvimasin', -3, 1.15, 0, { y: 1.12 }); K.asi('kassa', -4.4, 1.2, 0, { y: 1.12 }); K.asi('pudeliriiul', -5, -4.7, 0, { w: 3.5 }); K.asi('pliit', -8.3, -4.5, 0); sil(K, -8.3, .92, -4.5, .25, .25, .3, 0xb8bcc0, 10);
      { const s = K.silt('MENÜÜ: PIRUKAS 1 · SUPP 3 · KOHV 1', 4.6, .5, { bg: '#2a2a2e', fg: '#f4eed8' }); s.position.set(-5, 2.6, -4.94); K.g.add(s); }
      K.inimene({ x: -5, z: .2, a: 0, nimi: 'müüja Ülle', jutt: ['pirukas on soe. olid soojad', 'kirik on üle tee. ära kisa', 'buss ei oota. mina ka mitte'], look: { female: 1, top: 0xc04a40, hair: 0x6a4a2a, age: 47 } });
      for (const [id, x, label, hind, utle, p, tegi] of [['pirukas', -6.6, 'Osta pirukas (1 €)', 1, 'porgand ja muna. kuum!', 30, 'sõid Kuusalu pirukat'], ['supp', -4.6, 'Söö suppi (3 €)', 3, 'selle peale võib elada', 40, 'sõid suppi'], ['kohv', -2.6, 'Joo kohvi (1 €)', 1, 'must nagu öö', 20, 'jõid kohvi']])
        teg(K, id, x, 2.3, label, () => { if (!maksa(K, hind)) return; fx(K, 'gulp'); mina(K, utle); punkt(K, id, p, tegi); });
      // shop shelves
      K.asi('riiul_pood', 2.6, -1, 0, { w: 4 }); K.asi('riiul_pood', 2.6, 2, 0, { w: 4 }); K.asi('kylmkapp', 3, -4.6, 0, { n: 2 }); K.asi('korv', 4.6, 7, 0); K.asi('puuviljalett', 4.6, 4.6, -H2);
      nali(K, 'riiul', 2.6, 3.4, 'Vaata riiulit', ['tatar, tikud, õllepähklid', 'hapukurk on suurel kohal', 'müüakse ka kummikuid'], 10, 'käisid poes ringi');
      for (const [x, z] of [[-6, 6.5], [-6, 10.5], [1, 8.5]]) { K.asi('laud_ymar', x, z, 0); for (const [d, a] of [[-.85, H2], [.85, -H2]]) K.asi('tool', x + d, z, a); }
      K.inimene({ x: -6.85, z: 6.5, a: H2, pose: 'istub', nimi: 'onu Kalju', jutt: ['istun siin avamisest peale', 'Kolgas on loss. katus puudub', 'mulle üks kohv. sina maksad'], look: { top: 0x55603a, hair: 0xc8c8c8, age: 70 } });
      K.asi('mangumasin', -9, 4, H2); nali(K, 'loto', -8, 4, 'Proovi õnne', ['null', 'null. jälle', 'võitsid tikutopsi'], 15, 'proovisid õnne', undefined, 'klirin');
      K.uks(-2, 13.4, PI, { to: null, label: 'Mine välja' });
      K.valgus(-4, 2.8, 4, 0xfff0d8, 8, 12); K.valgus(2, 2.8, 2, 0xfff4e8, 6, 10);
      P.lopp();
    } } }, tapp: []
  });
}
