// Tartu bussijaam: the bus station built into the Tasku shopping centre (2008), here "PÜKSITASKU": one glass house of six floors with the platforms in the slot that opens to the north-east, the waiting hall behind them and a bit of the mall beside it. Frame: the middle of the real outline, +z south-east.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, VA = 0xdfe2e4, HALL = 0x6a7078, TU = 0x2a2c30, KOL = 0xf2b822;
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
  const C = { klaas: cell(0, 0, 128, 128), pood: cell(128, 0, 256, 128), uks: cell(384, 0, 128, 128), jaam: cell(0, 128, 512, 64), tasku: cell(0, 192, 512, 96), tabel: cell(0, 288, 256, 160), kassa: cell(256, 288, 256, 64), raamat: cell(256, 352, 256, 64), pitsa: cell(256, 416, 256, 64), buss: cell(0, 448, 256, 64) };
  let PILT;
  const pildid = K => PILT ||= K.tex(512, 512, g => {
    const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, t = (q, x, y, px, c, w = 500) => { g.fillStyle = c; g.font = `${px}px "Lilita One","Arial Black",sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, x, y, w); };
    F('#4a6b80', 0, 0, 128, 128); F('#7fa4b8', 0, 0, 128, 40); F('#dfe2e4', 0, 108, 128, 20); for (let x = 0; x < 128; x += 32) F('#c8ccd0', x, 0, 3, 108); F('#c8ccd0', 0, 66, 128, 2);
    F('#2a2c30', 128, 0, 256, 128); F('#a8c8d4', 134, 14, 244, 114); for (let x = 134; x < 380; x += 61) F('#2a2c30', x, 14, 5, 114); ['#c4262c', '#2e6a3a', '#d8a020', '#6a2a5a'].forEach((c, i) => { F(c, 146 + i * 61, 80, 38, 22); F('#fff', 148 + i * 61, 28, 34, 14); });
    F('#2a2c30', 384, 0, 128, 128); F('#9fc4d8', 390, 8, 116, 120); F('#2a2c30', 446, 8, 4, 120); F('#eee', 436, 66, 6, 24); F('#eee', 454, 66, 6, 24);
    F('#14324e', 0, 128, 512, 64); t('TARTU BUSSIJAAM', 256, 162, 44, '#fff', 490);
    F('#f2b822', 0, 192, 512, 96); t('PÜKSITASKU', 256, 243, 62, '#22262c', 480);
    F('#0b1018', 0, 288, 256, 160); t('VÄLJUMINE', 128, 306, 22, '#ffd23a'); ['12:00 TALLINN  2', '12:15 PÄRNU  4', '12:40 NARVA  1', '13:05 VÕRU  3', '23:59 KOJU  ??'].forEach((q, i) => t(q, 128, 338 + i * 24, 19, i == 4 ? '#ff8a6a' : '#e8f0f8', 240));
    for (const [q, x, y, c] of [['PILETID', 256, 288, '#14324e'], ['RAAMATUD', 256, 352, '#6a3a20'], ['PITSA', 256, 416, '#a8261e'], ['PERROON 1 2 3 4', 0, 448, '#2e6a3a']]) { F(c, x, y, 256, 64); t(q, x + 128, y + 34, 32, '#fff', 240); }
  });
  const rida = (P, m, x0, z0, x1, z1, y0, y1, u, lai) => { const L = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.round(L / lai)), dx = (x1 - x0) / n, dz = (z1 - z0) / n; for (let i = 0; i < n; i++) P.sein(m, x0 + dx * i, z0 + dz * i, x0 + dx * (i + 1), z0 + dz * (i + 1), y0, y1, u); };
  const OUT = [[-33.6, -29.3], [-4.9, -24.3], [-3.5, -26.2], [2.3, -34.8], [46, -29.3], [73.5, -27.2], [72.3, -11.5], [79.7, 2.3], [79.5, 26.5], [20.5, 16], [-21.7, 8.7], [-21.4, 17.9], [-29.9, 25.7], [-30.1, 47.4], [69.9, 47.9], [70, 58.4], [-2.8, 58], [-81.3, 57], [-81.5, -6.9], [-85.2, -7], [-85.4, -13.6], [-81.1, -13.9], [-81.3, -25], [-78.3, -28.8], [-67.7, -31.3], [-53.5, -31.6]];
  const PAR = (() => { let s = 0; OUT.forEach(([x, z], i) => { const [u, v] = OUT[(i + 1) % OUT.length]; s += x * v - u * z; }); return s > 0; })();
  const AAR = PAR ? OUT.slice().reverse() : OUT;
  const kere = (K, P, M, lahe) => {
    const m = c => lahe ? M : K.mat(c), u = c => lahe ? C[c] : undefined;
    for (let i = 0; i < AAR.length; i++) {
      const [a, b] = AAR[i], [c, d] = AAR[(i + 1) % AAR.length];
      rida(P, m(HALL), a, b, c, d, -1.5, 4.2, u('pood'), lahe ? 8 : 30);
      for (let k = 0; k < (lahe ? 5 : 1); k++) rida(P, m(0x5a7a90), a, b, c, d, lahe ? 4.2 + k * 3.9 : 4.2, lahe ? 8.1 + k * 3.9 : 23.8, u('klaas'), lahe ? 4 : 30);
    }
    for (const f of T.ShapeUtils.triangulateShape(AAR.map(p => new T.Vector2(...p)), [])) { const [a, b, c] = f.map(i => [AAR[i][0], 23.7, AAR[i][1]]), yles = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]) > 0; P.kolm(0x3a3d42, a, yles ? b : c, yles ? c : b); }
    if (!lahe) return;
    P.kast(HALL, -60, 23.7, -15, -35, 26, 5); P.kast(HALL, 30, 23.7, -20, 55, 25.5, 0);
  };
  const BUSS = [[-4, 27, 0x2e6a3a, 'TALLINN'], [20, 40, 0xd8d8d4, 'PÄRNU'], [46, 29, 0x24486a, 'VÕRU']];

  Koht({
    id: 'tartu_bussijaam', nimi: 'Tartu bussijaam', x: 117740, z: 113890, a: PI / 4, r: 100, kaugus: 500, etak: [5692831], takso: [117828.5, 113862.5, -1.77],
    kauge(K) { const P = Pliiats(K); kere(K, P, null, 0); P.lopp(); },
    valis(K) {
      const M = pildid(K), P = Pliiats(K), G = () => K.G; M.emissiveIntensity = .14; kere(K, P, M, 1);
      for (let i = 0; i < AAR.length; i++) { const [a, b] = AAR[i], [c, d] = AAR[(i + 1) % AAR.length], L = Math.hypot(c - a, d - b); K.kastR((a + c) / 2, (b + d) / 2, Math.atan2(-(d - b), c - a), L / 2, .25, -2, 23, null); }
      P.sein(M, -29.75, 44, -29.9, 28, 4.3, 6.3, C.jaam); P.sein(M, 72, 47.7, 36, 47.6, 9, 14, C.tasku); P.sein(M, 79.95, 26, 79.95, 4, 8.5, 12, C.tasku); P.sein(M, 34, 58.6, 62, 58.65, 16, 20, C.tasku);
      P.sein(M, -29.8, 38.6, -29.85, 33.4, 0, 3.4, C.uks); P.sein(M, 80, 16, 80, 10, -.4, 3.4, C.uks);
      K.uks(-29.55, 36, H2, { to: 'jaam', label: 'Mine bussijaama', w: 4 }); K.uks(80.1, 13, H2, { to: 'keskus', label: 'Mine Püksitaskusse', w: 4 });
      P.kast(0xc8ccd0, -22, 3.7, 32.4, 66, 3.95, 35.6); P.sein(M, -20, 35.7, -6, 35.7, 3.0, 3.7, C.buss); P.sein(M, 36, 32.3, 22, 32.3, 3.0, 3.7, C.buss);
      for (let x = -20; x <= 64; x += 12) { P.kast(TU, x - .1, -1, 33.9, x + .1, 3.7, 34.1); K.ring(x, 34, .14, -1, 4); }
      const ratas = (x, z) => { const w = K.mesh(new T.CylinderGeometry(.55, .55, .35, 10), K.mat(0x141518), x, .5, z); w.rotation.x = H2; };
      for (const [x, z, c, siht] of BUSS) {
        P.kast(c, x - 6, .55, z - 1.3, x + 6, 3.2, z + 1.3); P.kast(0x1c252e, x - 5.9, 1.7, z - 1.32, x + 4.6, 2.7, z + 1.32); P.kast(0x1c252e, x + 5.4, 1.3, z - 1.2, x + 6.03, 2.8, z + 1.2); P.kast(VA, x - 5.8, 3.2, z - 1.1, x + 5.8, 3.4, z + 1.1);
        for (const dx of [-4, 4]) for (const s of [-1.2, 1.2]) ratas(x + dx, z + s);
        for (const s of [-.7, .7]) P.kast(0xfff2c0, x + 6, .8, z + s - .15, x + 6.05, 1, z + s + .15);
        const q = K.silt(siht, 2.2, .5, { bg: '#0b0d12', fg: '#ffd23a' }); q.position.set(x + 6.06, 3, z); q.rotation.y = H2; K.g.add(q);
        K.takista(x - 6, 0, z - 1.4, x + 6, 3.4, z + 1.4);
      }
      for (const x of [2, 14, 30]) K.asi('rongipink', x, 33.4, PI, {});
      P.lopp();
      const juht = K.inimene({ x: 3.6, z: 29.4, a: 0, nimi: 'bussijuht Margus', pose: 'seisab', jutt: ['väljume täpselt. umbes', 'pagas luugi alla, sõber jääb salongi', 'bussis õlut ei avata. valju häälega', 'Tallinn kaks ja pool tundi, kui lehma teel pole'], look: { age: 50, top: 0x2a3a5a, hair: 0x6a6a6a } });
      K.inimene({ x: 16.8, z: 33, a: 0, nimi: 'tudeng Mari', pose: 'seisab', jutt: ['lähen nädalavahetuseks koju pesu pesema', 'mu buss oli just siin', 'ema saadab purkidega tagasi'], look: { age: 21, woman: true, top: 0x8a3a6a, hair: 0x8a5a2a } });
      K.tegu({ id: 'juht', x: 3.6, z: 31, label: 'Küsi kas buss läheb', fn() { G().say(juht, K.pick(['läheb küll, aga mitte sinuga', 'kohe, kohvi on veel pool', 'kui pilet on, siis läheb']), 2.6); } });
      K.tegu({ id: 'koputa', x: 20, z: 38, r: 1.8, label: 'Lehvita bussile', fn() { const g = G(); g.say(g.P, K.pick(['head teed, võõras', 'keegi lehvitas vastu', 'see oli vale buss']), 2.4); if (!K.o.lehv) { K.o.lehv = 1; g.add(30, 'lehvitasid bussile'); } } });
    },
    sees: {
      jaam: { h: 4.2, valgus: { taevas: 0xf4f8ff, maa: 0x8a8a84 }, tee(K) {
        const M = pildid(K); M.emissiveIntensity = .4; const P = Pliiats(K), G = () => K.G, o = K.o, x0 = -54, x1 = -30.4, z0 = 27, z1 = 46.5, H = 4.2;
        saal(K, P, x0, x1, z0, z1, H, 0xe4e6e2, 0x9a9690);
        P.sein(M, x1 - .03, 34, x1 - .03, 38, 0, 3.2, C.uks); K.uks(x1 - .15, 36, -H2, { to: null, label: 'Mine perroonile', w: 3 });
        P.sein(M, -38, z0 + .03, -34, z0 + .03, 0, 3.2, C.uks); K.uks(-36, z0 + .15, 0, { to: 'keskus', label: 'Mine kaubanduskeskusse', w: 2.6 });
        P.sein(M, x0 + .03, 41, x0 + .03, 36, 1.6, 3.6, C.tabel); P.sein(M, x0 + .03, 34, x0 + .03, 29, 2.8, 3.8, C.kassa);
        P.kast(0x14324e, -52, 0, 29, -51, 1.1, 34); K.takista(-52, 0, 29, -51, 1.2, 34); P.kast(VA, -52.1, 1.1, 28.9, -50.9, 1.18, 34.1);
        const kassa = K.inimene({ x: -53, z: 31.5, a: H2, nimi: 'piletimüüja Ülle', pose: 'seisab', look: { age: 59, woman: true, top: 0x2a5a8a, hair: 0xa8886a, glasses: 1 }, jutt: ['ühe otsa v edasi-tagasi', 'akna all kohti enam pole', 'rahakott jäi vist bussi', 'järgmine väljub varsti, eelmine juba'] });
        K.tegu({ id: 'pilet', x: -49.9, z: 31.5, r: 1.3, label: 'Osta pilet koju (4 €)', fn() { const g = G(); if (!g.maksa?.(4)) return g.say(kassa, 'koju saab jala ka', 2.2); const n = o.pilet = (o.pilet || 0) + 1; g.say(kassa, K.pick(['koht 13, akna all', 'buss läks just. pilet kehtib homme', 'ära kaota ära']), 2.6); if (n == 1) g.add(60, 'ostsid koju pileti'); } });
        K.tegu({ id: 'tabel', x: -52, z: 38.5, r: 1.6, label: 'Uuri väljumisi', fn() { G().say(G().P, K.pick(['23:59 KOJU. see on meie', 'Narva buss, ei julge', 'kõik lähevad, mina jään']), 2.4); } });
        for (const z of [33, 37, 41]) for (const x of [-45, -40]) K.asi('ootetoolid', x, z, H2, {});
        K.iste(-44.6, 33, H2, {});
        K.asi('automaat', -46, z1 - .5, PI, {}); K.tegu({ id: 'kohv', x: -46, z: z1 - 1.8, r: 1.2, label: 'Võta automaadikohv (1 €)', fn() { const g = G(); if (!g.maksa?.(1)) return g.say(g.P, 'münt puudu', 1.8); g.fx?.('gulp'); g.say(g.P, K.pick(['maitseb nagu buss', 'kuum ja süüdimatu', 'silmad lahti']), 2.4); if (!o.kohv) { o.kohv = 1; g.add(30, 'jõid jaamas kohvi'); } } });
        K.inimene({ x: -40, z: 37.1, a: H2, nimi: 'vanaisa Juhan', pose: 'istub', look: { age: 79, top: 0x5a4a3a, hair: 0xd8d8d8 }, jutt: ['ootan Võru bussi', 'kotis on õunad ja saladus', 'vanasti oli jaam väiksem ja ilusam', 'istu, aega on'] });
        K.inimene({ x: -35, z: 43, a: -2.4, nimi: 'reisija Priit', pose: 'seisab', look: { age: 33, top: 0x3a5a3a, hair: 0x3a2a1a, beard: true }, jutt: ['magasin Tartust läbi', 'see on Tartu v', 'kott on raske, elu ka'] });
        K.tegu({ id: 'kott', x: -36.8, z: 44, r: 1.4, label: 'Tõsta võõrast kohvrit', fn() { const g = G(); g.fx?.('pick'); g.say(g.P, K.pick(['seal on kivid sees', 'jätan, pole minu pesu']), 2.2); } });
        K.asi('kohver', -36.6, 44.4, .4, {});
        P.lopp(); K.valgus(-46, 3.6, 34, 0xf4f8ff, 9, 18); K.valgus(-37, 3.6, 41, 0xfff4e0, 8, 16);
      } },
      keskus: { h: 5, valgus: { taevas: 0xfffaf0, maa: 0x9a9088 }, tee(K) {
        const M = pildid(K); M.emissiveIntensity = .4; const P = Pliiats(K), G = () => K.G, o = K.o, x0 = -56, x1 = -30.4, z0 = 2, z1 = 26.6, H = 5;
        saal(K, P, x0, x1, z0, z1, H, 0xf0ece0, 0xc8b090);
        P.sein(M, -34, z1 - .03, -38, z1 - .03, 0, 3.2, C.uks); K.uks(-36, z1 - .15, PI, { to: 'jaam', label: 'Mine bussijaama', w: 2.6 });
        P.sein(M, x1 - .03, 12, x1 - .03, 16, 0, 3.2, C.uks); K.uks(x1 - .15, 14, -H2, { to: null, label: 'Mine tänavale', w: 3 });
        P.sein(M, x0 + .03, 25, x0 + .03, 19, 3, 4.3, C.raamat); P.sein(M, x0 + .03, 9, x0 + .03, 3, 3, 4.3, C.pitsa); P.sein(M, -49, z0 + .03, -37, z0 + .03, 3, 4.8, C.tasku);
        for (const z of [20, 23]) K.asi('raamaturiiul', x0 + .4, z, H2, {}); for (const z of [19.5, 23]) K.asi('raamaturiiul', -51, z, -H2, {});
        const raam = K.inimene({ x: -53.4, z: 25, a: PI, nimi: 'raamatumüüja Aino', pose: 'seisab', look: { age: 63, woman: true, top: 0x6a4a6a, hair: 0xc8c0b8, glasses: 1 }, jutt: ['kokaraamat on kingiks alati hea', 'luule on allahindlusel, nagu ikka', 'vaikselt, siin loetakse'] });
        K.tegu({ id: 'raamat', x: -53.5, z: 21.5, r: 1.4, label: 'Lehitse raamatut', fn() { const g = G(), n = o.raamat = (o.raamat || 0) + 1; g.fx?.('pick'); g.say(g.P, ['"Kuidas lõpetada joomine". panen tagasi', 'kaarte pole, pilte pole', 'lugesin viimase lehe ära'][(n - 1) % 3], 2.6); if (n == 3) { g.say(raam, 'ostke v lahkuge', 2.2); g.add(50, 'lugesid poes raamatu läbi'); } } });
        P.kast(0xa8261e, -53, 0, 3.5, -52, 1.05, 10); K.takista(-53, 0, 3.5, -52, 1.15, 10); P.kast(VA, -53.1, 1.05, 3.4, -51.9, 1.12, 10.1); K.asi('pitsaahi', x0 + .8, 6, H2, {});
        const pitsa = K.inimene({ x: -53.6, z: 8.5, a: H2, nimi: 'pitsamees Janek', pose: 'seisab', look: { age: 29, top: 0xe8e4da, hair: 0x2a1c14 }, jutt: ['ananass on lubatud, küsimused mitte', 'viis minutit. bussi ajal kümme', 'juustu panen südamest'] });
        K.tegu({ id: 'pitsa', x: -50.9, z: 7, r: 1.3, label: 'Söö pitsatükk (3 €)', fn() { const g = G(); if (!g.maksa?.(3)) return g.say(pitsa, 'raha enne', 2); g.fx?.('gulp'); g.say(g.P, K.pick(['suulagi põles ära', 'parim asi bussijaamas']), 2.4); if (!o.pitsa) { o.pitsa = 1; g.add(60, 'sõid Püksitaskus pitsat'); } } });
        for (const z of [5, 9]) { K.asi('laud_ymar', -46, z, 0, {}); for (const s of [-1, 1]) K.asi('tool', -46 + s * .85, z, -s * H2, {}); K.iste(-46.85, z, H2, {}); }
        for (const [x, z] of [[-37, 5], [-37, 8.6]]) K.asi('riidestange', x, z, 0, {}); K.asi('mannekeen', -32, 4, -.6, {}); K.asi('mannekeen', -34, 3.6, 0, {});
        P.kast(0x8a8680, -45, 0, 14, -42, .5, 17); P.kast(0x5aa0c8, -44.8, .5, 14.2, -42.2, .52, 16.8); P.kast(0x8a8680, -43.7, .5, 15.3, -43.3, 1.4, 15.7); K.takista(-45, 0, 14, -42, .9, 17);
        K.tegu({ id: 'munt', x: -43.5, z: 13, r: 1.4, label: 'Viska münt vette (1 €)', fn() { const g = G(); if (!g.maksa?.(1)) return g.say(g.P, 'pole mida visata', 1.8); g.fx?.('splash'); g.say(g.P, K.pick(['soovisin õigeaegset bussi', 'soovisin peavaluta hommikut', 'ma ei ütle, muidu ei täitu']), 2.6); if (!o.munt) { o.munt = 1; g.add(40, 'soovisid midagi head'); } } });
        for (const z of [13, 18]) K.asi('rongipink', -39, z, -H2, {});
        K.inimene({ x: -34, z: 20, a: -2, nimi: 'turvamees Sass', pose: 'seisab', look: { age: 45, top: 0x22242a, hair: 0x4a3a2a }, jutt: ['jooksmine pole keelatud, aga ma vaatan', 'kino on kinni, ära küsi', 'WC on alati järgmisel korrusel'] });
        P.lopp(); K.valgus(-49, 4.3, 8, 0xfff4e0, 9, 18); K.valgus(-49, 4.3, 21, 0xfff4e0, 8, 16); K.valgus(-37, 4.3, 14, 0xf4f8ff, 9, 18);
      } }
    }, tapp: []
  });
  function saal(K, P, x0, x1, z0, z1, H, sv, pv) {
    K.pind(x0, z0, x1, z1, 0);
    for (let x = x0; x < x1 - .1; x += 2) { const e = Math.min(x + 2, x1); P.nel(K.mat(pv), [x, 0, z1], [e, 0, z1], [e, 0, z0], [x, 0, z0]); P.nel(0x7a7670, [x, .004, z1], [x + .03, .004, z1], [x + .03, .004, z0], [x, .004, z0]); }
    P.nel(0xf4f2ee, [x0, H, z0], [x1, H, z0], [x1, H, z1], [x0, H, z1]);
    for (const [a, b, c, d] of [[x0, z0, x1, z0], [x1, z0, x1, z1], [x1, z1, x0, z1], [x0, z1, x0, z0]]) { P.sein(0x54585e, a, b, c, d, 0, .25); P.sein(sv, a, b, c, d, .25, H); }
    for (const [a, b, c, d] of [[x0 - .3, z0, x0, z1], [x1, z0, x1 + .3, z1], [x0, z0 - .3, x1, z0], [x0, z1, x1, z1 + .3]]) K.takista(a, 0, b, c, H, d);
    for (let x = x0 + 4; x < x1 - 2; x += 6) for (let z = z0 + 4; z < z1 - 1; z += 6) P.nel(K.mat(0xffffff, { emissive: 0xfff8e8 }), [x - .6, H - .02, z - .6], [x + .6, H - .02, z - .6], [x + .6, H - .02, z + .6], [x - .6, H - .02, z + .6]);
  }
}
