// Ohtu mõis: the red late-baroque manor house with white pilasters, a pediment over the middle and a tall hipped roof, seen from outside only (people live there). Frame: the middle of the house, +z out of the front.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, PU = 0xa4483a, VA = 0xf0e8d8, KAT = 0x6a3a30, TU = 0x4a2a1a;
  Koht({
    id: 'ohtu_mois', nimi: 'Ohtu mõis', x: -21321.4, z: 17480.8, a: 2.076, r: 28, kaugus: 350, etak: [623070], takso: [-21292, 17409, .8],
    valis(K) {
      const G = () => K.G, o = K.o, M = c => K.mat(c), kast = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, M(c), s);
      const maa = (x, z) => { const W = K.G?.W; return W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0; };
      const tahk = (c, ...p) => { const g = new T.BufferGeometry(), v = []; for (let i = 1; i + 1 < p.length; i++) v.push(...p[0], ...p[i], ...p[i + 1]); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(v.length / 3 * 2, 2)); g.computeVertexNormals(); return K.mesh(g, K.mat(c, { side: 2 })); };
      const W = 17.35, D = 8.1, H = 8;
      kast(-W, -1.2, -D, W, H, D, PU, true); kast(-5, -1.2, D, 5, H, D + .35, PU, true);
      kast(-W - .12, -1.2, -D - .12, W + .12, .7, D + .12, 0xb0a898);
      for (const y of [3.9, H - .3]) kast(-W - .15, y, -D - .15, W + .15, y + .3, D + .15, VA);
      kast(-5.15, H - .3, D, 5.15, H, D + .5, VA);
      for (const x of [-W, -12.2, 12.2, W]) for (const z of [-D, D]) kast(x - .35, .7, z - .09, x + .35, H, z + .09, VA);
      for (const x of [-4.7, -1.7, 1.7, 4.7]) { kast(x - .28, .7, D + .35, x + .28, H - .3, D + .5, VA); kast(x - .4, H - .65, D + .35, x + .4, H - .3, D + .55, VA); }
      // pediment and the hipped roof
      tahk(VA, [-5.3, H, D + .52], [5.3, H, D + .52], [0, 11, D + .52]); tahk(PU, [-4.3, H + .22, D + .54], [4.3, H + .22, D + .54], [0, 10.55, D + .54]); K.mesh(new T.CircleGeometry(.5, 14), M(VA), 0, 9.1, D + .56);
      tahk(KAT, [-5.3, H, D + .52], [0, 11, D + .52], [0, 11, 3]); tahk(KAT, [0, 11, D + .52], [5.3, H, D + .52], [0, 11, 3]);
      const e = H, o2 = .5, A = [-W - o2, e, D + o2], B = [W + o2, e, D + o2], C = [W + o2, e, -D - o2], E = [-W - o2, e, -D - o2], r1 = [-11, 14.6, 0], r2 = [11, 14.6, 0];
      tahk(KAT, A, B, r2, r1); tahk(KAT, B, C, r2); tahk(KAT, C, E, r1, r2); tahk(KAT, E, A, r1);
      for (const x of [-8, 8]) { kast(x - .5, 12, -.4, x + .5, 15.6, .4, 0xd8d0c0); kast(x - .6, 15.6, -.5, x + .6, 15.85, .5, KAT); }
      // windows
      const aken = (x, y, z, s, h = 2) => { kast(x - .75, y - .15, z - .05, x + .75, y + h + .15, z + .05, VA); kast(x - .6, y, z + s * .04 - .03, x + .6, y + h, z + s * .04 + .03, 0x2a3844); kast(x - .035, y, z + s * .08 - .02, x + .035, y + h, z + s * .08 + .02, VA); for (const q of [.35, .68]) kast(x - .6, y + h * q, z + s * .08 - .02, x + .6, y + h * q + .06, z + s * .08 + .02, VA); kast(x - .85, y + h + .15, z - .09, x + .85, y + h + .32, z + .09, VA); };
      for (const x of [-15.2, -10.4, -7.6, 7.6, 10.4, 15.2]) { aken(x, 1.3, D, 1); aken(x, 5, D, 1); }
      for (const x of [-3.2, 0, 3.2]) aken(x, 5, D + .36, 1); for (const x of [-3.2, 3.2]) aken(x, 1.3, D + .36, 1);
      for (let x = -15; x <= 15; x += 3.75) { aken(x, 1.3, -D, -1); aken(x, 5, -D, -1); }
      for (const x of [-W, W]) { const s = Math.sign(x); for (const z of [-4, 0, 4]) for (const y of [1.3, 5]) { kast(x - .05, y - .15, z - .75, x + .05, y + 2.15, z + .75, VA); kast(x + s * .04 - .03, y, z - .6, x + s * .04 + .03, y + 2, z + .6, 0x2a3844); kast(x + s * .08 - .02, y, z - .035, x + s * .08 + .02, y + 2, z + .035, VA); } }
      // door, stone step
      kast(-1.15, 0, D + .35, 1.15, 3.3, D + .44, VA); kast(-.9, 0, D + .4, .9, 3.0, D + .49, TU); kast(-.02, 0, D + .49, .02, 3, D + .5, 0x1a0e08); for (const x of [-.18, .18]) kast(x - .04, 1.3, D + .49, x + .04, 1.4, D + .55, 0xc8a040);
      const h = maa(0, D + 1.3); kast(-2, h - .6, D + .35, 2, h + .14, D + 2, 0xb0a898); K.pind(-2, D + .35, 2, D + 2, (x, z) => maa(x, z) + .14);
      K.tegu({ id: 'uks', x: 0, z: D + 1.2, y: h, r: 1.3, label: 'Koputa uksele', fn: () => { const g = G(); g.say(g.P, ['keegi ei ava', 'vist elatakse siin', 'lähme vaikselt minema'][(o.uks = (o.uks || 0) + 1) % 3], 2.4); } });
      for (const x of [-3, 3]) { const hh = maa(x, D + 2); K.mesh(K.cyl(.3, .22, .6, 8), M(0xb0a898), x, hh + .3, D + 2); K.mesh(new T.SphereGeometry(.42, 8, 6), M(0x3a6a34), x, hh + .95, D + 2); K.ring(x, D + 2, .35, hh, hh + 1); }
    },, tapp: []
  });
}
