// Aruküla manor: a classicist house with a plastered stone ground floor and a wooden upper floor, now a school: inside the echoing corridor with benches, a classroom corner with a blackboard and the bell. Frame: the middle of the house, +z the front.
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
  const KIVI = 0xe8ddc2, PUU = 0xd9b56c, VALGE = 0xf4f1e6, KATUS = 0x7a4a3c, UKS = 0x55372a;
  Koht({
    id: 'arukyla_mois', nimi: 'Aruküla mõis', x: 19506, z: 7477.6, a: .349, r: 40, kaugus: 450, etak: [604320], takso: [19494, 7495, 0],
    valis(K) {
      const P = Pen(K), maa = maaK(K), G = () => K.G;
      const osa = (x0, z0, x1, z1) => { P.walls(KIVI, x0, z0, x1, z1, -2, 4); P.walls(PUU, x0, z0, x1, z1, 4, 7.6); P.walls(0x9a9488, x0 - .1, z0 - .1, x1 + .1, z1 + .1, -2, .6); P.box(VALGE, x0 - .2, 3.85, z0 - .2, x1 + .2, 4.1, z1 + .2); P.box(VALGE, x0 - .3, 7.4, z0 - .3, x1 + .3, 7.7, z1 + .3); K.takista(x0, -2, z0, x1, 8, z1); };
      osa(-21, -4, 21, 5.8); osa(-13, -10.5, 11, -4); osa(-20.8, 5.8, -9, 7.8);
      P.hip(KATUS, -21.5, -4.5, 21.5, 6.3, 7.7, 11.6, 5); P.gz(KATUS, PUU, -13, -10.5, 11, 0, 7.7, 11.4); P.hip(KATUS, -21.3, 3, -8.6, 8.3, 7.75, 10.4, 2.5);
      for (let x = -18.9; x <= 19; x += 3.15) { const z = x < -9 ? 7.8 : 5.8; if (Math.abs(x) > 2) P.win(x, 1.1, z, 0, 1.2, 2.2, 1); P.win(x, 4.8, z, 0, 1.2, 2); if (x < -13 || x > 11) { P.win(x, 1.1, -4, PI, 1.2, 2.2); P.win(x, 4.8, -4, PI, 1.2, 2); } else { P.win(x, 1.1, -10.5, PI, 1.2, 2.2); P.win(x, 4.8, -10.5, PI, 1.2, 2); } }
      for (const z of [-1.5, 2.5]) for (const s of [-1, 1]) { P.win(s * 21, 1.1, z, s * H2, 1.2, 2.2); P.win(s * 21, 4.8, z, s * H2, 1.2, 2); }
      // the porch: four white columns and a gable
      const y = maa(0, 8.5);
      for (const x of [-2.8, -1.3, 1.3, 2.8]) { P.cyl(VALGE, x, y, 8.3, .24, .2, 6.8 - y, 8); K.ring(x, 8.3, .26, y - .2, 6); }
      P.box(VALGE, -3.2, 6.8, 5.8, 3.2, 7.4, 8.6); P.gz(KATUS, VALGE, -3.2, 5.8, 3.2, 8.6, 7.4, 9.2, .2);
      P.face(VALGE, 0, 0, 5.8, 0, 2.2, 3.2, .04, 1); P.face(UKS, 0, 0, 5.8, 0, 1.7, 2.9, .08, 1); P.face(0x1c120c, 0, 0, 5.8, 0, .05, 2.8, .11);
      P.box(0xa8a294, -3.4, -1, 5.8, 3.4, Math.max(y, 0) + .04, 8.8); P.end();
      const s = K.silt('ARUKÜLA KOOL', 2.4, .45, { bg: '#f4f1e6', fg: '#33261a' }); s.position.set(0, 3.45, 5.95);
      K.pind(-3.4, 5.8, 3.4, 9.4, Math.max(y, 0) + .04);
      K.uks(0, 6.1, 0, { to: 'koridor', label: 'Astu koolimajja', w: 1.8, y: Math.max(y, 0) });
      const h = maa(6, 11); K.inimene({ x: 6, z: 11, y: h, a: -.3, nimi: 'kojamees Peeter', pose: 'seisab', jutt: ['oli mõis, nüüd on kool', 'all kivi, peal puu. peab', 'koridoris on kõva kaja', 'porised saapad jäta õue'], look: { top: 0x3a5a78, hair: 0xb8b8b8, age: 61 } });
      K.tegu({ id: 'sambad', x: 4.4, z: 10, y: maa(4.4, 10), r: 1.6, label: 'Loe sambaid', fn: () => { G().say(G().P, 'neli. kool mõjub', 2.2); if (!K.o.sambad) { K.o.sambad = 1; G().add(20, 'oskad neljani'); } } });
    },
    sees: {
      koridor: { h: 4, valgus: { taevas: 0xfff6e4, maa: 0x8a7a62 }, tee(K) {
        const P = Pen(K), G = () => K.G, o = K.o, X0 = -9, X1 = 9, Z0 = -1.5, Z1 = 5.6, H = 3.6, SE = 0xece4cc;
        K.pind(X0, Z0, X1, Z1, 0); K.takista(X0 - .5, 0, Z0 - .5, X0, H, Z1 + .5); K.takista(X1, 0, Z0 - .5, X1 + .5, H, Z1 + .5); K.takista(X0, 0, Z0 - .5, X1, H, Z0); K.takista(X0, 0, Z1, X1, H, Z1 + .5);
        for (let i = 0; i < 18; i++) P.up(i % 2 ? 0x9a7248 : 0x8f6a42, X0 + i, Z0, X0 + i + 1, Z1, 0);
        P.inner(SE, X0, Z0, X1, Z1, 0, H); P.down(0xf6f2e6, X0, Z0, X1, Z1, H);
        for (const [z, a] of [[Z0, 0], [Z1, PI]]) for (let x = X0 + 1; x < X1; x += 2) P.face(0x7a8a6a, x, 0, z, a, 2, 1.1, .012);
        P.face(UKS, 0, 0, Z1, PI, 1.7, 2.8, .04); K.uks(0, Z1 - .2, PI, { to: null, label: 'Mine välja', w: 1.6 });
        for (const x of [-7, -3.5, 3.5, 7]) P.win(x, 1.3, Z1, PI, 1.1, 1.8, 0, VALGE, 0xaac6da);
        // the classroom corner: low wall, desks, blackboard
        for (const z of [Z0, 2.6]) { P.box(VALGE, 2.9, 0, z, 3.1, H, z + 1.4); K.takista(2.9, 0, z, 3.1, H, z + 1.4); } P.box(VALGE, 2.9, 2.5, -.1, 3.1, H, 2.6);
        P.face(0x5a4030, X1, .9, 1.4, -H2, 3.4, 1.7, .03); P.face(0x24402e, X1, 1, 1.4, -H2, 3.2, 1.5, .06);
        for (const x of [4.5, 6]) for (const z of [0, 2.4]) K.asi('koolipink', x, z, H2);
        // benches and coat hooks along the corridor, drawings on the wall
        for (const x of [-6.5, -3]) { P.box(0x8a5a32, x - 1, .38, Z0 + .1, x + 1, .46, Z0 + .6); for (const q of [-.9, .8]) P.box(0x6a4426, x + q, 0, Z0 + .15, x + q + .1, .38, Z0 + .55); K.takista(x - 1, 0, Z0, x + 1, .46, Z0 + .6); K.iste(x, Z0 + .4, 0, { h: .46 }); }
        { const v = [0xc85a4a, 0x4a7aa8, 0xd8a83a, 0x5a8a52, 0x8a5a96]; for (let i = 0; i < 9; i++) { const x = -8 + i * .85; P.face(0xf8f4e8, x, 1.6 + (i % 2) * .15, Z0, 0, .6, .5, .02); P.face(v[i % 5], x - .08, 1.68 + (i % 2) * .15, Z0, 0, .24, .2, .03); P.face(v[(i + 2) % 5], x + .12, 1.86 + (i % 2) * .15, Z0, 0, .16, .16, .035); }
          for (let i = 0; i < 6; i++) { const z = .3 + i * .6; P.box(0x3a3a3e, X0, 1.5, z, X0 + .14, 1.56, z + .06); if (i % 2 == 0) P.box(v[i % 5], X0 + .02, .8, z - .14, X0 + .3, 1.5, z + .2); } }
        // the hand bell on its shelf
        P.box(0x6a4426, -.6 - 1.2, 1, Z0, -.6 - .4, 1.06, Z0 + .4); P.cyl(0xc89c3a, -1.4, 1.06, Z0 + .2, .17, .07, .2, 8); P.cyl(0x3a2a1a, -1.4, 1.26, Z0 + .2, .035, .035, .16, 6);
        P.end(); K.valgus(-4, 3, 2, 0xfff0d4, 8, 13); K.valgus(5, 3, 1.5, 0xfff0d4, 8, 12);
        const op = K.inimene({ x: 7.6, z: -.5, a: -1.2, nimi: 'õpetaja Tiiu', pose: 'seisab', jutt: ['vahetundi veel pole', 'vilistamine on omaette aine', 'võta müts maha, poiss', 'siin ei jooksta. peaaegu'], look: { top: 0x4a6a5a, hair: 0xa8a8a8, age: 55, female: 1, glasses: 1 } });
        const teg = (id, x, z, label, fn) => K.tegu({ id, x, z, r: 1.5, label, fn });
        teg('vile', -5, 2, 'Vilista koridoris', () => { const g = G(), n = o.vile = (o.vile || 0) + 1; g.varu?.helid?.mangi('vile', g.P.p.x, g.P.p.z, .9); g.say(g.P, 'FIUU FIIIU', 1.8); g.hiljem?.(1.8, () => g.say(op, ['kes see vilistas', 'jälle sina v', 'järgmine kord lähed tahvli ette'][Math.min(2, n - 1)], 2.4)); if (n == 1) g.add(60, 'vilistasid kooli koridoris'); });
        teg('kelluke', -1.4, -.6, 'Helista koolikella', () => { const g = G(); g.varu?.helid?.mangi('koolikell', g.P.p.x, g.P.p.z, .8); g.toast('TUND HAKKAB'); g.hiljem?.(2, () => g.say(op, 'mitte veel, pane tagasi', 2.4)); if (!o.kell) { o.kell = 1; g.add(70, 'alustasid tundi'); } });
        teg('tahvel', 7.8, 1.4, 'Kirjuta tahvlile', () => { const g = G(); if (!o.tahvel) { o.tahvel = 1; g.add(50, 'kirjutasid tahvlile'); } g.say(g.P, K.pick(['2 + 2 = 5. peaaegu', '"ma ei vilista" sada korda', 'joonistasin opeli']), 2.6); });
      } }
    }, tapp: []
  });
}
