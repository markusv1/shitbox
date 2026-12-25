// Pärnu-Jaagupi alevi keskus Via Baltica ääres: bussipeatus, pingid, väike poeputka. Frame: +z tee poole.
{
  Koht({
    id: 'parnu_jaagupi_keskus', nimi: 'Pärnu-Jaagupi keskus', x: -12712, z: 91068, a: -1.94, r: 14, kaugus: 300, etak: [], takso: [-12733, 91083, -.4],
    valis(K) {
      const G = () => K.G, o = K.o, y = World.ground(...K.linna(0, 0)) - K.g.position.y, M = c => K.mat(c), B = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y + y0, z0, x1, y + y1, z1, M(c), s), silt = (t, w, h, x, Y, z, bg, fg) => { const m = K.silt(t, w, h, { bg, fg }); m.position.set(x, y + Y, z); K.g.add(m); };
      // bus shelter
      for (const x of [-4.6, -1.4]) B(x - .05, -.3, -1.25, x + .05, 2.5, -1.15, 0x50565c, true); B(-4.8, 2.5, -1.5, -1.2, 2.66, .3, 0x2f6f9e); B(-4.6, .5, -1.22, -1.4, 2.2, -1.18, 0x9fc4d4, true);
      B(-4.2, -.1, -1, -1.8, .45, -.55, 0x8a5a30, true); K.iste(-3.4, -.75, 0, { h: .45, y }); K.iste(-2.4, -.75, 0, { h: .45, y });
      silt('PÄRNU-JAAGUPI', 3, .42, -3, 2.9, .25, '#1c3f68', '#fff'); B(-.62, -.3, -.04, -.54, 2.2, .04, 0x50565c, true); silt('BUSS', .7, .5, -.58, 2.25, .05, '#f0c020', '#14141a');
      // the shop hut with its counter
      B(1.6, -.3, -2.6, 5.4, 2.7, -1, 0xd8c49a, true); B(1.45, 2.7, -2.75, 5.55, 2.95, -.7, 0x8a3a2a); B(2.2, 1, -1.03, 4.8, 2.1, -.98, 0x2a3440); B(2.1, .9, -1, 4.9, 1.02, -.72, 0x6a4a2a);
      for (let i = 0; i < 7; i++) B(2.4 + i * .34, 1.02, -.9, 2.52 + i * .34, 1.3 + (i % 3) * .05, -.8, [0x7a4a12, 0x2e6a32, 0xb8382a][i % 3]);
      silt('ALEVI POOD', 2.6, .4, 3.5, 2.38, -.97, '#f2ead6', '#7a2a1c');
      const liisu = K.inimene({ x: 6.3, z: -.8, y, a: -.4, nimi: 'müüja Liisu', pose: 'seisab', jutt: ['Via Baltica, kõik sõidavad mööda', 'buss tuleb, millal tuleb', 'kirikutorn paistab siia ära', 'saiakesed said kell üheksa otsa', 'Pärnusse või Tallinna, vali kiiresti'], look: { top: 0x7a3a5a, hair: 0x8a5a2a, age: 46, female: 1 } });
      K.tegu({ id: 'ost', x: 3.5, z: .1, y, r: 1.4, label: () => K.G?.who == 'habe' ? 'Osta viina, 3 €' : 'Osta õlu, 2 €', on: () => !G().P.sc, fn: () => { const g = G(), v = g.who == 'habe'; if (g.S.hand) return g.say(liisu, 'käed on täis', 2.2); if (!g.maksa(v ? 3 : 2)) return g.say(liisu, 'võlgu ei anna', 2.4); g.take(v ? 'laua' : 'beer'); g.say(liisu, 'bussis ära loksuta', 2.4); } });
      K.tegu({ id: 'ajad', x: -.6, z: .9, y, r: 1.3, label: 'Vaata bussiaegu', fn: () => { const g = G(), n = o.ajad = (o.ajad || 0) + 1; g.say(g.P, ['järgmine läks just', 'Tallinn, Pärnu, Riia. kõik mööda', 'keegi on siia südame joonistanud'][(n - 1) % 3], 2.6); if (n == 1) g.add(30, 'uurisid Pärnu-Jaagupi bussiaegu'); } });
    }, tapp: []
  });
}
