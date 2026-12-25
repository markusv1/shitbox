// Vastseliina Katariina kirik: the plastered stone church of 1772 with a baroque helmet tower at the west end, the cross-nave and polygonal choir of 1901, a zinc roof. Frame: +x the altar end (east-north-east), +z south-south-east.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X0 = 152461.7, Z0 = 182676.6, A = .559;
  const SEIN = 0xe9e2cf, VALGE = 0xf6f3ea, PLEKK = 0x8d969c, PLEKK2 = 0x7a848b, KIVI = 0x8a8478, PUIT = 0x5a3a26, KLAAS = 0x2e4256;
  Koht({
    id: 'vastseliina_kirik', nimi: 'Vastseliina kirik', x: X0, z: Z0, a: A, r: 40, kaugus: 500, etak: [68960], takso: [152476, 182689, -2.5],
    valis(K) {
      const G = () => K.G, o = K.o, M = c => K.mat(c), B = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, M(c), s);
      const c = Math.cos(A), s = Math.sin(A), maa = (x, z) => World.ground(X0 + x * c + z * s, Z0 - x * s + z * c) - World.ground(X0, Z0);
      const P = (col, ...q) => { const p = []; for (let i = 1; i + 1 < q.length; i++) p.push(...q[0], ...q[i], ...q[i + 1]); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.computeVertexNormals(); const m = M(col); K.mesh(g, m); };
      const kere = (x0, z0, x1, z1, h) => { B(x0, -.9, z0, x1, h, z1, SEIN, true); B(x0 - .1, -.9, z0 - .1, x1 + .1, .55, z1 + .1, KIVI); B(x0 - .15, h - .3, z0 - .15, x1 + .15, h, z1 + .15, VALGE); };
      kere(-15.3, -7.2, -.7, 8.6, 6.5); kere(-.7, -13.9, 15.6, 15.3, 6.5); kere(15.6, -12.2, 20.3, 6.3, 4.2); kere(20.3, -3.6, 23, 3.2, 5.4);
      const viil = (x0, z0, x1, z1, h, R, mooda, o = .45) => {
        if (mooda == 'x') { const m = (z0 + z1) / 2; P(PLEKK, [x0, h, z1 + o], [x1, h, z1 + o], [x1, R, m], [x0, R, m]); P(PLEKK2, [x1, h, z0 - o], [x0, h, z0 - o], [x0, R, m], [x1, R, m]); P(SEIN, [x0, h, z0], [x0, h, z1], [x0, R - .25, m]); P(SEIN, [x1, h, z1], [x1, h, z0], [x1, R - .25, m]); }
        else { const m = (x0 + x1) / 2; P(PLEKK, [x1 + o, h, z1], [x1 + o, h, z0], [m, R, z0], [m, R, z1]); P(PLEKK2, [x0 - o, h, z0], [x0 - o, h, z1], [m, R, z1], [m, R, z0]); P(SEIN, [x0, h, z1], [x1, h, z1], [m, R - .25, z1]); P(SEIN, [x1, h, z0], [x0, h, z0], [m, R - .25, z0]); }
      };
      viil(-15.3, -7.2, 1.5, 8.6, 6.5, 12.5, 'x'); viil(-.7, -13.9, 15.6, 15.3, 6.5, 12.5, 'z'); viil(14, -3.6, 23, 3.2, 5.4, 9, 'x'); viil(15.6, -12.2, 20.3, -3.6, 4.2, 6.4, 'z');
      const aken = (x, z, a, w = 1.3, h = 2.9, y = 1.5) => { const nx = Math.sin(a), nz = Math.cos(a), osa = (geo, col, d, yy) => { const m = K.mesh(geo, M(col), x + nx * d, yy, z + nz * d); m.rotation.y = a; return m; };
        osa(new T.BoxGeometry(w + .3, h, .06), VALGE, .03, y + h / 2); osa(new T.CircleGeometry(w / 2 + .15, 10, 0, PI), VALGE, .07, y + h); osa(new T.BoxGeometry(w, h - .15, .04), KLAAS, .07, y + h / 2); osa(new T.CircleGeometry(w / 2, 10, 0, PI), KLAAS, .09, y + h);
        osa(new T.BoxGeometry(.07, h + w / 2, .02), VALGE, .1, y + h / 2 + w / 4); for (const k of [.33, .66, 1]) osa(new T.BoxGeometry(w, .06, .02), VALGE, .1, y + h * k); };
      for (const x of [-12.6, -8, -3.4]) { aken(x, 8.6, 0); aken(x, -7.2, PI); }
      for (const x of [2.6, 7.4, 12.2]) { aken(x, 15.3, 0, 1.4, 3.1); aken(x, -13.9, PI, 1.4, 3.1); }
      for (const z of [-10.4, 11.6]) aken(15.6, z, H2, 1.2, 2.6); aken(23, -.2, H2, 1.3, 2.4); aken(21.6, 3.2, 0, 1, 2); aken(21.6, -3.6, PI, 1, 2);
      for (const [x, y, z, a] of [[7.45, 8.6, 15.3, 0], [7.45, 8.6, -13.9, PI]]) { const m = K.mesh(new T.CircleGeometry(.9, 12), M(KLAAS), x, y, z + Math.cos(a) * .06); m.rotation.y = a; K.mesh(new T.TorusGeometry(.95, .13, 5, 14), M(VALGE), x, y, z + Math.cos(a) * .08); }
      const tx = -18.45, tz = 1;
      kere(-21.6, -2.6, -15.3, 4.6, 15);
      for (const h of [6.5, 11]) B(-21.75, h, -2.75, -15.15, h + .25, 4.75, VALGE);
      for (const [x, z, a] of [[tx, 4.6, 0], [tx, -2.6, PI], [-21.6, tz, -H2]]) { aken(x, z, a, 1.1, 1.6, 11.8); aken(x, z, a, .9, 1.2, 8); }
      const kiiver = (pr, y, col, n = 8) => K.mesh(new T.LatheGeometry(pr.map(q => new T.Vector2(q[0], q[1])), n).rotateY(PI / n), M(col), tx, y, tz);
      kiiver([[5, 0], [4.1, .5], [4.4, 1.6], [3.8, 2.8], [2.2, 3.7], [1.7, 4.4]], 15, PLEKK);
      kiiver([[1.6, 0], [1.6, 2.2]], 19.4, VALGE); for (let i = 0; i < 4; i++) { const a = i * H2; const m = K.mesh(new T.BoxGeometry(.6, 1.4, .06), M(KLAAS), tx + Math.sin(a) * 1.5, 20.5, tz + Math.cos(a) * 1.5); m.rotation.y = a; }
      kiiver([[2.2, 0], [1.5, .5], [1.7, 1.3], [1.1, 2], [.35, 2.7], [.18, 4.4], [.06, 5.2]], 21.6, PLEKK2);
      K.mesh(K.sph(.3, 8, 6), M(0xd8b040), tx, 27, tz); B(tx - .05, 27.2, tz - .05, tx + .05, 28.6, tz + .05, 0xd8b040); B(tx - .45, 28, tz - .05, tx + .45, 28.1, tz + .05, 0xd8b040);
      const y0 = maa(-22.4, tz);
      B(-21.75, -.2, tz - 1.15, -21.6, 3.1, tz + 1.15, VALGE); B(-21.82, -.2, tz - .9, -21.74, 2.8, tz + .9, PUIT); B(-21.84, -.2, tz - .02, -21.82, 2.8, tz + .02, 0x2a1a10);
      B(-23, y0 - .5, tz - 1.6, -21.6, y0 + .15, tz + 1.6, KIVI);
      K.tegu({ id: 'uks', x: -22.6, z: tz, y: y0, r: 1.3, label: 'Proovi ust', fn: () => { const g = G(); g.say(g.P, K.pick(['lukus. pühapäeval saab', 'koputan tasakesi', 'sees harjutab keegi orelit']), 2.8); } });
      const kell = (n = 3) => { for (let i = 0; i < n; i++) G().hiljem?.(i * 1.3, () => G().varu?.helid?.mangi('klirin', X0, Z0, .9)); };
      { const x = -25, z = 6, y = maa(x, z); B(x - .05, y - .3, z - .05, x + .05, y + 1.5, z + .05, PUIT, true); const t = K.silt('VASTSELIINA\nKATARIINA KIRIK\n1772', 1.8, 1, { bg: '#f1ead8', fg: '#3a2a1a' }); t.position.set(x - .07, y + 1.7, z); t.rotation.y = -H2;
        K.tegu({ id: 'silt', x: x - 1.2, z, y, r: 1.3, label: 'Loe silti', fn: () => G().say(G().P, K.pick(['860 istekohta. meid on viis', 'vanem kui mu võlad', 'orel aastast 1911']), 2.8) }); }
      const t = K.inimene({ x: -24, z: -3.5, y: maa(-24, -3.5), a: -1, nimi: 'köster Helmi', pose: 'seisab', jutt: ['tulge pühapäeval sisse', 'tornikiiver sai uue pleki', 'vaikselt, orel harjutab', 'teie sõber näib väsinud', 'linnuse juures oli enne kirik'], look: { top: 0x2a2a34, hair: 0xc8c8c8, glasses: 1, age: 68, female: 1 } });
      K.tegu({ id: 'kell', x: -23, z: -3.5, y: maa(-23, -3.5), r: 1.3, label: 'Palu kella lüüa', fn: () => { const g = G(); g.say(t, 'no hea küll. kolm lööki', 2.2); kell(); g.hiljem?.(4.2, () => g.say(g.P, 'kõlab nagu õige aeg', 2.2)); if (!o.kell) { o.kell = 1; g.add(70, 'kuulasid kirikukella'); } } });
      for (const [x, z, a] of [[-25, 10, H2], [-25, -8, H2]]) { const y = maa(x, z); K.asi('pink', x, z, a, { y }); K.iste(x, z, a, { h: .45, y }); }
      K.tegu({ id: 'torn', x: -26, z: tz, y: maa(-26, tz), r: 1.4, label: 'Vaata torni', fn: () => { const g = G(), n = o.torn = (o.torn || 0) + 1; g.say(g.P, ['kael jäi kangeks', 'kiiver nagu sibul', 'kes seal üleval koristab'][(n - 1) % 3], 2.6); if (n == 1) g.add(60, 'vaatasid Vastseliina kirikut'); } });
    }, tapp: []
  });
}
