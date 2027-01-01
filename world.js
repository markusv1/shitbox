// The place: ground, lake, sauna house, forest. Everything solid is an axis-aligned box in `boxes`.
const World = (() => {
  const T = THREE, scene = new T.Scene(), boxes = [], circles = [], surfaces = [];
  const cache = {}, mat = (c, o = {}) => { const col = new T.Color(c), k = col.getHexString() + JSON.stringify(o); return cache[k] ??= new T.MeshLambertMaterial({ color: col, flatShading: true, ...o }); };
  // glue all plain meshes that sit directly in a group and share a material into one mesh (far fewer draw calls)
  const skip = new Set(), keep = o => (skip.add(o), o);
  function bake(g, deep = true) {
    if (deep) [...g.children].forEach(c => !c.isMesh && !c.isSprite && bake(c)); const sets = new Map();
    for (const c of g.children) if (c.isMesh && !c.isInstancedMesh && !c.children.length && !skip.has(c) && !Array.isArray(c.material) && !c.renderOrder && c.visible) { const k = c.material.uuid + c.castShadow; sets.has(k) ? sets.get(k).push(c) : sets.set(k, [c]); }
    for (const l of sets.values()) { if (l.length < 2) continue; const P = [], N = [], U = []; for (const c of l) { c.updateMatrix(); const q = (c.geometry.index ? c.geometry.toNonIndexed() : c.geometry.clone()).applyMatrix4(c.matrix), n = q.attributes.position.count; if (!q.attributes.normal) q.computeVertexNormals(); for (const v of q.attributes.position.array) P.push(v); for (const v of q.attributes.normal.array) N.push(v); if (q.attributes.uv) for (const v of q.attributes.uv.array) U.push(v); else for (let i = 0; i < n * 2; i++) U.push(0); g.remove(c); }
      const q = new T.BufferGeometry(); q.setAttribute('position', new T.Float32BufferAttribute(P, 3)); q.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); q.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); q.tykid = l.flatMap(c => (c.geometry.tykid || [[c.geometry]]).map(([g, x]) => [g, x ? c.matrix.clone().multiply(x) : c.matrix.clone()])); /* the pieces it was glued from, for ilus/asjad.js */ const m = new T.Mesh(q, l[0].material); m.castShadow = l[0].castShadow; m.receiveShadow = l.some(c => c.receiveShadow); g.add(m); }
    return g;
  }
  const LAKE = { x: 20, z: 0, rx: 12.5, rz: 16, y: -.25 };
  let seed = 11; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const smooth = (a, b, v) => { v = Math.min(1, Math.max(0, (v - a) / (b - a))); return v * v * (3 - 2 * v); };

  // ---- ground: a 2 m grid, sampled exactly as it is drawn
  const N = 130, HALF = 130, H = new Float32Array((N + 1) * (N + 1));
  const inField = (x, z) => x < -18 && x > -62 && z > 6 && z < 52;
  const lakeD = (x, z) => 1 - ((x - LAKE.x) / LAKE.rx) ** 2 - ((z - LAKE.z) / LAKE.rz) ** 2;
  for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) {
    const x = i * 2 - HALF, z = j * 2 - HALF, d = lakeD(x, z), r = Math.hypot(x, z);
    H[j * (N + 1) + i] = d > 0 ? -3.4 * smooth(0, .55, d) - .1 : smooth(38, 95, r) * (3 + 2.6 * Math.sin(x * .07) * Math.cos(z * .06)) + smooth(95, 128, r) * 7;
  }
  function ground(x, z) {
    const u = Math.min(N - .001, Math.max(0, (x + HALF) / 2)), w = Math.min(N - .001, Math.max(0, (z + HALF) / 2)), i = u | 0, j = w | 0, fx = u - i, fz = w - j, k = j * (N + 1) + i;
    const a = H[k], d = H[k + 1], b = H[k + N + 1], c = H[k + N + 2];
    return fx + fz <= 1 ? a + (d - a) * fx + (b - a) * fz : c + (b - c) * (1 - fx) + (d - c) * (1 - fz);
  }
  {
    let g = new T.PlaneGeometry(HALF * 2, HALF * 2, N, N); g.rotateX(-Math.PI / 2); const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, H[i]);
    g = g.toNonIndexed(); const q = g.attributes.position, col = new Float32Array(q.count * 3), c = new T.Color();
    for (let i = 0; i < q.count; i += 3) {
      const x = (q.getX(i) + q.getX(i + 1) + q.getX(i + 2)) / 3, z = (q.getZ(i) + q.getZ(i + 1) + q.getZ(i + 2)) / 3, y = (q.getY(i) + q.getY(i + 1) + q.getY(i + 2)) / 3, r = Math.hypot(x, z);
      if (y < -.12) c.set(y < -.9 ? 0x5b6a4c : 0xcdb98a); else if (inField(x, z)) c.set(0xbfa552); else if (z > 24 && z < 29 || Math.abs(x + 10) < 1.8 && z > 9 && z < 25) c.set(0xb39468); else c.set(r > 48 ? 0x5b8238 : 0x68983c);
      c.offsetHSL(0, 0, (rnd() - .5) * .035); for (let k = 0; k < 3; k++) c.toArray(col, (i + k) * 3);
    }
    g.setAttribute('color', new T.BufferAttribute(col, 3)); g.computeVertexNormals();
    const m = new T.Mesh(g, new T.MeshLambertMaterial({ vertexColors: true, flatShading: true })); m.receiveShadow = true; m.userData.maa = 1; scene.add(m);
  }
  const water = new T.Mesh(new T.PlaneGeometry(27, 34, 18, 22).rotateX(-Math.PI / 2), new T.MeshStandardMaterial({ color: 0x2f7fa8, transparent: true, opacity: .82, roughness: .15, metalness: .3, flatShading: true }));
  water.position.set(LAKE.x, LAKE.y, LAKE.z); scene.add(water);

  // ---- textures
  function plankTex(base, dark, n, vertical) {
    const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); g.fillStyle = base; g.fillRect(0, 0, 128, 128); const s = 128 / n;
    for (let i = 0; i < n; i++) { g.fillStyle = `rgba(${i % 2 ? '255,235,200' : '40,15,0'},${.05 + rnd() * .1})`; g.fillRect(0, i * s, 128, s); g.fillStyle = dark; g.fillRect(0, i * s, 128, 2.5); g.fillStyle = 'rgba(255,255,255,.13)'; g.fillRect(0, i * s + 3, 128, 3); for (let k = 0; k < 3; k++) { g.fillStyle = 'rgba(40,15,0,.14)'; g.fillRect(rnd() * 100, i * s + 5 + rnd() * (s - 8), 20 + rnd() * 40, 1.5); } }
    const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.colorSpace = T.SRGBColorSpace; if (vertical) { t.center.set(.5, .5); t.rotation = Math.PI / 2; } return t;
  }
  const M = {
    log: new T.MeshLambertMaterial({ map: plankTex('#85522c', '#3f2210', 4) }), inner: new T.MeshLambertMaterial({ map: plankTex('#e2b273', '#a87235', 6) }),
    floor: new T.MeshLambertMaterial({ map: plankTex('#b98049', '#7a4b22', 6) }), deck: new T.MeshLambertMaterial({ map: plankTex('#9a7c5b', '#5a432b', 6) }), bench: new T.MeshLambertMaterial({ map: plankTex('#f0d09a', '#b98b4d', 5) }),
    roof: new T.MeshLambertMaterial({ map: plankTex('#625d70', '#34303f', 4) }), white: mat(0xf3f1ea), dark: mat(0x2b2a2e), grey: mat(0x8a8d90), red: mat(0xd6342c), blue: mat(0x1f6fc4), yellow: mat(0xf3c22b), green: mat(0x3f8f45), wood: mat(0x8a5a2f), black: mat(0x151517)
  };
  // box from min corner to max corner, with planks in world scale
  function box(x0, y0, z0, x1, y1, z1, m, solid = true, parent = scene) {
    const g = new T.BoxGeometry(x1 - x0, y1 - y0, z1 - z0);
    if (m && m.map) { const u = g.attributes.uv, n = g.attributes.normal, p = g.attributes.position; for (let i = 0; i < u.count; i++) { const X = p.getX(i) + (x0 + x1) / 2, Y = p.getY(i) + (y0 + y1) / 2, Z = p.getZ(i) + (z0 + z1) / 2; Math.abs(n.getY(i)) > .5 ? u.setXY(i, X, Z) : u.setXY(i, Math.abs(n.getX(i)) > .5 ? Z : X, Y); } }
    if (m) { const k = new T.Mesh(g, m); k.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); k.castShadow = k.receiveShadow = true; parent.add(k); if (solid) boxes.push({ x0, y0, z0, x1, y1, z1, mesh: k }); return k; }
    boxes.push({ x0, y0, z0, x1, y1, z1 });
  }
  const mesh = (g, m, x = 0, y = 0, z = 0, parent = scene) => { const k = new T.Mesh(g, m); k.position.set(x, y, z); k.castShadow = true; parent.add(k); return k; };
  const cyl = (r0, r1, h, n = 8) => new T.CylinderGeometry(r0, r1, h, n);
  const L = M.log;

  // ---- sauna house: x -6..6, z -4.5..4.5
  box(-6, -.4, -4.5, 6, .2, 4.5, M.floor);
  box(-6.1, .2, -4.6, 6.1, 6.05, -4.4, L); box(-6.1, .2, -4.4, -5.9, 6.05, 4.6, L);                       // back, west
  box(-5.9, .2, 4.4, -1.8, 6.05, 4.6, L); box(-.2, .2, 4.4, 6.1, 6.05, 4.6, L); box(-1.8, 2.5, 4.4, -.2, 6.05, 4.6, L); // front + door
  box(5.9, .2, -4.4, 6.1, 3.2, 4.4, L); box(5.9, 3.2, -4.4, 6.1, 6.05, -.75, L); box(5.9, 3.2, .75, 6.1, 6.05, 4.4, L); box(5.9, 5.4, -.75, 6.1, 6.05, .75, L); // lake side + balcony door
  box(-5.9, 3, -3.2, 5.9, 3.2, 4.4, M.floor); box(-1, 3, -4.4, 5.9, 3.2, -3.2, M.floor); box(-5.9, 3, -4.4, -4.3, 3.2, -3.2, M.floor); // upper floor with stair hole
  box(-5.9, 5.9, -4.4, 5.9, 6.05, 4.4, M.inner);
  for (let i = 0; i < 12; i++) box(-4.6 + i * .3, i < 2 ? .2 : .2 + (i - 1) * .25, -4.4, -4.3 + i * .3, .2 + (i + 1) * .25, -3.25, M.wood);
  box(-4, 4.05, -3.22, -1, 4.15, -3.14, M.wood); box(-4, 3.2, -3.22, -1, 4.05, -3.14, null); for (let i = 0; i < 7; i++) box(-3.95 + i * .48, 3.2, -3.21, -3.9 + i * .48, 4.05, -3.15, M.wood, false);
  // roof: ridge runs front to back, the gable looks at the yard, one eave hangs over the lake side
  const RY = 9.7, SL = .6, roofY = (x, z) => RY - Math.abs(x) * SL;
  surfaces.push({ x0: -6.7, x1: 6.7, z0: -5.2, z1: 5.3, y: roofY, roof: true });
  for (const s of [-1, 1]) { const len = Math.hypot(6.7, 6.7 * SL), g = new T.BoxGeometry(len, .14, 10.5), u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * 3, u.getY(i) * 9); const k = mesh(g, M.roof, s * 3.35, RY - 3.35 * SL - .08, .05); k.rotation.z = -s * Math.atan(SL); k.receiveShadow = true; }
  mesh(new T.BoxGeometry(.34, .14, 10.6), M.dark, 0, RY - .03, .05);
  for (const s of [-1, 1]) { const sh = new T.Shape(); sh.moveTo(-6.1, 0); sh.lineTo(6.1, 0); sh.lineTo(0, 3.6); const g = new T.ShapeGeometry(sh), m = M.log.clone(); m.side = T.DoubleSide; mesh(g, m, 0, 6, s * 4.55); box(-4.4, 6.05, s * 4.5 - .1, 4.4, 6.9, s * 4.5 + .1, null); box(-2.2, 6.9, s * 4.5 - .1, 2.2, 8.3, s * 4.5 + .1, null); }
  for (const s of [-1, 1]) { const k = mesh(new T.BoxGeometry(Math.hypot(6.7, 6.7 * SL), .26, .08), M.wood, s * 3.35, RY - 3.35 * SL - .2, 5.28); k.rotation.z = -s * Math.atan(SL); }
  box(2.7, 6.1, -1.3, 3.3, 9.9, -.7, mat(0x9c4a35)); box(2.6, 9.9, -1.4, 3.4, 10.05, -.6, M.dark);
  // windows
  const winM = new T.MeshBasicMaterial({ color: 0xffd98a });
  function win(x, y, z, ax, w = 1.1, h = 1) { const o = new T.Group(); mesh(new T.BoxGeometry(w + .2, h + .2, .26), M.wood, 0, 0, 0, o); mesh(new T.BoxGeometry(w, h, .28), winM, 0, 0, 0, o); mesh(new T.BoxGeometry(.06, h, .3), M.white, 0, 0, 0, o); mesh(new T.BoxGeometry(w, .06, .3), M.white, 0, 0, 0, o); o.position.set(x, y, z); if (ax) o.rotation.y = Math.PI / 2; scene.add(o); }
  win(-4, 1.7, 4.5); win(2, 1.7, 4.5); win(4.4, 1.7, 4.5); win(-4, 4.75, 4.5); win(-1, 4.75, 4.5); win(2, 4.75, 4.5); win(4.4, 4.75, 4.5); win(6, 1.7, 2.2, 1); win(6, 4.6, 2.6, 1); win(6, 4.6, -2.6, 1); win(0, 4.6, -4.5); win(3, 4.6, -4.5); win(-6, 4.6, 2.5, 1); win(6, 1.9, -2.6, 1, .7, .5); win(-1.3, 7, 4.52, 0, .9, .8); win(1.3, 7, 4.52, 0, .9, .8);
  for (const x of [-1.9, -.1]) box(x - .07, .2, 4.36, x + .07, 2.6, 4.66, M.white, false); box(-1.97, 2.5, 4.36, -.03, 2.64, 4.66, M.white, false);
  box(-2.2, -.3, 4.6, .2, .1, 5.8, M.deck);
  // sign
  { const c = document.createElement('canvas'); c.width = 512; c.height = 128; const g = c.getContext('2d'), t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; const d = () => { g.fillStyle = '#f0d09a'; g.fillRect(0, 0, 512, 128); g.strokeStyle = '#5c3110'; g.lineWidth = 10; g.strokeRect(5, 5, 502, 118); g.fillStyle = '#5c3110'; g.font = '92px "Lilita One",sans-serif'; g.textAlign = 'center'; g.fillText('SHITBOX', 256, 97, 470); t.needsUpdate = true; }; d(); document.fonts.load('92px "Lilita One"').then(d, () => {}); mesh(new T.BoxGeometry(3, .75, .1), [M.wood, M.wood, M.wood, M.wood, new T.MeshLambertMaterial({ map: t }), M.wood], -1, 2.95, 8.5); }
  // porch: lean-to metal roof on braced posts, long table, armchair
  { const y0 = 3.55, y1 = 2.55, z0 = 4.6, z1 = 8.6, k = (y0 - y1) / (z1 - z0), len = Math.hypot(z1 - z0, y0 - y1), g = new T.BoxGeometry(16.8, .1, len), u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getY(i) * 3, u.getX(i) * 14);
    const m = mesh(g, M.roof, 2, (y0 + y1) / 2 - .06, (z0 + z1) / 2); m.rotation.x = Math.atan(k); m.receiveShadow = true; surfaces.push({ x0: -6.4, x1: 10.4, z0, z1, roof: true, y: (x, z) => y0 - (z - z0) * k });
    box(-6.2, 2.3, 8.2, 10.2, 2.5, 8.36, M.wood); for (const x of [-6, -2.6, .4, 3.2, 6, 10]) { box(x - .09, 0, 8.19, x + .09, 2.3, 8.37, M.wood); for (const s of [-1, 1]) { const b = mesh(new T.BoxGeometry(.08, .8, .08), M.wood, x + s * .28, 2.04, 8.28); b.rotation.z = -s * .8; } } for (let x = -6; x <= 10; x += 1.6) { const b = mesh(new T.BoxGeometry(.08, .14, len), M.wood, x, (y0 + y1) / 2 - .19, (z0 + z1) / 2); b.rotation.x = Math.atan(k); }
    const gv = mesh(new T.PlaneGeometry(12.6, 4.4).rotateX(-Math.PI / 2), mat(0x9a958c), 0, .015, 6.8); gv.receiveShadow = true; gv.castShadow = false;
    box(6.6, -.1, 4.7, 10.1, .1, 8.5, M.deck); for (const z of [4.9, 6.6]) box(9.92, -2.5, z - .08, 10.08, 2.9, z + .08, M.wood); box(6.6, .1, 4.66, 10, .95, 4.72, null); for (let i = 0; i < 4; i++) box(6.6, .15 + i * .22, 4.66, 10, .32 + i * .22, 4.72, M.log, false);
    box(1, .74, 6.2, 5.6, .84, 7.1, M.log); for (const x of [1.4, 5.1]) box(x - .1, 0, 6.35, x + .1, .74, 6.95, M.wood); for (const z of [5.5, 7.5]) box(1, .36, z, 5.6, .46, z + .35, M.log);
    const gr = mat(0x4b5a2e); box(-5.7, .1, 5, -4.7, .5, 6, gr); box(-5.75, .5, 4.75, -4.65, 1.2, 5.05, gr); for (const x of [-5.85, -4.7]) box(x, 0, 4.9, x + .15, .75, 6, M.wood);
  }
  // sheep hut: small red-brown hexagonal shed with white tubes
  { const o = new T.Group(); mesh(cyl(1.1, 1.1, 1.7, 6).rotateZ(Math.PI / 2), M.log, 0, .85, 0, o); mesh(new T.BoxGeometry(1.8, .06, 1.2), mat(0x9a3f33), 0, 1.72, .35, o).rotation.x = .55; for (const x of [-.5, .5]) for (const s of [-1, 1]) { const t = mesh(cyl(.035, .035, 2.1, 6), M.white, x, .95, s * .75 + .3, o); t.rotation.x = s * -.35; } o.position.set(-27, 0, -7.5); o.rotation.y = .5; scene.add(o); circles.push({ x: -27, z: -7.5, r: 1.3 }); }
  // balcony over the shore
  box(6.1, 3, -2.2, 8, 3.2, 2.2, M.deck); for (const z of [-2.1, 2.1]) box(7.8, -2, z - .08, 7.96, 3, z + .08, M.wood);
  const rail = (x0, z0, x1, z1) => { box(x0, 4.05, z0, x1, 4.15, z1, M.wood); box(x0, 3.2, z0, x1, 4.05, z1, null); const n = Math.round(Math.max(x1 - x0, z1 - z0) / .4); for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0 - .06) * i / n, z = z0 + (z1 - z0 - .06) * i / n; box(x, 3.2, z, x + .06, 4.05, z + .06, M.wood, false); } };
  rail(6.1, -2.2, 8, -2.12); rail(6.1, 2.12, 8, 2.2); rail(7.92, -2.12, 8, 2.12);
  // ladder on the west wall
  for (const z of [-.35, .35]) box(-6.34, 0, z - .04, -6.26, 6.5, z + .04, M.yellow, false); for (let y = .35; y < 6.4; y += .4) box(-6.33, y, -.35, -6.27, y + .06, .35, M.yellow, false);
  const LADDER = { x0: -7.1, x1: -6.05, z0: -.6, z1: .6, top: 6.15 };

  // sauna room x 2..6, z -4.4..0
  box(1.9, .2, -4.4, 2.05, 3, -1.7, M.inner); box(1.9, .2, -.5, 2.05, 3, .1, M.inner); box(1.9, 2.3, -1.7, 2.05, 3, -.5, M.inner); box(2.05, .2, -.05, 5.9, 3, .1, M.inner);
  box(2.05, .2, -4.4, 5.9, 1.15, -3.6, M.bench); box(2.05, .2, -3.6, 5.9, .65, -2.85, M.bench);
  box(5.05, .2, -1.15, 5.8, 1.05, -.4, M.dark); for (let i = 0; i < 16; i++) mesh(new T.IcosahedronGeometry(.1 + rnd() * .06, 0), M.grey, 5.15 + rnd() * .55, 1.1 + rnd() * .12, -1.05 + rnd() * .55); mesh(cyl(.09, .09, 2), M.dark, 5.6, 2, -.6);
  const fire = mesh(new T.BoxGeometry(.02, .28, .4), new T.MeshBasicMaterial({ color: 0xff7a1a }), 5.04, .55, -.78);
  const bucket = mesh(cyl(.19, .15, .32), M.wood, 1.6, .36, -2.15); mesh(cyl(.17, .17, .02, 10), mat(0x4f7f95), 1.6, .5, -2.15);
  // eesruum: anteroom with a bench, hooks, a shower and a tiled partition that Poinss can fall through
  const tile = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); g.fillStyle = '#7d8d92'; g.fillRect(0, 0, 128, 128); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.fillStyle = (i + j) % 5 == 0 ? '#8fc3cf' : '#eef4f3'; g.fillRect(i * 32 + 1.5, j * 32 + 1.5, 29, 29); } const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.colorSpace = T.SRGBColorSpace; return new T.MeshLambertMaterial({ map: t }); })();
  box(-.98, .2, -4.4, -.86, 3, .1, M.inner); box(-.86, .2, -.02, -.7, 3, .1, M.inner); box(.42, .2, -.02, 1.9, 3, .1, M.inner); box(-.7, 2.35, -.02, .42, 3, .1, M.inner);
  box(-.86, .2, -4.4, -.82, 2.5, -2.9, tile, false); box(-.82, .2, -4.4, .75, 2.5, -4.36, tile, false); box(-.86, .2, -4.4, .75, .23, -2.9, tile, false);
  mesh(cyl(.02, .02, 2, 6), M.grey, -.7, 1.4, -4.25); mesh(cyl(.13, .09, .05, 10), M.grey, -.55, 2.38, -4.1); mesh(new T.BoxGeometry(.3, .03, .03), M.grey, -.6, 2.4, -4.2);
  box(.95, .2, -4.35, 1.85, .62, -3.9, M.bench); for (let i = 0; i < 3; i++) mesh(new T.BoxGeometry(.05, .05, .1), M.dark, 1.05 + i * .32, 1.75, -4.34); mesh(new T.BoxGeometry(.24, .62, .05), mat(0x9fc0c9), 1.05, 1.42, -4.29);
  const tiles = { g: new T.Group(), b: null, broken: false }; scene.add(tiles.g); box(-.84, .2, -2.96, .58, 2.25, -2.84, tile, false, tiles.g); boxes.push(tiles.b = { x0: -.84, y0: .2, z0: -2.96, x1: .58, y1: 2.25, z1: -2.84 }); tiles.set = br => { tiles.broken = br; tiles.g.visible = !br; const i = boxes.indexOf(tiles.b); if (br && i >= 0) boxes.splice(i, 1); if (!br && i < 0) boxes.push(tiles.b); };
  // living room
  box(-5.9, .2, 3.2, -4, 1.1, 4.4, M.white); box(-5.9, 1.1, 3.15, -3.95, 1.17, 4.4, M.wood);
  box(.2, .85, 1.4, 1.9, .95, 2.3, M.wood); for (const x of [.3, 1.8]) for (const z of [1.5, 2.2]) box(x - .04, .2, z - .04, x + .04, .85, z + .04, M.wood, false);
  mesh(new T.CircleGeometry(1.5, 14).rotateX(-Math.PI / 2), mat(0xb8323c), 3.4, .21, 2.3); mesh(new T.CircleGeometry(1.1, 14).rotateX(-Math.PI / 2), mat(0xf0e2c0), 3.4, .215, 2.3);
  const disco = mesh(new T.IcosahedronGeometry(.24, 1), new T.MeshStandardMaterial({ color: 0xffffff, metalness: .7, roughness: .2, flatShading: true }), 3.4, 2.6, 2.3);
  const speakers = [.75, 3.7].map(z => { const o = new T.Group(); mesh(new T.BoxGeometry(.6, 1.5, .7), M.black, 0, .75, 0, o); const cones = [[.45, .25], [1.05, .19]].map(([y, r]) => { const k = mesh(cyl(r, r * .6, .06, 14), M.grey, -.31, y, 0, o); k.rotation.z = Math.PI / 2; mesh(new T.SphereGeometry(r * .35, 8, 6), M.dark, -.33, y, 0, o); return k; }); o.position.set(5.5, .2, z); scene.add(o); boxes.push({ x0: 5.2, y0: .2, z0: z - .35, x1: 5.8, y1: 1.7, z1: z + .35 }); o.userData.speaker = true; return { o, cones, pos: new T.Vector3(5.2, 1, z) }; });
  // fridge: fridge below, freezer on top, facing +x
  const fridge = (() => {
    const o = new T.Group(); o.position.set(-5.55, .2, 2.5); scene.add(o); const b = (x0, y0, z0, x1, y1, z1, m) => box(x0, y0, z0, x1, y1, z1, m, false, o), w = M.white, ins = new T.MeshLambertMaterial({ color: 0xe8f3f8, emissive: 0x6b8794 });
    b(-.35, 0, -.45, -.3, 2.1, .45, ins); b(-.3, 0, -.45, .3, 2.1, -.4, w); b(-.3, 0, .4, .3, 2.1, .45, w); b(-.3, 0, -.4, .3, .08, .4, w); b(-.3, 2.04, -.4, .3, 2.1, .4, w); b(-.3, 1.36, -.4, .3, 1.42, .4, w); b(-.3, .5, -.4, .24, .52, .4, ins); b(-.3, .92, -.4, .24, .94, .4, ins);
    const door = (y0, y1) => { const d = new T.Group(); d.position.set(.3, 0, -.45); o.add(d); box(0, y0, 0, .07, y1, .9, w, false, d); box(.07, (y0 + y1) / 2 - .15, .8, .11, (y0 + y1) / 2 + .15, .84, M.grey, false, d); return d; };
    const doors = [door(.02, 1.38), door(1.41, 2.1)]; boxes.push({ x0: -5.9, y0: .2, z0: 2.05, x1: -5.25, y1: 2.3, z1: 2.95 });
    return { o, doors, pos: new T.Vector3(-5, 1.1, 2.5), open: false };
  })();
  // upstairs
  box(-.7, 3.95, .6, .9, 4.05, 1.7, M.wood); box(.02, 3.2, 1.07, .18, 3.95, 1.23, M.wood);
  box(-3.2, 3.2, 3.4, 0, 3.65, 4.3, M.blue); box(-3.2, 3.65, 4.05, 0, 4.2, 4.35, M.blue); for (const x of [-3.4, 0]) box(x, 3.2, 3.4, x + .2, 3.95, 4.35, M.blue);
  box(3.2, 3.2, -4.3, 5.2, 3.6, -2, M.wood); box(3.25, 3.6, -4.25, 5.15, 3.78, -2.05, M.white, false); box(3.25, 3.78, -3.5, 5.15, 3.84, -2.05, M.red, false);

  // ---- outside
  box(10.1, -.1, 6.6, 16, .1, 8.2, M.deck); for (const x of [12.5, 15.7]) for (const z of [6.8, 8]) box(x - .08, -3, z - .08, x + .08, .35, z + .08, M.wood, false);
  const grill = (() => {
    const o = new T.Group(); o.position.set(-3.6, 0, 10.6); scene.add(o); box(-.75, .62, -.36, .75, .68, .36, M.dark, false, o); for (const z of [-.36, .33]) box(-.75, .62, z, .75, .93, z + .03, M.dark, false, o); for (const x of [-.75, .72]) box(x, .62, -.36, x + .03, .93, .36, M.dark, false, o);
    for (const x of [-.55, .55]) for (const k of [-1, 1]) { const l = mesh(new T.BoxGeometry(.04, .85, .04), M.black, x, .33, 0, o); l.rotation.x = k * .75; }
    const coals = mesh(new T.PlaneGeometry(1.4, .62).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: 0xff5a1f }), 0, .8, 0, o); for (let i = -9; i <= 9; i++) mesh(new T.BoxGeometry(.012, .012, .68), M.grey, i * .076, .94, 0, o);
    boxes.push({ x0: -4.35, y0: 0, z0: 10.24, x1: -2.85, y1: .95, z1: 10.96 }); return { o, coals, pos: new T.Vector3(-3.6, .95, 10.6), slots: [null, null, null] };
  })();
  const bonfire = new T.Vector3(1.5, 0, 15); for (let i = 0; i < 7; i++) { const a = i * .9, k = mesh(cyl(.09, .11, 1.7, 6), M.wood, bonfire.x + Math.cos(a) * .4, .65, bonfire.z + Math.sin(a) * .4); k.rotation.set(-Math.sin(a) * .5, 0, Math.cos(a) * .5); } for (let i = 0; i < 11; i++) mesh(new T.DodecahedronGeometry(.24, 0), M.grey, bonfire.x + Math.cos(i * .57) * 1.15, .1, bonfire.z + Math.sin(i * .57) * 1.15);
  const flames = [0, 1, 2, 3].map(i => mesh(new T.ConeGeometry(.42 - i * .07, 1.5 - i * .2, 6), new T.MeshBasicMaterial({ color: [0xff6a1a, 0xffa31a, 0xffd84a, 0xff8a1a][i] }), bonfire.x + [0, .2, -.18, .05][i], .8, bonfire.z + [0, -.15, .1, .25][i])); flames.forEach(f => f.castShadow = false);
  // outhouse with the heart hole
  box(-14.8, 0, -9.8, -13.2, 2.3, -9.7, M.log); box(-14.8, 0, -9.7, -14.7, 2.3, -8.3, M.log); box(-13.3, 0, -9.7, -13.2, 2.3, -8.3, M.log); box(-14.7, 0, -9.7, -13.3, .5, -9.1, M.inner); { const k = mesh(new T.BoxGeometry(1.9, .1, 1.9), M.roof, -14, 2.42, -9); k.rotation.x = .12; const d = mesh(new T.BoxGeometry(1.3, 2.1, .06), M.inner, -12.75, 1.1, -7.9); d.rotation.y = -.9; const h = mesh(new T.BoxGeometry(.18, .18, .08), M.red, -12.75, 1.7, -7.9); h.rotation.set(0, -.9, Math.PI / 4); }
  // signs to the grove
  for (const [x, z] of [[-8.3, 8.2], [-7.6, -8.2]]) { const c = document.createElement('canvas'); c.width = 256; c.height = 128; const g = c.getContext('2d'), t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; const d = () => { g.fillStyle = '#f0d09a'; g.fillRect(0, 0, 256, 128); g.strokeStyle = '#5c3110'; g.lineWidth = 8; g.strokeRect(4, 4, 248, 120); g.fillStyle = '#5c3110'; g.font = '76px "Lilita One",sans-serif'; g.textAlign = 'center'; g.fillText('HIIS', 100, 91); g.beginPath(); g.moveTo(212, 28); g.lineTo(240, 66); g.lineTo(221, 66); g.lineTo(221, 100); g.lineTo(203, 100); g.lineTo(203, 66); g.lineTo(184, 66); g.fill(); t.needsUpdate = true; }; d(); document.fonts.load('76px "Lilita One"').then(d, () => {}); mesh(cyl(.05, .06, 1.7, 6), M.wood, x, .85, z); mesh(new T.BoxGeometry(1.15, .58, .06), M.wood, x, 1.5, z + .06); mesh(new T.PlaneGeometry(1.1, .54), new T.MeshLambertMaterial({ map: t }), x, 1.5, z + .095); circles.push({ x, z, r: .12 }); }
  // flagpole
  mesh(cyl(.05, .07, 8), M.white, 7.5, 4, 12); circles.push({ x: 7.5, z: 12, r: .15 }); const flag = new T.Group(); [0x0072ce, 0x111111, 0xffffff].forEach((c, i) => { const k = mesh(new T.BoxGeometry(1.6, .34, .03), mat(c), .8, -i * .34, 0, flag); }); flag.position.set(7.55, 7.7, 12); scene.add(flag);
  // clothesline
  for (const x of [-10, -7]) { mesh(cyl(.05, .05, 2.1, 6), M.wood, x, 1.05, -7); circles.push({ x, z: -7, r: .12 }); } mesh(new T.BoxGeometry(3, .02, .02), M.white, -8.5, 2, -7); mesh(new T.BoxGeometry(.6, .8, .03), mat(0xd9d3c2), -9.4, 1.6, -7);
  // sheep pen (gate open) and hay
  const PEN = { x0: -30, x1: -16, z0: -10, z1: 3 };
  for (let x = PEN.x0; x <= PEN.x1; x += 2) for (const z of [PEN.z0, PEN.z1]) box(x - .06, -.2, z - .06, x + .06, 1.05, z + .06, M.wood, false); for (let z = PEN.z0; z <= PEN.z1; z += 2.16) for (const x of [PEN.x0, PEN.x1]) box(x - .06, -.2, z - .06, x + .06, 1.05, z + .06, M.wood, false);
  for (const y of [.42, .85]) { for (const z of [PEN.z0, PEN.z1]) box(PEN.x0, y - .05, z - .03, PEN.x1, y + .05, z + .03, M.wood, false); box(PEN.x0 - .03, y - .05, PEN.z0, PEN.x0 + .03, y + .05, PEN.z1, M.wood, false); box(PEN.x1 - .03, y - .05, PEN.z0, PEN.x1 + .03, y + .05, -5.6, M.wood, false); box(PEN.x1 - .03, y - .05, -1.3, PEN.x1 + .03, y + .05, PEN.z1, M.wood, false); }
  for (const [a, b, c, d] of [[PEN.x0, PEN.z0, PEN.x1, PEN.z0], [PEN.x0, PEN.z1, PEN.x1, PEN.z1], [PEN.x0, PEN.z0, PEN.x0, PEN.z1], [PEN.x1, PEN.z0, PEN.x1, -5.6], [PEN.x1, -1.3, PEN.x1, PEN.z1]]) boxes.push({ x0: a - .06, y0: -1, z0: b - .06, x1: c + .06, y1: .95, z1: d + .06 });
  for (const [x, z, a] of [[-26, 14, .3], [-34, 22, 1.2], [-24, 34, 2], [-42, 16, .8], [-46, 36, 0], [-20, 9, 1.5]]) { const k = mesh(cyl(.9, .9, 1.4, 12), mat(0xe2c56a), x, ground(x, z) + .85, z); k.rotation.set(Math.PI / 2, 0, a); circles.push({ x, z, r: 1, top: ground(x, z) + 1.7 }); }

  // ---- trees, reeds, crop: instanced
  const HIIS = { x: -32, z: -50 }, trail = t => { const w = Math.sin(t * 11) * 1.5 * Math.min(1, (1 - t) * 4, t * 6); return [-6 - 24.6 * t + w * .81, -9 - 38.6 * t - w * .58]; }, trailP = Array.from({ length: 90 }, (_, i) => trail(i / 89));
  const clear = (x, z) => Math.hypot(x - HIIS.x, z - HIIS.z) < 5.6 || trailP.some(([a, b]) => Math.hypot(a - x, b - z) < .95) || lakeD(x, z) > -.5 || Math.hypot(x, z) < 17 || inField(x, z) || (z > 22 && z < 31) || (x < PEN.x1 + 2 && x > PEN.x0 - 2 && z > PEN.z0 - 2 && z < PEN.z1 + 3) || (x > -14 && x < 6 && z > 0 && z < 24);
  const spruce = [], birch = [], taim = (l, k) => (l.liik = k, l); taim(spruce, 'spruce'); taim(birch, 'birch'); let tries = 0; // liik: what grows there, for ilus/mets.js
  while (spruce.length + birch.length < 520 && tries++ < 6000) { const a = rnd() * 6.283, r = 22 + Math.pow(rnd(), .7) * 88, x = Math.cos(a) * r, z = Math.sin(a) * r; if (clear(x, z)) continue; const b = r < 45 ? rnd() < .6 : rnd() < .22, s = .8 + rnd() * .7; (b ? birch : spruce).push([x, ground(x, z) - .1, z, s, rnd() * 6]); circles.push({ x, z, r: .28 * s, tree: true }); }
  const inst = (g, m, list, dy = 0, tint = 0) => { const I = new T.InstancedMesh(g, m, list.length), o = new T.Object3D(), c = new T.Color(); list.forEach(([x, y, z, s, a], i) => { o.position.set(x, y + dy * s, z); o.rotation.y = a; o.scale.setScalar(s); o.updateMatrix(); I.setMatrixAt(i, o.matrix); if (tint) { c.setHSL(0, 0, 1 - rnd() * tint); I.setColorAt(i, c); } }); I.castShadow = true; I.frustumCulled = false; if (list.liik) I.userData.taim = [list.liik, dy]; scene.add(I); return I; };
  inst(cyl(.14, .22, 1.6, 6), M.wood, spruce, .8); inst(new T.ConeGeometry(1.7, 3, 7), mat(0x2f6b3f), spruce, 2.6, .3); inst(new T.ConeGeometry(1.3, 2.6, 7), mat(0x377a48), spruce, 4.3, .3); inst(new T.ConeGeometry(.8, 2.1, 7), mat(0x3f8850), spruce, 5.8, .3);
  { const c = document.createElement('canvas'); c.width = 32; c.height = 64; const g = c.getContext('2d'); g.fillStyle = '#f2f0e8'; g.fillRect(0, 0, 32, 64); g.fillStyle = '#2b2a28'; for (let i = 0; i < 14; i++) g.fillRect(rnd() * 28, rnd() * 62, 4 + rnd() * 8, 2); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; inst(cyl(.1, .16, 4.4, 6), new T.MeshLambertMaterial({ map: t }), birch, 2.2); }
  inst(new T.IcosahedronGeometry(1.35, 0), mat(0x86c04a), birch, 4.6, .25); inst(new T.IcosahedronGeometry(.95, 0).translate(.5, 0, .3), mat(0x97cf58), birch, 5.7, .25);
  const reeds = taim([], 'roog'), crop = taim([], 'vili'), tufts = taim([], 'muru'); for (let i = 0; i < 260; i++) { const a = rnd() * 6.283, x = LAKE.x + Math.cos(a) * LAKE.rx * (.93 + rnd() * .08), z = Math.sin(a) * LAKE.rz * (.93 + rnd() * .08); if (z > 13 && x > 16 && x < 24 || x < 12 && Math.abs(z) < 9.5) continue; reeds.push([x, ground(x, z), z, .7 + rnd() * .6, 0]); }
  for (let i = 0; i < 900; i++) { const x = -61 + rnd() * 42, z = 7 + rnd() * 44; crop.push([x, ground(x, z), z, .7 + rnd() * .5, rnd() * 6]); } for (let i = 0; i < 240; i++) { const a = rnd() * 6.28, r = 9 + rnd() * 34, x = Math.cos(a) * r, z = Math.sin(a) * r; if (lakeD(x, z) > -.1 || inField(x, z)) continue; tufts.push([x, ground(x, z), z, .6 + rnd() * .7, rnd() * 6]); }
  inst(cyl(.02, .03, 1.5, 4), M.green, reeds, .7).castShadow = false; inst(cyl(.055, .055, .28, 5), M.wood, reeds, 1.5).castShadow = false; inst(new T.ConeGeometry(.16, .8, 4), mat(0xd9bf6c), crop, .4, .25).castShadow = false; inst(new T.ConeGeometry(.12, .34, 3), mat(0x5f9e3b), tufts, .15, .3).castShadow = false;
  const flw = tufts.filter((_, i) => i % 9 == 0).map(t => [t[0] + .3, t[1], t[2], t[3], 0]); taim(flw, 'lill'); inst(new T.IcosahedronGeometry(.07, 0), mat(0xffffff), flw, .3).castShadow = false;

  // ---- hiis: a quiet spot in the wood. One old oak, a half-buried mossy cup-marked boulder, junipers, a few faded ribbons.
  { const { x, z } = HIIS, y = ground(x, z), oak = mat(0x54483a), lf = mat(0x4a6b30), l2 = mat(0x587a38), moss = mat(0x5f7a3a), rock = mat(0x84807a), jun = mat(0x3f5f45), ox = x - 2.2, oz = z - 3.4, oy = ground(ox, oz);
    mesh(cyl(.5, .85, 3.2, 8), oak, ox, oy + 1.4, oz).rotation.z = .06; for (let i = 0; i < 5; i++) { const a = i * 1.257, r = mesh(cyl(.07, .26, 1.5, 5), oak, ox + Math.cos(a) * .85, oy + .12, oz + Math.sin(a) * .85); r.rotation.set(Math.sin(a) * 1.25, 0, -Math.cos(a) * 1.25); }
    for (const [a, l, h] of [[.4, 2.4, 2.7], [2.3, 2, 3], [4.2, 2.2, 2.8]]) { const b = mesh(cyl(.1, .24, l, 6), oak, ox + Math.cos(a) * l * .42, oy + h + .35, oz + Math.sin(a) * l * .42); b.rotation.set(Math.sin(a) * 1.05, 0, -Math.cos(a) * 1.05); }
    for (let i = 0; i < 8; i++) { const a = i * 2.4, r = i ? 1.1 + (i % 3) * .5 : 0; mesh(new T.IcosahedronGeometry(1.35 - (i % 3) * .2, 0), i % 2 ? lf : l2, ox + Math.cos(a) * r, oy + 4.4 + (i % 4) * .5, oz + Math.sin(a) * r).rotation.set(i, i * 2, 0); }
    circles.push({ x: ox, z: oz, r: .8, oak: true });
    [0xb98a84, 0xd9d3c2, 0x8fa3b5, 0xc9b98a].forEach((c, i) => { const a = .4 + (i - 1.5) * .05, l = 1 + i * .32; mesh(new T.BoxGeometry(.035, .34 + i % 2 * .12, .012), mat(c), ox + Math.cos(a) * l, oy + 2.5 + l * .33, oz + Math.sin(a) * l).rotation.set(0, i, .1); });
    const st = mesh(new T.DodecahedronGeometry(1.3, 1), rock, x, y + .18, z); st.scale.set(1.25, .58, .95); st.rotation.set(.06, .7, .05); const ms = mesh(new T.DodecahedronGeometry(.8, 1), moss, x - .65, y + .42, z - .35); ms.scale.set(1.05, .55, .85); for (const [a, b] of [[.15, .1], [.45, .3], [.5, -.15], [.05, .42]]) mesh(cyl(.07, .05, .03, 8), M.dark, x + a, y + .92, z + b).castShadow = false; mesh(cyl(.035, .035, .012, 8), M.yellow, x + .3, y + .94, z + .08);
    for (const [a, b, q] of [[3.4, -1.6, 1], [-3.9, 1.2, .8], [2.6, 3.4, .6]]) mesh(new T.ConeGeometry(.45 * q, 2 * q, 6), jun, x + a, ground(x + a, z + b) + .9 * q, z + b); for (const [a, b] of [[1.9, -1.5], [-2.3, .9]]) mesh(new T.DodecahedronGeometry(.34, 0), rock, x + a, ground(x + a, z + b) + .05, z + b);
    circles.push({ x, z, r: 1.3, top: y + .9 }); HIIS.y = y - .1;
    // a worn trail, only just visible
    const P = [], n = 150; for (let i = 0; i < n; i++) { const [ax, az] = trail(i / n), [bx, bz] = trail((i + 1) / n), l = Math.hypot(bx - ax, bz - az), w = .24 + .07 * Math.sin(i * 1.7), nx = -(bz - az) / l * w, nz = (bx - ax) / l * w, q = [[ax + nx, az + nz], [bx + nx, bz + nz], [bx - nx, bz - nz], [ax - nx, az - nz]].map(([u, v]) => [u, ground(u, v) + .035, v]); P.push(...q[0], ...q[1], ...q[2], ...q[0], ...q[2], ...q[3]); }
    const tg = new T.BufferGeometry(); tg.setAttribute('position', new T.Float32BufferAttribute(P, 3)); tg.computeVertexNormals(); const tm = mesh(tg, new T.MeshLambertMaterial({ color: 0x8a7a4c, transparent: true, opacity: .42, side: T.DoubleSide, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 })); tm.castShadow = false; keep(tm); }

  // ---- sky and light
  const sky = new T.Mesh(new T.SphereGeometry(240, 20, 12), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false, uniforms: { a: { value: new T.Color() }, b: { value: new T.Color() } }, vertexShader: 'varying float h;void main(){h=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform vec3 a,b;varying float h;void main(){gl_FragColor=vec4(mix(b,a,smoothstep(-.02,.45,h)),1.);\n#include <colorspace_fragment>\n}' })); scene.add(sky);
  scene.fog = new T.Fog(0, 45, 165);
  const hemi = new T.HemisphereLight(0xffffff, 0x6f7a4a, 1.5), sun = new T.DirectionalLight(0xffffff, 2); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -22, right: 22, top: 22, bottom: -22, near: 1, far: 110 }); sun.shadow.bias = -.0012; sun.shadow.normalBias = .04; scene.add(hemi, sun, sun.target);
  const lamp = (x, y, z, c, i, d) => { const l = new T.PointLight(c, i, d, 1.6); l.position.set(x, y, z); scene.add(l); return l; };
  const lamps = { living: lamp(-1.5, 2.6, 1.5, 0xffd9a0, 9, 9), disco: lamp(3.4, 2.2, 2.3, 0xff66aa, 0, 7), sauna: lamp(4.3, 2.4, -1.6, 0xff9a4a, 7, 7), ees: lamp(.5, 2.6, -1.8, 0xfff0d8, 5, 5), up: lamp(0, 5.4, .5, 0xffd9a0, 11, 10), fire: lamp(1.5, 1.6, 15, 0xff8a3a, 22, 18) };
  [water, sky, disco, fire, ...flames].forEach(keep); speakers.forEach(s => s.cones.forEach(keep)); bake(scene);
  // time 0..1 through one midsummer night: sunset, blue white-night, sunrise
  const KEY = [[0, 0x4f8fd0, 0xffc487, 0xffc98f, 2.3, 1.5], [.3, 0x3a5fa8, 0xff9d7a, 0xffa070, 1.4, 1.3], [.5, 0x24407f, 0x8fa6d6, 0x9fb8ff, .9, 1.25], [.72, 0x35609f, 0xd9b0c0, 0xb5c4ff, 1, 1.3], [.88, 0x5fa0dd, 0xffb79a, 0xffc0a0, 1.7, 1.5], [1, 0x6db8f0, 0xffe3a8, 0xffe9bd, 2.6, 1.7]], c1 = new T.Color(), c2 = new T.Color();
  function setTime(t, focus) {
    let i = 0; while (i < KEY.length - 2 && t > KEY[i + 1][0]) i++; const A = KEY[i], B = KEY[i + 1], k = Math.min(1, (t - A[0]) / (B[0] - A[0])), mix = (n, out) => out.copy(c1.set(A[n])).lerp(c2.set(B[n]), k);
    mix(1, sky.material.uniforms.a.value); mix(2, sky.material.uniforms.b.value); scene.fog.color.copy(sky.material.uniforms.b.value); mix(3, sun.color); sun.intensity = A[4] + (B[4] - A[4]) * k; hemi.intensity = A[5] + (B[5] - A[5]) * k; hemi.color.copy(sky.material.uniforms.a.value).lerp(c1.set(0xffffff), .65);
    const a = -.6 + t * 2.6; sun.position.set(focus.x + Math.cos(a) * 34, focus.y + 26, focus.z + 24 + Math.sin(a) * 14); sun.target.position.copy(focus); sky.position.set(focus.x, 0, focus.z);
  }
  let wet = 0; function quench(k) { wet = k; }
  function tick(t, beat) {
    const p = water.geometry.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, Math.sin(t * 1.3 + p.getX(i) * .9) * .035 + Math.cos(t * 1.1 + p.getZ(i) * .7) * .035); p.needsUpdate = true;
    const q = 1 - wet * .7; flames.forEach((f, i) => { f.visible = wet < 1; f.scale.set(q, (1 + Math.sin(t * 9 + i * 2) * .18) * q, q); f.rotation.y = t * 2 + i; }); lamps.fire.intensity = wet < 1 ? (22 + Math.sin(t * 13) * 4) * q : 0; fire.material.color.setHSL(.06 + Math.sin(t * 8) * .015, 1, .55); flag.rotation.y = Math.sin(t * .8) * .25 - .4;
    lamps.disco.intensity = beat ? 16 : 0; if (beat) { lamps.disco.color.setHSL(t * .25 % 1, 1, .6); disco.rotation.y = t * 1.5; }
  }
  return { quench, bake, keep, scene, boxes, circles, surfaces, ground, lakeD, mat, M, mesh, cyl, box, LAKE, LADDER, PEN, roofY, speakers, fridge, grill, bonfire, bucket, tiles, sun, sky, HIIS, setTime, tick, rnd, water };
})();
