// Suure-Jaani Tervisekoda and the lake: the pale health house with tall pool windows on Pärnu tänav, inside the pool hall and the sauna, and a swimming jetty on the paisjärv. Frame: the front door, +z out to Pärnu tänav, -x towards the lake.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, SEIN = 0xe8e6e0, PUIT = 0xb8895a, VA = 0xf2f2ee, TU = 0x30363c, KL = 0x3a6478, SI = 0x3aa0c0;
  const P = [[10, 0], [-10, 0], [-10, -2.3], [-23, -2.3], [-23.8, -12.7], [-23.4, -23.8], [-20, -23.8], [-20, -36.1], [-23, -36.1], [-23.1, -53.8], [10.6, -53.5], [10.4, -45.1], [8.6, -45.1], [8.4, -36], [10.3, -36.1], [10, -16.3]];
  const abi = K => {
    const M = c => K.mat(c), o = K.o, G = () => K.G;
    const kast = (c, x, y, z, w, h, d, s = false) => K.box(x - w / 2, y, z - d / 2, x + w / 2, y + h, z + d / 2, M(c), s);
    const punkt = (k, p, t) => { if (!o[k]) { o[k] = 1; G().add(p, t); } };
    const tegu = (id, x, z, label, fn, y = 0, r = 1.3) => K.tegu({ id, x, z, y, r, label, fn });
    const jutud = (k, l, p, t) => () => { const n = o[k] = (o[k] || 0) + 1; G().say(G().P, l[(n - 1) % l.length], 2.5); if (n == l.length) punkt(k + 'p', p, t); };
    const silt = (s, w, h, x, y, z, ry = 0, bg = '#1f6a7a', fg = '#ffffff') => { const m = K.silt(s, w, h, { bg, fg }); m.position.set(x, y, z); m.rotation.y = ry; return m; };
    const ruum = (x0, z0, x1, z1, h, p, s) => { const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, w = x1 - x0, d = z1 - z0;
      kast(VA, cx, h, cz, w, .12, d); if (p != null) { K.pind(x0, z0, x1, z1, 0); kast(p, cx, -.2, cz, w, .2, d); }
      kast(s, cx, 0, z0 - .1, w + .4, h, .2, true); kast(s, cx, 0, z1 + .1, w + .4, h, .2, true); kast(s, x0 - .1, 0, cz, .2, h, d, true); kast(s, x1 + .1, 0, cz, .2, h, d, true); };
    return { M, o, G, kast, punkt, tegu, jutud, silt, ruum };
  };
  Koht({
    id: 'suure_jaani_tervisekoda', nimi: 'Suure-Jaani Tervisekoda ja järv', x: 43343.55, z: 98663.15, a: 2.313, r: 110, kaugus: 400, etak: [222071], takso: [43357, 98670, 1.99],
    valis(K) {
      const { M, G, kast, punkt, tegu, jutud, silt } = abi(K), W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      P.forEach(([x0, z0], i) => { const [x1, z1] = P[(i + 1) % P.length], dx = x1 - x0, dz = z1 - z0, L = Math.hypot(dx, dz), a = Math.atan2(-dz, dx), nx = dz / L, nz = -dx / L;
        const q = (c, u, out, hw, hd, a0, a1, s = false) => K.kastR(x0 + dx * u / L + nx * out, z0 + dz * u / L + nz * out, a, hw, hd, a0, a1, M(c), s);
        q(SEIN, L / 2, -.18, L / 2, .18, -3, 7.2, true); q(0x8a887e, L / 2, .02, L / 2, .03, -3, .35); q(TU, L / 2, 0, L / 2 + .08, .1, 7.2, 7.45);
        const suur = nx < -.7; if (i && L > 4) { const n = Math.floor((L - 1) / 3.6); for (let k = 0; k < n; k++) { const u = L / 2 + (k - (n - 1) / 2) * 3.6; if (suur) { q(PUIT, u, .02, 1.6, .03, .5, 6.4); q(KL, u, .05, 1.2, .03, .8, 6); } else for (const y of [1, 4.4]) q(KL, u, .03, 1.1, .03, y, y + 1.8); } } });
      { const s = new T.ShapeGeometry(new T.Shape(P.map(([x, z]) => new T.Vector2(x, -z)))); s.rotateX(-H2); K.mesh(s, M(0x55585a), 0, 7.22, 0); }
      for (const x of [-7.6, -4.4, 4.4, 7.6]) { kast(PUIT, x, .4, .03, 2.9, 6.4, .05); kast(KL, x, .9, .07, 2, 2.2, .03); kast(KL, x, 4, .07, 2, 2.2, .03); }
      kast(KL, 0, 0, .03, 2.4, 2.7, .04); for (const x of [-1.2, 0, 1.2]) kast(TU, x, 0, .07, .08, 2.7, .04); kast(TU, 0, 2.95, .9, 4.2, .16, 2); for (const x of [-1.95, 1.95]) kast(TU, x, -1, 1.75, .12, 4, .12, true);
      K.uks(0, .08, 0, { to: 'ujula', label: 'Mine basseini', w: 2 });
      kast(0x9a968c, 0, Math.min(0, maa(0, 1)) - .3, .9, 3.6, .3 - Math.min(0, maa(0, 1)), 1.8); K.pind(-1.8, .1, 1.8, 1.8, 0);
      silt('SUURE-JAANI TERVISEKODA', 7, .7, 0, 5.6, .12); silt('vesi · saun · arst', 3, .45, 0, 3.4, .12, 0, '#f2f2ee', '#1f4a5a');
      { const x = 5, z = 2.4, y = maa(x, z); K.asi('pink', x, z, 0, { y, w: 1.8 }); K.iste(x, z, 0, { h: .45, y });
        K.inimene({ x: -4, z: 2.2, y: maa(-4, 2.2), a: .4, nimi: 'ujuja Aivar', pose: 'seisab', jutt: ['pea on märg, uhke tunne', 'järv on tasuta. proovisin. üks kord', 'saunas räägiti sinust', 'liutoru on kiirem kui mu auto'], look: { top: 0x2a6a8a, hair: 0x6a5a4a, age: 54 } }); }
      const vee = (() => { const w = W?.vesi?.(...K.linna(-100, 5)); return w == null ? maa(-100, 5) + 1.5 : w - K.g.position.y; })(), D = vee + .4, ya = maa(-84, 5) + .05;
      for (let i = 0; i < 16; i++) { const x = -84.25 - i * .5, y = ya + (D - ya) * Math.min(1, (i + 1) / 16); kast(i % 2 ? 0xb0906a : 0x98784e, x, y - .1, 5, .47, .1, 2); }
      K.pind(-92, 4, -84, 6, x => ya + (D - ya) * Math.max(0, Math.min(1, (-84 - x) / 8)));
      for (let i = 0; i < 24; i++) kast(i % 2 ? 0xb0906a : 0x98784e, -92.25 - i * .5, D - .1, 5, .47, .1, i > 17 ? 4 : 2); K.pind(-101, 4, -92, 6, D); K.pind(-104, 3, -101, 7, D);
      for (let x = -86; x >= -104; x -= 3) for (const z of [4.05, 5.95]) K.mesh(K.cyl(.1, .1, 2.4, 6), M(0x54402c), x, D - 1.35, z);
      for (const z of [3.95, 6.05]) { kast(VA, -92.5, D + .9, z, 17, .07, .07); for (let x = -84; x >= -101; x -= 2.1) kast(VA, x, ya + (D - ya) * Math.min(1, (-84 - x) / 8), z, .08, .95, .08); K.takista(-101, Math.min(ya, D) - 1, z - .05, -84, D + 1, z + .05); }
      K.takista(-104.2, D - 2, 2.8, -101, D + 1, 3); K.takista(-104.2, D - 2, 7, -101, D + 1, 7.2); K.takista(-104.2, D - 2, 2.8, -104, D + 1, 7.2);
      for (const z of [3.05, 6.95]) kast(VA, -102.5, D + .9, z, 3, .07, .07); kast(VA, -104, D + .9, 5, .07, .07, 4); for (const x of [-101, -104]) for (const z of [3, 7]) kast(VA, x, D, z, .09, .95, .09);
      kast(0xd83a2a, -102.6, D + .5, 6.85, .7, .7, .12);
      tegu('varvas', -103, 5, 'Kasta varvas järve', jutud('varvas', ['soe nagu kapis õlu', 'varvas lahkus kehast', 'ahven vaatas mind'], 30, 'katsusid Suure-Jaani järve'), D);
      tegu('kala', -100, 5, 'Püüa kala', jutud('kala', ['ootan', 'ikka ootan', 'sain kummiku', 'PÄRIS SÄRG. lasin lahti'], 60, 'püüdsid järvest särje'), D);
      { const y = maa(-80, 8); silt('PAISJÄRV\nsaunast otse sisse\njooksmine keelatud', 2, 1.1, -80, y + 1.4, 8, H2, '#f0e6cc', '#3a2010'); kast(0x54402c, -80.05, y - .3, 8, .08, 1.2, .08); }
      { const x = -81, z = 2, y = maa(x, z); K.asi('pink', x, z, -H2, { y, w: 1.8 }); K.iste(x, z, -H2, { h: .45, y }); }
    },
    sees: {
      ujula: { tee(K) {
        const { M, o, G, kast, punkt, tegu, jutud, silt, ruum } = abi(K);
        ruum(-14, -24, 7, -.4, 5.5, null, 0xdfe8ea); const F = 0xc8d4d4;
        for (const [x0, z0, x1, z1] of [[-14, -6, 7, -.4], [-14, -24, 7, -21], [-14, -21, -11, -6], [2, -21, 7, -6]]) { kast(F, (x0 + x1) / 2, -.2, (z0 + z1) / 2, x1 - x0, .2, z1 - z0); K.pind(x0, z0, x1, z1, 0); }
        kast(0x2a7a9a, -4.5, -1.3, -13.5, 13, .1, 15); for (const [x, z, w, d] of [[-11, -13.5, .1, 15], [2, -13.5, .1, 15], [-4.5, -6, 13, .1], [-4.5, -21, 13, .1]]) { kast(0x8ac8d8, x, -1.3, z, w, 1.3, d); kast(0x3a8aa8, x, 0, z, w + .25, .06, d + .25); }
        K.takista(-11.1, -1, -21.1, 2.1, .6, -5.9);
        const vesi = K.mesh(new T.BoxGeometry(12.9, .04, 14.9), K.mat(SI, { transparent: true, opacity: .7 }), -4.5, -.2, -13.5); K.lahti(vesi); K.tick((dt, t) => { vesi.position.y = -.2 + Math.sin(t * 1.3) * .02; });
        for (const x of [-7.75, -4.5, -1.25]) for (let z = -20.6; z < -6.2; z += .7) kast(Math.round(z / .7) % 2 ? 0xd84a3a : VA, x, -.18, z, .1, .08, .4);
        for (const x of [-11, -6, -1, 4]) kast(KL, x, .9, -23.96, 3.4, 3.8, .05);
        K.uks(0, -.42, PI, { to: null, label: 'Mine välja', w: 1.6 }); kast(TU, 0, 0, -.42, 1.7, 2.5, .04);
        K.uks(6.98, -19, -H2, { to: 'saun', label: 'Mine sauna' }); kast(PUIT, 6.98, 0, -19, .04, 2.3, 1.1); silt('SAUN', 1, .35, 6.9, 2.7, -19, -H2, '#8a4a20');
        { const c = 0xf0a020; for (let i = 0; i < 9; i++) { const m = K.mesh(new T.BoxGeometry(1.5, .12, .9), M(c), -12.4 + Math.sin(i * .55) * .5 + i * .25, 3.4 - i * .37, -21.8 + i * .55); m.rotation.set(.45, .2, 0); } kast(TU, -12.6, 0, -22.4, .2, 3.4, .2, true);
          const poiss = new T.Mesh(new T.SphereGeometry(.3, 8, 6), M(0xe0b090)); K.g.add(poiss); K.lahti(poiss); poiss.visible = false; let t0 = -1;
          K.tick(dt => { if (t0 < 0) return; t0 += dt; const i = Math.min(9, t0 * 5); poiss.visible = t0 < 2.6; poiss.position.set(-12.4 + Math.sin(i * .55) * .5 + i * .25, t0 < 1.8 ? 3.75 - i * .37 : -.1, -21.8 + i * .55); if (t0 > 2.6) t0 = -1; });
          tegu('liutoru', -12.4, -20.6, 'Lase liutorust', () => { if (t0 >= 0) return; t0 = 0; G().say(G().P, K.pick(['UIIII', 'püksid jäid üles', 'SPLÄSH']), 2.4); punkt('liug', 60, 'lasid liutorust alla'); }, 0, 1.6); }
        tegu('hupe', -4.5, -5.3, 'Hüppa pommi', jutud('pomm', ['PLARTS', 'vetelpäästja sai märjaks', 'kõhuli. valus. uhke'], 50, 'tegid basseinis pommi'), 0, 1.6);
        { const x = 4.6, z = -10; kast(0xe8e8e4, x, 0, z, 2.4, .5, 2.4, true); kast(SI, x, .5, z, 2, .03, 2); const m = []; for (let i = 0; i < 12; i++) { const b = K.mesh(new T.SphereGeometry(.07, 5, 4), M(VA), x + Math.sin(i * 2.4) * .7, .55, z + Math.cos(i * 1.7) * .7); K.lahti(b); m.push(b); } K.tick((dt, t) => m.forEach((b, i) => { b.position.y = .52 + Math.abs(Math.sin(t * 2 + i)) * .08; }));
          tegu('mull', x, z + 2, 'Mulista mullivannis', jutud('mull', ['mullid. minu omad v mitte', 'selg tänab', 'kortsus nagu rosin'], 30, 'mulistasid mullivannis')); }
        for (const z of [-4, -14.5]) { K.asi('pink', 6.4, z, -H2, { w: 1.6 }); K.iste(6.4, z, -H2, { h: .45 }); }
        K.inimene({ x: -12.6, z: -10, a: H2, nimi: 'vetelpäästja Kadri', pose: 'seisab', jutt: ['ära jookse', 'enne duši alla', 'pommi ei tohi. ma ei näinud', 'bassein on kakskümmend viis meetrit, sina viis'], look: { top: 0xd83a2a, hair: 0xd8b060, age: 27, female: 1 } });
        K.valgus(-4.5, 4.6, -8, 0xe8f8ff, 10, 16); K.valgus(-4.5, 4.6, -19, 0xe8f8ff, 10, 16);
      } },
      saun: { tee(K) {
        const { M, o, G, kast, punkt, tegu, jutud, silt, ruum } = abi(K);
        ruum(-1, -35.5, 5, -30, 2.7, 0x8a6a48, 0xa87848);
        K.uks(4.98, -32, -H2, { to: 'ujula', label: 'Tagasi basseini' }); kast(PUIT, 4.98, 0, -32, .04, 2.3, 1.1);
        kast(0xc89860, -.45, 0, -32.9, 1, .45, 4.2, true); kast(0xd8a870, -.8, .45, -32.9, .3, .45, 4.2); for (const z of [-34.3, -33, -31.7]) K.iste(-.35, z, H2, { h: .48 });
        { const x = 4.3, z = -34.8; kast(TU, x, 0, z, 1, .9, 1, true); for (let i = 0; i < 12; i++) K.mesh(new T.DodecahedronGeometry(.13), M(0x6a6660), x - .3 + (i % 4) * .2, 1 + (i % 3) * .05, z - .25 + Math.floor(i / 4) * .25);
          const aur = new T.Group(); for (let i = 0; i < 9; i++) K.mesh(new T.SphereGeometry(.2, 6, 5), K.mat(0xffffff, { transparent: true, opacity: .35 }), Math.sin(i * 2) * .4, i * .15, Math.cos(i * 3) * .4, aur); K.g.add(aur); K.lahti(aur); aur.visible = false; let t0 = 0;
          K.tick(dt => { if (t0 <= 0) return; t0 -= dt; aur.visible = t0 > 0; aur.position.set(x, 1.1 + (3 - t0) * .35, z); });
          tegu('leil', x - 1, z + .9, 'Viska leili', () => { t0 = 3; const n = o.leil = (o.leil || 0) + 1; G().say(G().P, ['TSSS', 'kõrvad põlevad', 'VEEL ÜKS. ei', 'näen vanaisa'][(n - 1) % 4], 2.4); if (n == 4) punkt('leilid', 70, 'viskasid neli leili'); }); }
        tegu('viht', 1, -31.6, 'Vihtle ennast', jutud('viht', ['laks ja laks', 'kaseleht igal pool', 'selg nagu keedetud vähk'], 30, 'vihtlesid Tervisekoja saunas'));
        kast(PUIT, 1.6, 0, -34.9, .5, .5, .5, true); K.mesh(K.cyl(.18, .15, .3, 8), M(0x6a4a2a), 1.6, .65, -34.9);
        silt('90 kraadi\nrätik alla', 1, .6, -.96, 1.7, -33, H2, '#8a4a20');
        K.inimene({ x: -.35, z: -33.6, y: -.02, a: H2, nimi: 'leilimees Jüri', pose: 'istub', jutt: ['uks kinni', 'see pole veel soe', 'istun siin teisipäevast'], look: { top: 0xd8a888, hair: 0x8a8a8a, age: 63 } });
        K.valgus(2, 2.3, -32.5, 0xffb870, 6, 8);
      } }
    }, tapp: []
  });
}
