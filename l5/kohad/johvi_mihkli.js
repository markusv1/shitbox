// Jõhvi Mihkli kirik: the whitewashed fortress church, very thick walls, tall west tower with loopholes and a neo-gothic spire; inside a hall with deep window niches and inner buttresses, under the altar a small museum. Frame: +z out of the west front, +x south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const VA = 0xe9e5d8, SOK = 0x9b9284, KAT = 0x7a4134, TK = 0x6e3b32, KL = 0x2a3038, KU = 0xc9a03a, PU = 0x5a2f20, VAH = 0xdcd6c6;
  const M = (K, c) => K.mat(c, { side: T.DoubleSide });
  const tahk = (K, c, p, m) => { const q = [], u = []; for (let i = 1; i + 1 < p.length; i++) { q.push(...p[0], ...p[i], ...p[i + 1]); u.push(0, 0, 1, 0, 1, 1); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); g.computeVertexNormals(); return K.mesh(g, m || M(K, c)); };
  const teravik = (K, c, x, y, z, a, w, h, d = .05) => { const cs = Math.cos(a), s = Math.sin(a), p = (i, j) => [x + i * cs + d * s, y + j, z - i * s + d * cs]; tahk(K, c, [p(-w / 2, 0), p(w / 2, 0), p(w / 2, h - w), p(w * .3, h - w * .4), p(0, h), p(-w * .3, h - w * .4), p(-w / 2, h - w)], K.mat(c)); };
  const aken = (K, x, y, z, a, w, h) => { teravik(K, 0xcfc8b4, x, y - .2, z, a, w + .5, h + .5, .03); teravik(K, KL, x, y, z, a, w, h, .08); };
  const viil = (K, x0, x1, z0, z1, y0, y1) => { const x = (x0 + x1) / 2; tahk(K, KAT, [[x0 - .4, y0, z0], [x0 - .4, y0, z1], [x, y1, z1], [x, y1, z0]]); tahk(K, KAT, [[x1 + .4, y0, z0], [x1 + .4, y0, z1], [x, y1, z1], [x, y1, z0]]); for (const z of [z0, z1]) tahk(K, VA, [[x0, y0, z], [x1, y0, z], [x, y1 - .2, z]]); };
  const rist = (K, x, y, z, h, c = KU) => { K.box(x - .08, y, z - .08, x + .08, y + h, z + .08, K.mat(c), false); K.box(x - h * .3, y + h * .6, z - .07, x + h * .3, y + h * .74, z + .07, K.mat(c), false); };
  const torn = (K, lahe) => {
    const x = .5, z = -1.2, r = 3.7;
    K.box(-3.1, 0, -5, 4.1, 23.4, 2.6, K.mat(VA), false);
    for (const [a, X, Z] of [[0, x, 2.6], [H2, 4.1, z], [-H2, -3.1, z], [PI, x, -5]]) {
      const c = Math.cos(a), s = Math.sin(a), p = (i, y, d = 0) => [X + i * c + d * s, y, Z - i * s + d * c];
      tahk(K, VA, [p(-3.6, 23.4), p(3.6, 23.4), p(0, 27.2)]); tahk(K, TK, [p(-3.9, 23.3, .15), p(0, 27.5, .15), p(0, 27.5, -3.4), p(-3.9, 23.3, -3.4)]); tahk(K, TK, [p(3.9, 23.3, .15), p(0, 27.5, .15), p(0, 27.5, -3.4), p(3.9, 23.3, -3.4)]);
      if (!lahe) continue;
      for (const i of [-.8, .8]) teravik(K, KL, ...p(i, 18.6), a, .9, 3, .06);
      teravik(K, KL, ...p(0, 23.9), a, .8, 1.8, .06);
      for (const [y, i] of [[5.8, 0], [9.2, -1.3], [12.4, 1.2], [15.4, 0]]) if (!(a == PI && y < 15)) teravik(K, KL, ...p(i, y), a, .3, 1.3, .06);
    }
    const yles = K.mesh(new T.ConeGeometry(2.9, 17.5, 8), K.mat(TK), x, 34.6, z); yles.rotation.y = PI / 8;
    if (!lahe) return;
    K.box(-3.3, 16.8, -5.2, 4.3, 17.1, 2.8, K.mat(VAH), false); K.box(-3.35, 23.1, -5.25, 4.35, 23.45, 2.85, K.mat(VAH), false); K.box(-3.25, 0, -5.15, -.7, 1.1, 2.75, K.mat(SOK), false); K.box(1.7, 0, -5.15, 4.25, 1.1, 2.75, K.mat(SOK), false);
    K.mesh(new T.SphereGeometry(.45, 8, 6), K.mat(KU), x, 43.7, z); rist(K, x, 44.1, z, 3);
  };
  const valine = K => {
    K.box(-9.3, -1.5, -42, 9.1, 11, -5, K.mat(VA), false); K.box(-9.3, -1.5, -5, -3.1, 11, -2.7, K.mat(VA), false); K.box(4.1, -1.5, -5, 9.1, 11, -1.5, K.mat(VA), false);
    viil(K, -9.3, 9.1, -42, -2.7, 11, 20.5); tahk(K, VA, [[4.1, 11, -1.5], [9.1, 11, -1.5], [9.1, 11.2, -2.7], [4.1, 11.2, -2.7]]);
    torn(K, 1);
    for (const [x, a] of [[-9.3, -H2], [9.1, H2]]) for (const z of [-7.5, -14.5, -21.5, -37]) aken(K, x, 3.4, z, a, 1.3, 5.6);
    aken(K, 9.1, 3.4, -29, H2, 1.3, 5.6);
    for (const x of [-4.4, 4.2]) aken(K, x, 3, -42, PI, 1.4, 6.4); aken(K, -.1, 3.8, -42, PI, 2, 6.6);
    for (const [x, z] of [[-6.2, -2.7], [6.6, -1.5]]) { aken(K, x, 4, z, 0, 1, 4); teravik(K, KL, x, 13, -2.7, 0, .5, 1.8, .06); }
    rist(K, -.1, 20.4, -42, 1.8, 0x3a3a3e); rist(K, -.1, 20.3, -3.2, 1.2, 0x3a3a3e);
    for (const [x, z] of [[-9.6, -3.1], [8.4, -1.9]]) { K.box(x, -1.5, z, x + 1, 7, z + 1, K.mat(VA), false); tahk(K, KAT, [[x, 8.4, z], [x + 1, 8.4, z], [x + 1, 7, z + 1], [x, 7, z + 1]]); tahk(K, VA, [[x, 7, z], [x, 7, z + 1], [x, 8.4, z]]); tahk(K, VA, [[x + 1, 7, z], [x + 1, 7, z + 1], [x + 1, 8.4, z]]); }
    for (const [x0, z0, x1, z1] of [[-9.4, -42.1, 9.2, -41.9], [-9.4, -42.1, -9.2, -2.6], [9, -42.1, 9.2, -1.4]]) K.box(x0, -1.5, z0, x1, 1, z1, K.mat(SOK), false);
    K.box(-15.6, -1.5, -33.5, -9.3, 4, -27.8, K.mat(VA), false); tahk(K, KAT, [[-15.9, 4, -33.8], [-9.3, 4, -33.8], [-9.3, 6.8, -30.65], [-15.9, 6.8, -30.65]]); tahk(K, KAT, [[-15.9, 4, -27.5], [-9.3, 4, -27.5], [-9.3, 6.8, -30.65], [-15.9, 6.8, -30.65]]); tahk(K, VA, [[-15.6, 4, -33.5], [-15.6, 4, -27.8], [-15.6, 6.65, -30.65]]);
    aken(K, -15.6, 1.2, -30.65, -H2, .8, 1.9); teravik(K, PU, -9.3, 0, -8.9, -H2, 1.8, 3.2, .07);
    teravik(K, SOK, .5, 0, 2.6, 0, 2.9, 4.2, .04); teravik(K, VAH, .5, 0, 2.6, 0, 2.4, 3.9, .07); teravik(K, PU, .5, 0, 2.6, 0, 1.7, 3.3, .1); K.box(.47, 0, 2.69, .53, 2.4, 2.72, K.mat(0x2a1810), false); for (const x of [.3, .7]) K.box(x - .04, 1.2, 2.7, x + .04, 1.3, 2.76, K.mat(KU), false);
  };
  const G0 = K => K.G;

  Koht({
    id: 'johvi_mihkli', nimi: 'Jõhvi Mihkli kirik', x: 151883.65, z: 2903.9, a: -1.353, r: 55, kaugus: 700, etak: [290415], takso: [151890, 2858, 0],
    valis(K) {
      valine(K);
      K.takista(-9.3, -2, -42, 9.1, 12, -5); K.takista(-9.3, -2, -5, -3.1, 12, -2.7); K.takista(4.1, -2, -5, 9.1, 12, -1.5); K.takista(-3.1, -2, -5, 4.1, 23, 2.6); K.takista(-15.6, -2, -33.5, -9.3, 6, -27.8);
      K.takista(-9.6, -2, -3.1, -8.6, 7, -2.1); K.takista(8.4, -2, -1.9, 9.4, 7, -.9);
      K.box(-1, -.3, 2.6, 2, .06, 4.4, K.mat(0x8d877a), false);
      K.uks(.5, 2.9, 0, { to: 'kirik', label: 'Astu kirikusse', w: 1.8 });
      const vaht = K.inimene({ x: 6, z: 2.5, a: .3, nimi: 'kirikuvaht Heino', pose: 'seisab', look: { top: 0x37424a, hair: 0xb8b4aa, age: 64 }, jutt: ['müür on kaks meetrit paks', 'torni all on kolm', 'sõjaks tehtud, nüüd laulame', 'keldris on muuseum, mine vaata', 'su sõbrad ei mahuks seina sisse'] });
      K.tegu({ id: 'patsuta', x: -5.6, z: -1.9, r: 1.5, label: 'Patsuta müüri', fn: () => { const g = G0(K), n = K.o.pats = (K.o.pats || 0) + 1; g.fx?.('hit'); g.say(g.P, ['KÕVA', 'ikka kõva', 'käsi annab enne järele'][Math.min(2, n - 1)], 2.2); if (n == 3) { g.say(vaht, 'see müür on hullemat näinud', 2.6); g.add(40, 'katsusid müüri'); } } });
    },
    kauge(K) { K.box(-9.3, 0, -42, 9.1, 11, -2.7, K.mat(VA), false); viil(K, -9.3, 9.1, -42, -2.7, 11, 20.5); torn(K); },
    sees: {
      kirik: { h: 13, valgus: { taevas: 0xfff8ea, maa: 0x8f8676, jou: .9 }, tee(K) {
        const o = K.o, G = () => K.G, S = VA, box = (a, b, c, d, e, f, col, s = false) => K.box(a, b, c, d, e, f, K.mat(col), s);
        const tegu = (id, x, z, label, fn, r = 1.5) => K.tegu({ id, x, z, r, label, fn });
        K.pind(-7, -40, 7, -4, 0);
        for (let i = 0; i < 9; i++) for (let j = 0; j < 7; j++) box(-7 + j * 2, -.1, -40 + i * 4, -5 + j * 2, 0, -36 + i * 4, (i + j) % 2 ? 0x8f8a7e : 0x827d72);
        box(-.8, 0, -36, .8, .015, -4.2, 0x8a2e30);
        const aknad = [-9, -16.5, -24, -31.5];
        for (const s of [-1, 1]) {
          let z = -4;
          for (const w of aknad) { box(s * 7, 0, w + 1.1, s * 9, 9, z, S); box(s * 7, 0, w - 1.1, s * 9, 2.2, w + 1.1, S); box(s * 7, 7.4, w - 1.1, s * 9, 9, w + 1.1, S); box(s * 9, 2.2, w - 1.1, s * 9.2, 7.4, w + 1.1, S); box(s * 6.9, 2.18, w - 1.15, s * 8.8, 2.3, w + 1.15, 0x8a6a48); teravik(K, 0xbfd6e0, s * 8.95, 2.4, w, -s * H2, 1.5, 4.8, .02); box(s * 8.9, 2.3, w - .05, s * 8.86, 7, w + .05, 0x4a4440); box(s * 8.9, 4.4, w - .75, s * 8.86, 4.5, w + .75, 0x4a4440); z = w - 1.1; }
          box(s * 7, 0, -40, s * 9, 9, z, S); K.takista(s < 0 ? -9 : 7, 0, -40, s < 0 ? -7 : 9, 9, -4);
          for (const zz of [-4.7, -12.75, -20.25, -27.75, -39.3]) { box(s * 5.9, 0, zz - .7, s * 7, 8, zz + .7, S, true); box(s * 5.8, 7.6, zz - .8, s * 7, 8, zz + .8, VAH); box(s * 5.85, 0, zz - .75, s * 7, .5, zz + .75, SOK); }
        }
        const V = [[-7, 8], [-6.3, 9.8], [-4.8, 11.2], [-2.6, 12.3], [0, 12.9], [2.6, 12.3], [4.8, 11.2], [6.3, 9.8], [7, 8]];
        for (let i = 0; i < 8; i++) { const [a, ay] = V[i], [b, by] = V[i + 1]; tahk(K, 0xf0ece0, [[a, ay, -40], [b, by, -40], [b, by, -4], [a, ay, -4]], K.mat(0xf0ece0)); for (const z of [-4.7, -12.75, -20.25, -27.75, -39.3]) tahk(K, 0xd5cdb8, [[a, ay - .3, z - .3], [b, by - .3, z - .3], [b, by - .3, z + .3], [a, ay - .3, z + .3]], K.mat(0xd5cdb8)); }
        for (const z of [-4, -40]) { const q = [[-7, 0, z], [7, 0, z], ...V.slice().reverse().map(([x, y]) => [x, y, z])]; tahk(K, S, z == -4 ? q.reverse() : q, K.mat(S)); }
        K.takista(-7, 0, -4, 7, 9, -3.6); K.takista(-7, 0, -40.4, 7, 9, -40);
        teravik(K, SOK, 0, 0, -4, PI, 2.6, 4, .03); teravik(K, PU, 0, 0, -4, PI, 1.7, 3.2, .06);
        K.uks(0, -4.1, PI, { to: null, label: 'Mine välja', w: 1.8 });
        box(-4, 0, -40, 4, .18, -36.2, 0xa8a294); K.pind(-4, -40, 4, -36.2, .18);
        box(-1.5, .18, -39.3, 1.5, 1.2, -38.3, 0xf4f1e8, true); box(-.5, .4, -38.29, .5, 1.21, -38.27, 0x8a2430); rist(K, 0, .55, -38.26, .55);
        box(-1.3, 1.5, -39.9, 1.3, 5, -39.8, 0x5a3a22); box(-1, 1.8, -39.79, 1, 4.6, -39.76, 0x33405e); rist(K, 0, 2.2, -39.74, 2, 0xe0c49a);
        for (const x of [-4.2, 4.2]) { teravik(K, 0xd9b45a, x, 3, -40, 0, 1.3, 5.6, .03); teravik(K, 0x9fc0d8, x, 3.2, -40, 0, 1, 5.1, .06); }
        for (const x of [-1.1, 1.1]) { K.mesh(K.cyl(.05, .07, .45, 6), K.mat(KU), x, 1.42, -38.8); K.mesh(K.cyl(.025, .025, .3, 5), K.mat(0xf8f2da), x, 1.8, -38.8); }
        const pingid = []; for (let i = 0; i < 8; i++) for (const s of [-1, 1]) pingid.push([s * 3.1, -13 - i * 2.4, PI]); K.kobar('kirikupink', pingid, { w: 3.6, col: 0x7a5232 });
        for (const [x, z] of [[1.7, -13], [-1.7, -17.8], [2.4, -25], [-3, -29.8]]) K.iste(x, z, PI, { h: .45 });
        for (const z of [-15, -28]) { box(-.02, 8, z - .02, .02, 12.8, z + .02, 0x3a3226); K.mesh(new T.TorusGeometry(1, .06, 5, 14).rotateX(H2), K.mat(KU), 0, 8, z); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; box(Math.sin(a) - .04, 8, z + Math.cos(a) - .04, Math.sin(a) + .04, 8.35, z + Math.cos(a) + .04, 0xfff0c0); } }
        box(3, 0, -6.6, 5.6, 1.3, -5, 0x5a3a22, true); for (let i = 0; i < 9; i++) K.mesh(K.cyl(.11, .11, 1.6 + Math.sin(i * .39) * 1.2, 6), K.mat(0xc4ccd2), 3.2 + i * .28, 1.3 + (1.6 + Math.sin(i * .39) * 1.2) / 2, -5.6);
        box(3.6, .75, -6.95, 5, .82, -6.65, 0xf4eede);
        box(-5.3, 0, -8.4, -3.3, .9, -6.6, 0x6a4a2e, true); box(-4.9, .9, -8, -3.7, 1.2, -7, VA); box(-5.05, .9, -7.75, -4.75, 1.75, -7.25, VA); K.mesh(new T.ConeGeometry(.22, .5, 4), K.mat(KAT), -4.9, 2, -7.5); K.mesh(new T.ConeGeometry(.6, .4, 4).rotateY(PI / 4), K.mat(KAT), -4.3, 1.4, -7.5); box(-5.2, .9, -8.3, -3.4, 1, -8.2, SOK); box(-5.2, .9, -6.8, -3.4, 1, -6.7, SOK);
        K.silt('LINNUS 1400', 1.2, .25, { bg: '#e8e0c8', fg: '#3a2a1c' }).position.set(-4.3, .6, -6.55);
        teravik(K, SOK, -7, 0, -35.3, H2, 1.8, 2.9, .03); teravik(K, 0x1c1612, -7, 0, -35.3, H2, 1.3, 2.5, .06);
        const kelder = K.silt('MUUSEUM', 1.4, .35, { bg: '#4a2f20', fg: '#f0dca0' }); kelder.position.set(-6.93, 3.2, -35.3); kelder.rotation.y = H2;
        K.uks(-6.9, -35.3, H2, { to: 'kelder', label: 'Mine keldrisse', w: 1.3 });
        const leek = new T.Mesh(new T.ConeGeometry(.05, .14, 5), new T.MeshBasicMaterial({ color: 0xffd060 })); leek.position.set(5.4, 1.45, -35.5); leek.visible = !!o.kuunal; K.g.add(leek); K.lahti(leek);
        box(5.1, 0, -35.8, 5.7, .95, -35.2, 0x2c2c30, true); box(5.36, .95, -35.54, 5.44, 1.37, -35.46, 0xf4eede);
        K.tick((dt, t) => { if (leek.visible) leek.scale.y = 1 + Math.sin(t * 6) * .12; });
        const opet = K.inimene({ x: 2.4, z: -37, y: .18, a: -.2, nimi: 'õpetaja Toomas', pose: 'seisab', look: { top: 0x121214, hair: 0x8a7a60, age: 49 }, jutt: ['tere tulemast kindlusesse', 'siin pole keegi sisse murdnud, sina tulid uksest', 'vaata aknaid, seal mahub magama', 'kelder on altari all', 'su sõprade eest küünal juba põleb'] });
        K.inimene({ x: -2.4, z: -20.2, a: PI, nimi: 'memm Valve', pose: 'istub', look: { top: 0x4a3a5a, hair: 0xe4e4e4, female: 1, glasses: 1, age: 79 }, jutt: ['siin on suvel jahe, mõnus', 'võta müts maha, poja', 'ma istun ja mõtlen pirukatele', 'kirik seisab, mina ka veel'] });
        tegu('mooda', 6.3, -16.5, 'Mõõda seina', () => { const g = G(); g.say(g.P, K.pick(['üks samm, kaks sammu', 'siia mahuks Kak pikali', 'see pole aken, see on koridor']), 2.4); if (!o.mooda) { o.mooda = 1; g.add(60, 'mõõtsid seina ära'); } }, 1.6);
        tegu('maketiga', -4.3, -9.2, 'Vaata maketti', () => { const g = G(); g.say(g.P, K.pick(['vallikraav ja puha', 'kus siin parkla on', 'päris linnus, mitte nali']), 2.4); if (!o.makett) { o.makett = 1; g.add(40, 'uurisid linnuse maketti'); } }, 1.6);
        tegu('kuunal', 4.5, -35.5, 'Süüta küünal', () => { const g = G(); leek.visible = true; g.say(g.P, K.pick(['poiste eest', 'et pea homme ei valutaks', 'et opel käima läheks']), 2.4); if (!o.kuunal) { o.kuunal = 1; g.add(50, 'süütasid küünla'); } }, 1.3);
        tegu('orel', 4.3, -7.6, 'Vajuta orelit', () => { const g = G(); for (const s of [0, 1.3]) g.hiljem?.(s, () => g.varu?.helid?.mangi('orel', g.P.p.x, g.P.p.z, .8)); g.say(opet, K.pick(['sõrmed on puhtad v', 'see oli peaaegu viis', 'jalad jäta pedaalilt']), 2.6); if (!o.orel) { o.orel = 1; g.add(80, 'mängisid kindluses orelit'); } }, 1.5);
        K.valgus(0, 9, -26, 0xfff0d4, 12, 30); K.valgus(0, 6, -38, 0xffe0b0, 7, 14); K.valgus(0, 5, -8, 0xffe8c8, 6, 14);
      } },
      kelder: { h: 3, valgus: { taevas: 0xe8d8c0, maa: 0x6a5a48, jou: .7 }, tee(K) {
        const o = K.o, G = () => K.G, box = (a, b, c, d, e, f, col, s = false) => K.box(a, b, c, d, e, f, K.mat(col), s), KIVI = 0xbdb29c;
        const tegu = (id, x, z, label, fn, r = 1.4) => K.tegu({ id, x, z, r, label, fn });
        K.pind(-5, -39, 5, -27, 0);
        const muld = new T.MeshBasicMaterial({ color: 0x241b14, side: T.DoubleSide }); for (const [p, x, y, z, rx, ry] of [[[16, 18], 0, -.25, -33, H2, 0], [[16, 18], 0, 3.5, -33, H2, 0], [[18, 4], -8, 1.6, -33, 0, H2], [[18, 4], 8, 1.6, -33, 0, H2], [[16, 4], 0, 1.6, -42, 0, 0], [[16, 4], 0, 1.6, -24, 0, 0]]) { const m = K.mesh(new T.PlaneGeometry(...p), muld, x, y, z); m.rotation.set(rx, ry, 0); }
        for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) box(-5 + j * 2, -.1, -39 + i * 2, -3 + j * 2, 0, -37 + i * 2, (i + j) % 2 ? 0x8a6c58 : 0x7e6250);
        box(-6, 0, -39, -5, 3.4, -27, KIVI, true); box(5, 0, -39, 6, 3.4, -27, KIVI, true); box(-5, 0, -40, 5, 3.4, -39, KIVI, true); box(-5, 0, -27, 5, 3.4, -26, KIVI, true);
        const V = [[-5, 1.8], [-4.4, 2.5], [-3, 3], [0, 3.3], [3, 3], [4.4, 2.5], [5, 1.8]];
        for (let i = 0; i < 6; i++) { const [a, ay] = V[i], [b, by] = V[i + 1]; tahk(K, 0xd8cdb6, [[a, ay, -39], [b, by, -39], [b, by, -27], [a, ay, -27]], K.mat(0xd8cdb6)); }
        for (const z of [-39, -27]) { const q = V.map(([x, y]) => [x, y, z]); tahk(K, KIVI, z == -39 ? q.reverse() : q, K.mat(KIVI)); }
        for (let i = 0; i < 40; i++) { const s = i % 2 ? 1 : -1, z = -38.6 + (i >> 1) * .6 % 11.4; box(s * 4.99, .15 + (i % 3) * .5, z, s * 4.96, .5 + (i % 3) * .5, z + .45, i % 5 ? 0xa89a82 : 0x968670); }
        for (const s of [-1, 1]) box(s * 1.6, 0, -33.3, s * 5, 2.9, -32.7, KIVI, true); box(-1.6, 2.5, -33.3, 1.6, 3.2, -32.7, KIVI);
        teravik(K, 0x2a1e16, -5, 0, -29.5, H2, 1.3, 2.3, .03);
        K.uks(-4.9, -29.5, H2, { to: 'kirik', label: 'Mine üles', w: 1.3 });
        const mos = K.tex(256, 256, g => { let s = 5; const r = () => (s = s * 16807 % 2147483647) / 2147483647; const d = (x, y) => Math.hypot(x - 128, y - 82); for (let y = 0; y < 256; y += 8) for (let x = 0; x < 256; x += 8) { const c = d(x + 4, y + 4) < 25 ? [224, 176, 140] : d(x + 4, y + 4) < 48 ? [224, 176, 60] : Math.abs(x + 4 - 128) < 14 + (y - 100) * .5 && y > 100 ? [120, 40, 44] : [44, 70, 110], k = r() * 34 - 17; g.fillStyle = `rgb(${c.map(v => v + k | 0).join()})`; g.fillRect(x, y, 7, 7); } g.fillStyle = '#3a2018'; for (const [x, y, w, h] of [[112, 74, 10, 6], [134, 74, 10, 6], [125, 84, 6, 14], [116, 100, 24, 6], [104, 60, 48, 8]]) g.fillRect(x, y, w, h); });
        K.mesh(new T.PlaneGeometry(2, 2), mos, 0, 1.85, -38.96);
        box(-.9, 0, -38.8, .9, .95, -38.1, 0xe8e2d0, true); rist(K, 0, .95, -38.45, .5);
        K.mesh(K.cyl(.45, .2, .8, 8), K.mat(0xc8c0ae), 3.4, .4, -37.6); K.mesh(K.cyl(.36, .36, .03, 8), K.mat(0x6a8aa0), 3.4, .8, -37.6); K.ring(3.4, -37.6, .5);
        for (const [x, z] of [[-1.6, -36], [1.6, -36], [-1.6, -34.6], [1.6, -34.6]]) { K.asi('tool', x, z, PI); K.iste(x, z, PI, { h: .46 }); }
        const klaas = K.tex(256, 128, g => { const c = ['#b8483a', '#3f74a8', '#d9a53a', '#5a8a52', '#7a5a96']; for (let i = 0; i < 5; i++) { g.fillStyle = c[i]; g.fillRect(i * 51, 0, 52, 128); g.fillStyle = '#f0e6c8'; g.fillRect(i * 51 + 12, 60, 28, 44); g.beginPath(); g.moveTo(i * 51 + 8, 62); g.lineTo(i * 51 + 26, 30 + i % 2 * 14); g.lineTo(i * 51 + 44, 62); g.fill(); g.fillStyle = '#3a2a1c'; g.font = '14px serif'; g.textAlign = 'center'; g.fillText(['1367', '1558', '1728', '1943', '1984'][i], i * 51 + 26, 120); g.fillRect(i * 51, 0, 3, 128); } });
        klaas.emissive = new T.Color(0x555555); klaas.emissiveMap = klaas.map;
        const q = K.mesh(new T.PlaneGeometry(3, 1.5), klaas, 4.96, 1.45, -30); q.rotation.y = -H2;
        box(-1, 0, -31, 1, .8, -29.8, 0x4a3020, true); box(-.55, .8, -30.8, .55, 1.05, -30, VA); box(-.75, .8, -30.55, -.5, 1.5, -30.25, VA); K.mesh(new T.ConeGeometry(.18, .35, 4), K.mat(KAT), -.62, 1.67, -30.4); K.mesh(new T.ConeGeometry(.55, .3, 4).rotateY(PI / 4), K.mat(KAT), .05, 1.2, -30.4);
        for (const x of [-3.4, 3]) { box(x - .5, 0, -28, x + .5, .85, -27.2, 0x4a3020, true); box(x - .35, .86, -27.8, x - .1, 1, -27.4, 0x8a7a58); K.mesh(K.cyl(.08, .12, .22, 6), K.mat(KU), x + .2, .97, -27.6); }
        const juht = K.inimene({ x: 3.3, z: -31.6, a: -1.4, nimi: 'giid Ljuba', pose: 'seisab', look: { top: 0x2f5a5a, hair: 0x8a4a2a, female: 1, age: 38 }, jutt: ['see on linnus enne Liivi sõda', 'aknamaal räägib kogu loo', 'käigud seinas viivad üles', 'mosaiik on tuhandest tükist', 'aarde kohta ma ei räägi'] });
        tegu('klaasmaal', 3.8, -30, 'Vaata klaasmaali', () => { const g = G(); g.say(juht, K.pick(['põles, ehitati, põles, ehitati', 'aastad on all kirjas', 'torn kasvas tagasi']), 2.6); if (!o.klaas) { o.klaas = 1; g.add(50, 'said ajalootunni'); } }, 1.6);
        tegu('kaik', -4.3, -37, 'Piilu müürikäiku', () => { const g = G(); g.say(g.P, K.pick(['HALLOO', 'keegi vastas. minu hääl', 'siit ma küll läbi ei mahu']), 2.4); if (!o.kaik) { o.kaik = 1; g.add(70, 'uurisid salakäiku'); } });
        teravik(K, 0x14100c, -5, 0, -37, H2, .7, 1.7, .03);
        tegu('vaikus', 0, -37, 'Ole hetk vait', () => { const g = G(); g.say(g.P, '...', 2.5); g.varu?.elu?.lahe?.(20); if (!o.vait) { o.vait = 1; g.add(60, 'olid minuti vait'); } }, 1.8);
        K.valgus(0, 2.6, -36, 0xffd8a0, 5, 8); K.valgus(0, 2.6, -30, 0xffe2b8, 5, 9); K.valgus(3.8, 2, -30, 0xfff0d0, 3, 5);
      } }
    }, tapp: []
  });
}
