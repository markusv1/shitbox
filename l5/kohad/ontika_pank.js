// Ontika pank, the highest limestone cliff: a grassy edge over the striped face and the sea, rocks to sit on with legs over, a flag stone, a picnic man with a thermos and beer. Frame: the old edge of the field, +x east, -z out to the sea.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, OX = 145510, OZ = -6062;
  const XS = [-62, -52, -42, -32, -22, -12, -5, 0, 6, 14, 24, 34, 44, 54, 62];
  const ZF = [-2, -26, -44, -50, -46, -52, -55, -55, -49, -54, -48, -50, -40, -22, -2];
  Koht({
    id: 'ontika_pank', nimi: 'Ontika pank', x: OX, z: OZ, a: 0, r: 80, kaugus: 600, takso: [145601, -6041, 0],
    valis(K) {
      K.tick(() => { const f = World.kohtS.get('ontika_pank')?.f; if (f?.pinnad) f.pinnad = null; });
      const P = KLINT.pliiats(K), G = () => K.G, o = K.o, mk = KLINT.kihid(K);
      const C = KLINT.kalju(K, P, { ox: OX, oz: OZ, XS, ZF, mk, reeling: x => (x >= -22 && x < -6) || (x >= 12 && x < 34) });
      const y = (x, z) => C.Y(x, z), serv = (x, d = .55) => C.at(x) + d, ytle = (s, a, b, t = 2.4) => G().say(s, K.pick(a), t);
      const hiljem = (s, f) => G().hiljem?.(s, f);
      const sz = -18; P.toru(0xb4ae9c, -9, y(-9, sz) - .3, sz, 1.2, .8, 1.7, 6); K.ring(-9, sz, 1.1, y(-9, sz) - 1, y(-9, sz) + 1.4);
      K.silt('ONTIKA PANK • 55 m', 2.6, .6, { bg: '#e8e2d0', fg: '#3a3428' }).position.set(-9, y(-9, sz) + 1.75, sz + .1);
      K.tegu({ id: 'kivi', x: -9, z: sz + 1.6, y: y(-9, sz), r: 1.6, label: 'Loe kivi', fn: () => ytle(G().P, ['viiskümmend viis meetrit', 'kõrgem kui maja', 'merest mõõdetud, usume']) });
      const istmed = [-3, 1.6, 7.5, -36, 40];
      for (const x of istmed) { const z = serv(x, .65), h = y(x, z); K.asi('ida_rahn', x, z, x, { y: h - .12, kova: false }); K.iste(x, z - .05, PI, { h: .34, y: h }); }
      K.tegu({ id: 'jalad', x: 1.6, z: serv(1.6, .6), y: y(1.6, serv(1.6)), r: 7, sc: 1, label: 'Kõlguta jalgu', fn: () => { const g = G(); ytle(g.P, ['all on puud nagu brokoli', 'tuul tahab sussi ära', 'ei vaata alla. vaatan', 'nii hea on olla']); g.varu?.elu?.lahe?.(12); if (!o.kolku) { o.kolku = 1; g.add(70, 'kõlgutasid jalgu panga serval'); } } });
      const tegu = (id, x, z, label, fn, r = 1.6) => K.tegu({ id, x, z, y: y(x, z), r, label, fn });
      tegu('vaata', -15, serv(-15, 1.1), 'Vaata merd', () => ytle(G().P, ['meri. ainult meri', 'Soomet ei paista', 'seal läheb laev', 'suur vesi, väike mina']));
      tegu('viska', 17, serv(17, 1), 'Viska kivi alla', () => { const g = G(), n = o.kivi = (o.kivi || 0) + 1; ytle(g.P, ['lendab...', 'oota... oota', 'see läks kaugele'], 1.8); hiljem(2.6, () => g.toast(n % 4 ? 'plõks' : 'PLARTS')); if (n == 3) g.add(40, 'viskasid kolm kivi pangalt'); });
      tegu('karju', 26, serv(26, 1), 'Karju merele', () => { const g = G(); g.say(g.P, K.pick(['HEI MERI', 'MA OLEN KUNINGAS', 'KUS MU OPEL ON']), 2); hiljem(2.2, () => ytle(g.P, ['meri ei vasta', 'kajakas vastas. roppu juttu', 'kaja läks Soome'])); });
      tegu('piilu', -27, serv(-27, .8), 'Piilu üle serva', () => { const g = G(); ytle(g.P, ['põlved on pudrused', 'kihid nagu tordil', 'all vedeleb üks kive']); g.varu?.elu?.pinge?.(6); });
      const px = 9, pz = -30, py = y(px, pz);
      P.kast(0x9a3a32, px - 1.4, py - .05, pz - 1, px + 1.4, py + .06, pz + 1); for (let i = -1; i < 2; i++) P.kast(0xe8ddc0, px + i * .9 - .1, py + .065, pz - 1, px + i * .9 + .1, py + .07, pz + 1);
      P.toru(0x2f6a5a, px + .8, py + .06, pz - .4, .09, .09, .35, 7); P.toru(0xd8d8d8, px + .8, py + .41, pz - .4, .06, .05, .08, 7); P.kast(0x8a6a38, px + 1.6, py, pz - .1, px + 2.2, py + .35, pz + .4);
      const mees = K.inimene({ x: px - .9, z: pz + .2, y: py, a: PI, nimi: 'piknikumees Ülo', pose: 'seisab', jutt: ['istu, vaade on tasuta', 'kuuskümmend aastat vaadanud', 'tuule käes õlu ei soojene', 'serval ära hüppa', 'kihid on vanemad kui sina'], look: { top: 0x5a6a3a, hair: 0xb8b4ac, age: 68 } });
      tegu('termos', px + .8, pz - .4, 'Joo termosest', () => { const g = G(); g.fx?.('gulp'); ytle(g.P, ['kange. see pole tee', 'soe läks varvasteni', 'männikasvu tee, vist']); g.say(mees, 'kork tagasi', 2); }, 1.2);
      tegu('olu', px + 1.9, pz + .15, 'Võta õlu kastist', () => { const g = G(); if (!g.maksa(2)) return g.say(mees, 'kaks euri, kaljuhind', 2.4); g.fx?.('cash'); g.take('beer'); g.say(mees, K.pick(['võta, meri näeb', 'tühi pudel kasti tagasi']), 2.4); }, 1.2);
      for (const [x, z, a] of [[-18, -28, PI], [28, -30, PI]]) K.asi('pink', x, z, a, { y: y(x, z) });
      for (const [x, z, h] of [[-44, -18, 9], [-50, -10, 11], [-36, -6, 8], [38, -14, 10], [46, -18, 8], [52, -6, 9], [31, -6, 7]]) { P.mand(x, y(x, z), z, h); K.ring(x, z, .35, y(x, z) - 1, y(x, z) + 4); }
      { const x = 18, z = 2, h = y(x, z); for (const d of [-1.5, 1.5]) P.latt(0x6a5238, [x + d, h - .3, z], [x + d, h + 2.1, z], .08); P.kast(0x6a5238, x - 1.7, h + 1.3, z - .06, x + 1.7, h + 2.15, z + .06); K.silt('ONTIKA PANK ↑', 3.1, .6, { bg: '#5a4028', fg: '#f4ecd8' }).position.set(x, h + 1.72, z + .08); }
      P.lopp();
    }
  });
}
