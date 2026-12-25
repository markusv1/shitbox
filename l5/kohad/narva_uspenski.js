// The Orthodox Resurrection cathedral of Narva (1890s): red brick with yellow bands, a Greek cross with a wide copper dome, half domes, four small cupolas and the bell tower over the west door; inside candles, icons and quiet. Frame: the middle of the body, +z the west door, +x south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const VASK = 0x6a4434, KOLL = 0xd8b060, KULD = 0xd0a838, KLAAS = 0x26323e, HALL = 0x8a847e, VALGE = 0xeee8d8, PUIT = 0x6a3c20;
  const tellis = K => { const m = K.tex(256, 256, g => { let s = 3; const r = () => (s = s * 16807 % 2147483647) / 2147483647; g.fillStyle = '#b48a78'; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 32; j++) for (let i = -1; i < 9; i++) { const v = r() * 26 | 0, k = j % 11 == 0 || j % 11 == 1; g.fillStyle = k ? `rgb(${206 + v},${164 + v},${92 + v / 2 | 0})` : `rgb(${134 + v},${50 + v / 2 | 0},${40 + v / 3 | 0})`; g.fillRect(i * 32 + j % 2 * 16 + 1, j * 8 + 1, 30, 7); } }); m.map.wrapS = m.map.wrapT = T.RepeatWrapping; m.emissive?.setHex(0); m.emissiveMap = null; return m; };
  const tyk = (list, uvs) => { const p = [], u = []; list.forEach((q, i) => { const w = uvs?.[i] || [[0, 0], [1, 0], [1, 1], [0, 1]]; for (const k of q.length == 3 ? [0, 1, 2] : [0, 1, 2, 0, 2, 3]) { p.push(...q[k]); u.push(...w[k]); } }); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); g.computeVertexNormals(); return g; };
  const kit = K => { const c = col => typeof col == 'number' ? K.mat(col) : col; return { c, B: (x0, y0, z0, x1, y1, z1, m, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(m), s) }; };
  const aken = (K, x, y, z, a, w, h, klaas = KLAAS, raam = VALGE) => {
    const dx = Math.sin(a), dz = Math.cos(a), osa = (g, d, yy, col) => { K.mesh(g, typeof col == 'number' ? K.mat(col) : col, x + dx * d, yy, z + dz * d).rotation.y = a; };
    osa(new T.PlaneGeometry(w + .4, h), .04, y + h / 2, raam); osa(new T.CircleGeometry(w / 2 + .2, 10, 0, PI), .04, y + h, raam); osa(new T.PlaneGeometry(w, h - .2), .07, y + h / 2, klaas); osa(new T.CircleGeometry(w / 2, 10, 0, PI), .07, y + h - .1, klaas); osa(new T.PlaneGeometry(.08, h + w / 2 - .2), .09, y + (h + w / 2) / 2, raam);
  };
  const rist = (K, x, y, z, s = 1) => { const B = kit(K).B; K.mesh(new T.SphereGeometry(.3 * s, 8, 6), K.mat(KULD), x, y + .2 * s, z); B(x - .07 * s, y + .3 * s, z - .07 * s, x + .07 * s, y + 2.4 * s, z + .07 * s, KULD); B(x - .55 * s, y + 1.65 * s, z - .05 * s, x + .55 * s, y + 1.8 * s, z + .05 * s, KULD); B(x - .28 * s, y + 2.02 * s, z - .05 * s, x + .28 * s, y + 2.14 * s, z + .05 * s, KULD); };
  const kuppel = (K, x, y, z, r, h) => { const k = K.mesh(new T.SphereGeometry(r, 20, 8, 0, PI * 2, 0, H2), K.mat(VASK), x, y, z); k.scale.y = h / r; };
  const kere = (K, m, kaugel) => {
    const { c, B } = kit(K);
    const sein = (x0, z0, x1, z1, y0, y1) => { const l = Math.hypot(x1 - x0, z1 - z0); K.mesh(tyk([[[x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0]]], [[[0, y0 / 4], [l / 4, y0 / 4], [l / 4, y1 / 4], [0, y1 / 4]]]), m, 0, 0, 0); };
    const plokk = (x0, z0, x1, z1, y0, y1) => { sein(x0, z1, x1, z1, y0, y1); sein(x1, z0, x0, z0, y0, y1); sein(x1, z1, x1, z0, y0, y1); sein(x0, z0, x0, z1, y0, y1); B(x0 - .25, y1, z0 - .25, x1 + .25, y1 + .35, z1 + .25, kaugel ? VASK : KOLL); B(x0, y1 + .35, z0, x1, y1 + .6, z1, VASK); };
    plokk(-12, -11, 12, 11, -.4, 9); plokk(-6, -12.4, 6, 12.5, 9.6, 13); plokk(-14.2, -6, 14.1, 6, -.4, 13);
    plokk(-6, -12.4, 6, -11, -.4, 9);
    for (const [x, z, a] of [[0, 6, 0], [0, -6, PI], [6.5, 0, H2], [-6.5, 0, -H2]]) { const k = K.mesh(new T.SphereGeometry(6, 12, 6, 0, PI, 0, H2), c(VASK), x, 13.6, z); k.rotation.y = a + PI; k.rotation.y = a - H2 + H2; k.scale.y = .8; }
    K.mesh(new T.CylinderGeometry(7.2, 7.2, 8, 16, 1, true), c(0x9a3e30), 0, 17.4, 0); for (const y of [13.6, 21.4]) K.mesh(new T.CylinderGeometry(7.5, 7.5, .5, 16), c(KOLL), 0, y, 0);
    kuppel(K, 0, 21.6, 0, 7.4, 7.6); K.mesh(new T.CylinderGeometry(1.1, 1.3, 2.6, 8), c(0x9a3e30), 0, 30.2, 0); const s = K.mesh(new T.SphereGeometry(1.5, 10, 8), c(VASK), 0, 32.4, 0); s.scale.y = 1.2; K.mesh(new T.ConeGeometry(.6, 1.6, 8), c(VASK), 0, 34.6, 0); rist(K, 0, 35.2, 0, 1.5);
    plokk(-7.1, 12.5, 8.2, 20.4, -.4, 7.5); plokk(-3, 13.5, 4, 20.4, 8.1, 16);
    for (const x of [-2.6, 3.6]) for (const z of [13.9, 20]) B(x - .5, 16.6, z - .5, x + .5, 20.4, z + .5, 0x9a3e30);
    B(-3.4, 20.4, 13.1, 4.4, 21.2, 20.8, KOLL); K.mesh(new T.CylinderGeometry(2.9, 3.2, 1.6, 8), c(0x9a3e30), .5, 22, 16.95); kuppel(K, .5, 22.8, 16.95, 3, 3.8); K.mesh(new T.ConeGeometry(.7, 2.2, 8), c(VASK), .5, 27.4, 16.95); rist(K, .5, 28, 16.95, 1);
    for (const x of [-9.6, 9.6]) for (const z of [-8.6, 8.6]) { K.mesh(new T.CylinderGeometry(1.7, 1.7, 3.4, 8), c(0x9a3e30), x, 11.3, z); K.mesh(new T.CylinderGeometry(1.95, 1.95, .3, 8), c(KOLL), x, 13, z); kuppel(K, x, 13.1, z, 1.85, 2.3); rist(K, x, 15.2, z, .7); }
    if (kaugel) return;
    for (const x of [-9.3, 9.3]) for (const d of [-1.4, 1.4]) { aken(K, x + d, 2.6, 11, 0, 1.1, 3.6); aken(K, x + d, 2.6, -11, PI, 1.1, 3.6); }
    for (const [x, a] of [[-14.2, -H2], [14.1, H2]]) { for (const z of [-3, 0, 3]) { aken(K, x, 2.6, z, a, 1.3, 4); aken(K, x, 8.8, z, a, 1, 2.2 + (z ? 0 : .8)); } for (const z of [-8.5, 8.5]) aken(K, x < 0 ? -12 : 12, 3, z, a, 1.2, 3.2); }
    for (const x of [-3, 0, 3]) aken(K, x, 3, -12.4, PI, 1.3, 4.4);
    for (let i = 0; i < 16; i++) { const a = i * PI / 8 + PI / 16; aken(K, Math.sin(a) * 7.14, 15.4, Math.cos(a) * 7.14, a, 1.1, 3.6); }
    for (const x of [-1.3, 2.3]) aken(K, x, 9.5, 20.4, 0, .9, 3.6); aken(K, .5, 9, 20.4, 0, 1.2, 4.6); for (const [x, a] of [[-3, -H2], [4, H2]]) aken(K, x, 9.5, 17, a, 1.4, 4);
    for (const x of [-5, 6]) aken(K, x, 1.6, 20.4, 0, 1.1, 3);
    aken(K, .5, .1, 20.4, 0, 3, 3.6, PUIT, KOLL); B(.45, .1, 20.45, .55, 3.6, 20.52, KOLL);
    B(-.3, 5.9, 20.4, 1.3, 7.3, 20.48, KULD); B(-.1, 6.05, 20.48, 1.1, 7.15, 20.5, 0x7a2a2a);
    for (const [x, r] of [[-1.4, .55], [.5, .8], [2.4, .55]]) { K.mesh(new T.CylinderGeometry(r * .45, r, r * 1.5, 10), c(0x8a6a2a), x, 18.6, 16.95); B(x - .03, 18.6 + r * .7, 16.9, x + .03, 20.4, 17, 0x33363a); }
  };
  const ikoon = K => { const m = K.tex(512, 256, g => { for (let i = 0; i < 8; i++) { const x = i * 64; g.fillStyle = '#c89830'; g.fillRect(x, 0, 64, 256); g.fillStyle = '#e8c860'; g.fillRect(x + 4, 4, 56, 248); g.fillStyle = '#7a2020'; g.fillRect(x + 8, 8, 48, 240); g.fillStyle = '#f0d070'; g.beginPath(); g.arc(x + 32, 70, 22, 0, 7); g.fill(); g.fillStyle = ['#2a3a6a', '#6a2a2a', '#2a5a3a', '#4a2a5a'][i % 4]; g.beginPath(); g.moveTo(x + 32, 84); g.lineTo(x + 54, 232); g.lineTo(x + 10, 232); g.fill(); g.fillStyle = '#d8a878'; g.beginPath(); g.ellipse(x + 32, 70, 11, 14, 0, 0, 7); g.fill(); g.fillStyle = '#4a2a18'; g.fillRect(x + 22, 56, 20, 6); } }); m.emissive?.setHex(0x221a0a); m.emissiveMap = null; return m; };

  Koht({
    id: 'narva_uspenski', nimi: 'Narva ülestõusmise kirik', x: 196278, z: -913.9, a: -1.68, r: 32, kaugus: 700, etak: [634341], takso: [196244, -917, -1.68],
    valis(K) {
      const { B } = kit(K), m = tellis(K); kere(K, m, false);
      K.takista(-12, -1, -11, 12, 12, 11); K.takista(-14.2, -1, -6, 14.1, 12, 6); K.takista(-6, -1, -12.4, 6, 9, -11); K.takista(-7.1, -1, 11, 8.2, 8, 20.4);
      B(-2, -.4, 20.4, 3, .1, 22.2, HALL); K.pind(-2, 20.4, 3, 22.2, .1);
      K.uks(.5, 20.45, 0, { to: 'kirik', label: 'Astu vaikselt sisse', w: 3 });
      const baba = K.inimene({ x: 3.8, z: 22, a: -.3, nimi: 'proua Tamara', pose: 'seisab', jutt: ['tere, здравствуйте', 'see seisis sõja üle', 'müts võta peast', 'sees on vaikus'], look: { age: 74, woman: true, hair: 0x2a4a6a, top: 0x3a3438, skin: 0xecc4a4 } });
      K.tegu({ id: 'torn', x: -4.5, z: 24, r: 2, label: 'Vaata kellatorni', fn() { const g = K.G; g.say(g.P, K.pick(['punane ja kõrge', 'kellad on päris', 'kael jäi kangeks']), 2.4); if (!K.o.torn) { K.o.torn = 1; g.add(20, 'vaatasid Narva kupleid'); } } });
    },
    kauge(K) { const m = tellis(K); kere(K, m, true); },
    sees: {
      kirik: { h: 14, valgus: { taevas: 0xfff0d8, maa: 0x6a5240 }, tee(K) {
        const { c, B } = kit(K), G = () => K.G, ik = ikoon(K), SEIN = 0xe8dcc0, X = 11.4;
        K.pind(-X, -10.6, X, 12, .05); B(-X, -.2, -10.6, X, .05, 12, 0x8a6a52); B(-.9, .05, -6, 1.9, .065, 12, 0x8a2a2a);
        for (const [x0, z0, x1, z1] of [[-X - .2, -10.8, -X, 12.2], [X, -10.8, X + .2, 12.2], [-X, -10.8, X, -10.6], [-X, 12, X, 12.2]]) B(x0, 0, z0, x1, 10, z1, SEIN, true);
        for (const s of [-1, 1]) { B(s * X - .06, 0, -10.6, s * X + .06, 1.4, 12, 0x7a3a30); for (const z of [-6, -2, 2, 6]) aken(K, s * (X - .01), 3, z, -s * H2, 1.3, 3.6, 0xbfd4e0); }
        for (const [x0, z0, x1, z1] of [[-X, -10.6, -6, 12], [6, -10.6, X, 12], [-6, -10.6, 6, -6], [-6, 6, 6, 12]]) B(x0, 10, z0, x1, 10.2, z1, 0xf0e8d4);
        { const d = K.mesh(new T.CylinderGeometry(6.2, 6.2, 3.4, 16, 1, true), c(K.mat(0xf0e4c8, { side: T.BackSide })), 0, 11.8, 0); K.lahti(d); const k = K.mesh(new T.SphereGeometry(6.2, 20, 8, 0, PI * 2, 0, H2), K.mat(0x2a4a7a, { side: T.BackSide, emissive: 0x0a1428 }), 0, 13.5, 0); k.scale.y = .6; K.lahti(k); }
        for (let i = 0; i < 8; i++) { const a = i * PI / 4; aken(K, Math.sin(a) * 6.1, 10.8, Math.cos(a) * 6.1, a + PI, .9, 1.7, c(K.mat(0xdcecf4, { emissive: 0x8090a0 }))); }
        for (let i = 0; i < 20; i++) { const a = i * 2.4, r = 1.2 + (i % 4); K.mesh(new T.SphereGeometry(.07, 4, 3), c(K.mat(KULD, { emissive: 0x806020 })), Math.sin(a) * r, 13.5 + Math.cos(Math.asin(r / 6.2)) * 3.72 - .1, Math.cos(a) * r); }
        for (const x of [-6, 6]) for (const z of [-6, 6]) { K.mesh(new T.CylinderGeometry(.5, .5, 10, 10), c(SEIN), x, 5, z); B(x - .7, 0, z - .7, x + .7, .6, z + .7, HALL); B(x - .65, 9.4, z - .65, x + .65, 10, z + .65, KULD); K.ring(x, z, .7, 0, 9); }
        B(-8, 0, -8.2, 8, .3, -6.6, HALL); K.pind(-8, -8.2, 8, -6.6, .3); B(-8.2, .3, -8.5, 8.2, 6.2, -8.2, 0x9a6a28); K.takista(-8.2, 0, -10.6, 8.2, 6, -8);
        const eik = (x, y, w, h, n) => { const g = new T.PlaneGeometry(w, h), u = g.attributes.uv; for (let i = 0; i < 4; i++) u.setX(i, (n + u.getX(i)) / 8); K.mesh(g, ik, x, y, -8.17); };
        for (let i = 0; i < 6; i++) { const x = [-6.8, -4.6, -2.3, 2.3, 4.6, 6.8][i]; eik(x, 1.9, 1.5, 2.6, i); }
        for (let i = 0; i < 11; i++) eik(-6.5 + i * 1.3, 4.3, 1, 1.5, (i + 3) % 8); eik(0, 5.95, 1.6, 1.9, 5);
        B(-1.2, .3, -8.2, 1.2, 3.4, -8.12, KULD); for (const x of [-.56, .56]) B(x - .48, .35, -8.12, x + .48, 3.2, -8.09, 0xb88a20);
        for (const x of [-7.9, -5.7, -3.5, -1.4, 1.4, 3.5, 5.7, 7.9]) K.mesh(new T.CylinderGeometry(.11, .11, 5.6, 8), c(KULD), x, 3.1, -8.1);
        rist(K, 0, 7, -8.3, .9);
        B(-.03, 6.6, -.03, .03, 15, .03, 0x33363a); const lamp = c(K.mat(0xffe090, { emissive: 0xffc860 }));
        for (const [r, y, n] of [[1.7, 6.2, 14], [1, 7, 8]]) { K.mesh(new T.TorusGeometry(r, .06, 6, 20), c(KULD), 0, y, 0).rotation.x = H2; for (let i = 0; i < n; i++) K.mesh(new T.SphereGeometry(.09, 5, 4), lamp, Math.sin(i / n * PI * 2) * r, y + .2, Math.cos(i / n * PI * 2) * r); }
        K.valgus(0, 5.6, 0, 0xffd890, 9, 18); K.valgus(0, 3.5, -5.5, 0xffc060, 6, 9); K.valgus(0, 4, 8, 0xffe8c0, 5, 10);
        const leek = c(K.mat(0xffd060, { emissive: 0xffa020 })), leegid = [];
        const kyynlad = (x, z) => { K.mesh(new T.CylinderGeometry(.06, .25, 1, 8), c(KULD), x, .5, z); K.mesh(new T.CylinderGeometry(.42, .34, .1, 12), c(KULD), x, 1.05, z); K.ring(x, z, .45, 0, 1.4); const l = []; for (let i = 0; i < 12; i++) { const a = i * PI / 6 * 5, r = i < 8 ? .3 : .12, px = x + Math.sin(a) * r, pz = z + Math.cos(a) * r; const v = K.lahti(K.mesh(new T.CylinderGeometry(.012, .012, .26, 4), c(0xf0d890), px, 1.23, pz)), f = K.lahti(K.mesh(new T.SphereGeometry(.028, 5, 4), leek, px, 1.4, pz)); f.scale.y = 1.8; v.visible = f.visible = i < 3; l.push([v, f]); } leegid.push(l); };
        kyynlad(-4, -5); kyynlad(5, -5);
        const sytti = i => { const g = G(), s = K.o; if (!g.maksa(1)) return g.say(g.P, 'peenraha pole', 2); s.kk = s.kk || [0, 0]; s.kk[i] = Math.min(9, s.kk[i] + 1); leegid[i][2 + s.kk[i]].forEach(m => m.visible = true); g.say(g.P, K.pick(['vaikne soov', 'selle eest opelile', 'sõpradele tervist']), 2.2); if (!s.kyynal) { s.kyynal = 1; g.add(30, 'süütasid küünla'); } };
        (K.o.kk || []).forEach((n, i) => { for (let j = 0; j < n; j++) leegid[i][3 + j].forEach(m => m.visible = true); });
        K.tegu({ id: 'kyynal1', x: -4, z: -3.9, r: 1.2, label: 'Süüta küünal 1 €', fn: () => sytti(0) }); K.tegu({ id: 'kyynal2', x: 5, z: -3.9, r: 1.2, label: 'Süüta küünal 1 €', fn: () => sytti(1) });
        K.tegu({ id: 'ikoon', x: .5, z: -5.6, r: 1.4, label: 'Vaata ikoone', fn() { G().say(G().P, K.pick(['nad vaatavad vastu', 'kulda on palju', 'ma olen vait']), 2.4); } });
        K.tegu({ id: 'kuppel', x: .5, z: 1, r: 1.8, label: 'Vaata üles', fn() { G().say(G().P, K.pick(['sinine nagu öö', 'pea käib ringi', 'nii kõrge']), 2.4); } });
        for (const s of [-1, 1]) for (const z of [-1, 3]) { const x = s * 10.6; B(x - .3, .48, z - 1.2, x + .3, .56, z + 1.2, PUIT); for (const e of [-1, 1]) B(x - .25, .05, z + e - .04, x + .25, .48, z + e + .04, PUIT); K.takista(x - .35, 0, z - 1.2, x + .35, .7, z + 1.2); K.iste(x, z, -s * H2, { h: .51, y: .05 }); }
        const t = K.inimene({ x: -5.2, z: -3.6, y: .05, a: 2.6, nimi: 'proua Tamara', pose: 'seisab', jutt: ['тише, vaikselt', 'küünal on üks euro', 'ma puhastan jalgu', 'istu, puhka'], look: { age: 74, woman: true, hair: 0x2a4a6a, top: 0x3a3438, skin: 0xecc4a4 } });
        K.tegu({ id: 'kysi', x: -5.6, z: -2.4, y: .05, r: 1.2, label: 'Küsi kiriku kohta', fn() { G().say(t, K.pick(['ehitati vabriku rahvale', 'sõda, kõik ümber kadus', 'tema jäi püsti', 'kellad on uued']), 3); } });
        K.uks(.5, 11.9, PI, { to: null, label: 'Mine välja', y: .05, w: 3 });
        aken(K, .5, .05, 11.99, PI, 2.8, 3.2, PUIT, KULD);
      } }
    }
  });
}
