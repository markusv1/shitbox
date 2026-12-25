// Luunja manor park and its cucumbers: gate posts, old trees with a swing, the stone where the manor house stood, a walk-in glass greenhouse and a cucumber stall. Frame: the middle of the greenhouse, +z toward Aedniku road.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, PUU = 0x8a6a46, TU = 0x54402c, VA = 0xeceae0, RO = 0x4a8a34, TRO = 0x2f6a2a, KU = 0x6aa42a, KIVI = 0x9a968c, TELL = 0xa05a40, MULD = 0x4a3628;
  const abid = K => {
    const M = c => K.mat(c), W = () => K.G?.W, maa = (x, z) => W()?.ground ? W().ground(...K.linna(x, z)) - K.g.position.y : 0;
    const pane = (geo, c, x, y, z, ry = 0, rx = 0, rz = 0) => { const m = K.mesh(geo, M(c), x, y, z); m.rotation.set(rx, ry, rz, 'YXZ'); return m; };
    return { M, maa, pane, kast: (c, x, y, z, w, h, d, ry, rx, rz) => pane(new T.BoxGeometry(w, h, d), c, x, y + h / 2, z, ry, rx, rz), sil: (c, x, y, z, r0, r1, h, n = 8) => pane(new T.CylinderGeometry(r1, r0, h, n), c, x, y + h / 2, z), silt: (s, w, h, x, y, z, ry = 0, bg = '#1f5a7a', fg = '#ffffff') => { const m = K.silt(s, w, h, { bg, fg }); m.position.set(x, y, z); m.rotation.y = ry; return m; } };
  };
  Koht({
    id: 'luunja_park', nimi: 'Luunja park', x: 126535, z: 116150, a: .43, r: 50, kaugus: 400, etak: [], takso: [126532, 116182, 3.57],
    valis(K) {
      const A = abid(K), { kast, sil, pane, silt, maa, M } = A, G = () => K.G, o = K.o;
      const utle = (t, k) => G().say(k || G().P, t, 2.6), punkt = (k, p, t) => { if (!o[k]) { o[k] = 1; G().add(p, t); } };
      const tegu = (id, x, z, label, fn, r = 1.3) => K.tegu({ id, x, z, y: maa(x, z), r, label, fn });
      let H = -9; for (const x of [-7, 0, 7]) for (const z of [-4.5, 4.5]) H = Math.max(H, maa(x, z)); const E = H + 2.3;
      const klaas = K.mat(0xbfe4ec, { transparent: true, opacity: .22, depthWrite: false, side: T.DoubleSide });
      const sein = (x0, z0, x1, z1) => { const l = Math.hypot(x1 - x0, z1 - z0), n = Math.ceil(l / 1.4), ry = Math.atan2(-(z1 - z0), x1 - x0);
        for (let i = 0; i < n; i++) { const x = x0 + (x1 - x0) * (i + .5) / n, z = z0 + (z1 - z0) * (i + .5) / n, y = maa(x, z); kast(TELL, x, y - .4, z, l / n + .02, .95, .16, ry); K.mesh(new T.BoxGeometry(l / n, E - y - .55, .03), klaas, x, (E + y + .55) / 2, z).rotation.y = ry; kast(VA, x, y + 1.45, z, l / n, .05, .07, ry); K.takista(Math.min(x - .35, x0, x1) === x ? x - .1 : x - (z0 == z1 ? l / n / 2 : .1), y - .5, z - (x0 == x1 ? l / n / 2 : .1), x + (z0 == z1 ? l / n / 2 : .1), E, z + (x0 == x1 ? l / n / 2 : .1)); }
        for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, z = z0 + (z1 - z0) * i / n, y = maa(x, z); kast(VA, x, y - .2, z, .09, E - y + .2, .09); }
        kast(VA, (x0 + x1) / 2, E - .06, (z0 + z1) / 2, l, .12, .14, ry); };
      sein(-7, -4.5, 7, -4.5); sein(-7, -4.5, -7, -1.1); sein(-7, 1.1, -7, 4.5); sein(7, -4.5, 7, -1.1); sein(7, 1.1, 7, 4.5); sein(-7, 4.5, -1.1, 4.5); sein(1.1, 4.5, 7, 4.5);
      for (const [x, z, w, d] of [[-7, 0, .1, 2.3], [7, 0, .1, 2.3], [0, 4.5, 2.3, .1]]) kast(VA, x, E - .2, z, w, .14, d);
      { const k = Math.atan2(1.7, 4.5), L = Math.hypot(1.7, 4.5); for (const s of [-1, 1]) { K.mesh(new T.BoxGeometry(14.2, .03, L), klaas, 0, E + .85, s * 2.25).rotation.x = s * k; for (let x = -7; x <= 7; x += 1.4) kast(VA, x, E + .84, s * 2.25, .06, .06, L, 0, s * k); } kast(VA, 0, E + 1.68, 0, 14.3, .1, .12); for (const x of [-7, 7]) for (let z = -3; z <= 3; z += 1.5) kast(VA, x, E, z, .06, 1.7 - Math.abs(z) * .37, .06); }
      silt('LUUNJA KURK\nRoheline Tädi', 2.2, .75, 0, E + .42, 4.55, 0, '#2f6a2a', '#ffffff');
      for (const [x0, x1, z] of [[-6, -1.4, 2.7], [1.4, 6, 2.7], [-6, 6, -2.7]]) { const n = Math.round((x1 - x0) / .8); for (let i = 0; i < n; i++) { const x = x0 + (x1 - x0) * (i + .5) / n, y = maa(x, z); kast(MULD, x, y - .2, z, (x1 - x0) / n + .02, .5, 1.1); sil(TU, x, y + .3, z, .02, .02, 1.6, 5);
          for (let j = 0; j < 6; j++) pane(new T.IcosahedronGeometry(.17 + j % 3 * .03, 0), j % 2 ? RO : TRO, x + Math.sin(i * 2 + j * 2.4) * .18, y + .5 + j * .24, z + Math.cos(i + j * 2.4) * .18);
          for (let j = 0; j < 3; j++) pane(new T.CylinderGeometry(.045, .035, .28, 6), KU, x + (j - 1) * .2, y + .7 + (i + j) % 3 * .28, z - Math.sign(z) * .3, 0, 0, .2); }
        K.takista(x0, maa((x0 + x1) / 2, z) - .5, z - .55, x1, maa((x0 + x1) / 2, z) + 1.6, z + .55); }
      tegu('korja', -3.5, 1.5, 'Korja kurk', () => { G().fx?.('gulp'); const n = o.kurk = (o.kurk || 0) + 1; utle(['krõks. soe kurk', 'see oli kõver, parim', 'kolmas. ära ütle tädile', 'kõht on üleni roheline'][(n - 1) % 4]); if (n == 3) G().add(80, 'sõid peenralt kolm kurki'); });
      tegu('kasta', 3.5, -1.5, 'Kasta kurke', () => { utle(K.pick(['voolik tahtis mind kasta', 'jalad märjad, kurgid rahul', 'kurk joob rohkem kui Kerb'])); punkt('kasta', 30, 'kastsid kurke'); });
      tegu('mooda', 5.6, 1.2, 'Mõõda pikim kurk', () => { utle(K.pick(['kolmkümmend kaks senti. AU SEE', 'minu oma on pikem. kurk siis', 'joonlaud sai otsa'])); punkt('mooda', 30, 'mõõtsid rekordkurki'); });
      K.inimene({ x: 1.6, z: -.6, y: maa(1.6, -.6), a: -H2, nimi: 'kurgitädi Õie', pose: 'seisab', jutt: ['kurk tahab sooja ja juttu', 'klaasi ära katsu, pesin just', 'suvel tuleb neid nagu rahet', 'hapukurk on eraldi teadus'], look: { top: 0x3a7a3a, hair: 0xa86a3a, age: 58, female: 1 } });
      { const x = 9.5, z = 7.5, y = maa(x, z); kast(PUU, x, y - .1, z, 2.4, 1.05, .9); for (const q of [-1.15, 1.15]) kast(TU, x + q, y - .1, z - .35, .08, 2.3, .08); kast(0x2f6a2a, x, y + 2.15, z, 2.8, .08, 1.3, 0, .15); for (let i = 0; i < 22; i++) pane(new T.CylinderGeometry(.05, .04, .3, 6), i % 3 ? KU : TRO, x - .95 + (i % 11) * .19, y + 1, z - .12 + (i > 10 ? .28 : 0), .2, H2);
        for (let i = 0; i < 4; i++) { sil(0x8aa06a, x - .5 + i * .34, y + .95, z - .3, .12, .12, .28); sil(0xb0b4b8, x - .5 + i * .34, y + 1.23, z - .3, .13, .13, .04); }
        silt('värske kurk 1 €\npurk hapukat 3 €', 1.7, .6, x, y + .55, z + .47, 0, '#f0e6cc', '#3a2010'); K.takista(x - 1.2, y - .5, z - .45, x + 1.2, y + 1, z + .45);
        tegu('hapu', x - .5, z + 1.2, 'Osta hapukurk (3 €)', () => { if (!G().maksa(3)) return utle('raha pole, nuusutan niisama'); G().fx?.('gulp'); utle(K.pick(['hapu! nägu läks krimpsu', 'soolvee jõin ka ära', 'homne hommik on päästetud'])); punkt('hapu', 40, 'ostsid purgi hapukurke'); }); }
      { const x = -13, z = 7, y = maa(x, z); sil(KIVI, x, y - .3, z, .9, .7, 1.3, 7); silt('siin seisis\nLuunja mõisamaja', 1.1, .55, x, y + .6, z + .86, 0, '#5a5a54', '#ffffff'); K.ring(x, z, .9, y - .5, y + 1);
        for (let i = -4; i <= 4; i++) if (i) kast(KIVI, x + i * 1.1, maa(x + i * 1.1, z - 3) - .15, z - 3, .8, .4, .5, i * .3);
        tegu('kivi', x, z + 1.8, 'Loe kivi', () => { utle(K.pick(['maja pole, park jäi alles', 'siin käidi kunagi valssi', 'trepp oli vist siin. või seal'])); punkt('kivi', 20, 'uurisid mõisaparki'); }); }
      const puu = (x, z, s = 1) => { const y = maa(x, z); sil(0x5a4632, x, y - .3, z, .45 * s, .28 * s, 4 * s, 7); for (const [dx, dy, dz, r] of [[0, 5, 0, 2.4], [1.6, 4.2, .4, 1.6], [-1.5, 4.4, -.5, 1.7], [.2, 6.4, -.2, 1.5]]) pane(new T.IcosahedronGeometry(r * s, 0), 0x55803a, x + dx * s, y + dy * s, z + dz * s); K.ring(x, z, .48 * s, y - .5, y + 3); };
      puu(-15, -6, 1.2); puu(-9, 16); puu(14, -10, 1.1); puu(17, 14); puu(-20, 17, .9); puu(2, -14, 1.3);
      { const x = -13.4, z = -3.2, y = maa(x, z), h = y + 3.6; kast(TU, -14.2, h, -4.6, .2, .2, 3.2, .5); const kiik = new T.Group(); kiik.position.set(x, h, z); K.g.add(kiik); K.lahti(kiik); for (const q of [-.3, .3]) K.mesh(new T.BoxGeometry(.03, 3.1, .03), M(TU), q, -1.55, 0, kiik); K.mesh(new T.BoxGeometry(.75, .06, .3), M(PUU), 0, -3.1, 0, kiik); let hoog = 0; K.tick((dt, t) => { hoog *= Math.pow(.85, dt); kiik.rotation.x = Math.sin(t * 2.2) * hoog * .7; });
        tegu('kiik', x, z + 1.5, 'Lükka kiike', () => { hoog = 1; utle(K.pick(['HUI, oks nagiseb', 'kiik läks tammele tiiru', 'mina olen siin peremees'])); punkt('kiik', 20, 'lükkasid tamme kiike'); }); }
      for (const x of [-2.6, 2.6]) { const z = 24, y = maa(x, z); kast(TELL, x, y - .3, z, .8, 2.5, .8); kast(VA, x, y + 2.2, z, 1, .16, 1); pane(new T.SphereGeometry(.3, 8, 6), KIVI, x, y + 2.62, z); K.takista(x - .4, y - .5, z - .4, x + .4, y + 2.4, z + .4); }
      silt('LUUNJA PARK', 2, .45, 4.6, maa(4.6, 24) + 1.5, 24, 0, '#f0e6cc', '#3a2010'); sil(TU, 4.6, maa(4.6, 24) - .2, 23.95, .06, .06, 1.6);
      for (const [x, z, a] of [[-4.5, 12, H2], [4.5, 16, -H2]]) { const y = maa(x, z); K.asi('rongipink', x, z, a, { y, w: 2 }); K.iste(x, z, a, { h: .45, y }); }
    }, tapp: []
  });
}
