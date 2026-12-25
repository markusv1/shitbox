// Mihkli talumuuseum (Viki): log farm under mossy thatch, the long dwelling with the smoke room and chamber, barns round the yard, sauna with a grass roof, post mill, well sweep, stone fence and the village swing. Frame: the middle of the dwelling, +z south (the door).
{
  const T = THREE, PI = Math.PI, X = -154380, Z = 118691, PUU = 0x8a6a48, TU = 0x4a3420, KIVI = [0x9a958a, 0x827d74, 0xb0a898];
  // outlines from the map, metres from the dwelling: [corners, eaves, ridge, grass, etak]
  const MAJAD = [
    [[[-13.2, -5.3], [13.3, -5.3], [13.3, 4.8], [-13.2, 5]], 2.5, 6.2, 0, 161662],
    [[[15, -25.2], [23, -24.7], [22.3, -12.5], [15, -12.7]], 2.4, 5, 0, 164018],
    [[[-32.2, -34.5], [-25.7, -36.5], [-22.5, -25.2], [-28.7, -23.3]], 2.3, 4.6, 0, 161279],
    [[[-16, -44.5], [-4.2, -46], [-3.5, -39.7], [-15, -38.2]], 2.3, 4.4, 0, 168654],
    [[[13, -53.5], [25.3, -41], [18, -33.7], [5.8, -46.2]], 2.6, 5.6, 0, 155120],
    [[[-58.5, -31], [-52.2, -35], [-47.5, -28], [-53.7, -24]], 2.2, 4.2, 0, 167244],
    [[[-40.7, -6.7], [-32.7, -8.5], [-31.7, -3.5], [-39.7, -1.7]], 2, 3.4, 1, 167245]];
  const kate = (K, roheline) => { const m = K.tex(128, 128, (g, w, h) => { let q = roheline ? 5 : 11; const r = () => (q = q * 16807 % 2147483647) / 2147483647; g.fillStyle = roheline ? '#5c7a32' : '#857c4a'; g.fillRect(0, 0, w, h); const c = roheline ? ['#6e9038', '#4a6628', '#86a04a', '#77702c'] : ['#a8966a', '#5c6a30', '#bcaa7c', '#4e6a2a', '#76863c']; for (let i = 0; i < 900; i++) { g.fillStyle = c[r() * c.length | 0]; g.fillRect(r() * w, r() * h, 2, 4 + r() * 12); } g.fillStyle = 'rgba(40,30,10,.25)'; for (let y = 0; y < h; y += 32) g.fillRect(0, y, w, 4); }); m.map.wrapS = m.map.wrapT = T.RepeatWrapping; m.side = T.DoubleSide; return m; };
  const palk = K => { const m = K.tex(64, 128, (g, w, h) => { for (let y = 0; y < h; y += 16) { g.fillStyle = y % 32 ? '#8a7258' : '#7c664e'; g.fillRect(0, y, w, 16); g.fillStyle = '#b6a488'; g.fillRect(0, y + 2, w, 3); g.fillStyle = '#3c2e20'; g.fillRect(0, y + 13, w, 3); g.fillStyle = '#54432f'; g.fillRect((y * 7) % w, y + 7, 14, 2); } }); m.map.wrapS = m.map.wrapT = T.RepeatWrapping; m.side = T.DoubleSide; return m; };
  const pind = (K, m, pts, uvs) => { const p = [], u = []; for (let i = 1; i + 1 < pts.length; i++) for (const j of [0, i, i + 1]) { p.push(...pts[j]); u.push(...uvs[j]); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); g.computeVertexNormals(); return K.mesh(g, m); };
  function maja(K, [Q, e, hr, muru], M, maa) {
    const D = i => [Q[(i + 1) % 4][0] - Q[i][0], Q[(i + 1) % 4][1] - Q[i][1]], L = i => Math.hypot(...D(i)), pikk = L(0) + L(2) >= L(1) + L(3) ? 0 : 1;
    const c = Q.reduce((s, p) => [s[0] + p[0] / 4, s[1] + p[1] / 4], [0, 0]), y0 = maa(...c), y = y0 + e;
    Q.forEach((a, i) => { const b = Q[(i + 1) % 4], l = L(i); pind(K, M.palk, [[a[0], y0 - 1, a[1]], [b[0], y0 - 1, b[1]], [b[0], y, b[1]], [a[0], y, a[1]]], [[0, -1 / 2.4], [l / 1.2, -1 / 2.4], [l / 1.2, e / 2.4], [0, e / 2.4]]); K.kastR((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.atan2(-(b[1] - a[1]), b[0] - a[0]), l / 2 + .1, .16, y0 - 2, y, null);
      for (const p of [a]) K.box(p[0] - .17, y0 - 1, p[1] - .17, p[0] + .17, y, p[1] + .17, K.mat(TU), false); });
    // thatch: a hipped roof with eaves hanging low
    const o = Q.map(p => { const dx = p[0] - c[0], dz = p[1] - c[1], l = Math.hypot(dx, dz); return [p[0] + dx / l * .8, p[1] + dz / l * .8]; }), j = pikk;
    const ots = i => { const a = o[i], b = o[(i + 1) % 4]; return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; };
    const A = ots((j + 3) % 4), B = ots((j + 1) % 4), len = Math.hypot(B[0] - A[0], B[1] - A[1]), k = Math.min(.28, 3 / len), r1 = [A[0] + (B[0] - A[0]) * k, y0 + hr, A[1] + (B[1] - A[1]) * k], r2 = [B[0] - (B[0] - A[0]) * k, y0 + hr, B[1] - (B[1] - A[1]) * k], P3 = i => [o[i % 4][0], y - .25, o[i % 4][1]];
    const m = muru ? M.muru : M.olg, S = len / 3, H = (hr - e) / 2;
    pind(K, m, [P3(j), P3(j + 1), r2, r1], [[0, 0], [S, 0], [S * (1 - k), H], [S * k, H]]);
    pind(K, m, [P3(j + 2), P3(j + 3), r1, r2], [[0, 0], [S, 0], [S * (1 - k), H], [S * k, H]]);
    pind(K, m, [P3(j + 1), P3(j + 2), r2], [[0, 0], [2.5, 0], [1.25, H]]); pind(K, m, [P3(j + 3), P3(j), r1], [[0, 0], [2.5, 0], [1.25, H]]);
    const ax = r2[0] - r1[0], az = r2[2] - r1[2], rl = Math.hypot(ax, az), h = Math.atan2(-az, ax);
    K.kastR((r1[0] + r2[0]) / 2, (r1[2] + r2[2]) / 2, h, rl / 2 + .2, .22, y0 + hr - .16, y0 + hr + .12, K.mat(muru ? 0x4a6628 : 0x5e6a30), false);
    for (let i = 1; i < rl; i += 1.1) { const x = r1[0] + ax * i / rl, z = r1[2] + az * i / rl; for (const s of [-1, 1]) K.kastR(x, z, h + s * .7, .06, .5, y0 + hr + .02, y0 + hr + .18, K.mat(TU), false); }
  }
  // a door and small windows painted on the side of a house that looks towards d
  const aken = (K, x, z, a, y) => { K.kastR(x, z, a, .45, .03, y + .9, y + 1.6, K.mat(0xe8e2d0), false); K.kastR(x + Math.sin(a) * .03, z + Math.cos(a) * .03, a, .36, .02, y + .97, y + 1.53, K.mat(0x2a3844), false); K.kastR(x + Math.sin(a) * .05, z + Math.cos(a) * .05, a, .025, .02, y + .97, y + 1.53, K.mat(0xe8e2d0), false); };
  const uksjoon = (K, x, z, a, y) => { K.kastR(x, z, a, .65, .04, y, y + 2.1, K.mat(TU), false); K.kastR(x + Math.sin(a) * .03, z + Math.cos(a) * .03, a, .52, .03, y, y + 2, K.mat(0x3a6a5a), false); K.kastR(x + Math.sin(a) * .07 + Math.cos(a) * .3, z + Math.cos(a) * .07 - Math.sin(a) * .3, a, .05, .03, y + 1, y + 1.1, K.mat(0x222222), false); };
  // the village swing: one stands on the board and pushes
  function kiik(K, x, z, y) {
    const L = 3.6, P = y + 4.3, G = () => K.G, o = new T.Group(); o.position.set(x, P, z); K.g.add(o); K.lahti(o);
    const lisa = (w, h, d, c, px, py, pz) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), K.mat(c)); m.position.set(px, py, pz); o.add(m); };
    for (const u of [-.85, .85]) for (const w of [-.45, .45]) lisa(.1, L, .1, PUU, u, -L / 2, w);
    lisa(2, .12, 1.2, 0xa8845a, 0, -L, 0); for (const w of [-.45, .45]) lisa(1.8, .07, .07, PUU, 0, -L + 1.1, w);
    for (const u of [-1.35, 1.35]) { for (const w of [-1, 1]) { const m = K.mesh(new T.BoxGeometry(.24, 4.75, .24), K.mat(TU), x + u, y + 2.15, z + w * .85); m.rotation.x = -w * .375; } K.takista(x + u - .15, y - 1, z - 1.75, x + u + .15, y + 1.2, z - 1.35); K.takista(x + u - .15, y - 1, z + 1.35, x + u + .15, y + 1.2, z + 1.75); }
    K.box(x - 1.6, P - .12, z - .14, x + 1.6, P + .14, z + .14, K.mat(TU), false);
    let q = null, th = 0, v = 0, rekord = 0;
    const koht = () => { const c = G().koht(K, x, z - Math.sin(th) * L, PI, P - Math.cos(th) * L + .06); q.x = c.x; q.y = c.y; q.z = c.z; q.face = c.face; };
    const maha = () => { const s = q, g = G(); q = null; if (!s || g.P.sc !== s) return; g.P.sc = null; g.P.p.set(s.out[0], s.out[1], s.out[2]); g.P.v.set(0, 0, 0); };
    K.tick((dt, t) => {
      if (q && G().P.sc !== q) q = null;
      dt = Math.min(dt, .05); v += -9.8 / L * Math.sin(th) * dt; v *= 1 - dt * (q ? .04 : .5); th += v * dt; if (!q && Math.abs(th) + Math.abs(v) < .02) th = v = 0;
      o.rotation.x = th; if (q) koht();
    });
    K.tegu({ id: 'kiigele', x, z: z + 1.6, y, r: 1.8, label: 'Astu kiigele', fn: () => { const g = G(); if (g.P.sc || q) return; const c = g.koht(K, x, z + 2.3, PI, y), d = g.koht(K, x, z, PI / 2, y); th = -.25; v = 0; q = g.P.sc = { x: c.x, y: c.y, z: c.z, face: c.face, out: [c.x, c.y, c.z, c.face], cam: [d.face, .12, 8], pose: (m, t) => { g.pose(m, t, 0); m.armL.rotation.set(-1.2, 0, .3); m.armR.rotation.set(-1.2, 0, -.3); } }; koht(); g.say(g.P, 'külakiik. hoidke mind', 2.4); } });
    K.tegu({ id: 'hoogu', sc: 1, x, z, label: 'Anna hoogu', on: () => !!q && G().P.sc === q, fn: () => { const g = G(); v += (v < 0 ? -1 : 1) * .55; if (Math.abs(v) > 2.2) v = Math.sign(v) * 2.2; g.fx('swing'); const k = Math.abs(th) + Math.abs(v) / 2; if (k > 1 && !rekord) { rekord = 1; g.say(g.P, 'ÜLE VÕLLI KOHE', 2.4); if (!K.o.kiik) { K.o.kiik = 1; g.add(120, 'kiikusid Mihkli külakiigel'); } } else g.say(g.P, K.pick(['veel veel veel', 'kõht jäi alla maha', 'vanasti siin kositi', 'õlu loksub']), 1.6); } });
    K.tegu({ id: 'maha', sc: 1, x, z, label: 'Tule kiigelt maha', on: () => !!q && G().P.sc === q, fn: maha });
  }
  Koht({
    id: 'mihkli_saaremaa_muuseum', nimi: 'Mihkli talumuuseum (Viki)', x: X, z: Z, a: 0, r: 72, kaugus: 420, etak: MAJAD.map(m => m[4]), takso: [-154368, 118729, PI],
    valis(K) {
      const g0 = World.ground(X, Z), maa = (x, z) => World.ground(X + x, Z + z) - g0, M = { olg: kate(K, 0), muru: kate(K, 1), palk: palk(K) };
      for (const m of MAJAD) maja(K, m, M, maa);
      const y = maa(0, 6);
      uksjoon(K, 6.7, 5.02, 0, maa(6.7, 5)); for (const x of [-9, -3, 2, 10.5]) aken(K, x, 5.05 - (x + 13.2) * .0075, 0, maa(x, 5));
      for (const x of [-9, 0, 9]) aken(K, x, -5.37, PI, maa(x, -5));
      K.uks(6.7, 5.1, 0, { to: 'tuba', label: 'Astu rehemajja', w: 1.4, y: maa(6.7, 5) });
      uksjoon(K, 14.94, -18, -PI / 2, maa(15, -18)); uksjoon(K, -25.5, -24.2, .3, maa(-25.5, -24)); uksjoon(K, -9.3, -38.9, .13, maa(-9, -39)); uksjoon(K, 11.9, -40, -.79, maa(12, -40)); uksjoon(K, -35.7, -2.58, .22, maa(-35.7, -2.6));
      const s = K.silt('MIHKLI TALUMUUSEUM\nViki küla', 2.6, .8, { bg: '#5a3c22', fg: '#f4ead0' }); s.position.set(1.6, maa(1.6, 13) + 1.5, 13.02); for (const u of [.4, 2.8]) K.box(u - .07, maa(u, 13) - .5, 12.9, u + .07, maa(u, 13) + 1.95, 13, K.mat(TU)); 
      // the stone fence, open where the road comes in
      let q = 3; const R = () => (q = q * 16807 % 2147483647) / 2147483647;
      for (const [a, b] of [[[-42, 14], [-2, 14]], [[18, 11], [30, -4]], [[30, -4], [31, -30]]]) { const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / .75); for (let i = 0; i <= n; i++) { const x = a[0] + (b[0] - a[0]) * i / n, z = a[1] + (b[1] - a[1]) * i / n, gy = maa(x, z), r = .4 + R() * .12, k = K.mesh(new T.IcosahedronGeometry(r, 0), K.mat(KIVI[i % 3]), x, gy + .22, z); k.scale.y = .75; if (i % 2 == 0) K.mesh(new T.IcosahedronGeometry(.27, 0), K.mat(KIVI[(i + 1) % 3]), x, gy + .65, z); K.ring(x, z, .45, gy - 1, gy + .85); } }
      kiik(K, 1, -22, maa(1, -22));
      // the post mill: the body on its trestle, four sails going slowly
      { const x = -15, z = -17, gy = maa(x, z), P = LAAS.pliiats(K); P.toru(0x8d8a80, x, gy - .5, z, 1.7, 1.4, 1.2, 8); P.toru(TU, x, gy + .6, z, .35, .35, 1.8, 6); P.kast(0x7c6448, x - 1.4, gy + 2.2, z - 1.5, x + 1.4, gy + 5, z + 1.5); for (const s of [-1, 1]) P.nel(0x6a5a3a, [x, gy + 6.3, z - 1.75], [x, gy + 6.3, z + 1.75], [x + s * 1.65, gy + 4.9, z + 1.75], [x + s * 1.65, gy + 4.9, z - 1.75]); for (const w of [-1.5, 1.5]) P.kolm(0x7c6448, [x - 1.4, gy + 5, z + w], [x + 1.4, gy + 5, z + w], [x, gy + 6.3, z + w]); P.kast(TU, x - .35, gy + 2.3, z + 1.5, x + .35, gy + 3.9, z + 1.53); P.lopp(); K.ring(x, z, 1.8, gy - 1, gy + 3);
        const t = new T.Group(); t.position.set(x, gy + 4.6, z + 1.85); K.g.add(t); K.lahti(t);
        for (let i = 0; i < 4; i++) { const h = new T.Group(); h.rotation.z = i * PI / 2; t.add(h); for (const [w, l, px, py, c] of [[.1, 4.2, 0, 2.1, TU], [.8, 3, .42, 2.6, 0xc8b490]]) { const m = new T.Mesh(new T.BoxGeometry(w, l, .05), K.mat(c)); m.position.set(px, py, 0); h.add(m); } }
        let kiirus = .35; K.tick(dt => { t.rotation.z += dt * kiirus; kiirus += (.35 - kiirus) * Math.min(1, dt * .3); });
        LAAS.tegu(K, 'veski', x, z + 3.4, 'Lükka veskitiiba', () => { kiirus = 1.6; K.G.fx('swing'); LAAS.ytle(K, 'veski', ['jahvatab tühja, nagu mina', 'tiib tõstis peaaegu taevasse', 'tuul oleks ise ka saanud']); }, { y: maa(x, z + 3.4) }); }
      // the well with its sweep
      { const x = 9, z = -15, gy = maa(x, z), P = LAAS.pliiats(K); P.kast(0x7c6448, x - .6, gy - .5, z - .6, x + .6, gy + .85, z + .6); P.kast(0x1c2c34, x - .45, gy + .851, z - .45, x + .45, gy + .86, z + .45); P.kast(TU, x + 2.4, gy - .5, z - .1, x + 2.62, gy + 3.2, z + .1); P.lopp(); K.takista(x - .6, gy - 1, z - .6, x + .6, gy + .85, z + .6); K.takista(x + 2.4, gy - 1, z - .1, x + 2.62, gy + 3.2, z + .1);
        const v = K.mesh(new T.BoxGeometry(6, .12, .12), K.mat(PUU), x + 2, gy + 3.5, z); v.rotation.z = -.3; K.box(x - .9, gy + 1.5, z - .015, x - .87, gy + 4.35, z + .015, K.mat(TU), false); K.box(x - 1.05, gy + 1.2, z - .17, x - .72, gy + 1.55, z + .17, K.mat(0x8a5a30), false);
        LAAS.tegu(K, 'kaev', x, z + 1.3, 'Joo kaevust', () => { K.G.fx('gulp'); LAAS.ytle(K, 'kaev', ['külm vesi, hambad valutavad', 'konn vaatas alt üles', 'parem kui linna kraanist']); }, { y: gy }); }
      for (const [x, z, a] of [[-6, 6.2, 0], [-9, -30, PI / 2]]) { K.asi('talu_pink', x, z, a, { y: maa(x, z) }); }
      K.asi('puuriit', -20, -3, PI / 2, { y: maa(-20, -3) });
      K.inimene({ x: 4.2, z: 7.4, y: maa(4.2, 7.4), a: -.2, nimi: 'perenaine Linda', pose: 'seisab', jutt: ['tere tulemast Mihklile', 'katus on õlgedest ja samblast. ära süüta', 'kiik on õues, kukud ise vastutad', 'rehetoas on soe ja suitsune', 'siin elati mitu põlve, keegi ei kurtnud wifi üle'], look: { top: 0xe8e0d0, hair: 0x8a6a40, woman: true, age: 55, pants: 0x9a3a2a } });
      LAAS.tegu(K, 'katus', -12, 7.5, 'Vaata katust', () => LAAS.ytle(K, 'katus', ['katusel kasvab rohkem kui minu aias', 'sammal nagu vaip. roheline', 'lammas oleks seal õnnelik']), { y: maa(-12, 7.5), r: 1.8 });
    },
    sees: {
      tuba: { h: 2.8, tee(K) {
        const G = () => K.G, x0 = -12.7, x1 = 12.8, z0 = -4.8, z1 = 4.5, PM = palk(K), S = K.mat(0x8a7458);
        K.box(x0, -.2, z0, 2, 0, z1, K.mat(0x6e5a44), false); K.box(2, -.2, z0, x1, 0, z1, K.mat(0x9a7a54), false); K.pind(x0, z0, x1, z1, 0); K.box(x0, 2.8, z0, x1, 2.95, z1, K.mat(0x3a2c1e), false);
        for (const [a, b, c, d] of [[x0, z0, x1, z0], [x1, z0, x1, z1], [x1, z1, x0, z1], [x0, z1, x0, z0]]) { const l = Math.hypot(c - a, d - b); pind(K, PM, [[a, 0, b], [c, 0, d], [c, 2.8, d], [a, 2.8, b]], [[0, 0], [l / 1.2, 0], [l / 1.2, 1.17], [0, 1.17]]); K.kastR((a + c) / 2, (b + d) / 2, Math.atan2(-(d - b), c - a), l / 2 + .2, .12, -1, 3, null); }
        K.sein(2, z0, 2, z1, { h: 2.8, t: .25, m: S, uks: [[6.6, 1.3]] });
        for (let x = x0 + 2; x < x1; x += 3.6) K.box(x, 2.55, z0, x + .2, 2.8, z1, K.mat(0x2e2216), false);
        K.box(6.1, 0, z1 - .08, 7.3, 2.1, z1 - .02, K.mat(TU), false); K.uks(6.7, z1 - .15, PI, { to: null, label: 'Mine õue', w: 1.3 });
        for (const [x, z, a] of [[-7, z1 - .05, PI], [-2, z1 - .05, PI], [10.4, z1 - .05, PI], [6, z0 + .05, 0], [10, z0 + .05, 0]]) { K.kastR(x, z, a, .45, .02, 1, 1.7, K.mat(0xe8e2d0), false); K.kastR(x, z + Math.cos(a) * .02, a, .36, .02, 1.07, 1.63, K.mat(0xbfe0f0, { emissive: 0x607888 }), false); }
        // the smoke room: the big stove, grain, hand mill, cradle
        K.asi('talu_reheahi', -11.2, -3.4, 0); K.asi('talu_parred', -5, -2, 0, { y: 2.05 }); K.asi('talu_veski', -6, 1.2, 0); K.asi('talu_salv', -2, -4.2, 0); K.asi('talu_salv', -.4, -4.2, 0, { v: 2 }); K.asi('talu_hall', -9.5, 1.5, PI / 2); K.asi('talu_riistad', -12.55, 2, PI / 2); K.asi('talu_kott', 1, 3.6, PI); K.asi('talu_pink', -8, -3.9, 0); K.iste(-8, -3.9, 0, { h: .46 });
        K.valgus(-10.5, 1, -2.4, 0xff8a30, 8, 8); K.valgus(-4, 2.3, .5, 0xffd8a0, 6, 10);
        // the chamber: table, bed, chest, shelf with jars
        K.asi('laud', 7.5, -1.5, 0, { w: 1.8 }); for (const d of [-.85, .85]) { K.asi('talu_pink', 7.5, -1.5 + d, d < 0 ? 0 : PI); K.iste(7.5, -1.5 + d, d < 0 ? 0 : PI, { h: .46 }); }
        K.asi('voodi', 11.5, -3.4, 0); K.asi('talu_kirst', 4, -4.35, 0); K.asi('talu_purgid', 12.55, 1.5, -PI / 2); K.asi('talu_ratas', 3.2, 3.7, PI);
        K.valgus(8, 2.4, -.5, 0xffe2b0, 9, 10);
        K.box(7.3, .75, -1.6, 7.7, .98, -1.35, K.mat(0x7a5230), false); K.box(6.9, .76, -1.7, 7.2, .86, -1.3, K.mat(0x4a2e1a), false);
        const memm = K.inimene({ x: -8.6, z: -1.8, a: -.9, nimi: 'vanaema Mall', pose: 'tootab', jutt: ['reheahju taga magas terve pere', 'suits läks uksest välja, kui tahtis', 'vili kuivab, mina kuivan, kõik kuivab', 'häll kriiksub, laps on suureks kasvanud'], look: { top: 0x5a4a6a, hair: 0xd8d4cc, woman: true, age: 78, pants: 0x3a2a22 } });
        const tegu = (id, x, z, label, read, fx, p) => LAAS.tegu(K, id, x, z, label, () => { if (fx) G().fx(fx); LAAS.ytle(K, id, read); if (p && !K.o['p' + id]) { K.o['p' + id] = 1; G().add(p[0], p[1]); } }, { r: 1.3 });
        tegu('veski', -6, 2.2, 'Keera käsikivi', ['jahu tuleb, käsi läheb', 'kaks ringi ja ma olen läbi', 'Saaremaa trenažöör'], 'clank', [30, 'jahvatasid käsikiviga']);
        tegu('hall', -8.6, 1.5, 'Kiiguta hälli', ['tasa, hällis on kott kartuleid', 'kriuks kriuks', 'uni tuli mulle endale'], 'pick');
        tegu('ahi', -10, -2.3, 'Soojenda käsi', ['soe nagu saun', 'habe läks kärssama', 'siit ma ei lahku'], 'pick');
        tegu('kali', 7.5, .2, 'Joo kalja', ['koduse kalja mull läks ninna', 'hapu ja hea', 'perenaine vaatab, joon lõpuni'], 'gulp', [20, 'jõid Mihkli kalja']);
        tegu('leib', 6, -1.5, 'Võta leiba', ['must leib ja soolasilk', 'silk vaatas vastu', 'kõht sai täis, rahakott ei tea'], 'gulp');
        void memm;
      } }
    }, tapp: []
  });
}
