// Sinimäe mälestusväli on the slope of the three Blue Hills: the tall steel cross with a burst at its heart, granite stones, the old Vaivara graves, candles and flowers. A quiet place. Frame: the cross, +z out to the west, +x south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, OX = 177206, OZ = -187;
  const TE = 0x5a5e62, TE2 = 0x44484c, GR = 0x8e8a86, GR2 = 0x6e6a68, VA = 0xc8c2b6, KR = 0xb4ab98;
  Koht({
    id: 'sinimae_malestusvali', nimi: 'Sinimäe mälestusväli', x: OX, z: OZ, a: -H2, r: 45, kaugus: 700, takso: [177150, -114, 2.4],
    kauge(K) { const m = K.mat(TE); K.box(-.3, 0, -.2, .3, 12, .2, m, false); K.box(-2.8, 8.4, -.2, 2.8, 9, .2, m, false); },
    valis(K) {
      const P = KLINT.pliiats(K), G = () => K.G, o = K.o, maa = (x, z) => World.ground(...K.linna(x, z)) - K.raam.y;
      const vaikselt = (t, s = 3) => G().say(G().P, t, s), hiljem = (s, f) => G().hiljem?.(s, f);
      const silt = (t, w, h, x, y, z, a = 0, bg = '#4e4c4a') => { const m = K.silt(t, w, h, { bg, fg: '#e8e4da', font: 'serif' }); m.position.set(x, y, z); m.rotation.y = a; return m; };
      const plaat = (x, z, w, h, t, a = 0, c = GR) => { const y = maa(x, z), s = Math.sin(a), k = Math.cos(a); K.kastR(x, z, a, w / 2 + .12, .24, y - .4, y + .18, K.mat(GR2)); K.kastR(x, z, a, w / 2, .12, y, y + h, K.mat(c)); silt(t, w - .16, Math.min(h - .3, w * .5), x + s * .135, y + h * .6, z + k * .135, a); };
      const q = (r, a, up) => { const x = Math.sin(a) * r, z = Math.cos(a) * r; return [x, maa(x, z) + up, z]; };
      for (let r = 0; r < 4; r++) for (let i = 0; i < 24; i++) { const a = i / 24 * PI * 2, b = (i + 1) / 24 * PI * 2, r0 = r * 1.2, r1 = r0 + 1.2; P.nel((i + r) % 2 ? 0x9a948a : 0xa29c92, q(r0, a, .07), q(r1, a, .07), q(r1, b, .07), q(r0, b, .07)); }
      for (let z = 4.8; z < 34; z += 1.6) { const h = (x, z) => [x, maa(x, z) + .08, z]; P.nel(KR, h(-1.4, z), h(-1.4, z + 1.6), h(1.4, z + 1.6), h(1.4, z)); }
      const y = maa(0, 0);
      P.kast(GR2, -1.1, y - .5, -1.1, 1.1, y + .45, 1.1); K.takista(-1.1, y - 1, -1.1, 1.1, y + .45, 1.1);
      P.kast(TE, -.32, y + .45, -.18, .32, y + 12, .18); K.takista(-.32, y, -.18, .32, y + 12, .18);
      P.kast(TE, -2.9, y + 8.3, -.17, 2.9, y + 8.95, .17);
      const cy = y + 8.62;
      for (let i = 0; i < 24; i++) { const a = i / 24 * PI * 2, b = (i + 1) / 24 * PI * 2; P.latt(TE, [Math.sin(a) * 2.1, cy + Math.cos(a) * 2.1, 0], [Math.sin(b) * 2.1, cy + Math.cos(b) * 2.1, 0], .14); }
      for (let i = 0; i < 16; i++) { const a = i / 16 * PI * 2 + .2, L = .9 + (i * 7 % 5) * .22, d = (i % 3 - 1) * .35; P.latt(i % 2 ? TE2 : 0x6a5a4a, [0, cy, 0], [Math.sin(a) * L, cy + Math.cos(a) * L, d], .045 + (i % 2) * .03); }
      plaat(-5.5, -4.2, 1.9, 1.7, '1944\nLANGENUTELE', .7); plaat(-2.6, -6.2, 1.9, 1.5, 'PUHAKE\nRAHUS', .3); plaat(2.6, -6.2, 1.9, 1.5, 'MÄLESTAME', -.3); plaat(5.5, -4.2, 1.9, 1.7, 'KOLM MÄGE\n1944', -.7);
      for (let i = 0; i < 4; i++) for (let j = 0; j < 5; j++) { const x = 10 + i * 2.4 + (j % 2) * .3, z = -6 + j * 2.6, h = maa(x, z), hh = .85 + (i * 3 + j) % 3 * .12, c = (i + j) % 3 ? VA : GR; P.kast(c, x - .07, h - .2, z - .06, x + .07, h + hh, z + .06); P.kast(c, x - .27, h + hh * .6, z - .065, x + .27, h + hh * .6 + .12, z + .065); K.ring(x, z, .22, h - 1, h + 1); }
      plaat(10, 8, 2, 1.3, 'VANA VAIVARA\nKALMISTU', 0);
      for (let z = -9; z > -19; z -= 1.3) { const h = maa(-9, z); P.kast(GR2, -9.3, h - .3, z - .55, -8.7, h + .45, z + .55); K.takista(-9.3, h - 1, z - .55, -8.7, h + .45, z + .55); }
      { const x = -2.8, z = 19, h = maa(x, z); for (const d of [-1.1, 1.1]) P.latt(TE2, [x + d, h - .3, z], [x + d, h + 2, z], .06); P.kast(TE2, x - 1.2, h + .7, z - .07, x + 1.2, h + 2.05, z + .02); silt('SINIMÄED 1944\nsiin langes\nväga palju inimesi', 2.25, 1.2, x, h + 1.38, z + .03); K.takista(x - 1.2, h - 1, z - .1, x + 1.2, h + 2, z + .05);
        K.tegu({ id: 'tahvel', x, z: z + 1.3, y: maa(x, z + 1.3), r: 1.5, label: 'Loe tahvlit', fn: () => vaikselt('kolm mäge. üks suvi') }); }
      const leek = K.mat(0xffc050, { emissive: 0xff9020 }), kuunal = (x, z, up) => { const h = maa(x, z) + up; P.toru(0xb03028, x, h, z, .07, .07, .16, 7); return h + .2; };
      const tuled = K.lahti(new T.InstancedMesh(new T.SphereGeometry(.035, 6, 4), leek, 12)), M4 = new T.Matrix4(); K.g.add(tuled);
      for (let i = 0; i < 12; i++) { const x = -1.6 + i % 6 * .64, z = 1.8 + Math.floor(i / 6) * .35; tuled.setMatrixAt(i, M4.makeScale(1, 1.7, 1).setPosition(x, kuunal(x, z, .07), z)); }
      tuled.count = o.kuunlad || 0;
      K.tegu({ id: 'kuunal', x: 0, z: 3, y: maa(0, 3), r: 1.8, label: 'Süüta küünal', fn: () => { const n = o.kuunlad || 0; if (n >= 12) return vaikselt('küünlad põlevad'); o.kuunlad = tuled.count = n + 1; vaikselt('puhka rahus'); } });
      const lilled = new T.Group(); K.lahti(lilled); K.g.add(lilled);
      { const L = KLINT.pliiats({ mat: K.mat, mesh: (g, m) => K.mesh(g, m, 0, 0, 0, lilled) }), h = y + .48; for (let i = 0; i < 9; i++) { const x = -.6 + i * .15, z = .9 + (i % 3) * .06, x1 = x + (i - 4) * .03; L.latt(0x3a6a34, [x, h, z - .2], [x1, h, z + .2], .014); L.toru(i % 3 ? 0xf2efe8 : 0xb8202a, x1, h - .03, z + .24, .07, 0, .11, 6); } L.lopp(); lilled.visible = !!o.lilled; }
      K.tegu({ id: 'lilled', x: 1.9, z: 1.2, y: maa(1.9, 1.2), r: 1.4, label: 'Aseta lilled', fn: () => { if (o.lilled) return vaikselt('lilled on siin'); o.lilled = 1; lilled.visible = true; vaikselt('need on teile'); } });
      K.tegu({ id: 'seisa', x: 0, z: 7, y: maa(0, 7), r: 2.2, label: 'Seisa vaikselt', fn: () => { vaikselt('...', 3); hiljem(3.4, () => vaikselt('hoiame rahu')); G().varu?.elu?.lahe?.(20); } });
      K.tegu({ id: 'kivi', x: -4.4, z: -2.8, y: maa(-4.4, -2.8), r: 1.8, label: 'Loe kivi', fn: () => vaikselt('keegi ootas neid koju') });
      K.tegu({ id: 'haud', x: 9, z: 5, y: maa(9, 5), r: 2, label: 'Vaata haudu', fn: () => vaikselt('vanad haavad, vana kirik') });
      for (const [x, z, a] of [[-6, 7, H2], [6, 9, -H2]]) { const h = maa(x, z); const d = Math.sin(a), b = x - d * .24; P.kast(0x6a4a30, x - .22, h + .4, z - .85, x + .22, h + .47, z + .85); P.kast(0x6a4a30, b - .03, h + .62, z - .85, b + .03, h + .95, z + .85); for (const e of [-.7, .7]) { P.kast(TE2, x - .2, h - .2, z + e - .04, x + .2, h + .4, z + e + .04); P.kast(TE2, b - .03, h + .47, z + e - .04, b + .03, h + .62, z + e + .04); } K.takista(x - .3, h - 1, z - .9, x + .3, h + 1, z + .9); }
      for (const [x, z, h] of [[-12, 4, 9], [-13, -5, 11], [-6, -13, 10], [5, -14, 12], [13, -10, 9], [21, -3, 10]]) { P.mand(x, maa(x, z), z, h); K.ring(x, z, .3, maa(x, z) - 1, maa(x, z) + 3); }
      K.inimene({ x: -3.4, z: 5.5, y: maa(-3.4, 5.5), a: 2.4, nimi: 'kalmuhoidja Leida', pose: 'seisab', jutt: ['siin räägime tasa', 'küünlad on kivi ees', 'hoia neid meeles', 'aitäh, et tulite'], look: { top: 0x3a3a44, hair: 0xc8c4bc, female: true, age: 71 } });
      P.lopp();
    }
  });
}
