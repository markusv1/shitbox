// Põltsamaa toiduvabrik "Pelix": the long works hall by Tallinna mnt with the factory shop, a giant ketchup bottle and mustard tube in the yard, steel tanks and a chimney; inside the shop and the cooking floor. Frame: the middle of the street end, +z out into the yard.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const SEIN = 0xe4ded0, RIBA = 0xb02a24, SK = 0x6e6a64, AK = 0x34495a, ME = 0xb8c0c6, TE = 0x7a828a, PU = 0x7a5432, TU = 0x3c3e42, VA = 0xf0ece0, PN = 0xc01c24, KU = 0xe0a818, RO = 0x3a7a34;
  const NIMED = ['PÕLTSAMAA PELIX', 'TEHASEPOOD', 'KETŠUP', 'SINEP', 'TSEHH · kõrvaklapid pähe', 'ÄRA TORKA NÄPPU SISSE'];
  let PILT;
  const sildid = K => PILT ||= K.tex(512, 384, g => { NIMED.forEach((s, i) => { const y = i * 64; g.fillStyle = i == 3 ? '#e8b818' : i == 1 || i > 3 ? '#f4eee0' : '#b0201c'; g.fillRect(0, y, 512, 64); g.fillStyle = i == 3 || i == 1 || i > 3 ? '#8a1c10' : '#fff4dc'; g.font = 'bold ' + (i ? 40 : 48) + 'px Arial,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, 256, y + 34, 490); }); });
  const Kit = K => {
    const M = c => K.mat(c);
    const pane = (geo, c, x, y, z, rx = 0, ry = 0, rz = 0) => { const m = K.mesh(geo, typeof c == 'number' ? M(c) : c, x, y, z); m.rotation.set(rx, ry, rz, 'YXZ'); return m; };
    const kast = (c, w, h, d, x, y, z, ry = 0) => pane(new T.BoxGeometry(w, h, d), c, x, y, z, 0, ry);
    const silt = (i, w, h, x, y, z, ry = 0) => { const q = new T.PlaneGeometry(w, h), uv = q.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setY(k, (uv.getY(k) * 64 + 384 - (i + 1) * 64) / 384); return pane(q, sildid(K), x, y, z, 0, ry); };
    const pudel = (x, y, z, s, c = PN) => { pane(new T.CylinderGeometry(.34 * s, .36 * s, 1.3 * s, 10), c, x, y + .65 * s, z); pane(new T.CylinderGeometry(.13 * s, .34 * s, .45 * s, 10), c, x, y + 1.52 * s, z); pane(new T.CylinderGeometry(.16 * s, .16 * s, .22 * s, 8), VA, x, y + 1.85 * s, z); kast(VA, .5 * s, .5 * s, .02 * s, x, y + .65 * s, z + .355 * s); };
    const tuub = (x, y, z, s) => { pane(new T.CylinderGeometry(.5 * s, .5 * s, 1.6 * s, 10).scale(1, 1, .7), KU, x, y + .95 * s, z); kast(KU, 1.05 * s, .22 * s, .14 * s, x, y + .1 * s, z); pane(new T.CylinderGeometry(.22 * s, .46 * s, .3 * s, 10), ME, x, y + 1.9 * s, z); pane(new T.CylinderGeometry(.18 * s, .18 * s, .26 * s, 8), PN, x, y + 2.18 * s, z); };
    const tomat = (x, y, z, r) => { pane(new T.SphereGeometry(r, 10, 8).scale(1, .9, 1), 0xd8281c, x, y, z); for (let i = 0; i < 5; i++) kast(RO, r * .8, r * .08, r * .2, x + Math.cos(i * 1.26) * r * .35, y + r * .9, z + Math.sin(i * 1.26) * r * .35, -i * 1.26); };
    return { M, pane, kast, silt, pudel, tuub, tomat };
  };
  const esemed = K => { const G = K.G; if (!G?.item) return; const tops = (r, h, c) => () => new T.Mesh(new T.CylinderGeometry(r, r, h, 8), K.mat(c)); Object.assign(G.item, { pelix_ketsup: { n: 'lusikas ketšupit', sook: 1, make: tops(.03, .08, PN) }, pelix_sinep: { n: 'lusikas sinepit', sook: 1, make: tops(.03, .08, KU) }, pelix_viiner: { n: 'viiner saias', sook: 1, make: tops(.035, .2, 0xc88a48) } }); };
  Koht({
    id: 'poltsamaa_felix', nimi: 'Pelixi toiduvabrik', x: 71872.7, z: 84444, a: -.612, r: 62, kaugus: 450, etak: [231179], takso: [71808.1, 84543.2, 2.53],
    valis(K) {
      const G = () => K.G, o = K.o, W = K.G?.W, { M, pane, kast, silt, pudel, tuub, tomat } = Kit(K);
      const maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      const V = (x, y, z) => { const [X, Z] = K.linna(x, z); return G().V(X, K.g.position.y + y, Z); };
      K.box(-10.5, -2, -60, 10.5, 9, 0, M(SEIN)); kast(SK, 21.2, 1.2, 60.2, 0, .1, -30); kast(TE, 21.6, .35, 60.6, 0, 9.15, -30); kast(RIBA, 21.1, .7, 60.1, 0, 7.9, -30);
      for (const x of [-10.53, 10.53]) for (let i = 0; i < 11; i++) { kast(AK, .08, 1.6, 2.6, x, 2.6, -4 - i * 5.2); kast(AK, .08, 1.2, 2.6, x, 6, -4 - i * 5.2); }
      for (let i = 0; i < 5; i++) { kast(TE, 2.2, .9, 2.2, -5 + i % 2 * 9, 9.7, -8 - i * 11); }
      kast(AK, 5.2, 2.2, .1, 4.2, 1.9, .03); for (let i = 0; i < 4; i++) kast(VA, .09, 2.2, .12, 1.7 + i * 1.66, 1.9, .05); for (let i = 0; i < 6; i++) pudel(1.9 + i * .9, .85, .14, .36, i % 3 == 2 ? KU : PN);
      kast(AK, 3, 1.3, .1, -7.4, 2.4, .03); for (let i = 0; i < 6; i++) kast(AK, 2.4, 1.2, .1, -8 + i * 3.2, 5.4, .03);
      kast(TU, 2.3, 2.9, .1, -3, 1.45, .04); kast(AK, 1.9, 2.55, .12, -3, 1.3, .07); kast(VA, .08, 2.55, .14, -3, 1.3, .08); kast(RIBA, 3.6, .14, 1.4, -3, 3.15, .7);
      silt(1, 3.2, .42, -3, 3.55, .08); silt(0, 13, 1.63, 0, 7.6, .11); tomat(-8.3, 7.7, .4, .95); tomat(8.3, 7.7, .4, .95);
      { const x = -8.6, z = 4.5, y = maa(x, z); kast(SK, 2.6, .5, 2.6, x, y + .25, z); pudel(x, y + .5, z, 2.6); silt(2, 1.7, .5, x, y + 2.25, z + .98); K.takista(x - 1.3, y - 1, z - 1.3, x + 1.3, y + 5, z + 1.3);
        const t = 8.8, u = maa(t, z); kast(SK, 2.6, .5, 2.6, t, u + .25, z); tuub(t, u + .5, z, 2.1); silt(3, 1.6, .5, t, u + 2.5, z + .76); K.takista(t - 1.3, u - 1, z - 1.3, t + 1.3, u + 5, z + 1.3);
        K.tegu({ id: 'pudel', x, z: z + 2.2, y, r: 1.4, label: 'Patsuta hiigelpudelit', fn: () => { const g = G(), n = o.pudel = (o.pudel || 0) + 1; g.fx?.('hit'); if (n % 3 == 0) g.puff?.(V(x, y + 5.6, z), 18, 0xc81c20); g.say(g.P, n % 3 ? ['ei tule. patsuta põhja', 'ikka ei tule'][n % 3 - 1] : 'PLÄRTS. nüüd tuli kõik korraga', 2.6); if (n == 3) g.add(60, 'patsutasid ketšupi välja'); } }); }
      for (const z of [-7, -12.5, -18]) { const x = 13.4, y = maa(x, z); pane(new T.CylinderGeometry(2, 2, 7, 12), ME, x, y + 4, z); pane(new T.ConeGeometry(2.05, .9, 12), TE, x, y + 7.9, z); for (const q of [-1, 1]) kast(TU, .2, 1, .2, x + q * 1.4, y + .3, z); K.ring(x, z, 2.05, y - 1, y + 8); kast(ME, 2.2, .18, .18, 11.4, y + 6.6, z); }
      { const x = -13.5, z = -22, y = maa(x, z); pane(new T.CylinderGeometry(.8, 1.15, 17, 10), 0x9a4a34, x, y + 8, z); for (const h of [15.6, 16.3]) pane(new T.CylinderGeometry(.9, .9, .28, 10), VA, x, y + h, z); K.ring(x, z, 1.2, y - 1, y + 17);
        let a = 0; K.tick(dt => { a += dt; if (a > 1.6) { a = 0; G()?.puff?.(V(x, y + 17, z), 3, 0xd8d4cc); } }); }
      for (const [x, z, n] of [[-12.8, -3, 3], [-13.2, -5, 2]]) { const y = maa(x, z); for (let i = 0; i < n; i++) { kast(PU, 1.2, .14, 1, x, y + .07 + i * .9, z); kast(i % 2 ? RIBA : 0xc8b08a, 1.05, .76, .9, x, y + .52 + i * .9, z); } K.takista(x - .6, y - 1, z - .5, x + .6, y + n * .9, z + .5); }
      { const x = 15, z = 12, y = maa(x, z); kast(VA, 2.5, 2.4, 5, x, y + 2.1, z - 1); kast(RIBA, 2.52, .5, 5.02, x, y + 1.6, z - 1); kast(RIBA, 2.4, 2, 1.8, x, y + 1.7, z + 2.6); kast(AK, 2.3, .8, .05, x, y + 2.15, z + 3.52); for (const q of [-2.6, 0, 2.6]) for (const s of [-1.15, 1.15]) pane(new T.CylinderGeometry(.5, .5, .35, 10), 0x1c1c1e, x + s, y + .5, z + q, 0, 0, H2); K.takista(x - 1.3, y - 1, z - 3.5, x + 1.3, y + 3.4, z + 3.6);
        const juht = K.inimene({ x: 12.6, z: 13, y: maa(12.6, 13), a: -H2, nimi: 'autojuht Priit', pose: 'seisab', jutt: ['kakskümmend tonni ketšupit', 'ükskord läks kurvis lahti', 'Riiga viin sinepit. tagasi toon nutu', 'koorem on punane, mina ka'], look: { top: 0x2a4a7a, hair: 0x5a3a20, age: 44 } });
        K.tegu({ id: 'koorem', x, z: z - 4.8, y: maa(x, z - 4.8), r: 1.5, label: 'Aita koormat laadida', fn: () => { const g = G(), n = o.koorem = (o.koorem || 0) + 1; g.fx?.('hit'); g.say(juht, ['tõsta jalgadega', 'see kast oli tagurpidi', 'veel üks ja sa oled palgal', 'palk on ketšupis'][(n - 1) % 4], 2.6); if (n == 3) { g.add(50, 'laadisid ketšupikaste'); g.eur = (g.eur || 0) + 3; g.toast?.('+3 € laadimise eest'); } } }); }
      { const x = 3.5, z = 8, y = maa(x, z); kast(RIBA, 2.2, 1, 1, x, y + .5, z); kast(VA, 2.35, .08, 1.15, x, y + 1.04, z); for (const q of [-1, 1]) kast(TU, .08, 1.5, .08, x + q, y + 1.8, z); pane(new T.ConeGeometry(1.7, .7, 8), KU, x, y + 2.8, z); pudel(x - .7, y + 1.08, z + .2, .2); pudel(x - .45, y + 1.08, z + .2, .2, KU); K.takista(x - 1.2, y - 1, z - .6, x + 1.2, y + 1.2, z + .6);
        const myyja = K.inimene({ x, z: z - 1, y: maa(x, z - 1), a: 0, nimi: 'viineritädi Reet', pose: 'seisab', jutt: ['viiner on soe. suvest saati', 'ketšup või sinep. ära küsi mõlemat', 'mõlemat saab, aga ma vaatan'], look: { top: 0xd8d0c0, hair: 0xa04a2a, age: 52, female: 1 } });
        K.tegu({ id: 'viiner', x, z: z + 1.6, y, r: 1.3, label: 'Osta viiner saias (2 €)', fn: () => { const g = G(); esemed(K); if (!g.maksa(2)) return g.say(myyja, 'viiner tahab raha', 2); g.drink('pelix_viiner'); g.say(myyja, K.pick(['sinep on majalt', 'ära särgi peale pane', 'hea isu. jookse mitte']), 2.4); if (!o.viiner) { o.viiner = 1; g.add(30, 'sõid tehase viinerit'); } } }); }
      K.uks(-3, 0, 0, { to: 'pood', label: 'Astu tehasepoodi', w: 1.9 });
    },
    sees: {
      pood: { h: 3.4, valgus: { taevas: 0xfff6e4, maa: 0x7a6a58 }, tee(K) {
        const G = () => K.G, o = K.o, { M, pane, kast, silt, pudel, tuub, tomat } = Kit(K), X0 = -9, X1 = 9, Z0 = -9, Z1 = -.2, H = 3.4; esemed(K);
        K.pind(X0, Z0, X1, Z1, 0);
        for (let i = 0; i < 18; i++) for (let j = 0; j < 9; j++) if (i + j & 1) kast(0xc8bca8, 1, .05, (Z1 - Z0) / 9, X0 + i + .5, -.025, Z0 + (j + .5) * (Z1 - Z0) / 9); kast(0xb0a490, 18, .04, Z1 - Z0, 0, -.05, (Z0 + Z1) / 2);
        kast(VA, 18, .1, 9, 0, H + .05, (Z0 + Z1) / 2);
        for (const [x, z, w, d] of [[X0 - .1, -4.6, .2, 9.2], [X1 + .1, -4.6, .2, 9.2], [0, Z0 - .1, 18.4, .2], [0, Z1 + .1, 18.4, .2]]) { K.box(x - w / 2, 0, z - d / 2, x + w / 2, H, z + d / 2, M(SEIN)); kast(RIBA, w > 1 ? w : .24, .5, d > 1 ? d : .24, x, 2.9, z); }
        kast(AK, 1.9, 2.55, .08, -3, 1.27, Z1 - .02); kast(TU, 1.5, 2.6, .08, -6, 1.3, Z0 + .02); silt(4, 2.8, .36, -6, 2.9, Z0 + .14);
        for (let j = 0; j < 3; j++) { kast(PU, .5, .06, 6, X1 - .25, .5 + j * .65, -4.8); for (let i = 0; i < 17; i++) pudel(X1 - .26, .53 + j * .65, -7.6 + i * .35, .24, j == 1 ? KU : i % 7 == 3 ? RO : PN); }
        silt(2, 1.8, .42, X1 - .03, 2.55, -4.8, -H2); K.takista(X1 - .55, 0, -7.8, X1, 2.4, -1.8);
        K.tegu({ id: 'riiul', x: X1 - 1.4, z: -4.8, r: 1.4, label: 'Osta pudel ketšupit (3 €)', fn: () => { const g = G(); if (!g.maksa(3)) return g.say(g.P, 'raha jäi autosse', 2); const n = o.ostud = (o.ostud || 0) + 1; g.fx?.('cash'); g.say(g.P, ['see läheb kindalaekasse', 'teine pudel. pelmeenid ootavad', 'mul on nüüd ketšupivaru'][(n - 1) % 3], 2.6); if (n <= 3) g.add(30, 'ostsid ketšupit'); } });
        kast(RIBA, 4.2, 1, .8, 2.5, .5, -7.4); kast(VA, 4.4, .08, 1, 2.5, 1.04, -7.4); for (let i = 0; i < 5; i++) { pudel(.9 + i * .3, 1.08, -7.5, .2, i % 2 ? KU : PN); kast(ME, .03, .02, .2, 2.7 + i * .22, 1.1, -7.2); } K.takista(.3, 0, -7.9, 4.7, 1.2, -6.9);
        silt(1, 3, .42, 2.5, 2.4, Z0 + .03);
        const ulle = K.inimene({ x: 2.5, z: -8.4, a: 0, nimi: 'müüja Ülle', pose: 'seisab', jutt: ['maitsta saab. pudeliga mitte', 'sinep on kange. ma hoiatasin', 'see ketšup on eilne. parim päev', 'kilekott maksab'], look: { top: 0xb0201c, hair: 0xd8b060, age: 47, female: 1 } });
        for (const [id, x, label, ese, utle] of [['mk', 1.3, 'Maitse ketšupit', 'pelix_ketsup', 'magus. pelmeen puudu'], ['ms', 3.7, 'Maitse kanget sinepit', 'pelix_sinep', 'NINA. SILMAD. EMA']])
          K.tegu({ id, x, z: -5.9, r: 1.1, label, fn: () => { const g = G(), n = o[id] = (o[id] || 0) + 1; if (n > 3) return g.say(ulle, 'see pole poe lõuna', 2.4); g.drink(ese); g.say(g.P, utle, 2.6); if (o.mk && o.ms && !o.maitse) { o.maitse = 1; g.add(70, 'maitsesid punase ja kollase ära'); } } });
        const torn = K.lahti(new T.Group()); torn.position.set(-6.4, 0, -3); K.g.add(torn); for (let j = 0; j < 4; j++) for (let i = 0; i < 4 - j; i++) { const m = new T.Mesh(new T.CylinderGeometry(.17, .17, .36, 10), M(j % 2 ? KU : PN)); m.position.set((i - (3 - j) / 2) * .36, .19 + j * .37, 0); torn.add(m); } K.takista(-7.2, 0, -3.3, -5.6, 1.5, -2.7);
        let vajub = 0; K.tick(dt => { if (vajub > 0) { vajub -= dt; torn.rotation.z = Math.sin(vajub * 9) * .08 * vajub; } });
        K.tegu({ id: 'torn', x: -6.4, z: -1.7, r: 1.2, label: 'Näpi purgitorni', fn: () => { const g = G(), n = o.torn = (o.torn || 0) + 1; vajub = 2; g.fx?.('clank'); g.say(ulle, ['ÄRA', 'see seisis hommikust saati', 'sina korjad. ma vaatan'][(n - 1) % 3], 2.4); if (n == 1) g.add(20, 'kõigutasid purgitorni'); } });
        K.valgus(-4, H - .3, -4.5, 0xfff0d8, 7, 11); K.valgus(4, H - .3, -4.5, 0xfff0d8, 7, 11);
        K.uks(-3, Z1, PI, { to: null, label: 'Mine õue', w: 1.9 }); K.uks(-6, Z0, 0, { to: 'tsehh', label: 'Piilu tsehhi', w: 1.5 });
      } },
      tsehh: { h: 5, valgus: { taevas: 0xeef2f4, maa: 0x6a6a66 }, tee(K) {
        const G = () => K.G, o = K.o, { M, pane, kast, silt, pudel, tomat } = Kit(K), X0 = -10, X1 = 8, Z0 = -26, Z1 = -9, H = 5; esemed(K);
        const V = (x, y, z) => { const [X, Z] = K.linna(x, z); return G().V(X, K.g.position.y + y, Z); };
        K.pind(X0, Z0, X1, Z1, 0); kast(0x8a8e8c, X1 - X0, .06, Z1 - Z0, (X0 + X1) / 2, -.03, (Z0 + Z1) / 2); kast(VA, X1 - X0, .1, Z1 - Z0, (X0 + X1) / 2, H + .05, (Z0 + Z1) / 2);
        for (let i = 0; i < 5; i++) kast(TE, .25, .3, Z1 - Z0, X0 + 2 + i * 3.6, H - .15, (Z0 + Z1) / 2);
        for (const [x, z, w, d] of [[X0 - .1, -17.5, .2, 17.2], [X1 + .1, -17.5, .2, 17.2], [-1, Z0 - .1, 18.4, .2], [-1, Z1 + .1, 18.4, .2]]) { K.box(x - w / 2, 0, z - d / 2, x + w / 2, H, z + d / 2, M(0xd0d4d0)); kast(0x5a7a8a, w > 1 ? w : .24, 1.3, d > 1 ? d : .24, x, .65, z); }
        kast(TU, 1.5, 2.6, .08, -6, 1.3, Z1 - .02); silt(5, 4.2, .52, 0, 3.6, Z0 + .03);
        const lusikad = [];
        for (const [x, c] of [[-6.5, PN], [-2, PN], [2.5, KU]]) { const z = -22.5; pane(new T.CylinderGeometry(1.3, 1.1, 1.3, 16, 1, true), K.mat(ME, { side: T.DoubleSide }), x, 1.15, z); pane(new T.CircleGeometry(1.24, 16), c, x, 1.62, z, -H2); pane(new T.TorusGeometry(1.31, .06, 6, 16), TE, x, 1.8, z, H2); for (const q of [-.8, .8]) kast(TU, .16, .55, .16, x + q, .27, z); pane(new T.CylinderGeometry(.14, .14, 3, 8), TE, x, 3.6, z - 1); K.ring(x, z, 1.4, -1, 2); const l = K.lahti(new T.Group()); l.position.set(x, 1.7, z); K.g.add(l); const v = new T.Mesh(new T.BoxGeometry(.08, 1.5, .08), M(PU)); v.position.set(.5, .4, 0); v.rotation.z = -.35; l.add(v); lusikad.push(l); }
        let sega = 0, mull = 0;
        const kokk = K.inimene({ x: 0, z: -20.4, a: PI, nimi: 'keetja Toomas', pose: 'tootab', jutt: ['tonn tomatit hommikuks', 'kes maitseb, see segab', 'kollane pada on ohtlik. ära kummardu', 'kakskümmend aastat punane'], look: { top: 0xf0f0f0, hair: 0x3a2a1a, age: 49 } });
        K.tegu({ id: 'sega', x: -4.2, z: -20.6, r: 1.3, label: 'Sega katelt', fn: () => { const g = G(), n = o.sega = (o.sega || 0) + 1; sega = 3; g.fx?.('swing'); g.puff?.(V(-2, 2.2, -22.5), 6, 0xe8e4e0); g.say(kokk, ['aeglaselt. see pole betoon', 'põhjast ka', 'su varrukas oli sees', 'nüüd on hea. ma vist palkan su'][(n - 1) % 4], 2.6); if (n == 4) g.add(80, 'segasid terve katla ketšupit'); } });
        K.tegu({ id: 'napp', x: 2.5, z: -20.6, r: 1.1, label: 'Torka näpp sinepisse', fn: () => { const g = G(), n = o.napp = (o.napp || 0) + 1; g.say(g.P, 'ainult natuke...', 1.4); g.hiljem?.(1.5, () => { g.say(g.P, 'AI AI AI', 2); g.say(kokk, K.pick(['seal oli silt', 'nüüd on partii näpuga', 'ära silma hõõru']), 2.4); }); if (n == 1) g.add(25, 'torkasid näpu sinepisse'); } });
        pane(new T.CylinderGeometry(1, .4, 1, 4), TE, 6, 1.4, -23, 0, PI / 4); kast(TE, .5, .9, .5, 6, .45, -23); for (let i = 0; i < 9; i++) tomat(5.6 + i % 3 * .4, 1.95, -23.4 + (i / 3 | 0) * .4, .2); K.takista(5.1, 0, -23.9, 6.9, 2.2, -22.1);
        for (let i = 0; i < 3; i++) { kast(PU, 1, .5, .8, 6.8, .25 + i * .52, -19.5); for (let j = 0; j < 4; j++) tomat(6.45 + j * .24, .52 + i * .52, -19.5, .13); } K.takista(6.3, 0, -19.9, 7.3, 1.7, -19.1);
        K.tegu({ id: 'tomat', x: 5.7, z: -21, r: 1.1, label: 'Kalla tomatid lehtrisse', fn: () => { const g = G(), n = o.tom = (o.tom || 0) + 1; g.fx?.('splash'); g.puff?.(V(6, 2.3, -23), 12, 0xd8281c); g.say(g.P, ['pladin. ilus', 'üks tomat pääses', 'särk on nüüd ketšupivärvi'][(n - 1) % 3], 2.4); if (n == 2) g.add(40, 'kallasid tomatid masinasse'); } });
        kast(TU, 12, .12, .8, -1, .86, -14.5); for (let i = 0; i < 9; i++) kast(TE, .12, .82, .7, -6.8 + i * 1.45, .41, -14.5); K.takista(-7.1, 0, -14.95, 5.1, 1.2, -14.05);
        const rida = []; for (let i = 0; i < 14; i++) { const q = K.lahti(new T.Group()), k = new T.Mesh(new T.CylinderGeometry(.09, .1, .32, 8), M(PN)), k2 = new T.Mesh(new T.CylinderGeometry(.04, .09, .13, 8), M(PN)), kk = new T.Mesh(new T.CylinderGeometry(.045, .045, .07, 8), M(VA)); k.position.y = .16; k2.position.y = .38; kk.position.y = .47; q.add(k, k2, kk); q.userData.kk = kk; q.position.set(0, .92, -14.5); K.g.add(q); rida.push(q); }
        kast(0x3a6a5a, 1.2, .5, 1.1, 0, 2.2, -14.5); for (const q of [-.55, .55]) kast(0x3a6a5a, .14, 2, .14, q, 1, -15.1); const press = K.lahti(new T.Mesh(new T.BoxGeometry(.3, .5, .3), M(ME))); press.position.set(0, 1.85, -14.5); K.g.add(press);
        let tee = 0, kiire = 0, vajutus = 0;
        K.tick(dt => { if (kiire > 0) kiire -= dt; tee = (tee + dt * (kiire > 0 ? 2.6 : .7)) % 12; rida.forEach((q, i) => { const u = (tee + i * 12 / 14) % 12; q.position.x = -7 + u; q.userData.kk.visible = u > 7; }); if (vajutus > 0) vajutus -= dt; press.position.y = 1.85 - (vajutus > 0 ? Math.sin(vajutus / .5 * PI) * .25 : 0); if (sega > 0) { sega -= dt; lusikad[1].rotation.y += dt * 4; } for (const i of [0, 2]) lusikad[i].rotation.y += dt * .5; mull += dt; if (mull > 2.2) { mull = 0; G()?.puff?.(V(-6.5 + Math.random() * 9, 2.1, -22.5), 3, 0xe8e4e0); } });
        K.tegu({ id: 'kork', x: 0, z: -12.9, r: 1.2, label: 'Vajuta korginuppu', fn: () => { const g = G(), n = o.kork = (o.kork || 0) + 1; vajutus = .5; g.fx?.('clank'); g.say(g.P, ['klõps. kork peal', 'klõps. mööda', 'klõps. sõrm alles', 'klõps klõps. ma olen masin'][(n - 1) % 4], 2); if (n == 5) g.add(60, 'korkisid viis pudelit'); } });
        K.tegu({ id: 'kiirus', x: 3.8, z: -12.9, r: 1.2, label: 'Keera liin kiiremaks', fn: () => { const g = G(); kiire = 6; g.fx?.('crank'); g.say(g.P, 'VAATAME MIS JUHTUB', 1.8); g.hiljem?.(2, () => g.say(kokk, K.pick(['KES KEERAS', 'pudelid lendavad', 'see pole karussell']), 2.4)); if (!o.kiire) { o.kiire = 1; g.add(30, 'ajasid liini hulluks'); } } });
        K.asi('pink', -8.8, -12, H2, {}); K.iste(-8.75, -12, H2, { h: .45 });
        K.inimene({ x: 7, z: -12, a: -H2, nimi: 'praktikant Kevin', pose: 'seisab', jutt: ['mu töö on silte vaadata', 'kolm päeva. juba punane', 'ma ei söö enam kunagi kartulit'], look: { top: 0x4a7ac0, hair: 0xc8a050, age: 19 } });
        for (const [x, z] of [[-6, -13], [3, -13], [-2, -21]]) K.valgus(x, H - .5, z, 0xf4f8ff, 8, 13);
        K.uks(-6, Z1, PI, { to: 'pood', label: 'Tagasi poodi', w: 1.5 });
      } }
    }
  });
}
