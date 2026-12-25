// Ristimägi: thousands of small wooden crosses at the forest edge by the road; a quiet place, one may tie a cross of twigs. Frame: +z south, +x east.
{
  const T = THREE, PI = Math.PI, X = -119599, Z = 45991, PUU = [0x8a7660, 0x6e5a46, 0xa39480, 0x584a3c];
  // the roads through here, as the map has them: [half width, points]
  const TEED = [[3, [[-61, -13], [-52, -3], [-40, 1], [-13, 6], [27, 7], [47, 13]]], [3, [[-97, -34], [-95, -27], [-61, -13]]], [5, [[-75, -35], [-60, -35], [47, -37]]]];
  const teel = (x, z) => TEED.some(([w, p]) => p.some(([ax, az], i) => { if (!i) return false; const [bx, bz] = p[i - 1], dx = bx - ax, dz = bz - az, k = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz))); return Math.hypot(x - ax - dx * k, z - az - dz * k) < w; }));
  Koht({
    id: 'ristimagi', nimi: 'Ristimägi', x: X, z: Z, a: 0, r: 40, kaugus: 350, takso: [-119599, 45998, PI / 2],
    valis(K) {
      const y0 = World.ground(X, Z), maa = (x, z) => World.ground(X + x, Z + z) - y0; let s = 5; const R = () => (s = s * 16807 % 2147483647) / 2147483647;
      const P = LAAS.pliiats(K), M = PUU.map(c => K.mat(c, { side: T.DoubleSide }));
      // two crossed flat sticks each
      const rist = (x, z, h, a, m) => { const y = maa(x, z) - .04, c = Math.cos(a), q = Math.sin(a), w = .02 + h * .025, kx = (R() - .5) * h * .25, kz = (R() - .5) * h * .25, p = (u, v) => [x + c * u + kx * v / h, y + v, z - q * u + kz * v / h], b = h * (.24 + R() * .1), v = h * (.62 + R() * .12); P.nel(m, p(-w, 0), p(w, 0), p(w, h), p(-w, h)); P.nel(m, p(-b, v - w), p(b, v - w), p(b, v + w), p(-b, v + w)); };
      let n = 0;
      for (let i = 0; i < 20000 && n < 4200; i++) {
        const k = R(), x = k < .7 ? -10 + (R() + R() - 1) * 24 : -10 + (R() + R() - 1) * 26, z = k < .7 ? 26 + (R() + R() - 1) * 18 : -10 + (R() - .5) * 24;
        if (teel(x, z) || z < -28 || Math.abs(x - Math.sin(z * .2) * .6) < 1.2 && z > 0 && z < 36) continue; n++;
        rist(x, z, .25 + R() * R() * .85, (R() - .5) * 2.2 + (R() < .15 ? PI / 2 : 0), M[n % 4]);
      }
      // the taller ones among them
      for (let i = 0; i < 90; i++) { const x = -10 + (R() + R() - 1) * 30, z = 27 + (R() + R() - 1) * 19; if (teel(x, z) || Math.abs(x) < 3 || Math.hypot(x, z - 31) < 3.5) continue; const y = maa(x, z), h = .9 + R() * 1.1, m = K.mat(PUU[i % 4]); P.kast(m, x - .05, y - .1, z - .05, x + .05, y + h, z + .05); P.kast(m, x - h * .24, y + h * .68, z - .045, x + h * .24, y + h * .68 + .09, z + .045); K.ring(x, z, .1, y - 1, y + h); }
      // the wooden sign by the road and a log to sit on
      const sy = maa(3, 10.5); P.kast(0x5a4636, 2.94, sy - .3, 10.4, 3.06, sy + 1.2, 10.5); K.takista(2.94, sy - 1, 10.4, 3.06, sy + 1.2, 10.5); const sl = K.silt('RISTIMÄGI', 1.5, .4, { bg: '#7a6248', fg: '#f4ecd8' }); sl.position.set(3, sy + 1.3, 10.39); sl.rotation.y = PI; K.g.add(sl);
      const py = maa(2.4, 31); P.kast(0x6a5440, 2.15, py - .1, 30.1, 2.65, py + .42, 31.9); K.takista(2.15, py - 1, 30.1, 2.65, py + .42, 31.9);
      P.lopp(); K.iste(2.4, 31, -PI / 2, { h: .42, y: py });
      // the crosses the player has tied
      const omad = new T.Group(); K.g.add(omad); K.lahti(omad);
      const oma = ([x, z, a]) => { const y = maa(x, z), g = new T.Group(), osa = (w, h, v, c) => { const m = new T.Mesh(new T.BoxGeometry(w, h, .045), K.mat(c)); m.position.y = v; g.add(m); return m; }; osa(.045, .62, .29, 0x6a5236); osa(.38, .04, .42, 0x7a6040).rotation.z = .07; osa(.09, .09, .42, 0xd8cca8).rotation.z = PI / 4; g.position.set(x, y, z); g.rotation.y = a; omad.add(g); };
      (K.o.ristid || []).forEach(oma);
      const tee = (id, z, label) => LAAS.tegu(K, id, 0, z, label, () => {
        const G = K.G, P1 = G.P; if (P1.sc) return; const [x, pz] = World.kohalik(World.kohtS.get('ristimagi').f, P1.p.x, P1.p.z), side = x < 0 ? -1 : 1, q = [side * (1.4 + Math.random() * .5), pz + (Math.random() - .5) * 1.6, (Math.random() - .5) * .8], y = maa(x, pz);
        G.say(P1, 'otsin kaks oksa', 2);
        LAAS.hoia(K, x, pz, side * PI / 2, { y: y + .14, kaua: 4, cam: [.9, .4, 3.4], pose: (m, t) => { G.sitLow?.(m, t); m.head.rotation.x = .45; m.armL.rotation.set(-1, 0, .25 + Math.sin(t * 2) * .05); m.armR.rotation.set(-1, 0, -.25 - Math.sin(t * 2) * .05); }, lopp: () => { const l = K.o.ristid ||= []; l.push(q); if (l.length > 12) l.shift(); omad.clear(); l.forEach(oma); G.say(P1, 'seon rohuga kinni. seisab', 2.4); if (!K.o.tehtud) { K.o.tehtud = 1; G.add(80, 'jätsid Ristimäele risti'); } } });
      }, { y: maa(0, z), r: 4 });
      tee('rist', 17, 'Tee okstest rist');
      LAAS.tegu(K, 'vaikus', 0, 31, 'Ole vaikselt', () => { const G = K.G; if (G.P.sc) return; LAAS.hoia(K, 0, 31, 0, { y: maa(0, 31), kaua: 6, cam: [.5, .25, 5], pose: m => { m.head.rotation.x = .5; m.armL.rotation.set(-.5, 0, -.35); m.armR.rotation.set(-.5, 0, .35); } }); G.hiljem(2.2, () => LAAS.ytle(K, 'vaikus', ['männid kohisevad', 'siin ei pea midagi ütlema', 'igal ristil on keegi mõttes'], 3)); }, { y: maa(0, 31), r: 2.5 });
      LAAS.tegu(K, 'silt', 3, 9.6, 'Loe silti', () => LAAS.ytle(K, 'silt', ['mägi kus igaüks jätab risti', 'räägitakse, et siit lahkujad jätsid esimesed']), { y: sy, r: 1.5 });
    },
    sees: {}, tapp: []
  });
}
