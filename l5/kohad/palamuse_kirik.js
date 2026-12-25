// Palamuse Bartholomeuse kirik: the old whitewashed fortress church with red roofs, the baroque-capped west tower with clock faces, inside whitewashed vault ribs, the carved pulpit and altar of 1696. Frame: the middle of the church, +z the west door, +x south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const abi = K => {
    const M = m => typeof m == 'number' ? K.mat(m) : m, B = (a, b, c, d, e, f, m, s = false) => K.box(a, b, c, d, e, f, M(m), s), maa = (x, z) => K.G?.W?.ground ? K.G.W.ground(...K.linna(x, z)) - K.g.position.y : 0;
    const nurk = (m, pts, o) => { const p = [], [a, b, c] = pts, u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], d = (u[1] * v[2] - u[2] * v[1]) * o[0] + (u[2] * v[0] - u[0] * v[2]) * o[1] + (u[0] * v[1] - u[1] * v[0]) * o[2], q = d < 0 ? [...pts].reverse() : pts; for (let i = 2; i < q.length; i++) p.push(...q[0], ...q[i - 1], ...q[i]); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); K.mesh(g, M(m)); };
    const viil = (x0, z0, x1, z1, y, h, k, g, piki = 'z') => { const o = .45; if (piki == 'z') { const m = (x0 + x1) / 2; for (const [e, s] of [[x0 - o, -1], [x1 + o, 1]]) nurk(k, [[e, y - .15, z0 - o], [e, y - .15, z1 + o], [m, y + h, z1 + o], [m, y + h, z0 - o]], [s, 1, 0]); for (const [z, s] of [[z0, -1], [z1, 1]]) nurk(g, [[x0, y, z], [x1, y, z], [m, y + h - .15, z]], [0, 0, s]); } else { const m = (z0 + z1) / 2; for (const [e, s] of [[z0 - o, -1], [z1 + o, 1]]) nurk(k, [[x0 - o, y - .15, e], [x1 + o, y - .15, e], [x1 + o, y + h, m], [x0 - o, y + h, m]], [0, 1, s]); for (const [x, s] of [[x0, -1], [x1, 1]]) nurk(g, [[x, y, z0], [x, y, z1], [x, y + h - .15, m]], [s, 0, 0]); } };
    const kuju = (x, y, z, a, w, h, m, tipp) => { const s = new T.Shape(), u = w / 2; s.moveTo(-u, 0); s.lineTo(u, 0); if (tipp) { s.lineTo(u, h - w * .8); s.quadraticCurveTo(u, h - w * .3, 0, h); s.quadraticCurveTo(-u, h - w * .3, -u, h - w * .8); } else { s.lineTo(u, h - u); s.absarc(0, h - u, u, 0, PI, false); } const g = new T.ShapeGeometry(s, 6); g.rotateY(a); K.mesh(g, M(m), x, y, z); };
    const aken = (x, y, z, a, w, h, raam = 0xf4f1e6, klaas = 0x34465a, tipp) => { const s = Math.sin(a), c = Math.cos(a); kuju(x + s * .03, y - .12, z + c * .03, a, w + .3, h + .3, raam, tipp); kuju(x + s * .06, y, z + c * .06, a, w, h, klaas, tipp); K.kastR(x + s * .08, z + c * .08, a, .035, .02, y, y + h - .1, M(raam), false); for (let q = .7; q < h - w / 2; q += .7) K.kastR(x + s * .08, z + c * .08, a, w / 2, .02, y + q, y + q + .05, M(raam), false); };
    const ruum = (x0, z0, x1, z1, h, sein, porand, lagi, y = 0) => { K.pind(x0, z0, x1, z1, y); B(x0, y - .2, z0, x1, y, z1, porand); B(x0, y + h, z0, x1, y + h + .15, z1, lagi); B(x0 - .2, y, z0, x0, y + h, z1, sein, true); B(x1, y, z0, x1 + .2, y + h, z1, sein, true); B(x0, y, z0 - .2, x1, y + h, z0, sein, true); B(x0, y, z1, x1, y + h, z1 + .2, sein, true); };
    const koonus = (x, y, z, r0, r1, h, m, n = 8, a = PI / n) => { const g = new T.CylinderGeometry(r1, r0, h, n, 1, r1 > 0 && r1 < r0 * .02); g.rotateY(a); K.mesh(g, M(m), x, y + h / 2, z); };
    return { M, B, maa, nurk, viil, kuju, aken, ruum, koonus };
  };
  const SEIN = 0xf3f0e6, KIVI = 0x8a8478, KATUS = 0xa4432f, KIIV = 0x2f3a3a, TUME = 0x2c2620, PUU = 0x5a3822, KULD = 0xcaa13c;
  Koht({
    id: 'palamuse_kirik', nimi: 'Palamuse kirik', x: 107797, z: 80222, a: -1.24, r: 36, kaugus: 700, etak: [466033], jata: false, takso: [107778, 80186, 0.3], tapp: [],
    kauge(K) { const { B, koonus, viil } = abi(K); B(-8, 0, -3.5, 10, 7.5, 14.7, SEIN); viil(-8, -3.5, 10, 14.7, 7.5, 6, KATUS, SEIN); B(-2.4, 0, 11.6, 3.6, 17, 17.6, SEIN); koonus(.6, 17, 14.6, 3.6, 0, 10, KIIV); },
    valis(K) {
      const { B, maa, aken, viil, koonus, kuju } = abi(K);
      const kere = (x0, z0, x1, z1, h) => { B(x0, -3, z0, x1, h, z1, SEIN, true); B(x0 - .06, -3, z0 - .06, x1 + .06, .7, z1 + .06, KIVI); B(x0 - .12, h - .22, z0 - .12, x1 + .12, h, z1 + .12, 0xd8d2c2); for (let x = x0 + .4; x < x1; x += 1.7) for (const z of [z0 - .03, z1 + .03]) K.mesh(new T.DodecahedronGeometry(.32, 0).scale(1.3, .8, .25), K.mat(KIVI), x, .45, z); };
      kere(-7.9, -3.6, 10.1, 14.7, 7.2); viil(-7.9, -3.6, 10.1, 14.7, 7.2, 6.8, KATUS, SEIN);
      kere(-4.9, -15.3, 7.1, -3.6, 6); viil(-4.9, -15.3, 7.1, -3.6, 6, 4.8, KATUS, SEIN);
      kere(-10.8, -10.5, -4.9, -3.8, 3.6); viil(-10.8, -10.5, -4.9, -3.8, 3.6, 2, KATUS, SEIN, 'x');
      for (const [x, z, a] of [[-6.6, -16.2, -.7], [8.6, -16.1, .7]]) { K.kastR(x, z, a, .5, 1.3, -2, 4.4, K.mat(SEIN)); K.kastR(x, z, a, .6, 1.4, 4.4, 4.7, K.mat(KATUS), false); }
      for (const z of [-.6, 4, 8.6, 12.6]) { aken(-7.9, 1.8, z, -H2, 1.4, 3.9, 0xd8d2c2, 0x34465a, true); aken(10.1, 1.8, z, H2, 1.4, 3.9, 0xd8d2c2, 0x34465a, true); }
      for (const z of [-6.5, -12]) aken(7.1, 1.6, z, H2, 1.2, 3.4, 0xd8d2c2, 0x34465a, true); aken(-4.9, 1.6, -13, -H2, 1.2, 3.4, 0xd8d2c2, 0x34465a, true); aken(1.1, 1.8, -15.3, PI, 1.6, 3.6, 0xd8d2c2, 0x4a5a80, true);
      for (const x of [-5.4, 7]) aken(x, 2, 14.7, 0, 1.3, 3.6, 0xd8d2c2, 0x34465a, true);
      B(-2.4, -3, 11.6, 3.6, 17, 17.6, SEIN, true); for (const y of [9, 16.6]) B(-2.6, y, 11.4, 3.8, y + .4, 17.8, 0xd8d2c2);
      for (const [a, x, z] of [[0, .6, 17.6], [H2, 3.6, 14.6], [-H2, -2.4, 14.6], [PI, .6, 11.6]]) { const s = Math.sin(a), c = Math.cos(a); aken(x, 11.2, z, a, 1.3, 2.6, 0xd8d2c2, TUME); for (const [r, m, d] of [[.95, KULD, .05], [.8, 0xf6f2e4, .08]]) { const g = new T.CircleGeometry(r, 20); g.rotateY(a); K.mesh(g, K.mat(m), x + s * d, 15.3, z + c * d); } K.kastR(x + s * .11, z + c * .11, a, .04, .01, 15.3, 15.95, K.mat(TUME), false); K.kastR(x + s * .11 + c * .22, z + c * .11 - s * .22, a, .22, .01, 15.27, 15.33, K.mat(TUME), false); }
      koonus(.6, 17, 14.6, 4.6, 2.6, 2, KIIV, 8); koonus(.6, 19, 14.6, 2.6, 3, 1.2, KIIV); koonus(.6, 20.2, 14.6, 3, 1.4, 1.4, KIIV); koonus(.6, 21.6, 14.6, 1.4, 1.4, 2.2, SEIN); koonus(.6, 23.8, 14.6, 1.8, .9, 1, KIIV); koonus(.6, 24.8, 14.6, .9, 0, 5, KIIV); K.mesh(new T.SphereGeometry(.35, 8, 6), K.mat(KULD), .6, 30, 14.6); B(.55, 30.2, 14.57, .65, 31.4, 14.63, KULD); B(.3, 31.1, 14.57, 1.1, 31.25, 14.63, KULD);
      kuju(.6, 0, 17.66, 0, 2.9, 4.2, 0xd8d2c2, true); kuju(.6, 0, 17.7, 0, 2.1, 3.5, PUU, true); B(.57, 0, 17.7, .63, 2.9, 17.74, TUME); B(.25, 1.2, 17.7, .4, 1.35, 17.78, TUME);
      B(-1.6, -2, 17.6, 2.8, .06, 19, 0x8d877b); K.pind(-1.6, 17.6, 2.8, 20, (x, z) => Math.max(maa(x, z), .06 - Math.max(0, z - 19) * .3));
      K.uks(.6, 17.72, 0, { to: 'saal', label: 'Astu kirikusse', w: 2.1 });
      const y = maa(-6, 20); koonus(-6, y, 20, .3, .24, .9, KIVI); B(-6.08, y + .9, 19.93, -5.92, y + 1.9, 20.07, KIVI); const g = new T.TorusGeometry(.42, .09, 6, 16); K.mesh(g, K.mat(KIVI), -6, y + 1.65, 20); B(-6.55, y + 1.57, 19.94, -5.45, y + 1.73, 20.06, KIVI); K.ring(-6, 20, .3);
      const v = maa(5.5, 20.5); const mees = K.inimene({ x: 5.5, z: 20.5, y: v, a: -.4, pose: 'seisab', nimi: 'kellamees Priit', look: { age: 47, hair: 0x6a4a2a, top: 0x54402c, skin: 0xe2ac88 }, jutt: ['kell näitab kolme külge, neljas vaatab ise', 'koolipoisid jooksid siin ümber kiriku', 'vihik on tornis, ära puutu', 'müürid on kindluse jagu paksud'] });
      K.tegu({ id: 'ring', x: 5.5, z: 22, y: v, r: 1.4, label: 'Jookse ümber kiriku', fn() { const s = K.o, g = K.G; s.ri = (s.ri || 0) + 1; g.say(mees, K.pick(['nagu vanasti, Toots ees', 'õpetaja nägi, nüüd saad', 'kolm ringi ja kõht on tühi']), 2.6); if (s.ri == 1) g.add(30, 'tegid poiste ringi'); } });
    },
    sees: {
      saal: {
        h: 8, tee(K) {
          const { B, ruum, aken, kuju } = abi(K), G = () => K.G, o = () => K.o;
          ruum(-7.2, -2.9, 9.4, 14, 8, 0xf4f1e8, 0x8a7a68, 0xf4f1e8);
          K.uks(.6, 13.9, PI, { to: null, label: 'Mine õue' }); kuju(.6, 0, 13.98, PI, 2.3, 3.5, PUU, true); K.uks(6.6, 13.9, PI, { to: 'torn', label: 'Mine torni' }); kuju(6.6, 0, 13.98, PI, 1.3, 2.5, PUU, true);
          for (const x of [-3.4, 5.4]) for (const z of [2.2, 8.4]) { B(x - .35, 0, z - .35, x + .35, 5.4, z + .35, 0xf4f1e8, true); B(x - .45, 5.4, z - .45, x + .45, 5.7, z + .45, 0xd8d2c2); }
          for (const x of [-3.4, 5.4]) for (const z0 of [-2.9, 2.2, 8.4]) for (let i = 0; i < 6; i++) { const z = z0 + i + .5, y = 5.7 + 2 * Math.sin(PI * (i + .5) / 6); if (z < 13.9) B(x - .12, y - .1, z - .55, x + .12, y + .1, z + .55, 0xa8a294); }
          for (const z of [2.2, 8.4]) for (let i = 0; i < 9; i++) { const x = -3.4 + 8.8 * (i + .5) / 9, y = 5.7 + 2.1 * Math.sin(PI * (i + .5) / 9); B(x - .55, y - .1, z - .12, x + .55, y + .1, z + .12, 0xa8a294); }
          for (const z of [0, 5.3, 11]) { aken(-7.2, 2, z, H2, 1.4, 3.9, 0xd8d2c2, 0xbcd4e4, true); aken(9.4, 2, z, -H2, 1.4, 3.9, 0xd8d2c2, 0xbcd4e4, true); }
          B(-2.8, 0, -2.9, 4.8, .24, .2, KIVI); K.pind(-2.8, -2.9, 4.8, .2, .24);
          B(-.5, .24, -2.6, 2.5, 1.3, -1.9, 0x7a766c, true); B(-.6, 1.3, -2.7, 2.6, 1.46, -1.8, 0xd8d2c2);
          B(-.2, 1.46, -2.85, 2.2, 4.6, -2.7, PUU); for (const x of [-.1, .45, 1.55, 2.1]) B(x - .08, 1.5, -2.7, x + .08, 4, -2.6, KULD); kuju(1, 1.8, -2.68, 0, 1, 2.2, 0x34467a); B(.96, 2.1, -2.66, 1.04, 3.5, -2.64, 0xe8d8b8); B(.6, 3, -2.66, 1.4, 3.08, -2.64, 0xe8d8b8); for (const [x, y] of [[-.3, 4.6], [1, 5.2], [2.3, 4.6]]) K.mesh(new T.SphereGeometry(.22, 8, 6), K.mat(KULD), x, y, -2.75); B(.2, 4.6, -2.85, 1.8, 5.1, -2.7, KULD);
          const kx = -5.6, kz = .8; K.mesh(new T.CylinderGeometry(.75, .65, 1.1, 8), K.mat(PUU), kx, 1.85, kz); K.mesh(new T.CylinderGeometry(.14, .2, 1.3, 8), K.mat(PUU), kx, .65, kz); K.mesh(new T.CylinderGeometry(.85, .85, .14, 8), K.mat(KULD), kx, 3.9, kz); K.mesh(new T.ConeGeometry(.6, .6, 8), K.mat(KULD), kx, 4.25, kz); for (let i = 0; i < 8; i++) { const a = i * PI / 4 + PI / 8; kuju(kx + Math.sin(a) * .66, 1.5, kz + Math.cos(a) * .66, a, .3, .7, [0x8a2a28, 0x2c4a6e, 0x2c5a3a][i % 3]); } K.ring(kx, kz, .8);
          for (let z = 3.6; z < 11.2; z += 1.5) for (const x of [-1.1, 3.1]) K.asi('kirikupink', x, z, PI, { w: 2.8 });
          for (const z of [4.2, 9]) { K.asi('kroonlyhter', 1, z, 0, { y: 4.6 }); K.valgus(1, 4.8, z, 0xffd890, 8, 12); }
          K.asi('orel', -5.2, 12.9, PI, { w: 2.8, h: 3.2, d: 1.2 });
          const op = K.inimene({ x: -2, z: -1.2, a: .4, pose: 'seisab', nimi: 'õpetaja Jaak', look: { age: 61, hair: 0xa8a49c, top: 0x18181c, skin: 0xdcaa8a }, jutt: ['kantsel on aastast 1696, ära nõjatu', 'see kirik on põlenud ja püsti jäänud', 'vaiksemalt, võlv kordab kõike', 'peigmees, sina istu ette'] });
          K.tegu({ id: 'kaja', x: 1, z: 2, r: 1.4, label: 'Proovi kaja', fn() { const g = G(); g.say(g.P, K.pick(['HALOO', 'TORJAAA', 'kas keegi on']), 1.8); g.hiljem?.(1.4, () => g.say(op, K.pick(['kuuldud. ka üleval', 'aitab küll']), 2.2)); } });
          K.tegu({ id: 'plaat', x: 4.2, z: .8, r: 1.3, label: 'Loe vana kiviplaati', fn() { const g = G(), s = o(); if (!s.pl) { s.pl = 1; g.add(20, 'lugesid keskaegset kivi'); } g.say(g.P, K.pick(['aasta 1458, kiri kulunud', 'viis risti, kõik alles']), 2.6); } });
          B(3.7, .0, 1, 4.7, .05, 2.6, 0xa8a294); B(4.15, .05, 1.2, 4.25, .06, 2.4, 0x6a665c); B(3.9, .05, 1.5, 4.5, .06, 1.6, 0x6a665c);
          K.tegu({ id: 'altar', x: 1, z: -.6, r: 1.3, label: 'Põlvita hetkeks', fn() { const g = G(), s = o(); g.say(g.P, K.pick(['vaikne mõte sõpradele', 'palun, et pulmad läheks hästi', 'põlved ragisevad']), 2.6); if (!s.po) { s.po = 1; g.add(20, 'olid hetke vaikselt'); } } });
          K.tegu({ id: 'orel', x: -5.2, z: 11.4, r: 1.3, label: 'Mängi orelit', fn() { const g = G(), s = o(); g.fx('choir'); g.say(g.P, K.pick(['uus orel, vana mängija', 'pedaalid on ka olemas v', 'Alx lööb jalaga takti']), 2.4); if (!s.or) { s.or = 1; g.add(30, 'mängisid Palamusel orelit'); } } });
        }
      },
      torn: {
        h: 4.4, tee(K) {
          const { B, ruum, aken, koonus } = abi(K), G = () => K.G, o = () => K.o;
          ruum(-1.8, 12.2, 3, 17, 4.4, 0xd8d2c2, 0x6a5038, 0x5a4230);
          K.uks(.6, 16.9, PI, { to: 'saal', label: 'Mine kirikusse' }); B(0, 0, 16.96, 1.2, 2.2, 17, PUU);
          aken(-1.8, 1.4, 14.6, H2, .9, 1.9, 0xbdb6a4, 0xbcd4e4); aken(3, 1.4, 14.6, -H2, .9, 1.9, 0xbdb6a4, 0xbcd4e4);
          B(-.5, 0, 12.4, 1.7, 1.9, 13.1, 0x4a3420, true); for (const [x, y, r] of [[.2, 1.3, .34], [1.1, 1.1, .24], [.9, 1.55, .18]]) { const g = new T.TorusGeometry(r, .06, 6, 14); K.mesh(g, K.mat(KULD), x, y, 13.18); }
          for (const x of [-1.3, 2.5]) { koonus(x, 2.6, 13.2, .5, .28, .65, 0x8a6a34, 10); B(x - .04, 3.25, 13.16, x + .04, 4.4, 13.24, 0x3a2a1c); }
          K.valgus(.6, 3.4, 15, 0xffe0b0, 7, 8);
          K.tegu({ id: 'kell', x: -.9, z: 13.9, r: 1.2, label: 'Löö kirikukella', fn() { const g = G(), s = o(); s.kl = (s.kl || 0) + 1; g.fx('bell'); g.say(g.P, K.pick(['BIM', 'BAMM', 'kooli poisid jooksid välja']), 2.2); if (s.kl == 1) g.add(30, 'helistasid Palamusel'); } });
          K.tegu({ id: 'vinn', x: .6, z: 14, r: 1.2, label: 'Keera kella üles', fn() { const g = G(), s = o(); s.ke = (s.ke || 0) + 1; g.fx('pick'); g.say(g.P, K.pick(['pommid tõusevad, käed valutavad', 'nüüd käib jälle nädala', 'keerasin ette, ups']), 2.4); if (s.ke == 1) g.add(30, 'keerasid tornikella'); } });
        }
      }
    }
  });
}
