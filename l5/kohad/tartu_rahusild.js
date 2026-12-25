// Tartu Rahu sild (1957): the wide concrete road bridge over the Emajõgi between Riia street and Narva road, pale balustrades, lamps, four obelisks at the ends and coloured lights under the edge. The deck itself is the core's. Frame: the middle of the bridge, +z towards the Riia street end.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, L = 26, W = 7.12, VA = 0xddd8ca, KI = 0xb9b3a4, TU = 0x3a3e42;
  const VARV = [0x9a5ad8, 0x3a8ae0, 0x30b890, 0xe0a030, 0xd85a80];
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = []); q.push(...a, ...b, ...c); };
    const nel = (m, a, b, c, d) => { kolm(m, a, b, c); kolm(m, a, c, d); };
    const tala = (m, x0, x1, z0, y0, z1, y1, h) => { nel(m, [x0, y0, z0], [x0, y1, z1], [x1, y1, z1], [x1, y0, z0]); nel(m, [x0, y0 - h, z0], [x1, y0 - h, z0], [x1, y1 - h, z1], [x0, y1 - h, z1]); nel(m, [x1, y0 - h, z0], [x1, y0, z0], [x1, y1, z1], [x1, y1 - h, z1]); nel(m, [x0, y0 - h, z0], [x0, y1 - h, z1], [x0, y1, z1], [x0, y0, z0]); nel(m, [x0, y0 - h, z1], [x1, y0 - h, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0 - h, z0], [x0, y0 - h, z0], [x0, y0, z0], [x1, y0, z0]); };
    const koonus = (m, x, y, z, r0, r1, h) => { const q = (r, i, k) => [x + r * (i == 0 || i == 3 ? -1 : 1), y + k, z + r * (i < 2 ? 1 : -1)]; for (let i = 0; i < 4; i++) nel(m, q(r0, i, 0), q(r0, (i + 1) % 4, 0), q(r1, (i + 1) % 4, h), q(r1, i, h)); nel(m, q(r1, 0, h), q(r1, 1, h), q(r1, 2, h), q(r1, 3, h)); };
    return { kolm, nel, tala, koonus, lopp() { for (const [m, p] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.computeVertexNormals(); K.mesh(g, m); } } };
  };
  const obelisk = (P, x, y, z, lahe) => {
    P.koonus(KI, x, y - 3, z, .75, .75, 3.9); if (lahe) P.koonus(VA, x, y + .9, z, .85, .85, .25);
    P.koonus(VA, x, y + 1.15, z, .5, .3, 4.6); P.koonus(VA, x, y + 5.75, z, .3, 0, .55);
    if (lahe) { P.koonus(0xc9a03a, x, y + 6.25, z, .12, .12, .2); P.koonus(KI, x, y + 2.2, z, .53, .52, .12); }
  };

  Koht({
    id: 'tartu_rahusild', nimi: 'Tartu Rahu sild', x: 117694.5, z: 113766, a: -.0958, r: 40, kaugus: 280, etak: [], takso: [117689.6, 113806, 3.02],
    kauge(K) { World.ground(117694.5, 113766); const P = Pliiats(K); for (const s of [-1, 1]) for (const z of [-27.5, 27.5]) obelisk(P, s * 8.2, 1.9, z, 0); P.lopp(); },
    valis(K) {
      const G = () => K.G, o = K.o, maa = (x, z) => World.ground(...K.linna(x, z)) - K.g.position.y;
      const a = maa(0, -L), b = maa(0, L), tekk = z => Math.max(a + (b - a) * (Math.max(-L, Math.min(L, z)) + L) / (2 * L), maa(0, z)) + .03, kuiv = z => Math.max(tekk(z), ...[-6.9, -3.5, 0, 3.5, 6.9].map(x => maa(x, z) + .92));
      const y = z => { const q = Math.abs(z); if (q <= 23) return kuiv(z); if (q >= 27) return tekk(z); const e = Math.sign(z) * 23; return tekk(z) + (kuiv(e) - tekk(e)) * (27 - q) / 4; };
      const P = Pliiats(K), tuli = new T.MeshBasicMaterial({ color: VARV[(o.varv || 0) % VARV.length] }), lamp = K.mat(0xfff2c0, { emissive: 0xffe9a0 }), N = 13, sz = 2 * L / N;
      K.pind(-W + .1, -27, W - .1, 27, (x, z) => y(z));
      for (let z = -27; z < 26.9; z += 1) { const q = y(z), r = y(z + 1); for (const [x0, x1, c] of [[-W + .1, -4.6, KI], [-4.6, 4.6, 0x4a4c50], [4.6, W - .1, KI]]) P.nel(c, [x0, q + .02, z], [x0, r + .02, z + 1], [x1, r + .02, z + 1], [x1, q + .02, z]); if (z % 6 > -3 && z % 6 < 3) P.nel(0xd8d6cc, [-.07, q + .04, z], [-.07, r + .04, z + 1], [.07, r + .04, z + 1], [.07, q + .04, z]); }
      for (const s of [-1, 1]) {
        const x = s * W;
        for (let i = 0; i < N; i++) {
          const z0 = -L + i * sz, z1 = z0 + sz, y0 = y(z0), y1 = y(z1);
          P.tala(VA, x - .2, x + .2, z0, y0 + .22, z1, y1 + .22, .5);
          P.tala(VA, x - .14, x + .14, z0, y0 + 1.2, z1, y1 + 1.2, .14);
          P.tala(TU, x - .03, x + .03, z0, y0 + .68, z1, y1 + .68, .05);
          P.tala(KI, x - .22, x + .22, z0 - .22, y0 + 1.32, z0 + .22, y0 + 1.32, 1.3);
          for (let k = 1; k < 8; k++) { const z = z0 + k * sz / 8, v = y(z); P.tala(VA, x - .07, x + .07, z - .07, v + 1.06, z + .07, v + 1.06, .86); }
          P.tala(KI, x + s * .18 - .06, x + s * .18 + .06, z0, y0 - .25, z1, y1 - .25, 2.4);
          P.tala(tuli, x + s * .26 - .04, x + s * .26 + .04, z0, y0 - .22, z1, y1 - .22, .09);
          const zk = (z0 + z1) / 2, yk = (y0 + y1) / 2;
          for (let k = 0; k < 6; k++) { const q = j => [zk - Math.cos(j / 6 * PI) * sz * .42, yk - 1.5 + Math.sin(j / 6 * PI) * .95], [c, d] = q(k), [e, f] = q(k + 1), X = x + s * .25; s > 0 ? P.nel(0x4a4c48, [X, yk - 2.4, c], [X, d, c], [X, f, e], [X, yk - 2.4, e]) : P.nel(0x4a4c48, [X, yk - 2.4, e], [X, f, e], [X, d, c], [X, yk - 2.4, c]); }
        }
        P.tala(KI, x - .22, x + .22, L - .22, y(L) + 1.32, L + .22, y(L) + 1.32, 1.3);
        for (const z of [-19, -7, 7, 19]) { const v = y(z), X = s * (W + .05); P.koonus(TU, X, v + 1.3, z, .11, .07, 3.6); P.tala(TU, Math.min(X, X - s * .8), Math.max(X, X - s * .8), z - .05, v + 4.95, z + .05, v + 4.95, .09); P.koonus(lamp, X - s * .8, v + 4.5, z, .14, .24, .32); P.koonus(TU, X - s * .8, v + 4.82, z, .28, .05, .16); }
        for (const z of [-27.5, 27.5]) { const X = s * 8.2; obelisk(P, X, y(z), z, 1); K.takista(X - .8, -4, z - .8, X + .8, y(z) + 6, z + .8); }
      }
      P.lopp();
      for (const s of [-1, 1]) { const silt = K.silt('RAHU SILD', 1.3, .3, { bg: '#ddd8ca', fg: '#33302a' }); silt.position.set(-s * 8.2, y(s * 27.5) + .55, s * 28.27); silt.rotation.y = s < 0 ? PI : 0; K.g.add(silt); }
      const taat = K.inimene({ x: -6.45, z: 4, y: y(4), a: -H2, nimi: 'sillavaht Elmar', pose: 'seisab', jutt: ['neli sammast, loe üle', 'sild sai uue nime, mina vana mitte', 'autod sõidavad, jõgi ootab', 'suvel on siit hea ujujaid vaadata', 'kaarsild on seal, see siin on töömees'], look: { age: 71, top: 0x2e3a4a, hair: 0xc4c4c0 } });
      K.inimene({ x: 6.45, z: -11, y: y(-11), a: H2, nimi: 'tüdruk kohviga', pose: 'seisab', jutt: ['öösel on sild lilla, ilus', 'tuul viib mütsi, hoia kinni', 'ma ootan bussi. vales kohas'], look: { age: 24, woman: 1, top: 0x8a3a5a } });
      K.tegu({ id: 'sambad', x: -5.6, z: 23.5, y: y(23.5), r: 1.6, label: 'Loe obeliske', fn() { const n = o.loe = (o.loe || 0) + 1; G().say(G().P, ['üks, kaks, kolm, neli', 'ikka neli', 'viis. ei, see oli post'][(n - 1) % 3], 2.4); if (n == 1) G().add(40, 'lugesid sillasambad üle'); } });
      K.tegu({ id: 'munt', x: 5.9, z: 2, y: y(2), r: 1.6, label: 'Viska münt jõkke (1 €)', fn() { const g = G(); if (!g.maksa(1)) return g.say(g.P, 'pole isegi sente', 2); g.fx?.('splash'); g.puff?.(K.g.localToWorld(new T.Vector3(9.5, -.2, 2)), 10, 0xcfe8f4, { sp: 1.6, up: 2, g: 7, s: .12 }); const n = o.münt = (o.münt || 0) + 1; g.say(g.P, ['soov: opel peab vastu', 'part vaatas mind halvasti', 'raha voolab, sõna otseses mõttes'][(n - 1) % 3], 2.4); if (n == 1) g.add(30, 'viskasid Emajõkke mündi'); } });
      K.tegu({ id: 'tuled', x: -5.6, z: -3, y: y(-3), r: 1.6, label: 'Vaheta silla värvi', fn() { const g = G(), n = o.varv = (o.varv || 0) + 1; tuli.color.set(VARV[n % VARV.length]); g.fx?.('clank'); g.say(g.P, K.pick(['nüüd on peene', 'linn ei pane tähele', 'see nupp polnud vist minu']), 2.2); if (n == 5) g.add(60, 'keerasid sillale vikerkaare'); } });
      K.tegu({ id: 'vaht', x: -6, z: 5.2, y: y(5), r: 1.2, label: 'Küsi kalu', fn() { G().say(taat, K.pick(['haug käib samba juures', 'kala näeb sind enne', 'eile ujus siit saabas']), 2.4); } });
    },
    tapp: []
  });
}
