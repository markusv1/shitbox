// Sangaste rukkimaja: the rye house by the road: the bread room with the big oven and the little rye museum with a quern, sheaves and a flail. Frame: the middle of the door of the house, +z out of it (north), the rooms inside at -z.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X0 = 95840.6, Z0 = 165203.5, A = 201 * PI / 180;
  const PU = 0x8a6238, TU = 0x54381f, VA = 0xf1ead8, TE = 0x9a4a34, RU = 0xd8b450, KI = 0x8d8a82, MU = 0x26221e, LE = 0x6a3a18;
  const karp = (K, x0, z0, x1, z1, porand, sein, h = 3.2) => { const b = (a, y0, c, d, y1, e, col, s = false) => K.box(a, y0, c, d, y1, e, K.mat(col), s);
    b(x0, -.2, z0, x1, 0, z1, porand); b(x0, h, z0, x1, h + .1, z1, 0xf6f0e2); b(x0 - .15, 0, z0 - .15, x1 + .15, h, z0, sein, true); b(x0 - .15, 0, z1, x1 + .15, h, z1 + .15, sein, true); b(x0 - .15, 0, z0, x0, h, z1, sein, true); b(x1, 0, z0, x1 + .15, h, z1, sein, true);
    for (let z = z0 + 1; z < z1; z += 2.2) b(x0, h - .18, z, x1, h, z + .2, TU); K.pind(x0, z0, x1, z1, 0); return b; };
  const uks = (K, x, z, a, to, label) => { const s = Math.sin(a), c = Math.cos(a), dx = -s * .33, dz = -c * .33; K.uks(x, z, a, { to, label, w: 1.2 }); K.kastR(x + dx * .9, z + dz * .9, a, .65, .03, 0, 2.3, K.mat(PU), false); K.kastR(x + dx * .75, z + dz * .75, a, .07, .03, 1, 1.15, K.mat(0xe8c030), false); };
  const lamp = (K, x, z) => { K.mesh(K.cyl(.3, .3, .08, 10), new T.MeshBasicMaterial({ color: 0xfff2c8 }), x, 2.95, z); K.valgus(x, 2.6, z, 0xffdca0, 7, 10); };
  const vihk = (K, x, y, z) => { K.mesh(K.cyl(.1, .24, .75, 7), K.mat(RU), x, y + .37, z); K.mesh(K.cyl(.28, .1, .45, 7), K.mat(0xe4c464), x, y + .95, z); K.mesh(K.cyl(.13, .13, .07, 7), K.mat(TE), x, y + .73, z); };
  const leib = (K, x, y, z) => { const m = K.mesh(K.sph(.2, 8, 6), K.mat(LE), x, y, z); m.scale.set(1.3, .6, .9); return m; };
  const ese = (K, id, n, col) => { const G = K.G; if (!G.item) return; G.item[id] ||= { n, joob: 0, sook: 1, make: () => { const m = new T.Mesh(new T.SphereGeometry(.11, 8, 6), K.mat(col)); m.scale.set(1.3, .65, .9); const g = new T.Group(); g.add(m); return g; } }; G.take(id); };
  const tuba = tee => ({ h: 3.2, valgus: { taevas: 0xfff0d8, maa: 0xa89878 }, tee });
  Koht({
    id: 'sangaste_rukkimaja', nimi: 'Sangaste rukkimaja', x: X0, z: Z0, a: A, r: 30, kaugus: 300, etak: [373376], jata: true, takso: [95853, 165193.5, 1.97],
    valis(K) {
      const g = () => K.G, o = K.o;
      K.uks(0, 0, 0, { to: 'leivatuba', label: 'Astu rukkimajja', w: 1.4 });
      K.box(-.7, 0, .02, .7, 2.35, .1, K.mat(PU), false); K.box(.4, 1, .1, .52, 1.15, .14, K.mat(0xe8c030), false); K.box(-1.3, 2.55, 0, 1.3, 2.7, 1, K.mat(TE), false);
      { const s = K.silt('SANGASTE RUKKIPESA\nleib · rukkimuuseum', 3, .8, { bg: '#f1ead8', fg: '#5a3010' }); s.position.set(0, 3.3, .12); }
      for (const x of [-1.7, 1.7]) { vihk(K, x, 0, .55); K.ring(x, .55, .28, -.5, 1.2); }
      { const m = K.mesh(K.cyl(.7, .7, .25, 14), K.mat(KI), 3.6, .68, .8); m.rotation.x = H2 - .15; const n = K.mesh(K.cyl(.12, .12, .3, 8), K.mat(MU), 3.6, .68, .82); n.rotation.x = H2 - .15; K.takista(2.9, -.5, .6, 4.3, 1.4, 1); }
      K.asi('pink', -3.6, 1, 0, {}); K.iste(-3.6, 1, 0, { h: .45 });
      K.tegu({ id: 'veski', x: 3.6, z: 1.8, r: 1.2, label: 'Patsuta veskikivi', fn: () => { g().say(g().P, K.pick(['raske. jätan siia', 'see on jahvatanud küll', 'külm ja aus']), 2.2); if (!o.kivi) { o.kivi = 1; g().add(20, 'patsutasid veskikivi'); } } });
    },
    sees: {
      leivatuba: tuba(K => {
        const g = () => K.G, o = K.o, b = karp(K, -4.5, -8, 4.5, 0, 0x9a7a50, VA);
        uks(K, 0, 0, PI, null, 'Mine välja'); uks(K, -4.5, -3, H2, 'muuseum', 'Mine rukkimuuseumi'); lamp(K, -2, -3); lamp(K, 2, -5.5);
        b(1.2, 0, -8, 4.2, 1, -6.4, 0xe6dcc8, true); b(1.2, 1, -8, 4.2, 2.3, -6.6, VA); b(2, 1.05, -6.62, 3.4, 1.75, -6.55, MU); b(2.4, 2.3, -8, 3.1, 3.2, -7.4, 0xe6dcc8); b(1.9, .98, -6.6, 3.5, 1.06, -6.2, KI);
        const tuli = [0, 1, 2].map(i => { const m = K.mesh(new T.ConeGeometry(.14, .4, 6), new T.MeshBasicMaterial({ color: i == 1 ? 0xffd040 : 0xff7820 }), 2.3 + i * .4, 1.25, -6.55); K.lahti(m); return m; });
        K.valgus(2.7, 1.4, -5.9, 0xff8830, 5, 5);
        b(-3.8, 0, -7.6, -1.4, .7, -6.6, TU, true); b(-3.6, .7, -7.45, -1.6, .85, -6.75, 0x8a7458); const tainas = K.mesh(K.sph(.4, 10, 6), K.mat(0x9a8260), -2.6, .85, -7.1); tainas.scale.set(1.6, .5, .8); K.lahti(tainas);
        for (const y of [1.3, 1.9]) { b(-4.45, y, -7.6, -4.05, y + .06, -4.4, PU); for (let z = -7.3; z < -4.4; z += .65) leib(K, -4.25, y + .18, z); }
        b(-.6, .72, -4.4, 1.6, .8, -3.2, PU); b(-.5, 0, -4.3, 1.5, .72, -3.3, TU, true); leib(K, .1, .93, -3.8); b(.6, .8, -4, .9, 1.1, -3.7, 0xc8b090);
        for (const x of [-.3, 1.3]) { K.asi('taburet', x, -2.6, PI, {}); K.iste(x, -2.6, PI, { h: .45 }); }
        const p = K.inimene({ x: .2, z: -6.4, a: 0, nimi: 'pagar Aime', pose: 'tootab', jutt: ['juuretis on vanem kui sina', 'leiba ei visata, leiba süüakse', 'käed puhtaks, siis tainasse', 'rukkikrahv kiidaks heaks', 'ahi ei küsi, kas sul on kiire'], look: { top: 0xf0ece0, hair: 0x9a5a3a, age: 55, female: 1 } });
        let kypseb = 0, valmis = 0, sot = 0;
        K.tick((dt, t) => { tuli.forEach((m, i) => m.scale.y = 1 + Math.sin(t * 7 + i * 2) * .25); if (sot > 0) { sot -= dt; tainas.scale.y = .5 + Math.abs(Math.sin(sot * 7)) * .18; } if (kypseb > 0 && (kypseb -= dt) <= 0) { valmis = 1; g().say(p, 'leib on valmis, haista', 2.6); } });
        K.tegu({ id: 'sotku', x: -2.6, z: -5.9, r: 1.2, label: 'Sõtku tainast', fn: () => { sot = 1.6; g().say(g().P, K.pick(['käed kuni küünarnukini', 'see kleepub igale poole', 'nagu savi, aga söödav']), 2.2); if (!o.sotkus) { o.sotkus = 1; g().add(40, 'sõtkusid leivatainast'); } } });
        K.tegu({ id: 'ahju', x: 2.7, z: -5.5, r: 1.2, label: () => valmis ? 'Võta leib ahjust' : 'Pista päts ahju', on: () => kypseb <= 0, fn: () => { const G = g(); if (valmis) { valmis = 0; ese(K, 'rukkipats', 'soe rukkileib', LE); G.say(G.P, 'KUUM. aga ilus', 2.2); if (!o.kypsetas) { o.kypsetas = 1; G.add(120, 'küpsetasid leiba'); } } else { kypseb = 8; G.fx?.('clank'); G.say(p, 'nüüd oota, ära piilu', 2.2); } } });
        K.tegu({ id: 'maitse', x: .2, z: -2.4, r: 1.1, label: 'Söö leiva ja võiga', fn: () => { g().fx?.('gulp'); g().say(g().P, K.pick(['soe leib ja või. kõik', 'see on parem kui kebab', 'võtan veel, keegi ei loe']), 2.4); if (!o.soi) { o.soi = 1; g().add(30, 'sõid Sangaste leiba'); } } });
      }),
      muuseum: tuba(K => {
        const g = () => K.G, o = K.o, b = karp(K, -12.5, -8, -4.8, 0, PU, 0xd8c8a0);
        uks(K, -4.8, -3, -H2, 'leivatuba', 'Mine leivatuppa'); lamp(K, -8.6, -2.5); lamp(K, -8.6, -6);
        for (const [x, z] of [[-12, -7.4], [-11.3, -7.5], [-12, -6.6], [-5.5, -7.4]]) { vihk(K, x, 0, z); K.ring(x, z, .26); }
        K.ring(-9, -5.2, .55); K.mesh(K.cyl(.5, .55, .6, 12), K.mat(TU), -9, .3, -5.2); K.mesh(K.cyl(.42, .42, .15, 14), K.mat(KI), -9, .68, -5.2);
        const kivi = new T.Group(); kivi.position.set(-9, .84, -5.2); K.mesh(K.cyl(.4, .4, .15, 14), K.mat(0x7a776f), 0, 0, 0, kivi); K.mesh(K.cyl(.035, .035, .45, 6), K.mat(PU), .3, .25, 0, kivi); K.g.add(kivi); K.lahti(kivi); let p = 0;
        K.tick(dt => { if (p > 0) { p -= dt; kivi.rotation.y += dt * 5; } });
        K.tegu({ id: 'jahvata', x: -9, z: -4.1, r: 1.1, label: 'Jahvata käsikiviga', fn: () => { p = 2.5; g().fx?.('swing'); g().say(g().P, K.pick(['tund aega, üks peotäis', 'käsi väsis juba', 'vanasti tehti nii hommikuti']), 2.4); if (!o.jahvatas) { o.jahvatas = 1; g().add(40, 'jahvatasid rukist'); } } });
        { const m = K.mesh(K.cyl(.04, .04, 1.5, 6), K.mat(PU), -12.42, 1.6, -3.6); m.rotation.x = .3; const n = K.mesh(K.cyl(.07, .07, .7, 6), K.mat(TU), -12.4, 2.3, -3.1); n.rotation.x = 1.3; }
        b(-12.5, 0, -2.4, -11.6, .05, -.8, RU);
        K.tegu({ id: 'koot', x: -11.5, z: -2.2, r: 1.2, label: 'Peksa rukist koodiga', fn: () => { g().fx?.('hit'); g().cheer?.(g().P); g().say(g().P, K.pick(['PAKS. PAKS. PAKS', 'terad lendavad silma', 'trenn tehtud']), 2.2); } });
        { const s = K.silt('RUKKIKRAHVI SORT\naretatud siinsamas, 1875', 2.6, .8, { bg: '#f1ead8', fg: '#4a2a10' }); s.position.set(-8.6, 2.2, -7.96); }
        b(-9.8, 0, -7.8, -7.4, .9, -7, TU, true); b(-9.7, .9, -7.75, -7.5, .94, -7.05, VA); for (let i = 0; i < 4; i++) { b(-9.5 + i * .55, .94, -7.55, -9.15 + i * .55, 1.02, -7.25, [RU, 0xb89040, LE, 0x8a6a30][i]); }
        K.tegu({ id: 'vitriin', x: -8.6, z: -6.3, r: 1.2, label: 'Uuri teri', fn: () => g().say(g().P, K.pick(['neli tera. kõik tähtsad', 'kõrs pidi mehest pikem olema', 'kirjas: külmakindel. erinevalt minust']), 2.6) });
        const v = K.inimene({ x: -6.2, z: -6, a: -.8, nimi: 'giid Peeter', jutt: ['rukis on meie värk', 'siin saab leib alguse', 'käsikivi töötab ilma juhtmeta', 'krahvi rukis käis maailma läbi', 'palun rukist taskusse mitte'], look: { top: 0x6a4a32, hair: 0x6a6a6a, glasses: 1, age: 63 } });
        K.tegu({ id: 'kali', x: -6, z: -4.8, r: 1.1, label: 'Joo kalja', fn: () => { g().fx?.('gulp'); g().say(v, K.pick(['leivast tehtud, mis muud', 'terviseks, sõber', 'õlu vaene sugulane']), 2.4); } });
        K.asi('pink', -8.6, -.6, PI, {}); K.iste(-8.6, -.6, PI, { h: .45 });
      })
    }
  });
}
