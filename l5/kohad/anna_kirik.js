// Anna kirik (1776-80): the little white country church by the road, red roof, square west tower with a thin shingled spire, a low apse; inside pale blue pews, a board ceiling and the altar picture of a sinking man calling for help. Frame: the west front, +z out, +x south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, SE = 0xe6e0d2, KT = 0xa04a34, VA = 0xf2efe6, TU = 0x4a2e1c, KU = 0xc9a03a, KL = 0x35475a, SIN = 0x8aa4b8;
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
    const aken = (x, y, z, a, w, h, klaas = KL, raam = VA) => { kaar(raam, x, y - .14, z, a, w + .3, h + .3, .03); kaar(klaas, x, y, z, a, w, h, .06); ruut(raam, x, y, z, a, .07, h - .05, .08); for (let j = 1; j * .8 < h - w / 2; j++) ruut(raam, x, y + j * .8, z, a, w, .06, .09); };
    const lopp = () => { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } B.clear(); };
    return { kolm, nel, sein, lapik, kast, toru, ruut, kaar, aken, lopp };
  };
  const W = 6.4, C = 4.2, HZ = -27.4, L = -30.4, H = 5.8, RH = 10.2, TH = 14;
  const A = [[-C, HZ], [-C / 2, L], [C / 2, L], [C, HZ]];
  const kere = (P, lahe) => {
    P.kast(SE, -3.1, -1.5, -6.2, 3.1, TH, 0);
    if (lahe) for (const y of [H + .2, TH - .25]) P.kast(0xbfb8a6, -3.3, y, -6.4, 3.3, y + .25, .2);
    for (const [a, x, z] of [[0, 0, .01], [H2, 3.12, -3.1], [-H2, -3.12, -3.1], [PI, 0, -6.22]]) P.aken(x, TH - 3.4, z, a, 1.5, 2.6, TU);
    P.toru(KT, 0, TH, -3.1, 3.45 * Math.SQRT2, 2.2 * Math.SQRT2, 1.6, 4, PI / 4); P.toru(0x8a7660, 0, TH + 1.6, -3.1, 2.2 * Math.SQRT2, 0, 14, 4, PI / 4);
    P.toru(KU, 0, TH + 15.2, -3.1, .25, .25, .4, 6); P.kast(KU, -.07, TH + 15.4, -3.17, .07, TH + 17, -3.03); P.kast(KU, -.45, TH + 16.4, -3.16, .45, TH + 16.54, -3.04);
    for (const s of [-1, 1]) { const z0 = s > 0 ? -2.8 : -24.5, z1 = s > 0 ? -24.5 : -2.8; P.sein(SE, s * W, z0, s * W, z1, -1.5, H); P.sein(SE, s * C, s > 0 ? -24.5 : HZ, s * C, s > 0 ? HZ : -24.5, -1.5, H - .5); }
    P.sein(SE, -W, -2.8, W, -2.8, -1.5, H); P.sein(SE, W, -24.5, -W, -24.5, -1.5, H);
    for (const [w, z0, z1, y, r] of [[W, -24.5, -2.8, H, RH], [C, HZ, -24.5, H - .5, RH - 1.6]]) { const e = y - .35 * (r - y) / w; P.nel(KT, [w + .35, e, z1 + .1], [w + .35, e, z0 - .1], [0, r, z0 - .1], [0, r, z1 + .1]); P.nel(KT, [-w - .35, e, z0 - .1], [-w - .35, e, z1 + .1], [0, r, z1 + .1], [0, r, z0 - .1]); P.kolm(SE, [-w, y, z1], [w, y, z1], [0, r, z1]); P.kolm(SE, [w, y, z0], [-w, y, z0], [0, r, z0]); }
    for (let i = 0; i < 3; i++) { const [ax, az] = A[i], [bx, bz] = A[i + 1]; P.sein(SE, bx, bz, ax, az, -1.5, H - .5); P.kolm(KT, [bx, H - .6, bz], [ax, H - .6, az], [0, RH - 1.6, HZ]); }
    if (!lahe) return;
    for (const s of [-1, 1]) { for (let i = 0; i < 4; i++) P.aken(s * W, 1.8, -5.6 - i * 5.3, s * H2, 1.2, 2.8); P.aken(s * C, 1.7, -26, s * H2, 1, 2.4); P.kast(0xbfb8a6, Math.min(s * W, s * (W + .22)), H - .2, -24.5, Math.max(s * W, s * (W + .22)), H + .05, -2.8); }
    P.aken(0, 1.7, L, PI, 1.2, 2.6);
    P.kaar(0xbfb8a6, 0, 0, 0, 0, 2.6, 3.9, .03); P.kaar(SE, 0, 0, 0, 0, 2.2, 3.65, .05); P.kaar(0x5a3a24, 0, 0, 0, 0, 1.7, 3.2, .08); P.ruut(TU, 0, 0, 0, 0, .05, 2.6, .1); P.ruut(KU, .2, 1.1, 0, 0, .1, .1, .11);
    P.aken(0, 5, 0, 0, 1.1, 2.4); P.aken(0, 8.2, 0, 0, .8, 1.6);
  };
  let MA;
  const pildid = K => {
    MA = K.tex(512, 512, g => {
      const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, t = (q, x, y, w, z, c) => { g.fillStyle = c; g.font = `bold ${z}px Georgia,serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, x, y, w); };
      F('#fff', 0, 0, 512, 512);
      const q = g.createLinearGradient(0, 0, 0, 400); q.addColorStop(0, '#2b3550'); q.addColorStop(.55, '#8a93a0'); q.addColorStop(.6, '#24506a'); q.addColorStop(1, '#0e2434'); F(q, 0, 0, 320, 400);
      F('#e8dcc0', 190, 70, 56, 180); F('#e8c8a0', 130, 170, 74, 16); F('#e8c8a0', 108, 180, 26, 14); F('#8a3a2e', 70, 250, 70, 40);
      g.fillStyle = '#e8c8a0'; for (const [x, y, r] of [[218, 56, 24], [100, 230, 22]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
      g.strokeStyle = '#cfe0e8'; g.lineWidth = 5; for (let i = 0; i < 5; i++) { g.beginPath(); g.arc(40 + i * 62, 290 + i % 2 * 40, 36, PI * 1.1, PI * 1.9); g.stroke(); }
      F('#2a1a10', 320, 0, 128, 180); F('#f1ebda', 328, 8, 112, 164); ['LAULUD', '23', '141', '5'].forEach((s, i) => t(s, 384, 34 + i * 40, 100, i ? 34 : 24, '#1d1a16'));
      F('#3a2a1c', 0, 400, 512, 80); t('ANNA KIRIK', 256, 442, 496, 46, '#f0dca0');
    });
    MA.emissive = new T.Color(0xffffff); MA.emissiveMap = MA.map; MA.emissiveIntensity = .35;
  };
  const cell = (x, y, w, h) => [[(x + 1) / 512, 1 - (y + h - 1) / 512], [(x + w - 1) / 512, 1 - (y + h - 1) / 512], [(x + w - 1) / 512, 1 - (y + 1) / 512], [(x + 1) / 512, 1 - (y + 1) / 512]];
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8), hiljem = (K, s, f) => K.G?.hiljem?.(s, f);
  const teo = (K, id, x, z, label, fn, p, tegi, y = 0) => K.tegu({ id, x, z, y, r: 1.4, label, fn: () => { const n = K.o[id] = (K.o[id] || 0) + 1; fn(n, K.G); if (n == 1 && p) K.G.add(p, tegi); } });

  Koht({
    id: 'anna_kirik', nimi: 'Anna kirik', x: 49617.8, z: 46510.4, a: 4.636, r: 45, kaugus: 700, etak: [447414], takso: [49619, 46548, 1.23],
    valis(K) {
      const P = Pliiats(K), maa = (x, z) => K.G?.W?.ground ? K.G.W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      kere(P, 1);
      for (let i = 0; i < 8; i++) { const a = .1 + i * .8, b = a + .8, h = (x, z) => [x, maa(x, z) + .04, z]; P.nel(0xa39a86, h(-1.2, b), h(1.2, b), h(1.2, a), h(-1.2, a)); }
      P.lopp();
      K.takista(-3.1, -2, -6.2, 3.1, TH, 0); K.takista(-W, -2, -24.5, W, H, -2.8); K.takista(-C, -2, HZ, C, H, -24.5); K.takista(-C * .8, -2, -28.9, C * .8, H, HZ); K.takista(-C / 2, -2, L, C / 2, H, -28.9);
      K.pind(-1.3, -.1, 1.3, 1.4, (x, z) => Math.max(maa(x, z), z < .7 ? .04 : -9));
      K.uks(0, .15, 0, { to: 'saal', label: 'Astu kirikusse', w: 1.8, y: Math.max(0, maa(0, 1)) });
    },
    kauge(K) { World.ground(49617.8, 46510.4); const P = Pliiats(K); kere(P, 0); P.lopp(); },
    sees: { saal: { h: 7, valgus: { taevas: 0xfff6e4, maa: 0x8a7a66 }, tee(K) {
      pildid(K); const P = Pliiats(K), o = K.o, S = K.mat(0xf1eee4, { emissive: 0x262420 }), w = 5.6, c = 3.4, z0 = -3.6, zk = -24.5, z1 = -29.4, Y = 5.6;
      const tk = (x0, a, x1, b, y1 = 5) => K.takista(x0, -1, a, x1, y1, b);
      K.pind(-w, zk, w, z0, 0); K.pind(-c, z1, c, zk, (x, z) => z < zk - 1.2 ? .34 : .17);
      for (let i = 0; i < 12; i++) P.lapik(i % 2 ? 0x8d6b48 : 0x86643f, -w + i * w / 6, zk, -w + (i + 1) * w / 6, z0, 0);
      P.lapik(0x35507a, -.8, zk, .8, z0, .012);
      for (const [a, b, y] of [[zk, zk - 1.2, .17], [zk - 1.2, z1, .34]]) { P.lapik(0xb9b2a2, -c, b, c, a, y); P.sein(0x9a9486, -c, a, c, a, y - .17, y); }
      P.sein(S, w, z0, -w, z0, 0, Y); P.sein(S, -w, z0, -w, zk, 0, Y); P.sein(S, w, zk, w, z0, 0, Y);
      P.sein(S, -c, zk, -c, z1, 0, Y); P.sein(S, c, z1, c, zk, 0, Y); P.sein(S, -c, z1, c, z1, 0, Y);
      for (const s of [-1, 1]) P.sein(S, s < 0 ? -w : c, zk, s < 0 ? -c : w, zk, 0, Y);
      for (let i = 0; i < 8; i++) { const p = i => [-Math.cos(i / 8 * PI) * c, 3.4 + Math.sin(i / 8 * PI) * 1.8], [ax, ay] = p(i), [bx, by] = p(i + 1); P.nel(S, [ax, ay, zk], [bx, by, zk], [bx, Y, zk], [ax, Y, zk]); P.nel(SIN, [ax, ay, zk + .02], [ax * .91, ay - .3, zk + .02], [bx * .91, by - .3, zk + .02], [bx, by, zk + .02]); }
      tk(-w - .5, zk - .2, -w, z0); tk(w, zk - .2, w + .5, z0); tk(-w, z0, w, z0 + .5); tk(-c - .5, z1, -c, zk); tk(c, z1, c + .5, zk); tk(-c, z1 - .5, c, z1); tk(-w, zk - .25, -c, zk + .05); tk(c, zk - .25, w, zk + .05);
      for (const s of [-1, 1]) { for (let i = 0; i < 4; i++) P.aken(s * w, 1.8, -5.6 - i * 5.3, -s * H2, 1.2, 2.8, 0xbcd4e4, SIN); P.aken(s * c, 1.7, -26.6, -s * H2, 1, 2.4, s > 0 ? 0xd8b868 : 0xbcd4e4, SIN); }
      for (const [x, a, b] of [[w, zk, z0], [c, z1, zk]]) { P.nel(0xdcd2bc, [-x, Y, a], [x, Y, a], [x, Y, b], [-x, Y, b]); for (let z = b - 1; z > a; z -= 2.6) P.kast(TU, -x, Y - .24, z - .12, x, Y - .01, z + .12); }
      P.kaar(SIN, 0, 0, z0, PI, 2.3, 3.5, .03); P.kaar(0x5a3a24, 0, 0, z0, PI, 1.8, 3.2, .06); K.uks(0, z0 - .12, PI, { to: null, label: 'Mine välja', w: 2 });
      const pk = []; for (let i = 0; i < 11; i++) for (const s of [-1, 1]) pk.push([s * 2.65, -6.8 - i * 1.5, PI]);
      K.kobar('kirikupink', pk, { w: 3.4, col: 0x9db4c4 }); K.iste(1.8, -9.8, PI, { h: .45 }); K.iste(-1.8, -6.8, PI, { h: .45 });
      const az = z1 + 1.3; P.kast(VA, -1.3, .34, az - .45, 1.3, 1.35, az + .35); P.ruut(0x8a2430, 0, .6, az + .35, 0, .9, .75, .02); P.ruut(KU, 0, .75, az + .35, 0, .1, .5, .03); P.ruut(KU, 0, 1, az + .35, 0, .35, .1, .035); tk(-1.4, z1, 1.4, az + .45, 1.6);
      P.kast(VA, -1.6, 1.4, z1, 1.6, 4.9, z1 + .14); P.nel(MA, [-1.1, 1.8, z1 + .16], [1.1, 1.8, z1 + .16], [1.1, 4.55, z1 + .16], [-1.1, 4.55, z1 + .16], cell(0, 0, 320, 400)); P.kast(KU, -1.8, 4.9, z1, 1.8, 5.1, z1 + .3);
      for (const s of [-1, 1]) { P.toru(KU, s, 1.35, az, .09, .05, .3, 6); P.toru(0xfff0c0, s, 1.65, az, .035, .035, .3, 5); P.toru(0xffd060, s, 1.95, az, .045, 0, .13, 5); P.toru(SIN, s * 2, .34, z1 + .35, .16, .13, 4.4, 8); }
      for (const s of [-1, 1]) { P.kast(TU, Math.min(s * .9, s * 3), .95, zk - 1.35, Math.max(s * .9, s * 3), 1.05, zk - 1.25); for (let x = 1; x < 3; x += .45) P.toru(VA, s * x, .17, zk - 1.3, .05, .05, .8, 5); tk(Math.min(s * .9, s * 3), zk - 1.4, Math.max(s * .9, s * 3), zk - 1.2, 1.2); }
      { const x = -c - .9, z = zk + 1.2; P.toru(TU, x, 0, z, .25, .2, 1.3, 7); P.toru(SIN, x, 1.3, z, .45, .75, .4, 8, PI / 8); P.toru(VA, x, 1.7, z, .75, .75, 1, 8, PI / 8); P.toru(KU, x, 2.7, z, .82, .82, .1, 8, PI / 8); P.toru(SIN, x, 4.3, z, .95, .2, .5, 8, PI / 8); P.kast(TU, x - .3, 1.7, zk, x + .3, 4.4, zk + .12); P.kast(TU, x - .08, 4.3, zk, x + .08, 4.42, z - .4); K.ring(x, z, .8, 0, 3); }
      P.nel(MA, [c + .4, 1.6, zk + .05], [c + 1.05, 1.6, zk + .05], [c + 1.05, 2.5, zk + .05], [c + .4, 2.5, zk + .05], cell(320, 0, 128, 180));
      P.nel(MA, [1.6, 3.9, z0 - .04], [-1.6, 3.9, z0 - .04], [-1.6, 4.4, z0 - .04], [1.6, 4.4, z0 - .04], cell(0, 400, 512, 80));
      const kx = -w + .6, kz = -5.6; P.toru(0x2c2c30, kx, 0, kz, .06, .06, 1, 6); P.toru(0x2c2c30, kx, 1, kz, .38, .38, .05, 10); for (let i = 0; i < 6; i++) P.toru(VA, kx + Math.sin(i) * .24, 1.05, kz + Math.cos(i) * .24, .03, .03, .14, 5); K.ring(kx, kz, .4, 0, 1.2);
      P.kast(TU, 1.6, 0, z0 - .55, 2.05, 1.05, z0 - .15); P.kast(KU, 1.73, 1.05, z0 - .42, 1.92, 1.07, z0 - .28); tk(1.6, z0 - .55, 2.05, z0, 1.2);
      const ox = w - .55, oz = -5.8; P.kast(0x6a3f22, ox - .4, 0, oz - .9, ox + .5, 1.15, oz + .9); P.kast(0x6a3f22, ox + .2, 1.15, oz - .9, ox + .5, 1.7, oz + .9); P.kast(VA, ox - .58, .8, oz - .7, ox - .4, .86, oz + .7); for (let i = 0; i < 9; i++) P.toru(0xc4ccd2, ox + .3, 1.7, oz - .64 + i * .16, .06, .06, .8 + (4 - Math.abs(i - 4)) * .2, 6); tk(ox - .6, oz - .95, w, oz + .95, 2);
      P.lopp();
      const koos = new T.Group(), osa = (geo, m, y) => koos.add(K.mesh(geo, m, 0, y, 0)); osa(new T.CylinderGeometry(.03, .03, Y - 1.4, 5), K.mat(0xc8b184), (Y + 1.4) / 2); osa(new T.CylinderGeometry(.07, .07, .5, 8), K.mat(0x8a3a2e), 1.35); koos.position.set(-w + 1, 0, z0 - .5); K.g.add(koos); K.lahti(koos);
      const leek = new T.Mesh(new T.ConeGeometry(.04, .13, 5), new T.MeshBasicMaterial({ color: 0xffd060 })); leek.position.set(kx + .24, 1.26, kz); leek.visible = !!o.kuunal; K.g.add(leek); K.lahti(leek);
      let kiigub = 0; K.tick((dt, t) => { kiigub = Math.max(0, kiigub - dt); koos.position.y = kiigub ? -Math.abs(Math.sin(t * 3.4)) * .4 : 0; if (leek.visible) leek.scale.y = 1 + Math.sin(t * 5) * .1; });
      const koster = K.inimene({ x: 2.4, z: zk + 1.6, a: -.4, nimi: 'köster Juhan', pose: 'seisab', jutt: ['väike kirik, soe kirik', 'põrand sai uue', 'torn on männilaastust', 'räägi tasem, kajab', 'Järvamaa kõige pisem'], look: { top: 0x26262c, hair: 0x9a9288, age: 61 } });
      teo(K, 'kell', -w + 1, z0 - 1.3, 'Tõmba kellaköit', (n, g) => { kiigub = 3; for (let i = 0; i < 3; i++) hiljem(K, i * 1.1, () => heli(K, 'kell')); g.say(g.P, ['BIMM... BAMM', 'kostab üle põldude', 'aitab küll v'][(n - 1) % 3], 2.4); }, 80, 'lõid Anna kella');
      teo(K, 'kuunal', kx + .8, kz, 'Süüta küünal', (n, g) => { leek.visible = true; o.kuunal = 1; heli(K, 'sammud'); g.say(g.P, K.pick(['poiste eest', 'et opel peaks', 'Kakule natuke mõistust']), 2.4); }, 40, 'süütasid küünla');
      teo(K, 'karp', 1.8, z0 - 1.1, 'Pane euro karpi', (n, g) => { if (!g.maksa?.(1)) return g.say(g.P, 'tasku on tühi', 2); heli(K, 'klirin'); g.say(g.P, K.pick(['katuse jaoks', 'see oli õlleraha']), 2); }, 40, 'toetasid katust');
      teo(K, 'orel', ox - 1.1, oz, 'Vajuta orelit', (n, g) => { for (const s of [0, 1.3]) hiljem(K, s, () => heli(K, 'orel')); g.say(koster, n > 1 ? 'jälle see sõrm' : 'peaaegu koraal', 2.4); }, 60, 'mängisid orelit');
      teo(K, 'altar', 0, zk - .5, 'Vaata altarimaali', (n, g) => g.say(g.P, ['mees vajub vette', 'aita mind, issand', 'ujuma peab õppima'][(n - 1) % 3], 2.6), 30, 'vaatasid altarit', .17);
      K.valgus(0, 4.6, -12, 0xfff0d8, 11, 22); K.valgus(0, 4, zk - 2.5, 0xfff0d8, 7, 13);
    } } }, tapp: []
  });
}
