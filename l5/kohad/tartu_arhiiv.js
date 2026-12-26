// The National Archives house Noora in Tartu: six floors wrapped in a printed white fabric with a labyrinth pattern, striped by dark window bands, a glass entrance to the north-west; inside the foyer and the reading room. Frame: the middle of the house, +z to the entrance side.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X0 = 115523, Z0 = 115361, A0 = -2.555, H = 25;
  const NURK = [[115555.8, 115366.3], [115512.3, 115395], [115504.5, 115383.5], [115510, 115379.8], [115508.3, 115377], [115502.5, 115380.8], [115490.5, 115362.5], [115544, 115327], [115556.3, 115345.5], [115547.3, 115351.3], [115549, 115354], [115558, 115348]];
  const kohal = ([x, z]) => { const dx = x - X0, dz = z - Z0, c = Math.cos(A0), s = Math.sin(A0); return [dx * c - dz * s, dx * s + dz * c]; };
  let MS, MK;
  const pildid = K => {
    if (MS) return; let s = 9; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    MS = K.tex(512, 256, g => { g.fillStyle = '#e9e7e0'; g.fillRect(0, 0, 512, 256); g.strokeStyle = '#8e8c86'; g.lineWidth = 3; for (let y = 16; y < 240; y += 16) for (let x = 8; x < 512; x += 16) { const q = r(); g.beginPath(); if (q < .36) { g.moveTo(x - 8, y); g.lineTo(x + 8, y); } else if (q < .66) { g.moveTo(x, y - 8); g.lineTo(x, y + 8); } else if (q < .82) { g.moveTo(x - 8, y); g.lineTo(x, y); g.lineTo(x, y + 8); } else { g.moveTo(x + 8, y); g.lineTo(x, y); g.lineTo(x, y - 8); } g.stroke(); } g.fillStyle = '#c9c6bd'; g.fillRect(0, 0, 512, 8); g.fillRect(0, 248, 512, 8); });
    MK = K.tex(256, 128, g => { g.fillStyle = '#26333e'; g.fillRect(0, 0, 256, 128); for (let i = 0; i < 8; i++) { g.fillStyle = ['#4a6274', '#3a5062', '#587286'][i % 3]; g.fillRect(i * 32 + 2, 4, 28, 120); } });
    for (const m of [MS, MK]) m.map.wrapS = m.map.wrapT = T.RepeatWrapping;
  };
  const riba = (K, a, b, y0, y1, m, per, off = 0) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = (b[1] - a[1]) / L, nz = -(b[0] - a[0]) / L, g = new T.PlaneGeometry(L, y1 - y0), u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setX(i, u.getX(i) * L / per); const q = K.mesh(g, m, (a[0] + b[0]) / 2 + nx * off, (y0 + y1) / 2, (a[1] + b[1]) / 2 + nz * off); q.rotation.y = Math.atan2(nx, nz); };
  const kest = (K, taie) => {
    const P = NURK.map(kohal); let S = 0; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length]; S += a[0] * b[1] - b[0] * a[1]; } if (S < 0) P.reverse();
    for (let i = 0; i < P.length; i++) {
      const a = P[i], b = P[(i + 1) % P.length];
      riba(K, a, b, -1.5, 4, MK, 12);
      for (let f = 0; f < 5; f++) { const y = 4 + f * 4.2; riba(K, a, b, y, y + 3.2, MS, 13 + f, .25); if (f < 4) riba(K, a, b, y + 3.2, y + 4.2, MK, 12); }
      if (taie) { const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 1.2); for (let k = 0; k < n; k++) { const q = t => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], [x, z] = q((k + .5) / n); K.takista(x - .55, -2, z - .55, x + .55, 6, z + .55); } }
    }
    const sh = new T.Shape(P.map(([x, z]) => new T.Vector2(x, -z))); K.mesh(new T.ShapeGeometry(sh).rotateX(-H2), K.mat(0x55585c), 0, H - .2, 0);
    return P;
  };
  Koht({
    id: 'tartu_arhiiv', nimi: 'Rahvusarhiiv', x: X0, z: Z0, a: A0, r: 45, kaugus: 400, etak: [6850866], takso: [115496, 115336, -1], tapp: [],
    valis(K) {
      const G = () => K.G, o = K.o, c = col => K.mat(col), B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(col), s);
      pildid(K); const P = kest(K, 1);
      const [a, b] = [kohal(NURK[6]), kohal(NURK[7])], ez = x => a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]), Z = ez(0) + .1, m = Math.max(Z, ez(-4), ez(4)) + .25;
      for (const x of [-1.7, 1.7]) B(x - .12, 0, m - .2, x + .12, 3.2, m, 0x2a2c30); B(-1.82, 3.2, m - .25, 1.82, 3.5, m + 1.2, 0xe9e7e0); B(-1.6, 0, m - .12, 1.6, 3.2, m - .05, 0x8ab4c8); for (const x of [-.8, 0, .8]) B(x - .03, 0, m - .06, x + .03, 3.2, m - .02, 0x2a2c30);
      B(-1.8, -.6, m - .3, 1.8, .03, m + 1.4, 0x9a9a96); K.pind(-1.8, m - .3, 1.8, m + 1.4, .03);
      K.uks(0, m, 0, { to: 'fuajee', label: 'Mine arhiivi', w: 1.8 });
      const s = K.silt('RAHVUSARHIIV', 5.4, .7, { bg: '#e9e7e0', fg: '#22262e' }); s.position.set(0, 3.95, m + .1); K.g.add(s);
      for (let i = 0; i < 4; i++) { const x = 5 + i * 1.3, z = ez(x) + 2.6; B(x - .03, 0, z - .35, x + .03, .8, z - .29, 0x8a8e94); B(x - .03, 0, z + .29, x + .03, .8, z + .35, 0x8a8e94); B(x - .03, .74, z - .35, x + .03, .8, z + .35, 0x8a8e94); K.takista(x - .08, 0, z - .35, x + .08, .9, z + .35); }
      for (const x of [-6, -9]) { const z = ez(x) + 2.8; B(x - 1, .4, z - .25, x + 1, .5, z + .25, 0xb08a5c); B(x - .85, 0, z - .2, x - .65, .4, z + .2, 0x55585c); B(x + .65, 0, z - .2, x + .85, .4, z + .2, 0x55585c); K.takista(x - 1, 0, z - .25, x + 1, .5, z + .25); K.iste(x, z, 0, { h: .5 }); }
      K.tegu({ id: 'muster', x: 3.2, z: m + 1.2, r: 1.5, label: 'Uuri mustrit', fn() { const g = G(); g.say(g.P, K.pick(['see on labürint v', 'terve maja kangas', 'eksisin juba silmadega ära', 'kes selle triikis']), 2.6); if (!o.muster) { o.muster = 1; g.add(10, 'uurisid arhiivi mustrit'); } } });
    },
    kauge(K) { pildid(K); kest(K, 0); },
    sees: {
      fuajee: { h: 3.6, tee(K) {
        const G = () => K.G, o = K.o, c = col => K.mat(col), B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(col), s);
        const x0 = -6, x1 = 6, z0 = 8, z1 = 16.4;
        K.pind(x0, z0, x1, z1, 0); B(x0, -.2, z0, x1, 0, z1, 0xc8c4bc);
        for (const [a, b, d, e] of [[x0 - .15, z0, x0, z1], [x1, z0, x1 + .15, z1], [x0, z0 - .15, x1, z0], [x0, z1, x1, z1 + .15]]) B(a, 0, b, d, 3.6, e, 0xeae8e2, true);
        B(x0, 3.6, z0, x1, 3.7, z1, 0xdcd9d0);
        for (let x = -5.4; x < 6; x += 1.2) B(x, 3.55, z0, x + .12, 3.6, z1, 0xb08a5c);
        K.uks(0, z1 - .08, PI, { to: null, label: 'Mine õue', w: 1.8 }); B(-.9, 0, z1 - .05, .9, 2.4, z1, 0x8ab4c8); B(-.02, 0, z1 - .07, .02, 2.4, z1 - .05, 0x2a2c30);
        K.uks(x0 + .08, 11, H2, { to: 'lugemissaal', label: 'Mine lugemissaali', w: 1.2 }); B(x0, 0, 10.4, x0 + .05, 2.3, 11.6, 0x8a6a48); B(x0 + .05, 1, 11.35, x0 + .1, 1.1, 11.5, 0xc8c8c8);
        { const s = K.silt('LUGEMISSAAL', 1.6, .35, { bg: '#22262e', fg: '#e9e7e0' }); s.position.set(x0 + .03, 2.65, 11); s.rotation.y = H2; K.g.add(s); }
        B(1.6, 0, 9.4, 4.8, 1.05, 10.1, 0x8a6a48, true); B(1.55, 1.05, 9.35, 4.85, 1.12, 10.15, 0x3a3d42); B(2.6, 1.12, 9.6, 3.2, 1.55, 9.65, 0x22262e);
        const tiia = K.inimene({ x: 3.6, z: 8.7, a: 0, pose: 'tootab', nimi: 'arhivaar Tiiu', look: { age: 49, woman: true, hair: 0x6a4a30, top: 0x3a6a6a, skin: 0xecc4a4 }, jutt: ['jope lähe kappi', 'saalis ainult pliiats', 'kõik on alles, küsimus on kus', 'riiuleid on kilomeetrite kaupa'] });
        K.tegu({ id: 'kaart', x: 2.6, z: 10.8, r: 1.3, on: () => !o.kaart, label: 'Tee lugejakaart', fn() { o.kaart = 1; const g = G(); g.say(tiia, 'pilt on kole, sobib', 2.6); g.add(20, 'said arhiivi lugejaks'); } });
        for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) { const z = 12.6 + i * .5, y = .1 + j * .65; B(x1 - .55, y, z, x1 - .05, y + .6, z + .46, 0x9aa4ac); B(x1 - .58, y + .28, z + .34, x1 - .55, y + .36, z + .4, 0x2a2c30); } K.takista(x1 - .6, 0, 12.6, x1, 2.1, 15.1);
        K.tegu({ id: 'kapp', x: x1 - 1.1, z: 13.8, r: 1.2, label: 'Pane jope kappi', fn() { G().say(G().P, K.pick(['võti jäi taskusse', 'kapp number seitse', 'keegi unustas siia saiakese']), 2.4); } });
        B(-5.9, 0, 14.6, -5.3, 1.7, 15.4, 0x7a2a2a, true); B(-5.3, .9, 14.8, -5.27, 1.4, 15.2, 0x22262e);
        K.tegu({ id: 'kohv', x: -4.7, z: 15, r: 1.1, label: 'Osta kohv 2 €', fn() { const g = G(); if (!g.maksa(2)) return g.say(g.P, 'raha jäi jopesse', 2); g.fx('gulp'); g.say(g.P, K.pick(['maitseb nagu 1987', 'kuum ja lahja', 'nüüd jaksan lugeda']), 2.4); } });
        for (const x of [-3.4, -2.2]) { B(x - .3, .4, 12.6, x + .3, .48, 13.2, 0xb0503a); B(x - .3, .48, 12.52, x + .3, .95, 12.62, 0xb0503a); B(x - .25, 0, 12.65, x + .25, .4, 13.1, 0x55585c); K.takista(x - .3, 0, 12.52, x + .3, .48, 13.2); K.iste(x, 12.92, 0, { h: .48 }); }
        K.valgus(0, 3.2, 12, 0xfff4e0, 9, 12);
      } },
      lugemissaal: { h: 3.4, tee(K) {
        const G = () => K.G, o = K.o, c = col => K.mat(col), B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(col), s);
        const x0 = -17, x1 = -6, z0 = 6, z1 = 14;
        K.pind(x0, z0, x1, z1, 0); B(x0, -.2, z0, x1, 0, z1, 0x9a7a56);
        for (const [a, b, d, e] of [[x0 - .15, z0, x0, z1], [x1, z0, x1 + .15, z1], [x0, z0 - .15, x1, z0], [x0, z1, x1, z1 + .15]]) B(a, 0, b, d, 3.4, e, 0xe4e0d4, true);
        B(x0, 3.4, z0, x1, 3.5, z1, 0xdcd9d0);
        K.uks(x1 - .08, 11, -H2, { to: 'fuajee', label: 'Mine fuajeesse', w: 1.2 }); B(x1 - .05, 0, 10.4, x1, 2.3, 11.6, 0x8a6a48);
        for (let x = -16; x < -7; x += 1.5) B(x, 1, z1 - .03, x + 1.1, 2.8, z1, 0x8ab4c8);
        for (const x of [-15, -11.5, -8.6]) { B(x - 1, .72, 9.6, x + 1, .78, 10.6, 0xb08a5c); for (const s of [-.9, .9]) B(x + s - .04, 0, 9.7, x + s + .04, .72, 10.5, 0x3a3d42); K.takista(x - 1, 0, 9.6, x + 1, .8, 10.6); B(x + .6, .78, 10, x + .65, 1.15, 10.05, 0x3a3d42); K.mesh(new T.ConeGeometry(.18, .16, 8, 1, true), K.mat(0x3a7a4a, { side: T.DoubleSide }), x + .62, 1.18, 10.02); B(x - .45, .78, 9.8, x + .15, .8, 10.25, 0xf0e8d0); B(x - .25, .42, 11.05, x + .25, .47, 11.55, 0x55585c); B(x - .25, .47, 11.52, x + .25, .95, 11.58, 0x55585c); B(x - .05, 0, 11.25, x + .05, .42, 11.35, 0x3a3d42); K.iste(x, 11.3, PI, { h: .47 }); }
        for (let x = x0 + .3; x < -8; x += 2.2) { B(x, 0, z0, x + 1.9, 2.5, z0 + .5, 0x6a5238, true); for (let y = .25; y < 2.4; y += .55) for (let u = .08; u < 1.8; u += .16) B(x + u, y, z0 + .5, x + u + .13, y + .36 + (u * 7 % 1) * .08, z0 + .54, [0x8a3a30, 0x3a5a7a, 0x7a6a40, 0x4a6a48][(u * 13 + y * 7 | 0) % 4]); }
        const LEHED = ['1887: naabri kits sõi ära kaebuse', '1903: köster nõuab vihmavarju tagasi', '1794: kõrtsis löödi pink pooleks', '1921: taotlus, lubada siga rõdul', '1868: mõõdeti põld, saadi kaks vastust', '1934: protokoll kadunud ühe kaloši kohta'];
        K.tegu({ id: 'toimik', x: -15, z: 8.9, r: 1.2, label: 'Telli vana toimik', fn() { const g = G(), n = o.toimik = (o.toimik || 0) + 1; g.say(g.P, LEHED[(n - 1) % LEHED.length], 3.4); if (n == 3) g.add(40, 'lugesid kolm toimikut'); } });
        K.tegu({ id: 'sugu', x: -11.5, z: 8.9, r: 1.2, label: 'Otsi oma suguvõsa', fn() { G().say(G().P, K.pick(['esiisa oli ka võlgu', 'leidsin sepa ja kaks vargapoissi', 'kõik olid Jürid', 'veri näitab: olen talupoeg']), 3); } });
        const onu = K.inimene({ x: -8.6, z: 11.3, a: PI, pose: 'istub', nimi: 'uurija', look: { age: 72, hair: 0xd8d8d8, top: 0x7a6a40, skin: 0xe0b090 }, jutt: ['kolmkümmend aastat otsin ühte Mardit', 'tss', 'see käekiri tapab mind'] });
        K.tegu({ id: 'tss', x: -9.8, z: 12.4, r: 1.3, label: 'Aevasta kõvasti', fn() { const g = G(); g.say(g.P, 'ATSIHH', 1.6); g.say(onu, 'TSSS', 2.2); } });
        K.valgus(-11.5, 3, 10, 0xfff0d8, 9, 12);
      } }
    }
  });
}
