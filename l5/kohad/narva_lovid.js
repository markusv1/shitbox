// Narva lion terrace: a stone platform over the river with a balustrade, two stone lions at the corners, benches and lamps. Frame: world axes, the river on +x.
{
  const PI = Math.PI, H2 = PI / 2, OX = 196878, OZ = -2020, X0 = -9, X1 = 7, Z = 11;
  const gy = (x, z) => World.ground(OX + x, OZ + z) - World.ground(OX, OZ);
  const Y = z => gy(X0, Math.max(-Z, Math.min(Z, z))) + .08;
  const terrass = (K, P) => {
    for (let z = -Z; z < Z; z += 2) {
      let low = 0; for (let x = X0; x <= X1; x += 4) low = Math.min(low, gy(x, z), gy(x, z + 2)); low -= 1; const a = Y(z), b = Y(z + 2), m = (z + Z) % 4 ? 0xaaa290 : 0xb6ae9a;
      P.nel(m, [X1, low, z + 2], [X1, low, z], [X1, a - .02, z], [X1, b - .02, z + 2]);
      P.nel(0xd8d2c0, [X1 + .08, b - .3, z + 2], [X1 + .08, a - .3, z], [X1 + .08, a - .02, z], [X1 + .08, b - .02, z + 2]);
      for (const [q, h, s] of [[-Z, a, -1], [Z, b, 1]]) if (q == z || q == z + 2) P.sein(0xaaa290, s > 0 ? X0 : X1, q, s > 0 ? X1 : X0, q, low, h - .02);
      for (let x = X0; x < X1 - .1; x += 2) { const x1 = Math.min(X1, x + 2); P.nel((x + z) % 4 ? 0xc4bcaa : 0xb3ab98, [x, b, z + 2], [x1, b, z + 2], [x1, a, z], [x, a, z]); }
    }
  };
  Koht({
    id: 'narva_lovid', nimi: 'Lõvide terrass', x: OX, z: OZ, a: 0, r: 16, kaugus: 250, takso: [196862, -2022, 0],
    valis(K) {
      const P = IDAN.pen(K), G = () => K.G, o = K.o, utle = (t, s = 2.4) => G()?.say(G().P, t, s);
      terrass(K, P); K.pind(X0, -Z, X1, Z, (x, z) => Math.max(Y(z), gy(x, z) + .02));
      const rinn = (x0, z0, x1, z1) => {
        const n = Math.max(1, Math.round(Math.hypot(x1 - x0, z1 - z0) / .55)), p = i => { const x = x0 + (x1 - x0) * i / n, z = z0 + (z1 - z0) * i / n; return [x, Y(z), z]; }, dx = x0 == x1 ? .15 : 0, dz = x0 == x1 ? 0 : .15;
        for (let i = 0; i <= n; i++) { const [x, y, z] = p(i); P.toru(0xd8d2c0, x, y, z, .13, .07, .42, 6); P.toru(0xd8d2c0, x, y + .42, z, .07, .12, .42, 6); }
        for (let i = 0; i < n; i++) { const [x, y, z] = p(i), [u, v, w] = p(i + 1); for (const s of [-1, 1]) { const a = [x + s * dx, y + .84, z - s * dz], b = [u + s * dx, v + .84, w - s * dz], c = [u + s * dx, v + 1.02, w - s * dz], d = [x + s * dx, y + 1.02, z - s * dz]; P.nel(0xc9c2ae, a, b, c, d); P.nel(0xc9c2ae, b, a, d, c); } const t = [[x - dx, y + 1.02, z - dz], [x + dx, y + 1.02, z + dz], [u + dx, v + 1.02, w + dz], [u - dx, v + 1.02, w - dz]]; P.nel(0xe4deca, ...t); P.nel(0xe4deca, t[3], t[2], t[1], t[0]); K.takista(Math.min(x, u) - .17, Math.min(y, v) - .5, Math.min(z, w) - .17, Math.max(x, u) + .17, Math.max(y, v) + 1.4, Math.max(z, w) + .17); }
      };
      rinn(X1 - .4, -Z + 2, X1 - .4, Z - 2); rinn(X0 + 4, -Z + .4, X1 - 2, -Z + .4); rinn(X0 + 4, Z - .4, X1 - 2, Z - .4);
      for (let z = -Z; z < Z; z += 2) K.takista(X1 - .8, -8, z, X1, Math.min(Y(z), Y(z + 2)) - .35, z + 2); for (const q of [-Z, Z]) K.takista(X0 + 2, -8, q - .4, X1, Y(q) - .35, q + .4);
      for (const s of [-1, 1]) { const x = X1 - 1.1, z = s * (Z - 1.1), y = Y(z); P.plokk(0xc9c2ae, x - .8, y - .5, z - .8, x + .8, y + .95, z + .8); P.plokk(0xe4deca, x - .92, y + .95, z - .92, x + .92, y + 1.12, z + .92); K.asi('ida_n_lovi', x, z, H2, { y: y + 1.12 }); K.takista(x - .92, y - .5, z - .92, x + .92, y + 2.4, z + .92); }
      for (const z of [-3, 3]) { K.asi('pink', 1.5, z, H2, { y: Y(z) }); K.iste(1.5, z, H2, { h: .46, y: Y(z) }); }
      for (const z of [-7, 0, 7]) { const y = Y(z); P.toru(0x2e3430, X1 - 1.1, y, z, .09, .06, 3, 6); P.toru(0xfff0c0, X1 - 1.1, y + 3, z, .18, .26, .35, 6); P.toru(0x2e3430, X1 - 1.1, y + 3.35, z, .32, 0, .25, 6); K.ring(X1 - 1.1, z, .12, y, y + 3); }
      P.lopp();
      const onu = K.inimene({ x: -2, z: -6.5, y: Y(-6.5), a: .9, nimi: 'kalamees Semjon', look: { top: 0x4a5a48, hair: 0xa8a8a8, age: 66 }, jutt: ['lõvid ei hammusta. enam', 'kaks lossi ja üks jõgi', 'vasak lõvi on vanem. nali', 'kala näeb mind ja lahkub'] });
      K.tegu({ id: 'paita', x: X1 - 2.7, z: Z - 1.6, y: Y(Z - 1.6), r: 1.6, label: 'Paita lõvi', fn: () => { const n = o.pai = (o.pai || 0) + 1; G()?.fx?.('pick'); utle(['tubli kiisu', 'nina on juba läikiv', 'MJÄU ütles tema. ei öelnud'][(n - 1) % 3]); if (n == 2) G().add(30, 'paitasid lõvi'); } });
      K.tegu({ id: 'munt', x: X1 - 1.3, z: 3.5, y: Y(3.5), r: 1.3, label: 'Viska münt jõkke', fn: () => { const g = G(); if (!g?.maksa?.(1)) return utle('münti pole'); g.fx?.('splash'); utle(K.pick(['soovisin uut Opelit', 'plumps. euro läinud', 'soovisin külma õlut'])); } });
      let selg = null;
      K.tegu({ id: 'selga', x: X1 - 2.7, z: -Z + 1.6, y: Y(-Z + 1.6), r: 1.6, label: 'Roni lõvi selga', fn: () => { const g = G(); if (g.P.sc) return; const q = g.koht(K, X1 - 1.3, -Z + 1.1, H2, Y(-Z + 1.1) + 1.66); selg = { x: q.x, y: q.y, z: q.z, face: q.face, eye: 1, cam: [q.face + 1.9, .25, 6], out: [g.P.p.x, g.P.p.y, g.P.p.z, g.P.face], pose: g.sit }; g.P.sc = selg; utle('HÜAA, lõvi'); if (!o.ratsu) { o.ratsu = 1; g.add(40, 'ratsutasid kivilõvil'); g.hiljem(2.2, () => g.say(onu, 'kivi ei liigu, poiss', 2.4)); } } });
      K.tegu({ id: 'maha', sc: 1, x: X1 - 1.1, z: -Z + 1.1, label: 'Tule lõvi seljast', on: () => !!selg && G().P.sc === selg, fn: () => { const g = G(), u = selg.out; g.P.sc = null; g.P.p.set(u[0], u[1] + .05, u[2]); selg = null; } });
    }
  });
}
