// The Orthodox church of St Catherine in Võru: a small pale church of 1804 with a west tower, a drum with a green dome over the middle and a round apse. Frame: the middle of the west front, +z out of the door.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const SEIN = 0xf0e7cf, VA = 0xfaf7ee, SK = 0x8a847a, RO = 0x3d7a58, RO2 = 0x2f6346, KU = 0xd0a840, KL = 0x34465a, PU = 0x6a3e22;

  const ehita = (K, lahe) => {
    const M = c => K.mat(c, { side: T.DoubleSide });
    const kast = (c, x, y, z, w, h, d) => K.box(x - w / 2, y, z - d / 2, x + w / 2, y + h, z + d / 2, M(c), false);
    const kuju = (geo, c, x, y, z, ry = 0, rx = 0, rz = 0) => { const m = K.mesh(geo, M(c), x, y, z); m.rotation.set(rx, ry, rz, 'YXZ'); return m; };
    const kolm = (c, ...p) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p.flat(), 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Array(p.length * 2).fill(0), 2)); g.computeVertexNormals(); K.mesh(g, M(c)); };
    const nel = (c, a, b, d, e) => kolm(c, a, b, d, a, d, e);
    const rist = (x, y, z, h) => { kast(KU, x, y, z, .12, h, .12); kast(KU, x, y + h * .68, z, h * .5, .11, .11); if (!lahe) return; kast(KU, x, y + h * .85, z, h * .24, .09, .09); kuju(new T.BoxGeometry(h * .34, .09, .09), KU, x, y + h * .32, z, 0, 0, -.4); };
    const kuppel = (x, y, z, r, h, c) => kuju(new T.LatheGeometry([[r, 0], [r * 1.02, h * .25], [r * .88, h * .52], [r * .58, h * .76], [r * .24, h * .92], [.04, h]].map(([u, v]) => new T.Vector2(u, v)), 14), c, x, y, z);
    const sibul = (x, y, z, r) => kuju(new T.LatheGeometry([[r * .5, 0], [r, r * .55], [r * .9, r], [r * .4, r * 1.45], [.03, r * 2.1]].map(([u, v]) => new T.Vector2(u, v)), 10), RO, x, y, z);
    const aken = (x, y, z, a, w, h) => { const c = Math.cos(a), s = Math.sin(a), q = (col, ww, hh, d, up) => { kuju(new T.PlaneGeometry(ww, hh), col, x + s * d, y + up + hh / 2, z + c * d, a); kuju(new T.CircleGeometry(ww / 2, 10, 0, PI), col, x + s * d, y + up + hh, z + c * d, a); }; q(VA, w + .34, h, .04, 0); q(KL, w, h - .17, .07, .17); if (lahe) { kuju(new T.PlaneGeometry(.07, h + w / 2 - .2), VA, x + s * .09, y + (h + w / 2) / 2 + .08, z + c * .09, a); kuju(new T.PlaneGeometry(w, .07), VA, x + s * .09, y + h * .66, z + c * .09, a); } };
    kast(SEIN, 0, -2, -15.5, 14.3, 8.8, 19.8); kast(VA, 0, 6.8, -15.5, 14.8, .4, 20.3);
    { const x = 7.4, y = 7.2, za = -25.65, zb = -5.35, A = [-x, y, zb], B = [x, y, zb], C = [x, y, za], D = [-x, y, za], E = [0, 10, -10.5], F = [0, 10, -20.5]; kolm(RO2, A, B, E); kolm(RO2, C, D, F); nel(RO2, B, C, F, E); nel(RO2, D, A, E, F); }
    kuju(K.cyl(3.3, 3.3, 3.8, 8), SEIN, 0, 11, -15.5, PI / 8); kuju(K.cyl(3.55, 3.55, .3, 8), VA, 0, 13, -15.5, PI / 8);
    kuppel(0, 13.1, -15.5, 3.45, 3.1, RO); kuju(K.cyl(.7, .7, 1.1, 8), VA, 0, 16.6, -15.5); sibul(0, 17.1, -15.5, .85); rist(0, 18.8, -15.5, 1.3);
    kuju(K.cyl(4.3, 4.3, 7.8, 16), SEIN, .3, 1.9, -25.4); kuju(K.cyl(.1, 4.6, 2.4, 16), RO2, .3, 7, -25.4); kast(VA, .3, 5.75, -25.4, 6.4, .25, 6.4);
    kast(SEIN, 0, -2, -2.8, 6, 14.6, 5.6); kast(VA, 0, 7.6, -2.8, 6.3, .3, 5.9); kast(VA, 0, 12.5, -2.8, 6.4, .4, 6);
    kast(SEIN, 0, 12.9, -2.8, 4.4, 3.8, 4.4); kast(VA, 0, 16.7, -2.8, 4.9, .35, 4.9);
    kuppel(0, 17, -2.8, 2.5, 2.3, RO); kuju(K.cyl(.55, .6, 1.2, 8), VA, 0, 19.7, -2.8); kuju(K.cyl(.06, .75, 2.6, 8), RO, 0, 21.5, -2.8); sibul(0, 22.6, -2.8, .42); rist(0, 23.4, -2.8, 1.5);
    for (const [a, x, z] of [[0, 0, -.6], [H2, 2.2, -2.8], [-H2, -2.2, -2.8], [PI, 0, -5]]) aken(x, 13.4, z, a, 1.3, 2.1);
    for (let i = 0; i < 8; i++) { const a = i * PI / 4; aken(Math.sin(a) * 3.06, 10.9, -15.5 + Math.cos(a) * 3.06, a, .8, 1.2); }
    if (!lahe) return;
    aken(0, 8.4, 0, 0, 1.2, 1.8);
    for (const x of [-2.8, -1.7, 1.7, 2.8]) { kast(VA, x, .5, .05, .38, 7.1, .14); kast(VA, x, 8, .05, .38, 4.5, .14); }
    for (const x of [-7, -3.4, 3.4, 7]) kast(VA, x, .5, -5.55, .4, 6.3, .16);
    kast(SK, 0, -1, -15.5, 14.45, 1.6, 19.95);
    for (const s of [-1, 1]) { aken(s * 5.1, 1.8, -5.6, 0, 1.2, 2.6); for (const z of [-8.6, -13, -17.8, -22.4]) aken(s * 7.15, 1.8, z, s * H2, 1.2, 2.8); for (const z of [-5.8, -10.8, -15.5, -20.2, -25.2]) kast(VA, s * 7.17, .5, z, .14, 6.3, .42); }
    for (const a of [PI - .8, PI, PI + .8]) aken(.3 + Math.sin(a) * 4.3, 1.8, -25.4 + Math.cos(a) * 4.3, a, .9, 2.2);
    aken(0, .2, 0, 0, 2, 2.6);
    kuju(new T.PlaneGeometry(1.7, 2.6), PU, 0, 1.45, .11); kuju(new T.CircleGeometry(.85, 12, 0, PI), PU, 0, 2.75, .11); kast(0x3a2210, 0, .15, .13, .06, 3.4, .02); for (const x of [-.18, .18]) kast(KU, x, 1.4, .15, .08, .22, .04);
    kuju(new T.PlaneGeometry(.8, .8), KU, 0, 5.5, .06, 0, 0, PI / 4); kuju(new T.PlaneGeometry(.55, .55), 0x7a2a30, 0, 5.5, .09, 0, 0, PI / 4);
  };

  Koht({
    id: 'voru_jekateriina', nimi: 'Võru Jekateriina kirik', x: 135948.55, z: 172193.05, a: -36.4 * PI / 180, r: 40, kaugus: 450, etak: [488827], takso: [135935.8, 172207.8, 0.87],
    valis(K) {
      const G = () => K.G, o = K.o, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, M = c => K.mat(c);
      const tegu = (id, x, z, label, fn, r = 1.4) => K.tegu({ id, x, z, y: maa(x, z), r, label, fn });
      ehita(K, 1);
      K.takista(-7.2, -2, -25.5, 7.2, 9, -5.6); K.takista(-3, -2, -5.6, 3, 12, 0); K.ring(.3, -25.4, 4.3, -2, 7);
      K.box(-1.7, -1.5, 0, 1.7, .18, 1.1, M(SK), false); K.pind(-1.7, 0, 1.7, 1.1, .18);
      const bell = K.mesh(new T.SphereGeometry(.45, 10, 6, 0, PI * 2, 0, H2 * 1.1).scale(1, 1.25, 1), M(0x8a6a30), 0, 14.4, -.5); K.lahti(bell); let kol = 0;
      K.tick((dt, t) => { if (kol > 0) { kol -= dt; bell.rotation.z = Math.sin(t * 5) * .5 * Math.min(1, kol); } });
      tegu('uks', 0, 1.5, 'Koputa uksele', () => { const g = G(), n = o.koputus = (o.koputus || 0) + 1; g.say(g.P, ['kop kop. vaikus', 'teenistus on pühapäeval', 'uks on kinni. süda lahti'][(n - 1) % 3], 2.4); if (n == 1) g.add(30, 'koputasid Jekateriina uksele'); });
      tegu('kell', -4.6, 2.4, 'Kuula kellasid', () => { const g = G(); kol = 4; g.fx?.('ring'); g.say(g.P, K.pick(['ilus helin', 'pomm. pomm', 'kuulan lõpuni']), 2.4); if (!o.kell) { o.kell = 1; g.add(40, 'kuulasid kirikukella'); } });
      tegu('kupplid', 6.5, 4, 'Vaata kupleid', () => { const g = G(); g.say(g.P, K.pick(['rohelised nagu kevad', 'ristid säravad', 'kael jäi kangeks']), 2.4); });
      { const x = 4.6, z = 1.6; K.asi('pink', x, z, 0, { y: maa(x, z) }); }
      { const x = -2.6, z = 2.2; K.inimene({ x, z, y: maa(x, z), a: .5, nimi: 'kirikutädi Olga', pose: 'seisab', jutt: ['pühin treppi, ära astu', 'kuplid värviti roheliseks', 'kirik on väike, südamesse mahub', 'su sõbrad? üks küsis siit õlut'], look: { female: 1, age: 68, hair: 0x6a5a78, top: 0x3a3a48 } }); const y = maa(x, z); K.box(x + .38, y, z + .25, x + .42, y + 1.3, z + .29, M(0x8a6a3a), false); K.box(x + .25, y, z + .18, x + .55, y + .25, z + .36, M(0xc8a850), false); }
    },
    kauge(K) { World.ground(135948.55, 172193.05); ehita(K, 0); },
    tapp: []
  });
}
