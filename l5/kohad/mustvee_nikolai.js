// Mustvee Püha Nikolai õigeusu kirik (1864): pale walls with round-headed windows, green roofs, a bell tower at the west end and onion domes; inside the icon wall, candles, the choir corner and the candle seller. Frame: the middle of the nave, +z out of the west door, +x south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X = 127714.8, Z = 61124.6;
  const SEIN = 0xe6ddc8, VA = 0xf2efe4, ROH = 0x3f7a5c, KU = 0xd0a634, TUME = 0x2c3238, PUU = 0x7a5232, PUN = 0x8e2e2c, KIVI = 0x9a958a;
  const vahend = K => {
    const M = c => typeof c == 'number' ? K.mat(c) : c;
    const box = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, M(c), s);
    const geo = (g, c, x, y, z, ry = 0) => { const m = K.mesh(g, M(c), x, y, z); m.rotation.y = ry; return m; };
    const toru = (x, z, y0, y1, r0, r1, c, n = 12, a = 0) => geo(new T.CylinderGeometry(r1, r0, y1 - y0, n), c, x, (y0 + y1) / 2, z, a);
    const sibul = (x, y, z, r, c = ROH, n = 14) => geo(new T.LatheGeometry([[.55, 0], [.92, .28], [1, .58], [.86, .92], [.5, 1.25], [.2, 1.55], [.07, 1.9], [0, 2.15]].map(p => new T.Vector2(p[0] * r, p[1] * r)), n), c, x, y, z);
    const rist = (x, y, z, h, c = KU) => { box(x - .05, y, z - .05, x + .05, y + h, z + .05, c); box(x - h * .24, y + h * .66, z - .04, x + h * .24, y + h * .74, z + .04, c); box(x - h * .12, y + h * .84, z - .04, x + h * .12, y + h * .9, z + .04, c); geo(new T.BoxGeometry(h * .34, h * .06, .08), c, x, y + h * .36, z).rotation.z = -.4; };
    const kaar = (x, y, z, a, w, h, c, d = .05) => { const s = new T.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(w / 2, h - w / 2); s.absarc(0, h - w / 2, w / 2, 0, PI, false); s.lineTo(-w / 2, 0); geo(new T.ShapeGeometry(s, 8), c, x + Math.sin(a) * d, y, z + Math.cos(a) * d, a); };
    const aken = (x, y, z, a, w = 1, h = 2.6) => { kaar(x, y - .14, z, a, w + .34, h + .32, VA, .04); kaar(x, y, z, a, w, h, TUME, .07); };
    const viil = (x0, x1, z0, z1, y, h, c, ots = SEIN) => { const xm = (x0 + x1) / 2, w = (x1 - x0) / 2, L = Math.hypot(w, h) + .25, t = Math.atan2(h, w);
      for (const s of [-1, 1]) { const m = geo(new T.BoxGeometry(L, .12, z1 - z0 + .4), c, xm + s * w / 2 * 1.02, y + h / 2 + .02, (z0 + z1) / 2); m.rotation.z = -s * t; }
      const sh = new T.Shape([new T.Vector2(-w, 0), new T.Vector2(w, 0), new T.Vector2(0, h)]); geo(new T.ShapeGeometry(sh), ots, xm, y, z1 - .01); geo(new T.ShapeGeometry(sh), ots, xm, y, z0 + .01, PI); };
    return { M, box, geo, toru, sibul, rist, kaar, aken, viil };
  };
  const torn = (V, lahe) => {
    const { box, toru, sibul, rist, aken, kaar } = V;
    box(-2.9, -.5, 8.8, 2.9, 10.5, 14.5, SEIN); toru(0, 11.65, 10.5, 14.2, 2.7, 2.7, SEIN, 8, PI / 8);
    toru(0, 11.65, 14.2, 17.4, 2.9, .9, ROH, 8, PI / 8); toru(0, 11.65, 17.4, 18.4, .8, .8, SEIN, 8); sibul(0, 18.4, 11.65, 1.25); rist(0, 21, 11.65, 1.9);
    if (!lahe) return;
    for (const y of [5.6, 10.5]) box(-3.1, y, 8.7, 3.1, y + .25, 14.7, VA); toru(0, 11.65, 14.1, 14.35, 3, 3, VA, 8, PI / 8);
    for (let i = 0; i < 4; i++) { const a = i * H2; kaar(Math.sin(a) * 2.5, 11.2, 11.65 + Math.cos(a) * 2.5, a, 1.1, 2.4, VA, .03); kaar(Math.sin(a) * 2.5, 11.35, 11.65 + Math.cos(a) * 2.5, a, .8, 2.1, TUME, .06); }
    for (const [x, z, a] of [[0, 14.5, 0], [2.9, 11.65, H2], [-2.9, 11.65, -H2]]) { aken(x, 6.8, z, a, .9, 2.7); }
  };
  const keha = (V, lahe) => {
    const { box, toru, sibul, rist, aken, viil } = V;
    box(-4.8, -.5, -9, 4.8, 6.8, 9, SEIN); viil(-4.8, 4.8, -9, 9, 6.8, 2.7, ROH);
    toru(0, -11, -.5, 5.2, 3.7, 3.7, SEIN, 8, PI / 8); toru(0, -11, 5.2, 7.4, 4, .15, ROH, 8, PI / 8);
    toru(0, -2.5, 8, 11.6, 2.3, 2.3, SEIN, 8, PI / 8); toru(0, -2.5, 11.6, 12, 2.55, 2.4, ROH, 8, PI / 8); sibul(0, 12, -2.5, 2.3); rist(0, 16.8, -2.5, 1.9);
    if (!lahe) return;
    box(-4.95, 6.6, -9.1, 4.95, 6.85, 9.1, VA); box(-4.9, -.5, -9.1, 4.9, .7, 9.1, KIVI); toru(0, -2.5, 11.4, 11.6, 2.45, 2.45, VA, 8, PI / 8);
    for (let i = 0; i < 8; i++) { const a = i * PI / 4; aken(Math.sin(a) * 2.13, 9.1, -2.5 + Math.cos(a) * 2.13, a, .7, 1.9); }
    for (const s of [-1, 1]) { for (const z of [-6.6, -2.2, 2.2, 6.4]) aken(s * 4.8, 1.8, z, s * H2, 1.15, 3.4); for (const z of [-8.85, -4.4, 0, 4.4, 8.85]) box(s * 4.8 - .14, .7, z - .28, s * 4.8 + .14, 6.6, z + .28, VA); sibul(s * 3.6, 8.3, -7.6, .55); toru(s * 3.6, -7.6, 7.2, 8.3, .45, .45, SEIN, 8); rist(s * 3.6, 9.4, -7.6, .8); }
    for (const a of [PI, PI - PI / 4, PI + PI / 4]) aken(Math.sin(a) * 3.42, 1.8, -11 + Math.cos(a) * 3.42, a, .9, 2.4);
    rist(0, 7.3, -11, 1.1);
  };
  let MA;
  const pildid = K => MA ||= (() => {
    const m = K.tex(512, 512, g => {
      const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, O = (c, x, y, rx, ry) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fill(); };
      const rv = ['#7a2430', '#24466e', '#2e5a3c', '#6a3a5e', '#8a5a22', '#1f5a66', '#5a2a2a', '#3a3a6a'];
      for (let i = 0; i < 8; i++) { const x = (i % 4) * 128, y = (i >> 2) * 176;
        F('#6e4a1e', x, y, 128, 176); F('#d9b14a', x + 6, y + 6, 116, 164); F('#c59a34', x + 12, y + 12, 104, 152);
        O('#f4dc8a', x + 64, y + 58, 34, 34); g.strokeStyle = '#8a3020'; g.lineWidth = 3; g.beginPath(); g.arc(x + 64, y + 58, 34, 0, 7); g.stroke();
        g.fillStyle = rv[i]; g.beginPath(); g.moveTo(x + 24, y + 164); g.quadraticCurveTo(x + 30, y + 84, x + 64, y + 80); g.quadraticCurveTo(x + 98, y + 84, x + 104, y + 164); g.fill();
        O('#5a3a22', x + 64, y + 56, 19, 24); O('#d9a878', x + 64, y + 62, 14, 19); F('#3a2416', x + 56, y + 57, 5, 2.5); F('#3a2416', x + 68, y + 57, 5, 2.5); F('#a87850', x + 63, y + 60, 2, 10); F('#8a4a38', x + 59, y + 73, 10, 2);
        F(rv[(i + 3) % 8], x + 52, y + 96, 24, 60); F('#e8c860', x + 60, y + 100, 8, 34); F('#e8c860', x + 52, y + 108, 24, 7); }
      F('#f0e8d0', 0, 352, 512, 80); g.fillStyle = '#4a2a10'; g.font = 'bold 34px Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('PÜHA NIKOLAI KIRIK', 256, 393, 490);
      F('#2e4a38', 0, 432, 512, 80); g.fillStyle = '#f0e8c8'; g.font = '30px Georgia,serif'; g.fillText('küünlad 1 €  ·  telefon vaikseks', 256, 473, 490);
    });
    m.emissive = new T.Color(0xffffff); m.emissiveMap = m.map; m.emissiveIntensity = .12; return m;
  })();
  const pilt = (K, x0, y0, w, h, W, H, x, y, z, a = 0) => { const q = new T.PlaneGeometry(W, H), uv = q.attributes.uv; for (let i = 0; i < 4; i++) uv.setXY(i, (x0 + uv.getX(i) * w) / 512, 1 - (y0 + (1 - uv.getY(i)) * h) / 512); const m = K.mesh(q, pildid(K), x, y, z); m.rotation.y = a; };
  const ikoon = (K, i, W, x, y, z, a = 0) => pilt(K, (i % 4) * 128, (i >> 2) * 176, 128, 176, W, W * 1.375, x, y, z, a);

  Koht({
    id: 'mustvee_nikolai', nimi: 'Mustvee Nikolai kirik', x: X, z: Z, a: -1.674, r: 40, kaugus: 420, etak: [447292], takso: [127712, 61090.5, 1.02],
    valis(K) {
      const V = vahend(K), { box, aken, kaar, viil } = V, o = K.o, G = () => K.G;
      keha(V, 1); torn(V, 1);
      K.takista(-4.8, -2, -9, 4.8, 7, 9); K.takista(-2.9, -2, 8.8, 2.9, 10, 14.5); K.ring(0, -11, 3.6, -2, 6);
      kaar(0, 0, 14.5, 0, 2.2, 3.4, VA, .05); kaar(0, 0, 14.5, 0, 1.7, 3.05, PUU, .09); box(-.03, 0, 14.6, .03, 2.9, 14.62, TUME); box(-1.6, -.4, 14.5, 1.6, .06, 15.4, KIVI);
      box(-1.7, 3.6, 14.4, 1.7, 3.75, 15.3, ROH); for (const s of [-1, 1]) box(s * 1.55 - .06, 0, 15.1, s * 1.55 + .06, 3.6, 15.22, VA);
      ikoon(K, 0, .65, 0, 4.35, 14.53); pilt(K, 0, 352, 512, 80, 4.2, .65, 0, 5.2, 14.62);
      K.uks(0, 14.6, 0, { to: 'kirik', label: 'Astu kirikusse', w: 2 });
      const mees = K.inimene({ x: 3.4, z: 16, a: -.5, nimi: 'kellamees Sergei', pose: 'seisab', look: { top: 0x333844, hair: 0x9a9a9a, age: 61 }, jutt: ['kell lööb pühapäeviti. ise', 'kuplid on rohelised, nagu lootus', 'tule sisse, müts võta maha', 'siin on vaikne. sobib sulle', 'kirik seisab siin ammu enne su Opelit'] });
      K.tegu({ id: 'kuplid', x: -5.5, z: 14, r: 1.8, label: 'Vaata kupleid', fn: () => { const g = G(), n = o.kup = (o.kup || 0) + 1; g.say(g.P, ['sibulakujulised. kohalik värk', 'ristid läigivad', 'kael jääb kangeks'][(n - 1) % 3], 2.4); if (n == 1) { g.add(30, 'vaatasid Mustvee kupleid'); g.say(mees, 'vaata rahuga', 2); } } });
    },
    kauge(K) { const V = vahend(K); keha(V, 0); torn(V, 0); },
    sees: {
      kirik: { h: 9, valgus: { taevas: 0xfff0d8, maa: 0x8a6a4a }, tee(K) {
        const V = vahend(K), { box, geo, toru, rist, kaar, aken } = V, o = K.o, G = () => K.G;
        const tegu = (id, x, z, label, lines, p, tegi, r = 1.3, fx) => K.tegu({ id, x, z, r, label, fn: () => { const g = G(), n = o[id] = (o[id] || 0) + 1; fx?.(g, n); g.say(g.P, lines[(n - 1) % lines.length], 2.6); if (n == 1) g.add(p, tegi); } });
        K.pind(-4.4, -6.9, 4.4, 9, 0); K.pind(-2.4, 9, 2.4, 13.6, 0);
        box(-4.6, -.2, -9, 4.6, 0, 9, 0x8a6644); box(-2.6, -.2, 9, 2.6, 0, 13.8, 0x8a6644); box(-1, .001, -6.6, 1, .012, 13.4, PUN);
        for (const s of [-1, 1]) { box(s * 4.4, 0, -9, s * 4.6, 7, 9.2, 0xf0e6cc, true); box(s * 2.4, 0, 9, s * 4.4, 7, 9.2, 0xf0e6cc, true); box(s * 2.4, 0, 9.2, s * 2.6, 4, 13.8, 0xf0e6cc, true); box(s * 4.39, 0, -7, s * 4.41, 1.1, 9, 0x6a8a9a); for (const z of [-4.4, .4, 5.2]) aken(s * 4.4, 2, z, -s * H2, 1.1, 3.2); }
        box(-4.6, 0, -9.2, 4.6, 7, -9, 0x3a4a7a, true); box(-2.6, 0, 13.6, 2.6, 4, 13.8, 0xf0e6cc, true); box(-2.6, 4, 9, 2.6, 4.2, 13.8, 0xe8dcc0);
        box(-4.6, 7, -9, 4.6, 7.15, 9, 0xe8dcc0); toru(0, -2.5, 6.9, 7, 2.2, 2.2, 0x2a4a8a, 16); toru(0, -2.5, 6.88, 6.9, .6, .6, KU, 12);
        for (let i = 0; i < 14; i++) { const a = i / 14 * PI * 2; box(Math.sin(a) * 1.6 - .05, 6.86, -2.5 + Math.cos(a) * 1.6 - .05, Math.sin(a) * 1.6 + .05, 6.9, -2.5 + Math.cos(a) * 1.6 + .05, KU); }
        box(-4.4, 0, -7.2, 4.4, .25, -6.6, KIVI); box(-4.4, .25, -7.2, 4.4, 5.2, -7, PUU); K.takista(-4.4, -1, -7.4, 4.4, 5, -6.6);
        for (const y of [.3, 2.7, 3.2, 5.1]) box(-4.4, y, -7.02, 4.4, y + .12, -6.92, KU);
        for (let i = 0; i < 4; i++) for (const s of [-1, 1]) if (i < 3) ikoon(K, (i * 2 + (s > 0 ? 1 : 0)) % 8, 1, s * (1.5 + i * 1.16), 1.52, -6.98);
        for (let i = 0; i < 9; i++) ikoon(K, (i + 2) % 8, .7, (i - 4) * .95, 4.15, -6.98);
        kaar(0, .3, -7, 0, 1.6, 3.1, KU, .06); for (const s of [-1, 1]) { ikoon(K, s > 0 ? 3 : 1, .45, s * .37, 2.1, -6.9); ikoon(K, s > 0 ? 5 : 6, .45, s * .37, 1.25, -6.9); } box(-.02, .3, -6.9, .02, 2.9, -6.88, TUME);
        rist(0, 5.3, -7, 1.3); ikoon(K, 0, 1.3, 0, 6.15, -8.95);
        const leek = [];
        for (const s of [-1, 1]) { const x = s * 2.4, z = -5.4; toru(x, z, 0, 1, .06, .05, KU, 8); toru(x, z, 1, 1.06, .38, .42, KU, 14); K.ring(x, z, .42, 0, 1.1); for (let i = 0; i < 9; i++) { const a = i * 2.4, r = .1 + (i % 3) * .1, cx = x + Math.sin(a) * r, cz = z + Math.cos(a) * r, h = .14 + (i % 4) * .04; box(cx - .012, 1.06, cz - .012, cx + .012, 1.06 + h, cz + .012, 0xe8c060); leek.push([cx, 1.09 + h, cz]); } }
        const tm = new T.MeshBasicMaterial({ color: 0xffd060 }); for (const [x, y, z] of leek) K.mesh(new T.ConeGeometry(.02, .07, 5), tm, x, y, z);
        box(-.35, 0, -4.6, .35, 1.05, -4.1, PUU, true); box(-.4, 1.05, -4.65, .4, 1.12, -4.05, PUN); geo(new T.BoxGeometry(.5, .04, .4), KU, 0, 1.16, -4.35);
        toru(0, -2.5, 4.6, 6.9, .015, .015, TUME, 5); toru(0, -2.5, 4.3, 4.6, .25, .6, KU, 12); for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2; box(Math.sin(a) * .56 - .02, 4.6, -2.5 + Math.cos(a) * .56 - .02, Math.sin(a) * .56 + .02, 4.85, -2.5 + Math.cos(a) * .56 + .02, 0xfff0b0); }
        for (const [s, z, i] of [[-1, -2.2, 2], [1, -2.2, 4], [-1, 3, 7], [1, 3, 6]]) { ikoon(K, i, .9, s * 4.36, 2.2, z, -s * H2); box(s * 4.3 - .1, 1.4, z - .5, s * 4.3 + .1, 1.46, z + .5, KU); box(s * 4.24 - .03, 1.46, z - .03, s * 4.24 + .03, 1.62, z + .03, 0xc03030); }
        for (const s of [-1, 1]) { box(s * 4.4, .42, 1, s * 3.9, .5, 7.6, PUU, true); for (const z of [1.2, 4.3, 7.4]) box(s * 4.3, 0, z, s * 4, .42, z + .1, PUU); K.iste(s * 4.1, 6, -s * H2, { h: .5 }); }
        box(1.1, 0, 10.6, 2.4, .95, 12.2, PUU, true); box(1.05, .95, 10.55, 2.45, 1.02, 12.25, VA); for (let i = 0; i < 12; i++) box(1.3 + (i % 3) * .25, 1.02, 10.8 + (i / 3 | 0) * .2, 1.34 + (i % 3) * .25, 1.05, 11 + (i / 3 | 0) * .2, 0xe8c060); box(1.4, 1.02, 11.8, 1.9, 1.2, 12.1, 0x5a3a20);
        pilt(K, 0, 432, 512, 80, 2.2, .34, 2.38, 1.9, 11.4, -H2);
        box(-4.4, 0, -6.2, -3.4, .2, -4.6, PUU); box(-4.1, .2, -5.6, -3.7, 1.2, -5.2, PUU, true); geo(new T.BoxGeometry(.5, .05, .55), VA, -3.9, 1.27, -5.4).rotation.z = -.35;
        const anna = K.inimene({ x: 1.9, z: 12.9, a: PI, nimi: 'küünlamüüja Anna', pose: 'seisab', look: { top: 0x3a3a52, hair: 0xd8d0c0, age: 72, female: 1 }, jutt: ['küünal on euro, mure jääb siia', 'siin seistakse, mitte ei istuta. pink on vanadele', 'sa oled kõhn. kas sa sööd v', 'auto pärast võib ka paluda. tasa', 'sule uks, küünlad kardavad tuult'] });
        const laul = K.inimene({ x: -3.4, z: -3.9, a: 2.4, nimi: 'laulja Niina', pose: 'seisab', look: { top: 0x4a3a5a, hair: 0x6a4a3a, age: 48, female: 1 }, jutt: ['harjutan pühapäevaks', 'meid on koorist kolm, kõlab nagu viis', 'võlv laulab kaasa'] });
        K.tegu({ id: 'kyynal', x: -2.4, z: -4.5, r: 1.1, label: 'Süüta küünal (1 €)', fn: () => { const g = G(); if (!g.maksa?.(1)) return g.say(anna, 'järgmine kord tood', 2.2); const n = o.ky = (o.ky || 0) + 1; g.say(g.P, ['vanaema eest', 'sõprade eest', 'Opeli eest. vaikselt', 'niisama. hea on'][(n - 1) % 4], 2.6); if (n == 1) g.add(40, 'süütasid küünla'); } });
        tegu('ikonostaas', 0, -5.9, 'Vaata ikooniseina', ['kuld läigib küünlavalgel', 'kõik vaatavad vastu. rahulikult', 'keskmised uksed on kinni. õige ka', 'seisad ja ei taha kuhugi'], 40, 'vaatasid ikooniseina', 1.1);
        tegu('rist', 1.2, -4.2, 'Seisa vaikselt', ['...', 'pea on korraks tühi. hea tunne', 'mõtlesid emale helistamise peale'], 30, 'seisid vaikuses', 1);
        tegu('koor', -2.7, -3.2, 'Kuula laulmist', ['ilus, kananahk', 'sõnadest aru ei saa, aga mõjub', 'ära kaasa ümise'], 40, 'kuulasid kirikulaulu', 1.2, g => { g.fx?.('choir'); g.say(laul, 'aa-aa-aamen', 2.6); });
        tegu('karp', -1.7, 11.4, 'Vaata korjanduskarpi', ['katuse jaoks', 'münt kolises. karp ei ole tühi', 'taskus oli nööp. jätsid endale'], 20, 'vaatasid korjanduskarpi', 1.2);
        box(-2.3, 0, 11.2, -1.9, 1, 11.6, PUU, true); box(-2.2, 1, 11.3, -2, 1.02, 11.5, TUME);
        K.uks(0, 13.1, PI, { to: null, label: 'Mine välja', w: 1.8 }); kaar(0, 0, 13.6, PI, 1.7, 3, PUU, .03);
        K.valgus(0, 4.2, -2.5, 0xffd9a0, 12, 16); K.valgus(0, 2.2, -5.4, 0xffc070, 7, 8); K.valgus(0, 3.2, 10, 0xffe0b0, 6, 9);
      } }
    }
  });
}
