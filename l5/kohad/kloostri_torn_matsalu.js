// Kloostri linnutorn on the Kasari flood meadow: a wooden tower with stairs, shallow pools and a stork nest on a pole. Frame: +x east, +z south; the river lies to the north.
{
  const PI = Math.PI;
  Koht({
    id: 'kloostri_torn_matsalu', nimi: 'Kloostri linnutorn (Kasari)', x: -51030, z: 75256, a: 0, r: 30, kaugus: 600, takso: [-51006, 75264, 0],
    valis(K) {
      const P = LAAS_K.pliiats(K), L = LAAS_L, o = K.o, G = () => K.G, { maa, h } = L.torn(K, P, {});
      // pools left by the spring flood
      for (const [x, z, rx, rz] of [[-10, -4, 4, 2.5], [-6, -11, 3, 2], [8, -12, 3.5, 1.8], [-14, 6, 2.5, 3]]) for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2, b = a + PI / 6, p = (x, z) => [x, maa(x, z) + .08, z]; P.kolm(0x6a90a8, p(x, z), p(x + Math.cos(a) * rx, z + Math.sin(a) * rz), p(x + Math.cos(b) * rx, z + Math.sin(b) * rz), [0, 1, 0]); }
      for (let i = 0; i < 46; i++) { const x = -18 + K.rnd() * 30, z = -16 + K.rnd() * 16; if (Math.abs(x) < 4 && z > -4) continue; const y = maa(x, z); P.kast(i % 2 ? 0x9a9a52 : 0x7c8a44, x - .03, y - .1, z - .03, x + .03, y + .35 + K.rnd() * .4, z + .03); }
      // the nest on its pole
      const nx = -8, nz = 3, ny = maa(nx, nz) + 5.2; P.toru(0x6a5a48, nx, maa(nx, nz) - .3, nz, .22, .16, 5.5, 7); K.ring(nx, nz, .3, -2, 5);
      P.toru(0x7a6038, nx, ny - .1, nz, .55, .95, .5, 9);
      L.kimp(K, [...L.kurg(-.25, 0, .1, 1.2), ...L.kurg(.35, 0, -.15, -2)], nx, ny + .35, nz);
      const lendur = L.parv(K, 1, 0xf2f0ea, 0x1c1c1e, 1.4);
      K.tick((dt, t) => { const a = t * .32; lendur.position.set(-4 + Math.sin(a) * 11, 8 + Math.sin(t * .8) * .6, -4 + Math.cos(a) * 9); lendur.rotation.set(0, a + PI / 2, Math.sin(t * 2.2) * .18); });
      L.kimp(K, [...L.kurg(-9, maa(-9, -3.5), -3.5, .6), ...L.hani(-11, maa(-11, -5), -5, 2), ...L.hani(-10, maa(-10, -5.8), -5.8, 2.4)]);
      { const y = maa(3.9, 6.4); P.kast(0x5a4430, 3.82, y - .3, 6.32, 3.98, y + 1.2, 6.48); const s = K.silt('KLOOSTRI LINNUTORN\nKasari luht', 1.7, .7, { bg: '#2f5a3a', fg: '#f4f0e0' }); s.position.set(3.9, y + 1.55, 6.5); K.g.add(s); }
      P.lopp();
      L.binokkel(K, { id: 'kurg', x: -1.2, z: .6, y: h, a: -1.3, siht: () => [nx, ny + .5, nz], kaugus: 4, read: ['kurg vaatab vastu', 'kaks kurge, üks pesa. korras elu', 'see üks klõbistab minu poole'], tekst: 'piilusid kurepesa' });
      K.tegu({ id: 'klobista', x: nx + 1.6, z: nz, r: 1.5, label: 'Klõbista kurele', fn: () => { const g = G(); g.say(g.P, K.pick(['KLÕKLÕKLÕ', 'tere, onu kurg', 'ära mulle last too']), 2.4); if (!o.klobin) { o.klobin = 1; g.add(30, 'rääkisid kurega'); } } });
      const mees = K.inimene({ x: -.6, z: -1, y: h, a: PI, nimi: 'linnuvaatleja Ants', pose: 'seisab', jutt: ['tasem, lind kuuleb', 'kevadel on siin meri, suvel heinamaa', 'see kurg käib mul juba viiendat aastat', 'trepp on järsk, alla ära jookse'], look: { top: 0x4a5a32, hair: 0x9a9288, beard: 1, age: 61 } });
      K.tegu({ id: 'termos', x: -.6, z: .3, y: h, r: 1.1, label: 'Küsi termosest teed', fn: () => { const g = G(); g.say(mees, K.pick(['üks lonks, mitte rohkem', 'teed on, rummi ei ole. peaaegu', 'kuum, puhu enne']), 2.4); g.item.laas_tee ||= { n: 'termosetee', joob: 2, make: () => new THREE.Mesh(new THREE.CylinderGeometry(.045, .04, .1, 8), K.mat(0x8a9aa0)) }; g.drink('laas_tee'); if (!o.tee) { o.tee = 1; g.add(20, 'jõid torni otsas teed'); } } });
      K.iste(-.3, 1.3, PI, { h: .45, y: h }); K.asi('pink', -.3, 1.35, PI, { y: h, w: 1.6 });
    }
  });
}
