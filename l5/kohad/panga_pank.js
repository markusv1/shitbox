// Panga pank: the highest cliff of Saaremaa, a wall of layered limestone over the sea with a fenced edge one can stand at and take a picture from. Frame: +z out to sea, x along the edge; y = 0 is the ground at the middle.
{
  const T = THREE, PI = Math.PI, X = -141602, Z = 94487, A = Math.atan2(-.6, -.8), C = Math.cos(A), S = Math.sin(A), L = 70, D = 10;
  const linn = (x, z) => [X + x * C + z * S, Z - x * S + z * C], maa = (x, z) => World.ground(...linn(x, z)) - World.ground(X, Z);
  Koht({
    id: 'panga_pank', nimi: 'Panga pank', x: X, z: Z, a: A, r: 80, kaugus: 700, takso: [X + 36, Z + 70, 0],
    valis(K) {
      const mere = -World.ground(X, Z), P = [];
      for (let x = -L; x <= L; x += D) { let z = 4; while (z < 34 && maa(x, z) > mere + 2) z += 2; P.push({ x, h: maa(x, -8) + .04, e: Math.max(12, z) + Math.sin(x * .7) * 1.2 }); }
      const kus = (x, k) => { const i = Math.max(0, Math.min(P.length - 2, Math.floor((x + L) / D))), u = (x - P[i].x) / D; return P[i][k] + (P[i + 1][k] - P[i][k]) * u; };
      const B = new Map(), kolm = (c, a, b, d) => { let q = B.get(c); if (!q) B.set(c, q = []); q.push(...a, ...b, ...d); }, nel = (c, a, b, d, e) => { kolm(c, a, b, d); kolm(c, a, d, e); };
      const KIHT = [0xcfc6ac, 0xb4ab93, 0xd9d2bc, 0xa49c86, 0xc3bba2];
      for (let i = 0; i < P.length - 1; i++) {
        const a = P[i], b = P[i + 1];
        nel(i % 2 ? 0x77884a : 0x7e8c4e, [a.x, a.h, -8], [a.x, a.h, a.e - 3], [b.x, b.h, b.e - 3], [b.x, b.h, -8]); nel(0xb9b29c, [a.x, a.h, a.e - 3], [a.x, a.h, a.e], [b.x, b.h, b.e], [b.x, b.h, b.e - 3]);
        const n = 8, y = (p, j) => p.h - (p.h - mere + 2) * j / n, o = (j, k) => ((j * 7 + k * 3) % 5) * .35 + j * .22;
        for (let j = 0; j < n; j++) { const c = KIHT[(j * 2 + (j > 4)) % 5], za = a.e + o(j, i), zb = b.e + o(j, i + 1); nel(c, [a.x, y(a, j + 1), za], [b.x, y(b, j + 1), zb], [b.x, y(b, j), zb], [a.x, y(a, j), za]); nel(0x8d8672, [a.x, y(a, j), za], [b.x, y(b, j), zb], [b.x, y(b, j), b.e + (j ? o(j - 1, i + 1) : 0)], [a.x, y(a, j), a.e + (j ? o(j - 1, i) : 0)]); }
      }
      for (const [p, s] of [[P[0], -1], [P[P.length - 1], 1]]) { const q = (c, z0, z1, y0, y1) => s < 0 ? nel(c, [p.x, y0, z0], [p.x, y0, z1], [p.x, y1, z1], [p.x, y1, z0]) : nel(c, [p.x, y0, z1], [p.x, y0, z0], [p.x, y1, z0], [p.x, y1, z1]); for (let j = 0; j < 6; j++) q(KIHT[j % 5], -8, p.e + 1.5, p.h - (p.h - mere + 2) * (j + 1) / 6, p.h - (p.h - mere + 2) * j / 6); }
      for (const [c, p] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); K.mesh(g, K.mat(c, { side: T.DoubleSide })); }
      K.pind(-L, -9, L, 36, (x, z) => z <= kus(x, 'e') ? kus(x, 'h') : -1e9);
      const PUU = K.mat(0x6e5238), riba = (x0, y0, z0, x1, y1, z1) => { const l = Math.hypot(x1 - x0, z1 - z0), a = Math.atan2(-(z1 - z0), x1 - x0); for (const k of [.55, 1.05]) { const m = K.mesh(new T.BoxGeometry(Math.hypot(l, y1 - y0), .09, .09), PUU, (x0 + x1) / 2, (y0 + y1) / 2 + k, (z0 + z1) / 2); m.rotation.set(0, a, Math.atan2(y1 - y0, l), 'YZX'); } for (let i = 0; i < 4; i++) { const u = i / 4, x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u, z = z0 + (z1 - z0) * u; K.box(x - .07, y - .2, z - .07, x + .07, y + 1.15, z + .07, PUU, false); } };
      for (let i = 0; i < P.length - 1; i++) { const a = P[i], b = P[i + 1], za = a.e - 1.4, zb = b.e - 1.4; riba(a.x, a.h, za, b.x, b.h, zb); const l = Math.hypot(D, zb - za), w = Math.atan2(-(zb - za), D); K.kastR((a.x + b.x) / 2, (za + zb) / 2 + .2, w, l / 2 + .3, .25, mere - 4, Math.max(a.h, b.h) + 16, null); }
      for (const p of [P[0], P[P.length - 1]]) { riba(p.x, p.h, -8, p.x, p.h, p.e - 1.4); K.takista(p.x - .2, mere - 4, -8, p.x + .2, p.h + 16, p.e + 2); }
      for (let i = 0; i < 34; i++) { const x = -L + 4 + (i * 37) % (2 * L - 8), z = -6 + (i * 13) % 14; if (Math.abs(x) < 8 && z > 0) continue; const h = kus(x, 'h'), r = .5 + (i % 4) * .18; if (i % 3) { K.mesh(new T.ConeGeometry(r, r * 3, 6), K.mat(i % 2 ? 0x34502e : 0x42603a), x, h + r * 1.5, z); K.ring(x, z, r * .6, h - 1, h + 2); } else { const m = K.mesh(new T.DodecahedronGeometry(r * .7, 0), K.mat(0xa8a290), x, h + .15, z); m.scale.y = .5; } }
      const e0 = kus(0, 'e'), h0 = kus(0, 'h'); K.asi('pink', -5, e0 - 4, 0, { y: kus(-5, 'h') }); K.iste(-5, e0 - 4, 0, { h: .45, y: kus(-5, 'h') });
      K.box(5, h0 - .5, -3.1, 5.2, h0 + 1.5, -2.9, PUU); const s = K.silt('PANGA PANK\n21 meetrit otse alla', 2.4, .9, { bg: '#3a4a2a' }); s.position.set(5.1, h0 + 1.9, -3); s.rotation.y = PI;
      const giid = K.inimene({ x: 6.5, z: 0, y: kus(6.5, 'h'), a: PI + .5, nimi: 'giid Liis', pose: 'seisab', jutt: ['Saaremaa kõrgeim pank', 'all on meri, üleval aed, vahel mõistus', 'kivi on 400 miljonit aastat vana', 'aia taha ei minda. Boge, sina ka mitte', 'siin ohverdati vanasti merele õlut'], look: { top: 0xb8482a, hair: 0xc8a050, female: 1, age: 29 } });
      const serv = (label, id, x, fn) => K.tegu({ id, x, z: kus(x, 'e') - 2.4, y: kus(x, 'h'), r: 1.6, label, fn });
      serv('Vaata alla', 'alla', -2, () => { const g = K.G; g.say(g.P, K.pick(['oi kurat, kõrge', 'põlved läksid pehmeks', 'seal all ujub part, vist']), 2.4); if (!K.o.serv) { K.o.serv = 1; g.add(120, 'seisid Panga panga serval'); } });
      serv('Vala merele lonks', 'ohver', -9, () => { const g = K.G; if (!g.maksa(2)) return g.say(g.P, 'merele pole midagi anda', 2); g.fx('gulp'); g.say(giid, 'meri võtab vastu, sina jääd kuivale', 2.8); if (!K.o.ohver) { K.o.ohver = 1; g.add(60, 'kostitasid merd'); } });
      serv('Tee pilti', 'pilt', 2, () => { const g = K.G, z = kus(2, 'e') - 2.2, h = kus(2, 'h'), c = g.koht(K, 2, z, 0, h); if (g.P.sc) return; const [vx, vz] = linn(16, z + 22), by = c.y - h; g.fx('click');
        const q = g.P.sc = { x: c.x, y: c.y, z: c.z, face: c.face, out: [c.x, c.y, c.z, c.face], pose: (m, t) => { g.pose(m, t, 0); m.armR.rotation.set(0, 0, -2.6 + Math.sin(t * 6) * .25); m.armL.rotation.set(0, 0, .5); }, vaade: cam => { cam.position.set(vx, by + h - 3, vz); cam.lookAt(c.x, c.y - 4, c.z); } };
        g.say(g.P, K.pick(['pilt emale', 'vaata, ma elan veel', 'PANK, mitte see rahaga']), 3); g.hiljem(4, () => { if (g.P.sc === q) g.P.sc = null; if (!K.o.pilt) { K.o.pilt = 1; g.add(80, 'pilt panga serval'); } }); });
      K.tick(() => { const f = World.kohtS.get('panga_pank')?.f; if (f?.pinnad) f.pinnad = null; });
    }
  });
}
