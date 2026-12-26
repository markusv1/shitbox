// Meremäe vaatetorn: the 18 m wooden four-storey lookout tower on the Meremäe hill in Setomaa. Frame: the foot of the tower, +z south to the road.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X0 = 161722, Z0 = 183147, H = 15;
  const PU = 0xa8773e, TU = 0x5a3c22, KT = 0x6e3a28;
  const torn = (K, taie) => {
    const M = c => K.mat(c), w = y => 3 - y / H * .7;
    const tala = (a, b, r, c) => { const d = new T.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), L = d.length(), m = K.mesh(new T.BoxGeometry(r, L, r), M(c), (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); };
    const n = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    for (const [a, b] of n) tala([a * 3.05, -.8, b * 3.05], [a * w(H + 2.6), H + 2.6, b * w(H + 2.6)], .34, TU);
    for (let i = 0; i < 4; i++) { const y0 = i * H / 4, y1 = (i + 1) * H / 4; for (let k = 0; k < 4; k++) { const [a, b] = n[k], [c, d] = n[(k + 1) % 4]; tala([a * w(y0), y0, b * w(y0)], [c * w(y1), y1, d * w(y1)], .14, PU); if (taie) { tala([c * w(y0), y0, d * w(y0)], [a * w(y1), y1, b * w(y1)], .14, PU); tala([a * w(y1), y1 + 1, b * w(y1)], [c * w(y1), y1 + 1, d * w(y1)], .1, PU); } } K.box(-w(y1) - .3, y1 - .16, -w(y1) - .3, w(y1) + .3, y1, w(y1) + .3, M(PU), false); }
    if (taie) for (let i = 0; i < 4; i++) { const q = i % 2 ? -1 : 1, z = q * .6, y0 = i * H / 4; for (let j = 0; j < 14; j++) { const x = q * (-1.7 + j * .26), y = y0 + (j + 1) * H / 60; K.box(x - .15, y - .06, z - .5, x + .15, y, z + .5, M(PU), false); } tala([-1.7 * q, y0, z + q * .52], [1.9 * q, y0 + H / 4, z + q * .52], .09, TU); }
    K.mesh(new T.ConeGeometry(3.8, 2, 4).rotateY(PI / 4), M(KT), 0, H + 3.5, 0);
  };
  Koht({
    id: 'meremae_torn', nimi: 'Meremäe vaatetorn', x: X0, z: Z0, a: 0, r: 30, kaugus: 250, takso: [161722, 183176.5, 3.14],
    valis(K) {
      const G = () => K.G, o = K.o, M = c => K.mat(c), maa = (x, z) => World.ground(X0 + x, Z0 + z) - World.ground(X0, Z0);
      torn(K, 1);
      for (const [x, z] of [[-3, -3], [3, -3], [3, 3], [-3, 3]]) K.ring(x, z, .3, -1, 6);
      K.takista(-2.4, -1, -1.2, 2.4, 3, 1.2);
      K.uks(0, 3.1, 0, { to: 'tipp', label: 'Roni torni', w: 1.4, y: maa(0, 3.6) });
      for (const x of [-.8, .7]) K.box(x, -.3, 3.05, x + .1, 2.4, 3.15, M(TU), false);
      { const s = K.silt('MEREMÄE VAATETORN\nmägi 204 m, torn 18 m', 2.4, .8, { bg: '#2f5a3a' }); s.position.set(0, 2.85, 3.2); }
      for (const [x, z, a] of [[-7, 5, H2], [-7, 9, H2]]) { const y = maa(x, z); K.asi('pink', x, z, a, { y }); K.iste(x, z, a, { h: .45, y }); }
      { const x = -5.5, z = 7, y = maa(x, z); K.asi('laud', x, z, 0, { y, w: 1.4, d: .8 }); K.tegu({ id: 'leib', x, z: z + 1.1, y, r: 1.3, label: 'Söö kaasavõetud võileiba', fn: () => { const g = G(); g.fx?.('gulp'); g.say(g.P, K.pick(['vorst oli peal. oli', 'mäe otsas maitseb kõik', 'viimane suutäis kukkus maha']), 2.4); if (!o.leib) { o.leib = 1; g.add(30, 'tegid torni all pikniku'); } } }); }
      const t = K.inimene({ x: 3.5, z: 6, y: maa(3.5, 6), a: -.7, nimi: 'seto memm Anne', pose: 'seisab', jutt: ['tere tulemast mäele', 'ülevalt näed Petserit', 'sõir on kodus, ära küsi', 'trepp on järsk, joo pärast', 'meil siin laulab igaüks'], look: { top: 0xd8d0c0, hair: 0xd0d0d0, age: 70, female: 1 } });
      K.tegu({ id: 'laul', x: 3.5, z: 7.4, y: maa(3.5, 7.4), r: 1.3, label: 'Laula memmega', fn: () => { const g = G(); g.say(t, 'leelo-leelo', 1.8); g.hiljem?.(1.9, () => g.say(g.P, 'LEE...LOO?', 1.8)); g.hiljem?.(3.9, () => g.say(t, K.pick(['viisist mööda, aga südamega', 'harjuta veel kolmkümmend aastat']), 2.6)); if (!o.laul) { o.laul = 1; g.add(60, 'laulsid leelot'); } } });
    },
    kauge(K) { torn(K, 0); },
    sees: {
      tipp: { valis: true, h: 3, auk: false, valgus: { taevas: 0xe6eeff, maa: 0x8c887c }, tee(K) {
        const G = () => K.G, o = K.o, M = c => K.mat(c), b = (x0, y0, z0, x1, y1, z1, c) => K.box(x0, y0, z0, x1, y1, z1, M(c), false);
        torn(K, 1); K.pind(-2.4, -2.4, 2.4, 2.4, H);
        for (const [x0, z0, x1, z1] of [[-2.55, -2.55, 2.55, -2.45], [-2.55, 2.45, 2.55, 2.55], [-2.55, -2.55, -2.45, 2.55], [2.45, -2.55, 2.55, 2.55]]) { K.takista(x0, H - .2, z0, x1, H + 1.3, z1); b(x0, H + 1.05, z0, x1, H + 1.15, z1, PU); b(x0, H + .5, z0, x1, H + .58, z1, PU); }
        K.uks(-2.2, 0, H2, { to: null, label: 'Roni alla', w: 1, y: H });
        K.asi('pink', .6, 1.9, PI, { y: H }); K.iste(.6, 1.9, PI, { h: .45, y: H });
        const t = K.inimene({ x: 1.5, z: -1.4, y: H, a: -.6, nimi: 'turist Raul', pose: 'seisab', jutt: ['viisteist inimest korraga, mitte rohkem', 'kus siin Läti on', 'need kuplid on Petseri omad', 'mul on põlved alles all', 'tuul viis mütsi Venemaale'], look: { top: 0x3a5a8a, hair: 0x6a4a2a, age: 41 } });
        K.tegu({ id: 'vaata', x: .5, z: -1.9, y: H, r: 1.3, label: 'Vaata kaugele', fn: () => { const g = G(), n = o.vaade = (o.vaade || 0) + 1; g.say(g.P, ['terve Setomaa peos', 'kuplid läigivad seal. Petseri', 'küngas küngas küngas', 'keegi teeb seal suitsusauna'][(n - 1) % 4], 2.6); if (n == 1) g.add(100, 'vaatasid Meremäe tornist'); } });
        K.tegu({ id: 'sylita', x: 1.9, z: .9, y: H, r: 1.1, label: 'Sülita alla', taga: 2, fn: () => { G().say(G().P, 'üks, kaks, kolm... plärts', 2.4); G().hiljem?.(1.8, () => G().say(t, 'memm on seal all', 2.4)); } });
      } }
    }, tapp: []
  });
}
