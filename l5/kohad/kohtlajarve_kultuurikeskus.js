// Kohtla-Järve kultuurikeskus (1952), Keskallee 36: cream Stalin-era culture palace with a columned portico, pediment, two wings and a miner and a harvester on pedestals; inside the chandelier foyer and the theatre hall. Frame: the middle of the house, +z the front.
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
  const KO = 0xe6c67c, VA = 0xf4eedc, TU = 0x9a8a70, KL = 0x4a6478, PU = 0xa8323a, KU = 0xd8b050, KIVI = 0xb6ab96, KAT = 0x70706c, PRU = 0x6a4a30;
  const KUJU = [[26.9, 18.1], [10.2, 17.9], [9.9, 12.3], [-9.8, 12.3], [-9.8, 18.1], [-27.1, 18], [-27.1, 12.5], [-31.2, 12.3], [-31.2, -11.2], [-27.7, -11.3], [-27.8, -17.7], [-10.3, -17.7], [-10.4, -12.1], [8.6, -12.1], [8.7, -18.5], [26.2, -18.4], [26, -12.5], [30.7, -12.6], [30.8, 11.8], [27, 11.7]];
  const OX = 143883.5, OZ = -1138.6, Y = .7, H = 13;
  const kere = (K, P, lahe) => {
    seinad(KUJU, (a, b, L, an, at) => {
      P.nel(KO, [a[0], -2, a[1]], [b[0], -2, b[1]], [b[0], H, b[1]], [a[0], H, a[1]]);
      if (!lahe) return;
      const m = at(L / 2), sise = Math.abs(m[1] - 12.3) < .1 && Math.abs(m[0]) < 9;
      P.lapp(KIVI, m[0], -2, m[1], an, L + .1, 3.2, .08); P.lapp(VA, m[0], 4.7, m[1], an, L + .2, .35, .1); P.lapp(VA, m[0], H - 1.3, m[1], an, L + .3, .5, .2); P.lapp(VA, m[0], H - .5, m[1], an, L + .7, .55, .4); P.lapp(TU, m[0], H - 1.55, m[1], an, L + .2, .2, .12);
      if (sise) return;
      for (let i = 0, n = Math.floor(L / 3.4); i < n; i++) { const [x, z] = at(L / 2 + (i - (n - 1) / 2) * 3.4); P.lapp(VA, x, 1.55, z, an, 1.7, 2.5, .05); P.lapp(KL, x, 1.7, z, an, 1.35, 2.2, .1); P.lapp(VA, x, 5.8, z, an, 1.8, 4.2, .05); P.kaar(KL, x, 6, z, an, 1.35, 3.8, .1); P.lapp(VA, x, 6, z, an, .08, 3.6, .13); P.lapp(VA, x, 8.1, z, an, 1.35, .08, .13); P.lapp(VA, x, 10.1, z, an, 2.1, .25, .14); }
    });
    seinad(KUJU, (a, b) => P.nel(KAT, [a[0] * 1.02, H, a[1] * 1.02], [b[0] * 1.02, H, b[1] * 1.02], [b[0] * .8, H + 2.6, b[1] * .6], [a[0] * .8, H + 2.6, a[1] * .6]));
    P.lagi(KAT, KUJU.map(p => [p[0] * .8, p[1] * .6]), H + 2.6);
    for (let i = 0; i < 6; i++) { const x = -8.5 + i * 3.4; P.kast(VA, x - .75, Y, 16.55, x + .75, Y + .5, 18.05); P.toru(VA, x, Y + .5, 17.3, .56, .44, 9, lahe ? 12 : 6); P.kast(VA, x - .65, Y + 9.5, 16.65, x + .65, Y + 10, 17.95); if (lahe) { P.toru(KU, x, Y + 9.05, 17.3, .46, .62, .45, 8); K.ring(x, 17.3, .6, -1, 6); } }
    P.kast(VA, -10.4, Y + 10, 12, 10.4, Y + 11.4, 18.1); P.kast(TU, -10.45, Y + 10.45, 12, 10.45, Y + 10.6, 18.15);
    const yf = Y + 11.4, yt = Y + 15.2; P.kolm(KO, [-10.2, yf, 18], [10.2, yf, 18], [0, yt, 18]);
    for (const s of [-1, 1]) { const q = [[s * 10.6, yf, 18.25], [0, yt, 18.25], [0, yt + .5, 18.25], [s * 10.9, yf + .35, 18.25]]; s < 0 ? P.nel(VA, ...q) : P.nel(VA, q[1], q[0], q[3], q[2]); const r = [[s * 10.9, yf + .35, 18.25], [0, yt + .5, 18.25], [0, yt + .5, 12], [s * 10.9, yf + .35, 12]]; s < 0 ? P.nel(KAT, ...r) : P.nel(KAT, r[1], r[0], r[3], r[2]); }
    if (!lahe) return;
    P.toru(KU, 0, yf + 1.7, 17.9, .9, .9, .02, 10); for (let i = 0; i < 16; i++) { const a = i / 16 * PI * 2; P.lapp(KU, Math.sin(a) * 1.15, yf + 1.55 + Math.cos(a) * 1.15, 18, 0, .28, .42, .08); } P.kaar(KU, 0, yf + 1, 18, 0, 1.5, 1.6, .1); P.lapp(PRU, 0, yf + 1.35, 18, 0, .16, 1, .14); P.lapp(PRU, 0, yf + 2.1, 18, 0, .8, .28, .16);
    for (let i = -2; i <= 2; i++) { const x = i * 3.4; P.kaar(VA, x, Y, 12.3, 0, 2.5, 4.4, .06); P.kaar(PRU, x, Y, 12.3, 0, 1.9, 4, .1); P.lapp(KL, x - .45, Y + 1.3, 12.3, 0, .6, 1.8, .14); P.lapp(KL, x + .45, Y + 1.3, 12.3, 0, .6, 1.8, .14); P.lapp(KU, x, Y + 1.1, 12.3, 0, .1, .4, .16); P.kaar(VA, x, Y + 5.6, 12.3, 0, 2, 3.8, .06); P.kaar(KL, x, Y + 5.75, 12.3, 0, 1.6, 3.5, .1); }
    for (const s of [-1, 1]) {
      const x = s * 18.6; P.kast(VA, x - 5, H, 17.4, x + 5, H + .7, 18.3); P.kolm(KO, [x - 4.6, H + .7, 18.2], [x + 4.6, H + .7, 18.2], [x, H + 2.6, 18.2]); P.toru(VA, x - 5 + .4, H + .7, 17.8, .3, .1, 1.3, 6); P.toru(VA, x + 5 - .4, H + .7, 17.8, .3, .1, 1.3, 6);
      const X = s * 13.5, Z = 21.5; P.kast(KIVI, X - 1, -1.5, Z - 1, X + 1, 2, Z + 1); P.kast(VA, X - 1.1, 2, Z - 1.1, X + 1.1, 2.2, Z + 1.1); P.kast(TU, X - .4, 2.2, Z - .2, X - .05, 3.4, Z + .2); P.kast(TU, X + .05, 2.2, Z - .2, X + .4, 3.4, Z + .2); P.toru(TU, X, 3.4, Z, .5, .38, 1.2, 8); P.toru(TU, X, 4.7, Z, .26, .24, .5, 8);
      if (s < 0) { P.toru(TU, X, 5.1, Z, .34, .1, .25, 8); P.kast(PRU, X + .45, 2.4, Z - .08, X + .6, 4.8, Z + .08); P.kast(KAT, X + .1, 4.75, Z - .12, X + .95, 4.95, Z + .12); } else { P.toru(VA, X, 5.05, Z, .34, .12, .25, 8); for (let i = 0; i < 7; i++) P.toru(KU, X - .7 + (i % 3) * .08, 3.6 + i * .12, Z + .1 + (i % 2) * .1, .07, .02, .7, 5); }
      K.takista(X - 1.1, -2, Z - 1.1, X + 1.1, 5, Z + 1.1);
    }
    for (const x of [-7, 7]) { P.lapp(PU, x, Y + 5.6, 18.15, 0, .02, .02); }
  };
  Koht({
    id: 'kohtlajarve_kultuurikeskus', nimi: 'Kohtla-Järve kultuurikeskus', x: OX, z: OZ, a: -1.15, r: 55, kaugus: 600, etak: [432185], takso: [143843, -1121, 0],
    valis(K) {
      const P = Pliiats(K), G = () => K.G, o = K.o, maa = (x, z) => World.ground(...K.linna(x, z)) - K.raam.y; kere(K, P, 1);
      const g = maa(0, 24.5), n = Math.max(1, Math.ceil((Y - g) / .16)), h = (Y - g) / n;
      P.kast(KIVI, -10, -2, 12.3, 10, Y, 18.6); for (let i = 1; i <= n; i++) P.kast(i % 2 ? 0xc4baa4 : KIVI, -10, -2, 18.6 + (i - 1) * .34, 10, Y - i * h, 18.6 + i * .34);
      K.pind(-10, 12.3, 10, 18.6, Y); K.pind(-10, 18.6, 10, 19 + n * .34, (x, z) => Math.max(g, Y - Math.ceil((z - 18.6) / .34) * h));
      seinad(KUJU, (a, b) => taka(K, a, b, -2, 14, .15));
      silt(K, 'KULTUURIKESKUS', 0, Y + 10.72, 18.22, 0, 9, .8, '#f4eedc', '#6a3a20'); silt(K, 'täna: PIDU. vist', -7.6, Y + 1.8, 12.42, 0, 2.2, 1.2, '#a8323a', '#fff');
      for (const s of [-1, 1]) { K.asi('pink', s * 7, 24, 0, { y: maa(s * 7, 24) }); P.toru(0x3a4440, s * 4.5, maa(s * 4.5, 25), 25, .09, .07, 3.6, 6); P.toru(0xfff0c0, s * 4.5, maa(s * 4.5, 25) + 3.6, 25, .28, .2, .35, 8); K.ring(s * 4.5, 25, .15); }
      P.lopp();
      K.uks(0, 12.55, 0, { to: 'fuajee', label: 'Astu kultuurimajja', y: Y, w: 2.2 });
      const piret = K.inimene({ x: 6, z: 16, y: Y, a: -.4, nimi: 'kunstijuht Ljuba', pose: 'seisab', jutt: ['täna laulame, homme ka', 'sambad on ehtsad, ära koputa', 'kaevur ja põimija, noorpaar', 'siin on 500 kohta. vali üks'], look: { top: 0x8a2a4a, hair: 0xb8b0a8, age: 63, female: 1, glasses: 1 } });
      K.tegu({ id: 'sambad', x: 1.7, z: 17.3, y: Y, r: 1.4, label: 'Kallista sammast', fn: () => { const g = G(); g.say(g.P, K.pick(['ei ulatu ümber', 'külm aga uhke', 'kuus tükki, üks on minu']), 2.2); if (!o.sammas) { o.sammas = 1; g.add(30, 'kallistasid sammast'); hiljem(K, 1.8, () => g.say(piret, 'jäta, ta on abielus', 2.2)); } } });
      K.tegu({ id: 'kaevur', x: -13.5, z: 23.2, y: maa(-13.5, 23.2), r: 1.6, label: 'Tervita kaevurit', fn: () => { const g = G(); g.say(g.P, K.pick(['tere mees, vasar raske v', 'vahetus on ammu läbi', 'sa pole liigutanudki']), 2.4); } });
    },
    kauge(K) { const P = Pliiats(K); kere(K, P, 0); P.lopp(); },
    sees: {
      fuajee: { h: 6.6, valgus: { taevas: 0xfff0d8, maa: 0x7a6a58 }, tee(K) {
        const P = Pliiats(K), G = () => K.G, o = K.o, say = (w, t) => G().say(w, t, 2.6), tegu = (id, x, z, label, fn, r = 1.5) => K.tegu({ id, x, z, y: Y, r, label, fn });
        const x0 = -13, x1 = 13, z0 = -1.2, z1 = 12, h = 6.6;
        K.pind(x0, z0, x1, z1, Y);
        for (let i = 0; i < 13; i++) for (let j = 0; j < 7; j++) { const x = x0 + i * 2, z = z0 + j * (z1 - z0) / 7, w = (z1 - z0) / 7; P.nel((i + j) % 2 ? 0xd8cbb0 : 0x8a4a3a, [x, Y, z + w], [x + 2, Y, z + w], [x + 2, Y, z], [x, Y, z]); }
        K.box(x0, Y + h, z0, x1, Y + h + .2, z1, K.mat(0xf4eedc), false);
        for (const [a, b, c, d] of [[x0 - .2, z0, x0, z1], [x1, z0, x1 + .2, z1], [x0, z0 - .2, x1, z0], [x0, z1, x1, z1 + .2]]) K.box(a, Y - .2, b, c, Y + h, d, K.mat(0xecd9a4));
        for (const s of [-1, 1]) for (const z of [2, 8]) { K.box(s * 6 - .45, Y, z - .45, s * 6 + .45, Y + .4, z + .45, K.mat(VA)); P.toru(VA, s * 6, Y + .4, z, .34, .28, h - .9, 12); P.toru(KU, s * 6, Y + h - .5, z, .3, .5, .5, 8); K.ring(s * 6, z, .35, Y, Y + 3); }
        P.toru(0x8a6a2a, 0, Y + 5.3, 5.4, .04, .04, 1.3, 4); for (const [r, y, n] of [[1.4, 4.7, 12], [.8, 5.2, 8]]) { for (let i = 0; i < n; i++) { const a = i / n * PI * 2, x = Math.sin(a) * r, z = 5.4 + Math.cos(a) * r; P.toru(KU, x / 2, Y + y + .1, (z + 5.4) / 2, .05, .05, .05, 4); P.toru(KU, x, Y + y, z, .05, .14, .14, 6); P.toru(K.mat(0xfff8e0, { emissive: 0x8a7a50 }), x, Y + y - .34, z, .01, .09, .32, 5); } } P.toru(KU, 0, Y + 4.4, 5.4, .1, .45, .5, 10);
        P.nel(0x9a2a30, [-1, Y + .012, z1 - .2], [1, Y + .012, z1 - .2], [1, Y + .012, z0 + .1], [-1, Y + .012, z0 + .1]);
        for (let i = -2; i <= 2; i++) P.kaar(KL, i * 3.4, Y, z1, PI, 1.9, 4, .03);
        for (const s of [-1, 1]) { P.kaar(VA, s * 3.4, Y + 1, z0, 0, 2, 3.6, .03); P.kaar(s < 0 ? 0x6a8a5a : 0x5a7aa0, s * 3.4, Y + 1.15, z0, 0, 1.7, 3.3, .06); P.kaar(PRU, s * 3.4, Y + 1.15, z0, 0, .6, 1.8, .08); P.toru(KU, s * 3.4, Y + 2.85, z0 + .1, .25, .25, .03, 8); }
        P.kaar(VA, 0, Y, z0, 0, 2.8, 4.3, .03); P.kaar(PU, 0, Y, z0, 0, 2.3, 3.9, .06); silt(K, 'SAAL', 0, Y + 4.7, z0 + .1, 0, 1.8, .5, '#4a2a1a', '#f0dca0');
        K.uks(0, z0 + .2, 0, { to: 'saal', label: 'Mine saali', y: Y, w: 2 }); K.uks(0, z1 - .2, PI, { to: null, label: 'Mine välja', y: Y, w: 2 });
        for (let i = 0; i < 6; i++) K.asi('nagi', -12.5, 1 + i * 1.1, H2, { y: Y }); K.asi('baarilett', -10.6, 4, H2, { y: Y, w: 4 });
        K.asi('baarilett', 10.6, 4, -H2, { y: Y, w: 4 }); K.asi('pudeliriiul', 12.6, 3, -H2, { y: Y }); K.asi('pudeliriiul', 12.6, 5, -H2, { y: Y }); K.asi('kohvimasin', 10.6, 5.2, -H2, { y: Y + 1.1 }); K.asi('vitriin', 10, 9.4, -H2, { y: Y });
        const zinaida = K.inimene({ x: -11.6, z: 4, y: Y, a: H2, nimi: 'garderoobitädi Zina', pose: 'seisab', jutt: ['jope siia, number sulle', 'number 13 on vaba', 'kaotad numbri, kaotad jope', 'mütsi ma ei võta, ta elab'], look: { top: 0x3a4a6a, hair: 0xd0d0d0, age: 70, female: 1, glasses: 1 } });
        const valja = K.inimene({ x: 11.6, z: 4, y: Y, a: -H2, nimi: 'puhvetipidaja Oleg', pose: 'seisab', jutt: ['pirukas on tänane. umbes', 'kompott on majas', 'vaheaeg kestab kuni õlu otsa', 'lühter kaalub rohkem kui opel'], look: { top: 0xf0ece0, hair: 0x3a2a1a, age: 46 } });
        for (const [x, z] of [[9, 1], [9, 7.5]]) { K.asi('laud_ymar', x - .6, z, 0, { y: Y }); K.asi('tool', x - 1.5, z, H2, { y: Y }); K.iste(x - 1.5, z, H2, { h: .45, y: Y }); }
        tegu('pirukas', 9.4, 3.4, 'Osta pirukas 2 €', () => { const g = G(); if (!g.maksa(2)) return say(valja, 'ilma rahata ainult lõhn'); g.fx('gulp'); say(g.P, K.pick(['kapsas sees, tore', 'soe nagu ahjust', 'leidsin liha. vist'])); }, 1.4);
        tegu('olu', 9.4, 4.8, 'Osta õlu 4 €', () => { const g = G(); if (!g.maksa(4)) return say(valja, 'taskud tühjad v'); g.take('beer'); say(valja, 'saali ära vii'); }, 1.4);
        tegu('jope', -9.4, 4, 'Anna jope hoiule', () => { const g = G(); o.jope = !o.jope; heli(K, 'sammud'); say(zinaida, o.jope ? 'number 7. ära söö ära' : 'siin ta on, triigitud ei ole'); if (!o.hoid) { o.hoid = 1; g.add(40, 'andsid jope garderoobi'); } });
        tegu('lyhter', 0, 5.4, 'Vaata lühtrit', () => say(G().P, K.pick(['kael jäi kinni', 'kui see kukub, olen kuulus', 'palju pirne, üks on läbi'])));
        P.lopp(); K.valgus(0, Y + 4.4, 5.4, 0xffe4b0, 11, 18); K.valgus(-9, Y + 4, 4, 0xfff0d8, 6, 10); K.valgus(9, Y + 4, 4, 0xfff0d8, 6, 10);
      } },
      saal: { h: 9, valgus: { taevas: 0xffe8cc, maa: 0x5a4438 }, tee(K) {
        const P = Pliiats(K), G = () => K.G, o = K.o, say = (w, t) => G().say(w, t, 2.6);
        const x0 = -11, x1 = 11, z0 = -17, z1 = -1.2, h = 9, SY = Y + .9, SZ = -12;
        K.pind(x0, SZ, x1, z1, Y); K.pind(x0, z0, x1, SZ, SY);
        P.nel(0x8a6440, [x0, Y, z1], [x1, Y, z1], [x1, Y, SZ], [x0, Y, SZ]); P.kast(0xa87c4c, x0, Y - .2, z0, x1, SY, SZ);
        K.box(x0, Y + h, z0, x1, Y + h + .2, z1, K.mat(0xf0e8d4), false);
        for (const [a, b, c, d] of [[x0 - .2, z0, x0, z1], [x1, z0, x1 + .2, z1], [x0, z0 - .2, x1, z0], [x0, z1, x1, z1 + .2]]) K.box(a, Y - .2, b, c, Y + h, d, K.mat(0xe4cc94));
        for (const s of [-1, 1]) { for (let i = 0; i < 4; i++) { const z = -2.8 - i * 2.6; P.lapp(VA, s * 10.98, Y, z, -s * H2, .7, 6, .03); P.lapp(KU, s * 10.98, Y + 6, z, -s * H2, 1, .35, .05); } for (const [a, b, y] of [[8, 8.45, SY - .9], [8.45, 10.35, SY + 2.4], [10.35, 11, SY - .9]]) K.box(Math.min(s * a, s * b), y, SZ - .25, Math.max(s * a, s * b), Y + h, SZ, K.mat(0xecd9a4)); for (let i = 0; i < 8; i++) P.toru(i % 2 ? 0xa8323a : 0x8a222c, s * (7.7 - (i % 3) * .25), SY, SZ - .5 - i * .06, .3, .2, 6, 6); K.ring(s * 7.4, SZ - .7, .5, SY, SY + 2); }
        P.kast(0x8a222c, -8, Y + 6.6, SZ - .4, 8, Y + h, SZ - .1); for (let i = 0; i < 16; i++) P.kaar(0xa8323a, -7.5 + i, Y + 6.1, SZ - .05, 0, 1.02, .9, .03); P.toru(KU, 0, Y + 7.9, SZ, .55, .55, .03, 10);
        silt(K, 'ELAGU KULTUUR', 0, Y + 4.6, z0 + .05, 0, 6, .9, '#8a222c', '#f4e4b0');
        for (const s of [-1, 1]) { const a = s * 9.4; for (let i = 0; i < 4; i++) P.kast(PRU, a - .9, Y, SZ + (3 - i) * .35, a + .9, Y + (i + 1) * .225, SZ + (4 - i) * .35); K.pind(a - .9, SZ, a + .9, SZ + 1.4, (x, z) => Y + Math.max(0, .9 - Math.floor((z - SZ) / .35) * .225)); }
        K.takista(x0, Y, SZ - .02, x1, SY - .01, SZ + .02); for (const x of [-10.32, -8.52, 8.48, 10.28]) K.takista(x, Y, SZ, x + .04, Y + .65, SZ + .7);
        K.asi('jukebox', -6, -15.4, .4, { y: SY }); P.kast(0x1a1a1c, 3.6, SY + .7, -15.8, 5.8, SY + 1, -14.6); for (const x of [3.7, 5.6]) P.kast(0x1a1a1c, x, SY, -15.6, x + .15, SY + .7, -15.4); P.lapp(0xf4f0e8, 4.7, SY + .85, -14.6, 0, 1.9, .1, .03); K.takista(3.6, SY, -15.8, 5.8, SY + 1.1, -14.6);
        P.toru(0x44484c, 0, SY, -12.9, .2, .02, .08, 8); P.toru(0x44484c, 0, SY, -12.9, .02, .02, 1.5, 5); P.toru(0x222222, 0, SY + 1.45, -12.9, .06, .08, .16, 8);
        const chairs = []; for (let r = 0; r < 4; r++) for (const x of [-6.4, -5.3, -4.2, -3.1, -2, 2, 3.1, 4.2, 5.3, 6.4]) chairs.push([x, -8.4 + r * 1.55, PI]); K.kobar('tool', chairs, { y: Y, col: 0x9a2a30 });
        for (const [x, z] of [[2, -8.4], [-2, -5.3], [3.1, -3.75]]) K.iste(x, z, PI, { h: .45, y: Y });
        const juht = K.inimene({ x: -3, z: -15, y: SY, a: .2, nimi: 'koorijuht Ella', pose: 'seisab', jutt: ['hinga kõhuga, mitte pirukaga', 'bassi on puudu. tule', 'kaevurid laulsid madalalt', 'mikrofon kuuleb kõike'], look: { top: 0x1c1c24, hair: 0x8a5a3a, age: 52, female: 1 } });
        K.inimene({ x: 8.6, z: -5, y: Y, a: -H2, nimi: 'tantsija Vitja', pose: 'tantsib', jutt: ['valss läheb kolmele', 'ma harjutan pulmadeks', 'astu varba peale, mul on varuks'], look: { top: 0x2a5a8a, hair: 0x2a1a10, age: 33 } });
        K.inimene({ x: -5.3, z: -5.3, y: Y, a: PI, nimi: 'taat Arvo', pose: 'istub', jutt: ['ootan etendust aastast 89', 'ära ees seisa', 'eesriie on sama, mina mitte'], look: { top: 0x4a4a3a, hair: 0xc0c0c0, age: 79 } });
        K.tegu({ id: 'laula', x: 0, z: -12.2, y: SY, r: 1.3, label: 'Laula mikrofoni', fn: () => { const g = G(), n = o.laul = (o.laul || 0) + 1; g.fx('choir'); say(g.P, K.pick(['LAA LAA ÕLLELAAA', 'OPEL, MU OPEL', 'SAARED JA JÄRVEEED'])); hiljem(K, 2.4, () => say(juht, K.pick(['viis oli kuskil mujal', 'julge! väga julge', 'saal on veel püsti']))); if (n == 1) g.add(150, 'laulsid suurel laval'); } });
        K.tegu({ id: 'klaver', x: 4.7, z: -13.8, y: SY, r: 1.3, label: 'Mängi klaverit', fn: () => { const g = G(); heli(K, 'orel'); say(g.P, K.pick(['kirbuvalss. ainult kirbuvalss', 'must klahv kleebib'])); if (!o.klaver) { o.klaver = 1; g.add(60, 'mängisid klaverit'); } } });
        K.tegu({ id: 'kummarda', x: 2.4, z: -12.6, y: SY, r: 1.3, label: 'Kummarda publikule', fn: () => { const g = G(); g.cheer(g.P); g.fx('clank'); say(g.P, 'aitäh, olge lahked'); } });
        K.tegu({ id: 'braavo', x: 0, z: -3, y: Y, r: 1.6, label: 'Hüüa braavo', fn: () => say(G().P, K.pick(['BRAAVO', 'VEEL ÜKS', 'MEIE POISS'])) });
        K.uks(0, z1 - .2, PI, { to: 'fuajee', label: 'Fuajeesse', y: Y, w: 2 }); P.kaar(PU, 0, Y, z1, PI, 2.3, 3.6, .04);
        P.lopp(); K.valgus(0, Y + 7, -13, 0xfff0d0, 11, 16); K.valgus(0, Y + 7.5, -6, 0xffdcb0, 8, 18);
      } }
    }, tapp: []
  });
}
