// Muuga harbour seen from outside: the closed gate with its barrier, a fence, stacked containers and two big cranes behind it, and a lookout stand with binoculars. Nobody gets in. Frame: the middle of the gate, +z towards the street, -z the harbour.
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
  const AED = 0x70787e, BETOON = 0xa8a49c, KRAANA = 0xc8432e, KOLL = 0xe0b838;
  const KONT = [0xa83a2a, 0x2a5a8a, 0x3a7a4a, 0xd8a030, 0x8a8a90, 0x6a3a6a];
  // a ship-to-shore gantry crane: four legs, a long boom, a cabin
  const kraana = (P, x, z, y, h = 32) => {
    for (const a of [-6, 6]) for (const b of [-4.5, 4.5]) P.box(KRAANA, x + a - .6, y - 1, z + b - .6, x + a + .6, y + h, z + b + .6);
    for (const b of [-4.5, 4.5]) { P.box(KRAANA, x - 6, y + 12, z + b - .4, x + 6, y + 13, z + b + .4); P.box(KRAANA, x - 6, y + h - 1, z + b - .5, x + 6, y + h, z + b + .5); }
    P.box(KRAANA, x - 1.2, y + h, z - 26, x + 1.2, y + h + 2, z + 14); P.box(0xe8e4da, x - 3, y + h + 2, z + 4, x + 3, y + h + 5, z + 11); P.box(KRAANA, x - .4, y + h + 2, z - 3, x + .4, y + h + 13, z - 2.2); P.quad(0x3a3a3e, [x - .1, y + h + 13, z - 2.6], [x + .1, y + h + 13, z - 2.6], [x + .1, y + h + 2, z - 25], [x - .1, y + h + 2, z - 25]); P.box(0x2a3440, x - 1.4, y + h - 2.5, z - 14, x + 1.4, y + h, z - 11);
  };
  Koht({
    id: 'muuga_sadam', nimi: 'Muuga sadam', x: 12760, z: -6430, a: .75, r: 45, kaugus: 900, takso: [12792, -6398, 0],
    valis(K) {
      const P = Pen(K), maa = maaK(K), G = () => K.G, o = K.o;
      // the fence closes a yard: nothing inside can be reached
      const aed = (x0, z0, x1, z1) => { const L = Math.hypot(x1 - x0, z1 - z0), n = Math.ceil(L / 3); for (let i = 0; i < n; i++) { const t = i / n, u = (i + 1) / n, ax = x0 + (x1 - x0) * t, az = z0 + (z1 - z0) * t, bx = x0 + (x1 - x0) * u, bz = z0 + (z1 - z0) * u, ya = maa(ax, az), yb = maa(bx, bz); P.box(AED, ax - .06, ya - .3, az - .06, ax + .06, ya + 2.5, az + .06); for (const h of [.3, 1.2, 2.2]) { P.quad(AED, [ax, ya + h, az], [bx, yb + h, bz], [bx, yb + h + .07, bz], [ax, ya + h + .07, az]); P.quad(AED, [bx, yb + h, bz], [ax, ya + h, az], [ax, ya + h + .07, az], [bx, yb + h + .07, bz]); } for (let k = 0; k < 6; k++) { const q = (k + .5) / 6, x = ax + (bx - ax) * q, z = az + (bz - az) * q, y = ya + (yb - ya) * q; P.box(AED, x - .015, y + .1, z - .015, x + .015, y + 2.3, z + .015); } K.takista(Math.min(ax, bx) - .1, Math.min(ya, yb) - .5, Math.min(az, bz) - .1, Math.max(ax, bx) + .1, Math.max(ya, yb) + 3, Math.max(az, bz) + .1); } };
      aed(-27, 0, -5, 0); aed(5, 0, 27, 0); aed(-27, 0, -27, -30); aed(27, -30, 27, 0); aed(27, -30, -27, -30);
      // the gate: posts, a closed barrier, a guard's booth that is empty
      const y = maa(0, 0);
      for (const x of [-5, 5]) { P.box(BETOON, x - .35, y - .5, -.35, x + .35, y + 2.9, .35); K.takista(x - .35, y - .5, -.35, x + .35, y + 3, .35); }
      for (let i = 0; i < 16; i++) { const x0 = -4.65 + i * .58; P.box(i % 2 ? 0xf0ece0 : 0xc8342a, x0, y + 1, -.08, x0 + .58, y + 1.14, .08); }
      for (let x = -4.4; x < 4.5; x += .55) P.box(AED, x, y + .1, -.4, x + .06, y + 2.2, -.34); P.box(AED, -4.65, y + 2.2, -.42, 4.65, y + 2.3, -.32); K.takista(-4.65, y - .5, -.45, 4.65, y + 3, .1);
      P.box(0xd8d4c8, 1.5, y - .3, -5, 4.5, y + 2.6, -2.5); P.box(0x3a4a5a, 1.45, y + 1, -4.7, 4.55, y + 2.1, -2.45); P.box(0x55585c, 1.3, y + 2.6, -5.2, 4.7, y + 2.8, -2.3);
      // containers in stacks
      let s = 9; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
      for (let i = 0; i < 7; i++) for (let j = 0; j < 2; j++) { const x = -23 + i * 7, z = -12 - j * 9, n = 1 + (r() * 3 | 0), yy = maa(x, z) - .2; if (i == 3 && !j) continue; for (let k = 0; k < n; k++) { const c = KONT[r() * 6 | 0]; P.box(c, x - 3, yy + k * 2.6, z - 1.2, x + 3, yy + k * 2.6 + 2.5, z + 1.2); for (let q = -2.6; q < 3; q += .9) P.box(0x33363a, x + q, yy + k * 2.6 + .2, z + 1.2, x + q + .08, yy + k * 2.6 + 2.3, z + 1.23); } }
      kraana(P, -38, -75, maa(-38, -75)); kraana(P, 14, -85, maa(14, -85), 36);
      // lookout stand outside the fence, east of the gate
      const by = maa(12, 5);
      P.box(0x8a6a48, 9, by - .4, 2, 15, by + .5, 6); P.box(0x8a6a48, 9.6, by - .4, 6, 11.4, by + .25, 6.7);
      for (const [x0, z0, x1, z1] of [[9, 2, 15, 2.1], [14.9, 2, 15, 6]]) { P.box(0x4a5054, x0, by + 1.4, z0, x1, by + 1.5, z1); K.takista(x0, by, z0, x1, by + 1.5, z1); } for (const [x, z] of [[9.05, 2.05], [12, 2.05], [14.95, 2.05], [14.95, 6]]) P.box(0x4a5054, x - .05, by + .5, z - .05, x + .05, by + 1.45, z + .05);
      P.cyl(0x4a5054, 12, by + .5, 2.7, .09, .07, 1.1, 8); P.box(0x2a7a8a, 11.7, by + 1.6, 2.45, 12.3, by + 1.9, 2.95); K.ring(12, 2.7, .25, by, by + 2);
      K.pind(9, 2, 15, 6, by + .5); K.pind(9.6, 6, 11.4, 6.7, by + .25);
      P.end();
      const si = K.silt('MUUGA SADAM\nsisse ei saa', 2.8, 1.1, { bg: '#22405a' }); si.position.set(-8, maa(-8, .2) + 1.7, .12);
      const si2 = K.silt('VAATEKOHT', 1.6, .4, { bg: '#f0e8d0', fg: '#2a2a2a' }); si2.position.set(14, by + 1.15, 6.06);
      const teg = (id, x, z, yy, label, fn) => K.tegu({ id, x, z, y: yy, r: 1.5, label, fn });
      teg('binokkel', 12, 3.6, by + .5, 'Vaata binokliga', () => { G().say(G().P, K.pick(['konteiner. ja veel konteiner', 'kraana tõstab midagi punast', 'seal on banaane. ma tunnen', 'laev on suurem kui meie küla']), 2.6); if (!o.binokkel) { o.binokkel = 1; G().add(60, 'vaatasid sadamat kaugelt'); } });
      teg('varav', 0, 1.3, y, 'Koputa väravale', () => { G().fx?.('clank'); G().say(G().P, K.pick(['keegi ei vasta. loogiline', 'tõkkepuu ei taha rääkida', 'luba pole, tuju on']), 2.4); });
      K.tegu({ id: 'tuut', x: -12, z: 1.6, y: maa(-12, 1.6), r: 1.5, label: 'Kuula laevapasunat', fn: () => { G().fx?.('horn'); G().say(G().P, 'TUUUUT', 1.8); } });
      K.inimene({ x: 8, z: 5, y: maa(8, 5), a: -.3, nimi: 'autojuht Valeri', pose: 'seisab', jutt: ['ootan koormat kolmandat tundi', 'sisse saab paberiga. sul pole', 'kraana on üle kolmekümne meetri', 'konteineris võib olla ükskõik mis. sokid'], look: { top: 0xd88a20, hair: 0x6a5a4a, age: 48 } });
    },
    kauge(K) { const P = Pen(K); kraana(P, -38, -75, 0); kraana(P, 14, -85, 0, 36); P.end(); }, tapp: []
  });
}
