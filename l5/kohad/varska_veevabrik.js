// The mineral water bottling works on Pikk street in Värska, under a twisted name: the big sign, pallets of bottles, a giant bottle, a tasting tap and the van. Frame: the street wall, +z towards Pikk tn (north-east).
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X0 = 174252.3, Z0 = 160179.3, A = Math.atan2(.78, -.625);
  const SIN = 0x1f6ea8, VESI = 0x7ac0d8, VALGE = 0xf2f4f4, PUIT = 0xa8804a, MU = 0x24262a;
  Koht({
    id: 'varska_veevabrik', nimi: 'Virska veevabrik', x: X0, z: Z0, a: A, r: 35, kaugus: 300, jata: true, takso: [174266, 160168, 0.0],
    valis(K) {
      const G = () => K.G, o = K.o, M = c => K.mat(c), B = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, M(c), s);
      const c = Math.cos(A), s = Math.sin(A), maa = (x, z) => World.ground(X0 + x * c + z * s, Z0 - x * s + z * c) - World.ground(X0, Z0);
      B(-9, 5.2, .1, 9, 7.6, .35, SIN);
      { const t = K.silt('VIRSKA VEEVABRIK\nmaa seest otse pudelisse', 17, 2.1, { bg: '#1f6ea8', fg: '#ffffff' }); t.position.set(0, 6.4, .37); }
      B(-15, 4.6, .1, 15, 4.95, .2, VESI);
      { const x = -13, z = 4, y = maa(x, z), pr = [[0, 0], [1, 0], [1.05, .3], [1, 2.6], [1.05, 3], [.35, 4], [.35, 4.5], [0, 4.5]].map(q => new T.Vector2(...q));
        B(x - 1.4, y - .3, z - 1.4, x + 1.4, y + .4, z + 1.4, 0x8a8478, true); K.mesh(new T.LatheGeometry(pr, 12), M(0x4a9a7a), x, y + .4, z); K.mesh(K.cyl(1.07, 1.07, 1.1, 12), M(VALGE), x, y + 2.1, z); K.mesh(K.cyl(.42, .42, .3, 10), M(SIN), x, y + 5, z); K.ring(x, z, 1.1, y, y + 5);
        const t = K.silt('VIRSKA\nsoolane hea', 1.7, .9, { bg: '#f2f4f4', fg: '#1f6ea8' }); t.position.set(x, y + 2.1, z + 1.09); }
      const pall = [[-5, 3.2], [-2.8, 3.2], [-.6, 3.2], [9, 3], [11.2, 3], [11.2, 5.2]];
      pall.forEach(([x, z], i) => { const y = maa(x, z), n = 2 + i % 3; B(x - .9, y - .1, z - .7, x + .9, y + .15, z + .7, PUIT); for (let k = 0; k < n; k++) { B(x - .85, y + .15 + k * .42, z - .65, x + .85, y + .5 + k * .42, z + .65, i % 2 ? SIN : 0x3a8a6a); if (k == n - 1) for (let a = -3; a <= 3; a++) for (const b of [-.4, 0, .4]) K.mesh(K.cyl(.05, .08, .22, 6), M(VESI), x + a * .22, y + .6 + k * .42, z + b); } K.takista(x - .9, y, z - .7, x + .9, y + .15 + n * .42, z + .7); });
      { const x = 4, z = 4.2, y = maa(x, z); B(x - 2.4, y + .5, z - 1, x + 1.2, y + 2.4, z + 1, VALGE); B(x + 1.2, y + .5, z - .95, x + 2.6, y + 1.9, z + .95, SIN); B(x + 2.55, y + 1.25, z - .8, x + 2.63, y + 1.75, z + .8, 0x2e4256); for (const a of [-1.6, 1.7]) for (const b of [-1, 1]) { const m = K.mesh(K.cyl(.45, .45, .3, 12), M(MU), x + a, y + .45, z + b); m.rotation.x = H2; } K.takista(x - 2.4, y, z - 1.1, x + 2.65, y + 2.4, z + 1.1);
        const t = K.silt('VIRSKA veab', 2.8, .8, { bg: '#f2f4f4', fg: '#1f6ea8' }); t.position.set(x - .6, y + 1.5, z + 1.02); }
      const kx = -8.5, kz = 6, ky = maa(kx, kz); B(kx - .3, ky - .2, kz - .3, kx + .3, ky + 1.1, kz + .3, 0x8a8478, true); K.mesh(K.cyl(.05, .05, .35, 8), M(0xc8ced2), kx, ky + 1.25, kz); B(kx - .04, ky + 1.36, kz, kx + .04, ky + 1.44, kz + .3, 0xc8ced2);
      const mees = K.inimene({ x: -7, z: 6.2, y: maa(-7, 6.2), a: -.4, nimi: 'laomees Peeter', pose: 'seisab', jutt: ['vesi tuleb poole kilomeetri sügavuselt', 'soolane peabki olema', 'pohmelli ajal tellitakse rohkem', 'tõstuk on katki, selg ka', 'mull on eraldi töötaja'], look: { top: 0xd8a020, hair: 0x5a3a1a, age: 46 } });
      K.tegu({ id: 'kraan', x: kx, z: kz + 1, y: ky, r: 1.2, label: 'Joo mineraalvett', fn: () => { const g = G(); g.fx?.('gulp'); if (g.S) g.S.drunk = Math.max(0, (g.S.drunk || 0) - 20); g.say(g.P, K.pick(['SOOLANE. ja hea', 'pea lööb selgeks', 'maitseb nagu elu pärast pidu']), 2.4); if (!o.vesi) { o.vesi = 1; g.add(60, 'maitsesid vett otse allikalt'); } } });
      K.tegu({ id: 'ost', x: -7, z: 7.6, y: maa(-7, 7.6), r: 1.2, label: 'Osta kast vett (6 €)', fn: () => { const g = G(); if (!g.maksa?.(6)) return g.say(mees, 'raha enne, mullid pärast', 2.4); g.say(mees, 'tagasi ei võta, mull on lahkunud', 2.6); const n = o.kast = (o.kast || 0) + 1; if (n == 1) g.add(50, 'ostsid kasti Virskat'); } });
      K.tegu({ id: 'pudel', x: -13, z: 6.3, y: maa(-13, 6.3), r: 1.3, label: 'Koputa suurt pudelit', fn: () => { const g = G(); g.varu?.helid?.mangi('klirin', g.P?.p?.x, g.P?.p?.z, .8); g.say(g.P, K.pick(['tühi. nagu alati', 'sinna mahuks nädalavahetus', 'kus selle kork avaneb']), 2.4); } });
      { const x = 14.5, z = 5, y = maa(x, z); K.asi('pink', x, z, -H2, { y }); K.iste(x, z, -H2, { h: .45, y }); }
    }, tapp: []
  });
}
