// Pärnu vasak muul kaldast merele: üks katkematu kivitee (kaardi vee sisse jäävad augud kinni), otsani ja tagasi.
{
  const L = [[-13948, 117152], [-14022, 117213], [-14081, 117300], [-14203, 117504], [-14344, 117740], [-14387, 117813], [-14602, 118073], [-14769, 118276], [-14826, 118364]], Y = 1.2, W2 = 1.7, P = [];
  for (let i = 0; i + 1 < L.length; i++) { const [a, b] = [L[i], L[i + 1]], n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 6); for (let k = 0; k < n; k++) P.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n, a[0] + (b[0] - a[0]) * (k + 1) / n, a[1] + (b[1] - a[1]) * (k + 1) / n]); }
  Osa(G => {
    const T = G.T; let M = null;
    return {
      id: 'laas_muul', fresh: () => ({}),
      tile(t) {
        const pos = [], nor = [], col = [], c = new T.Color();
        const kolm = (p, q, r, h) => { const u = [q[0] - p[0], q[1] - p[1], q[2] - p[2]], v = [r[0] - p[0], r[1] - p[1], r[2] - p[2]], n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(...n) || 1; c.setHex(h); for (const s of [p, q, r]) { pos.push(...s); nor.push(n[0] / l, n[1] / l, n[2] / l); col.push(c.r, c.g, c.b); } };
        const nel = (a, b, d, e, h) => { kolm(a, b, d, h); kolm(a, d, e, h); };
        P.forEach(([x0, z0, x1, z1], i) => {
          const mx = (x0 + x1) / 2 - t.x, mz = (z0 + z1) / 2 - t.z; if (mx < 0 || mx >= 256 || mz < 0 || mz >= 256) return;
          const ax = x0 - t.x, az = z0 - t.z, bx = x1 - t.x, bz = z1 - t.z, l = Math.hypot(bx - ax, bz - az), nx = (bz - az) / l, nz = -(bx - ax) / l;
          t.tekk(ax, az, bx, bz, W2, Y, Y);
          const p = (x, z, o, y) => [x + nx * o, y, z + nz * o], y = Y + .025 + (i % 2) * .004;
          nel(p(ax, az, W2, y), p(bx, bz, W2, y), p(bx, bz, -W2, y), p(ax, az, -W2, y), i % 2 ? 0x9b968d : 0x928d84);
          for (const s of [1, -1]) { const a = p(ax, az, s * W2, y), b = p(bx, bz, s * W2, y), d = p(bx, bz, s * (W2 + 1.1), -.3), e = p(ax, az, s * (W2 + 1.1), -.3); s > 0 ? nel(a, e, d, b, 0x6f6c66) : nel(a, b, d, e, 0x6f6c66); }
          if (i % 9 == 4) { const s = i % 2 ? 1 : -1, x = mx + nx * s * 1.4, z = mz + nz * s * 1.4; for (const [o, w, h, k] of [[0, .14, .7, 0x3a3a3e], [.7, .17, .12, 0xc8362c]]) { const q = [[-w, -w], [w, -w], [w, w], [-w, w]]; for (let j = 0; j < 4; j++) { const [u, v] = q[j], [e, f] = q[(j + 1) % 4]; nel([x + u, Y + o, z + v], [x + u, Y + o + h, z + v], [x + e, Y + o + h, z + f], [x + e, Y + o, z + f], k); } } t.ring(x, z, .22, Y + 1); }
        });
        if (!pos.length) return;
        M ||= G.W.vmat({ vertexColors: true });
        const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(nor, 3)); g.setAttribute('color', new T.Float32BufferAttribute(col, 3));
        const m = new T.Mesh(g, M); m.userData.kaugelt = 1; t.g.add(m);
      }
    };
  });
}
