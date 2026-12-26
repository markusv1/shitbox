// Tapa St James church (1932, spire 1994): pale plastered stone, fieldstone foot, red roof, one tall needle spire over the front; inside white walls, pews, altar, organ loft and candles. Frame: the middle of the front of the nave, +z out towards Kesk street.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, SEIN = 0xece6d4, PAE = 0x8f8a7e, KATUS = 0x9a4634, VA = 0xf8f6ee, PRUUN = 0x6a4228, VASK = 0x4a6a62;
  const tyk = pts => { const p = []; for (const q of pts) for (const k of q.length == 3 ? [0, 1, 2] : [0, 1, 2, 0, 2, 3]) p.push(...q[k]); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.computeVertexNormals(); g.setAttribute('uv', new T.Float32BufferAttribute(p.length / 3 * 2, 2)); return g; };
  const abi = K => { const c = K.mat, B = (x0, y0, z0, x1, y1, z1, m, s = false) => K.box(x0, y0, z0, x1, y1, z1, typeof m == 'number' ? c(m) : m, s);
    // a tall round-headed window on a wall looking a
    const aken = (x, z, a, y, w, h, glass = 0x3a5266) => { const s = Math.sin(a), k = Math.cos(a), kuju = (w, h, d, col) => { const sh = new T.Shape(); sh.moveTo(-w / 2, 0); sh.lineTo(w / 2, 0); sh.lineTo(w / 2, h - w / 2); sh.absarc(0, h - w / 2, w / 2, 0, PI, false); sh.lineTo(-w / 2, 0); const q = K.mesh(new T.ShapeGeometry(sh, 6), c(col), x + s * d, y - (col == VA ? .12 : 0), z + k * d); q.rotation.y = a; };
      kuju(w + .3, h + .27, .025, VA); kuju(w, h, .045, glass); const u = K.mesh(new T.BoxGeometry(.07, h - .1, .03), c(VA), x + s * .06, y + h / 2 - .05, z + k * .06); u.rotation.y = a; for (const t of [.3, .6]) { const q = K.mesh(new T.BoxGeometry(w, .07, .03), c(VA), x + s * .06, y + h * t, z + k * .06); q.rotation.y = a; } };
    return { c, B, aken }; };
  Koht({
    id: 'tapa_jakobi_kirik', nimi: 'Tapa Jakobi kirik', x: 69821.5, z: 16871.4, a: .64, r: 40, kaugus: 700, etak: [530504], takso: [69836, 16893, 2.2],
    valis(K) {
      const { c, B, aken } = abi(K), q = (col, ...p) => K.mesh(tyk(p), c(col));
      B(-7.7, -1.5, -28.7, 7.7, 8, -2.8, SEIN); K.takista(-7.7, -2, -28.7, 7.7, 12, -2.8); B(-7.8, -1.5, -28.8, 7.8, .9, -2.7, PAE);
      // nave roof and its two gables
      q(KATUS, [[-8.2, 7.8, -29], [-8.2, 7.8, -2.6], [0, 13.6, -2.6], [0, 13.6, -29]], [[8.2, 7.8, -2.6], [8.2, 7.8, -29], [0, 13.6, -29], [0, 13.6, -2.6]]); q(SEIN, [[-7.7, 8, -2.8], [7.7, 8, -2.8], [0, 13.4, -2.8]], [[7.7, 8, -28.7], [-7.7, 8, -28.7], [0, 13.4, -28.7]]);
      // side vestibules under lean roofs
      for (const s of [-1, 1]) { B(Math.min(s * 3.6, s * 7.7), -1.5, -2.8, Math.max(s * 3.6, s * 7.7), 4.6, 1.6, SEIN, false); K.takista(Math.min(s * 3.6, s * 7.7), -2, -2.8, Math.max(s * 3.6, s * 7.7), 5, 1.6); const a = [s * 3.6, 6.4, -2.8], b = [s * 3.6, 6.4, 1.9], d = [s * 8, 4.5, 1.9], e = [s * 8, 4.5, -2.8]; q(KATUS, s > 0 ? [b, d, e, a] : [a, e, d, b]); q(SEIN, s > 0 ? [[s * 3.6, 4.6, 1.6], [s * 7.7, 4.6, 1.6], [s * 3.6, 6.3, 1.6]] : [[s * 7.7, 4.6, 1.6], [s * 3.6, 4.6, 1.6], [s * 3.6, 6.3, 1.6]]); aken(s * 5.6, 1.6, 0, 1.5, 1, 2.4); B(Math.min(s * 3.6, s * 7.8), -1.5, 1.55, Math.max(s * 3.6, s * 7.8), .9, 1.7, PAE); }
      // the tower
      B(-3.6, -1.5, -3, 3.6, 17, 4, SEIN); K.takista(-3.6, -2, -3, 3.6, 20, 4); B(-3.7, -1.5, -3.1, 3.7, .9, 4.05, PAE);
      for (const y of [8.6, 16.6]) B(-3.85, y, -3.25, 3.85, y + .4, 4.25, VA);
      for (const [x, z, a] of [[0, 4, 0], [-3.6, .5, -H2], [3.6, .5, H2], [0, -3, PI]]) aken(x, z, a, 13, 1.3, 2.9, 0x3a2e26);
      aken(0, 4, 0, 5, 1.4, 3.2); for (const s of [-1, 1]) aken(s * 3.6, .8, s * H2, 9.6, .8, 1.8);
      // gablets, then the needle spire with ball and cross
      for (const [a, b, d] of [[[-3.6, 17, 4], [3.6, 17, 4], [0, 20.2, 3.2]], [[3.6, 17, -3], [-3.6, 17, -3], [0, 20.2, -2.2]], [[3.6, 17, 4], [3.6, 17, -3], [2.8, 20.2, .5]], [[-3.6, 17, -3], [-3.6, 17, 4], [-2.8, 20.2, .5]]]) q(SEIN, [a, b, d]);
      for (const [x, z, a] of [[0, 3.95, 0], [3.55, .5, H2], [-3.55, .5, -H2]]) { const k = K.mesh(new T.CircleGeometry(.62, 16), c(VA), x + Math.sin(a) * .03, 18, z + Math.cos(a) * .03); k.rotation.y = a; }
      K.mesh(new T.CylinderGeometry(2.6, 4.6, 3, 8), c(VASK), 0, 18.5, .5).rotation.y = PI / 8; K.mesh(new T.ConeGeometry(2.7, 15, 8), c(VASK), 0, 27.5, .5).rotation.y = PI / 8;
      K.mesh(new T.SphereGeometry(.3, 8, 6), c(0xd8b040), 0, 35.1, .5); B(-.05, 35.2, .45, .05, 36.6, .55, 0xd8b040); B(-.4, 35.9, .45, .4, 36.05, .55, 0xd8b040);
      // long windows down the sides and at the back
      for (const z of [-6.5, -11, -15.5, -20, -24.5]) { aken(-7.7, z, -H2, 2, 1.5, 4.4); aken(7.7, z, H2, 2, 1.5, 4.4); }
      for (const x of [-4, 0, 4]) aken(x, -28.7, PI, 2.5, 1.3, x ? 3.4 : 4.6);
      // the door with its steps
      B(-1.3, 0, 4, 1.3, 3.5, 4.05, VA); B(-1.05, 0, 4.05, 1.05, 3.2, 4.09, PRUUN); B(-.02, 0, 4.09, .02, 3.2, 4.1, 0x2a1a10); B(.14, 1.2, 4.09, .2, 1.36, 4.14, 0xd8b040);
      q(KATUS, [[-1.8, 3.6, 4.7], [0, 4.7, 4.7], [0, 4.7, 4], [-1.8, 3.6, 4]], [[0, 4.7, 4.7], [1.8, 3.6, 4.7], [1.8, 3.6, 4], [0, 4.7, 4]]); q(VA, [[-1.8, 3.6, 4.68], [1.8, 3.6, 4.68], [0, 4.7, 4.68]]);
      const W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, ay = maa(0, 6.5);
      B(-1.8, -1, 4, 1.8, .02, 5.2, PAE); K.pind(-1.8, 3.9, 1.8, 5.2, .02); K.pind(-1.8, 5.2, 1.8, 6.6, (x, z) => ay + (.02 - ay) * Math.max(0, Math.min(1, (6.6 - z) / 1.4)));
      for (let i = 0; i < 3; i++) B(-1.8, -1, 5.2 + i * .45, 1.8, .02 + (ay - .02) * (i + 1) / 3.5, 5.65 + i * .45, PAE);
      K.uks(0, 4.1, 0, { to: 'kirik', label: 'Astu kirikusse', w: 1.8 });
    },
    kauge(K) { const { c, B } = abi(K); K.G?.W?.ground(69821.5, 16871.4); B(-7.7, 0, -28.7, 7.7, 10, -2.8, SEIN); B(-3.6, 0, -3, 3.6, 18, 4, SEIN); K.mesh(new T.ConeGeometry(3.6, 18, 6), c(VASK), 0, 27, .5); },
    sees: {
      kirik: {
        h: 8, valgus: { taevas: 0xfff8ea, maa: 0x8a7a66 }, tee(K) {
          const { c, B, aken } = abi(K), o = K.o, G = () => K.G, X0 = -7.2, X1 = 7.2, Z0 = -28.2, Z1 = -3, q = (col, ...p) => K.mesh(tyk(p), c(col)), heli = n => G().varu?.helid?.mangi(n, G().P.p.x, G().P.p.z, .8);
          K.pind(X0, Z0, X1, Z1, 0);
          B(X0, -.2, Z0, X1, 0, Z1, 0x8a6440); for (let x = X0 + .6; x < X1; x += .6) B(x, 0, Z0, x + .025, .006, Z1, 0x5a3e28); B(-.9, 0, -22, .9, .012, Z1, 0x8a2c2a);
          for (const [x0, z0, x1, z1] of [[X0 - .3, Z0, X0, Z1], [X1, Z0, X1 + .3, Z1], [X0, Z0 - .3, X1, Z0], [X0, Z1, X1, Z1 + .3]]) { B(x0, 0, z0, x1, 1.1, z1, 0xb8a884, true); B(x0, 1.1, z0, x1, 8, z1, 0xf2eee0, true); }
          // boarded barrel ceiling
          { const n = 8, P = i => { const a = PI * i / n; return [-Math.cos(a) * 7.2, 6.6 + Math.sin(a) * 2.2]; }; for (let i = 0; i < n; i++) { const [ax, ay] = P(i), [bx, by] = P(i + 1); q(i % 2 ? 0xd8c49a : 0xcdb88c, [[ax, ay, Z0], [bx, by, Z0], [bx, by, Z1], [ax, ay, Z1]]); q(0xf2eee0, [[ax, ay, Z0 + .02], [0, 6.6, Z0 + .02], [bx, by, Z0 + .02]], [[0, 6.6, Z1 - .02], [ax, ay, Z1 - .02], [bx, by, Z1 - .02]]); } }
          for (const z of [-7, -12, -17, -22]) { aken(X0, z, H2, 2, 1.5, 4.2, 0xc8dce8); aken(X1, z, -H2, 2, 1.5, 4.2, 0xc8dce8); }
          B(-1.05, 0, Z1 - .04, 1.05, 3.2, Z1, PRUUN);
          K.uks(0, Z1 - .08, PI, { to: null, label: 'Mine välja', w: 1.8 });
          for (const z of [-9, -18]) { for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2, x = Math.sin(a) * .8, zz = z + Math.cos(a) * .8; B(x - .04, 5, zz - .04, x + .04, 5.25, zz + .04, c(0xfff6d8, { emissive: 0xffe8a0 })); } K.mesh(new T.TorusGeometry(.8, .04, 4, 16), c(0xc8a23c), 0, 5, z).rotation.x = H2; B(-.02, 5, z - .02, .02, 8.8, z + .02, 0xc8a23c); K.valgus(0, 4.8, z, 0xffe6bc, 8, 16); }
          // pews, sat on facing the altar
          for (let i = 0; i < 8; i++) { const z = -9 - i * 1.5; for (const s of [-1, 1]) { const x0 = Math.min(s * 1.2, s * 5.6), x1 = Math.max(s * 1.2, s * 5.6); B(x0, .4, z - .25, x1, .47, z + .2, PRUUN); B(x0, .47, z + .2, x1, 1, z + .28, PRUUN); for (const x of [x0, x1 - .08]) B(x, 0, z - .25, x + .08, .85, z + .28, 0x50321e); K.takista(x0, 0, z - .2, x1, .45, z + .25); if (i % 2 == 0) K.iste(s * 2.2, z, PI, { h: .47 }); } }
          // altar: a step, table, cloth, big window-shaped painting of light and hills, cross
          B(-4, 0, -28.2, 4, .18, -23.2, 0xb4ae9e); K.pind(-4, Z0, 4, -23.2, .18);
          B(-1.6, .18, -27.9, 1.6, 1.2, -26.8, VA, true); B(-.5, .5, -26.8, .5, 1.21, -26.78, 0x8a2c2a); B(-.04, .72, -26.77, .04, 1.1, -26.76, 0xd8b040); B(-.16, .94, -26.77, .16, 1.01, -26.76, 0xd8b040);
          aken(0, Z0, 0, 1.7, 3.2, 5, 0x9ab8d8); B(-1.6, 1.7, Z0 + .06, 1.6, 2.7, Z0 + .07, 0x5a7a4a); B(-.1, 2.7, Z0 + .08, .1, 5.6, Z0 + .09, PRUUN); B(-.8, 4.6, Z0 + .08, .8, 4.8, Z0 + .09, PRUUN);
          const leek = [-1.25, 1.25].map(x => { B(x - .12, 1.2, -27.4, x + .12, 1.26, -27.16, 0xc8a23c); B(x - .035, 1.26, -27.32, x + .035, 1.7, -27.25, VA); const l = K.lahti(K.mesh(new T.SphereGeometry(.05, 6, 5).scale(1, 1.8, 1), c(0xffd060, { emissive: 0xffa820 }), x, 1.8, -27.28)); l.visible = !!o.kuunal; return l; });
          K.tegu({ id: 'kuunal', x: 2.6, z: -25.6, y: .18, r: 1.6, label: 'Süüta küünlad', fn() { const g = G(); for (const l of leek) l.visible = true; heli('sammud'); g.say(g.P, K.pick(['vaikne soov', 'et opel kestaks', 'poiste eest']), 2.4); if (!o.kuunal) { o.kuunal = 1; g.add(50, 'süütasid küünlad'); } } });
          // pulpit and hymn board
          K.mesh(new T.CylinderGeometry(.75, .65, 1.1, 8), c(PRUUN), -5.2, 1.55, -24.6); K.mesh(new T.CylinderGeometry(.2, .3, 1, 8), c(PRUUN), -5.2, .5, -24.6); K.ring(-5.2, -24.6, .8, 0, 2.2);
          B(5.2, 1.8, Z0 + .02, 6.2, 3.2, Z0 + .06, 0x2a1a10); for (let i = 0; i < 4; i++) B(5.4, 2 + i * .3, Z0 + .06, 6 - (i % 2) * .15, 2.14 + i * .3, Z0 + .07, VA);
          const opetaja = K.inimene({ x: 3.4, z: -23.9, y: .18, a: -.3, pose: 'seisab', nimi: 'õpetaja Mari', look: { age: 47, female: 1, hair: 0x6a4a2a, top: 0x1c1c20 }, jutt: ['tere tulemast', 'torn sai valmis pika ootamise peale', 'istu, siin on rahu', 'rongimüra ei kosta'] });
          K.tegu({ id: 'onn', x: 3.4, z: -22.6, r: 1.3, label: 'Küsi õnnistust', fn() { const g = G(); g.say(opetaja, K.pick(['mine rahus', 'sõida vaikselt', 'hoia oma sõpru']), 2.8); if (!o.onn) { o.onn = 1; g.add(60, 'said õnnistuse'); } } });
          // organ loft over the door, on two posts
          B(X0, 3.8, -6.4, X1, 4.1, Z1, 0xd8c49a); B(X0, 4.1, -6.4, X1, 5, -6.25, VA); for (const x of [-2.9, 2.9]) B(x - .15, 0, -6.4, x + .15, 3.8, -6.1, VA, true);
          B(-2.6, 4.1, -3.6, 2.6, 5, -3.05, PRUUN); for (let i = 0; i < 15; i++) K.mesh(new T.CylinderGeometry(.11, .11, 2.4 - Math.abs(i - 7) * .18, 8), c(0xc8ccd0), -2.2 + i * .31, 5 + (2.4 - Math.abs(i - 7) * .18) / 2, -3.25);
          B(-6.6, 0, -5.4, -5.2, 1, -4.4, 0x2a1a10, true); B(-5.2, .75, -5.3, -5, .8, -4.5, VA);
          K.tegu({ id: 'harmoonium', x: -4.2, z: -4.9, r: 1.2, label: 'Vajuta harmooniumi', fn() { const g = G(); heli('kell'); g.say(g.P, K.pick(['UUUUUU', 'ilus, üks noot', 'lõõts ohkas']), 2.4); o.harm = (o.harm || 0) + 1; if (o.harm == 3) g.add(40, 'mängisid Tapa kirikus'); } });
        }
      }
    }
  });
}
