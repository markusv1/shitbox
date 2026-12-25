// Iisaku vaatetorn on Tärivere hill: a 28 m steel tower with ten flights of wooden stairs one climbs on foot to the roofed deck above the forest. Frame: the middle of the tower, +z towards the path (west), the stair foot there.
{
  const T = THREE, PI = Math.PI, OX = 147339.7, OZ = 31314.9, A = -PI / 2, N = 10, R = 2.4, H = N * R;
  const ME = 0x8a9298, PU = 0x9a7448, TU = 0x6a4a2c, KA = 0x5a3a2a;
  const Pliiats = K => {
    const B = new Map();
    const kolm = (m, a, b, c) => { const M = typeof m == 'number' ? K.mat(m) : m; let q = B.get(M); if (!q) B.set(M, q = []); q.push(...a, ...b, ...c); };
    const nel = (m, a, b, c, d) => { kolm(m, a, b, c); kolm(m, a, c, d); };
    const kast = (m, x0, y0, z0, x1, y1, z1) => { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); };
    const latt = (m, p, q, r = .06) => { const d = new T.Vector3(q[0] - p[0], q[1] - p[1], q[2] - p[2]).normalize(), u = new T.Vector3(0, 1, 0).cross(d); if (u.lengthSq() < 1e-4) u.set(1, 0, 0); u.normalize().multiplyScalar(r); const v = d.clone().cross(u), c = [[u.x, u.y, u.z], [v.x, v.y, v.z], [-u.x, -u.y, -u.z], [-v.x, -v.y, -v.z]], at = (o, i) => [o[0] + c[i][0], o[1] + c[i][1], o[2] + c[i][2]]; for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; nel(m, at(p, i), at(p, j), at(q, j), at(q, i)); } };
    return { kolm, nel, kast, latt, lopp() { for (const [m, p] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); K.mesh(g, m); } } };
  };
  const kere = (P, b, lahe) => {
    const top = H + 4, k = [[-2.3, -2.9], [2.3, -2.9], [2.3, 2.9], [-2.3, 2.9]];
    for (const [x, z] of k) P.latt(ME, [x, b, z], [x, top - .8, z], .12);
    for (let y = 0; y < H; y += 4.8) for (let i = 0; i < 4; i++) { const [ax, az] = k[i], [bx, bz] = k[(i + 1) % 4], yy = i == 2 && !y ? 2.6 : y; P.latt(ME, [ax, yy, az], [bx, y + 4.8, bz], .045); P.latt(ME, [bx, yy, bz], [ax, y + 4.8, az], .045); P.latt(ME, [ax, y + 4.8, az], [bx, y + 4.8, bz], .06); }
    P.kast(PU, -2.3, H - .15, -2.9, .15, H, 2.9); P.kast(PU, .15, H - .15, 1.6, 2.3, H, 2.9); P.kast(PU, .15, H - .15, -2.9, 2.3, H, -1.6);
    for (let i = 0; i < 4; i++) { const [ax, az] = k[i], [bx, bz] = k[(i + 1) % 4]; for (const y of [.55, 1.1]) P.latt(TU, [ax, H + y, az], [bx, H + y, bz], .06); }
    P.latt(TU, [.2, H + 1.05, -1.6], [2.3, H + 1.05, -1.6], .05); P.latt(TU, [.15, H + 1.05, -1.6], [.15, H + 1.05, 1.6], .05);
    const a = [-2.9, top - .8, 3.5], c = [2.9, top - .8, -3.5], s = [2.9, top - .8, 3.5], d = [-2.9, top - .8, -3.5], t = [0, top + .2, 0];
    for (const [p, q] of [[a, s], [s, c], [c, d], [d, a]]) { P.kolm(KA, p, q, t); P.kolm(KA, q, p, t); }
    if (!lahe) { P.kast(PU, -2.3, H - .3, -2.9, 2.3, H, 2.9); return; }
    for (let f = 0; f < N; f++) {
      const x = f % 2 ? 1.1 : -1.1, z0 = f % 2 ? -1.6 : 1.6, s = f % 2 ? 1 : -1, y = f * R;
      for (let i = 0; i < 12; i++) { const z = z0 + s * (i + .5) * 3.2 / 12, yy = y + (i + 1) * R / 12; P.kast(PU, x - .9, yy - .09, z - .15, x + .9, yy, z + .15); }
      for (const dx of [-.92, .92]) { P.latt(TU, [x + dx, y - .1, z0], [x + dx, y + R - .1, z0 + s * 3.2], .09); P.latt(TU, [x + dx, y + 1, z0], [x + dx, y + R + 1, z0 + s * 3.2], .035); }
      const ez = f % 2 ? [1.6, 2.9] : [-2.9, -1.6]; if (f < N - 1) { P.kast(PU, -2.2, y + R - .12, ez[0], 2.2, y + R, ez[1]); }
    }
  };
  Koht({
    id: 'iisaku_vaatetorn', nimi: 'Iisaku vaatetorn', x: OX, z: OZ, a: A, r: 26, kaugus: 900, takso: [147300, 31290, -.9],
    valis(K) {
      K.tick(() => { const f = World.kohtS.get('iisaku_vaatetorn')?.f; if (f?.pinnad) f.pinnad = null; });
      const P = Pliiats(K), o = () => K.o, G = () => K.G, gy = (x, z) => World.ground(...K.linna(x, z)) - K.g.position.y, b = Math.min(gy(-2.3, -2.9), gy(2.3, -2.9), gy(2.3, 2.9), gy(-2.3, 2.9), 0) - .4;
      kere(P, b, 1);
      for (const [x, z] of [[-2.3, -2.9], [2.3, -2.9], [2.3, 2.9], [-2.3, 2.9]]) { P.kast(0xb0aaa0, x - .3, b, z - .3, x + .3, gy(x, z) + .3, z + .3); }
      for (let f = 0; f < N; f++) { const y = f * R, s = f % 2 ? 1 : -1, z0 = f % 2 ? -1.6 : 1.6; K.pind(f % 2 ? 0 : -2.2, -1.6, f % 2 ? 2.2 : 0, 1.6, (x, z) => y + Math.max(0, Math.min(1, (z - z0) * s / 3.2)) * R);
        const ez = f % 2 ? [1.6, 2.8] : [-2.8, -1.6]; if (f < N - 1) K.pind(-2.2, ez[0], 2.2, ez[1], y + R); }
      K.pind(-2.2, -2.8, 0, 2.8, H); K.pind(0, 1.6, 2.2, 2.8, H); K.pind(0, -2.8, 2.2, -1.6, H);
      K.takista(-2.4, b, -2.9, -2.2, H + 1.2, 2.9); K.takista(2.2, b, -2.9, 2.4, H + 1.2, 2.9); K.takista(-2.4, b, -3, 2.4, H + 1.2, -2.8);
      K.takista(-2.4, 2.3, 2.8, 2.4, H + 1.2, 3); for (const s of [-1, 1]) K.takista(s * 2.4, b, 2.8, s * 1.9, 2.3, 3);
      K.takista(-.07, .5, -1.6, .07, H + 1.2, 1.6); K.takista(0, H, -1.68, 2.3, H + 1.2, -1.55);
      const s = K.silt('IISAKU VAATETORN\n28 m · omal vastutusel', 2.2, .8, { bg: '#3a5a34', fg: '#f4ecd0' }); s.position.set(3.1, gy(3.1, 3.4) + 1.5, 3.4);
      for (const x of [2.1, 4.1]) P.kast(TU, x - .06, b, 3.33, x + .06, gy(3.1, 3.4) + 1.95, 3.39); K.takista(2, b, 3.3, 4.2, gy(3.1, 3.4) + 2, 3.45);
      P.lopp();
      const matkaja = K.inimene({ x: -3.6, z: 3.6, y: gy(-3.6, 3.6), a: 1, nimi: 'matkaja Sirje', pose: 'seisab', jutt: ['kümme treppi, loe ise', 'ma käisin poole peal ära', 'üleval puhub, hoia mütsi', 'sipelgad on siin ka turistid'], look: { top: 0xc8702a, hair: 0x6a4a30, age: 54, female: 1 } });
      const linnu = K.inimene({ x: -1.4, z: -2.1, y: H, a: PI, nimi: 'linnuvaatleja Raivo', pose: 'seisab', jutt: ['täna nägin ühte varest. üht', 'Pühtitsa kuplid paistavad', 'Peipsi on seal kus taevas lõpeb', 'ära karju, kotkas solvub'], look: { top: 0x4a5a34, hair: 0x9a9a92, glasses: 1, age: 61 } });
      K.tegu({ id: 'vaade', x: -1.2, z: 1.8, y: H, r: 2, label: 'Vaata kaugele', fn: () => { const g = G(), n = o().vaade = (o().vaade || 0) + 1; g.say(g.P, ['metsa, metsa ja metsa', 'seal läigib Peipsi', 'kuplid. keegi palvetab seal', 'kodu ei paista, hea küll'][(n - 1) % 4], 2.6); if (n == 1) { g.add(200, 'ronisid Iisaku torni otsa'); g.toast('TIPUS!', 'huge'); } } });
      K.tegu({ id: 'huik', x: 1.2, z: 2.2, y: H, r: 1.6, label: 'Huika üle metsa', fn: () => { const g = G(); g.say(g.P, 'HOI HOIIII', 2); K.G.hiljem?.(2.2, () => g.say(linnu, K.pick(['kaja ei taha vastata', 'põder kuulis, on pahane']), 2.4)); if (!o().huik) { o().huik = 1; g.add(40, 'huikasid tornist'); } } });
      K.tegu({ id: 'astmed', x: -1.2, z: 3.4, r: 1.8, label: 'Loe astmeid', fn: () => { const g = G(); g.say(g.P, K.pick(['ühe jätan vahele', 'sada kakskümmend. vist', 'üles on rohkem kui alla']), 2.4); g.say(matkaja, 'ära loe, roni', 2); } });
    },
    kauge(K) { World.ground(OX, OZ); const P = Pliiats(K); kere(P, -1, 0); P.lopp(); },
    tapp: []
  });
}
