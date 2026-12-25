// Sillamäe: the grand Stalin-era stairs with white balustrades and urns going down to the sea boulevard (Mere puiestee) with its lamps, flower beds and the round gazebo by the sea, like a film set. Frame: the middle of the stairs, +z downhill towards the sea, +x west.
{
  const T = THREE, PI = Math.PI, OX = 171683.7, OZ = -2294.2, A = 2.773, CA = Math.cos(A), SA = Math.sin(A);
  const VA = 0xeee6d2, KI = 0xb9ae98, AS = 0xa8a296, KU = 0xe2b450, RO = 0x6a8a48;
  const L = (X, Z) => [(X - OX) * CA - (Z - OZ) * SA, (X - OX) * SA + (Z - OZ) * CA];
  const Z0 = -20, Z1 = 20, W = 6.4, LAVAD = [[-8, -4], [8, 12]];
  const Pliiats = K => {
    const B = new Map();
    const kolm = (m, a, b, c) => { const M = typeof m == 'number' ? K.mat(m) : m; let q = B.get(M); if (!q) B.set(M, q = []); q.push(...a, ...b, ...c); };
    const nel = (m, a, b, c, d) => { kolm(m, a, b, c); kolm(m, a, c, d); };
    const toru = (m, x, y, z, r0, r1, h, n = 8) => { for (let i = 0; i < n; i++) { const a = i / n * PI * 2, b = (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } };
    const kast = (m, x0, y0, z0, x1, y1, z1, y2 = y0, y3 = y1) => { const a = [x0, y0, z0], b = [x1, y0, z0], c = [x1, y2, z1], d = [x0, y2, z1], e = [x0, y1, z0], f = [x1, y1, z0], g = [x1, y3, z1], h = [x0, y3, z1]; nel(m, d, c, g, h); nel(m, b, a, e, f); nel(m, c, b, f, g); nel(m, a, d, h, e); nel(m, h, g, f, e); };
    return { kolm, nel, toru, kast, lopp() { for (const [m, p] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); K.mesh(g, m); } } };
  };
  const vaas = (P, x, y, z) => { P.kast(VA, x - .45, y, z - .45, x + .45, y + .9, z + .45); P.toru(VA, x, y + .9, z, .18, .16, .25); P.toru(VA, x, y + 1.15, z, .2, .55, .45, 10); P.toru(VA, x, y + 1.6, z, .55, .4, .14, 10); P.toru(RO, x, y + 1.74, z, .42, 0, .4, 8); P.toru(0xc8423a, x, y + 1.9, z, .2, 0, .34, 6); };
  const latern = (P, x, y, z, h = 4.2) => { P.toru(VA, x, y, z, .28, .2, .5); P.toru(0x34403c, x, y + .5, z, .09, .06, h - .5, 6); for (const [dx, dy] of [[-.45, 0], [.45, 0], [0, .35]]) { P.kast(0x34403c, x + Math.min(0, dx), y + h - .08, z - .03, x + Math.max(0, dx), y + h - .02, z + .03); P.toru(0xfff0c0, x + dx, y + h + dy - .02, z, .08, .2, .18, 8); P.toru(0xfff0c0, x + dx, y + h + dy + .16, z, .2, 0, .16, 8); } };
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .6), hiljem = (K, s, f) => K.G?.hiljem?.(s, f);

  Koht({
    id: 'sillamae_trepid', nimi: 'Sillamäe trepid', x: OX, z: OZ, a: A, r: 60, kaugus: 700, takso: [171690, -2325, 0],
    valis(K) {
      K.tick(() => { const f = World.kohtS.get('sillamae_trepid')?.f; if (f?.pinnad) f.pinnad = null; });
      const P = Pliiats(K), gy = (x, z) => World.ground(...K.linna(x, z)) - K.g.position.y, o = () => K.o, G = () => K.G;
      const N = Math.round((Z1 - Z0) * 2), Y = [];
      for (let i = 0; i <= N; i++) { const z = Z0 + i * .5; Y.push(Math.max(...[-W, -3, 0, 3, W].map(x => gy(x, z))) + .14); }
      for (let i = N - 1; i >= 0; i--) Y[i] = Math.max(Y[i], Y[i + 1]);
      for (const [a, b] of LAVAD) { const i0 = (a - Z0) * 2, i1 = (b - Z0) * 2, h = Y[i0]; for (let i = i0; i <= i1; i++) Y[i] = h; for (let i = i0 - 1; i >= 0; i--) Y[i] = Math.max(Y[i], h); }
      const yv = z => { const q = Math.min(N - 1e-3, Math.max(0, (z - Z0) * 2)), i = Math.floor(q); return Y[i] + (Y[i + 1] - Y[i]) * (q - i); };
      const aste = z => Math.ceil(yv(z) / .16 - .01) * .16;
      for (let i = 0; i < N; i++) { const z = Z0 + i * .5, y = aste(z + .25), lo = Math.min(gy(-W, z), gy(W, z)) - .5; P.kast(i % 2 ? 0xcfc6b0 : 0xc4baa2, -W, lo, z, W, y, z + .5); }
      K.pind(-W, Z0 - .6, W, Z1 + .4, (x, z) => aste(z));
      for (const s of [-1, 1]) {
        const x0 = s < 0 ? -W - .55 : W, x1 = x0 + .55, xm = (x0 + x1) / 2;
        for (let i = 0; i < N; i += 4) {
          const z = Z0 + i * .5, a = yv(z), b = yv(z + 2), lo = Math.min(gy(xm, z), gy(xm, z + 2)) - .8;
          P.kast(KI, x0, lo, z, x1, a + .25, z + 2, lo, b + .25); P.kast(VA, x0 - .06, a + 1.05, z, x1 + .06, a + 1.22, z + 2, b + 1.05, b + 1.22);
          P.kast(VA, x0 + .05, a + .25, z, x1 - .05, a + 1.05, z + .3);
          for (let k = 0; k < 4; k++) { const Zk = z + .55 + k * .4, y = yv(Zk); P.toru(VA, xm, y + .22, Zk, .07, .15, .3, 6); P.toru(VA, xm, y + .52, Zk, .15, .06, .55, 6); }
          K.takista(x0, lo, z, x1, Math.max(a, b) + 1.3, z + 2);
        }
        for (const z of [Z0, -6, 10, Z1]) vaas(P, s * (W + .95), Math.min(yv(z), gy(s * (W + .95), z) + 1.2) - .15, z), K.ring(s * (W + .95), z, .5, gy(s * (W + .95), z) - 1, yv(z) + 2);
        const px = s * (W + 1.6), pz = Z0 - 2, py = gy(px, pz); P.kast(VA, px - .8, py - .5, pz - .8, px + .8, py + 1.2, pz + .8); P.kast(VA, px - .5, py + 1.2, pz - .5, px + .5, py + 4.8, pz + .5); P.kast(VA, px - .7, py + 4.8, pz - .7, px + .7, py + 5.15, pz + .7); latern(P, px, py + 5.15, pz, 1.4); K.takista(px - .8, py - 1, pz - .8, px + .8, py + 6, pz + .8);
        for (let k = 0; k < 7; k++) {
          const q = k => { const a = k / 7 * PI / 2; return [s * (W + .3 + 4 * (1 - Math.cos(a))), Z1 + 4 * Math.sin(a)]; }, a = q(k), b = q(k + 1), y = gy(a[0], a[1]), y2 = gy(b[0], b[1]), seg = (m, h0, h1, w) => { const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz), nx = -dz / l * w, nz = dx / l * w, c = [[a[0] + nx, a[1] + nz, y], [b[0] + nx, b[1] + nz, y2], [b[0] - nx, b[1] - nz, y2], [a[0] - nx, a[1] - nz, y]], v = (i, h) => [c[i][0], c[i][2] + h, c[i][1]]; for (const [i, j] of [[0, 1], [1, 2], [2, 3], [3, 0]]) P.nel(m, v(j, h0), v(i, h0), v(i, h1), v(j, h1)), P.nel(m, v(i, h0), v(j, h0), v(j, h1), v(i, h1)); P.nel(m, v(0, h1), v(1, h1), v(2, h1), v(3, h1)); P.nel(m, v(3, h1), v(2, h1), v(1, h1), v(0, h1)); };
          seg(KI, -.6, .8, .28); seg(VA, .8, 1.02, .36);
          K.kastR((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.atan2(-(b[1] - a[1]), b[0] - a[0]), Math.hypot(b[0] - a[0], b[1] - a[1]) / 2, .3, Math.min(y, y2) - 1, Math.max(y, y2) + 1.1, null);
        }
        vaas(P, s * (W + 5.3), gy(s * (W + 5.3), Z1 + 3.4) - .1, Z1 + 3.4); K.ring(s * (W + 5.3), Z1 + 3.4, .5);
      }
      for (let i = 0; i < 12; i++) {
        const z = 46 + i * 17, x = 6.5, y = gy(x, z);
        for (let k = 0; k < 3; k++) { const Z = z + k * 2.2, h = gy(x, Z); P.kast(VA, x - 1.6, h - .4, Z, x + 1.6, h + .18, Z + 2); P.kast(RO, x - 1.4, h + .18, Z + .2, x + 1.4, h + .28, Z + 1.8); for (let j = 0; j < 8; j++) P.toru([0xc8423a, 0xe8b83a, 0xd86aa0][(i + k) % 3], x - 1.2 + (j % 4) * .8, h + .28, Z + .6 + (j >> 2) * .8, .18, 0, .22, 5); }
        latern(P, x, gy(x, z + 10), z + 10); K.ring(x, z + 10, .28);
        if (i % 2 == 0) { latern(P, -4, gy(-4, z), z); K.ring(-4, z, .28); latern(P, 17, gy(17, z), z); K.ring(17, z, .28); vaas(P, 6.5, y - .1, z + 13); K.ring(6.5, z + 13, .5); }
        if (i % 3 == 1) K.asi('pink', 9.6, z + 8, PI / 2, { y: gy(9.6, z + 8) });
      }
      {
        const [gx, gz] = L(171812, -2612), y = Math.max(gy(gx, gz), gy(gx - 3, gz), gy(gx + 3, gz), gy(gx, gz - 3), gy(gx, gz + 3)) + .1;
        P.toru(KI, gx, y - 2, gz, 4, 4, 2, 16); K.pind(gx - 2.8, gz - 2.8, gx + 2.8, gz + 2.8, y);
        for (let i = 0; i < 8; i++) { const a = (i + .5) / 8 * PI * 2, x = gx + Math.sin(a) * 3.2, z = gz + Math.cos(a) * 3.2; P.toru(VA, x, y, z, .32, .32, .3); P.toru(VA, x, y + .3, z, .22, .18, 3.1); P.toru(VA, x, y + 3.4, z, .3, .3, .2); K.ring(x, z, .3, y - 1, y + 4); }
        P.toru(VA, gx, y + 3.6, gz, 3.7, 3.7, .5, 16); P.toru(0x7a9a88, gx, y + 4.1, gz, 3.4, 2.4, 1.1, 16); P.toru(0x7a9a88, gx, y + 5.2, gz, 2.4, 0, .9, 16); P.toru(KU, gx, y + 6, gz, .18, 0, .8, 6);
        for (let i = 0; i < 16; i++) { const a = i / 16 * PI * 2, b = (i + 1) / 16 * PI * 2, p = (t, r, h) => [gx + Math.sin(t) * r, y + 3.6 + h, gz + Math.cos(t) * r]; P.nel(VA, p(b, 3.6, 0), p(a, 3.6, 0), p(a, 2.6, 0), p(b, 2.6, 0)); }
        const memm = K.inimene({ x: gx + 1.6, z: gz - .8, y, a: -1, nimi: 'memm Galina', pose: 'seisab', jutt: ['meri on täna vaikne', 'noorena tantsisime siin', 'trepp on põlvedele karm', 'vaata, kajakas sööb saia'], look: { top: 0x6a3a5a, hair: 0xd8d8d8, age: 76, female: 1 } });
        K.tegu({ id: 'meri', x: gx, z: gz, y, r: 2.4, label: 'Vaata merd', fn: () => { const g = G(); g.say(g.P, K.pick(['vesi igal pool', 'Soome ei paista', 'kell võiks seisma jääda']), 2.4); if (!o().meri) { o().meri = 1; g.add(90, 'jalutasid mereni'); hiljem(K, 2, () => g.say(memm, 'ilus koht, eks', 2.4)); } } });
      }
      const rz = 17, fx = -8, ry = gy(-12.6, rz + .4);
      for (const s of [-1, 1]) { P.kast(0x5a3a22, fx - 5.9 + s * .3 - .03, ry, rz - .25, fx - 5.9 + s * .3 + .03, ry + .9, rz + .25); }
      P.kast(0xc83a32, fx - 6.25, ry + .5, rz - .28, fx - 5.55, ry + .56, rz + .28); P.kast(0xc83a32, fx - 6.25, ry + .9, rz + .2, fx - 5.55, ry + 1.2, rz + .26); K.takista(fx - 6.3, ry - .5, rz - .3, fx - 5.5, ry + 1.2, rz + .3);
      for (const [dx, dz] of [[-.35, .25], [.35, .25], [0, -.4]]) for (let k = 0; k < 7; k++) { const t = k / 7; P.kast(0x2a2a2e, fx - 3 + dx * (1 - t) - .03, ry + k * .2, rz + dz * (1 - t) - .03, fx - 3 + dx * (1 - t) + .03, ry + (k + 1) * .2, rz + dz * (1 - t) + .03); }
      P.kast(0x2a2a2e, fx - 3.22, ry + 1.4, rz - .3, fx - 2.78, ry + 1.75, rz + .3); P.toru(0x88a8c0, fx - 3, ry + 1.5, rz - .4, .12, .12, .12); for (const q of [-.16, .2]) P.toru(0x18181c, fx - 3, ry + 1.75, rz + q, .17, .17, .06, 10); K.ring(fx - 3, rz, .4);
      const rez = K.inimene({ x: fx - 4.6, z: rz + .4, y: ry, a: PI, nimi: 'režissöör Margus', pose: 'seisab', jutt: ['täiuslik võttepaik, ehitamata', 'filmime viiekümnendaid', 'sa oled natuke liiga tänane', 'mine üles ja tule alla nagu täht'], look: { top: 0x2a2a30, hair: 0x8a7a6a, glasses: 1, age: 47 } });
      const oli = z => { const g = G(), p = g.P.p, [x, Zl] = L(p.x, p.z); return Math.abs(x) < W && Math.abs(Zl - z) < 3; };
      K.tegu({ id: 'vote', x: fx - 4.6, z: rz + .4, y: ry, r: 2.4, label: 'Küsi rolli', fn: () => { const g = G(); o().roll = 1; g.say(rez, 'üles! siis tule aeglaselt alla', 3); } });
      let kaader = 0; K.tick(() => { const g = G(); if (!g?.P || o().roll != 1) return; if (!kaader && oli(Z0 + 2)) { kaader = 1; g.toast('MOOTOR!'); } else if (kaader && oli(Z1 - 1)) { kaader = 0; o().roll = 0; const n = o().votted = (o().votted || 0) + 1; g.toast('LÕIGE!', 'huge'); g.say(rez, K.pick(['suurepärane! veel üks', 'sa komistasid ilusti', 'staar on sündinud']), 3); if (n == 1) g.add(200, 'mängisid filmis trepil'); } });
      const ix = 10, iz = 15, iy = gy(ix, iz);
      P.kast(0xe8e4d8, ix - .8, iy + .35, iz - .45, ix + .8, iy + 1.1, iz + .45); P.kast(0xc83a32, ix - .82, iy + .9, iz - .47, ix + .82, iy + 1.0, iz + .47); for (const s of [-.55, .55]) P.toru(0x2a2a2e, ix + s, iy, iz, .22, .22, .36, 10); P.kast(0x8a8a90, ix - .03, iy + 1.1, iz - .03, ix + .03, iy + 2.3, iz + .03); P.toru(0xc83a32, ix, iy + 2.2, iz, 1.1, 0, .45, 10); K.takista(ix - .85, iy - .5, iz - .5, ix + .85, iy + 1.2, iz + .5);
      const müüja = K.inimene({ x: ix, z: iz + .85, y: iy, a: PI, nimi: 'jäätisemüüja Ira', pose: 'seisab', jutt: ['plombiir, nagu vanasti', 'trepist üles tahab kosutust', 'filmimehed ei maksa kunagi'], look: { top: 0xeeeae0, hair: 0x9a5a2a, age: 38, female: 1 } });
      K.tegu({ id: 'jaatis', x: ix, z: iz - .9, y: iy, r: 1.8, label: 'Osta jäätis €1', fn: () => { const g = G(); if (!g.maksa?.(1)) return g.say(müüja, 'ilma rahata ei saa', 2.4); g.fx?.('gulp'); g.say(g.P, K.pick(['külm ja hea', 'sulab juba käe peale', 'plombiir võidab alati']), 2.4); if (!o().jaatis) { o().jaatis = 1; g.add(40, 'sõid Sillamäe plombiiri'); } } });
      K.tegu({ id: 'ylevaade', x: 0, z: Z0 + .5, y: aste(Z0 + .5), r: 3, taga: 1, label: 'Vaata alla', fn: () => { const g = G(); g.say(g.P, K.pick(['nagu vana film', 'meri otse ees', 'siit kukkuda ei taha']), 2.4); if (!o().vaade) { o().vaade = 1; g.add(50, 'nägid Sillamäe vaadet'); } } });
      P.lopp();
    }, tapp: []
  });
}
