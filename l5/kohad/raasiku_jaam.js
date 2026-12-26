// Raasiku station: the old station house is gone, so two low platforms by the tracks, a red-brown wooden shelter with benches, the clock, the timetable, and a freight train that rattles past. Frame: on the north platform edge, +x along the line to the east, +z to the tracks.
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
  const PUU = 0x8a4a34, VALGE = 0xf0ead8, KATUS = 0x3e4448, PLAAT = 0xa8a49a, KOLL = 0xe0b838;
  Koht({
    id: 'raasiku_jaam', nimi: 'Raasiku jaam', x: 24805, z: 6568, a: -.151, r: 45, kaugus: 350, takso: [24806, 6540, 0],
    valis(K) {
      const P = Pen(K), maa = maaK(K), G = () => K.G, o = K.o, y = maa(0, -10);
      // platforms: two strips just clear of the rails
      const perroon = (x0, z0, x1, z1) => { P.box(PLAAT, x0, y - .5, z0, x1, y + .14, z1); K.pind(x0, z0, x1, z1, y + .14); };
      perroon(-30, -12.6, 30, -8.2); P.box(KOLL, -30, y + .14, -8.7, 30, y + .15, -8.55);
      // shelter
      const Y = y + .14;
      P.box(PUU, -4, Y, -12.5, 4, Y + 2.7, -12.35); for (const x of [-4, 3.85]) P.box(PUU, x, Y, -12.35, x + .15, Y + 2.7, -10.9); for (const x of [-4, -1.3, 1.3, 3.85]) P.box(VALGE, x, Y, -10.5, x + .15, Y + 2.7, -10.35);
      P.gx(KATUS, VALGE, -4.3, -12.7, 4.3, -10.1, Y + 2.7, Y + 3.6, .3); P.down(VALGE, -4.3, -12.7, 4.3, -10.1, Y + 2.7);
      for (let x = -3.6; x < 3.7; x += .6) P.box(0x6a3624, x, Y, -12.36, x + .05, Y + 2.7, -12.33);
      K.takista(-4, Y - .5, -12.5, 4, Y + 2.7, -12.35); for (const x of [-4, 3.85]) K.takista(x, Y - .5, -12.35, x + .15, Y + 2.7, -10.9);
      for (const x of [-2, 2]) { P.box(0x6a4a30, x - 1.1, Y + .4, -12.3, x + 1.1, Y + .47, -11.8); P.box(0x6a4a30, x - 1, Y, -12.2, x - .9, Y + .4, -11.9); P.box(0x6a4a30, x + .9, Y, -12.2, x + 1, Y + .4, -11.9); K.takista(x - 1.1, Y, -12.3, x + 1.1, Y + .45, -11.8); K.iste(x, -12.0, 0, { h: .47, y: Y }); }
      // clock, ticket box, lamp posts
      P.cyl(0x2c2c30, 6, Y, -11.8, .07, .07, 3, 6); P.box(0x2c2c30, 5.6, Y + 3, -11.9, 6.4, Y + 3.8, -11.7); P.face(VALGE, 6, Y + 3.07, -11.7, 0, .66, .66, .02); P.face(0x141414, 6, Y + 3.4, -11.7, 0, .05, .26, .04); P.face(0x141414, 6.09, Y + 3.38, -11.7, 0, .2, .05, .045); K.ring(6, -11.8, .12, Y, Y + 3);
      P.box(0xc8432e, -6.4, Y, -12.2, -5.6, Y + 1.6, -11.6); P.face(0x1c2a34, -6, Y + .9, -11.6, 0, .55, .4, .02); K.takista(-6.4, Y, -12.2, -5.6, Y + 1.6, -11.6);
      for (const x of [-22, -12, 12, 22]) { P.cyl(0x4a5054, x, Y, -12.2, .07, .05, 3.6, 6); P.box(0xfff0b0, x - .25, Y + 3.6, -12.35, x + .25, Y + 3.75, -11.9); K.ring(x, -12.2, .1, Y, Y + 3); }
      // the name boards
      for (const x of [-16, 16]) { P.box(0x4a5054, x - 1.1, Y, -12.4, x - 1, Y + 2, -12.3); P.box(0x4a5054, x + 1, Y, -12.4, x + 1.1, Y + 2, -12.3); K.takista(x - 1.1, Y, -12.4, x + 1.1, Y + 2.2, -12.3); }
      P.end();
      for (const x of [-16, 16]) { const s = K.silt('RAASIKU', 2.3, .7, { bg: '#22405a' }); s.position.set(x, Y + 2.1, -12.28); }
      { const s = K.silt('TALLINN   :37\nAEGVIIDU  :12\nhilineb v', 1.5, 1.1, { bg: '#f4f0e0', fg: '#222222' }); s.position.set(0, Y + 1.75, -12.3); }
      // a freight train on the far track now and then
      const rong = new T.Group(), kast = (m, x, yy, z, w, h, d) => rong.add(K.mesh(new T.BoxGeometry(w, h, d), K.mat(m), x, yy, z));
      for (let i = 0; i < 5; i++) { const x = -i * 9.4; if (!i) { kast(0x2a6a4a, x, 2.1, 0, 8.6, 2.8, 2.7); kast(KOLL, x + 4.31, 1.5, 0, .05, 1, 2.7); kast(0x1c2a34, x + 4.33, 2.9, 0, .05, .8, 2.3); } else { kast(i % 2 ? 0x7a3a2a : 0x3a3e44, x, 2.1, 0, 8.6, 2.2, 2.6); kast(0x55504a, x, 3.25, 0, 8.2, .15, 2.3); } kast(0x1a1a1c, x, .65, 0, 7.6, .7, 2); }
      const ry = maa(0, 6.8); rong.position.set(0, ry, 6.8); rong.visible = false; K.g.add(rong); K.lahti(rong);
      let kell = 0, oota = 25;
      const tuleb = () => { if (kell) return; kell = .01; G()?.fx?.('horn'); };
      K.tick(dt => { if (!kell && (oota -= dt) < 0) tuleb(); if (!kell) return; kell += dt; const x = -90 + kell * 20; rong.visible = true; rong.position.x = x; if (x > 130) { kell = 0; oota = 40; rong.visible = false; } });
      const vanamees = K.inimene({ x: -2.6, z: -11.2, y: Y, a: .3, nimi: 'vanaisa Kalju', pose: 'seisab', jutt: ['jaamamaja oli ilus. nüüd pole', 'rong tuleb, kui tuleb', 'veetorn on veel alles, seal', 'ketrusvabrik oli siin kõrval kah'], look: { top: 0x4a4438, hair: 0xd0d0d0, age: 76, glasses: 1 } });
      const teg = (id, x, z, label, fn) => K.tegu({ id, x, z, y: Y, r: 1.4, label, fn });
      teg('plaan', 0, -11.4, 'Loe sõiduplaani', () => { G().say(G().P, K.pick(['järgmine rong: varsti', 'pühapäeval teine leht', 'keegi on siia tatti pannud']), 2.4); if (!o.plaan) { o.plaan = 1; G().add(20, 'oskad sõiduplaani lugeda'); } });
      teg('oota', 3, -9.3, 'Oota rongi', () => { oota = Math.min(oota, 2); G().say(G().P, 'no tule juba', 2); G().hiljem?.(6, () => G().say(vanamees, 'see oli kaubarong. ei peatu', 2.6)); if (!o.oota) { o.oota = 1; G().add(60, 'ootasid rongi ära'); } });
      teg('automaat', -6, -10.9, 'Suru piletiautomaati', () => { G().fx?.('click'); G().say(G().P, K.pick(['ainult kaart. kaarti pole', 'ekraan näitab kriipsu', 'sõi mu sendi ära']), 2.4); });
    }, tapp: []
  });
}
