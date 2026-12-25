// The giant concrete strawberry of Viljandi: opts s is the size, pikali lays it on its side.
{
  Asi({ louna_maasikas: { w: 1.4, d: 1.4, h: 1.7, teeb(o, A, q = {}) {
    const T = A.T, s = q.s || 1, P = [[0, 0], [.2, .06], [.45, .32], [.63, .7], [.68, 1.02], [.56, 1.28], [.3, 1.41], [0, 1.37]], g = new T.Group(); o.add(g);
    const lisa = (geo, c, x, y, z) => { const m = new T.Mesh(geo, A.mat(c)); m.position.set(x, y, z); g.add(m); return m; }, rad = y => { let i = 1; while (i < P.length - 2 && P[i][1] < y) i++; const [a, b] = [P[i - 1], P[i]]; return a[0] + (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]); };
    lisa(new T.LatheGeometry(P.map(p => new T.Vector2(p[0], p[1])), 14), 0xd4232a, 0, 0, 0);
    for (let k = 0; k < 30; k++) { const y = .22 + k % 5 * .23, a = k * 2.399, r = rad(y) * .99; lisa(new T.OctahedronGeometry(.035), 0xe8c440, Math.sin(a) * r, y, Math.cos(a) * r); }
    for (let k = 0; k < 7; k++) { const a = k * 6.283 / 7, m = lisa(new T.ConeGeometry(.22, .72, 4).scale(1, 1, .25), 0x3f8a32, Math.sin(a) * .34, 1.47, Math.cos(a) * .34); m.rotation.set(1.85, a, 0, 'YXZ'); }
    lisa(new T.CylinderGeometry(.05, .08, .32, 6), 0x3f8a32, 0, 1.52, 0).rotation.z = .25;
    g.scale.setScalar(s); if (q.pikali) { g.rotation.z = 1.9; g.position.set(.7 * s, .62 * s, 0); return { w: 1.7 * s, d: 1.4 * s, h: 1.1 * s }; }
    return { w: 1.2 * s, d: 1.2 * s, h: 1.6 * s };
  } } });
}
