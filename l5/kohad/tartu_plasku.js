// Plasku: the Emajõe business centre (1999) in Tartu, a flat round-sided glass tower like a hip flask with a neck and a cap on top, on its low base; inside a lobby with a lift and a bar high up. Frame: the middle of the tower, +z west.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X = 117728, Z = 113838, A = -H2, TU = 0x24282e, HO = 0xc8d0d6, KL = 0x4a7a9a, YY = 38;
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    return { kolm, nel,
      sein(m, x0, z0, x1, z1, y0, y1, u) { nel(m, [x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0], u); },
      rida(m, x0, z0, x1, z1, y0, y1, u, lai = 4) { const n = Math.max(1, Math.round(Math.hypot(x1 - x0, z1 - z0) / lai)), dx = (x1 - x0) / n, dz = (z1 - z0) / n; for (let i = 0; i < n; i++) this.sein(m, x0 + dx * i, z0 + dz * i, x0 + dx * (i + 1), z0 + dz * (i + 1), y0, y1, u); },
      kast(m, x0, y0, z0, x1, y1, z1) { this.sein(m, x0, z1, x1, z1, y0, y1); this.sein(m, x1, z0, x0, z0, y0, y1); this.sein(m, x1, z1, x1, z0, y0, y1); this.sein(m, x0, z0, x0, z1, y0, y1); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      kere(m, pts, y0, y1, u, lai) { pts.forEach(([x, z], i) => { const [a, b] = pts[(i + 1) % pts.length]; this.rida(m, x, z, a, b, y0, y1, u, lai); }); },
      lagi(m, pts, y, alla) { for (const t of T.ShapeUtils.triangulateShape(pts.map(([x, z]) => new T.Vector2(x, z)), [])) { let [a, b, c] = t.map(i => [pts[i][0], y, pts[i][1]]); if (((b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]) < 0) != !!alla) [b, c] = [c, b]; kolm(m, a, b, c); } },
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } B.clear(); }
    };
  };
  const cell = (x, y, w, h) => { const a = (x + 1) / 512, b = (x + w - 1) / 512, c = 1 - (y + h - 1) / 512, d = 1 - (y + 1) / 512; return [[a, c], [b, c], [b, d], [a, d]]; };
  const piirid = (K, pts, y0, y1) => pts.forEach(([x, z], i) => { const [a, b] = pts[(i + 1) % pts.length], l = Math.hypot(a - x, b - z); if (l > .05) K.kastR((x + a) / 2, (z + b) / 2, Math.atan2(-(b - z), a - x), l / 2, .15, y0, y1, null); });
  const joonis = (g) => ({ F(c, x, y, w, h) { g.fillStyle = c; g.fillRect(x, y, w, h); }, t(q, x, y, px, c, w = 500) { g.fillStyle = c; g.font = `${px}px "Lilita One","Arial Black",sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, x, y, w); } });
  const OUT = [[117717, 113863.8], [117716.3, 113863.5], [117715.8, 113862.5], [117715.3, 113859.3], [117714.5, 113811.5], [117772.8, 113818.8], [117751.8, 113836.8]].map(([x, z]) => [z - Z, X - x]);
  if (OUT.reduce((s, [x, z], i) => { const [u, v] = OUT[(i + 1) % OUT.length]; return s + x * v - u * z; }, 0) > 0) OUT.reverse();
  const ovaal = (a, b, n = 24) => Array.from({ length: n }, (_, i) => { const t = i / n * PI * 2, s = Math.sin(t), c = Math.cos(t), f = v => Math.sign(v) * Math.abs(v) ** .65; return [a * f(s), b * f(c)]; });
  const C = { torn: cell(0, 0, 128, 128), alus: cell(128, 0, 128, 128), uks: cell(256, 0, 128, 128), silt: cell(0, 128, 512, 96), tahvel: cell(0, 224, 256, 160), menyy: cell(256, 224, 256, 160) };
  let PILT;
  const pildid = K => PILT ||= K.tex(512, 512, g => {
    const { F, t } = joonis(g);
    F('#4a7a9a', 0, 0, 128, 128); F('#8ab4cc', 0, 0, 128, 44); F('#c8d0d6', 0, 118, 128, 10); for (let x = 0; x < 128; x += 32) F('#a8bcc8', x, 0, 3, 128);
    F('#2a3440', 128, 0, 128, 128); F('#6a94ac', 134, 14, 116, 114); for (let x = 134; x < 250; x += 29) F('#c8d0d6', x, 14, 3, 114); F('#c8d0d6', 128, 0, 128, 14);
    F('#2a2c30', 256, 0, 128, 128); F('#9fc4d8', 262, 8, 116, 120); F('#2a2c30', 318, 8, 4, 120); F('#eee', 308, 66, 6, 24); F('#eee', 326, 66, 6, 24);
    F('#14324e', 0, 128, 512, 96); t('PLASKU', 256, 180, 66, '#fff', 480);
    F('#101820', 0, 224, 256, 160); t('KORRUSED', 128, 244, 24, '#ffd23a'); ['13  taevabaar', '8  raamatupidajad', '5  keegi helistab', '2  hambaarst vist', '1  sina oled siin'].forEach((q, i) => t(q, 128, 276 + i * 24, 19, '#e8f0f8', 240));
    F('#101018', 256, 224, 256, 160); t('TAEVABAAR', 384, 246, 28, '#8ae8f8'); ['õlu  5 €', 'kõrgusekartus  tasuta', 'pähklid  2 €'].forEach((q, i) => t(q, 384, 286 + i * 30, 22, '#fff', 240));
  });
  const kere = (K, P, M, lahe) => {
    const m = c => lahe ? M : K.mat(c), u = c => lahe ? C[c] : undefined, lai = v => lahe ? v : 99, n = lahe ? 28 : 12;
    P.kere(m(0x5a7a8a), OUT, -2.5, 4, u('alus'), lai(5)); P.kere(m(0x5a7a8a), OUT, 4, 8, u('alus'), lai(5)); P.kere(K.mat(HO), OUT, 8, 8.6, undefined, 99); P.lagi(0x70767c, OUT, 8.4);
    const riba = (y0, y1, a0, b0, a1, b1, mt, uv) => { const p = ovaal(a0, b0, n), q = ovaal(a1, b1, n); p.forEach(([x, z], i) => { const j = (i + 1) % n; P.nel(mt, [x, y0, z], [p[j][0], y0, p[j][1]], [q[j][0], y1, q[j][1]], [q[i][0], y1, q[i][1]], uv); }); };
    for (let y = 8.4; y < 43.9; y += lahe ? 3.55 : 35.6) { const h = Math.min(44, y + (lahe ? 3.55 : 35.6)); riba(y, h, 14, 8, 14, 8, m(KL), u('torn')); }
    riba(44, 46, 14, 8, 12, 7, m(KL), u('torn')); riba(46, 47.6, 12, 7, 7, 4.6, K.mat(HO)); riba(47.6, 48.6, 7, 4.6, 2.6, 2.4, K.mat(HO));
    riba(48.6, 51, 2.3, 2.3, 2.3, 2.3, K.mat(KL)); riba(51, 51.3, 3, 3, 3, 3, K.mat(TU)); riba(51.3, 53, 2.8, 2.8, 2.8, 2.8, K.mat(TU)); P.lagi(TU, ovaal(2.8, 2.8, n), 53); P.lagi(TU, ovaal(3, 3, n), 51.3);
    for (const s of [-1, 1]) P.kast(HO, s * 14 - .25, 8.4, -.6, s * 14 + .25, 44, .6);
  };

  Koht({
    id: 'tartu_plasku', nimi: 'Plasku', x: X, z: Z, a: A, r: 30, kaugus: 450, etak: [715493], takso: [117691, 113822, 3.0],
    kauge(K) { const P = Pliiats(K); kere(K, P, null, 0); P.lopp(); },
    valis(K) {
      const M = pildid(K), P = Pliiats(K), G = () => K.G; M.emissiveIntensity = .16; kere(K, P, M, 1);
      const maa = (x, z) => G()?.W?.ground ? G().W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      piirid(K, OUT, -3, 50);
      const fz = (x) => { let b = 0; OUT.forEach(([u, v], i) => { const [s, t] = OUT[(i + 1) % OUT.length]; if ((x - u) * (x - s) <= 0 && u != s) b = Math.max(b, v + (t - v) * (x - u) / (s - u)); }); return b; };
      const Z0 = fz(8) + .15, y = maa(8, Z0 + 1);
      P.sein(M, 6.4, Z0, 9.6, Z0, y, y + 3, C.uks); P.kast(TU, 5.6, y + 3.2, Z0 - .2, 10.4, y + 3.5, Z0 + 1.8);
      P.sein(M, -10, 8.3, 10, 8.3, 40, 43.6, C.silt); P.sein(M, 10, -8.3, -10, -8.3, 40, 43.6, C.silt); P.sein(M, -6, fz(-2) + .2, 3, fz(-2) + .2, y + 3.6, y + 5.3, C.silt);
      K.uks(8, Z0 + .15, 0, { to: 'fuajee', label: 'Astu Plaskusse', y, w: 2.6 });
      const mees = K.inimene({ x: 2, z: Z0 + 1.8, y: maa(2, Z0 + 1.8), a: .3, nimi: 'kontorimees Ragnar', pose: 'seisab', look: { age: 41, top: 0x3a4250, hair: 0x4a3018 }, jutt: ['lõuna kestab neli minutit veel', 'üleval on tuul kontoris sees', 'ütlen emale, et töötan pudelis'] });
      K.tegu({ id: 'ules', x: -3, z: Z0 + 3, y, r: 2, label: 'Vaata torni tippu', fn() { const g = G(); g.say(g.P, K.pick(['kael läks krõks', 'päris plasku. kork ka peal', 'kui palju sinna mahub', 'täis v tühi']), 2.6); if (!K.o.tipp) { K.o.tipp = 1; g.say(mees, 'kõik küsivad, kas on täis', 2.4); g.add(30, 'vahtisid Plaskut'); } } });
      P.lopp();
    },
    sees: {
      fuajee: { h: 5, auk: false, valgus: { taevas: 0xf8fcff, maa: 0x8a9098 }, tee(K) {
        const M = pildid(K); M.emissiveIntensity = .4; const P = Pliiats(K), G = () => K.G, o = K.o, x0 = -1, x1 = 15, z0 = -2, z1 = 12.6;
        ruum(K, P, x0, x1, z0, z1, 0, 5, 0xb8bcc0, 0xdfe4e8);
        P.sein(M, 9.6, z1 - .03, 6.4, z1 - .03, 0, 3, C.uks); K.uks(8, z1 - .1, PI, { to: null, label: 'Mine õue', w: 2.6 });
        P.kast(0xb8bec4, 6.6, 0, z0, 9.4, 3, z0 + .12); P.kast(TU, 7.96, 0, z0 + .12, 8.04, 2.6, z0 + .14); P.kast(0xffd23a, 9.7, 1.2, z0, 9.9, 1.45, z0 + .14);
        K.uks(8, z0 + .3, 0, { to: 'tipp', label: 'Sõida liftiga üles', w: 2 });
        P.sein(M, 1, z0 + .03, 5, z0 + .03, 1.2, 3.7, C.tahvel); K.tegu({ id: 'tahvel', x: 3, z: .2, r: 1.5, label: 'Loe silti', fn() { const g = G(); g.say(g.P, K.pick(['kolmteist korrust, üks lift', 'ma olen õigel korrusel: ei']), 2.4); } });
        P.kast(0x6a5040, 11.5, 0, 4, 12.5, 1.05, 7.5); K.takista(11.5, 0, 4, 12.5, 1.1, 7.5);
        const valve = K.inimene({ x: 13.6, z: 5.8, a: -H2, nimi: 'administraator Lea', pose: 'seisab', look: { age: 49, woman: true, top: 0x24486a, hair: 0x6a2a1a, glasses: 1 }, jutt: ['kellele te tulite. ei kellelegi v', 'lift on töökorras, enamasti', 'baar on kõige üleval, küsige julgelt'] });
        K.tegu({ id: 'kulaline', x: 10.4, z: 5.8, r: 1.4, label: 'Võta külaliskaart', fn() { const g = G(); g.fx?.('pick'); g.say(valve, o.kaart ? 'teil juba on üks' : 'nimi: külaline. sobib', 2.4); if (!o.kaart) { o.kaart = 1; g.add(30, 'said Plasku külaliskaardi'); } } });
        for (const z of [3, 6.5]) K.asi('rongipink', .2, z, H2); K.asi('kohvimasin', 14.3, 1, -H2, { y: .9 }); P.kast(TU, 13.8, 0, .4, 15, .9, 1.6); K.takista(13.8, 0, .4, 15, .9, 1.6);
        K.tegu({ id: 'kohv', x: 12.7, z: 1, r: 1.3, label: 'Joo automaadikohvi (1 €)', fn() { const g = G(); if (!g.maksa?.(1)) return g.say(g.P, 'automaat ei anna võlgu', 2); g.fx?.('gulp'); g.say(g.P, K.pick(['maitseb nagu koosolek', 'topsi põhi oli pehme']), 2.4); } });
        P.lopp(); K.valgus(4, 4, 5, 0xf4f8ff, 8, 14); K.valgus(11, 4, 6, 0xfff0d8, 7, 12);
      } },
      tipp: { valis: true, h: 3.6, auk: false, valgus: { taevas: 0xf8fcff, maa: 0x707880 }, tee(K) {
        const M = pildid(K); M.emissiveIntensity = .4; const P = Pliiats(K), G = () => K.G, o = K.o, x0 = -11.5, x1 = 11.5, z0 = -6.5, z1 = 6.5, y = YY;
        K.pind(x0, z0, x1, z1, y); P.lagi(0x5a4436, [[x0, z0], [x1, z0], [x1, z1], [x0, z1]], y); P.lagi(0x2a2e36, [[x0, z0], [x1, z0], [x1, z1], [x0, z1]], y + 3.6, 1);
        for (const [a, b, c, d] of [[x0, z0, x1, z0], [x1, z0, x1, z1], [x1, z1, x0, z1], [x0, z1, x0, z0]]) { P.sein(HO, a, b, c, d, y, y + .5); P.sein(HO, a, b, c, d, y + 3.2, y + 3.6); const l = Math.hypot(c - a, d - b), n = Math.round(l / 2.6); for (let i = 0; i <= n; i++) { const x = a + (c - a) * i / n, z = b + (d - b) * i / n; P.kast(TU, x - .06, y + .5, z - .06, x + .06, y + 3.2, z + .06); } P.kast(0x8a9298, Math.min(a, c) - .03, y + 1.1, Math.min(b, d) - .03, Math.max(a, c) + .03, y + 1.16, Math.max(b, d) + .03); }
        for (const [a, b, c, d] of [[x0 - .3, z0, x0 + .05, z1], [x1 - .05, z0, x1 + .3, z1], [x0, z0 - .3, x1, z0 + .05], [x0, z1 - .05, x1, z1 + .3]]) K.takista(a, y, b, c, y + 3.6, d);
        P.kast(0xb8bec4, 6.6, y, z0, 9.4, y + 2.8, z0 + .25); P.kast(TU, 7.96, y, z0 + .25, 8.04, y + 2.5, z0 + .27); K.takista(6.6, y, z0, 9.4, y + 2.8, z0 + .25);
        K.uks(8, z0 + .45, 0, { to: 'fuajee', label: 'Sõida alla', y, w: 2 });
        P.kast(0x3a2a48, -9, y, -2.6, -8, y + 1.05, 2.6); P.kast(0x8ae8f8, -8.02, y + .6, -2.5, -7.99, y + .72, 2.5); K.takista(-9, y, -2.6, -8, y + 1.1, 2.6);
        P.kast(TU, x0 + .1, y + 1.6, -2.2, x0 + .25, y + 3.5, 2.2); P.sein(M, x0 + .27, 1.9, x0 + .27, -1.9, y + 1.7, y + 3.4, C.menyy);
        for (const z of [-1.4, 0, 1.4]) K.asi('baaripukk', -7.3, z, 0, { y });
        const baar = K.inimene({ x: -10, z: .3, y, a: H2, nimi: 'baarmen Hendrik', pose: 'seisab', look: { age: 30, top: 0x15161a, hair: 0x2a1c14 }, jutt: ['siit paistab su auto', 'tuulega torn natuke kõigub. vist', 'pudelikaelas me külalisi ei hoia'] });
        K.tegu({ id: 'olu', x: -6.6, z: .2, y, r: 1.5, label: 'Osta õlu (5 €)', fn() { const g = G(); if (!g.maksa?.(5)) return g.say(baar, 'vaade on tasuta, õlu mitte', 2.2); g.fx?.('cash'); g.take('beer'); g.say(baar, 'kõrgel on kallim', 2.2); } });
        for (const [x, z] of [[-3, -3.6], [-3, 3.6], [3, 3.6], [8, 3]]) { K.asi('laud_ymar', x, z, 0, { y }); for (const s of [-1, 1]) K.asi('tool', x + s * .85, z, -s * H2, { y }); K.iste(x - .85, z, H2, { y }); }
        P.kast(TU, 1.9, y, -5.6, 2.1, y + 1.3, -5.4); P.kast(0x8a9298, 1.75, y + 1.3, -6, 2.25, y + 1.55, -5.2); K.takista(1.8, y, -5.7, 2.2, y + 1.5, -5.3);
        K.tegu({ id: 'vaata', x: 2, z: -4.3, y, r: 1.4, label: 'Vaata pikksilmaga', fn() { const g = G(), n = o.vaade = (o.vaade || 0) + 1; g.say(g.P, ['raekoda on nagu mänguasi', 'emajõgi voolab, ei kiirusta', 'keegi seal all on mu jopes', 'annelinn lõpeb kuskil. ehk'][(n - 1) % 4], 2.6); if (n == 1) g.add(60, 'vaatasid Tartut ülevalt'); } });
        P.lopp(); K.valgus(-8, y + 3, 0, 0x8ae8f8, 6, 10); K.valgus(3, y + 3, 0, 0xfff0d8, 8, 16);
      } }
    }, tapp: []
  });
  function ruum(K, P, x0, x1, z0, z1, y, H, pv, sv) {
    K.pind(x0, z0, x1, z1, y); P.lagi(pv, [[x0, z0], [x1, z0], [x1, z1], [x0, z1]], y); P.lagi(0xf4f4f2, [[x0, z0], [x1, z0], [x1, z1], [x0, z1]], H, 1);
    for (const [a, b, c, d] of [[x0, z0, x1, z0], [x1, z0, x1, z1], [x1, z1, x0, z1], [x0, z1, x0, z0]]) { P.sein(0x7a8088, a, b, c, d, y, y + .2); P.sein(sv, a, b, c, d, y + .2, H); }
    for (const [a, b, c, d] of [[x0 - .3, z0, x0, z1], [x1, z0, x1 + .3, z1], [x0, z0 - .3, x1, z0], [x0, z1, x1, z1 + .3]]) K.takista(a, y, b, c, H, d);
  }
}
