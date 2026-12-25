// What the Kärdla places share: boxes, signs, rooms behind a door and walls on a real outline.
Asi({ laas_pink: { w: 1.9, d: .55, h: .95, iste: [[0, .03, 0, .48]], teeb(o, A) { const T = THREE, P = A.mat(0x8a5c34), J = A.mat(0x3a2a1c); A.mesh(new T.BoxGeometry(1.9, .08, .45), P, 0, .44, .03, o); A.mesh(new T.BoxGeometry(1.9, .4, .08), P, 0, .72, -.22, o); for (const s of [-.8, .8]) A.mesh(new T.BoxGeometry(.1, .5, .4), J, s, .2, 0, o); } } });
window.LaasKardla = K => {
  const T = THREE, PI = Math.PI;
  const B = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), s);
  const toru = (x, y, z, r0, r1, h, c, n = 8) => K.mesh(new T.CylinderGeometry(r1, r0, h, n), K.mat(c), x, y + h / 2, z);
  const silt = (t, w, h, x, y, z, a, o) => { const s = K.silt(t, w, h, o); s.position.set(x, y, z); s.rotation.y = a; return s; };
  const ytle = (id, l, kes, s = 2.6) => { const n = K.o[id] = (K.o[id] || 0) + 1; K.G.say(kes || K.G.P, l[(n - 1) % l.length], s); return n; };
  const korra = (id, p, t) => { if (!K.o['p_' + id]) { K.o['p_' + id] = 1; K.G.add(p, t); } };
  const maa = (x, z) => { const [X, Z] = K.linna(x, z); return K.G.W.ground(X, Z) - K.raam.y; };
  const osta = (id, x, z, label, hind, kes, read, p, t, o = {}) => K.tegu({ id, x, z, r: 1.3, label: `${label}, ${hind} €`, ...o, fn() { const G = K.G; if (!G.maksa(hind)) return G.say(kes || G.P, 'raha on otsas'); G.fx('gulp'); ytle(id, read); if (p) korra(id, p, t); } });
  const olu = (x, z, hind, kes, o = {}) => K.tegu({ id: 'olu', x, z, r: 1.3, label: `Võta õlu, ${hind} €`, ...o, fn() { const G = K.G; if (G.who == 'habe') return G.say(kes, 'sulle ainult viina, tean küll', 2.4); if (!G.maksa(hind)) return G.say(kes, 'võlgu ei anna', 2.4); G.take('beer'); G.say(kes, K.pick(['külm on', 'saare oma, parem kui mandri', 'ära maha aja'])); } });
  // a room from the door (z = 0, +z out) to z0
  const tuba = (x0, x1, z0, h, porand, sein) => { K.pind(x0, z0, x1, 0, 0); B(x0, -.2, z0, x1, 0, .1, porand); B(x0, h, z0, x1, h + .15, .1, 0xf1efe8); for (const [a, b, c, d] of [[x0 - .2, z0, x0, 0], [x1, z0, x1 + .2, 0], [x0, z0 - .2, x1, z0], [x0, 0, x1, .2]]) B(a, 0, b, c, h, d, sein, true);
    B(-.55, 0, -.04, .55, 2.15, 0, 0x6a4a30); B(.3, .95, -.09, .42, 1.05, -.04, 0xd8b050); K.uks(0, -.2, PI, { to: null, label: 'Mine välja' });
    for (let x = x0 + 2.5; x < x1; x += 4) for (let z = z0 + 2; z < -1; z += 4) B(x - .5, h - .07, z - .12, x + .5, h, z + .12, 0xfff8e8); };
  // walls along an outline, with a window in every step of them; y: rows of [bottom, height]
  const maja = (Q, h, col, rows, { samm = 2.4, w = 1.1, piit = 0xf4f2ea, klaas = 0x2c3e4c, uks = 2, y0 = 0 } = {}) => {
    const cx = Q.reduce((s, p) => s + p[0], 0) / Q.length, cz = Q.reduce((s, p) => s + p[1], 0) / Q.length;
    Q.forEach(([ax, az], i) => { const [bx, bz] = Q[(i + 1) % Q.length], L = Math.hypot(bx - ax, bz - az), a = Math.atan2(-(bz - az), bx - ax), mx = (ax + bx) / 2, mz = (az + bz) / 2; let nx = Math.sin(a), nz = Math.cos(a); if (nx * (mx - cx) + nz * (mz - cz) < 0) { nx = -nx; nz = -nz; }
      K.kastR(mx - nx * .15, mz - nz * .15, a, L / 2, .15, y0 - .6, h, K.mat(col), true);
      const n = Math.floor((L - .6) / samm); for (let j = 0; j < n; j++) { const q = (L / 2 + (j - (n - 1) / 2) * samm) / L, x = ax + (bx - ax) * q, z = az + (bz - az) * q; for (const [y, wh] of rows) { if (Math.hypot(x, z) < uks && y < 2.2) continue; for (const [dw, dh, o, c] of [[w + .16, wh + .16, .02, piit], [w, wh, .05, klaas], [.06, wh, .08, piit]]) { const m = K.mesh(new T.BoxGeometry(dw, dh, .04), K.mat(c), x + nx * o, y + wh / 2, z + nz * o); m.rotation.y = a; } } } }); };
  const nelik = (p, col) => { const g = new T.BufferGeometry(), v = []; for (let i = 1; i + 1 < p.length; i++) v.push(...p[0], ...p[i], ...p[i + 1]); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Array(v.length / 3 * 2).fill(0), 2)); g.computeVertexNormals(); return K.mesh(g, K.mat(col, { side: T.DoubleSide })); };
  return { B, toru, silt, ytle, korra, maa, osta, olu, tuba, maja, nelik };
};
