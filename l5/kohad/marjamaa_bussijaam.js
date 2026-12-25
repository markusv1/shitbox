// Märjamaa bussijaam: a low glass pavilion with a flat roof on a wide canopy, a coffee hatch, the timetable, benches, and the Pärnu bus that comes when asked. Frame: the middle of the pavilion, +z the platform.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = []); q.push(...a, ...b, ...c); };
    const nel = (m, a, b, c, d) => { kolm(m, a, b, c); kolm(m, a, c, d); };
    const P = { kolm, nel,
      kast(m, x0, y0, z0, x1, y1, z1, tahke) { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); if (tahke) K.takista(x0, y0, z0, x1, y1, z1); },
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
  function valis(K) {
    const P = Pliiats(K), G = () => K.G, o = K.o, maa = maapind(K), TU = 0x2c3238, KL = 0x6f97a8, KO = 0xd9dcda, PU = 0xa8743a;
    P.kast(KL, -6.5, -.4, -3.2, 6.5, 3.4, 3.2, 1); for (let x = -6.5; x <= 6.5; x += 1.625) for (const z of [-3.26, 3.2]) P.kast(TU, x - .05, -.4, z, x + .05, 3.4, z + .06);
    for (const y of [-.1, 2.6]) P.kast(TU, -6.55, y, -3.27, 6.55, y + .12, 3.27);
    P.kast(KO, -8, 3.4, -4.2, 8, 3.9, 6.2); P.kast(TU, -8.05, 3.55, -4.25, 8.05, 3.75, 6.25);
    for (const x of [-7.5, 7.5]) { P.toru(TU, x, maa(x, 5.7) - .2, 5.7, .09, .09, 3.6 - maa(x, 5.7), 8); K.ring(x, 5.7, .12, -1, 3.4); }
    // the coffee hatch
    P.kast(TU, 1.6, 0, 3.2, 4.8, 2.5, 3.26); P.kast(0xf2d9a0, 1.75, 1.05, 3.26, 4.65, 2.3, 3.29); P.kast(PU, 1.5, .95, 3.2, 4.9, 1.07, 3.75); K.takista(1.5, 0, 3.2, 4.9, 1.07, 3.75);
    for (let i = 0; i < 4; i++) P.toru(i % 2 ? 0xe8e0d0 : 0x8a3a2a, 2.2 + i * .7, 1.07, 3.5, .07, .09, .16, 8);
    P.kast(TU, 4.1, 1.07, 3.35, 4.7, 1.65, 3.6);
    // the door and benches, a bin, the stop post
    P.kast(TU, -2.1, 0, 3.2, -.3, 2.4, 3.27); P.kast(0x9cc0cc, -2, .1, 3.27, -.4, 2.3, 3.3); P.kast(TU, -1.23, 0, 3.3, -1.17, 2.4, 3.32);
    for (const x of [-5.2, 6]) { const j = maa(x, 4.6); P.kast(PU, x - 1, j + .4, 4.4, x + 1, j + .48, 4.9); for (const d of [-.9, .8]) P.kast(TU, x + d, j, 4.45, x + d + .1, j + .4, 4.85); K.takista(x - 1, j, 4.4, x + 1, j + .45, 4.9); K.iste(x, 4.65, 0, { h: .48, y: j }); }
    { const j = maa(-8.6, 4); P.toru(0x4a6a4a, -8.6, j, 4, .28, .32, .8, 8); K.ring(-8.6, 4, .35, j, j + .9); }
    { const j = maa(8.8, 6.5); P.kast(TU, 8.75, j, 6.45, 8.85, j + 2.6, 6.55); P.kast(0x2a62b0, 8.5, j + 2.1, 6.55, 9.1, j + 2.6, 6.6); K.ring(8.8, 6.5, .1, j, j + 2.6); }
    { const s = K.silt('MÄRJAMAA BUSSIJAAM', 6, .5, { bg: '#2a62b0', fg: '#fff' }); s.position.set(0, 3.65, 6.27); const q = K.silt('PÄRNU   12.40  17.05\nTALLINN 09.15  15.30\nRAPLA   millalgi', 1.7, 1.2, { bg: '#f4f0e0', fg: '#20242a' }); q.position.set(-3.6, 1.6, 3.33); }
    P.lopp();
    // the bus: comes along the platform, waits, goes
    const B = new T.Group(); K.g.add(B); K.lahti(B); const by = maa(0, 9.5);
    const k = (c, x0, y0, z0, x1, y1, z1) => { const m = K.mesh(new T.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), K.mat(c), (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); B.add(m); };
    k(0xc8d44a, -5, .5, -1.25, 5, 3.1, 1.25); k(0x24303a, -4.7, 1.6, -1.28, 4.4, 2.6, 1.28); k(0x24303a, 4.9, 1.3, -1.15, 5.04, 2.8, 1.15); k(0x2a62b0, -5.02, .9, -1.27, 5.02, 1.2, 1.27); for (const x of [-3.4, 3.4]) for (const z of [-1.2, 1]) k(0x17171a, x - .5, 0, z, x + .5, 1, z + .3);
    let t = -1; B.visible = false; B.position.set(-30, by, 9.5);
    K.tick(dt => { if (t < 0) return; t += dt; const x = t < 4 ? -30 * (1 - t / 4) ** 2 : t < 9 ? 0 : 1.6 * (t - 9) ** 2; B.position.x = x; if (x > 34) { t = -1; B.visible = false; } });
    const muuja = K.inimene({ x: -5.5, z: 3.7, y: 0, a: .2, nimi: 'kohvitädi Tiiu', jutt: ['buss tuleb siis kui tuleb', 'kohv on kuum, iste külm', 'Pärnu poole saab, tagasi ka', 'saiad on hommikused. eilse hommiku'], look: { top: 0xb04a5a, hair: 0x9a5a30, age: 57, female: 1 } });
    const tg = (id, x, z, label, fn, r = 1.3) => K.tegu({ id, x, z, y: maa(x, z), r, label, fn });
    tg('kohv', 2.4, 4.6, 'Osta kohv, 2 €', () => { const g = G(); if (!g.maksa?.(2)) return g.say(muuja, 'raha enne', 2); g.fx?.('gulp'); g.say(g.P, K.pick(['kibe ja kuum', 'silmad lahti', 'maitseb nagu bussijaam']), 2.4); punkt(K, 'kohv', 30, 'jõid jaamakohvi'); });
    tg('sai', 4.2, 4.6, 'Osta moonisai, 1 €', () => { const g = G(); if (!g.maksa?.(1)) return g.say(muuja, 'saiake ootab raha', 2); g.fx?.('gulp'); g.say(g.P, K.pick(['moon on hamba vahel', 'pehme. enam-vähem']), 2.4); punkt(K, 'sai', 30, 'sõid moonisaia'); });
    jutt(K, 'plaan', -3.6, 4.5, 'Loe sõiduplaani', ['Rapla buss: millalgi', 'viimane läks just', 'pühapäeval ei sõida keegi'], null, 1.1, maa(-3.6, 4.5));
    tg('buss', 7.6, 6.4, 'Oota Pärnu bussi', () => { const g = G(); if (t >= 0) return g.say(g.P, 'juba tuleb', 1.8); t = 0; B.visible = true; g.say(g.P, 'no tule juba', 2); g.hiljem?.(4.5, () => { heli(K, 'kolks'); g.say(muuja, K.pick(['see oli Pärnu oma', 'jookse, kui tahad', 'juht ei näinud sind']), 2.6); }); punkt(K, 'buss', 40, 'ootasid bussi ära'); }, 1.5);
  }
  Koht({ id: 'marjamaa_bussijaam', nimi: 'Märjamaa bussijaam', x: -17299.7, z: 58402, a: -2.408, r: 16, kaugus: 250, etak: [6774804], takso: [-17306.2, 58395, 2.29], valis, tapp: [] });
}
