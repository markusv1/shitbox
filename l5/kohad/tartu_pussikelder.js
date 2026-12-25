// Püssikelder, Lossi 28: the old gunpowder cellar of 1767 in the moat of Toomemägi, now a pub: a red brick front with buttresses and an arched door under a grass bank; inside the eleven metre brick vault with the bar, long tables and a stage, behind a side door the low barrel cellar. Frame: the front, +z north to Lossi street, +x west.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const KV = 0x8d8778, VA = 0xd8cfbc, MU = 0x6c7a44, MU2 = 0x5d6b3a, PU = 0x6a4428, TU = 0x3c2414, KU = 0xc9a03a;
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
  let MK, MA;
  const pildid = K => {
    if (MK) return; let s = 9; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    MK = K.tex(256, 256, g => { g.fillStyle = '#a8968a'; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 24; j++) for (let x = -(j % 2) * 12 - r() * 4; x < 256; x += 24) { const v = r(), c = v < .14 ? [96, 50, 38] : v < .45 ? [150, 72, 50] : [172, 88, 58], q = r() * 22 - 11; g.fillStyle = `rgb(${c.map(k => k + q | 0).join()})`; g.fillRect(x, j * 10.67 + .8, 22.4, 9.2); if (x < 0) g.fillRect(x + 264, j * 10.67 + .8, 22.4, 9.2); } });
    MK.map.wrapS = MK.map.wrapT = T.RepeatWrapping;
    MA = K.tex(512, 256, g => {
      const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, t = (x, y, w, q, z, c) => { g.fillStyle = c; g.font = `bold ${z}px Georgia,serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, x, y, w); };
      F('#241408', 0, 0, 384, 80); g.strokeStyle = '#c9a03a'; g.lineWidth = 4; g.strokeRect(5, 5, 374, 70); t(192, 42, 350, 'PÜSSIKELDER', 46, '#f0d890');
      F('#241408', 0, 80, 384, 48); t(192, 105, 370, 'ÕLU · SÖÖK · LAVA · 1767', 26, '#f0e4c0');
      F('#5a3820', 384, 0, 128, 192); for (let i = 0; i < 8; i++) F(i % 2 ? '#6a4426' : '#4e301a', 384 + i * 16, 0, 15, 192); for (const y of [34, 100, 160]) F('#201a16', 384, y, 128, 6); F('#181008', 447, 0, 3, 192); F('#d8b050', 434, 104, 7, 12); F('#d8b050', 456, 104, 7, 12);
      F('#e8a848', 0, 128, 64, 128); for (let i = 0; i < 3; i++) F('#3a2412', i * 30, 128, 4, 128); for (let j = 0; j < 5; j++) F('#3a2412', 0, 128 + j * 31, 64, 4);
      F('#1a1a1a', 64, 128, 256, 128); t(192, 160, 240, 'TÄNA LAVAL', 26, '#fff'); t(192, 196, 240, 'PÜSSIROHI JA POISID', 22, '#f0c040'); t(192, 230, 240, 'algus kui algab', 18, '#bbb');
    });
    MA.emissive = new T.Color(0xffffff); MA.emissiveMap = MA.map; MA.emissiveIntensity = .15;
  };
  const U = (x, y, w, h) => [[(x + 1) / 512, 1 - (y + h - 1) / 256], [(x + w - 1) / 512, 1 - (y + h - 1) / 256], [(x + w - 1) / 512, 1 - (y + 1) / 256], [(x + 1) / 512, 1 - (y + 1) / 256]];
  const C = { nimi: U(0, 0, 384, 80), ala: U(0, 80, 384, 48), uks: U(384, 0, 128, 192), aken: U(0, 128, 64, 128), plakat: U(64, 128, 256, 128) };
  const sein = (P, x0, z0, x1, z1, y0, y1) => { const L = Math.hypot(x1 - x0, z1 - z0) / 4; P.nel(MK, [x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0], [[0, y0 / 4], [L, y0 / 4], [L, y1 / 4], [0, y1 / 4]]); };
  const kaar = (P, m, u, x, y, z, a, w, h, d = .05) => {
    const c = Math.cos(a), s = Math.sin(a), l = [[-w / 2, 0], [w / 2, 0]]; for (let i = 0; i <= 8; i++) { const q = i / 8 * PI; l.push([Math.cos(q) * w / 2, h - w / 2 + Math.sin(q) * w / 2]); }
    const p = ([i, j]) => [x + i * c + d * s, y + j, z - i * s + d * c], t = ([i, j]) => u ? [u[0][0] + (u[1][0] - u[0][0]) * (i / w + .5), u[0][1] + (u[2][1] - u[0][1]) * j / h] : [0, 0], o = [0, h * .45];
    for (let i = 0; i < l.length; i++) { const A = l[i], B = l[(i + 1) % l.length]; P.kolm(m, p(o), p(A), p(B), [t(o), t(A), t(B)]); }
  };
  const tynn = (P, x, y, z, r = .42) => { P.toru(PU, x, y, z, r * .85, r, r * .9, 10); P.toru(PU, x, y + r * .9, z, r, r * .85, r * .9, 10); for (const h of [.15, .9, 1.62]) P.toru(0x2a2624, x, y + h * r, z, r * 1.01, r * 1.01, .05, 10); };
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8), hiljem = (K, s, f) => K.G?.hiljem?.(s, f);

  Koht({
    id: 'tartu_pussikelder', nimi: 'Püssikelder', x: 117020, z: 113808.4, a: PI, r: 30, kaugus: 350, etak: [], takso: [117019, 113779, 1.6],
    valis(K) {
      pildid(K); const P = Pliiats(K);
      sein(P, -10, 0, 10, 0, -6, 8.4); { const z = 0; P.kolm(MK, [-10, 8.4, z], [10, 8.4, z], [0, 11.6, z], [[0, 2.1], [5, 2.1], [2.5, 2.9]]); for (const s of [-1, 1]) { const a = [s * 10.3, 8.3, .2], b = [0, 11.65, .2], c = [0, 12, .2], d = [s * 10.3, 8.65, .2]; s < 0 ? P.nel(VA, a, b, c, d) : P.nel(VA, b, a, d, c); } }
      sein(P, 10, 0, 10, -2, -6, 8.4); sein(P, -10, -2, -10, 0, -6, 8.4); P.kast(KV, -10.1, -6, -.1, 10.1, .7, .14);
      for (const x of [-9.4, -4.2, 4.2, 9.4]) { const h = Math.abs(x) > 6 ? 6.6 : 7.4; sein(P, x - .65, 1, x + .65, 1, -6, h); sein(P, x + .65, 1, x + .65, 0, -6, h); sein(P, x - .65, 0, x - .65, 1, -6, h); P.nel(VA, [x - .72, h - .1, 1.08], [x + .72, h - .1, 1.08], [x + .72, h + .8, 0], [x - .72, h + .8, 0]); P.kast(KV, x - .75, -6, 0, x + .75, .8, 1.15); }
      kaar(P, VA, null, 0, 0, 0, 0, 3.9, 4.7, .05); kaar(P, TU, null, 0, 0, 0, 0, 3.3, 4.4, .08); kaar(P, MA, C.uks, 0, 0, 0, 0, 2.9, 4.2, .11);
      for (const x of [-6.8, 6.8]) { kaar(P, VA, null, x, 1.6, 0, 0, 1.45, 2.4, .04); kaar(P, MA, C.aken, x, 1.75, 0, 0, 1.15, 2.1, .08); kaar(P, VA, null, x, 5.4, 0, 0, 1.1, 1.6, .04); kaar(P, TU, null, x, 5.5, 0, 0, .8, 1.4, .08); }
      for (const [y, u, w, h] of [[6.2, C.nimi, 6.4, 1.33], [5.2, C.ala, 5, .63]]) P.nel(MA, [-w / 2, y, .14], [w / 2, y, .14], [w / 2, y + h, .14], [-w / 2, y + h, .14], u);
      for (const x of [-2.4, 2.4]) { P.kast(0x222220, x - .05, 2.9, 0, x + .05, 3, .45); P.toru(0xffd880, x, 2.55, .45, .14, .18, .32, 6); P.toru(0x222220, x, 2.87, .45, .22, .02, .2, 6); }
      const A = [-10, 8.4, -2], B = [10, 8.4, -2], E = [-10, 1.5, -5.4], F = [10, 1.5, -5.4], H = [0, 11.4, -2], J = [0, 2, -5.4];
      P.nel(MU, A, H, J, E); P.nel(MU2, H, B, F, J); P.kolm(MK, [-10, 8.4, -2], [10, 8.4, -2], [0, 11.4, -2], [[0, 2.1], [5, 2.1], [2.5, 2.9]]);
      P.nel(MU2, B, [15.4, 1, -2], [14, .5, -5.4], F); P.nel(MU2, [-15.4, 1, -2], A, E, [-14, .5, -5.4]); P.kolm(MU, [10, 1, -2], [15.4, 1, -2], B); P.kolm(MU, [-15.4, 1, -2], [-10, 1, -2], A);
      for (const s of [-1, 1]) { sein(P, Math.min(s * 10, s * 15.4), -.6, Math.max(s * 10, s * 15.4), -.6, -4, 2.2); P.kast(VA, Math.min(s * 10, s * 15.5), 2.2, -1.5, Math.max(s * 10, s * 15.5), 2.45, -.5); }
      tynn(P, -3, 0, 1, .42); tynn(P, 2.9, 0, 1, .42); tynn(P, 5.9, 0, .8, .5);
      for (const x of [-7, 7]) { P.kast(PU, x - 1, .74, 2.4, x + 1, .82, 3.4); P.kast(TU, x - .08, 0, 2.8, x + .08, .74, 3); for (const z of [1.9, 3.75]) { P.kast(PU, x - 1, .42, z, x + 1, .48, z + .3); for (const d of [-.9, .85]) P.kast(TU, x + d, 0, z + .08, x + d + .06, .42, z + .22); } }
      P.kast(KV, -9, -5, 0, 9, -.02, 4.4); for (let i = 1; i <= 10; i++) P.kast(i % 2 ? KV : 0x7f796b, -9, -5, 4 + i * .4, 9, -i * .3, 4.4 + i * .4);
      P.lopp();
      K.pind(-9, 0, 9, 4.4, 0); for (let i = 1; i <= 10; i++) K.pind(-9, 4 + i * .4, 9, 4.4 + i * .4, -i * .3);
      for (const x of [-9, 9]) { K.takista(x - .1, -5, 1.15, x + .1, -.45, 4.4); for (let i = 1; i <= 8; i++) K.takista(x - .1, -5, 4 + i * .4, x + .1, -i * .3 - .45, 4.4 + i * .4); }
      K.takista(-10, -6, -2, 10, 9, 0); K.takista(-13, -6, -5.4, 13, 9, -2); for (const x of [-15.4, 10]) K.takista(x, -4, -1.6, x + 5.4, 2.4, -.5);
      for (const x of [-9.4, -4.2, 4.2, 9.4]) K.takista(x - .7, -6, 0, x + .7, 4, 1.1);
      for (const x of [-3, 2.9, 5.9]) K.ring(x, x > 5 ? .8 : 1, .45, -1, 1.2);
      for (const x of [-7, 7]) K.takista(x - 1, -1, 2.4, x + 1, .9, 3.4);
      for (const x of [-7, 7]) { K.iste(x, 4.0, PI, { h: .45 }); K.iste(x, 2.05, 0, { h: .45 }); }
      K.uks(0, .4, 0, { to: 'kelder', label: 'Mine keldrisse', w: 2.6 });
      const uksehoidja = K.inimene({ x: 2.2, z: 2.2, a: -.3, nimi: 'uksehoidja Toomas', pose: 'seisab', jutt: ['lagi on üksteist meetrit, janu samuti', 'suitsu ja püssirohtu sisse ei vii', 'täna on bänd, homme pohmell', 'mäe sees on suvel jahe', 'koerad õue, poisid sisse'], look: { top: 0x1c1c22, hair: 0x2a2018, age: 36 } });
      K.tegu({ id: 'tynn', x: -3, z: 2.2, r: 1.3, label: 'Koputa tünni', fn: () => { heli(K, 'sammud'); K.G.say(K.G.P, K.pick(['tühi', 'kõlab nagu mu pea', 'keegi koputas vastu']), 2.2); if (!K.o.koputus) { K.o.koputus = 1; K.G.add(30, 'koputasid tünni'); K.G.say(uksehoidja, 'see on dekoratsioon', 2.4); } } });
    },
    sees: {
      kelder: { h: 11.5, valgus: { taevas: 0xffe4c0, maa: 0x6a4a38, jou: 1.7 }, tee(K) {
        pildid(K); const P = Pliiats(K), o = K.o, G = () => K.G, tk = (x0, z0, x1, z1, h = 6) => K.takista(x0, 0, z0, x1, h, z1);
        K.pind(-7, -28, 7, -.3, 0); K.pind(-6.5, -28, 6.5, -22.4, .6); K.pind(-1.5, -22.4, 1.5, -21.8, .3);
        tk(-7.4, -28.4, -7, 0, 12); tk(7, -28.4, 7.4, 0, 12); tk(-7, -.3, 7, .1, 12); tk(-7, -28.4, 7, -28, 12);
        for (let i = 0; i < 9; i++) for (let j = 0; j < 18; j++) P.nel((i * 3 + j) % 4 ? 0x6a5c50 : 0x78695a, [-7 + i * 1.556, 0, -j * 1.556], [-5.444 + i * 1.556, 0, -j * 1.556], [-5.444 + i * 1.556, 0, -(j + 1) * 1.556], [-7 + i * 1.556, 0, -(j + 1) * 1.556]);
        const Y = 5, p = i => { const q = PI - i / 12 * PI; return [Math.cos(q) * 7, Y + Math.sin(q) * 6.2]; };
        sein(P, -7, 0, -7, -28, 0, Y); sein(P, 7, -28, 7, 0, 0, Y); sein(P, 7, -.02, -7, -.02, 0, Y); sein(P, -7, -28, 7, -28, 0, Y);
        for (let i = 0; i < 12; i++) { const [ax, ay] = p(i), [bx, by] = p(i + 1), v = i * .45; P.nel(MK, [ax, ay, 0], [ax, ay, -28], [bx, by, -28], [bx, by, 0], [[0, v], [7, v], [7, v + .45], [0, v + .45]]); P.kolm(MK, [0, Y, -.02], [ax, ay, -.02], [bx, by, -.02], [[0, 1.25], [ax / 4, ay / 4], [bx / 4, by / 4]]); P.kolm(MK, [0, Y, -28], [bx, by, -28], [ax, ay, -28], [[0, 1.25], [bx / 4, by / 4], [ax / 4, ay / 4]]); for (const z of [-7, -14, -21]) P.nel(KV, [ax * .96, ay - .28, z + .35], [ax * .96, ay - .28, z - .35], [bx * .96, by - .28, z - .35], [bx * .96, by - .28, z + .35]); }
        for (const s of [-1, 1]) for (const z of [-7, -14, -21]) P.kast(KV, Math.min(s * 6.55, s * 7), 0, z - .4, Math.max(s * 6.55, s * 7), Y, z + .4);
        kaar(P, MA, C.uks, 0, 0, -.04, PI, 2.8, 4, .02); K.uks(0, -.7, PI, { to: null, label: 'Mine õue', w: 2.6 });
        kaar(P, KV, null, -6.98, 0, -4, H2, 2.2, 3.1, .03); kaar(P, MA, C.uks, -6.98, 0, -4, H2, 1.8, 2.8, .07); K.uks(-6.6, -4, H2, { to: 'veinikelder', label: 'Mine tagakeldrisse', w: 1.8 });
        K.asi('baarilett', 5, -9, -H2, { w: 6 }); K.asi('olletapp', 5.05, -9, H2, { y: 1.1, n: 4 }); K.asi('pudeliriiul', 6.75, -9, -H2, { w: 4 });
        P.kast(TU, 4.6, 2.9, -12.2, 5.4, 3.05, -5.8); for (const z of [-7.5, -9, -10.5]) { P.kast(0x222220, 4.98, 3.05, z - .02, 5.02, 6.2, z + .02); P.toru(0xffd890, 5, 2.55, z, .2, .08, .3, 8); }
        const pukid = [-7, -8.4, -9.8, -11.2]; K.kobar('baaripukk', pukid.map(z => [3.9, z, H2]), {}); for (const z of pukid) K.iste(3.9, z, H2, { h: .76 });
        const baar = K.inimene({ x: 6, z: -9, a: -H2, nimi: 'baarman Siim', pose: 'tootab', jutt: ['meil on oma õlu, punane nagu tellis', 'lae all on ruumi veel ühele korrusele', 'siin hoiti püssirohtu, nüüd hoitakse janu', 'maksad kohe või unustad kohe', 'lava juures on kõva, karju kõvemini'], look: { top: 0x2a1c14, hair: 0x6a3a1a, age: 31 } });
        for (const [x, z] of [[-4, -10], [-4, -16.5], [3, -16.5]]) { P.kast(PU, x - .55, .72, z - 2, x + .55, .8, z + 2); for (const d of [-1.6, 1.6]) P.kast(TU, x - .35, 0, z + d - .08, x + .35, .72, z + d + .08); tk(x - .55, z - 2, x + .55, z + 2, .85); for (const s of [-1, 1]) { P.kast(PU, x + s * .95 - .17, .42, z - 2, x + s * .95 + .17, .48, z + 2); for (const d of [-1.8, 1.8]) P.kast(TU, x + s * .95 - .1, 0, z + d - .06, x + s * .95 + .1, .42, z + d + .06); for (const d of [-1.3, 0, 1.3]) K.iste(x + s * .95, z + d, -s * H2, { h: .45 }); } for (const [dx, dz] of [[-.2, -1.2], [.25, 0], [-.15, 1.3]]) { P.toru(0xd8a030, x + dx, .8, z + dz, .07, .08, .2, 7); P.toru(0xf6efdc, x + dx, 1, z + dz, .082, .082, .04, 7); } }
        for (const z of [-10, -18]) { P.toru(0x222220, 0, 6.6, z, .03, .03, 4.5, 4); for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2, b = a + PI / 6, x = Math.sin(a) * 1.5, Z = z + Math.cos(a) * 1.5; P.kast(TU, Math.min(x, Math.sin(b) * 1.5), 6.55, Math.min(Z, z + Math.cos(b) * 1.5), Math.max(x, Math.sin(b) * 1.5) + .08, 6.67, Math.max(Z, z + Math.cos(b) * 1.5) + .08); P.toru(0xf4eede, x, 6.67, Z, .045, .045, .25, 5); P.toru(0xffd060, x, 6.92, Z, .05, 0, .14, 5); } }
        P.kast(TU, -6.5, 0, -28, 6.5, .6, -22.4); P.kast(PU, -6.5, .6, -28, 6.5, .62, -22.4); P.kast(TU, -1.5, 0, -22.4, 1.5, .3, -21.8);
        for (const s of [-1, 1]) { P.kast(0x141416, s * 5.6 - .55, .62, -23.6, s * 5.6 + .55, 2.5, -22.8); for (const y of [1.1, 2]) kaar(P, 0x34343a, null, s * 5.6, y - .3, -22.8, 0, .6, .6, .02); tk(s * 5.6 - .55, -23.6, s * 5.6 + .55, -22.8, 2.5); }
        P.toru(0xa83030, 0, .62, -26.8, .5, .5, .7, 12); for (const s of [-1, 1]) { P.toru(0xe8e4d8, s * .75, 1.2, -26.4, .25, .25, .25, 10); P.toru(KU, s * 1.2, 1.7, -26.7, .35, .02, .05, 10); P.toru(0x555558, s * 1.2, .62, -26.7, .02, .02, 1.1, 4); }
        P.toru(0x222220, 0, .62, -23.6, .18, .02, .04, 8); P.toru(0x222220, 0, .62, -23.6, .02, .02, 1.45, 5); P.toru(0x3a3a40, 0, 2.05, -23.6, .06, .05, .14, 6); tk(-.1, -23.7, .1, -23.5, 2.1); K.ring(0, -26.8, .7, .6, 2);
        P.nel(MA, [-2.4, 3, -27.96], [2.4, 3, -27.96], [2.4, 5.4, -27.96], [-2.4, 5.4, -27.96], C.plakat);
        P.lopp(); K.valgus(0, 7, -10, 0xffc880, 14, 24); K.valgus(5, 3, -9, 0xffb060, 8, 12); K.valgus(0, 5, -24, 0xff9a60, 10, 16);
        const laulja = K.inimene({ x: -1.5, z: -23.6, y: .62, a: .15, nimi: 'laulja Liisu', pose: 'seisab', jutt: ['üks-kaks, kuuled v', 'järgmine lugu on sama mis eelmine', 'tule lavale kui julged', 'soovilugu maksab ühe õlle'], look: { top: 0x8a1a3a, hair: 0x141414, female: 1, age: 27 } });
        K.inimene({ x: 2.2, z: -25.4, y: .62, a: -.2, nimi: 'kitarrist Ott', pose: 'tootab', jutt: ['kolm akordi, rohkem pole vaja', 'kaja teeb poole tööd ära', 'keel läks katki, mängin ülejäänutega'], look: { top: 0x20303a, hair: 0xb08040, age: 29 } });
        K.inimene({ x: -3.05, z: -9.3, a: H2, nimi: 'Margus lauast', pose: 'istub', jutt: ['istun siin teisipäevast', 'lagi läks just kõrgemaks', 'su sõber võlgneb mulle õlle', 'terviseks, ükskõik kellele'], look: { top: 0x4a5a2a, hair: 0x8a8070, age: 47 } });
        const tegu = (id, x, z, label, fn, r = 1.5, y = 0) => K.tegu({ id, x, z, y, r, label, fn });
        tegu('olu', 3.7, -9, 'Osta õlu 4 €', () => { const g = G(); if (g.S.hand) return g.say(baar, 'käed on juba täis', 2); if (!g.maksa?.(4)) return g.say(baar, 'raha pole, vaata lage', 2.4); g.take?.('beer'); g.say(baar, K.pick(['püssirohu punane', 'ettevaatust, paugub', 'kõlks ja terviseks']), 2.2); if (!o.olu) { o.olu = 1; g.add(60, 'jõid keldris õlut'); } }, 1.8);
        tegu('lagi', 0, -5, 'Vaata lage', () => { const g = G(), n = o.lagi = (o.lagi || 0) + 1; g.say(g.P, ['üksteist meetrit', 'kael jäi kinni', 'Kerb mahuks siia neli korda'][(n - 1) % 3], 2.4); if (n == 1) g.add(30, 'vahtisid maailma kõrgeimat kõrtsilage'); });
        tegu('huika', 0, -13, 'Huika võlvi alla', () => { const g = G(); g.say(g.P, 'HOPSTI', 1.6); hiljem(K, 1.2, () => g.say(g.P, 'hopsti... opsti... psti', 2.4)); hiljem(K, 3.4, () => g.say(baar, 'meil on juba kaja olemas', 2.2)); });
        tegu('lava', 0, -23.4, 'Laula mikrofoni', () => { const g = G(), n = o.laul = (o.laul || 0) + 1; g.fx?.('choir'); g.say(g.P, ['MINU OPEL ON SININE JA ROOSTE', 'PUKS PUKS JA JÄLLE PUKS', 'ÜKS ÕLU VEEL'][(n - 1) % 3], 2.8); g.cheer?.(g.P); hiljem(K, 3, () => { g.say(laulja, K.pick(['väga halb, veel üks', 'rahvas nuttis, hästi läks', 'sa oled palgatud. tasuta']), 2.4); if (n == 1) g.add(180, 'esinesid Püssikeldris'); }); }, 1.5, .62);
        tegu('tants', 0, -20, 'Tantsi lava ees', () => { const g = G(); for (const s of [0, 1.8]) hiljem(K, s, () => g.cheer?.(g.P)); g.fx?.('choir'); if (!o.tants) { o.tants = 1; g.add(70, 'tantsisid keldris'); } }, 1.7);
      } },
      veinikelder: { h: 4.2, valgus: { taevas: 0xf8d8a8, maa: 0x5a3c2c, jou: 1.4 }, tee(K) {
        pildid(K); const P = Pliiats(K), o = K.o, G = () => K.G, tk = (x0, z0, x1, z1, h = 3) => K.takista(x0, 0, z0, x1, h, z1);
        K.pind(-16, -9, -8, -1, 0); tk(-16.4, -9.4, -16, -.6, 5); tk(-8, -9.4, -7.6, -.6, 5); tk(-16, -1, -8, -.6, 5); tk(-16, -9.4, -8, -9, 5);
        P.nel(0x54463a, [-16, 0, -1], [-8, 0, -1], [-8, 0, -9], [-16, 0, -9]);
        const p = i => { const q = PI - i / 8 * PI; return [-12 + Math.cos(q) * 4, 2 + Math.sin(q) * 2]; };
        sein(P, -16, -1, -16, -9, 0, 2); sein(P, -8, -9, -8, -1, 0, 2); sein(P, -8, -1, -16, -1, 0, 2); sein(P, -16, -9, -8, -9, 0, 2);
        for (let i = 0; i < 8; i++) { const [ax, ay] = p(i), [bx, by] = p(i + 1); P.nel(MK, [ax, ay, -1], [ax, ay, -9], [bx, by, -9], [bx, by, -1], [[0, i * .4], [2, i * .4], [2, i * .4 + .4], [0, i * .4 + .4]]); P.kolm(MK, [-12, 2, -1], [ax, ay, -1], [bx, by, -1], [[-3, .5], [ax / 4, ay / 4], [bx / 4, by / 4]]); P.kolm(MK, [-12, 2, -9], [bx, by, -9], [ax, ay, -9], [[-3, .5], [bx / 4, by / 4], [ax / 4, ay / 4]]); }
        for (const z of [-3, -5, -7]) { tynn(P, -15.3, 0, z, .55); K.ring(-15.3, z, .6, 0, 1.2); }
        for (const x of [-13.6, -12.2, -10.8]) { tynn(P, x, 0, -8.35, .55); K.ring(x, -8.35, .6, 0, 1.2); }
        tynn(P, -12, 0, -5, .6); K.ring(-12, -5, .65, 0, 1.2); P.toru(0x5a2030, -11.8, 1.1, -5.1, .06, .05, .28, 7); P.toru(0xe8c860, -12.2, 1.1, -4.85, .16, .16, .09, 8); P.toru(0xf4eede, -12.1, 1.1, -5.25, .035, .035, .2, 5); P.toru(0xffd060, -12.1, 1.3, -5.25, .045, 0, .12, 5);
        kaar(P, MA, C.uks, -8.02, 0, -4, -H2, 1.8, 2.8, .03); K.uks(-8.4, -4, -H2, { to: 'kelder', label: 'Mine saali', w: 1.8 });
        P.lopp(); K.valgus(-12, 2.6, -5, 0xffb060, 7, 9);
        const kelmer = K.inimene({ x: -10, z: -6.6, a: -.6, nimi: 'keldrimeister Ain', pose: 'seisab', jutt: ['siin on alati kaheksa kraadi', 'tünn nr 3 on tühi, ma ei tea miks', 'püssirohtu pole ammu, ausalt', 'maitsmine ei ole joomine'], look: { top: 0x5a4a32, hair: 0xd0c8b8, age: 61 } });
        K.tegu({ id: 'maitse', x: -12, z: -3.8, r: 1.4, label: 'Maitse veini', fn: () => { const g = G(), n = o.vein = (o.vein || 0) + 1; if (n > 3) return g.say(kelmer, 'maitsetest aitab', 2.4); g.fx?.('gulp'); g.say(g.P, ['tamm ja kirss', 'vist äädikas', 'maitseb nagu veel üks'][n - 1], 2.4); if (n == 3) g.add(80, 'oled nüüd veinitundja'); } });
        K.tegu({ id: 'pyss', x: -13.8, z: -6.8, r: 1.6, label: 'Uuri vana tünni', fn: () => { const g = G(); g.say(g.P, 'kirjas on PÜSSIROHI', 2); hiljem(K, 2, () => g.say(kelmer, 'sees on hapukapsas, ära süüta', 2.6)); if (!o.pyss) { o.pyss = 1; g.add(50, 'leidsid püssirohu'); } } });
      } }
    }, tapp: []
  });
}
