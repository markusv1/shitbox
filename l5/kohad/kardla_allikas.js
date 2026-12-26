// Kärdla artesian springs and the Nuutri river: a stone trough where the water runs by itself, an information board, a little arched footbridge over the river. Frame: world axes, +z towards the river.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, KIVI = 0x9a9486, PUIT = 0x8a5c34;
  Koht({
    id: 'kardla_allikas', nimi: 'Kärdla arteesia allikad ja Nuutri jõgi', x: -114912, z: 47516, a: 0, r: 26, kaugus: 350, etak: [], takso: [-114905, 47516, -H2], tapp: [],
    valis(K) {
      const { B, silt, ytle, korra, maa, toru } = LaasKardla(K), o = K.o;
      // the spring: a round stone trough and a pipe that never stops
      const X = 12, Z = -8, y = maa(X, Z);
      toru(X, y - .4, Z, 1.2, 1.2, .9, KIVI, 12); toru(X, y + .5, Z, 1, 1, .03, 0x4a9ac8, 12); K.ring(X, Z, 1.2, y - 1, y + 1);
      toru(X, y + .5, Z - .8, .09, .09, .8, 0x6a5a4a); B(X - .06, y + 1.22, Z - .8, X + .06, y + 1.34, Z - .35, 0x6a5a4a);
      const juga = K.mesh(new T.CylinderGeometry(.035, .05, .75, 6), K.mat(0xbfe4f4, { emissive: 0x2a5a6a }), X, y + .9, Z - .36); K.lahti(juga); K.tick((dt, t) => { juga.scale.x = juga.scale.z = 1 + Math.sin(t * 9) * .18; });
      for (let i = 0; i < 14; i++) { const a = i / 14 * PI * 2; toru(X + Math.sin(a) * 1.35, y - .1, Z + Math.cos(a) * 1.35, .22, .1, .24, i % 3 ? 0x8a8478 : 0x6f8448, 5); }
      K.tegu({ id: 'joo', x: X, z: Z + 1.9, y, r: 1.4, label: 'Joo allikavett', fn: () => { K.G.fx('gulp'); ytle('joo', ['külm. hambad valutavad', 'tuleb ise maa seest, pumpa pole', 'maitseb nagu päris vesi', 'pea läks selgeks']); K.G.varu.elu?.lahe(6); korra('joo', 30, 'jõid Kärdla allikast'); } });
      const s = silt('ARTEESIAKAEVUD\nvesi tuleb ise üles', 1.5, .7, X - 2.4, y + 1.2, Z + .06, 0, { bg: '#2e4a3a' }); s.scale.x = 1; B(X - 3.05, y - .3, Z - .04, X - 2.95, y + .9, Z + .04, 0x5a4632); B(X - 1.85, y - .3, Z - .04, X - 1.75, y + .9, Z + .04, 0x5a4632); K.takista(X - 3.2, y - 1, Z - .1, X - 1.6, y + 1.6, Z + .1);
      K.asi('laas_pink', X + 3, Z, -H2, { y: maa(X + 3, Z) });
      const memm = K.inimene({ x: X - 1.9, z: Z + 1.6, y: maa(X - 1.9, Z + 1.6), a: .9, nimi: 'memm Leida', jutt: ['tulen siit vett võtma, kraanivesi on mandri moodi', 'kaev jookseb ööd ja päevad', 'jõgi on Nuutri, mitte Nurtsi', 'pudel kaasa v'], look: { top: 0x7a3a4a, hair: 0xd0ccc4, age: 74, woman: true } });
      // the footbridge: a low wooden arch
      const bx = -10, z0 = 3.6, z1 = 17.4, y0 = maa(bx, z0), y1 = maa(bx, z1), korg = q => y0 + (y1 - y0) * q + Math.min(1, q / .3, (1 - q) / .3) * 1.2, N = 20;
      K.pind(bx - .9, z0, bx + .9, z1, (x, z) => korg(Math.max(0, Math.min(1, (z - z0) / (z1 - z0)))) + .06);
      for (let i = 0; i < N; i++) { const a = z0 + (z1 - z0) * i / N, b = z0 + (z1 - z0) * (i + 1) / N, h = korg((i + .5) / N);
        B(bx - .95, h - .1, a, bx + .95, h + .06, b - .03, i % 2 ? PUIT : 0x7a5030);
        for (const s2 of [-1, 1]) { B(bx + s2 * .95 - .05, h - .3, a, bx + s2 * .95 + .05, h + 1, a + .1, 0x5a3a22); B(bx + s2 * .95 - .05, h + .9, a, bx + s2 * .95 + .05, h + 1, b, 0x5a3a22); K.takista(bx + s2 * .95 - .07, h - .5, a, bx + s2 * .95 + .07, h + 1, b); } }
      K.tegu({ id: 'vesi', x: bx, z: (z0 + z1) / 2, y: korg(.5), r: 1.6, label: 'Vaata jõkke', fn: () => ytle('vesi', ['pruun ja kiire', 'kala ei näe. kala näeb sind', 'üks kumm ujus mööda', 'mere poole läheb, nagu kõik siin']) });
    }
  });
}
