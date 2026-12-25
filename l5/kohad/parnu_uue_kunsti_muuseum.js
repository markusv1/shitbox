// Uue Kunsti Muuseum (Esplanaadi 10), odd modern art in the former party house; the house stays, the yellow art and the door on its west end are ours. Frame: the door, +z out.
{
  const T = THREE, PI = Math.PI;
  const silt = (K, t, w, h, x, y, z, a = 0, bg = '#c8283c') => { const s = K.silt(t, w, h, { bg, fg: '#fff6e0' }); s.position.set(x, y, z); s.rotation.y = a; };
  Koht({
    id: 'parnu_uue_kunsti_muuseum', nimi: 'Uue Kunsti Muuseum', x: -12485.1, z: 116240.5, a: 4.8, r: 24, kaugus: 250, etak: [88217], jata: true, takso: [-12499.3, 116243.9, -2.88],
    valis(K) {
      const M = c => K.mat(c), o = K.o, G = () => K.G;
      silt(K, 'UUE KUNSTI MUUSEUM', 5.4, .6, 0, 3.1, .14);
      // a giant pink nose on a box, a chair on a pole
      K.box(2.6, 0, .9, 3.8, .8, 2.1, M(0xf0ece2)); const n = K.mesh(new T.ConeGeometry(.55, 1.7, 7), M(0xe88a80), 3.2, 1.65, 1.5); n.rotation.x = .25; for (const x of [2.9, 3.5]) K.mesh(new T.SphereGeometry(.3, 8, 6), M(0xe88a80), x, 1.05, 1.75);
      K.mesh(new T.CylinderGeometry(.07, .07, 3.4, 6), M(0x2c2c30), -3.2, 1.7, 1.5); K.ring(-3.2, 1.5, .2, 0, 4); for (const [x, y, z, w, h, d] of [[0, 3.45, 0, .7, .08, .7], [0, 3.85, -.32, .7, .8, .07], [-.3, 3.2, -.3, .07, .5, .07], [.3, 3.2, -.3, .07, .5, .07], [-.3, 3.2, .3, .07, .5, .07], [.3, 3.2, .3, .07, .5, .07]]) K.mesh(new T.BoxGeometry(w, h, d), M(0xf2c81c), -3.2 + x, y, 1.5 + z);
      K.uks(0, .35, 0, { to: 'saal', label: 'Astu muuseumi', w: 1.6 });
      K.tegu({ id: 'nina', x: 3.2, z: 3, label: 'Nuusuta nina', fn: () => { const g = G(), n = o.nina = (o.nina || 0) + 1; g.say(g.P, ['nina ei nuusuta vastu', 'aevastas. või olin mina', 'see nina on kellegi oma'][(n - 1) % 3], 2.4); if (n == 1) g.add(40, 'nuusutasid suurt nina'); } });
    },
    sees: {
      saal: { h: 4, valgus: { taevas: 0xffffff, maa: 0x9a9690 }, tee(K) {
        const G = () => K.G, o = K.o, M = c => K.mat(c), kast = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, M(c), s), heli = n => G().varu?.helid?.mangi(n, G().P?.p?.x, G().P?.p?.z, .8);
        kast(-7, -.2, -15, 7, 0, 0, 0xb89a70); K.pind(-6.8, -14.8, 6.8, -.15, 0); kast(-7, 4, -15, 7, 4.2, 0, 0xe8e8e8);
        for (const [x0, z0, x1, z1] of [[-7.2, -15, -6.8, 0], [6.8, -15, 7.2, 0], [-7, -15.2, 7, -14.8], [-7, -.15, 7, .15]]) kast(x0, 0, z0, x1, 4, z1, 0xf6f4ee, true);
        K.valgus(0, 3.5, -5, 0xffffff, 8, 14); K.valgus(0, 3.5, -12, 0xfff0e0, 7, 12);
        K.uks(0, -.25, PI, { to: null, label: 'Mine välja', w: 1.6 }); kast(-.7, 0, -.18, .7, 2.4, -.15, 0x5a3a26);
        const alus = (x, z, h = .9) => kast(x - .55, 0, z - .55, x + .55, h, z + .55, 0xfdfdf8, true);
        // the works
        alus(-4.5, -4, .6); K.mesh(new T.CylinderGeometry(.32, .2, .42, 12), M(0xf8f8f8), -4.5, .81, -4); kast(-4.85, .8, -4.5, -4.15, 1.5, -4.34, 0xf8f8f8);
        alus(4.5, -4); K.mesh(new T.SphereGeometry(.6, 14, 10), M(0xf4f0ea), 4.5, 1.55, -4); K.mesh(new T.SphereGeometry(.28, 10, 8), M(0x2a7a9a), 4.05, 1.55, -4); K.mesh(new T.SphereGeometry(.13, 8, 6), M(0x101010), 3.8, 1.55, -4);
        const tool = (x, y, z, a, c) => { const q = new T.Group(); q.position.set(x, y, z); q.rotation.set(a * .3, a, a * .2); K.g.add(q); K.lahti(q); for (const [u, v, w, W, H, D] of [[0, .45, 0, .5, .07, .5], [0, .8, -.22, .5, .65, .06], [-.2, .2, -.2, .06, .45, .06], [.2, .2, -.2, .06, .45, .06], [-.2, .2, .2, .06, .45, .06], [.2, .2, .2, .06, .45, .06]]) q.add(K.mesh(new T.BoxGeometry(W, H, D), M(c), u, v, w)); return q; };
        for (let i = 0; i < 5; i++) tool(-4.6 + (i % 2) * .15, i * .55, -10, i * 1.3, [0xc8283c, 0x2a6ab0, 0xf2c81c, 0x2a8a50, 0x8a3a90][i]); K.ring(-4.6, -10, .6, 0, 4);
        alus(4.5, -10, 1); const lill = K.mesh(new T.TorusKnotGeometry(.4, .12, 48, 6), M(0xe0602a), 4.5, 1.7, -10); K.lahti(lill); K.tick(dt => { lill.rotation.y += dt * (o.kaima ? 1.6 : .2); });
        // a marble lady, mosaic over what matters
        alus(0, -13.5, .5); const MA = 0xdcd8d0; K.mesh(new T.CylinderGeometry(.16, .28, 1.0, 8), M(MA), 0, 1, -13.5); K.mesh(new T.CylinderGeometry(.24, .17, .6, 8), M(MA), 0, 1.8, -13.5); K.mesh(new T.SphereGeometry(.18, 10, 8), M(MA), 0, 2.35, -13.5);
        for (const [y, n] of [[1.85, 6], [1.3, 4]]) for (let i = 0; i < n; i++) for (let j = 0; j < 2; j++) kast(-n * .05 + i * .1, y - j * .1, -13.22, -n * .05 + i * .1 + .095, y - j * .1 + .095, -13.19, [0xe0b090, 0xc89070, 0xf0c8a8][(i + j * 2) % 3]);
        for (const [x, y, z, w, h, c, d] of [[-6.77, 1.2, -7, 1.8, 1.4, 0xc8283c, 1], [6.77, 1.1, -7, 1.6, 1.8, 0x2a6ab0, -1]]) { kast(x - .02, y, z - w / 2, x + .02, y + h, z + w / 2, c); K.mesh(new T.SphereGeometry(.22, 8, 6), M(0xf2c81c), x + d * .04, y + h * .6, z + .2).scale.x = .2; }
        silt(K, 'PEALKIRI: PEALKIRI', 2.4, .35, 0, 3, -14.76, 0, '#22262e');
        kast(-1, .4, -7.6, 1, .5, -7, 0x3a3a40); kast(-.9, 0, -7.5, .9, .4, -7.1, 0x2c2c30); K.iste(-.5, -7.3, PI, { h: .5 }); K.iste(.5, -7.3, PI, { h: .5 });
        const vaht = K.inimene({ x: 2.6, z: -2.4, a: -.6, nimi: 'valvur Virve', pose: 'seisab', jutt: ['mitte katsuda', 'see tool on kunst, see teine on minu', 'ma ei saa ka aru, aga palk jookseb', 'vanasti istus siin partei. nüüd istub kunst'], look: { top: 0x1c1c20, hair: 0xc0c0c0, glasses: 1, age: 63, female: 1 } });
        const kunstnik = K.inimene({ x: -2.4, z: -11, a: .7, nimi: 'kunstnik Karl-Uku', pose: 'seisab', jutt: ['see nina väljendab ootust', 'sa vaatad valesti, vaata viltu', 'müün odavalt, kolm tuhat'], look: { top: 0xf2c81c, hair: 0x2a2018, age: 31 } });
        const tegu = (id, x, z, label, fn, x2 = {}) => K.tegu({ id, x, z, r: 1.5, label, fn, ...x2 });
        const imesta = (id, x, z, label, utle) => tegu(id, x, z, label, () => { const g = G(), n = o[id] = (o[id] || 0) + 1; g.say(g.P, utle[(n - 1) % utle.length], 2.6); if (n == 1) { g.add(40, 'imestasid kunsti üle'); o.n = (o.n || 0) + 1; if (o.n == 4) g.add(150, 'kogu näitus nähtud'); } });
        imesta('pott', -3.2, -3.8, 'Vaata potti', ['see on ju pott', 'kodus on samasugune, tasuta', 'kas tohib kasutada v']);
        imesta('silm', 3.2, -3.8, 'Vaata silma', ['ta vaatab vastu', 'pilgutas. ma nägin', 'nagu Kak hommikul']);
        imesta('toolid', -3.2, -9.6, 'Imetle toole', ['viis tooli ja istuda pole kuhugi', 'keegi koristas pooleli', 'see on geniaalne v']);
        imesta('daam', 0, -12, 'Uuri kuju', ['kunst. puhtalt kunsti pärast', 'mosaiik on originaalist parem', 'ema ütles, et ära vahi']);
        tegu('katsu', 3.2, -10, 'Puuduta kunsti', () => { const g = G(); o.kaima = o.kaima ? 0 : 1; heli('kolks'); g.say(vaht, 'MITTE KATSUDA', 2); g.hiljem?.(2, () => g.say(kunstnik, 'nüüd on see uus teos', 2.4)); if (!o.katsus) { o.katsus = 1; g.add(60, 'panid kunsti käima'); } });
      } }
    }, tapp: []
  });
}
