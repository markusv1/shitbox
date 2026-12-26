// Pesakasti hotell ja söögikoht Põlvas: the three-storey Uus tänav house, a dining room with a bar and a reception with a sample bed. Frame: the middle of the house, +z the door side.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, VA = 0xe9e8e2, TU = 0x2c3036, KL = 0x34505e, PU = 0x9a6a3c;
  const abi = K => {
    const M = c => K.mat(c), G = () => K.G, o = K.o, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
    const kast = (c, x, y, z, w, h, d, solid = false) => K.box(x - w / 2, y, z - d / 2, x + w / 2, y + h, z + d / 2, M(c), solid);
    const silt = (s, w, h, x, y, z, ry = 0, bg = '#2c3036', fg = '#ffffff') => { const m = K.silt(s, w, h, { bg, fg }); m.position.set(x, y, z); m.rotation.y = ry; return m; };
    const punkt = (k, p, t) => { if (!o[k]) { o[k] = 1; G().add(p, t); } };
    const tegu = (id, x, z, label, fn, y = 0, r = 1.3) => K.tegu({ id, x, z, y, r, label, fn });
    const jutud = (k, l, p, t, who) => () => { const g = G(), n = o[k] = (o[k] || 0) + 1; g.say(who || g.P, l[(n - 1) % l.length], 2.5); if (n == l.length) punkt(k + 'p', p, t); };
    const seinad = (pts, y1, col, aknad, vahe = 3.6) => pts.forEach(([x0, z0], i) => {
      const [x1, z1] = pts[(i + 1) % pts.length], dx = x1 - x0, dz = z1 - z0, L = Math.hypot(dx, dz), a = Math.atan2(-dz, dx), nx = dz / L, nz = -dx / L;
      const q = (c, u, out, hw, hd, a0, a1, s = false) => K.kastR(x0 + dx * u / L + nx * out, z0 + dz * u / L + nz * out, a, hw, hd, a0, a1, M(c), s);
      q(col, L / 2, -.18, L / 2, .18, -1.5, y1, true); q(0x6a675e, L / 2, .02, L / 2, .03, -1.5, .35);
      const n = Math.floor((L - 1) / vahe); for (let k = 0; k < n; k++) aknad(q, L / 2 + (k - (n - 1) / 2) * vahe, x0 + dx * (L / 2 + (k - (n - 1) / 2) * vahe) / L, z0 + dz * (L / 2 + (k - (n - 1) / 2) * vahe) / L, nz);
    });
    const lagi = (pts, y, col) => { const s = new T.ShapeGeometry(new T.Shape(pts.map(([x, z]) => new T.Vector2(x, -z)))); s.rotateX(-H2); K.mesh(s, M(col), 0, y, 0); };
    const uks = (x, z, a, to, label, w = 1.4, y = 0, puit = PU) => { const s = Math.sin(a), c = Math.cos(a), r = a => [x - s * .02 + c * a, z - c * .02 - s * a];
      K.kastR(...r(0), a, w / 2 + .1, .03, y, y + 2.45, M(TU), false); for (const q of [-1, 1]) K.kastR(x + c * q * w / 4 + s * .03, z - s * q * w / 4 + c * .03, a, w / 4 - .03, .02, y + .05, y + 2.35, M(puit), false);
      K.uks(x, z, a, { to, label, w, y }); };
    const ruum = (x0, z0, x1, z1, h, p, s) => { const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, w = x1 - x0, d = z1 - z0;
      K.pind(x0, z0, x1, z1, 0); kast(p, cx, -.2, cz, w, .2, d); kast(VA, cx, h, cz, w, .12, d);
      kast(s, cx, 0, z0 - .1, w + .4, h, .2, true); kast(s, cx, 0, z1 + .1, w + .4, h, .2, true); kast(s, x0 - .1, 0, cz, .2, h, d, true); kast(s, x1 + .1, 0, cz, .2, h, d, true); };
    const lamp = (x, y, z, w = 1.6, d = .4) => K.box(x - w / 2, y, z - d / 2, x + w / 2, y + .05, z + d / 2, K.mat(0xfff6d8, { emissive: 0xc8c4b0 }), false);
    return { M, G, o, maa, kast, silt, punkt, tegu, jutud, seinad, lagi, uks, ruum, lamp };
  };
  const KUJU = [[8.9, 14.9], [6.6, 15], [6.5, 19.8], [-9.7, 19.8], [-9.7, 11.1], [-7.9, 11.1], [-7.7, -21.8], [-1.1, -21.7], [-1.1, -15.8], [6.7, -15.7], [6.7, -10.3], [9.1, -10.2]];
  Koht({
    id: 'polva_hotell', nimi: 'Pesakasti hotell', x: 137867.6, z: 149236.6, a: -1.396, r: 30, kaugus: 350, etak: [6355669], takso: [137835, 149241, 1.75],
    valis(K) {
      const { M, G, o, maa, kast, silt, punkt, tegu, jutud, seinad, lagi, uks } = abi(K), y = maa(-1.6, 20.6);
      seinad(KUJU, 9.1, 0xd9c7a2, (q, u, x, z, nz) => { for (const h of [1.1, 4, 6.9]) { if (h < 2 && nz > .9) continue; q(VA, u, .02, .95, .02, h - .08, h + 1.58); q(KL, u, .04, .85, .02, h, h + 1.5); q(VA, u, .06, .04, .02, h, h + 1.5); } }, 2.8);
      lagi(KUJU, 9.12, 0x55565a); for (const h of [3.4, 6.3]) seinad(KUJU, -1.6, 0, () => {});
      for (const x of [-7.4, -4.6, 2.6, 4.8]) { kast(VA, x, .9, 19.83, 1.9, 1.9, .04); kast(KL, x, 1, 19.86, 1.7, 1.7, .03); kast(0x8a3a30, x, 2.85, 20.3, 2.1, .14, 1); }
      kast(0x8a3a30, -1.6, y + 2.75, 20.8, 4.2, .18, 2); for (const s of [-2, 2]) kast(TU, -1.6 + s, y - .3, 21.6, .12, 3.1, .12);
      uks(-1.6, 19.84, 0, 'korts', 'Astu sööklasse', 1.8, y);
      silt('PESAKAST', 6, 1.1, -1.6, 9.75, 19.9, 0, '#5a2a1a', '#f4e8c0'); silt('hotell ja söögikoht', 5, .6, -1.6, y + 3.3, 19.9, 0, '#f4e8c0', '#5a2a1a');
      const oks = K.mesh(new T.TorusGeometry(.55, .2, 5, 12), M(0x7a5a30), 3.6, 9.75, 19.9); oks.scale.z = .6; for (const [a, b] of [[-.18, 0], [.2, .05]]) K.mesh(new T.SphereGeometry(.2, 8, 6), M(0xf4f0e0), 3.6 + a, 9.65 + b, 19.95);
      { const x = 3.4, z = 22.2, b = maa(x, z); kast(TU, x, b, z, .9, 1.1, .08, true); silt('PÄEVAPRAAD\nkotlet ja puder\n4 €', .8, .9, x, b + .75, z + .05, 0, '#1c2420', '#f4f4e8'); tegu('tahvel', x, z + .9, 'Loe praetahvlit', jutud('tahvel', ['kotlet. jälle', 'puder on eraldi real. uhke', 'all väikselt: küsi eile'], 20, 'uurisid praetahvlit'), b); }
      for (const x of [-6.6, -4.8]) { const z = 23, b = maa(x, z); K.asi('laud_ymar', x, z, 0, { y: b }); K.asi('tool', x, z + .9, PI, { y: b }); K.iste(x, z + .9, PI, { h: .48, y: b }); }
    },
    sees: {
      korts: { valgus: { taevas: 0xfff0d8, maa: 0x6a5844, jou: .9 }, tee(K) {
        const { M, G, o, kast, silt, punkt, tegu, jutud, uks, ruum, lamp } = abi(K);
        ruum(-7.4, 6, 4.6, 19.5, 3.2, 0x7a5236, 0xd8c8a4);
        uks(-1.6, 19.48, PI, null, 'Mine õue', 1.8); uks(0, 6.02, 0, 'vastuvott', 'Mine vastuvõttu');
        for (const x of [-5, 2]) { kast(VA, x, 1.05, 19.47, 2.1, 1.5, .03); kast(0x9ac0d8, x, 1.12, 19.45, 1.9, 1.36, .03); for (const s of [-1, 1]) kast(0x8a2a2a, x + s * 1.15, .9, 19.4, .35, 1.8, .06); }
        K.asi('baarilett', -5.2, 8, H2, { w: 4 }); K.asi('olletapp', -5.2, 7, H2, { y: 1.05, n: 3 }); K.asi('pudeliriiul', -7.15, 8, H2, { w: 3 });
        const baar = K.inimene({ x: -6.4, z: 8.6, a: H2, nimi: 'baaridaam Heli', pose: 'seisab', jutt: ['kööki pannakse kella üheksast kinni', 'hotellis on vaikus. siin mitte', 'võta praad, kurat', 'pesa on täis, muna ei ole'], look: { top: 0x1c1c20, hair: 0xa04a2a, age: 44, female: 1 } });
        tegu('olu', -3.9, 7.4, 'Joo kraaniõlu (3 €)', () => { const g = G(); if (!g.maksa?.(3)) return g.say(baar, 'võlgu ei kalla', 2.2); g.fx?.('gulp'); if (g.S) g.S.drunk = Math.min(100, (g.S.drunk || 0) + 14); g.say(g.P, K.pick(['külm. hea', 'vaht habemes', 'Põlva parim. ainus lähedal']), 2.4); punkt('olu', 40, 'jõid Pesakastis õlut'); });
        tegu('praad', -3.9, 9.6, 'Telli päevapraad (4 €)', () => { const g = G(); if (!g.maksa?.(4)) return g.say(baar, 'raha enne, kotlet pärast', 2.2); g.fx?.('gulp'); g.say(g.P, K.pick(['kotlet nagu vanaemal', 'kaste igal pool', 'puder võitis']), 2.4); punkt('praad', 50, 'sõid päevaprae ära'); });
        for (const [x, z] of [[-1.5, 11.5], [2.4, 11.5], [-1.5, 15.5], [2.4, 15.5]]) { K.asi('laud', x, z, 0, { w: 1.4, d: .9 }); for (const [dz, a] of [[-.8, 0], [.8, PI]]) { K.asi('tool', x, z + dz, a); K.iste(x, z + dz, a, { h: .48 }); } kast(VA, x, .76, z, .3, .02, .3); }
        const mees = K.inimene({ x: 2.4, z: 16.3, a: PI, nimi: 'püsiklient Ülo', pose: 'istub', jutt: ['mul on siin oma tool', 'enne oli kõvem muusika', 'naine arvab, et olen poes', 'istu. ära minu kotletti vaata'], look: { top: 0x3a5a3a, hair: 0x9a9a90, age: 66 } });
        K.asi('jukebox', 4, 8.5, -H2); tegu('muss', 3, 8.5, 'Pane lugu (1 €)', () => { const g = G(); if (!g.maksa?.(1)) return g.say(g.P, 'masin ei usalda', 2); g.fx?.('choir'); g.say(mees, K.pick(['jälle see', 'see on minu pulmalugu', 'kõvemaks']), 2.4); punkt('muss', 30, 'panid kõrtsis loo'); });
        tegu('tants', 1, 8, 'Tantsi letti ääres', () => { const g = G(); g.cheer?.(g.P); g.say(baar, 'põrand on libe, palun', 2.2); punkt('tants', 30, 'tantsisid söögikohas'); });
        for (const [x, z] of [[-3, 9], [1, 14], [-3, 17]]) lamp(x, 3.14, z, .6, .6);
        K.valgus(-4, 2.8, 8, 0xffd8a0, 6, 10); K.valgus(1, 2.8, 14, 0xffe4b8, 7, 11);
      } },
      vastuvott: { valgus: { taevas: 0xf4f0e8, maa: 0x6a6054, jou: .9 }, tee(K) {
        const { M, G, o, kast, silt, punkt, tegu, jutud, uks, ruum, lamp } = abi(K);
        ruum(-7.4, -8, 2.4, 3.8, 3.2, 0x4a5a6a, 0xe0d8c4);
        uks(0, 3.78, PI, 'korts', 'Mine sööklasse');
        K.asi('vastuvott', -4.6, -4, H2); kast(PU, -7.3, 1.1, -4, .1, 1, 2); for (let i = 0; i < 8; i++) kast(0xd8b040, -7.23, 1.3 + (i % 2) * .4, -4.7 + Math.floor(i / 2) * .45, .03, .16, .06);
        const adm = K.inimene({ x: -6, z: -4, a: H2, nimi: 'administraator Merle', pose: 'seisab', jutt: ['broneering on v', 'hommikusöök kaheksast', 'vaikus kell kümme. jah, teie ka', 'lifti pole. tervis on'], look: { top: 0x2a3a5a, hair: 0x6a4a2a, age: 36, female: 1 } });
        tegu('voti', -3.3, -4, 'Küsi tuba', jutud('voti', ['kas tuba on v', 'number kaksteist. duši alt jookseb', 'viiele voodit pole. vannis saab', 'võti jäi mu kätte. ei, andsin ära'], 50, 'küsisid hotellist tuba', null), 0);
        silt('VASTUVÕTT', 2.2, .4, -7.27, 2.6, -4, H2, '#5a2a1a', '#f4e8c0'); silt('tuba 1–20 →\nsauna pole', 1.6, .8, -.5, 2, -7.97, 0, '#f4e8c0', '#3a2010');
        K.asi('diivan', -.5, -7.3, 0); K.iste(-1, -7.2, 0, { h: .42 }); K.iste(0, -7.2, 0, { h: .42 }); K.asi('lill', -3, -7.4, 0); K.asi('lill', 1.8, 3.2, 0); K.asi('vaip', -2.2, -3, 0); K.asi('kohver', -3.2, -2.2, .4);
        K.asi('voodi', 1.2, -4, -H2); kast(VA, 1.2, .62, -4, 1.6, .03, .9);
        silt('näidisvoodi\nära roni', .8, .5, 2.37, 1.6, -4, -H2);
        tegu('voodi', -.7, -4, 'Proovi näidisvoodit', () => { const g = G(); g.say(g.P, K.pick(['PEHME', 'viis minutit ainult', 'kriuksub nagu Opel']), 2.4); g.hiljem?.(2.6, () => g.say(adm, 'näen küll. tõuse üles', 2.2)); punkt('voodi', 30, 'proovisid näidisvoodit'); });
        K.asi('kohvimasin', -6.6, 2.9, PI, { y: .9 }); kast(PU, -6.6, 0, 3, 1, .9, .7, true);
        tegu('kohv', -6, 1.6, 'Võta tasuta kohvi', () => { const g = G(); g.fx?.('gulp'); if (g.S) g.S.drunk = Math.max(0, (g.S.drunk || 0) - 6); g.say(g.P, K.pick(['tasuta maitseb paremini', 'lahja', 'kolmas tass. käed värisevad']), 2.4); punkt('kohv', 20, 'jõid hotelli kohvi'); });
        for (const z of [-5, 1]) lamp(-2.5, 3.14, z);
        K.valgus(-2.5, 2.8, -5, 0xfff0d0, 7, 11); K.valgus(-2.5, 2.8, 1, 0xfff0d0, 6, 10);
      } }
    }, tapp: []
  });
}
