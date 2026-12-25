// Kuusalu rahvaranna muuseum Kolgas: a long low old house north of the manor; inside fishing nets, a boat, a loom, a net needle and farm things. Frame: the middle of the house, +z the front towards the manor.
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
  const SEIN = 0xe2d4ac, PAAS = 0x948e80, KATUS = 0x7a3c30, VORK = 0x4a4a40;
  const RING = [[19.1, -7.1], [18.9, -2.4], [21.8, -2.4], [21.7, 2.1], [18.9, 2.1], [19, 8.9], [-23.1, 9], [-23.1, -6.4], [-16.9, -6.4], [-16.9, -13.1], [-9, -13.2], [-9, -7], [6.2, -7.2], [6.2, -13.7], [13.7, -13.8], [13.7, -7.1]];
  // a net: thin crossed slats on a plane, along x (or z when a is H2)
  const vork = (K, x, y, z, w, h, a = 0, samm = .22) => { const s = sin(a), c = cos(a); for (let u = -w / 2; u <= w / 2; u += samm) kast(K, x + u * c, y, z - u * s, .015, h, .015, VORK, false, a); for (let v = 0; v <= h; v += samm) kast(K, x, y + v, z, w, .015, .015, VORK, false, a); for (let u = -w / 2 + .1; u < w / 2; u += .5) kera(K, x + u * c, y + h, z - u * s, .06, 0xa87840, 1.4, 1, 1); };
  const paat = (K, x, z, y, a, c) => { const s = sin(a), q = cos(a); kast(K, x, y, z, 1.3, .12, 3.2, 0x4a3020, false, a); for (const i of [-1, 1]) { kast(K, x + i * .68 * q, y + .1, z - i * .68 * s, .1, .42, 3.2, c, false, a); kast(K, x + i * .34 * q + 2 * s, y + .1, z - i * .34 * s + 2 * q, .1, .42, 1.15, c, false, a + i * -.6); kast(K, x + i * .34 * q - 2 * s, y + .1, z - i * .34 * s - 2 * q, .1, .42, 1.15, c, false, a + i * .6); } for (const v of [-.8, .7]) kast(K, x + v * s, y + .36, z + v * q, 1.3, .07, .25, PU, false, a); K.takista(x - abs(q) * .75 - abs(s) * 2.4, y, z - abs(s) * .75 - abs(q) * 2.4, x + abs(q) * .75 + abs(s) * 2.4, y + .6, z + abs(s) * .75 + abs(q) * 2.4); };
  Koht({ id: 'kolga_muuseum', nimi: 'Kolga muuseum', x: 49286, z: -8073, a: .4712, r: 30, kaugus: 450, etak: [546109], takso: [49268, -8045, 1.96],
    valis(K) {
      const P = Pliiats(K), maa = maaK(K);
      ringi(K, P, RING, (i, W) => { W.r(PAAS, 0, W.L, -3, .6, .05); W.r(SEIN, 0, W.L, .6, 3.5); W.r(VA, -.05, W.L + .05, 3.25, 3.5, .1); const ees = abs(W.a) < .1 && W.mid[1] > 8;
        for (const t of jaod(W.L, 3.3)) { if (ees && abs(W.at(t, 0)[0] + 12.5) < 2) continue; aken(W, t, 1.2, 1.1, 1.5, VA); } return 3.5; });
      katus(P, -23.1, -6.8, 19, 9, 3.5, 4, KATUS); for (const [a, c] of [[-16.9, -9], [6.2, 13.7]]) katus(P, a, -13.5, c, -5, 3.5, 2.4, KATUS, SEIN, .2); katus(P, 18, -2.4, 21.8, 2.1, 3.3, 1.6, KATUS, SEIN, .2);
      for (const x of [-15, -2, 12]) { kast(K, x, 5.5, 1, .9, 2.8, .9, PAAS); kast(K, x, 8.3, 1, 1.1, .18, 1.1, MUST); }
      { const W = lai(P, [-23.1, 9], [19, 8.9]), t = 10.6; W.r(VA, t - .95, t + .95, 0, 2.55, .04); W.r(TU, t - .75, t + .75, 0, 2.4, .06); W.r(MUST, t - .02, t + .02, 0, 2.4, .08); for (const s of [-.38, .38]) W.r(PU, t + s - .25, t + s + .25, .35, 2, .075); W.r(KU, t + .1, t + .18, 1.05, 1.15, .09); }
      P.lopp();
      { const s = K.silt('KOLGA MUUSEUM', 3.2, .55, { bg: '#f2e8c8', fg: '#3a2410' }); s.position.set(-12.5, 2.95, 9.12); K.g.add(s); }
      kast(K, -12.5, maa(-12.5, 9.7) - .3, 9.6, 2.2, .4, 1.2, PAAS);
      // the yard: a boat, nets drying, a barrel
      { const y = maa(3, 13); paat(K, 3, 13, y + .15, H2, 0x3a6a8a); for (const x of [-7.6, -3.4]) { const g = maa(x, 13); sil(K, x, g - .3, 13, .07, .09, 2.4, TU, 6); K.ring(x, 13, .1, g, g + 2); } vork(K, -5.5, maa(-5.5, 13) + .5, 13, 4.1, 1.4);
        const g = maa(9, 11); sil(K, 9, g - .1, 11, .36, .4, 1, 0x7a5430, 10); K.ring(9, 11, .4, g, g + 1);
        nali(K, 'tynn', 9, 12.2, 'Nuusuta tünni', ['heeringas. aastast 1983', 'uhh', 'tühi, aga mäletab'], 15, 'nuusutasid tünni', { y: g });
        nali(K, 'paat', 3, 15, 'Istu paati', ['aerud puuduvad', 'kuiva maa kapten', 'põhjas on auk. hea et muru all'], 15, 'sõitsid muru peal', { y: maa(3, 15) }); }
      K.uks(-12.5, 9, 0, { to: 'muuseum', label: 'Astu muuseumi', y: maa(-12.5, 10) });
    },
    sees: {
      muuseum: { h: 3.2, tee(K) {
        const P = Pliiats(K), S = tuba(K, P, -19, -5, -5, 8.4, 3.2, { sein: 0xd8ccb0, porand: 0x7a5a38, porand2: 0x6a4e30, lagi: 0xb89c70 });
        for (const x of [-17, -13, -9]) kast(K, x, 3, 1.7, .22, .2, 13.4, TU);
        uksl(S.S, 7.5, 1.5, 2.4); uksl(S.E, 7, 1.4, 2.3, 0x6a4a2a); for (const t of [2.5, 12]) aken(S.S, t, 1, 1.4, 1.4, VA, 0, 0xa8d0e8); for (const t of [3, 10.5]) aken(S.W, t, 1, 1.4, 1.4, VA, 0, 0xa8d0e8);
        // the loom
        { const x = -16.5, z = -2.6; for (const i of [-.8, .8]) for (const j of [-.7, .7]) kast(K, x + i, 0, z + j, .12, 1.9, .12, PU); for (const j of [-.7, .7]) { kast(K, x, 1.8, z + j, 1.72, .1, .1, PU); kast(K, x, .8, z + j, 1.72, .1, .1, PU); } for (let i = -.65; i <= .65; i += .1) kast(K, x + i, .86, z, .025, .02, 1.3, VA); for (let i = 0; i < 6; i++) kast(K, x, .87, z + .15 + i * .09, 1.35, .03, .09, [0xa83a2a, 0xf0ead8, 0x2a4a7a][i % 3]); K.takista(x - .9, 0, z - .8, x + .9, 1.9, z + .8);
          pink(K, x, z + 1.35, PI, 1.2); teg(K, 'kangas', x + 1.6, z + .9, 'Koo triip', () => { fx(K, 'pick'); mina(K, ['klõks. klõks', 'sassis. ära ütle', 'üks triip = pool tundi'][floor(K.rnd() * 3)]); punkt(K, 'kangas', 40, 'kudusid kaltsuvaipa'); }); }
        // spinning wheel, chest, milk churns, the wall of tools
        { const m = K.mesh(new T.TorusGeometry(.42, .04, 5, 16), M(K, PU), -9, .85, -4.2); for (let i = 0; i < 4; i++) { const q = kast(K, -9, .85, -4.2, .82, .03, .03, PU); q.rotation.z = i * PI / 4; q.position.set(-9, .85, -4.2); } for (const x of [-9.3, -8.7]) kast(K, x, 0, -4.2, .08, .9, .3, TU); K.takista(-9.5, 0, -4.5, -8.5, 1.2, -3.9); nali(K, 'vokk', -9, -3.2, 'Keeruta vokki', ['vurr', 'lõnga ei tule. villa pole', 'vanaema saaks paremini'], 15, 'keerutasid vokki'); }
        kast(K, -13, 0, -4.4, 1.4, .7, .8, 0x2a5a4a, true); kast(K, -13, .7, -4.4, 1.46, .14, .86, 0x22483a); for (const x of [-13.4, -12.6]) kast(K, x, .1, -3.98, .12, .6, .02, MUST); nali(K, 'kirst', -13, -3.2, 'Ava kaasavarakirst', ['sukad. kakskümmend paari', 'koiliblikas lendas näkku', 'põhjas on tühi pudel'], 20, 'piilusid kirstu');
        for (const z of [2, 3, 4]) { sil(K, -18.4, 0, z, .26, .28, .75, 0xb8bcc0, 8); sil(K, -18.4, .75, z, .14, .26, .18, 0xb8bcc0, 8); K.ring(-18.4, z, .3, 0, .9); }
        for (let i = 0; i < 7; i++) { kast(K, -18.96, 1.2 + i % 2 * .2, -3.5 + i * .55, .04, 1, .07, TU); kast(K, -18.95, 2.1 + i % 2 * .2, -3.5 + i * .55, .03, .12 + i % 3 * .1, .4 - i % 3 * .1, 0x6a6e72); }
        K.asi('laud', -12, 4, 0); for (const x of [-12.4, -11.7]) sil(K, x, .78, 4, .09, .07, .16, 0x9a6a40, 8); pink(K, -12, 5, PI, 1.6); pink(K, -12, 3, 0, 1.6);
        K.inimene({ x: -8, z: 3.2, a: -1, nimi: 'giid Maie', jutt: ['siin rannas elati kalast ja soolast', 'võrgud on teises toas', 'eksponaate ei sööda', 'Soome sõideti paadiga. soola viima'], look: { female: 1, top: 0x6a3a4a, hair: 0x9a9a9a, age: 63 } });
        K.uks(-11.5, 8.4, PI, { to: null, label: 'Mine välja' }); K.uks(-5, 2, -H2, { to: 'vorgud', label: 'Vaata võrke' });
        K.valgus(-12, 2.8, 1, 0xffe4bc, 9, 13);
        P.lopp();
      } },
      vorgud: { h: 3.2, tee(K) {
        const P = Pliiats(K), S = tuba(K, P, -5, 11, -5, 8.4, 3.2, { sein: 0x9ab4c0, porand: 0x8a7a60, porand2: 0x7a6a52, lagi: 0xc8b890 });
        uksl(S.W, 6.4, 1.4, 2.3, 0x6a4a2a); for (const t of [3, 8, 13]) aken(S.S, t, 1, 1.4, 1.4, VA, 0, 0xa8d0e8);
        vork(K, 0, .5, -4.85, 8, 2.2); vork(K, 10.85, .5, 1, 7, 2.2, H2);
        nali(K, 'vork', 0, -3.8, 'Vaata võrke', ['silmad on ühesuurused. käsitsi!', 'siia jäi 1960. aastal kingaga kala', 'korgid on kasetohust'], 25, 'uurisid võrke');
        paat(K, 3.5, -1, .35, H2, 0x6a4a30); for (const x of [2.5, 4.5]) kast(K, x, 0, -1, .3, .35, 1.2, TU);
        nali(K, 'paadis', 3.5, .8, 'Koputa paati', ['tõrv lõhnab veel', 'kõva kuusk', 'keegi koputas vastu'], 15, 'kontrollisid paati');
        // tying a knot, the dried fish, a seal
        kast(K, -1.5, .72, 4, 1.8, .07, .8, PU); for (const x of [-2.3, -.7]) kast(K, x, 0, 4, .1, .72, .7, TU); K.takista(-2.4, 0, 3.6, -.6, .8, 4.4); vork(K, -1.5, .8, 4, 1.2, .35);
        teg(K, 'solm', -1.5, 5.1, 'Proovi võrgusõlme', () => { fx(K, 'pick'); const n = (K.o.solm = (K.o.solm || 0) + 1); mina(K, n < 3 ? ['näpud on sõlmes', 'peaaegu!'][n - 1] : 'SÕLM. päris sõlm'); if (n == 3) punkt(K, 'solmed', 60, 'sõlmisid võrgusõlme'); });
        for (let i = 0; i < 9; i++) kera(K, 5 + i * .4, 2.2, 8.1, .09, 0xa89058, .8, 2.6, .4); kast(K, 6.6, 2.55, 8.1, 3.8, .04, .04, TU);
        nali(K, 'kuivkala', 6.6, 7.3, 'Näksi kuivatatud kala', ['eksponaat. kõva nagu laud', 'hammas jäi alles. vaevu', 'soolane!'], 15, 'proovisid muuseumi kala', undefined, 'gulp');
        kast(K, 9, 0, 5.5, 1.8, .4, 1.2, 0x8a867a, true); kera(K, 9, .7, 5.5, .35, 0x7a7e82, 2, .9, 1); kera(K, 9.75, .95, 5.5, .24, 0x7a7e82); for (const z of [5.4, 5.6]) kera(K, 9.96, 1, z, .03, MUST);
        nali(K, 'hyljes', 9, 6.8, 'Silita hüljest', ['topis. ei hammusta', 'vurrud torgivad', 'ta vaatab igale poole järele'], 15, 'silitasid hüljest');
        K.uks(-5, 2, H2, { to: 'muuseum', label: 'Mine tagasi' });
        K.valgus(3, 2.8, 1, 0xfff0d8, 9, 13);
        P.lopp();
      } } }, tapp: []
  });
}
