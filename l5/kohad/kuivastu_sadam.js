// Kuivastu sadam on Muhu: the queue of cars for the ferry, a burger kiosk and the quay with its sailor and gulls (the ferry is l5/osad/praam.js). Frame: x east, z south; y = 0 is the ground at the middle of the quay.
{
  const T = THREE, PI = Math.PI, X = -77250, Z = 95244, VA = 0xf2f1ec, MU = 0x26282c, KL = 0x35505f, PU = 0xc23a2a;
  Koht({
    id: 'kuivastu_sadam', nimi: 'Kuivastu sadam', x: X, z: Z, a: 0, r: 135, kaugus: 600, takso: [-77372, 95258, -PI / 2],
    valis(K) {
      const y0 = World.ground(X, Z), mere = -y0, maa = (x, z) => World.ground(X + x, Z + z) - y0, M = c => K.mat(c);
      const nimi = (t, w, h, x, y, z, r, o) => { const s = K.silt(t, w, h, o); s.position.set(x, y, z); s.rotation.y = r; return s; };
      const qy = .95 - y0, q1 = 4; K.pind(8, -13, 68, q1, (x, z) => Math.max(qy, maa(x, z))); K.box(9, mere - 3, -13, 68, qy, q1, M(0x9a978f), false);
      for (let x = 15; x <= 67; x += 4) { for (const z of [-12.7, q1 - .3]) K.box(x - .15, qy, z - .15, x + .15, qy + .5, z + .15, M(MU), false); K.box(x - .3, mere - 2, q1, x + .3, qy - .1, q1 + .25, M(MU), false); }
      for (const x of [34, 42, 50]) { K.asi('pink', x, -11, 0, { y: qy }); K.iste(x, -11, 0, { h: .45, y: qy }); }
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
      for (const x of [2, 7]) { const y = Math.max(maa(x, -15), 1.74 - y0); K.asi('laud', x, -15, 0, { y }); for (const d of [-.85, .85]) { K.asi('pink', x, -15 + d, d < 0 ? 0 : PI, { y }); K.iste(x, -15 + d, d < 0 ? 0 : PI, { h: .45, y }); } }
      const mees = K.inimene({ x: -5.2, z: -4.3, y: maa(-5.2, -4.3), a: PI / 2, nimi: 'järjekorras Peeter', pose: 'seisab', jutt: ['kolmas praam, neljas lootus', 'mul oli pilet, koer sõi ära', 'ära trügi, siin on kõik saarlased', 'Muhus on aeg teine'], look: { top: 0x4a5a6a, age: 57 } });
      K.tegu({ id: 'trygi', x: 14, z: -4.3, y: Math.max(maa(14, -4.3), .95 - y0), r: 2, label: 'Trügi järjekorras ette', fn: () => { const g = K.G; g.say(mees, K.pick(['HEI, sabasse', 'ma nägin sind', 'mandri inimene v']), 2.4); if (!K.o.trygi) { K.o.trygi = 1; g.add(20, 'proovisid trügida'); } } });
      K.inimene({ x: 60, z: -6, y: qy, a: -PI / 2, nimi: 'madrus Sven', pose: 'seisab', jutt: ['Tõll tuleb, kui tuleb', 'sõit on pool tundi, kohv on kauem', 'üle parda ei kusta', 'kajakas on meil püsiklient'], look: { top: 0x1f3a5a, hair: 0xc8a050, age: 26 } });
      K.tegu({ id: 'kajakas', x: 66, z: -2, y: qy, r: 2.5, label: 'Sööda kajakat', fn: () => { const g = K.G; g.say(g.P, K.pick(['võttis käe ka peaaegu', 'kajakas: veel', 'see oli mu friik']), 2.4); if (!K.o.kajakas) { K.o.kajakas = 1; g.add(30, 'kajakas sai söönuks'); } } });
    }
  });
}
