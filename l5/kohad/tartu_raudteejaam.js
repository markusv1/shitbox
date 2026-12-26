// Tartu station of 1877: the long wooden house with a plastered middle, two cross-gabled wings, white lace woodwork and a canopy to the tracks; inside the waiting-room restaurant and the luggage room. Frame: the middle of the house, +z Vaksali tänav, -z the tracks.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, FNT = '"Lilita One","Arial Black",sans-serif';
  const LAUD = 0xe2c992, VALGE = 0xf5f1e4, PRUUN = 0x6d4330, KROHV = 0xeee2c4, KATUS = 0x4f5a56, KLAAS = 0x33485a;
  const A = { tartu: [0, 0, 256, 72], uks: [256, 0, 256, 72], pits: [0, 80, 256, 64], kell: [256, 80, 128, 128], tabel: [0, 224, 256, 160], kohvik: [256, 224, 256, 64], menu: [256, 296, 160, 176], pagas: [0, 400, 256, 56], siht: [0, 150, 192, 56] };
  const tyk = (list, uvs) => { const p = [], u = []; list.forEach((q, i) => { const w = uvs?.[i] || [[0, 0], [1, 0], [1, 1], [0, 1]]; for (const k of q.length == 3 ? [0, 1, 2] : [0, 1, 2, 0, 2, 3]) { p.push(...q[k]); u.push(...w[k]); } }); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); g.computeVertexNormals(); return g; };
  const auv = n => { const [x, y, w, h] = A[n], a = x / 512, b = (x + w) / 512, c = 1 - (y + h) / 512, d = 1 - y / 512; return [[a, c], [b, c], [b, d], [a, d]]; };
  const pilt = (K, m, n, x, y, z, w, h, a = 0) => { const k = K.mesh(tyk([[[-w / 2, -h / 2, 0], [w / 2, -h / 2, 0], [w / 2, h / 2, 0], [-w / 2, h / 2, 0]]], [auv(n)]), m, x, y, z); k.rotation.y = a; return k; };
  function pildid(K) {
    const laud = K.tex(256, 256, g => { let s = 9; const r = () => (s = s * 16807 % 2147483647) / 2147483647; g.fillStyle = '#e2c992'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 16; i++) { const v = r() * 18 - 9 | 0; g.fillStyle = `rgb(${224 + v},${200 + v},${146 + v})`; g.fillRect(i * 16, 0, 16, 256); g.fillStyle = '#a9895a'; g.fillRect(i * 16, 0, 2, 256); } });
    laud.map.wrapS = laud.map.wrapT = T.RepeatWrapping;
    const atlas = K.tex(512, 512, g => {
      const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, S = (t, x, y, px, c, max = 250) => { g.fillStyle = c; g.font = `${px}px ${FNT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, x, y, max); }, O = (c, x, y, r) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
      g.clearRect(0, 0, 512, 512); F('#f5f1e4', 0, 0, 256, 72); F('#2b3a34', 6, 6, 244, 60); S('TARTU', 128, 38, 46, '#f5f1e4');
      F('#2f4a36', 256, 0, 256, 72); S('OOTESAAL', 384, 38, 40, '#f5e9c4');
      F('#f5f1e4', 0, 80, 256, 22); for (let i = 0; i < 8; i++) { const x = i * 32 + 16; g.fillStyle = '#f5f1e4'; g.beginPath(); g.moveTo(x - 16, 100); g.lineTo(x + 16, 100); g.lineTo(x, 142); g.fill(); O('#f5f1e4', x, 130, 7); g.globalCompositeOperation = 'destination-out'; O('#000', x, 112, 5); O('#000', x - 16, 98, 4); g.globalCompositeOperation = 'source-over'; }
      O('#3a2a20', 320, 144, 63); O('#f6f4ee', 320, 144, 54); g.strokeStyle = '#17181a'; for (let i = 0; i < 12; i++) { const a = i * PI / 6; g.lineWidth = 4; g.beginPath(); g.moveTo(320 + Math.sin(a) * 42, 144 - Math.cos(a) * 42); g.lineTo(320 + Math.sin(a) * 51, 144 - Math.cos(a) * 51); g.stroke(); } g.lineWidth = 6; g.beginPath(); g.moveTo(294, 130); g.lineTo(320, 144); g.lineTo(352, 118); g.stroke();
      F('#0b1018', 0, 224, 256, 160); S('VÄLJUMINE', 128, 242, 22, '#ffd23a'); [['08:05 TALLINN', 'õigel ajal'], ['10:30 VALGA', 'kohe'], ['13:13 KOIDULA', 'otsib teed'], ['23:59 KOJU', 'juba läks']].forEach(([a, b], i) => { g.textAlign = 'left'; g.font = 'bold 15px monospace'; g.fillStyle = '#fff'; g.fillText(a, 8, 274 + i * 28); g.fillStyle = '#8fe08a'; g.fillText(b, 164, 274 + i * 28, 88); });
      F('#6d2b24', 256, 224, 256, 64); S('KOHVIK AURUVEDUR', 384, 257, 30, '#f5e9c4', 240);
      F('#24302a', 256, 296, 160, 176); ['seljanka 6', 'pirukas 2', 'kohv 2', 'õlu 4', 'vedurijuhi eri', '(lõppes)'].forEach((t, i) => S(t, 336, 316 + i * 27, 19, '#f4f0e6', 150));
      F('#f5f1e4', 0, 400, 256, 56); S('PAGASIRUUM', 128, 429, 34, '#3a2a20'); F('#14171b', 0, 150, 192, 56); S('TALLINN', 96, 179, 36, '#ffd23a', 180);
    });
    atlas.alphaTest = .5; atlas.needsUpdate = true;
    return { laud, atlas };
  }
  const mur = (K, m, x0, z0, x1, z1, y0, y1) => { const l = Math.hypot(x1 - x0, z1 - z0); K.mesh(tyk([[[x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0]]], [[[0, y0 / 2.6], [l / 2.6, y0 / 2.6], [l / 2.6, y1 / 2.6], [0, y1 / 2.6]]]), m, 0, 0, 0); };
  const karp = (K, m, x0, z0, x1, z1, y1) => { mur(K, m, x0, z1, x1, z1, -.4, y1); mur(K, m, x1, z0, x0, z0, -.4, y1); mur(K, m, x1, z1, x1, z0, -.4, y1); mur(K, m, x0, z0, x0, z1, -.4, y1); };
  const viil = (K, m, x0, z0, x1, z1, y, h, piki) => {
    const c = K.mat(KATUS), e = .5, P = (u, v, k) => piki ? [v, k, u] : [u, k, -v];
    const [u0, u1, v0, v1] = piki ? [z0, z1, x0, x1] : [x0, x1, -z1, -z0], vm = (v0 + v1) / 2, q = l => K.mesh(tyk([l]), c);
    q([P(u0 - e, v0 - e, y), P(u1 + e, v0 - e, y), P(u1 + e, vm, y + h), P(u0 - e, vm, y + h)]); q([P(u1 + e, v1 + e, y), P(u0 - e, v1 + e, y), P(u0 - e, vm, y + h), P(u1 + e, vm, y + h)]);
    for (const [u, s] of [[u0, -1], [u1, 1]]) { const t = [P(u, v0, y), P(u, v1, y), P(u, vm, y + h - .1)]; K.mesh(tyk([s > 0 ? t : [t[1], t[0], t[2]]], [[[0, 0], [(v1 - v0) / 2.6, 0], [(v1 - v0) / 5.2, h / 2.6]]]), m, 0, 0, 0); }
  };
  const PROF = [[1.2, .45], [1.44, .75], [1.45, 1.35], [1.45, 1.75], [1.45, 2.7], [1.4, 3.05], [1.15, 3.5], [.7, 3.75], [0, 3.8]], ORANZ = 0xe8701a;
  function rong(K, P, at, L) {
    const C = [0x26282b, ORANZ, 0xf2f1ec, 0x1c252e, 0xf2f1ec, 0xf2f1ec, 0x8b9096, 0x8b9096], S = {}, lisa = (c, q) => (S[c] ||= []).push(q);
    const sek = (x, kz, ky) => PROF.map(([z, y]) => [x, y < 1.4 ? y : 1.4 + (y - 1.4) * ky, z * kz]), peegel = p => [p[0], p[1], -p[2]];
    const riba = (a, b) => { for (let i = 0; i < 8; i++) { lisa(C[i], [a[i], b[i], b[i + 1], a[i + 1]]); lisa(C[i], [peegel(b[i]), peegel(a[i]), peegel(a[i + 1]), peegel(b[i + 1])]); } };
    const x0 = -L / 2 + 2.4, x1 = L / 2 - 2.4; riba(sek(x0, 1, 1), sek(x1, 1, 1));
    const NINA = [[0, 1, 1], [.9, .94, .92], [1.7, .8, .68], [2.3, .55, .32]];
    for (const s of [-1, 1]) {
      const x = s > 0 ? x1 : x0; for (let i = 0; i < 3; i++) { const [d0, z0, y0] = NINA[i], [d1, z1, y1] = NINA[i + 1], a = sek(x + s * d0, z0, y0), b = sek(x + s * d1, z1, y1); s > 0 ? riba(a, b) : riba(b, a); }
      const e = sek(x + s * 2.3, .55, .32); for (let i = 0; i < 8; i++) { const q = [peegel(e[i]), e[i], e[i + 1], peegel(e[i + 1])]; lisa(i == 2 ? 0x1c252e : ORANZ, s > 0 ? [q[1], q[0], q[3], q[2]] : q); }
    }
    for (const c in S) P.add(new T.Mesh(tyk(S[c]), K.mat(+c)));
    const kast = (x, y, z, w, h, d, c) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), K.mat(c)); m.position.set(x, y, z); P.add(m); };
    for (let x = x0 + .5; x < x1; x += 2.1) for (const s of [-1, 1]) kast(x, 2.22, s * 1.455, .22, .97, .02, 0xf2f1ec);
    for (const x of [-L / 6 - .2, L / 6 + .2]) kast(x, 2.1, 0, .5, 2.9, 2.96, 0x2b2e32);
    for (const x of [-18, -11, 18]) for (const s of [-1, 1]) { kast(x, 1.85, s * 1.47, 1.5, 2.25, .03, ORANZ); for (const d of [-.34, .34]) kast(x + d, 2.2, s * 1.49, .5, 1.2, .02, 0x1c252e); }
    for (const x of [-L / 2 + 3, -L / 6 - 3, -L / 6 + 3, L / 6 - 3, L / 6 + 3, L / 2 - 3]) { kast(x, .45, 0, 3, .4, 2.2, 0x1b1c1e); for (const d of [-.9, .9]) for (const s of [-.78, .78]) { const w = new T.Mesh(new T.CylinderGeometry(.42, .42, .14, 10), K.mat(0x3b3d40)); w.rotation.x = H2; w.position.set(x + d, .45, s); P.add(w); } }
    for (const s of [-1, 1]) { const k = new T.Mesh(tyk([[[-.7, -.16, 0], [.7, -.16, 0], [.7, .16, 0], [-.7, .16, 0]]], [auv('siht')]), at); k.position.set(s * (L / 2 - .47), 2.32, 0); k.rotation.y = s * H2; P.add(k); }
  }
  const BL = [[-28, -8.4, -15.8, 11.7, 5.2], [21.6, -7, 32.3, 12.3, 5.2], [-15.8, -7, 21.6, 8.4, 5], [-3, 8.4, 9, 9.6, 5.6]];
  const juttu = (nimi, look, jutt, o) => ({ nimi, look, jutt, ...o });

  Koht({
    id: 'tartu_raudteejaam', nimi: 'Tartu raudteejaam', x: 116334.4, z: 114443.5, a: 2.321, r: 55, kaugus: 450, etak: [728145], takso: [116349.3, 114422.8, 3.89], tapp: [],
    valis(K) {
      const c = K.mat, B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, typeof col == 'number' ? c(col) : col, s), { laud, atlas } = pildid(K), krohv = c(KROHV);
      const G = () => K.G, mina = t => G().say(G().P, t, 2.6);
      for (const [x0, z0, x1, z1, h] of BL) { K.takista(x0, -1, z0, x1, h + 2, z1); if (z0 == 8.4) B(x0, -.4, z0, x1, h, z1, krohv); else karp(K, laud, x0, z0, x1, z1, h); B(x0 - .06, -.4, z0 - .06, x1 + .06, .55, z1 + .06, 0x8d877c); B(x0 - .08, 4.6, z0 - .08, x1 + .08, 4.78, z1 + .08, PRUUN); }
      for (const z of [8.41, -7.04]) B(-3, .5, Math.min(z, z + .03), 9, 4.6, Math.max(z, z + .03), krohv);
      viil(K, laud, -28, -8.4, -15.8, 11.7, 5.2, 3.4, true); viil(K, laud, 21.6, -7, 32.3, 12.3, 5.2, 3.2, true); viil(K, laud, -15.8, -7, 21.6, 8.4, 5, 3); viil(K, laud, -3, -7.3, 9, 9.6, 5.6, 3.2, true);
      for (const x of [-9, 15]) { B(x - .4, 6.5, -.1, x + .4, 9, .9, 0xa05a40); B(x - .5, 9, -.2, x + .5, 9.2, 1, 0x3a3d42); }
      const aken = (x, z, s, w = 1.2, h = 2.5, y = 1.2) => { const k = (x0, y0, x1, y1, a, b, col) => B(x0, y0, Math.min(z + s * a, z + s * b), x1, y1, Math.max(z + s * a, z + s * b), col); k(x - w / 2 - .14, y - .12, x + w / 2 + .14, y + h + .12, 0, .06, VALGE); k(x - w / 2, y, x + w / 2, y + h, .06, .08, KLAAS); k(x - .03, y, x + .03, y + h, .08, .1, VALGE); k(x - w / 2, y + h * .66, x + w / 2, y + h * .66 + .07, .08, .1, VALGE); k(x - w / 2 - .26, y + h + .16, x + w / 2 + .26, y + h + .3, 0, .22, PRUUN); k(x - w / 2 - .2, y - .24, x + w / 2 + .2, y - .12, 0, .18, VALGE); };
      for (const x of [-25, -21.9, -18.8]) aken(x, 11.7, 1); for (const x of [23.9, 27, 30]) aken(x, 12.3, 1); for (const x of [-13.5, -10.5, -7.5, -4.8, 11, 13.8, 16.6, 19.4]) { aken(x, 8.4, 1); aken(x, -7, -1); }
      for (const x of [-25, -21.9, -18.8]) aken(x, -8.4, -1); for (const x of [23.9, 27, 30]) aken(x, -7, -1); for (const x of [-1.2, 7.2]) { aken(x, 9.6, 1, 1.3, 2.9); aken(x, -7.04, -1, 1.3, 2.9); }
      for (const [x, s] of [[-28, -1], [32.3, 1]]) for (const z of [-3, 1.5, 6]) { B(Math.min(x, x + s * .07), 1.08, z - .74, Math.max(x, x + s * .07), 3.82, z + .74, VALGE); B(Math.min(x + s * .07, x + s * .09), 1.2, z - .6, Math.max(x + s * .07, x + s * .09), 3.7, z + .6, KLAAS); }
      for (const [x, z, y] of [[-21.9, 11.75, 5.9], [27, 12.35, 5.9], [3, 9.65, 6.3]]) { B(x - .55, y, z - .03, x + .55, y + 1, z + .03, VALGE); B(x - .4, y + .12, z, x + .4, y + .86, z + .05, KLAAS); }
      for (const [x0, z0, x1, z1] of BL.slice(0, 3)) for (const x of [x0, x1]) for (const z of [z0, z1]) B(x - .1, .5, z - .1, x + .1, 5, z + .1, VALGE);
      const pits = (x0, x1, y, z, a) => { for (let x = x0; x < x1 - .1; x += 2.4) { const w = Math.min(2.4, x1 - x); pilt(K, atlas, 'pits', x + w / 2, y, z, w, .55, a); } };
      pits(-28.4, -15.4, 4.95, 12.22, 0); pits(21.1, 32.8, 4.95, 12.82, 0); pits(-15.8, -3.5, 4.75, 8.92, 0); pits(9.5, 21.6, 4.75, 8.92, 0); pits(-3.5, 9.5, 5.35, 10.12, 0);
      for (const [x, z] of [[-21.9, 12.22], [27, 12.82], [3, 10.12]]) B(x - .05, x == 3 ? 8.3 : 8.3, z - .1, x + .05, x == 3 ? 9.5 : 9.4, z, PRUUN);
      [[2.4, .05], [1.8, .1], [1.2, .15]].forEach(([e, h]) => B(1.4 - e, 0, 9.6, 4.6 + e, h, 9.6 + e, 0x9a948a));
      const uks = (z, s) => { const k = (x0, y0, x1, y1, a, b, col) => B(x0, y0, Math.min(z + s * a, z + s * b), x1, y1, Math.max(z + s * a, z + s * b), col); k(1.7, 0, 4.3, 3.5, 0, .05, VALGE); k(1.9, 0, 4.1, 2.7, .05, .07, PRUUN); k(1.9, 2.8, 4.1, 3.35, .05, .07, KLAAS); for (const x of [2.15, 3.2]) k(x, 1.3, x + .65, 2.45, .07, .085, KLAAS); k(2.97, 0, 3.03, 2.7, .07, .09, VALGE); };
      uks(9.6, 1); uks(-7.04, -1);
      pilt(K, atlas, 'tartu', 3, 4.1, 9.72, 3.4, .95); pilt(K, atlas, 'kell', 3, 7.2, 9.7, 1.3, 1.3); pilt(K, atlas, 'uks', 3, 3.95, -7.16, 2.6, .73, PI);
      const rg = new T.Group(); rg.position.set(-20, -.1, -40.2); K.g.add(rg); rong(K, rg, atlas, 54); K.takista(-47, -.5, -41.7, 7, 3.8, -38.7);
      K.tegu({ id: 'rong', x: -9, z: -37.9, r: 1.6, label: 'Vajuta uksenuppu', fn() { G().fx('clank'); mina(K.pick(['uks ei avane, juht kohvil', 'see seisab veel kaua', 'tallinn ootab, mina ka'])); } });
      B(-16, -.3, -11, 22, .12, -7, 0x97938a); B(-34, -.3, -11, -16, .12, -8.5, 0x97938a); B(22, -.3, -11, 40, .12, -8.5, 0x97938a); B(-34, .12, -10.95, 40, .132, -10.75, 0xe6c22e);
      K.mesh(tyk([[[21.6, 3.75, -10.6], [-15.8, 3.75, -10.6], [-15.8, 4.5, -7], [21.6, 4.5, -7]]]), c(KATUS)); K.mesh(tyk([[[-15.8, 3.68, -10.6], [21.6, 3.68, -10.6], [21.6, 4.4, -7], [-15.8, 4.4, -7]]]), c(0x8a6444));
      for (let x = -15.6; x <= 21.5; x += 4.625) { B(x - .1, 0, -10.4, x + .1, 3.75, -10.2, VALGE); K.takista(x - .1, 0, -10.4, x + .1, 3, -10.2); for (const s of [-1, 1]) K.mesh(new T.BoxGeometry(.08, 1, .08), c(VALGE), x + s * .35, 3.35, -10.3).rotation.z = -s * PI / 4; }
      pits(-15.8, 21.6, 3.45, -10.62, PI); pits(-15.8, 21.6, 3.45, -10.6, 0);
      for (const x of [-9, 13]) { for (const e of [-1.2, 1.2]) B(x + e - .05, 0, -9.55, x + e + .05, 2.3, -9.45, 0x3a3d42); B(x - 1.4, 1.9, -9.56, x + 1.4, 2.7, -9.44, VALGE); pilt(K, atlas, 'tartu', x, 2.3, -9.57, 2.7, .76, PI); pilt(K, atlas, 'tartu', x, 2.3, -9.43, 2.7, .76); }
      const pink = (x, z, a) => { const s = Math.cos(a); B(x - .9, .4, z - .24, x + .9, .47, z + .24, 0x2f4a36); B(x - .9, .5, z - s * .28 - .03, x + .9, 1, z - s * .28 + .03, 0x2f4a36); for (const e of [-.75, .75]) B(x + e - .04, 0, z - .2, x + e + .04, .4, z + .2, 0x2a2a2e); K.takista(x - .9, 0, z - .28, x + .9, .7, z + .28); K.iste(x, z, a, { h: .47 }); };
      for (const x of [-6, 8, 16]) pink(x, -7.6, PI); for (const x of [-8, 14]) pink(x, 9.1, 0);
      for (const x of [-12, -2.2, 8.2, 18]) { B(x - .06, 0, 13.4, x + .06, 3.6, 13.52, 0x2a2a2e); B(x - .2, 3.6, 13.26, x + .2, 4, 13.66, c(0xfff1c0, { emissive: 0xffd878 })); B(x - .26, 4, 13.2, x + .26, 4.12, 13.72, 0x2a2a2e); K.ring(x, 13.46, .12, 0, 3); }
      for (const x of [-.6, 6.6]) { B(x - .4, 0, 11.7, x + .4, .6, 12.5, 0x8a5a2e, true); K.mesh(new T.SphereGeometry(.42, 7, 5), c(0x3f7a3a), x, .85, 12.1); for (let i = 0; i < 5; i++) K.mesh(new T.SphereGeometry(.08, 5, 4), c(0xc8402f), x + Math.sin(i * 2.5) * .35, 1.05 + (i % 2) * .12, 12.1 + Math.cos(i * 2.5) * .35); }
      B(24, .55, -10, 26.6, .66, -8.9, PRUUN); for (const x of [24.4, 26.2]) for (const z of [-10.05, -8.85]) K.mesh(new T.CylinderGeometry(.28, .28, .08, 9), c(0x2a2a2e), x, .34, z).rotation.x = H2; B(24.2, .66, -9.8, 25.2, 1.25, -9.1, 0x8a3a2a); B(25.4, .66, -9.7, 26.3, 1.05, -9.2, 0x4a6a5a); K.takista(24, 0, -10.1, 26.6, 1.2, -8.8);
      for (let x = -26; x < -18; x += .8) K.mesh(new T.TorusGeometry(.35, .03, 4, 8, PI), c(0x8b9096), x, 0, 13).rotation.y = H2;
      K.uks(3, 9.65, 0, { to: 'saal', label: 'Mine ootesaali', w: 2.2 }); K.uks(3, -7.1, PI, { to: 'saal', label: 'Mine ootesaali', w: 2.2 });
      const korr = K.inimene(juttu('jaamakorraldaja Helve', { age: 49, woman: true, hair: 0x5a2a18, top: 0xe06a1c }, ['rong sõidab siis kui sõidab', 'kollase joone taha', 'kell on täpne, rong on eraldi'], { x: 9.5, z: -8.8, a: PI, pose: 'seisab' }));
      K.inimene(juttu('tudeng Karl', { age: 21, hair: 0xd8b060, top: 0x2f5a8a, glasses: 1 }, ['käin kodus pesu pesemas', 'eksam oli, ma ei olnud', 'kohver on täis purke'], { x: -6, z: -7.62, a: PI, pose: 'istub' }));
      K.tegu({ id: 'vile', x: 9.5, z: -9.7, r: 1.5, label: 'Küsi vilet', fn() { G().fx('horn'); G().say(korr, K.pick(['ainult korra, ära ütle kellelegi', 'see oli sinu rong. läks', 'nüüd jookseb kogu perroon']), 2.8); if (!K.o.vile) { K.o.vile = 1; G().add(40, 'puhusid Tartu jaamas vilet'); } } });
      K.tegu({ id: 'rada', x: -22, z: -10, r: 1.6, label: 'Vaata rööpaid', fn() { mina(K.pick(['rongi pole, julge mees', 'ühele poole Tallinn, teisele mure', 'need lähevad kaugele', 'münti ei pane, õpetaja keelas'])); } });
    },
    sees: {
      saal: {
        h: 4.6, tee(K) {
          const c = K.mat, G = () => K.G, B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, typeof col == 'number' ? c(col) : col, s), { atlas } = pildid(K), X0 = -13, X1 = 19, Z0 = -6.4, Z1 = 7.8, H = 4.6;
          const mina = t => G().say(G().P, t, 2.6), kord = (k, p, t) => { if (!K.o[k]) { K.o[k] = 1; G().add(p, t); } };
          K.pind(X0, Z0, X1, Z1, 0);
          B(X0, -.2, Z0, X1, 0, Z1, 0x8a5e36); for (let x = X0; x < X1; x += .8) B(x, 0, Z0, x + .025, .006, Z1, 0x66442a);
          B(X0, H, Z0, X1, H + .15, Z1, 0xf0e8d6); for (let x = X0 + 4; x < X1; x += 4) B(x - .12, H - .18, Z0, x + .12, H, Z1, 0x7a5234);
          for (const [x0, z0, x1, z1] of [[X0 - .2, Z0, X0, Z1], [X1, Z0, X1 + .2, Z1], [X0, Z0 - .2, X1, Z0], [X0, Z1, X1, Z1 + .2]]) B(x0, 0, z0, x1, H, z1, 0xd9c29a, true);
          for (const [z, s] of [[Z0, 1], [Z1, -1]]) { const k = (x0, y0, x1, y1, a, b, col) => B(x0, y0, Math.min(z + s * a, z + s * b), x1, y1, Math.max(z + s * a, z + s * b), col); k(X0, 0, 1.6, 1.2, 0, .04, 0x56703f); k(4.4, 0, X1, 1.2, 0, .04, 0x56703f); k(X0, 1.2, 1.6, 1.3, 0, .06, PRUUN); k(4.4, 1.2, X1, 1.3, 0, .06, PRUUN); k(1.7, 0, 4.3, 3.3, 0, .05, VALGE); k(1.9, 0, 4.1, 2.7, .05, .07, PRUUN);
            for (const x of [-10.5, -7.5, -4.5, -1, 7.2, 10.5, 13.8, 17]) { k(x - .75, 1.45, x + .75, 3.9, 0, .04, VALGE); k(x - .62, 1.55, x + .62, 3.78, .04, .05, c(0xcfe2ee, { emissive: 0x5a7080 })); k(x - .03, 1.55, x + .03, 3.78, .05, .065, VALGE); k(x - .9, 3.95, x - .65, 1.55 + 2.6, 0, .08, 0x8a2e2a); k(x - .9, 1.4, x - .66, 4, .05, .12, 0x8a2e2a); k(x + .66, 1.4, x + .9, 4, .05, .12, 0x8a2e2a); } }
          for (const x of [-7, 3, 13]) { B(x - .025, 3.5, .72, x + .025, H, .78, 0x3a3d42); K.mesh(new T.TorusGeometry(.75, .05, 5, 14), c(0xc8a040), x, 3.5, .75).rotation.x = H2; for (let i = 0; i < 6; i++) { const a = i * PI / 3; B(x + Math.sin(a) * .75 - .06, 3.55, .75 + Math.cos(a) * .75 - .06, x + Math.sin(a) * .75 + .06, 3.75, .75 + Math.cos(a) * .75 + .06, c(0xfff1c8, { emissive: 0xffd880 })); } }
          K.valgus(-7, 3.4, .75, 0xffe0b0, 7, 12); K.valgus(3, 3.4, .75, 0xffe8c0, 7, 12); K.valgus(13, 3.4, .75, 0xffe0b0, 7, 12);
          K.uks(3, Z0 + .1, 0, { to: null, label: 'Mine perroonile', w: 2.2 }); K.uks(3, Z1 - .1, PI, { to: null, label: 'Mine linna', w: 2.2 });
          B(X1 - .07, 0, 1, X1, 3, 3, VALGE); B(X1 - .09, 0, 1.2, X1 - .07, 2.7, 2.8, PRUUN); pilt(K, atlas, 'pagas', X1 - .1, 3.35, 2, 2.2, .48, -H2); K.uks(X1 - .12, 2, -H2, { to: 'pagas', label: 'Mine pagasiruumi', w: 1.6 });
          B(-11.2, 0, -3, -10.2, 1.1, 4, 0x6a4020, true); B(-11.3, 1.1, -3.1, -10.1, 1.18, 4.1, 0x3a2416); for (let z = -2.6; z < 3.8; z += 1.1) B(-10.2, .2, z, -10.17, .9, z + .7, 0x8a5a2e);
          K.asi('pudeliriiul', X0 + .25, .5, H2, { w: 5 }); K.asi('kohvimasin', -10.7, -2.2, H2, { y: 1.18 }); K.asi('olletapp', -10.7, 2.6, H2, { n: 3, y: 1.18 }); K.asi('vitriin', -10.7, 6, H2);
          pilt(K, atlas, 'kohvik', X0 + .03, 3.6, .5, 4, 1, H2); pilt(K, atlas, 'menu', X0 + .03, 2.3, -4.6, 1.5, 1.65, H2);
          const ettekandja = K.inimene(juttu('ettekandja Triin', { age: 30, woman: true, hair: 0x2a1c14, top: 0xf5f1e4 }, ['seljanka on eilne, seega parem', 'rongi ma ei serveeri', 'istu, ma toon kuhu vaja'], { x: -12, z: .5, a: H2, pose: 'tootab' }));
          K.tegu({ id: 'olu', x: -9.3, z: 2.4, r: 1.4, label: 'Telli õlu 4 €', fn() { const g = G(); if (!g.maksa(4)) return g.say(ettekandja, 'raha enne, siis vaht', 2.4); g.take(g.who == 'habe' ? 'laua' : 'beer'); g.say(ettekandja, g.who == 'habe' ? 'härrale pits, tean küll' : 'jaamaõlu, rong ootab', 2.4); } });
          K.tegu({ id: 'supp', x: -9.3, z: -1.2, r: 1.4, label: 'Söö seljankat 6 €', fn() { const g = G(); if (!g.maksa(6)) return g.say(ettekandja, 'võid lõhna nuusutada', 2.4); g.fx('gulp'); mina(K.pick(['sidrun hüppas silma', 'see parandab kõik', 'lusikas jäi püsti'])); kord('supp', 30, 'sõid jaamas seljankat'); } });
          for (const [x, z] of [[-5.5, -3.2], [-5.5, 3.8], [-1.5, 3.8], [-1.5, -3.2]]) { B(x - .6, .72, z - .6, x + .6, .78, z + .6, 0xf4f1e8); B(x - .08, 0, z - .08, x + .08, .72, z + .08, PRUUN); K.takista(x - .6, 0, z - .6, x + .6, .8, z + .6); K.mesh(new T.CylinderGeometry(.07, .05, .2, 6), c(0x3f7a6a), x, .88, z); K.mesh(new T.SphereGeometry(.08, 5, 4), c(0xc8402f), x, 1.05, z); for (const s of [-1, 1]) { K.asi('tool', x, z + s * .95, s > 0 ? PI : 0); K.iste(x, z + s * .95, s > 0 ? PI : 0, { h: .46 }); } }
          for (const x of [8.5, 12, 15.5]) for (const [z, a] of [[-2.2, PI], [3.8, 0]]) { const s = Math.cos(a); B(x - 1.1, .42, z - .26, x + 1.1, .49, z + .26, 0xb8843a); B(x - 1.1, .5, z - s * .3 - .04, x + 1.1, 1.05, z - s * .3 + .04, 0xb8843a); for (const e of [-1, 0, 1]) B(x + e - .04, 0, z - .22, x + e + .04, .42, z + .22, PRUUN); K.takista(x - 1.1, 0, z - .3, x + 1.1, .8, z + .3); K.iste(x, z, a, { h: .49 }); }
          B(17.6, 0, -6.2, 18.8, H, -5, 0x3f6a5a, true); for (let y = .5; y < H; y += .5) B(17.58, y, -6.22, 18.82, y + .03, -4.98, 0x2a4a3e); B(17.9, .5, -5.02, 18.5, 1.1, -4.96, 0x1b1c1e);
          K.tegu({ id: 'ahi', x: 18, z: -4.2, r: 1.2, label: 'Soojenda käsi', fn() { mina(K.pick(['ahi on vanem kui opel', 'nüüd on sõrmed tagasi', 'seljaga ka, igaks juhuks'])); } });
          B(8.6, 2.6, Z1 - .1, 11.9, 4.6, Z1 - .04, 0x17181a); pilt(K, atlas, 'tabel', 10.25, 3.55, Z1 - .12, 3, 1.88, PI); pilt(K, atlas, 'kell', 3, 3.95, Z0 + .09, 1.1, 1.1);
          K.tegu({ id: 'tabloo', x: 10.2, z: 6.4, r: 1.5, label: 'Loe tabloot', fn() { mina(K.pick(['Tallinn kaheksa null viis', 'Valga kohe, see võib olla tund', 'Koidula otsib ikka teed'])); } });
          B(14.5, 0, -6.35, 16.3, 1.25, -5.75, 0x1d1410, true); B(14.6, .75, -5.75, 16.2, .82, -5.52, 0x1d1410); for (let i = 0; i < 14; i++) B(14.67 + i * .107, .82, -5.74, 14.76 + i * .107, .84, -5.53, 0xf4f1e8);
          const ootaja = K.inimene(juttu('proua Salme', { age: 76, woman: true, hair: 0xe0e0e0, top: 0x5a3a5a, glasses: 1 }, ['ootan lapselast, kolmandat rongi', 'vanasti sõitis auruga, ilusam oli', 'mängi midagi rõõmsat'], { x: 8.5, z: -2.2, a: PI, pose: 'istub' }));
          K.tegu({ id: 'klaver', x: 15.4, z: -4.8, r: 1.3, label: 'Klimberda klaverit', fn() { G().fx('choir'); G().hiljem(1.2, () => G().say(ootaja, K.pick(['see oli vist marss', 'vasak käsi magab', 'veel, aga vaiksemalt']), 2.6)); kord('klaver', 50, 'mängisid ootesaalis klaverit'); } });
        }
      },
      pagas: {
        h: 3.6, tee(K) {
          const c = K.mat, G = () => K.G, B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, typeof col == 'number' ? c(col) : col, s), { atlas } = pildid(K), X0 = 22, X1 = 31.8, Z0 = -5.6, Z1 = 9.6;
          const mina = t => G().say(G().P, t, 2.6);
          K.pind(X0, Z0, X1, Z1, 0); B(X0, -.2, Z0, X1, 0, Z1, 0x6e5a44); for (let z = Z0; z < Z1; z += .5) B(X0, 0, z, X1, .006, z + .02, 0x4a3a2a); B(X0, 3.6, Z0, X1, 3.75, Z1, 0xe8dfcc);
          for (const [x0, z0, x1, z1] of [[X0 - .2, Z0, X0, Z1], [X1, Z0, X1 + .2, Z1], [X0, Z0 - .2, X1, Z0], [X0, Z1, X1, Z1 + .2]]) B(x0, 0, z0, x1, 3.6, z1, 0xb9a27a, true);
          B(25, 3.5, 0, 29, 3.6, .3, c(0xfff6e0, { emissive: 0xfff0d0 })); K.valgus(27, 3, -1, 0xfff0d0, 6, 10); K.valgus(27, 3, 6, 0xffe0b0, 6, 10);
          K.uks(X0 + .1, 2, H2, { to: 'saal', label: 'Mine ootesaali', w: 1.6 });
          for (const y of [.7, 1.5, 2.3]) { B(X1 - .7, y, -4.8, X1, y + .06, 8.8, 0x7a5234); for (let i = 0; i < 13; i++) { const z = -4.5 + i, w = .5 + (i * 7 + y * 10) % 3 * .12; B(X1 - .65, y + .06, z, X1 - .1, y + .36 + (i * 5 % 3) * .1, z + w, [0x8a3a2a, 0x4a6a5a, 0x2b3a5a, 0xb8894a][(i + (y * 3 | 0)) % 4]); } } K.takista(X1 - .7, 0, -4.8, X1, 2.8, 8.8);
          for (const [x, y, z, w, col] of [[23.4, 0, -4.4, 1.3, 0x8a3a2a], [23.5, .5, -4.4, 1, 0x4a6a5a], [23.4, .95, -4.45, .7, 0xb8894a], [25.2, 0, -4.7, 1.1, 0x2b3a5a]]) B(x - w / 2, y, z - .4, x + w / 2, y + .48, z + .4, col, true);
          K.tegu({ id: 'kohver', x: 24, z: -3.2, r: 1.3, label: 'Tee kohver lahti', fn() { const s = K.o; s.kohver = (s.kohver || 0) + 1; G().fx('clank'); mina(['üksainus vasak saabas', 'kakskümmend paari sokke', 'kellegi täidetud orav', 'tühi, ainult vana pirukas'][s.kohver % 4]); if (s.kohver == 1) G().add(25, 'uurisid unustatud pagasit'); } });
          B(26, 0, 7.6, 28.4, .8, 8.6, 0x5a3820, true); B(26.3, .8, 7.9, 26.8, .86, 8.2, 0x2a2a2e); B(26.5, .86, 8, 26.6, .95, 8.1, 0xc8a040); B(27.5, .8, 7.8, 28, 1.02, 8.2, 0x17181a); B(27.55, 1.02, 7.9, 27.95, 1.1, 8, 0x17181a);
          const vana = K.inimene(juttu('vana raudteelane Heino', { age: 71, hair: 0xc8c8c8, beard: true, top: 0x2b3a5a }, ['olin siin enne rongiaega, naljaga', 'morse ei valeta', 'kadunud asjad ootavad aasta'], { x: 27.2, z: 9, a: PI, pose: 'seisab' }));
          K.tegu({ id: 'morse', x: 26.6, z: 6.8, r: 1.2, label: 'Toksi morset', fn() { G().fx('clank'); G().hiljem(.3, () => G().fx('clank')); G().say(vana, K.pick(['saatsid just: tooge õlut', 'Valga vastas: EI', 'see oli kolm punkti ja luksumine']), 2.8); if (!K.o.morse) { K.o.morse = 1; G().add(30, 'saatsid telegrammi'); } } });
          K.tegu({ id: 'telefon', x: 28, z: 6.8, r: 1.2, label: 'Võta toru', fn() { mina(K.pick(['halloo, siin pagas', 'keegi küsib oma orava järele', 'toru vaikib tähtsalt'])); } });
          B(23.6, .3, 5, 25.6, .42, 6.4, 0x8a5a2e, true); B(24.5, .42, 5.6, 24.7, 1.1, 5.8, 0x2a2a2e); const kang = K.mesh(new T.BoxGeometry(1.5, .08, .1), c(0x8a2e2a), 24.6, 1.14, 5.7); K.lahti(kang);
          let pumbab = 0; K.tick((dt, t) => { if (pumbab > 0) { pumbab -= dt; kang.rotation.z = Math.sin(t * 6) * .35; } });
          K.tegu({ id: 'dresiin', x: 24.6, z: 4.2, r: 1.2, label: 'Pumpa dresiini', fn() { pumbab = 4; G().fx('clank'); mina(K.pick(['ei liigu, rööpaid pole', 'biitseps sai tööd', 'järgmine peatus: sein'])); } });
          pilt(K, atlas, 'tabel', 27, 2.4, Z0 + .03, 2.2, 1.38, 0); pilt(K, atlas, 'pagas', 25, 2.8, Z1 - .03, 2.6, .57, PI);
        }
      }
    }
  });
}
