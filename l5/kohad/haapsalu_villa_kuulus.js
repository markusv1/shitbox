// Galerii ja kohvik in the old town of Haapsalu (Karja tänav corner house): sign and pavement table at its door, inside paintings on the walls, a cake counter and coffee. Frame: the door, +z out to the street.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const sook = (K, id, nimi, hind, make, repl) => { const g = K.G; if (g.item[g.S.hand]) return g.say(g.P, 'käed on täis', 2); if (!g.maksa(hind)) return g.say(g.P, 'raha on otsas', 2); g.item[id] ||= { n: nimi, sook: 1, make }; g.take(id); g.fx('pick'); g.say(g.P, repl, 2.4); return true; };
  const tass = (K, col) => () => { const m = new T.Group(); World.mesh(new T.CylinderGeometry(.05, .04, .09, 8), K.mat(col), 0, .045, 0, m); return m; };
  const kook = K => () => { const m = new T.Group(); World.mesh(new T.CylinderGeometry(.09, .09, .06, 3), K.mat(0xd9a35a), 0, .03, 0, m); World.mesh(new T.SphereGeometry(.025, 6, 5), K.mat(0xb02a3a), 0, .075, 0, m); return m; };
  const silt = (K, t, x, y, z, a, w, h, o) => { const m = K.silt(t, w, h, o); m.position.set(x, y, z); m.rotation.y = a; return m; };
  Koht({
    id: 'haapsalu_villa_kuulus', nimi: 'Galerii ja kohvik', x: -68718.4, z: 53744.7, a: .175, r: 14, kaugus: 250, etak: [6125441], jata: true, takso: [-68716, 53751, .175], tapp: [],
    valis(K) {
      const B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(col), s);
      silt(K, 'GALERII ja KOHVIK', 0, 3.66, .16, 0, 3.6, .5, { bg: '#2e4a46', fg: '#f3ecda' });
      // a board with a painting and the menu beside the door
      B(1.5, 0, .25, 2.4, 1.15, .32, 0x5a3a26, true); silt(K, 'kohv 2 €\nkook 3 €\nkunst vaata', 1.95, .7, .33, 0, .8, .8, { bg: '#22302c', fg: '#f3ecda' });
      B(-1.9, .05, .2, -1.3, .45, .7, 0x9a5a3a, true); for (let i = 0; i < 5; i++) K.mesh(new T.SphereGeometry(.13, 6, 5), K.mat(i % 2 ? 0xc8486a : 0x4e7a3a), -1.85 + i * .12, .55 + (i % 2) * .08, .4 + (i % 3) * .08);
      K.uks(0, .1, 0, { to: 'kohvik', label: 'Astu kohvikusse', w: 1.2 });
    },
    sees: {
      kohvik: {
        h: 3.2, valgus: { taevas: 0xfff2dc, maa: 0x8a6a52 }, tee(K) {
          const G = () => K.G, B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(col), s);
          K.pind(-3.5, -7, 3.5, 0, 0); for (let i = 0; i < 14; i++) B(-3.5 + i * .5, -.1, -7, -3 + i * .5, 0, 0, i % 2 ? 0x8a6242 : 0x94694a);
          B(-3.7, 0, -7, -3.5, 3.2, 0, 0xd8c4a0, true); B(3.5, 0, -7, 3.7, 3.2, 0, 0xd8c4a0, true); B(-3.7, 0, -7.2, 3.7, 3.2, -7, 0x2e5a54, true); B(-3.7, 0, 0, 3.7, 3.2, .2, 0xd8c4a0, true); B(-3.7, 3.2, -7.2, 3.7, 3.3, .2, 0xf1ead8);
          B(-.6, 0, -.02, .6, 2.2, .01, 0x5a3a26);
          // the gallery: pictures in gold frames
          const PILT = [[0x7fa8c8, 0x4a7a5a, 0xf0d060], [0xe09060, 0x3a5a7a, 0xf8f0d0], [0x9ab8b0, 0xa05a4a, 0xffffff], [0x3a3a5a, 0x6a8a5a, 0xf0a040]];
          PILT.forEach(([taevas, maa, taht], i) => { const s = i < 2 ? -1 : 1, z = i % 2 ? -5 : -2.4, X = s * 3.5, q = (a, b, y0, y1, col, d) => B(Math.min(X, X - s * d), y0, z + a, Math.max(X, X - s * d), y1, z + b, col); q(-.72, .72, 1.18, 2.22, 0xc8a040, .03); q(-.64, .64, 1.26, 2.14, taevas, .04); q(-.64, .64, 1.26, 1.6, maa, .05); q(.1 - i * .15, .34 - i * .15, 1.82, 2.04, taht, .05); });
          // counter with cakes
          B(-2.2, 0, -5.9, 2.2, 1, -5.3, 0x6a4430, true); B(-2.3, 1, -5.95, 2.3, 1.06, -5.25, 0xe8dcc0);
          for (let i = 0; i < 5; i++) { K.mesh(new T.CylinderGeometry(.14, .14, .1, 10), K.mat([0xe8c890, 0x6a3a24, 0xf4eede, 0xc8486a, 0xd9a35a][i]), -1.5 + i * .5, 1.11, -5.6); K.mesh(new T.SphereGeometry(.03, 6, 5), K.mat(0xb02a3a), -1.5 + i * .5, 1.19, -5.6); }
          K.asi('kohvimasin', 1.7, -6.7, 0, { y: 0 }); B(1.3, 0, -7, 2.1, .9, -6.45, 0x6a4430, true);
          const pere = K.inimene({ x: -.3, z: -6.45, a: 0, nimi: 'kohvikuemand Mari', pose: 'seisab', jutt: ['kook on tänahommikune', 'pildid on kõik müügis', 'vanalinnas ei kiirustata', 'see sinine? mu vanaema aknast', 'lusikaid tagasi palun'], look: { top: 0x2e5a54, hair: 0x8a4a2a, age: 46, female: 1 } });
          for (const [x, z] of [[-2.2, -2.2], [2.2, -3.4]]) { K.asi('laud_ymar', x, z, 0); for (const s of [-1, 1]) { K.asi('tool', x, z + s * .75, s < 0 ? 0 : PI, {}); K.iste(x, z + s * .75, s < 0 ? 0 : PI, { h: .46 }); } K.mesh(new T.CylinderGeometry(.04, .03, .2, 6), K.mat(0x9ac0d0), x, .86, z); K.mesh(new T.SphereGeometry(.06, 6, 5), K.mat(0xd8486a), x, 1.02, z); }
          K.inimene({ x: 2.2, z: -4.15, a: 0, nimi: 'kunstnik Jaanus', pose: 'istub', jutt: ['maalin merd, müün kooke... ei, vastupidi', 'kolmas kohv. inspiratsioon', 'su sõber vaatas pilti tagurpidi', 'osta pilt, maksan võla'], look: { top: 0x7a3a2a, hair: 0x6a6a68, glasses: 1, age: 57 } });
          K.tegu({ id: 'kohv', x: -1.2, z: -4.7, r: 1.2, label: 'Telli kohv (2 €)', fn() { if (sook(K, 'kohvitass', 'tass kohvi', 2, tass(K, 0xf4f1e8), 'kuum ja kange') && !K.o.kohv) { K.o.kohv = 1; G().add(30, 'jõid vanalinna kohvi'); } } });
          K.tegu({ id: 'kook', x: .9, z: -4.7, r: 1.2, label: 'Telli tükk kooki (3 €)', fn() { if (sook(K, 'kohvikukook', 'tükk kooki', 3, kook(K), 'vanaema retsept') && !K.o.kook) { K.o.kook = 1; G().add(40, 'sõid galeriis kooki'); } } });
          K.tegu({ id: 'pilt', x: -2.7, z: -5, r: 1.2, label: 'Vaata pilti', fn() { const g = G(), n = K.o.pilt = (K.o.pilt || 0) + 1; g.say(g.P, ['meri. või supp', 'see maksab rohkem kui opel', 'pikalt vaadates hakkab meeldima'][(n - 1) % 3], 2.4); if (n == 3) { g.add(50, 'said kunstist aru'); g.say(pere, 'näed, kultuurne inimene', 2.4); } } });
          K.uks(0, 0, PI, { to: null, label: 'Mine välja', w: 1.2 });
          K.valgus(0, 2.8, -2.5, 0xffe8c0, 6, 8); K.valgus(0, 2.6, -5.8, 0xffdca0, 5, 6);
        }
      }
    }
  });
}
