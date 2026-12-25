// Sillamäe linnavalitsus (1950): two ochre storeys on the real L-shaped outline with a tall church-like clock tower and green spire at the corner on Kesk tänav; inside one hall with a queue machine, a clerk, a rubber stamp and a model of the town. Frame: the middle of the tower, +z out to Kesk tänav, +x west.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, OX = 171627.9, OZ = -2190.9, A = 2.746;
  const SE = 0xe0bc72, VA = 0xf2ecdc, KI = 0x9a948a, KL = 0x2a3440, KA = 0x9a4a36, RO = 0x5a8a72, TU = 0x54301c, KU = 0xd8ac48;
  const PTS = [[171596.3, -2206.5], [171625.8, -2194.2], [171629.8, -2195.5], [171632.8, -2191.7], [171630.3, -2188.2], [171633.8, -2169.7], [171619, -2167.2], [171617, -2178.5], [171613, -2183.7], [171590.8, -2193.2]];
  const L = PTS.map(([X, Z]) => [(X - OX) * Math.cos(A) - (Z - OZ) * Math.sin(A), (X - OX) * Math.sin(A) + (Z - OZ) * Math.cos(A)]);
  const Pliiats = K => {
    const B = new Map();
    const kolm = (m, a, b, c) => { const M = typeof m == 'number' ? K.mat(m) : m; let q = B.get(M); if (!q) B.set(M, q = []); q.push(...a, ...b, ...c); };
    const nel = (m, a, b, c, d) => { kolm(m, a, b, c); kolm(m, a, c, d); };
    const kast = (m, x0, y0, z0, x1, y1, z1) => { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); };
    const toru = (m, x, y, z, r0, r1, h, n = 8, a0 = 0) => { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } };
    return { kolm, nel, kast, toru, lopp() { for (const [m, p] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); K.mesh(g, m); } } };
  };
  const aken = (P, x, y, z, a, w, h) => {
    const c = Math.cos(a), s = Math.sin(a), p = (i, j, d) => [x + i * c + d * s, y + j, z - i * s + d * c], q = (m, i0, j0, i1, j1, d) => P.nel(m, p(i0, j0, d), p(i1, j0, d), p(i1, j1, d), p(i0, j1, d));
    q(VA, -w / 2 - .14, -.16, w / 2 + .14, h + .14, .04); q(KL, -w / 2, 0, w / 2, h, .06); q(VA, -.035, 0, .035, h, .08); q(VA, -w / 2, h * .65, w / 2, h * .65 + .06, .08);
  };
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .7), hiljem = (K, s, f) => K.G?.hiljem?.(s, f);
  const kere = (K, P, lo, lahe) => {
    const E = 8.2, n = L.length;
    let S = 0; for (let i = 0; i < n; i++) { const [a, b] = L[i], [c, d] = L[(i + 1) % n]; S += a * d - c * b; }
    for (let i = 0; i < n; i++) {
      const p = L[i], q = L[(i + 1) % n], dx = q[0] - p[0], dz = q[1] - p[1], l = Math.hypot(dx, dz), s = Math.sign(S), nx = s * dz / l, nz = -s * dx / l, a = Math.atan2(nx, nz), [u, v] = s > 0 ? [p, q] : [q, p];
      const ff = (m, y0, y1, o = 0) => { const U = [u[0] + nx * o, u[1] + nz * o], V = [v[0] + nx * o, v[1] + nz * o]; P.nel(m, [U[0], y0, U[1]], [V[0], y0, V[1]], [V[0], y1, V[1]], [U[0], y1, U[1]]); P.nel(m, [V[0], y0, V[1]], [U[0], y0, U[1]], [U[0], y1, U[1]], [V[0], y1, V[1]]); };
      ff(SE, lo, E); ff(KI, lo, .7, .06); ff(VA, E - .1, E + .35, .2); if (lahe) ff(VA, 4.1, 4.3, .08);
      if (lahe && l > 3) for (let k = 0, m = Math.floor((l - 1) / 2.6); k < m; k++) { const t = (l - m * 2.6) / 2 + 1.3 + k * 2.6, X = p[0] + dx * t / l, Z = p[1] + dz * t / l; if (Math.abs(X) < 4.2 && Math.abs(Z) < 4.2) continue; aken(P, X, 1.4, Z, a, 1.15, 2.1); aken(P, X, 5.1, Z, a, 1.15, 2.2); }
      K.kastR?.((p[0] + q[0]) / 2 - nx * .15, (p[1] + q[1]) / 2 - nz * .15, Math.atan2(-dz, dx), l / 2, .15, lo, E, null);
    }
    const ridge = [[[34, -6], [9, -6]], [[-3, -8], [-3, -17]]], tipp = (x, z) => { let best, d = 1e9; for (const [a, b] of ridge) { const dx = b[0] - a[0], dz = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz))), X = a[0] + dx * t, Z = a[1] + dz * t, e = Math.hypot(x - X, z - Z); if (e < d) d = e, best = [X, E + 3.4, Z]; } return best; };
    for (let i = 0; i < n; i++) { const p = L[i], q = L[(i + 1) % n], a = tipp(...p), b = tipp(...q), P1 = [p[0], E + .35, p[1]], Q = [q[0], E + .35, q[1]]; P.kolm(KA, P1, Q, b); P.kolm(KA, Q, P1, b); P.kolm(KA, P1, b, a); P.kolm(KA, b, P1, a); }
    P.kast(SE, -3.5, lo, -3.5, 3.5, 19, 3.5); P.kast(KI, -3.56, lo, -3.56, 3.56, .7, 3.56);
    for (const y of [8.2, 13.6, 18.7]) P.kast(VA, -3.8, y, -3.8, 3.8, y + .4, 3.8);
    P.kast(SE, -2.8, 19.1, -2.8, 2.8, 24, 2.8); P.kast(VA, -3.1, 24, -3.1, 3.1, 24.45, 3.1);
    for (const [x, z] of [[-3.3, -3.3], [3.3, -3.3], [-3.3, 3.3], [3.3, 3.3]]) { P.kast(VA, x - .3, 19.1, z - .3, x + .3, 20.1, z + .3); P.toru(VA, x, 20.1, z, .28, 0, 1.3, 6); }
    P.toru(VA, 0, 24.45, 0, 2.2, 2.2, 2.4, 8, PI / 8); P.toru(VA, 0, 26.85, 0, 2.45, 2.45, .3, 8, PI / 8); P.toru(RO, 0, 27.15, 0, 2.4, 1.1, 1.6, 8, PI / 8); P.toru(VA, 0, 28.75, 0, .9, .9, 1.2, 8, PI / 8); P.toru(RO, 0, 29.95, 0, 1.15, .12, 5, 8, PI / 8); P.toru(KU, 0, 34.9, 0, .05, .35, .35, 6); P.toru(KU, 0, 35.25, 0, .35, .02, .35, 6); P.kast(KU, -.04, 35.5, -.04, .04, 36.4, .04);
    for (const [a, x, z] of [[0, 0, 1], [H2, 1, 0], [PI, 0, -1], [-H2, -1, 0]]) {
      const c = Math.cos(a), s = Math.sin(a), p = (i, y, d) => [x * d + i * c, y, z * d - i * s];
      for (const i of [-.65, .65]) { aken(P, x * 2.8 + i * c, 20.2, z * 2.8 - i * s, a, .8, 2.8); if (lahe) aken(P, x * 3.5 + i * c, 14.6, z * 3.5 - i * s, a, .9, 3); }
      if (lahe) aken(P, x * 3.5, 10, z * 3.5, a, 1.3, 2.6);
      for (let k = 0; k < 12; k++) { const u = k / 12 * PI * 2, v = (k + 1) / 12 * PI * 2; P.kolm(VA, p(0, 17.6, 3.56), p(Math.cos(u), 17.6 + Math.sin(u), 3.56), p(Math.cos(v), 17.6 + Math.sin(v), 3.56)); }
      P.nel(KL, p(-.05, 17.6, 3.59), p(.05, 17.6, 3.59), p(.05, 18.4, 3.59), p(-.05, 18.4, 3.59)); P.nel(KL, p(0, 17.55, 3.59), p(.55, 17.55, 3.59), p(.55, 17.65, 3.59), p(0, 17.65, 3.59));
      P.nel(KL, p(-.7, 24.8, 2.08), p(.7, 24.8, 2.08), p(.7, 26.4, 2.08), p(-.7, 26.4, 2.08));
    }
  };

  Koht({
    id: 'sillamae_raekoda', nimi: 'Sillamäe linnavalitsus', x: OX, z: OZ, a: A, r: 30, kaugus: 800, etak: [474151], takso: [171616, -2212, 2.746],
    valis(K) {
      const P = Pliiats(K), gy = (x, z) => World.ground(...K.linna(x, z)) - K.g.position.y, lo = Math.min(0, ...L.map(p => gy(...p)), gy(0, 4)) - .6, y0 = Math.max(gy(0, 3.8), gy(0, 5), gy(-2, 4), gy(2, 4), 0);
      kere(K, P, lo, 1);
      K.takista(-3.5, lo, -3.5, 3.5, 24, 3.5);
      P.kast(VA, -1.7, lo, 3.45, 1.7, y0 + 3.9, 3.58); P.kast(TU, -1.2, y0, 3.55, 1.2, y0 + 3.2, 3.64); P.kast(VA, -.03, y0, 3.64, .03, y0 + 3.2, 3.67); for (const s of [-.25, .25]) P.kast(KU, s - .05, y0 + 1.1, 3.64, s + .05, y0 + 1.6, 3.7);
      P.kast(KI, -2.2, lo, 3.5, 2.2, y0 + .12, 4.6); K.pind(-2.2, 3.5, 2.2, 4.6, y0 + .12);
      for (const s of [-1, 1]) { P.toru(0x2e3430, s * 2.3, y0, 4.2, .07, .05, 2.6, 6); P.toru(K.mat(0xfff0c0, { emissive: 0x6a5a30 }), s * 2.3, y0 + 2.6, 4.2, .12, .24, .3, 8); P.toru(0x2e3430, s * 2.3, y0 + 2.9, 4.2, .26, 0, .18, 8); K.ring(s * 2.3, 4.2, .12, lo, y0 + 3); }
      const s = K.silt('LINNAVALITSUS', 3.2, .5, { bg: '#efe8d8', fg: '#6a2a1c' }); s.position.set(0, y0 + 4.4, 3.6);
      P.lopp();
      K.uks(0, 3.7, 0, { to: 'saal', label: 'Astu linnavalitsusse', w: 2.2, y: y0 });
      const kell = K.inimene({ x: -4.2, z: 5.2, y: gy(-4.2, 5.2), a: .5, nimi: 'taat Gennadi', pose: 'seisab', jutt: ['kirik v. ei, ametnikud', 'torn on, palvet pole', 'seda kella vaatan pensionist saati', 'vanasti ehitati kõrgeks'], look: { top: 0x4a4438, hair: 0xd0d0d0, age: 74 } });
      K.tegu({ id: 'kell', x: 3.5, z: 7, y: gy(3.5, 7), r: 2.2, label: 'Vaata tornikella', fn: () => { const g = K.G, n = K.o.kell = (K.o.kell || 0) + 1; heli(K, 'kell'); g.say(g.P, K.pick(['kell on. jah', 'juba nii hilja v', 'õlle aeg']), 2.4); if (n == 1) { g.add(60, 'vaatasid torni kella'); hiljem(K, 2.4, () => g.say(kell, 'see käib õigesti, mina mitte', 2.4)); } } });
    },
    kauge(K) { World.ground(OX, OZ); const P = Pliiats(K); kere({}, P, -2, 0); P.lopp(); },
    sees: {
      saal: { h: 4.6, valgus: { taevas: 0xfff4e0, maa: 0x7a6650 }, tee(K) {
        const P = Pliiats(K), o = K.o, G = () => K.G, SN = K.mat(0xd8dcc4);
        K.pind(-6, -6, 6, 3.3, 0);
        for (let i = 0; i < 12; i++) for (let j = 0; j < 9; j++) { const x = -6 + i, z = -6 + j; P.nel((i + j) % 2 ? 0xa87a4a : 0x946a3e, [x, 0, z + 1.3], [x + 1, 0, z + 1.3], [x + 1, 0, z], [x, 0, z]); }
        K.box(-6.3, 0, -6.3, -6, 4.6, 3.6, SN); K.box(6, 0, -6.3, 6.3, 4.6, 3.6, SN); K.box(-6, 0, 3.3, 6, 4.6, 3.6, SN); K.box(-6, 0, -6.3, 6, 4.6, -6, SN);
        P.nel(0xf0ece0, [-6, 4.6, -6], [6, 4.6, -6], [6, 4.6, 3.3], [-6, 4.6, 3.3]);
        for (const s of [-1, 1]) for (const z of [-3.6, -.4]) aken(P, s * 5.98, 1.2, z, -s * H2, 1.3, 2.4);
        P.kast(TU, -1.2, 0, 3.22, 1.2, 3, 3.3);
        for (const s of [-1, 1]) { P.toru(0xf2ecdc, s * 3, 0, -1.6, .24, .2, 4.6, 10); K.ring(s * 3, -1.6, .24, 0, 4.6); }
        P.kast(TU, -2.2, 0, -4.2, 2.2, 1.05, -3.6); P.kast(0x8a6a44, -2.3, 1.05, -4.3, 2.3, 1.12, -3.5); K.takista(-2.3, 0, -4.3, 2.3, 1.15, -3.5);
        P.kast(0xc83a32, .9, 1.12, -3.95, 1.1, 1.18, -3.75); P.toru(TU, 1, 1.18, -3.85, .03, .05, .14, 6);
        for (let i = 0; i < 6; i++) P.kast(i % 2 ? 0xf4f0e4 : 0xd8c890, -1.8, 1.12 + i * .05, -4.1, -1.3, 1.16 + i * .05, -3.7);
        K.asi('raamaturiiul', -3.4, -5.7, 0); K.asi('raamaturiiul', 3.4, -5.7, 0); K.asi('lill', -5.4, -5.4, 0);
        const vapp = K.silt('SILLAMÄE\nAMETLIK KORD', 2.6, 1, { bg: '#2a4a6a', fg: '#f4e6b0' }); vapp.position.set(0, 3, -5.96);
        const inga = K.inimene({ x: 0, z: -4.9, a: 0, nimi: 'ametnik Irina', pose: 'seisab', jutt: ['avaldus kahes eksemplaris', 'lõuna on alati praegu', 'tempel on, muud pole vaja', 'linnapea on nõupidamisel. alati'], look: { top: 0x3a4a6a, hair: 0x5a3a22, glasses: 1, age: 44, female: 1 } });
        P.kast(0x8a8f96, -4.9, 0, .6, -4.3, 1.3, 1.1); P.kast(0x2a2a2e, -4.8, 1.3, .65, -4.4, 1.55, 1.05); K.takista(-4.9, 0, .6, -4.3, 1.6, 1.1);
        const tabloo = K.silt('TEENINDAME 3', 1.8, .4, { bg: '#141418', fg: '#ff7040', helk: .9 }); tabloo.position.set(0, 3.9, -5.96);
        K.tegu({ id: 'jrk', x: -3.8, z: .85, r: 1.2, label: 'Võta järjekorranumber', fn: () => { const g = G(); o.nr = 4817 + (o.n = (o.n || 0) + 1); g.toast('sinu number: ' + o.nr); g.say(g.P, o.n == 1 ? 'ees on neli tuhat inimest' : 'ma võtsin veel ühe', 2.4); if (o.n == 1) g.add(50, 'võtsid järjekorranumbri'); } });
        K.tegu({ id: 'tempel', x: 1, z: -2.9, r: 1.3, label: 'Löö tempel', fn: () => { const g = G(); heli(K, 'haamer'); g.toast('TEMMPS!', 'huge'); g.say(inga, o.tempel ? 'see oli juba tembeldatud' : 'nüüd oled ametlik', 2.4); if (!o.tempel) { o.tempel = 1; g.add(120, 'lõid ametliku templi'); } } });
        P.kast(TU, 3, 0, -.2, 5.2, .85, 1.6); P.kast(0x7a9a6a, 3.05, .85, -.15, 5.15, .9, 1.55); for (let i = 0; i < 12; i++) { const x = 3.2 + (i % 4) * .5, z = .05 + (i / 4 | 0) * .55; P.kast(SE, x, .9, z, x + .3, 1.02 + (i % 3) * .04, z + .18); P.kast(KA, x, 1.02 + (i % 3) * .04, z, x + .3, 1.07 + (i % 3) * .04, z + .18); } P.kast(SE, 4.6, .9, .6, 4.72, 1.3, .72); P.toru(RO, 4.66, 1.3, .66, .08, 0, .25, 6); P.kast(0x5a8ab0, 3.05, .9, -.15, 5.15, .91, .02); K.takista(3, 0, -.2, 5.2, 1.1, 1.6);
        K.tegu({ id: 'makett', x: 2.4, z: .7, r: 1.2, label: 'Uuri maketti', fn: () => { const g = G(); g.say(g.P, K.pick(['siin ma olen. punkt', 'trepp viib merre', 'torn on suurem kui kirik']), 2.4); if (!o.makett) { o.makett = 1; g.add(40, 'uurisid linna maketti'); } } });
        for (const z of [.3, 1.4, 2.5]) K.asi('tool', -5.6, z - .6, H2);
        K.iste(-5.6, .8, H2, { h: .45 });
        K.inimene({ x: -5.5, z: -2.4, a: H2, nimi: 'ootaja Pjotr', pose: 'seisab', jutt: ['number neli tuhat kaheksasada', 'tulin eelmisel teisipäeval', 'hoia mu koht, lähen suitsule'], look: { top: 0x5a5a3a, hair: 0x7a6a5a, age: 58 } });
        P.lopp(); K.valgus(0, 4.1, -2, 0xfff0d0, 9, 14);
        K.uks(0, 3.15, PI, { to: null, label: 'Mine välja', w: 2 });
      } }
    }, tapp: []
  });
}
