// The snail tower in Tartu, a home: a white round tower of 23 floors with small windows scattered about and a top that climbs round like a shell. Outside only. Frame: the city's own axes around the middle of the tower.
{
  const T = THREE;
  const R = [[4.3, 11], [0, 11.8], [-4.2, 11], [-7.5, 8.8], [-9.5, 6], [-10.5, 2.3], [-10.7, -1], [-9.5, -3], [-6.7, -6], [-3.2, -7.2], [-5.5, -17.2], [-1.2, -16], [5.3, -11.5], [9, -7.2], [11.3, -2.5], [11.3, .3], [10.8, 3.3], [9.3, 7], [6.8, 10]], N = R.length;
  let MA, MV;
  const pildid = K => {
    if (MA) return;
    let s = 11; const r = () => (s = s * 16807 % 2147483647) / 2147483647, aknad = [];
    for (let j = 0; j < 4; j++) for (let i = 0; i < 5; i++) { const w = r() < .3 ? 58 : 34, h = r() < .35 ? 80 : 46; aknad.push([i * 102 + 12 + r() * (80 - w), j * 128 + 16 + r() * (96 - h), w, h, r()]); }
    MA = K.tex(512, 512, g => {
      g.fillStyle = '#eeeae0'; g.fillRect(0, 0, 512, 512);
      for (let j = 0; j < 4; j++) { g.fillStyle = '#d6d2c8'; g.fillRect(0, j * 128 + 124, 512, 4); }
      for (const [x, y, w, h, q] of aknad) { g.fillStyle = '#c9c5bb'; g.fillRect(x - 4, y - 4, w + 8, h + 8); g.fillStyle = q < .5 ? '#3c4c58' : q < .8 ? '#587284' : '#2e3840'; g.fillRect(x, y, w, h); g.fillStyle = '#e8e8e4'; if (w > 40) g.fillRect(x + w / 2 - 2, y, 4, h); g.fillRect(x, y + h * .28, w, 3); }
    });
    MV = K.tex(512, 512, g => { g.fillStyle = '#000'; g.fillRect(0, 0, 512, 512); for (const [x, y, w, h, q] of aknad) if (q > .55) { g.fillStyle = '#ffc870'; g.fillRect(x, y, w, h); } });
    for (const m of [MA.map, MV.map]) m.wrapS = m.wrapT = T.RepeatWrapping;
    MA.emissive = new T.Color(0xffffff); MA.emissiveMap = MV.map; MA.emissiveIntensity = 0;
  };
  const korgus = i => 55 + Math.floor(((i - 9 + N) % N) / 2) * 1.8 + ((i - 9 + N) % N) * .1;
  const kere = (K, lahe) => {
    const B = new Map(), kolm = (m, a, b, c, u = [[0, 0], [0, 0], [0, 0]]) => { let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); }, nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    const W = K.mat(0xeeeae0), K1 = K.mat(0x9aa2a8), TU = K.mat(0x55606a);
    const sein = (m, a, b, y0, y1, l0) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]); nel(m, [a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], [[l0 / 14, y0 / 12], [(l0 + L) / 14, y0 / 12], [(l0 + L) / 14, y1 / 12], [l0 / 14, y1 / 12]]); };
    let l = 0;
    for (let i = 0; i < N; i++) {
      const p = R[i], q = R[(i + 1) % N], h = korgus(i), L = Math.hypot(q[0] - p[0], q[1] - p[1]);
      sein(MA, q, p, -3, h, l); l += L;
      const o = [0, 1];
      kolm(K1, [o[0], h, o[1]], [q[0], h, q[1]], [p[0], h, p[1]]);
      if (lahe) { sein(W, q, p, h, h + 1, 0); sein(W, p, q, h, h + 1, 0); }
      sein(W, [o[0], o[1]], q, h - 12, h + 1, 0); sein(W, q, [o[0], o[1]], h - 12, h, 0); sein(W, p, o, h - 12, h + 1, 0); sein(W, o, p, h - 12, h, 0);
    }
    const n = lahe ? 14 : 8, c = (r, i) => [Math.sin(i / n * Math.PI * 2) * r - .5, Math.cos(i / n * Math.PI * 2) * r + 1];
    for (let i = 0; i < n; i++) { sein(MA, c(4.6, i), c(4.6, i + 1), 54, 72, i * 2); sein(TU, c(5.2, i), c(5.2, i + 1), 72, 73.2, 0); const a = c(5.2, i), b = c(5.2, i + 1); kolm(TU, [a[0], 73.2, a[1]], [b[0], 73.2, b[1]], [-.5, 75.5, 1]); }
    if (lahe) for (const [a, b] of [[[-.65, 1.15], [-.35, 1.15]], [[-.35, 1.15], [-.35, .85]], [[-.35, .85], [-.65, .85]], [[-.65, .85], [-.65, 1.15]]]) sein(K1, a, b, 75, 82, 0);
    for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); }
  };
  Koht({
    id: 'tartu_tigutorn', nimi: 'Tigutorn', x: 118023.5, z: 114065, a: 0, r: 30, kaugus: 450, etak: [5690914], takso: [118049, 114077, .34],
    valis(K) {
      pildid(K); kere(K, 1);
      for (let i = 0; i < N; i++) { const [x0, z0] = R[i], [x1, z1] = R[(i + 1) % N]; K.kastR((x0 + x1) / 2, (z0 + z1) / 2, Math.atan2(-(z1 - z0), x1 - x0), Math.hypot(x1 - x0, z1 - z0) / 2, .15, -3, 20, null); }
      const a = [-9.5, 6], b = [-7.5, 8.8], dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz), nx = -dz / L, nz = dx / L, nurk = Math.atan2(nx, nz), x = (a[0] + b[0]) / 2, z = (a[1] + b[1]) / 2, at = d => [x + nx * d, z + nz * d];
      const maa = (x, z) => World.ground(...K.linna(x, z)) - K.g.position.y, y = maa(...at(1.6));
      const kast = (d, side, hw, hd, y0, y1, c) => { const [X, Z] = at(d); K.kastR(X + Math.cos(nurk) * side, Z - Math.sin(nurk) * side, nurk, hw, hd, y0, y1, K.mat(c), false); };
      kast(.06, 0, 1.3, .06, y, y + 2.8, 0x8a9298); kast(.14, 0, 1, .03, y, y + 2.45, 0x2e3a44); kast(.18, 0, .04, .02, y, y + 2.45, 0xc4ccd2); kast(.9, 0, 1.8, .9, y + 2.9, y + 3.1, 0x55606a); kast(.14, 1.55, .14, .04, y + 1.1, y + 1.55, 0x3a3f46); kast(.9, 0, 1.6, .9, y - .6, y + .04, 0xa8a49c);
      const [dX, dZ] = at(1.5), mine = (t, s = 2.4) => K.G.say(K.G.P, t, s);
      K.tegu({ id: 'kell', x: dX, z: dZ, y, r: 1.6, label: 'Vajuta uksekella', fn: () => { const n = K.o.kell = (K.o.kell || 0) + 1; K.G.fx?.('clank'); mine('tirr', 1); K.G.hiljem(1.3, () => { K.G.toast(['KES SEAL ON', 'me ei osta midagi', 'vale korter, neid on siin palju', 'lift on katki, tule homme'][(n - 1) % 4]); if (n == 4) K.G.add(30, 'helistasid terve maja läbi'); }); } });
      K.tegu({ id: 'torn', x: x + nx * 6, z: z + nz * 6, y: maa(x + nx * 6, z + nz * 6), r: 3, label: 'Loe korruseid', fn: () => { const n = K.o.loe = (K.o.loe || 0) + 1; mine(['üksteist, kaksteist... sassi', 'kakskümmend kolm. või neli', 'kael jäi kangeks', 'see keerab, ma ei süüdi'][(n - 1) % 4]); if (n == 2) K.G.add(40, 'lugesid teo korrused üle'); } });
      K.inimene({ x: at(2.6)[0] + Math.cos(nurk) * 3, z: at(2.6)[1] - Math.sin(nurk) * 3, y, a: nurk - .5, nimi: 'koeraga naaber', pose: 'seisab', jutt: ['ülevalt paistab kogu Tartu', 'tigu ta on, aga lift on kiire', 'aknad on igas suunas natuke viltu', 'kodus olla on tore, kui trepp ei ole'], look: { top: 0x4a6a7a, woman: 1, age: 66 } });
      let p = -1; K.tick(() => { const d = World.paevas ?? 1; if (Math.abs(d - p) > .01) { p = d; MA.emissiveIntensity = (1 - d) * .85; } });
    },
    kauge(K) { World.ground(118023.5, 114065); pildid(K); kere(K, 0); },
    tapp: []
  });
}
