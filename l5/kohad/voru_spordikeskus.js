// Võru sports centre by the stadium: the big pale hall of 2006 with a glass entrance and a red band, inside a ball hall and a swimming pool. Frame: the middle of the entrance, +z out of the door.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const SE = 0xdcd9d0, SE2 = 0x6a7078, PN = 0xb4332c, KL = 0x446a82, VA = 0xf4f2ec, TU = 0x2c3036, PU = 0xc89858, VE = 0x3aa0c8, KO = 0xe07a20;
  const KUJU = [[35.2, -13.5], [20, -10.2], [20, .1], [-19.8, 0], [-19.7, -1.4], [-26.2, .3], [-51.4, -113.5], [10, -127.3]];
  const abi = K => {
    const M = c => K.mat(c, { side: T.DoubleSide }), kast = (c, x, y, z, w, h, d, solid = false) => K.box(x - w / 2, y, z - d / 2, x + w / 2, y + h, z + d / 2, M(c), solid);
    const silt = (s, w, h, x, y, z, ry = 0, bg = '#b4332c', fg = '#ffffff') => { const m = K.silt(s, w, h, { bg, fg }); m.position.set(x, y, z); m.rotation.y = ry; return m; };
    return { M, kast, silt };
  };
  const tuba = (K, x0, z0, x1, z1, h) => {
    const { M, kast } = abi(K);
    K.box(x0 - .15, 0, z0 - .15, x1 + .15, h, z0, M(SE)); K.box(x0 - .15, 0, z1, x1 + .15, h, z1 + .15, M(SE)); K.box(x0 - .15, 0, z0, x0, h, z1, M(SE)); K.box(x1, 0, z0, x1 + .15, h, z1, M(SE));
    kast(0xc8c8c4, (x0 + x1) / 2, h, (z0 + z1) / 2, x1 - x0 + .3, .1, z1 - z0 + .3);
    for (let x = x0 + 3; x < x1; x += 5) for (let z = z0 + 3; z < z1; z += 5) K.mesh(new T.BoxGeometry(1.4, .04, .5), new T.MeshBasicMaterial({ color: 0xfffaf0 }), x, h - .03, z);
  };

  Koht({
    id: 'voru_spordikeskus', nimi: 'Võru spordikeskus', x: 136730.4, z: 172483.9, a: 124 * PI / 180, r: 135, kaugus: 450, etak: [6076102], takso: [136736.8, 172480.1, -2.52],
    valis(K) {
      const G = () => K.G, o = K.o, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, { M, kast, silt } = abi(K);
      const tegu = (id, x, z, label, fn, r = 1.3) => K.tegu({ id, x, z, y: maa(x, z), r, label, fn });
      KUJU.forEach(([x0, z0], i) => {
        const [x1, z1] = KUJU[(i + 1) % KUJU.length], dx = x1 - x0, dz = z1 - z0, L = Math.hypot(dx, dz), a = Math.atan2(-dz, dx), nx = dz / L, nz = -dx / L;
        const q = (u, out, c, hw, hd, y0, y1, s = false) => K.kastR(x0 + dx * u / L + nx * out, z0 + dz * u / L + nz * out, a, hw, hd, y0, y1, M(c), s);
        q(L / 2, -.2, SE, L / 2, .2, -3, 11, true); q(L / 2, .03, SE2, L / 2, .03, -3, 1); q(L / 2, .04, PN, L / 2 + .04, .05, 7.6, 8.5); q(L / 2, 0, SE2, L / 2 + .05, .22, 11, 11.4);
        for (let u = 3; u < L - 2; u += 4.2) { if (L > 30 && Math.abs(x0 + dx * u / L) < 7 && z0 + dz * u / L > -2) continue; q(u, .04, KL, 1.3, .02, 4.6, 6.6); }
      });
      const s = new T.ShapeGeometry(new T.Shape(KUJU.map(([x, z]) => new T.Vector2(x, -z)))); s.rotateX(-H2); K.mesh(s, M(0x5a5e64), 0, 11.1, 0);
      kast(TU, 0, 0, .04, 12, 6.6, .06); for (let i = 0; i < 8; i++) { const x = -5.25 + i * 1.5; kast(KL, x, Math.abs(x) < 1 ? 2.8 : .15, .1, 1.35, Math.abs(x) < 1 ? 3.6 : 6.25, .03); } kast(VA, 0, 2.75, .13, 12, .12, .04);
      for (const x of [-.6, .6]) kast(KL, x, .1, .12, 1.1, 2.55, .03); for (const x of [-.14, .14]) kast(VA, x, 1.1, .16, .06, .5, .04);
      K.pind(-2, 0, 2, 1.2, .06); K.uks(0, .15, 0, { to: 'hall', label: 'Astu spordikeskusse', w: 2 });
      kast(PN, 0, 3.2, 1.3, 9, .3, 2.6); for (const x of [-4.2, 4.2]) { const y = maa(x, 2.4); K.mesh(K.cyl(.1, .1, 3.6, 8), M(SE2), x, y + 1.6, 2.4); K.ring(x, 2.4, .12, y, y + 3); }
      silt('VÕRU SPORDIKESKUS', 12, 1.3, 0, 9.6, .09);
      { const x = -7.5, z = 2.2, y = maa(x, z); for (let i = 0; i < 4; i++) { kast(SE2, x + i * .6, y, z, .05, .8, .9); } const rat = K.mesh(new T.TorusGeometry(.34, .03, 5, 14), M(TU), x + .3, y + .36, z); rat.rotation.y = H2; const r2 = K.mesh(new T.TorusGeometry(.34, .03, 5, 14), M(TU), x + .3, y + .36, z + .75); r2.rotation.y = H2; kast(PN, x + .3, y + .55, z + .37, .05, .06, .75); K.takista(x - .1, y, z - .5, x + 1.9, y + .8, z + .5);
        tegu('ratas', x + .6, z + 1.4, 'Proovi ratast', () => { const g = G(); g.say(g.P, K.pick(['lukus. ja õige', 'sadul on külm', 'mina tulin Opeliga']), 2.4); }); }
      { const x = 7.5, z = 3; const m = K.inimene({ x, z, y: maa(x, z), a: -.4, nimi: 'sörkija Kalle', pose: 'seisab', jutt: ['jooksen kolm ringi. homme', 'dressid on juba seljas', 'staadion on siinsamas', 'higistan mõtte peale'], look: { top: 0x2a7a4a, hair: 0x4a3a2a, age: 39, belly: .5 } });
        tegu('venita', x - 1.6, z + .6, 'Tee venitusi', () => { const g = G(); g.cheer?.(g.P); g.say(g.P, K.pick(['RAKS', 'varbad on kaugel', 'piisab küll']), 2.4); if (!o.venita) { o.venita = 1; g.add(20, 'soojendasid ukse ees'); g.say(m, 'tubli. tee minu eest ka', 2.4); } }); }
    },
    sees: {
      hall: { h: 7, valgus: { taevas: 0xffffff, maa: 0x9a8a6a }, tee(K) {
        const G = () => K.G, o = K.o, { M, kast, silt } = abi(K), tegu = (id, x, z, label, fn, r = 1.3) => K.tegu({ id, x, z, r, label, fn });
        tuba(K, -12, -24, 12, -.2, 7);
        K.pind(-12, -24, 12, -.2, 0); for (let i = 0; i < 24; i++) kast(i % 2 ? PU : 0xbc8c50, -11.5 + i, -.1, -12.1, 1, .1, 23.8);
        for (const [x, z, w, d] of [[0, -5, 16, .08], [0, -21, 16, .08], [-8, -13, .08, 16], [8, -13, .08, 16], [0, -13, 16, .08]]) kast(VA, x, 0, z, w, .006, d);
        kast(TU, 0, 0, -.23, 2.3, 2.6, .05); kast(KL, 0, .1, -.27, 2, 2.4, .03); K.uks(0, -.22, PI, { to: null, w: 1.8 });
        kast(TU, 8, 0, -23.97, 1.8, 2.6, .05); kast(VE, 8, .08, -23.93, 1.5, 2.4, .03); silt('UJULA', 1.8, .45, 8, 2.95, -23.95, 0, '#2a6a9a'); K.uks(8, -23.9, 0, { to: 'ujula', label: 'Mine ujulasse', w: 1.5 });
        kast(VA, -2, 2.8, -23.6, 1.8, 1.1, .08); kast(PN, -2, 2.9, -23.55, .7, .5, .02); kast(SE2, -2, 0, -23.85, .2, 3.2, .2, true);
        const rongas = K.mesh(new T.TorusGeometry(.26, .03, 6, 16), M(KO), -2, 3.05, -23.24); rongas.rotation.x = H2;
        const pall = K.mesh(new T.SphereGeometry(.15, 10, 8), M(KO), -2, .15, -19.6); K.lahti(pall); let lend = 0, sees = 0;
        K.tick(dt => { if (lend <= 0) return; lend = Math.max(0, lend - dt); const u = 1 - lend / 1.2; pall.position.set(-2 + (sees ? 0 : u * 1.2), u < .75 ? .15 + 2.9 * (u / .75) + Math.sin(u / .75 * PI) * 1.3 : 3.05 - (u - .75) / .25 * 2.9, -19.6 - 3.65 * Math.min(1, u / .75)); if (!lend) pall.position.set(-2, .15, -19.6); });
        tegu('vise', -2, -18.9, 'Viska korvi', () => { if (lend) return; const g = G(), n = o.vise = (o.vise || 0) + 1; sees = n % 3 == 0 ? 1 : K.rnd() < .35 ? 1 : 0; lend = 1.2; g.cheer?.(g.P); g.hiljem?.(1.1, () => g.say(g.P, sees ? K.pick(['SEES', 'nagu profil', 'kõik nägid v']) : K.pick(['mööda', 'rõngas on viltu', 'tuul segas. toas']), 2.2)); if (n == 1) g.add(30, 'viskasid korvi'); if (sees && !o.tabas) { o.tabas = 1; g.add(60, 'tabasid korvi'); } });
        kast(0x2a5a9a, -8.6, 0, -6, 4, .12, 4); K.pind(-10.6, -8, -6.6, -4, .12); silt('JUDO', 1.6, .5, -11.97, 2.4, -6, H2, '#2a5a9a');
        tegu('judo', -8.6, -6, 'Kuku matile', () => { const g = G(); g.fx?.('clank'); g.say(g.P, K.pick(['AI', 'ippon. iseendale', 'matt on kõvem kui paistab']), 2.4); if (!o.judo) { o.judo = 1; g.add(30, 'kukkusid matil õigesti'); } });
        K.asi('kang', 8.6, -6, H2); K.asi('hantliriiul', 11.4, -10, -H2); K.asi('pink_joud', 8.6, -10, H2);
        tegu('kang', 7.2, -6, 'Tõsta kangi', () => { const g = G(); g.say(g.P, ['HÄÄ', 'kang jäi maha, au ka', 'üks kordus loeb küll'][(o.kang = (o.kang || 0) + 1) % 3], 2.4); if (o.kang == 1) g.add(30, 'proovisid kangi'); });
        for (let i = 0; i < 3; i++) kast(PU, -11.6 + i * .0, .35 + i * .35, -16, .5 - i * .08, .06, 7); K.takista(-12, 0, -19.5, -11.3, 1.2, -12.5);
        const tr = K.inimene({ x: 3, z: -14, a: -.3, nimi: 'treener Ülle', pose: 'seisab', jutt: ['jooks ringi, siis räägime', 'vahetusjalatsid on v', 'pall on ümmargune, sina ka', 'higi on hea märk'], look: { female: 1, age: 44, hair: 0xc89a50, top: 0xb4332c } });
        tegu('vile', 3, -12.4, 'Puhu vilet', () => { const g = G(); g.fx?.('ring'); g.say(tr, K.pick(['AITÄH. nüüd kõrv kurt', 'anna siia', 'see oli minu töö']), 2.4); });
        for (const [x, z] of [[-6, -8], [6, -8], [0, -19]]) K.valgus(x, 6, z, 0xfff6e8, 8, 16);
      } },
      ujula: { h: 5, valgus: { taevas: 0xe4f6ff, maa: 0x6a9aaa }, tee(K) {
        const G = () => K.G, o = K.o, { M, kast, silt } = abi(K), tegu = (id, x, z, label, fn, r = 1.3) => K.tegu({ id, x, z, r, label, fn });
        tuba(K, -3, -46, 17, -24.2, 5);
        K.pind(-3, -46, 17, -24.2, 0); kast(0xb8ccd0, 7, -.1, -35.1, 20, .1, 21.8);
        kast(TU, 8, 0, -24.23, 1.8, 2.6, .05); kast(PU, 8, .08, -24.27, 1.5, 2.4, .03); K.uks(8, -24.25, PI, { to: 'hall', label: 'Mine saali', w: 1.5 });
        kast(VE, 7, 0, -36, 12, .06, 13); K.takista(1, 0, -42.5, 13, .9, -29.5);
        for (const [x, z, w, d] of [[7, -29.4, 12.6, .3], [7, -42.6, 12.6, .3], [.85, -36, .3, 13], [13.15, -36, .3, 13]]) kast(VA, x, 0, z, w, .25, d);
        for (const x of [4, 7, 10]) for (let i = 0; i < 16; i++) kast(i % 2 ? PN : VA, x, .07, -30 - i * .8, .1, .08, .8);
        for (const [i, x] of [2.5, 5.5, 8.5, 11.5].entries()) { kast(VA, x, 0, -28.9, .6, .5, .6); silt(String(i + 1), .4, .3, x, .3, -28.57, 0, '#2a6a9a'); }
        const uju = new T.Group(); K.g.add(uju); K.lahti(uju); const pea = new T.Mesh(new T.SphereGeometry(.17, 10, 7), M(0xe0b090)), mu = new T.Mesh(new T.SphereGeometry(.18, 10, 5, 0, PI * 2, 0, 1.4), M(PN)); pea.position.y = .2; mu.position.y = .23; uju.add(pea, mu);
        const rongas = new T.Group(); K.g.add(rongas); K.lahti(rongas); const tor = new T.Mesh(new T.TorusGeometry(.45, .16, 7, 16), M(KO)); tor.rotation.x = H2; rongas.add(tor); rongas.position.set(11, .2, -33);
        let hype = 0; const pl = new T.Mesh(new T.TorusGeometry(1, .12, 5, 18), new T.MeshBasicMaterial({ color: 0xe8fbff })); pl.rotation.x = H2; K.g.add(pl); K.lahti(pl); pl.visible = false;
        K.tick((dt, t) => { const u = (t * .12) % 2, v = u < 1 ? u : 2 - u; uju.position.set(5.5, Math.sin(t * 3) * .04, -30.5 - v * 11); rongas.position.x = 11 + Math.sin(t * .3) * .8; if (hype > 0) { hype -= dt; pl.visible = hype > 0; pl.position.set(2.5, .12, -30.6); pl.scale.setScalar(1.6 - hype); } });
        tegu('hype', 2.5, -27.9, 'Hüppa vette', () => { const g = G(), n = o.hype = (o.hype || 0) + 1; hype = 1.4; g.fx?.('splash'); g.say(g.P, ['KÕHUKAS', 'vesi on märg', 'ujukad jäid starti. mosaiik päästab'][(n - 1) % 3], 2.6); if (n == 1) g.add(50, 'hüppasid Võru ujulas'); });
        tegu('vesi', 14.4, -36, 'Katsu vett', () => { const g = G(); g.say(g.P, K.pick(['soe nagu supp', 'kloor. tervislik', 'varvas ütleb ei']), 2.4); });
        K.mesh(K.cyl(.06, .06, 2.6, 6), M(SE2), 15, 1.3, -44); for (let i = 0; i < 3; i++) kast(PN, 14.4, .8 + i * .5, -45.9, 1.2, .3, .08); silt('ÄRA JOOKSE', 3, .6, 7, 2.6, -45.96, 0, '#f4f2ec', '#b4332c');
        for (const z of [-28, -31]) K.asi('pink', -2.3, z, H2);
        const v = K.inimene({ x: 15, z: -31, a: -H2, nimi: 'vetelpäästja Kristjan', pose: 'seisab', jutt: ['ära jookse', 'enne dušš, siis vesi', 'päästan ainult tööajal', 'õlu jääb riietusruumi'], look: { top: 0xe07a20, hair: 0x8a6a3a, age: 27 } });
        tegu('vile', 14.2, -29.4, 'Küsi päästerõngast', () => { const g = G(); g.say(v, K.pick(['seisa jalgadel, madal on', 'see oranž on juba võetud', 'oska ujuda enne']), 2.4); });
        for (const z of [-30, -40]) K.valgus(7, 4.4, z, 0xe8f8ff, 8, 14);
      } }
    },
    tapp: []
  });
}
