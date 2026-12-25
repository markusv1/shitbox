// Valga bus station: the platform in front of the station house, with a shelter, bays, a waiting coach, the timetable and a coffee machine. Frame: the middle of the platform, +z the station (south).
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, TUME = 0x2a2d33, HALL = 0x8d8f94, SININE = 0x1f4f8a, VALGE = 0xf1f0ea, KLAAS = 0x25384a, PUIT = 0x8a6038;
  Koht({
    id: 'valga_bussijaam', nimi: 'Valga bussijaam', x: 80104, z: 182460, a: .2, r: 24, kaugus: 250, etak: [], jata: true, takso: [80105, 182431, 1.77], tapp: [],
    valis(K) {
      const c = K.mat, G = () => K.G, o = K.o, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      const B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(col), s), silt = (t, w, h, x, y, z, a, bg = '#1f4f8a', fg = '#ffffff') => { const s = K.silt(t, w, h, { bg, fg }); s.position.set(x, y, z); s.rotation.y = a; };
      const y = maa(0, 0);
      B(-14, y - .5, -2.6, 9, y + .06, 2.6, 0xb4b0a6); B(-14, y - .5, 2.6, 9, y + .14, 2.85, 0xe6c22e);
      for (const x of [-9, -5.5, -2, 1.5]) B(x - .06, y, -1.5, x + .06, y + 2.7, -1.38, TUME, true);
      B(-9, y + .35, -1.47, 1.5, y + 2.2, -1.43, 0xa9c6d6, true); for (const h of [.35, 2.2]) B(-9, y + h, -1.5, 1.5, y + h + .08, -1.4, TUME);
      for (const x of [-9, 1.5]) B(x - .06, y, .9, x + .06, y + 2.7, 1.02, TUME, true);
      B(-9.5, y + 2.7, -1.9, 2, y + 2.86, 1.6, SININE); silt('VALGA BUSSIJAAM', 5.2, .55, -3.75, y + 3.14, 1.6, 0); silt('VALGA BUSSIJAAM', 5.2, .55, -3.75, y + 3.14, 1.56, PI);
      for (const x of [-6.8, -.8]) { B(x - 1.5, y + .42, -1.3, x + 1.5, y + .49, -.82, PUIT); B(x - 1.5, y + .65, -1.38, x + 1.5, y + 1.05, -1.3, PUIT); for (const e of [-1.3, 1.3]) B(x + e - .05, y, -1.25, x + e + .05, y + .42, -.9, TUME); K.takista(x - 1.5, y, -1.4, x + 1.5, y + .9, -.82); for (const d of [-.8, .8]) K.iste(x + d, -1.05, 0, { h: .49, y }); }
      for (const [i, x] of [-12, -3.75, 5].entries()) { B(x - .05, y, 2.05, x + .05, y + 2.5, 2.15, HALL, true); silt('PERROON ' + (i + 1), .9, .34, x, y + 2.6, 2.17, 0); silt('PERROON ' + (i + 1), .9, .34, x, y + 2.6, 2.03, PI); }
      B(5.9, y, -1.2, 6, y + 2.2, -1.1, TUME, true); B(7.3, y, -1.2, 7.4, y + 2.2, -1.1, TUME, true); silt('VÄLJUB\nTartu  millalgi\nTallinn  peagi\nRiga  küsi juhilt\nTõrva  eile', 1.5, 1.5, 6.65, y + 1.55, -1.08, 0, '#f4efdc', '#1a1a1a');
      B(3, y, -1.5, 4, y + 1.9, -.8, 0x8a2a28, true); B(3.12, y + 1.05, -.8, 3.88, y + 1.7, -.77, 0xe8d8b0); B(3.35, y + .55, -.8, 3.65, y + .9, -.76, TUME); silt('KOHV 1 €', .8, .24, 3.5, y + 1.8, -.75, 0, '#8a2a28');
      B(-10.4, y, -1.2, -9.9, y + .9, -.7, 0x3a5a3a, true);
      for (const x of [-13.4, 8.4]) { B(x - .07, y, -2.2, x + .07, y + 4, -2.06, TUME, true); B(x - .2, y + 4, -2.33, x + .2, y + 4.25, -1.93, 0xfff0c0); }
      const by = maa(-3, 4.3), bx0 = -9, bx1 = 2.4, bz0 = 3.05, bz1 = 5.65;
      B(bx0, by + .45, bz0, bx1, by + 3.1, bz1, VALGE); B(bx0 - .02, by + .8, bz0 - .02, bx1 + .02, by + 1.15, bz1 + .02, SININE); B(bx0 + .3, by + 1.7, bz0 - .03, bx1 - .1, by + 2.7, bz1 + .03, KLAAS); for (let x = bx0 + 1.8; x < bx1 - 1; x += 1.5) B(x, by + 1.7, bz0 - .05, x + .1, by + 2.7, bz1 + .05, VALGE);
      B(bx1, by + 1.4, bz0 + .15, bx1 + .04, by + 2.75, bz1 - .15, KLAAS); B(bx0 + .2, by + 3.1, bz0 + .3, bx1 - .6, by + 3.3, bz1 - .3, HALL); B(bx1 - 1.5, by + .5, bz0 - .06, bx1 - .5, by + 2.7, bz0 - .02, 0x3a4a58); B(bx1 - 1.02, by + .5, bz0 - .08, bx1 - .98, by + 2.7, bz0 - .06, VALGE);
      for (const x of [bx0 + 1.9, bx1 - 2.3]) for (const z of [bz0 + .12, bz1 - .12]) { K.mesh(new T.CylinderGeometry(.55, .55, .34, 12), c(TUME), x, by + .55, z).rotation.x = H2; K.mesh(new T.CylinderGeometry(.24, .24, .38, 8), c(HALL), x, by + .55, z).rotation.x = H2; }
      for (const z of [bz0 + .45, bz1 - .45]) B(bx1 + .02, by + .8, z - .2, bx1 + .06, by + 1.05, z + .2, 0xfff6c0);
      K.takista(bx0, by, bz0, bx1, by + 3.3, bz1); silt('TARTU', 1.5, .4, bx1 + .06, by + 2.95, (bz0 + bz1) / 2, H2, '#14161a', '#ffb52e'); silt('LÕUNA LIINID', 3, .45, -4.4, by + 1.42, bz0 - .04, PI, '#f1f0ea', '#1f4f8a');
      const juht = K.inimene({ x: 4, z: 3.4, y: maa(4, 3.4), a: PI, nimi: 'bussijuht Raivo', jutt: ['väljume kui suits otsas', 'pagas alla, mured taha', 'Riiga lähen ainult pärast lõunat'], look: { top: 0x2a3a5a, age: 52, hair: 0x6a6258 } });
      K.tegu({ id: 'pilet', x: 3.6, z: 2.2, y: maa(3.6, 2.2), r: 1.3, label: 'Osta pilet 4 €', fn() { const g = G(); if (!g.maksa(4)) return g.say(juht, 'jala saab tasuta'); g.say(juht, K.pick(['istu kuhu tahad, buss ei liigu', 'tagasiõit on eraldi mure', 'pilet kehtib kuni unustad']), 2.6); if (!o.pilet) { o.pilet = 1; g.add(20, 'ostsid Valgas bussipileti'); } } });
      K.tegu({ id: 'uks', x: bx1 - 1, z: 2.2, y: maa(bx1 - 1, 2.2), r: 1.2, label: 'Koputa bussiuksele', fn() { const g = G(); g.fx('clank'); g.say(juht, K.pick(['ma olen siinsamas, loll', 'uks on väsinud', 'ära näpi, ta solvub'])); } });
      K.tegu({ id: 'plaan', x: 6.6, z: -.1, y, r: 1.3, label: 'Loe sõiduplaani', fn() { G().say(G().P, K.pick(['Tõrva läks eile ära', 'keegi on kõik kellaajad ära kraapinud', 'Riiga saab, kui juht tahab'])); } });
      K.tegu({ id: 'kohv', x: 3.5, z: -.1, y, r: 1.1, label: 'Võta kohv 1 €', fn() { const g = G(); if (!g.maksa(1)) return g.say(g.P, 'isegi kohv ei usu mind'); g.fx('gulp'); g.say(g.P, K.pick(['maitseb nagu bussi põrand', 'tops tuli, kohv mitte... ei, tuli', 'nüüd olen ärkvel kuni Tartuni'])); } });
      K.inimene({ x: -5.2, z: .4, y, a: 0, nimi: 'ootaja Maimu', jutt: ['ootan õe juurde minekut', 'eelmine buss oli ilusam', 'võta mu kott, ei, ära võta'], look: { top: 0x7a3a5a, woman: true, age: 68, hair: 0xc8c4bc } });
      K.inimene({ x: -11, z: .8, y, a: H2 / 2, nimi: 'reisija Janis', jutt: ['labdien. see on juba Eesti v', 'ma tulin ainult juustu ostma', 'Valka on sealpool, või sealpool'], look: { top: 0x2f5a3a, age: 34, hair: 0xb89050 } });
    }
  });
}
