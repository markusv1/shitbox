// Põlva kaubamaja: the two-storey shopping house on Aasa street with a red band, a shop and a small café. Frame: the middle of the house, +z the door side.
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
  const KUJU = [[26.7, -9.2], [22.9, 27.2], [-22.7, 27.5], [-23, -26.7], [26.4, -26.9]];
  Koht({
    id: 'polva_kaubamaja', nimi: 'Põlva kaubamaja', x: 137808.3, z: 149414.4, a: -1.414, r: 42, kaugus: 400, etak: [6078976], takso: [137771, 149419, -0.2],
    valis(K) {
      const { M, G, o, maa, kast, silt, punkt, tegu, jutud, seinad, lagi, uks } = abi(K), y = maa(0, 28.3), PN = 0xb03a30;
      seinad(KUJU, 9.6, 0xc9ccd0, (q, u, x, z, nz) => { if (nz > .9) return; for (const h of [5.6]) { q(TU, u, .02, 2.2, .02, h, h + 1.6); q(KL, u, .04, 2.05, .02, h + .1, h + 1.5); } }, 5.4);
      lagi(KUJU, 9.62, 0x55565a); kast(PN, 0, 7.9, 27.55, 45.4, 1.7, .12);
      for (let x = -20; x <= 19; x += 3) if (Math.abs(x) > 1.6) { kast(KL, x, .3, 27.44, 2.7, 3.4, .06); kast(VA, x - 1.45, .3, 27.5, .12, 3.4, .1); }
      for (let x = -18; x <= 18; x += 6) kast(KL, x, 5, 27.5, 4.6, 2, .06);
      kast(TU, 0, y + 3.5, 28.8, 8, .25, 2.8); for (const s of [-3.8, 3.8]) kast(VA, s, y - .4, 30, .18, 4, .18, true);
      uks(0, 27.52, 0, 'pood', 'Astu kaubamajja', 2.4, y, 0x6a92a4);
      silt('PÕLVA KAUBAMAJA', 17, 1.3, 0, 8.75, 27.64, 0, '#b03a30'); silt('kauplus  kohvik  apteek', 7, .6, 0, y + 4.1, 27.7, 0, '#e9e8e2', '#2c3036');
      { const x = -8, z = 30.5, b = maa(x, z); for (let i = 0; i < 4; i++) K.asi('kary', x - i * .45, z, H2, { y: b }); tegu('kary', x + 1.2, z, 'Lükka ostukäru', jutud('karu', ['rataski veab vasakule', 'VRUUM', 'euro jäi kärusse. kellegi oma'], 40, 'rallisid ostukäruga'), b); }
      { const x = 9, z = 29.4, b = maa(x, z); kast(PU, x, b + .42, z, 2.2, .08, .5); kast(TU, x, b, z, 2, .42, .1); K.takista(x - 1.1, b, z - .25, x + 1.1, b + .45, z + .25); K.iste(x - .5, z, 0, { h: .48, y: b }); K.iste(x + .5, z, 0, { h: .48, y: b });
        K.inimene({ x: 12, z: 29.6, y: maa(12, 29.6), a: -.3, nimi: 'onu Vello', pose: 'seisab', jutt: ['ootan naist. kolmas tund', 'sees on soe, aga seal ostetakse', 'vana kaubamaja oli ka kaubamaja', 'ära küsi, mis kotis on'], look: { top: 0x4a5a3a, hair: 0xb8b8b0, age: 68 } }); }
      for (const x of [-19, 19]) { const z = 33, b = maa(x, z); K.mesh(K.cyl(.07, .09, 7, 6), M(0xd8d8dc), x, b + 3.5, z); K.ring(x, z, .12, b, b + 7); kast(PN, x + .8, b + 5.8, z, 1.5, 1, .05); }
    },
    sees: {
      pood: { valgus: { taevas: 0xffffff, maa: 0x8a8478, jou: 1 }, tee(K) {
        const { M, G, o, kast, silt, punkt, tegu, jutud, uks, ruum, lamp } = abi(K);
        ruum(-9, 13, 9, 27, 3.6, 0xcfc8b8, VA);
        uks(0, 26.98, PI, null, 'Mine õue', 2.4, 0, 0x6a92a4); uks(-6.5, 13.02, 0, 'kohvik', 'Mine kohvikusse');
        for (const x of [-5, -1.5, 2]) K.asi('riiul_pood', x, 18, H2);
        for (const z of [15, 17.5, 20]) K.asi('kylmkapp', 8.4, z, -H2); K.asi('leivariiul', -8.5, 18, H2); K.asi('puuviljalett', -3, 13.8, 0); K.asi('lihalett', 4, 14.2, 0, { w: 3 });
        for (const x of [3.5, 6.5]) { K.asi('kassa', x, 23, H2, { y: .9 }); kast(TU, x, 0, 23, .7, .9, 2, true); }
        K.asi('korv', 2.2, 25.8, 0); K.asi('kary', -7.8, 24.5, PI); K.asi('kary', -7.8, 25.2, PI);
        const kassa = K.inimene({ x: 2.6, z: 23, a: H2, nimi: 'kassiir Tiiu', pose: 'seisab', jutt: ['kliendikaart on v', 'kott kümme senti', 'järgmine. ei ole järgmist. räägi', 'kviitungit tahad v. ei taha keegi'], look: { top: 0xb03a30, hair: 0xc8a060, age: 51, female: 1 } });
        silt('KASSA', 1.6, .4, 3.5, 2.9, 23, 0, '#b03a30'); silt('LEIB', 1.4, .4, -8.95, 2.6, 18, H2, '#5a3a1a'); silt('KÜLM', 1.4, .4, 8.95, 2.8, 17.5, -H2, '#1f5a7a'); silt('VORST', 1.4, .4, 4, 2.6, 13.05, 0, '#8a2a2a');
        const ost = (k, x, z, label, hind, utle, p, tegi, joob) => tegu(k, x, z, label, () => { const g = G(); if (!g.maksa?.(hind)) return g.say(kassa, 'raha otsas. näen küll', 2.2); g.fx?.('gulp'); if (joob && g.S) g.S.drunk = Math.min(100, (g.S.drunk || 0) + joob); g.say(g.P, utle, 2.4); punkt(k, p, tegi); });
        ost('olu', 7.2, 15.5, 'Joo külm õlu (2 €)', 2, 'kassas maksin. vist', 40, 'jõid kaubamajas õlut', 12);
        ost('kohuke', 7.2, 20, 'Söö kohuke (1 €)', 1, 'vanillikohuke. klassika', 20, 'sõid kohukese');
        ost('leib', -7.2, 18, 'Osta must leib (1 €)', 1, 'soe veel. lõhnab', 30, 'sõid leiva ääre ära');
        ost('vorst', 4, 15.6, 'Küsi vorsti (2 €)', 2, 'kakssada grammi. või kilo', 30, 'ostsid vorsti');
        tegu('kaal', -3, 15.2, 'Kaalu ennast puuviljakaalul', jutud('kaal', ['kaks kilo banaane', 'kaal ütles AI', 'olen nagu kapsas, ainult suurem'], 30, 'kaalusid ennast poes'));
        for (const x of [-5, 0, 5]) for (const z of [16, 23]) lamp(x, 3.54, z, 2.4, .3);
        K.valgus(-5, 3.1, 17, 0xffffff, 7, 14); K.valgus(5, 3.1, 17, 0xffffff, 7, 14); K.valgus(0, 3.1, 24, 0xffffff, 6, 11);
      } },
      kohvik: { valgus: { taevas: 0xfff4e4, maa: 0x7a6a58, jou: .9 }, tee(K) {
        const { M, G, o, kast, silt, punkt, tegu, jutud, uks, ruum, lamp } = abi(K);
        ruum(-9, 1, 0, 12.8, 3.4, 0x8a6a48, 0xd8e0d0);
        uks(-6.5, 12.78, PI, 'pood', 'Mine poodi');
        K.asi('vitriin', -4, 3, 0); K.asi('kohvimasin', -2, 1.6, 0, { y: .9 }); kast(PU, -2, 0, 1.6, 1.2, .9, .8, true);
        const tadi = K.inimene({ x: -4, z: 1.8, a: 0, nimi: 'kohvikupidaja Õie', pose: 'seisab', jutt: ['pirukas on ahjust. eilsest ahjust', 'istu sinna, seal ei tõmba', 'kook on oma tehtud', 'raha letile, lusikas tagasi'], look: { top: 0xe8e0c8, hair: 0x8a8a90, age: 59, female: 1 } });
        const ost = (k, x, label, hind, utle, p, tegi) => tegu(k, x, 4.1, label, () => { const g = G(); if (!g.maksa?.(hind)) return g.say(tadi, 'võlaraamat sai täis', 2.2); g.fx?.('gulp'); if (g.S) g.S.drunk = Math.max(0, (g.S.drunk || 0) - 6); g.say(g.P, utle, 2.4); punkt(k, p, tegi); });
        ost('pirukas', -4.8, 'Osta pirukas (1 €)', 1, 'kapsapirukas. TULINE', 30, 'sõid kaubamaja piruka'); ost('kook', -2.8, 'Joo kohvi ja söö kooki (3 €)', 3, 'nagu sünnipäeval', 40, 'pidasid kohvipausi');
        for (const [x, z] of [[-7, 5.5], [-2.6, 7.5], [-6.8, 9.5]]) { K.asi('laud_ymar', x, z, 0); for (const [dx, a] of [[-.8, H2], [.8, -H2]]) { K.asi('tool', x + dx, z, a); K.iste(x + dx, z, a, { h: .48 }); } }
        K.inimene({ x: -1.8, z: 7.5, a: -H2, nimi: 'proua Lehte', pose: 'istub', jutt: ['ma ainult vaatan aknast', 'hinnad on nagu Tartus', 'mu pojal on auto. mitte selline kui sul'], look: { top: 0x7a3a6a, hair: 0xe0e0e0, age: 77, female: 1, glasses: 1 } });
        silt('KOHVIK\npirukas 1 €\nkohv ja kook 3 €', 2.4, 1.3, -7, 2.2, 1.03, 0, '#2a3a2a', '#f4f0e0');
        silt('APTEEK\nkinni, läksin sööma', 1.8, .8, -.03, 2, 4.5, -H2, '#1f7a5a');
        tegu('apteek', -1.1, 4.5, 'Koputa apteegiluugile', jutud('apt', ['pea valutab', 'keegi ei vasta', 'silt ütleb: söö midagi'], 20, 'koputasid apteeki'));
        for (const z of [4, 10]) lamp(-4.5, 3.34, z);
        K.valgus(-4.5, 3, 4, 0xfff0d0, 6, 10); K.valgus(-4.5, 3, 10, 0xfff0d0, 6, 10);
      } }
    }, tapp: []
  });
}
