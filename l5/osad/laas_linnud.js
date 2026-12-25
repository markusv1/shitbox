// What the bird places of Matsalu and the small harbours share: a bird tower with stairs, storks and geese, a look through binoculars.
{
  const T = THREE, PI = Math.PI, PUU = 0x8a6a48, TUME = 0x5a4430;
  let M;
  // many coloured boxes [colour, x, y, z, w, h, d, turn] as one mesh that can move
  const kimp = (K, kastid, x = 0, y = 0, z = 0, a = 0) => {
    const P = [], N = [], C = [], c = new T.Color();
    for (const [col, px, py, pz, w, h, d, ry = 0] of kastid) { const g = new T.BoxGeometry(w, h, d).toNonIndexed(); g.rotateY(ry); g.translate(px, py, pz); P.push(...g.attributes.position.array); N.push(...g.attributes.normal.array); c.set(col); for (let i = 0; i < g.attributes.position.count; i++) C.push(c.r, c.g, c.b); g.dispose(); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setAttribute('color', new T.Float32BufferAttribute(C, 3));
    M ||= new T.MeshLambertMaterial({ vertexColors: true }); const m = K.mesh(g, M, x, y, z); m.rotation.y = a; K.lahti(m); return m;
  };
  // a goose or a stork standing at 0, looking to +z
  const hani = (x, y, z, a = 0) => { const s = Math.sin(a), c = Math.cos(a), q = (col, i, h, j, w, hh, d) => [col, x + i * c + j * s, y + h, z - i * s + j * c, w, hh, d, a]; return [q(0x8a8278, 0, .34, 0, .26, .24, .55), q(0xe8e4dc, 0, .3, -.27, .2, .14, .14), q(0x5a5248, 0, .52, .24, .09, .28, .09), q(0x5a5248, 0, .68, .3, .12, .12, .18), q(0xe89030, 0, .66, .43, .06, .05, .1), q(0xd8802c, -.07, .11, 0, .03, .22, .03), q(0xd8802c, .07, .11, 0, .03, .22, .03)]; };
  const kurg = (x, y, z, a = 0) => { const s = Math.sin(a), c = Math.cos(a), q = (col, i, h, j, w, hh, d) => [col, x + i * c + j * s, y + h, z - i * s + j * c, w, hh, d, a]; return [q(0xf2f0ea, 0, .72, 0, .28, .3, .6), q(0x1c1c1e, 0, .7, -.4, .24, .18, .3), q(0xf2f0ea, 0, 1, .28, .09, .42, .09), q(0xf2f0ea, 0, 1.22, .34, .13, .12, .18), q(0xd83a24, 0, 1.2, .56, .05, .05, .3), q(0xd83a24, -.07, .29, .02, .035, .58, .035), q(0xd83a24, .07, .29, .02, .035, .58, .035)]; };
  // a skein of birds in the air, flapping as one
  const parv = (K, n, col, ots, suurus = 1) => { const l = []; for (let i = 0; i < n; i++) { const r = Math.ceil(i / 2), x = (i % 2 ? r : -r) * 1.3 * suurus, z = -r * 1.1 * suurus, y = (i % 3) * .15; l.push([col, x, y, z, .18 * suurus, .16 * suurus, .6 * suurus], [ots, x - .45 * suurus, y + .06, z, .8 * suurus, .05, .24 * suurus], [ots, x + .45 * suurus, y + .06, z, .8 * suurus, .05, .24 * suurus]); } return kimp(K, l); };
  // look through the binoculars: the camera goes near what is watched
  const binokkel = (K, { id, x, z, y = 0, r = 1.4, label = 'Vaata binokliga', siht, kaugus = 6, a, read, punktid = 40, tekst }) => {
    let q = null; const lopp = () => { const P = K.G.P; if (P.sc !== q) return; P.sc = null; q = null; };
    K.tegu({ id, x, z, y, r, label, fn: () => {
      const G = K.G, P = G.P; if (P.sc) return; const c = G.koht(K, x, z, a, y), v = siht(), [X, Z] = K.linna(v[0], v[2]), dx = X - c.x, dz = Z - c.z, d = Math.hypot(dx, dz) || 1;
      const cur = q = P.sc = { x: c.x, y: c.y, z: c.z, face: Math.atan2(dx, dz), cam: [0, .2, 4], out: [c.x, c.y, c.z, c.face], pose: m => { m.armL?.rotation.set(-2, 0, .45); m.armR?.rotation.set(-2, 0, -.45); } };
      cur.vaade = (cam, dt, t) => { const Y = K.raam.y + v[1]; cam.position.set(X - dx / d * kaugus + Math.sin(t * .7) * .12, Y + kaugus * .28 + Math.sin(t * .9) * .08, Z - dz / d * kaugus); cam.lookAt(X, Y + .3, Z); };
      const n = K.o[id] = (K.o[id] || 0) + 1; G.say(P, read[(n - 1) % read.length], 3); if (n == 1) G.add(punktid, tekst); G.hiljem(14, () => { if (q === cur) lopp(); });
    } });
    K.tegu({ id: id + '_maha', x, z, y, sc: 1, label: 'Pane binokkel ära', on: () => !!q && K.G.P.sc === q, fn: lopp });
  };
  // a wooden bird tower: a railed platform at h, stairs along the +x side rising towards -z from the foot at z = 5.6
  const torn = (K, P, { h = 4.5, katusega = true } = {}) => {
    const maa = (x, z) => { const [X, Z] = K.linna(x, z); return K.G.W.ground(X, Z) - K.raam.y; };
    const y0 = maa(2.4, 5.8), all = -1.5, ramp = z => y0 + (h - y0) * Math.max(0, Math.min(1, (5.6 - z) / 6));
    K.pind(-1.8, -1.8, 1.8, 1.8, h); K.pind(1.8, -1.8, 3.1, -.4, h); K.pind(1.8, -.4, 3.1, 5.9, (x, z) => ramp(z));
    for (const x of [-1.7, 1.7]) for (const z of [-1.7, 1.7]) P.kast(TUME, x - .12, all, z - .12, x + .12, h + (katusega ? 2.4 : 1.1), z + .12);
    for (const z of [-1.7, 1.7]) for (const s of [-1, 1]) P.nel(PUU, [-1.7 * s, .2, z], [-1.7 * s + .16 * s, .2, z], [1.7 * s, h - .4, z], [1.7 * s - .16 * s, h - .4, z], [0, 0, Math.sign(z)]);
    K.takista(-1.82, all, -1.8, 1.8, h - .3, 1.8);
    for (let i = 0; i < 12; i++) { const a = -1.8 + i * .3; P.kast(i % 2 ? PUU : 0x947452, a, h - .14, -1.8, a + .29, h, 1.8); }
    P.kast(PUU, 1.8, h - .14, -1.8, 3.1, h, -.4); P.kast(TUME, 2.9, all, -1.75, 3.1, h, -1.55);
    for (let i = 0; i < 24; i++) { const z = 5.6 - i * .25, y = ramp(z - .25); P.kast(PUU, 1.86, y - .1, z - .25, 3.04, y, z); }
    // rails: the collisions reach the ground so nobody gets under the deck or the stairs
    const piire = (x0, z0, x1, z1, y, ya = all) => { K.takista(x0 - .05, ya, z0 - .05, x1 + .05, y + 1.1, z1 + .05); P.kast(TUME, x0 - .05, y + .95, z0 - .05, x1 + .05, y + 1.05, z1 + .05); P.kast(PUU, x0 - .03, y + .45, z0 - .03, x1 + .03, y + .52, z1 + .03); };
    piire(-1.8, -1.8, 1.8, -1.8, h, h - .4); piire(-1.8, 1.8, 1.8, 1.8, h, h - .4); piire(-1.8, -1.8, -1.8, 1.8, h, h - .4); piire(1.8, -.4, 1.8, 1.8, h, h - .4); piire(1.8, -1.8, 3.1, -1.8, h); piire(3.1, -1.8, 3.1, -.4, h);
    for (let i = 0; i < 8; i++) { const z = -.4 + i * .75, y = ramp(z + .375); for (const x of [1.8, 3.1]) { if (x == 1.8 && z < 1.5) { if (x == 1.8) K.takista(x - .05, all, z, x + .05, h - .3, Math.min(1.8, z + .75)); continue; } K.takista(x - .05, all, z, x + .05, y + 1.1, z + .75); P.kast(TUME, x - .05, y - .2, z + .33, x + .05, y + 1.05, z + .43); P.nel(TUME, [x, ramp(z) + .95, z], [x, ramp(z + .75) + .95, z + .75], [x, ramp(z + .75) + 1.05, z + .75], [x, ramp(z) + 1.05, z], [x < 2 ? -1 : 1, 0, 0]); P.nel(TUME, [x, ramp(z) + .95, z], [x, ramp(z + .75) + .95, z + .75], [x, ramp(z + .75) + 1.05, z + .75], [x, ramp(z) + 1.05, z], [x < 2 ? 1 : -1, 0, 0]); } }
    if (katusega) P.toru(0x6a5a44, 0, h + 2.4, 0, 2.8, 0, 1.1, 4, PI / 4);
    return { maa, h };
  };
  window.LAAS_L = { kimp, hani, kurg, parv, binokkel, torn };
  Osa(() => ({ id: 'laas_linnud' }));
}
