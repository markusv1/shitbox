// Ehalkivi, the biggest boulder of Estonia (about 50 m round, 7.6 m high) lying in the sea off Letipea: stepping stones from the shore, a natural ledge winding up to the top, a board and a man who knows it. Frame: the middle of the stone, +x east, +z south.
{
  const T = THREE, PI = Math.PI, H = 6.6, A0 = 45 / 180 * PI, DA = 1.5 * PI; // the ledge starts facing the shore (south-east) and winds up
  const R = h => h <= 3 ? 8 - h * .2 : h <= H ? 7.4 - (h - 3) * .6 : 5.3; // radius at a height above the water
  const nurk = (x, z) => { let a = Math.atan2(x, z) - A0; while (a < -.3) a += PI * 2; return a; };
  const kivi = (lahe) => { // rings of the rock, a bit uneven
    const P = [], n = lahe ? 24 : 10, ys = lahe ? [-2.5, 0, 1.5, 3, 4.2, 5.4, H - .05] : [-2, 3, H], rr = (i, y) => (R(Math.max(0, y)) - .15) * (1 + Math.sin(i / n * PI * 6 + y) * .025), v = (i, y) => { const a = i / n * PI * 2; return [Math.sin(a) * rr(i % n, y), y, Math.cos(a) * rr(i % n, y)]; };
    const col = [], C = (a, b, c, k) => { P.push(...a, ...b, ...c); const q = new T.Color(k); for (let i = 0; i < 3; i++) col.push(q.r, q.g, q.b); };
    for (let j = 0; j + 1 < ys.length; j++) for (let i = 0; i < n; i++) { const k = [0x8a7a72, 0x96857a, 0x7e7069, 0x9a8a84][(i * 7 + j * 3) % 4], a = v(i, ys[j]), b = v(i + 1, ys[j]), c = v(i + 1, ys[j + 1]), d = v(i, ys[j + 1]); C(a, b, c, ys[j] < 1 ? 0x52605a : k); C(a, c, d, ys[j] < 1 ? 0x52605a : k); }
    for (let i = 0; i < n; i++) C(v(i, ys[ys.length - 1]), v(i + 1, ys[ys.length - 1]), [0, H + .02, 0], i % 2 ? 0x8d7d74 : 0x93837a);
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('color', new T.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); return g;
  };
  const silt = (K, t, w, h, x, y, z, ry, o) => { const m = K.silt(t, w, h, o); m.position.set(x, y, z); m.rotation.y = ry || 0; return m; };
  Koht({
    id: 'letipea_ehalkivi', nimi: 'Ehalkivi', x: 104317, z: -16181, a: 0, r: 75, kaugus: 420, takso: [104324, -15896, 1.6],
    valis(K) {
      const G = () => K.G, maa = (x, z) => G()?.W?.ground ? G().W.ground(...K.linna(x, z)) - K.g.position.y : 0, M = c => K.mat(c), o = K.o, meri = -K.g.position.y, Y = meri + .35;
      const mat = new T.MeshLambertMaterial({ vertexColors: true }); K.mesh(kivi(1), mat, 0, meri, 0);
      for (let y = -2; y < H - .01; y += .55) K.ring(0, 0, R(Math.min(H, Math.max(0, y))) - .2, meri + y - (y < 0 ? .2 : 0), meri + Math.min(H - .1, y + .55));
      // the ledge: up round the stone, then the flat top
      const tase = a => Y - meri - .35 + (H - 0) * Math.min(1, Math.max(0, a / DA));
      K.pind(-10, -10, 10, 10, (x, z) => { const r = Math.hypot(x, z), a = nurk(x, z); if (a <= DA + .25) { const h = tase(a), lo = R(h) - 1.6, hi = R(h) + 1.5; if (r >= lo && r <= hi) return Math.max(Y, meri + h + .02); if (h >= H - .02 && r <= hi) return meri + H + .02; } return r <= R(H) + .1 && a > DA - .6 && a <= DA + .25 ? meri + H + .02 : -1e9; });
      K.pind(-5.7, -5.7, 5.7, 5.7, (x, z) => Math.hypot(x, z) <= 5.7 ? meri + H + .02 : -1e9);
      for (let i = 0; i < 40; i++) { const a = i / 39 * DA, h = tase(a), r = R(h) + .65, x = Math.sin(a + A0) * r, z = Math.cos(a + A0) * r, b = K.mesh(new T.BoxGeometry(1.8, .7, 1.4), M([0x8a7a72, 0x7e7069][i % 2]), x, meri + Math.max(h, .35) - .36, z); b.rotation.y = a + A0; // one slab of the ledge
        if (i % 2 == 0 && i > 3 && i < 38) { const q = R(h) + 1.6, X = Math.sin(a + A0) * q, Z = Math.cos(a + A0) * q; K.mesh(new T.IcosahedronGeometry(.28, 0), M(0x6a5e58), X, meri + h + .15, Z); K.ring(X, Z, .22, meri + h, meri + h + 1); } }
      // stepping stones from the shore to the foot of the ledge
      const s = Math.sin(A0), c = Math.cos(A0); let L = 14; while (L < 110 && maa(s * L, c * L) < meri + .3) L += 2;
      for (let d = 8.2; d <= L + 2; d += 1.25) { const x = s * d + Math.sin(d * 2.1) * .2, z = c * d + Math.cos(d * 2.1) * .2; K.mesh(new T.CylinderGeometry(.55 + (d * 7 % 3) * .08, .85, .9, 6), M(d * 3 % 2 < 1 ? 0x7a7470 : 0x8a7c74), x, meri - .12, z); }
      K.pind(-2, -2, L + 3, L + 3, (x, z) => { const d = x * s + z * c, v = Math.abs(x * c - z * s); return d >= 6 && d <= L + 3 && v <= 1.4 ? Math.max(Y, maa(x, z)) : -1e9; });
      // on the top
      { const t = meri + H + .02; K.tegu({ id: 'karju', x: 0, z: 0, y: t, r: 2.5, label: 'Karju merele', fn: () => { const g = G(); g.say(g.P, K.pick(['MA OLEN KIVI KUNINGAS', 'OPEL TÖÖTAB', 'KUS MU ÕLU ON', 'VAATA EMA']), 2.6); if (!o.tipp) { o.tipp = 1; g.add(100, 'ronisid Eesti suurima kivi otsa'); } } });
        K.mesh(new T.BoxGeometry(1.4, .3, .7), M(0x6a5e58), -1.8, t + .15, -1.2); K.takista(-2.5, t, -1.55, -1.1, t + .3, -.85); K.iste(-1.8, -1.2, -2.2, { h: .32, y: t }); }
      // on the shore: the board and the man
      { const x = s * (L + 3) + 2.5, z = c * (L + 3) - 1, h = maa(x, z); for (const d of [-.8, .8]) K.box(x + d - .05, h, z - .05, x + d + .05, h + 1.6, z + .05, M(0x5a4432), false); K.box(x - .95, h + .8, z - .07, x + .95, h + 1.75, z + .07, M(0x5a4432), false); silt(K, 'EHALKIVI\n930 kuupmeetrit', 1.8, .85, x, h + 1.28, z + .08, 0, { bg: '#e8e0c8', fg: '#3a2a1c' }); silt(K, 'ära vii kaasa', 1.8, .85, x, h + 1.28, z - .08, PI, { bg: '#e8e0c8', fg: '#3a2a1c' }); K.takista(x - .95, h, z - .15, x + .95, h + 1.8, z + .15);
        const gx = x - 4.5, gz = z + 1, gh = maa(gx, gz); K.inimene({ x: gx, z: gz, y: gh, a: -2.3, nimi: 'kivimees Arvo', pose: 'seisab', jutt: ['tuli Soomest, passi polnud', 'viis inimest ei tõsta, proovisime', 'mööda serva saab üles', 'märjad kivid on libedad, nagu vend'], look: { age: 54, hair: 0x8a8078, top: 0x2a5a7a, beard: true } }); }
    },
    kauge(K) { K.mesh(kivi(0), new T.MeshLambertMaterial({ vertexColors: true }), 0, -K.g.position.y, 0); }, tapp: []
  });
}
