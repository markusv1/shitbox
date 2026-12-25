// Kiviõli station: a low platform by the single track north of the line, a glazed shelter with a bench, the name boards, the ticket post and people waiting. Frame: on the track, +x east along the rails, +z south over them.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X = 126643, Z = 4816.8, A = .1012;
  const HALL = 0x8a9096, TUME = 0x2b2e34, VALGE = 0xf1efe8, KOL = 0xf2c230, ORAN = 0xe8641c, KLAAS = 0x9fc4d8;
  Koht({
    id: 'kivioli_jaam', nimi: 'Kiviõli jaam', x: X, z: Z, a: A, r: 40, kaugus: 300, etak: [], jata: true, takso: [126642, 4791, 1.67],
    valis(K) {
      const maa = (x, z) => { const [a, b] = K.linna(x, z); return World.ground(a, b) - World.ground(X, Z); };
      const B = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), s);
      const silt = (t, w, h, x, y, z, a, bg, fg = '#ffffff') => { const m = K.silt(t, w, h, { bg, fg }); m.position.set(x, y, z); m.rotation.y = a; return m; };
      const o = K.o, punkt = (k, p, t) => { if (!o[k]) { o[k] = 1; K.G.add(p, t); } };
      for (let x = -28; x < 28; x += 4) { const h = maa(x + 2, -3) + .25; B(x, h - .8, -4.6, x + 4, h, -1.8, 0xb4b0a6); B(x, h, -2.15, x + 4, h + .012, -1.95, KOL); K.pind(x, -4.6, x + 4, -1.8, h); }
      const y = maa(0, -3) + .25;
      for (const x of [-3, 3]) for (const z of [-4.5, -3.2]) B(x - .06, y, z - .06, x + .06, y + 2.6, z + .06, HALL, true);
      B(-3.4, y + 2.6, -4.8, 3.4, y + 2.75, -2.8, ORAN); B(-3, y + .15, -4.55, 3, y + 2.3, -4.5, KLAAS, true); for (const x of [-3, 3]) B(x - .03, y + .15, -4.5, x + .03, y + 2.3, -3.4, KLAAS, true);
      B(-2, y + .4, -4.35, 2, y + .47, -3.9, 0x8a5c34); for (const x of [-1.8, 1.8]) B(x - .05, y, -4.3, x + .05, y + .4, -4, TUME); K.takista(-2, y, -4.4, 2, y + .5, -3.9); for (const x of [-1.2, 0, 1.2]) K.iste(x, -4.1, 0, { h: .47, y });
      silt('KIVIÕLI', 3, .65, 0, y + 3.1, -2.82, 0, '#20508a'); silt('KIVIÕLI', 3, .65, 0, y + 3.1, -4.78, PI, '#20508a');
      for (const x of [-22, 22]) { const h = maa(x, -4) + .25; for (const e of [-1.2, 1.2]) B(x + e - .05, h, -4.45, x + e + .05, h + 2, -4.35, HALL, true); silt('KIVIÕLI', 2.8, .6, x, h + 2.2, -4.34, 0, '#20508a'); silt('KIVIÕLI', 2.8, .6, x, h + 2.2, -4.46, PI, '#20508a'); }
      for (const x of [-14, -7, 9, 16]) { const h = maa(x, -4) + .25; B(x - .05, h, -4.5, x + .05, h + 3.6, -4.4, TUME, true); B(x - .15, h + 3.55, -4.5, x + .15, h + 3.7, -3.9, TUME); B(x - .1, h + 3.52, -4.15, x + .1, h + 3.55, -3.95, 0xfff0c0); }
      { const h = maa(4.6, -4) + .25; B(4.4, h, -4.5, 4.8, h + 1.3, -4.2, ORAN, true); B(4.47, h + .85, -4.2, 4.73, h + 1.15, -4.18, TUME);
        K.tegu({ id: 'valideeri', x: 4.6, z: -3.3, y: h, r: 1.2, label: 'Näita kaarti masinale', fn() { const g = K.G; g.say(g.P, K.pick(['piiks, raha pole', 'see on raamatukogukaart', 'masin mõtleb veel']), 2.4); punkt('kaart', 10, 'piiksutasid perroonil'); } }); }
      { const h = maa(-5, -4) + .25; B(-5.06, h, -4.5, -4.94, h + 2.4, -4.38, HALL, true); silt('VÄLJUB\nRAKVERE 07:42\nTALLINN 09:15\nNARVA 17:58', 1.3, 1.3, -5, h + 1.8, -4.34, 0, '#f1efe8', '#17181a');
        K.tegu({ id: 'plaan', x: -5, z: -3.3, y: h, r: 1.2, label: 'Loe sõiduplaani', fn() { const g = K.G; g.say(g.P, K.pick(['järgmine on homme, äkki', 'narva rong jääb hiljaks', 'ma ei saa kellast aru']), 2.4); punkt('plaan', 10, 'lugesid rongiaegu'); } }); }
      const onu = K.inimene({ x: 2.2, z: -4.1, y, a: 0, pose: 'istub', nimi: 'onu Valdek', look: { age: 68, hair: 0xbab6ae, top: 0x3a4438 }, jutt: ['rong tuleb, kui tuleb', 'vanasti käis siit põlevkivi', 'tuhamägi paistab siia ära', 'istu, ruumi on'] });
      K.tegu({ id: 'rongiootus', x: 2.2, z: -2.9, y, r: 1.2, label: 'Küsi rongi kohta', fn() { K.G.say(onu, K.pick(['ma ootan teda teisest päevast', 'kuula relsse, sumiseb', 'mine Jõhvi, seal on saal']), 2.6); punkt('onu', 15, 'ootasid rongi koos Valdekiga'); } });
      K.inimene({ x: -9, z: -3, y: maa(-9, -3) + .25, a: .3, pose: 'seisab', nimi: 'üliõpilane Katja', look: { age: 21, woman: true, hair: 0x2a1c14, top: 0x5a3a6a }, jutt: ['Tartusse, eksam', 'kohver on raskem kui mina', 'levi on ainult siin nurgas'] });
      { const x = -10.4, h = maa(x, -3) + .25; B(x - .25, h, -3.2, x + .25, h + .7, -2.9, 0x7a2a30, true); B(x - .12, h + .7, -3.1, x + .12, h + .85, -3, TUME); }
      K.tegu({ id: 'relss', x: 6.5, z: -2.6, y: maa(6.5, -3) + .25, r: 1.2, label: 'Kuula relsse', fn() { const g = K.G; g.say(g.P, K.pick(['miski sumiseb', 'ainult mu enda pea', 'kauge rong või kõht']), 2.4); punkt('relss', 10, 'kuulasid relsse'); } });
      { const x = 24, h = maa(x, -.5); B(x - .06, h, -5.6, x + .06, h + 3, -5.48, TUME, true); B(x - .25, h + 2.6, -5.62, x + .25, h + 3.5, -5.46, TUME); K.mesh(new T.SphereGeometry(.12, 8, 6), new T.MeshBasicMaterial({ color: 0x40d060 }), x, h + 3.25, -5.45); }
    }
  });
}
