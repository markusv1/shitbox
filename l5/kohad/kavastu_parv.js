// Kavastu cable ferry on the Emajõgi: a white steel raft with a hand wheel, pulled along a chain from bank to bank, wooden landings on both sides. Frame: the middle of the river, +z south, y 0 the river bed.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X0 = 136103, Z0 = 113222, VALGE = 0xe8ebe6, PUU = 0x8a6a46, TUME = 0x4a3a28, RAUD = 0x3c4044, PUNA = 0xb8402e, PW = -18.5, LW = 19.5;
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    return {
      kolm, nel,
      kast(m, x0, y0, z0, x1, y1, z1) { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      riba(m, a, b, w, h = w) { const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(d[0], d[2]) || 1, s = [-d[2] / l * w / 2, 0, d[0] / l * w / 2], q = (p, k, j) => [p[0] + s[0] * k, p[1] + h / 2 * j, p[2] + s[2] * k]; for (const [k0, j0, k1, j1] of [[-1, 1, 1, 1], [1, 1, 1, -1], [1, -1, -1, -1], [-1, -1, -1, 1]]) nel(m, q(a, k1, j1), q(b, k1, j1), q(b, k0, j0), q(a, k0, j0)); },
      lopp(g) { for (const [m, q] of B) { const o = new T.BufferGeometry(); o.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); o.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); o.computeVertexNormals(); if (g) g.add(new T.Mesh(o, m)); else K.mesh(o, m); } B.clear(); }
    };
  };
  const cell = (y, h) => [[0, 1 - (y + h) / 256], [1, 1 - (y + h) / 256], [1, 1 - y / 256], [0, 1 - y / 256]];
  let MA;
  const pildid = K => {
    if (MA) return; MA = K.tex(512, 256, g => {
      const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, t = (q, y, z, c) => { g.fillStyle = c; g.font = `bold ${z}px Georgia,serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, 256, y, 490); };
      F('#2f5a48', 0, 0, 512, 128); t('KAVASTU PARV', 44, 62, '#f4f0dc'); t('üle Emajõe käsijõul', 102, 36, '#f4f0dc');
      F('#f2ead2', 0, 128, 512, 128); t('PARVEMEHE SÕNA ON SEADUS', 160, 34, '#2a1a10'); t('1. ära hüppa vette', 196, 28, '#2a1a10'); t('2. ketti ei näpi', 228, 28, '#2a1a10');
    });
    MA.emissive = new T.Color(0xffffff); MA.emissiveMap = MA.map; MA.emissiveIntensity = .12;
  };
  const kohad = () => { const g = World.ground(X0, Z0), wl = (World.vesi?.(X0, Z0) ?? 30.8) - g, d = wl + .4, m = z => World.ground(X0, Z0 + z) - g; return { g, wl, d, a: m(-39) + .2, b: Math.max(wl + .15, m(39) + .06) }; };
  const silla = (H, z) => z < 0 ? (z > -34 ? H.d : H.d + (H.a - H.d) * Math.min(1, (-34 - z) / 5)) : (z < 33 ? H.d : H.d + (H.b - H.d) * Math.min(1, (z - 33) / 6));
  const sillad = (P, H, lahe) => {
    for (const [z0, z1] of [[-39, -34], [-34, -23], [24, 33], [33, 39]]) {
      const y0 = silla(H, z0), y1 = silla(H, z1), n = Math.round((z1 - z0) / .5);
      for (let i = 0; i < n; i++) { const a = z0 + (z1 - z0) * i / n, b = z0 + (z1 - z0) * (i + 1) / n - .03, ya = y0 + (y1 - y0) * i / n, yb = y0 + (y1 - y0) * (i + 1) / n; P.nel(i % 3 ? PUU : 0x7c5e3e, [-2.1, ya, a], [-2.1, yb, b], [2.1, yb, b], [2.1, ya, a]); }
      for (const x of [-2.1, 2.1]) { P.riba(TUME, [x, y0 - .15, z0], [x, y1 - .15, z1], .14, .3); if (lahe) P.riba(PUU, [x, y0 + 1, z0], [x, y1 + 1, z1], .1); }
      for (let i = 0; i <= Math.round((z1 - z0) / 2.6); i++) { const z = z0 + i * 2.6, y = silla(H, Math.min(z, z1)); if (z > z1) break; for (const x of [-2.1, 2.1]) P.kast(TUME, x - .09, -.3, z - .09, x + .09, y + 1.05, z + .09); }
    }
  };
  Koht({
    id: 'kavastu_parv', nimi: 'Kavastu parv', x: X0, z: Z0, a: 0, r: 48, kaugus: 450, etak: [], takso: [136106, 113168, 0],
    valis(K) {
      pildid(K); const H = kohad(), P = Pliiats(K), G = () => K.G, o = K.o, yd = H.d; sillad(P, H, 1);
      for (const z of [-41, 40.5]) { const y = z < 0 ? H.a : H.b; P.kast(TUME, 3.15, y - 1.5, z - .2, 3.55, y + 1.5, z + .2); P.kast(RAUD, 3.1, y + 1.2, z - .25, 3.6, y + 1.35, z + .25); K.takista(3.1, -1, z - .25, 3.6, y + 1.5, z + .25); }
      for (const [z0, z1] of [[-41, -23], [24, 40.5]]) P.riba(RAUD, [3.35, (z0 < 0 ? H.a : H.b) + 1.2, z0 < 0 ? z0 : z1], [3.35, H.wl - .1, z0 < 0 ? z1 : z0], .07);
      P.riba(RAUD, [3.35, H.wl - .12, -23], [3.35, H.wl - .12, 24], .07);
      for (const [z, a] of [[-41.5, PI], [42, 0]]) { const y = z < 0 ? H.a : H.b, c = Math.cos(a), x = -3.4; for (const k of [-1, 1]) P.kast(TUME, x + k * 1.4 - .07, y - 1, z - .07, x + k * 1.4 + .07, y + 2.4, z + .07); P.nel(MA, [x - 1.5 * c, y + 1.5, z + .09 * c], [x + 1.5 * c, y + 1.5, z + .09 * c], [x + 1.5 * c, y + 2.4, z + .09 * c], [x - 1.5 * c, y + 2.4, z + .09 * c], cell(0, 128)); P.nel(MA, [x + 1.5 * c, y + 1.5, z - .09 * c], [x - 1.5 * c, y + 1.5, z - .09 * c], [x - 1.5 * c, y + 2.4, z - .09 * c], [x + 1.5 * c, y + 2.4, z - .09 * c], cell(128, 128)); K.takista(x - 1.5, -1, z - .1, x + 1.5, y + 2.4, z + .1); }
      P.lopp();
      K.pind(-2.1, -39, 2.1, -23, (x, z) => silla(H, z)); K.pind(-2.1, 24, 2.1, 39, (x, z) => silla(H, z));
      for (const x of [-2.1, 2.1]) { K.takista(x - .08, -1, -34, x + .08, yd + 1, -23); K.takista(x - .08, -1, 24, x + .08, yd + 1, 33); }
      const kesk = () => o.pool ? LW : PW; let z = kesk(), soit = null;
      const parv = new T.Group(), Q = Pliiats(K);
      Q.kast(RAUD, -3, -.75, -4.5, 3, -.35, 4.5); Q.kast(VALGE, -3.05, -.35, -4.5, 3.05, -.04, 4.5); Q.kast(PUNA, -3.08, -.2, -4.52, 3.08, -.12, 4.52);
      for (let i = 0; i < 18; i++) Q.nel(i % 2 ? PUU : 0x96744e, [-2.9, 0, -4.5 + i * .5], [-2.9, 0, -4.05 + i * .5], [2.9, 0, -4.05 + i * .5], [2.9, 0, -4.5 + i * .5]);
      for (const x of [-2.95, 2.95]) { for (let i = 0; i < 6; i++) Q.kast(VALGE, x - .05, 0, -4.45 + i * 1.77, x + .05, 1.05, -4.35 + i * 1.77); Q.kast(VALGE, x - .07, 1.02, -4.5, x + .07, 1.12, 4.5); Q.kast(VALGE, x - .03, .55, -4.5, x + .03, .6, 4.5); }
      for (const q of [-1, 1]) { Q.kast(RAUD, -2.2, .01, q * 4.5 - .12, 2.2, .05, q * 4.5 + .12); Q.nel(RAUD, ...(q > 0 ? [[-2.2, .02, 4.55], [-2.2, .02, 4.9], [2.2, .02, 4.9], [2.2, .02, 4.55]] : [[-2.2, .02, -4.9], [-2.2, .02, -4.55], [2.2, .02, -4.55], [2.2, .02, -4.9]])); }
      for (const q of [-1, 1]) { Q.kast(PUNA, 2.82, 1.14, q * 1.9 - .35, 3.08, 1.5, q * 1.9 + .35); Q.kast(VALGE, 2.81, 1.27, q * 1.9 - .15, 2.83, 1.37, q * 1.9 + .15); Q.kast(RAUD, 2.6, 0, q * 3.2 - .12, 3, .7, q * 3.2 + .12); }
      Q.kast(RAUD, 2.2, 0, -.55, 2.4, 1.15, -.35); Q.kast(RAUD, 2.2, 0, .35, 2.4, 1.15, .55); Q.kast(RAUD, 2.2, 1.05, -.55, 2.4, 1.15, .55);
      Q.kast(TUME, -2.5, 0, 2.2, -1.9, .45, 2.8); Q.lopp(parv);
      const ratas = new T.Group(), R = Pliiats(K);
      for (let i = 0; i < 14; i++) { const a = i / 14 * PI * 2, b = (i + 1) / 14 * PI * 2; R.riba(PUNA, [0, Math.cos(a) * .75, Math.sin(a) * .75], [0, Math.cos(b) * .75, Math.sin(b) * .75], .1); if (!(i % 2)) R.riba(RAUD, [0, 0, 0], [0, Math.cos(a) * .75, Math.sin(a) * .75], .07); }
      R.kast(RAUD, -.1, -.12, -.12, .1, .12, .12); R.kast(TUME, -.45, .66, -.05, 0, .76, .05); R.lopp(ratas); ratas.position.set(2.3, 1.1, 0); parv.add(ratas);
      K.g.add(parv); K.lahti(parv); K.lahti(ratas); parv.position.set(0, yd, z);
      K.pind(-3, -23.5, 3, 24.5, (x, q) => Math.abs(q - z) <= 4.62 && Math.abs(x) <= 3 ? yd : -1e9);
      const piire = [[-3.1, -4.6, -2.85, 4.6], [2.3, -4.6, 3.1, 4.6]].flatMap(([x0, z0, x1, z1]) => [[0, PW], [1, LW]].map(([p, c]) => ({ p, k: K.takista(x0, -1, c + z0, x1, yd + 1.1, c + z1) })));
      for (const x of [-2.6, 2.6]) for (const [p, c] of [[0, PW], [1, LW]]) piire.push({ p, k: K.takista(x - .5, -1, c - 4.7, x + .5, yd + 1.1, c - 4.45) }, { p, k: K.takista(x - .5, -1, c + 4.45, x + .5, yd + 1.1, c + 4.7) });
      piire.push({ p: 0, k: K.takista(-2.1, -1, PW + 4.45, 2.1, yd + 1.1, PW + 4.7) }, { p: 1, k: K.takista(-2.1, -1, LW - 4.7, 2.1, yd + 1.1, LW - 4.45) });
      const tulp = [{ p: 1, k: K.takista(-2.1, -1, -23.2, 2.1, yd + 1.1, -22.95) }, { p: 0, k: K.takista(-2.1, -1, 23.95, 2.1, yd + 1.1, 24.2) }];
      const lukud = () => { for (const q of piire) q.k.y1 = !soit && q.p == (o.pool || 0) ? yd + 1.1 : -99; for (const q of tulp) q.k.y1 = soit || q.p == (o.pool || 0) ? yd + 1.1 : -99; }; lukud();
      const mees = K.inimene({ x: -2.2, z: z + 2.5, y: yd, a: H2, nimi: 'parvemees Jaak', pose: 'istub', look: { top: 0x3c4a34, hair: 0xb8b0a0, age: 63 } });
      const jutud = ['parv käib käsijõul, sinu käsijõul', 'sild on linnas, siin on mehed', 'kett on vanem kui sina', 'ma juhendan, sina keerad', 'autot täna ei võta, opel nutaks', 'vanasti veeti siin lehmi'];
      const utle = K.tegu({ id: 'jaak', x: -2.2, z: z + 2.5, y: yd, r: 1.8, label: 'Räägi: parvemees Jaak', fn: () => G().say(mees, jutud[(o.jutt = (o.jutt ?? -1) + 1) % jutud.length], 2.8) });
      const hool = K.tegu({ id: 'keera', x: 1.7, z, y: yd, r: 2.2, on: () => !soit, label: () => o.pool ? 'Keera hooratast põhja' : 'Keera hooratast lõunasse', fn: () => stardi(true) });
      K.tegu({ id: 'kiiremini', x: 1.7, z: 0, y: yd, r: 99, sc: 1, on: () => !!soit?.sc, label: 'Keera kõvemini', fn: () => { soit.hoog = Math.min(3.5, soit.hoog + .8); G().say(G().P, K.pick(['ÄHH', 'käed kukuvad otsast', 'kus Torja on kui vaja', 'veel veel veel']), 1.6); G().fx?.('gulp'); } });
      for (const [id, x, q, p] of [['hyyan_p', 0, -25, 1], ['hyyan_l', 0, 26, 0]]) K.tegu({ id, x, z: q, y: yd, r: 2.6, on: () => !soit && (o.pool || 0) == p, label: 'Hõika parvemeest', fn: () => { G().say(G().P, 'PARV SIIA', 2); G().hiljem(1.2, () => G().say(mees, 'tulen tulen, ära karju', 2.4)); stardi(false); } });
      const stardi = keerab => {
        if (soit) return; const g = G(), alg = o.pool || 0, a = alg ? LW : PW, b = alg ? PW : LW; soit = { t: 0, a, b, hoog: 1, sc: null, dz: 0 };
        if (keerab) { const dz = 0, c = g.koht?.(K, 1.55, z + dz, H2, yd); if (c && !g.P.sc) { soit.dz = dz; soit.sc = g.P.sc = { x: c.x, y: c.y, z: c.z, face: c.face, cam: [c.face + (alg ? 2.3 : .85), .3, 6.5], pose: (m, t) => { m.armL.rotation.set(-1.3 + Math.sin(t * 6) * .5, 0, .1); m.armR.rotation.set(-1.3 + Math.sin(t * 6 + PI) * .5, 0, -.1); m.torso.rotation.x = .18 + Math.sin(t * 6) * .08; } }; if (g.cv) { g.cv.yaw = c.face + (alg ? 2.3 : .85); g.cv.pitch = .3; } } }
        lukud(); g.fx?.('hit');
      };
      const lopeta = () => {
        const g = G(), s = soit; soit = null; o.pool = (o.pool || 0) ? 0 : 1; z = s.b; lukud();
        if (s.sc && g.P.sc === s.sc) { g.P.sc = null; const c = g.koht?.(K, 0, z + (o.pool ? 2.5 : -2.5), o.pool ? 0 : PI, yd); if (c) { g.P.p.set(c.x, c.y + .02, c.z); g.P.face = c.face; g.P.v.set(0, 0, 0); if (g.cv) g.cv.yaw = c.face; } }
        g.say(mees, K.pick(['kohal, jalad maha', 'näed, ei uppunudki', 'teine kallas, teised sääsed']), 2.6);
        if (s.sc) { if (o.pool && !o.ule) { o.ule = 1; g.add(120, 'vedasid parve üle Emajõe'); } else if (!o.pool && o.ule && !o.tagasi) { o.tagasi = 1; g.add(180, 'vedasid parve edasi-tagasi'); g.toast?.('PARVEMEES', 'huge'); } }
      };
      K.tick((dt, t) => {
        if (soit) { soit.t = Math.min(1, soit.t + dt / 13 * soit.hoog); const e = soit.t * soit.t * (3 - 2 * soit.t); z = soit.a + (soit.b - soit.a) * (soit.t * .5 + e * .5); ratas.rotation.x += dt * 2.4 * soit.hoog * Math.sign(soit.b - soit.a); if (soit.sc && G().P.sc === soit.sc) { const c = G().koht(K, 1.55, z, H2, yd); soit.sc.x = c.x; soit.sc.y = c.y; soit.sc.z = c.z; } if (soit.t >= 1) lopeta(); }
        parv.position.set(0, yd + Math.sin(t * 1.3) * .015, z);
        mees.g?.position.set(-2.2, yd, z + 2.5); if (mees.p) { const c = G()?.koht?.(K, -2.2, z + 2.5, 0, yd); if (c) mees.p.set(c.x, c.y, c.z); }
        utle.z = z + 2.5; hool.z = z;
      });
      const kala = new T.Group(), F = Pliiats(K); F.kolm(0xb8c4c8, [0, 0, -.35], [0, .14, .1], [0, -.14, .1]); F.kolm(0xb8c4c8, [0, 0, -.35], [0, -.14, .1], [0, .14, .1]); F.kolm(0x8a9aa0, [0, 0, .1], [0, .14, .34], [0, -.14, .34]); F.kolm(0x8a9aa0, [0, 0, .1], [0, -.14, .34], [0, .14, .34]); F.lopp(kala); K.g.add(kala); K.lahti(kala); kala.visible = false;
      let hype = 0; K.tick(dt => { if (!hype) return; hype = Math.max(0, hype - dt); const k = 1 - hype / 1.4; kala.visible = hype > 0; kala.position.set(-8 - k * 1.5, H.wl + Math.sin(k * PI) * 1.3, -6 + k * 2); kala.rotation.x = -1.2 + k * 2.4; });
      K.tegu({ id: 'kala', x: 0, z: -30, y: yd, r: 3, label: 'Vaata kalu', fn: () => { hype = 1.4; G().fx?.('splash'); G().say(G().P, K.pick(['haug! suur kui Kerb', 'see oli kindlasti latikas', 'ta vaatas mind halvasti']), 2.4); if (!o.kala) { o.kala = 1; G().add(30, 'nägid kala hüppamas'); } } });
    }
  });
}
