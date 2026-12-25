// Rupsi, the poet's farm museum: a long old barn dwelling with a steep thatched roof, a well sweep and a bench in the yard; inside the farm room and a quiet room. No names. Frame: the middle of the house, +z the front, +x south.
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
  const PALK = 0x6e5238, VUUK = 0x54402c, OLG = 0x8a7a54, VA = 0xe8e2d2, TU = 0x4a3220, KI = 0x8c877c;
  const ruut = (P, x, y, z, a, w, h, raam, klaas) => {
    const c = Math.cos(a), s = Math.sin(a), r = (m, i0, i1, j0, j1, d) => { const p = (i, j) => [x + i * c + d * s, y + j, z - i * s + d * c]; P.nel(m, p(i0, j0), p(i1, j0), p(i1, j1), p(i0, j1)); };
    r(raam, -w / 2 - .14, w / 2 + .14, -.14, h + .14, .03); r(klaas, -w / 2, w / 2, 0, h, .06); r(raam, -.03, .03, 0, h, .08); r(raam, -w / 2, w / 2, h * .6, h * .6 + .05, .08);
  };
  const kere = (P, lahe) => {
    karp(P, KI, -10.2, -4.7, 10.2, 4.7, -.4, .45);
    karp(P, PALK, -10.15, -4.65, 10.15, 4.65, .45, 2.75);
    for (let y = .75; lahe && y < 2.7; y += .3) P.kast(VUUK, -10.17, y, -4.67, 10.17, y + .045, 4.67);
    for (const x of [-10.15, -2.4, 10.15]) for (const z of [-4.65, 4.65]) P.kast(VUUK, x - .16, .45, z - .16, x + .16, 2.75, z + .16);
    const e = 2.6, r = 6.6;
    P.nel(OLG, [-10.8, e, 5.3], [10.8, e, 5.3], [7.8, r, 0], [-7.8, r, 0]); P.nel(OLG, [10.8, e, -5.3], [-10.8, e, -5.3], [-7.8, r, 0], [7.8, r, 0]);
    P.kolm(OLG, [10.8, e, 5.3], [10.8, e, -5.3], [7.8, r, 0]); P.kolm(OLG, [-10.8, e, -5.3], [-10.8, e, 5.3], [-7.8, r, 0]);
    P.kast(0x5e5236, -7.9, r - .15, -.2, 7.9, r + .15, .2); P.kast(0x9a5a44, 3.6, 5.2, -.5, 4.6, 7.6, .5);
    if (!lahe) return;
    for (const x of [1.4, 4.2, 7.4]) ruut(P, x, 1.15, 4.68, 0, 1.05, 1.2, VA, 0x2e3c48);
    for (const x of [-.6, 3.2, 7]) ruut(P, x, 1.15, -4.68, PI, 1.05, 1.2, VA, 0x2e3c48);
    ruut(P, 10.18, 1.15, -1.8, H2, 1.05, 1.2, VA, 0x2e3c48); ruut(P, 10.18, 1.15, 1.8, H2, 1.05, 1.2, VA, 0x2e3c48);
    for (const x of [-8, -5.4]) P.kast(0x241a12, x - .4, 1.6, 4.64, x + .4, 1.95, 4.7);
    P.kast(TU, -2, .45, 4.66, -.2, 2.65, 4.72); P.kast(0x7a5a3a, -1.9, .45, 4.7, -.3, 2.55, 4.76); P.kast(0x222222, -.62, 1.4, 4.76, -.5, 1.5, 4.8);
    P.kast(KI, -2.1, -.2, 4.7, -.1, .2, 5.5); P.kast(KI, -2.1, -.2, 5.5, -.1, .08, 5.9);
  };
  let MK;
  const kiri = K => MK || (MK = K.tex(512, 512, g => {
    const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
    F('#e8dfc4', 0, 0, 256, 320); g.fillStyle = '#3a3026'; for (let i = 0; i < 17; i++) F('#4a3e30', 30 + (i % 4 == 0 ? 14 : 0), 30 + i * 16 + (i > 7 ? 14 : 0), 90 + (i * 61) % 110, 3);
    F('#3a2a1c', 256, 0, 192, 256); F('#cfc4a6', 266, 10, 172, 236); F('#8a9aa0', 276, 20, 152, 120); F('#5a6a44', 276, 140, 152, 96); F('#6a4a30', 320, 110, 60, 36); g.fillStyle = '#3a2a1c'; g.beginPath(); g.moveTo(312, 112); g.lineTo(350, 82); g.lineTo(388, 112); g.fill(); F('#2a3a24', 396, 70, 10, 90);
  }));
  Koht({
    id: 'rupsi_luuletaja', nimi: 'Luuletaja talu', x: 139564.1, z: 91534.9, a: -1.897, r: 22, kaugus: 300, etak: [344605], takso: [139541, 91562, 2.44],
    valis(K) {
      const P = Pliiats(K); kere(P, 1);
      const kx = -5, kz = 11; P.toru(KI, kx, 0, kz, .75, .75, .8, 10); P.toru(0x1c2430, kx, .81, kz, .55, .55, .01, 10); K.ring(kx, kz, .85, 0, 1.2);
      P.kast(TU, kx - 3.1, 0, kz - .12, kx - 2.86, 3.4, kz + .12); K.takista(kx - 3.15, 0, kz - .15, kx - 2.8, 3.4, kz + .15);
      P.nel(TU, [kx - 5.6, 1.9, kz + .05], [kx + .1, 5.3, kz + .05], [kx + .1, 5.45, kz + .05], [kx - 5.6, 2.1, kz + .05]); P.nel(TU, [kx + .1, 5.3, kz - .05], [kx - 5.6, 1.9, kz - .05], [kx - 5.6, 2.1, kz - .05], [kx + .1, 5.45, kz - .05]);
      P.kast(0x3a3026, kx - .02, 1.5, kz - .02, kx + .02, 5.35, kz + .02); P.kast(0x6a5a48, kx - .18, 1.2, kz - .18, kx + .18, 1.55, kz + .18); P.kast(KI, kx - 5.75, 1.6, kz - .25, kx - 5.35, 2.05, kz + .25);
      P.kast(0x7a5a3a, 3, .4, 7, 5.2, .48, 7.5); P.kast(0x7a5a3a, 3, .48, 6.95, 5.2, 1, 7.02); for (const x of [3.15, 5.05]) P.kast(TU, x - .07, 0, 7.05, x + .07, .4, 7.45); K.takista(3, 0, 6.9, 5.2, .9, 7.5);
      for (const [x0, x1] of [[-13, -4], [3, 13]]) { for (const y of [.5, .95]) P.kast(0x8a7458, x0, y, 13.95, x1, y + .1, 14.02); for (let x = x0; x <= x1; x += 1.5) P.kast(TU, x - .06, 0, 13.9, x + .06, 1.2, 14.05); K.takista(x0, 0, 13.9, x1, 1.2, 14.05); }
      P.nel(0x9a8a68, [-1.7, .04, 14], [-.5, .04, 14], [-.5, .04, 5.9], [-1.7, .04, 5.9]); P.lopp();
      K.takista(-10.15, -2, -4.65, 10.15, 5, 4.65);
      K.pind(-2.1, 4.65, -.1, 5.5, .2);
      K.uks(-1.1, 4.8, 0, { to: 'tuba', label: 'Astu tarre', w: 1.6 });
      K.iste(4.1, 7.25, 0, { h: .48 });
      const m = K.inimene({ x: 1.6, z: 8.5, a: -.4, nimi: 'giid Kadri', pose: 'seisab', jutt: ['siin elas üks vaikne mees', 'kirjutas vähe valjult, palju hästi', 'kaevust vett võtta võib', 'sees kõnni tasa'], look: { top: 0x5a6a4a, hair: 0x8a5a30, age: 34, female: 1 } });
      tegu(K, 'kaev', -5, 9.4, 'Võta kaevust vett', () => { const g = K.G; heli(K, 'sammud'); g.fx?.('gulp'); g.say(g.P, K.pick(['külm. hambad valutavad', 'parem kui poe vesi', 'pea läheb selgeks']), 2.4); punkt(K, 'kaev', 40, 'jõid kaevuvett'); hiljem(K, 2.2, () => jutt(K, m, ['pane ämber tagasi', 'see kaev on vana'])); }, 1.7);
    },
    sees: {
      tuba: { h: 2.6, valgus: { taevas: 0xffeccc, maa: 0x6a5a46 }, tee(K) {
        const P = Pliiats(K), M = kiri(K);
        saal(K, P, -2.2, 3.9, -4.3, 4.3, 2.6, 0x8a6a48, 0x7a5c3c, 0x6e5438);
        for (let z = -3; z < 4; z += 2) P.kast(TU, -2.2, 2.45, z - .1, 3.9, 2.59, z + .1);
        ruut(P, -1.1, .02, 4.29, PI, 1.1, 2, 0xd8cfbc, 0x6a4528); K.uks(-1.1, 4.1, PI, { to: null, label: 'Mine välja', w: 1.2 });
        ruut(P, 1.4, 1, 4.29, PI, 1.05, 1.1, VA, 0xb8ccd8); ruut(P, -.6, 1, -4.29, 0, 1.05, 1.1, VA, 0xb8ccd8); ruut(P, 2.6, 1, -4.29, 0, 1.05, 1.1, VA, 0xb8ccd8);
        P.kast(0xd8d0c0, 2.3, 0, .9, 3.9, 1.3, 2.6); P.kast(0xd8d0c0, 2.9, 1.3, 1.2, 3.9, 2.6, 2.3); P.kast(0x241a12, 2.28, .35, 1.4, 2.32, .85, 2.1); P.kast(0xff8a30, 2.27, .4, 1.55, 2.3, .65, 1.95); K.takista(2.3, 0, .9, 3.9, 2.6, 2.6);
        K.asi('laud', 1.4, -2.4, 0); K.kobar('taburet', [[.3, -2.4, H2], [2.5, -2.4, -H2]]); K.iste(.3, -2.4, H2, { h: .45 });
        P.toru(0x9a6a3a, 1.2, .77, -2.4, .18, .22, .12, 8); P.toru(0x5a3a22, 1.7, .77, -2.2, .07, .07, .22, 8);
        K.asi('kapp', 3.5, -.6, -H2);
        ruut(P, 3.9, .02, -3.3, -H2, 1.05, 2.05, 0xd8cfbc, 0x2a2420);
        K.uks(3.7, -3.3, -H2, { to: 'vaikne', label: 'Mine vaiksesse tuppa', w: 1.1 });
        P.lopp(); K.valgus(.8, 2.2, 0, 0xffe0b0, 6, 9); K.valgus(2.2, .8, 1.8, 0xff9a50, 4, 5);
        const p = K.inimene({ x: .9, z: 1.8, a: -.5, nimi: 'perenaine Leida', pose: 'seisab', jutt: ['ahi on soe, istu', 'vaikses toas ole vaikne', 'leiba pakun, õlut mitte', 'su sõbrad sõid koore ära'], look: { top: 0x7a3a34, hair: 0xd0c8b8, age: 68, female: 1 } });
        tegu(K, 'leib', 1.4, -1.4, 'Murra tükk leiba', () => { const g = K.G; g.fx?.('gulp'); g.say(g.P, K.pick(['nii hea must leib', 'koorik krõbiseb', 'võtaks teise ka']), 2.4); punkt(K, 'leib', 40, 'sõid talu leiba'); hiljem(K, 2.2, () => jutt(K, p, ['söö, sa oled kõhn', 'jäta teistele ka'])); }, 1.5);
        tegu(K, 'ahi', 1.6, 1.4, 'Soojenda käsi', () => jutt(K, K.G.P, ['oi kui hea', 'sõrmed tulid tagasi', 'siia võiks magama jääda']), 1.6);
      } },
      vaikne: { h: 2.6, valgus: { taevas: 0xeeeaff, maa: 0x5a5248 }, tee(K) {
        const P = Pliiats(K), M = kiri(K);
        saal(K, P, 4.1, 9.7, -4.3, 4.3, 2.6, 0xc9c2ae, 0x86684a, 0xb8ac90);
        ruut(P, 7.4, 1, 4.29, PI, 1.05, 1.1, VA, 0xb8ccd8); ruut(P, 7, 1, -4.29, 0, 1.05, 1.1, VA, 0xb8ccd8); ruut(P, 9.69, 1, 1.8, -H2, 1.05, 1.1, VA, 0xb8ccd8);
        ruut(P, 4.11, .02, -3.3, H2, 1.05, 2.05, 0xd8cfbc, 0x4a3626);
        K.uks(4.3, -3.3, H2, { to: 'tuba', label: 'Mine tagasi tarre', w: 1.1 });
        K.asi('kirjutuslaud', 8.9, -1.4, -H2); K.asi('tool', 8, -1.4, H2); K.iste(8, -1.4, H2, { h: .46 });
        P.toru(0x8a6a2a, 8.9, .76, -.9, .1, .03, .25, 8); P.toru(0xfff0b0, 8.9, 1.01, -.9, .05, 0, .14, 5); P.nel(0xeee6cc, [8.55, .78, -1.3], [8.95, .78, -1.3], [8.95, .78, -1.8], [8.55, .78, -1.8]);
        K.asi('voodi', 8.6, 2.9, -H2); K.asi('raamaturiiul', 6, 4, PI, { w: 1.6 });
        const t = (u, z, w, y0, h) => { const [a, b, c, d] = u; P.nel(M, [9.68, y0, z - w / 2], [9.68, y0, z + w / 2], [9.68, y0 + h, z + w / 2], [9.68, y0 + h, z - w / 2], [[a, b], [c, b], [c, d], [a, d]]); };
        t(lahter(256, 0, 192, 256), -3, .7, 1.1, .95); t(lahter(0, 0, 256, 320), .1, .8, 1.05, 1);
        P.lopp(); K.valgus(7.4, 2.2, -.5, 0xf4e8d0, 5, 8); K.valgus(8.6, 1.3, -.9, 0xffc870, 3, 4);
        tegu(K, 'luuletus', 8.8, .1, 'Loe luuletust', () => { const g = K.G; g.say(g.P, K.pick(['lumi tuiskab, maja vaikib', 'must lagi on meie toal', 'kaks rida ja jäid mõtlema']), 3.4); punkt(K, 'luule', 80, 'lugesid luuletust'); }, 1.7);
        tegu(K, 'vaikus', 6.2, .4, 'Kuula vaikust', () => { const g = K.G; g.say(g.P, '...', 3); hiljem(K, 3.2, () => g.say(g.P, 'kell tiksub. muud ei midagi', 2.6)); }, 1.6);
      } }
    }, tapp: []
  });
}
