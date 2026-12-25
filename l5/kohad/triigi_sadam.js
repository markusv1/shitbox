// Triigi sadam on Saaremaa: the quay towards Hiiumaa with a waiting shelter, bollards, a timetable and a coffee machine; one waits, the ferry is not ridden here. Frame: +x east, +z south; Hiiumaa lies to the north.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X = -116535, Z = 92640, TUME = 0x2c3238, VA = 0xeceee8, SI = 0x2f5f8a;
  Koht({
    id: 'triigi_sadam', nimi: 'Triigi sadam', x: X, z: Z, a: 0, r: 40, kaugus: 600, takso: [-116652, 92680, H2],
    valis(K) {
      const P = LAAS_K.pliiats(K), o = K.o, G = () => K.G, y0 = K.raam.y, pind = (x, z) => World.ground(X + x, Z + z), maa = (x, z) => Math.max(pind(x, z), 1.3) - y0; // 1.3: the paved quay the engine lays over the lower ground
      // the shelter, open to the sea in the north
      const y = maa(0, 3);
      P.kast(SI, -3, y, 4, 3, y + 2.4, 4.15); for (const x of [-3, 2.88]) { P.kast(SI, x, y, 2.4, x + .12, y + .9, 4); P.kast(SI, x, y, 2.4, x + .12, y + 2.4, 2.52); K.takista(x, y - 1, 2.4, x + .12, y + 2.4, 4.15); }
      P.kast(VA, -3.3, y + 2.4, 1.9, 3.3, y + 2.55, 4.4); K.takista(-3, y - 1, 4, 3, y + 2.4, 4.15);
      for (const x of [-1.5, .4]) { K.asi('pink', x, 3.55, PI, { y, w: 1.7 }); K.iste(x, 3.55, PI, { h: .45, y }); }
      { const s = K.silt('TRIIGI → SÕRU\npraam tuleb, kui tuleb', 2.6, .8, { bg: '#f1ebda', fg: '#1f3a5a' }); s.position.set(0, y + 1.75, 3.98); s.rotation.y = PI; K.g.add(s); }
      { const s = K.silt('TRIIGI SADAM', 3, .6, { bg: '#1f5c96', fg: '#ffffff' }); s.position.set(0, y + 2.9, 1.92); s.rotation.y = PI; K.g.add(s); }
      // bollards and a lifebuoy along the quay
      for (const [x, z] of [[-8, -7], [10, -4], [11.5, 2], [11.5, 8]]) { const g = maa(x, z); P.toru(TUME, x, g - .2, z, .22, .18, .65, 8); P.toru(TUME, x, g + .45, z, .3, .3, .12, 8); K.ring(x, z, .3, g - 1, g + .6); }
      { const g = maa(7, -3); P.kast(TUME, 6.95, g - .2, -3.05, 7.05, g + 1.3, -2.95); K.mesh(new T.TorusGeometry(.33, .09, 6, 14), K.mat(0xe0502c), 7, g + 1.25, -3.08); }
      // the coffee machine
      const ax = 4.4, az = 3.6, ay = maa(ax, az); P.kast(0x8a2a24, ax - .45, ay, az - .35, ax + .45, ay + 1.85, az + .35); P.kast(TUME, ax - .25, ay + .8, az - .37, ax + .25, ay + 1.2, az - .34); K.takista(ax - .45, ay - 1, az - .35, ax + .45, ay + 1.85, az + .35);
      { const s = K.silt('KOHV 1 €', .8, .25, { bg: '#f1ebda', fg: '#5a1a10' }); s.position.set(ax, ay + 1.55, az - .37); s.rotation.y = PI; K.g.add(s); }
      // Hiiumaa as a low dark strip on the horizon, and gulls
      for (let i = 0; i < 9; i++) P.kast(i % 2 ? 0x3c5848 : 0x46624e, -90 + i * 20, -y0 - .5, -230 - (i % 3) * 4, -68 + i * 20, -y0 + 3 + (i % 3) * 1.6, -226 - (i % 3) * 4);
      for (let i = 0; i < 70; i++) P.toru(i % 3 ? 0x34503e : 0x40604a, -88 + i * 2.5, -y0 + 1 + (i % 5) * .4, -229 - (i % 3) * 4, 2.2, 0, 2 + (i * 7 % 5) * .6, 5);
      const kajakad = LAAS_L.parv(K, 3, 0xf4f4f0, 0xb8bcc0, .8); K.tick((dt, t) => { const a = t * .4; kajakad.position.set(4 + Math.sin(a) * 12, 7 + Math.sin(t) * .5, -14 + Math.cos(a) * 8); kajakad.rotation.set(0, a + H2, Math.sin(t * 2.5) * .2); });
      P.lopp();
      const mees = K.inimene({ x: -5.5, z: -2, y: maa(-5.5, -2), a: PI, nimi: 'sadamavaht Heino', pose: 'seisab', jutt: ['Sõru on seal. umbes', 'graafik on soovituslik', 'tuulega ei sõida, tuuleta ka mõtleb', 'oota pingil, seal ei pritsi'], look: { top: 0xe89030, hair: 0x8a8a8a, age: 59 } });
      K.tegu({ id: 'oota', x: 1.8, z: 1.4, y: maa(1.8, 1.4), r: 1.6, label: 'Oota praami', fn: () => { const g = G(), n = o.oota = (o.oota || 0) + 1; g.say(mees, ['viis minutit veel', 'juba paistab. ei, see oli luik', 'homme kindlasti', 'mootor puhkab'][(n - 1) % 4], 2.8); if (n == 3) { g.say(g.P, 'ma elan siin nüüd', 2.4); g.add(60, 'ootasid Triigis praami'); } } });
      K.tegu({ id: 'kohv', x: ax, z: az - 1.1, y: maa(ax, az - 1.1), r: 1.1, label: 'Võta kohv, 1 €', fn: () => { const g = G(); if (!g.maksa(1)) return g.say(g.P, 'isegi münti pole', 2); g.item.laas_kohv ||= { n: 'automaadikohv', joob: 0, make: () => new T.Mesh(new T.CylinderGeometry(.045, .032, .11, 8), K.mat(0xe8e0d0)) }; g.drink('laas_kohv'); g.say(g.P, K.pick(['maitseb nagu sadam', 'kuum ja pruun, rohkem ei tea']), 2.4); if (!o.kohv) { o.kohv = 1; g.add(20, 'jõid sadamakohvi'); } } });
      LAAS_L.binokkel(K, { id: 'hiiu', x: -7, z: 0, y: maa(-7, 0), a: PI, siht: () => [-6, 2 - y0, -200], kaugus: 60, read: ['Hiiumaa. täitsa olemas', 'keegi lehvitab. või kuivatab pesu', 'praami ei ole'], punktid: 30, tekst: 'piilusid Hiiumaad' });
    }
  });
}
