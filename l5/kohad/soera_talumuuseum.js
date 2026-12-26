// Soera talumuuseum in Palade: a long log barn-dwelling under a steep reed roof, a sweep well in the yard; inside the smoke room with the big oven and bread.
{
  const PI = Math.PI, H2 = PI / 2, PALK = 0x7c6449, VAHE = 0x4e3e2c, ROOG = 0x8c7a4e, PUIT = 0x8a5c34, PAAS = 0x9a9486;
  const leib = (H, K, x, y, z) => { const m = K.mesh(new THREE.SphereGeometry(.2, 10, 6), K.mat(0x6a3c1c), x, y + .07, z); m.scale.set(1.4, .6, 1); return m; };
  Koht({
    id: 'soera_talumuuseum', nimi: 'Soera talumuuseum', x: -108215.9, z: 50593.7, a: -1.77, r: 26, kaugus: 350, etak: [427907], jata: false, takso: [-108238, 50606, 1.4], tapp: [],
    valis(K) {
      const H = LaasHiiuv(K), { B, maa, aken, sein, katus, latt, toru, ytle } = H, y = maa(3.7, 13.6);
      sein(-3.9, 1, 6.2, 12.6, 2.7, PALK); sein(-2.5, -13.7, 6.2, 1, 2.7, PALK);
      for (let h = .25; h < 2.7; h += .3) { B(-3.93, h, 1, 6.23, h + .04, 12.63, VAHE); B(-2.53, h, -13.73, 6.23, h + .04, 1, VAHE); }
      katus(-3.9, 1, 6.2, 12.6, 2.7, 7.4, 'z', ROOG, 0x6a543c, { roo: 1, yle: .7 }); katus(-2.5, -13.7, 6.2, 1.4, 2.7, 6.6, 'z', ROOG, 0x6a543c, { roo: 1, yle: .7 });
      for (const z of [4, 8]) { aken(6.23, y + .9, z, H2, .7, .6); aken(-3.93, y + .9, z, -H2, .7, .6); } aken(-.2, y + .9, 12.63, 0, .8, .7);
      for (const z of [-11, -4]) { H.uksJ(6.23, maa(6.5, z), z, H2, 2.2, 2.2, 0x5a4632); }
      H.uksJ(3.7, y, 12.63, 0, 1.1, 1.95, 0x5a4632); K.uks(3.7, 12.6, 0, { to: 'tare', label: 'Mine rehetuppa', y, w: 1.2 });
      H.silt('SOERA TALU\nmuuseum', 1.2, .5, 1.4, y + 2.15, 12.7, 0, { bg: '#4a3a28' });
      // the well with a sweep, a woodpile, a boulder step
      const W = maa(10, 8); toru(10, W - .3, 8, .7, .7, 1.1, PAAS, 8); toru(10, W + .8, 8, .55, .55, .03, 0x1c2a34, 8); K.ring(10, 8, .75, W - 1, W + 1);
      latt([12.6, W - .2, 8], [12.6, W + 2.8, 8], .2, VAHE); latt([9.9, W + 4.3, 8], [14, W + 2, 8], .12, PUIT); latt([10, W + 4.25, 8], [10, W + 1.3, 8], .05, VAHE); toru(10, W + 1, 8, .16, .2, .35, PUIT, 8); K.ring(12.6, 8, .2, W - 1, W + 2);
      const P = maa(-5.6, 6); for (let i = 0; i < 9; i++) for (let j = 0; j < 4; j++) { const m = toru(-5.6, 0, 0, .12, .12, .7, j % 2 ? 0xa8845a : 0x94704a, 6); m.rotation.z = H2; m.position.set(-5.3, P + .13 + j * .22, 4.6 + i * .26 + (j % 2) * .1); } K.takista(-5.7, P - 1, 4.4, -4.9, P + 1, 7);
      K.tegu({ id: 'kaev', x: 10, z: 9.3, y: W, r: 1.3, label: 'Joo kaevuvett', fn: () => { K.G.fx('gulp'); ytle('kaev', ['külm ja päris', 'ämbris ujub leht', 'kook kriuksub nagu Opel']); } });
    },
    sees: {
      tare: {
        h: 2.9, tee(K) {
          const H = LaasHiiuv(K), { B, latt, toru, silt, ytle, korra } = H, G = K.G;
          H.tuba(-3.6, 1.4, 5.9, 12.3, 2.9, 3.7, 0x6a5238, PALK, 0x3a2c20);
          for (let h = .3; h < 2.9; h += .32) { B(-3.6, h, 1.4, -3.58, h + .04, 12.3, VAHE); B(5.88, h, 1.4, 5.9, h + .04, 12.3, VAHE); B(-3.6, h, 1.4, 5.9, h + .04, 1.42, VAHE); }
          for (const x of [-1.2, 1.8]) B(x - .1, 2.72, 1.4, x + .1, 2.9, 12.3, 0x2a2018);
          H.aken(-3.6, 1, 5, H2, .7, .6, 0x8a7a60, 0xb8d0e0); H.aken(5.9, 1, 8, -H2, .7, .6, 0x8a7a60, 0xb8d0e0);
          // the big oven with its mouth and glow
          B(-3.6, 0, 1.4, -1, 1.5, 4.2, 0xc8beac, true); B(-3.6, 1.5, 1.4, -1.6, 2.1, 3.4, 0xbcb2a0); B(-1.01, .55, 2.3, -.97, 1.2, 3.3, 0x1a1210);
          const sui = K.mesh(new THREE.BoxGeometry(.02, .18, .8), K.mat(0xff7020, { emissive: 0xc04000 }), -.96, .65, 2.8); K.lahti(sui); K.tick((dt, t) => { sui.scale.y = 1 + Math.sin(t * 7) * .25; });
          K.valgus(-.4, 1, 2.8, 0xff8030, 5, 6);
          // table with benches, loaves appear on it
          B(1, .72, 5.4, 3.4, .8, 6.6, PUIT, true); for (const x of [1.15, 3.25]) B(x - .08, 0, 5.6, x + .08, .72, 6.4, VAHE);
          for (const z of [4.8, 7.2]) { B(1, .4, z - .18, 3.4, .48, z + .18, PUIT, true); for (const x of [1.2, 3.2]) B(x - .06, 0, z - .14, x + .06, .4, z + .14, VAHE); }
          K.iste(1.8, 4.8, 0, { h: .48 }); K.iste(2.6, 7.2, PI, { h: .48 });
          const P = [[1.6, 5.9], [2.3, 6.1], [2.9, 5.8]].map(([x, z]) => { const m = leib(H, K, x, .8, z); K.lahti(m); return m; }), o = K.o, naita = () => P.forEach((m, i) => { m.visible = i < (o.leibu || 0); });
          naita();
          K.tegu({ id: 'ahi', x: -.1, z: 2.8, r: 1.3, label: 'Võta leib ahjust', fn: () => { if ((o.leibu || 0) >= 3) return G.say(G.P, 'laud on leiba täis', 2.4); o.leibu = (o.leibu || 0) + 1; naita(); ytle('ahi', ['KUUM', 'lõhnab nagu vanaema juures', 'koorik praksub']); korra('ahi', 40, 'võtsid leiva ahjust'); } });
          K.tegu({ id: 'soo', x: 4.2, z: 6, r: 1.3, on: () => (o.leibu || 0) > 0, label: 'Söö leiba võiga', fn: () => { o.leibu--; naita(); G.fx('gulp'); ytle('soo', ['soe leib, külm või. taevas', 'terve päts läks', 'Torja küsib, kus tema oma on']); korra('soo', 30, 'sõid ahjusooja leiba'); } });
          // cradle, chest, a sieve and ladles on the wall
          B(-3.3, .25, 8.4, -2.4, .65, 9.8, PUIT, true); B(-3.2, .63, 8.5, -2.5, .68, 9.7, 0xd8d0b8); for (const z of [8.5, 9.7]) B(-3.4, 0, z - .05, -2.3, .25, z + .05, VAHE);
          B(4.7, 0, 1.5, 5.8, .65, 3, 0x4a6a58, true); B(4.68, .65, 1.48, 5.82, .72, 3.02, 0x3a5444);
          for (let i = 0; i < 4; i++) { latt([.4 + i * .5, 1.3, 1.45], [.4 + i * .5, 1.9, 1.45], .05, PUIT); toru(.4 + i * .5, 1.18, 1.5, .1, .12, .1, PUIT, 8); }
          K.tegu({ id: 'hall', x: -2, z: 9.1, r: 1.3, label: 'Kiiguta hälli', fn: () => ytle('hall', ['tühi. õnneks', 'kriuks-kriuks', 'Kerb tahab ise sisse']) });
          silt('REHETUBA\nsuitsu lõhn on päris', 1.6, .5, 3.4, 2.2, 1.45, 0, { bg: '#3a2a1a' });
          K.inimene({ x: .2, z: 3.9, a: .5, nimi: 'perenaine Liide', look: { top: 0x8a3c34, hair: 0xd0c8bc, age: 68, woman: true }, jutt: ['korstnat pole, suits läks uksest', 'talvel magati ahju peal', 'leib on ahjus, võta ise välja', 'jalad puhtaks, muld on puhas'] });
          K.valgus(1.6, 2.5, 7.5, 0xffd8a0, 7, 11);
        }
      }
    }
  });
}
