// Laiuse Jüri kirik: the plastered stone church on its rise with limestone quoins, the massive west tower with an octagonal spire and four little corner turrets, inside pews, organ, bronze chandeliers and the bell. Frame: the middle of the church, +z the west door, +x south.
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
  const SEIN = 0xefeade, PAE = 0xbdb6a4, KATUS = 0x8c4a38, KIIV = 0x56685e, TUME = 0x2c2620, PUU = 0x6a4426, KULD = 0xc9a03a;
  Koht({
    id: 'laiuse_kirik', nimi: 'Laiuse kirik', x: 102766.1, z: 69706.4, a: -1.354, r: 45, kaugus: 700, etak: [400142], jata: false, takso: [102715, 69712, 1.6], tapp: [],
    kauge(K) { const { B, koonus, viil } = abi(K); B(-9.5, 0, -6, 8.6, 7, 17, SEIN); viil(-9.5, -6, 8.6, 17, 7, 6, KATUS, SEIN); B(-3.8, 0, 16, 3.7, 19, 23.5, SEIN); koonus(0, 19, 19.7, 4.2, 0, 17, KIIV); },
    valis(K) {
      const { B, maa, aken, viil, koonus, nurk } = abi(K);
      const kere = (x0, z0, x1, z1, h) => { B(x0, -3, z0, x1, h, z1, SEIN, true); B(x0 - .08, -3, z0 - .08, x1 + .08, .8, z1 + .08, 0x8d877b); B(x0 - .15, h - .3, z0 - .15, x1 + .15, h, z1 + .15, PAE); for (const [x, z] of [[x0, z0], [x1, z0], [x0, z1], [x1, z1]]) for (let i = 0, y = .8; y < h - .5; y += .55, i++) B(x - (i % 2 ? .5 : .3), y, z - (i % 2 ? .3 : .5), x + (i % 2 ? .5 : .3), y + .45, z + (i % 2 ? .3 : .5), PAE); };
      kere(-9.5, -6.1, 8.6, 17.2, 7); viil(-9.5, -6.1, 8.6, 17.2, 7, 6.2, KATUS, SEIN);
      kere(-6.1, -22, 5.4, -6.1, 6.2); viil(-6.1, -22, 5.4, -6.1, 6.2, 4.6, KATUS, SEIN);
      kere(5.4, -17.8, 11.7, -11.2, 3.8); viil(5.4, -17.8, 11.7, -11.2, 3.8, 1.8, KATUS, SEIN, 'x');
      kere(-11.7, 3.2, -9.5, 8.3, 3.6); viil(-11.7, 3.2, -9.4, 8.3, 3.6, 1.6, KATUS, SEIN, 'x');
      for (const z of [-2.5, 1.2, 11, 14.3]) { aken(-9.5, 1.8, z, -H2, 1.3, 3.8, PAE, 0x34465a, true); aken(8.6, 1.8, z, H2, 1.3, 3.8, PAE, 0x34465a, true); }
      aken(8.6, 1.8, 6, H2, 1.3, 3.8, PAE, 0x34465a, true);
      for (const z of [-20, -9]) { aken(-6.1, 1.6, z, -H2, 1.2, 3.4, PAE, 0x34465a, true); } aken(5.4, 1.6, -20, H2, 1.2, 3.4, PAE, 0x34465a, true); aken(5.4, 1.6, -9, H2, 1.2, 3.4, PAE, 0x34465a, true); aken(-.35, 2, -22, PI, 1.8, 3.6, PAE, 0x4a5a80, true);
      B(-3.8, -3, 16, 3.7, 19, 23.5, SEIN, true); for (const y of [8, 13.6, 18.7]) B(-4, y, 15.8, 3.9, y + .3, 23.7, PAE);
      for (const [x, z] of [[-3.8, 16], [3.7, 16], [-3.8, 23.5], [3.7, 23.5]]) { for (let i = 0, y = .2; y < 18; y += .6, i++) B(x - (i % 2 ? .5 : .28), y, z - (i % 2 ? .28 : .5), x + (i % 2 ? .5 : .28), y + .5, z + (i % 2 ? .28 : .5), PAE); koonus(x, 19, z, .75, .75, 2.2, SEIN); koonus(x, 21.2, z, .95, 0, 3.4, KIIV); koonus(x, 24.5, z, .12, .12, .5, KULD); }
      koonus(0, 19, 19.75, 3.5, 3.5, 2.6, SEIN); koonus(0, 21.6, 19.75, 3.9, 2.3, 2, KIIV); koonus(0, 23.6, 19.75, 2.3, 0, 13, KIIV); koonus(0, 36.4, 19.75, .3, .3, .5, KULD, 8); B(-.06, 36.8, 19.7, .06, 38.4, 19.8, KULD); B(-.45, 37.6, 19.7, .45, 37.72, 19.8, KULD);
      for (const [a, x, z] of [[0, -.05, 23.5], [H2, 3.7, 19.75], [-H2, -3.8, 19.75], [PI, -.05, 16]]) { aken(x, 14.6, z, a, 1.4, 3, PAE, TUME); if (a != PI) aken(x, 9.4, z, a, .9, 2.4, PAE, 0x34465a, true); }
      const { kuju } = abi(K); kuju(0, 0, 23.56, 0, 3, 4.4, PAE, true); kuju(0, 0, 23.6, 0, 2.2, 3.7, 0x5a3a22, true); B(-.03, 0, 23.6, .03, 3, 23.64, TUME); B(-.35, 1.2, 23.6, -.2, 1.35, 23.68, TUME);
      B(-2.2, -2, 23.5, 2.2, .06, 25, 0x8d877b); K.pind(-2.2, 23.5, 2.2, 26, (x, z) => Math.max(maa(x, z), .06 - Math.max(0, z - 25) * .3));
      K.uks(0, 23.62, 0, { to: 'saal', label: 'Astu kirikusse', w: 2.2 });
      const y = maa(-7, 27); B(-7.5, y, 26.8, -6.5, y + .25, 27.2, PAE, true); B(-7.12, y, 26.92, -6.88, y + 1.6, 27.08, PAE); B(-7.55, y + 1.1, 26.92, -6.45, y + 1.35, 27.08, PAE); koonus(-7, y + .9, 27, .5, .5, .1, PAE, 12);
      const p = maa(9, 27); koonus(9, p - .5, 27, .7, .45, 5, 0x5a4a38); for (let i = 0; i < 16; i++) { const a = i * 2.4, v = .35 + (i % 4) * .2, L = 2.2 + (i % 3) * .7, g = new T.CylinderGeometry(.03, .14, L, 5); g.translate(0, L / 2, 0); g.rotateZ(v); g.rotateY(a); K.mesh(g, K.mat(0x5a4a38), 9, p + 2.6 + (i % 5) * .5, 27); } K.ring(9, 27, .7);
      K.tegu({ id: 'parn', x: 9, z: 28.4, y: p, r: 1.6, label: 'Katsu vana pärna', fn() { const g = K.G; g.say(g.P, K.pick(['puu on vanem kui su võlad', 'jäme nagu Kerbi reis', 'tema nägi kuningaid. mina näen Kakki']), 2.6); } });
      const v = maa(4.5, 28); const vaht = K.inimene({ x: 4.5, z: 27.5, y: v, a: -.6, pose: 'seisab', nimi: 'kirikuvaht Endel', look: { age: 68, hair: 0xb8b4ac, top: 0x2e3a46, skin: 0xe0b090 }, jutt: ['kolm Jürit olevat müüri sees', 'kirikut tassiti mitu korda, lõpuks jäi siia', 'torn on tagasi, välk enam ei taha', 'uks on lahti, mütsid maha'] });
      K.tegu({ id: 'jyri', x: 4.5, z: 29, y: v, r: 1.4, label: 'Küsi kolme Jüri kohta', fn() { K.G.say(vaht, K.pick(['üks ütles et läheb korraks', 'kõigil oli sama nimi, mugav hüüda', 'ära küsi, sa oled Jüri moodi']), 2.8); } });
    },
    sees: {
      saal: {
        h: 7.5, tee(K) {
          const { B, ruum, aken, kuju } = abi(K), G = () => K.G, o = () => K.o;
          ruum(-8.8, -5.4, 7.9, 15.8, 7.5, 0xf0ecdf, 0x9a8c78, 0xe9e2d0);
          K.uks(0, 15.7, PI, { to: null, label: 'Mine õue' }); K.uks(5.6, 15.7, PI, { to: 'torn', label: 'Mine torni' });
          kuju(0, 0, 15.78, PI, 2.4, 3.6, 0x5a3a22, true); kuju(5.6, 0, 15.78, PI, 1.3, 2.6, 0x5a3a22, true);
          for (const z of [-2, 2.5, 7, 11.5]) { aken(-8.8, 2, z, H2, 1.3, 3.8, 0xbdb6a4, 0xbcd4e4, true); aken(7.9, 2, z, -H2, 1.3, 3.8, 0xbdb6a4, 0xbcd4e4, true); }
          B(-5.5, 0, -5.4, 4.6, .24, -1.8, 0x8d877b); K.pind(-5.5, -5.4, 4.6, -1.8, .24); B(-.9, 0, .2, .2, .012, 13.5, 0x7a2a26);
          K.asi('altar', -.35, -4.7, 0, { y: .24 }); aken(-.35, 2.4, -5.4, 0, 2.4, 3.8, 0xc9a03a, 0x3a5a9a, true); for (let i = 0; i < 12; i++) kuju(-.35 + (i % 4 - 1.5) * .48, 2.7 + (i / 4 | 0) * .75, -5.3, 0, .34, .62, [0x8a2a28, 0x2c5a3a, 0x8a6a28][i % 3]);
          for (let z = 2; z < 10.5; z += 1.6) for (const x of [-4.4, 3.7]) K.asi('kirikupink', x, z, PI, { w: 4.6 });
          for (const z of [3.6, 8.4]) { K.asi('kroonlyhter', -.35, z, 0, { y: 4.6 }); K.valgus(-.35, 4.6, z, 0xffd890, 8, 12); }
          B(-8.8, 3.9, 12.6, 7.9, 4.1, 15.8, PUU); for (const x of [-5.6, 3.6]) B(x - .15, 0, 12.6, x + .15, 3.9, 12.9, 0xe9e2d0, true); for (let x = -8.6; x < 7.9; x += .35) B(x, 4.1, 12.62, x + .1, 4.95, 12.7, 0xe9e2d0); B(-8.8, 4.95, 12.6, 7.9, 5.05, 12.75, PUU);
          for (let i = 0; i < 17; i++) { const x = -2.75 + i * .3; B(x, 4.1, 14.9, x + .2, 5.6 + 1.3 * Math.abs(Math.sin(i * .8)), 15.1, 0xc4c8cc); } B(-3, 4.1, 15.1, 2.8, 6, 15.7, PUU);
          B(-6.6, 0, -.9, -5.4, 1.5, .3, PUU, true); B(-6.7, 1.5, -1, -5.3, 2.3, .4, 0xe9e2d0); B(-6.7, 2.3, -1, -5.3, 2.4, .4, KULD); B(-6.8, 3.6, -1.1, -5.2, 3.75, .5, PUU); B(-6.05, 3.75, -.35, -5.95, 4.3, -.25, KULD);
          B(-7.6, 0, 1, -7, 1, 1.6, 0x4a4a4e, true); B(-7.45, 1, 1.15, -7.15, 1.02, 1.45, 0x101010);
          const op = K.inimene({ x: 3.4, z: -1, a: -.5, pose: 'seisab', nimi: 'õpetaja Toomas', look: { age: 52, hair: 0x5a4a38, beard: true, top: 0x18181c, skin: 0xe4b896 }, jutt: ['tere tulemast, istu kuhu tahad', 'need küünlajalad on rootsi ajast', 'poisid, teil on täna pidupäeva nägu', 'kantslisse lähen ainult mina'] });
          K.tegu({ id: 'orel', x: 3.6, z: 14, r: 1.6, label: 'Mängi orelit', fn() { const g = G(); g.fx('choir'); g.say(g.P, K.pick(['üks sõrm, suur koraal', 'Boge laulab all kaasa, valesti', 'viled on puhtad, mina mitte']), 2.6); const s = o(); if (!s.or) { s.or = 1; g.add(30, 'mängisid Laiusel orelit'); } } });
          K.tegu({ id: 'kopikas', x: -6.9, z: 1.3, r: 1.3, label: 'Pane euro karpi', fn() { const g = G(); if (!g.maksa(1)) return g.say(op, 'palve on tasuta', 2.2); g.fx('pick'); g.say(op, K.pick(['aitäh, katus tänab', 'kõlas nagu päris raha']), 2.4); const s = o(); if (!s.an) { s.an = 1; g.add(40, 'annetasid kirikule'); } } });
          K.tegu({ id: 'kyynal', x: -3.2, z: -1, r: 1.3, label: 'Süüta küünal', fn() { const g = G(), s = o(); if (!s.ky) { s.ky = 1; g.add(20, 'süütasid küünla'); } g.fx('pick'); g.say(g.P, K.pick(['Torja tervise eest', 'et Kak koju jõuaks', 'vaikne soov']), 2.4); } });
          B(-3.3, .24, -2.2, -3, 1.1, -1.9, KULD); B(-3.19, 1.1, -2.09, -3.11, 1.4, -2.01, 0xfff0b0);
          K.tegu({ id: 'kantsel', x: -5.4, z: .9, r: 1.3, label: 'Vaata kantslit', fn() { G().say(op, K.pick(['sealt näeb, kes magab', 'trepp on järsk, jutlus pikk']), 2.4); } });
        }
      },
      torn: {
        h: 5, tee(K) {
          const { B, ruum, aken, koonus } = abi(K), G = () => K.G, o = () => K.o;
          ruum(-3.2, 16.6, 3.1, 22.9, 5, 0xcfc8b6, 0x6a5038, 0x5a4230);
          K.uks(-.05, 22.8, PI, { to: 'saal', label: 'Mine kirikusse' }); B(-.7, 0, 22.86, .6, 2.3, 22.9, 0x5a3a22);
          for (const [x, z, a] of [[-3.2, 19.7, H2], [3.1, 19.7, -H2]]) aken(x, 1.6, z, a, 1, 2.4, 0xbdb6a4, 0xbcd4e4);
          for (const x of [-1.7, 1.6]) B(x - .1, 0, 18, x + .1, 3.6, 18.2, 0x3a2a1c, true); B(-1.9, 3.4, 17.95, 1.8, 3.65, 18.25, 0x3a2a1c);
          koonus(-.05, 2.2, 18.1, .85, .45, 1, 0x8a6a34, 12); koonus(-.05, 3.15, 18.1, .2, .2, .3, 0x6a5028); B(-.08, .9, 18.07, -.02, 2.4, 18.13, 0x2c2620);
          K.valgus(0, 3.5, 20, 0xffe0b0, 7, 9);
          K.tegu({ id: 'kell', x: -.05, z: 19.2, r: 1.3, label: 'Tõmba kellanööri', fn() { const g = G(), s = o(); s.kl = (s.kl || 0) + 1; g.fx('bell'); g.say(g.P, K.pick(['BOMM', 'terve alevik ärkas', 'kuulda Jõgevale']), 2.4); if (s.kl == 1) g.add(40, 'helistasid Laiuse kella'); if (s.kl == 4) g.toast('kirikuvaht vaatab väga pikalt'); } });
          K.tegu({ id: 'kiri', x: 1.9, z: 19, r: 1.2, label: 'Loe kella kirja', fn() { G().say(G().P, K.pick(['aasta 1643, kingitus', 'ümber valatud 1673, suuremaks', 'vana kiri, ei mingit reklaami']), 2.8); } });
          B(-3, 0, 21.4, -2, .45, 22.6, 0x6a4426, true); K.iste(-2.5, 22, H2, { h: .45 });
        }
      }
    }
  });
}
