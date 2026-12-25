// Pärnu Kesklinna sild: the flat concrete road bridge over the Pärnu river (Tallinna maantee) with sidewalks, railings, piers, boats and a fisherman; the map has the road on the river bed, so the deck here is what one drives and walks on. Frame: mid river, +z south along the road.
{
  const T = THREE, PI = Math.PI, OX = -12995, OZ = 115834.5, A = .1486, L0 = -140, LK = 100, L1 = 131, W = 6.5, KORG = 3.5, ALL = 2.4, VESI = 0;
  const g0 = () => World.ground(OX, OZ) ?? -1.4;
  // top of the deck in the frame at z along the bridge
  const kaart = () => { const g = g0(), D = z => (z <= LK ? KORG : KORG + (ALL - KORG) * Math.min(1, (z - LK) / (L1 - LK))) - g; return { g, D, v: VESI - g }; };
  const Pliiats = K => {
    const B = new Map();
    const nel = (c, a, b, d, e) => { let q = B.get(c); if (!q) B.set(c, q = []); q.push(...a, ...b, ...d, ...a, ...d, ...e); };
    // a block whose top and bottom follow f(z) over z0..z1
    const riba = (c, x0, x1, z0, z1, f, y0, y1) => { const n = z1 > LK && z0 < L1 ? Math.max(1, Math.ceil((z1 - z0) / 6)) : 1; for (let i = 0; i < n; i++) { const a = z0 + (z1 - z0) * i / n, b = z0 + (z1 - z0) * (i + 1) / n, A0 = f(a) + y0, A1 = f(a) + y1, B0 = f(b) + y0, B1 = f(b) + y1;
      nel(c, [x0, B1, b], [x1, B1, b], [x1, A1, a], [x0, A1, a]); nel(c, [x0, A0, a], [x1, A0, a], [x1, B0, b], [x0, B0, b]); nel(c, [x0, A0, a], [x0, B0, b], [x0, B1, b], [x0, A1, a]); nel(c, [x1, B0, b], [x1, A0, a], [x1, A1, a], [x1, B1, b]);
      if (i == 0) nel(c, [x1, A0, a], [x0, A0, a], [x0, A1, a], [x1, A1, a]); if (i == n - 1) nel(c, [x0, B0, b], [x1, B0, b], [x1, B1, b], [x0, B1, b]); } };
    const kast = (c, x0, y0, z0, x1, y1, z1) => riba(c, x0, x1, z0, z1, () => 0, y0, y1);
    return { nel, riba, kast, lopp() { for (const [c, p] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); K.mesh(g, K.mat(c), 0, 0, 0); } } };
  };
  const keha = (P, D, v, lahe) => {
    const BET = 0xb9b6ad, TUM = 0x8f8c84, ASF = 0x4a4c50, KONN = 0xc4c1b8, RAU = 0x3f5a68, VALGE = 0xe6e4dc;
    P.riba(BET, -W - .3, W + .3, L0, L1, D, -.45, -.02);
    P.riba(ASF, -3.5, 3.5, L0, L1, D, -.02, .012);
    for (const s of [-1, 1]) P.riba(KONN, Math.min(s * 3.5, s * W), Math.max(s * 3.5, s * W), L0, L1, D, -.02, .028);
    for (let z = -112; z <= 92; z += 34) { for (const x of [-4.2, 4.2]) P.kast(TUM, x - .7, -1.5, z - 1.1, x + .7, D(z) - .45, z + 1.1); P.kast(BET, -W, D(z) - .9, z - .9, W, D(z) - .45, z + .9); }
    for (const s of [-1, 1]) {
      const x = s * W; P.riba(RAU, x - .07, x + .07, L0, L1, D, 1.02, 1.12);
      if (!lahe) continue;
      P.riba(RAU, x - .035, x + .035, L0, L1, D, .55, .61); P.riba(TUM, x - .2, x + .2, L0, L1, D, -.45, .14);
      for (let z = L0; z <= L1; z += 2.4) P.kast(RAU, x - .05, D(z), z - .05, x + .05, D(z) + 1.05, z + .05);
      for (let z = -3.6 * 1; z > L0; z -= 34) P.kast(VALGE, x - .12, D(z) + 1.12, z - .12, x + .12, D(z) + 1.28, z + .12);
      // stone abutments where the deck meets the bank
      for (const [a, b] of [[L0, -119], [121, L1]]) P.riba(0x9d968a, x - .25, x + .25, a, b, z => 0, -.6, D(a) - .05);
    }
    if (!lahe) return;
    for (let z = L0 + 2; z < L1 - 3; z += 6) P.riba(VALGE, -.08, .08, z, z + 3, D, .012, .02);
  };
  const paat = (P, v, x, z, a, tyyp) => {
    const c = Math.cos(a), s = Math.sin(a), p = (u, y, w) => [x + u * c + w * s, v + y, z - u * s + w * c], [kere, L, B] = tyyp == 'puri' ? [0xf2f0ea, 4.2, 1.3] : tyyp == 'aer' ? [0x7a5236, 2, .8] : [0x2f6fb4, 2.9, 1.1];
    const R = [[-B * .8, -L], [B * .8, -L], [B, .2 * L], [0, L], [-B, .2 * L]];
    for (let i = 0; i < 5; i++) { const [a0, b0] = R[i], [a1, b1] = R[(i + 1) % 5]; P.nel(kere, p(a0 * .7, -.15, b0 * .9), p(a1 * .7, -.15, b1 * .9), p(a1, .55, b1), p(a0, .55, b0)); P.nel(0xe8e4d8, p(a0, .55, b0), p(a1, .55, b1), p(a1 * .85, .55, b1 * .9), p(a0 * .85, .55, b0 * .9)); }
    for (let i = 1; i < 4; i++) P.nel(0xa88660, p(R[0][0] * .85, .45, R[0][1] * .9), p(R[i][0] * .85, .45, R[i][1] * .9), p(R[i + 1][0] * .85, .45, R[i + 1][1] * .9), p(R[0][0] * .85, .45, R[0][1] * .9));
    if (tyyp == 'puri') { P.nel(0xc9b48a, p(-.07, .45, .5), p(.07, .45, .5), p(.07, 8, .5), p(-.07, 8, .5)); P.nel(0xc9b48a, p(0, .45, .43), p(0, .45, .57), p(0, 8, .57), p(0, 8, .43)); for (const [m, q] of [[0xfaf8f0, 1], [0xfaf8f0, -1]]) P.nel(m, p(0, 1.5, .4), p(0, 1.5, -3 + (q > 0 ? 0 : .01)), p(0, 7.6, .4), p(0, 7.6, .4)); P.nel(0xfaf8f0, p(0, 1.5, -3), p(0, 1.5, .4), p(0, 7.6, .4), p(0, 7.6, .4)); }
    if (tyyp == 'mootor') { for (const [u, w] of [[-.6, -.3], [.6, -.3]]) P.nel(0x9fd0e0, p(u - .5, .55, w + .9), p(u + .5, .55, w + .9), p(u + .4, 1.05, w + .5), p(u - .4, 1.05, w + .5)); }
  };

  Koht({
    id: 'parnu_kesklinna_sild', nimi: 'Kesklinna sild', x: OX, z: OZ, a: A, r: 60, kaugus: 700, takso: [-13015, 115700, .15],
    valis(K) {
      const { D, v } = kaart(), P = Pliiats(K); keha(P, D, v, 1);
      for (const [x, z, a, t] of [[-22, -92, .3, 'puri'], [-27, -84, .4, 'puri'], [24, -90, -.5, 'mootor'], [-20, 82, 1.6, 'mootor'], [28, 74, 2.9, 'puri'], [19, 86, 2.2, 'aer'], [-34, 20, 1.2, 'aer']]) paat(P, v, x, z, a, t);
      P.lopp();
      K.pind(-W + .05, L0, W - .05, LK, D(0)); K.pind(-W + .05, LK, W - .05, L1, (x, z) => D(z));
      for (const s of [-1, 1]) {
        const x0 = s * W - .1, x1 = s * W + .1;
        K.takista(x0, D(0) - .1, L0, x1, D(0) + 1.15, LK); for (let z = LK; z < L1; z += 3) { const q = Math.min(L1, z + 3); K.takista(x0, D(q) - .1, z, x1, D(z) + 1.15, q); }
        for (const [a, b] of [[L0, -119], [121, L1]]) K.takista(x0 - .1, -1, a, x1 + .1, D(a) - .1, b);
      }
      // two boats that go up and down under the bridge
      const liikuv = [[-48, 17, 1, 'mootor', 2.6], [52, -52, -1, 'aer', 1.1]].map(([x, z, s, t, k]) => { const g = new T.Group(), Q = Pliiats({ mat: K.mat, mesh: (geo, m) => g.add(new T.Mesh(geo, m)) }); paat(Q, v, 0, 0, s * PI / 2, t); Q.lopp(); g.position.set(x, 0, z); K.g.add(g); K.lahti(g); return { g, x, s, k }; });
      K.tick((dt, t) => { for (const q of liikuv) { q.x += q.s * q.k * dt; if (q.x * q.s > 60) q.x = -q.s * 60; q.g.position.x = q.x; q.g.position.y = Math.sin(t * 1.3 + q.k) * .05; } });
      const y = D(0), G = () => K.G, ytle = (s, sec = 2.4) => K.G.say(K.G.P, s, sec);
      const kala = K.inimene({ x: -5.7, y, z: 8, a: -PI / 2, nimi: 'sillamees Vello', pose: 'seisab', jutt: ['kala ei võta. võtab aega', 'eile oli latikas. või saabas', 'ära karju, kalad kuulevad', 'suvel on siin paate rohkem kui parte'], look: { top: 0x55603e, hair: 0xb8b8b8, age: 64 } });
      K.box(-6.75, y + 1.1, 8.3, -8.8, y + 1.16, 8.34, K.mat(0x3a2a1c), false); K.box(-8.82, v, 8.3, -8.8, y + 1.12, 8.32, K.mat(0xdddddd), false); K.box(-5.6, y, 6.9, -5.2, y + .35, 7.3, K.mat(0x3f6f9a), false);
      K.tegu({ id: 'kala', x: -5.2, y, z: 7, r: 1.4, label: 'Piilu ämbrisse', fn: () => { ytle('üks särg ja prill'); G().say(kala, 'prill pole minu', 2.4); if (!K.o.kala) { K.o.kala = 1; G().add(20, 'vaatasid teise mehe saaki'); } } });
      const vaata = (id, x, z) => K.tegu({ id, x, y, z, r: 1.8, label: 'Vaata paate', fn: () => { const n = K.o.vaatas = (K.o.vaatas || 0) + 1; ytle(['purjekas. rikas värk', 'see mootorpaat on kiirem kui opel', 'sõudja sõuab. ei jõua kuhugi', 'vesi on märg v', 'ühe paadi nimi on KATKI'][(n - 1) % 5]); if (n == 3) G().add(30, 'kolm korda paate vaadatud'); } });
      vaata('paadid1', -5.7, -82); vaata('paadid2', 5.7, -82); vaata('paadid3', 5.7, 17); vaata('paadid4', -5.7, 76);
      K.tegu({ id: 'sylg', x: 5.7, y, z: -20, r: 1.8, label: 'Sülita alla', fn: () => { ytle('PLÄRTS', 1.6); G().hiljem?.(1.8, () => ytle('part vaatab kurjalt')); } });
      K.tegu({ id: 'keskkoht', x: 5.7, y, z: 0, r: 1.6, label: 'Hinga jõeõhku', fn: () => { G().varu?.elu?.lahe?.(10); ytle('haiseb nagu suvi'); } });
      K.silt && [[-W + .15, -1, PI / 2], [W - .15, 1, -PI / 2]].forEach(([x, q, a]) => { const s = K.silt('PÄRNU JÕGI', 2.4, .45, { bg: '#24507a', fg: '#ffffff' }); s.position.set(x, y + .75, q * 24); s.rotation.y = a; K.g.add(s); });
    },
    kauge(K) { const { D, v } = kaart(), P = Pliiats(K); keha(P, D, v, 0); P.lopp(); }
  });
}
