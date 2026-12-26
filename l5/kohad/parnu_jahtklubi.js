// Pärnu jahtklubi ja sadam at the river mouth: the club restaurant and the low club house on their real outlines, a jetty with moored yachts and a boat ride on the river. Frame: between the houses and the quay, +z south.
{
  const T = THREE, PI = Math.PI, VA = 0xf0eee6, SI = 0x2a4a6a, KL = 0x4a7890, PU = 0x8a5c36, HA = 0x55595f;
  const REST = [[20.5, -2.7], [24, 2.8], [33, -2.7], [34.5, -8.2], [27.8, -19.5], [40.8, -27.5], [51.5, -9.7], [47.3, 5.8], [35.3, 19.8], [28.8, 23.8], [15, .8]], KLUBI = [[23.8, 15.3], [-2.2, 31], [-10.2, 18], [15.8, 2.3]];
  // the jetty: root on the shore, out along (NX, NZ); u across, w along
  const A = Math.atan2(-.42, -.907), C = Math.cos(A), S = Math.sin(A), P = (u, w) => [-14 + u * C + w * S, -28.5 - u * S + w * C];
  const silt = (K, s, w, h, x, y, z, a = 0, o) => { const m = K.silt(s, w, h, o); m.position.set(x, y, z); m.rotation.y = a; K.g.add(m); return m; };
  const sees = (Q, x, z) => { let s = false; for (let i = 0, j = Q.length - 1; i < Q.length; j = i++) { const [ax, az] = Q[i], [bx, bz] = Q[j]; if (az > z != bz > z && x < (bx - ax) * (z - az) / (bz - az) + ax) s = !s; } return s; };
  const serv = (Q, i) => { const [ax, az] = Q[i], [bx, bz] = Q[(i + 1) % Q.length], L = Math.hypot(bx - ax, bz - az), a = Math.atan2(-(bz - az), bx - ax), mx = (ax + bx) / 2, mz = (az + bz) / 2; let nx = Math.sin(a), nz = Math.cos(a); if (sees(Q, mx + nx * .4, mz + nz * .4)) { nx = -nx; nz = -nz; } return { ax, az, bx, bz, L, a, mx, mz, nx, nz, o: Math.atan2(nx, nz) }; };
  const maja = (K, Q, H, sein, korrused, lahe) => {
    Q.forEach((_, i) => {
      const e = serv(Q, i);
      K.kastR(e.mx - e.nx * .2, e.mz - e.nz * .2, e.a, e.L / 2, .2, -.6, H, K.mat(sein), lahe);
      if (!lahe) return;
      for (const y of korrused) K.kastR(e.mx, e.mz, e.a, e.L / 2 - .7, .04, y, y + 1.9, K.mat(KL, { emissive: 0x1a2c38 }), false);
      K.kastR(e.mx, e.mz, e.a, e.L / 2 + .1, .18, H - .35, H + .2, K.mat(SI), false);
    });
    const g = new T.ShapeGeometry(new T.Shape(Q.map(([x, z]) => new T.Vector2(x, -z)))); g.rotateX(-PI / 2); K.mesh(g, K.mat(0x5a6068), 0, H, 0);
  };
  const hooned = (K, lahe) => { maja(K, REST, 14, VA, [1, 4.4, 7.8, 11.2], lahe); maja(K, KLUBI, 7, 0xb8c8d4, [1, 4], lahe); };
  const jaht = (K, x, y, z, a, col) => {
    const g = new T.Group(); g.position.set(x, y, z); g.rotation.y = a; K.g.add(g); K.lahti(g);
    const M = (geo, c, px, py, pz) => { const m = new T.Mesh(geo, K.mat(c, { side: T.DoubleSide })); m.position.set(px, py, pz); g.add(m); return m; };
    M(new T.BoxGeometry(2, .7, 4.6), col, 0, .1, -.4); M(new T.ConeGeometry(1, 1.9, 4, 1).rotateY(PI / 4).scale(1.41, 1, .5).rotateX(PI / 2), col, 0, .1, 2.85); M(new T.BoxGeometry(1.8, .08, 4.4), PU, 0, .48, -.4);
    return { g, M };
  };

  Koht({
    id: 'parnu_jahtklubi', nimi: 'Pärnu jahtklubi ja sadam', x: -13420, z: 116170, a: 0, r: 150, kaugus: 400, etak: [86736, 86945], takso: [-13373, 116189, -2.3],
    valis(K) {
      const G = () => K.G, o = K.o, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      const vy = (() => { const [x, z] = P(0, 30), w = W?.vesi?.(...K.linna(x, z)); return w == null ? maa(x, z) + 1.4 : w - K.g.position.y; })();
      const vesi = w => { const [x, z] = P(0, w), v = W?.vesi?.(...K.linna(x, z)); return v == null ? vy : v - K.g.position.y; }, h0 = maa(...P(0, -7)), h = Math.max(h0, vesi(-1) - .15, vesi(0) - .25, vy + .45);
      hooned(K, 1);
      // the restaurant door and signs
      const nx = .754, nz = .656, U = .855;
      K.kastR(41.3 + nx * .02, 12.8 + nz * .02, U, 1.3, .1, 0, 2.7, K.mat(0x1d2a34), false);
      silt(K, 'RESTORAN PADI', 6, .8, 41.3 + nx * .3, 3.55, 12.8 + nz * .3, U, { bg: '#2a4a6a', fg: '#ffffff' });
      K.uks(41.3 + nx * .25, 12.8 + nz * .25, U, { to: 'restoran', label: 'Mine restorani', w: 2.4 });
      for (const i of [1, 2]) { const e = serv(KLUBI, i == 1 ? 0 : 2); silt(K, 'PÄRNU JAHTKLUBI', 11, 1.1, e.mx + e.nx * .25, 5.95, e.mz + e.nz * .25, e.o, { bg: '#ffffff', fg: '#2a4a6a' }); }
      // the jetty
      const pikk = (u0, w0, u1, w1) => { const u = (u0 + u1) / 2, w = (w0 + w1) / 2, [x, z] = P(u, w); K.kastR(x, z, A, (u1 - u0) / 2, (w1 - w0) / 2, h - .2, h, K.mat(0x9a7a52), false); };
      pikk(-1.5, -2, 1.5, 23); pikk(-7, 23, 7, 27);
      for (let w = -7; w < -2; w += .5) { const [x, z] = P(0, w + .25); K.kastR(x, z, A, 1.5, .25, Math.min(h0, h) - .8, h0 + (h - h0) * (w + 7.5) / 5, K.mat(0x9a7a52), false); }
      const tekk = (x, z) => { const dx = x + 14, dz = z + 28.5, u = dx * C - dz * S, w = dx * S + dz * C; return Math.abs(u) <= 1.5 && w >= -7 && w < -2 ? h0 + (h - h0) * (w + 7) / 5 : Math.abs(u) <= 1.5 && w >= -2 && w <= 23.1 || Math.abs(u) <= 7 && w >= 23 && w <= 27 ? h : -1e9; };
      { const q = [P(-7, -7), P(7, -7), P(-7, 27), P(7, 27)]; K.pind(Math.min(...q.map(p => p[0])), Math.min(...q.map(p => p[1])), Math.max(...q.map(p => p[0])), Math.max(...q.map(p => p[1])), tekk); }
      const reel = (u0, w0, u1, w1) => { const [ax, az] = P(u0, w0), [bx, bz] = P(u1, w1), L = Math.hypot(bx - ax, bz - az), a = Math.atan2(-(bz - az), bx - ax); K.kastR((ax + bx) / 2, (az + bz) / 2, a, L / 2, .06, h + .92, h + 1, K.mat(VA), false); for (let j = 0, n = Math.ceil(L / 2); j <= n; j++) K.kastR(ax + (bx - ax) * j / n, az + (bz - az) * j / n, a, .05, .05, h - 1.6, h + 1, K.mat(HA), false); K.kastR((ax + bx) / 2, (az + bz) / 2, a, L / 2, .1, h - 1, h + 1.1, null, true); };
      for (const s of [-1, 1]) { reel(s * 1.5, -2, s * 1.5, 23); reel(s * 1.5, 23, s * 7, 23); reel(s * 7, 23, s * 7, 27); } reel(-7, 27, 7, 27);
      // moored yachts with masts
      [[-3.8, 7, VA], [3.8, 9, 0x2a4a6a], [-3.8, 16, 0xc03a30], [3.8, 17, VA], [-10, 25, 0x3f7a5a]].forEach(([u, w, col], i) => { const [x, z] = P(u, w), j = jaht(K, x, vy, z, A + (i % 2 ? PI : 0), col); j.M(new T.CylinderGeometry(.05, .07, 8, 6), 0xd8d8d8, 0, 4.4, .3); j.M(new T.CylinderGeometry(.04, .04, 2.6, 5).rotateX(PI / 2), 0xd8d8d8, 0, 1.6, -1); if (i % 2 == 0) j.M(new T.ConeGeometry(.22, 2.4, 5).rotateX(PI / 2), 0xe8e0d0, 0, 1.75, -1); });
      // the excursion boat
      const PAAT = P(0, 29.3), TEE = [PAAT, [-44, -72], [-52, -96], [-20, -116], [30, -112], [40, -86], [4, -76], [-34, -74], PAAT];
      const b = jaht(K, PAAT[0], vy, PAAT[1], A + PI / 2, VA); b.M(new T.BoxGeometry(1.5, .12, .4), 0x2a4a6a, 0, .9, -1.2); b.M(new T.CylinderGeometry(.03, .03, 1.2, 5), HA, 0, 1.1, 2.6); b.M(new T.PlaneGeometry(.6, .4).rotateY(PI / 2), 0x2f62b0, 0, 1.5, 2.3);
      K.takista(PAAT[0] - .3, vy - 1, PAAT[1] - .3, PAAT[0] + .3, vy, PAAT[1] + .3);
      const PIK = TEE.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - TEE[i][0], p[1] - TEE[i][1]), 0);
      let q = null, l = 0, a = A + PI / 2;
      const koju = () => { q = null; l = 0; a = A + PI / 2; b.g.position.set(PAAT[0], vy, PAAT[1]); b.g.rotation.y = a; };
      const maha = () => { const g = G(), s = q; koju(); if (s && g.P.sc === s) { g.P.sc = null; g.P.p.set(s.out[0], s.out[1], s.out[2]); g.P.v?.set(0, 0, 0); } };
      const kus = () => { let d = l; for (let i = 0; i < TEE.length - 1; i++) { const [ax, az] = TEE[i], [bx, bz] = TEE[i + 1], n = Math.hypot(bx - ax, bz - az); if (d <= n) return [ax + (bx - ax) * d / n, az + (bz - az) * d / n, Math.atan2(bx - ax, bz - az)]; d -= n; } return [PAAT[0], PAAT[1], A + PI / 2]; };
      const istmele = () => { const x = b.g.position.x - Math.sin(a) * 1.2, z = b.g.position.z - Math.cos(a) * 1.2, c = G().koht(K, x, z, a, 0); q.x = c.x; q.z = c.z; q.face = c.face; q.y = K.g.position.y + b.g.position.y + .92; };
      K.tick((dt, t) => {
        if (!q) { b.g.position.y = vy + Math.sin(t * 1.4) * .04; return; }
        const g = G(); if (g.P.sc !== q) return koju();
        l = Math.min(PIK, l + dt * 6.5); const [x, z, s] = kus(); a += Math.atan2(Math.sin(s - a), Math.cos(s - a)) * Math.min(1, dt * 1.6); b.g.position.set(x, vy + Math.sin(t * 2.3) * .08, z); b.g.rotation.y = a; istmele();
        if (l >= PIK) { g.say(g.P, 'kaldal. põlved vesised', 2.6); if (!o.soit) { o.soit = 1; g.add(150, 'sõitsid Pärnu jõel paadiga'); } maha(); }
      });
      const [sx, sz] = P(0, 25.4);
      const kapten = K.inimene({ x: P(-3, 26)[0], z: P(-3, 26)[1], y: h, a: A + PI, nimi: 'kapten Heino', pose: 'seisab', jutt: ['meri on täna sile nagu võileib', 'vesti pole vaja kui ei kuku', 'muul on seal, Kihnu on edasi', 'mootor töötab esmaspäevast reedeni'], look: { top: 0x1f2f4a, hair: 0xd8d8d8, age: 64, hat: 1 } });
      K.tegu({ id: 'paat', x: sx, z: sz, y: h, r: 2, label: 'Sõida paadiga (5 €)', on: () => !G().P.sc, fn: () => {
        const g = G(); if (!g.maksa(5)) return g.say(kapten, 'ujudes saab tasuta', 2.4);
        const [ox, oz] = [sx, sz], c = g.koht(K, ox, oz, A, h); l = 0; a = A + PI / 2;
        q = g.P.sc = { x: c.x, y: c.y, z: c.z, face: c.face, eye: 1, out: [c.x, c.y, c.z, c.face], pose: (m, t) => g.sit(m, t), vaade: cam => { const X = q.x, Z = q.z; cam.position.set(X - Math.sin(q.face) * 7, q.y + 3.2, Z - Math.cos(q.face) * 7); cam.lookAt(X + Math.sin(q.face) * 4, q.y + .4, Z + Math.cos(q.face) * 4); } };
        istmele(); g.say(kapten, 'hoia kinni. millest, pole oluline', 2.8);
      } });
      K.tegu({ id: 'paadist', sc: 1, x: sx, z: sz, label: 'Mine kaldale tagasi', on: () => !!q && G().P.sc === q, fn: maha });
      K.tegu({ id: 'vaata_jahte', x: P(0, 12)[0], z: P(0, 12)[1], y: h, r: 1.6, label: 'Imetle jahte', on: () => !G().P.sc, fn: () => G().say(G().P, K.pick(['see maksab rohkem kui maja', 'Opel ei uju. proovimata', 'mast on kõrge, unistus kõrgem', 'selle nimi on kindlasti Liisa']), 2.4) });
      K.asi('pink', 6, -26, A + PI, { y: maa(6, -26) }); K.asi('tynn', -24, -12, 0, { y: maa(-24, -12) }); K.asi('prygikast', 8, -20, 0, { y: maa(8, -20) });
    },
    kauge(K) { hooned(K, 0); },
    sees: {
      restoran: { h: 3.8, valgus: { taevas: 0xfff2dc, maa: 0x6a5240 }, tee(K) {
        const G = () => K.G, o = K.o, B = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, typeof c == 'number' ? K.mat(c) : c, s), ytle = (w, s) => G().say(w, s, 2.6);
        K.pind(25, 2, 41, 20, 0); for (let i = 0; i < 16; i++) B(25 + i, -.1, 2, 26 + i, 0, 20, i % 2 ? PU : 0x7d5230);
        const m = K.mat(VA, { emissive: 0x17150f });
        for (const [a, b, c, d] of [[25, 2, 41, 2], [25, 20, 41, 20], [25, 2, 25, 20], [41, 2, 41, 20]]) K.sein(a, b, c, d, { m, h: 3.8 });
        B(25, 3.8, 2, 41, 3.9, 20, 0xe8e2d4); for (let x = 29; x < 40; x += 5) B(x - .15, 3.65, 2, x + .15, 3.8, 20, PU);
        // river windows
        for (let z = 4; z < 17; z += 4.2) { B(25.09, .9, z, 25.12, 2.9, z + 3.4, K.mat(0xbfe0f4, { emissive: 0x6a8a9c })); B(25.12, .9, z, 25.14, 1.5, z + 3.4, K.mat(0x5a8aa8, { emissive: 0x1c3444 })); B(25.12, .9, z + 1.66, 25.16, 2.9, z + 1.74, VA); B(25.13, 1.5, z + .8, 25.15, 2.5, z + 1.3, 0xffffff); }
        B(40.9, 0, 11.6, 40.92, 2.7, 14, 0x1d2a34); K.uks(40.9, 12.8, -PI / 2, { to: null, label: 'Mine sadamasse', w: 2.4 });
        { const g = new T.TorusGeometry(.55, .13, 8, 16); K.mesh(g, K.mat(0xd8402a), 33, 2.3, 2.14); }
        silt(K, 'TÄNA: AHVEN', 2.6, .6, 36.5, 2.4, 2.12, 0, { bg: '#1c2a20', fg: '#f0f0e0' });
        for (const [x, z] of [[28, 6], [28, 11], [28, 16], [33, 16]]) { K.asi('laud_ymar', x, z, 0); K.asi('tool', x - 1.05, z, PI / 2); K.asi('tool', x + 1.05, z, -PI / 2); K.iste(x + 1.05, z, -PI / 2, { h: .46 }); }
        B(32, 0, 4.4, 39, 1.05, 5.2, SI, true); B(31.9, 1.05, 4.3, 39.1, 1.12, 5.3, PU);
        for (let x = 33; x < 39; x += .5) B(x, 1.9, 2.12, x + .18, 2.3, 2.3, [0x2a6a3a, 0x8a4a1a, 0xc8d8e0][Math.floor(x * 2) % 3]);
        const baar = K.inimene({ x: 35.5, z: 3.2, a: 0, nimi: 'baarman Sten', pose: 'seisab', jutt: ['jahimehed istuvad akna all. jahtmehed', 'meil on kõik soolane, ka arve', 'suvel on laud kinni aasta ette'], look: { top: 0x1c1c20, hair: 0x6a4a2a, age: 33 } });
        K.tegu({ id: 'kalasupp', x: 33.5, z: 6.2, r: 1.3, label: 'Söö kalasuppi (7 €)', fn: () => { if (!G().maksa(7)) return ytle(baar, 'supp on rikastele'); G().fx?.('gulp'); ytle(G().P, 'till on igal pool. hea'); if (!o.supp) { o.supp = 1; G().add(60, 'sõid sadamas kalasuppi'); } } });
        K.tegu({ id: 'kali', x: 37.5, z: 6.2, r: 1.3, label: 'Joo kalja (2 €)', fn: () => { if (!G().maksa(2)) return ytle(baar, 'vett saab jõest'); G().fx?.('gulp'); ytle(G().P, 'kapten kiidaks heaks'); } });
        K.inimene({ x: 26.95, z: 11, a: PI / 2, nimi: 'purjetaja Ants', pose: 'istub', jutt: ['ma sõitsin korra Ruhnuni. kogemata', 'tuul oli vale, mina õige', 'mu jaht on see punane. või sinine'], look: { top: 0xe8e8e0, hair: 0x9a9a9a, age: 68 } });
        K.tegu({ id: 'merejutt', x: 29.5, z: 8.6, r: 1.3, label: 'Räägi merejutt', fn: () => { ytle(G().P, 'kala oli NII suur'); G().hiljem?.(1.8, () => ytle(baar, K.pick(['eile oli väiksem', 'saalis usub sind keegi mitte', 'selle eest saad salvräti']))); } });
        K.valgus(29, 3.3, 9, 0xffe6bc, 9, 13); K.valgus(36, 3.3, 8, 0xffe6bc, 8, 12); K.valgus(32, 3.3, 16, 0xffe6bc, 7, 11);
      } }
    }, tapp: []
  });
}
