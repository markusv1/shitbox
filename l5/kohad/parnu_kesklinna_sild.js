// Pärnu Kesklinna sild: the road bridge over the Pärnu river (Tallinna maantee) is the engine's own, deck, railings and piers; ours are the boats, a fisherman and the viewpoints on it. Frame: mid river, +z south along the road.
{
  const T = THREE, PI = Math.PI, OX = -12995, OZ = 115834.5, A = .1486, VESI = -.3;
  // top of the engine's deck (metres above the sea) at z along the bridge, as the map's road has it
  const TEKK = [[-150, 4.1], [-115, 3.9], [-57, 3.7], [0, 3.45], [57, 3.2], [115, 2.9], [139, 2.8]];
  const kaart = () => { const g = World.ground(OX, OZ) ?? -1.8, D = z => { let i = 1; while (i < TEKK.length - 1 && TEKK[i][0] < z) i++; const [a, p] = TEKK[i - 1], [b, q] = TEKK[i]; return p + (q - p) * Math.max(0, Math.min(1, (z - a) / (b - a))) - g; }; return { g, D, v: VESI - g }; };
  const Pliiats = K => {
    const B = new Map();
    const nel = (c, a, b, d, e) => { let q = B.get(c); if (!q) B.set(c, q = []); q.push(...a, ...b, ...d, ...a, ...d, ...e); };
    return { nel, lopp() { for (const [c, p] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); K.mesh(g, K.mat(c), 0, 0, 0); } } };
  };
  // what is seen from far away, where the engine's deck is not loaded
  const keha = (P, D, v) => {
    const riba = (c, x, z0, z1, y0, y1) => { P.nel(c, [-x, D(z0) + y1, z0], [-x, D(z1) + y1, z1], [x, D(z1) + y1, z1], [x, D(z0) + y1, z0]); for (const s of [-x, x]) P.nel(c, [s, D(z0) + y0, z0], [s, D(z1) + y0, z1], [s, D(z1) + y1, z1], [s, D(z0) + y1, z0]); };
    for (let z = -150; z < 139; z += 41) riba(0xa09d95, 4, z, Math.min(139, z + 41), -.95, 0);
    for (let z = -84; z <= 90; z += 29) for (const s of [-1, 1]) P.nel(0x8f8c84, [-2 * s, -1.5, z], [2 * s, -1.5, z], [2 * s, D(z) - .9, z], [-2 * s, D(z) - .9, z]);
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
      const { D, v } = kaart(), P = Pliiats(K);
      for (const [x, z, a, t] of [[-22, -92, .3, 'puri'], [-27, -84, .4, 'puri'], [24, -90, -.5, 'mootor'], [-20, 82, 1.6, 'mootor'], [28, 74, 2.9, 'puri'], [19, 86, 2.2, 'aer'], [-34, 20, 1.2, 'aer']]) paat(P, v, x, z, a, t);
      P.lopp();
      K.raam.rad = 160; // nothing of ours collides along the bridge, but its buttons are far from the middle
      // two boats that go up and down under the bridge
      const liikuv = [[-48, 17, 1, 'mootor', 2.6], [52, -52, -1, 'aer', 1.1]].map(([x, z, s, t, k]) => { const g = new T.Group(), Q = Pliiats({ mat: K.mat, mesh: (geo, m) => g.add(new T.Mesh(geo, m)) }); paat(Q, v, 0, 0, s * PI / 2, t); Q.lopp(); g.position.set(x, 0, z); K.g.add(g); K.lahti(g); return { g, x, s, k }; });
      K.tick((dt, t) => { for (const q of liikuv) { q.x += q.s * q.k * dt; if (q.x * q.s > 60) q.x = -q.s * 60; q.g.position.x = q.x; q.g.position.y = Math.sin(t * 1.3 + q.k) * .05; } });
      const G = () => K.G, ytle = (s, sec = 2.4) => K.G.say(K.G.P, s, sec), y = D(8);
      const kala = K.inimene({ x: -3.45, y, z: 8, a: -PI / 2, nimi: 'sillamees Vello', pose: 'seisab', jutt: ['kala ei võta. võtab aega', 'eile oli latikas. või saabas', 'ära karju, kalad kuulevad', 'suvel on siin paate rohkem kui parte'], look: { top: 0x55603e, hair: 0xb8b8b8, age: 64 } });
      K.box(-6.5, y + 1.1, 8.3, -3.75, y + 1.16, 8.34, K.mat(0x3a2a1c), false); K.box(-6.52, v, 8.3, -6.5, y + 1.12, 8.32, K.mat(0xdddddd), false); K.box(-3.65, D(7), 6.9, -3.3, D(7) + .35, 7.25, K.mat(0x3f6f9a), false);
      K.tegu({ id: 'kala', x: -3.2, y: D(7), z: 7, r: 1.4, label: 'Piilu ämbrisse', fn: () => { ytle('üks särg ja prill'); G().say(kala, 'prill pole minu', 2.4); if (!K.o.kala) { K.o.kala = 1; G().add(20, 'vaatasid teise mehe saaki'); } } });
      const vaata = (id, x, z) => K.tegu({ id, x, y: D(z), z, r: 1.8, label: 'Vaata paate', fn: () => { const n = K.o.vaatas = (K.o.vaatas || 0) + 1; ytle(['purjekas. rikas värk', 'see mootorpaat on kiirem kui opel', 'sõudja sõuab. ei jõua kuhugi', 'vesi on märg v', 'ühe paadi nimi on KATKI'][(n - 1) % 5]); if (n == 3) G().add(30, 'kolm korda paate vaadatud'); } });
      vaata('paadid1', -3.2, -82); vaata('paadid2', 3.2, -82); vaata('paadid3', 3.2, 17); vaata('paadid4', -3.2, 76);
      K.tegu({ id: 'sylg', x: 3.2, y: D(-20), z: -20, r: 1.8, label: 'Sülita alla', fn: () => { ytle('PLÄRTS', 1.6); G().hiljem?.(1.8, () => ytle('part vaatab kurjalt')); } });
      K.tegu({ id: 'keskkoht', x: 3.2, y: D(0), z: 0, r: 1.6, label: 'Hinga jõeõhku', fn: () => { G().varu?.elu?.lahe?.(10); ytle('haiseb nagu suvi'); } });
      K.silt && [[-3.84, -1, PI / 2], [3.84, 1, -PI / 2]].forEach(([x, q, a]) => { const s = K.silt('PÄRNU JÕGI', 2.4, .45, { bg: '#24507a', fg: '#ffffff' }); s.position.set(x, D(q * 24) + .65, q * 24); s.rotation.y = a; K.g.add(s); });
    },
    kauge(K) { const { D, v } = kaart(), P = Pliiats(K); keha(P, D, v); P.lopp(); }
  });
}
