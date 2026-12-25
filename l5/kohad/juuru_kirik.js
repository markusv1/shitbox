// Juuru Mihkli kirik: whitewashed old church with a square west tower under a dark pointed spire, red roofs; inside white walls, pews, altar, organ loft, bell rope. Frame: the middle of the nave, +z west (the tower), +x south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = []); q.push(...a, ...b, ...c); };
    const nel = (m, a, b, c, d) => { kolm(m, a, b, c); kolm(m, a, c, d); };
    const P = { kolm, nel,
      kast(m, x0, y0, z0, x1, y1, z1, tahke) { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); if (y0 > 1) nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); if (tahke) K.takista(x0, y0, z0, x1, y1, z1); },
      toru(m, x, y, z, r0, r1, h, n = 8) { for (let i = 0; i < n; i++) { const a = i / n * PI * 2, b = (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } },
      // gable roof with the ridge along x ('x') or z; g: the gable triangles
      viil(m, g, x0, z0, x1, z1, y, h, telg = 'x', e = .5) { if (telg == 'x') { const c = (z0 + z1) / 2, t = y + h; nel(m, [x0 - e, y, z1 + e], [x1 + e, y, z1 + e], [x1 + e, t, c], [x0 - e, t, c]); nel(m, [x1 + e, y, z0 - e], [x0 - e, y, z0 - e], [x0 - e, t, c], [x1 + e, t, c]); kolm(g, [x1, y, z1], [x1, y, z0], [x1, t, c]); kolm(g, [x0, y, z0], [x0, y, z1], [x0, t, c]); } else { const c = (x0 + x1) / 2, t = y + h; nel(m, [x1 + e, y, z1 + e], [x1 + e, y, z0 - e], [c, t, z0 - e], [c, t, z1 + e]); nel(m, [x0 - e, y, z0 - e], [x0 - e, y, z1 + e], [c, t, z1 + e], [c, t, z0 - e]); kolm(g, [x0, y, z1], [x1, y, z1], [c, t, z1]); kolm(g, [x1, y, z0], [x0, y, z0], [c, t, z0]); } },
      // hipped roof, ridge along the longer side; k = how far the ridge ends are drawn in (0..1 of the half width)
      kelp(m, x0, z0, x1, z1, y, h, e = .5, k = 1) { x0 -= e; x1 += e; z0 -= e; z1 += e; const t = y + h; if (x1 - x0 >= z1 - z0) { const c = (z0 + z1) / 2, d = (z1 - z0) / 2 * k, a = [x0 + d, t, c], b = [x1 - d, t, c]; nel(m, [x0, y, z1], [x1, y, z1], b, a); nel(m, [x1, y, z0], [x0, y, z0], a, b); kolm(m, [x1, y, z1], [x1, y, z0], b); kolm(m, [x0, y, z0], [x0, y, z1], a); } else { const c = (x0 + x1) / 2, d = (x1 - x0) / 2 * k, a = [c, t, z0 + d], b = [c, t, z1 - d]; nel(m, [x1, y, z1], [x1, y, z0], a, b); nel(m, [x0, y, z0], [x0, y, z1], b, a); kolm(m, [x0, y, z1], [x1, y, z1], b); kolm(m, [x1, y, z0], [x0, y, z0], a); } },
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
  const VA = 0xe6e2d6, HA = 0x9b988e, KA = 0x8e4a38, TK = 0x3f4a52, TU = 0x4a3220, PU = 0x8a6a46, KU = 0xc9a03a;
  function valis(K) {
    const P = Pliiats(K), G = () => K.G, o = K.o, maa = maapind(K);
    const plokk = (x0, z0, x1, z1, h) => { P.kast(VA, x0, -.8, z0, x1, h, z1, 1); P.kast(HA, x0 - .08, -.8, z0 - .08, x1 + .08, .5, z1 + .08); };
    plokk(-11.5, -8, 12, 7.4, 7.5); P.viil(KA, VA, -11.5, -8, 12, 7.4, 7.5, 7.5);
    plokk(-5.7, -14.7, 5.1, -8, 6); P.viil(KA, VA, -5.7, -14.7, 5.1, -8, 6, 5, 'z', .3);
    plokk(-6.4, 7.4, 7.1, 11, 5.5); P.viil(KA, VA, -6.4, 7.4, 7.1, 11, 5.5, 2.2);
    // the square tower: white shaft, a cornice, belfry openings, the pyramid spire with ball and cross
    plokk(-3.7, 8.4, 4.4, 16.6, 20); for (const y of [13.5, 19.7]) P.kast(HA, -3.95, y, 8.15, 4.65, y + .35, 16.85);
    for (const [x, z, a] of [[.35, 16.6, 0], [.35, 8.4, PI], [4.4, 12.5, H2], [-3.7, 12.5, -H2]]) { P.aken(x, 15.3, z, a, 1.5, 2.4, VA, 0x1c1a18, 1); P.aken(x, 9.2, z, a, .8, 1.3, VA, 0x2c3c48, 1); }
    { const c = [.35, 12.5], t = 33, q = [[-4, 8.1], [-4, 16.9], [4.7, 16.9], [4.7, 8.1]]; for (let i = 0; i < 4; i++) { const [ax, az] = q[i], [bx, bz] = q[(i + 1) % 4]; P.kolm(TK, [ax, 20.05, az], [bx, 20.05, bz], [c[0], t, c[1]]); } P.toru(KU, c[0], t - .3, c[1], .35, .35, .6, 8); P.kast(KU, c[0] - .06, t, c[1] - .06, c[0] + .06, t + 1.7, c[1] + .06); P.kast(KU, c[0] - .5, t + 1.05, c[1] - .05, c[0] + .5, t + 1.18, c[1] + .05); }
    // tall round-headed windows, buttresses
    for (const x of [-8.5, -3.8, 4.2, 9]) { P.aken(x, 2.2, 7.4, 0, 1.2, 3, HA, 0x2c3c48, 1); P.aken(x, 2.2, -8, PI, 1.2, 3, HA, 0x2c3c48, 1); }
    for (const [x, a] of [[12, H2], [-11.5, -H2]]) for (const z of [-4.5, 4]) P.aken(x, 2.2, z, a, 1.2, 3, HA, 0x2c3c48, 1);
    for (const x of [-2.8, 2.2]) P.aken(x, 1.8, -14.7, PI, .9, 2.6, HA, 0x2c3c48, 1);
    for (const x of [-11.5, -1.2, 1.9, 12]) for (const [z, s] of [[7.4, 1], [-8, -1]]) if (!(s > 0 && Math.abs(x) < 3)) P.kast(HA, x - .35, -.8, s > 0 ? z : z - .9, x + .35, 4.6, s > 0 ? z + .9 : z, 1);
    // the west door: stone frame, red-brown leaves
    P.kast(HA, -.85, -.3, 16.6, 1.55, 2.75, 16.68); P.kast(TU, -.55, 0, 16.68, 1.25, 2.45, 16.74); P.kast(0x2a1a10, .33, 0, 16.74, .37, 2.45, 16.76);
    P.kast(HA, -1.4, -.6, 16.6, 2.1, .02, 18); K.pind(-1.4, 16.6, 2.1, 18, .02);
    // the churchyard: a low stone wall along the west with a gap, linden trees, a bench
    for (const [x0, x1] of [[-17, -3], [3.6, 17]]) for (let x = x0; x < x1 - .1; x += 2) { const y = maa(x + 1, 25); P.kast(x % 4 ? HA : 0x8a877c, x, y - .3, 24.7, x + 1.98, y + .8, 25.3); K.takista(x, y - .3, 24.7, x + 2, y + .8, 25.3); }
    for (const [x, z] of [[-14, 20], [15, 19], [-17, -4], [18, -6], [-13, -18], [13, -19]]) puu(K, P, x, z, 2.6, maa(x, z));
    { const j = maa(5.5, 20); P.kast(PU, 4.5, j + .4, 19.6, 6.5, j + .48, 20.1); P.kast(PU, 4.5, j + .55, 19.55, 6.5, j + .95, 19.63); for (const x of [4.6, 6.3]) P.kast(TU, x, j, 19.65, x + .1, j + .4, 20.05); K.takista(4.5, j, 19.55, 6.5, j + .45, 20.1); K.iste(5.5, 19.85, 0, { h: .48, y: j }); }
    { const j = maa(-6, 22), s = K.silt('JUURU MIHKLI KIRIK', 3, .5, { bg: '#2f3a30', fg: '#f0e8d0' }); s.position.set(-6, j + 1.35, 22); P.kast(TU, -7.3, j, 21.9, -7.2, j + 1.2, 21.97); P.kast(TU, -4.8, j, 21.9, -4.7, j + 1.2, 21.97); }
    P.lopp();
    K.uks(.35, 16.75, 0, { to: 'sees', label: 'Astu kirikusse', w: 1.7 });
    K.tegu({ id: 'torn', x: -3.5, z: 21, y: maa(-3.5, 21), r: 1.8, label: 'Vaata torni', fn: () => { const g = G(); g.say(g.P, K.pick(['kael jäi kangeks', 'nurgeline ja uhke', 'seal üleval on kell']), 2.4); punkt(K, 'torn', 30, 'vaatasid kirikutorni'); } });
    K.inimene({ x: 2.8, z: 20.5, y: maa(2.8, 20.5), a: -.3, nimi: 'kirikuvanem Helju', jutt: ['uks on lahti, pühi jalad', 'torni ronida ei tohi', 'kell lööb kui köit tõmmata', 'vaikselt, palun'], look: { top: 0x4a3f55, hair: 0xd8d8d8, age: 69, female: 1, glasses: 1 } });
  }
  function tee(K) {
    const P = Pliiats(K), G = () => K.G, o = K.o, SE = K.mat(0xf1eee4, { emissive: 0x2a2822 }), H = 8;
    K.pind(-10.4, -14, 10.9, 16, 0);
    P.kast(0x8d6b48, -10.6, -.2, -14.2, 11.1, 0, 16.2); P.kast(0x8f2e2c, -.55, 0, -9, 1.25, .012, 15.6); P.kast(0x6a4a30, -10.6, H, -14.2, 11.1, H + .1, 16.2);
    for (let z = -12; z < 16; z += 3.5) P.kast(TU, -10.4, H - .3, z, 10.9, H, z + .25);
    for (const [x0, z0, x1, z1] of [[-10.4, -14, 10.9, -14], [-10.4, 16, 10.9, 16], [-10.4, -14, -10.4, 16], [10.9, -14, 10.9, 16]]) K.sein(x0, z0, x1, z1, { h: H, t: .24, m: SE });
    for (const z of [-7, -1, 5, 11]) for (const [x, a] of [[-10.27, H2], [10.77, -H2]]) P.aken(x, 2.2, z, a, 1.2, 3, 0xb9b6aa, 0xa8cbe6, 1);
    // the way out
    P.kast(0x5a3822, -.55, 0, 15.82, 1.25, 2.45, 15.87); K.uks(.35, 15.8, PI, { to: null, label: 'Mine õue', w: 1.7 });
    // pews
    for (let i = 0; i < 8; i++) for (const [x0, x1] of [[-6.8, -1.2], [1.9, 7.5]]) { const z = -5 + i * 1.8; P.kast(PU, x0, .42, z - .25, x1, .5, z + .2); P.kast(PU, x0, .5, z + .2, x1, 1.05, z + .28); for (const x of [x0, x1 - .1]) P.kast(TU, x, 0, z - .28, x + .1, 1.15, z + .3); K.takista(x0, 0, z - .2, x1, .55, z + .3); if (i % 3 == 1) K.iste((x0 + x1) / 2, z - .05, PI, { h: .5 }); }
    // the altar with its painting of an evening cross, rail and candles
    P.kast(0xc9c2b2, -4, 0, -14, 4.7, .18, -10); K.pind(-4, -14, 4.7, -10, .18);
    P.kast(0xf0ece0, -.9, .18, -13.4, 1.6, 1.25, -12.4, 1); P.kast(0x8f2e2c, -1, 1.1, -13.45, 1.7, 1.27, -12.35);
    P.kast(TU, -1.4, 1.3, -13.86, 2.1, 5.4, -13.76); P.kast(KU, -1.6, 1.3, -13.88, -1.3, 5.6, -13.7); P.kast(KU, 2, 1.3, -13.88, 2.3, 5.6, -13.7); P.kolm(KU, [-1.7, 5.4, -13.72], [2.4, 5.4, -13.72], [.35, 6.7, -13.72]);
    P.kast(0x3a4a78, -1.1, 3.1, -13.75, 1.8, 5.1, -13.73); P.kast(0xc8743a, -1.1, 1.7, -13.75, 1.8, 3.1, -13.73); P.kast(0x2a1a14, .27, 2.1, -13.72, .43, 4.6, -13.7); P.kast(0x2a1a14, -.3, 3.9, -13.72, 1, 4.05, -13.7);
    const leegid = []; for (const x of [-.6, 1.3]) { P.toru(KU, x, 1.27, -12.9, .08, .03, .4, 8); P.toru(0xf4ecd0, x, 1.67, -12.9, .03, .03, .25, 6); const m = K.mesh(new T.ConeGeometry(.03, .12, 6), new T.MeshBasicMaterial({ color: 0xffb040 }), x, 1.98, -12.9); K.lahti(m); m.visible = !!o.kuunal; leegid.push(m); }
    for (let x = -3.8; x <= 4.5; x += .55) if (Math.abs(x - .35) > 1) P.kast(TU, x, .18, -10.25, x + .08, .95, -10.17); for (const [a, b] of [[-3.9, -.65], [1.35, 4.6]]) { P.kast(PU, a, .95, -10.3, b, 1.05, -10.12); K.takista(a, 0, -10.3, b, 1.05, -10.12); }
    // the pulpit on the left of the chancel arch
    P.toru(TU, 6.5, 0, -10.6, .2, .3, 1.5, 8); P.toru(PU, 6.5, 1.5, -10.6, .75, .95, 1.2, 8); P.toru(KU, 6.5, 2.7, -10.6, 1, 1, .12, 8); P.toru(TU, 6.5, 4.7, -10.6, 1.1, .2, .5, 8); K.ring(6.5, -10.6, 1, 0, 3);
    // the organ on its loft over the door
    P.kast(TU, -10.4, 3.6, 12.4, 10.9, 3.8, 16); P.kast(PU, -10.4, 3.8, 12.4, 10.9, 4.6, 12.55); for (const x of [-4.5, 5]) P.toru(VA, x, 0, 12.6, .18, .16, 3.6, 8), K.ring(x, 12.6, .2, 0, 4);
    for (let i = 0; i < 15; i++) { const x = -2.4 + i * .39, h = 1.2 + 1.3 * Math.abs(Math.sin(i * .9)); P.toru(0xc8ccd0, x, 4.1, 13.4, .12, .12, h, 6); } P.kast(TU, -2.8, 3.8, 13.3, 3.4, 4.2, 14.2);
    // bell rope, collect box, candle table
    P.kast(0xb89a6a, -8.02, 1.1, 14.48, -7.98, H, 14.52); P.toru(0x8f2e2c, -8, 1, 14.5, .07, .07, .4, 8);
    P.kast(TU, 3.4, 0, 14, 3.9, .9, 14.5, 1); P.kast(KU, 3.5, .9, 14.1, 3.8, .93, 14.4);
    P.lopp(); for (const [x, z, p] of [[0, -9, 10], [0, 1, 9], [0, 11, 8]]) K.valgus(x, 5, z, 0xfff0d0, p, 16);
    const opet = K.inimene({ x: 2.6, z: -8.6, a: -.15, nimi: 'õpetaja Endel', jutt: ['tere tulemast, rändur', 'siin on iga häälega kaja', 'sõber, müts maha', 'pühapäeval on siin rahvast'], look: { top: 0x141416, hair: 0x9a948c, age: 61, glasses: 1 } });
    K.inimene({ x: -4.5, z: 3.55, a: PI, pose: 'istub', nimi: 'memm Salme', jutt: ['ma istun siin juba sõjast', 'see pink on kõva', 'orelit mängib ainult pühapäeval'], look: { top: 0x3a4a5a, hair: 0xe8e8e8, age: 86, female: 1 } });
    const tg = (id, x, z, label, fn, r = 1.4, y = 0) => K.tegu({ id, x, z, y, r, label, fn });
    tg('kuunal', .35, -9.3, 'Süüta küünlad', () => { const g = G(); for (const m of leegid) m.visible = true; o.kuunal = 1; heli(K, 'sammud'); g.say(g.P, K.pick(['poiste eest', 'et opel peaks vastu', 'vaikne soov']), 2.4); punkt(K, 'kuunal2', 50, 'süütasid küünlad'); });
    tg('kell', -8, 13.8, 'Tõmba kellaköit', () => { const g = G(); for (const s of [0, 1.1, 2.2]) g.hiljem?.(s, () => heli(K, 'kirikukell')); g.say(g.P, 'PIMM PAMM', 2.4); g.hiljem?.(2.6, () => g.say(opet, K.pick(['see polnud veel kellaaeg', 'aitab küll', 'nüüd teab kogu alevik']), 2.4)); punkt(K, 'kell', 60, 'lõid kirikukella'); });
    tg('karp', 3.65, 13.3, 'Pane euro karpi', () => { const g = G(); if (!g.maksa?.(1)) return g.say(g.P, 'tasku on tühi', 2); heli(K, 'klirin'); g.say(g.P, K.pick(['katuse jaoks', 'võta, ära küsi']), 2); punkt(K, 'euro', 60, 'toetasid kirikut'); });
    jutt(K, 'kantsel', 5.4, -9.3, 'Vaata kantslit', ['siit räägitakse kõvasti', 'kõlar on katus', 'ronida ei luba'], null, 1.2);
    jutt(K, 'orel', 6, 13.8, 'Kuula orelit', ['vaikus. organist on kodus', 'viled läigivad', 'ümisen ise'], () => heli(K, 'orel'), 1.6);
  }
  Koht({ id: 'juuru_kirik', nimi: 'Juuru Mihkli kirik', x: 12753.9, z: 40768, a: -1.353, r: 32, kaugus: 700, etak: [24825], takso: [12751.1, 40810.8, -1.64],
    valis, kauge(K) { const P = Pliiats(K); P.kast(VA, -11.5, 0, -8, 12, 7.5, 7.4); P.viil(KA, VA, -11.5, -8, 12, 7.4, 7.5, 7.5); P.kast(VA, -3.7, 0, 8.4, 4.4, 20, 16.6); P.kelp(TK, -3.7, 8.4, 4.4, 16.6, 20, 13, .3); P.lopp(); }, sees: { sees: { h: 8, tee } }, tapp: [] });
}
