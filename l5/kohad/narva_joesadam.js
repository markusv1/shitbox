// Narva river harbour: a wooden quay along the bank with small moored boats, the harbour shed, fishing and ducks; nobody sails off. Frame: +z to the river, +x north along the bank.
{
  const PI = Math.PI, H2 = PI / 2, OX = 196896, OZ = -2328, A = Math.atan2(.973, -.23);
  Koht({
    id: 'narva_joesadam', nimi: 'Narva jõesadam', x: OX, z: OZ, a: A, r: 34, kaugus: 250, takso: [196880, -2322, 0],
    valis(K) {
      const P = IDAN.pen(K), G = () => K.G, o = K.o, W = K.G?.W || World, C = Math.cos(A), S = Math.sin(A), linn = (u, w) => [OX + u * C + w * S, OZ - u * S + w * C], y0 = W.ground(OX, OZ), gy = (u, w) => W.ground(...linn(u, w)) - y0;
      const vesi = u => { for (const w of [5, 7, 9, 12, 16]) { const v = W.vesi?.(...linn(u, w)); if (v != null) return v - y0; } return 0; };
      const U = 20, R = -8, W0 = -3, W1 = 4, V = []; for (let u = -U; u <= U; u += 2) V.push(vesi(u));
      const tase = (a, u) => { const q = Math.max(0, Math.min(a.length - 1.001, (u + U) / 2)), i = q | 0; return a[i] + (a[i + 1] - a[i]) * (q - i); }, vee = u => tase(V, u), D = V.map((v, i) => Math.max(v + .2, gy(i * 2 - U, W0) + .15)), Y = u => tase(D, u);
      const korg = (u, w) => { if (w >= W0) return Y(u); const k = (w - R) / (W0 - R), a = gy(u, R); return Math.max(gy(u, w) + .02, a + (Y(u) - a) * k); };
      const utle = (t, s = 2.4) => G()?.say(G().P, t, s);
      for (let u = -U; u < U; u++) { const m = (u & 1) ? 0x8a6a46 : 0x9a7850, p = (v, w) => [v, korg(v, w), w]; for (const [a, b] of [[R, W0], [W0, W1]]) P.nel(m, p(u, b), p(u + 1, b), p(u + 1, a), p(u, a)); const d = Math.min(gy(u, W1), gy(u + 1, W1)) - 2; P.nel((u & 1) ? 0x8a8478 : 0x969084, [u, d, W1], [u + 1, d, W1], [u + 1, Y(u + 1), W1], [u, Y(u), W1]); P.nel(0x5a4430, [u, Y(u) - .25, W1 + .04], [u + 1, Y(u + 1) - .25, W1 + .04], [u + 1, Y(u + 1), W1 + .04], [u, Y(u), W1 + .04]); }
      for (const u of [-U, U]) for (const [a, b] of [[R, W0], [W0, W1]]) { const p = w => [u, korg(u, w), w], q = w => [u, Math.min(gy(u, w), korg(u, w)) - 2, w]; if (u < 0) P.nel(0x8a8478, q(a), q(b), p(b), p(a)); else P.nel(0x8a8478, q(b), q(a), p(a), p(b)); }
      for (const u of [-U, U - .4]) for (let w = R; w < W1; w++) { const top = Math.min(korg(u, w), korg(u, w + 1)) - .1, ala = Math.min(gy(u, w), gy(u, w + 1)); if (top > ala + .45) K.takista(u, ala - 1.5, w, u + .4, top, w + 1); }
      for (let u = -U; u <= U; u += 4) { const y = Y(u); P.toru(0x4a3a28, u, y - 2.6, W1 - .15, .16, .16, 3.05, 7); P.toru(0x2e2a24, u, y + .45, W1 - .15, .2, .14, .12, 7); K.ring(u, W1 - .15, .2, y, y + .7); }
      K.pind(-U, R, U, W1, korg);
      for (let u = -U; u < U; u += 4) K.takista(u, Y(u + 2) - 1, W1, u + 4, Y(u + 2) + 1.4, W1 + .3);
      { const u = -14, w = R - 1.8, g = gy(u, w); P.plokk(0x3f6a7a, u - 2.2, g - .5, w - 1.6, u + 2.2, g + 2.6, w + 1.4); P.viil(0x8a3a2c, 0x3f6a7a, u - 2.2, w - 1.6, u + 2.2, w + 1.4, g + 2.6, g + 3.8, 'x'); P.ruut(0xf4efe0, u - .9, g, w + 1.4, 0, 1.2, 2.2, .04); P.ruut(0x2a3a48, u + 1, g + .9, w + 1.4, 0, 1.1, 1, .04); K.takista(u - 2.2, g - 1, w - 1.6, u + 2.2, g + 3, w + 1.4);
        const s = K.silt('NARVA JÕESADAM', 3.6, .46, { bg: '#f4efe0', fg: '#1d3a58' }); s.position.set(u, g + 2.35, w + 1.47); }
      for (const [u, c] of [[-6, 0xc23a2e], [12, 0xe8e4da]]) { const y = Y(u), w = W0 + .3; P.toru(c, u, y, w, .09, .09, 1.1, 6); P.toru(0xc23a2e, u, y + 1.1, w, .3, .3, .09, 10); P.toru(0xf4f1e8, u, y + 1.13, w, .14, .14, .08, 8); K.ring(u, w, .15, y, y + 1.2); }
      for (const u of [-4, 9]) { K.asi('pink', u, W0 + .7, 0, { y: Y(u) }); K.iste(u, W0 + .7, 0, { h: .46, y: Y(u) }); }
      for (let i = 0; i < 4; i++) { const x = 15 + (i % 2) * .75 + (i > 1 ? .35 : 0), y = Y(15.8) + (i > 1 ? .55 : 0); P.plokk(i % 2 ? 0x8a6a46 : 0x6a4c30, x, y - .1, W0 + .2, x + .65, y + .55, W0 + .85); } K.takista(15, Y(15) - .2, W0 + .2, 16.8, Y(15) + 1.1, W0 + .85);
      P.lopp();
      const paat = (u, col, kate) => { const B = new THREE.Group(), L = new THREE.Mesh(new THREE.BoxGeometry(2.6, .5, 1.5), K.mat(col)), N = new THREE.Mesh(new THREE.CylinderGeometry(.75, .75, .5, 3), K.mat(col)), S2 = new THREE.Mesh(new THREE.BoxGeometry(2.5, .08, 1.3), K.mat(kate ? 0x2f5a78 : 0xb89a68)); L.position.y = .2; N.position.set(1.66, .2, 0); N.rotation.y = H2; S2.position.y = kate ? .52 : .47; B.add(L, N, S2); if (!kate) { const m = new THREE.Mesh(new THREE.BoxGeometry(.3, .5, .3), K.mat(0x2a2a2e)); m.position.set(-1.4, .55, 0); B.add(m); } B.position.set(u, vee(u) - .05, W1 + 1.1); K.g.add(B); K.lahti(B); return B; };
      const paadid = [[-12, 0xe8e4da, 0], [-5, 0xc23a2e, 1], [2.5, 0x3a6a4a, 0], [10, 0xd8a03a, 1], [16, 0x3a5a8a, 0]].map(q => paat(...q));
      const part = [0, 1, 2].map(i => { const g = new THREE.Group(), k = new THREE.Mesh(new THREE.BoxGeometry(.4, .2, .22), K.mat(0x7a6448)), p = new THREE.Mesh(new THREE.BoxGeometry(.15, .15, .14), K.mat(0x2f6a48)), n = new THREE.Mesh(new THREE.BoxGeometry(.11, .05, .08), K.mat(0xe8a030)); k.position.y = .06; p.position.set(.2, .26, 0); n.position.set(.33, .24, 0); g.add(k, p, n); K.g.add(g); K.lahti(g); return g; });
      let toit = 0;
      K.tick((dt, t) => { toit = Math.max(0, toit - dt); paadid.forEach((b, i) => { b.position.y = vee(b.position.x) - .05 + Math.sin(t * 1.3 + i * 2) * .05; b.rotation.x = Math.sin(t * 1.1 + i) * .03; }); part.forEach((d, i) => { const a = t * .15 + i * 2.1, r = toit ? .8 + i * .3 : 2 + i * .7; const u = (toit ? 6 : -1) + Math.sin(a) * r * 1.6; d.position.set(u, vee(u), W1 + (toit ? 3 : 4.5) + Math.cos(a) * r); d.rotation.y = a; }); });
      const arkadi = K.inimene({ x: 4, z: W0 + 1.4, y: Y(4), a: -.6, nimi: 'sadamavaht Arkadi', look: { top: 0x1f3a5a, hair: 0xc8c8c8, age: 61 }, jutt: ['paadid on kinni, nii jääb', 'täna ei sõida keegi', 'punane paat lekib natuke', 'kala on, kannatust pole'] });
      K.tegu({ id: 'ongi', x: -8.5, z: W1 - .8, y: Y(-8.5), r: 1.4, label: 'Viska õng sisse', fn: () => { const g = G(); if (o.ootab) return utle('oota, näkib'); o.ootab = 1; g.fx?.('splash'); utle('nüüd vaikus', 1.6); g.hiljem(3.5, () => { o.ootab = 0; const s = K.pick(['ahven. väike', 'vana saabas', 'särg, lasen lahti', 'mitte midagi', 'HAUG. peaaegu']); g.say(g.P, s, 2.4); if (s.startsWith('ahven') && !o.ahven) { o.ahven = 1; g.add(40, 'püüdsid jõest ahvena'); } }); } });
      K.tegu({ id: 'pardid', x: 6, z: W1 - .8, y: Y(6), r: 1.4, label: 'Sööda parte', fn: () => { toit = 8; utle(K.pick(['prääks ise', 'leib sai otsa', 'see rohepea on boss'])); if (!o.pardid) { o.pardid = 1; G().add(30, 'söötsid sadama parte'); } } });
      K.tegu({ id: 'kell', x: 12, z: W0 + 1.1, y: Y(12), r: 1.3, label: 'Löö laevakella', fn: () => { G()?.fx?.('hit'); utle('KÕLL'); G()?.say(arkadi, K.pick(['mitte nii kõvasti', 'keegi ei tule', 'kalad kurdavad']), 2.4); } });
      P.toru(0xc9a03a, 12, Y(12) + 1.2, W0 + .3, .2, .1, .25, 8); P.lopp();
    }
  });
}
