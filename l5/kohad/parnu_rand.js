// Pärnu rand: lai liivarand riietuskabiinide ja võrkpalliväljakuga; päevitada ja põlvini vees sulistada saab. Frame: +z merele.
{
  const PI = Math.PI, H2 = PI / 2, X = -12950, Z = 117520, A = -.405;
  Koht({
    id: 'parnu_rand', nimi: 'Pärnu rand', x: X, z: Z, a: A, r: 45, kaugus: 400, takso: [-12891, 117424, 0],
    valis(K) {
      const T = K.T, G = () => K.G, gy = (x, z) => { const [u, v] = K.linna(x, z); return K.G.W.ground(u, v) - K.raam.y; }, o = () => K.o;
      const puit = K.mat(0xc9a46a), valge = K.mat(0xf2efe6), sinine = K.mat(0x2f7fb0), punane = K.mat(0xc8463c), kollane = K.mat(0xe0b02a), must = K.mat(0x2a2a2e);
      const box = (x0, z0, x1, z1, y0, y1, m, solid) => { const g = gy((x0 + x1) / 2, (z0 + z1) / 2); return K.box(x0, g + y0, z0, x1, g + y1, z1, m, solid); };
      // riietuskabiinid: avatud mere poole
      [[-16, sinine], [-13, kollane], [-10, punane]].forEach(([x, m], i) => {
        box(x - 1.1, -10, x + 1.1, -9.9, -.3, 2.2, m); box(x - 1.1, -10, x - 1, -8, -.3, 2.2, m); box(x + 1, -10, x + 1.1, -8, -.3, 2.2, m); box(x - 1.2, -10.1, x + 1.2, -7.9, 2.2, 2.35, valge, false);
        box(x - 1, -9.9, x + 1, -9.4, .4, .48, puit, false);
        const g = gy(x, -8.6);
        K.tegu({ id: 'kabiin' + i, x, z: -8.7, y: g, r: 1.1, label: 'Vaheta ujukad', on: () => !G().P.sc, fn: () => { const n = o().ujukad = (o().ujukad || 0) + 1; G().say(G().P, ['ujukad jalas. tagurpidi', 'nüüd õigetpidi', 'liiv on ka seal'][Math.min(2, n - 1)], 2.4); if (n == 1) { G().add(30, 'said ujukad jalga'); G().say(naine, 'ära piilu, mina ei piilu ka', 2.6); } } });
      });
      // võrkpall
      const vg = gy(8, -2);
      for (const z of [-6, 2]) { K.mesh(K.cyl(.07, .07, 2.6, 8), valge, 8, vg + 1.3, z); K.ring(8, z, .12, vg - 1, vg + 3); }
      for (let y = 1.55; y < 2.5; y += .22) K.box(7.99, vg + y, -6, 8.01, vg + y + .025, 2, valge, false);
      for (let z = -6; z <= 2; z += .4) K.box(7.99, vg + 1.55, z, 8.01, vg + 2.45, z + .025, valge, false);
      K.box(7.97, vg + 2.45, -6, 8.03, vg + 2.53, 2, punane, false);
      for (const [x, z, w, d] of [[2, -6, .08, 8], [14, -6, .08, 8], [2, -6, 12, .08], [2, 1.92, 12, .08]]) box(x, z, x + w, z + d, .02, .05, sinine, false);
      const rein = K.inimene({ x: 4, z: -2, y: gy(4, -2), a: H2, nimi: 'võrkpallur Rainer', pose: 'seisab', jutt: ['mina servin, sina otsid', 'liivas hüpata on nagu pudrus', 'kaks-null tuule kasuks', 'palli merre ei löö'], look: { top: 0xd8582e, age: 26 } });
      K.inimene({ x: 12, z: -2, y: gy(12, -2), a: -H2, nimi: 'võrkpallur Kristi', pose: 'seisab', jutt: ['meil on neljas sett, ilma skoorita', 'su sõbrad kukkusid siin eile', 'tule kambale, üks on puudu'], look: { top: 0x2a7f8a, female: 1, age: 24 } });
      const pall = new T.Mesh(new T.SphereGeometry(.13, 10, 8), valge); K.g.add(pall); K.lahti(pall);
      let korge = 1; K.tick((dt, t) => { const u = (t * .6) % 2, k = u < 1 ? u : 2 - u; pall.position.set(4.5 + 7 * k, vg + 1.6 + Math.sin(k * PI) * 1.5 * korge, -2); korge = Math.max(1, korge - dt * .6); });
      K.tegu({ id: 'pall', x: 5, z: -.5, y: gy(5, -.5), r: 1.8, label: 'Löö palli', on: () => !G().P.sc, fn: () => { const n = o().pall = (o().pall || 0) + 1; korge = 3; G().fx?.('hit'); G().say(rein, ['oi, see läks pilve', 'peaaegu võrku', 'see oli pea, mitte käsi', 'liiv silmas, punkt meile'][(n - 1) % 4], 2.2); if (n == 1) G().add(50, 'lõid Pärnu rannas palli'); } });
      // rätikud: päevitamine
      const naine = K.inimene({ x: -5.5, z: 8.5, y: gy(-5.5, 8.5), a: 0, nimi: 'päevitaja Maie', pose: 'seisab', jutt: ['kreemi oled pannud v', 'ma olen juba juunist saadik punane', 'kajakas viis mu saia ära', 'vesi on soe, ütlesid kalamehed'], look: { top: 0xd85a8a, female: 1, age: 52, glasses: 1 } });
      [[-2, 9, punane], [1, 9, sinine]].forEach(([x, z, m], i) => {
        const g = gy(x, z); K.box(x - .5, g + .03, z - 1, x + .5, g + .07, z + 1, m, false); K.box(x - .5, g + .07, z - 1, x + .5, g + .09, z - .7, valge, false);
        K.tegu({ id: 'paike' + i, x: x, z: z + 1.3, y: g, r: 1.1, label: 'Heida päevitama', on: () => !G().P.sc, fn: () => {
          const g0 = G(), c = g0.koht(K, x, z, PI, g + .09), v = g0.koht(K, x, z + 1.5, 0, g);
          const sc = g0.P.sc = { x: c.x, y: c.y, z: c.z, face: c.face, cam: [c.face + 1.3, .55, 3.4], eye: .4, out: [v.x, v.y, v.z, v.face], pose: m => { m.body.rotation.x = -H2; m.body.position.set(0, .16, .85); m.armL?.rotation.set(0, 0, .3); m.armR?.rotation.set(0, 0, -.3); } };
          g0.say(g0.P, K.pick(['nii. ärge äratage', 'praen ühelt poolt', 'see on see puhkus v']), 2.4);
          g0.hiljem(5, () => { if (g0.P.sc !== sc) return; g0.varu.elu?.lahe(15); g0.say(g0.P, 'selg on nüüd vähk', 2.4); if (!o().paike) { o().paike = 1; g0.add(60, 'päevitasid Pärnus'); } });
        } });
      });
      K.tegu({ id: 'yles', sc: 1, x: 0, z: 0, label: 'Tõuse püsti', on: () => G().P.sc?.eye === .4, fn: () => { const g0 = G(), q = g0.P.sc; g0.P.sc = null; g0.P.p.set(q.out[0], q.out[1], q.out[2]); } });
      // vesi: põlvini sulistamine
      let vz = 20; while (vz < 60 && K.G?.W.vesi(...K.linna(0, vz)) == null) vz += .5;
      for (const x of [-4, 4]) { const g = gy(x, vz); K.mesh(K.cyl(.06, .06, 1.4, 6), valge, x, g + .7, vz); K.mesh(K.cyl(.2, .2, .25, 8), punane, x, g + 1.45, vz); K.ring(x, vz, .1, g - 1, g + 1.5); }
      K.tegu({ id: 'sulista', x: 0, z: vz + 1.5, y: gy(0, vz + 1.5), r: 3.5, label: 'Sulista põlvini vees', on: () => !G().P.sc, fn: () => { const g0 = G(), n = o().vesi = (o().vesi || 0) + 1; g0.puff?.(g0.P.p.clone(), 14, 0xcfe4ee, { sp: 2, up: 2.5, s: .08 }); window.Sound?.fx?.('splash'); g0.say(g0.P, ['AI KURAT KÜLM', 'jalgu enam ei tunne, hea', 'põlvini piisab küll', 'kala näksas varvast'][(n - 1) % 4], 2.4); if (n == 1) g0.add(80, 'käisid põlvini meres'); } });
      // silt
      const s = K.silt('PÄRNU RAND\nsügavam kui põlv = oma asi', 3.2, .9, { bg: '#2f6f8f' }); const sg = gy(-3, -14); s.position.set(-3, sg + 1.9, -14); s.rotation.y = PI; for (const x of [-4.4, -1.6]) K.mesh(K.cyl(.05, .05, 2, 6), must, x, sg + 1, -14.05);
      const s2 = K.silt('PÄRNU RAND', 3.2, .6, { bg: '#2f6f8f' }); s2.position.set(-3, sg + 1.9, -14.1);
    }
  });
}
