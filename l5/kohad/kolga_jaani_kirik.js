// Kolga-Jaani St John's: an old white country church with a red roof, the 1875 west tower with a dark shingle helmet, stepped buttresses and the churchyard wall. Frame: the foot of the west door, +z out.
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
  const SEIN = 0xe4ddcb, KATUS = 0x94503c, ÄÄR = 0xa89a86, KLAAS = 0x34465a, KIIVER = 0x3c332c, KULD = 0xd8ae3a, UKS = 0x54321e;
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
    hoone(P, -6.5, -25.6, 6.5, -3.5, 7, 13); hoone(P, -7, -29.9, 4.2, -25.6, 5.5, 8.5);
    P.kast(SEIN, -2.6, -2.5, -5.2, 2.6, 18, 0); P.kast(ÄÄR, -2.8, 17.7, -5.4, 2.8, 18.2, .2);
    for (const z of [0, -5.2]) P.kolm(SEIN, [-2.6, 18.2, z], [2.6, 18.2, z], [0, 21.4, z], [0, 19, -2.6]);
    for (const x of [-2.6, 2.6]) P.kolm(SEIN, [x, 18.2, 0], [x, 18.2, -5.2], [x, 21.4, -2.6], [0, 19, -2.6]);
    P.koonus(KIIVER, 0, 19.3, -2.6, 3, 13, 8); rist(P, 0, 32, -2.6, 1.6);
    if (!lahe) return;
    for (const [x, z, a] of [[0, 0, 0], [2.6, -2.6, PI / 2], [-2.6, -2.6, -PI / 2]]) aken(P, x, 13.6, z, a, 1.1, 3);
    aken(P, 0, 6, 0, 0, 1.2, 3.6); kaar(P, ÄÄR, 0, 0, 0, 0, 2.6, 4, .06); kaar(P, UKS, 0, 0, 0, 0, 1.9, 3.4, .12);
    for (const s of [-1, 1]) { aken(P, s * 4.6, 2.6, -3.5, 0, .9, 2.8); for (let i = 0; i < 3; i++) { aken(P, s * 6.5, 1.8, -7.5 - i * 6.6, s * PI / 2, 1.6, 4.2); const z = -10.8 - i * 6.6, x = s * 6.5; P.kast(ÄÄR, Math.min(x, x + s * .8), -2, z - .5, Math.max(x, x + s * .8), 3.6, z + .5); P.kast(ÄÄR, Math.min(x, x + s * .45), 3.6, z - .45, Math.max(x, x + s * .45), 5.8, z + .45); } }
  };

  Koht({
    id: 'kolga_jaani_kirik', nimi: 'Kolga-Jaani kirik', x: 71365.4, z: 98285.4, a: 300 * Math.PI / 180, r: 55, kaugus: 450, etak: [225680], takso: [71324.5, 98317, 2.3],
    valis(K) {
      const G = () => K.G, o = K.o, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      const tegu = (id, x, z, label, fn, r = 1.5) => K.tegu({ id, x, z, y: maa(x, z), r, label, fn });
      const P = Pliiats(K); kere(P, 1);
      K.takista(-2.6, -3, -5.2, 2.6, 22, 0); K.takista(-7.2, -3, -25.6, 7.2, 10, -3.5); K.takista(-7, -3, -29.9, 4.2, 8, -25.6);
      for (const [a, b, augud] of [[[9.4, 26.5], [-13.6, 26.3], [.41]], [[-13.6, 26.3], [-14, 8.9], []], [[-14, 8.9], [-14.9, -34.7], []], [[-14.9, -34.7], [14, -35.4], []], [[14, -35.4], [16.1, 19.7], []], [[16.1, 19.7], [9.4, 26.5], []]]) {
        const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz), n = Math.ceil(L / 1.8), k = Math.atan2(-dz, dx);
        for (let i = 0; i < n; i++) { const t = (i + .5) / n; if (augud.some(q => Math.abs(t - q) * L < 2.4)) continue; const x = a[0] + dx * t, z = a[1] + dz * t, y = maa(x, z); K.kastR(x, z, k, L / n / 2 + .05, .3, y - .5, y + 1.05, K.mat(i & 1 ? 0xd8d0bc : 0xcfc6b0), true); K.kastR(x, z, k, L / n / 2 + .06, .38, y + 1.05, y + 1.2, K.mat(KATUS), false); }
        for (const q of augud) for (const e of [-1, 1]) { const t = q + e * 2.7 / L, x = a[0] + dx * t, z = a[1] + dz * t, y = maa(x, z); K.kastR(x, z, k, .45, .45, y - .5, y + 2.2, K.mat(SEIN), true); P.koonus(KATUS, x, y + 2.2, z, .75, .7, 4); }
      }
      tegu('uks', 0, 1.3, 'Koputa uksele', () => { const g = G(), n = o.uks = (o.uks || 0) + 1; g.say(g.P, ['kop kop', 'keegi ei vasta', 'uks on vanem kui su vanaisa'][Math.min(2, n - 1)], 2.4); if (n == 2) g.add(30, 'koputasid Kolga-Jaani kirikus'); });
      tegu('aken', 9, -10, 'Piilu aknast', () => { const g = G(); g.say(g.P, K.pick(['värvilised klaasid', 'pingid tühjad', 'orel magab']), 2.4); if (!o.aken) { o.aken = 1; g.add(30, 'piilusid kirikusse'); } });
      tegu('soo', -5, 10, 'Vaata soo poole', () => { const g = G(); g.say(g.P, K.pick(['soo lõhn', 'Võrtsjärv on kuskil seal', 'sinna jala ei lähe']), 2.4); });
      { const x = 5, z = 8; K.asi('pink', -6.5, 5, .7, { y: maa(-6.5, 5) }); K.inimene({ x, z, y: maa(x, z), a: -.6, nimi: 'kalamees Heino', pose: 'seisab', jutt: ['siit algab sookant', 'kirik seisab, mina ka', 'latikas näkkab Võrtsus', 'torn sai uue laastukatuse'], look: { age: 63, hair: 0x9a9a92, top: 0x3a4a34 } }); }
      P.lopp();
    },
    kauge(K) { const P = Pliiats(K); kere(P, 0); P.lopp(); },
    tapp: []
  });
}
