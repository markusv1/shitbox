// Prangli, two places: the small wooden church of 1848 with its little spire (inside ship models, pews, the altar), and a kilometre south-east the south harbour: a jetty, the ferry, sand, a bench and scooters for rent. Frame of the church: its door, +z out.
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
  const LAUD = 0xd8c48c, LIIST = 0xbfa870, VALGE = 0xf2eee2, KATUS = 0x6a4438, UKS = 0x5a3a2a, PUU = 0x8a6a48;
  const ZC = -7.3; // middle of the nave, from the door
  const kere = (P, lahe) => {
    P.walls(LAUD, -5.8, -11.3, 5.8, 0, -1, 4.2); P.gz(KATUS, LAUD, -5.8, -11.3, 5.8, 0, 4.2, 8.6, .5);
    P.walls(LAUD, -2.1, -14.8, 2.1, -11.3, -1, 3.6); P.gz(KATUS, LAUD, -2.1, -14.8, 2.1, -11.3, 3.6, 6.2, .3);
    P.walls(LAUD, -1.2, -2.8, 1.2, -.4, 6.5, 11); P.cyl(KATUS, 0, 11, -1.6, 1.75, .06, 4.6, 4, PI / 4); P.box(0x222226, -.04, 15.4, -1.64, .04, 16.4, -1.56); P.box(0x222226, -.3, 15.9, -1.63, .3, 16, -1.57);
    if (!lahe) return;
    for (const [a, x, z] of [[0, 0, -.4], [H2, 1.2, -1.6], [-H2, -1.2, -1.6]]) P.win(x, 9, z, a, .7, 1.2, 1, VALGE, 0x222226);
    for (let x = -5.6; x < 5.7; x += .7) if (Math.abs(x) > 1.2) P.box(LIIST, x, -.5, 0, x + .08, 4.2, .04);
    for (const z of [-2.4, -5.6, -8.8]) for (const s of [-1, 1]) P.win(s * 5.8, 1.2, z, s * H2, 1.1, 2.2, 1, VALGE);
    for (const x of [-3.6, 3.6]) P.win(x, 1.2, 0, 0, 1.1, 2.2, 1, VALGE);
    for (const s of [-1, 1]) P.win(s * 2.1, 1.3, -13, s * H2, .7, 1.6, 1, VALGE);
    for (const x of [-5.8, 5.68]) for (const z of [-11.3, -.12]) P.box(VALGE, x, -.5, z, x + .12, 4.2, z + .12);
    P.face(VALGE, 0, 0, 0, 0, 1.9, 2.9, .05, 1); P.face(UKS, 0, 0, 0, 0, 1.5, 2.6, .09, 1); P.face(0x1c120c, 0, 0, 0, 0, .05, 2.5, .12);
  };
  Koht({
    id: 'prangli_saar', nimi: 'Prangli saar', x: 14407, z: -21518.4, a: 1.745, r: 45, kaugus: 1500, etak: [443549], takso: [14434, -21522, 0],
    valis(K) {
      const P = Pen(K), maa = maaK(K), G = () => K.G, o = K.o; kere(P, 1); P.end();
      K.takista(-5.8, -2, -11.3, 5.8, 8, 0); K.takista(-2.1, -2, -14.8, 2.1, 6, -11.3); K.pind(-1.2, -.1, 1.2, 1, .02);
      K.uks(0, .2, 0, { to: 'kirik', label: 'Astu kirikusse', w: 1.8 });
      const h = maa(4, 3); K.inimene({ x: 4, z: 3, y: h, a: -.7, nimi: 'saarevana Endel', pose: 'seisab', jutt: ['hülgekütid ehitasid, räägitakse', 'sadam on kilomeeter sinna', 'mandril kiirustatakse. siin ei', 'liiv läheb igale poole'], look: { top: 0x2a4a68, hair: 0xe0e0e0, age: 74 } });
    },
    kauge(K) { const P = Pen(K); kere(P, 0); P.end(); },
    sees: {
      kirik: { h: 5, valgus: { taevas: 0xfff4e0, maa: 0x8a7860 }, tee(K) {
        const P = Pen(K), G = () => K.G, o = K.o, X0 = -5.6, X1 = 5.6, Z0 = -11.1, Z1 = -.2, H = 4, SE = 0xeae2cc, SIN = 0x6a8aa4;
        K.pind(X0, Z0, X1, Z1, 0); K.takista(X0 - .5, 0, Z0 - .5, X0, H, Z1 + .5); K.takista(X1, 0, Z0 - .5, X1 + .5, H, Z1 + .5); K.takista(X0, 0, Z0 - .5, X1, H, Z0); K.takista(X0, 0, Z1, X1, H, Z1 + .5);
        for (let i = 0; i < 14; i++) P.up(i % 2 ? 0x9a7a52 : 0x8f7048, X0 + i * .8, Z0, X0 + (i + 1) * .8, Z1, 0);
        P.inner(SE, X0, Z0, X1, Z1, 0, H);
        // blue board vault
        const V = [[X0, H], [-3, H + 1.6], [0, H + 2.1], [3, H + 1.6], [X1, H]];
        for (let i = 0; i < 4; i++) { const [ax, ay] = V[i], [bx, by] = V[i + 1]; P.quad(SIN, [ax, ay, Z0], [bx, by, Z0], [bx, by, Z1], [ax, ay, Z1]); P.tri(SE, [0, H, Z0], [bx, by, Z0], [ax, ay, Z0]); P.tri(SE, [0, H, Z1], [ax, ay, Z1], [bx, by, Z1]); }
        for (const z of [-3.6, -7.4]) P.box(PUU, X0, H - .05, z - .08, X1, H + .1, z + .08);
        for (const z of [-2.4, -5.6, -8.8]) { P.win(X0, 1.2, z, H2, 1.1, 2.2, 1, VALGE, 0xaac6da); P.win(X1, 1.2, z, -H2, 1.1, 2.2, 1, VALGE, 0xaac6da); }
        P.face(UKS, 0, 0, Z1, PI, 1.6, 2.7, .03, 1); K.uks(0, -.4, PI, { to: null, label: 'Mine välja', w: 1.6 });
        const pingid = []; for (let i = 0; i < 4; i++) for (const x of [-3, 3]) pingid.push([x, -3 - i * 1.5, PI]); K.kobar('kirikupink', pingid, { w: 3, col: 0x9a7a52 });
        K.iste(-2.2, -3, PI, { h: .45 }); K.iste(2.4, -6, PI, { h: .45 });
        // altar with a cross against the sea, pulpit
        P.box(0xf4f1e8, -1.1, 0, -10.4, 1.1, 1, -9.7); K.takista(-1.1, 0, -10.4, 1.1, 1.1, -9.7); P.face(PUU, 0, 1.2, Z0, 0, 2, 2.6, .03, 1); P.face(0x35607a, 0, 1.4, Z0, 0, 1.6, 2.2, .06, 1); P.face(0x1e3a4a, 0, 1.4, Z0, 0, 1.6, .7, .07); P.face(0xf0e0b0, 0, 1.6, Z0, 0, .12, 1.6, .1); P.face(0xf0e0b0, 0, 2.7, Z0, 0, .8, .12, .1);
        for (const x of [-.8, .8]) { P.cyl(0xc89c3a, x, 1, -10.05, .07, .03, .35, 6); P.cyl(0xffe6a0, x, 1.35, -10.05, .035, 0, .14, 5); }
        P.cyl(PUU, -4.4, 0, -10, .2, .18, 1.1, 8); P.cyl(0x6a4a30, -4.4, 1.1, -10, .75, .75, .9, 8); P.cyl(0xc89c3a, -4.4, 2, -10, .8, .8, .08, 8); K.ring(-4.4, -10, .8, 0, 2.4);
        // ship models hanging from the ceiling
        for (const [x, z, c] of [[0, -4.5, 0x8a2a24], [0, -8, 0x24507a]]) { const y = 3.5; P.cyl(0x2a2a2e, x, y + .9, z, .008, .008, H + 2 - y - .9, 4); P.box(c, x - .15, y, z - .55, x + .15, y + .22, z + .55); P.box(VALGE, x - .14, y + .22, z - .45, x + .14, y + .26, z + .45); for (const d of [-.25, .2]) { P.box(PUU, x - .015, y + .26, z + d - .015, x + .015, y + .9, z + d + .015); P.tri(VALGE, [x, y + .85, z + d], [x, y + .35, z + d], [x, y + .35, z + d + .35]); P.tri(VALGE, [x, y + .85, z + d], [x, y + .35, z + d + .35], [x, y + .35, z + d]); } }
        P.cyl(0x8a6a2a, 0, 4.6, -6.2, .02, .02, 1.5, 4); P.cyl(0xc89c3a, 0, 4.2, -6.2, .08, .3, .4, 8); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; P.cyl(0xfff0c0, Math.sin(a) * .7, 4.4, -6.2 + Math.cos(a) * .7, .04, .01, .25, 5); P.cyl(0xc89c3a, Math.sin(a) * .7, 4.3, -6.2 + Math.cos(a) * .7, .06, .08, .1, 6); }
        P.end(); K.valgus(0, 3.6, -6, 0xfff0d4, 9, 14); K.valgus(0, 2.5, -9.6, 0xffe0b0, 4, 7);
        const v = K.inimene({ x: 3.2, z: -9.6, a: -.5, nimi: 'köster Aksel', pose: 'seisab', jutt: ['laevad ripuvad, et meri ei unustaks', 'väike kirik, kõik mahuvad', '1848, kahe kuuga valmis', 'räägi tasa, hülged kuulevad'], look: { top: 0x1a1a1e, hair: 0x9a9a9a, age: 64 } });
        K.tegu({ id: 'laev', x: 0, z: -4.5, r: 1.3, label: 'Puhu laevale', fn: () => { G().say(G().P, 'PFFFF', 1.4); G().hiljem?.(1.6, () => G().say(v, K.pick(['purjetas küll', 'ära puhu, see on vana', 'tuult meil juba on']), 2.4)); if (!o.laev) { o.laev = 1; G().add(50, 'andsid laevale tuult'); } } });
        K.tegu({ id: 'kuunal', x: 1.4, z: -9, r: 1.3, label: 'Süüta küünal', fn: () => { G().say(G().P, K.pick(['meestele merel', 'et praam ikka tuleks', 'poiste eest']), 2.4); if (!o.kuunal) { o.kuunal = 1; G().add(50, 'süütasid küünla'); } } });
      } }
    }, tapp: []
  });
  // the south harbour, a kilometre off: its own place, so that it is built when one is there. Frame: the shore end of the jetty, +x inland, +z south.
  Koht({
    id: 'prangli_sadam', nimi: 'Prangli sadam', x: 15296, z: -21049.5, a: 0, r: 75, kaugus: 420, takso: [15300, -21071, 0],
    valis(K) {
      const P = Pen(K), maa = maaK(K), G = () => K.G, o = K.o, Y = K.g.position.y || 1.2, deck = 1.3 - Y, sea = -Y;
      // the jetty on its posts
      P.box(PUU, -60, deck - .3, -2.5, -4, deck, 2.5); K.pind(-60, -2.5, -4, 2.5, deck);
      for (let x = -58; x <= -10; x += 6) for (const z of [-2.8, 2.5]) P.box(0x5a4434, x, sea - 3, z, x + .3, deck + .5, z + .3);
      // the boat at its end
      P.box(0x22508a, -68, sea - 1.5, 3.1, -44, sea + 1.6, 9.5); P.box(VALGE, -68, sea + 1.6, 3.1, -44, sea + 1.9, 9.5); P.box(VALGE, -64, sea + 1.9, 4.1, -52, sea + 4.2, 8.5); P.box(0x2a3440, -63, sea + 2.8, 4, -53, sea + 3.6, 8.6); P.box(0xd6342c, -60, sea + 4.2, 5.5, -58, sea + 6, 7.1); K.takista(-68, sea - 2, 3.1, -44, sea + 4, 9.5);
      // a shelter on the shore and a sign
      const g = maa(3, 5.5);
      for (const [x, z] of [[1, 3.5], [5, 3.5], [1, 7.5], [5, 7.5]]) { P.box(PUU, x, g - 1, z, x + .2, g + 2.6, z + .2); K.takista(x, g - 1, z, x + .2, g + 2.6, z + .2); }
      P.box(KATUS, .6, g + 2.6, 3.1, 5.6, g + 2.85, 8.1); P.box(PUU, 1.5, g + .38, 7.1, 4.7, g + .46, 7.6); for (const x of [1.6, 4.5]) P.box(PUU, x, g - .2, 7.15, x + .1, g + .38, 7.55); K.takista(1.5, g - .2, 7.1, 4.7, g + .45, 7.6);
      const h = maa(-1, -4.5); P.box(PUU, -1.05, h - 1, -4.55, -.9, h + 2.4, -4.4); K.takista(-1.05, h - 1, -4.55, -.9, h + 2.4, -4.4); P.end();
      const si = K.silt('PRANGLI\nLÕUNASADAM', 2.2, 1, { bg: '#f2eee2', fg: '#22405a' }); si.position.set(-.86, h + 2, -4.47); si.rotation.y = H2;
      const teg = (id, x, z, y, label, fn) => K.tegu({ id, x, z, y, r: 1.8, label, fn });
      teg('praam', -44, 1.2, deck, 'Sõida praamiga mandrile 5 €', async () => { const g = G(); g.fx?.('horn'); const maksis = g.eur >= 5 && g.maksa(5); if (!await g.kiirsoit?.(7060, -13772, 0)) return; g.toast(maksis ? '-5 €  praam' : 'piletit polnud, madrus vaatas mujale', maksis ? '' : 'bad'); g.add(30, 'üle mere'); g.save?.(); });
      teg('meri', -26, -1.6, deck, 'Vaata merd', () => { const g = G(); g.fx?.('splash'); g.say(g.P, K.pick(['märg ja suur', 'Tallinn paistab nagu mänguasi', 'kala vaatas vastu']), 2.4); if (!o.meri) { o.meri = 1; g.add(40, 'vaatasid merd'); } });
      teg('liiv', 2, -9, maa(2, -9), 'Võta liiva', () => { const g = G(); g.say(g.P, K.pick(['nüüd on liiv saapas', 'Prangli liiv, ekspordiks', 'peotäis suve']), 2.4); if (!o.liiv) { o.liiv = 1; g.add(30, 'said liiva'); } });
      K.iste(3, 7.35, PI, { h: .48, y: g });
      K.inimene({ x: 6, z: 1, y: maa(6, 1), a: -H2, nimi: 'sadamavaht Mare', pose: 'seisab', jutt: ['praam läheb, kui mina ütlen', 'tõuksid on seal. ära merre sõida', 'kirik on sisemaal, kilomeeter', 'saarel on kõik lähedal. peale mandri'], look: { top: 0xd8a020, hair: 0x7a5a3a, age: 52, female: 1 } });
      K.G?.varu?.touks?.pane(K, [0, 1, 2].map(i => { const x = 8 + i * 1.3, z = -4; return { x, z, y: maa(x, z), a: 0 }; }));
    }, tapp: []
  });
}
