// Türi station: the long wooden wing with its canopy and the limestone end, the little narrow-gauge engine behind, flower beds, the cafe and the waiting room, the train to Viljandi. Frame: the middle of the house, +z the tracks, -z the street.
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
  const SEIN = 0x8ea878, VA = 0xf4f0e2, PRUUN = 0x5c3a28, KATUS = 0x8a4434, MUST = 0x232528;
  const SILDID = [['TÜRI', '#f2efe4', '#20262c'], ['TÜRI JAAM', '#2f4a30', '#f4f0e2'], ['KOHVIK VAKSAL', '#f4f0e2', '#7a2f24'], ['VILJANDI  →', '#20366a', '#ffffff'], ['VEDUR, mis ei sõida enam', '#e8e2d0', '#2b2320'], ['TÜRI, KEVADPEALINN', '#3a6a3a', '#ffe66a'], ['OOTESAAL', '#f4f0e2', '#2f4a30'], ['ÄRA NÄPI (näpi vaikselt)', '#f2efe4', '#7a2f24']];
  const lill = (K, x, y, z, r) => { const v = [0xd83a4a, 0xf2c12a, 0xe870a0, 0x8a5ad0, 0xf2f0e8][r % 5]; K.mesh(new T.BoxGeometry(.04, .3, .04), K.mat(0x3f7a34), x, y + .15, z); K.mesh(new T.SphereGeometry(.09, 6, 4), K.mat(v), x, y + .33, z); };
  // the little narrow-gauge engine on its stretch of track, its nose to +x
  function vedur(K, A, x, z) {
    const { c, B, maa } = A, y = maa(x, z), sil = (r, l, dx, yy, co) => K.mesh(new T.CylinderGeometry(r, r, l, 12), c(co), x + dx, y + yy, z).rotation.z = H2;
    B(x - 4.6, y - .3, z - 1.3, x + 4.6, y + .12, z + 1.3, 0x8a857a);
    for (let d = -4.4; d < 4.5; d += .55) B(x + d, y + .12, z - .9, x + d + .2, y + .2, z + .9, 0x4a3420);
    for (const s of [-.45, .45]) B(x - 4.5, y + .2, z + s - .04, x + 4.5, y + .28, z + s + .04, 0x6a6e74);
    B(x - 3.4, y + .85, z - .85, x + 3.2, y + 1.1, z + .85, 0x8a2a22);
    sil(.72, 3.6, 1, 1.82, MUST); sil(.76, .14, .1, 1.82, 0x8a2a22); sil(.76, .14, 2, 1.82, 0x8a2a22); sil(.55, .2, 2.9, 1.82, 0x4a4c50);
    K.mesh(new T.CylinderGeometry(.32, .2, 1, 10), c(MUST), x + 2.3, y + 2.95, z); K.mesh(new T.SphereGeometry(.34, 10, 6, 0, PI * 2, 0, H2), c(0xc8a23c), x + .9, y + 2.5, z);
    B(x - 2.6, y + 1.1, z - .95, x - .8, y + 2.1, z + .95, 0x24402c); for (const s of [-.9, .9]) for (const d of [-2.55, -.9]) B(x + d, y + 2.1, z + s - .05, x + d + .1, y + 3.15, z + s + .05, 0x24402c); B(x - 2.8, y + 3.15, z - 1.1, x - .6, y + 3.3, z + 1.1, MUST);
    B(x - 3.4, y + 1.1, z - .85, x - 2.7, y + 2, z + .85, 0x24402c);
    for (const d of [-2.6, -1.4, 0, 1.2, 2.4]) for (const s of [-.62, .62]) { K.mesh(new T.CylinderGeometry(.46, .46, .12, 12), c(0xa83428), x + d, y + .74, z + s).rotation.x = H2; B(x + d - .06, y + .68, z + s * 1.12 - .02, x + d + .06, y + .8, z + s * 1.12 + .02, 0xd8dce0); }
    B(x - .1, y + .7, z - .72, x + 2.5, y + .78, z - .7, 0xd8dce0); B(x - .1, y + .7, z + .7, x + 2.5, y + .78, z + .72, 0xd8dce0);
    K.takista(x - 3.5, y - .5, z - 1, x + 3.3, y + 3, z + 1);
  }

  Koht({
    id: 'tyri_jaam', nimi: 'Türi raudteejaam', x: 40289.8, z: 68757.7, a: 3.088, r: 150, kaugus: 420, etak: [448906], jata: false, takso: [40290.9, 68811.8, 1.522],
    valis(K) {
      const A = abi(K), { c, G, B, maa, mur, seinad, kelp, viil, aken, uks, pink, perroon, lamp, q } = A, o = K.o, lauaM = A.tex(lauad, SEIN), paeM = c(0xb4af9e), M = sildid(A, SILDID);
      // the long wooden wing and the limestone end of two storeys
      K.takista(-31.4, -.5, -6.6, 1, 4, 5.2); K.takista(1, -.5, -6, 14.8, 4, 6.8);
      seinad(lauaM, -31.4, -6.6, 1, 5.2, -.3, 4.2); kelp(-32, -7.2, 1, 5.8, 4.2, 2.3, KATUS, 3.4);
      B(1, -.3, -6, 14.8, 6.4, 6.8, paeM); viil(1, -6, 14.8, 6.8, 6.4, 3.2, KATUS, paeM, 'z', .6);
      // blocks of limestone on the four faces
      for (const [x, z, a, l] of [[7.9, 6.8, 0, 13.8], [7.9, -6, PI, 13.8], [14.8, .4, H2, 12.8], [1, .4, -H2, 12.8]]) { const k = A.pinnal(x, z, a); for (let y = .05; y < 6; y += .55) for (let u = -l / 2; u < l / 2 - .4;) { const w = Math.min(.9 + K.rnd() * 1.3, l / 2 - u); k(u + .04, y, u + w - .04, y + .47, 0, .02, [0xc9c4b3, 0xa39e8f, 0xbcb59f][K.rnd() * 3 | 0]); u += w; } }
      for (const [z, zp, a] of [[5.2, 6.8, 0], [-6.6, -6, PI]]) {
        for (const x of [-29, -26.4, -19.8, -17.2, -14.6, -12, -9.4, -6.8, -4.2, -1.6]) aken(x, z, a, 1.1, 1.05, 1.9, VA, PRUUN);
        for (const x of [3, 5.2, 10.4, 12.6]) aken(x, zp, a, 1, 1.05, 1.9, VA, PRUUN);
        for (const x of [3.6, 7.8, 12]) aken(x, zp, a, 4.1, .95, 1.5, VA, PRUUN);
        aken(7.8, zp, a, 6.9, .8, .9, VA, PRUUN);
        uks(-23, z, a, PRUUN, VA); uks(7.8, zp, a, 0x2f4a30, VA);
      }
      for (const x of [-31.4, 1]) for (const z of [-6.6, 5.2]) B(x - .12, .4, z - .12, x + .12, 4.2, z + .12, VA);
      for (const z of [-3.4, 0, 2.6]) aken(-31.4, z, -H2, 1.1, 1, 1.9, VA, PRUUN);
      for (const z of [-2.6, 3]) { aken(14.8, z, H2, 1.1, 1, 1.9, VA, PRUUN); aken(14.8, z, H2, 4.1, .9, 1.5, VA, PRUUN); }
      for (const x of [-24, -10, 5]) B(x, 5, -1, x + .7, x > 0 ? 10.4 : 7.3, -.3, 0x9a5a44);
      // the long canopy on wooden posts with its sawn edge
      q(KATUS, [[-31.8, 3.25, 9.6], [1, 3.25, 9.6], [1, 3.9, 5.2], [-31.8, 3.9, 5.2]]); q(0x6a4a34, [[1, 3.21, 9.6], [-31.8, 3.21, 9.6], [-31.8, 3.86, 5.2], [1, 3.86, 5.2]]);
      for (let x = -31.8; x < .8; x += .5) B(x, 2.98 + (Math.round(x * 2) & 1) * .12, 9.55, x + .42, 3.28, 9.62, VA);
      for (let x = -31.2; x < 1; x += 6.2) { B(x - .1, 0, 9.3, x + .1, 3.22, 9.5, PRUUN, true); for (const s of [-1, 1]) K.mesh(new T.BoxGeometry(.09, 1, .09), c(PRUUN), x + s * .36, 2.75, 9.4).rotation.z = -s * PI / 4; }
      for (const x of [-28, -16, -4]) pink(x, 5.8, 0, 0x2f4a30);
      pilt(K, M, 1, -13, 2.72, 9.66, 4.4, .42); pilt(K, M, 2, 7.8, 3.3, 6.88, 3.8, .36); pilt(K, M, 2, 7.8, 3.3, -6.08, 3.8, .36, PI); pilt(K, M, 1, -13, 3.5, -6.68, 4.4, .42, PI);
      K.uks(-23, 5.25, 0, { to: 'saal', label: 'Mine ootesaali', w: 1.6 }); K.uks(-23, -6.65, PI, { to: 'saal', label: 'Mine ootesaali', w: 1.6 }); K.uks(7.8, 6.85, 0, { to: 'kohvik', label: 'Mine kohvikusse', w: 1.6 }); K.uks(7.8, -6.05, PI, { to: 'kohvik', label: 'Mine kohvikusse', w: 1.6 });
      // flower beds of the spring capital
      let n = 0; for (const [x0, z0] of [[-19, -10], [-11, -10], [-3, -10]]) { const y = maa(x0 + 2, z0); B(x0, y - .3, z0 - .7, x0 + 4, y + .16, z0 + .7, 0x5a3a24); for (let i = 0; i < 8; i++) for (const d of [-.4, 0, .4]) lill(K, x0 + .3 + i * .48, y + .1, z0 + d, n++); }
      { const y = maa(-7, -13); B(-7.05, y - .2, -13.05, -6.95, y + 1.4, -12.95, PRUUN, true); pilt(K, M, 5, -7, y + 1.5, -13.06, 2.6, .25, PI); pilt(K, M, 5, -7, y + 1.5, -12.94, 2.6, .25); }
      K.tegu({ id: 'lilled', x: -9, z: -11.6, y: maa(-9, -11.6), r: 1.6, label: 'Nuusuta lilli', fn() { const g = G(); g.say(g.P, K.pick(['APSIHH', 'lõhnab nagu kevad', 'mesilane oli juba ees']), 2.4); o.lill = (o.lill || 0) + 1; if (o.lill == 1) g.add(20, 'nuusutasid Türi lilli'); } });
      // the engine behind the house, quiet
      vedur(K, A, -10, -34); { const y = maa(-10, -31.5); B(-10.05, y - .2, -31.55, -9.95, y + 1.1, -31.45, 0x50565c, true); pilt(K, M, 4, -10, y + 1.15, -31.44, 2.4, .23); }
      K.tegu({ id: 'vedur', x: -10, z: -30, y: maa(-10, -30), r: 1.6, label: 'Vaata vedurit', fn() { G().say(G().P, K.pick(['väike, aga aus', 'kitsas rööbas, suur korsten', 'ta vedas rohkem kui meie']), 2.6); } });
      // the platforms, the planks across, the signs and the train to Viljandi
      perroon(-30, 16, 9.8, 16.7); perroon(16, 112, 12.4, 16.7); perroon(20, 110, 20.1, 22.8);
      for (const x of [22, 104]) for (let z = 16.7; z < 20.1; z += .42) { const y = maa(x, z); B(x, y - .2, z, x + 2, y + .1, z + .36, 0x6a5236); }
      for (const x of [34, 64, 94]) lamp(x, 13);
      for (const x of [48, 82]) { const y = maa(x, 13); for (const d of [-1.3, 1.3]) B(x + d - .06, y, 12.94, x + d + .06, y + 2.9, 13.06, 0x50565c, true); B(x - 1.5, y + 2.3, 12.92, x + 1.5, y + 2.9, 13.08, 0x20262c); pilt(K, M, 0, x, y + 2.6, 12.9, 2.8, .4, PI); pilt(K, M, 0, x, y + 2.6, 13.1, 2.8, .4); }
      { const y = maa(73, 13); B(72.95, y, 12.95, 73.05, y + 2.4, 13.05, 0x50565c, true); pilt(K, M, 3, 73, y + 2.2, 13.06, 1.9, .3); pilt(K, M, 3, 73, y + 2.2, 12.94, 1.9, .3, PI); }
      for (const x of [56, 90]) pink(x, 13.2, 0, 0x2f4a30, maa(x, 13) + .3);
      rong(K, A, 40, 82, 24.6);
      const y = maa(60, 15) + .3, saatja = K.inimene({ x: 58, z: 15.6, y, a: PI, pose: 'seisab', nimi: 'vagunisaatja', look: { age: 52, woman: true, hair: 0x4a2a1a, top: 0xe06a1c }, jutt: ['Viljandi poole, palun', 'uks sulgub, pill ka', 'Lellest tulime, ära küsi'] });
      K.tegu({ id: 'saatja', x: 58, z: 14.4, y, r: 1.4, label: 'Küsi Viljandi kohta', fn() { G().say(saatja, K.pick(['seal on pärimus ja mäed', 'tund aega ja oled pillimees', 'viimane rong tagasi on täna eile']), 2.8); } });
      K.inimene({ x: 90, z: 13.2, y: maa(90, 13) + .3, a: 0, pose: 'istub', nimi: 'Aivar', look: { age: 58, hair: 0x9a948a, beard: true, top: 0x5a4a30 }, jutt: ['vanasti läks siit Tamsalu rong', 'ootan niisama', 'sõlmjaam oli, suur asi'] });
    },
    sees: {
      saal: {
        h: 3.4, tee(K) {
          const A = abi(K), { c, G, B, pink, uks } = A, o = K.o, M = sildid(A, SILDID), X0 = -31.1, X1 = -14.8, Z0 = -6.2, Z1 = 4.9;
          K.pind(X0, Z0, X1, Z1, 0);
          B(X0, -.2, Z0, X1, 0, Z1, 0x8a6440); for (let x = X0 + .5; x < X1; x += .5) B(x, 0, Z0, x + .025, .006, Z1, 0x5a3e28); B(X0, 3.4, Z0, X1, 3.55, Z1, 0xf0ead8);
          for (const [x0, z0, x1, z1] of [[X0 - .2, Z0, X0, Z1], [X1, Z0, X1 + .1, Z1], [X0, Z0 - .2, X1, Z0], [X0, Z1, X1, Z1 + .2]]) { B(x0, 0, z0, x1, 1.15, z1, 0x3f6a4a, true); B(x0, 1.15, z0, x1, 3.4, z1, 0xe4e0c4, true); }
          uks(-23, Z0, 0, PRUUN, VA); uks(-23, Z1, PI, PRUUN, VA); uks(X1, -.6, -H2, PRUUN, VA);
          for (const x of [-29, -26.4, -19.8, -17.2]) { A.aken(x, Z0, 0, 1.1, 1.05, 1.9, VA, PRUUN); A.aken(x, Z1, PI, 1.1, 1.05, 1.9, VA, PRUUN); }
          K.uks(-23, Z0 + .08, 0, { to: null, label: 'Mine linna', w: 1.6 }); K.uks(-23, Z1 - .08, PI, { to: null, label: 'Mine perroonile', w: 1.6 }); K.uks(X1 - .08, -.6, -H2, { to: 'kohvik', label: 'Mine kohvikusse', w: 1.6 });
          for (const x of [-27, -19]) { B(x - .3, 3.3, -.9, x + .3, 3.4, -.3, c(0xfff6e0, { emissive: 0xfff0d0 })); K.valgus(x, 2.8, -.6, 0xffeccc, 6, 10); }
          pilt(K, M, 6, -23, 3.05, Z0 + .06, 2.4, .23);
          // the model railway on its table
          B(-29, .72, -2.2, -25.4, .8, 1.2, 0x4f7a3a, true); for (const x of [-28.8, -25.6]) for (const z of [-2, 1]) B(x - .06, 0, z - .06, x + .06, .72, z + .06, PRUUN);
          const ox = -27.2, oz = -.5; K.mesh(new T.TorusGeometry(1.2, .025, 4, 32), c(0x50565c), ox, .815, oz).rotation.x = H2; B(ox - .3, .8, oz - .2, ox + .3, 1.15, oz + .2, 0xd8c8a0); K.mesh(new T.ConeGeometry(.42, .3, 4), c(0xa84a3a), ox, 1.3, oz).rotation.y = PI / 4;
          const vag = [0xb8402e, 0xd8b030, 0x2f5a8a].map((v, i) => { const m = new T.Mesh(new T.BoxGeometry(.34, .18, .16), c(v)); K.g.add(m); K.lahti(m); return m; });
          let kiirus = 0, nurk = 0; const sea = () => vag.forEach((m, i) => { const a = nurk - i * .33; m.position.set(ox + Math.sin(a) * 1.2, .92, oz + Math.cos(a) * 1.2); m.rotation.y = a; }); sea();
          K.tick(dt => { if (kiirus <= 0) return; kiirus = Math.max(0, kiirus - dt * .12); nurk += dt * Math.min(1.6, kiirus * 2); sea(); });
          K.tegu({ id: 'mang', x: -24.7, z: -.5, r: 1.2, label: 'Käivita mängurong', fn() { const g = G(); kiirus = 1; g.fx('clank'); g.say(g.P, K.pick(['TUUT TUUT', 'jõuab enne päris rongi', 'mina olen nüüd depooülem']), 2.4); o.mang = (o.mang || 0) + 1; if (o.mang == 1) g.add(30, 'panid Türi rongi sõitma'); } });
          // the semaphore lever and its arm, the cap on its hook
          B(-17.4, 0, 3.4, -16.4, .2, 4.2, 0x4a4c50, true); const hoob = K.lahti(K.mesh(new T.BoxGeometry(.08, 1.2, .08), c(0xb8402e), -16.9, .75, 3.8)); hoob.rotation.z = .4;
          B(-15.6, 0, 4.35, -15.45, 2.8, 4.5, 0x50565c, true); const tiib = new T.Group(), tm = new T.Mesh(new T.BoxGeometry(1, .18, .05), c(0xd83a2a)); tm.position.x = -.45; tiib.add(tm); tiib.position.set(-15.55, 2.65, 4.32); K.g.add(tiib); K.lahti(tiib);
          K.tegu({ id: 'hoob', x: -16.8, z: 2.6, r: 1.2, label: 'Tõmba semafori hooba', fn() { const g = G(), ules = hoob.rotation.z > 0; hoob.rotation.z = ules ? -.4 : .4; tiib.rotation.z = ules ? -.8 : 0; g.fx('clank'); g.say(g.P, ules ? 'tee on vaba, vist' : 'STOI. rong seisab', 2.4); } });
          pilt(K, M, 7, -16.9, 2.3, Z1 - .04, 2.4, .23, PI);
          B(X0, 1.7, 2.6, X0 + .25, 1.76, 3.4, PRUUN); K.mesh(new T.CylinderGeometry(.2, .2, .14, 10), c(0x20366a), X0 + .18, 1.83, 3); B(X0 + .2, 1.76, 2.84, X0 + .45, 1.79, 3.16, MUST);
          K.tegu({ id: 'myts', x: X0 + 1.1, z: 3, r: 1.2, label: 'Proovi jaamaülema mütsi', fn() { G().say(G().P, K.pick(['nüüd kuulavad kõik', 'pea on liiga suur', 'lehvitasin, keegi ei sõitnud']), 2.6); } });
          for (const [x, z, a] of [[-20, -5.6, 0], [-26.4, -5.6, 0], [-26.4, 4.3, PI], [-20, 4.3, PI]]) pink(x, z, a, PRUUN, 0);
          const juhan = K.inimene({ x: -20, z: -5.6, a: 0, pose: 'istub', nimi: 'Juhan', look: { age: 71, hair: 0xd8d8d8, top: 0x4a5a6a, glasses: true }, jutt: ['mängurong on täpsem kui päris', 'mina olin vedurijuht. mänguveduril', 'ära hooba katki tõmba'] });
          K.tegu({ id: 'juhan', x: -20, z: -4.4, r: 1.1, label: 'Küsi vana aega', fn() { G().say(juhan, K.pick(['siit sõitis viie suunda', 'pilet maksis kopikaid ja närvid', 'kevadel oli terve perroon nartsisse']), 2.8); } });
        }
      },
      kohvik: {
        h: 3.4, tee(K) {
          const A = abi(K), { c, G, B, uks } = A, o = K.o, M = sildid(A, SILDID), X0 = -14.6, X1 = 14.4, Z0 = -5.6, Z1 = 4.9;
          K.pind(X0, Z0, X1, Z1, 0);
          B(X0, -.2, Z0, X1, 0, Z1, 0x7a5232); for (let z = Z0 + .5; z < Z1; z += .5) B(X0, 0, z, X1, .006, z + .025, 0x4a3018); B(X0, 3.4, Z0, X1, 3.55, Z1, 0xf4efe0);
          for (const [x0, z0, x1, z1] of [[X0 - .1, Z0, X0, Z1], [X1, Z0, X1 + .2, Z1], [X0, Z0 - .2, X1, Z0], [X0, Z1, X1, Z1 + .2]]) { B(x0, 0, z0, x1, 1, z1, PRUUN, true); B(x0, 1, z0, x1, 3.4, z1, 0xe8cfa0, true); }
          uks(7.8, Z0, 0, 0x2f4a30, VA); uks(7.8, Z1, PI, 0x2f4a30, VA); uks(X0, -.6, H2, PRUUN, VA);
          for (const x of [-12, -6.8, -1.6, 3.4, 11.8]) { A.aken(x, Z0, 0, 1.1, 1.05, 1.8, VA, PRUUN); A.aken(x, Z1, PI, 1.1, 1.05, 1.8, VA, PRUUN); }
          K.uks(7.8, Z0 + .08, 0, { to: null, label: 'Mine linna', w: 1.6 }); K.uks(7.8, Z1 - .08, PI, { to: null, label: 'Mine perroonile', w: 1.6 }); K.uks(X0 + .08, -.6, H2, { to: 'saal', label: 'Mine ootesaali', w: 1.6 });
          for (const x of [-8, 1, 10]) { K.mesh(new T.ConeGeometry(.35, .25, 10), c(0xd88a3a), x, 2.85, -.3); B(x - .01, 2.95, -.31, x + .01, 3.4, -.29, MUST); K.valgus(x, 2.6, -.3, 0xffd9a0, 5, 9); }
          // the counter at the far end and what is sold
          B(12.4, 0, -3.8, 13.1, 1.05, 2, 0x2f4a30, true); B(12.35, 1.05, -3.85, 13.15, 1.12, 2.05, 0x5a3420);
          for (const y of [1.5, 2.1]) { B(X1 - .3, y, -3.4, X1, y + .05, 1.6, PRUUN); for (let i = 0; i < 12; i++) K.mesh(new T.CylinderGeometry(.09, .09, .24, 8), c([0xd89a20, 0xb8402e, 0x4f7a3a, 0xf2efe4][(i + (y > 2)) % 4]), X1 - .16, y + .17, -3.2 + i * .42); }
          K.mesh(new T.CylinderGeometry(.24, .26, .4, 12), c(0x8a8e94), 12.75, 1.32, -3); for (let i = 0; i < 4; i++) K.mesh(new T.SphereGeometry(.11, 8, 5).scale(1.3, .55, 1), c(0xc8903a), 12.75, 1.18, .2 + i * .36);
          pilt(K, M, 2, X1 - .03, 2.85, -1, 3.6, .34, -H2);
          const sirje = K.inimene({ x: 13.5, z: -1, a: -H2, pose: 'tootab', nimi: 'Sirje', look: { age: 55, woman: true, hair: 0xc8a050, top: 0xa84a3a }, jutt: ['supp on rongi ootamise vastu', 'kaneelirull on täna pehme', 'siin ei kiirusta keegi'] });
          const osta = (id, z, hind, label, utle) => K.tegu({ id, x: 11.6, z, r: 1, label: `${label} ${hind} €`, fn() { const g = G(); if (!g.maksa(hind)) return g.say(sirje, 'võlgu ei anna', 2.2); g.fx('gulp'); g.say(g.P, K.pick(utle), 2.4); o[id] = (o[id] || 0) + 1; if (o[id] == 1) g.add(20, 'sõid Türi jaamas'); } });
          osta('supp', -2.8, 4, 'Telli seljanka', ['kõht tänab, keel kurdab', 'kurk oli põhjas peidus']); osta('rull', -1, 2, 'Telli kaneelirull', ['soe ja kleepuv', 'kaneel ninas']); osta('morss', .8, 1, 'Telli morss', ['jõhvikas, silmad kinni', 'hapu nagu hommik']);
          for (const [x, z] of [[-10, -3.2], [-10, 2], [-4, -3.2], [-4, 2], [2, 2.2], [2, -3.2]]) { B(x - .55, .72, z - .45, x + .55, .77, z + .45, 0xf2efe4); B(x - .06, 0, z - .06, x + .06, .72, z + .06, MUST); K.takista(x - .55, 0, z - .45, x + .55, .77, z + .45); lill(K, x, .75, z, Math.round(x + z * 3) & 7); for (const s of [-1, 1]) { B(x + s * .95 - .22, .4, z - .22, x + s * .95 + .22, .46, z + .22, PRUUN); B(x + s * 1.17 - .03, .46, z - .22, x + s * 1.17 + .03, 1, z + .22, PRUUN); K.iste(x + s * .95, z, -s * H2, { h: .46 }); } }
          // the piano
          B(-14.6, 0, 2.2, -13.8, 1.3, 4, 0x1c1c1f, true); B(-13.8, .72, 2.3, -13.5, .8, 3.9, 0xf2efe4); for (let z = 2.4; z < 3.85; z += .16) B(-13.7, .8, z, -13.52, .82, z + .07, MUST);
          K.tegu({ id: 'klaver', x: -12.6, z: 3.1, r: 1.3, label: 'Mängi klaverit', fn() { const g = G(); g.fx('clank'); g.say(g.P, K.pick(['PLÕNN', 'ainult kirbuvalss tuli välja', 'Sirje vaatas kurjalt']), 2.4); o.klaver = (o.klaver || 0) + 1; if (o.klaver == 3) g.add(40, 'andsid Türil kontserdi'); } });
        }
      }
    }
  });
}
