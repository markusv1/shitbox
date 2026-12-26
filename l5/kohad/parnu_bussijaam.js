// Pärnu bussijaam (2018): the long low glass station with wood-slat piers by the door, buses and a shelter on the platforms behind; inside a waiting hall with the ticket window, the pirukas counter and summer tourists. Frame: middle of the house, +z south to the platforms.
{
  const T = THREE, PI = Math.PI, H = 7.9;
  const NURGAD = [[43, 8.8], [-40.5, 6.5], [-43, -2.5], [-5.2, -5], [-5.5, -7.5], [4, -8.2], [4, -5.5], [42, -7.5]];
  const KL = 0x6f93aa, RA = 0x2e353c, VA = 0xe6e8e6, PU = 0xa8713e, KA = 0x54585e;
  const silt = (K, s, w, h, x, y, z, a, o) => { const m = K.silt(s, w, h, o); m.position.set(x, y, z); m.rotation.y = a; K.g.add(m); };
  const kere = (K, lahe) => {
    const klaas = K.mat(KL, { emissive: 0x1c2b36 }), box = (x0, y0, z0, x1, y1, z1, c) => K.box(x0, y0, z0, x1, y1, z1, typeof c == 'number' ? K.mat(c) : c, false);
    NURGAD.forEach(([ax, az], i) => {
      const [bx, bz] = NURGAD[(i + 1) % NURGAD.length], L = Math.hypot(bx - ax, bz - az), a = Math.atan2(-(bz - az), bx - ax), mx = (ax + bx) / 2, mz = (az + bz) / 2;
      K.kastR(mx, mz, a, L / 2, .15, -.4, H - .5, klaas, lahe);
      if (!lahe) return;
      K.kastR(mx, mz, a, L / 2 + .1, .2, -.4, .35, K.mat(RA), false); K.kastR(mx, mz, a, L / 2 + .1, .2, 3.65, 4.35, K.mat(RA), false); K.kastR(mx, mz, a, L / 2 + .35, .5, H - .55, H, K.mat(VA), false);
      for (let j = 1, n = Math.round(L / 2); j < n; j++) K.kastR(ax + (bx - ax) * j / n, az + (bz - az) * j / n, a, .04, .2, .35, H - .55, K.mat(VA), false);
    });
    box(-40, H - .2, -2.4, 40, H - .15, 6.3, KA); box(-5, H - .2, -7.6, 3.6, H - .15, -2.4, KA);
  };
  const buss = (K, x, z, a, col, nr, koht) => {
    const c = Math.cos(a), s = Math.sin(a), B = (u0, y0, w0, u1, y1, w1, m) => { const u = (u0 + u1) / 2, w = (w0 + w1) / 2; K.kastR(x + u * c + w * s, z - u * s + w * c, a, (u1 - u0) / 2, (w1 - w0) / 2, y0, y1, K.mat(m), false); };
    B(-1.3, .45, -5.5, 1.3, 1.5, 5.5, col); B(-1.27, 1.5, -5.4, 1.27, 2.55, 5.4, 0x24333f); B(-1.32, 2.55, -5.5, 1.32, 3.1, 5.5, VA); for (let w = -5.4; w <= 5.4; w += 1.8) B(-1.31, 1.5, w - .06, 1.31, 2.55, w + .06, col);
    for (const w of [-3.6, 3.6]) for (const u of [-1.25, 1.25]) { const q = K.mesh(new T.CylinderGeometry(.5, .5, .35, 10), K.mat(0x17181a), x + u * c + w * s, .5, z - u * s + w * c); q.rotation.set(0, a, PI / 2, 'YXZ'); }
    for (const u of [-.8, .8]) { B(u - .2, .75, 5.5, u + .2, .95, 5.54, 0xfff2c0); B(u - .2, .75, -5.54, u + .2, .95, -5.5, 0xc03028); }
    K.kastR(x, z, a, 1.35, 5.55, 0, 3.1, null, true);
    silt(K, nr, 2.2, .4, x + 5.56 * s, 2.82, z + 5.56 * c, a, { bg: '#15181b', fg: '#ffb020' }); silt(K, koht, 3.6, .55, x + 1.34 * c, 1.05, z - 1.34 * s, a + PI / 2, { bg: '#f4f2ea', fg: '#1f5a8a' });
  };

  Koht({
    id: 'parnu_bussijaam', nimi: 'Pärnu bussijaam', x: -12465, z: 116163, a: 0, r: 46, kaugus: 450, etak: [7542547], takso: [-12466, 116146, PI / 2],
    valis(K) {
      const box = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), s);
      kere(K, 1);
      // wood slats by the entrance and the two doors
      for (const [x0, x1] of [[-5.4, -2.2], [1.2, 3.8]]) for (let x = x0; x < x1; x += .4) box(x, 0, -8.75, x + .22, H + .25, -8.35, PU);
      box(-2.2, 3, -9.4, 1.2, 3.25, -7.9, RA); for (const x of [-1.75, -.45]) box(x, 0, -8.3, x + 1.1, 2.5, -8.2, 0x1d2a34);
      box(10.9, 0, 7.95, 13.1, 2.5, 8.2, 0x1d2a34); box(10.5, 3, 7.9, 13.5, 3.2, 9.2, RA);
      silt(K, 'PÄRNU BUSSIJAAM', 13, 1.1, -14, 4, -6.66, PI + .0, { bg: '#1c2f44', fg: '#ffffff' }); silt(K, 'PILETID · PIRUKAD', 7, .6, 12, 4, -7.4, PI, { bg: '#f4c430', fg: '#2a1c0c' }); silt(K, 'PÄRNU BUSSIJAAM', 11, 1, -10, 4, 7.72, -.027, { bg: '#1c2f44', fg: '#ffffff' });
      K.uks(-.7, -8.3, PI, { to: 'ootesaal', label: 'Mine jaama', w: 2.4 }); K.uks(12, 8.2, 0, { to: 'ootesaal', label: 'Mine jaama', w: 2.2 });
      // platforms: shelter with numbered posts, benches and two buses
      box(-22, 2.9, 12, 22, 3.05, 14.6, RA); for (let x = -21; x <= 21; x += 7) { box(x - .08, 0, 12.2, x + .08, 2.9, 12.36, KA, true); }
      [-17.5, -10.5, -3.5, 3.5, 17.5].forEach((x, i) => silt(K, String(i + 1), .8, .6, x, 2.55, 14.62, 0, { bg: '#1f5a8a', fg: '#ffffff' }));
      for (const x of [-14, -7, 7]) { box(x - 1, .42, 12.5, x + 1, .5, 13, PU, true); box(x - .9, 0, 12.6, x - .8, .42, 12.9, RA); box(x + .8, 0, 12.6, x + .9, .42, 12.9, RA); K.iste(x, 12.75, 0, { h: .5 }); }
      buss(K, -13, 18.5, PI / 2, 0x2f7a4a, '1 TALLINN', 'LUX ESKPRES'); buss(K, 16, 19, PI / 2, 0xc03a30, '4 KIHNU', 'PEAAEGU KIHNU');
      K.tegu({ id: 'ajad', x: 3.5, z: 13.6, r: 1.6, label: 'Loe sõiduaegu', fn: () => { const n = K.o.ajad = (K.o.ajad || 0) + 1; K.G.say(K.G.P, ['tallinn 14:05. või eile', 'riia buss. peaks tulema', 'kihnu bussiga mereni ja siis ujud'][(n - 1) % 3], 2.6); } });
      K.tegu({ id: 'koputa_buss', x: -13, z: 16.2, r: 1.8, label: 'Koputa bussi uksele', fn: () => K.G.say(K.G.P, 'juht teeb näo et magab', 2.4) });
      K.inimene({ x: -4, z: 13.4, a: 0, nimi: 'turist', pose: 'seisab', jutt: ['kus siin meri on v', 'mul on ujumisrõngas juba kaelas', 'suvepealinn. ma tulin kohale'], look: { top: 0xe8b040, hair: 0x6a4a2a, age: 30 } });
    },
    kauge(K) { kere(K, 0); },
    sees: {
      ootesaal: { h: 3.6, valgus: { taevas: 0xf4f8ff, maa: 0x8a8478 }, tee(K) {
        const G = () => K.G, box = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, typeof c == 'number' ? K.mat(c) : c, s), ytle = (who, s) => G().say(who, s, 2.6);
        const valge = K.mat(0xe9ebe8, { emissive: 0x1a1a18 }), taevas = K.mat(0xbfe0f4, { emissive: 0x6a8a9c });
        K.pind(-20, -4.6, 20, 5.5, 0); for (let i = 0; i < 20; i++) for (let j = 0; j < 5; j++) box(-20 + i * 2, -.1, -4.6 + j * 2.02, -18 + i * 2, 0, -2.58 + j * 2.02, (i + j) % 2 ? 0x9c9a94 : 0xa6a49d);
        K.sein(-20, -4.6, 20, -4.6, { m: valge }); K.sein(-20, 5.5, 20, 5.5, { m: valge }); K.sein(-20, -4.6, -20, 5.5, { m: valge }); K.sein(20, -4.6, 20, 5.5, { m: valge }); box(-20, 3.6, -4.6, 20, 3.7, 5.5, 0xd8dad6);
        for (let x = -17; x <= 17; x += 3.4) { if (Math.abs(x + .7) > 2.4) box(x - 1.3, .9, -4.55, x + 1.3, 2.9, -4.52, taevas); if (Math.abs(x - 12) > 2.4) box(x - 1.3, .9, 5.42, x + 1.3, 2.9, 5.45, taevas); box(x - .6, 3.55, -.2, x + .6, 3.6, .2, K.mat(0xffffff, { emissive: 0xcfcabc })); }
        box(-1.8, 0, -4.55, .4, 2.3, -4.53, 0x1d2a34); box(10.9, 0, 5.4, 13.1, 2.3, 5.43, 0x1d2a34);
        K.uks(-.7, -4.55, 0, { to: null, label: 'Mine tänavale', w: 2.2 }); K.uks(12, 5.45, PI, { to: null, label: 'Mine perroonile', w: 2.2 });
        silt(K, 'PERROONID 1-5 →', 2.6, .4, 12, 2.7, 5.38, PI, { bg: '#1f5a8a', fg: '#ffffff' });
        // ticket window
        box(-19.9, 0, -2, -16.6, 1.05, -1.6, PU, true); box(-17, 0, -4.5, -16.6, 1.05, -1.6, PU, true); box(-19.9, 2.4, -2, -16.6, 2.8, -1.6, 0x1c2f44); silt(K, 'PILETID', 2.2, .34, -18.3, 2.6, -1.58, 0, { bg: '#1c2f44', fg: '#ffffff' });
        const mari = K.inimene({ x: -18.3, z: -3, a: 0, nimi: 'kassapidaja Mari', pose: 'seisab', jutt: ['pilet v', 'edasi-tagasi on odavam kui ainult tagasi', 'suvel on kõik täis, seisa püsti'], look: { top: 0x2a4a7a, hair: 0x8a5a2a, age: 44 } });
        K.tegu({ id: 'pilet', x: -18.3, z: -.9, r: 1.5, label: 'Osta pilet (2 €)', fn: () => { if (!G().maksa(2)) return ytle(mari, 'raha enne, siis sõit'); const n = K.o.pilet = (K.o.pilet || 0) + 1; ytle(mari, ['tallinna. vaata et maha ei maga', 'võru. kes sinna tahab', 'riiga. pass on v', 'järgmisse peatusse. kõnni parem'][(n - 1) % 4]); if (n == 1) G().add(30, 'ostsid bussipileti'); } });
        // pirukas counter
        K.asi('vitriin', 16.5, -2.2, 0); box(14.5, 0, -2.6, 15.7, 1, -1.9, PU, true); box(17.4, 0, -2.6, 19.9, 1, -1.9, PU, true);
        for (let i = 0; i < 6; i++) box(17.6 + i * .34, 1, -2.4, 17.84 + i * .34, 1.09, -2.1, 0xc8883a);
        silt(K, 'PIRUKAD 1.50', 2.4, .4, 17, 2.5, -4.5, 0, { bg: '#f4c430', fg: '#2a1c0c' });
        const reet = K.inimene({ x: 18.4, z: -3.4, a: 0, nimi: 'piruka-Reet', pose: 'seisab', jutt: ['lihapirukas. liha on sees, lubadus', 'kapsaga on ka', 'soe on, eile oli veel soojem'], look: { top: 0xc8485a, hair: 0xd8c090, age: 58 } });
        K.tegu({ id: 'pirukas', x: 18.4, z: -1.1, r: 1.5, label: 'Osta pirukas (1.50 €)', fn: () => { if (G().S.hand) return ytle(G().P, 'käed on täis'); if (!G().maksa(1.5)) return ytle(reet, 'tühja kõhuga tuled ja tühja taskuga'); G().item.pirukas ||= { n: 'pirukas', sook: 1, joob: 0, make: () => { const g = new T.Group(); World.mesh(new T.SphereGeometry(.07, 8, 6), K.mat(0xc8883a), 0, .02, 0, g).scale.set(1.5, .7, 1); return g; } }; G().take('pirukas'); ytle(reet, 'head isu. ära bussis puista'); } });
        // seats, machine, board, people
        for (const x of [-10, -5.5, 4, 8.5]) { K.asi('ootetoolid', x, 1.2, 0); K.asi('ootetoolid', x, .2, PI); }
        K.asi('automaat', -13, -4, 0); K.asi('prygikast', -11.8, -4.1, 0); K.asi('lill', 19.3, 4.8, 0); K.asi('lill', -19.3, 4.8, 0);
        box(4.4, 1.7, -4.55, 8.6, 3.2, -4.5, 0x15181b); ['TALLINN 14:05', 'TARTU 14:30', 'RIIA 15:00  HILINEB', 'RAND  jala'].forEach((s, i) => silt(K, s, 3.8, .3, 6.5, 2.95 - i * .34, -4.49, 0, { bg: '#15181b', fg: '#ffb020' }));
        K.tegu({ id: 'tabel', x: 6.5, z: -3.3, r: 1.5, label: 'Vaata tablood', fn: () => ytle(G().P, 'riia hilineb. nagu alati') });
        K.tegu({ id: 'kohv', x: -13, z: -2.9, r: 1.3, label: 'Osta automaadikohv (1 €)', fn: () => { if (!G().maksa(1)) return ytle(G().P, 'automaat ei anna võlgu'); G().fx?.('gulp'); ytle(G().P, 'maitseb nagu buss'); } });
        const tur = K.inimene({ x: -5.5, z: 1.2, a: 0, nimi: 'turist Jari', pose: 'istub', jutt: ['missä on ranta', 'ma ostin juba kolm mütsi', 'siin on halvasti vähe saunu'], look: { top: 0x3a8ac0, hair: 0xe0c070, age: 40 } });
        K.inimene({ x: 8.5, z: 1.2, a: 0, nimi: 'memm Õie', pose: 'istub', jutt: ['ootan bussi kella kaheteistkümnest', 'poja juurde. ta ei tea veel', 'noored istuvad telefonis, mina istun pingil'], look: { top: 0x6a4a6a, hair: 0xd8d8d8, age: 76 } });
        K.inimene({ x: 2, z: 3, a: PI, nimi: 'rannaline', pose: 'seisab', jutt: ['rand on täis. tulin ära', 'päike põletas ühe poole', 'jäätis sulas kotti'], look: { top: 0xf08050, hair: 0x3a2a1a, age: 24 } });
        K.tegu({ id: 'rand', x: -4.3, z: 2.2, r: 1.2, label: 'Näita teed randa', fn: () => { ytle(G().P, 'otse, siis mere juurest märjaks'); ytle(tur, 'kiitos'); if (!K.o.tee) { K.o.tee = 1; G().add(20, 'juhatasid turisti'); } } });
        K.valgus(-12, 3.2, 0, 0xfff4e0, 8, 16); K.valgus(0, 3.2, 0, 0xfff4e0, 8, 16); K.valgus(13, 3.2, 0, 0xfff4e0, 8, 16);
      } },
    },
  });
}
