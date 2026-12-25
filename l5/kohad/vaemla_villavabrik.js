// Vaemla villavabrik: a long white limestone barn of the old manor with two wings, still spinning wool: wool picker, carding drums, a spinning mule that runs to and fro, a shelf of socks to buy. Frame: along the long wing, -z to the road.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const KATUS = 0x6e6a66, SERV = 0xc2b9a4, PUU = 0x6a4428, RAUD = 0x3c4446, VILL = [0xe8e0cc, 0x8a7a66, 0x4a423a, 0xb8aa92];
  const lammas = (P, x, z, a, m) => { const c = Math.cos(a), s = Math.sin(a), at = (i, j) => [x + i * c + j * s, z - i * s + j * c]; for (const [j, r, y] of [[-.28, .3, .42], [0, .38, .4], [.28, .3, .42]]) { const [X, Z] = at(0, j); P.toru(m, X, y, Z, r * .7, r, .2, 8); P.toru(m, X, y + .2, Z, r, r * .5, .28, 8); } const [hx, hz] = at(0, .66); P.toru(0x2e2a26, hx, .72, hz, .14, .17, .26, 6); for (const [i, j] of [[-.16, -.25], [.16, -.25], [-.16, .25], [.16, .25]]) { const [X, Z] = at(i, j); P.toru(0x2e2a26, X, 0, Z, .05, .05, .45, 5); } };
  Koht({
    id: 'vaemla_villavabrik', nimi: 'Vaemla villavabrik', x: -109718, z: 66066, a: .829, r: 34, kaugus: 500, etak: [155401], takso: [-109718, 66035, -1.6],
    valis(K) {
      const L = LAAS_K, P = L.pliiats(K), M = L.kivi(K, 1);
      const W = [[-16.6, -12.2, 20, -2.5], [12.2, -2.5, 20, 11.2], [-12.4, -2.5, -5.7, 5]];
      for (const [x0, z0, x1, z1] of W) {
        for (const [ax, k, a, b, s] of [['x', z1, x0, x1, 1], ['x', z0, x0, x1, -1], ['z', x1, z0, z1, 1], ['z', x0, z0, z1, -1]]) { const p = (u, y) => ax == 'x' ? [u, y, k] : [k, y, u]; P.nel(M, p(a, 0), p(b, 0), p(b, 4.2), p(a, 4.2), ax == 'x' ? [0, 0, s] : [s, 0, 0], [[a / 4, 0], [b / 4, 0], [b / 4, 1.05], [a / 4, 1.05]]); }
        L.katus(P, x0, z0, x1, z1, 4.2, 7.6, KATUS, M); K.takista(x0, -2, z0, x1, 6, z1);
      }
      const aken = (x, z, a) => { const c = Math.cos(a), s = Math.sin(a), q = (i, y, d) => [x + i * c + d * s, y, z - i * s + d * c], f = (m, i0, y0, i1, y1, d) => P.nel(m, q(i0, y0, d), q(i1, y0, d), q(i1, y1, d), q(i0, y1, d), [s, 0, c]); f(0x8a3a2e, -.7, 1.1, .7, 2.8, .03); f(0x34465a, -.58, 1.22, .58, 2.68, .05); f(0xe8e4d8, -.04, 1.22, .04, 2.68, .07); f(0xe8e4d8, -.58, 2.2, .58, 2.27, .07); };
      for (const x of [-13.5, -8.5, -3.5, 1.5, 6.5, 16]) aken(x, -12.2, PI);
      for (const x of [-2.5, 1.5, 5.5, 9.5]) aken(x, -2.5, 0);
      for (const z of [-8, -3, 3, 8]) aken(20, z, H2); for (const z of [2, 7]) aken(12.2, z, -H2); aken(-16.6, -7.3, -H2); aken(-9, 5, 0);
      // the door on the road side with its sign, chimney, wool sacks, three sheep and a pen
      P.kast(SERV, 10.9, 0, -12.3, 12.7, 2.8, -12.2); P.kast(PUU, 11.1, 0, -12.34, 12.5, 2.6, -12.28); P.kast(0x2a1a10, 11.78, 0, -12.36, 11.82, 2.6, -12.34); P.kast(0x9a958a, 10.6, 0, -13.1, 13, .12, -12.2);
      P.kast(0x8a5a48, -6.5, 6.2, -7.8, -5.6, 9, -6.9); P.kast(0x5a5450, -6.6, 9, -7.9, -5.5, 9.2, -6.8);
      for (const [x, z, i] of [[9.4, -13, 0], [8.6, -12.9, 3], [9, -13.6, 1]]) { P.toru(VILL[i], x, 0, z, .34, .42, .5, 7, i); P.toru(VILL[i], x, .5, z, .42, .14, .34, 7, i); K.ring(x, z, .4, 0, .9); }
      for (const [x, z, a, m] of [[-2, 3.4, .7, VILL[0]], [1.4, 6, -1.8, VILL[3]], [4.6, 3, 2.6, VILL[0]]]) { lammas(P, x, z, a, m); K.ring(x, z, .55, 0, 1.1); }
      for (let x = -4; x <= 8; x += 2) { P.kast(PUU, x - .06, 0, 8.4, x + .06, 1, 8.52); } for (const y of [.5, .85]) P.kast(PUU, -4, y, 8.43, 8, y + .08, 8.49); K.takista(-4, -1, 8.4, 8, 1, 8.52);
      P.lopp();
      const s = K.silt('VAEMLA VILLAVABRIK', 4.6, .7, { bg: '#f0ead8', fg: '#5a2a20' }); s.position.set(9.5, 3.4, -12.3); s.rotation.y = PI;
      K.uks(11.8, -12.35, PI, { to: 'vabrik', label: 'Astu villavabrikusse', w: 1.4 });
      K.tegu({ id: 'lammas', x: 1, z: 7.4, r: 2.6, label: 'Määgi lammastele', fn: () => { const g = K.G; g.say(g.P, 'MÄÄÄ', 1.8); g.hiljem(1.6, () => g.toast(K.pick(['lammas vaatas mööda', 'MÄÄÄ-ÄÄ', 'lammas ei võta sind tõsiselt']), '')); if (!K.o.maa) { K.o.maa = 1; g.add(30, 'rääkisid lambaga'); } } });
    },
    sees: {
      vabrik: { h: 4, valgus: { taevas: 0xfff0da, maa: 0x7a6a54 }, tee(K) {
        const L = LAAS_K, P = L.pliiats(K), V = K.mat(0xece8dc, { emissive: 0x24221e }), o = K.o;
        K.pind(-16.2, -11.9, 19.6, -2.9, 0);
        for (let i = 0; i < 15; i++) { const z = -11.8 + i * .6; P.nel(i % 2 ? 0x8a6a48 : 0x7c5e40, [-16.2, 0, z], [19.6, 0, z], [19.6, 0, z + .6], [-16.2, 0, z + .6], [0, 1, 0]); }
        L.sein(K, P, 'x', -12, -16.2, 19.6, 4, { t: .4, m: V, kylg: 1, aken: [[11.8, 1.4, 0, 2.6, 0]] }); L.sein(K, P, 'x', -2.7, -16.2, 19.6, 4, { t: .4, m: V, kylg: -1 }); L.sein(K, P, 'z', -16.4, -11.8, -2.9, 4, { t: .4, m: V, kylg: 1 }); L.sein(K, P, 'z', 19.8, -11.8, -2.9, 4, { t: .4, m: V, kylg: -1 });
        P.nel(0xb89c74, [-16.2, 4, -11.8], [19.6, 4, -11.8], [19.6, 4, -2.9], [-16.2, 4, -2.9], [0, -1, 0]); for (let x = -13; x < 19; x += 4.5) { P.kast(PUU, x - .12, 3.75, -11.8, x + .12, 4, -2.9); }
        P.kast(PUU, 11.1, 0, -11.83, 12.5, 2.6, -11.78);
        for (const [x, z] of [[-12, -11.8], [-6, -11.8], [0, -11.8], [6, -11.8], [-12, -2.9], [-4, -2.9], [4, -2.9], [12, -2.9]]) { const c = z < -5 ? 1 : -1, q = (i, y) => [x + i, y, z + .02 * c]; P.nel(K.mat(0xbcd4e4, { emissive: 0x556a7a }), q(-.6, 1.2), q(.6, 1.2), q(.6, 2.6), q(-.6, 2.6), [0, 0, c]); P.kast(0x8a3a2e, x - .04, 1.2, z + .02 * c - .03, x + .04, 2.6, z + .02 * c + .03); }
        const tk = (x0, z0, x1, z1, h = 1.6) => K.takista(x0, -1, z0, x1, h, z1);
        // wool picker: a red drum box, fleece heaps beside it
        P.kast(0x8a3a2e, -15, 0, -11.2, -12.6, 1.1, -9.4); P.kast(RAUD, -14.8, 1.1, -11, -12.8, 1.2, -9.6); tk(-15, -11.2, -12.6, -9.4);
        for (const [x, z, i, r] of [[-15.2, -8.4, 0, .5], [-14.2, -8.2, 1, .4], [-11.6, -10.9, 2, .55], [-15.4, -4, 0, .7], [-14, -3.7, 3, .55], [-12.8, -3.9, 1, .45]]) { P.toru(VILL[i], x, 0, z, r * .8, r, r * .5, 8, i); P.toru(VILL[i], x, r * .5, z, r, r * .2, r * .8, 8, i); K.ring(x, z, r * .9, 0, 1); }
        // carding machine frame
        for (const z of [-10.9, -9.1]) { P.kast(0x2e4a3a, -8.6, 0, z - .08, -3.4, 1, z + .08); } tk(-8.6, -11, -3.4, -9, 1.8); P.kast(VILL[0], -3.4, .75, -10.7, -2.5, .85, -9.3); P.kast(PUU, -2.6, 0, -10.7, -2.5, .75, -10.6); P.kast(PUU, -2.6, 0, -9.4, -2.5, .75, -9.3);
        // spinning mule: the creel with bobbins and the rails of the carriage
        for (const x of [-1, 10]) P.kast(RAUD, x - .06, 0, -11.3, x + .06, 1.5, -11.1); P.kast(RAUD, -1, 1.45, -11.3, 10, 1.55, -11.1); for (let i = 0; i < 22; i++) P.toru(VILL[i % 4], -.7 + i * .49, 1.55, -11.2, .12, .09, .34, 7);
        for (const x of [-.6, 4.5, 9.6]) P.kast(RAUD, x - .05, 0, -11, x + .05, .08, -7.6); tk(-1.1, -11.4, 10.1, -7.6, 1.8);
        // the counter and the shelf of socks
        P.kast(PUU, 13.6, 0, -6.6, 17.4, 1, -5.8); P.kast(0x9a7a54, 13.5, 1, -6.7, 17.5, 1.08, -5.7); tk(13.6, -6.6, 17.4, -5.8, 1.2);
        for (const y of [1, 1.7, 2.4]) { P.kast(PUU, 19.2, y - .06, -10.5, 19.6, y, -5); for (let i = 0; i < 9; i++) { const z = -10.2 + i * .6, c = VILL[(i + (y * 3 | 0)) % 4]; P.kast(c, 19.25, y, z - .16, 19.45, y + .42, z + .02); P.kast(c, 19.25, y, z - .16, 19.45, y + .14, z + .24); P.kast(0x8a3a2e, 19.24, y + .32, z - .17, 19.46, y + .37, z + .03); } }
        tk(19.1, -10.6, 19.6, -5, 3);
        for (let i = 0; i < 5; i++) { P.toru(VILL[i % 4], 14 + i * .7, 1.08, -6.2, .14, .14, .22, 8); }
        P.lopp();
        const trumm = (x, y, z, r, w, m) => { const g = new T.Group(); g.position.set(x, y, z); const q = K.mesh(new T.CylinderGeometry(r, r, w, 9), K.mat(m, { flatShading: true })); q.rotation.x = H2; g.add(q); for (let i = 0; i < 4; i++) { const k = K.mesh(new T.BoxGeometry(r * 2.1, .05, w * .96), K.mat(RAUD)); k.rotation.z = i * PI / 4; g.add(k); } K.g.add(g); K.lahti(g); return g; };
        const rullid = [trumm(-13.8, 1.55, -10.3, .42, 1.3, 0x8a8e90), trumm(-7.6, 1.25, -10, .62, 1.7, VILL[0]), trumm(-6.1, 1.2, -10, .4, 1.7, 0x8a8e90), trumm(-4.8, 1.15, -10, .5, 1.7, VILL[3]), trumm(-3.8, .95, -10, .24, 1.7, 0x8a8e90)];
        const vanker = new T.Group(), osa = (geo, m, x, y, z) => vanker.add(K.mesh(geo, K.mat(m), x, y, z));
        osa(new T.BoxGeometry(10.4, .24, .5), 0x2e4a3a, 4.5, .62, 0); for (let i = 0; i < 22; i++) { osa(new T.CylinderGeometry(.02, .02, .5, 5), 0xb8bcc0, -.4 + i * .467, .99, 0); osa(new T.CylinderGeometry(.07, .04, .18, 6), VILL[i % 4], -.4 + i * .467, .93, 0); } for (const x of [-.5, 4.5, 9.5]) osa(new T.BoxGeometry(.1, .55, .1), RAUD, x, .28, 0);
        K.g.add(vanker); K.lahti(vanker);
        const niit = new T.Group(); for (let i = 0; i < 22; i++) niit.add(K.mesh(new T.BoxGeometry(.012, .012, 1), K.mat(VILL[0]), -.4 + i * .467, 0, 0)); K.g.add(niit); K.lahti(niit);
        let kaib = o.kaib ?? 1, f = 0; const sea = () => { const z = -9.6 + Math.sin(f) * 1.5; vanker.position.z = z; const a = [1.72, -11.15], b = [1.2, z], dz = b[1] - a[1], dy = b[0] - a[0]; niit.position.set(0, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); niit.rotation.x = Math.atan2(-dy, dz); niit.scale.z = Math.hypot(dy, dz); };
        sea(); let tuks = 0; K.tick(dt => { if (!kaib) return; f += dt * .8; for (let i = 0; i < rullid.length; i++) rullid[i].rotation.z += dt * (i % 2 ? -2.2 : 1.7); sea(); if ((tuks -= dt) < 0) { tuks = 2.4; K.G.varu.helid?.mangi('kolks', K.G.P.p.x, K.G.P.p.z, .12); } });
        K.valgus(-9, 3.4, -7, 0xffe8c0, 9, 14); K.valgus(4, 3.4, -6, 0xffe8c0, 9, 14); K.valgus(15, 3.4, -7, 0xffdca8, 7, 11);
        K.uks(11.8, -11.8, 0, { to: null, label: 'Mine välja', w: 1.4 });
        const perenaine = K.inimene({ x: 15.5, z: -7.6, a: 0, nimi: 'perenaine Tiiu', pose: 'seisab', jutt: ['värvi ei pane, lammas ise värvis', 'masinad on vanemad kui mina', 'sokk soojaks, pea selgeks', 'sõrmi trumlite vahele ei pane', 'saarel käiakse suvel ka villastega'], look: { top: 0x7a4a3a, hair: 0x9a8a74, age: 58, female: 1 } });
        K.inimene({ x: -10.6, z: -8, a: PI + .6, nimi: 'masinist Arvo', pose: 'tootab', jutt: ['see on villahunt. hammustab', 'kraasmasin teeb pilve', 'vanker käib edasi-tagasi terve päeva', 'kui kolksub, on kõik hästi'], look: { top: 0x34506a, hair: 0x5a4a3a, age: 49 } });
        const G = () => K.G;
        K.tegu({ id: 'sokid', x: 15.5, z: -4.6, r: 1.9, label: 'Osta sokid · 8 €', fn: () => { const g = G(); if (!g.maksa?.(8)) return g.say(perenaine, 'raha enne, sokk pärast', 2.4); g.varu.helid?.mangi('klirin', g.P.p.x, g.P.p.z, .6); o.sokid = (o.sokid || 0) + 1; g.toast(['villased sokid jalas', 'teine paar peale', 'jalad on juba saun'][Math.min(2, o.sokid - 1)], o.sokid == 1 ? 'huge' : ''); g.say(perenaine, K.pick(['kanna terviseks', 'kratsivad nagu peab', 'need peavad sind ennast üle']), 2.6); if (o.sokid == 1) g.add(200, 'ostsid Hiiumaa villased sokid'); } });
        K.tegu({ id: 'masin', x: 4.5, z: -6.6, r: 2, label: () => kaib ? 'Peata ketrusmasin' : 'Pane ketrusmasin käima', fn: () => { kaib = o.kaib = kaib ? 0 : 1; G().say(G().P, kaib ? 'vanker liigub' : 'vaikus. kõrvad kohisevad', 2.4); } });
        K.tegu({ id: 'katsu', x: -13.6, z: -5.4, r: 2, label: 'Katsu villa', fn: () => { G().say(G().P, K.pick(['pehme nagu lammas', 'lõhnab ka nagu lammas', 'siia magaks ära']), 2.4); if (!o.katsu) { o.katsu = 1; G().add(30, 'katsusid villa'); } } });
      } }
    }, tapp: []
  });
}
