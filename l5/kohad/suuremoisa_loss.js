// Suuremõisa loss on Hiiumaa: the big yellow baroque manor with its mansard roof and two low wings, today a school; inside the haunted stairs, the hall and the library. Frame: +z out of the front door into the courtyard, +x south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, SIIN = [-102857, 61864, -1.232];
  const KOL = 0xe6bb55, VALGE = 0xf1ebda, KATUS = 0x8e4233, KIVI = 0x8d877a, PUU = 0x5a3a24, RAUD = 0x2e3034, KULD = 0xc9a03a;
  const abi = K => {
    const M = c => typeof c == 'number' ? K.mat(c) : c;
    const B = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, M(c), s);
    const nel = (m, p, uv = [0, 0, 1, 1]) => { const g = new T.BufferGeometry(), [a, b, c, d] = p, [u0, v0, u1, v1] = uv; g.setAttribute('position', new T.Float32BufferAttribute([...a, ...b, ...c, ...a, ...c, ...d], 3)); g.setAttribute('uv', new T.Float32BufferAttribute([u0, v0, u1, v0, u1, v1, u0, v0, u1, v1, u0, v1], 2)); g.computeVertexNormals(); K.mesh(g, M(m)); };
    // flat picture standing on a wall that looks at a
    const pilt = (m, x, y, z, a, w, h, uv) => { const c = Math.cos(a) * w / 2, s = Math.sin(a) * w / 2; nel(m, [[x - c, y, z + s], [x + c, y, z - s], [x + c, y + h, z - s], [x - c, y + h, z + s]], uv); };
    const toru = (x, y, z, r0, r1, h, c, n = 8) => K.mesh(new T.CylinderGeometry(r1, r0, h, n), M(c), x, y + h / 2, z);
    return { B, nel, pilt, toru, M };
  };
  let MA;
  const pildid = K => MA ||= K.tex(512, 256, g => {
    const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
    F('#f1ebda', 0, 0, 96, 192); F('#33424e', 9, 9, 78, 176); for (let i = 0; i < 3; i++) for (let j = 0; j < 6; j++) F((i + j) % 3 ? '#4a6272' : '#6d8898', 12 + i * 25, 12 + j * 29, 22, 26); F('#f1ebda', 7, 98, 82, 5);
    F('#f1ebda', 96, 0, 128, 256); F('#6a4428', 106, 10, 108, 246); F('#3a2414', 158, 10, 4, 246); for (const x of [114, 170]) for (const y of [22, 100, 178]) { F('#4e3019', x, y, 36, 66); F('#7a5232', x + 5, y + 5, 26, 56); } F('#d8b050', 150, 132, 6, 8); F('#d8b050', 165, 132, 6, 8);
    for (let i = 0; i < 2; i++) { const X = 224 + i * 112; F('#c9a03a', X, 0, 112, 160); F(i ? '#31402e' : '#3a2a30', X + 9, 9, 94, 142); F('#e3bf9a', X + 40, 34, 32, 40); F(i ? '#8a2430' : '#2c3e5e', X + 26, 74, 60, 77); F(i ? '#d8d4cc' : '#f4f0e4', X + 34, i ? 22 : 24, 44, i ? 18 : 16); F('#2a1a10', X + 47, 48, 5, 4); F('#2a1a10', X + 61, 48, 5, 4); F(i ? '#2a1a10' : '#9a4a40', X + 46, 64, 21, i ? 6 : 3); }
  });
  const UV = { aken: [0, .25, 96 / 512, 1], uks: [96 / 512, 0, 224 / 512, 1], m0: [224 / 512, .375, 336 / 512, 1], m1: [336 / 512, .375, 448 / 512, 1] };
  // hipped mansard: a steep lower slope, then a low one up to the ridge
  const katus = (A, x0, z0, x1, z1, y, h1, i1, h2, c = KATUS) => {
    const o = .5, r = (x0, z0, x1, z1, y) => [[x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0]], a = r(x0 - o, z0 - o, x1 + o, z1 + o, y), b = r(x0 + i1, z0 + i1, x1 - i1, z1 - i1, y + h1);
    for (let i = 0; i < 4; i++) A.nel(c, [a[i], a[(i + 1) % 4], b[(i + 1) % 4], b[i]]);
    const w = x1 - x0 - 2 * i1, d = z1 - z0 - 2 * i1, k = Math.min(w, d) / 2 - .05, t = r(x0 + i1 + k, z0 + i1 + k, x1 - i1 - k, z1 - i1 - k, y + h1 + h2);
    for (let i = 0; i < 4; i++) A.nel(c === KATUS ? 0x9d4c39 : c, [b[i], b[(i + 1) % 4], t[(i + 1) % 4], t[i]]);
  };
  const sein = (A, x0, z0, x1, z1, y, c = KOL) => { A.B(x0, -1.6, z0, x1, y, z1, c); A.B(x0 - .08, -1.6, z0 - .08, x1 + .08, .5, z1 + .08, KIVI); A.B(x0 - .25, y - .3, z0 - .25, x1 + .25, y + .06, z1 + .25, VALGE); };
  const aknad = (A, m, x0, z0, x1, z1, ys, h = 2.1, w = 1.15) => { const L = Math.hypot(x1 - x0, z1 - z0), n = Math.floor(L / 2.9), a = Math.atan2(z0 - z1, x1 - x0); for (let i = 0; i < n; i++) { const t = (i + .5) / n, x = x0 + (x1 - x0) * t + Math.sin(a) * .04, z = z0 + (z1 - z0) * t + Math.cos(a) * .04; for (const y of ys) A.pilt(m, x, y, z, a, w, h, UV.aken); } };
  const vark = (A, m) => {
    // main body, the bay at the back and the low annex
    sein(A, -26, -15, 23, 3, 9.6); katus(A, -26, -15, 23, 3, 9.6, 4.6, 2.4, 3.4);
    sein(A, -9.5, -19, 3, -15, 9.6); katus(A, -9.5, -19, 3, -10, 9.6, 3.6, 1.8, 2);
    sein(A, 23, -17, 30.8, -6.7, 4.4); katus(A, 23, -17, 30.8, -6.7, 4.4, 2.2, 1.6, 1.4);
    for (const [a, b] of [[-36.2, -23], [16.3, 29.5]]) { sein(A, a, -.9, b, 24.4, 4.6); katus(A, a, -.9, b, 24.4, 4.6, 3, 2, 2.2); }
    if (!m) return;
    const ys = [1.3, 5.6];
    aknad(A, m, -23, 3, -10.2, 3, ys); aknad(A, m, 3.6, 3, 16.3, 3, ys); aknad(A, m, 23, -15, 3, -15, ys); aknad(A, m, -9.5, -15, -26, -15, ys); aknad(A, m, 3, -19, -9.5, -19, ys); aknad(A, m, -26, -15, -26, -1, ys); aknad(A, m, 23, -1, 23, -6.7, ys); aknad(A, m, 30.8, -6.7, 30.8, -17, [1.2], 1.9); aknad(A, m, 30.8, -17, 23, -17, [1.2], 1.9);
    for (const [a, b] of [[-36.2, -23], [16.3, 29.5]]) { aknad(A, m, a, -.9, a, 24.4, [1.2], 2.2); aknad(A, m, b, 24.4, b, -.9, [1.2], 2.2); aknad(A, m, a, 24.4, b, 24.4, [1.2], 2.2); }
    // the middle of the front: white pilasters, pediment, door and steps
    A.B(-10.2, -1.6, 2.9, 3.6, 10.4, 3.35, 0xecc464);
    for (const x of [-10, -6.9, -5.3, -1.3, .3, 3.4]) A.B(x - .28, .5, 3.3, x + .28, 9.6, 3.55, VALGE);
    A.B(-10.5, 9.4, 2.9, 3.9, 9.9, 3.75, VALGE); A.nel(KOL, [[-10.3, 9.9, 3.6], [3.7, 9.9, 3.6], [-3.3, 13.4, 3.6], [-3.3, 13.4, 3.6]]);
    for (const s of [-1, 1]) A.nel(VALGE, s < 0 ? [[-10.6, 9.9, 3.7], [-3.3, 13.55, 3.7], [-3.3, 13.95, 3.7], [-10.6, 10.3, 3.7]] : [[-3.3, 13.55, 3.7], [4, 9.9, 3.7], [4, 10.3, 3.7], [-3.3, 13.95, 3.7]]);
    A.toru(-3.3, 10.4, 3.62, .8, .8, .1, VALGE, 16).rotation.x = H2;
    for (const x of [-8.45, 1.85]) for (const y of ys) A.pilt(m, x, y, 3.37, 0, 1.3, 2.3, UV.aken);
    A.pilt(m, -3.3, 5.6, 3.37, 0, 1.5, 2.6, UV.aken); A.pilt(m, -3.3, .5, 3.37, 0, 2.5, 4, UV.uks);
    A.B(-5.1, 4.55, 3.3, -1.5, 4.85, 4.1, VALGE);
    for (let i = 0; i < 3; i++) A.B(-6.2 + i * .3, -1, 3.3, -.4 - i * .3, .17 * (i + 1), 5.2 - i * .5, 0xb3ada0);
    // dormers, chimneys
    for (const x of [-19, -13, 7, 13]) { A.B(x - .8, 10.4, .6, x + .8, 12.1, 2.1, VALGE); A.pilt(m, x, 10.55, 2.14, 0, 1.1, 1.4, UV.aken); A.B(x - 1, 12.1, .2, x + 1, 12.4, 2.4, KATUS); }
    for (const x of [-18, -8, 2, 14]) { A.B(x - .6, 14, -7, x + .6, 19.4, -5.4, 0xe9e2d2); A.B(x - .75, 19.4, -7.15, x + .75, 19.7, -5.25, RAUD); }
    for (const s of [[-36.2, -.9], [-23, -.9], [16.3, -.9], [29.5, -.9], [-36.2, 24.4], [-23, 24.4], [16.3, 24.4], [29.5, 24.4], [-26, -15], [23, -15]]) A.B(s[0] - .3, .5, s[1] - .3, s[0] + .3, s[1] < 0 && (s[0] == -26 || s[0] == 23) ? 9.3 : 4.3, s[1] + .3, VALGE);
  };
  const ytle = (K, id, l, kes, s = 2.6) => { const n = K.o[id] = (K.o[id] || 0) + 1; K.G.say(kes || K.G.P, l[(n - 1) % l.length], s); return n; };
  const korra = (K, id, p, t) => { if (!K.o['p_' + id]) { K.o['p_' + id] = 1; K.G.add(p, t); } };
  function valis(K) {
    const A = abi(K), m = pildid(K), { B, toru } = A, maa = (x, z) => { const [X, Z] = K.linna(x, z); return K.G.W.ground(X, Z) - K.raam.y; };
    vark(A, m);
    for (const [a, b, c, d, h] of [[-26, -15, 23, 3, 10], [-9.5, -19, 3, -15, 10], [23, -17, 30.8, -6.7, 6], [-36.2, -.9, -23, 24.4, 7], [16.3, -.9, 29.5, 24.4, 7]]) K.takista(a, -2, b, c, h, d);
    K.uks(-3.3, 3.45, 0, { to: 'eeskoda', label: 'Astu lossi', w: 2.4 });
    // courtyard: gravel way, a round bed, lamps, two benches, the sign
    for (let z = 5; z < 33; z += 4) { const y = maa(-3.3, z + 2); B(-5, y - .3, z, -1.6, y + .03, z + 4, 0xbfae8a); }
    { const y = maa(-3.3, 17); toru(-3.3, y - .3, 17, 3, 3, .65, 0x9a9488, 14); toru(-3.3, y + .35, 17, 2.6, 2.4, .12, 0x5f8a3c, 14); for (let i = 0; i < 14; i++) { const a = i / 14 * PI * 2; toru(-3.3 + Math.sin(a) * 1.8, y + .4, 17 + Math.cos(a) * 1.8, .22, .1, .3, i % 2 ? 0xc23a4a : 0xf0d050, 6); } toru(-3.3, y + .4, 17, .25, .15, 1.3, 0xb3ada0); toru(-3.3, y + 1.7, 17, .5, .05, .5, 0xb3ada0); K.ring(-3.3, 17, 3.05, y - 1, y + 1.5); }
    for (const x of [-7, .4]) for (const z of [7, 26]) { const y = maa(x, z); toru(x, y, z, .09, .06, 2.6, RAUD); toru(x, y + 2.6, z, .2, .28, .4, 0xffe9a8, 6); toru(x, y + 3, z, .3, .02, .25, RAUD, 6); K.ring(x, z, .15, y - 1, y + 3); }
    for (const [x, a] of [[-10.5, H2], [3.9, -H2]]) { const y = maa(x, 17), s = Math.sin(a); B(x - .3, y + .38, 15.8, x + .3, y + .46, 18.2, PUU); B(x - s * .3 - .05, y + .46, 15.8, x - s * .3 + .05, y + 1.1, 18.2, PUU); for (const z of [16, 18]) B(x - .25, y - .2, z - .06, x + .25, y + .38, z + .06, RAUD); K.takista(x - .3, y - 1, 15.8, x + .3, y + .5, 18.2); K.iste(x, 17, a, { h: .46, y }); }
    { const x = 2.4, z = 30, y = maa(x, z); B(x - .06, y, z - .06, x + .06, y + 1.6, z + .06, RAUD); const s = K.silt('SUUREMÕISA LOSS\nkool, palun vaikselt', 2.2, .8, { bg: '#2e4a34', fg: '#f4ecd0' }); s.position.set(x, y + 1.9, z + .02); }
    const jaan = K.inimene({ x: -9, z: 8, y: maa(-9, 8), a: .5, nimi: 'majahoidja Peeter', jutt: ['loss on kollane, ära küsi miks', 'tunnid käivad, ära möirga', 'trepp kriuksub ka siis, kui kedagi pole', 'kakssada akent, mina pesen', 'krahvinna ehitas, mina rohin'], look: { top: 0x3c5a48, hat: 1, stache: 1, age: 63 } });
    K.tegu({ id: 'aknad', x: 3, z: 12, y: maa(3, 12), r: 1.8, label: 'Loe aknaid', fn: () => { const n = ytle(K, 'aknad', ['kakskümmend üks, kakskümmend kaks', 'keegi vaatas vastu', 'ülemisel korrusel on tuli', 'jäin sassi, alustan otsast']); if (n == 2) { K.G.say(jaan, 'seal pole kedagi', 2.4); korra(K, 'aken', 30, 'nägid aknas kedagi'); } } });
  }
  // ---------- inside
  const ruum = (K, x0, z0, x1, z1, H, c, p0, p1) => {
    const A = abi(K), { B } = A;
    K.pind(x0, z0, x1, z1, 0);
    for (let i = 0, x = x0; x < x1 - .01; i++, x += 1.5) for (let j = 0, z = z0; z < z1 - .01; j++, z += 1.5) A.nel((i + j) % 2 ? p0 : p1, [[x, 0, Math.min(z1, z + 1.5)], [Math.min(x1, x + 1.5), 0, Math.min(z1, z + 1.5)], [Math.min(x1, x + 1.5), 0, z], [x, 0, z]]);
    for (const [a, b, d, e] of [[x0, z1, x0, z0], [x0, z0, x1, z0], [x1, z0, x1, z1], [x1, z1, x0, z1]]) { A.nel(c, [[a, 0, b], [d, 0, e], [d, H, e], [a, H, b]]); }
    for (const [y, h, k] of [[0, .9, VALGE], [H - .35, .35, VALGE]]) { B(x0, y, z0, x1, y + h, z0 + .06, k); B(x0, y, z1 - .06, x1, y + h, z1, k); B(x0, y, z0, x0 + .06, y + h, z1, k); B(x1 - .06, y, z0, x1, y + h, z1, k); }
    A.nel(0xf4f0e2, [[x0, H, z0], [x1, H, z0], [x1, H, z1], [x0, H, z1]]);
    K.takista(x0 - .4, 0, z0 - .4, x1 + .4, H, z0); K.takista(x0 - .4, 0, z1, x1 + .4, H, z1 + .4); K.takista(x0 - .4, 0, z0, x0, H, z1); K.takista(x1, 0, z0, x1 + .4, H, z1);
    return A;
  };
  const lyhter = (A, x, y, z, H) => { A.toru(x, y + .5, z, .03, .03, H - y - .5, RAUD, 4); A.toru(x, y, z, .1, .35, .5, KULD); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2, X = x + Math.sin(a) * .9, Z = z + Math.cos(a) * .9; A.toru((X + x) / 2, y + .35, (Z + z) / 2, .03, .03, .06, KULD, 4); A.toru(X, y + .3, Z, .05, .11, .12, KULD, 6); A.toru(X, y + .42, Z, .05, .01, .28, 0xfff2c0, 5); } };
  function eeskoda(K) {
    const m = pildid(K), A = ruum(K, -12, -14.4, 6, 2.6, 9, 0xe9d9a8, 0x8a8478, 0xc9c2b0), { B } = A, G = () => K.G;
    A.pilt(m, -3.3, 0, 2.57, PI, 2.4, 3.8, UV.uks); K.uks(-3.3, 2.55, PI, { to: null, label: 'Mine õue', w: 2.2 });
    A.pilt(m, 5.95, 0, -4, -H2, 1.8, 3.2, UV.uks); K.uks(5.9, -4, -H2, { to: 'saal', label: 'Mine saali', w: 1.6 });
    A.pilt(m, -11.95, 0, .8, H2, 1.6, 3, UV.uks); K.uks(-11.9, .8, H2, { to: 'kogu', label: 'Mine raamatukokku', w: 1.4 });
    // the stairs along the north wall and the gallery at the back
    const Y = 4.5, trepp = z => Math.max(0, Math.min(Y, (-2 - z) / 9 * Y));
    K.pind(-12, -11, -9.4, -2, (x, z) => trepp(z)); K.pind(-12, -14.4, 6, -11, Y);
    for (let i = 0; i < 18; i++) { const z = -2 - i * .5, y = (i + 1) * .25; B(-11.96, 0, z - .5, -9.4, y, z, i % 2 ? 0x6e4a2e : 0x7a5434); B(-11.2, y, z - .5, -10.2, y + .012, z, 0x8a2a30); }
    for (let i = 0; i < 9; i++) { const z = -2 - i, y = trepp(z - 1); K.takista(-9.45, 0, z - 1, -9.3, y + .9, z - .15); B(-9.42, trepp(z - .5), z - .55, -9.32, trepp(z - .5) + 1, z - .45, VALGE); B(-9.46, trepp(z - .5) + 1, z - 1, -9.3, trepp(z - .5) + 1.08, z, PUU); }
    B(-9.4, Y - .25, -14.4, 6, Y, -11, 0x7a5434); B(-9.4, Y + 1, -11.08, 6, Y + 1.1, -10.96, PUU); for (let x = -9.2; x < 6; x += .7) B(x - .05, Y, -11.06, x + .05, Y + 1, -10.98, VALGE); K.takista(-9.45, Y - .2, -11.1, 6, Y + 1.3, -10.95);
    for (const x of [-9.3, -3.3, 2.7]) { A.toru(x, 0, -11.2, .22, .2, Y - .25, VALGE, 10); K.ring(x, -11.2, .26, 0, Y - .5); }
    for (const [x, u] of [[-6, UV.m0], [-.5, UV.m1]]) A.pilt(m, x, Y + 1, -14.36, 0, 1.6, 2.3, u);
    A.pilt(m, 3.8, Y, -14.36, 0, 1.4, 2.8, UV.uks); A.pilt(m, 5.95, 2, 0, -H2, 1.4, 2, UV.m1);
    lyhter(A, -3.3, 5.6, -5, 9); K.valgus(-3.3, 5.3, -5, 0xffe6b0, 9, 20); K.valgus(-3, 7.2, -12.6, 0xbcd0ff, 4, 10);
    // the ghost: a pale lady who drifts along the gallery when called
    const vaim = new T.Group(), vm = new T.MeshBasicMaterial({ color: 0xdfeaff, transparent: true, opacity: .42, depthWrite: false });
    for (const [g, y] of [[new T.ConeGeometry(.5, 1.5, 10), .75], [new T.SphereGeometry(.2, 10, 8), 1.6], [new T.ConeGeometry(.3, .3, 8), 1.82]]) { const q = new T.Mesh(g, vm); q.position.y = y; vaim.add(q); }
    vaim.visible = false; vaim.position.set(0, Y, -12.8); K.g.add(vaim); K.lahti(vaim);
    let v = 0; K.tick((dt, t) => { v = Math.max(0, v - dt); vaim.visible = v > 0; if (v > 0) { vaim.position.x = -1.5 + Math.cos(v * .7) * 4; vaim.position.y = Y + .15 + Math.sin(t * 2) * .08; vm.opacity = Math.min(.42, v * .2, (7 - v) * .3 + .05); } });
    const valvur = K.inimene({ x: 3, z: -1, a: -H2 - .5, nimi: 'koristaja Helgi', pose: 'seisab', jutt: ['jalad puhtaks', 'trepil ei joosta, ka mitte vanad mehed', 'kummitus on koristusgraafikus reedel', 'põrand on märg, ole inimene'], look: { top: 0x46688a, woman: true, hair: 0xb0b0b0, age: 58 } });
    K.tegu({ id: 'vaim', x: -7.5, z: -3, r: 1.8, label: 'Hüüa kummitust', fn: () => { v = 7; G().say(G().P, 'HALLOOO, KRAHVINNA', 2); G().hiljem(2.2, () => G().say(valvur, ytle(K, 'vastus', ['ära ärata, ta on pahur', 'näed, tuli. mina ei näe', 'ta otsib oma võtmeid']) && 'ta käib seal ülal', 2.4)); korra(K, 'vaim', 120, 'kutsusid lossikummituse välja'); } });
    K.tegu({ id: 'kriuks', x: -10.7, z: -1, r: 1.3, label: 'Kuula treppi', fn: () => { G().fx('clank'); ytle(K, 'kriuks', ['KRIUUUKS', 'keegi astus sinu järel', 'viies aste ohkas', 'Torja kaal, trepp teab']); } });
    K.tegu({ id: 'ukske', x: 3.8, z: -13, y: Y, r: 1.6, label: 'Koputa vanale uksele', fn: () => { G().fx('clank'); v = 7; const n = ytle(K, 'uks', ['kop kop. vastu koputati', 'lukus. seestpoolt', '"tunnid käivad," sosistas uks']); if (n == 1) korra(K, 'uksk', 60, 'koputasid kummituse uksele'); } });
    K.tegu({ id: 'portree', x: -6, z: -13, y: Y, r: 1.4, label: 'Vaata portreed', fn: () => ytle(K, 'portree', ['silmad käivad järele', 'vanaisa nägu, parukaga', 'ta teab, mis sa eile tegid']) });
  }
  function saal(K) {
    const m = pildid(K), A = ruum(K, 6, -14.4, 22.6, 2.6, 7.5, 0xf0d27e, 0x8d6b48, 0x9c7a54), { B } = A, G = () => K.G;
    A.pilt(m, 6.04, 0, -4, H2, 1.8, 3.2, UV.uks); K.uks(6.1, -4, H2, { to: 'eeskoda', label: 'Mine tagasi', w: 1.6 });
    for (const x of [9, 13, 17, 21]) { A.pilt(m, x, 1.1, -14.36, 0, 1.6, 3.6, UV.aken); A.pilt(m, x, 1.1, 2.56, PI, 1.6, 3.6, UV.aken); for (const s of [-1, 1]) { B(x + s * .95 - .18, 1, -14.38, x + s * .95 + .18, 4.9, -14.25, 0x8a2a30); B(x + s * .95 - .18, 1, 2.44, x + s * .95 + .18, 4.9, 2.56, 0x8a2a30); } }
    for (const [z, u] of [[-10, UV.m0], [-6, UV.m1], [-2, UV.m0]]) A.pilt(m, 22.55, 2, z, -H2, 1.6, 2.3, u);
    lyhter(A, 14, 5, -6, 7.5); K.valgus(14, 4.7, -6, 0xffe2a8, 11, 20); K.valgus(20, 4, -11, 0xfff0d0, 5, 12);
    // grand piano, chairs along the walls, the coffee table
    B(18.6, .75, -12.8, 20.8, 1.1, -10.6, 0x14141a); B(19, .75, -13.6, 20.2, 1.1, -12.8, 0x14141a); B(18.7, .8, -10.6, 20.7, .9, -10.3, 0xf4f0e4); for (let i = 0; i < 12; i++) B(18.8 + i * .16, .9, -10.6, 18.86 + i * .16, .93, -10.42, 0x111114); for (const [x, z] of [[18.8, -10.8], [20.6, -10.8], [19.6, -13.3]]) B(x - .08, 0, z - .08, x + .08, .75, z + .08, 0x14141a); B(19.2, 0, -9.8, 20.2, .46, -9.4, 0x8a2a30); K.takista(18.6, 0, -13.6, 20.8, 1.2, -10.3);
    for (const x of [9, 11, 13, 15, 17, 19]) { K.asi('tool', x, 1.7, PI, {}); K.iste(x, 1.7, PI, { h: .46 }); }
    B(7.2, 0, -13.6, 9.4, .9, -12.6, 0xf4f1e8); A.toru(7.9, .9, -13.1, .18, .14, .45, KULD); A.toru(7.9, 1.35, -13.1, .08, .02, .15, KULD); for (let i = 0; i < 4; i++) A.toru(8.4 + i * .25, .9, -13, .05, .07, .1, 0xf8f6f0, 7); K.takista(7.2, 0, -13.6, 9.4, 1, -12.6);
    const op = K.inimene({ x: 17.3, z: -10, a: .9, nimi: 'muusikaõpetaja Liis', jutt: ['klaver on häälest ära, sina ka', 'siin peeti balle, nüüd aktuseid', 'parkett on vanem kui su opel', 'laulge, aga vaiksemalt'], look: { top: 0x6a2a4a, woman: true, hair: 0x5a3018, glasses: 1, age: 39 } });
    K.tegu({ id: 'klaver', x: 19.7, z: -8.8, r: 1.4, label: 'Mängi klaverit', fn: () => { G().fx('choir'); ytle(K, 'klaver', ['PLIM PLIM PLÖNN', 'kirbuvalss, kahe näpuga', 'see oli Hiiu hümn, vist']); G().hiljem(2, () => G().say(op, 'aitäh. aitab', 2.2)); korra(K, 'klaver', 60, 'andsid lossis kontserdi'); } });
    K.tegu({ id: 'valss', x: 14, z: -6, r: 2.4, label: 'Tantsi valssi', fn: () => { G().cheer(G().P); ytle(K, 'valss', ['üks kaks kolm, üks kaks põrand', 'keerutan üksi, väärikalt', 'keegi hoidis käest. kedagi polnud']); korra(K, 'valss', 50, 'tantsisid balli saalis'); } });
    K.tegu({ id: 'kohv', x: 8.3, z: -11.8, r: 1.4, label: 'Joo aktusekohvi', fn: () => { G().fx('gulp'); ytle(K, 'kohv', ['õpetajate kohv, kange', 'kolmas tass, näen krahvinnat', 'maitseb nagu lapsevanemate koosolek']); } });
    K.tegu({ id: 'maal', x: 21, z: -6, r: 1.4, label: 'Uuri maali', fn: () => ytle(K, 'maal', ['härra näeb välja nagu Kak pühapäeval', 'parukas on parem kui minu juuksed', 'raam on kallim kui meie auto']) });
  }
  function kogu(K) {
    const m = pildid(K), A = ruum(K, -25.6, -14.4, -12, 2.6, 5, 0xbfcab0, 0x7a5a3a, 0x86653f), { B } = A, G = () => K.G;
    A.pilt(m, -12.04, 0, .8, -H2, 1.6, 3, UV.uks); K.uks(-12.1, .8, -H2, { to: 'eeskoda', label: 'Mine tagasi', w: 1.4 });
    for (const x of [-22.5, -18.5, -14.5]) A.pilt(m, x, 1.1, 2.56, PI, 1.4, 2.7, UV.aken);
    for (const x of [-23.5, -21, -18.5, -16]) K.asi('raamaturiiul', x, -14, 0, {});
    for (const z of [-11, -8.5, -6]) K.asi('raamaturiiul', -25.2, z, H2, {});
    K.asi('laud', -18.5, -6, 0, {}); for (const [x, z, a] of [[-19.9, -6, H2], [-17.1, -6, -H2]]) { K.asi('tool', x, z, a, {}); K.iste(x, z, a, { h: .46 }); }
    A.toru(-18.3, .78, -6, .14, .14, .2, 0xd8d4cc); A.toru(-18.9, .78, -5.8, .05, .07, .09, 0xf8f6f0);
    A.toru(-14, 0, -12, .25, .1, .9, PUU); const gl = K.mesh(new T.SphereGeometry(.42, 12, 9), K.mat(0x3a78a8), -14, 1.3, -12), maad = new T.Group(); for (const [x, y, z] of [[.3, .15, .25], [-.25, -.1, .3], [.1, .3, -.28], [-.3, .2, -.2]]) { const q = new T.Mesh(new T.SphereGeometry(.16, 6, 5), K.mat(0x5f8a3c)); q.position.set(x, y, z); maad.add(q); } maad.position.copy(gl.position); K.g.add(maad); K.lahti(maad); K.ring(-14, -12, .45, 0, 1.6);
    let p = 0; K.tick(dt => { if (p > 0) { p -= dt; maad.rotation.y += dt * p * 2; } });
    K.valgus(-18.5, 3.6, -6, 0xfff0d0, 9, 16);
    const rk = K.inimene({ x: -16.5, z: -9.5, a: -.6, nimi: 'raamatukoguhoidja Õie', jutt: ['sosinal. see on ka saarel reegel', 'krahvinnast on kolm raamatut, kõik väljas', 'trahv on kaks eurot, kummitusel kolmsada', 'teed on, küpsis sai otsa'], look: { top: 0x7a6a4a, woman: true, hair: 0xd0d0d0, glasses: 1, age: 67 } });
    K.tegu({ id: 'tee', x: -18.3, z: -4.6, r: 1.3, label: 'Joo pärnaõietee', fn: () => { G().fx('gulp'); ytle(K, 'tee', ['soe. peaaegu kaine tunne', 'pärn oma õuest', 'tilk mett, ei midagi muud']); } });
    K.tegu({ id: 'raamat', x: -22, z: -12.4, r: 1.6, label: 'Loe raamatut', fn: () => { ytle(K, 'raamat', ['"trepil käib öösel hall daam"', '"hiidlane ei valeta, ta jätab rääkimata"', '"mõisas oli sada tuba ja üks peldik"', 'pilte pole, panen tagasi'], null, 3); korra(K, 'raamat', 40, 'lugesid lossi lugu'); } });
    K.tegu({ id: 'gloobus', x: -14, z: -10.6, r: 1.3, label: 'Keeruta gloobust', fn: () => { p = 3; ytle(K, 'gloobus', ['Hiiumaa on siin, täpike', 'mandrit ei leia, hea', 'sõrm jäi Austraaliale']); G().hiljem(3.2, () => G().say(rk, 'ettevaatlikult, ta on vana', 2.2)); } });
  }
  Koht({
    id: 'suuremoisa_loss', nimi: 'Suuremõisa loss', x: SIIN[0], z: SIIN[1], a: SIIN[2], r: 50, kaugus: 700, etak: [151180], takso: [-102900, 61859, -1.232],
    valis, kauge(K) { World.ground(SIIN[0], SIIN[1]); vark(abi(K)); },
    sees: { eeskoda: { h: 9, tee: eeskoda }, saal: { h: 7.5, tee: saal }, kogu: { h: 5, tee: kogu } }, tapp: []
  });
}
