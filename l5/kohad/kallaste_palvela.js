// Kallaste Old Believers' prayer house: low wooden house with white window frames, a porch tower with a small onion dome and eight-pointed crosses; inside the icon wall, candles, benches along the walls. Frame: the west end, +z out of it, +x south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    return {
      kolm, nel,
      kast(m, x0, y0, z0, x1, y1, z1) { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      toru(m, x, y, z, r0, r1, h, n = 8, a0 = 0) { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } },
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } B.clear(); }
    };
  };
  const sein = (P, m, x0, z0, x1, z1, y0, y1) => { const w = Math.hypot(x1 - x0, z1 - z0) / 4; P.nel(m, [x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0], [[0, y0 / 4], [w, y0 / 4], [w, y1 / 4], [0, y1 / 4]]); };
  const karp = (P, m, x0, z0, x1, z1, y0, y1, kate = m) => { sein(P, m, x0, z1, x1, z1, y0, y1); sein(P, m, x1, z0, x0, z0, y0, y1); sein(P, m, x1, z1, x1, z0, y0, y1); sein(P, m, x0, z0, x0, z1, y0, y1); P.nel(kate, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); };
  const viil = (P, m, g, x0, x1, z0, z1, e, r, o = .35) => {
    const xm = (x0 + x1) / 2, ey = e - o * (r - e) / ((x1 - x0) / 2);
    P.nel(m, [x1 + o, ey, z1 + o], [x1 + o, ey, z0 - o], [xm, r, z0 - o], [xm, r, z1 + o]);
    P.nel(m, [x0 - o, ey, z0 - o], [x0 - o, ey, z1 + o], [xm, r, z1 + o], [xm, r, z0 - o]);
    if (g != null) { P.kolm(g, [x0, e, z1], [x1, e, z1], [xm, r, z1]); P.kolm(g, [x1, e, z0], [x0, e, z0], [xm, r, z0]); }
  };
  const kaar = (P, m, x, y, z, a, w, h, d = .05, terav = 0, u) => {
    const c = Math.cos(a), s = Math.sin(a), l = [[-w / 2, 0], [w / 2, 0]], k = terav ? w * .75 : w / 2;
    for (let i = 0; i <= 8; i++) { const q = i / 8 * PI, X = Math.cos(q) * w / 2; l.push([X, h - k + (terav ? Math.pow(1 - Math.abs(X) / (w / 2), .7) : Math.sin(q)) * k]); }
    const p = ([i, j]) => [x + i * c + d * s, y + j, z - i * s + d * c], t = ([i, j]) => u ? [u[0] + (u[2] - u[0]) * (i / w + .5), u[1] + (u[3] - u[1]) * j / h] : [0, 0], o = [0, h * .45];
    for (let i = 0; i < l.length; i++) { const A = l[i], B = l[(i + 1) % l.length]; P.kolm(m, p(o), p(A), p(B), [t(o), t(A), t(B)]); }
  };
  const aken = (P, x, y, z, a, w, h, raam = 0xf0ece0, klaas = 0x3d5263, terav = 0) => {
    kaar(P, raam, x, y - .14, z, a, w + .32, h + .34, .03, terav); kaar(P, klaas, x, y, z, a, w, h, .06, terav);
    const c = Math.cos(a), s = Math.sin(a), riba = (i0, i1, j0, j1) => { const p = (i, j) => [x + i * c + .08 * s, y + j, z - i * s + .08 * c]; P.nel(raam, p(i0, j0), p(i1, j0), p(i1, j1), p(i0, j1)); };
    riba(-.03, .03, 0, h - w * (terav ? .35 : .15)); for (let j = 1; j < h - w * .7; j += .9) riba(-w / 2, w / 2, j, j + .05);
  };
  const rist = (P, x, y, z, h, m = 0x3a3c40) => { P.kast(m, x - .07, y, z - .07, x + .07, y + h, z + .07); P.kast(m, x - h * .28, y + h * .62, z - .06, x + h * .28, y + h * .74, z + .06); };
  const maal = (P, m, u, x0, y0, x1, y1, z, taha = 0) => { const [a, b, c, d] = u; taha ? P.nel(m, [x1, y0, z], [x0, y0, z], [x0, y1, z], [x1, y1, z], [[a, b], [c, b], [c, d], [a, d]]) : P.nel(m, [x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z], [[a, b], [c, b], [c, d], [a, d]]); };
  const lahter = (x, y, w, h) => [(x + 1) / 512, 1 - (y + h - 1) / 512, (x + w - 1) / 512, 1 - (y + 1) / 512];
  const saal = (K, P, x0, x1, z0, z1, h, m, por, lagi) => {
    K.pind(x0, z0, x1, z1, 0);
    const n = Math.max(2, Math.round((x1 - x0) / .9)), w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) P.nel(i % 2 ? por : new T.Color(por).multiplyScalar(.93).getHex(), [x0 + i * w, 0, z1], [x0 + (i + 1) * w, 0, z1], [x0 + (i + 1) * w, 0, z0], [x0 + i * w, 0, z0]);
    sein(P, m, x0, z0, x1, z0, 0, h); sein(P, m, x1, z1, x0, z1, 0, h); sein(P, m, x0, z1, x0, z0, 0, h); sein(P, m, x1, z0, x1, z1, 0, h);
    if (lagi != null) P.nel(lagi, [x0, h, z0], [x1, h, z0], [x1, h, z1], [x0, h, z1]);
    K.takista(x0 - .5, 0, z0 - .5, x0, h, z1 + .5); K.takista(x1, 0, z0 - .5, x1 + .5, h, z1 + .5); K.takista(x0, 0, z0 - .5, x1, h, z0); K.takista(x0, 0, z1, x1, h, z1 + .5);
  };
  const uksSein = (P, x, z, a, w = 1.8, h = 2.9, m = 0x6a4528, terav = 0) => {
    kaar(P, 0xd8cfbc, x, 0, z, a, w + .4, h + .25, .02, terav); kaar(P, m, x, .01, z, a, w, h, .05, terav);
    const c = Math.cos(a), s = Math.sin(a), p = (i, j) => [x + i * c + .07 * s, j, z - i * s + .07 * c];
    P.nel(0x3a2614, p(-.02, 0), p(.02, 0), p(.02, h - w * .4), p(-.02, h - w * .4)); for (const i of [-.16, .08]) P.nel(0x222222, p(i, 1), p(i + .08, 1), p(i + .08, 1.12), p(i, 1.12));
  };
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8), hiljem = (K, s, f) => K.G?.hiljem?.(s, f);
  const tegu = (K, id, x, z, label, fn, r = 1.6) => K.tegu({ id, x, z, r, label, fn });
  const jutt = (K, m, l, s = 2.4) => K.G.say(m, K.pick(l), s);
  const punkt = (K, k, n, txt) => { if (!K.o[k]) { K.o[k] = 1; K.G.add(n, txt); } };
  const PU = 0xc7c39a, PT = 0xb3af88, VA = 0xf2efe4, KA = 0x5e7a68, SI = 0x2f5a8a, KU = 0xc9a03a, TU = 0x54331e;
  const rist8 = (P, x, y, z, h, m = KU) => { P.kast(m, x - .05, y, z - .05, x + .05, y + h, z + .05); P.kast(m, x - h * .28, y + h * .62, z - .04, x + h * .28, y + h * .7, z + .04); P.kast(m, x - h * .13, y + h * .82, z - .04, x + h * .13, y + h * .89, z + .04); const w = h * .18; for (const [a, b] of [[z + .045, 1], [z - .045, -1]]) { const p = [x - w * b, y + h * .38, a], q = [x + w * b, y + h * .26, a]; P.nel(m, p, q, [q[0], q[1] + h * .06, a], [p[0], p[1] + h * .06, a]); } };
  const kere = (P, lahe) => {
    const lauad = (x0, z0, x1, z1, y0, y1) => { karp(P, PU, x0, z0, x1, z1, y0, y1); if (lahe) for (let y = y0 + .45; y < y1; y += .45) P.kast(PT, x0 - .015, y, z0 - .015, x1 + .015, y + .05, z1 + .015); for (const x of [x0, x1]) for (const z of [z0, z1]) P.kast(VA, x - .14, y0, z - .14, x + .14, y1, z + .14); };
    karp(P, 0x8a8478, -6.45, -21.85, 6.45, 0, -.3, .5);
    lauad(-6.4, -21.8, 6.4, -3.6, .5, 4.8); viil(P, KA, PU, -6.4, 6.4, -21.8, -3.6, 4.8, 8.4, .5);
    lauad(-3.2, -3.8, 3.2, 0, .1, 8); P.kast(VA, -3.4, 8, -4, 3.4, 8.25, .2);
    P.toru(KA, 0, 8.25, -1.9, 4.3, 1.9, 1.8, 4, PI / 4);
    P.toru(PU, 0, 9.6, -1.9, 1.5, 1.5, 2.2, 8, PI / 8); P.toru(VA, 0, 11.8, -1.9, 1.75, 1.75, .2, 8, PI / 8);
    const sibul = (x, y, z, s) => { P.toru(SI, x, y, z, .55 * s, 1.05 * s, .6 * s, 8); P.toru(SI, x, y + .6 * s, z, 1.05 * s, .8 * s, .65 * s, 8); P.toru(SI, x, y + 1.25 * s, z, .8 * s, .08 * s, 1.1 * s, 8); P.toru(KU, x, y + 2.3 * s, z, .1 * s, .14 * s, .2 * s, 6); rist8(P, x, y + 2.45 * s, z, 1.5 * s); };
    sibul(0, 12, -1.9, 1.15);
    P.toru(PU, 0, 8.1, -18.5, .7, .7, 1, 8); sibul(0, 9.1, -18.5, .7);
    for (const [a, x, z] of [[0, 0, -.4], [H2, 1.4, -1.9], [-H2, -1.4, -1.9], [PI, 0, -3.3]]) kaar(P, 0x24211e, x, 10, z, a, .8, 1.5, .06);
    if (!lahe) return;
    const A = (x, y, z, a, w, h) => { aken(P, x, y, z, a, w, h, VA, 0x35485a); const c = Math.cos(a), s = Math.sin(a); P.kolm(VA, [x - (w / 2 + .3) * c + .06 * s, y + h + .25, z + (w / 2 + .3) * s + .06 * c], [x + (w / 2 + .3) * c + .06 * s, y + h + .25, z - (w / 2 + .3) * s + .06 * c], [x + .06 * s, y + h + .75, z + .06 * c]); };
    for (const s of [-1, 1]) { for (let i = 0; i < 4; i++) A(s * 6.42, 1.5, -6 - i * 4.3, s * H2, 1.1, 2.4); A(s * 4.8, 1.5, -3.6, 0, 1, 2.2); A(s * 3.22, 4.8, -1.9, s * H2, .9, 2); }
    A(0, 4.6, 0, 0, 1.2, 2.4); for (const x of [-2.6, 2.6]) A(x, 1.5, -21.82, PI, 1.1, 2.4);
    uksSein(P, 0, 0, 0, 1.8, 3, 0x6a4528);
    P.kolm(VA, [-1.6, 3.5, .1], [1.6, 3.5, .1], [0, 4.4, .1]); rist8(P, 0, 3.55, .16, .75);
    P.kast(0x8a8478, -1.6, -.2, 0, 1.6, .1, 1.2);
  };
  let MI;
  const ikoonid = K => MI || (MI = K.tex(512, 512, g => {
    const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, O = (c, x, y, r) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
    ['#7a2a28', '#2c4a6e', '#33573a', '#5a3a62', '#7a5a22', '#24505a', '#6a2a3a', '#3a3a6a'].forEach((c, i) => { const x = (i % 4) * 128, y = (i >> 2) * 192; F('#5a3a1c', x, y, 128, 192); F('#d0a648', x + 8, y + 8, 112, 176); F('#8a6420', x + 14, y + 14, 100, 164); F('#d8b256', x + 18, y + 18, 92, 156); O('#f0d27a', x + 64, y + 66, 36); O('#8a6420', x + 64, y + 66, 32); O('#f0d27a', x + 64, y + 66, 30); g.fillStyle = c; g.beginPath(); g.moveTo(x + 26, y + 174); g.quadraticCurveTo(x + 30, y + 88, x + 64, y + 88); g.quadraticCurveTo(x + 98, y + 88, x + 102, y + 174); g.fill(); O('#caa276', x + 64, y + 68, 17); F('#4a2e18', x + 46, y + 48, 36, 12); F('#e8d8b0', x + 60, y + 96, 8, 60); });
    F('#2a1a10', 0, 384, 256, 128); F('#e8dcb8', 8, 392, 240, 112); g.fillStyle = '#3a2418'; for (let i = 0; i < 8; i++) F('#5a3a28', 18, 402 + i * 12, 100 - (i % 3) * 8, 4), F('#5a3a28', 134, 402 + i * 12, 100 - (i % 2) * 14, 4);
  }));
  Koht({
    id: 'kallaste_palvela', nimi: 'Kallaste palvemaja', x: 141308.9, z: 81443.65, a: -1.873, r: 30, kaugus: 500, etak: [352824], takso: [141312, 81463, 2.73],
    valis(K) {
      const P = Pliiats(K); kere(P, 1); P.lopp();
      K.takista(-6.4, -2, -21.8, 6.4, 6, -3.8); K.takista(-3.2, -2, -3.8, 3.2, 8, 0);
      K.pind(-1.6, 0, 1.6, 1.2, .1);
      K.uks(0, .15, 0, { to: 'palve', label: 'Astu palvemajja', w: 1.8 });
      const m = K.inimene({ x: 3.8, z: 2, a: -.5, nimi: 'naabrimees Fjodor', pose: 'seisab', jutt: ['puust maja, üle kahesaja aasta', 'sisse tulles müts peast', 'kalale lähen pärast', 'ristil on kaheksa otsa'], look: { top: 0x39424a, hair: 0xc0c0c0, age: 70 } });
      tegu(K, 'rist', -4, 2.2, 'Loe risti otsi', () => { K.G.say(K.G.P, K.pick(['kaheksa. lugesin kaks korda', 'alumine on viltu', 'meie kambas viis. siin kaheksa']), 2.6); punkt(K, 'rist', 30, 'lugesid risti otsi'); hiljem(K, 2.4, () => jutt(K, m, ['nii peabki', 'viltu on meelega'])); }, 2);
    },
    kauge(K) { World.ground(141308.9, 81443.65); const P = Pliiats(K); kere(P, 0); P.lopp(); },
    sees: {
      palve: { h: 4.4, valgus: { taevas: 0xffeccc, maa: 0x7a6a56 }, tee(K) {
        const P = Pliiats(K), M = ikoonid(K), SE = 0xd9d2b4, o = K.o;
        saal(K, P, -5.9, 5.9, -21.3, -.5, 4.4, SE, 0x94704a, 0xcbb488);
        for (let z = -3; z > -21; z -= 3.6) P.kast(TU, -5.9, 4.2, z - .1, 5.9, 4.39, z + .1);
        for (const s of [-1, 1]) { for (let i = 0; i < 4; i++) aken(P, s * 5.89, 1.3, -6 - i * 4.3, -s * H2, 1.1, 2.3, VA, 0xb0c8d8); P.kast(0x8a6a46, s < 0 ? -5.9 : 5.4, 0, -19, s < 0 ? -5.4 : 5.9, .46, -3); K.takista(s < 0 ? -5.9 : 5.4, 0, -19, s < 0 ? -5.4 : 5.9, .5, -3); for (const z of [-5, -11, -16]) K.iste(s * 5.6, z, -s * H2, { h: .46 }); }
        uksSein(P, 0, -.51, PI, 1.8, 3); K.uks(0, -.7, PI, { to: null, label: 'Mine välja', w: 1.8 });
        P.kast(0x7a4a2a, -5.9, 0, -21.3, 5.9, .9, -20.6); K.takista(-5.9, 0, -21.3, 5.9, 2, -20.5);
        P.kast(TU, -5.4, .9, -21.3, 5.4, 4.1, -21.15);
        const ik = (i, x, y, w, h) => maal(P, M, lahter((i % 4) * 128, (i >> 2) * 192, 128, 192), x - w / 2, y, x + w / 2, y + h, -21.13);
        for (let i = 0; i < 9; i++) if (i != 4) ik(i % 8, -4.8 + i * 1.2, 1.15, .95, 1.4);
        ik(1, 0, 1.15, 1.3, 1.95); for (let i = 0; i < 11; i++) ik((i + 3) % 8, -4.75 + i * .95, 3.2, .6, .85);
        rist8(P, 0, 3.15, -21.05, .95);
        for (const x of [-3.6, -1.6, 1.6, 3.6]) { P.toru(0x8a6a2a, x, 3, -20.9, .012, .012, 1.4, 4); P.toru(0xa03028, x, 2.82, -20.9, .09, .12, .18, 6); P.toru(0xffd060, x, 3, -20.9, .035, 0, .1, 5); }
        P.kast(TU, -.7, 0, -18.9, .7, 1, -18.3); P.nel(0x7a2a30, [-.75, 1.02, -18.25], [.75, 1.02, -18.25], [.75, 1.16, -18.95], [-.75, 1.16, -18.95]); maal(P, M, lahter(0, 384, 256, 128), -.4, 1.2, .4, 1.55, -18.75); K.takista(-.75, 0, -19, .75, 1.3, -18.2);
        for (const s of [-1, 1]) { const x = s * 3; P.toru(KU, x, 0, -19.4, .25, .05, .12, 8); P.toru(KU, x, .12, -19.4, .04, .04, 1, 6); P.toru(KU, x, 1.1, -19.4, .1, .38, .14, 10); for (let i = 0; i < 7; i++) { const a = i / 7 * PI * 2; P.toru(0xe8d890, x + Math.sin(a) * .27, 1.24, -19.4 + Math.cos(a) * .27, .016, .016, .18 + (i % 3) * .05, 4); } K.ring(x, -19.4, .45, 0, 1.5); }
        for (const x of [-1.4, 0, 1.4]) P.nel(0x8a2a30, [x - .5, .012, -15], [x + .5, .012, -15], [x + .5, .012, -17.4], [x - .5, .012, -17.4]);
        P.kast(0x7a4a2a, 4.3, 0, -2.6, 5.3, 1, -1.4); K.takista(4.3, 0, -2.6, 5.3, 1.1, -1.4); for (let i = 0; i < 12; i++) P.kast(0xe8d890, 4.45 + (i % 4) * .2, 1, -2.4 + (i >> 2) * .3, 4.47 + (i % 4) * .2, 1.3, -2.38 + (i >> 2) * .3);
        for (let i = 0; i < 5; i++) P.kast(TU, -5.88, 1.7, -2.6 + i * .34, -5.75, 1.78, -2.4 + i * .34);
        P.lopp(); K.valgus(0, 3, -19.5, 0xffc878, 10, 14); K.valgus(0, 3.8, -10, 0xffe8c0, 7, 18); K.valgus(0, 3, -3, 0xffdca8, 3, 8);
        const n = K.inimene({ x: 2.4, z: -18, a: -.3, nimi: 'eestlaulja Uljana', pose: 'seisab', jutt: ['pinke on vähe, siin seistakse', 'naised vasakul, mehed paremal. või vastupidi', 'su semud seisid viis minutit. rekord', 'raamat on vanem kui su opel'], look: { top: 0x24304a, hair: 0xa8a098, age: 66, female: 1 } });
        K.inimene({ x: -5.45, z: -8, a: H2, nimi: 'vanaisa Ignat', pose: 'istub', jutt: ['jalad puhkavad, palve mitte', 'vaikselt on hea', 'habet võiks sul ka olla'], look: { top: 0x1c1c20, hair: 0xe8e8e8, age: 84 } });
        tegu(K, 'kuunal', 3, -18.4, 'Süüta küünal', () => { const g = K.G; if (!o.kuunal) o.kuunal = 1; heli(K, 'sammud'); g.say(g.P, K.pick(['poiste eest', 'et ma täna targem oleks', 'et Alx telefoni leiaks']), 2.4); punkt(K, 'kuunal2', 50, 'süütasid küünla'); }, 1.5);
        tegu(K, 'seis', 0, -16.2, 'Seisa vaikselt', () => { const g = K.G; g.say(g.P, '...', 3); hiljem(K, 3.2, () => { g.say(g.P, K.pick(['pea läks selgeks', 'ma suutsingi vait olla', 'poisid ei usuks']), 2.6); punkt(K, 'vaikus', 80, 'seisid terve minuti vaikselt'); }); }, 1.4);
        tegu(K, 'ikoon', -3.6, -19, 'Vaata ikoone', () => jutt(K, n, ['mõni on mitusada aastat vana', 'käega ei puutu', 'lambid põlevad pühapäeval']), 1.4);
        tegu(K, 'mits', -4.6, -2, 'Võta müts peast', () => { jutt(K, K.G.P, ['mul polegi mütsi', 'juuksed jäid püsti', 'võtsin ära, ausalt']); punkt(K, 'mits', 20, 'käitusid viisakalt'); }, 1.6);
      } }
    }, tapp: []
  });
}
