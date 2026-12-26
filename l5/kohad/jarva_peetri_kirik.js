// Järva-Peetri Püha Peetruse kirik: the big grey limestone church among the fields, a massive west tower with a very tall spire and four little corner spires, buttresses and pointed windows; inside white walls, two rows of pillars with pointed arches, a tall chancel arch. A quiet place. Frame: the west front, +z out, +x south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, SE = 0xaaa696, KT = 0x55595c, VA = 0xeeeade, TU = 0x4a2e1c, KU = 0xc9a03a, KV = 0xd8d4c6;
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
    const teravik = (m, x, y, z, a, w, h, d = .05) => { const l = [[-w / 2, 0], [w / 2, 0]], k = w * .8; for (let i = 0; i <= 8; i++) { const c = Math.cos(i / 8 * PI); l.push([c * w / 2, h - k + (1 - Math.abs(c)) ** .7 * k]); } lame(m, x, y, z, a, l, d); };
    const aken = (x, y, z, a, w, h, klaas = 0x35475a, raam = KV) => { teravik(raam, x, y - .14, z, a, w + .34, h + .4, .03); teravik(klaas, x, y, z, a, w, h, .06); ruut(raam, x, y, z, a, .08, h - .1, .08); for (let j = 1; j * .9 < h - w * .8; j++) ruut(raam, x, y + j * .9, z, a, w, .07, .09); };
    const lopp = () => { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } B.clear(); };
    return { kolm, nel, sein, lapik, kast, toru, ruut, teravik, aken, lopp };
  };
  // nave half width, chancel half width, end, eaves, ridge, tower height
  const W = 11.2, C = 6.2, L = -47.2, H = 9.4, RH = 17, TH = 27, NL = -37;
  const kere = (P, lahe) => {
    P.kast(SE, -4.4, -1.5, -9.4, 5, TH, 0);
    if (lahe) for (const y of [H + .3, TH * .72, TH - .3]) P.kast(KV, -4.6, y, -9.6, 5.2, y + .3, .2);
    for (const [a, x, z] of [[0, .3, .01], [H2, 5.02, -4.7], [-H2, -4.42, -4.7], [PI, .3, -9.42]]) { for (const d of [-1.3, 1.3]) P.aken(x + d * Math.cos(a), TH - 5.2, z - d * Math.sin(a), a, 1.5, 4, TU); if (lahe) { P.teravik(VA, x, TH - 7.4, z, a, 1.7, 1.7, .05); P.ruut(TU, x, TH - 6.6, z, a, .1, .65, .09); P.ruut(TU, x, TH - 6.6, z, a, .45, .1, .1); P.aken(x, TH * .45, z, a, .9, 2.6); } }
    P.toru(KT, .3, TH, -4.7, 5 * Math.SQRT2, 4.4, 3, 4, PI / 4); P.toru(KT, .3, TH + 2.2, -4.7, 4.5, 0, 30, 8, PI / 8);
    for (const x of [-3.6, 4.2]) for (const z of [-8.6, -.8]) P.toru(KT, x, TH, z, .8, 0, 6.5, 4, PI / 4);
    if (lahe) { P.toru(KU, .3, TH + 31.6, -4.7, .4, .4, .7, 6); P.kast(KU, .2, TH + 32, -4.8, .4, TH + 34.6, -4.6); P.kast(KU, -.4, TH + 33.6, -4.76, 1, TH + 33.8, -4.64); }
    for (const [w, z0, z1, h, r, ov] of [[W, NL, -8.5, H, RH, .4], [C, L, NL, H - .7, RH - 3.4, .3]]) { const e = h - ov * (r - h) / w; P.sein(SE, w, z1, w, z0, -1.5, h); P.sein(SE, -w, z0, -w, z1, -1.5, h); P.nel(KT, [w + ov, e, z1 + .1], [w + ov, e, z0 - .1], [0, r, z0 - .1], [0, r, z1 + .1]); P.nel(KT, [-w - ov, e, z0 - .1], [-w - ov, e, z1 + .1], [0, r, z1 + .1], [0, r, z0 - .1]); P.kolm(SE, [-w, h, z1], [w, h, z1], [0, r, z1]); P.kolm(SE, [w, h, z0], [-w, h, z0], [0, r, z0]); }
    P.sein(SE, -W, -8.5, W, -8.5, -1.5, H); P.sein(SE, W, NL, -W, NL, -1.5, H); P.sein(SE, C, L, -C, L, -1.5, H - .7);
    if (!lahe) return;
    for (const s of [-1, 1]) { for (let i = 0; i < 4; i++) P.aken(s * W, 2, -12.6 - i * 7.1, s * H2, 1.7, 6); P.aken(s * C, 2, -42, s * H2, 1.5, 5.2); }
    P.aken(0, 2.2, L, PI, 2, 5.6);
    P.teravik(KV, .3, 0, 0, 0, 3.6, 5.8, .03); P.teravik(SE, .3, 0, 0, 0, 3.1, 5.5, .05); P.teravik(TU, .3, 0, 0, 0, 2.4, 4.8, .08); P.ruut(0x2a1a10, .3, 0, 0, 0, .06, 4, .1); P.ruut(KU, .55, 1.15, 0, 0, .12, .12, .11);
    P.aken(.3, 7.4, 0, 0, 1.6, 3.8);
  };
  // buttresses: on the sides of the nave and at its corners
  const TUGI = []; for (const s of [-1, 1]) for (const z of [-9, -16.1, -23.2, -30.3, -36.5]) TUGI.push([Math.min(s * W, s * (W + 1)), z - .55, Math.max(s * W, s * (W + 1)), z + .55]);
  let MA;
  const pildid = K => {
    MA = K.tex(512, 512, g => {
      const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, t = (q, x, y, w, z, c) => { g.fillStyle = c; g.font = `bold ${z}px Georgia,serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, x, y, w); };
      F('#fff', 0, 0, 512, 512);
      const q = g.createLinearGradient(0, 0, 0, 400); q.addColorStop(0, '#d8a860'); q.addColorStop(.4, '#6a4a52'); q.addColorStop(1, '#1c1820'); F(q, 0, 0, 320, 400);
      F('#3a2418', 150, 60, 20, 300); F('#3a2418', 80, 120, 160, 20); F('#e7c7a4', 148, 138, 24, 130); F('#e7c7a4', 90, 130, 140, 10); g.fillStyle = '#e7c7a4'; g.beginPath(); g.arc(160, 108, 16, 0, 7); g.fill(); F('#f2ece0', 142, 228, 36, 34);
      F('#2a1a10', 320, 0, 128, 180); F('#f1ebda', 328, 8, 112, 164); ['LAULUD', '8', '96', '210'].forEach((s, i) => t(s, 384, 34 + i * 40, 100, i ? 34 : 24, '#1d1a16'));
      F('#3a2a1c', 0, 400, 512, 80); t('PEETRI KIRIK', 256, 442, 496, 46, '#f0dca0');
    });
    MA.emissive = new T.Color(0xffffff); MA.emissiveMap = MA.map; MA.emissiveIntensity = .35;
  };
  const cell = (x, y, w, h) => [[(x + 1) / 512, 1 - (y + h - 1) / 512], [(x + w - 1) / 512, 1 - (y + h - 1) / 512], [(x + w - 1) / 512, 1 - (y + 1) / 512], [(x + 1) / 512, 1 - (y + 1) / 512]];
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8), hiljem = (K, s, f) => K.G?.hiljem?.(s, f);
  const teo = (K, id, x, z, label, fn, p, tegi, y = 0) => K.tegu({ id, x, z, y, r: 1.4, label, fn: () => { const n = K.o[id] = (K.o[id] || 0) + 1; fn(n, K.G); if (n == 1 && p) K.G.add(p, tegi); } });

  Koht({
    id: 'jarva_peetri_kirik', nimi: 'Järva-Peetri kirik', x: 63639.3, z: 52832.6, a: 4.755, r: 60, kaugus: 900, etak: [494532], takso: [63606, 52827, 0],
    valis(K) {
      const P = Pliiats(K), maa = (x, z) => K.G?.W?.ground ? K.G.W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      kere(P, 1);
      for (const [x0, z0, x1, z1] of TUGI) { P.kast(SE, x0, -1.5, z0, x1, 6.8, z1); P.kast(KV, x0 - .06, 6.8, z0 - .06, x1 + .06, 7.1, z1 + .06); K.takista(x0, -1, z0, x1, 6, z1); }
      for (let i = 0; i < 8; i++) { const a = .1 + i * .8, b = a + .8, h = (x, z) => [x, maa(x, z) + .04, z]; P.nel(0xa39a86, h(-1.2, b), h(1.8, b), h(1.8, a), h(-1.2, a)); }
      P.lopp();
      K.takista(-4.4, -2, -9.4, 5, TH, 0); K.takista(-W, -2, NL, W, H, -8.5); K.takista(-C, -2, L, C, H, NL);
      K.pind(-1.1, -.1, 1.7, 1.4, (x, z) => Math.max(maa(x, z), z < .7 ? .04 : -9));
      K.uks(.3, .15, 0, { to: 'saal', label: 'Astu kirikusse', w: 2.4, y: Math.max(0, maa(.3, 1)) });
    },
    kauge(K) { World.ground(63639.3, 52832.6); const P = Pliiats(K); kere(P, 0); P.lopp(); },
    sees: { saal: { h: 11, valgus: { taevas: 0xfff6e4, maa: 0x8a7a66 }, tee(K) {
      pildid(K); const P = Pliiats(K), o = K.o, S = K.mat(VA, { emissive: 0x262420 }), w = 10.4, c = 5.4, z0 = -10.2, zk = NL, z1 = -46.2, Y = 10, TM = 0x5a3a24, PX = 4.6;
      const tk = (x0, a, x1, b, y1 = 5) => K.takista(x0, -1, a, x1, y1, b);
      K.pind(-w, zk, w, z0, 0); K.pind(-c, z1, c, zk, (x, z) => z < zk - 1.2 ? .34 : .17);
      for (let i = 0; i < 16; i++) P.lapik(i % 2 ? 0x77706a : 0x6c6660, -w + i * w / 8, zk, -w + (i + 1) * w / 8, z0, 0);
      P.lapik(0x6a2426, -.8, zk, .8, z0, .012);
      for (const [a, b, y] of [[zk, zk - 1.2, .17], [zk - 1.2, z1, .34]]) { P.lapik(0xb9b2a2, -c, b, c, a, y); P.sein(0x9a9486, -c, a, c, a, y - .17, y); }
      P.sein(S, w, z0, -w, z0, 0, Y); P.sein(S, -w, z0, -w, zk, 0, Y); P.sein(S, w, zk, w, z0, 0, Y);
      P.sein(S, -c, zk, -c, z1, 0, Y); P.sein(S, c, z1, c, zk, 0, Y); P.sein(S, -c, z1, c, z1, 0, Y);
      for (const s of [-1, 1]) P.sein(S, s < 0 ? -w : c, zk, s < 0 ? -c : w, zk, 0, Y);
      // the tall pointed chancel arch
      for (let i = 0; i < 8; i++) { const p = i => { const k = -Math.cos(i / 8 * PI); return [k * c, 6 + (1 - Math.abs(k)) ** .7 * 3.4]; }, [ax, ay] = p(i), [bx, by] = p(i + 1); P.nel(S, [ax, ay, zk], [bx, by, zk], [bx, Y, zk], [ax, Y, zk]); P.nel(0x9a9486, [ax, ay, zk + .02], [ax * .91, ay - .35, zk + .02], [bx * .91, by - .35, zk + .02], [bx, by, zk + .02]); }
      tk(-w - .5, zk - .2, -w, z0); tk(w, zk - .2, w + .5, z0); tk(-w, z0, w, z0 + .5); tk(-c - .5, z1, -c, zk); tk(c, z1, c + .5, zk); tk(-c, z1 - .5, c, z1); tk(-w, zk - .25, -c, zk + .05); tk(c, zk - .25, w, zk + .05);
      for (const s of [-1, 1]) { for (let i = 0; i < 4; i++) P.aken(s * w, 2, -12.6 - i * 7.1, -s * H2, 1.7, 5.6, 0xbcd4e4, 0x9a9486); P.aken(s * c, 2, -42, -s * H2, 1.5, 5, s > 0 ? 0xd8b868 : 0xbcd4e4, 0x9a9486); }
      // two rows of pillars with pointed arches, a wooden ceiling above
      for (const x of [-PX, PX]) for (let i = 0; i < 5; i++) {
        const z = -13 - i * 5.3; P.toru(0xe6e2d6, x, 0, z, .5, .45, 6.2, 8, PI / 8); P.toru(0xbdb6a4, x, 6.2, z, .5, .75, .4, 8, PI / 8); P.toru(0xbdb6a4, x, 0, z, .68, .55, .5, 8, PI / 8); K.ring(x, z, .6, -1, 6);
        if (i < 4) for (let j = 0; j < 8; j++) { const p = j => [z - 5.3 * j / 8, 6.6 + Math.sin(j / 8 * PI) ** .7 * 2.2], [az, ay] = p(j), [bz, by] = p(j + 1); P.nel(S, [x + .3, ay, az], [x + .3, by, bz], [x + .3, Y, bz], [x + .3, Y, az]); P.nel(S, [x - .3, by, bz], [x - .3, ay, az], [x - .3, Y, az], [x - .3, Y, bz]); P.nel(0xbdb6a4, [x - .3, ay, az], [x + .3, ay, az], [x + .3, by, bz], [x - .3, by, bz]); }
      }
      for (const [x, a, b] of [[w, zk, z0], [c, z1, zk]]) { P.nel(0xe4dccb, [-x, Y, a], [x, Y, a], [x, Y, b], [-x, Y, b]); for (let z = b - 1; z > a; z -= 3.6) P.kast(0x8a7a66, -x, Y - .3, z - .15, x, Y - .01, z + .15); }
      P.teravik(0x9a9486, 0, 0, z0, PI, 3.1, 4.6, .03); P.teravik(TU, 0, 0, z0, PI, 2.5, 4.2, .06); K.uks(0, z0 - .12, PI, { to: null, label: 'Mine välja', w: 2.4 });
      const pk = []; for (let i = 0; i < 14; i++) for (const s of [-1, 1]) pk.push([s * 2.4, -13.6 - i * 1.5, PI]);
      K.kobar('kirikupink', pk, { w: 2.9, col: 0x6a4a30 }); K.iste(1.7, -16.6, PI, { h: .45 }); K.iste(-1.7, -13.6, PI, { h: .45 });
      const az = z1 + 1.3; P.kast(0xf2efe6, -1.3, .34, az - .45, 1.3, 1.35, az + .35); P.ruut(0x8a2430, 0, .6, az + .35, 0, .9, .75, .02); P.ruut(KU, 0, .75, az + .35, 0, .1, .5, .03); P.ruut(KU, 0, 1, az + .35, 0, .35, .1, .035); tk(-1.4, z1, 1.4, az + .45, 1.6);
      P.kast(TM, -2, 1.4, z1, 2, 6.2, z1 + .14); P.nel(MA, [-1.4, 2, z1 + .16], [1.4, 2, z1 + .16], [1.4, 5.5, z1 + .16], [-1.4, 5.5, z1 + .16], cell(0, 0, 320, 400)); P.kast(KU, -2.2, 6.2, z1, 2.2, 6.45, z1 + .3); P.kolm(TM, [-1.2, 6.45, z1 + .2], [1.2, 6.45, z1 + .2], [0, 8.4, z1 + .2]);
      for (const s of [-1, 1]) { P.toru(KU, s, 1.35, az, .09, .05, .3, 6); P.toru(0xfff0c0, s, 1.65, az, .035, .035, .3, 5); P.toru(0xffd060, s, 1.95, az, .045, 0, .13, 5); P.toru(TM, s * 2.4, .34, z1 + .35, .18, .15, 5.6, 8); }
      for (const s of [-1, 1]) { P.kast(TU, Math.min(s * .9, s * 5), .95, zk - 1.35, Math.max(s * .9, s * 5), 1.05, zk - 1.25); for (let x = 1; x < 5; x += .5) P.toru(0xe8e2d0, s * x, .17, zk - 1.3, .05, .05, .8, 5); tk(Math.min(s * .9, s * 5), zk - 1.4, Math.max(s * .9, s * 5), zk - 1.2, 1.2); }
      { const x = -c - .9, z = zk + 1.2; P.toru(TU, x, 0, z, .25, .2, 1.3, 7); P.toru(TM, x, 1.3, z, .45, .75, .4, 8, PI / 8); P.toru(TM, x, 1.7, z, .75, .75, 1, 8, PI / 8); P.toru(KU, x, 2.7, z, .82, .82, .1, 8, PI / 8); P.toru(TM, x, 4.3, z, .95, .2, .5, 8, PI / 8); P.kast(TM, x - .3, 1.7, zk, x + .3, 4.4, zk + .12); P.kast(TM, x - .08, 4.3, zk, x + .08, 4.42, z - .4); K.ring(x, z, .8, 0, 3); }
      P.nel(MA, [c + .4, 1.6, zk + .05], [c + 1.05, 1.6, zk + .05], [c + 1.05, 2.5, zk + .05], [c + .4, 2.5, zk + .05], cell(320, 0, 128, 180));
      P.nel(MA, [1.8, 5, z0 - .04], [-1.8, 5, z0 - .04], [-1.8, 5.55, z0 - .04], [1.8, 5.55, z0 - .04], cell(0, 400, 512, 80));
      const kx = -w + .7, kz = z0 - 2; P.toru(0x2c2c30, kx, 0, kz, .06, .06, 1, 6); P.toru(0x2c2c30, kx, 1, kz, .38, .38, .05, 10); for (let i = 0; i < 6; i++) P.toru(0xf4eede, kx + Math.sin(i) * .24, 1.05, kz + Math.cos(i) * .24, .03, .03, .14, 5); K.ring(kx, kz, .4, 0, 1.2);
      P.kast(TU, 1.6, 0, z0 - .55, 2.05, 1.05, z0 - .15); P.kast(KU, 1.73, 1.05, z0 - .42, 1.92, 1.07, z0 - .28); tk(1.6, z0 - .55, 2.05, z0, 1.2);
      P.lopp();
      const koos = new T.Group(), osa = (geo, m, y) => koos.add(K.mesh(geo, m, 0, y, 0)); osa(new T.CylinderGeometry(.03, .03, Y - 1.4, 5), K.mat(0xc8b184), (Y + 1.4) / 2); osa(new T.CylinderGeometry(.07, .07, .5, 8), K.mat(0x8a3a2e), 1.35); koos.position.set(-w + 2.4, 0, z0 - .6); K.g.add(koos); K.lahti(koos);
      const leek = new T.Mesh(new T.ConeGeometry(.04, .13, 5), new T.MeshBasicMaterial({ color: 0xffd060 })); leek.position.set(kx + .24, 1.26, kz); leek.visible = !!o.kuunal; K.g.add(leek); K.lahti(leek);
      let kiigub = 0; K.tick((dt, t) => { kiigub = Math.max(0, kiigub - dt); koos.position.y = kiigub ? -Math.abs(Math.sin(t * 3.4)) * .4 : 0; if (leek.visible) leek.scale.y = 1 + Math.sin(t * 5) * .1; });
      const memm = K.inimene({ x: -3, z: zk + 2.2, a: .3, nimi: 'kirikumemm Alma', pose: 'seisab', jutt: ['siin ollakse tasa', 'torn on maal kõrgeim', 'sambad hoiavad kõik', 'istu ja kuula', 'kärbes ka vait'], look: { top: 0x3a3450, hair: 0xe0e0e0, female: 1, glasses: 1, age: 79 } });
      teo(K, 'kell', -w + 2.4, z0 - 1.4, 'Tõmba kellaköit', (n, g) => { kiigub = 3; for (let i = 0; i < 3; i++) hiljem(K, i * 1.1, () => heli(K, 'kell')); g.say(g.P, ['BIMM... BAMM', 'kostab üle põldude'][(n - 1) % 2], 2.4); }, 80, 'lõid Peetri kella');
      teo(K, 'kuunal', kx + .8, kz, 'Süüta küünal', (n, g) => { leek.visible = true; o.kuunal = 1; heli(K, 'sammud'); g.say(g.P, K.pick(['poiste eest', 'vaikselt põleb']), 2.4); }, 40, 'süütasid küünla');
      teo(K, 'karp', 1.8, z0 - 1.1, 'Pane euro karpi', (n, g) => { if (!g.maksa?.(1)) return g.say(g.P, 'tasku on tühi', 2); heli(K, 'klirin'); g.say(g.P, 'katuse jaoks', 2); }, 40, 'toetasid katust');
      teo(K, 'altar', 0, zk - .5, 'Vaata altarimaali', (n, g) => g.say(g.P, ['keegi vaatab taevasse', 'väga vaikne pilt'][(n - 1) % 2], 2.6), 30, 'vaatasid altarit', .17);
      teo(K, 'vaikus', 7.5, -20, 'Kuula vaikust', (n, g) => g.say(g.P, ['...', 'kuulen oma südant', 'telefon vait, hea'][(n - 1) % 3], 3), 60, 'olid korraks vait');
      teo(K, 'sambad', -PX - 1.4, -13, 'Loe sambaid', (n, g) => g.say(n > 2 ? memm : g.P, ['kümme. vist', 'ikka kümme', 'jah, kümme'][Math.min(2, n - 1)], 2.4), 30, 'lugesid sambad üle');
      K.valgus(0, 8, -20, 0xfff0d8, 13, 26); K.valgus(0, 8, -32, 0xfff0d8, 11, 22); K.valgus(0, 6, zk - 4, 0xfff0d8, 8, 14);
    } } }, tapp: []
  });
}
