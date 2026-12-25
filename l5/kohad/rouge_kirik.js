// Rõuge Maarja kirik (1730, raised 1860): the white church above the lakes, red roof, square west tower with clocks and a dark cap, tall round-headed windows; inside a light hall with a mirrored vault, altar painting, pulpit on the right, organ loft, and the tower to climb. Frame: the west door, +z out, +x south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const VA = 0xf1eee6, VH = 0xd6d0c2, RK = 0x9c4436, TK = 0x3b4a48, KU = 0xc9a03a, TU = 0x5a3a22, AK = 0x4a6478, SE = 0xf4f1e8;
  const Y = 4.2, TY = 16.8;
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
  const sein = (P, m, x0, z0, x1, z1, y0, y1) => P.nel(m, [x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0]);
  const kaar = (P, m, x, y, z, a, w, h, d = .05) => {
    const c = Math.cos(a), s = Math.sin(a), l = [[-w / 2, 0], [w / 2, 0]]; for (let i = 0; i <= 8; i++) { const q = i / 8 * PI; l.push([Math.cos(q) * w / 2, h - w / 2 + Math.sin(q) * w / 2]); }
    const p = ([i, j]) => [x + i * c + d * s, y + j, z - i * s + d * c], o = [0, h * .45];
    for (let i = 0; i < l.length; i++) P.kolm(m, p(o), p(l[i]), p(l[(i + 1) % l.length]));
  };
  const riba = (P, m, x, y, z, a, i0, j0, i1, j1, d) => { const c = Math.cos(a), s = Math.sin(a), p = (i, j) => [x + i * c + d * s, y + j, z - i * s + d * c]; P.nel(m, p(i0, j0), p(i1, j0), p(i1, j1), p(i0, j1)); };
  const aken = (P, x, y, z, a, w, h, m = AK, raam = VA) => { kaar(P, VH, x, y - .2, z, a, w + .45, h + .45, .03); kaar(P, m, x, y, z, a, w, h, .07); riba(P, raam, x, y, z, a, -.04, 0, .04, h - .1, .1); for (let k = 1; k < 4; k++) riba(P, raam, x, y, z, a, -w / 2, k * (h - w / 2) / 3.2, w / 2, k * (h - w / 2) / 3.2 + .07, .1); };
  const kell = (P, x, y, z, a) => { const c = Math.cos(a), s = Math.sin(a), q = (r, t, d) => [x + Math.cos(t) * r * c + d * s, y + Math.sin(t) * r, z - Math.cos(t) * r * s + d * c]; for (const [r, m, d] of [[1, KU, .06], [.86, 0x1c2430, .09]]) for (let i = 0; i < 12; i++) P.kolm(m, q(0, 0, d), q(r, i / 12 * PI * 2, d), q(r, (i + 1) / 12 * PI * 2, d)); riba(P, KU, x, y, z, a, -.04, 0, .04, .7, .12); riba(P, KU, x, y, z, a, 0, -.04, .48, .04, .12); };
  const rist = (P, x, y, z, h) => { P.kast(KU, x - .06, y, z - .06, x + .06, y + h, z + .06); P.kast(KU, x - h * .3, y + h * .62, z - .05, x + h * .3, y + h * .74, z + .05); };
  const NURK = [[0, 0, 3.6], [H2, 3.6, -3.6], [-H2, -3.6, -3.6], [PI, 0, -7.2]];
  const kere = (P, lahe, torn = 1) => {
    for (const [x0, z0, x1, z1] of [[9, -5.5, 9, -38.9], [-9, -38.9, -9, -5.5], [9, -38.9, -9, -38.9], [-9, -5.5, 9, -5.5]]) sein(P, VA, x0, z0, x1, z1, -2.5, 9);
    P.nel(RK, [9.6, 9, -5.5], [9.6, 9, -39.5], [0, 15.6, -32], [0, 15.6, -5.5]); P.nel(RK, [-9.6, 9, -39.5], [-9.6, 9, -5.5], [0, 15.6, -5.5], [0, 15.6, -32]); P.kolm(RK, [9.6, 9, -39.5], [-9.6, 9, -39.5], [0, 15.6, -32]);
    P.kolm(VA, [-9, 9, -5.5], [9, 9, -5.5], [0, 15.2, -5.5]);
    if (torn) {
      for (const [x0, z0, x1, z1] of [[-3.6, 0, 3.6, 0], [3.6, -7.2, -3.6, -7.2], [3.6, 0, 3.6, -7.2], [-3.6, -7.2, -3.6, 0]]) sein(P, VA, x0, z0, x1, z1, -2.5, 21);
      P.toru(TK, 0, 21.1, -3.6, 5.3, 5.1, .35, 4, PI / 4); P.toru(TK, 0, 21.4, -3.6, 4.2, 4, 1.4, 8, PI / 8); P.toru(TK, 0, 22.8, -3.6, 4, 2.4, 1.6, 8, PI / 8); P.toru(TK, 0, 24.4, -3.6, 2.4, 1.3, .7, 8, PI / 8);
      P.toru(VA, 0, 25.1, -3.6, 1.1, 1.1, 1.6, 8, PI / 8); P.toru(TK, 0, 26.7, -3.6, 1.45, .55, 1, 8, PI / 8); P.toru(TK, 0, 27.7, -3.6, .55, 0, 3, 8); rist(P, 0, 30.4, -3.6, 1.8);
      for (const [a, X, Z] of NURK) { kell(P, X, 19.4, Z, a); aken(P, X, 13.8, Z, a, 1.6, 3.4, 0x2a2a2c, VH); if (lahe) kaar(P, AK, X * .31, 25.3, -3.6 + (Z + 3.6) * .31, a, .6, 1.1, .06); }
      for (const y of [12.6, 17.8, 20.9]) P.kast(VH, -3.8, y, -7.4, 3.8, y + .28, .2);
    }
    for (const [x0, z0, x1, z1] of [[9, -19, 14.6, -19], [14.6, -19, 14.6, -27.5], [14.6, -27.5, 9, -27.5]]) sein(P, VA, x0, z0, x1, z1, -2.5, 4.6);
    P.nel(RK, [15, 4.6, -18.7], [15, 4.6, -27.8], [9, 7.6, -27.8], [9, 7.6, -18.7]); P.kolm(VA, [9, 4.6, -19], [14.6, 4.6, -19], [9, 7.4, -19]); P.kolm(VA, [14.6, 4.6, -27.5], [9, 4.6, -27.5], [9, 7.4, -27.5]);
    for (const s of [-1, 1]) for (let i = 0; i < 5; i++) { const z = -9.4 - i * 6.4; if (s > 0 && i > 1 && i < 4) continue; aken(P, s * 9, 2.4, z, s * H2, 1.5, 4.8); }
    for (const x of [-4.5, 4.5]) aken(P, x, 2.4, -38.9, PI, 1.5, 4.8);
    if (!lahe) return;
    aken(P, 14.6, 1.4, -23.2, H2, 1, 2.2);
    for (const s of [-1, 1]) { aken(P, s * 6.4, 2.4, -5.5, 0, 1.5, 4.8); P.kast(VH, Math.min(s * 9, s * 9.25), 8.6, -39.1, Math.max(s * 9, s * 9.25), 9, -5.4);
      for (const z of [-6.2, -12.6, -19, -25.4, -31.8, -38.2]) P.kast(VH, Math.min(s * 9, s * 9.14), -.5, z - .35, Math.max(s * 9, s * 9.14), 8.6, z + .35);
      for (const x of [s * 3.3, s * 8.8]) P.kast(VH, x - .3, -.5, x == s * 3.3 ? -.05 : -5.55, x + .3, x == s * 3.3 ? 12.6 : 8.8, x == s * 3.3 ? .14 : -5.36); }
    P.kast(VH, -9.2, -2.5, -39.1, 9.2, .25, -38.9);
    kaar(P, VH, 0, 0, 0, 0, 3, 4.1, .04); kaar(P, TU, 0, 0, 0, 0, 2.3, 3.6, .09); riba(P, 0x2e1c10, 0, 0, 0, 0, -.03, 0, .03, 3.5, .11); for (const s of [-1, 1]) riba(P, KU, 0, 0, 0, 0, s * .18 - .04, 1.5, s * .18 + .04, 1.66, .12);
    P.kolm(VH, [-2.2, 4.5, .16], [2.2, 4.5, .16], [0, 5.9, .16]); aken(P, 0, 7, 0, 0, 1.3, 3.2); rist(P, 0, 15.3, -5.4, 1.2);
  };
  const nali = (K, id, x, z, label, read, { y = 0, r = 1.3, p = 30, add, fx, heli, kes, hind, fn } = {}) => K.tegu({ id, x, z, y, r, label, fn() {
    const g = K.G, o = K.o; if (hind && !g.maksa?.(hind)) return g.say(g.P, 'raha sai otsa', 2);
    const n = o[id] = (o[id] || 0) + 1; if (fx) g.fx?.(fx); if (heli) g.varu?.helid?.mangi(heli, g.P?.p?.x, g.P?.p?.z, .8);
    g.say(kes || g.P, read[(n - 1) % read.length], 2.4); if (add && n == 1) g.add(p, add); fn?.(n, g); } });
  let MAAL;
  Koht({
    id: 'rouge_kirik', nimi: 'Rõuge kirik', x: 132410.6, z: 185402.6, a: -H2, r: 50, kaugus: 700, etak: [67737], takso: [132405, 185370, 1.5],
    kauge(K) { World.ground(132410.6, 185402.6); const P = Pliiats(K); kere(P, 0); P.lopp(); },
    valis(K) {
      const W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, P = Pliiats(K); kere(P, 1); P.lopp();
      K.takista(-9, -3, -38.9, -3.6, 12, -5.5); K.takista(3.6, -3, -38.9, 9, 12, -5.5); K.takista(-3.6, -3, -38.9, 3.6, 12, -.02); K.takista(9, -3, -27.5, 14.6, 6, -19);
      K.pind(-1.6, -.1, 1.6, 2.4, (x, z) => Math.max(.05, maa(x, z) + .02));
      K.uks(0, .1, 0, { to: 'kirik', label: 'Astu kirikusse', w: 2.2, y: Math.max(0, maa(0, 1)) });
      { const x = -5.5, z = 3.5, y = maa(x, z); K.asi('pink', x, z, .3, { y }); K.iste(x, z, .3, { h: .45, y }); }
      { const x = 4.8, z = 2.6, y = maa(x, z), P2 = K.box.bind(K); P2(x - .7, y - .3, z - .05, x - .6, y + 1.5, z + .05, K.mat(TU), false); P2(x + .6, y - .3, z - .05, x + .7, y + 1.5, z + .05, K.mat(TU), false); const s = K.silt('RÕUGE\nMAARJA KIRIK', 1.5, .8, { bg: '#e8e2d0', fg: '#2a2018' }); s.position.set(x, y + 1.25, z + .08);
        nali(K, 'silt', x, z + 1, 'Loe silti', ['ehitatud 1730, kõrgemaks 1860', 'torni saab ronida', 'all on järved, üks on väga sügav', 'sees räägi vaikselt'], { y: maa(x, z + 1), add: 'lugesid kiriku silti' }); }
      K.tegu({ id: 'torn', x: -9, z: 8, y: maa(-9, 8), r: 2, label: 'Vaata torni', fn: () => { const g = K.G, n = K.o.t = (K.o.t || 0) + 1; g.say(g.P, ['valge nagu pühapäevasärk', 'kell käib õigesti, mina hiljaks', 'kael jäi kangeks'][(n - 1) % 3], 2.4); if (n == 1) g.add(30, 'vaatasid torni'); } });
      K.inimene({ x: 3, z: 5, y: maa(3, 5), a: -.3, nimi: 'kirikumees Arvo', pose: 'seisab', jutt: ['uks on lahti, pühi jalad', 'torni ronimine teeb kõhnaks', 'siit mäelt näeb järvi', 'valgeks värvisime eelmisel suvel. vist', 'Opelit kirikusse ei lasta'], look: { top: 0x2c3438, hair: 0xb8b4ac, age: 63 } });
    },
    sees: {
      kirik: { h: 11, valgus: { taevas: 0xfff8ea, maa: 0x8c7e6a }, tee(K) {
        const P = Pliiats(K), o = K.o, x0 = -8.6, x1 = 8.6, z0 = -38.4, z1 = -6, tk = (a, b, c, d, y0 = 0, y1 = 5) => K.takista(a, y0, b, c, y1, d), nel = (m, a, b, c, d) => P.nel(m, a, b, c, d), S = K.mat(SE, { emissive: 0x2c2a26 });
        tk(x0 - .5, z0, x0, z1, 0, 10); tk(x1, z0, x1 + .5, z1, 0, 10); tk(x0, z1, x1, z1 + .5, 0, 10); tk(x0, z0 - .5, x1, z0, 0, 10);
        K.pind(x0, z0, x1, z1, (x, z) => z < -34 ? .36 : z < -33.3 ? .18 : 0);
        nel(0x8a6a4c, [x0, 0, z1], [x1, 0, z1], [x1, 0, z0], [x0, 0, z0]); nel(0x8c2c2c, [-.8, .012, z1], [.8, .012, z1], [.8, .012, -33.3], [-.8, .012, -33.3]);
        for (const [z, y] of [[-33.3, .18], [-34, .36]]) { nel(0xc8c2b4, [-6, y, z], [6, y, z], [6, y, z - (y > .2 ? 4.4 : .7)], [-6, y, z - (y > .2 ? 4.4 : .7)]); nel(0xa8a294, [-6, y - .18, z], [6, y - .18, z], [6, y, z], [-6, y, z]); }
        sein(P, S, x1, z1, x0, z1, 0, 8); sein(P, S, x0, z0, x1, z0, 0, 8); sein(P, S, x0, z1, x0, z0, 0, 8); sein(P, S, x1, z0, x1, z1, 0, 8);
        const a = [[x0, 8, z1], [x1, 8, z1], [x1, 8, z0], [x0, 8, z0]], b = [[x0 + 3, 10.6, z1 - 3], [x1 - 3, 10.6, z1 - 3], [x1 - 3, 10.6, z0 + 3], [x0 + 3, 10.6, z0 + 3]];
        for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; nel(0xe9e4d6, a[j], a[i], b[i], b[j]); } nel(0xfaf7ee, b[0], b[3], b[2], b[1]);
        for (const [X0, Z0, X1, Z1] of [[x0, z1 - .06, x0, z0 + .06], [x1, z0 + .06, x1, z1 - .06]]) P.kast(VH, Math.min(X0, X1) - .06, 7.8, Math.min(Z0, Z1), Math.max(X0, X1) + .06, 8.05, Math.max(Z0, Z1));
        for (const s of [-1, 1]) for (let i = 0; i < 5; i++) { const z = -9.4 - i * 6.4; aken(P, s * 8.58, 2.4, z, -s * H2, 1.5, 4.8, 0xbcd8ea); }
        P.kast(VH, -3.6, .36, z0, 3.6, 1.2, z0 + .5); for (const x of [-3, -2.1, 2.1, 3]) { P.toru(0xf8f5ec, x, 1.2, z0 + .45, .26, .22, 4.6, 10); P.toru(KU, x, 5.8, z0 + .45, .24, .36, .3, 8); }
        P.kast(VH, -3.5, 6.1, z0, 3.5, 6.6, z0 + .8); P.kolm(VH, [-3.5, 6.6, z0 + .7], [3.5, 6.6, z0 + .7], [0, 8, z0 + .7]); rist(P, 0, 7.9, z0 + .6, 1);
        MAAL = MAAL || K.tex(256, 512, g => { const q = g.createLinearGradient(0, 0, 0, 512); q.addColorStop(0, '#1c2038'); q.addColorStop(.65, '#8a5a48'); q.addColorStop(1, '#2a2018'); g.fillStyle = q; g.fillRect(0, 0, 256, 512); g.fillStyle = 'rgba(240,210,140,.25)'; g.beginPath(); g.arc(128, 130, 80, 0, 7); g.fill(); g.fillStyle = '#3a2416'; g.fillRect(119, 60, 18, 410); g.fillRect(48, 140, 160, 16); g.fillStyle = '#e4c4a0'; g.fillRect(58, 148, 140, 11); g.fillRect(116, 165, 24, 130); g.fillRect(118, 290, 20, 110); g.beginPath(); g.arc(131, 140, 17, 0, 7); g.fill(); g.fillStyle = '#f0ead8'; g.fillRect(108, 265, 40, 36); g.fillStyle = '#4a2a1a'; g.fillRect(116, 120, 32, 14); });
        { const m = K.mesh(new T.PlaneGeometry(2.4, 4.6), MAAL, 0, 3.7, z0 + .12); P.kast(KU, -1.35, 1.25, z0, 1.35, 1.4, z0 + .15); P.kast(KU, -1.35, 6, z0, 1.35, 6.1, z0 + .15); for (const s of [-1, 1]) P.kast(KU, s * 1.27 - .07, 1.25, z0, s * 1.27 + .07, 6.1, z0 + .15); }
        P.kast(0xf8f5ec, -1.4, .36, -37, 1.4, 1.35, -36.2); P.kast(0x8c2c2c, -.45, .7, -36.21, .45, 1.37, -36.17); tk(-1.5, -37.1, 1.5, -36.1, 0, 2);
        for (const s of [-1, 1]) { P.toru(KU, s * 1.05, 1.35, -36.6, .1, .05, .35, 6); P.toru(0xffe9a0, s * 1.05, 1.7, -36.6, .05, 0, .16, 5); P.kast(TU, Math.min(s * 1.2, s * 5), 1.2, -34.6, Math.max(s * 1.2, s * 5), 1.3, -34.45); tk(Math.min(s * 1.2, s * 5), -34.6, Math.max(s * 1.2, s * 5), -34.45, 0, 1.5); for (let x = 1.4; x < 5; x += .6) P.toru(SE, s * x, .36, -34.52, .06, .05, .84, 6); }
        { const x = 6.6, z = -32; P.toru(SE, x, 0, z, .3, .24, 1.7, 8); P.toru(KU, x, 1.6, z, .3, 1, .5, 8, PI / 8); P.toru(SE, x, 2.1, z, 1, 1, 1.05, 8, PI / 8); P.toru(KU, x, 3.15, z, 1.1, 1.1, .1, 8, PI / 8); for (let i = 0; i < 8; i++) { const q = i / 8 * PI * 2 + PI / 8; P.toru(KU, x + Math.sin(q) * .97, 2.1, z + Math.cos(q) * .97, .05, .05, 1.05, 5); } P.kast(SE, x + .8, 3.2, z - .3, 8.6, 5.4, z + .3); P.toru(SE, x, 5.2, z, 1.2, 1.2, .2, 8, PI / 8); P.toru(KU, x, 5.4, z, .9, .08, .7, 8, PI / 8); K.ring(x, z, 1.05, 0, 5); for (let i = 0; i < 5; i++) P.kast(SE, 7.6, 0, z + 1 + (4 - i) * .32, 8.6, .4 + i * .4, z + 1.32 + (4 - i) * .32); tk(7.5, z + 1, 8.6, z + 2.6, 0, 3); }
        K.pind(x0, -11, x1, z1, Y);
        P.kast(SE, x0, Y - .4, -11, x1, Y - .02, z1); nel(0x9a7a56, [x0, Y, z1], [x1, Y, z1], [x1, Y, -11], [x0, Y, -11]); P.kast(SE, x0, Y, -11.15, x1, Y + .95, -10.95); P.kast(TU, x0, Y + .95, -11.2, x1, Y + 1.05, -10.9); tk(x0, -11.2, x1, -10.9, Y, Y + 1.5);
        for (let x = -7.5; x < 8; x += 1.5) P.kast(VH, x - .4, Y + .15, -11.19, x + .4, Y + .75, -11.15); for (const x of [-4.5, 4.5]) { P.toru(SE, x, 0, -10.7, .2, .18, Y - .4, 8); K.ring(x, -10.7, .24, 0, Y - .5); }
        { P.kast(SE, -3.8, Y, -7.3, 3.8, Y + 1.7, -6.1); tk(-3.8, -7.35, 3.8, -6, Y, Y + 2.5);
          for (const [cx, w, h, n] of [[0, 2.4, 3.2, 9], [-2.7, 1.8, 2.6, 7], [2.7, 1.8, 2.6, 7]]) { for (let i = 0; i < n; i++) { const q = i / (n - 1) - .5; P.toru(0xc4ccd2, cx + q * (w - .3), Y + 1.7, -6.75, .09, .09, h * (1 - Math.abs(q) * .45), 6); } P.kast(SE, cx - w / 2 - .12, Y + 1.7, -6.9, cx - w / 2, Y + h + 1.75, -6.6); P.kast(SE, cx + w / 2, Y + 1.7, -6.9, cx + w / 2 + .12, Y + h + 1.75, -6.6); P.kast(KU, cx - w / 2 - .2, Y + h + 1.75, -7, cx + w / 2 + .2, Y + h + 1.97, -6.3); }
          P.kast(TU, -.7, Y, -8.1, .7, Y + 1, -7.6); P.kast(0xf4eede, -.55, Y + .8, -8.22, .55, Y + .85, -8.05); P.kast(TU, -.45, Y, -9, .45, Y + .48, -8.7); tk(-.75, -8.2, .75, -7.4, Y, Y + 1.2); }
        P.kast(TU, -1.15, 0, -6.1, 1.15, 3.3, -6.02); K.uks(0, -6.05, PI, { to: null, label: 'Mine välja', w: 2.2 });
        P.kast(0x7a5a3c, -7.6, 0, -6.1, -6.2, 2.4, -6.02); K.uks(-6.9, -6.05, PI, { to: 'torn', label: 'Roni torni', w: 1.2 });
        const pk = []; for (let i = 0; i < 11; i++) for (const s of [-1, 1]) pk.push([s * 3.5, -13 - i * 1.75, PI]); K.kobar('kirikupink', pk, { w: 4.6, col: 0xe4dccb });
        for (const [x, z] of [[2, -13], [-2, -18.25], [3, -25.25], [-4, -30.5]]) K.iste(x, z, PI, { h: .45 });
        for (const z of [-16, -27]) { P.toru(0x8a6a2a, 0, 7.6, z, .03, .03, 3, 4); P.toru(KU, 0, 6.6, z, .08, .3, .6, 8); P.toru(KU, 0, 7.2, z, .3, .08, .5, 8); for (let i = 0; i < 8; i++) { const q = i / 8 * PI * 2, X = Math.sin(q), Z = z + Math.cos(q); P.toru(KU, X, 7.1, Z, .04, .1, .1, 6); P.toru(0xfff2c8, X, 7.2, Z, .04, .02, .32, 5); P.toru(KU, X / 2, 7.15, (Z + z) / 2, .03, .03, .04, 4); } }
        P.kast(0x2c2c30, 7.2, 0, -12.9, 7.3, 1, -12.8); P.kast(0x2c2c30, 6.7, 1, -13.1, 7.8, 1.05, -12.6); tk(6.7, -13.15, 7.8, -12.55, 0, 1.3); for (let i = 0; i < 6; i++) P.toru(0xf4eede, 6.85 + (i % 3) * .35, 1.05, -12.98 + (i >> 1 & 1) * .25, .035, .035, .14 + (i % 3) * .04, 5);
        P.lopp(); K.valgus(0, 7, -20, 0xfff2da, 12, 26); K.valgus(0, 6, -34, 0xffe8c0, 8, 14); K.valgus(0, 2.8, -8.5, 0xffdca8, 3, 8);
        const leek = K.lahti(K.mesh(new T.ConeGeometry(.04, .13, 5), new T.MeshBasicMaterial({ color: 0xffd060 }), 7.55, 1.3, -12.73)); leek.visible = !!o.kuunal;
        const opet = K.inimene({ x: -2.6, z: -35.6, y: .36, a: .2, nimi: 'õpetaja Lembit', pose: 'seisab', jutt: ['valge kirik, puhas südametunnistus', 'kantsel on paremal, nagu mujal pole', 'ole rahus ja sõida vaikselt', 'torni trepp on kitsas, pane kott ära'], look: { top: 0x141418, hair: 0x8a827a, age: 52 } });
        K.inimene({ x: -3, z: -14.75, a: PI, nimi: 'memm Linda', pose: 'istub', jutt: ['vaikselt, ma mõtlen', 'siit näeb altarit hästi', 'jalad puhkavad, hing ka'], look: { top: 0x3a4a6a, hair: 0xe4e4e4, age: 79, female: 1, glasses: 1 } });
        const c2 = (x, y, z, a) => { const g = K.G, c = g.koht?.(K, x, z, a, y); if (c) { g.P.p.set(c.x, c.y + .05, c.z); g.P.face = c.face; g.P.v.set(0, 0, 0); g.varu?.helid?.mangi('sammud', g.P.p.x, g.P.p.z, .8); } };
        K.tegu({ id: 'yles', x: 7.6, z: -8, r: 1.4, label: 'Mine orelirõdule', fn: () => c2(7.2, Y, -8.4, -H2) }); K.tegu({ id: 'alla', x: 7.6, z: -8, y: Y, r: 1.4, label: 'Mine rõdult alla', fn: () => c2(7.2, 0, -12, PI) });
        nali(K, 'orel', 0, -9.3, 'Mängi orelit', ['see oli peaaegu koraal', 'üks sõrm, suur heli', 'memm vaatas üles'], { y: Y, heli: 'orel', add: 'mängisid Rõuge orelit', p: 100 });
        nali(K, 'kuunal', 6.3, -12.7, 'Süüta küünal', ['poiste eest', 'et pidurid töötaks', 'vaikne soov, ei ütle'], { add: 'süütasid küünla', p: 40, fn: () => { leek.visible = true; o.kuunal = 1; } });
        nali(K, 'maal', 0, -33, 'Vaata altarimaali', ['tumedad värvid, hele mees', 'jään natukeseks vait', 'kunstnik oli kannatlik'], { y: .36, add: 'vaatasid altarit', r: 1.8 });
        nali(K, 'onn', -2.3, -34.2, 'Küsi õnnistust', ['mine rahuga', 'hoia sõpru', 'pühapäeval näeme v'], { y: .18, kes: opet, add: 'said õnnistuse', p: 60 });
        nali(K, 'laul', -1.3, -22, 'Laula kaasa', ['LAA LAA LAAAA', 'valesti, aga valjult', 'memm laulab paremini'], { fx: 'choir' });
      } },
      torn: { h: 4, valis: true, auk: false, tee(K) {
        const P = Pliiats(K); kere(P, 0, 0);
        for (const [x0, z0, x1, z1] of [[-3.6, 0, 3.6, 0], [3.6, -7.2, -3.6, -7.2], [3.6, 0, 3.6, -7.2], [-3.6, -7.2, -3.6, 0]]) sein(P, VA, x0, z0, x1, z1, -2.5, TY);
        P.nel(0x8a6a48, [-3.6, TY, 0], [3.6, TY, 0], [3.6, TY, -7.2], [-3.6, TY, -7.2]); K.pind(-3.4, -7, 3.4, -.2, TY);
        for (const [a, b, c, d] of [[-3.6, -.2, 3.6, 0], [-3.6, -7.2, 3.6, -7], [-3.6, -7, -3.4, -.2], [3.4, -7, 3.6, -.2]]) { P.kast(VA, a, TY, b, c, TY + 1.05, d); K.takista(a, TY, b, c, TY + 1.4, d); }
        for (const x of [-3.3, 3.3]) for (const z of [-6.9, -.3]) { P.kast(VA, x - .3, TY, z - .3, x + .3, TY + 4.2, z + .3); K.ring(x, z, .35, TY, TY + 3); }
        P.nel(TU, [-3.6, TY + 4.2, -7.2], [3.6, TY + 4.2, -7.2], [3.6, TY + 4.2, 0], [-3.6, TY + 4.2, 0]); P.toru(TK, 0, TY + 4.2, -3.6, 5.2, 0, 4.4, 4, PI / 4);
        P.toru(0x8a6a2a, 0, TY + 2.45, -3.6, .62, .4, .35, 10); P.toru(0x8a6a2a, 0, TY + 2.8, -3.6, .4, .28, .55, 10); P.kast(TU, -3.3, TY + 3.5, -3.75, 3.3, TY + 3.75, -3.45);
        P.lopp(); K.ring(0, -3.6, .55, TY, TY + 2);
        const kl = K.lahti(K.mesh(new T.CylinderGeometry(.025, .025, 1.6, 4), K.mat(0xc8b184), 0, TY + 1.6, -3.6)); let lk = 0; K.tick((dt, t) => { lk = Math.max(0, lk - dt); kl.position.y = TY + 1.6 + (lk ? Math.abs(Math.sin(t * 4)) * -.3 : 0); });
        K.uks(1.6, -.25, PI, { to: 'kirik', label: 'Roni alla', y: TY, w: 1 });
        nali(K, 'jarved', 0, -1, 'Vaata järvi', ['all on järv, ja veel järv', 'ööbikud on seal orus', 'mäed nagu kartulivaod', 'Opel paistab, kahjuks'], { y: TY, p: 80, add: 'ronisid Rõuge torni' });
        nali(K, 'kell', -1.2, -3.6, 'Löö kella', ['BIMM...', 'BAMM, kõrvad lukus', 'kogu alevik vaatab üles'], { y: TY, heli: 'kell', add: 'helistasid kella', p: 100, fn: () => { lk = 3; } });
        nali(K, 'tuul', -2.6, -5.8, 'Nuusuta tuult', ['puhas õhk, imelik', 'keegi teeb all suitsuliha', 'mul on pea selge. ajutiselt'], { y: TY });
      } }
    }, tapp: []
  });
}
