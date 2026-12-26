// Vigala Maarja kirik: long limewashed country church with a red roof, narrow chancel and a tall square west tower of the 1930s with a sharp spire; inside a carved altar and pulpit with flakes of old paint. Frame: the middle of the nave, +z west (the tower).
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = []); q.push(...a, ...b, ...c); };
    const nel = (m, a, b, c, d) => { kolm(m, a, b, c); kolm(m, a, c, d); };
    const P = { kolm, nel,
      kast(m, x0, y0, z0, x1, y1, z1, tahke) { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); if (y0 > 1.5) nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); if (tahke) K.takista(x0, y0, z0, x1, y1, z1); },
      toru(m, x, y, z, r0, r1, h, n = 8) { for (let i = 0; i < n; i++) { const a = i / n * PI * 2, b = (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } },
      // gable roof with the ridge along x ('x') or z; g: the gable triangles
      viil(m, g, x0, z0, x1, z1, y, h, telg = 'x', e = .5) { nel(m, [x0 - e, y, z0 - e], [x1 + e, y, z0 - e], [x1 + e, y, z1 + e], [x0 - e, y, z1 + e]); if (telg == 'x') { const c = (z0 + z1) / 2, t = y + h; nel(m, [x0 - e, y, z1 + e], [x1 + e, y, z1 + e], [x1 + e, t, c], [x0 - e, t, c]); nel(m, [x1 + e, y, z0 - e], [x0 - e, y, z0 - e], [x0 - e, t, c], [x1 + e, t, c]); kolm(g, [x1, y, z1], [x1, y, z0], [x1, t, c]); kolm(g, [x0, y, z0], [x0, y, z1], [x0, t, c]); } else { const c = (x0 + x1) / 2, t = y + h; nel(m, [x1 + e, y, z1 + e], [x1 + e, y, z0 - e], [c, t, z0 - e], [c, t, z1 + e]); nel(m, [x0 - e, y, z0 - e], [x0 - e, y, z1 + e], [c, t, z1 + e], [c, t, z0 - e]); kolm(g, [x0, y, z1], [x1, y, z1], [c, t, z1]); kolm(g, [x1, y, z0], [x0, y, z0], [c, t, z0]); } },
      // hipped roof, ridge along the longer side; k = how far the ridge ends are drawn in (0..1 of the half width)
      kelp(m, x0, z0, x1, z1, y, h, e = .5, k = 1) { x0 -= e; x1 += e; z0 -= e; z1 += e; const t = y + h; nel(m, [x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]); if (x1 - x0 >= z1 - z0) { const c = (z0 + z1) / 2, d = (z1 - z0) / 2 * k, a = [x0 + d, t, c], b = [x1 - d, t, c]; nel(m, [x0, y, z1], [x1, y, z1], b, a); nel(m, [x1, y, z0], [x0, y, z0], a, b); kolm(m, [x1, y, z1], [x1, y, z0], b); kolm(m, [x0, y, z0], [x0, y, z1], a); } else { const c = (x0 + x1) / 2, d = (x1 - x0) / 2 * k, a = [c, t, z0 + d], b = [c, t, z1 - d]; nel(m, [x1, y, z1], [x1, y, z0], a, b); nel(m, [x0, y, z0], [x0, y, z1], b, a); kolm(m, [x0, y, z1], [x1, y, z1], b); kolm(m, [x1, y, z0], [x0, y, z0], a); } },
      // a flat window on a wall looking a, its foot at y
      aken(x, y, z, a, w, h, raam = 0xe8e4d8, klaas = 0x2c3c48, kaar) { const nx = Math.sin(a), nz = Math.cos(a), tx = nz, tz = -nx; const f = (m, u0, u1, v0, v1, o) => nel(m, [x + tx * u0 + nx * o, y + v0, z + tz * u0 + nz * o], [x + tx * u1 + nx * o, y + v0, z + tz * u1 + nz * o], [x + tx * u1 + nx * o, y + v1, z + tz * u1 + nz * o], [x + tx * u0 + nx * o, y + v1, z + tz * u0 + nz * o]); f(raam, -w / 2 - .1, w / 2 + .1, -.1, h + .1, .03); f(klaas, -w / 2, w / 2, 0, h, .05); f(raam, -.04, .04, 0, h, .07); f(raam, -w / 2, w / 2, h * .62, h * .62 + .07, .07); if (kaar) for (const [r, m, o] of [[w / 2 + .1, raam, .03], [w / 2, klaas, .05]]) for (let i = 0; i < 6; i++) { const p = i => { const q = PI - i / 6 * PI; return [x + tx * Math.cos(q) * r + nx * o, y + h + Math.sin(q) * r, z + tz * Math.cos(q) * r + nz * o]; }; kolm(m, [x + nx * o, y + h, z + nz * o], p(i + 1), p(i)); } },
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(q.length / 3 * 2), 2)); g.computeVertexNormals(); K.mesh(g, m); } B.clear(); } };
    return P;
  };
  const maapind = K => (x, z) => { const W = K.G?.W; return W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0; };
  const puu = (K, P, x, z, r = 2, y = 0, v = 0x4a6a34) => { P.toru(0x5a4330, x, y - .3, z, .22, .16, r * 1.2 + .3, 6); P.toru(v, x, y + r * .9, z, r * .5, r, r * .7, 7); P.toru(v, x, y + r * 1.6, z, r, 0, r * 1.6, 7); K.ring(x, z, .25, y, y + 3); };
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8);
  const punkt = (K, k, n, t) => { if (!K.o[k]) { K.o[k] = 1; K.G.add(n, t); } };
  // a button that says the next of its lines
  const jutt = (K, id, x, z, label, l, tee, r = 1.3, y = 0, kes) => K.tegu({ id, x, z, y, r, label, fn: () => { const n = K.o['n_' + id] = (K.o['n_' + id] || 0) + 1; K.G.say(kes || K.G.P, l[(n - 1) % l.length], 2.6); tee?.(n); } });
  const VA = 0xdcd6c4, HA = 0x8f8c80, KA = 0x9a4a34, TK = 0x4a5a58, TU = 0x3f2a1c, PU = 0x7c5a3a, KU = 0xc9a03a;
  function valis(K) {
    const P = Pliiats(K), G = () => K.G, maa = maapind(K);
    const plokk = (x0, z0, x1, z1, h) => { P.kast(VA, x0, -1.2, z0, x1, h, z1, 1); P.kast(HA, x0 - .1, -1.2, z0 - .1, x1 + .1, .4, z1 + .1); };
    plokk(-7.6, -16.4, 7.7, 17.6, 8); P.viil(KA, VA, -7.6, -16.4, 7.7, 17.6, 8, 8, 'z', .4);
    plokk(-4.5, -25.4, 4.4, -16.4, 6.5); P.viil(KA, VA, -4.5, -25.4, 4.4, -16.4, 6.5, 5, 'z', .3);
    // the tower: tall shaft with three thin belfry slits a side, small gables, the long spire
    plokk(-4, 17.4, 4.2, 23.8, 27);
    const c = [.1, 20.6];
    for (const [x, z, a] of [[.1, 23.8, 0], [.1, 17.4, PI], [4.2, 20.6, H2], [-4, 20.6, -H2]]) { const tx = Math.cos(a), tz = -Math.sin(a); for (const d of [-1.3, 0, 1.3]) P.aken(x + tx * d, 21.5, z + tz * d, a, .6, 3.2, HA, 0x201c18, 1); P.aken(x, 11.5, z, a, .7, 1.8, HA, 0x2c3c48, 1); const nx = Math.sin(a), nz = Math.cos(a), hw = a == 0 || a == PI ? 4.1 : 3.2; P.kolm(VA, [x - tx * hw, 27, z - tz * hw], [x + tx * hw, 27, z + tz * hw], [x, 30.5, z]); P.kolm(TK, [x - tx * hw, 27, z - tz * hw], [x, 30.5, z], [c[0], 30.5, c[1]]); P.kolm(TK, [x, 30.5, z], [x + tx * hw, 27, z + tz * hw], [c[0], 30.5, c[1]]); }
    P.toru(TK, c[0], 28, c[1], 3.2, 1.6, 4, 8); P.toru(TK, c[0], 32, c[1], 1.6, 0, 10, 8); P.toru(KU, c[0], 41.8, c[1], .3, .3, .5, 8); P.kast(KU, c[0] - .06, 42.2, c[1] - .06, c[0] + .06, 43.6, c[1] + .06); P.kast(KU, c[0] - .45, 43, c[1] - .05, c[0] + .45, 43.12, c[1] + .05);
    // windows and buttresses
    for (const z of [-11, -3.5, 4, 11.5]) for (const [x, a] of [[7.7, H2], [-7.6, -H2]]) P.aken(x, 2.4, z, a, 1.3, 3.6, HA, 0x2c3c48, 1);
    for (const z of [-15.8, -7.2, .2, 7.8, 16.8]) for (const [x, s] of [[7.7, 1], [-7.6, -1]]) P.kast(HA, s > 0 ? x : x - .8, -1.2, z - .4, s > 0 ? x + .8 : x, 5.5, z + .4, 1);
    for (const [x, a] of [[4.4, H2], [-4.5, -H2]]) P.aken(x, 2.2, -21, a, 1, 2.8, HA, 0x2c3c48, 1); P.aken(0, 2.2, -25.4, PI, 1.4, 3.2, HA, 0x2c3c48, 1);
    // the west door under a pointed stone frame
    P.kast(HA, -1.35, -.3, 23.8, 1.55, 3, 23.9); P.kolm(HA, [-1.35, 3, 23.9], [1.55, 3, 23.9], [.1, 4.4, 23.9]); P.kast(TU, -.9, 0, 23.9, 1.1, 2.8, 23.96); P.kast(0x1c120a, .08, 0, 23.96, .12, 2.8, 23.98);
    P.kast(HA, -1.8, -.7, 23.8, 2, .02, 25.2); K.pind(-1.8, 23.8, 2, 25.2, .02);
    // old trees, stone wall with a gap at the door, a sign
    for (const [x0, x1] of [[-15, -3], [3.2, 13]]) for (let x = x0; x < x1 - .1; x += 2) { const y = maa(x + 1, 31); P.kast(x % 4 ? HA : 0x7c796e, x, y - .5, 30.7, x + 1.98, y + .8, 31.3); K.takista(x, y - .5, 30.7, x + 2, y + .8, 31.3); }
    for (const [x, z, r] of [[-13, 26, 3], [11, 27, 2.6], [-14, 6, 3], [-15, -13, 2.5], [-11, -27, 2.8]]) puu(K, P, x, z, r, maa(x, z));
    { const j = maa(-5.5, 28), s = K.silt('VIGALA MAARJA KIRIK', 3, .5, { bg: '#3a2e22', fg: '#f0e8d0' }); s.position.set(-5.5, j + 1.35, 28); for (const x of [-6.8, -4.3]) P.kast(TU, x, j, 27.9, x + .1, j + 1.2, 27.97); }
    P.lopp();
    K.uks(.1, 24, 0, { to: 'sees', label: 'Astu kirikusse', w: 1.9 });
    K.tegu({ id: 'torn', x: 4.5, z: 28, y: maa(4.5, 28), r: 1.8, label: 'Vaata torni', fn: () => { const g = G(); g.say(g.P, K.pick(['terav nagu naaskel', 'kael jäi kangeks', 'noorem kui kirik ise']), 2.4); punkt(K, 'torn', 30, 'vaatasid kõrget torni'); } });
    K.inimene({ x: -3.2, z: 26.5, y: maa(-3.2, 26.5), a: .3, nimi: 'kellamees Priit', jutt: ['jõgi on seal, ära uju', 'torn pandi hiljem juurde', 'altar on vanem kui su vanaema vanaema', 'uks kriiksub, nii peabki'], look: { top: 0x3a4a34, hair: 0x7a6a5a, age: 55 } });
  }
  function tee(K) {
    const P = Pliiats(K), G = () => K.G, o = K.o, SE = K.mat(0xeae4d0, { emissive: 0x282418 }), H = 7;
    K.pind(-6.4, -22.5, 6.4, 22, 0);
    P.kast(0x8a877c, -6.6, -.2, -22.7, 6.6, 0, 22.2); P.kast(0x7a2a28, -.7, 0, -15, .9, .012, 21.6); P.kast(0x8a6a48, -6.6, H, -22.7, 6.6, H + .1, 22.2);
    for (let z = -20; z < 22; z += 4) P.kast(TU, -6.4, H - .35, z, 6.4, H, z + .3);
    for (const [x0, z0, x1, z1] of [[-6.4, -22.5, 6.4, -22.5], [-6.4, 22, 6.4, 22], [-6.4, -22.5, -6.4, 22], [6.4, -22.5, 6.4, 22]]) K.sein(x0, z0, x1, z1, { h: H, t: .24, m: SE });
    for (const z of [-11, -3.5, 4, 11.5]) for (const [x, a] of [[-6.27, H2], [6.27, -H2]]) P.aken(x, 2.2, z, a, 1.3, 3, 0xb0ac9c, 0xa8cbe6, 1);
    P.kast(0x4a3020, -.9, 0, 21.82, 1.1, 2.6, 21.87); K.uks(.1, 21.8, PI, { to: null, label: 'Mine õue', w: 1.9 });
    for (let i = 0; i < 10; i++) for (const [x0, x1] of [[-5.3, -1.1], [1.3, 5.5]]) { const z = -6 + i * 1.9; P.kast(PU, x0, .42, z - .25, x1, .5, z + .2); P.kast(PU, x0, .5, z + .2, x1, 1.05, z + .28); for (const x of [x0, x1 - .1]) P.kast(TU, x, 0, z - .28, x + .1, 1.2, z + .3); K.takista(x0, 0, z - .2, x1, .55, z + .3); if (i % 3 == 0) K.iste((x0 + x1) / 2, z - .05, PI, { h: .5 }); }
    // choir arch
    for (const s of [-1, 1]) P.kast(0xdcd6c2, s < 0 ? -6.3 : 3.6, 0, -15.6, s < 0 ? -3.6 : 6.3, H, -15, 1);
    // the carved altar: black ground, gilt columns and scrolls, three wooden figures
    P.kast(0xbdb6a4, -3, 0, -22.3, 3, .2, -18.5); K.pind(-3, -22.3, 3, -18.5, .2);
    P.kast(0xf0ece0, -1.3, .2, -21.9, 1.3, 1.2, -20.9, 1); P.kast(0x1f1c24, -2.2, 1.2, -22.3, 2.2, 4.6, -22.2);
    for (const x of [-2, -1, 1, 2]) { P.toru(KU, x, 1.2, -22.1, .12, .1, 3, 8); P.toru(KU, x, 4.2, -22.1, .18, .18, .2, 8); }
    P.kast(KU, -2.4, 4.4, -22.3, 2.4, 4.65, -21.95); P.kolm(KU, [-1.5, 4.65, -22.1], [1.5, 4.65, -22.1], [0, 6.2, -22.1]);
    for (const [x, y, v] of [[0, 2, 0x8a2a2a], [-1.5, 1.7, 0x2a5a4a], [1.5, 1.7, 0x2a3a6a], [0, 5.3, 0x8a2a2a]]) { P.toru(v, x, y, -22.05, .25, .14, 1, 7); P.toru(0xd8b090, x, y + 1, -22.05, .11, .11, .2, 7); }
    for (let i = 0; i < 16; i++) { const s = i % 2 ? 1 : -1; P.toru(i % 4 < 2 ? KU : 0xa83a2a, s * (2.45 + (i >> 1 & 1) * .2), 1.3 + (i >> 1) * .38, -22.15, .14, .05, .3, 5); }
    // the pulpit with the little carved men
    P.toru(TU, -4.6, 0, -13.6, .2, .3, 1.5, 8); P.toru(0x2a242c, -4.6, 1.5, -13.6, .8, .95, 1.2, 8); for (const y of [1.5, 2.65]) P.toru(KU, -4.6, y, -13.6, 1, 1, .12, 8); for (let i = 0; i < 6; i++) { const a = i / 6 * PI * 2; P.toru(0xa83a2a, -4.6 + Math.sin(a) * .93, 1.75, -13.6 + Math.cos(a) * .93, .1, .06, .55, 5); P.toru(0xd8b090, -4.6 + Math.sin(a) * .93, 2.3, -13.6 + Math.cos(a) * .93, .07, .07, .14, 5); } P.toru(KU, -4.6, 4.6, -13.6, 1.1, .1, .7, 8); K.ring(-4.6, -13.6, 1, 0, 3);
    // organ loft, a candle stand, the box for coins
    P.kast(TU, -6.3, 3.4, 18.4, 6.3, 3.6, 21.9); P.kast(PU, -6.3, 3.6, 18.4, 6.3, 4.4, 18.55); for (const x of [-3, 3]) P.toru(TU, x, 0, 18.6, .14, .14, 3.4, 8), K.ring(x, 18.6, .16, 0, 4);
    for (let i = 0; i < 11; i++) P.toru(0xc8ccd0, -1.95 + i * .39, 3.9, 19.6, .12, .12, 1 + 1.2 * Math.abs(Math.cos(i * .57)), 6); P.kast(TU, -2.3, 3.6, 19.5, 2.3, 4, 20.3);
    P.toru(TU, 4.4, 0, -13.5, .06, .06, 1.1, 6); P.toru(KU, 4.4, 1.1, -13.5, .35, .35, .05, 10); K.ring(4.4, -13.5, .35, 0, 1.2);
    const leegid = []; for (let i = 0; i < 5; i++) { const x = 4.4 + Math.sin(i * 1.26) * .24, z = -13.5 + Math.cos(i * 1.26) * .24; P.toru(0xf4ecd0, x, 1.15, z, .025, .025, .18, 5); const m = K.mesh(new T.ConeGeometry(.025, .09, 5), new T.MeshBasicMaterial({ color: 0xffb040 }), x, 1.38, z); K.lahti(m); m.visible = i < (o.kuunlad || 0); leegid.push(m); }
    P.lopp(); for (const [z, p] of [[-18, 10], [-5, 9], [10, 9]]) K.valgus(0, 5, z, 0xffe8c0, p, 16);
    const opet = K.inimene({ x: 1.8, z: -16.8, a: -.1, nimi: 'õpetaja Kristi', jutt: ['tere, võta istet', 'värvi on alles, ära kraabi', 'külm on, aga hing soojas', 'kirik on nähtud nii mõndagi'], look: { top: 0x141416, hair: 0x8a6a40, age: 44, female: 1 } });
    const tg = (id, x, z, label, fn, r = 1.4, y = 0) => K.tegu({ id, x, z, y, r, label, fn });
    tg('kuunal', 4.4, -12.4, 'Süüta küünal', () => { const g = G(); o.kuunlad = Math.min(5, (o.kuunlad || 0) + 1); leegid.forEach((m, i) => { m.visible = i < o.kuunlad; }); heli(K, 'sammud'); g.say(g.P, ['üks sõprade eest', 'teine opeli eest', 'kolmas emale', 'neljas Torjale', 'kõik põlevad'][o.kuunlad - 1], 2.4); punkt(K, 'kuunal2', 50, 'süütasid küünla'); });
    tg('kuld', 1.9, -19.4, 'Otsi vana värvi', () => { const g = G(); g.say(g.P, K.pick(['siin on kullakild', 'punane, kolmsada aastat', 'mehike vahib mind']), 2.6); g.hiljem?.(2.7, () => g.say(opet, 'vaata silmadega, mitte näpuga', 2.4)); punkt(K, 'kuld', 80, 'leidsid vana värvikillu'); }, 1.4, .2);
    jutt(K, 'kantsel', -3.4, -12.4, 'Loenda kantsli mehi', ['üks, kaks, kuus', 'sain seitse. imelik', 'üks pilgutas'], () => punkt(K, 'kantsel', 40, 'loendasid kantsli mehi'), 1.3);
    jutt(K, 'orel', 0, 17.6, 'Kuula orelit', ['viled ootavad pühapäeva', 'keegi ei mängi', 'ümisen ise'], () => heli(K, 'orel'), 1.6);
  }
  Koht({ id: 'vigala_kirik', nimi: 'Vigala Maarja kirik', x: -20676, z: 80060, a: -1.6655, r: 40, kaugus: 900, etak: [524786], takso: [-20700, 80058, 1.43],
    valis, kauge(K) { const P = Pliiats(K); P.kast(VA, -7.6, 0, -16.4, 7.7, 8, 17.6); P.viil(KA, VA, -7.6, -16.4, 7.7, 17.6, 8, 8, 'z', .4); P.kast(VA, -4, 0, 17.4, 4.2, 27, 23.8); P.toru(TK, .1, 27, 20.6, 3.6, 0, 16, 6); P.lopp(); }, sees: { sees: { h: 7, tee } }, tapp: [] });
}
