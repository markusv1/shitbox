// Linnamäe power station: the limestone power house with tall arched windows on the Jägala river, the dam with its spillways, and the footbridge on top of it. Outside only. Frame: the middle of the power house, +x along the dam to the high bank, +z upstream.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  // the pen: flat triangles gathered by colour, one mesh each at the end
  const Pen = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const tri = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const quad = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { tri(m, a, b, c, [u[0], u[1], u[2]]); tri(m, a, c, d, [u[0], u[2], u[3]]); };
    const wall = (m, x0, z0, x1, z1, y0, y1) => quad(m, [x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0]); // seen from where x0 -> x1 runs to the right
    const up = (m, x0, z0, x1, z1, y) => quad(m, [x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0]), down = (m, x0, z0, x1, z1, y) => quad(m, [x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]);
    const walls = (m, x0, z0, x1, z1, y0, y1) => { wall(m, x0, z1, x1, z1, y0, y1); wall(m, x1, z0, x0, z0, y0, y1); wall(m, x1, z1, x1, z0, y0, y1); wall(m, x0, z0, x0, z1, y0, y1); };
    const inner = (m, x0, z0, x1, z1, y0, y1) => { wall(m, x0, z0, x1, z0, y0, y1); wall(m, x1, z1, x0, z1, y0, y1); wall(m, x0, z1, x0, z0, y0, y1); wall(m, x1, z0, x1, z1, y0, y1); };
    const box = (m, x0, y0, z0, x1, y1, z1) => { walls(m, x0, z0, x1, z1, y0, y1); up(m, x0, z0, x1, z1, y1); down(m, x0, z0, x1, z1, y0); };
    const cyl = (m, x, y, z, r0, r1, h, n = 8, a0 = 0) => { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { quad(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); tri(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else tri(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } };
    // roofs: ridge along x (gx) or along z (gz), with the gable ends; hip: all four sides slope
    const gx = (m, g, x0, z0, x1, z1, y, r, o = .4) => { const c = (z0 + z1) / 2, d = o * (r - y) / ((z1 - z0) / 2); quad(m, [x0 - o, y - d, z1 + o], [x1 + o, y - d, z1 + o], [x1 + o, r, c], [x0 - o, r, c]); quad(m, [x1 + o, y - d, z0 - o], [x0 - o, y - d, z0 - o], [x0 - o, r, c], [x1 + o, r, c]); tri(g, [x1, y, z1], [x1, y, z0], [x1, r, c]); tri(g, [x0, y, z0], [x0, y, z1], [x0, r, c]); };
    const gz = (m, g, x0, z0, x1, z1, y, r, o = .4) => { const c = (x0 + x1) / 2, d = o * (r - y) / ((x1 - x0) / 2); quad(m, [x1 + o, y - d, z1 + o], [x1 + o, y - d, z0 - o], [c, r, z0 - o], [c, r, z1 + o]); quad(m, [x0 - o, y - d, z0 - o], [x0 - o, y - d, z1 + o], [c, r, z1 + o], [c, r, z0 - o]); tri(g, [x0, y, z1], [x1, y, z1], [c, r, z1]); tri(g, [x1, y, z0], [x0, y, z0], [c, r, z0]); };
    const hip = (m, x0, z0, x1, z1, y, r, h) => { const c = (z0 + z1) / 2; quad(m, [x0, y, z1], [x1, y, z1], [x1 - h, r, c], [x0 + h, r, c]); quad(m, [x1, y, z0], [x0, y, z0], [x0 + h, r, c], [x1 - h, r, c]); tri(m, [x1, y, z1], [x1, y, z0], [x1 - h, r, c]); tri(m, [x0, y, z0], [x0, y, z1], [x0 + h, r, c]); };
    // a flat piece on a wall that looks at a, d out of it
    const face = (m, x, y, z, a, w, h, d = .03, arch = 0) => { const c = Math.cos(a), s = Math.sin(a), p = (i, j) => [x + i * c + d * s, y + j, z - i * s + d * c]; const H = arch ? h - w / 2 : h; quad(m, p(-w / 2, 0), p(w / 2, 0), p(w / 2, H), p(-w / 2, H)); if (arch) for (let i = 0; i < 8; i++) { const q = i / 8 * PI, t = (i + 1) / 8 * PI; tri(m, p(0, H), p(Math.cos(q) * w / 2, H + Math.sin(q) * w / 2), p(Math.cos(t) * w / 2, H + Math.sin(t) * w / 2)); } };
    const win = (x, y, z, a, w, h, arch = 0, fr = 0xf1ede2, gl = 0x34495a) => { face(fr, x, y - .12, z, a, w + .26, h + .26, .03, arch); face(gl, x, y, z, a, w, h, .06, arch); face(fr, x, y, z, a, .07, h, .09); for (let k = 1; k < 3; k++) face(fr, x, y + h * k / 3.1, z, a, w, .06, .09); };
    const end = () => { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } B.clear(); };
    return { tri, quad, wall, up, down, walls, inner, box, cyl, gx, gz, hip, face, win, end };
  };
  const maaK = K => (x, z) => K.G?.W?.ground ? K.G.W.ground(...K.linna(x, z)) - K.g.position.y : 0;
  const PAE = 0xc3bba6, TUME = 0x8f8876, BET = 0x9b9a94, KATUS = 0x6a3c32, RAUD = 0x3c4650, VESI = 0x9fc4cc;
  Koht({
    id: 'linnamae_hudro', nimi: 'Linnamäe elektrijaam', x: 23639.5, z: -4542.6, a: .359, r: 70, kaugus: 600, etak: [571868], takso: [23648, -4579, 0],
    valis(K) {
      const P = Pen(K), G = () => K.G, o = K.o, maa = maaK(K), Y = K.g.position.y || 6, abs = h => h - Y, D = abs(9.6), P0 = abs(-1.5), V = abs(1);
      // power house
      const H = abs(12);
      P.walls(PAE, -14.3, -4.7, 14.3, 4.7, P0, H); P.walls(TUME, -14.45, -4.85, 14.45, 4.85, P0, V + 1); P.gx(KATUS, PAE, -14.3, -4.7, 14.3, 4.7, H, H + 3.4);
      for (let i = 0; i < 6; i++) { const x = -11.2 + i * 4.48; P.win(x, H - 5.4, -4.7, PI, 1.9, 4.2, 1); P.face(0x1c2428, x, V + .3, -4.85, PI, 2.4, 1.6, .03, 1); }
      for (const s of [-1, 1]) { const y = Math.max(H - 5.2, maa(s * 14.6, 0) + .5); P.win(s * 14.3, y, 0, s * H2, 2.2, H - 1.2 - y, 1); }
      const uy = maa(14.6, -2.4); P.face(0x5a3a28, 14.3, uy, -2.4, H2, 1.2, 2.3, .05);
      K.takista(-14.45, P0, -4.85, 14.45, H, 4.85);
      // dam: a concrete wall behind the house, spillways to the west of it
      P.box(BET, -44, P0, 5, 26, D - .25, 8); K.takista(-44, P0, 5, 26, D - .3, 8);
      for (let x = -43; x <= -15; x += 5.6) P.box(BET, x - .6, P0, 3.4, x + .6, D + .05, 5);
      // the falling water: a scrolling stripe picture, slow
      const vm = K.tex(128, 256, g => { g.fillStyle = '#8fb8c4'; g.fillRect(0, 0, 128, 256); let s = 3; const r = () => (s = s * 16807 % 2147483647) / 2147483647; for (let i = 0; i < 160; i++) { g.fillStyle = r() < .6 ? 'rgba(255,255,255,.6)' : 'rgba(60,100,120,.35)'; const x = r() * 128, y = r() * 256, h = 14 + r() * 46; g.fillRect(x, y, 2 + r() * 3, h); g.fillRect(x, y - 256, 2 + r() * 3, h); } });
      vm.map.wrapS = vm.map.wrapT = T.RepeatWrapping; vm.userData.jaab = 1;
      for (let x = -42.4; x < -17; x += 5.6) { const a = x + .0, b = x + 4.4; P.quad(vm, [b, V + .2, 1.2], [a, V + .2, 1.2], [a, D - 2.4, 4.6], [b, D - 2.4, 4.6], [[1, 0], [0, 0], [0, 1], [1, 1]]); P.face(RAUD, (a + b) / 2, D - 2.4, 5, PI, 4.4, 1.6, .05); for (let k = 0; k < 4; k++) P.box(VESI, a + k * 1.1, V - .2, .2 + k % 2 * .5, a + k * 1.1 + 1, V + .5, 1.6); }
      // the footbridge on the crest, a ramp to each bank
      const xl = -44, xr = 26, lr = xl - 22, rr = xr + 12, yl = maa(lr, 6.6), yr = maa(rr, 6.6), z0 = 5.2, z1 = 8;
      const tee = (x0, y0, x1, y1) => { P.quad(0x8a7458, [x0, y0, z1], [x1, y1, z1], [x1, y1, z0], [x0, y0, z0]); P.quad(RAUD, [x0, y0 - .3, z0], [x1, y1 - .3, z0], [x1, y1 - .3, z1], [x0, y0 - .3, z1]); for (const z of [z0, z1]) { const n = Math.ceil((x1 - x0) / 2); for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, y = y0 + (y1 - y0) * i / n; P.box(RAUD, x - .04, y - .3, z - .04, x + .04, y + 1.05, z + .04); } for (const h of [1.02, .55]) { P.quad(RAUD, [x0, y0 + h, z], [x1, y1 + h, z], [x1, y1 + h + .08, z], [x0, y0 + h + .08, z]); P.quad(RAUD, [x1, y1 + h, z], [x0, y0 + h, z], [x0, y0 + h + .08, z], [x1, y1 + h + .08, z]); } for (let i = 0; i < n; i++) { const x = x0 + (x1 - x0) * i / n, w = (x1 - x0) / n, y = Math.min(y0 + (y1 - y0) * i / n, y0 + (y1 - y0) * (i + 1) / n); K.takista(x, y - .3, z - .05, x + w, y + 1.3, z + .05); } } };
      tee(lr, yl + .05, xl, D); tee(xl, D, xr, D); tee(xr, D, rr, yr + .05);
      K.pind(lr, z0, xl, z1, x => yl + .05 + (D - yl - .05) * (x - lr) / (xl - lr)); K.pind(xl, z0, xr, z1, D); K.pind(xr, z0, rr, z1, x => D + (yr + .05 - D) * (x - xr) / (rr - xr));
      // two balconies over the water with a sign
      for (const x of [-31, -3]) { P.up(0x8a7458, x - 2, 3.4, x + 2, 5.2, D + .01); }
      P.box(0x2a3a4a, 19.9, D, 7.6, 20, D + 1.6, 7.7); P.box(0x2a3a4a, 22, D, 7.6, 22.1, D + 1.6, 7.7);
      P.end();
      const s = K.silt('LINNAMÄE JÕUJAAM\n1924  ·  ainult väljast', 2.6, 1, { bg: '#22405a' }); s.position.set(21, D + 1.45, 7.58); s.rotation.y = PI;
      const s2 = K.silt('MUUSEUM\nehk kunagi', 1.8, .8, { bg: '#f0e8d0', fg: '#3a2a1a' }); s2.position.set(14.36, uy + 2.85, -2.4); s2.rotation.y = H2;
      K.tick((dt, t) => { vm.map.offset.y = (t * .55) % 1; });
      const kohin = () => G().fx?.('splash');
      const tegu = (id, x, z, y, label, fn) => K.tegu({ id, x, z, y, r: 1.5, label, fn });
      tegu('turbiin', -3, 6.2, D, 'Kuula turbiine', () => { kohin(); G().fx?.('clank'); G().say(G().P, K.pick(['UUUMMMM', 'põrand väriseb veits', 'keegi nurrub seal all']), 2.4); if (!o.turbiin) { o.turbiin = 1; G().add(60, 'kuulasid turbiine'); } });
      tegu('kohin', -31, 6.2, D, 'Vaata kohinat', () => { kohin(); G().say(G().P, K.pick(['see on kõva vesi', 'tahaks kohe pissile', 'mõtted pesti ära']), 2.4); if (!o.kohin) { o.kohin = 1; G().add(60, 'vaatasid tammi kohisemas'); } });
      tegu('kivi', -13, 6.2, D, 'Sülita alla', () => { G().say(G().P, K.pick(['üks, kaks, kolm... plärts', 'tuul tõi tagasi', 'elektrit juurde v']), 2.4); });
      tegu('uks', 16, -2.4, maa(16, -2.4), 'Katsu ust', () => { G().fx?.('clank'); G().say(G().P, K.pick(['lukus. turbiin magab', 'silt: kõrvalistele ei']), 2.2); });
      const kala = K.inimene({ x: 11, z: 7.2, y: D, a: 0, nimi: 'kalamees Ants', pose: 'seisab', jutt: ['lõhe tahab üles, tamm ei lase', 'kolm tundi. null kala', 'paisjärvest vaieldakse juba aastaid', 'räägi vaiksemalt, turbiin kuuleb'], look: { top: 0x4a5a34, hair: 0x8a8a8a, age: 66 } });
      P.quad(0x3a2a1a, [11.25, D + 1.1, 7.4], [11.29, D + 1.1, 7.4], [11.29, D + 2.1, 9.6], [11.25, D + 2.1, 9.6]); P.quad(0x3a2a1a, [11.29, D + 1.1, 7.4], [11.25, D + 1.1, 7.4], [11.25, D + 2.1, 9.6], [11.29, D + 2.1, 9.6]); P.end();
    }, tapp: []
  });
}
