// Paldiski raudteejaam, the end of the line: the long limestone station house of 1870 with its red roof, a low platform, a board where the next train is never, benches and a station master who waits too. Frame: the middle of the house, +z to the tracks.
{
  const T = THREE, PI = Math.PI;
  Koht({
    id: 'paldiski_jaam', nimi: 'Paldiski jaam', x: -38578, z: 9487, a: -PI / 4, r: 24, kaugus: 350, etak: [13873], takso: [-38548, 9459, -.8],
    valis(K) {
      const G = () => K.G, o = K.o, M = c => K.mat(c), KIVI = 0xb8b0a0, KIRI = 0xd8d0bc, KAT = 0x8a3a2c;
      const maa = (x, z) => { const W = K.G?.W; return W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0; };
      const kast = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, M(c), s);
      const tahk = (c, ...p) => { const g = new T.BufferGeometry(), v = []; for (let i = 1; i + 1 < p.length; i++) v.push(...p[0], ...p[i], ...p[i + 1]); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(v.length / 3 * 2, 2)); g.computeVertexNormals(); return K.mesh(g, K.mat(c, { side: 2 })); };
      kast(-13, -1, -6.7, 12.6, 6, 6.36, KIVI, true); kast(-3.9, -1, -8.84, 3.4, 6, -6.7, KIVI, true);
      // bands, corners, roof
      for (const y of [.05, 3.1, 5.8]) { kast(-13.12, y, -6.82, 12.72, y + .22, 6.48, KIRI); kast(-4.02, y, -8.96, 3.52, y + .22, -6.8, KIRI); }
      for (const x of [-13.1, 12.35]) for (const z of [-6.8, 6.1]) kast(x, 0, z, x + .36, 6, z + .36, KIRI);
      const R = 9.2, e = 6; tahk(KAT, [-13.4, e, 6.9], [13, e, 6.9], [13, R, -.2], [-13.4, R, -.2]); tahk(KAT, [13, e, -7.2], [-13.4, e, -7.2], [-13.4, R, -.2], [13, R, -.2]);
      for (const x of [-13, 12.6]) tahk(KIVI, [x, e, 6.36], [x, e, -6.7], [x, R - .1, -.2]);
      tahk(KAT, [-4.3, e, -9.2], [-.25, 8.5, -9.2], [-.25, 8.5, -3], [-4.3, e, -5]); tahk(KAT, [-.25, 8.5, -9.2], [3.8, e, -9.2], [3.8, e, -5], [-.25, 8.5, -3]); tahk(KIVI, [-3.9, e, -8.84], [3.4, e, -8.84], [-.25, 8.3, -8.84]);
      for (const x of [-9, -3, 3, 9]) { kast(x - .3, 7.6, -.5, x + .3, 10, .1, 0x9a4a38); kast(x - .38, 10, -.58, x + .38, 10.15, .18, 0x3a3a3c); }
      // windows and doors
      const aken = (x, y, z, s) => { kast(x - .68, y - .1, z - .04, x + .68, y + 2.02, z + .04, 0xf0ece0); kast(x - .55, y, z + s * .03 - .03, x + .55, y + 1.75, z + s * .03 + .03, 0x2c3a46); kast(x - .04, y, z + s * .05 - .02, x + .04, y + 1.75, z + s * .05 + .02, 0xf0ece0); kast(x - .55, y + 1.15, z + s * .05 - .02, x + .55, y + 1.22, z + s * .05 + .02, 0xf0ece0); kast(x - .8, y + 2.02, z - .08, x + .8, y + 2.18, z + .08, KIRI); };
      for (let i = 0; i < 9; i++) { const x = -10.8 + i * 2.65; aken(x, 3.7, 6.38, 1); aken(x, 3.7, -6.72, -1); if (i != 4) aken(x, .8, 6.38, 1); if (i < 3 || i > 5) aken(x, .8, -6.72, -1); }
      for (const x of [-1.6, 1.1]) aken(x, 3.7, -8.86, -1);
      const uks = (x, z, s) => { kast(x - .85, -.2, z - .05, x + .85, 2.75, z + .05, 0xf0ece0); kast(x - .68, -.2, z + s * .04 - .03, x + .68, 2.55, z + s * .04 + .03, 0x5a3422); kast(x - .02, 0, z + s * .08 - .01, x + .02, 2.55, z + s * .08 + .01, 0x2a1a10); };
      uks(-.2, 6.38, 1); uks(-.2, -8.86, -1);
      const s1 = K.silt('PALDISKI', 3.6, .8, { bg: '#1f3f6a' }); s1.position.set(-.2, 3.15, 6.55); const s2 = K.silt('PALDISKI', 3.6, .8, { bg: '#1f3f6a' }); s2.position.set(-.2, 3.15, -9.02); s2.rotation.y = PI;
      // the platform along the track, its paving, the yellow edge
      const P = (x, z) => maa(x, z) + .22;
      for (let x = -20; x < 20; x += 4) { const h = maa(x + 2, 8.7); kast(x, h - .5, 6.4, x + 4, h + .22, 11, 0x8a8884); kast(x, h + .22, 10.55, x + 4, h + .24, 10.85, 0xe8c030); }
      K.pind(-20, 6.36, 20, 11, P);
      for (const x of [-9, 8]) { const h = P(x, 7.3); kast(x - 1, h + .4, 7, x + 1, h + .48, 7.5, 0x6a4a2a); kast(x - 1, h + .6, 6.86, x + 1, h + .98, 6.94, 0x6a4a2a); for (const q of [-.9, .8]) kast(x + q, h, 7, x + q + .1, h + .4, 7.45, 0x2c2c30); K.takista(x - 1, h - .1, 6.85, x + 1, h + .45, 7.5); K.iste(x, 7.28, 0, { h: .5, y: h }); }
      for (const x of [-16, -5, 5, 16]) { const h = P(x, 9); kast(x - .07, h, 6.9, x + .07, h + 3.6, 7.04, 0x2c3a34); kast(x - .25, h + 3.6, 6.72, x + .25, h + 3.95, 7.22, 0xf4ecc0); K.ring(x, 6.97, .14, h, h + 2); }
      // the board, the stopped clock, the end of the line
      { const h = P(4, 8); for (const x of [3, 4.9]) kast(x, h, 7.55, x + .09, h + 2.5, 7.64, 0x2c3a34, true); const s = K.silt('RONG TALLINNA\nVARSTI\nVIST', 1.9, 1.1, { bg: '#101418', fg: '#f0b020' }); s.position.set(4, h + 1.95, 7.68); }
      K.mesh(K.cyl(.55, .55, .12, 16).rotateX(PI / 2), M(0x2c2c30), -4, 4.0, 6.48); K.mesh(K.cyl(.46, .46, .02, 16).rotateX(PI / 2), M(0xf4f0e4), -4, 4, 6.56); kast(-4.03, 4, 6.57, -3.97, 4.35, 6.59, 0x151515); kast(-4.28, 3.97, 6.57, -4, 4.03, 6.59, 0x151515);
      { const h = maa(-19, 9.5); kast(-19.1, h, 9.4, -18.95, h + 2, 9.55, 0x60656c, true); K.mesh(K.cyl(.5, .5, .08, 3).rotateX(PI / 2), M(0xd83028), -19, h + 2.3, 9.5); }
      const ULO = K.inimene({ x: 10.5, z: 9, y: P(10.5, 9), a: -1.6, nimi: 'jaamaülem Ants', pose: 'seisab', jutt: ['rong tuleb siis kui tuleb', 'edasi rööpaid ei ole. ainult meri', 'mul on vile, aga pole põhjust', 'eile tuli üks. kogemata', 'siin saab kõik otsa, ka raudtee'], look: { top: 0x1f2f5a, hair: 0xa8a8a8, age: 63 } });
      K.tegu({ id: 'plaan', x: 4, z: 8.8, y: P(4, 8.8), r: 1.4, label: 'Vaata sõiduplaani', fn: () => { const g = G(), n = o.plaan = (o.plaan || 0) + 1; g.say(g.P, ['järgmine: varsti', 'varsti on maha tõmmatud', 'keegi on juurde kirjutanud: ha ha'][(n - 1) % 3], 2.4); if (n == 3) g.add(50, 'lugesid sõiduplaani lõpuni'); } });
      let ootab = 0;
      K.tegu({ id: 'oota', x: 0, z: 9.3, y: P(0, 9), r: 1.6, label: 'Oota rongi', on: () => !ootab, fn: () => { const g = G(); ootab = 1; g.say(g.P, 'ootame', 1.6); g.hiljem?.(3, () => g.say(g.P, 'ikka ootame', 1.6)); g.hiljem?.(7, () => g.say(ULO, 'ära hinge kinni hoia', 2.4)); g.hiljem?.(11, () => { ootab = 0; g.say(g.P, 'mingit rongi ei tule', 2.2); if (!o.ootas) { o.ootas = 1; g.add(120, 'ootasid rongi, mida ei tulnud'); } }); } });
      K.tegu({ id: 'roobas', x: -12, z: 10.5, y: P(-12, 10.5), r: 1.3, label: 'Kuula rööpaid', fn: () => { const g = G(); g.say(g.P, K.pick(['vaikus', 'külm kõrv', 'kuulen ainult oma pohmelli']), 2.2); } });
      for (const [id, z, x] of [['uks', 7.2, -.2], ['tagauks', -9.7, -.2]]) K.tegu({ id, x, z, y: id == 'uks' ? P(x, z) : maa(x, z), r: 1.3, label: 'Proovi ust', fn: () => { const g = G(); g.say(g.P, K.pick(['lukus', 'silt: tulen kohe. aasta puudub', 'keegi norskab seal']), 2.4); } });
    }, tapp: []
  });
}
