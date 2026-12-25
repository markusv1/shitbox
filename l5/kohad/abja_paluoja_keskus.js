// Abja-Paluoja centre: the little park between the streets, the sign of the capital of Mulgimaa, a mulk in his long black coat and a stall of mulgikapsad. Frame: the middle of the park, +z south.
{
  const T = THREE, PI = Math.PI;
  Koht({
    id: 'abja_paluoja_keskus', nimi: 'Abja-Paluoja keskus', x: 37888, z: 144366, a: 0, r: 34, kaugus: 250, etak: [], jata: true, takso: [37889, 144390, 1.5], tapp: [],
    valis(K) {
      const { M, G, maa, B, kate, silt, tegu, heli, pink, puu, lill, lamp } = LounaR3k(K);
      kate(-9, -7, 9, 9, 0xa8a096); kate(-1.5, 9, 1.5, 19, 0xa8a096);
      { const y = maa(0, -4); B(-2.2, y - .3, -4.6, 2.2, y + .35, -3.4, 0x8a8478, true); B(-1.8, y + .35, -4.35, 1.8, y + 2, -3.75, 0x6e6a64, true); silt('ABJA-PALUOJA', 3.2, .5, 0, y + 1.55, -3.73, 0, '#2a2a28'); silt('MULGIMAA PEALINN', 3.2, .42, 0, y + .95, -3.73, 0, '#8a1f24'); }
      tegu('kivi', 0, -2.4, maa(0, -2.4), 'Loe kivi', ['pealinn. must-valge-punane uhkus', 'mulgid ehitasid selle vist ise', 'Tallinn värisegu'], 30, 'lugesid Mulgimaa pealinna kivi', 0, 1.5);
      for (const x of [-4, 4]) lill(x, -3.8, 1, x < 0 ? 0xc83a4a : 0xe8c030);
      for (const [x, z, a] of [[-7, 1, PI / 2], [-7, 5, PI / 2], [7, 1, -PI / 2]]) pink(x, z, a);
      for (const [x, z] of [[-13, -8], [-12, 8], [12, -8], [13, 10], [-4, -12], [6, -13]]) puu(x, z, 7);
      for (const [x, z] of [[-9.5, -6], [9.5, -6], [-2.5, 10], [2.5, 16]]) lamp(x, z);
      { const y = maa(9, 6); B(8.95, y - .3, 5.95, 9.05, y + 6, 6.05, 0xd8d8d8, true); [0x141414, 0xf4f4f0, 0xb8222a].forEach((c, i) => B(9.05, y + 5.6 - i * .3, 5.98, 10.6, y + 5.9 - i * .3, 6.02, c)); }
      { const x = 5, z = 7, y = maa(x, z); B(x - 1.4, y - .2, z - .4, x + 1.4, y + .95, z + .4, 0x8a6036, true); for (const q of [-1.3, 1.3]) B(x + q - .05, y, z - .4, x + q + .05, y + 2.3, z - .3, 0x54361f); B(x - 1.6, y + 2.3, z - .8, x + 1.6, y + 2.45, z + .6, 0x8a1f24); silt('MULGI TOIT', 2, .34, x, y + 2.15, z + .62, 0, '#f4efdc', '#8a1f24');
        K.mesh(new T.CylinderGeometry(.3, .24, .35, 10), M(0x3a3a3e), x - .6, y + 1.13, z); K.mesh(new T.CylinderGeometry(.27, .27, .03, 10), M(0xc8b878), x - .6, y + 1.31, z); for (let i = 0; i < 4; i++) K.mesh(new T.CylinderGeometry(.08, .06, .16, 8), M(0xd8c090), x + .2 + i * .24, y + 1.03, z + .05);
        const m = K.inimene({ x, z: z - 1, y: maa(x, z - 1), a: 0, nimi: 'kapsaproua Elvi', jutt: ['kapsas on kruubiga, nagu peab', 'mulk ei raiska. ka lusikat mitte', 'eile sõi üks mees kolm kausitäit'], look: { top: 0xf0ece0, woman: true, age: 63, hair: 0xd8d8d0 } });
        K.tegu({ id: 'kapsas', x: x - .6, z: z + 1.3, y, r: 1.3, label: 'Söö mulgikapsaid 3 €', fn: () => { const g = G(); if (!g.maksa(3)) return g.say(m, 'mulk võlgu ei anna'); g.fx?.('gulp'); g.varu.elu?.soo?.(20); g.say(g.P, K.pick(['PARIM KAPSAS ILMAS', 'maitseb nagu vanaema pühapäev', 'nüüd magaks ahju peal']), 2.6); if (!K.o.kapsas) { K.o.kapsas = 1; g.add(60, 'sõid Abjas mulgikapsaid'); } } });
        tegu('kama', x + .8, z + 1.3, y, 'Joo kama', ['paks nagu muda, hea nagu elu', 'lusikas jäi püsti'], 25, 'jõid Mulgimaal kama', g => g.fx?.('gulp')); }
      const mulk = K.inimene({ x: -3, z: 3, y: maa(-3, 3), a: .4, nimi: 'mulk Jaak', jutt: ['mulk on rikas, aga ei näita', 'kuub on vanaisa oma. ja nööbid', 'Viljandi on eeslinn'], look: { top: 0x17171a, age: 68, hair: 0xc8c4b8, beard: 1 } });
      K.tegu({ id: 'raha', x: -3, z: 4.4, y: maa(-3, 4.4), r: 1.3, label: 'Küsi laenu', fn: () => { const g = G(); g.say(mulk, K.pick(['ei', 'raha magab. ära ärata', 'tule heinale, siis räägime', 'mu isa ka ei andnud']), 2.6); if (!K.o.laen) { K.o.laen = 1; g.add(20, 'küsisid mulgilt laenu'); heli('sammud'); } } });
    }
  });
}
