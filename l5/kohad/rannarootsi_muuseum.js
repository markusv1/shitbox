// Rannarootsi muuseum: the red coastal Swedes' museum house on Sadama street, boats and nets in the yard, a jetty with a sailing boat, inside the great rug and a loom. Frame: +z Sadama street, -z the yard and the bay.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, PUNA = 0x8e3a2c, VALGE = 0xf1ead8, KATUS = 0x3c3c40, KLAAS = 0x33495a, PUIT = 0x7a5230, TUME = 0x4a3220, TORV = 0x2a2420, PURI = 0xf4efe0;
  const teksti = (K, t, x, y, z, a, w, h, o) => { const m = K.silt(t, w, h, o); m.position.set(x, y, z); m.rotation.y = a; return m; };
  const kord = (K, k, l) => { const i = K.o[k] = (K.o[k] || 0) + 1; return [i, l[(i - 1) % l.length]]; };
  const tahk = (K, q, col, two) => { const p = [], add = l => { for (let i = 1; i < l.length - 1; i++) p.push(...l[0], ...l[i], ...l[i + 1]); }; add(q); if (two) add([...q].reverse()); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); return K.mesh(g, K.mat(col)); };
  // a clinker boat along z, bow at +z: keel 0, gunwale .9
  const paat = (K, col) => { const g = new T.Group(), P = [[-3, .7], [-2, 1.05], [0, 1.15], [1.8, .85], [3.2, .02]]; const q = (pts, co) => { const p = []; for (let i = 1; i < pts.length - 1; i++) p.push(...pts[0], ...pts[i], ...pts[i + 1], ...pts[0], ...pts[i + 1], ...pts[i]); const ge = new T.BufferGeometry(); ge.setAttribute('position', new T.Float32BufferAttribute(p, 3)); ge.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); ge.computeVertexNormals(); g.add(new T.Mesh(ge, K.mat(co))); };
    for (let i = 0; i < 4; i++) { const [z0, w0] = P[i], [z1, w1] = P[i + 1]; for (const s of [-1, 1]) { q([[0, 0, z0], [0, 0, z1], [s * w1 * .8, .4, z1], [s * w0 * .8, .4, z0]], TORV); q([[s * w0 * .8, .4, z0], [s * w1 * .8, .4, z1], [s * w1, .9, z1], [s * w0, .9, z0]], col); } q([[-w0 * .75, .3, z0], [w0 * .75, .3, z0], [w1 * .75, .3, z1], [-w1 * .75, .3, z1]], PUIT); }
    q([[0, 0, -3], [-.56, .4, -3], [-.7, .9, -3], [.7, .9, -3], [.56, .4, -3]], col); for (const z of [-2, -.2, 1.4]) { const m = new T.Mesh(new T.BoxGeometry(1.9 - Math.max(0, z) * .4, .06, .3), K.mat(TUME)); m.position.set(0, .62, z); g.add(m); } return g; };
  const mast = (K, g) => { const m = new T.Mesh(new T.CylinderGeometry(.06, .09, 5.4, 8), K.mat(TUME)); m.position.set(0, 3, .5); g.add(m); const s = new T.BufferGeometry(); s.setAttribute('position', new T.Float32BufferAttribute([0, 1.3, .5, 0, 5.5, .5, .5, 1.4, -2.6, 0, 1.3, .5, .5, 1.4, -2.6, 0, 5.5, .5, 0, 1.3, .6, .1, 1.4, 2.9, 0, 4.8, .6, 0, 1.3, .6, 0, 4.8, .6, .1, 1.4, 2.9], 3)); s.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(24), 2)); s.computeVertexNormals(); g.add(new T.Mesh(s, K.mat(PURI))); return g; };
  const LOIM = [['punane', '#a8322a'], ['sinine', '#2a5a8a'], ['kollane', '#d8a830'], ['roheline', '#3a7a4a'], ['valge', '#f1ead8'], ['must', '#2a2420']];

  Koht({
    id: 'rannarootsi_muuseum', nimi: 'Rannarootsi muuseum', x: -69156, z: 52714, a: -.874, r: 90, kaugus: 400, etak: [202081], takso: [-69140, 52728, .9], tapp: [],
    valis(K) {
      const G = () => K.G, c = K.mat, B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(col), s);
      const W = K.G?.W, y0 = W ? W.ground(-69156, 52714) : 0, maa = (x, z) => W ? W.ground(...K.linna(x, z)) - y0 : 0;
      const maja = (x0, z0, x1, z1) => { B(x0, -1, z0, x1, 5.6, z1, PUNA, true); B(x0 - .06, -1, z0 - .06, x1 + .06, .45, z1 + .06, 0x77726a); for (const x of [x0, x1]) for (const z of [z0, z1]) B(x - .14, -.2, z - .14, x + .14, 5.6, z + .14, VALGE); for (const [z, s] of [[z0, -1], [z1, 1]]) for (let x = x0 + .45; x < x1 - .2; x += .45) B(x, .45, Math.min(z, z + s * .03), x + .06, 5.6, Math.max(z, z + s * .03), 0x7c3024); B(x0 - .08, 2.95, z0 - .08, x1 + .08, 3.1, z1 + .08, VALGE); };
      maja(-8.6, -2.7, 10.6, 8.4); maja(3.8, -5.3, 10.6, -2.6);
      // gable roof along x
      const x0 = -9.1, x1 = 11.1, z0 = -3.3, z1 = 9, m = (z0 + z1) / 2; tahk(K, [[x0, 5.5, z1], [x1, 5.5, z1], [x1, 8.3, m], [x0, 8.3, m]], KATUS); tahk(K, [[x1, 5.5, z0], [x0, 5.5, z0], [x0, 8.3, m], [x1, 8.3, m]], KATUS); for (const x of [-8.6, 10.6]) tahk(K, [[x, 5.6, -2.7], [x, 5.6, 8.4], [x, 8.1, m]], PUNA, 1); tahk(K, [[x0, 5.5, z0], [x1, 5.5, z0], [x1, 5.5, z1], [x0, 5.5, z1]], TORV);
      B(3.8, 5.6, -5.4, 10.6, 5.75, -2.7, KATUS);
      const aken = (x, z, s, y) => { const k = (a, b, d, e, f, g, col) => B(a, d, Math.min(z + s * f, z + s * g), b, e, Math.max(z + s * f, z + s * g), col); k(x - .65, x + .65, y - .12, y + 1.42, 0, .07, VALGE); k(x - .5, x + .5, y, y + 1.3, .07, .09, KLAAS); k(x - .03, x + .03, y, y + 1.3, .09, .11, VALGE); k(x - .5, x + .5, y + .8, y + .86, .09, .11, VALGE); };
      for (const x of [-6.8, -4.2, 1.6, 4.4, 7.2, 9.4]) { aken(x, 8.4, 1, 1.1); aken(x, 8.4, 1, 3.8); } aken(-1.3, 8.4, 1, 3.8);
      for (const x of [-6.8, -4.8, .8, 2.4]) { aken(x, -2.7, -1, 3.8); if (x < -3 || x > 0) aken(x, -2.7, -1, 1.1); } for (const x of [5.6, 8.8]) { aken(x, -5.3, -1, 1.1); aken(x, -5.3, -1, 3.8); }
      for (const [z, s] of [[8.4, 1], [-2.7, -1]]) { const k = (w, h, a, b, col) => B(-1.3 - w, 0, Math.min(z + s * a, z + s * b), -1.3 + w, h, Math.max(z + s * a, z + s * b), col); k(.95, 2.65, 0, .08, VALGE); k(.75, 2.45, .08, .11, 0x2a5a7a); k(.025, 2.45, .11, .12, TORV); }
      teksti(K, 'RANNAROOTSI MUUSEUM\nAIBOLANDS MUSEUM', 1.2, 3.02, 8.55, 0, 7, .9, { bg: '#f1ead8', fg: '#2a5a7a' });
      teksti(K, 'MUUSEUM', -1.3, 2.9, -2.86, PI, 2.4, .4, { bg: '#f1ead8', fg: '#2a5a7a' });
      // the old boat on blocks and the net poles in the yard
      { const g = paat(K, 0x6a4a30), y = maa(-18, -3); g.position.set(-18, y + .25, -3); g.rotation.y = .25; K.g.add(g); for (const z of [-4.6, -1.4]) B(-18.9, y, z - .15, -17.1, y + .3, z + .15, TUME); K.takista(-19.4, y - .5, -6, -16.6, y + 1.2, 0); }
      for (const x of [-13.5, -11, -8.5]) { const y = maa(x, -15.5); B(x - .05, y, -15.55, x + .05, y + 2.1, -15.45, PUIT, true); }
      { const y = maa(-11, -15.5); for (let i = 0; i < 4; i++) B(-13.5, y + 1 + i * .3, -15.52, -8.5, y + 1.02 + i * .3, -15.5, 0x9a9a8a); for (let x = -13.2; x < -8.6; x += .35) B(x, y + .9, -15.52, x + .02, y + 2, -15.5, 0x9a9a8a); for (const x of [-12.7, -11.4, -9.8]) K.mesh(new T.SphereGeometry(.11, 8, 6), c(x == -11.4 ? 0xd83a2a : 0x4a8a5a), x, y + 1.9, -15.5); }
      // the jetty and the sailing boat
      const V = -y0, D = V + .5, JX = -30, k0 = maa(JX, -15);
      const korg = z => z > -15 ? maa(JX, z) : z > -20 ? k0 + (D - k0) * (-15 - z) / 5 : D;
      K.pind(JX - 1, -34, JX + 1, -15, (x, z) => korg(z));
      for (let z = -15; z > -34; z -= .5) { const y = korg(z - .25); B(JX - 1, y - .1, z - .48, JX + 1, y, z, z % 1 ? PUIT : 0x8a6040); }
      for (let z = -16; z > -34.1; z -= 2) for (const s of [-1, 1]) { const y = korg(z); B(JX + s * 1.05 - .06, V - 2.2, z - .06, JX + s * 1.05 + .06, y + .85, z + .06, TUME); }
      for (let z = -16; z > -34; z -= 2) for (const s of [-1, 1]) { const y = korg(z - 1); B(JX + s * 1.05 - .03, y + .75, z - 2, JX + s * 1.05 + .03, y + .83, z, TUME); }
      for (const s of [-1, 1]) K.takista(JX + s * 1.1 - .08, V - 3, -34.2, JX + s * 1.1 + .08, D + 1.1, -18); K.takista(JX - 1.2, V - 3, -34.3, JX + 1.2, D + 1.1, -34);
      const laev = mast(K, paat(K, 0x2a5a7a)); K.g.add(laev); K.lahti(laev);
      const SADAM = [JX - 2.4, -30, PI], KX = -36, KZ = -58, R = 15, KESTUS = 34; let soit = -1, roomus = 0;
      const rada = t => { // out from the berth, one round on the bay, back
        const k = t / KESTUS, A = [KX + R, KZ]; const lerp = (p, q, u) => [p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u];
        if (k < .2) return lerp(SADAM, A, k / .2); if (k < .8) { const u = (k - .2) / .6 * PI * 2; return [KX + Math.cos(u) * R, KZ - Math.sin(u) * R]; } return lerp(A, SADAM, (k - .8) / .2); };
      const pane = (x, z, a, t) => { laev.position.set(x, V - .15 + Math.sin(t * 1.4) * .05, z); laev.rotation.set(Math.sin(t * 1.1) * .02, a, Math.sin(t * 1.7) * .03); };
      pane(...SADAM, 0);
      const lopp = () => { const g = G(), q = g.P.sc; soit = -1; if (!q?.puri) return; g.P.sc = null; g.P.p.set(q.out[0], q.out[1], q.out[2]); g.P.v.set(0, 0, 0); };
      K.tick((dt, t) => { const g = G(); if (soit < 0) return pane(...SADAM, t); if (!g.P.sc?.puri) { soit = -1; return; } const enne = soit; soit += dt; if (soit >= KESTUS) { lopp(); pane(...SADAM, t); g.say(g.P, 'kuiv maa. ilus', 2.4); if (!K.o.puri) { K.o.puri = 1; g.add(200, 'purjetasid lahel'); } return; }
        const [x, z] = rada(soit), [X, Z] = rada(Math.min(KESTUS, soit + .4)), a = Math.atan2(X - x, Z - z); pane(x, z, a, t); const q = g.koht(K, x - Math.sin(a) * 2, z - Math.cos(a) * 2, a, V + .3); Object.assign(g.P.sc, { x: q.x, y: q.y, z: q.z, face: q.face }); g.P.p.set(q.x, q.y, q.z);
        for (const [s, r] of [[5, 'tuul tõstab juukseid'], [13, 'kaater, seis! meie puri'], [21, 'vanad rootslased tegid seda talvel ka'], [28, 'kodu paistab']]) if (enne < s && soit >= s) g.say(g.P, r, 2.6); });
      K.tegu({ id: 'puri', x: JX - .3, z: -30, y: D, r: 2, label: 'Mine purjetama', fn() { const g = G(); if (g.P.sc) return; const o = g.koht(K, JX, -29, 0, D), q = g.koht(K, SADAM[0], SADAM[1] + 2, SADAM[2], V + .3); g.P.sc = { x: q.x, y: q.y, z: q.z, face: q.face, puri: 1, cam: [q.face + PI - .5, .35, 9], out: [o.x, o.y, o.z, o.face], pose: (m, t) => g.sit(m, t) }; soit = 0; g.fx('pick'); g.say(g.P, 'ahoi! vist', 2.4); } });
      K.tegu({ id: 'kaldale', x: JX, z: -30, r: 90, sc: 1, on: () => !!K.G.P.sc?.puri, label: 'Pööra kaldale', fn() { const g = G(); lopp(); g.say(g.P, 'aitab merest', 2.2); } });
      const vana = K.inimene({ x: -15.6, z: -5.6, y: maa(-15.6, -5.6), a: -2.4, nimi: 'paadimeister Anders', pose: 'seisab', jutt: ['see paat on tõrvatud, ära istu', 'mu vanaisa sõitis Rootsi aerudega', 'purjekas ootab silla otsas', 'võrk vajab parandamist, nagu selg', 'hej. tere. sama asi'], look: { top: 0x2a4a6a, hair: 0xd8d0b8, age: 72 } });
      K.tegu({ id: 'vork', x: -11, z: -14.4, y: maa(-11, -14.4), r: 1.8, label: 'Paranda võrku', fn() { const g = G(), [n, s] = kord(K, 'vork', ['üks sõlm tehtud', 'sidusin sõrme ka', 'auk läks suuremaks']); g.fx('pick'); g.say(g.P, s, 2.4); if (n == 2) g.say(vana, 'kalale see meeldib', 2.4); if (n == 1) g.add(40, 'parandasid võrku'); } });
      K.uks(-1.3, -2.85, PI, { to: 'saal', label: 'Mine muuseumisse', w: 1.5 }); K.uks(-1.3, 8.55, 0, { to: 'saal', label: 'Mine muuseumisse', w: 1.5 });
    },
    sees: {
      saal: {
        h: 3.4, tee(K) {
          const G = () => K.G, c = K.mat, B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(col), s), X0 = -8.3, X1 = 10.3, Z0 = -2.7, Z1 = 8.1;
          K.pind(X0, Z0, X1, Z1, 0); B(X0, -.2, Z0, X1, 0, Z1, 0x9a7448); for (let z = Z0 + .35; z < Z1; z += .35) B(X0, 0, z, X1, .003, z + .015, TUME); B(X0, 3.4, Z0, X1, 3.55, Z1, VALGE); for (let x = X0 + 2; x < X1; x += 3) B(x, 3.22, Z0, x + .22, 3.4, Z1, PUIT);
          for (const [x0, z0, x1, z1] of [[X0 - .2, Z0, X0, Z1], [X1, Z0, X1 + .2, Z1], [X0, Z0 - .2, X1, Z0], [X0, Z1, X1, Z1 + .2]]) B(x0, 0, z0, x1, 3.4, z1, 0xe6dcc4, true);
          for (const x of [-6.5, 2.5, 7]) { B(x - .65, 1.1, Z1 - .06, x + .65, 2.5, Z1, VALGE); B(x - .52, 1.22, Z1 - .08, x + .52, 2.38, Z1 - .06, 0x9fc4d8); }
          // the great rug on the end wall
          const vaip = K.tex(512, 256, (g, W, H) => { g.fillStyle = '#d8ccae'; g.fillRect(0, 0, W, H); g.fillStyle = '#2a5a8a'; g.fillRect(0, 165, W, 65); g.strokeStyle = '#f1ead8'; g.lineWidth = 4; for (let y = 180; y < 230; y += 16) for (let x = 0; x < W; x += 32) { g.beginPath(); g.arc(x + (y % 32), y, 12, PI, 0); g.stroke(); }
            for (const [x, y, s] of [[70, 175, 1], [230, 195, .8], [420, 170, 1.1]]) { g.fillStyle = '#4a3220'; g.beginPath(); g.moveTo(x - 45 * s, y); g.lineTo(x + 45 * s, y); g.lineTo(x + 28 * s, y + 22 * s); g.lineTo(x - 30 * s, y + 22 * s); g.fill(); g.fillRect(x - 3, y - 70 * s, 6, 70 * s); g.fillStyle = '#f8f4e8'; g.beginPath(); g.moveTo(x + 4, y - 68 * s); g.lineTo(x + 40 * s, y - 12); g.lineTo(x + 4, y - 12); g.fill(); }
            for (const [x, col] of [[140, '#8e3a2c'], [310, '#8e3a2c'], [350, '#f1ead8']]) { g.fillStyle = col; g.fillRect(x - 30, 110, 60, 55); g.fillStyle = '#2a2420'; g.beginPath(); g.moveTo(x - 38, 112); g.lineTo(x, 75); g.lineTo(x + 38, 112); g.fill(); g.fillStyle = '#d8a830'; g.fillRect(x - 8, 125, 16, 18); }
            g.fillStyle = '#d8a830'; g.beginPath(); g.arc(460, 45, 24, 0, 7); g.fill(); g.strokeStyle = '#a8322a'; g.lineWidth = 14; g.strokeRect(7, 7, W - 14, H - 14); g.fillStyle = '#2a2420'; g.font = '30px "Lilita One",sans-serif'; g.textAlign = 'center'; g.fillText('AIBOLAND', 250, 45); });
          const v = K.mesh(new T.PlaneGeometry(7.2, 2.6), vaip, X0 + .05, 1.85, 2.7); v.rotation.y = H2; B(X0, 3.2, -1, X0 + .12, 3.28, 6.4, TUME);
          // the loom: frame, warp and the piece being woven
          const kude = K.tex(256, 256, () => {}); const maali = () => { const cv = kude.map.image, g = cv.getContext('2d'), W = cv.width, H = cv.height; g.fillStyle = '#c8bc9c'; g.fillRect(0, 0, W, H); g.fillStyle = '#8a7a5a'; for (let x = 4; x < W; x += 10) g.fillRect(x, 0, 2, H); (K.o.vaip || []).slice(-10).forEach((n, i) => { g.fillStyle = LOIM[n][1]; g.fillRect(0, H - (i + 1) * H / 10, W, H / 10 - 2); }); kude.map.needsUpdate = true; }; maali();
          const t = K.mesh(new T.PlaneGeometry(1.5, 1.3), kude, 6.6, 1.35, .2); K.lahti(t); for (const x of [5.75, 7.45]) { B(x - .06, 0, .04, x + .06, 2.2, .16, PUIT, true); B(x - .06, 0, .1, x + .06, .12, 1.1, PUIT); } for (const y of [.62, 2.05]) B(5.7, y, .05, 7.5, y + .09, .17, TUME); B(5.9, .42, 1.3, 7.3, .5, 1.7, PUIT); for (const x of [5.95, 7.2]) B(x, 0, 1.35, x + .08, .42, 1.65, PUIT); K.iste(6.6, 1.5, PI, { h: .5 });
          // boats in the room: the model in a case, a small boat, chests
          B(1.4, 0, 2.6, 3.8, .85, 3.7, PUIT, true); { const g = mast(K, paat(K, PUNA)); g.scale.setScalar(.28); g.position.set(2.6, .86, 3.15); g.rotation.y = H2; K.g.add(g); }
          { const g = paat(K, 0x2a5a7a); g.scale.setScalar(.8); g.position.set(-4.8, .05, 6.6); g.rotation.y = H2; K.g.add(g); K.takista(-7.3, 0, 5.6, -2.3, .9, 7.6); }
          for (const [x, col] of [[2.6, 0x2a5a7a], [4.4, 0x8e3a2c]]) { B(x - .6, 0, 7.4, x + .6, .55, 8, col, true); B(x - .62, .55, 7.38, x + .62, .68, 8.02, TUME); }
          for (const x of [-4, 4]) { B(x - .25, 3.1, 2.4, x + .25, 3.22, 2.9, 0xfff6e0); K.valgus(x, 2.9, 2.6, 0xffeccc, 7, 11); }
          teksti(K, 'SUUR VAIP\niga küla tegi oma tüki', X0 + .06, .34, 2.7, H2, 2.8, .5, { bg: '#f1ead8', fg: '#2a5a7a' });
          teksti(K, 'KANGASTELJED\nkäed puhtaks', 6.6, 2.62, Z0 + .03, 0, 2.6, .6, { bg: '#f1ead8', fg: '#6a1a26' });
          const memm = K.inimene({ x: 8.6, z: 1.4, a: -H2, nimi: 'memm Brita', pose: 'seisab', jutt: ['istu ja koo, aega on', 'rootsi keel, eesti vaip, üks meri', 'hülgerasv lõhnas veel hullemini', 'seda vaipa tehti mitu aastat', 'ära tõmba lõnga, see on minu'], look: { top: 0x2a4a3a, hair: 0xe8e4dc, glasses: 1, age: 77, female: 1 } });
          const giid = K.inimene({ x: -5.6, z: 1, a: -1.2, nimi: 'giid Karin', pose: 'seisab', jutt: ['rannarootslased elasid siin sajandeid', 'sõjaajal läks enamik paatidega Rootsi', 'kirjad vaibal on päris külade mälestus', 'paadimudelit võib vaadata, mitte ujutada'], look: { top: 0x8e3a2c, hair: 0x9a6a3a, age: 41, female: 1 } });
          K.tegu({ id: 'koo', x: 6.6, z: 2.2, r: 1.4, label: 'Koo vaipa', fn() { const g = G(); g.vali('Mis värvi lõng', LOIM.map(([n], i) => ({ label: n, fn: () => { const l = K.o.vaip ||= []; l.push(i); if (l.length > 10) l.shift(); K.o.ridu = (K.o.ridu || 0) + 1; maali(); g.fx('click'); g.say(g.P, K.pick(['klõps, klõps', 'rida on kõver, aga minu', 'sõrmed on sõlmes']), 2.2); if (K.o.ridu == 6) { g.add(150, 'kudusid tüki vaipa'); g.say(memm, 'no näed, poiss koob', 2.6); } } }))); } });
          K.tegu({ id: 'vaata', x: -6.8, z: 2.7, r: 1.6, label: 'Uuri suurt vaipa', fn() { const g = G(), [n, s] = kord(K, 'vaade', ['paadid, majad, päike', 'keegi on kala sisse kudunud v', 'minu koduküla puudub. loogiline']); g.say(g.P, s, 2.6); if (n == 1) g.add(30, 'uurisid rannarootsi vaipa'); if (n == 2) g.say(giid, 'näpud eemale', 2.2); } });
          K.tegu({ id: 'mudel', x: 2.6, z: 1.8, r: 1.3, label: 'Puhu mudeli purjesse', fn() { const g = G(), [n, s] = kord(K, 'mud', ['ei liikunud', 'klaas läks uduseks', 'pea käib ringi']); g.say(g.P, s, 2.2); if (n == 3) g.say(giid, 'see pole tort', 2.2); } });
          K.uks(-1.3, Z0 + .08, 0, { to: null, label: 'Mine õue', w: 1.5 }); K.uks(-1.3, Z1 - .08, PI, { to: null, label: 'Mine tänavale', w: 1.5 });
        }
      }
    }
  });
}
