// Paistu St Mary's: white walls, red roof, neo-gothic west tower with two small flanking towers, a stone wall round the churchyard and a little wooden bell tower. Frame: the foot of the west door, +z out.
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
  const SEIN = 0xe8e2d4, KATUS = 0xa0503a, ÄÄR = 0xbcb09a, KLAAS = 0x2e3a48, KIIVER = 0x5a5e64, KULD = 0xd8ae3a, UKS = 0x4a2e1c, KIVI = 0x8d877c;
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
    hoone(P, -9.6, -30, 10.6, -5, 9, 16); hoone(P, -4.3, -42.2, 11.6, -30, 8, 13);
    P.kast(SEIN, -3.1, -2.5, -6.2, 3.1, 24, 0); for (const y of [13, 23.6]) P.kast(ÄÄR, -3.35, y, -6.45, 3.35, y + .4, .25);
    P.kast(SEIN, -2.7, 24, -5.8, 2.7, 28, -.4); P.koonus(KIIVER, 0, 28, -3.1, 3.2, 15.5, 8); rist(P, 0, 43.3, -3.1, 1.8);
    for (const s of [-1, 1]) { const x = s * 6.2; P.kast(SEIN, x - 1.6, -2.5, -8.2, x + 1.6, 14, -5); P.kast(ÄÄR, x - 1.8, 13.8, -8.4, x + 1.8, 14.2, -4.8); P.koonus(KIIVER, x, 14.2, -6.6, 2, 7, 8); rist(P, x, 21, -6.6, .9); }
    if (!lahe) return;
    for (const [x, z, a] of [[0, 0, 0], [3.1, -3.1, PI / 2], [-3.1, -3.1, -PI / 2]]) { aken(P, x, 17.5, z, a, 1.5, 4.4); }
    aken(P, 0, 6.6, 0, 0, 1.4, 4.4); kaar(P, ÄÄR, 0, 0, 0, 0, 3, 4.6, .06); kaar(P, UKS, 0, 0, 0, 0, 2.2, 3.9, .12);
    for (const s of [-1, 1]) { aken(P, s * 6.2, 4, -5, 0, .9, 3.4); for (let i = 0; i < 4; i++) aken(P, s < 0 ? -9.6 : 10.6, 2.4, -10 - i * 5.4, s * PI / 2, 1.5, 4.8); aken(P, s < 0 ? -4.3 : 11.6, 2.4, -36, s * PI / 2, 1.3, 4); }
  };

  Koht({
    id: 'paistu_kirik', nimi: 'Paistu kirik', x: 53310.5, z: 127956.4, a: 274 * Math.PI / 180, r: 55, kaugus: 450, etak: [203166], takso: [53281.2, 128016.8, 1.45],
    valis(K) {
      const G = () => K.G, o = K.o, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      const tegu = (id, x, z, label, fn, r = 1.5) => K.tegu({ id, x, z, y: maa(x, z), r, label, fn });
      const P = Pliiats(K); kere(P, 1);
      K.takista(-3.1, -3, -6.2, 3.1, 28, 0); K.takista(-9.6, -3, -30, 10.6, 12, -5); K.takista(-4.3, -3, -42.2, 11.6, 12, -30);
      for (const [a, b, augud] of [[[-24.9, 20], [26.1, 21.1], [.49]], [[26.1, 21.1], [33.8, -11.2], [.5]], [[33.8, -11.2], [41.5, -43.7], []], [[41.5, -43.7], [31.5, -47.3], []], [[31.5, -47.3], [3.8, -52.9], []], [[3.8, -52.9], [-15.9, -58], []], [[-15.9, -58], [-22.5, -9.1], []], [[-22.5, -9.1], [-24.9, 20], [.5]]]) {
        const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz), n = Math.ceil(L / 1.6), k = Math.atan2(-dz, dx);
        for (let i = 0; i < n; i++) { const t = (i + .5) / n; if (augud.some(q => Math.abs(t - q) * L < 2.2)) continue; const x = a[0] + dx * t, z = a[1] + dz * t, y = maa(x, z); K.kastR(x, z, k, L / n / 2 + .06, .35, y - .5, y + .95 + (i % 3) * .08, K.mat(i & 1 ? KIVI : 0x999286), true); }
        for (const q of augud) for (const e of [-1, 1]) { const t = q + e * 2.4 / L, x = a[0] + dx * t, z = a[1] + dz * t, y = maa(x, z); K.kastR(x, z, k, .4, .45, y - .5, y + 2, K.mat(SEIN), true); P.koonus(KATUS, x, y + 2, z, .7, .6, 4); }
      }
      { const x = -16, z = -18, y = maa(x, z); for (const i of [-1.2, 1.2]) for (const j of [-1.2, 1.2]) P.kast(0x6a4a2e, x + i - .12, y - .5, z + j - .12, x + i + .12, y + 5.4, z + j + .12); P.kast(0x7a5836, x - 1.5, y + 3.4, z - 1.5, x + 1.5, y + 3.6, z + 1.5); P.koonus(KATUS, x, y + 5.4, z, 2.4, 2, 4); P.kast(0x8a6a2a, x - .4, y + 4.1, z - .4, x + .4, y + 4.9, z + .4); K.takista(x - 1.35, y - 1, z - 1.35, x + 1.35, y + 5, z + 1.35);
        tegu('kell', x + 2.3, z, 'Tõmba kella', () => { const g = G(), n = o.kell = (o.kell || 0) + 1; g.varu?.helid?.mangi('kell', g.P.p.x, g.P.p.z, .8); g.toast(n > 2 ? 'köster vaatab viltu' : 'BOMM... BOMM...'); if (n == 1) g.add(60, 'lõid Paistus kella'); }); }
      tegu('uks', 0, 1.3, 'Koputa uksele', () => { const g = G(), n = o.uks = (o.uks || 0) + 1; g.say(g.P, ['kop kop', 'vaikus. jumal on kodus', 'tule pühapäeval tagasi'][Math.min(2, n - 1)], 2.4); if (n == 2) g.add(30, 'koputasid Paistu kirikusse'); });
      tegu('torn', 5.5, 9, 'Loe torne', () => { const g = G(); g.say(g.P, 'üks suur, kaks väikest', 2.4); if (!o.torn) { o.torn = 1; g.add(30, 'said kolm torni kokku'); } });
      { const x = -5.5, z = 6; K.asi('pink', 7.5, 3, -.6, { y: maa(7.5, 3) }); K.inimene({ x, z, y: maa(x, z), a: .8, nimi: 'memm Salme', pose: 'seisab', jutt: ['kiviaed on vanem kui mina', 'kell on puust tornis, mitte kivist', 'kirik põles kaks korda', 'mulgid ehitavad korralikult'], look: { female: 1, age: 79, hair: 0xe0e0e0, top: 0x4a3a5a } }); }
      P.lopp();
    },
    kauge(K) { const P = Pliiats(K); kere(P, 0); P.lopp(); },
    tapp: []
  });
}
