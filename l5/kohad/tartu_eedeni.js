// Eedi keskus, Kalda tee 1c: the big shopping centre by Annelinn in its golden skin of palms and exotic leaves, the glass entrance on the north-west side; inside the garden hall with a palm, a fountain and shops, and the little cinema. Frame: the entrance front, +z out.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    const sein = (m, [ax, az], [bx, bz], y0, y1, w = 4, h = 4) => { const L = Math.hypot(bx - ax, bz - az) / w; nel(m, [ax, y0, az], [bx, y0, bz], [bx, y1, bz], [ax, y1, az], [[0, y0 / h], [L, y0 / h], [L, y1 / h], [0, y1 / h]]); };
    return {
      kolm, nel, sein,
      kast(m, x0, y0, z0, x1, y1, z1) { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      toru(m, x, y, z, r0, r1, h, n = 8, a0 = 0) { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } },
      lagi(m, pts, y) { for (const t of T.ShapeUtils.triangulateShape(pts.map(p => new T.Vector2(p[0], p[1])), [])) { const [a, b, c] = t.map(i => [pts[i][0], y, pts[i][1]]), up = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]); up > 0 ? kolm(m, a, b, c) : kolm(m, a, c, b); } },
      pilt(m, u, x, y, z, a, w, h) { const c = Math.cos(a) * w / 2, s = Math.sin(a) * w / 2; nel(m, [x - c, y, z + s], [x + c, y, z - s], [x + c, y + h, z - s], [x - c, y + h, z + s], u); },
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } B.clear(); }
    };
  };
  const servad = (pts, fn) => pts.forEach((a, i) => { const b = pts[(i + 1) % pts.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L > .05) fn(a, b, L, Math.atan2(a[1] - b[1], b[0] - a[0]), i); });
  const tokked = (K, pts, h, y = -2) => servad(pts, (a, b, L, q) => K.kastR((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, q, L / 2, .2, y, h, null, true));
  const ruum = (K, P, x0, z0, x1, z1, h, ms, mp, ml, w = 4) => {
    K.pind(x0, z0, x1, z1, 0); P.nel(mp, [x0, 0, z1], [x1, 0, z1], [x1, 0, z0], [x0, 0, z0], [[0, 0], [(x1 - x0) / w, 0], [(x1 - x0) / w, (z1 - z0) / w], [0, (z1 - z0) / w]]); P.nel(ml, [x0, h, z0], [x1, h, z0], [x1, h, z1], [x0, h, z1]);
    for (const [a, b] of [[[x0, z0], [x1, z0]], [[x1, z0], [x1, z1]], [[x1, z1], [x0, z1]], [[x0, z1], [x0, z0]]]) P.sein(ms, a, b, 0, h, w, w);
    K.takista(x0 - .4, 0, z0 - .4, x0, h, z1 + .4); K.takista(x1, 0, z0 - .4, x1 + .4, h, z1 + .4); K.takista(x0, 0, z0 - .4, x1, h, z0); K.takista(x0, 0, z1, x1, h, z1 + .4);
  };
  const pingp = (K, P, x, z, w, col, jalg) => { P.kast(col, x - w / 2, .4, z - .18, x + w / 2, .46, z + .18); for (const i of [-1, 1]) P.kast(jalg, x + i * (w / 2 - .15) - .05, 0, z - .14, x + i * (w / 2 - .15) + .05, .4, z + .14); };
  const ost = (K, muuja, id, n, hind, col, w, h, o = {}) => {
    const G = K.G; if (G.S.hand) return G.say(G.P, 'käed on täis', 2), 0; if (hind && !G.maksa?.(hind)) return G.say(muuja || G.P, 'raha on otsas', 2.2), 0;
    if (id != 'beer' && G.item) { G.item[id] ||= { n, joob: o.joob || 0, sook: o.sook, make: () => { const g = new T.Group(); g.add(new T.Mesh(new T.CylinderGeometry(w, w * .8, h, 8), K.mat(col))); return g; } }; } o.sook ? G.drink?.(id) : G.take?.(id); return 1;
  };
  const hiljem = (K, s, f) => K.G?.hiljem?.(s, f);
  const L = [[-25.6, -.1], [-88.7, -41.6], [-88.1, -48.1], [-87, -53.1], [-93.1, -53.3], [-98.7, -52.6], [-121.9, -98.9], [-66.9, -126.4], [21.4, -125.1], [25.5, -66.3], [25.6, 0]].reverse();
  let KU, AT;
  const lehed = (g, x, y, s, a) => { g.save(); g.translate(x, y); g.rotate(a); g.beginPath(); g.ellipse(0, -s, s * .28, s, 0, 0, 7); g.fill(); g.restore(); };
  const palm = (g, x, y, s) => { g.fillRect(x - s * .07, y, s * .14, s * 1.6); for (const a of [-2.2, -1.5, -.8, 0, .8, 1.5, 2.2]) lehed(g, x, y, s * .6, a); };
  const pildid = K => {
    if (KU) return; let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    KU = K.tex(512, 512, g => { g.fillStyle = '#b8903c'; g.fillRect(0, 0, 512, 512); for (let x = 0; x < 512; x += 16) { g.fillStyle = 'rgba(255,230,150,.28)'; g.fillRect(x, 0, 6, 512); g.fillStyle = 'rgba(60,40,10,.3)'; g.fillRect(x + 13, 0, 3, 512); } g.fillStyle = 'rgba(70,48,12,.6)'; palm(g, 100, 170, 100); palm(g, 370, 290, 120); for (let i = 0; i < 70; i++) lehed(g, r() * 512, 330 + r() * 170, 18 + r() * 40, r() * 2.4 - 1.2); g.fillStyle = 'rgba(255,236,170,.8)'; for (let x = 8; x < 512; x += 16) for (let y = 8; y < 512; y += 16) if (r() < .14) g.fillRect(x, y, 3, 3); });
    KU.map.wrapS = KU.map.wrapT = T.RepeatWrapping; KU.emissive = new T.Color(0xffffff); KU.emissiveMap = KU.map; KU.emissiveIntensity = .12;
    AT = K.tex(512, 256, g => {
      const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, t = (x, y, w, q, z, c) => { g.fillStyle = c; g.font = `bold ${z}px Arial,sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, x, y, w); };
      F('#1e3a22', 0, 0, 512, 96); t(256, 50, 480, 'EEDI KESKUS', 70, '#f4d060');
      F('#30343a', 0, 96, 128, 160); F('#8cb4c4', 4, 100, 120, 156); F('#c4dce4', 4, 100, 40, 80); for (const x of [4, 62, 119]) F('#e8ecf0', x, 100, 5, 156); F('#e8ecf0', 4, 100, 120, 4); F('#d8b050', 52, 180, 5, 30); F('#d8b050', 72, 180, 5, 30);
      for (const [i, n, c] of [[0, 'TOIT', '#c8202c'], [1, 'RÕIVAD', '#2a5aa0'], [2, 'JÄÄTIS', '#d8508a'], [3, 'KINO', '#40307a']]) { F(c, 128, 96 + i * 40, 192, 40); t(224, 117 + i * 40, 180, n, 28, '#fff'); }
      F('#0c0c14', 320, 96, 192, 112); g.fillStyle = '#f4a040'; g.beginPath(); g.arc(370, 140, 22, 0, 7); g.fill(); F('#205030', 320, 170, 192, 38); t(440, 130, 130, 'KARU JA', 22, '#fff'); t(440, 156, 130, 'KAOTATUD OPEL', 20, '#f4d060');
    });
    AT.emissive = new T.Color(0xffffff); AT.emissiveMap = AT.map; AT.emissiveIntensity = .25;
  };
  const U = (x, y, w, h) => [[(x + 1) / 512, 1 - (y + h - 1) / 256], [(x + w - 1) / 512, 1 - (y + h - 1) / 256], [(x + w - 1) / 512, 1 - (y + 1) / 256], [(x + 1) / 512, 1 - (y + 1) / 256]];
  const C = { nimi: U(0, 0, 512, 96), klaas: U(0, 96, 128, 160), aken: U(0, 96, 128, 80), toit: U(128, 96, 192, 40), roiv: U(128, 136, 192, 40), jaa: U(128, 176, 192, 40), kino: U(128, 216, 192, 40), ekraan: U(320, 96, 192, 112) };
  const palmipuu = (P, x, y, z, h) => { P.toru(0x8a6a40, x, y, z, .28, .14, h, 8); for (let i = 0; i < 9; i++) { const a = i / 9 * PI * 2, s = Math.sin(a), c = Math.cos(a), l = 1.6 + (i % 3) * .3, m = [x + s * l * .6, y + h + .45, z + c * l * .6], e = [x + s * l * 1.5, y + h - .5, z + c * l * 1.5], q = [x, y + h, z], v = [c * .35, 0, -s * .35], col = i % 2 ? 0x3f8a3c : 0x2f7034; for (const [p0, p1, p2] of [[q, [m[0] + v[0], m[1], m[2] + v[2]], [m[0] - v[0], m[1], m[2] - v[2]]], [[m[0] + v[0], m[1], m[2] + v[2]], e, [m[0] - v[0], m[1], m[2] - v[2]]]]) { P.kolm(col, p0, p1, p2); P.kolm(col, p0, p2, p1); } } };

  Koht({
    id: 'tartu_eedeni', nimi: 'Eedi keskus', x: 118808.5, z: 114363.7, a: -2.55, r: 150, kaugus: 500, etak: [734874], takso: [118822, 114327, -.4],
    kauge(K) { pildid(K); const P = Pliiats(K); for (let i = 0; i < L.length; i++) P.sein(0xb8903c, L[i], L[(i + 1) % L.length], -1, 16, 1, 1); P.lagi(0x6a6c70, L, 16); P.lopp(); },
    valis(K) {
      pildid(K); const P = Pliiats(K), G = () => K.G;
      servad(L, (a, b, n) => {
        const nx = (a[1] - b[1]) / n, nz = (b[0] - a[0]) / n, turn = Math.atan2(nx, nz);
        P.sein(0x3a3c40, a, b, -3, .5, 1, 1); P.sein(0x56605c, a, b, .5, 4.2, 1, 1); P.sein(KU, a, b, 4.2, 15.6, 11.4, 11.4); P.sein(0x4a4c50, a, b, 15.6, 16.2, 1, 1);
        for (let i = 0, m = Math.floor(n / 4.5); i < m; i++) { const f = (i + .5) / m, x = a[0] + (b[0] - a[0]) * f, z = a[1] + (b[1] - a[1]) * f; if (!(Math.abs(x) < 9 && Math.abs(z) < 1)) P.pilt(AT, C.aken, x + nx * .08, .9, z + nz * .08, turn, n / m * .7, 2.6); }
      });
      P.lagi(0x6a6c70, L, 16); tokked(K, L, 16);
      for (const [x, z] of [[-60, -90], [-30, -60], [0, -90], [-20, -100]]) P.kast(0x9a9ea4, x - 4, 16, z - 3, x + 4, 17.6, z + 3);
      for (let x = -6; x < 6; x += 2) P.pilt(AT, C.klaas, x + 1, 0, .12, 0, 2, 3.4);
      P.kast(0xd8b050, -7, 3.5, 0, 7, 3.9, 3); for (const x of [-6.8, 6.8]) { P.toru(0xc8ccd0, x, 0, 2.7, .1, .1, 3.5, 8); K.ring(x, 2.7, .12, -1, 3.5); }
      P.pilt(AT, C.nimi, 0, 5, .2, 0, 12, 2.25);
      P.pilt(AT, C.nimi, 25.75, 11, -30, H2, 18, 3.4);
      for (const x of [-10, 10]) { P.toru(0x8a5a3a, x, 0, 2.4, .7, .8, .7, 10); palmipuu(P, x, .7, 2.4, 3.4); K.ring(x, 2.4, .85, -1, 4); }
      P.lopp();
      K.uks(0, .2, 0, { to: 'aed', label: 'Mine keskusesse', w: 4 });
      for (const x of [-15, 15]) { pingp(K, P, x, 3, 2, 0x8a5a30, 0x2a2c30); K.iste(x, 3, 0, { h: .46 }); }
      P.lopp();
      const m = K.inimene({ x: 4.5, z: 4.5, a: -.4, nimi: 'parkiv mees', look: { top: 0x4a5a6a, hair: 0x6a5a4a, age: 45 }, jutt: ['ma ei leia oma autot', 'see oli kolmandal korrusel vist', 'naine on sees kolm tundi'] });
      K.tegu({ id: 'sein', x: -8, z: 1.4, r: 1.6, label: 'Imetle kuldseina', fn: () => { const g = G(); g.say(g.P, K.pick(['päris kuld v', 'palmid Tartus, lõpuks', 'augud on sees, meelega']), 2.4); if (!K.o.sein) { K.o.sein = 1; g.add(30, 'nägid Eedi aeda'); g.say(m, 'see on plekk', 2.4); } } });
    },
    sees: {
      aed: { h: 8, valgus: { taevas: 0xfff8ec, maa: 0x80786a, jou: 1.9 }, tee(K) {
        pildid(K); const P = Pliiats(K), o = K.o, G = () => K.G;
        ruum(K, P, -18, -34, 18, -.4, 8, 0xe4ddd0, 0xc8c0b0, 0xd8d8dc);
        for (let x = -18; x < 18; x += 2) for (let z = -34, i = x / 2 & 1; z < -1; z += 2, i ^= 1) if (i) P.kast(0xb4aa98, x, .001, z, x + 2, .006, Math.min(-.4, z + 2));
        for (const x of [-8, 0, 8]) P.kast(K.mat(0xd8f0ff, { emissive: 0x90b8d0 }), x - 2, 7.95, -28, x + 2, 7.98, -6);
        for (const x of [-1, 1]) P.pilt(AT, C.klaas, x, 0, -.42, PI, 2, 3.4); K.uks(0, -.8, PI, { to: null, label: 'Mine õue', w: 4 });
        P.toru(0x8a8478, 0, 0, -16, 3, 3.1, .5, 16); P.toru(0x5a9ab8, 0, .5, -16, 2.7, 2.7, .02, 16); K.ring(0, -16, 3.1, 0, 1.4);
        palmipuu(P, 0, .5, -16, 5); for (const [x, z] of [[-1.6, -15], [1.7, -17], [1.3, -14.4]]) { P.toru(0x8a8478, x, .5, z, .1, .08, .5, 6); P.toru(0xbcdcec, x, 1, z, .07, .01, .7, 6); }
        for (const [x, z] of [[-14, -5], [14, -5], [-14, -30], [14, -30]]) { P.toru(0x8a5a3a, x, 0, z, .7, .8, .7, 10); palmipuu(P, x, .7, z, 2.8); K.ring(x, z, .85, 0, 4); }
        for (const z of [-4.6, 4.6]) { pingp(K, P, 0, -16 + z, 2.4, 0x8a5a30, 0x2a2c30); K.iste(0, -16 + z, z > 0 ? 0 : PI, { h: .46 }); }
        for (const [s, z, u, col] of [[-1, -10, C.toit, 0xc8202c], [-1, -22, C.roiv, 0x2a5aa0], [1, -10, C.jaa, 0xd8508a]]) { P.pilt(AT, u, s * 17.95, 3.3, z, -s * H2, 7, 1.5); P.kast(col, Math.min(s * 17.99, s * 17.8), 3.05, z - 4, Math.max(s * 17.99, s * 17.8), 3.25, z + 4); }
        K.asi('puuviljalett', -16, -8, H2); K.asi('riiul_pood', -17.4, -12, H2, { w: 3 }); K.asi('kassa', -14.2, -10, H2);
        for (const z of [-24, -20]) { K.asi('riidestange', -16.4, z, H2); } K.asi('mannekeen', -14.4, -22.6, H2); K.asi('mannekeen', -14.4, -21.4, H2);
        P.kast(0xf4e8ee, 14.6, 0, -12.4, 15.4, 1.05, -7.6); K.takista(14.6, 0, -12.4, 15.4, 1.1, -7.6); for (const [z, c] of [[-11.4, 0xf8c8d8], [-10.4, 0x7a4a2a], [-9.4, 0xf4e8a0], [-8.4, 0xa8e0b8]]) P.toru(c, 15, 1.05, z, .22, .12, .28, 8);
        P.pilt(AT, C.kino, 0, 4.1, -33.95, 0, 6, 1.25); for (const x of [-1, 1]) P.pilt(AT, C.klaas, x, 0, -33.96, 0, 2, 3.4); K.uks(0, -33.5, 0, { to: 'kino', label: 'Mine kinno', w: 4 });
        P.lopp(); K.valgus(0, 7, -9, 0xfff0d0, 12, 22); K.valgus(0, 7, -26, 0xfff0d0, 12, 22);
        const myyja = K.inimene({ x: 16.4, z: -10, a: -H2, pose: 'tootab', nimi: 'jäätisemüüja Mirell', look: { top: 0xd8508a, hair: 0xe0c080, female: 1, age: 19 }, jutt: ['pistaatsia on otsas', 'jää ei sula, siin on jahe', 'kaks palli on üks liiga vähe'] });
        const pood = K.inimene({ x: -15.6, z: -10, a: H2, pose: 'tootab', nimi: 'kassapidaja Ulvi', look: { top: 0xc8202c, hair: 0x6a3a2a, female: 1, age: 48 }, jutt: ['kliendikaart on v', 'banaanid on soodukaga', 'kott maksab eraldi'] });
        K.inimene({ x: 6, z: -19, a: -1.9, nimi: 'eksinud isa', look: { top: 0x3a5a4a, hair: 0x4a3a2a, age: 41 }, jutt: ['kus see väljapääs oli', 'ma tulin ainult patareide järele', 'palmi juures kohtume, öeldi'] });
        K.tegu({ id: 'jaatis', x: 13.6, z: -10, r: 1.5, label: 'Osta jäätis 2 €', fn: () => { const g = G(); if (ost(K, myyja, 'jaatis', 'jäätis', 2, 0xf8c8d8, .06, .14, { sook: 1 })) { g.say(myyja, 'ära maha kuku', 2.2); if (!o.jaatis) { o.jaatis = 1; g.add(30, 'sõid jäätist palmi all'); } } } });
        K.tegu({ id: 'olu', x: -13, z: -10, r: 1.5, label: 'Osta õlu 2 €', fn: () => { const g = G(); if (g.who == 'habe') return g.say(pood, 'viin on teises riiulis', 2.4); if (ost(K, pood, 'beer', 0, 2)) g.say(pood, 'dokumenti ei küsi, näen niigi', 2.6); } });
        K.tegu({ id: 'viin', x: -13.6, z: -12.6, r: 1.3, label: 'Osta viin 6 €', on: () => G()?.who == 'habe', fn: () => { if (ost(K, pood, 'vodka', 0, 6, 0xe8f0f4, .03, .08)) G().say(pood, 'topsi kaasa v', 2.2); } });
        K.tegu({ id: 'mynt', x: 0, z: -12, r: 1.6, label: 'Viska münt', fn: () => { const g = G(); if (!g.maksa?.(1)) return g.say(g.P, 'münti pole', 2); g.fx?.('gulp'); g.say(g.P, K.pick(['soovisin tasuta parkimist', 'plärts', 'palm, anna õnne']), 2.4); if (!o.mynt) { o.mynt = 1; g.add(20, 'toitsid purskkaevu'); } } });
        K.tegu({ id: 'proovi', x: -14, z: -19.6, r: 1.4, label: 'Proovi jopet', fn: () => { const g = G(); g.say(g.P, K.pick(['nagu filmitäht', 'käised on põlvini', 'hind ehmatas maha']), 2.4); } });
      } },
      kino: { h: 6, valgus: { taevas: 0x9090b8, maa: 0x302830, jou: 1.3 }, tee(K) {
        pildid(K); const P = Pliiats(K), o = K.o, G = () => K.G;
        ruum(K, P, -9, -52, 9, -36, 6, 0x2a1830, 0x2c2026, 0x141018);
        for (const x of [-1, 1]) P.pilt(AT, C.klaas, x - 6, 0, -36.02, PI, 1, 2.8); K.uks(-6, -36.4, PI, { to: 'aed', label: 'Mine välja saalist', w: 2 });
        P.kast(0x08080a, -7, 1, -52, 7, 5.6, -51.9); P.pilt(AT, C.ekraan, 0, 1.2, -51.85, 0, 12.6, 4.2);
        for (const z of [-40.5, -42.5, -44.5]) for (let x = -6; x <= 6; x += 1.5) { if (Math.abs(x) < .5) continue; P.kast(0x8a2030, x - .34, .36, z - .24, x + .34, .46, z + .22); P.kast(0x701828, x - .34, .46, z + .16, x + .34, 1, z + .28); P.kast(0x202024, x - .06, 0, z - .05, x + .06, .36, z + .05); K.iste(x, z, PI, { h: .46 }); }
        P.lopp(); K.valgus(0, 4, -49, 0xa0c0ff, 10, 14); K.valgus(-6, 4, -38, 0xff9060, 5, 9);
        const v = K.inimene({ x: 3, z: -42.5, a: PI, pose: 'istub', nimi: 'vaataja', look: { top: 0x20303a, hair: 0x1a1210, age: 22 }, jutt: ['psst, film käib', 'karu on peategelane', 'Opel sureb lõpus. või ei sure'] });
        K.tegu({ id: 'film', x: 0, z: -46.5, r: 2.4, label: 'Vaata filmi', fn: () => { const g = G(); ['karu leidis võtmed', 'Opel ei käivitu', 'karu lükkab käima', 'LÕPP'].forEach((t, i) => hiljem(K, i * 2.4, () => g.toast?.(t))); if (!o.film) { o.film = 1; hiljem(K, 9.8, () => g.add(90, 'vaatasid kinos filmi')); } } });
        K.tegu({ id: 'popp', x: 6, z: -38, r: 1.6, label: 'Näpi popkorni', fn: () => { const g = G(); if (ost(K, v, 'popkorn', 'peotäis popkorni', 0, 0xf4e8b0, .07, .12, { sook: 1 })) g.say(v, 'HEI, see on minu', 2.2); } });
      } }
    }, tapp: []
  });
}
