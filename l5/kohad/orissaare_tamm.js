// Orissaare staadionitamm: the great oak standing in the middle of the football pitch, lines and goals round it, and a ball to pass past the trunk. Frame: the oak, +x east along the pitch.
{
  const PI = Math.PI, H2 = PI / 2, X0 = -95532.5, Z0 = 96641.5, KOOR = 0x5a4a38;
  Koht({
    id: 'orissaare_tamm', nimi: 'Orissaare tamm', x: X0, z: Z0, a: 0, r: 52, kaugus: 600, takso: [-95534, 96586, 1.57],
    valis(K) {
      const P = LAAS_K.pliiats(K), T = THREE, o = K.o, G = () => K.G, g = (x, z) => World.ground(X0 + x, Z0 + z) - World.ground(X0, Z0);
      // the lines, lying on the ground
      const joon = (x0, z0, x1, z1, w = .14) => { const l = Math.hypot(x1 - x0, z1 - z0), n = Math.ceil(l / 4), nx = -(z1 - z0) / l * w / 2, nz = (x1 - x0) / l * w / 2; for (let i = 0; i < n; i++) { const p = t => [x0 + (x1 - x0) * t, z0 + (z1 - z0) * t], [ax, az] = p(i / n), [bx, bz] = p((i + 1) / n), q = (x, z) => [x, g(x, z) + .07, z]; P.nel(0xe8e8e0, q(ax - nx, az - nz), q(bx - nx, bz - nz), q(bx + nx, bz + nz), q(ax + nx, az + nz), [0, 1, 0]); } };
      for (const z of [-26, 26]) joon(-40, z, 42, z); for (const x of [-40, 1, 42]) joon(x, -26, x, 26);
      for (let i = 0; i < 24; i++) { const a = i / 24 * PI * 2, b = (i + 1) / 24 * PI * 2; joon(1 + Math.cos(a) * 8, Math.sin(a) * 8, 1 + Math.cos(b) * 8, Math.sin(b) * 8); }
      for (const [x, s] of [[-40, 1], [42, -1]]) { joon(x, -11, x + s * 11, -11); joon(x + s * 11, -11, x + s * 11, 11); joon(x, 11, x + s * 11, 11);
        const y = g(x, 0); for (const z of [-3.6, 3.6]) { P.kast(0xf4f4f0, x - .08, y - .3, z - .08, x + .08, y + 2.44, z + .08); K.takista(x - .1, y - 1, z - .1, x + .1, y + 2.4, z + .1); P.kast(0x9a9a96, x - s * 1.6 - .04, y - .3, z - .04, x - s * 1.6 + .04, y + 1.6, z + .04); }
        P.kast(0xf4f4f0, x - .08, y + 2.36, -3.68, x + .08, y + 2.52, 3.68);
        for (let i = 0; i <= 12; i++) { const z = -3.6 + i * .6; P.nel(0xc4c8cc, [x, y + 2.4, z - .015], [x - s * 1.6, y + 1.6, z - .015], [x - s * 1.6, y + 1.6, z + .015], [x, y + 2.4, z + .015], [0, 1, 0]); P.kast(0xc4c8cc, x - s * 1.6 - .01, y, z - .015, x - s * 1.6 + .01, y + 1.6, z + .015); }
        for (const h of [.4, .8, 1.2, 1.6]) P.kast(0xc4c8cc, x - s * 1.6 - .01, y + h - .015, -3.6, x - s * 1.6 + .01, y + h + .015, 3.6); }
      // the oak: thick short trunk, spreading boughs, a wide crown
      P.toru(KOOR, 0, -.5, 0, 1.35, .95, 1.4, 10); P.toru(KOOR, 0, .9, 0, .95, .8, 3.2, 10); K.ring(0, 0, 1.15, -2, 6);
      for (let i = 0; i < 7; i++) { const a = i / 7 * PI * 2 + .3; P.toru(KOOR, Math.sin(a) * .9, -.15, Math.cos(a) * .9, .42, .1, .9, 6); }
      const oks = (a, len, y0, y1, r) => { const n = 4; for (let i = 0; i < n; i++) { const p = t => [Math.sin(a) * len * t, y0 + (y1 - y0) * Math.sqrt(t), Math.cos(a) * len * t], A = p(i / n), B = p((i + 1) / n), ra = r * (1 - i / n * .7), rb = r * (1 - (i + 1) / n * .7), q = (C, rr, k) => { const t = a + H2; return [C[0] + Math.sin(t) * Math.cos(k) * rr, C[1] + Math.sin(k) * rr, C[2] + Math.cos(t) * Math.cos(k) * rr]; }; for (let j = 0; j < 6; j++) { const k = j / 6 * PI * 2, l = (j + 1) / 6 * PI * 2; P.nel(KOOR, q(A, ra, k), q(A, ra, l), q(B, rb, l), q(B, rb, k), [Math.sin(a + H2) * Math.cos((k + l) / 2), Math.sin((k + l) / 2), Math.cos(a + H2) * Math.cos((k + l) / 2)]); } } };
      for (let i = 0; i < 6; i++) oks(i / 6 * PI * 2 + .5, 4.6 + i % 3, 3, 7 + i % 2, .48); oks(1, 1.5, 3.6, 10, .55);
      const leht = [0x556a2c, 0x617832, 0x4c6028].map(c => K.mat(c, { flatShading: true }));
      const mull = (x, y, z, r, i) => { const geo = new T.IcosahedronGeometry(r, 1), p = geo.attributes.position; for (let k = 0; k < p.count; k++) { const q = 1 + Math.sin(p.getX(k) * 4.1 + p.getY(k) * 5.3 + p.getZ(k) * 3.7) * .14; p.setXYZ(k, p.getX(k) * q, p.getY(k) * q * .72, p.getZ(k) * q); } geo.computeVertexNormals(); K.mesh(geo, leht[i % 3], x, y, z); };
      mull(0, 11.6, 0, 3.6, 0); for (let i = 0; i < 6; i++) { const a = i / 6 * PI * 2 + .5; mull(Math.sin(a) * 5, 7.4 + i % 2, Math.cos(a) * 5, 2.7, i + 1); mull(Math.sin(a + .55) * 3, 9.6 + i % 2 * .5, Math.cos(a + .55) * 3, 2.8, i); }
      // the board and the bench by the side line
      const y1 = g(-6, -28); for (const x of [-7.2, -4.8]) P.kast(0x5a4632, x - .06, y1 - .2, -28.1, x + .06, y1 + 1.3, -27.98); K.takista(-7.3, y1 - 1, -28.2, -4.7, y1 + 1.6, -27.9);
      const s = K.silt('ORISSAARE STAADIONITAMM\nEuroopa aasta puu 2015', 2.8, .8, { bg: '#2e4a2a' }); s.position.set(-6, y1 + 1.35, -27.94);
      const y2 = g(8, -28.5); P.kast(0x8a6a44, 6, y2 + .38, -28.8, 10, y2 + .48, -28.3); for (const x of [6.3, 9.7]) P.kast(0x4a4a4e, x - .08, y2 - .2, -28.7, x + .08, y2 + .38, -28.4); K.takista(6, y2 - 1, -28.8, 10, y2 + .48, -28.3);
      P.lopp(); K.iste(8, -28.5, 0, { h: .48, y: y2 });
      // the ball, the spot it is passed from and Siim on the far side of the oak
      const pall = K.mesh(new T.IcosahedronGeometry(.17, 1), K.mat(0xf4f4f4, { flatShading: true }), -7, g(-7, 0) + .17, 0); K.lahti(pall);
      const siim = K.inimene({ x: 8, z: 0, y: g(8, 0), a: -H2, nimi: 'ründaja Siim', pose: 'seisab', jutt: ['tamm on meie kaheteistkümnes mängija', 'võta hoog ja mööda tüve', 'otse lüüa pole mõtet', 'kohalik teab, kuhu pall põrkab', 'sööda, ma ootan'], look: { top: 0x2a4a9a, hair: 0xc8a060, age: 22 } });
      K.inimene({ x: -10, z: -29, y: g(-10, -29), a: 0, nimi: 'treener Ulvi', pose: 'seisab', jutt: ['väljakut laiendati, tamm jäi', 'kaks traktorit ei saanud teda välja', 'pall on palli koha peal, lää', 'keskpunkti juures seisab, ei liigu', 'mängi temaga, mitte tema vastu'], look: { top: 0x9a2a2a, hair: 0x5a3a20, age: 45, female: 1 } });
      let lend = null;
      K.tick(dt => { if (!lend) return; lend.t += dt; const u = Math.min(1, lend.t / lend.d), [x, z] = lend.tee(u); pall.position.set(x, g(x, z) + .17 + Math.sin(u * PI) * lend.h, z); pall.rotation.x += dt * 9; if (u >= 1) { const f = lend.lopp; lend = null; f?.(); } });
      const lendu = (tee, d, h, lopp) => lend = { t: 0, tee, d, h, lopp }, say = (w, s2 = 2.4) => G().say(G().P, w, s2), heli = n => G().varu.helid?.mangi(n, G().P.p.x, G().P.p.z, .8);
      const kaarega = (s, ax, bx) => u => [ax + (bx - ax) * u, s * Math.sin(u * PI) * 3.6];
      const tagasi = s => lendu(kaarega(-s, 7.4, -7), 1.3, .5);
      const soot = s => { if (lend) return; heli('sammud'); G().fx?.('gulp0');
        if (!s || K.rnd() < .15) { const sx = s * .9; return lendu(u => [-7 + 5.9 * u, sx * u], .5, .4, () => { heli('klirin'); G().toast('TAMM KAITSEB'); say(K.pick(['otse puusse', 'see puu ei liigu', 'kes selle siia istutas']), 2); lendu(u => [-1.1 - 5.9 * u, sx * (1 - u) + Math.sin(u * PI) * 1.8], .9, .8); }); }
        lendu(kaarega(s, -7, 7.4), 1.2, .6, () => { const n = o.so = (o.so || 0) + 1; G().say(siim, K.pick(['ILUS!', 'mööda tammest!', 'näe, oskad küll', 'puu jäi vaatama']), 2.2); G().toast('sööte mööda tamme: ' + n); if (n == 3) G().add(150, 'söötsid kolm korda tammest mööda'); G().hiljem(1, () => tagasi(s)); }); };
      for (const [id, s, label] of [['vasak', -1, 'Sööda vasakult'], ['parem', 1, 'Sööda paremalt'], ['otse', 0, 'Sööda otse']]) K.tegu({ id, x: -7.4, z: 0, y: g(-7, 0), r: 2.4, on: () => !lend, label, fn: () => soot(s) });
      K.tegu({ id: 'kallista', x: 0, z: 1.9, r: 1.6, label: 'Kallista tamme', fn: () => { say(K.pick(['käed ei ulatu ümber', 'koor on karune', 'sa oled meist kõigist vanem', 'aitäh varju eest']), 2.4); if (!o.kalli) { o.kalli = 1; G().varu.elu?.lahe(10); G().add(60, 'kallistasid tamme'); } } });
      K.tegu({ id: 'silt', x: -6, z: -26.6, r: 1.6, label: 'Loe silti', fn: () => say('puu keset väljakut. ja jääb', 2.6) });
    }, tapp: []
  });
}
