// Rapla station: the red brick house of 1900 with yellow window surrounds and the lattice canopy, two platforms, the orange and white train, the water tower. Frame: the middle of the house, +z the tracks, -z the street, +x north-north-west.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, FNT = '"Lilita One","Arial Black",sans-serif';
  const A = { jaam: [0, 0, 256, 56], uks: [256, 0, 256, 56], kell: [0, 64, 128, 128], vore: [128, 64, 128, 128], tabel: [256, 64, 256, 160], siht: [0, 192, 256, 48], kassa: [0, 248, 256, 48], plakat: [0, 304, 160, 208] };
  function pildid(K) {
    const tuhm = m => { m.emissive?.setHex(0); m.emissiveMap = null; m.needsUpdate = true; return m; };
    const tellis = tuhm(K.tex(256, 256, g => { let s = 5; const r = () => (s = s * 16807 % 2147483647) / 2147483647; g.fillStyle = '#b79a86'; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 24; j++) for (let i = -1; i < 8; i++) { const v = r() * 34 | 0; g.fillStyle = `rgb(${126 + v},${46 + v / 2 | 0},${40 + v / 3 | 0})`; g.fillRect(i * 32 + j % 2 * 16 + 1, j * 256 / 24 + 1, 30, 256 / 24 - 1.6); } }));
    tellis.map.wrapS = tellis.map.wrapT = T.RepeatWrapping;
    const atlas = tuhm(K.tex(512, 512, g => {
      const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, S = (t, x, y, px, c, max = 250, f = FNT) => { g.fillStyle = c; g.font = `${px}px ${f}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, x, y, max); }, joon = (c, w, x0, y0, x1, y1) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); };
      g.clearRect(0, 0, 512, 512); F('#f4f2ea', 0, 0, 256, 56); S('RAPLA', 128, 30, 44, '#17181a');
      F('#161616', 256, 0, 256, 56); S('RAPLA JAAM', 384, 21, 30, '#f4b92a'); S('RAILWAY STATION', 384, 45, 15, '#f4b92a');
      g.fillStyle = '#2a2a2e'; g.beginPath(); g.arc(64, 128, 63, 0, 7); g.fill(); g.fillStyle = '#f6f4ee'; g.beginPath(); g.arc(64, 128, 55, 0, 7); g.fill(); for (let i = 0; i < 12; i++) { const a = i * PI / 6; joon('#17181a', 4, 64 + Math.sin(a) * 44, 128 - Math.cos(a) * 44, 64 + Math.sin(a) * 52, 128 - Math.cos(a) * 52); } joon('#17181a', 7, 64, 128, 37, 112); joon('#17181a', 5, 64, 128, 90, 92);
      g.save(); g.beginPath(); g.rect(128, 64, 128, 128); g.clip(); for (let x = -128; x <= 128; x += 42.667) { joon('#e3bd4c', 11, 128 + x, 64, 256 + x, 192); joon('#e3bd4c', 11, 256 + x, 64, 128 + x, 192); } g.restore(); F('#e3bd4c', 128, 64, 128, 16); F('#e3bd4c', 128, 176, 128, 16);
      F('#0b1018', 256, 64, 256, 160); S('VÄLJUMINE', 384, 82, 22, '#ffd23a'); [['07:12 TALLINN', 'õigel ajal'], ['08:40 VILJANDI', 'peaaegu'], ['12:05 TALLINN', 'juht sööb'], ['23:59 KOJU', 'unusta ära']].forEach(([a, b], i) => { g.textAlign = 'left'; g.font = 'bold 15px monospace'; g.fillStyle = '#fff'; g.fillText(a, 264, 112 + i * 30); g.fillStyle = '#8fe08a'; g.fillText(b, 414, 112 + i * 30, 92); });
      F('#0b0d12', 0, 192, 256, 48); S('TALLINN', 128, 218, 34, '#ffd23a');
      F('#f4f2ea', 0, 248, 256, 48); S('KASSA SULETUD', 128, 273, 28, '#a22a20');
      F('#2f4a36', 0, 304, 160, 208); F('#f4f2ea', 8, 312, 144, 192); S('SÕIDA RONGIGA', 80, 336, 18, '#2f4a36', 136); S('jalad puhkavad', 80, 360, 16, '#33261b', 136); F('#e8661a', 22, 396, 116, 46); F('#22262c', 32, 404, 96, 16); g.fillStyle = '#22262c'; for (const x of [46, 114]) { g.beginPath(); g.arc(x, 446, 10, 0, 7); g.fill(); } S('pilet on odavam', 80, 478, 15, '#33261b', 136); S('kui trahv', 80, 496, 15, '#33261b', 136);
    }));
    atlas.alphaTest = .5; atlas.needsUpdate = true;
    return { tellis, atlas };
  }
  // flat quads, corners counter-clockwise seen from the front
  const tyk = (list, uvs) => { const p = [], u = []; list.forEach((q, i) => { const w = uvs?.[i] || [[0, 0], [1, 0], [1, 1], [0, 1]]; for (const k of q.length == 3 ? [0, 1, 2] : [0, 1, 2, 0, 2, 3]) { p.push(...q[k]); u.push(...w[k]); } }); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); g.computeVertexNormals(); return g; };
  const auv = n => { const [x, y, w, h] = A[n], a = x / 512, b = (x + w) / 512, c = 1 - (y + h) / 512, d = 1 - y / 512; return [[a, c], [b, c], [b, d], [a, d]]; };
  // an upright picture: centre at x, y, z, turned by a (0 = front to +z)
  const pilt = (K, m, n, x, y, z, w, h, a = 0) => { const k = K.mesh(tyk([[[-w / 2, -h / 2, 0], [w / 2, -h / 2, 0], [w / 2, h / 2, 0], [-w / 2, h / 2, 0]]], [auv(n)]), m, x, y, z); k.rotation.y = a; return k; };
  // a brick wall from (x0, z0) to (x1, z1), its front to the right of the way walked
  const mur = (K, m, x0, z0, x1, z1, y0, y1) => { const l = Math.hypot(x1 - x0, z1 - z0); K.mesh(tyk([[[x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0]]], [[[0, y0 / 2], [l / 2, y0 / 2], [l / 2, y1 / 2], [0, y1 / 2]]]), m, 0, 0, 0); };

  // ---------- the train: a cross section pulled along x, a round nose at both ends. Own colours, no logo
  const PROF = [[1.2, .45], [1.44, .75], [1.45, 1.35], [1.45, 1.75], [1.45, 2.7], [1.4, 3.05], [1.15, 3.5], [.7, 3.75], [0, 3.8]];
  function rong(K, P, atlas, L) {
    const C = [0x26282b, 0xee6b16, 0xf2f1ec, 0x1c252e, 0xf2f1ec, 0xf2f1ec, 0x8b9096, 0x8b9096], S = {}, lisa = (c, q) => (S[c] ||= []).push(q);
    const sek = (x, kz, ky) => PROF.map(([z, y]) => [x, y < 1.4 ? y : 1.4 + (y - 1.4) * ky, z * kz]), peegel = p => [p[0], p[1], -p[2]];
    const riba = (a, b) => { for (let i = 0; i < 8; i++) { lisa(C[i], [a[i], b[i], b[i + 1], a[i + 1]]); lisa(C[i], [peegel(b[i]), peegel(a[i]), peegel(a[i + 1]), peegel(b[i + 1])]); } lisa(0x26282b, [peegel(a[0]), peegel(b[0]), b[0], a[0]]); };
    const x0 = -L / 2 + 2.4, x1 = L / 2 - 2.4; riba(sek(x0, 1, 1), sek(x1, 1, 1));
    const NINA = [[0, 1, 1], [.9, .94, .92], [1.7, .8, .68], [2.3, .55, .32]];
    for (const s of [-1, 1]) {
      const x = s > 0 ? x1 : x0; for (let i = 0; i < 3; i++) { const [d0, z0, y0] = NINA[i], [d1, z1, y1] = NINA[i + 1], a = sek(x + s * d0, z0, y0), b = sek(x + s * d1, z1, y1); s > 0 ? riba(a, b) : riba(b, a); }
      const e = sek(x + s * 2.3, .55, .32); for (let i = 0; i < 8; i++) { const q = [peegel(e[i]), e[i], e[i + 1], peegel(e[i + 1])]; lisa(i == 2 ? 0x1c252e : 0xee6b16, s > 0 ? [q[1], q[0], q[3], q[2]] : q); }
    }
    for (const c in S) P.add(new T.Mesh(tyk(S[c]), K.mat(+c)));
    const kast = (x, y, z, w, h, d, c) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), typeof c == 'number' ? K.mat(c) : c); m.position.set(x, y, z); P.add(m); return m; };
    for (let x = x0 + .5; x < x1; x += 2.1) for (const s of [-1, 1]) kast(x, 2.22, s * 1.455, .22, .97, .02, 0xf2f1ec); // window posts
    for (const x of [-L / 6 - .2, L / 6 + .2]) { kast(x, 2.1, 0, .5, 2.9, 2.96, 0x2b2e32); } // gangways between the cars
    for (const x of [-L / 3, 8 - 19, L / 3]) for (const s of [-1, 1]) { kast(x, 1.85, s * 1.47, 1.5, 2.25, .03, 0xee6b16); for (const d of [-.34, .34]) kast(x + d, 2.2, s * 1.49, .5, 1.2, .02, 0x1c252e); }
    for (const x of [-L / 2 + 3, -L / 6 - 3, -L / 6 + 3, L / 6 - 3, L / 6 + 3, L / 2 - 3]) { kast(x, .45, 0, 3, .4, 2.2, 0x1b1c1e); for (const d of [-.9, .9]) for (const s of [-.78, .78]) { const w = new T.Mesh(new T.CylinderGeometry(.42, .42, .14, 10), K.mat(0x3b3d40)); w.rotation.x = H2; w.position.set(x + d, .45, s); P.add(w); } }
    for (const s of [-1, 1]) { const x = s * (L / 2 - .05); for (const z of [-.55, .55]) kast(x - s * .02, 1.15, z, .1, .14, .26, K.mat(0xfff4c8, { emissive: 0xfff4c8 })); const k = new T.Mesh(tyk([[[-.7, -.16, 0], [.7, -.16, 0], [.7, .16, 0], [-.7, .16, 0]]], [auv('siht')]), atlas); k.position.set(x - s * .42, 2.32, 0); k.rotation.y = s * H2; P.add(k); }
  }
  const TRONG = { x: 19, z: 21.45, a: .0163, L: 54, uks: 8 }; // the open door is at x 8

  // ---------- talk
  const R = {
    saatja: { nimi: 'vagunisaatja', look: { age: 47, woman: true, hair: 0x5a2a18, top: 0xe06a1c, skin: 0xe4b08c }, jutt: ['pilet v', 'uks sulgub, käed ära', 'rong läheb siis kui läheb', 'mina ei pidurda, mina ainult vaatan', 'eelmine seltskond laulis, palun ärge', 'Kohila on peatus, mitte nali'] },
    kassa: { nimi: 'Õie', look: { age: 68, woman: true, hair: 0xd8d0c4, top: 0x4a5a6a, skin: 0xecc4a4 }, jutt: ['kassa on kinni juba ammu', 'ma istun siin harjumusest', 'pilet osta rongist', 'ma müüsin pileteid ka jänesele', 'soe tuba, mis sa veel tahad'] },
    ants: { nimi: 'Ants', look: { age: 61, hair: 0x8a8278, beard: true, top: 0x3a4a30, skin: 0xd9a27c }, jutt: ['ma ootan seitsmest', 'mitte tänast seitsmest', 'Tallinnas on liiga palju inimesi, mõlemad ebameeldivad', 'kurgid on kotis, ära istu', 'veetorn oli enne mind, jääb ka pärast'] },
    liis: { nimi: 'Liis', look: { age: 22, woman: true, hair: 0xd8b060, top: 0x7a2a6a, skin: 0xf0c8a8 }, jutt: ['mul on eksam ja pohmakas', 'rongis on wifi, väidetavalt', 'ära vaata mind, ma magan püsti', 'ema arvab, et ma olen Tartus'] },
    jaanus: { nimi: 'Jaanus', look: { age: 52, hair: 0x4a4038, top: 0x6a3a2a, skin: 0xe2ae8a }, jutt: ['ma saadan naist ära, juba kolmandat rongi', 'soojem kui kodus', 'kaktus on minust vanem', 'vaata kella, mitte mind'] },
    peeter: { nimi: 'Peeter', look: { age: 36, hair: 0x2a1c14, top: 0x2b2f3a, skin: 0xeab898 }, jutt: ['käin Tallinnas tööl, iga päev, ära küsi', 'magan Raplast Ülemisteni', 'üks kord magasin Balti jaamast tagasi Raplasse', 'mu võileib lõhnab, ma tean'] }
  };

  Koht({
    id: 'rapla_jaam', nimi: 'Rapla jaam', x: 5854.2, z: 48318.95, a: 2.128, r: 115, kaugus: 500, etak: [132164, 7029557], jata: false, takso: [5839.8, 48327.9, 2.128], tapp: [],
    kauge(K) { K.mesh(new T.CylinderGeometry(3, 3.3, 13, 8), K.mat(0xb9b3a4), 106, 6.5, 7.7); K.mesh(new T.ConeGeometry(3.9, 2, 8), K.mat(0x4a3a30), 106, 14, 7.7); },
    valis(K) {
      const c = K.mat, G = () => K.G, B = (x0, y0, z0, x1, y1, z1, m, s = false) => K.box(x0, y0, z0, x1, y1, z1, typeof m == 'number' ? c(m) : m, s), { tellis, atlas } = pildid(K);
      const KOLL = 0xe0c27a, VALGE = 0xf2f0e8, KLAAS = 0x35485a, KATUS = [0x3b3d43, 0x47494f], PUNA = 0x8e3226, TUME = 0x2b2320;
      // the house
      K.takista(-12.5, -.5, -6.5, 12.5, 3.8, 6.7); K.takista(12.5, -.5, -6.8, 15, 3, -.2); K.takista(-2.5, -.5, -9, 1.8, 3.8, -6.5);
      mur(K, tellis, -12.5, 6.7, 12.5, 6.7, -.3, 3.7); mur(K, tellis, 12.5, -6.5, -12.5, -6.5, -.3, 3.7); mur(K, tellis, -12.5, -6.5, -12.5, 6.7, -.3, 3.7); mur(K, tellis, 12.5, 6.7, 12.5, -6.5, -.3, 3.7);
      mur(K, tellis, 15, -.2, 15, -6.8, -.3, 2.9); mur(K, tellis, 15, -6.8, 12.5, -6.8, -.3, 2.9); mur(K, tellis, 12.5, -.2, 15, -.2, -.3, 2.9);
      mur(K, tellis, 1.8, -9, -2.5, -9, -.3, 3.7); mur(K, tellis, -2.5, -9, -2.5, -6.5, -.3, 3.7); mur(K, tellis, 1.8, -6.5, 1.8, -9, -.3, 3.7);
      // the yellow band above the plinth
      B(-12.55, .7, 6.7, 12.55, .82, 6.74, KOLL); B(1.8, .7, -6.54, 12.55, .82, -6.5, KOLL); B(-12.55, .7, -6.54, -2.5, .82, -6.5, KOLL); for (const s of [-1, 1]) B(s * 12.5 - .04, .7, -6.54, s * 12.5 + .04, .82, 6.74, KOLL); B(-2.55, .7, -9.04, 1.85, .82, -9, KOLL);
      const aken = (x, z, s) => { const d = (a, b) => [z + s * a, z + s * b].sort((p, q) => p - q), k = (x0, y0, x1, y1, a, b, m) => { const [p, q] = d(a, b); B(x0, y0, p, x1, y1, q, m); };
        k(x - .75, .92, x + .75, 3.05, 0, .04, KOLL); k(x - .62, 3.05, x + .62, 3.2, 0, .045, KOLL); for (let y = 1; y < 3; y += .36) for (const e of [-.86, .75]) k(x + e, y, x + e + .11, y + .18, 0, .042, KOLL);
        k(x - .58, 1.04, x + .58, 2.96, .04, .07, VALGE); k(x - .5, 1.12, x + .5, 2.88, .07, .08, KLAAS); k(x - .035, 1.12, x + .035, 2.88, .08, .095, VALGE); k(x - .5, 2.34, x + .5, 2.42, .08, .095, VALGE); k(x - .66, .94, x + .66, 1.04, .04, .14, VALGE); };
      for (const x of [3.3, 5.6, 7.9, 10.4, -4.4, -6.9, -9.9]) aken(x, -6.5, -1); for (const x of [-10.6, -8, -5.4, -2.9, 2.4, 5, 7.6, 10.2]) aken(x, 6.7, 1);
      const uks = (x, z, s) => { const k = (x0, y0, x1, y1, a, b, m) => B(x0, y0, Math.min(z + s * a, z + s * b), x1, y1, Math.max(z + s * a, z + s * b), m); k(x - 1.05, 0, x + 1.05, 3.1, 0, .04, KOLL); k(x - .85, 0, x + .85, 2.9, .04, .06, VALGE); k(x - .72, .7, x - .06, 2.2, .06, .075, KLAAS); k(x + .06, .7, x + .72, 2.2, .06, .075, KLAAS); k(x - .72, 2.35, x + .72, 2.8, .06, .075, KLAAS); k(x - .12, 1.05, x - .07, 1.4, .075, .11, 0x60646a); };
      uks(-.35, -9, -1); uks(-.35, 6.7, 1);
      pilt(K, atlas, 'uks', -.35, 3.4, -9.06, 2.1, .46, PI); for (const x of [-2.2, 1.5]) B(x - .1, 0, -9.05, x + .1, 3.6, -9, KOLL);
      // the gable of the porch and its little roof
      K.mesh(tyk([[[1.8, 3.7, -9], [-2.5, 3.7, -9], [-.35, 5, -9]]], [[[0, 1.85], [2.15, 1.85], [1.07, 2.5]]]), tellis);
      for (const s of [-1, 1]) { const x = -.35 + s * 2.6, q = [[x, 3.5, -9.45], [-.35, 5.12, -9.45], [-.35, 5.12, -5.2], [x, 3.5, -5.2]]; K.mesh(tyk([s > 0 ? q : [q[1], q[0], q[3], q[2]]]), c(KATUS[0])); const r = [[x, 3.36, -9.45], [-.35, 4.98, -9.45], [-.35, 5.12, -9.45], [x, 3.5, -9.45]]; K.mesh(tyk([s > 0 ? r : [r[1], r[0], r[3], r[2]]]), c(PUNA)); }
      // the main roof, hipped, in rows
      const E = [[-13.2, 3.65, 7.3], [13.2, 3.65, 7.3], [13.2, 3.65, -7.1], [-13.2, 3.65, -7.1]], Hj = [[-10.6, 6.3, .1], [10.6, 6.3, .1]], v = (a, b, t) => a.map((q, i) => q + (b[i] - q) * t), kylg = (a, b, d, e) => { for (let i = 0; i < 7; i++) { const p = i / 7, q = (i + 1) / 7; K.mesh(tyk([[v(a, e, p), v(b, d, p), v(b, d, q), v(a, e, q)]]), c(KATUS[i % 2])); } };
      kylg(E[0], E[1], Hj[1], Hj[0]); kylg(E[2], E[3], Hj[0], Hj[1]); kylg(E[1], E[2], Hj[1], Hj[1]); kylg(E[3], E[0], Hj[0], Hj[0]);
      for (let i = 0; i < 4; i++) { const a = E[i], b = E[(i + 1) % 4]; K.mesh(tyk([[[a[0], 3.45, a[2]], [b[0], 3.45, b[2]], b, a]].map(q => [q[1], q[0], q[3], q[2]])), c(TUME)); K.mesh(tyk([[[a[0], 3.45, a[2]], [b[0], 3.45, b[2]], b, a]]), c(TUME)); }
      B(6, 5, -1.6, 7, 7.2, -.6, 0x2d2e32); B(5.9, 7.2, -1.7, 7.1, 7.35, -.5, TUME);
      K.mesh(tyk([[[15.4, 2.85, 0], [15.4, 2.85, -7.3], [12.4, 3.6, -7.3], [12.4, 3.6, 0]]]), c(KATUS[0]));
      // the canopy to the tracks: red posts, the yellow lattice, the clock
      K.mesh(tyk([[[-14, 3.3, 10.5], [15.5, 3.3, 10.5], [15.5, 3.75, 6.7], [-14, 3.75, 6.7]]]), c(KATUS[0])); K.mesh(tyk([[[15.5, 3.22, 10.5], [-14, 3.22, 10.5], [-14, 3.62, 6.7], [15.5, 3.62, 6.7]]]), c(0x6a4a30)); B(-14, 3.2, 10.4, 15.5, 3.34, 10.52, TUME);
      for (let x = -14; x < 15; x += 1.18) K.mesh(tyk([[[x, 2.4, 10.3], [x + 1.18, 2.4, 10.3], [x + 1.18, 3.2, 10.3], [x, 3.2, 10.3]]], [auv('vore')]), atlas);
      for (let x = -14; x < 15; x += 1.18) K.mesh(tyk([[[x + 1.18, 2.4, 10.29], [x, 2.4, 10.29], [x, 3.2, 10.29], [x + 1.18, 3.2, 10.29]]], [auv('vore')]), atlas);
      for (const x of [-13.6, -9, -4.4, 3.8, 9, 15]) { B(x - .13, 0, 10.17, x + .13, 3.25, 10.43, PUNA); K.takista(x - .13, 0, 10.17, x + .13, 3, 10.43); for (const s of [-1, 1]) { const k = K.mesh(new T.BoxGeometry(.11, 1.15, .11), c(PUNA), x + s * .42, 2.05, 10.3); k.rotation.z = -s * PI / 4; } }
      K.mesh(new T.CylinderGeometry(.46, .46, .18, 14), c(0x2a2a2e), -2.6, 2.95, 10.5).rotation.x = H2; pilt(K, atlas, 'kell', -2.6, 2.95, 10.6, .92, .92); pilt(K, atlas, 'jaam', -2.6, 2.25, 10.48, 1.9, .42);
      pilt(K, atlas, 'jaam', 12.6, 1.9, -.19, 1.6, .35);
      // benches and a bin by the walls
      const pink = (x, z, a, y = 0) => { const cs = Math.cos(a), sn = Math.sin(a), p = (dx, h, dz, w, hh, d, col) => { const k = K.mesh(new T.BoxGeometry(w, hh, d), c(col), x + dx * cs + dz * sn, y + h, z - dx * sn + dz * cs); k.rotation.y = a; }; p(0, .43, 0, 1.8, .07, .46, 0x2f5a8a); p(0, .78, -.22, 1.8, .34, .06, 0x2f5a8a); for (const e of [-.75, .75]) p(e, .2, 0, .08, .4, .4, 0x3a3d42); K.iste(x, z, a, { h: .46, y }); };
      pink(6.8, -7.2, PI); pink(9.2, -7.2, PI); pink(-7, 7.35, 0); pink(6.3, 7.35, 0);
      B(4.3, 0, -7.3, 4.75, .9, -6.85, 0x2e6a3a, true);
      // platforms
      const perroon = (x0, x1, z0, z1, h) => { B(x0, -.5, z0, x1, h, z1, 0x8d8a84, true); for (const [a, b, col] of [[z0, z0 + .14, 0xe8e6e0], [z1 - .14, z1, 0xe8e6e0], [z0 + .55, z0 + .68, 0xe6c22e], [z1 - .68, z1 - .55, 0xe6c22e]]) B(x0, h, a, x1, h + .012, b, col); };
      perroon(-30, 62, 13.8, 19.5, .4); perroon(-30, 56, 27.3, 31.3, .4);
      for (let z = 19.6; z < 27.2; z += .42) B(-22, 0, z, -19.4, .09, z + .36, 0x6a5236);
      for (let x = -20; x <= 44; x += 16) { B(x - .06, .4, 29.25, x + .06, 5, 29.35, 0x9aa0a6, true); B(x - .5, 5, 29.15, x + .5, 5.14, 29.45, 0xd8dce0); }
      // the glass shelter, the sign, the timetable, the ticket machine
      B(27, 2.75, 14, 33, 2.9, 16.2, 0x3a3d42); for (const x of [27.05, 30, 32.95]) B(x - .05, .4, 14.1, x + .05, 2.75, 14.2, 0x9aa0a6); K.takista(27, .4, 14.05, 33, 2.4, 14.2);
      B(27.1, .9, 14.12, 32.9, 2.5, 14.16, c(0x9fc4d8, { transparent: true, opacity: .35 })); pink(29, 14.6, 0, .4); pink(31.3, 14.6, 0, .4);
      for (const [x, z] of [[18, 15], [44, 15]]) { for (const e of [-1.05, 1.05]) B(x + e - .05, .4, z - .05, x + e + .05, 2.6, z + .05, 0x9aa0a6, true); B(x - 1.2, 2.05, z - .06, x + 1.2, 2.65, z + .06, 0x1f3550); pilt(K, atlas, 'jaam', x, 2.35, z + .07, 2.2, .48); pilt(K, atlas, 'jaam', x, 2.35, z - .07, 2.2, .48, PI); }
      for (const x of [2, 2.8]) B(x - .04, .4, 14.45, x + .04, 1.3, 14.55, 0x3a3d42); B(1.6, 1.2, 14.35, 3.2, 2.35, 14.55, 0x22262c); pilt(K, atlas, 'tabel', 2.4, 1.78, 14.57, 1.5, .94); K.takista(1.6, .4, 14.35, 3.2, 2.3, 14.55);
      B(12, .4, 14.2, 12.8, 2.1, 14.8, 0xee6b16, true); B(12.15, 1.35, 14.8, 12.65, 1.75, 14.82, KLAAS); B(12.2, 1, 14.8, 12.6, 1.15, 14.83, 0x22262c);
      B(-27, .4, 15.2, -25.4, .9, 16.4, 0x7a6a4a, true); B(-26.8, .9, 15.4, -25.6, 1.2, 16.2, 0x8a3a2a);
      // the train
      const rg = new T.Group(); rg.position.set(TRONG.x, 0, TRONG.z); rg.rotation.y = TRONG.a; K.g.add(rg); rong(K, rg, atlas, TRONG.L);
      K.takista(-7.9, -.5, 20.6, 45.9, 3.8, 22.5);
      B(7.25, .5, 19.93, 8.75, 2.95, 19.99, 0x14171b); B(7.4, .5, 19.9, 8.6, .58, 20.02, 0x9aa0a6); for (const s of [-1, 1]) B(8 + s * .75 - .1, .55, 19.86, 8 + s * .75 + .1, 2.9, 19.94, 0xee6b16); B(7.25, 2.95, 19.86, 8.75, 3.1, 19.96, 0xee6b16);
      K.uks(8, 19.75, PI, { to: 'vagun', label: 'Astu rongi', y: .4, w: 1.2 });
      K.uks(-.35, -9.05, PI, { to: 'saal', label: 'Mine ootesaali', w: 1.6 }); K.uks(-.35, 6.75, 0, { to: 'saal', label: 'Mine ootesaali', w: 1.6 });
      // the water tower
      const TX = 106, TZ = 7.7, sil = (r0, r1, y0, y1, col) => { K.mesh(new T.CylinderGeometry(r1, r0, y1 - y0, 8), c(col), TX, (y0 + y1) / 2, TZ); };
      sil(3.3, 3.1, -.5, 1, 0x8a867c); sil(3, 2.85, 1, 7.6, 0xd8d4c8); sil(3.05, 3.05, 7.6, 8, PUNA); sil(3.35, 3.35, 8, 12.2, 0x8c8272); sil(3.45, 3.45, 9.1, 9.3, PUNA); sil(3.5, 3.5, 12.2, 12.5, PUNA); sil(4, .5, 12.5, 14.4, 0x4a3a30); sil(.18, .1, 14.3, 15.6, 0x2a2a2e); K.ring(TX, TZ, 3.2, -.5, 12);
      for (let i = 0; i < 8; i++) { const a = i * PI / 4 + PI / 8, ex = Math.sin(a), ez = Math.cos(a), kil = (r, y, w, h, col) => { const k = K.mesh(new T.BoxGeometry(w, h, .08), c(col), TX + ex * r, y, TZ + ez * r); k.rotation.y = a; }; if (i % 2 == 0) { kil(3.12, 10.5, 1, 1.5, PUNA); kil(3.15, 10.45, .7, 1.2, TUME); kil(2.75, 4.5, .9, 1.4, PUNA); kil(2.78, 4.45, .65, 1.1, TUME); } }
      for (let i = 0; i < 8; i++) { const a = i * PI / 4; for (let y = 1.2; y < 7.4; y += .7) K.mesh(new T.BoxGeometry(.3, .35, .3), c(PUNA), TX + Math.sin(a) * (3 - (y - 1) * .022), y, TZ + Math.cos(a) * (3 - (y - 1) * .022)).rotation.y = a; }
      K.tegu({ id: 'torn', x: TX - 3.7, z: TZ, r: 1.6, label: 'Koputa veetornile', fn() { const g = G(), s = K.o; s.torn = (s.torn || 0) + 1; g.fx('clank'); g.say(g.P, K.pick(['tühi, nagu minu rahakott', 'keegi koputas vastu', 'vett pole, ainult tuvid', 'sada aastat janu']), 2.6); if (s.torn == 1) g.add(30, 'kontrollisid Rapla veevarustust'); } });
      // people and things to do
      const saatja = K.inimene({ x: 6, z: 18.4, y: .4, a: PI, pose: 'seisab', ...R.saatja }); K.inimene({ x: 29, z: 14.65, y: .4, a: 0, pose: 'istub', ...R.ants }); K.inimene({ x: 36, z: 17.6, y: .4, a: -.4, pose: 'seisab', ...R.liis });
      K.tegu({ id: 'saatja', x: 6, z: 17.5, y: .4, r: 1.6, label: 'Küsi millal läheb', fn() { G().say(saatja, K.pick(['kohe, ütlesin juba tund aega tagasi', 'kui juht kohvi ära joob', 'siis kui sina sees oled', 'graafiku järgi eile']), 2.8); } });
      K.tegu({ id: 'automaat', x: 12.4, z: 15.6, y: .4, r: 1.3, label: 'Toksi piletiautomaati', fn() { const g = G(), s = K.o; s.aut = (s.aut || 0) + 1; g.fx('clank'); g.say(g.P, K.pick(['ta küsib mu isikukoodi', 'valisin kogemata Viljandi', 'ekraan läks solvunult mustaks', 'andis kviitungi, piletit mitte']), 2.6); if (s.aut == 3) g.add(25, 'automaat tunneb sind nüüd'); } });
      K.tegu({ id: 'rada', x: -20.7, z: 20.2, r: 1.2, label: 'Vaata vasakule ja paremale', fn() { G().say(G().P, K.pick(['rongi pole, julge mees', 'üks seisab, see ei loe', 'vasakul Viljandi, paremal mure']), 2.4); } });
    },
    sees: {
      // the waiting room: peach walls, wooden panels, tiles, the closed ticket window
      saal: {
        h: 3.4, tee(K) {
          const c = K.mat, G = () => K.G, B = (x0, y0, z0, x1, y1, z1, m, s = false) => K.box(x0, y0, z0, x1, y1, z1, typeof m == 'number' ? c(m) : m, s), { atlas } = pildid(K), X = 4.6, Z0 = -6.3, Z1 = 6.5, SEIN = 0xe8b878, PUIT = 0x8a5a2e, VALGE = 0xf2f0e8;
          K.pind(-X, Z0, X, Z1, 0);
          B(-X, -.2, Z0, X, 0, Z1, 0x2e2b2a); B(-3.3, 0, Z0 + .6, 3.3, .006, Z1 - .6, 0xc9b9a0); for (let z = Z0 + .6; z < Z1 - .5; z += .6) B(-3.3, .006, z, 3.3, .008, z + .025, 0x9a8a74); for (let x = -3.3; x <= 3.31; x += .66) B(x, .006, Z0 + .6, x + .025, .008, Z1 - .6, 0x9a8a74);
          B(-X, 3.4, Z0, X, 3.55, Z1, 0xf0e6d4);
          for (const [x0, z0, x1, z1] of [[-X - .2, Z0, -X, Z1], [X, Z0, X + .2, Z1], [-X, Z0 - .2, X, Z0], [-X, Z1, X, Z1 + .2]]) B(x0, 0, z0, x1, 3.4, z1, SEIN, true);
          for (const s of [-1, 1]) { B(s * X - .04, 0, Z0, s * X + .04, 1.15, Z1, PUIT); B(s * X - .07, 1.15, Z0, s * X + .07, 1.22, Z1, 0x6a4220); for (let z = Z0 + .2; z < Z1; z += .3) B(s * X - .045, .05, z, s * X + .045, 1.1, z + .02, 0x6a4220); }
          for (const [z, s] of [[Z0, 1], [Z1, -1]]) { const k = (x0, y0, x1, y1, a, b, m) => B(x0, y0, Math.min(z + s * a, z + s * b), x1, y1, Math.max(z + s * a, z + s * b), m);
            k(-1.3, 0, .6, 2.9, 0, .05, VALGE); k(-1.15, .8, -.4, 2.3, .05, .07, 0x9fc8d8); k(-.3, .8, .45, 2.3, .05, .07, 0x9fc8d8); k(-1.15, 2.45, .45, 2.8, .05, .07, 0x9fc8d8);
            for (const x of [-3, 2.6]) { k(x - .65, 1, x + .65, 2.95, 0, .04, VALGE); k(x - .55, 1.1, x + .55, 2.85, .04, .05, 0x9fc8d8); k(x - .03, 1.1, x + .03, 2.85, .05, .065, VALGE); k(x - .7, .25, x + .7, .8, 0, .1, VALGE); }
            for (const x of [-X, -2.2, 1.4, 3.45]) k(x, 0, x + (x == -X ? 2.35 : x == -2.2 ? .9 : x == 1.4 ? .55 : X - 3.45), 1.15, 0, .03, PUIT); }
          K.uks(-.35, Z0 + .08, 0, { to: null, label: 'Mine linna', w: 1.6 }); K.uks(-.35, Z1 - .08, PI, { to: null, label: 'Mine perroonile', w: 1.6 });
          // ceiling lamps
          for (const z of [-3.6, 0, 3.6]) for (const x of [-2, 2]) B(x - .25, 3.33, z - .6, x + .25, 3.4, z + .6, c(0xfff6e0, { emissive: 0xfff0d0 }));
          for (const z of [-3.6, .2, 3.8]) K.valgus(0, 2.9, z, 0xfff0d8, 5, 9);
          // the ticket window in the wall, Õie behind a desk
          B(-X, 0, -2.6, -3.2, 1.05, -.4, PUIT, true); B(-X, 1.05, -2.65, -3.12, 1.12, -.35, 0x6a4220); for (const z of [-2.55, -.45]) B(-3.3, 1.12, z - .05, -3.2, 2.45, z + .05, VALGE); B(-3.3, 2.45, -2.6, -3.2, 2.55, -.4, VALGE);
          pilt(K, atlas, 'kassa', -3.19, 2.82, -1.5, 2, .38, H2);
          const oie = K.inimene({ x: -3.85, z: -1.5, a: H2, pose: 'tootab', ...R.kassa });
          K.tegu({ id: 'kassa', x: -2.7, z: -1.5, r: 1.3, label: 'Osta pilet kassast', fn() { G().say(oie, K.pick(['suletud. ma olen siin niisama', 'osta rongist, mul pole isegi templit', 'viimane pilet läks muuseumisse', 'raha ei võta, kommi võtan']), 2.8); } });
          // toilet doors, the screen, the poster
          for (const z of [1.2, 2.5]) { B(-X, 0, z - .46, -X + .07, 2.15, z + .46, VALGE); B(-X + .07, 1.5, z - .12, -X + .09, 1.75, z + .12, 0x22262c); B(-X + .07, 1, z + .28, -X + .13, 1.05, z + .4, 0x60646a); }
          K.tegu({ id: 'wc', x: -3.9, z: 1.85, r: 1.1, label: 'Käi vetsus', fn() { const g = G(), s = K.o; s.wc = (s.wc || 0) + 1; g.fx('splash'); g.say(g.P, K.pick(['paber on olemas, ime', 'uks ei lukustu, laulan', 'siin on keegi enne mind kannatanud', 'kätekuivati karjus mu peale']), 2.6); if (s.wc == 1) g.add(20, 'jõudsid enne rongi vetsu'); } });
          B(-X, 2.1, 3.6, -X + .09, 2.95, 5, 0x17181a); pilt(K, atlas, 'tabel', -X + .1, 2.52, 4.3, 1.32, .76, H2);
          K.tegu({ id: 'tabloo', x: -3.6, z: 4.3, r: 1.3, label: 'Loe tabloot', fn() { G().say(G().P, K.pick(['Tallinn kell seitse, juba läinud', 'Viljandi rong on peaaegu', 'siin seisab: oota', 'kirjas on, et juht sööb']), 2.6); } });
          B(X - .06, 1.45, -3, X, 2.85, -1.9, 0x2a2e34); pilt(K, atlas, 'plakat', X - .07, 2.15, -2.45, 1, 1.3, -H2);
          // curved wooden benches
          const pink = z => { B(3.5, .42, z - .9, 4.1, .49, z + .9, 0xc98a3a); B(4.12, .5, z - .9, 4.2, 1.05, z + .9, 0xc98a3a); for (const e of [-.75, .75]) B(3.65, 0, z + e - .03, 4.1, .42, z + e + .03, 0x9aa0a6); K.takista(3.5, 0, z - .9, 4.25, .9, z + .9); K.iste(3.8, z, -H2, { h: .49 }); };
          pink(-3.9); pink(.4); pink(2.8);
          const ants = K.inimene({ x: 3.8, z: .7, y: 0, a: -H2, pose: 'istub', ...R.jaanus });
          // the cactus taller than you, the machine, the bin
          const kx = 3.9, kz = 5.5; K.mesh(new T.CylinderGeometry(.3, .22, .45, 8), c(0xa0522a), kx, .22, kz); for (const [dx, dz, h] of [[0, 0, 2.4], [-.16, .1, 1.6], [.12, -.14, 1.9]]) { K.mesh(new T.CylinderGeometry(.07, .09, h, 6), c(0x2f7a3a), kx + dx, .4 + h / 2, kz + dz); K.mesh(new T.SphereGeometry(.07, 6, 4), c(0x3f8a44), kx + dx, .4 + h, kz + dz); } K.ring(kx, kz, .35, 0, 2.5);
          K.tegu({ id: 'kaktus', x: 3.2, z: 5.2, r: 1.1, label: 'Kallista kaktust', fn() { const g = G(), s = K.o; s.kak = (s.kak || 0) + 1; g.fx('ow'); g.say(g.P, K.pick(['AI KRT', 'ta kallistas vastu', 'okas on nüüd minu oma']), 2.2); if (s.kak == 1) g.add(30, 'said Rapla jaamas sõbra'); } });
          B(1.9, 0, Z0, 2.9, 1.9, Z0 + .6, 0xa23428, true); B(2.05, .9, Z0 + .6, 2.55, 1.6, Z0 + .62, 0x1c252e); B(2.65, 1.1, Z0 + .6, 2.8, 1.35, Z0 + .62, 0xd8dce0);
          K.tegu({ id: 'kohv', x: 2.4, z: -5.2, r: 1.1, label: 'Osta kohvi 2 €', fn() { const g = G(); if (!g.maksa(2)) return g.toast('kohv maksab raha', 'bad'); g.fx('gulp'); g.say(g.P, K.pick(['maitseb nagu liiprid', 'topsi ei tulnud, tuli kohv', 'silmad läksid lahti, mõlemad']), 2.6); } });
          B(1.25, 0, Z0 + .05, 1.6, .7, Z0 + .4, 0x5a6a5a, true);
          K.tegu({ id: 'kyssa', x: 3, z: .4, r: 1.3, label: 'Küsi rongi kohta', fn() { G().say(ants, K.pick(['ära äratada, ma sain just magama', 'rong on perroonil, sina oled siin', 'mina sõidan selle järgmisega, alati']), 2.6); } });
        }
      },
      // the middle car of the train
      vagun: {
        h: 3.2, valis: true, auk: false, tee(K) {
          const c = K.mat, G = () => K.G, B = (x0, y0, z0, x1, y1, z1, m, s = false) => K.box(x0, y0, z0, x1, y1, z1, typeof m == 'number' ? c(m) : m, s), { atlas } = pildid(K), Y = .6, X0 = 0, X1 = 16, Z0 = 20, Z1 = 22.9, VALGE = 0xeceae4, ORANZ = 0xee6b16;
          K.pind(X0, Z0, X1, Z1, Y);
          B(X0, Y - .2, Z0, X1, Y, Z1, 0x4a4e56); B(X0, Y, 21.05, X1, Y + .008, 21.85, 0x6a6e76); B(X0, Y + 2.45, Z0, X1, Y + 2.55, Z1, VALGE);
          for (const [z0, z1] of [[Z0 - .1, Z0], [Z1, Z1 + .1]]) { const uks = z0 < 21; for (const [a, b] of uks ? [[X0, 7.1], [8.9, X1]] : [[X0, X1]]) { B(a, Y, z0, b, Y + .85, z1, VALGE); K.takista(a, Y, z0, b, Y + 2.4, z1); } B(X0, Y + 1.95, z0, X1, Y + 2.45, z1, VALGE); for (let x = X0; x <= X1; x += 2) if (!uks || x < 6.5 || x > 9.5) B(x - .09, Y + .85, z0, x + .09, Y + 1.95, z1, 0x3a3d42); }
          for (const x of [7.1, 8.9]) B(x - .08, Y, Z0 - .12, x + .08, Y + 1.95, Z0 + .03, ORANZ);
          B(7.18, Y, Z0 - .09, 8.82, Y + 1.95, Z0 - .05, ORANZ); B(7.4, Y + .9, Z0 - .05, 8.6, Y + 1.75, Z0 - .04, 0x1c252e); B(7.98, Y, Z0 - .05, 8.02, Y + 1.95, Z0 - .035, 0x3a3d42); K.takista(7.1, Y, Z0 - .1, 8.9, Y + 2.4, Z0);
          for (const [x0, x1] of [[X0 - .15, X0], [X1, X1 + .15]]) { B(x0, Y, Z0, x1, Y + 2.45, Z1, VALGE, true); B(x0 - .02, Y, 21, x1 + .02, Y + 2.1, 21.9, 0x5a6068); B(x0 - .03, Y + 1, 21.15, x1 + .03, Y + 1.85, 21.75, 0x1c252e); }
          for (const z of [20.55, 22.35]) B(X0, Y + 2.4, z - .1, X1, Y + 2.45, z + .1, c(0xfff6e0, { emissive: 0xfff0d0 }));
          for (const x of [3, 8, 13]) K.valgus(x, Y + 2.2, 21.45, 0xfff2e0, 3.5, 6);
          K.uks(7.1, 21.45, H2, { to: null, label: 'Astu perroonile', y: Y, w: 1.2 });
          // seats by the windows, the aisle between
          const iste = (x, z, a) => { const s = Math.sin(a); B(x - .28, Y + .36, z - .27, x + .28, Y + .48, z + .27, ORANZ); B(x - s * .3 - .07, Y + .48, z - .27, x - s * .3 + .07, Y + 1.25, z + .27, ORANZ); B(x - s * .3 - .075, Y + 1.03, z - .16, x - s * .3 + .075, Y + 1.2, z + .16, 0x3a3d42); B(x - .06, Y, z - .06, x + .06, Y + .36, z + .06, 0x3a3d42); K.takista(x - .35, Y, z - .27, x + .35, Y + 1, z + .27); K.iste(x, z, a, { h: .48, y: Y }); };
          for (const z of [20.35, 22.55]) for (const x of [1, 3.3, 4.7, 11.3, 12.7, 15]) iste(x, z, x == 1 || x == 4.7 || x == 12.7 ? H2 : -H2);
          for (const x of [2.15, 13.85]) for (const z of [20.35, 22.55]) B(x - .3, Y + .7, z - .25, x + .3, Y + .74, z + .25, 0x3a3d42);
          pilt(K, atlas, 'siht', 8, Y + 2.2, Z1 - .02, 1.8, .34, PI); pilt(K, atlas, 'plakat', X1 - .2, Y + 1.5, 20.45, .6, .8, -H2);
          const saatja = K.inimene({ x: 9.6, z: 22.4, y: Y, a: -2.6, pose: 'seisab', ...R.saatja }); K.inimene({ x: 3.3, z: 22.55, y: Y, a: -H2, pose: 'istub', ...R.peeter }); K.inimene({ x: 12.7, z: 20.35, y: Y, a: H2, pose: 'istub', ...R.liis });
          K.tegu({ id: 'pilet', x: 9.4, z: 21.6, y: Y, r: 1.2, label: 'Näita piletit', fn() { G().say(saatja, K.pick(['see on kassatšekk poest', 'see on eelmise aasta oma', 'hea küll, ma ei näinud midagi', 'pilet on v. see on õllesilt']), 2.8); } });
          K.tegu({ id: 'kohvik', x: 6, z: 21.4, y: Y, r: 1.2, label: 'Telli rongikohvi 3 €', fn() { const g = G(); if (!g.maksa(3)) return g.say(saatja, 'raha enne, siis kohv'); g.fx('gulp'); g.say(g.P, K.pick(['kuum, ja süles', 'pool jäi tassi, hea tulemus', 'see oli supp v']), 2.6); } });
          K.tegu({ id: 'pidur', x: 15.4, z: 21.4, y: Y, r: 1.2, label: 'Tõmba hädapidurit', fn() { const g = G(), s = K.o; s.pidur = (s.pidur || 0) + 1; g.fx('clank'); g.say(saatja, s.pidur < 3 ? 'rong juba seisab, geenius' : 'VEEL ÜKS KORD JA SA LÜKKAD', 2.8); if (s.pidur == 1) g.add(25, 'pidurdasid seisva rongi kinni'); } });
          K.tegu({ id: 'aken', x: 2.1, z: 21.4, y: Y, r: 1.1, label: 'Vaata aknast', fn() { G().say(G().P, K.pick(['Rapla sõidab paigal', 'veetorn vaatab vastu', 'maastik on täpselt sama mis enne']), 2.4); } });
        }
      }
    }
  });
}
