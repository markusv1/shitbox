// Jõhvi keskväljak and the long promenade: rows of fountain jets in the paving, a round fountain, cranberry chairs and lamps, a kiosk and the young who hang out. Frame: +z south-east along the promenade, -x the street.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, MARI = 0xb8243a, KIVI = 0xc9c2b4;
  const JOAD = [...Array.from({ length: 11 }, (_, i) => [6.5, -22 + i * 2.2]), ...Array.from({ length: 7 }, (_, i) => [6.5, 14 + i * 2.2])];
  Koht({
    id: 'johvi_valjak', nimi: 'Jõhvi keskväljak', x: 152050, z: 3097, a: .598, r: 34, kaugus: 350, etak: [], jata: true, takso: [152043, 3085, .6],
    valis(K) {
      const o = K.o, G = () => K.G, maa = (x, z) => { const [X, Z] = K.linna(x, z); return World.ground(X, Z) - World.ground(152050, 3097); };
      const box = (a, b, c, d, e, f, col, s = false) => K.box(a, b, c, d, e, f, K.mat(col), s), silinder = (x, y, z, r0, r1, h, col, n = 10) => K.mesh(K.cyl(r0, r1, h, n), K.mat(col), x, y + h / 2, z);
      const tegu = (id, x, z, label, fn, r = 1.5) => K.tegu({ id, x, z, y: maa(x, z), r, label, fn });
      for (let z = -24; z <= 27; z += 4.25) box(-2, maa(2, z) - .02, z, 11, maa(2, z) + .025, z + .5, 0xb4aa98);
      for (const [z0, z1] of [[-23, 1], [13, 28]]) for (let z = z0; z < z1; z += 2) box(5.9, maa(6.5, z) - .03, z, 7.1, maa(6.5, z) + .035, z + 2, 0x4a4e54);
      const FY = maa(3, 8);
      silinder(3, FY, 8, 2.7, 2.9, .45, KIVI, 20); silinder(3, FY + .02, 8, 2.35, 2.35, .45, 0x5f9ec4, 20); silinder(3, FY, 8, .35, .5, 1.3, KIVI, 8); silinder(3, FY + 1.3, 8, .9, .3, .25, KIVI, 10); K.ring(3, 8, 2.8, FY - 1, FY + .9);
      const vesi = new T.MeshBasicMaterial({ color: 0xcfeaff, transparent: true, opacity: .7 }), jg = new T.CylinderGeometry(.04, .09, 1, 5).translate(0, .5, 0);
      const ring = [[3, FY + 1.55, 8, 1.3], ...Array.from({ length: 8 }, (_, i) => [3 + Math.sin(i / 8 * PI * 2) * 1.7, FY + .47, 8 + Math.cos(i / 8 * PI * 2) * 1.7, .8])], koik = [...JOAD.map(([x, z]) => [x, maa(x, z) + .03, z, 1.2]), ...ring];
      const J = new T.InstancedMesh(jg, vesi, koik.length), D = new T.Object3D(); K.g.add(J); K.lahti(J);
      let hoog = 0, mm = 0; const joad = t => { koik.forEach(([x, y, z, h], i) => { D.position.set(x, y, z); D.scale.set(1, Math.max(.05, h * (.6 + .4 * Math.sin(t * 1.7 + i * .7)) * (1 + mm)), 1); D.updateMatrix(); J.setMatrixAt(i, D.matrix); }); J.instanceMatrix.needsUpdate = true; J.computeBoundingSphere(); };
      joad(0); K.tick((dt, t) => { hoog = Math.max(0, hoog - dt); mm += ((hoog ? .9 : 0) - mm) * Math.min(1, dt * 2); joad(t); });
      const mari = (x, z, a) => { const y = maa(x, z), s = Math.sin(a), c = Math.cos(a); silinder(x, y, z, .16, .24, .22, 0x3a3d42, 8); const m = K.mesh(new T.SphereGeometry(.42, 10, 7), K.mat(MARI), x, y + .26, z); m.scale.set(1, .5, 1); const q = K.mesh(new T.SphereGeometry(.4, 10, 7), K.mat(MARI), x - s * .34, y + .62, z - c * .34); q.scale.set(1, 1.1, .4); q.rotation.y = a; K.ring(x, z, .3, y - .5, y + .4); K.iste(x, z, a, { h: .46, y }); };
      for (const [x, z] of [[-4.5, -16], [-4.5, 3], [-4.5, 20]]) { const y = maa(x, z); silinder(x, y, z, .06, .06, .7, 0x3a3d42, 6); silinder(x, y + .7, z, .5, .5, .05, 0xe8e2d0, 12); K.ring(x, z, .5, y - .5, y + .8); mari(x, z - 1.2, 0); mari(x, z + 1.2, PI); }
      for (const z of [-19, -4, 17, 27]) { const y = maa(10.5, z); silinder(10.5, y, z, .07, .1, 3, 0x2e3238, 6); const m = K.mesh(new T.SphereGeometry(.36, 10, 8), K.mat(0xe8505e, { emissive: 0x7a1420 }), 10.5, y + 3.25, z); m.scale.y = .9; silinder(10.5, y + 3.55, z, .03, .03, .2, 0x3f6a3a, 5); K.ring(10.5, z, .15, y - .5, y + 3); }
      for (const [x, z] of [[9, -12], [9, 1], [9, 24]]) { const y = maa(x, z); box(x - .7, y - .2, z - .7, x + .7, y + .5, z + .7, 0x6a5a48, true); silinder(x, y + .5, z, .08, .1, .5, 0x5a4030, 5); K.mesh(new T.ConeGeometry(.7, 1.6, 8), K.mat(0x3f6a3a), x, y + 1.75, z); }
      const sy = maa(4, -27); for (const x of [2.2, 5.8]) box(x - .05, sy - .2, -27.05, x + .05, sy + 1.8, -26.95, 0x3a3d42, true);
      for (const a of [0, PI]) { const s = K.silt('JÕHVI PROMENAAD', 4, .8, { bg: '#b8243a', fg: '#ffffff' }); s.position.set(4, sy + 1.9, -27 + (a ? -.04 : .04)); s.rotation.y = a; }
      const ky = maa(11, 9); box(10.4, ky - .2, 7.6, 12.4, ky + 2.3, 10.4, 0xf0e8d4, true); box(10.1, ky + 2.3, 7.3, 12.7, ky + 2.55, 10.7, MARI); box(10.34, ky + 1, 8.1, 10.4, ky + 1.9, 9.9, 0x2a3038); box(10.15, ky + .9, 8, 10.4, ky + 1, 10, 0x8a6238);
      const kk = K.silt('JÄÄTIS & LIMPA', 2.2, .4, { bg: '#2f6fb0', fg: '#fff' }); kk.position.set(10.38, ky + 2.1, 9); kk.rotation.y = -H2;
      const ky2 = maa(1.5, 19); box(1.2, ky2 - .1, 18.7, 1.8, ky2 + .4, 19.3, 0x8a6238, true); box(1.25, ky2 + .4, 18.8, 1.75, ky2 + .75, 19.15, 0x202226); for (const x of [1.38, 1.62]) K.mesh(new T.TorusGeometry(.08, .02, 4, 10), K.mat(0x9aa0a6), x, ky2 + .58, 19.16);
      const noor = (x, z, a, nimi, pose, look, jutt) => K.inimene({ x, z, y: maa(x, z), a, nimi, pose, look, jutt });
      const karl = noor(2.6, 20, -2.2, 'rulapoiss Sten', 'tantsib', { top: 0x2fa06a, hair: 0x6a4a2a, age: 17 }, ['see on mu lugu', 'vanad ei saa aru', 'tule kaasa, ära häbene', 'aku kohe tühi']);
      noor(0, 20.6, 1.9, 'Liisa', 'seisab', { top: 0xe06aa0, hair: 0x2a1a10, female: 1, age: 18 }, ['me oleme siin iga õhtu', 'purskkaev on tasuta dušš', 'kas teil päriselt Opel on', 'ära filmi mind']);
      noor(1.2, 8, H2, 'Artjom', 'seisab', { top: 0x3a3d42, hair: 0x1a1410, age: 19 }, ['münt vette ja soovi', 'ma soovisin autot', 'siin on wifi ja vesi', 'õhtul tulevad kõik']);
      noor(8.3, -8, -H2, 'Nastja', 'seisab', { top: 0xf0c030, hair: 0xd8b060, female: 1, age: 17 }, ['proovi joa vahelt läbi', 'märjaks saad nagunii', 'jõhvikatool on parim', 'kus siin normaalne pood on, seal']);
      noor(11, 11.6, PI, 'jäätisetädi Galina', 'tootab', { top: 0xf4f0e4, hair: 0x8a4a2a, female: 1, age: 57 }, ['jäätis või limpa', 'jõhvikajäätis on oma küla asi', 'ära purskkaevus jalgu pese']);
      const hiljem = (s, f) => G().hiljem?.(s, f), heli = n => G().varu?.helid?.mangi(n, G().P.p.x, G().P.p.z, .7);
      tegu('jaatis', 9.4, 9, 'Osta jõhvikajäätis 1 €', () => { const g = G(); if (!g.maksa?.(1)) return g.say(g.P, 'sente pole', 2); g.fx?.('gulp'); g.say(g.P, K.pick(['HAPU JA HEA', 'keel läks punaseks', 'külm otse ajju']), 2.4); if (!o.jaatis) { o.jaatis = 1; g.add(40, 'sõid jõhvikajäätist'); } }, 1.6);
      tegu('limpa', 9.4, 7, 'Osta limpa 1 €', () => { const g = G(); if (!g.maksa?.(1)) return g.say(g.P, 'sente pole', 2); g.fx?.('gulp'); g.say(g.P, K.pick(['krooks', 'vanasti oli klaaspudelis', 'see on lastele, joon ikka']), 2.4); }, 1.1);
      tegu('munt', 3, 4.6, 'Viska münt vette', () => { const g = G(); if (!g.maksa?.(1)) return g.say(g.P, 'isegi münti pole', 2); heli('klirin'); hoog = 4; g.say(g.P, K.pick(['et opel elaks', 'et Kak vait oleks', 'et raha tagasi tuleks']), 2.4); if (!o.munt) { o.munt = 1; g.add(50, 'soovisid purskkaevu juures'); } }, 1.4);
      tegu('labi', 6.5, -23.6, 'Jookse jugade vahelt', () => { const g = G(); if (g.P.sc) return; const [X0, Z0] = K.linna(6.5, -23), [X1, Z1] = K.linna(6.5, 1.5), y = () => World.ground(q.x, q.z) + .03; let u = 0; const q = g.P.sc = { x: X0, y: World.ground(X0, Z0), z: Z0, face: Math.atan2(X1 - X0, Z1 - Z0), eye: 1.4, cam: [Math.atan2(X1 - X0, Z1 - Z0), .25, 4.5], out: [X1, World.ground(X1, Z1), Z1, Math.atan2(X1 - X0, Z1 - Z0)], pose: (m, t) => { m.legL.rotation.x = Math.sin(t * 11) * .9; m.legR.rotation.x = -Math.sin(t * 11) * .9; m.armL.rotation.set(0, 0, 2.6 + Math.sin(t * 9) * .2); m.armR.rotation.set(0, 0, -2.6 - Math.sin(t * 9) * .2); } }; kest = 0; jooks = dt => { if (g.P.sc !== q) return jooks = null; u = Math.min(1, u + dt / 5); q.x = X0 + (X1 - X0) * u; q.z = Z0 + (Z1 - Z0) * u; q.y = y(); if (u == 1) { g.P.sc = null; g.P.p.set(q.x, q.y, q.z); jooks = null; g.say(g.P, K.pick(['LÄBIMÄRG', 'püksid kleepuvad', 'see oli pesu eest']), 2.4); if (!o.marg) { o.marg = 1; g.add(90, 'jooksid purskkaevudest läbi'); } } }; }, 1.6);
      let jooks = null, kest = 0; K.tick(dt => jooks?.(dt));
      K.tegu({ id: 'seis', sc: 1, x: 6.5, z: -10, r: 60, on: () => !!jooks, label: 'Jää seisma', fn: () => { const g = G(), q = g.P.sc; jooks = null; g.P.sc = null; if (q) g.P.p.set(q.x, q.y, q.z); } });
      tegu('tants', 1.5, 17.6, 'Tantsi kaasa', () => { const g = G(), q = g.P.sc = { x: g.P.p.x, y: g.P.p.y, z: g.P.p.z, face: g.P.face + PI, eye: 1.4, cam: [g.P.face, .2, 4], out: [g.P.p.x, g.P.p.y, g.P.p.z, g.P.face], pose: (m, t) => { m.body.position.y = Math.abs(Math.sin(t * 6)) * .1; m.armL.rotation.set(-1 + Math.sin(t * 6), 0, .8); m.armR.rotation.set(-1 - Math.sin(t * 6), 0, -.8); m.head.rotation.z = Math.sin(t * 3) * .15; } }; heli('muss'); hiljem(5, () => { if (g.P.sc === q) { g.P.sc = null; g.say(karl, K.pick(['PÄRIS HEA', 'nagu mu isa pulmas', 'ära enam tee']), 2.4); if (!o.tants) { o.tants = 1; g.add(60, 'tantsisid noortega'); } } }); }, 1.6);
    }, sees: {}, tapp: []
  });
}
