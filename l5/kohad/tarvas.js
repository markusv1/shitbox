// Tarva kuju (2002): the huge bronze aurochs on a granite block at the north tip of the castle hill, head low, long horns forward; one can climb on its back and have a picture taken. Frame: the middle of the statue, +z the way it looks.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, P0 = 0x4a3c28, P1 = 0x2e2618, P2 = 0x8a744a, KIVI = 0x9a8a86, PLOKK = 1.5, SELG = PLOKK + 2.9;
  const kuju = (K, g0, lahe) => {
    const M = c => K.mat(c), n = lahe ? 14 : 7, m2 = lahe ? 10 : 5;
    const pall = (c, x, y, z, a, b, d, rx = 0) => { const q = K.mesh(new T.SphereGeometry(1, n, m2).scale(a, b, d), M(c), x, g0 + PLOKK + y, z); q.rotation.x = rx; return q; };
    // a tapered limb from p to q
    const jupp = (c, p, q, r0, r1) => { const a = new T.Vector3(...p), d = new T.Vector3(...q).sub(a), L = d.length(), m = K.mesh(new T.CylinderGeometry(r1, r0, L, lahe ? 9 : 5), M(c), 0, 0, 0); m.position.copy(a).addScaledVector(d, .5); m.position.y += g0 + PLOKK; m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); return m; };
    // granite: a few big rough blocks
    for (const [x, z, w, d, h, c] of [[0, -.2, 2.7, 5.6, PLOKK, KIVI], [.9, 1.9, 1.6, 1.9, PLOKK - .5, 0x8d7f7c], [-1, -2.4, 1.4, 1.8, PLOKK - .7, 0x86797a]]) K.box(x - w / 2, g0 - 2.5, z - d / 2, x + w / 2, g0 + h, z + d / 2, M(c), false);
    pall(P0, 0, 2.25, .55, 1.05, 1.2, 1.35); pall(P0, 0, 2.05, -.6, .85, .85, 1.6); pall(P0, 0, 2.15, -1.7, .82, .92, .95); pall(P1, 0, 2.95, .7, .5, .55, .85); // shoulders, belly, rump, hump
    jupp(P0, [0, 2.4, 1.4], [0, 1.5, 2.55], .85, .48); // the neck goes down
    pall(P0, 0, 1.45, 2.75, .52, .55, .6); jupp(P0, [0, 1.45, 2.85], [0, .75, 3.45], .42, .24); pall(P2, 0, .72, 3.5, .27, .22, .25); // head and muzzle
    for (const s of [-1, 1]) {
      pall(P1, s * .5, 1.65, 2.75, .28, .1, .14); pall(0x0e0a06, s * .42, 1.45, 3.14, .08, .07, .07);
      // horns: out, up and forward, 3.4 m from tip to tip
      let v = [s * .3, 1.9, 2.75]; for (const [q, r] of [[[s * .95, 1.95, 2.8], .19], [[s * 1.48, 2.25, 3.05], .15], [[s * 1.72, 2.7, 3.45], .11], [[s * 1.68, 3.05, 3.95], .07]]) { jupp(P2, v, q, r, q[2] > 3.9 ? .015 : r - .035); v = q; }
      // legs: the fore ones planted wide, the hind ones pushing
      jupp(P0, [s * .68, 2, .9], [s * .85, 1, 1.25], .42, .26); jupp(P1, [s * .85, 1, 1.25], [s * .85, .22, 1.2], .24, .17); pall(P1, s * .85, .12, 1.28, .24, .14, .3);
      jupp(P0, [s * .55, 2.1, -1.75], [s * .72, 1.15, -1.45], .46, .23); jupp(P1, [s * .72, 1.15, -1.45], [s * .72, .2, -1.95], .2, .15); pall(P1, s * .72, .12, -1.88, .22, .13, .27);
    }
    jupp(P0, [0, 2.6, -2.45], [0, 2.1, -3.1], .14, .1); jupp(P0, [0, 2.1, -3.1], [.25, .9, -3.2], .1, .07); pall(P1, .27, .7, -3.2, .14, .34, .14);
    pall(P1, 0, 1.25, -.9, .13, .2, .2); // yes, a bull
  };

  Koht({
    id: 'tarvas', nimi: 'Tarva kuju', x: 91703, z: 6647, a: -2.36, r: 14, kaugus: 500, takso: [91704, 6583, 1.89],
    kauge(K) { kuju(K, 0, 0); },
    valis(K) {
      const G = () => K.G, o = K.o, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, g0 = Math.max(maa(0, 0), maa(0, 2), maa(0, -2));
      kuju(K, g0, 1);
      // rough stones round the foot of the block, down the slope
      for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2, x = Math.sin(a) * 1.7, z = Math.cos(a) * 3.1; K.mesh(new T.DodecahedronGeometry(.34 + (i % 3) * .12).scale(1, .7, 1), K.mat(i % 2 ? 0x8d7f7c : 0xa89a94), x, Math.min(g0, maa(x, z)) + .15, z); }
      K.takista(-1.3, g0 - 2, -3, 1.3, g0 + SELG - .3, 2.7); K.takista(-.7, g0, 2.7, .7, g0 + 3, 3.6);
      const ytle = (q, s = 2.4) => G().say(G().P, q, s), kord = (k, p, mis) => { if (!o[k]) { o[k] = 1; G().add(p, mis); } }, linn = (x, y, z) => { const q = G().koht(K, x, z, 0, g0 + y); return [q.x, q.y, q.z]; };
      // the picture: the camera goes round to the front for a moment
      const pilt = seljas => { const g = G(), n = o.pilt = (o.pilt || 0) + 1; g.kino(3, linn(6.5, 3.2, 9), linn(0, 2.6, 0), linn(4.6, 2.9, 7), linn(0, seljas ? 4 : 2.4, .4)); if (!seljas) g.cheer?.(g.P); g.hiljem(1.2, () => { g.varu?.helid?.mangi('kolks', g.P?.p?.x, g.P?.p?.z, .5); g.toast(seljas ? ['KLÕPS. kuningas härja seljas', 'KLÕPS. silmad kinni', 'KLÕPS. sarv varjas näo'][(n - 1) % 3] : ['KLÕPS. härg tuli hästi välja', 'KLÕPS. näpp objektiivi ees', 'KLÕPS. sina ja munad'][(n - 1) % 3], 'huge'); }); if (seljas) kord('seljapilt', 200, 'pilt tarva seljas'); else kord('maapilt', 60, 'pildistasid tarvast'); };
      const seljas = () => G().P.sc?.mis == 'tarvas', maha = () => { const g = G(), q = g.P.sc?.out; g.P.sc = null; if (q) { g.P.p.set(q[0], q[1], q[2]); g.P.v.set(0, 0, 0); g.P.wasG = true; } };
      K.tegu({ id: 'roni', x: 2.3, z: -.6, y: maa(2.3, -.6), r: 1.7, label: 'Roni selga (kui julged)', fn: () => { const g = G(); if (g.P.sc) return; const q = g.koht(K, 0, -.35, 0, g0 + SELG), p = g.P.p, n = o.roni = (o.roni || 0) + 1; g.P.sc = { mis: 'tarvas', x: q.x, y: q.y, z: q.z, face: q.face, cam: [q.face + PI - .9, .18, 8], out: [p.x, p.y, p.z, g.P.face], pose: (m, t) => { g.sit(m, t); m.legL.rotation.z = .85; m.legR.rotation.z = -.85; m.armL.rotation.set(-1.1, 0, .15); m.armR.rotation.set(-1.1, 0, -.15); } }; g.varu?.helid?.mangi('sammud', p.x, p.z, .8); ytle(['üles sain. alla ei saa', 'ta on külm ja libe', 'HOBUNE, SÕIDA', 'ema, vaata'][(n - 1) % 4]); kord('ronis', 100, 'ronisid tarva selga'); } });
      K.tegu({ id: 'sarvest', x: 2.3, z: -.6, r: 1.7, sc: 1, on: seljas, label: 'Hüüa MUUUU', fn: () => { const g = G(); ytle(g.pick(['MUUUUUU', 'MÖÖÖÖ', 'AMMUUU'])); g.hiljem(1.4, () => g.toast(g.pick(['all linnas keegi vastas', 'turist pildistab sind, mitte härga', 'härg ei teinud väljagi']))); } });
      K.tegu({ id: 'seljapilt', x: 2.3, z: -.6, r: 1.7, sc: 1, on: seljas, label: 'Tee pilt', fn: () => pilt(1) });
      K.tegu({ id: 'maha', x: 2.3, z: -.6, r: 1.7, sc: 1, on: seljas, label: 'Libise alla', fn: () => { maha(); ytle(G().pick(['püksid said kannatada', 'maa. armas maa'])); } });
      K.tegu({ id: 'pilt', x: 0, z: 5.4, y: maa(0, 5.4), r: 2, label: 'Tee pilt', fn: () => { if (!G().P.sc) pilt(0); } });
      K.tegu({ id: 'munad', x: -2.3, z: -1, y: maa(-2.3, -1), r: 1.6, label: 'Katsu õnne pärast', fn: () => { const n = o.onn = (o.onn || 0) + 1; G().varu?.helid?.mangi('klirin', G().P.p.x, G().P.p.z, .4); ytle(['läikima juba lööb', 'seitse tonni õnne', 'ära küsi, kust ma katsusin'][(n - 1) % 3]); kord('katsus', 70, 'katsusid tarvast õnne pärast'); } });
      const m = K.inimene({ x: 4.6, z: 3, y: maa(4.6, 3), a: -2.2, nimi: 'härjavaht Ants', pose: 'seisab', look: { age: 72, top: 0x55603a, hair: 0xd8d8d8, hat: 1 }, jutt: ['seitse meetrit härga, pool meetrit meest', 'sarved on kolm ja pool meetrit lahku', 'linn sai 700, kingiti härg', 'ronid v. mina pole midagi näinud', 'öösel ta vahel norskab'] });
    }, tapp: []
  });
}
