// The writer's monument in the park by lake Tamula in Võru: a bronze doctor seated on a granite pedestal, a stone ring, flower beds and benches. Frame: the foot of the pedestal, +z to the lake.
{
  const T = THREE, PI = Math.PI;
  const GR = 0x8d8580, GR2 = 0xa79f97, PR = 0x3f5a48, PR2 = 0x34493c;

  Koht({
    id: 'voru_sammas', nimi: 'Kreutzwaldi mälestussammas', x: 135513, z: 172580, a: -30 * PI / 180, r: 22, kaugus: 300, etak: [], takso: [135514, 172542, 0.98],
    valis(K) {
      const G = () => K.G, o = K.o, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, M = c => K.mat(c);
      const kast = (c, x, y, z, w, h, d, solid = false) => K.box(x - w / 2, y, z - d / 2, x + w / 2, y + h, z + d / 2, M(c), solid);
      const kuju = (geo, c, x, y, z, rx = 0, ry = 0, rz = 0) => { const m = K.mesh(geo, M(c), x, y, z); m.rotation.set(rx, ry, rz, 'YXZ'); return m; };
      const tegu = (id, x, z, label, fn, r = 1.4) => K.tegu({ id, x, z, y: maa(x, z), r, label, fn });
      for (let i = 0; i < 28; i++) { const a = i / 28 * PI * 2; for (const [r, c] of [[2.2, 0x9a948c], [3.2, 0xb4ada2]]) { const x = Math.sin(a) * r, z = Math.cos(a) * r; kuju(new T.BoxGeometry(r * .24, .2, .95), (i & 1) ? c : c - 0x0c0c0c, x, maa(x, z) - .06, z, 0, a); } }
      kast(GR2, 0, -.5, 0, 2.6, .72, 2.6); kast(GR, 0, .22, 0, 2, .26, 2); kast(GR2, 0, .48, 0, 1.45, 1.45, 1.45); kast(GR, 0, 1.93, 0, 1.75, .22, 1.75); K.takista(-1.3, -1, -1.3, 1.3, 4, 1.3);
      const nimi = K.silt('F. R. KREUTZWALD\n1803 – 1882', 1.3, .56, { bg: '#8d8580', fg: '#2a2624' }); nimi.position.set(0, 1.25, .735);
      const Y = 2.15;
      kast(PR2, 0, Y, -.22, .8, .55, .62); kast(PR2, 0, Y + .5, -.52, .84, .8, .14);
      for (const s of [-1, 1]) { kast(PR, s * .2, Y + .52, .12, .28, .26, .72); kast(PR, s * .2, Y, .46, .24, .6, .24); kast(PR2, s * .2, Y, .6, .22, .12, .3); kuju(K.cyl(.1, .12, .62, 8), PR, s * .44, Y + 1.08, -.16, -.35, 0, s * .12); kuju(K.cyl(.08, .09, .5, 8), PR, s * .36, Y + .86, .1, 1.25, s * -.35); }
      kuju(K.cyl(.3, .36, .86, 10), PR, 0, Y + 1.02, -.24, .1); kuju(new T.SphereGeometry(.34, 10, 7), PR, 0, Y + 1.38, -.2).scale.set(1.2, .62, .85);
      kuju(new T.SphereGeometry(.23, 12, 9), PR, 0, Y + 1.77, -.16); kuju(new T.SphereGeometry(.16, 9, 7), PR2, 0, Y + 1.62, -.02).scale.set(1, 1.35, .75); kuju(new T.SphereGeometry(.245, 10, 6, 0, PI * 2, 0, 1.25), PR2, 0, Y + 1.8, -.2, -.35);
      kuju(new T.BoxGeometry(.46, .06, .34), 0x50705a, 0, Y + .84, .26, -.25);
      const lilled = [];
      for (const [x, z] of [[-1.75, .9], [1.75, .9], [0, -1.8]]) { const y = maa(x, z); kast(0x4a3a2a, x, y - .2, z, 1.1, .34, .7); K.takista(x - .55, y - 1, z - .35, x + .55, y + .3, z + .35); for (let i = 0; i < 14; i++) { const u = x - .45 + (i % 7) * .15, v = z - .18 + (i >> 3) * .32 + (i % 3) * .05; kast(0x3f6a34, u, y + .1, v, .03, .16, .03); kuju(new T.SphereGeometry(.06, 6, 4), i % 3 ? 0xb8332e : 0xf0ece0, u, y + .29, v); } }
      for (const s of [-1, 1]) { const x = s * 4.3, z = 1.2, a = -s * PI / 2, y = maa(x, z); K.asi('pink', x, z, a, { y }); }
      for (let i = 0; i < 6; i++) { const x = -.5 + i * .2, z = 1.55 + (i % 2) * .1, y = maa(x, z); const m = kuju(new T.SphereGeometry(.07, 6, 4), [0xf0ece0, 0xb8332e, 0xe8c030][i % 3], x, y + .14, z); K.lahti(m); m.visible = i < (o.lilli || 0); lilled.push(m); }
      tegu('silt', 0, 2.1, 'Loe postamenti', () => { const g = G(); g.say(g.P, ['tohter. ja kirjamees', 'istub siin 1926. aastast', 'vaatab kogu aeg järve'][(o.silt = (o.silt || 0) + 1) % 3 ? (o.silt % 3) - 1 : 2], 2.6); if (o.silt == 1) g.add(30, 'käisid Võru ausamba juures'); });
      tegu('lill', .9, 2.2, 'Pane lill', () => { const g = G(), n = o.lilli || 0; if (n >= lilled.length) return g.say(g.P, 'lilli juba küll', 2.2); lilled[n].visible = true; o.lilli = n + 1; g.say(g.P, 'aitäh lugude eest', 2.4); if (!n) g.add(40, 'viisid lille'); });
      tegu('jarv', 0, 4.4, 'Vaata järve', () => { const g = G(); g.say(g.P, K.pick(['vaikne', 'siin saab mõelda', 'sama järv, mida tema vaatas']), 2.6); });
      { const x = -2.6, z = 3.2; K.inimene({ x, z, y: maa(x, z), a: 2.4, nimi: 'pargiproua Leida', pose: 'seisab', jutt: ['tasem. tohter mõtleb', 'ma toon talle vahel lilli', 'pargis räägime tasa', 'istu pingile. järv rahustab'], look: { female: 1, age: 72, hair: 0xd8d4cc, top: 0x4a5a6a } }); }
    },
    tapp: []
  });
}
