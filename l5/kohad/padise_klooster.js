// Padise klooster: grey limestone ruin of a Cistercian abbey: tall church wing with pointed windows, broken wings round a trapezoid courtyard, square gate tower with a wooden stair to the top, cellar with one pillar. Frame: the middle of the walls, +x east-ish.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, KV = 0x8d897c, PU = 0x7a5432, TU = 0x4a2f1c, MU = 0x1c1a18, KA = 0xaaa491;
  let MK;
  const kivi = K => MK ||= (() => {
    let s = 11; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    const m = K.tex(256, 256, g => { g.fillStyle = '#9c988a'; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 16; j++) { let x = -r() * 30; while (x < 256) { const w = 18 + r() * 34, v = r(), c = v < .1 ? [150, 128, 100] : v < .4 ? [142, 141, 132] : [182, 178, 164], q = r() * 22 - 11; g.fillStyle = `rgb(${c.map(k => k + q | 0).join()})`; g.fillRect(x, j * 16 + 1, w - 2, 13 + r() * 2); if (x + w > 256) g.fillRect(x - 256, j * 16 + 1, w - 2, 14); x += w; } } });
    m.map.wrapS = m.map.wrapT = T.RepeatWrapping; m.map.repeat.set(.25, .25); m.side = T.DoubleSide; return m;
  })();
  // flat shapes: a triangle or four corners, uv in metres
  const nel = (K, m, ...p) => { const q = p.length == 3 ? [p[0], p[1], p[2]] : [p[0], p[1], p[2], p[0], p[2], p[3]], g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.flat(), 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.flatMap(v => [v[0] + v[2], v[1] + v[2] * .3]), 2)); g.computeVertexNormals(); return K.mesh(g, typeof m == 'number' ? K.mat(m) : m); };
  // pointed window or door drawn on a wall: x, y, z on the wall face, a the way it looks
  const teravik = (K, x, y, z, a, w, h, col = MU, d = .04, raam = 1) => {
    const c = Math.cos(a), s = Math.sin(a), p = (u, v, e) => [x + u * c + s * e, y + v, z - u * s + c * e], yk = h - w * .9, kuju = (w, lisa, e, col, y0) => { const l = [[-w / 2, y0], [w / 2, y0], [w / 2, yk], [w * .3, yk + w * .55], [0, h + lisa], [-w * .3, yk + w * .55], [-w / 2, yk]]; for (let i = 1; i < l.length - 1; i++) nel(K, col, p(...l[0], e), p(...l[i], e), p(...l[i + 1], e)); };
    if (raam) kuju(w + .3, .22, d - .012, KA, -.12); kuju(w, 0, d, col, 0);
  };
  // a wall from a to b: openings [at, width, top] go through, the top is broken when rag > 0
  const muur = (K, x0, z0, x1, z1, h, o = {}) => {
    const { t = 1, ava = [], rag = 0, y = 0, m = kivi(K), seed = 1 } = o, L = Math.hypot(x1 - x0, z1 - z0), a = Math.atan2(-(z1 - z0), x1 - x0), ux = (x1 - x0) / L, uz = (z1 - z0) / L;
    let s = seed * 977 + 13; const r = () => (s = s * 16807 % 2147483647) / 2147483647, P = q => [x0 + ux * q, z0 + uz * q];
    const osa = (q0, q1, y0, y1, solid = true) => { if (q1 - q0 < .05 || y1 - y0 < .05) return; const [x, z] = P((q0 + q1) / 2); K.kastR(x, z, a, (q1 - q0) / 2, t / 2, y + y0, y + y1, m, solid); };
    const run = (q0, q1) => { if (!rag) return osa(q0, q1, -1, h); for (let q = q0; q < q1 - .01;) { const w = Math.min(q1 - q, 1.4 + r() * 2.2), k = h - r() * rag; osa(q, q + w, -1, k); if (r() < .45) osa(q + w * .2, q + w * .65, k, k + .25 + r() * .5, false); q += w; } };
    let q = 0; for (const [at, w, top = 2.6] of ava) { run(q, at - w / 2); osa(at - w / 2, at + w / 2, top, Math.max(top + .5, h - rag * .6), false); q = at + w / 2; } run(q, L);
  };

  Koht({
    id: 'padise_klooster', nimi: 'Padise klooster', x: -33966, z: 22526, a: .285, r: 48, kaugus: 420, etak: [515038, 9331886], takso: [-33934, 22513, -1.9],
    valis(K) {
      const G = () => K.G, o = K.o, M = c => K.mat(c), m = kivi(K), kast = (x0, y0, z0, x1, y1, z1, mt = m, solid = true) => K.box(x0, y0, z0, x1, y1, z1, typeof mt == 'number' ? M(mt) : mt, solid);
      const heli = n => G()?.varu?.helid?.mangi(n, G().P?.p?.x, G().P?.p?.z, .8);
      // the ground falls to the west: the height at x, z, and a strip laid on it
      const maa = (x, z) => K.G?.W?.ground ? K.G.W.ground(...K.linna(x, z)) - K.g.position.y : 0, vaip = (c, A, B, C, D, n, m, lift) => { const p = (u, v) => { const x = (A[0] + (B[0] - A[0]) * u) * (1 - v) + (D[0] + (C[0] - D[0]) * u) * v, z = (A[1] + (B[1] - A[1]) * u) * (1 - v) + (D[1] + (C[1] - D[1]) * u) * v; return [x, maa(x, z) + lift, z]; }; for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) nel(K, c, p(i / n, j / m), p((i + 1) / n, j / m), p((i + 1) / n, (j + 1) / m), p(i / n, (j + 1) / m)); };
      // ---- the church: north wing, two storeys high, steep gables, low plank roof
      muur(K, -8, -24.4, 26, -24.4, 13, { t: 1.2 }); muur(K, -8, -11.6, 26, -11.6, 13, { t: 1.2 }); muur(K, -7.4, -24, -7.4, -12, 13, { t: 1.2 }); muur(K, 25.4, -24, 25.4, -12, 13, { t: 1.2 });
      for (const [x, s] of [[-8.02, -1], [26.02, 1]]) { nel(K, m, ...(s > 0 ? [[x, 13, -11], [x, 13, -25], [x, 17.4, -18]] : [[x, 13, -25], [x, 13, -11], [x, 17.4, -18]])); teravik(K, x, 6, -18, s * H2, 2.4, 6.4); teravik(K, x, 13.6, -18, s * H2, .8, 2); }
      nel(K, 0x4c4038, [-8.2, 17.2, -18], [26.2, 17.2, -18], [26.2, 12.9, -25.4], [-8.2, 12.9, -25.4]); nel(K, 0x55473d, [-8.2, 12.9, -10.6], [26.2, 12.9, -10.6], [26.2, 17.2, -18], [-8.2, 17.2, -18]);
      for (let i = 0; i < 4; i++) { const x = -3.5 + i * 8.2; teravik(K, x, 5.2, -25.02, PI, 1.9, 6.6); teravik(K, x, 1.2, -25.02, PI, .5, 1.3); if (i != 1) teravik(K, x, 5.6, -10.98, 0, 1.7, 6); }
      for (let i = 0; i < 5; i++) { const x = -7.6 + i * 8.2; kast(x - .55, -.5, -25.9, x + .55, 8, -25); nel(K, KA, [x + .55, 9.6, -25], [x - .55, 9.6, -25], [x - .55, 8, -25.9], [x + .55, 8, -25.9]); }
      // the tiny ridge turret, the Cistercians were not allowed a real one
      kast(8.3, 16.8, -18.7, 9.7, 18.6, -17.3, m, false); for (const [a, b] of [[[8.1, 18.6, -17.1], [9.9, 18.6, -17.1]], [[9.9, 18.6, -17.1], [9.9, 18.6, -18.9]], [[9.9, 18.6, -18.9], [8.1, 18.6, -18.9]], [[8.1, 18.6, -18.9], [8.1, 18.6, -17.1]]]) nel(K, 0x3a302a, a, b, [9, 20.8, -18]);
      teravik(K, 8, 0, -10.98, 0, 2.2, 3.4, TU);
      K.uks(8, -10.9, 0, { to: 'kirik', label: 'Astu kirikusse', w: 2 });
      // ---- east and south wings: broken walls with windows, arches into the courtyard
      muur(K, 26, -11, 29.3, 17.3, 8, { rag: 3, seed: 2 }); muur(K, 29.3, 17.5, 3, 21.9, 7, { rag: 2.6, seed: 3 }); muur(K, 3, 21.9, 1.2, 10.4, 6, { rag: 3, seed: 4 });
      muur(K, 1.1, 10.2, 18, 7.4, 5.4, { seed: 5, ava: [[13.6, 2, 3.2]] }); muur(K, 18, 7.4, 16.5, -11, 5.4, { rag: 1.6, seed: 6, ava: [[4, 2.2, 3.4], [9, 2.2, 3.4], [14, 2.2, 3.4]] });
      muur(K, 18, 7.4, 29.2, 17.2, 6, { rag: 2.5, seed: 7, ava: [[7, 1.8, 3]] });
      const pind = (x0, z0, x1, z1, y, a, list) => { for (const [k, h] of list) teravik(K, x0 + (x1 - x0) * k, y, z0 + (z1 - z0) * k, a, 1, h); };
      pind(26.55, -11, 29.85, 17.3, 1.6, H2 - .117, [[.18, 2.4], [.42, 2.4], [.66, 2.4], [.88, 2.4]]); pind(29.4, 18, 3.1, 22.4, 1.5, .165, [[.14, 2.2], [.34, 2.2], [.56, 2.2], [.78, 2.2]]);
      for (const k of [.12, .34]) teravik(K, 1.1 + 16.9 * k - .09, 2.4, 10.2 - 2.8 * k - .52, PI + .165, .8, 1.8);
      // the cellar stair under the south wing
      teravik(K, 8.93, 0, 8.37, -2.975, 1.6, 2.6, MU, .06); kast(7.6, -.3, 7.6, 10.3, .08, 8.4, 0x6a665c, false);
      K.uks(8.9, 8.2, -2.975, { to: 'kelder', label: 'Kolla keldris', w: 1.6 });
      // ---- west wing: low, the gate with the raised portcullis leads into the courtyard
      muur(K, -9.6, -8.6, -5.9, 12.4, 4.4, { rag: 2.4, seed: 8, ava: [[10.2, 3, 3.6]] }); muur(K, -1.4, -9.2, -.2, 12.2, 3.6, { rag: 1.8, seed: 9, ava: [[10.6, 3, 3.6]] }); muur(K, -5.9, 12.6, -.2, 12.3, 3.4, { rag: 1.6, seed: 10 });
      for (let i = 0; i < 6; i++) kast(-9.1 + i * .06, 2.9, .2 + i * .5, -9 + i * .06, 3.7, .28 + i * .5, 0x3a3632, false);
      // grass of the courtyard and the gravel way in
      vaip(0x66733f, [-1, 9.9], [17.8, 6.9], [16.3, -11], [-1.2, -10.8], 5, 5, .05); vaip(0xb0a890, [-22, 3.4], [8, .6], [8, -1.6], [-22, .6], 12, 1, .09); vaip(0xb0a890, [7, -.5], [9.6, -.5], [9, -10.8], [7, -10.8], 1, 4, .1);
      // the well and a bench
      K.cyl && (() => { const s = new T.CylinderGeometry(.9, 1, .9, 10, 1, true); K.mesh(s, m, 4, .45, 3); K.mesh(new T.CircleGeometry(.85, 10).rotateX(-H2), M(0x14202a), 4, .5, 3); K.ring(4, 3, 1, 0, 1.1); })();
      for (const x of [3, 5]) kast(x - .08, 0, 2.95, x + .08, 2.3, 3.05, TU, false); kast(2.9, 2.2, 2.9, 5.1, 2.35, 3.1, TU, false);
      { const y = maa(13.3, 3.85); kast(12.2, y + .4, 3.6, 14.4, y + .48, 4.1, PU, false); for (const x of [12.3, 14.2]) kast(x, y - .2, 3.65, x + .1, y + .4, 4.05, TU, false); K.takista(12.2, y, 3.6, 14.4, y + .45, 4.1); K.iste(13.3, 3.85, PI, { h: .48, y }); }
      // ---- the gate tower and the wooden stair round three of its sides
      K.box(-21, -1, -35, -11, 18, -25, m); teravik(K, -16, 0, -24.98, 0, 2.8, 4.2); for (const y of [6.5, 12]) teravik(K, -16, y, -24.98, 0, .7, 1.8);
      for (const [x, z, a] of [[-21.02, -30, -H2], [-16, -35.02, PI], [-10.98, -30, H2]]) teravik(K, x, 13.6, z, a, .9, 2);
      for (let i = 0; i < 10; i++) { const q = i * 1.08; if (i % 2 == 0) { kast(-21 + q, 18, -35, -20.2 + q, 19.1, -34.6); kast(-21 + q, 18, -25.4, -20.2 + q, 19.1, -25); kast(-21, 18, -35 + q, -20.6, 19.1, -34.2 + q); if (q < 7.5) kast(-11.4, 18, -35 + q, -11, 19.1, -34.2 + q); } }
      for (const [x0, z0, x1, z1] of [[-21, -35.15, -11, -35], [-21, -25, -11, -24.85], [-21.15, -35, -21, -25], [-11, -35, -10.85, -26.7]]) K.takista(x0, 18, z0, x1, 19.2, z1);
      K.pind(-22.5, -35.1, -21, -25, (x, z) => (-25 - z) * .6); K.pind(-22.5, -36.6, -21, -35, 6);
      K.pind(-21, -36.6, -11, -35, x => 6 + (x + 21) * .6); K.pind(-11, -36.6, -9.5, -35, 12);
      K.pind(-11, -35, -9.5, -25, (x, z) => 12 + (z + 35) * .6); K.pind(-11.1, -26.6, -9.5, -25, 18);
      const aste = (x, y, z, w, d) => kast(x - w / 2, y - .12, z - d / 2, x + w / 2, y, z + d / 2, PU, false), post = (x, y, z) => { kast(x - .06, y, z - .06, x + .06, y + 1.05, z + .06, TU, false); };
      for (let i = 0; i < 20; i++) { const q = i * .5 + .25; aste(-21.75, q * .6 + .12, -25 - q, 1.5, .48); aste(-21 + q, 6.12 + q * .6, -35.75, .48, 1.5); aste(-10.25, 12.12 + q * .6, -35 + q, 1.5, .48); }
      for (const [x, y, z] of [[-21.75, 6, -35.8], [-10.25, 12, -35.8], [-10.25, 18, -25.8]]) { aste(x, y, z, 1.55, 1.6); kast(x - .1, -1, z - .1, x + .1, y - .1, z + .1, TU, false); }
      for (let i = 0; i <= 8; i++) { const q = i * 1.25, y = q * .6; post(-22.5, y, -25 - q); post(-21 + q, 6 + y, -36.5); post(-9.5, 12 + y, -35 + q); }
      for (let i = 0; i < 16; i++) { const q = i * .625 + .312, y = q * .6; K.takista(-22.65, y - .3, -25 - q - .32, -22.5, y + 1.2, -25 - q + .32); K.takista(-21 + q - .32, 5.7 + y, -36.75, -21 + q + .32, 7.2 + y, -36.6); K.takista(-9.5, 11.7 + y, -35 + q - .32, -9.35, 13.2 + y, -35 + q + .32);
        kast(-22.55, y + .95, -25 - q - .33, -22.45, y + 1.05, -25 - q + .33, TU, false); kast(-21 + q - .33, 6.95 + y, -36.55, -21 + q + .33, 7.05 + y, -36.45, TU, false); kast(-9.55, 12.95 + y, -35 + q - .33, -9.45, 13.05 + y, -35 + q + .33, TU, false); }
      K.takista(-22.65, 5, -36.75, -22.5, 7.2, -35); K.takista(-22.65, 5, -36.75, -21, 7.2, -36.6); K.takista(-11, 11, -36.75, -9.35, 13.2, -36.6); K.takista(-9.5, 11, -36.75, -9.35, 13.2, -35); K.takista(-11.1, 17, -25, -9.35, 19.2, -24.85); K.takista(-9.5, 17, -26.6, -9.35, 19.2, -25);
      // ---- people and things
      const giid = K.inimene({ x: -13, z: -.2, y: maa(-13, -.2), a: 1.2, nimi: 'giid Kalle', pose: 'seisab', jutt: ['tsistertslased. vaikisid palju', 'munkadel polnud torni lubatud. ehitati värav', 'kelder on all, julged minna v', 'trepp viib torni. ära loe valjusti', 'sada aastat ehitati. nagu su remont'], look: { top: 0x4a5a6a, hair: 0x9a8a7a, glasses: 1, age: 52 } });
      K.tegu({ id: 'kaev', x: 4, z: 4.6, r: 1.4, label: 'Viska münt kaevu', fn: () => { const g = G(); if (!g.maksa?.(1)) return g.say(g.P, 'münti pole', 2); heli('klirin'); g.say(g.P, K.pick(['soov: opel käima', 'ei kostnud plartsu', 'soovisin külma õlut']), 2.4); if (!o.kaev) { o.kaev = 1; g.add(60, 'viskasid mündi kaevu'); } } });
      K.tegu({ id: 'varav', x: -16, z: -23.8, y: maa(-16, -23.8), r: 1.5, label: 'Koputa väravale', fn: () => { const g = G(); g.say(g.P, K.pick(['kinni. mungad magavad', 'kop kop. vaikus', 'võti jäi abtile']), 2.4); } });
      K.tegu({ id: 'vars', x: -12, z: 2, y: maa(-12, 2), r: 1.6, label: 'Imetle varemeid', fn: () => { const g = G(); g.say(g.P, K.pick(['küll on vana', 'keegi unustas katuse', 'paekivi, ilus paekivi']), 2.4); g.hiljem?.(2, () => g.say(giid, 'need on konserveeritud. nagu su kurgid', 2.6)); if (!o.ime) { o.ime = 1; g.add(40, 'imetlesid kloostrit'); } } });
      K.tegu({ id: 'huika', x: -16, z: -30, y: 18, r: 3.5, label: 'Huika tornist', fn: () => { const g = G(); g.say(g.P, 'PADISE! MA OLEN ÜLEVAL!', 2.6); g.fx?.('choir'); g.hiljem?.(2.4, () => g.say(g.P, '...üleval ... al ... al', 2)); if (!o.torn) { o.torn = 1; g.add(150, 'ronisid kloostri torni'); } } });
      K.tegu({ id: 'vaade', x: -19, z: -27, y: 18, r: 2.5, label: 'Vaata kaugele', fn: () => { const g = G(), p = g.P.p; const q = g.P.sc = { x: p.x, y: p.y, z: p.z, face: g.P.face, pose: m => m.armR?.rotation.set(-2.3, 0, -.35), out: [p.x, p.y, p.z, g.P.face], k: 0, vaade: (cam, dt) => { q.k += dt * .25; cam.position.set(p.x, p.y + 3.4, p.z); cam.lookAt(p.x + Math.sin(q.k + 2) * 40, p.y - 3, p.z + Math.cos(q.k + 2) * 40); } }; g.say(g.P, K.pick(['näen lehma', 'meri v. ei, põld', 'sealt me tulime']), 3); } });
      K.tegu({ id: 'vaadeara', x: -19, z: -27, y: 18, sc: 1, label: 'Lõpeta vaatamine', on: () => !!G()?.P?.sc?.vaade, fn: () => { G().P.sc = null; } });
    },
    kauge(K) {
      World.ground(-33966, 22526); const b = (x0, y0, z0, x1, y1, z1) => K.box(x0, y0, z0, x1, y1, z1, K.mat(0x9a968a), false);
      b(-8, 0, -25, 26, 13, -11); b(-21, 0, -35, -11, 19, -25); b(26, 0, -11, 29, 6, 18); b(3, 0, 19, 29, 6, 22); b(-9, 0, -9, -6, 3, 12);
      nel(K, 0x4c4038, [-8, 17.2, -18], [26, 17.2, -18], [26, 12.9, -25.4], [-8, 12.9, -25.4]); nel(K, 0x55473d, [-8, 12.9, -10.6], [26, 12.9, -10.6], [26, 17.2, -18], [-8, 17.2, -18]);
    },
    sees: {
      kirik: { h: 9, valgus: { taevas: 0xeee8d8, maa: 0x6a6254 }, tee(K) {
        const G = () => K.G, o = K.o, m = kivi(K), M = c => K.mat(c), W = K.mat(0xdcd6c4, { emissive: 0x25231e }), x0 = -4, x1 = 20, z0 = -24, z1 = -11.4;
        const kast = (a, b, c, d, e, f, mt, solid = true) => K.box(a, b, c, d, e, f, typeof mt == 'number' ? M(mt) : mt, solid), heli = n => G()?.varu?.helid?.mangi(n, G().P?.p?.x, G().P?.p?.z, .8);
        K.pind(x0, z0, x1, z1, 0); kast(x0 - .5, -.3, z0 - .5, x1 + .5, 0, z1 + .5, 0x8a8372, false);
        kast(x0 - .6, 0, z0 - .6, x1 + .6, 9, z0, m); kast(x0 - .6, 0, z1, x1 + .6, 9, z1 + .6, m); kast(x0 - .6, 0, z0, x0, 9, z1, m); kast(x1, 0, z0, x1 + .6, 9, z1, m);
        // four cross vaults on half pillars
        const mz = (z0 + z1) / 2, B = 6;
        for (let i = 0; i < 4; i++) { const a = x0 + i * B, b = a + B, c = [(a + b) / 2, 9, mz];
          nel(K, W, [a, 6.4, z0], [b, 6.4, z0], c); nel(K, W, [b, 6.4, z1], [a, 6.4, z1], c); nel(K, W, [a, 6.4, z1], [a, 6.4, z0], c); nel(K, W, [b, 6.4, z0], [b, 6.4, z1], c);
          for (const [p, q] of [[[a, z0], [b, z1]], [[b, z0], [a, z1]]]) for (const s of [p, q]) nel(K, 0x9a9482, [s[0] - .12, 6.36, s[1]], [s[0] + .12, 6.36, s[1]], [c[0] + .12, 8.96, c[2]], [c[0] - .12, 8.96, c[2]]); }
        for (let i = 0; i <= 4; i++) for (const z of [z0 + .25, z1 - .25]) { if (i == 2 && z > mz) continue; const x = x0 + i * B; kast(x - .25, 0, z - .25, x + .25, 6.4, z + .25, KA, false); }
        for (let i = 0; i < 4; i++) { const x = x0 + 3 + i * B; teravik(K, x, 2.2, z0 + .02, 0, 1.6, 4.2, 0xbfd4dc); if (i != 2) teravik(K, x, 2.6, z1 - .02, PI, 1.4, 3.6, 0xbfd4dc); }
        teravik(K, 8, 0, z1 - .02, PI, 2.2, 3.2, TU); K.uks(8, z1 - .1, PI, { to: null, label: 'Mine välja', w: 2 });
        // the old stone table, carved stones along the wall, benches for the concerts
        kast(x1 - 2, 0, mz - 1.5, x1 - 1, 1, mz + 1.5, KA); kast(x1 - 2.15, 1, mz - 1.65, x1 - .85, 1.16, mz + 1.65, 0x8f8a7a, false); teravik(K, x1 - .02, 2, mz, -H2, 2, 5, 0xbfd4dc);
        for (const z of [mz - 1.1, mz + 1.1]) { kast(x1 - 1.6, 1.16, z - .05, x1 - 1.5, 1.6, z + .05, 0xf0e8cc, false); kast(x1 - 1.58, 1.6, z - .02, x1 - 1.52, 1.72, z + .02, K.mat(0xffd070, { emissive: 0xaa7a20 }), false); }
        for (let i = 0; i < 4; i++) for (const s of [-1, 1]) { const x = 4 + i * 2.3, z = mz + s * 2.6; kast(x - .25, .4, z - 1.5, x + .25, .48, z + 1.5, PU, false); for (const d of [-1.3, 1.2]) kast(x - .2, 0, z + d, x + .2, .4, z + d + .1, TU, false); K.takista(x - .25, 0, z - 1.5, x + .25, .46, z + 1.5); }
        K.iste(6.3, mz - 3, H2, { h: .48 });
        // a patch of old paint above the table and the bell rope
        for (let i = 0; i < 9; i++) nel(K, [0xa8483a, 0x3a6a8a, 0xc8a040, 0x5a7a4a][i % 4], ...[[0, 0], [.5, .1], [.3, .55]].map(([u, v]) => [x0 + .02, 3.2 + v + (i % 3) * .45, mz + 1 - u - (i / 3 | 0) * .7]));
        const koos = new T.Group(); K.mesh(new T.CylinderGeometry(.03, .03, 6.4, 5), M(0xc8b184), 0, 4.3, 0); const koit = K.mesh(new T.CylinderGeometry(.03, .03, 6.4, 5), M(0xc8b184), 0, 4.3, 0); koos.add(koit, K.mesh(new T.CylinderGeometry(.09, .09, .45, 8), M(0x8a3a30), 0, 1.3, 0)); koos.position.set(-2.6, 0, -20.6); K.g.add(koos); K.lahti(koos);
        let kiik = 0; K.tick((dt, t) => { kiik = Math.max(0, kiik - dt); koos.position.y = kiik ? -Math.abs(Math.sin(t * 3.4)) * .4 : 0; });
        const laul = K.inimene({ x: 15.6, z: -20.6, a: -1.2, nimi: 'koorijuht Ene', pose: 'seisab', jutt: ['siin on akustika. ära sosista', 'kontsert on homme, proov täna', 'vaata laes on vana maaling', 'aplaus kaob üles võlvi', 'su sõber laulis siin. kuulsin'], look: { top: 0x2a2a3a, hair: 0x7a4a2a, age: 47, female: 1 } });
        K.tegu({ id: 'laula', x: 9, z: mz, r: 2.2, label: 'Laula kõlaga', fn: () => { const g = G(); g.fx?.('choir'); g.say(g.P, 'LAA-AA-AAA', 2.4); g.hiljem?.(1.6, () => g.say(g.P, '...aaa ... aa', 1.8)); g.hiljem?.(3.4, () => g.say(laul, K.pick(['võlv andis andeks', 'valju. ilus mitte', 'bravo, teine hääl puudu']), 2.4)); if (!o.laul) { o.laul = 1; g.add(90, 'laulsid kloostrikirikus'); } } });
        K.tegu({ id: 'kell', x: -2.2, z: -19.6, r: 1.5, label: 'Tõmba kellaköit', fn: () => { const g = G(); kiik = 3.5; for (let i = 0; i < 3; i++) g.hiljem?.(i * 1.1, () => heli('kell')); g.toast('BIMM... BAMM...'); if (!o.kell) { o.kell = 1; g.add(80, 'lõid kloostri kella'); } } });
        K.tegu({ id: 'maal', x: x0 + 1.5, z: mz + .5, r: 1.8, label: 'Vaata maalingut', fn: () => { const g = G(); g.say(g.P, K.pick(['see on kunst', 'üks ingel v lehm', '600 aastat värske']), 2.6); if (!o.maal) { o.maal = 1; g.add(40, 'leidsid vana maalingu'); } } });
        K.valgus(8, 6, mz, 0xfff0d4, 11, 24); K.valgus(17, 3, mz, 0xffd090, 5, 10);
      } },
      kelder: { h: 3.4, valgus: { taevas: 0x8a7a66, maa: 0x3a3228 }, tee(K) {
        const G = () => K.G, o = K.o, m = kivi(K), M = c => K.mat(c), x0 = 3.4, x1 = 14.6, z0 = 7.4, z1 = 18.6, cx = 9, cz = 13;
        const kast = (a, b, c, d, e, f, mt, solid = true) => K.box(a, b, c, d, e, f, typeof mt == 'number' ? M(mt) : mt, solid), heli = n => G()?.varu?.helid?.mangi(n, G().P?.p?.x, G().P?.p?.z, .8);
        K.pind(x0, z0, x1, z1, 0); kast(x0 - .5, -.3, z0 - .5, x1 + .5, 0, z1 + .5, 0x6a5248, false);
        kast(x0 - .6, 0, z0 - .6, x1 + .6, 3.4, z0, m); kast(x0 - .6, 0, z1, x1 + .6, 3.4, z1 + .6, m); kast(x0 - .6, 0, z0, x0, 3.4, z1, m); kast(x1, 0, z0, x1 + .6, 3.4, z1, m);
        // one square pillar holds four vaults
        kast(cx - .45, 0, cz - .45, cx + .45, 2.4, cz + .45, m); kast(cx - .65, 2.3, cz - .65, cx + .65, 2.55, cz + .65, KA, false);
        for (const [a, b] of [[x0, z0], [cx, z0], [x0, cz], [cx, cz]]) { const c = [a + 2.8, 3.4, b + 2.8], l = [[a, 2.4, b], [a + 5.6, 2.4, b], [a + 5.6, 2.4, b + 5.6], [a, 2.4, b + 5.6]]; for (let i = 0; i < 4; i++) nel(K, m, l[i], l[(i + 1) % 4], c); }
        teravik(K, 9, 0, z0 + .02, 0, 1.6, 2.5, TU); K.uks(9, z0 + .1, 0, { to: null, label: 'Mine üles', w: 1.6 });
        // barrels, candles, a chest and a chain
        for (const [x, z] of [[4.4, 16], [4.4, 17.3], [5.7, 17.6]]) { K.mesh(new T.CylinderGeometry(.55, .48, 1.1, 10), M(PU), x, .55, z); for (const y of [.25, .85]) K.mesh(new T.CylinderGeometry(.56, .56, .07, 10), M(0x2c2a28), x, y, z); K.ring(x, z, .6, 0, 1.2); }
        const leegid = []; for (const [x, z] of [[x0 + .25, 10], [x1 - .25, 11], [x1 - .25, 16], [cx - .55, cz]]) { kast(x - .15, 1.45, z - .15, x + .15, 1.52, z + .15, 0x2c2a28, false); kast(x - .05, 1.52, z - .05, x + .05, 1.82, z + .05, 0xe8dcc0, false); const l = new T.Mesh(new T.ConeGeometry(.05, .16, 5), new T.MeshBasicMaterial({ color: 0xffc050 })); l.position.set(x, 1.92, z); K.g.add(l); K.lahti(l); leegid.push(l); }
        kast(12.6, 0, 17.2, 14.2, .7, 18.2, TU); kast(12.55, .7, 17.15, 14.25, .9, 18.25, 0x5a3c22, false); for (const x of [13, 13.8]) kast(x, 0, 17.17, x + .12, .92, 17.2, 0x8a7a3a, false);
        for (let i = 0; i < 9; i++) { const t = K.mesh(new T.TorusGeometry(.09, .025, 4, 8), M(0x3a3a40), x1 - .12, 2.2 - i * .14, 13.5); t.rotation.y = i % 2 ? H2 : 0; }
        // the thing in the corner: a sheet that was never a monk
        const vaim = new T.Group(); for (const [g, y] of [[new T.ConeGeometry(.55, 1.6, 9), .8], [new T.SphereGeometry(.27, 9, 7), 1.6]]) { const q = new T.Mesh(g, K.mat(0xe8ecee, { emissive: 0x444a50 })); q.position.y = y; vaim.add(q); } for (const x of [-.1, .1]) { const q = new T.Mesh(new T.SphereGeometry(.05, 6, 4), M(MU)); q.position.set(x, 1.64, -.25); vaim.add(q); } vaim.position.set(13.2, -2.2, 15.2); K.g.add(vaim); K.lahti(vaim);
        let aeg = 0; K.tick((dt, t) => { for (let i = 0; i < 4; i++) leegid[i].scale.y = 1 + Math.sin(t * 6 + i * 2) * .18; aeg = Math.max(0, aeg - dt); vaim.position.y += ((aeg ? .25 + Math.sin(t * 2.5) * .12 : -2.2) - vaim.position.y) * Math.min(1, dt * 4); });
        const munk = K.inimene({ x: 5.2, z: 11, a: 1.9, nimi: 'keldrimees Priidu', pose: 'seisab', jutt: ['ma ei ole munk, mul on lihtsalt kittel', 'õlu on siin jahe aastast 1448', 'ära küsi, mis kirstus on', 'üks sammas hoiab kogu kloostrit', 'koll elab nurgas. maksuvaba'], look: { top: 0x4a3626, hair: 0x6a5a4a, age: 61 } });
        K.tegu({ id: 'koll', x: 11.8, z: 14.4, r: 2, label: 'Tee UUUU', fn: () => { const g = G(); aeg = 5; g.say(g.P, 'UUUUUU', 2); heli('uks'); g.hiljem?.(1.2, () => g.toast('UUUUUUU!!', 'huge')); g.hiljem?.(2.6, () => g.say(g.P, K.pick(['EMME', 'see vastas mulle', 'ma ei karda. eriti']), 2.2)); if (!o.koll) { o.koll = 1; g.add(120, 'kohtusid keldrikolliga'); } } });
        K.tegu({ id: 'olu', x: 5.6, z: 16, r: 1.5, label: 'Joo kloostriõlut', fn: () => { const g = G(); g.fx?.('gulp'); if (g.S) g.S.drunk = Math.min(100, (g.S.drunk || 0) + 9); g.say(g.P, K.pick(['paks nagu supp', 'munkadel oli hea elu', 'hapu. joon veel']), 2.4); if (!o.olu) { o.olu = 1; g.add(70, 'jõid kloostriõlut'); } } });
        K.tegu({ id: 'kirst', x: 12.8, z: 16.3, r: 1.3, label: 'Ava kirst', fn: () => { const g = G(), n = o.kirst = (o.kirst || 0) + 1; heli('uks'); g.say(g.P, ['üks sokk. vana', 'kiri: tagasi homme', 'tühi. keegi jõudis ette'][(n - 1) % 3], 2.4); if (n == 1) g.add(30, 'avasid keldri kirstu'); } });
        K.tegu({ id: 'kett', x: x1 - .9, z: 13.5, r: 1.3, label: 'Kolista ketti', fn: () => { const g = G(); heli('klirin'); g.say(munk, K.pick(['jäta, äratad üles', 'see on kaevu kett', 'kolista vaikselt']), 2.4); } });
        K.valgus(5, 2.4, 10, 0xffa850, 7, 11); K.valgus(13, 2.4, 14, 0xffa850, 6, 11); K.valgus(9, 2.2, 16.5, 0xff9040, 3, 8);
      } }
    }, tapp: []
  });
}
