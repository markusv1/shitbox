// The rifle "Vibu" (R-20) with its red dot sight and a magazine "Nooled", drawn after pictures, for l4/osad/vibu.js.
// globalThis.Vibu = { vibu() -> group: .tapp the red dot, .suu the muzzle; nool() -> geometry; sulata, me, cyl, box, sph: the drawing tools, l5/asjad/narva.js uses them too }
{
  const T = THREE, PI = Math.PI, W = World, mat = (c, o) => W.mat(c, o), V = (x, y, z) => new T.Vector3(x, y, z);
  const me = (g, m, x = 0, y = 0, z = 0, p = null, s = null, r = null) => { const q = new T.Mesh(g, typeof m == 'number' ? mat(m) : m); q.position.set(x, y, z); if (s) q.scale.set(...s); if (r) q.rotation.set(...r); p?.add(q); return q; }, cyl = (a, b, h, n = 10, o = false) => new T.CylinderGeometry(a, b, h, n, 1, o), sph = (r, a = 12, b = 9) => new T.SphereGeometry(r, a, b), box = (a, b, c) => new T.BoxGeometry(a, b, c);
  // all still meshes of a group in one geometry, the colours in the corners
  const sulata = g => { g.updateMatrixWorld(true); const inv = new T.Matrix4().copy(g.matrixWorld).invert(), l = []; g.traverse(q => { if (q.isMesh) l.push([q, new T.Matrix4().multiplyMatrices(inv, q.matrixWorld)]); }); const k = W.liida(l, true); k.userData.yhine = 1; return k; };

  // R-20 after the pictures: 89 cm, muzzle to +z, the middle of the red dot sight at 0,0,0
  function vibu() {
    const g = new T.Group(), o = new T.Group(), Bk = 0x1b1c1e, Tu = 0x2a2c2f, Ha = 0x55595e; const y0 = -.075;
    me(box(.034, .05, .2), Bk, 0, y0, .02, o); me(box(.03, .045, .17), Tu, 0, y0 - .042, .005, o); /* receivers */ me(box(.04, .046, .235), Bk, 0, y0 + .002, .235, o); for (let i = 0; i < 5; i++) for (const s of [-1, 1]) for (const y of [-.013, .017]) me(box(.003, .007, .026), 0x050505, s * .0205, y0 + y, .145 + i * .042, o); for (const s of [-1, 1]) me(box(.006, .017, .15), Tu, s * .021, y0 + .002, .24, o);
    for (let i = 0; i < 22; i++) me(box(.02, .006, .009), Tu, 0, y0 + .029, -.07 + i * .0195, o); me(box(.03, .036, .04), Bk, 0, y0 + .002, .37, o); me(cyl(.009, .009, .1, 9).rotateX(PI / 2), Ha, 0, y0 + .002, .43, o); me(cyl(.014, .012, .075, 9).rotateX(PI / 2), Bk, 0, y0 + .002, .5, o); for (let i = 0; i < 4; i++) me(box(.03, .004, .007), 0x090909, 0, y0 + .002, .512 + i * .006, o);
    const s = new T.Group(); s.position.set(0, y0 - .06, .055); s.rotation.x = -.13; o.add(s); me(box(.024, .085, .062), Bk, 0, -.035, 0, s); me(box(.0255, .085, .064), Tu, 0, -.112, -.004, s, null, [-.09, 0, 0]); me(box(.029, .014, .07), Bk, 0, -.155, -.009, s, null, [-.1, 0, 0]); for (const y of [-.045, -.082, -.118]) me(box(.028, .022, .04), 0x121314, 0, y, -.001, s);
    me(box(.026, .1, .042), Bk, 0, y0 - .108, -.075, o, null, [.33, 0, 0]); me(new T.TorusGeometry(.022, .003, 5, 12, PI), Tu, 0, y0 - .062, -.022, o, null, [PI, PI / 2, 0]); me(box(.004, .02, .005), Ha, 0, y0 - .073, -.024, o); me(box(.037, .008, .02), 0x8a2020, 0, y0 - .034, -.052, o);
    me(cyl(.015, .015, .16, 10).rotateX(PI / 2), Ha, 0, y0 - .003, -.15, o); me(box(.034, .05, .14), Bk, 0, y0 - .006, -.235, o); me(box(.032, .075, .034), Bk, 0, y0 - .055, -.288, o, null, [-.12, 0, 0]); me(box(.028, .018, .1), Tu, 0, y0 - .052, -.232, o, null, [.35, 0, 0]);
    for (const [z, h] of [[.335, .018], [-.055, .016]]) { me(box(.018, h, .034), Tu, 0, y0 + .04, z, o); me(cyl(.007, .007, .026, 8).rotateZ(PI / 2), Ha, 0, y0 + .046, z - .012, o); }
    me(box(.022, .024, .05), Tu, 0, -.032, .0, o); me(cyl(.022, .022, .062, 26, true).rotateX(PI / 2), new T.MeshLambertMaterial({ color: 0x3a3d40, side: T.DoubleSide }), 0, 0, 0, o); me(new T.TorusGeometry(.022, .0032, 6, 28), Bk, 0, 0, .031, o); me(new T.TorusGeometry(.022, .0032, 6, 20), Bk, 0, 0, -.031, o); me(cyl(.008, .008, .012, 8), Bk, 0, .027, .004, o); me(cyl(.007, .007, .012, 8).rotateZ(PI / 2), Bk, -.028, 0, .004, o);
    const k = new T.Mesh(sulata(o), new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide, emissive: 0x08090a })); k.frustumCulled = false; g.add(k);
    const t = new T.Mesh(new T.CircleGeometry(.0011, 12), new T.MeshBasicMaterial({ color: 0xff2418, side: T.DoubleSide, fog: false, toneMapped: false })), h = new T.Mesh(new T.CircleGeometry(.0024, 14), new T.MeshBasicMaterial({ color: 0xff3a20, transparent: true, opacity: .22, side: T.DoubleSide, depthWrite: false, fog: false, blending: T.AdditiveBlending })), kl = new T.Mesh(new T.CircleGeometry(.021, 20), new T.MeshBasicMaterial({ color: 0x8a5a80, transparent: true, opacity: .1, side: T.DoubleSide, depthWrite: false, fog: false })); t.position.z = .012; h.position.z = .0115; kl.position.z = .02; kl.renderOrder = 8; h.renderOrder = 9; t.renderOrder = 10; g.add(kl, h, t); g.tapp = [t, h]; g.suu = V(0, y0, .56); return g;
  }
  function nool() { const o = new T.Group(); me(box(.026, .1, .064), 0x1b1c1e, 0, .05, 0, o); me(box(.027, .09, .064), 0x26282b, 0, .135, .008, o, null, [.1, 0, 0]); me(box(.012, .012, .05), 0xc9963c, 0, .185, .012, o); return sulata(o); }
  globalThis.Vibu = { vibu, nool, sulata, me, cyl, box, sph };
}
Asi({});
