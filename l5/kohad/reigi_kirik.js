// Reigi kirik: white country church in Pihla, high roof, west tower with a low pointed spire and the lily vane, a small chapel and old trees in the churchyard; inside a board vault, pews and a ship model. Frame: +x east, +z south.
{
  const PI = Math.PI, VA = 0xf1ede2, HALL = 0xc6bfae, KATUS = 0x9a4a36, TUME = 0x3a2a1e, PUU = 0x8a6a48, X = -127685, Z = 48854;
  const aknad = [-5, .5, 6, 11.5];
  const kirik = (K, P, L, lahe) => {
    const am = aknad.map(u => [u, 1.4, 2.2, 4.8, 1]);
    for (const [z, s] of [[6.6, 1], [-7.4, -1]]) { L.sein(K, P, 'x', z, -9, 15, 7.2, { t: .6, m: VA, serv: HALL, tahke: lahe ? 1 : 0, kylg: 0 }); if (lahe) for (const [u] of am) L.aken(P, u, 2.2, z + s * .31, s > 0 ? 0 : PI, 1.4, 3.6, HALL); }
    L.sein(K, P, 'z', -8.7, -7.4, 6.6, 7.2, { t: .6, m: VA, serv: HALL, tahke: lahe ? 1 : 0 });
    // the east end: five sides
    const A = [[15, -7.4], [20, -3.4], [20, 2.8], [15, 6.6]];
    for (let i = 0; i < 3; i++) { const [ax, az] = A[i], [bx, bz] = A[i + 1], l = Math.hypot(bx - ax, bz - az), n = [(bz - az) / l, 0, -(bx - ax) / l], N = n[0] < 0 ? [-n[0], 0, -n[2]] : n; P.nel(VA, [ax, -.5, az], [bx, -.5, bz], [bx, 7.2, bz], [ax, 7.2, az], N); P.kolm(KATUS, [ax + N[0] * .3, 7.1, az + N[2] * .3], [bx + N[0] * .3, 7.1, bz + N[2] * .3], [15, 12.9, -.4], [N[0], 1, N[2]]); if (lahe) { L.aken(P, (ax + bx) / 2 + N[0] * .03, 2.2, (az + bz) / 2 + N[2] * .03, Math.atan2(N[0], N[2]), 1.2, 3.4, HALL); for (let k = 0; k <= 4; k++) K.ring(ax + (bx - ax) * k / 4, az + (bz - az) * k / 4, .6, -2, 8); } }
    L.katus(P, -9, -7.4, 15, 6.6, 7.2, 13, KATUS, VA, .4);
    // tower
    for (const [z, s] of [[-4, -1], [2.8, 1]]) { P.nel(VA, [-16, -.5, z], [-9, -.5, z], [-9, 15, z], [-16, 15, z], [0, 0, s]); if (lahe) { L.aken(P, -12.5, 5, z + s * .02, s > 0 ? 0 : PI, .9, 2.2, HALL); L.aken(P, -12.5, 11.6, z + s * .02, s > 0 ? 0 : PI, 1.1, 2.2, HALL, 0x241c18); } }
    for (const [x, s] of [[-16, -1], [-9, 1]]) P.nel(VA, [x, -.5, -4], [x, -.5, 2.8], [x, 15, 2.8], [x, 15, -4], [s, 0, 0]);
    P.kast(HALL, -16.15, 14.7, -4.15, -8.85, 15.05, 2.95);
    P.toru(KATUS, -12.5, 15, -.6, 5, 2.2, 2.2, 4, PI / 4); P.toru(KATUS, -12.5, 17.2, -.6, 2.2, .12, 4.2, 4, PI / 4);
    P.kast(0x2a2a2c, -12.55, 21.3, -.65, -12.45, 23.2, -.55); for (const [x0, y0, x1, y1] of [[-12.5, 22.4, -11.6, 22.7], [-11.9, 22.7, -11.6, 23.1], [-12.1, 22.6, -11.9, 22.95]]) P.kast(0xc8a040, x0, y0, -.62, x1, y1, -.58); P.toru(0xc8a040, -12.5, 23.2, -.6, .16, .16, .3, 6);
    if (!lahe) return;
    L.aken(P, -16.02, 4.4, -.6, -PI / 2, 1.2, 2.6, HALL);
    L.kaar(P, HALL, -16.03, 0, -.6, -PI / 2, 2.3, 3.3, .02); L.kaar(P, TUME, -16.05, 0, -.6, -PI / 2, 1.8, 3, .05); P.kast(0x22160e, -16.12, 0, -.63, -16.09, 2.2, -.57);
    P.kast(HALL, -16.1, 3.45, -1.05, -16, 4.2, -.15); P.kast(0x8a2a2a, -16.13, 3.6, -.85, -16.1, 4.05, -.35);
    K.takista(-16, -1, -4, -9, 15, 2.8); P.kast(0x8d887e, -17, -.3, -1.8, -16, .08, .6);
  };
  Koht({
    id: 'reigi_kirik', nimi: 'Reigi kirik', x: X, z: Z, a: 0, r: 45, kaugus: 600, etak: [154452], takso: [-127683, 48881, 1.6], tapp: [],
    valis(K) {
      const L = LAAS_K, P = L.pliiats(K); let s = 7; const R = () => (s = s * 16807 % 2147483647) / 2147483647;
      kirik(K, P, L, 1);
      // chapel over the family vault
      const kx = -19, kz = -18; P.toru(VA, kx, -.5, kz, 3.2, 3.2, 4, 8, PI / 8); P.toru(KATUS, kx, 3.5, kz, 3.6, .2, 2.8, 8, PI / 8); P.kast(0x2a2a2c, kx - .04, 6.2, kz - .04, kx + .04, 7.4, kz + .04); P.kast(0x2a2a2c, kx - .35, 6.85, kz - .04, kx + .35, 6.93, kz + .04);
      L.kaar(P, HALL, kx, 0, kz + 2.97, 0, 1.6, 2.5, .03); L.kaar(P, TUME, kx, 0, kz + 2.97, 0, 1.2, 2.2, .06); K.ring(kx, kz, 3.15, -2, 6);
      // old crosses and stones
      for (const [x, z, t] of [[10, -14, 1], [13, -15, 0], [16, -13, 1], [11, -18, 0], [15, -19, 1], [19, -17, 0], [8, -20, 1], [22, -12, 1], [-11, -15, 0], [-8, -19, 1]]) { if (t) { P.kast(0x2e2c2a, x - .05, -.3, z - .05, x + .05, 1.15, z + .05); P.kast(0x2e2c2a, x - .32, .72, z - .04, x + .32, .82, z + .04); } else P.kast(0x8c8a82, x - .35, -.3, z - .1, x + .35, .75, z + .1); K.takista(x - .3, -1, z - .1, x + .3, 1, z + .1); }
      for (const [x, z, k] of [[-20, 9, 1.1], [-9, 14, .9], [8, 15, 1], [21, 13, 1.15], [27, -5, .9], [4, -18, 1.05], [-27, -7, 1], [25, -20, .85]]) { P.toru(0x5a4632, x, -.5, z, .42 * k, .28 * k, 4.2 * k, 7); K.ring(x, z, .45 * k, -2, 5); for (let i = 0; i < 5; i++) { const px = x + (R() - .5) * 3 * k, pz = z + (R() - .5) * 3 * k, py = (3.2 + R() * 2.8) * k, r = (1.3 + R()) * k, c = [0x3f6a34, 0x4a7a3a, 0x365c30][i % 3]; P.toru(c, px, py, pz, r * .5, r, r * .6, 7, i); P.toru(c, px, py + r * .6, pz, r, .1, r * .9, 7, i); } }
      for (const x of [-3, 4]) { P.kast(PUU, x - .9, .38, 10.6, x + .9, .48, 11.1); P.kast(PUU, x - .9, .6, 11.08, x + .9, 1, 11.16); for (const d of [-.75, .75]) P.kast(TUME, x + d - .05, -.2, 10.65, x + d + .05, .38, 11.1); K.iste(x, 10.82, PI, { h: .48 }); }
      P.lopp();
      K.uks(-16, -.6, -PI / 2, { to: 'kirik', label: 'Mine kirikusse', w: 1.8 });
      const ytle = (id, l) => LAAS.ytle(K, id, l);
      K.tegu({ id: 'torn', x: -20, z: 4, r: 2, label: 'Vaata torni', fn: () => ytle('torn', ['liilia tipus. peen värk', 'valge nagu pestud lina', 'tuul keerab lille ringi']) });
      K.tegu({ id: 'kabel', x: kx, z: kz + 4.2, r: 1.8, label: 'Seisa kabeli ees', fn: () => ytle('kabel', ['siin ollakse tasa', 'vana perekonna rahupaik', 'müts maha, poisid']) });
    },
    kauge(K) { World.ground(X, Z); const P = LAAS_K.pliiats(K); kirik(K, P, LAAS_K, 0); P.lopp(); },
    sees: {
      kirik: { h: 8, tee(K) {
        const L = LAAS_K, P = L.pliiats(K), G = K.G, o = K.o, SEIN = 0xf4f0e4, LAGI = 0x9a7652, x0 = -8, x1 = 14, z0 = -6, z1 = 6;
        K.pind(x0, z0, x1, z1, 0);
        for (let i = 0; i < 24; i++) P.nel(i % 2 ? 0x8a6c4c : 0x93754f, [x0, 0, z0 + i * .5], [x1, 0, z0 + i * .5], [x1, 0, z0 + i * .5 + .5], [x0, 0, z0 + i * .5 + .5], [0, 1, 0]);
        P.nel(0xa8483a, [x0, .005, -.9], [10, .005, -.9], [10, .005, .9], [x0, .005, .9], [0, 1, 0]);
        for (const [z, s] of [[z0, 1], [z1, -1]]) { P.nel(SEIN, [x0, 0, z], [x1, 0, z], [x1, 4.6, z], [x0, 4.6, z], [0, 0, s]); for (const x of [-5, .5, 6, 11.5]) L.aken(P, x, 1.6, z + s * .02, s > 0 ? 0 : PI, 1.3, 2.8, 0xd8d2c0, 0xb8d4e8); K.takista(x0, -1, z - (s > 0 ? .5 : 0), x1, 6, z + (s < 0 ? .5 : 0)); }
        // board vault, like the bottom of a boat
        const V = []; for (let i = 0; i <= 10; i++) { const a = i / 10 * PI; V.push([4.6 + Math.sin(a) * 2.6, -Math.cos(a) * 6]); }
        for (let i = 0; i < 10; i++) { const [ay, az] = V[i], [by, bz] = V[i + 1]; P.nel(i % 2 ? LAGI : 0xa8845c, [x0, ay, az], [x1, ay, az], [x1, by, bz], [x0, by, bz], [0, -1, -(az + bz) / 20]); for (const [x, n] of [[x0, 1], [x1, -1]]) P.kolm(SEIN, [x, 4.6, 0], [x, ay, az], [x, by, bz], [n, 0, 0]); }
        for (let x = x0 + 3.5; x < x1; x += 5) for (let i = 0; i < 10; i++) { const [ay, az] = V[i], [by, bz] = V[i + 1]; P.nel(TUME, [x - .1, ay - .06, az], [x + .1, ay - .06, az], [x + .1, by - .06, bz], [x - .1, by - .06, bz], [0, -1, 0]); }
        for (const [x, n] of [[x0, 1], [x1, -1]]) { P.nel(SEIN, [x, 0, z0], [x, 0, z1], [x, 4.6, z1], [x, 4.6, z0], [n, 0, 0]); K.takista(x - (n > 0 ? .5 : 0), -1, z0, x + (n < 0 ? .5 : 0), 6, z1); }
        L.kaar(P, TUME, x0 + .02, 0, 0, PI / 2, 1.8, 2.9, .02);
        // pews
        for (let i = 0; i < 6; i++) for (const s of [-1, 1]) { const x = -2.6 + i * 1.45, za = s * 1.3, zb = s * 4.6, lo = Math.min(za, zb), hi = Math.max(za, zb); P.kast(PUU, x - .15, .38, lo, x + .3, .46, hi); P.kast(0x705238, x - .25, .4, lo, x - .15, 1.05, hi); for (const z of [lo, hi]) P.kast(0x705238, x - .3, 0, z - .06, x + .35, .75, z + .06); K.takista(x - .25, 0, lo, x - .12, 1.05, hi); if (i % 2 == 0) K.iste(x + .1, s * 1.9, PI / 2, { h: .46 }); }
        // altar with its picture
        P.kast(0xb8ac94, 10.6, 0, -3, 14, .25, 3); K.pind(10.6, -3, 14, 3, .25); P.kast(SEIN, 12.4, .25, -1.4, 13.3, 1.2, 1.4); P.kast(0x7a1f26, 12.34, .5, -.9, 12.4, 1.22, .9); K.takista(12.3, 0, -1.4, 14, 1.3, 1.4);
        P.kast(0xc8a040, 13.9, 1.3, -1.3, 14, 4.3, 1.3); P.kast(0x2c3a5c, 13.86, 1.5, -1.1, 13.9, 4.1, 1.1); P.kast(0xd8c8a0, 13.83, 1.9, -.09, 13.86, 3.7, .09); P.kast(0xd8c8a0, 13.83, 3.1, -.55, 13.86, 3.27, .55); P.toru(0xc8a040, 13.9, 4.3, 0, 1, .05, .9, 3);
        for (const z of [-1.1, 1.1]) { P.kast(0xc8a040, 12.6, 1.2, z - .06, 12.72, 1.5, z + .06); P.kast(0xf8f4e8, 12.63, 1.5, z - .03, 12.69, 1.85, z + .03); P.kast(K.mat(0xffd070, { emissive: 0xc88020 }), 12.63, 1.86, z - .03, 12.69, 1.98, z + .03); }
        // pulpit
        P.toru(0x6a4a30, 10, 0, -4.6, .3, .3, 1.3, 6); P.toru(PUU, 10, 1.3, -4.6, .5, .9, .2, 8); P.toru(0x7a5a3c, 10, 1.5, -4.6, .9, .9, 1, 8); P.toru(0xc8a040, 10, 2.5, -4.6, .96, .96, .1, 8); K.ring(10, -4.6, .9, 0, 3);
        // organ loft over the door
        P.kast(0x6a4a30, x0, 3.3, z0, -5.6, 3.55, z1); P.kast(PUU, -5.7, 3.55, z0, -5.6, 4.35, z1); for (const z of [-3.2, 3.2]) { P.toru(SEIN, -5.75, 0, z, .18, .18, 3.3, 8); K.ring(-5.75, z, .2); }
        P.kast(0x5a3c28, -7.95, 3.55, -2.2, -7.2, 4.4, 2.2); for (let i = 0; i < 15; i++) { const z = -1.96 + i * .28, h = .7 + 1.3 * Math.abs(Math.sin(i * .9)); P.toru(0xb8bcc4, -7.45, 4.4, z, .1, .1, h, 6); }
        // harmonium in the corner
        P.kast(0x4a2e1c, -5, 0, 4.9, -3.4, 1.15, 5.6); P.kast(0xf4f0e0, -4.85, .82, 4.72, -3.55, .9, 4.92); for (let i = 0; i < 7; i++) P.kast(0x141414, -4.75 + i * .18, .9, 4.8, -4.68 + i * .18, .93, 4.92); K.takista(-5, 0, 4.7, -3.4, 1.2, 5.6);
        // ship model hanging from the vault
        const lx = 3, ly = 4.2; P.nel(TUME, [lx - .9, ly + .35, 0], [lx - .55, ly, .16], [lx + .55, ly, .16], [lx + .95, ly + .4, 0], [0, 0, 1]); P.nel(TUME, [lx - .9, ly + .35, 0], [lx - .55, ly, -.16], [lx + .55, ly, -.16], [lx + .95, ly + .4, 0], [0, 0, -1]); P.nel(0x8a5a38, [lx - .9, ly + .35, 0], [lx, ly + .34, .2], [lx + .95, ly + .4, 0], [lx, ly + .34, -.2], [0, 1, 0]);
        for (const [dx, h] of [[-.4, 1], [.2, 1.3], [.7, .8]]) { P.kast(TUME, lx + dx - .02, ly + .3, -.02, lx + dx + .02, ly + .3 + h, .02); P.kast(0xf4eedc, lx + dx - .02, ly + .55, -.28, lx + dx + .01, ly + .2 + h, .28); } P.kast(0x222222, lx - .012, ly + 1.6, -.012, lx + .012, 7.2, .012);
        // brass chandelier
        P.kast(0x222222, 7.49, 4.3, -.01, 7.51, 7.2, .01); P.toru(0xc8a040, 7.5, 4, 0, .1, .22, .3, 8); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2, x = 7.5 + Math.sin(a) * .7, z = Math.cos(a) * .7; P.kast(0xc8a040, x - .05, 4.05, z - .05, x + .05, 4.15, z + .05); P.kast(K.mat(0xffd070, { emissive: 0xc88020 }), x - .025, 4.15, z - .025, x + .025, 4.35, z + .025); P.kolm(0xc8a040, [7.5, 4.15, 0], [x, 4.08, z], [7.5, 4.22, 0], [Math.cos(a), 0, -Math.sin(a)]); }
        P.kast(0x5a3c28, 9, 0, 4.6, 9.8, .95, 5.3); for (let i = 0; i < 12; i++) P.kast(0xf8f4e8, 9.06 + (i % 6) * .12, .95, 4.75 + (i / 6 | 0) * .3, 9.1 + (i % 6) * .12, 1.15, 4.79 + (i / 6 | 0) * .3); K.takista(9, 0, 4.6, 9.8, 1, 5.3);
        P.lopp();
        K.valgus(-2, 4, 0, 0xfff0d8, 8, 14); K.valgus(8, 4, 0, 0xffe0a8, 8, 12);
        const leek = K.mesh(new THREE.SphereGeometry(.05, 6, 4), K.mat(0xffd070, { emissive: 0xffa020 }), 9.4, 1.22, 4.9); K.lahti(leek); leek.visible = !!o.kuunal;
        K.uks(x0, 0, PI / 2, { to: null, label: 'Mine välja', w: 1.8 });
        K.inimene({ x: -6, z: -2.4, a: PI / 2, nimi: 'kirikuvaht Leida', pose: 'seisab', jutt: ['tere. räägi tasa', 'laevuke ripub, ära puhu', 'lagi on nagu kummuli paat', 'pastor küsis, kus su sõbrad käivad', 'istu, keegi ei kiirusta', 'uks kinni, tuul tuleb merelt'], look: { top: 0x3a4a5a, hair: 0xd8d8d8, age: 71, female: 1, glasses: 1 } });
        const t = (id, x, z, label, fn, r = 1.5) => K.tegu({ id, x, z, r, label, fn });
        t('kuunal', 9.4, 4.1, 'Süüta küünal', () => { leek.visible = true; o.kuunal = 1; G.say(G.P, K.pick(['poiste eest', 'et Opel peaks vastu', 'kõigile kes merel', 'Torjale natuke mõistust']), 2.4); if (!o.punkt) { o.punkt = 1; G.add(50, 'süütasid küünla'); } });
        t('altar', 11.2, 0, 'Vaata altarit', () => LAAS.ytle(K, 'altar', ['ilus. ja vaikne', 'kuldne raam, sinine taevas', 'siin ei julge aevastada']));
        t('laev', 3, 0, 'Vaata laevakest', () => LAAS.ytle(K, 'laev', ['merehädalised tänasid kirikut', 'purjed valged, tolm ka', 'see laev ei lähe kunagi põhja']));
        t('orel', -4.2, 4.1, 'Proovi harmooniumi', () => { G.fx('choir'); G.say(G.P, K.pick(['uuuh. kostis lae alt vastu', 'üks klahv ja terve saal kuuleb', 'see oli kogemata ilus']), 2.6); });
      } }
    }
  });
}
