// Mustvee vanausuliste palvela (Lohu tn, 1930): long white house with green roofs, side wings and a tall bell tower at the west end with the eight-ended cross; inside only quiet: the wall of dark icons, candles, old books, prayer mats and benches. Frame: the middle of the house, +z out of the west porch, +x south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X = 128041.6, Z = 61690.2;
  const SEIN = 0xeceadf, VA = 0xfaf8f0, ROH = 0x2f5a48, KU = 0xc89c38, TUME = 0x2a2e34, PUU = 0x6a472c, HELE = 0xb08a5a, KIVI = 0x8e8a80, MESI = 0xc8b47a;
  const vahend = K => {
    const M = c => typeof c == 'number' ? K.mat(c) : c;
    const box = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, M(c), s);
    const geo = (g, c, x, y, z, ry = 0) => { const m = K.mesh(g, M(c), x, y, z); m.rotation.y = ry; return m; };
    const toru = (x, z, y0, y1, r0, r1, c, n = 12, a = 0) => geo(new T.CylinderGeometry(r1, r0, y1 - y0, n), c, x, (y0 + y1) / 2, z, a);
    const sibul = (x, y, z, r, c = ROH, n = 14) => geo(new T.LatheGeometry([[.55, 0], [.92, .28], [1, .58], [.86, .92], [.5, 1.25], [.2, 1.55], [.07, 1.9], [0, 2.15]].map(p => new T.Vector2(p[0] * r, p[1] * r)), n), c, x, y, z);
    const rist = (x, y, z, h, c = KU) => { box(x - .05, y, z - .05, x + .05, y + h, z + .05, c); box(x - .04, y + h * .64, z - h * .24, x + .04, y + h * .72, z + h * .24, c); box(x - .04, y + h * .83, z - h * .12, x + .04, y + h * .89, z + h * .12, c); geo(new T.BoxGeometry(.08, h * .06, h * .34), c, x, y + h * .36, z).rotation.x = .4; };
    const kaar = (x, y, z, a, w, h, c, d = .05) => { const s = new T.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(w / 2, h - w / 2); s.absarc(0, h - w / 2, w / 2, 0, PI, false); s.lineTo(-w / 2, 0); geo(new T.ShapeGeometry(s, 8), c, x + Math.sin(a) * d, y, z + Math.cos(a) * d, a); };
    const aken = (x, y, z, a, w = 1, h = 2.4) => { kaar(x, y - .14, z, a, w + .32, h + .3, VA, .04); kaar(x, y, z, a, w, h, TUME, .07); const c = Math.cos(a), s = Math.sin(a), d = .09; geo(new T.BoxGeometry(.05, h - .1, .02), VA, x + s * d, y + h / 2, z + c * d, a); for (const k of [.35, .65]) geo(new T.BoxGeometry(w, .05, .02), VA, x + s * d, y + h * k, z + c * d, a); };
    const viil = (x0, x1, z0, z1, y, h, c, ots = SEIN) => { const xm = (x0 + x1) / 2, w = (x1 - x0) / 2, L = Math.hypot(w, h) + .25, t = Math.atan2(h, w);
      for (const s of [-1, 1]) { const m = geo(new T.BoxGeometry(L, .12, z1 - z0 + .4), c, xm + s * w / 2 * 1.02, y + h / 2 + .02, (z0 + z1) / 2); m.rotation.z = -s * t; }
      const sh = new T.Shape([new T.Vector2(-w, 0), new T.Vector2(w, 0), new T.Vector2(0, h)]); geo(new T.ShapeGeometry(sh), ots, xm, y, z1 - .01); geo(new T.ShapeGeometry(sh), ots, xm, y, z0 + .01, PI); };
    return { M, box, geo, toru, sibul, rist, kaar, aken, viil };
  };
  const kuju = (V, lahe) => {
    const { box, geo, toru, sibul, rist, aken, viil, kaar } = V;
    box(-5.6, -.5, -15.2, 5.6, 5.6, 11.4, SEIN); viil(-5.6, 5.6, -15.2, 11.4, 5.6, 3, ROH);
    for (const s of [-1, 1]) { box(s * 5.6, -.5, -8.7, s * 9, 5.2, -2.4, SEIN); const q = geo(new T.BoxGeometry(3.9, .14, 6.9), ROH, s * 7.2, 5.9, -5.55); q.rotation.z = -s * .35; }
    box(-2, -.5, 11.4, 2, 3.4, 14.6, SEIN); viil(-2, 2, 11.4, 14.6, 3.4, 1.2, ROH);
    box(-2.7, 5, 5.6, 2.7, 11, 11, SEIN); toru(0, 8.3, 11, 14.4, 2.5, 2.5, SEIN, 8, PI / 8);
    toru(0, 8.3, 14.4, 18.2, 2.75, .55, ROH, 8, PI / 8); toru(0, 8.3, 18.2, 18.9, .45, .45, SEIN, 8); sibul(0, 18.9, 8.3, .8); rist(0, 20.55, 8.3, 1.8);
    sibul(0, 9.3, -12.5, .9); toru(0, -12.5, 8.1, 9.3, .7, .7, SEIN, 8); rist(0, 11.1, -12.5, 1.2);
    if (!lahe) return;
    for (const y of [8.4, 11]) box(-2.85, y, 5.45, 2.85, y + .2, 11.15, VA); toru(0, 8.3, 14.3, 14.55, 2.85, 2.85, VA, 8, PI / 8);
    for (let i = 0; i < 4; i++) { const a = i * H2, x = Math.sin(a) * 2.31, z = 8.3 + Math.cos(a) * 2.31; kaar(x, 11.55, z, a, 1.15, 2.4, VA, .03); kaar(x, 11.7, z, a, .85, 2.1, TUME, .06); toru(Math.sin(a) * 2.2, 8.3 + Math.cos(a) * 2.2, 12.5, 12.95, .28, .12, 0x6a5a30, 8); }
    for (const s of [-1, 1]) { aken(s * 2.7, 9.2, 8.3, s * H2, .8, 1.6); for (const z of [-12.6, -.4, 2.8, 6, 9.2]) aken(s * 5.6, 1.3, z, s * H2, 1, 2.8); for (const z of [-7.1, -4]) aken(s * 9, 1.3, z, s * H2, .9, 2.6); aken(s * 7.3, 1.3, -2.4, 0, .9, 2.6); }
    for (const x of [-2.6, 0, 2.6]) aken(x, 1.3, -15.2, PI, 1, 2.6);
    aken(0, 9, 11, 0, .9, 1.7); box(-5.7, -.5, -15.3, 5.7, .5, 11.5, KIVI); box(-5.75, 5.45, -15.35, 5.75, 5.65, 11.55, VA);
  };
  let MA;
  const pildid = K => MA ||= (() => {
    const m = K.tex(512, 512, g => {
      const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, O = (c, x, y, rx, ry) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fill(); };
      const rv = ['#5a2420', '#22344e', '#2a4430', '#46283e', '#6a421c', '#1e424a', '#48201e', '#2a2a48'];
      for (let i = 0; i < 8; i++) { const x = (i % 4) * 128, y = (i >> 2) * 176;
        F('#2e1c0e', x, y, 128, 176); F('#8a6a2c', x + 6, y + 6, 116, 164); F('#6e4a1e', x + 14, y + 14, 100, 148);
        O('#c89a38', x + 64, y + 60, 33, 33); g.strokeStyle = '#e8c860'; g.lineWidth = 3; g.beginPath(); g.arc(x + 64, y + 60, 34, 0, 7); g.stroke();
        g.fillStyle = rv[i]; g.beginPath(); g.moveTo(x + 22, y + 162); g.quadraticCurveTo(x + 28, y + 84, x + 64, y + 80); g.quadraticCurveTo(x + 100, y + 84, x + 106, y + 162); g.fill();
        O('#3a2414', x + 64, y + 58, 18, 24); O('#b88a58', x + 64, y + 64, 13, 19); F('#22140a', x + 56, y + 59, 5, 2.5); F('#22140a', x + 68, y + 59, 5, 2.5); F('#8a6038', x + 63, y + 62, 2, 10);
        g.strokeStyle = '#d8b050'; g.lineWidth = 2; for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(x + 40 + k * 16, y + 110); g.lineTo(x + 30 + k * 30, y + 160); g.stroke(); }
        F('#c8a050', x + 20, y + 20, 22, 4); F('#c8a050', x + 86, y + 20, 22, 4); }
      F('#e8e0c8', 0, 352, 512, 80); g.fillStyle = '#2a1a0a'; g.font = 'bold 32px Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('VANAUSULISTE PALVELA', 256, 393, 490);
      F('#e8dcb8', 0, 432, 512, 80); g.fillStyle = '#3a1c10'; for (let j = 0; j < 4; j++) for (let x = 16; x < 496;) { const w = 14 + (x * 7 + j * 31) % 40; F(j == 0 && x < 40 ? '#a02820' : '#3a1c10', x, 442 + j * 17, Math.min(w, 496 - x), 6); x += w + 8; } F('#8a6a40', 254, 432, 4, 80);
    });
    m.emissive = new T.Color(0xffffff); m.emissiveMap = m.map; m.emissiveIntensity = .1; return m;
  })();
  const pilt = (K, x0, y0, w, h, W, H, x, y, z, a = 0, rx = 0) => { const q = new T.PlaneGeometry(W, H), uv = q.attributes.uv; for (let i = 0; i < 4; i++) uv.setXY(i, (x0 + uv.getX(i) * w) / 512, 1 - (y0 + (1 - uv.getY(i)) * h) / 512); if (rx) q.rotateX(rx); const m = K.mesh(q, pildid(K), x, y, z); m.rotation.y = a; };
  const ikoon = (K, i, W, x, y, z, a = 0) => pilt(K, (i % 4) * 128, (i >> 2) * 176, 128, 176, W, W * 1.375, x, y, z, a);

  Koht({
    id: 'mustvee_palvela', nimi: 'Mustvee vanausuliste palvela', x: X, z: Z, a: -1.448, r: 40, kaugus: 420, etak: [392091], takso: [128030, 61672.6, 1.68],
    valis(K) {
      const V = vahend(K), { box, kaar } = V, o = K.o, G = () => K.G;
      kuju(V, 1);
      K.takista(-5.6, -2, -15.2, 5.6, 6, 11.4); for (const s of [-1, 1]) K.takista(Math.min(s * 5.6, s * 9), -2, -8.7, Math.max(s * 5.6, s * 9), 5.5, -2.4); K.takista(-2, -2, 11.4, 2, 4, 14.6);
      kaar(0, 0, 14.6, 0, 1.9, 2.9, VA, .05); kaar(0, 0, 14.6, 0, 1.45, 2.6, PUU, .09); box(-1.3, -.4, 14.6, 1.3, .06, 15.4, KIVI); ikoon(K, 2, .5, 0, 3.75, 14.63); pilt(K, 0, 352, 512, 80, 3.6, .56, 0, 5.2, 14.7);
      K.uks(0, 14.7, 0, { to: 'palvela', label: 'Astu vaikselt sisse', w: 1.8 });
      box(3.4, .42, 14.2, 5.4, .5, 14.7, HELE); for (const x of [3.5, 5.2]) box(x, -.3, 14.25, x + .1, .42, 14.65, PUU); K.takista(3.4, -.3, 14.2, 5.4, .46, 14.7); K.iste(4.4, 14.45, 0, { h: .5 });
      const mees = K.inimene({ x: -3.2, z: 15.6, a: .5, nimi: 'taat Jefim', pose: 'seisab', look: { top: 0x26282c, hair: 0xe4e4e4, age: 76 }, jutt: ['meie esivanemad tulid siia oma usuga', 'siin kiiret ei ole', 'telefon pane kinni', 'habet ei aja. aega hoiab kokku', 'kell tornis on vanem kui mina. veidi'] });
      K.tegu({ id: 'torn', x: -6.5, z: 14, r: 1.8, label: 'Vaata torni', fn: () => { const g = G(), n = o.torn = (o.torn || 0) + 1; g.say(g.P, ['kõrge ja valge', 'rist on kaheksa otsaga', 'kellad ootavad püha'][(n - 1) % 3], 2.4); if (n == 1) { g.add(30, 'vaatasid palvela torni'); g.say(mees, 'vaata jah', 2); } } });
    },
    kauge(K) { kuju(vahend(K), 0); },
    sees: {
      palvela: { h: 8, valgus: { taevas: 0xf4e8d0, maa: 0x7a5a3a }, tee(K) {
        const V = vahend(K), { box, geo, toru, kaar, aken } = V, o = K.o, G = () => K.G;
        const tegu = (id, x, z, label, lines, p, tegi, r = 1.3, fx) => K.tegu({ id, x, z, r, label, fn: () => { const g = G(), n = o[id] = (o[id] || 0) + 1; fx?.(g, n); g.say(g.P, lines[(n - 1) % lines.length], 2.8); if (n == 1) g.add(p, tegi); } });
        K.pind(-5.2, -13.9, 5.2, 9, 0); K.pind(-2, 9, 2, 14, 0);
        box(-5.4, -.2, -15, 5.4, 0, 9, 0x8a6a44); box(-2.2, -.2, 9, 2.2, 0, 14.2, 0x7a5c3a);
        for (const s of [-1, 1]) { box(s * 5.2, 0, -15, s * 5.4, 5.6, 9.2, MESI, true); box(s * 2, 0, 9, s * 5.2, 5.6, 9.2, MESI, true); box(s * 2, 0, 9.2, s * 2.2, 3.6, 14.2, MESI, true); box(s * 5.19, 0, -13, s * 5.21, 1.2, 9, 0x5a7268); for (const z of [-10, -5.5, -.4, 2.8, 6]) aken(s * 5.2, 1.5, z, -s * H2, 1, 2.6); for (const z of [-5.6, 1]) box(s * 2.5 - .14, 0, z - .14, s * 2.5 + .14, 5.6, z + .14, VA, true); }
        box(-5.4, 0, -15.2, 5.4, 5.6, -15, 0x4a3420, true); box(-2.2, 0, 14, 2.2, 3.6, 14.2, MESI, true); box(-2.2, 3.6, 9, 2.2, 3.8, 14.2, 0xe4dcc4); box(-5.4, 5.6, -15, 5.4, 5.75, 9, 0xe4dcc4); for (let z = -12; z < 9; z += 3) box(-5.2, 5.42, z, 5.2, 5.6, z + .18, PUU);
        box(-5.2, 0, -14.8, 5.2, .9, -14.3, PUU); box(-5.2, .9, -14.9, 5.2, 1.02, -14.25, KU); K.takista(-5.2, -1, -15, 5.2, 5, -13.9);
        for (let r = 0; r < 3; r++) { const y = 1.75 + r * 1.3; box(-5.2, y + .6, -14.98, 5.2, y + .68, -14.85, KU); for (let i = 0; i < 10; i++) ikoon(K, (i + r * 3) % 8, .82, (i - 4.5) * 1.02, y, -14.96); }
        const tm = new T.MeshBasicMaterial({ color: 0xffc858 });
        for (let i = 0; i < 7; i++) { const x = (i - 3) * 1.4; toru(x, -14.1, 2.3, 4.9, .008, .008, TUME, 4); toru(x, -14.1, 2.14, 2.3, .06, .11, i % 2 ? 0x8a2420 : KU, 8); K.mesh(new T.ConeGeometry(.025, .09, 5), tm, x, 2.36, -14.1); }
        for (const x of [-3, 3]) { const z = -12.4; toru(x, z, 0, 1, .06, .05, KU, 8); toru(x, z, 1, 1.06, .36, .4, KU, 14); K.ring(x, z, .4, 0, 1.1); for (let i = 0; i < 9; i++) { const a = i * 2.4, q = .08 + (i % 3) * .1, cx = x + Math.sin(a) * q, cz = z + Math.cos(a) * q, h = .14 + (i % 4) * .04; box(cx - .012, 1.06, cz - .012, cx + .012, 1.06 + h, cz + .012, 0xc89030); K.mesh(new T.ConeGeometry(.018, .06, 5), tm, cx, 1.09 + h, cz); } }
        box(-.45, 0, -11.6, .45, 1, -11, PUU, true); geo(new T.BoxGeometry(1, .06, .65), 0x3a2012, 0, 1.08, -11.3).rotation.x = .25; pilt(K, 0, 432, 512, 80, .9, .55, 0, 1.135, -11.3, 0, -H2 + .25);
        box(-5.2, 0, -12.2, -4.8, 2, -9.4, PUU, true); for (let j = 0; j < 3; j++) for (let i = 0; i < 11; i++) box(-4.82, .35 + j * .55, -12.05 + i * .23, -4.76, .75 + j * .55 - (i % 3) * .04, -11.87 + i * .23, [0x5a2a1a, 0x2a1a10, 0x6a4a20, 0x2a3424][(i + j) % 4]);
        for (let i = 0; i < 6; i++) box(4.5, i * .1, -11.6 + i * .012, 5.1, i * .1 + .085, -11 + i * .012, [0x8a2a2a, 0x2a4a6a, 0x3a5a3a, 0x7a5a2a][i % 4]); K.takista(4.5, 0, -11.6, 5.1, .7, -10.9);
        for (const [x, z] of [[-1.4, -9.4], [0, -9.4], [1.4, -9.4]]) box(x - .35, .001, z - .35, x + .35, .05, z + .35, 0x8a2a2a);
        box(5.15, 1.55, -9.4, 5.19, 1.65, -7.6, PUU); for (let i = 0; i < 4; i++) { const m = geo(new T.TorusGeometry(.17, .028, 5, 18), 0x2a1c14, 5.13, 1.36, -9.1 + i * .44, -H2); m.scale.y = 1.5; }
        for (const s of [-1, 1]) { for (let z = -2.6; z < 8; z += 2) { box(s * 4.9, .42, z, s * 2.9, .5, z + .45, HELE, true); box(s * 4.9, .5, z + .38, s * 2.9, 1, z + .45, HELE); for (const x of [3, 4.75]) box(s * x, 0, z + .08, s * (x + .1), .42, z + .38, PUU); } K.iste(s * 3.6, 1.6, PI, { h: .5 }); }
        ikoon(K, 5, .9, 0, 2.6, 8.98, PI);
        box(1.3, 0, 12.4, 1.9, .9, 13.4, PUU, true); for (let i = 0; i < 5; i++) box(1.4 + i * .09, .9, 12.6, 1.44 + i * .09, .93, 13.1, 0xc89030);
        for (let i = 0; i < 4; i++) { box(-1.96, 1.6, 10 + i * .7, -1.9, 1.66, 10.06 + i * .7, TUME); if (i % 2) box(-1.98, 1, 9.85 + i * .7, -1.9, 1.62, 10.2 + i * .7, 0x2c2c34); else box(-1.98, 1.2, 9.85 + i * .7, -1.9, 1.62, 10.2 + i * .7, 0x8a4a5a); }
        const naine = K.inimene({ x: -4.2, z: -7.4, a: H2 + .3, nimi: 'memm Matrjona', pose: 'seisab', look: { top: 0x2a3448, hair: 0xe8e4d8, age: 78, female: 1 }, jutt: ['tasa, pojake', 'rätik pähe naistel, müts maha meestel', 'need ikoonid on peidus olnud ja välja tulnud', 'preestrit meil ei ole, vanem loeb ette', 'istu, kui jalad väsivad. keegi ei pahanda'] });
        tegu('muts', -1.2, 11, 'Võta müts maha', ['mütsi polnudki. aga žest luges', 'kammisid näpuga juukseid', 'memm noogutas'], 20, 'käitusid viisakalt', 1.2);
        tegu('ikoonid', 0, -12.7, 'Vaata ikoone', ['tumedad ja kuldsed', 'mõni on vanem kui see maja', 'vaatad kaua. keegi ei kiirusta', 'lambid ei vilgu'], 50, 'vaatasid vanu ikoone', 1.1);
        tegu('raamat', 0, -10.4, 'Vaata raamatut', ['kirikuslaavi. tähed on ilusad', 'punane algustäht on käsitsi', 'leht on nurgast pehmeks loetud'], 30, 'vaatasid vana raamatut', 1);
        tegu('kumardus', 1.6, -8.8, 'Kummarda', ['selg ragises. vaikselt', 'põlved mäletavad nüüd', 'memm kummardab kergemini kui sina'], 30, 'kummardasid maani', 1);
        tegu('lestovka', 4.3, -8.4, 'Vaata palvepaelu', ['nahast redel, iga pulk üks palve', 'sa loeks sellega õllesid. ei loe', 'käsitöö, kulunud'], 30, 'vaatasid palvepaelu', 1.2);
        tegu('vaikus', 0, 4, 'Kuula vaikust', ['...', 'kuuled oma südant ja ühte kärbest', 'kõrvus ei kohise enam mootor', 'hea on. isegi liiga'], 40, 'kuulasid vaikust', 1.6, g => g.hiljem?.(3, () => g.say(naine, 'no vaata. oskad küll', 2.4)));
        K.tegu({ id: 'kyynal', x: -3, z: -11.6, r: 1.1, label: 'Süüta vahaküünal (1 €)', fn: () => { const g = G(); if (!g.maksa?.(1)) return g.say(naine, 'jäta. põleb minu oma ka sinu eest', 2.4); const n = o.ky = (o.ky || 0) + 1; g.say(g.P, ['ehtne vaha, lõhnab', 'sõprade terviseks', 'vanaisale'][(n - 1) % 3], 2.4); if (n == 1) g.add(40, 'süütasid vahaküünla'); } });
        K.uks(0, 13.5, PI, { to: null, label: 'Mine vaikselt välja', w: 1.7 }); kaar(0, 0, 14, PI, 1.5, 2.6, PUU, .03);
        K.valgus(0, 3.2, -12, 0xffc878, 9, 12); K.valgus(0, 4.6, -1, 0xffe4bc, 10, 16); K.valgus(0, 3, 11, 0xffdcac, 4, 8);
      } }
    }
  });
}
