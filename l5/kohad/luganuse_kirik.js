// Lüganuse Ristija Johannese kirik (14th century) above the Purtse river: pale limewashed stone, the round west tower with its tall cone, steep red roofs, buttresses, south porch; inside two naves with pillars, altar, pulpit, organ loft, bell rope and a climb into the tower. Frame: the middle of the church, +x east (the altar), +z the porch side.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    const kast = (m, x0, y0, z0, x1, y1, z1) => { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); };
    const toru = (m, x, y, z, r0, r1, h, n = 8, a0 = 0) => { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } };
    const lapp = (m, x, y, z, a, w, h, d = .04, u) => { const c = Math.cos(a), s = Math.sin(a), p = (i, j) => [x + i * c + d * s, y + j, z - i * s + d * c]; nel(m, p(-w / 2, 0), p(w / 2, 0), p(w / 2, h), p(-w / 2, h), u); };
    const kaar = (m, x, y, z, a, w, h, d = .05) => { const c = Math.cos(a), s = Math.sin(a), p = ([i, j]) => [x + i * c + d * s, y + j, z - i * s + d * c], l = [[-w / 2, 0], [w / 2, 0]]; for (let i = 0; i <= 8; i++) l.push([Math.cos(i / 8 * PI) * w / 2, h - w / 2 + Math.sin(i / 8 * PI) * w / 2]); for (let i = 0; i < l.length; i++) kolm(m, p([0, h * .45]), p(l[i]), p(l[(i + 1) % l.length])); };
    const lagi = (m, pts, y) => { for (const f of T.ShapeUtils.triangulateShape(pts.map(p => new T.Vector2(p[0], p[1])), [])) { let [a, b, c] = f.map(i => pts[i]); if ((b[1] - a[1]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[1] - a[1]) < 0) [b, c] = [c, b]; kolm(m, [a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]]); } };
    const lopp = () => { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } };
    return { kolm, nel, kast, toru, lapp, kaar, lagi, lopp };
  };
  const seinad = (pts, fn) => { let s = 0; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; s += a[0] * b[1] - b[0] * a[1]; } const q = s > 0 ? [...pts].reverse() : pts; for (let i = 0; i < q.length; i++) { const a = q[i], b = q[(i + 1) % q.length], dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz), an = Math.atan2(-dz, dx); fn(a, b, L, an, t => [a[0] + dx * t / L, a[1] + dz * t / L], i); } };
  const taka = (K, a, b, y0, y1, t = .2) => K.kastR((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.atan2(-(b[1] - a[1]), b[0] - a[0]), Math.hypot(b[0] - a[0], b[1] - a[1]) / 2, t, y0, y1, null);
  const silt = (K, t, x, y, z, a, w, h, bg, fg) => { const m = K.silt(t, w, h, { bg, fg }); m.position.set(x, y, z); m.rotation.y = a; K.g.add(m); return m; };
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .7), hiljem = (K, s, f) => K.G?.hiljem?.(s, f);
  const SE = 0xe8e2d2, KIVI = 0xaaa290, KAT = 0x9a4434, TOR = 0x4a4a50, VA = 0xf4f0e4, KL = 0x3c4a58, PUU = 0x6a4a2e, KU = 0xd0a844, PU = 0x8a2a30;
  const OX = 130753, OZ = 1710, TX = -16.6, TZ = .4, TR = 4, FY = 0, TY = 17;
  const aken = (P, x, y, z, a, w, h, c = KL, d = .05) => { const co = Math.cos(a), s = Math.sin(a), p = (i, j, e) => [x + i * co + e * s, y + j, z - i * s + e * co]; P.lapp(KIVI, x, y - .12, z, a, w + .3, h + .12, d); P.kolm(KIVI, p(-w / 2 - .15, h, d), p(w / 2 + .15, h, d), p(0, h + w * .8 + .2, d)); P.lapp(c, x, y, z, a, w, h, d + .04); P.kolm(c, p(-w / 2, h, d + .04), p(w / 2, h, d + .04), p(0, h + w * .8, d + .04)); };
  const hoone = (P, x0, x1, z0, z1, h, rh, ends = [1, 1], lahe) => {
    const zm = (z0 + z1) / 2, e = .4;
    for (const [a, b] of [[[x0, z1], [x1, z1]], [[x1, z0], [x0, z0]], [[x1, z1], [x1, z0]], [[x0, z0], [x0, z1]]]) P.nel(SE, [a[0], -4.5, a[1]], [b[0], -4.5, b[1]], [b[0], h, b[1]], [a[0], h, a[1]]);
    P.nel(KAT, [x0, h - .2, z1 + e], [x1, h - .2, z1 + e], [x1, h + rh, zm], [x0, h + rh, zm]); P.nel(KAT, [x1, h - .2, z0 - e], [x0, h - .2, z0 - e], [x0, h + rh, zm], [x1, h + rh, zm]);
    if (ends[1]) P.kolm(SE, [x1, h, z1], [x1, h, z0], [x1, h + rh, zm]); if (ends[0]) P.kolm(SE, [x0, h, z0], [x0, h, z1], [x0, h + rh, zm]);
  };
  const rist = (P, x, y, z) => { P.kast(TOR, x - .07, y, z - .07, x + .07, y + 1.4, z + .07); P.kast(TOR, x - .07, y + .85, z - .45, x + .07, y + 1, z + .45); };
  const kere = (P, lahe) => {
    hoone(P, -15.3, 14.6, -6.5, 6.7, 8, 8.5, [1, 1], lahe);
    hoone(P, 14.6, 24, -6.5, 4.6, 7, 6.5, [0, 1], lahe);
    hoone(P, 10.3, 20.2, -11.1, -6.5, 3.6, 2.4, [1, 1], lahe);
    for (const [a, b] of [[[-5.3, 10.3], [-.6, 10.3]], [[-.6, 10.3], [-.6, 6.6]], [[-5.3, 6.6], [-5.3, 10.3]]]) P.nel(SE, [a[0], -4.5, a[1]], [b[0], -4.5, b[1]], [b[0], 3.5, b[1]], [a[0], 3.5, a[1]]);
    P.kolm(SE, [-5.3, 3.5, 10.3], [-.6, 3.5, 10.3], [-2.95, 6, 10.3]); P.nel(KAT, [-.2, 3.3, 10.6], [-.2, 3.3, 6.6], [-2.95, 6.1, 6.6], [-2.95, 6.1, 10.6]); P.nel(KAT, [-5.7, 3.3, 6.6], [-5.7, 3.3, 10.6], [-2.95, 6.1, 10.6], [-2.95, 6.1, 6.6]);
    const n = lahe ? 18 : 10; P.toru(SE, TX, -4.5, TZ, TR, TR, 24.5, n); P.toru(KIVI, TX, 19.7, TZ, TR + .3, TR + .3, .4, n); P.toru(TOR, TX, 20.1, TZ, TR + .2, 1.5, 3.4, n); P.toru(TOR, TX, 23.5, TZ, 1.5, 0, 7.5, n); rist(P, TX, 30.8, TZ); rist(P, 23.8, 13.4, -.95);
    if (!lahe) return;
    for (let i = 0; i < 4; i++) { const a = -H2 + i * H2 * (i == 2 ? 1 : 1); const x = TX + Math.sin(a) * (TR - .02), z = TZ + Math.cos(a) * (TR - .02); aken(P, x, 16.8, z, a, .9, 1.6, 0x2a2420, .08); if (i == 3) aken(P, x, 8, z, a, .5, 1.3, KL, .08); }
    for (const x of [-11, -8.4, 3.2, 8.8]) { aken(P, x, 2.4, 6.7, 0, 1.2, 3.4); }
    for (const x of [-11, -5, 1, 7]) aken(P, x, 2.4, -6.5, PI, 1.2, 3.4);
    aken(P, 17.6, 2.4, 4.6, 0, 1, 3); aken(P, 21.6, 2.4, 4.6, 0, 1, 3); aken(P, 24, 2.2, -.95, H2, 1.8, 4); aken(P, 22.2, 2.4, -6.5, PI, 1, 3); aken(P, 15.2, 1.2, -11.1, PI, .6, 1);
    for (const x of [-14.6, -5.8, .2, 6, 13.9]) for (const [z, s] of [[6.7, 1], [-6.5, -1]]) { if (s < 0 && x > 9) continue; if (s > 0 && x < -5 && x > -6) continue; const q = [[x - .5, 5.6, z], [x + .5, 5.6, z], [x + .5, 3.8, z + s * 1.2], [x - .5, 3.8, z + s * 1.2]]; P.kast(SE, x - .5, -4.5, Math.min(z, z + s * 1.2), x + .5, 3.8, Math.max(z, z + s * 1.2)); s > 0 ? P.nel(KAT, q[3], q[2], q[1], q[0]) : P.nel(KAT, q[0], q[1], q[2], q[3]); }
    aken(P, -2.95, 0, 10.3, 0, 1.9, 2.1, PUU, .06); aken(P, -2.95, 4, 10.3, 0, .35, .6);
  };
  Koht({
    id: 'luganuse_kirik', nimi: 'Lüganuse kirik', x: OX, z: OZ, a: .29, r: 55, kaugus: 700, etak: [292267], takso: [130770, 1752, 0],
    valis(K) {
      const P = Pliiats(K), G = () => K.G, o = K.o, maa = (x, z) => World.ground(...K.linna(x, z)) - K.raam.y; kere(P, 1);
      const g = maa(-2.95, 13), n = Math.max(1, Math.ceil(Math.abs(FY - g) / .16)), h = (FY - g) / n;
      P.kast(KIVI, -4.6, -4, 10.3, -1.3, FY, 11.6); for (let i = 1; i <= n; i++) P.kast(i % 2 ? 0x989080 : KIVI, -4.6, -4, 11.6 + (i - 1) * .35, -1.3, FY - i * h, 11.6 + i * .35);
      K.pind(-4.6, 10.3, -1.3, 11.6, FY); K.pind(-4.6, 11.6, -1.3, 11.9 + n * .35, (x, z) => FY - Math.min(n, Math.ceil((z - 11.6) / .35)) * h);
      for (const [x0, z0, x1, z1] of [[-15.3, -6.5, 14.6, 6.7], [14.6, -6.5, 24, 4.6], [10.3, -11.1, 20.2, -6.5], [-5.3, 6.6, -.6, 10.3]]) K.takista(x0, -5, z0, x1, 9, z1);
      K.ring(TX, TZ, TR, -5, 25); for (const x of [-14.6, -5.8, .2, 6, 13.9]) for (const s of [6.7, -7.7]) K.takista(x - .5, -5, s, x + .5, 4, s + 1.2);
      silt(K, 'LÜGANUSE KIRIK 1373', 2.5, maa(2.5, 13) + 1.3, 13, 0, 3, .45, '#4a3a2a', '#f4e4b0'); for (const x of [1.1, 3.9]) P.kast(PUU, x - .06, maa(x, 13) - .4, 12.9, x + .06, maa(x, 13) + 1.6, 12.98);
      K.asi('pink', 6, 11, 0, { y: maa(6, 11) }); K.iste(6, 11, 0, { h: .45, y: maa(6, 11) });
      P.lopp();
      K.uks(-2.95, 10.45, 0, { to: 'kirik', label: 'Astu kirikusse', y: FY, w: 2 });
      const vaht = K.inimene({ x: -7, z: 11.5, y: maa(-7, 11.5), a: .3, nimi: 'kellamees Juhan', pose: 'seisab', jutt: ['ümar torn, haruldane asi', 'jõgi on seal all', 'torni trepp on kitsas, hoia kõhtu', 'seinad meeter paks, wifi ei tule', 'tule sisse, vaikselt'], look: { top: 0x2a2a34, hair: 0xb8b0a0, age: 66 } });
      K.tegu({ id: 'torn', x: -18, z: 6, y: maa(-18, 6), r: 2.4, label: 'Vaata torni', fn: () => { const g = G(); g.say(g.P, K.pick(['ümmargune. nurki pole', 'nagu suur küünal', 'kael läheb kangeks']), 2.4); if (!o.torn) { o.torn = 1; g.add(40, 'vaatasid ümarat torni'); hiljem(K, 2.2, () => g.say(vaht, 'nurka ei saa keegi panna', 2.4)); } } });
    },
    kauge(K) { const P = Pliiats(K); kere(P, 0); P.lopp(); },
    sees: {
      kirik: { h: 9, valgus: { taevas: 0xfff4e0, maa: 0x80705c }, tee(K) {
        const P = Pliiats(K), G = () => K.G, o = K.o, say = (w, t) => G().say(w, t, 2.6), tegu = (id, x, z, label, fn, r = 1.5, y = FY) => K.tegu({ id, x, z, y, r, label, fn });
        const x0 = -14.6, x1 = 13.9, z0 = -5.8, z1 = 6, h = 8, cx = 23.3, c0 = -5.2, c1 = 3.6, KY = FY + .35;
        K.pind(x0, z0, x1, z1, FY); K.pind(x1, c0, 16.4, c1, (x) => x < 14.6 ? FY + .17 : KY); K.pind(16.4, c0, cx, c1, KY);
        for (let i = 0; i < 19; i++) for (let j = 0; j < 8; j++) { const x = x0 + i * 1.5, z = z0 + j * 1.475; P.nel((i + j) % 2 ? 0xa8a090 : 0x948c7c, [x, FY, z + 1.475], [x + 1.5, FY, z + 1.475], [x + 1.5, FY, z], [x, FY, z]); }
        P.kast(0x9a9282, x1, FY - .3, c0, x1 + .7, FY + .17, c1); P.kast(0xa8a090, x1 + .7, FY - .3, c0, cx, KY, c1); P.nel(PU, [-13, FY + .012, .7], [13.9, FY + .012, .7], [13.9, FY + .012, -.7], [-13, FY + .012, -.7]);
        K.box(x0, FY + h, z0, x1, FY + h + .2, z1, K.mat(VA), false); K.box(x1, FY + 7, c0, cx, FY + 7.2, c1, K.mat(VA), false);
        const W = K.mat(0xece6d8);
        for (const [a, b, c, d, hh] of [[x0 - .3, z0, x0, z1, h], [x0, z0 - .3, x1, z0, h], [x0, z1, x1, z1 + .3, h], [x1, z0, x1 + .3, c0, h], [x1, c1, x1 + .3, z1, h], [x1, c0 - .3, cx, c0, 7], [x1, c1, cx, c1 + .3, 7], [cx, c0, cx + .3, c1, 7]]) K.box(a, FY - .2, b, c, FY + hh, d, W);
        K.box(x1, FY + 5.4, c0, x1 + .3, FY + h, c1, W, false);
        for (let i = 0; i < 10; i++) { const q = i => { const a = PI - i / 10 * PI; return [Math.cos(a) * 4.4 - .8, 4 + Math.sin(a) * 1.4]; }, [a, b] = q(i), [c, d] = q(i + 1); P.nel(VA, [x1 - .02, b, a], [x1 - .02, d, c], [x1 - .02, 5.6, c], [x1 - .02, 5.6, a]); }
        for (const x of [-7.3, 0, 7.3]) { P.toru(VA, x, FY, 0, .55, .55, .5, 8); P.toru(0xe4ddcc, x, FY + .5, 0, .4, .4, 4.6, 8); P.toru(VA, x, FY + 5.1, 0, .4, .7, .4, 8); K.ring(x, 0, .5, FY, FY + 5); for (const [ex, ez] of [[3.65, 5.8], [-3.65, 5.8], [3.65, -5.8], [-3.65, -5.8]]) for (let i = 0; i < 5; i++) { const q = i => { const u = i / 5; return [x + ex * u, FY + 5.5 + Math.sin(u * H2) * 2.4, ez * u]; }, a = q(i), b = q(i + 1); for (const s of [1, -1]) P.nel(KIVI, [a[0] - .1 * s, a[1], a[2]], [b[0] - .1 * s, b[1], b[2]], [b[0] + .1 * s, b[1], b[2]], [a[0] + .1 * s, a[1], a[2]]); } }
        for (const x of [-11, -5, 1, 7]) { aken(P, x, 2.4, z0 + .01, 0, 1.2, 3.4, 0x9ab8d0, .03); aken(P, x + (x < 0 ? 0 : 2), 2.4, z1 - .01, PI, 1.2, 3.4, 0x9ab8d0, .03); }
        aken(P, cx - .01, 2.4, -.8, -H2, 1.8, 3.2, 0x3a6aa0, .04); for (const [y, z, c] of [[3, -1.1, PU], [3.9, -.5, KU], [4.6, -1.1, 0x2a8a5a]]) P.lapp(c, cx - .01, y, z, -H2, .5, .7, .14);
        P.kast(VA, 21.6, KY, -2.4, 22.6, KY + 1.05, .8); P.kast(PU, 21.55, KY + 1.05, -2.45, 22.65, KY + 1.1, .85); rist(P, 22.3, KY + 1.1, -.8); for (const z of [-1.9, .3]) { P.toru(KU, 22, KY + 1.1, z, .1, .04, .35, 6); P.toru(K.mat(0xffe8a0, { emissive: 0xa08020 }), 22, KY + 1.45, z, .045, .01, .14, 5); } K.takista(21.5, KY, -2.5, 22.7, KY + 1.3, .9);
        P.toru(PUU, 12.6, FY, -4.6, .25, .25, 1.4, 8); P.toru(PUU, 12.6, FY + 1.4, -4.6, .8, .9, 1, 8); P.toru(KU, 12.6, FY + 2.4, -4.6, .95, .95, .08, 8); P.toru(PUU, 12.6, FY + 3.6, -4.6, 1, .1, .5, 8); K.ring(12.6, -4.6, .9, FY, FY + 2.4);
        P.toru(KIVI, 12.4, FY, 3.6, .35, .18, .7, 8); P.toru(KIVI, 12.4, FY + .7, 3.6, .2, .48, .35, 8); P.toru(0x88a8c0, 12.4, FY + 1.04, 3.6, .4, .4, .02, 8); K.ring(12.4, 3.6, .5, FY, FY + 1.2);
        P.kast(PUU, x0, FY + 3.3, z0, -11.6, FY + 3.55, z1); P.kast(PUU, -11.75, FY + 3.55, z0, -11.6, FY + 4.4, z1); for (const z of [-3, 3]) { P.toru(PUU, -11.8, FY, z, .15, .15, 3.3, 8); K.ring(-11.8, z, .2, FY, FY + 3); }
        P.kast(VA, x0 + .1, FY + 3.55, -2.4, -13.6, FY + 5, 2.4); for (let i = 0; i < 15; i++) { const z = -2.1 + i * .3; P.toru(0xc8ccd4, -13.9, FY + 5, z, .1, .1, 1 + Math.abs(Math.sin(i * .9)) * 1.3, 7); }
        const pk = []; for (let i = 0; i < 8; i++) for (const z of [-3.4, 3]) pk.push([-9 + i * 2.4 + (Math.abs((-9 + i * 2.4) % 7.3) < .6 ? .7 : 0), z, H2]); K.kobar('kirikupink', pk.filter(p => !(p[1] > 0 && p[0] > -5 && p[0] < -1)), { w: 3.4, col: 0x8a6440 });
        K.iste(-9, -3.4, H2, { h: .45 }); K.iste(.6, 3, H2, { h: .45 });
        const opet = K.inimene({ x: 19.4, z: -.8, y: KY, a: -H2, nimi: 'õpetaja Meelis', pose: 'seisab', jutt: ['tere tulemast, istu julgelt', 'kirik on vanem kui sinu mured', 'sõbrad võid kaasa tuua. vaiksed', 'torn on lahti, pea ees', 'pühapäeval kell üksteist'], look: { top: 0x141418, hair: 0x7a6a58, age: 49, glasses: 1 } });
        K.inimene({ x: 5.4, z: -3.4, a: H2, nimi: 'memm Aino', pose: 'istub', jutt: ['psst, ma mõtlen', 'siin abiellus mu ema', 'sul on särk pahupidi. vist'], look: { top: 0x4a5a7a, hair: 0xe0e0e0, age: 80, female: 1 } });
        K.kobar('tool', [[15.6, 2.8, H2]], { y: KY, col: PUU });
        tegu('kuunal', 12, -1.8, 'Süüta küünal', () => { const g = G(); leek.visible = true; o.kuunal = 1; say(g.P, K.pick(['poistele', 'et Opel käiks', 'vaikne soov'])); if (!o.kp) { o.kp = 1; g.add(50, 'süütasid küünla'); } }, 1.4);
        P.kast(0x2c2c30, 11.95, FY, -2.55, 12.05, FY + .95, -2.45); P.kast(0x2c2c30, 11.6, FY + .95, -2.8, 12.4, FY + 1, -2.2); P.toru(VA, 12, FY + 1, -2.5, .04, .04, .18, 6); K.ring(12, -2.5, .3, FY, FY + 1.2);
        const leek = new T.Mesh(new T.ConeGeometry(.04, .14, 6), new T.MeshBasicMaterial({ color: 0xffc040 })); leek.position.set(12, FY + 1.25, -2.5); leek.visible = !!o.kuunal; K.g.add(leek); K.lahti(leek);
        tegu('onn', 17.8, -.8, 'Küsi õnnistust', () => { const g = G(); say(opet, K.pick(['mine rahuga, sõida aeglaselt', 'olgu su pea homme kerge', 'hoia sõpru, ka imelikke'])); if (!o.onn) { o.onn = 1; g.add(60, 'said õnnistuse'); } }, 1.6, KY);
        tegu('orel', -10.6, 0, 'Palu orelit', () => { heli(K, 'orel'); hiljem(K, 1.4, () => heli(K, 'orel')); say(opet, K.pick(['organist on õunaaias, lindilt', 'kuula, mitte räägi'])); if (!o.orel) { o.orel = 1; G().add(60, 'kuulasid orelit'); } });
        const koos = new T.Group(); K.mesh(new T.CylinderGeometry(.035, .035, 5, 5), K.mat(0xc8b184), 0, 3.6, 0, koos); K.mesh(new T.CylinderGeometry(.08, .08, .5, 8), K.mat(PU), 0, 1.3, 0, koos); koos.position.set(-13.4, FY, -4.4); K.g.add(koos); K.lahti(koos);
        let kiigub = 0; K.tick((dt, t) => { kiigub = Math.max(0, kiigub - dt); koos.position.y = kiigub ? FY - Math.abs(Math.sin(t * 3)) * .4 : FY; });
        tegu('kell', -12.9, -4.4, 'Tõmba kellaköit', () => { const g = G(); kiigub = 4; for (let i = 0; i < 3; i++) hiljem(K, i * 1.2, () => heli(K, 'kell')); g.toast('BIMM... BAMM...'); if (!o.kell) { o.kell = 1; g.add(100, 'lõid Lüganusel kella'); } }, 1.4);
        P.lapp(PUU, x0 + .02, FY, 0, H2, 1.8, 2.7, .02); silt(K, 'torni', x0 + .08, FY + 2.95, 0, H2, 1.1, .35, '#4a3a2a', '#f4e4b0');
        K.uks(x0 + .2, 0, H2, { to: 'torn', label: 'Roni torni', y: FY, w: 1.6 });
        aken(P, -2.95, FY, z1 - .02, PI, 1.8, 2.1, PUU, .03); K.uks(-2.95, z1 - .2, PI, { to: null, label: 'Mine välja', y: FY, w: 2 });
        P.lopp(); K.valgus(-6, FY + 5.5, 0, 0xffe8c0, 9, 15); K.valgus(7, FY + 5.5, 0, 0xffe8c0, 9, 15); K.valgus(21, KY + 3, -.8, 0xffdca0, 7, 9);
      } },
      torn: { valis: true, h: 3.4, valgus: { taevas: 0xdce8f0, maa: 0x80705c }, tee(K) {
        const P = Pliiats(K), G = () => K.G, o = K.o, r = 3.7, n = 16, q = (i, rr = r) => [TX + Math.sin(i / n * PI * 2) * rr, TZ + Math.cos(i / n * PI * 2) * rr];
        K.pind(TX - r, TZ - r, TX + r, TZ + r, (x, z) => Math.hypot(x - TX, z - TZ) < r ? TY : -1e9);
        const ring = [...Array(n)].map((_, i) => q(i)); P.lagi(0x8a6a48, ring, TY);
        for (let i = 0; i < n; i++) { const a = q(i), b = q(i + 1), aknaga = i % 4 == 1 || i % 4 == 2; const nel = (y0, y1) => P.nel(0xe0d8c6, [b[0], TY + y0, b[1]], [a[0], TY + y0, a[1]], [a[0], TY + y1, a[1]], [b[0], TY + y1, b[1]]); if (aknaga) { nel(0, 1); nel(2.6, 3.4); } else nel(0, 3.4); taka(K, a, b, TY - 1, TY + 3.4, .15); }
        for (let i = 0; i < 4; i++) { const c = q(i * 4); P.toru(PUU, TX + (c[0] - TX) * .45, TY + 3, TZ + (c[1] - TZ) * .45, .1, .1, .4, 6); }
        P.kast(PUU, TX - 2.2, TY + 2.95, TZ - .14, TX + 2.2, TY + 3.2, TZ + .14); P.toru(0x8a7030, TX, TY + 1.85, TZ, .65, .5, .25, 12); P.toru(0x9a8038, TX, TY + 2.1, TZ, .5, .28, .65, 12); P.toru(TOR, TX, TY + 2.75, TZ, .08, .08, .2, 6);
        K.box(TX - r, TY + 3.4, TZ - r, TX + r, TY + 3.6, TZ + r, K.mat(0x6a4a30), false);
        K.uks(TX + r - .2, TZ, -H2, { to: 'kirik', label: 'Roni alla', y: TY, w: 1.4 }); P.lapp(PUU, TX + r - .12, TY, TZ, -H2, 1.3, 2.4, .02);
        K.tegu({ id: 'kella', x: TX, z: TZ + 1.2, y: TY, r: 1.3, label: 'Koputa kella', fn: () => { const g = G(); heli(K, 'kell'); g.say(g.P, K.pick(['BOMM. kõrvad', 'ups. kogu küla kuulis']), 2.4); } });
        K.tegu({ id: 'aknast', x: TX - 2.6, z: TZ, y: TY, r: 1.2, label: 'Vaata aknast', fn: () => { const g = G(); g.say(g.P, K.pick(['seal all on Purtse jõgi', 'lehmad nagu nööbid', 'Opel ootab truult', 'ilus. päris ilus']), 2.6); if (!o.vaade) { o.vaade = 1; g.add(120, 'ronisid Lüganuse torni'); } } });
        K.tegu({ id: 'tuvi', x: TX + .5, z: TZ - 2.4, y: TY, r: 1.2, label: 'Tervita tuvi', fn: () => { const g = G(); g.say(g.P, 'tere, naaber', 2); hiljem(K, 1.6, () => g.toast('kruu')); } });
        P.toru(0x8a8a94, TX + .4, TY + 1, TZ - 3.4, .14, .1, .18, 7); P.toru(0x70707c, TX + .4, TY + 1.18, TZ - 3.32, .08, .05, .12, 6);
        P.lopp(); K.valgus(TX, TY + 2.6, TZ + 1.5, 0xffe8c0, 4, 7);
      } }
    }, tapp: []
  });
}
