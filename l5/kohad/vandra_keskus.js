// Vändra alevik: the small square with the bear statue on its boulder, benches and flower beds; take a picture with the bear. Frame: +z from the bear to Pikk tänav.
{
  const T = THREE, PI = Math.PI, KA = 0x5a3c26, HE = 0x8a6440, KV = 0x8f8a80;
  Koht({
    id: 'vandra_keskus', nimi: 'Vändra karu', x: 18384, z: 86412, a: -2.52, r: 12, kaugus: 300, etak: [], takso: [18373, 86402, .95],
    valis(K) {
      const G = () => K.G, o = K.o, W = K.G?.W || World, maa = (x, z) => W.ground(...K.linna(x, z)) - K.g.position.y, mat = c => K.mat(c), V = LAAS_V;
      const h = maa(0, 0), y = Math.max(h, maa(3, 3), maa(-3, 3), maa(0, 4)) + .05;
      K.mesh(new T.CylinderGeometry(4.6, 4.6, .5, 20), mat(0xb8ac98), 0, y - .25, 0); K.mesh(new T.CylinderGeometry(2.2, 2.2, .52, 16), mat(0x968c7c), 0, y - .25, 0);
      K.pind(-4.4, -4.4, 4.4, 4.4, (x, z) => Math.hypot(x, z) < 4.6 ? y : -1e9);
      // the boulder and the bear standing on it
      K.mesh(new T.DodecahedronGeometry(1.15).scale(1.15, .6, 1), mat(KV), 0, y + .4, -.2); K.ring(0, -.2, 1.2, y - 1, y + 3);
      const osa = (geo, c, x, yy, z, rz = 0, rx = 0) => { const m = K.mesh(geo, mat(c), x, y + yy, z); m.rotation.set(rx, 0, rz); return m; };
      const pall = (r, sx, sy, sz) => new T.IcosahedronGeometry(r, 1).scale(sx, sy, sz);
      for (const s of [-1, 1]) { osa(new T.CylinderGeometry(.21, .25, .75, 8), KA, s * .3, 1.35, -.2); osa(pall(.2, 1.1, .7, 1.5), KA, s * .32, 1.05, -.03); osa(new T.CylinderGeometry(.14, .2, .85, 8), KA, s * .66, 2.2, -.04, s * .75, -.35); osa(pall(.18, 1, 1, 1), HE, s * .96, 2.48, .1); osa(pall(.14, 1, 1, .6), KA, s * .27, 3.27, -.14); osa(pall(.07, 1, 1, .6), HE, s * .27, 3.27, -.06); osa(pall(.05, 1, 1, 1), 0x14100e, s * .14, 3.07, .2); }
      osa(pall(.62, 1, 1.2, .85), KA, 0, 2.1, -.22); osa(pall(.4, 1, 1.1, .5), HE, 0, 2.02, .14); osa(pall(.38, 1.05, .95, .95), KA, 0, 2.98, -.1); osa(pall(.19, 1, .8, 1.2), HE, 0, 2.88, .26); osa(pall(.07, 1.2, .8, 1), 0x14100e, 0, 2.94, .49);
      const s = K.silt('VÄNDRA KARU', 1.5, .34, { bg: '#2e2a24', fg: '#f0e2b0' }); s.position.set(0, y + .42, 1.04); K.g.add(s);
      for (const sx of [-1, 1]) { V.pink(K, sx * 3.5, -.3, -sx * PI / 2, y); K.asi('lill', sx * 2.6, -2.7, 0, { y }); K.box(sx * 2.4 - .7, y, 2.9, sx * 2.4 + .7, y + .3, 3.4, mat(KV), true); for (let i = 0; i < 6; i++) K.mesh(pall(.11, 1, .8, 1), mat([0xc8362c, 0xf0c030, 0xf4f0e8][i % 3]), sx * 2.4 - .55 + i * .22, y + .36, 3.15); }
      K.box(-3.2, y, -3.1, -3.08, y + 3.2, -2.98, mat(0x2e3438), true); K.mesh(pall(.2, 1, 1, 1), K.mat(0xfff0b8, { emissive: 0x8a7030 }), -3.14, y + 3.35, -3.04);
      const memm = K.inimene({ x: 2.7, z: 1.6, y, a: -PI / 2 - .4, nimi: 'memm Asta', pose: 'seisab', jutt: ['Vändra karu tunneb terve Eesti', 'vanasti oli siin metsa rohkem kui inimesi', '"lase Vändra metsad", teate küll', 'karu ei hammusta. see siin vähemalt', 'pilti tee, kõik teevad'], look: { top: 0x6a4a6a, hair: 0xd8d8d8, glasses: 1, age: 74, female: 1 } });
      K.tegu({ id: 'pilt', x: 1.6, z: 1.2, y, r: 1.8, label: 'Tee karuga pilti', on: () => !G().P.sc, fn: () => {
        const g = G(); if (!V.hoia(K, 1.35, y, .5, -.15, 4.5, (m, t) => { g.pose(m, t, 0); m.armL.rotation.set(-2.6, 0, .5); m.armR.rotation.set(-.2, 0, -1.2); }, () => { const n = o.pilt = (o.pilt || 0) + 1; g.toast('PILT TEHTUD', 'huge'); g.say(g.P, ['karu tuli paremini välja', 'silmad kinni. muidugi', 'see läheb gruppi'][(n - 1) % 3], 2.6); if (n == 1) g.add(150, 'tegid Vändra karuga pilti'); }, [PI + .2, .14, 5.5])) return;
        g.say(memm, 'naerata, karu juba naeratab', 2.4); g.hiljem(2.8, () => { g.varu.helid?.mangi('kolks', g.P.p.x, g.P.p.z, .6); g.say(memm, 'KLÕPS', 1.2); }); } });
      K.tegu({ id: 'kapp', x: -1.5, z: .9, y, r: 1.4, label: 'Patsuta karu', on: () => !G().P.sc, fn: () => { const n = o.kapp = (o.kapp || 0) + 1; G().say(G().P, ['õnne pidi tooma', 'külm käpp', 'ta vaatas mind v', 'aitab küll, sõbraks saime'][(n - 1) % 4], 2.4); if (n == 1) G().add(40, 'patsutasid Vändra karu'); } });
      K.tegu({ id: 'mori', x: -1.8, z: -2, y, r: 1.4, label: 'Möirga karule', on: () => !G().P.sc, fn: () => { G().say(G().P, 'MÕÕÕAAAR', 1.8); G().hiljem(2, () => G().say(memm, K.pick(['ta on kurt, kivist', 'ilus. nüüd vaatab terve alev', 'koerad vastasid'], 2.4))); } });
    },
    sees: {}, tapp: []
  });
}
