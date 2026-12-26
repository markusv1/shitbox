// Tõrva kultuurimaja: the town's house of parties: the hall with a stage, the band, a mirror ball and dancing, and the buffet. Frame: the middle of the front door, +z out of it, the rooms inside at -z.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X0 = 71716.3, Z0 = 157756.1, A = 321 * PI / 180;
  const PU = 0x9a7244, TU = 0x54381f, VA = 0xf1ece0, PN = 0x8e2430, KO = 0xe8c030, MU = 0x222228, KI = 0x9a968c;
  const maa = (K, x, z) => World.ground(...K.linna(x, z)) - World.ground(X0, Z0);
  const karp = (K, x0, z0, x1, z1, porand, sein, h) => { const b = (a, y0, c, d, y1, e, col, s = false) => K.box(a, y0, c, d, y1, e, K.mat(col), s);
    b(x0, -.2, z0, x1, 0, z1, porand); b(x0, h, z0, x1, h + .1, z1, 0xf6f2e8); b(x0 - .15, 0, z0 - .15, x1 + .15, h, z0, sein, true); b(x0 - .15, 0, z1, x1 + .15, h, z1 + .15, sein, true); b(x0 - .15, 0, z0, x0, h, z1, sein, true); b(x1, 0, z0, x1 + .15, h, z1, sein, true); K.pind(x0, z0, x1, z1, 0); return b; };
  const uks = (K, x, z, a, to, label) => { const s = Math.sin(a), c = Math.cos(a), dx = -s * .33, dz = -c * .33; K.uks(x, z, a, { to, label, w: 1.2 }); K.kastR(x + dx * .9, z + dz * .9, a, .65, .03, 0, 2.3, K.mat(TU), false); K.kastR(x + dx * .75, z + dz * .75, a, .07, .03, 1, 1.15, K.mat(KO), false); };
  const lamp = (K, x, z, y, col = 0xffe4b8) => { K.mesh(K.cyl(.3, .3, .08, 10), new T.MeshBasicMaterial({ color: 0xfff2c8 }), x, y, z); K.valgus(x, y - .3, z, col, 7, 11); };
  const asiK = (K, id, n, col, r, h, sook, joob = 0) => { const G = K.G; if (!G.item) return; G.item[id] ||= { n, joob, sook, make: () => { const g = new T.Group(); g.add(new T.Mesh(new T.CylinderGeometry(r, r, h, 10), K.mat(col))); return g; } }; G.take(id); };
  Koht({
    id: 'torva_kultuurimaja', nimi: 'Tõrva kultuurimaja', x: X0, z: Z0, a: A, r: 40, kaugus: 350, etak: [245831], jata: true, takso: [71712.2, 157761.2, -2.28],
    valis(K) {
      const g = () => K.G, o = K.o, y = Math.min(0, maa(K, 0, 1.2));
      K.uks(0, 0, 0, { to: 'saal', label: 'Astu kultuurimajja', w: 1.8 });
      K.box(-.9, y, .02, .9, 2.5, .1, K.mat(TU), false); K.box(-.03, 0, .1, .03, 2.5, .13, K.mat(KO), false); K.box(-2.2, 2.75, 0, 2.2, 3, 1.5, K.mat(VA), false);
      for (const x of [-2, 2]) { K.box(x - .12, y - .3, 1.22, x + .12, 2.75, 1.46, K.mat(VA)); }
      { const s = K.silt('TÕRVA KULTUURIMAJA', 4.2, .65, { bg: '#8e2430', fg: '#f6f2e8' }); s.position.set(0, 3.45, .2); }
      { const x = 4, z = 1.6, h = maa(K, x, z); K.box(x - .7, h + .6, z - .06, x + .7, h + 2, z, K.mat(TU), false); for (const s of [-.6, .6]) K.box(x + s - .06, h - .2, z - .06, x + s + .06, h + .6, z, K.mat(TU)); const s = K.silt('LAUPÄEVAL PIDU\nansambel Tõrvatilgad\nsissepääs: olemas', 1.3, 1.2, { bg: '#f4ecd0', fg: '#222228' }); s.position.set(x, h + 1.3, z + .02);
        K.tegu({ id: 'kuulutus', x, z: z + 1.2, y: h, r: 1.2, label: 'Loe kuulutust', fn: () => g().say(g().P, K.pick(['laupäeval pidu. täna on alati laupäev', 'Tõrvatilgad. kuulsin neist', 'riietus: vabalt valitud, aga olgu']), 2.6) }); }
      { const x = -4, z = 1.6, h = maa(K, x, z); K.asi('pink', x, z, 0, { y: h }); K.iste(x, z, 0, { h: .45, y: h }); }
    },
    sees: {
      saal: { h: 4.4, valgus: { taevas: 0xffe8d0, maa: 0x8a7868 }, tee(K) {
        const g = () => K.G, o = K.o, b = karp(K, -7, -13, 7, 0, PU, VA, 4.4);
        uks(K, 0, 0, PI, null, 'Mine välja'); uks(K, 7, -3.5, -H2, 'puhvet', 'Mine puhvetisse'); lamp(K, -4, -3, 4.2); lamp(K, 4, -3, 4.2); lamp(K, 0, -11.5, 4.2, 0xff70a0);
        for (let x = -6.5; x < 6; x += 2) b(x, 0, -9.6, x + 1, .012, -2, 0x8a6234);
        b(-6, 0, -13, 6, .7, -10.4, TU, true); b(-6, .7, -13, 6, .72, -10.4, PU);
        for (const s of [-1, 1]) { b(s * 7 - (s > 0 ? .6 : 0), .7, -10.6, s * 7 + (s < 0 ? .6 : 0), 4.4, -10.3, PN); b(s * 5.2 - .35, .72, -10.9, s * 5.2 + .35, 2, -10.5, MU); }
        b(-7, 3.7, -10.6, 7, 4.4, -10.3, PN);
        { const s = K.silt('TÕRVATILGAD', 4, .8, { bg: '#222228', fg: '#e8c030' }); s.position.set(0, 2.9, -12.95); }
        const L = [['laulja Kadri', -1.2, 0x2a6fb0, 1, 31], ['lõõtsamees Ants', 1.5, 0x6a2a2a, 0, 69], ['trummar Sass', -3.4, 0x2a2a30, 0, 27]].map(([nimi, x, top, female, age]) => K.inimene({ x, z: -11.8, y: .72, a: 0, nimi, pose: 'tootab', jutt: ['soovilugu maksab õlle', 'mängime kuni elekter otsas', 'see laul on kõigil peas', 'trummi ei katsu', 'järgmine on aeglane, võta julgust'], look: { top, hair: female ? 0xd8b060 : 0x8a8a8a, female, age } }));
        b(1.1, 1.5, -11.45, 1.9, 1.95, -11.25, PN); K.mesh(K.cyl(.4, .4, .5, 12), K.mat(PN), -3.4, 1, -11.2); K.mesh(K.cyl(.02, .02, 1.3, 6), K.mat(MU), -1.2, 1.35, -11.25); K.mesh(K.sph(.07, 8, 6), K.mat(MU), -1.2, 2.05, -11.25);
        const pall = K.mesh(new T.IcosahedronGeometry(.45, 1), new T.MeshStandardMaterial({ color: 0xdde4f0, metalness: .7, roughness: .25, flatShading: true }), 0, 3.6, -6); K.lahti(pall); K.mesh(K.cyl(.015, .015, .5, 4), K.mat(MU), 0, 4.15, -6);
        K.tick(dt => pall.rotation.y += dt * .5);
        for (const [x, z] of [[-2, -5.5], [2.2, -7]]) K.inimene({ x, z, a: K.rnd() * 6, pose: 'tantsib', nimi: x < 0 ? 'tantsija Ülle' : 'tantsija Rein', jutt: ['üks samm vasakule, kaks õlut', 'ma ei tantsi, ma liigun', 'naabrivalve tantsib ka', 'kingad pigistavad, süda mitte'], look: x < 0 ? { top: 0x3a8a6a, hair: 0x9a4a2a, female: 1, age: 58 } : { top: 0xd8d0c0, hair: 0x6a6a6a, age: 61 } });
        for (const z of [-2.4, -4.6, -6.8]) { K.asi('pink', -6.4, z, H2, {}); K.iste(-6.4, z, H2, { h: .45 }); }
        K.tegu({ id: 'tantsi', x: .3, z: -4, r: 1.6, label: 'Tantsi', fn: () => { const G = g(); o.tants = (o.tants || 0) + 1; G.cheer?.(G.P); G.fx?.('choir'); G.say(G.P, K.pick(['puusad ärkasid', 'see oli polka, mitte võitlus', 'põrand on libe, mina ka', 'HOPP']), 2.4); if (o.tants == 3) G.add(80, 'tantsisid Tõrva saali soojaks'); } });
        K.tegu({ id: 'laula', x: -1.2, z: -9.7, r: 1.3, label: 'Laula lavale kaasa', fn: () => { const G = g(); G.fx?.('choir'); G.say(G.P, K.pick(['SINA JA MINA JA ÕLU', 'sõnu ei tea, häält on', 'LAA LAA LAAAA']), 2.4); G.say(L[0], K.pick(['mitte mikrisse', 'peaaegu noodis', 'kõvemini, taga ei kuule']), 2.6); if (!o.laul) { o.laul = 1; G.add(50, 'laulsid Tõrva peol'); } } });
      } },
      puhvet: { h: 3.2, valgus: { taevas: 0xfff0d8, maa: 0xa09080 }, tee(K) {
        const g = () => K.G, o = K.o, b = karp(K, 7.2, -8, 13.5, 0, 0x8a6a4a, 0xe0d4b4, 3.2);
        uks(K, 7.2, -3.5, H2, 'saal', 'Mine saali'); lamp(K, 10.3, -2.5, 3); lamp(K, 10.3, -6, 3);
        b(8.2, 0, -6.4, 12.6, 1.05, -5.8, TU, true); b(8.1, 1.05, -6.45, 12.7, 1.12, -5.75, PU);
        for (const y of [1.3, 1.9]) { b(8.4, y, -8, 12.4, y + .06, -7.7, PU); for (let x = 8.6; x < 12.3; x += .4) K.mesh(K.cyl(.07, .07, .32, 6), K.mat([0x3a6a2a, 0x7a3a1a, 0x2a4a7a][(x * 7 | 0) % 3]), x, y + .22, -7.85); }
        for (let i = 0; i < 6; i++) { const x = 9 + i * .3; b(x, 1.12, -6.2, x + .22, 1.15, -6, 0x3a2410); b(x + .02, 1.15, -6.18, x + .2, 1.17, -6.02, 0xc8d0d8); }
        const p = K.inimene({ x: 10.4, z: -7.1, a: 0, nimi: 'puhvetipidaja Tiiu', pose: 'seisab', jutt: ['kiluvõileib on värske. umbes', 'õlu on külm, mina soe', 'võlgu ei anna, naabrile ka mitte', 'tantsi enne, joo pärast. v vastupidi'], look: { top: 0xf0ece0, hair: 0xb8b8b8, female: 1, age: 64 } });
        const ost = (h, f) => () => { const G = g(); if (!G.maksa?.(h)) return G.say(p, 'raha on otsas, kallis', 2.2); G.fx?.('cash'); f(G); };
        K.tegu({ id: 'olu', x: 8.9, z: -5, r: 1, label: 'Osta õlu (3 €)', fn: ost(3, G => G.take('beer')) });
        K.tegu({ id: 'kilu', x: 10.4, z: -5, r: 1, label: 'Osta kiluvõileib (2 €)', fn: ost(2, G => { asiK(K, 'torva_kilu', 'kiluvõileib', 0x3a2410, .09, .05, 1); G.say(p, 'muna on peal, ära nurise', 2.2); if (!o.kilu) { o.kilu = 1; G.add(30, 'ostsid puhvetist kiluvõileiva'); } }) });
        K.tegu({ id: 'morss', x: 11.9, z: -5, r: 1, label: 'Osta morss (1 €)', fn: ost(1, G => { asiK(K, 'torva_morss', 'morss', 0xb02a40, .045, .13, 0); G.say(p, 'jõhvikas, oma', 2); }) });
        for (const [x, z] of [[9, -2], [11.8, -3]]) { K.asi('laud_ymar', x, z, 0, {}); for (const s of [-.9, .9]) { K.asi('tool', x + s, z, -s / .9 * H2, {}); K.iste(x + s, z, -s / .9 * H2, { h: .45 }); } }
      } }
    }
  });
}
