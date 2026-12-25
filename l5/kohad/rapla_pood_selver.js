// Rapla's big supermarket on Tallinna mnt (a twisted chain name): the house stays with a green sign and trolleys; inside shelves, a cold wall, fruit, a basket to fill, a till and a bottle return. Frame: the front door, +z out.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  // id, x, z, button, what is said, price
  const KAUP = [['leib', -5.5, -3.6, 'Võta leib', 'must leib. kuldaväärt', 2], ['sprot', -1.8, -5.6, 'Võta kilud', 'kilud on pidulik toit', 3], ['kurk', 2.2, -5.6, 'Võta kurk', 'krõbe. jääb krõbedaks reedeni', 1], ['vorst', 0, -10.3, 'Võta vorst', 'liha protsent on saladus', 4], ['olu', 5.6, -10.3, 'Võta kuuspakk', 'see on toiduaine', 7], ['ounad', -5.5, -8, 'Võta õunu', 'kodumaised. Poolast', 2]];
  Koht({
    id: 'rapla_pood_selver', nimi: 'Rapla suurpood', x: 3610, z: 46522.5, a: 3 * PI / 4, r: 45, kaugus: 350, etak: [6612812], jata: false, takso: [3632, 46532, 2.4], tapp: [],
    valis(K) {
      const W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, M = c => K.mat(c);
      // the house itself on the outline of the real one
      const NURK = [[71.7, -2.83], [63.78, -0.85], [67.88, 15.56], [60.25, 17.54], [56.21, 1.06], [29.7, 7.78], [22.63, -0.0], [-22.34, 0.0], [-67.74, 7.92], [-61.52, -21.92], [53.17, -50.35]], alus = Math.min(0, ...NURK.map(p => maa(...p))) - .3, sh = new T.Shape(NURK.map(p => new T.Vector2(p[0], -p[1])));
      const kylg = NURK.map((p, i) => { const q = NURK[(i + 1) % NURK.length], len = Math.hypot(q[0] - p[0], q[1] - p[1]), b = Math.atan2(p[1] - q[1], q[0] - p[0]), x = (p[0] + q[0]) / 2, z = (p[1] + q[1]) / 2; K.kastR(x, z, b, len / 2 + .05, .12, alus, 7, M(0xd8d8d2), true); return { x, z, b, len }; });
      K.mesh(new T.ShapeGeometry(sh).rotateX(-PI / 2), M(0x5a5c60), 0, 7 + .02, 0);
      for (const e of kylg) { K.kastR(e.x, e.z, e.b, e.len / 2 + .2, .22, 7 - .05, 7 + .3, M(0x5a5c60), false); let n = Math.floor(e.len / 3.4); for (let i = 0; i < n; i++) { const u = (i - (n - 1) / 2) * 3.4, x = e.x + u * Math.cos(e.b), z = e.z - u * Math.sin(e.b); if (Math.hypot(x, z) > 4.5) K.kastR(x, z, e.b, 1.1, .15, .8, 2.7, M(0x33485a), false); } }
      K.box(-4.6, 4, .1, 4.6, 6, .17, M(0x2a7a3a), false); K.silt('SÕLVER', 7.5, 1.6, { bg: '#2a7a3a', fg: '#ffffff', helk: .6 }).position.set(0, 5, .2);
      for (const [x0, x1] of [[-3.6, -1], [1, 3.6]]) K.box(x0, .1, .1, x1, 2.8, .16, M(0x33485a), false); K.box(-.95, 0, .12, .95, 2.5, .18, M(0x1c2830), false); K.box(-4, 2.95, .1, 4, 3.15, 1.6, M(0x2a7a3a), false);
      K.silt('avatud kuni\nraha lõpeb', 1.3, .7, { bg: '#f0ece0', fg: '#2a5a30' }).position.set(2, 1.6, .2);
      for (let i = 0; i < 3; i++) { const x = -3.4 - i * .5, h = maa(x, 1.2); K.asi('kary', x, 1.2, H2, { y: h }); }
      K.uks(0, .15, 0, { to: 'saal', label: 'Astu poodi', w: 1.8 });
    },
    sees: {
      saal: { h: 3.6, valgus: { taevas: 0xffffff, maa: 0x9a9a92 }, tee(K) {
        const G = () => K.G, o = K.o, M = c => K.mat(c), SE = M(0xe8e8e0), RO = M(0x2a7a3a), tegu = (id, x, z, label, fn, r = 1.4, on) => K.tegu({ id: 'selv_' + id, x, z, r, label, fn, on });
        K.pind(-7.5, -11.5, 7.5, 0, 0); K.box(-7.5, -.1, -11.5, 7.5, 0, 0, M(0xc8c4ba), false); K.box(-7.5, 3.6, -11.5, 7.5, 3.7, 0, M(0xf4f4f0), false);
        K.box(-7.7, 0, -11.7, -7.5, 3.6, .2, SE); K.box(7.5, 0, -11.7, 7.7, 3.6, .2, SE); K.box(-7.5, 0, -11.7, 7.5, 3.6, -11.5, SE); K.box(-7.5, 0, 0, 7.5, 3.6, .2, SE);
        K.box(-7.5, 2.9, -11.5, 7.5, 3.2, -11.46, RO, false); for (const x of [-7.5, 7.46]) K.box(x, 2.9, -11.5, x + .04, 3.2, 0, RO, false);
        K.box(-.9, 0, -.06, .9, 2.4, -.01, M(0x33485a), false); K.uks(0, -.1, PI, { to: null, label: 'Mine välja', w: 1.8 });
        K.asi('leivariiul', -7, -3.6, H2); K.asi('puuviljalett', -6.4, -8, H2);
        for (const x of [-3, 1]) K.asi('riiul_pood', x, -6, H2, { w: 4 }); K.asi('riiul_pood', 6.95, -5.5, -H2, { w: 4 });
        K.asi('lihalett', 0, -11, 0, { w: 3.4 }); K.asi('kylmkapp', 5.6, -11, 0, { n: 3 });
        const liha = K.inimene({ x: -2.4, z: -10.9, a: 0, nimi: 'müüja Ester', pose: 'seisab', jutt: ['viinerid on tänased. etiketi järgi', 'kas lõigun v tervelt', 'sooduskaarti on v'], look: { top: 0x2a7a3a, hair: 0xb0702a, female: 1, age: 50 } });
        const korv = () => o.korv ||= [];
        for (const [id, x, z, label, utle, hind] of KAUP) tegu(id, x, z, label, () => { const g = G(); if (korv().includes(id)) return g.say(g.P, 'see on juba korvis', 2); korv().push(id); g.fx?.('pick'); g.say(id == 'vorst' ? liha : g.P, utle, 2.4); if (korv().length == KAUP.length) g.say(g.P, 'korv täis. kassasse', 2.4); });
        // the till
        K.asi('kassalint', 4.2, -2.4, H2); K.asi('kassa', 4.2, -3.5, 0);
        const kassa = K.inimene({ x: 5.4, z: -2.4, a: -H2, nimi: 'kassapidaja Liis', pose: 'seisab', jutt: ['kilekotti soovite v', 'järgmine kassa on kinni', 'punkte koguda v'], look: { top: 0x2a7a3a, hair: 0x2a1a10, female: 1, age: 24 } });
        tegu('maksa', 3, -2.4, () => 'Maksa (' + KAUP.filter(k => korv().includes(k[0])).reduce((s, k) => s + k[5], 0) + ' €)', () => { const g = G(), l = korv(), s = KAUP.filter(k => l.includes(k[0])).reduce((q, k) => q + k[5], 0); if (!l.length) return g.say(kassa, 'korv on tühi, härra', 2.2); if (!g.maksa?.(s)) { o.korv = []; return g.say(kassa, 'raha napib. panen tagasi', 2.4); } const tais = l.length == KAUP.length; o.korv = []; g.fx?.('cash'); g.say(kassa, 'aitäh, tšekk kotis', 2.2); if (tais && !o.tais) { o.tais = 1; g.add(120, 'ostsid korvi täis'); } }, 1.4, () => korv().length > 0);
        // bottle return
        K.asi('automaat', -6.8, -.8, H2);
        tegu('taara', -5.8, -.9, 'Anna taara ära', () => { const g = G(), n = o.taara = (o.taara || 0) + 1; g.fx?.('clank'); g.say(g.P, n > 3 ? 'kott on tühi' : 'masin sõi pudeli ära', 2.2); if (n == 3) g.add(40, 'viisid taara ära'); });
        K.kobar('korv', [[2, -.6], [2.55, -.6]]);
        for (const [x, z] of [[-3, -3], [3, -8]]) K.valgus(x, 3.3, z, 0xffffff, 8, 12);
      } }
    }
  });
}
