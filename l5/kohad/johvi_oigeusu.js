// Jõhvi Issanda Ristimise kirik (1895): the Orthodox church of grey fieldstone framed with red brick, cross-shaped, green roofs with a drum and onion dome, the bell tower over the west door; inside icons, the iconostasis, candles and no pews. Frame: the middle of the church, +z out of the west door.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const KIVI = 0x96928a, TELLIS = 0xa0483a, ROH = 0x2e6a52, KULD = 0xe8c050, VALGE = 0xf0ece0, TUME = 0x3a2a1e;
  const sibul = (K, x, y, z, r) => { K.mesh(new T.LatheGeometry([[0, 0], [.62, 0], [.95, .35], [1, .7], [.82, 1.15], [.45, 1.5], [.14, 1.8], [0, 2.2]].map(([a, b]) => new T.Vector2(a * r, b * r)), 12), K.mat(ROH), x, y, z); const h = y + 2.2 * r; K.box(x - .05, h - .1, z - .05, x + .05, h + 1.2, z + .05, K.mat(KULD), false); K.box(x - .35, h + .75, z - .04, x + .35, h + .85, z + .04, K.mat(KULD), false); K.box(x - .2, h + 1, z - .04, x + .2, h + 1.08, z + .04, K.mat(KULD), false); K.mesh(new T.SphereGeometry(.14, 6, 5), K.mat(KULD), x, h, z); };
  const viil = (K, x0, z0, x1, z1, y, h, c, telg) => { const z = telg == 'z', a = z ? x0 : z0, b = z ? x1 : z1, l = z ? z1 - z0 : x1 - x0, s = new T.Shape(); s.moveTo(a, 0); s.lineTo(b, 0); s.lineTo((a + b) / 2, h); const g = new T.ExtrudeGeometry(s, { depth: l, bevelEnabled: false }); if (z) g.translate(0, y, z0); else { g.rotateY(-H2); g.translate(x1, y, 0); } K.mesh(g, K.mat(c)); };
  const akna = (K, x, y, z, a, w = .9, h = 2.2) => { const c = Math.cos(a), s = Math.sin(a), p = (w2, h2, d, col, dy = 0) => { K.kastR(x + s * d, z + c * d, a, w2, .02, y + dy, y + dy + h2, K.mat(col), false); K.mesh(new T.CylinderGeometry(w2, w2, .04, 12), K.mat(col), x + s * d, y + dy + h2, z + c * d).rotation.set(H2, 0, -a); }; p(w / 2 + .18, h, .03, TELLIS); p(w / 2, h - .15, .07, 0x23303c, .08); K.kastR(x + s * .1, z + c * .1, a, .03, .02, y, y + h, K.mat(VALGE), false); };
  let KT;
  const kivid = K => KT ||= (() => { let s = 5; const r = () => (s = s * 16807 % 2147483647) / 2147483647; const m = K.tex(256, 256, g => { g.fillStyle = '#c8c0b0'; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 8; j++) for (let i = -1; i < 7; i++) { g.fillStyle = ['#8c8a86', '#a09a90', '#7c7a78', '#988678', '#aaa8a2'][r() * 5 | 0]; g.beginPath(); g.ellipse(i * 42 + (j % 2) * 21 + 20 + r() * 8, j * 32 + 16, 17 + r() * 5, 13 + r() * 3, r() - .5, 0, 7); g.fill(); } }); m.map.wrapS = m.map.wrapT = T.RepeatWrapping; return m; })();
  const keha = (K, x0, z0, x1, z1, h) => { const g = new T.BoxGeometry(x1 - x0, h + 1, z1 - z0), p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, (Math.abs(n.getX(i)) > .5 ? p.getZ(i) : p.getX(i)) / 3, p.getY(i) / 3); K.mesh(g, kivid(K), (x0 + x1) / 2, (h - 1) / 2, (z0 + z1) / 2); K.takista(x0, -1, z0, x1, h, z1); for (const x of [x0, x1]) for (const z of [z0, z1]) K.box(x - .22, -.5, z - .22, x + .22, h, z + .22, K.mat(TELLIS), false); K.box(x0 - .15, h - .45, z0 - .15, x1 + .15, h, z1 + .15, K.mat(TELLIS), false); };
  Koht({
    id: 'johvi_oigeusu', nimi: 'Jõhvi õigeusu kirik', x: 152192.5, z: 3107, a: -1.739, r: 30, kaugus: 450, etak: [430454], takso: [152164, 3123, 1.6],
    valis(K) {
      keha(K, -4.6, -10, 4.6, 12, 6.2); keha(K, -8, -9.6, 8, 2.2, 6.2); keha(K, -3.2, -12.2, 3.8, -10, 4.6);
      viil(K, -4.9, -10.3, 4.9, 8, 6.2, 3, ROH, 'z'); viil(K, -8.3, -9.9, 8.3, 2.5, 6.2, 2.8, ROH, 'x'); viil(K, -3.4, -12.5, 4, -10, 4.6, 1.6, ROH, 'z');
      K.mesh(K.cyl(2.4, 2.4, 4.2, 8), K.mat(VALGE), 0, 10, -3.8); K.mesh(K.cyl(2.6, 2.6, .4, 8), K.mat(TELLIS), 0, 12.2, -3.8); for (let i = 0; i < 4; i++) akna(K, Math.sin(i * H2) * 2.22, 9.4, -3.8 + Math.cos(i * H2) * 2.22, i * H2, .7, 1.6); sibul(K, 0, 12.4, -3.8, 2.3);
      for (const [x, z] of [[-6.2, -7.8], [6.2, -7.8], [-6.2, .4], [6.2, .4]]) { K.mesh(K.cyl(.8, .8, 2.6, 8), K.mat(VALGE), x, 8.6, z); sibul(K, x, 9.9, z, .8); }
      keha(K, -2.8, 7.6, 2.8, 12, 9.5); for (const s of [-1, 1]) for (const e of [-1.6, 1.6]) K.box(s * 2.2 - .25, 9.5, 9.8 + e - .25, s * 2.2 + .25, 12, 9.8 + e + .25, K.mat(VALGE), false); K.box(-2.6, 12, 7.7, 2.6, 12.4, 11.9, K.mat(TELLIS), false);
      K.mesh(K.cyl(.45, .75, .9, 10), K.mat(0x6a5a30), 0, 10.7, 9.8); K.mesh(K.cyl(1.2, 3, 2.6, 4), K.mat(ROH), 0, 13.6, 9.8).rotation.y = PI / 4; sibul(K, 0, 14.8, 9.8, .9);
      for (const s of [-1, 1]) { for (const z of [4.8]) akna(K, s * 4.6, 1.8, z, s * H2); for (const z of [-6.4, -1.6]) akna(K, s * 8, 1.8, z, s * H2, 1.1, 2.6); akna(K, s * 6.2, 1.8, 2.2, 0); akna(K, s * 1.7, 6.8, 12, 0, .6, 1.3); }
      akna(K, 0, 5.2, 12, 0, 1, 1.6);
      K.box(-1.5, -.2, 12, 1.5, 3.1, 12.1, K.mat(TELLIS), false); K.box(-1.1, -.2, 12.1, 1.1, 2.7, 12.14, K.mat(TUME), false); K.box(-.03, 0, 12.14, .03, 2.7, 12.16, K.mat(KULD), false); K.box(-1.9, 3.1, 12, 1.9, 3.3, 13.4, K.mat(ROH), false); viil(K, -1.9, 12, 1.9, 13.4, 3.3, .9, ROH, 'z');
      K.pind(-2, 12, 2, 13.6, .1); K.box(-2, -.3, 12, 2, .1, 13.6, K.mat(0x8a867e), false);
      K.uks(0, 12.15, 0, { to: 'kirik', label: 'Astu kirikusse', w: 2.2 });
      const v = K.inimene({ x: 3.6, z: 13.4, a: -.5, pose: 'seisab', nimi: 'kellamees Stepan', look: { age: 66, hair: 0xd8d4cc, beard: true, top: 0x1c1c22 }, jutt: ['здравствуйте, tere', 'kellad käivad pühapäeval', 'kivid põllult, tellised ahjust', 'müts võta uksel maha'] });
      K.tegu({ id: 'kuplid', x: -4, z: 14, r: 2, label: 'Loe kupleid', fn() { const g = K.G, n = K.o.kup = (K.o.kup || 0) + 1; g.say(g.P, ['üks, kaks... kuus', 'ikka kuus', 'neid on rohkem kui poisse'][Math.min(2, n - 1)], 2.4); if (n == 1) g.add(20, 'lugesid kuplid üle'); if (n == 3) g.say(v, 'vaata parem jalge ette', 2.4); } });
    },
    sees: {
      kirik: {
        h: 7, valgus: { taevas: 0xffe8c0, maa: 0x7a6248 }, tee(K) {
          const B = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), s), o = K.o, x0 = -6.5, x1 = 6.5, z0 = -9.4, z1 = 11.6, utle = t => K.G.say(K.G.P, t, 2.6), punkt = (k, p, t) => { if (!o[k]) { o[k] = 1; K.G.add(p, t); } };
          K.pind(x0, z0, x1, z1, 0); B(x0, -.2, z0, x1, 0, z1, 0x8a6a48); B(-1.1, 0, -5, 1.1, .008, 11.4, 0x8f2e2c); B(x0, 7, z0, x1, 7.2, z1, 0xbcd0e0);
          for (const [a, b, c, d] of [[x0 - .2, z0, x0, z1], [x1, z0, x1 + .2, z1], [x0, z0 - .2, x1, z0], [x0, z1, x1, z1 + .2]]) B(a, 0, b, c, 7, d, VALGE, true);
          for (const s of [-1, 1]) { B(s * 6.5 - .06, 0, z0, s * 6.5 + .06, 1.3, z1, 0x6a8aa0); for (const z of [-4, 1, 6]) { B(s * 6.46 - .04, 2.6, z - .5, s * 6.46 + .04, 5, z + .5, 0xcfe4f4); B(s * 6.4 - .04, 1.5, z + 1.5, s * 6.4 + .04, 2.4, z + 2.2, KULD); B(s * 6.34 - .02, 1.6, z + 1.6, s * 6.34 + .02, 2.3, z + 2.1, [0x8a2430, 0x2c4a6e, 0x3a5a3a][(z + 9) % 3]); } }
          const ikoon = (x, y, w, h, c) => { B(x - w / 2 - .07, y - .07, -7.9, x + w / 2 + .07, y + h + .07, -7.84, KULD); B(x - w / 2, y, -7.84, x + w / 2, y + h, -7.82, c); B(x - w * .2, y + h * .1, -7.82, x + w * .2, y + h * .55, -7.81, 0x3a2a1e); K.mesh(new T.CylinderGeometry(w * .27, w * .27, .01, 10), K.mat(0xf0d878), x, y + h * .7, -7.815).rotation.x = H2; K.mesh(new T.CylinderGeometry(w * .15, w * .15, .02, 10), K.mat(0xd8a880), x, y + h * .68, -7.805).rotation.x = H2; };
          B(x0, 0, -8.2, x1, 3.6, -7.9, TUME, true); B(x0, 3.6, -8.2, x1, 3.75, -7.85, KULD);
          [-5.4, -4, -2.6, -1.3, 1.3, 2.6, 4, 5.4].forEach((x, i) => ikoon(x, 1, .95, 1.8, [0x8a2430, 0x2c4a6e, 0x3a5a3a, 0x6a3a6a][i % 4])); for (let i = 0; i < 9; i++) if (i != 4) ikoon(-4.8 + i * 1.2, 4, .8, 1, i % 2 ? 0x8a2430 : 0x2c4a6e);
          B(-.75, 0, -7.9, .75, 2.9, -7.86, KULD); for (const e of [-.37, .37]) B(e - .28, .3, -7.86, e + .28, 2.4, -7.84, 0x8a2430); ikoon(0, 4, 1.3, 1.6, 0x2c4a6e); B(-.05, 5.8, -8, .05, 6.8, -7.95, KULD); B(-.4, 6.4, -8, .4, 6.5, -7.95, KULD);
          B(-3, 0, -7.9, 3, .2, -6.6, 0xc9c2b2); K.pind(-3, -7.9, 3, -6.6, .2);
          const leegid = []; for (const [i, x] of [[0, -2.6], [1, 2.6]]) { K.mesh(K.cyl(.05, .18, 1.05, 8), K.mat(KULD), x, .72, -5.8); K.mesh(K.cyl(.34, .26, .07, 14), K.mat(KULD), x, 1.28, -5.8); K.ring(x, -5.8, .36, 0, 1.6); for (let j = 0; j < 9; j++) { const a = j / 9 * PI * 2, X = x + Math.sin(a) * .24, Z = -5.8 + Math.cos(a) * .24; B(X - .012, 1.3, Z - .012, X + .012, 1.5 + (j % 3) * .05, Z + .012, 0xf4e8c0); if (i || j % 2) { const l = new T.Mesh(new T.ConeGeometry(.025, .08, 5), new T.MeshBasicMaterial({ color: 0xffd060 })); l.position.set(X, 1.56 + (j % 3) * .05, Z); K.g.add(l); K.lahti(l); leegid.push(l); if (!i) l.userData.oma = j; } } }
          const uus = new T.Mesh(new T.ConeGeometry(.04, .12, 5), new T.MeshBasicMaterial({ color: 0xffd060 })); B(-2.615, 1.3, -5.815, -2.585, 1.72, -5.785, 0xf4e8c0); uus.position.set(-2.6, 1.79, -5.8); uus.visible = !!o.kuunal; K.g.add(uus); K.lahti(uus);
          K.tick((dt, t) => { for (let i = 0; i < leegid.length; i++) leegid[i].scale.y = 1 + Math.sin(t * 4 + i * 1.7) * .15; });
          B(x0, 0, 8.6, x0 + 1.5, 1, 11, PUIT_(), true); for (let i = 0; i < 6; i++) B(x0 + .9, 1, 8.8 + i * .34, x0 + 1.4, 1.06 + (i % 3) * .06, 9.05 + i * .34, i % 2 ? 0xf4e8c0 : KULD);
          function PUIT_() { return 0x8a5c34; }
          const memm = K.inimene({ x: x0 + .5, z: 9.8, a: H2, pose: 'tootab', nimi: 'küünlamemm Vera', look: { age: 74, woman: true, hair: 0xe0e0e0, top: 0x2a3a5a }, jutt: ['küünal üks euro', 'seisa sirgelt, poja', 'pinke pole, nii ongi', 'sõber magas eile püsti'] });
          let kuunal = o.ostis || 0;
          K.tegu({ id: 'osta', x: x0 + 2.3, z: 9.8, label: 'Osta küünal 1 €', on: () => !kuunal, fn() { if (!K.G.maksa(1)) return K.G.say(memm, 'järgmine kord siis'); kuunal = o.ostis = 1; K.G.fx('cash'); K.G.say(memm, 'pane ikooni ette', 2.4); } });
          K.tegu({ id: 'kuunal', x: -2.6, z: -4.6, label: () => kuunal ? 'Süüta küünal' : 'Vaata küünlaid', fn() { if (!kuunal) return utle('küünlad on ukse juures'); kuunal = o.ostis = 0; uus.visible = true; o.kuunal = 1; utle(K.pick(['poiste tervise eest', 'et opel käima läheks', 'et Kak ei eksiks'])); punkt('pk', 50, 'süütasid küünla'); } });
          const isa = K.inimene({ x: 2.2, z: -6.9, y: .2, a: -.2, pose: 'seisab', nimi: 'isa Nikolai', look: { age: 61, hair: 0x9a9690, beard: true, top: 0x121216 }, jutt: ['rahu teile', 'siin seistakse püsti', 'uksed on kõigile lahti', 'ikoonid on sada aastat vanad'] });
          K.tegu({ id: 'onn', x: 1.8, z: -5.6, label: 'Küsi õnnistust', fn() { K.G.say(isa, K.pick(['mine rahuga, sõida tasa', 'hoia oma sõpru', 'pese enne käed ära']), 2.8); punkt('onn', 40, 'said õnnistuse'); } });
          B(5, 0, 7, 6.3, .45, 9.6, 0x8a5c34, true); K.iste(5.5, 8.3, -H2, { h: .45 });
          K.mesh(K.cyl(.02, .02, 2.4, 4), K.mat(KULD), 0, 5.8, -1); for (const [r, y] of [[1, 4.6], [.55, 5.2]]) { K.mesh(new T.TorusGeometry(r, .05, 4, 20), K.mat(KULD), 0, y, -1).rotation.x = H2; for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2; B(Math.sin(a) * r - .03, y, -1 + Math.cos(a) * r - .03, Math.sin(a) * r + .03, y + .25, -1 + Math.cos(a) * r + .03, 0xfff2c8); } }
          B(-1.1, 0, z1 - .04, 1.1, 2.7, z1, TUME); K.uks(0, z1 - .15, PI, { to: null, label: 'Mine välja', w: 2.2 });
          K.valgus(0, 4.5, -1, 0xffe0a8, 12, 20); K.valgus(0, 2.4, -5.4, 0xffc870, 6, 9);
        }
      }
    }
  });
}
