// Angla windmill hill on Saaremaa: four trestle mills and one Dutch mill in a row by the road, sails slowly turning; inside the Dutch one bread is baked. Frame: the Dutch mill, +z is south (its door), +x to the road.
{
  const T = THREE, PI = Math.PI, X0 = -117668, Z0 = 99963, PUU = 0x8f8474, TUME = 0x5e5348, KATUS = 0x6a5f50, PURI = 0xc2b394, KIVI = 0xb9b2a0;
  // trestle mills: place and how the body is turned (the sails look towards a)
  const PUKID = [[-4, -15, 1.35], [-8, -30, 1.5], [-12, -45, 1.25], [-16.5, -60, 1.45]];
  let LA, KI;
  const pildid = K => {
    if (LA) return; let s = 11; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    LA = K.tex(256, 256, g => { g.fillStyle = '#d8d2c6'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 16; i++) { const v = 185 + r() * 70 | 0; g.fillStyle = `rgb(${v},${v - 5},${v - 14})`; g.fillRect(i * 16, 0, 15, 256); g.fillStyle = '#6f685c'; g.fillRect(i * 16 + 15, 0, 1, 256); for (let k = 0; k < 3; k++) g.fillRect(i * 16, r() * 256, 15, 1.5); } });
    KI = K.tex(256, 256, g => { g.fillStyle = '#8f897a'; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 9; j++) { let x = -r() * 30; while (x < 256) { const w = 24 + r() * 40, v = 190 + r() * 55 | 0; g.fillStyle = `rgb(${v},${v - 4},${v - 16})`; g.fillRect(x, j * 28.45 + 2, w - 3, 25); if (x + w > 256) g.fillRect(x - 256, j * 28.45 + 2, w - 3, 25); x += w; } } });
    for (const m of [LA, KI]) m.map.wrapS = m.map.wrapT = T.RepeatWrapping;
  };
  // the pen: faces by colour or texture, moved and turned by the frame set last
  const Pliiats = K => {
    const B = new Map(); let X = 0, Y = 0, Z = 0, C = 1, S = 0;
    const p = ([x, y, z]) => [X + x * C + z * S, Y + y, Z - x * S + z * C];
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...p(a), ...p(b), ...p(c)); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d) => { const u = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) / 2, v = Math.hypot(d[0] - a[0], d[1] - a[1], d[2] - a[2]) / 2; kolm(m, a, b, c, [[0, 0], [u, 0], [u, v]]); kolm(m, a, c, d, [[0, 0], [u, v], [0, v]]); };
    const P = {
      kolm, nel, raam(x = 0, y = 0, z = 0, a = 0) { X = x; Y = y; Z = z; C = Math.cos(a); S = Math.sin(a); return P; },
      kast(m, x0, y0, z0, x1, y1, z1) { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      // a beam from a to b, w thick
      latt(m, a, b, w) { const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], n = Math.hypot(...d), e = d.map(v => v / n), k = Math.abs(e[1]) > .9 ? [1, 0, 0] : [0, 1, 0], u = [e[1] * k[2] - e[2] * k[1], e[2] * k[0] - e[0] * k[2], e[0] * k[1] - e[1] * k[0]], ul = Math.hypot(...u), v0 = u.map(q => q / ul * w / 2), v1 = [(e[1] * v0[2] - e[2] * v0[1]), (e[2] * v0[0] - e[0] * v0[2]), (e[0] * v0[1] - e[1] * v0[0])], q = (o, i, j) => [o[0] + v0[0] * i + v1[0] * j, o[1] + v0[1] * i + v1[1] * j, o[2] + v0[2] * i + v1[2] * j], R = [[-1, -1], [1, -1], [1, 1], [-1, 1]]; for (let i = 0; i < 4; i++) { const A = R[i], Bq = R[(i + 1) % 4]; nel(m, q(a, ...A), q(a, ...Bq), q(b, ...Bq), q(b, ...A)); } },
      // a ring of n flat sides, the first side looking to +z
      toru(m, y0, y1, r0, r1, n = 8, sisse = false) { for (let i = 0; i < n; i++) { const q = (r, k, y) => { const a = (k - .5) / n * PI * 2; return [Math.sin(a) * r, y, Math.cos(a) * r]; }, A = q(r0, i, y0), Bq = q(r0, i + 1, y0), Cq = q(r1, i + 1, y1), D = q(r1, i, y1); if (r1 < .01) sisse ? kolm(m, Bq, A, [0, y1, 0]) : kolm(m, A, Bq, [0, y1, 0]); else sisse ? nel(m, Bq, A, D, Cq) : nel(m, A, Bq, Cq, D); } },
      lopp(vanem) { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, typeof m == 'number' ? K.mat(m) : m, 0, 0, 0, vanem); } B.clear(); }
    };
    return P;
  };
  // four lattice sails in the x y plane round the origin, L long
  const tiivad = (P, L) => {
    P.raam(); P.latt(TUME, [0, 0, -.5], [0, 0, .25], .5);
    for (let i = 0; i < 4; i++) {
      const a = i * PI / 2 + PI / 4, c = Math.cos(a), s = Math.sin(a), q = (r, w, z = .1) => [c * r - s * w, s * r + c * w, z];
      P.latt(TUME, q(0, 0), q(L, 0), .2); P.latt(PURI, q(L * .2, 1.25, .12), q(L, 1.25, .12), .09); P.latt(PURI, q(L * .2, .65, .12), q(L, .65, .12), .06);
      for (let k = 0; k < 8; k++) { const r = L * (.2 + k * .8 / 7); P.latt(PURI, q(r, -.05, .12), q(r, 1.3, .12), .08); }
    }
  };
  const pukk = (P, lahe) => {
    // stones under it, the trestle, the grey body with its roof, the tail beam and the stair
    for (const s of [-1, 1]) { P.kast(KIVI, s * 1.9 - .45, -.4, -.45, s * 1.9 + .45, .4, .45); P.kast(KIVI, -.45, -.4, s * 1.9 - .45, .45, .4, s * 1.9 + .45); P.latt(TUME, [s * 1.9, .35, 0], [0, 1.9, 0], .3); P.latt(TUME, [0, .35, s * 1.9], [0, 1.9, 0], .3); }
    P.latt(TUME, [-2.1, .5, 0], [2.1, .5, 0], .35); P.latt(TUME, [0, .5, -2.1], [0, .5, 2.1], .35); P.latt(TUME, [0, 0, 0], [0, 1.9, 0], .8);
    const M = lahe ? LA : PUU, W = 2, D = 2.5, y0 = 1.8, y1 = 5.6, h = 7.5;
    P.nel(M, [-W, y0, D], [W, y0, D], [W, y1, D], [-W, y1, D]); P.nel(M, [W, y0, -D], [-W, y0, -D], [-W, y1, -D], [W, y1, -D]); P.nel(M, [W, y0, D], [W, y0, -D], [W, y1, -D], [W, y1, D]); P.nel(M, [-W, y0, -D], [-W, y0, D], [-W, y1, D], [-W, y1, -D]); P.nel(TUME, [-W, y0, -D], [W, y0, -D], [W, y0, D], [-W, y0, D]);
    P.kolm(M, [-W, y1, D], [W, y1, D], [0, h, D]); P.kolm(M, [W, y1, -D], [-W, y1, -D], [0, h, -D]);
    P.nel(KATUS, [W + .3, y1 - .15, D + .25], [W + .3, y1 - .15, -D - .25], [0, h + .12, -D - .25], [0, h + .12, D + .25]); P.nel(KATUS, [-W - .3, y1 - .15, -D - .25], [-W - .3, y1 - .15, D + .25], [0, h + .12, D + .25], [0, h + .12, -D - .25]);
    if (!lahe) return;
    P.kast(TUME, -.45, y0 + .05, -D - .06, .45, y0 + 1.9, -D + .02); P.kast(0x2e2a26, .7, 4.2, D - .02, 1.3, 4.8, D + .04); P.kast(0x2e2a26, W - .02, 3.6, -.3, W + .04, 4.2, .3);
    for (const s of [-1, 1]) P.latt(TUME, [s * .55, y0, -D - .1], [s * .55, 0, -D - 1.9], .14); for (let i = 1; i < 7; i++) { const k = i / 7; P.kast(PUU, -.6, y0 * (1 - k) - .05, -D - .1 - 1.8 * k - .12, .6, y0 * (1 - k) + .03, -D - .1 - 1.8 * k + .12); }
    P.latt(TUME, [-1, y0 + .1, -D], [-.2, .1, -D - 4.2], .26);
  };
  const holland = (P, lahe) => {
    const R = 1 / Math.cos(PI / 8), M = lahe ? LA : PUU, S = lahe ? KI : KIVI;
    P.toru(S, -.6, 3.2, 4.25 * R, 3.95 * R); P.toru(TUME, 3.2, 3.5, 4.25 * R, 4.25 * R); P.toru(TUME, 3.5, 3.5, 4.25 * R, 3 * R);
    P.toru(M, 3.5, 9.2, 3.55 * R, 2.35 * R); P.toru(TUME, 9.2, 9.5, 2.75 * R, 2.75 * R); P.toru(KATUS, 9.5, 11, 2.65 * R, 1.7 * R); P.toru(KATUS, 11, 11.9, 1.7 * R, .001); P.toru(TUME, 9.2, 9.2, 2.35 * R, 2.75 * R);
    // the wind shaft out to the sails and the tail pole behind
    P.latt(TUME, [1.8, 10.2, 0], [4.9, 10.2, 0], .55); P.latt(TUME, [-2.2, 9.5, 0], [-6.4, .2, 0], .3);
    if (!lahe) return;
    P.kast(0x54341f, -.8, 0, 4.2, .8, 2.3, 4.32); P.kast(0x3a2416, -.95, 2.3, 4.15, .95, 2.5, 4.42); P.kast(0xd8b050, .45, 1.1, 4.32, .6, 1.2, 4.4);
    for (const x of [-2.2, 2.2]) { P.kast(0xe8e2d0, x - .45, 1.2, 4.08, x + .45, 2.3, 4.2); P.kast(0x2e3a40, x - .35, 1.3, 4.2, x + .35, 2.2, 4.23); }
    for (const [y, r] of [[4.6, 3.42], [6.9, 2.93]]) { P.kast(0xe8e2d0, -.4, y, r - .12, .4, y + .85, r + .04); P.kast(0x2e3a40, -.3, y + .1, r + .02, .3, y + .75, r + .07); }
  };
  const leib = K => { K.G.item.angla_leib ||= { n: 'soe rukkileib', sook: 1, make: () => { const g = new T.Group(), m = new T.Mesh(new T.SphereGeometry(.13, 10, 7), new T.MeshLambertMaterial({ color: 0x6a3f1e })); m.scale.set(1.35, .7, .85); m.position.y = .06; g.add(m); return g; } }; };
  Koht({
    id: 'angla_tuulikud', nimi: 'Angla tuulikumägi', x: X0, z: Z0, a: 0, r: 80, kaugus: 700, takso: [-117650, 99983, 0],
    valis(K) {
      pildid(K); leib(K); const P = Pliiats(K), g0 = World.ground(X0, Z0), g = (x, z) => World.ground(X0 + x, Z0 + z) - g0, tiirud = [];
      const rootor = (x, y, z, a, L, v) => { const G1 = new T.Group(), G2 = new T.Group(), R = Pliiats(K); tiivad(R, L); R.lopp(G2); G1.add(G2); G1.position.set(x, y, z); G1.rotation.y = a; K.g.add(G1); K.lahti(G1); tiirud.push([G2, v]); };
      PUKID.forEach(([x, z, a], i) => { const y = g(x, z), s = Math.sin(a), c = Math.cos(a); P.raam(x, y, z, a); pukk(P, 1); rootor(x + s * 3.15, y + 5.3, z + c * 3.15, a, 5.2, .45 + (i % 3) * .08); K.ring(x, z, 2.35, y - .5, y + 6); });
      P.raam(); holland(P, 1); rootor(5.1, 10.2, 0, PI / 2, 7.8, .35);
      K.ring(0, 0, 4.42, -1, 9); K.takista(-6.6, -1, -.3, -5.6, 2, .3);
      // the path along the row and the sign
      P.raam(); for (let i = 0; i < 40; i++) { const z = 8 - i * 1.9, x = z > -6 ? 6.5 : 6.5 - (-6 - z) * .29, x2 = z - 1.9 > -6 ? 6.5 : 6.5 - (-4.1 - z) * .29; P.nel(0xb3a88e, [x - 1, g(x - 1, z) + .04, z], [x + 1, g(x + 1, z) + .04, z], [x2 + 1, g(x2 + 1, z - 1.9) + .04, z - 1.9], [x2 - 1, g(x2 - 1, z - 1.9) + .04, z - 1.9]); }
      P.lopp();
      { const x = 6.8, z = 9.5, y = g(x, z); for (const d of [-1.2, 1.2]) K.box(x + d - .06, y - .3, z - .06, x + d + .06, y + 1.5, z + .06, K.mat(0x5a4028)); const s = K.silt('ANGLA TUULIKUD', 2.8, .55, { bg: '#f1ebda', fg: '#3a2416' }); s.position.set(x, y + 1.5, z + .08); K.g.add(s); }
      K.tick(dt => { for (const [o, v] of tiirud) o.rotation.z += v * dt; });
      K.uks(0, 4.5, 0, { to: 'veski', label: 'Astu veskisse', w: 1.6 });
      for (const [x, z, a] of [[-5, 8, .4], [4.4, -22, -PI / 2]]) { K.asi('pink', x, z, a, { y: g(x, z) }); K.iste(x, z, a, { h: .45, y: g(x, z) }); }
      const moldr = K.inimene({ x: 3, z: 7.5, y: g(3, 7.5), a: -.3, nimi: 'mölder Ants', pose: 'seisab', jutt: ['viis tuulikut, üks tuul', 'neli pukki ja üks hollandlane', 'pukki keeratakse tervenisti tuulde. selg ütleb', 'kunagi oli siin terve rida veskeid', 'leiba küpsetad sees, mine aga', 'tiiva alla ära jää seisma, mütsid lähevad'], look: { top: 0x55503e, hair: 0xd0d0d0, age: 66 } });
      K.tegu({ id: 'loe', x: -3, z: -8, y: g(-3, -8), r: 4, label: 'Loe tuulikuid', fn: () => { const n = K.o.loe = (K.o.loe || 0) + 1; K.G.say(K.G.P, ['üks kaks kolm neli viis', 'ikka viis', 'kuues on mu peas'][Math.min(2, n - 1)], 2.4); if (n == 1) K.G.add(30, 'lugesid tuulikud üle'); if (n == 3) K.G.say(moldr, 'mine söö midagi', 2.4); } });
    },
    kauge(K) { World.ground(X0, Z0); const P = Pliiats(K); for (const [x, z, a] of PUKID) { P.raam(x, 0, z, a); pukk(P, 0); P.raam(x + Math.sin(a) * 3.15, 5.3, z + Math.cos(a) * 3.15, a); for (const s of [-1, 1]) P.latt(PURI, [-3.7, -3.7 * s, 0], [3.7, 3.7 * s, 0], .5); } P.raam(); holland(P, 0); P.raam(5.1, 10.2, 0, PI / 2); for (const s of [-1, 1]) P.latt(PURI, [-5.5, -5.5 * s, 0], [5.5, 5.5 * s, 0], .7); P.lopp(); },
    sees: {
      veski: { h: 4.2, valgus: { taevas: 0xfff0dc, maa: 0x8a7660 }, tee(K) {
        pildid(K); leib(K); const P = Pliiats(K), o = K.o, G = () => K.G, A = 4.2, R = A / Math.cos(PI / 8);
        K.pind(-A, -A, A, A, 0);
        for (let i = 0; i < 12; i++) { const x0 = -A + i * A / 6, x1 = x0 + A / 6, lim = x => Math.min(A, A * Math.SQRT2 - Math.abs(x)); P.nel(i % 2 ? 0x8a6c48 : 0x7f6342, [x0, 0, lim(x0)], [x1, 0, lim(x1)], [x1, 0, -lim(x1)], [x0, 0, -lim(x0)]); }
        P.toru(KI, 0, 1.3, R, R, 8, true); P.toru(LA, 1.3, 4.2, R, R, 8, true); P.toru(0x6a5138, 4.2, 4.2, R, .001, 8, true);
        for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; K.kastR(Math.sin(a) * (A + .2), Math.cos(a) * (A + .2), a, 1.95, .2, 0, 4.2, null, true); const b = a + PI / 8; P.latt(0x4a3626, [Math.sin(b) * (R - .12), 0, Math.cos(b) * (R - .12)], [Math.sin(b) * (R - .12), 4.2, Math.cos(b) * (R - .12)], .22); }
        for (const x of [-1.5, 1.5]) P.kast(0x4a3626, x - .14, 3.9, -3.9, x + .14, 4.19, 3.9);
        // door, window
        P.kast(0x54341f, -.75, 0, A - .08, .75, 2.2, A); P.kast(0xd8b050, -.55, 1.05, A - .14, -.45, 1.15, A - .08); K.uks(0, A - .1, PI, { to: null, label: 'Mine välja', w: 1.5 });
        P.kast(0xe8e2d0, -A, 1.4, -.55, -A + .08, 2.4, .55); P.kast(0x9fc0d8, -A + .08, 1.5, -.45, -A + .1, 2.3, .45);
        // the bread oven
        P.kast(KI, -1.4, 0, -4.15, 1.4, 1, -2.75); P.kast(0xe4ddcc, -1.4, 1, -4.15, 1.4, 2.5, -2.75); P.kast(0xe4ddcc, -.55, 2.5, -4.1, .55, 4.2, -3.3); P.kast(0x1c1410, -.55, 1.05, -2.76, .55, 1.7, -2.73); K.takista(-1.45, 0, -4.2, 1.45, 2.5, -2.72);
        const leek = K.mesh(new T.BoxGeometry(.8, .22, .03), new T.MeshBasicMaterial({ color: 0xff8a2a }), 0, 1.2, -2.715); K.lahti(leek);
        const ahjus = new T.Group(); for (const x of [-.22, .22]) { const m = K.mesh(new T.SphereGeometry(.17, 8, 6), K.mat(0x9a6a34), x, 1.42, -2.7, ahjus); m.scale.set(1, .6, .5); } K.g.add(ahjus); K.lahti(ahjus);
        // table with the wooden trough and the dough
        P.kast(0x7a5a38, -3.4, .82, -1.3, -2.1, .9, .7); for (const [x, z] of [[-3.3, -1.2], [-2.2, -1.2], [-3.3, .6], [-2.2, .6]]) P.kast(0x5a4028, x - .05, 0, z - .05, x + .05, .82, z + .05);
        P.kast(0x9a7448, -3.15, .9, -.85, -2.35, 1, .25); for (const x of [-3.15, -2.41]) P.kast(0x9a7448, x, 1, -.85, x + .06, 1.13, .25); K.takista(-3.45, 0, -1.35, -2.05, 1.2, .75);
        const tainas = K.mesh(new T.SphereGeometry(.24, 10, 7), K.mat(0xc9ad82), -2.75, 1.05, -.3); tainas.scale.set(1.1, .55, 1.5); K.lahti(tainas);
        // millstones and the shaft that turns with the sails
        P.raam(2, 0, -1.6); P.toru(0x6a5138, 0, .55, 1.15, 1.15, 10); P.toru(0x6a5138, .55, .55, 1.15, .001, 10); P.toru(KI, .55, .8, .85, .85, 12); P.toru(KI, .8, .8, .85, .001, 12); P.raam(); K.ring(2, -1.6, 1.2, 0, 1.6);
        const kivi = new T.Group(), R2 = Pliiats(K); R2.toru(KI, .84, 1.12, .8, .8, 12); R2.toru(KIVI, 1.12, 1.14, .8, .001, 12); R2.latt(0x4a3626, [0, 1.1, 0], [0, 4.2, 0], .2); R2.latt(0x4a3626, [-.75, 1.19, 0], [.75, 1.19, 0], .1); R2.latt(0x6a5138, [-.9, 3.6, 0], [.9, 3.6, 0], .12); R2.latt(0x6a5138, [0, 3.6, -.9], [0, 3.6, .9], .12); R2.toru(0x6a5138, 3.52, 3.68, .9, .9, 12); R2.lopp(kivi); kivi.position.set(2, 0, -1.6); K.g.add(kivi); K.lahti(kivi);
        // sacks and a shelf of loaves
        for (const [x, z, h] of [[3.3, .5, .85], [3.2, 1.25, .75], [2.6, .9, .6]]) { P.raam(x, 0, z, x * 3); P.toru(0xc4ae84, 0, h, .34, .3, 7); P.toru(0xc4ae84, h, h + .18, .3, .06, 7); P.toru(0x8a5a2a, h + .18, h + .28, .06, .1, 6); K.ring(x, z, .34, 0, 1.1); } P.raam();
        P.kast(0x7a5a38, -3.55, 1.5, 1.2, -3.15, 1.56, 2.4); for (let i = 0; i < 3; i++) P.kast(0x7a4a22, -3.5, 1.56, 1.3 + i * .38, -3.2, 1.72, 1.56 + i * .38);
        P.lopp(); K.valgus(0, 3.4, .4, 0xffe2b0, 10, 14); K.valgus(0, 1.4, -2.3, 0xff8a30, 4, 6);
        // the baking
        const naine = K.inimene({ x: -1.7, z: -2.3, a: .6, nimi: 'perenaine Leena', pose: 'seisab', jutt: ['jahu, vesi, juuretis ja kannatus', 'tainast sõtku nagu võlgu', 'leiba ei visata maha', 'veski jahvatab, mina küpsetan, teie sööte', 'käed pese enne. või vähemalt pühi', 'kivid on rasked, ära näpi'], look: { top: 0x8a3a30, hair: 0xc9b9a0, age: 52, female: 1 } });
        let ootab = 0, sotk = 0, samm = o.samm || 0; if (samm == 3) samm = 4; // left in the oven: ready by now
        const sea = v => { samm = o.samm = v; }, nime = k => () => samm == k && !G().P.sc;
        K.tick((dt, t) => { kivi.rotation.y += dt * .5; leek.scale.y = 1 + Math.sin(t * 5) * .15; ahjus.visible = samm >= 3; tainas.visible = samm == 1 || samm == 2; tainas.position.y = 1.05 + Math.max(0, ootab) * .06; ootab = Math.max(0, ootab - dt * 2); if (samm == 3 && (sotk += dt) > 10) { sea(4); G().say(naine, 'leib on küps, võta välja', 2.8); } });
        const tegu = (id, x, z, label, on, fn, r = 1.4) => K.tegu({ id, x, z, r, label, on, fn });
        tegu('jahu', 2.3, 1.4, 'Võta jahu', nime(0), () => { sea(1); sotk = 0; G().fx?.('pick'); G().say(G().P, 'jahu on igal pool', 2.2); G().say(naine, 'küna juurde, hakka sõtkuma', 2.6); });
        tegu('sotku', -1.7, -.3, () => `Sõtku tainast (${sotk | 0}/3)`, () => samm == 1 || samm == 2, () => { sea(2); sotk++; ootab = 1; G().fx?.('gulp'); G().say(G().P, ['ÄHH', 'veel veidi', 'käed on nüüd osa leivast'][Math.min(2, sotk - 1)], 1.8); if (sotk >= 3) { sea(5); G().add(40, 'sõtkusid taina ära'); G().say(naine, 'nüüd ahju', 2.4); } }, 1.5);
        tegu('ahju', 0, -2, 'Pane leib ahju', nime(5), () => { sea(3); sotk = 0; G().fx?.('sizzle'); G().say(naine, 'oota natuke, leib ei kiirusta', 2.6); }, 1.3);
        tegu('valja', 0, -2, 'Võta leib ahjust', nime(4), () => { sea(0); sotk = 0; G().take('angla_leib'); G().add(120, 'küpsetasid leiva'); G().say(G().P, 'LEIB! minu tehtud!', 2.4); G().say(naine, K.pick(['ilus päts, peaaegu ümmargune', 'su ema oleks uhke', 'koorik nagu pastlatald, hea']), 2.8); }, 1.3);
        K.tegu({ id: 'soo', x: -1.7, z: -.3, r: 2.6, label: 'Söö leiba', on: () => G().S.hand == 'angla_leib', fn: () => { G().drink('angla_leib'); G().say(G().P, K.pick(['soe leib, parim asi saarel', 'võid oleks vaja']), 2.4); } });
      } }
    }, tapp: []
  });
}
