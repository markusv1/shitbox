// Palivere ski and adventure centre on the slope of Pikajalamägi in the forest: sledge hill with a run down it, the trail board, a rental hut and a campfire. Frame: middle of the slope, +x uphill, +z south.
{
  const T = THREE, PI = Math.PI;
  const X = -47562, Z = 51612, TIPP = [27, -12], ALL = [-27, 12];
  Koht({
    id: 'palivere_x', nimi: 'Palivere suusa- ja seikluskeskus', x: X, z: Z, a: 0, r: 70, kaugus: 400, takso: [-47599, 51635, .46],
    valis(K) {
      const P = LAAS_K.pliiats(K), G = () => K.G, o = K.o, PU = 0x8a6038, TU = 0x4a3424, VA = 0xf4f6f8, KE = 0xc8352c;
      const y0 = World.ground(X, Z), maa = (x, z) => World.ground(X + x, Z + z) - y0;
      // the snowed run down the hill, poles with red flags along both sides
      const dx = ALL[0] - TIPP[0], dz = ALL[1] - TIPP[1], L = Math.hypot(dx, dz), nx = -dz / L, nz = dx / L;
      const p = (k, w) => { const x = TIPP[0] + dx * k + nx * w, z = TIPP[1] + dz * k + nz * w; return [x, maa(x, z) + .07, z]; };
      for (let i = 0; i < 48; i++) for (const a of [-3, -1.5, 0, 1.5]) { const c = i % 4 < 2 ? VA : 0xe6ecf2, q = (k, w) => { const v = p(k / 48, w); v[1] += .07; return v; }; P.nel(c, q(i, a), q(i + 1, a), q(i + 1, a + 1.5), q(i, a + 1.5), [0, 1, 0]); }
      for (let i = 1; i < 8; i++) for (const w of [-3.5, 3.5]) { const [x, y, z] = p(i / 8, w); P.toru(TU, x, y - .2, z, .04, .04, 1.4, 5); P.kast(KE, x - .02, y + .85, z, x + .02, y + 1.15, z + .35); }
      // the top: a post with a bell and a bench
      { const [x, z] = [TIPP[0] + 2.5, TIPP[1] - 2.5], y = maa(x, z); P.toru(TU, x, y - .3, z, .12, .1, 3, 7); P.kast(KE, x - .5, y + 2.2, z - .06, x + .5, y + 2.7, z + .06); K.ring(x, z, .2, y - 2, y + 3); }
      // the foot of the hill: rental hut with sledges and skis leaning on it
      { const x = -31, z = 19, y = maa(x, z); P.kast(PU, x - 2, y - 1, z - 1.5, x + 2, y + 2.5, z + 1.5); LAAS_K.katus(P, x - 2, z - 1.5, x + 2, z + 1.5, y + 2.5, y + 3.7, 0x3a4438, PU); K.takista(x - 2, y - 2, z - 1.5, x + 2, y + 3, z + 1.5); P.kast(0x2a2018, x - 1, y + 1, z - 1.53, x + 1, y + 2, z - 1.5); P.kast(TU, x - 1.2, y + .9, z - 1.75, x + 1.2, y + 1, z - 1.5);
        for (let i = 0; i < 5; i++) P.kast([KE, 0x2a5a9a, 0xd8a020, 0x2a7a4a, KE][i], x + 2.02, y, z - 1.3 + i * .55, x + 2.1, y + 1.9 - (i % 2) * .2, z - 1.2 + i * .55); }
      // the trail board and the campfire
      const silt = K.tex(256, 192, g => { g.fillStyle = '#e8e0c8'; g.fillRect(0, 0, 256, 192); g.fillStyle = '#1f3a26'; g.textAlign = 'center'; g.font = 'bold 30px Georgia,serif'; g.fillText('PALIVERE', 128, 36); g.font = '17px Georgia,serif'; g.fillText('suusa- ja seikluskeskus', 128, 60); g.strokeStyle = '#3a7a4a'; g.lineWidth = 5; g.beginPath(); g.ellipse(128, 112, 92, 34, -.12, 0, 7); g.stroke(); g.strokeStyle = '#c8352c'; g.beginPath(); g.ellipse(112, 112, 46, 20, .2, 0, 7); g.stroke(); g.font = 'bold 19px Georgia,serif'; g.fillText('1 · 2 · 3 · 6 · 7,3 km', 128, 176); });
      { const x = -27, z = 17.5, y = maa(x, z); for (const u of [-1.05, 1.05]) P.toru(TU, x + u, y - .3, z, .08, .08, 2.4, 6); for (const [d, a] of [[-.07, PI], [.07, 0]]) K.mesh(new T.PlaneGeometry(2.1, 1.55), silt, x, y + 1.4, z + d).rotation.y = a; K.takista(x - 1.15, y - 2, z - .1, x + 1.15, y + 2.2, z + .1); }
      const fx = -24, fz = 21, fy = maa(fx, fz); for (let i = 0; i < 9; i++) { const a = i / 9 * PI * 2; P.toru(0x8a8880, fx + Math.sin(a) * .7, fy - .1, fz + Math.cos(a) * .7, .2, .12, .3, 5); } for (const a of [0, 1.05, 2.1]) P.kast(TU, fx - .5 * Math.abs(Math.cos(a)) - .06, fy, fz - .5 * Math.sin(a) - .06, fx + .5 * Math.abs(Math.cos(a)) + .06, fy + .12, fz + .5 * Math.sin(a) + .06); K.ring(fx, fz, .85, fy - 1, fy + .6);
      for (const [u, w] of [[0, 2], [2, 0]]) { const x = fx + u, z = fz + w, y = maa(x, z); P.kast(PU, x - (u ? .2 : .9), y + .3, z - (u ? .9 : .2), x + (u ? .2 : .9), y + .45, z + (u ? .9 : .2)); P.kast(TU, x - .15, y - .3, z - .15, x + .15, y + .3, z + .15); }
      K.iste(fx, fz + 2, PI, { h: .45, y: maa(fx, fz + 2) });
      P.lopp();
      const leek = new T.Group(); for (const [r, h, c] of [[.3, .8, 0xff8a2a], [.17, .55, 0xffd860]]) leek.add(K.mesh(new T.ConeGeometry(r, h, 6), new T.MeshBasicMaterial({ color: c }), 0, h / 2, 0)); leek.position.set(fx, fy + .08, fz); K.g.add(leek); K.lahti(leek); K.tick((dt, t) => { leek.scale.y = 1 + Math.sin(t * 2.6) * .12; leek.rotation.y = t; });
      const mees = K.inimene({ x: -30, z: 15.8, y: maa(-30, 15.8), a: 2.6, nimi: 'laenutaja Rasmus', pose: 'seisab', jutt: ['kelk on tasuta, julgus oma', 'mäkke jalgsi, alla istudes', 'pikim ring on 7,3 km. sa ei jõua', 'vana hüppemägi on ammu läinud', 'lumi on siin paar nädalat kauem kui linnas'], look: { top: 0xc8352c, hair: 0x6a4a2a, age: 34, beard: 1 } });
      // the ride down
      let s = null;
      const lopeta = () => { const g = G(); if (!s || g.P.sc !== s.sc) { s = null; return; } const q = s.sc; g.P.sc = null; g.P.p.set(q.x, World.ground(q.x, q.z) + .05, q.z); g.P.v.set(0, 0, 0); s.asi.removeFromParent(); s = null; };
      const soit = suusk => {
        const g = G(); if (g.P.sc) return; const A = K.linna(TIPP[0], TIPP[1]), B = K.linna(ALL[0], ALL[1]), face = Math.atan2(B[0] - A[0], B[1] - A[1]), asi = new T.Group();
        for (const u of [-.2, .2]) asi.add(K.mesh(new T.BoxGeometry(.09, .05, suusk ? 1.8 : 1), K.mat(suusk ? 0x2a5a9a : PU), u, .04, suusk ? 0 : .15)); if (!suusk) asi.add(K.mesh(new T.BoxGeometry(.55, .06, .8), K.mat(KE), 0, .14, .1));
        asi.rotation.y = face; K.g.add(asi); K.lahti(asi);
        const sc = g.P.sc = { x: A[0], y: World.ground(...A) + (suusk ? .06 : .18), z: A[1], face, cam: [face + PI, .28, 6], out: [B[0], World.ground(...B), B[1], face], pose: (m, t) => suusk ? (m.armL?.rotation.set(.6, 0, .2), m.armR?.rotation.set(.6, 0, -.2)) : g.sitLow?.(m, t) };
        s = { sc, asi, k: 0, A, B, suusk };
        g.say(g.P, suusk ? 'põlved kõveraks' : 'IIIHAAA', 2);
      };
      K.tick(dt => { if (!s) return; const g = G(); if (g.P.sc !== s.sc) { s.asi.removeFromParent(); s = null; return; } s.k = Math.min(1, s.k + dt * (.06 + s.k * .3)); const q = s.sc; q.x = s.A[0] + (s.B[0] - s.A[0]) * s.k; q.z = s.A[1] + (s.B[1] - s.A[1]) * s.k; const h = World.ground(q.x, q.z); q.y = h + (s.suusk ? .06 : .18); q.out = [q.x, h, q.z, q.face]; s.asi.position.set(q.x - X, h - y0 + .06, q.z - Z);
        if (s.k >= 1) { const su = s.suusk; lopeta(); g.say(mees, su ? 'püsti jäid. ime' : 'uus rajarekord. umbes', 2.4); const k = su ? 'suusk' : 'kelk'; if (!o[k]) { o[k] = 1; g.add(su ? 100 : 80, su ? 'lasid suuskadega mäest alla' : 'lasid kelguga mäest alla'); } } });
      K.tegu({ id: 'kelk', x: TIPP[0], z: TIPP[1], y: maa(...TIPP), r: 2.6, label: 'Lase kelguga alla', fn: () => soit(false) });
      K.tegu({ id: 'suusk', x: TIPP[0], z: TIPP[1], y: maa(...TIPP), r: 2.6, label: 'Lase suuskadega', fn: () => soit(true) });
      K.tegu({ id: 'maha', x: 0, z: 0, sc: 1, label: 'Viska pikali', on: () => !!s && K.G.P.sc === s.sc, fn: () => { lopeta(); G().say(G().P, 'lumi kraest sisse', 2.4); } });
      K.tegu({ id: 'rajad', x: -27, z: 16, y: maa(-27, 16), r: 1.6, label: 'Vaata rajaskeemi', fn: () => { const g = G(), n = o.rajad = (o.rajad || 0) + 1; g.say(g.P, ['1, 2, 3, 6 ja 7,3 km', 'ma võtan selle kõige lühema', 'või lihtsalt kelguga'][(n - 1) % 3], 2.6); } });
    }, tapp: []
  });
}
