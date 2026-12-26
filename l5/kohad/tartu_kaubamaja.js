// Tartu kaubamaja (2005), the city department store at the corner of Riia and Turu street, here "Tartu Kaubakas": a big block of pale panels, long ribbon windows, a copper brown corner and a glazed entrance; inside two floors of a department store joined by an escalator. Frame: the middle of the house, +z the entrance side.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, VA = 0xe8e4da, HALL = 0x8f949a, VASK = 0x9a5a3a, PUNA = 0xc4262c, TU = 0x2a2c30, Y = 2.1;
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    return { kolm, nel,
      sein(m, x0, z0, x1, z1, y0, y1, u) { nel(m, [x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0], u); },
      kast(m, x0, y0, z0, x1, y1, z1) { this.sein(m, x0, z1, x1, z1, y0, y1); this.sein(m, x1, z0, x0, z0, y0, y1); this.sein(m, x1, z1, x1, z0, y0, y1); this.sein(m, x0, z0, x0, z1, y0, y1); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } }
    };
  };
  const cell = (x, y, w, h) => { const a = (x + 1) / 512, b = (x + w - 1) / 512, c = 1 - (y + h - 1) / 512, d = 1 - (y + 1) / 512; return [[a, c], [b, c], [b, d], [a, d]]; };
  const C = { pael: cell(0, 0, 128, 128), vaask: cell(128, 0, 128, 128), vitriin: cell(256, 0, 256, 128), silt: cell(0, 128, 512, 96), ale: cell(0, 224, 256, 96), lohn: cell(256, 224, 256, 64), riie: cell(0, 320, 256, 64), manni: cell(256, 288, 256, 64), elek: cell(256, 352, 256, 64), uks: cell(0, 384, 192, 128) };
  let PILT;
  const pildid = K => PILT ||= K.tex(512, 512, g => {
    const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, t = (q, x, y, px, c, w = 500) => { g.fillStyle = c; g.font = `${px}px "Lilita One","Arial Black",sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, x, y, w); };
    let s = 3; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    F('#e8e4da', 0, 0, 128, 128); F('#3d5566', 0, 36, 128, 58); F('#7391a5', 0, 40, 128, 14); for (let x = 0; x < 128; x += 32) F('#c9ccce', x, 36, 3, 58); F('#c8c3b6', 0, 110, 128, 2); F('#c8c3b6', 62, 0, 2, 36);
    F('#9a5a3a', 128, 0, 128, 128); for (let y = 0; y < 128; y += 16) { F('#7c4630', 128, y, 128, 2); for (let x = 128 + (y % 32); x < 256; x += 32) F('#b06c46', x, y + 2, 12, 14); } F('#31454f', 150, 40, 24, 60); F('#31454f', 214, 40, 24, 60);
    F('#2a2c30', 256, 0, 256, 128); F('#8fb8c8', 262, 8, 244, 112); for (const x of [342, 424]) F('#2a2c30', x, 8, 6, 112); for (const [x, c] of [[300, '#c4262c'], [384, '#2e5a8a'], [466, '#d8a020']]) { g.fillStyle = '#e8c8a8'; g.beginPath(); g.arc(x, 36, 10, 0, 7); g.fill(); g.fillStyle = c; g.beginPath(); g.moveTo(x - 12, 48); g.lineTo(x + 12, 48); g.lineTo(x + 22, 104); g.lineTo(x - 22, 104); g.fill(); F('#333', x - 8, 104, 4, 16); F('#333', x + 4, 104, 4, 16); }
    F('#c4262c', 0, 128, 512, 96); t('TARTU KAUBAKAS', 256, 179, 58, '#fff', 490);
    F('#ffd23a', 0, 224, 256, 96); t('ALE -70%', 128, 258, 46, '#c4262c'); t('eile oli -80', 128, 298, 24, '#22262c');
    for (const [q, x, y, c] of [['LÕHNAD', 256, 224, '#6a2a5a'], ['RIIDED', 0, 320, '#24486a'], ['MÄNGUASJAD', 256, 288, '#2e6a3a'], ['ELEKTROONIKA', 256, 352, '#2a2c30']]) { F(c, x, y, 256, 64); t(q, x + 128, y + 34, 34, '#fff', 240); }
    F('#2a2c30', 0, 384, 192, 128); F('#9fc4d8', 8, 392, 176, 120); for (const x of [52, 94, 140]) F('#2a2c30', x, 392, 5, 120); F('#d8d8d8', 82, 448, 8, 26); F('#d8d8d8', 108, 448, 8, 26);
  });
  const rida = (P, m, x0, z0, x1, z1, y0, y1, u, lai) => { const L = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.round(L / lai)), dx = (x1 - x0) / n, dz = (z1 - z0) / n; for (let i = 0; i < n; i++) P.sein(m, x0 + dx * i, z0 + dz * i, x0 + dx * (i + 1), z0 + dz * (i + 1), y0, y1, u); };
  const X0 = -39.4, X1 = 38.7, Z0 = -53.4, Z1 = 53;
  const kere = (K, P, M, lahe) => {
    const m = c => lahe ? M : K.mat(c), u = c => lahe ? C[c] : undefined, sein = (x0, z0, x1, z1, y0, y1, k, v, lai = 5) => rida(P, m(v), x0, z0, x1, z1, y0, y1, u(k), lahe ? lai : 500);
    const L = [[X0, Z1], [X1, Z1], [X1, Z0], [X0, Z0]];
    for (let i = 0; i < 4; i++) { const [a, b] = L[i], [c, d] = L[(i + 1) % 4]; if (i == 0) continue; sein(a, b, c, d, -2, 4, 'vaask', HALL); for (let y = 4; y < 20; y += lahe ? 4 : 16) sein(a, b, c, d, y, y + (lahe ? 4 : 16), 'pael', VA); }
    sein(-18, Z1, X1, Z1, -2, Y, 'vaask', HALL); sein(-18, Z1, 13, Z1, Y, Y + 4.2, 'vitriin', HALL, 8); sein(25, Z1, X1, Z1, Y, Y + 4.2, 'vitriin', HALL, 7); sein(13, Z1, 25, Z1, Y, Y + 4.2, 'vitriin', HALL, 6);
    for (let y = Y + 4.2; y < 19.5; y += lahe ? 4 : 20) sein(-18, Z1, X1, Z1, y, Math.min(20, y + (lahe ? 4 : 20)), 'pael', VA);
    for (let y = -2; y < 22; y += lahe ? 4 : 24) { sein(X0, Z1 + 1.2, -18, Z1 + 1.2, y, y + (lahe ? 4 : 24), 'vaask', VASK); }
    sein(-18, Z1 + 1.2, -18, Z1, -2, 22, 'vaask', VASK, 8); sein(X0, Z1, X0, Z1 + 1.2, -2, 22, 'vaask', VASK, 8);
    P.nel(TU, [X0, 20, Z1], [X1, 20, Z1], [X1, 20, Z0], [X0, 20, Z0]); P.nel(TU, [X0, 22, Z1 + 1.2], [-18, 22, Z1 + 1.2], [-18, 22, Z1 - 16], [X0, 22, Z1 - 16]);
    P.sein(m(VASK), -18, Z1, -18, Z1 - 16, 20, 22); P.sein(m(VASK), X0, Z1 - 16, X0, Z1, 20, 22); P.sein(m(VASK), -18, Z1 - 16, X0, Z1 - 16, 20, 22);
    P.kast(HALL, -20, 20, -30, 25, 23.5, 5); P.kast(VA, X0 - .2, 20, Z0 - .2, X1 + .2, 20.5, Z0 + .3);
    if (!lahe) return;
    P.sein(M, 16, Z1 + .08, 22, Z1 + .08, Y, Y + 3.6, C.uks); P.kast(TU, 12.5, Y + 4, Z1, 25.5, Y + 4.4, Z1 + 3.4); for (const x of [13, 25]) P.kast(0xc8ccd0, x - .1, Y - .3, Z1 + 3, x + .1, Y + 4, Z1 + 3.2);
    P.sein(M, 8, Z1 + .15, 30, Z1 + .15, 13.6, 17.8, C.silt); P.sein(M, X0, Z0 + 46, X0, Z0 + 68, 13, 17, C.silt); P.sein(M, -38, Z1 + 1.3, -20, Z1 + 1.3, 17, 20.4, C.silt);
    P.sein(M, 27, Z1 + .1, 35, Z1 + .1, Y + .6, Y + 3.6, C.ale);
    P.kast(HALL, 11, -.5, Z1, 27, Y, Z1 + 3.6);
  };

  Koht({
    id: 'tartu_kaubamaja', nimi: 'Tartu Kaubakas', x: 117524, z: 113930, a: -PI / 4, r: 72, kaugus: 500, etak: [736713], takso: [117496, 114031, -.8],
    kauge(K) { const P = Pliiats(K); kere(K, P, null, 0); P.lopp(); },
    valis(K) {
      const M = pildid(K), P = Pliiats(K), G = () => K.G; M.emissiveIntensity = .14; kere(K, P, M, 1);
      const maa = (x, z) => G()?.W?.ground ? G().W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      const m0 = Math.min(maa(19, Z1 + 9), Y - .2), n = Math.max(1, Math.ceil((Y - m0) / .28));
      for (let i = 1; i <= n; i++) { const y = Y - i * (Y - m0) / n, z = Z1 + 3.6 + (i - 1) * .4; P.kast(i % 2 ? 0xb8b4aa : 0xa8a49a, 13, -.5, z, 25, y, z + .4); K.pind(13, z, 25, z + .4, y); }
      K.pind(11, Z1, 27, Z1 + 3.6, Y); P.lopp();
      K.takista(X0, -3, Z0, X1, 20, Z1); K.takista(X0, -3, Z1, -18, 20, Z1 + 1.2); for (const x of [13, 25]) K.ring(x, Z1 + 3.1, .15, 0, 6);
      K.uks(19, Z1 + .7, 0, { to: 'all', label: 'Astu Kaubakasse', y: Y, w: 4 });
      const mees = K.inimene({ x: 27.5, z: Z1 + 2.4, y: Y, a: -.4, nimi: 'Raul', pose: 'seisab', jutt: ['ootan naist. kolmandat tundi', 'sisse minna on lihtne', 'kingapoes on mu teine kodu', 'ale on püsiv nähtus'], look: { age: 47, top: 0x44506a, hair: 0x4a3a2a } });
      K.tegu({ id: 'vitriin', x: 2, z: Z1 + 6, y: maa(2, Z1 + 6), r: 2.2, label: 'Vaata vaateakent', fn() { G().say(G().P, K.pick(['mannekeen on paremini riides', 'see jope maksab rohkem kui opel', 'klaasi taga on soe elu']), 2.6); } });
      K.tegu({ id: 'raul', x: 27, z: Z1 + 3.2, y: Y, label: 'Lohuta meest', fn() { G().say(mees, K.pick(['aitäh, vend', 'ta ütles viis minutit. hommikul', 'kas sul autos ruumi on']), 2.4); } });
    },
    sees: {
      all: { h: 4.6, valgus: { taevas: 0xfffaf0, maa: 0x9a9088 }, tee(K) {
        const M = pildid(K); M.emissiveIntensity = .4; const P = Pliiats(K), G = () => K.G, o = K.o, H = Y + 4.6, x0 = 6, x1 = 34, z0 = 30, z1 = 52.6;
        saal(K, P, x0, x1, z0, z1, H, 0xe8e2d4, 0xcfc8b8);
        P.sein(M, 21, z1 - .02, 17, z1 - .02, Y, Y + 3.4, C.uks); K.uks(19, z1 - .15, PI, { to: null, label: 'Mine tänavale', y: Y, w: 3 });
        P.sein(M, 8, z0 + .03, 13, z0 + .03, Y + 2.9, Y + 4, C.lohn); P.sein(M, 17, z0 + .03, 22, z0 + .03, Y + 2.9, Y + 4, C.riie);
        P.sein(M, x0 + .03, 40, x0 + .03, 46, Y + 2.2, Y + 4, C.ale);
        const esk = (x, a, b) => { for (let i = 0; i < 14; i++) { const z = 41 - i * .55, y = Y + i * .28; P.kast(i % 2 ? 0x4a4d52 : 0x62666c, x - .8, y, z - .55, x + .8, y + .28, z); } for (const s of [-1, 1]) { const q = [[x + s * .85, Y + .9, 41.3], [x + s * .85, Y + 4.7, 33.3], [x + s * .85, Y + 5, 33.3], [x + s * .85, Y + 1.2, 41.3]]; P.nel(0x15161a, ...q); P.nel(0x15161a, q[1], q[0], q[3], q[2]); P.nel(0xb8bec4, [x + s * .85, Y, 41.3], [x + s * .85, Y + 3.9, 33.3], q[1], q[0]); P.nel(0xb8bec4, [x + s * .85, Y + 3.9, 33.3], [x + s * .85, Y, 41.3], q[0], q[1]); } K.takista(x - .9, Y, 33, x + .9, Y + 4, 41); };
        esk(31.5); K.uks(31.5, 41.3, 0, { to: 'yles', label: 'Sõida eskalaatoriga üles', y: Y, w: 1.6 });
        for (const [x, z] of [[10, 34], [14.5, 34]]) { K.asi('vitriin', x, z, 0, { y: Y }); for (let i = 0; i < 6; i++) P.kast([0xd87aa0, 0x7ab0d8, 0xd8b050][i % 3], x - .7 + i * .26, Y + 2.02, z - .1, x - .58 + i * .26, Y + 2.3 + (i % 2) * .08, z + .02); }
        const myyja = K.inimene({ x: 12.2, z: 32, y: Y, a: 0, nimi: 'Kristi', pose: 'seisab', look: { age: 31, woman: true, top: 0x2a2a30, hair: 0xd8b060 }, jutt: ['uus lõhn: männimets ja bensiin', 'proovige, tasuta on üks pihk', 'kliendikaart on v', 'kingituse pakin sisse'] });
        K.tegu({ id: 'lohn', x: 12.2, z: 36, y: Y, r: 1.5, label: 'Piserda lõhna', fn() { const g = G(), n = o.lohn = (o.lohn || 0) + 1; g.fx?.('splash'); g.say(g.P, ['nüüd lõhnan nagu lillepood', 'kaks kihti, et jätkuks', 'ma ise ka ei talu seda'][(n - 1) % 3], 2.4); if (n == 3) { g.say(myyja, 'aitab, muidu evakueerime', 2.6); g.add(60, 'lõhnastasid terve korruse'); } } });
        for (const [x, z, a] of [[20, 34.5, 0], [24, 34.5, 0], [22, 40, H2]]) K.asi('riidestange', x, z, a, { y: Y });
        for (const x of [26.5, 27.8]) K.asi('mannekeen', x, 31.2, 0, { y: Y });
        K.tegu({ id: 'jope', x: 22, z: 36.3, y: Y, r: 1.5, label: 'Proovi jopet', fn() { const g = G(), n = o.jope = (o.jope || 0) + 1; g.fx?.('pick'); g.say(g.P, K.pick(['käised on põlvedeni', 'näen välja nagu õpetaja', 'hinnasilt ehmatas rohkem', 'selles võiks abielluda']), 2.6); if (n == 1) g.add(40, 'proovisid jopet selga'); } });
        K.tegu({ id: 'mannekeen', x: 27.2, z: 32.6, y: Y, r: 1.3, label: 'Tervita mannekeeni', fn() { const g = G(); g.say(g.P, K.pick(['tere. vaikne tüüp', 'ta ei vasta, nagu eks']), 2.4); if (!o.mann) { o.mann = 1; g.add(50, 'ajasid mannekeeniga juttu'); } } });
        K.asi('kassa', 9, 47, H2, { y: Y }); const kassa = K.inimene({ x: 7.4, z: 47, y: Y, a: H2, nimi: 'kassapidaja Ene', pose: 'seisab', look: { age: 55, woman: true, top: PUNA, hair: 0x6a3a2a, glasses: 1 }, jutt: ['kilekotti v', 'tšekk tuleb, lint on pikk', 'järgmine, ka siis kui sa oled üksi'] });
        K.tegu({ id: 'kinge', x: 10.6, z: 47, y: Y, r: 1.3, label: 'Osta sõbrale sokid (3 €)', fn() { const g = G(); if (!g.maksa?.(3)) return g.say(kassa, 'raha enne', 2); g.say(g.P, 'kingitus on olemas', 2.2); if (!o.sokk) { o.sokk = 1; g.add(80, 'ostsid sõbrale sokid'); } } });
        for (const x of [17, 22]) K.asi('rongipink', x, 47.5, PI, { y: Y });
        P.lopp(); K.valgus(14, Y + 4, 41, 0xfff4e0, 9, 18); K.valgus(27, Y + 4, 38, 0xfff4e0, 8, 16);
      } },
      yles: { h: 4.6, valgus: { taevas: 0xfffaf0, maa: 0x9a9088 }, tee(K) {
        const M = pildid(K); M.emissiveIntensity = .4; const P = Pliiats(K), G = () => K.G, o = K.o, H = Y + 4.6, x0 = 6, x1 = 34, z0 = 30, z1 = 52.6;
        saal(K, P, x0, x1, z0, z1, H, 0xdfe6ea, 0x8a9a7a);
        P.kast(0x22262c, 30.6, Y, 33, 32.4, Y + .03, 40); for (let i = 0; i < 8; i++) P.kast(0x62666c, 30.7, Y + .03, 34 + i * .7, 32.3, Y + .05, 34.4 + i * .7);
        for (const x of [30.5, 32.4]) { P.kast(0xb8bec4, x, Y, 33, x + .1, Y + 1, 40); K.takista(x, Y, 33, x + .1, Y + 1, 40); } P.kast(0xb8bec4, 30.5, Y, 32.9, 32.5, Y + 1, 33); K.takista(30.5, Y, 32.9, 32.5, Y + 1, 33);
        K.uks(31.5, 40.4, 0, { to: 'all', label: 'Sõida alla', y: Y, w: 1.6 });
        P.sein(M, 9, z0 + .03, 15, z0 + .03, Y + 2.9, Y + 4.2, C.manni); P.sein(M, 21, z0 + .03, 27, z0 + .03, Y + 2.9, Y + 4.2, C.elek);
        for (const x of [9, 13]) K.asi('riiul_pood', x, 31, 0, { y: Y, t: 'muu' });
        const karu = (x, y, z, c) => { P.kast(c, x - .16, y, z - .1, x + .16, y + .34, z + .1); P.kast(c, x - .12, y + .34, z - .1, x + .12, y + .56, z + .1); for (const s of [-1, 1]) P.kast(c, x + s * .1 - .04, y + .56, z - .04, x + s * .1 + .04, y + .64, z + .04); P.kast(TU, x - .06, y + .46, z + .1, x + .06, y + .5, z + .11); };
        P.kast(0x8a6a4a, 7, Y, 36, 9.4, Y + .8, 38.4); K.takista(7, Y, 36, 9.4, Y + .8, 38.4); for (let i = 0; i < 3; i++) karu(7.5 + i * .7, Y + .8, 36.4, [0x9a6a3a, 0xd8c8a0, 0x6a4a2a][i]);
        const rong = new T.Group(); for (let i = 0; i < 3; i++) { const b = new T.Mesh(new T.BoxGeometry(.3, .18, .16), K.mat([PUNA, 0x2e5a8a, 0xd8a020][i])); rong.add(b); } K.g.add(rong); K.lahti(rong);
        let kiire = 0; K.tick((dt, t) => { kiire = Math.max(0, kiire - dt); rong.children.forEach((b, i) => { const q = (rong.userData.q = (rong.userData.q || 0) + (i ? 0 : dt * (kiire ? 5 : 1.2))) - i * .48; b.position.set(8.2 + Math.cos(q) * .75, Y + .92, 37.5 + Math.sin(q) * .65); b.rotation.y = -q - H2; }); });
        K.tegu({ id: 'rong', x: 10.6, z: 37.2, y: Y, r: 1.5, label: 'Lükka mängurongile hoogu', fn() { const g = G(); kiire = 5; g.fx?.('clank'); g.say(g.P, K.pick(['TŠUHH TŠUHH', 'kiirem kui Edelaraudtee', 'ma olen jälle viiene']), 2.4); if (!o.rong) { o.rong = 1; g.add(60, 'mängisid poes rongiga'); } } });
        for (let i = 0; i < 4; i++) { K.asi('telekas', 19 + i * 2.2, 31.2, 0, { y: Y }); }
        const poiss = K.inimene({ x: 17.5, z: 33, y: Y, a: .5, nimi: 'müügimees Sten', pose: 'seisab', look: { age: 24, top: PUNA, hair: 0x2a1c14 }, jutt: ['see telekas on suurem kui su sein', 'garantii katab kõik peale sinu', 'järelmaks on armas asi', 'patareid eraldi'] });
        K.tegu({ id: 'tele', x: 22, z: 33, y: Y, r: 1.5, label: 'Vaheta kanalit', fn() { const g = G(); g.fx?.('clank'); g.say(g.P, K.pick(['kõigil neljal ilmateade', 'jälle see kokasaade', 'mina olen ekraanil. kaamera']), 2.4); if (!o.tele) { o.tele = 1; g.say(poiss, 'see pole teie diivan', 2.4); g.add(30, 'vaatasid poes telekat'); } } });
        for (const x of [12, 18, 24]) { K.asi('laud_ymar', x, 48, 0, { y: Y }); for (const s of [-1, 1]) K.asi('tool', x + s * .85, 48, -s * H2, { y: Y }); K.iste(x - .85, 48, H2, { y: Y }); }
        K.asi('kohvimasin', 30, 51.6, PI, { y: Y + .95 }); P.kast(0x6a4a32, 28, Y, 51, 32, Y + .95, 52.4); K.takista(28, Y, 51, 32, Y + 1, 52.4);
        const tadi = K.inimene({ x: 29, z: 49.8, y: Y, a: PI, nimi: 'kohviku Tiina', pose: 'seisab', look: { age: 40, woman: true, top: 0x2e6a3a, hair: 0x3a2a1a }, jutt: ['kook on tänane, vist', 'kohv teeb inimeseks', 'aknast näeb kogu Riia tänavat'] });
        K.tegu({ id: 'kook', x: 28, z: 48.8, y: Y, r: 1.4, label: 'Söö kooki (3 €)', fn() { const g = G(); if (!g.maksa?.(3)) return g.say(tadi, 'kook ootab raha', 2); g.fx?.('gulp'); g.say(g.P, K.pick(['kreemi on ninal ka', 'dieet algab esmaspäeval']), 2.4); if (!o.kook) { o.kook = 1; g.add(60, 'sõid kaubamajas kooki'); } } });
        P.lopp(); K.valgus(13, Y + 4, 40, 0xf4f8ff, 9, 18); K.valgus(25, Y + 4, 42, 0xfff4e0, 9, 18);
      } }
    }, tapp: []
  });
  function saal(K, P, x0, x1, z0, z1, H, sv, pv) {
    K.pind(x0, z0, x1, z1, Y);
    P.nel(pv, [x0, Y, z1], [x1, Y, z1], [x1, Y, z0], [x0, Y, z0]); P.nel(0xf4f2ee, [x0, H, z0], [x1, H, z0], [x1, H, z1], [x0, H, z1]);
    for (const [a, b, c, d] of [[x0, z0, x1, z0], [x1, z0, x1, z1], [x1, z1, x0, z1], [x0, z1, x0, z0]]) { P.sein(0x8a8680, a, b, c, d, Y, Y + .2); P.sein(sv, a, b, c, d, Y + .2, H); }
    for (const [a, b, c, d] of [[x0 - .3, z0, x0, z1], [x1, z0, x1 + .3, z1], [x0, z0 - .3, x1, z0], [x0, z1, x1, z1 + .3]]) K.takista(a, Y, b, c, H, d);
    for (let x = x0 + 4; x < x1 - 2; x += 6) for (let z = z0 + 4; z < z1; z += 6) P.nel(K.mat(0xffffff, { emissive: 0xfff8e8 }), [x - .6, H - .02, z - .6], [x + .6, H - .02, z - .6], [x + .6, H - .02, z + .6], [x - .6, H - .02, z + .6]);
    for (const x of [16, 24.5]) { P.kast(VA, x - .25, Y, 42.8, x + .25, H, 43.3); K.takista(x - .25, Y, 42.8, x + .25, H, 43.3); }
  }
}
