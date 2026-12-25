// Kuressaare spaahotell: the glass hotel on the shore stays as it is; a porch and signs at its door, inside the reception with bathrobes, the pool hall and the sauna. Frame: the main door of the house, +z out into the street.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, VALGE = 0xf2f4f2, SINI = 0x2a7a90, PUU = 0xb8864e, PUU2 = 0x9a6a3a, TUME = 0x2c3034;
  const kord = (K, k, l) => l[(K.o[k] = ((K.o[k] ?? -1) + 1) % l.length)];
  // all the signs on one canvas, two to a row
  const SILDID = [['MERI-MULL SPAA', 'saun · bassein · hommikumantel'], ['RÜÜTLI RÄTIK SPAA', '200 m mantlis'], ['LAULEV VANN SPAA', 'vannis lauldes soodsam'], ['SUUR ROOSA VANN', 'ainult roosad'], ['VASTUVÕTT'], ['BASSEIN JA SAUN →'], ['lusikaga muda 9 €', 'lusikata ka'], ['SAUN'], ['ÄRA HÜPPA', 'vesi on põlvini']];
  let MS;
  const silt = (K, i, x, y, z, a, w, h) => { MS ||= K.tex(1024, 640, g => SILDID.forEach((read, i) => { const X = i % 2 * 512, Y = (i >> 1) * 128; g.fillStyle = i == 2 ? '#7a3a4a' : '#14566a'; g.fillRect(X, Y, 512, 128); g.fillStyle = '#f4f0e0'; g.textAlign = 'center'; g.textBaseline = 'middle'; read.forEach((q, j) => { g.font = `bold ${j ? 30 : read.length > 1 ? 52 : 62}px sans-serif`; g.fillText(q, X + 256, Y + (read.length > 1 ? 38 + j * 55 : 66), 496); }); }));
    const geo = new T.PlaneGeometry(w, h), u = geo.attributes.uv; for (let k = 0; k < 4; k++) u.setXY(k, (i % 2 + .004 + u.getX(k) * .992) / 2, 1 - ((i >> 1) + .992 - u.getY(k) * .984) / 5); const q = K.mesh(geo, MS, x, y, z); q.rotation.y = a; return q; };
  const asjad = K => { const I = K.G.item; if (!I) return;
    I.kuressaare_smuuti ||= { n: 'kurgismuuti', make: () => { const g = new T.Group(); for (const [a, b, h, y, c] of [[.05, .04, .15, .08, 0x8ac04a], [.006, .006, .12, .19, 0xf0f0f0]]) { const q = new T.Mesh(new T.CylinderGeometry(a, b, h, 8), K.mat(c)); q.position.y = y; g.add(q); } return g; } };
  };
  // a pixel mosaic over what nobody needs to see
  const mosaiik = (K, g, y, z) => { for (let i = -2; i <= 2; i++) for (let j = 0; j < 4; j++) K.mesh(new T.BoxGeometry(.09, .09, .06), K.mat([0xe0b090, 0xc89878, 0xf0c8a8, 0xa8785a][((i + 2) * 3 + j * 5) % 4]), i * .09, y + j * .09, z + ((i + j) % 2) * .025, g); };
  // the white bathrobe that walks with the guest
  const mantel = K => { const g = new T.Group(), q = (r0, r1, h, x, y, c = VALGE) => { const m = K.mesh(new T.CylinderGeometry(r1, r0, h, 8), K.mat(c), x, y, 0, g); return m; }; q(.33, .24, .85, 0, .95); q(.26, .26, .08, 0, 1.0, SINI); g.visible = false; K.g.add(g); K.lahti(g);
    K.tick(() => { const G = K.G, P = G.P, f = World.tuba; g.visible = !!(G.S.kuressaare_mantel && f && !P.sc); if (!g.visible) return; const [x, z] = World.kohalik(f, P.p.x, P.p.z); g.position.set(x, P.p.y - f.y, z); g.rotation.y = P.face - f.a; }); };
  const ruum = (K, x0, z0, x1, z1, h, sein, porand, ruut = 1.5) => { K.pind(x0, z0, x1, z1, 0);
    const nx = Math.ceil((x1 - x0) / ruut), nz = Math.ceil((z1 - z0) / ruut), dx = (x1 - x0) / nx, dz = (z1 - z0) / nz; for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) K.box(x0 + i * dx, -.1, z0 + j * dz, x0 + (i + 1) * dx, 0, z0 + (j + 1) * dz, K.mat(porand[(i + j) % 2]), false);
    for (const [a, b, c, d] of [[x0 - .25, z0 - .25, x0, z1 + .25], [x1, z0 - .25, x1 + .25, z1 + .25], [x0, z0 - .25, x1, z0], [x0, z1, x1, z1 + .25]]) K.box(a, 0, b, c, h, d, K.mat(sein)); K.box(x0, h, z0, x1, h + .1, z1, K.mat(0xe8eae6, { emissive: 0x303030 }), false); };

  function valis(K) {
    const G = () => K.G, o = K.o, f = K.g.position, W = World, maa = (x, z) => { const [X, Z] = K.linna(x, z); return W.ground(X, Z) - f.y; };
    const y = maa(0, .8);
    K.box(-3.2, y + 3, 0, 3.2, y + 3.25, 2.6, K.mat(VALGE), false); K.box(-3.2, y + 3.25, 2.45, 3.2, y + 3.35, 2.6, K.mat(SINI), false);
    for (const x of [-3, 3]) { K.box(x - .1, y - .5, 2.3, x + .1, y + 3, 2.5, K.mat(VALGE), false); K.ring(x, 2.4, .16, y - .5, y + 3); }
    silt(K, 0, 0, y + 3.95, 2.55, 0, 6, 1.2);
    K.box(-1.1, y, .02, 1.1, y + 2.5, .08, K.mat(0x1c3a48), false); for (const x of [-1.1, 0, 1.04]) K.box(x, y, .06, x + .06, y + 2.5, .12, K.mat(0xc8ccd0), false);
    // the pointer post: the other spas of the town
    { const x = -6.8, z = 3.5, v = maa(x, z); K.box(x - .06, v - .3, z - .06, x + .06, v + 2.9, z + .06, K.mat(TUME), false); for (let i = 0; i < 3; i++) silt(K, i + 1, x, v + 2.65 - i * .55, z + .08, 0, 2, .5); K.ring(x, z, .14, v - .5, v + 2.9); }
    for (const x of [-2.2, 2.2]) { K.mesh(new T.CylinderGeometry(.35, .28, .6, 8), K.mat(0x6a6e70), x, y + .3, 1); K.mesh(new T.SphereGeometry(.45, 8, 6), K.mat(0x4a7a3a), x, y + .95, 1); K.ring(x, 1, .4, y, y + 1.3); }
    K.uks(0, .15, 0, { to: 'fuajee', label: 'Astu spaasse', w: 1.9, y });
    K.inimene({ x: -4.4, z: 2.6, y: maa(-4.4, 2.6), a: .4, nimi: 'puhkaja Raimo', pose: 'seisab', jutt: ['tulin nädalaks, olen kolmandat kuud', 'mantliga võib ka poes käia. vist', 'muda on hea. ära küsi millele'], look: { top: 0xf0f0ee, hair: 0x888888, age: 61 } });
  }
  function fuajee(K) {
    asjad(K); const G = () => K.G, o = K.o, h = 3.6;
    ruum(K, -6, -9, 6, 0, h, 0xe8e2d4, [0xc8c0b0, 0xb8b0a0]); mantel(K);
    K.box(-1.1, 0, -.03, 1.1, 2.5, 0, K.mat(0x1c3a48), false);
    K.asi('baarilett', 3.6, -5, -H2, { w: 3 }); silt(K, 4, 5.98, 2.5, -5, -H2, 3, .75);
    silt(K, 5, -3.6, 2.7, -8.98, 0, 3, .75); silt(K, 6, 5.98, 2, -1.8, -H2, 2.4, .6);
    // the rail of robes
    K.box(-5.6, 1.75, -6.5, -5.4, 1.8, -2.5, K.mat(0x8a8e92), false); for (const z of [-6.4, -2.6]) K.box(-5.55, 0, z, -5.45, 1.8, z + .1, K.mat(0x8a8e92), false);
    for (let z = -6; z <= -3; z += .5) { K.mesh(new T.CylinderGeometry(.1, .24, 1.1, 7), K.mat(VALGE), -5.5, 1.1, z); K.box(-5.62, 1.05, z - .18, -5.38, 1.13, z + .18, K.mat(SINI), false); }
    K.takista(-5.9, 0, -6.6, -5.2, 1.8, -2.4);
    K.asi('diivan', -3, -1, PI); K.iste(-3, -1, PI, { h: .46 }); K.asi('lill', 5.3, -8.3, 0); K.asi('lill', -5.3, -8.3, 0); K.asi('akvaarium', 3.6, -8.4, 0);
    const admin = K.inimene({ x: 4.8, z: -5, a: -H2, nimi: 'administraator Kadri', pose: 'seisab', jutt: ['teil on broneering v', 'mantel on laenuks, mitte kingiks', 'bassein on soe, meri mitte', 'sussid on üks suurus, kõigile vale'], look: { woman: true, top: 0x14566a, hair: 0xd8b070, age: 33 } });
    K.tegu({ id: 'mantel', x: -4.4, z: -4.5, r: 1.5, label: () => G().S.kuressaare_mantel ? 'Pane mantel tagasi' : 'Pane hommikumantel selga', fn: () => { const g = G(), on = g.S.kuressaare_mantel = g.S.kuressaare_mantel ? 0 : 1; g.fx?.('boing'); g.say(g.P, on ? kord(K, 'mantel', ['nüüd olen ma direktor', 'pehme. ma ei tagasta', 'all pole midagi. nali, on küll']) : 'külm hakkas kohe', 2.4); if (on && !o.mantel) { o.mantel = 1; g.add(60, 'olid spaa hommikumantlis'); } } });
    K.tegu({ id: 'smuuti', x: 2.6, z: -5, r: 1.2, label: 'Osta kurgismuuti, 4 €', fn: () => { const g = G(); if (!g.maksa?.(4)) return g.say(admin, 'vesi kraanist on tasuta', 2.2); g.take?.('kuressaare_smuuti'); g.say(admin, 'tervislik. kahjuks', 2.2); if (!o.smuuti) { o.smuuti = 1; g.add(20, 'jõid midagi rohelist'); } } });
    K.valgus(0, 3.2, -4.5, 0xfff0d8, 9, 13); K.valgus(3, 2.6, -7, 0xffe0b0, 4, 8);
    K.uks(0, -.15, PI, { to: null, label: 'Mine õue', w: 1.9 });
    K.uks(-3.6, -8.95, 0, { to: 'bassein', label: 'Mine basseini', w: 1.4 }); K.box(-4.3, 0, -8.99, -2.9, 2.3, -8.96, K.mat(0x3a8aa0), false);
  }
  function bassein(K) {
    const G = () => K.G, o = K.o, h = 4.4, x0 = -8, x1 = 8, z0 = -23, z1 = -9;
    ruum(K, x0, z0, x1, z1, h, 0xdcecee, [0xb8d0d4, 0xa8c4ca], 1); mantel(K);
    // the pool: a low tiled rim and blue water
    const a = -5.5, b = 3.5, c = -20, d = -13;
    for (const [p, q, r, s] of [[a - .35, c - .35, b + .35, c], [a - .35, d, b + .35, d + .35], [a - .35, c, a, d], [b, c, b + .35, d]]) { K.box(p, 0, q, r, .55, s, K.mat(VALGE), false); K.takista(p, 0, q, r, .7, s); }
    K.box(a, .001, c, b, .02, d, K.mat(0x1c6a90), false);
    const vesi = K.mesh(new T.PlaneGeometry(b - a, d - c), K.mat(0x3ab0d0, { transparent: true, opacity: .62, emissive: 0x0c3a48 }), (a + b) / 2, .45, (c + d) / 2); vesi.rotation.x = -H2; K.lahti(vesi); K.tick((dt, t) => { vesi.position.y = .45 + Math.sin(t * 1.4) * .02; });
    for (let z = -18.5; z <= -14.4; z += 2) for (let x = a + .4; x < b; x += .5) K.mesh(new T.SphereGeometry(.07, 6, 4), K.mat((x * 2 | 0) % 3 ? VALGE : 0xd0404a), x, .48, z);
    // the bubbling tub, loungers, windows to the sea
    K.mesh(new T.CylinderGeometry(1.25, 1.25, .5, 14, 1, true), K.mat(VALGE, { side: T.DoubleSide }), -5.8, .25, -11.2); K.mesh(new T.CylinderGeometry(1.22, 1.22, .04, 14), K.mat(0x7ad0e0, { emissive: 0x1a4a50 }), -5.8, .38, -11.2); K.ring(-5.8, -11.2, 1.3, 0, .7);
    const mull = []; for (let i = 0; i < 16; i++) { const m = K.mesh(new T.SphereGeometry(.06, 5, 4), K.mat(VALGE), -5.8 + Math.sin(i * 2.4) * (i % 5) * .2, .42, -11.2 + Math.cos(i * 2.4) * (i % 5) * .2); K.lahti(m); mull.push(m); } K.tick((dt, t) => mull.forEach((m, i) => { m.scale.setScalar(.5 + Math.abs(Math.sin(t * 2.2 + i * 1.7))); }));
    for (const z of [-21, -18, -15]) { K.box(5.4, .28, z - .4, 7.4, .4, z + .4, K.mat(PUU)); const s = K.mesh(new T.BoxGeometry(.8, .1, .8), K.mat(PUU), 7.4, .65, z); s.rotation.z = .9; K.iste(6.1, z, -H2, { h: .42 }); }
    for (let z = -21; z <= -12; z += 3) { K.box(x0 + .01, .9, z - 1.2, x0 + .05, 3.4, z + 1.2, K.mat(0x9ac4d8, { emissive: 0x4a6a78 }), false); K.box(x0 + .05, .9, z - 1.2, x0 + .07, 1.7, z + 1.2, K.mat(0x3a6a80, { emissive: 0x182c38 }), false); K.box(x0 + .05, .9, z - .04, x0 + .09, 3.4, z + .04, K.mat(VALGE), false); }
    silt(K, 7, 7.98, 2.9, -11.5, -H2, 2.4, .6); K.box(7.96, 0, -16.1, 7.99, 2.2, -14.9, K.mat(PUU2), false); silt(K, 8, -1, 3, -22.98, 0, 5, 1);
    const treener = K.inimene({ x: 4.6, z: -12, a: -2.3, nimi: 'vesiaeroobika Sirje', pose: 'seisab', jutt: ['ja KÄED üles ja kaks', 'nuudel ei ole relv', 'mull on tasuta, rohkem mitte midagi'], look: { woman: true, top: 0xd0407a, hair: 0x3a2618, age: 45 } });
    K.inimene({ x: -2, z: -19.4, y: -.8, a: .5, nimi: 'härra basseinis', pose: 'seisab', jutt: ['olen siin hommikust. kortsus', 'ärge pritsige, mul on leht'], look: { top: 0xe0b090, hair: 0xd0d0d0, age: 68 } });
    let uju = null, tt = 0;
    const valja = () => { const g = G(); if (g.P.sc === uju) g.pysti(); uju = null; };
    K.tegu({ id: 'uju', x: 0, z: -12.3, r: 1.8, label: 'Hüppa basseini', on: () => !G().P.sc, fn: () => { const g = G(), q = g.koht(K, -1, -15, 0, 0), valjas = g.koht(K, 0, -12, 0, 0); tt = 0; let t0 = null;
      uju = g.P.sc = { x: q.x, y: K.g.position.y - .75, z: q.z, face: q.face, eye: 1.7, out: [valjas.x, K.g.position.y, valjas.z, valjas.face], pose: (m, t) => { const dt = t0 === null ? 0 : Math.min(.1, t - t0); t0 = t; tt += dt; const [X, Z] = K.linna(-1 + Math.sin(tt * .5) * 2.6, -16.5 + Math.cos(tt * .5) * 2), [nx, nz] = K.linna(-1 + Math.sin(tt * .5 + .1) * 2.6, -16.5 + Math.cos(tt * .5 + .1) * 2); uju.x = X; uju.z = Z; uju.face = Math.atan2(nx - X, nz - Z); m.armL.rotation.set(-t * 3.2, 0, .3); m.armR.rotation.set(-t * 3.2 + PI, 0, -.3); m.legL.rotation.x = Math.sin(t * 8) * .3; m.legR.rotation.x = -Math.sin(t * 8) * .3; } };
      g.fx?.('splash'); g.say(treener, 'PLÄRTS. see oli jalaga', 2.4); if (!o.uju) { o.uju = 1; g.add(100, 'ujusid spaa basseinis'); } } });
    K.tegu({ id: 'kuivale', x: 0, z: -12, sc: 1, r: 9, label: 'Roni välja', on: () => uju && G().P.sc === uju, fn: () => { valja(); G().say(G().P, 'nüüd on külm', 2); } });
    K.tegu({ id: 'mull', x: -4.6, z: -11.2, r: 1.5, label: 'Susista mullivannis', on: () => !G().P.sc, fn: () => { const g = G(); g.fx?.('gulp'); g.say(g.P, kord(K, 'mull', ['need mullid pole minu omad', 'selg ütleb aitäh', 'siin võiks õlut tuua']), 2.4); if (!o.mull) { o.mull = 1; g.add(50, 'mulistasid mullivannis'); } } });
    K.valgus(-2, 4, -16, 0xd8f0ff, 10, 16); K.valgus(5, 3, -12, 0xfff0d8, 6, 10); K.valgus(-5, 2, -20, 0x60c0e0, 4, 9);
    K.uks(-3.6, z1 - .05, PI, { to: 'fuajee', label: 'Mine fuajeesse', w: 1.4 }); K.box(-4.3, 0, z1 - .03, -2.9, 2.3, z1, K.mat(0x8a8e92), false);
    K.uks(7.95, -15.5, -H2, { to: 'saun', label: 'Mine sauna', w: 1.2 });
  }
  function saun(K) {
    const G = () => K.G, o = K.o, h = 2.7;
    ruum(K, 8, -19, 14, -12, h, 0xa87844, [0x8a5c30, 0x7c5028], .6); mantel(K);
    for (let y = .3; y < h; y += .3) for (const [a, b, c, d] of [[8, -19, 14, -18.98], [8, -12.02, 14, -12], [13.98, -19, 14, -12]]) K.box(a, y, b, c, y + .02, d, K.mat(0x7a5028), false);
    // two steps of benches and the stove
    K.box(9, 0, -19, 14, .48, -18.2, K.mat(PUU)); K.box(13.2, 0, -18.2, 14, .48, -13, K.mat(PUU)); K.box(9, .9, -19, 14, 1, -18.6, K.mat(PUU2), false); K.box(13.6, .9, -18.6, 14, 1, -13, K.mat(PUU2), false);
    for (const x of [10, 11.2]) K.iste(x, -18.5, 0, { h: .48 }); for (const z of [-16.4, -14.6]) K.iste(13.5, z, -H2, { h: .48 });
    K.box(9, 0, -13.2, 9.9, .8, -12.3, K.mat(TUME)); for (let i = 0; i < 14; i++) K.mesh(new T.SphereGeometry(.12 + (i % 3) * .02, 5, 4), K.mat(i % 2 ? 0x6a6a6e : 0x54545a), 9.15 + (i % 4) * .2, .86 + (i > 9 ? .14 : 0), -13.05 + (i / 4 | 0) * .2);
    K.mesh(new T.CylinderGeometry(.18, .14, .3, 8), K.mat(PUU2), 10.4, .15, -12.6); K.ring(10.4, -12.6, .2, 0, .4);
    const vend = K.inimene({ x: 12.4, z: -18.55, y: .42, a: 0, nimi: 'saunamees Väino', pose: 'istub', jutt: ['uks kinni, soe läheb ära', 'mina olen 40 aastat leili visanud', 'rätik unus. ära vaata', 'kuum v. ei ole kuum'], look: { top: 0xd89878, hair: 0xb8b8b8, age: 63 } });
    { const g = new T.Group(); g.position.set(12.4, 0, -18.55); K.g.add(g); K.lahti(g); mosaiik(K, g, .72, .18); }
    let leil = 0, pahv = 0;
    K.tegu({ id: 'leil', x: 10.2, z: -13.4, r: 1.3, label: 'Viska leili', fn: () => { const g = G(); leil = 3.5; g.fx?.('splash'); g.say(vend, kord(K, 'leil', ['AH. hea', 'veel üks ja ma sulan', 'kas see oli õlu v', 'nüüd tuli päris leil']), 2.4); g.hiljem?.(1.4, () => g.say(g.P, kord(K, 'kuum', ['kõrvad põlevad', 'ma näen Muhut', 'PERSE kui kuum']), 2.2)); if (!o.leil) { o.leil = 1; g.add(80, 'viskasid Saaremaal leili'); } } });
    K.tick(dt => { if (leil <= 0) return; leil -= dt; if ((pahv -= dt) > 0) return; pahv = .25; const [X, Z] = K.linna(9.45, -12.8), g = G(); g.puff?.(new T.Vector3(X, K.g.position.y + 1.1, Z), 6, 0xf4f4f4, { sp: .5, up: .9, g: -.2, s: .14, life: 1.8, grow: 2.4 }); });
    K.valgus(11, 2.2, -15, 0xffb060, 6, 8); K.valgus(9.4, 1, -12.8, 0xff6030, 3, 4);
    K.uks(8.05, -15.5, H2, { to: 'bassein', label: 'Mine jahutama', w: 1.2 }); K.box(8, 0, -16.1, 8.03, 2.2, -14.9, K.mat(PUU2), false);
  }
  Koht({
    id: 'kuressaare_merispaa', nimi: 'Kuressaare spaahotellid', x: -131724.7, z: 130707.6, a: .593, r: 30, kaugus: 350, etak: [180174], jata: true, takso: [-131759, 130668, 2.15], tapp: [],
    valis,
    sees: { fuajee: { h: 3.8, auk: false, valgus: { taevas: 0xfff6e8, maa: 0x8a8070 }, tee: fuajee }, bassein: { h: 4.6, auk: false, valgus: { taevas: 0xe8f8ff, maa: 0x5a8088 }, tee: bassein }, saun: { h: 2.9, auk: false, valgus: { taevas: 0xffd8a8, maa: 0x5a3a20 }, tee: saun } }
  });
}
