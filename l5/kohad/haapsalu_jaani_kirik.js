// Haapsalu Jaani kirik by the old market: the generated church stays, the door opens into a plain white nave with dark pews, a pulpit, the altar and candles. Frame: the door, +z out, the room towards -z.
{
  const T = THREE, PI = Math.PI;
  Koht({
    id: 'haapsalu_jaani_kirik', nimi: 'Haapsalu Jaani kirik', x: -68384.6, z: 53508.9, a: .524, r: 26, kaugus: 420, etak: [203508], jata: true, takso: [-68386, 53520, .524], tapp: [],
    valis(K) {
      const m = K.silt('HAAPSALU JAANI KIRIK', 2.6, .34, { bg: '#3a2a1c', fg: '#f0dca0' }); m.position.set(2.7, 1.9, .14);
      K.uks(0, .15, 0, { to: 'kirik', label: 'Astu kirikusse', w: 1.8 });
    },
    sees: {
      kirik: {
        h: 7, valgus: { taevas: 0xfff6e4, maa: 0x8a7a66 }, tee(K) {
          const G = () => K.G, B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(col), s), valge = 0xede8dc, puu = 0x4a2e1e;
          K.pind(-5.5, -16, 5.5, 0, 0); for (let i = 0; i < 16; i++) B(-5.5, -.1, -16 + i, 5.5, 0, -15 + i, i % 2 ? 0xa8a090 : 0xb2aa9a); B(-.7, 0, -12, .7, .012, -.2, 0x8f2e2c);
          B(-5.8, 0, -16, -5.5, 7, 0, valge, true); B(5.5, 0, -16, 5.8, 7, 0, valge, true); B(-5.8, 0, -16.3, 5.8, 7, -16, valge, true); B(-5.8, 0, 0, 5.8, 7, .3, valge, true); B(-5.8, 7, -16.3, 5.8, 7.15, .3, 0x9a7a54);
          for (let z = -14; z < 0; z += 3.5) B(-5.5, 6.7, z, 5.5, 7, z + .25, puu);
          B(-.9, 0, -.02, .9, 2.8, .01, puu);
          // tall windows
          for (const s of [-1, 1]) for (const z of [-12, -7.5, -3]) { const X = s * 5.5, q = (z0, z1, y0, y1, col, d) => B(Math.min(X, X - s * d), y0, z0, Math.max(X, X - s * d), y1, z1, col); q(z - .7, z + .7, 1.7, 5, puu, .03); q(z - .6, z + .6, 1.8, 4.9, 0xbcd8e8, .045); q(z - .03, z + .03, 1.8, 4.9, puu, .06); for (const y of [2.8, 3.8]) q(z - .6, z + .6, y, y + .06, puu, .06); }
          for (const s of [-1, 1]) K.kobar('kirikupink', [0, 1, 2, 3, 4].map(i => [s * 2.7, -3.2 - i * 1.7, PI]), { w: 3, col: 0x6a4a30 });
          for (const [x, z] of [[2, -3.2], [-2, -6.6], [2.4, -10]]) K.iste(x, z, PI, { h: .45 });
          // altar on a step, cross, candles
          K.pind(-3, -16, 3, -13.2, .16); B(-3, 0, -16, 3, .16, -13.2, 0xc9c2b2);
          B(-1.3, .16, -15.6, 1.3, 1.2, -14.8, 0xf4f1e8, true); B(-.08, 1.2, -15.98, .08, 3.9, -15.9, puu); B(-.8, 3, -15.98, .8, 3.16, -15.9, puu);
          for (const s of [-1, 1]) { B(s - .05, 1.2, -15.25, s + .05, 1.55, -15.15, 0xc9a03a); B(s - .02, 1.55, -15.22, s + .02, 1.68, -15.18, 0xffe9a0); }
          // pulpit on the left
          B(3.6, 0, -13.2, 4.9, 1.4, -12, puu, true); B(3.5, 1.4, -13.3, 5, 1.55, -11.9, 0xc9a03a, true);
          // candle table by the door
          B(-4.6, 0, -1.9, -3.4, .95, -1.2, 0x2c2c30, true); for (let i = 0; i < 7; i++) B(-4.45 + i * .16, .95, -1.55, -4.41 + i * .16, 1.1 + (i % 3) * .04, -1.51, 0xf4eede);
          const leek = new T.Mesh(new T.ConeGeometry(.03, .1, 5), new T.MeshBasicMaterial({ color: 0xffd060 })); leek.position.set(-4.0, 1.22, -1.53); leek.visible = !!K.o.kuunal; K.g.add(leek); K.lahti(leek); K.tick((dt, t) => { if (leek.visible) leek.scale.y = 1 + Math.sin(t * 5) * .12; });
          const taat = K.inimene({ x: 2, z: -12.8, a: -.2, y: 0, nimi: 'kirikuvalvur Helmi', pose: 'seisab', jutt: ['tere tulemast, võta rahulikult', 'kirik on turust vanem harjumus', 'siin on suvel jahe ja hea', 'su sõbrad võivad ka tulla. vaikselt', 'orel mängib pühapäeval'], look: { top: 0x3a3a4a, hair: 0xd8d8d8, glasses: 1, age: 72, female: 1 } });
          K.tegu({ id: 'kuunal', x: -4, z: -2.6, r: 1.3, label: 'Süüta küünal', fn() { const g = G(); leek.visible = true; g.say(g.P, K.pick(['sõprade eest', 'et kõik koju jõuaks', 'vaikne soov']), 2.4); if (!K.o.kuunal) g.add(50, 'süütasid küünla'); K.o.kuunal = 1; } });
          K.tegu({ id: 'vaikus', x: 0, z: -12.2, r: 1.4, label: 'Seisa hetk vaikselt', fn() { const g = G(); g.say(g.P, '...', 2.5); g.varu.elu?.lahe(10); g.hiljem(2.6, () => g.say(taat, 'näed, pea läks selgemaks', 2.4)); if (!K.o.vaikus) { K.o.vaikus = 1; g.add(60, 'olid hetke vaikselt'); } } });
          K.uks(0, 0, PI, { to: null, label: 'Mine välja', w: 1.8 });
          K.valgus(0, 5.5, -13, 0xfff0d4, 9, 14); K.valgus(0, 5, -5, 0xfff4e0, 8, 14);
        }
      }
    }
  });
}
