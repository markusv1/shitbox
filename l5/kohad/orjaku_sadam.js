// Orjaku: the small harbour with a wooden pier, moored boats and swans on the water, the bird tower up the bay is in l5/osad/laas_hiiuv.js (too far from the harbour for one place).
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, PUIT = 0x9a7a52, TUME = 0x5a4632;
  Koht({
    id: 'orjaku_sadam', nimi: 'Orjaku sadam ja linnutorn', x: -112934, z: 70800, a: 0, r: 40, kaugus: 1100, etak: [5731861], jata: false, takso: [-112915, 70797, 0], tapp: [],
    kauge(K) { K.box(3, -.5, -8, 7, 3, -4.5, K.mat(0x9a3a2c), false); },
    valis(K) {
      const H = LaasHiiuv(K), { B, latt, toru, silt, ytle, korra } = H, G = K.G, maa = (x, z) => Math.max(H.maa(x, z), 1.1 - K.raam.y); // 1.1: the paved quay the engine lays over the lower ground
      // the pier over the water, rails so nobody falls in
      const y = maa(-1, 0), X0 = -22, X1 = -1;
      K.pind(X0, -1.2, X1, 1.2, y);
      for (let x = X0; x < X1; x += .5) B(x, y - .14, -1.2, x + .45, y, 1.2, (x * 2) % 2 ? PUIT : 0x8a6c46);
      for (let x = X0; x <= -5; x += 2.8) for (const z of [-1.25, 1.25]) { toru(x, y - 2.5, z, .13, .13, 3.45, TUME, 6); }
      for (const z of [-1.25, 1.25]) { latt([X0, y + .9, z], [-5, y + .9, z], .08, TUME); K.takista(X0 - .1, y - 3, z - .1, -5, y + 1, z + .1); }
      latt([X0, y + .9, -1.25], [X0, y + .9, 1.25], .08, TUME); K.takista(X0 - .2, y - 3, -1.3, X0, y + 1, 1.3);
      // boats along the pier
      const vesi = -K.raam.y;
      [[-9, 3, 0xe8e4d8], [-16, 3.2, 0x3a6a9a], [-13, -3.2, 0xb04434]].forEach(([x, z, c], i) => { const g = new T.Group(), m = (w, h, d, col, px, py, pz) => { const q = new T.Mesh(new T.BoxGeometry(w, h, d), K.mat(col)); q.position.set(px, py, pz); g.add(q); }; m(3.4, .5, 1.5, c, 0, .2, 0); m(.9, .5, .9, c, 1.9, .2, 0); m(3.2, .08, 1.3, TUME, 0, .46, 0); m(1.1, .55, .9, 0xf2f0e8, -.6, .75, 0); m(.07, 2.2, .07, TUME, .6, 1.5, 0); g.position.set(x, vesi, z); K.g.add(g); K.lahti(g); K.tick((dt, t) => { g.position.y = vesi + Math.sin(t * 1.3 + i * 2) * .06; g.rotation.x = Math.sin(t * 1.1 + i) * .04; }); });
      // swans
      let toit = 0;
      const luiged = [0, 1, 2, 3, 4].map(i => { const g = new T.Group(), W = K.mat(0xf6f6f2), osa = (geo, m, x, y, z, s) => { const q = new T.Mesh(geo, m); q.position.set(x, y, z); if (s) q.scale.set(...s); g.add(q); return q; }; const S = new T.SphereGeometry(.3, 8, 6); osa(S, W, 0, .12, 0, [.8, .7, 1.4]); osa(S, W, 0, .25, -.3, [.5, .5, .7]); const k = osa(new T.BoxGeometry(.09, .55, .09), W, 0, .48, .38); k.rotation.x = .25; osa(S, W, 0, .76, .48, [.3, .3, .42]); osa(new T.BoxGeometry(.07, .06, .18), K.mat(0xe8762a), 0, .74, .64); if (i > 2) g.scale.setScalar(.75); K.g.add(g); K.lahti(g); return g; });
      let kus = 0;
      K.tick((dt, t) => { toit = Math.max(0, toit - dt); kus += (Math.min(1, toit / 3) - kus) * Math.min(1, dt * .7); luiged.forEach((g, i) => { const a = t * .09 + i * 1.3, r = 3 + i * .7, x0 = -29 + Math.cos(a) * r, z0 = 1 + Math.sin(a) * r * 1.6, x1 = -23.4 - (i % 2) * .9, z1 = -1.8 + i * .9; g.position.set(x0 + (x1 - x0) * kus, vesi + .02 + Math.sin(t * 2 + i) * .02, z0 + (z1 - z0) * kus); g.rotation.y = kus > .5 ? H2 : Math.atan2(-Math.sin(a), Math.cos(a) * 1.6); }); });
      const tq = (id, x, z, yy, label, fn) => K.tegu({ id, x, z, y: yy, r: 1.8, label, fn });
      tq('luik', X0 + 1.2, 0, y, 'Viska luikedele leiba', () => { toit = 14; ytle('luik', ['luiged tulevad. kõik viis', 'üks susiseb su peale', 'see hall on alles laps']); korra('luik', 30, 'söötsid luiki'); });
      // a shed, a lamp post, the sign
      const s0 = maa(5, -6); K.box(3, s0 - 1, -8, 7, s0 + 2.3, -4.5, K.mat(0x9a3a2c), true); H.katus(3, -8, 7, -4.5, s0 + 2.3, s0 + 3.6, 'x', 0x4a4a4e, 0x9a3a2c, { yle: .3 }); H.uksJ(5, s0, -4.5, 0, .9, 1.9, 0xf0ece0); K.uks(5, -4.5, 0, { to: 'kuur', label: 'Mine kalakuuri', y: s0, w: 1 });
      const s1 = maa(1, 3); latt([1, s1, 3], [1, s1 + 1.9, 3], .1, TUME); silt('ORJAKU SADAM', 1.6, .4, 1, s1 + 1.75, 3.08, 0, { bg: '#1e4a6a' }); silt('ORJAKU SADAM', 1.6, .4, 1, s1 + 1.75, 2.92, PI, { bg: '#1e4a6a' }); K.ring(1, 3, .1, s1 - 1, s1 + 2);
      const M = K.inimene({ x: 2.2, z: -3.2, y: maa(2.2, -3.2), a: -.9, nimi: 'kalur Jüri', look: { top: 0xc8a030, hair: 0x8a8a84, age: 63, beard: 1 }, jutt: ['luiged on siin peremehed', 'linnutorn on põhja pool, lahe ääres', 'tuul on täna õige', 'kala läks Soome'] });
    },
    sees: {
      kuur: {
        h: 2.6, tee(K) {
          const H = LaasHiiuv(K), { B, latt, toru, silt, ytle, korra } = H, G = K.G;
          H.tuba(2.4, -9, 7.6, -4.5, 2.6, 5, 0x6a5238, 0x8a5a44);
          // nets on the wall, floats, a barrel of smoked fish, a bench
          for (let i = 0; i < 9; i++) { latt([2.45, .7, -8.6 + i * .4], [2.45, 2.1, -7.8 + i * .4], .02, 0x3a4a3a); latt([2.45, 2.1, -8.6 + i * .4], [2.45, .7, -7.8 + i * .4], .02, 0x3a4a3a); }
          for (const z of [-8.2, -7, -5.8]) toru(2.55, 2.1, z, .12, .12, .18, 0xd86a2a);
          toru(6.8, 0, -8.3, .4, .34, .9, 0x6a4a2a, 10); K.ring(6.8, -8.3, .45); for (let i = 0; i < 4; i++) latt([6.6 + i * .12, .9, -8.5], [6.75 + i * .12, 1, -8.1], .07, 0xb8862a);
          silt('SUITSUKALA 3 €\nraha karpi', 1.3, .5, 5, 1.8, -8.98, 0, { bg: '#2e3a4a' });
          K.tegu({ id: 'kala', x: 6, z: -7.7, r: 1.4, label: 'Võta suitsukala, 3 €', fn: () => { if (!G.maksa(3)) return G.say(G.P, 'raha on otsas', 2.4); G.fx('gulp'); ytle('kala', ['rasvane ja hea', 'sõrmed lõhnavad nädala', 'luu kurgus. läks alla']); korra('kala', 30, 'sõid sadamas suitsukala'); } });
          K.asi('pink', 3.6, -8.5, 0); K.iste(3.6, -8.5, 0, { h: .46 });
          K.valgus(5, 2.3, -6.7, 0xffd8a0, 7, 9);
        }
      }
    }
  });
}
