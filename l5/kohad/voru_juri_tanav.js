// Jüri tänav in Võru: a yellow wooden shop house of about 1900 with big shop windows, awnings and a general store inside, on the pavement an ice cream cart, a bench and lamps. Frame: the middle of the street front, +z to the street.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const KO = 0xd8b45a, VA = 0xf0ead8, TU = 0x54361f, PU = 0x9a6a3c, KL = 0x3f5866, RK = 0x8a4436, SK = 0x77736c, PN = 0x9a3b32, RO = 0x3f6a4a;
  const abi = K => {
    const M = c => K.mat(c), kast = (c, x, y, z, w, h, d, solid = false) => K.box(x - w / 2, y, z - d / 2, x + w / 2, y + h, z + d / 2, M(c), solid);
    const pane = (geo, c, x, y, z, rx = 0, ry = 0, rz = 0) => { const m = K.mesh(geo, M(c), x, y, z); m.rotation.set(rx, ry, rz, 'YXZ'); return m; };
    const silt = (s, w, h, x, y, z, ry = 0, bg = '#f0e6cc', fg = '#3a2010') => { const m = K.silt(s, w, h, { bg, fg }); m.position.set(x, y, z); m.rotation.y = ry; return m; };
    return { M, kast, pane, silt };
  };
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8);

  Koht({
    id: 'voru_juri_tanav', nimi: 'Jüri tänav Võrus', x: 136270.3, z: 172627.5, a: -40 * PI / 180, r: 30, kaugus: 350, etak: [518613], takso: [136265.2, 172633.6, -0.7],
    valis(K) {
      const G = () => K.G, o = K.o, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, { M, kast, pane, silt } = abi(K);
      K.box(-11.7, -1.5, -11.3, 11.7, 6.4, 0, M(KO));
      for (let y = .9; y < 6.2; y += .32) kast(0xc4a04c, 0, y, -5.65, 23.44, .025, 11.34);
      kast(SK, 0, -1.5, -5.65, 23.52, 2.05, 11.42); kast(VA, 0, 3.15, -5.65, 23.6, .22, 11.5); kast(VA, 0, 6.3, -5.65, 24, .2, 11.9);
      for (const x of [-11.7, -4, 4, 11.7]) for (const z of [-11.3, 0]) kast(VA, x, .5, z, .3, 5.9, .12);
      const kalle = Math.atan2(3.1, 6), kylg = Math.hypot(3.1, 6) + .1;
      for (const s of [-1, 1]) pane(new T.BoxGeometry(24.2, .14, kylg), RK, 0, 8.02, -5.65 + s * 2.98, s * kalle);
      kast(TU, 0, 9.55, -5.65, 24.3, .14, .3);
      for (const s of [-1, 1]) { const g = new T.ShapeGeometry(new T.Shape([new T.Vector2(-5.65, 0), new T.Vector2(5.65, 0), new T.Vector2(0, 3)])); pane(g, KO, s * 11.69, 6.5, -5.65, 0, s * H2); kast(VA, s * 11.73, 7, -5.65, .06, 1, .9); kast(KL, s * 11.77, 7.08, -5.65, .04, .84, .74); }
      { pane(new T.CylinderGeometry(1.9, 1.9, .3, 20, 1, false, H2, PI), KO, 0, 6.7, -.1, -H2); kast(KO, 0, 6.45, -.1, 3.8, .28, .3); pane(new T.TorusGeometry(1.9, .09, 6, 20, PI), VA, 0, 6.7, .06); pane(new T.CircleGeometry(.62, 16), VA, 0, 7.35, .07); pane(new T.CircleGeometry(.48, 16), KL, 0, 7.35, .08); }
      const aken = (x, y, z, ry, w, h) => { const c = Math.cos(ry), s = Math.sin(ry), q = (col, u, v, d, ww, hh) => pane(new T.BoxGeometry(ww, hh, .04), col, x + u * c + d * s, y + v, z - u * s + d * c, 0, ry); q(VA, 0, h / 2, 0, w + .22, h + .22); q(KL, 0, h / 2, .03, w, h); q(VA, 0, h / 2, .055, .06, h); q(VA, 0, h * .72, .055, w, .06); q(VA, 0, h + .2, .05, w + .4, .12); };
      for (let i = -5; i <= 5; i += 1.25) aken(i * 2.05, 3.95, .03, 0, 1, 1.6);
      for (let i = 0; i < 9; i++) aken(-10 + i * 2.5, 3.95, -11.33, PI, 1, 1.6), aken(-10 + i * 2.5, 1.1, -11.33, PI, 1, 1.5);
      for (const s of [-1, 1]) for (const z of [-8.4, -2.9]) aken(s * 11.73, 3.95, z, s * H2, 1, 1.6), aken(s * 11.73, 1.1, z, s * H2, 1, 1.5);
      for (const [x, v] of [[-7.9, PN], [-3.4, RO], [3.4, RO], [7.9, PN]]) {
        kast(VA, x, .55, .02, 3.3, 2.3, .06); kast(KL, x, .7, .04, 3.05, 2, .06); kast(VA, x, .7, .08, .07, 2, .03); kast(PU, x, .55, .14, 3.3, .12, .22);
        for (let k = 0; k < 6; k++) kast([0xb03a3a, 0xc08a2a, 0x3a5a8a, 0xd8d0c0][(k + (x > 0 ? 1 : 0)) % 4], x - 1.25 + k * .5, .75, .1, .3, .2 + k % 3 * .14, .05);
        for (let k = 0; k < 9; k++) pane(new T.BoxGeometry(.38, .05, .95), k % 2 ? VA : v, x - 1.52 + k * .38, 2.88, .45, .4);
      }
      kast(TU, 0, .05, .02, 1.7, 2.75, .06); kast(VA, 0, 2.8, .1, 2.1, .12, .3); for (const s of [-1, 1]) kast(KL, s * .37, 1.3, .07, .55, 1.2, .03); kast(0xd8b050, .15, 1.15, .08, .07, .07, .05); kast(SK, 0, -1, .45, 2.2, 1.08, .9);
      silt('KAUPLUS KÕIK JA VEEL', 6.4, .5, 0, 3.55, .08); silt('JÜRI TN 31', 1.3, .32, -11, 2.9, .08, 0, '#1c3a6a', '#ffffff');
      K.pind(-1.1, 0, 1.1, .9, .08); K.uks(0, .1, 0, { to: 'pood', label: 'Astu poodi', w: 1.4 });
      const tegu = (id, x, z, label, fn, r = 1.2) => K.tegu({ id, x, z, y: maa(x, z), r, label, fn });
      for (const x of [-13, -5.5, 5.5, 13]) { const y = maa(x, 2.7); K.mesh(K.cyl(.06, .09, 3.4, 8), M(0x2c3034), x, y + 1.6, 2.7); pane(new T.CylinderGeometry(.24, .14, .36, 6), 0xfff0c0, x, y + 3.45, 2.7); pane(new T.ConeGeometry(.3, .2, 6), 0x2c3034, x, y + 3.73, 2.7); K.ring(x, 2.7, .1, y, y + 3); }
      { const x = -8, z = 1, y = maa(x, z); kast(PU, x, y + .42, z, 1.8, .08, .45); kast(PU, x, y + .6, z - .24, 1.8, .4, .07); for (const s of [-.75, .75]) kast(TU, x + s, y - .2, z, .1, .62, .4); K.takista(x - .9, y - .3, z - .3, x + .9, y + .45, z + .2); K.iste(x - .45, z, 0, { h: .48, y }); K.iste(x + .45, z, 0, { h: .48, y }); }
      { const x = 7.6, z = 1.6, y = maa(x, z); kast(VA, x, y + .45, z, 1.5, .65, .8); kast(0x7ab8d0, x, y + .75, z, 1.52, .14, .82); for (const s of [-.55, .55]) { pane(new T.TorusGeometry(.3, .05, 5, 14), TU, x + s, y + .32, z + .43); kast(VA, x + s, y + 1.1, z - .3, .05, 1, .05); } pane(new T.ConeGeometry(1.15, .5, 8), 0xd8485a, x, y + 2.35, z); K.takista(x - .8, y - .3, z - .45, x + .8, y + 1.1, z + .45); silt('JÄÄTIS 1 €', 1.1, .28, x, y + .95, z + .43);
        const m = K.inimene({ x: x + 1.3, z: z - .2, y, a: -.3, nimi: 'jäätisemüüja Tiiu', pose: 'seisab', jutt: ['vanilli v vanilli. vali julgelt', 'talvel on tasuta külm kaasas', 'Jüri tänaval tuleb jalutada aeglaselt', 'kõik saavad siin kokku. tahad v ei'], look: { top: 0xd8485a, hair: 0xc8a060, age: 34, female: 1 } });
        tegu('jaatis', x, z + 1, 'Osta jäätis (1 €)', () => { const g = G(); if (!g.maksa?.(1)) return g.say(m, 'euro enne, siis külm', 2.2); g.fx?.('gulp'); const n = o.jaatis = (o.jaatis || 0) + 1; g.say(g.P, ['AJU KÜLMUS', 'maitseb nagu lapsepõlv', 'habemes on ka jäätist', 'kõht ütleb, et aitab'][(n - 1) % 4], 2.4); if (n == 1) g.add(50, 'sõid Jüri tänaval jäätist'); }); }
      { const x = 2.6, z = 1.5, y = maa(x, z); for (const s of [-1, 1]) pane(new T.BoxGeometry(.8, 1, .05), TU, x, y + .48, z + s * .18, -s * .35); silt('TÄNA KOOK\neilne', .66, .6, x, y + .55, z + .4, 0, '#22262e', '#ffffff').rotation.x = -.35; K.ring(x, z, .4, y, y + 1); tegu('kriit', x, z + .9, 'Paranda silti', () => { const g = G(); g.say(g.P, 'kirjutasin alla: ja üleeilne', 2.6); if (!o.kriit) { o.kriit = 1; g.add(30, 'parandasid poe silti'); } }); }
      tegu('vaateaken', -3.4, 1.4, 'Vaata vaateakent', () => { const g = G(); g.say(g.P, K.pick(['see kannuke maksab rohkem kui Opel', 'mannekeen vahib vastu', 'ma ei vaja seda. ma tahan seda', 'peegeldus on ilus mees']), 2.6); if (!o.aken) { o.aken = 1; g.add(30, 'vaatasid Jüri tänava vaateakent'); } });
      const v = K.inimene({ x: -2, z: 2.4, y: maa(-2, 2.4), a: .9, nimi: 'onu Valdur', pose: 'seisab', jutt: ['ma käin seda tänavat edasi-tagasi', 'kolmkümmend aastat. ikka pole lõppu näinud', 'puumaja krigiseb, aga seisab', 'Võrus on kõik kohad kümne minuti kaugusel. pood ka'], look: { top: 0x4a5a3a, hair: 0x9a9a9a, age: 68 } });
      tegu('jalutus', -2, 3.3, 'Küsi teed', () => { const g = G(); g.say(g.P, 'kuhu see tänav viib v', 1.8); g.hiljem?.(1.9, () => g.say(v, 'ühele poole järve, teisele poole koju', 2.8)); if (!o.tee) { o.tee = 1; g.add(30, 'küsisid võrukalt teed'); } });
    },
    sees: {
      pood: { h: 3.1, valgus: { taevas: 0xfff0d8, maa: 0x8a7660 }, tee(K) {
        const G = () => K.G, o = K.o, { M, kast, pane, silt } = abi(K), tegu = (id, x, z, label, fn, r = 1.2) => K.tegu({ id, x, z, r, label, fn }), SE = 0xd9ccb0;
        K.pind(-6, -7.6, 6, -.1, 0); for (let i = 0; i < 20; i++) kast(i % 2 ? 0x94714c : 0x8a6844, -5.7 + i * .6, -.1, -3.85, .6, .1, 7.5);
        K.box(-6.15, 0, -7.75, 6.15, 3.1, -7.6, M(SE)); K.box(-6.15, 0, -.1, 6.15, 3.1, .05, M(SE)); K.box(-6.15, 0, -7.6, -6, 3.1, -.1, M(SE)); K.box(6, 0, -7.6, 6.15, 3.1, -.1, M(SE)); kast(0xcfc2a4, 0, 3.1, -3.85, 12.3, .1, 7.9);
        for (const x of [-4, 4]) { kast(VA, x, .9, -.14, 2.6, 1.6, .04); kast(0xa8c8d8, x, 1, -.17, 2.4, 1.4, .03); }
        kast(TU, 0, 0, -.13, 1.3, 2.2, .06); K.uks(0, -.12, PI, { to: null });
        kast(PU, 1.6, 0, -5.4, 5, 1, .7, true); kast(VA, 1.6, 1, -5.4, 5.2, .08, .85); kast(0x5a5a60, 3.3, 1.08, -5.4, .5, .3, .4);
        for (let r = 0; r < 4; r++) { kast(TU, .4, .5 + r * .6, -7.4, 10, .06, .4); for (let i = 0; i < 26; i++) kast([0xb03a3a, 0xc08a2a, 0x3a5a8a, 0xd8d0c0, 0x4a6a3a, 0x8a3a6a][(i * 5 + r) % 6], -4.4 + i * .38, .56 + r * .6, -7.4, .24, .18 + (i + r * 2) % 4 * .08, .24); }
        K.takista(-4.7, 0, -7.6, 5.5, 2.6, -7.15);
        const m = K.inimene({ x: 1.2, z: -6.3, a: 0, nimi: 'poeproua Salme', pose: 'seisab', jutt: ['meil on kõike, mida keegi ei küsi', 'uus kaup tuli. kaheksakümnendatel', 'kassa sulgub, kui mul kõht tühi on', 'lõunaeestlane ei kiirusta. kassa ka mitte', 'puri peaga kaabut ei proovi'], look: { top: 0x5a3a6a, hair: 0xb8b0a8, glasses: 1, age: 63, female: 1 } });
        tegu('komm', .4, -4.3, 'Osta komme (1 €)', () => { const g = G(); if (!g.maksa?.(1)) return g.say(m, 'võlgu ei anna. olen proovinud', 2.4); g.fx?.('gulp'); g.say(g.P, K.pick(['iiris võttis plommi', 'lehmakomm nagu vanasti', 'hambad kleepusid kokku']), 2.4); if (!o.komm) { o.komm = 1; g.add(40, 'ostsid lahtisi komme'); } });
        tegu('kell', 2.8, -4.3, 'Löö kella', () => { const g = G(); heli(K, 'klirin'); const n = o.kell = (o.kell || 0) + 1; g.say(m, ['ma olen siinsamas', 'kuulen küll', 'veel üks kord ja saad kulbiga', 'KUULEN'][(n - 1) % 4], 2.2); });
        pane(new T.CylinderGeometry(.5, .45, 1, 12), 0x7a5430, -4.9, .5, -5.9); for (const y of [.2, .8]) pane(new T.CylinderGeometry(.53, .53, .06, 12), 0x3a3a3c, -4.9, y, -5.9); K.ring(-4.9, -5.9, .55, 0, 1.1); silt('KALI', .7, .25, -4.9, 1.3, -5.9, .5);
        tegu('kali', -4.4, -5, 'Joo kalja', () => { const g = G(); g.fx?.('gulp'); if (g.S) g.S.drunk = Math.max(0, (g.S.drunk || 0) - 8); g.say(g.P, K.pick(['kali. peaaegu õlu', 'krõõks', 'leiva vein']), 2.2); if (!o.kali) { o.kali = 1; g.add(30, 'jõid poes kalja'); } });
        kast(TU, -5.3, 0, -2.6, .08, 1.7, .08); pane(new T.CylinderGeometry(.3, .3, .03, 12), RO, -5.3, 1.72, -2.6); pane(new T.CylinderGeometry(.16, .19, .2, 12), RO, -5.3, 1.83, -2.6); K.ring(-5.3, -2.6, .3, 0, 1.8); kast(PU, -5.96, .4, -3.8, .05, 1.7, .9); kast(0xbcd4dc, -5.92, .48, -3.8, .03, 1.54, .76);
        tegu('kaabu', -4.6, -2.8, 'Proovi kaabut', () => { const g = G(); const n = o.kaabu = (o.kaabu || 0) + 1; g.say(g.P, ['näen välja nagu vallavanem', 'nagu Kerb, aga vaesem', 'see kaabu teeb mind targaks. korraks', 'peegel vaatas mujale'][(n - 1) % 4], 2.6); if (n == 1) g.add(50, 'proovisid kaabut'); });
        K.asi('laud_ymar', 4.4, -2.2); K.asi('tool', 4.4, -3.15, 0); K.iste(4.4, -3.1, 0, { h: .46 });
        tegu('male', 5.3, -2.2, 'Tee male käik', () => { const g = G(); const n = o.male = (o.male || 0) + 1; g.say(g.P, ['käisin hobusega. vist', 'vastane läks 1987 kohvile', 'sõin oma kuninga ära', 'matt. mulle endale'][(n - 1) % 4], 2.6); if (n == 4) g.add(60, 'kaotasid males tühja tooli vastu'); });
        K.valgus(-2.5, 2.8, -3.5, 0xffe2b0, 6, 9); K.valgus(3, 2.8, -3.5, 0xffe2b0, 6, 9);
      } }
    }, tapp: []
  });
}
