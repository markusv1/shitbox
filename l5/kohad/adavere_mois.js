// Adavere mõis, a school: the two storey manor house of the 1890s on the west with its middle gable, the flat school wing of the seventies behind. Frame: the manor's front door, +z north to the drive.
{
  const T = THREE, PI = Math.PI;
  const SEIN = 0xe4cf98, VA = 0xf4f0e2, KIVI = 0x8a8478, KAT = 0x8a4634, KL = 0x35475a, PUU = 0x5a3620, HALL = 0xc8c4b8, TUME = 0x44484c;
  const X = 68050.5, Z = 78783.4, A = -2.945;
  const loc = (cx, cz) => { const dx = cx - X, dz = cz - Z; return [dx * Math.cos(A) - dz * Math.sin(A), dx * Math.sin(A) + dz * Math.cos(A)]; };
  const MOIS = [[68030.5, 78793], [68047.8, 78789.5], [68046.5, 78784.3], [68054.5, 78782.5], [68055.5, 78788], [68072, 78784.8], [68076.3, 78804.5], [68058.8, 78805.3], [68060, 78811.3], [68052.3, 78812.8], [68051, 78806.8], [68034, 78810.3]].map(p => loc(...p));
  const KOOL = [[68072, 78784.8], [68075.3, 78784.8], [68076.3, 78789.8], [68081.3, 78788.8], [68080, 78782.5], [68093, 78780], [68101.5, 78822], [68134.5, 78815.5], [68138.3, 78834.3], [68126.5, 78836.5], [68127.8, 78842.8], [68091, 78850], [68084, 78815], [68086.3, 78814.5], [68083.5, 78800], [68076.3, 78804.5]].map(p => loc(...p));
  const sees = (P, x, z) => P.reduce((s, [ax, az], i) => { const [bx, bz] = P[(i + 1) % P.length]; return (az > z) != (bz > z) && x < ax + (z - az) / (bz - az) * (bx - ax) ? !s : s; }, false);
  Koht({
    id: 'adavere_mois', nimi: 'Adavere mõis', x: X, z: Z, a: A, r: 95, kaugus: 450, etak: [243349], takso: [68060, 78771, 1.35],
    valis(K) {
      const G = () => K.G, o = K.o, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, M = c => K.mat(c);
      const B = (a, b, c, d, e, f, m, s = false) => K.box(a, b, c, d, e, f, M(m), s);
      const silt = (t, w, h, x, y, z, a, bg, fg) => { const q = K.silt(t, w, h, { bg, fg }); q.position.set(x, y, z); q.rotation.y = a; };
      const tri = (pts, c) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pts.flat(), 3)); g.setAttribute('uv', new T.Float32BufferAttribute(pts.length * 2, 2)); g.computeVertexNormals(); K.mesh(g, K.mat(c, { side: T.DoubleSide }), 0, 0, 0); };
      const maja = (P, H, col, mois) => {
        P.forEach(([ax, az], i) => {
          const [bx, bz] = P[(i + 1) % P.length], L = Math.hypot(bx - ax, bz - az), mx = (ax + bx) / 2, mz = (az + bz) / 2; let b = Math.atan2(-(bz - az), bx - ax); if (sees(P, mx + Math.sin(b) * .4, mz + Math.cos(b) * .4)) b += PI;
          const nx = Math.sin(b), nz = Math.cos(b), k = (t, o, w, y0, y1, c, d = .03) => K.kastR(mx + Math.cos(b) * t + nx * o, mz - Math.sin(b) * t + nz * o, b, w / 2, d, y0, y1, M(c), false);
          K.kastR(mx - nx * .2, mz - nz * .2, b, L / 2, .2, -1.2, H, M(col), true); k(0, 0, L + .1, -1.2, .5, KIVI, .08); k(0, .05, L + .3, H - .25, H + .1, mois ? VA : TUME, .15);
          const n = Math.floor((L - .8) / (mois ? 2.6 : 3.2)); if (mois && L > 2) k(0, .03, L + .1, 3.95, 4.15, VA, .05);
          for (let j = 0; j < n; j++) { const t = (j - (n - 1) / 2) * (L - .8) / n; for (const y of [1.2, 4.7]) { if (y == 1.2 && mois && Math.hypot(mx + Math.cos(b) * t, mz - Math.sin(b) * t) < 1.6) continue; if (mois) { k(t, .03, 1.35, y - .12, y + 2.42, VA); k(t, .07, 1.05, y, y + 2.3, KL); k(t, .1, .07, y, y + 2.3, VA); k(t, .1, 1.05, y + 1.55, y + 1.62, VA); } else { k(t, .03, 2.5, y, y + 1.7, TUME); k(t, .07, 2.3, y + .1, y + 1.6, KL); k(t, .1, .07, y + .1, y + 1.6, VA); } } }
        });
        const s = new T.Shape(P.map(([x, z]) => new T.Vector2(x, -z))); K.mesh(new T.ShapeGeometry(s), M(TUME), 0, H, 0).rotation.x = -PI / 2;
      };
      maja(MOIS, 8, SEIN, true); maja(KOOL, 7.6, HALL, false);
      { const c = [[68030.5, 78793], [68072, 78784.8], [68076.3, 78804.5], [68034, 78810.3]].map(p => loc(...p)), y = 8.1, p = c.map(([x, z]) => [x, y, z]), e = loc(68040, 78800.8), f = loc(68065, 78795.8), E = [e[0], y + 3.2, e[1]], F = [f[0], y + 3.2, f[1]];
        tri([p[0], p[1], F, p[0], F, E, p[2], p[3], E, p[2], E, F, p[1], p[2], F, p[3], p[0], E], KAT); }
      for (const q of [[68042, 78798], [68055, 78796], [68067, 78794]]) { const [x, z] = loc(...q); B(x - .4, 9.5, z - .4, x + .4, 12.4, z + .4, SEIN); B(x - .5, 12.4, z - .5, x + .5, 12.6, z + .5, TUME); }
      tri([[-4.1, 8.05, .1], [4.1, 8.05, .1], [0, 10.6, .1]], SEIN); for (const s of [-1, 1]) tri([[s * 4.4, 8.05, .3], [0, 10.75, .3], [0, 11, .3], [s * 4.4, 8.3, .3]], VA); tri([[-4.4, 8.3, .3], [0, 11, .3], [0, 11, -4], [0, 11, .3], [4.4, 8.3, .3], [4.4, 8.3, -4], [-4.4, 8.3, .3], [0, 11, -4], [-4.4, 8.3, -4], [0, 11, .3], [4.4, 8.3, -4], [0, 11, -4]], KAT);
      K.mesh(new T.CircleGeometry(.55, 14), M(KL), 0, 9, .14);
      const h = maa(0, 1.6), F = Math.max(.15, Math.min(.5, h + .45));
      B(-1.15, F, .02, 1.15, F + 3.2, .12, VA); B(-.85, F, .1, .85, F + 2.8, .18, PUU); B(-.02, F, .18, .02, F + 2.8, .2, TUME);
      B(-1.8, -1, .05, 1.8, F, 1.4, KIVI); K.pind(-1.8, 0, 1.8, 1.4, F); { const g = maa(0, 2.4); B(-1.8, -1, 1.4, 1.8, (F + g) / 2, 1.9, KIVI); K.pind(-1.8, 1.4, 1.8, 2.4, (x, z) => F - Math.min(1, (z - 1.4) / 1) * (F - g)); }
      for (const s of [-1, 1]) { B(s * 1.55 - .14, F, 1.05, s * 1.55 + .14, F + 3.3, 1.33, VA, true); } B(-1.9, F + 3.3, 0, 1.9, F + 3.6, 1.45, VA);
      silt('ADAVERE MÕIS · KOOL', 3.4, .36, 0, F + 3.45, 1.47, 0, '#f4f0e2', '#3a2a18');
      const utle = (l, t = 2.5) => { const g = G(); g.say(g.P, K.pick(l), t); };
      K.tegu({ id: 'uks', x: 0, z: .8, y: F, r: 1.1, label: 'Koputa koolimaja uksele', fn: () => { const g = G(); g.fx('hit'); utle(['vaheaeg. kedagi pole', 'keegi hüüdis TUND KÄIB', 'uks on suurem kui mu tulevik']); if (!o.uks) { o.uks = 1; g.add(20, 'koputasid mõisakooli uksele'); } } });
      { const x = -7, z = 4, y = maa(x, z), m = K.inimene({ x, z, y, a: .4, pose: 'seisab', nimi: 'majahoidja Ants', look: { age: 64, hair: 0x9a9a9a, top: 0x3a6a4a, stache: true }, jutt: ['muru peal ei sõideta', 'parunil oli vähem aknaid pesta', 'lapsed on vaheajal, mina mitte', 'see uks kriuksub aastast 1893'] });
        K.tegu({ id: 'ants', x: -5.8, z: 4.8, y: maa(-5.8, 4.8), r: 1.2, label: 'Küsi mõisa kohta', fn: () => { G().say(m, K.pick(['sokkel on vanem kui maja', 'parun läks, kool tuli', 'vasakul on uus tiib. uus aastast 1975']), 2.8); if (!o.ants) { o.ants = 1; G().add(30, 'kuulasid majahoidja juttu'); } } }); }
      for (const x of [-12, 9]) { const z = 5, y = maa(x, z); B(x - 1, y + .4, z - .25, x + 1, y + .48, z + .25, PUU); B(x - 1, y + .6, z - .34, x + 1, y + 1, z - .26, PUU); for (const q of [-.9, .8]) B(x + q, y - .3, z - .2, x + q + .1, y + .4, z + .2, TUME); K.takista(x - 1, y, z - .3, x + 1, y + .46, z + .25); K.iste(x, z, 0, { h: .5, y }); }
      { const x = 5, z = 6, y = maa(x, z); B(x - .08, y - .3, z - .08, x + .08, y + 1.4, z + .08, TUME, true); K.mesh(new T.CylinderGeometry(.1, .25, .34, 10), M(0xc9a03a), x, y + 1.55, z);
        K.tegu({ id: 'kell', x, z: z + 1, y, r: 1.1, label: 'Löö koolikella', fn: () => { G().fx('clank'); utle(['KÕLL. keegi ei tulnud', 'tund algas. ma lahkun', 'kell on katki, kõrvad ka']); if (!o.kell) { o.kell = 1; G().add(30, 'helistasid koolikella'); } } }); }
    }
  });
}
