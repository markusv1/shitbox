// Rakvere pubi on Lai tn: the outside stays, a lit sign, two tables and a chalk board; inside a bar, a crime-book corner, a story chair and a dart board. Frame: the door of the real house, +z out to the street.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const LOOD = ['ükskord varastati vorst. süüdlane oli koer', 'mees läks õlle järele. tuli tagasi teisipäeval', 'linnuses kolistab öösel. see on koristaja', 'üks tüüp jõi viisteist õlut. numbrit ta ei mäleta', 'tarvas vaatas mulle otsa. sestpeale olen kaine. vahel'];
  const RAAMAT = ['süüdlane on aednik. jälle', 'viimane leht on puudu', 'keegi on siia kirjutanud: kokk tegi', 'detektiiv joob rohkem kui loeb', 'laip leiti sahvrist. moosi kõrvalt'];
  Koht({
    id: 'rakvere_pubi', nimi: 'Pubi Kriminull', x: 92267.2, z: 6675.9, a: -1.012, r: 16, kaugus: 250, etak: [436196], jata: false, takso: [92245, 6668, 0], tapp: [],
    valis(K) {
      const W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, M = c => K.mat(c);
      // the house itself on the outline of the real one
      const NURK = [[6.87, -11.74], [7.02, -0.09], [-6.96, 0.01], [-7.24, -17.85], [1.08, -17.96], [1.3, -11.69]], alus = Math.min(0, ...NURK.map(p => maa(...p))) - .3, sh = new T.Shape(NURK.map(p => new T.Vector2(p[0], -p[1])));
      const kylg = NURK.map((p, i) => { const q = NURK[(i + 1) % NURK.length], len = Math.hypot(q[0] - p[0], q[1] - p[1]), b = Math.atan2(p[1] - q[1], q[0] - p[0]), x = (p[0] + q[0]) / 2, z = (p[1] + q[1]) / 2; K.kastR(x, z, b, len / 2 + .05, .12, alus, 4.4, M(0x8a4a3a), true); return { x, z, b, len }; });
      K.mesh(new T.ShapeGeometry(sh).rotateX(-PI / 2), M(0x2a2624), 0, 4.4 + .02, 0);
      for (const e of kylg) { K.kastR(e.x, e.z, e.b, e.len / 2 + .2, .22, 4.4 - .05, 4.4 + .3, M(0x2a2624), false); let n = Math.floor(e.len / 3.4); for (let i = 0; i < n; i++) { const u = (i - (n - 1) / 2) * 3.4, x = e.x + u * Math.cos(e.b), z = e.z - u * Math.sin(e.b); if (Math.hypot(x, z) > 1.9) K.kastR(x, z, e.b, 1.1, .15, .8, 2.7, M(0x33485a), false); } }
      K.box(-.8, 0, .1, .8, 2.45, .16, M(0xd8cba8), false); K.box(-.65, 0, .14, .65, 2.3, .19, M(0x2a1a14), false);
      K.silt('PUBI KRIMINULL', 4.2, .8, { bg: '#1c1614', fg: '#f0c850', helk: .6 }).position.set(0, 3.4, .2);
      for (const x of [-4, 4]) { const h = maa(x, 1.7); K.asi('laud_baar', x, 1.7, 0, { y: h }); for (const s of [-1, 1]) { K.asi('baaripukk', x + s * .8, 1.7, 0, { y: h }); K.iste(x + s * .8, 1.7, -s * H2, { h: .75, y: h }); } }
      { const h = maa(1.9, .8); K.box(1.55, h, .7, 2.25, h + 1.1, .78, M(0x5a3a22)); K.silt('ÕLU\nJA LUGU', .6, .8, { bg: '#1e2a24', fg: '#e8e4d8' }).position.set(1.9, h + .65, .8); }
      K.uks(0, .15, 0, { to: 'baar', label: 'Astu pubisse', w: 1.4 });
    },
    sees: {
      baar: { h: 3.1, valgus: { taevas: 0xffd9a8, maa: 0x5a3a28 }, tee(K) {
        const G = () => K.G, o = K.o, M = c => K.mat(c), SE = M(0x6e3328), PU = M(0x4a2e1c), tegu = (id, x, z, label, fn, r = 1.4) => K.tegu({ id: 'rkpubi_' + id, x, z, r, label, fn });
        K.pind(-5, -8, 5, 0, 0); K.box(-5, -.1, -8, 5, 0, 0, M(0x7a5a3a), false); K.box(-5, 3.1, -8, 5, 3.2, 0, M(0x3a2a20), false);
        K.box(-5.2, 0, -8.2, -5, 3.1, .2, SE); K.box(5, 0, -8.2, 5.2, 3.1, .2, SE); K.box(-5, 0, -8.2, 5, 3.1, -8, SE); K.box(-5, 0, 0, 5, 3.1, .2, SE);
        for (const x of [-5, 4.96]) K.box(x, 0, -8, x + .04, 1.1, 0, PU, false);
        K.box(-.65, 0, -.06, .65, 2.25, -.01, M(0x35251a), false); K.uks(0, -.1, PI, { to: null, label: 'Mine välja', w: 1.3 });
        // the bar
        K.asi('baarilett', .4, -6.3, 0, { w: 4.4 }); K.asi('pudeliriiul', .4, -7.75, 0, { w: 4 }); K.asi('olletapp', -.6, -6.3, 0, { y: 1.1, n: 3 });
        for (const x of [-.8, .4, 1.6]) { K.asi('baaripukk', x, -5.6); K.iste(x, -5.6, PI, { h: .75 }); }
        const ott = K.inimene({ x: 1.2, z: -7, a: 0, nimi: 'baarmen Ott', pose: 'seisab', jutt: ['õlu on külm, lugu on soe', 'siin ei küsita alibit', 'võlga kirja ei pane, kirjanik olen ise', 'kriminaalne hind: kolm eurot'], look: { top: 0x1c1c22, hair: 0x5a3a1a, age: 41 } });
        tegu('olu', -.6, -5, 'Osta õlu (3 €)', () => { const g = G(); if (g.P.drink || g.S.hand) return g.say(ott, 'joo enne see ära', 2); if (!g.maksa?.(3)) return g.say(ott, 'raha enne, lugu pärast', 2.2); g.take('beer'); g.say(ott, K.pick(['vahu eest ei küsi', 'terviseks', 'ära ümber aja']), 2.2); });
        // the story chair
        K.asi('tugitool', -3.6, -6.6, .7); const vana = K.inimene({ x: -2.4, z: -6.9, a: .3, nimi: 'vana Juhan', pose: 'seisab', jutt: ['istu, ma räägin', 'see juhtus päriselt. peaaegu', 'õlu teeb mälu paremaks'], look: { top: 0x4a5a3a, hair: 0xd8d8d8, age: 74, glasses: 1 } });
        tegu('lugu', -2.6, -5.6, 'Kuula lugu', () => { const g = G(), n = o.lugu = (o.lugu || 0) + 1; g.say(vana, LOOD[(n - 1) % LOOD.length], 3.4); if (n == 3) g.add(90, 'kuulasid kolm lugu ära'); });
        // the crime shelf
        for (let j = 0; j < 4; j++) { K.box(-5, .5 + j * .45, -3.8, -4.7, .54 + j * .45, -1.6, PU, false); for (let i = 0; i < 12; i++) K.box(-4.98, .54 + j * .45, -3.75 + i * .18, -4.75, .8 + (i * 7 + j * 3) % 5 * .03 + j * .45, -3.62 + i * .18, M([0x8a2a24, 0x1c1c22, 0xc8a030, 0x2a4a6a][(i + j) % 4]), false); }
        K.takista(-5, 0, -3.8, -4.7, 2.2, -1.6);
        tegu('raamat', -4, -2.7, 'Sirvi krimkat', () => { const g = G(), n = o.raamat = (o.raamat || 0) + 1; g.fx?.('paper'); g.say(g.P, RAAMAT[(n - 1) % RAAMAT.length], 3); if (n == 2) g.add(50, 'lahendasid mõrva'); });
        // darts on the right wall
        for (const [r, c, d] of [[.34, 0x1c1c20, 4.97], [.25, 0xe8e0c8, 4.955], [.16, 0x8a2a24, 4.94], [.05, 0x2e7a3a, 4.925]]) K.mesh(new T.CylinderGeometry(r, r, .02, 16), M(c), d, 1.7, -3).rotation.z = H2;
        tegu('nool', 3, -3, 'Viska noolt', () => { const g = G(), n = o.nool = (o.nool || 0) + 1, p = g.pick([0, 1, 5, 20, 20, 25, 50]); g.fx?.('swing'); g.say(g.P, p == 50 ? 'TÄPPI' : p ? p + ' punkti. peaaegu' : 'tabasin seina', 2.2); if (p == 50 && !o.tapp) { o.tapp = 1; g.add(100, 'viskasid täppi'); } });
        for (const [x, z] of [[-2, -2.6], [2.2, -1.9]]) { K.asi('laud_baar', x, z); for (const s of [-1, 1]) if (x < 0 || s < 0) { K.asi('baaripukk', x + s * .8, z); K.iste(x + s * .8, z, -s * H2, { h: .75 }); } }
        K.asi('tool', 3, -1.9, -H2);
        K.inimene({ x: 3, z: -1.9, y: .38, a: -H2, nimi: 'Tiiu', pose: 'istub', jutt: ['mu mees on siin kadunud tunnistaja', 'sõber, su nina on punane', 'kes viimati lahkus, see maksab'], look: { top: 0x6a2a4a, hair: 0xb88a4a, female: 1, age: 52 } });
        K.valgus(0, 2.7, -6, 0xffc070, 7, 9); K.valgus(0, 2.8, -2.5, 0xffd8a0, 6, 9);
      } }
    }
  });
}
