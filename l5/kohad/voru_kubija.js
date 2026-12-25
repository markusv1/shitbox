// Kubija metsaspaa: the long three storey hotel of the late eighties in the pine wood by the lake, inside the lobby with a little restaurant, the pool room and the sauna. Frame: the front door, +z out towards the lake.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const SEIN = 0xe4dccb, PUIT = 0x8a6038, TUME = 0x3a3430, KL = 0x3d5a6c, VA = 0xf2efe6, VESI = 0x4aa0c0, PLAAT = 0xc8d4d0, LAVA = 0xc89a60;
  const abi = K => {
    const M = c => K.mat(c), kast = (c, x, y, z, w, h, d, solid = false) => K.box(x - w / 2, y, z - d / 2, x + w / 2, y + h, z + d / 2, M(c), solid);
    const pane = (geo, c, x, y, z, rx = 0, ry = 0, rz = 0) => { const m = K.mesh(geo, M(c), x, y, z); m.rotation.set(rx, ry, rz, 'YXZ'); return m; };
    const silt = (s, w, h, x, y, z, ry = 0, bg = '#f0e6cc', fg = '#3a2010') => { const m = K.silt(s, w, h, { bg, fg }); m.position.set(x, y, z); m.rotation.y = ry; return m; };
    return { M, kast, pane, silt };
  };
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8);
  const KUJU = [[17, -27.1], [17.2, -9.9], [10.6, -9.8], [10.6, -.1], [-10.4, 0], [-10.3, 1.6], [-17.2, 1.5], [-17.1, -1.1], [-18.7, -.9], [-18.7, -1.7], [-59, -1.6], [-58.7, 13.3], [-73.9, 13.4], [-74.2, -17.6], [-59.4, -17.5], [-59.5, -18.3], [-27.2, -18.6], [-27.3, -17], [-21.6, -17.2], [-21.6, -26.9]];
  const tuba = (K, x0, z0, x1, z1, h, m, lagi) => { const { M, kast } = abi(K); K.box(x0 - .15, 0, z0 - .15, x1 + .15, h, z0, M(m)); K.box(x0 - .15, 0, z1, x1 + .15, h, z1 + .15, M(m)); K.box(x0 - .15, 0, z0, x0, h, z1, M(m)); K.box(x1, 0, z0, x1 + .15, h, z1, M(m)); kast(lagi, (x0 + x1) / 2, h, (z0 + z1) / 2, x1 - x0 + .3, .1, z1 - z0 + .3); K.pind(x0, z0, x1, z1, 0); };

  Koht({
    id: 'voru_kubija', nimi: 'Kubija metsaspaa', x: 136720.5, z: 175912.5, a: -78 * PI / 180, r: 80, kaugus: 450, etak: [77222], takso: [136699.7, 175921.4, -1.36],
    valis(K) {
      const G = () => K.G, o = K.o, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, { M, kast, pane, silt } = abi(K);
      const tegu = (id, x, z, label, fn, r = 1.3) => K.tegu({ id, x, z, y: maa(x, z), r, label, fn });
      KUJU.forEach(([x0, z0], i) => {
        const [x1, z1] = KUJU[(i + 1) % KUJU.length], dx = x1 - x0, dz = z1 - z0, L = Math.hypot(dx, dz), a = Math.atan2(-dz, dx), nx = dz / L, nz = -dx / L;
        const q = (u, out, c, hw, hd, y0, y1, s = false) => K.kastR(x0 + dx * u / L + nx * out, z0 + dz * u / L + nz * out, a, hw, hd, y0, y1, M(c), s);
        q(L / 2, -.2, SEIN, L / 2, .2, -6, 10, true); q(L / 2, .1, TUME, L / 2 + .2, .25, 9.8, 10.5); q(L / 2, .03, 0x7a746a, L / 2, .03, -6, .5);
        const n = Math.floor(L / 3.4); for (let k = 0; k < n; k++) { const u = L / 2 + (k - (n - 1) / 2) * 3.4; q(u + 1.7, .04, PUIT, .35, .04, .5, 9.8); for (const y of [1, 4.2, 7.4]) { if (i == 3 && y < 2 && Math.abs(x0 + dx * u / L) < 2.6) continue; q(u, .03, VA, .95, .03, y, y + 1.7); q(u, .06, KL, .86, .02, y + .09, y + 1.61); q(u, .09, VA, .03, .02, y + .09, y + 1.61); } }
      });
      const s = new T.ShapeGeometry(new T.Shape(KUJU.map(([x, z]) => new T.Vector2(x, -z)))); s.rotateX(-H2); K.mesh(s, M(0x55504a), 0, 10.2, 0);
      kast(TUME, 0, 0, -.04, 2.6, 2.7, .1); for (const s of [-1, 1]) { kast(KL, s * .62, .2, .04, 1.1, 2.35, .03); kast(0xd8b050, s * .12, 1.1, .08, .06, .45, .04); }
      for (const x of [-3, 3]) { const y = maa(x, 2.8); K.mesh(K.cyl(.2, .22, 3.6, 8), M(PUIT), x, y + 1.6, 2.8); K.ring(x, 2.8, .24, y, y + 3); }
      kast(PUIT, 0, 3.1, 1.5, 7, .35, 3.2); silt('KUBIJA METSASPAA', 6.2, .7, 0, 3.75, 3.05, 0, '#2a4a34', '#f0ecd8');
      K.pind(-1.6, -.1, 1.6, 1, .04); K.uks(0, .1, 0, { to: 'fuajee', label: 'Astu spaasse', w: 1.8 });
      for (const [x, z, h] of [[-8, 9, 9], [8, 8, 11], [13, 4, 8], [-21, 9, 10], [-33, 6, 12], [-45, 8, 9], [-6, 17, 10], [19, -2, 9]]) { const y = maa(x, z); K.mesh(K.cyl(.14, .24, h * .65, 7), M(0x8a5432), x, y + h * .3, z); for (let k = 0; k < 3; k++) pane(new T.ConeGeometry(1.7 - k * .4, 2.2 - k * .3, 7), k % 2 ? 0x2f5a3a : 0x27492f, x, y + h * .6 + k * 1.15, z); K.ring(x, z, .28, y - .5, y + 3); }
      { const x = 5.5, z = 2.2, y = maa(x, z); kast(PUIT, x, y + .42, z, 2, .08, .5); kast(PUIT, x, y + .6, z - .27, 2, .45, .07); for (const s of [-.85, .85]) kast(TUME, x + s, y - .3, z, .1, .72, .42); K.takista(x - 1, y - .3, z - .3, x + 1, y + .45, z + .25); for (const s of [-.5, .5]) K.iste(x + s, z, 0, { h: .48, y }); }
      { const x = -5.4, z = 2.2, y = maa(x, z); for (const s of [-1.1, 1.1]) { kast(TUME, x + s, y - .3, z, .08, 1.9, .08); } kast(TUME, x, y + 1.55, z, 2.3, .05, .05); [0xf0f0ee, 0x4aa0c0, 0xd8485a].forEach((c, i) => kast(c, x - .65 + i * .65, y + .7, z, .5, .88, .06)); K.takista(x - 1.15, y - .3, z - .1, x + 1.15, y + 1.6, z + .1);
        tegu('ratik', x, z + 1, 'Näpi rätikut', () => { const g = G(); g.say(g.P, K.pick(['märg. kellegi saun jäi pooleli', 'see pole minu oma. veel', 'nuusutasin. kloor ja viht']), 2.4); if (!o.ratik) { o.ratik = 1; g.add(20, 'näppisid võõrast rätikut'); } }); }
      { const m = K.inimene({ x: 3.4, z: 3.8, y: maa(3.4, 3.8), a: -.4, nimi: 'hommikumantlis Arvo', pose: 'seisab', jutt: ['kolm päeva spaas. olen rosin', 'järv on sealpool. jalgsi alla mäge', 'männiõhk ravib. õlu ka', 'naine saatis puhkama. ta ise puhkab minust'], look: { top: 0xf0eee8, hair: 0xb0b0b0, age: 61 } });
        tegu('ohk', 0, 6, 'Hinga männiõhku', () => { const g = G(); g.say(g.P, 'kopsud ehmatasid ära', 2.4); g.hiljem?.(2.5, () => g.say(m, 'ära üle pinguta, linnamees', 2.4)); if (!o.ohk) { o.ohk = 1; g.add(30, 'hingasid Kubija männiõhku'); } }); }
    },
    sees: {
      fuajee: { h: 3.4, valgus: { taevas: 0xfff0d8, maa: 0x7a6a58 }, tee(K) {
        const G = () => K.G, o = K.o, { M, kast, pane, silt } = abi(K), tegu = (id, x, z, label, fn, r = 1.3) => K.tegu({ id, x, z, r, label, fn });
        tuba(K, -9.6, -12, 9.6, -.45, 3.4, 0xd8c8a8, 0xe0d8c4); for (let i = 0; i < 24; i++) kast(i % 2 ? 0x9a7450 : 0x8c6844, -9.2 + i * .8, -.1, -6.2, .8, .1, 11.6);
        for (const x of [-7, -4, 4, 7]) { kast(VA, x, .7, -.49, 2.2, 2.2, .04); kast(0xa8d0c0, x, .8, -.52, 2, 2, .03); }
        kast(TUME, 0, 0, -.48, 2.2, 2.5, .06); K.uks(0, -.47, PI, { to: null, w: 1.6 });
        kast(PUIT, -6, 0, -11.96, 1.8, 2.4, .06); silt('BASSEIN', 1.6, .42, -6, 2.75, -11.95, 0, '#2a5a6a', '#ffffff'); K.uks(-6, -11.94, 0, { to: 'spaa', label: 'Mine basseini', w: 1.4 });
        kast(PUIT, 3, 0, -9.8, 3.6, 1.1, .7, true); kast(VA, 3, 1.1, -9.8, 3.8, .08, .85); kast(TUME, 2.2, 1.18, -9.9, .5, .34, .05); silt('VASTUVÕTT', 2.6, .42, 3, 2.7, -11.96);
        for (let i = 0; i < 12; i++) kast(0xd8b050, 1.9 + i % 6 * .44, 1.5 + (i / 6 | 0) * .4, -11.95, .06, .18, .04);
        const m = K.inimene({ x: 3, z: -10.8, a: 0, nimi: 'administraator Kadri', pose: 'seisab', jutt: ['tere tulemast metsa', 'vaikne tund on terve päev', 'hommikusöök seitsmest, ärkad või mitte', 'käterätt maksab, kui koju viid', 'saun on soe. liiga soe küll'], look: { top: 0x2a4a34, hair: 0xd8b060, age: 33, female: 1 } });
        tegu('tuba', 3, -8.7, 'Küsi tuba', () => { const g = G(), n = o.tuba = (o.tuba || 0) + 1; g.say(m, ['järvevaatega on läinud. on prügikasti vaatega', 'kolmele mehele üks voodi. odavam', 'Opel magab parklas, tasuta'][(n - 1) % 3], 2.8); if (n == 1) g.add(30, 'küsisid spaast tuba'); });
        for (const [x, z] of [[-6.2, -3.6], [-6.2, -7.2]]) { K.asi('laud_ymar', x, z); K.asi('tool', x - .95, z, H2); K.asi('tool', x + .95, z, -H2); K.iste(x - .9, z, H2, { h: .46 }); K.iste(x + .9, z, -H2, { h: .46 }); kast(VA, x, .76, z, .3, .03, .3); }
        const k = K.inimene({ x: -8.4, z: -5.4, a: H2, nimi: 'kelner Siim', pose: 'seisab', jutt: ['täna on seenesupp. homme ka', 'metsast korjatud, poest ostetud', 'õlut saab. spaa on ka vedelik'], look: { top: 0x1c1c20, hair: 0x6a4a2a, age: 24 } });
        tegu('supp', -4.6, -3.6, 'Telli seenesupp (4 €)', () => { const g = G(); if (!g.maksa?.(4)) return g.say(k, 'lõhna võid tasuta', 2.2); g.fx?.('gulp'); g.say(g.P, K.pick(['seen vaatas mulle otsa', 'soe ja metsik', 'lusikas jäi püsti']), 2.4); if (!o.supp) { o.supp = 1; g.add(50, 'sõid metsaspaa seenesuppi'); } });
        kast(TUME, 8.6, 0, -5, .9, .5, 2.6, true); kast(VESI, 8.6, .5, -5, .8, .8, 2.5); for (let i = 0; i < 7; i++) pane(new T.SphereGeometry(.09, 6, 4).scale(1, .6, 1.8), i % 3 ? 0xf08a28 : 0xe8e040, 8.14, .68 + i % 3 * .2, -6 + i * .34);
        tegu('kala', 7.5, -5, 'Koputa akvaariumile', () => { const g = G(); heli(K, 'klirin'); g.say(g.P, K.pick(['kala pööras selja', 'see näeb välja nagu Arvo', 'mull. vastus saadud']), 2.4); if (!o.kala) { o.kala = 1; g.add(20, 'häirisid kala'); } });
        K.valgus(-5, 3.1, -5, 0xffe2b0, 7, 10); K.valgus(4, 3.1, -7, 0xffe2b0, 7, 10);
      } },
      spaa: { h: 3.6, valgus: { taevas: 0xe0f4ff, maa: 0x688080 }, tee(K) {
        const G = () => K.G, o = K.o, { M, kast, pane, silt } = abi(K), tegu = (id, x, z, label, fn, r = 1.3) => K.tegu({ id, x, z, r, label, fn });
        tuba(K, -34, -15.5, -20, -3, 3.6, PLAAT, 0xdce8e4); for (let i = 0; i < 14; i++) for (let j = 0; j < 12; j++) kast((i + j) % 2 ? 0xb8c4c0 : 0xa4b4b0, -33.5 + i, -.1, -15.5 + (j + .5) * 12.5 / 12, 1, .1, 12.5 / 12);
        for (let i = 0; i < 5; i++) { kast(VA, -32 + i * 2.6, .7, -3.04, 2, 2.3, .04); kast(0x8ab8a0, -32 + i * 2.6, .8, -3.07, 1.8, 2.1, .03); }
        kast(PUIT, -20.04, 0, -10, .06, 2.4, 1.8); silt('VÄLJA', 1.4, .4, -20.02, 2.75, -10, -H2); K.uks(-20.06, -10, -H2, { to: 'fuajee', label: 'Mine fuajeesse', w: 1.4 });
        kast(PUIT, -33.96, 0, -6, .06, 2.4, 1.8); silt('SAUN', 1.4, .42, -33.95, 2.75, -6, H2, '#6a3a1a', '#ffe0b0'); K.uks(-33.94, -6, H2, { to: 'saun', label: 'Mine sauna', w: 1.4 });
        for (const [x, z, w, d] of [[-28, -14.2, 9, .4], [-28, -8.8, 9, .4], [-32.3, -11.5, .4, 5], [-23.7, -11.5, .4, 5]]) kast(VA, x, 0, z, w, .45, d);
        kast(VESI, -28, 0, -11.5, 8.3, .3, 5.1); K.takista(-32.5, 0, -14.4, -23.5, 1, -8.6);
        for (let i = 0; i < 18; i++) pane(new T.SphereGeometry(.09, 6, 4), i % 2 ? 0xd8485a : VA, -31.8 + i * .45, .33, -11.5);
        for (const x of [-24.4, -23.9]) kast(0xc8ced2, x, .3, -8.8, .05, .9, .05);
        const part = new T.Group(); K.g.add(part); K.lahti(part); part.add(new T.Mesh(new T.SphereGeometry(.22, 8, 6), M(0xe8c030)), new T.Mesh(new T.SphereGeometry(.13, 8, 6), M(0xe8c030)), new T.Mesh(new T.ConeGeometry(.05, .14, 5), M(0xe07020))); part.children[1].position.set(.16, .24, 0); part.children[2].position.set(.33, .22, 0); part.children[2].rotation.z = -H2;
        K.tick((dt, t) => { part.position.set(-28 + Math.sin(t * .3) * 3, .42 + Math.sin(t * 1.7) * .03, -10.5 + Math.cos(t * .3) * .6); part.rotation.y = -t * .3; });
        tegu('pomm', -28, -7.8, 'Hüppa pommi', () => { const g = G(), n = o.pomm = (o.pomm || 0) + 1; heli(K, 'sammud'); const [X, Z] = K.linna(-28, -11); g.puff?.(g.V(X, g.P.p.y + .5, Z), 30, 0xcfe4ee, { sp: 4, up: 5 }); g.say(g.P, ['PLARTS', 'kõht ees. AI', 'vesi läks kohvikusse'][(n - 1) % 3], 2.4); if (n == 1) g.add(70, 'hüppasid spaas pommi'); });
        tegu('part', -31.5, -7.8, 'Püüa parti', () => { const g = G(); g.say(g.P, K.pick(['part on kiirem', 'kääks. ta naerab', 'sain peaaegu nokast']), 2.4); if (!o.part) { o.part = 1; g.add(30, 'jahtisid kummiparti'); } });
        pane(new T.CylinderGeometry(1.3, 1.4, .7, 18), PUIT, -21.7, .35, -13.6); pane(new T.CylinderGeometry(1.15, 1.15, .05, 18), 0x8ad0e0, -21.7, .71, -13.6); for (let i = 0; i < 9; i++) pane(new T.SphereGeometry(.06, 5, 3), VA, -21.7 + Math.sin(i * 2.4) * .8, .75, -13.6 + Math.cos(i * 2.4) * .8); K.ring(-21.7, -13.6, 1.45, 0, 1);
        tegu('mull', -21.7, -11.6, 'Uuri mullivanni', () => { const g = G(); g.say(g.P, K.pick(['mullid. osa neist pole masinast', 'kolmkümmend kaheksa kraadi ja võõras mees', 'jalg sees. ülejäänu mõtleb']), 2.6); if (!o.mull) { o.mull = 1; g.add(30, 'uurisid mullivanni'); } }, 1.6);
        for (const x of [-30.6, -28.6, -26.6]) { kast(VA, x, .3, -4.4, .7, .1, 1.6); kast(VA, x, .4, -3.75, .7, .5, .1); for (const z of [-5, -3.9]) kast(TUME, x, 0, z, .6, .3, .08); K.takista(x - .38, 0, -5.2, x + .38, .4, -3.7); K.iste(x, -4.5, PI, { h: .42 }); }
        K.inimene({ x: -24.6, z: -4.6, a: PI - .4, nimi: 'vetelpäästja Randel', pose: 'seisab', jutt: ['joosta ei tohi. kukkuda ka mitte', 'basseinis pissida ei tohi. ma tean, kui teed', 'ma ujun ainult suvel', 'part on siin vanem töötaja kui mina'], look: { top: 0xd83a2a, hair: 0x3a2a1a, age: 27 } });
        K.valgus(-30, 3.3, -9, 0xe8f8ff, 7, 10); K.valgus(-23, 3.3, -9, 0xe8f8ff, 7, 10);
      } },
      saun: { h: 2.8, valgus: { taevas: 0xffc890, maa: 0x4a2a1a }, tee(K) {
        const G = () => K.G, o = K.o, { M, kast, pane, silt } = abi(K), tegu = (id, x, z, label, fn, r = 1.3) => K.tegu({ id, x, z, r, label, fn });
        tuba(K, -66, -10, -60, -3, 2.8, 0xa8784a, 0x8a5c36); for (let i = 0; i < 10; i++) kast(i % 2 ? 0x8a6a48 : 0x7a5a3c, -65.7 + i * .6, -.1, -6.5, .6, .1, 7);
        for (let y = .35; y < 2.8; y += .35) { kast(0x8a5c36, -63, y, -9.98, 6, .02, .02); kast(0x8a5c36, -65.98, y, -6.5, .02, .02, 7); }
        kast(PUIT, -60.04, 0, -6, .06, 2.2, 1.4); K.uks(-60.06, -6, -H2, { to: 'spaa', label: 'Mine basseini juurde', w: 1.2 });
        kast(LAVA, -63, 0, -9.4, 6, .48, 1.2, true); kast(LAVA, -63, .48, -9.75, 6, .45, .5, true); for (const x of [-64.8, -63, -61.4]) K.iste(x, -9.05, 0, { h: .48 });
        kast(TUME, -65.3, 0, -4, 1, .9, 1, true); for (let i = 0; i < 12; i++) pane(new T.DodecahedronGeometry(.14), i % 3 ? 0x6a6866 : 0x55524e, -65.6 + i % 4 * .2, .98 + (i % 2) * .08, -4.3 + (i / 4 | 0) * .28);
        pane(new T.CylinderGeometry(.22, .18, .3, 10), 0x7a5430, -64.3, .15, -4.6); K.ring(-64.3, -4.6, .25, 0, .4);
        tegu('leil', -64.4, -5.2, 'Viska leili', () => { const g = G(), n = o.leil = (o.leil || 0) + 1; heli(K, 'sammud'); const [X, Z] = K.linna(-65.1, -4.1); g.puff?.(g.V(X, g.P.p.y + 1.1, Z), 16, 0xf4f4f4, { up: 2 }); if (g.S) g.S.drunk = Math.max(0, (g.S.drunk || 0) - 8); g.say(g.P, ['TSSSS', 'kõrvad lähevad rulli', 'veel üks. tugevad mehed siin', 'AITAB, ma olen keedetud'][(n - 1) % 4], 2.4); if (n == 4) g.add(70, 'viskasid neli kulpi leili'); });
        const v = K.inimene({ x: -61.4, z: -9.05, y: 0, a: 0, nimi: 'saunamees Uno', pose: 'istub', jutt: ['uks kinni', 'see pole kuum. kuum oli 1993', 'vihelda v ei', 'mina ei higista. mina sulan', 'pärast järve. jää sisse auk'], look: { top: 0xd8b090, hair: 0xb8b8b8, age: 72 } });
        tegu('viht', -61.6, -7.7, 'Anna vihta', () => { const g = G(); heli(K, 'sammud'); g.say(v, K.pick(['AH SEE ON HEA', 'alumisele seljale ka', 'sa lööd nagu linnainimene']), 2.4); if (!o.viht) { o.viht = 1; g.add(40, 'vihtlesid võõrast taati'); } });
        K.valgus(-63, 2.5, -6, 0xffb060, 6, 7);
      } }
    }, tapp: []
  });
}
