// Tamsalu lubjapark: the two long stone ring kilns (one to climb, one to walk through), a round field kiln as a tower, the tall brick chimney and the trail board. Frame: between the kilns, x along them, +z towards Lubja tn.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, PAAS = 0xc2baa4, PEA = 0xa89e88, TUME = 0x26201c, TELL = 0x9a4c36, PUU = 0x6a5238, Y = 4, Y2 = 7;
  const korsten = K => { K.mesh(K.cyl(.9, 1.6, 30, 12), K.mat(TELL), 0, 15, -9); for (const [y, r] of [[1, 1.75], [30, 1.1], [28.4, 1.12]]) K.mesh(K.cyl(r, r, .7, 12), K.mat(0x7a3a28), 0, y, -9); K.mesh(K.cyl(.7, .7, .06, 12), K.mat(TUME), 0, 30.4, -9); };
  Koht({
    id: 'tamsalu_lubjapark', nimi: 'Tamsalu lubjapark', x: 77600, z: 27805, a: .36, r: 55, kaugus: 450, etak: [523458, 523459, 526359, 6647736], takso: [77603, 27837, 0], tapp: [],
    valis(K) {
      const M = c => K.mat(c), o = K.o, G = () => K.G, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.raam.y : 0;
      korsten(K); K.ring(0, -9, 1.7, -3, 30);
      let q = 9; const r = () => (q = q * 16807 % 2147483647) / 2147483647;
      const kivid = (x0, x1, z, s, h) => { for (let i = 0; i < (x1 - x0) * 1.6; i++) K.mesh(new T.BoxGeometry(.5 + r() * .7, .28, .06), M(r() < .5 ? 0xb0a892 : 0xd4ccb6), x0 + .6 + r() * (x1 - x0 - 1.2), .3 + r() * (h - .6), z + s * .02); };
      const kaar = (x, z, a) => { const s = new T.Shape(); s.moveTo(-1, 0); s.lineTo(1, 0); s.lineTo(1, 1.4); s.absarc(0, 1.4, 1, 0, PI, false); K.mesh(new T.ShapeGeometry(s, 6), M(TUME), x, 0, z).rotation.y = a; };
      // kiln 1: solid, round ends, stairs up to its roof
      K.box(-42, -3, -5, -13, Y, 5, M(PAAS)); for (const x of [-42, -13]) { K.mesh(K.cyl(5, 5.3, Y + 3, 16), M(PAAS), x, (Y - 3) / 2, 0); K.ring(x, 0, 5, -3, Y); }
      for (let x = -39; x <= -15; x += 4.8) for (const s of [-1, 1]) kaar(x, s * 5.03, s > 0 ? 0 : PI); kivid(-42, -13, 5, 1, Y); kivid(-42, -13, -5, -1, Y);
      K.pind(-42, -5, -13, 5, Y); K.box(-42, Y, -5, -13, Y + .02, 5, M(0x7a7a52), false);
      // the stairs: along the south side, going east
      { const x0 = -26, x1 = -17, h = x => Math.max(0, Math.min(1, (x - x0) / (x1 - x0))) * Y; K.pind(x0, 5.4, x1, 7, (x, z) => h(x));
        for (let k = 0; k < 20; k++) { const x = x0 + (x1 - x0) * (k + .5) / 20; K.box(x - .23, -1, 5.4, x + .23, h(x), 7, M(PEA), false); }
        for (let k = 1; k < 8; k++) K.takista(x0 + k * 1.12, -1, 5.35, x0 + (k + 1) * 1.12, h(x0 + k * 1.12) - .5, 5.45);
        K.pind(x1, 4.8, -14.5, 7, Y); K.box(x1, Y - .2, 5, -14.5, Y - .005, 7, M(PEA), false); K.box(-14.6, Y, 5, -14.5, Y + 1, 7, M(PUU)); K.box(x1, Y, 6.9, -14.6, Y + 1, 7, M(PUU)); K.box(-15.3, -1, 6.6, -15, Y - .2, 6.9, M(PUU)); }
      // the field kiln: a round tower reached from the roof of kiln 1
      { const x = -6, lv = K.cyl(3.4, 3.9, Y2 + 3, 14); K.mesh(lv, M(PAAS), x, (Y2 - 3) / 2, 0); K.ring(x, 0, 3.6, -3, Y2 - .3); K.mesh(K.cyl(3.55, 3.55, .5, 14), M(PEA), x, Y2 - .26, 0); kaar(x, 3.9, 0); K.mesh(K.cyl(.9, .9, .05, 12), M(TUME), x - 1, Y2 + .01, -1);
        const h = u => Y + Math.max(0, Math.min(1, (u + 15) / 6.2)) * (Y2 - Y); K.pind(-15, -1, -8.6, 1, (u, v) => h(u)); for (let k = 0; k < 15; k++) { const u = -15 + 6.2 * (k + .5) / 15; K.box(u - .22, Y - .6, -1, u + .22, h(u), 1, M(PEA), false); }
        for (const z of [-1.06, 1]) for (let k = 0; k < 5; k++) K.takista(-14 + k * 1.1, h(-14 + k * 1.1) - .3, z, -12.9 + k * 1.1, h(-12.9 + k * 1.1) + 1, z + .06);
        K.pind(-8.9, -2.3, -3.6, 2.3, Y2);
        const aed = (x0, z0, x1, z1) => { K.box(x0, Y2 + .9, z0, x1, Y2 + 1, z1, M(PUU), false); for (const [a, b] of [[x0, z0], [(x0 + x1) / 2, (z0 + z1) / 2], [x1, z1]]) K.box(a - .05, Y2, b - .05, a + .05, Y2 + .95, b + .05, M(PUU), false); K.takista(x0 - .03, Y2 - .5, z0 - .03, x1 + .03, Y2 + 1.1, z1 + .03); };
        aed(-8.9, -2.3, -3.6, -2.3); aed(-8.9, 2.3, -3.6, 2.3); aed(-3.6, -2.3, -3.6, 2.3); aed(-8.9, -2.3, -8.9, -1.1); aed(-8.9, 1.1, -8.9, 2.3); }
      // kiln 2: a vaulted passage right through it
      { for (const s of [-1, 1]) { K.box(13, -3, s * 2, 42, 3.4, s * 5.2, M(PAAS)); for (let x = 16; x <= 40; x += 4.8) kaar(x, s * 5.23, s > 0 ? 0 : PI); kivid(13, 42, s * 5.2, s, 3.4); for (let x = 17; x < 41; x += 6) kaar(x, s * 1.98, s > 0 ? PI : 0); }
        K.box(13, 3, -5.2, 42, 4.2, 5.2, M(PAAS)); K.box(13, 4.2, -5.2, 42, 4.25, 5.2, M(0x7a7a52), false); for (let x = 14; x < 42; x += 3.5) for (const s of [-1, 1]) K.mesh(new T.BoxGeometry(.6, .25, 1.5), M(TELL), x, 2.6, s * 1.55).rotation.x = s * .7;
        K.pind(12, -2, 43, 2, (x, z) => Math.max(0, maa(x, z)) + .02); K.box(13, -.5, -2, 42, .02, 2, M(0x6a6258), false); }
      // the board at the start
      { const x = 6, z = 9, y = maa(x, z); for (const u of [-1, 1]) K.box(x + u - .07, y - .4, z - .07, x + u + .07, y + 1.8, z + .07, M(PUU)); const s = K.silt('TAMSALU LUBJAPARK', 2.4, .6, { bg: '#2e5a3a', fg: '#f4ecd6' }); s.position.set(x, y + 1.45, z + .09);
        K.tegu({ id: 'tahvel', x, z: z + 1, y, label: 'Loe tahvlit', fn: () => { const g = G(), n = o.tahvel = (o.tahvel || 0) + 1; g.say(g.P, ['lupja põletati aastast 1880', 'ringahjus tuli ei kustunud', 'ahjud kinni 1980. suits ka'][(n - 1) % 3], 2.6); } }); }
      { const x = -2, z = 9, y = maa(x, z); K.box(x - 1, y + .4, z - .2, x + 1, y + .47, z + .25, M(PUU)); for (const u of [-.85, .75]) K.box(x + u, y - .3, z - .15, x + u + .1, y + .4, z + .2, M(PUU), false); K.iste(x, z, 0, { h: .47, y }); }
      K.tegu({ id: 'kaja', x: 14.5, z: 0, y: 0, label: 'Huika ahju', fn: () => { const g = G(); g.say(g.P, 'HALLOOO', 1.6); g.hiljem(1.7, () => g.say(g.P, K.pick(['...looo...looo', '...mine koju...', '...lubi otsas...']), 2.4)); if (!o.kaja) { o.kaja = 1; g.add(40, 'kaja vastas ahjust'); } } });
      K.tegu({ id: 'korsten', x: 0, z: -6.4, label: 'Vaata korstnat', fn: () => G().say(G().P, K.pick(['kael jääb kangeks', 'päkapikune. kaugelt', 'sinna otsa ei lähe. ei']), 2.4) });
      K.tegu({ id: 'tipp', x: -5, z: 0, y: Y2, label: 'Vaata ahju otsast', fn: () => { const g = G(); g.say(g.P, K.pick(['kogu Tamsalu. mõlemad majad', 'korsten ikka kõrgem', 'ahju otsas on tuuline']), 2.6); if (!o.tipp) { o.tipp = 1; g.add(90, 'ronisid lubjaahju otsa'); } } });
      K.inimene({ x: 9, z: 6, y: maa(9, 6), a: -.6, nimi: 'ahjumees Heino', pose: 'seisab', jutt: ['isa põletas lupja. mina räägin', 'trepp viib katusele', 'teisest ahjust saad läbi', 'ära kive tasku pane'], look: { top: 0x4a5a6a, hair: 0xd8d8d8, age: 74 } });
    },
    kauge(K) { K.G?.W?.ground(77600, 27805); korsten(K); for (const x of [-27.5, 27.5]) K.box(x - 17, -2, -5, x + 17, 4, 5, K.mat(PAAS), false); }, sees: {}
  });
}
