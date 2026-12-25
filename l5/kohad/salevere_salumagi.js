// Salevere Salumägi: a limestone cliff facing north in the forest, a shallow cave, the spring at its foot and the devil's lost horn. Frame: +z out from the cliff (north), +x west.
{
  const T = THREE, PI = Math.PI, X0 = -66064, Z0 = 82082;
  Koht({
    id: 'salevere_salumagi', nimi: 'Salevere Salumägi', x: X0, z: Z0, a: PI, r: 34, kaugus: 400, takso: [-66193, 82122, 2.25],
    valis(K) {
      const y0 = World.ground(X0, Z0), maa = (x, z) => World.ground(...K.linna(x, z)) - y0, TOP = 5, B = -28;
      // the top: flat by the edge, then running into the hill behind
      const tipp = (x, z) => { const k = Math.max(0, Math.min(1, (-z - 7) / (-B - 7))); return TOP + (maa(x, B) + .1 - TOP) * k; };
      const kivi = [0xa89a7c, 0xbcb094, 0x8f8570, 0xc6bca0], sammal = 0x5c6e3a, kast = (x, y, z, w, h, d, m, ry = 0) => { const q = K.mesh(new T.BoxGeometry(w, h, d), K.mat(m), x, y, z); q.rotation.y = ry; return q; };
      for (let x = -22; x < 22; x += 4) for (let z = B; z < 0; z += 4) {
        const koobas = x >= -2 && x < 2 && z >= -4, h = Math.min(tipp(x, z), tipp(x + 4, z), tipp(x, z + 4), tipp(x + 4, z + 4)) - .08;
        if (!koobas) K.takista(x, -3, z, x + 4, h, z + 4);
      }
      // the top surface as one sheet of rock and moss
      { const p = [], c = [], C = new T.Color(); for (let x = -22; x < 22; x += 4) for (let z = B; z < 0; z += 3.5) { C.set((x / 4 + z / 3.5 & 1) ? sammal : 0x6b7a42); for (const [a, b] of [[x, z], [x, z + 3.5], [x + 4, z + 3.5], [x, z], [x + 4, z + 3.5], [x + 4, z]]) { p.push(a, tipp(a, b), b); c.push(C.r, C.g, C.b); } }
        const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('color', new T.Float32BufferAttribute(c, 3)); g.computeVertexNormals(); K.mesh(g, K.mat(0xffffff, { vertexColors: true, side: T.DoubleSide })); }
      K.pind(-22, B, 22, 0, tipp);
      // the face: layers of limestone, each a little in or out
      let s = 5; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
      for (let x = -22; x < 22; x += 2) { const koobas = x >= -2 && x < 2, jalg = koobas ? 2.7 : Math.min(maa(x, .5), maa(x + 2, .5)) - 1;
        for (let y = jalg, i = 0; y < TOP - .1; i++) { const h = Math.min(TOP - y, .5 + r() * .8), d = .5 + r() * .7 + (i % 3 == 2 ? .3 : 0); kast(x + 1, y + h / 2, -d / 2 + .15 + r() * .25, 2.05 + r() * .3, h - .05, d, kivi[(r() * 4) | 0], (r() - .5) * .12); y += h; }
        if (r() < .6) kast(x + 1, TOP + .08, -.2, 1.4, .22, .8, sammal); if (!koobas && r() < .5) kast(x + 1 + r() - .5, TOP + .15, -1 - r(), .7 + r(), .3 + r() * .35, .7 + r() * .6, kivi[(r() * 4) | 0], r() * 3);
        if (!koobas && r() < .7) kast(x + 1 + r() - .5, jalg + 1.15, .1 + r() * .35, .5 + r() * .9, .35 + r() * .4, .5 + r() * .6, kivi[(r() * 4) | 0], r() * 3); }
      // the ends of the shelf
      for (const e of [-22, 22]) for (let z = B; z < -.5; z += 3.5) { const base = Math.min(maa(e, z), maa(e, z + 3.5)) - 1, h = tipp(e, z + 3.5); if (h - base > .3) kast(e, (base + h) / 2, z + 1.75, 1 + r() * .6, h - base, 3.6, kivi[(r() * 4) | 0]); }
      // the cave: two sides, a dark back and a slab over the mouth
      for (const e of [-2.15, 2.15]) kast(e, 1, -2.2, .5, 5, 4, kivi[2]);
      kast(0, 1.2, -4.15, 4.6, 5.4, .3, 0x35322c); kast(0, 2.9, -1.9, 4.8, .45, 4.4, kivi[1]); kast(-.3, 3.35, -.1, 3.6, .6, 1.2, kivi[3], .1);
      for (const [x, z, w] of [[-7, 2.2, 1.5], [6.5, 1.8, 1], [11, 3, 1.9], [-14, 2.6, 1.2], [3.6, 4.5, .7]]) { const h = w * .55; kast(x, maa(x, z) + h * .35, z, w, h, w * .8, kivi[(r() * 4) | 0], r() * 3); K.ring(x, z, w * .45, -3, maa(x, z) + h * .7); }
      // the spring with its old offering coins
      const ax = -4.6, az = 2.4, ay = maa(ax, az);
      for (let i = 0; i < 9; i++) { const a = i / 9 * PI * 2; kast(ax + Math.sin(a) * .8, ay + .08, az + Math.cos(a) * .8, .45, .28, .35, kivi[i % 4], a); }
      kast(ax, ay + .12, az, 1.3, .03, 1.3, 0x4a7484); kast(ax + .2, ay + .14, az - .1, .1, .02, .1, 0xc9a03a);
      // the horn
      const sy = maa(8, 2.6); { const q = K.mesh(new T.ConeGeometry(.28, 1.5, 6), K.mat(0x4a4238), 8, sy + .45, 2.6); q.rotation.z = .9; } K.ring(8, 2.6, .4, -3, sy + .8);
      // snakes asleep in a crack
      for (const [x, y] of [[13.2, 1.9], [13.5, 2.05]]) { const q = K.mesh(new T.TorusGeometry(.18, .05, 5, 10, 4.6), K.mat(0x3e3a22), x, maa(13, .5) + y - 1, .55); q.rotation.y = .2; }
      const silt = K.silt('SALEVERE SALUMÄGI', 2.2, .45, { bg: '#5a4128', fg: '#f0e4c0' }), px = 4.8, pz = 4, py = maa(px, pz); silt.position.set(px, py + 1.5, pz); K.g.add(silt); kast(px, py + .7, pz - .08, .14, 1.5, .1, 0x4a3420); kast(px, py + 1.5, pz - .03, 2.2, .45, .04, 0x4a3420); K.ring(px, pz, .15, -3, py + 1.6);
      const G = () => K.G, o = K.o, tegu = (id, x, z, label, fn, rr = 1.6, y = maa(x, z)) => K.tegu({ id, x, z, y, r: rr, label, fn });
      tegu('allikas', ax, az + 1.2, 'Pese silmi allikas', () => { const g = G(); g.say(g.P, K.pick(['jube külm!', 'nüüd näen kaks korda selgemalt', 'vanarahvas ütleb, aitab silmade vastu', 'näen isegi Torja mõtet']), 2.6); if (!o.allikas) { o.allikas = 1; g.add(60, 'pesid silmi ohvriallikas'); } });
      tegu('sarv', 8, 3.8, 'Uuri sarve', () => { const g = G(), n = o.sarv = (o.sarv || 0) + 1; g.say(g.P, ['vanapagana sarv', 'Suur Tõll lõi, sarv lendas siia', 'teine pidavat Saaremaal olema', 'tagasi ei pane, liim on otsas'][(n - 1) % 4], 2.8); if (n == 3) g.add(50, 'kuulasid sarve loo'); });
      tegu('ussid', 12.8, 2, 'Piilu prakku', () => { const g = G(); g.say(g.P, K.pick(['ussid magavad. las magavad', 'tsss, talveuni', 'üks tegi silma lahti. läksime']), 2.6); if (!o.ussid) { o.ussid = 1; g.add(40, 'leidsid ussipesa'); } });
      tegu('huuu', 0, -2.6, 'Hüüa koopasse', () => { const g = G(); g.say(g.P, 'HUUUU!', 1.6); g.hiljem(1.3, () => g.toast('...huuu... uuu... õlu?')); if (!o.koobas) { o.koobas = 1; g.add(80, 'käisid koopas'); } }, 1.8, maa(0, -2.6));
      tegu('serv', 6, -1.6, 'Vaata alla metsa', () => { const g = G(); g.say(g.P, K.pick(['ainult puud. ja meie', 'siin oli kunagi meri', 'pilved lähevad mööda, nii räägitakse']), 2.8); }, 2, TOP);
    }, tapp: []
  });
}
