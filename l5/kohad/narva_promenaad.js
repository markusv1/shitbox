// Narva jõepromenaad: the paved walk along the river from the foot of the castle towards the north, railing over the water, benches, lamps, anglers, ice cream and ducks. Frame: city directions, +x the river.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X0 = 196780, Z0 = -1670;
  const KALDAD = [
    [[-1440, 196749], [-1460, 196751], [-1480, 196755], [-1500, 196760], [-1520, 196762], [-1535, 196760], [-1546, 196761]],
    [[-1576, 196766], [-1590, 196768], [-1605, 196771], [-1609, 196772], [-1613, 196773.5], [-1620, 196793], [-1640, 196791], [-1660, 196791], [-1663, 196790.3], [-1666, 196788.8], [-1669, 196788], [-1672, 196788], [-1676, 196789], [-1680, 196789], [-1700, 196791], [-1720, 196798], [-1740, 196806], [-1760, 196814], [-1780, 196822], [-1783, 196823], [-1786, 196826], [-1800, 196838], [-1810, 196835.8], [-1813, 196835], [-1816, 196834], [-1819, 196834], [-1820, 196834.5], [-1840, 196838], [-1860, 196840], [-1880, 196844], [-1900, 196850]]
  ];
  const serv = z => { for (const l of KALDAD) for (let i = 1; i < l.length; i++) if (z <= l[i - 1][0] && z >= l[i][0]) return l[i - 1][1] + (l[i][1] - l[i - 1][1]) * (l[i - 1][0] - z) / (l[i - 1][0] - l[i][0]); return KALDAD[0][0][1]; };
  const Pliiats = K => {
    const B = new Map();
    const kolm = (c, a, b, d) => { let q = B.get(c); if (!q) B.set(c, q = []); q.push(...a, ...b, ...d); };
    const nel = (m, a, b, c, d) => { kolm(m, a, b, c); kolm(m, a, c, d); };
    return { nel, kast(m, x0, y0, z0, x1, y1, z1) { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); },
      lopp() { for (const [c, p] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); K.mesh(g, K.mat(c)); } } };
  };
  const RAUD = 0x2c3038, KIVI = 0x9a9284;

  Koht({
    id: 'narva_promenaad', nimi: 'Narva promenaad', x: X0, z: Z0, a: 0, r: 250, kaugus: 450, takso: [196746, -1475, PI],
    valis(K) {
      const P = Pliiats(K), G = () => K.G, o = K.o, y0 = World.ground(X0, Z0), h = (X, Z) => World.ground(X, Z) - y0, L = (x, z) => [x - X0, z - Z0];
      const koht = (z, u) => { const X = serv(z) + u; return [X - X0, h(X, z), z - Z0]; };
      const p = (z, u, y) => { const [x, g, q] = koht(z, u); return [x, g + y, q]; };
      for (const l of KALDAD) {
        const zs = []; for (let i = 1; i < l.length; i++) { const n = Math.ceil((l[i - 1][0] - l[i][0]) / 4); for (let k = 0; k < n; k++) zs.push(l[i - 1][0] + (l[i][0] - l[i - 1][0]) * k / n); } zs.push(l[l.length - 1][0]);
        for (let i = 1; i < zs.length; i++) {
          const a = zs[i - 1], b = zs[i];
          for (const [u, v, c] of [[-5.6, -5.1, KIVI], [-5.1, -3.4, i % 2 ? 0xbfb4a0 : 0xb2a793], [-3.4, -1.7, i % 2 ? 0xb2a793 : 0xbfb4a0], [-1.7, -.5, i % 2 ? 0xbfb4a0 : 0xb2a793], [-.5, 0, KIVI]]) P.nel(c, p(a, u, .2), p(a, v, .2), p(b, v, .2), p(b, u, .2));
          const qa = p(a, 0, .2), qb = p(b, 0, .2), ya = Math.min(qa[1] - 1, -y0 + -.5), yb = Math.min(qb[1] - 1, -y0 - .5);
          P.nel(0x7c766a, [qb[0] + .5, yb, qb[2]], [qa[0] + .5, ya, qa[2]], qa, qb);
          P.nel(KIVI, p(a, -5.6, -.3), p(a, -5.6, .2), p(b, -5.6, .2), p(b, -5.6, -.3));
          for (const y of [1.18, .7]) { const c = p(a, -.25, y), d = p(b, -.25, y); P.nel(RAUD, [c[0], c[1] - .04, c[2]], [d[0], d[1] - .04, d[2]], [d[0], d[1] + .04, d[2]], [c[0], c[1] + .04, c[2]]); P.nel(RAUD, [d[0], d[1] - .04, d[2]], [c[0], c[1] - .04, c[2]], [c[0], c[1] + .04, c[2]], [d[0], d[1] + .04, d[2]]); }
          { const c = p(a, -.25, 0); P.kast(RAUD, c[0] - .04, c[1], c[2] - .04, c[0] + .04, c[1] + 1.22, c[2] + .04); }
          { const c = koht(a, -.25), d = koht(b, -.25), dx = d[0] - c[0], dz = d[2] - c[2], len = Math.hypot(dx, dz); K.kastR((c[0] + d[0]) / 2, (c[2] + d[2]) / 2, Math.atan2(dx, dz) + H2, len / 2 + .1, .12, Math.min(c[1], d[1]) - 1, Math.max(c[1], d[1]) + 1.3, null, true); }
        }
      }
      for (let z = -1450; z > -1900; z -= 24) { if (z < -1540 && z > -1582) continue; const [x, g, q] = koht(z, -4.8); P.kast(RAUD, x - .07, g, q - .07, x + .07, g + 3.6, q + .07); P.kast(0xffe9a8, x - .2, g + 3.6, q - .2, x + .2, g + 4, q + .2); P.kast(RAUD, x - .28, g + 4, q - .28, x + .28, g + 4.08, q + .28); K.ring(x, q, .12, g, g + 3); }
      const pingid = [-1466, -1490, -1514, -1598, -1654, -1690, -1726, -1786, -1850];
      for (const z of pingid) { const [x, g, q] = koht(z, -4.1); K.asi('pink', x, q, H2, { y: g + .2 }); K.iste(x, q, H2, { h: .46, y: g + .2 }); }
      const kiosk = (z, id, nimi, nr) => {
        const [x, g, q] = koht(z, -4.4);
        P.kast(0xf2ead8, x - .9, g, q - 1.3, x + .9, g + 1.05, q + 1.3); P.kast(0xe87890, x - .95, g + .35, q - 1.35, x + .95, g + .65, q + 1.35); P.kast(0x8a6038, x - 1, g + 1.05, q - 1.4, x + 1, g + 1.12, q + 1.4);
        for (const s of [-1.25, 1.25]) P.kast(RAUD, x + .75, g + 1.1, q + s - .04, x + .83, g + 2.5, q + s + .04);
        for (let i = 0; i < 6; i++) P.kast(i % 2 ? 0xf6f2e8 : 0xd84a5a, x - 1.3, g + 2.5, q - 1.5 + i * .5, x + 1.3, g + 2.66, q - 1 + i * .5);
        const s = K.silt('JÄÄTIS', 1.7, .45, { bg: '#f6f2e8', fg: '#b8283a' }); s.position.set(x + 1.32, g + 2.9, q); s.rotation.y = H2; K.g.add(s);
        K.takista(x - .9, g - 1, q - 1.3, x + .9, g + 1.2, q + 1.3);
        const m = K.inimene({ x: x - .2, z: q + 1.9, y: g + .2, a: H2, nimi, pose: 'seisab', look: { top: 0xd86a7a, hair: nr ? 0x3a2a1a : 0xc8a860, age: nr ? 24 : 58, female: 1 }, jutt: nr ? ['vahvel krõbiseb ise', 'sularaha ja naeratus', 'pistaatsia sai otsa'] : ['vanilje või vanilje', 'jõe ääres maitseb paremini', 'sulab kiiresti, söö'] });
        K.tegu({ id, x: x + 1.7, z: q, y: g, r: 1.4, label: 'Osta jäätis, 2 €', fn: () => { const g2 = G(); if (!g2.maksa(2)) return g2.say(m, 'kaks euri, kallis', 2.2); g2.fx?.('cash'); g2.item.jaatis ||= { n: 'jäätis', sook: 1, make() { const t = new T.Group(); const c = World.mesh(new T.ConeGeometry(.045, .16, 8), K.mat(0xc8903a), 0, .08, 0, t); c.rotation.x = PI; World.mesh(new T.SphereGeometry(.055, 8, 6), K.mat(0xf6e8c8), 0, .18, 0, t); return t; } }; g2.take('jaatis'); g2.say(m, K.pick(['palun, hoia püsti', 'head isu', 'ära tuvidele anna']), 2.2); if (!o.jaatis) { o.jaatis = 1; g2.add(60, 'ostsid jõe ääres jäätist'); } } });
      };
      kiosk(-1502, 'jaatis', 'jäätisemüüja Vaike', 0); kiosk(-1712, 'jaatis2', 'jäätisemüüja Nastja', 1);
      const ONGE = [[-1474, 'kalamees Jüri', 0x4a5a3a, ['tss. kala kuuleb', 'kolm tundi, üks särg', 'vool viib kõik põhja']], [-1530, 'kalamees Valera', 0x3a4a5a, ['priviet. ei näkka', 'eile oli haug, nii suur', 'leib on hea sööt']], [-1622, 'onu Harri', 0x6a5a3a, ['naine arvab et töötan', 'kõik kalad on teisel pool', 'ma ei püüa, ma puhkan']]];
      ONGE.forEach(([z, nimi, top, jutt], i) => {
        const [x, g, q] = koht(z, -1), m = K.inimene({ x, z: q, y: g + .2, a: H2, nimi, pose: 'seisab', jutt, look: { top, hair: 0x9a9a9a, age: 55 + i * 6 } });
        const rod = K.mesh(new T.CylinderGeometry(.012, .025, 3.2, 5), K.mat(0x3a2a1a), x + 1.8, g + 1.9, q + .25); rod.rotation.z = -1.05;
        K.mesh(new T.CylinderGeometry(.004, .004, 2.6, 3), K.mat(0xd8d8d8), x + 3.2, g + 1.4, q + .25);
        P.kast(0x2a6a9a, x - .3, g + .2, q - .8, x + .1, g + .55, q - .45);
        K.tegu({ id: 'kala' + i, x: x - 1.2, z: q, y: g, r: 1.4, label: 'Küsi saaki', fn: () => { const g2 = G(), n = o['kala' + i] = (o['kala' + i] || 0) + 1; g2.say(m, jutt[(n - 1) % jutt.length], 2.6); if (n == 3) g2.add(70, nimi + ' sai rääkida'); } });
        K.tegu({ id: 'ong' + i, x: x - .4, z: q + 1.4, y: g, r: 1.1, label: 'Proovi õnge', fn: () => { const g2 = G(); g2.say(g2.P, 'nonii, näkka', 1.6); g2.hiljem(2.2, () => { const s = K.pick(['särg, väike aga uhke', 'vana saabas', 'mitte midagi, klassika', 'AHVEN', 'keegi teine telefon']); g2.say(g2.P, s, 2.4); if (!o.saak) { o.saak = 1; g2.add(90, 'püüdsid Narva jõest midagi'); } }); } });
      });
      const pardid = new T.Group(), [dx, , dz] = koht(-1490, 2.2), dy = 1.55 - y0;
      for (let i = 0; i < 4; i++) { const d = new T.Group(), b = new T.Mesh(new T.SphereGeometry(.18, 8, 5), K.mat(0x6a5a44)); b.scale.set(1, .6, 1.5); const n = new T.Mesh(new T.SphereGeometry(.09, 7, 5), K.mat(i % 2 ? 0x2a5a3a : 0x6a5a44)); n.position.set(0, .18, .22); const nk = new T.Mesh(new T.ConeGeometry(.04, .1, 4), K.mat(0xd89a20)); nk.position.set(0, .17, .33); nk.rotation.x = H2; d.add(b, n, nk); d.position.set((i % 2) * 1.3, 0, i * 1.4 - 2); pardid.add(d); }
      pardid.position.set(dx, dy, dz); K.g.add(pardid); K.lahti(pardid);
      let soo = 0; K.tick((dt, t) => { soo = Math.max(0, soo - dt); pardid.children.forEach((d, i) => { d.rotation.y = Math.sin(t * (soo ? 1.6 : .3) + i * 2) * 1.4; d.position.y = Math.sin(t * 1.5 + i) * .03; d.position.x += ((soo ? -.8 : (i % 2) * 1.3) - d.position.x) * Math.min(1, dt); }); });
      { const [x, g, q] = koht(-1490, -1.1); K.tegu({ id: 'pardid', x, z: q, y: g, r: 1.4, label: 'Viska partidele leiba', fn: () => { const g2 = G(); soo = 6; g2.say(g2.P, K.pick(['palun, rukkileib', 'ärge tõugelge', 'sina seal said juba']), 2.2); g2.hiljem(1.2, () => g2.toast('prääks prääks')); if (!o.pardid) { o.pardid = 1; g2.add(50, 'söötsid parte'); } } }); }
      for (const [z, id] of [[-1450, 'vaata'], [-1745, 'vaata2']]) { const [x, g, q] = koht(z, -1.1); K.tegu({ id, x, z: q, y: g, r: 1.4, label: 'Vaata üle jõe', fn: () => { const g2 = G(), n = o[id] = (o[id] || 0) + 1; g2.say(g2.P, ['teisel pool on ka linnus', 'jõgi on lai ja külm', 'tuul puhub mõlemale poole'][(n - 1) % 3], 2.4); if (n == 1) g2.add(30, 'imetlesid jõge'); } }); }
      for (const [z, t] of [[-1446, 'PROMENAAD'], [-1580, 'PROMENAAD · ПРОМЕНАД']]) { const [x, g, q] = koht(z, -5.3); P.kast(RAUD, x - .05, g, q - .9, x + .05, g + 2.4, q - .82); P.kast(RAUD, x - .05, g, q + .82, x + .05, g + 2.4, q + .9); for (const [a, d] of [[H2, .06], [-H2, -.06]]) { const s = K.silt(t, 1.8, .45, { bg: '#2a4a5a', fg: '#f0e8d0' }); s.position.set(x + d, g + 2.2, q); s.rotation.y = a; K.g.add(s); } }
      P.lopp();
    },
    tapp: []
  });
}
