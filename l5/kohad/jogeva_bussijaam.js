// Jõgeva bus station: the small two storey glass waiting house on Estakaadi street with the bus platform, shelter and timetable before it. Frame: the middle of the house, +z its door (east), towards the street.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const HALL = 0x6c7478, VALGE = 0xeeeee8, KLAAS = 0x56798a, KOLL = 0xf2c12e, TUME = 0x2e3236, PUIT = 0xb8824a;
  const silt = (K, t, w, h, x, y, z, a, o) => { const q = K.silt(t, w, h, o); q.position.set(x, y, z); q.rotation.y = a; };
  Koht({
    id: 'jogeva_bussijaam', nimi: 'Jõgeva bussijaam', x: 96945.3, z: 73757.5, a: 1.955, r: 40, kaugus: 400, etak: [6788892], jata: false, takso: [96964, 73765, 0.38], tapp: [],
    valis(K) {
      const G = () => K.G, B = (a, b, c, d, e, f, m, s = false) => K.box(a, b, c, d, e, f, K.mat(m), s), maa = (x, z) => K.G?.W?.ground ? K.G.W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      B(-6.1, -1, -3.8, 6.1, 6.9, 3.7, HALL, true); B(-6.25, 6.9, -3.95, 6.25, 7.4, 3.85, TUME); B(-6.2, 3.3, -3.9, 6.2, 3.8, 3.8, VALGE);
      for (const [y0, y1] of [[.25, 3.1], [4.1, 6.5]]) { B(-5.8, y0, 3.7, 5.8, y1, 3.76, KLAAS); for (let x = -5.8; x <= 5.85; x += 1.45) B(x - .05, y0, 3.74, x + .05, y1, 3.82, VALGE); B(-5.8, (y0 + y1) / 2 + .5, 3.74, 5.8, (y0 + y1) / 2 + .58, 3.82, VALGE); B(6.1, y0, -3, 6.16, y1, 3, KLAAS); for (let z = -3; z <= 3.05; z += 1.2) B(6.14, y0, z - .05, 6.22, y1, z + .05, VALGE); }
      for (let x = -4.6; x < 5; x += 2.3) B(x, 4.4, -3.86, x + 1.2, 6, -3.8, KLAAS);
      B(-1.1, 0, 3.76, 1.1, 2.75, 3.86, TUME); for (const s of [-1, 1]) B(s * .06, .05, 3.8, s * .98, 2.6, 3.9, 0x9fc4d4);
      B(-2.4, 2.95, 3.7, 2.4, 3.12, 5.4, KOLL); silt(K, 'JÕGEVA BUSSIJAAM', 9.6, .7, 0, 3.55, 3.86, 0, { bg: '#2e3236', fg: '#ffd23a' }); silt(K, 'OOTERUUM', 2.2, .34, 0, 3.02, 5.42, 0, { bg: '#f2c12e', fg: '#202020' });
      K.uks(0, 3.95, 0, { to: 'ootesaal', label: 'Mine ooteruumi', w: 2 });
      { const y = maa(0, 9); B(-12, y - .5, 7.9, 12, y + .14, 9.4, 0x9a978f); K.pind(-12, 7.9, 12, 9.4, y + .14); B(-12, y + .14, 9.2, 12, y + .152, 9.4, KOLL); }
      { const y = maa(-9, 7); for (const x of [-11.4, -9, -6.6]) B(x - .05, y - .3, 6, x + .05, y + 2.5, 6.1, 0x9aa0a6, true); B(-11.6, y + 2.5, 5.9, -6.4, y + 2.66, 8, TUME); K.mesh(new T.BoxGeometry(4.8, 1.7, .05), K.mat(0x9fc4d8, { transparent: true, opacity: .35 }), -9, y + 1.35, 6.05);
        B(-10.8, y + .4, 6.25, -7.2, y + .48, 6.75, PUIT); for (const x of [-10.6, -7.5]) B(x, y - .2, 6.3, x + .1, y + .4, 6.7, TUME); K.takista(-10.8, y, 6.25, -7.2, y + .46, 6.75); K.iste(-9.8, 6.5, 0, { h: .48, y }); K.iste(-8, 6.5, 0, { h: .48, y });
        const mamm = K.inimene({ x: -8, z: 6.5, y, a: 0, pose: 'istub', nimi: 'mamma Hilja', look: { age: 78, woman: true, hair: 0xd8d4cc, top: 0x7a3a4a, skin: 0xecc4a4 }, jutt: ['buss tuleb neljapäeval', 'mul on kotis kakskümmend muna', 'ää istu muna peale', 'ma ootan siin lastelapsi ja bussi'] });
        K.tegu({ id: 'muna', x: -8, z: 7.7, y, r: 1.2, label: 'Küsi keedumuna', fn() { const g = G(), s = K.o; if (s.muna) return g.say(mamm, 'üks mehe kohta', 2.2); s.muna = 1; g.fx('gulp'); g.say(mamm, 'võta, sool on oma', 2.4); g.add(20, 'said bussijaamas muna'); } }); }
      { const y = maa(8, 6); B(7.9, y - .3, 5.9, 8.1, y + 2.4, 6.1, TUME, true); B(7.2, y + 1.1, 6.08, 8.8, y + 2.4, 6.14, VALGE); silt(K, 'VÄLJUB\nTARTU  varsti\nTALLINN  hiljem\nPALAMUSE  v', 1.5, 1.2, 8, y + 1.75, 6.16, 0, { bg: '#f4f4ee', fg: '#17181a' });
        K.tegu({ id: 'plaan', x: 8, z: 7.3, y, r: 1.2, label: 'Uuri sõiduplaani', fn() { G().say(G().P, K.pick(['kell on rohkem kui plaanis', 'viimane buss läks esimesena', 'tärniga bussid ei sõida kunagi', 'pühapäeviti ei sõida mitte keegi']), 2.6); } });
        B(10.4, y - .2, 7.8, 10.5, y + 2.6, 7.9, 0x9aa0a6, true); silt(K, 'BUSS', .7, .7, 10.45, y + 2.6, 7.93, 0, { bg: '#1f5ea8', fg: '#ffffff' });
        K.tegu({ id: 'vehi', x: 10.4, z: 9, y: y + .14, r: 1.3, label: 'Lehvita bussile', fn() { const g = G(), s = K.o; s.lv = (s.lv || 0) + 1; g.fx(s.lv % 3 ? 'clank' : 'cheer'); g.say(g.P, ['ta ei näinud mind', 'see oli prügiauto', 'juht lehvitas vastu. ja sõitis mööda'][(s.lv - 1) % 3], 2.6); if (s.lv == 3) g.add(30, 'lehvitasid kolm bussi ära'); } }); }
    },
    sees: {
      ootesaal: {
        h: 3.2, tee(K) {
          const G = () => K.G, o = () => K.o, B = (a, b, c, d, e, f, m, s = false) => K.box(a, b, c, d, e, f, K.mat(m), s);
          K.pind(-5.9, -3.6, 5.9, 3.5, 0); B(-5.9, -.2, -3.6, 5.9, 0, 3.5, 0x9a968e); for (let x = -5; x < 5.9; x += 1) B(x, 0, -3.6, x + .02, .004, 3.5, 0x77736c); B(-5.9, 3.2, -3.6, 5.9, 3.3, 3.5, VALGE);
          B(-6.1, 0, -3.6, -5.9, 3.2, 3.5, 0xd8d4c8, true); B(5.9, 0, -3.6, 6.1, 3.2, 3.5, 0xd8d4c8, true); B(-5.9, 0, -3.8, 5.9, 3.2, -3.6, 0xd8d4c8, true); B(-5.9, 0, 3.5, 5.9, 3.2, 3.7, 0xd8d4c8, true);
          for (const x of [-4, 4]) { B(x - 1.5, .7, 3.47, x + 1.5, 2.6, 3.5, 0xa8c8d8); for (const e of [-.5, .5]) B(x + e - .03, .7, 3.45, x + e + .03, 2.6, 3.47, VALGE); }
          K.uks(0, 3.45, PI, { to: null, label: 'Mine õue', w: 2 });
          for (const x of [-3, 3]) K.valgus(x, 2.9, 0, 0xfff0d8, 6, 10);
          for (const x of [-3.6, -.6]) { B(x - 1.2, .4, -.55, x + 1.2, .48, -.05, KOLL); B(x - 1.2, .48, -.62, x + 1.2, 1, -.55, KOLL); for (const e of [-1.1, 1.05]) B(x + e, 0, -.55, x + e + .06, .4, -.1, TUME); K.takista(x - 1.2, 0, -.62, x + 1.2, .9, -.05); K.iste(x - .6, -.3, 0, { h: .48 }); K.iste(x + .6, -.3, 0, { h: .48 }); }
          K.asi('automaat', 5.3, -2, -H2);
          K.asi('kohvimasin', 5.4, .4, -H2, { y: .9 }); B(5, 0, -.1, 5.9, .9, .9, PUIT, true);
          K.tegu({ id: 'kohv', x: 4.3, z: .4, r: 1.1, label: 'Osta masinakohv 1 €', fn() { const g = G(); if (!g.maksa(1)) return g.say(g.P, 'masin ei usalda', 2.2); g.fx('gulp'); g.say(g.P, K.pick(['tops oli kuum, kohv mitte', 'maitseb nagu ootamine', 'tuli supp. huvitav']), 2.4); } });
          K.tegu({ id: 'sokl', x: 4.3, z: -2, r: 1.1, label: 'Raputa automaati', fn() { const g = G(), s = o(); g.fx('clank'); if (!s.sn) { s.sn = 1; g.add(20, 'raputasid välja võõra šokolaadi'); return g.say(g.P, 'kukkus. tasuta', 2.2); } g.say(g.P, K.pick(['enam ei anna', 'ta hoiab kinni', 'mu käsi jäi luuki']), 2.2); } });
          B(-5.9, 0, -3.2, -4.6, 1.05, -1.4, 0x7a5432, true); B(-5.9, 1.05, -3.25, -4.52, 1.12, -1.35, 0x4a3018); silt(K, 'INFO', 1, .34, -4.5, 2.3, -2.3, H2, { bg: '#1f5ea8', fg: '#ffffff' });
          const info = K.inimene({ x: -5.3, z: -2.3, a: H2, pose: 'tootab', nimi: 'infotädi Malle', look: { age: 61, woman: true, hair: 0x9a5a3a, top: 0x2f6a6a, skin: 0xecc4a4 }, jutt: ['buss läks just', 'järgmine läheb ka just', 'WC on põõsas. nali, koridoris pole', 'ma ei ole Google'] });
          K.tegu({ id: 'kysi', x: -3.7, z: -2.3, r: 1.3, label: 'Küsi millal buss tuleb', fn() { G().say(info, K.pick(['millal tuleb, siis tuleb', 'kakskümmend minutit. eile ütlesin sama', 'kuhu sa üldse tahad v', 'juht sööb veel']), 2.6); } });
          B(2.4, 0, -3.6, 3.6, .9, -3, TUME, true); silt(K, 'MUUSIKANURK', 1.6, .3, 3, 2.1, -3.58, 0, { bg: '#2e3236', fg: '#ffd23a' }); K.mesh(new T.CylinderGeometry(.22, .22, .5, 10), K.mat(0xb04030), 3, 1.15, -3.3).rotation.z = H2;
          K.tegu({ id: 'lootsik', x: 3, z: -2.3, r: 1.1, label: 'Mängi lõõtsa', fn() { const g = G(), s = o(); g.fx('cheer'); g.say(info, K.pick(['PANE KINNI', 'oota, see oli peaaegu lugu', 'isegi buss pöörab ringi']), 2.6); if (!s.lo) { s.lo = 1; g.add(30, 'andsid bussijaamas kontserdi'); } } });
          B(.9, 0, 1.6, 1.5, .5, 2.1, 0x3a5a3a, true); K.tegu({ id: 'kott', x: 1.2, z: 1, r: 1, label: 'Piilu unustatud kotti', fn() { G().say(G().P, K.pick(['kurgid. terve kott kurke', 'seal on veel üks kott', 'see liigutas. jätan rahule']), 2.4); } });
          K.inimene({ x: -2.4, z: 2.3, a: 2.4, pose: 'seisab', nimi: 'Raivo', look: { age: 47, hair: 0x5a4a3a, beard: true, top: 0x46503a, skin: 0xd9a27c }, jutt: ['ma ootan juba hommikust', 'buss on müüt', 'jala saab ka, aga miks'] });
        }
      }
    }
  });
}
