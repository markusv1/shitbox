// Karksi linnus: the white church with a leaning tower and a green helmet, the fieldstone and brick ruins of the order castle on the hill, a village swing; inside the church the gilded altar, the old organ and a plumb line. Frame: the foot of the tower front, +z out to the yard, the ruins to -x.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const VA = 0xf1ece0, PU = 0x94382c, RO = 0x6f9c5a, TU = 0x4a2f1c, KU = 0xc9a03a, PUU = 0x6a543c, KAT = 0x45403a, KALLE = .09;
  function Pliiats(K) {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    return {
      kolm, nel,
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } }
    };
  }
  let MK, MV, MA;
  const pildid = K => {
    if (MK) return; let s = 23; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    const kivid = g => { g.fillStyle = '#8f826c'; g.fillRect(0, 0, 256, 256); for (let j = 0, y = 0; y < 256; j++) { const h = j % 2 ? 24 : 30; let x = r() * 30; const x0 = x; while (x < x0 + 256) { let w = 24 + r() * 28; if (x0 + 256 - x - w < 20) w = x0 + 256 - x; const c = ['#7c6a56', '#66645f', '#86563e', '#8e7e66', '#544d45', '#75685a'][r() * 6 | 0]; for (const k of [0, -256]) { g.fillStyle = c; g.beginPath(); g.ellipse(x + k + w / 2, y + h / 2, w / 2 - 2, h / 2 - 1, (r() - .5) * .3, 0, 7); g.fill(); } x += w; } y += h; if (y > 228) break; } };
    MV = K.tex(256, 256, kivid); MV.map.wrapS = MV.map.wrapT = T.RepeatWrapping;
    MK = K.tex(256, 256, g => { g.fillStyle = '#eee9dc'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 200; i++) { const x = r() * 256, y = r() * 256, v = r(); g.fillStyle = v < .1 ? 'rgba(160,110,80,.3)' : v < .5 ? 'rgba(170,160,140,.16)' : 'rgba(255,255,250,.45)'; for (const X of [x, x - 256]) for (const Y of [y, y - 256]) { g.beginPath(); g.ellipse(X, Y, 3 + v * 10, 2 + v * 6, r() * 3, 0, 7); g.fill(); } } });
    MK.map.wrapS = MK.map.wrapT = T.RepeatWrapping;
    MA = K.tex(256, 256, g => { const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
      const q = g.createRadialGradient(64, 60, 6, 64, 70, 150); q.addColorStop(0, '#fff2c0'); q.addColorStop(.3, '#a86a38'); q.addColorStop(1, '#2a2a48'); F(q, 0, 0, 128, 200); F('#f6f2e6', 52, 56, 24, 70); F('#e8c8a4', 59, 38, 10, 18); g.fillStyle = '#e8c8a4'; g.beginPath(); g.arc(64, 38, 9, 0, 7); g.fill(); F('#e8c8a4', 34, 62, 18, 7); F('#e8c8a4', 76, 48, 20, 7); F('#c0303a', 76, 60, 12, 60); F('#8a8478', 20, 160, 88, 40); F('#5a2a30', 14, 138, 26, 30); F('#2c4a6e', 92, 142, 24, 26);
      F('#f2ecdc', 128, 0, 128, 60); g.fillStyle = '#3a2412'; g.font = 'bold 17px Georgia,serif'; g.textAlign = 'center'; g.fillText('LAULUD', 192, 20); g.fillText('12   140   7', 192, 46);
      F('#5a4028', 128, 64, 128, 40); g.fillStyle = '#f0e4c0'; g.font = 'bold 17px Georgia,serif'; g.fillText('KARKSI LINNUS', 192, 90, 118);
    });
    MA.emissive = new T.Color(0xffffff); MA.emissiveMap = MA.map; MA.emissiveIntensity = .22;
  };
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8);
  const kalle = P => { const f = p => p.length && [p[0], p[1], p[2] + Math.max(0, p[1]) * KALLE], Q = { ...P }; Q.kolm = (m, a, b, c, u) => P.kolm(m, f(a), f(b), f(c), u); Q.nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { Q.kolm(m, a, b, c, [u[0], u[1], u[2]]); Q.kolm(m, a, c, d, [u[0], u[2], u[3]]); }; return Q; };
  const torn = (P0, lahe) => {
    const P = Pliiats.peale(kalle(P0)), w = lahe ? MK : 0xe6e0d0;
    P.kast(w, -3.4, -1.5, -6.6, 3.4, 16, 0); P.kast(PU, -3.7, 16, -6.9, 3.7, 16.4, .3);
    for (const [r0, r1, y, h] of [[4.5, 4.35, 16.4, .7], [4.35, 3.6, 17.1, 1], [3.6, 2.2, 18.1, .8], [2.2, 1.9, 18.9, .5]]) P.toru(RO, 0, y, -3.3, r0, r1, h, 8, PI / 8);
    for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2 + PI / 8; P.toru(RO, Math.sin(a) * 1.65, 19.4, -3.3 + Math.cos(a) * 1.65, .16, .16, 2.3, 5); }
    P.toru(0x2a2620, 0, 19.4, -3.3, .5, .4, 1.9, 6); P.toru(PU, 0, 21.7, -3.3, 2.1, 2.1, .25, 8, PI / 8);
    for (const [r0, r1, y, h] of [[1.95, 1.75, 21.95, .6], [1.75, 1.05, 22.55, .8], [1.05, .3, 23.35, .6], [.3, .1, 23.95, 1]]) P.toru(RO, 0, y, -3.3, r0, r1, h, 8, PI / 8);
    P.toru(KU, 0, 24.95, -3.3, .1, .36, .28, 7); P.toru(KU, 0, 25.23, -3.3, .36, .05, .28, 7); P.kast(KU, -.04, 25.4, -3.34, .04, 26.5, -3.26); P.kast(KU, -.3, 26, -3.34, .3, 26.08, -3.26);
    if (!lahe) return;
    for (const [x, z, a] of [[0, 0, 0], [3.4, -3.3, H2], [-3.4, -3.3, -H2]]) { for (const y of [4.6, 8.8, 12.9]) { P.kaar(0xd8d0bc, x, y - .15, z, a, 1.35, 2.15, .03); P.kaar(0x8a3228, x, y, z, a, 1, 1.8, .07); } P.kast(VA, -3.45, 7.6, -6.65, 3.45, 7.75, .05); }
    P.kaar(0xd8d0bc, 0, 0, 0, 0, 2.5, 3.6, .04); P.kaar(PU, 0, 0, 0, 0, 1.9, 3.2, .08); P.kast(0x3a1a14, -.03, 0, .06, .03, 2.8, .11); P.kast(0xd8d0bc, -1.5, 3.75, 0, 1.5, 4, .2);
  };
  Pliiats.peale = P => ({ ...P,
    sein(m, x0, z0, x1, z1, y0, y1) { const w = Math.hypot(x1 - x0, z1 - z0) / 4; P.nel(m, [x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0], [[0, y0 / 4], [w, y0 / 4], [w, y1 / 4], [0, y1 / 4]]); },
    kast(m, x0, y0, z0, x1, y1, z1) { this.sein(m, x0, z1, x1, z1, y0, y1); this.sein(m, x1, z0, x0, z0, y0, y1); this.sein(m, x1, z1, x1, z0, y0, y1); this.sein(m, x0, z0, x0, z1, y0, y1); P.nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); P.nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
    toru(m, x, y, z, r0, r1, h, n = 8, a0 = 0) { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; P.nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); P.kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } },
    kaar(m, x, y, z, a, w, h, d = .05) { const c = Math.cos(a), s = Math.sin(a), l = [[-w / 2, 0], [w / 2, 0]]; for (let i = 0; i <= 8; i++) { const q = i / 8 * PI; l.push([Math.cos(q) * w / 2, h - w / 2 + Math.sin(q) * w / 2]); } const p = ([i, j]) => [x + i * c + d * s, y + j, z - i * s + d * c]; for (let i = 0; i < l.length; i++) P.kolm(m, p([0, h * .45]), p(l[i]), p(l[(i + 1) % l.length])); }
  });
  const kirik = (P, lahe) => {
    const w = lahe ? MK : 0xe6e0d0; torn(P, lahe);
    P.sein(w, -7.3, -6.6, -3.4, -6.6, -1.5, 8.6); P.sein(w, 3.4, -6.6, 7.9, -6.6, -1.5, 8.6); P.sein(w, 7.9, -6.6, 7.9, -35, -1.5, 8.6); P.sein(w, -7.3, -34, -7.3, -6.6, -1.5, 8.6); P.sein(w, 7.9, -35, -7.3, -34, -1.5, 8.6);
    P.kolm(w, [-7.3, 8.6, -6.62], [7.9, 8.6, -6.62], [.3, 14.2, -6.62]); P.kolm(w, [7.9, 8.6, -34.6], [-7.3, 8.6, -34.6], [.3, 14.2, -34.6]);
    P.nel(RO, [8.4, 8.4, -6.3], [8.4, 8.4, -35.2], [.3, 14.5, -35.2], [.3, 14.5, -6.3]); P.nel(RO, [-7.8, 8.4, -35.2], [-7.8, 8.4, -6.3], [.3, 14.5, -6.3], [.3, 14.5, -35.2]);
    P.sein(w, 2.4, -34.8, 2.4, -42.5, -1.5, 6); P.sein(w, 2.4, -42.5, -5.4, -42.4, -1.5, 6); P.sein(w, -5.4, -42.4, -5.4, -34, -1.5, 6);
    P.kolm(w, [2.4, 6, -42.45], [-5.4, 6, -42.45], [-1.5, 9.6, -42.45]); P.nel(RO, [2.8, 5.8, -34.6], [2.8, 5.8, -42.8], [-1.5, 9.9, -42.8], [-1.5, 9.9, -34.6]); P.nel(RO, [-5.8, 5.8, -42.8], [-5.8, 5.8, -34.6], [-1.5, 9.9, -34.6], [-1.5, 9.9, -42.8]);
    if (!lahe) return;
    const aken = (x, y, z, a, wd, h) => { P.kaar(0xd8d0bc, x, y - .15, z, a, wd + .35, h + .35, .03); P.kaar(0x3b4650, x, y, z, a, wd, h, .07); const c = Math.cos(a), s = Math.sin(a), at = (i, j) => [x + i * c + .09 * s, y + j, z - i * s + .09 * c]; for (let j = .6; j < h - .7; j += .6) P.nel(0x9aa4a8, at(-wd / 2, j), at(wd / 2, j), at(wd / 2, j + .05), at(-wd / 2, j + .05)); P.nel(0x9aa4a8, at(-.03, 0), at(.03, 0), at(.03, h - .1), at(-.03, h - .1)); };
    for (const z of [-12, -20, -28]) { aken(7.9, 2.6, z, H2, 1.6, 4.2); aken(-7.3, 2.6, z, -H2, 1.6, 4.2); }
    aken(2.4, 2, -38.5, H2, 1.2, 2.8); aken(-1.5, 2, -42.5, PI, 1.4, 3); P.kaar(PU, 7.9, 0, -16, H2, 1.4, 2.7, .1); P.kaar(PU, -7.3, 0, -24, -H2, 1.4, 2.7, .1);
    for (const x of [7.9, -7.3]) P.kast(VA, x - .3, 8.3, -34.6, x + .3, 8.6, -6.6);
  };
  const MUUR = [[-116, -61.5, -106, -63, 3, 7], [-103, -63.5, -87.5, -66, 2, 4.5], [-63, -64, -50, -62, 2.5, 6], [-46, -61, -33, -59, 1.5, 3.5], [-29, -58.5, -21, -57, 2, 5], [-119, -48, -96, -36, 1.2, 3.8], [-90, -34, -72, -38, .9, 2.4], [-124, -54, -122, -30, 1.5, 4]];

  Koht({
    id: 'karksi_linnus', nimi: 'Karksi linnus', x: 50262.3, z: 146556.8, a: -.936, r: 135, kaugus: 700, etak: [236350, 247050, 7525043], takso: [50236.4, 146501.4, -0.94],
    valis(K) {
      pildid(K); const P = Pliiats.peale(Pliiats(K)), G = () => K.G, o = K.o, maa = (x, z) => G()?.W?.ground ? G().W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      let s = 5; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
      kirik(P, true);
      const plokk = (x, z, a, hw, hd, y0, y1, m = MV, solid = true) => { const c = Math.cos(a), q = Math.sin(a), p = (u, v) => [x + u * c + v * q, z - u * q + v * c], n = [p(-hw, hd), p(hw, hd), p(hw, -hd), p(-hw, -hd)]; for (let i = 0; i < 4; i++) P.sein(m, ...n[i], ...n[(i + 1) % 4], y0, y1); P.nel(m, ...n.map(([X, Z]) => [X, y1, Z])); if (solid) K.kastR(x, z, a, hw, hd, y0, y1, null); };
      for (const [x0, z0, x1, z1, lo, hi] of MUUR) {
        const L = Math.hypot(x1 - x0, z1 - z0), n = Math.ceil(L / 2.4), a = Math.atan2(-(z1 - z0), x1 - x0);
        for (let i = 0; i < n; i++) { const t = (i + .5) / n, x = x0 + (x1 - x0) * t, z = z0 + (z1 - z0) * t, h = maa(x, z), H = lo + (hi - lo) * r() * r() + (i % 4 == 1 ? (hi - lo) * .4 : 0);
          plokk(x, z, a, L / n / 2 + .02, .65, h - .8, h + H); if (r() < .5) plokk(x + (r() - .5), z, a, .35 + r() * .5, .55, h + H, h + H + .3 + r() * .6, MV, false);
          if (r() < .28 && H > 2) plokk(x, z, a, .55, .68, h + .5 + r(), h + 1.6 + r() * .6, 0x9a4c38, false); }
      }
      const katus = (x, z, hw, hd, y, h) => { P.nel(KAT, [x + hw + .5, y, z + hd + .5], [x + hw + .5, y, z - hd - .5], [x, y + h, z - hd - .5], [x, y + h, z + hd + .5]); P.nel(KAT, [x - hw - .5, y, z - hd - .5], [x - hw - .5, y, z + hd + .5], [x, y + h, z + hd + .5], [x, y + h, z - hd - .5]); for (const k of [hd, -hd]) { P.kolm(PUU, [x - hw, y, z + k], [x + hw, y, z + k], [x, y + h - .1, z + k]); P.kolm(PUU, [x + hw, y, z + k], [x - hw, y, z + k], [x, y + h - .1, z + k]); } };
      { const x = -116, z = -54, h = maa(x, z); plokk(x, z, 0, 3.6, 3.6, h - 1, h + 9); plokk(x, z, 0, 3.75, 3.75, h - 1, h + 1.2, MV, false); katus(x, z, 3.6, 3.6, h + 9, 1.8); P.kaar(0x9a4c38, x + 3.6, h, z, H2, 2.2, 3.2, .04); P.kaar(0x201c18, x + 3.6, h, z, H2, 1.6, 2.8, .08); P.kast(0x201c18, x + 3.56, h + 5.4, z - .4, x + 3.66, h + 6.4, z + .4); P.kast(0x201c18, x - .4, h + 5.4, z + 3.56, x + .4, h + 6.4, z + 3.66); }
      { const x = -68, z = -61, h = maa(x, z); plokk(x - 4, z, 0, .6, 4.5, h - .8, h + 3.6); plokk(x, z - 4, 0, 4, .6, h - .8, h + 3.6); plokk(x - .5, z + 4, 0, 3.5, .6, h - .8, h + 3); katus(x, z, 4.4, 4.6, h + 4.3, 2.2); for (const [u, v] of [[4, -4], [4, 4], [-4, 4], [-4, -4]]) { P.kast(PUU, x + u - .14, h, z + v - .14, x + u + .14, h + 4.4, z + v + .14); K.ring(x + u, z + v, .2, h, h + 4); }
        P.kaar(0x9a4c38, x - 3.4, h, z, H2, 2.4, 2.8, .05); P.kaar(0x241e1a, x - 3.4, h, z, H2, 1.7, 2.4, .1);
        P.kast(0x6a4022, x - 2.9, h, z - 2.9, x - 1.6, h + .6, z - 2.1); P.kast(KU, x - 2.92, h + .42, z - 2.55, x - 1.56, h + .5, z - 2.45); K.takista(x - 2.9, h, z - 2.9, x - 1.6, h + .6, z - 2.1);
        for (let i = 0; i < 9; i++) { const a = i / 9 * PI * 2; P.toru(0x77726a, x + Math.sin(a) * .7, h - .05, z + Math.cos(a) * .7, .2, .12, .25, 5); }
        for (let i = 0; i < 4; i++) P.toru(TU, x + Math.sin(i * 1.6) * .2, h, z + Math.cos(i * 1.6) * .2, .08, .06, .4, 5);
        P.kast(PUU, x - .9, h + .42, z + 2.4, x + 1.5, h + .5, z + 2.9); for (const u of [-.8, 1.3]) P.kast(PUU, x + u, h, z + 2.45, x + u + .12, h + .42, z + 2.85); K.takista(x - .9, h, z + 2.4, x + 1.5, h + .45, z + 2.9); K.iste(x + .3, z + 2.62, PI, { h: .5, y: h }); }
      { const h = maa(-12, -2); for (const u of [-1.1, 1]) P.kast(PUU, -12 + u, h, -2.05, -11.88 + u, h + 1.9, -1.93); P.kast(PUU, -13.2, h + .9, -2.03, -10.8, h + 1.95, -1.97); P.nel(MA, [-13, h + 1.05, -1.96], [-11, h + 1.05, -1.96], [-11, h + 1.75, -1.96], [-13, h + 1.75, -1.96], [[.5, .6], [1, .6], [1, .75], [.5, .75]]); K.takista(-13.2, h, -2.1, -10.8, h + 2, -1.9); }
      const KX = -30, KZ = -18, kh = maa(KX, KZ), kiik = new T.Group(), osa = (geo, c, x, y, z) => kiik.add(K.mesh(geo, K.mat(c), x, y, z));
      for (const x of [-1.7, 1.7]) { for (const z of [-1, 1]) { const q = K.mesh(new T.BoxGeometry(.18, 4.1, .18), K.mat(PUU), KX + x, kh + 1.95, KZ + z * .55); q.rotation.x = -z * .27; } K.takista(KX + x - .15, kh, KZ - 1.1, KX + x + .15, kh + 3, KZ + 1.1); }
      P.kast(PUU, KX - 2, kh + 3.8, KZ - .1, KX + 2, kh + 4, KZ + .1);
      for (const x of [-1, 1]) osa(new T.BoxGeometry(.08, 3.3, .08), PUU, x, -1.65, 0); osa(new T.BoxGeometry(2.4, .1, .7), 0x8a6a44, 0, -3.3, 0); kiik.position.set(KX, kh + 3.8, KZ); K.g.add(kiik); K.lahti(kiik);
      P.lopp();
      K.takista(-3.4, -2, -6.6, 3.4, 16, 0); K.takista(-7.3, -2, -34.6, 7.9, 9, -6.6); K.takista(-5.4, -2, -42.5, 2.4, 6, -34);
      K.uks(0, .45, 0, { to: 'kirik', label: 'Astu kirikusse', w: 2.2 });
      K.uks(8.15, -16, H2, { to: 'kirik', label: 'Astu kõrvaluksest', w: 1.6, y: maa(8.4, -16) });
      K.uks(-7.55, -24, -H2, { to: 'kirik', label: 'Astu kõrvaluksest', w: 1.6, y: maa(-7.8, -24) });
      const gh = maa(-57, -55), giid = K.inimene({ x: -57, z: -55, y: gh, a: .7, nimi: 'giid Riina', pose: 'seisab', jutt: ['ordu ehitas, sõda lammutas, meie vaatame', 'telliskivi vahel on põllukivi, nagu sinu plaanid', 'kirik tehti linnuse kividest. taaskasutus', 'all on ürgorg. ära veere sinna', 'torn on viltu. ei, sa ei ole purjus'], look: { top: 0x7a3a2c, hair: 0x9a7a4a, female: 1, age: 45 } });
      const th = maa(5, 6), taat = K.inimene({ x: 5, z: 6, y: th, a: -.6, nimi: 'kellamees Jüri', pose: 'seisab', jutt: ['torn kaldub lääne poole. seal on õhtusöök', 'vaiad pandi alla, enam ei vaju. vist', 'ma seisan ka viltu, siis paistab sirge'], look: { top: 0x3a3a44, hair: 0xd0d0d0, age: 70 } });
      const tegu = (id, x, z, label, fn, rr = 1.8) => K.tegu({ id, x, z, y: maa(x, z), r: rr, label, fn });
      tegu('toeta', -2.6, 3, 'Toeta torni', () => { const g = G(), n = o.toeta = (o.toeta || 0) + 1; g.say(g.P, ['HÕÕÕ', 'ta liikus! vist', 'poisid, appi', 'selg andis enne alla'][(n - 1) % 4], 2.2); g.hiljem?.(2.3, () => g.say(taat, n > 2 ? 'sa lükkad valelt poolt' : 'hoia, ma käin söömas', 2.6)); if (n == 1) g.add(100, 'toetasid Karksi torni'); });
      tegu('mooda', 2.6, 3, 'Mõõda kallet', () => { const g = G(), n = o.mooda = (o.mooda || 0) + 1; g.say(g.P, ['üle kahe meetri viltu', 'ikka viltu', 'pärast õlut on sirge'][(n - 1) % 3], 2.4); if (n == 1) g.add(60, 'mõõtsid kallet silma järgi'); });
      K.tegu({ id: 'silt', x: -12, z: -.8, y: maa(-12, -1), r: 1.5, label: 'Loe silti', fn: () => { const g = G(); g.say(g.P, K.pick(['linnus lammutati põhjasõjas', 'kirik on 1770ndatest', 'siin on kirjas: ära roni. liiga hilja']), 3); if (!o.silt) { o.silt = 1; g.add(30, 'lugesid silti'); } } });
      tegu('karju', -75, -45, 'Karju varemetes', () => { const g = G(); g.say(g.P, 'HALLOOO', 1.8); for (const [t, q] of [[1.2, 'HALLOO...'], [2.3, 'halloo...'], [3.4, 'ole vait...']]) g.hiljem?.(t, () => g.toast(q)); if (!o.karju) { o.karju = 1; g.add(70, 'kaja vastas'); } }, 3);
      tegu('aare', -69.4, -62.2, 'Otsi aaret', () => { const g = G(), n = o.aare = (o.aare || 0) + 1; heli(K, 'sammud'); g.say(g.P, ['kirstus on tühi pudel', 'vana kuppel... ei, pudelikork', 'ordumeistri sokk', 'ainult ämblik ja võlg'][(n - 1) % 4], 2.4); if (n == 1) g.add(90, 'leidsid ordu varanduse'); });
      tegu('loke', -68, -59.6, 'Tee lõke', () => { const g = G(); o.loke = 1; leek.visible = true; g.say(g.P, 'nüüd vaja ainult vorsti', 2.2); if (!o.loke2) { o.loke2 = 1; g.add(60, 'tegid lõkke üles'); } });
      const leek = new T.Group(); for (const [c, rr, hh] of [[0xff8a20, .32, .8], [0xffd050, .18, .55]]) { const q = new T.Mesh(new T.ConeGeometry(rr, hh, 6), new T.MeshBasicMaterial({ color: c })); q.position.y = hh / 2; leek.add(q); } leek.position.set(-68, maa(-68, -61) + .15, -61); leek.visible = !!o.loke; K.g.add(leek); K.lahti(leek);
      tegu('org', -84, -28, 'Vaata ürgorgu', () => { const g = G(); g.say(g.P, K.pick(['ilus. lausa kurb', 'seal all voolab midagi', 'siit sülitaks kaugele']), 2.4); if (!o.org) { o.org = 1; g.add(50, 'vaatasid Karksi ürgorgu'); } }, 3);
      let sois = 0, hoog = 0;
      K.tick((dt, t) => { if (leek.visible) leek.scale.y = 1 + Math.sin(t * 6) * .12; const g = G(), q = g?.P?.sc; hoog = Math.max(0, Math.min(1, hoog + (sois && q?.kiik ? dt * .25 : -dt * .5))); const a = Math.sin(t * 2) * .55 * hoog; kiik.rotation.x = a; if (q?.kiik) { const [X, Z] = K.linna(KX, KZ - Math.sin(a) * 3.3); q.x = X; q.z = Z; q.y = K.g.position.y + kh + 3.8 - Math.cos(a) * 3.3 + .06; } else sois = 0; });
      K.tegu({ id: 'kiik', x: KX, z: KZ + 1.8, y: kh, r: 1.8, label: 'Kiigu külakiigel', fn: () => { const g = G(), c = g.koht?.(K, KX, KZ, 0, kh + .55), v = g.koht?.(K, KX, KZ + 2, PI, kh); if (!c || !v) return; sois = 1; g.P.sc = { kiik: 1, x: c.x, y: c.y, z: c.z, face: c.face, cam: [c.face + PI - .9, .2, 7], out: [v.x, v.y, v.z, v.face], pose: (m, t) => g.sit?.(m, t) }; g.say(g.P, 'KÕRGEMALE', 2); if (!o.kiik) { o.kiik = 1; g.add(80, 'kiikusid Karksi mäel'); } } });
      K.tegu({ id: 'maha', sc: 1, x: KX, z: KZ + 1.8, y: kh, label: 'Tule maha', on: () => !!G()?.P?.sc?.kiik, fn: () => { const g = G(), q = g.P.sc; g.P.sc = null; g.P.p.set(...q.out.slice(0, 3)); g.say(g.P, 'maa käib ka ringi', 2); } });
    },
    kauge(K) { const P = Pliiats.peale(Pliiats(K)); kirik(P, false); P.lopp(); },
    sees: {
      kirik: { h: 9, valgus: { taevas: 0xfff6e4, maa: 0x8a7a66 }, tee(K) {
        pildid(K); const P = Pliiats.peale(Pliiats(K)), o = K.o, G = () => K.G, SE = K.mat(0xf3efe4, { emissive: 0x2a2822 }), LA = 0xd8cfb8;
        const tk = (x0, z0, x1, z1, y0 = 0, y1 = 8) => K.takista(x0, y0, z0, x1, y1, z1), tegu = (id, x, z, label, fn, r = 1.5, y = 0) => K.tegu({ id, x, z, y, r, label, fn });
        const porand = (x0, z0, x1, z1, y, m) => P.nel(m, [x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0]), lagi = (x0, z0, x1, z1, y, m) => P.nel(m, [x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]);
        const sein = (x0, z0, x1, z1, y0 = 0, y1 = 8) => P.nel(SE, [x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0]);
        K.pind(-3, -7, 3, -.8, 0); porand(-3, -7, 3, -.8, 0, 0x8a8478); lagi(-3, -7, 3, -.8, 3.8, 0x8a6a48);
        sein(3, -.8, -3, -.8, 0, 3.8); sein(-3, -.8, -3, -6.8, 0, 3.8); sein(3, -6.8, 3, -.8, 0, 3.8); tk(-3.4, -7, -3, -.6); tk(3, -7, 3.4, -.6); tk(-3, -.7, 3, -.4);
        P.kaar(TU, 0, 0, -.8, PI, 1.9, 3.2, .03); P.kaar(PU, 0, 0, -.8, PI, 1.6, 2.95, .06); K.uks(0, -1, PI, { to: null, label: 'Mine välja', w: 2 });
        K.pind(-6.6, -29, 6.6, -6.6, 0); for (let i = 0; i < 10; i++) porand(-6.6 + i * 1.32, -29, -5.28 + i * 1.32, -6.8, 0, i % 2 ? 0x8d6b48 : 0x846240); porand(-.8, -29, .8, -6.8, .01, 0x8f2e2c);
        sein(-3, -6.8, -6.6, -6.8); sein(6.6, -6.8, 3, -6.8); sein(3, -6.8, -3, -6.8, 3.8, 8); sein(-6.6, -6.8, -6.6, -29); sein(6.6, -29, 6.6, -6.8); sein(-6.6, -29, -3.8, -29); sein(3.8, -29, 6.6, -29); sein(-3.8, -29, 3.8, -29, 6, 8);
        tk(-7, -29.4, -6.6, -6.6); tk(6.6, -29.4, 7, -6.6); tk(-6.6, -6.9, -3, -6.5); tk(3, -6.9, 6.6, -6.5); tk(-6.6, -29.3, -3.8, -28.9); tk(3.8, -29.3, 6.6, -28.9);
        lagi(-6.6, -29, 6.6, -6.8, 8, LA); for (let z = -8; z > -29; z -= 2.4) P.kast(0xb8ab90, -6.6, 7.75, z - .1, 6.6, 8, z + .1);
        for (const s of [-1, 1]) for (const z of [-12, -18, -24.5]) { P.kaar(0xcfc6b0, s * 6.6, 2.4, z, -s * H2, 1.9, 4.4, .02); P.kaar(0x9ab4cc, s * 6.6, 2.55, z, -s * H2, 1.55, 4.05, .05); }
        const pk = []; for (let i = 0; i < 8; i++) for (const s of [-1, 1]) pk.push([s * 2.9, -12 - i * 1.9, PI]); K.kobar('kirikupink', pk, { w: 3.6, col: 0xe2dccb });
        K.pind(-3.8, -36.5, 3.8, -29, (x, z) => z < -30.2 ? .34 : .17); porand(-3.8, -30.2, 3.8, -29, .17, 0xb8b0a0); porand(-3.8, -36.5, 3.8, -30.2, .34, 0xc4bcac); P.sein(0x9a9488, -3.8, -29, 3.8, -29, 0, .17); P.sein(0x9a9488, -3.8, -30.2, 3.8, -30.2, .17, .34);
        sein(-3.8, -29, -3.8, -36.5); sein(3.8, -36.5, 3.8, -29); sein(-3.8, -36.5, 3.8, -36.5); lagi(-3.8, -36.5, 3.8, -29, 6, LA); tk(-4.2, -36.8, -3.8, -29.2); tk(3.8, -36.8, 4.2, -29.2); tk(-3.8, -37, 3.8, -36.4);
        P.kast(0xf4f1e8, -1.3, .34, -35.7, 1.3, 1.35, -34.9); P.kast(0x7a2430, -.45, .65, -34.9, .45, 1.37, -34.86); tk(-1.4, -35.8, 1.4, -34.8, 0, 2);
        P.kast(0xe8e0cc, -2.2, 1.4, -36.45, 2.2, 5.2, -36.3); P.nel(MA, [-1, 1.9, -36.28], [1, 1.9, -36.28], [1, 4.9, -36.28], [-1, 4.9, -36.28], [[0, .22], [.5, .22], [.5, 1], [0, 1]]);
        P.kast(KU, -1.15, 4.9, -36.3, 1.15, 5.05, -36.2); P.kast(KU, -1.15, 1.75, -36.3, 1.15, 1.9, -36.2);
        for (const s of [-1, 1]) { P.toru(0xf4f0e4, s * 1.3, 1.4, -36.15, .13, .11, 3.5, 8); P.toru(KU, s * 1.3, 4.9, -36.15, .2, .2, .25, 8); for (const [x, y, rr] of [[2, 3.6, .4], [1.85, 4.4, .25], [2.1, 2.4, .3], [.7, 5.3, .3]]) { P.toru(KU, s * x, y, -36.2, .06, rr, .25, 6); P.toru(KU, s * x, y + .25, -36.2, rr, .05, .3, 6); } P.toru(KU, s * .85, 1.35, -35.3, .07, .05, .4, 6); P.toru(0xffe9a0, s * .85, 1.75, -35.3, .05, .01, .16, 5); }
        P.toru(KU, 0, 5.3, -36.2, .1, .5, .35, 8); P.toru(KU, 0, 5.65, -36.2, .5, .05, .5, 8);
        { const x = -3.9, z = -28; P.toru(0xe8e0cc, x, 0, z, .24, .2, 1.6, 7); P.toru(0xe8e0cc, x, 1.6, z, .8, .8, 1, 8, PI / 8); P.toru(KU, x, 2.6, z, .9, .9, .1, 8, PI / 8); P.toru(KU, x, 1.55, z, .84, .84, .08, 8, PI / 8); K.ring(x, z, .85, 0, 3); }
        for (const s of [-1, 1]) P.nel(MA, [s * 6.55, 2, -15 + s * .45], [s * 6.55, 2, -15 - s * .45], [s * 6.55, 2.65, -15 - s * .45], [s * 6.55, 2.65, -15 + s * .45], [[.5, .77], [1, .77], [1, 1], [.5, 1]]);
        const Y = 3.9; K.pind(-6.6, -10.2, 6.6, -6.8, Y); K.pind(5.2, -17, 6.6, -10.2, (x, z) => Y * Math.min(1, (z + 17) / 6.8));
        P.kast(SE, -6.6, Y - .3, -10.2, 5.2, Y, -6.8); for (let i = 0; i < 17; i++) { const z = -17 + i * .4; P.kast(0x7a5c3c, 5.2, i * Y / 17, z, 6.6, (i + 1) * Y / 17, z + .4); }
        tk(5.05, -14.4, 5.2, -10.2, 0, 1.6); P.kast(SE, -6.6, Y, -10.25, 5.2, Y + .95, -10.1); P.kast(KU, -6.6, Y + .95, -10.3, 5.2, Y + 1.05, -10.05); tk(-6.6, -10.3, 5.2, -10.05, Y - .2, Y + 1.6);
        for (const x of [-4.6, -1.5, 1.5, 4.6]) { P.toru(SE, x, 0, -10.15, .13, .13, Y - .3, 8); K.ring(x, -10.15, .17, 0, 3); }
        P.kast(0x8a6238, -2.4, Y, -7.8, 2.4, Y + 1.15, -6.85); tk(-2.4, -7.9, 2.4, -6.8, Y, Y + 2.3);
        for (const [cx, w, h, n] of [[0, 1.6, 1.8, 7], [-1.7, 1.3, 1.45, 6], [1.7, 1.3, 1.45, 6]]) { for (let i = 0; i < n; i++) { const q = i / (n - 1) - .5; P.toru(0xc4ccd2, cx + q * (w - .2), Y + 1.15, -7.3, .08, .08, h * (1 - Math.abs(q) * .45), 6); } P.kast(KU, cx - w / 2 - .1, Y + h + 1.17, -7.55, cx + w / 2 + .1, Y + h + 1.36, -7.05); }
        P.toru(0x8a6a2a, 0, 6, -19, .03, .03, 2, 4); P.toru(KU, 0, 5.3, -19, .1, .35, .7, 8); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; P.toru(KU, Math.sin(a) * .9, 5.6, -19 + Math.cos(a) * .9, .05, .1, .1, 5); P.toru(0xfff2c8, Math.sin(a) * .9, 5.7, -19 + Math.cos(a) * .9, .04, .02, .3, 5); }
        P.lopp(); K.valgus(0, 6.5, -18, 0xfff0d4, 13, 24); K.valgus(0, 4.6, -33, 0xffe6bc, 9, 12); K.valgus(0, 2.8, -4, 0xffdca8, 4, 8);
        const lood = new T.Group(); lood.add(K.mesh(new T.CylinderGeometry(.008, .008, 2.9, 4), K.mat(0x2a2a2a), 0, -1.45, 0)); lood.add(K.mesh(new T.ConeGeometry(.09, .24, 8).rotateX(PI), K.mat(KU), 0, -3, 0)); lood.position.set(-2.2, 3.8, -4.6); K.g.add(lood); K.lahti(lood);
        let kiik = 0; K.tick((dt, t) => { kiik = Math.max(0, kiik - dt); lood.rotation.x = -.09 + Math.sin(t * 2.2) * .03 * kiik; });
        const opet = K.inimene({ x: 1.9, z: -31.6, y: .34, a: -.3, nimi: 'õpetaja Kadri', pose: 'seisab', jutt: ['altaril on ülestõusmine. esmaspäeval eriti vajalik', 'orel on 1848. aastast, mängi õrnalt', 'kirik seisab linnuse müüri peal, torn lihtsalt puhkab', 'istu, vaata, ole tasa. kõik on tasuta'], look: { top: 0x121214, hair: 0x7a4a2a, female: 1, age: 41 } });
        K.inimene({ x: -2.6, z: -15.8, a: PI, nimi: 'vanaisa Elmar', pose: 'istub', jutt: ['mulk ei kiirusta', 'pudrust ja kapsast räägime pärast teenistust', 'noorena oli torn sirgem. mina ka'], look: { top: 0x4a3a2a, hair: 0xe0e0e0, age: 83 } });
        tegu('lood', -1.4, -4.4, 'Vaata loodi', () => { const g = G(); kiik = 4; g.say(g.P, K.pick(['nöör on sirge, maja on viltu', 'näitab lääne poole', 'nagu mina laupäeval']), 2.4); if (!o.lood) { o.lood = 1; g.add(60, 'kontrollisid torni loodiga'); } });
        tegu('orel', 0, -8.7, 'Mängi orelit', () => { const g = G(), n = o.orel = (o.orel || 0) + 1; for (const s of [0, 1.4, 2.8]) g.hiljem?.(s, () => heli(K, 'orel')); g.say(g.P, 'DUUUM', 1.6); g.hiljem?.(3.6, () => g.say(opet, n > 1 ? 'aitab küll, torn väriseb' : 'ilus. peaaegu', 2.4)); if (n == 1) g.add(120, 'mängisid vana orelit'); }, 1.6, Y);
        tegu('kuunal', 2.4, -28, 'Süüta küünal', () => { const g = G(); heli(K, 'sammud'); g.say(g.P, K.pick(['et torn püsiks', 'poiste eest', 'et opel käima läheks']), 2.4); if (!o.kuunal) { o.kuunal = 1; g.add(50, 'süütasid küünla'); } });
        tegu('palve', 0, -33.4, 'Jää vaikseks', () => { const g = G(); g.say(g.P, '...', 2.6); g.hiljem?.(2.7, () => g.say(opet, 'näed, sa oskad küll', 2.6)); if (!o.vaikus) { o.vaikus = 1; g.add(70, 'olid terve hetke vait'); } }, 1.8, .34);
      } }
    }, tapp: []
  });
}
