// Kunda: the old factory town club (built 1844) with its sign, poster stand and big town letters; inside the disco hall with a slowly changing floor, a mirror ball, a DJ and a bar. Frame: the house door, +z out of the house.
{
  const T = THREE, PI = Math.PI;
  const silt = (K, t, w, h, x, y, z, ry, o) => { const m = K.silt(t, w, h, o); m.position.set(x, y, z); m.rotation.y = ry || 0; return m; };
  Koht({
    id: 'kunda_keskus', nimi: 'Kunda linn ja klubi', x: 100753.3, z: -10701.4, a: 4.241, r: 30, kaugus: 500, jata: true, takso: [100766, -10715, -0.7],
    valis(K) {
      const G = () => K.G, maa = (x, z) => G()?.W?.ground ? G().W.ground(...K.linna(x, z)) - K.g.position.y : 0, M = c => K.mat(c);
      silt(K, 'KUNDA KLUBI', 2.3, .45, 0, 2.95, .14, 0, { bg: '#5a1e2a', fg: '#f4e2b0' });
      for (const x of [-1.25, 1.25]) { K.box(x - .08, 2.45, .02, x + .08, 2.75, .26, K.mat(0xffdf90, { emissive: 0x806020 }), false); }
      // poster stand
      { const h = maa(-4, 2.2); for (const x of [-4.8, -3.2]) K.box(x - .05, h, 2.15, x + .05, h + 2, 2.25, M(0x3a3a3c), false); K.box(-4.85, h + .8, 2.16, -3.15, h + 2.05, 2.24, M(0x2a2040), false); silt(K, 'R: DISKO\nlõpp siis kui saab', 1.55, 1.1, -4, h + 1.42, 2.26, 0, { bg: '#2a2040', fg: '#ff9ad0' }); K.takista(-4.85, h, 2.1, -3.15, h + 2, 2.3);
        K.tegu({ id: 'plakat', x: -4, z: 3.2, y: h, r: 1.3, label: 'Loe plakatit', fn: () => G().say(G().P, K.pick(['disko. jälle', 'riietus: puhas', 'sissepääs kaks eurot südant']), 2.4) }); }
      // the town in big letters on the grass
      { const h = maa(7, 5); for (const x of [5, 9]) K.box(x - .06, h, 4.97, x + .06, h + .5, 5.03, M(0x3a3a3c), false); K.box(4.6, h + .45, 4.92, 9.4, h + 1.65, 5.08, M(0x1e4a7a), false); silt(K, 'KUNDA', 4.6, 1.1, 7, h + 1.05, 5.09, 0, { bg: '#1e4a7a' }); silt(K, 'tolmu pole enam', 4.6, .6, 7, h + 1.05, 4.91, PI, { bg: '#1e4a7a' }); K.takista(4.6, h, 4.85, 9.4, h + 1.7, 5.15); }
      { const h = maa(2.2, 1.4); K.inimene({ x: 2.2, z: 1.4, y: h, a: -.4, nimi: 'uksehoidja Raivo', pose: 'seisab', jutt: ['tossud on ok, sokid ka', 'tsemendilinn, aga põrand puhas', 'DJ on mu õepoeg', 'tantsid või lähed koju'], look: { age: 51, hair: 0x4a3a2a, top: 0x1c1c22, beard: true } }); }
      K.uks(0, .2, 0, { to: 'saal', label: 'Mine klubisse', w: 1.6 });
    },
    sees: {
      saal: { h: 4.2, valgus: { taevas: 0x8a7ab0, maa: 0x3a3048, jou: .8 }, tee(K) {
        const G = () => K.G, M = c => K.mat(c), o = K.o;
        K.pind(-8, -12, 8, -.4, 0);
        K.box(-8, -.2, -12, 8, 0, -.4, M(0x3a2c34), false); K.box(-8, 4.2, -12, 8, 4.35, -.4, M(0x1c1826), false);
        K.box(-8.2, 0, -12.2, 8.2, 4.2, -12, M(0x4a2a58)); K.box(-8.2, 0, -.4, 8.2, 4.2, -.2, M(0x4a2a58)); K.box(-8.2, 0, -12, -8, 4.2, -.4, M(0x3a2448)); K.box(8, 0, -12, 8.2, 4.2, -.4, M(0x3a2448));
        K.box(-.8, 0, -.42, .8, 2.4, -.39, M(0x7a4a2a), false);
        for (const x of [-7.98, 7.96]) for (let z = -10.5; z < -1; z += 3) K.box(x, 1.2, z, x + .02, 3, z + 1.4, M(0x8a3a7a), false);
        // dance floor: four colours that change places slowly
        const C = [0xc83c78, 0x3c78c8, 0xe0b030, 0x3ca878].map(c => new T.MeshLambertMaterial({ color: c, emissive: c, emissiveIntensity: .35 }));
        const ruudud = C.map(() => []);
        for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) { const q = K.mesh(new T.PlaneGeometry(1.15, 1.15), C[(i + j * 3) % 4], -3 + i * 1.2, .012, -9 + j * 1.2); q.rotation.x = -PI / 2; }
        const kuul = K.mesh(new T.IcosahedronGeometry(.34, 1), new T.MeshLambertMaterial({ color: 0xdfe8f0, emissive: 0x404a55, flatShading: true }), 0, 3.5, -6.6); K.lahti(kuul); K.box(-.02, 3.8, -6.62, .02, 4.2, -6.58, M(0x888888), false);
        let aeg = 0, k = 0; K.tick(dt => { kuul.rotation.y += dt * .4; if ((aeg += dt) > 1.4) { aeg = 0; k++; C.forEach((m, i) => m.emissiveIntensity = (i + k) % 4 ? .18 : .7); } });
        // DJ desk and speakers
        K.box(-1.4, 0, -11.2, 1.4, 1, -10.4, M(0x22222c)); K.box(-.9, 1, -11, -.3, 1.08, -10.6, M(0x999aa4), false); K.box(.3, 1, -11, .9, 1.08, -10.6, M(0x999aa4), false); silt(K, 'DJ TOLM', 2.2, .4, 0, .55, -10.38, 0, { bg: '#22222c', fg: '#7af0ff' });
        for (const x of [-3, 3]) { K.box(x - .5, 0, -11.9, x + .5, 2.1, -11.1, M(0x141418)); for (const y of [.55, 1.5]) K.mesh(new T.CircleGeometry(.34, 12), M(0x4a4a55), x, y, -11.09); }
        const dj = K.inimene({ x: 0, z: -11.6, a: 0, nimi: 'DJ Tolm', pose: 'tootab', jutt: ['ma mängin ainult head', 'soovilood maksavad', 'see lugu on vanem kui korsten', 'käed õhku, kes veel jaksab'], look: { age: 33, hair: 0x2a2a30, top: 0x2a6a5a } });
        K.tegu({ id: 'soov', x: 0, z: -9.8, r: 1.3, label: 'Küsi lugu', fn: () => { const g = G(); g.say(dj, K.pick(['see juba käib', 'ei', 'homme mängin', 'hea valik, ei mängi']), 2.4); g.fx?.('choir'); } });
        for (const [x, z, a, top] of [[-2.2, -7.2, .7, 0xa03c32], [1.9, -5.6, -2.4, 0x3a6aa0], [2.4, -8.3, -.6, 0xd0a040]]) K.inimene({ x, z, a, pose: 'tantsib', look: { top, age: 25 + Math.abs(x) * 8 } });
        K.tegu({ id: 'tants', x: -.3, z: -6.2, r: 1.8, label: 'Tantsi', fn: () => { const g = G(); g.cheer?.(g.P); g.say(g.P, K.pick(['puusad mäletavad', 'see on minu lugu', 'põlv ütleb ei', 'VAATA KUIDAS LÄHEB']), 2.4); if (!o.tants) { o.tants = 1; g.add(60, 'tantsisid Kunda klubis'); } } });
        // bar on the right of the door, benches opposite
        K.box(5.6, 0, -6.5, 6.4, 1.05, -2.5, M(0x6a3a22)); K.box(5.5, 1.05, -6.6, 6.5, 1.12, -2.4, M(0x2a1a10), false); for (let i = 0; i < 9; i++) K.box(7.75, 1.5, -6.2 + i * .42, 7.85, 1.85, -6.05 + i * .42, M([0x3a6a3a, 0x8a5a20, 0xc8d8e0][i % 3]), false); K.box(7.6, 1.42, -6.4, 8, 1.5, -2.4, M(0x2a1a10), false);
        const baar = K.inimene({ x: 7.1, z: -4.5, a: -PI / 2, nimi: 'baaridaam Ülle', pose: 'seisab', jutt: ['õlu on külm, mina ka', 'arvet ei kirjuta', 'kell kaks paneme kinni'], look: { age: 45, hair: 0xc8a060, top: 0x1c1c22 } });
        K.tegu({ id: 'olu', x: 5, z: -4.5, r: 1.2, label: 'Võta õlu (3 €)', fn: () => { const g = G(); if (g.who == 'habe') return g.say(g.P, 'teeme parem shotte', 2.4); if (!g.maksa(3)) return g.say(baar, 'kolm eurot, musi', 2.4); g.take('beer'); g.say(baar, 'ära vala põrandale', 2.4); } });
        for (let z = -9.5; z < -2; z += 2.6) { K.box(-7.9, .4, z, -7.2, .48, z + 2, M(0x8a2438), false); K.box(-7.98, .48, z, -7.9, 1.1, z + 2, M(0x8a2438), false); K.takista(-8, 0, z, -7.2, .46, z + 2); K.iste(-7.45, z + 1, PI / 2, { h: .46 }); }
        K.inimene({ x: -7.45, z: -5.9, a: PI / 2, pose: 'istub', nimi: 'onu pingil', jutt: ['ma ainult istun', 'ootan naist. 1998 aastast', 'vali muusika, hea uni'], look: { age: 63, hair: 0x999999, top: 0x55503a } });
        K.valgus(0, 3.4, -7, 0xd080ff, 8, 14); K.valgus(5, 2.6, -3.5, 0xffd8a0, 5, 8); K.valgus(0, 3, -1.5, 0xffe0c0, 3, 6);
        K.uks(0, -.4, PI, { to: null, label: 'Mine välja', w: 1.6 });
      } }
    }, tapp: []
  });
}
