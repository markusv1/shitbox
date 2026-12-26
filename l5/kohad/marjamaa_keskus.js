// Märjamaa keskus: the alev square with its fountain and benches, a flower stall, the signpost and the department store with a bread shop inside (the house itself stays). Frame: the shop door, +z out to the square.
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
  const PU = 0xa8743a, TU = 0x2c3238;
  function valis(K) {
    const P = Pliiats(K), G = () => K.G, o = K.o, maa = maapind(K), F = [-9.8, 37.7];
    P.kast(0x8a2a22, -1.4, 2.6, 0, 1.4, 2.75, 1.1); P.kast(TU, -.7, 0, .02, .7, 2.35, .08); P.kast(0x9cc0cc, -.6, .1, .08, .6, 2.25, .1); P.kast(TU, -.03, 0, .1, .03, 2.35, .12);
    // the square: benches and flower tubs round the fountain
    for (const [dx, dz, a] of [[0, 5, PI], [0, -5, 0], [5, 0, -H2], [-5, 0, H2]]) { const x = F[0] + dx, z = F[1] + dz, j = maa(x, z), c = Math.abs(Math.cos(a)) > .5, w = c ? 1 : .28, d = c ? .28 : 1; P.kast(PU, x - w, j + .4, z - d, x + w, j + .48, z + d); P.kast(TU, x - w * .8, j, z - d * .8, x + w * .8, j + .4, z + d * .8); K.takista(x - w, j, z - d, x + w, j + .45, z + d); K.iste(x, z, a, { h: .48, y: j }); }
    for (const [dx, dz] of [[3.6, 3.6], [-3.6, 3.6], [3.6, -3.6], [-3.6, -3.6]]) { const x = F[0] + dx, z = F[1] + dz, j = maa(x, z); P.toru(0x8a877c, x, j - .1, z, .4, .5, .55, 8); for (let i = 0; i < 6; i++) P.toru([0xd8485a, 0xe8b030, 0xb060c0][i % 3], x + Math.sin(i) * .25, j + .45, z + Math.cos(i) * .25, .12, 0, .3, 5); K.ring(x, z, .5, j, j + .9); }
    // the flower stall by the shop and the signpost
    { const x = 8, z = 9, j = maa(x, z); P.kast(PU, x - 1.3, j, z - .5, x + 1.3, j + .9, z + .4, 1); for (const s of [-1.25, 1.17]) P.kast(TU, x + s, j + .9, z - .45, x + s + .08, j + 2.3, z - .37); P.kast(0x3a7a4a, x - 1.5, j + 2.3, z - .8, x + 1.5, j + 2.45, z + .7);
      for (let i = 0; i < 9; i++) { const u = x - 1.1 + i * .27; P.toru(0x6a8a9a, u, j + .9, z, .09, .11, .2, 6); P.toru([0xd8485a, 0xf0e8e0, 0xe8b030][i % 3], u, j + 1.15, z, .11, 0, .2, 6); } }
    { const x = -7, z = 14, j = maa(x, z); P.kast(TU, x - .06, j, z - .06, x + .06, j + 3, z + .06); K.ring(x, z, .12, j, j + 3); const s = K.silt('← PÄRNU 71\nTALLINN 64 →', 1.8, .8, { bg: '#2a62b0', fg: '#fff' }); s.position.set(x, j + 2.6, z + .09); }
    P.lopp();
    K.uks(0, 0, 0, { to: 'sees', label: 'Astu poodi', w: 1.3 });
    const lill = K.inimene({ x: 8, z: 8, y: maa(8, 8), a: 0, nimi: 'lillemüüja Ene', jutt: ['tulbid on eilsed, hind ka', 'kellele viid, ah', 'turg on väike, jutt on suur'], look: { top: 0x3a6a4a, hair: 0x8a3a20, age: 52, female: 1 } });
    K.inimene({ x: F[0] + 2, z: F[1] + 6, y: maa(F[0] + 2, F[1] + 6), a: PI, nimi: 'onu Heino', jutt: ['purskkaev teeb oma tööd', 'Pärnu buss läks just', 'vanasti oli saial rohkem moosi', 'alevis teatakse kõike enne sind'], look: { top: 0x5a5a62, hair: 0xc8c8c8, age: 74 } });
    K.tegu({ id: 'lilled', x: 8, z: 10.2, y: maa(8, 10.2), r: 1.3, label: 'Osta lill, 2 €', fn: () => { const g = G(); if (!g.maksa?.(2)) return g.say(lill, 'ilu maksab', 2); heli(K, 'klirin'); g.say(g.P, K.pick(['emale viin', 'nina on õietolmu täis', 'Kakule, las ehmub']), 2.4); punkt(K, 'lill', 40, 'ostsid lille'); } });
    K.tegu({ id: 'kaev', x: F[0], z: F[1] + 3, y: maa(F[0], F[1] + 3), r: 1.6, label: 'Viska münt purskkaevu', fn: () => { const g = G(); if (!g.maksa?.(1)) return g.say(g.P, 'münti pole', 2); heli(K, 'klirin'); g.say(g.P, K.pick(['soovisin saia', 'soovisin bussi', 'soov läks põhja']), 2.4); punkt(K, 'munt', 30, 'viskasid mündi soovi peale'); } });
  }
  function tee(K) {
    const P = Pliiats(K), G = () => K.G, o = K.o, SE = K.mat(0xe8e0c8, { emissive: 0x242018 }), H = 3.2;
    K.pind(-4.3, -10, 4.3, 0, 0);
    P.kast(0xb8b0a0, -4.5, -.2, -10.2, 4.5, 0, .1); P.kast(0xf4f0e8, -4.5, H, -10.2, 4.5, H + .1, .1);
    for (const [x0, z0, x1, z1] of [[-4.4, -10.1, 4.4, -10.1], [-4.4, 0, 4.4, 0], [-4.4, -10.1, -4.4, 0], [4.4, -10.1, 4.4, 0]]) K.sein(x0, z0, x1, z1, { h: H, t: .2, m: SE });
    P.kast(TU, -.7, 0, -.16, .7, 2.35, -.11); K.uks(0, -.15, PI, { to: null, label: 'Mine õue', w: 1.3 });
    // bread shelves on the back wall and the counter
    for (let y = .9; y < 2.4; y += .5) { P.kast(PU, -3.8, y, -10, 1, y + .05, -9.55); for (let x = -3.55; x < .9; x += .55) P.toru([0xb87428, 0x8a5424, 0xd8a050][(x * 9 + y * 7 & 255) % 3], x, y + .05, -9.75, .2, .12, .18, 7); }
    P.kast(PU, -3.6, 0, -8.2, .6, .95, -7.6, 1); P.kast(0xf0ece0, -3.7, .95, -8.25, .7, 1, -7.55); for (let i = 0; i < 5; i++) P.toru(0xd8a050, -3.1 + i * .6, 1, -7.85, .17, .09, .13, 7);
    P.kast(TU, .1, 1, -8, .45, 1.35, -7.75);
    // a shelf of jars in the middle, the cold shelf, the trolley
    P.kast(TU, 2.2, 0, -6.6, 2.9, .15, -3, 1); for (let y = .5; y < 1.8; y += .55) { P.kast(PU, 2.2, y, -6.6, 2.9, y + .05, -3); for (let z = -6.3; z < -3.1; z += .4) P.toru([0xc8402e, 0x5a8a3a, 0xe8b030, 0x3a5a9a][(z * 11 + y * 5 & 255) % 4], 2.55, y + .05, z, .13, .13, .27, 7); } K.takista(2.2, 0, -6.6, 2.9, 1.8, -3);
    P.kast(0xdfe8ea, -4.3, 0, -6, -3.6, 2, -2.4, 1); for (let y = .5; y < 1.9; y += .45) for (let z = -5.7; z < -2.5; z += .45) P.kast([0xf4f4f0, 0x4a8ac0, 0xe8a0a0][(z * 7 + y * 13 & 255) % 3], -3.61, y, z, -3.55, y + .3, z + .25);
    P.lopp(); K.valgus(0, 2.8, -5, 0xfff4e0, 9, 11);
    const muuja = K.inimene({ x: -1.5, z: -8.9, a: 0, nimi: 'müüja Sirje', jutt: ['saiad on soojad, veel', 'kaarti võtan, võlga ei võta', 'kotti tahad v', 'kohukesed said otsa'], look: { top: 0xd8485a, hair: 0x5a3a20, age: 41, female: 1 } });
    K.inimene({ x: 1, z: -4.6, a: H2, nimi: 'memm Virve', jutt: ['see hernepurk on kallis', 'eile oli kümme senti odavam', 'mine ette, mul on aega'], look: { top: 0x6a5a8a, hair: 0xe8e8e8, age: 79, female: 1 } });
    for (const [id, x, label, hind, ut, t] of [['sai', -2.9, 'Osta sai, 1 €', 1, ['koorik krõmpsub', 'pool on juba läinud'], 'ostsid saia'], ['pirukas', -1.3, 'Osta pirukas, 2 €', 2, ['kapsas. ehtne', 'soe veel'], 'sõid poepiruka'], ['kohuke', .2, 'Osta kohuke, 1 €', 1, ['viimane oli veel alles', 'šokolaad on habemes'], 'leidsid viimase kohukese']]) K.tegu({ id, x, z: -6.9, r: .9, label, fn: () => { const g = G(); if (!g.maksa?.(hind)) return g.say(muuja, 'raha enne', 2); g.fx?.('gulp'); g.say(g.P, K.pick(ut), 2.4); punkt(K, id, 40, t); } });
    jutt(K, 'purk', 1.5, -3.4, 'Vaata purke', ['herned, herned, herned', 'moos on vanaema oma moodi', 'ära puutu alumist'], null, 1);
    jutt(K, 'kylm', -2.8, -4.2, 'Ava külmlett', ['kefiir vahib vastu', 'külm käis üle näo', 'uks kinni, raha lendab'], () => heli(K, 'kolks'), 1);
  }
  Koht({ id: 'marjamaa_keskus', nimi: 'Märjamaa keskus', x: -17244.1, z: 58410.6, a: -.855, r: 50, kaugus: 250, jata: true, etak: [124503], takso: [-17255.7, 58416.2, .72], valis, sees: { sees: { h: 3.2, tee } }, tapp: [] });
}
