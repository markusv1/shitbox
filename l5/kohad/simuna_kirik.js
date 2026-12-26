// Simuna Siimona kirik: white walls, red roof, a tall west tower with a dark baroque helmet and spire; inside Ackermann's altar with twisted columns, the round pulpit, pews, organ, and the climb to the tower's lookout. Frame: the west front, +z out, the church runs to -z.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, SEIN = 0xe4ded0, ALUS = 0xa8a08c, KAT = 0x8a4434, KIIVER = 0x34454a, AKEN = 0x3c4e60, PUU = 0x5a3820, KULD = 0xc9a03a, Y = 24;
  // a pointed window or door standing on a wall that looks at a
  const kaar = (K, c, x, y, z, a, w, h) => { const s = new T.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(w / 2, h - w * .7); s.quadraticCurveTo(w / 2, h - w * .2, 0, h); s.quadraticCurveTo(-w / 2, h - w * .2, -w / 2, h - w * .7); K.mesh(new T.ShapeGeometry(s, 4), K.mat(c), x + Math.sin(a) * .05, y, z + Math.cos(a) * .05).rotation.y = a; };
  // a gable roof with its ridge along z
  const katus = (K, x, y, z0, z1, w, h) => { const s = new T.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(0, h); K.mesh(new T.ExtrudeGeometry(s, { depth: z1 - z0, bevelEnabled: false }), K.mat(SEIN), x, y, z0);
    for (const q of [-1, 1]) K.mesh(new T.BoxGeometry(Math.hypot(w / 2, h) + .4, .16, z1 - z0 + .4), K.mat(KAT), x + q * (w / 4 + .06), y + h / 2 + .08, (z0 + z1) / 2).rotation.z = -q * Math.atan2(h, w / 2); };
  const kere = (K, lahe) => { const M = c => K.mat(c), B = (x0, y0, z0, x1, y1, z1, c) => K.box(x0, y0, z0, x1, y1, z1, M(c), false);
    B(-4.5, -3, -8.5, 4.5, 30, 0, SEIN); B(-8.6, -3, -38, 8.6, 9, -3, SEIN); katus(K, 0, 9, -38, -3, 17.2, 7.4); B(-5.4, -3, -43, 5.4, 8, -38, SEIN); katus(K, 0, 8, -43, -38, 10.8, 5);
    K.mesh(K.cyl(5.4, 5.4, 11, 10), M(SEIN), 0, 2.5, -43); K.mesh(K.cyl(0, 5.8, 4.6, 10), M(KAT), 0, 10.3, -43); B(-15, -3, -30, -8.6, 5, -21, SEIN); katus(K, -11.8, 5, -30, -21, 6.4, 3);
    // the helmet: bell, lantern, small dome, needle
    const z = -4.25, tk = (r0, r1, h, y, c = KIIVER, n = 8) => K.mesh(K.cyl(r1, r0, h, n), M(c), 0, y + h / 2, z).rotation.y = PI / 8;
    B(-4.8, 30, -8.8, 4.8, 30.4, .3, ALUS); tk(5.6, 4.4, 2, 30.4); tk(4.4, 2.2, 3, 32.4); tk(2.2, 1.9, .6, 35.4); tk(1.9, 1.9, 4, 36, lahe ? SEIN : KIIVER); tk(2.4, 2, .5, 40); tk(2.3, 1.2, 2, 40.5); tk(1.2, .7, 1.4, 42.5); tk(1, .08, 7.6, 43.9); B(-.07, 51.5, z - .07, .07, 53.5, z + .07, KULD); B(-.55, 52.6, z - .06, .55, 52.75, z + .06, KULD);
    if (!lahe) return;
    B(-4.6, -3, -8.6, 4.6, .9, .1, ALUS); B(-4.65, 12.6, -8.65, 4.65, 13, .15, ALUS); B(-4.65, 21.6, -8.65, 4.65, 22, .15, ALUS);
    for (let i = 0; i < 4; i++) { const a = i * H2, x = Math.sin(a) * 4.5, w = -4.25 + Math.cos(a) * 4.25; for (const u of [-1.2, 1.2]) kaar(K, AKEN, x + Math.cos(a) * u, 23.6, w - Math.sin(a) * u, a, 1.5, 4.4); K.mesh(new T.CircleGeometry(.9, 12), M(AKEN), x * 1.012, 18, -4.25 + Math.cos(a) * 4.3).rotation.y = a; }
    kaar(K, ALUS, 0, 0, .01, 0, 3.2, 5.2); kaar(K, PUU, 0, 0, .05, 0, 2.4, 4.6); kaar(K, AKEN, 0, 7, 0, 0, 1.8, 4.6);
    for (const s of [-1, 1]) { for (let i = 0; i < 5; i++) { const q = -8 - i * 6.6; if (!(s < 0 && i >= 2 && i <= 3)) kaar(K, AKEN, s * 8.6, 2.2, q, s * H2, 1.7, 5); B(s * 8.6 - .3, -3, q - 3.6, s * 8.6 + .3, 6.5, q - 2.8, ALUS); } kaar(K, AKEN, s * 6.6, 2.4, -3, 0, 1.4, 4.4); kaar(K, AKEN, s * 5.4, 2.2, -40.5, s * H2, 1.3, 4); }
    kaar(K, AKEN, -15, 1.4, -25.5, -H2, 1.2, 2.6); };
  Koht({
    id: 'simuna_kirik', nimi: 'Simuna kirik', x: 95854.5, z: 40518.6, a: -1.28, r: 55, kaugus: 700, etak: [321219], takso: [95830, 40535, 0], tapp: [],
    valis(K) {
      kere(K, 1);
      K.takista(-4.5, -3, -8.5, 4.5, 30, 0); K.takista(-8.6, -3, -38, 8.6, 9, -3); K.takista(-5.4, -3, -48, 5.4, 9, -38); K.takista(-15, -3, -30, -8.6, 5, -21);
      K.pind(-1.8, 0, 1.8, 1.6, .06); K.box(-1.8, -2, 0, 1.8, .06, 1.6, K.mat(ALUS), false);
      K.uks(0, .1, 0, { to: 'kirik', label: 'Astu kirikusse', w: 2.4 });
    },
    kauge(K) { K.G?.W?.ground(95854.5, 40518.6); kere(K, 0); },
    sees: {
      kirik: { h: 9, valgus: { taevas: 0xfff6e4, maa: 0x8a7a66 }, tee(K) {
        const M = c => K.mat(c), o = K.o, G = () => K.G, B = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, M(c), s);
        K.pind(-8, -36, 8, -1, 0); B(-8.2, -.2, -36.2, 8.2, 0, -.8, 0x9a7a54); B(-.9, 0, -30, .9, .012, -1.2, 0x8f2e2c); B(-8.2, 9, -36.2, 8.2, 9.1, -.8, 0x8a6a46); for (let z = -33; z < 0; z += 4) B(-8, 8.7, z, 8, 9, z + .3, PUU);
        for (const [a, b, c, d] of [[-8.3, -36, -8.3, -1], [8.3, -36, 8.3, -1], [-8.5, -36.3, 8.5, -36.3], [-8.5, -.7, 8.5, -.7]]) K.sein(a, b, c, d, { h: 9, t: .6, m: M(0xede8da) });
        for (const s of [-1, 1]) for (let i = 0; i < 5; i++) { const z = -7 - i * 6.2; kaar(K, 0xaac4dc, s * 8, 2.2, z, -s * H2, 1.7, 5); }
        kaar(K, ALUS, 0, 0, -1, PI, 3, 4.4); kaar(K, PUU, 0, 0, -1.05, PI, 2.4, 4); K.uks(0, -1.1, PI, { to: null, label: 'Mine välja', w: 2.4 });
        kaar(K, PUU, 6, 0, -1, PI, 1.4, 2.6); K.uks(6, -1.1, PI, { to: 'torn', label: 'Roni torni' });
        const pk = []; for (let i = 0; i < 9; i++) for (const s of [-1, 1]) pk.push([s * 4.3, -8 - i * 2.3, PI]); K.kobar('kirikupink', pk, { w: 4.6, col: 0x8a6a48 });
        K.iste(2.6, -10.3, PI, { h: .45 }); K.iste(-2.6, -17.2, PI, { h: .45 });
        // the altar wall: twisted columns, figures, the painting
        B(-4, 0, -34.6, 4, .25, -32.4, 0xc9c2b2); K.pind(-4, -34.6, 4, -32.4, .25); B(-1.5, .25, -34.4, 1.5, 1.35, -33.6, 0xf4f1e8, true); B(-.5, .5, -33.6, .5, 1.3, -33.55, 0x8a2430);
        B(-3, .25, -35.9, 3, 6.4, -35.5, PUU); B(-3.2, 6.4, -35.95, 3.2, 6.8, -35.3, KULD); B(-1, 6.8, -35.9, 1, 8.2, -35.5, PUU); B(-1.1, 2.2, -35.5, 1.1, 5.6, -35.46, 0x2a3152); B(-.08, 2.6, -35.46, .08, 5.2, -35.43, 0x7a5030); B(-.55, 4.4, -35.46, .55, 4.55, -35.43, 0x7a5030); B(-.1, 3.4, -35.43, .1, 4.7, -35.4, 0xe7c7a4); B(-.5, 4.42, -35.43, .5, 4.52, -35.4, 0xe7c7a4);
        for (const s of [-1, 1]) for (const x of [1.45, 2.55]) { for (let i = 0; i < 14; i++) K.mesh(K.sph(.17, 7, 5), M(i % 2 ? KULD : 0x2f5a48), s * x + Math.sin(i * 1.6) * .05, 1.6 + i * .3, -35.3 + Math.cos(i * 1.6) * .05); K.mesh(K.cyl(.15, .22, .7, 7), M(0xd8c8a8), s * (x + .5), 3.2, -35.35); K.mesh(K.sph(.13, 7, 5), M(0xe7c7a4), s * (x + .5), 3.68, -35.35); }
        for (const x of [-1.1, 1.1]) { K.mesh(K.cyl(.03, .05, .4, 6), M(KULD), x, 1.55, -34); K.mesh(new T.ConeGeometry(.04, .13, 5), K.mat(0xffd060, { emissive: 0x886020 }), x, 1.82, -34); }
        // the round pulpit and the apostle
        { const x = -6.4, z = -29; K.mesh(K.cyl(.3, .4, 1.5, 8), M(PUU), x, .75, z); K.mesh(K.cyl(1.1, .35, .8, 16), M(0x2f5a48), x, 1.9, z); K.mesh(K.cyl(.85, 1.1, .8, 16), M(PUU), x, 2.7, z); K.mesh(K.cyl(1.15, 1.15, .1, 16), M(KULD), x, 2.3, z); K.mesh(K.cyl(.95, .95, .08, 16), M(KULD), x, 3.14, z); K.mesh(K.cyl(.2, 1.3, .8, 16), M(PUU), x, 5.4, z); K.ring(x, z, 1.1, 0, 4); }
        { const x = 6.4, z = -29; B(x - .4, 0, z - .4, x + .4, .9, z + .4, 0xc9c2b2, true); K.mesh(K.cyl(.18, .32, 1.1, 8), M(0x8a2430), x, 1.45, z); K.mesh(K.sph(.17), M(0xe7c7a4), x, 2.18, z); B(x - .45, 1.2, z + .2, x - .39, 2.5, z + .26, 0x8a8a90);
          K.tegu({ id: 'apostel', x: x - 1.2, z, label: 'Uuri puust apostlit', fn: () => { const g = G(); g.say(g.P, K.pick(['vist Siimon ise', 'käis 2007 kodus tagasi', 'tal on saag. ettevaatlik mees']), 2.6); if (!o.apostel) { o.apostel = 1; g.add(30, 'leidsid apostli'); } } }); }
        // organ at the back, above the door
        B(-3.4, 4.6, -3, 3.4, 4.9, -1, 0x8a6a46); for (const x of [-3.2, 3.2]) K.mesh(K.cyl(.14, .14, 4.6, 8), M(SEIN), x, 2.3, -2.9); K.ring(-3.2, -2.9, .2, 0, 5); K.ring(3.2, -2.9, .2, 0, 5);
        B(-2.4, 4.9, -2, 2.4, 6.2, -1, SEIN); for (let i = 0; i < 15; i++) { const u = (i - 7) * .3, h = 2.4 - Math.abs(Math.abs(i - 7) - 4) * .28; K.mesh(K.cyl(.1, .1, h, 6), M(0xc4ccd2), u, 6.2 + h / 2, -1.6); }
        const koster = K.inimene({ x: -2, z: -3.8, a: PI, nimi: 'köster Juhan', pose: 'seisab', jutt: ['torn on viiskümmend kolm meetrit', 'treppe on rohkem kui usku', 'altar on 1684. ära nõjatu', 'seinad meeter kaheksakümmend'], look: { top: 0x1c1c22, hair: 0xb0aaa0, glasses: 1, age: 63 } });
        K.tegu({ id: 'orel', x: 0, z: -3.6, label: 'Palu orelit', fn: () => { const g = G(); g.varu?.helid?.mangi('orel', g.P.p.x, g.P.p.z, .8); g.say(koster, K.pick(['vajutan. hoia kõrvu', 'see toru on kergelt nohus']), 2.4); if (!o.orel) { o.orel = 1; g.add(60, 'kuulasid Simuna orelit'); } } });
        B(4.6, 0, -6.4, 5.4, 1, -5.8, 0x2c2c30, true); for (let i = 0; i < 6; i++) K.mesh(K.cyl(.035, .035, .18, 5), M(0xf4eede), 4.75 + i % 3 * .25, 1.09, -6.25 + (i >> 1 & 1) * .25);
        const leek = new T.Mesh(new T.ConeGeometry(.04, .13, 5), new T.MeshBasicMaterial({ color: 0xffd060 })); leek.position.set(4.75, 1.25, -6.25); leek.visible = !!o.kuunal; K.g.add(leek); K.lahti(leek);
        K.tegu({ id: 'kuunal', x: 3.9, z: -6.1, label: 'Süüta küünal', fn: () => { const g = G(); leek.visible = true; g.say(g.P, K.pick(['vanaema jaoks', 'et tee koju leiaks', 'vaikselt, üks soov']), 2.4); if (!o.kuunal) { o.kuunal = 1; g.add(40, 'süütasid küünla'); } } });
        K.valgus(0, 7.5, -16, 0xfff0d4, 13, 28); K.valgus(0, 5, -32, 0xffe6bc, 8, 14);
      } },
      torn: { h: 4, valis: true, auk: false, tee(K) {
        const M = c => K.mat(c), o = K.o, G = () => K.G;
        K.pind(-3.9, -7.9, 3.9, -.6, Y); K.box(-4.45, Y - .2, -8.45, 4.45, Y, -.05, M(PUU), false); K.box(-4.45, Y + 4, -8.45, 4.45, Y + 4.1, -.05, M(PUU), false);
        const aken = [[2.85, 1.5, .7, 3], [5.25, 1.5, .7, 3]];
        for (const [a, b, c, d] of [[-4.2, -8.3, -4.2, -.2], [4.2, -8.3, 4.2, -.2], [-4.05, -8.2, 4.05, -8.2], [-4.05, -.3, 4.05, -.3]]) K.sein(a, b, c, d, { h: 4, y: Y, t: .45, m: M(0xcfc6b0), aken });
        // the bell and the hatch
        K.box(-3.9, Y + 3.3, -4.4, 3.9, Y + 3.55, -4.1, M(PUU), false); K.mesh(K.cyl(.35, .8, 1.1, 12), M(0x8a6a2a), 0, Y + 2.7, -4.25);
        K.box(2.3, Y, -2.2, 3.7, Y + .04, -.8, M(0x1c1814), false); K.uks(2.2, -1.5, -H2, { to: 'kirik', label: 'Roni alla', y: Y });
        K.tegu({ id: 'kell', x: 0, z: -3, y: Y, label: 'Löö kella', fn: () => { const g = G(); g.varu?.helid?.mangi('kell', g.P.p.x, g.P.p.z, .9); g.toast('BIMM... BAMM...'); g.say(g.P, K.pick(['kõrvad on nüüd mujal', 'kogu Simuna ärkas']), 2.4); if (!o.kell) { o.kell = 1; g.add(80, 'lõid Simuna kella'); } } });
        let v = null;
        K.tegu({ id: 'vaata', x: -2.6, z: -5.5, y: Y, label: 'Vaata kaugele', on: () => !G().P.sc, fn: () => { const g = G(), P = g.P; let t = 0; const [cx, cz] = K.linna(0, -4.25), yy = K.raam.y + Y + 2.2;
          v = P.sc = { x: P.p.x, y: P.p.y, z: P.p.z, face: P.face, pose: () => {}, out: [P.p.x, P.p.y, P.p.z, P.face], vaade: (cam, dt) => { t += dt || 0; const a = t * .2; cam.position.set(cx + Math.sin(a) * 6.5, yy, cz + Math.cos(a) * 6.5); cam.lookAt(cx + Math.sin(a) * 60, yy - 15, cz + Math.cos(a) * 60); } };
          g.say(P, K.pick(['Simuna peopesa peal', 'põllud nagu lapitekk', 'seal on pood. prioriteet']), 3); if (!o.vaade) { o.vaade = 1; g.add(100, 'vaatasid Simuna tornist'); } } });
        K.tegu({ id: 'aitab', x: 0, z: 0, r: 99, sc: 1, on: () => !!v && G().P.sc === v, label: 'Aitab vaatamisest', fn: () => { v = null; G().P.sc = null; } });
        K.valgus(0, Y + 3, -4, 0xfff0d0, 6, 10);
      } }
    }
  });
}
