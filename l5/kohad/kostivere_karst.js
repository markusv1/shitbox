// Kostivere karst: limestone slabs and table-shaped rocks, sinkholes where the Jõelähtme river goes under the ground, and the little cave Karjakelder to walk into. Outside only. Frame: the middle of the field, +z south.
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
  const PAE = 0xb9b19c, PAE2 = 0xa49c88, TUME = 0x6e6858, AUK = 0x14130f, VESI = 0x4a7488, SAMMAL = 0x6a7a3c;
  Koht({
    id: 'kostivere_karst', nimi: 'Kostivere karst', x: 21048, z: -1178, a: 0, r: 55, kaugus: 350, takso: [21038, -1225, 0],
    valis(K) {
      const P = Pen(K), G = () => K.G, o = K.o, maa = maaK(K);
      let s = 11; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
      // a rough block: many-sided, a little wider or narrower at the top
      const kivi = (x, z, rad, h, c = PAE, y = maa(x, z) - .2, top = .85, solid = true) => { const a = r() * 3; P.cyl(c, x, y, z, rad, rad * top, h, 7, a); if (solid) K.ring(x, z, rad * .9, y, y + h); };
      // sinkholes: a dark hollow with a rim of broken slabs, open on one side
      const auk = (x, z, R, vesi) => { const y = maa(x, z); for (let i = 0; i < 14; i++) { const a = i / 14 * PI * 2, b = (i + 1) / 14 * PI * 2, p = (t, k) => [x + Math.sin(t) * R * k, maa(x + Math.sin(t) * R * k, z + Math.cos(t) * R * k) + .06, z + Math.cos(t) * R * k]; P.tri(i % 2 ? TUME : PAE2, [x, y + .07, z], p(a, 1), p(b, 1)); P.tri(AUK, [x, y + .09, z], p(a, .62), p(b, .62)); if (vesi) P.tri(VESI, [x, y + .11, z], p(a, .3), p(b, .3)); if (i > 2) kivi(x + Math.sin(a) * R * 1.05, z + Math.cos(a) * R * 1.05, .45 + r() * .45, .35 + r() * .5, r() < .5 ? PAE : PAE2); } };
      auk(-12, 4, 4.5, 1); auk(3, 14, 3.2); auk(17, -2, 2.6, 1);
      // Kivilaud: the stone table on its thin foot
      { const x = -2, z = -4, y = maa(x, z) - .2; P.cyl(PAE2, x, y, z, 1.1, .8, 1.3, 7); P.cyl(PAE, x, y + 1.3, z, .8, 1.15, .7, 7, .4); P.cyl(PAE, x, y + 2, z, 2.2, 2, .45, 8, .2); P.cyl(SAMMAL, x, y + 2.45, z, 1.7, 1.2, .12, 8); K.ring(x, z, 1.15, y, y + 3); }
      // more mushroom rocks and boulders around
      for (const [x, z, k] of [[9, 6, 1], [-8, -9, .8], [12, 16, .7], [-19, 14, 1], [23, 9, .8]]) { const y = maa(x, z) - .2; P.cyl(PAE2, x, y, z, .7 * k, .5 * k, 1.1 * k, 6); P.cyl(PAE, x, y + 1.1 * k, z, 1.2 * k, 1 * k, .5 * k, 7, r()); K.ring(x, z, .8 * k, y, y + 2); }
      for (let i = 0; i < 46; i++) { const x = -26 + r() * 52, z = -14 + r() * 36; if (Math.hypot(x + 12, z - 4) < 7 || Math.hypot(x - 3, z - 14) < 5 || Math.hypot(x - 17, z + 2) < 4.5 || Math.hypot(x - 14, z + 11) < 7 || Math.hypot(x + 2, z + 4) < 3) continue; kivi(x, z, .25 + r() * .7, .2 + r() * .35, r() < .5 ? PAE : PAE2, maa(x, z) - .1, .75, false); }
      // the stream that runs into the first hole
      for (let i = 0; i < 9; i++) { const x0 = -36 + i * 2.3, x1 = x0 + 2.4, z = 6.5 - i * .25; P.quad(VESI, [x0, maa(x0, z + 1) + .08, z + 1], [x1, maa(x1, z + .75) + .08, z + .75], [x1, maa(x1, z - .85) + .08, z - .85], [x0, maa(x0, z - .6) + .08, z - .6]); }
      // Karjakelder: a mound of limestone with a room inside, mouth to the south
      const cx = 14, cz = -11, c = maa(cx, cz), H = 2.3;
      const plaat = (x0, z0, x1, z1) => { let y = c - .5; for (let i = 0; y < c + H; i++) { const h = Math.min(c + H - y, .45 + r() * .25), e = r() * .22; P.box(i % 2 ? PAE : PAE2, x0 - e, y, z0 - e * .6, x1 + e * .4, y + h, z1 + e * .3); y += h; } K.takista(x0, c - 1, z0, x1, c + H, z1); };
      plaat(cx - 4, cz - 3, cx + 4, cz - 2); plaat(cx - 4, cz - 2, cx - 3, cz + 2); plaat(cx + 3, cz - 2, cx + 4, cz + 2); plaat(cx - 4, cz + 2, cx - 1, cz + 3); plaat(cx + 1, cz + 2, cx + 4, cz + 3);
      P.box(PAE2, cx - 4.4, c + H, cz - 3.4, cx + 4.4, c + H + .5, cz + 3.3); P.box(PAE, cx - 3.2, c + H + .5, cz - 2.4, cx + 2.8, c + H + 1, cz + 2); P.box(SAMMAL, cx - 2, c + H + 1, cz - 1.6, cx + 1.8, c + H + 1.12, cz + 1.2);
      P.up(0x4a453a, cx - 3, cz - 2, cx + 3, cz + 2, c + .06); P.up(0x4a453a, cx - 1, cz + 2, cx + 1, cz + 3, c + .06);
      K.pind(cx - 3, cz - 2, cx + 3, cz + 2, c + .05); K.pind(cx - 1, cz + 1.9, cx + 1, cz + 3.6, (x, z) => maa(x, z));
      for (let i = 0; i < 7; i++) { const x = cx - 2.4 + r() * 4.8, z = cz - 1.6 + r() * 3; P.cyl(PAE, x, c + H, z, .01, .14, -.3 - r() * .3, 5); }
      P.box(PAE, cx - 2.7, c, cz - 1.7, cx - 1.7, c + .45, cz - 1); K.takista(cx - 2.7, c, cz - 1.7, cx - 1.7, c + .45, cz - 1);
      // the board at the path
      const sx = -1, sz = -16, sy = maa(sx, sz); P.box(0x5a4030, sx - 1, sy, sz - .06, sx - .9, sy + 1.7, sz + .06); P.box(0x5a4030, sx + .9, sy, sz - .06, sx + 1, sy + 1.7, sz + .06);
      P.end();
      const si = K.silt('KOSTIVERE KARST\njõgi läheb maa alla', 2.2, 1, { bg: '#3a5a34' }); si.position.set(sx, sy + 1.45, sz - .08); si.rotation.y = PI;
      const tegu = (id, x, z, label, fn, y = maa(x, z), ra = 1.6) => K.tegu({ id, x, z, y, r: ra, label, fn });
      tegu('leht', -16.8, 8.6, 'Pane leht vette', () => { G().fx?.('splash'); G().say(G().P, 'mine, poiss. kirjuta sealt', 2.4); G().hiljem?.(3, () => G().say(G().P, K.pick(['kadus maa alla', 'tuleb Jõelähtmes välja v']), 2.2)); if (!o.leht) { o.leht = 1; G().add(50, 'saatsid lehe maa alla'); } });
      tegu('huua', 3, 9.2, 'Hüüa auku', () => { G().fx?.('karje'); G().say(G().P, 'HALLOOO', 1.6); G().hiljem?.(1.8, () => G().toast(K.pick(['...looo ...loo', 'auk: ISE HALLOO', '...mine koju...']))); if (!o.huua) { o.huua = 1; G().add(40, 'rääkisid auguga'); } });
      tegu('koobas', cx + 1.5, cz - .8, 'Uuri koobast', () => { G().say(G().P, K.pick(['jahe nagu kelder peabki', 'siia mahuks kaks kasti', 'keegi on siin suitsu teinud']), 2.4); if (!o.koobas) { o.koobas = 1; G().add(120, 'leidsid Karjakeldri'); } }, c + .05);
      K.iste(cx - 2.2, cz - 1.35, 0, { h: .45, y: c + .05 });
      tegu('laud', -2, -1.6, 'Koputa kivilauale', () => { G().fx?.('clank'); G().say(G().P, K.pick(['kõva laud. jooki pole', 'kaks meetrit kaheksakümmend', 'siin mängiks kaarte']), 2.4); });
      K.inimene({ x: 4.5, z: -13, y: maa(4.5, -13), a: PI - .5, nimi: 'matkaja Sirje', pose: 'seisab', jutt: ['kevadel vett viis meetrit', 'suvel kuiv nagu pühapäev', 'koobas on seal kivide all', 'jõgi teab teed, mina mitte'], look: { top: 0xc86a30, hair: 0x5a3a22, age: 41, female: 1 } });
    }, tapp: []
  });
}
