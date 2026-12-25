// Aura water centre in Tartu: a long pale house with a glass front, a curved roof over the pool hall and the slide tube looping outside; inside the lockers, the pool with a diving tower and a slide, and the saunas. Frame: the middle of the house, +z the front with the door.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, TAU = PI * 2;
  const JOON = [[-14.9, 41.2], [-47, -22.4], [-3.4, -44.4], [9.4, -18.8], [12.3, -20.5], [28.3, 11.1], [25.5, 12.5], [39.7, 41.2]];
  const Pliiats = (K, g = null) => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    return {
      kolm, nel,
      kast(m, x0, y0, z0, x1, y1, z1) { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      toru(m, x, y, z, r0, r1, h, n = 8) { for (let i = 0; i < n; i++) { const a = i / n * TAU, b = (i + 1) / n * TAU, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); if (r1 > .001) kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } },
      lopp() { for (const [m, q] of B) { const ge = new T.BufferGeometry(); ge.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); ge.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); ge.computeVertexNormals(); if (g) g.add(new T.Mesh(ge, m)); else K.mesh(ge, m); } B.clear(); }
    };
  };
  let MT, MP;
  const pildid = K => {
    if (MT) return;
    MT = K.tex(512, 512, g => {
      const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, t = (x, y, w, q, z, c) => { g.fillStyle = c; g.font = `bold ${z}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, x, y, w); };
      F('#fff', 0, 0, 512, 512);
      F('#0f5a8a', 0, 0, 512, 96); t(256, 42, 490, 'AURA', 70, '#f4fbff'); t(256, 80, 400, 'veekeskus', 24, '#8fe0f0'); g.strokeStyle = '#8fe0f0'; g.lineWidth = 6; for (const y of [30, 52]) { g.beginPath(); for (let x = 20; x <= 130; x += 5) g.lineTo(x, y + Math.sin(x / 12) * 7); g.stroke(); g.beginPath(); for (let x = 382; x <= 492; x += 5) g.lineTo(x, y + Math.sin(x / 12) * 7); g.stroke(); }
      F('#3f7890', 0, 100, 256, 156); for (let i = 0; i < 4; i++) { F('rgba(230,250,255,.3)', i * 64 + 10, 104, 18, 148); F('#e8eef0', i * 64, 100, 5, 156); } F('#e8eef0', 0, 100, 256, 6); F('#e8eef0', 0, 170, 256, 5);
      F('#2a3a44', 256, 100, 128, 156); F('#a8d8e8', 264, 108, 52, 148); F('#a8d8e8', 324, 108, 52, 148); F('#e8eef0', 304, 176, 6, 30); F('#e8eef0', 330, 176, 6, 30);
      F('#f4f8fa', 384, 100, 128, 156); t(448, 122, 120, 'KORD', 30, '#0f5a8a'); ['pese enne', 'ära jookse', 'ära pissi vette', 'sa tead küll'].forEach((q, i) => t(448, 154 + i * 26, 118, q, 18, '#24323c'));
      F('#8a5a32', 0, 260, 128, 128); for (let i = 0; i < 8; i++) { F('#6a4222', 0, 260 + i * 16, 128, 2); F('#9c6a40', 0, 263 + i * 16, 128, 3); }
      F('#d8dde0', 128, 260, 128, 128); for (let i = 0; i < 4; i++) { F('#3f8ab0', 132 + i * 32, 264, 26, 58); F('#3f8ab0', 132 + i * 32, 326, 26, 58); F('#fff', 150 + i * 32, 290, 4, 8); F('#fff', 150 + i * 32, 352, 4, 8); }
      F('#1c3040', 256, 260, 256, 60); t(384, 291, 246, 'BASSEINID', 34, '#8fe0f0'); F('#4a2a18', 256, 320, 256, 60); t(384, 351, 246, 'SAUNAD 90°', 32, '#ffc870');
    });
    MT.emissive = new T.Color(0xffffff); MT.emissiveMap = MT.map; MT.emissiveIntensity = .12;
    MP = K.tex(128, 128, g => { g.fillStyle = '#e8ecee'; g.fillRect(0, 0, 128, 128); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.fillStyle = ['#cfe4ec', '#bcdae6', '#d8eaf0'][(i * 2 + j * 3) % 3]; g.fillRect(i * 32 + 1, j * 32 + 1, 30, 30); } });
    MP.map.wrapS = MP.map.wrapT = T.RepeatWrapping;
  };
  const uv = (x, y, w, h) => [[x / 512, 1 - (y + h) / 512], [(x + w) / 512, 1 - (y + h) / 512], [(x + w) / 512, 1 - y / 512], [x / 512, 1 - y / 512]];
  const U = { silt: uv(0, 0, 512, 96), klaas: uv(2, 102, 252, 152), uks: uv(258, 102, 124, 152), kord: uv(386, 102, 124, 152), puit: uv(1, 261, 126, 126), kapid: uv(129, 261, 126, 126), bass: uv(257, 261, 254, 58), saun: uv(257, 321, 254, 58) };
  const sein = (P, m, x0, z0, x1, z1, y0, y1, u) => P.nel(m, [x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0], u);
  const plaadid = (P, a, b, c, d) => { const q = p => [(p[0] + p[2]) / 2, (p[1] + p[2] * .5) / 2]; P.nel(MP, a, b, c, d, [a, b, c, d].map(q)); };
  const kere = (P, lahe) => {
    let A = 0; for (let i = 0; i < JOON.length; i++) { const [x0, z0] = JOON[i], [x1, z1] = JOON[(i + 1) % JOON.length]; A += x0 * z1 - x1 * z0; }
    for (let i = 0; i < JOON.length; i++) { let a = JOON[i], b = JOON[(i + 1) % JOON.length]; if (A > 0) [a, b] = [b, a]; const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (lahe) { const n = Math.max(1, Math.round(L / 8)); for (let k = 0; k < n; k++) { const f = t => [a[0] + (b[0] - a[0]) * t / n, a[1] + (b[1] - a[1]) * t / n], p = f(k), q = f(k + 1); sein(P, 0xd8dee2, ...p, ...q, -3, 1.2); sein(P, (i + k) % 3 ? MT : 0xd8dee2, ...p, ...q, 1.2, 7, (i + k) % 3 ? U.klaas : undefined); sein(P, 0x1f7aa8, ...p, ...q, 7, 7.8); sein(P, 0xe8ecee, ...p, ...q, 7.8, 9); } } else sein(P, 0xd8dee2, ...a, ...b, -3, 9); }
    for (const t of T.ShapeUtils.triangulateShape(JOON.map(p => new T.Vector2(p[0], p[1])), [])) { let [a, b, c] = t.map(i => [JOON[i][0], 9, JOON[i][1]]); if ((b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]) < 0) [b, c] = [c, b]; P.kolm(0x6e767c, a, b, c); }
    const n = lahe ? 12 : 5, p = (i, z) => [-9 + Math.cos(i / n * PI) * -17, 9 + Math.sin(i / n * PI) * 3.4, z];
    for (let i = 0; i < n; i++) { P.nel(0x9fb0ba, p(i, 22), p(i + 1, 22), p(i + 1, -20), p(i, -20)); P.kolm(lahe ? MT : 0x3f7890, [-9, 9, 22], p(i + 1, 22), p(i, 22), lahe ? [U.klaas[0], U.klaas[1], U.klaas[2]] : undefined); P.kolm(0x9fb0ba, [-9, 9, -20], p(i, -20), p(i + 1, -20)); }
  };
  const liutoru = (K, P, pts, r, n, m, seg) => { const c = new T.CatmullRomCurve3(pts.map(p => new T.Vector3(...p))), ring = t => { const o = c.getPointAt(t), d = c.getTangentAt(t), s = new T.Vector3(-d.z, 0, d.x).normalize(), u = new T.Vector3().crossVectors(s, d).normalize(); if (u.y < 0) u.negate(); return Array.from({ length: n + 1 }, (_, i) => { const a = i / n * TAU; return [o.x + s.x * Math.cos(a) * r + u.x * Math.sin(a) * r, o.y + u.y * Math.sin(a) * r, o.z + s.z * Math.cos(a) * r + u.z * Math.sin(a) * r]; }); }; let A = ring(0); for (let k = 1; k <= seg; k++) { const B = ring(k / seg); for (let i = 0; i < n; i++) { P.nel(k % 4 ? m : 0xf4f4f2, A[i], B[i], B[i + 1], A[i + 1]); P.nel(k % 4 ? m : 0xf4f4f2, A[i + 1], B[i + 1], B[i], A[i]); } A = B; } return c; };
  const mine = (K, t, s = 2.4) => K.G.say(K.G.P, t, s), punkt = (K, n, t) => K.G.add(n, t), hiljem = (K, s, f) => K.G.hiljem(s, f), heli = (K, n) => K.G.fx?.(n), puh = (K, x, y, z, n, c, o) => K.G?.puff?.(K.g.localToWorld(new T.Vector3(x, y, z)), n, c, o);
  const rada = K => {
    let q = null; const lopp = () => { const G = K.G, r = q; q = null; if (!r) return; if (G.P.sc === r.sc) { G.P.sc = null; G.P.p.set(...r.valja); G.P.v.set(0, 0, 0); G.P.wasG = true; } r.done?.(); };
    const samm = (r, t) => { const [x, y, z, a] = r.tee(t), c = K.G.koht(K, x, z, a, y); Object.assign(r.sc, { x: c.x, y: c.y, z: c.z, face: c.face }); };
    K.tick(dt => { if (!q) return; if (K.G.P.sc !== q.sc) { q = null; return; } q.t += dt; if (q.t >= q.kestus) return lopp(); samm(q, q.t); });
    K.tegu({ id: 'maha', x: 0, z: 0, sc: 1, on: () => !!q, label: 'Aitab küll', fn: lopp });
    return (kestus, tee, pose, done, veel, cam) => { const G = K.G, P = G.P; if (P.sc) return false; const sc = { pose, eye: 1, cam }, v = veel && G.koht(K, veel[0], veel[2], 0, veel[1]); q = { t: 0, kestus, tee, done, sc, valja: v ? [v.x, v.y, v.z] : [P.p.x, P.p.y, P.p.z] }; samm(q, 0); sc.out = [...q.valja, P.face]; P.sc = sc; return true; };
  };
  const ujukad = (K, c, naine) => m => { const k = K.mat(c), pane = (g, p, y) => { const q = new T.Mesh(g, k); q.position.y = y; p.add(q); return q; }; pane(new T.CylinderGeometry(.245, .248, .24, 10), m.torso, -.03).scale.z = .95; for (const l of [m.legL, m.legR]) pane(new T.CylinderGeometry(.135, .122, .2, 8), l, -.07); if (naine) { pane(new T.CylinderGeometry(.256, .248, .5, 10), m.torso, .26).scale.z = .9; } };
  const paljas = (K, o, c) => K.inimene({ ...o, look: { ...o.look, wear: ujukad(K, c, o.look?.woman) } });
  const tuba = (K, P, x0, z0, x1, z1, h, sm, lm) => {
    for (const [a, b, c, d] of [[x0, z0, x1, z0], [x1, z1, x0, z1], [x0, z1, x0, z0], [x1, z0, x1, z1]]) sm === MP ? plaadid(P, [a, 0, b], [c, 0, d], [c, h, d], [a, h, b]) : sein(P, sm, a, b, c, d, 0, h, sm === MT ? U.puit : undefined);
    P.nel(lm, [x0, h, z0], [x1, h, z0], [x1, h, z1], [x0, h, z1]);
    K.takista(x0 - .4, -3, z0 - .4, x1 + .4, h, z0); K.takista(x0 - .4, -3, z1, x1 + .4, h, z1 + .4); K.takista(x0 - .4, -3, z0, x0, h, z1); K.takista(x1, -3, z0, x1 + .4, h, z1);
  };
  const porand = (P, m, x0, z0, x1, z1, y = 0) => m === MP ? plaadid(P, [x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0]) : P.nel(m, [x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0]);

  Koht({
    id: 'tartu_aura', nimi: 'Aura veekeskus', x: 117941, z: 114169, a: .2967, r: 60, kaugus: 350, etak: [719413], takso: [117968, 114237, 1.89],
    valis(K) {
      pildid(K); const P = Pliiats(K); kere(P, 1);
      for (let i = 0; i < JOON.length; i++) { const [x0, z0] = JOON[i], [x1, z1] = JOON[(i + 1) % JOON.length]; K.kastR((x0 + x1) / 2, (z0 + z1) / 2, Math.atan2(-(z1 - z0), x1 - x0), Math.hypot(x1 - x0, z1 - z0) / 2, .15, -3, 9, null); }
      const maa = (x, z) => World.ground(...K.linna(x, z)) - K.g.position.y, u = maa(29, 42.5);
      sein(P, MT, 27, 41.3, 31, 41.3, u, u + 3.2, U.uks); P.kast(0x1f7aa8, 25.5, u + 3.5, 41, 32.5, u + 3.8, 44); for (const x of [25.8, 32.2]) { P.toru(0xc4ccd2, x, u - .5, 43.7, .1, .1, 4.1, 6); K.ring(x, 43.7, .14, u - 1, u + 4); }
      sein(P, MT, 18, 41.34, 37, 41.34, u + 4, u + 7.6, U.silt); sein(P, MT, 33, 41.36, 35.4, 41.36, u + .6, u + 3.4, U.kord);
      liutoru(K, P, [[-36, 9, 0], [-43, 8.2, -5], [-49, 6.8, -14], [-47, 5.4, -25], [-40, 4, -24], [-43, 2.8, -12], [-38, 1.6, -8], [-33, 1.2, -6]], .9, 8, 0x2aa868, 48);
      for (const [x, z, h] of [[-49, -14, 6], [-47, -25, 4.6], [-43, -12, 2]]) { P.toru(0x8a949b, x, maa(x, z) - .5, z, .2, .2, h - maa(x, z) + .5, 6); K.ring(x, z, .3, -3, h); }
      P.lopp();
      K.uks(29, 41.45, 0, { to: 'kassa', label: 'Mine ujuma', y: maa(29, 43), w: 3 });
      K.inimene({ x: 22, z: 44, y: maa(22, 44), a: .2, nimi: 'märja peaga mees', pose: 'seisab', jutt: ['juuksed külmusid ära', 'liutoru on roheline ja pikk', 'ma käisin ainult saunas, neli tundi', 'rätik jäi sisse, ma ei lähe järele'], look: { top: 0x7a6a4a, age: 52 } });
    },
    kauge(K) { World.ground(117941, 114169); pildid(K); const P = Pliiats(K); kere(P, 0); P.lopp(); },
    sees: {
      kassa: { h: 4, valgus: { taevas: 0xffffff, maa: 0x8a9a9a }, tee(K) {
        pildid(K); const P = Pliiats(K), o = K.o;
        K.pind(19, 29, 36, 40.8, 0); tuba(K, P, 19, 29, 36, 40.8, 4, 0xbfdce6, 0xf0f4f4); porand(P, MP, 19, 29, 36, 40.8);
        sein(P, MT, 31, 40.77, 27, 40.77, 0, 3, U.uks); K.uks(29, 40.8, PI, { to: null, label: 'Mine välja', w: 3 });
        sein(P, MT, 19.03, 36, 19.03, 32, 0, 3, U.uks); sein(P, MT, 19.05, 36.6, 19.05, 31.4, 3.05, 3.9, U.bass); K.uks(19, 34, H2, { to: 'bassein', label: 'Mine basseini', w: 2.4 });
        sein(P, MT, 24, 29.03, 28, 29.03, 0, 3, U.uks); sein(P, MT, 23.5, 29.05, 28.5, 29.05, 3.05, 3.9, U.saun); K.uks(26, 29, 0, { to: 'saun', label: 'Mine sauna', w: 2.4 });
        P.kast(0x1f7aa8, 33, 0, 33, 34, 1.1, 37.5); P.kast(0xf4f4f2, 32.85, 1.1, 32.85, 34.15, 1.2, 37.65); K.takista(33, 0, 33, 34, 1.3, 37.5);
        K.inimene({ x: 35, z: 35, a: -H2, nimi: 'kassatädi', pose: 'seisab', jutt: ['käepael külge, ära hammusta', 'kell on raha, saun on kallim', 'pese enne. päriselt pese', 'rätikut ma ei laena kellelegi'], look: { top: 0x1f7aa8, woman: 1, age: 49 } });
        K.tegu({ id: 'pael', x: 31.8, z: 35, label: () => o.pael ? 'Näita käepaela' : 'Osta käepael, 9 €', fn: () => { if (o.pael) return mine(K, 'piiks. olen sees'); if (!K.G.maksa(9)) return mine(K, 'tasku on tühi, vaatan akvaariumi'); o.pael = 1; heli(K, 'cash'); punkt(K, 60, 'ostsid märja õhtupooliku'); } });
        for (let i = 0; i < 4; i++) sein(P, MT, 35.97, 29.5 + i * 1.4, 35.97, 30.9 + i * 1.4, 0, 2, U.kapid); sein(P, MT, 30, 29.04, 34.6, 29.04, 0, 2, U.kapid);
        K.tegu({ id: 'kapp', x: 32.3, z: 30.2, label: 'Otsi oma kappi', fn: () => { heli(K, 'clank'); const n = o.kapp = (o.kapp || 0) + 1; mine(K, ['number 14 v 41 v', 'see pole minu sokk', 'leidsin kellegi ujumisprillid', 'kapp on lahti, mina ka'][(n - 1) % 4]); if (n == 3) punkt(K, 35, 'leidsid võõrad prillid'); } });
        K.asi('pink', 33, 39.9, PI); K.iste(33, 39.9, PI, { h: .45 });
        sein(P, MT, 19.04, 40, 19.04, 37.6, .8, 3.2, U.kord);
        P.kast(0x9aa4aa, 21, 0, 39.6, 22.4, 2.2, 40.6); sein(P, 0x2a5a6a, 22.2, 39.57, 21.2, 39.57, .9, 2); K.takista(21, 0, 39.6, 22.4, 2.2, 40.8);
        K.tegu({ id: 'foon', x: 21.7, z: 38.7, label: 'Kuivata pead fööniga', fn: () => { heli(K, 'crank'); mine(K, K.pick(['soeng nagu võililleseeme', 'see puhub rohkem kui opeli soojendus', 'kiil pea läigib nüüd'])); punkt(K, 15, 'pea sai kuivaks'); } });
        P.lopp(); K.valgus(27, 3.4, 35, 0xf0fbff, 12, 16);
      } },
      bassein: { h: 10, valgus: { taevas: 0xffffff, maa: 0x6a9aa8 }, tee(K) {
        pildid(K); const P = Pliiats(K), o = K.o, s = rada(K), x0 = -14, x1 = 19, z0 = 2, z1 = 38, bx0 = -6, bx1 = 8, bz0 = 7, bz1 = 31, D = -1.2, V = -.22;
        tuba(K, P, x0, z0, x1, z1, 10, MP, 0x3a5a6a);
        for (let z = 6; z < 36; z += 6) P.kast(0xb88a50, x0, 9.5, z, x1, 9.8, z + .35);
        for (const z of [8, 18, 28]) sein(P, MT, x0 + .03, z + 7, x0 + .03, z, 3, 7.5, U.klaas);
        for (const [a, b, c, d] of [[x0, z0, x1, bz0], [x0, bz1, x1, z1], [x0, bz0, bx0, bz1], [bx1, bz0, x1, bz1]]) { porand(P, MP, a, b, c, d); K.pind(a, b, c, d, 0); }
        K.pind(bx0, bz0, bx1, bz1, (x, z) => z > bz1 - 3.6 ? D * (bz1 - z) / 3.6 : D);
        porand(P, 0x3a96b8, bx0, bz0, bx1, bz1 - 3.6, D); P.nel(0x5ab4d0, [bx0, 0, bz1], [bx1, 0, bz1], [bx1, D, bz1 - 3.6], [bx0, D, bz1 - 3.6]);
        for (const [a, b, c, d] of [[bx0, bz0, bx1, bz0], [bx0, bz1, bx0, bz0], [bx1, bz0, bx1, bz1]]) sein(P, 0x2a86a8, a, b, c, d, D, 0);
        for (const x of [-2.5, 1, 4.5]) { P.kast(0x1c4a6a, x - .12, D + .01, bz0 + 1, x + .12, D + .02, bz1 - 5); for (let z = bz0 + .4; z < bz1 - 4; z += .9) P.kast((z / .9 | 0) % 2 ? 0xd03028 : 0xf4f4f2, x + 1.63, V - .03, z, x + 1.87, V + .08, z + .5); }
        for (const [a, b, c, d] of [[bx0 - .3, bz0 - .3, bx1 + .3, bz0], [bx0 - .3, bz0, bx0, bz1], [bx1, bz0, bx1 + .3, bz1]]) P.kast(0xf4f4f2, a, 0, b, c, .05, d);
        for (const [a, b, c, d] of [[bx0 - .3, bz0 - .3, bx1 + .3, bz0], [bx0 - .3, bz0, bx0, bz1], [bx1, bz0, bx1 + .3, bz1]]) K.takista(a, D, b, c, -.05, d);
        const vesi = K.lahti(K.mesh(new T.PlaneGeometry(bx1 - bx0, bz1 - bz0 - .7, 1, 1).rotateX(-H2), new T.MeshBasicMaterial({ color: 0x40c0e8, transparent: true, opacity: .42, depthWrite: false }), (bx0 + bx1) / 2, V, (bz0 + bz1 - .7) / 2)); K.tick((dt, t) => { vesi.position.y = V + Math.sin(t * 1.4) * .025; });
        const plärts = (x, z, n = 30) => { heli(K, 'splash'); puh(K, x, V, z, n, 0xd8f4ff, { sp: 3, up: 4, s: .12 }); };
        sein(P, MT, x1 - .03, 32, x1 - .03, 36, 0, 3, U.uks); K.uks(19, 34, -H2, { to: 'kassa', label: 'Mine riietusruumi', w: 2.4 });
        for (const x of [-.2, 2.2]) for (const z of [3, 4.6]) { P.toru(0xc4ccd2, x, 0, z, .12, .12, 5, 6); K.ring(x, z, .15, 0, 5); }
        P.kast(0x1f7aa8, -.4, 3, 2.8, 2.4, 3.2, 7.4); P.kast(0xe8582a, -.4, 5, 2.8, 2.4, 5.2, 6.6); for (let y = .35; y < 5; y += .35) P.kast(0x8a949b, -1, y, 3.6, -.4, y + .05, 3.95); for (const z of [3.55, 3.95]) P.kast(0x8a949b, -1.02, 0, z, -.96, 6, z + .05);
        for (const x of [-.4, 2.34]) { P.kast(0xc4ccd2, x, 6, 2.8, x + .06, 6.06, 6.6); for (const z of [2.8, 4.7, 6.5]) P.kast(0xc4ccd2, x, 5.2, z, x + .06, 6, z + .06); }
        const lend = (m, t) => { m.armL.rotation.set(0, 0, 2.7); m.armR.rotation.set(0, 0, -2.7); m.legL.rotation.x = m.legR.rotation.x = 0; };
        const hüpe = (tipp, id, label, nimi, pts) => K.tegu({ id, x: -1.6, z: id == 'torn5' ? 3.8 : 5.6, r: 1, on: () => !K.G.P.sc, label, fn: () => { let lö = 0; const lx = 1; if (!s(6.2, t => { if (t < 2) return [-.95, tipp * t / 2, 3.75, H2]; if (t < 3) { const k = t - 2; return [-.95 + k * (lx + .95), tipp, 3.75 + k * 2.6, 0]; } if (t < 4.4) { const k = (t - 3) / 1.4; return [lx, tipp + (D - tipp) * k * k + Math.sin(k * PI) * 1.2, 6.4 + k * 4.6, 0]; } if (!lö) { lö = 1; plärts(lx, 11, 40); K.G.toast('PLÄRTS'); } return [lx, D + Math.min(0, -.5 * Math.sin((t - 4.4) * PI / 1.8)), 11, 0]; }, lend, () => { punkt(K, pts, nimi); mine(K, K.pick(['vesi läks ninna', 'püksid jäid peaaegu jalga', 'nägin, kuidas elu möödus'])); }, [1, D, 11])) return; mine(K, tipp > 4 ? 'viis meetrit on ülevalt kümme' : 'see pole üldse kõrge', 2.2); } });
        hüpe(3.2, 'torn3', 'Hüppa 3 meetrilt', 'hüppasid kolme meetri pealt', 60); hüpe(5.2, 'torn5', 'Hüppa 5 meetri tornist', 'hüppasid tornist pommi', 150);
        const tee = liutoru(K, P, [[17, 6, 5], [16.5, 5.4, 12], [12, 4.6, 14], [11.5, 3.8, 9], [15.5, 3, 9], [17, 2.4, 17], [13, 1.6, 23], [10, .9, 21], [8.2, .55, 19], [6.4, .2, 18.5]], .62, 8, 0xf0a020, 50);
        for (const [x, z, h] of [[16.5, 12, 4.8], [17, 17, 1.8], [13, 23, 1]]) { P.toru(0x8a949b, x, 0, z, .15, .15, h, 6); K.ring(x, z, .2, 0, h); }
        for (const x of [15.9, 18.1]) for (const z of [3, 5.4]) { P.toru(0xc4ccd2, x, 0, z, .1, .1, 5.3, 6); K.ring(x, z, .12, 0, 5); } P.kast(0x1f7aa8, 15.6, 5.3, 2.6, 18.4, 5.45, 5.6); for (let i = 0; i < 12; i++) P.kast(0x8a949b, 13.2 + i * .2, i * .45, 3.2, 13.5 + i * .2, i * .45 + .07, 4.4); K.takista(13.6, 1, 3.2, 15.6, 6, 4.4);
        const istuv = (m, t) => { K.G.sit?.(m, t, 1); m.armL.rotation.set(0, 0, 2.4 + Math.sin(t * 9) * .2); m.armR.rotation.set(0, 0, -2.4 - Math.sin(t * 8) * .2); };
        K.tegu({ id: 'liutoru', x: 13, z: 5.4, r: 1.2, on: () => !K.G.P.sc, label: 'Lase liutorust', fn: () => { let lö = 0; if (!s(8.5, t => { if (t < 2) return [13 + t * 2, t * 2.75, 3.8, H2]; if (t < 6.8) { const k = Math.min(1, Math.pow((t - 2) / 4.8, 1.35)), p = tee.getPointAt(k), d = tee.getTangentAt(k); return [p.x, p.y - .45, p.z, Math.atan2(d.x, d.z)]; } if (!lö) { lö = 1; plärts(6, 18.5); K.G.toast('JUHUUUU'); } const k = (t - 6.8) / 1.7; return [6 - k * 2.5, D + .1, 18.5, -H2]; }, istuv, () => { punkt(K, 120, 'lasid liutorust alla nagu kartul'); mine(K, 'veel veel veel'); }, [3.5, D, 18.5], [K.G.koht(K, 0, 0, H2, 0).face, .35, 6.5])) return; mine(K, 'käed risti, silmad lahti', 2); } });
        const mx = -10, mz = 27; P.toru(0xf4f4f2, mx, 0, mz, 2.2, 2.2, .55, 16); P.toru(0x60c8e0, mx, .55, mz, 1.85, 1.85, .03, 16); K.ring(mx, mz, 2.2, 0, 1.2); let mu = 0;
        K.tick((dt, t) => { mu -= dt; if (mu < 0) { mu = .5; puh(K, mx + Math.sin(t * 3.7) * 1.2, .65, mz + Math.cos(t * 2.9) * 1.2, 3, 0xffffff, { sp: .4, up: 1, s: .07 }); } });
        K.tegu({ id: 'mulli', x: mx + 2.9, z: mz, r: 1.1, on: () => !K.G.P.sc, label: 'Istu mullivanni', fn: () => { if (!s(9, () => [mx + .9, .25, mz, H2], (m, t) => { K.G.sit?.(m, t, 1); m.armL.rotation.set(-.2, 0, 1.3); m.armR.rotation.set(-.2, 0, -1.3); }, () => { punkt(K, 50, 'ligunesid mullivannis'); mine(K, 'sõrmed on nagu rosinad'); })) return; mine(K, 'oeh, siia ma jäängi', 2.6); hiljem(K, 4, () => mine(K, 'need mullid pole kõik minu')); } });
        paljas(K, { x: mx - .9, z: mz + .2, y: -.35, a: H2, nimi: 'mullivanni onu', pose: 'seisab', jutt: ['olen siin hommikust', 'vanus kolmkümmend, nahk kaheksakümmend', 'mullid on tasuta, hinge eest'], look: { age: 61, belly: 1.3 } }, 0x2a4a8a);
        P.kast(0xd03028, -8.6, 1.5, 17.6, -7.4, 1.62, 18.8); for (const x of [-8.55, -7.55]) for (const z of [17.65, 18.65]) P.kast(0xf4f4f2, x, 0, z, x + .1, 1.5, z + .1); K.takista(-8.6, 0, 17.6, -7.4, 1.8, 18.8);
        paljas(K, { x: -8, z: 18.2, y: 1.6, a: H2, nimi: 'vetelpäästja', pose: 'seisab', jutt: ['ÄRA JOOKSE', 'pomm on keelatud. ilus pomm ka', 'mina ei hüppa järele, just kuivasin', 'sokkidega ei ujuta'], look: { age: 23 } }, 0xd03028);
        const uju = (i, c, o, x, z0u, z1u, v) => { const q = paljas(K, { x, z: z0u, y: V - .2, a: 0, pose: 'magab', ...o }, c); let k = i * 7; K.tick(dt => { k += dt * v; const L = z1u - z0u, u = k % (2 * L), edasi = u < L, z = z0u + (edasi ? u : 2 * L - u); q.g.rotation.y = edasi ? PI : 0; q.g.position.x = x; q.g.position.z = z; const c = K.g.localToWorld(new T.Vector3(x, V, z)); q.p.set(c.x, c.y, c.z); }); return q; };
        uju(0, 0x22262c, { nimi: 'selili ujuja', jutt: ['ma vaatan lakke, ära sega', 'kakssada pikkust, võib-olla kaks'], look: { age: 38 } }, -4.2, 9, 25, .9);
        uju(1, 0xc02a6a, { nimi: 'ujuv proua', jutt: ['soeng ei tohi märjaks saada', 'mine oma rajale, noormees'], look: { woman: 1, age: 67 } }, 2.7, 10, 26, .6);
        const part = new T.Group(); { const r = new T.Mesh(new T.TorusGeometry(.5, .17, 8, 16).rotateX(H2), K.mat(0xffd820)); part.add(r); const pea = new T.Mesh(new T.SphereGeometry(.2, 8, 6), K.mat(0xffd820)); pea.position.set(0, .42, .55); part.add(pea); const nokk = new T.Mesh(new T.BoxGeometry(.16, .07, .2), K.mat(0xf07018)); nokk.position.set(0, .4, .76); part.add(nokk); } part.position.set(6, V, 26); K.g.add(part); K.lahti(part);
        const pm = paljas(K, { x: 6, z: 26, y: D + .05, a: -2.2, nimi: 'pardiga mees', pose: 'seisab', jutt: ['see on part minu tütre oma. vist', 'ma ei oska ujuda, part oskab', 'prääks. see olin mina', 'kui õhk välja läheb, olen läinud'], look: { age: 44, belly: 1.5 } }, 0x2a8a5a);
        K.tick((dt, t) => { part.position.y = V + Math.sin(t * 2) * .05; part.rotation.y = -2.2 + Math.sin(t * .7) * .3; });
        const kõht = paljas(K, { x: -7.2, z: 12, y: 0, a: H2, nimi: 'kõhuhüppaja', pose: 'seisab', jutt: ['kõhtplärtsus pole võrdset', 'kõht on juba punane nagu tomat', 'treenin olümpiaks, aastaks 2090'], look: { age: 35, belly: 1.6 } }, 0x8a2a8a); let kt = 0, plk = 0;
        K.tick(dt => { kt = (kt + dt) % 9; const g = kõht.g; let x = -7.2, y = 0, rz = 0; if (kt > 5 && kt < 6.2) { const k = (kt - 5) / 1.2; x += k * 3.4; y = Math.sin(k * PI) * 1.4 + k * k * V; rz = 0; g.rotation.x = k * H2; plk = 0; } else if (kt >= 6.2 && kt < 7.6) { x += 3.4; y = V - .15; g.rotation.x = H2; if (!plk) { plk = 1; if (Math.hypot(K.G.P.p.x - g.position.x, K.G.P.p.z - g.position.z) < 80) plärts(-3.8, 12, 30); } } else g.rotation.x = 0; g.rotation.order = 'YXZ'; kõht.y = y; g.position.x = x; });
        for (const x of [-12, -9, -6]) { K.asi('pink', x, 36.6, PI); }
        K.iste(-9, 36.6, PI, { h: .45 });
        K.tegu({ id: 'vesi', x: 1, z: 33, r: 1.4, label: 'Proovi vett varbaga', fn: () => { mine(K, K.pick(['külm nagu kassa naeratus', 'soe. liiga soe. kahtlane', 'varvas ütleb ei'])); punkt(K, 10, 'testisid vett teaduslikult'); } });
        K.tegu({ id: 'redel', x: 1, z: 17, r: 9, on: () => !K.G.P.sc && K.G.P.p.y < K.g.position.y - .6, label: 'Roni redelist välja', fn: () => { const c = K.G.koht(K, bx0 - 1, 17, -H2, 0); K.G.P.p.set(c.x, c.y, c.z); K.G.P.v.set(0, 0, 0); K.G.P.wasG = true; heli(K, 'splash'); } });
        for (const z of [16.8, 17.4]) { P.kast(0xc4ccd2, bx0 + .02, D, z, bx0 + .08, .8, z + .06); } for (let y = -1; y < 0; y += .3) P.kast(0xc4ccd2, bx0 + .02, y, 16.8, bx0 + .08, y + .04, 17.46);
        P.lopp(); K.valgus(-6, 8, 12, 0xf0fbff, 16, 26); K.valgus(7, 8, 28, 0xf0fbff, 16, 26); K.valgus(1, 2, 18, 0x40c0ff, 5, 12);
      } },
      saun: { h: 3, valgus: { taevas: 0xffc890, maa: 0x4a2a18 }, tee(K) {
        pildid(K); const P = Pliiats(K), o = K.o, s = rada(K);
        K.pind(19, 15, 34, 29, 0); tuba(K, P, 19, 15, 34, 29, 3.2, MT, 0x6a4222); porand(P, 0x7a8288, 19, 15, 34, 29);
        sein(P, MT, 28, 28.97, 24, 28.97, 0, 2.6, U.uks); K.uks(26, 29, PI, { to: 'kassa', label: 'Mine riietusruumi', w: 2.4 });
        P.kast(0xc89a64, 20, .35, 16.6, 28, .5, 17.4); P.kast(0xb88a54, 20, 0, 17.3, 28, .35, 17.4); P.kast(0xd8aa74, 20, .95, 15.1, 28, 1.1, 16.3); P.kast(0xb88a54, 20, 0, 16.2, 28, .95, 16.3); K.takista(20, 0, 15, 28, 1.1, 17.4);
        for (const x of [21, 22.6, 26.6]) K.iste(x, 17, 0, { h: .5 });
        P.kast(0x2c2c30, 29, 0, 15.3, 30.2, .9, 16.5); for (let i = 0; i < 16; i++) P.toru(i % 2 ? 0x55565c : 0x6a6b70, 29.2 + (i % 4) * .27, .9, 15.5 + (i / 4 | 0) * .26, .15, .06, .13 + (i % 3) * .03, 6); K.takista(28.9, 0, 15.2, 30.3, 1.3, 16.6);
        K.valgus(29.6, 1.3, 16.5, 0xff6a20, 6, 6);
        let kuum = 0;
        K.tegu({ id: 'leil', x: 29.6, z: 17.6, label: 'Viska leili', fn: () => { const n = o.leil = (o.leil || 0) + 1; heli(K, 'splash'); puh(K, 29.6, 1.2, 15.9, 40, 0xf0f0f0, { sp: 1.5, up: 2.5, s: .2 }); kuum++; mine(K, ['tsssss', 'kõrvad põlevad', 'kes veel viskab, see saab', 'AITAB, keegi sulab'][Math.min(3, (n - 1) % 4)]); if (kuum == 3) punkt(K, 80, 'viskasid kolm korda leili'); } });
        paljas(K, { x: 24.6, z: 16.1, y: .68, a: 0, nimi: 'saunaonu', pose: 'istub', jutt: ['uks kinni, soe läheb välja', 'see on alles eelsoojendus', 'naine arvab, et olen trennis', 'viska veel, ma veel tunnen jalgu'], look: { age: 66, belly: 1.4 } }, 0x2a3a5a);
        P.kast(0x6a4222, 31, 0, 19, 33.6, .7, 23); P.kast(0x70b8c8, 31.2, .7, 19.2, 33.4, .72, 22.8); K.takista(31, 0, 19, 33.6, 1.1, 23);
        K.tegu({ id: 'jaapan', x: 30.2, z: 21, label: 'Mine jaapani vanni', on: () => !K.G.P.sc, fn: () => { if (!s(8, () => [32.2, .3, 21, -H2], (m, t) => { K.G.sit?.(m, t, 1); m.armL.rotation.set(-.3, 0, 1.2); m.armR.rotation.set(-.3, 0, -1.2); }, () => { punkt(K, 60, 'keetsid ennast 40 kraadi juures'); mine(K, 'olen nüüd supikana'); })) return; mine(K, 'kuum kuum kuum... hea', 2.6); } });
        P.toru(0x8a5a32, 21, 0, 23.5, .8, .8, 1.15, 12); P.toru(0x5a9ac8, 21, 1.15, 23.5, .68, .68, .03, 12); for (const y of [.2, .85]) P.toru(0x3a3632, 21, y, 23.5, .83, .83, .1, 12); K.ring(21, 23.5, .85, 0, 1.7);
        K.tegu({ id: 'tynn', x: 22.4, z: 23.5, label: 'Hüppa jäätünni', on: () => !K.G.P.sc, fn: () => { if (!s(3.2, t => [21, t < .6 ? 1.2 * t / .6 : t < 1 ? 1.2 - (t - .6) * 4.5 : -.55, 23.5, H2], (m) => { m.armL.rotation.set(0, 0, 2.6); m.armR.rotation.set(0, 0, -2.6); }, () => { punkt(K, 70, 'käisid jäävees'); mine(K, 'ma ei tunne enam midagi'); })) return; hiljem(K, .9, () => { heli(K, 'splash'); K.G.toast('AAAAA KÜLM'); }); } });
        K.tegu({ id: 'viht', x: 27.8, z: 18.6, label: 'Vihtle kaasa', fn: () => { heli(K, 'hit'); mine(K, K.pick(['laks vastu selga, laks vastu seina', 'kaseleht on nüüd kõrvas', 'see on teraapia, ma luban'])); punkt(K, 20, 'vihtlesid ennast roosaks'); } });
        K.asi('pink', 21, 27.6, PI);
        sein(P, MT, 33.97, 25, 33.97, 28, 1, 2.4, U.saun);
        P.lopp(); K.valgus(24, 2.6, 20, 0xffc070, 8, 12); K.valgus(27, 2.6, 26, 0xffd8a0, 6, 9);
      } }
    }, tapp: []
  });
}
