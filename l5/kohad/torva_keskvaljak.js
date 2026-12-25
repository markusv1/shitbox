// Tõrva: the new central square (red and graphite clinker, the lit net of lamps on four masts, the brick chimney, black tar drops) and the brick church that is now a chamber hall. Frames: square and church middle, +z to Valga street.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const KV = 0x55504c, VA = 0xe8e2d2, TU = 0x3a241a, PL = 0x5a6468, TE = 0x9a4a36;
  const linnaM = K => { const W = K.G?.W; return (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0; };

  Koht({
    id: 'torva_keskvaljak', nimi: 'Tõrva keskväljak', x: 71785, z: 157335, a: -.757, r: 30, kaugus: 450, etak: [], takso: [71738.6, 157384.2, 0.81],
    valis(K) {
      const maa = linnaM(K), o = K.o, G = () => K.G, MU = K.mat(0x1c1b1e), TER = K.mat(0x7a8288), PU = K.mat(0x8a6038);
      const muster = K.tex(256, 256, g => { let s = 3; const r = () => (s = s * 16807 % 2147483647) / 2147483647; g.fillStyle = '#4a4644'; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 16; j++) for (let i = -1; i < 8; i++) { g.fillStyle = r() < .72 ? ['#a4503a', '#97442f', '#ab5a40'][r() * 3 | 0] : ['#4e4c50', '#434146'][r() * 2 | 0]; g.fillRect(i * 32 + (j % 2) * 16 + 1, j * 16 + 1, 30, 14); } });
      muster.map.wrapS = muster.map.wrapT = T.RepeatWrapping;
      const ry = K.tex(64, 64, g => { g.fillStyle = '#9a2e24'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#18141a'; for (const [x, y] of [[32, 32], [0, 0], [64, 0], [0, 64], [64, 64]]) { g.beginPath(); g.moveTo(x, y - 24); g.lineTo(x + 24, y); g.lineTo(x, y + 24); g.lineTo(x - 24, y); g.fill(); } g.fillStyle = '#e8e0d0'; g.fillRect(27, 27, 10, 10); });
      ry.map.wrapS = ry.map.wrapT = T.RepeatWrapping;
      const pind = (m, x0, z0, x1, z1, k, lift) => {
        const P = [], U = [], nx = Math.ceil((x1 - x0) / 1.5), nz = Math.ceil((z1 - z0) / 1.5), q = (i, j) => { const x = x0 + (x1 - x0) * i / nx, z = z0 + (z1 - z0) * j / nz; return [[x, maa(x, z) + lift, z], [(x - x0) / k, (z - z0) / k]]; };
        for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) for (const [p, u] of [q(i, j), q(i, j + 1), q(i + 1, j + 1), q(i, j), q(i + 1, j + 1), q(i + 1, j)]) { P.push(...p); U.push(...u); }
        const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); g.computeVertexNormals(); K.mesh(g, m);
      };
      pind(muster, -15, -11, 15, 11, 3.2, .07); for (const [a, b, c, d] of [[-16, -12, 16, -11], [-16, 11, 16, 12], [-16, -11, -15, 11], [15, -11, 16, 11]]) pind(ry, a, b, c, d, 1, .09);
      for (const x of [-13, 13]) for (const z of [-9, 9]) { const y = maa(x, z); K.mesh(K.cyl(.11, .2, 11.5, 8), TER, x, y + 5.5, z); K.mesh(K.sph(.2, 8, 6), K.mat(0xfff0c0, { emissive: 0xc0a050 }), x, y + 11.3, z); K.ring(x, z, .22, y - .5, y + 3); }
      { const y0 = maa(0, 0) + 10.6, Y = (x, z) => y0 - 2.2 * (1 - (x / 13) ** 2) * (1 - (z / 9) ** 2) - .2, tross = (a, b) => { const p = new T.Vector3(...a), d = new T.Vector3(...b).sub(p), L = d.length(), m = K.mesh(new T.BoxGeometry(.025, .025, L), MU, a[0] + d.x / 2, a[1] + d.y / 2, a[2] + d.z / 2); m.rotation.set(-Math.asin(d.y / L), Math.atan2(d.x, d.z), 0, 'YXZ'); };
        const X = i => -13 + i * 26 / 12, Z = j => -9 + j * 18 / 7;
        for (let j = 0; j <= 7; j++) for (let i = 0; i < 12; i++) tross([X(i), Y(X(i), Z(j)), Z(j)], [X(i + 1), Y(X(i + 1), Z(j)), Z(j)]);
        for (let i = 0; i <= 12; i += 2) for (let j = 0; j < 7; j++) tross([X(i), Y(X(i), Z(j)), Z(j)], [X(i), Y(X(i), Z(j + 1)), Z(j + 1)]);
        const LA = K.mat(0xfff4cc, { emissive: 0xd8b860 }); for (let i = 0; i < 11; i++) for (let j = 0; j < 6; j++) { const x = X(i + 1), z = Z(j + 1); K.mesh(new T.OctahedronGeometry(.13), LA, x, Y(x, z) - .2, z); } }
      const kx = -19, kz = -3, ky = maa(kx, kz), TEL = K.mat(0x9a4a34);
      K.mesh(K.cyl(.62, 1, 8.6, 10), TEL, kx, ky + 4.2, kz); K.mesh(K.cyl(.75, .75, .4, 10), K.mat(0x3a2a28), kx, ky + 8.7, kz); K.ring(kx, kz, 1.02, ky - .5, ky + 4);
      { const L = K.mat(0xffc060, { emissive: 0xd08020 }); for (let i = 0; i < 16; i++) { const a = i * 2.4, y = 1 + i * .46, r = 1 - (y + .1) * .044 + .0; const m = K.mesh(new T.BoxGeometry(.14, .3, .08), L, kx + Math.sin(a) * r, ky + y, kz + Math.cos(a) * r); m.rotation.y = a; } }
      K.tegu({ id: 'korsten', x: kx + 1.7, z: kz, y: ky, r: 1.4, label: 'Soojenda käsi korstnal', fn: () => { const g = G(); g.say(g.P, K.pick(['telliskivi on leige', 'suitsu pole, raha läks valgusele', 'Tõrva tõrv, ahahaa']), 2.4); if (!o.korsten) { o.korsten = 1; g.add(30, 'leidsid Tõrva korstna'); } } });
      for (const [x, z, s] of [[-9, 13, 1], [-3, 13.6, .8], [4, 13, 1.1], [10, 13.5, .7], [17, 4, 1], [17.4, -3, .75]]) { const y = maa(x, z); K.mesh(K.sph(.6 * s, 10, 8), MU, x, y + .35 * s, z).scale.y = .7; K.mesh(new T.ConeGeometry(.4 * s, .9 * s, 10), MU, x + .5 * s, y + .35 * s, z).rotation.z = -H2; K.ring(x, z, .6 * s, y - .5, y + .75 * s); }
      for (const [x, z, a] of [[-6, -9.6, 0], [6, -9.6, 0], [-6, 9.6, PI], [13.6, 0, -H2]]) { const y = maa(x, z), c = Math.cos(a), s = Math.sin(a); K.kastR(x, z, a, 1.1, .26, y + .4, y + .48, PU); K.kastR(x - s * .3, z - c * .3, a, 1.1, .05, y + .55, y + .95, PU, false); for (const q of [-.9, .9]) K.kastR(x + c * q, z - s * q, a, .06, .22, y - .2, y + .4, MU, false); K.iste(x, z, a, { h: .48, y }); }
      { const x = 8, z = 10.4, y = maa(x, z); K.box(x - .06, y - .3, z - .06, x + .06, y + 1.4, z + .06, TER); const s = K.silt('TÕRVA KESKVÄLJAK\nbussid: vahel', 1.9, .85, { bg: '#1c3a5a', fg: '#f0f0f0' }); s.position.set(x, y + 1.8, z - .08); s.rotation.y = PI;
        K.tegu({ id: 'buss', x, z: z - 1.3, y, label: 'Loe bussiaegu', fn: () => { const g = G(), n = o.buss = (o.buss || 0) + 1; g.say(g.P, ['Valga buss läks just', 'Tartu buss tuleb. vist', 'Opel on kiirem. vahel'][(n - 1) % 3], 2.4); } }); }
      { const x = 9, z = -3; for (let i = 0; i < 6; i++) pind(K.mat(i % 2 ? 0xe8e0c8 : 0xe0b030), x + (i % 3 == 2 ? -.55 : 0), z - i * .75, x + (i % 3 == 2 ? .55 : .5), z - i * .75 + .65, 1, .1);
        K.tegu({ id: 'keks', x: x + .2, z: z + 1.4, y: maa(x, z + 1.4), r: 1.5, label: 'Hüppa keksu', fn: () => { const g = G(), n = o.keks = (o.keks || 0) + 1; g.cheer?.(g.P); g.say(g.P, ['üks, kaks, KURAT', 'põlv ütles raks', 'TÄISRING. olen meister'][(n - 1) % 3], 2.4); if (n == 3) g.add(90, 'hüppasid keksu lõpuni'); } }); }
      { const x = -10, z = -5, y = maa(x, z); K.box(x - .8, y + .3, z - .45, x + .8, y + 1, z + .45, K.mat(0xe8e0d0), false); K.takista(x - .8, y - .2, z - .45, x + .8, y + 1, z + .45); for (const q of [-.6, .6]) K.mesh(K.cyl(.28, .28, .1, 10), MU, x + q, y + .28, z + .5).rotation.x = H2; K.mesh(K.cyl(.03, .03, 1.5, 6), TER, x, y + 1.7, z); K.mesh(new T.ConeGeometry(1.1, .45, 10), K.mat(0xc04a3a), x, y + 2.55, z);
        const m = K.inimene({ x, z: z - .95, y, a: 0, nimi: 'jäätisemüüja Kersti', pose: 'seisab', jutt: ['jäätis on kohukese maitsega', 'talvel müün ka. põhimõtte pärast', 'lambid põlevad, jäätis sulab', 'väljak on uus, mina vana'], look: { top: 0xd86a8a, hair: 0xc0903a, age: 46, female: 1 } });
        K.tegu({ id: 'jaatis', x, z: z + 1.4, y, label: 'Osta jäätis (2 €)', fn: () => { const g = G(); if (!g.maksa?.(2)) return g.say(m, 'raha enne, lusikas pärast', 2.4); g.fx?.('gulp'); g.say(g.P, K.pick(['aju külmus', 'maitseb nagu lapsepõlv', 'kukkus peaaegu maha']), 2.4); if (!o.jaatis) { o.jaatis = 1; g.add(40, 'sõid Tõrvas jäätist'); } } }); }
      { const x = 6, z = 5, y = maa(x, z), m = K.inimene({ x, z, y, a: .6, nimi: 'lõõtsamees Endel', pose: 'seisab', jutt: ['mängin kõike, mis on polka', 'müts on maas, südametunnistus kaasas', 'kuuskümmend kuus lampi. lugesin üle'], look: { top: 0x3a4a3a, hair: 0xd0d0d0, age: 72 } }); K.box(x - .25, y + .95, z + .2, x + .25, y + 1.35, z + .42, K.mat(0xa02a2a), false);
        K.tegu({ id: 'polka', x: x + 1.2, z: z + 1.4, y, r: 1.5, label: 'Telli polka (1 €)', fn: () => { const g = G(); if (!g.maksa?.(1)) return g.say(m, 'tasuta mängin ainult kurbi', 2.4); g.cheer?.(g.P); g.say(m, 'TIRILII TIRILAA', 2.2); g.hiljem?.(2.3, () => g.say(g.P, K.pick(['jalg käib ise', 'kõik vaatavad. hästi', 'see oli sama lugu mis enne']), 2.4)); if (!o.polka) { o.polka = 1; g.add(60, 'tantsisid Tõrva väljakul polkat'); } } }); }
    },
    kauge(K) { const y = World.ground(71785, 157335) - K.g.position.y; K.mesh(new T.CylinderGeometry(.62, 1, 9, 6), K.mat(0x9a4a34), -19, y + 4.5, -3); for (const x of [-13, 13]) for (const z of [-9, 9]) K.box(x - .12, y - 1, z - .12, x + .12, y + 11.4, z + .12, K.mat(0x7a8288), false); },
    tapp: []
  });

  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    const sein = (m, a, b, y0, y1) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]); nel(m, [a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], [[0, y0 / 2.4], [L / 2.4, y0 / 2.4], [L / 2.4, y1 / 2.4], [0, y1 / 2.4]]); };
    return { kolm, nel, sein, lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } } };
  };
  let TEL, AKN;
  const pildid = K => {
    if (TEL) return; let s = 13; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    TEL = K.tex(256, 256, g => { g.fillStyle = '#c0aa98'; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 24; j++) for (let x = -(j % 2) * 16; x < 256; x += 32) { g.fillStyle = `rgb(${160 + r() * 30 | 0},${84 + r() * 20 | 0},${62 + r() * 16 | 0})`; g.fillRect(x + 1, j * 10.66 + 1, 30, 9); } });
    TEL.map.wrapS = TEL.map.wrapT = T.RepeatWrapping;
    AKN = K.tex(128, 256, g => { const kaar = (p, v) => { g.fillStyle = v; g.beginPath(); g.moveTo(p, 256 - p); g.lineTo(p, 70); g.arc(64, 70, 64 - p, PI, 0); g.lineTo(128 - p, 256 - p); g.fill(); }; g.fillStyle = '#a85a42'; g.fillRect(0, 0, 128, 256); kaar(0, '#e8e2d2'); kaar(14, '#26343e'); g.fillStyle = '#e8e2d2'; g.fillRect(61, 20, 6, 225); for (const y of [80, 130, 190]) g.fillRect(14, y, 100, 5); });
  };
  const PIIR = [[-3, -15.7], [5, -15.1], [4.8, -10.9], [7.6, -10.7], [7.5, -7.5], [8.2, -7.5], [7.3, 7.3], [5.4, 7.2], [4.9, 13.6], [2, 13.4], [1.9, 16.2], [-4.2, 15.8], [-4, 13], [-6.8, 12.9], [-6.4, 6.4], [-8.1, 6.2], [-7.1, -9], [-5.9, -8.9], [-5.6, -11.8], [-3.2, -11.8]];

  Koht({
    id: 'torva_kirik', nimi: 'Tõrva kirik-kammersaal', x: 72105, z: 157623.6, a: -.45, r: 24, kaugus: 500, etak: [506199], takso: [72089.0, 157654.3, 1.12],
    valis(K) {
      pildid(K); const P = Pliiats(K), maa = linnaM(K), o = K.o, G = () => K.G, H = 6.4;
      PIIR.forEach((a, i) => {
        const b = PIIR[(i + 1) % PIIR.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = (a[1] - b[1]) / L, nz = (b[0] - a[0]) / L, s = nx * (a[0] + b[0]) + nz * (a[1] + b[1]) > 0 ? 1 : -1, [p, q] = s > 0 ? [a, b] : [b, a];
        const ux = (q[0] - p[0]) / L, uz = (q[1] - p[1]) / L, X = nx * s, Z = nz * s, pt = (d, out) => [p[0] + ux * d + X * out, p[1] + uz * d + Z * out];
        P.sein(TEL, p, q, 1, H); P.sein(KV, pt(0, .12), pt(L, .12), -2, 1); P.nel(KV, ...[[0, .12], [L, .12], [L, 0], [0, 0]].map(([d, out]) => { const c = pt(d, out); return [c[0], 1, c[1]]; })); P.sein(VA, pt(0, .14), pt(L, .14), H - .25, H + .1);
        K.kastR((p[0] + q[0]) / 2 - X * .2, (p[1] + q[1]) / 2 - Z * .2, Math.atan2(p[1] - q[1], q[0] - p[0]), L / 2, .25, -2, H, null, true);
        const n = L < 2.3 || i == 10 ? 0 : Math.floor(L / 3); for (let k = 0; k < (n || (L > 2.7 && i != 10 ? 1 : 0)); k++) { const d = L * (k + .5) / (n || 1); P.nel(AKN, ...[[-.65, 1.7], [.65, 1.7], [.65, 4.9], [-.65, 4.9]].map(([u, y]) => { const c = pt(d + u, .07); return [c[0], y, c[1]]; })); }
      });
      const viil = (x0, z0, x1, z1, y, h, d = 0) => { const m = (x0 + x1) / 2, n = m + d; P.nel(PL, [x1, y, z1], [x1 + d, y, z0], [n, y + h, z0], [m, y + h, z1]); P.nel(PL, [x0 + d, y, z0], [x0, y, z1], [m, y + h, z1], [n, y + h, z0]); P.kolm(TEL, [x0, y, z1], [x1, y, z1], [m, y + h, z1]); P.kolm(TEL, [x1 + d, y, z0], [x0 + d, y, z0], [n, y + h, z0]); };
      viil(-8.35, -9.1, 7.5, 7.4, H, 4.6, 1.05); viil(-3.3, -15.75, 5.3, -9, H - .1, 2.8); for (const [x0, z0, x1, z1] of [[-6, -12, -3.2, -9], [4.9, -10.9, 7.7, -7.4]]) P.nel(PL, [x0, H + .1, z1], [x1, H + .1, z1], [x1, H + .1, z0], [x0, H + .1, z0]); viil(-6.8, 7, 5.6, 13, H - .2, 3.2);
      { const x0 = -4.1, x1 = 2, z0 = 10, z1 = 16, c = [[x0, z1], [x1, z1], [x1, z0], [x0, z0]], Y = 13, m = [(x0 + x1) / 2, (z0 + z1) / 2]; for (let i = 0; i < 4; i++) { const a = c[i], b = c[(i + 1) % 4]; P.sein(TEL, a, b, H, Y); P.kolm(PL, [a[0], Y, a[1]], [b[0], Y, b[1]], [m[0], Y + 4, m[1]]); P.sein(VA, a, b, Y - .2, Y + .02); }
        for (const [x, z, X, Z] of [[m[0], z1, 0, 1], [x0, m[1], -1, 0], [x1, m[1], 1, 0], [m[0], z0, 0, -1]]) { const tx = Z * .55, tz = -X * .55; P.nel(AKN, [x - tx + X * .08, 9.6, z - tz + Z * .08], [x + tx + X * .08, 9.6, z + tz + Z * .08], [x + tx + X * .08, 12.2, z + tz + Z * .08], [x - tx + X * .08, 12.2, z - tz + Z * .08]); }
        P.lopp(); K.box(m[0] - .05, Y + 3.9, m[1] - .05, m[0] + .05, Y + 5.2, m[1] + .05, K.mat(0xc9a03a), false); K.box(m[0] - .4, Y + 4.6, m[1] - .05, m[0] + .4, Y + 4.72, m[1] + .05, K.mat(0xc9a03a), false); }
      K.box(-2.1, -.2, 16.05, -.1, 2.8, 16.22, K.mat(VA), false); K.box(-1.9, -.2, 16.2, -.3, 2.6, 16.27, K.mat(TU), false); K.box(-2.4, -.4, 16, .2, .05, 17, K.mat(0x8d857a), false); K.pind(-2.4, 16.2, .2, 17, .05);
      K.uks(-1.1, 16.4, 0, { to: 'saal', label: 'Astu kammersaali', w: 1.6 });
      { const s = K.silt('KIRIK-KAMMERSAAL', 3, .45, { bg: '#e8e2d2', fg: '#4a2a1a', font: 'Georgia' }); s.position.set(-1.1, 3.3, 16.25); }
      { const x = 4.5, z = 18, y = maa(x, z); for (const q of [-.6, .6]) K.box(x + q - .05, y - .3, z - .05, x + q + .05, y + 1.1, z + .05, K.mat(TU), false); const s = K.silt('TÄNA KONTSERT\ntrio ja vaikus', 1.6, .75, { bg: '#2a1c3a', fg: '#f0e0b0' }); s.position.set(x, y + 1.4, z + .08);
        K.tegu({ id: 'kava', x, z: z + 1.3, y, label: 'Loe kontserdikava', fn: () => { const g = G(); g.say(g.P, K.pick(['Bach, Pärdi moodi vaikus, vaheaeg', 'pilet viis euri', 'kuplid kadusid, akustika jäi']), 2.6); } }); }
    },
    kauge(K) { K.box(-7.6, -2, -9, 7.8, 6.4, 7.3, K.mat(TE), false); K.box(-4.1, -2, 10, 2, 13, 16, K.mat(TE), false); K.mesh(new T.ConeGeometry(4.4, 4, 4), K.mat(PL), -1, 15, 13).rotation.y = PI / 4; K.mesh(new T.ConeGeometry(10, 4.6, 4), K.mat(PL), 0, 8.7, -1).rotation.y = PI / 4; },
    sees: {
      saal: { h: 7, valgus: { taevas: 0xfff0dc, maa: 0x5a3a28 }, tee(K) {
        pildid(K); const o = K.o, G = () => K.G, SE = K.mat(0xe8dfca), PU = K.mat(0x8a5a32), TM = K.mat(TU), MU = K.mat(0x17141a);
        K.box(-7, -.2, -10, 7, 0, 13, K.mat(0x9a6a3c), false); K.pind(-7, -10, 7, 13); K.box(-7, 6.6, -10, 7, 6.75, 13, K.mat(0xd8cbb0), false);
        for (const [a, b] of [[[-7.1, -10], [-7.1, 13]], [[7.1, 13], [7.1, -10]], [[-7, -10.1], [7, -10.1]], [[7, 13.1], [-7, 13.1]]]) K.sein(...a, ...b, { h: 6.6, m: SE });
        for (let z = -7; z <= 10; z += 4.2) { K.box(-7, 6.2, z - .14, 7, 6.6, z + .14, PU, false); for (const x of [-6.97, 6.97]) { const m = K.mesh(new T.PlaneGeometry(1.3, 3.2), AKN, x, 3.2, z + 2); m.rotation.y = x < 0 ? H2 : -H2; } }
        K.box(-1.9, 0, 12.9, -.3, 2.6, 13, TM, false); K.uks(-1.1, 12.9, PI, { to: null, label: 'Mine õue', w: 1.4 });
        K.box(-5, 0, -10, 5, .32, -5.6, K.mat(0x6a4024)); K.pind(-5, -10, 5, -5.6, .32);
        K.box(-3.6, 1.05, -8.6, -1.6, 1.25, -6.8, MU); for (const [x, z] of [[-3.5, -8.4], [-1.75, -8.4], [-2.6, -6.95]]) K.box(x - .06, .32, z - .06, x + .06, 1.05, z + .06, MU, false); K.box(-3.5, 1.07, -6.8, -1.7, 1.15, -6.6, K.mat(0xf4f1e6), false);
        K.box(1.6, .32, -9.95, 4.6, 1.8, -9.3, PU); for (let i = 0; i < 13; i++) K.mesh(K.cyl(.08, .08, 1.2 + Math.sin(i / 12 * PI) * 1.6, 8), K.mat(0xc8ced2), 1.85 + i * .21, 1.8 + (1.2 + Math.sin(i / 12 * PI) * 1.6) / 2, -9.6);
        K.box(-.12, 3, -9.99, .12, 5.4, -9.92, PU, false); K.box(-.7, 4.5, -9.99, .7, 4.74, -9.92, PU, false);
        for (const x of [-4.6, -4.1, .9]) { K.mesh(K.cyl(.03, .03, 1.1, 5), TM, x, .87, -9.3); K.mesh(K.cyl(.04, .04, .22, 6), K.mat(VA), x, 1.52, -9.3); K.mesh(new T.ConeGeometry(.03, .1, 5), K.mat(0xffc860, { emissive: 0xd08020 }), x, 1.69, -9.3); }
        for (const z of [-2.6, -.8, 1, 2.8, 4.6]) for (const x of [-4.8, -3.8, -2.8, 2.2, 3.2, 4.2]) { K.asi('tool', x, z, PI); K.iste(x, z, PI, { h: .46 }); }
        K.valgus(0, 5, -7, 0xffe2b8, 11, 14); K.valgus(0, 5, 3, 0xffd8a0, 9, 15);
        const pill = K.inimene({ x: -.4, z: -7.4, y: .32, a: .15, nimi: 'dirigent Maaja', pose: 'seisab', jutt: ['kammersaal, mitte karaoke', 'kuplid olid, nüüd on lagi. kajab ikka', 'plaksutage lõpus, mitte vahel', 'Torja, telefon hääletuks'], look: { top: 0x16141c, hair: 0x8a3a2a, age: 55, female: 1 } });
        K.inimene({ x: -5.6, z: 9, a: 2.6, nimi: 'koguduse Aino', pose: 'seisab', jutt: ['siin hoiti vahepeal soola', 'vaikselt palun, lagi kuulab', 'kontsert hakkab, kui inimesed tulevad'], look: { top: 0x4a5a7a, hair: 0xd8d8d8, age: 74, female: 1 } });
        K.tegu({ id: 'laul', x: 0, z: -4.6, r: 1.6, label: 'Laula lavale', fn: () => { const g = G(), n = o.laul = (o.laul || 0) + 1; g.cheer?.(g.P); g.say(g.P, ['LAA LAA LAAA', 'ÕLU ON HEAA', 'MU OPEL, MU OPEEEL'][(n - 1) % 3], 2.4); g.hiljem?.(2.5, () => g.say(pill, ['julge. mitte puhas, aga julge', 'teine salm jääb ära', 'see võttis mul pisara. valust'][(n - 1) % 3], 2.6)); if (n == 1) g.add(100, 'laulsid kammersaalis'); } });
        K.tegu({ id: 'klaver', x: -2.6, z: -4.9, r: 1.3, label: 'Vajuta klahve', fn: () => { const g = G(); g.varu?.helid?.mangi('klirin', g.P.p.x, g.P.p.z, .5); g.say(g.P, 'PLIM', 1.4); g.hiljem?.(1.5, () => g.say(pill, 'üks noot. jätkub kahe aasta pärast', 2.4)); if (!o.klaver) { o.klaver = 1; g.add(30, 'mängisid ühe noodi'); } } });
        K.tegu({ id: 'vaikus', x: 0, z: 1, r: 1.6, label: 'Kuula vaikust', fn: () => { const g = G(); g.varu?.elu?.lahe?.(20); g.say(g.P, K.pick(['...ilus', '...kellegi kõht korises', '...peaaegu jäin magama']), 2.8); if (!o.vaikus) { o.vaikus = 1; g.add(40, 'olid terve hetke vait'); } } });
        K.tegu({ id: 'plaks', x: 4.4, z: -4.4, r: 1.4, label: 'Plaksuta', fn: () => { const g = G(), n = o.plaks = (o.plaks || 0) + 1; g.say(g.P, 'BRAAVO', 1.6); g.hiljem?.(1.7, () => g.say(pill, n > 2 ? 'keegi ei mängi ju' : 'aitäh. me pole veel alustanud', 2.4)); } });
      } }
    }, tapp: []
  });
}
