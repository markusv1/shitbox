// The dugout canoe of Soomaa and Sindi, the ride in it, and the plain walls and roofs of the four places east of Pärnu.
{
  const T = THREE, PI = Math.PI;
  Asi({ laas_haabjas: { w: .8, d: 4.6, h: .5, kova: false, teeb(o, A) {
    const P = A.mat(0x7a5230), S = A.mat(0x4a3018), H = A.mat(0xa87c48);
    A.mesh(new T.BoxGeometry(.66, .08, 3), S, 0, .08, 0, o);
    for (const s of [-1, 1]) { A.mesh(new T.BoxGeometry(.08, .32, 3), P, s * .36, .24, 0, o).rotation.z = -s * .18; A.mesh(new T.BoxGeometry(.1, .05, 3), H, s * .4, .41, 0, o); }
    for (const s of [-1, 1]) A.mesh(new T.ConeGeometry(.56, .95, 4).rotateY(PI / 4).scale(1, 1, .42).rotateX(s * PI / 2), P, 0, .24, s * 1.96, o);
    for (const z of [-.8, .7]) A.mesh(new T.BoxGeometry(.66, .05, .2), H, 0, .28, z, o);
    A.mesh(new T.BoxGeometry(.05, .05, 1.5), H, .28, .45, .2, o); A.mesh(new T.BoxGeometry(.18, .03, .46), H, .28, .45, 1.15, o);
  } } });
  // walls along an outline [[x, z]] of the place, from y0 to y1, with collisions
  const seinad = (K, Q, y0, y1, m, lahe = true) => Q.forEach(([ax, az], i) => { const [bx, bz] = Q[(i + 1) % Q.length], L = Math.hypot(bx - ax, bz - az); K.kastR((ax + bx) / 2, (az + bz) / 2, Math.atan2(-(bz - az), bx - ax), L / 2 + .1, .15, y0, y1, typeof m == 'number' ? K.mat(m) : m, lahe); });
  const kolm = (K, p, col) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Array(p.length / 3 * 2).fill(0), 2)); g.computeVertexNormals(); return K.mesh(g, K.mat(col, { side: T.DoubleSide })); };
  // saddle roof over a rectangle, ridge along x, hipped by h metres at the ends
  const katus = (K, x0, z0, x1, z1, y, yr, col, ots, h = 0) => {
    const c = (z0 + z1) / 2, o = .5, a = [x0 - o, y, z0 - o], b = [x1 + o, y, z0 - o], d = [x1 + o, y, z1 + o], e = [x0 - o, y, z1 + o], m = [x0 - o + h, yr, c], n = [x1 + o - h, yr, c];
    kolm(K, [...a, ...b, ...n, ...a, ...n, ...m, ...d, ...e, ...m, ...d, ...m, ...n], col);
    kolm(K, [...e, ...a, ...m, ...b, ...d, ...n], h ? col : ots);
  };
  // a ride in a boat along tee [[x, z]]: the boat g lies at koju [x, z, a], out [x, z, y] is where one gets off
  const soit = (K, { g, tee, koju, vee, out, kiirus = 3.4, lopp }) => {
    const pikk = tee.slice(1).map((p, i) => Math.hypot(p[0] - tee[i][0], p[1] - tee[i][1])), L = pikk.reduce((s, v) => s + v, 0); let q = null, l = 0, a = koju[2];
    const pane = (x, z, b, t) => { g.position.set(x, vee(x, z) + Math.sin(t * 1.8) * .025, z); g.rotation.y = a = b; };
    const kus = () => { let d = l, i = 0; while (i < pikk.length - 1 && d > pikk[i]) d -= pikk[i++]; const [ax, az] = tee[i], [bx, bz] = tee[i + 1], k = Math.min(1, d / pikk[i]); return [ax + (bx - ax) * k, az + (bz - az) * k, Math.atan2(bx - ax, bz - az)]; };
    const istmele = () => { const x = g.position.x - Math.sin(a) * .8, z = g.position.z - Math.cos(a) * .8, c = K.G.koht(K, x, z, a, g.position.y + .3); q.x = c.x; q.y = c.y; q.z = c.z; q.face = c.face; };
    const koduks = () => { q = null; l = 0; pane(koju[0], koju[1], koju[2], 0); };
    const maha = () => { const s = q, G = K.G; koduks(); if (s && G.P.sc === s) { G.P.sc = null; G.P.p.set(s.out[0], s.out[1], s.out[2]); G.P.v.set(0, 0, 0); } };
    koduks();
    K.tick((dt, t) => {
      if (!q) return; const G = K.G; if (G.P.sc !== q) return koduks();
      l = Math.min(L, l + dt * kiirus); const [x, z, b] = kus(); pane(x, z, a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * Math.min(1, dt * 2), t); istmele();
      q.pose = (m, t) => { G.sit(m, t, 1); m.armL.rotation.set(-1.1 + Math.sin(t * 2.4) * .35, 0, .35); m.armR.rotation.set(-1.1 + Math.sin(t * 2.4) * .35, 0, -.1); };
      if (l >= L) { maha(); lopp?.(); }
    });
    K.tegu({ id: 'maha', sc: 1, x: koju[0], z: koju[1], label: 'Tule paadist välja', on: () => !!q && K.G.P.sc === q, fn: maha });
    return () => {
      const G = K.G; if (G.P.sc || q) return false; const c = G.koht(K, out[0], out[1], 0, out[2]);
      q = G.P.sc = { x: c.x, y: c.y, z: c.z, face: c.face, eye: 1, out: [c.x, c.y, c.z, G.P.face], pose: (m, t) => G.sit(m, t, 1), vaade: cam => { cam.position.set(q.x - Math.sin(q.face) * 5.5, q.y + 2.8, q.z - Math.cos(q.face) * 5.5); cam.lookAt(q.x + Math.sin(q.face) * 3, q.y + .3, q.z + Math.cos(q.face) * 3); } };
      l = 0; a = koju[2]; istmele(); return true;
    };
  };
  // held for a while in a pose at x, y, z of the place
  const hoia = (K, x, y, z, a, sek, pose, lopp, cam) => { const G = K.G, P = G.P; if (P.sc) return false; const c = G.koht(K, x, z, a, y), sc = P.sc = { x: c.x, y: c.y, z: c.z, face: c.face, cam: cam ? [c.face + cam[0], cam[1], cam[2]] : [c.face + PI - .7, .25, 4.5], out: [c.x, c.y, c.z, c.face], pose }; G.hiljem(sek, () => { if (P.sc !== sc) return; P.sc = null; P.p.set(c.x, c.y + .05, c.z); lopp?.(); }); return true; };
  // a plank bench with a back, its front towards a
  const pink = (K, x, z, a, y) => { const s = Math.sin(a), c = Math.cos(a), b = (u, v, hw, hd, y0, y1, col) => K.kastR(x + u * c + v * s, z - u * s + v * c, a, hw, hd, y + y0, y + y1, K.mat(col), false); b(0, 0, .85, .2, .4, .47, 0x8a6440); b(0, -.22, .85, .03, .62, .92, 0x8a6440); for (const u of [-.7, .7]) { b(u, 0, .05, .18, -.3, .4, 0x33363a); b(u, -.22, .04, .03, .47, .66, 0x33363a); } K.takista(x - .35, y - .3, z - .35, x + .35, y + .46, z + .35); K.iste(x + s * .02, z + c * .02, a, { h: .47, y }); };
  window.LAAS_V = { seinad, katus, kolm, soit, hoia, pink };
}
