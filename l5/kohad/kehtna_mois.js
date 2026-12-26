// Kehtna mõis: the long two-storey manor house, pale yellow with white trim, a pediment over the middle and a red hipped roof; private today, so outside only, with the park around it. Frame: the middle of the house, +z the front (west).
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
  const KO = 0xdfc78a, VA = 0xf0ece0, KA = 0x8a4032, HA = 0x8f8c80, TU = 0x4a2e1e, PU = 0x8a6a46;
  function valis(K) {
    const P = Pliiats(K), G = () => K.G, o = K.o, maa = maapind(K);
    const plokk = (x0, z0, x1, z1, h) => { P.kast(KO, x0, -1, z0, x1, h, z1, 1); P.kast(HA, x0 - .08, -1.8, z0 - .08, x1 + .08, .8, z1 + .08); for (const y of [4.7, h - .35]) P.kast(VA, x0 - .15, y, z0 - .15, x1 + .15, y + .35, z1 + .15); };
    plokk(-20.5, -8, 21.6, 8.8, 9.6); P.kelp(KA, -20.5, -8, 21.6, 8.8, 9.6, 4.9, .5);
    plokk(-3.5, -12.5, 4.5, -8, 9.6); P.viil(KA, VA, -3.5, -12.5, 4.5, -7.5, 9.6, 2.8, 'z', .3);
    // the middle: white pilasters and the pediment with a round window
    P.kast(KO, -5.5, .8, 8.8, 6.5, 9.6, 9.4); K.takista(-5.5, -1, 8.8, 6.5, 9.6, 9.4); P.kast(VA, -5.7, 9.3, 8.6, 6.7, 9.65, 9.6); P.viil(KA, VA, -5.5, 5, 6.5, 9.4, 9.6, 3.4, 'z', .35);
    for (const x of [-5.3, -2.6, 3.3, 6]) P.kast(VA, x - .2, .8, 9.4, x + .2, 9.3, 9.55);
    P.toru(VA, .5, 10.4, 9.36, .7, .7, .06, 10); P.kast(0x2c3c48, .1, 10.6, 9.4, .9, 11.3, 9.45);
    for (const x of [-18.4, -15.3, -12.2, -9.1, 10.1, 13.2, 16.3, 19.4]) for (const y of [1.5, 5.8]) { P.aken(x, y, 8.8, 0, 1.2, 2.3, VA); P.aken(x, y, -8, PI, 1.2, 2.3, VA); }
    for (const x of [-3.9, 4.9]) for (const y of [1.5, 5.8]) P.aken(x, y, 9.4, 0, 1.2, 2.3, VA); for (const x of [-1.3, 2.3]) P.aken(x, 5.8, 9.4, 0, 1.2, 2.3, VA, 0x2c3c48, 1); P.aken(.5, 5.8, 9.4, 0, 1.4, 2.5, VA, 0x2c3c48, 1);
    for (const [x, a] of [[21.6, H2], [-20.5, -H2]]) for (const z of [-4.5, 0, 4.5]) for (const y of [1.5, 5.8]) P.aken(x, y, z, a, 1.2, 2.3, VA);
    for (const x of [-13, -6, 8, 14]) P.kast(0x8a5a48, x - .5, 12, -.6, x + .5, 15, .6);
    // the front steps and the door
    for (let i = 0; i < 3; i++) P.kast(HA, -1.6 - i * .35, -1, 9.4, 2.6 + i * .35, .6 - i * .25, 10.2 + i * .45);
    P.kast(VA, -.8, .6, 9.4, 1.8, 4, 9.48); P.kast(TU, -.55, .6, 9.48, 1.55, 3.6, 9.54); P.kast(0x2a1a10, .48, .6, 9.54, .52, 3.6, 9.56);
    for (const [x0, z0, x1, z1, y] of [[-2.3, 9.4, 3.3, 11.1, .1], [-1.95, 9.4, 2.95, 10.65, .35], [-1.6, 9.4, 2.6, 10.2, .6]]) K.pind(x0, z0, x1, z1, y);
    // the round lawn, the gravel drive, park trees, gate posts, a bench
    for (let i = 0; i < 20; i++) { const a = i / 20 * PI * 2, x = .5 + Math.sin(a) * 6, z = 21 + Math.cos(a) * 6; P.toru(0x5a7a34, x, maa(x, z) - .1, z, .45, .25, .5, 6); }
    { const j = maa(.5, 21); P.toru(HA, .5, j - .2, 21, .7, .6, .9, 8); P.toru(HA, .5, j + .7, 21, .25, .55, .55, 8); for (let i = 0; i < 6; i++) P.toru(0xd8485a, .5 + Math.sin(i) * .35, j + 1.2, 21 + Math.cos(i) * .35, .13, 0, .3, 5); K.ring(.5, 21, .8, j, j + 1.3); }
    for (const [x, z, r] of [[-27, 14, 3.2], [-25, 28, 2.8], [28, 14, 3], [27, 30, 3.4], [-30, -4, 3], [30, -6, 2.6], [-18, 36, 2.5], [20, 38, 2.6], [-22, -18, 2.8], [22, -18, 2.6]]) puu(K, P, x, z, r, maa(x, z));
    for (const x of [-4, 5]) { const j = maa(x, 34); P.kast(VA, x - .45, j - .4, 33.6, x + .45, j + 2.2, 34.4, 1); P.toru(KA, x, j + 2.2, 34, .7, 0, .7, 4); }
    { const x = 9, z = 22, j = maa(x, z); P.kast(PU, x - .3, j + .4, z - 1, x + .2, j + .48, z + 1); P.kast(PU, x + .2, j + .55, z - 1, x + .28, j + .95, z + 1); for (const d of [-.9, .8]) P.kast(TU, x - .25, j, z + d, x + .15, j + .4, z + d + .1); K.takista(x - .3, j, z - 1, x + .28, j + .45, z + 1); K.iste(x - .05, z, -H2, { h: .48, y: j }); }
    { const j = maa(6.5, 30), s = K.silt('KEHTNA MÕIS\neravaldus', 2.2, .9, { bg: '#f0ece0', fg: '#3a2414' }); s.position.set(7, j + 1.3, 30); for (const x of [6, 7.9]) P.kast(TU, x, j, 29.9, x + .1, j + 1.8, 29.97); }
    P.lopp();
    const aednik = K.inimene({ x: -4.5, z: 17, y: maa(-4.5, 17), a: .4, nimi: 'aednik Kalju', jutt: ['maja on eraomanduses', 'siin oli kaua põllukool', 'muru peale võib, lille peale mitte', 'mõis põles ja ehitati uuesti'], look: { top: 0x4a5a3a, hair: 0x9a9a9a, age: 63 } });
    K.tegu({ id: 'uks', x: .5, z: 10, y: .6, r: 1.4, label: 'Koputa uksele', fn: () => { const g = G(), n = o.uks = (o.uks || 0) + 1; heli(K, 'kolks'); g.say(g.P, ['kop kop', 'keegi ei tee lahti', 'kardin liigutas'][(n - 1) % 3], 2.2); if (n % 3 == 0) g.hiljem?.(2.3, () => g.say(aednik, 'jäta inimesed rahule', 2.4)); punkt(K, 'koputus', 20, 'koputasid mõisa uksele'); } });
    jutt(K, 'silt', 7, 31.2, 'Loe silti', ['mõis aastast 1790 umbes', 'vanasti õpiti siin põllutööd', 'praegu eravaldus'], () => punkt(K, 'silt', 20, 'uurisid mõisa lugu'), 1.4, maa(7, 31.2));
    jutt(K, 'lill', .5, 22.5, 'Nuusuta lilli', ['lõhnab nagu rikkus', 'mesilane oli ees', 'aevastasin'], () => punkt(K, 'lill', 20, 'nuusutasid mõisa lilli'), 1.4, maa(.5, 22.5));
  }
  Koht({ id: 'kehtna_mois', nimi: 'Kehtna mõis', x: 8308, z: 56153, a: -1.398, r: 40, kaugus: 400, etak: [133126], takso: [8282.6, 56157.1, .16],
    valis, kauge(K) { const P = Pliiats(K); P.kast(KO, -20.5, 0, -8, 21.6, 9.6, 8.8); P.kelp(KA, -20.5, -8, 21.6, 8.8, 9.6, 4.9); P.lopp(); }, tapp: [] });
}
