// Kiidjärve-Valgemetsa seikluspark: tall pines with wooden platforms, rope bridges, a zip line, a low balance course, a helmet hut and an instructor. Frame: the middle of the clearing, +z south.
{
  const T = THREE, PI = Math.PI, PU = 0x9a6a3c, PU2 = 0x6e4a2c, TU = 0x34302c, TROSS = 0x55585e, KOL = 0xe8c030, PN = 0xc8402a, SI = 0x2a6aa8;
  Koht({
    id: 'valgemetsa_seikluspark', nimi: 'Valgemetsa seikluspark', x: 132905, z: 138933, a: 0, r: 26, kaugus: 300, etak: [], jata: true, takso: [132877, 138932, 0.0], tapp: [],
    valis(K) {
      const G = () => K.G, o = K.o, M = c => K.mat(c), maa = (x, z) => G()?.W?.ground ? G().W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      const kast = (c, x, y, z, w, h, d, solid = false) => K.box(x - w / 2, y, z - d / 2, x + w / 2, y + h, z + d / 2, M(c), solid);
      const silt = (s, w, h, x, y, z, ry = 0, bg = '#2f5a34', fg = '#ffffff') => { const m = K.silt(s, w, h, { bg, fg }); m.position.set(x, y, z); m.rotation.y = ry; };
      const punkt = (k, p, t) => { if (!o[k]) { o[k] = 1; G().add(p, t); } };
      const utle = (s, t = 2.4, who) => G().say(who || G().P, s, t);
      const tegu = (id, x, z, label, fn, r = 1.4, y = maa(x, z)) => K.tegu({ id, x, z, y, r, label, fn });
      const koys = (a, b, r = .03, c = TROSS) => { const d = new T.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), L = d.length(), m = K.mesh(new T.CylinderGeometry(r, r, L, 5), M(c), (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); };
      const PUUD = [[-10, -7], [1, -11], [11, -6], [11, 7], [-12, 9]], H = [3.6, 4.2, 4.8, 3.2, 1.8], Y = PUUD.map(([x, z], i) => maa(x, z) + H[i]);
      PUUD.forEach(([x, z], i) => { const h = maa(x, z); K.mesh(new T.CylinderGeometry(.24, .4, 11, 8), M(0x8a5a36), x, h + 5.3, z); for (let k = 0; k < 3; k++) K.mesh(new T.ConeGeometry(2.4 - k * .6, 2.6, 9), M(k % 2 ? 0x3a6a3a : 0x2f5a34), x, h + 9 + k * 1.4, z); K.ring(x, z, .4, h - 1, h + 8);
        K.mesh(new T.CylinderGeometry(1.3, 1.3, .16, 8), M(PU), x, Y[i] - .08, z); for (let k = 0; k < 8; k++) { const a = k / 8 * PI * 2; kast(PU2, x + Math.cos(a) * 1.22, Y[i], z + Math.sin(a) * 1.22, .06, .9, .06); } const r = K.mesh(new T.TorusGeometry(1.22, .025, 5, 24), M(KOL), x, Y[i] + .9, z); r.rotation.x = PI / 2; });
      for (const i of [0, 1, 2]) { const [ax, az] = PUUD[i], [bx, bz] = PUUD[i + 1], n = 16, p = f => [ax + (bx - ax) * f, Y[i] + (Y[i + 1] - Y[i]) * f - Math.sin(f * PI) * .5, az + (bz - az) * f], a = Math.atan2(-(bz - az), bx - ax);
        for (let k = 1; k < n; k++) { const q = p(k / n); if (i != 1) K.kastR(q[0], q[2], a, .14, .45, q[1] - .08, q[1], M(k % 2 ? PU : PU2), false); else K.mesh(new T.CylinderGeometry(.18, .18, .6, 8).rotateZ(PI / 2).rotateY(a + PI / 2), M([PN, SI, KOL][k % 3]), q[0], q[1], q[2]); }
        for (const s of [-.5, .5]) for (let k = 0; k < 6; k++) { const q = p(k / 6), r = p((k + 1) / 6), ox = Math.sin(a) * s, oz = Math.cos(a) * s; koys([q[0] + ox, q[1] + 1.1, q[2] + oz], [r[0] + ox, r[1] + 1.1, r[2] + oz]); koys([q[0] + ox, q[1], q[2] + oz], [q[0] + ox, q[1] + 1.1, q[2] + oz], .015, KOL); } }
      for (const [x, z] of [PUUD[0], PUUD[2]]) { const h = maa(x, z); for (const s of [-.35, .35]) koys([x + s, h, z + 2], [x + s, h + H[x < 0 ? 0 : 2], z + 1.25], .06, PU2); for (let y = .35; y < H[x < 0 ? 0 : 2]; y += .42) kast(PU, x, h + y, z + 2 - .75 * y / H[x < 0 ? 0 : 2], .8, .08, .1); }
      const A = [11, Y[2] + 2, -6], B = [-12, Y[4] + 2, 9]; koys(A, B, .04); koys([11, Y[2], -6], A, .05, TU); koys([-12, Y[4], 9], B, .05, TU);
      const plokk = new T.Group(); { const m = new T.Mesh(new T.BoxGeometry(.3, .18, .2), M(PN)); plokk.add(m); const r = new T.Mesh(new T.CylinderGeometry(.02, .02, .55, 5), M(TU)); r.position.y = -.3; plokk.add(r); K.g.add(plokk); K.lahti(plokk); }
      const koju = () => plokk.position.set(A[0] - 1.2, A[1] - .1, A[2] + .8); koju();
      let s = null;
      const maha = () => { const g = G(); if (g.P.sc === s.sc) { g.P.sc = null; const [x, z] = s.lopp; const q = g.koht(K, x, z, 0, maa(x, z)); g.P.p.set(q.x, q.y + .05, q.z); g.P.v.set(0, 0, 0); } s = null; koju(); };
      const alusta = (kest, tee, poos, lopp) => { const g = G(); if (s || g.P.sc) return false; s = { t: 0, kest, tee, lopp, sc: { x: 0, y: 0, z: 0, face: 0, cam: [.7, .25, 11], pose: poos } }; g.P.sc = s.sc; samm(0); return true; };
      const samm = dt => { const g = G(); s.t += dt; const [x, y, z, a] = s.tee(s.t), q = g.koht(K, x, z, a, y); Object.assign(s.sc, { x: q.x, y: q.y, z: q.z, face: q.face }); };
      K.tick(dt => { if (!s) return; const g = G(); if (g.P.sc !== s.sc) { s = null; return koju(); } samm(dt); if (s.t >= s.kest) { const l = s.lopp; maha(); utle(l[0] < 0 ? K.pick(['JÄLLE', 'jalad on nagu kissell', 'karjusin ainult natuke']) : 'käbid on ikka kõrgel'); punkt(l[0] < 0 ? 'tross' : 'ronis', l[0] < 0 ? 120 : 60, l[0] < 0 ? 'lasid puu otsast trossiga alla' : 'käisid puu otsas ära'); } });
      const trossil = (m, t) => { m.armL.rotation.set(-3, 0, .15); m.armR.rotation.set(-3, 0, -.15); m.torso.rotation.x = -.15 + Math.sin(t * 4) * .06; };
      const a = Math.atan2(B[0] - A[0], B[2] - A[2]), h2 = maa(11, -4);
      tegu('tross', 12.3, -3.6, 'Lase trossiga alla', () => { if (!alusta(9, t => { if (t < 3) { const f = t / 3; return [11, h2 + f * (Y[2] - h2), -3.8 - f * 1.4, PI]; } const u = Math.max(0, Math.min(1, (t - 4) / 5)), f = u * u * (3 - 2 * u), x = A[0] + (B[0] - A[0]) * f, y = A[1] + (B[1] - A[1]) * f - Math.sin(f * PI) * .6, z = A[2] + (B[2] - A[2]) * f; if (t > 3.9) plokk.position.set(x, y, z); return [x, Math.max(maa(x, z), t < 4 ? Y[2] : y - 2.1), z, a]; }, trossil, [-13.5, 11.5])) return; utle(K.pick(['kiiver peas. vist', 'ma ainult vaatan üles... ronin juba', 'kõrgus pole minu asi'])); G().hiljem?.(3.6, () => utle('AAAAAAA', 2)); });
      tegu('roni', -10, -4.2, 'Roni platvormile', () => { const h = maa(-10, -4.2); if (!alusta(9, t => { const u = t < 3 ? t / 3 : t < 6 ? 1 : Math.max(0, (9 - t) / 3); return [-10, h + u * (Y[0] - h), -5.2 - u * 1.2, PI]; }, (m, t) => { m.armL.rotation.set(-2.4 + Math.sin(t * 7) * .5, 0, .1); m.armR.rotation.set(-2.4 - Math.sin(t * 7) * .5, 0, -.1); }, [-10, -3.6])) return; utle('käsi, jalg, käsi'); G().hiljem?.(3.4, () => utle(K.pick(['siit paistab Ahja jõgi', 'ÄRGE RAPUTAGE', 'orav naerab mu üle']), 2.4)); });
      { const z = 4; for (const x of [-4.5, 4.5]) { kast(PU2, x, maa(x, z) - .3, z, .4, .62, .5); } const y = Math.max(maa(-4.5, z), maa(4.5, z)) + .32; K.mesh(new T.CylinderGeometry(.13, .13, 9, 8).rotateZ(PI / 2), M(PU), 0, y - .12, z); K.pind(-4.5, z - .3, 4.5, z + .3, y);
        tegu('palk', 0, z + .9, 'Kõnni palgil', () => { const n = o.palk = (o.palk || 0) + 1; utle(['kaks sammu ja maas', 'käed laiali nagu tiivad', 'jõudsin lõppu. keegi ei näinud'][(n - 1) % 3]); G().fx?.('boing'); if (n == 3) punkt('palk', 40, 'läbisid tasakaalupalgi'); }); }
      { const x = -5, z = 14, h = maa(x, z); kast(PU, x, h - .4, z, 3, 2.8, 2, true); kast(0x2a2620, x, h + 1, z - 1.02, 2, 1, .04); kast(PU2, x, h + .92, z - 1.15, 2.4, .08, .4); for (const s of [-1, 1]) { const m = K.mesh(new T.BoxGeometry(3.4, .1, 1.35), M(0x3a5a2a), x, h + 2.6, z + s * .55); m.rotation.x = s * .45; }
        for (let k = 0; k < 5; k++) K.mesh(new T.SphereGeometry(.16, 8, 5, 0, PI * 2, 0, PI / 2), M([PN, KOL, SI, 0xf0f0e8, PN][k]), x - .8 + k * .4, h + 1, z - 1.18);
        silt('SEIKLUSPARK\nKiidjärve-Valgemetsa', 2.6, .6, x, h + 2.15, z - 1.04, PI);
        tegu('kiiver', x, z - 1.9, 'Proovi kiivrit', () => { utle(K.pick(['liiga väike. pea on suur', 'nagu ehitaja', 'keegi teine higistas siin enne'])); punkt('kiiver', 20, 'panid kiivri pähe'); }); }
      for (const [x, z] of [[2, 13], [6, 12]]) { const h = maa(x, z); K.asi('rongipink', x, z, PI, { y: h, w: 1.8 }); K.iste(x, z, PI, { h: .45, y: h }); }
      silt('SEIKLUSPARK →', 2, .45, -17, maa(-17, 0) + 1.9, 0, -PI / 2); kast(PU2, -16.96, maa(-17, 0) - .3, 0, .1, 2.4, .1, true);
      K.inimene({ x: -2.6, z: 12.4, y: maa(-2.6, 12.4), a: PI, nimi: 'instruktor Kati', pose: 'seisab', look: { top: 0xd86a20, hair: 0xd8b060, age: 27, female: 1 }, jutt: ['alati üks karabiin kinni', 'kollane rada on lastele. sulle sobib', 'trossile minnes ära söö', 'kes karjub, see hingab. hea'] });
      K.inimene({ x: 8, z: 0, y: maa(8, 0), a: PI, nimi: 'turist Meelis', pose: 'seisab', look: { top: 0x3a4a6a, hair: 0x5a4030, age: 40 }, jutt: ['naine saatis mind üles', 'ma hoian kotte. terve päeva', 'kust siit õlut saab'] });
    }
  });
}
