// The pub at Vallikraavi 4 on the foot of Toome hill: a pale yellow classicist house with a hipped tin roof and a carved brown door, in front of it two writers in bronze on a bench; inside the bar room and a book room with a fireplace. Frame: the middle of the north-east front, +z out to the corner of the street.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, KR = 0xe3cf94, VA = 0xf2eee0, KI = 0x8d877a, KAT = 0x8a4434, PT = 0x4a2a18, PUU = 0x8a5a32, RO = 0x2e5a44;
  const NURK = [[-9, 0], [-9.1, -10.1], [-7.4, -9.6], [-7.9, -17.1], [-18, -20], [-17, -22.9], [-25.1, -25.4], [-20.4, -41.3], [-2.6, -36], [-3.9, -31.7], [3.6, -29.7], [4.6, -33.5], [9, -32.2], [9, 0]];
  const cell = (x, y, w, h) => { const a = (x + 1) / 512, b = (x + w - 1) / 512, c = 1 - (y + h - 1) / 512, d = 1 - (y + 1) / 512; return [[a, c], [b, c], [b, d], [a, d]]; };
  const C = { kaar: cell(0, 0, 128, 192), aken: cell(128, 0, 96, 192), uks: cell(224, 0, 128, 192), maal: cell(352, 0, 160, 192), silt: cell(0, 192, 512, 80), raamat: cell(0, 272, 256, 128), menyy: cell(256, 272, 128, 160) };
  let PILT;
  const pildid = K => PILT ||= K.tex(512, 512, g => {
    const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, t = (q, x, y, px, c, w) => { g.fillStyle = c; g.font = `bold ${px}px Georgia,serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, x, y, w); };
    let s = 5; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    F('#e3cf94', 0, 0, 512, 512);
    g.fillStyle = '#f2eee0'; g.beginPath(); g.moveTo(8, 192); g.lineTo(8, 64); g.arc(64, 64, 56, PI, 0); g.lineTo(120, 192); g.fill(); g.fillStyle = '#e8a84a'; g.beginPath(); g.moveTo(18, 184); g.lineTo(18, 66); g.arc(64, 66, 46, PI, 0); g.lineTo(110, 184); g.fill(); F('#f2c870', 24, 120, 80, 58); for (const x of [40, 62, 86]) F('#f2eee0', x, 20, 4, 164); F('#f2eee0', 18, 70, 92, 5); F('#f2eee0', 18, 126, 92, 4); for (let i = 0; i < 6; i++) { F('#5a3018', 24 + i * 14, 160 - r() * 12, 8, 26); }
    F('#f2eee0', 128, 0, 96, 192); F('#d8ccb0', 128, 0, 96, 14); F('#f8f6ec', 134, 10, 84, 10); F('#3c5060', 142, 28, 68, 148); g.fillStyle = 'rgba(200,225,240,.35)'; g.beginPath(); g.moveTo(142, 28); g.lineTo(186, 28); g.lineTo(142, 108); g.fill(); F('#f2eee0', 174, 28, 5, 148); F('#f2eee0', 142, 74, 68, 5); F('#f2eee0', 142, 126, 68, 4); F('#d8ccb0', 134, 178, 84, 10);
    F('#f2eee0', 224, 0, 128, 192); F('#4a2a18', 236, 14, 104, 178); F('#2a160a', 287, 14, 3, 178); for (const x of [242, 294]) { for (const [y, h] of [[24, 56], [90, 40], [140, 44]]) { F('#6a3c22', x, y, 40, h); F('#3a2010', x + 6, y + 6, 28, h - 12); g.strokeStyle = '#8a5a34'; g.lineWidth = 2; g.beginPath(); g.ellipse(x + 20, y + h / 2, 10, h / 3.4, 0, 0, 7); g.stroke(); } } F('#d8b050', 278, 108, 6, 10); F('#d8b050', 293, 108, 6, 10);
    F('#3a2a18', 352, 0, 160, 192); F('#8aa0b0', 362, 10, 140, 172); F('#5a7a4a', 362, 110, 140, 72); F('#e3cf94', 400, 70, 60, 70); F('#8a4434', 392, 56, 76, 18); F('#4a2a18', 424, 108, 14, 32);
    F('#2a4a38', 0, 192, 512, 80); g.strokeStyle = '#d8b050'; g.lineWidth = 4; g.strokeRect(6, 198, 500, 68); t('VALLIKRAAVI KÕRTS', 256, 234, 40, '#f4dc98', 470);
    F('#3a2010', 0, 272, 256, 128); for (let j = 0; j < 4; j++) { for (let x = 3; x < 252;) { const w = 5 + r() * 9, h = 20 + r() * 8; F(['#8a2a24', '#2a4a68', '#2e5a34', '#b08a3a', '#5a3a5a', '#c8bc9a'][(r() * 6) | 0], x, 272 + j * 32 + 30 - h, w - 1, h); x += w; } F('#7a4a28', 0, 272 + j * 32 + 29, 256, 3); }
    F('#1c241e', 256, 272, 128, 160); t('TÄNA', 320, 292, 20, '#f4f0e0', 110); ['õlu 3', 'kali 2', 'seapraad 8', 'küüslauguleivad 4', 'luuletus tasuta'].forEach((q, i) => t(q, 320, 320 + i * 22, 14, '#e8e4d0', 116));
  });
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    const at = (x, z, a) => (i, y, d = 0) => [x + i * Math.cos(a) + d * Math.sin(a), y, z - i * Math.sin(a) + d * Math.cos(a)];
    const lapp = (m, x, y, z, a, w, h, u, d = 0) => { const p = at(x, z, a); nel(m, p(-w / 2, y, d), p(w / 2, y, d), p(w / 2, y + h, d), p(-w / 2, y + h, d), u); };
    const riba = (m, x, y, z, a, w, h, d) => { const p = at(x, z, a); nel(m, p(-w / 2, y, d), p(w / 2, y, d), p(w / 2, y + h, d), p(-w / 2, y + h, d)); nel(m, p(-w / 2, y + h, d), p(w / 2, y + h, d), p(w / 2, y + h), p(-w / 2, y + h)); nel(m, p(-w / 2, y), p(w / 2, y), p(w / 2, y, d), p(-w / 2, y, d)); nel(m, p(-w / 2, y), p(-w / 2, y, d), p(-w / 2, y + h, d), p(-w / 2, y + h)); nel(m, p(w / 2, y, d), p(w / 2, y), p(w / 2, y + h), p(w / 2, y + h, d)); };
    return { kolm, nel, lapp, riba, lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } } };
  };
  const EAVE = 10.2, katus = (P, h) => {
    const s = NURK.map(([x, z]) => new T.Vector2(x, z)); for (const [a, b, c] of T.ShapeUtils.triangulateShape(s, [])) { const p = i => [s[i].x, EAVE, s[i].y], A = p(a), B = p(b), C2 = p(c); (B[0] - A[0]) * (C2[2] - A[2]) - (B[2] - A[2]) * (C2[0] - A[0]) > 0 ? P.kolm(KAT, A, C2, B) : P.kolm(KAT, A, B, C2); }
    const A = [-9.5, h, .5], B = [9.5, h, .5], C2 = [9.5, h, -30.3], D = [-9.5, h, -30.3], E = [0, h + 3.4, -7.5], F = [0, h + 3.4, -22.3];
    P.kolm(KAT, A, B, E); P.nel(0x7c3a2c, B, C2, F, E); P.kolm(KAT, C2, D, F); P.nel(0x944a38, D, A, E, F);
  };
  const kirjanik = (K, P, g, x, pikk) => {
    const PR = K.mat(0x55503c, { emissive: 0x14120a }), PH = K.mat(0x77704e, { emissive: 0x1c1a0e }), o = (geo, m, X, Y, Z) => { const q = K.mesh(geo, m, X, Y, Z); g.add(q); return q; };
    const toru = (m, a, b, r0, r1) => { const d = new T.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), q = o(new T.CylinderGeometry(r1, r0, d.length(), 8), m, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); q.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); };
    const s = x < 0 ? 1 : -1;
    for (const i of [-.13, .13]) { toru(PR, [x + i, .56, 0], [x + i, .58, .44], .1, .09); toru(PR, [x + i, .58, .44], [x + i * 1.2, .06, .52], .08, .065); o(new T.BoxGeometry(.13, .08, .26), PR, x + i * 1.2, .04, .57); }
    toru(PR, [x, .5, -.04], [x, 1.14, -.1], .2, .25); toru(PH, [x, 1.1, -.08], [x, 1.26, -.07], .08, .07);
    o(new T.SphereGeometry(.14, 10, 8), PH, x, 1.38, -.05);
    const juuk = o(new T.SphereGeometry(.16, 10, 8), PR, x, pikk ? 1.37 : 1.44, -.1); juuk.scale.set(1.05, pikk ? 1.3 : .75, .9);
    if (!pikk) o(new T.BoxGeometry(.15, .035, .05), PR, x, 1.33, .09);
    for (const i of [-1, 1]) { const sis = i == s; toru(PR, [x + i * .26, 1.06, -.08], [x + i * .34, .8, .08], .07, .065); toru(PR, [x + i * .34, .8, .08], sis ? [x + i * .2, .9, .36] : [x + i * .17, .66, .33], .06, .05); o(new T.SphereGeometry(.055, 6, 5), PH, sis ? x + i * .2 : x + i * .17, sis ? .91 : .66, sis ? .39 : .36); }
    if (pikk) toru(PH, [x + .3, .06, .5], [x + .2, .72, .38], .018, .018);
  };

  Koht({
    id: 'tartu_vallikraavi_korts', nimi: 'Vallikraavi kõrts', x: 117267.65, z: 113912, a: 2.622, r: 36, kaugus: 260, etak: [714399], takso: [117260.5, 113899.5, 2.63],
    kauge(K) { const P = Pliiats(K); NURK.forEach((p, i) => { const q = NURK[(i + 1) % NURK.length]; P.nel(KR, [q[0], -3, q[1]], [p[0], -3, p[1]], [p[0], EAVE, p[1]], [q[0], EAVE, q[1]]); }); katus(P, EAVE); P.lopp(); },
    valis(K) {
      const G = () => K.G, o = K.o, M = pildid(K), P = Pliiats(K), maa = (x, z) => World.ground(...K.linna(x, z)) - K.g.position.y;
      M.emissive = new T.Color(0xffffff); M.emissiveMap = M.map; M.emissiveIntensity = .1;
      NURK.forEach((p, i) => {
        const q = NURK[(i + 1) % NURK.length], dx = p[0] - q[0], dz = p[1] - q[1], L = Math.hypot(dx, dz), a = Math.atan2(-dz, dx), mx = (p[0] + q[0]) / 2, mz = (p[1] + q[1]) / 2;
        P.nel(KR, [q[0], -3, q[1]], [p[0], -3, p[1]], [p[0], EAVE, p[1]], [q[0], EAVE, q[1]]);
        for (const [y, h, d, c] of [[3.75, .22, .16, VA], [EAVE - .45, .45, .34, VA], [EAVE - .75, .18, .14, VA]]) P.riba(c, mx, y, mz, a, L + d, h, d);
        K.kastR(mx, mz, a, L / 2, .18, -3, EAVE, null);
        if (L < 3) return;
        const esi = i == 13, ux = dx / L, uz = dz / L, n = esi ? 4 : Math.max(1, Math.round(L / 4));
        for (let k = 0; k < n; k++) {
          const u = (k + .5) / n * L, x = q[0] + ux * u, z = q[1] + uz * u, g = maa(x + Math.sin(a) * .4, z + Math.cos(a) * .4), uks = esi && k == 1;
          for (const y of [4.45, 7.2]) if (y > g + .2) { P.lapp(M, x, y, z, a, 1.35, 2.15, C.aken, .06); P.riba(VA, x, y + 2.2, z, a, 1.6, .14, .16); P.riba(VA, x, y - .14, z, a, 1.55, .12, .14); }
          if (!uks && g < 1.4) P.lapp(M, x, Math.max(g + .5, .7), z, a, 1.9, 2.8, C.kaar, .07);
        }
        for (let k = 0; k <= n; k++) { const u = Math.max(.3, Math.min(L - .3, k / n * L)); P.riba(VA, q[0] + ux * u, 3.95, q[1] + uz * u, a, .45, EAVE - 4.7, .1); }
        for (let k = 0, m = Math.ceil(L / 3); k < m; k++) { const u = (k + .5) / m * L, x = q[0] + ux * u, z = q[1] + uz * u, g = maa(x + Math.sin(a) * .2, z + Math.cos(a) * .2); P.riba(KI, x, -3, z, a, L / m + .02, Math.max(3.2, g + 3.6), .08); }
      });
      katus(P, EAVE);
      for (const [x, z] of [[-5, -10], [5, -20]]) { P.riba(0xd8c8a0, x, EAVE + 1, z, 0, .9, 3.2, .5); P.riba(KAT, x, EAVE + 4.2, z, 0, 1.1, .18, .6); }
      const ux = -2.25, uy = maa(ux, .5);
      P.lapp(M, ux, uy, 0, 0, 2.1, 3.1, C.uks, .12); P.riba(VA, ux, uy + 3.15, 0, 0, 2.7, .25, .45);
      P.lapp(M, 2.3, 3.98, 0, 0, 6.6, 1.03, C.silt, .2); P.lopp();
      K.box(ux - 1.3, uy - 1.5, 0, ux + 1.3, uy + .08, .7, K.mat(KI));
      for (const s of [-1, 1]) { const x = ux + s * 1.55; K.box(x - .03, uy + 2.65, .1, x + .03, uy + 2.75, .5, K.mat(0x2a2a2e), false); K.mesh(new T.BoxGeometry(.24, .34, .24), K.mat(0xffe4a0, { emissive: 0xc89040 }), x, uy + 2.45, .5); }
      K.uks(ux, .45, 0, { to: 'saal', label: 'Astu kõrtsi', y: uy, w: 2 });
      const bx = 4.6, bz = 1.55, ba = .5, by = maa(bx, bz), pink = new T.Group(); pink.position.set(bx, by, bz); pink.rotation.y = ba; K.g.add(pink);
      const kast = (x0, y0, z0, x1, y1, z1, c) => { const q = K.mesh(new T.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), K.mat(c), (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); pink.add(q); };
      kast(-1.45, .36, -.3, 1.45, .48, .3, 0xa8a49a); for (const x of [-1.25, 1.25]) kast(x - .14, -.3, -.26, x + .14, .36, .26, 0x8d877a); kast(-1.45, .48, -.34, 1.45, 1.05, -.24, 0xa8a49a); kast(-1.7, -.25, -.45, 1.7, .025, .85, 0x77736a);
      kirjanik(K, P, pink, -.82, true); kirjanik(K, P, pink, .82, false);
      const pl = (i, d) => [bx + i * Math.cos(ba) + d * Math.sin(ba), bz - i * Math.sin(ba) + d * Math.cos(ba)];
      for (const i of [-.95, .95]) { const [x, z] = pl(i, -.02); K.kastR(x, z, ba, .42, .36, by - .5, by + 1.1, null); }
      let sc = null;
      const maha = () => { const g = G(); if (!sc || g.P.sc !== sc) return; g.P.sc = null; g.P.p.set(...sc.out.slice(0, 3)); g.P.face = sc.out[3]; sc = null; };
      const mina = (t, s = 2.4) => G().say(G().P, t, s), kuju = i => ({ p: K.g.localToWorld(new T.Vector3(...[pl(i, 0)[0], by + 1.5, pl(i, 0)[1]])) });
      const [ex, ez] = pl(0, 1.25);
      K.tegu({ id: 'vahele', x: ex, z: ez, y: by, r: 1.5, on: () => !G().P.sc, label: 'Istu nende vahele', fn() { const g = G(), c = g.koht?.(K, bx, bz, ba), v = g.koht?.(K, ex, ez, ba); if (!c || !v || g.P.sc) return; sc = g.P.sc = { x: c.x, y: c.y + by + .48, z: c.z, face: c.face, cam: [c.face + PI - .25, .15, 3.4], out: [v.x, v.y + by, v.z, v.face], pose: (m, t) => { g.sit?.(m, t); m.armL?.rotation.set(-.5, 0, .1); m.armR?.rotation.set(-.5, 0, -.1); } }; mina('tehke ruumi, härrad'); o.istus = (o.istus || 0) + 1; if (o.istus == 1) g.add(80, 'istusid kahe kirjaniku vahele'); } });
      K.tegu({ id: 'soovitus', x: bx, z: bz, sc: 1, label: 'Küsi raamatusoovitust', fn() { const n = o.raamat = (o.raamat || 0) + 1; G().say(kuju(n % 2 ? -.82 : .82), ['loe midagi paksu, hakkab uni', 'alusta lõpust, hoiad aega kokku', 'minu oma. teised on kehvemad', 'kirjuta ise, sul on juba nägu'][(n - 1) % 4], 2.8); } });
      K.tegu({ id: 'tous', x: bx, z: bz, sc: 1, label: 'Tõuse püsti', fn: maha });
      K.tegu({ id: 'olu_neile', x: pl(-1.9, .8)[0], z: pl(-1.9, .8)[1], y: by, r: 1, label: 'Paku neile õlut', fn() { mina(K.pick(['nad on pronksist, rohkem mulle', 'ei joo. kirjanikud, ja ei joo', 'vaikimine on nõusolek, joon ise'])); G().fx?.('gulp'); } });
      K.inimene({ x: -6.4, z: 2.4, y: maa(-6.4, 2.4), a: .7, nimi: 'luuletaja Mart', pose: 'seisab', jutt: ['need kaks vaidlevad juba aastaid', 'mina ootan, millal nad arve maksavad', 'sees on soojem ja õlu märjem', 'riimin midagi opeli peale. ei riimu'], look: { age: 29, top: 0x6a5030, hair: 0x3a2618 } });
    },
    sees: {
      saal: { h: 3.6, valgus: { taevas: 0xffe8c8, maa: 0x5a3a24 }, tee(K) {
        const G = () => K.G, o = K.o, M = pildid(K); M.emissiveIntensity = .45; const P = Pliiats(K), x0 = -8, x1 = 8, z0 = -12, z1 = -.4, H = 3.6;
        K.pind(x0, z0, x1, z1, 0);
        for (let i = 0; i < 16; i++) P.nel(i % 2 ? 0x7a5434 : 0x6e4a2c, [x0 + i, 0, z1], [x0 + i + 1, 0, z1], [x0 + i + 1, 0, z0], [x0 + i, 0, z0]);
        const sein = (ax, az, bx, bz) => { P.nel(RO, [ax, 0, az], [bx, 0, bz], [bx, 1.1, bz], [ax, 1.1, az]); P.nel(0xd8bc84, [ax, 1.1, az], [bx, 1.1, bz], [bx, H, bz], [ax, H, az]); };
        sein(x0, z0, x1, z0); sein(x1, z0, x1, z1); sein(x1, z1, x0, z1); sein(x0, z1, x0, z0);
        for (const [a, b, c, d] of [[x0 - .2, z0, x0, z1], [x1, z0, x1 + .2, z1], [x0, z0 - .2, x1, z0], [x0, z1, x1, z1 + .2]]) K.takista(a, 0, b, c, H, d);
        P.nel(0x9a7a54, [x0, H, z0], [x1, H, z0], [x1, H, z1], [x0, H, z1]); for (let x = x0 + 2; x < x1; x += 3) P.riba(PT, x, H - .25, (z0 + z1) / 2, H2, z1 - z0, .25, .15);
        P.lapp(M, -2.25, 0, z1 - .02, PI, 1.8, 2.8, C.uks); K.uks(-2.25, -.55, PI, { to: null, label: 'Mine välja', w: 1.8 });
        P.lapp(M, 5, 0, z0 + .02, 0, 1.8, 2.7, C.uks); P.riba(VA, 5, 2.75, z0, 0, 2.3, .15, .1); K.uks(5, z0 + .15, 0, { to: 'tuba', label: 'Mine raamatutuppa', w: 1.8 });
        for (const x of [2.4, 6]) P.lapp(M, x, .7, z1 - .02, PI, 1.6, 2.4, C.kaar);
        P.lapp(M, x1 - .03, 1.3, -8.4, -H2, 1.6, 1.9, C.maal); P.lapp(M, x1 - .03, 1, -3.4, -H2, 1.1, 1.4, C.menyy);
        P.lopp();
        K.asi('baarilett', -4.6, -9.6, 0, { w: 4.4 }); K.asi('pudeliriiul', -4.6, -11.65, 0, { w: 4.4 }); K.asi('olletapp', -3.6, -9.6, 0, { y: 1.05, n: 3 });
        for (const x of [-6, -4.8, -3.6]) { K.asi('baaripukk', x, -8.6, 0); K.iste(x, -8.6, PI, { h: .75 }); }
        for (const [x, z] of [[3.4, -8], [3.4, -3.6], [-5, -3.6]]) { K.asi('laud_baar', x, z, 0); for (const s of [-1, 1]) { K.asi('tool', x + s * .95, z, -s * H2); K.iste(x + s * .95, z, -s * H2, { h: .46 }); } }
        K.asi('noolelaud', x0 + .1, -6.5, H2, { y: 1.3 });
        const baar = K.inimene({ x: -4.9, z: -10.7, a: 0, nimi: 'kõrtsmik Peeter', pose: 'tootab', jutt: ['õlu on külm, jutt soe', 'kirjanikud istuvad õues, neil pole raha', 'vihmaga tuleb rahvas sisse', 'arve maksab see, kes luuletas'], look: { age: 45, top: 0x2a3a30, beard: true, hair: 0x5a3a22 } });
        K.inimene({ x: 4.35, z: -8, a: -H2, nimi: 'filoloog Liis', pose: 'istub', jutt: ['komad on tähtsamad kui sina arvad', 'kirjutan doktoritööd. seitsmes aasta', 'ära sega, ma olen lause keskel'], look: { age: 31, woman: 1, top: 0x7a2a3a } });
        K.tegu({ id: 'olu', x: -4.4, z: -8, r: 1.6, label: 'Võta õlu, 3 €', fn() { const g = G(); if (!g.maksa(3)) return g.say(baar, 'kolm eurot, mitte kolm sõna', 2.4); g.fx?.('cash'); g.take?.('beer'); g.say(baar, K.pick(['palun, proosaga pooleks', 'vaht on tasuta', 'see on hea aastakäik, teisipäev']), 2.4); } });
        K.tegu({ id: 'nool', x: -6.7, z: -6.5, r: 1.2, label: 'Viska noolt', fn() { const g = G(), p = K.pick([20, 1, 50, 0, 17]); g.fx?.('hit'); g.say(g.P, p == 50 ? 'KÜMNESSE' : p ? `sain ${p} punkti` : 'tabasin seina', 2.2); if (p == 50 && !o.kymme) { o.kymme = 1; g.add(80, 'tabasid kõrtsis südamikku'); } } });
        K.tegu({ id: 'liis', x: 4.4, z: -6.9, r: 1.1, label: 'Loe talle luuletust', fn() { const g = G(), n = o.luule = (o.luule || 0) + 1; g.say(g.P, ['roosid on punased, opel on roostes', 'Emajõgi voolab, minul on janu', 'oh Kerb, su müts on nagu pilv'][(n - 1) % 3], 2.8); g.hiljem?.(3, () => g.say(g.P, 'ta pani kõrvaklapid pähe', 2)); if (n == 1) g.add(50, 'esinesid kõrtsis luuletajana'); } });
        K.valgus(-4.5, 3, -9, 0xffc880, 9, 11); K.valgus(3.5, 3, -6, 0xffd8a0, 10, 12); K.valgus(-3, 3, -2.5, 0xffd8a0, 6, 9);
      } },
      tuba: { h: 3.4, valgus: { taevas: 0xffe0b8, maa: 0x4a2a1c }, tee(K) {
        const G = () => K.G, o = K.o, M = pildid(K); M.emissiveIntensity = .4; const P = Pliiats(K), x0 = -1, x1 = 8, z0 = -20, z1 = -12, H = 3.4;
        K.pind(x0, z0, x1, z1, 0);
        P.nel(0x5a3620, [x0, 0, z1], [x1, 0, z1], [x1, 0, z0], [x0, 0, z0]); P.nel(0x8a2e2a, [1.2, .01, -14], [6, .01, -14], [6, .01, -18.4], [1.2, .01, -18.4]);
        const sein = (ax, az, bx, bz) => P.nel(0x6a3a34, [ax, 0, az], [bx, 0, bz], [bx, H, bz], [ax, H, az]);
        sein(x0, z0, x1, z0); sein(x1, z0, x1, z1); sein(x1, z1, x0, z1); sein(x0, z1, x0, z0);
        for (const [a, b, c, d] of [[x0 - .2, z0, x0, z1], [x1, z0, x1 + .2, z1], [x0, z0 - .2, x1, z0], [x0, z1, x1, z1 + .2]]) K.takista(a, 0, b, c, H, d);
        P.nel(0xc8b090, [x0, H, z0], [x1, H, z0], [x1, H, z1], [x0, H, z1]);
        P.lapp(M, 5, 0, z1 - .02, PI, 1.8, 2.7, C.uks); K.uks(5, z1 - .15, PI, { to: 'saal', label: 'Mine baari', w: 1.8 });
        for (const z of [-14.2, -16.4, -18.6]) for (const y of [.3, 1.45]) P.lapp(M, x0 + .03, y, z, H2, 2.1, 1.1, C.raamat);
        K.takista(x0, 0, -19.8, x0 + .35, 2.6, -13);
        P.lapp(M, x1 - .03, 1.4, -16, -H2, 1.8, 1.7, C.maal);
        P.lopp();
        K.asi('kamin', 3.5, z0 + .35, 0);
        for (const s of [-1, 1]) { K.asi('tugitool', 3.5 + s * 1.6, -17.6, -s * .7 , { col: 0x2e5a44 }); K.iste(3.5 + s * 1.6, -17.6, -s * .7, { h: .45 }); }
        K.asi('laud_ymar', 3.5, -17.2, 0); K.asi('lamp', 7.3, -19.3, 0);
        const prof = K.inimene({ x: .8, z: -18.6, a: .6, nimi: 'professor Uno', pose: 'seisab', jutt: ['olen kolm korda sama peatükki lugenud', 'kamina ees mõtleb paremini', 'tudengid arvavad, et ma magan. õigus', 'raamatut ei joota'], look: { age: 72, glasses: 1, top: 0x5a4a3a, hair: 0xd8d8d0 } });
        K.tegu({ id: 'raamat', x: .5, z: -15.5, r: 1.3, label: 'Võta raamat riiulist', fn() { const g = G(), n = o.riiul = (o.riiul || 0) + 1; g.fx?.('pick'); g.say(g.P, ['1000 kokteili, lõpuni loetud', 'Opeli remont, leheküljed puudu', 'luulekogu, keegi on õlut peale ajanud', 'telefonikataloog. põnev, palju tegelasi'][(n - 1) % 4], 2.8); if (n == 4) g.add(60, 'lugesid neli kaant läbi'); } });
        K.tegu({ id: 'kamin', x: 3.5, z: -18.5, r: 1.2, label: 'Soojenda käsi', fn() { const g = G(); g.say(g.P, K.pick(['nüüd on sõrmed tagasi', 'habe hakkas suitsema', 'siit ma ei lahku']), 2.4); } });
        K.tegu({ id: 'uno', x: 1.3, z: -17.3, r: 1.1, label: 'Küsi tarkust', fn() { G().say(prof, K.pick(['ära joo tühja kõhuga', 'iga lugu on pikem kui vaja', 'kirjuta üles, hommikul ei mäleta']), 2.8); } });
        K.valgus(3.5, 1.2, -19, 0xff9a40, 9, 10); K.valgus(5, 2.9, -14.5, 0xffd8a0, 7, 9);
      } }
    }, tapp: []
  });
}
