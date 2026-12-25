// Jääaja Keskus in Äksi on the shore of Saadjärv: a white cracking-ice front with purple banners, a mammoth on the flat roof, a glazed entrance with an oval window and canopy, boulders, a pier and a raft on the lake; inside the mammoth hall, the ice cave and the upper floor with the polar bear. Frame: the middle of the house, +z out to the car park, -z the lake.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X0 = 113866, Z0 = 97597, A = 1.946;
  const LILLA = 0x6a3d8f, VALGE = 0xeef2f3, KARV = 0x5a3820, KARV2 = 0x42291a, LUU = 0xf2ead2, PUIT = 0x9a7248;
  const abi = K => {
    const M = c => typeof c == 'number' ? K.mat(c) : c;
    const B = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, M(c), s);
    const E = (x, y, z, rx, ry, rz, c, p, n = 8) => K.mesh(new T.SphereGeometry(1, n, Math.max(4, n - 3)).scale(rx, ry, rz), M(c), x, y, z, p || undefined);
    const C = (x, y, z, r0, r1, h, c, n = 8, p) => K.mesh(new T.CylinderGeometry(r1, r0, h, n), M(c), x, y + h / 2, z, p || undefined);
    const toru = (a, b, r0, r1, c, p, n = 6) => { const v = new T.Vector3(...a), d = new T.Vector3(...b).sub(v), L = d.length(), m = K.mesh(new T.CylinderGeometry(r1, r0, L, n), M(c), 0, 0, 0, p || undefined); m.position.copy(v).addScaledVector(d, .5); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); return m; };
    const pind = (m, p, u) => { const g = new T.BufferGeometry(), P = [], U = []; for (let i = 1; i < p.length - 1; i++) for (const k of [0, i, i + 1]) { P.push(...p[k]); U.push(...(u ? u[k] : [0, 0])); } g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); g.computeVertexNormals(); return K.mesh(g, M(m)); };
    return { M, B, E, C, toru, pind };
  };
  const mammut = (K, x, y, z, a, s) => {
    const { E, C, toru } = abi(K), g = new T.Group(); g.position.set(x, y, z); g.rotation.y = a; g.scale.setScalar(s); K.g.add(g);
    E(0, 2, -.3, 1.05, 1.15, 1.5, KARV, g, 10); E(0, 2.5, .4, .95, 1, .9, KARV, g); E(0, 2.55, 1.35, .62, .75, .6, KARV, g); E(0, 3.15, 1.2, .42, .4, .42, KARV2, g);
    for (const s1 of [-1, 1]) { E(s1 * .68, 2.55, 1.15, .1, .42, .34, KARV2, g); E(s1 * .36, 2.72, 1.84, .06, .06, .04, 0x111111, g, 6);
      for (const zz of [.55, -1.1]) { C(s1 * .55, 0, zz, .3, .38, 1.6, KARV2, 8, g); C(s1 * .55, 0, zz, .33, .31, .14, 0x2c1b10, 8, g); }
      const t = [[s1 * .3, 2.2, 1.75], [s1 * .5, 1.35, 2.15], [s1 * .62, 1.0, 2.75], [s1 * .45, 1.25, 3.2], [s1 * .2, 1.65, 3.25]]; for (let i = 0; i < 4; i++) toru(t[i], t[i + 1], .13 - i * .025, .105 - i * .025, LUU, g); }
    const l = [[0, 2.45, 1.8], [0, 1.7, 2.1], [0, 1, 2.15], [0, .55, 2.3], [0, .45, 2.6]]; for (let i = 0; i < 4; i++) toru(l[i], l[i + 1], .28 - i * .045, .235 - i * .045, KARV, g, 7); toru([0, 2.4, -1.7], [0, 1.2, -2], .1, .05, KARV2, g);
    return g;
  };
  const rahn = (K, x, y, z, r, c = 0x9b8c84) => { const m = K.mesh(new T.IcosahedronGeometry(r, 0).scale(1.2, .72, 1), K.mat(c), x, y + r * .45, z); m.rotation.y = x * 1.7 + z; };
  const jaa = (K, px, pz, qx, qz, y0, y1) => {
    const { pind } = abi(K), L = Math.hypot(qx - px, qz - pz), ux = (qx - px) / L, uz = (qz - pz) / L, nx = -uz, nz = ux, n = Math.max(1, Math.round(L / 3.2)), m = Math.max(1, Math.round((y1 - y0) / 4.2));
    const p = (t, y, o = 0) => [px + ux * t + nx * o, y, pz + uz * t + nz * o];
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
      const t0 = L * i / n, t1 = L * (i + 1) / n, a = y0 + (y1 - y0) * j / m, b = y0 + (y1 - y0) * (j + 1) / m, h = (i * 7 + j * 13) % 5, mid = p(t0 + (t1 - t0) * (.25 + .12 * h), a + (b - a) * (.3 + .1 * ((i + j * 3) % 5)), .12 + .1 * (h % 3));
      const k = [p(t0, a), p(t1, a), p(t1, b), p(t0, b)], C = [0xf4f7f8, 0xd9e3ea, 0xe8edef, 0xc6d4df];
      for (let q = 0; q < 4; q++) pind(C[(q + h) % 4], [k[q], k[(q + 1) % 4], mid]);
    }
  };
  const klaas = (K, px, pz, qx, qz, y0, y1, n) => { const { pind } = abi(K), L = Math.hypot(qx - px, qz - pz), ux = (qx - px) / L, uz = (qz - pz) / L, p = (t, y, o) => [px + ux * t - uz * o, y, pz + uz * t + ux * o];
    pind(0x38566e, [p(0, y0, .02), p(L, y0, .02), p(L, y1, .02), p(0, y1, .02)]); for (let i = 0; i <= n; i++) { const t = Math.min(L - .1, L * i / n); pind(VALGE, [p(t, y0, .06), p(t + .1, y0, .06), p(t + .1, y1, .06), p(t, y1, .06)]); } for (const y of [y0, (y0 + y1) / 2, y1 - .12]) pind(VALGE, [p(0, y, .07), p(L, y, .07), p(L, y + .12, .07), p(0, y + .12, .07)]); };
  let SM;
  const sein = K => SM ||= K.tex(512, 256, g => {
    g.fillStyle = '#f4f6f5'; g.fillRect(0, 0, 512, 256); g.fillStyle = '#4a2c58';
    const e = (x, y, a, b) => { g.beginPath(); g.ellipse(x, y, a, b, 0, 0, 7); g.fill(); };
    e(200, 96, 78, 56); e(276, 84, 36, 42); for (const x of [148, 186, 232, 262]) g.fillRect(x, 120, 22, 52); g.strokeStyle = '#4a2c58'; g.lineCap = 'round'; g.lineWidth = 20; g.beginPath(); g.moveTo(298, 90); g.quadraticCurveTo(330, 150, 308, 166); g.stroke(); g.strokeStyle = '#d9b864'; g.lineWidth = 9; g.beginPath(); g.moveTo(290, 118); g.quadraticCurveTo(318, 168, 360, 122); g.stroke();
    g.font = 'bold 52px Arial,sans-serif'; g.textAlign = 'center'; g.fillText('JÄÄAJA KESKUS', 256, 232, 490);
  });
  const maa = (K, x, z) => { const [X, Z] = K.linna(x, z); return World.ground(X, Z) - World.ground(X0, Z0); };
  const vee = K => { const [X, Z] = K.linna(24, -52), w = World.vesi?.(X, Z) ?? World.ground(X, Z) + 1.4; return Math.max(maa(K, 24, -44) + .2, w - World.ground(X0, Z0)); };
  const kere = (K, lahe) => {
    const { B, E, C, toru, pind } = abi(K);
    B(-33, 12.55, -7.8, 8.7, 12.75, 13.6, 0x8b9298); B(8.7, 9.3, -9.8, 23, 9.5, 9.9, 0x9aa2a8); B(23, 3.9, -9.6, 31.4, 4.1, .3, 0x9aa2a8);
    if (lahe) {
      jaa(K, -33, 13.6, 8.7, 13.6, 0, 12.7); jaa(K, 8.7, 9.9, 23, 9.9, 4.6, 9.5); jaa(K, 8.7, 13.6, 8.7, 9.9, 0, 12.7); jaa(K, -3.7, -7.85, -33, -7.85, 0, 12.7); jaa(K, 8.7, -7.85, -3.7, -7.85, 6, 12.7); jaa(K, 23, -9.8, 8.7, -9.8, 6, 9.5); jaa(K, 23, 9.9, 23, -9.8, 4.1, 9.5); jaa(K, 8.7, -9.8, 8.7, -7.85, 6, 9.5);
    } else for (const [p, q, y] of [[[-33, 13.6], [8.7, 13.6], 12.7], [[8.7, 9.9], [23, 9.9], 9.5], [[23, -9.8], [-3.7, -9.8], 9.5], [[-3.7, -7.85], [-33, -7.85], 12.7], [[23, 9.9], [23, -9.8], 9.5], [[8.7, 13.6], [8.7, 9.9], 12.7]]) pind(0xe4eaed, [[p[0], -2, p[1]], [q[0], -2, q[1]], [q[0], y, q[1]], [p[0], y, p[1]]]);
    pind(0xf4f6f5, [[-33, -2, -7.85], [-33, -2, 13.6], [-33, 12.7, 13.6], [-33, 12.7, -7.85]]); pind(sein(K), [[-33.06, 4.2, -3.5], [-33.06, 4.2, 10.5], [-33.06, 11.2, 10.5], [-33.06, 11.2, -3.5]], [[0, 0], [1, 0], [1, 1], [0, 1]]);
    pind(0xd9e3ea, [[8.7, 9.5, 9.9], [8.7, 9.5, -7.85], [8.7, 12.7, -7.85], [8.7, 12.7, 9.9]]);
    mammut(K, -16, 12.75, 3, .25, 1.9);
    if (!lahe) return;
    for (const x of [-26, -17, -8]) { B(x, 2.4, 13.95, x + 2.4, 10.6, 14.05, LILLA); E(x + 1.05, 7.5, 14.06, .75, .62, .03, VALGE); E(x + 1.65, 7.6, 14.06, .42, .48, .03, VALGE); for (const d of [.5, .95, 1.4]) B(x + d, 6.4, 14.05, x + d + .26, 7.4, 14.08, VALGE); toru([x + 1.95, 7.6, 14.07], [x + 2.15, 6.5, 14.07], .13, .07, VALGE); toru([x + 1.85, 7.1, 14.1], [x + 2.3, 7, 14.1], .05, .02, 0xd9b864); }
    for (let i = 0; i < 6; i++) { const x = -5 + (i % 3) * 3.6, z = i < 3 ? -4 : 7; B(x, 12.75, z, x + 2.8, 12.95, z + 1.9, 0x26344a); }
    klaas(K, 8.7, 9.95, 23, 9.95, -.5, 4.4, 8); klaas(K, 23, .3, 23, 9.9, -.5, 4.1, 5); klaas(K, 31.4, -9.6, 23, -9.6, -1, 3.9, 4); klaas(K, 23, .3, 31.4, .3, -1, 3.9, 4); klaas(K, 31.4, .3, 31.4, -9.6, -1, 3.9, 5);
    E(15, 7, 10.25, 2.3, 1.45, .1, VALGE, null, 14); E(15, 7, 10.32, 2, 1.18, .1, 0x3a5a76, null, 14); B(14.95, 5.9, 10.4, 15.05, 8.1, 10.45, VALGE); B(13.1, 6.95, 10.4, 16.9, 7.05, 10.45, VALGE);
    B(15.5, 3.6, 9.9, 23.6, 3.85, 13.8, VALGE); for (const x of [16, 23.2]) { toru([x, -.1, 13.4], [x + .5, 3.6, 12.6], .09, .09, VALGE); toru([x + .9, -.1, 13.4], [x + .2, 3.6, 12.6], .09, .09, VALGE); }
    B(17.6, 0, 9.98, 20.4, 2.7, 10.08, 0x1c2c38); for (const x of [17.6, 18.96, 20.32]) B(x, 0, 10.08, x + .08, 2.7, 10.12, 0xb8c0c4); B(17.6, 2.7, 9.98, 20.4, 2.85, 10.14, LILLA);
    const s = K.silt('JÄÄAJA KESKUS', 6.6, .8, { bg: '#4a2c58' }); s.position.set(19.4, 4.3, 13.82);
    for (const y of [.6, 4.4, 8.4]) klaas(K, -5, -7.95, -31, -7.95, y, y + 2.2, 12);
    klaas(K, 18.9, -11.1, -3.7, -11.1, -1.5, 5.6, 10); B(-3.7, 5.6, -11.1, 18.9, 6, -7.85, VALGE); for (const x of [-3.7, 18.9]) pind(0x38566e, x < 0 ? [[x, -1.5, -11.1], [x, -1.5, -7.85], [x, 5.6, -7.85], [x, 5.6, -11.1]] : [[x, -1.5, -7.85], [x, -1.5, -11.1], [x, 5.6, -11.1], [x, 5.6, -7.85]]);
    for (const [x, z, r, c] of [[-29, 16.5, 1.1, 0x9b8c84], [-22.5, 17, .7, 0xa8786c], [-13, 16.6, 1.3, 0x8d8a88], [-3, 16.8, .8, 0xa8786c], [5, 16.2, 1, 0x9b8c84], [27, 13, .9, 0x8d8a88], [30, 8, .6, 0xa8786c]]) { rahn(K, x, maa(K, x, z) - .1, z, r, c); K.ring(x, z, r * .9, -1, 1.5); }
    for (const x of [-25, -8, 10, 26]) { const y = maa(K, x, 18); C(x, y, 18, .06, .05, 2.6, 0x55595f, 6); E(x, y + 2.8, 18, .26, .26, .26, K.M.white); }
    { const y = maa(K, 27, 19); C(27, y, 19, .07, .04, 6, 0xd0d4d8, 6); for (const [dy, c] of [[5.5, 0x1f6fc4], [5.15, 0x151517], [4.8, 0xf3f1ea]]) B(27.05, y + dy, 18.98, 28.6, y + dy + .34, 19.02, c); }
  };
  const pingid = (K, B, l) => { for (const [x, z, a, y = 0] of l) { const s = Math.abs(Math.sin(a)) > .5; B(x - (s ? .25 : .9), y + .34, z - (s ? .9 : .25), x + (s ? .25 : .9), y + .45, z + (s ? .9 : .25), PUIT); B(x - .12, y, z - .12, x + .12, y + .34, z + .12, 0x55595f); K.takista(x - (s ? .25 : .9), y, z - (s ? .9 : .25), x + (s ? .25 : .9), y + .6, z + (s ? .9 : .25)); K.iste(x, z, a, { h: .45, y }); } };

  Koht({
    id: 'aksi_jaaaeg', nimi: 'Jääaja Keskus', x: X0, z: Z0, a: A, r: 62, kaugus: 500, etak: [463207], takso: [113896.5, 97583, 3.07],
    valis(K) {
      const { B, E, C, toru, pind } = abi(K), o = K.o, say = (who, t, s = 2.4) => K.G?.say(who, t, s);
      kere(K, 1);
      K.takista(-33, -2, -7.85, 8.7, 13, 13.6); K.takista(8.7, -2, -9.8, 23, 10, 9.9); K.takista(-3.7, -2, -11.1, 18.9, 6, -7.8); K.takista(23, -2, -9.6, 31.4, 4, .3);
      K.pind(15.5, 9.9, 23.6, 14, (x, z) => .04);
      K.uks(19, 10.05, 0, { to: 'saal', label: 'Astu jääaega', w: 2.6 });
      const W = vee(K) + .35, z0 = -14, z1 = -38, y0 = maa(K, 24, z0) + .08, yy = z => z > z1 ? y0 + (W - y0) * (z0 - z) / (z0 - z1) : W;
      K.pind(22.8, z1, 25.2, z0 + .6, (x, z) => yy(Math.min(z, z0))); K.pind(22.8, -52, 25.2, z1, W);
      for (let z = z0; z > -52; z -= 1.2) { const a = yy(z), b = yy(z - 1.2); pind(Math.round(z / 1.2) % 2 ? 0x8a5a3a : 0x7a4e32, [[22.8, a, z], [25.2, a, z], [25.2, b, z - 1.18], [22.8, b, z - 1.18]]); }
      for (let z = z0 - 2; z > -53; z -= 4) for (const x of [22.85, 25.15]) { const y = yy(z); C(x, y - 2.5, z, .09, .09, 3.45, 0x5a5048, 6); if (z - 4 > -53) toru([x, y + .9, z], [x, yy(z - 4) + .9, z - 4], .035, .035, 0xd0d4d8); }
      for (const x of [22.75, 25.25]) K.takista(x - .08, -4, -52, x + .08, 3, z0 - 3);
      K.takista(22.8, -4, -52.3, 25.2, 3, -52);
      const parv = new T.Group(); K.g.add(parv); { const b = (x0, y0, z0, x1, y1, z1, c) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), false, parv); b(-2, -.25, -1.6, 2, .02, 1.6, PUIT); for (const x of [-1.9, 1.5]) b(x, -.55, -1.7, x + .4, -.25, 1.7, 0x2b2a2e); for (const x of [-1.9, 1.8]) for (const z of [-1.5, 1.4]) b(x, 0, z, x + .1, 2.3, z + .1, 0xd0d4d8); b(-2.1, 2.3, -1.7, 2.1, 2.42, 1.7, VALGE); b(-2, .9, -1.55, 2, .98, -1.48, 0xd0d4d8); for (const x of [-1.95, 1.88]) b(x, .9, -1.5, x + .07, .98, 1.5, 0xd0d4d8); b(-1.6, .35, -1.3, 1.6, .45, -.8, 0x3a6ea8); }
      K.lahti(parv); parv.position.set(27.4, W - .05, -48);
      let soit = null;
      const lopp = () => { if (!soit) return; soit = null; parv.position.set(27.4, W - .05, -48); parv.rotation.y = 0; const G = K.G, q = G.koht(K, 24, -48, 0, W); G.P.sc = null; G.P.p.set(q.x, q.y, q.z); G.P.v.set(0, 0, 0); G.add(40, 'sõitsid parvega Saadjärvel'); };
      K.tegu({ id: 'parv', x: 24, z: -48, y: W, r: 2.4, label: 'Sõida parvega', fn: () => { const G = K.G, q = G.koht(K, 27.4, -48, H2, W), v = G.koht(K, 24, -48, H2, W); soit = { t: 0, n: 0 }; G.P.sc = { x: q.x, y: q.y, z: q.z, face: q.face, eye: 1.6, cam: [K.raam.a + .5, .26, 9], out: [v.x, v.y, v.z, v.face] }; say(G.P, 'ankur üles. ankurt pole', 2.6); } });
      K.tegu({ id: 'kalev', sc: 1, label: 'Küsi Kalevipojast', fn: () => say(K.G.P, K.pick(['ta kündis siin vaod. traktorita', 'järv on ta jalajälg. suur king', 'ütles, et tuleb tagasi. ootame', 'vaod täis vett. see ongi järv']), 2.6) });
      K.tegu({ id: 'kaldale', sc: 1, label: 'Tagasi kaldale', fn: lopp });
      K.tick((dt, t) => {
        if (soit && !K.G?.P?.sc) { soit = null; parv.position.set(27.4, W - .05, -48); parv.rotation.y = 0; }
        if (!soit) { parv.position.y = W - .05 + Math.sin(t * 1.3) * .03; return; }
        soit.t += dt; const q = Math.min(1, soit.t / 34), f = q * PI * 2, x = 27.4 + Math.sin(f) * 14 + (1 - Math.cos(f)) * 2, z = -48 - (1 - Math.cos(f)) * 11;
        parv.position.set(x, W - .05 + Math.sin(t * 1.6) * .04, z); parv.rotation.y = Math.sin(f) * .5; const c = K.G.koht(K, x, z, PI + Math.sin(f) * .5, W), sc = K.G.P.sc; sc.x = c.x; sc.y = c.y; sc.z = c.z; sc.face = c.face;
        if (q > .5 && !soit.n) { soit.n = 1; say(K.G.P, 'siit paistab terve Vooremaa', 2.6); }
        if (q >= 1) lopp();
      });
      const g = K.inimene({ x: 20.8, z: -37 + 24, a: PI, y: maa(K, 20.8, -13), nimi: 'parvemees Ants', pose: 'seisab', jutt: ['parv läheb, kui istud', 'Saadjärv on sügav. sinust sügavam', 'ujuda võib, tagasi on keerulisem', 'mammut ei mahu parvele. proovisime'], look: { top: 0xf3c22b, hair: 0x8a7a60, age: 54 } });
      for (const [x, z] of [[14, -19], [-4, -18]]) { const y = maa(K, x, z); rahn(K, x, y - .1, z, .9); K.ring(x, z, .8, y - 1, y + 1.5); }
      pingid(K, B, [[30, -16, PI, maa(K, 30, -16)], [18, -20, PI, maa(K, 18, -20)]]);
      K.tegu({ id: 'katus', x: -14, z: 22, r: 4, label: 'Vaata katusele', fn: () => { o.katus = (o.katus || 0) + 1; say(K.G.P, ['MAMMUT ON KATUSEL', 'kuidas ta sinna sai', 'ma ei küsi enam'][Math.min(2, o.katus - 1)], 2.4); if (o.katus == 1) K.G.add(20, 'leidsid katuselt mammuti'); } });
    },
    kauge(K) { World.ground(X0, Z0); kere(K, 0); },
    sees: {
      saal: { h: 10, valgus: { taevas: 0xd8d4e8, maa: 0x6a6258 }, tee(K) {
        const { B, E, C, toru, pind } = abi(K), o = K.o, G = () => K.G, say = (w, t, s = 2.4) => K.G?.say(w, t, s), tegu = (id, x, z, label, fn, r = 1.5) => K.tegu({ id, x, z, r, label, fn });
        K.pind(-8, -7, 24, 9.6, 0); B(-8, -.2, -7, 24, 0, 9.6, 0xc4bfb6);
        K.sein(-8, -7.05, 24, -7.05, { h: 10, m: K.mat(0x3a3234) }); K.sein(-8, 9.65, 24, 9.65, { h: 10, m: K.mat(0x2c2a30) }); K.sein(-8.05, -7, -8.05, 9.6, { h: 10, m: K.mat(0x2c2a30) }); K.sein(24.05, -7, 24.05, 9.6, { h: 10, m: K.mat(0x35303a) });
        B(-8, 10, -7, 24, 10.1, 9.6, 0x1c1b20); for (const z of [-4, 1, 6]) B(-8, 9.5, z, 24, 9.8, z + .3, 0x2a2828);
        const dio = K.tex(512, 256, g => { const q = g.createLinearGradient(0, 0, 0, 170); q.addColorStop(0, '#2c3440'); q.addColorStop(.7, '#8d98a0'); q.addColorStop(1, '#d8a860'); g.fillStyle = q; g.fillRect(0, 0, 512, 256); g.fillStyle = 'rgba(230,232,235,.55)'; for (const [x, y, r] of [[60, 70, 34], [95, 60, 40], [135, 75, 28], [330, 50, 36], [370, 62, 44], [415, 55, 30]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } g.fillStyle = '#5a4a48'; g.beginPath(); g.moveTo(0, 180); for (let x = 0; x <= 512; x += 32) g.lineTo(x, 150 + 22 * Math.sin(x / 61) + 10 * Math.sin(x / 23)); g.lineTo(512, 190); g.fill(); g.fillStyle = '#a8762c'; g.fillRect(0, 178, 512, 78); for (let i = 0; i < 500; i++) { g.fillStyle = ['#c89038', '#8a5a20', '#d8a848'][i % 3]; g.fillRect(i * 71 % 512, 180 + i * 37 % 70, 2, 9); } });
        pind(dio, [[-7.9, .1, -6.98], [20, .1, -6.98], [20, 4.3, -6.98], [-7.9, 4.3, -6.98]], [[0, 0], [1, 0], [1, 1], [0, 1]]);
        for (const [x0, z0, x1, z1] of [[-8, -7, 24, -5.6], [-8, -5.6, -6.6, 9.6]]) { B(x0, 4.4, z0, x1, 4.75, z1, 0x242226); B(x0, 4.75, z1 - .06, x1, 4.8, z1, 0x3a3a3e); }
        for (let x = -6.6; x < 24; x += 1.6) B(x, 4.75, -5.66, x + .06, 5.75, -5.6, 0xb8c0c4); B(-6.6, 5.75, -5.7, 24, 5.83, -5.58, 0xb8c0c4); for (let z = -4; z < 9.6; z += 1.6) B(-6.66, 4.75, z, -6.6, 5.75, z + .06, 0xb8c0c4); B(-6.7, 5.75, -5.6, -6.58, 5.83, 9.6, 0xb8c0c4);
        const kuld = K.mat(0xffe08a, { emissive: 0xd8a830 }); for (const x of [-2, 3, 8, 13, 18]) { E(x, 6.9, -6.95, 1.15, 1.15, .08, kuld, null, 12); }
        for (const x of [-6.8, 1, 10, 19]) C(x, 0, -5.8, .14, .14, 4.4, 0x242226);
        C(6, 0, -1, 3.3, 3.3, .8, 0xf0efec, 8); C(6, .8, -1, 3.15, 3.15, .05, 0x8a8050, 8); K.ring(6, -1, 3.35, 0, 4);
        for (let i = 0; i < 40; i++) { const a = i * 2.4, r = 1.2 + i % 7 * .27; C(6 + Math.sin(a) * r, .85, -1 + Math.cos(a) * r, .09, 0, .35 + i % 3 * .1, i % 2 ? 0x6a8a3a : 0xa89a48, 4); }
        const mm = mammut(K, 6, .85, -1.4, .35, 1.35); K.lahti(mm);
        const loom = (x, z, a, c, s, sarv) => { const g = new T.Group(); g.position.set(x, 0, z); g.rotation.y = a; g.scale.setScalar(s); K.g.add(g); E(0, 1, 0, .35, .4, .7, c, g); E(0, sarv ? 1.55 : 1.3, .75, .22, .24, .3, c, g); toru([0, 1.1, .5], [0, sarv ? 1.5 : 1.3, .72], .2, .15, c, g); for (const s1 of [-1, 1]) { for (const zz of [.45, -.45]) toru([s1 * .2, .9, zz], [s1 * .2, 0, zz + .05], .1, .06, c, g); E(s1 * .14, sarv ? 1.82 : 1.55, .68, .06, .09, .04, c, g, 6); if (sarv) { toru([s1 * .1, 1.75, .7], [s1 * .7, 2.3, .5], .05, .04, 0xc8b890, g); toru([s1 * .45, 2.08, .58], [s1 * .55, 2.5, .8], .04, .02, 0xc8b890, g); toru([s1 * .7, 2.3, .5], [s1 * 1, 2.35, .75], .04, .02, 0xc8b890, g); } } K.ring(x, z, .7 * s, 0, 2); };
        loom(-2.5, -5.2, .9, 0xc8964a, .9); loom(.4, -5.4, -.4, 0xb8843c, .75); loom(14.5, -4.8, -.8, 0x8a4a28, 1.25, 1);
        for (const [x, z] of [[11, 1], [1.3, 2.2]]) { B(x - .4, 0, z - .25, x + .4, 1.05, z + .25, 0xf0efec, true); B(x - .36, 1.05, z - .1, x + .36, 1.55, z + .02, 0xf0efec); B(x - .3, 1.1, z + .02, x + .3, 1.5, z + .04, K.mat(0x8ad0ff, { emissive: 0x2a6a9a })); }
        const FAKT = ['mammut kaalus kuus tonni', 'jääd oli siin kilomeeter paksuselt', 'kihvad kasvasid terve elu', 'Saadjärv on jää kaevatud', 'rändrahn tuli Soomest, piletita', 'viimane jää lahkus ilma hüvasti jätmata'];
        tegu('ekraan', 11, 1.8, 'Vaata ekraani', () => { const n = o.fakt = (o.fakt || 0) + 1; say(G().P, FAKT[(n - 1) % FAKT.length], 2.8); if (n == 3) G().add(20, 'lugesid mammutist'); });
        tegu('silita', 6, 2.8, 'Silita mammutit', () => { o.sil = (o.sil || 0) + 1; say(G().P, K.pick(['karvane. nagu habe', 'see on hobusejõhv v', 'ta ei liigu. vist', 'soe vend']), 2.4); if (o.sil == 1) G().add(25, 'silitasid mammutit'); }, 1.7);
        rahn(K, 20, 0, -2.5, 1.1, 0xa8786c); K.ring(20, -2.5, 1.15, 0, 2);
        tegu('rahn', 20, -.6, 'Tõsta rändrahnu', () => { say(G().P, K.pick(['ei liigu. jää tõstis', 'selg ütles ei', 'kükk ei aita ka']), 2.2); G().fx('hit'); });
        pingid(K, B, [[13, 5.5, PI], [3, 6.8, PI]]);
        const giid = K.inimene({ x: 14, z: 8.3, a: PI, nimi: 'giid Liisu', pose: 'seisab', jutt: ['tere jääaega, jope jäta selga', 'mammut esimesena, nii on kombeks', 'koobas on vasakul, ära hammusta', 'jääkaru on üleval. ta on rahulik', 'keldris jääd ei hoia, tuleb ise'], look: { top: 0x6a3d8f, hair: 0x9a6a30, age: 29 } });
        for (const [z, c, t] of [[-2, 0x4a3c34, 'KOOBAS'], [5, 0x4a2c58, 'ÜLEMINE KORRUS']]) { B(-8, 0, z - 1, -7.9, 2.6, z + 1, c); B(-7.95, 0, z - .7, -7.88, 2.2, z + .7, 0x0e0c10); const s = K.silt(t, 2, .4); s.position.set(-7.86, 2.9, z); s.rotation.y = H2; }
        K.uks(-8, -2, H2, { to: 'koobas', label: 'Rooma koopasse', w: 1.4 }); K.uks(-8, 5, H2, { to: 'ylemine', label: 'Mine üles', w: 1.4 });
        B(19.6, 0, 9.55, 22.4, 2.5, 9.6, 0x6a9ab8); B(20.96, 0, 9.53, 21.04, 2.5, 9.55, 0x2b2a2e);
        K.uks(21, 9.5, PI, { to: null, label: 'Mine välja', w: 2 });
        K.valgus(6, 5, 2, 0xfff0d0, 11, 18); K.valgus(-2, 3.5, -3, 0xb060ff, 5, 9); K.valgus(17, 4, 3, 0xffd8a0, 7, 13);
        K.tick((dt, t) => { mm.scale.setScalar(1.35 * (1 + Math.sin(t * 1.4) * .006)); });
      } },
      koobas: { h: 4, valgus: { taevas: 0x8a7a70, maa: 0x4a3a2c }, tee(K) {
        const { B, E, C, toru, pind } = abi(K), o = K.o, G = () => K.G, say = (w, t, s = 2.4) => K.G?.say(w, t, s), tegu = (id, x, z, label, fn, r = 1.5) => K.tegu({ id, x, z, r, label, fn });
        const KIVI = [0x55483e, 0x645448, 0x473c36, 0x6a5c50];
        K.pind(-24, -6, -10, 6, 0); B(-24, -.2, -6, -10, 0, 6, 0x6a5a48);
        for (const [x0, z0, x1, z1] of [[-24, -6, -10, -6], [-24, 6, -10, 6], [-24, -6, -24, 6], [-10, -6, -10, 6]]) { K.sein(x0, z0, x1, z1, { h: 4, t: .3, m: K.mat(0x3c322c) }); }
        for (let i = 0; i < 60; i++) { const s = i % 4, t = K.rnd(), x = s < 2 ? -23.8 + t * 13.6 : s == 2 ? -23.9 : -10.1, z = s == 0 ? -5.9 : s == 1 ? 5.9 : -5.8 + t * 11.6; if (s == 3 && Math.abs(z) < 1.4 || s == 2 && z > -5.2 && z < 3.9) continue; const m = K.mesh(new T.IcosahedronGeometry(.6 + K.rnd() * .6, 0), K.mat(KIVI[i % 4]), x, K.rnd() * 3.4, z); m.rotation.set(i, i * 2, i * 3); }
        B(-24, 3.9, -6, -10, 4, 6, 0x2a221e); for (let i = 0; i < 34; i++) C(-23 + K.rnd() * 12, 3.9 - .9, -5 + K.rnd() * 10, 0, .12 + K.rnd() * .14, .9, KIVI[i % 4], 5);
        for (let i = 0; i < 9; i++) { const a = i / 9 * PI * 2; E(-17 + Math.sin(a) * .7, .1, Math.cos(a) * .7, .2, .14, .2, 0x8a8078, null, 6); } toru([-17.4, .1, -.3], [-16.6, .2, .3], .1, .1, 0x4a2c18); toru([-17.4, .1, .3], [-16.6, .2, -.3], .1, .1, 0x3a2010); K.ring(-17, 0, .8, 0, 1.2);
        const tuli = [[0xff7a18, .34, .9], [0xffc030, .2, .6], [0xfff0a0, .1, .35]].map(([c, r, h], i) => { const m = K.mesh(new T.ConeGeometry(r, h, 7), K.mat(c, { emissive: c }), -17 + i * .05, .15 + h / 2, i * .06); K.lahti(m); return m; });
        K.valgus(-17, 1.3, 0, 0xff9040, 9, 13); K.valgus(-20, 2.5, -3, 0xffc890, 3, 8);
        for (const [x, z, a] of [[-17, 2, PI], [-19, -.3, H2]]) { const s = a == PI; toru(s ? [x - .8, .2, z] : [x, .2, z - .8], s ? [x + .8, .2, z] : [x, .2, z + .8], .2, .2, 0x6a4a2c); K.iste(x, z, a, { h: .4 }); K.takista(x - (s ? .8 : .2), 0, z - (s ? .2 : .8), x + (s ? .8 : .2), .7, z + (s ? .2 : .8)); }
        const joon = K.tex(512, 256, g => { g.fillStyle = '#8a7058'; g.fillRect(0, 0, 512, 256); g.strokeStyle = g.fillStyle = '#5a1c10'; g.lineWidth = 6; g.lineCap = 'round'; const l = (...p) => { g.beginPath(); p.forEach((q, i) => i ? g.lineTo(...q) : g.moveTo(...q)); g.stroke(); }, e = (x, y, a, b) => { g.beginPath(); g.ellipse(x, y, a, b, 0, 0, 7); g.stroke(); }; e(100, 90, 55, 36); e(166, 78, 24, 26); for (const x of [60, 90, 120, 140]) l([x, 120], [x - 4, 155]); l([184, 86], [204, 130], [190, 142]); e(300, 150, 34, 18); l([270, 150], [260, 190]); l([320, 160], [330, 195]); l([330, 140], [352, 116], [346, 96]); l([352, 116], [372, 108]); e(420, 80, 8, 8); l([420, 88], [420, 130], [404, 165]); l([420, 130], [438, 165]); l([390, 100], [452, 100], [468, 80]); for (let i = 0; i < 4; i++) e(40 + i * 24, 210, 7, 11); });
        pind(joon, [[-23.6, .8, 3.4], [-23.6, .8, -3.4], [-23.6, 3, -3.4], [-23.6, 3, 3.4]].map(p => [-23.55, p[1], -p[2]]).reverse(), [[1, 1], [0, 1], [0, 0], [1, 0]].map(([u, v]) => [u, v]));
        const oma = [0, 1, 2].map(i => { const g = new T.Group(); g.position.set(-23.45, 1.3, -4.3 + i * .8); const b = (y, z, h, w) => K.box(-.02, y, z - w / 2, .02, y + h, z + w / 2, K.mat(0x5a1c10), false, g); b(.5, 0, .2, .2); b(.15, 0, .35, .06); b(0, -.1, .2, .06); b(0, .1, .2, .06); b(.35, 0, .05, .45); K.g.add(g); K.lahti(g); g.visible = (o.joon || 0) > i; return g; });
        tegu('joonista', -22.6, -3.5, 'Joonista seinale', () => { const n = o.joon = Math.min(3, (o.joon || 0) + 1); oma[n - 1].visible = true; say(G().P, ['see olen mina', 'see on Kerb, mütsiga', 'kunstiajalugu on tehtud'][n - 1], 2.4); if (n == 3 && !o.kunst) { o.kunst = 1; G().add(35, 'koopamaal valmis'); } });
        E(-21.5, .42, 4, 1, .42, .55, 0xc89a58); E(-20.4, .42, 3.7, .36, .33, .34, 0xc89a58); for (const s of [-1, 1]) E(-20.3, .76, 3.7 + s * .22, .08, .1, .08, 0xa87a40, null, 6); E(-20.06, .36, 3.7, .12, .1, .16, 0xe8d0a0); for (const s of [-1, 1]) B(-20.05, .5, 3.7 + s * .14 - .05, -20.02, .53, 3.7 + s * .14 + .05, 0x2a1a10); toru([-22.3, .2, 4.3], [-22.7, .1, 3.2], .08, .06, 0xa87a40); K.takista(-22.8, 0, 3.2, -20, .9, 4.8);
        tegu('lovi', -19.6, 3.6, 'Piilu koopalõvi', () => say(G().P, K.pick(['ta magab. jäta magama', 'norskab nagu Boge', 'kass, aga suur', 'tasa. TASA']), 2.2));
        for (let i = 0; i < 7; i++) { const x = -12.5 + K.rnd() * 1.6, z = -4.8 + K.rnd() * 1.4; toru([x, .08, z], [x + .5, .1, z + K.rnd() - .5], .06, .06, LUU); E(x, .09, z, .1, .09, .1, LUU, null, 6); }
        E(-11.4, .35, -4.3, .3, .26, .34, LUU); for (const s of [-1, 1]) E(-11.5 + s * .12, .4, -4, .06, .07, .04, 0x1a1210, null, 6);
        tegu('hyua', -13, -2, 'Hüüa koopasse', () => { say(G().P, 'HALLOO', 1.2); G().hiljem?.(1.1, () => say(G().P, 'halloo... loo... oo', 1.8)); G().hiljem?.(3, () => say(G().P, K.pick(['kaja on lühinägelik', 'keegi vastas v', 'akustika on hea']), 2)); }, 1.6);
        tegu('soojenda', -17, 1.2, 'Soojenda käsi', () => say(G().P, K.pick(['näpud tagasi', 'jääajal parim asi', 'vorsti pole kaasas']), 2.2), 1.3);
        B(-10.2, 0, -.8, -10.14, 2.2, .8, 0x6ab0d0); K.uks(-10.2, 0, -H2, { to: 'saal', label: 'Rooma välja', w: 1.4 });
        K.tick((dt, t) => tuli.forEach((m, i) => { m.scale.set(1 + Math.sin(t * 5 + i) * .08, 1 + Math.sin(t * 7.3 + i * 2) * .14, 1); }));
      } },
      ylemine: { h: 4.2, valgus: { taevas: 0xf2f6ff, maa: 0x8a8478 }, tee(K) {
        const { B, E, C, toru, pind } = abi(K), o = K.o, G = () => K.G, say = (w, t, s = 2.4) => K.G?.say(w, t, s), tegu = (id, x, z, label, fn, r = 1.5) => K.tegu({ id, x, z, r, label, fn });
        K.pind(-8, -7, 10, 9.6, 0); B(-8, -.2, -7, 10, 0, 9.6, 0xb8b2a8);
        K.sein(-8, -7.05, 10, -7.05, { h: 4.2, m: K.mat(0xdfe6ea), aken: [[3, 3.4, .8, 3.2], [7.5, 3.4, .8, 3.2], [12, 3.4, .8, 3.2]] }); K.sein(-8, 9.65, 10, 9.65, { h: 4.2, m: K.mat(0x2e4458) }); K.sein(-8.05, -7, -8.05, 9.6, { h: 4.2, m: K.mat(0xdfe6ea) }); K.sein(10.05, -7, 10.05, 9.6, { h: 4.2, m: K.mat(0x8ab8d0) });
        B(-8, 4.2, -7, 10, 4.3, 9.6, 0xf0f0ee);
        pind(K.tex(256, 128, g => { const q = g.createLinearGradient(0, 0, 0, 128); q.addColorStop(0, '#9ac8ee'); q.addColorStop(.55, '#dceaf2'); q.addColorStop(.58, '#2e5a34'); q.addColorStop(.66, '#4a80a8'); q.addColorStop(1, '#2a5a80'); g.fillStyle = q; g.fillRect(0, 0, 256, 128); g.fillStyle = '#fff'; for (const x of [60, 90, 190]) { g.beginPath(); g.moveTo(x, 90); g.lineTo(x + 6, 76); g.lineTo(x + 7, 90); g.fill(); } }), [[-7, .8, -7.12], [7, .8, -7.12], [7, 3.2, -7.12], [-7, 3.2, -7.12]], [[0, 0], [1, 0], [1, 1], [0, 1]]);
        B(3.5, 0, 3, 9.5, .25, 8.5, 0xeaf4fa, true); for (const [x, z] of [[4, 8], [9, 3.6], [8.8, 8]]) rahn(K, x, .2, z, .5, 0xcfe6f4);
        const karu = new T.Group(); karu.position.set(6.6, .25, 6); karu.rotation.y = -2.2; K.g.add(karu); E(0, .9, -.2, .5, .55, .95, 0xf2eee0, karu); E(0, 1.2, .8, .3, .3, .34, 0xf2eee0, karu); E(0, 1.13, 1.12, .14, .13, .18, 0xf2eee0, karu); E(0, 1.15, 1.3, .06, .05, .04, 0x151517, karu, 6); for (const s of [-1, 1]) { E(s * .2, 1.47, .75, .08, .09, .05, 0xe0dac8, karu, 6); E(s * .15, 1.3, 1.07, .035, .035, .02, 0x151517, karu, 6); for (const z of [.4, -.75]) C(s * .3, 0, z, .18, .2, .8, 0xece6d4, 7, karu); } K.lahti(karu);
        for (const [x, z] of [[4.4, 4], [5.1, 3.7], [8.6, 5]]) { E(x, .65, z, .2, .42, .18, 0x1a1c22); E(x, .62, z - .09, .13, .32, .12, 0xf4f4f0); E(x, 1.1, z, .13, .14, .13, 0x1a1c22); C(x, 1.05, z - .12, .05, .05, .08, 0xf0a020, 5); }
        tegu('karu', 3, 5.6, 'Lehvita jääkarule', () => { o.lehv = (o.lehv || 0) + 1; say(G().P, K.pick(['ta vaatab kalu, mitte sind', 'külm vend', 'valge ja tõsine', 'ära hakka maadlema']), 2.2); G().cheer?.(); if (o.lehv == 1) G().add(15, 'sõbrunesid jääkaruga'); }, 1.6);
        C(1, 0, -1, .25, .25, .9, 0x55595f); B(-.4, .9, -2, 2.4, 1, 0, 0x6a7a42, true); const meri = K.mesh(new T.BoxGeometry(2.7, .1, 1.9), K.mat(0x3a7ab0), 1, .94, -1); K.lahti(meri); for (const [x, z, h] of [[.3, -1.4, .3], [1.6, -.7, .45], [1.9, -1.6, .2]]) C(x, 1, z, .25, .02, h, 0x8a7a50, 7);
        let tase = o.tase || 0; tegu('meri', 1, .8, () => tase ? 'Keera tagasi' : 'Keera kliimat', () => { tase = o.tase = tase ? 0 : 1; say(G().P, tase ? 'Äksi on nüüd kuurort' : 'vesi tagasi oma kohale', 2.4); G().fx(tase ? 'splash' : 'pick'); }, 1.6);
        B(-7.9, 0, -4.5, -7, 1.05, -.5, 0x3a2c22, true); B(-7.95, 1.05, -4.6, -6.9, 1.12, -.4, PUIT); C(-7.5, 1.12, -1.2, .2, .18, .5, 0xb8bcc0); for (let i = 0; i < 4; i++) C(-7.3, 1.12, -3.9 + i * .3, .07, .08, .12, 0xf3f1ea, 7);
        K.inimene({ x: -7.55, z: -2.6, a: H2, nimi: 'baaridaam Tiia', pose: 'seisab', jutt: ['kohvi on kuum, ainus siin', 'jääd saad, seda meil on', 'aknast paistab järv. tasuta'], look: { top: 0x2b2a2e, hair: 0x3a2418, age: 41 } });
        tegu('kohv', -6.3, -2.6, 'Joo kohvi (3 €)', () => { if (!G().maksa(3)) return G().toast('raha on otsas', 'bad'); G().fx('gulp'); say(G().P, K.pick(['soe. imeline', 'mammut sellist ei saanud', 'jäälatte, kogemata']), 2.2); }, 1.4);
        for (const [x, z] of [[-4, -4.5], [0, -4.5]]) { C(x, .7, z, .6, .6, .06, 0x2e5a48, 10); C(x, 0, z, .06, .06, .7, 0x2b2a2e, 6); K.ring(x, z, .65, 0, .8); for (const s of [-1, 1]) K.asi('tool', x + s * 1.05, z, -s * H2); }
        const poiss = K.inimene({ x: 1.05, z: -4.5, a: -H2, y: 0, nimi: 'külastaja Priit', pose: 'istub', jutt: ['lapsed on koopas, mina siin', 'kolm tundi käisime, üks korrus veel', 'järv on nii suur et väsitab'], look: { top: 0x3a6ea8, age: 38 } });
        B(-8, 0, 4, -7.9, 2.6, 6, 0x4a2c58); B(-7.95, 0, 4.3, -7.88, 2.2, 5.7, 0x0e0c10); const s = K.silt('ALLA SAALI', 1.8, .4); s.position.set(-7.86, 2.9, 5); s.rotation.y = H2;
        K.uks(-8, 5, H2, { to: 'saal', label: 'Mine alla', w: 1.4 });
        K.valgus(3, 3.5, 4, 0xd8ecff, 8, 13); K.valgus(-4, 3.5, -3, 0xfff0d0, 7, 12);
        K.tick((dt, t) => { karu.rotation.y = -2.2 + Math.sin(t * .5) * .25; meri.position.y += ((tase ? 1.16 : .94) - meri.position.y) * Math.min(1, dt); });
      } }
    }
  });
}
