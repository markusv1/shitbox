// Põlva bussijaam: the new low station with the folded zigzag canopy, eight platforms, a waiting bus, a glass waiting room and a shop. Frame: the middle of the house, +x east, the platforms at -x.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const VA = 0xe9e8e2, TU = 0x2c3036, KL = 0x34505e, PU = 0x9a6a3c, HE = 0xb9b4a4, KU = 0x8c887a, PN = 0xc0322c, KO = 0xe0a828, SI = 0x1f7a5a;
  const KUJU = [[-18.6, 24.5], [-18.6, -24.7], [23.3, -24.5], [23.5, -8.4], [21, -8.5], [20.9, 19.1], [11.9, 18.9], [11.7, 24.5]];
  const abi = K => {
    const M = c => K.mat(c), kast = (c, x, y, z, w, h, d, solid = false) => K.box(x - w / 2, y, z - d / 2, x + w / 2, y + h, z + d / 2, M(c), solid);
    const silt = (s, w, h, x, y, z, ry = 0, bg = '#2c3036', fg = '#ffffff') => { const m = K.silt(s, w, h, { bg, fg }); m.position.set(x, y, z); m.rotation.y = ry; return m; };
    const G = () => K.G, o = K.o, punkt = (k, p, t) => { if (!o[k]) { o[k] = 1; G().add(p, t); } };
    const tegu = (id, x, z, label, fn, y = 0, r = 1.3) => K.tegu({ id, x, z, y, r, label, fn });
    return { M, kast, silt, G, o, punkt, tegu };
  };
  Koht({
    id: 'polva_bussijaam', nimi: 'Põlva bussijaam', x: 137643.3, z: 149401, a: .147, r: 42, kaugus: 400, etak: [8531245], takso: [137590.2, 149356.3, 1.72],
    valis(K) {
      const { M, kast, silt, G, o, punkt, tegu } = abi(K), W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      KUJU.forEach(([x0, z0], i) => {
        const [x1, z1] = KUJU[(i + 1) % KUJU.length], dx = x1 - x0, dz = z1 - z0, L = Math.hypot(dx, dz), a = Math.atan2(-dz, dx), nx = dz / L, nz = -dx / L;
        const q = (u, out, c, hw, hd, y0, y1, s = false) => K.kastR(x0 + dx * u / L + nx * out, z0 + dz * u / L + nz * out, a, hw, hd, y0, y1, M(c), s);
        q(L / 2, -.2, VA, L / 2, .2, -1, 5.6, true); q(L / 2, .02, TU, L / 2, .03, -1, .25);
        if (i == 0) for (let u = 4; u < L - 3; u += 2) { q(u, .03, KL, .93, .02, .25, 3.4); q(u - 1, .06, TU, .06, .03, .25, 3.4); q(u, .06, TU, .93, .02, 2.55, 2.65); }
        else if (L > 8) for (let u = 3; u < L - 2; u += 5) q(u, .03, KL, 1.4, .02, 1.1, 2.8);
      });
      const s = new T.ShapeGeometry(new T.Shape(KUJU.map(([x, z]) => new T.Vector2(x, -z)))); s.rotateX(-H2); K.mesh(s, M(0x55565a), 0, 5.65, 0);
      const A = [], B = [], kolm = (l, a, b, c) => l.push(...a, ...b, ...c);
      const volt = (x0, z0, x1, z1) => { const dx = x1 - x0, dz = z1 - z0, L = Math.hypot(dx, dz), nx = dz / L, nz = -dx / L, n = Math.round(L / 1.9), P = (t, y, o) => [x0 + dx * t / n + nx * o, y, z0 + dz * t / n + nz * o];
        for (let i = 0; i < n; i++) { const b0 = P(i, 4.3, 0), b1 = P(i + 1, 4.3, 0), bm = P(i + .5, 4.3, .5), t0 = P(i, 6.3, .5), t1 = P(i + 1, 6.3, .5), tm = P(i + .5, 6.3, 0);
          kolm(A, b0, bm, t0); kolm(A, bm, b1, t1); kolm(B, bm, tm, t0); kolm(B, bm, t1, tm); kolm(A, t0, tm, P(i + .5, 6.3, -.1)); } };
      volt(-23.2, 26, -23.2, -27); volt(-23.2, -27, -8, -27); volt(-18.6, 26, -23.2, 26);
      for (const [l, c] of [[A, HE], [B, KU]]) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(l, 3)); g.computeVertexNormals(); K.mesh(g, K.mat(c, { side: T.DoubleSide })); }
      kast(VA, -20.9, 4.25, -.5, 4.6, .15, 53); kast(VA, -13.3, 4.25, -25.9, 10.6, .15, 2.2);
      const lamp = K.mat(0xfff6d8, { emissive: 0xb0a878 });
      for (let z = -24; z <= 24; z += 4) K.box(-21.2, 4.2, z - .2, -20.8, 4.26, z + .2, lamp, false);
      for (let i = 0; i < 8; i++) { const z = -23 + i * 6.6, y = maa(-22.6, z); K.mesh(K.cyl(.11, .11, 4.3 - y, 8), M(TU), -22.6, (4.3 + y) / 2, z); K.ring(-22.6, z, .15, y, 4); silt(String(i + 1), .6, .6, -22.75, 3.75, z, -H2); kast(VA, -24.6, maa(-24.6, z + 3.3) + .02, z + 3.3, 4, .02, .18); }
      silt('PÕLVA BUSSIJAAM', 9, .9, -18.66, 3.85, 6, -H2, '#e9e8e2', '#2c3036');
      silt('POOD', 4, .9, -18.66, 3.85, -13, -H2, '#c0322c'); silt('APTEEK', 2.6, .6, -18.66, 3.75, -21, -H2, '#1f7a5a');
      silt('PÕLVA BUSSIJAAM', 8, .8, 2, 4.2, -24.56, PI, '#e9e8e2', '#2c3036');
      for (const [z, to, lb] of [[9, 'ootesaal', 'Astu ootesaali'], [-13, 'pood', 'Astu poodi']]) { kast(TU, -18.66, 0, z, .1, 2.5, 1.9); for (const q of [-.45, .45]) kast(0x6a92a4, -18.72, .2, z + q, .03, 2.15, .8); K.pind(-19.8, z - 1.2, -18.6, z + 1.2, .03); K.uks(-18.75, z, -H2, { to, label: lb, w: 1.6 }); }
      { const x = -19.05, z = -3; kast(VA, x, maa(x, z), z, .6, 2.1, 3.4, true); for (let r = 0; r < 4; r++) for (let k = 0; k < 6; k++) kast((r + k) % 5 ? 0xc8ccd0 : PN, x - .31, .25 + r * .45, z - 1.35 + k * .54, .02, .38, .48);
        tegu('pakk', -20.1, -3, 'Ava pakiautomaat', () => { const g = G(), n = o.pakk = (o.pakk || 0) + 1; g.say(g.P, ['kood oli kuskil. teise püksi sees', 'kapp 7 on tühi. nagu rahakott', 'keegi teine sai mu sokid', 'PAKK! see on Bogele'][(n - 1) % 4], 2.6); if (n == 4) g.add(60, 'leidsid võõra paki'); }, maa(-20.1, -3)); }
      for (const z of [1.5, 13.5, 17]) { const x = -19.2, y = maa(x, z); kast(PU, x, y + .42, z, .5, .08, 2); kast(PU, x + .26, y + .55, z, .07, .4, 2); for (const s of [-.8, .8]) kast(TU, x, y - .2, z + s, .4, .62, .1); K.takista(x - .25, y - .3, z - 1, x + .3, y + .45, z + 1); K.iste(x, z - .5, -H2, { h: .48, y }); K.iste(x, z + .5, -H2, { h: .48, y }); }
      { const x = -26.6, z = 4, y = maa(x, z); kast(VA, x, y + .55, z, 2.5, 2.55, 11); kast(SI, x, y + .75, z, 2.54, .6, 11.04); kast(KO, x, y + 1.35, z, 2.54, .12, 11.04); kast(0x22303a, x, y + 1.75, z, 2.56, .95, 10.4); kast(0x22303a, x, y + 1.2, z + 5.52, 2.2, 1.6, .03); for (let i = -3; i <= 3; i++) kast(VA, x, y + 1.75, z + i * 1.45, 2.58, .95, .1); kast(TU, x + 1.27, y + .6, z + 3.9, .04, 2.1, 1);
        for (const u of [-3.6, 3.6]) for (const s of [-1.15, 1.15]) { const m = K.mesh(new T.CylinderGeometry(.55, .55, .32, 12), M(0x1c1c20), x + s, y + .55, z + u); m.rotation.z = H2; }
        silt('TARTU', 1.8, .36, x, y + 2.92, z + 5.52, 0, '#22262e', '#ffb830'); silt('TARTU läbi Vastse-Kuuste', 4, .4, x + 1.3, y + 2.92, z, H2, '#22262e', '#ffb830'); K.takista(x - 1.25, y - .3, z - 5.5, x + 1.25, y + 3.1, z + 5.5);
        const j = K.inimene({ x: -23.9, z: 8.6, y: maa(-23.9, 8.6), a: H2, nimi: 'bussijuht Arvo', pose: 'seisab', jutt: ['perroon viis. mitte kuus', 'uus jaam, vana buss', 'siksakk katuses on kallim kui mu palk', 'ma ootan. graafik ootab ka'], look: { top: 0x1f5a7a, hair: 0x8a7a6a, age: 49 } });
        tegu('buss', -23.6, 7.4, 'Küsi Tartu piletit', () => { const g = G(), n = o.buss = (o.buss || 0) + 1; g.say(g.P, 'üks Tartusse. tudengihind v', 1.8); g.hiljem?.(1.9, () => g.say(j, ['sa näed välja nagu kolmas kursus. ei', 'näita tudengipiletit. see on õllekaart', 'mine oma Opeliga', 'okei. istu maha ja ära laula'][(n - 1) % 4], 2.6)); if (n == 4) g.add(70, 'rääkisid bussijuhi pehmeks'); }, maa(-23.6, 7.4)); }
      tegu('plaan', -20.4, 6.2, 'Loe väljumisi', () => { const g = G(); g.say(g.P, K.pick(['Tartu 14:05. kell on vist 14:07', 'Räpina buss läheb kohe', 'Tallinn: istu kolm tundi']), 2.4); punkt('plaan', 30, 'uurisid tablood'); });
      kast(TU, -19.6, 0, 6.2, .1, 2.2, .1, true); silt('VÄLJUMISED\nTartu     14:05\nRäpina    14:20\nTallinn   15:00', 1.6, 1.1, -19.67, 1.75, 6.2, -H2, '#111418', '#ffb830');
    },
    sees: {
      ootesaal: { valis: true, valgus: { taevas: 0xf4f6ff, maa: 0x8a8478, jou: 1 }, tee(K) {
        const { M, kast, silt, G, o, punkt, tegu } = abi(K);
        K.pind(-18.4, 3, -7, 18, 0); kast(0x9a968c, -12.7, -.2, 10.5, 11.6, .2, 15.2); kast(VA, -12.7, 3.6, 10.5, 11.6, .12, 15.2);
        K.sein(-18.45, 3, -18.45, 18, { h: 3.6, m: M(VA), aken: [[1.9, 2.6, .3, 3], [10, 2.6, .3, 3], [13.1, 2.6, .3, 3]], uks: [[6, 2, 2.5]] });
        K.sein(-18.4, 3, -7, 3, { h: 3.6, m: M(VA) }); K.sein(-7, 3, -7, 18, { h: 3.6, m: M(0xd8d2c0) }); K.sein(-7, 18, -18.4, 18, { h: 3.6, m: M(VA) });
        K.takista(-18.55, 0, 7.9, -18.4, 3, 10.1); kast(TU, -18.43, 0, 9, .04, 2.5, 2); K.uks(-18.4, 9, H2, { to: null, label: 'Mine perroonile' });
        for (const z of [6, 10.5, 15]) K.box(-13.5, 3.55, z - .3, -11.5, 3.6, z + .3, K.mat(0xffffff, { emissive: 0xc8c8c0 }), false);
        for (const z of [11.6, 14.2]) { kast(PU, -12.8, .42, z, 4.6, .08, .5); kast(PU, -12.8, .55, z + .27, 4.6, .45, .07); for (let i = 0; i < 4; i++) kast(TU, -14.9 + i * 1.4, 0, z, .1, .42, .45); K.takista(-15.1, 0, z - .25, -10.5, .45, z + .32); for (let i = 0; i < 3; i++) K.iste(-14.3 + i * 1.5, z - .02, PI, { h: .48 }); }
        silt('VÄLJUMISED\nTartu     varsti\nRäpina    kohe\nTallinn   millalgi', 3.4, 1.7, -12.5, 2.4, 17.93, PI, '#111418', '#ffb830');
        const taat = K.inimene({ x: -11.3, z: 14.16, a: PI, nimi: 'ootaja Aino', pose: 'istub', jutt: ['ootan Tartu bussi alates hommikust', 'soojem kui kodus', 'vana jaam oli ka hea. haises tuttavalt', 'istu. tool ei hammusta'], look: { top: 0x8a3a5a, hair: 0xd8d8d8, age: 74, female: 1 } });
        tegu('uni', -15, 13, 'Tukasta natuke', () => { const g = G(); g.say(g.P, 'krr... MIS BUSS', 2.4); g.hiljem?.(2.5, () => g.say(taat, 'see läks. ja sa ajasid ila', 2.4)); punkt('uni', 40, 'magasid Põlva bussijaamas'); });
        kast(TU, -8, 0, 7, .6, 1.3, .5, true); silt('INFO\nvajuta siia', .55, .5, -8.32, 1.05, 7, -H2, '#1f5a7a');
        tegu('info', -9, 7, 'Vajuta infoekraani', () => { const g = G(), n = o.info = (o.info || 0) + 1; g.say(g.P, ['ekraan küsib mu meeleolu', 'kas soovite jalutada v', 'viga 404: buss puudub', 'näpujäljed. kõik on proovinud'][(n - 1) % 4], 2.4); punkt('info', 20, 'torkisid infokioskit'); });
        K.asi('kohvimasin', -7.6, 9.4, -H2, { y: .9 }); kast(TU, -7.55, 0, 9.4, .8, .9, 1.1, true);
        tegu('kohv', -8.7, 9.4, 'Võta kohvi (1 €)', () => { const g = G(); if (!g.maksa?.(1)) return g.say(g.P, 'masin tahab raha, mitte nööpi', 2.2); g.fx?.('gulp'); if (g.S) g.S.drunk = Math.max(0, (g.S.drunk || 0) - 6); g.say(g.P, K.pick(['kuum. keel läks ära', 'maitseb nagu reisimine', 'silmad lahti']), 2.4); punkt('kohv', 30, 'jõid bussijaama kohvi'); });
        kast(0x4a6a8a, -7.5, 0, 12, .7, 1.9, 1.1, true); for (let r = 0; r < 3; r++) for (let k = 0; k < 4; k++) kast([0xd8485a, 0xe8c030, 0x5ab06a, 0xf0f0e8][(r + k) % 4], -7.87, .7 + r * .34, 11.67 + k * .22, .02, .2, .15);
        tegu('automaat', -8.7, 12, 'Raputa snäkiautomaati', () => { const g = G(), n = o.raputus = (o.raputus || 0) + 1; if (n == 3) { g.fx?.('gulp'); g.add(50, 'raputasid automaadist kohukese'); return g.say(g.P, 'KOHUKE. tasuta', 2.4); } g.say(g.P, ['jäi serva peale', 'peaaegu', 'automaat vaatab mind'][n % 3], 2.4); });
        K.asi('prygikast', -17.8, 17, 0); tegu('urn', -17, 16.4, 'Vaata prügikasti', () => { const g = G(); g.say(g.P, K.pick(['tühi pudel. pant!', 'viis piletit ja üks banaanikoor', 'ei midagi. uus jaam, uus prügi']), 2.4); punkt('urn', 20, 'uurisid jaama prügi'); });
        K.valgus(-12.7, 3.2, 7, 0xfff4e0, 7, 11); K.valgus(-12.7, 3.2, 14, 0xfff4e0, 7, 11);
      } },
      pood: { valis: true, valgus: { taevas: 0xffffff, maa: 0x8a8478, jou: 1 }, tee(K) {
        const { M, kast, silt, G, o, punkt, tegu } = abi(K);
        K.pind(-18.4, -20, -7, -6, 0); kast(0xcfc8b8, -12.7, -.2, -13, 11.6, .2, 14.2); kast(VA, -12.7, 3.6, -13, 11.6, .12, 14.2);
        K.sein(-18.45, -20, -18.45, -6, { h: 3.6, m: M(VA), aken: [[2.5, 2.4, .9, 2.8], [11.5, 2.4, .9, 2.8]], uks: [[7, 2, 2.5]] });
        K.sein(-18.4, -20, -7, -20, { h: 3.6, m: M(PN) }); K.sein(-7, -20, -7, -6, { h: 3.6, m: M(VA) }); K.sein(-7, -6, -18.4, -6, { h: 3.6, m: M(PN) });
        K.takista(-18.55, 0, -14.1, -18.4, 3, -11.9); kast(TU, -18.43, 0, -13, .04, 2.5, 2); K.uks(-18.4, -13, H2, { to: null, label: 'Mine õue' });
        for (const z of [-17, -13, -9]) K.box(-13.5, 3.55, z - .2, -10.5, 3.6, z + .2, K.mat(0xffffff, { emissive: 0xc8c8c0 }), false);
        for (const z of [-16.5, -10]) for (const x of [-13.4, -11]) K.asi('riiul_pood', x, z, 0);
        K.asi('kylmkapp', -7.5, -17, -H2); K.asi('kylmkapp', -7.5, -16, -H2); K.asi('puuviljalett', -16.4, -18.8, 0);
        K.asi('kassa', -15.4, -8.2, PI, { y: .9 }); kast(TU, -15.4, 0, -8.2, 2, .9, .7, true); silt('KASSA', 1.2, .35, -15.4, 2.3, -6.08, PI, '#c0322c');
        const myyja = K.inimene({ x: -15.4, z: -7, a: PI, nimi: 'müüja Kaire', pose: 'seisab', jutt: ['kliendikaart on v', 'kott maksab. mure on tasuta', 'bussi näeb aknast, ära torma', 'kell kümme enam ei müü. kell on vist vähem'], look: { top: 0xc0322c, hair: 0x5a3a1a, age: 31, female: 1 } });
        const ost = (k, x, z, label, hind, utle, p, tegi) => tegu(k, x, z, label, () => { const g = G(); if (!g.maksa?.(hind)) return g.say(myyja, 'raha on otsas. näen küll', 2.2); g.fx?.('gulp'); if (k == 'olu' && g.S) g.S.drunk = Math.min(100, (g.S.drunk || 0) + 12); g.say(g.P, utle, 2.4); punkt(k, p, tegi); });
        ost('olu', -8.7, -16.5, 'Joo külm õlu (2 €)', 2, 'kassas maksin. ausalt', 40, 'jõid bussijaama poes õlut');
        ost('saiake', -13.4, -17.6, 'Osta moosisai (1 €)', 1, 'moosi on. kuskil', 30, 'sõid jaama moosisaia');
        ost('banaan', -16.4, -17.4, 'Osta banaan (1 €)', 1, 'kaaliumi. pohmelli vastu', 30, 'sõid terve banaani');
        tegu('kaal', -11, -8.6, 'Kaalu ennast puuviljakaalul', () => { const g = G(); g.say(g.P, K.pick(['kaks kilo banaane', 'kaal näitas AI-AI', 'olen nagu kapsas, ainult suurem']), 2.4); punkt('kaal', 30, 'kaalusid ennast poes'); });
        K.valgus(-12.7, 3.2, -16, 0xffffff, 6, 10); K.valgus(-12.7, 3.2, -9, 0xffffff, 6, 10);
      } }
    }, tapp: []
  });
}
