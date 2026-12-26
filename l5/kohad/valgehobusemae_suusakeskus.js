// Valgehobusemäe: the 25 m steel lookout tower with wooden decks on top of the hill in the forest, one can climb it; a sledge run down the slope, a fire place and benches. Frame: +z south down the hill.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const H = K => {
    const W = K.G?.W, G = () => K.G, m = c => typeof c == 'number' ? K.mat(c) : c;
    return {
      G, m,
      maa: (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0,
      B: (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, m(c), s),
      F(list, c) { const p = []; for (const q of list) for (const k of q.length == 3 ? [0, 1, 2] : [0, 1, 2, 0, 2, 3]) p.push(...q[k]); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); return K.mesh(g, m(c)); },
      say: (t, s = 2.4) => G().say(G().P, t, s),
      once(k, n, t) { if (!K.o[k]) { K.o[k] = 1; G().add(n, t); } }
    };
  };
  const MT = 0x6e757c, PU = 0x9a7a52, Y = 22;
  const karkass = (K, B) => { for (const sx of [-1, 1]) for (const sz of [-1, 1]) for (let i = 0; i < 7; i++) { const r = k => 3.4 - k / 7 * 1.3, q = K.mesh(new T.BoxGeometry(.22, Y / 7 + .05, .22), K.mat(MT), sx * (r(i) + r(i + 1)) / 2, (i + .5) * Y / 7, sz * (r(i) + r(i + 1)) / 2); q.rotation.z = sx * .058; q.rotation.x = -sz * .058; } for (let i = 1; i <= 7; i++) { const r = 3.4 - i / 7 * 1.3, y = i * Y / 7; for (const s of [-1, 1]) { B(-r, y - .08, s * r - .06, r, y + .04, s * r + .06, MT); B(s * r - .06, y - .08, -r, s * r + .06, y + .04, r, MT); } } };
  Koht({
    id: 'valgehobusemae_suusakeskus', nimi: 'Valgehobusemäe torn', x: 47230, z: 21966, a: 0, r: 45, kaugus: 800, takso: [47252, 22150, 1.77], tapp: [],
    valis(K) {
      const h = H(K), { B, maa, say, G } = h, o = K.o;
      karkass(K, B);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) { B(sx * 3.4 - .4, -3, sz * 3.4 - .4, sx * 3.4 + .4, .3, sz * 3.4 + .4, 0x9a968a); K.ring(sx * 3.38, sz * 3.38, .3, -3, 4); }
      // the stairs seen climbing inside the frame
      for (let i = 0; i < 14; i++) { const s = i % 2 ? 1 : -1, y = i * Y / 14, q = K.mesh(new T.BoxGeometry(3.5, .08, .8), K.mat(PU), 0, y + Y / 28, s * .6); q.rotation.z = s * .43; }
      // the top deck with its rails and a little roof
      B(-3, Y - .2, -3, 3, Y, 3, PU); for (const s of [-1, 1]) for (const y of [.55, 1.1]) { B(-3, Y + y, s * 3 - .04, 3, Y + y + .07, s * 3 + .04, PU); B(s * 3 - .04, Y + y, -3, s * 3 + .04, Y + y + .07, 3, PU); }
      for (const x of [-3, -1, 1, 3]) for (const s of [-1, 1]) { B(x - .05, Y, s * 3 - .05, x + .05, Y + 1.1, s * 3 + .05, MT); B(s * 3 - .05, Y, x - .05, s * 3 + .05, Y + 1.1, x + .05, MT); }
      for (const s of [-1, 1]) for (const t of [-1, 1]) B(s * 2.2 - .07, Y, t * 2.2 - .07, s * 2.2 + .07, 24.6, t * 2.2 + .07, MT);
      K.mesh(new T.ConeGeometry(3.6, 1.3, 4), K.mat(0x4a5a48), 0, 25.2, 0).rotation.y = PI / 4;
      K.pind(-2.95, -2.95, 2.95, 2.95, Y); for (const [a, b, c, d] of [[-3.1, -3.1, 3.1, -2.95], [-3.1, 2.95, 3.1, 3.1], [-3.1, -3.1, -2.95, 3.1], [2.95, -3.1, 3.1, 3.1]]) K.takista(a, Y - .1, b, c, Y + 1.2, d);
      const vii = (x, z, a, y) => { const g = G(), c = g.koht?.(K, x, z, a, y); if (c) { g.P.p.set(c.x, c.y + .05, c.z); g.P.face = c.face; g.P.v.set(0, 0, 0); if (g.cv) g.cv.yaw = c.face; } };
      K.tegu({ id: 'yles', x: 0, z: 4.4, y: maa(0, 4.4), r: 1.6, label: 'Roni torni', fn: () => { vii(0, 1.5, 0, Y); say(K.pick(['puh. 120 astet', 'jalad värisevad', 'siit paistab ainult mets'])); h.once('torn', 100, 'ronisid Valgehobusemäe torni'); } });
      K.tegu({ id: 'alla', x: -1.8, z: -1.8, y: Y, r: 1.3, label: 'Mine alla', fn: () => vii(0, 4.6, 0, maa(0, 4.6)) });
      K.tegu({ id: 'vaade', x: 0, z: 2.4, y: Y, r: 1.3, label: 'Vaata kaugele', fn: () => say(K.pick(['mets, mets, soo, mets', 'kuskil seal on Aegviidu', 'opel paistab nagu sipelgas']), 2.8) });
      // the sledge: down the south slope and walking back
      const Z0 = 8, Z1 = 70, X = 7, kelk = new T.Group(), t = (a, b, c, col, px, py, pz) => { const q = K.mesh(new T.BoxGeometry(a, b, c), K.mat(col), px, py, pz); kelk.add(q); };
      t(.55, .06, 1, 0xb4362c, 0, .26, 0); for (const s of [-.24, .24]) { t(.05, .08, 1.2, 0x3a3a3e, s, .04, .05); for (const w of [-.35, .35]) t(.05, .2, .05, 0x3a3a3e, s, .14, w); }
      const paika = z => { kelk.position.set(X, maa(X, z), z); kelk.rotation.x = Math.atan2(maa(X, z - 1) - maa(X, z + 1), 2); }; paika(Z0); K.g.add(kelk); K.lahti(kelk);
      K.tegu({ id: 'kelk', x: X - 1.3, z: Z0, y: maa(X - 1.3, Z0), r: 1.8, label: 'Lase kelguga', fn: () => { const g = G(), c = g.koht?.(K, X, Z0, 0, maa(X, Z0)); if (!c || g.P.sc) return; let z = Z0, v = 1; const sc = g.P.sc = { x: c.x, y: c.y + .3, z: c.z, face: c.face, cam: [c.face + PI, .35, 6], out: [c.x, c.y, c.z, c.face], pose: (m, tt) => g.sitLow ? g.sitLow(m, tt) : g.sit?.(m, tt) }; say('HUIIII'); let mine = 1; K.tick(dt => { if (!mine) return; if (g.P.sc !== sc) { mine = 0; paika(Z0); return; } v = Math.min(13, v + dt * 4); z += v * dt; const q = g.koht(K, X, Math.min(z, Z1), 0, maa(X, Math.min(z, Z1))); sc.x = q.x; sc.y = q.y + .3; sc.z = q.z; paika(Math.min(z, Z1)); if (z >= Z1) { mine = 0; g.P.sc = null; g.P.p.set(q.x, q.y + .05, q.z); say(K.pick(['pidurit polnud', 'veel kord!', 'tagumik on tuim'])); h.once('kelk', 80, 'lasid Valgehobusemäelt kelguga'); paika(Z0); } }); } });
      // the fire place
      { const x = -8, z = 6, y = maa(x, z); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; K.mesh(new T.DodecahedronGeometry(.18), K.mat(0x7a766e), x + Math.sin(a) * .6, y + .1, z + Math.cos(a) * .6); } for (const a of [0, 1.05, 2.1]) K.mesh(new T.BoxGeometry(.9, .1, .1), K.mat(0x4a3222), x, y + .14, z).rotation.y = a; K.ring(x, z, .75, y - .5, y + .5);
        for (const s of [-1, 1]) { const bz = z + s * 1.7, g = maa(x, bz); B(x - 1, g + .36, bz - .18, x + 1, g + .44, bz + .18, PU); for (const u of [-.8, .8]) B(x + u - .1, g - .3, bz - .14, x + u + .1, g + .36, bz + .14, 0x6a4a2e); K.iste(x, bz, s < 0 ? 0 : PI, { h: .44, y: g }); }
        K.tegu({ id: 'loke', x: x + 1.4, z, y, r: 1.2, label: 'Küpseta vorsti', fn: () => { say(K.pick(['vorst kukkus tulle', 'väljast must, seest külm', 'parim vorst sel aastal'])); G().fx?.('gulp'); } }); }
    },
    kauge(K) { World.ground(47230, 21966); karkass(K, (a, b, c, d, e, f, col) => K.box(a, b, c, d, e, f, K.mat(col), false)); K.box(-3, Y - .3, -3, 3, Y + 1.1, 3, K.mat(PU), false); K.mesh(new T.ConeGeometry(3.6, 1.3, 4), K.mat(0x4a5a48), 0, 25.2, 0).rotation.y = PI / 4; }
  });
}
