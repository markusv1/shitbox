// Taebla alevik: the village shop with an ice cream freezer and a bench by its wall, and the old station's name board, the line to Haapsalu long gone. Frame: the shop door, +z out of it.
{
  const T = THREE, PI = Math.PI;
  Koht({
    id: 'taebla_keskus', nimi: 'Taebla alevik', x: -56732.1, z: 52722, a: 5.7247, r: 25, kaugus: 300, takso: [-56733, 52721, -2.21],
    valis(K) {
      const P = LAAS_K.pliiats(K), G = () => K.G, o = K.o, VA = 0xeef0ee, PU = 0x8a6038, TU = 0x3c2a1c;
      // the freezer under a striped umbrella
      P.kast(VA, 3.3, -.1, -2.95, 5.1, .9, -2.3); P.kast(0x9fd0e0, 3.4, .9, -2.88, 5, .94, -2.37); P.kast(0x2a6a9a, 3.3, .45, -2.3, 5.1, .7, -2.28); K.takista(3.3, -1, -2.95, 5.1, 1, -2.3);
      P.toru(0x8a8a8e, 5.3, 0, -2.7, .04, .04, 2.4, 6); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2, b = (i + 1) / 8 * PI * 2; P.kolm(i % 2 ? 0xd8503c : VA, [5.3, 2.75, -2.7], [5.3 + Math.sin(a) * 1.3, 2.2, -2.7 + Math.cos(a) * 1.3], [5.3 + Math.sin(b) * 1.3, 2.2, -2.7 + Math.cos(b) * 1.3], [0, 1, 0]); }
      // the bench
      P.kast(PU, -5.6, .42, -2.9, -3.8, .48, -2.45); P.kast(PU, -5.6, .6, -2.95, -3.8, .95, -2.88); for (const x of [-5.45, -3.95]) P.kast(TU, x - .06, -.1, -2.9, x + .06, .42, -2.5); K.takista(-5.6, -1, -2.95, -3.8, .5, -2.45); K.iste(-4.7, -2.62, 0, { h: .48 });
      // the station board and a piece of old rail
      for (const x of [-7.8, -5.6]) P.toru(TU, x, -.2, 1.6, .07, .07, 2.2, 6); K.takista(-7.9, -1, 1.5, -5.5, 2, 1.7);
      const silt = K.tex(256, 128, g => { g.fillStyle = '#f2eede'; g.fillRect(0, 0, 256, 128); g.fillStyle = '#1d2a3a'; g.textAlign = 'center'; g.font = 'bold 56px Georgia,serif'; g.fillText('TAEBLA', 128, 62); g.font = '22px Georgia,serif'; g.fillText('siit sõitis rong Haapsallu', 128, 104); });
      for (const [z, a] of [[1.68, 0], [1.52, PI]]) K.mesh(new T.PlaneGeometry(2.2, 1.1), silt, -6.7, 1.55, z).rotation.y = a;
      for (let i = 0; i < 5; i++) P.kast(TU, -8 + i * .6, -.05, 2.2, -7.75 + i * .6, .06, 3.2); for (const z of [2.4, 3]) P.kast(0x6a5a50, -8.1, .06, z - .03, -5.2, .15, z + .03);
      P.lopp();
      const mees = K.inimene({ x: 6.2, z: -2.5, a: -.4, nimi: 'poemüüja Tiiu', pose: 'seisab', jutt: ['jäätis on, sooja ei ole', 'rong enam ei käi, buss käib', 'vanasti oodati siin rongi, nüüd kassajärjekorda', 'Haapsallu on kiviga visata, suure kiviga', 'võta vahvli oma, see on parim'], look: { top: 0x8a2430, hair: 0x6a4a2a, age: 49, female: 1 } });
      K.tegu({ id: 'jaatis', x: 4.2, z: -1.6, r: 1.4, label: 'Osta jäätis, 2 €', fn: () => { const g = G(); if (!g.maksa(2)) return g.say(mees, 'kaks euri, kallis', 2.2); g.fx?.('cash'); g.item.jaatis ||= { n: 'jäätis', sook: 1, make() { const t = new T.Group(); const c = World.mesh(new T.ConeGeometry(.045, .16, 8), K.mat(0xc8903a), 0, .08, 0, t); c.rotation.x = PI; World.mesh(new T.SphereGeometry(.055, 8, 6), K.mat(0xf6e8c8), 0, .18, 0, t); return t; } }; g.take('jaatis'); g.say(mees, K.pick(['palun, hoia püsti', 'head isu', 'ära bussi maha jäta']), 2.2); if (!o.jaatis) { o.jaatis = 1; g.add(40, 'sõid Taeblas jäätist'); } } });
      K.tegu({ id: 'rong', x: -6.7, z: .5, r: 1.5, label: 'Oota rongi', fn: () => { const g = G(), n = o.rong = (o.rong || 0) + 1; g.say(g.P, ['...', 'ei tule', 'viimane läks 2004. jäin hiljaks', 'ootan veel natuke'][Math.min(3, n - 1)], 2.4); if (n == 3) g.add(50, 'ootasid ära rongi, mida pole'); } });
    }, tapp: []
  });
}
