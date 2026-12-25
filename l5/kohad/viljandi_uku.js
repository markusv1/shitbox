// The big shopping centre on Tallinna street in Viljandi (twisted name): its long grey walls on the real outline, signs, carts and a sausage cart by the entrance; inside a mall passage and a grocery. Frame: the middle of the entrance, +z out to the street.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const PUNA = 0xc4202a, VALGE = 0xf2f0ea, HALL = 0x9aa0a6, TUME = 0x2e3034;
  const PIIR = [[-20.8, -96.8], [-5.9, -97.8], [8, -123.2], [27.6, -125.4], [36, -12.9], [28, -12.3], [24, -17.9], [20.2, -10.5], [21.6, -9.7], [16.9, 0], [-16.9, 0], [-16.4, -11.3], [-34.9, -9.6], [-34.5, -17.3], [-67.4, -18.5], [-67.5, -11.3], [-73.8, -11.6], [-73.9, -9], [-88, -9.4], [-86.2, -59.9], [-71.2, -59.4], [-71.2, -56.9], [-48, -56.3], [-47.9, -65.4], [-37.7, -65.2], [-37.5, -74.6], [-40.9, -119.2], [-22.8, -120.5]];
  Koht({
    id: 'viljandi_uku', nimi: 'Kuku keskus', x: 51470.6, z: 117030.4, a: -.17, r: 130, kaugus: 450, etak: [6649297], takso: [51474, 117046, 1.37],
    kauge(K) { const V = Vil2(K); V.piir(PIIR, 0, 11, 0xd8d6d0, { lagi: 0x6a6c70, serv: PUNA }); },
    valis(K) {
      const V = Vil2(K), { B, maa, G } = V;
      V.piir(PIIR, -1, 11, 0xd8d6d0, { lagi: 0x6a6c70, serv: PUNA });
      PIIR.forEach(([x0, z0], i) => { const [x1, z1] = PIIR[(i + 1) % PIIR.length], L = Math.hypot(x1 - x0, z1 - z0), a = Math.atan2(z0 - z1, x1 - x0); if (L < 6) return; const x = (x0 + x1) / 2, z = (z0 + z1) / 2, s = Math.sin(a), q = Math.cos(a); for (const [y0, y1, m] of [[-.5, 1, 0x8a8c90], [7.2, 8.4, 0x34465a]]) K.kastR(x + s * .23, z + q * .23, a, L / 2 - .3, .03, y0, y1, V.c(m), false); });
      for (const x of [-13.5, -9.5, 9.5, 13.5]) V.aken(x, .24, .9, 3, 2.6, 0, { raam: HALL, klaas: 0x6a8aa0 });
      B(-7, 3.3, .2, 7, 6, .35, PUNA); V.silt('KUKU KESKUS', 11, 1.9, 0, 4.65, .38, 0, { bg: '#c4202a', fg: '#ffffff' });
      B(-3, 3, 0, 3, 3.15, 2.4, TUME); for (const x of [-2.9, 2.9]) B(x - .07, -.3, 2.2, x + .07, 3, 2.34, HALL, true);
      for (const x of [-1.5, .05]) B(x, 0, .22, x + 1.45, 2.6, .26, 0x6a8aa0); V.silt('RIMI', 3.4, 1, -11.5, 5, .3, 0, { bg: '#ffffff', fg: '#c4202a' });
      for (let i = 0; i < 5; i++) K.asi('kary', 5.4, 1.2 + i * .55, PI, { y: maa(5.4, 1.2 + i * .55) });
      const y = maa(-7, 4); B(-8, y + .5, 3.4, -6.2, y + 1.1, 4.3, PUNA, true); for (const x of [-7.8, -6.4]) B(x - .22, y, 3.5, x + .22, y + .5, 4.2, TUME); B(-8.2, y + 2.3, 3.2, -6, y + 2.45, 4.5, 0xe8b020); for (const x of [-8, -6.2]) B(x, y + 1.1, 3.45, x + .05, y + 2.3, 3.5, HALL);
      V.silt('VIINER 2 €', 1.6, .35, -7.1, y + 2.05, 4.52, 0, { bg: '#f2f0ea', fg: '#7a1a10' });
      const mees = K.inimene({ x: -7.1, y, z: 2.7, a: 0, pose: 'tootab', nimi: 'viineri Volli', look: { age: 52, hair: 0x4a3a2a, top: VALGE }, jutt: ['sinep on tasuta, teine sinep ka', 'parklas sinu autot pole, vaatasin', 'viiner on värske. eile ka oli'] });
      V.tegu('viiner', -7.1, 5.2, 'Osta viiner 2 €', () => { const g = G(); if (!g.maksa(2)) return g.say(mees, 'nuusutamine tasuta, ülejäänu mitte'); g.fx('gulp'); V.ytle(null, 'krõks', 'sinep läks ninna', 'parim asi terves parklas'); }, { y, r: 1.5 });
      K.uks(0, .3, 0, { to: 'galerii', label: 'Mine keskusesse', w: 2.8 });
    },
    sees: {
      galerii: {
        h: 4.2, tee(K) {
          const V = Vil2(K), { B, G } = V, o = K.o;
          V.tuba(-10, -14, 10, 0, 4.2, VALGE, 0xc8c2b4, 0xe8e8e4);
          for (const [z, x, nimi, bg, a] of [[-4, -10, 'SOKID', '#2a6a4a', H2], [-10, -10, 'TELEFONID', '#2a3a6a', H2], [-4, 10, 'APTEEK', '#2e8a3a', -H2], [-10, 10, 'LILLED', '#8a2a5a', -H2]]) { const s = Math.sign(x); B(x - s * .04 - .03, .1, z - 2.4, x - s * .04 + .03, 2.7, z + 2.4, 0x9ac0d0); for (const d of [-2.4, 0, 2.4]) B(x - s * .12 - .05, 0, z + d - .05, x - s * .12 + .05, 2.8, z + d + .05, TUME); V.silt(nimi, 3.4, .7, x - s * .16, 3.25, z, a, { bg, fg: '#ffffff' }); }
          V.tegu('sokid', -9, -4, 'Vaata sokke', () => V.ytle(null, 'kolm paari viie eest', 'üks sokk on alati üksik', 'maasikamustriga. ei'));
          V.tegu('telefon', -9, -10, 'Näpi telefone', () => V.ytle(null, 'kett on küljes', 'sõpradele ei helista nagunii', 'aku seitse protsenti, nagu mul'));
          V.tegu('apteek', 9, -4, 'Küsi pohmellirohtu', () => V.ytle(null, 'vesi ja häbi, ütles apteeker', 'retsepti pole, saad kommi'));
          V.tegu('lilled', 9, -10, 'Nuusuta lilli', () => V.ytle(null, 'APTŠIH', 'lõhnab nagu võlg naise ees'));
          B(-3.4, 0, -8.6, -2, 1.7, -7.4, 0x7a3a9a, true); B(-3.3, 1.7, -8.5, -2.1, 2.6, -7.5, 0x9ac4e8); B(-3.4, 2.6, -8.6, -2, 3, -7.4, 0x7a3a9a);
          for (let i = 0; i < 4; i++) K.mesh(K.sph(.17), V.c([0xc89050, 0xe85a8a, 0xf2e040, 0x5ac06a][i]), -3.1 + i * .26, 1.9, -8 + (i % 2) * .2);
          V.tegu('haara', -2.7, -6.6, 'Haara karu 1 €', () => { const g = G(); if (!g.maksa(1)) return g.say(g.P, 'isegi euro pole'); g.fx('clank'); const n = o.haara = (o.haara || 0) + 1; if (n % 7 == 0) { g.add(70, 'võitsid masinast karu'); g.toast('KARU KÄES'); } else V.ytle(null, 'libises ära', 'haarats on väsinud', 'peaaegu. jälle peaaegu'); });
          B(2.2, 0, -8.4, 3.4, .45, -7.4, TUME, true); B(2.2, .45, -8.4, 3.4, 1.3, -8.15, TUME); K.iste(2.8, -7.8, 0, { h: .47 });
          V.tegu('mass', 2.8, -6.6, 'Osta massaaž 1 €', () => { const g = G(); if (!g.maksa(1)) return g.say(g.P, 'tool ei tööta tasuta'); for (let i = 0; i < 4; i++) g.hiljem(i * .5, () => g.fx('clank')); V.ytle(null, 'b-r-r-r selg', 'neerud vahetasid kohta', 'hea oli. häbi ka'); g.varu.elu?.lahe(10); });
          K.asi('pink', 0, -11, 0); K.asi('lill', -1.6, -11, 0); K.asi('lill', 1.6, -11, 0);
          K.inimene({ x: 6, z: -12, a: -.6, nimi: 'ootav mees Raivo', pose: 'seisab', look: { age: 48, hair: 0x6a5a4a, top: 0x4a5a6a }, jutt: ['naine läks korraks sokke vaatama', 'see oli enne jõule. eelmisi', 'pink on minu, aga võid seista'] });
          K.inimene({ x: -6, z: -2.4, a: .9, nimi: 'proua Helju', pose: 'seisab', look: { age: 72, woman: true, hair: 0xe0dcd4, top: 0x7a2a4a, skirt: 1 }, jutt: ['soodukas lõpeb täna, nagu iga päev', 'poiss, sul on särk pahupidi', 'vanasti oli siin põld'] });
          K.uks(0, -.08, PI, { to: null, label: 'Mine õue', w: 2.8 }); for (const x of [-1.5, .05]) B(x, 0, -.04, x + 1.45, 2.6, 0, 0x9ac4e8);
          K.uks(0, -13.92, 0, { to: 'toidupood', label: 'Mine toidupoodi', w: 3 }); B(-1.6, 0, -14, 1.6, 2.7, -13.96, TUME); V.silt('RIMI', 2.2, .7, 0, 3.3, -13.93, 0, { bg: '#c4202a', fg: '#ffffff' });
        }
      },
      toidupood: {
        h: 4, tee(K) {
          const V = Vil2(K), { B, G } = V;
          V.tuba(-10, -30, 10, -14.4, 4, 0xe8e6de, 0xb8b4aa, 0xdcdcd8);
          B(-10, 3, -30, 10, 3.4, -29.95, PUNA);
          for (const x of [-6, -2, 2]) for (const z of [-25.5, -22.5]) K.asi('riiul_pood', x, z, H2, { w: 2.6 });
          for (const x of [-7, -3.5, 0]) K.asi('kylmlett', x, -29.4, 0);
          K.asi('riiul_pood', 8, -26, -H2, { w: 3 }); K.asi('kassalint', 4, -18.5, H2); K.asi('isekassa', 8.6, -19, -H2); K.asi('korv', 6.5, -15.4, 0); K.asi('kary', -7, -16, 0);
          const kassa = K.inimene({ x: 2.6, z: -18.5, a: H2, pose: 'tootab', nimi: 'kassapidaja Merle', look: { age: 38, woman: true, hair: 0x8a3a2a, top: PUNA }, jutt: ['boonuskaart on v', 'kilekoti saad raha eest', 'dokumenti ei küsi, näost näha', 'järgmine kassa on kinni, nagu kõik'] });
          const osta = (id, x, z, hind, label, joo, ...utle) => V.tegu(id, x, z, label, () => { const g = G(); if (!g.maksa(hind)) return g.say(kassa, 'ilma rahata ainult vaatad'); g.fx('gulp'); if (joo && g.S) { g.S.drunk = Math.min(100, (g.S.drunk || 0) + 10); g.S.joodud = (g.S.joodud || 0) + 1; } V.ytle(null, ...utle); });
          osta('olu', -3.5, -28, 2, 'Võta õlu 2 €', 1, 'riiulikülm', 'see oli degusteerimine', 'ahh');
          osta('kohuke', 0, -28, 1, 'Osta kohuke 1 €', 0, 'vanilje. klassika', 'kadus ühe ampsuga');
          osta('leib', 8 - 1.3, -26, 2, 'Näksi leiba 2 €', 0, 'must leib, kodu maitse', 'koorik enne');
          V.tegu('piiks', 7.4, -19, 'Piiksuta isekassas', () => { G().fx('clank'); V.ytle(null, 'OOTAMATU ESE PAKKIMISALAL', 'kutsu teenindaja', 'piiks. piiks. häbi'); });
          K.inimene({ x: -4, z: -20, a: PI, nimi: 'kärumees Toivo', pose: 'seisab', look: { age: 55, hair: 0x555555, top: 0x3a6a3a }, jutt: ['naise nimekiri on kahepoolne', 'hapukoort oli kolme sorti, võtsin vale', 'ma olen siin teist tundi'] });
          K.uks(0, -14.48, PI, { to: 'galerii', label: 'Mine galeriisse', w: 3 }); B(-1.6, 0, -14.44, 1.6, 2.7, -14.4, TUME);
        }
      }
    }
  });
}
