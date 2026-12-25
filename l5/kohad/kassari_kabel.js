// Kassari kabel: the small whitewashed stone chapel with a thick reed roof, old graves in the grass around it. A quiet place.
{
  const PI = Math.PI, H2 = PI / 2, VALGE = 0xeeeae0, ROOG = 0x8c7a4e, HALL = 0x8a8a84, RAUD = 0x2e2e30;
  Koht({
    id: 'kassari_kabel', nimi: 'Kassari kabel', x: -107613.9, z: 68457.5, a: -1.534, r: 26, kaugus: 400, etak: [428147], jata: false, takso: [-107638, 68458, 0], tapp: [],
    valis(K) {
      const H = LaasHiiuv(K), { B, maa, aken, sein, katus, ytle, korra, latt } = H, y = maa(-1.4, 7.5);
      sein(-6.4, -9.4, 3.2, 4.1, 3.6, VALGE); sein(3.2, -9.4, 6.2, -5, 2.8, VALGE); sein(-3.9, 4.1, 1.1, 6.3, 2.5, VALGE);
      katus(-6.4, -9.4, 3.2, 4.1, 3.6, 9.4, 'z', ROOG, VALGE, { roo: 1, yle: .6 }); katus(2, -9.4, 6.2, -5, 2.8, 5, 'x', ROOG, VALGE, { roo: 1, yle: .35 }); katus(-3.9, 3, 1.1, 6.3, 2.5, 4.6, 'z', ROOG, VALGE, { roo: 1, yle: .35 });
      for (const z of [-7, -3.4, .6]) aken(-6.4, y + 1.1, z, -H2, .9, 1.7, 0xc8c2b0);
      for (const z of [-3, 1]) aken(3.2, y + 1.1, z, H2, .9, 1.7, 0xc8c2b0);
      aken(-.1, y + 1.1, -9.4, PI, 1, 1.7, 0xc8c2b0);
      H.uksJ(-1.4, y, 6.3, 0, 1.3, 2.1, 0x6e3a26);
      H.silt('1801', .6, .3, -1.4, y + 2.35, 6.38, 0, { bg: '#d8d2c0', fg: '#3a2a1a' });
      latt([-1.6, 9.4, -2.6], [-1.6, 10.6, -2.6], .1, RAUD); latt([-2, 10.2, -2.6], [-1.2, 10.2, -2.6], .08, RAUD);
      // graves: crosses and stones in rows on both sides
      let n = 0; for (const x of [-15, -12, -9.4, 9, 12, 15]) for (let z = -13; z <= 11; z += 3.1) { n++; if (n % 7 == 3) continue; const gx = x + Math.sin(n * 7) * .4, gz = z + Math.cos(n * 5) * .5, g = maa(gx, gz);
        B(gx - .45, g - .2, gz - .15, gx + .45, g + .08, gz + 1.3, 0x6a7a48);
        if (n % 3 == 0) { latt([gx, g - .1, gz], [gx, g + 1, gz], .09, RAUD); latt([gx - .3, g + .72, gz], [gx + .3, g + .72, gz], .08, RAUD); }
        else if (n % 3 == 1) { B(gx - .1, g - .1, gz - .08, gx + .1, g + .95, gz + .08, 0xa8a498); B(gx - .35, g + .55, gz - .08, gx + .35, g + .73, gz + .08, 0xa8a498); }
        else B(gx - .32, g - .1, gz - .1, gx + .32, g + .7, gz + .1, HALL);
        K.takista(gx - .3, g - 1, gz - .15, gx + .3, g + .8, gz + .15); }
      K.tegu({ id: 'haud', x: -7.8, z: 2, y: maa(-7.8, 2), r: 1.8, label: 'Seisa vaikselt', fn: () => { ytle('haud', ['...', 'tuul käib üle rooukatuse', 'vanad nimed, sammal peal']); korra('haud', 20, 'seisid hetke vaikselt'); K.G.varu.elu?.lahe(8); } });
    }
  });
}
