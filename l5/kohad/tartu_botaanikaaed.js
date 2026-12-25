// Tartu Ülikooli botaanikaaed (1806), Lai 38: the tall glass palm house between a low cactus greenhouse and the yellow garden house, flower beds and ducks on the pond; inside palms with a fish pool and a parrot, and a room of cacti. Frame: by the middle of the house, +z north into the garden, +x west.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const VA = 0xf2f4ee, KO = 0xe6cf8e, KA = 0x8a4a38, MU = 0x6a5038, LI = 0x8a949a, KU = 0xc9a03a, PU = 0x7a5a36, L1 = 0x3f7a34, L2 = 0x58983f, L3 = 0x2f6430;
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    return {
      kolm, nel,
      kast(m, x0, y0, z0, x1, y1, z1) { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      toru(m, x, y, z, r0, r1, h, n = 8, a0 = 0) { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } },
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } }
    };
  };
  let MG, MS, MT;
  const pildid = K => {
    if (MG) return; let s = 3; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    const klaas = (taust, lehed) => g => { g.fillStyle = taust; g.fillRect(0, 0, 256, 256); if (lehed) for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(${40 + r() * 40 | 0},${100 + r() * 70 | 0},60,.5)`; g.beginPath(); g.ellipse(r() * 256, 70 + r() * 190, 6 + r() * 20, 3 + r() * 6, r() * 3.14, 0, 7); g.fill(); } g.fillStyle = 'rgba(255,255,255,.28)'; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(i * 64 + 8, 256); g.lineTo(i * 64 + 30, 0); g.lineTo(i * 64 + 42, 0); g.lineTo(i * 64 + 20, 256); g.fill(); } g.fillStyle = '#f2f4ee'; for (let i = 0; i <= 4; i++) g.fillRect(i * 64 - 3, 0, 6, 256); for (let j = 0; j <= 3; j++) g.fillRect(0, j * 85.3 - 3, 256, 6); };
    const tee = (lehed, taust) => { const m = K.tex(256, 256, klaas(taust, lehed)); m.map.wrapS = m.map.wrapT = T.RepeatWrapping; m.emissive = new T.Color(0xffffff); m.emissiveMap = m.map; m.emissiveIntensity = .12; return m; };
    MG = tee(true, '#8fb4bc'); MS = tee(false, '#b4d2e4');
    MT = K.tex(384, 48, g => { g.fillStyle = '#f2ecd8'; g.fillRect(0, 0, 384, 48); g.fillStyle = '#2f5a30'; g.font = 'bold 32px Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('BOTAANIKAAED', 192, 25, 370); });
  };
  const klaas = (P, m, x0, z0, x1, z1, y0, y1) => { const u = Math.hypot(x1 - x0, z1 - z0) / 2.6, v = (y1 - y0) / 2.6; P.nel(m, [x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0], [[0, 0], [u, 0], [u, v], [0, v]]); };
  const kaarkatus = (P, m, x0, x1, z0, z1, y, h, sees) => { const n = 10, p = i => { const q = i / n * PI; return [y + Math.sin(q) * h, (z0 + z1) / 2 + Math.cos(q) * (z1 - z0) / 2]; }; for (let i = 0; i < n; i++) { const [ay, az] = p(i), [by, bz] = p(i + 1), u = (x1 - x0) / 2.6, a = [x1, ay, az], b = [x0, ay, az], c = [x0, by, bz], d = [x1, by, bz], uv = [[u, i * .8], [0, i * .8], [0, i * .8 + .8], [u, i * .8 + .8]]; sees ? P.nel(m, a, b, c, d, uv) : P.nel(m, b, a, d, c, [uv[1], uv[0], uv[3], uv[2]]); const k = x => [x, y, (z0 + z1) / 2]; if (sees) { P.kolm(m, k(x0), [x0, by, bz], [x0, ay, az]); P.kolm(m, k(x1), [x1, ay, az], [x1, by, bz]); } else { P.kolm(m, k(x0), [x0, ay, az], [x0, by, bz]); P.kolm(m, k(x1), [x1, by, bz], [x1, ay, az]); } if (!(i % 2)) for (const x of [x0, (x0 + x1) / 2, x1]) P.kast(VA, x - .06, Math.min(ay, by) - .02, Math.min(az, bz), x + .06, Math.min(ay, by) + .1, Math.max(az, bz)); } };
  const palm = (P, x, z, h, n = 9, L = 3.4) => {
    P.toru(MU, x, 0, z, .3, .18, h, 7); for (let y = .6; y < h; y += .8) P.toru(PU, x, y, z, .3 - y / h * .1, .2 - y / h * .06, .25, 7);
    for (let i = 0; i < n; i++) { const a = i / n * PI * 2 + x, s = Math.sin(a), c = Math.cos(a), m = i % 2 ? L1 : L2, p = (d, y, w) => [x + s * d + c * w, h + y, z + c * d - s * w]; for (const [d0, y0, w0, d1, y1, w1] of [[0, 0, .12, L * .5, .7, .5], [L * .5, .7, .5, L, -.3 - (i % 3) * .3, .04]]) { P.nel(m, p(d0, y0, w0), p(d0, y0, -w0), p(d1, y1, -w1), p(d1, y1, w1)); P.nel(m, p(d0, y0, -w0), p(d0, y0, w0), p(d1, y1, w1), p(d1, y1, -w1)); } }
  };
  const poosas = (P, x, y, z, r) => { P.toru(L3, x, y, z, r * .8, r, r * .7, 7); P.toru(L1, x, y + r * .7, z, r, r * .1, r * .9, 7, .4); };
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8), hiljem = (K, s, f) => K.G?.hiljem?.(s, f);
  const part = (x, y, z, K, c) => { const g = new T.Group(), osa = (geo, m, a, b, d) => { const q = K.mesh(geo, K.mat(m), a, b, d); g.add(q); return q; }; osa(new T.SphereGeometry(.22, 8, 6), c, 0, .1, 0).scale.set(1, .7, 1.5); osa(new T.SphereGeometry(.12, 8, 6), c == 0x8a6a4a ? c : 0x2c6a48, 0, .34, .26); osa(new T.ConeGeometry(.05, .14, 5), 0xe8a030, 0, .32, .42).rotation.x = H2; g.position.set(x, y, z); K.g.add(g); K.lahti(g); return g; };

  Koht({
    id: 'tartu_botaanikaaed', nimi: 'Tartu botaanikaaed', x: 117142, z: 113238, a: 3.4, r: 70, kaugus: 450, etak: [718123], takso: [117126, 113265, 2.11],
    valis(K) {
      pildid(K); const P = Pliiats(K);
      klaas(P, MG, -13.7, 12.6, 9.6, 12.6, .7, 9); klaas(P, MG, 9.6, -4.7, -13.7, -4.7, .7, 9); klaas(P, MG, 9.6, 12.6, 9.6, -4.7, .7, 9); klaas(P, MG, -13.7, -4.7, -13.7, 12.6, .7, 9);
      kaarkatus(P, MS, -13.7, 9.6, -4.7, 12.6, 9, 8);
      for (const [x, z] of [[-13.7, -4.7], [-13.7, 12.6], [9.6, -4.7], [9.6, 12.6], [-5.9, 12.6], [1.9, 12.6]]) P.kast(VA, x - .14, 0, z - .14, x + .14, 9.2, z + .14);
      P.kast(VA, -13.85, 9, -4.85, 9.75, 9.3, -4.55); P.kast(VA, -13.85, 9, 12.45, 9.75, 9.3, 12.75); P.kast(LI, -13.75, -2, -4.75, 9.65, .7, 12.65); P.kast(VA, -2.2, 17, 3.75, -1.9, 18.2, 4.15);
      klaas(P, MS, -43.3, 7.6, -13.7, 7.6, .8, 3.8); klaas(P, MS, -13.7, -3.2, -43.3, -3.2, .8, 3.8); klaas(P, MS, -43.3, -3.2, -43.3, 7.6, .8, 3.8);
      P.kast(LI, -43.35, -2, -3.25, -13.7, .8, 7.65);
      { const u = 29.6 / 2.6, q = [[0, 0], [u, 0], [u, 2], [0, 2]]; P.nel(MS, [-43.3, 3.8, 7.6], [-13.7, 3.8, 7.6], [-13.7, 6, 2.2], [-43.3, 6, 2.2], q); P.nel(MS, [-13.7, 3.8, -3.2], [-43.3, 3.8, -3.2], [-43.3, 6, 2.2], [-13.7, 6, 2.2], q); P.kolm(VA, [-43.3, 3.8, -3.2], [-43.3, 3.8, 7.6], [-43.3, 6, 2.2]); P.kast(VA, -43.4, 5.9, 2.05, -13.7, 6.1, 2.35); }
      for (const [a, b, c, d] of [[9.6, 6.9, 37, 6.9], [37, -8.3, 9.6, -8.3], [37, 6.9, 37, -8.3]]) { P.nel(KO, [a, -2, b], [c, -2, d], [c, 7, d], [a, 7, b]); P.nel(VA, [a * 1.001, 6.7, b * 1.012], [c * 1.001, 6.7, d * 1.012], [c * 1.001, 7.1, d * 1.012], [a * 1.001, 7.1, b * 1.012]); }
      for (let i = 0; i < 7; i++) { const x = 12.2 + i * 3.6; for (const y of [1, 4.2]) for (const [z, n] of [[6.93, 1], [-8.33, -1]]) { P.nel(VA, [x - .75 * n, y - .12, z], [x + .75 * n, y - .12, z], [x + .75 * n, y + 1.92, z], [x - .75 * n, y + 1.92, z]); klaas(P, MS, x - .6 * n, z + .02 * n, x + .6 * n, z + .02 * n, y, y + 1.8); } }
      P.nel(KA, [9.6, 7, 7.4], [37.4, 7, 7.4], [34, 10.5, -.7], [9.6, 10.5, -.7]); P.nel(KA, [37.4, 7, -8.8], [9.6, 7, -8.8], [9.6, 10.5, -.7], [34, 10.5, -.7]); P.kolm(KA, [37.4, 7, 7.4], [37.4, 7, -8.8], [34, 10.5, -.7]);
      for (const [x, z, a] of [[.6, 12.66, 0], [-26, -3.27, PI]]) { const s = Math.cos(a), q = (i, y, d) => [x + i * s, y, z + d * s]; P.nel(VA, q(-1.35, 0, .02), q(1.35, 0, .02), q(1.35, 3.2, .02), q(-1.35, 3.2, .02)); klaas(P, MG, ...[q(-1.15, 0, .05), q(1.15, 0, .05)].flatMap(p => [p[0], p[2]]), 0, 3); P.nel(MT, q(-2, 3.3, .2), q(2, 3.3, .2), q(2, 3.8, .2), q(-2, 3.8, .2)); P.kast(KU, x - .12 * s - .03, 1.1, z + (s > 0 ? .06 : -.14), x - .12 * s + .03, 1.3, z + (s > 0 ? .14 : -.06)); }
      for (const [x, z, c] of [[-7, 16, 0xc8404a], [8, 16, 0xe8b030], [-24, 12, 0x8a50b0], [20, 11, 0xe86a90]]) { P.kast(MU, x - 3, 0, z - 1.1, x + 3, .25, z + 1.1); for (let i = 0; i < 18; i++) { const X = x - 2.6 + (i % 9) * .65, Z = z - .5 + (i / 9 | 0); P.toru(L2, X, .25, Z, .06, .03, .25, 4); P.toru(c, X, .48, Z, .05, .14, .1, 5); } }
      for (const [x, z, q] of [[-3.5, 14, .8], [4.8, 14, .8], [-17, 10, 1], [-35, 10.5, 1.2], [13, 9, .9], [33, 9.2, 1.1]]) poosas(P, x, 0, z, q);
      P.lopp();
      K.takista(-13.8, -2, -4.8, 9.7, 9, 12.65); K.takista(-43.4, -2, -3.25, -13.8, 4, 7.65); K.takista(9.7, -2, -8.35, 37.1, 7, 6.95);
      for (const [x, z] of [[-7, 16], [8, 16], [-24, 12], [20, 11]]) K.takista(x - 3, -1, z - 1.1, x + 3, .4, z + 1.1);
      K.uks(.6, 12.95, 0, { to: 'palm', label: 'Astu palmimajja', w: 2.3 });
      K.uks(-26, -3.55, PI, { to: 'kaktused', label: 'Astu kaktuste juurde', w: 2.3 });
      const W = K.G?.W, f = (x, z) => { const q = K.linna(x, z), Y = W?.ground?.(...q), Y0 = W?.ground?.(117142, 113238); return isFinite(Y) && isFinite(Y0) ? Y - Y0 + 1.5 : -1; };
      const pardid = [[-46, 62, 0x8a6a4a], [-50, 70, 0x9a9a90], [-44, 74, 0x8a6a4a]].map(([x, z, c], i) => ({ g: part(x, f(x, z), z, K, c), x, z, i }));
      K.tick((dt, t) => { for (const p of pardid) { const a = t * .25 + p.i * 2; p.g.position.x = p.x + Math.sin(a) * 2.5; p.g.position.z = p.z + Math.cos(a) * 2.5; p.g.rotation.y = a + H2; } });
      const aednik = K.inimene({ x: -2.6, z: 17.8, a: .4, nimi: 'aednik Malle', pose: 'seisab', jutt: ['palmimajas on suvi aasta ringi', 'ära tiigi parte õllega sööda', 'kaktuseid ei kallista', 'seemned ei ole snäkk', 'tiik on seal all, pardid ka'], look: { top: 0x4a6a3a, hair: 0xa89070, female: 1, age: 55 } });
      K.tegu({ id: 'lilled', x: 8, z: 18, r: 2, label: 'Nuusuta lilli', fn: () => { K.G.say(K.G.P, K.pick(['lõhnab nagu šampoon', 'aevastus tuleb', 'mesilane vaatas imelikult']), 2.4); if (!K.o.lill) { K.o.lill = 1; K.G.add(30, 'nuusutasid botaanikaaeda'); K.G.say(aednik, 'ainult nina, mitte käed', 2.4); } } });
    },
    sees: {
      palm: { h: 17, valgus: { taevas: 0xf4fff4, maa: 0x6a7a4a }, tee(K) {
        pildid(K); const P = Pliiats(K), o = K.o, G = () => K.G, tk = (x0, z0, x1, z1, h = 4) => K.takista(x0, 0, z0, x1, h, z1);
        K.pind(-9, -4.4, 9, 12.3, 0); tk(-9.4, -4.9, 9.4, -4.4, 12); tk(-9.4, 12.3, 9.4, 12.8, 12); tk(-9.4, -4.4, -9, 12.3, 12); tk(9, -4.4, 9.4, 12.3, 12);
        P.nel(0xb8a888, [-9, 0, 12.3], [9, 0, 12.3], [9, 0, -4.4], [-9, 0, -4.4]);
        klaas(P, MS, 9, 12.3, -9, 12.3, .7, 9); klaas(P, MS, -9, -4.4, 9, -4.4, .7, 9); klaas(P, MS, 9, -4.4, 9, 12.3, .7, 9); klaas(P, MS, -9, 12.3, -9, -4.4, .7, 9); kaarkatus(P, MS, -9, 9, -4.4, 12.3, 9, 8, true);
        for (const [x0, z0, x1, z1] of [[-9, -4.4, 9, -4.25], [-9, 12.15, 9, 12.3], [-9, -4.4, -8.85, 12.3], [8.85, -4.4, 9, 12.3]]) { P.kast(LI, x0, 0, z0, x1, .7, z1); P.kast(VA, x0, 8.9, z0, x1, 9.15, z1); }
        const peenar = (x0, z0, x1, z1) => { P.kast(0x9a8a78, x0, 0, z0, x1, .45, z1); P.nel(MU, [x0 + .15, .46, z1 - .15], [x1 - .15, .46, z1 - .15], [x1 - .15, .46, z0 + .15], [x0 + .15, .46, z0 + .15]); tk(x0, z0, x1, z1, .9); for (let i = 0; i < 14; i++) poosas(P, x0 + .5 + K.rnd() * (x1 - x0 - 1), .45, z0 + .5 + K.rnd() * (z1 - z0 - 1), .25 + K.rnd() * .35); };
        peenar(-8.8, -4.2, -3, 0); peenar(3, -4.2, 8.8, 1); peenar(4.5, 6, 8.8, 10); peenar(-8.8, 7, -4.5, 12);
        palm(P, -6, -2, 9.5, 11, 4); palm(P, 6, -1.6, 7, 9, 3.4); palm(P, 6.8, 8, 11.5, 11, 3.6); palm(P, -6.5, 9.5, 5, 8, 2.8); palm(P, 4.4, -3, 4, 7, 2.2);
        for (const [x, z] of [[-4, -1], [7.6, 6.6], [-5.4, 11]]) { for (let i = 0; i < 6; i++) { const a = i * 1.05, s = Math.sin(a), c = Math.cos(a), p = (d, y, w) => [x + s * d + c * w, y, z + c * d - s * w]; for (const [u, v] of [[1, -1], [-1, 1]]) P.nel(i % 2 ? L2 : 0x78b048, p(.1, 1.2, .05 * u), p(.1, 1.2, .05 * v), p(1.3, 2.6, .45 * v), p(1.3, 2.6, .45 * u)); } P.toru(L3, x, .4, z, .12, .08, 1, 6); }
        const PX = 0, PZ = 4; P.toru(0x8a8478, PX, 0, PZ, 2.3, 2.3, .4, 14); P.toru(0x3a6a70, PX, .4, PZ, 2, 2, .02, 14); K.ring(PX, PZ, 2.35, 0, 1);
        for (let i = 0; i < 5; i++) P.toru(0x4a9a48, PX + Math.sin(i * 2.3) * 1.4, .43, PZ + Math.cos(i * 2.3) * 1.4, .25, .25, .02, 8);
        const kalad = [0, 1, 2, 3, 4].map(i => { const g = new T.Group(), a = K.mesh(new T.SphereGeometry(.09, 6, 4), K.mat(i % 3 ? 0xf08030 : 0xf4f0e8)), b = K.mesh(new T.ConeGeometry(.08, .16, 4), K.mat(0xf08030), 0, 0, -.2); a.scale.set(1, .5, 2); b.rotation.x = H2; g.add(a, b); K.g.add(g); K.lahti(g); return g; });
        P.toru(PU, -6.4, 0, 3.6, .06, .05, 1.35, 6); P.kast(PU, -6.8, 1.35, 3.54, -6, 1.42, 3.66); K.ring(-6.4, 3.6, .3, 0, 2);
        const papa = new T.Group(); { const osa = (geo, c, x, y, z) => { const q = K.mesh(geo, K.mat(c), x, y, z); papa.add(q); return q; }; osa(new T.SphereGeometry(.14, 8, 6), 0xd83030, 0, .18, 0).scale.set(1, 1.5, 1); osa(new T.SphereGeometry(.1, 8, 6), 0xd83030, 0, .44, .04); osa(new T.ConeGeometry(.05, .1, 5), 0xe8c030, 0, .42, .16).rotation.x = H2 + .5; for (const s of [-1, 1]) { osa(new T.SphereGeometry(.1, 6, 5), 0x2a70c0, s * .12, .17, -.02).scale.set(.4, 1.4, .8); osa(new T.SphereGeometry(.018, 5, 4), 0x101010, s * .06, .47, .12); } osa(new T.ConeGeometry(.06, .5, 5), 0x2a70c0, 0, -.14, -.08).rotation.x = PI + .25; }
        papa.position.set(-6.4, 1.42, 3.6); papa.rotation.y = H2; K.g.add(papa); K.lahti(papa);
        K.tick((dt, t) => { kalad.forEach((k, i) => { const a = t * (.5 + i * .1) + i * 1.7, r = .5 + i * .28; k.position.set(PX + Math.sin(a) * r, .46, PZ + Math.cos(a) * r); k.rotation.y = a + H2; }); papa.rotation.z = Math.sin(t * 2.2) * .12; });
        K.asi('rongipink', 7.6, 3.6, -H2, {}); K.iste(7.6, 3.6, -H2, { h: .45 });
        K.uks(.6, 11.9, PI, { to: null, label: 'Mine aeda', w: 2.3 }); K.uks(-8.6, 1.8, H2, { to: 'kaktused', label: 'Mine kaktuste juurde', w: 1.8 });
        for (const [x, z, a] of [[.6, 12.12, PI], [-8.82, 1.8, H2]]) { const s = Math.sin(a), c = Math.cos(a), q = (i, y) => [x + i * c, y, z - i * s]; P.nel(VA, q(-1.2, 0), q(1.2, 0), q(1.2, 3), q(-1.2, 3)); klaas(P, MG, ...[[-1, 0], [1, 0]].flatMap(([i]) => [x + i * c + .02 * s, z - i * s + .02 * c]), 0, 2.8); }
        P.lopp(); K.valgus(0, 9, 3, 0xfff4e0, 12, 26);
        const aednik = K.inimene({ x: 2.6, z: 9, a: PI + .3, nimi: 'aednik Peeter', pose: 'seisab', jutt: ['kakskümmend kaks meetrit klaasi', 'palm kasvab kuni katuseni, siis nutame', 'papagoi õpib kõike, ole vaikselt', 'kalad on kuldsed, ära õngitse', 'banaan pole veel küps'], look: { top: 0x4a6a3a, hair: 0x6a5030, age: 40 } });
        const tegu = (id, x, z, label, fn, r = 1.5) => K.tegu({ id, x, z, r, label, fn });
        tegu('papagoi', -5.6, 3.6, 'Räägi papagoiga', () => { const g = G(), n = o.papa = (o.papa || 0) + 1, l = ['tere', 'kus õlu on', 'Opel ei käivitu']; g.say(g.P, l[(n - 1) % 3], 1.8); heli(K, 'klirin'); hiljem(K, 1.8, () => g.say(g.P, ['KUS ÕLU ON', 'KUS ÕLU ON', 'PUKS PUKS OPEL'][(n - 1) % 3] + ' (papagoi)', 2.4)); if (n == 2) g.add(90, 'õpetasid papagoile rumalusi'); });
        tegu('kalad', 0, 7, 'Vaata kalu', () => { const g = G(); g.say(g.P, K.pick(['see suur vaatab raha', 'kalad ei maksa üüri', 'üks on täpselt Kerb']), 2.4); if (!o.kala) { o.kala = 1; g.add(30, 'vahtisid kalu'); } }, 1.4);
        tegu('kastmine', 4, 5.4, 'Kasta palmi', () => { const g = G(), olu = g.S?.hand == 'beer'; if (olu) g.setHand?.(null); g.fx?.(olu ? 'gulp' : 'pick'); g.say(aednik, olu ? 'ÕLLEGA! palm on nüüd purjus' : 'aitäh, ta ootas seda', 2.6); if (!o['vesi' + +olu]) { o['vesi' + +olu] = 1; g.add(olu ? 110 : 40, olu ? 'palm on nüüd täis' : 'kastsid palmi'); } });
        tegu('banaan', -3.5, 7.4, 'Näpi banaani', () => { const g = G(); g.say(aednik, K.pick(['see on teaduse banaan', 'käsi ära, ma näen', 'kolm nädalat veel']), 2.6); });
      } },
      kaktused: { h: 6, valgus: { taevas: 0xfff8e4, maa: 0x9a805a }, tee(K) {
        pildid(K); const P = Pliiats(K), o = K.o, G = () => K.G, tk = (x0, z0, x1, z1, h = 3) => K.takista(x0, 0, z0, x1, h, z1);
        K.pind(-36, -3, -12, 7.4, 0); tk(-36.4, -3.4, -11.6, -3, 6); tk(-36.4, 7.4, -11.6, 7.8, 6); tk(-36.4, -3, -36, 7.4, 6); tk(-12, -3, -11.6, 7.4, 6);
        P.nel(0xc8b290, [-36, 0, 7.4], [-12, 0, 7.4], [-12, 0, -3], [-36, 0, -3]);
        klaas(P, MS, -12, 7.4, -36, 7.4, .8, 3.6); klaas(P, MS, -36, -3, -12, -3, .8, 3.6); klaas(P, MS, -36, 7.4, -36, -3, .8, 3.6); klaas(P, MS, -12, -3, -12, 7.4, .8, 3.6);
        for (const [x0, z0, x1, z1] of [[-36, -3, -12, -2.9], [-36, 7.3, -12, 7.4], [-36, -3, -35.9, 7.4], [-12.1, -3, -12, 7.4]]) P.kast(LI, x0, 0, z0, x1, .8, z1);
        { const u = 9, q = [[0, 0], [u, 0], [u, 2], [0, 2]]; P.nel(MS, [-12, 3.6, 7.4], [-36, 3.6, 7.4], [-36, 5.8, 2.2], [-12, 5.8, 2.2], q); P.nel(MS, [-36, 3.6, -3], [-12, 3.6, -3], [-12, 5.8, 2.2], [-36, 5.8, 2.2], q); P.kolm(MS, [-36, 3.6, 7.4], [-36, 3.6, -3], [-36, 5.8, 2.2]); P.kolm(MS, [-12, 3.6, -3], [-12, 3.6, 7.4], [-12, 5.8, 2.2]); }
        const kaktus = (x, z, k, h) => { const c = [0x4a8a48, 0x6a9a4a, 0x3a7a58][k % 3]; if (k % 4 == 0) { P.toru(c, x, .4, z, .2, .2, h, 8); P.toru(c, x, .4 + h, z, .2, .08, .14, 8); for (const s of [-1, 1]) { const y = .4 + h * (.4 + (s > 0 ? .15 : 0)); P.kast(c, x + Math.min(0, s * .45), y, z - .08, x + Math.max(0, s * .45), y + .16, z + .08); P.toru(c, x + s * .42, y, z, .1, .09, h * .4, 7); } } else if (k % 4 == 1) { P.toru(c, x, .4, z, h * .14, h * .28, h * .2, 9); P.toru(c, x, .4 + h * .2, z, h * .28, h * .12, h * .2, 9); P.toru(0xe85a8a, x, .4 + h * .4, z, .03, .1, .08, 6); } else if (k % 4 == 2) for (let i = 0; i < 4; i++) { const y = .55 + i * .24 * h, X = x + (i % 2 ? .15 : -.12) * (i ? 1 : 0); P.toru(c, X, y - .15, z, .06, .17 - i * .02, .16, 7); P.toru(c, X, y + .01, z, .17 - i * .02, .03, .16, 7); if (i == 3) P.toru(0xf0c030, X, y + .17, z, .05, .08, .07, 6); } else for (let i = 0; i < 9; i++) { const a = i * 2.4; P.kolm(c, [x - .07, .4, z], [x + .07, .4, z], [x + Math.sin(a) * h * .45, .4 + h * .5, z + Math.cos(a) * h * .45]); P.kolm(c, [x + .07, .4, z], [x - .07, .4, z], [x + Math.sin(a) * h * .45, .4 + h * .5, z + Math.cos(a) * h * .45]); } };
        const peenar = (x0, z0, x1, z1, s) => { P.kast(0xa89880, x0, 0, z0, x1, .4, z1); P.nel(0xd8c090, [x0 + .1, .41, z1 - .1], [x1 - .1, .41, z1 - .1], [x1 - .1, .41, z0 + .1], [x0 + .1, .41, z0 + .1]); tk(x0, z0, x1, z1, .8); let i = s; for (let x = x0 + .6; x < x1 - .4; x += 1.05) for (let z = z0 + .5; z < z1 - .3; z += .95, i++) kaktus(x + (K.rnd() - .5) * .3, z, i * 7 % 11, .6 + K.rnd() * 1.1); };
        peenar(-35, 3.8, -18, 7.2, 0); peenar(-35, -2.8, -28.2, .6, 2); peenar(-23.8, -2.8, -14.5, .6, 1);
        for (const [x, z] of [[-35, 2.2], [-16, 5]]) { kaktus(x, z, 0, 2.6); K.ring(x, z, .5, 0, 3); }
        K.uks(-26, -2.6, 0, { to: null, label: 'Mine aeda', w: 2.3 }); K.uks(-12.4, 1.8, -H2, { to: 'palm', label: 'Mine palmimajja', w: 1.8 });
        P.nel(VA, [-24.8, 0, -2.97], [-27.2, 0, -2.97], [-27.2, 3, -2.97], [-24.8, 3, -2.97]); klaas(P, MG, -27, -2.95, -25, -2.95, 0, 2.8);
        P.nel(VA, [-12.03, 0, 3], [-12.03, 0, .6], [-12.03, 3, .6], [-12.03, 3, 3]); klaas(P, MG, -12.05, .8, -12.05, 2.8, 0, 2.8);
        P.lopp(); K.valgus(-20, 4.4, 2, 0xfff0d0, 7, 14); K.valgus(-31, 4.4, 2, 0xfff0d0, 7, 14);
        const hoidja = K.inimene({ x: -20, z: 2.9, a: -1.4, nimi: 'kaktusetädi Ene', pose: 'seisab', jutt: ['neid tuleb kasta kord kuus', 'see õitseb ühe öö aastas', 'okkad ei ole kaunistus', 'vanim on minust vanem', 'pintsetid on sahtlis, igaks juhuks'], look: { top: 0x8a5a3a, hair: 0x9a9a9a, female: 1, glasses: 1, age: 67 } });
        K.tegu({ id: 'katsu', x: -20, z: 1.6, r: 1.6, label: 'Katsu kaktust', fn: () => { const g = G(); o.okas = (o.okas || 0) + 1; g.fx?.('hit'); g.say(g.P, K.pick(['AI KURAT', 'see torkas', 'okas jäi sõrme']), 2); hiljem(K, 2, () => g.say(hoidja, K.pick(['ma ju ütlesin', 'kaktus on terve, aitäh küsimast']), 2.4)); if (o.okas == 1) g.add(60, 'katsusid kaktust'); g.varu?.elu?.viga?.(3, 'kaktus'); } });
        K.tegu({ id: 'silt', x: -31, z: 1.6, r: 1.8, label: 'Loe silti', fn: () => { const g = G(), n = o.silt = (o.silt || 0) + 1; g.say(g.P, ['kuldtünn, kasvab sada aastat', 'ämmapadi. ausõna', 'kodumaa Mehhiko, praegu Tartu'][(n - 1) % 3], 2.6); if (n == 3) g.add(30, 'oled nüüd kaktusetark'); } });
        K.tegu({ id: 'oitse', x: -16, z: 2.6, r: 1.6, label: 'Oota õitsemist', fn: () => { const g = G(); g.say(g.P, 'ootame natuke...', 2); hiljem(K, 3, () => g.say(hoidja, 'juunis tule tagasi', 2.6)); } });
      } }
    }, tapp: []
  });
}
