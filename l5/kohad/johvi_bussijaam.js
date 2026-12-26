// Jõhvi bus station: platforms with shelters and buses on the paving by the red Jewe centre, the waiting hall with ticket window and pie counter inside it. Frame: the west wall of the centre, +z out to the platforms, +x south along the wall.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X = 152307.8, Z = 3092.8, A = -1.1504;
  const VALGE = 0xf1efe8, TUME = 0x2b2e34, HALL = 0x6a7078, PUIT = 0x8a5c34, PUNANE = 0xc0262e, KOLLANE = 0xf2c230, KLAAS = 0x9fc4d8;
  const osta = (K, id, x, z, label, hind, kes, read, p, t) => K.tegu({ id, x, z, r: 1.3, label: `${label} ${hind} €`, fn() { const g = K.G, s = K.o; if (!g.maksa(hind)) return g.say(kes, 'raha enne, kallis'); g.fx('gulp'); g.say(g.P, K.pick(read), 2.6); s[id] = (s[id] || 0) + 1; if (s[id] == 1) g.add(p, t); } });
  const utle = (K, id, x, z, label, kes, read, p, t, y = 0) => K.tegu({ id, x, z, y, r: 1.4, label, fn() { const g = K.G, s = K.o; g.say(kes || g.P, K.pick(read), 2.6); if (p && !s[id]) { s[id] = 1; g.add(p, t); } } });
  const silt = (K, t, w, h, x, y, z, a, bg, fg = '#ffffff') => { const m = K.silt(t, w, h, { bg, fg }); m.position.set(x, y, z); m.rotation.y = a; return m; };

  Koht({
    id: 'johvi_bussijaam', nimi: 'Jõhvi bussijaam', x: X, z: Z, a: A, r: 40, kaugus: 350, etak: [], jata: true, takso: [152270, 3086, A],
    valis(K) {
      const maa = (x, z) => { const [a, b] = K.linna(x, z); return World.ground(a, b) - World.ground(X, Z); };
      const B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(col), s);
      { const x = -12, y = maa(x, 1); B(x - 3.5, y + 3, -.1, x + 3.5, y + 3.25, 2.6, VALGE); for (const e of [-3.3, 3.3]) B(x + e - .07, y - .2, 2.3, x + e + .07, y + 3, 2.45, HALL, true);
        B(x - 1.5, y, -.06, x + 1.5, y + 2.7, .14, TUME); for (const e of [-.72, .72]) B(x + e - .65, y + .1, .14, x + e + .65, y + 2.55, .17, KLAAS);
        silt(K, 'JÕHVI BUSSIJAAM', 6.6, .8, x, y + 3.8, .12, 0, '#f1efe8', '#c0262e'); silt(K, 'PIRUKAD · ПИРОЖКИ', 3, .45, x, y + 2.8, .2, 0, '#f2c230', '#2b2e34');
        K.uks(x, .2, 0, { to: 'saal', label: 'Mine ootesaali', y, w: 2.4 }); }
      for (const [x, nr, kuhu] of [[-24, '1', 'NARVA'], [-6, '2', 'TALLINN'], [12, '3', 'TOILA']]) {
        const y = maa(x, 13);
        for (let e = -6; e < 6; e += 3) { const h = maa(x + e + 1.5, 13) + .16; B(x + e, h - .6, 11.6, x + e + 3, h, 14.4, 0xb4b0a6); K.pind(x + e, 11.6, x + e + 3, 14.4, h); B(x + e, h, 14.25, x + e + 3, h + .012, 14.4, KOLLANE); }
        for (const e of [-3, 3]) B(x + e - .06, y, 11.8, x + e + .06, y + 2.7, 11.92, HALL, true);
        B(x - 3.3, y + 2.7, 11.5, x + 3.3, y + 2.85, 14, TUME); B(x - 3, y + .9, 11.75, x + 3, y + 2.1, 11.8, KLAAS, true);
        B(x - 2, y + .55, 12.2, x + 2, y + .65, 12.65, PUIT); for (const e of [-1.8, 1.8]) B(x + e - .05, y, 12.3, x + e + .05, y + .55, 12.55, TUME); K.takista(x - 2, y, 12.2, x + 2, y + .5, 12.65); for (const e of [-1.1, 1.1]) K.iste(x + e, 12.45, 0, { h: .5, y: y + .16 - .0 });
        silt(K, `${nr}  ${kuhu}`, 3, .55, x, y + 3.15, 13.95, 0, '#c0262e');
      }
      const buss = (x, z, col, triip, kiri) => { const y = maa(x, z);
        B(x - 5.6, y + .45, z - 1.25, x + 5.6, y + 1.55, z + 1.25, col); B(x - 5.55, y + 1.55, z - 1.22, x + 5.55, y + 2.55, z + 1.22, 0x1c252e); B(x - 5.6, y + 2.55, z - 1.25, x + 5.6, y + 3.1, z + 1.25, col); B(x - 3, y + 3.1, z - .8, x + 2, y + 3.3, z + .8, HALL);
        B(x - 5.62, y + 1, z - 1.27, x + 5.62, y + 1.25, z + 1.27, triip); for (let i = -4.1; i < 5; i += 1.65) B(x + i - .06, y + 1.55, z - 1.26, x + i + .06, y + 2.55, z + 1.26, col);
        for (const e of [-4.6, 4.3]) B(x + e - .6, y + .45, z - 1.29, x + e + .6, y + 2.4, z - 1.24, TUME);
        for (const e of [-3.7, 3.5]) for (const s of [-1.1, 1.1]) K.mesh(K.cyl(.52, .52, .34, 10), K.mat(0x18191b), x + e, y + .52, z + s).rotation.x = H2;
        for (const s of [-.8, .8]) { B(x - 5.64, y + .7, z + s - .2, x - 5.6, y + .9, z + s + .2, 0xfff0c0); B(x + 5.6, y + .7, z + s - .2, x + 5.64, y + .9, z + s + .2, PUNANE); }
        silt(K, kiri, 3.6, .42, x, y + 2.82, z - 1.27, PI, '#0b1018', '#ffd23a'); K.takista(x - 5.7, y - .5, z - 1.35, x + 5.7, y + 3.3, z + 1.35); };
      buss(-23, 16.4, VALGE, PUNANE, 'NARVA · LUKS EKSPRESS'); buss(11, 16.4, 0x2f7a5a, KOLLANE, 'TOILA · TUULE LIINID');
      { const x = 2.5, z = 6, y = maa(x, z); B(x - 1.1, y, z - .6, x + 1.1, y + 1, z + .6, PUNANE, true); B(x - 1.2, y + 1, z - .7, x + 1.2, y + 1.08, z + .7, VALGE); for (const e of [-1.1, 1.1]) B(x + e - .04, y + 1, z - .62, x + e + .04, y + 2.3, z - .54, HALL);
        B(x - 1.4, y + 2.3, z - 1, x + 1.4, y + 2.45, z + .9, KOLLANE); for (let i = 0; i < 6; i++) K.mesh(new T.SphereGeometry(.14, 6, 4), K.mat(0xc88a40), x - .8 + i * .32, y + 1.14, z + .2).scale.y = .55;
        const zina = K.inimene({ x, z: z - 1.2, y, a: 0, pose: 'tootab', nimi: 'pirukatädi Zina', look: { age: 64, woman: true, hair: 0xd8b060, top: 0x2f6fb0 }, jutt: ['горячие, soojad', 'kapsas, liha, moos', 'buss ootab, pirukas jahtub', 'kaks tükki, odavam ei saa'] });
        K.tegu({ id: 'letipirukas', x, z: z + 1.4, y, r: 1.3, label: 'Osta liha pirukas 2 €', fn() { const g = K.G, s = K.o; if (!g.maksa(2)) return g.say(zina, 'raha enne, kallis'); g.fx('gulp'); g.say(g.P, K.pick(['tuline, aga hea', 'liha oli päriselt sees', 'rasv jookseb käele']), 2.6); if (!s.pirukas) { s.pirukas = 1; g.add(20, 'sõid bussijaama piruka'); } } }); }
      const ootaja = (x, z, a, nimi, look, jutt) => K.inimene({ x, z, y: maa(x, z) + (z > 11.6 ? .16 : 0), a, nimi, look, jutt, pose: 'seisab' });
      const reisija = ootaja(-3, 13.6, 0, 'härra Valeri', { age: 61, hair: 0x9a968e, top: 0x3a4438 }, ['buss on kaksteist minutit hiljaks', 'ma ootan juba teist', 'Tallinnas pidavat soe olema']);
      ootaja(-27, 13.2, .4, 'õpilane Marek', { age: 17, hair: 0x2a1c14, top: 0xe06a1c }, ['koju Narva', 'telefonil kolm protsenti', 'mul pole sularaha']);
      utle(K, 'ootaja', -3, 14.2, 'Küsi bussi kohta', reisija, ['kohe tuleb, ütles kell üks', 'seisa siin, ära sega', 'see buss pole see buss'], 15, 'ootasid koos Valeriga', maa(-3, 14.2) + .16);
      utle(K, 'aeg', 16.5, 13, 'Loe sõiduplaani', null, ['narva iga tund, peaaegu', 'kuremäele korra päevas', 'viimane läks ära'], 15, 'lugesid bussiaegu', maa(16.5, 13) + .16);
      { const y = maa(17.4, 12); B(17.35, y, 12, 17.45, y + 2.4, 12.1, HALL, true); silt(K, 'VÄLJUB\n07:10 TALLINN\n08:00 NARVA\n09:30 KUREMÄE\n11:11 KODU', 1.3, 1.5, 17.4, y + 1.7, 12.13, 0, '#f1efe8', '#17181a'); }
    },
    sees: {
      saal: {
        h: 3.8, tee(K) {
          const B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(col), s), x0 = -22, x1 = -2, z0 = -11;
          K.pind(x0, z0, x1, 0, 0); B(x0, -.2, z0, x1, 0, .1, 0xc9c4ba); for (let x = x0; x < x1 - 1; x += 2) for (let z = z0; z < -1; z += 2) if ((x - x0 + z - z0) % 4) B(x, 0, z, x + 2, .006, z + 2, 0xa8a49c);
          B(x0, 3.8, z0, x1, 3.95, .1, VALGE);
          for (const [a, b, c, d] of [[x0 - .2, z0, x0, 0], [x1, z0, x1 + .2, 0], [x0, z0 - .2, x1, z0], [x0, 0, x1, .2]]) B(a, 0, b, c, 3.8, d, 0xe4e0d4, true);
          B(x0, 0, z0, x1, 1, z0 + .06, PUNANE); B(x0, 0, -.06, -13.5, 1, 0, PUNANE); B(-10.5, 0, -.06, x1, 1, 0, PUNANE);
          B(-13.3, 0, -.08, -10.7, 2.7, -.02, TUME); for (const e of [-.62, .62]) B(-12 + e - .55, .1, -.1, -12 + e + .55, 2.55, -.08, KLAAS);
          K.uks(-12, -.2, PI, { to: null, label: 'Mine platvormile', w: 2.4 });
          for (let x = x0 + 2; x < x1; x += 4) B(x - .7, 3.72, -6, x + .7, 3.8, -5.4, 0xfff6e0);
          B(x0, 0, -9, x0 + 1.6, 1.05, -5.5, PUIT, true); B(x0, 1.05, -9.05, x0 + 1.7, 1.12, -5.45, VALGE); B(x0 + 1.55, 1.12, -9, x0 + 1.6, 2.4, -5.5, 0xbfe0ee, false); for (const z of [-9, -7.25, -5.5]) B(x0 + 1.53, 1.12, z - .04, x0 + 1.64, 2.4, z + .04, HALL);
          silt(K, 'PILETID · КАССА', 3, .45, x0 + 1.62, 2.75, -7.25, H2, '#c0262e');
          const kass = K.inimene({ x: x0 + .8, z: -7.25, a: H2, pose: 'tootab', nimi: 'kassiir Irina', look: { age: 49, woman: true, hair: 0x6a2a1a, top: 0x2b4a7a }, jutt: ['здравствуйте, tere', 'kaart või raha', 'järgmine', 'kassa on kohe lõunal'] });
          utle(K, 'kassa', x0 + 2.6, -7.25, 'Küsi piletit', kass, ['juhilt saad, mine platvormile', 'tallinna, palun väga', 'sooduspilet, sina v']);
          B(x1 - 2.4, 0, -10, x1 - 1.6, 1.05, -5, PUNANE, true); B(x1 - 2.5, 1.05, -10.05, x1 - 1.5, 1.12, -4.95, VALGE); B(x1 - .5, 0, -10, x1, 2.4, -5, PUIT, true);
          for (let i = 0; i < 12; i++) K.mesh(new T.SphereGeometry(.14, 6, 4), K.mat(i % 3 ? 0xc88a40 : 0xa86a30), x1 - 2 + (i % 2) * .25, 1.2, -9.6 + i * .28).scale.y = .55; K.mesh(K.cyl(.22, .22, .5, 10), K.mat(0xc0c4c8), x1 - 2, 1.37, -5.5);
          silt(K, 'PIRUKAS 1 € · TEE 1 € · SELJANKA 4 €', 4.6, .5, x1 - .52, 2.75, -7.5, -H2, '#f2c230', '#2b2e34');
          const luba = K.inimene({ x: x1 - 1.1, z: -7.5, a: -H2, pose: 'tootab', nimi: 'puhvetiproua Luba', look: { age: 57, woman: true, hair: 0xe8d8a0, top: 0xf2f0e8 }, jutt: ['ahjust just', 'seljanka on tänane', 'istu ja söö rahus', 'jäägid võid kotti panna'] });
          osta(K, 'pirukas', x1 - 3.4, -9, 'Osta pirukas', 1, luba, ['kapsapirukas, ideaalne', 'veel soe', 'kõrvetas suulae'], 20, 'sõid ootamise piruka');
          osta(K, 'seljanka', x1 - 3.4, -6.2, 'Söö seljankat', 4, luba, ['hapu ja rammus', 'sidrun oli sees', 'pea sai korda'], 30, 'sõid seljanka');
          for (const x of [-16, -8.5]) for (const z of [-4, -7.6]) { const a = z < -6 ? 0 : PI, s = Math.cos(a); B(x - 1.6, .42, z - .25, x + 1.6, .49, z + .25, PUIT); B(x - 1.6, .6, z - s * .3 - .03, x + 1.6, 1.05, z - s * .3 + .03, PUIT); for (const e of [-1.4, 1.4]) B(x + e - .05, 0, z - .2, x + e + .05, .42, z + .2, TUME); K.takista(x - 1.6, 0, z - .34, x + 1.6, .9, z + .34); for (const e of [-.8, .8]) K.iste(x + e, z, a, { h: .49 }); }
          const sirje = K.inimene({ x: -15.2, z: -7.6, a: 0, pose: 'istub', nimi: 'tädi Sirje', look: { age: 68, woman: true, hair: 0xc8c4bc, top: 0x5a3a6a }, jutt: ['ootan teist tundi', 'ristsõna aitab', 'buss, mis buss', 'kott jala juures hoia'] });
          K.inimene({ x: -7.7, z: -4, a: PI, pose: 'magab', nimi: 'mees kotiga', look: { age: 40, hair: 0x3a2a1a, top: 0x44503a }, jutt: ['mmm', 'äratage Narvas'] });
          utle(K, 'ristsona', -13.8, -6.7, 'Aita ristsõnaga', sirje, ['viis tähte, sõidab rattail', 'pirukas, sobib küll', 'ei mahu, aga olgu'], 25, 'lahendasid ühe sõna');
          B(x1 - 3, 0, -1.6, x1 - 2, 1.9, -.6, 0x2f6fb0, true); silt(K, 'KOMMID', .9, .3, x1 - 2.5, 1.7, -1.62, PI, '#f2c230', '#2b2e34');
          K.tegu({ id: 'automaat', x: x1 - 2.5, z: -2.5, r: 1.2, label: 'Raputa automaati', fn() { const g = K.G, s = K.o; g.fx('clank'); g.say(g.P, K.pick(['šokolaad jäi rippu', 'münt kadus', 'tuli kaks korraga']), 2.4); if (!s.automaat) { s.automaat = 1; g.add(15, 'võitlesid automaadiga'); } } });
          silt(K, 'ÄRA JÄTA KOTTI · СУМКИ НЕ ОСТАВЛЯТЬ', 5, .4, -12, 2.9, z0 + .08, 0, '#f1efe8', '#c0262e');
          for (const x of [-17, -7]) K.valgus(x, 3.2, -6, 0xfff2e0, 7, 12);
        }
      }
    }
  });
}
