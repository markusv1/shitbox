// Keila station: the pale yellow wooden house with a hipped roof, the stone water tower, the station cafe with a skittle alley, the ticket hall, two platforms and the electric trains. Frame: the middle of the house, +z the tracks, -z the street.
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
  const SEIN = 0xecd388, VA = 0xf6f1e2, PRUUN = 0x74452a, KATUS = 0x55585e, SIN = 0x2f5a8a;
  const SILDID = [['KEILA', '#f2efe4', '#20262c'], ['KEILA JAAM', '#74452a', '#f6f1e2'], ['KOHVIK KEEGEL', '#7a2f28', '#ffe6a0'], ['PILETID', '#f2efe4', '#20262c'], ['TALLINN · PALDISKI · RIISIPERE · TURBA', '#20262c', '#ffd23a'], ['ELRONG sõidab elektriga', '#ee6b16', '#ffffff'], ['OOTESAAL', '#74452a', '#f6f1e2'], ['täisring: tasuta naeratus', '#f2efe4', '#7a2f28']];
  const tabel = g => { g.fillStyle = '#0b1018'; g.fillRect(0, 384, 512, 128); g.textAlign = 'left'; g.font = 'bold 26px monospace'; [['07:04 TALLINN', 'kohe'], ['07:19 PALDISKI', 'vist'], ['07:31 TALLINN', 'täis'], ['23:48 RIISIPERE', 'viimane']].forEach(([a, b], i) => { g.fillStyle = '#fff'; g.fillText(a, 14, 400 + i * 31); g.fillStyle = '#8fe08a'; g.fillText(b, 360, 400 + i * 31); }); };
  // the water tower: a tall round limestone shaft with a wider head, at x, z of the frame
  function torn(K, A, x, z) {
    const { c, maa, B } = A, y = maa(x, z), m = c(0xb6b1a0), r = () => K.rnd();
    const sil = (r0, r1, y0, y1, mat) => K.mesh(new T.CylinderGeometry(r1, r0, y1 - y0, 10, 1, true), mat, x, y + (y0 + y1) / 2, z);
    // loose blocks laid on the ten sides
    const kivid = (r0, r1, y0, y1) => { for (let yy = y0 + .3; yy < y1 - .2; yy += .55) for (let i = 0; i < 10; i++) { const a = (i + .5) * PI / 5, rr = (r0 + (r1 - r0) * (yy - y0) / (y1 - y0)) * Math.cos(PI / 10), w = .5 + r() * .8, d = (r() - .5) * (2 * rr * Math.tan(PI / 10) - w - .1); const o = K.mesh(new T.BoxGeometry(w, .45, .05), c([0xc8c3b2, 0xa29d8e, 0xbdb6a0][r() * 3 | 0]), x + Math.sin(a) * rr + Math.cos(a) * d, y + yy, z + Math.cos(a) * rr - Math.sin(a) * d); o.rotation.y = a; } };
    sil(4.2, 3.6, -.4, 12.4, m); kivid(4.2, 3.6, -.4, 12.4); kivid(4.3, 4.3, 12.9, 16.8); sil(4.1, 4.1, 12.4, 12.9, c(0xd8d2c0)); sil(4.3, 4.3, 12.9, 16.8, m); sil(4.6, 4.6, 16.8, 17.2, c(0xd8d2c0)); K.mesh(new T.ConeGeometry(4.9, 3.2, 10), c(0x6a3b30), x, y + 18.8, z); B(x - .1, y + 20.3, z - .1, x + .1, y + 21.6, z + .1, 0x2a2a2e);
    for (let i = 0; i < 5; i++) { const a = i * PI * 2 / 5, s = Math.sin(a), k = Math.cos(a); for (const [yy, r, w, h] of [[14.8, 4.22, .9, 1.6], [6, 3.92, .7, 1.3]]) { const o = K.mesh(new T.BoxGeometry(w, h, .14), c(0x2c3844), x + s * r, y + yy, z + k * r); o.rotation.y = a; K.mesh(new T.BoxGeometry(w + .3, .16, .22), c(0xf2eee0), x + s * r, y + yy + h / 2 + .08, z + k * r).rotation.y = a; } }
    K.ring(x, z, 4.2, y - .5, y + 12);
  }

  Koht({
    id: 'keila_jaam', nimi: 'Keila raudteejaam', x: -18365.4, z: 13692.9, a: .027, r: 185, kaugus: 420, etak: [568677, 6109467], jata: false, takso: [-18369.9, 13675.3, -.833],
    kauge(K) { K.mesh(new T.CylinderGeometry(4, 4.4, 17, 8), K.mat(0xb8b2a0), 71, 8.5, 6); K.mesh(new T.ConeGeometry(4.9, 3.4, 8), K.mat(0x6a3b30), 71, 18.7, 6); },
    valis(K) {
      const A = abi(K), { c, G, B, maa, mur, seinad, kelp, viil, aken, uks, pink, perroon, lamp, q } = A, o = K.o, lauaM = A.tex(lauad, SEIN), M = sildid(A, SILDID);
      // the house: two storeys in the middle under a hipped roof, a high gable to both sides, low wings
      K.takista(-18.8, -.5, -3.1, -13, 4, 6.7); K.takista(-13, -.5, -4, 5, 4, 7.2); K.takista(5, -.5, -3.6, 14.9, 4, 5.6);
      seinad(lauaM, -18.8, -3.1, -13, 6.7, -.3, 4); seinad(lauaM, -13, -4, 5, 7.2, -.3, 7.2); seinad(lauaM, 5, -3.6, 14.9, 5.6, -.3, 4.3);
      kelp(-19.3, -3.6, -13, 7.2, 4, 1.9, KATUS, 2.4); kelp(5, -4.1, 15.4, 6.1, 4.3, 1.9, KATUS, 2.4); kelp(-13.6, -4.6, 5.6, 7.8, 7.2, 2.7, KATUS);
      viil(-7.5, -4.35, -.5, 7.55, 7.2, 3, KATUS, lauaM, 'z', .5);
      for (const [x0, z0, x1, z1] of [[-18.86, -3.16, -13, 6.76], [-13.06, -4.06, 5.06, 7.26], [5, -3.66, 14.96, 5.66]]) { B(x0, -.3, z0, x1, .45, z0 + .1, 0x97928a); B(x0, -.3, z1 - .1, x1, .45, z1, 0x97928a); }
      B(-13.08, 3.75, -4.08, 5.08, 3.95, -3.98, PRUUN); B(-13.08, 3.75, 7.18, 5.08, 3.95, 7.28, PRUUN);
      for (const [x, z, h] of [[-18.8, 6.7, 4], [-18.8, -3.1, 4], [14.9, 5.6, 4.3], [14.9, -3.6, 4.3], [-13, 7.2, 7.2], [-13, -4, 7.2], [5, 7.2, 7.2], [5, -4, 7.2]]) B(x - .13, .4, z - .13, x + .13, h, z + .13, PRUUN);
      for (const [z, zw, ze, a] of [[7.2, 6.7, 5.6, 0], [-4, -3.1, -3.6, PI]]) {
        for (const x of [-11.2, -9, 1, 3.2]) aken(x, z, a, 1, 1.1, 1.9, PRUUN, VA);
        for (const x of [-11.2, -9, -6, -4, -2, 1, 3.2]) aken(x, z, a, 4.6, 1, 1.6, PRUUN, VA);
        for (const x of [-5.2, -2.8]) aken(x, z, a, 7.7, .8, 1, PRUUN, VA);
        for (const x of [-17, -14.8]) aken(x, zw, a, 1, 1, 1.9, PRUUN, VA);
        for (const x of [7, 12.8]) aken(x, ze, a, 1, 1.2, 1.9, PRUUN, VA);
        uks(-7, z, a, PRUUN, VA); uks(10, ze, a, 0x7a2f28, VA);
      }
      for (const z of [0, 3.5]) aken(-18.8, z, -H2, 1, 1, 1.9, PRUUN, VA);
      aken(14.9, 1, H2, 1, 1.2, 1.9, PRUUN, VA);
      for (const x of [-10, 2]) B(x, 8.6, 1, x + .7, 10.4, 1.7, 0x8a4a3a);
      pilt(K, M, 1, -4, 3.45, 7.29, 4.4, .41); pilt(K, M, 1, -4, 3.45, -4.09, 4.4, .41, PI); pilt(K, M, 2, 10, 3.45, 5.68, 3.6, .34); pilt(K, M, 2, 10, 3.45, -3.69, 3.6, .34, PI);
      K.uks(-7, 7.25, 0, { to: 'saal', label: 'Mine ootesaali', w: 1.6 }); K.uks(-7, -4.05, PI, { to: 'saal', label: 'Mine ootesaali', w: 1.6 }); K.uks(10, 5.65, 0, { to: 'keegel', label: 'Mine kohvikusse', w: 1.6 }); K.uks(10, -3.65, PI, { to: 'keegel', label: 'Mine kohvikusse', w: 1.6 });
      // cafe tables and benches before the house
      for (const x of [6.5, 13]) { const y = maa(x, -8); B(x - .06, y - .2, -8.06, x + .06, y + .74, -7.94, 0x50565c); K.mesh(new T.CylinderGeometry(.55, .55, .06, 12), c(VA), x, y + .76, -8); K.ring(x, -8, .5, y, y + .8); K.mesh(new T.ConeGeometry(1.5, .6, 8), c(0x9a3a30), x, y + 2.3, -8); B(x - .03, y + .76, -8.03, x + .03, y + 2.1, -7.97, 0x50565c); }
      pink(8.2, -8, H2, PRUUN); pink(14.8, -8, -H2, PRUUN); pink(-12, -5, PI, PRUUN); pink(-1, 8, 0, PRUUN);
      torn(K, A, 71.1, 6);
      K.tegu({ id: 'torn', x: 66, z: 4, y: maa(66, 4), r: 2, label: 'Koputa veetorni', fn() { const g = G(); o.torn = (o.torn || 0) + 1; g.fx('clank'); g.say(g.P, K.pick(['kaja tuli Paldiskist', 'sees on veel 1926. aasta vesi', 'kivi ei vasta']), 2.6); if (o.torn == 1) g.add(30, 'kontrollisid Keila torni'); } });
      // platforms, the planks across, lamps and name boards
      perroon(20, 62, 7.8, 9.5); perroon(80, 165, 5.6, 9.5); perroon(84, 160, 12.8, 14.7); perroon(84, 160, 18, 24.4);
      for (const x of [86, 156]) for (let z = 9.5; z < 18; z += .42) { const y = maa(x, z); if (z < 12.5 || z > 14.7) B(x, y - .2, z, x + 2, y + .1, z + .36, 0x6a5236); }
      for (const x of [94, 122, 150]) { lamp(x, 6.2); lamp(x, 21.3); }
      for (const x of [106, 138]) { const y = maa(x, 21); for (const d of [-1.3, 1.3]) B(x + d - .06, y, 20.94, x + d + .06, y + 2.9, 21.06, 0x50565c, true); B(x - 1.5, y + 2.3, 20.92, x + 1.5, y + 2.9, 21.08, 0x20262c); pilt(K, M, 0, x, y + 2.6, 20.9, 2.8, .4, PI); pilt(K, M, 0, x, y + 2.6, 21.1, 2.8, .4); }
      // the glass shelter with the ticket machine
      { const y = maa(126, 6) + .3; B(122, y + 2.5, 4.4, 130, y + 2.65, 6.8, 0x3a3d42); for (const x of [122.1, 126, 129.9]) B(x - .05, y, 5.6, x + .05, y + 2.5, 5.7, 0x9aa0a6); B(122.1, y + .5, 5.62, 129.9, y + 2.1, 5.66, c(0x9fc4d8, { transparent: true, opacity: .35 })); K.takista(122, y, 5.55, 130, y + 2.2, 5.75); pink(124.2, 6.3, 0, SIN, y); pink(127.8, 6.3, 0, SIN, y);
        B(114, y, 6, 114.8, y + 1.7, 6.6, 0xee6b16, true); B(114.15, y + 1, 6.6, 114.65, y + 1.45, 6.63, 0x1c252e); pilt(K, M, 3, 114.4, y + 1.58, 6.62, .76, .12);
        K.tegu({ id: 'automaat', x: 114.4, z: 7.5, y, r: 1.3, label: 'Toksi piletiautomaati', fn() { const g = G(); o.aut = (o.aut || 0) + 1; g.fx('clank'); g.say(g.P, K.pick(['pilet linna, automaat naerab', 'küsib tsooni. mis tsoon', 'münt läks, pilet mitte']), 2.6); if (o.aut == 3) g.add(25, 'automaat andis alla'); } }); }
      pilt(K, M, 5, 98, maa(98, 6) + 1.7, 5.9, 2.8, .26); B(96.55, maa(98, 6), 5.82, 99.45, maa(98, 6) + 1.9, 5.88, 0x50565c, true);
      rong(K, A, 92, 134, 26.2); rong(K, A, 20, 82, 33.2, 0xee6b16, 0x3a3d42);
      const y = maa(112, 21) + .3, juht = K.inimene({ x: 112, z: 22.6, y, a: PI, pose: 'seisab', nimi: 'rongijuht', look: { age: 45, hair: 0x2a1c14, beard: true, top: 0x2b2f3a }, jutt: ['pantograaf on üleval, mina ka', 'Tallinn on pool tundi', 'ära toetu uksele'] });
      K.tegu({ id: 'juht', x: 112, z: 21.4, y, r: 1.4, label: 'Küsi rongijuhilt', fn() { G().say(juht, K.pick(['jah, linna läheb küll', 'istu akna alla, näed Sauet', 'kui pilet on, siis hea']), 2.8); } });
      K.inimene({ x: 134, z: 22.8, y: maa(134, 21) + .3, a: 2.6, pose: 'seisab', nimi: 'Liina', look: { age: 27, woman: true, hair: 0xd8b060, top: 0x7a2a6a }, jutt: ['ma sõidan linna tööle', 'iga hommik sama vagun', 'Keilas on kõik olemas. peaaegu'] });
    },
    sees: {
      saal: {
        h: 3.6, tee(K) {
          const A = abi(K), { c, G, B, pink, uks } = A, o = K.o, M = sildid(A, SILDID, tabel), X0 = -12.7, X1 = -1, Z0 = -3.8, Z1 = 7;
          K.pind(X0, Z0, X1, Z1, 0);
          B(X0, -.2, Z0, X1, 0, Z1, 0xcbb894); for (let x = X0; x < X1; x += .9) for (let z = Z0 + ((x - X0) / .9 % 2 < 1 ? 0 : .9); z < Z1 - .9; z += 1.8) B(x, 0, z, x + .9, .006, z + .9, 0x8a4a32);
          B(X0, 3.6, Z0, X1, 3.75, Z1, 0xf2ead8);
          for (const [x0, z0, x1, z1] of [[X0 - .2, Z0, X0, Z1], [X1, Z0, X1 + .1, Z1], [X0, Z0 - .2, X1, Z0], [X0, Z1, X1, Z1 + .2]]) { B(x0, 0, z0, x1, 1.2, z1, PRUUN, true); B(x0, 1.2, z0, x1, 3.6, z1, 0xf0dfa8, true); }
          uks(-7, Z0, 0, PRUUN, VA); uks(-7, Z1, PI, PRUUN, VA); uks(X1, 1, -H2, 0x7a2f28, VA);
          for (const x of [-11.2, -3]) { A.aken(x, Z0, 0, 1.1, 1.1, 1.9, PRUUN, VA); A.aken(x, Z1, PI, 1.1, 1.1, 1.9, PRUUN, VA); }
          K.uks(-7, Z0 + .08, 0, { to: null, label: 'Mine linna', w: 1.6 }); K.uks(-7, Z1 - .08, PI, { to: null, label: 'Mine perroonile', w: 1.6 }); K.uks(X1 - .08, 1, -H2, { to: 'keegel', label: 'Mine kohvikusse', w: 1.6 });
          for (const z of [-1, 4]) { B(-7.3, 3.5, z - .3, -6.7, 3.6, z + .3, c(0xfff6e0, { emissive: 0xfff0d0 })); K.valgus(-7, 3, z, 0xffeccc, 6, 10); }
          // the ticket window
          B(-11.6, 0, .2, -11.2, 1.05, 2.8, PRUUN, true); B(-11.65, 1.05, .15, -11.1, 1.12, 2.85, 0x5a3420); for (const z of [.25, 1.5, 2.75]) B(-11.3, 1.12, z - .04, -11.2, 2.4, z + .04, VA);
          pilt(K, M, 3, -11.2, 2.65, 1.5, 2.4, .3, H2);
          const ene = K.inimene({ x: -12.1, z: 1.5, a: H2, pose: 'tootab', nimi: 'Ene', look: { age: 62, woman: true, hair: 0xb8a890, top: 0x2f4a6a, glasses: true }, jutt: ['Paldiski või Tallinn', 'peenraha, palun', 'mul on tempel ja tujutus'] });
          K.tegu({ id: 'pilet', x: -10.4, z: 1.5, r: 1.2, label: 'Osta pilet linna 2 €', fn() { const g = G(); if (!g.maksa(2)) return g.say(ene, 'kahte eurot pole v', 2.4); g.fx('clank'); g.say(ene, K.pick(['siin on. rongi näitad ise', 'kehtib kuni ära kaotad']), 2.8); o.pilet = (o.pilet || 0) + 1; if (o.pilet == 1) g.add(30, 'ostsid Keilast pileti'); } });
          // departure board, the old scales, benches
          B(-5.2, 1.9, Z0, -2.0, 2.95, Z0 + .08, 0x17181a); pilt(K, M, [0, 384, 512, 128], -3.6, 2.42, Z0 + .1, 3, .76);
          K.tegu({ id: 'tabel', x: -3.6, z: -2.6, r: 1.3, label: 'Loe tabloot', fn() { G().say(G().P, K.pick(['Tallinn kohe. mis on kohe', 'Paldiski vist. julge vist', 'viimane läheb Riisiperre, mitte mina']), 2.6); } });
          B(-2.2, 0, 5.4, -1.4, .12, 6.3, 0x50565c, false); B(-1.5, 0, 5.75, -1.3, 1.5, 5.95, 0x50565c, true); K.mesh(new T.CylinderGeometry(.28, .28, .1, 14), c(0xf2efe4), -1.55, 1.55, 5.85).rotation.z = H2;
          K.tegu({ id: 'kaal', x: -2.4, z: 5.6, r: 1.1, label: 'Kaalu ennast', fn() { G().say(G().P, K.pick(['101 kilo, koos jopega', 'osuti läks ringiga', 'kaal ütles: ükshaaval']), 2.6); } });
          for (const [x, z, a] of [[-10, -3.2, 0], [-10, 6.4, PI], [-4, 6.4, PI]]) pink(x, z, a, PRUUN, 0);
          pilt(K, M, 4, -7, 3.2, Z0 + .06, 4.6, .36);
          const ott = K.inimene({ x: -4, z: 6.4, a: PI, pose: 'istub', nimi: 'Ott', look: { age: 33, hair: 0x6a4a2a, top: 0x4a6a3a }, jutt: ['magasin rongi maha', 'kolmas kord täna', 'ärata, kui linn tuleb'] });
          K.tegu({ id: 'ott', x: -4, z: 5.2, r: 1.1, label: 'Ärata Ott', fn() { G().say(ott, K.pick(['MIS KOHT SEE ON', 'ma ei maganud, ma mõtlesin', 'emme, veel viis minutit']), 2.6); } });
        }
      },
      keegel: {
        h: 3.4, tee(K) {
          const A = abi(K), { c, G, B, pink, uks } = A, o = K.o, M = sildid(A, SILDID), X0 = -.9, X1 = 14.7, Z0 = -3.4, Z1 = 5.4;
          K.pind(X0, Z0, X1, Z1, 0);
          B(X0, -.2, Z0, X1, 0, Z1, 0x6a4228); B(X0, 3.4, Z0, X1, 3.55, Z1, 0xf2ead8);
          for (const [x0, z0, x1, z1] of [[X0 - .1, Z0, X0, Z1], [X1, Z0, X1 + .2, Z1], [X0, Z0 - .2, X1, Z0], [X0, Z1, X1, Z1 + .2]]) { B(x0, 0, z0, x1, 1.1, z1, 0x4a2a20, true); B(x0, 1.1, z0, x1, 3.4, z1, 0xa84a3a, true); }
          uks(10, Z0, 0, 0x7a2f28, VA); uks(10, Z1, PI, 0x7a2f28, VA); uks(X0, 1, H2, PRUUN, VA);
          for (const x of [3, 7, 13]) A.aken(x, Z0, 0, 1.1, 1.1, 1.8, PRUUN, VA);
          K.uks(10, Z0 + .08, 0, { to: null, label: 'Mine linna', w: 1.6 }); K.uks(10, Z1 - .08, PI, { to: null, label: 'Mine perroonile', w: 1.6 }); K.uks(X0 + .08, 1, H2, { to: 'saal', label: 'Mine ootesaali', w: 1.6 });
          for (const x of [3, 11]) { B(x - .25, 3.3, .7, x + .25, 3.4, 1.2, c(0xfff6e0, { emissive: 0xfff0d0 })); K.valgus(x, 2.8, 1, 0xffd9a8, 6, 10); }
          pilt(K, M, 2, 3, 2.9, Z1 - .02, 3.6, .34, PI);
          // the counter
          B(12.6, 0, -2.2, 13.3, 1.05, 1.6, PRUUN, true); B(12.55, 1.05, -2.25, 13.35, 1.12, 1.65, 0x3a2418);
          for (const y of [1.5, 2.1]) { B(X1 - .3, y, -2, X1, y + .05, 1.4, PRUUN); for (let z = -1.8; z < 1.3; z += .3) K.mesh(new T.CylinderGeometry(.07, .07, .26, 8), c([0xf2efe4, 0x8a5a2a, 0x3f6a4a][Math.round(z * 10 + y * 3) % 3 & 3] || 0xf2efe4), X1 - .15, y + .18, z); }
          K.mesh(new T.CylinderGeometry(.2, .22, .5, 10), c(0xc8ced2), 12.95, 1.37, 1.1); for (let i = 0; i < 4; i++) K.mesh(new T.SphereGeometry(.11, 8, 5).scale(1, .6, 1.3), c(0xc8903a), 12.9, 1.18, -1.7 + i * .3);
          const pille = K.inimene({ x: 13.9, z: -.3, a: -H2, pose: 'tootab', nimi: 'Pille', look: { age: 41, woman: true, hair: 0x7a2a1a, top: 0x2a2a30 }, jutt: ['köök on üleval, ära küsi', 'pirukas on tänane, ausalt', 'kuuli ei visata, veeretatakse'] });
          const osta = (id, z, hind, label, utle) => K.tegu({ id, x: 11.8, z, r: 1, label: `${label} ${hind} €`, fn() { const g = G(); if (!g.maksa(hind)) return g.say(pille, 'raha enne', 2.2); g.fx('gulp'); g.say(g.P, K.pick(utle), 2.4); o[id] = (o[id] || 0) + 1; if (o[id] == 1) g.add(20, 'käisid Keegli kohvikus'); } });
          osta('kohv', -1.3, 2, 'Telli kohvi', ['kange nagu rööbas', 'nüüd jaksab perroonil seista']); osta('pirukas', .7, 2, 'Telli pirukas', ['soe. kahtlaselt soe', 'kapsas sees, tuul taga']);
          // the skittle alley along the far wall
          B(.4, 0, 2.6, 8.8, .06, 4.4, 0xd8a860); for (const z of [2.55, 4.4]) B(.4, 0, z, 8.8, .14, z + .08, PRUUN); B(.2, 0, 2.6, .4, .9, 4.4, 0x2a2a2e, true);
          const kurikad = [[1.9, 3.5], [1.55, 3.3], [1.55, 3.7], [1.2, 3.1], [1.2, 3.5], [1.2, 3.9], [.85, 3], [.85, 3.33], [.85, 3.67]].map(([x, z]) => { const g = new T.Group(), a = new T.Mesh(new T.CylinderGeometry(.04, .09, .34, 8), c(0xf2efe4)), b = new T.Mesh(new T.SphereGeometry(.065, 8, 6), c(0xb8402e)); a.position.y = .17; b.position.y = .39; g.add(a, b); g.position.set(x, .06, z); K.g.add(g); K.lahti(g); return g; });
          const kuul = K.lahti(K.mesh(new T.SphereGeometry(.16, 12, 8), c(0x2a3a5a), 8.4, .22, 3.5));
          let t = -1, maha = 0;
          K.tick(dt => { if (t < 0) return; t += dt; kuul.position.x = Math.max(.8, 8.4 - t * 6); kurikad.forEach((g, i) => { if (i < maha && t > 1.1) g.rotation.z = Math.min(H2, (t - 1.1) * 6); }); if (t > 3.4) { t = -1; kuul.position.x = 8.4; for (const g of kurikad) g.rotation.z = 0; } });
          K.tegu({ id: 'veereta', x: 9.6, z: 3.5, r: 1.3, label: 'Veereta kuuli', fn() { const g = G(); if (t >= 0) return; maha = 2 + Math.floor(K.rnd() * 8); t = 0; g.fx('clank'); g.hiljem(1.3, () => { g.say(pille, maha == 9 ? 'TÄISRING' : `${maha} kurikat pikali`, 2.4); o.vise = (o.vise || 0) + 1; if (maha == 9) g.add(50, 'tegid Keilas täisringi'); }); } });
          for (const x of [3.6, 6.4]) { B(x - .5, .7, -1.5, x + .5, .76, -.5, 0xd8c8a0); B(x - .06, 0, -1.06, x + .06, .7, -.94, 0x3a3a3c); K.takista(x - .5, 0, -1.5, x + .5, .76, -.5); K.iste(x, -2.2, 0, { h: .46 }); B(x - .3, .4, -2.45, x + .3, .46, -1.95, PRUUN); B(x - .3, .46, -2.5, x + .3, 1, -2.42, PRUUN); }
        }
      }
    }
  });
}
