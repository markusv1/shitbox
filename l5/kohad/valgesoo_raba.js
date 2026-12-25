// Valgesoo bog: the tall steel lookout tower with its windscreen and seats on top, the boardwalk loop of the study trail, the yellow view window and a camp fire spot. Frame: a = 0, +x east, +z south.
{
  const O = [137961.4, 138070.2], P = [138300, 138100], L = p => p.map(([x, z]) => [x - P[0], z - P[1]]), H = 23.8;
  const A = L([[137959, 138112], [137981, 138137], [137987, 138144], [138047, 138190], [138091, 138222], [138141, 138261], [138181, 138291], [138218, 138319], [138238, 138332], [138276, 138325], [138336, 138310], [138393, 138294], [138448, 138279], [138506, 138267], [138584, 138243]]);
  const B = L([[138033, 137999], [138062, 137979], [138094, 137954], [138151, 137930], [138186, 137906], [138200, 137888], [138227, 137881], [138244, 137876], [138270, 137892], [138299, 137899], [138333, 137909], [138356, 137931], [138385, 137946], [138426, 137964], [138464, 137958], [138479, 137947], [138533, 137953], [138561, 137967], [138588, 137995], [138596, 138030], [138584, 138243]]);
  const VIIS = { post: 0x6d747a, aste: 0x9a8466, rist: 0x9aa0a4 };
  const tipp = (V, b) => { const x = 0, z = 0, k = (x0, y0, z0, x1, y1, z1, c) => V.box(x + x0, b + y0, z + z0, x + x1, b + y1, z + z1, c); k(-3.8, H + 3.2, -2.5, 3.8, H + 3.4, 2.5, 0x5a6066); k(-.08, H + 3.4, -.08, .08, 29.7, .08, 0x9aa0a4); };
  Koht({
    id: 'valgesoo_raba', nimi: 'Valgesoo raba', x: O[0], z: O[1], a: 0, r: 55, kaugus: 420, takso: [137922, 138089, 1.57],
    valis(K) {
      const V = LounaRaba(K), { box, pane, maa, tee, silt, pink, joo } = V, x = 0, z = 0, { b, h } = V.torn(x, z, H, 8, VIIS), y8 = b + H;
      tipp(V, b);
      for (const pz of [-2.12, 2.08]) box(x - 3.3, y8, z + pz, x + 3.3, y8 + .95, z + pz + .05, 0x8a7458);
      for (const px of [-3.4, 3.35]) box(x + px, y8, z - 2, x + px + .05, y8 + .95, z + 2, 0x8a7458);
      pink(x - .9, z - 1.55, y8, 0); pink(x + 1.1, z - 1.55, y8, 0);
      tee('k1', x - 2.6, z + 1, b + 2 * h, 'Hinga korrusel', ['üks vahekorrus', 'jalad küsivad miks', 'trepp ei lõpe'], 20, 'jõudsid esimesele vaheplatvormile');
      tee('k2', x - 2.6, z + 1, b + 4 * h, 'Vaata alla', ['oi. ei vaata enam', 'auto on nagu tikutops', 'pea käib ringi'], 30, 'vaatasid poole torni pealt alla');
      tee('k3', x - 2.6, z + 1, b + 6 * h, 'Anna alla', ['ei anna. juba häbi', 'veel kaks treppi', 'keegi ei näe. puhkan'], 30, 'ei andnud alla');
      tee('vaade', x, z - .7, y8, 'Vaata üle metsade', ['raba nagu peo peal', 'seal on paruni mets v', 'näen kodu. tegelikult ei näe', 'tuul viis mütsi'], 160, 'ronisid Valgesoo torni tippu', g => g.cheer?.(g.P));
      tee('sylg', x - 2.6, z - 1, y8, 'Lenda paberlennukit', ['lendas. lendas. kadus', 'maandus laukas', 'tuul tõi tagasi. näkku'], 30, 'lennutasid tornist paberlennukit');
      tee('olu', x + 2.6, z + 1, y8, 'Joo võidulonks', ['selle eest ronisin', 'alla on veel pikk tee', 'viimane. ausalt'], 40, 'jõid torni tipus', g => joo(g, 12));
      const lx = -17, lz = 26, ly = maa(lx, lz);
      for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283; box(lx + Math.cos(a) * .6 - .15, ly - .1, lz + Math.sin(a) * .6 - .15, lx + Math.cos(a) * .6 + .15, ly + .2, lz + Math.sin(a) * .6 + .15, 0x77746c); }
      for (let i = 0; i < 3; i++) pane(new V.T.CylinderGeometry(.08, .08, .9, 5), 0x43362a, lx, ly + .2, lz, 1.25, i * 2.09);
      K.ring(lx, lz, .75);
      const leek = K.lahti(K.mesh(new V.T.ConeGeometry(.28, .65, 6), K.mat(0xff9a30, { emissive: 0xc05000 }), lx, ly + .5, lz)); leek.visible = false;
      K.tick((dt, t) => { if (leek.visible) leek.scale.set(1 + Math.sin(t * 7) * .08, 1 + Math.sin(t * 11) * .12, 1); });
      tee('loke', lx, lz + 1.3, maa(lx, lz + 1.3), 'Tee lõke üles', ['puud on märjad. läks ikka', 'suits silma', 'vorst jäi koju'], 40, 'süütasid lõkke', () => leek.visible = true);
      pink(lx - 2, lz, maa(lx - 2, lz), 1.57); pink(lx, lz - 2.1, maa(lx, lz - 2.1), 0);
      { const tx = lx + 3.6, tz = lz + 1.5, ty = maa(tx, tz), P = [], v = (u, w, y) => [tx + u, ty + y, tz + w];
        P.push(...v(-1.1, -1.3, 0), ...v(0, 1.3, 1.25), ...v(0, -1.3, 1.25), ...v(-1.1, -1.3, 0), ...v(-1.1, 1.3, 0), ...v(0, 1.3, 1.25), ...v(1.1, -1.3, 0), ...v(0, -1.3, 1.25), ...v(0, 1.3, 1.25), ...v(1.1, -1.3, 0), ...v(0, 1.3, 1.25), ...v(1.1, 1.3, 0), ...v(-1.1, -1.3, 0), ...v(0, -1.3, 1.25), ...v(1.1, -1.3, 0));
        V.vork(P, 0x3d6a48); K.takista(tx - .9, ty, tz - 1.3, tx + .9, ty + 1.2, tz + 1.2);
        tee('telk', tx, tz + 1.9, maa(tx, tz + 1.9), 'Piilu telki', ['keegi norskab', 'ainult sokid ja lõhn', 'panin luku kinni. vaikselt'], 20, 'piilusid võõrasse telki'); }
    },
    kauge(K) { const V = LounaRaba(K), { b } = V.torn(0, 0, H, 8, { ...VIIS, far: 1 }); tipp(V, b); },
    tapp: []
  });
  Koht({
    id: 'valgesoo_raba_laudtee', nimi: 'Valgesoo õpperada', x: P[0], z: P[1], a: 0, r: 200, kaugus: 420, takso: [137922, 138089, 1.57],
    valis(K) {
      const V = LounaRaba(K), { box, tee, silt } = V, RA = V.rada(A), RB = V.rada(B);
      const siin = (id, R, s, label, lines, p, tegi, fx) => { const [px, pz, y] = R.at(s); tee(id, px, pz, y, label, lines, p, tegi, fx, 1.7); box(px - .06, y - .5, pz + .86, px + .06, y + .7, pz + .98, 0x43362a); box(px - .18, y + .55, pz + .84, px + .18, y + .8, pz + .92, 0xe0c060); };
      siin('jalg', RA, 90, 'Torka näpp samblasse', ['märg', 'kuskil all on vesi', 'sammal võttis näpu. andis tagasi'], 20, 'uurisid sammalt');
      siin('karpalo', RA, 230, 'Korja jõhvikaid', ['HAPU', 'nägu kiskus viltu', 'kolm marja. moosi ei saa'], 40, 'korjasid jõhvikaid', (g, n) => n == 1 && g.fx?.('gulp'));
      siin('madu', RA, 400, 'Vaata rästikut', ['ta vaatab vastu', 'see on oks. ikka hüppasin', 'kõnnin edasi. kiiresti'], 30, 'kohtusid rästikuga');
      siin('metsis', RB, 130, 'Kuula metsist', ['klõps-klõps-ksss', 'metsis on kurt. mina ka', 'see oli mu kõht'], 30, 'kuulasid metsist');
      siin('koobas', RB, 330, 'Peida pudel samblasse', ['järgmisel aastal tulen', 'unustan niikuinii', 'keegi juba jõudis ette'], 30, 'matsid varu');
      { const [px, pz, y] = RA.at(46), qz = pz - 1.6, k = (x0, y0, x1, y1) => box(px + x0, y + y0, qz - .08, px + x1, y + y1, qz + .08, 0xf0c81e); k(-.9, .7, .9, .88); k(-.9, 2, .9, 2.18); k(-.9, .88, -.72, 2); k(.72, .88, .9, 2); box(px - .07, y - .5, qz - .07, px + .07, y + .7, qz + .07, 0x43362a); tee('aken', px, pz, y, 'Vaata kollasest aknast', ['päris nagu ajakirjas', 'sama raba, aga raamis', 'poseerin. keegi ei pildista'], 30, 'vaatasid kollasest aknast'); }
      const [sx, sz, sy] = RA.at(8); silt(sx + 1.8, sz - .5, sy - .1, 'VALGESOO\nõpperada 1,8 km\ntorn 30 m', -.75);
      V.manni(110, -270, -200, 290, 230, (px, pz) => !RA.ligi(px, pz, 4) && !RB.ligi(px, pz, 4) && K.G?.W?.mask?.(...K.linna(px, pz)) == 13);
    },
    tapp: []
  });
}
