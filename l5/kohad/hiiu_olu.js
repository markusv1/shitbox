// Hiiumaa õlleköök in Kassari: the old limestone grain dryer turned brewery tavern, barrels outside; inside the copper kettle, the bar and tasting the home brew.
{
  const PI = Math.PI, H2 = PI / 2, PAAS = 0xbdb298, TUME = 0x7c735e, KIVI = 0x8e4232, PUIT = 0x8a5c34, VASK = 0xb8683a, RAUD = 0x34343a;
  Koht({
    id: 'hiiu_olu', nimi: 'Hiiumaa õlleköök', x: -109620.6, z: 70811.3, a: .223, r: 30, kaugus: 350, etak: [148435], jata: false, takso: [-109627, 70831, H2], tapp: [],
    valis(K) {
      const H = LaasHiiuv(K), { B, maa, aken, sein, katus, latt, toru, ytle } = H, y = maa(-7.5, 10);
      sein(-11.6, -13.9, -3.4, 8.7, 4, PAAS); sein(-3.4, -4.6, 21.4, 8.9, 4, PAAS);
      katus(-11.6, -13.9, -3.4, 8.7, 4, 7.4, 'z', KIVI, PAAS); katus(-4.6, -4.6, 21.4, 8.9, 4, 8, 'x', KIVI, PAAS);
      for (const x of [-10, -4.8, 1, 5, 9, 13, 17]) aken(x, y + 1.1, x < -3.4 ? 8.7 : 8.9, 0, 1, 1.3, 0x6a3a26);
      for (const z of [-10, -5, 0, 4.5]) aken(-11.6, y + 1.1, z, -H2, 1, 1.3, 0x6a3a26);
      for (const x of [2, 8, 14]) aken(x, y + 1.1, -4.6, PI, 1, 1.3, 0x6a3a26);
      // the drying tower chimney
      B(9, 5.5, .8, 11.4, 9.6, 3.4, TUME); B(8.8, 9.6, .6, 11.6, 9.9, 3.6, KIVI);
      H.uksJ(-7.5, y, 8.7, 0, 1.4, 2.3, 0x5a3420); K.uks(-7.5, 8.7, 0, { to: 'korts', label: 'Mine õllekööki', y, w: 1.5 });
      H.silt('HIIUMAA ÕLLEKÖÖK\nkoduõlu', 2.8, .8, -7.5, y + 3.1, 8.8, 0, { bg: '#5a3020', fg: '#f0e0b0' });
      for (const [x, z] of [[-10.4, 9.6], [-9.6, 9.7], [-5.2, 9.6]]) { const q = maa(x, z); toru(x, q, z, .34, .4, .5, PUIT, 10); toru(x, q + .5, z, .4, .34, .5, PUIT, 10); for (const h of [.12, .84]) toru(x, q + h, z, .39, .39, .06, RAUD, 10); K.ring(x, z, .42, q - 1, q + 1.2); }
      for (const x of [1.5, 6]) { const q = maa(x, 11); K.asi('laud_baar', x, 11, 0, { y: q }); for (const s of [-.8, .8]) { B(x - .8, q + .4, 11 + s - .15, x + .8, q + .46, 11 + s + .15, PUIT, true); for (const u of [-.65, .65]) B(x + u - .06, q, 11 + s - .1, x + u + .06, q + .4, 11 + s + .1, RAUD); K.iste(x, 11 + s, s < 0 ? 0 : PI, { h: .46, y: q }); } }
      K.tegu({ id: 'nuusuta', x: -5.2, z: 10.8, y: maa(-5.2, 10.8), r: 1.3, label: 'Nuusuta tünni', fn: () => ytle('nuusuta', ['humal ja kadakas', 'tühi. keegi on ette jõudnud', 'lõhnab nagu laupäev']) });
    },
    sees: {
      korts: {
        h: 3.6, tee(K) {
          const H = LaasHiiuv(K), { B, latt, toru, silt, ytle, korra } = H, G = K.G, o = K.o;
          H.tuba(-11.2, -6, -3.6, 8.4, 3.6, -7.5, 0x7a5a3c, PAAS, 0x5a4230);
          for (const z of [-3, 1, 5]) B(-11.2, 3.4, z - .12, -3.6, 3.6, z + .12, 0x3a2a1c);
          for (const z of [-2, 3.4]) H.aken(-11.2, 1.1, z, H2, 1, 1.2, 0x6a3a26, 0xa8c4d8);
          H.aken(-5, 1.1, 8.4, PI, 1, 1.2, 0x6a3a26, 0xa8c4d8);
          // the copper kettle over its fire
          B(-10.9, 0, -5.8, -8.9, .6, -3.8, TUME, true); toru(-9.9, .6, -4.8, .75, .85, 1.1, VASK, 14); toru(-9.9, 1.7, -4.8, .85, .15, .5, VASK, 14); latt([-9.9, 2.2, -4.8], [-9.9, 3.6, -4.8], .14, VASK); K.ring(-9.9, -4.8, .95);
          const aur = [0, 1, 2].map(() => { const m = K.mesh(new THREE.SphereGeometry(.12, 6, 4), K.mat(0xe8e8e8, { transparent: true, opacity: .35, depthWrite: false }), -9.9, 2, -4.8); K.lahti(m); return m; });
          K.tick((dt, t) => aur.forEach((m, i) => { const q = (t * .25 + i / 3) % 1; m.position.set(-9.9 + Math.sin(q * 5 + i) * .25, 2.1 + q * 1.3, -4.8 + .3); m.scale.setScalar(.5 + q); }));
          K.tegu({ id: 'katel', x: -8.4, z: -3.3, r: 1.4, label: 'Sega virret', fn: () => { ytle('katel', ['mull-mull', 'ei tohi näppu pista. pistsid', 'kadakaoksad käivad põhja']); korra('katel', 30, 'segasid õllevirret'); } });
          // bar, taps, casks on the back wall
          K.asi('baarilett', -5.3, -2.4, -H2, { w: 3.2 }); K.asi('olletapp', -5.3, -2.4, -H2, { y: 1.1, n: 3 });
          for (let i = 0; i < 4; i++) for (const h of [.45, 1.35]) { const z = -4 + i * 1.05, m = toru(0, 0, 0, .42, .42, .7, PUIT, 10); m.rotation.z = H2; m.position.set(-4, h, z); } K.takista(-4.4, 0, -4.5, -3.6, 1.8, -.4);
          silt('degusteerimine\nsorts 2 €', 1.5, .6, -6.5, 2.4, -5.98, 0, { bg: '#3a2014', fg: '#f0e0b0' });
          const kes = K.inimene({ x: -4.7, z: -2.4, a: -H2, pose: 'tootab', nimi: 'pruulija Tõnis', look: { top: 0x4a5a32, hair: 0x8a6a40, age: 52, beard: 1 }, jutt: ['koduõlu pole limonaad', 'saarlased teevad ka, aga valesti', 'kolm sorti ja siis istud', 'retsept on vanaisa oma, ei ütle'] });
          const SORDID = [['hele', 'mee moodi, petlik'], ['tume', 'nagu vedel leib'], ['kange', 'põlved läksid pehmeks']];
          K.tegu({ id: 'maitse', x: -6.6, z: -2.4, r: 1.4, label: () => G.who == 'habe' ? 'Küsi viina, 2 €' : `Maitse: ${SORDID[(o.n || 0) % 3][0]}, 2 €`, fn: () => { if (!G.maksa(2)) return G.say(kes, 'võlgu ei anna', 2.4); if (G.who == 'habe') { G.take('laua'); return G.say(kes, 'sulle ainult viina, tean küll', 2.4); } const s = SORDID[(o.n || 0) % 3]; o.n = (o.n || 0) + 1; G.take('beer'); G.drink('beer'); G.say(G.P, s[1], 2.8); if (o.n == 3) korra('maitse', 60, 'degusteerisid kõik kolm sorti'); } });
          for (const [x, z] of [[-9, 2], [-9, 5.8]]) { K.asi('laud_baar', x, z, 0); K.asi('pink', x, z - .85, 0); K.asi('pink', x, z + .85, PI); K.iste(x, z - .85, 0, { h: .46 }); K.iste(x, z + .85, PI, { h: .46 }); }
          K.inimene({ x: -9.3, z: 1.15, a: 0, pose: 'istub', nimi: 'taat Ants', look: { top: 0x3a4a6a, hair: 0xc8c4bc, age: 74 }, jutt: ['istun siin reedest saati', 'mis päev täna on', 'jalad ei kuula, pea on selge'] });
          K.valgus(-7.4, 3.1, -2, 0xffe0b0, 8, 13); K.valgus(-7.4, 3.1, 4, 0xffe0b0, 8, 13);
        }
      }
    }
  });
}
