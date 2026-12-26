// Maardu manor: the long baroque house of the 1660s with white walls, ochre pilasters and a tall red tiled hip roof; inside the painted hall with a chequered floor, a fireplace, a long table and a piano stool. Frame: the middle of the main block, +z the front.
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
  const SEIN = 0xf0e8d8, OHER = 0xd6b070, KATUS = 0xa8482e, SOKKEL = 0x9a948a, UKS = 0x4a3020, KULD = 0xc89c3a;
  Koht({
    id: 'maardu_mois', nimi: 'Maardu mõis', x: 15813.9, z: -327.8, a: -2.985, r: 45, kaugus: 500, etak: [521965], takso: [15795, -352, 0],
    valis(K) {
      const P = Pen(K), maa = maaK(K), H = 8.2;
      const tiib = (x0, z0, x1, z1, h, kh) => { P.walls(SEIN, x0, z0, x1, z1, -2, h); P.walls(SOKKEL, x0 - .1, z0 - .1, x1 + .1, z1 + .1, -2, .8); P.box(OHER, x0 - .25, h - .3, z0 - .25, x1 + .25, h, z1 + .25); P.hip(KATUS, x0 - .5, z0 - .5, x1 + .5, z1 + .5, h, h + kh, Math.min((z1 - z0) / 2, (x1 - x0) / 2 - .5)); K.takista(x0, -2, z0, x1, h, z1); };
      tiib(-8.8, -6, 23.8, 11.6, H, 8); tiib(-20.6, 4.6, -8.8, 11.6, 4.6, 3.6); tiib(-27.8, -6, -8.8, .2, 4.6, 3.6); tiib(-3.2, -9.2, 10, -6, H, 3.4);
      for (const x of [-20, -9.2]) P.box(OHER, x, -1, 11.6, x + .4, 4.6, 11.72);
      for (const x of [-8.8, -4.2, 2.4, 12.2, 19, 23.4]) P.box(OHER, x, -1, 11.6, x + .4, H, 11.75);
      for (const x of [-6.5, -1.8, 2.8, 7.4, 12, 16.6, 21.2]) { if (Math.abs(x - 7.4) > 2) P.win(x, 1.3, 11.6, 0, 1.3, 2.2); P.win(x, 5, 11.6, 0, 1.3, 2.4); P.win(x, 1.3, -6 - (x > -3.2 && x < 10 ? 3.2 : 0), PI, 1.3, 2.2); P.win(x, 5, -6 - (x > -3.2 && x < 10 ? 3.2 : 0), PI, 1.3, 2.4); }
      for (const x of [-17.5, -12]) P.win(x, 1.3, 11.6, 0, 1.2, 2.2);
      for (const x of [-25, -20, -15]) { P.win(x, 1.3, .2, 0, 1.2, 2.2); P.win(x, 1.3, -6, PI, 1.2, 2.2); }
      for (const z of [-2.5, 3, 8]) { P.win(23.8, 1.3, z, H2, 1.3, 2.2); P.win(23.8, 5, z, H2, 1.3, 2.4); }
      // the middle part: a gable over the door, stone steps
      P.box(SEIN, 4.2, -1, 11.6, 10.6, H, 11.9); K.takista(4.2, -1, 11.6, 10.6, H, 11.9); P.tri(SEIN, [4, H, 11.95], [10.8, H, 11.95], [7.4, H + 2.6, 11.95]); P.quad(KATUS, [3.8, H, 12], [7.4, H + 2.75, 12], [7.4, H + 2.75, 8], [3.8, H, 8]); P.quad(KATUS, [7.4, H + 2.75, 12], [11, H, 12], [11, H, 8], [7.4, H + 2.75, 8]); P.cyl(OHER, 7.4, H + .7, 11.95, .5, .5, .05, 10);
      P.face(OHER, 7.4, 0, 11.9, 0, 2.4, 3.6, .04, 1); P.face(UKS, 7.4, 0, 11.9, 0, 1.7, 3.2, .08, 1); P.face(0x1c120c, 7.4, 0, 11.9, 0, .05, 3.1, .11);
      for (const x of [6, 8.8]) P.win(x, 5, 11.9, 0, 1.1, 2.4);
      for (let i = 0; i < 2; i++) P.box(SOKKEL, 5.6 - i * .4, -1, 11.9, 9.2 + i * .4, .16 - i * .08 + maa(7.4, 13), 12.5 + i * .4);
      for (const [x, z] of [[-4, 2], [3, 2], [12, 2], [18, 2], [7, -3]]) { P.box(0xd8cdb8, x - .4, H + 3, z - .4, x + .4, H + 9, z + .4); P.box(SOKKEL, x - .5, H + 9, z - .5, x + .5, H + 9.25, z + .5); }
      P.end();
      K.pind(5, 11.9, 10, 13.5, (x, z) => maa(x, z));
      K.uks(7.4, 12, 0, { to: 'saal', label: 'Astu mõisasse', w: 1.8, y: maa(7.4, 13) });
      const h = maa(12, 16); K.inimene({ x: 12, z: 16, y: h, a: -.4, nimi: 'majahoidja Urmas', pose: 'seisab', jutt: ['punane katus, uhke värk', 'saalis on maalid seinal', 'muru on püha, ära trambi', '1660. aastad, ma ei olnud veel'], look: { top: 0x46503a, hair: 0x9a9a9a, age: 57 } });
    },
    sees: {
      saal: { h: 6, valgus: { taevas: 0xfff0dc, maa: 0x8a7660 }, tee(K) {
        const P = Pen(K), G = () => K.G, o = K.o, X0 = -1.5, X1 = 16.5, Z0 = 0, Z1 = 11, H = 5.6;
        K.pind(X0, Z0, X1, Z1, 0); K.takista(X0 - .5, 0, Z0 - .5, X0, H, Z1 + .5); K.takista(X1, 0, Z0 - .5, X1 + .5, H, Z1 + .5); K.takista(X0, 0, Z0 - .5, X1, H, Z0); K.takista(X0, 0, Z1, X1, H, Z1 + .5);
        for (let i = 0; i < 18; i++) for (let j = 0; j < 11; j++) P.up((i + j) % 2 ? 0x3a3432 : 0xd8cfbc, X0 + i, Z0 + j, X0 + i + 1, Z0 + j + 1, 0);
        // painted walls: a picture of garlands, columns and a far landscape
        const mm = K.tex(512, 512, g => { const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }; let s = 5; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
          F('#e6d8b8', 0, 0, 512, 512); F('#8a3a32', 0, 400, 512, 112); F('#c8a860', 0, 396, 512, 8); F('#c8a860', 0, 30, 512, 6);
          for (const x of [0, 480]) { F('#b8605a', x, 40, 32, 356); F('#e0c080', x - 4, 40, 40, 20); F('#e0c080', x - 4, 376, 40, 20); for (let i = 1; i < 4; i++) F('rgba(255,255,255,.25)', x + i * 8, 60, 3, 316); }
          const q = g.createLinearGradient(0, 80, 0, 340); q.addColorStop(0, '#9cc0d8'); q.addColorStop(.7, '#e8d8b0'); q.addColorStop(1, '#6a7a48'); F('#7a5a2a', 92, 72, 328, 276); F(q, 102, 82, 308, 256);
          for (let i = 0; i < 70; i++) { g.fillStyle = ['#4a6a34', '#5a7a3a', '#3a5430'][i % 3]; g.beginPath(); g.arc(102 + (i < 35 ? r() * 90 : 220 + r() * 88), 260 + r() * 66, 10 + r() * 12, 0, 7); g.fill(); }
          F('#d8c8a8', 230, 220, 60, 50); F('#9a4a32', 224, 204, 72, 18); F('#5a4a3a', 254, 244, 12, 26);
          for (let i = 0; i <= 40; i++) { const x = 40 + i * 10.8, y = 40 + Math.abs(Math.sin(i / 40 * PI * 4)) * 26; g.fillStyle = i % 4 ? '#5a7a3a' : '#c85a5a'; g.beginPath(); g.arc(x, y, 8, 0, 7); g.fill(); } });
        const W = (x0, z0, x1, z1) => { const n = Math.round(Math.hypot(x1 - x0, z1 - z0) / H); for (let i = 0; i < n; i++) P.wall(mm, x0 + (x1 - x0) * i / n, z0 + (z1 - z0) * i / n, x0 + (x1 - x0) * (i + 1) / n, z0 + (z1 - z0) * (i + 1) / n, 0, H); };
        W(X0, Z0, X1, Z0); W(X1, Z1, X0, Z1); W(X0, Z1, X0, Z0); W(X1, Z0, X1, Z1);
        P.down(0xf2ecdc, X0, Z0, X1, Z1, H); for (const x of [3, 9, 15]) P.box(0x6a4a30, x - .2, H - .25, Z0, x + .2, H, Z1);
        P.face(UKS, 7.4, 0, Z1, PI, 2, 3.2, .05, 1); K.uks(7.4, Z1 - .2, PI, { to: null, label: 'Mine välja', w: 1.8 });
        for (const x of [2, 12.8]) P.win(x, 1.2, Z1, PI, 1.4, 2.8, 0, 0xf1ede2, 0xaac6da);
        // the fireplace
        P.box(0xd8d0c0, X0, 0, 3.8, X0 + .7, 1.9, 4.4); P.box(0xd8d0c0, X0, 0, 6.6, X0 + .7, 1.9, 7.2); P.box(0xe8e0d0, X0, 1.9, 3.6, X0 + .9, 2.25, 7.4); P.box(0x141210, X0, 0, 4.4, X0 + .15, 1.9, 6.6); P.box(0xd8d0c0, X0, 2.25, 4.3, X0 + .4, 4.2, 6.7); K.takista(X0, 0, 3.6, X0 + .9, 2.3, 7.4);
        for (const [z, c, hh] of [[5, 0xff8a20, .6], [5.5, 0xffc040, .85], [6, 0xff7018, .5]]) P.cyl(new T.MeshBasicMaterial({ color: c }), X0 + .4, .1, z, .2, 0, hh, 5);
        // long table with chairs and candlesticks
        P.box(0x5a3620, 5, .72, 3.6, 12, .82, 5.4); for (const x of [5.2, 11.6]) for (const z of [3.8, 5]) P.box(0x4a2a18, x, 0, z, x + .2, .72, z + .2); K.takista(5, 0, 3.6, 12, .85, 5.4);
        for (const x of [6.2, 8.5, 10.8]) { P.cyl(KULD, x, .82, 4.5, .14, .05, .45, 6); P.cyl(0xfff0c0, x, 1.27, 4.5, .035, .01, .22, 5); P.cyl(0xf4f0e8, x - .6, .82, 4.1, .22, .22, .03, 10); }
        for (const x of [5.8, 7.2, 8.6, 10, 11.4]) for (const [z, d] of [[3.05, 0], [5.95, PI]]) { K.asi('tool', x, z, d, { col: 0x7a2a2a }); }
        K.iste(8.6, 3.05, 0, { h: .46 }); K.iste(7.2, 5.95, PI, { h: .46 });
        // a grand piano in the corner
        P.box(0x161412, 13, .7, 7.2, 15.6, 1.05, 9.4); P.box(0x161412, 13.6, .7, 9.4, 14.8, 1.05, 10); P.box(0xf4f0e4, 13.2, .95, 6.95, 15.4, 1.02, 7.2); for (const [x, z] of [[13.1, 7.3], [15.4, 7.3], [14.2, 9.7]]) P.box(0x161412, x, 0, z, x + .1, .7, z + .1); K.takista(13, 0, 6.95, 15.6, 1.1, 10);
        for (const x of [4, 11]) { P.cyl(KULD, x, H - 1.6, 5.5, .03, .03, 1.6, 4); P.cyl(KULD, x, H - 2, 5.5, .1, .4, .45, 8); for (let i = 0; i < 8; i++) { const q = i / 8 * PI * 2; P.cyl(0xfff0c0, x + Math.sin(q) * .7, H - 1.6, 5.5 + Math.cos(q) * .7, .05, .01, .3, 5); P.cyl(KULD, x + Math.sin(q) * .7, H - 1.75, 5.5 + Math.cos(q) * .7, .08, .1, .12, 6); } }
        P.end(); K.valgus(4, 3.8, 5.5, 0xffe4bc, 9, 16); K.valgus(12, 3.8, 5.5, 0xffe4bc, 9, 16); K.valgus(0, 1.2, 5.5, 0xff9a40, 5, 7);
        const d = K.inimene({ x: 2.2, z: 8.4, a: 2.2, nimi: 'giid Kadri', pose: 'seisab', jutt: ['maalid on seintel, mitte su telefonis', 'kamin kütab ainult üht kintsu', 'klaver on häälest ära, nagu teiegi', 'siin on keisrinnagi asju ajanud'], look: { top: 0x6a2a4a, hair: 0x2a1a10, age: 34, female: 1 } });
        const teg = (id, x, z, label, fn, r = 1.5) => K.tegu({ id, x, z, r, label, fn });
        teg('maal', 7.5, 1.2, 'Uuri seinamaali', () => { G().say(G().P, K.pick(['see maja on sama maja v', 'puud on paremad kui päris', 'keegi on seda kaua nokitsenud']), 2.6); if (!o.maal) { o.maal = 1; G().add(50, 'uurisid maale'); } });
        teg('klaver', 14.2, 6.3, 'Klimberda klaverit', () => { const g = G(); g.varu?.helid?.mangi('klaver', g.P.p.x, g.P.p.z, .8); g.say(d, K.pick(['ainult valged klahvid, palun', 'see oli julge', 'vaiksemalt, maalid pragunevad']), 2.6); if (!o.klaver) { o.klaver = 1; g.add(80, 'andsid mõisas kontserdi'); } });
        teg('kamin', .4, 5.5, 'Soojenda käsi', () => { G().say(G().P, K.pick(['oi, soe', 'vorst oleks siin hea', 'sokid võiks ka kuivatada']), 2.4); if (!o.kamin) { o.kamin = 1; G().add(30, 'soojendasid end kamina ees'); } });
      } }
    }, tapp: []
  });
}
