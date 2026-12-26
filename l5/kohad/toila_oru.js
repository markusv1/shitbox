// Toila-Oru park: the pale terraces and balustrades of the president's vanished palace stepping down to the Pühajõgi, the palace floor left in the grass, the Silver Spring grotto and a white footbridge over the river. Frame: the middle of the terraces, +z downhill to the west, +x south.
{
  const T = THREE, PI = Math.PI, OX = 158440, OZ = -4440, A = -1.903, CA = Math.cos(A), SA = Math.sin(A);
  const VA = 0xe6dfcc, KI = 0xb4a88e, KV = 0x8a8478, TK = 0x5a564e, RO = 0x5a7a40, KR = 0xb8a888, VE = 0x5a90a8;
  const X0 = -22, X1 = 30, W = 3;
  const L = (X, Z) => [(X - OX) * CA - (Z - OZ) * SA, (X - OX) * SA + (Z - OZ) * CA];
  const Pliiats = K => {
    const B = new Map();
    const kolm = (m, a, b, c) => { const M = typeof m == 'number' ? K.mat(m) : m; let q = B.get(M); if (!q) B.set(M, q = []); q.push(...a, ...b, ...c); };
    const nel = (m, a, b, c, d) => { kolm(m, a, b, c); kolm(m, a, c, d); };
    const toru = (m, x, y, z, r0, r1, h, n = 8) => { for (let i = 0; i < n; i++) { const a = i / n * PI * 2, b = (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } };
    const kast = (m, x0, y0, z0, x1, y1, z1, y2 = y0, y3 = y1) => { const a = [x0, y0, z0], b = [x1, y0, z0], c = [x1, y2, z1], d = [x0, y2, z1], e = [x0, y1, z0], f = [x1, y1, z0], g = [x1, y3, z1], h = [x0, y3, z1]; nel(m, d, c, g, h); nel(m, b, a, e, f); nel(m, c, b, f, g); nel(m, a, d, h, e); nel(m, h, g, f, e); };
    return { kolm, nel, toru, kast, lopp() { for (const [m, p] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); K.mesh(g, m); } } };
  };
  const vaas = (P, x, y, z) => { P.toru(VA, x, y, z, .2, .16, .25); P.toru(VA, x, y + .25, z, .18, .5, .4, 10); P.toru(VA, x, y + .65, z, .5, .36, .12, 10); P.toru(RO, x, y + .77, z, .36, 0, .35, 7); };
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .6), hiljem = (K, s, f) => K.G?.hiljem?.(s, f);
  const BX = 87, BZ0 = 178, BZ1 = 206;

  Koht({
    id: 'toila_oru', nimi: 'Oru park', x: OX, z: OZ, a: A, r: 80, kaugus: 700, takso: [158458, -4350, 0],
    valis(K) {
      const P = Pliiats(K), gy = (x, z) => World.ground(...K.linna(x, z)) - K.g.position.y, o = () => K.o, G = () => K.G;
      const tipp = (z0, z1) => { let y = -1e9; for (let x = X0; x <= X1; x += 4) for (let z = z0; z <= z1; z += 3) y = Math.max(y, gy(x, z)); return y; };
      const Y1 = tipp(-25, -3) + .12, Y2 = Math.min(Y1 - 1.2, tipp(0, 27) + .12);
      const rinn = (x0, z0, x1, z1, y) => {
        const dx = x1 - x0, dz = z1 - z0, l = Math.hypot(dx, dz), n = Math.round(l / .5), h = .12;
        const b = (m, q0, q1, y0, y1, w) => { const ax = x0 + dx * q0, az = z0 + dz * q0, bx = x0 + dx * q1, bz = z0 + dz * q1, ox = -dz / l * w, oz = dx / l * w; P.kast(m, Math.min(ax, bx) - Math.abs(ox), y0, Math.min(az, bz) - Math.abs(oz), Math.max(ax, bx) + Math.abs(ox), y1, Math.max(az, bz) + Math.abs(oz)); };
        b(VA, 0, 1, y, y + .15, h); b(VA, 0, 1, y + .85, y + 1.02, .16);
        for (let i = 0; i <= n; i++) { const x = x0 + dx * i / n, z = z0 + dz * i / n; if (i % 8 == 0 || i == n) { P.kast(VA, x - .18, y, z - .18, x + .18, y + 1.1, z + .18); if (i % 16 == 0) vaas(P, x, y + 1.1, z); } else { P.toru(VA, x, y + .15, z, .06, .13, .25, 5); P.toru(VA, x, y + .4, z, .13, .05, .45, 5); } }
      };
      const muur = (x0, x1, z, y) => {
        for (let x = x0; x < x1 - .1; x += 4) {
          const e = Math.min(x1, x + 4), lo = Math.min(gy(x, z), gy(e, z)) - .6; P.kast(KI, x, lo, z - .3, e, y, z + .3); P.kast(VA, x, y - .2, z - .4, e, y, z + .42);
          if (y - Math.max(gy(x, z), gy(e, z)) > 2) { const m = (x + e) / 2, b = y - 2.1; P.kast(VA, m - .8, b - .1, z + .28, m + .8, b + 1.45, z + .33); P.kast(TK, m - .62, b, z + .3, m + .62, b + 1.3, z + .36); P.toru(VA, x + .2, lo, z + .35, .25, .25, y - lo - .2, 6); }
          K.takista(x, lo - .5, z - .3, e, y + 1.05, z + .3);
        }
        rinn(x0, z, x1, z, y);
      };
      const deck = (z0, z1, y) => {
        P.nel(KR, [X0, y + .02, z1], [X1, y + .02, z1], [X1, y + .02, z0], [X0, y + .02, z0]);
        for (const s of [-1, 1]) { const x = s < 0 ? X0 : X1; for (let z = z0; z < z1 - .1; z += 4) { const e = Math.min(z1, z + 4), lo = Math.min(gy(x, z), gy(x, e)) - .6; P.kast(KI, x - .3, lo, z, x + .3, y + .02, e); K.takista(x - .3, lo - .5, z, x + .3, y + 1.05, e); } rinn(x, z0, x, z1, y); }
        K.pind(X0, z0, X1, z1, y);
        for (const x of [-16, -9, 9, 16, 23]) { const z = (z0 + z1) / 2; P.kast(VA, x - 2, y, z - 3.5, x + 2, y + .14, z + 3.5); P.kast(RO, x - 1.8, y + .14, z - 3.3, x + 1.8, y + .24, z + 3.3); for (let i = 0; i < 10; i++) P.toru([0xc8423a, 0xe8b83a, 0xe8e0e8][(i + (x > 0)) % 3], x - 1 + (i % 2) * 2, y + .24, z - 2.6 + (i >> 1) * 1.3, .22, 0, .25, 5); }
      };
      const trepp = (z0, z1, ya, yb) => {
        const n = Math.max(3, Math.round((ya - yb) / .2)), y = z => ya - (ya - yb) * Math.min(1, Math.max(0, (z - z0) / (z1 - z0)));
        for (let i = 0; i < n; i++) { const a = z0 + (z1 - z0) * i / n, b = z0 + (z1 - z0) * (i + 1) / n; P.kast(i % 2 ? VA : 0xd8d0bc, -W, Math.min(gy(0, a), gy(0, b), yb) - .6, a, W, Math.max(y(a), gy(0, a) + .05), b); }
        K.pind(-W, z0 - .4, W, z1 + .4, (x, z) => Math.max(y(z), gy(x, z)));
        for (const s of [-1, 1]) { const x = s * (W + .35); for (let i = 0; i < 6; i++) { const a = z0 + (z1 - z0) * i / 6, b = z0 + (z1 - z0) * (i + 1) / 6, lo = Math.min(gy(x, a), gy(x, b), yb) - .8, ha = Math.max(y(a), gy(x, a)), hb = Math.max(y(b), gy(x, b)); P.kast(KI, x - .35, lo, a, x + .35, ha + .2, b, lo, hb + .2); P.kast(VA, x - .42, ha + .75, a, x + .42, ha + .95, b, hb + .75, hb + .95); P.toru(VA, x, y((a + b) / 2) + .2, (a + b) / 2, .14, .1, .6, 6); K.takista(x - .35, lo, a, x + .35, Math.max(ha, hb) + 1, b); } vaas(P, x, Math.max(y(z1), gy(x, z1)) + .2, z1 + .4); K.ring(x, z1 + .4, .5, yb - 3, yb + 2); }
      };
      muur(X0, -W - .7, -1.5, Y1); muur(W + .7, X1, -1.5, Y1); deck(-25, -1.5, Y1);
      muur(X0, -W - .7, 27, Y2); muur(W + .7, X1, 27, Y2); deck(-1.5, 27, Y2);
      { const y = (x, z) => { const g = gy(x, z); return Math.max(g, g + (Y1 - g) * Math.min(1, (z + 29) / 4)); }; K.pind(X0, -29, X1, -25, y); for (let x = X0; x < X1; x += 4) for (let i = 0; i < 4; i++) { const z = -29 + i, e = x + 4, h = y(x + 2, z + 1); P.kast(i % 2 ? VA : KR, x, Math.min(gy(x, z), gy(e, z)) - .5, z, e, h, z + 1); } }
      trepp(-1.5, 3.5, Y1, Y2); trepp(27, 39, Y2, gy(0, 39) + .05);
      { const q = (x0, z0, x1, z1) => { for (let x = x0; x < x1 - .01; x += 4) for (let z = z0; z < z1 - .01; z += 4) { const e = Math.min(x1, x + 4), f = Math.min(z1, z + 4), h = Math.max(gy(x, z), gy(e, f)); P.kast(KV, x, h - .6, z, e, h + .3, f); } };
        q(-18, -48, 24, -47); q(-18, -34, 24, -33); q(-18, -47, -17, -34); q(23, -47, 24, -34); q(2, -47, 3, -34);
        for (let i = 0; i < 8; i++) { const x = -14 + i * 4.6, h = gy(x, -30), k = .5 + (i * 7 % 5) * .45; P.toru(VA, x, h - .1, -30, .55, .55, .4); P.toru(VA, x, h + .3, -30, .38, .35, k, 10); K.ring(x, -30, .55, h - 1, h + 2); }
      }
      { const x = -7, z = -29, y = gy(x, z); P.kast(TK, x - .06, y, z - .06, x + .06, y + 1.2, z + .06); const s = K.silt('ORU LOSS\n1899 - 1941', 1.6, .8, { bg: '#e8e0cc', fg: '#3a3428' }); s.position.set(x, y + 1.6, z + .1); P.kast(TK, x - .85, y + 1.18, z - .05, x + .85, y + 2.02, z + .07); K.ring(x, z, .3, y - 1, y + 2);
        K.tegu({ id: 'silt', x, z: z + 1, y, r: 1.8, label: 'Loe silti', fn: () => { const g = G(); g.say(g.P, K.pick(['siin suvitas president', 'lossist on põrand alles', 'sõda võttis ära']), 2.8); if (!o().silt) { o().silt = 1; g.add(70, 'lugesid lossi loo läbi'); } } });
        const giid = K.inimene({ x: 8, z: -20, y: Y1, a: .3, nimi: 'giid Helve', pose: 'seisab', jutt: ['loss seisis siinsamas, selja taga', 'presidendil oli ilus suvi', 'terrassid jäid, loss läks', 'grott on all vasakul', 'sild on jõe peal, pikk jalutus'], look: { top: 0x3a5a48, hair: 0xb08050, glasses: 1, age: 49, female: 1 } });
        K.tegu({ id: 'loss', x: 0, z: -40, y: gy(0, -40), r: 6, taga: 1, label: 'Kujuta lossi ette', fn: () => { const g = G(); g.say(g.P, K.pick(['ma näen rõdu', 'siin oli ballisaal', 'kuskil oli köök ka']), 2.6); hiljem(K, 2.4, () => g.say(g.P, 'ja mina president', 2.4)); if (!o().kujutlus) { o().kujutlus = 1; g.add(60, 'ehitasid lossi peas üles'); } } });
        K.tegu({ id: 'poos', x: 0, z: -3.2, y: Y1, r: 2.4, label: 'Pea kõne', fn: () => { const g = G(), n = o().kone = (o().kone || 0) + 1; g.cheer?.(g.P); g.say(g.P, K.pick(['KALLID KAASMAALASED', 'MINU OPEL ON VABA', 'ÕLU ODAVAMAKS']), 2.6); hiljem(K, 2.4, () => g.say(giid, K.pick(['aplaus', 'eelmine rääkis paremini']), 2.4)); if (n == 1) g.add(80, 'pidasid terrassil kõne'); } });
      }
      for (const [x, z, y] of [[-6, -21, Y1], [13, -21, Y1], [-6, 23.5, Y2], [6.5, 23.5, Y2]]) K.asi('pink', x, z, 0, { y });
      {
        const cx = 36, cz = 35, y = gy(cx, cz), R = (a, r, h) => [cx + Math.sin(a) * r, y + h, cz + Math.cos(a) * r];
        const kivi = (x, yk, z, r, col) => { P.toru(col, x, yk - r * .5, z, r * .75, r, r * .6, 7); P.toru(col, x, yk + r * .1, z, r, r * .35, r * .7, 7); };
        for (let i = 0; i < 9; i++) { const a = PI * .5 + i * PI / 8, p = R(a, 3.2, 0); kivi(p[0], y + .8, p[2], 1.5 + (i % 3) * .2, i % 2 ? KV : 0x9a9080); kivi(p[0] - Math.sin(a) * .7, y + 2.4, p[2] - Math.cos(a) * .7, 1.1, i % 2 ? 0x767064 : KV); K.ring(p[0], p[2], 1.3, y - 2, y + 4); }
        kivi(cx, y + 3.5, cz - .6, 2.6, 0x767064); kivi(cx - 1.8, y + 3, cz + .6, 1.2, RO); kivi(cx + 1.7, y + 3.1, cz + .4, 1.3, KV);
        P.nel(0x14120e, [cx - 1.9, y, cz - 1.2], [cx + 1.9, y, cz - 1.2], [cx + 1.4, y + 2.6, cz - 1.2], [cx - 1.4, y + 2.6, cz - 1.2]); K.takista(cx - 2, y - 1, cz - 1.6, cx + 2, y + 3, cz - 1.2);
        P.toru(KI, cx + 3.6, y - .5, cz + 3, 1, 1, .8, 10); P.toru(VE, cx + 3.6, y + .32, cz + 3, .85, 0, .02, 10); K.ring(cx + 3.6, cz + 3, 1.05, y - 1, y + 1);
        K.uks(cx, cz - .7, 0, { to: 'grott', label: 'Roni grotti', w: 2, y });
      }
      {
        const ya = gy(BX, BZ0), yb = gy(BX, BZ1), y = z => { const t = Math.min(1, Math.max(0, (z - BZ0) / (BZ1 - BZ0))); return ya + (yb - ya) * t + 1.7 * Math.sin(t * PI) + .12; };
        for (let i = 0; i < 28; i++) {
          const a = BZ0 + i, b = a + 1, p = y(a), q = y(b); P.kast(i % 2 ? 0xc8b08a : 0xb89c74, BX - 1.4, p - .3, a, BX + 1.4, p, b, q - .3, q);
          for (const s of [-1.45, 1.45]) { P.kast(VA, BX + s - .08, p, a, BX + s + .08, p + 1.1, a + .14); P.kast(VA, BX + s - .07, p + .95, a, BX + s + .07, p + 1.05, b, q + .95, q + 1.05); P.kast(VA, BX + s - .05, p + .5, a, BX + s + .05, p + .56, b, q + .5, q + .56); }
        }
        for (const z of [BZ0 + 9, BZ0 + 19]) for (const s of [-1.1, 1.1]) P.toru(KV, BX + s, Math.min(ya, yb) - 3, z, .35, .3, y(z) - Math.min(ya, yb) + 2.7, 7);
        K.pind(BX - 1.4, BZ0 - .5, BX + 1.4, BZ1 + .5, (x, z) => y(z));
        for (const s of [-1.55, 1.55]) for (let i = 0; i < 14; i++) { const a = BZ0 + i * 2; K.takista(BX + s - .12, Math.min(y(a), y(a + 2)) - .5, a, BX + s + .12, Math.max(y(a), y(a + 2)) + 1.1, a + 2); }
        const m = (BZ0 + BZ1) / 2;
        K.tegu({ id: 'sild', x: BX, z: m, y: y(m), r: 2.2, label: 'Viska kivi jõkke', fn: () => { const g = G(), n = o().kivi = (o().kivi || 0) + 1; hiljem(K, 1, () => { heli(K, 'sammud'); g.toast('PLUMPS'); }); g.say(g.P, K.pick(['lutsu ei teinud', 'kala sai pihta v', 'kõva vise']), 2.4); if (n == 3) g.add(90, 'loopisid sillalt kive'); } });
        K.inimene({ x: BX - 3, z: BZ0 - 3, y: gy(BX - 3, BZ0 - 3), a: 0, nimi: 'õngemees Raivo', pose: 'seisab', jutt: ['lõhe käib siin, mitte täna', 'sillal ära hüppa', 'jõgi on püha, nimi ütleb', 'kolm tundi, üks särg'], look: { top: 0x4a5a34, hair: 0x8a8a8a, age: 63 } });
      }
      P.lopp();
    },
    sees: {
      grott: { h: 3.4, valgus: { taevas: 0x9ab0b0, maa: 0x3a342c }, tee(K) {
        const P = Pliiats(K), o = K.o, G = () => K.G, V = [KV, 0x767064, 0x948a7a, 0x6a665c];
        K.pind(-2.6, -5, 2.6, -.1, 0);
        const N = 10, R = i => { const a = -PI / 2 + i / N * PI; return [Math.sin(a) * (2.8 + (i % 2) * .25), Math.cos(a) * (3 + (i % 3) * .2)]; };
        P.nel(0x5a5248, [-3.1, 0, 0], [3.1, 0, 0], [3.1, 0, -5.6], [-3.1, 0, -5.6]);
        for (let j = 0; j < 6; j++) for (let i = 0; i < N; i++) {
          const z0 = -j * .95, z1 = z0 - .95, k = (p, z) => { const [x, y] = R(p), w = ((p * 7 + Math.round(-z * 7)) % 4) * .09; return [x * (1 - w * .5), y * (1 - w * .3), z]; };
          P.nel(V[(i * 3 + j) % 4], k(i, z0), k(i, z1), k(i + 1, z1), k(i + 1, z0));
        }
        for (let i = 0; i < N; i++) { const [ax, ay] = R(i), [bx, by] = R(i + 1); P.kolm(0x4a463e, [0, 0, -5.5], [bx, by, -5.5], [ax, ay, -5.5]); P.kolm(0x4a463e, [0, 0, 0], [ax, ay, 0], [bx, by, 0]); }
        K.takista(-3.2, -1, -5.5, -2.6, 4, 0); K.takista(2.6, -1, -5.5, 3.2, 4, 0); K.takista(-3, -1, -6, 3, 4, -5); K.takista(-3, -1, 0, 3, 4, .4);
        P.nel(0xcfe0e8, [1.1, 0, -.04], [-1.1, 0, -.04], [-.9, 2.2, -.04], [.9, 2.2, -.04]);
        P.toru(KI, 0, 0, -4.2, 1.15, 1.15, .45, 12); P.toru(VE, 0, .46, -4.2, .95, 0, .02, 12); P.toru(0xbfe4f0, 0, .45, -5.1, .06, .03, 1.5, 6); P.kast(KV, -.3, 1.95, -5.5, .3, 2.1, -4.95); K.ring(0, -4.2, 1.2, -1, 1.4);
        for (const [x, z] of [[-2.2, -4.4], [2.3, -3.6], [-2.4, -.8], [2.2, -1]]) for (let i = 0; i < 6; i++) { const a = i / 6 * PI * 2; P.kolm(0x4a7a3a, [x, 0, z], [x + Math.sin(a) * .5, .35, z + Math.cos(a) * .5], [x + Math.sin(a + .5) * .2, .45, z + Math.cos(a + .5) * .2]); P.kolm(0x4a7a3a, [x, 0, z], [x + Math.sin(a + .5) * .2, .45, z + Math.cos(a + .5) * .2], [x + Math.sin(a) * .5, .35, z + Math.cos(a) * .5]); }
        K.uks(0, -.5, PI, { to: null, label: 'Roni välja', w: 1.6 });
        P.kast(TK, -2.35, .38, -2.9, -1.75, .46, -1.3); P.kast(TK, -2.3, 0, -2.75, -1.8, .38, -2.55); P.kast(TK, -2.3, 0, -1.65, -1.8, .38, -1.45); K.takista(-2.35, 0, -2.9, -1.75, .45, -1.3); K.iste(-2.05, -2.1, PI / 2, { h: .46 });
        P.lopp(); K.valgus(0, 2.2, -.8, 0xe8f4ff, 5, 7); K.valgus(0, 1.6, -4.2, 0x8ad0e0, 4, 5);
        const vaim = K.inimene({ x: 1.9, z: -3, a: -1.9, nimi: 'koopauurija Sass', pose: 'seisab', jutt: ['hõbeallikas, hõbedat pole', 'otsisin, ainult liivakivi', 'kaja on siin tasuta', 'president käis ka, vist'], look: { top: 0x8a6a30, hair: 0x5a3a2a, glasses: 1, age: 36 } });
        K.tegu({ id: 'joo', x: 0, z: -2.8, r: 1.4, label: 'Joo allikast', fn: () => { const g = G(); g.fx?.('gulp'); g.say(g.P, K.pick(['maitseb nagu kivi', 'külm kurgus', 'hõbe jäi põhja']), 2.4); if (!o.joodud) { o.joodud = 1; g.add(70, 'jõid Hõbeallikast'); } } });
        K.tegu({ id: 'kaja', x: -.6, z: -1.7, r: 1.2, label: 'Hüüa kaja', fn: () => { const g = G(); g.say(g.P, 'HALLOOO', 1.6); hiljem(K, 1.4, () => g.toast('hallooo... looo... oo')); hiljem(K, 2.6, () => g.say(vaim, 'ära ärata nahkhiiri', 2.4)); if (!o.kaja) { o.kaja = 1; g.add(40, 'said kajalt vastuse'); } } });
      } }
    }, tapp: []
  });
}
