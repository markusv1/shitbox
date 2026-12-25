// Otepää Maarja kirik: valge uusgooti kirik läänetorniga, ukse kõrval lipu õnnistamise reljeefid; tornialuses lipu tuba ja pikihoones kirik. Raam: torni esikülg, +z välja läände, +x lõuna.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X0 = 105698.73, Z0 = 149862.93, A = -1.327;
  const VA = 0xeeeade, HA = 0x9a968c, KA = 0x7c3f34, TO = 0x3f4a48, TU = 0x4a3020, KU = 0xc9a03a, SI = 0x1f5fa8, MU = 0x17181a, LU = 0xf4f4f0;
  const maa = (x, z) => World.ground(X0 + x * Math.cos(A) + z * Math.sin(A), Z0 - x * Math.sin(A) + z * Math.cos(A)) - World.ground(X0, Z0);
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    return { kolm, nel, lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } } };
  };
  const cell = (x, y, w, h) => { const a = (x + 1) / 512, b = (x + w - 1) / 512, c = 1 - (y + h - 1) / 512, d = 1 - (y + 1) / 512; return [[a, c], [b, c], [b, d], [a, d]]; };
  const C = { aken: cell(0, 0, 96, 224), uks: cell(96, 0, 128, 224), rv: cell(224, 0, 144, 224), rp: cell(368, 0, 144, 224), maal: cell(0, 224, 160, 224), lipp: cell(160, 224, 208, 132), pilt: [0, 1].map(i => cell(368, 224 + i * 96, 144, 96)), silt: cell(160, 356, 208, 56), raam: cell(160, 412, 208, 56) };
  let MA;
  const pildid = K => {
    if (MA) return; let s = 11; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    MA = K.tex(512, 512, g => {
      const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, t = (x, y, w, q, z, c) => { g.fillStyle = c; g.font = `${z}px Georgia,serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, x, y, w); }, O = (c, x, y, q) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, q, 0, 7); g.fill(); };
      F('#fff', 0, 0, 512, 512);
      F('#e8e2d2', 0, 0, 96, 224); for (let i = 0; i < 4; i++) for (let j = 0; j < 18; j++) F(['#4a5c66', '#566a76', '#6b7f88', '#7a6a4a'][r() < .08 ? 3 : (r() * 3) | 0], 8 + i * 20.5, 8 + j * 12, 18.5, 10);
      F('#4a2c1c', 96, 0, 128, 224); F('#2a180e', 159, 0, 2, 224); for (let x = 102; x < 220; x += 14) F('#3a2014', x, 0, 2, 224); for (const y of [40, 120, 196]) { F('#1c1c1e', 100, y, 52, 6); F('#1c1c1e', 168, y, 52, 6); } O('#c9a03a', 152, 128, 5); O('#c9a03a', 168, 128, 5);
      for (const [X, vas] of [[224, 1], [368, 0]]) {
        F('#8d8a82', X, 0, 144, 224); F('#a8a49a', X + 8, 8, 128, 208);
        for (let i = 0; i < 350; i++) F(`rgba(60,55,45,${r() * .25})`, X + r() * 142, r() * 222, 2, 2);
        const kuju = (x, y, h, c) => { O(c, x, y, h * .11); g.fillStyle = c; g.beginPath(); g.moveTo(x - h * .12, y + h * .12); g.lineTo(x + h * .12, y + h * .12); g.lineTo(x + h * .2, y + h * .85); g.lineTo(x - h * .2, y + h * .85); g.fill(); };
        if (vas) { F('#5e5a52', X + 58, 22, 5, 150); for (let i = 0; i < 3; i++) F(['#c8c4ba', '#77736a', '#dedad0'][i], X + 63, 24 + i * 18, 62, 18); kuju(X + 38, 84, 100, '#6e6a62'); kuju(X + 90, 100, 90, '#7a766c'); }
        else { kuju(X + 72, 62, 130, '#5e5a52'); F('#5e5a52', X + 30, 88, 36, 9); F('#5e5a52', X + 78, 88, 36, 9); kuju(X + 30, 126, 58, '#7a766c'); kuju(X + 116, 126, 58, '#7a766c'); }
        t(X + 72, 196, 120, vas ? '4. juuni 1884' : 'sinimustvalge', 18, '#35322c');
      }
      { const q = g.createLinearGradient(0, 224, 0, 448); q.addColorStop(0, '#232c4c'); q.addColorStop(.65, '#b07c4e'); q.addColorStop(1, '#2e2418'); F(q, 0, 224, 160, 224); F('#3a2418', 75, 256, 10, 176); F('#3a2418', 40, 292, 80, 10); F('#e4c09c', 72, 300, 16, 68); F('#e4c09c', 44, 297, 72, 5); O('#e4c09c', 82, 288, 9); F('#f0eade', 70, 350, 20, 18); g.fillStyle = '#6e2830'; g.beginPath(); g.moveTo(46, 372); g.lineTo(26, 440); g.lineTo(68, 440); g.fill(); g.fillStyle = '#2a466a'; g.beginPath(); g.moveTo(116, 380); g.lineTo(96, 440); g.lineTo(138, 440); g.fill(); }
      F('#1f5fa8', 160, 224, 208, 44); F('#17181a', 160, 268, 208, 44); F('#f6f6f2', 160, 312, 208, 44);
      for (let k = 0; k < 2; k++) { const y = 224 + k * 96; F('#5a3a22', 368, y, 144, 96); F('#c9b894', 376, y + 8, 128, 80); if (k) { F('#8a7a5c', 376, y + 62, 128, 26); F('#6a5a42', 410, y + 30, 60, 34); F('#6a5a42', 428, y + 14, 14, 18); g.fillStyle = '#4a3a2a'; g.beginPath(); g.moveTo(404, y + 30); g.lineTo(440, y + 18); g.lineTo(476, y + 30); g.fill(); } else for (let i = 0; i < 7; i++) { O('#5a4a36', 388 + i * 17, y + 34 + (i % 2) * 8, 6); F('#5a4a36', 381 + i * 17, y + 42 + (i % 2) * 8, 14, 32); } }
      F('#efe8d6', 160, 356, 208, 56); t(264, 384, 196, 'EELK OTEPÄÄ KOGUDUS', 20, '#3a2a1c'); F('#efe8d6', 160, 412, 208, 56); t(264, 430, 196, 'Siin õnnistati lippu', 20, '#1f3a6a'); t(264, 454, 196, '1884', 18, '#1f3a6a');
    });
    MA.emissive = new T.Color(0xffffff); MA.emissiveMap = MA.map; MA.emissiveIntensity = .1;
  };
  const teravkaar = (P, m, u, x, y, z, a, w, h, d = .05) => {
    const c = Math.cos(a), s = Math.sin(a), s0 = h - w * .8, l = [[-w / 2, 0], [w / 2, 0], [w / 2, s0], [w * .36, s0 + w * .42], [w * .2, s0 + w * .64], [0, h], [-w * .2, s0 + w * .64], [-w * .36, s0 + w * .42], [-w / 2, s0]];
    const p = ([i, j]) => [x + i * c + d * s, y + j, z - i * s + d * c], t = ([i, j]) => u ? [u[0][0] + (u[1][0] - u[0][0]) * (i / w + .5), u[0][1] + (u[2][1] - u[0][1]) * j / h] : [0, 0], o = [0, h * .45];
    for (let i = 0; i < l.length; i++) { const A1 = l[i], B = l[(i + 1) % l.length]; P.kolm(m, p(o), p(A1), p(B), [t(o), t(A1), t(B)]); }
  };
  const tahvel = (P, u, x, y, z, a, w, h) => { const c = Math.cos(a), s = Math.sin(a), p = (i, j) => [x + i * c, y + j, z - i * s]; P.nel(MA, p(-w / 2, 0), p(w / 2, 0), p(w / 2, h), p(-w / 2, h), u); };
  const aken = (P, x, y, z, a, w, h) => { teravkaar(P, 0xc9c2b0, null, x, y - .2, z, a, w + .5, h + .5, .03); teravkaar(P, MA, C.aken, x, y, z, a, w, h, .08); };
  const katus = (P, x0, x1, z0, z1, ye, yr, c = KA) => { const m = (x0 + x1) / 2, o = .45; P.nel(c, [x1 + o, ye, z1], [x1 + o, ye, z0], [m, yr, z0], [m, yr, z1]); P.nel(c, [x0 - o, ye, z0], [x0 - o, ye, z1], [m, yr, z1], [m, yr, z0]); P.kolm(VA, [x0, ye, z1], [x1, ye, z1], [m, yr, z1]); P.kolm(VA, [x1, ye, z0], [x0, ye, z0], [m, yr, z0]); };
  const sammas = (K, P, x, z, h) => { const y = maa(x, z) - .4; K.box(x - .45, y, z - .45, x + .45, h, z + .45, K.mat(HA)); K.box(x - .58, h, z - .58, x + .58, h + .22, z + .58, K.mat(VA), false); };
  const ulemine = (K, P, taie) => {
    const g = -2.5, b = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), s);
    b(-10.1, g, -36.3, 10.1, 8, -2.8, VA, !!taie); katus(P, -10.1, 10.1, -36.3, -2.8, 8, 15);
    b(-4.8, g, -42, 4.6, 6, -36.3, VA, !!taie); katus(P, -4.8, 4.6, -42, -36.3, 6, 10.5);
    b(-3.6, g, -7, 3.6, 24, -.02, VA, !!taie);
    const oct = [[-3.6, 0], [3.6, 0], [3.6, -7], [-3.6, -7]], tipp = [0, 41, -3.5];
    for (let i = 0; i < 4; i++) { const a = oct[i], c = oct[(i + 1) % 4], m = [(a[0] + c[0]) / 2 * .98, (a[1] + c[1]) / 2 * .98 - .07]; P.kolm(TO, [a[0], 24.3, a[1]], [m[0], 27, m[1]], tipp); P.kolm(TO, [m[0], 27, m[1]], [c[0], 24.3, c[1]], tipp); P.kolm(VA, [a[0], 24.2, a[1]], [c[0], 24.2, c[1]], [m[0], 27, m[1]]); }
    b(-.09, 40.5, -3.59, .09, 43, -3.41, KU); b(-.6, 42, -3.58, .6, 42.18, -3.42, KU);
    if (!taie) return;
    for (const y of [8.6, 16.5, 23.8]) b(-3.85, y, -7.25, 3.85, y + .3, .22, 0xd6d0c0);
    b(-10.2, g, -36.4, 10.2, .7, -2.7, HA); b(-4.9, g, -42.1, 4.7, .7, -36.3, HA);
    for (const [a, x, z] of [[0, 0, 0], [PI, 0, -7], [H2, 3.6, -3.5], [-H2, -3.6, -3.5]]) {
      aken(P, x, 18, z, a, 1.7, 4.8); teravkaar(P, 0xc9c2b0, null, x, 10.4, z, a, 1.9, 4.4, .03); teravkaar(P, 0x2a2c30, null, x, 10.6, z, a, 1.4, 3.9, .06);
    }
    for (const s of [-1, 1]) {
      for (let i = 0; i < 5; i++) { const z = -8.5 - i * 6; aken(P, s * 10.1, 1.9, z, s * H2, 1.6, 5); }
      for (let i = 0; i < 6; i++) { const z = -5.5 - i * 6; b(s * 10.1, g, z - .35, s * 10.65, 6.4, z + .35, VA, true); b(s * 10.05, 6.4, z - .42, s * 10.75, 6.65, z + .42, KA); }
      aken(P, s * 6.8, 2, -2.8, 0, 1.4, 4.6); aken(P, s > 0 ? 4.6 : -4.8, 1.5, -39.2, s * H2, 1.1, 3.4);
      b(s * 3.6, g, -1, s * 4.25, 9, -.1, VA, true); b(s * 3.55, 9, -1.05, s * 4.35, 9.3, -.05, KA);
    }
    aken(P, 0, 6.2, 0, 0, 1.6, 2.2);
  };
  const laul = K => K.G?.fx?.('choir'), heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .7);

  Koht({
    id: 'otepaa_kirik', nimi: 'Otepää kirik', x: X0, z: Z0, a: A, r: 55, kaugus: 420, etak: [647618], takso: [105674.2, 149857.8, 1.8],
    valis(K) {
      pildid(K); const P = Pliiats(K), b = (x0, y0, z0, x1, y1, z1, c, s = true) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), s);
      ulemine(K, P, 1);
      teravkaar(P, 0xc9c2b0, null, 0, 0, 0, 0, 3.1, 4.5, .04); teravkaar(P, MA, C.uks, 0, .05, 0, 0, 2.3, 3.9, .09);
      for (const [x, u] of [[-2.45, C.rv], [2.45, C.rp]]) { b(x - .72, 1.05, 0, x + .72, 3.45, .07, HA, false); tahvel(P, u, x, 1.15, .085, 0, 1.3, 2.2); }
      tahvel(P, C.raam, 0, 4.75, .06, 0, 2.2, .6);
      b(-1.8, maa(0, .5) - .3, 0, 1.8, .1, 1, HA, false);
      for (const x of [-2.6, 2.6]) { sammas(K, P, x, 12, 2.7); tahvel(P, C.lipp, x, 1.6, 12.465, 0, .66, .42); }
      for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { const x = s * (3.7 + i * 1.4), y = maa(x, 12); b(x - .68, y - .5, 11.75, x + .68, y + .75 + (i % 3) * .06, 12.25, [0x8e897e, 0x9d978a, 0x827d74][i % 3]); }
      const ly = maa(6, 3); b(5.95, ly - .5, 2.95, 6.05, ly + 9, 3.05, 0xd8d8d8);
      for (const [i, c] of [SI, MU, LU].entries()) b(6.05, ly + 8.3 - i * .45, 2.98, 8.1, ly + 8.75 - i * .45, 3.02, c, false);
      for (const x of [-5.5, -8]) { const y = maa(x, 5); b(x - .7, y + .38, 4.8, x + .7, y + .46, 5.25, TU, false); b(x - .6, y - .2, 4.9, x - .45, y + .38, 5.15, TU, false); b(x + .45, y - .2, 4.9, x + .6, y + .38, 5.15, TU, false); K.takista(x - .7, y, 4.8, x + .7, y + .5, 5.25); K.iste(x, 5, 0, { h: .46, y }); }
      P.lopp();
      K.uks(0, .15, 0, { to: 'lipp', label: 'Astu kirikusse', w: 2.3 });
      const g = () => K.G;
      const m = K.inimene({ x: -3.8, z: 4, y: maa(-3.8, 4), a: .5, nimi: 'giid Liivi', jutt: ['siin õnnistati sinimustvalge lipp', 'reljeefid on ukse kõrval, vaata lähemalt', 'sees on vaikne, müts maha', 'nõukogude ajal võeti maha, pärast pandi tagasi', 'torni näeb pea terves Otepääs'], look: { top: 0x2a4a7a, hair: 0x8a5a30, age: 41, female: 1 } });
      K.tegu({ id: 'reljeef', x: 2.4, z: 1.6, r: 1.6, label: 'Vaata reljeefi', fn: () => { const n = K.o.rel = (K.o.rel || 0) + 1; g().say(g().P, ['näe, lipp on kivi sisse raiutud', '1884. ammu enne meie opelit', 'vaatan veel korra, vaikselt'][(n - 1) % 3], 2.6); if (n == 1) { g().add(60, 'vaatasid lipu reljeefi'); g().say(m, 'üliõpilased tõid lipu siia', 2.6); } } });
      K.tegu({ id: 'lipp_oues', x: 6, z: 4.4, r: 1.6, label: 'Vaata lippu', fn: () => { heli(K, 'sammud'); g().say(g().P, K.pick(['ilus lehvib', 'sinine, must, valge', 'seisan korra sirgelt']), 2.4); if (!K.o.lipp) { K.o.lipp = 1; g().add(30, 'seisid lipu all'); } } });
    },
    kauge(K) { World.ground(X0, Z0); const P = Pliiats(K); ulemine(K, P, 0); P.lopp(); },
    sees: {
      lipp: { h: 5, valgus: { taevas: 0xfff4e0, maa: 0x8a7a66 }, tee(K) {
        pildid(K); MA.emissiveIntensity = .5; const P = Pliiats(K), g = () => K.G, o = K.o, SE = 0xe8e2d0;
        const n = (c, a, b, d, e) => P.nel(c, a, b, d, e);
        K.pind(-3.2, -6.6, 3.2, -.4, 0);
        n(0x8a6a48, [-3.2, 0, -.4], [3.2, 0, -.4], [3.2, 0, -6.6], [-3.2, 0, -6.6]); n(0x8f2e2c, [-.7, .01, -.6], [.7, .01, -.6], [.7, .01, -6.4], [-.7, .01, -6.4]);
        n(SE, [3.2, 0, -.4], [-3.2, 0, -.4], [-3.2, 5, -.4], [3.2, 5, -.4]); n(SE, [-3.2, 0, -6.6], [3.2, 0, -6.6], [3.2, 5, -6.6], [-3.2, 5, -6.6]); n(SE, [-3.2, 0, -.4], [-3.2, 0, -6.6], [-3.2, 5, -6.6], [-3.2, 5, -.4]); n(SE, [3.2, 0, -6.6], [3.2, 0, -.4], [3.2, 5, -.4], [3.2, 5, -6.6]); n(0xb89c74, [-3.2, 5, -6.6], [3.2, 5, -6.6], [3.2, 5, -.4], [-3.2, 5, -.4]);
        for (const s of [-1, 1]) K.takista(s * 3.2, 0, -6.6, s * 3.5, 5, -.4); K.takista(-3.2, 0, -.4, 3.2, 5, -.1); K.takista(-3.2, 0, -6.9, 3.2, 5, -6.6);
        teravkaar(P, MA, C.uks, 0, 0, -.42, PI, 2.3, 3.6, .02); teravkaar(P, MA, C.uks, 0, 0, -6.58, 0, 2.2, 3.5, .02);
        K.uks(0, -.55, PI, { to: null, label: 'Mine välja', w: 2 }); K.uks(0, -6.45, 0, { to: 'kirik', label: 'Mine kirikusse', w: 2 });
        K.box(-3.2, 0, -5, -2.4, .9, -2, K.mat(TU)); tahvel(P, C.lipp, -3.17, 1.7, -3.5, H2, 2.7, 1.75); K.box(-3.19, 1.6, -4.95, -3.18, 1.7, -2.05, K.mat(KU), false); K.box(-3.19, 3.45, -4.95, -3.18, 3.55, -2.05, K.mat(KU), false);
        n(0xbfd8e0, [-3.1, .92, -2.2], [-2.5, .92, -2.2], [-2.5, .92, -4.8], [-3.1, .92, -4.8]);
        tahvel(P, C.pilt[0], 3.17, 1.5, -2.2, -H2, 1.3, .88); tahvel(P, C.pilt[1], 3.17, 1.5, -4.2, -H2, 1.3, .88); tahvel(P, C.raam, 3.16, 2.7, -3.2, -H2, 2.4, .65);
        K.box(2.2, 0, -5.9, 2.9, 1, -5.3, K.mat(TU)); K.box(2.3, 1, -5.8, 2.8, 1.05, -5.4, K.mat(0xf4eede), false);
        P.lopp(); K.valgus(0, 4, -3.5, 0xffe8c0, 8, 12);
        K.asi('tool', 2.5, -1.4, -H2); K.iste(2.5, -1.4, -H2, { h: .45 });
        const h = K.inimene({ x: -1.8, z: -5.6, a: .5, nimi: 'lipuhoidja Arvo', pose: 'seisab', jutt: ['lipp õnnistati kirikumõisas, 4. juunil', 'sinine on taevas, must on muld', 'valge on lumi ja lootus', 'klaasi ära katsu', 'kirjuta raamatusse, kui tahad'], look: { top: 0x23262e, hair: 0xd8d8d8, glasses: 1, age: 72 } });
        K.tegu({ id: 'lugu', x: -2, z: -3.4, r: 1.4, label: 'Vaata vana lippu', fn: () => { const k = o.lugu = (o.lugu || 0) + 1; g().say(h, ['see on koopia, päris on hoiul mujal', 'üliõpilaste seltsi lipp, hiljem kogu riigi oma', 'vaata rahulikult, kiiret pole'][(k - 1) % 3], 3); if (k == 1) g().add(100, 'nägid sinimustvalge lugu'); } });
        K.tegu({ id: 'raamat', x: 2.4, z: -5, r: 1.4, label: 'Kirjuta külalisraamatusse', fn: () => { heli(K, 'sammud'); g().say(g().P, K.pick(['käisime ära. ilus oli', 'poisid ja opel olid siin', 'aitäh hoidmast']), 2.6); if (!o.raamat) { o.raamat = 1; g().add(40, 'jätsid külalisraamatusse rea'); } } });
      } },
      kirik: { h: 12, valgus: { taevas: 0xfff6e4, maa: 0x8a7a66 }, tee(K) {
        pildid(K); MA.emissiveIntensity = .55; const P = Pliiats(K), g = () => K.G, o = K.o, SE = 0xece8da;
        const n = (c, a, b, d, e, u) => P.nel(c, a, b, d, e, u), tk = (x0, z0, x1, z1, y0 = 0, y1 = 6) => K.takista(x0, y0, z0, x1, y1, z1);
        K.pind(-9.7, -36, 9.7, -6.8, 0); K.pind(-4.4, -41.5, 4.2, -36, (x, z) => z < -37 ? .4 : z < -36.4 ? .2 : 0);
        for (let i = 0; i < 10; i++) n(i % 2 ? 0x8d6b48 : 0x84643f, [-9.7 + i * 1.94, 0, -6.8], [-7.76 + i * 1.94, 0, -6.8], [-7.76 + i * 1.94, 0, -36], [-9.7 + i * 1.94, 0, -36]);
        n(0x8f2e2c, [-.8, .012, -7], [.8, .012, -7], [.8, .012, -36], [-.8, .012, -36]);
        n(0xc4bdae, [-4.4, .2, -36], [4.2, .2, -36], [4.2, .2, -36.4], [-4.4, .2, -36.4]); n(0xa8a293, [-4.4, 0, -36], [4.2, 0, -36], [4.2, .2, -36], [-4.4, .2, -36]); n(0xc4bdae, [-4.4, .4, -37], [4.2, .4, -37], [4.2, .4, -41.6], [-4.4, .4, -41.6]); n(0xa8a293, [-4.4, .2, -37], [4.2, .2, -37], [4.2, .4, -37], [-4.4, .4, -37]); n(0xc4bdae, [-4.4, .2, -36.4], [4.2, .2, -36.4], [4.2, .2, -37], [-4.4, .2, -37]);
        n(SE, [9.7, 0, -6.8], [-9.7, 0, -6.8], [-9.7, 8, -6.8], [9.7, 8, -6.8]); P.kolm(SE, [9.7, 8, -6.8], [-9.7, 8, -6.8], [0, 12, -6.8]);
        n(SE, [-9.7, 0, -6.8], [-9.7, 0, -36], [-9.7, 8, -36], [-9.7, 8, -6.8]); n(SE, [9.7, 0, -36], [9.7, 0, -6.8], [9.7, 8, -6.8], [9.7, 8, -36]);
        n(SE, [-9.7, 0, -36], [-4.4, 0, -36], [-4.4, 8, -36], [-9.7, 8, -36]); n(SE, [4.2, 0, -36], [9.7, 0, -36], [9.7, 8, -36], [4.2, 8, -36]);
        n(SE, [-4.4, 6, -36], [-.1, 8.6, -36], [-.1, 12, -36], [-4.4, 10.2, -36]); n(SE, [-.1, 8.6, -36], [4.2, 6, -36], [4.2, 10.3, -36], [-.1, 12, -36]); P.kolm(SE, [-9.7, 8, -36], [-4.4, 8, -36], [-4.4, 10.2, -36]); P.kolm(SE, [4.2, 8, -36], [9.7, 8, -36], [4.2, 10.3, -36]);
        n(SE, [-4.4, 0, -36], [-4.4, 0, -41.6], [-4.4, 8.6, -41.6], [-4.4, 8.6, -36]); n(SE, [4.2, 0, -41.6], [4.2, 0, -36], [4.2, 8.6, -36], [4.2, 8.6, -41.6]); n(SE, [-4.4, 0, -41.6], [4.2, 0, -41.6], [4.2, 8.6, -41.6], [-4.4, 8.6, -41.6]); n(0x9c7a52, [-4.4, 8.6, -41.6], [4.2, 8.6, -41.6], [4.2, 8.6, -36], [-4.4, 8.6, -36]);
        n(0x9c7a52, [-9.7, 8, -36], [0, 12, -36], [0, 12, -6.8], [-9.7, 8, -6.8]); n(0x8c6c48, [9.7, 8, -6.8], [0, 12, -6.8], [0, 12, -36], [9.7, 8, -36]);
        for (let j = 0; j < 6; j++) { const z = -8 - j * 5.4; for (const s of [-1, 1]) { const a = [s * 9.7, 7.8, z + .12], b = [0, 11.8, z + .12], c = [0, 11.8, z - .12], d = [s * 9.7, 7.8, z - .12]; s > 0 ? n(TU, a, d, c, b) : n(TU, a, b, c, d); K.box(s * 9.5, 0, z - .2, s * 9.7, 7.8, z + .2, K.mat(SE), false); } K.box(-9.7, 8, z - .08, 9.7, 8.16, z + .08, K.mat(TU), false); }
        tk(-10, -36.4, -9.7, -6.8); tk(9.7, -36.4, 10, -6.8); tk(-9.7, -6.8, 9.7, -6.5); tk(-9.7, -36.3, -4.4, -36); tk(4.2, -36.3, 9.7, -36); tk(-4.7, -41.6, -4.4, -36); tk(4.2, -41.6, 4.5, -36); tk(-4.4, -41.9, 4.2, -41.6);
        for (const s of [-1, 1]) for (let i = 0; i < 5; i++) aken(P, s * 9.68, 1.9, -10.7 - i * 5.4, -s * H2, 1.6, 5);
        teravkaar(P, MA, C.uks, 0, 0, -6.82, PI, 2.2, 3.5, .02); K.uks(0, -6.95, PI, { to: 'lipp', label: 'Mine eeskotta', w: 2 });
        K.box(-6, 4.6, -9, 6, 4.9, -6.8, K.mat(TU), false); K.box(-6, 4.9, -9.1, 6, 5.8, -9, K.mat(0xb8a57c), false); for (const x of [-4, 4]) { K.box(x - .12, 0, -9.1, x + .12, 4.6, -8.86, K.mat(TU)); }
        K.box(-2.6, 4.9, -8.2, 2.6, 6.4, -6.85, K.mat(0xe0d8c4), false); for (let i = 0; i < 15; i++) K.box(-2.3 + i * .33 - .1, 6.4, -7.5, -2.3 + i * .33 + .1, 8.6 - Math.abs(i - 7) * .18 + (i % 2) * .15, -7.3, K.mat(0xc4ccd2), false);
        const pk = []; for (let i = 0; i < 10; i++) for (const s of [-1, 1]) pk.push([s * 3.9, -12 - i * 2.2, PI]); K.kobar('kirikupink', pk, { w: 5, col: 0x9a7248 });
        for (const [x, z] of [[1.9, -12], [-1.9, -16.4], [2.2, -23], [-2, -29.6]]) K.iste(x, z, PI, { h: .45 });
        K.box(-1.4, .4, -41.1, 1.4, 1.45, -40.3, K.mat(0xf4f1e8)); K.box(-2, .4, -41.6, 2, 2.2, -41.3, K.mat(TU)); K.box(-1.7, 2.2, -41.56, 1.7, 6.8, -41.45, K.mat(TU), false);
        tahvel(P, C.maal, 0, 2.5, -41.44, 0, 2.7, 3.8); P.kolm(KU, [-1.8, 6.8, -41.43], [1.8, 6.8, -41.43], [0, 8, -41.43]);
        for (const s of [-1, 1]) { K.box(s * 1, 1.45, -40.8, s * 1.08, 1.95, -40.72, K.mat(KU), false); K.box(s * 1.01, 1.95, -40.79, s * 1.07, 2.08, -40.73, K.mat(0xffe9a0), false); K.box(s * 1.2, 1.2, -37.4, s * 3.9, 1.3, -37.25, K.mat(TU), false); tk(s * 1.2, -37.4, s * 3.9, -37.25, 0, 1.4); }
        { const x = -6.6, z = -34; K.box(x - .3, 0, z - .3, x + .3, 1.7, z + .3, K.mat(TU)); K.box(x - .9, 1.7, z - .9, x + .9, 2.9, z + .9, K.mat(0x7a5a38)); K.box(x - 1, 2.9, z - 1, x + 1, 3.02, z + 1, K.mat(KU), false); K.box(x - 1.1, 5, z - 1.1, x + 1.1, 5.25, z + 1.1, K.mat(TU), false); }
        for (const z of [-15, -25]) { K.box(-.03, 7.2, z - .03, .03, 11.8, z + .03, K.mat(0x8a6a2a), false); K.box(-1, 7.2, z - .05, 1, 7.3, z + .05, K.mat(KU), false); K.box(-.05, 7.2, z - 1, .05, 7.3, z + 1, K.mat(KU), false); for (const [x, q] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) K.box(x - .05, 7.3, z + q - .05, x + .05, 7.65, z + q + .05, K.mat(0xfff2c8), false); }
        K.box(6.9, 0, -34.5, 8.1, 1, -33.7, K.mat(0x2c2c30)); for (let i = 0; i < 8; i++) K.box(7.08 + (i % 4) * .3, 1, -34.3 + (i >> 2) * .3, 7.14 + (i % 4) * .3, 1.18 + (i % 3) * .05, -34.24 + (i >> 2) * .3, K.mat(0xf4eede), false);
        const leek = new T.Mesh(new T.ConeGeometry(.05, .16, 5), new T.MeshBasicMaterial({ color: 0xffd060 })); leek.position.set(7.4, 1.3, -34.1); leek.visible = !!o.kuunal; K.g.add(leek); K.lahti(leek);
        K.tick((dt, t) => { if (leek.visible) leek.scale.y = 1 + Math.sin(t * 5) * .1; });
        P.lopp(); K.valgus(0, 8, -20, 0xfff0d4, 14, 30); K.valgus(0, 6, -38.5, 0xffe6bc, 9, 14); K.valgus(0, 3.5, -10, 0xffdca8, 4, 10);
        const op = K.inimene({ x: 2.4, z: -38.4, y: .4, a: -.25, nimi: 'õpetaja Tõnis', pose: 'seisab', jutt: ['tere tulemast, võta aega', 'akustika on hea, proovi vaikselt', 'orel on vana ja uhke', 'sõbrad on oodatud ka argipäeval', 'koputama ei pea, uks on lahti'], look: { top: 0x121214, hair: 0x6a5a48, age: 48 } });
        K.inimene({ x: -2.1, z: -18.6, a: PI, nimi: 'memm Õie', pose: 'istub', jutt: ['istu, siin on rahulik', 'mu ema laulis seal üleval', 'ilus, et noored ka käivad', 'torni kella kuulen koju'], look: { top: 0x4a3a5a, hair: 0xe4e4e4, glasses: 1, age: 83, female: 1 } });
        K.tegu({ id: 'kuunal', x: 7.4, z: -33, r: 1.4, label: 'Süüta küünal', fn: () => { leek.visible = true; o.kuunal = 1; heli(K, 'sammud'); g().say(g().P, K.pick(['poiste eest', 'vanaema jaoks', 'et tee oleks sile', 'vaikne aitäh']), 2.4); if (!o.kuunal2) { o.kuunal2 = 1; g().add(50, 'süütasid küünla'); } } });
        K.tegu({ id: 'korjandus', x: -7.4, z: -8.4, r: 1.4, label: 'Pane euro karpi', fn: () => { if (!g().maksa?.(1)) return g().say(g().P, 'tasku on tühi', 2); heli(K, 'klirin'); g().say(g().P, K.pick(['oreli jaoks', 'katuse jaoks']), 2); if (!o.euro) { o.euro = 1; g().add(80, 'toetasid kirikut'); } } });
        K.box(-7.8, 0, -7.8, -7, 1, -7.2, K.mat(TU));
        K.tegu({ id: 'laul', x: -1.3, z: -21, r: 1.6, label: 'Laula vaikselt kaasa', fn: () => { laul(K); g().say(g().P, 'laa laa laaa', 2.2); g().hiljem?.(2.2, () => g().say(op, K.pick(['ilus, peaaegu noodis', 'kõlas soojalt', 'tule pühapäeval ka']), 2.4)); } });
        K.tegu({ id: 'onn', x: 0, z: -38.4, y: .4, r: 1.8, label: 'Küsi õnnistust', fn: () => { g().say(op, K.pick(['mine rahuga', 'head teed teile kõigile', 'hoidke üksteist']), 2.8); if (!o.onn) { o.onn = 1; g().add(70, 'said õnnistuse kaasa'); } } });
      } }
    }, tapp: []
  });
}
