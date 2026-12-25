// The roadside motel and eatery south of Elva (here the Väide motel): a long two-storey house with a red roof, a tall sign by the highway, outdoor tables; inside the eatery and one motel room. Frame: the middle of the house, +z east to the yard, -z the highway.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X0 = 97175, Z0 = 132296;
  const SEIN = 0xe2c27a, VALGE = 0xf2ede0, KATUS = 0x9a3a2a, KLAAS = 0x3a5468, PU = 0x7a5236, TUME = 0x33363a;
  Koht({
    id: 'elva_motell', nimi: 'Väide motell', x: X0, z: Z0, a: H2, r: 45, kaugus: 400, etak: [655738], takso: [97184.9, 132257.3, 1.5], tapp: [],
    valis(K) {
      const G = () => K.G, W = K.G.W, o = K.o, c = col => K.mat(col), B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(col), s);
      const maa = (x, z) => W.ground(...K.linna(x, z)) - K.g.position.y;
      const katus = (x0, x1, z0, z1, y, h) => { const w = (z1 - z0) / 2, g = new T.CylinderGeometry(1, 1, x1 - x0, 3, 1).rotateZ(H2); g.rotateX(-H2); g.translate(0, .5, 0); g.scale(1, h / 1.5, w / .866); K.mesh(g, c(KATUS), (x0 + x1) / 2, y, (z0 + z1) / 2); };
      const osa = (x0, x1, z0, z1, h, hk) => { B(x0, -1.5, z0, x1, h, z1, SEIN, true); B(x0 - .06, -1.5, z0 - .06, x1 + .06, .4, z1 + .06, 0x8a867e); B(x0 - .2, h, z0 - .2, x1 + .2, h + .18, z1 + .2, VALGE); katus(x0 - .3, x1 + .3, z0 - .3, z1 + .3, h + .18, hk); };
      osa(-19.5, 25.5, -8.6, 5, 5.6, 2.8); osa(-4.6, 9.4, 4.9, 9.6, 5.6, 2); osa(9.4, 23, 4.9, 10, 3.4, 1.8); osa(-23.6, -19.5, -7.4, .6, 3.2, 1.6);
      const aken = (x, z, y, s, w = 1.3, h = 1.3) => { B(x - w / 2 - .1, y - .1, z - .02, x + w / 2 + .1, y + h + .1, z + s * .05, VALGE); B(x - w / 2, y, z - .02, x + w / 2, y + h, z + s * .08, KLAAS); B(x - .03, y, z, x + .03, y + h, z + s * .1, VALGE); };
      for (let x = -17.5; x < 25; x += 3) { for (const y of [1, 3.6]) aken(x, -8.6, y, -1); if (x < -5.5) for (const y of [1, 3.6]) aken(x, 5, y, 1); }
      for (let x = 11; x < 22; x += 2.6) aken(x, 10, 1, 1);
      for (let x = -3; x < 9; x += 2.6) aken(x, 9.6, 3.6, 1);
      for (const x of [-2.8, 5.6, 7.9]) aken(x, 9.6, .9, 1, 1.6, 1.5);
      B(1, 0, 9.6, 3.2, 2.5, 9.66, PU); B(1.25, 1.1, 9.66, 1.95, 2.2, 9.68, KLAAS); B(2.25, 1.1, 9.66, 2.95, 2.2, 9.68, KLAAS); B(2.07, 0, 9.66, 2.13, 2.5, 9.69, TUME);
      B(-.2, 2.75, 9.6, 4.4, 2.95, 11.2, KATUS); for (const x of [0, 4.2]) B(x - .07, -.5, 11, x + .07, 2.75, 11.14, TUME, true);
      B(-.2, -.8, 9.6, 4.4, .03, 11.3, 0x9a968e); K.pind(-.2, 9.6, 4.4, 11.3, .03);
      K.uks(2.1, 9.66, 0, { to: 'soogisaal', label: 'Mine söögisaali', w: 2.2 });
      B(14.6, 0, 10, 15.8, 2.3, 10.06, PU); B(14.75, 1.8, 10.06, 15.65, 2.15, 10.08, VALGE); B(15.5, 1.05, 10.06, 15.6, 1.2, 10.12, 0xd0d0d0); B(14.3, -.8, 10, 16.1, .03, 10.9, 0x9a968e); K.pind(14.3, 10, 16.1, 10.9, .03);
      K.uks(15.2, 10.06, 0, { to: 'tuba', label: 'Mine motellituppa', w: 1.2 });
      const silt = (t, x, y, z, w, h, a, q) => { const m = K.silt(t, w, h, q); m.position.set(x, y, z); m.rotation.y = a; K.g.add(m); };
      silt('VÄIDE MOTELL', 2.3, 4.85, 9.72, 9, .9, 0, { bg: '#8a2a22', fg: '#fff2c8' }); silt('VÄIDE MOTELL', 3, 4.7, -8.72, 13, 1.3, PI, { bg: '#8a2a22', fg: '#fff2c8' }); silt('TOAD', 15.2, 2.75, 10.1, 1.6, .45, 0, { bg: '#2a4a6a' });
      { const x = 20, z = -17, y = maa(x, z); B(x - .2, y - .5, z - .2, x + .2, y + 8, z + .2, TUME, true); B(x - .14, y + 4.6, z - 2.1, x + .14, y + 8.6, z + 2.1, 0x8a2a22); for (const s of [-1, 1]) silt('VÄIDE\nPRAAD\nKOHV\nUNI', x + s * .16, y + 6.6, z, 3.9, 3.7, s * H2, { bg: '#f2e4b0', fg: '#8a2a22' }); }
      const laud = (x, z) => { const y = maa(x, z); B(x - .8, y + .7, z - .45, x + .8, y + .77, z + .45, PU); B(x - .06, y - .2, z - .06, x + .06, y + .7, z + .06, TUME); K.takista(x - .8, y, z - .45, x + .8, y + .77, z + .45); for (const s of [-1, 1]) { B(x - .8, y + .4, z + s * .85 - .18, x + .8, y + .46, z + s * .85 + .18, PU); for (const u of [-.7, .62]) B(x + u, y - .2, z + s * .85 - .12, x + u + .08, y + .4, z + s * .85 + .12, TUME); K.iste(x, z + s * .85, s > 0 ? PI : 0, { h: .46, y }); } };
      laud(-8, 9); laud(-12, 9); laud(-8, 13);
      for (const x of [-10]) { const y = maa(x, 11); B(x - .04, y, 10.96, x + .04, y + 2.3, 11.04, 0xc8c8c8); K.mesh(new T.ConeGeometry(1.5, .5, 8), c(0xc84a2a), x, y + 2.4, 11); K.ring(x, 11, .1, y, y + 2); }
      { const x = -15, z = 8, y = maa(x, z); B(x - .55, y - .2, z - .4, x + .55, y + .9, z + .4, TUME, true); for (let i = 0; i < 5; i++) B(x - .45 + i * .2, y + .9, z - .25, x - .35 + i * .2, y + .97, z + .25, 0x8a4a2a);
        K.tegu({ id: 'grill', x, z: z + 1.1, y: maa(x, z + 1.1), r: 1.2, label: 'Nuusuta grilli', fn() { G().say(G().P, K.pick(['suits läks otse ninna', 'keegi teise vorst', 'kõht tegi häält']), 2.4); } }); }
      const rekka = (x, z, col) => { const y = maa(x, z); B(x - 3.4, y + 1, z - 1.2, x + 1.4, y + 3.5, z + 1.2, VALGE); B(x + 1.7, y + .7, z - 1.2, x + 3.6, y + 3, z + 1.2, col); B(x + 3.55, y + 1.8, z - 1, x + 3.63, y + 2.7, z + 1, KLAAS); B(x - 3.4, y + .7, z - .6, x + 2, y + 1, z + .6, TUME); for (const u of [-2.8, -1.6, 2.7]) for (const s of [-1.1, 1.1]) K.mesh(new T.CylinderGeometry(.55, .55, .35, 10).rotateX(H2), c(0x1e1e20), x + u, y + .55, z + s); K.takista(x - 3.4, y, z - 1.3, x + 3.6, y + 3, z + 1.3); };
      rekka(17, 17, 0x2a5a8a); rekka(6, 20, 0xb8402a);
      const y = maa(10, 14);
      const juht = K.inimene({ x: 10, z: 14, y, a: -H2, pose: 'seisab', nimi: 'rekkajuht Raivo', look: { age: 47, hair: 0x5a4a3a, top: 0x3a6a3a, skin: 0xd9a27c }, jutt: ['Riiga veel kolm tundi', 'siin on praad, mujal pole', 'magan kabiinis, odavam', 'kohv ja edasi'] });
      K.tegu({ id: 'tuut', x: 17, z: 19.2, y: maa(17, 19.2), r: 1.6, label: 'Küsi tuututamist', fn() { const g = G(); g.fx('beep'); g.say(juht, K.pick(['TUUUT', 'ainult ühe korra', 'nüüd ärkas terve motell']), 2.2); } });
    },
    sees: {
      soogisaal: { h: 3.2, tee(K) {
        const G = () => K.G, o = K.o, c = col => K.mat(col), B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(col), s);
        const x0 = -4, x1 = 8.8, z0 = 0, z1 = 9.4;
        K.pind(x0, z0, x1, z1, 0); B(x0, -.2, z0, x1, 0, z1, 0x9a6a44);
        for (const [a, b, d, e] of [[x0 - .15, z0, x0, z1], [x1, z0, x1 + .15, z1], [x0, z0 - .15, x1, z0], [x0, z1, x1, z1 + .15]]) B(a, 0, b, d, 3.2, e, 0xe8d8b0, true);
        for (const [a, b, d, e] of [[x0, z0, x0 + .03, z1], [x1 - .03, z0, x1, z1], [x0, z0, x1, z0 + .03]]) B(a, 0, b, d, 1.1, e, PU);
        B(x0, 3.2, z0, x1, 3.3, z1, VALGE); for (const x of [-2, 2.2, 6.4]) B(x - .08, 3.05, z0, x + .08, 3.2, z1, PU);
        K.uks(2.1, z1 - .08, PI, { to: null, label: 'Mine õue', w: 2.2 }); B(1, 0, z1 - .05, 3.2, 2.5, z1, PU); B(1.3, 1.1, z1 - .07, 2.9, 2.2, z1 - .05, KLAAS);
        for (const x of [-2.8, 5.6]) B(x - .7, 1, z1 - .03, x + .7, 2.3, z1, KLAAS);
        B(-.6, 0, 2, 5.6, 1.05, 2.6, PU, true); B(-.7, 1.05, 1.95, 5.7, 1.12, 2.7, 0xd8c8a0);
        B(3.6, 1.12, 2.1, 4.8, 1.5, 2.5, 0xa8c8d0); for (const x of [3.9, 4.4]) B(x - .15, 1.12, 2.15, x + .15, 1.28, 2.45, 0xd8a050);
        B(.2, 1.12, 2.1, .7, 1.55, 2.5, TUME); B(1.1, 1.12, 2.2, 1.5, 1.36, 2.4, 0x6a6e74);
        B(-1, 0, 0, 1.2, .9, .8, 0x8a8e94, true); B(-.6, .9, .15, .2, .98, .65, TUME); const pann = K.lahti(K.mesh(new T.CylinderGeometry(.26, .2, .07, 10), c(TUME), .7, .94, .45)); for (let i = 0; i < 4; i++) K.mesh(new T.BoxGeometry(.12, .03, .09), c(0x8a4a22), .6 + i * .07, 1, .38 + (i % 2) * .14);
        B(3, 1.4, 0, 6, 1.46, .35, PU); for (let x = 3.2; x < 5.9; x += .25) B(x, 1.46, .08, x + .14, 1.74, .24, [0x6a9a3a, 0xc07a30, 0xc03a3a][(x * 4 | 0) % 3]);
        const silt = K.silt('MENÜÜ\npraeliha 7 €\nkohv 2 €\nsupp 4 €', 1.8, 1.4, { bg: '#22302a', fg: '#f4f1e8' }); silt.position.set(2.2, 2.2, z0 + .05); K.g.add(silt);
        const kokk = K.inimene({ x: 2.6, z: 1.1, a: 0, pose: 'tootab', nimi: 'kokk Malle', look: { age: 55, woman: true, hair: 0x8a3a2a, top: 0xf2ede0, skin: 0xecc4a4 }, jutt: ['praad on täna paks', 'kastet ei pea küsima, tuleb ise', 'kohv on kange nagu mina', 'söö enne, jutt pärast'] });
        const ost = (id, x, label, hind, txt) => K.tegu({ id, x, z: 3.25, r: .9, label: `${label} ${hind} €`, fn() { const g = G(); if (!g.maksa(hind)) return g.say(kokk, 'ilma rahata saad lõhna', 2.4); g.fx('gulp'); g.say(g.P, K.pick(txt), 2.6); if (!o[id]) { o[id] = 1; if (o.praad && o.kohv) g.add(35, 'sõid motellis praadi ja kohvi'); } } });
        ost('praad', .2, 'Söö praeliha', 7, ['liha krõbises', 'kartul ujub kastmes', 'nüüd tahaks pikali']); ost('kohv', 2.2, 'Joo kohvi', 2, ['silmad läksid lahti', 'süda ütles tere', 'must nagu öine maantee']); ost('supp', 4.4, 'Söö suppi', 4, ['seljanka, muidugi', 'hapukoor otsas']);
        const laud = (x, z) => { B(x - .6, .72, z - .45, x + .6, .78, z + .45, PU); B(x - .06, 0, z - .06, x + .06, .72, z + .06, TUME); K.takista(x - .6, 0, z - .45, x + .6, .78, z + .45); B(x - .06, .78, z - .06, x + .06, .93, z + .06, 0xc03a3a); for (const s of [-1, 1]) { const q = z + s * .85; B(x - .25, .42, q - .25, x + .25, .47, q + .25, 0x8a2a22); B(x - .25, .47, q + s * .22, x + .25, .95, q + s * .27, 0x8a2a22); B(x - .05, 0, q - .05, x + .05, .42, q + .05, TUME); K.iste(x, q, s > 0 ? PI : 0, { h: .47 }); } };
        laud(-2.2, 4.4); laud(-2.2, 7.3); laud(6.6, 4.4); laud(6.6, 7.3);
        const vend = K.inimene({ x: 6.6, z: 5.25, a: PI, pose: 'istub', nimi: 'Heino', look: { age: 61, hair: 0xa8a098, top: 0x5a6a8a, skin: 0xd8806a }, jutt: ['olen siin lõunast saati', 'praad oli hea, teine ka', 'mul pole kiiret kuskile'] });
        B(x1 - .7, 0, 1, x1 - .1, 1.6, 1.8, 0x5a2a6a, true); B(x1 - .74, .8, 1.15, x1 - .7, 1.35, 1.65, 0xf0c848);
        K.tegu({ id: 'muusika', x: x1 - 1.2, z: 1.4, r: 1.1, label: 'Pane lugu peale', fn() { const g = G(); g.fx('beep'); g.say(vend, K.pick(['see oli mu pulmalugu', 'keera vaiksemaks', 'jälle see akordion']), 2.6); } });
        K.valgus(2, 2.8, 5, 0xffe0b0, 10, 12);
      } },
      tuba: { h: 2.8, tee(K) {
        const G = () => K.G, o = K.o, c = col => K.mat(col), B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(col), s);
        const x0 = 12.6, x1 = 17.8, z0 = 4.8, z1 = 9.9;
        K.pind(x0, z0, x1, z1, 0); B(x0, -.2, z0, x1, 0, z1, 0x8a5a5a);
        for (const [a, b, d, e] of [[x0 - .15, z0, x0, z1], [x1, z0, x1 + .15, z1], [x0, z0 - .15, x1, z0], [x0, z1, x1, z1 + .15]]) B(a, 0, b, d, 2.8, e, 0xd8d0c0, true);
        B(x0, 2.8, z0, x1, 2.9, z1, VALGE);
        K.uks(15.2, z1 - .08, PI, { to: null, label: 'Mine õue', w: 1.2 }); B(14.6, 0, z1 - .05, 15.8, 2.3, z1, PU);
        B(16.2, 0, 5, 17.6, .42, 7.1, PU, true); B(16.25, .42, 5.05, 17.55, .55, 7.05, 0xd8e0e8); B(16.4, .55, 5.15, 17.4, .68, 5.55, VALGE); B(16.25, .55, 5.9, 17.55, .6, 7.06, 0x3a6a9a); B(16.2, 0, 4.82, 17.6, 1.1, 5, PU);
        B(12.65, 0, 5.2, 13.2, .6, 6.6, PU, true); B(12.8, .6, 5.5, 12.95, 1.25, 6.4, TUME); const ekraan = K.lahti(K.mesh(new T.PlaneGeometry(.8, .5), K.mat(0x7ab0d8, { emissive: 0x3a6090 }), 12.97, .93, 5.95)); ekraan.rotation.y = H2; ekraan.visible = false;
        K.tegu({ id: 'telekas', x: 13.8, z: 5.9, r: 1.1, label: () => ekraan.visible ? 'Pane telekas kinni' : 'Pane telekas käima', fn() { ekraan.visible = !ekraan.visible; if (ekraan.visible) G().say(G().P, K.pick(['ainult ilmateade', 'pult on kinni kleepunud', 'sama seriaal mis kodus']), 2.6); } });
        K.tegu({ id: 'voodi', x: 15.7, z: 6.2, r: 1.1, label: 'Heida pikali', fn() { const g = G(), P = g.P; const q = g.koht(K, 16.9, 6, 0, .55); P.sc = { ...q, pose: m => { m.body.rotation.x = -H2; m.body.position.set(0, .16, .85); }, cam: [K.raam.a + H2, .6, 3], out: (() => { const u = g.koht(K, 15.6, 6.2, -H2, 0); return [u.x, u.y, u.z, u.face]; })() }; g.say(P, K.pick(['madrats mäletab paljusid', 'viis minutit ainult', 'seinad on õhukesed']), 2.8); } });
        K.tegu({ id: 'yles', x: 16.9, z: 6, r: 3, sc: 1, label: 'Tõuse üles', fn() { const g = G(); g.pysti(); g.varu.elu?.lahe?.(25); if (!o.uni) { o.uni = 1; g.add(20, 'tegid motellis uinaku'); } } });
        B(12.65, 0, 8.3, 13.4, 1.9, 9.8, 0x6a7a8a, true); B(13.4, 1, 9, 13.44, 1.2, 9.05, 0xd0d0d0);
        K.tegu({ id: 'kapp', x: 14, z: 9, r: 1, label: 'Vaata kappi', fn() { G().say(G().P, K.pick(['üks üksik sokk', 'riidepuu ja tolm', 'keegi jättis leiva']), 2.4); } });
        B(14.4, 1.2, z0, 15.6, 2.2, z0 + .03, KLAAS); B(14.3, 1.15, z0, 14.6, 2.3, z0 + .06, 0xc88a3a); B(15.4, 1.15, z0, 15.7, 2.3, z0 + .06, 0xc88a3a);
        K.valgus(15.2, 2.4, 7.2, 0xffe0b0, 5, 7);
      } }
    }
  });
}
