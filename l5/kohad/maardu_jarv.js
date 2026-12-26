// Maardu lake: a fishing pier out into the water, two anglers, a coffee kiosk, benches, a bathing sign. Frame: on the beach, +z out to the lake.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, LAUD = 0xa9865a, LAUD2 = 0x94744c, TU = 0x54402c, VA = 0xf0ece0;
  Koht({
    id: 'maardu_jarv', nimi: 'Maardu järv', x: 14520, z: -2795, a: .785, r: 45, kaugus: 350, takso: [14500, -2838, 1.71],
    valis(K) {
      const G = () => K.G, o = K.o, W = K.G?.W, c = x => K.mat(x), maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      const B = (x0, y0, z0, x1, y1, z1, col) => K.box(x0, y0, z0, x1, y1, z1, c(col), false);
      const silt = (t, w, h, x, y, z, a, bg, fg) => { const s = K.silt(t, w, h, { bg, fg }); s.position.set(x, y, z); s.rotation.y = a; };
      const vesi = W?.vesi?.(...K.linna(0, 30)), D = (vesi == null ? maa(0, 4) : vesi - K.g.position.y) + .3, y0 = maa(0, 2), Z0 = 2, Z1 = 34;
      // the pier: planks up from the beach and out, posts, a wider end with a rail
      const korg = (x, z) => z < 7 ? y0 + .05 + (D - y0 - .05) * Math.max(0, z - Z0) / 5 : D;
      for (let z = Z0 + .25; z < Z1; z += .5) B(-1.1, korg(0, z) - .1, z - .23, 1.1, korg(0, z), z + .23, Math.round(z * 2) % 2 ? LAUD : LAUD2);
      for (let x = -3.5; x < 3.4; x += .5) B(x + .01, D - .1, Z1, x + .49, D, Z1 + 4, Math.round(x * 2) % 2 ? LAUD : LAUD2);
      K.pind(-1.1, Z0, 1.1, 7, korg); K.pind(-1.1, 7, 1.1, Z1, D); K.pind(-3.5, Z1, 3.5, Z1 + 4, D);
      for (let z = 9; z < Z1; z += 5) for (const x of [-1.05, 1.05]) B(x - .1, D - 3, z - .1, x + .1, D + .95, z + .1, TU);
      for (const x of [-1.05, 1.05]) { B(x - .04, D + .88, 9, x + .04, D + .96, Z1, TU); K.takista(x - .06, D - 2, 7, x + .06, D + 1, Z1); }
      for (const x of [-3.45, -1.75, 0, 1.75, 3.45]) B(x - .08, D - 3, Z1 + 3.9, x + .08, D + .95, Z1 + 4.05, TU);
      for (const [x0, z0, x1, z1] of [[-3.5, Z1 + 3.9, 3.5, Z1 + 4], [-3.5, Z1, -3.42, Z1 + 4], [3.42, Z1, 3.5, Z1 + 4], [-3.5, Z1, -1.1, Z1 + .08], [1.1, Z1, 3.5, Z1 + .08]]) { B(x0, D + .88, z0, x1, D + .96, z1, TU); K.takista(x0, D - 2, z0, x1, D + 1, z1); }
      // anglers with rods and a bucket
      const onged = (x, z, a) => { const s = Math.sin(a), k = Math.cos(a), m = K.mesh(new T.CylinderGeometry(.015, .025, 2.6, 5), c(0x2a2a2e), x + s * 1.2, D + 1.3, z + k * 1.2); m.rotation.set(1.15, a, 0, 'YXZ'); B(x + s * 2.4 - .006, D - .3, z + k * 2.4 - .006, x + s * 2.4 + .006, D + 1.8, z + k * 2.4 + .006, 0xdddddd); K.mesh(new T.SphereGeometry(.07, 6, 5), c(0xe04030), x + s * 2.4, D - .25, z + k * 2.4); };
      const vello = K.inimene({ x: -2, z: Z1 + 3, y: D, a: 0, nimi: 'Vello', pose: 'seisab', jutt: ['kala teab, et on jõulud', 'kolmas tund, null kala', 'vaikselt. ahven kuuleb'], look: { age: 66, hair: 0xb8b8b0, top: 0x4a5a3a, beard: true } });
      const juri = K.inimene({ x: 2.2, z: Z1 + 3, y: D, a: .4, nimi: 'Jüri', pose: 'seisab', jutt: ['uss on parem kui sai', 'eile sain säärase. usu mind', 'naine arvab, et olen tööl'], look: { age: 51, hair: 0x4a3020, top: 0x2f4a6a } });
      onged(-2, Z1 + 3, 0); onged(2.2, Z1 + 3, .4);
      K.mesh(new T.CylinderGeometry(.2, .16, .35, 10), c(0x8a9096), 0, D + .18, Z1 + 3.3);
      K.tegu({ id: 'amber', x: 0, z: Z1 + 2.6, y: D, r: 1, label: 'Piilu ämbrisse', fn() { const g = G(); g.say(vello, K.pick(['ära vaata, häbeneb', 'üks kiisk. õhtusöök kuuele', 'seal on vesi. hea vesi']), 2.6); if (!o.amber) { o.amber = 1; g.add(20, 'piilusid kalameeste ämbrit'); } } });
      K.tegu({ id: 'ong', x: 2.6, z: Z1 + 1.2, y: D, r: 1.3, label: 'Viska õng vette', fn() { const g = G(), n = o.ong = (o.ong || 0) + 1; g.say(g.P, 'ootan', 1.4); g.hiljem(1.6, () => { g.say(g.P, ['kiisk. pisike aga vihane', 'saabas. number 43', 'konks tühi, hing ka', 'PÄRIS AHVEN', 'kellegi mobiil. helistab'][(n - 1) % 5], 2.6); if (n == 4) g.add(100, 'püüdsid Maardu järvest ahvena'); }); } });
      // coffee kiosk on the shore
      { const x = -9, z = -2, y = maa(x, z), P = z => 2 * -2 - z, Q = (x0, y0, z0, x1, y1, z1, col) => B(x0, y0, P(z0), x1, y1, P(z1), col);
        Q(x - 1.5, y - .3, z - 1.2, x + 1.5, y + 1.05, z + .4, 0x2f6a7a); K.takista(x - 1.5, y - .5, P(z + .45), x + 1.5, y + 1.1, P(z - 1.3));
        Q(x - 1.6, y + 1.05, z - 1.3, x + 1.6, y + 1.14, z + .6, VA); Q(x - 1.5, y, z - 1.3, x + 1.5, y + 2.4, z - 1.2, 0x2f6a7a); for (const s of [-1.45, 1.45]) Q(x + s - .05, y + 1.1, z - 1.2, x + s + .05, y + 2.4, z + .4, 0x2f6a7a);
        Q(x - 1.8, y + 2.4, z - 1.5, x + 1.8, y + 2.55, z + .9, 0xc0463a);
        for (const [dx, col] of [[-.8, 0xf2efe4], [-.55, 0xf2efe4], [.7, 0xc89a50], [.95, 0x6a3a22]]) K.mesh(new T.CylinderGeometry(.07, .06, .18, 8), c(col), x + dx, y + 1.23, P(z + .25));
        silt('JÄRVE KOHV', 2.4, .36, x, y + 2.8, P(z + .9), PI, '#f0ece0', '#7a2f28');
        const m = K.inimene({ x, z: P(z - .5), y, a: PI, nimi: 'Sirje', pose: 'seisab', jutt: ['termos on suurem kui järv', 'kalamehed võtavad võlgu', 'suvel on siin järjekord'], look: { age: 58, woman: true, hair: 0x8a4a2a, top: 0xc8a23c } });
        for (const [id, dx, label, hind, utle] of [['kohv', -.8, 'Osta kohv', 2, 'kuum. sõrmed ärkasid'], ['pirukas', .8, 'Osta pirukas', 1, 'lihapirukas. vist liha']]) K.tegu({ id, x: x + dx, z: P(z + 1.2), y: maa(x + dx, P(z + 1.2)), r: 1, label: `${label} (${hind} €)`, fn() { const g = G(); if (!g.maksa(hind)) return g.say(m, 'enne raha', 2.2); g.fx('gulp'); g.say(g.P, utle, 2.4); if (!o[id]) { o[id] = 1; g.add(25, 'käisid järve kioskis'); } } }); }
      // benches looking at the water
      for (const x of [-5, 6]) { const z = -1, y = maa(x, z); B(x - .9, y + .39, z - .23, x + .9, y + .46, z + .23, LAUD); B(x - .9, y + .62, z - .3, x + .9, y + .95, z - .23, LAUD); for (const s of [-.75, .75]) B(x + s - .05, y - .2, z - .25, x + s + .05, y + .62, z + .15, 0x33363b); K.takista(x - .9, y - .3, z - .3, x + .9, y + .45, z + .2); K.iste(x, z, 0, { h: .46, y }); }
      // sign about swimming
      { const x = 4.5, z = 1.5, y = maa(x, z); B(x - .06, y - .3, z - .06, x + .06, y + 1.8, z + .06, TU); K.takista(x - .1, y, z - .1, x + .1, y + 1.8, z + .1); silt('UJUMISKOHT\nvesi +3', 1.3, .6, x, y + 1.9, z + .09, 0, '#2a5a9a', '#ffffff'); B(x - .68, y + 1.57, z - .02, x + .68, y + 2.23, z + .08, VA);
        K.tegu({ id: 'vesi', x, z: z + 1, y, r: 1.2, label: 'Katsu vett', fn() { const g = G(); g.say(g.P, K.pick(['KÜLM', 'varvas ütles ei', 'Kak käiks. mina mitte']), 2.4); if (!o.vesi) { o.vesi = 1; g.add(30, 'katsusid Maardu järve'); } } }); }
    }
  });
}
