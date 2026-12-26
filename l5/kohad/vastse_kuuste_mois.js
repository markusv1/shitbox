// Vastse-Kuuste mõisasüda: the yellow stone manor house (now the school) with wooden wings, red hip roofs, a porch with columns, a well, a bell and apple trees. Frame: the middle of the house, +z the porch side.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, VA = 0xe9e8e2, TU = 0x2c3036, KL = 0x34505e, PU = 0x9a6a3c;
  const abi = K => {
    const M = c => K.mat(c), G = () => K.G, o = K.o, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
    const kast = (c, x, y, z, w, h, d, solid = false) => K.box(x - w / 2, y, z - d / 2, x + w / 2, y + h, z + d / 2, M(c), solid);
    const silt = (s, w, h, x, y, z, ry = 0, bg = '#2c3036', fg = '#ffffff') => { const m = K.silt(s, w, h, { bg, fg }); m.position.set(x, y, z); m.rotation.y = ry; return m; };
    const punkt = (k, p, t) => { if (!o[k]) { o[k] = 1; G().add(p, t); } };
    const tegu = (id, x, z, label, fn, y = 0, r = 1.3) => K.tegu({ id, x, z, y, r, label, fn });
    const jutud = (k, l, p, t, who) => () => { const g = G(), n = o[k] = (o[k] || 0) + 1; g.say(who || g.P, l[(n - 1) % l.length], 2.5); if (n == l.length) punkt(k + 'p', p, t); };
    const seinad = (pts, y1, col, aknad, vahe = 3.6) => pts.forEach(([x0, z0], i) => {
      const [x1, z1] = pts[(i + 1) % pts.length], dx = x1 - x0, dz = z1 - z0, L = Math.hypot(dx, dz), a = Math.atan2(-dz, dx), nx = dz / L, nz = -dx / L;
      const q = (c, u, out, hw, hd, a0, a1, s = false) => K.kastR(x0 + dx * u / L + nx * out, z0 + dz * u / L + nz * out, a, hw, hd, a0, a1, M(c), s);
      q(col, L / 2, -.18, L / 2, .18, -1.5, y1, true); q(0x6a675e, L / 2, .02, L / 2, .03, -1.5, .35);
      const n = Math.floor((L - 1) / vahe); for (let k = 0; k < n; k++) aknad(q, L / 2 + (k - (n - 1) / 2) * vahe, x0 + dx * (L / 2 + (k - (n - 1) / 2) * vahe) / L, z0 + dz * (L / 2 + (k - (n - 1) / 2) * vahe) / L, nz);
    });
    const lagi = (pts, y, col) => { const s = new T.ShapeGeometry(new T.Shape(pts.map(([x, z]) => new T.Vector2(x, -z)))); s.rotateX(-H2); K.mesh(s, M(col), 0, y, 0); };
    const uks = (x, z, a, to, label, w = 1.4, y = 0, puit = PU) => { const s = Math.sin(a), c = Math.cos(a), r = a => [x - s * .02 + c * a, z - c * .02 - s * a];
      K.kastR(...r(0), a, w / 2 + .1, .03, y, y + 2.45, M(TU), false); for (const q of [-1, 1]) K.kastR(x + c * q * w / 4 + s * .03, z - s * q * w / 4 + c * .03, a, w / 4 - .03, .02, y + .05, y + 2.35, M(puit), false);
      K.uks(x, z, a, { to, label, w, y }); };
    const ruum = (x0, z0, x1, z1, h, p, s) => { const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, w = x1 - x0, d = z1 - z0;
      K.pind(x0, z0, x1, z1, 0); kast(p, cx, -.2, cz, w, .2, d); kast(VA, cx, h, cz, w, .12, d);
      kast(s, cx, 0, z0 - .1, w + .4, h, .2, true); kast(s, cx, 0, z1 + .1, w + .4, h, .2, true); kast(s, x0 - .1, 0, cz, .2, h, d, true); kast(s, x1 + .1, 0, cz, .2, h, d, true); };
    const lamp = (x, y, z, w = 1.6, d = .4) => K.box(x - w / 2, y, z - d / 2, x + w / 2, y + .05, z + d / 2, K.mat(0xfff6d8, { emissive: 0xc8c4b0 }), false);
    return { M, G, o, maa, kast, silt, punkt, tegu, jutud, seinad, lagi, uks, ruum, lamp };
  };
  const PLOKK = [[-9.7, -26.4, 28.8, -9.9, 0xe8d29a, 7.4], [-30, -26.6, -9.4, -9.9, 0xc8b088, 5.6], [-30, -9.9, -9.4, 18.6, 0x9a5a3a, 4.6], [-5.2, -9.9, 6.9, 30.2, 0x9a5a3a, 4.6]];
  Koht({
    id: 'vastse_kuuste_mois', nimi: 'Vastse-Kuuste mõis', x: 130511.9, z: 137090.8, a: -1.728, r: 45, kaugus: 450, etak: [666493], takso: [130498, 137056, 1.75],
    valis(K) {
      const { M, G, o, maa, kast, silt, punkt, tegu, jutud, seinad } = abi(K), KATUS = 0xa8452e;
      for (const [x0, z0, x1, z1, c, h] of PLOKK) {
        seinad([[x1, z0], [x1, z1], [x0, z1], [x0, z0]], h, c, (q, u, x, z) => { if (Math.abs(x - 23.2) < 2.4 && z > -12 || PLOKK.some(p => x > p[0] - .5 && x < p[2] + .5 && z > p[1] - .5 && z < p[3] + .5 && p[5] > h)) return; for (const y of h > 5 ? [1, h - 2.6] : [1.4]) { q(VA, u, .02, .72, .02, y - .1, y + 1.8); q(KL, u, .04, .6, .02, y, y + 1.7); q(VA, u, .06, .04, .02, y, y + 1.7); q(VA, u, .06, .6, .02, y + 1.15, y + 1.22); } }, 2.9);
        const w = x1 - x0, d = z1 - z0, pikk = w >= d, e = .4, R = h + Math.min(w, d) * .28, m = Math.min(w, d) / 2, A = [x0 - e, h, z0 - e], B = [x1 + e, h, z0 - e], C = [x1 + e, h, z1 + e], D = [x0 - e, h, z1 + e], cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
        const E = pikk ? [x0 + m, R, cz] : [cx, R, z0 + m], F = pikk ? [x1 - m, R, cz] : [cx, R, z1 - m], g = new T.BufferGeometry();
        g.setAttribute('position', new T.Float32BufferAttribute((pikk ? [A, E, F, A, F, B, C, F, E, C, E, D, A, D, E, B, F, C] : [A, B, E, C, D, F, B, C, F, B, F, E, D, A, E, D, E, F]).flat(), 3)); g.computeVertexNormals(); K.mesh(g, K.mat(KATUS, { side: T.DoubleSide }));
        for (const s of [.3, .7]) kast(0xc8c0b0, x0 + w * (pikk ? s : .5), R - 1, z0 + d * (pikk ? .5 : s), .7, 2, .7);
      }
      const y = maa(23.2, -8.5);
      kast(VA, 23.2, y - 1, -9, 5, 1.2, 1.8); K.pind(20.7, -9.9, 25.7, -8.1, y + .2); kast(VA, 23.2, y + 3.5, -8.9, 5.2, .35, 2.2);
      for (const x of [21, 22, 24.4, 25.4]) { K.mesh(K.cyl(.16, .2, 3.3, 10), M(VA), x, y + 1.85, -8.2); K.ring(x, -8.2, .2, y, y + 3.5); }
      const k = new T.Shape([new T.Vector2(-2.7, 0), new T.Vector2(2.7, 0), new T.Vector2(0, 1.3)]); K.mesh(new T.ExtrudeGeometry(k, { depth: 2, bevelEnabled: false }), M(0xe8d29a), 23.2, y + 3.85, -9.8);
      kast(VA, 23.2, y + .2, -9.86, 1.9, 2.8, .04); for (const s of [-.4, .4]) kast(0x4a2a1a, 23.2 + s, y + .25, -9.82, .75, 2.6, .04);
      silt('VASTSE-KUUSTE MÕIS\nja kool', 3.6, .8, 23.2, y + 4.35, -7.74, 0, '#f0e8d0', '#3a2010');
      tegu('koputa', 23.2, -8.8, 'Koputa uksele', jutud('koputa', ['kop-kop', 'vaheaeg. keegi ei tule', 'härra mõisnik ei ole kodus', 'seest hüüti: jalanõud puhtaks'], 40, 'koputasid mõisa uksele'), y + .2);
      const lill = (x, z) => { const b = maa(x, z); kast(0x6a675e, x, b, z, 1.4, .4, 1.4, true); K.mesh(new T.SphereGeometry(.6, 8, 6), M(0x5c7a42), x, b + .7, z); for (let i = 0; i < 6; i++) K.mesh(new T.SphereGeometry(.11, 6, 4), M(0xd8485a), x + Math.cos(i) * .48, b + .95, z + Math.sin(i) * .48); };
      lill(19, -7.6); lill(27.4, -7.6);
      { const x = 17, z = 4, b = maa(x, z); K.mesh(new T.CylinderGeometry(1, 1.05, .9, 12, 1, true), K.mat(0x8c887a, { side: T.DoubleSide }), x, b + .45, z); K.ring(x, z, 1.05, b, b + .9); K.mesh(new T.CircleGeometry(.98, 12).rotateX(-H2), M(0x22303a), x, b + .4, z); for (const s of [-1, 1]) kast(PU, x + s, b, z, .14, 2.2, .14); kast(KATUS, x, b + 2.2, z, 2.6, .14, 1.4); tegu('kaev', x + 1.6, z, 'Hüüa kaevu', jutud('kaev', ['HALLOO', 'halloo... loo... oo', 'kaev vastas: mine õppima'], 30, 'hüüdsid mõisa kaevu'), b); }
      { const x = 26, z = 8, b = maa(x, z); kast(PU, x, b, z, .18, 3, .18, true); kast(PU, x + .4, b + 2.9, z, .9, .14, .14); const kell = K.mesh(new T.CylinderGeometry(.14, .3, .42, 10), M(0xc8a02a), x + .75, b + 2.6, z); K.lahti(kell); let v = 0; K.tick((dt, t) => { v *= Math.exp(-dt); kell.rotation.z = Math.sin(t * 7) * v; });
        tegu('kell', x + .9, z + .8, 'Helista koolikella', () => { const g = G(); v = .7; g.fx?.('choir'); g.say(g.P, K.pick(['TUNDI', 'vahetund! ei, tund', 'hilinesin kakskümmend aastat']), 2.4); punkt('kell', 40, 'helistasid koolikella'); }, b); }
      for (const [x, z, a] of [[13, -3, PI], [13, 12, H2]]) { const b = maa(x, z); K.asi('rongipink', x, z, a, { y: b, w: 2.2 }); K.iste(x, z, a, { h: .45, y: b }); }
      for (const [x, z] of [[30, 4], [33, 14], [12, 22]]) { const b = maa(x, z); K.mesh(new T.CylinderGeometry(.18, .28, 2.4, 6), M(0x5a4030), x, b + 1.2, z); K.mesh(new T.SphereGeometry(1.8, 9, 7), M(0x5c7a42), x, b + 3.6, z); for (let i = 0; i < 7; i++) K.mesh(new T.SphereGeometry(.12, 6, 4), M(0xc0322c), x + Math.cos(i * 2.4) * 1.55, b + 3 + (i % 3) * .45, z + Math.sin(i * 2.4) * 1.55); K.ring(x, z, .3, b, b + 2.4); }
      tegu('oun', 30, 5.3, 'Korja õun', () => { const g = G(); g.fx?.('gulp'); g.say(g.P, K.pick(['hapu nagu kontrolltöö', 'uss oli ka. tere uss', 'mõisa õun, härrade maitse']), 2.4); punkt('oun', 30, 'näppasid mõisa aiast õuna'); }, maa(30, 5.3));
      K.inimene({ x: 19, z: 1, y: maa(19, 1), a: .3, nimi: 'majahoidja Kalju', pose: 'seisab', jutt: ['härrastemaja. nüüd koolimaja', 'tiik on seal pool. ära mine püksis', 'kivimaja keskel, puust tiivad küljes', 'riisun kolmandat nädalat sama lehte'], look: { top: 0x3a5a6a, hair: 0xa8a8a0, age: 61 } });
    }, tapp: []
  });
}
