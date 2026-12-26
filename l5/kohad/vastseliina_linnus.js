// Vastseliina piiskopilinnus: two broken round cannon towers of red brick on fieldstone, the low curtain wall between them, and the pilgrims' house of rusty steel where one puts on a robe (saal and kabel). Frame: the south tower, +z south.
{
  const T = THREE, PI = Math.PI;
  let KV, TL, RS, KS, selgas = [];
  const pildid = K => {
    if (KV) return; let s = 11; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    const muster = (taust, f) => { const m = K.tex(256, 256, g => { g.fillStyle = taust; g.fillRect(0, 0, 256, 256); f(g); }); m.map.wrapS = m.map.wrapT = T.RepeatWrapping; return m; };
    KV = muster('#8d857a', g => { for (let j = 0; j < 9; j++) for (let x = -r() * 30; x < 256;) { const w = 24 + r() * 34, v = 105 + r() * 70 | 0; g.fillStyle = `rgb(${v + 14},${v + 4},${v - 8})`; g.beginPath(); g.roundRect(x + 2, j * 28.4 + 2, w - 3, 25, 9); g.fill(); x += w; } });
    TL = muster('#b7a189', g => { for (let j = 0; j < 22; j++) for (let x = -(j % 2) * 16 - 8; x < 256; x += 32) { g.fillStyle = `rgb(${130 + r() * 40 | 0},${66 + r() * 26 | 0},${50 + r() * 18 | 0})`; g.fillRect(x, j * 11.64 + 1, 30, 9.6); } });
    RS = muster('#8a4524', g => { for (let i = 0; i < 700; i++) { g.fillStyle = ['#a4582a', '#733419', '#96501f', '#5e2c18', '#b56a32'][r() * 5 | 0]; g.globalAlpha = .45; g.fillRect(r() * 256, r() * 256, 4 + r() * 20, 3 + r() * 14); } g.globalAlpha = 1; g.fillStyle = 'rgba(30,14,8,.25)'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#4a2414'; for (let x = 0; x < 256; x += 64) g.fillRect(x, 0, 2, 256); g.fillRect(0, 0, 256, 2); });
  };
  const Pliiats = K => {
    const B = new Map(), kolm = (m, p, u) => { let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...p[0], ...p[1], ...p[2]); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, k = 3) => { const L = Math.hypot(b[0] - a[0], b[2] - a[2]), u = [[0, a[1] / k], [L / k, b[1] / k], [L / k, c[1] / k], [0, d[1] / k]]; kolm(m, [a, b, c], [u[0], u[1], u[2]]); kolm(m, [a, c, d], [u[0], u[2], u[3]]); };
    return { kolm, nel, lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, typeof m == 'number' ? K.mat(m) : m); } } };
  };
  const rüü = K => {
    const g = K.G, m = g.ALL?.[g.who]?.m; if (!m || selgas.length) return false;
    const mat = new T.MeshLambertMaterial({ color: 0x6a5138, side: 2 }), k = new T.Mesh(new T.CylinderGeometry(.3, .46, 1.25, 12, 1, true), mat), h = new T.Mesh(new T.SphereGeometry(.24, 10, 7, PI * .72, PI * 1.56), mat), n = new T.Mesh(new T.TorusGeometry(.3, .025, 5, 14), new T.MeshLambertMaterial({ color: 0xd8c8a0 }));
    k.position.y = .06; m.torso.add(k); h.position.set(0, .06, 0); m.head.add(h); n.position.y = -.3; n.rotation.x = PI / 2; n.scale.set(1.2, 1.2, 1); m.torso.add(n); selgas = [k, h, n]; return true;
  };
  const maha = () => { for (const q of selgas) q.removeFromParent(); selgas = []; };

  Koht({
    id: 'vastseliina_linnus', nimi: 'Vastseliina linnus', x: 158218, z: 184305, a: 0, r: 100, kaugus: 700, etak: [437069, 522931, 7439650], takso: [158202.4, 184428.9, 3.14],
    valis(K) {
      pildid(K); const P = Pliiats(K), o = K.o, G = () => K.G, W = K.G?.W;
      const maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      const sein = (x0, z0, x1, z1, y0, y1, t, solid = true) => { const L = Math.hypot(x1 - x0, z1 - z0); K.kastR((x0 + x1) / 2, (z0 + z1) / 2, Math.atan2(z0 - z1, x1 - x0), L / 2, t / 2, y0, y1, null, solid); };
      const torn = (cx, cz, R, H, ua, seeme) => {
        let s = seeme; const r = () => (s = s * 16807 % 2147483647) / 2147483647, N = 20, ri = R - 1.7, h0 = maa(cx, cz), tipud = [];
        for (let i = 0; i <= N; i++) tipud.push(H * (.62 + .38 * Math.abs(Math.sin(i * PI / N + seeme))) - r() * 2.4); tipud[N] = tipud[0];
        for (let i = 0; i < N; i++) {
          const a = i / N * PI * 2, b = (i + 1) / N * PI * 2, mid = (a + b) / 2, uks = Math.cos(mid - ua) > .93;
          const q = (rad, t, y) => [cx + Math.sin(t) * rad, y, cz + Math.cos(t) * rad], y0 = h0 - 2.5, k = h0 + 4.5, v = h0 + tipud[i], w = h0 + tipud[i + 1], lo = uks ? h0 + 2.9 : y0, R2 = R + .45;
          if (!uks) { P.nel(KV, q(R2, a, y0), q(R2, b, y0), q(R, b, k), q(R, a, k)); P.nel(KS, q(ri, b, y0), q(ri, a, y0), q(ri, a, k), q(ri, b, k)); }
          else { P.nel(KV, q(R, a, lo), q(R, b, lo), q(R, b, k), q(R, a, k)); P.nel(KS, q(ri, b, lo), q(ri, a, lo), q(ri, a, k), q(ri, b, k)); P.nel(0x4a3e32, q(ri, a, lo), q(ri, b, lo), q(R, b, lo), q(R, a, lo)); for (const t of [a, b]) { P.nel(KS, q(R, t, y0), q(ri, t, y0), q(ri, t, lo), q(R, t, lo)); P.nel(KS, q(ri, t, y0), q(R, t, y0), q(R, t, lo), q(ri, t, lo)); } }
          P.nel(TL, q(R, a, k), q(R, b, k), q(R, b, w), q(R, a, v)); P.nel(TL, q(ri, b, k), q(ri, a, k), q(ri, a, v), q(ri, b, w)); P.nel(0x7d6656, q(R, a, v), q(R, b, w), q(ri, b, w), q(ri, a, v));
          if (i % 3 == 1 && !uks) for (const y of [6.2, 10.6]) if (y + 1.4 < tipud[i]) { const d = .1 / R; P.nel(0x201a16, q(R + .04, mid - d, h0 + y), q(R + .04, mid + d, h0 + y), q(R + .04, mid + d, h0 + y + 1.1), q(R + .04, mid - d, h0 + y + 1.1)); }
          if (i % 2) P.nel(0x201a16, q(ri - .04, mid + .05, h0 + 5.4), q(ri - .04, mid - .05, h0 + 5.4), q(ri - .04, mid - .05, h0 + 5.8), q(ri - .04, mid + .05, h0 + 5.8));
          if (!uks) { const m = (R + ri) / 2; sein(cx + Math.sin(a) * m, cz + Math.cos(a) * m, cx + Math.sin(b) * m, cz + Math.cos(b) * m, y0, h0 + Math.min(v - h0, 9), R - ri + .2); }
        }
        for (let i = 0; i < 9; i++) { const a = r() * PI * 2, d = R + 1 + r() * 2.5; if (Math.cos(a - ua) > .5) continue; const x = cx + Math.sin(a) * d, z = cz + Math.cos(a) * d, q = .3 + r() * .6; K.kastR(x, z, r() * PI, q, q * .7, maa(x, z) - .3, maa(x, z) + q * .8, K.mat(r() < .4 ? 0x9a5a42 : 0x8d857a)); }
        return h0;
      };
      KS = KV.clone(); KS.color.set(0x8c8078);
      const hA = torn(14, -68, 6.6, 20, -PI / 4, 5), hB = torn(0, 0, 6.6, 17, -PI / 2, 9);
      const mur = (x0, z0, x1, z1, H, t, seeme) => {
        const L = Math.hypot(x1 - x0, z1 - z0), n = Math.ceil(L / 2.2), dx = (x1 - x0) / n, dz = (z1 - z0) / n, nx = dz / Math.hypot(dx, dz) * t / 2, nz = -dx / Math.hypot(dx, dz) * t / 2, h = i => H * (.55 + .45 * Math.abs(Math.sin(i * 1.7 + seeme)));
        for (let i = 0; i < n; i++) {
          const ax = x0 + dx * i, az = z0 + dz * i, bx = ax + dx, bz = az + dz, a = maa(ax, az), b = maa(bx, bz), y = i ? h(i) : h(0) * .7, w = h(i + 1), p = (x, z, s, yy) => [x + nx * s, yy, z + nz * s], k = H > 4 ? TL : KV;
          for (const s of [1, -1]) { const [u, v, ua2, va] = s < 0 ? [[ax, az, a], [bx, bz, b], y, w] : [[bx, bz, b], [ax, az, a], w, y]; P.nel(KV, p(u[0], u[1], s, u[2] - 1), p(v[0], v[1], s, v[2] - 1), p(v[0], v[1], s, v[2] + Math.min(va, 2.6)), p(u[0], u[1], s, u[2] + Math.min(ua2, 2.6))); P.nel(k, p(u[0], u[1], s, u[2] + Math.min(ua2, 2.6)), p(v[0], v[1], s, v[2] + Math.min(va, 2.6)), p(v[0], v[1], s, v[2] + va), p(u[0], u[1], s, u[2] + ua2)); }
          P.nel(0xa8957c, p(ax, az, -1, a + y), p(bx, bz, -1, b + w), p(bx, bz, 1, b + w), p(ax, az, 1, a + y));
          if (!i) P.nel(KV, p(ax, az, 1, a - 1), p(ax, az, -1, a - 1), p(ax, az, -1, a + y), p(ax, az, 1, a + y)); if (i == n - 1) P.nel(KV, p(bx, bz, -1, b - 1), p(bx, bz, 1, b - 1), p(bx, bz, 1, b + w), p(bx, bz, -1, b + w));
          sein(ax, az, bx, bz, Math.min(a, b) - 1, Math.max(a + y, b + w), t);
        }
      };
      mur(16.5, -62, 16, -34, 6.5, 1.8, 2); mur(15.5, -26, 13, -8, 5.5, 1.8, 4); mur(12, -6, 5.5, -3, 5, 1.6, 1); mur(8, -71.5, -13, -73, 2.6, 1.4, 3); mur(-9, -3, -30, -7, 2.2, 1.2, 6);
      {
        const N = [[40, 64], [26.5, 82], [18, 78.5], [22, 60.5]], hh = N.map(q => maa(...q)), h = Math.max(hh[0], hh[1]), y0 = Math.min(...hh) - 1, H = [h + 9.6, h + 9, h + 8, h + 8.6];
        for (let i = 0; i < 4; i++) {
          const j = (i + 1) % 4, [ax, az] = N[i], [bx, bz] = N[j], L = Math.hypot(bx - ax, bz - az), nx = (bz - az) / L, nz = -(bx - ax) / L, ux = (bx - ax) / L, uz = (bz - az) / L;
          P.nel(RS, [bx, y0, bz], [ax, y0, az], [ax, H[i], az], [bx, H[j], bz], 2.4);
          [[.14, 6.4, .5, .7], [.3, 2.2, .4, .4], [.47, 4.9, .3, .9], [.62, 7, .7, .45], [.82, 3.6, .45, .55], [.9, 6.2, .3, .3]].forEach(([u, y, w, v], k) => { if ((k + i) % 3 == 2 || i == 0 && Math.abs(u - .75) < .15 && y < 4) return; const d = u * L, p = (s, yy, o) => [ax + ux * (d + s) + nx * o, h + yy, az + uz * (d + s) + nz * o]; P.nel(0x1c1612, p(w / 2, y, .05), p(-w / 2, y, .05), p(-w / 2, y + v, .05), p(w / 2, y + v, .05)); });
          sein(ax, az, bx, bz, y0, h + 8, .6);
        }
        P.nel(0x4a2e22, [N[0][0], H[0], N[0][1]], [N[3][0], H[3], N[3][1]], [N[2][0], H[2], N[2][1]], [N[1][0], H[1], N[1][1]]); P.nel(0x4a2e22, [N[1][0], H[1], N[1][1]], [N[2][0], H[2], N[2][1]], [N[3][0], H[3], N[3][1]], [N[0][0], H[0], N[0][1]]);
        const [ax, az] = N[0], ux = -.6, uz = .8, nx = .8, nz = .6, d = 17, dh = maa(ax + ux * d + nx, az + uz * d + nz), p = (s, y, o) => [ax + ux * (d + s) + nx * o, dh + y, az + uz * (d + s) + nz * o];
        const tahv = (c, x0, x1, y0, y1, o) => P.nel(c, p(x1, y0, o), p(x0, y0, o), p(x0, y1, o), p(x1, y1, o)); tahv(0x1c1612, -1.05, 1.05, -.2, 3.15, .06); tahv(0xb08a52, -.85, .85, 0, 2.95, .1); tahv(0x3a2416, -.02, .02, 0, 2.95, .12); tahv(0xe0c878, .15, .25, 1.2, 1.55, .14);
        const dx = ax + ux * d + nx * .45, dz = az + uz * d + nz * .45; K.uks(dx, dz, Math.atan2(nx, nz), { to: 'saal', label: 'Astu palverändurite majja', w: 1.8, y: dh });
        const s = K.silt('PALVERÄNDURITE MAJA', 3.6, .5, { bg: '#3a2416', fg: '#f0dcb4' }); s.position.set(...p(0, 3.6, .12)); s.rotation.y = Math.atan2(nx, nz);
      }
      P.lopp();
      { const x = -4, z = -34, h = maa(x, z), m = K.mat(0xeeeae0); K.box(x - .14, h - .3, z - .14, x + .14, h + 3.2, z + .14, m); K.box(x - .9, h + 2.1, z - .1, x + .9, h + 2.38, z + .1, m, false); K.box(x - .6, h - .2, z - .6, x + .6, h + .25, z + .6, K.mat(0x8d857a));
        K.tegu({ id: 'rist', x, z: z + 1.4, y: h, r: 1.5, label: 'Loe tahvlit', fn: () => { const g = G(), n = o.rist = (o.rist || 0) + 1; g.say(g.P, ['siin rist läks valgeks', 'üle 600 aasta tagasi', 'mul särk läheb ainult halliks'][(n - 1) % 3], 2.6); if (n == 1) g.add(50, 'said imest teada'); } }); }
      const gh = maa(-9, 6), giid = K.inimene({ x: -9, z: 6, y: gh, a: -.6, nimi: 'giid Maret', pose: 'seisab', jutt: ['kaks torni, kumbki katuseta', 'piiskop ehitas, sõjad lammutasid', 'palverändurid käisid jala. jala, kuuled', 'müüri otsa ei roni. ma näen', 'rüü saad palverändurite majast', 'torni sisse võib, seal kajab hästi'], look: { top: 0x3a5a7a, hair: 0x8a5a2a, age: 41, female: 1 } });
      K.tegu({ id: 'kaja', x: 0, z: 0, y: hB, r: 3, label: 'Hõika torni', fn: () => { const g = G(), n = o.kaja = (o.kaja || 0) + 1, t = ['HALOOO', 'PIISKOP, TULE ÕLLELE', 'KUS ON KAKK'][(n - 1) % 3]; g.say(g.P, t, 1.6); g.hiljem?.(1.4, () => g.toast('...' + t.slice(-4).toLowerCase() + '...' + t.slice(-3).toLowerCase())); g.hiljem?.(2.6, () => g.say(giid, K.pick(['torn kuulis, mina ka', 'piiskop on kinni', 'kaja on kainem kui sina']), 2.4)); if (n == 1) g.add(60, 'hõikasid tornis'); } });
      K.tegu({ id: 'munt', x: 14, z: -68, y: hA, r: 3, label: 'Otsi aaret', fn: () => { const g = G(), n = o.aare = (o.aare || 0) + 1; g.say(g.P, ['üks tellisetükk', 'pudelikork, keskaegne vist', 'VANA MÜNT. ei, seib', 'aare oli sõprus. kurat'][Math.min(3, n - 1)], 2.4); if (n == 4) g.add(90, 'kaevasid aaret'); } });
      K.tegu({ id: 'ryyv', x: -9, z: 8, y: gh, r: 2.5, taga: 1, label: 'Võta rüü seljast', on: () => selgas.length > 0, fn: () => { maha(); G().say(G().P, 'tagasi tavaliseks patuseks', 2.2); } });
      { const x = -22, z = 34, h = maa(x, z); for (const q of [-.9, .9]) K.box(x + q - .06, h - .3, z - .06, x + q + .06, h + 1.2, z + .06, K.mat(0x54361f)); K.box(x - 1.1, h + 1, z - .08, x + 1.1, h + 2, z + .08, K.mat(0x54361f)); const s = K.silt('VASTSELIINA\nPIISKOPILINNUS', 2, .85, { bg: '#e8dcc0', fg: '#4a2a18' }); s.position.set(x, h + 1.5, z + .1);
        K.tegu({ id: 'silt', x, z: z + 1.3, y: h, label: 'Loe silti', fn: () => { const g = G(); g.say(g.P, K.pick(['alustatud 1342', 'piir käis siit mööda', 'kaks suurt torni alles', 'sissepääs: jalad']), 2.4); } }); }
    },
    kauge(K) { const h = (x, z) => World.ground(158218 + x, 184305 + z) - K.g.position.y; for (const [x, z, H] of [[14, -68, 19], [0, 0, 16]]) { const y = h(x, z); K.mesh(new T.CylinderGeometry(6.2, 6.8, H, 10, 1, true), K.mat(0x9a5a42), x, y + H / 2, z); K.mesh(new T.CylinderGeometry(6.5, 6.8, 4.5, 10, 1, true), K.mat(0x8d857a), x, y + 2.2, z); } },
    sees: {
      saal: { h: 6, valgus: { taevas: 0xfff0d8, maa: 0x6a4a38 }, tee(K) {
        pildid(K); const o = K.o, G = () => K.G, LUBI = K.mat(0xded5c4), PU = K.mat(0x8a6038), TU = K.mat(0x3a2a1c), MU = K.mat(0x26221e), MS = K.mat(0xc9a85a);
        const PO = K.tex(256, 256, g => { g.fillStyle = '#7a5a48'; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 8; j++) for (let i = -1; i < 4; i++) { g.fillStyle = ['#a35a3a', '#96502f', '#ae6844', '#8a4a30'][(i * 3 + j * 5 + 16) % 4]; g.fillRect(i * 64 + (j % 2) * 32 + 2, j * 32 + 2, 60, 28); } });
        K.box(-6, -.2, 0, 6, 0, 12, PO, false); K.pind(-6, 0, 6, 12); K.box(-6, 6, 0, 6, 6.15, 12, LUBI, false);
        K.sein(-6.1, 0, -6.1, 12, { h: 6, m: LUBI, aken: [[3, .4, 3.4, 4.1], [8.5, .3, 1.9, 2.8]] }); K.sein(6.1, 12, 6.1, 0, { h: 6, m: LUBI, aken: [[4, .35, 2.6, 3.1], [9.5, .5, 4, 4.7]] }); K.sein(-6, 12.1, 6, 12.1, { h: 6, m: LUBI, uks: [[3, 1.3]], uksH: 2.9 }); K.sein(6, -.1, -6, -.1, { h: 6, m: LUBI, uks: [[6, 1.3]], uksH: 2.9 });
        for (const [x, z] of [[0, -.14], [-3, 12.14]]) { K.box(x - .65, 0, z - .03, x + .65, 2.9, z + .03, TU, false); K.box(x + .36, 1.2, z - .08, x + .44, 1.3, z + .08, MS, false); }
        K.uks(0, .1, 0, { to: null, label: 'Mine õue', w: 1.3 }); K.uks(-3, 11.95, PI, { to: 'kabel', label: 'Mine kabelisse', w: 1.3 });
        K.box(1.2, .72, 3.6, 3, .8, 8.4, PU); for (const z of [4, 8]) K.box(1.9, 0, z - .1, 2.3, .72, z + .1, TU, false);
        for (const x of [.55, 3.45]) { K.box(x - .18, .4, 3.6, x + .18, .47, 8.4, PU); for (const z of [4, 6, 8]) { K.box(x - .1, 0, z - .08, x + .1, .4, z + .08, TU, false); K.iste(x, z, x < 2 ? PI / 2 : -PI / 2, { h: .47 }); } }
        for (const x of [1.55, 2.65]) for (const z of [4.2, 5.4, 6.6, 7.8]) { K.mesh(K.cyl(.19, .16, .02, 14), K.mat(0xd8cba6), x, .81, z); K.mesh(K.cyl(.08, .06, .16, 8), K.mat(0x8a5a3a), x, .88, z + .34); }
        K.box(-5.7, 1.95, 2.2, -5.6, 2.03, 6, TU, false); for (let i = 0; i < 6; i++) { const z = 2.6 + i * .62; K.mesh(K.cyl(.1, .34, 1.3, 8), K.mat([0x6a5138, 0x5a4430, 0x7a6248][i % 3]), -5.55, 1.3, z); K.mesh(K.sph(.14, 8, 6), K.mat(0x5a4430), -5.55, 1.95, z); } K.takista(-6, 0, 2.2, -5.2, 2, 6);
        for (let i = 0; i < 5; i++) { const q = K.mesh(K.cyl(.025, .03, 1.9, 6), PU, -5.8, .95, 7 + i * .22); q.rotation.z = -.1; }
        K.box(-4, .68, 9, -2.8, .74, 10, PU); K.box(-3.5, 0, 9.4, -3.3, .68, 9.6, TU, false); K.box(-3.6, .74, 9.3, -3.45, .89, 9.45, K.mat(0xeee8d8), false); K.box(-3.3, .74, 9.55, -3.15, .89, 9.7, K.mat(0xeee8d8), false);
        for (const [x, z] of [[-5.4, 11.4], [5.4, 11.4], [5.4, .6]]) { K.box(x - .04, 0, z - .04, x + .04, 1.5, z + .04, MU); for (let i = -1; i <= 1; i++) { K.mesh(K.cyl(.03, .03, .2, 6), K.mat(0xf2ead0), x + i * .14, 1.6, z); K.mesh(new T.ConeGeometry(.025, .09, 5), K.mat(0xffc860, { emissive: 0xd08020 }), x + i * .14, 1.76, z); } K.box(x - .2, 1.46, z - .03, x + .2, 1.5, z + .03, MU, false); }
        for (const [z, t] of [[2.5, 'TEE ON PIKK'], [6, 'IMERIST'], [9.5, 'PIRITA · ROOMA']]) { const s = K.silt(t, 2.2, .9, { bg: '#e8e0cc', fg: '#1c1814', font: 'Georgia' }); s.position.set(5.99, 2.2, z); s.rotation.y = -PI / 2; }
        K.valgus(0, 4.6, 6, 0xffe2b8, 11, 16); K.valgus(-4, 2.4, 3, 0xffc880, 4, 8); K.valgus(3, 2.4, 10, 0xffc880, 4, 8);
        const vend = K.inimene({ x: -3.6, z: 2.2, a: 1.9, nimi: 'vend Johannes', pose: 'seisab', jutt: ['rüü on tasuta, meeleparandus mitte', 'siin magas kord kümme meest voodis', 'jalavill oli aulik asi', 'õlu oli keskajal toit. ära naera', 'lagi on kõrge, et patt üles mahuks', 'saabastega, ikka saabastega'], look: { top: 0x4a3a28, hair: 0x7a6a50, age: 57 } });
        K.tegu({ id: 'ryy', x: -4.8, z: 4, r: 1.5, label: () => selgas.length ? 'Võta rüü seljast' : 'Pane rüü selga', fn: () => { const g = G(); if (selgas.length) { maha(); return g.say(g.P, 'tagasi tavaliseks patuseks', 2.2); } if (!rüü(K)) return; g.fx?.('pick'); g.say(g.P, K.pick(['ma olen nüüd vaga', 'torgib igalt poolt', 'kus siin taskud on']), 2.4); g.hiljem?.(2.5, () => g.say(vend, K.pick(['nüüd näed välja nagu patune', 'peaaegu pühak. peaaegu', 'kapuuts peidab pohmelli']), 2.6)); if (!o.ryy) { o.ryy = 1; g.add(120, 'panid palverändurirüü selga'); } } });
        K.tegu({ id: 'sau', x: -5, z: 7.4, r: 1.2, label: 'Võta saua', fn: () => { const g = G(), n = o.sau = (o.sau || 0) + 1; g.say(g.P, K.pick(['nüüd võib Rooma minna', 'sellega saab koeri eemale', 'kolm jalga on parem kui kaks']), 2.4); if (n == 1) g.add(40, 'katsusid palverändurisaua'); } });
        K.tegu({ id: 'taring', x: -3.4, z: 8.4, r: 1.3, label: 'Viska täringut', fn: () => { const g = G(), a = 1 + Math.random() * 6 | 0, b = 1 + Math.random() * 6 | 0; g.fx?.('pick'); g.toast(a + ' ja ' + b); g.say(vend, a == 6 && b == 6 ? 'IME. või petad' : a + b > 7 ? 'jumal on sinu poolt' : 'mine palveta natuke', 2.4); if (a == b && !o.taring) { o.taring = 1; g.add(77, 'viskasid paari'); } } });
        K.tegu({ id: 'mõdu', x: 4.3, z: 6, r: 1.3, label: 'Joo kruusist mõdu', fn: () => { const g = G(); g.fx?.('gulp'); if (g.S) g.S.drunk = Math.min(100, (g.S.drunk || 0) + 8); g.say(g.P, K.pick(['magus nagu patt', 'keskaeg polnudki paha', 'veel üks ja näen imet']), 2.4); if (!o.modu) { o.modu = 1; g.add(60, 'jõid palveränduri mõdu'); } } });
      } },
      kabel: { h: 7, valgus: { taevas: 0xd8d0e8, maa: 0x3a2e28 }, tee(K) {
        const o = K.o, G = () => K.G, LUBI = K.mat(0xd6cdbc), PU = K.mat(0x6a4a30), TU = K.mat(0x3a2a1c), PO = K.mat(0x8a5038), MS = K.mat(0xc9a85a), VA = K.mat(0xf4f1e6, { emissive: 0x6a665a });
        K.box(-4.5, -.2, 0, 4.5, 0, 11, PO, false); K.pind(-4.5, 0, 4.5, 11); K.box(-4.5, 7, 0, 4.5, 7.15, 11, TU, false);
        K.sein(-4.6, 0, -4.6, 11, { h: 7, m: LUBI, aken: [[8, .3, 3, 4.4]] }); K.sein(4.6, 11, 4.6, 0, { h: 7, m: LUBI, aken: [[3, .3, 3, 4.4]] }); K.sein(-4.5, 11.1, 4.5, 11.1, { h: 7, m: LUBI }); K.sein(4.5, -.1, -4.5, -.1, { h: 7, m: LUBI, uks: [[4.5, 1.3]], uksH: 2.9 });
        K.uks(0, .1, 0, { to: 'saal', label: 'Mine saali', w: 1.3 }); K.box(-.65, 0, -.17, .65, 2.9, -.11, TU, false); K.box(.36, 1.2, -.1, .44, 1.3, -.06, MS, false);
        K.box(-.14, 1, 10.86, .14, 4.4, 10.98, VA, false); K.box(-1, 3.1, 10.86, 1, 3.4, 10.98, VA, false); K.box(-1.1, 0, 10, 1.1, 1, 10.7, K.mat(0x8d857a)); K.box(-1.2, 1, 9.95, 1.2, 1.06, 10.75, K.mat(0xe8e2d0), false);
        for (const x of [-.8, .8]) { K.mesh(K.cyl(.04, .05, .35, 7), K.mat(0xf2ead0), x, 1.23, 10.3); K.mesh(new T.ConeGeometry(.03, .1, 5), K.mat(0xffc860, { emissive: 0xd08020 }), x, 1.46, 10.3); }
        K.mesh(K.cyl(.02, .02, 2.2, 5), TU, 0, 5.9, 6); K.mesh(new T.TorusGeometry(1.1, .05, 5, 20), MS, 0, 4.8, 6).rotation.x = PI / 2; for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; K.mesh(K.cyl(.11, .13, .34, 8), MS, Math.sin(a) * 1.1, 4.98, 6 + Math.cos(a) * 1.1); K.mesh(new T.ConeGeometry(.03, .09, 5), K.mat(0xffc860, { emissive: 0xd08020 }), Math.sin(a) * 1.1, 5.22, 6 + Math.cos(a) * 1.1); }
        for (const z of [4, 6]) for (const x of [-2.4, 2.4]) { K.box(x - 1.1, .4, z - .2, x + 1.1, .47, z + .2, PU); K.box(x - .9, 0, z - .12, x + .9, .4, z + .12, TU, false); K.iste(x, z, 0, { h: .47 }); }
        K.box(2.9, 0, .6, 4.5, .5, 2.8, PU); K.box(2.95, .5, .65, 4.45, .62, 2.75, K.mat(0xc8b06a), false); for (const z of [1, 1.7, 2.4]) K.box(4, .62, z - .25, 4.4, .9, z + .25, K.mat(0xd8d0c0), false);
        K.valgus(0, 4.6, 6, 0xffd8a0, 8, 13); K.valgus(0, 2.2, 9.6, 0xffc880, 5, 7); K.valgus(3.4, 2, 1.8, 0xffc880, 3, 6);
        const ode = K.inimene({ x: -2.6, z: 9, a: 2.4, nimi: 'õde Birgitta', pose: 'seisab', jutt: ['siin on vaikne koht', 'küünal maksab ühe euro', 'rist valgus ise. nii räägitakse', 'ära soovi õlut, palun midagi suurt', 'Kerb võtku müts maha'], look: { top: 0x1c1a22, hair: 0xc8c0b0, age: 63, female: 1 } });
        const leek = K.lahti(K.mesh(new T.ConeGeometry(.035, .12, 5), K.mat(0xffd060, { emissive: 0xe09020 }), 1.6, .5, 9.7)); leek.visible = !!o.kyynal; K.box(1.4, 0, 9.5, 1.8, .35, 9.9, K.mat(0x26221e)); K.mesh(K.cyl(.03, .03, .1, 6), K.mat(0xf2ead0), 1.6, .4, 9.7);
        K.tegu({ id: 'kyynal', x: 1.6, z: 8.8, r: 1.3, label: 'Süüta küünal', fn: () => { const g = G(); if (!g.maksa?.(1)) return g.say(ode, 'euro puudub, soov jääb', 2.4); leek.visible = true; o.kyynal = 1; g.say(g.P, K.pick(['poiste tervise eest', 'et opel vastu peaks', 'et maks andestaks']), 2.4); if (!o.kyy2) { o.kyy2 = 1; g.add(60, 'süütasid küünla kabelis'); } } });
        K.tegu({ id: 'patt', x: -1.5, z: 8.8, r: 1.3, label: 'Tunnista pattu', fn: () => { const g = G(), n = o.patt = (o.patt || 0) + 1; g.say(g.P, K.pick(['sõin Kaki võileiva ära', 'ütlesin et olen kaine', 'kusesin vastu müüri', 'laenasin sokid igaveseks']), 2.6); g.hiljem?.(2.7, () => g.say(ode, selgas.length ? 'rüüga loeb topelt. andeks antud' : 'pane enne rüü selga, siis räägime', 2.8)); if (selgas.length && !o.andeks) { o.andeks = 1; g.add(150, 'said patud andeks'); } } });
        K.tegu({ id: 'lavats', x: 2.4, z: 1.7, r: 1.3, label: 'Proovi palveränduri aset', fn: () => { const g = G(), c = g.koht?.(K, 3.55, 1.7, -PI / 2, 0); if (!c || g.P.sc) return; g.P.sc = { x: c.x, y: c.y + .6, z: c.z, face: c.face, iste: 1, cam: [c.face + PI - .9, .45, 3.4], out: [...((q => [q.x, q.y, q.z, q.face])(g.koht(K, 2.2, 1.7, -PI / 2, 0)))], pose: m => { m.body.rotation.x = -PI / 2; m.body.position.set(0, .16, .85); } }; g.say(g.P, 'kuidas nad siin magasid', 2.4); g.hiljem?.(2.6, () => g.say(ode, 'kuuekesi ja kurtmata', 2.4)); if (!o.ase) { o.ase = 1; g.add(50, 'proovisid keskaegset aset'); } } });
        K.tegu({ id: 'ärka', x: 3, z: 1.7, r: 3, sc: 1, label: 'Tõuse üles', on: () => !!G().P.sc?.iste, fn: () => { const g = G(), q = g.P.sc; g.P.sc = null; if (q?.out) { g.P.p.set(q.out[0], q.out[1], q.out[2]); g.P.face = q.out[3]; } } });
      } }
    }, tapp: []
  });
}
