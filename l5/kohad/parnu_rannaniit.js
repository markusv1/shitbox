// Rannaniidu matkarada: the coastal meadow with its cows, a boardwalk north of a small watch tower. Frame: the middle of the tower.
{
  const T = THREE, PI = Math.PI, H = 3, PU = 0x8a6a48, TU = 0x5a4430, HE = 0xb0906a;
  Koht({
    id: 'parnu_rannaniit', nimi: 'Rannaniidu matkarada', x: -11204, z: 118376, a: 0, r: 40, kaugus: 450, etak: [], jata: true, takso: [-11227, 118059, .55],
    valis(K) {
      const M = c => K.mat(c), o = K.o, G = () => K.G, W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, kast = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, M(c), s), heli = n => G().varu?.helid?.mangi(n, G().P?.p?.x, G().P?.p?.z, .8);
      // tower with a stair to the north
      for (const x of [-1.4, 1.4]) for (const z of [-1.4, 1.4]) kast(x - .1, maa(x, z) - .5, z - .1, x + .1, H + 1.1, z + .1, TU, true);
      kast(-1.5, H - .15, -1.5, 1.5, H, 1.5, PU); K.pind(-1.5, -1.5, 1.5, 1.5, H);
      for (const [x0, z0, x1, z1] of [[-1.5, 1.45, 1.5, 1.55], [-1.55, -1.5, -1.45, 1.5], [1.45, -1.5, 1.55, 1.5], [-1.5, -1.55, -.7, -1.45], [.7, -1.55, 1.5, -1.45]]) { kast(x0, H + 1, z0, x1, H + 1.1, z1, HE); kast(x0, H + .5, z0, x1, H + .58, z1, HE); K.takista(x0, H - .2, z0, x1, H + 1.1, z1); }
      const Z = -7, g = maa(0, Z), y = z => H + (H - g) * (z + 1.5) / (-1.5 - Z), L = Math.hypot(-1.5 - Z, H - g), a = -Math.atan2(H - g, -1.5 - Z);
      K.pind(-.7, Z, .7, -1.5, (x, z) => y(z));
      for (let z = Z + 1; z < -2.5; z++) K.takista(-.7, g - 1, z, .7, y(z) - .25, z + 1);
      for (let i = 0; i < 15; i++) { const z = Z + (i + .5) * (-1.5 - Z) / 15; kast(-.7, y(z) - .1, z - .18, .7, y(z), z + .18, i % 2 ? PU : HE); }
      for (const x of [-.76, .76]) { for (const [dy, t] of [[-.14, .22], [1, .09]]) { const m = K.mesh(new T.BoxGeometry(.09, t, L), M(TU), x, (H + g) / 2 + dy, (Z - 1.5) / 2); m.rotation.x = a; } for (let i = 0; i < 5; i++) { const z0 = Z + i * 1.1, z1 = z0 + 1.1, m = z0 + .55; kast(x - .04, y(m), m - .04, x + .04, y(m) + 1, m + .04, TU); K.takista(x - .07, i == 4 ? g - 1 : y(z0) - .3, z0, x + .07, y(m) + 1.1, z1); } }
      // boardwalk: east from the stair's foot and on northwards
      const laud = (x0, z0, x1, z1) => { const alongX = x1 - x0 > z1 - z0, n = Math.ceil((alongX ? x1 - x0 : z1 - z0) / 2); for (let i = 0; i < n; i++) { const p = q => alongX ? [x0 + (x1 - x0) * q / n, (z0 + z1) / 2] : [(x0 + x1) / 2, z0 + (z1 - z0) * q / n], h0 = maa(...p(i)) + .16, h1 = maa(...p(i + 1)) + .16, [cx, cz] = p(i + .5), l = (alongX ? x1 - x0 : z1 - z0) / n; const m = K.mesh(new T.BoxGeometry(alongX ? l + .04 : 1.4, .09, alongX ? 1.4 : l + .04), M(i % 2 ? PU : HE), cx, (h0 + h1) / 2 - .05, cz); if (alongX) m.rotation.z = Math.atan2(h1 - h0, l); else m.rotation.x = -Math.atan2(h1 - h0, l); const q0 = alongX ? cx - l / 2 : cz - l / 2; K.pind(alongX ? q0 : x0, alongX ? z0 : q0, alongX ? q0 + l : x1, alongX ? z1 : q0 + l, (x, z) => h0 + (h1 - h0) * Math.max(0, Math.min(1, ((alongX ? x : z) - q0) / l))); } };
      laud(-.7, -8.5, 8, -7.1); laud(6.6, -30, 8, -8.5);
      const silt = K.silt('RANNANIIT\nLEHMA EI TOIDA', 1.8, .9, { bg: '#e8e0c8', fg: '#3a4a2a' }); silt.position.set(3, maa(3, -9) + 1.3, -9); kast(2.95, maa(3, -9) - .2, -9.1, 3.05, maa(3, -9) + .9, -9.02, TU); K.takista(2.9, -2, -9.1, 3.1, 3, -9);
      const lehm = (x, z, a, c, laik) => { const y = maa(x, z), q = new T.Group(); q.position.set(x, y, z); q.rotation.y = a; K.g.add(q); K.lahti(q); const osa = (p, w, h, d, col, u, v, t) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), M(col)); m.position.set(u, v, t); p.add(m); return m; }; osa(q, .85, .8, 1.7, c, 0, 1.05, 0); for (const u of [-.3, .3]) for (const t of [-.65, .65]) osa(q, .17, .7, .17, c, u, .35, t); osa(q, .87, .45, .55, laik, 0, 1.2, -.3); osa(q, .87, .3, .35, laik, 0, .85, .45); osa(q, .08, .7, .08, laik, 0, 1, -.9); const pea = new T.Group(); pea.position.set(0, 1.35, .85); q.add(pea); osa(pea, .45, .45, .55, c, 0, 0, .22); osa(pea, .4, .26, .18, 0xe0a0a0, 0, -.1, .56); for (const u of [-.3, .3]) { osa(pea, .2, .09, .1, laik, u, .16, .1); osa(pea, .06, .16, .06, 0xe8e0c8, u * .55, .3, .1); } K.kastR(x, z, a, .5, 1.25, y - .5, y + 1.6, null); return { pea, faas: x, x, z, y }; };
      const lehmad = [lehm(12, -10, -1.3, 0xf0ece0, 0x26221e), lehm(16, -17, .8, 0x8a4a28, 0xf0ece0), lehm(13, -24, 2.6, 0xf0ece0, 0x26221e), lehm(19, -5, -2.4, 0x6a3a22, 0x4a2a18)];
      let aeg = 0; K.tick(dt => { aeg += dt; lehmad.forEach((l, i) => l.pea.rotation.x = .2 + Math.max(0, Math.sin(aeg * .4 + i * 1.9)) * .7); });
      const karjus = K.inimene({ x: 3.6, z: -12, y: maa(3.6, -12), a: .9, nimi: 'karjane Mihkel', pose: 'seisab', jutt: ['neli lehma, iga üks oma arvamusega', 'see pruun on Maasik. ära solva', 'laudteel püsi, muidu astud kooki', 'meri tõuseb, lehm ei liigu'], look: { top: 0x4a5a6a, hair: 0x8a6a3a, age: 52 } });
      const tegu = (id, x, z, yy, label, fn, r = 1.5) => K.tegu({ id, x, z, y: yy, r, label, fn });
      const amm = () => { G().fx?.('baa'); };
      tegu('pai', 7.6, -10, maa(7.6, -10), 'Kutsu lehma', () => { const g = G(), n = o.pai = (o.pai || 0) + 1; amm(); g.say(g.P, ['tule siia, muu-muu', 'MUU', 'ta ei hooli minust'][(n - 1) % 3], 2.2); g.hiljem?.(2, () => g.say(karjus, ['ta mõtleb', 'vastas sulle viisakalt', 'keegi ei hooli'][(n - 1) % 3], 2.2)); if (n == 1) g.add(50, 'rääkisid lehmaga'); }, 2);
      tegu('lehmi', 7.3, -18, maa(7.3, -18), 'Loe lehmi', () => { const g = G(); g.say(g.P, K.pick(['neli. üks vahib', 'neli lehma, null õlut', 'viis. ei, see oli kivi']), 2.4); if (!o.lehmi) { o.lehmi = 1; g.add(60, 'lugesid lehmad üle'); } });
      tegu('lopp', 7.3, -29, maa(7.3, -29), 'Lõpeta matk', () => { const g = G(); g.say(g.P, 'kakskümmend meetrit matkatud. olen läbi', 2.8); if (!o.matk) { o.matk = 1; g.add(90, 'läbisid matkaraja'); } });
      tegu('torn', 0, .4, H, 'Vaata tornist', () => { const g = G(); g.say(g.P, K.pick(['meri, pilliroog, lehmad', 'Pärnu paistab väike', 'siit näeks Opelit, kui otsiks']), 2.4); if (!o.torn) { o.torn = 1; g.add(70, 'ronisid rannaniidu torni'); } });
    },
    kauge(K) { const M = c => K.mat(c); for (const x of [-1.4, 1.4]) for (const z of [-1.4, 1.4]) K.box(x - .1, -.8, z - .1, x + .1, H + 1.1, z + .1, M(TU), false); K.box(-1.5, H - .15, -1.5, 1.5, H, 1.5, M(PU), false); }, tapp: []
  });
}
