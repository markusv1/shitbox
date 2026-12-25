// Järva-Jaani Ristija Johannese kirik: the old limestone church at the edge of the town, a long nave with a red roof, a low chancel and porch, the west tower of 1881 with a tall eight-sided spire; inside round windows, a plank vault, the dark baroque pulpit and altar wall. Frame: the west front, +z out, +x south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, SE = 0xc3bba4, KT = 0x8a3c30, VA = 0xf2efe6, TU = 0x3a2418, KU = 0xc9a03a, KV = 0xe0dac8, RO = 0x2e4434;
  // triangles gathered by material, one mesh each at the end
  const Pliiats = K => {
    const B = new Map();
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { if (typeof m == 'number') m = K.mat(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    const sein = (m, x0, z0, x1, z1, y0, y1) => nel(m, [x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0]);
    const lapik = (m, x0, z0, x1, z1, y) => nel(m, [x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0]);
    const kast = (m, x0, y0, z0, x1, y1, z1) => { sein(m, x0, z1, x1, z1, y0, y1); sein(m, x1, z0, x0, z0, y0, y1); sein(m, x1, z1, x1, z0, y0, y1); sein(m, x0, z0, x0, z1, y0, y1); lapik(m, x0, z0, x1, z1, y1); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); };
    const toru = (m, x, y, z, r0, r1, h, n = 8, a0 = 0) => { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } };
    // a flat shape on a wall that looks at a: points [along, up], d out of it
    const lame = (m, x, y, z, a, l, d) => { const c = Math.cos(a), s = Math.sin(a), p = ([i, j]) => [x + i * c + d * s, y + j, z - i * s + d * c], o = [0, l.reduce((v, q) => v + q[1], 0) / l.length]; for (let i = 0; i < l.length; i++) kolm(m, p(o), p(l[i]), p(l[(i + 1) % l.length])); };
    const ruut = (m, x, y, z, a, w, h, d = .05) => lame(m, x, y, z, a, [[-w / 2, 0], [w / 2, 0], [w / 2, h], [-w / 2, h]], d);
    const kaar = (m, x, y, z, a, w, h, d = .05) => { const l = [[-w / 2, 0], [w / 2, 0]]; for (let i = 0; i <= 8; i++) l.push([Math.cos(i / 8 * PI) * w / 2, h - w / 2 + Math.sin(i / 8 * PI) * w / 2]); lame(m, x, y, z, a, l, d); };
    const aken = (x, y, z, a, w, h, klaas = 0x35475a, raam = KV) => { kaar(raam, x, y - .16, z, a, w + .4, h + .4, .03); kaar(klaas, x, y, z, a, w, h, .06); ruut(raam, x, y, z, a, .07, h - .05, .08); for (let j = 1; j * .8 < h - w / 2; j++) ruut(raam, x, y + j * .8, z, a, w, .06, .09); };
    const lopp = () => { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } B.clear(); };
    return { kolm, nel, sein, lapik, kast, toru, ruut, kaar, aken, lopp };
  };
  const W = 6.8, C = 5.6, NL = -33, L = -42.8, H = 7.4, RH = 13.5, TH = 21;
  const kere = (P, lahe) => {
    P.kast(SE, -1.9, -1.5, -6.6, 4.3, TH, 0);
    if (lahe) for (const y of [H + .2, TH * .72, TH - .3]) P.kast(KV, -2.1, y, -6.8, 4.5, y + .25, .2);
    for (const [a, x, z] of [[0, 1.2, .01], [H2, 4.32, -3.3], [-H2, -1.92, -3.3], [PI, 1.2, -6.62]]) { P.aken(x, TH - 4.4, z, a, 1.7, 3.2, TU); if (lahe) { P.kaar(VA, x, TH - 6.2, z, a, 1.3, 1.3, .05); P.ruut(TU, x, TH - 5.6, z, a, .08, .5, .09); P.ruut(TU, x, TH - 5.6, z, a, .35, .08, .1); P.aken(x, TH * .48, z, a, .8, 2); } }
    P.toru(KT, 1.2, TH, -3.3, 3.45 * Math.SQRT2, 3, 2.4, 4, PI / 4); P.toru(0x4a5a5e, 1.2, TH + 1.6, -3.3, 3, 0, 21, 8, PI / 8);
    if (lahe) { P.toru(KU, 1.2, TH + 22.2, -3.3, .28, .28, .45, 6); P.kast(KU, 1.13, TH + 22.4, -3.37, 1.27, TH + 24.2, -3.23); P.kast(KU, .7, TH + 23.5, -3.36, 1.7, TH + 23.66, -3.24); }
    for (const [w, z0, z1, h, r] of [[W, NL, -3.3, H, RH], [C, L, NL, H - 1.6, RH - 3.2]]) { const e = h - .35 * (r - h) / w; P.sein(SE, w, z1, w, z0, -1.5, h); P.sein(SE, -w, z0, -w, z1, -1.5, h); P.nel(KT, [w + .35, e, z1 + .1], [w + .35, e, z0 - .1], [0, r, z0 - .1], [0, r, z1 + .1]); P.nel(KT, [-w - .35, e, z0 - .1], [-w - .35, e, z1 + .1], [0, r, z1 + .1], [0, r, z0 - .1]); P.kolm(SE, [-w, h, z1], [w, h, z1], [0, r, z1]); P.kolm(SE, [w, h, z0], [-w, h, z0], [0, r, z0]); }
    P.sein(SE, -W, -3.3, W, -3.3, -1.5, H); P.sein(SE, W, NL, -W, NL, -1.5, H); P.sein(SE, C, L, -C, L, -1.5, H - 1.6);
    // the porch at the north east corner
    P.kast(SE, -10.6, -1.5, -40, -C, 3.6, -32.2); P.nel(KT, [-10.9, 3.5, -40.3], [-10.9, 3.5, -31.9], [-C, 5.4, -31.9], [-C, 5.4, -40.3]); P.kolm(SE, [-10.6, 3.6, -32.2], [-C, 3.6, -32.2], [-C, 5.4, -32.2]); P.kolm(SE, [-C, 3.6, -40], [-10.6, 3.6, -40], [-C, 5.4, -40]);
    if (!lahe) return;
    for (const s of [-1, 1]) { for (let i = 0; i < 5; i++) P.aken(s * W, 2, -6.8 - i * 5.6, s * H2, 1.4, 3.8); if (s > 0) P.aken(s * C, 1.6, -38, s * H2, 1.1, 2.8); P.kast(KV, Math.min(s * W, s * (W + .22)), H - .2, NL, Math.max(s * W, s * (W + .22)), H + .05, -3.3); }
    P.aken(-10.6, 1, -36, -H2, .9, 1.8); P.aken(0, 1.8, L, PI, 1.6, 3.4);
    P.kaar(KV, 1.2, 0, 0, 0, 2.9, 4.4, .03); P.kaar(SE, 1.2, 0, 0, 0, 2.4, 4.15, .05); P.kaar(RO, 1.2, 0, 0, 0, 1.9, 3.6, .08); P.ruut(0x1c2a20, 1.2, 0, 0, 0, .05, 3, .1); P.ruut(KU, 1.4, 1.1, 0, 0, .1, .1, .11);
    P.aken(1.2, 5.4, 0, 0, 1.2, 2.8);
  };
  const TUGI = []; for (const s of [-1, 1]) for (const z of [-9.6, -15.2, -20.8, -26.4, -32.4]) TUGI.push([Math.min(s * W, s * (W + .8)), z - .5, Math.max(s * W, s * (W + .8)), z + .5]);
  let MA;
  const pildid = K => {
    MA = K.tex(512, 512, g => {
      const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, t = (q, x, y, w, z, c) => { g.fillStyle = c; g.font = `bold ${z}px Georgia,serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, x, y, w); };
      F('#fff', 0, 0, 512, 512);
      F('#3a2418', 0, 0, 320, 400); for (const x of [30, 270]) F('#c9a03a', x, 30, 20, 340); const q = g.createLinearGradient(0, 40, 0, 360); q.addColorStop(0, '#4a5878'); q.addColorStop(1, '#2a2018'); F(q, 70, 40, 180, 320); g.fillStyle = '#e7c7a4'; g.beginPath(); g.arc(150, 130, 24, 0, 7); g.fill(); F('#8a5a2a', 120, 155, 62, 190); F('#3a2418', 194, 80, 8, 270); F('#3a2418', 178, 100, 40, 8); F('#e8f0f4', 100, 320, 130, 20);
      F('#2a1a10', 320, 0, 128, 180); F('#f1ebda', 328, 8, 112, 164); ['LAULUD', '41', '155', '9'].forEach((s, i) => t(s, 384, 34 + i * 40, 100, i ? 34 : 24, '#1d1a16'));
      F('#3a2a1c', 0, 400, 512, 80); t('RISTIJA JOHANNESE KIRIK', 256, 442, 496, 40, '#f0dca0');
    });
    MA.emissive = new T.Color(0xffffff); MA.emissiveMap = MA.map; MA.emissiveIntensity = .35;
  };
  const cell = (x, y, w, h) => [[(x + 1) / 512, 1 - (y + h - 1) / 512], [(x + w - 1) / 512, 1 - (y + h - 1) / 512], [(x + w - 1) / 512, 1 - (y + 1) / 512], [(x + 1) / 512, 1 - (y + 1) / 512]];
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8), hiljem = (K, s, f) => K.G?.hiljem?.(s, f);
  const teo = (K, id, x, z, label, fn, p, tegi, y = 0) => K.tegu({ id, x, z, y, r: 1.4, label, fn: () => { const n = K.o[id] = (K.o[id] || 0) + 1; fn(n, K.G); if (n == 1 && p) K.G.add(p, tegi); } });

  Koht({
    id: 'jarva_jaani_kirik', nimi: 'Järva-Jaani kirik', x: 65973, z: 41921, a: 4.886, r: 55, kaugus: 700, etak: [448466], takso: [65943, 41922, -3.03],
    valis(K) {
      const P = Pliiats(K), maa = (x, z) => K.G?.W?.ground ? K.G.W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      kere(P, 1);
      for (const [x0, z0, x1, z1] of TUGI) { P.kast(SE, x0, -1.5, z0, x1, 5.2, z1); P.kast(KT, x0 - .06, 5.2, z0 - .06, x1 + .06, 5.45, z1 + .06); K.takista(x0, -1, z0, x1, 5, z1); }
      for (let i = 0; i < 8; i++) { const a = .1 + i * .8, b = a + .8, h = (x, z) => [x, maa(x, z) + .04, z]; P.nel(0xa39a86, h(0, b), h(2.4, b), h(2.4, a), h(0, a)); }
      // the two gate posts of the churchyard
      for (const x of [-1.4, 3.8]) { const h = maa(x, 7); P.kast(0x9a9484, x - .35, h - .8, 6.65, x + .35, h + 1.6, 7.35); P.toru(KT, x, h + 1.6, 7, .55, 0, .6, 4, PI / 4); K.takista(x - .35, h - .8, 6.65, x + .35, h + 1.6, 7.35); }
      P.lopp();
      K.takista(-1.9, -2, -6.6, 4.3, TH, 0); K.takista(-W, -2, NL, W, H, -3.3); K.takista(-C, -2, L, C, H, NL); K.takista(-10.6, -2, -40, -C, 4, -32.2);
      K.pind(-.1, -.1, 2.5, 1.4, (x, z) => Math.max(maa(x, z), z < .7 ? .04 : -9));
      K.uks(1.2, .15, 0, { to: 'saal', label: 'Astu kirikusse', w: 1.9, y: Math.max(0, maa(1.2, 1)) });
    },
    kauge(K) { World.ground(65973, 41921); const P = Pliiats(K); kere(P, 0); P.lopp(); },
    sees: { saal: { h: 10, valgus: { taevas: 0xfff6e4, maa: 0x8a7a66 }, tee(K) {
      pildid(K); const P = Pliiats(K), o = K.o, S = K.mat(0xefeada, { emissive: 0x262420 }), w = 6, c = 4.8, z0 = -4.1, zk = NL, z1 = -42, Y = 7;
      const tk = (x0, a, x1, b, y1 = 5) => K.takista(x0, -1, a, x1, y1, b);
      K.pind(-w, zk, w, z0, 0); K.pind(-c, z1, c, zk, (x, z) => z < zk - 1.2 ? .34 : .17);
      for (let i = 0; i < 12; i++) P.lapik(i % 2 ? 0x86664a : 0x7f6044, -w + i * w / 6, zk, -w + (i + 1) * w / 6, z0, 0);
      P.lapik(0x2f5a40, -.8, zk, .8, z0, .012);
      for (const [a, b, y] of [[zk, zk - 1.2, .17], [zk - 1.2, z1, .34]]) { P.lapik(0xb9b2a2, -c, b, c, a, y); P.sein(0x9a9486, -c, a, c, a, y - .17, y); }
      P.sein(S, w, z0, -w, z0, 0, Y); P.sein(S, -w, z0, -w, zk, 0, Y); P.sein(S, w, zk, w, z0, 0, Y);
      P.sein(S, -c, zk, -c, z1, 0, Y); P.sein(S, c, z1, c, zk, 0, Y); P.sein(S, -c, z1, c, z1, 0, Y);
      for (const s of [-1, 1]) P.sein(S, s < 0 ? -w : c, zk, s < 0 ? -c : w, zk, 0, Y);
      for (let i = 0; i < 8; i++) { const p = i => [-Math.cos(i / 8 * PI) * c, 3.6 + Math.sin(i / 8 * PI) * 2.6], [ax, ay] = p(i), [bx, by] = p(i + 1); P.nel(S, [ax, ay, zk], [bx, by, zk], [bx, Y + 2, zk], [ax, Y + 2, zk]); P.nel(KV, [ax, ay, zk + .02], [ax * .91, ay - .3, zk + .02], [bx * .91, by - .3, zk + .02], [bx, by, zk + .02]); }
      tk(-w - .5, zk - .2, -w, z0); tk(w, zk - .2, w + .5, z0); tk(-w, z0, w, z0 + .5); tk(-c - .5, z1, -c, zk); tk(c, z1, c + .5, zk); tk(-c, z1 - .5, c, z1); tk(-w, zk - .25, -c, zk + .05); tk(c, zk - .25, w, zk + .05);
      for (const s of [-1, 1]) { for (let i = 0; i < 5; i++) P.aken(s * w, 2, -6.8 - i * 5.6, -s * H2, 1.4, 3.6, 0xbcd4e4); P.aken(s * c, 1.6, -38, -s * H2, 1.1, 2.8, s > 0 ? 0xd8b868 : 0xbcd4e4); }
      // a vault of planks over nave and chancel
      for (const [x, a, b] of [[w, zk, z0], [c, z1, zk]]) { const p = i => { const q = PI - i / 8 * PI; return [Math.cos(q) * x, Y + Math.sin(q) * 2]; };
        for (let i = 0; i < 8; i++) { const [ax, ay] = p(i), [bx, by] = p(i + 1); P.nel(i % 2 ? 0xcab48c : 0xc0a880, [ax, ay, b], [ax, ay, a], [bx, by, a], [bx, by, b]); P.kolm(S, [ax, ay, b], [bx, by, b], [0, Y, b]); P.kolm(S, [bx, by, a], [ax, ay, a], [0, Y, a]); for (let z = b - .4; z > a + .4; z -= 4.4) P.nel(TU, [ax, ay - .12, z + .12], [ax, ay - .12, z - .12], [bx, by - .12, z - .12], [bx, by - .12, z + .12]); } }
      P.kaar(KV, 0, 0, z0, PI, 2.4, 3.7, .03); P.kaar(RO, 0, 0, z0, PI, 1.9, 3.4, .06); K.uks(0, z0 - .12, PI, { to: null, label: 'Mine välja', w: 2 });
      const pk = []; for (let i = 0; i < 16; i++) for (const s of [-1, 1]) pk.push([s * 2.85, -7.6 - i * 1.45, PI]);
      K.kobar('kirikupink', pk, { w: 3.8, col: 0x8a6a42 }); K.iste(1.9, -10.5, PI, { h: .45 }); K.iste(-1.9, -7.6, PI, { h: .45 });
      const az = z1 + 1.3; P.kast(VA, -1.3, .34, az - .45, 1.3, 1.35, az + .35); P.ruut(0x2f5a40, 0, .6, az + .35, 0, .9, .75, .02); P.ruut(KU, 0, .75, az + .35, 0, .1, .5, .03); P.ruut(KU, 0, 1, az + .35, 0, .35, .1, .035); tk(-1.4, z1, 1.4, az + .45, 1.6);
      // the baroque altar wall: black wood, gilt columns
      P.kast(TU, -2.4, 1.4, z1, 2.4, 5.4, z1 + .14); P.nel(MA, [-1.15, 1.9, z1 + .16], [1.15, 1.9, z1 + .16], [1.15, 4.8, z1 + .16], [-1.15, 4.8, z1 + .16], cell(0, 0, 320, 400)); P.kast(KU, -2.6, 5.4, z1, 2.6, 5.65, z1 + .3); P.kast(TU, -1, 5.65, z1, 1, 6.7, z1 + .14); P.kolm(KU, [-1.2, 6.7, z1 + .2], [1.2, 6.7, z1 + .2], [0, 7.6, z1 + .2]);
      for (const s of [-1, 1]) { for (const x of [1.45, 2.15]) P.toru(KU, s * x, 1.5, z1 + .3, .12, .1, 3.8, 8); P.toru(KU, s * 2.7, 3, z1 + .1, .05, .45, 1.2, 5); P.toru(KU, s, 1.35, az, .09, .05, .3, 6); P.toru(0xfff0c0, s, 1.65, az, .035, .035, .3, 5); P.toru(0xffd060, s, 1.95, az, .045, 0, .13, 5); }
      for (const s of [-1, 1]) { P.kast(TU, Math.min(s * .9, s * 4.4), .95, zk - 1.35, Math.max(s * .9, s * 4.4), 1.05, zk - 1.25); for (let x = 1; x < 4.4; x += .45) P.toru(VA, s * x, .17, zk - 1.3, .05, .05, .8, 5); tk(Math.min(s * .9, s * 4.4), zk - 1.4, Math.max(s * .9, s * 4.4), zk - 1.2, 1.2); }
      { const x = -c - .4, z = zk + 1.2; P.toru(TU, x, 0, z, .22, .18, 1.3, 7); P.toru(KU, x, 1.3, z, .4, .7, .4, 8, PI / 8); P.toru(TU, x, 1.7, z, .7, .7, 1, 8, PI / 8); P.toru(KU, x, 2.7, z, .76, .76, .1, 8, PI / 8); for (let i = 0; i < 8; i++) P.toru(KU, x + Math.sin(i * PI / 4 + PI / 8) * .68, 1.7, z + Math.cos(i * PI / 4 + PI / 8) * .68, .05, .05, 1, 5); P.toru(TU, x, 4.3, z, .95, .2, .5, 8, PI / 8); P.kast(TU, x - .3, 1.7, zk, x + .3, 4.4, zk + .12); P.kast(TU, x - .08, 4.3, zk, x + .08, 4.42, z - .4); K.ring(x, z, .75, 0, 3); }
      P.nel(MA, [c + .25, 1.6, zk + .05], [c + .9, 1.6, zk + .05], [c + .9, 2.5, zk + .05], [c + .25, 2.5, zk + .05], cell(320, 0, 128, 180));
      P.nel(MA, [1.9, 4.2, z0 - .04], [-1.9, 4.2, z0 - .04], [-1.9, 4.7, z0 - .04], [1.9, 4.7, z0 - .04], cell(0, 400, 512, 80));
      const kx = -w + .6, kz = -6.2; P.toru(0x2c2c30, kx, 0, kz, .06, .06, 1, 6); P.toru(0x2c2c30, kx, 1, kz, .38, .38, .05, 10); for (let i = 0; i < 6; i++) P.toru(VA, kx + Math.sin(i) * .24, 1.05, kz + Math.cos(i) * .24, .03, .03, .14, 5); K.ring(kx, kz, .4, 0, 1.2);
      P.kast(TU, 1.6, 0, z0 - .55, 2.05, 1.05, z0 - .15); P.kast(KU, 1.73, 1.05, z0 - .42, 1.92, 1.07, z0 - .28); tk(1.6, z0 - .55, 2.05, z0, 1.2);
      const ox = w - .55, oz = -6.4; P.kast(0x6a3f22, ox - .4, 0, oz - .9, ox + .5, 1.15, oz + .9); P.kast(0x6a3f22, ox + .2, 1.15, oz - .9, ox + .5, 1.7, oz + .9); P.kast(VA, ox - .58, .8, oz - .7, ox - .4, .86, oz + .7); for (let i = 0; i < 9; i++) P.toru(0xc4ccd2, ox + .3, 1.7, oz - .64 + i * .16, .06, .06, .8 + (4 - Math.abs(i - 4)) * .2, 6); tk(ox - .6, oz - .95, w, oz + .95, 2);
      P.lopp();
      const koos = new T.Group(), osa = (geo, m, y) => koos.add(K.mesh(geo, m, 0, y, 0)); osa(new T.CylinderGeometry(.03, .03, Y - 1.4, 5), K.mat(0xc8b184), (Y + 1.4) / 2); osa(new T.CylinderGeometry(.07, .07, .5, 8), K.mat(0x8a3a2e), 1.35); koos.position.set(-w + 1.4, 0, z0 - .6); K.g.add(koos); K.lahti(koos);
      const leek = new T.Mesh(new T.ConeGeometry(.04, .13, 5), new T.MeshBasicMaterial({ color: 0xffd060 })); leek.position.set(kx + .24, 1.26, kz); leek.visible = !!o.kuunal; K.g.add(leek); K.lahti(leek);
      let kiigub = 0; K.tick((dt, t) => { kiigub = Math.max(0, kiigub - dt); koos.position.y = kiigub ? -Math.abs(Math.sin(t * 3.4)) * .4 : 0; if (leek.visible) leek.scale.y = 1 + Math.sin(t * 5) * .1; });
      const opet = K.inimene({ x: 2.4, z: zk + 1.7, a: -.4, nimi: 'õpetaja Mihkel', pose: 'seisab', jutt: ['tere, astu julgelt', 'torn tuli alles hiljem', 'kantsel on tornist vanem', 'alevi serval on rahu', 'kingi pühi, piisab'], look: { top: 0x141418, hair: 0x6a5a4a, age: 48 } });
      teo(K, 'kell', -w + 1.4, z0 - 1.4, 'Tõmba kellaköit', (n, g) => { kiigub = 3; for (let i = 0; i < 3; i++) hiljem(K, i * 1.1, () => heli(K, 'kell')); g.say(g.P, ['BIMM... BAMM', 'terve alev kuuleb'][(n - 1) % 2], 2.4); }, 80, 'lõid Jaani kella');
      teo(K, 'kuunal', kx + .8, kz, 'Süüta küünal', (n, g) => { leek.visible = true; o.kuunal = 1; heli(K, 'sammud'); g.say(g.P, K.pick(['poiste eest', 'et opel peaks']), 2.4); }, 40, 'süütasid küünla');
      teo(K, 'karp', 1.8, z0 - 1.1, 'Pane euro karpi', (n, g) => { if (!g.maksa?.(1)) return g.say(g.P, 'tasku on tühi', 2); heli(K, 'klirin'); g.say(opet, 'aitäh sulle', 2); }, 40, 'toetasid katust');
      teo(K, 'orel', ox - 1.1, oz, 'Vajuta orelit', (n, g) => { for (const s of [0, 1.3]) hiljem(K, s, () => heli(K, 'orel')); g.say(opet, n > 1 ? 'jälle see sõrm' : 'peaaegu koraal', 2.4); }, 60, 'mängisid orelit');
      teo(K, 'altar', 0, zk - .5, 'Vaata altarit', (n, g) => g.say(g.P, ['kuld ja must puu', 'inglid on veidi paksud'][(n - 1) % 2], 2.6), 30, 'vaatasid altarit', .17);
      teo(K, 'kantsel', -c + 1, zk + 1.7, 'Uuri kantslit', (n, g) => g.say(opet, ['aastast 1648', 'sinna ei roni', 'vanem kui su opel'][(n - 1) % 3], 2.4), 30, 'uurisid kantslit');
      K.valgus(0, 6, -13, 0xfff0d8, 12, 24); K.valgus(0, 6, -26, 0xfff0d8, 10, 20); K.valgus(0, 5, zk - 3, 0xfff0d8, 8, 14);
    } } }, tapp: []
  });
}
