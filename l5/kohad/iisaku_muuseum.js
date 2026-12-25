// Iisaku museum in the old schoolhouse (1915): the house stays, with a sign over the door and a yard of wind chimes; inside an old classroom and a room of old household things. Frame: the door of the house, +z out of it (north-north-west).
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, SE = 0xd9d0b4, PO = 0x8a6840, TU = 0x4a3220;
  const silt = (K, t, w, h, x, y, z, a = 0, bg = '#3e2a1a', fg = '#f4ecd4') => { const s = K.silt(t, w, h, { bg, fg }); s.position.set(x, y, z); s.rotation.y = a; K.g.add(s); };
  const tuba = (K, z0, z1, col, aknad) => {
    const c = v => K.mat(v, { emissive: new T.Color(v).multiplyScalar(.16).getHex() }), box = (a, b, d, e, f, g, v, s = true) => K.box(a, b, d, e, f, g, c(v), s);
    box(-14.4, -.2, z0, 4.5, 0, z1, PO, false); K.pind(-14.4, z0, 4.5, z1, 0); for (let x = -13.4; x < 4; x += 1.4) box(x, .001, z0, x + .03, .006, z1, TU, false);
    box(-14.4, 3.6, z0, 4.5, 3.75, z1, 0xeeeade, false);
    box(-14.6, 0, z0 - .2, -14.4, 3.6, z1 + .2, col); box(4.5, 0, z0 - .2, 4.7, 3.6, z1 + .2, col); box(-14.4, 0, z0 - .2, 4.5, 3.6, z0, col); box(-14.4, 0, z1, 4.5, 3.6, z1 + .2, col);
    for (const x of aknad) for (const [X, s] of [[-14.38, 1], [4.48, -1]]) { box(X - .02, 1, x - .75, X + .02, 2.8, x + .75, 0xf4f0e4, false); box(X + s * .02 - .01, 1.08, x - .67, X + s * .02 + .01, 2.72, x + .67, 0xbfe0f0, false); box(X + s * .03 - .01, 1.08, x - .03, X + s * .03 + .01, 2.72, x + .03, 0xf4f0e4, false); }
    return { box, c };
  };
  const uksLeht = (box, x, z, s) => { box(x - .75, 0, Math.min(z, z + s * .05), x + .75, 2.5, Math.max(z, z + s * .05), 0x6a4024, false); box(x + .45, 1.1, Math.min(z + s * .05, z + s * .1), x + .55, 1.2, Math.max(z + s * .05, z + s * .1), 0xd0a640, false); };
  function klass(K) {
    const o = K.o, G = () => K.G, { box } = tuba(K, -12, -.3, SE, [-3.5, -8.5]);
    uksLeht(box, 0, -.3, -1); K.uks(0, -.5, PI, { to: null, label: 'Mine välja', w: 1.3 });
    uksLeht(box, 0, -12, 1); K.uks(0, -11.8, 0, { to: 'kola', label: 'Vaata vanu asju', w: 1.3 }); silt(K, 'VANAD ASJAD', 1.8, .3, 0, 2.85, -11.97);
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) K.asi('koolipink', -10.6 + i * 1.9, -3.6 - j * 2.3, H2, { col: 0x3a4a34 });
    K.asi('tahvel', -14.25, -6, H2, { w: 3.2 }); K.asi('kirjutuslaud', -12.9, -9.4, H2); K.asi('ahi', 3.8, -11.2, 0); K.asi('raamaturiiul', -8, -11.7, 0, { w: 2.4 }); K.asi('raamaturiiul', -4.5, -11.7, 0, { w: 2.4 });
    box(3.7, 0, -5.2, 4.3, .8, -3, TU); silt(K, 'KOOLIMAJA 1915', 2.4, .34, 4.45, 2.6, -6, -H2);
    for (let i = 0; i < 4; i++) box(3.85, .8, -5 + i * .55, 4.15, 1.05 + (i % 2) * .12, -4.65 + i * .55, [0x8a9298, 0xb87848, 0x3a5a6a, 0xd8d0c0][i], false);
    const op = K.inimene({ x: -12.4, z: -3.6, a: 2.2, nimi: 'giid Helgi', pose: 'seisab', look: { top: 0x6a3a44, hair: 0xc8c0b4, age: 64, female: 1, glasses: 1 }, jutt: ['siin õpiti viiskümmend aastat', 'käed pingile', 'muuseum sai alguse koolilastest', 'vanim asi on kinda tükk', 'ära nihuta midagi'] });
    K.tegu({ id: 'tahvel', x: -13, z: -6, r: 1.4, label: 'Kirjuta tahvlile', fn: () => { const g = G(); g.say(g.P, K.pick(['ma ei hiline enam', 'kak on loll', 'kaks pluss kaks on neli']), 2.4); g.say(op, 'käekiri on kole', 2.4); if (!o.tahvel) { o.tahvel = 1; g.add(40, 'kirjutasid tahvlile'); } } });
    K.iste(-8.7, -5.9, -H2, { h: .45 });
    K.tegu({ id: 'vihik', x: 3, z: -4.2, r: 1.4, label: 'Sirvi vihikuid', fn: () => { const g = G(); g.say(g.P, K.pick(['kõik on viied', 'tindiplekk, tuttav', 'keegi joonistas hobuse']), 2.4); if (!o.vihik) { o.vihik = 1; g.add(30, 'sirvisid vihikuid'); } } });
    K.valgus(-7, 3, -6, 0xfff0d4, 10, 14); K.valgus(1, 3, -6, 0xfff0d4, 8, 12);
  }
  function kola(K) {
    const o = K.o, G = () => K.G, { box, c } = tuba(K, -24.4, -12.2, 0xc4cdb4, [-15.5, -20.5]);
    uksLeht(box, 0, -12.2, -1); K.uks(0, -12.4, PI, { to: 'saal', label: 'Tagasi klassi', w: 1.3 });
    K.asi('pliit', -13.4, -23.7, 0); K.asi('kummut', -10.5, -23.9, 0); K.asi('voodi', -13.3, -17.5, H2); K.asi('kapp', -7.8, -24, 0); K.asi('telekas', -5, -23.8, 0); K.asi('kylmik', -3.2, -23.9, 0); K.asi('vaip', -9, -18.5, 0);
    for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2, m = K.mesh(new T.BoxGeometry(.05, .24, .06), c(TU), 1.2 + Math.cos(a) * .38, .75 + Math.sin(a) * .38, -23.4); m.rotation.z = a; }
    box(.7, .3, -23.55, 2.4, .42, -23.25, TU); box(1.17, .42, -23.45, 1.23, .75, -23.35, TU, false); box(2.2, .42, -23.45, 2.3, 1.05, -23.35, TU, false);
    for (const x of [2.9, 4.2]) box(x, 0, -21.4, x + .12, 1.7, -19.4, PO); box(2.9, 1.55, -20.5, 4.32, 1.67, -20.35, PO, false); box(3.02, .85, -21.3, 4.2, .9, -19.5, 0xe8e0cc, false); for (let i = 0; i < 5; i++) box(3.02, .9, -21.2 + i * .35, 4.2, .91, -21.08 + i * .35, [0xb83a2e, 0x2a4a7a][i % 2], false);
    K.mesh(K.cyl(.2, .26, .9, 10), c(PO), 3.8, .45, -23.6); K.mesh(K.cyl(.03, .03, .7, 5), c(TU), 3.8, 1.2, -23.6); K.takista(3.5, 0, -23.9, 4.1, 1, -23.3);
    box(-2.6, 0, -18.8, -.8, .85, -18, TU); box(-2.55, .85, -18.75, -.85, .92, -18.05, 0xbfe0f0, false); box(-2.1, .92, -18.55, -1.5, .98, -18.25, 0x8a8a78, false);
    silt(K, 'KINDA TÜKK 700 A', 1.4, .2, -1.7, .6, -17.97);
    K.tegu({ id: 'kinnas', x: -1.7, z: -17.2, r: 1.3, label: 'Vaata vana kinnast', fn: () => { const g = G(); g.say(g.P, K.pick(['see on tükk, mitte kinnas', 'seitsesada aastat ja alles', 'mu sokk kestab nädala']), 2.6); if (!o.kinnas) { o.kinnas = 1; g.add(50, 'nägid vana kinnast'); } } });
    K.tegu({ id: 'vokk', x: 1.6, z: -22.4, r: 1.3, label: 'Keeruta vokki', fn: () => { const g = G(); g.say(g.P, K.pick(['vuhh vuhh', 'lõng läks sassi', 'vanaema teeks paremini']), 2.4); if (!o.vokk) { o.vokk = 1; g.add(30, 'ketrasid natuke'); } } });
    K.tegu({ id: 'telekas', x: -5, z: -22.8, r: 1.3, label: 'Klõpsi telekat', fn: () => { const g = G(); g.say(g.P, K.pick(['ainult sahin', 'üks kanal ja see ka kinni', 'nagu mu kodus']), 2.4); } });
    K.iste(-12.6, -17.5, H2, { h: .5 });
    K.valgus(-8, 3, -18, 0xffe8c0, 10, 14); K.valgus(1, 3, -20, 0xffe8c0, 9, 12);
  }
  Koht({
    id: 'iisaku_muuseum', nimi: 'Iisaku muuseum', x: 147771.2, z: 32414.8, a: -2.688, r: 35, kaugus: 450, etak: [464299], jata: true, takso: [147794, 32402, 0],
    valis(K) {
      const o = K.o, G = () => K.G, maa = (x, z) => K.G?.W?.ground ? K.G.W.ground(...K.linna(x, z)) - K.g.position.y : 0, box = (a, b, c, d, e, f, v, s = false) => K.box(a, b, c, d, e, f, K.mat(v), s);
      { const x = -20.5, z = 3.5, h = maa(x, z); for (const s of [-1, 1]) box(x - .07, h - .2, z + s - .07, x + .07, h + 2.1, z + s + .07, TU, true); box(x - .06, h + 1.1, z - 1.2, x + .06, h + 2.1, z + 1.2, TU); for (const s of [-1, 1]) silt(K, 'MUUSEUM', 2.2, .7, x + s * .08, h + 1.6, z, s * H2); }
      const kellad = [];
      for (let i = 0; i < 4; i++) { const x = -11 + i * 2.2, z = 4.5 + (i % 2), h = maa(x, z); box(x - .07, h - .2, z - .07, x + .07, h + 2.6, z + .07, PO, true); box(x - .07, h + 2.5, z - .07, x + .9, h + 2.62, z + .07, PO);
        const gr = new T.Group(); gr.position.set(x + .55, h + 2.5, z); K.g.add(gr); for (let k = 0; k < 5; k++) { const a = k / 5 * PI * 2, q = K.mesh(K.cyl(.035, .035, .5 + ((k + i) % 5) * .14, 6), K.mat([0xc8ccd0, 0xb8883c, 0x6a8a9a, 0xb0604a][i]), Math.cos(a) * .17, -.55 - ((k + i) % 5) * .07, Math.sin(a) * .17); gr.add(q); } gr.add(K.mesh(K.cyl(.24, .24, .06, 10), K.mat(TU), 0, -.18, 0)); K.lahti(gr); kellad.push(gr); }
      let h = 0; K.tick((dt, t) => { h = Math.max(0, h - dt); kellad.forEach((g, i) => { g.rotation.z = Math.sin(t * (1.6 + i * .2) + i) * (h ? .22 : .04); g.rotation.x = Math.cos(t * 1.3 + i) * (h ? .14 : .02); }); });
      { const h = maa(-14.2, 6.1); for (const s of [-.9, .9]) box(-14.24 + s, h - .2, 6.04, -14.16 + s, h + 1.55, 6.08, PO, true); silt(K, 'TUULEKELLAD', 2, .3, -14.2, h + 1.45, 6.1, 0); }
      K.tegu({ id: 'kellad', x: -7.5, z: 7, y: maa(-7.5, 7), r: 1.8, label: 'Helista tuulekellasid', fn: () => { const g = G(); h = 4; for (let i = 0; i < 4; i++) g.hiljem?.(i * .4, () => g.varu?.helid?.mangi('klirin', g.P.p.x, g.P.p.z, .8)); g.say(g.P, K.pick(['kling klong', 'naabrid rõõmustavad', 'tuul tegi ise ka']), 2.4); if (!o.kell) { o.kell = 1; g.add(60, 'tegid tuulekellade kontserdi'); } } });
      { const x = -5, z = 3.5, h = maa(x, z); K.asi('pink', x, z, 0, { y: h }); K.iste(x, z, 0, { h: .45, y: h }); }
      K.uks(0, .15, 0, { to: 'saal', label: 'Mine muuseumi', w: 1.5 });
    },
    sees: { saal: { h: 3.6, tee: klass }, kola: { h: 3.6, tee: kola } }, tapp: []
  });
}
