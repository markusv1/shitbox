// Viimsi open air museum: the coast farm by the sea in Pringi: the long log house with a thatched roof, the dwelling, the net shed with nets on poles, the smoke hut with fish, a boat on the shore, little oak lighthouses, the village swing. Frame: the yard, +z south, the sea to the west (-x).
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, PALK = 0x6a5038, PALK2 = 0x54402c, OLG = 0x8a7a52, TU = 0x34281c, PU = 0x8a6438, KV = 0x8d8a82;
  // houses: x, z, turn, half length, half depth, wall height
  const REHI = [13.8, 8.3, .204, 10.6, 4.7, 2.7], ELU = [-10.8, 40.5, H2, 5.5, 4.2, 3], VORK = [-4, 27.8, H2, 4.8, 2.6, 2.4], SUITS = [-24, -4, 0, 2.6, 2.2, 2.3];
  const AIDAD = [[31.4, 39.5, .12, 5.2, 3.6, 2.6], [-28, -41, 2.02, 4, 2.6, 2.3], [-31, -61, 1.6, 3.8, 2.2, 2.2]];
  const maja = (K, [cx, cz, a, l, d, h], y, katus, lahe, sein = PALK) => {
    const M = c => K.mat(c), at = (u, v) => [cx + u * Math.cos(a) + v * Math.sin(a), cz - u * Math.sin(a) + v * Math.cos(a)];
    K.kastR(cx, cz, a, l, d, y - .5, y + h, M(sein));
    if (lahe) { for (let k = .3; k < h; k += .36) K.kastR(cx, cz, a, l + .03, d + .03, y + k, y + k + .05, M(PALK2), false); for (const u of [-l, l]) for (const v of [-d, d]) K.kastR(...at(u, v), a, .2, .2, y - .5, y + h, M(PALK2), false); }
    // the steep roof: gable ends and two slopes
    const t = .8, kl = (d + .45) / Math.cos(t);
    for (const s of [-1, 1]) K.mesh(new T.BoxGeometry(2 * l + .6, .34, kl), M(katus), ...(([x, z]) => [x, y + h + Math.tan(t) * (d + .45) / 2 - .1, z])(at(0, s * (d + .45) / 2))).rotation.set(s * t, a, 0, 'YXZ');
    const ht = Math.tan(t) * d; for (const u of [-l + .06, l - .06]) { const [x, z] = at(u, 0), m = K.mesh(new T.CylinderGeometry(1, 1, .1, 3).rotateZ(H2).rotateX(-H2).scale(1, ht / 1.5, d / .866), M(sein), x, y + h + ht / 3, z); m.rotation.y = a; }
    K.kastR(cx, cz, a, l + .35, .22, y + h + ht + .25, y + h + ht + .5, M(PALK2), false);
    return at;
  };
  Koht({
    id: 'viimsi_vabaohumuuseum', nimi: 'Viimsi vabaõhumuuseum', x: 3165, z: -10740, a: 0, r: 110, kaugus: 300, etak: [43606, 42893, 42918, 41826, 43155, 42466], takso: [3233, -10776, 0.76],
    valis(K) {
      const G = () => K.G, o = K.o, M = c => K.mat(c), W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      const heli = n => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8), palk = (x, z, h, r = .07, m = TU) => { const y = maa(x, z); K.box(x - r, y - .3, z - r, x + r, y + h, z + r, M(m)); return y; };
      const uks = (at, u, d, y, a, v = 0x3a2a1c) => { K.kastR(...at(u, d), a, .65, .08, y, y + 2.15, M(v), false); K.kastR(...at(u, d), a, .75, .05, y + 2.15, y + 2.32, M(PU), false); };
      const aken = (at, u, d, y, a) => { K.kastR(...at(u, d), a, .48, .07, y + 1, y + 1.9, M(0xd8d0bc), false); K.kastR(...at(u, d), a, .36, .09, y + 1.1, y + 1.8, M(0x2a3440), false); };
      // the threshing house with the door to the yard
      const ry = maa(REHI[0], REHI[1]), ra = maja(K, REHI, ry, OLG, 1); uks(ra, -3, 4.72, ry, REHI[2]); for (const u of [1.5, 5, 8]) aken(ra, u, 4.72, ry, REHI[2]); for (const u of [-8, 0, 7]) aken(ra, u, -4.72, ry, REHI[2]);
      const [rx, rz] = ra(-3, 4.75); K.uks(rx, rz, REHI[2], { to: 'rehi', label: 'Astu rehielamusse', w: 1.6, y: ry });
      // the dwelling and the net shed
      const ey = maa(ELU[0], ELU[1]), ea = maja(K, ELU, ey, 0x77684a, 1, 0x8a5a40); uks(ea, 0, 4.22, ey, H2, 0x4a6a58); for (const u of [-3.4, 3.4]) aken(ea, u, 4.22, ey, H2); for (const u of [-3, 0, 3]) aken(ea, u, -4.22, ey, H2);
      const vy = maa(VORK[0], VORK[1]), va = maja(K, VORK, vy, 0x6a6256, 1, 0x7a6a54); uks(va, 1.5, 2.62, vy, H2);
      // a barn and two boat sheds
      AIDAD.forEach((q, i) => { const y = maa(q[0], q[1]), at = maja(K, q, y, i ? 0x6a6256 : OLG, 1, i ? 0x7a6a54 : PALK); uks(at, 0, q[4] + .02, y, q[2]); });
      // nets hung to dry
      for (const z of [18, 23]) { const x = -30; for (const d of [-2.5, 2.5]) palk(x + d, z, 2.1); const y = maa(x, z); K.box(x - 2.6, y + 1.95, z - .04, x + 2.6, y + 2.03, z + .04, M(PU), false); for (let u = -2.3; u <= 2.3; u += .28) K.box(x + u, y + .45, z - .01, x + u + .025, y + 1.95, z + .01, M(0x55604a), false); for (let v = .5; v < 1.9; v += .28) K.box(x - 2.35, y + v, z - .012, x + 2.35, y + v + .025, z + .012, M(0x55604a), false); for (let u = -2.2; u <= 2.2; u += .6) K.mesh(new T.SphereGeometry(.07, 6, 4), M(0xb8862e), x + u, y + .45, z); }
      K.tegu({ id: 'vork', x: -30, z: 20.5, y: maa(-30, 20.5), r: 2, label: 'Paranda võrku', fn: () => { const g = G(), n = o.vork = (o.vork || 0) + 1; g.say(g.P, ['üks sõlm. kus teine ots on', 'sõrm jäi võrku', 'kala pole, auk on'][(n - 1) % 3], 2.4); if (n == 3) g.add(60, 'parandasid kalavõrku'); } });
      // the boat on the shore
      { const x = -36, z = 4, y = maa(x, z); K.kastR(x, z, .35, .75, 1.9, y + .15, y + .3, M(TU), false); for (const s of [-1, 1]) K.kastR(x + s * .8 * Math.cos(.35), z - s * .8 * Math.sin(.35), .35, .09, 2, y + .2, y + .75, M(0x3a5a78)); for (const s of [-1, 1]) K.mesh(new T.CylinderGeometry(.04, .85, 1.5, 4).rotateY(PI / 4).rotateX(s * H2).scale(1, .45, 1), M(0x3a5a78), x + s * 2.55 * Math.sin(.35), y + .45, z + s * 2.55 * Math.cos(.35)).rotation.y = .35; for (const d of [-.8, .7]) K.kastR(x + d * Math.sin(.35), z + d * Math.cos(.35), .35, .75, .15, y + .55, y + .62, M(PU), false); K.takista(x - 1.2, y - 1, z - 2.4, x + 1.2, y + .8, z + 2.4);
        K.tegu({ id: 'paat', x: x + 2.4, z, y: maa(x + 2.4, z), r: 1.8, label: 'Sõuda kuival', fn: () => { const g = G(); heli('sammud'); g.say(g.P, K.pick(['Soome. peaaegu', 'aer on ainult üks', 'liiv ei anna järele']), 2.4); if (!o.paat) { o.paat = 1; g.add(50, 'sõudsid liiva peal'); } } }); }
      // the smoke hut, its smoke and the man with the fish
      const sy = maa(SUITS[0], SUITS[1]), sa = maja(K, SUITS, sy, 0x4a4032, 1, 0x3e3024); uks(sa, 0, 2.22, sy, 0, 0x241a12);
      K.uks(SUITS[0], SUITS[1] + 2.25, 0, { to: 'suits', label: 'Astu suitsuonni', w: 1.4, y: sy });
      const suits = []; for (let i = 0; i < 6; i++) { const p = new T.Mesh(new T.SphereGeometry(.3, 6, 4), new T.MeshBasicMaterial({ color: 0xc8c8c8, transparent: true, opacity: .35, depthWrite: false })); K.g.add(p); K.lahti(p); suits.push(p); }
      K.tick((dt, t) => suits.forEach((p, i) => { const k = (t * .25 + i / 6) % 1; p.position.set(SUITS[0] + k * 1.6 + Math.sin(k * 7) * .2, sy + 4.6 + k * 3.5, SUITS[1]); p.scale.setScalar(.6 + k * 1.6); }));
      { const x = -18.5, z = -2, y = maa(x, z); K.box(x - .5, y, z - 1, x + .5, y + .9, z + 1, M(PU)); for (let i = 0; i < 6; i++) { K.mesh(new T.SphereGeometry(.09, 7, 5).scale(3, .45, 1), M(0xb8862e), x, y + .95, z - .8 + i * .32); K.mesh(new T.ConeGeometry(.08, .13, 4).rotateZ(-H2).scale(1, .4, 1), M(0x8a5a1e), x + .32, y + .95, z - .8 + i * .32); }
        const k = K.inimene({ x: -19.6, z: -2, y: maa(-19.6, -2), a: H2, nimi: 'kalamees Ants', pose: 'seisab', jutt: ['lepasuits. muud ei pane', 'kala ujus hommikul veel', 'mu räim on kuulsam kui sina', 'suitsu lõhn jääb habemesse'], look: { top: 0x3a4a5a, hair: 0xc8c8c8, age: 66 } });
        K.tegu({ id: 'kala', x: -17.2, z: -2, y: maa(-17.2, -2), r: 1.3, label: 'Osta suitsukala (4 €)', fn: () => { const g = G(); if (!g.maksa?.(4)) return g.say(k, 'raha enne, siis räim', 2.4); g.fx?.('gulp'); const n = o.kala = (o.kala || 0) + 1; g.say(g.P, ['soe veel. taevas', 'luud kurku, naeratus suul', 'näpud lõhnavad nädala'][(n - 1) % 3], 2.4); if (n == 1) g.add(80, 'sõid rannarahva suitsukala'); } }); }
      // the alley of little lighthouses, carved of oak
      for (let i = 0; i < 7; i++) { const x = 3 + i * 2.6, z = 34 + (i % 2) * 3.2, y = maa(x, z), h = 1.3 + (i * 5 % 7) * .2; K.mesh(new T.CylinderGeometry(.2, .36, h, 8), M(i % 3 == 0 ? 0xc8b890 : 0x9a7448), x, y + h / 2, z); K.mesh(new T.CylinderGeometry(.22, .22, .16, 8), M(0xa83a2a), x, y + h * .65, z); K.mesh(new T.CylinderGeometry(.17, .17, .24, 8), K.mat(0xffe8a0, { emissive: 0x5a4a20 }), x, y + h + .12, z); K.mesh(new T.ConeGeometry(.27, .32, 8), M(TU), x, y + h + .4, z); K.ring(x, z, .36, y - .5, y + h); }
      K.tegu({ id: 'majakad', x: 8, z: 35.6, y: maa(8, 35.6), r: 2, label: 'Loenda majakad', fn: () => { const g = G(), n = o.maj = (o.maj || 0) + 1; g.say(g.P, ['seitse. vist', 'kuus. või kaheksa', 'seitse. nüüd kindel'][(n - 1) % 3], 2.2); if (n == 3) g.add(40, 'lugesid seitse majakat üle'); } });
      // the village swing
      { const x = -10, z = -100, y = maa(x, z), kiik = new T.Group(); for (const s of [-1, 1]) for (const d of [-1, 1]) K.mesh(new T.BoxGeometry(.2, 4.4, .2), M(PU), x + s * 2, y + 2.05, z + d * .65).rotation.x = -d * .3; K.box(x - 2.2, y + 4.1, z - .15, x + 2.2, y + 4.35, z + .15, M(TU), false); for (const s of [-1, 1]) K.takista(x + s * 2 - .2, y - 1, z - 1.3, x + s * 2 + .2, y + 1.2, z + 1.3);
        kiik.position.set(x, y + 4.2, z); K.g.add(kiik); for (const s of [-1.4, 1.4]) K.mesh(new T.BoxGeometry(.1, 3.6, .1), M(TU), s, -1.8, 0, kiik); K.mesh(new T.BoxGeometry(3.2, .12, .7), M(PU), 0, -3.6, 0, kiik); K.lahti(kiik); let hoog = 0, aeg = 0; K.tick(dt => { if (hoog > 0) hoog = Math.max(0, hoog - dt * .08); aeg += dt; kiik.rotation.x = Math.sin(aeg * 1.8) * hoog * .7; });
        K.tegu({ id: 'kiik', x, z: z + 2.2, y, r: 2, label: 'Lükka külakiike', fn: () => { const g = G(); hoog = Math.min(1, hoog + .4); g.say(g.P, hoog > .9 ? 'ÜLE VÕLLI ei lähe' : K.pick(['hoogu', 'kiiguuu', 'süda läks alla']), 2); if (!o.kiik) { o.kiik = 1; g.add(50, 'lükkasid külakiike'); } } }); }
      // the sign and the woman of the house, the woodpile and the well
      { for (const d of [-1.3, 1.3]) palk(23 + d, -11, 1.6); const y = maa(23, -11), q = K.silt('RANNARAHVA TALU', 2.8, .55, { bg: '#f0e6cc', fg: '#4a2a18' }); q.position.set(23, y + 1.7, -10.9); K.g.add(q); K.lahti(q); }
      { const x = 2, z = 22, y = maa(x, z); K.mesh(new T.CylinderGeometry(.6, .6, .8, 10), M(KV), x, y + .4, z); K.ring(x, z, .65, y - 1, y + .9); K.mesh(new T.CylinderGeometry(.45, .45, .02, 10), M(0x1c2830), x, y + .81, z); for (const d of [-.62, .62]) K.box(x + d - .06, y, z - .06, x + d + .06, y + 1.7, z + .06, M(TU), false); K.box(x - .7, y + 1.65, z - .08, x + .7, y + 1.75, z + .08, M(TU), false);
        K.tegu({ id: 'kaev', x, z: z - 1.2, y, r: 1.3, label: 'Joo kaevuvett', fn: () => { const g = G(); g.fx?.('gulp'); if (g.S) g.S.drunk = Math.max(0, (g.S.drunk || 0) - 15); g.say(g.P, K.pick(['külm nagu meri', 'soolane v. ei', 'pea sai selgeks']), 2.4); } }); }
      K.inimene({ x: 8, z: 17, y: maa(8, 17), a: -.3, nimi: 'perenaine Liisu', pose: 'seisab', jutt: ['rehi on vanem kui su vanaisa', 'suitsuonnis on kala, mine vaata', 'laupäeval on turg', 'kiik on meil tugev, proovi', 'kingad puhtaks, muld põrand'], look: { top: 0xb8b0a0, hair: 0x7a5a3a, age: 47, female: 1 } });
    },
    sees: {
      rehi: { h: 3, valgus: { taevas: 0xffe8c8, maa: 0x6a543c }, tee(K) {
        const G = () => K.G, o = K.o, M = c => K.mat(c), W = K.G?.W;
        // the room of the threshing house, straight, a bit inside the walls outside; the door in the south wall
        const x0 = 4, x1 = 23, z0 = 5.5, z1 = 13.4, H = 3, SE = M(0x5e4630);
        K.pind(x0, z0, x1, z1, 0); K.box(x0, -.1, z0, x1, 0, z1, M(0x8a7452), false); K.box(x0, H, z0, x1, H + .1, z1, M(0x3a2c1e), false);
        K.box(x0 - .2, 0, z0 - .2, x1 + .2, H, z0, SE); K.box(x0 - .2, 0, z1, x1 + .2, H, z1 + .2, SE); K.box(x0 - .2, 0, z0, x0, H, z1, SE); K.box(x1, 0, z0, x1 + .2, H, z1, SE);
        for (let y = .35; y < H; y += .4) { K.box(x0, y, z0, x1, y + .04, z0 + .02, M(PALK2), false); K.box(x0, y, z1 - .02, x1, y + .04, z1, M(PALK2), false); }
        for (const x of [8, 13, 18]) K.box(x, H - .22, z0, x + .25, H, z1, M(TU), false);
        K.box(9.4, 0, z1 - .06, 10.8, 2.15, z1, M(0x3a2a1c), false); K.uks(10.1, z1 - .1, PI, { to: null, label: 'Mine välja', w: 1.6 });
        const at = (id, x, z, label, fn) => K.tegu({ id, x, z, r: 1.3, label, fn });
        // the big stove with the sleeping shelf
        K.box(x0, 0, z0, x0 + 2.4, 1.5, z0 + 2.4, M(0xb8b0a0)); K.box(x0, 1.5, z0, x0 + 1.4, H, z0 + 1.4, M(0xa8a090), false); K.box(x0 + 2.4, .3, z0 + .7, x0 + 2.43, .9, z0 + 1.5, M(0x241a12), false); K.box(x0 + 2.43, .35, z0 + .8, x0 + 2.45, .55, z0 + 1.4, K.mat(0xff8020, { emissive: 0xa03000 }), false);
        at('ahi', x0 + 3.2, z0 + 1.1, 'Soojenda käsi', () => { const g = G(); g.say(g.P, K.pick(['mmm. soe', 'kuklal juba kõrvetab', 'siia võiks magama jääda']), 2.4); if (g.S) g.S.stress = Math.max(0, (g.S.stress || 0) - 6); });
        // table with bread and ale, benches
        K.box(16.5, .7, 7, 19.5, .78, 8.2, M(PU)); for (const x of [16.6, 19.3]) K.box(x, 0, 7.1, x + .1, .7, 8.1, M(TU), false); K.box(16.5, 0, 6.3, 19.5, .45, 6.7, M(PU)); K.iste(17.4, 6.5, 0, { h: .48 }); K.iste(18.8, 6.5, 0, { h: .48 });
        K.mesh(new T.SphereGeometry(.22, 8, 6).scale(1.4, .6, .9), M(0x6a4020), 17.4, .9, 7.6); K.mesh(new T.CylinderGeometry(.13, .15, .34, 10), M(0x9a7448), 18.6, .95, 7.6);
        at('leib', 17.4, 8.8, 'Murra leiba', () => { const g = G(), n = o.leib = (o.leib || 0) + 1; g.fx?.('gulp'); g.say(g.P, ['oma ahju leib', 'koorik murdis hamba', 'veel üks tükk'][(n - 1) % 3], 2.2); if (n == 1) g.add(30, 'sõid talu leiba'); });
        at('kali', 18.7, 8.8, 'Joo kapast kalja', () => { const g = G(); g.fx?.('gulp'); g.say(g.P, K.pick(['hapu ja hea', 'see pole õlu. kahju', 'habe on märg']), 2.2); });
        // the threshing floor: straw and flails
        for (const [x, z, r] of [[14, 10.5, .8], [15.3, 11.6, .6], [13.2, 11.8, .5]]) K.mesh(new T.ConeGeometry(r, r * .8, 9), M(0xd8b858), x, r * .4, z); K.takista(12.8, 0, 9.9, 15.7, .8, 12.3);
        at('rehi', 14, 9, 'Peksa rehte', () => { const g = G(), n = o.peks = (o.peks || 0) + 1; K.G?.varu?.helid?.mangi('sammud', g.P?.p?.x, g.P?.p?.z, .8); g.say(g.P, ['PAUH', 'PAUH PAUH', 'vili lendas suhu', 'selg ütles aitab'][(n - 1) % 4], 1.8); if (n == 4) g.add(70, 'peksid rehte'); });
        // barrels and the loom
        for (const x of [21, 22.1]) { K.mesh(new T.CylinderGeometry(.45, .4, 1, 12), M(0x7a5430), x, .5, 12.6); K.mesh(new T.CylinderGeometry(.47, .47, .06, 12), M(0x3a3a3c), x, .75, 12.6); K.ring(x, 12.6, .46, 0, 1.1); }
        at('tynn', 21.5, 11.3, 'Piilu tünni', () => { const g = G(); g.say(g.P, K.pick(['räim soolas. tuhat tükki', 'piiritus on keldris. legend', 'tühi. keegi jõudis ette']), 2.6); });
        K.inimene({ x: 20, z: 9, a: -H2, nimi: 'sulane Juhan', pose: 'seisab', jutt: ['suits käib siit, korsten on uhkus', 'kanad magasid ka siin', 'piiritusevedu. ma ei tea midagi', 'ahi köeb, mina puhkan'], look: { top: 0xc8c0a8, hair: 0xb89a5a, age: 31 } });
        K.valgus(x0 + 2.8, 1, z0 + 1.1, 0xff9030, 6, 8); K.valgus(17, 2.4, 9, 0xffd8a0, 7, 10);
      } },
      suits: { h: 2.4, valgus: { taevas: 0xc8a080, maa: 0x4a3426 }, tee(K) {
        const G = () => K.G, o = K.o, M = c => K.mat(c), x0 = SUITS[0] - 2.4, x1 = SUITS[0] + 2.4, z0 = SUITS[1] - 2, z1 = SUITS[1] + 2.1, H = 2.4, SE = M(0x2e2218), y = 0;
        K.pind(x0, z0, x1, z1, y); K.box(x0, -.1, z0, x1, 0, z1, M(0x4a3c2c), false); K.box(x0, H, z0, x1, H + .1, z1, M(0x1c140e), false);
        K.box(x0 - .2, 0, z0 - .2, x1 + .2, H, z0, SE); K.box(x0 - .2, 0, z1, x1 + .2, H, z1 + .2, SE); K.box(x0 - .2, 0, z0, x0, H, z1, SE); K.box(x1, 0, z0, x1 + .2, H, z1, SE);
        K.box(SUITS[0] - .55, 0, z1 - .05, SUITS[0] + .55, 2.1, z1, M(0x5a4030), false); K.uks(SUITS[0], z1 - .1, PI, { to: null, label: 'Mine välja', w: 1.2 });
        for (const z of [z0 + .5, z0 + 1.2]) { K.box(x0, 1.95, z, x1, 2, z + .05, M(PU), false); for (let x = x0 + .35; x < x1 - .2; x += .42) { K.mesh(new T.SphereGeometry(.08, 7, 5).scale(1, 3.2, .5), M(0xc08a30), x, 1.68, z); K.mesh(new T.ConeGeometry(.08, .12, 4).scale(1, 1, .4), M(0x8a5a1e), x, 1.37, z); } }
        K.mesh(new T.CylinderGeometry(.55, .65, .35, 10), M(KV), SUITS[0], .17, z0 + .85); const tuli = K.mesh(new T.ConeGeometry(.3, .45, 7), K.mat(0xff8020, { emissive: 0xb04000 }), SUITS[0], .55, z0 + .85); K.lahti(tuli); K.tick((dt, t) => tuli.scale.y = .85 + .12 * Math.sin(t * 7)); K.ring(SUITS[0], z0 + .85, .65, 0, 1);
        K.tegu({ id: 'halg', x: SUITS[0] - 1, z: z0 + 1.6, r: 1.1, label: 'Viska lepahalg tulle', fn: () => { const g = G(); g.say(g.P, K.pick(['suits silma', 'köh köh', 'nüüd lõhnab õigesti']), 2.2); if (!o.halg) { o.halg = 1; g.add(30, 'kütsid suitsuahju'); } } });
        K.tegu({ id: 'nops', x: SUITS[0] + 1, z: z0 + 1.6, r: 1.1, label: 'Näppa üks räim', fn: () => { const g = G(), n = o.nops = (o.nops || 0) + 1; if (n > 2) return g.say(g.P, 'kalamees loeb üle', 2.2); g.fx?.('gulp'); g.say(g.P, 'keegi ei näinud', 2.2); if (n == 1) g.add(40, 'näppasid suitsuräime'); } });
        K.valgus(SUITS[0], .9, z0 + 1.1, 0xff8830, 7, 7);
      } }
    }, tapp: []
  });
}
