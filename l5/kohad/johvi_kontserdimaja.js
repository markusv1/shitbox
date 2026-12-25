// Jõhvi concert house: the old culture palace rebuilt in 2005, glass front towards the promenade, white blocks behind; inside the foyer, the concert hall and the cinema. Frame: the middle of the glass front, +z out (north-west), +x south-west.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X = 152604, Z = 3468.5, A = -2.138;
  const VALGE = 0xeeece6, HALL = 0xb8bcc0, TUME = 0x2a2e36, KLAAS = 0x5f8ca8, PUIT = 0xb07840, PUNANE = 0x9a2434, KOLLANE = 0xf2c860;
  const silt = (K, t, w, h, x, y, z, a, bg, fg = '#ffffff') => { const m = K.silt(t, w, h, { bg, fg }); m.position.set(x, y, z); m.rotation.y = a; return m; };
  const utle = (K, id, x, z, label, kes, read, p, t, y = 0) => K.tegu({ id, x, z, y, r: 1.3, label, fn() { const g = K.G, s = K.o; g.say(kes || g.P, K.pick(read), 2.6); if (p && !s[id]) { s[id] = 1; g.add(p, t); } } });
  const tuba = (K, x0, x1, z0, z1, h, porand, sein, lagi = TUME) => { const B = (a, b, c, d, e, f, col, s = false) => K.box(a, b, c, d, e, f, K.mat(col), s); K.pind(x0, z0, x1, z1, 0); B(x0, -.2, z0, x1, 0, z1, porand); B(x0, h, z0, x1, h + .15, z1, lagi); for (const [a, b, c, d] of [[x0 - .2, z0, x0, z1], [x1, z0, x1 + .2, z1], [x0, z0 - .2, x1, z0], [x0, z1, x1, z1 + .2]]) B(a, 0, b, c, h, d, sein, true); return B; };
  const toolid = (K, B, xs, zs, a, col) => { for (const z of zs) for (const x of xs) { const s = Math.cos(a); B(x - .3, .4, z - .25, x + .3, .48, z + .25, col); B(x - .3, .48, z - s * .3 - .05, x + .3, 1.05, z - s * .3 + .05, col); B(x - .05, 0, z - .05, x + .05, .4, z + .05, TUME); K.takista(x - .33, 0, z - .32, x + .33, .8, z + .32); K.iste(x, z, a, { h: .48 }); } };

  Koht({
    id: 'johvi_kontserdimaja', nimi: 'Jõhvi kontserdimaja', x: X, z: Z, a: A, r: 60, kaugus: 600, etak: [295510], takso: [152560, 3447, A],
    valis(K) {
      const maa = (x, z) => { const [a, b] = K.linna(x, z); return World.ground(a, b) - World.ground(X, Z); };
      const B = (x0, y0, z0, x1, y1, z1, col, s = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(col), s);
      const klaas = K.mat(KLAAS, { emissive: 0x1a3040 }), hele = K.mat(0xd8b878, { emissive: 0x6a5028 });
      const sein = (x0, z0, x1, z1, y0, y1, nx, nz) => { const L = Math.hypot(x1 - x0, z1 - z0), n = Math.round(L / 2.4), vert = Math.abs(nx) > .5, o = (q, d) => [x0 + (x1 - x0) * q + nx * d, z0 + (z1 - z0) * q + nz * d];
        const riba = (q0, q1, a, b, m, d) => { const [ax, az] = o(q0, d), [bx, bz] = o(q1, d); K.box(Math.min(ax, bx) - (vert ? .03 : 0), a, Math.min(az, bz) - (vert ? 0 : .03), Math.max(ax, bx) + (vert ? .03 : 0), b, Math.max(az, bz) + (vert ? 0 : .03), m, false); };
        riba(0, 1, y0, y1, klaas, 0); for (let i = 0; i < n; i += 1) if ((i * 7) % 5 < 2) riba((i + .1) / n, (i + .9) / n, .7, 3.6, hele, .04);
        for (let i = 0; i <= n; i++) { const q = i / n, w = .07 / L; riba(Math.max(0, q - w), Math.min(1, q + w), y0, y1, K.mat(VALGE), .12); }
        for (let y = y0; y <= y1 + .1; y += (y1 - y0) / 3) riba(0, 1, y - .1, y + .1, K.mat(VALGE), .09); };
      B(-21.4, -1.5, -36.5, 21.4, .25, -.02, HALL); B(-39.2, -1.5, -34, -21.4, .25, -3.4, HALL); B(-27.2, -1.5, -54.6, 39, .25, -36.5, HALL);
      B(-21.2, .25, -36.5, 21.2, 12.4, -.3, VALGE); B(-21.6, 12.4, -36.5, 21.6, 13, .6, VALGE);
      B(-39, .25, -33.9, -21.2, 9.4, -3.6, VALGE); B(-39.4, 9.4, -34.2, -21.2, 9.9, -3.2, HALL);
      B(-27.2, .25, -54.6, 39, 13.6, -36.5, VALGE); B(-12, 13.6, -52, 14, 22, -38, HALL); B(-12.3, 22, -52.3, 14.3, 22.6, -37.7, TUME);
      K.takista(-21.4, -2, -36.5, 21.4, 13, 0); K.takista(-39.2, -2, -34, -21.4, 10, -3.4); K.takista(-27.2, -2, -54.6, 39, 14, -36.5);
      sein(-21.2, -.18, 21.2, -.18, .25, 12.4, 0, 1); sein(21.3, -.3, 21.3, -36.4, .25, 12.4, 1, 0); sein(-39.1, -3.5, -21.4, -3.5, .25, 9.4, 0, 1);
      for (const y of [2.2, 5.6, 9]) for (let x = -24; x < 36; x += 4.5) B(x, y, -54.68, x + 2, y + 1.8, -54.6, TUME);
      B(-6, 3.5, -.2, 6, 3.8, 3.4, TUME); for (const x of [-5.6, 5.6]) B(x - .1, -.3, 2.9, x + .1, 3.5, 3.1, HALL, true);
      B(-2.6, .12, -.1, 2.6, 3.2, .06, TUME); for (const x of [-1.25, 1.25]) { B(x - 1.1, .2, .06, x + 1.1, 3.05, .09, 0x9fc4d8); B(x - .05, 1, .09, x + .05, 1.7, .15, VALGE); }
      B(-6, -.5, -.02, 6, .12, 2.6, 0xc4c0b6); K.pind(-6, 0, 6, 2.6, .12);
      silt(K, 'JÕHVI KONTSERDIMAJA', 18, 1.5, 0, 11.2, .66, 0, '#eeece6', '#2a2e36'); silt(K, 'KINO AMADEEUZ', 5, .8, -30, 8.4, -3.1, 0, '#9a2434', '#f2c860');
      silt(K, 'TÄNA\nSÜMFOONIAORKESTER\nKINOS: RONGI RÖÖV', 3.4, 2.4, 10.5, 2.1, .15, 0, '#2a2e36', '#f2c860');
      K.uks(0, .2, 0, { to: 'fuajee', label: 'Mine kontserdimajja', y: .12, w: 3 });
      for (const x of [-14, -12, -10]) { const y = maa(x, 4); B(x - .06, y, 3.94, x + .06, y + 7, 4.06, HALL, true); B(x + .06, y + 5.4, 3.97, x + 1.5, y + 6.9, 4.03, [PUNANE, KOLLANE, KLAAS][(x + 14) / 2]); }
      for (const x of [-18, 16]) { const y = maa(x, 5); B(x - 1, y + .4, 4.75, x + 1, y + .48, 5.25, PUIT); for (const e of [-.85, .85]) B(x + e - .05, y, 4.85, x + e + .05, y + .4, 5.15, TUME); K.takista(x - 1, y, 4.75, x + 1, y + .4, 5.25); K.iste(x, 5, 0, { h: .48, y }); }
      const y = maa(7, 5), piilur = K.inimene({ x: 7, z: 5, y, a: -.3, pose: 'seisab', nimi: 'lõõtsamees Ants', look: { age: 67, hair: 0xd8d4cc, beard: true, top: 0x3a4438 }, jutt: ['sees on akustika, väljas tuul', 'mind lavale ei lastud', 'viis eurot, mängin vaiksemalt'] });
      B(6.75, y + 1, 5.22, 7.25, y + 1.4, 5.45, PUNANE);
      K.tegu({ id: 'lootsa', x: 7, z: 6.4, y: maa(7, 6.4), r: 1.3, label: 'Anna lõõtsamehele 1 €', fn() { const g = K.G, s = K.o; if (!g.maksa(1)) return g.say(piilur, 'plaksuta siis vähemalt'); g.fx('choir'); g.say(piilur, K.pick(['see lugu on sulle', 'valss, pane tähele', 'tii ta taa, tii ta taa']), 2.8); if (!s.lootsa) { s.lootsa = 1; g.add(30, 'toetasid lõõtsameest'); } } });
    },
    sees: {
      fuajee: {
        h: 6, tee(K) {
          const B = tuba(K, -18, 18, -13, 0, 6, 0xd8cfc0, 0xeeece6, VALGE);
          for (let x = -18; x < 18; x += 3) { B(x - .05, 0, -.05, x + .05, 6, 0, HALL); if (Math.abs(x + 1.5) > 3) B(x + .1, .9, -.04, x + 2.9, 5.6, -.02, 0x9fc4d8); }
          B(-2.6, 0, -.06, 2.6, 3.2, -.02, TUME); for (const x of [-1.25, 1.25]) B(x - 1.1, .1, -.08, x + 1.1, 3.05, -.06, 0x9fc4d8);
          K.uks(0, -.2, PI, { to: null, label: 'Mine välja', w: 3 });
          B(-2.4, 0, -13, 2.4, 3.4, -12.94, PUIT); silt(K, 'SUUR SAAL', 3.6, .6, 0, 4, -12.9, 0, '#2a2e36', '#f2c860'); K.uks(0, -12.85, 0, { to: 'saal', label: 'Mine saali', w: 3 });
          B(-18, 0, -8.4, -17.94, 3, -5.6, PUNANE); silt(K, 'KINO', 2.4, .7, -17.9, 3.6, -7, H2, '#9a2434', '#f2c860'); K.uks(-17.85, -7, H2, { to: 'kino', label: 'Mine kinno', w: 2.4 });
          for (const x of [-8, 8]) { K.mesh(K.cyl(.4, .4, 6, 14), K.mat(VALGE), x, 3, -7); K.ring(x, -7, .4, 0, 6); }
          B(12, 0, -10.5, 13, 1.05, -4.5, PUIT, true); B(11.9, 1.05, -10.55, 13.1, 1.12, -4.45, TUME); silt(K, 'KOHVIK NOOT', 3.6, .6, 17.95, 3, -7.5, -H2, '#2a2e36', '#f2c860');
          B(17.5, 0, -10, 18, 2.2, -5, TUME, true); for (let i = 0; i < 14; i++) K.mesh(K.cyl(.07, .07, .34, 6), K.mat([0x3a6a3a, 0x8a5a20, 0xd8c040][i % 3]), 17.42, 1.5, -9.6 + i * .33);
          K.asi('kohvimasin', 12.5, -9.5, -H2, { y: 1.12 });
          const baar = K.inimene({ x: 14.5, z: -7.5, a: -H2, pose: 'tootab', nimi: 'baaridaam Alina', look: { age: 29, woman: true, hair: 0x2a1a10, top: TUME }, jutt: ['vaheajaks ette tellida v', 'kohv ja kook', 'saali joogiga ei lubata', 'etendus algab kohe'] });
          K.tegu({ id: 'limps', x: 10.8, z: -8.5, r: 1.3, label: 'Joo limonaadi 2 €', fn() { const g = K.G, s = K.o; if (!g.maksa(2)) return g.say(baar, 'kraanivesi on tasuta'); g.fx('gulp'); g.say(g.P, K.pick(['peen inimene olen', 'mullid ja kultuur', 'väike klaas, suur hind']), 2.6); if (!s.limps) { s.limps = 1; g.add(30, 'jõid vaheajal limonaadi'); } } });
          K.tegu({ id: 'kook', x: 10.8, z: -5.8, r: 1.3, label: 'Söö kooki 3 €', fn() { const g = K.G, s = K.o; if (!g.maksa(3)) return g.say(baar, 'kook ootab'); g.fx('gulp'); g.say(g.P, K.pick(['kohupiimane', 'puru jäi habemesse', 'väga kultuurne kook']), 2.6); if (!s.kook) { s.kook = 1; g.add(20, 'sõid kohviku kooki'); } } });
          for (const [x, col, c2] of [[-14, 0x2f6fb0, KOLLANE], [-10, PUNANE, VALGE], [-6, 0x3f7a4a, 0xe8902a]]) { B(x - 1.3, 1.2, -13, x + 1.3, 3.2, -12.92, TUME); B(x - 1.15, 1.35, -12.93, x + 1.15, 3.05, -12.9, col); K.mesh(new T.CircleGeometry(.45, 12), K.mat(c2), x + .3, 2.3, -12.88); }
          utle(K, 'galerii', -10, -11.6, 'Vaata näitust', null, ['see on lehm v', 'sügav, ma ei saa aru', 'minu lapsepõlv, peaaegu'], 25, 'käisid galeriis');
          B(5, 0, -12.2, 10, 1.05, -11.4, PUIT, true); B(5, 2, -13, 10, 2.1, -12.9, HALL); for (let i = 0; i < 9; i++) B(5.3 + i * .5, 1.1, -12.95, 5.65 + i * .5, 2, -12.75, [TUME, PUNANE, 0x3a5a7a, 0x6a5a3a][i % 4]); silt(K, 'GARDEROOB', 2.6, .4, 7.5, 2.6, -12.9, 0, '#2a2e36');
          const riidehoid = K.inimene({ x: 8.5, z: -12.5, a: 0, pose: 'seisab', nimi: 'garderoobitädi Faina', look: { age: 70, woman: true, hair: 0xc8c4bc, top: 0x3a3a5a }, jutt: ['number ära kaota', 'jope siia, poiss', 'saalis ei köhita', 'mütsi ka'] });
          utle(K, 'jope', 6.5, -10.5, 'Anna jope ära', riidehoid, ['number kolmteist', 'see haiseb bensiini järele', 'taskus on vorst v'], 10, 'jätsid jope garderoobi');
          for (const x of [-9, 9]) K.valgus(x, 4.6, -6, 0xfff0d8, 9, 16);
        }
      },
      saal: {
        h: 7.5, tee(K) {
          const B = tuba(K, -11, 11, -35, -13.2, 7.5, 0x8a5c34, 0xa86c38);
          for (const x of [-11, 10.94]) for (let z = -33; z < -15; z += 3) B(x, 1.2, z, x + .06, 6.5, z + 1.4, 0xc8904c);
          K.uks(0, -13.4, PI, { to: 'fuajee', label: 'Mine fuajeesse', w: 3 }); B(-1.6, 0, -13.26, 1.6, 3.2, -13.2, TUME);
          B(-11, 0, -35, 11, .9, -29, 0x5a3818, true); B(-11, .9, -29.1, 11, .94, -29, KOLLANE);
          for (let i = 0; i < 9; i++) K.mesh(K.cyl(.17, .17, 2 + Math.sin(i / 8 * PI) * 2.2, 8), K.mat(0xc8ccd2), -4 + i, 2.6 + Math.sin(i / 8 * PI) * 1.1, -34.7);
          const muusik = (x, z, col, nimi, jutt) => K.inimene({ x, z, y: .9, a: 0, pose: 'tootab', nimi, jutt, look: { age: 30 + (x * 7 & 15), woman: x > 0, hair: col, top: 0x14141a } });
          const juht = K.inimene({ x: 0, z: -30, y: .9, a: PI, pose: 'tootab', nimi: 'dirigent Mihhail', look: { age: 58, hair: 0xe0e0e0, top: 0x14141a }, jutt: ['raz, dva, ja läks', 'vaiksemalt, vaskpuhkpillid', 'kes köhis'] });
          muusik(-4, -31.5, 0x3a2a1a, 'viiuldaja Juhan', ['keel läks katki']); muusik(4, -31.5, 0xd8b060, 'tšellist Vika', ['mul on raske pill']); muusik(-7, -32.5, 0x6a3a1a, 'trummar Gleb', ['oodake, mu koht']);
          for (const x of [-4.6, 3.4]) { B(x, 1.6, -31.3, x + .25, 2.1, -31.1, 0x8a4a1a); B(x + .1, 2.1, -31.22, x + .14, 2.5, -31.18, 0x2a1a0a); } K.mesh(K.cyl(.55, .55, .6, 12), K.mat(0xc07040), -8.2, 1.3, -32.5); K.mesh(K.cyl(.56, .56, .04, 12), K.mat(VALGE), -8.2, 1.62, -32.5);
          B(5.8, 1.7, -34, 8.6, 2, -32, 0x0c0c10); for (const [x, z] of [[6, -33.8], [8.4, -33.8], [7.2, -32.2]]) B(x - .07, .9, z - .07, x + .07, 1.7, z + .07, 0x0c0c10);
          toolid(K, B, [-7.5, -6.5, -5.5, -4.5, -3.5, -2.5, 2.5, 3.5, 4.5, 5.5, 6.5, 7.5], [-17, -19.4, -21.8, -24.2], PI, PUNANE);
          const naaber = K.inimene({ x: -2.5, z: -21.8, a: PI, pose: 'istub', nimi: 'proua Valentina', look: { age: 63, woman: true, hair: 0x8a2a2a, top: 0x1a4a5a }, jutt: ['pššš', 'tšaikovski, kuula', 'telefon hääletuks', 'plaksuta õigel ajal'] });
          utle(K, 'plaksuta', 0, -22, 'Plaksuta', naaber, ['VALE KOHT', 'see oli paus, mitte lõpp', 'nüüd vaatavad kõik'], 25, 'plaksutasid keset lugu');
          utle(K, 'dirigent', 0, -27.6, 'Telli lugu', juht, ['meil pole seda', 'Tšiki-briki ei mängi', 'hea küll, lõpus'], 20, 'tellisid dirigendilt loo');
          utle(K, 'kuula', 9.3, -27.6, 'Kuula orkestrit', null, ['kananahk, päriselt', 'viiul nutab', 'peaaegu jäin magama'], 40, 'kuulasid kontserdi ära');
          K.valgus(0, 6, -31, 0xffdca8, 11, 14); K.valgus(0, 6.5, -21, 0xffe8c8, 6, 16);
        }
      },
      kino: {
        h: 5, tee(K) {
          const B = tuba(K, -39, -19.5, -30, -4, 5, 0x3a1c24, 0x241a22);
          B(-19.56, 0, -8.2, -19.5, 3, -5.8, TUME); K.uks(-19.7, -7, -H2, { to: 'fuajee', label: 'Mine fuajeesse', w: 2.4 });
          B(-35, 1, -30, -23.5, 4.5, -29.92, VALGE);
          B(-34.8, 1.2, -29.93, -23.7, 2.2, -29.9, 0xc89040); B(-34.8, 2.2, -29.93, -23.7, 4.3, -29.9, 0x7ab0d0); K.mesh(new T.CircleGeometry(.35, 12), K.mat(KOLLANE), -25, 3.6, -29.89);
          const rong = new T.Group(); for (const [x, y, w, h, c] of [[0, 2.45, 1.4, .5, 0x1a1a1e], [-.3, 2.85, .5, .4, 0x1a1a1e], [.5, 2.85, .2, .35, 0x2a2a30], [-1.6, 2.4, 1.2, .45, PUNANE], [-3, 2.4, 1.2, .45, 0x6a3a1a]]) { const m = new T.Mesh(new T.PlaneGeometry(w, h), K.mat(c)); m.position.set(x, y, 0); rong.add(m); } rong.position.set(-30, 0, -29.88); K.g.add(rong); K.lahti(rong);
          K.tick((dt, t) => { rong.position.x = -30.8 + (t * .9) % 6; });
          toolid(K, B, [-34, -33, -32, -31, -27.5, -26.5, -25.5, -24.5], [-21, -18, -15, -12], PI, 0x8a1c30);
          const vend = K.inimene({ x: -31, z: -18, a: PI, pose: 'istub', nimi: 'filmisõber Pavel', look: { age: 33, hair: 0x1a1410, top: 0x44503a }, jutt: ['pea eest ära', 'see rong tuleb kolm korda', 'ma olen seda näinud', 'popkorni ei jaga'] });
          B(-22.6, 0, -7, -21.4, 1.1, -5.4, PUNANE, true); B(-22.5, 1.1, -6.6, -21.5, 1.7, -5.8, 0xf4e0a0);
          K.tegu({ id: 'popkorn', x: -22, z: -8.3, r: 1.3, label: 'Osta popkorni 3 €', fn() { const g = K.G, s = K.o; if (!g.maksa(3)) return g.say(g.P, 'raha on otsas'); g.fx('gulp'); g.say(g.P, K.pick(['soolane', 'pool läks põrandale', 'krõbistan meelega']), 2.6); if (!s.popkorn) { s.popkorn = 1; g.add(20, 'sõid kinos popkorni'); } } });
          utle(K, 'film', -29, -23.5, 'Vaata filmi', null, ['rong sõidab, röövlit pole', 'põnev, koguaeg rong', 'lõpus ta suudleb hobust'], 30, 'vaatasid filmi ära');
          utle(K, 'krobista', -29.2, -18, 'Krõbista kommipaberit', vend, ['PŠŠŠ', 'mees, päriselt', 'anna siia see komm']);
          K.valgus(-29, 3.5, -27, 0xbfd8ff, 7, 16); K.valgus(-24, 3.5, -10, 0xff9a7a, 3, 10);
        }
      }
    }
  });
}
