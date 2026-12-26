// Võru bussijaam: the low flat roofed station of the sixties with a long window band, a platform canopy, a waiting bus and a waiting room with a ticket window inside. Frame: the middle of the street side door, +z to the street, the platforms at -z.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const SEIN = 0xd8d4c8, TUME = 0x3f444a, KL = 0x3d5a6c, VA = 0xf0eee6, PU = 0x9a6a3c, SI = 0x2a5a8a, KO = 0xe0a828;
  const abi = K => {
    const M = c => K.mat(c), kast = (c, x, y, z, w, h, d, solid = false) => K.box(x - w / 2, y, z - d / 2, x + w / 2, y + h, z + d / 2, M(c), solid);
    const pane = (geo, c, x, y, z, rx = 0, ry = 0, rz = 0) => { const m = K.mesh(geo, M(c), x, y, z); m.rotation.set(rx, ry, rz, 'YXZ'); return m; };
    const silt = (s, w, h, x, y, z, ry = 0, bg = '#2a5a8a', fg = '#ffffff') => { const m = K.silt(s, w, h, { bg, fg }); m.position.set(x, y, z); m.rotation.y = ry; return m; };
    return { M, kast, pane, silt };
  };
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8);
  const KUJU = [[14.4, -.1], [-14.4, .1], [-25.4, -2], [-25.4, -10], [-13.9, -10], [-.9, -7.1], [14.4, -7.6]];

  Koht({
    id: 'voru_bussijaam', nimi: 'Võru bussijaam', x: 136283.4, z: 171901.8, a: PI / 3, r: 34, kaugus: 350, etak: [71892], takso: [136289.5, 171905.3, 1.05],
    valis(K) {
      const G = () => K.G, o = K.o, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, { M, kast, pane, silt } = abi(K);
      const tegu = (id, x, z, label, fn, r = 1.3) => K.tegu({ id, x, z, y: maa(x, z), r, label, fn });
      KUJU.forEach(([x0, z0], i) => {
        const [x1, z1] = KUJU[(i + 1) % KUJU.length], dx = x1 - x0, dz = z1 - z0, L = Math.hypot(dx, dz), a = Math.atan2(-dz, dx), nx = dz / L, nz = -dx / L;
        const q = (u, out, c, hw, hd, y0, y1, s = false) => K.kastR(x0 + dx * u / L + nx * out, z0 + dz * u / L + nz * out, a, hw, hd, y0, y1, M(c), s);
        q(L / 2, -.15, SEIN, L / 2, .15, -1.5, 3.9, true); q(L / 2, .35, TUME, L / 2 + .4, .45, 3.9, 4.3); q(L / 2, .02, 0x8a8478, L / 2, .03, -1.5, .5);
        const n = Math.floor((L - .8) / 1.7); for (let k = 0; k < n; k++) { const u = L / 2 + (k - (n - 1) / 2) * 1.7; if (i == 0 && Math.abs(x0 + dx * u / L) < 1.6) continue; q(u, .03, VA, .76, .03, .95, 3); q(u, .06, KL, .68, .02, 1.05, 2.9); q(u, .09, VA, .03, .02, 1.05, 2.9); }
      });
      const s = new T.ShapeGeometry(new T.Shape(KUJU.map(([x, z]) => new T.Vector2(x, -z)))); s.rotateX(-H2); K.mesh(s, M(0x55565a), 0, 4.15, 0);
      kast(TUME, 0, 0, .04, 1.9, 2.6, .08); for (const s of [-1, 1]) kast(KL, s * .44, .25, .09, .75, 2.2, .03); kast(TUME, 0, 2.75, .7, 3.4, .14, 1.4); silt('VÕRU BUSSIJAAM', 6, .7, 0, 3.4, .13);
      K.pind(-1.2, 0, 1.2, .9, .04); K.uks(0, .12, 0, { to: 'ootesaal', label: 'Astu jaama', w: 1.6 });
      kast(TUME, 6, 0, -7.51, 1.6, 2.5, .1); K.uks(6, -7.62, PI, { to: 'ootesaal', label: 'Astu jaama', w: 1.4 });
      for (let x = -.5; x <= 14; x += 4.8) { const y = maa(x, -12.6); K.mesh(K.cyl(.09, .09, 3.3, 8), M(TUME), x, y + 1.55, -12.6); K.ring(x, -12.6, .12, y, y + 3); }
      { const y = maa(6.5, -12.6); kast(TUME, 6.5, y + 3.2, -11.6, 15.6, .18, 3.4); kast(KO, 6.5, y + 3.2, -13.32, 15.6, .2, .05); [1.9, 8.5, 13].forEach((x, i) => silt(['1 TARTU', '2 TALLINN', '3 HAANJA'][i], 2.2, .42, x, y + 2.85, -13.36, PI, '#e0a828', '#22262e')); }
      { const x = 2, z = -10, y = maa(x, z); kast(PU, x, y + .42, z, 2.2, .08, .5); kast(PU, x, y + .6, z + .26, 2.2, .4, .07); for (const s of [-.9, .9]) kast(TUME, x + s, y - .2, z, .1, .62, .4); K.takista(x - 1.1, y - .3, z - .25, x + 1.1, y + .45, z + .3); K.iste(x - .55, z, PI, { h: .48, y }); K.iste(x + .55, z, PI, { h: .48, y }); }
      { const x = 4, z = -17.5, y = maa(x, z); kast(VA, x, y + .55, z, 11, 2.55, 2.5); kast(SI, x, y + .8, z, 11.04, .5, 2.54); kast(KO, x, y + 1.3, z, 11.04, .12, 2.54); kast(0x22303a, x, y + 1.75, z, 10.4, .95, 2.56); kast(0x22303a, x - 5.52, y + 1.2, z, .03, 1.6, 2.2); for (let i = -3; i <= 3; i++) kast(VA, x + i * 1.45, y + 1.75, z, .1, .95, 2.58); kast(TUME, x - 3.9, y + .6, z + 1.27, 1, 2.1, .04);
        for (const u of [-3.6, 3.6]) for (const s of [-1.15, 1.15]) pane(new T.CylinderGeometry(.55, .55, .32, 14), 0x1c1c20, x + u, y + .55, z + s, H2);
        silt('TARTU. VÕIB-OLLA', 3.2, .36, x + .5, y + 2.92, z + 1.3, 0, '#22262e', '#ffb830'); K.takista(x - 5.5, y - .3, z - 1.25, x + 5.5, y + 3.1, z + 1.25);
        const j = K.inimene({ x: x - 4.2, z: z + 2.2, y: maa(x - 4.2, z + 2.2), a: .3, nimi: 'bussijuht Heino', pose: 'seisab', jutt: ['väljume kohe. kohe on lai mõiste', 'õllega bussi ei saa. õlu saab', 'Tartu buss. kui ma suitsu lõpetan', 'kolmkümmend aastat ringtee, pea käib ka', 'pagas taha, mured ette'], look: { top: 0x2a4a6a, hair: 0x7a6a5a, age: 56 } });
        tegu('buss', x - 3.2, z + 2.1, 'Küsi bussijuhilt', () => { const g = G(), n = o.buss = (o.buss || 0) + 1; g.say(g.P, 'millal läheme v', 1.6); g.hiljem?.(1.7, () => g.say(j, ['viis minutit', 'ikka viis minutit', 'kui viis minutit läbi saab', 'kas sul endal autot pole v'][(n - 1) % 4], 2.4)); if (n == 4) g.add(60, 'küsisid bussijuhilt neli korda'); }); }
      tegu('plaan', 11.5, -9, 'Loe sõiduplaani', () => { const g = G(); g.say(g.P, K.pick(['viimane buss läks eile', 'Tallinna buss: kell millalgi', 'Haanja buss käib, kui mägi lubab']), 2.6); if (!o.plaan) { o.plaan = 1; g.add(30, 'uurisid sõiduplaani'); } });
      kast(TUME, 11.5, -.3, -7.9, .1, 1.3, .1); kast(VA, 11.5, 1, -7.75, 1.5, 1.1, .06); for (let i = 0; i < 6; i++) kast(TUME, 11.5, 1.12 + i * .15, -7.79, 1.25, .035, .02);
      { const x = -6, z = 1.3, y = maa(x, z); K.mesh(K.cyl(.25, .22, .8, 10), M(0x4a5a4a), x, y + .35, z); K.ring(x, z, .28, y, y + .8); tegu('urn', x, z + .7, 'Vaata prügikasti', () => { const g = G(); g.say(g.P, K.pick(['piletid ja lootused', 'tühi pudel. pant!', 'keegi viskas minema terve kohukese']), 2.4); if (!o.urn) { o.urn = 1; g.add(20, 'uurisid jaama prügikasti'); } }); }
    },
    sees: {
      ootesaal: { h: 3.4, valgus: { taevas: 0xf4f4ff, maa: 0x80786a }, tee(K) {
        const G = () => K.G, o = K.o, { M, kast, pane, silt } = abi(K), tegu = (id, x, z, label, fn, r = 1.2) => K.tegu({ id, x, z, r, label, fn }), SE = 0xe2ddcc;
        K.pind(-9, -7.3, 9, -.1, 0); kast(0x8e887e, 0, -.14, -3.7, 18.1, .12, 7.3); for (let i = 0; i < 18; i++) for (let j = 0; j < 7; j++) kast((i + j) % 2 ? 0xa8a296 : 0x8e887e, -8.5 + i, -.1, -6.7 + j, 1, .1, 1);
        K.box(-9.15, 0, -7.45, 9.15, 3.4, -7.3, M(SE)); K.box(-9.15, 0, -.1, 9.15, 3.4, .05, M(SE)); K.box(-9.15, 0, -7.3, -9, 3.4, -.1, M(SE)); K.box(9, 0, -7.3, 9.15, 3.4, -.1, M(SE)); kast(0xd0ccc0, 0, 3.4, -3.65, 18.3, .1, 7.8);
        for (const x of [-6.6, -3.6, 3.6]) { kast(VA, x, .95, -.14, 2.4, 2.05, .04); kast(0xa8c8d8, x, 1.05, -.17, 2.2, 1.85, .03); }
        kast(TUME, 0, 0, -.13, 1.6, 2.4, .06); K.uks(0, -.12, PI, { to: null }); kast(TUME, 6, 0, -7.27, 1.4, 2.3, .06); K.uks(6, -7.28, 0, { to: null, label: 'Mine perroonile' });
        kast(PU, -7.3, 0, -5.4, 3.4, 1.05, .3, true); kast(VA, -7.3, 1.05, -5.4, 3.6, .08, .5); for (const x of [-9, -7.9, -6.7, -5.6]) kast(PU, x, 1.1, -5.4, .1, 1.3, .1); kast(PU, -7.3, 2.4, -5.4, 3.6, .7, .2); silt('KASSA', 1.8, .45, -7.3, 2.75, -5.28); K.takista(-9, 0, -5.6, -5.6, 2.5, -5.2);
        const kassa = K.inimene({ x: -7.3, z: -6.3, a: 0, nimi: 'kassapidaja Virve', pose: 'seisab', jutt: ['pilet on paber, buss on usk', 'sula raha v jutt', 'lõuna on kaheteistkümnest kolmeni', 'kui buss hilineb, siis see pole mina'], look: { top: 0x2a5a4a, hair: 0x8a3a2a, glasses: 1, age: 51, female: 1 } });
        tegu('pilet', -7.3, -4.5, 'Osta pilet (4 €)', () => { const g = G(); if (!g.maksa?.(4)) return g.say(kassa, 'nelja euro eest saab. vähema eest ei saa', 2.6); const n = o.pilet = (o.pilet || 0) + 1; g.say(kassa, ['siin. Opelile see ei kehti', 'teine pilet. kellele v', 'sa kogud neid v'][Math.min(n, 3) - 1], 2.6); if (n == 1) g.add(40, 'ostsid pileti, kuigi sul on auto'); });
        for (const z of [-2.6, -4.6]) { kast(PU, .2, .42, z, 5.2, .08, .5); kast(PU, .2, .55, z - .27, 5.2, .45, .07); for (let i = 0; i < 5; i++) kast(TUME, -2.3 + i * 1.25, 0, z, .1, .42, .45); K.takista(-2.4, 0, z - .3, 2.8, .45, z + .25); for (let i = 0; i < 4; i++) K.iste(-1.75 + i * 1.3, z + .02, 0, { h: .48 }); }
        const taat = K.inimene({ x: 1.5, z: -4.55, a: 0, nimi: 'ootaja Endel', pose: 'istub', jutt: ['ootan bussi 2009. aasta plaani järgi', 'kuhu sõidan v. ei mäleta', 'siin on vähemalt soe', 'võta istet, aeg on tasuta'], look: { top: 0x6a5a48, hair: 0xe0e0e0, age: 77 } });
        tegu('uni', -1.75, -1.6, 'Tee uinak püsti', () => { const g = G(); g.say(g.P, 'krr... VÄLJUSIN JUBA V', 2.6); g.hiljem?.(2.7, () => g.say(taat, 'ei. sa norskasid kaks minutit', 2.4)); if (!o.uni) { o.uni = 1; g.add(40, 'tukkusid bussijaamas'); } });
        K.asi('kohvimasin', 8.4, -1.6, -H2, { y: .9 }); kast(PU, 8.45, 0, -1.6, .8, .9, 1.1, true);
        tegu('kohv', 7.3, -1.6, 'Võta kohvi (1 €)', () => { const g = G(); if (!g.maksa?.(1)) return g.say(g.P, 'masin ei võta nööpi', 2); g.fx?.('gulp'); if (g.S) g.S.drunk = Math.max(0, (g.S.drunk || 0) - 6); g.say(g.P, K.pick(['automaadikohv. julge tegu', 'maitseb nagu topsi põhi', 'silmad lahti']), 2.4); if (!o.kohv) { o.kohv = 1; g.add(30, 'jõid jaama kohvi'); } });
        kast(SI, 8.55, 0, -4.4, .7, 2, 1.1, true); kast(0x22303a, 8.19, .7, -4.4, .04, 1.1, .85); for (let r = 0; r < 3; r++) for (let k = 0; k < 4; k++) kast([0xd8485a, 0xe8c030, 0x5ab06a, 0xf0f0e8][(r + k) % 4], 8.16, .8 + r * .34, -4.72 + k * .21, .02, .2, .14);
        tegu('automaat', 7.6, -4.4, 'Raputa automaati', () => { const g = G(); heli(K, 'klirin'); const n = o.raputus = (o.raputus || 0) + 1; if (n == 3) { g.fx?.('gulp'); g.add(50, 'raputasid automaadist kohukese'); return g.say(g.P, 'KOHUKE. tasuta', 2.4); } g.say(g.P, ['kohuke jäi serva peale', 'peaaegu', 'automaat mäletab mind'][n % 3], 2.4); });
        const p = K.silt('VÄLJUMISED\nTartu    varsti\nTallinn  hiljem\nRõuge    kui jõuab', 3, 1.5, { bg: '#111418', fg: '#ffb830' }); p.position.set(.2, 2.3, -7.27);
        K.valgus(-4, 3.1, -3.5, 0xfff0d8, 7, 10); K.valgus(4, 3.1, -3.5, 0xfff0d8, 7, 10);
      } }
    }, tapp: []
  });
}
