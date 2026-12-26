// Põlva raudteejaam: a long platform with a shelter, name boards, a ticket machine and a train that comes when waited for. The old house stays. Frame: the middle of the station house, +x the rails.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, VA = 0xe9e8e2, TU = 0x2c3036, KL = 0x34505e, PU = 0x9a6a3c;
  const abi = K => {
    const M = c => K.mat(c), G = () => K.G, o = K.o, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
    const kast = (c, x, y, z, w, h, d, solid = false) => K.box(x - w / 2, y, z - d / 2, x + w / 2, y + h, z + d / 2, M(c), solid);
    const silt = (s, w, h, x, y, z, ry = 0, bg = '#2c3036', fg = '#ffffff') => { const m = K.silt(s, w, h, { bg, fg }); m.position.set(x, y, z); m.rotation.y = ry; return m; };
    const punkt = (k, p, t) => { if (!o[k]) { o[k] = 1; G().add(p, t); } };
    const tegu = (id, x, z, label, fn, y = 0, r = 1.3) => K.tegu({ id, x, z, y, r, label, fn });
    const jutud = (k, l, p, t, who) => () => { const g = G(), n = o[k] = (o[k] || 0) + 1; g.say(who || g.P, l[(n - 1) % l.length], 2.5); if (n == l.length) punkt(k + 'p', p, t); };
    const seinad = (pts, y1, col, aknad, vahe = 3.6) => pts.forEach(([x0, z0], i) => {
      const [x1, z1] = pts[(i + 1) % pts.length], dx = x1 - x0, dz = z1 - z0, L = Math.hypot(dx, dz), a = Math.atan2(-dz, dx), nx = dz / L, nz = -dx / L;
      const q = (c, u, out, hw, hd, a0, a1, s = false) => K.kastR(x0 + dx * u / L + nx * out, z0 + dz * u / L + nz * out, a, hw, hd, a0, a1, M(c), s);
      q(col, L / 2, -.18, L / 2, .18, -1.5, y1, true); q(0x6a675e, L / 2, .02, L / 2, .03, -1.5, .35);
      const n = Math.floor((L - 1) / vahe); for (let k = 0; k < n; k++) aknad(q, L / 2 + (k - (n - 1) / 2) * vahe, x0 + dx * (L / 2 + (k - (n - 1) / 2) * vahe) / L, z0 + dz * (L / 2 + (k - (n - 1) / 2) * vahe) / L, nz);
    });
    const lagi = (pts, y, col) => { const s = new T.ShapeGeometry(new T.Shape(pts.map(([x, z]) => new T.Vector2(x, -z)))); s.rotateX(-H2); K.mesh(s, M(col), 0, y, 0); };
    const uks = (x, z, a, to, label, w = 1.4, y = 0, puit = PU) => { const s = Math.sin(a), c = Math.cos(a), r = a => [x - s * .02 + c * a, z - c * .02 - s * a];
      K.kastR(...r(0), a, w / 2 + .1, .03, y, y + 2.45, M(TU), false); for (const q of [-1, 1]) K.kastR(x + c * q * w / 4 + s * .03, z - s * q * w / 4 + c * .03, a, w / 4 - .03, .02, y + .05, y + 2.35, M(puit), false);
      K.uks(x, z, a, { to, label, w, y }); };
    const ruum = (x0, z0, x1, z1, h, p, s) => { const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, w = x1 - x0, d = z1 - z0;
      K.pind(x0, z0, x1, z1, 0); kast(p, cx, -.2, cz, w, .2, d); kast(VA, cx, h, cz, w, .12, d);
      kast(s, cx, 0, z0 - .1, w + .4, h, .2, true); kast(s, cx, 0, z1 + .1, w + .4, h, .2, true); kast(s, x0 - .1, 0, cz, .2, h, d, true); kast(s, x1 + .1, 0, cz, .2, h, d, true); };
    const lamp = (x, y, z, w = 1.6, d = .4) => K.box(x - w / 2, y, z - d / 2, x + w / 2, y + .05, z + d / 2, K.mat(0xfff6d8, { emissive: 0xc8c4b0 }), false);
    return { M, G, o, maa, kast, silt, punkt, tegu, jutud, seinad, lagi, uks, ruum, lamp };
  };
  Koht({
    id: 'polva_raudteejaam', nimi: 'Põlva raudteejaam', x: 140366.8, z: 147288.1, a: 1.082, r: 45, kaugus: 400, etak: [], takso: [140343, 147296, 2.06],
    valis(K) {
      const { M, G, o, maa, kast, silt, punkt, tegu, jutud } = abi(K), X = 13.4;
      let p = 0; for (let z = -28; z < 28; z += 7) { const b = maa(X, z + 3.5) + .3; kast(0xaaa79c, X, b - 1.3, z + 3.5, 4.4, 1.3, 7, true); K.pind(X - 2.2, z, X + 2.2, z + 7, b); kast(0xe8c030, X + 1.85, b, z + 3.5, .25, .02, 7); kast(VA, X + 2.15, b, z + 3.5, .12, .02, 7); if (!z) p = b; }
      const P = z => maa(X, z) + .3;
      for (const z of [-22, 22]) { const b = P(z); for (const s of [-1, 1]) kast(TU, X - 1.2, b, z + s, .1, 2.6, .1); silt('PÕLVA', 2.4, .6, X - 1.14, b + 2.4, z, H2, '#f4f4f0', '#1c1c20'); silt('PÕLVA', 2.4, .6, X - 1.26, b + 2.4, z, -H2, '#f4f4f0', '#1c1c20'); }
      { const z = 7, b = P(z); kast(0x6a92a4, X - 1.9, b + .2, z, .08, 2.1, 4); for (const s of [-2, 2]) kast(0x6a92a4, X - 1.3, b + .2, z + s, 1.2, 2.1, .08); kast(0xd8601a, X - 1.2, b + 2.4, z, 1.8, .14, 4.4); for (const s of [-2, 2]) kast(TU, X - .6, b, z + s, .1, 2.4, .1, true); K.takista(X - 2.0, b, z - 2, X - 1.84, b + 2.3, z + 2);
        kast(PU, X - 1.55, b + .42, z, .45, .08, 3.2); for (const s of [-1, 1]) K.iste(X - 1.5, z + s, H2, { h: .5, y: b });
        const ema = K.inimene({ x: X - .9, z: 10.2, y: b, a: H2, nimi: 'ootaja Helgi', pose: 'seisab', jutt: ['Tartu rong tuleb. või läks', 'Koidula poole on ainult vares', 'mul on õunad kaasas, Tartu lapselapsele', 'siin oli enne puhvet. ma olin puhvet'], look: { top: 0x6a3a6a, hair: 0xc8c8c8, age: 70, female: 1 } }); }
      { const z = -6, b = P(z); kast(TU, X - 1.7, b, z, .5, 1.6, .7, true); silt('PILETID\nlõhutud', .6, .5, X - 1.44, b + 1.15, z, H2, '#d8601a'); tegu('pilet', X - .6, z, 'Vajuta piletiautomaati', jutud('pilet', ['ekraan on must', 'võttis mu mündi. tänu talle', 'trükkis tšeki aastast 2014', 'nupp jäi põhja. jooksen'], 40, 'võitlesid piletimasinaga'), b); }
      { const z = -12, b = P(z); kast(TU, X - 1.8, b, z, .12, 2.2, .12, true); silt('VÄLJUMISED\nTartu     07:12\nTartu     17:40\nKoidula   varsti', 1.6, 1.1, X - 1.7, b + 1.7, z, H2, '#111418', '#ffb830'); tegu('plaan', X - .5, z, 'Loe sõiduplaani', () => { const g = G(); g.say(g.P, K.pick(['kaks rongi päevas. luksus', 'Koidula on piiri taga peaaegu', 'kell on vist juba läbi']), 2.4); punkt('plaan', 20, 'lugesid sõiduplaani'); }, b); }
      silt('PÕLVA JAAM', 5, .8, 6.2, 4.6, 0, H2, '#f4f0e0', '#5a2a1a');
      const rong = new T.Group(), kk = (c, x, y, z, w, h, d) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), M(c)); m.position.set(x, y, z); rong.add(m); };
      kk(0xe8e8e4, 0, 2.3, 0, 2.9, 2.6, 24); kk(0xd8601a, 0, 1.35, 0, 2.94, .7, 24.04); kk(0x22303a, 0, 2.7, 0, 2.96, .9, 22); kk(TU, 0, .65, 0, 2.4, .7, 22); kk(0xd8601a, 0, 2.3, 12.05, 2.9, 2.6, .1); kk(0x22303a, 0, 2.8, 12.12, 2.3, 1, .04); kk(0x8c887a, 0, 3.75, 0, 2.2, .3, 20);
      for (let i = -2; i <= 2; i++) kk(0xd8601a, 0, 2, i * 4.6, 2.97, 2.1, 1); K.g.add(rong); K.lahti(rong); const tee = 17.8; rong.position.set(tee, maa(tee, 0), 0); rong.visible = false; let t0 = -1, kaua = 0;
      K.tick(dt => { if (t0 < 0) return; t0 += dt; const t = t0; rong.visible = t < 24; const z = t < 8 ? -90 * (1 - t / 8) ** 2 : t < 16 ? 0 : 1.4 * (t - 16) ** 2; rong.position.z = z; if (t >= 24) t0 = -1; });
      tegu('rong', X + .8, 0, 'Oota rongi', () => { const g = G(); if (t0 >= 0) return g.say(g.P, 'no tuleb ju', 1.6); t0 = 0; g.say(g.P, 'ootan. kohe tuleb. ausalt', 2); g.hiljem?.(8.5, () => { g.toast?.('TSUHH'); g.say(g.P, K.pick(['juht ei vaadanud mind', 'jäi seisma. ma ei lähe', 'Opel on ikka parem']), 2.6); punkt('rong', 60, 'ootasid Põlvas rongi ära'); }); }, p, 1.6);
      tegu('kuula', X + .6, -18, 'Pane kõrv rööpale', jutud('roop', ['külm', 'keegi kuskil koputab', 'Tartust kostab midagi. vist eksam'], 30, 'kuulasid rööbast'), P(-18));
      for (const z of [-26, 0, 26]) { const x = X - 1.9, b = P(z); K.mesh(K.cyl(.06, .08, 4, 6), M(TU), x, b + 2, z); K.mesh(new T.SphereGeometry(.2, 8, 6), K.mat(0xfff0c0, { emissive: 0x8a7a40 }), x, b + 4.1, z); K.ring(x, z, .12, b, b + 4); }
    }, tapp: []
  });
}
