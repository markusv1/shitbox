// The memorial of the ferry Estonia at the foot of the old bastion: a black line that is broken off in the air over the slope, and goes on across the path, rising from the grass. A quiet place: a name to read and nothing else.
(() => {
  const T = THREE, KO = { x: 606, z: -1638 }, mats = {}, W = () => World;
  const maa = (K, x, z) => { const y = W().ground(KO.x + x, KO.z + z) - K.raam.y; return isFinite(y) ? y : 0; };
  // [start, bend, broken end], each x, z and metres above the grass under it, then width and height of the bar at both ends
  const LIIN = [{ p: [[-37.5, -19, -.6], [-22, -21, 1.6], [-7.6, -16.6, 5.4]], w: [.7, 1.15], h: [.5, .8], n: 12 }, { p: [[27, 13.4, -.8], [28.6, 7, 6], [20.6, 1.6, 7.4]], w: [1.3, 1], h: [.95, .7], n: 12 }];
  const mat = () => mats.v ||= W().vmat({ vertexColors: true }), silt = () => mats.s ||= (() => { const c = document.createElement('canvas'); c.width = 256; c.height = 128; const g = c.getContext('2d'), t = new T.CanvasTexture(c); g.fillStyle = '#1b1d1f'; g.fillRect(0, 0, 256, 128); g.fillStyle = '#c9cccd'; g.textAlign = 'center'; g.font = '26px Georgia, serif'; g.fillText('KATKENUD LIIN', 128, 58, 220); g.font = '20px Georgia, serif'; g.fillText('28. IX 1994', 128, 92); t.colorSpace = T.SRGBColorSpace; return W().vmat({ map: t }); })();
  function kuju() { const P = [], C = [], c = new T.Color(), kolm = (a, b, d, h) => { P.push(...a, ...b, ...d); c.set(h); for (let i = 0; i < 3; i++) C.push(c.r, c.g, c.b); }; return { kolm, nelik(a, b, d, e, h) { kolm(a, b, d, h); kolm(a, d, e, h); }, valmis(K) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('color', new T.Float32BufferAttribute(C, 3)); g.computeVertexNormals(); K.mesh(g, mat(), 0, 0, 0); } }; }
  function liin(K, B, L, takista) {
    const Y = L.p.map(([x, z, h]) => maa(K, x, z) + h), at = t => { const s = 1 - t, f = i => s * s * L.p[0][i] + 2 * s * t * L.p[1][i] + t * t * L.p[2][i]; return [f(0), s * s * Y[0] + 2 * s * t * Y[1] + t * t * Y[2], f(1)]; };
    const V = q => new T.Vector3(...q), ring = i => { const t = i / L.n, p = V(at(t)), d = V(at(Math.min(1, t + .02))).sub(V(at(Math.max(0, t - .02)))).normalize(), r = new T.Vector3(-d.z, 0, d.x).normalize(), u = r.clone().cross(d), w = (L.w[0] + (L.w[1] - L.w[0]) * t) / 2, h = (L.h[0] + (L.h[1] - L.h[0]) * t) / 2; if (u.y < 0) u.negate(); return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b], k) => { const q = p.clone().addScaledVector(r, a * w).addScaledVector(u, b * h); if (i == L.n) q.addScaledVector(d, [.5, -.35, .1, .85][k]); return q.toArray(); }); };
    const TOON = [0x17191b, 0x202326, 0x4b5156, 0x1c1f21]; let a = ring(0); for (let i = 1; i <= L.n; i++) { const b = ring(i); for (let k = 0; k < 4; k++) { const m = (k + 1) % 4; B.nelik(a[k], b[k], b[m], a[m], TOON[k]); } a = b; }
    const p = V(a[0]).add(V(a[1])).add(V(a[2])).add(V(a[3])).multiplyScalar(.25).toArray(); for (let k = 0; k < 4; k++) B.kolm(a[k], p, a[(k + 1) % 4], 0x33373a);
    if (takista) for (let i = 0; i < 40; i++) { const q = at((i + .5) / 40), g = maa(K, q[0], q[2]); if (q[1] - g < 2.1) K.takista(q[0] - .45, g - 1, q[2] - .45, q[0] + .45, q[1] + .4, q[2] + .45); }
  }
  // a dark stone leaning back, with the name on it. a: where it looks, 0 south, 1.57 east
  function kivi(K, B, x, z, a) { const y = maa(K, x, z), c = Math.cos(a), s = Math.sin(a), p = (u, h, v) => [x + u * c + v * s, y + h, z - u * s + v * c], F = [p(-1, -.3, .45), p(1, -.3, .45), p(1, .95, .05), p(-1, .95, .05)], T1 = [p(-1, -.3, -.35), p(1, -.3, -.35), p(1, .95, -.25), p(-1, .95, -.25)]; B.nelik(F[0], F[1], F[2], F[3], 0x1b1d1f); B.nelik(T1[1], T1[0], T1[3], T1[2], 0x17191b); B.nelik(F[1], T1[1], T1[2], F[2], 0x202326); B.nelik(T1[0], F[0], F[3], T1[3], 0x202326); B.nelik(F[3], F[2], T1[2], T1[3], 0x3a3f43);
    const m = new T.Mesh(new T.PlaneGeometry(1.7, .85), silt()), q = p(0, .42, .24); m.position.set(...q); m.rotation.order = 'YXZ'; m.rotation.y = a; m.rotation.x = -.31; K.g.add(m); K.takista(x - .9, y - 1, z - .9, x + .9, y + 1, z + .9);
    const [u, , w] = p(0, 0, 1.6); K.tegu({ id: 'nimi' + Math.round(x), x: u, z: w, y: maa(K, u, w), r: 2.2, label: 'Loe nime', fn: () => K.G.toast('Katkenud liin. Parvlaev Estonia mälestuseks, 28. september 1994') }); }
  Koht({ id: 'katkenudliin', nimi: 'Katkenud liin', x: KO.x, z: KO.z, a: 0, r: 7, kaugus: 260, etak: [], jata: true, takso: [KO.x + 1, KO.z + 14, 2.6], tapp: [],
    kauge(K) { const B = kuju(); for (const L of LIIN) liin(K, B, L); B.valmis(K); },
    valis(K) { const B = kuju(); for (const L of LIIN) liin(K, B, L, 1);
      const l = [[20.4, 5.4], [25.6, 8.6], [27.2, 15.4], [22.4, 15.8]], h = l.map(([x, z]) => [x, maa(K, x, z) + .05, z]); B.nelik(h[3], h[2], h[1], h[0], 0x7f858a); // grey stones under the second half
      kivi(K, B, 24.6, 11.6, -1.2); kivi(K, B, -15.6, -14.2, .7); B.valmis(K); } });
})();
