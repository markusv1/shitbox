// Avinurme kirik (1909): long fieldstone nave with red brick corners and arches, a heavy west tower with a tent spire; a cooper shows his barrels by the door. Frame: +z west (the tower), +x south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, PU = 0xa4503a, KA = 0x5c3a34, KU = 0xd8b040;
  Koht({
    id: 'avinurme_kirik', nimi: 'Avinurme kirik', x: 122658, z: 46077.3, a: -1.547, r: 30, kaugus: 600, etak: [321801], takso: [122628, 46019, 0.0], tapp: [],
    kauge(K) { const c = K.mat; K.box(-9, -2, -16.5, 9, 9, 13, c(0x928a80), false); K.box(-3.7, -2, 11, 3.7, 23, 18.5, c(0x928a80), false); K.mesh(new T.ConeGeometry(4.8, 11.5, 4), c(KA), 0, 28.7, 14.8).rotation.y = PI / 4; },
    valis(K) {
      const q = LounaR3q(K), { M, G, maa, B, katus, aken, uks, mur, viil, rist, tipp, tugi, ust, aste, tegu, pink, puu, silt, heli } = q, KV = q.maakivi(), y0 = maa(0, 20);
      mur(-9, -16.5, 9, 13, -3, 9, KV); katus(-9, -16.5, 9, 13, 8.95, 6.6, KA, 0x928a80, .5); viil(-9.02, -16.52, 9.02, 13.02, 9, 6.55, KV);
      for (const s of [-1, 1]) { mur(Math.min(s * 3.6, s * 7), 13, Math.max(s * 3.6, s * 7), 17, -3, 6, KV); katus(Math.min(s * 3.6, s * 7.2), 12.9, Math.max(s * 3.6, s * 7.2), 17.2, 5.95, 2, KA, null, .2); aken(s * 5.3, 17, 2, 1.1, 2.7, 0, { raam: PU }); }
      mur(-3.7, 11.1, 3.7, 18.5, -3, 23, KV);
      for (const y of [10.5, 16.4, 22.6]) B(-3.95, y, 10.85, 3.95, y + .35, 18.75, PU);
      B(-9.2, 8.6, -16.7, 9.2, 8.95, 11, PU);
      for (const [x, z] of [[-9, -16.5], [9, -16.5], [-9, 13], [9, 13]]) for (let i = 0; i < 14; i++) B(x - (i % 2 ? .45 : .25), i * .62, z - (i % 2 ? .25 : .45), x + (i % 2 ? .45 : .25), i * .62 + .5, z + (i % 2 ? .25 : .45), PU);
      for (const x of [-3.7, 3.7]) for (let i = 0; i < 36; i++) B(x - .22, i * .62, 18.3 - (i % 2 ? .2 : 0), x + .22, i * .62 + .5, 18.62, PU);
      for (const s of [-1, 1]) { for (const z of [-12.6, -7.4, -2.2, 3, 8.2]) aken(s * 9, z, 2.2, 1.5, 5, s * H2, { raam: PU }); for (const z of [-10, -4.8, .4, 5.6]) tugi(s * 9, z, s * H2, 7, { m: 0x8d8880, ra: PU }); }
      for (const x of [-4.6, 0, 4.6]) aken(x, -16.5, x ? 2.4 : 3, x ? 1.4 : 1.8, x ? 4.4 : 5.8, PI, { raam: PU });
      aken(0, -16.5, 10.4, 1.6, 2.6, PI, { raam: PU, ymar: 1 });
      for (const [x, z, a] of [[0, 18.5, 0], [-3.7, 14.8, -H2], [3.7, 14.8, H2], [0, 11.1, PI]]) { for (const d of [-1.2, 1.2]) aken(x + Math.cos(a) * d, z - Math.sin(a) * d, 17.6, 1.5, 4.2, a, { raam: PU, klaas: 0x2a2420 }); const g = (r, c, d) => { const m = K.mesh(new T.CircleGeometry(r, 16), M(c), x + Math.sin(a) * d, 13.6, z + Math.cos(a) * d); m.rotation.y = a; }; g(1.15, PU, .04); g(.9, 0xf0ece0, .05); K.kastR(x + Math.sin(a) * .08, z + Math.cos(a) * .08, a, .04, .01, 13.6, 14.3, M(0x26282c), false); }
      aken(0, 18.5, 6, 2, 3.6, 0, { raam: PU });
      tipp(0, 14.8, 22.95, 3.95, 11.4, KA, { rist: 2.2 });
      rist(0, 15.5, -16.5, 1.6); uks(0, 18.5, 0, y0, 2.4, 3.7, { raam: PU }); aste(0, 18.55, 0, 3.4, y0);
      silt('AVINURME KIRIK 1909', 3.4, .4, 0, y0 + 4.9, 18.62, 0, '#e8e0d0', '#3a2a20');
      ust('uks', 0, 18.9, 0, ['kaja tuli tagasi', 'lukus. kellal on oma aeg', 'koputasin viisakalt. igaks juhuks'], 'koputasid Avinurme kiriku uksele');
      const tx = 6.5, tz = 21.5, ty = maa(tx, tz), m = K.inimene({ x: tx, z: tz, y: ty, a: -.5, nimi: 'tünnimeister Endel', jutt: ['hea tünn ei leki. halb juba õpetab', 'siin teevad kõik midagi puust', 'kiriku ehitas kivi, leiva tõi tünn', 'kapsatünn v õlletünn v. vali'], look: { top: 0x6a4a2e, age: 67, hair: 0xbcb6aa } });
      for (const [x, z] of [[8.4, 20.8], [9.2, 22.2], [8.3, 23.4]]) K.asi('tynn', x, z, 0, { y: maa(x, z) });
      K.tegu({ id: 'tynnid', x: 5.6, z: 22.8, y: maa(5.6, 22.8), r: 1.3, label: 'Küsi tünni kohta', fn: () => { const g = G(); g.say(m, K.pick(['kadakas lõhnab, tamm kestab', 'vits peale ja haamriga. niimoodi', 'su Opelisse mahub kaks. proovisin silmaga']), 2.8); if (!K.o.tynn) { K.o.tynn = 1; g.add(30, 'kuulasid tünnimeistrit'); } } });
      tegu('koputa', 7.2, 19.8, maa(7.2, 19.8), 'Koputa tünni', ['kõmm. tühi', 'kostab nagu trumm', 'see vastas peaaegu'], 15, 'koputasid tünni', () => heli('kolks'), 1.2);
      tegu('torn', -4.5, 25, maa(-4.5, 25), 'Vaata torni', ['kael jäi kangeks', 'maakivi ja punane tellis. ilus', 'kell näitab kella'], 15, 'vaatasid Avinurme torni', 0, 1.6);
      tegu('kivi', -10.4, 2.2, maa(-10.4, 2.2), 'Silita maakivi', ['jahe ja kare', 'keegi on selle käsitsi kohale tassinud', 'hea kivi'], 15, 'silitasid kirikumüüri');
      pink(-6, 23, 0); pink(-9, 23, 0);
      for (const [x, z] of [[-14, -10], [-14, 4], [13, -13], [14, -1], [-13, 20], [14, 14]]) puu(x, z, 9);
    }
  });
}
