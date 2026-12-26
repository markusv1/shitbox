// Tartu Kvartal (2016): the shopping centre between Riia, Turu, Aleksandri and Soola, here "Kvartalikas": a shop base, houses of brick, copper, concrete and wood on top and a glass roof over the middle; inside an atrium and a food floor. Frame: the middle of the real outline, +z north-west to Küüni street.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X = 117616, Z = 114037, VA = 0xd8d4cc, TU = 0x2a2c30, KL = 0x9fc4d8;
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
  const R = Math.SQRT1_2, OUT = [[117547.8, 114024.5], [117570.5, 114002.8], [117580.8, 114013.5], [117601, 113994.3], [117599.5, 113992.8], [117623, 113970.3], [117644, 113992.3], [117642.5, 113993.5], [117659, 114010.8], [117660.5, 114009.3], [117684, 114033.8], [117612, 114103], [117588.3, 114078.5], [117589.8, 114077], [117573.5, 114060], [117572, 114061.3], [117554.8, 114043.5], [117560.8, 114037.8]].map(([x, z]) => [R * (z - Z - x + X), -R * (x - X + z - Z)]);
  if (OUT.reduce((s, [x, z], i) => { const [u, v] = OUT[(i + 1) % OUT.length]; return s + x * v - u * z; }, 0) > 0) OUT.reverse();
  const FZ = 41.5, C = { pood: cell(0, 0, 256, 128), aken: cell(256, 0, 128, 128), klaas: cell(384, 0, 128, 128), telli: cell(0, 128, 128, 128), vask: cell(128, 128, 128, 128), betoon: cell(256, 128, 128, 128), puit: cell(384, 128, 128, 128), silt: cell(0, 256, 512, 96), riie: cell(0, 352, 256, 64), aptk: cell(256, 352, 256, 64), lill: cell(0, 416, 256, 64), burks: cell(256, 416, 256, 64) };
  let PILT;
  const pildid = K => PILT ||= K.tex(512, 512, g => {
    const { F, t } = joonis(g);
    F('#2a2c30', 0, 0, 256, 128); F('#8fb4c4', 6, 26, 244, 102); F('#d8d4cc', 0, 0, 256, 18); for (let x = 6; x <= 250; x += 61) F('#2a2c30', x, 26, 5, 102); ['#c4562c', '#2e6a5a', '#d8a020', '#5a3a7a'].forEach((c, i) => { F(c, 18 + i * 61, 78, 38, 24); F('#fff', 22 + i * 61, 40, 30, 12); });
    F('#d8d4cc', 256, 0, 128, 128); F('#38505e', 264, 20, 112, 82); F('#6a8ea2', 264, 20, 112, 24); F('#e8e6e0', 318, 20, 4, 82);
    F('#6f96ac', 384, 0, 128, 128); F('#b8d4e0', 384, 0, 128, 46); for (let x = 384; x < 512; x += 32) F('#e8ecee', x, 0, 3, 128); F('#e8ecee', 384, 62, 128, 3);
    const aken = x => { F('#2c3c46', x + 30, 142, 68, 92); F('#5f7e90', x + 30, 142, 68, 24); F('#e0ddd6', x + 62, 142, 4, 92); };
    F('#9a4a34', 0, 128, 128, 128); for (let y = 128; y < 256; y += 10) { F('#c8a088', 0, y, 128, 1); for (let x = (y / 10 & 1) * 10; x < 128; x += 20) F('#c8a088', x, y, 1, 10); } aken(0);
    F('#b0703c', 128, 128, 128, 128); for (let x = 128; x < 256; x += 16) { F('#7a4a26', x, 128, 2, 128); F('#c89058', x + 3, 128, 3, 128); } aken(128);
    F('#aaaca8', 256, 128, 128, 128); F('#8e908c', 256, 190, 128, 2); F('#8e908c', 318, 128, 2, 128); aken(256);
    F('#c09a68', 384, 128, 128, 128); for (let x = 384; x < 512; x += 9) F('#8a6a42', x, 128, 2, 128); aken(384);
    F('#24343e', 0, 256, 512, 96); t('KVARTALIKAS', 256, 307, 66, '#fff', 480);
    for (const [q, x, y, c] of [['RIIDED', 0, 352, '#24486a'], ['APTEEK', 256, 352, '#2e7a4a'], ['LILLED', 0, 416, '#8a2a5a'], ['BURKSID', 256, 416, '#a8401e']]) { F(c, x, y, 256, 64); t(q, x + 128, y + 34, 36, '#fff', 240); }
  });
  const PLOKID = [[-48, 2, -26, 36, 25, 'telli', 0x9a4a34], [-48, -42, -24, -6, 22, 'betoon', 0xaaaca8], [-12, -43, 18, -16, 25, 'vask', 0xb0703c], [24, -40, 46, 8, 23, 'puit', 0xc09a68], [22, 16, 36, 36, 19, 'telli', 0x9a4a34]];
  const kere = (K, P, M, lahe) => {
    const m = c => lahe ? M : K.mat(c), u = c => lahe ? C[c] : undefined, lai = v => lahe ? v : 99;
    P.kere(m(0x5a6a74), OUT, -2.5, 4.4, u('pood'), lai(8)); P.kere(m(VA), OUT, 4.4, 8.4, u('aken'), lai(3.6)); P.kere(K.mat(TU), OUT, 8.4, 9, undefined, 99); P.lagi(0x6a6c6e, OUT, 8.8);
    for (const [x0, z0, x1, z1, h, k, v] of PLOKID) { const L = [[x0, z1], [x1, z1], [x1, z0], [x0, z0]]; for (let y = 8.8; y < h - 1; y += lahe ? 3.6 : h) P.kere(m(v), L, y, lahe ? Math.min(h, y + 3.6) : h, u(k), lai(3.6)); P.kere(K.mat(TU), L, h, h + .4, undefined, 99); P.lagi(0x55585c, L, h + .4); }
    const x0 = -22, x1 = 8, z0 = -12, z1 = FZ + .1, E = 11, H = 18, mx = -7;
    for (let z = z0; z < z1 - 1; z += lahe ? 6.65 : z1 - z0) { const q = Math.min(z1, z + (lahe ? 6.65 : z1 - z0)); P.nel(m(KL), [x0, E, z], [x0, E, q], [mx, H, q], [mx, H, z], u('klaas')); P.nel(m(KL), [x1, E, q], [x1, E, z], [mx, H, z], [mx, H, q], u('klaas')); }
    for (const [z, s] of [[z1, 1], [z0, -1]]) { P.sein(m(KL), s > 0 ? x0 : x1, z, s > 0 ? x1 : x0, z, 8.8, E, u('klaas')); if (s > 0) P.kolm(m(KL), [x0, E, z], [x1, E, z], [mx, H, z], lahe ? [C.klaas[0], C.klaas[1], C.klaas[2]] : undefined); else P.kolm(m(KL), [x1, E, z], [x0, E, z], [mx, H, z], lahe ? [C.klaas[0], C.klaas[1], C.klaas[2]] : undefined); }
    for (const x of [x0, x1]) P.sein(m(KL), x, x < 0 ? z0 : z1, x, x < 0 ? z1 : z0, 8.8, E, u('klaas'));
    P.kast(0xe8ecee, mx - .15, H - .1, z0, mx + .15, H + .2, z1);
    if (!lahe) return;
    const F = FZ + .15; P.sein(M, -16, F, -7, F, -.5, 8.4, C.klaas); P.sein(M, -7, F, -1, F, -.5, 4, C.klaas); P.sein(M, -1, F, 5, F, -.5, 4, C.klaas); P.sein(M, 5, F, 8, F, -.5, 8.4, C.klaas); P.sein(M, -7, F, 5, F, 4, 8.4, C.klaas);
    P.kast(TU, -5, 3.6, FZ, 3, 4, FZ + 2.6); P.sein(M, -13, F + .14, 7, F + .14, 5.4, 8, C.silt);
    for (const x of [-7.2, -1, 5.2]) P.kast(0xe8ecee, x - .12, -.5, F - .05, x + .12, 8.4, F + .12);
  };

  Koht({
    id: 'tartu_kvartal', nimi: 'Kvartalikas', x: X, z: Z, a: -PI * .75, r: 78, kaugus: 700, etak: [6850894], takso: [117546, 114002, 2.33],
    kauge(K) { const P = Pliiats(K); kere(K, P, null, 0); P.lopp(); },
    valis(K) {
      const M = pildid(K), P = Pliiats(K), G = () => K.G, o = K.o; M.emissiveIntensity = .16; kere(K, P, M, 1); P.lopp();
      const maa = (x, z) => G()?.W?.ground ? G().W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      piirid(K, OUT, -3, 25);
      const y = maa(-1, FZ + 1);
      K.uks(-1, FZ + .3, 0, { to: 'aatrium', label: 'Astu Kvartalikasse', y, w: 4 });
      const flaier = K.inimene({ x: 4.5, z: FZ + 2.6, y: maa(4.5, FZ + 2.6), a: -.5, nimi: 'flaieripoiss Ott', pose: 'seisab', look: { age: 19, top: 0xd86a2a, hair: 0x6a4a2a }, jutt: ['võta flaier, mul on neid tuhat', 'sees on katus klaasist, vaata üles', 'ma saan tunnis kolm eurot ja külma'] });
      K.tegu({ id: 'flaier', x: 3, z: FZ + 3, y, r: 1.6, label: 'Võta flaier', fn() { const g = G(); g.fx?.('pick'); g.say(g.P, K.pick(['soodus kehtis eile', 'kaks ühe hinnaga. mida kaks', 'panen taskusse, igaveseks']), 2.4); if (!o.flai) { o.flai = 1; g.say(flaier, 'nüüd on 999', 2.2); g.add(30, 'päästsid ühe flaieri'); } } });
    },
    sees: {
      aatrium: { h: 10, auk: false, valgus: { taevas: 0xfffdf4, maa: 0xa09a90 }, tee(K) {
        const M = pildid(K); M.emissiveIntensity = .4; const P = Pliiats(K), G = () => K.G, o = K.o;
        saal(K, P, M, 0, 6.4);
        P.sein(M, 2, FZ - .65, -4, FZ - .65, 0, 3.2, C.klaas); K.uks(-1, FZ - .75, PI, { to: null, label: 'Mine õue', w: 3 });
        P.sein(M, -15.95, 20, -15.95, 12, 2.8, 3.8, C.riie); P.sein(M, -15.95, 34, -15.95, 26, 2.8, 3.8, C.aptk); P.sein(M, 15.95, 23, 15.95, 31, 2.8, 3.8, C.lill); P.sein(M, -5, 6.05, 5, 6.05, 3.2, 4.8, C.silt);
        const esk = (x) => { for (let i = 0; i < 12; i++) { const z = 20 - i * .6, y = i * .3; P.kast(i % 2 ? 0x4a4d52 : 0x62666c, x - .8, y, z - .6, x + .8, y + .3, z); } for (const s of [-.9, .9]) { const q = [[x + s, 1, 20.2], [x + s, 4.6, 13], [x + s, 4.8, 13], [x + s, 1.2, 20.2]]; P.nel(TU, ...q); P.nel(TU, q[1], q[0], q[3], q[2]); } K.takista(x - .95, 0, 12.8, x + .95, 3, 20); };
        esk(12); K.uks(12, 20.2, 0, { to: 'yles', label: 'Sõida sööma üles', w: 1.6 });
        const vesi = K.mat(0x7ac8e8, { emissive: 0x205060, transparent: true, opacity: .75 });
        P.kast(0xb8b4aa, -3, 0, 20, 3, .5, 26); K.takista(-3, 0, 20, 3, .6, 26); P.lagi(vesi, [[-2.7, 20.3], [2.7, 20.3], [2.7, 25.7], [-2.7, 25.7]], .52); P.kast(0xb8b4aa, -.35, .5, 22.65, .35, 1.4, 23.35);
        const juga = [0, 1, 2, 3, 4, 5].map(i => { const q = new T.Mesh(new T.SphereGeometry(.09, 6, 5), vesi); K.g.add(q); K.lahti(q); return q; }); K.tick((dt, t) => juga.forEach((q, i) => { const s = (t * .8 + i / 6) % 1, a = i * PI / 3; q.position.set(Math.cos(a) * s * 1.6, 1.4 + s * 1.6 - s * s * 2.4, 23 + Math.sin(a) * s * 1.6); }));
        K.tegu({ id: 'munt', x: 0, z: 27, r: 1.7, label: 'Viska münt (1 €)', fn() { const g = G(); if (!g.maksa?.(1)) return g.say(g.P, 'isegi münti pole', 2); g.fx?.('splash'); g.say(g.P, K.pick(['soovin, et opel käivituks', 'soovin teist eurot tagasi', 'soovin külma õlut', 'see oli parkimisraha']), 2.6); if (!o.munt) { o.munt = 1; g.add(50, 'soovisid purskkaevus midagi'); } } });
        for (const [x, z] of [[-7, 23], [7, 23], [-7, 34], [7, 34]]) { P.kast(0x8a6a4a, x - .5, 0, z - .5, x + .5, .6, z + .5); K.takista(x - .5, 0, z - .5, x + .5, 2, z + .5); P.kast(0x6a4a2a, x - .07, .6, z - .07, x + .07, 1.7, z + .07); P.kast(0x3a8a4a, x - .55, 1.7, z - .55, x + .55, 2.6, z + .55); P.kast(0x4a9a52, x - .35, 2.6, z - .35, x + .35, 3.1, z + .35); }
        for (const z of [27.5, 31]) { K.asi('rongipink', -7, z, H2); K.asi('rongipink', 7, z, -H2); }
        P.kast(TU, -11.5, 0, 36, -8.5, 1.05, 37); K.takista(-11.5, 0, 36, -8.5, 1.1, 37); const info = K.inimene({ x: -10, z: 38, a: PI, nimi: 'infoleti Maarja', pose: 'seisab', look: { age: 27, woman: true, top: 0x24486a, hair: 0x3a2a1a }, jutt: ['tualett on seal, kus järjekord', 'opeli parkimine on omal vastutusel', 'katust pestakse teisipäeviti, pealt'] });
        K.tegu({ id: 'tee', x: -10, z: 34.8, r: 1.4, label: 'Küsi teed', fn() { const g = G(); g.say(info, K.pick(['otse, vasakule, siis eksid ära', 'väljapääs on uks, mille kaudu tulid', 'ma töötan siin alles kaks aastat']), 2.8); } });
        K.asi('mangumasin', 11, 32, -H2); K.tegu({ id: 'masin', x: 9.6, z: 32, r: 1.3, label: 'Püüa mängukaru (2 €)', fn() { const g = G(); if (!g.maksa?.(2)) return g.say(g.P, 'karu jääb vangi', 2); const n = o.karu = (o.karu || 0) + 1; g.fx?.('crank'); g.say(g.P, n == 3 ? 'SAIN KÄTTE. ühe kõrva' : K.pick(['kukkus ära', 'haarats on väsinud', 'peaaegu']), 2.4); if (n == 3) g.add(90, 'püüdsid masinast karu'); } });
        for (const x of [-13, -11.4]) K.asi('mannekeen', x, 10, 0); K.asi('riidestange', -12, 14, H2); K.asi('riidestange', -12, 17.5, H2);
        K.tegu({ id: 'jope', x: -10.8, z: 15.6, r: 1.6, label: 'Proovi mütsi', fn() { const g = G(); g.fx?.('pick'); g.say(g.P, K.pick(['näen välja nagu seen', 'see on laste oma', 'kõrvad ei mahu']), 2.4); if (!o.myts) { o.myts = 1; g.add(30, 'proovisid mütsi'); } } });
        const lill = K.inimene({ x: 13.6, z: 27, a: -H2, nimi: 'lillemüüja Aino', pose: 'seisab', look: { age: 62, woman: true, top: 0x8a2a5a, hair: 0xc8c4c0, glasses: 1 }, jutt: ['nelk kestab, mees ei kesta', 'kellele sa viid, seda ma ei küsi', 'potililled ei valeta'] });
        for (let i = 0; i < 9; i++) { const x = 13 + (i % 3) * .6, z = 23 + (i / 3 | 0) * .6; P.kast(0x8a9298, x - .15, 0, z - .15, x + .15, .5, z + .15); P.kast([0xe83a5a, 0xf2c83a, 0xd86ae0][i % 3], x - .2, .65, z - .2, x + .2, .95, z + .2); } K.takista(12.8, 0, 22.8, 14.5, 1, 24.6);
        K.tegu({ id: 'lill', x: 12, z: 26, r: 1.4, label: 'Osta nelk (2 €)', fn() { const g = G(); if (!g.maksa?.(2)) return g.say(lill, 'vaatamine on tasuta', 2); g.fx?.('cash'); g.say(g.P, 'see on kellelegi. äkki endale', 2.4); if (!o.nelk) { o.nelk = 1; g.add(40, 'ostsid nelgi'); } } });
        P.lopp(); K.valgus(0, 7, 23, 0xfff8e8, 10, 24); K.valgus(-10, 4, 14, 0xfff0d8, 6, 12); K.valgus(10, 4, 34, 0xfff0d8, 6, 12);
      } },
      yles: { h: 10, auk: false, valgus: { taevas: 0xfffdf4, maa: 0xa09a90 }, tee(K) {
        const M = pildid(K); M.emissiveIntensity = .4; const P = Pliiats(K), G = () => K.G, o = K.o;
        saal(K, P, M, 0, 6.4, 0x9a8a78);
        P.kast(TU, 11, 0, 13, 13, .04, 20); K.uks(12, 20.2, 0, { to: 'aatrium', label: 'Sõida alla', w: 1.6 }); for (const x of [10.9, 13.1]) { P.kast(0xb8bec4, x - .05, 0, 13, x + .05, 1, 19.6); K.takista(x - .05, 0, 13, x + .05, 1, 19.6); }
        P.sein(M, -15.95, 22, -15.95, 12, 2.8, 4, C.burks);
        P.kast(0xa8401e, -13.5, 0, 12, -12.4, 1.05, 22); K.takista(-13.5, 0, 12, -12.4, 1.1, 22);
        const kokk = K.inimene({ x: -14.6, z: 17, a: H2, nimi: 'kokk Jaan', pose: 'tootab', look: { age: 34, top: 0xf0f0f0, hair: 0x2a1c14 }, jutt: ['friikad on kuumad, ära puhu', 'kaste maksab eraldi nagu alati', 'järgmine number kuuskümmend. sina oled üheksa'] });
        K.tegu({ id: 'burks', x: -11.4, z: 17, r: 1.5, label: 'Osta burks (4 €)', fn() { const g = G(); if (!g.maksa?.(4)) return g.say(kokk, 'ilma rahata saab lõhna', 2.2); g.fx?.('gulp'); g.say(g.P, K.pick(['kaste läks varrukasse', 'kolm ampsu ja kõik', 'kurk kukkus põrandale']), 2.4); if (!o.burks) { o.burks = 1; g.add(60, 'sõid Kvartalikas burksi'); } } });
        for (const x of [-6, 0, 6]) for (const z of [14, 24, 32]) { K.asi('laud_ymar', x, z, 0); for (const s of [-1, 1]) K.asi('tool', x + s * .85, z, -s * H2); K.iste(x - .85, z, H2); }
        K.inimene({ x: 6.85, z: 24, a: -H2, nimi: 'Peeter', pose: 'istub', look: { age: 68, top: 0x5a6a4a, hair: 0xbbbbbb }, jutt: ['istun siin, soe on', 'vaata, pilv. klaasi taga', 'naine arvab, et ma olen kalal'] });
        K.tegu({ id: 'katus', x: 0, z: 37, r: 2.2, label: 'Vaata klaaskatust', fn() { const g = G(); g.say(g.P, K.pick(['tuvi vaatab vastu', 'taevas on lae sees', 'huvitav, kes seda peseb']), 2.6); if (!o.katus) { o.katus = 1; g.add(40, 'vaatasid läbi katuse taevast'); } } });
        P.lopp(); K.valgus(0, 7, 23, 0xfff8e8, 10, 24); K.valgus(-12, 4, 17, 0xffd8a0, 6, 10);
      } }
    }, tapp: []
  });
  function saal(K, P, M, y, H, pv = 0xcfc9bc) {
    const x0 = -16, x1 = 16, z0 = 6, z1 = FZ - .6, E = H;
    K.pind(x0, z0, x1, z1, y); P.lagi(pv, [[x0, z0], [x1, z0], [x1, z1], [x0, z1]], y);
    for (const [a, b, c, d] of [[x0, z0, x1, z0], [x1, z0, x1, z1], [x1, z1, x0, z1], [x0, z1, x0, z0]]) { P.sein(0x8a8680, a, b, c, d, y, y + .2); P.sein(0xe8e4da, a, b, c, d, y + .2, H); }
    for (const [a, b, c, d] of [[x0 - .3, z0, x0, z1], [x1, z0, x1 + .3, z1], [x0, z0 - .3, x1, z0], [x0, z1, x1, z1 + .3]]) K.takista(a, y, b, c, H, d);
    P.rida(M, x0 + .03, z1, x0 + .03, z0, y + .2, y + 2.7, C.pood, 7); P.rida(M, x1 - .03, z0, x1 - .03, z1, y + .2, y + 2.7, C.pood, 7); P.rida(M, x0, z0 + .03, x1, z0 + .03, y + .2, y + 2.7, C.pood, 8); for (const [a, b] of [[x0 + .05, 1], [x1 - .05, -1]]) P.rida(M, a, b > 0 ? z1 : z0, a, b > 0 ? z0 : z1, y + 4.2, y + 6, C.aken, 3.5);
    const klaas = K.mat(0xbfe0f4, { emissive: 0x7a9ab0 });
    P.nel(klaas, [x0, E, z0], [0, H + 4, z0], [0, H + 4, z1], [x0, E, z1]); P.nel(klaas, [0, H + 4, z0], [x1, E, z0], [x1, E, z1], [0, H + 4, z1]);
    P.kolm(klaas, [x0, E, z0], [x1, E, z0], [0, H + 4, z0]); P.kolm(klaas, [x1, E, z1], [x0, E, z1], [0, H + 4, z1]);
    for (let z = z0; z <= z1; z += (z1 - z0) / 8 - .001) for (const s of [-1, 1]) { const q = [[s * 16, E - .05, z - .09], [0, H + 3.92, z - .09], [0, H + 3.92, z + .09], [s * 16, E - .05, z + .09]]; P.nel(0x55606a, ...(s < 0 ? q : [q[3], q[2], q[1], q[0]])); }
    P.kast(0x55606a, -.12, H + 3.7, z0, .12, H + 3.95, z1);
  }
}
