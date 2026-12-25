// Vana-Vigala mõis: the two-storey classical manor, today a school: pale walls, red hipped roofs, a middle part under a pediment and two wings; inside the school canteen and the workshop (no drinks). Frame: near the middle, +z the front.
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
  const KO = 0xe0d4b4, VA = 0xf2eee2, KA = 0x92442f, HA = 0x8f8c80, TU = 0x46301e, PU = 0x9a7048;
  const PLOKID = [[-11.6, -2, 16.2, 14.4, 9.4], [-26, -13.6, -11.6, 15, 8.8], [16.2, -13.8, 28.5, 14.7, 8.8]];
  function valis(K) {
    const P = Pliiats(K), G = () => K.G, o = K.o, maa = maapind(K);
    for (const [x0, z0, x1, z1, h] of PLOKID) { P.kast(KO, x0, -1.5, z0, x1, h, z1, 1); P.kast(HA, x0 - .08, -2.5, z0 - .08, x1 + .08, .7, z1 + .08); for (const y of [4.5, h - .35]) P.kast(VA, x0 - .14, y, z0 - .14, x1 + .14, y + .35, z1 + .14); P.kelp(KA, x0, z0, x1, z1, h, 5.2, .5); }
    P.kast(KO, -7.5, -1.5, 14.4, 13.3, 9.4, 18.8, 1); P.kast(VA, -7.75, 9, 14.4, 13.55, 9.45, 19); P.viil(KA, VA, -7.5, 8, 13.3, 18.8, 9.4, 4.4, 'z', .35);
    for (const x of [-7.2, -3.4, .1, 5.7, 9.2, 13]) P.kast(VA, x - .22, .7, 18.8, x + .22, 9, 19);
    P.toru(VA, 2.9, 10.7, 18.75, .8, .8, .06, 10); P.kast(0x2c3c48, 2.45, 11, 18.78, 3.35, 11.8, 18.84);
    for (const y of [1.3, 5.6]) {
      for (const x of [-5.3, -1.6, 7.5, 11.1]) P.aken(x, y, 18.8, 0, 1.2, 2.2, VA);
      for (const x of [-23.3, -20, -16.7, -13.6]) P.aken(x, y, 15, 0, 1.2, 2.2, VA);
      for (const x of [18.6, 22.3, 26]) P.aken(x, y, 14.7, 0, 1.2, 2.2, VA);
      for (const x of [-9.6, 14.8]) P.aken(x, y, 14.4, 0, 1.2, 2.2, VA);
      for (const x of [-8, -4, 0, 4, 8, 12]) P.aken(x, y, -2, PI, 1.2, 2.2, VA);
      for (const z of [-10, -5, 0, 5, 10]) { P.aken(-26, y, z, -H2, 1.2, 2.2, VA); P.aken(28.5, y, z, H2, 1.2, 2.2, VA); }
    }
    P.aken(2.9, 5.6, 18.8, 0, 1.6, 2.5, VA, 0x2c3c48, 1);
    for (const x of [-19, -5, 8, 22]) P.kast(0x8a5a48, x - .5, 11.5, 4, x + .5, 15.4, 5.2);
    P.kast(VA, 1.6, .2, 18.8, 4.2, 3.9, 18.9); P.kast(TU, 1.9, 0, 18.9, 3.9, 3.4, 18.96); P.kast(0x2a1a10, 2.88, 0, 18.96, 2.92, 3.4, 18.98);
    P.kast(HA, .9, -1.5, 18.8, 4.9, .02, 20.6); K.pind(.9, 18.8, 4.9, 20.6, .02);
    for (const x of [1.1, 4.7]) P.kast(TU, x - .05, 3.4, 18.8, x + .05, 3.55, 20.2); P.kast(0x4a4a50, .9, 3.55, 18.8, 4.9, 3.68, 20.3);
    // the park: trees, flower beds, benches, bicycles rack
    for (const [x, z, r] of [[-31, 24, 3], [-20, 33, 2.6], [34, 24, 3], [24, 36, 2.8], [-33, 2, 2.8], [36, -4, 3], [-14, 44, 2.4], [20, 48, 2.6]]) puu(K, P, x, z, r, maa(x, z));
    for (const x of [-4, 10]) { const j = maa(x, 27); P.toru(0x6a4a30, x, j - .2, 27, 1.5, 1.4, .45, 10); for (let i = 0; i < 9; i++) P.toru([0xd8485a, 0xe8b030, 0xf0e8f0][i % 3], x + Math.sin(i * 2.4) * (i % 3 * .5), j + .2, 27 + Math.cos(i * 2.4) * (i % 3 * .5), .2, 0, .35, 5); K.ring(x, 27, 1.5, j - .5, j + .4); }
    for (const x of [-9, 14]) { const j = maa(x, 23); P.kast(PU, x - 1, j + .4, 22.7, x + 1, j + .48, 23.2); P.kast(PU, x - 1, j + .55, 22.65, x + 1, j + .95, 22.73); for (const d of [-.9, .8]) P.kast(TU, x + d, j, 22.75, x + d + .1, j + .4, 23.15); K.takista(x - 1, j, 22.65, x + 1, j + .45, 23.2); K.iste(x, 22.95, 0, { h: .48, y: j }); }
    for (const x of [18.5, 19.2, 19.9]) { const j = maa(x, 19), m = new T.TorusGeometry(.33, .035, 5, 12); for (const d of [-.45, .45]) { const w = K.mesh(m, K.mat(0x202024), x, j + .36, 19 + d); w.rotation.y = H2; } P.kast(0x3a6ab0, x - .03, j + .36, 18.55, x + .03, j + .62, 19.45); }
    { const j = maa(-3, 23), s = K.silt('VANA-VIGALA KOOL', 2.8, .5, { bg: '#2a4a6a', fg: '#fff' }); s.position.set(-3, j + 1.35, 23); for (const x of [-4.2, -1.9]) P.kast(TU, x, j, 22.9, x + .1, j + 1.2, 22.97); }
    P.lopp();
    K.uks(2.9, 19, 0, { to: 'sees', label: 'Astu koolimajja', w: 2 });
    K.inimene({ x: 7, z: 22.5, y: maa(7, 22.5), a: -.5, nimi: 'kojamees Ants', jutt: ['jalad puhtaks enne ust', 'mõis põles, siis tehti uuesti', 'sööklas on täna kapsasupp', 'töökojas ära näpi saagi'], look: { top: 0x2a4a7a, hair: 0x7a7a7a, age: 59 } });
    jutt(K, 'ratas', 19.2, 20.4, 'Helista rattakella', ['TRILL', 'see pole minu ratas', 'kumm on tühi'], () => heli(K, 'klirin'), 1.3, maa(19.2, 20.4));
  }
  function tee(K) {
    const P = Pliiats(K), G = () => K.G, o = K.o, SE = K.mat(0xe6e2cc, { emissive: 0x24221a }), H = 4;
    K.pind(-10.5, 1, 15.5, 18, 0);
    P.kast(0xa8845c, -10.7, -.2, .8, 6, 0, 18.3); P.kast(0x8a8880, 6, -.2, .8, 15.7, 0, 18.3); P.kast(0xf4f0e6, -10.7, H, .8, 15.7, H + .1, 18.3);
    for (const [x0, z0, x1, z1] of [[-10.6, 1, 15.6, 1], [-10.6, 18.1, 15.6, 18.1], [-10.6, 1, -10.6, 18], [15.6, 1, 15.6, 18]]) K.sein(x0, z0, x1, z1, { h: H, t: .24, m: SE });
    K.sein(6, 1, 6, 18, { h: H, t: .2, m: SE, uks: [[9, 2]] });
    for (const x of [-7.5, -3.5, 9, 12.5]) { P.aken(x, 1.1, 1.13, 0, 1.3, 2.2, 0xc0bcac, 0xa8cbe6); if (x < 0) P.aken(x, 1.1, 17.97, PI, 1.3, 2.2, 0xc0bcac, 0xa8cbe6); }
    P.kast(TU, 1.9, 0, 17.92, 3.9, 3.4, 17.97); K.uks(2.9, 17.9, PI, { to: null, label: 'Mine õue', w: 2 });
    // canteen: the serving counter with the soup pot, long tables
    P.kast(0xd8d8d0, -9.4, 0, 3, -3.5, 1, 3.7, 1); P.kast(0x8a9296, -9.5, 1, 2.95, -3.4, 1.06, 3.75);
    P.toru(0xb8c0c4, -8.4, 1.06, 3.35, .35, .38, .5, 10); P.toru(0xc8b060, -8.4, 1.55, 3.35, .33, .33, .02, 10);
    for (let i = 0; i < 6; i++) P.toru(0xd8a050, -6.3 + (i % 3) * .3, 1.06, 3.2 + (i / 3 | 0) * .3, .12, .07, .1, 7);
    for (let i = 0; i < 5; i++) P.toru(0xf4f4f0, -4.3, 1.06 + i * .04, 3.35, .2, .22, .035, 10);
    for (const z of [7.5, 11.5]) { P.kast(PU, -8.6, .72, z - .45, -2.6, .8, z + .45); for (const x of [-8.4, -2.9]) P.kast(TU, x, 0, z - .3, x + .1, .72, z + .3); K.takista(-8.6, 0, z - .45, -2.6, .8, z + .45);
      for (const s of [-1, 1]) { const b = z + s * .85; P.kast(PU, -8.4, .42, b - .18, -2.8, .48, b + .18); for (const x of [-8.2, -3.1]) P.kast(TU, x, 0, b - .14, x + .1, .42, b + .14); K.takista(-8.4, 0, b - .18, -2.8, .46, b + .18); for (const x of [-7.3, -5.5, -3.7]) K.iste(x, b, s < 0 ? 0 : PI, { h: .48 }); }
      for (const x of [-7.3, -5.5, -3.7]) { P.toru(0xf4f4f0, x, .8, z - .2, .16, .18, .03, 10); P.toru(0x8a5424, x + .35, .8, z + .15, .09, .05, .08, 6); } }
    // workshop: a car on stands, the bench with tools, tyres, the anvil
    P.kast(0x3a6a5a, 8.6, .55, 3.4, 12.8, 1.15, 5.4); P.kast(0x3a6a5a, 9.5, 1.15, 3.55, 11.7, 1.75, 5.25); P.kast(0x24303a, 9.7, 1.2, 3.5, 11.5, 1.65, 5.3); for (const x of [9.3, 12]) for (const z of [3.5, 5.3]) { const w = K.mesh(new T.TorusGeometry(.3, .12, 6, 12), K.mat(0x18181a), x, .55, z); P.kast(0xd8a020, x - .12, 0, z - .1, x + .12, .28, z + .1); } K.takista(8.6, 0, 3.3, 12.8, 1.8, 5.5);
    P.kast(PU, 14.4, .85, 5.5, 15.4, .95, 11, 1); for (const z of [5.6, 8.2, 10.8]) P.kast(TU, 14.5, 0, z, 15.3, .85, z + .1); K.takista(14.4, 0, 5.5, 15.4, .95, 11);
    P.kast(0x5a4a34, 15.4, 1.4, 5.8, 15.47, 2.8, 10.6); for (let i = 0; i < 8; i++) { const z = 6.1 + i * .57; P.kast(0xa8b0b4, 15.34, 1.8, z, 15.4, 2.5, z + .08); P.kast(i % 2 ? 0xc8402e : 0x2a62b0, 15.32, 1.55, z - .02, 15.4, 1.95, z + .1); }
    for (let i = 0; i < 4; i++) P.toru(0x1c1c1e, 7.2, i * .27, 16.6, .48, .48, .25, 10); K.ring(7.2, 16.6, .5, 0, 1.2);
    P.toru(TU, 13, 0, 14.5, .3, .26, .6, 8); P.kast(0x4a4e54, 12.6, .6, 14.3, 13.4, .85, 14.7); K.ring(13, 14.5, .45, 0, .9);
    P.lopp(); for (const [x, z] of [[-4, 9], [3, 12], [11, 9]]) K.valgus(x, 3.4, z, 0xfff2dc, 8, 13);
    const kokk = K.inimene({ x: -7, z: 2.1, a: 0, nimi: 'kokk Maie', jutt: ['täna on kapsasupp', 'kaks korda ei saa. kolm korda saab', 'kandik tagasi', 'leiba võta, muidu kuivab'], look: { top: 0xf0f0ec, hair: 0xb8a060, age: 54, female: 1 } });
    const meister = K.inimene({ x: 11, z: 10, a: PI, pose: 'tootab', nimi: 'meister Arvi', jutt: ['kümnene võti on jälle kadunud', 'see auto käib. kunagi', 'õpilased läksid sööma', 'haamer ei paranda kõike. peaaegu'], look: { top: 0x2a3a5a, hair: 0x5a5a5a, age: 48 } });
    const tg = (id, x, z, label, fn, r = 1.3) => K.tegu({ id, x, z, r, label, fn });
    for (const [id, x, label, hind, ut, t] of [['supp', -8, 'Söö kapsasuppi, 2 €', 2, ['kuum ja hapu', 'taldrik tühi'], 'sõid koolisuppi'], ['saiake', -5.8, 'Võta saiake, 1 €', 1, ['kaneel näpus', 'veel soe'], 'sõid sööklasaiakese']]) tg(id, x, 4.6, label, () => { const g = G(); if (!g.maksa?.(hind)) return g.say(kokk, 'raha enne, kulla mees', 2.4); g.fx?.('gulp'); g.say(g.P, K.pick(ut), 2.4); punkt(K, id, 40, t); }, 1);
    tg('voti', 13.6, 8, 'Keera mutrivõtmega', () => { const g = G(), n = o.voti = (o.voti || 0) + 1; heli(K, 'kolks'); g.say(g.P, ['vale number', 'mutter andis järele', 'see oli õige mutter v'][(n - 1) % 3], 2.4); if (n == 2) g.say(meister, 'näed, sul on kätt', 2.4); punkt(K, 'voti', 40, 'keerasid mutrit'); });
    tg('alasi', 11.8, 14.5, 'Taguda alasit', () => { const g = G(); heli(K, 'klirin'); g.say(g.P, K.pick(['PÕNN', 'kõrvad kumisevad', 'sepp minust ei saa']), 2.2); punkt(K, 'alasi', 40, 'tagusid alasit'); });
    jutt(K, 'mootor', 10.6, 6.6, 'Vaata kapoti alla', ['mootor on. vist', 'üks juhe on üle', 'opelil on hullem'], () => punkt(K, 'mootor', 30, 'uurisid õppeautot'), 1.2);
    jutt(K, 'kummid', 7.8, 15.6, 'Loenda rehve', ['neli. täpselt', 'üks on kiilas', 'viies on kadunud'], null, 1.2);
  }
  Koht({ id: 'vigala_mois', nimi: 'Vana-Vigala mõis', x: -27447, z: 72473, a: -1.15, r: 45, kaugus: 400, etak: [499432], takso: [-27468.2, 72482.4, .42],
    valis, kauge(K) { const P = Pliiats(K); for (const [x0, z0, x1, z1, h] of PLOKID) { P.kast(KO, x0, 0, z0, x1, h, z1); P.kelp(KA, x0, z0, x1, z1, h, 5.2); } P.lopp(); }, sees: { sees: { h: 4, tee } }, tapp: [] });
}
