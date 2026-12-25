// Kuivastu sadam on Muhu: the queue of cars for the ferry, a burger kiosk and the white ferry at the quay, boarded over a gangway (the ride itself is l5/osad/laas_praam.js). Frame: x east, z south; y = 0 is the ground at the middle of the quay.
{
  const T = THREE, PI = Math.PI, X = -77250, Z = 95244, VA = 0xf2f1ec, SI = 0x1f5c96, MU = 0x26282c, KL = 0x35505f, PU = 0xc23a2a, TE = 0x5a5e62;
  Koht({
    id: 'kuivastu_sadam', nimi: 'Kuivastu sadam', x: X, z: Z, a: 0, r: 135, kaugus: 600, takso: [-77372, 95258, -PI / 2],
    valis(K) {
      const y0 = World.ground(X, Z), mere = -y0, maa = (x, z) => World.ground(X + x, Z + z) - y0, D = mere + 2, x0 = 52, x1 = 122, z0 = 14, z1 = 30, M = c => K.mat(c);
      const kuju = new T.Shape([[x0, z0], [x1 - 8, z0], [x1, (z0 + z1) / 2], [x1 - 8, z1], [x0, z1]].map(([x, z]) => new T.Vector2(x, -z)));
      for (const [y, h, c] of [[mere - 1.5, 1.9, PU], [mere + .4, 1.55, SI]]) { const m = K.mesh(new T.ExtrudeGeometry(kuju, { depth: h, bevelEnabled: false }), M(c), 0, y, 0); m.rotation.x = -PI / 2; }
      const dek = K.mesh(new T.ShapeGeometry(kuju), M(TE), 0, D, 0); dek.rotation.x = -PI / 2;
      const aar = (a, b, c, d) => { const l = Math.hypot(c - a, d - b), w = Math.atan2(-(d - b), c - a); K.kastR((a + c) / 2, (b + d) / 2, w, l / 2, .12, D, D + 1.1, M(VA), false); K.kastR((a + c) / 2, (b + d) / 2, w, l / 2 + .1, .2, mere - 3, D + 16, null); };
      aar(x0, z0, 57, z0); aar(63, z0, x1 - 8, z0); aar(x1 - 8, z0, x1, 22); aar(x1, 22, x1 - 8, z1); aar(x1 - 8, z1, x0, z1); aar(x0, z1, x0, z0);
      K.pind(x0, z0, x1, z1, (x, z) => x < x1 - 8 || Math.abs(z - 22) < x1 - x ? D : -1e9);
      K.box(74, D, 23, 106, D + 3.2, 29.6, M(VA)); K.box(76, D + 3.2, 23.6, 102, D + 6, 29.2, M(VA), false); K.box(82, D + 6, 23, 94, D + 8.4, 29.6, M(VA), false); K.box(81.8, D + 6.9, 22.8, 94.2, D + 7.9, 29.8, M(KL), false);
      for (let x = 75.5; x < 105; x += 2.5) { K.box(x, D + 1.2, 22.94, x + 1.7, D + 2.4, 23.02, M(KL), false); K.box(x, D + 1.2, 29.58, x + 1.7, D + 2.4, 29.66, M(KL), false); if (x < 100) K.box(x + 1, D + 4, 23.54, x + 2.7, D + 5.2, 23.62, M(KL), false); }
      K.box(97, D + 6, 25, 101, D + 10, 28, M(PU), false); K.box(96.9, D + 9, 24.9, 101.1, D + 10.2, 28.1, M(MU), false); K.box(87.9, D + 8.4, 26, 88.1, D + 12, 26.2, M(MU), false);
      const nimi = (t, w, h, x, y, z, r, o) => { const s = K.silt(t, w, h, o); s.position.set(x, y, z); s.rotation.y = r; return s; };
      nimi('TÕLL', 7, 1.4, 90, D + 4.9, 23.5, PI, { bg: '#f2f1ec', fg: '#1f5c96' }); nimi('PS PRAAMID', 9, 1.3, 90, D + 4.9, 29.75, 0, { bg: '#f2f1ec', fg: '#1f5c96' });
      for (const x of [78, 86, 94]) { K.asi('pink', x, 19.5, PI, { y: D }); K.iste(x, 19.5, PI, { h: .45, y: D }); }
      const qy = .95 - y0, q1 = 4; K.pind(8, -13, 68, q1, (x, z) => Math.max(qy, maa(x, z))); K.box(9, mere - 3, -13, 68, qy, q1, M(0x9a978f), false);
      for (let x = 15; x <= 67; x += 4) { for (const z of [-12.7, q1 - .3]) if (z < 0 || x < 56 || x > 64) K.box(x - .15, qy, z - .15, x + .15, qy + .5, z + .15, M(MU), false); K.box(x - .3, mere - 2, q1, x + .3, qy - .1, q1 + .25, M(MU), false); }
      const g0 = qy, gz = q1 - .5, ky = z => z < gz ? g0 : z > z0 ? D : g0 + (D - g0) * (z - gz) / (z0 - gz);
      K.pind(57, gz, 63, z0 + .5, (x, z) => ky(z)); { const l = z0 - gz, q = Math.atan2(D - g0, l), h = Math.hypot(l, D - g0); const m = K.mesh(new T.BoxGeometry(6, .2, h), M(TE), 60, (g0 + D) / 2 - .09, (z0 + gz) / 2); m.rotation.x = -q; for (const x of [57, 63]) for (const k of [.55, 1.05]) { const r = K.mesh(new T.BoxGeometry(.12, .1, h), M(VA), x, (g0 + D) / 2 + k, (z0 + gz) / 2); r.rotation.x = -q; } }
      for (const x of [56.9, 63.1]) K.takista(x - .12, mere - 3, q1 + .5, x + .12, D + 16, z0);
      const autod = [0xb8342c, 0x2f5f8a, 0xd8d8d4, 0x2c2e32, 0x6a8a52, 0xc89028, 0x8a8e94], rida = [-6.5, -2, 2.5];
      rida.forEach((z, j) => { for (let i = 0; i < 6 - j; i++) { const x = -28 + i * 7.4 + j * 1.3, y = maa(x, z), c = M(autod[(i * 3 + j * 2) % 7]); if (i == 3 && j == 1) continue;
        K.box(x - 2.2, y + .35, z - .9, x + 2.2, y + 1, z + .9, c, false); K.box(x - 1.3, y + 1, z - .84, x + .8, y + 1.6, z + .84, M(KL), false); K.box(x - 1.2, y + 1.55, z - .86, x + .7, y + 1.68, z + .86, c, false); for (const dx of [-1.45, 1.45]) K.box(x + dx - .36, y, z - .96, x + dx + .36, y + .7, z + .96, M(MU), false); K.takista(x - 2.2, y - 1, z - .96, x + 2.2, y + 1.7, z + .96); } });
      for (const z of [-8.7, -4.25, .25, 4.7]) for (let x = -32; x < 18; x += 5) K.box(x, maa(x, z) - .02, z - .07, x + 2.6, maa(x, z) + .035, z + .07, M(0xe8e8e0), false);
      { const y = Math.max(maa(22, -2), .95 - y0); K.box(21.9, y, -2.1, 22.1, y + 3, -1.9, M(MU)); nimi('PRAAM VIRTSU →\njärjekord siit', 3.4, 1.2, 22, y + 3.4, -2, -PI / 2, { bg: '#1f5c96' }); }
      const kx = -8, kz = -16, ky0 = maa(kx, kz);
      K.box(kx - 2.6, ky0 - .5, kz - 1.8, kx + 2.6, ky0 + 2.9, kz + 1, M(PU)); K.box(kx - 2.9, ky0 + 2.9, kz - 2.1, kx + 2.9, ky0 + 3.15, kz + 1.8, M(VA), false); K.box(kx - 2, ky0 + 1.05, kz + .95, kx + 2, ky0 + 2.3, kz + 1.03, M(MU), false); K.box(kx - 2.1, ky0 + .98, kz + 1, kx + 2.1, ky0 + 1.08, kz + 1.35, M(VA), false);
      nimi('BURKSIPUTKA', 4.4, .7, kx, ky0 + 3.55, kz + 1.6, 0, { bg: '#f2c030', fg: '#5a1a10' });
      const myyja = K.inimene({ x: kx + 3.5, z: kz + .6, y: ky0, a: -.4, nimi: 'putkamees Raivo', pose: 'seisab', jutt: ['praam läheb, burger jääb', 'järjekord on pikem kui suvi', 'kes viimane, see sööb külmalt', 'sibul on tasuta, kahetsus ka'], look: { top: 0xc23a2a, hair: 0x3a2a1c, age: 38 } });
      for (const [dx, id, label, n, hind] of [[-1.2, 'burger', 'Osta praamiburger 6 €', 'praamiburger', 6], [1.2, 'friik', 'Osta friikad 3 €', 'sadamafriikad', 3]]) K.tegu({ id, x: kx + dx, z: kz + 2.1, y: ky0, r: 1.15, label, fn: () => { const g = K.G, k = 'kuivastu_' + id; if (!g.maksa(hind)) return g.say(g.P, 'raha jäi autosse', 2); g.item[k] ||= { n, sook: 1, make() { const q = new T.Group(); [[0xc8914a, .04], [0x5a2a18, .075], [0x6a9a3a, .1], [0xd8a055, .135]].forEach(([c, y]) => { const m = new T.Mesh(new T.CylinderGeometry(.075, .075, .035, 8), new T.MeshLambertMaterial({ color: c })); m.position.y = y; q.add(m); }); return q; } }; g.setHand(k); g.drink(k); g.say(myyja, K.pick(['head isu, praam ei oota', 'kaste on salvrätikus', 'soe veel, enam-vähem']), 2.4); } });
      for (const x of [2, 7]) { const y = maa(x, -15); K.asi('laud', x, -15, 0, { y }); for (const d of [-.85, .85]) { K.asi('pink', x, -15 + d, d < 0 ? 0 : PI, { y }); K.iste(x, -15 + d, d < 0 ? 0 : PI, { h: .45, y }); } }
      const mees = K.inimene({ x: -5.2, z: -4.3, y: maa(-5.2, -4.3), a: PI / 2, nimi: 'järjekorras Peeter', pose: 'seisab', jutt: ['kolmas praam, neljas lootus', 'mul oli pilet, koer sõi ära', 'ära trügi, siin on kõik saarlased', 'Muhus on aeg teine'], look: { top: 0x4a5a6a, age: 57 } });
      K.tegu({ id: 'trygi', x: 14, z: -4.3, y: Math.max(maa(14, -4.3), .95 - y0), r: 2, label: 'Trügi järjekorras ette', fn: () => { const g = K.G; g.say(mees, K.pick(['HEI, sabasse', 'ma nägin sind', 'mandri inimene v']), 2.4); if (!K.o.trygi) { K.o.trygi = 1; g.add(20, 'proovisid trügida'); } } });
      K.inimene({ x: 68, z: 17, y: D, a: -PI / 2, nimi: 'madrus Sven', pose: 'seisab', jutt: ['tere tulemast Tõllu peale', 'sõit on pool tundi, kohv on kauem', 'üle parda ei kusta', 'kajakas on meil püsiklient'], look: { top: 0x1f3a5a, hair: 0xc8a050, age: 26 } });
      K.tegu({ id: 'kajakas', x: 108, z: 18, y: D, r: 2.5, label: 'Sööda kajakat', fn: () => { const g = K.G; g.say(g.P, K.pick(['võttis käe ka peaaegu', 'kajakas: veel', 'see oli mu friik']), 2.4); if (!K.o.kajakas) { K.o.kajakas = 1; g.add(30, 'kajakas sai söönuks'); } } });
    }
  });
}
