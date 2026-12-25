// Mihkli talumuuseum in Malvaste: the long log farmhouse under thatch, the yard with its well, wagon, fence and sheep, and the smoke sauna one can go into. Frame: +x east, +z south.
{
  const PI = Math.PI, X = -122060, Z = 44782, PALK = 0x8a7256, P2 = 0x6e5a44, TU = 0x3a2c20, OLG = 0x9c8650, O2 = 0x857244, KIVI = 0x8c8880;
  // a log house with a thatched hip roof; u runs along it, v across, +v is the front
  const maja = (K, P, cx, cz, a, l, w, h, hr) => {
    const c = Math.cos(a), s = Math.sin(a), q = (u, y, v) => [cx + u * c + v * s, y, cz - u * s + v * c], n = (u, v, y = 0) => [u * c + v * s, y, -u * s + v * c];
    for (const [a0, b0, u1, v1, N] of [[-l, w, l, w, n(0, 1)], [l, -w, -l, -w, n(0, -1)], [l, w, l, -w, n(1, 0)], [-l, -w, -l, w, n(-1, 0)]]) {
      P.nel(KIVI, q(a0, -.5, b0), q(u1, -.5, v1), q(u1, .35, v1), q(a0, .35, b0), N);
      for (let i = 0, y = .35; y < h - .05; i++, y += .26) P.nel(i % 2 ? PALK : P2, q(a0, y, b0), q(u1, y, v1), q(u1, Math.min(h, y + .26), v1), q(a0, Math.min(h, y + .26), b0), N);
    }
    for (const u of [-l, l]) for (const v of [-w, w]) P.toru(TU, q(u, 0, v)[0], .35, q(u, 0, v)[2], .13, .13, h - .35, 6);
    const L = l + .5, W = w + .7, R = Math.max(.2, l - w * .8), y = h - .25, n1 = 5;
    for (let i = 0; i < n1; i++) { const t = i / n1, t1 = (i + 1) / n1, e = k => [L + (R - L) * k, y + (hr - y) * k, W * (1 - k)], [u0, y0, w0] = e(t), [u1, y1, w1] = e(t1), m = i % 2 ? OLG : O2;
      for (const d of [-1, 1]) { P.nel(m, q(-u0, y0, d * w0), q(u0, y0, d * w0), q(u1, y1, d * w1), q(-u1, y1, d * w1), n(0, d, 1)); P.nel(m, q(d * u0, y0, -w0), q(d * u0, y0, w0), q(d * u1, y1, w1), q(d * u1, y1, -w1), n(d, 0, 1)); } }
    for (const d of [-1, 1]) { P.nel(TU, q(-R - .1, hr - .05, d * .25), q(R + .1, hr - .05, d * .25), q(R + .1, hr + .12, 0), q(-R - .1, hr + .12, 0), n(0, d, 1)); P.nel(O2, q(-L, y, d * W), q(L, y, d * W), q(l, h, d * w), q(-l, h, d * w), n(0, d, -1)); P.nel(O2, q(d * L, y, -W), q(d * L, y, W), q(d * l, h, w), q(d * l, h, -w), n(d, 0, -1)); }
    K.kastR(cx, cz, a, l, w, -2, 4, null);
    return { q, n };
  };
  const uks = (P, H, u, v, wd = 1.1, ht = 1.9) => { const N = H.n(0, 1), d = (a, b, o) => H.q(u + a, b, v + o); P.nel(0x241a12, d(-wd / 2 - .1, .2, .02), d(wd / 2 + .1, .2, .02), d(wd / 2 + .1, ht + .1, .02), d(-wd / 2 - .1, ht + .1, .02), N); P.nel(0x5c4632, d(-wd / 2, .25, .05), d(wd / 2, .25, .05), d(wd / 2, ht, .05), d(-wd / 2, ht, .05), N); P.nel(0x241a12, d(-.02, .25, .07), d(.02, .25, .07), d(.02, ht, .07), d(-.02, ht, .07), N); };
  const aken = (P, H, u, v) => { const N = H.n(0, 1), d = (a, b, o) => H.q(u + a, b, v + o), r = (m, a, b, c, e, o) => P.nel(m, d(a, b, o), d(c, b, o), d(c, e, o), d(a, e, o), N); r(0xe8e2d0, -.45, .95, .45, 1.75, .03); r(0x34465a, -.36, 1.03, .36, 1.67, .05); r(0xe8e2d0, -.03, 1.03, .03, 1.67, .07); r(0xe8e2d0, -.36, 1.33, .36, 1.38, .07); };
  Koht({
    id: 'mihkli_talumuuseum', nimi: 'Mihkli talumuuseum', x: X, z: Z, a: 0, r: 65, kaugus: 400, etak: [7581, 7767], takso: [-122028, 44776, 0], tapp: [],
    valis(K) {
      const P = LAAS_K.pliiats(K), G = K.G;
      const H = maja(K, P, -34, -12.5, -.132, 13.2, 4.6, 2.7, 6.6);
      uks(P, H, -7, 4.6); uks(P, H, 1.5, 4.6, 2.8, 2.35); uks(P, H, 9, 4.6); for (const u of [-10.5, -4, 6, 11.5]) aken(P, H, u, 4.6);
      // smoke sauna, door to the west
      const S = maja(K, P, 33, 14, -PI / 2, 2.9, 3.3, 2.3, 4.6); uks(P, S, 0, 3.3, 1, 1.65); P.kast(TU, 29.62, 1.75, 13.4, 29.68, 2.2, 14.6);
      const suits = []; for (let i = 0; i < 9; i++) { const m = K.mesh(new THREE.DodecahedronGeometry(.4, 0), K.mat(0xb8b6b0, { transparent: true, opacity: .4, depthWrite: false }), 29.5, 3, 14); K.lahti(m); suits.push(m); }
      K.tick((dt, t) => suits.forEach((m, i) => { const k = (t * .16 + i / 9) % 1; m.position.set(29.4 - k * 1.8 + Math.sin(i * 2 + t) * .2, 2.2 + k * 3.8, 14 + (i % 3 - 1) * .6); m.scale.setScalar(.35 + k * 1.3); }));
      // well with its sweep
      P.toru(P2, -12, -.3, 8, .7, .7, 1.2, 8); P.toru(0x1c2a34, -12, .91, 8, .58, .05, .03, 8); K.ring(-12, 8, .75); P.toru(TU, -15, -.3, 8, .16, .1, 3.6, 6); K.ring(-15, 8, .2);
      P.nel(PALK, [-17, 2.45, 8], [-12, 4.9, 8], [-12, 5.05, 8], [-17, 2.65, 8], [0, 0, 1]); P.nel(PALK, [-17, 2.45, 8], [-12, 4.9, 8], [-12, 5.05, 8], [-17, 2.65, 8], [0, 0, -1]); P.kast(TU, -12.03, 1.6, 7.97, -11.97, 5, 8.03); P.toru(0x6a5238, -12, 1.3, 8, .2, .24, .34, 8);
      // wagon
      P.kast(PALK, -3, .65, 9.4, -.4, .75, 10.7); for (const z of [9.4, 10.62]) P.kast(P2, -3, .75, z, -.4, 1.2, z + .08); P.kast(TU, -.4, .65, 10, 1.3, .73, 10.1); for (const x of [-2.5, -.9]) for (const [z, d] of [[9.3, -1], [10.8, 1]]) for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2, b = a + PI / 4; P.nel(TU, [x + Math.sin(a) * .55, .55 + Math.cos(a) * .55, z], [x + Math.sin(b) * .55, .55 + Math.cos(b) * .55, z], [x + Math.sin(b) * .43, .55 + Math.cos(b) * .43, z], [x + Math.sin(a) * .43, .55 + Math.cos(a) * .43, z], [0, 0, d]); if (i % 2 == 0) P.nel(P2, [x - .03, .55, z], [x + Math.sin(a) * .48, .55 + Math.cos(a) * .48 - .03, z], [x + Math.sin(a) * .48, .55 + Math.cos(a) * .48 + .03, z], [x + .03, .55, z], [0, 0, d]); } K.takista(-3.1, -1, 9.3, -.3, 1.2, 10.8);
      // woodpile
      for (let j = 0; j < 4; j++) for (let i = 0; i < 9 - j; i++) P.toru(j % 2 ? 0xb89668 : 0xa88458, 25 + i * .32 + j * .16, j * .28, 7, .16, .16, .28, 6); K.takista(24.8, -1, 6.8, 28, 1.1, 7.2);
      // stake fence round the west and south of the yard
      for (const [ax, az, bx, bz] of [[-52, -4, -50, 14], [-50, 14, -22, 20], [-16, 21, 16, 22]]) { const l = Math.hypot(bx - ax, bz - az), n = l / .7 | 0; for (let i = 0; i <= n; i++) { const x = ax + (bx - ax) * i / n, z = az + (bz - az) * i / n; P.kast(i % 3 ? P2 : PALK, x - .05, -.3, z - .05, x + .05, 1.05 + (i % 4) * .07, z + .05); if (i % 2 == 0) K.ring(x, z, .4, -1, 1.2); } const nx = -(bz - az) / l * .03, nz = (bx - ax) / l * .03; for (const y of [.4, .8]) for (const s of [-1, 1]) P.nel(TU, [ax + nx * s, y, az + nz * s], [bx + nx * s, y, bz + nz * s], [bx + nx * s, y + .08, bz + nz * s], [ax + nx * s, y + .08, az + nz * s], [nx * s, 0, nz * s]); }
      // bench and a table with the kali barrel
      P.kast(PALK, -37, .38, -4.6, -35, .48, -4.15); for (const x of [-36.8, -35.2]) P.kast(TU, x - .06, -.3, -4.55, x + .06, .38, -4.2); K.iste(-36, -4.38, 0, { h: .48 });
      P.kast(PALK, -32.6, .75, -5, -31.4, .83, -4.2); P.kast(TU, -32.1, -.3, -4.7, -31.9, .75, -4.5); P.toru(0x8a5a34, -32, .83, -4.6, .25, .25, .55, 8); P.toru(TU, -32, 1, -4.6, .27, .27, .05, 8); K.takista(-32.6, -1, -5, -31.4, 1.4, -4.2);
      P.lopp();
      const lambad = [[-44, 9, 0], [-40, 12, 2], [-31, 8, 4]].map(([x, z, f]) => { const g = new THREE.Group(), vill = K.mat(0xe4dccc), must = K.mat(0x3a342e); g.position.set(x, 0, z); g.rotation.y = f; K.g.add(g); K.lahti(g); K.box(-.3, .4, -.5, .3, .95, .45, vill, false, g); const pea = new THREE.Group(); pea.position.set(0, .85, .45); g.add(pea); K.box(-.15, -.12, 0, .15, .18, .36, must, false, pea); for (const s of [-1, 1]) for (const d of [-.35, .3]) K.box(s * .22 - .05, 0, d - .05, s * .22 + .05, .42, d + .05, must, false, g); K.ring(x, z, .45, -1, 1.2); K.tick((dt, t) => { pea.rotation.x = Math.max(0, Math.sin(t * .5 + f)) * .9; }); return [x, z]; });
      lambad.forEach(([x, z], i) => K.tegu({ id: 'lammas' + i, x, z, r: 1.5, label: 'Paita lammast', fn: () => { G.fx('baa'); LAAS.ytle(K, 'lammas', ['mää', 'pehme kui Kerbi kõht', 'tema sind ei tunne', 'sõi su varrukat']); if (!K.o.lammas) { K.o.lammas = 1; G.add(30, 'paitasid lammast'); } } }));
      const t = (id, u, label, l) => { const [x, , z] = H.q(u, 0, 5.6); K.tegu({ id, x, z, r: 1.4, label, fn: () => LAAS.ytle(K, id, l) }); };
      t('uks1', -7, 'Piilu rehetuppa', ['pime, lõhnab suitsu järgi', 'ahi on suurem kui minu tuba', 'lävi on kõrge, pea madal']);
      t('uks2', 1.5, 'Piilu rehealust', ['siin peksti vilja. mitte inimesi', 'reha, vanker ja sada ämblikku', 'Opel mahuks ka ära']);
      t('uks3', 9, 'Piilu kambrisse', ['voodi on lühike, rahvas oli väike', 'kirst on täis villaseid sokke', 'siin elati aastani kaheksakümmend seitse']);
      K.tegu({ id: 'kaev', x: -11, z: 9.2, label: 'Vinna vett', fn: () => { G.fx('splash'); LAAS.ytle(K, 'kaev', ['külm nagu jaanuar', 'ämber tuli üles, pool vett ka', 'maitseb raua ja suve järgi']); } });
      K.tegu({ id: 'kali', x: -32, z: -3.6, label: 'Joo kalja', fn: () => { G.fx('gulp'); LAAS.ytle(K, 'kali', ['käärib veel kõhus edasi', 'hapu ja hea', 'ehtne. tükid sees']); } });
      K.inimene({ x: -5, z: 5, a: PI / 2, nimi: 'perenaine Maret', pose: 'seisab', jutt: ['tere õue. jalad pühi', 'saun on küdenud, mine kui julged', 'lambad on omad, ära vii kaasa', 'katus on pilliroost ja kannatusest', 'suitsusaunas ei ole korstent, on iseloom'], look: { top: 0x6a3a34, hair: 0xb8b0a0, age: 63, female: 1 } });
      K.uks(29.6, 14, -PI / 2, { to: 'saun', label: 'Mine suitsusauna', w: 1.1 });
    },
    sees: {
      saun: { h: 2.6, tee(K) {
        const P = LAAS_K.pliiats(K), G = K.G, o = K.o, x0 = 30, x1 = 36, z0 = 11, z1 = 17, NOGI = 0x2a211a, N2 = 0x352a20;
        K.pind(x0, z0, x1, z1, 0);
        for (let i = 0; i < 20; i++) P.nel(i % 2 ? 0x4a3a2a : 0x54422f, [x0, 0, z0 + i * .3], [x1, 0, z0 + i * .3], [x1, 0, z0 + i * .3 + .3], [x0, 0, z0 + i * .3 + .3], [0, 1, 0]);
        for (let i = 0; i < 10; i++) { const y = i * .26, m = i % 2 ? NOGI : N2; for (const [a, b, c, d, n] of [[x0, z0, x1, z0, [0, 0, 1]], [x0, z1, x1, z1, [0, 0, -1]], [x0, z0, x0, z1, [1, 0, 0]], [x1, z0, x1, z1, [-1, 0, 0]]]) P.nel(m, [a, y, b], [c, y, d], [c, y + .26, d], [a, y + .26, b], n); }
        P.nel(0x1c1612, [x0, 2.6, z0], [x1, 2.6, z0], [x1, 2.6, z1], [x0, 2.6, z1], [0, -1, 0]);
        K.takista(x0 - .4, -1, z0, x0, 3, z1); K.takista(x1, -1, z0, x1 + .4, 3, z1); K.takista(x0, -1, z0 - .4, x1, 3, z0); K.takista(x0, -1, z1, x1, 3, z1 + .4);
        P.kast(0x6a5238, x0 + .02, 0, 13.4, x0 + .08, 1.7, 14.6);
        // the bench up high
        P.kast(0x8a6a48, 34.9, .95, 11, 36, 1.05, 14.6); P.kast(0x7a5c3e, 34.2, .4, 11, 34.9, .5, 14.6); for (const z of [11.2, 12.8, 14.4]) P.kast(TU, 34.9, 0, z - .06, 35.02, .95, z + .06); K.takista(34.3, 0, 11, 36, 1.05, 14.6);
        K.iste(34.5, 12, -PI / 2, { h: .5 }); K.iste(34.5, 13.8, -PI / 2, { h: .5 });
        // the stone stove without a chimney
        P.kast(0x55504a, 34.5, 0, 15.4, 36, .8, 17); for (let i = 0; i < 34; i++) { const x = 34.6 + (i * .37 % 1.3), z = 15.5 + (i * .53 % 1.35), y = .8 + (i % 3) * .09; P.toru([0x6a665e, 0x827e74, 0x4a4640][i % 3], x, y, z, .15, .09, .14, 5, i); }
        P.kast(K.mat(0xff7a20, { emissive: 0xc84000 }), 34.46, .15, 15.8, 34.5, .5, 16.5); K.takista(34.4, 0, 15.3, 36, 1.2, 17);
        P.toru(0x8a5a34, 33.4, 0, 16.4, .35, .4, .6, 8); P.toru(0x3a6a8a, 33.4, .58, 16.4, .36, .05, .03, 8); K.ring(33.4, 16.4, .4);
        for (const [x, y] of [[31.4, 1.5], [32, 1.45]]) { P.kast(TU, x - .02, y, 16.95, x + .02, y + .4, 17); P.toru(0x4a7a34, x, y - .45, 16.85, .06, .24, .45, 6); }
        P.kast(0x9fc8e0, 32.6, 1.5, 11.01, 33.2, 1.9, 11.03);
        P.lopp();
        K.valgus(33, 2.2, 14, 0xffc890, 8, 9); K.valgus(34.2, .5, 16, 0xff7020, 4, 4);
        const aur = []; for (let i = 0; i < 12; i++) { const m = K.mesh(new THREE.DodecahedronGeometry(.3, 0), K.mat(0xf0f0f0, { transparent: true, opacity: .22, depthWrite: false }), 35, -3, 16); K.lahti(m); m.visible = false; aur.push(m); }
        let kuum = 0; K.tick(dt => { kuum = Math.max(0, kuum - dt); aur.forEach((m, i) => { m.visible = kuum > 0; if (!kuum) return; const k = Math.min(1, (5 - kuum) / 2.5 + i * .02); m.position.set(35.2 - k * (i % 4) * 1.1, 1 + k * (1 + (i % 3) * .2), 16.1 - k * (i % 5)); m.scale.setScalar(.4 + k * 2 * kuum / 5); }); });
        K.uks(x0, 14, PI / 2, { to: null, label: 'Mine õue', w: 1.1 });
        K.inimene({ x: 34.45, z: 12.9, a: -PI / 2, y: .22, nimi: 'saunamees Arvo', pose: 'istub', jutt: ['uks kinni, soe läheb minema', 'nõgi on tasuta, võta kaasa', 'kolm tundi küdesin. naudi', 'korsten on nõrkadele', 'viska veel. ma pole veel surnud'], look: { top: 0xc89880, hair: 0x9a9288, age: 66 } });
        const t = (id, x, z, label, fn) => K.tegu({ id, x, z, r: 1.3, label, fn });
        t('leil', 33.9, 15.6, 'Viska leili', () => { G.fx('sizzle'); kuum = 5; o.leil = (o.leil || 0) + 1; G.say(G.P, ['TSSSH', 'kõrvad kukuvad ära', 'KRT kui kuum', 'nüüd olen suitsukala'][(o.leil - 1) % 4], 2.4); if (o.leil == 3 && !o.punkt) { o.punkt = 1; G.add(80, 'pidasid suitsusaunas vastu'); } });
        t('viht', 31.7, 15.9, 'Vihtle ennast', () => { G.fx('swing'); LAAS.ytle(K, 'viht', ['kasevihaga mööda selga. ai, hea', 'lehed jäid igale poole', 'nüüd olen punane ja õnnelik']); });
        t('vesi', 32.6, 16, 'Vala külma vett', () => { G.fx('splash'); LAAS.ytle(K, 'vesi', ['AAAA', 'süda käis korra Kärdlas ära', 'uus inimene']); });
      } }
    }
  });
}
