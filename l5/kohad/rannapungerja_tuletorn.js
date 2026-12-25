// Rannapungerja tuletorn (1934): the round white concrete lighthouse on a dune by the river mouth, wooden deck at its foot, a gallery one climbs to, dark lantern with a slow white flash. Frame: the middle of the tower, +z towards the lake, the door behind (-z) towards the path.
{
  const T = THREE, PI = Math.PI, OX = 140555.6, OZ = 45858.5, A = .65, G0 = 8.9;
  const VA = 0xf4f2ea, HA = 0xb8b4aa, MU = 0x24282c, PU = 0x9a7448, TU = 0x5a3e28, KL = 0x2a3440;
  const Pliiats = K => {
    const B = new Map();
    const kolm = (m, a, b, c) => { const M = typeof m == 'number' ? K.mat(m) : m; let q = B.get(M); if (!q) B.set(M, q = []); q.push(...a, ...b, ...c); };
    const nel = (m, a, b, c, d) => { kolm(m, a, b, c); kolm(m, a, c, d); };
    const kast = (m, x0, y0, z0, x1, y1, z1) => { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); };
    const toru = (m, x, y, z, r0, r1, h, n = 16) => { for (let i = 0; i < n; i++) { const a = i / n * PI * 2, b = (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } };
    return { kolm, nel, kast, toru, lopp() { for (const [m, p] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); K.mesh(g, m); } } };
  };
  const kere = (P, b) => {
    P.toru(HA, 0, b, 0, 2.05, 2.05, .9 - b); P.toru(VA, 0, .9, 0, 1.8, 1.35, G0 - 1.2); P.toru(HA, 0, G0 - .3, 0, 1.5, 2.65, .25); P.toru(HA, 0, G0 - .05, 0, 2.7, 2.7, .05);
    for (let i = 0; i < 20; i++) { const a = i / 20 * PI * 2, c = (i + 1) / 20 * PI * 2, x = Math.sin(a) * 2.6, z = Math.cos(a) * 2.6, X = Math.sin(c) * 2.6, Z = Math.cos(c) * 2.6; P.kast(MU, x - .03, G0, z - .03, x + .03, G0 + 1.05, z + .03); P.nel(MU, [x, G0 + 1, z], [X, G0 + 1, Z], [X, G0 + 1.08, Z], [x, G0 + 1.08, z]); P.nel(MU, [X, G0 + 1, Z], [x, G0 + 1, z], [x, G0 + 1.08, z], [X, G0 + 1.08, Z]); }
    P.toru(VA, 0, G0, 0, 1.12, 1.12, .7, 8);
    for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; P.kast(MU, Math.sin(a) * 1.02 - .04, G0 + .7, Math.cos(a) * 1.02 - .04, Math.sin(a) * 1.02 + .04, G0 + 2.1, Math.cos(a) * 1.02 + .04); }
    P.toru(MU, 0, G0 + 2.1, 0, 1.35, 1.35, .14, 8); P.toru(MU, 0, G0 + 2.24, 0, 1.25, .2, .9, 8); P.toru(MU, 0, G0 + 3.14, 0, .2, .2, .3, 8); P.kast(MU, -.03, G0 + 3.44, -.03, .03, G0 + 4.2, .03);
  };
  const heli = (K, n, v = .7) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, v), hiljem = (K, s, f) => K.G?.hiljem?.(s, f);
  Koht({
    id: 'rannapungerja_tuletorn', nimi: 'Rannapungerja tuletorn', x: OX, z: OZ, a: A, r: 22, kaugus: 900, takso: [140480, 45850, 1.5],
    valis(K) {
      K.tick(() => { const f = World.kohtS.get('rannapungerja_tuletorn')?.f; if (f?.pinnad) f.pinnad = null; });
      const P = Pliiats(K), o = () => K.o, G = () => K.G, gy = (x, z) => World.ground(...K.linna(x, z)) - K.g.position.y;
      const ring = [...Array(8)].map((_, i) => [Math.sin(i / 8 * PI * 2) * 3.8, Math.cos(i / 8 * PI * 2) * 3.8]), lo = Math.min(0, ...ring.map(p => gy(...p))) - .4, d = Math.max(gy(0, 0), ...ring.map(p => gy(...p))) + .08;
      kere(P, lo);
      for (let x = -3.6; x < 3.6; x += .45) { const w = 3.9 - Math.max(0, Math.abs(x + .2) - 1.6); P.kast(Math.round(x * 2.22) % 2 ? PU : 0x8a6840, x, d - .14, -w, x + .4, d, w); }
      for (const x of [-3, 0, 3]) for (const z of [-2.6, 2.6]) P.kast(TU, x - .1, lo, z - .1, x + .1, d - .14, z + .1);
      K.pind(-3.6, -3.9, 3.6, 3.9, (x, z) => Math.abs(z) > 3.9 - Math.max(0, Math.abs(x) - 1.8) ? -1e9 : d);
      const g1 = gy(0, -6.5), n = Math.max(1, Math.ceil((d - g1) / .18)); for (let i = 1; i <= n; i++) { const y = d - (d - g1) * i / (n + 1), z = -3.9 - (i - 1) * .36; P.kast(PU, -1.1, Math.min(lo, y - .4), z - .36, 1.1, y, z); K.pind(-1.1, z - .36, 1.1, z, y); }
      const y0 = Math.max(d, .9);
      P.kast(HA, -.62, d, -2.1, .62, d + 2.3, -1.9); P.kast(TU, -.45, d, -2.14, .45, d + 2.1, -2.0); P.kast(MU, .25, d + 1, -2.18, .33, d + 1.15, -2.12);
      for (const [y, a] of [[3.6, 0], [5.6, PI / 2], [6.8, PI]]) { const c = Math.cos(a), s = Math.sin(a), r = 1.82 - (y - .9) * .058, p = (i, j) => [s * r + i * c, y + j, c * r - i * s]; P.nel(KL, p(-.22, 0), p(.22, 0), p(.22, .6), p(-.22, .6)); }
      K.ring(0, 0, 1.85, lo, G0 - .4); K.ring(0, 0, 1.15, G0 - .1, G0 + 3);
      for (let i = 0; i < 28; i++) { const a = i / 28 * PI * 2; K.ring(Math.sin(a) * 2.75, Math.cos(a) * 2.75, .3, G0 - .1, G0 + 1.2); }
      K.pind(-2.7, -2.7, 2.7, 2.7, (x, z) => { const r = Math.hypot(x, z); return r < 1.05 || r > 2.7 ? -1e9 : G0; });
      const s = K.silt('RANNAPUNGERJA\ntuletorn 1934', 1.6, .6, { bg: '#2a4a6a', fg: '#f4ecd0' }); s.position.set(2.4, d + 1.4, -2.66); s.rotation.y = PI; P.kast(TU, 2.36, d, -2.62, 2.44, d + 1.1, -2.56); K.takista(1.7, d, -2.7, 3.1, d + 1.7, -2.55);
      for (const x of [-3, -1.6]) P.kast(TU, x - .06, d, 2.55, x + .06, d + .42, 2.85); P.kast(PU, -3.15, d + .42, 2.5, -1.45, d + .5, 2.9); P.kast(PU, -3.15, d + .65, 2.45, -1.45, d + .95, 2.52); K.takista(-3.15, d, 2.45, -1.45, d + .5, 2.9); K.iste(-2.3, 2.7, 0, { h: .5, y: d });
      const tuli = new T.Mesh(new T.SphereGeometry(.42, 12, 8), new T.MeshBasicMaterial({ color: 0x8a8a70 })); tuli.position.set(0, G0 + 1.45, 0); K.g.add(tuli); K.lahti(tuli);
      const kiir = new T.Mesh(new T.SphereGeometry(.95, 12, 8), new T.MeshBasicMaterial({ color: 0xfff6c0, transparent: true, opacity: .4, depthWrite: false })); kiir.position.copy(tuli.position); kiir.visible = false; K.g.add(kiir); K.lahti(kiir);
      K.tick((dt, t) => { const on = t % 4 < .8; kiir.visible = on; tuli.material.color.setHex(on ? 0xffffe0 : 0x8a8a70); });
      const vaht = K.inimene({ x: 2.6, z: 1.8, y: d, a: .6, nimi: 'tuletornivaht Juhan', pose: 'seisab', jutt: ['valge torn, must müts', 'üks välk iga nelja sekundi järel', 'vanim tuletorn mageveel siin', 'laevu pole, aga kord on kord'], look: { top: 0x1c2a44, hair: 0xd8d8d0, age: 69 } });
      const c2 = (x, y, z, a) => { const g = G(), c = g.koht?.(K, x, z, a, y); if (c) { g.P.p.set(c.x, c.y + .05, c.z); g.P.face = c.face; g.P.v.set(0, 0, 0); heli(K, 'sammud'); } };
      K.tegu({ id: 'yles', x: .9, z: -2.6, y: d, r: 1.5, label: 'Roni rõdule', fn: () => { c2(0, G0, -1.75, PI); const g = G(); if (!o().torn) { o().torn = 1; g.add(150, 'ronisid tuletorni rõdule'); } g.say(g.P, K.pick(['keerdtrepp ajab pea ringi', 'põlved ütlesid ei']), 2.4); } });
      K.tegu({ id: 'alla', x: 0, z: -1.8, y: G0, r: 1.3, label: 'Roni alla', fn: () => c2(0, d, -2.8, PI) });
      K.tegu({ id: 'vaade', x: 0, z: 1.8, y: G0, r: 1.6, label: 'Vaata Peipsit', fn: () => { const g = G(); g.say(g.P, K.pick(['teist kallast ei olegi', 'jõgi läheb järve magama', 'luited nagu liivakoogid']), 2.6); if (!o().vaade) { o().vaade = 1; g.add(80, 'nägid Peipsit ülevalt'); } } });
      K.tegu({ id: 'vile', x: -1.8, z: 0, y: G0, r: 1.4, label: 'Tee udusignaali', fn: () => { const g = G(); heli(K, 'laev', 1); g.say(g.P, 'TUUUUUUT', 2); hiljem(K, 2.2, () => g.say(vaht, 'mul endal on parem', 2.4)); } });
      K.tegu({ id: 'ong', x: 1.8, z: 3, y: d, r: 1.5, label: 'Viska õng järve', fn: () => { const g = G(), n = o().ong = (o().ong || 0) + 1; heli(K, 'tilk', 1); g.say(g.P, 'ootame', 2); hiljem(K, 3, () => { g.say(g.P, ['kummik. number 43', 'ahven, sõrmepikkune', 'mitte midagi, nagu alati', 'jäin torni külge'][(n - 1) % 4], 2.6); if (n == 2) g.add(60, 'püüdsid Peipsist ahvena'); }); } });
      P.lopp();
    },
    kauge(K) { World.ground(OX, OZ); const P = Pliiats(K); kere(P, -1); P.lopp(); },
    tapp: []
  });
}
