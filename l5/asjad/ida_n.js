// Shared bits of the small Narva places (window.IDAN): a triangle pen with walls, gable roofs and arched windows, a plain room and a stone lion.
{
  const T = THREE, PI = Math.PI, IDAN = window.IDAN = {};
  IDAN.pen = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = []); q.push(...a, ...b, ...c); };
    const nel = (m, a, b, c, d) => { kolm(m, a, b, c); kolm(m, a, c, d); };
    const P = {
      kolm, nel,
      porand(m, x0, z0, x1, z1, y) { nel(m, [x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0]); },
      lagi(m, x0, z0, x1, z1, y) { nel(m, [x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]); },
      sein(m, x0, z0, x1, z1, y0, y1) { nel(m, [x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0]); },
      plokk(m, x0, y0, z0, x1, y1, z1) { P.sein(m, x0, z1, x1, z1, y0, y1); P.sein(m, x1, z1, x1, z0, y0, y1); P.sein(m, x1, z0, x0, z0, y0, y1); P.sein(m, x0, z0, x0, z1, y0, y1); P.porand(m, x0, z0, x1, z1, y1); },
      viil(katus, otsad, x0, z0, x1, z1, e, r, telg = 'z', u = .35) {
        if (telg == 'z') { const c = (x0 + x1) / 2; nel(katus, [x1 + u, e, z1 + u], [x1 + u, e, z0 - u], [c, r, z0 - u], [c, r, z1 + u]); nel(katus, [x0 - u, e, z0 - u], [x0 - u, e, z1 + u], [c, r, z1 + u], [c, r, z0 - u]); kolm(otsad, [x0, e, z1], [x1, e, z1], [c, r - .1, z1]); kolm(otsad, [x1, e, z0], [x0, e, z0], [c, r - .1, z0]); }
        else { const c = (z0 + z1) / 2; nel(katus, [x0 - u, e, z1 + u], [x1 + u, e, z1 + u], [x1 + u, r, c], [x0 - u, r, c]); nel(katus, [x1 + u, e, z0 - u], [x0 - u, e, z0 - u], [x0 - u, r, c], [x1 + u, r, c]); kolm(otsad, [x1, e, z1], [x1, e, z0], [x1, r - .1, c]); kolm(otsad, [x0, e, z0], [x0, e, z1], [x0, r - .1, c]); }
      },
      kaar(m, x, y, z, a, w, h, d = .05) { const c = Math.cos(a), s = Math.sin(a), l = [[-w / 2, 0], [w / 2, 0]]; for (let i = 0; i <= 8; i++) { const q = i / 8 * PI; l.push([Math.cos(q) * w / 2, h - w / 2 + Math.sin(q) * w / 2]); } const p = ([i, j]) => [x + i * c + d * s, y + j, z - i * s + d * c]; for (let i = 0; i < l.length; i++) kolm(m, p([0, h * .45]), p(l[i]), p(l[(i + 1) % l.length])); },
      ruut(m, x, y, z, a, w, h, d = .05) { const c = Math.cos(a), s = Math.sin(a), p = (i, j) => [x + i * c + d * s, y + j, z - i * s + d * c]; nel(m, p(-w / 2, 0), p(w / 2, 0), p(w / 2, h), p(-w / 2, h)); },
      toru(m, x, y, z, r0, r1, h, n = 8, a0 = 0) { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } },
      kast(m, x0, y0, z0, x1, y1, z1) { P.plokk(m, x0, y0, z0, x1, y1, z1); P.lagi(m, x0, z0, x1, z1, y0); },
      lopp() { for (const [m, p] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); K.mesh(g, m); } B.clear(); }
    };
    return P;
  };
  IDAN.tuba = (K, P, x0, z0, x1, z1, h, { sein = 0xf0ece0, porand = [0x8d6b48, 0x84643f], lagi = 0xf6f3ea, sokkel = 0x9a8a72 } = {}) => {
    const n = Math.max(1, Math.round((x1 - x0) / .9)), w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) P.porand(porand[i % porand.length], x0 + i * w, z0, x0 + (i + 1) * w, z1, 0);
    for (const [a, b, c, d] of [[x0, z0, x1, z0], [x1, z0, x1, z1], [x1, z1, x0, z1], [x0, z1, x0, z0]]) { P.sein(sein, a, b, c, d, .5, h); P.sein(sokkel, a, b, c, d, 0, .5); }
    P.lagi(lagi, x0, z0, x1, z1, h); K.pind(x0, z0, x1, z1, 0);
    K.takista(x0 - .4, -1, z0 - .4, x1 + .4, h, z0); K.takista(x0 - .4, -1, z1, x1 + .4, h, z1 + .4); K.takista(x0 - .4, -1, z0, x0, h, z1); K.takista(x1, -1, z0, x1 + .4, h, z1);
  };
  Asi({ ida_n_lovi: { w: 1.1, d: 1.9, h: 1.4, kova: false, teeb(g, A) {
    const col = A.o?.col ?? 0xbdb6a6, m = A.mat(col), t = A.mat(0x8f897c), must = A.mat(0x3a3832), b = (w, h, d, X, Y, Z, q = m) => A.mesh(new A.T.BoxGeometry(w, h, d), q, X, Y, Z, g), s = (r, X, Y, Z, q = m, sy = 1, sz = 1) => A.mesh(new A.T.DodecahedronGeometry(r, 0), q, X, Y, Z, g).scale.set(1, sy, sz);
    b(.66, .55, 1.3, 0, .34, -.25); for (const i of [-1, 1]) { s(.36, i * .26, .33, -.7, m, 1, 1.15); b(.22, .2, .75, i * .25, .1, .55); b(.24, .55, .26, i * .24, .35, .28); s(.09, i * .2, 1.33, .38, t); b(.08, .06, .03, i * .12, 1.12, .735, must); }
    s(.42, 0, .66, .24, m, 1.05, .9); s(.46, 0, 1.02, .3, t, 1.05, .85); s(.3, 0, 1.06, .5); b(.25, .18, .2, 0, .93, .74); b(.12, .07, .05, 0, 1, .85, must); b(.14, .1, 1, .36, .1, -.55, t);
  } } });
}
