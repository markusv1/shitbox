// Lõunakeskus, here "Lõunakas": the giant shopping centre on the Tartu ring road with glass entrances, red and cream walls and a hotel tower; inside the hall with a carousel, the ice rink and the cinema. Frame: city axes, +z south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const LAAS = [[-211.5, 4], [-209.7, .8], [-207.2, 2], [-184, -43.7], [-202.2, -53], [-186.2, -84.7], [-134.5, -58.2], [-135.7, -62], [-134, -65.5], [-127.7, -67.5], [-124, -65.5], [-122.5, -60.7], [-116.2, -73], [-92.2, -60.7], [-48.7, -146.5], [-32.5, -138.2], [-34.5, -134.7], [48.3, -92], [41.3, -78.2], [44, -77], [-.5, 8.8], [5.3, 24.8], [-4.5, 43.8], [0, 46], [-15.7, 77.3], [-20.5, 75], [-29.2, 92.3], [-46.2, 83.8], [-49, 89], [-66, 80.3], [-67.7, 84], [-101.2, 67], [-96.5, 58], [-132, 40], [-135, 45.8]];
  const IDA = [[-4.5, 43.8], [5.3, 24.8], [-.5, 8.8], [44, -77], [41.3, -78.2], [48.3, -92], [67.3, -82.2], [66, -80.2], [183.5, -19.7], [177.5, -8], [204.3, 5.8], [152.8, 105.3], [156.5, 107], [148.8, 122.3]];
  const UHINE = new Set(['-4.5,43.8', '5.3,24.8', '-.5,8.8', '-0.5,8.8', '44,-77', '41.3,-78.2']);
  const Pen = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    return {
      kolm, nel,
      kast(m, x0, y0, z0, x1, y1, z1) { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      toru(m, x, y, z, r0, r1, h, n = 8) { for (let i = 0; i < n; i++) { const a = i / n * PI * 2, b = (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } },
      silt(m, u, x, y, z, a, w, h) { const c = Math.cos(a), s = Math.sin(a), p = (i, j) => [x + i * c, y + j, z - i * s]; nel(m, p(-w / 2, 0), p(w / 2, 0), p(w / 2, h), p(-w / 2, h), u); },
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } B.clear(); }
    };
  };
  const cell = (x, y, w, h) => { const a = (x + 1) / 512, b = (x + w - 1) / 512, c = 1 - (y + h - 1) / 512, d = 1 - (y + 1) / 512; return [[a, c], [b, c], [b, d], [a, d]]; };
  const C = { nimi: cell(0, 0, 512, 80), uisk: cell(0, 80, 384, 48), kino: cell(0, 128, 384, 48), hotell: cell(384, 80, 128, 48), pood: [0, 1, 2, 3].map(i => cell(0, 176 + i * 48, 256, 48)), kar: cell(384, 128, 128, 48), ekraan: [0, 1, 2].map(i => cell(256, 176 + i * 112, 256, 112)), pylon: cell(0, 368, 128, 144) };
  let MA, MS;
  const pildid = K => {
    if (MA) return;
    MA = K.tex(256, 256, g => {
      const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
      F('#e9dfc8', 0, 0, 256, 256); for (let i = 0; i < 4; i++) { F('#cfc4ac', i * 64, 0, 2, 176); }
      F('#b7392e', 0, 0, 256, 34); F('#e8a23a', 0, 34, 256, 7);
      for (let i = 0; i < 4; i++) { F('#56707f', i * 64 + 16, 78, 34, 42); F('#8fb0c0', i * 64 + 18, 80, 14, 18); }
      F('#3c4a54', 0, 176, 256, 66); for (let i = 0; i < 8; i++) { F('#7fa2b4', i * 32 + 3, 180, 26, 58); F('#c8dce4', i * 32 + 6, 184, 6, 40); } F('#8a8a86', 0, 242, 256, 14); F('#b7392e', 0, 166, 256, 10);
    });
    MA.map.wrapS = MA.map.wrapT = T.RepeatWrapping; MA.emissive = new T.Color(0xffffff); MA.emissiveMap = MA.map; MA.emissiveIntensity = .06;
    MS = K.tex(512, 512, g => {
      const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, t = (q, x, y, w, z, c) => { g.fillStyle = c; g.font = `bold ${z}px Arial,sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, x, y, w); };
      F('#b7392e', 0, 0, 512, 80); t('LÕUNAKAS', 256, 43, 490, 62, '#fff');
      F('#1d6fa8', 0, 80, 384, 48); t('UISUHALL', 192, 105, 370, 34, '#fff'); F('#2a1838', 0, 128, 384, 48); t('KINO', 192, 153, 370, 36, '#ffd860'); F('#23443a', 384, 80, 128, 48); t('HOTELL', 448, 105, 120, 28, '#fff');
      [['#2f7a4a', 'TOIDUPOOD'], ['#c85a2a', 'PANNKOOGID'], ['#6a3a8a', 'SOKID JA MUU'], ['#2a5aa0', 'TELEFONID']].forEach(([c, q], i) => { F(c, 0, 176 + i * 48, 256, 48); t(q, 128, 201 + i * 48, 244, 27, '#fff'); });
      F('#f0c838', 384, 128, 128, 48); t('KARUSSELL', 448, 153, 122, 22, '#5a2010');
      for (let k = 0; k < 3; k++) { const y = 176 + k * 112; F(['#1a2a4a', '#4a1a1a', '#1a4a2a'][k], 256, y, 256, 112); t(['ÕLU RÜNDAB', 'MINU KALLIS OPEL', 'SAUN 3D'][k], 384, y + 34, 240, 32, '#fff'); g.fillStyle = '#f0c838'; g.beginPath(); g.arc(300 + k * 70, y + 80, 20, 0, 7); g.fill(); t(['osa üks', 'armastuslugu', 'tuleb aur'][k], 384, y + 90, 200, 18, '#cfd8e0'); }
      F('#b7392e', 0, 368, 128, 144); ['LÕUNA-', 'KAS', 'uisud', 'kino', 'kõik'].forEach((q, i) => t(q, 64, 386 + i * 28, 118, i < 2 ? 30 : 20, '#fff'));
    });
    MS.emissive = new T.Color(0xffffff); MS.emissiveMap = MS.map; MS.emissiveIntensity = .25;
  };
  const uv = (u0, v0, u1, v1) => [[u0, v0], [u1, v0], [u1, v1], [u0, v1]];
  const katus = (P, pts, y, m) => { for (const t of T.ShapeUtils.triangulateShape(pts.map(p => new T.Vector2(p[0], p[1])), [])) { let [a, b, c] = t.map(i => [pts[i][0], y, pts[i][1]]); if ((b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]) < 0) [b, c] = [c, b]; P.kolm(m, a, b, c); } };
  const seinad = (K, P, pts, h, vahe) => pts.forEach((p, i) => {
    const q = pts[(i + 1) % pts.length]; if (vahe && UHINE.has(p + '') && UHINE.has(q + '')) return;
    const dx = q[0] - p[0], dz = q[1] - p[1], L = Math.hypot(dx, dz), n = Math.max(1, Math.round(L / 16));
    P.nel(MA, [q[0], -4, q[1]], [p[0], -4, p[1]], [p[0], h, p[1]], [q[0], h, q[1]], uv(0, -4 / h, n, 1));
    if (K) K.kastR((p[0] + q[0]) / 2 - dz / L * .3, (p[1] + q[1]) / 2 + dx / L * .3, Math.atan2(-dz, dx), L / 2, .3, -5, h, null);
  });
  const torn = (P, K) => { for (const [a, b] of [[[104, 44], [140, 63]], [[140, 63], [130, 82]], [[130, 82], [94, 63]], [[94, 63], [104, 44]]]) P.nel(MA, [a[0], 12, a[1]], [b[0], 12, b[1]], [b[0], 30, b[1]], [a[0], 30, a[1]], uv(0, 0, 2, 1.6)); P.nel(0x8a8a86, [94, 30, 63], [130, 30, 82], [140, 30, 63], [104, 30, 44]); P.silt(MS, C.hotell, 111.8, 26, 73.2, -.48, 12, 3.2); };
  const tuba = (K, P, x0, x1, z0, z1, h, sm, pm, lm) => {
    P.nel(pm, [x0, 0, z1], [x1, 0, z1], [x1, 0, z0], [x0, 0, z0]); P.nel(lm, [x0, h, z0], [x1, h, z0], [x1, h, z1], [x0, h, z1]);
    P.nel(sm, [x0, 0, z0], [x1, 0, z0], [x1, h, z0], [x0, h, z0]); P.nel(sm, [x1, 0, z1], [x0, 0, z1], [x0, h, z1], [x1, h, z1]); P.nel(sm, [x0, 0, z1], [x0, 0, z0], [x0, h, z0], [x0, h, z1]); P.nel(sm, [x1, 0, z0], [x1, 0, z1], [x1, h, z1], [x1, h, z0]);
    K.pind(x0, z0, x1, z1, 0); K.takista(x0 - .5, 0, z0 - .5, x1 + .5, h, z0); K.takista(x0 - .5, 0, z1, x1 + .5, h, z1 + .5); K.takista(x0 - .5, 0, z0, x0, h, z1); K.takista(x1, 0, z0, x1 + .5, h, z1);
  };
  const uks = (P, x, z, a, sild) => { const c = Math.cos(a), s = Math.sin(a); P.silt(0x2b2f36, undefined, x, 0, z, a, 2.6, 3.1); P.silt(0x8fb0c4, undefined, x + s * .01, .05, z + c * .01, a, 2.2, 2.85); if (sild) P.silt(MS, sild, x + s * .02, 3.3, z + c * .02, a, 4, .55); };
  const G = K => ({ say: (o, t, s = 2.4) => K.G.say(o, t, s), mina: (t, s = 2.4) => K.G.say(K.G.P, t, s), punkt: (n, t) => K.G.add(n, t), heli: n => K.G.fx?.(n), hiljem: (s, f) => K.G.hiljem(s, f), kord: (k, l) => { const i = K.o[k] = ((K.o[k] ?? -1) + 1) % l.length; return l[i]; }, suu: (x, y, z) => ({ p: K.g.localToWorld(new T.Vector3(x, y, z)) }) });
  const ese = (K, id, n, col, w, h, sook) => { if (!K.G.item) return; K.G.item[id] ||= { n, joob: 0, sook, make: () => { const g = new T.Group(); g.add(new T.Mesh(new T.BoxGeometry(w, h, w * .8), K.mat(col))); return g; } }; sook ? K.G.drink(id) : K.G.take(id); };
  const sõida = (K, at, pose, out) => { let t = 0; const sc = K.G.P.sc = { x: 0, y: 0, z: 0, face: 0, pose, eye: 1, out: [K.G.P.p.x, K.G.P.p.y, K.G.P.p.z, K.G.P.face] }; const samm = dt => { t += dt; const [x, z, a, h] = at(t), [X, Z] = K.linna(x, z); sc.x = X; sc.z = Z; sc.y = K.raam.y + h; sc.face = a + K.raam.a; }; samm(0); return { sc, samm, get t() { return t; } }; };
  const maha = K => { const sc = K.G.P.sc; if (!sc) return; const o = sc.out; K.G.P.sc = null; K.G.P.p.set(o[0], o[1], o[2]); };

  Koht({
    id: 'tartu_lounakeskus', nimi: 'Lõunakas', x: 114600, z: 116260, a: 0, r: 215, kaugus: 420, etak: [734876, 712317], takso: [114665, 116388, 2.67],
    valis(K) {
      pildid(K); const P = Pen(K), g = G(K), maa = (x, z) => { const [X, Z] = K.linna(x, z); return World.ground(X, Z) - K.raam.y; };
      seinad(K, P, LAAS, 13); seinad(K, P, IDA, 15, true); P.nel(MA, [-4.5, 13, 43.8], [5.3, 13, 24.8], [5.3, 15, 24.8], [-4.5, 15, 43.8], uv(0, .85, 1, 1));
      katus(P, LAAS, 13, 0x9a9c9e); katus(P, IDA, 15, 0x8c8e92); torn(P, K);
      for (const [x, z, y] of [[-150, -20, 13], [-90, 10, 13], [-60, -60, 13], [-30, -100, 13], [60, -40, 15], [110, -10, 15], [160, 30, 15], [-110, 40, 13]]) P.kast(0xb8bcc0, x - 6, y, z - 3, x + 6, y + 2.2, z + 3);
      const sissepaas = (x, z, a, silt, w) => {
        const c = Math.cos(a), s = Math.sin(a), p = (t, d) => [x + t * c + d * s, z - t * s + d * c], y = maa(...p(0, 4)) - .2, v = (t, d, h) => { const [X, Z] = p(t, d); return [X, h, Z]; }, W = w / 2;
        for (const t of [-W, -W / 3, W / 3, W]) { const [X, Z] = p(t, 5); P.toru(0x60656c, X, y, Z, .2, .2, 6 - y, 6); K.ring(X, Z, .25, y, 6); }
        P.nel(0xb7392e, v(-W - 1, 6, 5.6), v(W + 1, 6, 5.6), v(W + 1, 6, 7), v(-W - 1, 6, 7)); P.nel(0xb7392e, v(-W - 1, 0, 7), v(-W - 1, 6, 7), v(W + 1, 6, 7), v(W + 1, 0, 7)); P.nel(0xf2ead8, v(-W - 1, 0, 5.6), v(W + 1, 0, 5.6), v(W + 1, 6, 5.6), v(-W - 1, 6, 5.6));
        P.nel(0x2e3a44, v(-W, .12, y), v(W, .12, y), v(W, .12, 5.6), v(-W, .12, 5.6)); for (let t = -W + 1.2; t < W; t += 2.4) P.nel(0x9fc2d4, v(t - 1, .15, y + .1), v(t + 1, .15, y + .1), v(t + 1, .15, 4.6), v(t - 1, .15, 4.6));
        const [X, Z] = p(0, .5); P.silt(MS, silt, X, 7.4, Z, a, w, w * silt_h(silt));
        const [dx, dz] = p(0, .9); return [dx, dz, y];
      };
      const silt_h = c => c == C.nimi ? 80 / 512 : 48 / 384;
      const [dx, dz, dy] = sissepaas(84.5, 89.4, -.474, C.nimi, 26);
      sissepaas(-84.5, 75.6, -.46, C.nimi, 18);
      for (const [x, z, a, c, w] of [[-67.7, -103.3, -2.67, C.nimi, 30], [125.4, -49.9, 2.66, C.kino, 24], [178.3, 56, 2.05, C.uisk, 22], [-59, -128, -2.04, C.uisk, 18]]) P.silt(MS, c, x + Math.sin(a) * .5, 8, z + Math.cos(a) * .5, a, w, w * silt_h(c));
      { const x = 46, z = 122, y = maa(x, z); P.kast(0x40454c, x - .3, y - .5, z - .3, x + .3, y + 3, z + .3); P.kast(0xb7392e, x - 2.2, y + 3, z - .4, x + 2.2, y + 8, z + .4); P.silt(MS, C.pylon, x, y + 3.2, z + .42, 0, 4, 4.6); P.silt(MS, C.pylon, x, y + 3.2, z - .42, PI, 4, 4.6); K.takista(x - .4, y - 1, z - .4, x + .4, y + 5, z + .4); }
      P.lopp();
      K.uks(dx, dz, -.474, { to: 'keskus', label: 'Astu Lõunakasse', w: 3, y: dy });
      const s = Math.sin(-.474), c = Math.cos(-.474), mx = dx + 5 * c + 5 * s, mz = dz - 5 * s + 5 * c;
      const mees = K.inimene({ x: mx, y: maa(mx, mz), z: mz, a: -.474, nimi: 'kärumees', pose: 'seisab', look: { top: 0xe8a020, hair: 0x555555, age: 55 }, jutt: ['parklas kaob auto ära, jäta meelde', 'käru tahab münti', 'ma käisin sees, otsin siiani väljapääsu', 'uisusaal on tagapool', 'pannkoogid on head'] });
      K.tegu({ id: 'auto', x: mx + 1.6, z: mz, y: maa(mx + 1.6, mz), r: 2, label: 'Küsi oma autot', fn: () => { g.say(mees, g.kord('auto', ['sektor C, või oli see B', 'sinised read, kõik ühesugused', 'oota õhtuni, siis jääb ainult sinu oma'])); g.punkt(10, 'küsisid teed'); } });
    },
    kauge(K) { pildid(K); const P = Pen(K); seinad(null, P, LAAS, 13); seinad(null, P, IDA, 15, true); katus(P, LAAS, 13, 0x9a9c9e); katus(P, IDA, 15, 0x8c8e92); torn(P); P.lopp(); },
    sees: {
      keskus: { h: 9, valgus: { taevas: 0xfff8ec, maa: 0x9a9088 }, tee(K) {
        pildid(K); const P = Pen(K), g = G(K);
        tuba(K, P, 62, 108, 40, 87, 9, 0xeadfc8, 0xc8bfae, 0xf4f4f0);
        for (let i = 0; i < 8; i++) for (let j = i % 2; j < 8; j += 2) { const x = 62 + i * 5.75, z = 40 + j * 5.875; P.nel(0xb4aa98, [x, .006, z + 5.875], [x + 5.75, .006, z + 5.875], [x + 5.75, .006, z], [x, .006, z]); }
        for (const [x, a] of [[62.05, H2], [107.95, -H2]]) [46, 56, 68, 78].forEach((z, i) => { if (z == 68) return; P.silt(0x2e3a44, undefined, x, 0, z, a, 8, 3.6); P.silt(0x9fc2d4, undefined, x + Math.sin(a) * .01, .2, z, a, 7, 3); P.silt(MS, C.pood[(i + (a > 0 ? 0 : 2)) % 4], x + Math.sin(a) * .03, 3.8, z, a, 6, 1.1); });
        uks(P, 85, 86.95, PI); uks(P, 62.05, 68, H2, C.uisk); uks(P, 107.95, 68, -H2, C.kino); P.silt(MS, C.nimi, 85, 6, 40.05, 0, 22, 3.4);
        K.uks(85, 86.4, PI, { to: null, label: 'Mine välja', w: 2.4 }); K.uks(62.6, 68, H2, { to: 'jaa', label: 'Mine uisuhalli', w: 2 }); K.uks(107.4, 68, -H2, { to: 'kino', label: 'Mine kinno', w: 2 });
        const kx = 85, kz = 58, ring = new T.Group(); ring.position.set(kx, 0, kz); K.g.add(ring); K.lahti(ring);
        P.toru(0x8a2a30, kx, 0, kz, 5, 5, .25, 20); P.toru(0xf0c838, kx, .25, kz, .5, .5, 3.6, 10); P.toru(0xb7392e, kx, 4.1, kz, 5.3, .2, 1.8, 16); P.toru(0xf0c838, kx, 3.8, kz, 5.3, 5.3, .35, 16); for (let i = 0; i < 16; i++) { const a = i / 16 * PI * 2; P.toru(0xfff0a0, kx + Math.sin(a) * 5.35, 3.82, kz + Math.cos(a) * 5.35, .12, .12, .25, 5); } P.silt(MS, C.kar, kx, 3.15, kz + 5.4, 0, 3, .65);
        K.ring(kx, kz, 5.1, 0, 4);
        const liida = l => { const P = [], N = []; for (const [w, h, d, x, y, z] of l) { const q = new T.BoxGeometry(w, h, d).toNonIndexed(); q.translate(x, y, z); P.push(...q.attributes.position.array); N.push(...q.attributes.normal.array); } const q = new T.BufferGeometry(); q.setAttribute('position', new T.Float32BufferAttribute(P, 3)); q.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); return q; };
        const jalad = []; for (const x of [-.14, .14]) for (const z of [-.45, .45]) jalad.push([.11, .5, .11, x, .58, z]);
        const keha = new T.InstancedMesh(liida([[.4, .4, 1.2, 0, 1, 0], [.22, .7, .28, 0, 1.4, .6], [.24, .26, .55, 0, 1.75, .78], ...jalad]), new T.MeshLambertMaterial({ color: 0xffffff }), 6), vardad = new T.InstancedMesh(liida([[.1, 2.8, .1, 0, 2.3, .25]]), K.mat(0xd8b040), 6), O = new T.Object3D();
        for (let i = 0; i < 6; i++) keha.setColorAt(i, new T.Color([0xf4f0e8, 0x8a5a30, 0x30303a][i % 3])); ring.add(keha, vardad);
        const hyp = (nurk, i) => Math.sin(nurk * 4 + i * 2) * .14, pane = nurk => { for (let i = 0; i < 6; i++) { const a = i / 6 * PI * 2; O.position.set(Math.sin(a) * 3.8, hyp(nurk, i), Math.cos(a) * 3.8); O.rotation.y = a + H2; O.updateMatrix(); keha.setMatrixAt(i, O.matrix); vardad.setMatrixAt(i, O.matrix); } keha.instanceMatrix.needsUpdate = vardad.instanceMatrix.needsUpdate = true; }; pane(0);
        let nurk = 0, soit = null;
        K.tick(dt => { nurk += dt * (soit ? .7 : .25); ring.rotation.y = nurk; pane(nurk); if (soit) { if (K.G.P.sc !== soit.sc) soit = null; else { soit.samm(dt); if (soit.t > 25) { soit = null; maha(K); g.punkt(90, 'sõitsid karusselliga ringi täis'); } } } });
        const ratsa = () => { const a = nurk, h = hyp(nurk, 0); return [kx + Math.sin(a) * 3.8, kz + Math.cos(a) * 3.8, a + H2, 1.15 + h]; };
        K.tegu({ id: 'karu', x: kx, z: kz + 6.4, r: 1.6, label: 'Sõida karusselliga, 2 €', on: () => !K.G.P?.sc, fn: () => { if (!K.G.maksa(2)) return g.mina('hobune küsib raha'); g.heli('cash'); soit = sõida(K, ratsa, K.G.sit); g.mina('NÖÖÖ, hobune, NÖÖ', 2); } });
        K.tegu({ id: 'karumaha', sc: 1, label: 'Hüppa maha', on: () => !!soit, fn: () => { soit = null; maha(K); g.mina(g.kord('maha', ['pea käib veel', 'maapind sõidab vastu', 'hobune jäi solvunuks'])); g.punkt(30, 'tulid hobuse seljast'); } });
        const tadi = K.inimene({ x: 92, z: 66, a: -.6, nimi: 'karusselliproua', pose: 'seisab', look: { top: 0x6a3a8a, skirt: 1, hair: 0xb0a090 }, jutt: ['täiskasvanud ka saavad, kui vaikselt', 'hoia sarvest kinni', 'hobusel pole pidureid', 'viimane ring, siis lõuna'] });
        K.inimene({ x: 74, z: 76, a: 1.4, nimi: 'ostja', pose: 'seisab', look: { top: 0x3a5a8a }, jutt: ['käisin sokke ostmas, ostsin kanuu', 'kus see väljapääs oli', 'kolm tundi juba siin'] });
        K.asi('kassa', 68, 80, H2); const kokk = K.inimene({ x: 66.4, z: 80, a: H2, nimi: 'pannkoogimees', pose: 'seisab', look: { top: 0xf0f0ea }, jutt: ['moosiga või hapukoorega', 'soojad, ettevaatust', 'taldrik tagasi'] });
        K.tegu({ id: 'kook', x: 69.6, z: 80, r: 1.6, label: 'Osta pannkook, 3 €', fn: () => { if (!K.G.maksa(3)) return g.say(kokk, 'moosi lõhna saad tasuta'); g.heli('cash'); ese(K, 'pannkook', 'pannkook', 0xd89a48, .2, .04, 1); g.say(kokk, 'head isu'); } });
        for (const z of [46, 78]) for (const x of [76, 94]) { P.kast(0x8a6a48, x - 1.5, 0, z, x + 1.5, .45, z + .7); K.takista(x - 1.5, 0, z, x + 1.5, .45, z + .7); K.iste(x, z + .35, z < 60 ? 0 : PI); P.toru(0x8a5a30, x + 2.3, 0, z + .35, .35, .45, .6, 8); P.toru(0x3a7a3a, x + 2.3, .6, z + .35, .6, 0, 1.5, 7); K.ring(x + 2.3, z + .35, .45, 0, 2); }
        K.asi('automaat', 64, 40.8, 0); K.tegu({ id: 'masin', x: 64, z: 42.4, r: 1.5, label: 'Loksuta automaati', fn: () => { g.heli('clank'); g.mina(g.kord('mas', ['kommi ei tulnud, münti ka mitte', 'kukkus välja võõra müts', 'turvamees vaatab'])); g.punkt(15, 'loksutasid automaati'); } });
        K.valgus(85, 7, 58, 0xfff0d8, 16, 34); K.valgus(72, 6, 76, 0xfff4e8, 9, 22); K.valgus(98, 6, 46, 0xfff4e8, 9, 22); P.lopp();
      } },
      jaa: { h: 10, valgus: { taevas: 0xeef6ff, maa: 0x8aa0b0 }, tee(K) {
        pildid(K); const P = Pen(K), g = G(K), x0 = 10, x1 = 60, z0 = 46, z1 = 82, kx = 33, kz = 64;
        tuba(K, P, x0, x1, z0, z1, 10, 0x8a9aa8, 0x4a5058, 0xc8d0d8);
        P.nel(0xe4f2fa, [13, .01, 79], [50, .01, 79], [50, .01, 49], [13, .01, 49]); for (const [z, c] of [[54, 0x2a5ac0], [64, 0xc03030], [74, 0x2a5ac0]]) P.nel(c, [13, .015, z + .15], [50, .015, z + .15], [50, .015, z - .15], [13, .015, z - .15]); P.toru(0x2a5ac0, 31.5, 0, 64, 4, 4, .012, 24); P.toru(0xe4f2fa, 31.5, 0, 64, 3.7, 3.7, .014, 24);
        const laud = (a, b, c, d) => { P.kast(0xf4f4f0, a, 0, b, c, 1, d); P.kast(0xc03030, a - .02, .95, b - .02, c + .02, 1.08, d + .02); K.takista(a, 0, b, c, 1.1, d); };
        laud(12.8, 48.8, 50.2, 49); laud(12.8, 79, 50.2, 79.2); laud(12.8, 49, 13, 79); laud(50, 49, 50.2, 62); laud(50, 66, 50.2, 79);
        for (const [z, d] of [[z0 + .05, 0], [z1 - .05, PI]]) P.silt(MS, C.uisk, 31, 5.5, z, d, 14, 1.75);
        for (const x of [13, 49]) { P.kast(0xc03030, x, 0, 63 - 1.5, x + 1.2, .06, 63 + 1.5); }
        P.kast(0xd03030, 13.3, 0, 62.4, 13.4, 1.2, 65.6); for (let z = 62.4; z < 65.7; z += .53) P.kast(0xf0f0f0, 13.3, 0, z, 13.36, 1.2, z + .04);
        uks(P, 59.95, 64, -H2); K.uks(59.4, 64, -H2, { to: 'keskus', label: 'Mine halli tagasi', w: 2 });
        P.kast(0x8a5a30, 56, 0, 51, 57, 1.05, 58); P.kast(0x5a3a1c, 58.8, 0, 50, 59.6, 2.4, 59); for (let z = 51; z < 58.6; z += .8) for (const y of [.7, 1.4, 2.1]) { P.kast(0x23262c, 58.6, y, z, 58.8, y + .25, z + .45); P.kast(0xc8ccd0, 58.6, y - .06, z, 58.75, y, z + .5); } K.takista(56, 0, 51, 57, 1.1, 58); K.takista(58.8, 0, 50, 59.6, 2.4, 59);
        const mees = K.inimene({ x: 57.9, z: 54.5, a: -H2, nimi: 'uisulaenutaja', pose: 'seisab', look: { top: 0x1d4a7a }, jutt: ['number nelikümmend neli on märg', 'kiiver tasub pähe panna', 'jää on külm, igas kohas', 'piruett on omal vastutusel'] });
        K.tegu({ id: 'uisud', x: 54.8, z: 54.5, r: 1.6, label: () => K.o.uisud ? 'Anna uisud tagasi' : 'Laena uisud, 3 €', on: () => !K.G.P?.sc, fn: () => { if (K.o.uisud) { K.o.uisud = 0; g.say(mees, 'haisevad nagu ennegi'); return; } if (!K.G.maksa(3)) return g.say(mees, 'sokkidega ka ei lase'); K.o.uisud = 1; g.heli('cash'); g.say(mees, 'vasak on natuke parem jalg'); } });
        let soit = null;
        const ring = t => { const a = t * .55, x = 31.5 + Math.sin(a) * 14, z = 64 + Math.cos(a) * 11; return [x, z, Math.atan2(Math.cos(a) * 14, -Math.sin(a) * 11), 0]; };
        const uisk = (m, t) => { if (!m.body) return; m.body.rotation.x = .3; const s = Math.sin(t * 5); m.armL?.rotation.set(s * .7, 0, .5); m.armR?.rotation.set(-s * .7, 0, -.5); };
        K.tick(dt => { if (!soit) return; if (K.G.P.sc !== soit.sc) { soit = null; return; } soit.samm(dt); if (soit.t > 22) { soit = null; maha(K); g.punkt(100, 'uisutasid ringi püsti'); } });
        K.tegu({ id: 'uisuta', x: 51.6, z: 64, r: 2, label: 'Mine jääle uisutama', on: () => !K.G.P?.sc, fn: () => { if (!K.o.uisud) return g.say(mees, 'enne uisud, siis jää'); soit = sõida(K, ring, uisk); g.mina('ÄRGE PIDURDAGE MIND', 2); } });
        K.tegu({ id: 'piruett', sc: 1, label: 'Tee piruett', on: () => !!soit, fn: () => { soit = null; maha(K); g.heli('trip'); g.mina(g.kord('pir', ['AI, tagumik', 'see oli pool piruetti ja terve kukkumine', 'kohtunik annaks ühe punkti'])); g.punkt(60, 'tegid jääl pirueti'); } });
        K.tegu({ id: 'maha', sc: 1, label: 'Tule jäält ära', on: () => !!soit, fn: () => { soit = null; maha(K); g.mina('maapind, lõpuks'); } });
        const uisutajad = [0x8a2a6a, 0x2a7a4a].map((c, i) => { const k = K.inimene({ x: kx, z: kz, a: 0, nimi: i ? 'väike Mari' : 'hokivanamees', pose: 'seisab', look: { top: c, age: i ? 20 : 60 }, jutt: i ? ['vaata, ma sõidan tagurpidi', 'ära jää ette'] : ['mina olin kunagi ründaja', 'põlv ei ole enam see'] }); return k; });
        let t = 0; K.tick(dt => { t += dt; uisutajad.forEach((k, i) => { const o = k?.g || k; if (!o?.position) return; const a = t * (.35 + i * .12) + i * 3, rx = 9 + i * 7, rz = 7 + i * 5; o.position.set(31.5 + Math.sin(a) * rx, 0, 64 + Math.cos(a) * rz); o.rotation.y = Math.atan2(Math.cos(a) * rx, -Math.sin(a) * rz); if (k.p) { const [X, Z] = K.linna(o.position.x, o.position.z); k.p.set(X, K.raam.y, Z); } }); });
        for (let i = 0; i < 3; i++) { const z = 80.2 + i * .5; P.kast(0x8a6a48, 15, i * .3, z, 48, .3 + i * .3, z + .5); } K.takista(15, 0, 80.2, 48, 1.2, 81.7);
        P.kast(0x2a5ac0, 52, 0, 74, 55, 1.4, 79); P.kast(0xf4f4f0, 52.5, 1.4, 74.5, 54.5, 2.2, 76.5); for (const x of [52, 54.7]) for (const z of [74.5, 78]) P.kast(0x1a1a1c, x, 0, z, x + .3, .7, z + .8); K.takista(52, 0, 74, 55, 2.2, 79);
        K.tegu({ id: 'jaamasin', x: 53.5, z: 72.6, r: 1.6, label: 'Näpi jäämasinat', fn: () => { g.heli('crank'); g.mina(g.kord('jm', ['võtmed pole ees, kahju', 'see sõidab kuus kilomeetrit tunnis', 'juht tuleb, jooks'])); g.punkt(20, 'istusid peaaegu jäämasinasse'); } });
        K.valgus(31, 8.5, 64, 0xf0f8ff, 18, 40); K.valgus(55, 6, 60, 0xfff0d8, 8, 18); P.lopp();
      } },
      kino: { h: 7, valgus: { taevas: 0x8a7aa0, maa: 0x40202a }, tee(K) {
        pildid(K); const P = Pen(K), g = G(K);
        tuba(K, P, 112, 140, 52, 80, 7, 0x3a2030, 0x2a2028, 0x14101a);
        P.silt(0x111114, undefined, 139.95, 1, 66, -H2, 17, 5.6);
        const ekraan = [0, 1, 2].map(i => { const m = new T.PlaneGeometry(16, 5), a = m.attributes.uv, u = C.ekraan[i]; a.setXY(0, ...u[3]); a.setXY(1, ...u[2]); a.setXY(2, ...u[0]); a.setXY(3, ...u[1]); const q = K.mesh(m, MS, 139.9, 3.8, 66); q.rotation.y = -H2; K.lahti(q); return q; });
        const film = () => K.o.film || 0, naita = () => ekraan.forEach((q, i) => q.visible = i == film()); naita();
        for (let r = 0; r < 5; r++) for (let j = 0; j < 12; j++) { if (j == 5 || j == 6) continue; const x = 120 + r * 3, z = 58 + j * 1.3; P.kast(0x8a1f2a, x - .1, 0, z - .5, x + .55, .45, z + .5); P.kast(0x6a151e, x - .3, .45, z - .5, x - .1, 1.15, z + .5); }
        for (let r = 0; r < 5; r++) for (const [a, b] of [[57.5, 64], [66.8, 73]]) K.takista(119.7 + r * 3, 0, a, 120.55 + r * 3, 1.1, b);
        for (const [r, z] of [[0, 62], [2, 62], [2, 68.4], [4, 70]]) K.iste(120.2 + r * 3, z, H2);
        uks(P, 112.05, 66, H2); K.uks(112.6, 66, H2, { to: 'keskus', label: 'Mine halli tagasi', w: 2 });
        K.asi('kassa', 115, 55.5, 0); const mees = K.inimene({ x: 115, z: 54, a: 0, nimi: 'kinopiletöör', pose: 'seisab', look: { top: 0xa02028 }, jutt: ['telefonid vaikseks', 'popkorni põrandale ei puista', 'film algab, kui algab', 'eelmine seanss magas kõik'] });
        K.tegu({ id: 'popkorn', x: 115, z: 57.4, r: 1.6, label: 'Osta popkorn, 3 €', fn: () => { if (!K.G.maksa(3)) return g.say(mees, 'lõhna eest ei küsi'); g.heli('cash'); ese(K, 'popkorn', 'popkorn', 0xf0d878, .16, .2, 1); g.say(mees, 'suur ämber, ikka'); } });
        K.tegu({ id: 'kanal', x: 135, z: 66, r: 3, label: 'Vaheta filmi', fn: () => { K.o.film = (film() + 1) % 3; naita(); g.heli('open'); g.mina(['see on see õudukas', 'oo, armastusfilm', 'saun kolmes mõõtmes'][film()]); g.punkt(10, 'vahetasid filmi'); } });
        K.tegu({ id: 'vaata', x: 117.6, z: 66, r: 1.8, label: 'Vaata filmi', fn: () => { g.mina('vait, algab', 1.8); g.hiljem(2.2, () => g.mina([['ÕLU TULEB, JOOSE', 'see oli liiga realistlik'], ['see Opel ei käivitu kunagi', 'ma ei nuta, popkorn läks silma'], ['nii kuum film, võtan särgi ära', 'aur tuli ekraanist välja']][film()][K.o.vaadatud = ((K.o.vaadatud || 0) + 1) % 2], 3)); g.hiljem(4, () => g.punkt(60, 'vaatasid filmi lõpuni')); } });
        K.inimene({ x: 126, z: 68.4, a: H2, nimi: 'vaataja', pose: 'istub', look: { top: 0x40506a }, jutt: ['pssst', 'sa oled ekraani ees', 'ta sureb lõpus'] });
        K.valgus(137, 4, 66, 0xb0c8ff, 10, 22); K.valgus(116, 5, 60, 0xffc890, 8, 18); P.lopp();
      } }
    }
  });
}
