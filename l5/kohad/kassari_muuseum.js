// Hiiumaa muuseumi Kassari maja: the limestone steward's house of the cattle manor with a porch and a tile roof, old farm tools in the yard and inside.
{
  const PI = Math.PI, H2 = PI / 2, PAAS = 0xcfc5a8, TUME = 0x8a8068, KIVI = 0x9a4632, PUIT = 0x8a5c34, RAUD = 0x34343a;
  const ader = (H, x, y, z) => { H.latt([x - .8, y + .55, z], [x + .7, y + .3, z], .1, PUIT); H.latt([x - .8, y + .55, z], [x - 1.2, y + 1, z - .2], .06, PUIT); H.latt([x - .8, y + .55, z], [x - 1.2, y + 1, z + .2], .06, PUIT); H.latt([x, y + .45, z], [x + .2, y, z], .08, RAUD); H.B(x + .05, y, z - .14, x + .45, y + .08, z + .14, RAUD); H.latt([x + .7, y + .3, z], [x + .7, y, z], .07, PUIT); };
  const ratas = (K, H, x, y, z, r) => { const m = K.mesh(new THREE.TorusGeometry(r, .06, 5, 14), K.mat(PUIT), x, y + r, z); for (let i = 0; i < 4; i++) { const a = i / 4 * PI; H.latt([x - Math.cos(a) * r, y + r - Math.sin(a) * r, z], [x + Math.cos(a) * r, y + r + Math.sin(a) * r, z], .05, PUIT); } H.B(x - .1, y + r - .1, z - .1, x + .1, y + r + .1, z + .1, RAUD); return m; };
  Koht({
    id: 'kassari_muuseum', nimi: 'Hiiumaa muuseumi Kassari ekspositsioon', x: -109604.6, z: 70615.8, a: 2.448, r: 24, kaugus: 350, etak: [154548], jata: false, takso: [-109590, 70598, -.7], tapp: [],
    valis(K) {
      const H = LaasHiiuv(K), { B, maa, aken, sein, katus, silt, ytle } = H, y = maa(0, 7);
      sein(-15.7, -11.2, 16, 3, 3.5, PAAS); sein(-2.7, 3, 2.6, 5.6, 2.9, PAAS);
      B(-15.8, -1.6, -11.3, 16.1, y + .35, 3.1, TUME); B(-2.8, -1.6, 3, 2.7, y + .2, 5.7, TUME);
      katus(-15.7, -11.2, 16, 3, 3.5, 7.6, 'x', KIVI, PAAS); katus(-2.7, 1, 2.6, 5.6, 2.9, 4.6, 'z', KIVI, 0xe0d8c0, { yle: .35 });
      for (const x of [-13.2, -10.2, -7.2, -4.4, 4.4, 7.2, 10.2, 13.2]) aken(x, y + 1, 3, 0, 1.1, 1.5);
      for (const x of [-12, -6, 0, 6, 12]) aken(x, y + 1, -11.2, PI, 1.1, 1.5);
      for (const z of [-7.6, -1]) { aken(-15.7, y + 1, z, -H2, 1.1, 1.5); aken(16, y + 1, z, H2, 1.1, 1.5); }
      for (const x of [-7, 8]) B(x - .4, 6, -4.6, x + .4, 8.4, -3.6, TUME);
      H.uksJ(0, y, 5.6, 0, 1.3, 2.25, 0x4a6a48); K.uks(0, 5.6, 0, { to: 'saal', label: 'Mine muuseumi', y, w: 1.4 });
      silt('HIIUMAA MUUSEUM\nKassari', 2, .55, 0, y + 2.6, 5.68, 0, { bg: '#2e3a2e' });
      // the yard: a plough, a cart wheel, a harrow, milk churns
      const Y = maa(-6, 7); ader(H, -6, Y, 7); K.takista(-7.3, Y - 1, 6.6, -5.2, Y + 1, 7.4);
      ratas(K, H, 4.6, maa(4.6, 3.4) + .02, 3.25, .65);
      const A = maa(7, 7.4); for (let i = 0; i < 4; i++) { B(6 + i * .5, A + .12, 6.6, 6.12 + i * .5, A + .24, 8.2, PUIT); for (let j = 0; j < 4; j++) B(6.02 + i * .5, A, 6.75 + j * .4, 6.1 + i * .5, A + .12, 6.83 + j * .4, RAUD); } B(5.9, A + .2, 6.9, 7.8, A + .3, 7, PUIT);
      for (const x of [-2.4, -2]) { const q = maa(x, 6.2); H.toru(x, q, 6.2, .17, .17, .55, 0xaab0b4); H.toru(x, q + .55, 6.2, .17, .1, .12, 0x8a9094); K.ring(x, 6.2, .2, q - 1, q + 1); }
      K.tegu({ id: 'ader', x: -6, z: 8.2, y: Y, r: 1.6, label: 'Vaata atra', fn: () => ytle('ader', ['hobune vedas, mees kirus', 'Opelist aeglasem, aga käivitub alati', 'kivi kivi otsas. kõik Hiiumaalt']) });
    },
    sees: {
      saal: {
        h: 3.4, tee(K) {
          const H = LaasHiiuv(K), { B, latt, toru, silt, ytle, korra } = H, G = K.G;
          H.tuba(-8, -7, 8, 5, 3.4, 0, 0x8a6a48, 0xe6dfcc);
          for (const x of [-4, 0, 4]) B(x - .12, 3.22, -7, x + .12, 3.4, 5, 0x6a4a30);
          for (const x of [-4.5, 4.5]) { H.aken(x, 1, 5, PI, 1.1, 1.4, 0xf4f2ea, 0xa8c4d8); H.aken(x, 1, -7, 0, 1.1, 1.4, 0xf4f2ea, 0xa8c4d8); }
          // along the walls: plough on a stand, harrow teeth, sickles, rakes, a flail
          B(-7.6, 0, -5.6, -4.6, .25, -4.2, 0x6a5a48, true); ader(H, -5.9, .25, -4.9);
          for (let i = 0; i < 5; i++) { const z = -2.6 + i * .7; latt([-7.92, .8, z], [-7.92, 2.4, z + .15], .05, PUIT); B(-7.95, 2.4, z - .1, -7.88, 2.48, z + .4, i % 2 ? RAUD : PUIT); }
          for (let i = 0; i < 4; i++) { const m = K.mesh(new THREE.TorusGeometry(.25, .025, 4, 10, PI), K.mat(RAUD), 7.93, 1.9, -3 + i * .8); m.rotation.y = H2; latt([7.93, 1.9, -3.25 + i * .8], [7.93, 1.6, -3.3 + i * .8], .05, PUIT); }
          B(5.4, 0, -6.6, 7.6, .7, -5.4, 0x6a5a48, true); for (let i = 0; i < 9; i++) latt([5.6 + i * .2, .72, -6.2], [5.9 + i * .2, .8, -5.6], .03, 0xd8b860);
          latt([5.6, .8, -6.4], [6.6, .8, -6], .06, PUIT); latt([6.6, .8, -6], [7.3, .8, -6.3], .1, PUIT);
          K.tegu({ id: 'koot', x: 6.4, z: -4.5, r: 1.4, label: 'Peksa koodiga vilja', fn: () => { G.fx('hit'); const n = ytle('koot', ['PAUH', 'PAUH PAUH', 'üks tera tuli lahti', 'käed villis, leiba ikka pole']); if (n == 3) korra('koot', 30, 'peksid vilja nagu vanasti'); } });
          // butter churn and spinning wheel
          toru(2.4, 0, -5.8, .32, .24, .9, 0xa87a48, 10); for (const h of [.15, .7]) toru(2.4, h, -5.8, .34, .33, .06, RAUD, 10); latt([2.4, .9, -5.8], [2.4, 1.6, -5.8], .05, PUIT); K.ring(2.4, -5.8, .36);
          K.tegu({ id: 'voi', x: 2.4, z: -4.9, r: 1.2, label: 'Tambi võid', fn: () => { const n = ytle('voi', ['mats mats mats', 'veel pole või', 'veel pole või', 'VÕI!']); if (n == 4) korra('voi', 40, 'tegid võid'); } });
          ratas(K, H, -1.6, .35, -5.9, .42); B(-2.2, .4, -6.05, -.6, .5, -5.75, PUIT); for (const x of [-2.1, -.7]) latt([x, 0, -5.9], [x, .45, -5.9], .06, PUIT); K.takista(-2.3, 0, -6.2, -.5, 1.2, -5.6);
          K.tegu({ id: 'vokk', x: -1.6, z: -4.9, r: 1.2, label: 'Käi vokki', fn: () => ytle('vokk', ['vurr', 'lõng läks sõlme', 'vanaema oleks löönud']) });
          silt('PÕLLUTÖÖRIISTAD\nära näpi (näpi natuke)', 2.6, .7, -.2, 2.4, -6.98, 0, { bg: '#4a3a28' });
          K.asi('pink', 6.8, 1.4, -H2); K.iste(6.8, 1.4, -H2, { h: .46 });
          K.inimene({ x: -3.4, z: 1.2, a: .9, nimi: 'giid Õie', look: { top: 0x3f6a5a, hair: 0xb8b0a4, age: 61, woman: true, glasses: 1 }, jutt: ['see oli karjamõisa valitseja maja', 'adraga kündsid, koodiga peksid', 'telefoni siis polnud, inimesed töötasid', 'õunaaias võib jalutada'] });
          K.valgus(-3, 3, -1, 0xfff0d8, 8, 14); K.valgus(3.5, 3, -2, 0xfff0d8, 8, 14);
        }
      }
    }
  });
}
