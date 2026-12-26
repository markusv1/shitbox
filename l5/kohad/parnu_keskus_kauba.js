// Pärnu Keskus (Lai 5), twisted to Pärnu Keskpaus: the glass shopping house stays as it is, a sign and a door on its north side, one room of shops inside.
{
  const T = THREE, PI = Math.PI, A = PI + .087;
  Koht({
    id: 'parnu_keskus_kauba', nimi: 'Pärnu Keskpaus', x: -12673.3, z: 115990.1, a: A, r: 30, kaugus: 250, jata: true, etak: [6754227], takso: [-12681, 115966, .1],
    valis(K) {
      const s = K.silt('PÄRNU KESKPAUS', 7, 1, { bg: '#7a1f4a', fg: '#ffffff' }); s.position.set(0, 3.9, .25); K.g.add(s);
      K.box(-2.2, 2.9, 0, 2.2, 3.1, 1.3, K.mat(0x7a1f4a), false);
      for (const x of [-1.3, 0]) K.box(x + .05, 0, .02, x + 1.25, 2.6, .12, K.mat(0x9cc4d8), false);
      K.uks(0, .3, 0, { to: 'pood', label: 'Astu keskusesse', w: 2.4 });
    },
    sees: {
      pood: { h: 3.6, valgus: { taevas: 0xffffff, maa: 0x9a9088 }, tee(K) {
        const G = () => K.G, o = K.o, W = K.mat(0xe8e2da), SIN = K.mat(0x7a1f4a);
        K.box(-7, -.2, -12, 7, 0, 0, K.mat(0xc9c2b6), false); K.pind(-7, -12, 7, 0, 0);
        K.box(-7.2, 0, -12.2, -7, 3.6, 0, W); K.box(7, 0, -12.2, 7.2, 3.6, 0, W); K.box(-7, 0, -12.2, 7, 3.6, -12, W);
        K.box(-7, 0, 0, -1.2, 3.6, .2, W); K.box(1.2, 0, 0, 7, 3.6, .2, W); K.box(-1.2, 2.6, 0, 1.2, 3.6, .2, W); K.box(-7, 3.6, -12, 7, 3.7, 0, W, false);
        K.box(-1.2, 0, .1, 1.2, 2.6, .2, SIN);
        K.uks(0, -.1, PI, { to: null, label: 'Mine välja', w: 2.4 });
        for (const x of [-3.5, 3.5]) K.box(x - .8, 3.55, -8, x + .8, 3.59, -4, K.mat(0xffffff, { emissive: 0xfff4dd }), false);
        const silt = (q, x, y, z, a, w) => { const s = K.silt(q, w, .5, { bg: '#7a1f4a', fg: '#ffffff' }); s.position.set(x, y, z); s.rotation.y = a; K.g.add(s); };
        silt('MOOD JA MUU', -6.97, 2.7, -4, PI / 2, 2.6); silt('KOMMID', 6.97, 2.7, -4, -PI / 2, 2); silt('KINO SULETUD', 0, 2.8, -11.97, 0, 3);
        K.asi('mannekeen', -6, -2.6, PI / 2); K.asi('mannekeen', -6, -4.2, PI / 2); K.asi('riidestange', -4.6, -6.2, 0);
        K.asi('kassa', 5.4, -4, -PI / 2); K.asi('riiul_pood', 6.6, -7, -PI / 2, { w: 2.4 }); K.asi('lill', -6.3, -11.3, 0); K.asi('lill', 6.3, -11.3, 0);
        K.asi('pink', -2.6, -9, 0); K.iste(-2.6, -9, 0, { h: .45 });
        K.box(1.6, 0, -10.6, 2.6, .5, -9.6, SIN); K.box(1.6, .5, -10.75, 2.6, 1.5, -10.55, SIN, false); K.iste(2.1, -10.05, 0, { h: .5 });
        const myyja = K.inimene({ x: 6.1, z: -4, a: -PI / 2, nimi: 'müüja Tiiu', pose: 'seisab', jutt: ['kilekotti tahad v', 'allahindlus lõppes eile', 'kliendikaarti on v', 'kesklinnas on kõik keskel'], look: { top: 0x7a1f4a, hair: 0x8a5a30, female: 1, age: 34 } });
        K.inimene({ x: -2.2, z: -3.6, a: 1.9, nimi: 'ootav mees', pose: 'seisab', jutt: ['naine ütles viis minutit', 'see oli kolm tundi tagasi', 'ma olen nüüd mannekeen'], look: { top: 0x3a4a5a, hair: 0x555555, age: 47 } });
        K.tegu({ id: 'komm', x: 4.4, z: -4, r: 1.6, label: 'Osta kommi (2 €)', fn: () => { const g = G(); if (g.item[g.S.hand]) return g.say(g.P, 'käed on täis', 2); if (!g.maksa(2)) return g.say(g.P, 'raha on otsas', 2); g.item.parnu_komm ||= { n: 'kommikott', sook: 1, make: () => { const m = new T.Group(); m.add(new T.Mesh(new T.BoxGeometry(.13, .17, .08), K.mat(0xd8457a))); return m; } }; g.take('parnu_komm'); g.say(myyja, 'ära kõike korraga söö', 2.4); if (!o.komm) { o.komm = 1; g.add(30, 'ostsid keskusest kommi'); } } });
        K.tegu({ id: 'mood', x: -4.6, z: -5.2, r: 1.6, label: 'Proovi särki', fn: () => { const g = G(); g.say(g.P, K.pick(['XS. ideaalne', 'lilleline. julge mees', 'hind on suurem kui opel']), 2.6); if (!o.mood) { o.mood = 1; g.add(30, 'proovisid särki'); } } });
        K.tegu({ id: 'kino', x: 0, z: -11, r: 1.6, label: 'Küsi kinopiletit', fn: () => { G().say(myyja, 'kino on kinni. popkorn ka', 2.6); } });
        K.valgus(0, 3, -6, 0xfff2dc, 9, 16);
      } }
    }, tapp: []
  });
}
