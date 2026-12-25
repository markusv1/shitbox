// Kiviõli Jumalaema Kaitsmise kirik: the little Orthodox church of the miners' town, white silicate brick, low green roof, three-tier bell tower over the north door; inside one warm room with icons, candles and a miner's lamp. Frame: the middle of the body, +z out of the door (north).
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const VALGE = 0xeceae4, VUUK = 0xbab6ae, ROH = 0x3a7258, KULD = 0xe8c050, TUME = 0x4a3020;
  const sibul = (K, x, y, z, r) => { K.mesh(new T.LatheGeometry([[0, 0], [.62, 0], [.95, .35], [1, .7], [.82, 1.15], [.45, 1.5], [.14, 1.8], [0, 2.2]].map(([a, b]) => new T.Vector2(a * r, b * r)), 12), K.mat(KULD), x, y, z); const h = y + 2.2 * r; K.box(x - .04, h - .1, z - .04, x + .04, h + .8, z + .04, K.mat(KULD), false); K.box(x - .25, h + .45, z - .03, x + .25, h + .53, z + .03, K.mat(KULD), false); };
  const viil = (K, x0, z0, x1, z1, y, h) => { const s = new T.Shape(); s.moveTo(x0, 0); s.lineTo(x1, 0); s.lineTo((x0 + x1) / 2, h); const g = new T.ExtrudeGeometry(s, { depth: z1 - z0, bevelEnabled: false }); g.translate(0, y, z0); K.mesh(g, K.mat(ROH)); };
  const tellis = (K, x0, z0, x1, z1, y0, y1) => { K.box(x0, y0, z0, x1, y1, z1, K.mat(VALGE), y0 < 1); for (let y = Math.max(.3, y0 + .3); y < y1; y += .42) K.box(x0 - .012, y, z0 - .012, x1 + .012, y + .025, z1 + .012, K.mat(VUUK), false); };
  const aken = (K, x, y, z, a, w = .8, h = 1.6) => { const s = Math.sin(a), c = Math.cos(a), p = (hw, h0, h1, d, col) => K.kastR(x + s * d, z + c * d, a, hw, .02, y + h0, y + h1, K.mat(col), false); p(w / 2 + .1, -.1, h + .1, .02, TUME); p(w / 2, 0, h, .05, 0x2a3a48); p(.025, 0, h, .08, 0xf4f4f0); p(w / 2, h * .65, h * .65 + .05, .08, 0xf4f4f0); const q = K.mesh(new T.CylinderGeometry(w / 2 + .1, w / 2 + .1, .05, 10, 1, false, H2, PI), K.mat(TUME), x + s * .02, y + h + .08, z + c * .02); q.rotation.order = 'YXZ'; q.rotation.set(-H2, a, 0); };
  Koht({
    id: 'kivioli_kirik', nimi: 'Kiviõli õigeusu kirik', x: 126769.8, z: 4697.5, a: 3.235, r: 20, kaugus: 300, etak: [468131], takso: [126769, 4682, 1.6],
    valis(K) {
      tellis(K, -4.3, -9.5, 4.3, 6.7, -.5, 4); viil(K, -4.7, -9.8, 4.7, 7, 4, 2.3);
      for (const s of [-1, 1]) for (const z of [-6.4, -2, 2.4]) aken(K, s * 4.31, 1.2, z, s * H2);
      aken(K, 0, 1.2, -9.51, PI, 1, 1.8);
      tellis(K, -2.1, 5.6, 2.2, 8.9, -.5, 4.6); K.box(-2.3, 4.6, 5.4, 2.4, 4.8, 9.1, K.mat(ROH), false);
      tellis(K, -1.6, 6, 1.7, 8.5, 4.8, 7); for (const [x, z, a] of [[.05, 8.52, 0], [-1.62, 7.25, -H2], [1.72, 7.25, H2]]) aken(K, x, 5.2, z, a, .7, 1.1);
      K.box(-1.8, 7, 5.8, 1.9, 7.2, 8.7, K.mat(ROH), false); for (const x of [-1.05, 1.15]) for (const z of [6.4, 8.1]) K.box(x - .15, 7.2, z - .15, x + .15, 8.6, z + .15, K.mat(VALGE), false); K.box(-1.3, 8.6, 6.1, 1.4, 8.8, 8.4, K.mat(VALGE), false); K.mesh(K.cyl(.25, .45, .6, 8), K.mat(0x6a5a30), .05, 8, 7.25); K.mesh(K.cyl(.25, 1.8, 1.8, 4), K.mat(ROH), .05, 9.7, 7.25).rotation.y = PI / 4; sibul(K, .05, 10.5, 7.25, .55);
      K.mesh(K.cyl(.8, .8, 1.6, 8), K.mat(VALGE), 0, 6.8, -5); sibul(K, 0, 7.6, -5, 1);
      K.box(-.9, -.2, 8.9, 1, 2.5, 8.95, K.mat(TUME), false); K.box(.02, 0, 8.95, .08, 2.5, 8.97, K.mat(KULD), false); K.box(-1.3, 2.8, 8.9, 1.4, 2.95, 10, K.mat(ROH), false); K.box(-.04, 3.3, 8.92, .14, 4.2, 8.96, K.mat(KULD), false); K.box(-.25, 3.85, 8.92, .35, 4, 8.96, K.mat(KULD), false);
      K.box(-1.4, -.4, 8.9, 1.5, .08, 10.2, K.mat(0x8a867e), false); K.pind(-1.4, 8.9, 1.5, 10.2, .08);
      K.uks(.05, 9, 0, { to: 'tuba', label: 'Astu sisse', w: 1.8 });
      const v = K.inimene({ x: -3.2, z: 10.4, a: .5, pose: 'seisab', nimi: 'vana kaevur Pjotr', look: { age: 72, hair: 0xcfcac0, top: 0x3a3f46 }, jutt: ['kolmkümmend aastat maa all', 'telliste eest maksis kaevandus', 'tsemendikott oli siis kullahind', 'väike kirik, soe sees'] });
      K.tegu({ id: 'tellised', x: 3.6, z: 10, r: 1.8, label: 'Loe telliseid', fn() { const g = K.G; g.say(g.P, K.pick(['kaks tuhat... kaotasin järje', 'üks on viltu', 'valged nagu mu selg']), 2.4); g.say(v, 'mina ladusin, mitte sina', 2.4); if (!K.o.tel) { K.o.tel = 1; g.add(15, 'lugesid kirikus telliseid'); } } });
    },
    sees: {
      tuba: {
        h: 3.6, valgus: { taevas: 0xffe8c0, maa: 0x7a6248 }, tee(K) {
          const B = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), s), o = K.o, x0 = -4, x1 = 4, z0 = -9, z1 = 6.4, utle = t => K.G.say(K.G.P, t, 2.6), punkt = (k, p, t) => { if (!o[k]) { o[k] = 1; K.G.add(p, t); } };
          K.pind(x0, z0, x1, z1, 0); B(x0, -.2, z0, x1, 0, z1, 0x8a6a48); B(-.9, 0, -5, .9, .008, 6.2, 0x8f2e2c); B(x0, 3.6, z0, x1, 3.8, z1, 0x9ab4cc);
          for (const [a, b, c, d] of [[x0 - .2, z0, x0, z1], [x1, z0, x1 + .2, z1], [x0, z0 - .2, x1, z0], [x0, z1, x1, z1 + .2]]) B(a, 0, b, c, 3.6, d, 0xf0e8d8, true);
          for (const s of [-1, 1]) for (const z of [-3.5, 1, 4]) { B(s * 3.96 - .03, 1.2, z - .4, s * 3.96 + .03, 2.8, z + .4, 0xcfe4f4); B(s * 3.95 - .04, 1.95, z - .42, s * 3.95 + .04, 2.02, z + .42, VALGE); }
          B(x0, 0, -6.6, x1, 2.6, -6.4, TUME, true); B(x0, 2.6, -6.6, x1, 2.72, -6.36, KULD);
          [-3.1, -1.9, 1.9, 3.1, 0].forEach((x, i) => { const y = i > 3 ? 2.85 : .9, h = i > 3 ? .7 : 1.4; B(x - .48, y, -6.4, x + .48, y + h, -6.36, KULD); B(x - .4, y + .08, -6.36, x + .4, y + h - .08, -6.34, [0x8a2430, 0x2c4a6e, 0x3a5a3a, 0x6a3a6a, 0x2c4a6e][i]); K.mesh(new T.CylinderGeometry(.16, .16, .02, 10), K.mat(0xf0d878), x, y + h * .68, -6.33).rotation.x = H2; B(x - .14, y + .12, -6.34, x + .14, y + h * .55, -6.32, TUME); });
          B(-.65, 0, -6.4, .65, 2.3, -6.36, KULD); B(-.03, .1, -6.36, .03, 2.2, -6.34, TUME);
          K.mesh(K.cyl(.05, .15, 1, 8), K.mat(KULD), 2, .5, -4.8); K.mesh(K.cyl(.3, .24, .06, 12), K.mat(KULD), 2, 1.02, -4.8); K.ring(2, -4.8, .32, 0, 1.4);
          const leegid = []; for (let j = 0; j < 7; j++) { const a = j / 7 * PI * 2, X = 2 + Math.sin(a) * .2, Z = -4.8 + Math.cos(a) * .2; B(X - .012, 1.04, Z - .012, X + .012, 1.24, Z + .012, 0xf4e8c0); const l = new T.Mesh(new T.ConeGeometry(.025, .08, 5), new T.MeshBasicMaterial({ color: 0xffd060 })); l.position.set(X, 1.3, Z); l.visible = j % 2 == 0 || !!o.kuunal; K.g.add(l); K.lahti(l); leegid.push(l); }
          K.tick((dt, t) => { for (let i = 0; i < 7; i++) leegid[i].scale.y = 1 + Math.sin(t * 4 + i * 2) * .15; });
          K.tegu({ id: 'kuunal', x: 2, z: -3.7, label: 'Süüta küünal 1 €', fn() { if (!K.G.maksa(1)) return utle('tasku on tühi'); o.kuunal = 1; for (const l of leegid) l.visible = true; utle(K.pick(['kaevurite mälestuseks', 'et pea homme ei valutaks', 'poiste eest'])); punkt('pk', 40, 'süütasid Kiviõlis küünla'); } });
          B(-3.9, 0, -5.4, -3, .9, -4.4, 0x8a5c34, true); K.mesh(K.cyl(.13, .15, .3, 8), K.mat(0x8a8a80), -3.4, 1.05, -4.9); K.mesh(new T.SphereGeometry(.09, 8, 6), new T.MeshBasicMaterial({ color: 0xfff0a0 }), -3.4, 1.25, -4.9);
          K.tegu({ id: 'lamp', x: -2.5, z: -4.6, label: 'Vaata kaevurilampi', fn() { utle(K.pick(['see on päris kaevanduslamp', 'põleb siiani', 'raske nagu kuradi ämber'])); punkt('lamp', 20, 'nägid kaevurilampi'); } });
          const isa = K.inimene({ x: -1.8, z: -5.2, a: .3, pose: 'seisab', nimi: 'isa Sergei', look: { age: 55, hair: 0x5a4a3a, beard: true, top: 0x121216 }, jutt: ['tere tulemast', 'meil on väike aga oma', 'teine tulemine, mitte teine õlu', 'kaevurid ehitasid ise'] });
          K.tegu({ id: 'onn', x: -1.2, z: -3.9, label: 'Küsi õnnistust', fn() { K.G.say(isa, K.pick(['mine rahuga', 'sõida vaikselt', 'ja söö midagi sooja']), 2.6); punkt('onn', 30, 'said õnnistuse'); } });
          for (const s of [-1, 1]) { B(s * 3.9 - .3, .38, -.8, s * 3.9 + (s > 0 ? .05 : .3), .46, 2.8, 0x8a5c34); B(s * 3.9 - .25, 0, -.7, s * 3.9 + .05, .38, -.55, TUME); B(s * 3.9 - .25, 0, 2.55, s * 3.9 + .05, .38, 2.7, TUME); K.takista(Math.min(s * 3.55, s * 4), 0, -.8, Math.max(s * 3.55, s * 4), .45, 2.8); K.iste(s * 3.7, 1, -s * H2, { h: .46 }); }
          K.inimene({ x: 3.7, z: 2.1, a: -H2, pose: 'istub', nimi: 'memm Anna', look: { age: 79, woman: true, hair: 0xe0e0e0, top: 0x5a3a5a }, jutt: ['jalad enam ei kanna', 'küünal on eurot väärt', 'noored võiks tihemini käia'] });
          B(-.9, 0, z1 - .04, .9, 2.4, z1, TUME); K.uks(0, z1 - .15, PI, { to: null, label: 'Mine välja', w: 1.8 });
          K.valgus(0, 3, -1, 0xffe0a8, 8, 14); K.valgus(1, 2, -5, 0xffc870, 4, 7);
        }
      }
    }
  });
}
