// Asva viking village: a wooden fort of sharpened logs with an axe-throwing yard, and a smoky hall behind the big house's door.
{
  const T = THREE, PI = Math.PI;
  Koht({
    id: 'asva_x', nimi: 'Asva Viikingiküla', x: -100152.7, z: 112506.5, a: -11 * PI / 180, r: 45, kaugus: 400, etak: [8845551], takso: [-100139, 112552, -11 * PI / 180],
    valis(K) {
      const S = LaasSaare(K), G = () => K.G, H = (x, z) => S.maa(x, z), P = [0x7a5530, 0x6a4828, 0x855e36];
      // the big hall on the real outline: log walls and a high reed roof
      { const maja = (x0, x1, z0, z1, h, r) => { const m = (x0 + x1) / 2; S.kast(x0, -1, z0, x1, h, z1, 0x6e4c2e); K.takista(x0, -1.5, z0, x1, h, z1); for (let y = .5; y < h; y += .5) S.kast(x0 - .03, y, z0 - .03, x1 + .03, y + .06, z1 + .03, 0x4a3018);
          S.nelik(0xa89058, [x0 - .5, h - .3, z0 - .3], [x0 - .5, h - .3, z1 + .3], [m, r, z1 + .3], [m, r, z0 - .3]); S.nelik(0x957c4a, [x1 + .5, h - .3, z1 + .3], [x1 + .5, h - .3, z0 - .3], [m, r, z0 - .3], [m, r, z1 + .3]);
          for (const z of [z0, z1]) { S.nelik(0x7a5632, [x0, h, z], [x1, h, z], [m, r - .1, z]); for (const d of [-1, 1]) K.mesh(new T.BoxGeometry(.18, 1.6, .18), K.mat(0x3a2818), m + d * .45, r + .35, z).rotation.z = -d * .7; } };
        maja(-6.5, 6.4, -17, 15.85, 3.4, 8.4); maja(-10.2, 10.7, -6.3, 6.7, 2.6, 5.6);
        S.kast(-.8, 0, 15.85, .8, 2.4, 15.95, 0x2e1c0e); for (const x of [-.95, .8]) S.kast(x, 0, 15.85, x + .15, 2.6, 16, 0xc8a066); S.kast(-.95, 2.4, 15.85, .95, 2.6, 16, 0xc8a066); }
      K.uks(0, 16.1, 0, { to: 'hall', label: 'Astu halli', w: 1.6 });
      S.silt('ASVA VIIKINGIKÜLA\nkirves käib kaasas', 3.4, .85, -3.4, 2.3, 16.02, 0, { bg: '#4a3018', fg: '#f0dcae' });
      // the fort: sharpened logs round a yard, the gate towards the house
      const post = (x, z, h, i) => { const y = H(x, z); S.toru(x, y - .3, z, .22, .2, h + .3, P[i % 3], 6); K.mesh(new T.ConeGeometry(.2, .45, 6), K.mat(P[i % 3]), x, y + h + .22, z); };
      const sein = (ax, az, bx, bz) => { const L = Math.hypot(bx - ax, bz - az), n = Math.ceil(L / .43), a = Math.atan2(-(bz - az), bx - ax); for (let i = 0; i <= n; i++) post(ax + (bx - ax) * i / n, az + (bz - az) * i / n, 2.5 + (i % 4) * .08, i); for (let i = 0; i < 4; i++) { const x = ax + (bx - ax) * (i + .5) / 4, z = az + (bz - az) * (i + .5) / 4, y = H(x, z); K.kastR(x, z, a, L / 8 + .05, .22, y - .5, y + 3, null, true); } };
      sein(15, -14, 39, -14); sein(39, -14, 39, 12); sein(39, 12, 15, 12); sein(15, 12, 15, .6); sein(15, -3.4, 15, -14);
      for (const z of [-3.4, .6]) { post(15, z, 3.8, 1); post(14.6, z, 3.8, 2); K.ring(14.8, z, .5, H(15, z) - .5, H(15, z) + 4); }
      const yv = H(15, -1.4); S.kast(14.6, yv + 3.1, -3.4, 15, yv + 3.4, .6, 0x5a3a20); S.silt('LINNUS', 1.8, .5, 14.55, yv + 3.75, -1.4, -PI / 2, { bg: '#4a3018', fg: '#f0dcae' });
      // a longhouse with a turf roof in the far corner
      { const x0 = 18, x1 = 28, z0 = -13, z1 = -8, y = H(23, -10.5), m = (z0 + z1) / 2; S.kast(x0, y - .4, z0, x1, y + 1.7, z1, 0x6a4a2c); K.takista(x0, y - .5, z0, x1, y + 4, z1);
        S.nelik(0x5a7a3a, [x0 - .3, y + 1.6, z1 + .4], [x1 + .3, y + 1.6, z1 + .4], [x1 + .3, y + 3.5, m], [x0 - .3, y + 3.5, m]); S.nelik(0x4e6e34, [x1 + .3, y + 1.6, z0 - .4], [x0 - .3, y + 1.6, z0 - .4], [x0 - .3, y + 3.5, m], [x1 + .3, y + 3.5, m]);
        for (const x of [x0, x1]) S.nelik(0x6a4a2c, [x, y + 1.7, z0], [x, y + 1.7, z1], [x, y + 3.5, m]); S.kast(22.4, y, z1, 23.6, y + 1.5, z1 + .05, 0x2a1a0c);
        for (const x of [19.4, 21, 25.4, 27]) K.mesh(new T.CylinderGeometry(.45, .45, .08, 10).rotateX(PI / 2), K.mat(x % 2 > 1 ? 0xa03c2c : 0x2c5a80), x, y + 1, z1 + .08); }
      // fire with a pot, a bench
      const yf = H(22, 5); for (let i = 0; i < 8; i++) S.toru(22 + Math.cos(i * PI / 4) * .7, yf - .05, 5 + Math.sin(i * PI / 4) * .7, .16, .12, .22, 0x6a665e, 6); K.ring(22, 5, .9, yf - .5, yf + 1);
      const leek = K.mesh(new T.ConeGeometry(.3, .7, 7), new T.MeshBasicMaterial({ color: 0xff8a20 }), 22, yf + .4, 5); K.lahti(leek);
      K.asi('pink', 22, 7.6, PI, { y: H(22, 7.6) }); K.iste(22, 7.6, PI, { h: .45, y: H(22, 7.6) });
      // axe throwing at a log round by the east wall
      const yt = H(37.8, 1), tx = 38.2, ty = yt + 1.5, tz = 1;
      for (const [r, c, d] of [[.75, 0xc8a066, 0], [.55, 0xa03c2c, .02], [.36, 0xe8dcc0, .04], [.17, 0xa03c2c, .06]]) K.mesh(new T.CylinderGeometry(r, r, .1, 18).rotateZ(PI / 2), K.mat(c), tx - d, ty, tz);
      for (const z of [.3, 1.7]) S.toru(38.4, yt - .3, z, .09, .09, 1.6, 0x5a3a20, 6);
      const kirves = () => { const g = new T.Group(); const v = new T.Mesh(new T.BoxGeometry(.07, .6, .07), new T.MeshLambertMaterial({ color: 0x8a5a30 })), t = new T.Mesh(new T.BoxGeometry(.24, .18, .05), new T.MeshLambertMaterial({ color: 0x9aa2aa })); t.position.set(.11, .23, 0); g.add(v, t); K.g.add(g); K.lahti(g); return g; };
      for (let i = 0; i < 3; i++) { const x = 30.2, z = 3.4 + i * .3, k = kirves(); k.position.set(x, H(x, z) + .75, z); k.rotation.z = .3; }
      K.asi('laas_pakk', 30.2, 3.7, 0, { y: H(30.2, 3.7) });
      S.kast(30.9, H(31, 1) - .05, -1.5, 31.05, H(31, 1) + .04, 3, 0xe8dcc0);
      const lendav = kirves(); lendav.visible = false; let lend = null;
      const sell = K.inimene({ x: 29.5, z: -2.5, y: H(29.5, -2.5), a: .7, nimi: 'viiking Ulf', pose: 'seisab', jutt: ['kirves lendab, mitte sina', 'keera randmega. või ilma, peaasi et ette', 'kiivril polnud sarvi, ära küsi', 'linnus on puust, hing on rauast'], look: { top: 0x6a3a26, hair: 0xd8a850, beard: true, age: 40 } });
      K.tegu({ id: 'viska', x: 30.2, z: 1, y: H(30.2, 1), r: 1.6, label: 'Viska kirves', on: () => !lend, fn: () => {
        const r = Math.random(), p = r < .15 ? 3 : r < .45 ? 2 : r < .8 ? 1 : 0, kaugus = [1.1, .45, .27, .05][p], nurk = Math.random() * 6.3;
        lend = { t: 0, p, x0: 30.6, y0: H(30.6, 1) + 1.7, y: ty + Math.sin(nurk) * kaugus * (p ? 1 : .2) + (p ? 0 : .9), z: tz + Math.cos(nurk) * kaugus, x: tx - .28 }; lendav.visible = true; G().P.face = G().cv.yaw = K.raam.a + PI / 2; G().fx('pick'); } });
      K.tick((dt, t) => {
        leek.scale.set(1 + Math.sin(t * 7) * .08, 1 + Math.sin(t * 5.3) * .18, 1);
        const l = lend; if (!l) return; if (l.t > 1) return; l.t += dt / .7; const k = Math.min(1, l.t);
        lendav.position.set(l.x0 + (l.x - l.x0) * k, l.y0 + (l.y - l.y0) * k + Math.sin(k * PI) * .7, 1 + (l.z - 1) * k); lendav.rotation.z = -k * PI * 4 - .5;
        if (l.t < 1) return; G().fx('hit');
        G().say(sell, ['mööda! sein sai pihta', 'puu sees, hea küll', 'punane ring, tubli', 'KESKELE! Odin noogutab'][l.p], 2.4);
        if (l.p) S.korra('kirves', 60, 'viskasid kirve märklauda'); if (l.p == 3) S.korra('keskele', 120, 'kirves täpselt keskele');
        G().hiljem(1.4, () => { if (lend == l) { lend = null; lendav.visible = false; } });
      });
      S.lopp();
    },
    sees: {
      hall: { h: 4, valgus: { taevas: 0xffd8a8, maa: 0x3a2a1a }, tee(K) {
        const S = LaasSaare(K), G = () => K.G, x0 = -5.8, x1 = 5.8;
        S.tuba(x0, x1, -5, 15.6, 3.8, 0, 0x5a4230, 0x6a4a2c, 0x3a2818);
        for (let z = -3; z < 15; z += 3.5) { S.kast(x0, 3.5, z - .12, x1, 3.8, z + .12, 0x2e1e10); for (const x of [-4.2, 4.2]) { S.kast(x - .14, 0, z - .14, x + .14, 3.5, z + .14, 0x4a3018, true); } }
        for (const x of [x0 + .06, x1 - .06]) for (const z of [0, 6, 11]) K.mesh(new T.CylinderGeometry(.55, .55, .08, 12).rotateZ(PI / 2), K.mat(z == 6 ? 0x2c5a80 : 0xa03c2c), x, 2.1, z);
        // the long hearth and the tables
        S.kast(-.7, 0, 3, .7, .35, 8, 0x55504a, true); const leegid = [3.8, 5.5, 7.2].map(z => { const m = K.mesh(new T.ConeGeometry(.28, .7, 7), new T.MeshBasicMaterial({ color: 0xff8a20 }), 0, .7, z); K.lahti(m); return m; });
        K.valgus(0, 1.6, 5.5, 0xff9040, 7, 12);
        K.tick((dt, t) => leegid.forEach((m, i) => m.scale.y = 1 + Math.sin(t * (4 + i) + i) * .2));
        for (const x of [-2.6, 2.6]) { S.kast(x - .45, .7, 2.5, x + .45, .78, 9, 0x8a5c34, true); for (const z of [2.9, 8.6]) S.kast(x - .3, 0, z - .08, x + .3, .7, z + .08, 0x4a3018); for (let z = 3.2; z < 9; z += 1.4) { S.toru(x, .78, z, .09, .11, .18, 0x6a4a30); S.toru(x + .2, .78, z + .5, .18, .12, .06, 0xb09060); } K.asi('pink', x + Math.sign(x) * 1, 5.5, x > 0 ? -PI / 2 : PI / 2); K.iste(x + Math.sign(x) * 1, 5.5, x > 0 ? -PI / 2 : PI / 2, { h: .46 }); }
        // the chief's chair and the barrel
        S.kast(-.8, 0, -4.9, .8, .45, -3.9, 0x4a3018, true); S.kast(-.8, .45, -4.9, .8, 2.4, -4.65, 0x5a3a20); for (const x of [-.8, .65]) S.kast(x, .45, -4.7, x + .15, 1, -3.9, 0x5a3a20);
        const pealik = K.inimene({ x: 1.6, z: -3.6, a: 0, nimi: 'pealik Toomas', pose: 'joob', jutt: ['tere tulemast halli, rändur', 'tool on minu oma. proovi, kui julged', 'laev läks, mina jäin mõdu juurde', 'suits on tasuta'], look: { top: 0x5a2a20, hair: 0x8a3a18, beard: true, age: 50 } });
        K.iste(0, -4.3, 0, { h: .46 });
        K.asi('tynn', 4.9, -3.4, 0); K.asi('tynn', 4.9, -2.2, 0);
        K.inimene({ x: -4.9, z: 11.5, a: PI / 2, nimi: 'skald Liina', pose: 'seisab', jutt: ['laulan kangelastest ja ühest Opelist', 'refrään on pikk, istu', 'riimi kirvele pole, ma otsisin'], look: { woman: true, top: 0x3a5a3a, hair: 0xd8b060 } });
        K.tegu({ id: 'modu', x: 3.9, z: -2.8, r: 1.5, label: 'Võta mõdu, 3 €', fn: () => { if (G().who == 'habe') return G().say(pealik, 'sulle ainult viina, seda mul pole', 2.4); if (!S.ost(3, pealik)) return; G().take('beer'); G().say(pealik, 'meega tehtud, peaaegu', 2.4); } });
        S.lopp();
      } }
    }, tapp: []
  });
}
