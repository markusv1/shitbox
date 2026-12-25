// Alajõe church by lake Peipsi (1889): a small red brick Orthodox church with a tent-roofed bell tower at the west end, a green cupola over the nave and a many-sided apse; inside an iconostasis and candles. Frame: the west door, +z out, +x south.
{
  const T = THREE, PI = Math.PI, TE = 0xa4503a, VA = 0xeee8da, RO = 0x4f7d66, KU = 0xd0a640, TU = 0x4a2e1c, KI = 0x8a867e;
  let MT;
  const telliseid = K => { if (MT) return MT; MT = K.tex(256, 256, g => { g.fillStyle = '#c9b9a6'; g.fillRect(0, 0, 256, 256); let s = 5; for (let j = 0; j < 20; j++) for (let i = -1; i < 9; i++) { s = s * 16807 % 2147483647; const v = s % 40; g.fillStyle = `rgb(${150 + v},${66 + v / 2 | 0},${48 + v / 3 | 0})`; g.fillRect(i * 32 + (j % 2) * 16 + 1, j * 12.8 + 1, 29.5, 10.8); } }); MT.map.wrapS = MT.map.wrapT = T.RepeatWrapping; return MT; };
  const pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d) => { const w = Math.hypot(b[0] - a[0], b[2] - a[2]) / 2.4, v = a[1] / 2.4, u = [[0, v], [w, v], [w, c[1] / 2.4], [0, d[1] / 2.4]]; kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    const toru = (m, x, y, z, r0, r1, h, n = 8, a0 = PI / n) => { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } };
    const kast = (m, x0, y0, z0, x1, y1, z1) => { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); };
    return { kolm, nel, toru, kast, lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } } };
  };
  const kaar = (P, m, x, y, z, a, w, h, d) => { const c = Math.cos(a), s = Math.sin(a), l = [[-w / 2, 0], [w / 2, 0]]; for (let i = 0; i <= 6; i++) { const q = i / 6 * PI; l.push([Math.cos(q) * w / 2, h - w / 2 + Math.sin(q) * w / 2]); } const p = ([i, j]) => [x + i * c + d * s, y + j, z - i * s + d * c]; for (let i = 0; i < l.length; i++) P.kolm(m, p([0, h * .45]), p(l[i]), p(l[(i + 1) % l.length])); };
  const aken = (P, x, y, z, a, w, h, kl = 0x2e4250) => { kaar(P, VA, x, y - .15, z, a, w + .4, h + .35, .03); kaar(P, kl, x, y, z, a, w, h, .06); const c = Math.cos(a), s = Math.sin(a); kaar(P, VA, x, y, z, a, .08, h * .9, .08); };
  const rist = (P, x, y, z, h) => { P.kast(KU, x - .06, y, z - .06, x + .06, y + h, z + .06); P.kast(KU, x - .06, y + h * .7, z - h * .3, x + .06, y + h * .78, z + h * .3); P.kast(KU, x - .06, y + h * .86, z - h * .16, x + .06, y + h * .92, z + h * .16); };
  const sibul = (P, x, y, z, r) => { P.toru(RO, x, y, z, r * .55, r, r * .6); P.toru(RO, x, y + r * .6, z, r, r * .72, r * .6); P.toru(RO, x, y + r * 1.2, z, r * .72, .06, r * .9); rist(P, x, y + r * 2.05, z, r * 1.5); };
  const hoone = (P, m, w, z0, z1, h, k) => {
    P.nel(m, [-w, 0, z1], [w, 0, z1], [w, h, z1], [-w, h, z1]); P.nel(m, [w, 0, z0], [-w, 0, z0], [-w, h, z0], [w, h, z0]); P.nel(m, [w, 0, z1], [w, 0, z0], [w, h, z0], [w, h, z1]); P.nel(m, [-w, 0, z0], [-w, 0, z1], [-w, h, z1], [-w, h, z0]);
    for (const [z, s] of [[z1, 1], [z0, -1]]) P.kolm(m, [-w * s, h, z], [w * s, h, z], [0, h + k, z], [[0, h / 2.4], [w / 1.2, h / 2.4], [w / 2.4, (h + k) / 2.4]]);
    for (const s of [-1, 1]) { const a = [s * (w + .35), h - .15, z0 - .15], b = [s * (w + .35), h - .15, z1 + .15], c = [0, h + k + .12, z1 + .15], d = [0, h + k + .12, z0 - .15]; s > 0 ? P.nel(RO, b, a, d, c) : P.nel(RO, a, b, c, d); }
    for (const s of [-1, 1]) P.kast(VA, s * w - .12, h - .45, z0, s * w + .12, h - .2, z1);
  };
  Koht({
    id: 'alajoe_kirik', nimi: 'Alajõe kirik', x: 154582.05, z: 41807.05, a: -1.951, r: 40, kaugus: 600, etak: [510546], takso: [154543, 41810, 0],
    valis(K) {
      const M = telliseid(K), P = pliiats(K);
      P.kast(KI, -4.75, -.4, -14, 4.75, .5, .12); P.kast(KI, -6.15, -.4, -26.1, 6.15, .5, -13.85);
      hoone(P, M, 4.6, -14, -6, 6, 2.6); hoone(P, M, 6, -26, -14, 8, 3);
      const A = [[-4.4, -26], [-4.4, -28], [-2.2, -30.4], [2.2, -30.4], [4.4, -28], [4.4, -26]];
      for (let i = 0; i < 5; i++) { const [ax, az] = A[i], [bx, bz] = A[i + 1]; P.nel(M, [bx, 0, bz], [ax, 0, az], [ax, 5.6, az], [bx, 5.6, bz]); P.kolm(RO, [bx * 1.08, 5.5, bz - .25], [ax * 1.08, 5.5, az - .25], [0, 8.2, -26]); }
      aken(P, 0, 1.8, -30.4, PI, 1, 2.4);
      for (const [y0, y1, w] of [[0, 9, 3.4], [9, 14, 3]]) { const z0 = -6, z1 = y0 ? -.4 : 0; P.nel(M, [-w, y0, z1], [w, y0, z1], [w, y1, z1], [-w, y1, z1]); P.nel(M, [w, y0, z0], [-w, y0, z0], [-w, y1, z0], [w, y1, z0]); P.nel(M, [w, y0, z1], [w, y0, z0], [w, y1, z0], [w, y1, z1]); P.nel(M, [-w, y0, z0], [-w, y0, z1], [-w, y1, z1], [-w, y1, z0]); P.kast(VA, -w - .25, y1 - .1, z0 - .25, w + .25, y1 + .2, z1 + .25); }
      for (const [a, x, z] of [[0, 0, -.4], [PI / 2, 3, -3.2], [-PI / 2, -3, -3.2], [PI, 0, -6]]) aken(P, x, 10, z, a, 1.3, 3, 0x1d1a18);
      P.toru(M, 0, 14.2, -3.2, 2.7, 2.7, 2.2); P.toru(VA, 0, 16.4, -3.2, 2.95, 2.95, .2); P.toru(RO, 0, 16.6, -3.2, 2.9, .55, 5.2); P.toru(VA, 0, 21.8, -3.2, .5, .5, .5); sibul(P, 0, 22.3, -3.2, .85);
      P.toru(M, 0, 9.6, -20, 2.3, 2.3, 4); P.toru(VA, 0, 13.6, -20, 2.55, 2.55, .2); P.toru(RO, 0, 13.8, -20, 2.5, .9, 1.4); P.toru(VA, 0, 15.2, -20, .75, .75, .5); sibul(P, 0, 15.7, -20, 1.3);
      for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; aken(P, Math.sin(a) * 2.13, 10.9, -20 + Math.cos(a) * 2.13, a, .6, 2); }
      for (const s of [-1, 1]) { const a = s * PI / 2; for (const z of [-8, -11.6]) aken(P, s * 4.6, 1.8, z, a, 1, 2.9); for (const z of [-16.5, -20, -23.5]) aken(P, s * 6, 2, z, a, 1.1, 3.8); aken(P, s * 3.4, 2.4, -3.2, a, .9, 2.6); }
      for (const s of [-1, 1]) { aken(P, s * 4, 1.8, -6, 0, .7, 2.2); aken(P, s * 2.45, 2.2, 0, 0, .8, 2.4); }
      kaar(P, VA, 0, 0, 0, 0, 2.4, 4.1, .05); kaar(P, TU, 0, 0, 0, 0, 1.8, 3.6, .09); P.kast(KU, -.03, 0, .09, .03, 2.7, .12); aken(P, 0, 5.4, 0, 0, 1.1, 2.2);
      P.kolm(M, [-3.4, 9, .02], [3.4, 9, .02], [0, 10.6, .02]); kaar(P, KU, 0, 9.3, .02, 0, .5, .8, .04);
      P.kast(KI, -1.6, -.3, .1, 1.6, .12, 1.3); P.lopp();
      K.takista(-4.6, -1, -14, -1, 8, -.05); K.takista(1, -1, -14, 4.6, 8, -.05); K.takista(-1, -1, -14, 1, 8, -.4);
      K.takista(-6, -1, -26, 6, 9, -14); K.takista(-4.4, -1, -28.6, 4.4, 6, -26); K.takista(-2.6, -1, -30.4, 2.6, 6, -28.6);
      K.pind(-1.6, -.3, 1.6, 1.3, .12);
      K.uks(0, -.1, 0, { to: 'kirik', label: 'Astu kirikusse', w: 1.8 });
      const k = K.inimene({ x: 4.6, z: 3, a: -.5, nimi: 'kalamees Fjodor', pose: 'seisab', look: { top: 0x3c5040, hair: 0xb8b4ac, age: 66, beard: 1 }, jutt: ['järv on kohe siin', 'tint ja sibul, muud pole', 'torni järgi sõidan koju', 'kirik on vanem kui mu paat'] });
      K.tegu({ id: 'torn', x: -4, z: 4, r: 1.8, label: 'Vaata torni', fn: () => { K.G.say(K.G.P, K.pick(['punane kivi, roheline müts', 'sibul on päris ülal', 'kael jäi kangeks']), 2.4); if (!K.o.torn) { K.o.torn = 1; K.G.add(30, 'vaatasid torni'); } } });
    },
    kauge(K) { const P = pliiats(K); hoone(P, TE, 4.6, -14, 0, 6, 2.6); hoone(P, TE, 6, -26, -14, 8, 3); P.kast(TE, -3, 0, -6, 3, 16.4, -.4); P.toru(RO, 0, 16.4, -3.2, 2.9, .5, 6, 6); P.toru(RO, 0, 13, -20, 2.4, .2, 5, 6); P.lopp(); },
    sees: {
      kirik: { h: 7, valgus: { taevas: 0xffefd8, maa: 0x7a6650 }, tee(K) {
        const M = telliseid(K), P = pliiats(K), G = () => K.G, o = K.o, SE = K.mat(0xe9e2cf, { emissive: 0x28251f }), tk = (x0, z0, x1, z1, h = 6) => K.takista(x0, -1, z0, x1, h, z1);
        K.pind(-4.3, -14.2, 4.3, -.35, 0); K.pind(-5.7, -23, 5.7, -14, 0);
        for (let i = 0; i < 10; i++) { const x = -5.8 + i * 1.16, x1 = x + 1.16, z = i > 0 && i < 9 ? -.3 : -14; P.nel(i % 2 ? 0x8a6842 : 0x7d5c3a, [x, 0, z], [x1, 0, z], [x1, 0, -25.6], [x, 0, -25.6]); }
        P.nel(0x8a2c30, [-.8, .012, -1], [.8, .012, -1], [.8, .012, -22], [-.8, .012, -22]);
        const sein = (x0, z0, x1, z1, h = 6) => { P.nel(SE, [x0, 0, z0], [x1, 0, z1], [x1, h, z1], [x0, h, z0]); tk(Math.min(x0, x1) - .15, Math.min(z0, z1) - .15, Math.max(x0, x1) + .15, Math.max(z0, z1) + .15); };
        sein(4.3, -.35, -4.3, -.35); sein(-4.3, -.35, -4.3, -14); sein(4.3, -14, 4.3, -.35); sein(-4.3, -14, -5.7, -14); sein(5.7, -14, 4.3, -14); sein(-5.7, -14, -5.7, -25.6); sein(5.7, -25.6, 5.7, -14); sein(-5.7, -25.6, 5.7, -25.6);
        P.nel(0xd8d0bc, [-5.7, 6, -25.6], [5.7, 6, -25.6], [5.7, 6, -14], [-5.7, 6, -14]); P.nel(0xd8d0bc, [-4.3, 6, -14], [4.3, 6, -14], [4.3, 6, -.35], [-4.3, 6, -.35]); P.nel(SE, [-4.3, 5.2, -14], [4.3, 5.2, -14], [4.3, 6, -14], [-4.3, 6, -14]);
        P.toru(0x9cb8d0, 0, 5.98, -19, 2.4, 2.4, .01, 12); P.toru(KU, 0, 5.9, -19, 2.55, 2.4, .08, 12);
        for (const s of [-1, 1]) { const a = -s * PI / 2; for (const z of [-4, -10]) aken(P, s * 4.3, 1.8, z, a, .9, 2.6, 0xbfe0f0); for (const z of [-16.5, -20]) aken(P, s * 5.7, 2, z, a, 1, 3, 0xbfe0f0); }
        kaar(P, VA, 0, 0, -.37, PI, 2.3, 3.6, .02); kaar(P, TU, 0, 0, -.37, PI, 1.8, 3.2, .05); K.uks(0, -.5, PI, { to: null, label: 'Mine välja', w: 1.8 });
        P.kast(TU, -5.7, 0, -23.3, 5.7, 3.4, -23.1); P.kast(KU, -5.7, 3.4, -23.35, 5.7, 3.6, -23.05); tk(-5.7, -25.6, 5.7, -23);
        const ikoon = (x, y, z, w, h, a, c) => { kaar(P, KU, x, y, z, a, w, h, .02); kaar(P, c, x, y + .08, z, a, w - .16, h - .16, .04); kaar(P, 0xe8c25a, x, y + h * .52, z, a, w * .5, w * .5, .05); kaar(P, 0xd8a880, x, y + h * .56, z, a, w * .26, w * .34, .06); kaar(P, TU, x, y + .12, z, a, w * .55, h * .42, .06); };
        for (const [x, c] of [[-4.6, 0x7a2a30], [-3.2, 0x2a4a7a], [-1.8, 0x7a2a30], [1.8, 0x2a4a7a], [3.2, 0x7a2a30], [4.6, 0x2a5a44]]) ikoon(x, .9, -23.08, 1.05, 2.1, 0, c);
        kaar(P, KU, 0, 0, -23.08, 0, 1.7, 3.2, .03); for (const s of [-1, 1]) { P.kast(0xb88a30, s * .42 - .34, .1, -23.08, s * .42 + .34, 2.4, -23.02); ikoon(s * .42, 1.2, -23.02, .5, .8, 0, 0x2a4a7a); }
        for (let i = -4; i <= 4; i++) ikoon(i * 1.15, 3.7, -23.2, .8, 1.2, 0, i % 2 ? 0x2a4a7a : 0x7a2a30); rist(P, 0, 4.9, -23.2, 1);
        for (const s of [-1, 1]) for (const z of [-7, -12]) ikoon(s * 4.28, 1.4, z, .8, 1.2, -s * PI / 2, 0x7a2a30);
        P.kast(TU, -.35, 0, -20.6, .35, 1.1, -20.2); P.kast(0x8a2430, -.45, 1.1, -20.7, .45, 1.18, -20.1); P.kast(KU, -.25, 1.18, -20.6, .25, 1.22, -20.2); tk(-.45, -20.7, .45, -20.1, 1.2);
        for (const x of [-2.6, 2.6]) { P.toru(KU, x, 0, -21.2, .25, .05, .2, 6); P.toru(KU, x, .2, -21.2, .04, .04, .85, 6); P.toru(KU, x, 1.05, -21.2, .35, .4, .08, 10); K.ring(x, -21.2, .45, 0, 1.3); for (let i = 0; i < 7; i++) { const a = i / 7 * PI * 2; P.toru(0xe8c25a, x + Math.sin(a) * .25, 1.13, -21.2 + Math.cos(a) * .25, .015, .012, .22 + (i % 3) * .05, 4); } }
        P.toru(0x8a6a2a, 0, 4.5, -18, .02, .02, 1.5, 4); P.toru(KU, 0, 4, -18, .15, .9, .35, 10); P.toru(KU, 0, 4.35, -18, .9, .1, .15, 10); for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2; P.toru(0xfff2c8, Math.sin(a) * .85, 4.35, -18 + Math.cos(a) * .85, .035, .015, .25, 5); }
        P.kast(TU, 2.4, 0, -2.3, 3.6, 1, -1.7); P.kast(KU, 2.6, 1, -2.1, 2.9, 1.15, -1.9); for (let i = 0; i < 8; i++) P.toru(0xe8c25a, 3.1 + (i % 4) * .1, 1, -2.1 + (i >> 2) * .15, .014, .014, .3, 4); tk(2.4, -2.3, 3.6, -1.7, 1.2);
        P.lopp();
        for (const s of [-1, 1]) { K.asi('kirikupink', s * 3.7, -9.5, -s * PI / 2, { w: 2.2, col: 0x8a6238 }); K.iste(s * 3.7, -9.5, -s * PI / 2, { h: .45 }); }
        K.valgus(0, 4, -18, 0xffdca0, 10, 18); K.valgus(0, 3.5, -6, 0xfff0d4, 7, 12); K.valgus(0, 2, -22, 0xffc878, 4, 8);
        const t = K.inimene({ x: 3.4, z: -3.3, a: -2.2, nimi: 'kirikutädi Niina', pose: 'seisab', look: { top: 0x34304a, hair: 0x6a3a4a, age: 70, female: 1 }, jutt: ['küünal on laua peal', 'vaikselt, palun', 'talvel tuleb järvelt tuul sisse', 'müts võta maha', 'kuppel sai uue värvi'] });
        const leek = new T.Mesh(new T.ConeGeometry(.04, .13, 5), new T.MeshBasicMaterial({ color: 0xffd060 })); leek.position.set(2.6, 1.42, -20.95); leek.visible = !!o.kuunal; K.g.add(leek); K.lahti(leek); K.tick((dt, t) => { if (leek.visible) leek.scale.y = 1 + Math.sin(t * 5) * .12; });
        K.tegu({ id: 'kuunal', x: 2.6, z: -20.3, r: 1.3, label: 'Süüta küünal', fn: () => { const g = G(); leek.visible = true; o.kuunal = 1; g.say(g.P, K.pick(['opeli tervise eest', 'sõprade eest', 'et homne oleks kergem']), 2.4); if (!o.k2) { o.k2 = 1; g.add(50, 'süütasid küünla'); } } });
        K.tegu({ id: 'ikoon', x: -2.2, z: -21.8, r: 1.6, label: 'Vaata ikoone', fn: () => { const g = G(); g.say(g.P, K.pick(['kõik vaatavad vastu', 'kuld läigib', 'keegi on ammu maalinud']), 2.4); if (!o.ikoon) { o.ikoon = 1; g.add(40, 'uurisid ikooniseina'); } } });
        K.tegu({ id: 'karp', x: 2.8, z: -2.9, r: 1.3, label: 'Pane euro karpi', fn: () => { const g = G(); if (!g.maksa(1)) return g.say(g.P, 'taskus tuul', 2); g.say(t, 'aitäh, poiss', 2.2); if (!o.euro) { o.euro = 1; g.add(60, 'toetasid kirikut'); } } });
      } }
    }, tapp: []
  });
}
