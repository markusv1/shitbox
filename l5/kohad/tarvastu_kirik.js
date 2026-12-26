// St Peter's church of Tarvastu above the river: white walls, red roof, the tall neo-gothic west tower with corner pinnacles, the wider east end with turrets. Frame: the middle of the west front, +z out.
{
  const T = THREE, PI = Math.PI;
  const Pliiats = K => {
    const B = new Map();
    const kolm = (c, p, q, r, s) => {
      if (s) { const ux = q[0] - p[0], uy = q[1] - p[1], uz = q[2] - p[2], vx = r[0] - p[0], vy = r[1] - p[1], vz = r[2] - p[2]; if ((uy * vz - uz * vy) * (p[0] - s[0]) + (uz * vx - ux * vz) * (p[1] - s[1]) + (ux * vy - uy * vx) * (p[2] - s[2]) < 0) [q, r] = [r, q]; }
      let l = B.get(c); if (!l) B.set(c, l = []); l.push(...p, ...q, ...r);
    };
    const nel = (c, p, q, r, t, s) => { kolm(c, p, q, r, s); kolm(c, p, r, t, s); };
    return {
      kolm, nel,
      kast(c, x0, y0, z0, x1, y1, z1) { const s = [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2]; nel(c, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], s); nel(c, [x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], s); nel(c, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], s); nel(c, [x1, y0, z0], [x1, y0, z1], [x1, y1, z1], [x1, y1, z0], s); nel(c, [x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1], s); },
      koonus(c, x, y, z, r, h, n = 8, a0 = PI / n) { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2; kolm(c, [x + Math.sin(a) * r, y, z + Math.cos(a) * r], [x + Math.sin(b) * r, y, z + Math.cos(b) * r], [x, y + h, z], [x, y, z]); } },
      lopp() { for (const [c, l] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(l, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Array(l.length / 3 * 2).fill(0), 2)); g.computeVertexNormals(); K.mesh(g, K.mat(c)); } }
    };
  };
  const SEIN = 0xe6e0d0, KATUS = 0x9a4a36, ÄÄR = 0xa85a42, KLAAS = 0x2e3a48, KIIVER = 0x4a6a5c, KULD = 0xd8ae3a, UKS = 0x5a3620;
  const kaar = (P, c, x, y, z, a, w, h, d = .06) => {
    const co = Math.cos(a), s = Math.sin(a), l = [[-w / 2, 0], [w / 2, 0]]; for (let i = 0; i <= 6; i++) { const q = i / 6 * PI; l.push([Math.cos(q) * w / 2, h - w / 2 + Math.sin(q) * w / 2]); }
    const p = ([i, j]) => [x + i * co + d * s, y + j, z - i * s + d * co];
    for (let i = 0; i < l.length; i++) P.kolm(c, p([0, h * .45]), p(l[i]), p(l[(i + 1) % l.length]), [x - s, y + h * .45, z - co]);
  };
  const aken = (P, x, y, z, a, w, h) => { kaar(P, ÄÄR, x, y - .15, z, a, w + .36, h + .33, .04); kaar(P, KLAAS, x, y, z, a, w, h, .08); };
  const hoone = (P, x0, z0, x1, z1, h, r) => {
    const x = (x0 + x1) / 2, s = [x, h / 2, (z0 + z1) / 2];
    P.kast(SEIN, x0, -2.5, z0, x1, h, z1);
    for (const q of [z0, z1]) P.kolm(SEIN, [x0, h, q], [x1, h, q], [x, r, q], s);
    for (const [e, k] of [[x0 - .4, -1], [x1 + .4, 1]]) P.nel(KATUS, [e, h - .1, z0 - .3], [e, h - .1, z1 + .3], [x, r + .15, z1 + .3], [x, r + .15, z0 - .3], s);
  };
  const rist = (P, x, y, z, h) => { P.kast(KULD, x - .09, y, z - .09, x + .09, y + h, z + .09); P.kast(KULD, x - h * .3, y + h * .6, z - .08, x + h * .3, y + h * .74, z + .08); };
  const kere = (P, lahe) => {
    hoone(P, -8.3, -29.3, 8.3, -5, 10, 17); hoone(P, -11.8, -38, 12.8, -28.4, 9, 13.5);
    P.kast(SEIN, -4.6, -2.5, -8, 4.6, 29, 0); P.kast(SEIN, -3.9, 29, -7.3, 3.9, 36, -.7);
    for (const y of [15, 28.6, 35.6]) { const e = y > 30 ? 4.15 : 4.85; P.kast(ÄÄR, -e, y, -4 - e, e, y + .45, -4 + e); }
    P.koonus(KIIVER, 0, 36, -4, 4.6, 21, 8); rist(P, 0, 56.6, -4, 2.2);
    for (const x of [-3.7, 3.7]) for (const z of [-7.1, -.9]) { P.kast(SEIN, x - .45, 36, z - .45, x + .45, 38.6, z + .45); P.koonus(KIIVER, x, 38.6, z, .75, 3.4, 4); }
    for (const x of [-11.2, 12.2]) for (const z of [-37.4, -29]) { P.kast(SEIN, x - .6, 9, z - .6, x + .6, 12.6, z + .6); P.koonus(KATUS, x, 12.6, z, 1, 3, 4); }
    if (!lahe) return;
    for (const [x, z, a] of [[0, 0, 0], [4.6, -4, PI / 2], [-4.6, -4, -PI / 2]]) { kaar(P, ÄÄR, x, 22.6, z - (a ? 0 : 0), a, 3, 5.2, .03); for (const i of [-.6, .6]) kaar(P, KLAAS, x + i * Math.cos(a), 23, z - i * Math.sin(a), a, .9, 4.2, .08); aken(P, x, 16.8, z, a, 1.3, 3.8); }
    aken(P, 0, 7.4, 0, 0, 1.8, 5.2);
    kaar(P, ÄÄR, 0, 0, 0, 0, 3.6, 5.2, .06); kaar(P, UKS, 0, 0, 0, 0, 2.6, 4.4, .12);
    for (const s of [-1, 1]) { aken(P, s * 6.5, 3, -5, 0, 1.1, 3.6); for (let i = 0; i < 4; i++) aken(P, s * 8.3, 2.6, -10.5 - i * 5, s * PI / 2, 1.4, 5); aken(P, s > 0 ? 12.8 : -11.8, 2.6, -33.2, s * PI / 2, 1.6, 4.6); P.kast(ÄÄR, s * 4.6 - .35, -2, -.3, s * 4.6 + .35, 12, .5); }
  };

  Koht({
    id: 'tarvastu_kirik', nimi: 'Tarvastu Peetri kirik', x: 68697.9, z: 132084.1, a: 280 * Math.PI / 180, r: 55, kaugus: 450, etak: [436823], takso: [68660.2, 132080.3, 1.57],
    valis(K) {
      const G = () => K.G, o = K.o, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      const tegu = (id, x, z, label, fn, r = 1.5) => K.tegu({ id, x, z, y: maa(x, z), r, label, fn });
      const P = Pliiats(K); kere(P, 1);
      K.takista(-4.6, -3, -8, 4.6, 36, 0); K.takista(-8.3, -3, -29.3, 8.3, 12, -5); K.takista(-11.8, -3, -38, 12.8, 12, -28.4);
      K.pind(-2.4, 0, 2.4, 1.8, maa(0, 1.6) * .5);
      tegu('uks', 0, 1.3, 'Koputa uksele', () => { const g = G(), n = o.uks = (o.uks || 0) + 1; g.say(g.P, ['kop kop', 'lukus. teenistus pühapäeval', 'keegi ei ava. käitu viisakalt'][Math.min(2, n - 1)], 2.4); if (n == 2) g.add(30, 'koputasid kirikuuksele'); });
      tegu('torn', -6, 6, 'Vaata torni', () => { const g = G(); g.say(g.P, K.pick(['kael jääb kangeks', 'ligi kuuskümmend meetrit', 'sealt näeks Mustlasse']), 2.4); if (!o.torn) { o.torn = 1; g.add(40, 'mõõtsid torni silmaga'); } });
      { const x = 7, z = 5, y = maa(x, z); K.asi('pink', x, z, -.5, { y }); K.inimene({ x: -6.5, z: 3, y: maa(-6.5, 3), a: .7, nimi: 'köster Arvo', pose: 'seisab', jutt: ['torn põles, ehitati uus', 'jõgi on seal all orus', 'vaikselt, siin mõeldakse', 'linnuse müürid on jala kaugusel'], look: { age: 66, hair: 0xc0c0c0, top: 0x2a2c34 } }); }
      P.lopp();
    },
    kauge(K) { const P = Pliiats(K); kere(P, 0); P.lopp(); },
    tapp: []
  });
}
