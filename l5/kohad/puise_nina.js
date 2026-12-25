// Puise nina: the stony headland of the Matsalu bay with a small bird tower, boulders in the shallows and a flock of geese on the water. Frame: +x east, +z south; the sea lies to the north and west.
{
  const PI = Math.PI;
  Koht({
    id: 'puise_nina', nimi: 'Puise nina linnutorn', x: -74083, z: 73856, a: 0, r: 45, kaugus: 600, takso: [-73730, 73908, 0],
    valis(K) {
      const P = LAAS_K.pliiats(K), L = LAAS_L, o = K.o, G = () => K.G, T = THREE, { maa, h } = L.torn(K, P, { h: 3.6, katusega: false });
      const meri = -K.raam.y;
      // boulders along the shore
      const kivi = (x, z, r, col) => { const y = Math.max(maa(x, z), meri - .3), g = new T.DodecahedronGeometry(r, 0); g.scale(1.2, .7, 1); const m = K.mesh(g, K.mat(col), x, y + r * .2, z); m.rotation.y = K.rnd() * 6; if (r > .5) K.ring(x, z, r * .95, y - 1, y + r); };
      for (let i = 0; i < 60; i++) { const x = -32 + K.rnd() * 44, z = -28 + K.rnd() * 36, g = maa(x, z) - meri; if (g > .9 || (Math.abs(x - 1) < 5 && z > -4 && z < 8)) continue; kivi(x, z, .25 + K.rnd() * K.rnd() * 1.1, [0x8a8680, 0x9a9088, 0x77726c, 0x9a7a6a][i % 4]); }
      kivi(-5, 4, .7, 0x8a8680); P.kast(0xa8a49c, -5.5, maa(-5, 4) + .5, 3.6, -4.5, maa(-5, 4) + .56, 4.4);
      // geese on the water, far enough out to need the binoculars
      let hx = -18, hz = -20; for (let i = 0; i < 30 && maa(hx, hz) - meri > -.5; i++) { hx -= 2; hz -= 1.5; }
      const l = []; for (let i = 0; i < 11; i++) l.push(...L.hani((i % 4) * .9 - 1.4 + K.rnd() * .4, 0, (i >> 2) * 1.1 - 1 + K.rnd() * .5, -1 + K.rnd() * 2));
      const vees = L.kimp(K, l, hx, meri - .2, hz), rivi = L.parv(K, 9, 0x6a625a, 0x8a8278);
      K.tick((dt, t) => { vees.position.y = meri - .2 + Math.sin(t * 1.3) * .03; const u = (t * 3.5) % 120 - 60; rivi.position.set(-10 + u, 11 + Math.sin(t * .4), -24 - u * .4); rivi.rotation.set(0, Math.atan2(1, -.4), Math.sin(t * 2.6) * .08); });
      { const y = maa(4.4, 6.4); P.kast(0x5a4430, 4.32, y - .3, 6.32, 4.48, y + 1.2, 6.48); const s = K.silt('PUISE NINA\nlinnutorn', 1.6, .7, { bg: '#2f5a3a', fg: '#f4f0e0' }); s.position.set(4.4, y + 1.55, 6.5); K.g.add(s); }
      P.lopp();
      L.binokkel(K, { id: 'haned', x: -1.2, z: -1.1, y: h, a: -2.4, siht: () => [hx, meri, hz], kaugus: 7, read: ['üks, kaks... palju', 'haned puhkavad. mina ka', 'üks magab, pea tiiva all', 'see seal vaatab nagu tollitöötaja'], tekst: 'lugesid hanesid' });
      K.tegu({ id: 'viska', x: -7, z: -3, y: maa(-7, -3), r: 2, label: 'Viska kivi merre', fn: () => { const g = G(), n = o.viska = (o.viska || 0) + 1; g.fx?.('throw'); g.hiljem(.7, () => { g.fx?.('splash'); g.say(g.P, ['PLÄRTS', 'kolm lutsu. peaaegu', 'haned ei teinud väljagi'][(n - 1) % 3], 2.4); }); if (n == 1) g.add(25, 'viskasid kivi Matsallu'); } });
      K.iste(-5, 4, PI * 1.25, { h: .55, y: maa(-5, 4) });
      const tadi = K.inimene({ x: -3.2, z: 5.2, y: maa(-3.2, 5.2), a: -2.2, nimi: 'kalurinaine Malle', pose: 'seisab', jutt: ['siit edasi on ainult haned ja Hiiumaa', 'kivid on libedad, ära uhkusta', 'sügisel on neid tuhandeid, kisa öö läbi', 'torni otsast näeb paremini'], look: { top: 0x3a5a7a, hair: 0xb8b4ac, age: 63, female: 1 } });
      K.tegu({ id: 'kala', x: -3.2, z: 3.9, y: maa(-3.2, 3.9), r: 1.3, label: 'Küsi suitsukala, 3 €', fn: () => { const g = G(); if (!g.maksa(3)) return g.say(tadi, 'kala on raha eest', 2.2); g.item.laas_lest ||= { n: 'suitsulest', sook: 1, make: () => { const m = new T.Mesh(new T.BoxGeometry(.2, .03, .12), K.mat(0xb8802c)); return m; } }; g.drink('laas_lest'); g.say(tadi, K.pick(['luud sülita välja', 'eile veel ujus', 'näpud puhtaks mere vees']), 2.4); if (!o.kala) { o.kala = 1; g.add(30, 'sõid neemel lesta'); } } });
    }
  });
}
