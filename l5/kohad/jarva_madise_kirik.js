// Järva-Madise Püha Matteuse kirik: the white country church with thick buttresses, a dark roof and a square west tower with an eight-sided spire (1858), the church of the great novel about Vargamäe; inside white walls, dark beams, old dark paintings, the red pulpit and a thick book on a table. A quiet visit. Frame: the west front, +z out, +x south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, SE = 0xe4e0d4, KT = 0x3e4044, VA = 0xf2efe6, TU = 0x4a2e1c, KU = 0xc9a03a, KV = 0x9a9486, PU = 0x7a2a28;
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
    const aken = (x, y, z, a, w, h, klaas = 0x35475a, raam = KV) => { teravik(raam, x, y - .14, z, a, w + .3, h + .36, .03); teravik(klaas, x, y, z, a, w, h, .06); ruut(raam, x, y, z, a, .07, h - .1, .08); for (let j = 1; j * .8 < h - w * .8; j++) ruut(raam, x, y + j * .8, z, a, w, .06, .09); };
    const lopp = () => { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } B.clear(); };
    return { kolm, nel, sein, lapik, kast, toru, ruut, teravik, aken, lopp };
  };
  const W = 6.7, C = 5.4, NL = -24, L = -32.4, H = 6.8, RH = 12.4, TH = 17;
  const kere = (P, lahe) => {
    P.kast(SE, -4, -1.5, -6, 2, TH, 0);
    if (lahe) for (const y of [H + .2, TH - .3]) P.kast(KV, -4.2, y, -6.2, 2.2, y + .25, .2);
    for (const [a, x, z] of [[0, -1, .01], [H2, 2.02, -3], [-H2, -4.02, -3], [PI, -1, -6.02]]) { P.aken(x, TH - 4, z, a, 1.6, 3.2, TU); if (lahe) P.aken(x, TH * .52, z, a, .8, 1.9); }
    P.toru(KT, -1, TH, -3, 3.3 * Math.SQRT2, 2.9, 2.4, 4, PI / 4); P.toru(KT, -1, TH + 1.6, -3, 2.9, 0, 17, 8, PI / 8);
    if (lahe) { P.toru(KU, -1, TH + 18.2, -3, .25, .25, .4, 6); P.kast(KU, -1.07, TH + 18.4, -3.07, -.93, TH + 20, -2.93); P.kast(KU, -1.45, TH + 19.4, -3.06, -.55, TH + 19.54, -2.94); }
    for (const [w, z0, z1, h, r] of [[W, NL, -2.1, H, RH], [C, L, NL, H - .5, RH - 1.8]]) { const e = h - .35 * (r - h) / w; P.sein(SE, w, z1, w, z0, -1.5, h); P.sein(SE, -w, z0, -w, z1, -1.5, h); P.nel(KT, [w + .35, e, z1 + .1], [w + .35, e, z0 - .1], [0, r, z0 - .1], [0, r, z1 + .1]); P.nel(KT, [-w - .35, e, z0 - .1], [-w - .35, e, z1 + .1], [0, r, z1 + .1], [0, r, z0 - .1]); P.kolm(SE, [-w, h, z1], [w, h, z1], [0, r, z1]); P.kolm(SE, [w, h, z0], [-w, h, z0], [0, r, z0]); }
    P.sein(SE, -W, -2.1, W, -2.1, -1.5, H); P.sein(SE, W, NL, -W, NL, -1.5, H); P.sein(SE, C, L, -C, L, -1.5, H - .5);
    // the low side room on the south
    P.kast(SE, W, -1.5, -17.4, 10.6, 3.6, -10.8); { const e = 3.5; P.nel(KT, [10.9, e, -10.5], [10.9, e, -17.7], [W, 5.6, -17.7], [W, 5.6, -10.5]); P.kolm(SE, [W, 3.6, -10.8], [10.6, 3.6, -10.8], [W, 5.6, -10.8]); P.kolm(SE, [10.6, 3.6, -17.4], [W, 3.6, -17.4], [W, 5.6, -17.4]); }
    if (!lahe) return;
    for (const s of [-1, 1]) { for (const z of s > 0 ? [-5.6, -21] : [-5.6, -10.7, -15.8, -21]) P.aken(s * W, 1.8, z, s * H2, 1.2, 3.6); P.aken(s * C, 1.8, -28, s * H2, 1, 3); }
    P.aken(10.6, 1.1, -14, H2, .9, 1.8); P.aken(0, 1.9, L, PI, 1.6, 3.8);
    P.teravik(KV, -1, 0, 0, 0, 2.7, 4.3, .03); P.teravik(SE, -1, 0, 0, 0, 2.3, 4.05, .05); P.teravik(0x6a2a22, -1, 0, 0, 0, 1.8, 3.5, .08); P.ruut(0x2a1a10, -1, 0, 0, 0, .05, 2.9, .1); P.ruut(KU, -.8, 1.1, 0, 0, .1, .1, .11);
    P.aken(-1, 5.2, 0, 0, 1.1, 2.6);
  };
  const TUGI = []; for (const s of [-1, 1]) for (const z of s > 0 ? [-2.6, -8.2, -20, -23.6] : [-2.6, -8.2, -13.3, -18.4, -23.6]) TUGI.push([Math.min(s * W, s * (W + .9)), z - .5, Math.max(s * W, s * (W + .9)), z + .5]);
  let MA;
  const pildid = K => {
    MA = K.tex(512, 512, g => {
      const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, t = (q, x, y, w, z, c) => { g.fillStyle = c; g.font = `bold ${z}px Georgia,serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, x, y, w); };
      F('#fff', 0, 0, 512, 512);
      F('#1c1a16', 0, 0, 320, 400); F('#c9a03a', 16, 16, 288, 368); F('#2e241c', 30, 30, 260, 340); F('#e7c7a4', 140, 130, 40, 120); g.fillStyle = '#f4dc90'; g.beginPath(); g.arc(160, 108, 52, 0, 7); g.fill(); g.fillStyle = '#e7c7a4'; g.beginPath(); g.arc(160, 110, 24, 0, 7); g.fill(); F('#7a2a30', 104, 150, 52, 190); F('#2c4a6e', 164, 150, 52, 190);
      F('#2a1a10', 320, 0, 128, 180); F('#f1ebda', 328, 8, 112, 164); ['LAULUD', '17', '64', '302'].forEach((s, i) => t(s, 384, 34 + i * 40, 100, i ? 34 : 24, '#1d1a16'));
      F('#3a2a1c', 0, 400, 512, 80); t('MATTEUSE KIRIK', 256, 442, 496, 46, '#f0dca0');
    });
    MA.emissive = new T.Color(0xffffff); MA.emissiveMap = MA.map; MA.emissiveIntensity = .35;
  };
  const cell = (x, y, w, h) => [[(x + 1) / 512, 1 - (y + h - 1) / 512], [(x + w - 1) / 512, 1 - (y + h - 1) / 512], [(x + w - 1) / 512, 1 - (y + 1) / 512], [(x + 1) / 512, 1 - (y + 1) / 512]];
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8);
  const teo = (K, id, x, z, label, fn, p, tegi, y = 0) => K.tegu({ id, x, z, y, r: 1.4, label, fn: () => { const n = K.o[id] = (K.o[id] || 0) + 1; fn(n, K.G); if (n == 1 && p) K.G.add(p, tegi); } });

  Koht({
    id: 'jarva_madise_kirik', nimi: 'Järva-Madise kirik', x: 52827.1, z: 33789, a: 4.911, r: 45, kaugus: 700, etak: [51901], takso: [52838, 33738, -1.49],
    valis(K) {
      const P = Pliiats(K), maa = (x, z) => K.G?.W?.ground ? K.G.W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      kere(P, 1);
      for (const [x0, z0, x1, z1] of TUGI) { P.kast(SE, x0, -1.5, z0, x1, 4.8, z1); P.kast(KT, x0 - .06, 4.8, z0 - .06, x1 + .06, 5.05, z1 + .06); K.takista(x0, -1, z0, x1, 5, z1); }
      for (let i = 0; i < 8; i++) { const a = .1 + i * .8, b = a + .8, h = (x, z) => [x, maa(x, z) + .04, z]; P.nel(0xa39a86, h(-2.2, b), h(.2, b), h(.2, a), h(-2.2, a)); }
      P.lopp();
      K.takista(-4, -2, -6, 2, TH, 0); K.takista(-W, -2, NL, W, H, -2.1); K.takista(-C, -2, L, C, H, NL); K.takista(W, -2, -17.4, 10.6, 4, -10.8);
      K.pind(-2.3, -.1, .3, 1.4, (x, z) => Math.max(maa(x, z), z < .7 ? .04 : -9));
      K.uks(-1, .15, 0, { to: 'saal', label: 'Astu kirikusse', w: 1.8, y: Math.max(0, maa(-1, 1)) });
    },
    kauge(K) { World.ground(52827.1, 33789); const P = Pliiats(K); kere(P, 0); P.lopp(); },
    sees: { saal: { h: 8, valgus: { taevas: 0xfff6e4, maa: 0x8a7a66 }, tee(K) {
      pildid(K); const P = Pliiats(K), o = K.o, S = K.mat(0xece7d8, { emissive: 0x262420 }), w = 5.9, c = 4.6, z0 = -2.9, zk = NL, z1 = -31.6, Y = 6.6;
      const tk = (x0, a, x1, b, y1 = 5) => K.takista(x0, -1, a, x1, y1, b);
      K.pind(-w, zk, w, z0, 0); K.pind(-c, z1, c, zk, (x, z) => z < zk - 1.2 ? .34 : .17);
      for (let i = 0; i < 12; i++) P.lapik(i % 2 ? 0x8a6a4a : 0x836344, -w + i * w / 6, zk, -w + (i + 1) * w / 6, z0, 0);
      P.lapik(PU, -.8, zk, .8, z0, .012);
      for (const [a, b, y] of [[zk, zk - 1.2, .17], [zk - 1.2, z1, .34]]) { P.lapik(0xb9b2a2, -c, b, c, a, y); P.sein(KV, -c, a, c, a, y - .17, y); }
      P.sein(S, w, z0, -w, z0, 0, Y); P.sein(S, -w, z0, -w, zk, 0, Y); P.sein(S, w, zk, w, z0, 0, Y);
      P.sein(S, -c, zk, -c, z1, 0, Y); P.sein(S, c, z1, c, zk, 0, Y); P.sein(S, -c, z1, c, z1, 0, Y);
      for (const s of [-1, 1]) P.sein(S, s < 0 ? -w : c, zk, s < 0 ? -c : w, zk, 0, Y);
      for (let i = 0; i < 8; i++) { const p = i => { const k = -Math.cos(i / 8 * PI); return [k * c, 4 + (1 - Math.abs(k)) ** .7 * 2.2]; }, [ax, ay] = p(i), [bx, by] = p(i + 1); P.nel(S, [ax, ay, zk], [bx, by, zk], [bx, Y, zk], [ax, Y, zk]); P.nel(0x9a4a34, [ax, ay, zk + .02], [ax * .9, ay - .3, zk + .02], [bx * .9, by - .3, zk + .02], [bx, by, zk + .02]); }
      tk(-w - .5, zk - .2, -w, z0); tk(w, zk - .2, w + .5, z0); tk(-w, z0, w, z0 + .5); tk(-c - .5, z1, -c, zk); tk(c, z1, c + .5, zk); tk(-c, z1 - .5, c, z1); tk(-w, zk - .25, -c, zk + .05); tk(c, zk - .25, w, zk + .05);
      for (const s of [-1, 1]) { for (const z of [-5.6, -10.7, -15.8, -21]) P.aken(s * w, 1.8, z, -s * H2, 1.2, 3.4, 0xbcd4e4); P.aken(s * c, 1.8, -28, -s * H2, 1, 3, s > 0 ? 0xd8b868 : 0xbcd4e4); }
      // old dark paintings between the windows, dark beams
      for (const s of [-1, 1]) for (const z of [-8.2, -13.3, -18.4]) { P.ruut(TU, s * w, 2.2, z, -s * H2, 1.3, 1.7, .03); P.ruut(0x2e3a40, s * w, 2.35, z, -s * H2, 1.05, 1.4, .05); P.ruut(0xc8a878, s * w, 2.6, z, -s * H2, .25, .75, .06); }
      for (const [x, a, b] of [[w, zk, z0], [c, z1, zk]]) { P.nel(0xd8ccb0, [-x, Y, a], [x, Y, a], [x, Y, b], [-x, Y, b]); for (let z = b - 1; z > a; z -= 2.8) P.kast(TU, -x, Y - .3, z - .15, x, Y - .01, z + .15); }
      P.teravik(KV, 0, 0, z0, PI, 2.4, 3.8, .03); P.teravik(0x6a2a22, 0, 0, z0, PI, 1.9, 3.4, .06); K.uks(0, z0 - .12, PI, { to: null, label: 'Mine välja', w: 2 });
      const pk = []; for (let i = 0; i < 10; i++) for (const s of [-1, 1]) pk.push([s * 2.75, -8.6 - i * 1.45, PI]);
      K.kobar('kirikupink', pk, { w: 3.6, col: 0x7a5a3a }); K.iste(1.9, -11.5, PI, { h: .45 }); K.iste(-1.9, -8.6, PI, { h: .45 });
      const az = z1 + 1.3; P.kast(VA, -1.3, .34, az - .45, 1.3, 1.35, az + .35); P.ruut(PU, 0, .6, az + .35, 0, .9, .75, .02); P.ruut(KU, 0, .75, az + .35, 0, .1, .5, .03); P.ruut(KU, 0, 1, az + .35, 0, .35, .1, .035); tk(-1.4, z1, 1.4, az + .45, 1.6);
      P.kast(TU, -1.6, 1.4, z1, 1.6, 5, z1 + .14); P.nel(MA, [-1.1, 1.8, z1 + .16], [1.1, 1.8, z1 + .16], [1.1, 4.55, z1 + .16], [-1.1, 4.55, z1 + .16], cell(0, 0, 320, 400)); P.kast(KU, -1.8, 5, z1, 1.8, 5.2, z1 + .3);
      for (const s of [-1, 1]) { P.toru(KU, s, 1.35, az, .09, .05, .3, 6); P.toru(0xfff0c0, s, 1.65, az, .035, .035, .3, 5); P.toru(0xffd060, s, 1.95, az, .045, 0, .13, 5); P.toru(KU, s * 1.95, .34, z1 + .35, .14, .11, 4.4, 8); }
      for (const s of [-1, 1]) { P.kast(TU, Math.min(s * .9, s * 4.2), .95, zk - 1.35, Math.max(s * .9, s * 4.2), 1.05, zk - 1.25); for (let x = 1; x < 4.2; x += .45) P.toru(VA, s * x, .17, zk - 1.3, .05, .05, .8, 5); tk(Math.min(s * .9, s * 4.2), zk - 1.4, Math.max(s * .9, s * 4.2), zk - 1.2, 1.2); }
      { const x = -c - .5, z = zk + 1.2; P.toru(TU, x, 0, z, .22, .18, 1.3, 7); P.toru(PU, x, 1.3, z, .4, .7, .4, 8, PI / 8); P.toru(PU, x, 1.7, z, .7, .7, 1, 8, PI / 8); P.toru(KU, x, 2.7, z, .76, .76, .1, 8, PI / 8); P.toru(PU, x, 4.2, z, .9, .2, .5, 8, PI / 8); P.kast(PU, x - .3, 1.7, zk, x + .3, 4.3, zk + .12); P.kast(PU, x - .08, 4.2, zk, x + .08, 4.32, z - .4); K.ring(x, z, .75, 0, 3); }
      P.nel(MA, [c + .25, 1.6, zk + .05], [c + .9, 1.6, zk + .05], [c + .9, 2.5, zk + .05], [c + .25, 2.5, zk + .05], cell(320, 0, 128, 180));
      P.nel(MA, [1.6, 4.2, z0 - .04], [-1.6, 4.2, z0 - .04], [-1.6, 4.7, z0 - .04], [1.6, 4.7, z0 - .04], cell(0, 400, 512, 80));
      // the table with the thick book, the candle stand, the collection box
      { const x = -w + .8, z = -6.2; P.kast(TU, x - .5, .72, z - .7, x + .5, .8, z + .7); for (const [i, j] of [[-.4, -.6], [.4, -.6], [-.4, .6], [.4, .6]]) P.kast(TU, x + i - .05, 0, z + j - .05, x + i + .05, .72, z + j + .05); P.kast(0x5a1e1e, x - .22, .8, z - .18, x + .22, .92, z + .18); P.kast(0xf0e8d0, x - .2, .82, z - .16, x + .24, .9, z + .16); tk(x - .5, z - .7, x + .5, z + .7, 1); }
      const kx = w - .6, kz = -5; P.toru(0x2c2c30, kx, 0, kz, .06, .06, 1, 6); P.toru(0x2c2c30, kx, 1, kz, .38, .38, .05, 10); for (let i = 0; i < 6; i++) P.toru(VA, kx + Math.sin(i) * .24, 1.05, kz + Math.cos(i) * .24, .03, .03, .14, 5); K.ring(kx, kz, .4, 0, 1.2);
      P.kast(TU, 1.6, 0, z0 - .55, 2.05, 1.05, z0 - .15); P.kast(KU, 1.73, 1.05, z0 - .42, 1.92, 1.07, z0 - .28); tk(1.6, z0 - .55, 2.05, z0, 1.2);
      P.lopp();
      const leek = new T.Mesh(new T.ConeGeometry(.04, .13, 5), new T.MeshBasicMaterial({ color: 0xffd060 })); leek.position.set(kx - .24, 1.26, kz); leek.visible = !!o.kuunal; K.g.add(leek); K.lahti(leek);
      K.tick((dt, t) => { if (leek.visible) leek.scale.y = 1 + Math.sin(t * 5) * .1; });
      const mees = K.inimene({ x: 2.2, z: zk + 1.8, a: -.3, nimi: 'kirikuteener Elmar', pose: 'seisab', jutt: ['see on raamatu kirik', 'kirjanik käis siin leeris', 'Vargamäe jääb sinnapoole', 'tee tööd, küll näed', 'vanad maalid, ära näpi'], look: { top: 0x2e3a30, hair: 0xb8b0a4, age: 70 } });
      teo(K, 'raamat', -w + 1.9, -6.2, 'Loe paksu raamatut', (n, g) => g.say(g.P, ['kraav, kivid, naaber', 'tee tööd ja näe vaeva', 'ikka veel esimene osa', 'naaber on nagu Kerb'][(n - 1) % 4], 2.8), 70, 'lugesid klassikat');
      teo(K, 'kuunal', kx - .9, kz, 'Süüta küünal', (n, g) => { leek.visible = true; o.kuunal = 1; heli(K, 'sammud'); g.say(g.P, K.pick(['poiste eest', 'vaikselt põleb']), 2.4); }, 40, 'süütasid küünla');
      teo(K, 'karp', 1.8, z0 - 1.1, 'Pane euro karpi', (n, g) => { if (!g.maksa?.(1)) return g.say(g.P, 'tasku on tühi', 2); heli(K, 'klirin'); g.say(mees, 'aitäh, katusele', 2); }, 40, 'toetasid katust');
      teo(K, 'altar', 0, zk - .5, 'Vaata altarimaali', (n, g) => g.say(g.P, ['kuldsed ääred, vana asi', 'keegi on käega maalinud'][(n - 1) % 2], 2.6), 30, 'vaatasid altarit', .17);
      teo(K, 'maalid', -w + 1.2, -13.3, 'Uuri vanu maale', (n, g) => g.say(g.P, ['pime, aga ilus', 'see vaatab mulle järele'][(n - 1) % 2], 2.6), 30, 'uurisid vanu maale');
      K.valgus(0, 5.6, -12, 0xfff0d8, 11, 22); K.valgus(0, 4.6, zk - 3, 0xfff0d8, 8, 14);
    } } }, tapp: []
  });
}
