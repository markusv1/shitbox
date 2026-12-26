// Karula Maarja church at Lüllemäe: the small white church made of the old parsonage granary, and beside it the fieldstone ruins of the medieval church. Frame: the middle of the new church, +z south-southeast.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  Koht({
    id: 'lyllemae_kirik', nimi: 'Karula kirik Lüllemäel', x: 99525, z: 184392, a: .484, r: 75, kaugus: 700, etak: [367480, 377786], takso: [99522, 184377, 2.06], tapp: [],
    kauge(K) { const c = K.mat; K.box(-12, 0, -4.7, 12, 4, 5, c(0xf0ece0), false); K.box(-12.4, 4, -3, 12.4, 7.4, 3.3, c(0x8a3a2a), false); K.box(-12, 4, -1.8, -8.4, 10, 1.8, c(0xf0ece0), false); K.mesh(new T.ConeGeometry(2.6, 4, 4), c(0x8a3a2a), -10.2, 12, 0).rotation.y = PI / 4; },
    valis(K) {
      const { M, G, maa, B, katus, aken, silt, tegu, heli, pink, puu } = LounaR3k(K), VA = 0xf4f2ea, KA = 0x8a3a2a, KV = 0x8a847a;
      const y = maa(0, 0), f = Math.max(y, maa(0, 6)) + .14;
      B(-12.35, y - 4, -4.8, 12, f, 5.2, KV); B(-12.25, f, -4.7, 11.9, y + 3.9, 5.1, VA); K.takista(-12.25, y - 4, -4.7, 11.9, y + 3.9, 5.1);
      katus(-12.25, -4.7, 11.9, 5.1, y + 3.9, 4.4, KA, VA, .45);
      for (const x of [-9, -5.6, 3.4, 6.8, 9.8]) aken(x, 5.1, f + .9, 1, 1.8, 0, { kaar: 1, ra: 0xc8c0ac });
      for (const x of [-9, -5.2, -1.4, 2.4, 6.2, 9.6]) aken(x, -4.7, f + .9, 1, 1.8, PI, { kaar: 1, ra: 0xc8c0ac });
      for (const [x, a] of [[-12.25, -H2], [11.9, H2]]) for (const z of [-2.2, 2.6]) aken(x, z, f + .9, 1, 1.8, a, { kaar: 1, ra: 0xc8c0ac });
      B(-12, y + 3.9, -1.7, -8.6, y + 9.4, 1.9, VA); B(-12.15, y + 9.2, -1.85, -8.45, y + 9.45, 2.05, KV);
      for (const [x, z, a] of [[-12.01, .1, -H2], [-8.59, .1, H2], [-10.3, -1.71, PI], [-10.3, 1.91, 0]]) aken(x, z, y + 7.6, .8, .8, a, { kaar: 1, kl: 0x2a2a28, ra: 0xc8c0ac });
      K.mesh(new T.ConeGeometry(2.6, 4.2, 4), M(KA), -10.3, y + 11.55, .1).rotation.y = PI / 4; K.mesh(K.sph(.2, 8, 6), M(0xd8b040), -10.3, y + 13.75, .1); B(-10.34, y + 13.8, .06, -10.26, y + 15, .14, 0x26282c); B(-10.75, y + 14.5, .06, -9.85, y + 14.58, .14, 0x26282c);
      B(-1.2, f, 5.1, .6, f + 2.5, 5.16, 0xc8c0ac); B(-1.05, f, 5.14, .45, f + 2.35, 5.2, 0x5a3a26); B(-.32, f, 5.2, -.28, f + 2.35, 5.22, 0x2a1a10); B(-.36, f + 2.7, 5.12, -.24, f + 3.45, 5.16, 0x26282c); B(-.6, f + 3.15, 5.12, 0, f + 3.25, 5.16, 0x26282c);
      { const g = maa(-.3, 6.6); B(-1.6, g - 1, 5.1, 1, f, 5.9, KV); K.pind(-1.6, 5.1, 1, 5.9, f); if (f - g > .42) { B(-1.4, g - 1, 5.9, .8, (f + g) / 2, 6.35, KV); K.pind(-1.4, 5.9, .8, 6.35, (f + g) / 2); } }
      silt('KARULA MAARJA KIRIK', 3, .36, 3.4 - 1.7, f + 3.1, 5.15, 0, '#f4f2ea', '#3a2a20');
      tegu('uks', -.3, 5.8, f, 'Koputa kirikuuksele', ['lukus. pühapäeval lahti', 'vaikus. mõistlik', 'kunagi oli siin vili. nüüd vaim'], 20, 'koputasid Lüllemäe kirikule', () => heli('sammud'));
      tegu('torn_', -10.3, 7.5, maa(-10.3, 7.5), 'Vaata torni', ['väike torn, suur rist', 'kell on seal sees. kuulsin', 'valge nagu pestud'], 20, 'vaatasid Lüllemäe torni', 0, 1.6);
      pink(4, 8.5, 0); pink(7.5, 8.5, 0);
      const P = [[-67.5, 20.5], [-66.9, 3.2], [-47.9, 4], [-47.7, 7.7], [-36, 8.2], [-36.5, 19], [-48.2, 18.2], [-48.4, 21.2]];
      for (let i = 0; i < P.length; i++) { const [ax, az] = P[i], [bx, bz] = P[(i + 1) % P.length], dx = bx - ax, dz = bz - az, L = Math.hypot(dx, dz), a = Math.atan2(-dz, dx), n = Math.max(1, Math.round(L / 1.15)), w = L / n;
        for (let j = 0; j < n; j++) { const t = (j + .5) / n, x = ax + dx * t, z = az + dz * t, g = maa(x, z);
          if (i == 0 && Math.abs(t - .5) * L < 1.3) { K.kastR(x, z, a, w / 2 + .03, .55, g + 2.9, g + 4.2 + (j % 2) * .4, M(0x8e877b), false); continue; }
          const aken_ = L > 8 && j % 4 == 2, h = 2.4 + ((i * 7 + j * 5) % 9) * .34 + (i == 0 ? 1.6 : 0);
          if (aken_) { K.kastR(x, z, a, w / 2 + .03, .55, g - 1, g + 1.2, M(0x8e877b), true); K.kastR(x, z, a, w / 2 + .03, .55, g + 3.1, g + Math.max(3.5, h), M(0x827b70), false); K.kastR(x, z, a, w / 2 + .03, .6, g + 2.9, g + 3.1, M(0x9a5a44), false); K.kastR(x, z, a, w / 2 - .06, .12, g + 1.2, g + 2.9, M(0x2a2a28), true); }
          else K.kastR(x, z, a, w / 2 + .03, .55, g - 1, g + h, M((i + j) % 3 ? 0x8e877b : 0x7c766c), true);
          for (let k = 0; k < 3; k++) for (const s of [-1, 1]) { const u = (k * .37 + j * .21) % 1 - .5, q = x + dx / L * u * w * .7 + Math.sin(a) * s * .56, r = z + dz / L * u * w * .7 + Math.cos(a) * s * .56; if (!aken_ || k == 0) K.kastR(q, r, a, .2, .03, g + .25 + k * .6, g + .55 + k * .6, M((k + j) % 2 ? 0xa49c8e : 0x6c675e), false); }
        } }
      const vy = maa(-70, 12);
      silt('1318 · VAREMED', 1.6, .3, -70.2, vy + 1.3, 14.5, -H2, '#e8e0c4', '#3a2a20'); B(-70.2, vy - .5, 14.44, -70.14, vy + 1.15, 14.56, 0x5a4030);
      const vaata = (id, x, z, label, line, p, tegi) => K.tegu({ id, x, z, y: maa(x, z), r: 1.5, label, fn: () => { const g = G(); g.say(g.P, line, 2.8); if (!K.o[id]) { K.o[id] = 1; g.add(p, tegi); } } });
      vaata('vare', -69.5, 11.5, 'Vaata varemeid', 'müürid seisavad siiani. vaikselt', 20, 'seisid vana Karula kiriku varemetes');
      vaata('loe', -70.5, 16, 'Loe tahvlit', 'põles 1944. aasta augustis', 10, 'lugesid varemete tahvlit');
      vaata('kuunal', -40, 13.5, 'Seisa vaikides', 'siin lauldi mitusada aastat', 10, 'olid hetke vait');
      const h = K.inimene({ x: 2.4, z: 7.2, y: maa(2.4, 7.2), a: -.3, nimi: 'kirikuvanem Endel', pose: 'seisab', jutt: ['see maja oli pastoraadi ait', 'vana kirik on sealpool, müürid alles', 'pühapäeval tule, pink ei hammusta', 'aknamaali tegi päris kunstnik'], look: { top: 0x3a3a42, hair: 0xc8c4bc, age: 71 } });
      for (const [x, z] of [[-18, -10], [-22, 14], [15, -11], [18, 9], [-30, -4], [-74, 0], [-72, 26], [-42, 28], [-30, 24], [10, 16]]) puu(x, z, 7 + Math.abs(x % 4));
    }
  });
}
