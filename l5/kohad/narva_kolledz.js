// University of Tartu Narva College (2012): the modern house that carries the old exchange building pressed inside out on its white front, the old roof jutting over the street; plain plastered sides; foyer with sitting steps and a cafe, and a lecture room. Frame: the middle of the front, +z out to the north, +x west.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, OX = 196551.6, OZ = -1829.1;
  const VA = 0xf1efe8, VV = 0xd6d3ca, KR = 0xc4b294, TU = 0x2c3238;
  const P = [[-13.5, 0], [13.5, 0], [19.7, -9], [18.3, -29], [14.9, -50.5], [-19.9, -45], [-20.6, -8.7]];
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    return {
      kolm, nel,
      kast(m, x0, y0, z0, x1, y1, z1) { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } }
    };
  };
  const cell = (x, y, w, h) => { const a = (x + 1) / 512, b = (x + w - 1) / 512, c = 1 - (y + h - 1) / 512, d = 1 - (y + 1) / 512; return [[a, c], [b, c], [b, d], [a, d]]; };
  const C = { aken: cell(0, 0, 96, 160), klaas: cell(96, 0, 160, 160), tahvel: cell(0, 160, 384, 160), silt: cell(0, 320, 512, 48), menu: cell(256, 0, 128, 160) };
  let MA;
  const pildid = K => {
    if (MA) return;
    MA = K.tex(512, 512, g => {
      const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, t = (x, y, w, q, z, c, f = 'Arial') => { g.fillStyle = c; g.font = `${z}px ${f},sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, x, y, w); };
      F('#fff', 0, 0, 512, 512);
      F('#5a5e60', 0, 0, 96, 160); F('#2f3d48', 8, 8, 80, 144); F('#54697a', 12, 12, 34, 66); F('#465a69', 50, 82, 34, 66); F('#8a8e90', 46, 8, 4, 144); F('#8a8e90', 8, 58, 80, 3);
      F('#2c3840', 96, 0, 160, 160); for (let i = 0; i < 4; i++) { F('#5a7484', 100 + i * 40, 6, 32, 150); F('#c8ccc8', 134 + i * 40, 0, 4, 160); } F('#c8ccc8', 96, 40, 160, 4);
      F('#24463a', 0, 160, 384, 160); g.strokeStyle = '#8a6a42'; g.lineWidth = 10; g.strokeRect(4, 164, 376, 152); t(192, 190, 360, 'LOENG: PIIRILINNA AJALUGU', 24, '#e8f0e4'); t(130, 232, 220, '1 linn, 2 kindlust', 26, '#d8e8d0'); t(130, 268, 220, '3 keelt segamini', 26, '#d8e8d0'); g.strokeStyle = '#e8f0e4'; g.lineWidth = 3; g.strokeRect(268, 236, 30, 46); g.strokeRect(320, 250, 40, 32); g.beginPath(); g.moveTo(309, 220); g.lineTo(309, 300); g.stroke();
      F('#f4f2ec', 0, 320, 512, 48); t(256, 345, 490, 'TARTU ÜLIKOOLI NARVA KOLLEDŽ', 30, '#22303a');
      F('#2c2a28', 256, 0, 128, 160); t(320, 22, 116, 'KOHVIK', 22, '#f0dca0'); ['kohv 1', 'pirukas 2', 'tee 1', 'kohuke 1', 'morss 1'].forEach((q, i) => t(320, 52 + i * 22, 116, q, 17, '#f4eede'));
    });
    MA.emissive = new T.Color(0xffffff); MA.emissiveMap = MA.map; MA.emissiveIntensity = .1;
  };
  const tahv = (Q, u, x, y, z, a, w, h) => { const c = Math.cos(a), s = Math.sin(a); Q.nel(MA, [x - c * w / 2, y, z + s * w / 2], [x + c * w / 2, y, z - s * w / 2], [x + c * w / 2, y + h, z - s * w / 2], [x - c * w / 2, y + h, z + s * w / 2], u); };
  const kere = (K0, Q, lahe) => {
    for (let i = 1; i < P.length; i++) {
      const [ax, az] = P[i], [bx, bz] = P[(i + 1) % P.length], L = Math.hypot(bx - ax, bz - az), nx = -(bz - az) / L, nz = (bx - ax) / L, a = Math.atan2(nx, nz);
      Q.nel(KR, [ax, -1.5, az], [bx, -1.5, bz], [bx, 16, bz], [ax, 16, az]);
      if (!lahe) continue;
      for (let j = 0, n = Math.floor(L / 3.4); j < n; j++) { const t = (j + .5) / n, x = ax + (bx - ax) * t, z = az + (bz - az) * t; for (let k = 0; k < 4; k++) { const d = (j * 3 + k) % 3 ? .04 : .2; if (d > .1) Q.kast(VV, x - .75, .8 + k * 3.8, z - .12, x + .75, 3 + k * 3.8, z + .12); tahv(Q, C.aken, x + nx * (d > .1 ? .16 : .04), .9 + k * 3.8, z + nz * (d > .1 ? .16 : .04), a, 1.3, 2); } }
      Q.kast(VV, Math.min(ax, bx) - .1, 16, Math.min(az, bz) - .1, Math.min(ax, bx) + .1, 16.01, Math.min(az, bz) + .1);
    }
    for (let i = 1; i < P.length - 1; i++) Q.kolm(0x6a6c6a, [P[0][0], 16, P[0][1]], [P[i][0], 16, P[i][1]], [P[i + 1][0], 16, P[i + 1][1]]);
    Q.nel(VA, [-13.5, 4, 0], [13.5, 4, 0], [13.5, 17, 0], [-13.5, 17, 0]); Q.nel(VV, [13.5, 17, -1], [-13.5, 17, -1], [-13.5, 16, -1], [13.5, 16, -1]); Q.nel(VA, [-13.5, 17, 0], [13.5, 17, 0], [13.5, 17, -1], [-13.5, 17, -1]);
    for (const s of [-1, 1]) Q.kast(VA, Math.min(s * 8, s * 13.5), -1.5, -1.6, Math.max(s * 8, s * 13.5), 4, 0);
    Q.nel(VV, [-8, 4, -1.6], [8, 4, -1.6], [8, 4, 0], [-8, 4, 0]); tahv(Q, C.klaas, -4.6, 0, -1.55, 0, 6.8, 4); tahv(Q, C.klaas, 4.6, 0, -1.55, 0, 6.8, 4); tahv(Q, C.klaas, 0, 0, -1.55, 0, 2.4, 4);
    { const y0 = 11.2, y1 = 19.6, f = 5.2, a = 13.5, b = 9;
      Q.nel(lahe ? K0.mat(VA, { emissive: 0x3c3c38 }) : VA, [-a, y0, .02], [a, y0, .02], [b, y1, f], [-b, y1, f]);
      Q.kolm(VV, [a, y0, 0], [a, y1, 0], [b, y1, f]); Q.kolm(VV, [-a, y1, 0], [-a, y0, 0], [-b, y1, f]); Q.nel(VV, [a, y1, 0], [-a, y1, 0], [-b, y1, f], [b, y1, f]); Q.nel(VV, [-a, 17, 0], [a, 17, 0], [a, y1, 0], [-a, y1, 0]);
      if (lahe) { const p = (x, y) => [x, y, (y - y0) / (y1 - y0) * f + .06]; for (const x of [-7, -2.4, 2.4, 7]) Q.nel(TU, p(x - .6, 13.4), p(x + .6, 13.4), p(x + .6, 14.9), p(x - .6, 14.9)); for (const x of [-4.6, 0, 4.6]) Q.nel(TU, p(x - .45, 16.6), p(x + .45, 16.6), p(x + .45, 17.7), p(x - .45, 17.7)); } }
    if (!lahe) return;
    for (const [y, h] of [[4.5, 2.5], [8, 2.6]]) for (let i = 0; i < 7; i++) { const x = (i - 3) * 3.6, d = [.05, .02, .09][(i + (y > 6 ? 1 : 0)) % 3]; Q.kast(VV, x - 1.05, y - .2, 0, x + 1.05, y + h + .2, .02 + d / 4); tahv(Q, C.aken, x, y, .05 + d / 4, 0, 1.55, h); Q.kast(VV, x - 1.15, y + h + .3, 0, x + 1.15, y + h + .48, .1); }
    for (let i = 0; i < 8; i++) { const x = (i - 3.5) * 3.6; Q.kast(VV, x - .22, 4.2, 0, x + .22, 11, .04); }
    Q.kast(VV, -13.5, 7.4, 0, 13.5, 7.65, .09); Q.kast(VV, -13.5, 4, 0, 13.5, 4.2, .12);
    tahv(Q, C.silt, 0, 3.35, -1.5, 0, 7.4, .6);
    for (const x of [-11, 11]) { Q.kast(0x8a6a44, x - 1.2, .38, 1.3, x + 1.2, .46, 1.9); for (const q of [-1, 1]) Q.kast(TU, x + q - .07, 0, 1.35, x + q + .07, .38, 1.85); }
  };
  const hiljem = (K, s, f) => K.G?.hiljem?.(s, f), heli = (K, n, v = .8) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, v);
  const tuba = (K, Q, x0, x1, z0, z1, h, sein, porand) => {
    K.pind(x0, z0, x1, z1, 0);
    for (let i = 0, n = Math.round((x1 - x0) / 1.5); i < n; i++) { const a = x0 + (x1 - x0) * i / n, b = x0 + (x1 - x0) * (i + 1) / n; Q.nel(porand[i % 2], [a, 0, z1], [b, 0, z1], [b, 0, z0], [a, 0, z0]); }
    Q.nel(sein, [x0, 0, z0], [x1, 0, z0], [x1, h, z0], [x0, h, z0]); Q.nel(sein, [x1, 0, z1], [x0, 0, z1], [x0, h, z1], [x1, h, z1]); Q.nel(sein, [x0, 0, z1], [x0, 0, z0], [x0, h, z0], [x0, h, z1]); Q.nel(sein, [x1, 0, z0], [x1, 0, z1], [x1, h, z1], [x1, h, z0]);
    Q.nel(0xecebe6, [x0, h, z0], [x1, h, z0], [x1, h, z1], [x0, h, z1]); for (let z = z0 + 2; z < z1 - 1; z += 3) Q.kast(0xfff8e0, x0 + 2, h - .04, z - .08, x1 - 2, h - .005, z + .08);
    K.takista(x0 - .4, -1, z0 - .4, x0, h, z1 + .4); K.takista(x1, -1, z0 - .4, x1 + .4, h, z1 + .4); K.takista(x0, -1, z0 - .4, x1, h, z0); K.takista(x0, -1, z1, x1, h, z1 + .4);
  };
  Koht({
    id: 'narva_kolledz', nimi: 'Narva kolledž', x: OX, z: OZ, a: PI - .119, r: 55, kaugus: 450, etak: [5142797], takso: [196576, -1840, PI],
    valis(K) {
      pildid(K); const Q = Pliiats(K); kere(K, Q, 1); Q.nel(0xb8b4aa, [-8, .03, 0], [8, .03, 0], [8, .03, -1.6], [-8, .03, -1.6]); Q.lopp();
      for (let i = 1; i < P.length; i++) { const [ax, az] = P[i], [bx, bz] = P[(i + 1) % P.length], L = Math.hypot(bx - ax, bz - az), nx = -(bz - az) / L, nz = (bx - ax) / L; K.kastR((ax + bx) / 2 - nx * .5, (az + bz) / 2 - nz * .5, Math.atan2(-(bz - az), bx - ax), L / 2, .5, -2, 17, null); }
      K.takista(-13.5, -2, -44, 13.5, 17, -1.6); for (const s of [-1, 1]) { K.takista(s * 8, -2, -1.6, s * 13.5, 4, 0); K.takista(s * 9.8, -1, 1.3, s * 12.2, .46, 1.9); K.iste(s * 11, 1.6, 0, { h: .46 }); }
      K.pind(-8, -1.6, 8, 0, 0);
      K.uks(0, -1.35, 0, { to: 'fuajee', label: 'Mine kolledžisse', w: 2.4 });
      const tud = K.inimene({ x: -6, z: 2.6, a: .4, nimi: 'tudeng Nastja', pose: 'seisab', jutt: ['see on vana börs, pahupidi', 'katus ripub tänava kohal', 'mul on kohe arvestus', 'all kohvikus on pirukad', 'vihmaga hea varjuda', 'eksam eesti keeles, hoia pöialt'], look: { top: 0xd8a02a, hair: 0x3a2418, age: 21, female: 1 } });
      K.tegu({ id: 'nina', x: 4, z: 4, r: 3, label: 'Vaata üles', fn: () => { const g = K.G, n = K.o.nina = (K.o.nina || 0) + 1; g.say(g.P, ['maja kummardab', 'see kukub v', 'arhitekt oli julge'][(n - 1) % 3], 2.4); if (n == 1) g.add(60, 'seisid kolledži nina all'); if (n == 2) g.say(tud, 'ei kuku, ma olen proovinud', 2.4); } });
      K.tick(() => { const d = World.paevas ?? 1; MA.emissiveIntensity = .08 + (1 - d) * .35; });
    },
    kauge(K) { World.ground(OX, OZ); const Q = Pliiats(K); kere(K, Q, 0); Q.lopp(); },
    sees: {
      fuajee: { h: 4, valgus: { taevas: 0xf4f6f8, maa: 0x807870 }, tee(K) {
        pildid(K); MA.emissiveIntensity = .4; const Q = Pliiats(K), o = K.o;
        tuba(K, Q, -12, 12, -16, -1.6, 4, 0xe8e6e0, [0xa88a66, 0x9e805e]);
        for (const x of [-9, -4.6, 4.6, 9]) tahv(Q, C.klaas, x, .05, -1.62, PI, 4, 3.6);
        tahv(Q, C.klaas, 0, .05, -1.63, PI, 2.4, 3.2); K.uks(0, -1.9, PI, { to: null, label: 'Mine välja', w: 2.4 });
        tahv(Q, C.aken, 0, 0, -15.98, 0, 2, 3); K.uks(0, -15.9, 0, { to: 'auditoorium', label: 'Mine loengusse', w: 2 });
        K.silt('AUDITOORIUM', 2.6, .36, { bg: '#22303a', fg: '#ffffff' }).position.set(0, 3.45, -15.94);
        for (let i = 0; i < 3; i++) { const x = 12 - (3 - i) * .8; Q.kast(i % 2 ? 0xb89468 : 0xc4a074, x, 0, -13, x + .8, .4 * (i + 1), -7); K.takista(x, 0, -13, x + .8, .4 * (i + 1), -7); }
        for (const z of [-12, -10, -8]) K.iste(10, z, -H2, { h: .4 });
        K.asi('baarilett', -8.4, -12.6, H2, { w: 3 }); K.asi('kohvimasin', -8.4, -11.8, H2, { y: 1.1 }); K.asi('vitriin', -8.4, -8.8, H2);
        tahv(Q, C.menu, -11.96, 1.2, -12.4, H2, 1.3, 1.65);
        for (const [x, z] of [[-6, -6], [-2.8, -9.5], [4, -6]]) { K.asi('laud_ymar', x, z, 0); for (const s of [-1, 1]) { K.asi('tool', x + s * .85, z, -s * H2, { col: s > 0 ? 0xc8482a : 0x2a6a7a }); K.iste(x + s * .85, z, -s * H2, { h: .45 }); } }
        for (const [x, z] of [[-11.3, -2.4], [11.3, -2.4], [11.3, -15.2]]) K.asi('lill', x, z, 0);
        Q.lopp(); K.valgus(-5, 3.4, -9, 0xfff0d8, 9, 13); K.valgus(5, 3.4, -9, 0xf0f4ff, 9, 13);
        const kohv = K.inimene({ x: -10.3, z: -12, a: H2, nimi: 'kohviku Olja', pose: 'seisab', jutt: ['kohv või tee', 'pirukad on kapsaga', 'tudengid saavad allahindlust, sina mitte', 'kuni kella viieni', 'lusikas tagasi'], look: { top: 0x2a4a3a, hair: 0xa85a2a, age: 47, female: 1 } });
        K.inimene({ x: 10, z: -9, a: -H2, y: 0, nimi: 'tudeng Kirill', pose: 'seisab', jutt: ['õpin õpetajaks', 'trepil istumine ongi loeng', 'wifi on parem siin', 'vene ja eesti keel käivad koos'], look: { top: 0x3a3a6a, hair: 0x6a4a2a, age: 22 } });
        const t = (id, x, z, label, fn, r = 1.7) => K.tegu({ id, x, z, r, label, fn });
        t('kohv', -7.4, -12.2, 'Osta kohv 1€', () => { const g = K.G; if (!g.maksa?.(1)) return g.say(kohv, 'raha pole, kohvi pole', 2.2); g.fx?.('gulp'); g.say(g.P, K.pick(['silmad läksid lahti', 'kange mis kange', 'nüüd ma saan aru kõigest']), 2.4); if (!o.kohv) { o.kohv = 1; g.add(40, 'jõid tudengite kohvi'); } });
        t('pirukas', -7.4, -8.8, 'Osta pirukas 2€', () => { const g = K.G; if (!g.maksa?.(2)) return g.say(kohv, 'võlgu ei anna', 2); g.fx?.('gulp'); g.say(g.P, K.pick(['kapsas, jess', 'veel soe', 'Kerb tahab ka']), 2.2); });
      } },
      auditoorium: { h: 4.2, valgus: { taevas: 0xf0f0f4, maa: 0x6a6460 }, tee(K) {
        pildid(K); MA.emissiveIntensity = .35; const Q = Pliiats(K), o = K.o;
        tuba(K, Q, -11, 11, -30, -16, 4.2, 0x9a3c34, [0x6a6e72, 0x64686c]);
        tahv(Q, C.aken, 0, 0, -16.02, PI, 2, 3); K.uks(0, -16.1, PI, { to: 'fuajee', label: 'Mine välja fuajeesse', w: 2 });
        tahv(Q, C.tahvel, 0, 1, -29.96, 0, 6.4, 2.66);
        for (const x of [-10.98, 10.98]) for (const z of [-19, -23, -27]) tahv(Q, C.aken, x, 1, z, x < 0 ? H2 : -H2, 1.5, 2.5);
        const pk = []; for (let i = 0; i < 3; i++) for (const x of [-5.6, -2.8, 2.8, 5.6]) pk.push([x, -19.2 - i * 2.2, PI]); K.kobar('koolipink', pk, {});
        for (const [x, z] of [[-2.8, -19.2], [2.8, -21.4], [5.6, -23.6], [-5.6, -21.4]]) K.iste(x, z + .5, PI, { h: .45 });
        K.asi('oppetoolid', 3.4, -27.4, 0);
        Q.kast(0xd8d8d0, -4.4, 0, -27.6, -3.7, 1.15, -27.1); K.takista(-4.4, 0, -27.6, -3.7, 1.2, -27.1);
        Q.lopp(); K.valgus(0, 3.6, -20, 0xfff4e4, 9, 14); K.valgus(0, 3.6, -27, 0xfff4e4, 9, 12);
        const prof = K.inimene({ x: -1.6, z: -28.2, a: .2, nimi: 'õppejõud Tamara', pose: 'seisab', jutt: ['istuge, loeng algab', 'kes puudus, see puudus', 'börs oli siin enne sõda', 'piirilinn õpib mitmes keeles', 'telefonid tasku', 'küsimusi on v'], look: { top: 0x2a2a3a, hair: 0x9a9288, glasses: 1, age: 59, female: 1 } });
        K.inimene({ x: -2.8, z: -18.7, a: PI, nimi: 'tudeng Artjom', pose: 'istub', jutt: ['ss, ta kuuleb', 'ma magasin natuke', 'anna konspekt', 'see on juba kolmas tund'], look: { top: 0x4a6a3a, hair: 0x2a1a10, age: 23 } });
        const t = (id, x, z, label, fn, r = 1.8) => K.tegu({ id, x, z, r, label, fn });
        t('kasi', 1.4, -19.5, 'Tõsta käsi', () => { const g = K.G, n = o.kasi = (o.kasi || 0) + 1; g.say(g.P, ['kas vahetund on', 'kas õlu on tööaeg', 'mis linn see on'][(n - 1) % 3], 2.2); hiljem(K, 2.2, () => g.say(prof, ['ei ole', 'see on teine aine', 'loe tahvlilt'][(n - 1) % 3], 2.4)); if (n == 1) g.add(60, 'küsisid loengus küsimuse'); }, 2.4);
        t('tahvel', 0, -28.6, 'Kirjuta tahvlile', () => { const g = K.G; heli(K, 'sammud'); g.say(g.P, K.pick(['BOGE OLI SIIN', 'joonistasin opeli', 'kirjutasin vastuse valesti']), 2.4); hiljem(K, 2.4, () => g.say(prof, K.pick(['kustuta ära', 'väga ilus, istu kaks']), 2.4)); if (!o.tahvel) { o.tahvel = 1; g.add(50, 'sodisid tahvli täis'); } }, 1.5);
      } }
    }, tapp: []
  });
}
