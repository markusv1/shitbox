// The road to Rapla and the village shop at its end: a strip of its own, far away from the party. Built when somebody first has to go there.
const Rapla = (() => {
  const T = THREE, W = World, { mesh, cyl, mat, M } = W, X = 900, Y = 12, Z0 = -200, Z1 = 200; // the road runs along z, from Z0 (home) to the shop at Z1
  const bx = (w, h, d, m, x, y, z, par) => mesh(new T.BoxGeometry(w, h, d), m, x, y, z, par);
  function sign(txt, w, h, bg, fg, size = 74) {
    const c = document.createElement('canvas'); c.width = 512; c.height = Math.round(512 * h / w); const g = c.getContext('2d'), t = new T.CanvasTexture(c), H = c.height; t.colorSpace = T.SRGBColorSpace;
    const d = () => { g.fillStyle = bg; g.fillRect(0, 0, 512, H); g.strokeStyle = fg; g.lineWidth = 8; g.strokeRect(8, 8, 496, H - 16); g.fillStyle = fg; g.textAlign = 'center'; g.font = size + 'px "Lilita One","Arial Black",sans-serif'; g.fillText(txt, 256, H / 2 + size * .36, 460); t.needsUpdate = true; }; d(); document.fonts.load('74px "Lilita One"').then(d, () => {});
    return new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshLambertMaterial({ map: t }));
  }
  // egg cups with chicken feet: the last thing in the shop that holds liquid
  function cup() { const o = new T.Group(), y = mat(0xf08a1c); mesh(cyl(.05, .034, .07, 9), M.white, 0, .085, 0, o); mesh(cyl(.041, .041, .008, 9), mat(0xd9c9a0), 0, .118, 0, o); for (const s of [-1, 1]) { bx(.012, .05, .012, y, s * .018, .03, 0, o); bx(.03, .012, .05, y, s * .02, .006, .012, o); } return W.bake(o); }
  let b = null;
  function build() {
    if (b) return b; const g = new T.Group(), st = new T.Group(); g.position.set(X, Y, 0); W.scene.add(g); g.add(st); let seed = 5; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647, flat = (w, d, m, x, y, z, par = st) => { const k = mesh(new T.PlaneGeometry(w, d, 1, Math.ceil(d / 24)).rotateX(-Math.PI / 2), m, x, y, z, par); k.castShadow = false; k.receiveShadow = true; return k; };
    flat(380, 780, mat(0x68983c), 0, -.1, 0); for (const s of [-1, 1]) for (let i = 0; i < 9; i++) flat(60, 34, mat([0xbfa552, 0x7fae48, 0x5b8238][(i + (s > 0 ? 1 : 0)) % 3]), s * 46, -.05, Z0 + 14 + i * 46);
    flat(8, Z1 - Z0 + 66, mat(0xb39468), 0, 0, -21); flat(6.4, Z1 - Z0 + 66, mat(0x6f6b66), 0, .05, -21); for (let z = Z0 - 40; z < Z1 - 8; z += 9) flat(.16, 3, M.white, 0, .08, z);
    // holes in the road, [z, x]. The way back starts at z 30
    const holes = [[-168, .4], [-138, -1.7], [-112, 1.6], [-86, -.2], [-62, 1.9], [-40, -1.6], [-14, .3], [8, -1.9], [66, 1.2], [118, -1.1], [150, 1.5]], dk = mat(0x3b3733), rim = mat(0x8f8a83); for (const [z, x] of holes) { const a = mesh(new T.CircleGeometry(1.02, 9).rotateX(-Math.PI / 2), rim, x, .09, z, st), c = mesh(new T.CircleGeometry(.8, 8).rotateX(-Math.PI / 2), dk, x, .12, z, st); a.castShadow = c.castShadow = false; }
    // trees, instanced
    const tr = []; for (let i = 0; i < 150; i++) { const s = i % 2 ? 1 : -1, x = s * (i % 5 ? 7.5 + rnd() * 5 : 78 + rnd() * 20), z = Z0 - 60 + rnd() * 500; if (z > Z1 - 14 && Math.abs(x) < 24) continue; tr.push([x, z, .8 + rnd() * .7]); }
    const inst = (geo, m, y) => { const I = new T.InstancedMesh(geo, m, tr.length), o = new T.Object3D(); tr.forEach(([x, z, s], i) => { o.position.set(x, y * s, z); o.scale.setScalar(s); o.rotation.y = i; o.updateMatrix(); I.setMatrixAt(i, o.matrix); }); I.frustumCulled = false; g.add(I); }; inst(cyl(.13, .2, 1.6, 5), M.wood, .8); inst(new T.ConeGeometry(1.6, 3.4, 6), mat(0x2f6b3f), 2.9); inst(new T.ConeGeometry(1.1, 2.9, 6), mat(0x3f8850), 4.9);
    // a bus stop, letter boxes, hay, a red barn
    for (const [x, z] of [[-16, -90], [20, -30], [-24, 40], [17, 96], [26, -150]]) { const k = mesh(cyl(1, 1, 1.5, 11), mat(0xe2c56a), x, .95, z, st); k.rotation.set(Math.PI / 2, 0, x); } bx(9, 4, 6, mat(0x9a3f33), 24, 2, 20, st); { const r = bx(10, .3, 5, M.dark, 24, 4.9, 18, st), q = bx(10, .3, 5, M.dark, 24, 4.9, 22, st); r.rotation.x = -.5; q.rotation.x = .5; }
    bx(2.6, .12, 1.5, M.dark, -6.2, 2.3, 70, st); bx(.1, 2.3, 1.4, M.bench, -7.4, 1.15, 70, st); for (const z of [69.4, 70.6]) bx(.1, 2.3, .1, M.wood, -5, 1.15, z, st); bx(.4, .08, 1.3, M.wood, -7, .5, 70, st);
    // road signs for the way out, one for the way back
    const post = (txt, z, back, w = 3, x = 4.6 * (back ? 1 : -1)) => { const s = sign(txt, w, 1, '#1d4fa3', '#ffffff'); s.position.set(x, 2.25, z); s.rotation.y = back ? 0 : Math.PI; g.add(s); bx(w + .1, 1.1, .05, M.grey, x, 2.25, z + (back ? -.04 : .04), st); for (const q of [-1, 1]) mesh(cyl(.05, .05, 2.4, 6), M.grey, x + q * w * .35, 1.2, z + (back ? -.1 : .1), st); };
    post('RAPLA 17 km', Z0 + 42); post('RAPLA 2 384 km', Z0 + 158); post('RAPLA SIINSAMAS', Z0 + 318, 0, 3.6); post('SHITBOX 3 km', -30, 1);
    // the shop has no front wall, so the car and the camera fit in. Counter at Z1 + 6
    const zc = Z1 + 6, sh = new T.Group(); sh.position.z = zc; st.add(sh); const wall = mat(0xe9d9a4), wo = mat(0xd8b45c); bx(13, .1, 12, M.floor, 0, .06, -1.2, sh); bx(13, 5.8, .2, wall, 0, 2.9, 4.8, sh); for (const s of [-1, 1]) bx(.2, 5.8, 9.6, wall, s * 6.5, 2.9, 0, sh); for (const s of [-1, 1]) bx(2.2, 4.4, .24, wo, s * 5.5, 2.2, -4.8, sh); bx(13.4, 1.7, .3, wo, 0, 4.95, -4.8, sh); bx(13.6, .2, 10, M.roof, 0, 5.9, 0, sh);
    const nm = sign('RAPLA POOD', 6.4, 1.3, '#c2352b', '#fff6df', 80); nm.position.set(0, 4.95, zc - 4.97); nm.rotation.y = Math.PI; g.add(nm);
    bx(6, 1, .8, M.log, 0, .5, 0, sh); bx(6.2, .08, .95, M.bench, 0, 1.03, 0, sh); bx(.6, .3, .45, M.dark, -1.9, 1.22, 0, sh); bx(.5, .22, .05, M.green, -1.9, 1.48, .1, sh).rotation.x = .3; for (const y of [.9, 1.7, 2.5, 3.3]) bx(9.6, .08, .5, M.wood, 0, y, 4.4, sh); for (const x of [-4.8, 4.8]) bx(.1, 3.6, .5, M.wood, x, 1.8, 4.4, sh);
    const col = [M.red, M.yellow, M.blue, M.green, M.white, mat(0xe08a3c)]; for (const y of [.94, 1.74, 3.34]) for (let i = 0; i < 26; i++) if (rnd() > .25) { const h = .2 + rnd() * .3, x = -4.5 + i * .36; i % 3 ? bx(.24, h, .22, col[rnd() * 6 | 0], x, y + h / 2, 4.35, sh) : mesh(cyl(.1, .1, h, 7), col[rnd() * 6 | 0], x, y + h / 2, 4.35, sh); }
    const gone = sign('PITSID', 1.7, .4, '#fff6df', '#33261b', 78); gone.position.set(0, 2.62, zc + 4.1); gone.rotation.y = Math.PI; g.add(gone); // the empty shelf
    const lone = new T.Group(); lone.position.set(1.15, 1.07, zc - .1); for (let i = 0; i < 6; i++) { const k = cup(); k.scale.setScalar(1.9); k.position.x = i * .24; lone.add(k); } g.add(lone);
    W.bake(sh); W.bake(st, false);
    // people. p is where they are in the world, for the speech bubbles
    const lady = (o, c) => { const m = Models.man({ woman: true, ...o }); mesh(cyl(.235, .33, .82, 10), mat(c), 0, .2, 0, m.torso).scale.z = .86; m.blur.visible = false; g.add(m.g); return m; };
    const s1 = lady({ hair: 0xc9b8d8, hairStyle: 'bun', suit: 0x3b62a8 }, 0x3b62a8), seller = { m: s1, p: new T.Vector3(X, Y, zc + 1.2) }; s1.g.position.set(0, 0, zc + 1.2); s1.g.rotation.y = Math.PI; W.bake(s1.g);
    const s2 = lady({ hair: 0xe6e6e6, hairStyle: 'bun', suit: 0x7d3b6b }, 0x7d3b6b), bike = new T.Group(); g.add(bike); s2.g.removeFromParent(); bike.add(s2.g); s2.g.position.set(0, .22, -.1); const wh = [-.62, .62].map(z => { const w = new T.Group(); w.position.set(0, .36, z); mesh(new T.TorusGeometry(.34, .03, 5, 16).rotateY(Math.PI / 2), M.black, 0, 0, 0, w); for (let i = 0; i < 3; i++) bx(.015, .66, .02, M.grey, 0, 0, 0, w).rotation.x = i * 1.05; bike.add(W.bake(w)); return w; });
    { const f = (y, z, l, r) => { const k = mesh(cyl(.025, .025, l, 6), M.blue, 0, y, z, bike); k.rotation.x = r; }; f(.55, .1, 1.05, 1.35); f(.72, -.3, .75, -.35); f(.68, .52, .75, -.3); bx(.5, .03, .03, M.grey, 0, 1.06, .42, bike); bx(.34, .24, .28, M.wood, 0, .95, .72, bike); bx(.2, .06, .26, M.dark, 0, .95, -.12, bike); }
    const legs = [s2.legL, s2.legR]; s2.armL.rotation.x = s2.armR.rotation.x = -1; W.bake(s2.g); W.bake(bike, false);
    const trac = new T.Group(); g.add(trac); { const c = mat(0x2f7fc4), q = trac; bx(1, .8, 1.7, c, 0, 1.25, .9, q); bx(1.5, .3, 1.5, c, 0, .95, -.6, q); for (const x of [-.65, .65]) for (const z of [-1.2, .1]) bx(.08, 1.3, .08, M.dark, x, 1.75, z, q); bx(1.6, .1, 1.7, M.white, 0, 2.42, -.55, q); mesh(cyl(.06, .06, .9), M.dark, .3, 2, 1.2, q); bx(2, .1, 2.8, M.wood, 0, .8, -3.2, q); for (const x of [-.95, .95]) bx(.08, .6, 2.8, M.wood, x, 1.1, -3.2, q); for (let i = 0; i < 4; i++) { const k = mesh(cyl(.5, .5, .9, 9), mat(0xe2c56a), i % 2 ? .45 : -.45, 1.3, -2.4 - (i >> 1) * 1.3, q); k.rotation.z = Math.PI / 2; } mesh(new T.SphereGeometry(.16, 8, 6), mat(0xe8b48e), 0, 1.95, -.7, q); bx(.5, .5, .3, M.green, 0, 1.55, -.7, q); mesh(cyl(.19, .19, .1), M.dark, 0, 2.1, -.7, q); }
    const tw = [[-.75, -.6, .72], [.75, -.6, .72], [-.6, 1.4, .42], [.6, 1.4, .42], [-1, -3.2, .4], [1, -3.2, .4]].map(([x, z, r]) => { const w = new T.Group(); w.position.set(x, r, z); mesh(cyl(r, r, .3, 11).rotateZ(Math.PI / 2), M.black, 0, 0, 0, w); mesh(cyl(r * .5, r * .5, .34, 7).rotateZ(Math.PI / 2), M.yellow, 0, 0, 0, w); trac.add(w); w.r = r; return w; }); W.bake(trac, false);
    const lamb = Models.sheep(); g.add(lamb.g); bike.visible = trac.visible = lamb.g.visible = g.visible = false;
    return b = { g, holes, lone, seller, bike, wh, legs, trac, tw, lamb, zc };
  }
  // the sign in the yard where the road to Rapla begins
  function yard(x, z) { const o = new T.Group(), y = W.ground(x, z), s = sign('RAPLA', 2.4, .9, '#1d4fa3', '#ffffff', 96); s.position.set(0, 2.2, 0); o.add(s); bx(2.5, 1, .05, M.grey, 0, 2.2, -.04, o); for (const q of [-.8, .8]) mesh(cyl(.05, .05, 2.4, 6), M.grey, q, 1.2, -.1, o); o.position.set(x, y, z); o.rotation.y = -Math.PI / 2; W.scene.add(o); return o; }
  return { X, Y, Z0, Z1, build, cup, yard };
})();
