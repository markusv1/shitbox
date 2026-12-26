// Shared bits of the Ida-Viru cliffs and shore (window.KLINT): a triangle pen, a limestone cliff face with a walkable top, and a boulder.
{
  const T = THREE, PI = Math.PI, KLINT = window.KLINT = {};
  Asi({ ida_rahn: { w: 1, d: .9, h: .5, teeb(o, A) { const q = A.mesh(new A.T.DodecahedronGeometry(.55, 0), A.mat(A.o?.col ?? 0xa8a294), 0, .18, 0, o); q.scale.set(1, .62, .85); q.rotation.y = .7; } } });

  KLINT.pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    return {
      kolm, nel,
      kast(m, x0, y0, z0, x1, y1, z1) { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      toru(m, x, y, z, r0, r1, h, n = 8, a0 = 0) { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } },
      latt(m, a, b, r = .05) { const d = new T.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), u = Math.abs(d.y) > d.length() * .9 ? new T.Vector3(1, 0, 0) : new T.Vector3(0, 1, 0), s = new T.Vector3().crossVectors(d, u).setLength(r), t = new T.Vector3().crossVectors(d, s).setLength(r), p = (q, i, j) => [q[0] + s.x * i + t.x * j, q[1] + s.y * i + t.y * j, q[2] + s.z * i + t.z * j]; for (const [i, j, k, l] of [[1, 1, -1, 1], [-1, 1, -1, -1], [-1, -1, 1, -1], [1, -1, 1, 1]]) nel(m, p(a, i, j), p(b, i, j), p(b, k, l), p(a, k, l)); },
      mand(x, y, z, h) { this.toru(0x8a5a3a, x, y - .5, z, .24, .12, h * .7 + .5, 5); for (const [f, r, c] of [[.45, .22, 0x2f5a38], [.65, .17, 0x35653e], [.83, .12, 0x3b6e44]]) this.toru(c, x, y + h * f, z, h * r, 0, h * .3, 7); },
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } B.clear(); }
    };
  };

  KLINT.kihid = K => { let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647; const m = K.tex(256, 512, g => { let y = 0; while (y < 512) { const q = y / 512, h = q < .55 ? 6 + r() * 12 : 14 + r() * 22, c = q < .55 ? [186, 179, 160] : q < .63 ? [118, 126, 96] : q < .84 ? [168, 120, 80] : [120, 124, 130], k = r() * 34 - 17; g.fillStyle = `rgb(${c.map(v => v + k | 0).join()})`; g.fillRect(0, y, 256, h + 1); g.fillStyle = 'rgba(30,24,16,.45)'; g.fillRect(0, y + h - 1.6, 256, 2); if (q < .55) for (let x = r() * 30; x < 256; x += 14 + r() * 40) g.fillRect(x, y, 1.6, h); y += h; } }); m.map.wrapS = T.RepeatWrapping; m.emissiveIntensity = .06; return m; };

  KLINT.kalju = (K, P, { ox, oz, z0 = 0, XS, ZF, mk, reeling = () => false, vahe: auk = null }) => {
    const maa = (x, z) => World.ground(ox + x, oz + z) - K.raam.y;
    const at = x => { let i = 0; while (i < XS.length - 2 && x > XS[i + 1]) i++; const f = Math.max(0, Math.min(1, (x - XS[i]) / (XS[i + 1] - XS[i]))); return z0 + ZF[i] + (ZF[i + 1] - ZF[i]) * f; };
    const top = x => maa(x, z0 + 1), Y = (x, z) => Math.max(top(x), maa(x, z) + .08);
    const xs = []; for (let i = 0; i + 1 < XS.length; i++) { const n = Math.ceil((XS[i + 1] - XS[i]) / 4); for (let j = 0; j < n; j++) xs.push(XS[i] + (XS[i + 1] - XS[i]) * j / n); } xs.push(XS[XS.length - 1]);
    const ROHI = [0x708c46, 0x738f48, 0x6e8a44];
    for (let i = 1; i < xs.length; i++) {
      const a = xs[i - 1], b = xs[i], za = at(a), zb = at(b), ta = top(a), tb = top(b), k = (i * 7 % 5) / 5, k2 = ((i + 1) * 7 % 5) / 5;
      for (let j = 0; j < 6; j++) { const FF = [0, .07, .22, .4, .6, .8, 1], f0 = FF[j], f1 = FF[j + 1], p = (x, zf, f) => { const z = zf + (z0 + 4 - zf) * f; return [x, Y(x, z), z]; }; P.nel(j ? ROHI[(i + j) % 3] : 0xb9b29a, p(a, za, f0), p(a, za, f1), p(b, zb, f1), p(b, zb, f0)); }
      const ba = Math.min(ta - 1, maa(a, za - 4) - 1.5), bb = Math.min(tb - 1, maa(b, zb - 4) - 1.5), F = [0, .12, .45, .75, 1], Na = [0, -.9 - k, .4, -.4, -2.4], Nb = [0, -.9 - k2, .4, -.4, -2.4];
      for (let q = 0; q < 4; q++) { const p = (x, t, bot, z, n, f) => [x, t + (bot - t) * f, z + n]; const v = f => 1 - f; P.nel(mk, p(b, tb, bb, zb, Nb[q + 1], F[q + 1]), p(a, ta, ba, za, Na[q + 1], F[q + 1]), p(a, ta, ba, za, Na[q], F[q]), p(b, tb, bb, zb, Nb[q], F[q]), [[b / 9, v(F[q + 1])], [a / 9, v(F[q + 1])], [a / 9, v(F[q])], [b / 9, v(F[q])]]); }
      for (let j = 0; j < 2; j++) { const x = a + (b - a) * (j + .3) / 2, z = za - 2.5 - (i * 3 + j * 5) % 7, s = .6 + (i * 5 + j) % 4 * .45; P.toru(j ? 0x9a9484 : 0x8a8474, x, maa(x, z) - .3, z, s, s * .4, s * .9, 5, i); }
    }
    K.pind(XS[0], z0 + Math.min(...ZF) - 1, XS[XS.length - 1], z0 + 4, (x, z) => z < at(x) - .05 ? -1e9 : Y(x, z));
    for (let x = XS[0]; x < XS[XS.length - 1] - .1; x += 2) {
      const a = x, b = Math.min(x + 2, XS[XS.length - 1]), za = at(a), zb = at(b), t = Math.min(top(a), top(b)), th = Math.max(Y(a, za), Y(b, zb)), r = Math.atan2(-(zb - za), b - a), L = Math.hypot(b - a, zb - za), zc = (za + zb) / 2;
      K.kastR((a + b) / 2, zc + .3, r, L / 2, .25, Math.min(maa((a + b) / 2, zc - 3), t - 2) - 2, t - .8, null);
      if (auk && (a + b) / 2 > auk[0] && (a + b) / 2 < auk[1]) continue;
      K.kastR((a + b) / 2, zc + .05, r, L / 2 + .1, .12, t - .8, th + 2, null);
      if (reeling(a)) { const ya = Y(a, za + .2), yb = Y(b, zb + .2); for (const h of [.55, 1.05]) P.latt(0x6a5238, [a, ya + h, za + .2], [b, yb + h, zb + .2], .05); P.latt(0x6a5238, [a, ya - .2, za + .2], [a, ya + 1.1, za + .2], .07); }
    }
    return { maa, at, top, Y };
  };
}
