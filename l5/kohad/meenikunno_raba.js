// Meenikunno bog: the long boardwalk from the Liipsaare side over the bog towards Suur Suujärv and the wooden lookout tower with three platforms. Frame: a = 0, +x east, +z south.
{
  const O = [154000, 161630], TX = 30, TZ = 342, H = 11, VIIS = { post: 0x6a5440, aste: 0x9a8466, rist: 0x7a644a };
  const RADA = [[154024, 161955], [154019, 161918], [154013, 161884], [154003, 161821], [154000, 161792], [153984, 161762], [153979, 161742], [153980, 161693], [153977, 161646], [153983, 161585], [153984, 161538], [153973, 161506], [153969, 161470], [153973, 161443], [153981, 161398], [153981, 161336], [153977, 161299], [153984, 161265], [153994, 161258], [154107, 161249], [154231, 161236]].map(([x, z]) => [x - O[0], z - O[1]]);
  const LAUKAD = [[-9, 190, 5, 3], [-36, 40, 8, 5], [-4, -95, 4, 6], [-42, -250, 11, 7], [8, -355, 6, 4], [70, -396, 9, 5], [140, -368, 7, 5]];
  Koht({
    id: 'meenikunno_raba', nimi: 'Meenikunno raba', x: O[0], z: O[1], a: 0, r: 370, kaugus: 420, takso: [153986, 162076, 0.0],
    valis(K) {
      const V = LounaRaba(K), { box, maa, tee, silt, pink, joo } = V, x = TX, z = TZ, R = V.rada(RADA);
      for (const [px, pz, rx, rz] of LAUKAD) { const P = [], n = 14, y = maa(px, pz) + .07; for (let i = 0; i < n; i++) { const p = j => { const a = j / n * 6.283, k = 1 + .25 * Math.sin(a * 3 + px); return [px + Math.cos(a) * rx * k, y, pz + Math.sin(a) * rz * k]; }; P.push(px, y, pz, ...p(i + 1), ...p(i)); } V.vork(P, 0x2a3134); }
      const teel = (s, v = 0) => { const [px, pz, y] = R.at(s); return [px + v, pz, y]; };
      const siin = (id, s, label, lines, p, tegi, fx) => { const [px, pz, y] = teel(s); tee(id, px, pz, y, label, lines, p, tegi, fx, 1.7); box(px + .86, y - .5, pz - .06, px + .98, y + .7, pz + .06, 0x43362a); box(px + .84, y + .55, pz - .18, px + .92, y + .8, pz + .18, 0xe0c060); };
      siin('jalg', 140, 'Kasta jalg rappa', ['KÜLM!', 'põhja ei ole', 'saabas jäi kinni. sain kätte'], 50, 'kastsid jala rappa', g => joo(g, -10));
      siin('murakas', 245, 'Korja murakaid', ['maitseb nagu kuld', 'üks murakas. terve saak', 'sääsk tahtis ka'], 40, 'korjasid rabamurakaid', (g, n) => n == 1 && g.fx?.('gulp'));
      siin('saask', 330, 'Löö sääske', ['PLAKS', 'tema vend tuli matustele', 'sada tükki veel'], 30, 'tapsid rabasääse');
      siin('konn', 450, 'Tervita konna', ['krooks', 'ta ei tunne sind', 'konn hüppas laukasse. häbi pärast'], 20, 'tervitasid konna');
      siin('pudel', 640, 'Õngitse pudelit', ['tühi pudel. vana hea', 'silt on leotanud maha, lootus ka', 'panen prügikasti. hiljem'], 40, 'koristasid raba');
      siin('kurg', 790, 'Matki sookurge', ['kruu-kruu', 'sookurg lahkus. piinlik', 'üks tuli lähemale. jookse'], 30, 'rääkisid sookurega');
      for (const s of [200, 700]) { const [px, pz, y] = teel(s, -1.2); box(px - .45, y - .1, pz - 1, px + .5, y, pz + 1, 0x8a7458); K.pind(px - .5, pz - 1, px + .6, pz + 1, y); pink(px - .1, pz, y, Math.PI / 2); }
      const [ex, ez, ey] = teel(62, -1.15); box(ex - .55, ey - .1, ez - .6, ex + .45, ey, ez + .6, 0x8a7458); K.pind(ex - .6, ez - .6, ex + .5, ez + .6, ey);
      const taat = K.inimene({ x: ex - .15, z: ez, y: ey, a: 1.57, nimi: 'jõhvikataat Kalju', pose: 'seisab', look: { top: 0x3a4a3a, hair: 0xcfcfcf, age: 71 }, jutt: ['jõhvikas on hapu nagu mu naine', 'kõrvale astud, saapad jäävad', 'torni on kolm korrust. lugesin', 'järveni on tükk maad. võta evesi', 'sääsed on siin kohalikud, sina mitte'] });
      const [qx, qz, qy] = teel(65); K.tegu({ id: 'naps', x: qx, z: qz, y: qy, r: 1.2, label: 'Küsi jõhvikanapsu', fn: () => { const g = K.G; joo(g, 14); g.say(taat, 'arsti vastu. ennetavalt', 2.4); if (!K.o.naps) { K.o.naps = 1; g.add(50, 'jõid rabas jõhvikanapsu'); } } });
      const [sx, sz, sy] = teel(14, 2); silt(sx, sz, sy - .1, 'MEENIKUNNO RABA\nlaudtee järveni\nära astu kõrvale', -1.2);
      tee('silt', sx - 1.1, sz, sy - .2, 'Loe silti', ['ära astu laudteelt maha', 'turvas kasvab millimeeter aastas', 'rappa jäänud saapaid ei tagastata'], 20, 'lugesid rabasilti');
      const vaba = (px, pz) => !R.ligi(px, pz, 4) && Math.hypot(px - x, pz - z) > 9 && !LAUKAD.some(([a, b, rx, rz]) => Math.hypot((px - a) / rx, (pz - b) / rz) < 1.4);
      V.manni(70, -60, -30, 40, 260, vaba); V.manni(90, -70, -400, 40, -20, vaba); V.manni(50, 0, -440, 220, -350, vaba); V.manni(40, -30, 270, 90, 390, vaba, 2.6);
    },
    tapp: []
  });
  Koht({
    id: 'meenikunno_raba_torn', nimi: 'Liipsaare vaatetorn', x: O[0] + TX, z: O[1] + TZ, a: 0, r: 55, kaugus: 420, takso: [153986, 162076, 0.0],
    valis(K) {
      const V = LounaRaba(K), { tee, pink } = V, { b, h } = V.torn(0, 0, H, 3, VIIS);
      tee('korrus1', 2.6, -1, b + h, 'Puhka korrusel', ['üks korrus tehtud', 'põlved annavad märku'], 20, 'ronisid esimesele korrusele');
      tee('korrus2', -2.6, 1, b + 2 * h, 'Vaata männilatvu', ['mänd. mänd. veel mänd', 'orav vaatab imelikult'], 30, 'vaatasid männilatvu');
      tee('vaade', -1, 1.2, b + H, 'Vaata üle raba', ['sammal silmapiirini', 'seal kaugel on järv v', 'telefonil pole levi. ilus', 'näen parklat. auto on alles'], 120, 'ronisid Liipsaare torni');
      tee('karje', 2.6, -1, b + H, 'Karju rabasse', ['EHEEEI', 'KES MU ÕLLE VÕTTIS', 'sookurg vastas. solvavalt'], 40, 'karjusid tornist', g => g.cheer?.(g.P));
      pink(0, 1.1, b + H, Math.PI);
    },
    kauge(K) { LounaRaba(K).torn(0, 0, H, 3, { ...VIIS, far: 1 }); },
    tapp: []
  });
}
