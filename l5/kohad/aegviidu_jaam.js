// Aegviidu station: the red-brown wooden house of 1870 with its tall gabled middle, the hikers' camp, the provision shop and the waiting room, the platforms 260 m down the line where the train button is. Frame: the middle of the house, +z the tracks, -z the street.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, FNT = '"Lilita One","Arial Black",sans-serif';
  // flat quads and triangles, corners counter-clockwise seen from the front
  const tyk = (list, uvs) => { const p = [], u = []; list.forEach((q, i) => { const w = uvs?.[i] || [[0, 0], [1, 0], [1, 1], [0, 1]]; for (const k of q.length == 3 ? [0, 1, 2] : [0, 1, 2, 0, 2, 3]) { p.push(...q[k]); u.push(...w[k]); } }); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); g.computeVertexNormals(); return g; };
  function abi(K) {
    const c = K.mat, W = K.G?.W, G = () => K.G;
    const B = (x0, y0, z0, x1, y1, z1, m, s = false) => K.box(x0, y0, z0, x1, y1, z1, typeof m == 'number' ? c(m) : m, s);
    const maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
    const tex = (draw, col) => { const m = K.tex(512, 512, draw); m.emissive?.setHex(0); m.emissiveMap = null; if (col !== undefined) { m.color.setHex(col); m.map.wrapS = m.map.wrapT = T.RepeatWrapping; } m.needsUpdate = true; return m; };
    const q = (m, pts, uv) => K.mesh(tyk([pts], uv && [uv]), typeof m == 'number' ? c(m) : m, 0, 0, 0);
    // a textured wall from (x0, z0) to (x1, z1), its front to the right of the way walked; one repeat of the picture is 4 m
    const mur = (m, x0, z0, x1, z1, y0, y1) => { const l = Math.hypot(x1 - x0, z1 - z0); q(m, [[x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0]], [[0, y0 / 4], [l / 4, y0 / 4], [l / 4, y1 / 4], [0, y1 / 4]]); };
    const seinad = (m, x0, z0, x1, z1, y0, y1) => { mur(m, x0, z1, x1, z1, y0, y1); mur(m, x1, z0, x0, z0, y0, y1); mur(m, x0, z0, x0, z1, y0, y1); mur(m, x1, z1, x1, z0, y0, y1); };
    // hipped roof (in = how far the ridge ends are drawn in) and gabled roof with the ridge along x or z
    const kelp = (x0, z0, x1, z1, y, h, col, inn) => { const zm = (z0 + z1) / 2, a = x0 + (inn ?? (z1 - z0) / 2), b = x1 - (inn ?? (z1 - z0) / 2); q(col, [[x0, y, z1], [x1, y, z1], [b, y + h, zm], [a, y + h, zm]]); q(col, [[x1, y, z0], [x0, y, z0], [a, y + h, zm], [b, y + h, zm]]); K.mesh(tyk([[[x1, y, z1], [x1, y, z0], [b, y + h, zm]], [[x0, y, z0], [x0, y, z1], [a, y + h, zm]]]), c(col), 0, 0, 0); q(0x2b2622, [[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]]); };
    const viil = (x0, z0, x1, z1, y, h, col, sein, telg = 'x', ots = .5) => {
      const P = telg == 'x' ? (u, v, w) => [w, v, u] : (u, v, w) => [u, v, w], [a, b] = telg == 'x' ? [z0, z1] : [x0, x1], [l0, l1] = telg == 'x' ? [x0, x1] : [z0, z1], m = (a + b) / 2, lae = y - ots * h / ((b - a) / 2), tahk = pts => { q(col, pts); q(0x3a2e26, [...pts].reverse()); };
      for (const [e, s] of [[a - ots, -1], [b + ots, 1]]) { const l = [P(e, lae, l0 - ots), P(e, lae, l1 + ots), P(m, y + h, l1 + ots), P(m, y + h, l0 - ots)]; tahk((s > 0) == (telg == 'z') ? l : [l[1], l[0], l[3], l[2]]); }
      for (const [w, s] of [[l0, -1], [l1, 1]]) { const k = [P(a, y, w), P(b, y, w), P(m, y + h, w)], kk = (s > 0) == (telg == 'z') ? k : [k[1], k[0], k[2]]; K.mesh(tyk([kk], [[[0, y / 4], [(b - a) / 4, y / 4], [(b - a) / 8, (y + h) / 4]]]), sein, 0, 0, 0); }
    };
    // things on a wall that looks the way a (0 = +z, H2 = +x): u along it, v up, d out
    const pinnal = (x, z, a) => { const s = Math.round(Math.sin(a)), k = Math.round(Math.cos(a)); return (u0, v0, u1, v1, d0, d1, m, solid) => { const X = [x + u0 * k + d0 * s, x + u1 * k + d1 * s], Z = [z - u0 * s + d0 * k, z - u1 * s + d1 * k]; return B(Math.min(...X), v0, Math.min(...Z), Math.max(...X), v1, Math.max(...Z), m, solid); }; };
    const aken = (x, z, a, y, w, h, raam, liist) => { const k = pinnal(x, z, a); k(-w / 2 - .14, y - .1, w / 2 + .14, y + h + .14, 0, .04, raam); k(-w / 2 - .2, y + h + .14, w / 2 + .2, y + h + .26, 0, .09, raam); k(-w / 2, y, w / 2, y + h, .04, .06, 0x34495a); k(-.035, y, .035, y + h, .06, .08, liist ?? raam); k(-w / 2, y + h * .68, w / 2, y + h * .68 + .06, .06, .08, liist ?? raam); k(-w / 2 - .18, y - .14, w / 2 + .18, y - .06, 0, .12, raam); };
    const uks = (x, z, a, v, raam, y = 0) => { const k = pinnal(x, z, a); k(-.95, y, .95, y + 2.8, 0, .05, raam); k(-.78, y, .78, y + 2.6, .05, .07, v); k(-.015, y, .015, y + 2.6, .07, .08, 0x1c1a18); for (const s of [-1, 1]) { k(s * .39 - .26, y + 1.4, s * .39 + .26, y + 2.3, .07, .08, 0x9fc0d0); k(s * .12 - .025, y + 1.05, s * .12 + .025, y + 1.3, .07, .12, 0xc8a23c); } };
    const pink = (x, z, a, col = 0x2f5a8a, y = maa(x, z)) => { const cs = Math.cos(a), sn = Math.sin(a), p = (dx, h, dz, w, hh, d, co) => { const k = K.mesh(new T.BoxGeometry(w, hh, d), c(co), x + dx * cs + dz * sn, y + h, z - dx * sn + dz * cs); k.rotation.y = a; }; p(0, .43, 0, 1.8, .07, .46, col); p(0, .8, -.23, 1.8, .32, .06, col); for (const e of [-.75, .75]) p(e, .2, 0, .08, .4, .4, 0x33363b); K.takista(x - (Math.abs(cs) > .7 ? .9 : .2), y, z - (Math.abs(cs) > .7 ? .2 : .9), x + (Math.abs(cs) > .7 ? .9 : .2), y + .45, z + (Math.abs(cs) > .7 ? .2 : .9)); K.iste(x, z, a, { h: .46, y }); };
    // a low platform in pieces that follow the ground, a light edge and a yellow line on both sides
    const perroon = (x0, x1, z0, z1) => { const n = Math.ceil((x1 - x0) / 10), w = (x1 - x0) / n; for (let i = 0; i < n; i++) { const a = x0 + i * w, b = a + w, y = maa(a + w / 2, (z0 + z1) / 2) + .3; B(a, y - .9, z0, b, y, z1, 0x97948d, true); K.pind(a, z0, b, z1, y); for (const [p, r, co] of [[z0, z0 + .12, 0xe8e6e0], [z1 - .12, z1, 0xe8e6e0], [z0 + .42, z0 + .52, 0xe6c22e], [z1 - .52, z1 - .42, 0xe6c22e]]) if (z1 - z0 > 1.6 || co != 0xe6c22e) B(a, y, p, b, y + .012, r, co); } };
    const lamp = (x, z) => { const y = maa(x, z); B(x - .06, y - .3, z - .06, x + .06, y + 3.6, z + .06, 0x50565c, true); B(x - .28, y + 3.55, z - .16, x + .28, y + 3.75, z + .16, c(0xfff0c8, { emissive: 0xffe8b0 })); };
    return { c, G, B, maa, tex, q, mur, seinad, kelp, viil, pinnal, aken, uks, pink, perroon, lamp };
  }
  // one picture of 512x512: eight signs of 512x48 on top, the lower 128 rows for the place's own drawing
  const sildid = (A, read, alumine) => A.tex(g => { read.forEach(([t, bg, fg], i) => { g.fillStyle = bg; g.fillRect(0, i * 48, 512, 48); g.fillStyle = fg; g.font = `34px ${FNT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, 256, i * 48 + 26, 490); }); alumine?.(g); });
  const pilt = (K, m, i, x, y, z, w, h, a = 0) => { const v = typeof i == 'number' ? [0, i * 48, 512, 48] : i, [u0, u1, v1, v0] = [v[0] / 512, (v[0] + v[2]) / 512, 1 - v[1] / 512, 1 - (v[1] + v[3]) / 512], k = K.mesh(tyk([[[-w / 2, -h / 2, 0], [w / 2, -h / 2, 0], [w / 2, h / 2, 0], [-w / 2, h / 2, 0]]], [[[u0, v0], [u1, v0], [u1, v1], [u0, v1]]]), m, x, y, z); k.rotation.y = a; return k; };
  // horizontal boards, nearly white: the colour of the material comes through
  const lauad = g => { let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647; for (let j = 0; j < 24; j++) { const y = j * 512 / 24, v = 226 + r() * 29 | 0; g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(0, y, 512, 512 / 24 + 1); g.fillStyle = '#9a9a9a'; g.fillRect(0, y, 512, 2.5); for (let i = 0; i < 3; i++) g.fillRect(r() * 512, y, 1.5, 512 / 24); } };
  // a train of our own colours from x0 to x1 along a track, its doors to both sides
  function rong(K, A, x0, x1, z, pea = 0xee6b16, kere = 0xf2f1ec) {
    const { B, maa, q, c } = A, y = maa((x0 + x1) / 2, z) + .05, L = x1 - x0, n = Math.max(1, Math.round(L / 20)), w = L / n;
    const vy = (a, b, v0, v1, hw, col) => B(a, y + v0, z - hw, b, y + v1, z + hw, col);
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w + (i ? .25 : 1.6), b = x0 + (i + 1) * w - (i < n - 1 ? .25 : 1.6);
      vy(a, b, .55, .95, 1.4, 0x2a2c30); vy(a, b, .95, 1.75, 1.45, pea); vy(a, b, 1.75, 2.75, 1.42, 0x1c252e); vy(a, b, 2.75, 3.4, 1.45, kere); vy(a + .2, b - .2, 3.4, 3.68, 1.15, 0x8b9096);
      for (let x = a; x < b - .2; x += 1.9) vy(x, x + .2, 1.75, 2.75, 1.44, kere);
      for (const t of [.25, .75]) { const x = a + (b - a) * t; vy(x - .75, x + .75, .7, 2.95, 1.47, pea); for (const d of [-.34, .34]) vy(x + d - .24, x + d + .24, 1.4, 2.65, 1.49, 0x1c252e); }
      for (const x of [a + 2.2, b - 2.2]) { vy(x - 1.3, x + 1.3, .25, .55, 1, 0x1b1c1e); for (const d of [-.85, .85]) for (const s of [-.78, .78]) K.mesh(new T.CylinderGeometry(.4, .4, .14, 8), c(0x3b3d40), x + d, y + .4, z + s).rotation.x = H2; }
      if (i < n - 1) vy(b, b + .5, .9, 3.3, 1.2, 0x3a3d42);
    }
    // the two sloping noses
    for (const [x, s] of [[x0 + 1.6, -1], [x1 - 1.6, 1]]) {
      const P = (d, v, u) => [x + s * d, y + v, z + u], lk = (p, col) => q(col, s > 0 ? p : [...p].reverse()), R = [[0, .55, 0, .95, 1.4, 0x2a2c30], [0, .95, 1.6, 1.75, 1.45, pea], [1.6, 1.75, .9, 2.75, 1.35, 0x1c252e], [.9, 2.75, 0, 3.55, 1.25, pea]];
      for (const [d0, v0, d1, v1, u, col] of R) lk([P(d0, v0, u), P(d0, v0, -u), P(d1, v1, -u), P(d1, v1, u)], col);
      const S = [[0, .55], [0, .95], [1.6, 1.75], [.9, 2.75], [0, 3.55]];
      for (const u of [-1.38, 1.38]) for (let i = 1; i < 4; i++) { const p = [P(0, S[0][1], u), P(S[i][0], S[i][1], u), P(S[i + 1][0], S[i + 1][1], u)]; K.mesh(tyk([(s > 0) == (u > 0) ? p : [p[0], p[2], p[1]]]), c(kere), 0, 0, 0); }
      for (const u of [-.75, .75]) B(x + s * 1.5 - .1, y + 1.3, z + u - .14, x + s * 1.5 + .1, y + 1.5, z + u + .14, c(0xfff4c8, { emissive: 0xfff4c8 }));
    }
    K.takista(x0, y - .5, z - 1.5, x1, y + 3.7, z + 1.5);
  }
  const SEIN = 0x96463a, VA = 0xeee8da, KATUS = 0x46524a, ROHE = 0x3d5a40, PUIT = 0x8a5a30;
  // things the shop sells into the hand
  const asjad = G => { const tee = (col, r, h, rz) => () => { const g = new G.T.Group(); G.mesh(new G.T.CylinderGeometry(r, r, h, 8), G.mat(col), 0, .05, 0, g).rotation.z = rz; return g; }; G.item.aeg_vorst ||= { n: 'matkavorst', joob: 0, sook: 1, make: tee(0xa8482e, .035, .26, .5) }; G.item.aeg_kali ||= { n: 'kali', joob: 0, make: tee(0x5a3418, .06, .24, 0) }; };
  const SILDID = [['AEGVIIDU', '#f2efe4', '#20262c'], ['AEGVIIDU JAAM · 1870', '#3d5a40', '#f2efe4'], ['MOONAPOOD', '#eee8da', '#7a2f24'], ['LÕPP-PEATUS. edasi jala', '#20262c', '#ffd23a'], ['MATKARADA  12 km', '#6a4a28', '#f6ecd0'], ['PERROON  260 m  →', '#20366a', '#ffffff'], ['OOTESAAL', '#eee8da', '#2b2320'], ['mõmmi nägi sind esimesena', '#f2efe4', '#7a2f24']];
  // the map of the trails in the lower rows
  const kaart = g => { g.fillStyle = '#d8e4c0'; g.fillRect(0, 384, 512, 128); g.fillStyle = '#6a9a5a'; for (let i = 0; i < 90; i++) { const x = i * 97 % 500, y = 392 + i * 41 % 110; g.beginPath(); g.moveTo(x, y + 10); g.lineTo(x + 5, y); g.lineTo(x + 10, y + 10); g.fill(); } g.strokeStyle = '#b03020'; g.lineWidth = 4; g.setLineDash([10, 6]); g.beginPath(); g.moveTo(30, 480); g.bezierCurveTo(140, 390, 260, 520, 470, 410); g.stroke(); g.setLineDash([]); g.fillStyle = '#20262c'; g.font = `22px ${FNT}`; g.fillText('sa oled siin', 70, 498); g.fillText('soo', 270, 440); g.fillText('karu?', 452, 432); };

  Koht({
    id: 'aegviidu_jaam', nimi: 'Aegviidu raudteejaam', x: 49757.9, z: 14866.1, a: -.586, r: 300, kaugus: 420, etak: [526947], jata: false, takso: [49778, 14828.7, .983],
    valis(K) {
      const A = abi(K), { c, G, B, maa, mur, seinad, viil, aken, uks, pink, perroon, lamp, q } = A, o = K.o, lauaM = A.tex(lauad, SEIN), M = sildid(A, SILDID, kaart);
      asjad(G());
      // the station house: a low wing, the tall gabled middle, a higher wing
      K.takista(-12.5, -.5, -6.3, 12.5, 4, 6.3); K.takista(-3, -.5, -6.6, 4, 6, 6.6);
      seinad(lauaM, -12.5, -6.3, -3, 6.3, -.3, 4); seinad(lauaM, -3, -6.6, 4, 6.6, -.3, 6.6); seinad(lauaM, 4, -6.3, 12.5, 6.3, -.3, 5.6);
      viil(-12.5, -6.3, -3, 6.3, 4, 1.7, KATUS, lauaM, 'x'); viil(4, -6.3, 12.5, 6.3, 5.6, 1.7, KATUS, lauaM, 'x'); viil(-3, -6.6, 4, 6.6, 6.6, 2.4, KATUS, lauaM, 'z', .7);
      for (const [x0, x1, d] of [[-12.55, -3, 6.34], [-3.05, 4.05, 6.64], [4, 12.55, 6.34]]) for (const s of [-1, 1]) { B(x0, -.3, Math.min(s * (d - .04), s * (d + .06)), x1, .5, Math.max(s * (d - .04), s * (d + .06)), 0x8c887e); }
      for (const [x, z] of [[-12.5, 6.3], [-12.5, -6.3], [12.5, 6.3], [12.5, -6.3], [-3, 6.6], [-3, -6.6], [4, 6.6], [4, -6.6]]) B(x - .11, .4, z - .11, x + .11, Math.abs(x) > 5 ? (x > 0 ? 5.6 : 4) : 6.6, z + .11, VA);
      for (const s of [-1, 1]) {
        const a = s > 0 ? 0 : PI;
        for (const x of [-11, -5]) aken(x, s * 6.3, a, 1.1, 1, 1.8, VA);
        for (const x of [5.8, 8.3, 10.8]) { aken(x, s * 6.3, a, 1.1, 1, 1.8, VA); aken(x, s * 6.3, a, 3.6, .9, 1.3, VA); }
        for (const x of [-1.4, .5, 2.4]) aken(x, s * 6.6, a, 4, .95, 1.6, VA);
        for (const x of [-1.9, 2.9]) aken(x, s * 6.6, a, 1.1, .8, 1.8, VA);
        aken(.5, s * 6.6, a, 6.9, .7, .7, VA);
        uks(.5, s * 6.6, a, ROHE, VA);
        // sawn boards under the gable
        for (let i = -6; i <= 6; i++) B(.5 + i * .55 - .12, 6.25 - (i % 2) * .15, s * 6.66 - .03, .5 + i * .55 + .12, 6.62, s * 6.66 + .03, VA);
      }
      uks(-8, -6.3, PI, 0x7a2f24, VA);
      for (const s of [-1, 1]) aken(s * 12.5, -2.5, s * H2, 1.1, 1, 1.8, VA), aken(s * 12.5, 2.5, s * H2, 1.1, 1, 1.8, VA);
      // the porch roof to the tracks
      q(KATUS, [[-3.4, 3.1, 8.2], [4.4, 3.1, 8.2], [4.4, 3.6, 6.6], [-3.4, 3.6, 6.6]]); q(0x5a3a2c, [[4.4, 3.08, 8.2], [-3.4, 3.08, 8.2], [-3.4, 3.58, 6.6], [4.4, 3.58, 6.6]]);
      for (const x of [-3.3, 4.3]) B(x - .08, 0, 7.95, x + .08, 3.1, 8.11, VA, true);
      for (const x of [-7, -1]) B(x + 6.6, 7.2, -1.6, x + 7.3, 8.4, -.9, 0x8a4a3a);
      pilt(K, M, 1, .5, 3.15, -6.68, 4.6, .43, PI); pilt(K, M, 0, .5, 3.35, 8.22, 3, .3); pilt(K, M, 2, -8, 3.25, -6.34, 2.6, .25, PI);
      K.uks(.5, -6.65, PI, { to: 'saal', label: 'Mine ootesaali', w: 1.6 }); K.uks(.5, 6.65, 0, { to: 'saal', label: 'Mine ootesaali', w: 1.6 }); K.uks(-8, -6.35, PI, { to: 'pood', label: 'Mine moonapoodi', w: 1.6 });
      // benches by the wall, the arrow to the far platform, lamps on the way there
      pink(-9, 7.2, 0, ROHE); pink(8, 7.2, 0, ROHE);
      { const y = maa(16, 6); B(15.95, y, 5.95, 16.05, y + 2.3, 6.05, 0x6a4a28, true); pilt(K, M, 5, 16, y + 2.15, 6.08, 2.4, .26); pilt(K, M, 5, 16, y + 2.15, 5.92, 2.4, .26, PI); }
      for (const x of [30, 55, 108, 140, 172, 204]) lamp(x, 4);
      // the camp of the hikers before the house: fire, logs, packs, the signpost and the pines
      const lx = -4, lz = -15, ly = maa(lx, lz);
      for (let i = 0; i < 9; i++) { const a = i * PI * 2 / 9; B(lx + Math.sin(a) * .65 - .14, ly - .1, lz + Math.cos(a) * .65 - .14, lx + Math.sin(a) * .65 + .14, ly + .2, lz + Math.cos(a) * .65 + .14, 0x77746c); }
      for (const a of [0, 1.05, 2.1]) K.mesh(new T.BoxGeometry(1, .14, .14), c(0x4a3018), lx, ly + .14, lz).rotation.y = a;
      const leek = [[0, .75, 0xff8a1e], [.17, .5, 0xffc23a], [-.16, .45, 0xffc23a]].map(([dx, h, col]) => K.lahti(K.mesh(new T.ConeGeometry(.17, h, 6), c(col, { emissive: col }), lx + dx, ly + h / 2 + .15, lz + dx * .5)));
      K.tick((dt, t) => leek.forEach((m, i) => m.scale.y = 1 + Math.sin(t * 7 + i * 2) * .12));
      K.ring(lx, lz, .75, ly - .5, ly + .7);
      for (const [dx, dz, a] of [[0, -2, 0], [-2, 0, H2], [2, 0, -H2]]) { const x = lx + dx, z = lz + dz, y = maa(x, z), w = Math.abs(dz) ? .9 : .22, d = Math.abs(dz) ? .22 : .9; B(x - w, y - .2, z - d, x + w, y + .42, z + d, 0x7a5430); K.takista(x - w, y - .2, z - d, x + w, y + .4, z + d); K.iste(x, z, a, { h: .42, y }); }
      for (const [x, z, col] of [[-8, -13, 0xb8402e], [-8.8, -13.8, 0x2f6a8a], [-7.6, -14.4, ROHE]]) { const y = maa(x, z); B(x - .28, y, z - .2, x + .28, y + .7, z + .2, col); B(x - .2, y + .7, z - .16, x + .2, y + .85, z + .16, 0xd8b030); K.takista(x - .3, y, z - .25, x + .3, y + .8, z + .25); }
      const sx = 5, sz = -14, sy = maa(sx, sz);
      B(sx - .07, sy - .3, sz - .07, sx + .07, sy + 2.5, sz + .07, 0x6a4a28, true); pilt(K, M, 4, sx + .5, sy + 2.3, sz - .08, 1.9, .27, PI); pilt(K, M, 3, sx - .4, sy + 1.9, sz - .08, 1.8, .25, PI); pilt(K, M, 4, sx + .5, sy + 2.3, sz + .08, 1.9, .27);
      const puu = (x, z, h) => { const y = maa(x, z); B(x - .14, y - .3, z - .14, x + .14, y + 1.4, z + .14, 0x5a3a24, true); for (let i = 0; i < 3; i++) K.mesh(new T.ConeGeometry((1.9 - i * .45) * h / 6, h / 2.6, 7), c([0x2e5234, 0x35603a, 0x3d6c40][i]), x, y + 1.5 + i * h / 5, z); };
      puu(12, -17, 6); puu(15.5, -13, 5); puu(14, -23, 7); puu(19, -19, 6); puu(-17, -16, 6.5); puu(-20, -11, 5);
      for (const [x, z] of [[10.5, -19], [11.2, -19.6], [10.2, -20], [16, -17]]) { const y = maa(x, z); K.mesh(new T.CylinderGeometry(.05, .07, .16, 6), c(0xe8e0cc), x, y + .08, z); K.mesh(new T.SphereGeometry(.14, 8, 4, 0, PI * 2, 0, H2), c(0xa84a20), x, y + .14, z); }
      const matkaja = K.inimene({ x: lx - 2, z: lz, y: maa(lx - 2, lz), a: H2, pose: 'istub', nimi: 'Mart', look: { age: 44, beard: true, hair: 0x6a4a2a, top: 0x3a6a3a }, jutt: ['kolmas päev metsas', 'sääsk on siin riigikeel', 'kaart on tagurpidi v', 'auto jäi teise jaama'] });
      K.tegu({ id: 'grill', x: lx, z: lz + 1.4, y: ly, r: 1.4, label: 'Grilli vorsti', fn() { const g = G(); if (g.S.hand != 'aeg_vorst') return g.say(matkaja, 'vorst on poes, mine osta', 2.6); g.fx('gulp'); g.say(g.P, K.pick(['väljast süsi, seest külm', 'KUUM KUUM KUUM', 'maitseb nagu matk']), 2.6); g.drink('aeg_vorst'); o.grill = (o.grill || 0) + 1; if (o.grill == 1) g.add(60, 'grillisid Aegviidus vorsti'); } });
      K.tegu({ id: 'mets', x: sx, z: sz - 1.3, y: sy, r: 1.4, label: 'Mine metsa', fn() { const g = G(), n = o.mets = (o.mets || 0) + 1; g.say(g.P, ['kolm sammu, juba eksinud', 'puu. veel üks puu', 'leidsin tee tagasi, kahjuks', 'mets vaatab vastu'][(n - 1) % 4], 2.6); if (n == 1) g.add(40, 'käisid metsas ära'); } });
      K.tegu({ id: 'seen', x: 10.7, z: -18.4, y: maa(10.7, -18.4), r: 1.3, label: 'Korja seeni', fn() { const g = G(); g.say(g.P, K.pick(['see on kas riisikas või lõpp', 'kolm kärbseseent, aitab', 'seen oli juba näritud']), 2.6); } });
      K.tegu({ id: 'viit', x: 16, z: 7, y: maa(16, 7), r: 1.3, label: 'Loe viita', fn() { G().say(G().P, K.pick(['260 meetrit. JALA V', 'perroon on omaette matk', 'jaam on siin, rongid seal']), 2.6); } });
      // the far platforms where the trains stop, the end of the line
      perroon(222, 292, 16.9, 19.7); perroon(222, 292, 22.7, 27.6); perroon(-18, 42, 7.6, 9.6);
      for (const x of [2, 226]) for (let z = x < 100 ? 9.6 : 19.7; z < (x < 100 ? 22.5 : 22.6); z += .42) { const y = maa(x, z); B(x, y - .2, z, x + 2.2, y + .1, z + .36, 0x6a5236); }
      for (const x of [232, 262, 288]) lamp(x, 25);
      for (const x of [243, 274]) { const y = maa(x, 25); for (const d of [-1.3, 1.3]) B(x + d - .06, y, 24.94, x + d + .06, y + 2.9, 25.06, 0x50565c, true); B(x - 1.5, y + 2.3, 24.92, x + 1.5, y + 2.9, 25.08, 0x20262c); pilt(K, M, 0, x, y + 2.6, 24.9, 2.8, .4, PI); pilt(K, M, 3, x, y + 2.6, 25.1, 2.8, .36); }
      for (const x of [252, 268]) pink(x, 26.3, PI, ROHE, maa(x, 25) + .3);
      rong(K, A, 230, 270, 15.2);
      const saatja = K.inimene({ x: 250, z: 18.6, y: maa(250, 18) + .3, a: 0, pose: 'seisab', nimi: 'vagunisaatja', look: { age: 39, woman: true, hair: 0x3a2014, top: 0xe06a1c }, jutt: ['lõpp-peatus, kõik välja', 'edasi on ainult mets', 'rong puhkab, mina ka'] });
      K.tegu({ id: 'saatja', x: 250, z: 19.2, y: maa(250, 18) + .3, r: 1.5, label: 'Küsi kaugemale', fn() { G().say(saatja, K.pick(['kaugemale saad saapaga', 'traat saab siin otsa', 'järgmine peatus on põder']), 2.8); } });
      K.tegu({ id: 'koputa', x: 258, z: 17.5, y: maa(258, 18) + .3, r: 1.3, label: 'Koputa rongile', fn() { const g = G(); g.fx('clank'); g.say(g.P, K.pick(['keegi koputas vastu', 'juht magab, rong ka', 'uks ei tee väljagi']), 2.4); } });
    },
    sees: {
      saal: {
        h: 3.4, tee(K) {
          const A = abi(K), { c, G, B, pink, uks } = A, o = K.o, M = sildid(A, SILDID, kaart), X0 = -3.3, X1 = 12.2, Z = 6;
          K.pind(X0, -Z, X1, Z, 0);
          B(X0, -.2, -Z, X1, 0, Z, 0x7a5a3a); for (let z = -Z + .4; z < Z; z += .5) B(X0, 0, z, X1, .006, z + .025, 0x4a3420); B(X0, 3.4, -Z, X1, 3.55, Z, 0xefe6d0);
          for (const [x0, z0, x1, z1] of [[X0 - .2, -Z, X0, Z], [X1, -Z, X1 + .2, Z], [X0, -Z - .2, X1, -Z], [X0, Z, X1, Z + .2]]) { B(x0, 0, z0, x1, 1.1, z1, ROHE, true); B(x0, 1.1, z0, x1, 3.4, z1, 0xe6d8b4, true); }
          uks(.5, -Z, 0, ROHE, VA); uks(.5, Z, PI, ROHE, VA); uks(X0, 0, H2, PUIT, VA);
          for (const x of [-1.8, 4, 6.6, 9.2]) for (const s of [-1, 1]) A.aken(x, s * Z, s > 0 ? PI : 0, 1.1, 1, 1.8, VA);
          K.uks(.5, -Z + .08, 0, { to: null, label: 'Mine linna', w: 1.6 }); K.uks(.5, Z - .08, PI, { to: null, label: 'Mine perroonile', w: 1.6 }); K.uks(X0 + .08, 0, H2, { to: 'pood', label: 'Mine moonapoodi', w: 1.6 });
          for (const x of [1, 8]) { B(x - .3, 3.3, -.3, x + .3, 3.4, .3, c(0xfff6e0, { emissive: 0xfff0d0 })); K.valgus(x, 2.8, 0, 0xffeccc, 6, 10); }
          pilt(K, M, 6, -3.2, 2.95, 0, 1.6, .2, H2); pilt(K, M, 7, 6, 2.6, -Z + .07, 2.6, .24);
          // the tiled stove in the corner
          B(10.9, 0, 3.6, 12.2, 2.6, 5.2, 0x3f6a58, true); for (let y = .5; y < 2.6; y += .42) B(10.87, y, 3.57, 12.2, y + .03, 5.23, 0x2c4a3e); B(10.86, .4, 4.05, 10.9, 1, 4.75, 0x1c1a18); const tuli = K.lahti(K.mesh(new T.BoxGeometry(.04, .3, .45), c(0xff8a1e, { emissive: 0xff6a10 }), 10.85, .62, 4.4)); tuli.visible = false;
          K.tegu({ id: 'ahi', x: 10, z: 4.4, r: 1.3, label: 'Kütta ahju', fn() { const g = G(); tuli.visible = true; g.fx('clank'); g.say(g.P, K.pick(['soe, lõpuks', 'halg oli märg nagu mina', 'sokid kuivavad, lõhn ka']), 2.6); o.ahi = (o.ahi || 0) + 1; if (o.ahi == 1) g.add(30, 'kütsid jaama soojaks'); } });
          // the trail map on the end wall
          B(12.14, .95, -2.6, 12.2, 2.65, 1.4, 0x6a4a28); pilt(K, M, [0, 384, 512, 128], 12.12, 1.8, -.6, 3.7, 1.4, -H2);
          K.tegu({ id: 'kaart', x: 11.2, z: -.6, r: 1.3, label: 'Uuri matkakaarti', fn() { G().say(G().P, K.pick(['punane joon käib läbi soo', 'siin on karu küsimärgiga', 'sa oled siin. paraku']), 2.6); } });
          for (const [x, z, a] of [[3.6, -5.4, 0], [6.4, -5.4, 0], [3.6, 5.4, PI], [6.4, 5.4, PI]]) pink(x, z, a, PUIT, 0);
          // tea on the table by the window
          B(8.4, .7, -5.6, 9.8, .76, -4.6, PUIT); for (const x of [8.5, 9.7]) B(x - .04, 0, -5.15, x + .04, .7, -5.07, 0x4a3018); K.takista(8.4, 0, -5.6, 9.8, .76, -4.6);
          K.mesh(new T.CylinderGeometry(.18, .2, .45, 10), c(0xc8ced2), 8.9, .99, -5.1); K.mesh(new T.CylinderGeometry(.05, .05, .12, 8), c(0xe8e0cc), 9.4, .82, -4.95);
          K.tegu({ id: 'tee', x: 9.1, z: -3.9, r: 1.1, label: 'Joo jaamateed', fn() { const g = G(); g.fx('gulp'); g.say(g.P, K.pick(['nõges, pohl ja midagi', 'kuum nagu rongipidur', 'tass on 1870. aastast v']), 2.6); } });
          const tiiu = K.inimene({ x: 3.6, z: -5.4, a: 0, pose: 'istub', nimi: 'Tiiu', look: { age: 66, woman: true, hair: 0xd8d0c4, top: 0x6a4a7a, glasses: true }, jutt: ['ootan rongi aastast ammu', 'jänes käis just kassas', 'matkajad haisevad, aga toredalt'] });
          K.tegu({ id: 'tiiu', x: 3.6, z: -4.2, r: 1.1, label: 'Küsi rongi aega', fn() { G().say(tiiu, K.pick(['läks just, järgmine tuleb', 'kui perroonile jõuad, läinud', '260 meetrit jooksu, kallis']), 2.8); } });
        }
      },
      pood: {
        h: 3.4, tee(K) {
          const A = abi(K), { c, G, B, uks } = A, o = K.o, M = sildid(A, SILDID, kaart), X0 = -12.2, X1 = -3.5, Z = 6;
          asjad(G());
          K.pind(X0, -Z, X1, Z, 0);
          B(X0, -.2, -Z, X1, 0, Z, 0x8a6a44); B(X0, 3.4, -Z, X1, 3.55, Z, 0xefe6d0);
          for (const [x0, z0, x1, z1] of [[X0 - .2, -Z, X0, Z], [X1, -Z, X1 + .1, Z], [X0, -Z - .2, X1, -Z], [X0, Z, X1, Z + .2]]) B(x0, 0, z0, x1, 3.4, z1, 0xc89a62, true);
          uks(-8, -Z, 0, 0x7a2f24, VA); uks(X1, 0, -H2, PUIT, VA);
          A.aken(-5.2, -Z, 0, 1.1, 1, 1.8, VA); A.aken(-11, -Z, 0, 1.1, 1, 1.8, VA);
          K.uks(-8, -Z + .08, 0, { to: null, label: 'Mine linna', w: 1.6 }); K.uks(X1 - .08, 0, -H2, { to: 'saal', label: 'Mine ootesaali', w: 1.6 });
          B(-8.3, 3.3, -.3, -7.7, 3.4, .3, c(0xfff6e0, { emissive: 0xfff0d0 })); K.valgus(-8, 2.8, 0, 0xffeccc, 6.5, 10);
          // the counter, the seller and the shelves behind
          B(-10.2, 0, -2.6, -9.4, 1, 3, PUIT, true); B(-10.25, 1, -2.65, -9.35, 1.07, 3.05, 0x5a3a20);
          for (const y of [.7, 1.4, 2.1]) { B(X0, y, -3, X0 + .5, y + .05, 4, 0x5a3a20); for (let z = -2.8; z < 3.8; z += .42) { const k = Math.round(z * 3 + y * 5) % 4 & 3; B(X0 + .08, y + .05, z, X0 + .38, y + .3 + k * .05, z + .28, [0xb8402e, 0x3f6a4a, 0xd8b030, 0xc8ced2][k]); } }
          K.takista(X0, 0, -3, X0 + .55, 2.5, 4);
          pilt(K, M, 2, X0 + .06, 2.85, .5, 4, .4, H2);
          for (let i = 0; i < 6; i++) K.mesh(new T.CylinderGeometry(.04, .04, .3, 6), c(0xa8482e), -9.8, 1.12, -2.2 + i * .12).rotation.z = H2;
          for (let i = 0; i < 4; i++) K.mesh(new T.CylinderGeometry(.07, .07, .28, 8), c(0x5a3418), -9.8, 1.21, -.3 + i * .22);
          B(-10, 1.07, 1.4, -9.6, 1.25, 2, 0x8a5a24);
          const aino = K.inimene({ x: -10.55, z: .4, a: H2, pose: 'seisab', nimi: 'Aino', look: { age: 57, woman: true, hair: 0x8a3a1a, top: 0x3d5a40 }, jutt: ['moona või sa ei jõua', 'vorst on kohalik, mitte küsi kust', 'sääsemürk sai otsa juunis'] });
          const ost = (id, z, hind, label, fn) => K.tegu({ id, x: -8.8, z, r: 1, label: `${label} ${hind} €`, fn() { const g = G(); if (!g.maksa(hind)) return g.say(aino, 'raha enne, siis mets', 2.4); fn(g); } });
          ost('vorst', -1.9, 3, 'Osta matkavorsti', g => { g.take('aeg_vorst'); g.say(aino, 'lõke on maja ees', 2.6); });
          ost('kali', .1, 2, 'Osta kalja', g => { g.take('aeg_kali'); g.say(aino, 'käärib veel, ettevaatust', 2.4); });
          ost('leib', 1.9, 1, 'Osta leiba', g => { g.fx('gulp'); g.say(g.P, K.pick(['must leib, must huumor', 'pool pätsi korraga']), 2.4); o.leib = (o.leib || 0) + 1; if (o.leib == 1) g.add(20, 'varusid moona'); });
          // boots and packs by the wall
          B(-6.6, 0, 4.9, -4.2, .45, 6, PUIT, true); for (const x of [-6.2, -5.6, -4.9]) { B(x, .45, 5.1, x + .2, .72, 5.6, 0x5a3418); B(x + .24, .45, 5.1, x + .44, .72, 5.6, 0x5a3418); }
          K.tegu({ id: 'saapad', x: -5.4, z: 4, r: 1.2, label: 'Proovi matkasaapaid', fn() { G().say(G().P, K.pick(['number 47, mul 42', 'keegi on nendega juba käinud', 'kivi oli sees, tasuta']), 2.6); } });
          for (const [z, col] of [[-5.4, 0xb8402e], [-4.4, 0x2f6a8a], [-3.4, 0xd8b030]]) { B(X1 - .5, .9, z - .3, X1, 1.7, z + .3, col); B(X1 - .55, 1.15, z - .22, X1 - .5, 1.45, z + .22, 0x2a2a2e); }
          K.tegu({ id: 'kott', x: X1 - 1.3, z: -4.4, r: 1.2, label: 'Proovi seljakotti', fn() { const g = G(); g.fx('ow'); g.say(g.P, K.pick(['selg ütles ei', 'sinna mahub terve Mart', 'tühi ja juba raske']), 2.4); } });
        }
      }
    }
  });
}
