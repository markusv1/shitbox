// Tartu Atlantis: the white night club on the bank of the Emajõgi with its round drum by the water, here "Atlandis", with a queue at the door and a dance floor inside. Frame: inside the real outline, +z south to the river.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X = 117528, Z = 113668, VA = 0xe6e4de, TU = 0x23242a, SIN = 0x2a6a9a;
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
  const OUT = [[117545.5, 113661.8], [117554, 113669], [117550, 113674], [117541.3, 113666.8], [117531, 113678.8], [117531, 113680.5], [117532.3, 113680.5], [117531.8, 113683], [117530, 113685.5], [117527, 113687.5], [117524.5, 113687.8], [117522.3, 113687.8], [117520, 113686.5], [117514.8, 113681.8], [117513.5, 113680], [117512.8, 113677.5], [117513, 113674.3], [117514, 113672], [117516.5, 113670], [117519.8, 113669], [117519.5, 113665.3], [117504.5, 113652.5], [117529.8, 113622.8], [117553.3, 113642.8], [117548.3, 113648.8], [117553, 113652.8]].map(([x, z]) => [x - X, z - Z]).reverse();
  const TRUMM = Array.from({ length: 20 }, (_, i) => { const a = i / 20 * PI * 2; return [-5 + Math.sin(a) * 9, 9.5 + Math.cos(a) * 9]; });
  const HALL = [[-14, 5], [-14.5, 11], [-12.5, 14], [-8, 18], [-4, 19], [0, 18], [3, 14], [3, 10.8], [10, 2.6], [6, -3], [-6, -3], [-10, 0]];
  const DX = 6.5, DZ = 6.7, NX = .76, NZ = .65, DA = Math.atan2(NX, NZ);
  const C = { aken: cell(0, 0, 128, 128), klaas: cell(128, 0, 128, 128), silt: cell(0, 128, 512, 128), uks: cell(256, 0, 128, 128), plakat: cell(384, 0, 128, 128), menyy: cell(0, 256, 256, 128), porand: cell(256, 256, 128, 128) };
  let PILT;
  const pildid = K => PILT ||= K.tex(512, 512, g => {
    const { F, t } = joonis(g);
    F('#e6e4de', 0, 0, 128, 128); F('#2c4a62', 8, 34, 112, 56); F('#5f8aa8', 8, 34, 112, 16); for (let x = 8; x <= 120; x += 28) F('#f4f4f0', x, 34, 3, 56); F('#c8c4ba', 0, 120, 128, 8);
    F('#1c3448', 128, 0, 128, 128); F('#3d6a88', 128, 0, 128, 44); for (let x = 128; x < 256; x += 32) F('#cfd4d6', x, 0, 3, 128); F('#cfd4d6', 128, 62, 128, 3); for (let i = 0; i < 6; i++) F(['#e85ab0', '#5ad8e8', '#e8d05a'][i % 3], 136 + i * 20, 92 + (i % 3) * 8, 8, 6);
    F('#101426', 0, 128, 512, 128); g.strokeStyle = '#3ac8e8'; g.lineWidth = 6; for (const y of [228, 244]) { g.beginPath(); for (let x = 0; x <= 512; x += 16) g.lineTo(x, y + Math.sin(x / 24) * 6); g.stroke(); } t('ATLANDIS', 256, 180, 92, '#ff6ac8', 470);
    F('#14151a', 256, 0, 128, 128); F('#4a2a5a', 266, 10, 50, 118); F('#4a2a5a', 324, 10, 50, 118); F('#d8d8d8', 306, 62, 4, 30); F('#d8d8d8', 330, 62, 4, 30);
    F('#2a1a4a', 384, 0, 128, 128); t('REEDE', 448, 30, 30, '#ffd23a', 110); t('PIDU', 448, 68, 40, '#ff6ac8', 110); t('hiline', 448, 104, 24, '#8ae8f8', 110);
    F('#101018', 0, 256, 256, 128); t('BAAR', 128, 276, 28, '#ffd23a'); ['õlu  3 €', 'kali  2 €', 'vesi  tasuta. vist'].forEach((q, i) => t(q, 128, 312 + i * 28, 22, '#e8f0f8', 240));
    for (let i = 0; i < 16; i++) F(['#c03a8a', '#2a8ab8', '#c8a028', '#5a3aa8'][(i + (i >> 2)) % 4], 256 + (i % 4) * 32 + 1, 256 + (i >> 2) * 32 + 1, 30, 30);
  });
  const kere = (K, P, M, lahe) => {
    const m = c => lahe ? M : K.mat(c), u = c => lahe ? C[c] : undefined;
    P.kere(K.mat(0x8a8880), OUT, -3, .6, undefined, 99); P.kere(m(VA), OUT, .6, 4.4, u('aken'), 4); P.kere(m(VA), OUT, 4.4, 8.2, u('aken'), 4); P.kere(K.mat(VA), OUT, 8.2, 8.9, undefined, 99); P.lagi(0x55585e, OUT, 8.6);
    P.kere(K.mat(VA), TRUMM, 8.6, 9.4, undefined, 99); P.kere(m(SIN), TRUMM, 9.4, 12.2, u('klaas'), 3); P.kere(K.mat(0xf2f0ea), TRUMM, 12.2, 13, undefined, 99); P.lagi(0x8a9298, TRUMM, 13);
    P.kere(K.mat(0x3ac8e8, { emissive: 0x1a7a90 }), TRUMM.map(([x, z]) => [-5 + (x + 5) * 1.02, 9.5 + (z - 9.5) * 1.02]), 13, 13.25, undefined, 99);
    if (!lahe) return;
    const nurk = (s, o, y) => [DX + NX * o - NZ * s, y, DZ + NZ * o + NX * s], tahvel = (s0, s1, y0, y1, o, k) => P.nel(M, nurk(s1, o, y0), nurk(s0, o, y0), nurk(s0, o, y1), nurk(s1, o, y1), C[k]);
    tahvel(-1.6, 1.6, -.2, 3, .2, 'uks'); tahvel(-5.5, 5.5, 4.6, 7.4, .25, 'silt'); tahvel(2.4, 4.4, .9, 2.9, .22, 'plakat');
    P.nel(TU, nurk(-2.4, .1, 3.2), nurk(2.4, .1, 3.2), nurk(2.4, 2, 3.2), nurk(-2.4, 2, 3.2)); P.nel(TU, nurk(2.4, .1, 3.2), nurk(-2.4, .1, 3.2), nurk(-2.4, 2, 3.2), nurk(2.4, 2, 3.2));
  };

  Koht({
    id: 'tartu_atlandis', nimi: 'Atlandis', x: X, z: Z, a: 0, r: 34, kaugus: 450, etak: [716776], takso: [117590, 113624, -.68],
    kauge(K) { const P = Pliiats(K); kere(K, P, null, 0); P.lopp(); },
    valis(K) {
      const M = pildid(K), P = Pliiats(K), G = () => K.G, o = K.o; M.emissiveIntensity = .3; kere(K, P, M, 1);
      const maa = (x, z) => G()?.W?.ground ? G().W.ground(...K.linna(x, z)) - K.g.position.y : 0, koht = (s, n) => [DX + NX * n - NZ * s, DZ + NZ * n + NX * s];
      piirid(K, OUT, -3, 12);
      const y = maa(...koht(0, 1));
      K.uks(DX + NX * .2, DZ + NZ * .2, DA, { to: 'saal', label: 'Astu Atlandisse', y, w: 2.6 });
      const [vx, vz] = koht(-1.9, 1.1), valvur = K.inimene({ x: vx, z: vz, y: maa(vx, vz), a: DA, nimi: 'uksemees Rain', pose: 'seisab', look: { age: 36, top: 0x15161a, hair: 0x1a120c }, jutt: ['nimekirjas sind pole. nimekirja ka pole', 'sandaalidega ei saa. sina saad', 'rahulikult, sees on veel põrandat', 'eile küsis üks, kas see on Atlantis'] });
      const rahvas = [['Liis', 1, 22, 0xd86ab0, ['kingad juba valutavad', 'sees mängib minu lugu']], ['Karl', 0, 24, 0x3a6ac0, ['me oleme siin kella üheksast', 'vend on juba sees. vist']], ['Mari', 1, 21, 0x2a9a7a, ['jope jäi taksosse', 'kas garderoob võtab südant ka']], ['Siim', 0, 27, 0xc8a030, ['ma ainult korraks', 'järjekord on peo parim osa']]];
      rahvas.forEach(([nimi, woman, age, top, jutt], i) => { const [x, z] = koht(1.8 + i * 1.05, 1.7 + (i % 2) * .2); K.inimene({ x, z, y: maa(x, z), a: Math.atan2(NZ, -NX) + (i % 2) * .4, nimi, pose: 'seisab', look: { age, woman: !!woman, top, hair: [0x6a4a2a, 0x2a1c14, 0xd8b060, 0x4a3018][i] }, jutt }); });
      for (let i = 0; i < 5; i++) { const [x, z] = koht(1.2 + i * 1.2, 2.5), h = maa(x, z); K.box(x - .07, h, z - .07, x + .07, h + 1, z + .07, K.mat(0xc8a848), false); K.ring(x, z, .1, h, h + 1); if (i < 4) { const [u, v] = koht(1.8 + i * 1.2, 2.5); K.kastR(u, v, Math.atan2(-NX, -NZ), .6, .03, h + .85, h + .92, K.mat(0x9a1a2a), false); } }
      const [tx, tz] = koht(5.8, 1.9);
      K.tegu({ id: 'jarjekord', x: tx, z: tz, y: maa(tx, tz), r: 1.6, label: 'Seisa järjekorras', fn() { const g = G(), n = o.jarje = (o.jarje || 0) + 1; g.say(g.P, ['järjekord ei liigu', 'liikus pool sammu', 'nüüd olen juba vana', 'keegi pakkus näkileiba'][(n - 1) % 4], 2.4); if (n == 3) { g.say(valvur, 'olgu, mine juba sisse', 2.6); g.add(60, 'seisid ausalt järjekorras'); } } });
      P.lopp();
    },
    sees: {
      saal: { h: 5.4, auk: false, valgus: { taevas: 0x9a80d0, maa: 0x302040 }, tee(K) {
        const M = pildid(K); M.emissiveIntensity = .45; const P = Pliiats(K), G = () => K.G, o = K.o, H = 5.4;
        K.pind(-15, -3.5, 10.5, 19.5, 0); P.lagi(0x2a2438, HALL, 0); P.lagi(0x14121c, HALL, H, 1);
        P.kere(0x3a2448, HALL.slice().reverse(), 0, .3, undefined, 99); P.kere(0x221a36, HALL.slice().reverse(), .3, H, undefined, 99); piirid(K, HALL, 0, H);
        const nurk = (s, y) => [DX - NX * .2 - NZ * s, y, DZ - NZ * .2 + NX * s]; P.nel(M, nurk(-1.3, 0), nurk(1.3, 0), nurk(1.3, 2.7), nurk(-1.3, 2.7), C.uks);
        K.uks(DX - NX * .2, DZ - NZ * .2, DA + PI, { to: null, label: 'Mine õue', w: 2.2 });
        const ruut = []; for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) { const x = -10 + i * 2, z = 3 + j * 2; P.nel(M, [x, .03, z + 1.96], [x + 1.96, .03, z + 1.96], [x + 1.96, .03, z], [x, .03, z], C.porand); ruut.push([x, z]); }
        const kuma = [0xff5ac0, 0x3ad8f0, 0xffd03a].map(c => { const m = K.mat(c, { emissive: c, transparent: true, opacity: .28 }), g = new T.Group(); for (let i = 0; i < 8; i++) { const r = ruut[(i * 7 + c % 11) % 25], q = new T.Mesh(new T.PlaneGeometry(1.9, 1.9), m); q.rotation.x = -H2; q.position.set(r[0] + 1, .05, r[1] + 1); g.add(q); } K.g.add(g); K.lahti(g); return g; });
        const kera = new T.Group(); kera.add(new T.Mesh(new T.IcosahedronGeometry(.55, 1), K.mat(0xdfe6ee, { emissive: 0x506070, flatShading: true }))); kera.position.set(-5, H - 1.1, 8); K.g.add(kera); K.lahti(kera); P.kast(0x555560, -5.02, H - .6, 7.98, -4.98, H, 8.02);
        K.tick((dt, t) => { kera.rotation.y += dt * .5; const n = Math.floor(t * 1.2) % 3; kuma.forEach((g, i) => g.visible = i == n); });
        P.kast(0x15161c, -7, 0, -2.4, -2, 1.05, -1.4); K.takista(-7, 0, -2.4, -2, 1.05, -1.4); P.kast(0xff5ac0, -6.9, .5, -1.4, -2.1, .62, -1.38); for (const x of [-5.6, -3.4]) P.kast(0x0a0a0e, x - .35, 1.05, -2.1, x + .35, 1.12, -1.5);
        for (const x of [-8.2, -.8]) { P.kast(0x101014, x - .5, 0, -2.4, x + .5, 1.8, -1.6); K.takista(x - .5, 0, -2.4, x + .5, 1.8, -1.6); for (const h of [.5, 1.3]) P.kast(0x44444c, x - .28, h - .28, -1.6, x + .28, h + .28, -1.56); }
        const dj = K.inimene({ x: -4.5, z: -2.6, a: 0, nimi: 'DJ Meduus', pose: 'tootab', look: { age: 29, top: 0x2ac0a0, hair: 0xe8e0d0, glasses: 1 }, jutt: ['soovilugu maksab naeratuse', 'ma mängin seda lugu viiendat korda', 'bass tuleb otse jõest'] });
        K.tegu({ id: 'lugu', x: -4.5, z: -.4, r: 1.5, label: 'Soovi lugu', fn() { const g = G(); g.fx?.('accordion'); g.say(dj, K.pick(['seda mul pole. on umbes selline', 'tuleb. homme', 'see on su ema lemmik v', 'panen aeglase, hoia kedagi']), 2.6); if (!o.lugu) { o.lugu = 1; g.add(40, 'soovisid DJ käest lugu'); } } });
        K.tegu({ id: 'tants', x: -5, z: 8, r: 3.5, label: 'Tantsi', fn() { const g = G(), n = o.tants = (o.tants || 0) + 1; g.cheer(g.P); g.say(g.P, K.pick(['vaata mu puusa', 'see on minu liigutus', 'põlv tegi klõps', 'keegi ei filmi v', 'ma olen vesi ise']), 2); if (n == 3) g.add(80, 'tantsisid Atlandise põranda soojaks'); } });
        [[-7.5, 6, 1, 0xe83a8a], [-3, 7, 0, 0x3a7ae8], [-6, 10.5, 1, 0xe8c83a], [-2.2, 11, 0, 0x8a3ae8]].forEach(([x, z, woman, top], i) => K.inimene({ x, z, a: i * 1.7, nimi: ['Kadi', 'Mikk', 'Triin', 'Priit'][i], pose: 'tantsib', look: { age: 22 + i * 3, woman: !!woman, top, hair: [0xd8b060, 0x2a1c14, 0x8a3a2a, 0x4a3018][i] }, jutt: [['MIS', 'kõvemini, ma ei kuule', 'see on mu lugu'][i % 3], 'tantsi, ära küsi'] }));
        P.kast(0x3a2a48, -12.9, 0, 6, -11.9, 1.05, 12); P.kast(0xc8a848, -12.95, 1.05, 5.95, -11.85, 1.1, 12.05); K.takista(-13, 0, 6, -11.85, 1.1, 12);
        P.nel(M, [-14.05, 2.2, 10.5], [-14.05, 2.2, 6.5], [-14.05, 4.2, 6.5], [-14.05, 4.2, 10.5], C.menyy);
        for (let i = 0; i < 9; i++) P.kast([0x3a8a4a, 0xc8802a, 0x8ac8e8][i % 3], -13.7, 1.35, 6.4 + i * .6, -13.55, 1.75, 6.55 + i * .6); P.kast(0x2a2030, -13.9, 1.25, 6.2, -13.4, 1.35, 11.8);
        for (const z of [7, 8.6, 10.2]) K.asi('baaripukk', -11.3, z, 0);
        const baar = K.inimene({ x: -13.3, z: 11.2, a: H2, nimi: 'baaridaam Kai', pose: 'seisab', look: { age: 33, woman: true, top: 0x15161a, hair: 0xa83a2a }, jutt: ['mida valame', 'klaas vett peale, usu mind', 'garderoobinumber on käe peal v'] });
        K.tegu({ id: 'olu', x: -10.9, z: 9.4, r: 1.6, label: 'Osta õlu (3 €)', fn() { const g = G(); if (!g.maksa?.(3)) return g.say(baar, 'raha enne, tants pärast', 2.2); g.fx?.('cash'); g.take('beer'); g.say(baar, 'ära põrandale vala', 2.2); } });
        for (const [x, z, a] of [[-8.4, 16.3, PI - .4], [-.8, 16, PI + .5]]) { K.asi('diivan', x, z, a, { col: 0x8a2a5a }); K.asi('laud_ymar', x + Math.sin(a) * 1.4, z + Math.cos(a) * 1.4, 0, { w: .7, d: .7 }); }
        const magaja = K.inimene({ x: 2.6, z: .6, a: -1, nimi: 'garderoobi Toomas', pose: 'seisab', look: { age: 58, top: 0x44506a, hair: 0x9a9a9a }, jutt: ['number seitseteist, ära kaota', 'üks king on mul siin juba nädal', 'jope eest ma vastutan, meheeest mitte'] });
        P.kast(0x4a3020, 1, 0, 1.4, 4.2, 1, 2); K.takista(1, 0, 1.4, 4.2, 1.05, 2); for (let i = 0; i < 6; i++) P.kast([0x3a4a6a, 0x6a3a2a, 0x2a5a3a][i % 3], 1.3 + i * .5, 1.1, -1.6, 1.65 + i * .5, 2, -1.4); P.kast(0x888890, 1.1, 2, -1.55, 4.4, 2.08, -1.47);
        K.tegu({ id: 'jope', x: 2.6, z: 2.8, r: 1.4, label: 'Küsi oma jope', fn() { const g = G(); g.say(magaja, K.pick(['see pole sinu oma, aga sobib', 'number on märg, ei loe', 'sul polnud jopet']), 2.6); if (!o.jope) { o.jope = 1; g.add(30, 'otsisid garderoobist jopet'); } } });
        P.lopp(); K.valgus(-5, 4.2, 8, 0xd060ff, 8, 16); K.valgus(-12, 3.4, 9, 0xffc070, 6, 9); K.valgus(3, 3.6, 3, 0x60c8ff, 6, 10);
      } }
    }, tapp: []
  });
}
