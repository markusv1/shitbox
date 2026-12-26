// Peipsimaa muuseum Tihedal (Mustvee vallas): the old wooden school house with the lake people's kitchen, icon corner and onion loft, the long house next door with the lake life room, onion beds and a boat in the yard. Frame: the middle of the main house, +z to the road, +x south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X = 129027.3, Z = 66865.6;
  const SEIN = 0x9a5a3a, LAUD = 0xa86a44, VA = 0xf0ebdc, KATUS = 0x5a5e62, TUME = 0x2c3034, PUU = 0x7a5434, HELE = 0xc09a66, SIB = 0xc8762a, PUN = 0x8a2a4a, ROH = 0x4f8a34, SINI = 0x2f6a8a, KU = 0xc89c38, KIVI = 0x8e8a80;
  let PILT;
  const pildid = K => PILT ||= K.tex(512, 512, g => {
    const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, O = (c, x, y, rx, ry) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fill(); };
    ['PEIPSIMAA MUUSEUM', 'JÄRVE ELU TUBA', 'ivan-tšai ja keedusuhkur', 'SIBULAPEENAR, ÄRA TALLA'].forEach((t, i) => { F(i < 2 ? '#1f4a66' : '#e8d8a8', 0, i * 64, 512, 64); g.fillStyle = i < 2 ? '#f4f0e0' : '#4a2a10'; g.font = 'bold 40px Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, 256, i * 64 + 34, 490); });
    for (let i = 0; i < 4; i++) { const x = i * 128; F('#3a2410', x, 256, 128, 176); F('#c59a34', x + 8, 264, 112, 160); O('#f4dc8a', x + 64, 314, 32, 32); g.fillStyle = ['#7a2430', '#24466e', '#2e5a3c', '#6a3a5e'][i]; g.beginPath(); g.moveTo(x + 24, 424); g.quadraticCurveTo(x + 30, 340, x + 64, 336); g.quadraticCurveTo(x + 98, 340, x + 104, 424); g.fill(); O('#4a2a18', x + 64, 312, 18, 23); O('#d9a878', x + 64, 318, 13, 18); F('#3a2416', x + 56, 314, 5, 2); F('#3a2416', x + 68, 314, 5, 2); }
    F('#d8cfa8', 0, 432, 512, 80); g.fillStyle = '#5a92b8'; g.beginPath(); g.moveTo(150, 436); g.bezierCurveTo(330, 420, 380, 480, 300, 488); g.lineTo(270, 470); g.lineTo(250, 508); g.bezierCurveTo(180, 520, 210, 476, 240, 466); g.bezierCurveTo(130, 480, 120, 446, 150, 436); g.fill(); g.fillStyle = '#4a2a10'; g.font = '18px Georgia,serif'; g.fillText('Mustvee', 90, 455); g.fillText('Tiheda', 100, 440); g.fillText('PEIPSI', 280, 450); O('#a02820', 146, 444, 5, 5);
  });
  const vahend = K => {
    const M = c => K.mat(c);
    const box = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, M(c), s);
    const geo = (g, c, x, y, z, ry = 0, rz = 0, rx = 0) => { const m = K.mesh(g, M(c), x, y, z); m.rotation.set(rx, ry, rz, 'YXZ'); return m; };
    const toru = (x, z, y0, y1, r0, r1, c, n = 10) => geo(new T.CylinderGeometry(r1, r0, y1 - y0, n), c, x, (y0 + y1) / 2, z);
    const SG = new T.SphereGeometry(.085, 7, 5), sibul = (x, y, z, c = SIB) => { geo(SG, c, x, y, z).scale.y = .85; };
    const vanik = (x, y, z, c = SIB) => { toru(x, z, y - .75, y, .012, .012, 0xc8b060, 4); for (let j = 0; j < 6; j++) sibul(x + (j % 2 ? .06 : -.06), y - .14 - j * .11, z, c); };
    const kala = (x, y, z, ry = 0, rz = 0, s = 1) => { geo(new T.SphereGeometry(.09 * s, 7, 5).scale(.5, 3, 1), 0xb89040, x, y, z, ry, rz); geo(new T.ConeGeometry(.09 * s, .14 * s, 4).scale(.4, 1, 1), 0x8a5a1e, x + Math.sin(rz) * .33 * s * Math.cos(ry), y - Math.cos(rz) * .33 * s, z - Math.sin(rz) * .33 * s * Math.sin(ry), ry, rz); };
    const pilt = (x0, y0, w, h, W, H, x, y, z, a = 0) => { const q = new T.PlaneGeometry(W, H), uv = q.attributes.uv; for (let i = 0; i < 4; i++) uv.setXY(i, (x0 + uv.getX(i) * w) / 512, 1 - (y0 + (1 - uv.getY(i)) * h) / 512); const m = K.mesh(q, pildid(K), x, y, z); m.rotation.y = a; };
    const aken = (x, y, z, a, w = 1.1, h = 1.6) => { const s = Math.sin(a), c = Math.cos(a), q = (W, H, col, d, dy = 0) => geo(new T.BoxGeometry(W, H, .04), col, x + s * d, y + h / 2 + dy, z + c * d, a); q(w + .28, h + .28, VA, .01); q(w, h, TUME, .03); q(.06, h, VA, .05); q(w, .06, VA, .05, h * .18); q(w + .4, .12, VA, .03, h / 2 + .24); };
    const viil = (x0, x1, z0, z1, y, h, c, ots) => { const zm = (z0 + z1) / 2, w = (z1 - z0) / 2, L = Math.hypot(w, h) + .35, t = Math.atan2(h, w);
      for (const s of [-1, 1]) geo(new T.BoxGeometry(x1 - x0 + .6, .14, L), c, (x0 + x1) / 2, y + h / 2 + .02, zm + s * w / 2 * 1.03, 0, 0, s * t);
      const sh = new T.Shape([new T.Vector2(-w, 0), new T.Vector2(w, 0), new T.Vector2(0, h)]); geo(new T.ShapeGeometry(sh), ots, x1 - .01, y, zm, H2); geo(new T.ShapeGeometry(sh), ots, x0 + .01, y, zm, -H2); };
    const tegu = (id, x, z, y, label, lines, p, tegi, r = 1.2, fx) => K.tegu({ id, x, z, y, r, label, fn: () => { const g = K.G, n = K.o[id] = (K.o[id] || 0) + 1; fx?.(g, n); g.say(g.P, lines[(n - 1) % lines.length], 2.6); if (n == 1) g.add(p, tegi); } });
    return { M, box, geo, toru, sibul, vanik, kala, pilt, aken, viil, tegu };
  };
  const lootsik = (V, x, y, z, a, c) => { const { geo } = V, s = new T.Shape([[-.75, -2.2], [.75, -2.2], [.85, .6], [0, 2.6], [-.85, .6]].map(p => new T.Vector2(...p))), kere = (k, d, y0, col) => { const g = new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }); g.scale(k, k, 1); g.rotateX(H2); geo(g, col, x, y + y0 + d, z, a); };
    kere(1, .5, 0, c); kere(1.05, .08, .5, VA); kere(.82, .02, .59, 0x5a4630); for (const q of [-1, .5]) geo(new T.BoxGeometry(1.45, .06, .28), HELE, x + Math.sin(a) * q, y + .66, z + Math.cos(a) * q, a); };

  Koht({
    id: 'mustvee_peipsimaa', nimi: 'Peipsimaa muuseum', x: X, z: Z, a: -1.107, r: 55, kaugus: 420, etak: [522859, 522861], takso: [129012.8, 66873.2, 0.48],
    valis(K) {
      const V = vahend(K), { box, geo, toru, sibul, pilt, aken, viil, tegu, kala } = V, o = K.o, G = () => K.G;
      const maa = (x, z) => { const W = K.G?.W; return W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0; };
      box(-9.5, -.8, -6.1, 9.5, 4.2, 6.1, SEIN); box(-9.6, -.8, -6.2, 9.6, .45, 6.2, KIVI); viil(-9.5, 9.5, -6.1, 6.1, 4.2, 4.2, KATUS, LAUD);
      for (let x = -9.4; x <= 9.4; x += 1.34) for (const z of [-6.13, 6.13]) box(x - .04, .45, z - .02, x + .04, 4.1, z + .02, LAUD);
      for (const s of [-1, 1]) { box(s * 9.5 - .1, .4, -6.2, s * 9.5 + .1, 4.2, -6, VA); box(s * 9.5 - .1, .4, 6, s * 9.5 + .1, 4.2, 6.2, VA); for (const z of [-3, 0, 3]) aken(s * 9.5, 1.3, z, s * H2); aken(s * 9.5, 5, 0, s * H2, 1, 1.2); box(s * 4 - .35, 6.4, -.35, s * 4 + .35, 9.3, .35, 0x8a3a2a); }
      for (const x of [-7.4, -5, -2.6, 2.6, 5, 7.4]) { aken(x, 1.3, 6.1, 0); aken(x, 1.3, -6.1, PI); }
      box(-2, -.8, -10.8, 5, 3, -6.1, SEIN); geo(new T.BoxGeometry(7.4, .14, 5.2), KATUS, 1.5, 3.3, -8.5, 0, 0, -.14);
      K.takista(-9.6, -2, -6.2, 9.6, 5, 6.2); K.takista(-2, -2, -10.8, 5, 4, -6.1);
      box(-1, 0, 6.1, 1, 2.75, 6.18, VA); box(-.75, 0, 6.15, .75, 2.5, 6.22, 0x3a5a4a); box(.45, 1.1, 6.22, .55, 1.2, 6.27, KU); box(-1.5, -.6, 6.2, 1.5, .08, 7.6, PUU);
      for (const s of [-1, 1]) box(s * 1.35 - .07, 0, 7.4, s * 1.35 + .07, 2.9, 7.54, VA, true); viil(-1.7, 1.7, 6.1, 7.7, 2.9, .7, KATUS, VA);
      pilt(0, 0, 512, 64, 4.4, .55, 0, 3.75, 7.75);
      K.uks(0, 6.3, 0, { to: 'maja', label: 'Mine muuseumi', w: 1.5 });
      { const h = maa(27, -18);
        box(14.5, h - .8, -22.2, 41, h + 3.3, -15.3, 0x8a7a66); viil(14.5, 41, -22.2, -15.3, h + 3.3, 2.4, 0x4a4440, 0x8a7a66); K.takista(14.5, h - 2, -22.2, 41, h + 4, -15.3);
        for (const x of [17, 25, 29, 33, 37]) aken(x, h + 1.1, -15.3, 0, 1, 1.3);
        box(20.4, h, -15.3, 22, h + 2.5, -15.22, VA); box(20.55, h, -15.24, 21.85, h + 2.35, -15.18, SINI); pilt(0, 64, 512, 64, 3.4, .43, 21.2, h + 2.9, -15.2);
        K.uks(21.2, -15.1, 0, { to: 'jarv', label: 'Mine järve elu tuppa', w: 1.4, y: h });
        for (const x of [24, 26.6]) box(x, h - .4, -13.4, x + .09, h + 2, -13.31, TUME, true); box(24, h + 1.9, -13.4, 26.7, h + 1.96, -13.33, TUME);
        for (let i = 0; i <= 16; i++) box(24 + i * .166, h + .5, -13.37, 24.012 + i * .166, h + 1.9, -13.35, 0x5a7a6a); for (let j = 0; j < 4; j++) box(24, h + .7 + j * .34, -13.37, 26.7, h + .715 + j * .34, -13.35, 0x5a7a6a);
        tegu('vork', 25.3, -12, h, 'Katsu võrku', ['sõrm läks silmast läbi', 'lõhnab järve järgi veel', 'auk on sees. kala teadis'], 20, 'katsusid õues võrku'); }
      for (const x0 of [4, 6.2, 8.4]) { const h = maa(x0 + .6, 10); box(x0, h - .3, 7.6, x0 + 1.3, h + .14, 12.4, 0x4a3420); for (let i = 0; i < 24; i++) { const x = x0 + .3 + (i % 3) * .35, z = 7.9 + (i / 3 | 0) * .58; sibul(x, h + .17, z, x0 == 6.2 ? PUN : SIB); for (const t of [-.3, .25]) geo(new T.ConeGeometry(.025, .45, 4), ROH, x + t * .15, h + .42, z, 0, -t); } K.takista(x0, h - .3, 7.6, x0 + 1.3, h + .2, 12.4); }
      { const h = maa(7, 13); for (const x of [5.4, 8.6]) box(x, h - .3, 13, x + .07, h + 1, 13.07, PUU); pilt(0, 192, 512, 64, 3.4, .43, 7.03, h + .85, 13.09);
        const eit = K.inimene({ x: 3, z: 10.4, y: maa(3, 10.4), a: .9, nimi: 'peenramemm Fevronia', pose: 'tootab', look: { top: 0x4a6a3a, hair: 0xd0ccc0, age: 69, female: 1 }, jutt: ['peenar on kitsas ja kõrge, nii õpetas ema', 'sibul tahab tuhka ja rahu', 'ära astu sinna!', 'sügisel põimin vanikud', 'siin kandis on sibul raha'] });
        K.tegu({ id: 'sibul', x: 7, z: 14.2, y: h, r: 1.4, label: 'Tõmba sibul üles', fn: () => { const g = G(), n = o.tomba = (o.tomba || 0) + 1; g.say(g.P, ['tuli koos pool peenraga', 'ilus suur!', 'see oli tulp. vabandust'][(n - 1) % 3], 2.4); g.say(eit, ['ettevaatlikult!', 'no näed, oskad', 'MINU TULBID'][(n - 1) % 3], 2.4); if (n == 1) g.add(40, 'tõmbasid Peipsi sibula'); } }); }
      { const h = maa(-7, 10.5); lootsik(V, -7, h + .25, 10.5, H2 + .08, SINI); for (const x of [-8.2, -5.8]) box(x, h - .3, 10, x + .2, h + .28, 11, PUU); K.takista(-9.2, h - .3, 9.6, -4.4, h + .8, 11.4);
        tegu('paat', -7, 12.4, h, 'Koputa paadile', ['tõrvatud. peab vett. vist', 'aerusid ei ole, keegi on targem', 'sellega mindi tinti püüdma'], 20, 'koputasid vana paati'); }
      { const h = maa(-3, 14); for (const x of [-4.9, -1.1]) box(x - .06, h - .4, 14, x + .06, h + 2.1, 14.12, PUU, true); pilt(0, 0, 512, 64, 3.9, .49, -3, h + 1.75, 14.14); pilt(0, 0, 512, 64, 3.9, .49, -3, h + 1.75, 13.98, PI); pilt(0, 432, 512, 80, 3.2, .5, -3, h + 1.2, 14.08);
        tegu('kaart', -3, 15.2, h, 'Vaata järve kaarti', ['Peipsi on suur. tõesti suur', 'oled selle punase täpi juures', 'kala ei näita kaardil'], 20, 'vaatasid Peipsi kaarti'); }
    },
    sees: {
      maja: { h: 4.4, valgus: { taevas: 0xfff0d8, maa: 0x8a6a48 }, tee(K) {
        const V = vahend(K), { box, geo, toru, sibul, vanik, pilt, aken, tegu } = V, o = K.o, G = () => K.G;
        K.pind(-9.1, -5.7, 9.1, 5.7, 0); box(-9.3, -.2, -5.9, 9.3, 0, 5.9, 0x96704a);
        for (const s of [-1, 1]) { box(s * 9.1, 0, -5.9, s * 9.3, 3.6, 5.9, 0xe8dcc0, true); box(-9.3, 0, s * 5.7, 9.3, 3.6, s * 5.9, 0xe8dcc0, true); for (const z of [-3, 0, 3]) aken(s * 9.1, 1.2, z, -s * H2); }
        for (const x of [-6.4, -3.6, 3.6, 6.4]) aken(x, 1.2, 5.7, PI);
        box(-9.3, 3.6, -5.9, 9.3, 3.75, 5.9, 0xc8a878); for (let x = -8; x <= 8; x += 2.67) box(x, 3.42, -5.7, x + .18, 3.6, 5.7, PUU);
        K.sein(-3, -5.7, -3, 5.7, { h: 3.6, t: .14, m: K.mat(0xd8c49c), uks: [[7, 1.8]] }); K.sein(3.2, -5.7, 3.2, 5.7, { h: 3.6, t: .14, m: K.mat(0xd8c49c), uks: [[7, 1.8]] });
        box(1, 0, .4, 2.6, .95, 1.1, PUU, true); box(.95, .95, .35, 2.65, 1.02, 1.15, HELE);
        for (let i = 0; i < 5; i++) { box(1.15 + i * .2, 1.02, .55, 1.3 + i * .2, 1.24, .7, i % 2 ? 0x6a3a6a : 0x3a6a4a); } for (let i = 0; i < 6; i++) box(1.2 + i * .2, 1.02, .85, 1.34 + i * .2, 1.12, 1, VA);
        pilt(0, 128, 512, 64, 2.8, .35, 1.8, 2.3, -5.66); box(.4, 0, -5.7, 3, 1.1, -5.1, PUU, true); for (let i = 0; i < 9; i++) toru(.6 + i * .27, -5.4, 1.1, 1.36, .09, .09, i % 3 ? 0x8a9a5a : 0xc87840, 8);
        for (let i = 0; i < 12; i++) vanik(-2.7 + i * .46, 3.45, -5.5, i % 4 == 2 ? PUN : SIB);
        const giid = K.inimene({ x: 1.8, z: -.3, a: 0, nimi: 'giid Tamara', pose: 'seisab', look: { top: 0x8a2a3a, hair: 0x5a3a20, age: 46, female: 1 }, jutt: ['tere, köök on vasakul, töötuba paremal', 'järve elu tuba on naabermajas', 'eksponaate võib katsuda, kui ma ei näe', 'järv toidab, peenar varustab', 'vanausulised, eestlased, venelased: kõik söövad kala'] });
        const ost = (id, x, z, label, hind, utle, p, tegi) => K.tegu({ id, x, z, r: 1.1, label, fn: () => { const g = G(); if (!g.maksa?.(hind)) return g.say(giid, 'raha on otsas v', 2.2); g.fx?.('gulp'); g.say(g.P, utle, 2.4); if (!o[id]) { o[id] = 1; g.add(p, tegi); } } });
        ost('tsai', 1.4, 1.9, 'Joo ivan-tšaid (2 €)', 2, 'maitseb nagu heinamaa', 30, 'jõid ivan-tšaid');
        ost('suhkur', 2.5, 1.9, 'Osta keedusuhkrut (1 €)', 1, 'hammas ütles krõks', 20, 'imesid keedusuhkrut');
        K.uks(0, 5.2, PI, { to: null, label: 'Mine välja', w: 1.4 }); box(-.75, 0, 5.66, .75, 2.5, 5.7, 0x3a5a4a);
        box(-9.1, 0, -5.7, -6.9, 1.4, -3.6, VA, true); box(-9.1, 1.4, -5.7, -7.4, 3.6, -4.4, VA, true); box(-6.92, .5, -5, -6.88, 1.05, -4.3, TUME); for (let i = 0; i < 3; i++) toru(-7.4, -4.1 + i * .02 - i * .3, 1.4, 1.62, .12, .15, TUME, 10); box(-9, 1.4, -4.4, -7.7, 1.55, -3.7, 0x8a3a3a);
        tegu('ahi', -6.2, -4.4, 0, 'Koe end ahju juures', ['selg soe, jalad soojad', 'ahju peal magaks kevadeni', 'haiseb leiva järele'], 20, 'soojendasid end vene ahju juures');
        box(-7.6, .72, 1.6, -5.6, .8, 2.9, VA, true); for (const x of [-7.5, -5.8]) for (const z of [1.7, 2.7]) box(x, 0, z, x + .1, .72, z + .1, PUU);
        toru(-6.6, 2.2, .8, .9, .12, .08, KU); toru(-6.6, 2.2, .9, 1.3, .19, .19, KU, 14); toru(-6.6, 2.2, 1.3, 1.45, .19, .05, KU, 14); for (const [x, z] of [[-7.2, 1.9], [-6, 2.5], [-6.1, 1.85]]) toru(x, z, .8, .92, .05, .06, VA, 8);
        for (const z of [1, 3.5]) { box(-7.6, .42, z - .18, -5.6, .48, z + .18, HELE, true); K.iste(-6.6, z, z < 2 ? 0 : PI, { h: .48 }); }
        box(-9.1, 2.3, 4.6, -8, 2.36, 5.7, PUU); pilt(0, 256, 128, 176, .55, .75, -8.95, 2.76, 5.1, H2); pilt(128, 256, 128, 176, .45, .62, -8.4, 2.68, 5.64, PI); box(-9.05, 3.15, 4.5, -8.95, 3.3, 5.7, VA); box(-9.05, 2.2, 4.55, -8.98, 3.15, 4.75, 0xb83a30); toru(-8.6, 5.25, 2.36, 2.5, .05, .07, 0x8a2420, 8);
        box(-9.1, 0, -.9, -8.2, .5, 1, PUU, true); box(-9.1, .5, -.85, -8.25, .7, .95, 0x6a4a8a); box(-9.05, .7, -.75, -8.4, .9, -.35, VA);
        const kokk = K.inimene({ x: -5, z: -3.6, a: .9, nimi: 'perenaine Agafja', pose: 'seisab', look: { top: 0x2a5a6a, hair: 0xc8bca8, age: 63, female: 1 }, jutt: ['ahi köeb, kala küpseb', 'sibulapirukas tahab palju sibulat ja veel', 'ikoonid on nurgas, ära sinna mütsiga mine', 'samovar on vanem kui mina ja töötab paremini'] });
        tegu('pirukas', -5.3, -2.4, 0, 'Maitse sibulapirukat', ['soe! sibul magus', 'teine tükk läks ka', 'retsepti ta ei anna'], 40, 'maitsesid muuseumi sibulapirukat', 1.1, g => g.fx?.('gulp'));
        tegu('ikoon', -7.7, 4.4, 0, 'Vaata ikooninurka', ['rätik ümber, lamp ees', 'vaikne nurk', 'vanaemal oli ka midagi sellist'], 20, 'vaatasid ikooninurka');
        box(5.4, .75, -5.3, 7.8, .82, -4.2, HELE, true); for (const x of [5.5, 7.6]) box(x, 0, -5.2, x + .1, .75, -4.3, PUU); geo(new T.BoxGeometry(.55, .72, .05), PUU, 6.1, 1.2, -4.9, 0, 0, -.3); pilt(256, 256, 128, 176, .42, .58, 6.1, 1.21, -4.86); for (let i = 0; i < 6; i++) toru(6.8 + (i % 3) * .22, -4.9 + (i / 3 | 0) * .25, .82, .92, .07, .08, [0xb83a30, 0x2a5a9a, 0xd8b030, 0x3a7a4a, VA, 0x5a2a1a][i], 8);
        for (let i = 0; i < 4; i++) pilt(i * 128, 256, 128, 176, .7, .96, 4.6 + i * 1.15, 2.2, -5.66);
        tegu('maali', 6.4, -3.4, 0, 'Maali ikoonile üks joon', ['käsi väriseb. meister ohkab', 'kuldne joon, peaaegu sirge', 'värv on munakollasest. ära söö'], 40, 'proovisid ikoonimaali', 1.1);
        box(4.6, .7, 2.2, 6.8, .78, 3.4, PUU, true); for (const x of [4.7, 6.6]) box(x, 0, 2.3, x + .1, .7, 3.3, PUU); for (let i = 0; i < 16; i++) sibul(4.9 + (i % 5) * .3 + (i % 2) * .07, .86, 2.5 + (i % 3) * .3, i % 5 == 3 ? PUN : SIB); for (let i = 0; i < 9; i++) vanik(3.9 + i * .55, 3.4, 5.4);
        for (const [x, z] of [[8.2, -1], [8.4, .2], [7.9, .9]]) { toru(x, z, 0, .55, .42, .34, 0xc8b88a); for (let i = 0; i < 7; i++) sibul(x + Math.sin(i * 2.4) * .06 * Math.sqrt(i), .6, z + Math.cos(i * 2.4) * .06 * Math.sqrt(i)); K.ring(x, z, .4, 0, .6); }
        box(4.8, .42, 3.8, 6.6, .48, 4.2, HELE); K.iste(5.7, 4, PI, { h: .48 });
        const punuja = K.inimene({ x: 7.4, z: 2.8, a: -H2, nimi: 'punuja Irina', pose: 'tootab', look: { top: 0x7a5a2a, hair: 0x3a2a1a, age: 38, female: 1 }, jutt: ['õlg, sibul, keerd, sibul', 'sada vanikut sügise jooksul', 'näpud mäletavad ise', 'lõdva vaniku puhul kukub sibul pähe'] });
        tegu('punu', 5.7, 1.3, 0, 'Põimi sibulavanik', ['kaks kukkus maha', 'juba on vaniku moodi', 'irina tegi sinu ajal viis'], 50, 'põimisid sibulavaniku', 1.1, g => g.say(punuja, 'tihedamalt!', 2));
        K.valgus(-6, 2.9, 0, 0xffd9a0, 8, 11); K.valgus(0, 3, 0, 0xfff0d0, 8, 11); K.valgus(6, 2.9, 0, 0xffe8c4, 8, 11);
      } },
      jarv: { h: 4, valgus: { taevas: 0xe8f0f0, maa: 0x6a5a48 }, tee(K) {
        const V = vahend(K), { box, geo, toru, pilt, aken, kala, tegu } = V, o = K.o, G = () => K.G, W = K.G?.W, h = W?.ground ? W.ground(...K.linna(27, -18)) - K.g.position.y : 0;
        K.pind(15, -21.7, 33, -15.7, h); box(14.8, h - .2, -21.9, 33.2, h, -15.5, 0x8a7050);
        box(14.8, h, -21.9, 33.2, h + 3.3, -21.7, 0x9ab4b8, true); box(14.8, h, -15.7, 33.2, h + 3.3, -15.5, 0xd8ccb0, true); box(14.8, h, -21.7, 15, h + 3.3, -15.7, 0xd8ccb0, true); box(33, h, -21.7, 33.2, h + 3.3, -15.7, 0xd8ccb0, true);
        box(14.8, h + 3.3, -21.9, 33.2, h + 3.45, -15.5, 0xb89870); for (let x = 17; x < 33; x += 3) box(x, h + 3.12, -21.7, x + .18, h + 3.3, -15.7, PUU);
        for (const x of [17, 25, 29]) aken(x, h + 1.1, -15.7, PI, 1, 1.3);
        K.uks(21.2, -16.2, PI, { to: null, label: 'Mine välja', w: 1.4, y: h }); box(20.5, h, -15.74, 21.9, h + 2.4, -15.7, SINI);
        lootsik(V, 25, h + .02, -19.6, H2, 0x3a5a4a); K.takista(22.6, h, -20.6, 27.7, h + .7, -18.7); for (const q of [-.35, .35]) geo(new T.CylinderGeometry(.035, .035, 3.4, 6), HELE, 25, h + .72, -19.6 + q, .12 * q, H2);
        for (let i = 0; i <= 30; i++) box(16 + i * .2, h + 1, -21.69, 16.012 + i * .2, h + 2.9, -21.67, 0x4a6a5a); for (let j = 0; j < 7; j++) box(16, h + 1.1 + j * .29, -21.69, 22, h + 1.112 + j * .29, -21.67, 0x4a6a5a); for (let i = 0; i < 8; i++) geo(new T.SphereGeometry(.1, 7, 5), 0xd86a2a, 16.3 + i * .78, h + 2.92, -21.6);
        box(27.6, h + 2.3, -21.6, 31.6, h + 2.36, -21.54, TUME); for (let i = 0; i < 12; i++) kala(27.9 + i * .31, h + 1.92, -21.57);
        pilt(0, 432, 512, 80, 3.6, .56, 30, h + 1.4, -21.67);
        box(32, h, -18.6, 32.8, h + .16, -17, 0x8a5a30); for (const z of [-18.5, -17.15]) box(31.6, h + .16, z, 32.8, h + .2, z + .08, 0x3a3a3a); box(32.1, h + .2, -18.3, 32.7, h + .55, -17.8, 0x5a7a8a); toru(32.5, -17.4, h + .16, h + .8, .03, .03, TUME, 6); geo(new T.TorusGeometry(.2, .03, 5, 12), 0x8a8a90, 32.5, h + .85, -17.4, H2); K.takista(31.6, h, -18.6, 32.8, h + .6, -17);
        for (const [x, z] of [[16, -20.6], [16.9, -21], [15.8, -19.6]]) { toru(x, z, h, h + .85, .36, .36, PUU, 12); for (const y of [.15, .65]) toru(x, z, h + y, h + y + .06, .37, .37, TUME, 12); K.ring(x, z, .38, h, h + .85); }
        for (let i = 0; i < 5; i++) kala(15.75 + i * .09, h + .9, -19.75 + (i % 2) * .2, i, H2, .7);
        box(28.6, h + .72, -18.2, 30, h + .8, -17.2, HELE, true); box(29.2, h, -17.8, 29.4, h + .72, -17.6, PUU); toru(29, -17.7, h + .8, h + 1.05, .18, .2, TUME, 10); for (const z of [-18.7, -16.7]) { toru(29.3, z, h, h + .46, .2, .22, PUU); K.iste(29.3, z, z < -17.7 ? 0 : PI, { h: .46, y: h }); }
        const kalur = K.inimene({ x: 18.6, z: -20.2, y: h, a: .4, nimi: 'kalur Prokofi', pose: 'seisab', look: { top: 0x9a8a2a, hair: 0xa8a8a0, age: 67 }, jutt: ['järv andis, mees võttis, naine müüs', 'talvel saan käru ja koeraga jääle', 'tint lõhnab värske kurgi järele', 'võrku parandan õhtul, valetan sinna juurde', 'see paat on näinud suuremat lainet kui sina'] });
        tegu('aerud', 25, -18, h, 'Istu paati ja sõua', ['sõuad kuival maal. edeneb halvasti', 'HEI-HOI', 'kalur vaatab ja ei ütle midagi'], 30, 'sõudsid muuseumis', 1.3);
        tegu('jaa', 31, -17.6, h, 'Proovi jääpuuri', ['põrandasse ei puuri!', 'raske nagu päris', 'talvel näeks, mis mees sa oled'], 20, 'katsusid jääpuuri', 1.1, g => g.say(kalur, 'ainult jääl!', 2));
        tegu('kuivkala', 29.6, -20.6, h, 'Näksi kuivatatud kala', ['soolane nagu meri, mida pole', 'luu hammaste vahel', 'õlu puudub. kahju'], 30, 'näksisid kuivatatud tinti', 1.1);
        tegu('vork2', 19, -20.6, h, 'Paranda võrku', ['sõlmisid oma näpu sisse', 'üks silm parandatud, tuhat veel', 'kalur parandas sinu paranduse'], 30, 'parandasid võrku', 1.1);
        K.tegu({ id: 'pits', x: 29, z: -18.9, y: h, r: 1, label: 'Kuula kalajutte', fn: () => { const g = G(), n = o.jutt = (o.jutt || 0) + 1; g.say(kalur, ['haug oli nii suur, et paat jäi väikseks', 'kord püüdsin vankriratta. sõi ka', 'udus sõudsin terve öö. olin kai küljes'][(n - 1) % 3], 3); if (n == 1) g.add(30, 'kuulasid kalajutte'); } });
        K.valgus(20, h + 2.8, -18.7, 0xfff0d0, 9, 12); K.valgus(28, h + 2.8, -18.7, 0xfff0d0, 9, 12);
      } }
    }
  });
}
