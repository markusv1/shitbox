// Neeruti mäed: the start of the hiking trail among the eskers and lakes: trail board, a lean-to with a fire, the Kalevipoeg stone, a lookout deck and three stamp posts to walk to. Frame: the trail head, +z south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, PUU = 0x7a5a38, TUME = 0x54381e;
  Koht({
    id: 'neeruti_maed', nimi: 'Neeruti mäed', x: 78784, z: 11952, a: 0, r: 70, kaugus: 300, takso: [78901, 11810, 0], tapp: [],
    valis(K) {
      const M = c => K.mat(c), o = K.o, G = () => K.G, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.raam.y : 0;
      const B = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, M(c), s);
      const post = (x, z, h) => { const y = maa(x, z); B(x - .07, y - .4, z - .07, x + .07, y + h, z + .07, TUME, true); return y; };
      // the board
      { const x = 2, z = 2; post(x - 1, z, 1.9); post(x + 1, z, 1.9); const y = maa(x, z), s = K.silt('NEERUTI MÄED\nmatkarada', 2.2, .9, { bg: '#2e5a3a', fg: '#f4ecd6' }); s.position.set(x, y + 1.45, z + .09);
        K.tegu({ id: 'silt', x, z: z + 1.1, y, label: 'Uuri matkakaarti', fn: () => { const g = G(), n = o.silt = (o.silt || 0) + 1; g.say(g.P, ['kolm posti, kolm templit', 'oosid on jääaja jäljed', 'järved all, mäed peal'][(n - 1) % 3], 2.8); } }); }
      // lean-to, fire ring
      { const x = -7, z = 3, y = maa(x, z); for (const u of [-1.8, 1.7]) { B(x + u, y - .6, z - 1.3, x + u + .15, y + 2, z - 1.15, TUME, true); B(x + u, y - .6, z + .4, x + u + .15, y + 2.4, z + .55, TUME, true); } B(x - 1.8, y - .5, z - 1.3, x + 1.85, y + 1.9, z - 1.2, PUU, true); K.mesh(new T.BoxGeometry(4.3, .1, 2.4), M(0x4a4430), x, y + 2.25, z - .35).rotation.x = -.22;
        B(x - 1.6, y + .35, z - 1.15, x + 1.6, y + .45, z - .55, PUU); K.iste(x - .7, z - .85, 0, { h: .45, y }); K.iste(x + .7, z - .85, 0, { h: .45, y });
        const fz = z + 2, fy = maa(x, fz); for (let i = 0; i < 9; i++) K.mesh(K.sph(.17, 6, 4), M(0x8a857c), x + Math.sin(i * .7) * .65, fy + .08, fz + Math.cos(i * .7) * .65); K.ring(x, fz, .75, fy - .3, fy + .4);
        const leek = new T.Mesh(new T.ConeGeometry(.22, .6, 6), new T.MeshBasicMaterial({ color: 0xff9030 })); leek.position.set(x, fy + .35, fz); leek.visible = false; K.g.add(leek); K.lahti(leek); K.tick((dt, t) => leek.scale.y = 1 + Math.sin(t * 7) * .15);
        K.tegu({ id: 'loke', x, z: fz + 1.2, y: fy, label: 'Tee lõke', fn: () => { const g = G(); if (leek.visible) { g.fx?.('gulp'); g.varu?.elu?.soo?.(8); return g.say(g.P, 'vahukomm. mustaks läks', 2.4); } leek.visible = true; g.say(g.P, 'kolmas tikk. põleb!', 2.4); if (!o.loke) { o.loke = 1; g.add(40, 'tegid matkalõkke'); } } }); }
      // the Kalevipoeg stone
      { const x = 0, z = -7, y = maa(x, z); const k = (r, c, u, v, h, sy) => K.mesh(new T.DodecahedronGeometry(r, 0).scale(1, sy, 1), M(c), x + u, y + h, z + v); k(1.5, 0x8a8780, 0, 0, .5, .7); k(.8, 0x9a968e, .1, 0, 1.9, 1.3); k(.45, 0xa8a49a, .1, .05, 3.15, 1); k(.55, 0x7a776f, -1.4, .5, .25, .7); K.ring(x, z, 1.6, y - 1, y + 3.6);
        K.tegu({ id: 'kalev', x, z: z + 2.4, y: maa(x, z + 2.4), label: 'Patsuta Kalevipoega', fn: () => { const g = G(); g.say(g.P, K.pick(['kõva mees', 'külm. istub siin ammu', 'ta ei patsutanud vastu. hea']), 2.4); if (!o.kalev) { o.kalev = 1; g.add(30, 'patsutasid Kalevipoega'); } } }); }
      // the lookout deck towards the lake
      { const x = 9, z = 8; let y = -1e9; for (const [u, v] of [[-2, -2], [2, -2], [-2, 2], [2, 2], [0, 0]]) y = Math.max(y, maa(x + u, z + v)); y += .35; const all = maa(x - 3.6, z), x0 = x - 2;
        K.pind(x0, z - 2, x + 2, z + 2, y); B(x0, y - .18, z - 2, x + 2, y - .005, z + 2, PUU); for (const u of [-1.9, 1.75]) for (const v of [-1.9, 1.75]) B(x + u, y - 4, z + v, x + u + .15, y - .18, z + v + .15, TUME);
        const L = Math.max(1.6, Math.abs(y - all) * 2.2), a = x0 - L, ya = maa(a, z); K.pind(a, z - .8, x0, z + .8, u => ya + (y - ya) * Math.max(0, Math.min(1, (u - a) / L))); for (let i = 0; i < 8; i++) { const u = a + L * (i + .5) / 8, h = ya + (y - ya) * (i + .5) / 8; B(u - L / 16, h - .12, z - .8, u + L / 16, h, z + .8, PUU); }
        const aed = (ax, az, bx, bz) => { B(ax, y + .9, az, bx, y + 1, bz, TUME); for (const [u, v] of [[ax, az], [bx - .1, bz - .1], [(ax + bx) / 2, (az + bz) / 2]]) B(u, y, v, u + .1, y + .95, v + .1, TUME); K.takista(ax, y - .3, az, bx, y + 1.1, bz); };
        aed(x0, z - 2, x + 2, z - 1.9); aed(x0, z + 1.9, x + 2, z + 2); aed(x + 1.9, z - 2, x + 2, z + 2); aed(x0, z - 2, x0 + .1, z - .9); aed(x0, z + .9, x0 + .1, z + 2);
        B(x + .7, y + .4, z - 1, x + 1.15, y + .47, z + 1, TUME, true); K.iste(x + .9, z, H2, { h: .47, y });
        K.tegu({ id: 'vaade', x: x + .3, z, y, label: 'Vaata järve', fn: () => { const g = G(); g.say(g.P, K.pick(['järv. ja teine veel', 'vaikne. keegi ei nõua midagi', 'seal ujuks. suvel']), 2.8); if (!o.vaade) { o.vaade = 1; g.add(50, 'vaatasid Neeruti järvi'); } } }); }
      // three stamp posts along the trail
      [[-28, 44], [-45, -28], [34, -34]].forEach(([x, z], i) => { const y = post(x, z, 1.1); B(x - .2, y + 1.1, z - .2, x + .2, y + 1.4, z + .2, 0xe07a20);
        K.tegu({ id: 'tempel' + i, x, z: z + 1, y: maa(x, z + 1), label: 'Löö tempel', fn: () => { const g = G(); if (o['t' + i]) return g.say(g.P, 'juba löödud', 1.8); o['t' + i] = 1; const n = (o.t0 || 0) + (o.t1 || 0) + (o.t2 || 0); g.say(g.P, ['üks käes', 'kaks. jalad valutavad', 'kõik kolm! olen matkasell'][n - 1], 2.4); g.add(n == 3 ? 150 : 40, n == 3 ? 'läbisid Neeruti raja' : 'lõid matkatempli'); } }); });
      let q = 17; const r = () => (q = q * 16807 % 2147483647) / 2147483647;
      for (let i = 1; i < 6; i++) for (const [a, b] of [[-28, 44], [-45, -28], [34, -34]]) { const x = a * i / 6, z = b * i / 6, y = maa(x, z); B(x - .04, y - .2, z - .04, x + .04, y + .6, z + .04, TUME); B(x - .06, y + .6, z - .06, x + .06, y + .75, z + .06, 0xf0ead8); }
      K.inimene({ x: 4.6, z: 1, y: maa(4.6, 1), a: -.4, nimi: 'matkajuht Tõnu', pose: 'seisab', jutt: ['valged postid viivad templini', 'vana jääaeg tegi mäed', 'karu nägin. vist oli känd', 'prügi võtad kaasa'], look: { top: 0x2a6a4a, hair: 0x8a6a4a, age: 48 } });
    }, sees: {}
  });
}
