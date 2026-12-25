// Viru raba: the boardwalk across the bog, the wooden lookout tower (11.4 m, two platforms and a roof), stunted pines, cranberries and a swim in a bog pool. Frame: the foot of the tower, +z south, +x east.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const LAUD = 0x9a8262, LAUD2 = 0x8c7454, POST = 0x6a5238, KATUS = 0x5a4a3c;
  // the boardwalk: the way in from the south, past the tower to the pools, a jetty to each side
  const TEED = [[[-16, 60], [-13, 46], [-7, 34], [-2, 22], [1, 12], [5, 5.5], [5.6, -2], [5.4, -12], [6.4, -22], [7, -30], [5.2, -40], [4.6, -50], [6.5, -62]], [[1, 12], [0, 3.6]], [[7, -30], [18.6, -30.2]], [[6.3, -21.5], [-6.4, -21.5]]];
  const P1 = 4.2, P2 = 8.2;
  const torn = (K, lahe) => {
    const M = c => K.mat(c);
    for (const x of [-2.4, 2.4]) for (const z of [-2.4, 2.4]) K.box(x - .14, -.6, z - .14, x + .14, 10.5, z + .14, M(POST), false);
    for (const y of [P1, P2]) K.box(-2.6, y - .22, -2.6, 2.6, y - .02, 2.6, M(LAUD2), false);
    K.mesh(new T.ConeGeometry(4.1, 1.5, 4, 1, true).rotateY(PI / 4), K.mat(KATUS, { side: T.DoubleSide }), 0, 11.15, 0);
    if (!lahe) return;
    // cross braces on the four sides
    for (let i = 0; i < 4; i++) for (const [y0, y1] of [[0, P1 - .22], [P1, P2 - .22]]) for (const s of [-1, 1]) { const a = i * H2, h = y1 - y0, l = Math.hypot(4.8, h), q = K.mesh(new T.BoxGeometry(l, .1, .08), M(POST), Math.sin(a) * 2.45, (y0 + y1) / 2, Math.cos(a) * 2.45); q.rotation.set(0, a, s * Math.atan2(h, 4.8), 'YXZ'); }
  };
  Koht({
    id: 'viru_raba_torn', nimi: 'Viru raba torn', x: 51792, z: -5463, a: 0, r: 70, kaugus: 500, takso: [51776, -5401, 0],
    valis(K) {
      const G = () => K.G, o = K.o, W = K.G?.W, M = c => K.mat(c);
      const maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      torn(K, 1);
      // ---- boardwalk
      const tykid = [];
      for (const tee of TEED) for (let i = 0; i + 1 < tee.length; i++) {
        const [ax, az] = tee[i], [bx, bz] = tee[i + 1], n = Math.max(1, Math.ceil(Math.hypot(bx - ax, bz - az) / 4));
        for (let k = 0; k < n; k++) { const q = t => { const x = ax + (bx - ax) * t, z = az + (bz - az) * t; return [x, z, Math.max(maa(x, z), -.5) + .22]; }; tykid.push([q(k / n), q((k + 1) / n)]); }
      }
      const laual = (x, z) => { let y = -1e9; for (const [[ax, az, ay], [bx, bz, by]] of tykid) { const dx = bx - ax, dz = bz - az, L = dx * dx + dz * dz, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / L)); if (Math.hypot(x - ax - dx * t, z - az - dz * t) < .85) y = Math.max(y, ay + (by - ay) * t); } return y; };
      for (const [[ax, az, ay], [bx, bz, by]] of tykid) {
        const L = Math.hypot(bx - ax, bz - az), a = Math.atan2(bx - ax, bz - az), n = Math.max(1, Math.round(L / .52));
        for (let k = 0; k < n; k++) { const t = (k + .5) / n, q = K.mesh(new T.BoxGeometry(1.5 + (k * 7 % 3) * .05, .07, L / n - .06), M(k * 5 % 3 ? LAUD : LAUD2), ax + (bx - ax) * t, ay + (by - ay) * t - .035, az + (bz - az) * t); q.rotation.y = a; }
        K.pind(Math.min(ax, bx) - .85, Math.min(az, bz) - .85, Math.max(ax, bx) + .85, Math.max(az, bz) + .85, laual);
        K.box(ax - .06, ay - .8, az - .06, ax + .06, ay - .08, az + .06, M(POST), false);
      }
      // ---- stairs: up the east side, round the north, up the west side, round the south
      const trepp = (x, z0, z1, y0, y1) => {
        const h = z => y0 + (y1 - y0) * (z - z0) / (z1 - z0), a = Math.min(z0, z1), b = Math.max(z0, z1), n = 18;
        K.pind(x - .65, a, x + .65, b, (u, v) => h(v));
        for (let i = 0; i < n; i++) { const z = z0 + (z1 - z0) * (i + .5) / n; K.box(x - .65, h(z) - .1, z - .17, x + .65, h(z), z + .17, M(LAUD), false); }
        const t = Math.atan2(y1 - y0, z1 - z0), L = Math.hypot(y1 - y0, z1 - z0);
        for (const q of [-.68, .68]) for (const up of [-.18, .95]) { const m = K.mesh(new T.BoxGeometry(.08, up > 0 ? .08 : .22, L), M(POST), x + q, (y0 + y1) / 2 + up, (z0 + z1) / 2); m.rotation.x = -t; }
        // rails one can not walk through, and nothing to slip under
        for (let i = 0; i < 9; i++) { const u = a + (b - a) * i / 9, v = a + (b - a) * (i + 1) / 9, lo = Math.min(h(u), h(v)), hi = Math.max(h(u), h(v)); for (const q of [-.7, .7]) K.takista(x + q - .04, lo + .3, u, x + q + .04, hi + 1.1, v); if (lo < 1.9 && y0 < 1) K.takista(x - .65, -1, u, x + .65, lo - .5, v); }
      };
      const aed = (x0, z0, x1, z1, y) => { K.box(x0, y + .95, z0, x1, y + 1.05, z1, M(POST), false); K.box(x0, y + .5, z0, x1, y + .56, z1, M(POST), false); const n = Math.ceil(Math.max(x1 - x0, z1 - z0) / 1.2); for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0 - .08) * i / n, z = z0 + (z1 - z0 - .08) * i / n; K.box(x, y, z, x + .08, y + .98, z + .08, M(POST), false); } K.takista(x0, y, z0, x1, y + 1.1, z1); };
      const lava = (x0, z0, x1, z1, y) => { K.pind(x0, z0, x1, z1, y); K.box(x0, y - .2, z0, x1, y - .01, z1, M(LAUD), false); };
      trepp(3.3, 3.2, -2.5, 0, P1); lava(-2.55, -2.55, 2.55, 2.55, P1); lava(-4, -3.9, 4, -2.5, P1); lava(2.5, -2.5, 4, -2.45, P1);
      trepp(-3.3, -2.5, 3.0, P1, P2); lava(-2.55, -2.55, 2.55, 2.55, P2); lava(-4, 3.0, 2.55, 4.3, P2); lava(-2.55, 2.5, 2.55, 3.0, P2);
      aed(-4, -3.95, 4, -3.87, P1); aed(3.93, -3.9, 4.01, -2.5, P1); aed(-4.01, -3.9, -3.93, -2.5, P1); aed(2.47, -2.45, 2.55, 2.55, P1); aed(-2.55, 2.47, 2.55, 2.55, P1); aed(-2.55, -2.45, -2.47, 2.55, P1);
      aed(-4, 4.22, 2.55, 4.3, P2); aed(-4.01, 3.0, -3.93, 4.3, P2); aed(2.47, -2.55, 2.55, 4.3, P2); aed(-2.55, -2.55, 2.55, -2.47, P2); aed(-2.55, -2.5, -2.47, 3.0, P2);
      for (const x of [-2.4, 2.4]) for (const z of [-2.4, 2.4]) K.takista(x - .14, -1, z - .14, x + .14, 10.5, z + .14);
      // ---- on the platforms
      K.box(-1.4, P1 + .4, -1.9, 1.4, P1 + .47, -1.45, M(LAUD2), false); for (const x of [-1.3, 1.2]) K.box(x, P1, -1.9, x + .1, P1 + .4, -1.5, M(POST), false); K.takista(-1.4, P1, -1.9, 1.4, P1 + .46, -1.45); K.iste(0, -1.66, 0, { h: .47, y: P1 });
      K.tegu({ id: 'vile', x: .8, z: .8, y: P1, r: 1.3, label: 'Vilista', fn: () => { const g = G(); g.fx?.('beep'); g.say(g.P, K.pick(['kurg vastas. vist', 'kaja tuli tagasi', 'konn jäi vait', 'vilin läks sohu']), 2.4); } });
      const vaatleja = K.inimene({ x: 1.6, z: -1.6, y: P2, a: PI * .85, nimi: 'linnuvaatleja Aino', pose: 'seisab', jutt: ['üheteist meetri kõrgus ja ikka sood täis', 'sookurg, vaikust', 'raba on vana. vanem kui su naljad', 'sügisel on jõhvikad ja turistid', 'ära kuku, turvas ei anna tagasi'], look: { top: 0x4a5a32, hair: 0xb8b0a0, age: 63, female: 1, glasses: 1 } });
      K.tegu({ id: 'binokkel', x: -.6, z: -1.6, y: P2, r: 1.3, label: 'Vaata rappa', fn: () => { const g = G(), n = o.vaade = (o.vaade || 0) + 1; g.say(g.P, ['laukad, männid, lõputult', 'üks põder. või kivi', 'keegi ujub alasti. udune', 'Soome ei paista'][(n - 1) % 4], 2.6); if (n == 1) g.add(60, 'ronisid rabatorni otsa'); if (n == 3) g.say(vaatleja, 'mina ei näinud midagi', 2.4); } });
      K.tegu({ id: 'huika', x: 0, z: 1.6, y: P2, r: 1.4, label: 'Huika üle raba', fn: () => { const g = G(); g.say(g.P, K.pick(['HÕISSA', 'KUS MU ÕLU ON', 'RABA ON MINU', 'EEEI']), 2); g.hiljem?.(1.8, () => g.say(vaatleja, K.pick(['nüüd linde pole', 'aitäh, väga kena', 'kurg lahkus riigist']), 2.4)); } });
      // ---- the bog: little pines, tussocks, cranberries, a signboard
      let s = 5; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
      for (let i = 0; i < 110; i++) {
        const x = (r() - .5) * 90, z = (r() - .5) * 100 - 8, wx = K.linna(x, z); if (laual(x, z) > -1e8 || (Math.abs(x) < 6 && Math.abs(z) < 6) || W?.vesi?.(...wx) != null) continue;
        const y = maa(x, z);
        if (i % 3 == 0) { const h = .7 + r() * 1.8; K.mesh(new T.CylinderGeometry(.03, .07, h, 5), M(0x6a4a34), x, y + h / 2, z); for (let k = 0; k < 3; k++) K.mesh(new T.ConeGeometry(h * (.26 - k * .06), h * .28, 6), M(k % 2 ? 0x4a6236 : 0x3c5430), x, y + h * (.6 + k * .18), z); }
        else K.mesh(new T.SphereGeometry(.3 + r() * .4, 6, 3, 0, PI * 2, 0, H2).scale(1, .5, 1), M([0x8a5a34, 0x7a8a3a, 0xa86a3a, 0x6a7a34][i % 4]), x, y - .02, z);
      }
      for (const [x, z] of [[3.6, -8], [8.3, -44]]) {
        const y = maa(x, z); K.mesh(new T.SphereGeometry(.55, 8, 4, 0, PI * 2, 0, H2).scale(1, .4, 1), M(0x5a7030), x, y, z); for (let i = 0; i < 14; i++) K.mesh(new T.SphereGeometry(.035, 5, 3), M(0xc0283a), x + Math.cos(i * 2.4) * i * .033, y + .2 - i * .008, z + Math.sin(i * 2.4) * i * .033);
        const id = 'johvikas' + (z < -20 ? 2 : 1);
        K.tegu({ id, x, z, y, r: 1.5, label: 'Korja jõhvikaid', fn: () => { const g = G(), n = o[id] = (o[id] || 0) + 1; if (n > 4) return g.say(g.P, 'puhas noos, ainult sammal', 2.2); g.fx?.('gulp'); g.say(g.P, ['hapu raisk', 'näost läks kortsu', 'vitamiin. vist', 'veel hapum kui eile'][n - 1], 2.2); if (n == 1) g.add(25, 'sõid rabast jõhvika'); } });
      }
      { const x = -10.8, z = 45, y = maa(x, z); for (const q of [-.6, .6]) K.box(x - .06, y - .2, z + q - .06, x + .06, y + 1.5, z + q + .06, M(POST)); K.box(x - .05, y + .8, z - .75, x + .05, y + 1.6, z + .75, M(0x2e5a3a), false); const t = K.silt('VIRU RABA', 1.35, .5, { bg: '#2e5a3a', fg: '#f4ecd6' }); t.position.set(x + .07, y + 1.2, z); t.rotation.y = H2; K.g.add(t);
        K.tegu({ id: 'tahvel', x: x + .9, z, y, r: 1.3, label: 'Loe tahvlit', fn: () => { const g = G(), n = o.tahvel = (o.tahvel || 0) + 1; g.say(g.P, ['laudteelt maha ei astu', 'turvas kasvab millimeeter aastas', 'laukasse hüpata omal vastutusel'][(n - 1) % 3], 2.6); } }); }
      // a bench at the far end
      { const x = 6.5, z = -61, y = laual(x, z); K.box(x - .9, y + .4, z - .45, x + .9, y + .47, z - .05, M(LAUD2), false); for (const q of [-.8, .7]) K.box(x + q, y, z - .45, x + q + .1, y + .4, z - .08, M(POST), false); K.iste(x, z - .25, 0, { h: .47, y }); }
      // ---- the pool: a swim from the end of the jetty
      const vx = 22.5, vz = -30.2, jy = laual(18.4, -30.2), [WX, WZ] = K.linna(vx, vz), vw = W?.vesi?.(WX, WZ), pind = vw != null ? vw - K.g.position.y : jy - .3;
      K.box(17.4, jy - .06, -31.6, 19.6, jy + .005, -28.8, M(LAUD), false); K.pind(17.4, -31.6, 19.6, -28.8, jy);
      for (const q of [-.35, .35]) K.box(19.6, jy - .9, -30.2 + q - .04, 19.68, jy + .6, -30.2 + q + .04, M(0x8a9aa0), false);
      let uju = null;
      K.tegu({ id: 'uju', x: 19, z: -30.2, y: jy, r: 1.4, label: 'Uju laukas', on: () => !G().P?.sc, fn: () => {
        const g = G(), P = g.P; if (!g.koht) return; const q = g.koht(K, vx, vz, H2, pind - 1.25);
        uju = P.sc = { ...q, pose: (m, t) => { if (m.torso) m.torso.rotation.x = .35; for (const [a, k] of [[m.armL, 1], [m.armR, -1]]) a?.rotation.set(-1.4 + Math.sin(t * 2.4) * .35, 0, k * (.5 + Math.cos(t * 2.4) * .45)); }, cam: [K.raam.a - H2 + .5, .38, 4.6], out: [...(() => { const c = g.koht(K, 18.4, -30.2, -H2, jy); return [c.x, c.y, c.z, c.face]; })()], t: 0 };
        g.fx?.('splash'); g.say(P, K.pick(['KÜLM RAISK', 'vesi on pruun nagu tee', 'põhja ei ole', 'munad kadusid ära']), 2.4); if (g.S) g.S.drunk = Math.max(0, (g.S.drunk || 0) - 25); g.varu?.elu?.lahe?.(30); if (!o.ujus) { o.ujus = 1; g.add(90, 'ujusid rabalaukas'); }
      } });
      K.tegu({ id: 'valja', x: vx, z: vz, y: pind - 1, r: 9, sc: 1, on: () => !!uju && G().P?.sc === uju, label: 'Roni välja', fn: () => { const g = G(), p = g.P; uju = null; g.pysti?.(); p.face = K.raam.a - H2; g.say(p, K.pick(['nagu uus inimene', 'lõhnan turbana', 'sauna nüüd kohe']), 2.4); } });
      let lirts = 0;
      K.tick((dt, t) => {
        const g = G(), P = g.P; if (!P) return;
        if (uju && P.sc === uju) { uju.t += dt; const [X, Z] = K.linna(vx + Math.sin(uju.t * .45) * 1.4, vz + (1 - Math.cos(uju.t * .45)) * 1.1); uju.x = X; uju.z = Z; uju.face = K.raam.a + H2 - uju.t * .45; return; }
        if ((lirts -= dt) > 0 || !P.ground || P.sc) return; const f = K.raam, dx = P.p.x - f.x, dz = P.p.z - f.z, x = dx * f.c - dz * f.s, z = dx * f.s + dz * f.c; if (Math.hypot(x, z + 20) < 40 && P.p.y - f.y < 1 && laual(x, z) < -1e8 && Math.hypot(P.v.x, P.v.z) > 1) { lirts = 9; g.say(P, K.pick(['lirts', 'sokid on märjad', 'saabas jäi sohu', 'laud on sealpool']), 1.8); }
      });
    },
    kauge(K) { World.ground(51792, -5463); torn(K, 0); }, sees: {}, tapp: []
  });
}
