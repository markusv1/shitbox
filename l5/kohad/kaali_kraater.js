// Kaali meteorite crater: the round green lake in the deep bowl, a stone shore to walk around, plank steps down from the south rim; stones are for throwing, nobody swims.
{
  const T = THREE, PI = Math.PI, X0 = -119851, Z0 = 116971, L = 18.65, R = 22; // L: just over the two flat waters the map draws here (16.8 and, on the south side, 18.6)
  // the water of the map under the crater (metres from the middle): inside it the core takes dry ground for deep water, so the shore is a bank of its own
  const P = [[-31, 0], [-31, 10], [-25, 21], [-25, 22], [-12, 30], [-1, 32], [11, 29], [23, 22], [24, 21], [28, 11], [29, 0], [25, -10], [19, -17], [4, -24], [-8, -24], [-24, -16], [-29, -9]];
  const serv = (x, z) => { const l = Math.hypot(x, z) || 1, u = x / l, v = z / l; let d = 24; P.forEach((a, i) => { const b = P[(i + 1) % P.length], ex = b[0] - a[0], ez = b[1] - a[1], q = u * ez - v * ex; if (Math.abs(q) < 1e-6) return; const t = (a[0] * ez - a[1] * ex) / q, s = (a[0] * v - a[1] * u) / q; if (t > 0 && s >= -.001 && s <= 1.001) d = t; }); return Math.max(d, R + 1.5); };
  const G0 = () => World.ground(X0, Z0), g = (x, z) => World.ground(X0 + x, Z0 + z) - G0();
  const kallas = (x, z) => { const r = Math.hypot(x, z); if (r < R - .15) return g(x, z) + 1; /* wading height under the water: the core then offers no jump into it, the fence keeps one out */ const e = serv(x, z) + 1.2; if (r > e + 4) return -1e9; const h = g(x, z), S = Math.max(h + .95, L + .2 - G0()); return r <= e ? S : h + (S - h) * (1 - (r - e) / 4); };
  Koht({
    id: 'kaali_kraater', nimi: 'Kaali meteoriidikraater', x: X0, z: Z0, a: 0, r: 40, kaugus: 500, takso: [-119779, 117004, 0],
    valis(K) {
      const G = () => K.G, N = 72, Ly = L - G0(), kiht = new Map(), kolm = (c, a, b, d) => { let q = kiht.get(c); if (!q) kiht.set(c, q = []); q.push(...a, ...b, ...d); }, nel = (c, a, b, d, e) => { kolm(c, a, b, d); kolm(c, a, d, e); };
      const mat = c => K.mat(c, { transparent: true }) /* called see-through so that climbing does not take the bank for a roof and walk through the fence */;
      const p = (a, r, y) => [Math.sin(a) * r, y, Math.cos(a) * r], at = (a, r, d = 0) => { const q = p(a, r, 0), h = kallas(q[0], q[2]); return [q[0], (h < -1e8 ? g(q[0], q[2]) : h) + d, q[2]]; };
      // an unseen fence in the lake's edge
      for (let i = 0; i < 56; i++) { const a = i / 56 * PI * 2; K.kastR(Math.sin(a) * (R - .35), Math.cos(a) * (R - .35), a, R * PI / 56 + .1, .2, -3, Ly + 2.4, null, true); }
      // water: green, darker in the middle, with weed along the edge
      for (let i = 0; i < 48; i++) { const a = i / 48 * PI * 2, b = (i + 1) / 48 * PI * 2; kolm(0x2f5a3a, [0, Ly, 0], p(a, 12, Ly), p(b, 12, Ly)); nel(0x41704a, p(a, 12, Ly), p(a, R + .1, Ly), p(b, R + .1, Ly), p(b, 12, Ly)); }
      for (let i = 0; i < 60; i++) { const a = K.rnd() * PI * 2, r = 9 + K.rnd() * 12, q = p(a, r, Ly + .012), s = .2 + K.rnd() * .7; nel(i % 3 ? 0x6a8f4a : 0x8aa050, [q[0] - s, q[1], q[2]], [q[0], q[1], q[2] + s * .6], [q[0] + s, q[1], q[2]], [q[0], q[1], q[2] - s * .6]); }
      // the bank: a stone face at the water, gravel on top, grass going out
      for (let i = 0; i < N; i++) {
        const a = i / N * PI * 2, b = (i + 1) / N * PI * 2, ea = serv(Math.sin(a), Math.cos(a)) + 1.2, eb = serv(Math.sin(b), Math.cos(b)) + 1.2, A = at(a, R), B = at(b, R);
        nel(i % 2 ? 0x8a867a : 0x7d796e, [A[0], Math.min(Ly, g(A[0], A[2])) - .4, A[2]], A, B, [B[0], Math.min(Ly, g(B[0], B[2])) - .4, B[2]]);
        const ra = [R, R + 1.8, (R + 1.8 + ea) / 2, ea, ea + 2, ea + 4], rb = [R, R + 1.8, (R + 1.8 + eb) / 2, eb, eb + 2, eb + 4];
        for (let k = 0; k < 5; k++) nel(k ? i % 2 ? 0x6c7048 : 0x67704a : 0xa89c80, at(a, ra[k], .02), at(a, ra[k + 1], .02), at(b, rb[k + 1], .02), at(b, rb[k], .02));
      }
      // broken dolomite on the slopes and along the water
      const kivi = (x, y, z, s, c) => { const a = K.rnd() * 6, k = [0, 1, 2, 3].map(i => [x + Math.cos(a + i * PI / 2) * s * (.7 + K.rnd() * .5), y - .1, z + Math.sin(a + i * PI / 2) * s * (.7 + K.rnd() * .5)]), t = k.map(q => [x + (q[0] - x) * .55, y + s * (.5 + K.rnd() * .4), z + (q[2] - z) * .55]); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; nel(c, k[j], k[i], t[i], t[j]); } nel(c + 0x0c0c0a, t[3], t[2], t[1], t[0]); };
      for (let i = 0; i < 46; i++) { const a = i / 46 * PI * 2 + K.rnd() * .1, r = R + .3 + K.rnd() * .2, q = at(a, r); if (Math.abs(Math.sin(a)) > .2 || Math.cos(a) < 0) kivi(q[0], q[1], q[2], .28 + K.rnd() * .2, 0x97937f); }
      for (let i = 0; i < 150; i++) { const a = K.rnd() * PI * 2, r = serv(Math.sin(a), Math.cos(a)) + 6 + K.rnd() * 20, x = Math.sin(a) * r, z = Math.cos(a) * r; if (z > 0 && Math.abs(x) < 4) continue; const s = .25 + K.rnd() * K.rnd() * 1.1; kivi(x, g(x, z), z, s, K.rnd() < .5 ? 0x9b9884 : 0x84826f); if (s > .7) K.ring(x, z, s * .7, g(x, z) - .5, g(x, z) + s); }
      // plank steps and a hand rail from the south rim
      for (let z = serv(0, 1) + 5.4; z < 64; z += .75) { const h = g(0, z), h2 = g(0, z + .5); nel(0x8a6a44, [-1.1, h + .07, z], [-1.1, h2 + .07, z + .5], [1.1, h2 + .07, z + .5], [1.1, h + .07, z]); }
      const posti = (x, y, z, h, w, c) => { for (const [a, b, d, e] of [[-w, -w, w, -w], [w, -w, w, w], [w, w, -w, w], [-w, w, -w, -w]]) nel(c, [x + a, y, z + b], [x + a, y + h, z + b], [x + d, y + h, z + e], [x + d, y, z + e]); };
      for (let z = serv(0, 1) + 6; z < 64; z += 3) { posti(1.3, g(1.3, z) - .2, z, 1.2, .06, 0x6a4e30); const h = g(1.3, z) + .95, h2 = g(1.3, z + 3) + .95; if (z + 3 < 64) nel(0x7a5c3a, [1.3, h, z], [1.3, h + .09, z], [1.3, h2 + .09, z + 3], [1.3, h2, z + 3]), nel(0x7a5c3a, [1.3, h2, z + 3], [1.3, h2 + .09, z + 3], [1.3, h + .09, z], [1.3, h, z]); K.takista(1.22, g(1.3, z) - .5, z - .1, 1.38, g(1.3, z) + 1, z + .1); }
      for (const [c, q] of kiht) { const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(q, 3)); geo.computeVertexNormals(); K.mesh(geo, mat(c)); }
      K.pind(-36, -29, 36, 37, kallas);
      // signs
      const silt = (x, z, a, txt, w) => { const y = Math.max(g(x, z), kallas(x, z)); K.box(x - .05, y - .3, z - .05, x + .05, y + 1.1, z + .05, mat(0x5a4028)); const s = K.silt(txt, w, .42, { bg: '#f1ebda', fg: '#23301f' }); s.position.set(x, y + 1.3, z + .07); s.rotation.y = a; K.g.add(s); };
      silt(-3, 25, 0, 'ÄRA UJU', 1.4); silt(2.8, 43, 0, 'KAALI KRAATER', 2.4);
      // benches and people
      const y = (x, z) => Math.max(g(x, z), kallas(x, z));
      for (const [x, z, a] of [[-7, 24.5, PI], [23.4, 5, -PI / 2]]) K.asi('pink', x, z, a, { y: y(x, z) });
      K.iste(-7, 24.5, PI, { h: .45, y: y(-7, 24.5) });
      const onu = K.inimene({ x: 5.5, z: 25.5, y: y(5.5, 25.5), a: -2.6, nimi: 'kraatrivaht Priit', pose: 'seisab', jutt: ['see auk tuli taevast, mitte kopaga', 'mitu tuhat aastat vana. mina olen noorem', 'kivi võid visata, ennast ära viska', 'põhja pole keegi näinud. või on, aga ei räägi', 'vesi on roheline loomulikult, mitte minu süü'], look: { top: 0x4a5a32, hair: 0xb0b0b0, age: 61 } });
      // throwing stones: from anywhere on the bank
      const kv = K.mesh(new T.IcosahedronGeometry(.11, 0), mat(0x6e6a62), 0, -9, 0); K.lahti(kv); kv.visible = false;
      const ring = K.mesh(new T.RingGeometry(.8, 1, 24), new T.MeshBasicMaterial({ color: 0xcfe8d0, transparent: true, opacity: .7, depthWrite: false }), 0, Ly + .03, 0); ring.rotation.x = -PI / 2; K.lahti(ring); ring.visible = false;
      let lend = null, lai = 9, hoiatus = false;
      const vise = () => {
        if (lend) return; const P1 = G().P.p, x = P1.x - X0, z = P1.z - Z0, r = Math.hypot(x, z) || 1, pikk = 8 + Math.random() * 10, u = -x / r, v = -z / r, hupe = Math.random() < .35 ? 2 + Math.random() * 4 | 0 : 0;
        lend = { t: 0, x, z, y: P1.y - G0() + 1.4, ex: x + u * ((r - R) + pikk), ez: z + v * ((r - R) + pikk), u, v, hupe, n: 0 }; G().P.face = G().cv.yaw = Math.atan2(u, v); kv.visible = true;
      };
      const pritsi = (x, z, n) => { const [X, Z] = [X0 + x, Z0 + z]; G().puff?.(new T.Vector3(X, L + .1, Z), n, 0xd8ecd8, { sp: 1.5, up: 2.5 }); ring.position.set(x, Ly + .03, z); ring.visible = true; lai = .2; };
      K.tick(dt => {
        if (ring.visible) { lai += dt * 2.2; ring.scale.setScalar(lai); if (lai > 4) ring.visible = false; }
        const l = lend; if (!l) return; l.t += dt; const kestus = l.n ? .35 : 1.1, k = Math.min(1, l.t / kestus);
        kv.position.set(l.x + (l.ex - l.x) * k, l.y + (Ly - l.y) * k + Math.sin(k * PI) * (l.n ? .5 : 3), l.z + (l.ez - l.z) * k);
        if (k < 1) return; pritsi(l.ex, l.ez, l.n < l.hupe ? 6 : 16); G().fx?.('splash');
        if (l.n < l.hupe) { l.n++; l.t = 0; l.x = l.ex; l.z = l.ez; l.y = Ly; l.ex += l.u * 2; l.ez += l.v * 2; return; }
        lend = null; kv.visible = false; const n = K.o.n = (K.o.n || 0) + 1;
        if (l.hupe) { G().say(G().P, `${l.hupe} lutsu!`, 2.2); if (!K.o.luts) { K.o.luts = 1; G().add(80, 'viskasid kraatrisse lutsu'); } } else G().say(G().P, K.pick(['PLARTS', 'põhja läks', 'meteoriit nr 2', 'keegi ei näinud']), 2.2);
        if (n == 1) G().add(60, 'viskasid kivi kraatrisse'); if (n == 5) G().say(onu, 'jäta mõni kivi järgmistele ka', 2.6);
      });
      K.tick(() => { const q = G().P.lend; if (q?.ujub && !hoiatus && Math.hypot(G().P.p.x - X0, G().P.p.z - Z0) < 36) G().say(onu, 'ÄRA UJU!', 2.4); hoiatus = !!q?.ujub; });
      for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2, q = at(a, R + 2.2); K.tegu({ id: 'kivi' + i, x: q[0], z: q[2], y: q[1], r: 5.8, label: 'Viska kivi', on: () => !lend && !G().P.lend, fn: vise }); }
    }, tapp: []
  });
}
