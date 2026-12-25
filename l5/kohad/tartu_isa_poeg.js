// The father and son statue on Küüni street in Tartu (bronze, 2004): the little son is made as tall as his father, hand in hand; both in shorts and shirts here. Frame: the statue, +z towards the street.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, PR = 0x6a5a3c, PH = 0x86724a, PT = 0x4a3e2a;
  Koht({
    id: 'tartu_isa_poeg', nimi: 'Isa ja poeg', x: 117356, z: 113831, a: -.82, r: 9, kaugus: 220, etak: [], takso: [117322, 113839, 2.4],
    valis(K) {
      const G = () => K.G, o = K.o, y = G()?.W?.ground ? G().W.ground(...K.linna(0, 0)) - K.g.position.y : 0;
      const m = c => K.mat(c), pall = (c, x, h, z, r, sx = 1, sy = 1, sz = 1) => { const q = K.mesh(K.sph(r, 10, 8), m(c), x, y + h, z); q.scale.set(sx, sy, sz); return q; };
      const jupp = (c, a, b, r0, r1) => { const u = new T.Vector3(a[0], y + a[1], a[2]), v = new T.Vector3(b[0], y + b[1], b[2]), d = v.clone().sub(u), q = K.mesh(K.cyl(r1, r0, d.length(), 8), m(c), (u.x + v.x) / 2, (u.y + v.y) / 2, (u.z + v.z) / 2); q.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); return q; };
      K.box(-1.3, y - .3, -.6, 1.3, y + .12, .6, m(0x8a8680), false); K.pind(-1.3, -.6, 1.3, .6, y + .12);
      const isa = (x, s) => { for (const k of [-1, 1]) { jupp(PH, [x + k * .11, .12, 0], [x + k * .11, .72, 0], .06, .09); jupp(PT, [x + k * .11, .68, 0], [x + k * .1, 1.14, 0], .11, .13); pall(PT, x + k * .11, .16, .05, .09, 1, .6, 1.7); jupp(PR, [x + k * .23, 1.66, 0], k == s ? [x + k * .48, 1.12, .04] : [x + k * .31, 1, .02], .08, .055); pall(PH, k == s ? x + k * .5 : x + k * .32, k == s ? 1.08 : .95, .04, .065); } jupp(PR, [x, 1.1, 0], [x, 1.72, 0], .2, .25); jupp(PH, [x, 1.72, 0], [x, 1.86, 0], .08, .07); pall(PH, x, 2.02, 0, .17, 1, 1.12, 1); pall(PT, x, 2.1, -.03, .175, 1.03, .8, 1.05); pall(PH, x, 2, .17, .035); };
      const poeg = (x, s) => { for (const k of [-1, 1]) { jupp(PH, [x + k * .15, .12, 0], [x + k * .14, .55, 0], .1, .13); jupp(PT, [x + k * .14, .5, 0], [x + k * .11, .92, 0], .15, .17); pall(PT, x + k * .15, .17, .07, .12, 1, .65, 1.5); jupp(PR, [x + k * .26, 1.38, 0], k == s ? [x + k * .46, 1.11, .04] : [x + k * .4, .95, .03], .11, .08); pall(PH, k == s ? x + k * .49 : x + k * .42, k == s ? 1.09 : .9, .04, .095); } jupp(PR, [x, .86, 0], [x, 1.45, 0], .27, .26); pall(PR, x, 1.08, .06, .25); pall(PH, x, 1.83, 0, .39, 1, 1.02, .96); pall(PT, x, 2.02, -.05, .34, 1, .66, 1); for (const k of [-1, 1]) { pall(PH, x + k * .39, 1.82, 0, .08, .6, 1, 1); pall(PT, x + k * .14, 1.86, .35, .035); } pall(PH, x, 1.75, .38, .05); };
      isa(-.5, 1); poeg(.5, -1); K.takista(-.9, y, -.3, .9, y + 2.2, .3);
      const P = [], N = [], V = []; for (const [c, r, px, py, pz, sx, sy, sz] of [[0x8a92a0, .1, 0, .13, 0, .9, .9, 1.4], [0x5a6272, .06, 0, .24, .1, 1, 1, 1], [0xe0a040, .02, 0, .23, .17, 1, 1, 2], [0x6a7282, .06, 0, .15, -.15, 1, .4, 1.4]]) { const q = K.sph(r, 6, 5).toNonIndexed(); q.scale(sx, sy, sz); q.translate(px, py, pz); P.push(...q.attributes.position.array); N.push(...q.attributes.normal.array); const k = new T.Color(c); for (let i = 0; i < q.attributes.position.count; i++) V.push(k.r, k.g, k.b); }
      const geo = new T.BufferGeometry(); for (const [n, l] of [['position', P], ['normal', N], ['color', V]]) geo.setAttribute(n, new T.Float32BufferAttribute(l, 3)); const sulg = K.mat(0xffffff, { vertexColors: true }), lind = (x, h, z) => { const g = new T.Mesh(geo, sulg); g.position.set(x, h, z); K.g.add(g); K.lahti(g); return g; };
      const tuvi = [[1.7, 1.2], [-1.9, .9], [.4, 1.7], [-.8, 1.5], [2.1, .2]].map(([x, z], i) => { const g = lind(x, y, z); g.rotation.y = i * 2.2; return { g, x, z, i }; });
      const tuvi1 = lind(-.5, y + 2.08, -.02);
      let lend = 0; K.tick((dt, t) => { lend = Math.max(0, lend - dt); const k = lend ? Math.sin((1 - lend / 4) * PI) : 0; for (const q of tuvi) { q.g.position.set(q.x * (1 + k), y + k * (2.5 + q.i * .3) + (k ? Math.abs(Math.sin(t * 8 + q.i)) * .15 : 0), q.z * (1 + k)); q.g.rotation.x = k ? 0 : Math.max(0, Math.sin(t * 2.2 + q.i * 1.7)) * .5; } tuvi1.visible = !lend; });
      K.tegu({ id: 'pikkus', x: 0, z: 1.3, y, r: 1.3, label: 'Võrdle pikkust', fn() { const g = G(), n = o.pikk = (o.pikk || 0) + 1; g.say(g.P, ['isa pole pikk, poeg on suur', 'mõlemad ühepikkused. kumb kasvas v', 'mina jään neile õlani'][(n - 1) % 3], 2.6); if (n == 1) g.add(40, 'mõõtsid ennast kuju kõrval'); } });
      K.tegu({ id: 'tuvid', x: 1.8, z: 2, y, r: 1.4, label: 'Peleta tuvid', on: () => !lend, fn() { const g = G(); lend = 4; g.fx?.('swing'); g.say(g.P, K.pick(['KÕSS', 'isa pea on nende kodu', 'tuvi vaatas mulle otsa']), 2.4); if (!o.tuvi) { o.tuvi = 1; g.add(30, 'ajasid tuvid lendu'); } } });
      K.tegu({ id: 'kasi', x: -1.7, z: 1.1, y, r: 1.2, label: 'Hoia isal käest', fn() { const g = G(); g.say(g.P, K.pick(['külm käsi. pronks', 'ta ei lase lahti ega hoia', 'keegi on siin juba hõõrunud']), 2.4); } });
      K.asi('rongipink', -3.4, -.4, .5, { y }); K.asi('rongipink', 3.4, -.4, -.5, { y });
    },
    sees: {}, tapp: []
  });
}
