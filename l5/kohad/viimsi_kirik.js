// Viimsi St James church: the house from the map stays (stone, red roof, white tower); inside a light nave with a timber roof, a sea window behind the altar, pews, organ; outside a quiet sea memorial stone. Frame: the main door, +z out.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, VA = 0xf1ede2, PUU = 0xb08a5a, TUME = 0x5a3c24;
  Koht({
    id: 'viimsi_kirik', nimi: 'Viimsi Jaakobi kirik', x: 3763.5, z: -10408, a: 3.386, r: 40, kaugus: 350, etak: [5335594], jata: true, takso: [3745, -10421, -1.5],
    valis(K) {
      const W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      K.uks(0, .1, 0, { to: 'saal', label: 'Mine kirikusse', w: 1.4 });
      // the stone by the sea memorial: only to look at
      const x = -7, z = 5, y = maa(x, z), k = K.mesh(new T.BoxGeometry(2.2, 1.5, .45), K.mat(0x6a6c70), x, y + .7, z), s = K.mesh(new T.BoxGeometry(2.8, .2, 1), K.mat(0x8a8884), x, y + .05, z);
      for (let i = 0; i < 6; i++) K.mesh(new T.BoxGeometry(1.6 - i % 3 * .15, .04, .01), K.mat(0xc8c8c4), x, y + 1.25 - i * .17, z + .235);
      K.takista(x - 1.4, y - .3, z - .5, x + 1.4, y + 1.5, z + .5);
    },
    sees: {
      saal: {
        h: 6, tee(K) {
          const G = () => K.G, o = K.o, c = x => K.mat(x), B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(col), s);
          const X = 5.5, Z = -17;
          K.pind(-X, Z, X, 0, 0); B(-X, -.2, Z, X, 0, 0, 0xa8947a); B(-.9, 0, -13.5, .9, .008, -.2, 0x8a2f2a);
          for (const s of [-1, 1]) { B(s * X, 0, Z, s * (X + .2), 4, 0, VA, true); const t = K.mesh(new T.BoxGeometry(6.2, .12, -Z), c(0xc29a68), s * 2.8, 5.05, Z / 2); t.rotation.z = -s * .36; }
          B(-X, 0, 0, X, 6.2, .2, VA, true); B(-X, 0, Z - .2, X, 6.2, Z, VA, true);
          for (let z = -2; z > Z; z -= 3.2) { B(-X, 3.95, z - .09, X, 4.15, z + .09, TUME); B(-.09, 4.15, z - .09, .09, 6.1, z + .09, TUME);
            for (const s of [-1, 1]) { B(s * X - .03, 1.2, z - 1.9, s * X + .03, 3.1, z - 1.1, 0x9cc4dc); B(s * X - .05, 2.1, z - 1.9, s * X + .05, 2.17, z - 1.1, VA); } }
          B(-.75, 0, 0, .75, 2.5, -.02, TUME);
          K.uks(0, -.08, PI, { to: null, label: 'Mine välja', w: 1.4 });
          // altar, the sea window with a cross, font
          B(-3, 0, Z, 3, .18, Z + 2.4, 0x9a8a72); K.pind(-3, Z, 3, Z + 2.4, .18); B(-1.2, .18, Z + .5, 1.2, 1.1, Z + 1.1, VA, true); B(-1.3, 1.1, Z + .45, 1.3, 1.16, Z + 1.15, 0xd8c89a);
          for (let i = 0; i < 5; i++) B(-1.3, 1.9 + i * .55, Z, 1.3, 2.45 + i * .55, Z + .03, [0x1f4a7a, 0x2a64a0, 0x4a8ac0, 0x8ab8d8, 0xd8e8f0][i]);
          B(-.09, 1.9, Z + .03, .09, 4.65, Z + .09, 0xd8b048); B(-.7, 3.6, Z + .03, .7, 3.78, Z + .09, 0xd8b048);
          for (const s of [-.9, .9]) { B(s - .03, 1.16, Z + .77, s + .03, 1.5, Z + .83, VA); B(s - .015, 1.5, Z + .785, s + .015, 1.6, Z + .815, 0xffc040); }
          B(2.2, .18, Z + 1.8, 2.5, 1, Z + 2.1, 0xc8c2b2, true); K.mesh(new T.CylinderGeometry(.34, .22, .2, 10), c(0xc8c2b2), 2.35, 1.08, Z + 1.95);
          // pews in two rows
          for (let z = -4; z > -13; z -= 1.3) for (const s of [-1, 1]) { const x0 = s < 0 ? -4.4 : 1.2, x1 = x0 + 3.2; B(x0, .4, z - .2, x1, .46, z + .2, PUU); B(x0, .46, z + .2, x1, .95, z + .27, PUU); for (const x of [x0, x1 - .08]) B(x, 0, z - .25, x + .08, .8, z + .27, TUME); K.takista(x0, 0, z - .2, x1, .5, z + .27); }
          for (const x of [-2, 2]) K.iste(x, -6.6, PI, { h: .46 });
          // organ, bell rope, candles
          B(-X, 0, -3.4, -4.3, 2.4, -.6, TUME, true); for (let i = 0; i < 9; i++) K.mesh(new T.CylinderGeometry(.08, .08, 1 + Math.sin(i / 8 * PI) * .9, 8), c(0xc8ccd0), -4.7, 2.9 + Math.sin(i / 8 * PI) * .45, -3.1 + i * .28);
          B(-4.3, .8, -2.6, -4, .9, -1.4, VA);
          K.tegu({ id: 'orel', x: -3.5, z: -2, r: 1.1, label: 'Vajuta oreli klahvi', fn() { const g = G(); g.fx('clank'); g.say(g.P, K.pick(['UUUUU. vabandust', 'ilus. üks noot oskan', 'koor oleks nutnud']), 2.4); if (!o.orel) { o.orel = 1; g.add(30, 'proovisid Viimsi orelit'); } } });
          B(4.98, 1, -1.62, 5.02, 6, -1.58, 0xd8c89a); B(4.9, .9, -1.7, 5.1, 1.2, -1.5, 0x8a2f2a);
          K.tegu({ id: 'kell', x: 4.3, z: -1.6, r: 1, label: 'Tõmba kellanööri', fn() { const g = G(); g.fx('clank'); g.say(g.P, K.pick(['PIMM. kogu Haabneeme kuulis', 'ainult üks kord, luban']), 2.6); if (!o.kell) { o.kell = 1; g.add(40, 'lõid Viimsis kella'); } } });
          B(3.6, 0, -14.6, 4.4, .9, -14, 0x33363b, true); const leegid = []; for (let i = 0; i < 6; i++) { B(3.7 + i * .12, .9, -14.35, 3.74 + i * .12, 1.05, -14.31, VA); const l = K.lahti(B(3.7 + i * .12, 1.05, -14.35, 3.74 + i * .12, 1.11, -14.31, 0xffc040)); l.visible = i < 2; leegid.push(l); }
          K.tegu({ id: 'kuunal', x: 4, z: -13.3, r: 1.1, label: 'Süüta küünal', fn() { const g = G(); const l = leegid.find(l => !l.visible); if (l) l.visible = true; g.say(g.P, K.pick(['meremeeste eest', 'et kõik koju jõuaks', 'vaikne soov']), 2.4); if (!o.kuunal) { o.kuunal = 1; g.add(40, 'süütasid küünla'); } } });
          const op = K.inimene({ x: 2.2, z: -14, a: -.3, pose: 'seisab', nimi: 'Meelis', look: { age: 57, hair: 0x9a9a94, top: 0x17181a, glasses: true }, jutt: ['tere tulemast, jalad puhtaks', 'kirik on uus, patud vanad', 'meri on siinsamas'] });
          K.tegu({ id: 'onn', x: 1.3, z: -13.2, r: 1.1, label: 'Küsi õnnistust', fn() { const g = G(); g.say(op, K.pick(['mine rahuga', 'vaikset merd sulle', 'hoia sõpru, ka seda pikka']), 2.6); if (!o.onn) { o.onn = 1; g.add(40, 'said õnnistuse'); } } });
          K.valgus(0, 4, -5, 0xfff0d8, 7, 14); K.valgus(0, 3.5, -14, 0xffe8c0, 7, 12);
        }
      }
    }
  });
}
