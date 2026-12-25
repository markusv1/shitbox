// Sutlema mõis: the weathered late-baroque manor house with a high hipped roof and a shut door, and down the park the white gate tower with its red cupola. Frame: the middle of the house, +z the front, towards the tower.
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
  const KO = 0xc9b48c, VA = 0xe6e0d0, KA = 0x7a4234, HA = 0x8a8578, TU = 0x46321f, LA = 0x7a6244, PU = 0x8a6a46;
  const TX = -.7, TZ = 142.6;
  function torn(P, y) {
    P.toru(HA, TX, y - 1, TZ, 4.7, 4.7, 1.5, 8); P.toru(VA, TX, y, TZ, 4.4, 4.2, 8, 8); P.toru(HA, TX, y + 8, TZ, 4.8, 4.8, .5, 8);
    P.toru(KA, TX, y + 8.5, TZ, 4.6, 2.2, 2.4, 8); P.toru(VA, TX, y + 10.9, TZ, 1.6, 1.6, 2, 8); P.toru(KA, TX, y + 12.9, TZ, 2, 1.5, 1, 8); P.toru(KA, TX, y + 13.9, TZ, 1.5, 0, 1.6, 8); P.toru(0x2c2c30, TX, y + 15.2, TZ, .08, .08, 1.6, 5);
  }
  function valis(K) {
    const P = Pliiats(K), G = () => K.G, o = K.o, maa = maapind(K);
    P.kast(KO, -18.4, -1.5, -8.8, 18.4, 6.8, 8.8, 1); P.kast(HA, -18.5, -2.5, -8.9, 18.5, .6, 8.9); P.kast(VA, -18.6, 6.5, -9, 18.6, 6.85, 9);
    P.kelp(KA, -18.4, -8.8, 18.4, 8.8, 6.85, 6.3, .5);
    // the middle gable, patches of fallen plaster
    P.viil(KA, KO, -4, 6, 4, 9.2, 6.85, 2.8, 'z', .3); P.aken(0, 7.5, 9.2, 0, .9, .7, VA);
    for (const [x, y, w, h] of [[-16.5, 1, 2.4, 1.3], [-6, 4.6, 1.6, 1.5], [7.2, .7, 3, 1], [14.4, 4.8, 2.2, 1.2]]) P.kast(0xa8745a, x, y, 8.8, x + w, y + h, 8.83);
    for (const x of [-15, -11.4, -7.8, -3.6, 3.6, 7.8, 11.4, 15]) for (const y of [1.2, 4.1]) { const laud = (x * 3 + y | 0) % 5 == 0; P.aken(x, y, 8.8, 0, 1.2, 1.9, VA, laud ? LA : 0x2a3438); if (laud) for (const d of [.3, 1]) P.kast(0x5a4830, x - .7, y + d, 8.87, x + .7, y + d + .25, 8.92); P.aken(x, y, -8.8, PI, 1.2, 1.9, VA, 0x2a3438); }
    for (const [x, a] of [[18.4, H2], [-18.4, -H2]]) for (const z of [-4.5, 0, 4.5]) for (const y of [1.2, 4.1]) P.aken(x, y, z, a, 1.1, 1.9, VA, 0x2a3438);
    for (const x of [-9, 0, 9]) P.kast(0x8a5a48, x - .55, 9.5, -.6, x + .55, 14.6, .6);
    P.kast(VA, -1.2, .3, 8.8, 1.2, 3.5, 8.88); P.kast(TU, -.9, .3, 8.88, .9, 3.2, 8.94); P.kast(0x2a1a10, -.02, .3, 8.94, .02, 3.2, 8.96);
    P.kast(HA, -1.8, -1.5, 8.8, 1.8, .3, 10.2); P.kast(HA, -2.1, -1.5, 8.8, 2.1, .05, 10.7); K.pind(-2.1, 8.8, 2.1, 10.7, .05); K.pind(-1.8, 8.8, 1.8, 10.2, .3);
    // the gate tower at the end of the old drive
    const y = maa(TX, TZ); torn(P, y); K.ring(TX, TZ, 4.4, y - 2, y + 8);
    P.kast(TU, TX - .8, y - .2, TZ - 4.4, TX + .8, y + 2.6, TZ - 4.15); P.kast(HA, TX - 1, y + 2.6, TZ - 4.5, TX + 1, y + 2.9, TZ - 4.15);
    for (const a of [0, H2, PI, -H2]) { const r = a == PI ? 4.22 : 4.12; P.aken(TX + Math.sin(a) * r, y + 4.6, TZ + Math.cos(a) * r, a, .9, 1.4, HA, 0x2a3438, 1); }
    // park: old trees along the drive, a bench, the board
    for (const [x, z, r] of [[-24, 14, 3.2], [23, 16, 3], [-9, 40, 2.8], [8, 46, 3.2], [-10, 60, 2.6], [9, 66, 2.4], [-11, 112, 3], [10, 118, 2.8], [-27, -10, 3], [26, -12, 2.6], [-14, 150, 2.6], [13, 148, 3]]) puu(K, P, x, z, r, maa(x, z));
    { const j = maa(5, 18); P.kast(PU, 4, j + .4, 17.6, 6, j + .48, 18.1); P.kast(PU, 4, j + .55, 17.55, 6, j + .95, 17.63); for (const x of [4.1, 5.8]) P.kast(TU, x, j, 17.65, x + .1, j + .4, 18.05); K.takista(4, j, 17.55, 6, j + .45, 18.1); K.iste(5, 17.85, 0, { h: .48, y: j }); }
    { const j = maa(-5, 16), s = K.silt('SUTLEMA MÕIS\nuks on kinni', 2.2, .9, { bg: '#e8e0c8', fg: '#3a2414' }); s.position.set(-5, j + 1.3, 16); for (const x of [-6, -4.1]) P.kast(TU, x, j, 15.9, x + .1, j + 1.8, 15.97); }
    P.lopp();
    const naaber = K.inimene({ x: 3.5, z: 12.5, y: maa(3.5, 12.5), a: -.3, nimi: 'külamees Aivo', jutt: ['maja ootab paremaid aegu', 'võtit mul ei ole', 'torn sai uue katuse, talgutega', 'pargis käi, aga vaikselt'], look: { top: 0x6a4a32, hair: 0x6a5a4a, age: 51 } });
    K.tegu({ id: 'uks', x: 0, z: 9.7, y: .3, r: 1.4, label: 'Koputa uksele', fn: () => { const g = G(), n = o.uks = (o.uks || 0) + 1; heli(K, 'kolks'); g.say(g.P, ['kop kop', 'kaja vastab', 'keegi ütles seest mjäu', 'uks ei anna järele'][(n - 1) % 4], 2.2); if (n == 3) g.hiljem?.(2.3, () => g.say(naaber, 'see on kass, ära erutu', 2.4)); punkt(K, 'koputus', 30, 'koputasid Sutlema uksele'); } });
    jutt(K, 'silt', -5, 17.2, 'Loe silti', ['hilisbarokk, seitsmeteist... või midagi', 'kahest väravatornist jäi üks', 'teise asemele tuli viinavabrik'], () => punkt(K, 'silt', 20, 'lugesid mõisa lugu'), 1.4, maa(-5, 17.2));
    jutt(K, 'torn', TX, TZ - 5.6, 'Katsu torni ust', ['lukus', 'sees kuduvad ämblikud', 'üleval on tuvid'], () => punkt(K, 'torn', 80, 'leidsid väravatorni'), 1.6, y);
    jutt(K, 'karju', TX + 4, TZ - 5, 'Hõika torni poole', ['HEI', 'HEI... hei... ei', 'tuvi lendas minema'], () => heli(K, 'sammud'), 1.4, maa(TX + 4, TZ - 5));
  }
  Koht({ id: 'sutlema_mois', nimi: 'Sutlema mõis', x: -5050.1, z: 28269.2, a: .26, r: 160, kaugus: 500, etak: [32713, 525845], takso: [-5042.4, 28341.2, .45],
    valis, kauge(K) { const P = Pliiats(K); P.kast(KO, -18.4, 0, -8.8, 18.4, 6.8, 8.8); P.kelp(KA, -18.4, -8.8, 18.4, 8.8, 6.85, 6.3); torn(P, 0); P.lopp(); }, tapp: [] });
}
