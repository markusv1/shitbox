// Kuimetsa karst: a bit of spruce wood with limestone ledges, cave mouths, the Iida cave, a natural bridge of stone, sinkholes, a cold spring and the trail boards. Frame: the middle of the karst, x east, +z south.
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
  const KI = 0xa8a48e, K2 = 0x8e8a76, MU = 0x14110e, SA = 0x5a7a3a, TU = 0x4a3a28, PU = 0x8a6a46;
  function valis(K) {
    const P = Pliiats(K), G = () => K.G, o = K.o, maa = maapind(K);
    // layered limestone: stacked uneven slabs
    const kalju = (x, z, w, d, n, s) => { const j = maa(x, z); for (let i = 0; i < n; i++) { const u = w * (1 - i * .09), v = d * (1 - i * .12), dx = Math.sin(i * 2.3 + s) * .25, dz = Math.cos(i * 1.7 + s) * .2; P.kast(i % 2 ? KI : K2, x - u / 2 + dx, j - .3 + i * .42, z - v / 2 + dz, x + u / 2 + dx, j + .12 + i * .42, z + v / 2 + dz); } P.kast(SA, x - w * .25, j + n * .42 - .3, z - d * .2, x + w * .3, j + n * .42 - .12, z + d * .2); K.takista(x - w / 2, j - .3, z - d / 2, x + w / 2, j + n * .42, z + d / 2); return j; };
    // a cave mouth on the south face of a ledge
    const suu = (x, z, w, h) => { const j = maa(x, z); for (let i = 0; i < 6; i++) { const a = i / 6 * PI, b = (i + 1) / 6 * PI; P.kolm(MU, [x, j - .1, z], [x + Math.cos(a) * w / 2, j - .1 + Math.sin(a) * h, z], [x + Math.cos(b) * w / 2, j - .1 + Math.sin(b) * h, z]); } };
    kalju(-12, -6, 9, 4, 5, 1); suu(-12, -3.6, 3.2, 1.3);
    kalju(12, -12, 11, 5, 6, 2); suu(10.5, -9.2, 2.4, 1.1); suu(14.5, -9.2, 1.6, .8);
    kalju(-20, 14, 6, 3.5, 3, 4); suu(-20, 16, 1.8, .7); kalju(22, 8, 5, 4, 4, 5); kalju(-4, -20, 8, 3, 4, 6);
    // the natural bridge: two piers and a slab to walk under
    { const x = 4, z = 4, j = maa(x, z); for (const s of [-1, 1]) { for (let i = 0; i < 5; i++) P.kast(i % 2 ? KI : K2, x + s * 2 - .7 - (i % 2) * .15, j - .3 + i * .55, z - 1.1, x + s * 2 + .7 + (i % 2) * .15, j + .25 + i * .55, z + 1.1); K.takista(x + s * 2 - .75, j - .3, z - 1.1, x + s * 2 + .75, j + 2.45, z + 1.1); } P.kast(KI, x - 2.9, j + 2.45, z - 1.2, x + 2.9, j + 3, z + 1.2); P.kast(SA, x - 2.5, j + 3, z - .9, x + 2.2, j + 3.12, z + .9); }
    // sinkholes: a dark floor inside a ring of stones
    for (const [x, z, r] of [[-7, 12, 2.6], [15, 18, 2], [-17, 3, 1.5]]) { const j = maa(x, z); P.toru(0x4a3e2c, x, j, z, r, r * .95, .04, 10); P.toru(MU, x, j + .02, z, r * .6, r * .55, .05, 10); for (let i = 0; i < 9; i++) { const a = i / 9 * PI * 2; P.toru(i % 2 ? KI : K2, x + Math.sin(a) * r, j - .15, z + Math.cos(a) * r, .45, .2, .45 + (i % 3) * .12, 5); } K.ring(x, z, r + .1, j - 1, j + .7); }
    // the spring and its little brook
    const ax = 10, az = 6; { const j = maa(ax, az); P.toru(0x3a6a7a, ax, j, az, 1.4, 1.4, .06, 10); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; P.toru(K2, ax + Math.sin(a) * 1.55, j - .1, az + Math.cos(a) * 1.55, .35, .15, .35, 5); } for (let i = 1; i < 6; i++) { const x = ax + i * 1.5, z = az + Math.sin(i) * .6, y = maa(x, z); P.kast(0x3a6a7a, x - .9, y - .1, z - .3, x + .7, y + .03, z + .3); } K.ring(ax, az, 1.6, j - 1, j + .5); }
    // spruce and birch
    for (const [x, z, r] of [[-26, -10, 2.2], [-24, -22, 2], [-14, -16, 1.8], [3, -26, 2.2], [20, -22, 2], [27, -8, 2.4], [28, 22, 2], [-27, 24, 2.4], [-12, 26, 1.8], [8, 28, 2], [22, 30, 2.2], [-28, 6, 1.9], [30, 4, 2], [-10, 2, 1.4], [18, -1, 1.5]]) puu(K, P, x, z, r, maa(x, z), r > 1.9 ? 0x2f4a2c : 0x4a6a34);
    // boards, a log to sit on
    const tahvel = (x, z, t) => { const j = maa(x, z); for (const d of [-.8, .7]) P.kast(TU, x + d, j - .2, z - .06, x + d + .1, j + 1.5, z); const s = K.silt(t, 1.9, .8, { bg: '#2f4a30', fg: '#f0f0e0' }); s.position.set(x, j + 1.15, z + .02); };
    tahvel(-3, 21, 'KUIMETSA KARST\nõpperada'); tahvel(-10, -.8, 'IIDA KOOBAS\nvaata pead');
    { const j = maa(1, 17); P.kast(PU, -.3, j + .15, 16.7, 2.3, j + .5, 17.1); K.takista(-.3, j, 16.7, 2.3, j + .5, 17.1); K.iste(1, 16.9, 0, { h: .52, y: j }); }
    P.lopp();
    const hele = K.inimene({ x: -3.5, z: 18, y: maa(-3.5, 18), a: 0, nimi: 'matkajuht Kaja', jutt: ['koopas ära hõika', 'siin jõgi kaob maa alla', 'kevadel on vesi, suvel kivid', 'Iida linn olla siin all'], look: { top: 0xc8742a, hair: 0x6a4a2a, age: 38, female: 1 } });
    const tg = (id, x, z, label, fn, r = 1.5) => K.tegu({ id, x, z, y: maa(x, z), r, label, fn });
    const LEID = ['nahkhiir magab', 'kivi, kivi, veel kivi', 'keegi on siia soki jätnud', 'vesi tilgub kuklasse', 'vana kork. mitte vana', 'silmad pimeduses. konn'];
    for (const [id, x, z, label] of [['iida', -12, -2.6, 'Otsi taskulambiga'], ['suur', 10.5, -8.2, 'Valgusta koopasse'], ['vaike', -20, 17.2, 'Piilu auku']]) tg(id, x, z, label, () => { const g = G(), n = o[id] = (o[id] || 0) + 1; heli(K, 'sammud'); g.say(g.P, LEID[(n + id.length) % LEID.length], 2.6); if (n == 1) g.add(50, 'uurisid karstikoobast'); });
    tg('haal', -7, 15.4, 'Hõika auku', () => { const g = G(); g.say(g.P, 'IIDAAA', 2); g.hiljem?.(1.6, () => g.say(g.P, K.pick(['...daa ...aa', 'keegi vastas: mis', 'vaikus. hea märk v']), 2.4)); punkt(K, 'haal', 30, 'hõikasid karstiauku'); });
    tg('allikas', ax, az + 2.2, 'Joo allikast', () => { const g = G(); g.fx?.('gulp'); if (g.S) g.S.drunk = Math.max(0, (g.S.drunk || 0) - 10); g.say(g.P, K.pick(['jääkülm', 'lubjakivi maitse', 'pea selgeks']), 2.4); punkt(K, 'allikas', 40, 'jõid karstiallikast'); });
    tg('sild', 4, 4, 'Vaata kivisilda', () => { const g = G(); g.say(g.P, K.pick(['vesi ehitas, tasuta', 'kas see peab v', 'üle ei lähe']), 2.4); punkt(K, 'sild', 30, 'käisid looduse silla all'); });
    jutt(K, 'rada', -3, 22.4, 'Loe tahvlit', ['vesi uuristab lubjakivi', 'koopad ja lehtrid', 'kaitseala, ära murra'], null, 1.3, maa(-3, 22.4));
  }
  Koht({ id: 'kuimetsa_x', nimi: 'Kuimetsa karst', x: 24000, z: 40950, a: 0, r: 40, kaugus: 250, takso: [23981.4, 41003, 1.23], valis, tapp: [] });
}
