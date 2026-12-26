// Kodavere church by lake Peipsi: long white early classicist stone church, octagonal bell tower with a bulb spire over the west front; inside the altar with the painting of the lake, pulpit, pews. Frame: the west front, +z out of it.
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
  const VA = 0xeeeae0, KA = 0x9c4a38, HA = 0x6d7a80, TU = 0x54331e, KU = 0xc9a03a;
  const kere = (P, lahe) => {
    karp(P, VA, -7.6, -38.4, 7.6, 0, lahe ? -.3 : 0, 7.4);
    viil(P, KA, VA, -7.6, 7.6, -38.4, 0, 7.4, 13, .4);
    karp(P, VA, -4.8, -43.9, 3.8, -38.4, 0, 5.4); viil(P, KA, VA, -4.8, 3.8, -43.9, -38.4, 5.4, 8.6, .3);
    karp(P, VA, -3.2, -5.6, 3.2, .25, 0, 14);
    P.kast(HA, -3.4, 14, -5.8, 3.4, 14.3, .45);
    P.toru(VA, 0, 14.3, -2.7, 2.8, 2.7, 4.8, 8, PI / 8); P.toru(HA, 0, 19.1, -2.7, 3.1, 3.1, .3, 8, PI / 8);
    P.toru(HA, 0, 19.4, -2.7, 2.3, 3, .9, 8, PI / 8); P.toru(HA, 0, 20.3, -2.7, 3, 1.3, 1.7, 8, PI / 8); P.toru(HA, 0, 22, -2.7, 1.3, .45, 1.2, 8, PI / 8);
    P.toru(VA, 0, 23.2, -2.7, .55, .55, 1.2, 8); P.toru(HA, 0, 24.4, -2.7, .8, .05, 1.8, 8); P.toru(KU, 0, 26.1, -2.7, .25, .25, .35, 6); rist(P, 0, 26.4, -2.7, 1.4, KU);
    for (const [a, x, z] of [[0, 0, -.1], [H2, 2.6, -2.7], [-H2, -2.6, -2.7], [PI, 0, -5.3]]) aken(P, x, 15.2, z, a, 1, 2.8, 0xd8d2c4, 0x2c2a28);
    if (!lahe) return;
    for (const s of [-1, 1]) { for (let i = 0; i < 6; i++) aken(P, s * 7.6, 1.8, -6.5 - i * 5.6, s * H2, 1.3, 3.9); P.kast(HA, Math.min(s * 7.6, s * 7.75), 7.05, -38.4, Math.max(s * 7.6, s * 7.75), 7.4, 0); P.kast(0xb9b0a0, Math.min(s * 7.6, s * 7.7), -.3, -38.4, Math.max(s * 7.6, s * 7.7), .7, 0); }
    for (const s of [-1, 1]) { aken(P, s * 5.4, 2.2, 0, 0, 1.1, 3.4); P.kast(0xd8d2c4, s * 3.2 - .2, 0, .2, s * 3.2 + .2, 13.6, .4); }
    P.kolm(VA, [-4.2, 9.6, .32], [4.2, 9.6, .32], [0, 12.6, .32]); P.kast(HA, -4.4, 9.4, .25, 4.4, 9.65, .5);
    P.kast(0xd8d2c4, -3.3, 7.2, .25, 3.3, 7.45, .45); aken(P, 0, 9.9, .34, 0, .7, 1.4); aken(P, 0, 5.2, .25, 0, 1.2, 3);
    for (const s of [-1, 1]) aken(P, s * 1.6, 1.8, -43.9, PI, 1, 2.4);
    uksSein(P, 0, .25, 0, 2, 3.4);
  };
  let MA;
  const pilt = K => MA || (MA = K.tex(512, 512, g => {
    const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, O = (c, x, y, r) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
    F('#c9a03a', 0, 0, 256, 384); F('#5d7fa0', 8, 8, 240, 200); F('#2c4a62', 8, 208, 240, 168); for (let i = 0; i < 40; i++) F('#6c93ab', 12 + (i * 67) % 220, 215 + (i * 29) % 150, 22, 3);
    O('#f4e6b8', 128, 90, 34); F('#e8e2d4', 112, 108, 32, 130); O('#e7c7a4', 128, 100, 14); F('#5a3a20', 113, 86, 30, 8); F('#8a2a24', 112, 140, 32, 14);
    F('#6a4528', 30, 270, 80, 26); F('#4a2a16', 68, 190, 5, 82); g.fillStyle = '#e8e2d4'; g.beginPath(); g.moveTo(73, 195); g.lineTo(73, 260); g.lineTo(105, 260); g.fill();
    F('#2a1a10', 256, 0, 128, 96); F('#f1ebda', 262, 6, 116, 84); g.fillStyle = '#1d1a16'; g.textAlign = 'center'; g.font = '26px Georgia,serif'; ['23', '104', '8'].forEach((q, i) => g.fillText(q, 320, 32 + i * 27));
  }));
  Koht({
    id: 'kodavere_kirik', nimi: 'Kodavere kirik', x: 140592.15, z: 77886.15, a: -1.108, r: 50, kaugus: 700, etak: [395894], takso: [140578, 77849, .63],
    valis(K) {
      const P = Pliiats(K); kere(P, 1); P.nel(0xa89c88, [-1.3, .05, 9], [1.3, .05, 9], [1.3, .05, .3], [-1.3, .05, .3]); P.lopp();
      K.takista(-7.6, -2, -38.4, 7.6, 9, 0); K.takista(-4.8, -2, -43.9, 3.8, 6, -38.4); K.takista(-3.2, -2, 0, 3.2, 9, .25);
      K.pind(-1.3, .25, 1.3, 1.5, .08);
      K.uks(0, .35, 0, { to: 'kirik', label: 'Astu kirikusse', w: 2 });
      const m = K.inimene({ x: 4.6, z: 3, a: -.6, nimi: 'kellamees Juhan', pose: 'seisab', jutt: ['järv on kohe seal', 'torn paistab paadist ka', 'tule sisse, ära karda', 'su sõbrad lugesid tornil nurki'], look: { top: 0x39465a, hair: 0x8a8070, age: 61 } });
      tegu(K, 'torn', -4.5, 3.5, 'Vaata torni', () => { K.G.say(K.G.P, K.pick(['kaheksa nurka, lugesin üle', 'sibul tipus, ilus', 'kael jäi kangeks']), 2.4); punkt(K, 'torn', 30, 'vaatasid torni'); hiljem(K, 2.2, () => jutt(K, m, ['üles ei lase', 'kaugelt on veel ilusam'])); }, 2);
    },
    kauge(K) { World.ground(140592, 77886); const P = Pliiats(K); kere(P, 0); P.lopp(); },
    sees: {
      kirik: { h: 8, valgus: { taevas: 0xfff6e4, maa: 0x8a7a66 }, tee(K) {
        const P = Pliiats(K), M = pilt(K), SE = 0xf2eee2, o = K.o;
        saal(K, P, -7, 7, -37.6, -.6, 7, SE, 0x8a6a46, 0xd9cbab);
        for (let z = -4; z > -37; z -= 4.2) P.kast(0xb49a70, -7, 6.75, z - .12, 7, 6.98, z + .12);
        for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { const z = -6.5 - i * 5.6; aken(P, s * 6.99, 1.8, z, -s * H2, 1.3, 3.9, 0xd8d2c4, 0x9fc0d8); }
        P.nel(0x8f2e2c, [-.8, .012, -.8], [.8, .012, -.8], [.8, .012, -30], [-.8, .012, -30]);
        uksSein(P, 0, -.61, PI, 2, 3.4); K.uks(0, -.8, PI, { to: null, label: 'Mine välja', w: 2 });
        const pk = []; for (let i = 0; i < 10; i++) for (const s of [-1, 1]) pk.push([s * 3.4, -8 - i * 2.2, PI]); K.kobar('kirikupink', pk, { w: 4, col: 0xcfc3a4 });
        K.iste(1.8, -10.2, PI, { h: .45 }); K.iste(-2.4, -16.8, PI, { h: .45 });
        P.kast(0xd8cfbc, -3, 0, -37.6, 3, .9, -37.2); P.kast(TU, -2, .9, -37.6, 2, 6.2, -37.3); maal(P, M, lahter(0, 0, 256, 384), -1.5, 1.9, 1.5, 5.6, -37.28);
        for (const s of [-1, 1]) { P.toru(VA, s * 2.2, .9, -37.1, .2, .18, 5, 8); P.toru(KU, s * 2.2, 5.9, -37.1, .22, .34, .4, 8); }
        P.kast(KU, -2.4, 6.1, -37.6, 2.4, 6.45, -37); rist(P, 0, 6.45, -37.2, .5, KU);
        P.kast(TU, -1.4, 0, -35.6, 1.4, 1, -34.8); P.kast(0xf4f1e8, -1.5, 1, -35.65, 1.5, 1.06, -34.75); K.takista(-1.5, 0, -35.7, 1.5, 1.2, -34.7); for (const s of [-1, 1]) { P.toru(KU, s, 1.06, -35.2, .1, .05, .35, 6); P.toru(0xfff0b0, s, 1.41, -35.2, .04, 0, .14, 5); }
        P.toru(TU, -5.4, 0, -33.5, .3, .25, 1.4, 8); P.toru(0x7a4a2a, -5.4, 1.4, -33.5, .5, 1, .5, 8, PI / 8); P.toru(TU, -5.4, 1.9, -33.5, 1, 1, .8, 8, PI / 8); P.toru(KU, -5.4, 2.7, -33.5, 1.08, 1.08, .1, 8, PI / 8); K.ring(-5.4, -33.5, 1.1, 0, 3);
        P.toru(0xd8d0c0, 4.6, 0, -33.8, .4, .16, .75, 8); P.toru(0xd8d0c0, 4.6, .75, -33.8, .16, .55, .4, 8); K.ring(4.6, -33.8, .55, 0, 1.3);
        maal(P, M, lahter(256, 0, 128, 96), -5.6, 2.2, -4.6, 2.95, -.62, 1);
        P.kast(TU, -5, 0, -3.4, -3.8, 1, -2.4); P.kast(0xf4eede, -4.8, 1, -3.2, -4, 1.04, -2.6); K.takista(-5, 0, -3.4, -3.8, 1.2, -2.4);
        P.toru(0x8a6a2a, 0, 5.4, -18, .03, .03, 1.6, 4); P.toru(KU, 0, 4.8, -18, .1, .35, .6, 8); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2, x = Math.sin(a), z = -18 + Math.cos(a); P.toru(KU, x, 5, z, .05, .12, .08, 6); P.toru(0xfff2c8, x, 5.08, z, .045, .02, .3, 5); }
        P.lopp(); K.valgus(0, 5.5, -18, 0xfff0d4, 12, 26); K.valgus(0, 4, -34, 0xffe6bc, 8, 14); K.valgus(0, 3, -4, 0xffdca8, 4, 9);
        const op = K.inimene({ x: 2.6, z: -34, a: -.2, nimi: 'õpetaja Liisa', pose: 'seisab', jutt: ['maalil on järv, nagu meil', 'kirik on 1777. aastast', 'pingid on kõvad, jutlus pehme', 'su sõbrad olid täitsa viisakad'], look: { top: 0x121214, hair: 0x7a5a3a, age: 47, female: 1 } });
        K.inimene({ x: -2.6, z: -12.2, a: PI, nimi: 'memm Anne', pose: 'istub', jutt: ['istu, mahub küll', 'väljas tuul, siin vaikne', 'kalamehed käivad kalale enne'], look: { top: 0x5a3a5a, hair: 0xe0e0e0, age: 80, female: 1 } });
        tegu(K, 'maal', 0, -33.4, 'Vaata maali', () => { const g = K.G; g.say(g.P, K.pick(['mees kõnnib vee peal', 'Kerb ärgu proovigu', 'paadimees on üllatunud']), 2.6); punkt(K, 'maal', 60, 'vaatasid altarimaali'); hiljem(K, 2.4, () => jutt(K, op, ['jah, ärge järele tehke', 'Dresdenist toodud'])); }, 2);
        tegu(K, 'kuunal', -4.4, -1.6, 'Süüta küünal', () => { const g = K.G; o.kuunal = 1; heli(K, 'sammud'); g.say(g.P, K.pick(['poiste eest', 'et opel käima läheks', 'Torjale natuke mõistust']), 2.4); punkt(K, 'kuunal2', 50, 'süütasid küünla'); }, 1.5);
        tegu(K, 'laul', 1.4, -5, 'Ümise kaasa', () => { const g = K.G; g.fx?.('choir'); g.say(g.P, 'mm-mm-mmm', 2.2); hiljem(K, 2.2, () => jutt(K, op, ['päris viisakas', 'viis oli peaaegu olemas'])); }, 1.6);
      } }
    }, tapp: []
  });
}
