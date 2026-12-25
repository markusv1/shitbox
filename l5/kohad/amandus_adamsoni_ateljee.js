// Amandus Adamsoni ateljeemuuseum in Paldiski: the sculptor's little summer house (it stays as it is, with a sign, a bench and a figure in the garden); inside the studio with a tall north window, clay and figures, and a small room with a stove. Frame: the middle of the house, +z out of its door.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const kujud = K => {
    const M = c => K.mat(c), m = (geo, c, x, y, z, rx = 0, ry = 0, rz = 0) => { const q = K.mesh(geo, M(c), x, y, z); q.rotation.set(rx, ry, rz); return q; };
    const sokkel = (x, z, h, c = 0x5a4a3a) => { K.box(x - .35, 0, z - .35, x + .35, h, z + .35, M(c)); K.box(x - .42, h - .08, z - .42, x + .42, h, z + .42, M(0x3a3028), false); };
    // a standing figure in a long robe
    const inimkuju = (x, y, z, c, k = 1, rz = 0) => { m(new T.ConeGeometry(.19 * k, .7 * k, 9), c, x, y + .35 * k, z, 0, 0, rz); m(new T.SphereGeometry(.1 * k, 9, 7), c, x - rz * .72 * k, y + .76 * k, z); for (const q of [-1, 1]) m(new T.CylinderGeometry(.028 * k, .028 * k, .34 * k, 5), c, x + q * .11 * k, y + .47 * k, z, 0, 0, q * .5); };
    return { M, m, sokkel, inimkuju };
  };
  Koht({
    id: 'amandus_adamsoni_ateljee', nimi: 'Amandus Adamsoni ateljee', x: -38506, z: 8976, a: 2.04, r: 16, kaugus: 250, jata: true, etak: [14652], takso: [-38498, 8966, 0],
    valis(K) {
      const G = () => K.G, o = K.o, { M, m, sokkel, inimkuju } = kujud(K);
      const maa = (x, z) => { const W = K.G?.W; return W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0; };
      K.uks(.11, 3.3, 0, { to: 'atelje', label: 'Astu ateljeesse' });
      const s = K.silt('AMANDUS ADAMSONI\nATELJEEMUUSEUM', 1.5, .55, { bg: '#2d4034', fg: '#f4ecd4' }); s.position.set(-2.7, maa(-2.7, 3.3) + 2.45, 3.22);
      // a figure by the path
      { const x = 3.6, z = 4.4, h = maa(x, z); K.box(x - .35, h - .3, z - .35, x + .35, h + .9, z + .35, M(0x9a948a)); inimkuju(x, h + .9, z, 0x6a7a68, 1.2);
        K.tegu({ id: 'aiakuju', x, z: z + 1.1, y: h, r: 1.2, label: 'Vaata kuju', fn: () => { const g = G(); g.say(g.P, K.pick(['rohelisem kui mina hommikul', 'seisab paremini kui Kerb', 'ta on siin terve talve väljas']), 2.4); if (!o.aed) { o.aed = 1; g.add(30, 'vaatasid aiakuju'); } } }); }
    },
    sees: {
      atelje: { tee(K) {
        const G = () => K.G, o = K.o, { M, m, sokkel, inimkuju } = kujud(K), V = 0xd8d0bc, PU = 0x7a5a3a, SAVI = 0x9a6a4a;
        K.pind(-4, -5, 4, 3, 0);
        K.box(-4.2, -.1, -5.2, 4.2, 0, 3.2, M(0x8a6a48), false); K.box(-4.2, 3.6, -5.2, 4.2, 3.7, 3.2, M(0xefe9da), false);
        K.box(-4.2, 0, -5.2, 4.2, 3.6, -5, M(V)); K.box(-4.2, 0, 3, 4.2, 3.6, 3.2, M(V)); K.box(4, 0, -5, 4.2, 3.6, 3, M(V)); K.box(-4.2, 0, -5, -4, 3.6, 3, M(V));
        K.box(-.55, 0, 2.95, .55, 2.2, 3, M(0x4a3020), false); K.box(-4, 0, -1.55, -3.95, 2.2, -.45, M(0x4a3020), false);
        K.uks(0, 3, PI, { to: null, label: 'Mine välja' }); K.uks(-4, -1, H2, { to: 'tuba', label: 'Astu tuppa' });
        // the tall window
        { const q = new T.MeshBasicMaterial({ color: 0xcfe4f2 }); K.box(-2.2, 1, -5, 2.2, 3.4, -4.97, q, false); for (let x = -2.2; x <= 2.21; x += 1.1) K.box(x - .035, 1, -4.98, x + .035, 3.4, -4.94, M(0x4a3a2a), false); for (const y of [1, 2.2, 3.4]) K.box(-2.25, y - .04, -4.98, 2.25, y + .04, -4.93, M(0x4a3a2a), false); }
        K.valgus(0, 3, -3, 0xf2f6ff, 8, 9); K.valgus(1, 3, 1, 0xffe0b0, 6, 8);
        // the modelling stand and the clay on it
        const sx = .2, sz = -2.4; m(new T.CylinderGeometry(.05, .28, 1, 6), PU, sx, .5, sz); m(new T.CylinderGeometry(.34, .34, .07, 12), PU, sx, 1.03, sz); K.ring(sx, sz, .36, 0, 1.2);
        const savi = new T.Group(); K.g.add(savi); { const q = K.mesh(new T.SphereGeometry(.22, 9, 7), M(SAVI), 0, .2, 0), n = K.mesh(new T.ConeGeometry(.05, .14, 5).rotateX(H2), M(SAVI), 0, .2, .25), k = [-1, 1].map(s => K.mesh(new T.ConeGeometry(.07, .14, 5), M(SAVI), s * .13, .42, 0)); savi.add(q, n, ...k); savi.position.set(sx, 1.06, sz); }
        K.lahti(savi); const vorm = n => { savi.children[2].visible = savi.children[3].visible = n >= 2; savi.children[1].visible = n >= 1; savi.scale.set(1, n ? 1 : .6, 1); }; vorm(o.savi || 0);
        K.tegu({ id: 'savi', x: sx, z: sz + 1, r: 1.1, label: () => (o.savi || 0) < 2 ? 'Voli savi' : 'Patsuta savi lapikuks', fn: () => { const g = G(); o.savi = ((o.savi || 0) + 1) % 3; vorm(o.savi); g.say(g.P, ['uus algus', 'nina on juba olemas', 'see on KAKU. täpselt'][o.savi], 2.2); if (o.savi == 2 && !o.kaku) { o.kaku = 1; g.add(90, 'volisid savist Kaku'); g.hiljem?.(2.4, () => g.say(G2, 'kunstiks liiga aus', 2.6)); } } });
        // figures on their plinths: the sigh of the ship, dawn and dusk, a model of a monument, a head
        sokkel(-2.6, -4.2, .9); for (let i = 0; i < 3; i++) m(new T.TorusGeometry(.18 + i * .05, .07, 5, 9, PI), 0xd8d4c8, -2.6 + (i - 1) * .14, .92, -4.2, 0, i * .5); inimkuju(-2.6, 1, -4.2, 0xe8e4d8, .7, .55);
        sokkel(2.7, -4.2, .9); inimkuju(2.54, .9, -4.2, 0xe8e4d8, .8, -.2); inimkuju(2.86, .9, -4.2, 0xc8b898, .8, .2);
        sokkel(3.3, -1.4, .9, 0x6a6660); m(new T.BoxGeometry(.34, .3, .34), 0x8a867e, 3.3, 1.05, -1.4); inimkuju(3.3, 1.2, -1.4, 0x5a6a5a, .75); for (const q of [-1, 1]) m(new T.ConeGeometry(.1, .45, 3), 0x5a6a5a, 3.3 + q * .2, 1.68, -1.45, 0, 0, -q * .7); m(new T.BoxGeometry(.03, .4, .03), 0xc8a040, 3.3, 2.02, -1.3); m(new T.BoxGeometry(.18, .03, .03), 0xc8a040, 3.3, 2.1, -1.3);
        sokkel(3.3, .9, 1.2); m(new T.SphereGeometry(.16, 10, 8).scale(1, 1.2, 1), 0xb8b2a4, 3.3, 1.5, .9); m(new T.BoxGeometry(.4, .16, .24), 0xb8b2a4, 3.3, 1.26, .9);
        const vaata = (id, x, z, utle, teine) => K.tegu({ id, x, z, r: 1.1, label: 'Vaata skulptuuri', fn: () => { const g = G(); g.say(g.P, utle, 2.2); g.hiljem?.(2.3, () => g.say(G2, teine, 2.8)); if (!o[id]) { o[id] = 1; g.add(40, 'vaatasid skulptuuri'); } } });
        vaata('laev', -2.6, -3.2, 'keegi on merehädas', 'see on laeva viimne ohe'); vaata('koit', 2.6, -3.2, 'need kaks peaaegu musivad', 'Koit ja Hämarik. saavad kokku korra aastas'); vaata('ingel', 2.3, -1.4, 'ingel ristiga', 'väike mudel. päris seisab mere ääres'); vaata('pea', 2.3, .9, 'tõsine onu', 'ära teda silitama hakka');
        // work bench with chisels, a stool
        K.box(-4, .82, .4, -3.1, .9, 2.4, M(PU)); for (const z of [.5, 2.25]) K.box(-3.9, 0, z, -3.75, .82, z + .1, M(PU), false); for (let i = 0; i < 6; i++) K.box(-3.75 + (i % 2) * .1, .9, .6 + i * .28, -3.35, .93, .66 + i * .28, M(i % 2 ? 0x9aa0a6 : 0xc8a060), false); m(new T.CylinderGeometry(.09, .09, .2, 8), PU, -3.5, 1, 2.2, H2);
        K.box(1.1, 0, -.9, 1.55, .5, -.45, M(PU)); K.iste(1.32, -.68, PI, { h: .5 });
        const G2 = K.inimene({ x: -1.8, z: 1.4, a: 2.3, nimi: 'giid Helgi', pose: 'seisab', jutt: ['näpud kujude küljest ära', 'see oli kujuri suvemaja', 'kujur tegi siin tööd ja suitsu', 'meil käib päevas kuni neli inimest', 'tolmu pühin ainult reedeti'], look: { top: 0x6a2f4a, hair: 0xb8b0a8, age: 62, female: 1, glasses: 1 } });
        K.tegu({ id: 'meisel', x: -2.6, z: 1.4, r: 1, label: 'Haara meisel', taga: 1, fn: () => { const g = G(); g.say(G2, K.pick(['PANE TAGASI', 'see meisel on vanem kui sina', 'kivi pole sulle midagi teinud']), 2.4); } });
      } },
      tuba: { tee(K) {
        const G = () => K.G, o = K.o, { M, m } = kujud(K), V = 0x9ab09a, PU = 0x5a3a24;
        K.pind(-9, -4, -4, 2, 0);
        K.box(-9.2, -.1, -4.2, -3.8, 0, 2.2, M(0x7a5a3a), false); K.box(-9.2, 3, -4.2, -3.8, 3.1, 2.2, M(0xefe9da), false);
        K.box(-9.2, 0, -4.2, -3.8, 3, -4, M(V)); K.box(-9.2, 0, 2, -3.8, 3, 2.2, M(V)); K.box(-9.2, 0, -4, -9, 3, 2, M(V)); K.box(-4, 0, -4, -3.8, 3, 2, M(V));
        K.box(-4.05, 0, -1.55, -4, 2.2, -.45, M(0x4a3020), false);
        K.uks(-4, -1, -H2, { to: 'atelje', label: 'Mine ateljeesse' }); K.valgus(-6.5, 2.6, -1, 0xffd8a0, 7, 8);
        K.box(-7.8, 0, -1.9, -6, .03, -.1, M(0x8a3a34), false);
        K.box(-9, 0, -4, -8, 2.2, -3.1, M(0xd8d4c4)); m(new T.BoxGeometry(.45, .5, .04), 0x1c1a18, -8.5, .75, -3.08); m(new T.BoxGeometry(.25, .2, .02), 0xe8802a, -8.5, .68, -3.05);
        K.tegu({ id: 'ahi', x: -8.4, z: -2.4, r: 1.1, label: 'Soojenda käsi', fn: () => { const g = G(); g.say(g.P, K.pick(['soe nagu saun', 'mõned sõrmed on tagasi', 'siin võiks talveunne jääda']), 2.2); g.varu?.elu?.lahe(8); if (!o.ahi) { o.ahi = 1; g.add(30, 'soojendasid käsi'); } } });
        // armchair
        K.box(-8.9, 0, .5, -8.1, .45, 1.4, M(0x4a5a3a)); K.box(-9, .45, .5, -8.75, 1.15, 1.4, M(0x4a5a3a), false); for (const z of [.45, 1.35]) K.box(-8.9, .45, z, -8.15, .65, z + .12, M(0x4a5a3a), false); K.iste(-8.4, .95, H2, { h: .47 });
        // writing table and framed photographs
        K.box(-6.9, .72, -4, -5.1, .8, -3.2, M(PU)); for (const x of [-6.8, -5.3]) K.box(x, 0, -3.95, x + .1, .72, -3.3, M(PU), false); m(new T.BoxGeometry(.4, .02, .3), 0xf0ead8, -6.3, .81, -3.5, 0, .3); m(new T.CylinderGeometry(.05, .06, .1, 8), 0x2a3a6a, -5.6, .85, -3.6);
        for (const [x, y, w, h] of [[-7, 1.9, .5, .6], [-6.2, 2.1, .7, .5], [-5.3, 1.8, .45, .55], [-6.1, 1.45, .4, .3]]) { K.box(x - w / 2, y - h / 2, -4, x + w / 2, y + h / 2, -3.97, M(0xb08a3a), false); K.box(x - w / 2 + .05, y - h / 2 + .05, -3.98, x + w / 2 - .05, y + h / 2 - .05, -3.95, M(0x8a7a64), false); m(new T.CircleGeometry(Math.min(w, h) * .2, 10), 0xd8c4a4, x, y + .05, -3.94); }
        K.tegu({ id: 'pildid', x: -6, z: -2.6, r: 1.1, label: 'Vaata pilte', fn: () => { const g = G(); g.say(g.P, K.pick(['kõigil on vuntsid', 'keegi ei naerata', 'üks on nagu Boge vanaisa']), 2.4); if (!o.pildid) { o.pildid = 1; g.add(30, 'vaatasid perepilte'); } } });
        K.box(-4.8, 0, .9, -4, 1.9, 1.9, M(PU)); for (const y of [.5, 1, 1.5]) K.box(-4.83, y, .95, -4.8, y + .04, 1.85, M(0xc8a060), false);
        K.tegu({ id: 'kapp', x: -5.6, z: 1.4, r: 1, label: 'Piilu kappi', taga: 1, fn: () => { const g = G(); g.say(g.P, K.pick(['ainult vanad tassid', 'koipallid. terve pere', 'viina ei ole. kontrollisin']), 2.4); } });
      } }
    }, tapp: []
  });
}
