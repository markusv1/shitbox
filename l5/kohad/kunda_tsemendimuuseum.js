// Kunda cement museum in the old factory office: a brick chimney stump, a tipping wagon and sacks outside; inside the story of the cement town (a model with chimneys, clinker in a case) and a back room with a mixer for making concrete. Frame: the house door, +z out of the house.
{
  const T = THREE, PI = Math.PI;
  const silt = (K, t, w, h, x, y, z, ry, o) => { const m = K.silt(t, w, h, o); m.position.set(x, y, z); m.rotation.y = ry || 0; return m; };
  const tuba = (K, x0, z0, x1, z1, h, sein, porand) => { const M = c => K.mat(c); K.pind(x0, z0, x1, z1, 0); K.box(x0, -.2, z0, x1, 0, z1, M(porand), false); K.box(x0, h, z0, x1, h + .15, z1, M(0xe8e4da), false); K.box(x0 - .2, 0, z0 - .2, x1 + .2, h, z0, M(sein)); K.box(x0 - .2, 0, z1, x1 + .2, h, z1 + .2, M(sein)); K.box(x0 - .2, 0, z0, x0, h, z1, M(sein)); K.box(x1, 0, z0, x1 + .2, h, z1, M(sein)); };
  const uks = (K, x, z) => K.box(x - .7, 0, z - .015, x + .7, 2.3, z + .015, K.mat(0x7a4a2a), false);
  const kott = (K, x, y, z) => { K.box(x - .34, y, z - .22, x + .34, y + .2, z + .22, K.mat(0xb8a888), false); K.box(x - .2, y + .2, z - .1, x + .2, y + .205, z + .1, K.mat(0x8a3a2a), false); };
  Koht({
    id: 'kunda_tsemendimuuseum', nimi: 'Kunda tsemendimuuseum', x: 101615, z: -10613.1, a: 4.503, r: 35, kaugus: 500, jata: true, takso: [101611, -10616, -0.45],
    valis(K) {
      const G = () => K.G, maa = (x, z) => G()?.W?.ground ? G().W.ground(...K.linna(x, z)) - K.g.position.y : 0, M = c => K.mat(c), cyl = (r0, r1, h, n, c, x, y, z) => K.mesh(new T.CylinderGeometry(r1, r0, h, n), M(c), x, y + h / 2, z);
      silt(K, 'TSEMENDIMUUSEUM', 4.4, .55, 0, 2.95, .14, 0, { bg: '#4a4a4c', fg: '#f0ece0' });
      // the old chimney stump in front, beside the door
      { const x = -6.3, z = .9, h = maa(x, z); cyl(1.05, .95, 1, 10, 0x6a6660, x, h - .2, z); cyl(.8, .55, 8, 10, 0x9a4a36, x, h + .8, z); for (const y of [3, 5.5, 8.4]) cyl(.86 - y * .03, .86 - y * .03, .18, 10, 0x55504a, x, h + y, z); cyl(.62, .66, .5, 10, 0x2a2624, x, h + 8.8, z); K.ring(x, z, 1.05, h - 1, h + 9);
        K.tegu({ id: 'korsten', x: -4.6, z: 1.8, y: h, r: 1.6, label: 'Vaata korstnat', fn: () => { const g = G(); g.say(g.P, K.pick(['vanasti tossas, nüüd puhkab', 'sellest sai terve linn halliks', 'kõrge ta pole, aga vana']), 2.6); } }); }
      // tipping wagon on a bit of rail, millstone and sacks
      { const x = 5, z = .9, h = maa(x, z); for (const d of [-.4, .4]) K.box(x - 1.8, h, z + d - .04, x + 1.8, h + .08, z + d + .04, M(0x5a4a40), false); for (let i = -3; i <= 3; i++) K.box(x + i * .55 - .09, h, z - .6, x + i * .55 + .09, h + .05, z + .6, M(0x6a5038), false);
        for (const a of [-.45, .45]) for (const b of [-.4, .4]) { const q = cyl(.2, .2, .1, 10, 0x2a2a2c, x + a, h + .23, z + b); q.rotation.x = PI / 2; q.position.y = h + .28; } K.box(x - .75, h + .45, z - .5, x + .75, h + 1.15, z + .5, M(0x5a5e62), false); K.box(x - .65, h + 1.15, z - .4, x + .65, h + 1.3, z + .4, M(0xb0aca2), false); K.takista(x - .8, h, z - .6, x + .8, h + 1.3, z + .6);
        K.tegu({ id: 'vagonett', x: x, z: z + 1.3, y: h, r: 1.2, label: 'Lükka vagonetti', fn: () => { const g = G(); g.fx?.('pick'); g.say(g.P, K.pick(['ei liigu. roostes nagu opel', 'see on siin lõpp-peatus', 'selg ütles aitäh']), 2.4); } });
        const s = maa(2.4, .5); for (const [a, b] of [[0, 0], [.75, 0], [.35, .2]]) kott(K, 2.2 + a, s + b, .5); K.takista(1.85, s, .25, 3.3, s + .4, .75); }
      K.uks(0, .2, 0, { to: 'saal', label: 'Mine muuseumi', w: 1.6 });
    },
    sees: {
      saal: { h: 3.6, valgus: { taevas: 0xfff4e0, maa: 0x8a8070 }, tee(K) {
        const G = () => K.G, M = c => K.mat(c), o = K.o; tuba(K, -6.4, -14, 6.4, -.4, 3.6, 0xc9c2b0, 0x8a6a48); uks(K, 0, -.42); uks(K, 0, -13.98);
        // the model of the town on a table
        K.box(-1.6, 0, -8.4, 1.6, .85, -6, M(0x5a3a26)); K.box(-1.55, .85, -8.35, 1.55, .9, -6.05, M(0x8a9a70), false); K.box(-1.55, .9, -6.5, 1.55, .91, -6.1, M(0x5a8ab0), false);
        for (const [x, z, w, h] of [[-.9, -7.6, .5, .3], [-.1, -7.9, .4, .2], [.7, -7.3, .7, .25], [-.4, -6.9, .25, .15], [1.1, -8, .3, .18]]) { K.box(x - w / 2, .9, z - .2, x + w / 2, .9 + h, z + .2, M(0xb8b4aa), false); K.box(x - w / 2, .9 + h, z - .22, x + w / 2, .94 + h, z + .22, M(0x8a4438), false); }
        for (const [x, z, h] of [[-.9, -7.9, .8], [.45, -7.6, 1], [.95, -7.6, .7]]) { K.mesh(new T.CylinderGeometry(.045, .065, h, 8), M(0x9a4a36), x, .9 + h / 2, z); }
        K.tegu({ id: 'makett', x: 0, z: -5.2, r: 1.3, label: 'Vaata maketti', fn: () => { const g = G(); g.say(g.P, K.pick(['väiksed korstnad, suur toss', 'meie maja siin pole', 'kolm korstent, ükski ei tossa', 'liiga puhas, pole päris']), 2.6); } });
        // the timeline on the wall
        silt(K, '1870 esimene tsement\nsiis palju tolmu\nnüüd filter peal', 4.2, 1.5, -6.38, 1.9, -7, PI / 2, { bg: '#e8e2d0', fg: '#3a2a1c' });
        // clinker in a glass case, sacks, a bench
        K.box(4.6, 0, -9.6, 5.6, .9, -7.6, M(0x3a3430)); for (let i = 0; i < 9; i++) K.mesh(new T.IcosahedronGeometry(.1 + (i % 3) * .025, 0), M([0x4a4a48, 0x6a675e, 0x3a3c3a][i % 3]), 4.85 + (i % 3) * .25, 1, -9.35 + (i / 3 | 0) * .7);
        K.tegu({ id: 'klinker', x: 3.8, z: -8.6, r: 1.2, label: 'Katsu klinkrit', fn: () => { const g = G(); g.fx?.('pick'); g.say(g.P, K.pick(['kare. nagu mu kand', 'ära hamba alla pane', 'sellest tehakse kõnniteid']), 2.4); } });
        for (const [x, y, z] of [[5.5, 0, -12.8], [5.5, .2, -12.8], [4.7, 0, -12.9], [5.6, 0, -12.1]]) kott(K, x, y, z); K.takista(4.3, 0, -13.2, 6, .4, -11.8);
        K.box(-4.4, .4, -13.6, -2, .47, -13, M(0x8a6a48), false); for (const x of [-4.3, -2.2]) K.box(x, 0, -13.5, x + .1, .4, -13.1, M(0x3a3430), false); K.takista(-4.4, 0, -13.6, -2, .45, -13); K.iste(-3.2, -13.3, 0, { h: .46 });
        const tadi = K.inimene({ x: -3.6, z: -3, a: 1.2, nimi: 'muuseumitädi Helgi', pose: 'seisab', jutt: ['pilet euro, lugu tasuta', 'mu isa tegi 30 aastat tsementi', 'vanasti oli katus ka tsemendist, iseenesest', 'taga saad ise segada'], look: { age: 66, hair: 0xd8d4cc, top: 0x6a3a4a } });
        K.tegu({ id: 'pilet', x: -3, z: -2.2, r: 1.1, label: 'Osta pilet (1 €)', fn: () => { const g = G(); if (o.pilet) return g.say(tadi, 'sul juba on', 2); if (!g.maksa(1)) return g.say(tadi, 'võlgu vaata', 2.2); o.pilet = 1; g.say(tadi, 'ära näpi. no natuke võib', 2.4); g.add(40, 'käisid tsemendimuuseumis'); } });
        K.valgus(0, 3.2, -4, 0xfff0d8, 6, 9); K.valgus(0, 3.2, -10, 0xfff0d8, 6, 9);
        K.uks(0, -.4, PI, { to: null, label: 'Mine välja', w: 1.6 }); K.uks(0, -14, 0, { to: 'toa', label: 'Mine segamistuppa', w: 1.6 });
      } },
      toa: { h: 3.4, valgus: { taevas: 0xf0f0f0, maa: 0x707070 }, tee(K) {
        const G = () => K.G, M = c => K.mat(c), o = K.o; tuba(K, -5, -24, 5, -14.4, 3.4, 0xa8a8a2, 0x77756e); uks(K, 0, -14.42);
        // the mixer
        const trummel = new T.Group(), lisa = (g, c, y) => { const q = K.mesh(g, M(c), 0, y, 0); trummel.add(q); };
        lisa(new T.CylinderGeometry(.55, .38, .7, 10, 1, true), 0xd86a20, .12); lisa(new T.CylinderGeometry(.38, .38, .06, 10), 0xa84a18, -.24); lisa(new T.CylinderGeometry(.42, .55, .3, 10, 1, true), 0xd86a20, .6); lisa(new T.CircleGeometry(.44, 10).rotateX(-PI / 2), 0x8a8880, .5); lisa(new T.BoxGeometry(.1, .4, .05).translate(.54, 0, 0), 0x2a2a2c, .1);
        const alus = new T.Group(); alus.position.set(0, 1.1, -20); alus.rotation.z = .5; alus.add(trummel); K.g.add(alus); K.lahti(alus);
        for (const x of [-.6, .6]) K.box(x - .05, 0, -20.3, x + .05, 1, -19.7, M(0x3a3a3c), false); K.takista(-.75, 0, -20.6, .75, 1.6, -19.4);
        // sand heap, bench with the moulds, sacks
        K.mesh(new T.ConeGeometry(1.1, .8, 10), M(0xc8a868), -3.4, .4, -21.8); K.ring(-3.4, -21.8, .9, 0, .8);
        K.box(2.6, 0, -22.6, 4.4, .8, -21.4, M(0x6a5038)); for (const x of [2.9, 3.6]) K.box(x, .8, -22.2, x + .5, .86, -21.9, M(0x3a2a1c), false);
        for (const [x, y] of [[-4.2, 0], [-4.2, .2], [-3.4, 0]]) kott(K, x, y, -15.6); K.takista(-4.6, 0, -15.9, -3, .4, -15.3);
        const tellis = [2.9, 3.6].map(x => { const q = K.mesh(new T.BoxGeometry(.46, .14, .26), M(0xa8a69e), x + .25, .93, -22.05); K.lahti(q); q.visible = false; return q; });
        let keerleb = 0; K.tick(dt => { if (keerleb > 0) { keerleb -= dt; trummel.rotation.y += dt * 3; } });
        const meister = K.inimene({ x: -2.2, z: -18.6, a: 1.3, nimi: 'meister Ants', pose: 'seisab', jutt: ['üks tsementi, kolm liiva', 'vett vähem, juttu ka', 'segada oskab igaüks, lõpuni mitte', 'mu garaaž seisab veel'], look: { age: 57, hair: 0x888078, top: 0x3a5a8a, beard: true } });
        K.tegu({ id: 'sega', x: 0, z: -18.6, r: 1.3, label: 'Sega betooni', fn: () => { const g = G(); if (keerleb > 0) return g.say(g.P, 'juba keerleb', 1.6); keerleb = 5; o.segatud = 1; g.fx?.('pick'); g.say(meister, K.pick(['nii, keerab', 'kuula, kuidas laulab', 'ära labidat sisse jäta']), 2.6); } });
        K.tegu({ id: 'vala', x: 3.5, z: -20.6, r: 1.3, label: 'Vala kivi', fn: () => { const g = G(); if (!o.segatud) return g.say(meister, 'enne sega', 2); o.segatud = 0; const i = (o.kive || 0) % 2; tellis[i].visible = true; o.kive = (o.kive || 0) + 1; g.say(g.P, o.kive > 2 ? 'varsti on terve maja' : 'MINU ENDA KIVI', 2.4); if (o.kive == 1) g.add(80, 'valasid oma betoonkivi'); } });
        for (let i = 0; i < Math.min(2, o.kive || 0); i++) tellis[i].visible = true;
        K.valgus(0, 3, -19, 0xfff0d8, 8, 10);
        K.uks(0, -14.4, PI, { to: 'saal', label: 'Mine tagasi', w: 1.6 });
      } }
    }, tapp: []
  });
}
