// Kagukeskus in Võru, the town's big shopping centre: the generated house stays, at its street door a big sign, a totem pole, trolleys and a sausage kiosk, inside a gallery and a food shop. Frame: the street door, +z out to Kooli street.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const SE = 0xe4e2dc, SI = 0x1f5aa8, VA = 0xf2f0ea, TU = 0x2e3238, KL = 0x9ac4d8, PU = 0x9a6a3c, PN = 0xb03430, KO = 0xf0c030;
  const abi = K => {
    const M = c => K.mat(c), kast = (c, x, y, z, w, h, d, solid = false) => K.box(x - w / 2, y, z - d / 2, x + w / 2, y + h, z + d / 2, M(c), solid);
    const silt = (s, w, h, x, y, z, ry = 0, bg = '#1f5aa8', fg = '#ffffff') => { const m = K.silt(s, w, h, { bg, fg }); m.position.set(x, y, z); m.rotation.y = ry; return m; };
    return { M, kast, silt };
  };
  const tuba = (K, x0, z0, x1, z1, h, c1, c2) => {
    const { M, kast } = abi(K);
    K.pind(x0, z0, x1, z1, 0); const nx = Math.round((x1 - x0) / 2), nz = Math.round((z1 - z0) / 2), w = (x1 - x0) / nx, d = (z1 - z0) / nz;
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) kast((i + j) % 2 ? c1 : c2, x0 + (i + .5) * w, -.1, z0 + (j + .5) * d, w, .1, d);
    K.box(x0 - .15, 0, z0 - .15, x1 + .15, h, z0, M(SE)); K.box(x0 - .15, 0, z1, x1 + .15, h, z1 + .15, M(SE)); K.box(x0 - .15, 0, z0, x0, h, z1, M(SE)); K.box(x1, 0, z0, x1 + .15, h, z1, M(SE));
    kast(0xd4d2cc, (x0 + x1) / 2, h, (z0 + z1) / 2, x1 - x0 + .3, .1, z1 - z0 + .3);
    for (let x = x0 + 2.5; x < x1; x += 4) for (let z = z0 + 2.5; z < z1; z += 4) K.mesh(new T.BoxGeometry(1.2, .04, .4), new T.MeshBasicMaterial({ color: 0xfffaf0 }), x, h - .03, z);
  };

  Koht({
    id: 'voru_kagukeskus', nimi: 'Võru Kagukeskus', x: 136558.4, z: 172359.1, a: 150 * PI / 180, r: 30, kaugus: 350, etak: [6075407], jata: true, takso: [136564.6, 172352, 1.04],
    valis(K) {
      const G = () => K.G, o = K.o, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, { M, kast, silt } = abi(K);
      const tegu = (id, x, z, label, fn, r = 1.3) => K.tegu({ id, x, z, y: maa(x, z), r, label, fn });
      K.uks(0, .1, 0, { to: 'galerii', label: 'Astu keskusse', w: 2 });
      kast(SI, 0, 5.1, 1.5, 19, 4.4, .14); silt('KAGUKESKUS', 16, 2.4, 0, 7.3, 1.59);
      kast(SI, 0, 20.1, -3, 9.6, 2.7, 1.3); silt('KAGUKESKUS', 8.8, 1.8, 0, 21.45, -2.33);
      { const x = 11, z = 3.4, y = maa(x, z); kast(TU, x, y - .5, z, .5, 9, .5); kast(SI, x, y + 5.2, z, 2.6, 4, .35); K.takista(x - .3, y - .5, z - .3, x + .3, y + 3, z + .3); ['KAGU\nKESKUS', 'toit · õlu', 'apteek', 'riided'].forEach((s, i) => silt(s, 2.3, i ? .6 : 1.3, x, y + (i ? 7.7 - i * .75 : 8.4), z + .19, 0, i ? '#f2f0ea' : '#1f5aa8', i ? '#1f5aa8' : '#ffffff')); }
      { const x = -7, z = 2.6, y = maa(x, z); for (let i = 0; i < 4; i++) K.asi('kary', x + i * .32, z, -H2, { y });
        tegu('karu', x, z + 1.2, 'Lükka käru', () => { const g = G(); g.say(g.P, K.pick(['üks ratas laulab', 'münt jäi sisse', 'vasakule veab. nagu Opel']), 2.4); if (!o.karu) { o.karu = 1; g.add(20, 'lükkasid Kagukeskuse käru'); } }); }
      { const x = 6, z = 3.6, y = maa(x, z); kast(PN, x, y, z, 2, 1.1, 1, true); kast(VA, x, y + 1.1, z, 2.1, .08, 1.1); for (const s of [-1, 1]) kast(TU, x + s * .95, y + 1.1, z, .06, 1.3, .06); kast(KO, x, y + 2.4, z, 2.4, .18, 1.4); silt('VIINER', 1.8, .4, x, y + .65, z + .52, 0, '#f0c030', '#7a1a10');
        const m = K.inimene({ x, z: z - .9, y: maa(x, z - .9), a: 0, nimi: 'viinerimees Toomas', pose: 'seisab', jutt: ['viiner saiaga, muud pole', 'sinep on tasuta, kurat', 'keskus on suur, kõht veel suurem'], look: { top: 0xb03430, hair: 0x4a3a2a, age: 48 } });
        tegu('viiner', x, z + 1.3, 'Osta viiner (2 €)', () => { const g = G(); if (!g.maksa?.(2)) return g.say(m, 'raha enne, sinep pärast', 2.4); g.fx?.('gulp'); g.say(g.P, K.pick(['kuum KUUM', 'sinep läks ninna', 'parim viiner kagus']), 2.4); if (!o.viiner) { o.viiner = 1; g.add(30, 'sõid parklas viinerit'); } }); }
    },
    sees: {
      galerii: { h: 4.2, valgus: { taevas: 0xffffff, maa: 0x9a948a }, tee(K) {
        const G = () => K.G, o = K.o, { M, kast, silt } = abi(K), tegu = (id, x, z, label, fn, r = 1.3) => K.tegu({ id, x, z, r, label, fn });
        tuba(K, -11, -14, 11, -.2, 4.2, 0xbab4a8, 0xcac4b8);
        kast(TU, 0, 0, -.23, 2.3, 2.6, .05); kast(KL, 0, .1, -.27, 2, 2.4, .03); K.uks(0, -.22, PI, { to: null, w: 1.8 });
        kast(TU, 0, 0, -13.97, 3.2, 3, .05); kast(KL, 0, .1, -13.93, 2.9, 2.7, .03); silt('TOIDUPOOD', 3.2, .6, 0, 3.4, -13.96, 0, '#2a8a3a'); K.uks(0, -13.9, 0, { to: 'toidupood', label: 'Mine toidupoodi', w: 2 });
        for (const [x, s, c] of [[-7.5, 'RÕIVAD JA\nRÄTIKUD', '#7a2a5a'], [7.5, 'APTEEK', '#2a8a3a']]) { kast(TU, x, 0, -13.97, 5.4, 3, .04); kast(KL, x, .2, -13.93, 5, 2.6, .02); silt(s, 3.6, .7, x, 3.45, -13.96, 0, c); }
        for (const x of [-9, -7.4, -5.8]) K.asi('mannekeen', x, -13, 0);
        for (const x of [-5, 5]) { K.mesh(K.cyl(.25, .25, 4.2, 10), M(VA), x, 2.1, -7); K.ring(x, -7, .28, 0, 4); }
        K.mesh(K.cyl(1.5, 1.6, .5, 14), M(0x8a8a90), 0, .25, -7); K.mesh(K.cyl(1.3, 1.3, .02, 14), M(0x5aa8c8), 0, .52, -7); K.mesh(K.cyl(.15, .2, 1.1, 8), M(VA), 0, 1, -7); K.ring(0, -7, 1.6, 0, 1.5);
        const vesi = K.mesh(new T.ConeGeometry(.5, .5, 10, 1, true), new T.MeshBasicMaterial({ color: 0xcfeaf4, transparent: true, opacity: .6, side: T.DoubleSide }), 0, 1.75, -7); K.lahti(vesi); K.tick((dt, t) => { vesi.scale.y = 1 + Math.sin(t * 3) * .15; });
        tegu('soov', 0, -4.9, 'Viska münt (1 €)', () => { const g = G(); if (!g.maksa?.(1)) return g.say(g.P, 'soov jääb võlgu', 2.2); g.fx?.('splash'); g.say(g.P, K.pick(['soovin et Opel läheks käima', 'soovin külma õlut', 'soovin mitte midagi. täitus']), 2.6); if (!o.soov) { o.soov = 1; g.add(30, 'soovisid purskkaevu juures'); } });
        { const x = 9.6, z = -4; kast(SI, x, 0, z, 1.4, 2.3, 1.6, true); kast(TU, x - .71, .2, z, .03, 1.8, 1.1); silt('FOTO 4 TK', 1.4, .4, x - .73, 2.1, z, -H2, '#f0c030', '#2a1a10');
          tegu('foto', 8.2, z, 'Tee pilti (2 €)', () => { const g = G(); if (!g.maksa?.(2)) return g.say(g.P, 'peegel on tasuta', 2.2); g.cheer?.(g.P); g.say(g.P, ['silmad kinni', 'nina läks üle ääre', 'neli pilti, ükski pole mina'][(o.foto = (o.foto || 0) + 1) % 3], 2.6); if (o.foto == 1) g.add(30, 'tegid passipildi'); }); }
        { const x = -9.8, z = -3.6; kast(PN, x, 0, z, 1.1, 1, 1.1, true); kast(KL, x, 1, z, 1.05, .04, 1.05); for (const [u, v] of [[-.5, -.5], [.5, -.5], [-.5, .5], [.5, .5]]) kast(TU, x + u, 1, z + v, .05, 1, .05); kast(PN, x, 2, z, 1.15, .3, 1.15); for (let i = 0; i < 12; i++) K.mesh(new T.SphereGeometry(.14, 6, 4), M([KO, SI, 0x3a9a4a, 0xd060a0][i % 4]), x - .33 + (i % 4) * .22, 1.14, z - .25 + (i >> 2) * .25);
          tegu('karu', -8.4, z, 'Püüa mängukaru (1 €)', () => { const g = G(); if (!g.maksa?.(1)) return g.say(g.P, 'karu naerab', 2.2); const n = o.puu = (o.puu || 0) + 1; g.say(g.P, n % 5 ? K.pick(['käpp libises', 'peaaegu', 'masin petab']) : 'SAIN KÄTTE', 2.4); if (n == 5) g.add(80, 'püüdsid mängukaru'); }); }
        for (const x of [-6.5, 6.5]) K.asi('pink', x, -10.2, 0);
        K.inimene({ x: 3.4, z: -9.6, a: -.5, nimi: 'valvur Meelis', pose: 'seisab', jutt: ['ära jookse galeriis', 'purskkaevus ei ujuta', 'su sõber küsis apteegist õlut', 'kaks korrust, teine on laos'], look: { top: 0x2a2a30, hair: 0x6a5a4a, age: 41, belly: .4 } });
        for (const x of [-6, 6]) K.valgus(x, 3.7, -7, 0xfff4e0, 7, 12);
      } },
      toidupood: { h: 3.8, valgus: { taevas: 0xffffff, maa: 0x9a948a }, tee(K) {
        const G = () => K.G, o = K.o, { M, kast, silt } = abi(K), tegu = (id, x, z, label, fn, r = 1.3) => K.tegu({ id, x, z, r, label, fn });
        tuba(K, -9, -28, 9, -14.2, 3.8, 0xd8d4cc, 0xc8c4bc);
        kast(TU, 0, 0, -14.23, 2.6, 2.6, .05); kast(KL, 0, .1, -14.27, 2.3, 2.4, .03); K.uks(0, -14.25, PI, { to: 'galerii', label: 'Mine galeriisse', w: 2 });
        for (const z of [-19, -22.5]) for (const x of [-4, 1.2]) K.asi('riiul_pood', x, z, 0, { w: 3 });
        for (const x of [-7.6, -5.6, -3.6]) K.asi('kylmkapp', x, -27.55, 0, { n: 2 });
        silt('ÕLU', 2.4, .5, -5.6, 2.8, -27.96, 0, '#f0c030', '#3a2010'); silt('LEIB', 2, .5, 4.6, 2.8, -27.96, 0, '#8a5a30');
        K.asi('leivariiul', 4.6, -27.5, 0); K.asi('puuviljalett', 6.8, -24, -H2); K.asi('lihalett', 7.9, -20.4, -H2, { w: 2.4 });
        K.asi('kassalint', 5, -16.8, H2); K.asi('korv', 7.6, -15.4, 0);
        const m = K.inimene({ x: 5, z: -17.9, a: 0, nimi: 'kassapidaja Sirje', pose: 'seisab', jutt: ['kilekotti on vaja v', 'kliendikaart on v', 'õlu enne kümmet ei lähe. nali', 'saba on üks inimene. sina'], look: { female: 1, age: 52, hair: 0x8a3a2a, top: 0x2a8a3a } });
        tegu('olu', -5.6, -26.2, 'Võta õlu (2 €)', () => { const g = G(); if (!g.maksa?.(2)) return g.say(m, 'raha pole, õlu jääb', 2.4); g.take?.('beer'); g.say(m, 'külm. ära siin joo', 2.4); if (!o.olu) { o.olu = 1; g.add(20, 'ostsid Kagukeskusest õlle'); } });
        tegu('sai', 4.6, -26.2, 'Nuusuta saia', () => { const g = G(); g.say(g.P, K.pick(['soe veel', 'leib lõhnab nagu lapsepõlv', 'ma ostan kaks. ei osta']), 2.4); });
        tegu('sink', 6.4, -20.4, 'Küsi maitsta', () => { const g = G(); g.fx?.('gulp'); g.say(g.P, ['hea vorst', 'veel üks tükk. teaduseks', 'nüüd vaadatakse kurjalt'][(o.maits = (o.maits || 0) + 1) % 3], 2.4); if (o.maits == 1) g.add(20, 'maitsesid vorsti'); });
        tegu('kassa', 3.2, -16, 'Mine kassasse', () => { const g = G(); g.say(m, K.pick(['kokku null. ilus ost', 'järgmine. oled ainus', 'tšekk on pikem kui sina']), 2.6); });
        K.inimene({ x: -1.6, z: -20.8, a: 1.4, nimi: 'ostja Malle', pose: 'seisab', jutt: ['hapukoor on otsas', 'ma tulin ainult leiba', 'viis kotti juba'], look: { female: 1, age: 66, hair: 0xc8c4bc, top: 0x5a4a6a } });
        for (const x of [-4.5, 4.5]) K.valgus(x, 3.3, -21, 0xfff8f0, 7, 12);
      } }
    },
    tapp: []
  });
}
