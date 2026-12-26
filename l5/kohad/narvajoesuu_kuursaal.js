// Narva-Jõesuu kursaal (1912), the wing that still stands: peeling cream plaster over brick, two floors of arched windows (empty or boarded), a broken mansard roof with bare rafters, the volute gable and the baroque helmet tower of its good days, a board with the old picture. One side door leads into what is left of a hall. Frame: the middle of the west front, +z out to Hele park.
{
  const PI = Math.PI, H = PI / 2;
  const P0 = [[-26.8, -15.1], [-19.7, -15.3], [-19.8, -13.2], [16.6, -13], [16.7, -15.1], [26.7, -15.1], [26.8, .1], [-26.8, -.2]];
  const sein = K => window.IDA.muster(K, 256, 256, g => { g.fillStyle = '#d9c99e'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 140; i++) { g.fillStyle = `rgba(${i % 2 ? '120,105,75' : '240,230,200'},.16)`; g.fillRect((i * 97) % 256, (i * 53) % 256, 8 + i % 23, 6 + i % 17); } for (const [x, y, w, h] of [[14, 170, 62, 44], [168, 40, 40, 58], [120, 214, 52, 34], [214, 150, 30, 30], [60, 60, 26, 20]]) { g.fillStyle = '#9a5a42'; g.beginPath(); g.moveTo(x, y + 6); g.lineTo(x + w * .4, y); g.lineTo(x + w, y + h * .3); g.lineTo(x + w * .8, y + h); g.lineTo(x + w * .2, y + h * .85); g.fill(); g.strokeStyle = '#c8b090'; g.lineWidth = 1.5; for (let j = y + 10; j < y + h - 6; j += 9) { g.beginPath(); g.moveTo(x + 10, j); g.lineTo(x + w - 12, j); g.stroke(); } } g.strokeStyle = '#6a5a44'; g.lineWidth = 2; g.beginPath(); g.moveTo(96, 0); g.lineTo(108, 44); g.lineTo(98, 80); g.lineTo(112, 124); g.stroke(); });
  Koht({
    id: 'narvajoesuu_kuursaal', nimi: 'Narva-Jõesuu kuursaal', x: 186895, z: -9965.6, a: -2.02, r: 40, kaugus: 600, etak: [641466], takso: [186885, -9970, -2.02],
    valis(K) {
      const IDA = window.IDA, P = IDA.pliiats(K), G = () => K.G, o = K.o;
      const krohv = sein(K);
      const VA = 0xe6ddc4, MUST = 0x1d1a18, LAUD = 0x8a6a46, KATUS = 0x6b4a40, ROOSTE = 0x7a5244, PUU = 0x4a3424;
      IDA.hoone(K, P, P0, 0, 8, krohv, K.mat(0x35302c), { bw: 7, bh: 8, aar: K.mat(VA), sokkel: K.mat(0x8a8276) });
      const aken = (x, y, z, a, w, h, liik) => {
        const c = Math.cos(a), s = Math.sin(a), q = (i, v, d) => [x + i * c + d * s, v, z - i * s + d * c], r = w / 2, t = y + h - r;
        const kaar = (m, rr, y0, d) => { P.nel(m, q(-rr, y0, d), q(rr, y0, d), q(rr, t, d), q(-rr, t, d)); for (let i = 0; i < 6; i++) { const u = i / 6 * PI, v = (i + 1) / 6 * PI; P.kolm(m, q(0, t, d), q(Math.cos(u) * rr, t + Math.sin(u) * rr, d), q(Math.cos(v) * rr, t + Math.sin(v) * rr, d)); } };
        kaar(VA, r + .2, y - .15, .03); kaar(MUST, r, y, .05);
        if (liik == 1) for (let i = 0; i < 5; i++) { const v = y + .1 + i * (t - y) / 5; P.nel(LAUD, q(-r - .05, v + (i % 2) * .1, .07), q(r + .05, v - (i % 2) * .08, .07), q(r + .05, v + .26, .07), q(-r - .05, v + .34, .07)); }
        else if (liik == 2) { P.nel(PUU, q(-.04, y, .07), q(.04, y, .07), q(.04, y + h, .07), q(-.04, y + h, .07)); P.nel(PUU, q(-r, t - .04, .07), q(r, t - .04, .07), q(r, t + .04, .07), q(-r, t + .04, .07)); }
        P.nel(VA, q(-r - .3, y - .3, .1), q(r + .3, y - .3, .1), q(r + .3, y - .15, .1), q(-r - .3, y - .15, .1));
      };
      let n = 0;
      for (let x = -24.5; x <= 24.6; x += 3.5) { if (Math.abs(x) < 8) continue; aken(x, 1, .02, 0, 1.7, 2.8, [1, 0, 2, 1, 1, 0][n % 6]); aken(x, 4.9, .02, 0, 1.5, 2.3, [0, 2, 0, 1][n % 4]); n++; }
      for (let x = -23; x <= 23.1; x += 4.6) { aken(x, 1, x > -18 && x < 15 ? -13.12 : -15.22, PI, 1.6, 2.7, n++ % 3); aken(x, 4.9, x > -18 && x < 15 ? -13.12 : -15.22, PI, 1.4, 2.2, n % 2 ? 0 : 1); }
      for (const [x, a] of [[26.83, H], [-26.83, -H]]) for (const z of [-11.5, -7.5, -3.5]) { const liik = n++ % 3; if (x < 0 || z != -3.5) aken(x, 1, z, a, 1.6, 2.7, liik); aken(x, 4.9, z, a, 1.4, 2.2, n % 3 ? 0 : 2); }
      P.kast(krohv, -7.4, 0, -1, 7.4, 9, 1); K.takista(-7.4, -1, -1, 7.4, 8, 1);
      for (const x of [-7.2, -2.8, 2.8, 7.2]) { P.kast(VA, x - .28, 0, 1, x + .28, 8.6, 1.18); P.kast(VA, x - .42, 8.2, 1, x + .42, 8.6, 1.28); }
      P.kast(VA, -7.7, 8.6, -1.2, 7.7, 9.05, 1.35);
      for (const [x, l] of [[-5, 1], [0, 2], [5, 1]]) { aken(x, .15, 1.02, 0, 2.2, 3.9, l); aken(x, 4.9, 1.02, 0, 1.9, 2.8, x ? 0 : 2); }
      const vil = [[-7.4, 9], [-7, 9.8], [-5.4, 10], [-4.2, 10.9], [-3.6, 12.4], [-2, 13.3], [0, 13.6], [2, 13.3], [3.6, 12.4], [4.2, 10.9], [5.4, 10], [7, 9.8], [7.4, 9]];
      for (let i = 0; i < vil.length - 1; i++) { const [a, b] = vil[i], [c, d] = vil[i + 1]; P.nel(krohv, [a, 9, 1.05], [c, 9, 1.05], [c, d, 1.05], [a, b, 1.05], [[a / 7, 0], [c / 7, 0], [c / 7, (d - 9) / 8], [a / 7, (b - 9) / 8]]); P.nel(ROOSTE, [c, 9, .55], [a, 9, .55], [a, b, .55], [c, d, .55]); P.nel(VA, [a, b, 1.2], [c, d, 1.2], [c, d, .5], [a, b, .5]); P.nel(VA, [a, b - .22, 1.2], [c, d - .22, 1.2], [c, d, 1.2], [a, b, 1.2]); }
      const ovaal = (x, y, z, rx, ry, m, d) => { for (let i = 0; i < 12; i++) { const u = i / 12 * PI * 2, v = (i + 1) / 12 * PI * 2; P.kolm(m, [x, y, z + d], [x + Math.cos(u) * rx, y + Math.sin(u) * ry, z + d], [x + Math.cos(v) * rx, y + Math.sin(v) * ry, z + d]); } };
      for (const [x, y, rx] of [[0, 11.3, 1.1], [-5.4, 9.5, .35], [5.4, 9.5, .35]]) { ovaal(x, y, 1.05, rx * 1.25, rx * .95, VA, .03); ovaal(x, y, 1.05, rx, rx * .72, MUST, .06); }
      const laud = (x0, x1, z, s, auk) => { const z1 = z - s * 1.6, z2 = -7.1; if (auk) { for (let x = x0 + .3; x < x1; x += 1.1) { P.kast(PUU, x - .08, 8, z1 - .08, x + .08, 10.8, z1 + .08); P.nel(PUU, [x - .08, 10.8, z1], [x + .08, 10.8, z1], [x + .08, 11.6, z2], [x - .08, 11.6, z2]); P.nel(PUU, [x + .08, 10.8, z1], [x - .08, 10.8, z1], [x - .08, 11.6, z2], [x + .08, 11.6, z2]); } P.kast(PUU, x0, 10.7, z1 - .1, x1, 10.9, z1 + .1); return; } const [a, b] = s > 0 ? [x0, x1] : [x1, x0]; P.nel(KATUS, [a, 8, z], [b, 8, z], [b, 10.8, z1], [a, 10.8, z1]); P.nel(ROOSTE, [a, 10.8, z1], [b, 10.8, z1], [b, 11.6, z2], [a, 11.6, z2]); };
      for (const [x0, x1, auk] of [[-26.8, -19, 0], [-19, -13, 1], [-13, -7.4, 0], [-7.4, 7.4, 0], [7.4, 12, 0], [12, 20.5, 1], [20.5, 26.8, 0]]) { laud(x0, x1, -.1, 1, auk); laud(x0, x1, x0 >= -19 && x1 <= 12 ? -13.1 : -15.1, -1, 0); }
      for (const [x, s] of [[26.8, 1], [-26.8, -1]]) { const p = [[-.1, 8], [-1.7, 10.8], [-7.1, 11.6], [-13.5, 10.8], [-15.1, 8]]; for (let i = 1; i < p.length - 1; i++) { const a = [x, p[0][1], p[0][0]], b = [x, p[i][1], p[i][0]], c = [x, p[i + 1][1], p[i + 1][0]]; s > 0 ? P.kolm(krohv, a, b, c) : P.kolm(krohv, a, c, b); } }
      for (const x of [-22, -10, 9, 23]) { P.kast(0x9a5a42, x - .4, 10, -8, x + .4, 12.6 + (x % 3) * .3, -7.2); P.kast(0x6a4034, x - .5, 12.4, -8.1, x + .5, 12.55, -7.1); }
      P.kast(krohv, -2.3, 9, -5.4, 2.3, 16, -1); P.kast(VA, -2.6, 15.8, -5.7, 2.6, 16.3, -.7);
      for (const [x, z, a] of [[0, -.98, 0], [0, -5.42, PI], [2.32, -3.2, H], [-2.32, -3.2, -H]]) aken(x, 13.4, z, a, 1.1, 2, 0);
      const kiiver = [[2.5, 16.3], [2.9, 17.3], [2.6, 18.4], [1.5, 19.3], [.9, 19.7], [.9, 21], [1.35, 21.4], [1.1, 22.1], [.3, 22.8], [.08, 25]];
      for (let i = 0; i < kiiver.length - 1; i++) P.toru(i == 4 ? MUST : i % 3 == 1 ? 0x8a6050 : 0x5f7a6e, 0, kiiver[i][1], -3.2, kiiver[i][0], kiiver[i + 1][0], kiiver[i + 1][1] - kiiver[i][1], 8);
      P.toru(0xc9a03a, 0, 25, -3.2, .25, 0, .5, 6);
      for (const [x, y, z, h] of [[-25.5, 7.8, -1.5, 2.6], [16, 8, -12, 1.8]]) { P.toru(0xe8e4d8, x, y, z, .12, .05, h, 5); P.toru(0x6f8a40, x, y + h * .5, z, h * .34, .05, h * .8, 6); }
      for (let i = 0; i < 26; i++) { const x = (i % 2 ? -1 : 1) * (9 + (i * 7.3) % 16), z = .5 + (i * .37) % 1.5, s = .12 + (i % 4) * .07; P.kast(i % 3 ? 0x9a5a42 : 0xb8ae98, x - s, 0, z - s * .7, x + s, s, z + s * .7); }
      for (const [x0, x1] of [[-26, -11], [11, 26]]) { for (let x = x0; x <= x1; x += 2.5) P.kast(0x7a7e82, x - .04, -.3, 3.96, x + .04, 1.25, 4.04); for (const y of [.5, 1.1]) P.kast(0x9aa0a4, x0, y, 3.98, x1, y + .06, 4.02); K.takista(x0, -1, 3.9, x1, 1.3, 4.1); }
      IDA.silt(K, 'VARISEMISOHT', -18, .85, 4.05, 0, 3, .5, { bg: '#f3c22b', fg: '#1d1a18' }); IDA.silt(K, 'MÜÜA EI OLE, LAGUNEB', 18, .85, 4.05, 0, 4.4, .5, { bg: '#fff', fg: '#c02a20' });
      const pilt = K.tex(256, 192, g => { g.fillStyle = '#e8ddc0'; g.fillRect(0, 0, 256, 192); g.strokeStyle = g.fillStyle = '#5a4430'; g.lineWidth = 3; g.strokeRect(6, 6, 244, 180); g.font = 'bold 20px serif'; g.textAlign = 'center'; g.fillText('KURSAAL 1912', 128, 30); g.lineWidth = 2; g.strokeRect(24, 108, 208, 46); g.beginPath(); g.moveTo(20, 108); g.lineTo(40, 86); g.lineTo(216, 86); g.lineTo(236, 108); g.stroke(); g.beginPath(); g.moveTo(96, 108); g.quadraticCurveTo(98, 74, 128, 72); g.quadraticCurveTo(158, 74, 160, 108); g.stroke(); g.strokeRect(116, 60, 24, 14); g.beginPath(); g.moveTo(116, 60); g.quadraticCurveTo(106, 46, 128, 44); g.quadraticCurveTo(150, 46, 140, 60); g.moveTo(128, 44); g.lineTo(128, 34); g.stroke(); for (let x = 36; x < 226; x += 17) { g.fillRect(x, 128, 8, 22); g.beginPath(); g.arc(x + 4, 128, 4, PI, 0); g.fill(); g.fillRect(x + 1, 92, 6, 10); } g.font = 'italic 15px serif'; g.fillText('tants iga õhtu, orkester', 128, 176); });
      const t = K.mesh(new K.T.PlaneGeometry(2.4, 1.8), pilt, 9, 1.7, 5.6); K.lahti(t);
      for (const x of [7.9, 10.1]) P.kast(PUU, x - .06, -.3, 5.5, x + .06, 2.6, 5.58); K.takista(7.8, -1, 5.45, 10.2, 2.6, 5.62);
      P.nel(0xb8ae9c, [-1.6, .04, 10], [1.6, .04, 10], [1.6, .04, 1], [-1.6, .04, 1]);
      K.asi('pink', -6.5, 7, 0); K.iste(-6.5, 7.05, 0, { h: .45 });
      IDA.uks(K, P, 26.85, -3.5, H, 0x6a5238, 1.4); K.uks(26.95, -3.5, H, { to: 'saal', label: 'Poe varemetesse', w: 1.4 });
      IDA.valvur(K); P.lopp();
      K.tegu({ id: 'silt', x: 9, z: 6.8, r: 1.6, label: 'Loe silti', fn: () => { const g = G(); g.say(g.P, ['siin tantsis terve Peterburi', 'piltidel on tal isegi aknad', 'sada aastat ja ikka püsti, peaaegu'][(o.silt = (o.silt || 0) + 1) % 3], 2.6); if (!o.loe) { o.loe = 1; g.add(30, 'lugesid ajalugu'); } } });
      K.tegu({ id: 'piilu', x: 5, z: 2, r: 1.4, label: 'Piilu aknast sisse', fn: () => { const g = G(); g.say(g.P, K.pick(['pime, ainult tuvi vaatab', 'seal on kroonlühtri koht, mitte lühtrit', 'keegi on sinna diivani unustanud', 'parkett oli, kunagi']), 2.6); if (!o.piilu) { o.piilu = 1; g.add(20, 'piilusid varemesse'); } } });
      K.tegu({ id: 'hoika', x: -5, z: 2.2, r: 1.4, label: 'Hõika sisse', fn: () => { const g = G(); g.say(g.P, 'HALLOO, KAS BAAR ON LAHTI', 1.8); g.hiljem(1.9, () => g.say(g.P, K.pick(['ahti... ahti... ahti', 'kaja ütles kinni', 'tuvid lendasid minema']), 2.4)); } });
      const helgi = K.inimene({ x: -8.6, z: 6.8, a: .5, nimi: 'proua Helgi', pose: 'seisab', jutt: ['mu vanaema tantsis siin valssi', 'igal aastal lubavad korda teha', 'torn oli nii uhke, küsi pildilt', 'varsti on kallim kui kuu'], look: { woman: true, top: 0x6a2f4a, hair: 0xdedad2, age: 81 } });
      K.tegu({ id: 'valss', x: 0, z: 6.5, r: 1.8, label: 'Tantsi varemete ees', fn: () => { const g = G(); const sc = IDA.hoia(K, { x: 0, z: 6.5, a: 0, sek: 6, pose: (m, t) => { m.armL?.rotation.set(-1.4, 0, .6); m.armR?.rotation.set(-1.4, 0, -.2); m.g.rotation.y += t * 2; }, lopp: () => { g.say(helgi, K.pick(['nagu vanasti, ainult halvemini', 'orkester oleks nutnud', 'tubli, sai tolmu lahti']), 2.6); if (!o.valss) { o.valss = 1; g.add(70, 'tantsisid kuursaali ees'); } } }); if (sc) g.say(g.P, 'üks kaks kolm, üks kaks kolm', 2.4); } });
    }, sees: {
      saal: { h: 5, valgus: { taevas: 0xd8d0c0, maa: 0x5a5048 }, tee(K) {
        const IDA = window.IDA, P = IDA.pliiats(K), G = () => K.G, o = K.o;
        IDA.tuba(K, P, 12, -11, 26.6, -2, 5, sein(K), K.mat(0x6a5238), K.mat(0x35302c));
        IDA.uks(K, P, 26.58, -3.5, -H, 0x6a5238, 1.4); K.uks(26.6, -3.5, -H, { to: null, label: 'Mine välja', w: 1.4 });
        for (let i = 0; i < 40; i++) { const x = 13 + (i * 5.3) % 9, z = -10.6 + (i * 1.9) % 2.4, r = .08 + (i % 4) * .06; P.kast(i % 3 ? 0x9a5a42 : 0xb8ae98, x - r, 0, z - r, x + r, r, z + r); }
        for (const [x, z] of [[14, -5], [17.5, -9], [23, -10]]) P.kast(0x4a3424, x - 1.3, 0, z - .1, x + 1.3, .12, z + .1);
        P.kast(0x1d1a18, 13, .7, -7.4, 14, 1.15, -5.6); for (const [x, z] of [[13.15, -7.2], [13.85, -5.8]]) P.kast(0x1d1a18, x - .08, 0, z - .08, x + .08, .7, z + .08); P.kast(0xe8e4d8, 14, .86, -7.3, 14.25, .92, -5.7); K.takista(13, 0, -7.4, 14.25, 1.15, -5.6);
        K.asi('pink', 19, -2.6, PI); K.iste(19, -2.65, PI, { h: .45 });
        const tuvi = K.inimene({ x: 16.5, z: -8.5, a: .4, nimi: 'tuvivaht Arvi', pose: 'seisab', jutt: ['lagi on laenuks', 'tuvid maksavad üüri, mitte mulle', 'siin oli parkett, nüüd on mina'], look: { top: 0x5a5a4a, hair: 0xb8b4aa, age: 67 } });
        K.tegu({ id: 'klaver', x: 14.9, z: -6.5, r: 1.3, label: 'Mängi katkist klaverit', fn: () => { const g = G(); g.fx?.('clank'); g.say(g.P, K.pick(['PLÄNN', 'üks klahv töötab, sellest piisab', 'valss ühe sõrmega']), 2.4); g.hiljem?.(2.2, () => g.say(tuvi, K.pick(['tuvid lahkusid protestiks', 'veel hullem kui vanasti']), 2.4)); if (!o.klaver) { o.klaver = 1; g.add(40, 'andsid varemetes kontserdi'); } } });
        P.lopp(); K.valgus(19, 4, -6.5, 0xffe8c4, 8, 18);
      } }
    }, tapp: []
  });
}
