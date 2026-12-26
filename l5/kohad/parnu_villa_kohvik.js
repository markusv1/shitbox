// The colourful wooden café by the old Nikolai street, "Supelsaiad" here: yellow boards, turquoise frames, red roof, cakes inside. Frame: the middle of the house, +z out of the door.
{
  const T = THREE, PI = Math.PI, X0 = -6.2, X1 = 6.9, Z0 = -8.2, Z1 = 7.5, KO = 0xf2c04a, AK = 0x2a9a98, VA = 0xf6f0e0, KA = 0xb0433a, RO = 0xe88aa0;
  Koht({
    id: 'parnu_villa_kohvik', nimi: 'Supelsaiad kohvik', x: -12674, z: 116784, a: -.541, r: 20, kaugus: 250, etak: [86811], takso: [-12679.2, 116792, -2.15],
    valis(K) {
      const M = c => K.mat(c), o = K.o, G = () => K.G, kast = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, M(c), s);
      kast(X0, -.6, Z0, X1, 4.4, Z1, KO, true);
      for (let y = .5; y < 4.3; y += .42) kast(X0 - .02, y, Z0 - .02, X1 + .02, y + .03, Z1 + .02, 0xd8a434);
      for (const x of [X0, X1]) for (const z of [Z0, Z1]) kast(x - .16, -.3, z - .16, x + .16, 4.45, z + .16, VA);
      kast(X0 - .08, -.3, Z0 - .08, X1 + .08, .35, Z1 + .08, 0x8a8478);
      // the roof with its gables to the sides
      const mz = (Z0 + Z1) / 2, hz = (Z1 - Z0) / 2 + .5, L = Math.hypot(hz, 3.6);
      for (const s of [-1, 1]) { const m = K.mesh(new T.BoxGeometry(X1 - X0 + .8, .18, L), M(KA), (X0 + X1) / 2, 6.15, mz + s * hz / 2); m.rotation.x = s * Math.atan2(3.6, hz); }
      for (const x of [X0, X1]) { const g = new T.BufferGeometry(), a = [x, 4.4, Z0], b = [x, 4.4, Z1], c = [x, 7.7, mz]; g.setAttribute('position', new T.Float32BufferAttribute(x > 0 ? [...b, ...a, ...c] : [...a, ...b, ...c], 3)); g.setAttribute('uv', new T.Float32BufferAttribute([0, 0, 1, 0, .5, 1], 2)); g.computeVertexNormals(); K.mesh(g, M(RO)); }
      // windows: frame, glass, cross
      const aken = (x, y, z, a, w = 1.1, h = 1.5) => { const s = Math.sin(a), c = Math.cos(a), osa = (d, yy, ww, hh, col, u = 0) => K.kastR(x + s * d + c * u, z + c * d - s * u, a, ww / 2, .03, yy, yy + hh, M(col), false); osa(.03, y - .14, w + .3, h + .28, AK); osa(.06, y, w, h, 0x6a8a9a); osa(.09, y, .07, h, VA); osa(.09, y + h * .66, w, .07, VA); };
      for (const x of [.2, 2.4, 4.8]) aken(x, 1.2, Z1, 0); aken(-4.8, 1.2, Z1, 0);
      for (const z of [-5.5, -2, 1.5, 4.8]) { aken(X1, 1.2, z, PI / 2); aken(X0, 1.2, z, -PI / 2); }
      for (const x of [-4, 0, 4]) aken(x, 1.2, Z0, PI); aken(X0, 5, mz, -PI / 2, .9, 1.1); aken(X1, 5, mz, PI / 2, .9, 1.1);
      kast(-3.15, 0, Z1, -1.65, 2.5, Z1 + .05, AK); kast(-3.02, 0, Z1 + .05, -1.78, 2.35, Z1 + .08, KA);
      for (let i = 0; i < 12; i++) kast(X0 + .1 + i * 1.08, 2.95, Z1, X0 + .64 + i * 1.08, 3.2, Z1 + .5, i % 2 ? RO : VA);
      const s = K.silt('SUPELSAIAD', 4.4, .7, { bg: '#f6f0e0', fg: '#b0433a' }); s.position.set(.8, 3.7, Z1 + .08);
      // tables in the side yard
      for (const z of [-2.5, 2]) { K.mesh(new T.CylinderGeometry(.55, .55, .06, 10), M(VA), 9.2, .75, z); kast(9.15, 0, z - .05, 9.25, .75, z + .05, 0x2c2c30); K.ring(9.2, z, .55, 0, .9); for (const dz of [-1, 1]) { kast(8.95, .38, z + dz - .25, 9.45, .46, z + dz + .25, AK); kast(9.15, 0, z + dz - .05, 9.25, .38, z + dz + .05, 0x2c2c30); K.iste(9.2, z + dz, dz > 0 ? PI : 0, { h: .46 }); } K.mesh(new T.ConeGeometry(1.2, .5, 8), M(z < 0 ? RO : KO), 9.2, 2.5, z); kast(9.17, .75, z - .03, 9.23, 2.3, z + .03, VA); }
      K.uks(-2.4, Z1 + .3, 0, { to: 'kohvik', label: 'Astu kohvikusse', w: 1.4 });
      K.tegu({ id: 'vaata', x: 9.2, z: .0, label: 'Nuusuta õhku', fn: () => { const g = G(); g.say(g.P, K.pick(['kaneel. ja natuke meri', 'kook. ma olen kodus', 'nina ütleb: mine sisse']), 2.4); if (!o.nuusk) { o.nuusk = 1; g.add(30, 'leidsid koogilõhna'); } } });
    },
    sees: {
      kohvik: { h: 3.4, valgus: { taevas: 0xfff0dc, maa: 0x8a6a50 }, tee(K) {
        const G = () => K.G, o = K.o, M = c => K.mat(c), kast = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, M(c), s), heli = n => G().varu?.helid?.mangi(n, G().P?.p?.x, G().P?.p?.z, .8);
        kast(X0, -.2, Z0, X1, 0, Z1, 0xa87848); K.pind(X0 + .2, Z0 + .2, X1 - .2, Z1 - .2, 0); kast(X0, 3.4, Z0, X1, 3.6, Z1, VA);
        for (const [x0, z0, x1, z1, c] of [[X0, Z0, X0 + .2, Z1, 0x8ac8c0], [X1 - .2, Z0, X1, Z1, 0x8ac8c0], [X0, Z0, X1, Z0 + .2, RO], [X0, Z1 - .2, X1, Z1, KO]]) kast(x0, 0, z0, x1, 3.4, z1, c, true);
        K.valgus(0, 2.9, -3, 0xffe0b0, 8, 12); K.valgus(0, 2.9, 4, 0xffe8c8, 7, 11);
        K.uks(-2.4, Z1 - .3, PI, { to: null, label: 'Mine välja', w: 1.4 }); kast(-3.05, 0, Z1 - .23, -1.75, 2.35, Z1 - .2, KA);
        // counter and cake case
        kast(-3, 0, -5.8, 3.6, 1.0, -5, AK, true); kast(-3, 1.0, -5.85, 3.6, 1.07, -4.95, VA);
        for (let i = 0; i < 6; i++) { const x = -2.4 + i * 1.05, c = [0xc8283c, 0x6a3a20, 0xf2c04a, RO, 0x8ab04a, VA][i]; K.mesh(new T.CylinderGeometry(.3, .3, .04, 10), M(0xc0c0c4), x, 1.1, -5.4); K.mesh(new T.CylinderGeometry(.24, .24, .18, 10), M(0xd8a860), x, 1.21, -5.4); K.mesh(new T.CylinderGeometry(.25, .25, .06, 10), M(c), x, 1.33, -5.4); }
        const sm = K.silt('KOOK 3 €   KOHV 2 €', 3.6, .45, { bg: '#2a3a34', fg: '#f6f0e0' }); sm.position.set(.3, 2.4, Z0 + .22);
        const laud = (x, z) => { K.mesh(new T.CylinderGeometry(.55, .55, .06, 10), M(VA), x, .75, z); kast(x - .05, 0, z - .05, x + .05, .75, z + .05, 0x54361f); K.ring(x, z, .55, 0, .9); K.mesh(new T.CylinderGeometry(.07, .09, .16, 8), M(AK), x, .86, z); K.mesh(new T.SphereGeometry(.09, 6, 4), M(RO), x, 1.04, z); for (const d of [-1, 1]) { kast(x + d - .25, .38, z - .25, x + d + .25, .46, z + .25, KA); kast(x + d - .2, 0, z - .2, x + d + .2, .38, z + .2, 0x54361f); kast(x + d * 1.2 - .04, .46, z - .25, x + d * 1.2 + .04, 1.05, z + .25, KA); K.iste(x + d, z, -d * PI / 2, { h: .46 }); } };
        laud(-3.2, -1.6); laud(3.8, -1.6); laud(3.8, 3.4);
        const müüja = K.inimene({ x: .3, z: -6.8, a: 0, nimi: 'kohvikupidaja Kerli', pose: 'tootab', jutt: ['täna on rabarber, homme ka', 'vahukoor on omast käest', 'supelsaksad käisid siin juba enne sind', 'kook läheb soojaga kiiresti'], look: { top: 0xe88aa0, hair: 0x8a5a2a, age: 36, female: 1 } });
        const härra = K.inimene({ x: -4.2, z: -1.6, a: PI / 2, nimi: 'härra Voldemar', pose: 'istub', jutt: ['kolmas tükk. arstile ära ütle', 'ennevanasti oli kook suurem', 'ma ootan siin naist aastast 1998'], look: { top: 0xd8c8a0, hair: 0xe8e8e8, glasses: 1, age: 79 } });
        if (G()?.item) G().item.parnu_saiakook ||= { n: 'koogitükk', sook: 1, joob: 0, make: () => { const g = new T.Group(); G().mesh(new T.CylinderGeometry(.11, .11, .09, 3), G().mat(0xd8a860), 0, .05, 0, g); G().mesh(new T.CylinderGeometry(.11, .11, .04, 3), G().mat(0xc8283c), 0, .115, 0, g); return g; } };
        const tegu = (id, x, z, label, fn, x2 = {}) => K.tegu({ id, x, z, r: 1.5, label, fn, ...x2 });
        tegu('kook', -.6, -4.4, 'Osta kooki (3 €)', () => { const g = G(); if (!g.maksa?.(3)) return g.say(müüja, 'lõhn on tasuta', 2); heli('klirin'); g.drink('parnu_saiakook'); g.say(müüja, K.pick(['head isu', 'see on toorjuustuga', 'ära puru pilluta']), 2.4); if (!o.kook) { o.kook = 1; g.add(60, 'sõid Pärnus kooki'); } });
        tegu('kohv', 2.2, -4.4, 'Võta kohv (2 €)', () => { const g = G(); if (!g.maksa?.(2)) return g.say(müüja, 'vesi on kraanist', 2); g.fx?.('gulp'); g.say(g.P, 'silmad läksid lahti', 2.2); });
        tegu('naps', -2.4, -1.6, 'Näppa härra kooki', () => { const g = G(), n = o.naps = (o.naps || 0) + 1; g.say(härra, ['HEI. see on minu kook', 'jälle sina', 'võta. ma olen täis'][Math.min(2, n - 1)], 2.4); if (n == 3) g.add(50, 'härra andis koogi ära'); }, { sc: 1, on: () => { const [X, Z] = K.linna(-3.2, -1.6), p = G().P; return !!p.sc?.iste && Math.hypot(p.p.x - X, p.p.z - Z) < 2; } });
        tegu('loe', -3, -4.4, 'Loe kooke', () => { const g = G(); g.say(g.P, K.pick(['kuus kooki, üks kõht', 'viis. üks läks just suhu', 'kuus. valida ei oska']), 2.4); });
      } }
    }, tapp: []
  });
}
