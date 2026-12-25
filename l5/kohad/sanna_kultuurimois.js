// Sänna kultuurimõis: the long wooden manor with a low middle and two-storey wings, a veranda, a barefoot trail on the lawn; inside the library with the village people and the hall with a stage. Frame: the door of the west wing, +z out (south).
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, SEIN = 0xd9b878, VA = 0xf2eee0, SO = 0x8a8478, KT = 0x6a4a44, TE = 0x2e3a48, PR = 0x6a4426, TU = 0x3a2a1c, PUNA = 0x8a2a30;
  const abi = K => {
    const M = c => K.mat(c), B = (a, b, c, d, e, f, m, s = false) => K.box(a, b, c, d, e, f, M(m), s);
    const tahk = (m, ...p) => { const q = []; for (let i = 1; i + 1 < p.length; i++) q.push(...p[0], ...p[i], ...p[i + 1]); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q, 3)); g.computeVertexNormals(); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(q.length / 3 * 2), 2)); g.setIndex([...Array(q.length / 3).keys()]); K.mesh(g, M(m)); };
    const katus = (x0, x1, z0, z1, telg, y, h) => { x0 -= .5; x1 += .5; z0 -= .5; z1 += .5; const a = [x0, y, z1], b = [x1, y, z1], c = [x1, y, z0], d = [x0, y, z0];
      if (telg == 'x') { const m = (z0 + z1) / 2, p = [x0, y + h, m], q = [x1, y + h, m]; tahk(KT, a, b, q, p); tahk(KT, c, d, p, q); tahk(SEIN, b, c, q); tahk(SEIN, d, a, p); }
      else { const m = (x0 + x1) / 2, p = [m, y + h, z1], q = [m, y + h, z0]; tahk(KT, b, c, q, p); tahk(KT, d, a, p, q); tahk(SEIN, a, b, p); tahk(SEIN, c, d, q); } };
    return { M, B, tahk, katus };
  };
  const KEHA = [[-4.7, 4.75, -23.6, 0, 6.2, 'z'], [4.75, 27.4, -23.2, -8.4, 3.9, 'x'], [27.4, 36.3, -23.2, .7, 6.2, 'z'], [14.4, 25.4, -29.7, -23.2, 3, 'x']];
  Koht({
    id: 'sanna_kultuurimois', nimi: 'Sänna kultuurimõis', x: 123740, z: 184552.3, a: .314, r: 55, kaugus: 500, etak: [514515], takso: [123743, 184575, 1.9], tapp: [],
    valis(K) {
      const { M, B, tahk, katus } = abi(K), W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, o = K.o, G = () => K.G;
      const y0 = maa(0, 2), Y0 = y0 + .4, utle = (l, k, who) => { const n = o[k] = (o[k] || 0) + 1; G().say(who || G().P, l[(n - 1) % l.length], 2.4); }, punkt = (k, p, t) => { if (!o[k]) { o[k] = 1; G().add(p, t); } };
      const tahud = (ax, az, bx, bz, H) => { const L = Math.hypot(bx - ax, bz - az), ux = (bx - ax) / L, uz = (bz - az) / L, nx = uz, nz = -ux, Q = (u, y, d) => [ax + ux * u + nx * d, y, az + uz * u + nz * d], riba = (m, u0, u1, h0, h1, d) => tahk(m, Q(u1, h0, d), Q(u0, h0, d), Q(u0, h1, d), Q(u1, h1, d));
        riba(SO, -.08, L + .08, y0 - 2, Y0 + .1, .08); riba(VA, -.1, L + .1, Y0 + H - .3, Y0 + H, .12); for (const u of [0, L - .2]) riba(VA, u, u + .2, Y0, Y0 + H, .06);
        for (let u = .8; u < L - .4; u += .8) riba(0xc9a866, u, u + .05, Y0 + .1, Y0 + H - .3, .025);
        const n = Math.floor((L - .8) / 2.6), s = L / n;
        for (let k = 0; k < n; k++) for (let f = 0; f < (H > 5 ? 2 : 1); f++) { const u = (k + .5) * s, [x, , z] = Q(u, 0, 0), h = Y0 + f * 2.8; if (f == 0 && Math.abs(x) < 1.8 && Math.abs(z) < .1) continue;
          riba(VA, u - .66, u + .66, h + .8, h + 2.65, .05); riba(TE, u - .52, u + .52, h + .92, h + 2.45, .07); riba(VA, u - .035, u + .035, h + .92, h + 2.45, .09); riba(VA, u - .52, u + .52, h + 1.9, h + 1.97, .09); tahk(VA, Q(u - .8, h + 2.68, .1), Q(u, h + 2.98, .1), Q(u + .8, h + 2.68, .1)); } };
      for (const [x0, x1, z0, z1, H, t] of KEHA) { B(x0, y0 - 2, z0, x1, Y0 + H, z1, SEIN); K.takista(x0, -3, z0, x1, Y0 + H, z1); katus(x0, x1, z0, z1, t, Y0 + H, H > 5 ? 2.6 : t == 'x' ? 2.2 : 1.2); }
      for (const [a, b, c, d, H] of [[-4.7, 0, 4.75, 0, 6.2], [4.75, 0, 4.75, -8.4, 6.2], [4.75, -8.4, 27.4, -8.4, 3.9], [27.4, -8.4, 27.4, .7, 6.2], [27.4, .7, 36.3, .7, 6.2], [36.3, .7, 36.3, -23.2, 6.2], [36.3, -23.2, 25.4, -23.2, 3.9], [25.4, -23.2, 25.4, -29.7, 3], [25.4, -29.7, 14.4, -29.7, 3], [14.4, -29.7, 14.4, -23.2, 3], [14.4, -23.2, 4.75, -23.2, 3.9], [4.75, -23.6, -4.7, -23.6, 6.2], [-4.7, -23.6, -4.7, 0, 6.2]]) tahud(a, b, c, d, H);
      for (const [x, z] of [[0, -8], [0, -18], [12, -16], [22, -16], [32, -8]]) B(x - .35, Y0 + 5, z - .35, x + .35, Y0 + (x > 4 && x < 27 ? 6.9 : 9.6), z + .35, 0xb86a50);
      B(-.95, Y0, .03, .95, Y0 + 2.75, .1, VA); B(-.8, Y0, .1, .8, Y0 + 2.55, .14, 0x4a6a5a); B(-.02, Y0, .14, .02, Y0 + 2.55, .16, TU);
      tahk(VA, [-1.4, Y0 + 2.9, .35], [1.4, Y0 + 2.9, .35], [0, Y0 + 3.7, .35]); B(-1.4, Y0 + 2.8, 0, 1.4, Y0 + 2.95, .4, VA);
      B(-1.4, y0 - 1, 0, 1.4, Y0, 1.1, 0x9a9488); B(-1.4, y0 - 1, 1.1, 1.4, y0 + .2, 1.6, 0x8e897f); K.pind(-1.4, 0, 1.4, 1.1, Y0); K.pind(-1.4, 1.1, 1.4, 1.6, y0 + .2);
      { const s = K.silt('SÄNNA KULTUURIMÕIS', 2.8, .36, { bg: '#f2eee0', fg: '#3a2a1c' }); s.position.set(0, Y0 + 3.95, .14); }
      K.uks(0, .2, 0, { to: 'raamatukogu', label: 'Astu mõisa', w: 1.6, y: Y0 });
      { const h = maa(31.8, 4), v = Math.max(h + .15, Y0); B(28.2, h - 1, .7, 35.6, v, 3.3, 0x9a7448); K.pind(28.2, .7, 35.6, 3.3, v); K.pind(30.8, 3.3, 33, 4.3, (x, z) => v + (maa(31.8, 4.3) - v) * (z - 3.3)); tahk(0x8a6438, [30.8, maa(30.8, 4.3) + .02, 4.3], [33, maa(33, 4.3) + .02, 4.3], [33, v, 3.3], [30.8, v, 3.3]);
        for (const x of [28.35, 30.7, 33.1, 35.45]) { B(x - .09, v, 3.05, x + .09, v + 2.7, 3.23, VA); K.ring(x, 3.14, .12, v - 1, v + 2.7); } tahk(KT, [28, v + 2.75, 3.6], [35.8, v + 2.75, 3.6], [35.8, v + 3.4, .7], [28, v + 3.4, .7]); B(28.2, v + 2.6, 3.05, 35.6, v + 2.75, 3.23, VA); for (let x = 28.6; x < 35.4; x += .4) if (x < 30.6 || x > 33.2) B(x, v, 3.12, x + .06, v + .9, 3.18, VA);
        K.tegu({ id: 'veranda', x: 31.8, z: 2.2, y: v, r: 1.6, label: 'Kiiguta end verandal', fn: () => utle(['puu kriuksub mõnusalt', 'siin joodaks teed. või mida muud', 'kass vaatab kõrvalt', 'vanasti siit vaadati, kes tuleb'], 'veranda') }); }
      { const jupp = [['käbid', 0x7a5432], ['kivid', 0x9a9690], ['muda', 0x4a3424], ['liiv', 0xdcc893], ['vesi', 0x6aa8c0], ['koor', 0x8a6a3a]], x = 12, z = 6;
        jupp.forEach(([, c], i) => { const u = x + i * 1.7, h = maa(u, z); B(u, h - .3, z - .7, u + 1.6, h + .1, z + .7, TU); B(u + .08, h, z - .62, u + 1.52, h + .12, z + .62, c); for (let k = 0; k < 7; k++) if (c != 0x6aa8c0) B(u + .2 + (k * .37) % 1.2, h + .1, z - .5 + (k * .29) % 1, u + .34 + (k * .37) % 1.2, h + .17, z - .38 + (k * .29) % 1, c); });
        const s = K.silt('PALJAJALURADA', 1.8, .4, { bg: '#2f5a34', fg: '#f4f0e0' }), h = maa(x - 1, z); s.position.set(x - .9, h + 1.1, z); B(x - .95, h - .3, z - .05, x - .85, h + .9, z - .01, TU);
        K.tegu({ id: 'paljas', x: x + 3.4, z: z + 1.4, y: maa(x + 3.4, z + 1.4), r: 2.4, label: 'Kõnni paljajalu', fn: () => { utle(['AI. käbid', 'kivid masseerivad hinge', 'muda varvaste vahel. õnn', 'kus mu sokid on v'], 'paljas'); G().varu.elu?.lahe(8); punkt('p_paljas', 40, 'käisid Sänna paljajalurada'); } }); }
      for (const [x, z, k] of [[-12, -4, 1.2], [-11, 9, 1], [40, 6, 1.1], [42, -12, 1.3]]) { const h = maa(x, z); K.mesh(new T.CylinderGeometry(.22 * k, .34 * k, 3.4 * k, 7), M(0x6a4a30), x, h + 1.7 * k, z); for (const [u, v, w, rr] of [[0, 4.6, 0, 2], [-1.1, 3.8, .4, 1.3], [1.2, 4, -.3, 1.4]]) K.mesh(new T.IcosahedronGeometry(rr * k, 1), M(rr > 1.5 ? 0x46702f : 0x4f7a3a), x + u * k, h + v * k, z + w * k); K.ring(x, z, .4 * k, h - 1, h + 3); }
      { const x = -3.4, z = 4, h = maa(x, z); B(x - 1, h + .4, z - .2, x + 1, h + .48, z + .25, PR); B(x - 1, h + .6, z - .28, x + 1, h + .95, z - .2, PR); for (const u of [-.85, .75]) B(x + u, h - .3, z - .15, x + u + .1, h + .42, z + .2, TU); K.takista(x - 1, h - .5, z - .3, x + 1, h + .45, z + .25); K.iste(x, z, 0, { h: .48, y: h }); }
      const h = maa(6, 4), aednik = K.inimene({ x: 6, z: 4, y: h, a: -.4, nimi: 'külaelanik Toomas', pose: 'seisab', jutt: ['täna õhtul on näitemäng', 'sukad jalast ja rajale', 'siin teeb igaüks midagi', 'mõis on meie oma nüüd'], look: { top: 0x3a6a5a, hair: 0x7a5a30, age: 39, hat: 1 } });
      K.tegu({ id: 'abi', x: 6, z: 5, y: maa(6, 5), r: 1.2, label: 'Paku abi', fn: () => utle(['hea. kanna see pink ära. homme', 'talgud laupäeval, võta kindad', 'oskad kitarri v'], 'abi', aednik) });
    },
    kauge(K) { const { B, katus } = abi(K); for (const [x0, x1, z0, z1, H, t] of KEHA) { B(x0, -2, z0, x1, H + .4, z1, SEIN); katus(x0, x1, z0, z1, t, H + .4, 2.4); } },
    sees: {
      raamatukogu: { h: 3.2, valgus: { taevas: 0xfff4dc, maa: 0x8a7458 }, tee(K) {
        const { B } = abi(K), G = () => K.G, o = K.o, x0 = -4.5, x1 = 4.5, z0 = -13, h = 3.2;
        const utle = (l, k, who) => { const n = o[k] = (o[k] || 0) + 1; G().say(who || G().P, l[(n - 1) % l.length], 2.4); }, punkt = (k, p, t) => { if (!o[k]) { o[k] = 1; G().add(p, t); } };
        K.pind(x0, z0, x1, 0, 0); for (let i = 0; i < 18; i++) B(x0 + i * .5, -.06, z0, x0 + i * .5 + .5, 0, 0, i % 2 ? 0x9a7448 : 0x8a663a);
        for (const [a, b, c, d] of [[x0 - .2, z0, x0, 0], [x1, z0, x1 + .2, 0], [x0 - .2, z0 - .2, x1 + .2, z0], [x0 - .2, 0, x1 + .2, .2]]) B(a, 0, b, c, h, d, 0xd8dcc4, true);
        B(x0, h, z0, x1, h + .1, 0, VA);
        B(-.8, 0, -.04, .8, 2.5, 0, 0x4a6a5a); K.uks(0, -.2, PI, { to: null, label: 'Mine õue', w: 1.6 });
        for (const z of [-3, -7, -11]) { B(x0 + .02, .9, z - .65, x0 + .05, 2.5, z + .65, VA); B(x0 + .05, 1, z - .55, x0 + .07, 2.4, z + .55, 0xa8c8e0); }
        for (const x of [-3, -1.1]) K.asi('raamaturiiul', x, z0 + .3, 0, {}); K.asi('raamaturiiul', 1, z0 + .3, 0, {}); K.asi('ahi', 3.6, z0 + .6, 0, { vana: 1 });
        K.asi('laud', -2, -6, 0, { w: 2 }); K.asi('diivan', x0 + .6, -9.4, H2, { vana: 1 }); K.asi('tool', -2, -4.9, PI, { vana: 1 }); K.asi('tool', -2, -7.1, 0, { vana: 1 }); K.iste(-2, -4.9, PI, { h: .47 });
        K.tegu({ id: 'raamat', x: -1.1, z: z0 + 1.3, r: 1.4, label: 'Laena raamat', fn: () => { utle(['"Kuidas parandada Opelit". 1 leht', '"Seened ja kahetsus"', 'kogu rida kriminulle', 'tagasi aastaks 2040'], 'raamat'); punkt('p_raamat', 20, 'laenasid Sännast raamatu'); } });
        K.tegu({ id: 'ahi', x: 3.6, z: z0 + 1.7, r: 1.2, label: 'Soojenda käsi', fn: () => utle(['soe kahhel', 'ahju peal magaks', 'halud lõhnavad'], 'ahi') });
        const hoidja = K.inimene({ x: 2.2, z: -6, a: -H2, nimi: 'raamatukoguhoidja Õie', pose: 'seisab', jutt: ['sosinal palun', 'viimane laenutus oli teisipäeval', 'proov käib saalis', 'kohv on kannus'], look: { top: 0x6a3a5a, hair: 0x9a948a, female: 1, age: 61 } });
        K.tegu({ id: 'kohv', x: 1.3, z: -6, r: 1.2, label: 'Küsi kohvi', fn: () => { G().fx('gulp'); utle(['must ja kange, nagu öö', 'annetus purki, kallis', 'viimane tass, joo ruttu'], 'kohv', hoidja); } });
        B(x1 - .04, 0, -11.3, x1, 2.5, -9.7, PR); K.uks(x1 - .2, -10.5, -H2, { to: 'saal', label: 'Mine saali', w: 1.4 });
        const s = K.silt('SAAL: NÄITEMÄNG →', 1.6, .3, { bg: '#f2eee0', fg: '#3a2a1c' }); s.position.set(x1 - .05, 2.8, -10.5); s.rotation.y = -H2;
        K.valgus(0, 2.7, -4, 0xffe6bc, 7, 10); K.valgus(0, 2.7, -9.5, 0xffdca8, 7, 10);
      } },
      saal: { h: 3.8, valgus: { taevas: 0xf0e4d0, maa: 0x6a5448 }, tee(K) {
        const { M, B } = abi(K), G = () => K.G, o = K.o, x0 = 4.5, x1 = 18.5, z0 = -20, z1 = -8.6, h = 3.8;
        const utle = (l, k, who) => { const n = o[k] = (o[k] || 0) + 1; G().say(who || G().P, l[(n - 1) % l.length], 2.4); }, punkt = (k, p, t) => { if (!o[k]) { o[k] = 1; G().add(p, t); } };
        K.pind(x0, z0, x1, z1, 0); for (let i = 0; i < 23; i++) B(x0, -.06, z0 + i * .5, x1, 0, Math.min(z1, z0 + i * .5 + .5), i % 2 ? 0x86623a : 0x775530);
        for (const [a, b, c, d] of [[x0 - .2, z0, x0, z1], [x1, z0, x1 + .2, z1], [x0 - .2, z0 - .2, x1 + .2, z0], [x0 - .2, z1, x1 + .2, z1 + .2]]) B(a, 0, b, c, h, d, 0xcabfa6, true);
        B(x0, h, z0, x1, h + .1, z1, VA);
        B(x0, 0, -11.3, x0 + .04, 2.5, -9.7, PR); K.uks(x0 + .2, -10.5, H2, { to: 'raamatukogu', label: 'Mine raamatukokku', w: 1.4 });
        const L = 15, sz = -14.2; B(L, 0, z0, x1, .45, z1, 0x5a3a24); K.pind(L, z0, x1, z1, .45); K.pind(L - .5, sz - 1, L, sz + 1, .22); B(L - .5, 0, sz - 1, L, .22, sz + 1, 0x6a4830);
        for (const [a, b] of [[z0, z0 + 2.2], [z1 - 2.2, z1]]) for (let z = a; z < b - .1; z += .44) B(L + .2 + (z % .88 < .44 ? .08 : 0), .45, z, L + .4 + (z % .88 < .44 ? .08 : 0), h, z + .44, PUNA);
        B(L + .2, h - .55, z0, L + .45, h, z1, PUNA); B(x1 - .1, .45, z0 + 1, x1 - .02, 3, z1 - 1, 0x2a4a6a); B(x1 - .16, 2.1, -16.6, x1 - .1, 2.7, -16, 0xf0e8b0);
        for (const x of [6.8, 8.4, 10, 11.6]) for (const z of [-18.4, -17.3, -16.2, -12.8, -11.7]) K.asi('tool', x, z, H2, { vana: 1 });
        K.iste(11.6, -12.8, H2, { h: .47 });
        const nait = K.inimene({ x: 16.6, z: -13.4, y: .45, a: -H2, nimi: 'näitleja Peeter', pose: 'seisab', jutt: ['olla või mitte olla... v midagi', 'kus mu vunts on', 'esietendus reedel', 'sina mängid puud'], look: { top: 0x7a2a3a, hair: 0x2a1a10, age: 45, hat: 1 } });
        K.inimene({ x: 16.8, z: -16, y: .45, a: -1.2, nimi: 'lavastaja Maarika', pose: 'seisab', jutt: ['VALJEMINI', 'selg publiku poole ei käi', 'uuesti algusest'], look: { top: 0x222222, hair: 0xb04020, female: 1, age: 36 } });
        K.tegu({ id: 'roll', x: 15.8, z: -14.6, y: .45, r: 1.5, label: 'Mängi näitemängus', fn: () => { const g = G(); g.cheer(g.P); utle(['ma olen puu. sahin', 'unustasin teksti, ütlesin AH', 'kummardasin kolm korda'], 'roll'); punkt('p_roll', 60, 'astusid Sänna laval üles'); } });
        K.tegu({ id: 'plaks', x: 12.8, z: -15, r: 1.4, label: 'Plaksuta', fn: () => { G().fx?.('boing'); utle(['BRAAVO', 'plaks plaks üksinda', 'näitleja punastas'], 'plaks', null); } });
        K.tegu({ id: 'kuu', x: 16.8, z: -18.6, y: .45, r: 1.3, label: 'Liiguta papist kuud', fn: () => utle(['kuu kukkus peaaegu', 'nüüd on päike. vist', 'ära puutu, liim märg'], 'kuu', nait) });
        K.valgus(9, 3.3, -14, 0xffe6bc, 8, 12); K.valgus(15.8, 3.3, -14, 0xffc890, 8, 10);
      } }
    }
  });
}
