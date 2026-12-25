// Saka mõis: the cream manor hotel with a lookout turret, a lobby and a hall with a fireplace inside, the old sea tower on the cliff and the long square spiral stair down the limestone face to the shore. Frame: the park between house and cliff, +x east, -z to the sea.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, OX = 138390, OZ = -5200;
  const KR = 0xeee6cc, PU = 0x9a3a2e, VA = 0xf6f2e6, ME = 0x4a5a64, AST = 0x9aa0a4, PR = 0x6a4a30;
  const DX = 19.5, DZ = 114, DA = -.663, SX = -12;
  const XS = [-45, -38, -30, -22, -15, -9, -2, 6, 14], ZF = [-2, -18, -28, -30, -30, -31, -28, -16, -2];
  Koht({
    id: 'saka_mois', nimi: 'Saka mõis', x: OX, z: OZ, a: 0, r: 160, kaugus: 700, takso: [138420, -5025, -2.2], etak: [304720], jata: true,
    valis(K) {
      K.tick(() => { const f = World.kohtS.get('saka_mois')?.f; if (f?.pinnad) f.pinnad = null; });
      const P = KLINT.pliiats(K), G = () => K.G, o = K.o, mk = KLINT.kihid(K), maa = (x, z) => World.ground(OX + x, OZ + z) - K.raam.y;
      const utle = (s, a, t = 2.4) => G().say(s, K.pick(a), t), hiljem = (s, f) => G().hiljem?.(s, f);
      const silt = (t, w, h, x, y, z, a, s) => { const m = K.silt(t, w, h, s); m.position.set(x, y, z); m.rotation.y = a; return m; };
      { const x = 28, z = 108, y = maa(x, z); P.kast(KR, x - 2, y + 8, z - 2, x + 2, y + 15.4, z + 2); for (const s of [-1, 1]) for (const d of [-.8, .8]) { P.kast(0x35505c, x + d - .35, y + 13, z + s * 2.02 - .02, x + d + .35, y + 14.6, z + s * 2.02 + .02); P.kast(0x35505c, x + s * 2.02 - .02, y + 13, z + d - .35, x + s * 2.02 + .02, y + 14.6, z + d + .35); } P.kast(VA, x - 2.3, y + 15.4, z - 2.3, x + 2.3, y + 15.75, z + 2.3); P.toru(PU, x, y + 15.75, z, 2.9, 0, 2.6, 4, PI / 4); P.toru(ME, x, y + 18.3, z, .04, .03, 1.6, 4); P.kast(PU, x, y + 19.3, z, x + .9, y + 19.8, z + .03); }
      {
        const nx = Math.sin(DA), nz = Math.cos(DA), tx = nz, tz = -nx, q = (u, v) => [DX + tx * u + nx * v, DZ + tz * u + nz * v], y = maa(DX, DZ);
        for (const s of [-1.5, 1.5]) { const [x, z] = q(s, 1.4); P.toru(VA, x, y - .2, z, .14, .12, 3, 8); K.ring(x, z, .18, y - 1, y + 3); }
        const a = q(-1.9, 1.7), b = q(1.9, 1.7), c = q(1.9, 0), d = q(-1.9, 0), h = (p, Y) => [p[0], y + Y, p[1]];
        P.nel(VA, h(a, 2.8), h(b, 2.8), h(b, 3.15), h(a, 3.15)); P.nel(PU, h(a, 3.15), h(b, 3.15), h(c, 3.5), h(d, 3.5));
        P.nel(PR, h(q(-.8, .12), 0), h(q(.8, .12), 0), h(q(.8, .12), 2.5), h(q(-.8, .12), 2.5));
        silt('SAKA MÕIS', 3.4, .6, ...[q(0, 1.75)[0], y + 3.05, q(0, 1.75)[1]], DA, { bg: '#f6f2e6', fg: '#8a2a1a' });
        K.uks(q(0, .2)[0], q(0, .2)[1], DA, { to: 'fuajee', label: 'Astu mõisa', y, w: 1.8 });
      }
      K.inimene({ x: DX - 4.5, z: DZ + 2, y: maa(DX - 4.5, DZ + 2), a: -.4, nimi: 'aednik Malle', pose: 'seisab', jutt: ['muru niidetud, ära tallu', 'mere juurde otse läbi pargi', 'trepp on pikk, üles veel pikem', 'kiviaed on vanem kui sina'], look: { top: 0x4a7a4a, hair: 0x9a8a70, female: true, age: 58 } });
      { const x = 4, z = 96, y = maa(x, z); P.latt(PR, [x, y - .3, z], [x, y + 1.9, z], .07); silt('MERI JA TREPP ↑', 2.4, .5, x, y + 1.65, z + .09, 0, { bg: '#5a4028', fg: '#f4ecd8' }); }
      const C = KLINT.kalju(K, P, { ox: OX, oz: OZ, z0: -100, XS, ZF, mk, reeling: x => (x >= -36 && x < -15) || (x >= -6 && x < 10), vahe: [-11, -9] });
      {
        const x = 3, z = -112, y = C.Y(x, z);
        P.kast(VA, x - 2.2, y - 1, z - 2.2, x + 2.2, y + 9, z + 2.2); K.takista(x - 2.2, y - 1, z - 2.2, x + 2.2, y + 9, z + 2.2);
        for (const h of [3.1, 6.1, 9]) { P.kast(AST, x - 3, y + h, z - 3, x + 3, y + h + .18, z + 3); for (const s of [-2.9, 2.9]) { P.latt(ME, [x - 2.9, y + h + 1.1, z + s], [x + 2.9, y + h + 1.1, z + s], .04); P.latt(ME, [x + s, y + h + 1.1, z - 2.9], [x + s, y + h + 1.1, z + 2.9], .04); for (const d of [-2.9, 2.9]) P.latt(ME, [x + d, y + h, z + s], [x + d, y + h + 1.1, z + s], .05); } }
        for (const h of [1.2, 4.3, 7.3]) for (const d of [-1.1, .5]) { P.kast(0x35505c, x + d, y + h, z + 2.2, x + d + .7, y + h + 1.2, z + 2.24); P.kast(0x35505c, x + 2.2, y + h, z + d, x + 2.24, y + h + 1.2, z + d + .7); }
        P.toru(PU, x, y + 9.2, z, 1.7, 0, 1.3, 8);
        silt('MERETORN', 2.2, .45, x, y + 2.7, z + 2.27, 0, { bg: '#2f4a5a', fg: '#f4ecd8' });
        K.tegu({ id: 'torn', x, z: z + 3, y: C.Y(x, z + 3), r: 1.8, label: 'Koputa tornile', fn: () => utle(G().P, ['keegi ei ava', 'vanasti vahtis merd', 'nüüd peetakse siin koosolekuid']) });
      }
      const sz = C.at(SX) - 3.5, yT = C.top(SX) + .04;
      let yB = -1e9; for (const dx of [-2.6, 0, 2.6]) for (const dz of [-2.6, 0, 2.6]) yB = Math.max(yB, maa(SX + dx, sz + dz) + .15);
      const n = Math.max(1, Math.ceil((yT - yB) / 3.6)), H = (yT - yB) / n, X = v => SX + v, Z = v => sz + v;
      const lame = (x0, x1, z0, z1, y) => { K.pind(X(x0), Z(z0), X(x1), Z(z1), y); P.kast(AST, X(x0), y - .12, Z(z0), X(x1), y, Z(z1)); };
      lame(1.3, 2.6, 1.3, 2.6, yT);
      for (let i = 0; i < n; i++) {
        const y0 = yT - i * H, d = H / 4;
        const S = [[1.3, 2.6, -1.3, 1.3, (x, z) => (Z(1.3) - z) / 2.6], [-1.3, 1.3, -2.6, -1.3, x => (X(1.3) - x) / 2.6], [-2.6, -1.3, -1.3, 1.3, (x, z) => (z - Z(-1.3)) / 2.6], [-1.3, 1.3, 1.3, 2.6, x => (x - X(-1.3)) / 2.6]];
        const L = [[1.3, 2.6, -2.6, -1.3], [-2.6, -1.3, -2.6, -1.3], [-2.6, -1.3, 1.3, 2.6], [1.3, 2.6, 1.3, 2.6]];
        S.forEach(([x0, x1, z0, z1, f], k) => {
          const a = y0 - k * d;
          K.pind(X(x0), Z(z0), X(x1), Z(z1), (x, z) => a - d * Math.max(0, Math.min(1, f(x, z))));
          for (let j = 0; j < 5; j++) {
            const q = (j + .5) / 5, y = a - d * q;
            if (k % 2 == 0) { const z = k ? z0 + 2.6 * q : z1 - 2.6 * q; P.kast(AST, X(x0 + .05), y - .07, Z(z - .22), X(x1 - .05), y + .02, Z(z + .22)); }
            else { const x = k == 1 ? x1 - 2.6 * q : x0 + 2.6 * q; P.kast(AST, X(x - .22), y - .07, Z(z0 + .05), X(x + .22), y + .02, Z(z1 - .05)); }
          }
          const O = [[[2.6, 1.3], [2.6, -1.3]], [[1.3, -2.6], [-1.3, -2.6]], [[-2.6, -1.3], [-2.6, 1.3]], [[-1.3, 2.6], [1.3, 2.6]]][k], [p, r] = O, p3 = (p, y) => [X(p[0]), y, Z(p[1])];
          P.latt(ME, p3(p, a - .1), p3(r, a - d - .1), .08); P.latt(ME, p3(p, a + 1.05), p3(r, a - d + 1.05), .035); P.latt(ME, p3(p, a), p3(p, a + 1.05), .03);
          lame(...L[k], a - d);
        });
      }
      for (const [x, z] of [[-2.65, -2.65], [2.65, -2.65], [-2.65, 2.65], [2.65, 2.65]]) P.latt(ME, [X(x), maa(X(x), Z(z)) - 1, Z(z)], [X(x), yT + 1.2, Z(z)], .1);
      P.toru(ME, SX, yB - 1.5, sz, .35, .35, yT - yB + 3, 8);
      const tk = (x0, z0, x1, z1, y0, y1) => K.takista(X(x0), y0, Z(z0), X(x1), y1, Z(z1));
      tk(-1.3, -1.3, 1.3, 1.3, yB - 1, yT + 2);
      tk(-2.75, -2.75, 2.75, -2.62, yB - 1, yT + 2); tk(-2.75, -2.75, -2.62, 2.75, yB - 1, yT + 2);
      tk(-2.75, 2.62, 1.3, 2.75, yB - 1, yT + 2); tk(1.3, 2.62, 2.75, 2.75, yB - 1, yT - 1.9);
      tk(2.62, -2.75, 2.75, 1.3, yB - 1, yT + 2); tk(2.62, 1.3, 2.75, 2.75, yB + 2.4, yT + 2);
      tk(1.18, 1.3, 1.3, 2.62, yT - .4, yT + 2);
      { const zf = C.at(X(2)); K.pind(X(1.3), Z(2.6), X(2.6), zf + 1, yT); P.kast(AST, X(1.3), yT - .12, Z(2.6), X(2.6), yT, zf + .8); for (const x of [1.22, 2.68]) { K.takista(X(x) - .08, yT - 1, Z(2.6), X(x) + .08, yT + 1.6, zf + .4); P.latt(ME, [X(x), yT + 1.05, Z(2.6)], [X(x), yT + 1.05, zf + .4], .04); P.latt(ME, [X(x), yT, zf + .4], [X(x), yT + 1.05, zf + .4], .04); } }
      const gE = maa(X(6), Z(1.95)) + .05;
      K.pind(X(2.6), Z(1.3), X(6), Z(2.6), x => yB + (gE - yB) * Math.max(0, Math.min(1, (x - X(2.6)) / 3.4)));
      P.nel(PR, [X(2.6), yB, Z(2.6)], [X(6), gE, Z(2.6)], [X(6), gE, Z(1.3)], [X(2.6), yB, Z(1.3)]);
      { const x = X(4.2), z = sz + 3.6 + 1, y = C.Y(x, C.at(x) + 1.2), zz = C.at(x) + 1.2; P.latt(PR, [x, y - .3, zz], [x, y + 1.8, zz], .07); silt('TREPP MERELE\n234 astet', 1.9, .8, x, y + 1.6, zz + .09, 0, { bg: '#5a4028', fg: '#f4ecd8' }); K.tegu({ id: 'astmed', x, z: zz + 1.2, y, r: 1.6, label: 'Loe astmed üle', fn: () => utle(G().P, ['ei viitsi. usun silti', 'üks, kaks... palju', 'üles sama palju, kurat']) }); }
      { const x = X(6), z = Z(-3), y = maa(x, z); K.asi('pink', x, z, PI, { y }); K.iste(x, z - .05, PI, { h: .45, y });
        K.tegu({ id: 'puhka', x: X(6), z: Z(1), y: maa(X(6), Z(1)), r: 2.4, label: 'Vaata üles panka', fn: () => { const g = G(); utle(g.P, ['KÕRGE. kael valutab', 'sealt tulime alla v', 'kivi on triibuline nagu särk']); if (!o.all) { o.all = 1; g.add(80, 'jõudsid panga alla'); } } }); }
      for (const [x, z, h] of [[-38, -98, 10], [-32, -94, 8], [9, -97, 9], [-24, -142, 8], [4, -146, 9], [-20, -150, 10]]) { P.mand(x, C.Y(x, z) > yT - 2 && z > -135 ? C.Y(x, z) : maa(x, z), z, h); K.ring(x, z, .3, maa(x, z) - 1, C.top(x) + 4); }
      K.asi('pink', -26, -112, PI, { y: C.Y(-26, -112) }); K.iste(-26, -112.05, PI, { h: .45, y: C.Y(-26, -112) });
      P.lopp();
    },
    sees: {
      fuajee: { tee(K) {
        const P = KLINT.pliiats(K), G = () => K.G, o = K.o, utle = (s, a, t = 2.4) => G().say(s, K.pick(a), t);
        K.pind(21, 101, 35, 113, 0); P.kast(0x8a5a38, 21, -.1, 101, 35, 0, 113); P.kast(0x8a2a2a, 26, .005, 104, 30, .015, 112.5); P.kast(VA, 21, 3.4, 101, 35, 3.5, 113);
        const W = K.mat(0xe8dcb8, { emissive: 0x1c180e });
        K.sein(21, 101, 35, 101, { h: 3.4, m: W, uks: [[7, 1.6, 2.5]] }); K.sein(35, 101, 35, 113, { h: 3.4, m: W }); K.sein(35, 113, 21, 113, { h: 3.4, m: W, uks: [[7, 1.6, 2.5]] }); K.sein(21, 113, 21, 101, { h: 3.4, m: W });
        for (const z of [104, 109]) for (const x of [21.09, 34.91]) { P.kast(VA, x - .03, .9, z - .8, x + .03, 2.8, z + .8); P.kast(0x7aa0b0, x - .045, 1, z - .7, x + .045, 2.7, z + .7); P.kast(VA, x - .06, 1, z - .03, x + .06, 2.7, z + .03); }
        for (const z of [100.86, 113.08]) { P.kast(0x5a3218, 27.2, 0, z, 28.8, 2.5, z + .06); P.kast(0xd8ac48, 28.45, 1.05, z - .02, 28.55, 1.15, z + .08); }
        K.uks(28, 113, PI, { to: null, label: 'Mine välja', w: 1.6 }); K.uks(28, 101, 0, { to: 'saal', label: 'Mine kaminasaali', w: 1.6 });
        K.asi('baarilett', 32, 105, -H2, { w: 2.6 }); const ada = K.inimene({ x: 33.4, z: 105, a: -H2, nimi: 'administraator Kaja', pose: 'seisab', jutt: ['tuba merevaatega on võetud', 'hommikusöök on kaheksast', 'saun köetud, rätik lisaraha eest', 'võti on suur, et ära ei viiks'], look: { top: 0x2a3a5a, hair: 0x5a3a24, female: true, age: 36 } });
        K.tegu({ id: 'tuba', x: 30.6, z: 105, r: 1.6, label: 'Küsi tuba', fn: () => utle(ada, ['kuuele mehele ühte voodit', 'ei. nägin su kingi', 'on. sviit maksab su auto']) });
        K.tegu({ id: 'kell', x: 30.8, z: 106.4, r: 1.2, label: 'Löö kella', fn: () => { const g = G(); g.toast('PLING'); utle(ada, ['ma seisan siinsamas', 'üks kord piisab', 'veel kord ja võtan kella ära']); } });
        K.asi('diivan', 22.2, 108.5, H2, { col: 0x6a2a2a }); K.asi('tugitool', 23.8, 111.4, 2.6, { col: 0x6a2a2a }); K.asi('laud_ymar', 23.6, 108.6, 0); K.asi('vaip', 23.6, 108.6, 0);
        P.kast(0x2a1a10, 23.5, .75, 108.5, 23.75, .82, 108.75);
        K.tegu({ id: 'leht', x: 23.6, z: 107.4, r: 1.3, label: 'Lehitse külalisraamatut', fn: () => utle(G().P, ['«meri oli märg» - turist', '«kass magas mu kohvris»', 'keegi joonistas Opeli']) });
        K.asi('nagi', 25, 112.4, PI); K.asi('lill', 34.2, 112.2, 0); K.asi('lill', 21.8, 101.8, 0); K.asi('kroonlyhter', 28, 107, 0, { y: 2.6, kova: false }); K.valgus(28, 2.8, 107, 0xffdca8, 9, 16);
        { const m = K.silt('SAKA MÕIS 1864', 2.4, .5, { bg: '#4a2a18', fg: '#f4e8c8' }); m.position.set(31.5, 2.6, 101.12); }
        P.lopp();
      } },
      saal: { tee(K) {
        const P = KLINT.pliiats(K), G = () => K.G, o = K.o, utle = (s, a, t = 2.4) => G().say(s, K.pick(a), t);
        K.pind(21, 89, 35, 101, 0); P.kast(0x7a4a2c, 21, -.1, 89, 35, 0, 101); P.kast(VA, 21, 3.6, 89, 35, 3.7, 101);
        const W = K.mat(0xc9d6c0, { emissive: 0x141a10 });
        K.sein(21, 89, 35, 89, { h: 3.6, m: W }); K.sein(35, 89, 35, 101, { h: 3.6, m: W }); K.sein(35, 101, 21, 101, { h: 3.6, m: W, uks: [[7, 1.6, 2.5]] }); K.sein(21, 101, 21, 89, { h: 3.6, m: W });
        for (const x of [23.5, 32.5]) { P.kast(VA, x - 1, .8, 89.06, x + 1, 3, 89.1); P.kast(0x5a86a0, x - .9, .9, 89.1, x + .9, 2.9, 89.12); P.kast(0x3a6a8a, x - .9, .9, 89.12, x + .9, 1.7, 89.13); P.kast(VA, x - .03, .9, 89.13, x + .03, 2.9, 89.14); }
        P.kast(0x5a3218, 27.2, 0, 101.08, 28.8, 2.5, 101.14); P.kast(0xd8ac48, 28.45, 1.05, 101.06, 28.55, 1.15, 101.16);
        K.uks(28, 101, PI, { to: 'fuajee', label: 'Mine fuajeesse', w: 1.6 });
        P.kast(0xd8d0c0, 26.6, 0, 89.1, 29.4, 1.7, 89.7); P.kast(0x1a1210, 27.2, .05, 89.68, 28.8, 1.1, 89.72); P.kast(PR, 26.4, 1.7, 89.1, 29.6, 1.85, 89.85); K.takista(26.6, 0, 89, 29.4, 1.8, 89.75);
        const tuli = [0xff8a20, 0xffc040, 0xff5a10].map((c, i) => K.lahti(K.mesh(new T.ConeGeometry(.17 - i * .03, .5 + i * .08, 5), new T.MeshBasicMaterial({ color: c }), 27.6 + i * .4, .36, 89.75)));
        K.tick((dt, t) => tuli.forEach((m, i) => m.scale.y = .85 + Math.sin(t * 7 + i * 2) * .15)); K.valgus(28, 1, 90.3, 0xff9040, 7, 9); K.valgus(28, 3, 96, 0xffe4c0, 8, 16);
        K.tegu({ id: 'kamin', x: 28, z: 90.6, r: 1.4, label: 'Soojenda käsi', fn: () => { const g = G(); utle(g.P, ['oi soe', 'kulm kõrbeb', 'siia jääks talveni']); g.varu?.elu?.lahe?.(15); } });
        for (const [x, z] of [[24, 93.5], [32, 93.5], [24, 97.5]]) { K.asi('laud_baar', x, z, 0); for (const s of [-1, 1]) { K.asi('tool', x + s * .85, z, -s * H2); } }
        K.asi('tugitool', 26.2, 91, .5, { col: 0x35504a }); K.asi('tugitool', 30, 91, -.5, { col: 0x35504a });
        P.kast(0x1a1a1a, 31.4, .75, 98, 33.6, 1.15, 99.6); for (const [x, z] of [[31.5, 98.1], [33.5, 98.1], [32.5, 99.5]]) P.kast(0x1a1a1a, x - .07, 0, z - .07, x + .07, .75, z + .07); P.kast(VA, 31.5, .9, 97.88, 33.5, .97, 98); K.takista(31.4, 0, 97.9, 33.6, 1.15, 99.6);
        K.tegu({ id: 'klaver', x: 32.5, z: 97.2, r: 1.4, label: 'Mängi klaverit', fn: () => { const g = G(); g.fx?.('choir'); utle(g.P, ['pling plong PLONG', 'üks sõrm, kaks nooti', 'see oli Bach. vist']); if (!o.klaver) { o.klaver = 1; g.add(40, 'mängisid mõisas klaverit'); } } });
        const kelner = K.inimene({ x: 29.5, z: 95.5, a: .4, nimi: 'kelner Ruudi', pose: 'seisab', jutt: ['täna on meriforell', 'parun istus sealsamas', 'kamin töötab, korsten ka', 'küsige veini, ma olen igav'], look: { top: 0xf0f0ea, hair: 0x2a2a2a, age: 27 } });
        K.tegu({ id: 'olu', x: 29.6, z: 96.4, r: 1.3, label: 'Telli õlu, 5 €', fn: () => { const g = G(); if (!g.maksa(5)) return g.say(kelner, 'viis eurot, härra', 2.4); g.fx?.('cash'); g.take('beer'); g.say(kelner, 'palun, mõisa klaasis', 2.4); } });
        P.lopp();
      } }
    }
  });
}
