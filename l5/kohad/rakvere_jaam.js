// Rakvere station: the plain stone house of 1946 with white pilasters and a clock gable, the flea market inside, the long platform, the train towards Narva and the tank wagons. Frame: the middle of the house, +z the tracks, -z the street.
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
  // limestone laid in blocks
  const paas = g => { let s = 11; const r = () => (s = s * 16807 % 2147483647) / 2147483647; g.fillStyle = '#8f8b80'; g.fillRect(0, 0, 512, 512); for (let j = 0; j < 14; j++) for (let x = -r() * 60; x < 512;) { const w = 44 + r() * 70, v = r() * 36 | 0; g.fillStyle = `rgb(${170 + v},${166 + v},${150 + v})`; g.fillRect(x + 1.5, j * 512 / 14 + 1.5, w - 3, 512 / 14 - 3); if (x < 0) g.fillRect(x + 513.5, j * 512 / 14 + 1.5, w - 3, 512 / 14 - 3); x += w; } };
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
  const SEIN = 0xd9b596, VA = 0xf3efe6, KATUS = 0x6e3d33, UKS = 0x5a3a2a, ROHE = 0x55705a, MUST = 0x232528;
  const SILDID = [['RAKVERE', '#f2efe4', '#20262c'], ['RAKVERE JAAM', '#f3efe6', '#6e3d33'], ['VANAKRAAMITURG', '#3a2a1a', '#ffd86a'], ['NARVA  →', '#20366a', '#ffffff'], ['KÕIK ON VANA', '#f3efe6', '#7a2f24'], ['KASSA', '#20262c', '#ffd23a'], ['OOTESAAL', '#f3efe6', '#2b2320'], ['raha tagasi ei saa. keegi pole saanud', '#f2efe4', '#7a2f24']];
  // a tank wagon from x to x + 11 on the track at z
  function paak(K, A, x, z) {
    const { c, B, maa } = A, y = maa(x + 5.5, z) + .05, sil = (r, l, col) => K.mesh(new T.CylinderGeometry(r, r, l, 12), c(col), x + 5.5, y + 2.25, z).rotation.z = H2;
    B(x + .2, y + .8, z - 1.2, x + 10.8, y + 1.05, z + 1.2, 0x2b2d30); sil(1.25, 9.6, 0x3c4046); for (const d of [-2.8, 2.8]) K.mesh(new T.CylinderGeometry(1.29, 1.29, .2, 12), c(0x8a2a22), x + 5.5 + d, y + 2.25, z).rotation.z = H2;
    B(x + 5, y + 3.4, z - .4, x + 6, y + 3.85, z + .4, 0x2b2d30);
    for (const d of [1.4, 2.6, 8.4, 9.6]) for (const s of [-.78, .78]) K.mesh(new T.CylinderGeometry(.42, .42, .14, 8), c(MUST), x + d, y + .42, z + s).rotation.x = H2;
  }

  Koht({
    id: 'rakvere_jaam', nimi: 'Rakvere raudteejaam', x: 92479.1, z: 5684.8, a: 3.396, r: 140, kaugus: 420, etak: [285968], jata: false, takso: [92484.4, 5706.4, -2.356],
    valis(K) {
      const A = abi(K), { c, G, B, maa, mur, viil, kelp, aken, uks, pink, perroon, lamp, q } = A, o = K.o, paeM = A.tex(paas, 0xc8c2b4), M = sildid(A, SILDID);
      // a plain plastered stone house with white pilasters, a taller middle with a gable and a clock
      K.takista(-20, -.5, -6.4, 20, 4, 6.4); K.takista(-5, -.5, -7, 5, 4, 7);
      B(-20, -.3, -6.4, 20, 5, 6.4, SEIN); B(-5, -.3, -7, 5, 5.8, 7, SEIN);
      A.seinad(paeM, -20.08, -6.48, -5, 6.48, -.3, .7); A.seinad(paeM, 5, -6.48, 20.08, 6.48, -.3, .7); A.seinad(paeM, -5.08, -7.08, 5.08, 7.08, -.3, .7);
      B(-20.3, 4.9, -6.7, -5, 5.15, 6.7, VA); B(5, 4.9, -6.7, 20.3, 5.15, 6.7, VA); B(-5.3, 5.7, -7.3, 5.3, 6, 7.3, VA);
      kelp(-20.3, -6.7, -4.9, 6.7, 5.15, 2.8, KATUS, 4); kelp(4.9, -6.7, 20.3, 6.7, 5.15, 2.8, KATUS, 4);
      const sm = K.mat(SEIN); viil(-5, -7, 5, 7, 6, 2.6, KATUS, sm, 'z', .45);
      for (const s of [-1, 1]) {
        const a = s > 0 ? 0 : PI, z = s * 6.4, zk = s * 7;
        for (const x of [-18, -15, -9, -6.8, 7, 9.4, 16, 18.4]) aken(x, z, a, 1.2, 1.15, 2.5, VA);
        for (const x of [-3.3, 3.3]) aken(x, zk, a, 1.2, 1.2, 3, VA);
        for (const x of [-19.7, -16.5, -13.5, -10.6, -5.4, 5.4, 8.2, 14.6, 17.2, 19.7]) B(x - .22, .7, z - .06, x + .22, 4.9, z + .06, VA);
        for (const x of [-4.8, -1.75, 1.75, 4.8]) B(x - .22, .7, zk - .07, x + .22, 5.7, zk + .07, VA);
        uks(0, zk, a, UKS, VA); uks(-12, z, a, ROHE, VA); uks(12, z, a, UKS, VA);
        K.mesh(new T.CylinderGeometry(.7, .7, .12, 16), c(MUST), 0, 7, s * 7.05).rotation.x = H2; K.mesh(new T.CylinderGeometry(.6, .6, .1, 16), c(0xf6f4ee), 0, 7, s * 7.1).rotation.x = H2; B(-.035, 7, s * 7.16 - .01, .035, 7.48, s * 7.16 + .01, MUST); B(0, 6.97, s * 7.16 - .01, .34, 7.04, s * 7.16 + .01, MUST);
      }
      for (const x of [-20, 20]) for (const z of [-3, 1]) aken(x, z + 1, Math.sign(x) * H2, 1.2, 1.1, 2.4, VA);
      for (const x of [-14, 13]) B(x, 6, -.4, x + .8, 9, .4, 0xb89a80);
      pilt(K, M, 1, 0, 4.9, 7.12, 4.6, .43); pilt(K, M, 1, 0, 4.9, -7.12, 4.6, .43, PI); pilt(K, M, 2, -12, 3.75, -6.52, 4, .37, PI); pilt(K, M, 2, -12, 3.75, 6.52, 4, .37);
      K.uks(0, 7.05, 0, { to: 'saal', label: 'Mine ootesaali', w: 1.6 }); K.uks(0, -7.05, PI, { to: 'saal', label: 'Mine ootesaali', w: 1.6 }); K.uks(-12, 6.45, 0, { to: 'turg', label: 'Mine vanakraami', w: 1.6 }); K.uks(-12, -6.45, PI, { to: 'turg', label: 'Mine vanakraami', w: 1.6 }); K.uks(12, 6.45, 0, { to: 'saal', label: 'Mine ootesaali', w: 1.6 }); K.uks(12, -6.45, PI, { to: 'saal', label: 'Mine ootesaali', w: 1.6 });
      // the junk that did not fit inside, the benches
      B(-18.6, 0, -8.6, -16.2, .75, -7.4, 0x8a6038, true); K.mesh(new T.CylinderGeometry(.22, .28, .5, 10), c(0xc8a23c), -18, 1, -8); K.mesh(new T.ConeGeometry(.35, .5, 10, 1, true), c(0xc8a23c), -17, 1.15, -8).rotation.z = 1; B(-16.8, .75, -8.3, -16.35, 1.15, -7.8, 0x6a3a2a);
      for (const x of [-15, -9.6]) { K.mesh(new T.TorusGeometry(.45, .05, 5, 16), c(MUST), x, .5, -7.6); B(x - .03, .05, -7.63, x + .03, .95, -7.57, 0x8a8e94); }
      K.tegu({ id: 'letid', x: -17.4, z: -9.3, r: 1.5, label: 'Sobra õuekraamis', fn() { const g = G(); g.say(g.P, K.pick(['grammofon ilma nõelata', 'samovar, mõlgiga', 'üks suusk. jälle']), 2.4); o.soba = (o.soba || 0) + 1; if (o.soba == 1) g.add(20, 'sobrasid Rakvere kraamis'); } });
      pink(-7.5, -7.5, PI, ROHE); pink(8, -7.5, PI, ROHE); pink(-7.5, 7.5, 0, ROHE); pink(8, 7.5, 0, ROHE);
      // the platforms, the planks across, signs
      perroon(-40, 18, 8.4, 13.2); perroon(-108, 16, 16.8, 21.8);
      for (const x of [-104, -38, 8]) for (let z = 13.2; z < 16.8; z += .42) { const y = maa(x, z); B(x, y - .2, z, x + 2, y + .1, z + .36, 0x6a5236); }
      for (const x of [-96, -72, -50, -26, -2]) lamp(x, 19.3);
      for (const x of [-84, -38]) { const y = maa(x, 19.3); for (const d of [-1.3, 1.3]) B(x + d - .06, y, 19.24, x + d + .06, y + 2.9, 19.36, 0x50565c, true); B(x - 1.5, y + 2.3, 19.22, x + 1.5, y + 2.9, 19.38, 0x20262c); pilt(K, M, 0, x, y + 2.6, 19.2, 2.8, .4, PI); pilt(K, M, 0, x, y + 2.6, 19.4, 2.8, .4); }
      { const y = maa(-62, 19.3); B(-62.05, y, 19.25, -61.95, y + 2.4, 19.35, 0x50565c, true); pilt(K, M, 3, -62, y + 2.2, 19.36, 1.9, .3); pilt(K, M, 3, -62, y + 2.2, 19.24, 1.9, .3, PI); }
      for (const x of [-68, -30]) pink(x, 19.3, PI, ROHE, maa(x, 19) + .3);
      rong(K, A, -48, -6, 23.6);
      for (let i = 0; i < 6; i++) paak(K, A, -52 + i * 12, 34.2);
      K.takista(-52, -.5, 32.8, 19, 4, 35.6);
      const y = maa(-20, 20) + .3, saatja = K.inimene({ x: -20, z: 20.6, y, a: PI, pose: 'seisab', nimi: 'vagunisaatja', look: { age: 36, woman: true, hair: 0x1c140e, top: 0xe06a1c }, jutt: ['Narva rong, palun istuda', 'Jõhvi on enne Narvat', 'tarvast rongi ei lasta'] });
      K.tegu({ id: 'saatja', x: -20, z: 19.4, y, r: 1.4, label: 'Küsi Narva kohta', fn() { G().say(saatja, K.pick(['seal on kindlus ja jõgi', 'poolteist tundi, võta võileib', 'Kabalas peatub ka, ära naera']), 2.8); } });
      K.tegu({ id: 'paagid', x: -12, z: 21, y, r: 1.4, label: 'Loe vaguneid', fn() { G().say(G().P, K.pick(['kuus. või seitse', 'sees võiks olla kali', 'kaubarong ootab juba teisipäevast']), 2.6); } });
      K.inimene({ x: -68, z: 19.3, y: maa(-68, 19) + .3, a: PI, pose: 'istub', nimi: 'Kalju', look: { age: 64, hair: 0x8a8278, top: 0x4a4a30 }, jutt: ['ostsin turult lambi', 'lamp ei põle, aga ilus', 'Narva sõidan õe juurde'] });
    },
    sees: {
      saal: {
        h: 4, tee(K) {
          const A = abi(K), { c, G, B, pink, uks } = A, o = K.o, M = sildid(A, SILDID), X0 = -4.7, X1 = 19.6, Z = 6;
          K.pind(X0, -Z, X1, Z, 0);
          B(X0, -.2, -Z, X1, 0, Z, 0xb8a890); for (let x = X0; x < X1; x += 1.2) B(x, 0, -Z, x + .03, .006, Z, 0x8a7c68); for (let z = -Z + 1.2; z < Z; z += 1.2) B(X0, 0, z, X1, .006, z + .03, 0x8a7c68); B(X0, 4, -Z, X1, 4.15, Z, VA);
          for (const [x0, z0, x1, z1] of [[X0 - .1, -Z, X0, Z], [X1, -Z, X1 + .2, Z], [X0, -Z - .2, X1, -Z], [X0, Z, X1, Z + .2]]) { B(x0, 0, z0, x1, 1.3, z1, ROHE, true); B(x0, 1.3, z0, x1, 4, z1, 0xead2b8, true); }
          for (const s of [-1, 1]) { const a = s > 0 ? PI : 0; uks(0, s * Z, a, UKS, VA); uks(12, s * Z, a, UKS, VA); for (const x of [-3.3, 3.3, 7, 9.4, 16, 18.4]) A.aken(x, s * Z, a, 1.2, 1.15, 2.4, VA); }
          uks(X0, 0, H2, ROHE, VA);
          K.uks(0, -Z + .08, 0, { to: null, label: 'Mine linna', w: 1.6 }); K.uks(0, Z - .08, PI, { to: null, label: 'Mine perroonile', w: 1.6 }); K.uks(12, -Z + .08, 0, { to: null, label: 'Mine linna', w: 1.6 }); K.uks(12, Z - .08, PI, { to: null, label: 'Mine perroonile', w: 1.6 }); K.uks(X0 + .08, 0, H2, { to: 'turg', label: 'Mine vanakraami', w: 1.6 });
          for (const x of [5, 14]) { K.mesh(new T.SphereGeometry(.3, 10, 8), c(0xfff6e0, { emissive: 0xfff0d0 }), x, 3.3, 0); B(x - .015, 3.5, -.015, x + .015, 4, .015, MUST); K.valgus(x, 3, 0, 0xffeccc, 7, 12); }
          for (const x of [3, 9]) for (const z of [-1.6, 1.6]) B(x - .2, 0, z - .2, x + .2, 4, z + .2, VA, true);
          // the ticket office in the end wall
          B(18.2, 0, -2, 18.8, 1.05, 1.6, UKS, true); B(18.15, 1.05, -2.05, 18.85, 1.12, 1.65, 0x3a2418); for (const z of [-1.95, -.2, 1.55]) B(18.2, 1.12, z - .04, 18.3, 2.5, z + .04, VA);
          for (const z of [-2, 1.6]) B(18.8, 0, z - .04, 19.6, 1.05, z + .04, UKS, true);
          pilt(K, M, 5, 18.2, 2.75, -.2, 2, .3, -H2);
          const luule = K.inimene({ x: 19.15, z: -.2, a: -H2, pose: 'tootab', nimi: 'Luule', look: { age: 59, woman: true, hair: 0x9a4a2a, top: 0x3a4a6a, glasses: true }, jutt: ['järgmine palun', 'templit pole, on küüs', 'Tapa kaudu, jah'] });
          K.tegu({ id: 'pilet', x: 17.2, z: -.2, r: 1.2, label: 'Küsi piletit', fn() { G().say(luule, K.pick(['rongist saab, siit saab nõu', 'Narva või? julge mees', 'tagasipiletit ei luba']), 2.8); } });
          for (const x of [6, 14.8]) for (const s of [-1, 1]) pink(x, s * 3.6, s > 0 ? PI : 0, UKS, 0);
          // soda machine, the old phone, the departures
          B(2, 0, -Z, 3, 1.9, -Z + .6, 0xa23428, true); B(2.15, .9, -Z + .6, 2.65, 1.6, -Z + .62, 0x1c252e); B(2.72, 1.1, -Z + .6, 2.9, 1.35, -Z + .62, 0xd8dce0);
          K.tegu({ id: 'morss', x: 2.5, z: -4.4, r: 1.1, label: 'Osta limonaadi 2 €', fn() { const g = G(); if (!g.maksa(2)) return g.toast('raha on otsas', 'bad'); g.fx('gulp'); g.say(g.P, K.pick(['kollane, maitse teadmata', 'mull läks ninna']), 2.4); } });
          B(-4.7, 1.2, 3, -4.45, 1.75, 3.6, MUST); K.mesh(new T.CylinderGeometry(.17, .17, .04, 12), c(0xc8ced2), -4.43, 1.45, 3.3).rotation.z = H2; B(-4.45, 1.78, 3.05, -4.35, 1.86, 3.55, MUST);
          K.tegu({ id: 'telefon', x: -3.5, z: 3.3, r: 1.2, label: 'Võta toru', fn() { const g = G(); g.fx('clank'); g.say(g.P, K.pick(['keegi küsis Jüri', 'tuut tuut, 1946 helistas', 'ema küsib, kas sööd']), 2.6); o.toru = (o.toru || 0) + 1; if (o.toru == 1) g.add(20, 'vastasid jaama telefonile'); } });
          pilt(K, M, 6, -4.64, 3.2, 0, 2.6, .25, H2);
        }
      },
      turg: {
        h: 4, tee(K) {
          const A = abi(K), { c, G, B, uks } = A, o = K.o, M = sildid(A, SILDID), X0 = -19.6, X1 = -4.9, Z = 6;
          K.pind(X0, -Z, X1, Z, 0);
          B(X0, -.2, -Z, X1, 0, Z, 0x8a6a48); for (let z = -Z + .5; z < Z; z += .5) B(X0, 0, z, X1, .006, z + .025, 0x54402c); B(X0, 4, -Z, X1, 4.15, Z, 0xe8e0d0);
          for (const [x0, z0, x1, z1] of [[X0 - .2, -Z, X0, Z], [X1, -Z, X1 + .1, Z], [X0, -Z - .2, X1, -Z], [X0, Z, X1, Z + .2]]) B(x0, 0, z0, x1, 4, z1, 0xcfae88, true);
          for (const s of [-1, 1]) { const a = s > 0 ? PI : 0; uks(-12, s * Z, a, ROHE, VA); for (const x of [-18, -15, -9, -6.8]) A.aken(x, s * Z, a, 1.2, 1.15, 2.4, VA); }
          uks(X1, 0, -H2, ROHE, VA);
          K.uks(-12, -Z + .08, 0, { to: null, label: 'Mine linna', w: 1.6 }); K.uks(-12, Z - .08, PI, { to: null, label: 'Mine perroonile', w: 1.6 }); K.uks(X1 - .08, 0, -H2, { to: 'saal', label: 'Mine ootesaali', w: 1.6 });
          for (const x of [-16, -8.5]) { B(x - .25, 3.9, -.25, x + .25, 4, .25, c(0xfff6e0, { emissive: 0xfff0d0 })); K.valgus(x, 3, 0, 0xffd9a8, 7, 11); }
          pilt(K, M, 2, X0 + .06, 3.1, 0, 4.4, .41, H2); pilt(K, M, 4, -15, 3.5, Z - .04, 2.8, .26, PI); pilt(K, M, 7, -8.6, 3.5, -Z + .04, 3.6, .34);
          // tables full of old things, shelves, a rug on the wall
          const kraam = (x, z, i) => { const col = [0xc8a23c, 0x8a2a22, 0x2f5a6a, 0xe8e0cc, 0x55705a][i % 5]; if (i % 4 == 0) K.mesh(new T.CylinderGeometry(.14, .18, .34, 10), c(col), x, .99, z); else if (i % 4 == 1) K.mesh(new T.SphereGeometry(.17, 8, 6), c(col), x, .98, z); else if (i % 4 == 2) B(x - .2, .82, z - .15, x + .2, 1.12, z + .15, col); else K.mesh(new T.ConeGeometry(.2, .4, 8), c(col), x, 1.02, z); };
          let n = 0; for (const [x, z] of [[-16.5, -2.4], [-16.5, 2.2], [-8.8, -2.6], [-8.8, 2.4]]) { B(x - 1.3, .74, z - .6, x + 1.3, .82, z + .6, 0x8a6038); for (const dx of [-1.2, 1.2]) B(x + dx - .05, 0, z - .5, x + dx + .05, .74, z + .5, 0x54361f); K.takista(x - 1.3, 0, z - .6, x + 1.3, .9, z + .6); for (let i = 0; i < 5; i++) kraam(x - 1 + i * .5, z + (i % 2 ? .2 : -.2), n++); }
          for (const y of [.8, 1.6, 2.4]) { B(X0, y, -3.4, X0 + .5, y + .06, 3.4, 0x54361f); for (let z = -3.1; z < 3.2; z += .55) B(X0 + .08, y + .06, z, X0 + .4, y + .25 + (n++ % 3) * .12, z + .3, [0xc8a23c, 0x8a2a22, 0x2f5a6a, 0xe8e0cc, 0x55705a][n % 5]); }
          K.takista(X0, 0, -3.4, X0 + .55, 2.8, 3.4);
          const vello = K.inimene({ x: -17.9, z: 0, a: H2, pose: 'seisab', nimi: 'Vello', look: { age: 70, hair: 0xd8d8d8, beard: true, top: 0x6a3a2a }, jutt: ['kõik töötab, teoreetiliselt', 'hind on tuju järgi', 'see tool nägi tsaari'] });
          const osta = (id, x, z, hind, label, utle, tegi) => K.tegu({ id, x, z, r: 1.2, label: hind ? `${label} ${hind} €` : label, fn() { const g = G(); if (hind && !g.maksa(hind)) return g.say(vello, 'võlgu vana kraami ei saa', 2.4); g.fx('clank'); g.say(g.P, K.pick(utle), 2.6); o[id] = (o[id] || 0) + 1; if (o[id] == 1) g.add(30, tegi); } });
          osta('kujuke', -16.5, -1, 5, 'Osta kipskoer', ['tal on üks kõrv', 'pean talle nime panema'], 'said kipskoera omanikuks');
          osta('kybar', -8.8, -1.2, 0, 'Proovi uhket kübarat', ['nagu linnapea, peaaegu', 'sees on kellegi bussipilet'], 'proovisid kübarat');
          osta('lamp', -8.8, 1, 3, 'Osta vana lamp', ['džinni sees ei ole', 'juhe on eraldi, teises linnas'], 'ostsid lambi, mis ei põle');
          // the old radio
          B(-15.4, .82, 1.8, -14.8, 1.3, 2.3, 0x6a3a22);
          K.tegu({ id: 'raadio', x: -15.1, z: 1, r: 1.1, label: 'Keera raadiot', fn() { G().say(G().P, K.pick(['krrr... homme sajab', 'krrr... rong hilineb 1958', 'laul akordionist, jälle']), 2.8); } });
        }
      }
    }
  });
}
