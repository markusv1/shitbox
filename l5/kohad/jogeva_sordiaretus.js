// Jõgeva sordiaretuse maja: the old stone manor house of the plant breeders, two floors under a half-hipped roof, with the two-storey front part, the glazed veranda at the left end, potato beds and grain sheaves in the yard. Outside only. Frame: the middle of the house, +z its front (east).
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const SEIN = 0xe6d2a0, VALGE = 0xf2eee2, KATUS = 0x8a4436, KLAAS = 0x3c5466, PUIT = 0x6a4a2c, KIVI = 0x8d877b, MULD = 0x5a4230, ROHI = 0x4a7a36, VILI = 0xd8b04a, KARTUL = 0xc89a5a;
  const nurk = (K, m, pts, o) => { const p = [], [a, b, c] = pts, u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], d = (u[1] * v[2] - u[2] * v[1]) * o[0] + (u[2] * v[0] - u[0] * v[2]) * o[1] + (u[0] * v[1] - u[1] * v[0]) * o[2], q = d < 0 ? [...pts].reverse() : pts; for (let i = 2; i < q.length; i++) p.push(...q[0], ...q[i - 1], ...q[i]); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); K.mesh(g, K.mat(m)); };
  const katus = (K, x0, z0, x1, z1, e, r, turn) => { const P = (u, y, v) => turn ? [v, y, u] : [u, y, v], O = (u, y, v) => turn ? [v, y, u] : [u, y, v];
    const u0 = (turn ? z0 : x0) - .5, u1 = (turn ? z1 : x1) + .5, v0 = (turn ? x0 : z0) - .5, v1 = (turn ? x1 : z1) + .5, m = (v0 + v1) / 2, d = (v1 - v0) / 2, k = e + (r - e) * .6, w = d * .4, t = 1.7;
    for (const [v, s] of [[v0, -1], [v1, 1]]) nurk(K, KATUS, [P(u0, e, v), P(u1, e, v), P(u1, k, m + s * w), P(u1 - t, r, m), P(u0 + t, r, m), P(u0, k, m + s * w)], O(0, 1, s));
    for (const [u, s] of [[u0, -1], [u1, 1]]) { nurk(K, KATUS, [P(u, k, m - w), P(u, k, m + w), P(u - s * t, r, m)], O(s, 1, 0)); nurk(K, SEIN, [P(u - s * .5, e, v0 + .5), P(u - s * .5, e, v1 - .5), P(u - s * .5, k, m + w - .1), P(u - s * .5, k, m - w + .1)], O(s, 0, 0)); } };
  const RECT = [[-11.6, -5.5, 14.5, 10, 7.2, 12], [14.5, 1.5, 22.3, 9.9, 6, 9.6], [4.5, -9.7, 14.5, -5.5, 4.2, 6.4], [-11.6, -13.7, -2.8, -5.5, 4.2, 7]];
  Koht({
    id: 'jogeva_sordiaretus', nimi: 'Jõgeva sordiaretuse maja', x: 96853, z: 71645, a: 1.815, r: 45, kaugus: 400, etak: [525270], jata: false, takso: [96873, 71639, -2.83], tapp: [],
    valis(K) {
      const G = () => K.G, o = () => K.o, B = (a, b, c, d, e, f, m, s = false) => K.box(a, b, c, d, e, f, K.mat(m), s), maa = (x, z) => K.G?.W?.ground ? K.G.W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      const silt = (t, w, h, x, y, z, a, so) => { const q = K.silt(t, w, h, so); q.position.set(x, y, z); q.rotation.y = a; };
      const aken = (x, y, z, a, w = 1.1, h = 1.6) => { const s = Math.sin(a), c = Math.cos(a), k = (dx, dy, ww, hh, out, m) => K.kastR(x + dx * c + s * out, z - dx * s + c * out, a, ww / 2, .03, y + dy, y + dy + hh, K.mat(m), false); k(0, -.14, w + .3, h + .28, .02, VALGE); k(0, 0, w, h, .05, KLAAS); k(0, 0, .07, h, .08, VALGE); k(0, h * .65, w, .06, .08, VALGE); };
      for (const [x0, z0, x1, z1, e, r] of RECT) { B(x0, -2.5, z0, x1, e, z1, SEIN, true); B(x0 - .12, e - .25, z0 - .12, x1 + .12, e, z1 + .12, VALGE); }
      katus(K, -11.6, -5.5, 14.5, 10, 7.2, 12); katus(K, 14.5, 1.5, 22.3, 9.9, 6, 9.6); katus(K, 4.5, -9.7, 14.5, -5.5, 4.2, 6.4); katus(K, -11.6, -13.7, -2.8, -5.5, 4.2, 7, true);
      B(-2.3, -2.5, 10, 7.3, 7.2, 16.2, SEIN, true); B(-2.42, 6.95, 10, 7.42, 7.2, 16.32, VALGE); B(-2.36, 3.5, 10, 7.36, 3.7, 16.26, VALGE); katus(K, -2.3, 8, 7.3, 16.2, 7.2, 10.4, true);
      for (const y of [1, 4.4]) { for (const x of [-.6, 2.5, 5.6]) if (y > 1 || x != 2.5) aken(x, y, 16.2, 0); for (const z of [13]) { aken(-2.3, y, z, -H2); aken(7.3, y, z, H2); } for (const x of [-9.4, -5.6, 9.8, 12.6]) aken(x, y, x < 0 ? 11.2 : 10, 0); for (const x of [-9, -5, -1, 3, 7, 11]) aken(x, y, x > -2.8 && x < 4.5 ? -5.5 : x < -2.8 ? -13.7 : -9.7, PI); }
      for (const x of [16.6, 20]) { aken(x, .9, 9.9, 0); aken(x, 3.6, 9.9, 0, 1, 1.2); }
      for (const z of [-1, 4]) aken(14.5, z < 1.5 ? 4.4 : 7.4, z, H2, .9, 1.1);
      B(-11.6, -2.5, 10, -2.3, 7.2, 11.2, SEIN, true);
      { const y = maa(-14, 11.5); B(-16.4, -2.5, 3, -11.6, y + .6, 11.2, KIVI, true); B(-16.3, y + .6, 3.1, -11.6, y + 3.4, 11.1, VALGE, true); for (let x = -16; x < -12; x += 1.1) B(x, y + 1.2, 11.1, x + .85, y + 3, 11.14, KLAAS); for (let z = 3.5; z < 10.5; z += 1.25) B(-16.34, y + 1.2, z, -16.3, y + 3, z + 1, KLAAS); nurk(K, KATUS, [[-16.9, y + 3.4, 2.7], [-16.9, y + 3.4, 11.6], [-11.6, y + 4.8, 10], [-11.6, y + 4.8, 4]], [-1, 2, 0]); nurk(K, KATUS, [[-16.9, y + 3.4, 11.6], [-11.6, y + 3.4, 11.6], [-11.6, y + 4.8, 10]], [0, 1, 1]); }
      for (const [x, z] of [[-6, 2], [9, 2], [3, 6]]) B(x - .35, 9.5, z - .35, x + .35, 13, z + .35, KATUS);
      const dy = maa(2.5, 17); B(1.4, dy - .1, 16.2, 3.6, 3, 16.26, VALGE); B(1.65, dy, 16.26, 3.35, 2.75, 16.32, PUIT); B(2.48, dy, 16.32, 2.52, 2.75, 16.34, 0x3a2410); B(1, 3, 16.2, 4, 3.2, 17.4, KATUS);
      silt('SORDIARETUS', 2.8, .42, 2.5, 3.6, 16.34, 0, { bg: '#2e4a2a', fg: '#f2eee2' });
      const teadlane = K.inimene({ x: 5.4, z: 17.6, y: maa(5.4, 17.6), a: 0, pose: 'seisab', nimi: 'aretaja Ilme', look: { age: 58, woman: true, hair: 0x9a8a70, top: 0xf0f0ec, skin: 0xecc4a4 }, jutt: ['kartul on tõsine teadus', 'see sort talub külma. sina ei talu', 'ära tallu peenral', 'ma ristan otra juba kolmkümmend aastat'] });
      K.tegu({ id: 'uks', x: 2.5, z: 17.4, y: dy, r: 1.3, label: 'Koputa uksele', fn() { G().say(teadlane, K.pick(['seal kaalutakse seemneid. ei tohi aevastada', 'labor on kinni, teadus puhkab', 'jalad puhtaks ja tule teisipäeval']), 2.8); } });
      K.tegu({ id: 'kysi', x: 5.4, z: 18.8, y: maa(5.4, 18.8), r: 1.2, label: 'Küsi viinakartulit', fn() { G().say(teadlane, K.pick(['kõik kartulid on viinakartulid, kui väga tahta', 'seda sorti me ei areta. ametlikult', 'tärklist on. ülejäänu on sinu mure']), 3); } });
      for (let i = 0; i < 4; i++) { const z = 19 + i * 1.2; for (let x = -12; x < -4; x += 1) { const y = maa(x + .5, z); B(x, y - .3, z - .3, x + 1, y + .12, z + .3, MULD); K.mesh(new T.SphereGeometry(.2, 6, 4), K.mat(ROHI), x + .5, y + .3, z); } }
      silt('SORT NR 7', .9, .3, -3.6, maa(-3.6, 19) + .8, 19, 0, { bg: '#f2eee2', fg: '#3a2a18' }); B(-3.64, maa(-3.6, 19) - .2, 18.95, -3.56, maa(-3.6, 19) + .65, 18.99, PUIT);
      K.tegu({ id: 'vota', x: -3, z: 21, y: maa(-3, 21), r: 1.3, label: 'Kaeva kartul üles', fn() { const g = G(), s = o(); g.fx('hit'); s.ka = (s.ka || 0) + 1; if (s.ka > 4) return g.say(teadlane, 'AITAB, SEE ON TEADUSTÖÖ', 2.6); g.say(g.P, ['mugul nagu rusikas', 'see on südamekujuline', 'uss oli ees', 'veel üks. salaja'][s.ka - 1], 2.4); if (s.ka == 1) g.add(30, 'kaevasid aretatud kartuli üles'); } });
      for (const [x, z] of [[11, 17], [12.6, 18.4], [9.8, 19.2]]) { const y = maa(x, z); K.mesh(new T.ConeGeometry(.55, 1.3, 9), K.mat(VILI), x, y + .65, z); K.mesh(new T.ConeGeometry(.4, .5, 9), K.mat(VILI), x, y + 1.4, z).rotation.x = PI; K.ring(x, z, .45); }
      K.tegu({ id: 'vili', x: 11, z: 20.4, y: maa(11, 20.4), r: 1.4, label: 'Nuusuta vilja', fn() { G().say(G().P, K.pick(['lõhnab nagu tulevane õlu', 'AAPTSIH', 'selles vihus on rohkem teadust kui minus']), 2.6); } });
      { const x = 16, z = 14, y = maa(x, z); B(x - 1, y + .45, z - .5, x + 1, y + .7, z + .5, PUIT, true); for (let i = 0; i < 9; i++) K.mesh(new T.SphereGeometry(.13, 6, 5), K.mat(KARTUL), x - .7 + (i % 5) * .34, y + .8 + (i > 4 ? .12 : 0), z + (i % 2) * .2 - .1); for (const e of [-.9, .8]) B(x + e, y - .2, z - .4, x + e + .1, y + .45, z + .4, PUIT);
        K.tegu({ id: 'kaal', x, z: z + 1.3, y: maa(x, z + 1.3), r: 1.3, label: 'Kaalu kartulit', fn() { G().say(G().P, K.pick(['kaks kilo. üks kartul', 'väiksem kui eelmine', 'see võidab näituse']), 2.4); } }); }
      { const x = -1, z = 21, y = maa(x, z); B(x - .9, y + .42, z - .22, x + .9, y + .5, z + .22, PUIT); for (const e of [-.75, .68]) B(x + e, y - .2, z - .2, x + e + .08, y + .42, z + .2, KIVI); K.takista(x - .9, y, z - .22, x + .9, y + .48, z + .22); K.iste(x, z, 0, { h: .5, y }); }
    }
  });
}
