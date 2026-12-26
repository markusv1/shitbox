// Sindi kalevivabrik (1833): pikk punasest tellisest peahoone kõrge korstnaga, sees muuseumituba kangastelgedega. Frame: +x piki maja kagusse, -z hoovi poole (kirdesse).
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, TELL = 0x9a4a36, KAT = 0x4a4c50, KIVI = 0xcfc8b6;
  const tellis = K => { const m = K.tex(256, 256, g => {
    g.fillStyle = '#b9a392'; g.fillRect(0, 0, 256, 256);
    for (let j = 0; j < 24; j++) for (let i = -1; i < 9; i++) { const v = (i * 7 + j * 13 + 40) % 5; g.fillStyle = ['#9a4836', '#a5503a', '#8c3f30', '#a85a42', '#944434'][v]; g.fillRect(i * 32 + (j % 2) * 16 + 1, j * 10.67 + 1, 30, 9); }
    g.fillStyle = '#d8d0c0'; g.fillRect(78, 46, 100, 160); g.fillStyle = '#2c3844'; g.fillRect(86, 58, 84, 140); g.fillStyle = '#d8d0c0'; g.fillRect(125, 58, 6, 140); for (const y of [96, 140]) g.fillRect(86, y, 84, 5);
  }); m.map.wrapS = m.map.wrapT = T.RepeatWrapping; return m; };
  // a brick block: one window bay every 3 m, one floor every 2.7 m
  const plokk = (K, P, m, x0, z0, x1, z1, h) => {
    const sein = (a, b, n) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), u = Math.max(1, Math.round(L / 3)), v = h / 2.7; P.nel(m, [a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], h, b[1]], [a[0], h, a[1]], n, [[0, 0], [u, 0], [u, v], [0, v]]); P.nel(0x6a6258, [a[0], -3.5, a[1]], [b[0], -3.5, b[1]], [b[0], 0, b[1]], [a[0], 0, a[1]], n); };
    sein([x0, z1], [x1, z1], [0, 0, 1]); sein([x1, z0], [x0, z0], [0, 0, -1]); sein([x1, z1], [x1, z0], [1, 0, 0]); sein([x0, z0], [x0, z1], [-1, 0, 0]);
    P.kast(KIVI, x0 - .15, h, z0 - .15, x1 + .15, h + .3, z1 + .15); K.takista(x0, -3.5, z0, x1, h, z1);
  };
  Koht({
    id: 'sindi_vabrik', nimi: 'Sindi kalevivabrik', x: -3774.1, z: 113583.9, a: -.903, r: 50, kaugus: 500, etak: [95328], takso: [-3688, 113639, .72],
    valis(K) {
      const P = LAAS_K.pliiats(K), m = tellis(K);
      plokk(K, P, m, -35.6, -7, 35.6, 7, 10.8); LAAS_K.katus(P, -35.6, -7, 35.6, 7, 11.1, 14, KAT, TELL);
      plokk(K, P, m, -7, -12, 2, -7, 13); LAAS_K.katus(P, -7, -12, 2, -7, 13.3, 15.6, KAT, TELL);
      P.toru(TELL, -28, 11, 0, 1.3, .85, 15, 8); P.toru(0x3a2a22, -28, 26, 0, 1, 1, .5, 8);
      LAAS_M.uks(P, 12, -7, PI, 2, 3); P.kast(KIVI, 10.6, -.4, -7.9, 13.4, .06, -7);
      P.lopp();
      const silt = K.silt('SINDI KALEVIVABRIK · 1833', 5.4, .6, { bg: '#f2ead6', fg: '#6a2418' }); silt.position.set(12, 3.9, -7.1); silt.rotation.y = PI; K.g.add(silt);
      K.uks(12, -7.15, PI, { to: 'muuseum', label: 'Astu muuseumituppa', w: 2.2 });
      K.inimene({ x: 15.5, z: -9.5, a: PI + .4, nimi: 'valvur Jüri', pose: 'seisab', jutt: ['vabrik andis kalevit terve tsaaririigile', 'vilet enam ei anta', 'muuseumituba on siit uksest', 'ema kudus siin kolmkümmend aastat', 'telliseid ära koju vii'], look: { top: 0x2e3a4a, hair: 0x9a9288, age: 63 } });
    },
    sees: {
      muuseum: { h: 4.2, tee(K) {
        const G = () => K.G, o = K.o, P = LAAS_K.pliiats(K), m = tellis(K), L = 7, W = 5.5, H = 4.2;
        K.pind(-L, -W, L, W, 0);
        for (let i = 0; i < 10; i++) P.nel(i % 2 ? 0x7a5c3e : 0x72553a, [-L + i * 1.4, 0, -W], [-L + (i + 1) * 1.4, 0, -W], [-L + (i + 1) * 1.4, 0, W], [-L + i * 1.4, 0, W], [0, 1, 0]);
        const sm = K.mat(0xe8e0cc, { emissive: 0x2a2620 });
        for (const [a, b, n] of [[[-L, W], [L, W], [0, 0, -1]], [[-L, -W], [L, -W], [0, 0, 1]], [[-L, -W], [-L, W], [1, 0, 0]], [[L, -W], [L, W], [-1, 0, 0]]]) P.nel(sm, [a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], H, b[1]], [a[0], H, a[1]], n);
        P.nel(0x8a6a48, [-L, H, -W], [L, H, -W], [L, H, W], [-L, H, W], [0, -1, 0]); for (let x = -5; x <= 5; x += 2.5) P.kast(0x4a3422, x - .1, H - .2, -W, x + .1, H, W);
        K.takista(-L - .5, 0, -W - .5, L + .5, H, -W); K.takista(-L - .5, 0, W, L + .5, H, W + .5); K.takista(-L - .5, 0, -W, -L, H, W); K.takista(L, 0, -W, L + .5, H, W);
        LAAS_M.uks(P, 0, -W, 0, 1.7, 2.8); K.uks(0, -W + .15, 0, { to: null, label: 'Mine välja', w: 1.8 });
        // the loom
        for (const x of [2.6, 5]) for (const z of [.4, 2.8]) P.kast(0x6a4a2a, x - .08, 0, z - .08, x + .08, 2, z + .08);
        for (const x of [2.6, 3.8, 5]) P.kast(0x6a4a2a, x - .06, x == 3.8 ? 1.75 : .8, .4, x + .06, x == 3.8 ? 1.87 : .9, 2.8); for (const z of [.4, 2.8]) P.kast(0x6a4a2a, 2.6, 1.9, z - .06, 5, 2, z + .06);
        for (let i = 0; i < 16; i++) P.kast(0xe8e0d0, 2.65, .9, .55 + i * .14, 4.95, .915, .57 + i * .14);
        K.takista(2.5, 0, .3, 5.1, 2, 2.9);
        // the flywheel of the steam engine, bolts of cloth, the big photograph
        P.kast(0x3a3c40, -5.9, 0, 2, -4.5, .6, 3.6); K.takista(-6.1, 0, 1.6, -4.3, 2.4, 4);
        for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) P.kast([0x2c3a5a, 0x5a2a2a, 0x3a4a34, 0x4a4a4e][(i + j) % 4], -L + .05, .9 + j * .55, -3.6 + i * .8, -L + .7, 1.3 + j * .55, -2.9 + i * .8); for (let j = 0; j < 3; j++) P.kast(0x6a4a2a, -L, .8 + j * .55, -3.8, -L + .75, .88 + j * .55, -.4); K.takista(-L, 0, -3.8, -L + .8, 2.4, -.4);
        P.nel(m, [-2.5, 1.2, W - .02], [2.5, 1.2, W - .02], [2.5, 3.4, W - .02], [-2.5, 3.4, W - .02], [0, 0, -1], [[0, 0], [5, 0], [5, 3], [0, 3]]);
        P.lopp();
        const silt = K.silt('VABRIK AASTAL 1900', 3, .4, { bg: '#f2ead6', fg: '#3a2418' }); silt.position.set(0, 3.7, W - .03); silt.rotation.y = PI; K.g.add(silt);
        const riie = K.mesh(new T.BoxGeometry(2.2, .03, 1), K.mat(0x2c4a7a), 3.8, .93, 0), sustik = K.mesh(new T.BoxGeometry(.4, .09, .12), K.mat(0xc9a03a), 2.9, .97, 1.16); K.lahti(riie); K.lahti(sustik);
        const ratas = new T.Group(); ratas.position.set(-5.2, 1.5, 2.8); K.g.add(ratas); K.lahti(ratas);
        ratas.add(new T.Mesh(new T.TorusGeometry(.8, .09, 6, 20), K.mat(0x2a2c30))); for (let i = 0; i < 6; i++) { const q = new T.Mesh(new T.BoxGeometry(1.55, .07, .07), K.mat(0x8a3a2a)); q.rotation.z = i * PI / 6; ratas.add(q); }
        let lend = 0, poorleb = 0; const veni = () => { const k = .25 + Math.min(6, o.read || 0) * .22; riie.scale.z = k; riie.position.z = .5 - k / 2; };
        veni(); K.tick(dt => { lend = Math.max(0, lend - dt); sustik.position.x = 2.9 + Math.abs(Math.sin(lend * 5)) * 1.8 * (lend > 0); poorleb = Math.max(0, poorleb - dt); ratas.rotation.z += dt * Math.min(1, poorleb) * 2.5; });
        const kudu = K.inimene({ x: 1.6, z: 3.4, a: PI - .7, nimi: 'kangur Malle', pose: 'seisab', jutt: ['kalev on tihe vill, sõdur ei külmeta', 'süstik läbi, sõtke alla, löö kinni', 'vabrikus oli müra, et rääkisime suu pealt', 'poolakad õpetasid, meie kudusime', 'see masin on vanem kui su opel'], look: { top: 0x6a3a3a, skirt: 1, hair: 0xd8d8d8, glasses: 1, age: 71, female: 1 } });
        K.tegu({ id: 'koo', x: 1.9, z: 1.2, r: 1.5, label: () => (o.read || 0) < 6 ? 'Koo kalevit' : 'Katsu oma kangast', fn: () => { const g = G(); if ((o.read || 0) >= 6) return g.say(g.P, 'kare. päris oma', 2.2); o.read = (o.read || 0) + 1; lend = .63; veni(); g.varu?.helid?.mangi('sammud', g.P.p.x, g.P.p.z, .6); if (o.read < 6) g.say(g.P, ['kolks', 'klõbin', 'lõng läks sassi', 'juba oskan', 'veel üks rida'][o.read - 1], 1.6); else { g.say(kudu, 'valmis! peaaegu sirge', 2.8); g.add(150, 'kudusid tüki kalevit'); } } });
        K.tegu({ id: 'ratas', x: -3.6, z: 2.2, r: 1.5, label: 'Lükka hooratast', fn: () => { const g = G(); poorleb = 5; g.say(g.P, 'tšuhh tšuhh', 2); if (!o.ratas) { o.ratas = 1; g.add(50, 'panid vabriku ratta käima'); } } });
        K.tegu({ id: 'foto', x: 0, z: 4.4, r: 1.4, label: 'Vaata vana pilti', fn: () => { const g = G(); g.say(g.P, K.pick(['viis korrust tellist', 'kõik aknad terved. vanasti', 'kus see korsten on. seal']), 2.6); } });
        K.tegu({ id: 'rull', x: -5.4, z: -2, r: 1.4, label: 'Katsu kangarulle', fn: () => G().say(G().P, K.pick(['soe isegi vaadata', 'sinelile just paras', 'koi ka ei julge']), 2.4) });
        K.valgus(0, 3.6, 0, 0xfff0d4, 12, 18);
      } }
    }, tapp: []
  });
}
