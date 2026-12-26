// Tartu kaarsild (1959): the white concrete footbridge over the Emajõgi with one narrow arch rising eight metres from the middle of the deck; the brave walk over it. Frame: the middle of the bridge on the line of the arch, +z towards the east bank.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, VA = 0xe6e3da, BET = 0xc4c0b6, TEE = 0x8a8782, RAUD = 0x2c2e32;
  const L = 40, S = 29, K8 = 8, W = .6, D = 4;
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = []); q.push(...a, ...b, ...c); };
    const nel = (m, a, b, c, d) => { kolm(m, a, b, c); kolm(m, a, c, d); };
    const tala = (m, x0, x1, z0, y0, z1, y1, h) => { nel(m, [x0, y0, z0], [x0, y1, z1], [x1, y1, z1], [x1, y0, z0]); nel(m, [x0, y0 - h, z0], [x1, y0 - h, z0], [x1, y1 - h, z1], [x0, y1 - h, z1]); nel(m, [x1, y0 - h, z0], [x1, y0, z0], [x1, y1, z1], [x1, y1 - h, z1]); nel(m, [x0, y0 - h, z0], [x0, y1 - h, z1], [x0, y1, z1], [x0, y0, z0]); };
    return { kolm, nel, tala, lopp() { for (const [m, p] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.computeVertexNormals(); K.mesh(g, m); } } };
  };
  const tekk = (a, b, z) => a + (b - a) * (z + L) / (2 * L) + .5 * (1 - z * z / (L * L));
  const kere = (K, P, a, b, lahe) => {
    const y = z => tekk(a, b, z), kaar = z => y(z) + K8 * (1 - z * z / (S * S)), n = lahe ? 40 : 4, m = lahe ? 58 : 10;
    for (let i = 0; i < n; i++) { const z0 = -L + i * 2 * L / n, z1 = z0 + 2 * L / n; P.tala(lahe && i % 2 ? 0x827f7a : TEE, -D, D, z0, y(z0), z1, y(z1), .25); for (const x of [-D, D - .3]) P.tala(VA, x - .1, x + .4, z0, y(z0) - .05, z1, y(z1) - .05, .9); }
    for (let i = 0; i < m; i++) { const z0 = -S + i * 2 * S / m, z1 = z0 + 2 * S / m; P.tala(VA, -W, W, z0, kaar(z0), z1, kaar(z1), .7); }
    for (const z of [-S, 0, S]) if (z) { P.tala(BET, -D - .3, D + .3, z - 1, y(z) - .9, z + 1, y(z) - .9, y(z) + 2); }
    if (!lahe) return;
    for (const s of [-1, 1]) {
      const x = s * (D - .08);
      for (let i = 0; i < n; i++) { const z0 = -L + i * 2 * L / n, z1 = z0 + 2 * L / n; for (const h of [1.1, .65]) P.tala(RAUD, x - .04, x + .04, z0, y(z0) + h, z1, y(z1) + h, .07); }
      for (let z = -L; z <= L; z += 2) P.tala(RAUD, x - .05, x + .05, z - .05, y(z) + 1.1, z + .05, y(z) + 1.1, 1.1);
      for (const z of [-34, -12, 12, 34]) { P.tala(RAUD, x - .08, x + .08, z - .08, y(z) + 3.4, z + .08, y(z) + 3.4, 3.4); P.tala(K.mat(0xfff4c8, { emissive: 0xfff0b0 }), x - .22, x + .22, z - .22, y(z) + 3.75, z + .22, y(z) + 3.75, .35); }
    }
    for (let z = -S + 1; z < S; z += 1) P.tala(BET, -W, W, z - .06, kaar(z - .06) + .02, z + .06, kaar(z + .06) + .02, .03);
  };

  Koht({
    id: 'tartu_kaarsild', nimi: 'Tartu kaarsild', x: 117421, z: 113615, a: 2.034, r: 55, kaugus: 400, etak: [], takso: [117376.8, 113641.6, -2.68],
    kauge(K) { const P = Pliiats(K); kere(K, P, 4, 4, 0); P.lopp(); },
    valis(K) {
      const G = () => K.G, o = K.o, maa = (x, z) => G()?.W?.ground ? G().W.ground(...K.linna(x, z)) - K.g.position.y : 4;
      const a = maa(0, -L) + .08, b = maa(0, L) + .08, y = z => tekk(a, b, z), kaar = z => y(z) + K8 * (1 - z * z / (S * S)), P = Pliiats(K);
      kere(K, P, a, b, 1);
      K.pind(-D + .1, -L, D - .1, L, (x, z) => y(z));
      for (const s of [-1, 1]) { const e = s * L, far = s * (L + 4), g = maa(0, far); P.tala(TEE, -D, D, Math.min(e, far), s < 0 ? g + .03 : y(e), Math.max(e, far), s < 0 ? y(e) : g + .03, .25); K.pind(-D, Math.min(e, far), D, Math.max(e, far), (x, z) => g + .03 + (y(e) - g - .03) * (1 - Math.abs(z - e) / 4)); }
      K.pind(-W - .05, -S, W + .05, S, (x, z) => kaar(z));
      for (let z = -S; z < S - .01; z += .5) { const zc = z + .25, top = kaar(zc) - .35; K.takista(-W, Math.max(y(zc) - .2, kaar(zc) - .7), z, W, top, z + .5); }
      for (const s of [-1, 1]) for (let z = -L; z < L - .1; z += 2) K.takista(s * D - .15, y(z + 1) - .3, z, s * D + .15, y(z + 1) + 1.15, z + 2);
      for (const s of [-1, 1]) K.takista(-D - .3, -3, s * S - 1, D + .3, y(s * S) - 1.2, s * S + 1);
      P.lopp();
      const julge = K.inimene({ x: 2.6, z: -31, y: y(-31), a: -2.4, nimi: 'tudeng Karl', pose: 'seisab', jutt: ['päris tartlane käib üle kaare', 'ma käisin. üks kord. silmad kinni', 'keskelt läheb teine tee, argadele', 'jalad kõrvuti ja ära alla vaata'], look: { age: 23, top: 0x6a2a3a, hair: 0xb08050 } });
      const taat = K.inimene({ x: -3.2, z: 9, y: y(9), a: -H2, nimi: 'kalamees Ilmar', pose: 'seisab', jutt: ['kala ei hammusta, kui üleval karjutakse', 'jõgi voolab, mina seisan', 'eile sain säinaka. väikese', 'kui kukud, kuku allavoolu'], look: { age: 68, top: 0x3a4a30, hair: 0xb0b0b0, beard: true } });
      K.tegu({ id: 'julge', x: 2.4, z: -29.5, y: y(-29.5), r: 1.6, label: 'Küsi julgust', fn() { G().say(julge, K.pick(['mine, ma hoian su õlut', 'keegi pole veel kaks korda kukkunud', 'kaar on lai nagu tänav. kitsas tänav']), 2.8); } });
      K.tegu({ id: 'kala', x: -3, z: 10.6, y: y(10), r: 1.4, label: 'Vaata õnge', fn() { G().say(taat, K.pick(['tasa', 'näed, liigutas. tuul', 'kala on targem kui mina']), 2.4); } });
      K.tegu({ id: 'vesi', x: 3.1, z: 0, y: y(0), r: 1.4, label: 'Sülita jõkke', fn() { const g = G(); g.fx?.('splash'); g.say(g.P, K.pick(['PLÄRTS', 'ringid peal', 'Emajõgi ei pane pahaks']), 2); } });
      K.iste(0, .9, 0, { h: .12, y: kaar(.9), low: 1 });
      K.tegu({ id: 'huika', x: 0, z: -.4, y: kaar(0), r: 1.4, label: 'Hõika üle jõe', fn() { const g = G(); g.say(g.P, K.pick(['TARTUUUU', 'EMAAA MA OLEN KAAREL', 'KES ALLA TOOB']), 2.6); g.hiljem?.(2.2, () => g.say(taat, 'KALAD', 1.8)); } });
      K.tick(() => { const g = G(), p = g?.P; if (!p || o.tipp || p.f) return; const q = K.linna(0, 0); if (Math.hypot(p.p.x - q[0], p.p.z - q[1]) < 2.5 && p.p.y > K.g.position.y + kaar(0) - .6) { o.tipp = 1; g.toast('KAARE HARJAL', 'huge'); g.add(250, 'ronisid üle kaarsilla'); } });
    }, tapp: []
  });
}
