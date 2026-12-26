// Puurmani mõis: the white neo-Renaissance manor, now a school: two tall floors of arched windows, the gabled middle with its porch, the five-storey eight-sided tower on the front corner, inside the stair hall, the great hall and a classroom upstairs. Frame: the middle of the house, +z the front (north), +x east.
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
  const SEIN = 0xf1ece0, ILU = 0xd2c6ac, KATUS = 0x54585c, SOKKEL = 0x9a9486, PUU = 0x5a3822, KULD = 0xc9a23a;
  Koht({
    id: 'puurmani_mois', nimi: 'Puurmani mõis', x: 91182.1, z: 92980.6, a: 2.841, r: 45, kaugus: 700, etak: [502617], jata: false, takso: [91186, 92953, 1.27], tapp: [],
    kauge(K) { const { B, viil, koonus } = abi(K); B(-15.8, 0, -8.5, 23.6, 11, 12, SEIN); viil(-15.8, -8.5, 23.6, 12, 11, 4, KATUS, SEIN, 'x'); koonus(-18.8, 0, 10.4, 4.3, 4.3, 19, SEIN); koonus(-18.8, 19, 10.4, 4.6, 0, 7, KATUS); },
    valis(K) {
      const { B, maa, aken, viil, koonus, kuju, nurk } = abi(K);
      const kere = (x0, z0, x1, z1, h) => { B(x0, -2.5, z0, x1, h, z1, SEIN, true); B(x0 - .1, -2.5, z0 - .1, x1 + .1, 1, z1 + .1, SOKKEL); for (const [y, o] of [[5.3, .12], [h - .5, .25], [h - .15, .4]]) B(x0 - o, y, z0 - o, x1 + o, y + .22, z1 + o, ILU); for (const x of [x0, x1]) for (const z of [z0, z1]) for (let i = 0, y = 1; y < h - .8; y += .55, i++) B(x - (i % 2 ? .55 : .38), y, z - (i % 2 ? .38 : .55), x + (i % 2 ? .55 : .38), y + .4, z + (i % 2 ? .38 : .55), ILU); };
      const rida = (xs, z, a, korrus = [1.6, 6.3]) => { for (const x of xs) for (const [i, y] of korrus.entries()) { aken(x, y, z, a, 1.3, i ? 2.7 : 2.9, ILU, 0x34465a); const s = Math.cos(a); B(x - .95, y + 3.25, z + s * .02 - .12, x + .95, y + 3.45, z + s * .02 + .12, ILU); } };
      const kylg = (zs, x, a, korrus = [1.6, 6.3]) => { for (const z of zs) for (const [i, y] of korrus.entries()) { aken(x, y, z, a, 1.3, i ? 2.7 : 2.9, ILU, 0x34465a); B(x - .12, y + 3.25, z - .95, x + .12, y + 3.45, z + .95, ILU); } };
      kere(-15.8, -8.5, 23.6, 11.6, 11); viil(-15.8, -8.5, 23.6, 11.6, 11, 4, KATUS, SEIN, 'x');
      kere(-1.5, -16.6, 6.7, -8.5, 10); viil(-1.5, -16.6, 6.7, -8.5, 10, 3, KATUS, SEIN);
      kere(-17.7, -13.9, -9.8, -8.5, 7); viil(-17.7, -13.9, -9.8, -8.5, 7, 2.4, KATUS, SEIN, 'x');
      kere(-3.1, 9, 6.8, 14, 12.5); viil(-3.1, 8, 6.8, 14, 12.5, 3.6, KATUS, SEIN);
      for (let i = 0; i < 5; i++) { const w = 5 - i * 1.05; B(1.85 - w, 12.5 + i * .72, 13.8, 1.85 + w, 13.22 + i * .72, 14.15, SEIN); B(1.85 - w - .15, 13.1 + i * .72, 13.75, 1.85 + w + .15, 13.28 + i * .72, 14.22, ILU); }
      for (const x of [-3, -.7, 4.4, 6.7]) koonus(x, 12.6 + (x > -3 && x < 6 ? 1.5 : 0), 14, .22, 0, 1.6, ILU, 4);
      aken(1.85, 12.9, 14.16, 0, .9, 1.4, ILU);
      rida([-13.6, -10.6, -7.6, -5], 11.6, 0); rida([9, 12, 15, 18], 11.6, 0); rida([-.4, 1.85, 4.1], 14, 0, [6.3]); rida([-13, -9.8, -6.6, -3.6, 9, 12.2, 15.4, 18.6, 21.6], -8.5, PI); rida([.3, 2.7, 5], -16.6, PI); kylg([-5, -1.5, 2], -15.8, -H2); kylg([-5.5, -2, 1.5, 5], 23.6, H2);
      for (const x of [-10, -4.5, 9.5, 15.5]) { B(x - .8, 11.4, 10.4, x + .8, 13, 11.5, SEIN); viil(x - .9, 9.5, x + .9, 11.6, 13, .9, KATUS, ILU); aken(x, 11.7, 11.5, 0, .7, 1.1, ILU); }
      for (const x of [-12, -2, 8, 17]) { B(x - .4, 13, 0, x + .4, 16.6, .9, 0xc8b8a0); B(x - .55, 16.6, -.15, x + .55, 16.9, 1.05, ILU); }
      const tx = -18.8, tz = 10.4, r = 4.3; koonus(tx, -2.5, tz, r + .15, r + .15, 3.5, SOKKEL); koonus(tx, 1, tz, r, r, 18, SEIN);
      for (const y of [5.3, 10.5, 14.8, 18.7]) koonus(tx, y, tz, r + .3, r + .3, .3, ILU);
      const ri = r * Math.cos(PI / 8); for (let i = 0; i < 8; i++) { const a = i * PI / 4, s = Math.sin(a), c = Math.cos(a); for (const [y, h] of [[1.6, 2.9], [6.4, 2.9], [11.4, 2.5], [15.7, 2.3]]) if (!(a == H2 && y < 12)) aken(tx + s * ri, y, tz + c * ri, a, 1.1, h, ILU, 0x34465a); koonus(tx + Math.sin(a + PI / 8) * r, 19, tz + Math.cos(a + PI / 8) * r, .2, 0, 1.5, ILU, 4); }
      koonus(tx, 19, tz, r + .2, 1.6, 3.4, KATUS); koonus(tx, 22.4, tz, 1.3, 1.3, 1, ILU); koonus(tx, 23.4, tz, 1.6, 0, 2.6, KATUS); koonus(tx, 25.9, tz, .08, .08, 1.4, KULD); K.ring(tx, tz, r);
      koonus(23, -2.5, 11, 2.7, 2.7, 13.5, SEIN); for (const y of [5.3, 10.6]) koonus(23, y, 11, 2.9, 2.9, .3, ILU); koonus(23, 11, 11, 3, 0, 4, KATUS); for (const a of [0, PI / 4, H2]) for (const y of [1.7, 6.4]) aken(23 + Math.sin(a) * 2.5, y, 11 + Math.cos(a) * 2.5, a, .8, 2.6, ILU); K.ring(23, 11, 2.7);
      for (const x of [-1.6, 5.3]) { B(x - .3, -.5, 15.8, x + .3, 4, 16.4, ILU, true); koonus(x, 4, 16.1, .4, .4, .25, SOKKEL); }
      B(-2.2, 4.1, 14, 5.9, 4.7, 16.6, ILU); for (let x = -2; x < 5.9; x += .45) B(x, 4.7, 16.45, x + .15, 5.4, 16.55, SEIN); B(-2.2, 5.4, 16.4, 5.9, 5.55, 16.62, ILU);
      kuju(1.85, 0, 14.06, 0, 3, 3.9, ILU); kuju(1.85, 0, 14.1, 0, 2.2, 3.4, PUU); B(1.82, 0, 14.1, 1.88, 2.3, 14.14, 0x2a1a10); B(1.45, 1.2, 14.1, 1.6, 1.35, 14.18, KULD);
      for (let i = 0; i < 3; i++) B(-1.3 - i * .3, -.6, 16.4 + i * .35, 5 + i * .3, .04 - i * .15, 16.75 + i * .35, SOKKEL); B(-1.3, -2, 14, 5, .05, 16.4, SOKKEL); K.pind(-1.3, 14, 5, 19, (x, z) => Math.max(maa(x, z), Math.min(.05, .05 - (z - 16.4) * .45)));
      { const q = K.silt('PUURMANI KOOL', 3.2, .55, { bg: '#f1ece0', fg: '#5a3822' }); q.position.set(1.85, 4.4, 16.63); }
      K.uks(1.85, 14.15, 0, { to: 'hall', label: 'Astu lossi', w: 2.2 });
      const y = maa(8, 17.5); const vaht = K.inimene({ x: 8, z: 17.5, y, a: -.3, pose: 'seisab', nimi: 'majahoidja Vello', look: { age: 56, hair: 0x8a8278, top: 0x34503a, skin: 0xd9a27c }, jutt: ['jalad puhtaks, parkett on vanem kui sina', 'torn on viis korrust, võti on minul', 'jõgi on maja taga, ära sinna mine riietega', 'siin käiakse koolis nagu krahv'] });
      K.tegu({ id: 'torn', x: -18.8, z: 17, y: maa(-18.8, 17), r: 1.8, label: 'Loenda torni korruseid', fn() { const g = K.G, s = K.o; g.say(g.P, K.pick(['üks kaks kolm neli viis', 'kuus. ei, hakkan uuesti', 'kael jäi kangeks']), 2.4); if (!s.lo) { s.lo = 1; g.add(20, 'lugesid torni üle'); } } });
    },
    sees: {
      hall: {
        h: 8, tee(K) {
          const { B, ruum, aken, kuju } = abi(K), G = () => K.G, o = () => K.o;
          ruum(-2.8, 1, 6.4, 13.8, 8, 0xe8dcc4, 0xb8a890, 0xf4f0e6);
          for (let x = -2.8; x < 6; x += 1.2) for (let z = 1; z < 13.5; z += 1.2) if ((Math.round((x + 2.8) / 1.2) + Math.round((z - 1) / 1.2)) % 2) B(x, 0, z, x + 1.2, .008, z + 1.2, 0x4a443c);
          K.uks(1, 13.7, PI, { to: null, label: 'Mine õue' }); kuju(1, 0, 13.78, PI, 2.2, 3.3, PUU);
          K.uks(-2.7, 8.5, H2, { to: 'saal', label: 'Mine suurde saali' }); kuju(-2.78, 0, 8.5, H2, 1.8, 3, PUU);
          K.uks(6.3, 2.6, -H2, { to: 'klass', label: 'Mine klassi', y: 4 }); kuju(6.38, 4, 2.6, -H2, 1.4, 2.7, PUU);
          for (let i = 0; i < 20; i++) { const z = 11.5 - i * .35, y = (i + 1) * .2; B(3.5, y - .2, z - .35, 6.4, y, z, 0xd8ccb4); if (i > 2) { B(3.52, 0, z - .35, 6.4, y - .2, z, 0xe8dcc4); K.takista(3.52, 0, z - .35, 6.4, y - .6, z); } B(4.2, y, z - .34, 5.7, y + .006, z - .01, 0x8a2a28); B(3.4, 0, z - .35, 3.52, y, z, 0xe8dcc4, i > 2); B(3.42, y, z - .22, 3.5, y + .9, z - .14, PUU); K.kastR(3.46, z - .175, 0, .07, .18, y + .9, y + 1, K.mat(PUU), false); }
          K.pind(3.4, 4.5, 6.4, 11.5, (x, z) => 4 * Math.max(0, Math.min(1, (11.5 - z) / 7)));
          B(-2.8, 3.78, 1, 6.4, 4, 4.5, 0xd8ccb4); K.pind(-2.8, 1, 6.4, 4.5, 4);
          for (let x = -2.7; x < 3.4; x += .4) B(x, 4, 4.4, x + .09, 4.9, 4.48, PUU); B(-2.8, 4.9, 4.38, 3.5, 5, 4.5, PUU); K.takista(-2.8, 4, 4.4, 3.45, 5.2, 4.5);
          for (const x of [-1, 2]) B(x - .2, 0, 4.1, x + .2, 3.8, 4.5, 0xf4f0e6, true);
          aken(1.2, 4.8, 1, 0, 2, 2.8, 0xd2c6ac, 0xbcd4e4); aken(-2.8, 4.2, 8.5, H2, 1.6, 2.8, 0xd2c6ac, 0xbcd4e4);
          K.asi('kroonlyhter', .5, 8.5, 0, { y: 5.4 }); K.valgus(.5, 5.6, 8.5, 0xffe0a0, 9, 14);
          B(-2.8, 0, 11.4, -2.2, 1.1, 12.8, PUU, true); B(-2.7, 1.1, 11.9, -2.35, 1.3, 12.3, KULD);
          const v = K.inimene({ x: -1, z: 6, a: .4, pose: 'seisab', nimi: 'korrapidaja Sirje', look: { age: 50, woman: true, hair: 0x6a3a20, top: 0x3a3a5a, skin: 0xecc4a4 }, jutt: ['vahetusjalanõud v', 'käsipuust mööda alla ei lasta', 'saal on vasakul, klass üleval', 'krahvil oli parem kõnnak'] });
          K.tegu({ id: 'kell', x: -1.6, z: 12.1, r: 1.3, label: 'Löö koolikella', fn() { const g = G(), s = o(); g.fx('bell'); g.say(v, K.pick(['TUNDI', 'vahetund sai läbi, väidetavalt', 'kes see oli']), 2.4); if (!s.ke) { s.ke = 1; g.add(20, 'lõid lossis kella'); } } });
          K.tegu({ id: 'trepp', x: 1, z: 2.8, y: 4, r: 1.4, label: 'Lehvita rõdult', fn() { const g = G(), s = o(); g.say(g.P, K.pick(['tere, alamad', 'härrased, õhtusöök', 'ma pärandan selle maja endale']), 2.6); g.hiljem?.(1.6, () => g.say(v, 'tule alla, krahv', 2.2)); if (!s.le) { s.le = 1; g.add(30, 'olid minuti mõisnik'); } } });
        }
      },
      saal: {
        h: 6.4, tee(K) {
          const { B, ruum, aken, kuju } = abi(K), G = () => K.G, o = () => K.o;
          ruum(-15, -7.8, -3.4, 10.8, 6.4, 0xf0e6d0, 0x9a6a3a, 0xf6f2e8);
          for (let x = -14.4; x < -3.5; x += .9) B(x, 0, -7.8, x + .04, .006, 10.8, 0x7a5028);
          K.uks(-3.5, 8.5, -H2, { to: 'hall', label: 'Mine treppi' }); kuju(-3.42, 0, 8.5, -H2, 1.8, 3, PUU);
          for (const x of [-12.6, -9.2, -5.8]) aken(x, 1, 10.8, PI, 1.5, 3.9, 0xd2c6ac, 0xbcd4e4);
          for (const z of [-4.5, -.5, 3.5, 7.5]) aken(-15, 1, z, H2, 1.5, 3.9, 0xd2c6ac, 0xbcd4e4);
          for (const z of [-7.8, -3.5, 1, 5.5]) { B(-3.62, 0, z + .2, -3.4, 5.9, z + .6, 0xf6f2e8); B(-3.66, 5.6, z + .15, -3.4, 5.9, z + .65, KULD); }
          for (const [x0, z0, x1, z1] of [[-15, -7.8, -3.4, -7.65], [-15, 10.65, -3.4, 10.8], [-15, -7.8, -14.85, 10.8], [-3.55, -7.8, -3.4, 10.8]]) B(x0, 5.9, z0, x1, 6.1, z1, KULD);
          B(-11, 0, -7.8, -7.4, 1.6, -7.1, 0xf6f2e8, true); B(-10.2, 0, -7.1, -8.2, 1.1, -7.04, 0x1a1210); B(-11.2, 1.6, -7.8, -7.2, 1.75, -6.95, 0x8a2a28); B(-10, 2.2, -7.78, -8.4, 4.4, -7.7, KULD); B(-9.8, 2.4, -7.7, -8.6, 4.2, -7.68, 0x4a3a2a);
          for (const z of [-2.5, 5]) { K.asi('kroonlyhter', -9.2, z, 0, { y: 4.4 }); K.valgus(-9.2, 4.6, z, 0xffe0a0, 9, 13); }
          K.mesh(new T.BoxGeometry(1.6, .35, 2.2), K.mat(0x141416), -13, .9, -4); B(-13.75, 1.07, -5.05, -12.25, 1.1, -2.95, 0x222226); for (const [x, z] of [[-13.6, -4.9], [-12.4, -4.9], [-13, -3.1]]) B(x - .07, 0, z - .07, x + .07, .75, z + .07, 0x141416); B(-12.2, .82, -4.8, -11.95, .9, -3.3, 0xf4f0e6); K.takista(-13.8, 0, -5.1, -11.9, 1.2, -2.9);
          K.asi('taburet', -11.4, -4, -H2);
          for (const z of [1, 2.6, 4.2]) { K.asi('tool', -14.2, z, H2, { vana: 1 }); K.iste(-14.2, z, H2, { h: .46 }); }
          const tants = K.inimene({ x: -8, z: 3, a: -.6, pose: 'seisab', nimi: 'tantsuõpetaja Rein', look: { age: 44, hair: 0x2a1c12, top: 0x2a2a30, skin: 0xe4b08c }, jutt: ['üks kaks kolm, üks kaks kolm', 'pulmavalss tuleb selgeks', 'peigmees, sa astud daami varbale', 'põlved lahti'] });
          K.tegu({ id: 'klaver', x: -11.2, z: -4, r: 1.3, label: 'Mängi klaverit', fn() { const g = G(), s = o(); g.fx('choir'); g.say(g.P, K.pick(['kirbuvalss, täiskontsert', 'must klahv jäi kinni', 'aplaus kujutluses']), 2.4); if (!s.kl) { s.kl = 1; g.add(30, 'andsid mõisas kontserdi'); } } });
          K.tegu({ id: 'valss', x: -9, z: 4, r: 1.6, label: 'Harjuta pulmavalssi', fn() { const g = G(), s = o(); s.va = (s.va || 0) + 1; g.say(tants, K.pick(['paremini. natuke', 'see oli polka', 'VARBAD', 'juba peaaegu nagu inimene']), 2.4); g.cheer?.(g.P); if (s.va == 3) g.add(60, 'õppisid valsi ära'); } });
          K.tegu({ id: 'kamin', x: -9.2, z: -5.9, r: 1.3, label: 'Toetu kaminasimsile', fn() { G().say(G().P, K.pick(['nagu päris härra', 'kamin on külm, poos soe']), 2.4); } });
        }
      },
      klass: {
        h: 3.6, tee(K) {
          const { B, ruum, aken, kuju } = abi(K), G = () => K.G, o = () => K.o;
          ruum(7, -7.8, 20, 10.8, 3.6, 0xdde4d4, 0x8a6036, 0xf2eee2, 4);
          K.uks(7.1, 2.6, H2, { to: 'hall', label: 'Mine treppi', y: 4 }); kuju(7.02, 4, 2.6, H2, 1.4, 2.7, PUU);
          for (const x of [9.5, 13.5, 17.5]) { aken(x, 4.8, 10.8, PI, 1.4, 2.5, 0xd2c6ac, 0xbcd4e4); aken(x, 4.8, -7.8, 0, 1.4, 2.5, 0xd2c6ac, 0xbcd4e4); }
          K.asi('tahvel', 19.85, 1.5, -H2, { w: 3.6, y: 4 });
          for (const x of [10, 12.6, 15.2]) for (const z of [-3.4, -.4, 4, 7]) K.asi('koolipink', x, z, H2, { y: 4 });
          for (const [x, z] of [[10, -.4], [12.6, 4], [15.2, -.4]]) K.iste(x - .45, z, H2, { h: .46, y: 4 });
          K.asi('kirjutuslaud', 17.8, 5, -H2, { y: 4 }); for (const q of K.raam.asjad) if (q.n == 'koolipink' || q.n == 'kirjutuslaud') q.h = 1.3;
          for (const z of [1.5, 6]) K.valgus(13.5, 7, z, 0xfff0d8, 7, 12);
          const op = K.inimene({ x: 18.4, z: -1, y: 4, a: -1.8, pose: 'seisab', nimi: 'õpetaja Kadri', look: { age: 36, woman: true, hair: 0xb8883a, top: 0x8a2a30, skin: 0xf0c8a8 }, jutt: ['istuge. tagumine pink ka', 'kodutöö oli eilseks', 'telefon sahtlisse', 'selles majas ei karjuta, siin kajab'] });
          K.tegu({ id: 'vasta', x: 17.6, z: 1.5, y: 4, r: 1.5, label: 'Vasta tahvli ees', fn() { const g = G(), s = o(); s.vs = (s.vs || 0) + 1; g.say(g.P, K.pick(['seitse korda kaheksa on reede', 'Puurman oli... mees', 'ma õppisin, aga teist asja']), 2.4); g.hiljem?.(2.2, () => g.say(op, K.pick(['kaks. ilus kaks', 'istu, kolm miinus armust']), 2.4)); if (s.vs == 1) g.add(30, 'käisid tahvli ees'); } });
          K.tegu({ id: 'paber', x: 8.6, z: 7, y: 4, r: 1.3, label: 'Lenda paberlennuk', fn() { const g = G(); g.fx('pick'); g.say(op, K.pick(['KES SEE OLI', 'hea lennuk, halb ajastus']), 2.4); } });
        }
      }
    }
  });
}
