// Jõelähtme kirik: the limestone church by the highway: west tower with a tall dark spire, steep nave roof, lower choir, buttresses; inside white vaults, pews, the old pulpit, the baroque altar, organ and the bell rope. Frame: the west door, +z out, -z east.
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
  const SEIN = 0xe6e0cd, PAE = 0xb4ac97, KATUS = 0x8f4a36, TORN = 0x40464c, UKS = 0x5a3a26, KULD = 0xc89c3a, PUU = 0x8a623c;
  const kere = (P, lahe) => {
    // tower
    P.walls(SEIN, -3.3, -6.2, 3.3, 0, -1, 22); P.cyl(TORN, 0, 22, -3.1, 4.7, 3.4, 1.6, 4, PI / 4); P.cyl(TORN, 0, 23.6, -3.1, 2.9, 2.6, 2.6, 8, PI / 8); P.cyl(TORN, 0, 26.2, -3.1, 3, .12, 12, 8, PI / 8); P.box(KULD, -.07, 38, -3.17, .07, 40, -3.03); P.box(KULD, -.55, 39.1, -3.15, .55, 39.3, -3.05);
    // nave and choir
    P.walls(SEIN, -9.8, -22.8, 7.6, -6.2, -1, 9); P.gz(KATUS, SEIN, -9.8, -22.8, 7.6, -6.2, 9, 17.5);
    P.walls(SEIN, -7, -33.5, 5.4, -22.8, -1, 7.6); P.gz(KATUS, SEIN, -7, -33.5, 5.4, -22.8, 7.6, 13.4);
    if (!lahe) return;
    for (const [a, x, z] of [[0, 0, 0], [H2, 3.3, -3.1], [-H2, -3.3, -3.1]]) { P.win(x, 17, z, a, 1.3, 3, 1, PAE, 0x2a2a2c); P.face(0xf4f0e4, x, 13.5, z, a, 1.3, 1.3, .06); P.face(UKS, x, 14.12, z, a, .1, .55, .09); }
    for (const y of [9, 15.6, 21.6]) P.box(PAE, -3.45, y, -6.35, 3.45, y + .22, .15);
    P.face(PAE, 0, 0, 0, 0, 3.2, 4, .04, 1); P.face(UKS, 0, 0, 0, 0, 2.2, 3.4, .08, 1); P.face(0x2a1a10, 0, 0, 0, 0, .06, 3.3, .11); P.win(0, 6, 0, 0, 1.1, 2.6, 1, PAE);
    for (const z of [-9.6, -14.5, -19.4]) { P.win(-9.8, 2.6, z, -H2, 1.5, 4.6, 1, PAE); P.win(7.6, 2.6, z, H2, 1.5, 4.6, 1, PAE); }
    for (const z of [-26, -30]) { P.win(-7, 2.4, z, -H2, 1.1, 3.6, 1, PAE); P.win(5.4, 2.4, z, H2, 1.1, 3.6, 1, PAE); }
    P.win(-.8, 2.5, -33.5, PI, 1.8, 4.4, 1, PAE);
    // buttresses
    const tugi = (x0, z0, x1, z1, h) => { P.box(PAE, x0, -1, z0, x1, h, z1); };
    for (const z of [-7, -12, -17, -22]) { tugi(-10.5, z - .4, -9.8, z + .4, 6.5); tugi(7.6, z - .4, 8.3, z + .4, 6.5); }
    for (const x of [-7, 4.7]) tugi(x, -34.3, x + .7, -33.5, 5.5);
    for (const x of [-3.6, 2.9]) tugi(x, 0, x + .7, .8, 7);
  };
  Koht({
    id: 'joelahtme_kirik', nimi: 'Jõelähtme kirik', x: 21756.6, z: -2314.2, a: -1.152, r: 48, kaugus: 700, etak: [572636], takso: [21738, -2303, 1.9],
    valis(K) {
      const P = Pen(K), G = () => K.G, maa = maaK(K); kere(P, 1);
      // churchyard wall beside the path
      for (const s of [-1, 1]) for (let i = 0; i < 5; i++) { const x = s * (4 + i * 2.6), y = maa(x, 9); P.box(PAE, x - 1.3, y - .4, 8.7, x + 1.3, y + .9 + (i % 2) * .08, 9.3); K.takista(x - 1.3, y - .5, 8.7, x + 1.3, y + 1, 9.3); }
      P.up(0x9a9486, -1.2, .1, 1.2, 9.5, .03); P.end();
      K.takista(-3.3, -2, -6.2, 3.3, 20, 0); K.takista(-9.8, -2, -22.8, 7.6, 9, -6.2); K.takista(-7, -2, -33.5, 5.4, 7.6, -22.8);
      for (const x of [-3.6, 2.9]) K.takista(x, -1, 0, x + .7, 6, .8);
      K.pind(-1.5, -.2, 1.5, 1.2, .02);
      K.uks(0, .2, 0, { to: 'kirik', label: 'Astu kirikusse', w: 2.2 });
      const vaht = K.inimene({ x: 4.4, z: 3.5, y: maa(4.4, 3.5), a: -.6, nimi: 'kirikuvaht Mati', pose: 'seisab', jutt: ['maantee mürab, kirik ei', 'torn põles 1910. uus peab', 'astu sisse, uks lahti', 'kell on vanem kui opel'], look: { top: 0x3c3a30, hair: 0xbababa, age: 63 } });
      K.tegu({ id: 'torn', x: -4.5, z: 4.5, y: maa(-4.5, 4.5), r: 1.6, label: 'Vaata torni', fn: () => { K.G.say(K.G.P, K.pick(['kael jääb kangeks', 'kõrge nagu pühapäev', 'seda näeb maanteelt ka']), 2.4); if (!K.o.torn) { K.o.torn = 1; K.G.add(30, 'vaatasid torni'); } } });
    },
    kauge(K) { const P = Pen(K); kere(P, 0); P.end(); },
    sees: {
      kirik: { h: 10, valgus: { taevas: 0xfff4e2, maa: 0x8a7c68 }, tee(K) {
        const P = Pen(K), G = () => K.G, o = K.o, VA = K.mat(0xeeeade, { emissive: 0x2a2822 }), heli = n => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8), hiljem = (s, f) => K.G?.hiljem?.(s, f);
        const X0 = -8.6, X1 = 6.4, Z1 = -.6, Z0 = -32, H = 7;
        K.pind(X0, Z0, X1, Z1, 0);
        K.takista(X0 - .5, 0, Z0 - .5, X0, H, Z1); K.takista(X1, 0, Z0 - .5, X1 + .5, H, Z1); K.takista(X0, 0, Z0 - .5, X1, H, Z0); K.takista(X0, 0, Z1, X1, H, Z1 + .5);
        P.up(0x9a8f7c, X0, Z0, X1, Z1, 0); P.up(0x8a2e2a, -1.9, Z0 + 3, -.3, Z1, .012);
        P.inner(VA, X0, Z0, X1, Z1, 0, H);
        // pointed vault of three bays
        const V = [[X0, H], [-5.6, H + 2], [-1.1, H + 3], [3.4, H + 2], [X1, H]];
        for (let i = 0; i < 4; i++) { const [ax, ay] = V[i], [bx, by] = V[i + 1]; P.quad(VA, [ax, ay, Z0], [bx, by, Z0], [bx, by, Z1], [ax, ay, Z1]); P.tri(VA, [-1.1, H, Z0], [bx, by, Z0], [ax, ay, Z0]); P.tri(VA, [-1.1, H, Z1], [ax, ay, Z1], [bx, by, Z1]); for (const z of [-8, -16, -23]) P.quad(PAE, [ax, ay - .18, z - .25], [bx, by - .18, z - .25], [bx, by - .18, z + .25], [ax, ay - .18, z + .25]); }
        // the choir arch and its pillars
        for (const [x0, x1] of [[X0, -6], [3.8, X1]]) { P.box(VA, x0, 0, -23.4, x1, H, -22.6); K.takista(x0, 0, -23.4, x1, H, -22.6); }
        // stained windows
        for (const z of [-5, -11, -19.5, -27]) for (const [x, a] of [[X0, H2], [X1, -H2]]) { P.face(PAE, x, 1.8, z, a, 1.8, 4.4, .02, 1); [0x3a6ea8, 0xc8963a, 0x8a3c3c].forEach((c, i) => P.face(c, x, 2 + i * 1.15, z, a, 1.4, i == 2 ? 1.7 : 1.1, .05, i == 2)); }
        P.face(UKS, -1.1, 0, Z1, PI, 2.4, 3.2, .03, 1); K.uks(-1.1, Z1 - .2, PI, { to: null, label: 'Mine välja', w: 2.2 });
        const pingid = []; for (let i = 0; i < 9; i++) for (const x of [-5, 2.8]) pingid.push([x, -6 - i * 1.7, PI]); K.kobar('kirikupink', pingid, { w: 4, col: 0x8a623c });
        for (const [x, z] of [[-3.6, -6], [4, -11.1], [-4.4, -16.2]]) K.iste(x, z, PI, { h: .45 });
        // altar: table, baroque wall with columns and a painted cross
        P.box(0xf4f1e8, -2.6, 0, -30.2, .4, 1.1, -29.2); P.box(KULD, -2.65, 1.1, -30.25, .45, 1.16, -29.15); K.takista(-2.7, 0, -30.3, .5, 1.3, -29.1);
        P.box(0x3e2a22, -3.4, 0, Z0 + .02, 1.2, 5.4, Z0 + .4); P.face(0x2e3a5c, -1.1, 1.8, Z0 + .4, 0, 2.2, 3.2, .03, 1); P.face(PUU, -1.1, 2, Z0 + .4, 0, .2, 2.4, .06); P.face(PUU, -1.1, 3.6, Z0 + .4, 0, 1.2, .18, .08); P.face(0xe2c0a0, -1.1, 2.9, Z0 + .4, 0, .28, 1, .1);
        for (const x of [-3, -2.45, .25, .8]) { P.cyl(KULD, x, 1.3, Z0 + .7, .16, .14, 3.6, 8); P.cyl(KULD, x, 4.9, Z0 + .7, .2, .32, .35, 8); }
        P.box(KULD, -3.6, 5.3, Z0 + .02, 1.4, 5.65, Z0 + .9); P.tri(KULD, [-2.6, 5.65, Z0 + .5], [.4, 5.65, Z0 + .5], [-1.1, 6.9, Z0 + .5]);
        for (const x of [-2.1, -.1]) { P.cyl(KULD, x, 1.16, -29.6, .09, .04, .4, 6); P.cyl(0xffe6a0, x, 1.56, -29.6, .045, 0, .16, 5); }
        // pulpit with a sounding board on the left pillar
        { const x = 2.9, z = -21.4; P.cyl(PUU, x, 0, z, .25, .2, 1.6, 8); P.cyl(0x5a3a24, x, 1.6, z, .95, .95, 1.1, 8, PI / 8); for (let i = 0; i < 8; i++) { const q = i / 8 * PI * 2; P.cyl(KULD, x + Math.sin(q) * .93, 1.65, z + Math.cos(q) * .93, .07, .07, 1, 5); } P.cyl(KULD, x, 2.7, z, 1.05, 1.05, .1, 8, PI / 8); P.cyl(0x5a3a24, x, 4.3, z, 1.15, 1.15, .2, 8, PI / 8); P.cyl(KULD, x, 4.5, z, .9, .05, .7, 8); K.ring(x, z, 1, 0, 4); }
        // organ on a loft at the west end
        { const y = 3.6; P.box(PUU, X0, y - .25, -3.6, X1, y, Z1); for (const x of [-7, -3.4, 1.2, 5]) { P.cyl(PUU, x, 0, -3.5, .14, .14, y - .25, 6); K.ring(x, -3.5, .18, 0, 3); }
          P.box(0xf0ead8, X0, y, -3.65, X1, y + .9, -3.55); P.box(0x5a3a24, -4, y, -1.6, 1.8, y + 1.2, Z1); for (let i = 0; i < 17; i++) { const q = i / 16 - .5, h = 2.4 - Math.abs(Math.sin(q * 9)) * .9; P.cyl(0xc8ced4, -1.1 + q * 5.4, y + 1.2, -1.2, .12, .12, h, 6); } P.box(KULD, -4.1, y + 3.7, -1.5, 1.9, y + 3.95, Z1); }
        // the bell of 1596 on a beam
        P.box(PUU, 4.6, 4.2, -4.9, 6.4, 4.4, -4.6); P.cyl(0x9a6a2a, 5.3, 3.3, -4.75, .55, .3, .65, 10); P.cyl(0x9a6a2a, 5.3, 3.95, -4.75, .3, .1, .25, 10);
        for (const z of [-10, -18]) { P.cyl(0x8a6a2a, -1.1, 6.4, z, .03, .03, 3.6, 4); P.cyl(KULD, -1.1, 5.9, z, .1, .35, .5, 8); for (let i = 0; i < 8; i++) { const q = i / 8 * PI * 2, x = -1.1 + Math.sin(q) * .95, zz = z + Math.cos(q) * .95; P.cyl(KULD, x, 6.2, zz, .03, .1, .1, 6); P.cyl(0xfff0c0, x, 6.3, zz, .045, .01, .3, 5); } }
        P.end(); K.valgus(-1.1, 6, -15, 0xfff0d4, 12, 24); K.valgus(-1.1, 5, -28, 0xffe2b0, 8, 14);
        const koos = new T.Group(); koos.add(K.mesh(new T.CylinderGeometry(.03, .03, 2.2, 5), K.mat(0xc8b184), 0, 2.2, 0)); koos.add(K.mesh(new T.CylinderGeometry(.07, .07, .4, 8), K.mat(0x9a3a30), 0, 1.15, 0)); koos.position.set(5.3, 0, -4.75); K.g.add(koos); K.lahti(koos);
        let kiik = 0; K.tick((dt, t) => { kiik = Math.max(0, kiik - dt); koos.position.y = kiik ? Math.abs(Math.sin(t * 3)) * -.35 : 0; });
        const opet = K.inimene({ x: 1.4, z: -27.6, a: -.3, nimi: 'õpetaja Liina', pose: 'seisab', jutt: ['kantsel 1639, ära toetu', 'altar on barokk, mina mitte', 'sõbrad võta järgmine kord kaasa', 'pühapäeval kell üksteist'], look: { top: 0x151518, hair: 0x8a6a48, age: 46, female: 1 } });
        K.inimene({ x: 3.4, z: -9.4, a: PI, nimi: 'memm Aino', pose: 'istub', jutt: ['pink on külm, südames soe', 'torni kukk vaatas mind', 'istu, keegi ei aja ära'], look: { top: 0x4a4a62, hair: 0xe4e4e4, age: 80, female: 1, glasses: 1 } });
        K.tegu({ id: 'kell', x: 4.6, z: -4.9, r: 1.4, label: 'Tõmba kellaköit', fn: () => { kiik = 3; for (let i = 0; i < 3; i++) hiljem(i * 1.1, () => heli('kell')); G().toast('BOMM... BOMM...'); if (!o.kell) { o.kell = 1; G().add(120, 'helistasid vana kella'); } } });
        K.tegu({ id: 'kuunal', x: -4.6, z: -26, r: 1.4, label: 'Süüta küünal', fn: () => { heli('sammud'); G().say(G().P, K.pick(['poiste eest', 'et opel kestaks', 'et pea ei valutaks']), 2.4); if (!o.kuunal) { o.kuunal = 1; leek.visible = true; G().add(50, 'süütasid küünla'); } } });
        for (const x of [-4.9, -4.3]) { P.box(0x2c2c30, x - .03, 0, -27, x + .03, 1, -26.9); } P.box(0x2c2c30, -5.1, 1, -27.2, -4.1, 1.05, -26.7); P.cyl(0xf4eede, -4.6, 1.05, -26.95, .04, .04, .22, 6); P.end(); K.takista(-5.1, 0, -27.2, -4.1, 1.2, -26.7);
        const leek = K.mesh(new T.ConeGeometry(.035, .12, 5), new T.MeshBasicMaterial({ color: 0xffd060 }), -4.6, 1.34, -26.95); leek.visible = !!o.kuunal; K.lahti(leek);
        K.tegu({ id: 'onn', x: -1.1, z: -28.2, r: 1.5, label: 'Küsi õnnistust', fn: () => { G().say(opet, K.pick(['sõida vaikselt ja tervelt', 'olgu su tee sirge', 'ja hoia oma sõpru']), 2.8); if (!o.onn) { o.onn = 1; G().add(60, 'said õnnistuse'); } } });
      } }
    }, tapp: []
  });
}
