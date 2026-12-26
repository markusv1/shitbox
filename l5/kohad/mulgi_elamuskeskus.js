// Mulgi Elamuskeskus on Sooglemäe farm: the big farmhouse, the wooden exhibition house round the old stone walls with its drying tower, the small aida and the yard with the cabbage pot. Frame: the yard side of the farm, +z south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, PUIT = 0x7a5232, TUME = 0x2a241e, VALGE = 0xf0ece0, KIVI = 0x8a857a, LAUD = 0xb08456, KATUS = 0x4a403a, PUNA = 0xa8322c, KLAAS = 0x33424c;
  const tyk = list => { const p = []; for (const q of list) for (const k of q.length == 3 ? [0, 1, 2] : [0, 1, 2, 0, 2, 3]) p.push(...q[k]); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.computeVertexNormals(); return g; };
  const maja = (K, y0, cx, cz, a, hw, hd, h, rh, sein, sokkel, katus, aknad = 1) => {
    const c = K.mat, C = Math.cos(a), S = Math.sin(a), P = (u, y, v) => [cx + u * C + v * S, y0 + y, cz - u * S + v * C], kast = (u, v, w, d, a0, a1, col, s = false) => K.kastR(cx + u * C + v * S, cz - u * S + v * C, a, w, d, y0 + a0, y0 + a1, c(col), s);
    kast(0, 0, hw, hd, -1.4, h, sein, true); kast(0, 0, hw + .12, hd + .12, -1.4, sokkel, KIVI);
    for (const u of [-hw, hw]) for (const v of [-hd, hd]) kast(u, v, .12, .12, sokkel, h, VALGE);
    const x = hw + .5, z = hd + .6;
    K.mesh(tyk([[P(-x, h, z), P(x, h, z), P(x, h + rh, 0), P(-x, h + rh, 0)], [P(x, h, -z), P(-x, h, -z), P(-x, h + rh, 0), P(x, h + rh, 0)]]), c(katus));
    K.mesh(tyk([[P(hw, h, hd), P(hw, h, -hd), P(hw, h + rh * .92, 0)], [P(-hw, h, -hd), P(-hw, h, hd), P(-hw, h + rh * .92, 0)]]), c(sein));
    if (aknad) for (const [L, off, rot, dv] of [[hw, hd, 0, 1], [hw, -hd, 0, -1], [hd, hw, 1, 1], [hd, -hw, 1, -1]]) for (let q = -L + 2; q <= L - 1.9; q += 3.1) for (let y = 1.3; y + 1.4 < h; y += 2.9) {
      const o = dv * .04, w = (s, up, y0, y1, col) => rot ? kast(off + up, q, .03, s, y0, y1, col) : kast(q, off + up, s, .03, y0, y1, col);
      w(.72, o, y - .1, y + 1.4, VALGE); w(.6, o * 2, y, y + 1.3, KLAAS); w(.03, o * 2.6, y, y + 1.3, VALGE); w(.6, o * 2.6, y + .8, y + .86, VALGE);
    }
    return { P, kast };
  };
  const tuba = (K, x0, z0, x1, z1, h, sein, porand) => { const X = (a, b, c, d, e, f, col, s) => K.box(a, b, c, d, e, f, K.mat(col), !!s); K.pind(x0, z0, x1, z1, 0); X(x0, -.2, z0, x1, 0, z1, porand); X(x0, h, z0, x1, h + .15, z1, 0xd8c8a8); X(x0 - .2, 0, z0, x0, h, z1, sein, 1); X(x1, 0, z0, x1 + .2, h, z1, sein, 1); X(x0, 0, z0 - .2, x1, h, z0, sein, 1); X(x0, 0, z1, x1, h, z1 + .2, sein, 1); for (let x = x0 + 1.5; x < x1 - 1; x += 2.6) X(x, h - .2, z0, x + .2, h, z1, 0x5a3c26); };
  const kuub = (K, x, z, a, col, triip, naine) => { const c = K.mat, k = (m, y) => { const q = K.mesh(m, c(col), x, y, z); q.rotation.y = a; return q; };
    k(new T.CylinderGeometry(.2, naine ? .46 : .34, naine ? .9 : 1.1, 10), naine ? .6 : .75); K.mesh(new T.CylinderGeometry(.22, .24, .55, 10), c(naine ? VALGE : col), x, 1.45, z); K.mesh(new T.CylinderGeometry(naine ? .47 : .35, naine ? .48 : .36, .07, 10), c(triip), x, .24, z); K.mesh(new T.CylinderGeometry(.25, .25, .09, 10), c(triip), x, 1.18, z); K.mesh(K.sph(.16, 8, 6), c(0xd8c0a0), x, 1.92, z); K.mesh(new T.CylinderGeometry(.17, .17, .14, 10), c(naine ? PUNA : TUME), x, 2.05, z); K.ring(x, z, .4, 0, 2); };
  Koht({
    id: 'mulgi_elamuskeskus', nimi: 'Mulgi Elamuskeskus', x: 57480, z: 158245, a: 0, r: 56, kaugus: 450, etak: [230329, 9008405, 234147], takso: [57519.2, 158258.6, 0.0], tapp: [],
    valis(K) {
      const c = K.mat, G = () => K.G, o = K.o, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      const X = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(col), s);
      const y1 = maa(1.5, -35), y2 = maa(9, 25), m1 = maja(K, y1, 1.5, -35, .411, 9.4, 6, 4.6, 3.9, 0xd2b06a, .7, KATUS);
      for (const u of [-5, 4]) m1.kast(u, 0, .4, .4, 7, 9.4, 0x9a4a3a);
      m1.kast(9.5, 0, .06, .9, 0, 2.5, VALGE); m1.kast(9.55, 0, .06, .75, 0, 2.35, PUNA); m1.kast(10.1, 0, .9, 1.4, 2.7, 2.85, KATUS); for (const v of [-1.3, 1.3]) m1.kast(10.8, v, .08, .08, 0, 2.7, VALGE);
      K.uks(10.6, -38.8, 1.97, { to: 'tare', label: 'Astu taresse', w: 1.6, y: y1 });
      const m2 = maja(K, y2, 2.6, 23.1, .486, 16.8, 8.5, 4.8, 3.6, LAUD, 1.2, KATUS, 0);
      for (let u = -16.4; u < 16.6; u += .55) for (const v of [-8.55, 8.55]) m2.kast(u, v, .06, .04, 1.2, 4.8, 0x8a623c);
      for (let u = -16; u < 16.4; u += .85) for (const v of [-8.64, 8.64]) for (let j = 0; j < 2; j++) m2.kast(u + j * .3, v, .36, .06, .1 + j * .5, .55 + j * .5, [0x9a958a, 0x7a756a, 0xaaa294][(Math.abs(u * 3 | 0) + j) % 3]);
      for (const u of [-12, -5, 8]) { m2.kast(u, 8.66, 1.4, .03, 1.5, 4, VALGE); m2.kast(u, 8.7, 1.3, .03, 1.6, 3.9, KLAAS); }
      for (let u = -14; u <= 14; u += 3.5) K.mesh(tyk([[m2.P(u - 1.6, 5.65, 7.6), m2.P(u + 1.6, 5.65, 7.6), m2.P(u + 1.6, 8, 2.2), m2.P(u - 1.6, 8, 2.2)]]), c(0x1c2a48));
      m2.kast(7.5, 8.72, .9, .03, 0, 2.6, TUME);
      { const s = K.silt('MULGI ELAMUSKESKUS', 6, .75, { bg: '#2a241e', fg: '#f0ece0' }), p = m2.P(1.5, 3.3, 8.85); s.position.set(...p); s.rotation.y = .486; }
      K.uks(14, 27, .486, { to: 'naitus', label: 'Mine näitusele', w: 1.8, y: y2 });
      X(-16, -.6, 29, -10, 11.6 + y2, 35, 0x8a623c, true); for (let y = 1 + y2; y < 11 + y2; y += .7) X(-16.06, y, 28.94, -9.94, y + .08, 35.06, 0x6a4628);
      for (const x of [-15.9, -10.1]) for (const z of [29.1, 34.9]) X(x - .12, 11.6 + y2, z - .12, x + .12, 13.6 + y2, z + .12, TUME);
      K.mesh(new T.ConeGeometry(4.8, 2.4, 4).rotateY(PI / 4), c(KATUS), -13, 14.8 + y2, 32);
      K.uks(-13, 35.5, 0, { to: 'torn', label: 'Roni kuivatitorni', w: 1.2, y: y2 });
      X(-13.7, y2, 35, -12.3, 2.3 + y2, 35.1, TUME);
      { const m3 = maja(K, maa(30, 14.4), 30, 14.4, .48, 6.2, 3.7, 2.6, 2.2, 0x7a5a3c, .4, 0x5a5248, 0); for (let y = .6; y < 2.5; y += .34) m3.kast(0, 0, 6.3, 3.76, y, y + .05, TUME); m3.kast(0, 3.76, .7, .05, 0, 2.1, TUME); m3.kast(.4, 3.84, .06, .03, 1, 1.15, 0xb0a070);
        K.tegu({ id: 'ait', x: 32.6, z: 20, y: maa(32.6, 20), r: 1.8, label: 'Kiika aita', fn: () => { const g = G(); g.say(g.P, K.pick(['jahukotid ja üks vana regi', 'lukus. mulk ei usalda', 'haiseb suitsuliha järele']), 2.6); } }); }
      { const x = 0, z = -8, y = maa(x, z); for (let i = 0; i < 9; i++) K.mesh(K.sph(.17, 6, 4), c(KIVI), x + Math.cos(i * .7) * .85, y + .08, z + Math.sin(i * .7) * .85); for (const s of [-1, 1]) X(x + s * 1 - .05, y - .2, z - .05, x + s * 1 + .05, y + 1.9, z + .05, TUME); X(x - 1.05, y + 1.82, z - .04, x + 1.05, y + 1.9, z + .04, TUME); X(x - .02, y + 1.05, z - .02, x + .02, y + 1.85, z + .02, TUME);
        K.mesh(new T.SphereGeometry(.55, 12, 8, 0, PI * 2, H2 * .75, H2 * 1.25), c(0x1c1a18), x, y + .85, z); K.mesh(new T.CylinderGeometry(.5, .5, .05, 12), c(0xd8c478), x, y + 1.02, z); const leek = K.lahti(K.mesh(new T.ConeGeometry(.3, .5, 7), c(0xff8a20, { emissive: 0xd05000 }), x, y + .22, z)); K.ring(x, z, .95, y, y + 1.2);
        K.tick((dt, t) => { leek.scale.y = 1 + .18 * Math.sin(t * 6); });
        const kokk = K.inimene({ x: x - 1.5, z, y, a: H2, pose: 'tootab', nimi: 'perenaine Mari', look: { age: 55, female: 1, hair: 0xc8a860, top: 0xf0ece0 }, jutt: ['mulgikapsas tahab aega, tunde', 'kruubid sisse, sealiha peale, segada ei tohi', 'kes ei söö, see pole mulk', 'eile oli sama pada, täna parem'] });
        K.tegu({ id: 'kapsas', x, z: z + 1.6, y, r: 1.4, label: 'Söö mulgikapsaid (4 €)', fn: () => { const g = G(); if (!g.maksa(4)) return g.say(kokk, 'aur on tasuta, kauss mitte', 2.6); g.fx('gulp'); g.say(g.P, K.pick(['NII HEA, keel läks kaasa', 'kruup jäi hamba vahele, hoian hiljemaks', 'see on parem kui kebab']), 2.8); if (!o.kapsas) { o.kapsas = 1; g.add(80, 'sõid mulgikapsaid päris Mulgimaal'); } } }); }
      { const x = -14, z = -8, y = maa(x, z); for (const s of [-1, 1]) for (const q of [-1, 1]) { const p = K.mesh(new T.BoxGeometry(.18, 3.6, .18), c(PUIT), x + s * 1.7, y + 1.7, z + q * .55); p.rotation.x = -q * .3; K.takista(x + s * 1.7 - .12, y, z + q * .9 - .2, x + s * 1.7 + .12, y + 1.5, z + q * .9 + .2); } X(x - 1.85, y + 3.35, z - .08, x + 1.85, y + 3.5, z + .08, TUME);
        const kiik = new T.Group(); kiik.position.set(x, y + 3.4, z); K.g.add(kiik); K.lahti(kiik); const g1 = c(LAUD), g2 = c(TUME); const l = new T.Mesh(new T.BoxGeometry(2.6, .1, .6), g1); l.position.y = -2.85; kiik.add(l); for (const s of [-1.25, 1.25]) { const k = new T.Mesh(new T.BoxGeometry(.06, 2.85, .06), g2); k.position.set(s, -1.42, 0); kiik.add(k); }
        let hoog = 0; K.tick((dt, t) => { hoog *= 1 - dt * .12; kiik.rotation.x = Math.sin(t * 2) * hoog; });
        K.tegu({ id: 'kiik', x, z: z + 1.8, y, r: 1.5, label: 'Lükka külakiike', fn: () => { const g = G(); hoog = Math.min(.55, hoog + .3); g.fx('click'); g.say(g.P, K.pick(['HUII', 'tühjalt lendab paremini', 'ettevaatust, lõug']), 2); if (!o.kiik) { o.kiik = 1; g.add(30, 'lükkasid külakiike'); } } }); }
      { const x = 19, z = -10, y = maa(x, z); for (let q = -3; q <= 3; q += 1.5) for (const [u, v] of [[q, -2.5], [q, 2.5], [-3, q * .83], [3, q * .83]]) X(x + u - .06, y - .3, z + v - .06, x + u + .06, y + .9, z + v + .06, PUIT); for (const h of [.45, .75]) { for (const v of [-2.5, 2.5]) X(x - 3, y + h, z + v - .03, x + 3, y + h + .08, z + v + .03, PUIT); for (const u of [-3, 3]) X(x + u - .03, y + h, z - 2.5, x + u + .03, y + h + .08, z + 2.5, PUIT); } K.takista(x - 3, y, z - 2.5, x + 3, y + 1, z + 2.5);
        for (const [u, v] of [[-1.4, .6], [1.2, -.7], [.8, 1.3]]) { const m = K.mesh(K.sph(.45, 9, 6), c(0xe4ded0), x + u, y + .62, z + v); m.scale.set(1.3, 1, 1); X(x + u + .45, y + .65, z + v - .14, x + u + .8, y + .98, z + v + .14, TUME); for (const s of [-.3, .3]) X(x + u + s - .05, y, z + v - .05, x + u + s + .05, y + .3, z + v + .05, TUME); }
        K.tegu({ id: 'lammas', x: x - 4, z, y, r: 1.6, label: 'Kutsu lambaid', fn: () => { const g = G(); g.say(g.P, K.pick(['mää. sama teile', 'nad teavad, et mul pole leiba', 'villane vend vaatab läbi minu']), 2.4); } }); }
      { const y = maa(9, 1); for (const x of [6.2, 11.8]) X(x - .1, y - .3, .9, x + .1, y + 2.1, 1.1, PUIT, true); const s = K.silt('SOOGLEMÄE TALU', 5.4, .7, { bg: '#f0ece0', fg: '#7a2a20' }); s.position.set(9, y + 1.75, 1.12);
        K.tegu({ id: 'sooja', x: 9, z: 2.8, y, r: 1.6, label: 'Loe talu silti', fn: () => { const g = G(); g.say(g.P, K.pick(['mulgi talu, suurem kui mu korter', 'mulk tähendab rikast, väidavad mulgid', 'ehitatud enne mu vanavanaema']), 2.8); } }); }
    },
    sees: {
      tare: {
        h: 3.2, tee(K) {
          const c = K.mat, G = () => K.G, o = K.o, X = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(col), s);
          tuba(K, -4, -41, 7, -32, 3.2, 0xc09060, 0x8a6038);
          K.uks(6.9, -36.5, -H2, { to: null, label: 'Mine õue', w: 1.4 });
          for (const x of [-1.5, 2.5]) { X(x - .7, .95, -41, x + .7, 2.3, -40.95, VALGE); X(x - .6, 1.05, -40.95, x + .6, 2.2, -40.93, 0xbcd4ea); X(x - .72, 2.2, -40.93, x + .72, 2.45, -40.85, PUNA); }
          K.valgus(1.5, 2.7, -36.5, 0xffd8a0, 8, 12);
          X(-4, 0, -41, -1.9, 1.5, -39, 0xe8e2d4, true); X(-4, 1.5, -41, -2.6, 3.2, -39.8, 0xe8e2d4); X(-3.2, .4, -39, -2.6, 1, -38.95, 0xd0600a);
          K.tegu({ id: 'ahi', x: -2.6, z: -38.1, r: 1.2, label: 'Piilu ahju', fn: () => { const g = G(); g.say(g.P, K.pick(['leib küpseb, nina jäi kinni', 'ahju taga magab keegi. kass', 'soe nagu vanaema süda']), 2.6); } });
          X(0, .74, -37.6, 3.4, .82, -36.2, PUIT); for (const x of [.15, 3.15]) X(x, 0, -37.4, x + .1, .74, -36.4, TUME); K.takista(0, 0, -37.6, 3.4, .82, -36.2);
          for (const [z, a] of [[-38.2, 0], [-35.6, PI]]) { X(0, .4, z - .22, 3.4, .47, z + .22, LAUD); for (const x of [.1, 3.2]) X(x, 0, z - .15, x + .1, .4, z + .15, TUME); K.takista(0, 0, z - .22, 3.4, .47, z + .22); K.iste(1.7, z, a, { h: .47 }); }
          K.mesh(new T.CylinderGeometry(.28, .22, .2, 10), c(0x2a2620), 1, .93, -36.9); K.mesh(new T.CylinderGeometry(.25, .25, .03, 10), c(0xd8c478), 1, 1.04, -36.9); X(2.2, .82, -37, 2.8, .98, -36.7, 0x5a3a1e); K.mesh(new T.CylinderGeometry(.14, .16, .38, 8), c(LAUD), 3, 1.01, -36.9);
          K.tegu({ id: 'kali', x: 4.2, z: -36.9, r: 1.2, label: 'Joo kalja', fn: () => { const g = G(); g.fx('gulp'); g.say(g.P, K.pick(['hapu ja hea', 'see kali on tööd teinud', 'vaht ninas']), 2.2); if (!o.kali) { o.kali = 1; g.add(20, 'jõid talukalja'); } } });
          const taat = K.inimene({ x: -2.6, z: -33.2, a: 2.3, pose: 'seisab', nimi: 'peremees Jaak', look: { age: 70, hair: 0xd8d8d0, beard: true, top: 0x24221f }, jutt: ['mulk ei ole ihne, mulk on hoolas', 'lina tegi meid rikkaks', 'must kuub, punased paelad, nii käib', 'tallinlased küsivad wifit enne tere'] });
          K.asi('kummut', 4.5, -40.6, 0); K.asi('tool', -3.4, -35, H2);
          K.tegu({ id: 'vokk', x: -2.6, z: -35, r: 1.2, label: 'Kedra lõnga', fn: () => { const g = G(); g.fx('click'); g.say(taat, K.pick(['see oli tool, mitte vokk', 'niit läks sõlme nagu su elu', 'vokk on näitusel']), 2.6); } });
        }
      },
      naitus: {
        h: 3.8, tee(K) {
          const c = K.mat, G = () => K.G, o = K.o, X = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(col), s);
          tuba(K, -9, 16, 9, 29, 3.8, 0xd8c098, 0xc8c4bc);
          for (let x = -9; x < 9; x += .9) for (let j = 0; j < 3; j++) X(x + (j % 2) * .3, j * .42, 16, x + (j % 2) * .3 + .82, j * .42 + .38, 16.2, [0x9a958a, 0x7a756a, 0xaaa294][((x * 10 | 0) + j + 90) % 3]);
          K.takista(-9, 0, 16, 9, 1.3, 16.22);
          K.uks(0, 28.9, PI, { to: null, label: 'Mine õue', w: 1.8 });
          for (const x of [-5, 4]) K.valgus(x, 3.2, 22.5, 0xfff0d8, 8, 13);
          X(-8.8, 0, 17, -3.6, .15, 18.8, PUIT); kuub(K, -7.8, 17.8, 0, 0x1a181c, PUNA); kuub(K, -6.2, 17.8, 0, 0x1a181c, PUNA, 1); kuub(K, -4.6, 17.8, 0, 0xe8e2d0, TUME);
          const giid = K.inimene({ x: -3, z: 20.6, a: -.5, pose: 'seisab', nimi: 'giid Triinu', look: { age: 27, female: 1, hair: 0xd8b060, top: 0xa8322c }, jutt: ['Mulgimaal on neli vana kihelkonda', 'kuub on pikk ja must, vöö punane', 'sõled on hõbedast, mida suurem seda uhkem', 'proovi selga, pilti võib teha'] });
          K.tegu({ id: 'kuub', x: -6.2, z: 20, r: 1.4, label: 'Proovi mulgi kuube', fn: () => { const g = G(), n = o.kuub = (o.kuub || 0) + 1; g.say(giid, ['käised on pikad, kasva', 'NÄED VÄLJA NAGU PEREMEES', 'see oli naiste oma. sobib'][(n - 1) % 3], 2.8); if (n == 1) g.add(60, 'proovisid mulgi kuube'); } });
          X(3, 0, 17.4, 6, .9, 18.8, PUIT, true); X(3.3, .9, 17.7, 3.9, 1.15, 18.3, 0x2a2620); K.mesh(K.sph(.16, 8, 6), c(0xc8ced2), 4.7, 1.02, 18.1); X(5.2, .9, 17.8, 5.8, 1.05, 18.4, VALGE);
          K.tegu({ id: 'solg', x: 4.5, z: 20, r: 1.3, label: 'Vaata sõlge', fn: () => { const g = G(); g.say(g.P, K.pick(['suur nagu praepann', 'hõbe. ära hinga peale', 'sellega saab kaitsta ka'])); } });
          X(7.6, 0, 20, 8.8, 1, 24.5, LAUD, true); for (let z = 20.3; z < 24.4; z += .5) X(7.7, 1, z, 8.7, 1.06, z + .18, TUME);
          K.tegu({ id: 'lina', x: 6.8, z: 22, r: 1.3, label: 'Rapsi lina', fn: () => { const g = G(); g.fx('clank'); const n = o.lina = (o.lina || 0) + 1; g.say(g.P, ['raske töö', 'käed kiude täis', 'TERVE TUUS LINA'][(n - 1) % 3], 2.4); if (n == 3) g.add(50, 'rapsisid lina nagu päris mulk'); } });
          const ekraan = K.silt('MULGI KEEL\nmia = mina\nsia = sina', 2.6, 1.7, { bg: '#1c2a3a', fg: '#f0ece0' }); ekraan.position.set(-8.95, 1.9, 24); ekraan.rotation.y = H2;
          K.tegu({ id: 'keel', x: -7.6, z: 24, r: 1.3, label: 'Harjuta mulgi keelt', fn: () => { const g = G(); g.say(g.P, K.pick(['mia tahan õlut', 'sia maksad', 'tere, mia ole Tallinnast. vabandust']), 2.6); if (!o.keel) { o.keel = 1; g.add(30, 'rääkisid mulgi keelt'); } } });
          X(-2, .42, 23.5, 2, .5, 24.3, LAUD); for (const x of [-1.9, 1.8]) X(x, 0, 23.6, x + .1, .42, 24.2, TUME); K.takista(-2, 0, 23.5, 2, .5, 24.3); K.iste(0, 23.9, PI, { h: .5 });
        }
      },
      torn: {
        valis: true, auk: false, h: 2.8, tee(K) {
          const c = K.mat, G = () => K.G, o = K.o, Y = 9.6, X = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(col), s);
          K.pind(-15.8, 29.2, -10.2, 34.8, Y); X(-15.8, Y - .2, 29.2, -10.2, Y, 34.8, LAUD); X(-15.8, Y + 2.8, 29.2, -10.2, Y + 2.95, 34.8, PUIT);
          for (const [x0, z0, x1, z1] of [[-15.8, 29.2, -10.2, 29.2], [-15.8, 34.8, -10.2, 34.8], [-15.8, 29.2, -15.8, 34.8], [-10.2, 29.2, -10.2, 34.8]]) K.sein(x0, z0, x1, z1, { h: 2.8, t: .16, y: Y, m: c(0x8a623c), aken: [[2.8, 4.2, 1, 2.3]] });
          K.uks(-13, 34.6, PI, { to: null, label: 'Roni alla', w: 1.1, y: Y });
          K.valgus(-13, Y + 2.4, 32, 0xfff0d8, 4, 7);
          K.tegu({ id: 'vaade', x: -13, z: 30.2, y: Y, r: 1.4, label: 'Vaata üle Mulgimaa', fn: () => { const g = G(); g.say(g.P, K.pick(['põllud, metsad, rikkad naabrid', 'näen oma Opelit. roostet ka', 'siit paistab, et õlu on kaugel']), 2.8); if (!o.vaade) { o.vaade = 1; g.add(50, 'ronisid kuivatitorni'); } } });
          X(-11.2, Y, 30, -10.4, Y + .45, 31.2, PUIT, true); K.iste(-10.8, 30.6, -H2, { h: .45, y: Y });
        }
      }
    }
  });
}
