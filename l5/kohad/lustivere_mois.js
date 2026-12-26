// Lustivere mõis, a small neo-gothic manor of 1881 (now a care home) with a square tower, pointed windows and battlemented gables, in its park. Frame: the middle of the west front, +z west to the drive.
{
  const T = THREE, PI = Math.PI;
  const SEIN = 0xe8dcb8, VA = 0xf6f2e6, KIVI = 0x8a7e6c, KAT = 0x4c5258, KL = 0x34465a, PUU = 0x5a3620, TUME = 0x2c2e32, ROH = 0x4f7a38;
  const X = 79307.8, Z = 83494, A = -1.62;
  const loc = (cx, cz) => { const dx = cx - X, dz = cz - Z; return [dx * Math.cos(A) - dz * Math.sin(A), dx * Math.sin(A) + dz * Math.cos(A)]; };
  const P = [[79311.5, 83469.5], [79315, 83472], [79314.8, 83468.5], [79321.5, 83468], [79336, 83468.3], [79336.8, 83479.5], [79323.8, 83480.3], [79326, 83504], [79326.3, 83520.8], [79315.8, 83521.5], [79316, 83526], [79310, 83528.3], [79308, 83526.8], [79307.8, 83523.3], [79309.3, 83521.8], [79308.3, 83505], [79307.5, 83503], [79302.8, 83503.5], [79302, 83493.8], [79307, 83493.5], [79305.8, 83474.5], [79303.8, 83470.3], [79305.5, 83468.3], [79309.5, 83468]].map(p => loc(...p));
  const sees = (x, z) => P.reduce((s, [ax, az], i) => { const [bx, bz] = P[(i + 1) % P.length]; return (az > z) != (bz > z) && x < ax + (z - az) / (bz - az) * (bx - ax) ? !s : s; }, false);
  Koht({
    id: 'lustivere_mois', nimi: 'Lustivere mõis', x: X, z: Z, a: A, r: 60, kaugus: 450, etak: [472798], takso: [79290, 83487, 0.3],
    valis(K) {
      const G = () => K.G, o = K.o, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, M = c => K.mat(c);
      const B = (a, b, c, d, e, f, m, s = false) => K.box(a, b, c, d, e, f, M(m), s);
      const tri = (pts, c) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pts.flat(), 3)); g.setAttribute('uv', new T.Float32BufferAttribute(pts.length * 2, 2)); g.computeVertexNormals(); K.mesh(g, K.mat(c, { side: T.DoubleSide }), 0, 0, 0); };
      const H = 8.4;
      const aken = (x, z, b, y, h, w = 1) => { const nx = Math.sin(b), nz = Math.cos(b), k = (o, wd, y0, y1, c) => K.kastR(x + nx * o, z + nz * o, b, wd / 2, .02, y0, y1, M(c), false), kolm = (o, wd, y0, t, c) => { const tx = Math.cos(b) * wd / 2, tz = -Math.sin(b) * wd / 2, ox = x + nx * o, oz = z + nz * o; tri([[ox - tx, y0, oz - tz], [ox + tx, y0, oz + tz], [ox, y0 + t, oz]], c); };
        k(.04, w + .24, y - .12, y + h, VA); kolm(.05, w + .24, y + h, w * .8, VA); k(.08, w, y, y + h, KL); kolm(.09, w, y + h, w * .6, KL); k(.11, .07, y, y + h + w * .4, VA); k(.11, w, y + h * .6, y + h * .6 + .07, VA); };
      P.forEach(([ax, az], i) => {
        const [bx, bz] = P[(i + 1) % P.length], L = Math.hypot(bx - ax, bz - az), mx = (ax + bx) / 2, mz = (az + bz) / 2; let b = Math.atan2(-(bz - az), bx - ax); if (sees(mx + Math.sin(b) * .4, mz + Math.cos(b) * .4)) b += PI;
        const nx = Math.sin(b), nz = Math.cos(b), pt = t => [mx + Math.cos(b) * t, mz - Math.sin(b) * t];
        K.kastR(mx - nx * .2, mz - nz * .2, b, L / 2, .2, -1.2, H, M(SEIN), true); K.kastR(mx, mz, b, L / 2 + .05, .1, -1.2, .7, M(KIVI), false); K.kastR(mx, mz, b, L / 2 + .1, .14, 4.15, 4.35, M(VA), false); K.kastR(mx, mz, b, L / 2 + .15, .2, H - .2, H + .15, M(VA), false);
        for (let t = -L / 2 + .3; t < L / 2 - .2; t += 1.1) { const [x, z] = pt(t); K.kastR(x, z, b, .28, .16, H + .15, H + .65, M(SEIN), false); }
        const n = Math.floor((L - .6) / 2.5); for (let j = 0; j < n; j++) { const [x, z] = pt((j - (n - 1) / 2) * (L - .6) / n); for (const y of [1.4, 5]) if (y > 2 || Math.hypot(x, z) > 2) aken(x, z, b, y, y > 2 ? 1.7 : 2); }
        if (L > 3) for (const s of [-1, 1]) { const [x, z] = pt(s * (L / 2 - .15)); K.kastR(x + nx * .1, z + nz * .1, b, .2, .15, -1, H + .5, M(VA), false); K.mesh(new T.ConeGeometry(.22, .7, 4), M(KAT), x + nx * .1, H + .85, z + nz * .1); }
      });
      K.mesh(new T.ShapeGeometry(new T.Shape(P.map(([x, z]) => new T.Vector2(x, -z)))), M(KAT), 0, H, 0).rotation.x = -PI / 2;
      const katus = (c, h) => { const p = c.map(q => loc(...q)).map(([x, z]) => [x, H + .05, z]), m = (a, b) => [(p[a][0] + p[b][0]) / 2, H + h, (p[a][2] + p[b][2]) / 2], e = m(0, 1), f = m(2, 3); tri([p[1], p[2], f, p[1], f, e, p[3], p[0], e, p[3], e, f], KAT); tri([p[0], p[1], e, p[2], p[3], f], SEIN); };
      katus([[79306, 83469], [79322, 83469], [79326, 83521], [79309, 83522]], 3.4); katus([[79336, 83468.5], [79336.8, 83479.8], [79318, 83480.5], [79318, 83469]], 2.6);
      { const y = H + .1; tri([[-5, y, .3], [5, y, .3], [0, y + 3.8, .3]], SEIN); tri([[-5.2, y, .32], [0, y + 3.95, .32], [0, y + 4.25, .32], [-5.2, y + .3, .32], [5.2, y, .32], [0, y + 3.95, .32], [0, y + 4.25, .32], [5.2, y + .3, .32]].filter((q, i) => i < 3 || i > 3), VA); tri([[-5, y, .28], [0, y + 3.8, .28], [0, y + 3.8, -5], [5, y, .28], [0, y + 3.8, .28], [0, y + 3.8, -5]], KAT); aken(0, .3, 0, y + .5, 1.2, .9); }
      { const [x, z] = loc(79311, 83506), Y = 16; B(x - 2.5, 0, z - 2.5, x + 2.5, Y, z + 2.5, SEIN, true); B(x - 2.7, H + .1, z - 2.7, x + 2.7, H + .35, z + 2.7, VA); B(x - 2.75, Y - .25, z - 2.75, x + 2.75, Y + .2, z + 2.75, VA);
        for (const a of [0, 1, 2, 3]) { const b = a * PI / 2, s = Math.sin(b), c = Math.cos(b); aken(x + s * 2.52, z + c * 2.52, b, H + 1, 1.6, .8); aken(x + s * 2.52, z + c * 2.52, b, H + 4.6, 1.5, .8); for (const t of [-2.2, -.75, .75, 2.2]) K.kastR(x + s * 2.55 + c * t, z + c * 2.55 - s * t, b, .32, .2, Y + .2, Y + 1, M(SEIN), false); }
        K.mesh(new T.ConeGeometry(2.6, 3.2, 4), M(KAT), x, Y + 1.8, z).rotation.y = PI / 4; B(x - .03, Y + 3.3, z - .03, x + .03, Y + 5, z + .03, TUME); B(x, Y + 4.4, z - .02, x + .9, Y + 4.9, z + .02, 0xb08a30); }
      const g0 = maa(0, 2), F = Math.max(.1, Math.min(.5, g0 + .4));
      B(-1.1, F, .02, 1.1, F + 2.8, .14, VA); tri([[-1.1, F + 2.8, .14], [1.1, F + 2.8, .14], [0, F + 3.8, .14]], VA); B(-.8, F, .12, .8, F + 2.6, .2, PUU); tri([[-.8, F + 2.6, .2], [.8, F + 2.6, .2], [0, F + 3.3, .2]], KL); B(-.02, F, .2, .02, F + 2.6, .22, TUME);
      B(-1.8, -1, .05, 1.8, F, 1.4, KIVI); K.pind(-1.8, 0, 1.8, 1.4, F); { const g = maa(0, 2.4); B(-1.8, -1, 1.4, 1.8, (F + g) / 2, 1.9, KIVI); K.pind(-1.8, 1.4, 1.8, 2.4, (x, z) => F - Math.min(1, z - 1.4) * (F - g)); }
      { const q = K.silt('LUSTIVERE MÕIS', 2, .3, { bg: '#f6f2e6', fg: '#3a2a18' }); q.position.set(2.3, F + 1.9, .1); }
      const utle = (l, t = 2.5) => { const g = G(); g.say(g.P, K.pick(l), t); };
      K.tegu({ id: 'uks', x: 0, z: .9, y: F, r: 1.1, label: 'Koputa vaikselt uksele', fn: () => { G().fx('click'); utle(['lõunauni. tuleme hiljem', 'keegi hüüdis: supp on laual', 'siin elavad vanad. vaikselt']); } });
      { const x = -6, z = 6, y = maa(x, z); B(x - 1, y + .4, z - .25, x + 1, y + .48, z + .25, PUU); B(x - 1, y + .6, z - .34, x + 1, y + 1, z - .26, PUU); for (const q of [-.9, .8]) B(x + q, y - .3, z - .2, x + q + .1, y + .4, z + .2, TUME); K.takista(x - 1, y, z - .3, x + 1, y + .46, z + .25);
        const m = K.inimene({ x: x - .5, z, y, a: 0, pose: 'istub', nimi: 'proua Linda', look: { age: 86, female: 1, hair: 0xeeeeee, top: 0x8a5a8a, glasses: 1 }, jutt: ['torni ei lasta. põlved ka', 'sina oled see uus poiss v', 'nooruses tantsisin siin saalis', 'kompvek on taskus, küsi'] });
        K.iste(x + .5, z, 0, { h: .5, y }); K.tegu({ id: 'linda', x: -6.4, z: 7.3, y: maa(-6.4, 7.3), r: 1.2, label: 'Küsi kompvekki', fn: () => { const g = G(); if (o.komm) return g.say(m, 'üks päevas, poja', 2.4); o.komm = 1; g.fx('gulp'); g.say(m, 'võta. ja kammi juukseid', 2.6); g.add(20, 'said proualt kompveki'); } }); }
      for (const [x, z, k] of [[-20, 12, 1.2], [-13, 18, 1], [14, 16, 1.3], [22, 8, 1], [20, 26, 1.1], [-24, 24, .9]]) { if (W?.mask?.(...K.linna(x, z)) >= 20) continue; const y = maa(x, z); K.mesh(new T.CylinderGeometry(.18 * k, .28 * k, 3 * k, 6), M(0x5a4632), x, y + 1.5 * k, z); K.mesh(K.sph(2 * k), M(ROH), x, y + 4 * k, z); K.mesh(K.sph(1.4 * k), M(0x5f8a42), x + k, y + 5 * k, z + .4); K.ring(x, z, .3 * k, y - .5, y + 2); }
      { const x = 8, z = 9, y = maa(x, z); K.mesh(new T.CylinderGeometry(1, 1.1, .5, 12), M(KIVI), x, y + .2, z); K.mesh(new T.CylinderGeometry(.85, .85, .06, 12), M(0x6a9ac0), x, y + .46, z); K.ring(x, z, 1.1, y - .3, y + .6);
        K.tegu({ id: 'kaev', x: 8, z: 10.8, y: maa(8, 10.8), r: 1.1, label: 'Viska münt purskkaevu, 1 €', fn: () => { const g = G(); if (!g.maksa(1)) return utle(['münti pole, soov jääb']); g.fx('splash'); utle(['soovisin torni otsa', 'soovisin õlut. ootan', 'münt hüppas tagasi. ei hüpanud']); if (!o.kaev) { o.kaev = 1; g.add(20, 'soovisid Lustivere kaevust'); } } }); }
    }
  });
}
