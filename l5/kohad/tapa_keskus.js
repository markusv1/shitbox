// The small central square of Tapa: paving on the lawn by the shop, a round flower bed with a clock post, benches, lamps and a bread kiosk. Frame: the middle of the square, +z south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  Koht({
    id: 'tapa_keskus', nimi: 'Tapa keskväljak', x: 69900, z: 17120, a: -.55, r: 16, kaugus: 250, takso: [69884, 17121, 2.6],
    valis(K) {
      const W = K.G?.W, c = K.mat, G = () => K.G, o = K.o, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0, B = (x0, y0, z0, x1, y1, z1, m, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(m), s);
      // paving in squares that follow the ground
      { const P = [[], []], N = 10, s = 1.6; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const x = -8 + i * s, z = -8 + j * s, v = (a, b) => [a, maa(a, b) + .07, b], A = v(x, z), Bb = v(x, z + s), C = v(x + s, z + s), D = v(x + s, z); P[(i + j) % 2].push(...A, ...Bb, ...C, ...A, ...C, ...D); }
        P.forEach((p, i) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(p.length / 3 * 2, 2)); g.computeVertexNormals(); K.mesh(g, c(i ? 0xb8ada0 : 0xa0968c)); }); K.pind(-8, -8, 8, 8, (x, z) => maa(x, z) + .07); }
      // the flower bed with the clock in the middle
      { const y = maa(0, 0); K.mesh(new T.CylinderGeometry(1.5, 1.6, .7, 16), c(0x8a877e), 0, y + .05, 0); K.mesh(new T.CylinderGeometry(1.35, 1.35, .06, 16), c(0x5a3a24), 0, y + .42, 0); for (let i = 0; i < 26; i++) { const a = i * 2.4, r = .35 + (i % 5) * .2; K.mesh(new T.SphereGeometry(.1, 6, 4), c([0xd83a4a, 0xf2c12a, 0xf2f0e8, 0x8a5ad0][i % 4]), Math.sin(a) * r, y + .58, Math.cos(a) * r); }
        B(-.07, y, -.07, .07, y + 3.4, .07, 0x22282c); for (const s of [-1, 1]) { const k = K.mesh(new T.CircleGeometry(.36, 16), c(0xf4f0e2), 0, y + 3.6, s * .1); if (s < 0) k.rotation.y = PI; B(-.02, y + 3.6, s * .11 - .005, .02, y + 3.86, s * .11 + .005, 0x20262c); B(-.02, y + 3.58, s * .115 - .005, .2, y + 3.62, s * .115 + .005, 0x20262c); }
        K.mesh(new T.CylinderGeometry(.4, .4, .18, 16), c(0x22282c), 0, y + 3.6, 0).rotation.x = H2; K.ring(0, 0, 1.6, y - 1, y + 2);
        K.tegu({ id: 'kell', x: 0, z: 2.4, y: maa(0, 2.4), r: 1.3, label: 'Vaata kella', fn() { const g = G(); g.say(g.P, K.pick(['rong läks just', 'seier seisab, aeg mitte', 'poe lahtiolekuni küll']), 2.4); } }); }
      // the bread kiosk at the far side, its hatch to the square
      { const z = -6.4, y = maa(0, z) + .07; B(-1.8, y - .8, z - 1.2, 1.8, y + 2.5, z, 0xd8a85a, true); B(-1.2, y + 1, z, 1.2, y + 2.05, z + .03, 0x3a2a1c); B(-1.35, y + .92, z, 1.35, y + 1.02, z + .35, 0x8a6440); K.takista(-1.35, y, z, 1.35, y + 1, z + .35);
        B(-2.1, y + 2.5, z - 1.5, 2.1, y + 2.68, z + .7, 0x8a3a30); for (let i = 0; i < 8; i++) B(-2.1 + i * .525, y + 2.28, z + .66, -2.1 + i * .525 + .5, y + 2.5, z + .7, i % 2 ? 0xf4f0e2 : 0xb8402e);
        for (let i = 0; i < 5; i++) K.mesh(new T.SphereGeometry(.14, 8, 5).scale(1.4, .6, .9), c(0xc8903a), -.9 + i * .45, y + 1.11, z + .2);
        const M = K.tex(512, 96, g => { g.fillStyle = '#f0e6cc'; g.fillRect(0, 0, 512, 96); g.fillStyle = '#5a2a10'; g.font = 'bold 56px Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('SAIA ja PIRUKAS', 256, 52, 490); }); K.mesh(new T.PlaneGeometry(2.4, .42), M, 0, y + 3, z + .1); B(-1.3, y + 2.68, z + .02, 1.3, y + 3.25, z + .08, 0x6a4228);
        const Aino = K.inimene({ x: -.6, z: z + .7, y: maa(-.6, z + .7) + .07, a: 0, pose: 'tootab', nimi: 'saiamüüja Aino', look: { age: 63, female: 1, hair: 0xd8d8d8, top: 0xf0ead8 }, jutt: ['soe sai, just ahjust', 'vorstisaia on ka, Tapa asi', 'võlg on võõra oma'] });
        const osta = (id, x, hind, label, utle) => K.tegu({ id, x, z: z + 1.3, y: maa(x, z + 1.3) + .07, r: 1.1, label: `${label} (${hind} €)`, fn() { const g = G(); if (!g.maksa?.(hind)) return g.say(Aino, 'raha enne', 2.2); g.fx?.('gulp'); g.say(g.P, K.pick(utle), 2.4); o[id] = (o[id] || 0) + 1; if (o[id] == 1) g.add(30, id == 'sai' ? 'ostsid Tapalt saia' : 'sõid Tapa vorstisaia'); } });
        osta('sai', .6, 1, 'Osta saia', ['pehme nagu padi', 'koorik krõbises', 'pool läks kohe']); osta('vorst', 1.8, 2, 'Osta vorstisai', ['vorst oli päris', 'sinep ninas']); }
      // benches and lamps round it
      for (const [x, z, a] of [[-6.6, -2, H2], [-6.6, 2.5, H2], [6.6, -2, -H2], [6.6, 2.5, -H2]]) { const y = maa(x, z) + .07, s = Math.sin(a); B(x - .23, y + .4, z - .9, x + .23, y + .47, z + .9, 0x2f5a3a); B(x - s * .3 - .03, y + .55, z - .9, x - s * .3 + .03, y + .95, z + .9, 0x2f5a3a); for (const d of [-.75, .7]) B(x - .18, y - .3, z + d, x + .18, y + .4, z + d + .06, 0x33363b); K.takista(x - .3, y, z - .9, x + .3, y + .45, z + .9); K.iste(x, z, a, { h: .47, y }); }
      for (const [x, z] of [[-7.4, -7.4], [7.4, -7.4], [-7.4, 7.4], [7.4, 7.4]]) { const y = maa(x, z); B(x - .06, y - .4, z - .06, x + .06, y + 3.4, z + .06, 0x2c3438, true); K.mesh(new T.SphereGeometry(.22, 8, 6), c(0xfff0c8, { emissive: 0x6a5a30 }), x, y + 3.55, z); }
      K.inimene({ x: -6.6, z: 2.5, y: maa(-6.6, 2.5) + .07, a: H2, pose: 'istub', nimi: 'Toivo', look: { age: 74, hair: 0xc8c8c8, top: 0x5a4a30 }, jutt: ['siin on linna kõige parem pink', 'Tapal tuul käib ringiga', 'vedurijuht olin, nüüd istun'] });
    }
  });
}
