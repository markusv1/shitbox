// Mehikoorma tuletorn Peipsi kitsuse kaldal: valge betoontorn punase laternaga, üles saab ronida ja lambi põlema panna. Frame: +z looks west to the village, the lake is behind.
{
  const T = THREE, PI = Math.PI;
  const VALGE = 0xf4f2ea, PUNANE = 0xb8362c, KIVI = 0x8d877c, TUME = 0x33383c, PUU = 0x7a5432, H = 12.5;
  const meistrid = K => {
    const M = c => K.mat(c), box = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, M(c), s);
    const nurk = (x, y, z, geo, c, rx = 0, ry = 0, rz = 0) => { const m = K.mesh(geo, M(c), x, y, z); m.rotation.set(rx, ry, rz, 'YXZ'); return m; };
    return { M, box, nurk, toru: (y0, y1, r0, r1, c, n = 20, x = 0, z = 0) => nurk(x, (y0 + y1) / 2, z, new T.CylinderGeometry(r1, r0, y1 - y0, n), c) };
  };
  const torn = (K, rodu) => {
    const { M, box, nurk, toru } = meistrid(K);
    toru(-1.5, .5, 2.45, 2.45, KIVI); toru(.5, H - .7, 2.1, 1.65, VALGE); toru(H - .7, H - .3, 1.65, 2.55, VALGE); toru(H - .3, H - .02, 2.75, 2.75, KIVI); toru(H - .18, H - .06, 2.8, 2.8, PUNANE);
    for (const [y, a] of [[3.6, .5], [6.6, -.6], [9.4, .4], [5, PI]]) { const r = 2.1 - .45 * (y - .5) / (H - 1.2) + .02, w = (h, b, o, c) => nurk(Math.sin(a) * (r + o), y, Math.cos(a) * (r + o), new T.BoxGeometry(b, h, .08), c, 0, a); w(1.05, .7, 0, PUNANE); w(.85, .5, .03, TUME); }
    for (let i = 0; i < 20; i++) { const a = i / 20 * PI * 2; box(Math.sin(a) * 2.62 - .035, H, Math.cos(a) * 2.62 - .035, Math.sin(a) * 2.62 + .035, H + 1.05, Math.cos(a) * 2.62 + .035, PUNANE); }
    for (const y of [H + .55, H + 1.05]) { const m = nurk(0, y, 0, new T.TorusGeometry(2.62, .045, 6, 32), PUNANE, PI / 2); }
    toru(H, H + .5, .82, .82, PUNANE, 12); toru(H + 2.4, H + 2.55, 1.05, 1.05, TUME, 12); toru(H + 2.55, H + 3.4, 1.1, .2, PUNANE, 12); toru(H + 3.4, H + 3.6, .2, .2, PUNANE, 8); toru(H + 3.6, H + 4.5, .04, .04, TUME, 5);
    for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; box(Math.sin(a) * .8 - .035, H + .5, Math.cos(a) * .8 - .035, Math.sin(a) * .8 + .035, H + 2.4, Math.cos(a) * .8 + .035, TUME); }
    const klaas = K.mesh(new T.CylinderGeometry(.78, .78, 1.9, 12, 1, true), new T.MeshBasicMaterial({ color: 0xbfe0ec, transparent: true, opacity: .35, depthWrite: false }), 0, H + 1.45, 0);
    const tuli = new T.MeshBasicMaterial({ color: 0x8a8560 }), lamp = K.mesh(new T.CylinderGeometry(.28, .28, .8, 10), tuli, 0, H + 1.45, 0); K.lahti(lamp);
    const kiir = new T.Group(); for (const s of [1, -1]) { const g = new T.ConeGeometry(1.5, 16, 12, 1, true); g.translate(0, -8, 0); g.rotateZ(PI / 2 * s); kiir.add(new T.Mesh(g, new T.MeshBasicMaterial({ color: 0xfff2a8, transparent: true, opacity: .13, depthWrite: false, side: T.DoubleSide }))); }
    kiir.position.set(0, H + 1.45, 0); K.g.add(kiir); K.lahti(kiir);
    K.tick((dt, t) => { const on = !!K.o.tuli; kiir.visible = on; tuli.color.setHex(on ? 0xfff2a8 : 0x8a8560); if (on) kiir.rotation.y += dt * .5; });
    kiir.visible = !!K.o.tuli;
  };

  Koht({
    id: 'mehikoorma_tuletorn', nimi: 'Mehikoorma tuletorn', x: 162143.4, z: 127971.9, a: -1.571, r: 26, kaugus: 450, takso: [162109, 127962, 0.0],
    valis(K) {
      const { M, box, nurk, toru } = meistrid(K), o = K.o, G = () => K.G;
      torn(K); K.ring(0, 0, 2.4, -2, 17);
      box(-.75, 0, 1.9, .75, 2.45, 2.44, VALGE); box(-.6, 0, 2.44, .6, 2.3, 2.5, PUNANE); nurk(.4, 1.1, 2.53, new T.SphereGeometry(.05, 8, 6), 0xc8a040);
      box(-1, -.5, 2.45, 1, .12, 3.2, KIVI); K.pind(-1, 2.2, 1, 3.2, .12);
      K.uks(0, 2.6, 0, { to: 'torn', label: 'Mine torni', w: 1.4, y: .12 });
      for (const [x, z] of [[5, -3], [-5.5, -2.5]]) { box(x - .9, .42, z - .25, x + .9, .5, z + .25, PUU); box(x - .9, .62, z + .25, x + .9, 1, z + .33, PUU); for (const q of [-.75, .65]) box(x + q, -.6, z - .2, x + q + .1, .42, z + .25, TUME); K.takista(x - .9, -1, z - .25, x + .9, .45, z + .33); K.iste(x, z, PI, { h: .48 }); }
      { const m = nurk(-7, .35, 4, new T.SphereGeometry(1, 12, 6, 0, PI * 2, 0, PI / 2).scale(.8, .7, 2.2), 0x4a6a7a, 0, .5); box(-7.05, .98, 3.6, -6.95, 1.1, 4.4, TUME); K.ring(-7, 4, 1.3, -1, 1); }
      for (const x of [6, 9.4]) { box(x - .05, -.5, 3, x + .05, 2, 3.1, PUU, true); } box(6, 1.9, 3.03, 9.4, 1.93, 3.07, PUU); for (let i = 0; i <= 16; i++) box(6.05 + i * .2, .6 + (i % 3) * .1, 3.04, 6.065 + i * .2, 1.9, 3.055, 0x6a7a5a); for (let j = 0; j < 4; j++) box(6, .8 + j * .28, 3.04, 9.4, .815 + j * .28, 3.055, 0x6a7a5a); for (let i = 0; i < 5; i++) nurk(6.5 + i * .6, 1.93, 3.05, new T.SphereGeometry(.09, 8, 6), 0xd86a2a);
      box(2.6, -.5, 4.6, 2.7, 1.4, 4.7, PUU, true); box(2, 1.1, 4.66, 3.3, 1.75, 4.74, 0xf0e8d0); for (let i = 0; i < 3; i++) box(2.15, 1.22 + i * .16, 4.74, 3.15 - i * .2, 1.27 + i * .16, 4.75, TUME);
      const kalur = K.inimene({ x: -3.6, z: 3.4, a: .4, nimi: 'kalamees Jaan', pose: 'seisab', jutt: ['siit on teisele kaldale kiviga visata. ära viska', 'rääbis on otsas, sibul on alles', 'torn on betoonist, enne oli puust', 'järv on kitsas, jutt pikk', 'udu tuleb, tuli peab põlema'], look: { top: 0x4a5a3a, hair: 0xb8b8b8, age: 66 } });
      K.tegu({ id: 'silt', x: 2.65, z: 5.6, r: 1.4, label: 'Loe silti', fn: () => { const g = G(); g.say(g.P, 'valmis 1938, kõrgus 15 meetrit', 2.8); if (!o.silt) { o.silt = 1; g.add(30, 'lugesid tuletorni silti'); } } });
      K.tegu({ id: 'jarv', x: 0, z: -6, r: 2.4, label: 'Hüüa üle järve', fn: () => { const g = G(), n = o.jarv = (o.jarv || 0) + 1; g.say(g.P, 'HALLOOOO', 2); g.hiljem?.(2.2, () => g.say(kalur, ['kalad läksid minema', 'vastu ei hüüta, kell on palju', 'järv kuulis, aitab'][(n - 1) % 3], 2.4)); if (n == 1) g.add(40, 'hüüdsid üle Peipsi'); } });
      K.tegu({ id: 'vork', x: 7.7, z: 4.2, r: 1.6, label: 'Katsu võrku', fn: () => { const g = G(); g.say(g.P, K.pick(['nööp jäi kinni', 'haiseb nagu peab', 'üks soomus näpu küljes']), 2.4); } });
    },
    kauge(K) { const { toru } = meistrid(K); toru(0, H, 2.1, 1.65, VALGE, 8); toru(H - .3, H, 2.75, 2.75, PUNANE, 8); toru(H, H + 2.4, .85, .85, 0x9fd0e0, 8); toru(H + 2.4, H + 3.6, 1.1, .1, PUNANE, 8); },
    sees: {
      torn: { auk: [-3.2, -3.2, 3.2, 3.2], tee(K) {
        const { M, box, nurk, toru } = meistrid(K), o = K.o, G = () => K.G, R = 3, h = 4.2;
        K.pind(-R, -R, R, R, .12); toru(-.1, .12, R, R, 0x8a8278); toru(h, h + .2, R + .1, R + .1, 0x6a5848);
        for (let i = 0; i < 20; i++) { const a = (i + .5) / 20 * PI * 2; K.kastR(Math.sin(a) * R, Math.cos(a) * R, a, R * Math.sin(PI / 20) + .03, .12, 0, h, M(i % 2 ? 0xe8e4d8 : 0xe0dcd0)); }
        box(-.6, .12, R - .24, .6, 2.4, R - .16, PUNANE);
        K.uks(0, R - .35, PI, { to: null, label: 'Mine välja', w: 1.3, y: .12 });
        for (let i = 0; i < 14; i++) box(-.45, .4 + i * .27, -R + .2, .45, .46 + i * .27, -R + .28, TUME); for (const x of [-.5, .44]) box(x, .12, -R + .2, x + .06, h, -R + .3, TUME);
        K.uks(0, -R + .45, 0, { to: 'rodu', label: 'Roni üles', w: 1.1, y: .12 });
        box(-2.55, .75, -.6, -1.75, .82, .8, PUU); for (const z of [-.5, .65]) box(-2.45, .12, z, -1.85, .75, z + .08, TUME); K.takista(-2.6, 0, -.6, -1.75, .85, .8);
        toru(.82, 1.08, .13, .1, 0x3a5a8a, 10, -2.1, -.2); toru(.82, .86, .25, .25, VALGE, 12, -2.1, .3); box(-2.3, .82, .5, -1.9, .86, .75, 0x6a3a28);
        box(1.9, .12, -1, 2.6, .55, .4, 0x5a6a4a, true); K.iste(2.15, -.3, -PI / 2, { h: .43, y: .12 });
        for (let i = 0; i < 3; i++) { toru(.12, .55, .2, .2, PUNANE, 10, 1.7 - i * .3, 1.7 + i * .25); toru(.55, .6, .08, .08, TUME, 8, 1.7 - i * .3, 1.7 + i * .25); K.ring(1.7 - i * .3, 1.7 + i * .25, .2, 0, .7); }
        const vaht = K.inimene({ x: -1.3, z: 1.3, y: .12, a: 2.3, nimi: 'majakavaht Ants', pose: 'seisab', jutt: ['redel on järsk, kõht sisse', 'vanasti käis lamp gaasiga', 'ma pole kordagi laeva kinni pidanud', 'tee on kange, torn ka', 'üleval ära sülita vastutuult'], look: { top: 0x1f2a3a, hair: 0xd8d8d8, age: 72 } });
        K.tegu({ id: 'tee', x: -1.2, z: -.3, y: .12, r: 1.3, label: 'Joo majakateed', fn: () => { const g = G(); g.fx?.('gulp'); g.say(g.P, K.pick(['suitsu maitse', 'kange nagu köis', 'soojendab varbani']), 2.4); if (!o.tee) { o.tee = 1; g.add(30, 'jõid majakavahi teed'); } } });
        K.tegu({ id: 'kanister', x: .9, z: 1.3, y: .12, r: 1.2, label: 'Koputa kanistrit', fn: () => { const g = G(); g.varu?.helid?.mangi('klirin', g.P?.p?.x, g.P?.p?.z, .6); g.say(g.P, 'kõmm. tühi', 1.8); g.hiljem?.(1.6, () => g.say(vaht, 'see oli reservkütus. oli', 2.2)); } });
        K.valgus(0, 3.4, 0, 0xffe8b8, 8, 10); K.mesh(new T.SphereGeometry(.14, 8, 6), new T.MeshBasicMaterial({ color: 0xfff2c0 }), 0, h - .2, 0);
      } },
      rodu: { valis: true, auk: false, tee(K) {
        const { M, box, nurk, toru } = meistrid(K), o = K.o, G = () => K.G;
        torn(K, 1);
        K.pind(-2.6, -2.6, 2.6, 2.6, H); K.ring(0, 0, .85, H - 1, H + 3);
        for (let i = 0; i < 20; i++) { const a = (i + .5) / 20 * PI * 2; K.kastR(Math.sin(a) * 2.7, Math.cos(a) * 2.7, a, .44, .08, H - .5, H + 1.6, null); }
        box(-.45, H + .005, 1.55, .45, H + .03, 2.4, TUME);
        K.uks(0, 2.35, PI, { to: 'torn', label: 'Roni alla', w: 1, y: H });
        const tegu = (id, x, z, label, fn) => K.tegu({ id, x, z, y: H, r: 1.1, label, fn });
        tegu('lamp', 1.5, 0, () => o.tuli ? 'Kustuta majakas' : 'Süüta majakas', () => { const g = G(); o.tuli = o.tuli ? 0 : 1; g.say(g.P, o.tuli ? 'SÄRAB' : 'pime jälle', 2); if (o.tuli && !o.suutis) { o.suutis = 1; g.add(150, 'panid Mehikoorma majaka põlema'); } });
        tegu('kiiker', 0, -1.9, 'Vaata üle järve', () => { const g = G(), n = o.kiiker = (o.kiiker || 0) + 1; g.say(g.P, ['vastaskallas on kohe seal', 'näen paati. või parti', 'vesi, vesi, veel vett', 'keegi vaatab vastu. lehvitasin'][(n - 1) % 4], 2.8); if (n == 1) g.add(60, 'vaatasid üle Peipsi'); });
        tegu('tuul', -1.8, .3, 'Lehvita küla poole', () => { const g = G(); g.cheer?.(g.P); g.say(g.P, K.pick(['TERE MEHIKOORMA', 'ma olen kõrgel', 'ärge vaadake alla. mina vaatan']), 2.4); });
      } }
    }, tapp: []
  });
}
