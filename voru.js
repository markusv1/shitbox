// Level 3: Võru saun on a winter evening. House, frozen lake, neighbour, forest. Same helpers as world.js and road.js.
const World = (() => {
  const T = THREE, scene = new T.Scene(), boxes = [], circles = [], surfaces = [];
  const cache = {}, mat = (c, o = {}) => { const col = new T.Color(c), k = col.getHexString() + JSON.stringify(o); return cache[k] ??= new T.MeshLambertMaterial({ color: col, flatShading: true, ...o }); };
  // glue all plain meshes that sit directly in a group and share a material into one mesh (far fewer draw calls)
  const skip = new Set(), keep = o => (skip.add(o), o);
  function bake(g, deep = true) {
    if (deep) [...g.children].forEach(c => !c.isMesh && !c.isSprite && bake(c)); const sets = new Map();
    for (const c of g.children) if (c.isMesh && !c.isInstancedMesh && !c.children.length && !skip.has(c) && !Array.isArray(c.material) && !c.renderOrder && c.visible) { const k = c.material.uuid + c.castShadow; sets.has(k) ? sets.get(k).push(c) : sets.set(k, [c]); }
    for (const l of sets.values()) { if (l.length < 2) continue; const P = [], N = [], U = []; for (const c of l) { c.updateMatrix(); const q = (c.geometry.index ? c.geometry.toNonIndexed() : c.geometry.clone()).applyMatrix4(c.matrix), n = q.attributes.position.count; if (!q.attributes.normal) q.computeVertexNormals(); for (const v of q.attributes.position.array) P.push(v); for (const v of q.attributes.normal.array) N.push(v); if (q.attributes.uv) for (const v of q.attributes.uv.array) U.push(v); else for (let i = 0; i < n * 2; i++) U.push(0); g.remove(c); }
      const q = new T.BufferGeometry(); q.setAttribute('position', new T.Float32BufferAttribute(P, 3)); q.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); q.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); const m = new T.Mesh(q, l[0].material); m.castShadow = l[0].castShadow; m.receiveShadow = l.some(c => c.receiveShadow); g.add(m); }
    return g;
  }
  let seed = 11; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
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
  const smooth = (a, b, v) => { v = Math.min(1, Math.max(0, (v - a) / (b - a))); return v * v * (3 - 2 * v); };
  // box from min corner to max corner, with planks in world scale
  function box(x0, y0, z0, x1, y1, z1, m, solid = true, parent = scene) {
    const g = new T.BoxGeometry(x1 - x0, y1 - y0, z1 - z0);
    if (m && m.map) { const u = g.attributes.uv, n = g.attributes.normal, p = g.attributes.position; for (let i = 0; i < u.count; i++) { const X = p.getX(i) + (x0 + x1) / 2, Y = p.getY(i) + (y0 + y1) / 2, Z = p.getZ(i) + (z0 + z1) / 2; Math.abs(n.getY(i)) > .5 ? u.setXY(i, X, Z) : u.setXY(i, Math.abs(n.getX(i)) > .5 ? Z : X, Y); } }
    if (m) { const k = new T.Mesh(g, m); k.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); k.castShadow = k.receiveShadow = true; parent.add(k); if (solid) boxes.push({ x0, y0, z0, x1, y1, z1, mesh: k }); return k; }
    boxes.push({ x0, y0, z0, x1, y1, z1 });
  }
  const mesh = (g, m, x = 0, y = 0, z = 0, parent = scene) => { const k = new T.Mesh(g, m); k.position.set(x, y, z); k.castShadow = true; parent.add(k); return k; };
  const cyl = (r0, r1, h, n = 8) => new T.CylinderGeometry(r0, r1, h, n);
  function label(w, h, draw, font = '40px "Lilita One"') { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'), t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; const d = () => { g.textAlign = 'center'; draw(g); t.needsUpdate = true; }; d(); document.fonts.load(font, 'ÄÜ').then(d, () => {}); return new T.MeshLambertMaterial({ map: t, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: .25 }); }

  // ---------- where everything is : x to the east, z towards the lake, metres
  const ICE = -.35, LAKE = { x: -5, z: 42, rx: 45, rz: 26, y: ICE }, HOLE = { x: 5, z: 24.4, r: 1.2 }, LIM = { x0: -48, x1: 38, z0: -20, z1: 64 };
  const HOUSE = { x0: -7, x1: 7, z0: -4.5, z1: 4.5, y: .2 }, NB = { x0: -42, x1: -32, z0: -3, z1: 5 }, FENCE = { x: -24, z0: -16, z1: 14, g0: -.6, g1: 2.6 };
  const lakeD = (x, z) => 1 - ((x - LAKE.x) / LAKE.rx) ** 2 - ((z - LAKE.z) / LAKE.rz) ** 2, onIce = (x, z) => lakeD(x, z) > 0;

  // ---------- ground: a 2 m grid, sampled exactly as it is drawn
  const N = 100, GX = -105, GZ = -75, H = new Float32Array((N + 1) * (N + 1));
  for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) { const x = GX + i * 2, z = GZ + j * 2, d = lakeD(x, z), r = Math.hypot(x + 3, z - 18); H[j * (N + 1) + i] = d > 0 ? ICE - .5 * smooth(0, .14, d) : ICE + .35 * smooth(0, .15, -d) + smooth(48, 95, r) * (4 + 2.5 * Math.sin(x * .07) * Math.cos(z * .06)); }
  function ground(x, z) {
    const u = Math.min(N - .001, Math.max(0, (x - GX) / 2)), w = Math.min(N - .001, Math.max(0, (z - GZ) / 2)), i = u | 0, j = w | 0, fx = u - i, fz = w - j, k = j * (N + 1) + i, a = H[k], d = H[k + 1], b = H[k + N + 1], c = H[k + N + 2];
    const y = fx + fz <= 1 ? a + (d - a) * fx + (b - a) * fz : c + (b - c) * (1 - fx) + (d - c) * (1 - fz); return lakeD(x, z) > 0 ? ICE : Math.max(ICE, y);
  }
  // how trampled the snow is, 0 to 1: the road, the yard, the ways to the dock and to the neighbour
  const PATHS = [[9, 9.5, 95, 9.5, 2.6], [4.8, 6, 4.8, 17, 1.6], [-8, 7.9, 12, 8.4, 1.8], [-8, 7.4, -24, 1.2, 1.5], [-24, 1, -31, 1, 1.6], [-7.5, 7, -9.4, 0, 1.4]], trod = (x, z) => { let k = 0; for (const [ax, az, bx, bz, w] of PATHS) { const dx = bx - ax, dz = bz - az, q = Math.min(1, Math.max(0, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz))); k = Math.max(k, 1 - smooth(w * .45, w * 1.25, Math.hypot(x - ax - dx * q, z - az - dz * q))); } return k; };
  {
    let g = new T.PlaneGeometry(N * 2, N * 2, N, N).rotateX(-Math.PI / 2); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { p.setX(i, p.getX(i) + GX + N); p.setZ(i, p.getZ(i) + GZ + N); p.setY(i, H[i]); }
    g = g.toNonIndexed(); const q = g.attributes.position, col = new Float32Array(q.count * 3), c = new T.Color(), way = new T.Color(0xb4c0d4);
    for (let i = 0; i < q.count; i += 3) { const l = (rnd() - .5) * .025; for (let k = 0; k < 3; k++) { c.set(0xe4ecf6).lerp(way, trod(q.getX(i + k), q.getZ(i + k))).offsetHSL(0, 0, l); c.toArray(col, (i + k) * 3); } }
    g.setAttribute('color', new T.BufferAttribute(col, 3)); g.computeVertexNormals(); const m = new T.Mesh(g, new T.MeshLambertMaterial({ vertexColors: true, flatShading: true })); m.receiveShadow = true; scene.add(m); keep(m);
  }
  const snow = new T.MeshLambertMaterial({ color: 0xeef4fb }), iceM = (() => { const c = document.createElement('canvas'); c.width = c.height = 1024; const g = c.getContext('2d'); g.fillStyle = '#8fb0d0'; g.fillRect(0, 0, 1024, 1024); for (let i = 0; i < 150; i++) { const a = rnd() * 6.283, r = Math.sqrt(rnd()) * 500, R = 14 + rnd() * 60 + r * .06, x = 512 + Math.cos(a) * r, y = 512 + Math.sin(a) * r, w = g.createRadialGradient(x, y, 0, x, y, R); w.addColorStop(0, 'rgba(228,236,246,.75)'); w.addColorStop(.6, 'rgba(224,234,246,.4)'); w.addColorStop(1, 'rgba(224,234,246,0)'); g.fillStyle = w; g.fillRect(x - R, y - R, R * 2, R * 2); } const e = g.createRadialGradient(512, 512, 440, 512, 512, 512); e.addColorStop(0, 'rgba(228,236,246,0)'); e.addColorStop(1, 'rgba(228,236,246,1)'); g.fillStyle = e; g.fillRect(0, 0, 1024, 1024);
    for (let i = 0; i < 26; i++) { let x = 120 + rnd() * 780, y = 120 + rnd() * 780, a = rnd() * 6.283; g.strokeStyle = i % 3 ? 'rgba(236,244,252,.55)' : 'rgba(70,110,150,.4)'; g.lineWidth = 1 + rnd() * 1.4; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 7; k++) { a += (rnd() - .5) * 1.1; x += Math.cos(a) * 26; y += Math.sin(a) * 26; g.lineTo(x, y); } g.stroke(); } const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return new T.MeshLambertMaterial({ map: t }); })(), water = new T.MeshLambertMaterial({ color: 0x12283c });
  { const k = mesh(new T.CircleGeometry(1, 60).rotateX(-Math.PI / 2), iceM, LAKE.x, ICE, LAKE.z); k.scale.set(LAKE.rx, 1, LAKE.rz); k.castShadow = false; k.receiveShadow = true; keep(k); }
  { const k = mesh(new T.CircleGeometry(HOLE.r, 18).rotateX(-Math.PI / 2), water, HOLE.x, ICE + .015, HOLE.z); k.castShadow = false; circles.push({ x: HOLE.x, z: HOLE.z, r: HOLE.r - .1, hole: 1 }); }

  // ---------- the sauna house. Rooms: tuba x -7..2.5, ees x 2.5..7 z 0..4.5, saun x 2.5..7 z -4.5..0
  const L = M.log, I = M.inner, roofY = z => 5.4 - Math.abs(z) * .42;
  box(-7, -.4, -4.5, 7, .2, 4.5, M.floor); box(-7.1, .2, -4.6, 7.1, 3.45, -4.4, L); box(-7.1, .2, -4.4, -6.9, 3.45, 4.6, L); box(6.9, .2, -4.4, 7.1, 3.45, 4.6, L);
  for (const [a, b] of [[-6.9, -2.6], [-1.2, 4], [5.4, 6.9]]) box(a, .2, 4.4, b, 3.45, 4.6, L); for (const [a, b] of [[-2.6, -1.2], [4, 5.4]]) box(a, 2.45, 4.4, b, 3.45, 4.6, L);
  box(2.42, .2, -4.4, 2.58, 3.1, 1.4, I); box(2.42, .2, 2.8, 2.58, 3.1, 4.4, I); box(2.42, 2.4, 1.4, 2.58, 3.1, 2.8, I); box(2.58, .2, -.08, 4, 3.1, .08, I); box(5.2, .2, -.08, 6.9, 3.1, .08, I); box(4, 2.3, -.08, 5.2, 3.1, .08, I); box(-6.9, 3.1, -4.4, 6.9, 3.2, 4.4, I);
  for (const s of [-1, 1]) { const len = 5.75 * Math.hypot(1, .42), g = new T.BoxGeometry(15.6, .12, len), u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getY(i) * 4, u.getX(i) * 12); const k = mesh(g, M.roof, 0, roofY(2.87) - .06, s * 2.87); k.rotation.x = s * Math.atan(.42); k.receiveShadow = true; const q = mesh(new T.BoxGeometry(15.7, .22, len + .05), snow, 0, roofY(2.87) + .1, s * 2.87); q.rotation.x = s * Math.atan(.42); }
  surfaces.push({ x0: -7.8, x1: 7.8, z0: -5.75, z1: 5.75, y: (x, z) => roofY(z) + .2, roof: true });
  for (const s of [-1, 1]) { const sh = new T.Shape(); sh.moveTo(-4.6, 0); sh.lineTo(4.6, 0); sh.lineTo(0, 1.95); const m = M.log.clone(); m.side = T.DoubleSide; const k = mesh(new T.ShapeGeometry(sh), m, s * 7, 3.42, 0); k.rotation.y = Math.PI / 2; }
  box(-7, -.2, 4.6, 7, .15, 7.4, M.deck); // terrace
  // windows glow
  const winM = new T.MeshBasicMaterial({ color: 0xffd58a }), night = new T.MeshBasicMaterial({ color: 0x27407e }); // warm from the outside, night from the inside
  function win(x, y, z, ax, w = 1.2, h = 1, m = winM) { const o = new T.Group(); mesh(new T.BoxGeometry(w + .2, h + .2, .26), M.wood, 0, 0, 0, o); mesh(new T.BoxGeometry(w, h, .28), m, 0, 0, 0, o); mesh(new T.BoxGeometry(.06, h, .3), M.white, 0, 0, 0, o); mesh(new T.BoxGeometry(w, .06, .3), M.white, 0, 0, 0, o); mesh(new T.BoxGeometry(w + .3, .09, .4), snow, 0, -h / 2 - .1, 0, o); if (m === winM) mesh(new T.BoxGeometry(w, h, .01), night, 0, 0, -Math.sign(ax ? x : z) * .141, o); o.position.set(x, y, z); if (ax) o.rotation.y = Math.PI / 2; scene.add(o); return o; }
  win(-5, 1.8, 4.5); win(-3.5, 1.8, 4.5, 0, .9); win(6.2, 1.9, 4.5, 0, .7, .6); win(7, 1.8, 2.3, 1); win(7, 2, -2.6, 1, .8, .5); win(-7, 1.8, 0, 1); win(-3, 1.8, -4.5); win(1, 1.8, -4.5);
  // sauna: benches, stove
  box(2.58, .2, -4.4, 6.9, 1.15, -3.5, M.bench); box(2.58, .2, -3.5, 6.9, .65, -2.7, M.bench);
  box(6.05, .2, -1.35, 6.8, 1.05, -.5, M.dark); for (let i = 0; i < 16; i++) mesh(new T.IcosahedronGeometry(.1 + rnd() * .06, 0), M.grey, 6.15 + rnd() * .55, 1.1 + rnd() * .12, -1.25 + rnd() * .65); mesh(cyl(.09, .09, 2.2), M.dark, 6.6, 2, -.75); box(6.2, 3.5, -1.15, 6.8, 5.9, -.55, mat(0x9c4a35));
  const fire = mesh(new T.BoxGeometry(.03, .3, .45), new T.MeshBasicMaterial({ color: 0xff7a1a }), 6.03, .55, -.92); fire.visible = false; keep(fire); const bucket = mesh(cyl(.19, .15, .32), M.wood, 5.6, .36, -.45); mesh(cyl(.17, .17, .02, 10), mat(0x4f7f95), 5.6, .5, -.45);
  box(6.35, .2, .5, 6.9, .62, 4, M.bench); // ees
  // tuba: sofa, table, counter
  box(-6.85, .2, -1.4, -5.95, .62, 1.4, M.blue); box(-6.9, .62, -1.4, -6.6, 1.15, 1.4, M.blue); box(-4.9, .85, -.8, -3.4, .95, .8, M.wood); for (const x of [-4.8, -3.5]) for (const z of [-.7, .7]) box(x - .04, .2, z - .04, x + .04, .85, z + .04, M.wood, false); box(-1.4, .2, -4.4, 2.2, 1.1, -3.7, M.white); box(-1.45, 1.1, -4.4, 2.25, 1.17, -3.65, M.wood);
  // small things that make it a home: rug, lamp, radio, cans, a picture, towels, a hanging lantern, skis, a shovel, lights along the eave
  { const rug = mesh(new T.CircleGeometry(1.7, 20).rotateX(-Math.PI / 2), mat(0x8e2f36), -3.6, .215, .2); rug.castShadow = false; const r2 = mesh(new T.RingGeometry(1.25, 1.42, 20).rotateX(-Math.PI / 2), mat(0xe8d8b0), -3.6, .225, .2); r2.castShadow = false; const gl = new T.MeshBasicMaterial({ color: 0xffdf9a }), sh = mat(0xb8323c);
    mesh(cyl(.012, .012, .62, 4), M.dark, -3, 2.79, .6); mesh(new T.ConeGeometry(.3, .24, 12, 1, true), sh, -3, 2.42, .6).material.side = T.DoubleSide; mesh(new T.SphereGeometry(.1, 8, 6), gl, -3, 2.32, .6); mesh(cyl(.01, .01, .5, 4), M.dark, -.9, 2.75, 6.6); mesh(new T.BoxGeometry(.2, .28, .2), M.dark, -.9, 2.36, 6.6); mesh(new T.BoxGeometry(.21, .19, .21), gl, -.9, 2.36, 6.6);
    mesh(new T.BoxGeometry(.52, .28, .2), M.red, 1.9, 1.31, -4.05); for (const x of [1.76, 2.04]) mesh(cyl(.085, .085, .02, 12).rotateX(Math.PI / 2), M.dark, x, 1.3, -3.94); mesh(cyl(.008, .008, .4, 4), M.grey, 2.1, 1.6, -4.05).rotation.z = -.4; for (let i = 0; i < 7; i++) { const c = Drinks.make('beer', 1.5); c.position.set(.02 + i % 4 * .16, 1.17, -4.15 + (i / 4 | 0) * .16); c.rotation.y = i; scene.add(c); } mesh(new T.BoxGeometry(.9, 1.7, .62), M.white, -2, 1.05, -4.05); mesh(new T.BoxGeometry(.03, .5, .03), M.grey, -1.68, 1.35, -3.72); boxes.push({ x0: -2.45, x1: -1.45, y0: .2, y1: 1.9, z0: -4.4, z1: -3.72 });
    const pic = label(256, 160, g => { g.fillStyle = '#7fb2d8'; g.fillRect(0, 0, 256, 160); g.fillStyle = '#3f8f45'; g.fillRect(0, 100, 256, 60); g.fillStyle = '#f3c22b'; g.beginPath(); g.arc(200, 40, 20, 0, 7); g.fill(); g.fillStyle = '#6b4423'; g.fillRect(70, 66, 70, 40); g.fillStyle = '#a3271f'; g.beginPath(); g.moveTo(60, 66); g.lineTo(105, 36); g.lineTo(150, 66); g.fill(); }); mesh(new T.BoxGeometry(.05, .72, 1.12), M.wood, 2.4, 1.95, -1.6); mesh(new T.PlaneGeometry(1, .62).rotateY(-Math.PI / 2), pic, 2.37, 1.95, -1.6);
    for (const [z, c] of [[1.1, 0xf3f1ea], [1.9, 0x3f7f86], [2.9, 0xd6342c]]) { mesh(new T.BoxGeometry(.06, .7, .42), mat(c), 6.84, 1.5, z); mesh(new T.BoxGeometry(.1, .05, .06), M.wood, 6.86, 1.88, z); }
    for (const s of [0, 1]) { const k = mesh(new T.BoxGeometry(.1, 2, .03), s ? M.blue : M.red, -6.5 + s * .22, 1.16, 4.68); k.rotation.z = (s - .5) * -.1; k.rotation.x = -.05; } const h = mesh(cyl(.02, .02, 1.4, 6), M.wood, 6.45, .92, 4.78); h.rotation.x = -.1; mesh(new T.BoxGeometry(.4, .45, .04), M.red, 6.45, .4, 4.84).rotation.x = -.1;
    for (let i = 0; i < 24; i++) { const k = mesh(new T.OctahedronGeometry(.05, 0), new T.MeshBasicMaterial({ color: [0xffd86a, 0xff8a5a, 0x9fe08a, 0x8ac0ff][i % 4] }), -7.4 + i * .643, 2.84 - Math.abs(Math.sin(i * 1.05)) * .1, 5.86); k.castShadow = false; } }
  // woodpile by the west wall
  box(-8.2, 0, -3, -7.15, 1.5, 2.4, null); for (let i = 0; i < 48; i++) mesh(cyl(.13, .13, .95, 6).rotateZ(Math.PI / 2), i % 3 ? M.wood : M.log, -7.68, .15 + (i % 6) * .24, -2.8 + (i / 6 | 0) * .68 + (i % 2) * .1);
  // gutter along the front eave and the rain pipe at the corner by the car: here the bottle goes
  const pipe = { g: new T.Group(), x: 7.3, z: 4.85, top: new T.Vector3(7.45, 2.98, 5.78), out: new T.Vector3(7.75, .28, 4.85), stand: new T.Vector3(9.1, 0, 5.6) }; { const o = pipe.g, z = mat(0xaab4bd); scene.add(o); const pc = (a, b) => { const k = mesh(cyl(.075, .075, a.distanceTo(b), 8), z, 0, 0, 0, o); k.position.copy(a).add(b).multiplyScalar(.5); k.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), b.clone().sub(a).normalize()); }; const v = (x, y, q) => new T.Vector3(x, y, q); pc(pipe.top, v(7.3, 2.55, 4.85)); pc(v(7.3, 2.6, 4.85), v(7.3, .4, 4.85)); pc(v(7.3, .45, 4.85), pipe.out); bake(o); mesh(new T.BoxGeometry(15.4, .13, .16), z, 0, 2.95, 5.8); }
  // the rain barrel to stand on
  pipe.up = { x: 8.4, y: .96, z: 5.95 }; mesh(cyl(.4, .34, .88, 12), M.wood, 8.4, .44, 5.95); for (const y of [.2, .66]) mesh(cyl(.4 + y * .02, .385 + y * .02, .05, 12), M.dark, 8.4, y, 5.95); mesh(cyl(.38, .42, .09, 12), snow, 8.4, .91, 5.95); boxes.push({ x0: 8.08, x1: 8.72, y0: 0, y1: .94, z0: 5.63, z1: 6.27 });
  // dock to the ice hole
  box(4, -.35, 15, 6, .12, 22.8, M.deck); for (const x of [4.1, 5.9]) for (const z of [15.2, 19, 22.6]) box(x - .08, -.6, z - .08, x + .08, .75, z + .08, M.wood, false);

  // ---------- the neighbour's house, 25 m to the west. Nobody goes in; two windows and the porch lamp can be switched
  const nbW = [0, 1].map(() => new T.MeshBasicMaterial({ color: 0x1c2636 })), wall = mat(0xc9a24a); box(NB.x0, 0, NB.z0, NB.x1, 3.2, NB.z1, wall); { const s = new T.Shape(); s.moveTo(-4.7, 0); s.lineTo(4.7, 0); s.lineTo(0, 2.9); const k = mesh(new T.ExtrudeGeometry(s, { depth: 11, bevelEnabled: false }).translate(0, 0, -5.5).rotateY(Math.PI / 2), snow, -37, 3.2, 1); k.receiveShadow = true; }
  win(-32, 1.7, -1.4, 1, 1.2, 1.1, nbW[0]); win(-32, 1.7, 3.9, 1, 1, 1.1, nbW[1]); win(-35, 1.7, 5, 0, 1.2, 1.1, nbW[0]); win(-39, 1.7, 5, 0, 1.2, 1.1, nbW[1]);
  mesh(new T.BoxGeometry(.04, 2.1, 1.1), new T.MeshBasicMaterial({ color: 0xffc673 }), -31.985, 1.15, .95); const door = new T.Group(); door.position.set(-31.94, 0, .4); scene.add(door); mesh(new T.BoxGeometry(.08, 2.1, 1.1), mat(0x7a2f2a), 0, 1.15, .55, door); mesh(new T.SphereGeometry(.05, 6, 5), M.yellow, .07, 1.1, .95, door); box(-32, 0, -.2, -30.2, .12, 2.3, M.deck); box(-32, 2.5, -.4, -30, 2.6, 2.5, M.wood); box(-32, 2.6, -.45, -29.95, 2.75, 2.55, snow, false); for (const z of [-.3, 2.4]) box(-30.15, 0, z - .05, -30.05, 2.5, z + .05, M.wood);
  const nb = { ...NB, g: door, door: new T.Vector3(-31.2, .12, .95), bell: new T.Vector3(-31.9, 1.35, 1.75), win: nbW, light(i, on) { nbW[i].color.set(on ? 0xffd58a : 0x1c2636); }, winAt: [new T.Vector3(-31.8, 1.7, -1.4), new T.Vector3(-31.8, 1.7, 3.9)] }; mesh(new T.BoxGeometry(.05, .16, .1), M.white, -31.94, 1.35, 1.75); mesh(new T.SphereGeometry(.03, 6, 5), M.red, -31.9, 1.35, 1.75);
  for (const [a, b] of [[FENCE.z0, FENCE.g0], [FENCE.g1, FENCE.z1]]) { boxes.push({ x0: -24.06, x1: -23.94, y0: -1, y1: 1, z0: a, z1: b }); for (const y of [.4, .85]) box(-24.03, y, a, -23.97, y + .08, b, M.wood, false); for (let z = a; z <= b + .01; z += (b - a) / Math.round((b - a) / 1.2)) box(-24.06, -.3, z - .06, -23.94, 1.1, z + .06, M.wood, false); }
  const kennel = new T.Vector3(-27.5, 0, -5.5); box(-28.2, 0, -6.4, -26.8, .95, -5, mat(0xa8503a)); box(-28.35, .95, -6.55, -26.65, 1.1, -4.85, snow, false); mesh(new T.BoxGeometry(.7, .65, .04), M.black, -27.5, .4, -4.98);

  // ---------- forest: instanced winter trees
  function glue(list) { const P = [], N = [], C = [], c = new T.Color(); for (const [g, col] of list) { const q = g.index ? g.toNonIndexed() : g; q.computeVertexNormals(); c.set(col); P.push(...q.attributes.position.array); N.push(...q.attributes.normal.array); for (let i = 0; i < q.attributes.position.count; i++) C.push(c.r, c.g, c.b); } const o = new T.BufferGeometry(); o.setAttribute('position', new T.Float32BufferAttribute(P, 3)); o.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); o.setAttribute('color', new T.Float32BufferAttribute(C, 3)); return o; }
  const bark = []; for (let i = 0; i < 7; i++) bark.push([new T.BoxGeometry(.13, .07, .335).rotateY(i * 1.9).translate(Math.cos(i * 1.9) * .03, .5 + i * .72, 0), 0x2b2a28]);
  const cone = (R, h, y, c) => [[new T.ConeGeometry(R, h, 7).translate(0, y, 0), c], [new T.ConeGeometry(R * .74, h * .74, 7).translate(0, y + h * .13 + .13, 0), 0xf4f8fb]];
  const twig = []; for (let i = 0; i < 9; i++) twig.push([new T.BoxGeometry(.05, 1.7, .05).translate(0, .8, 0).rotateZ(.75).rotateY(i * 2.4).translate(0, 3 + i * .42, 0), i % 3 ? 0xdfe6ea : 0x6a625c]);
  const G = {
    spruceW: glue([[cyl(.16, .26, 1.8, 6).translate(0, .8, 0), 0x5a3f28], ...cone(2, 3.6, 3, 0x2c5a40), ...cone(1.55, 3.2, 5.1, 0x31634a), ...cone(1, 2.8, 7.1, 0x376b50)]),
    pineW: glue([[cyl(.15, .24, 7.4, 6).translate(0, 3.6, 0), 0x94603f], [new T.IcosahedronGeometry(1.7, 0).scale(1, .6, 1).translate(0, 7.6, 0), 0x3a6a4a], [new T.IcosahedronGeometry(1.6, 0).scale(1, .5, 1).translate(0, 7.95, 0), 0xf2f6f9], [new T.IcosahedronGeometry(1.2, 0).scale(1, .6, 1).translate(.7, 6.6, .3), 0xe6edf2]]),
    birchW: glue([[cyl(.05, .17, 7, 6).translate(0, 3.5, 0), 0xf2f0e8], ...bark, ...twig]),
    bushW: glue([[new T.IcosahedronGeometry(.7, 0).scale(1, .55, 1).translate(0, .25, 0), 0xf0f5f8]])
  }, O = new T.Object3D(), inst = (g, l, m) => { const k = new T.InstancedMesh(g, m, l.length); l.forEach(([x, y, z, s, r], i) => { O.position.set(x, y, z); O.scale.setScalar(s); O.rotation.set(0, r, 0); O.updateMatrix(); k.setMatrixAt(i, O.matrix); }); k.castShadow = true; k.frustumCulled = false; scene.add(k); return k; };
  const inR = (x, z, a, b, c, d) => x > a && x < b && z > c && z < d, clear = (x, z) => lakeD(x, z) > -.13 || inR(x, z, -23, 21, -8, 18) || inR(x, z, -46, -20, -8, 22) || x > 8 && Math.abs(z - 9.5) < 4.2;
  { const l = { spruceW: [], pineW: [], birchW: [], bushW: [] }; for (let n = 0, tr = 0; n < 430 && tr < 5000; tr++) { const a = rnd() * 6.283, r = 16 + Math.pow(rnd(), .8) * 74, x = -4 + Math.cos(a) * r * 1.1, z = 18 + Math.sin(a) * r; if (clear(x, z)) continue; const k = rnd(), t = k < .6 ? 'spruceW' : k < .76 ? 'pineW' : k < .9 ? 'birchW' : 'bushW', s = .75 + rnd() * .65; n++; l[t].push([x, ground(x, z) - .1, z, s, rnd() * 6]); if (t != 'bushW' && x > LIM.x0 - 3 && x < LIM.x1 + 3 && z > LIM.z0 - 3 && z < LIM.z1 + 3) circles.push({ x, z, r: .3 * s, kuusk: t == 'spruceW' && s }); } const vf = new T.MeshLambertMaterial({ vertexColors: true, flatShading: true }); for (const k in l) inst(G[k], l[k], vf); }

  // ---------- sky, stars, moon, falling snow, light
  const sky = new T.Mesh(new T.SphereGeometry(240, 20, 12), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false, uniforms: { a: { value: new T.Color() }, b: { value: new T.Color() } }, vertexShader: 'varying float h;void main(){h=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform vec3 a,b;varying float h;void main(){gl_FragColor=vec4(mix(b,a,smoothstep(-.02,.45,h)),1.);\n#include <colorspace_fragment>\n}' })); scene.add(sky);
  sky.material.uniforms.a.value.set(0x0f1f4a); sky.material.uniforms.b.value.set(0x4a69a8); sky.frustumCulled = false; keep(sky); scene.fog = new T.Fog(0x3d5890, 45, 150);
  { const P = []; for (let i = 0; i < 520; i++) { const a = rnd() * 6.283, h = .12 + rnd() * .85, r = Math.sqrt(1 - h * h); P.push(Math.cos(a) * r * 225, h * 225, Math.sin(a) * r * 225); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); const s = new T.Points(g, new T.PointsMaterial({ color: 0xffffff, size: 1.5, sizeAttenuation: false, fog: false, transparent: true, opacity: .85, depthWrite: false })); s.frustumCulled = false; sky.add(s); const m = new T.Mesh(new T.CircleGeometry(9, 24), new T.MeshBasicMaterial({ color: 0xfff6dc, fog: false })); m.position.set(95, 95, 170); m.lookAt(0, 0, 0); sky.add(m); }
  const hemi = new T.HemisphereLight(0xa9c0f5, 0x7a8cc0, 1.75), sun = new T.DirectionalLight(0xc4d6ff, 1.5); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -24, right: 24, top: 24, bottom: -24, near: 1, far: 120 }); sun.shadow.bias = -.0012; sun.shadow.normalBias = .04; scene.add(hemi, sun, sun.target);
  const lamp = (x, y, z, c, i, d) => { const l = new T.PointLight(c, i, d, 1.5); l.position.set(x, y, z); scene.add(l); return l; };
  const lamps = { tuba: lamp(-3, 2.05, .6, 0xffc987, 8, 11), saun: lamp(4.6, 2.1, -1.4, 0xff9a4a, 6, 9), terrass: lamp(-.9, 1.9, 6.6, 0xffc06a, 8, 13), naaber: lamp(-29.7, 1.8, 1, 0xffd08a, 0, 13), tuli: lamp(-12, 1, 32, 0xffa22e, 0, 17) }; // the number of lamps never changes, only the intensity
  const NF = 420, FP = new Float32Array(NF * 3), fall = new T.Points(new T.BufferGeometry(), new T.PointsMaterial({ color: 0xffffff, size: .085, transparent: true, opacity: .85, depthWrite: false })); for (let i = 0; i < NF * 3; i++) FP[i] = rnd() * 40; fall.geometry.setAttribute('position', new T.BufferAttribute(FP, 3)); fall.frustumCulled = false; scene.add(fall);
  const room = (x, z) => x < HOUSE.x0 || x > HOUSE.x1 || z < HOUSE.z0 || z > HOUSE.z1 ? 'out' : x < 2.5 ? 'tuba' : z > 0 ? 'ees' : 'saun';
  function tick(f, c, dt, t) { // f = player, c = camera
    sun.position.set(f.x + 22, f.y + 36, f.z + 20); sun.target.position.copy(f); sky.position.set(f.x, 0, f.z); fall.visible = room(c.x, c.z) == 'out' || c.y > 3.3; if (!fall.visible) return; const wr = (v, o, l) => ((v - o) % l + l) % l + o, x0 = c.x - 20, y0 = c.y - 6, z0 = c.z - 20;
    for (let i = 0; i < NF; i++) { const j = i * 3; FP[j] = wr(FP[j] + Math.sin(t + i) * dt * .5, x0, 40); FP[j + 1] = wr(FP[j + 1] - dt * (.9 + i % 5 * .16), y0, 18); FP[j + 2] = wr(FP[j + 2] + Math.cos(t * .8 + i) * dt * .5, z0, 40); if (room(FP[j], FP[j + 2]) != 'out' && FP[j + 1] < 3.4) FP[j + 1] += 18; } fall.geometry.attributes.position.needsUpdate = true;
  }

  // ---------- finding the way for people: through the doors, around the houses, through the gate
  const DOORS = [['tuba', 'out', -1.9, 4.5, 0, 1], ['ees', 'out', 4.7, 4.5, 0, 1], ['tuba', 'ees', 2.5, 2.1, 1, 0], ['saun', 'ees', 4.6, 0, 0, 1]], NEXT = { tuba: { out: 0, ees: 2, saun: 2 }, ees: { out: 1, tuba: 2, saun: 3 }, saun: { out: 3, tuba: 3, ees: 3 }, out: { tuba: 0, ees: 1, saun: 1 } };
  const SOLID = [[-8.75, 7.45, -5, 4.95], [-42.5, -31.5, -3.5, 5.5], [12, 17.1, 8.2, 10.8]];
  function cross(ax, az, bx, bz, [x0, x1, z0, z1]) { let a = 0, b = 1; for (const [o, d, l, h] of [[ax, bx - ax, x0, x1], [az, bz - az, z0, z1]]) { if (Math.abs(d) < 1e-6) { if (o <= l || o >= h) return false; } else { let p = (l - o) / d, q = (h - o) / d; if (p > q) [p, q] = [q, p]; a = Math.max(a, p); b = Math.min(b, q); if (a >= b) return false; } } return true; }
  function around(ax, az, bx, bz) {
    if ((ax - FENCE.x) * (bx - FENCE.x) < 0) { const k = (FENCE.x - ax) / (bx - ax), z = az + (bz - az) * k; if (z > FENCE.z0 && z < FENCE.z1 && (z < 0 || z > 2)) { bx = FENCE.x + (Math.abs(az - 1) < .9 ? Math.sign(bx - ax) * .8 : Math.sign(ax - bx) * .8); bz = 1; } }
    let best = null; if (!SOLID.some(s => cross(ax, az, bx, bz, s))) return [bx, bz]; for (const [x0, x1, z0, z1] of SOLID) for (const x of [x0 - .15, x1 + .15]) for (const z of [z0 - .15, z1 + .15]) { if (Math.hypot(x - ax, z - az) < .25 || SOLID.some(s => cross(ax, az, x, z, s))) continue; const l = Math.hypot(x - ax, z - az) + Math.hypot(bx - x, bz - z) + (SOLID.some(s => cross(x, z, bx, bz, s)) ? 14 : 0); if (!best || l < best[2]) best = [x, z, l]; } return best || [bx, bz];
  }
  function next(ax, az, bx, bz) { // the next point to walk to on the way from a to b
    const a = room(ax, az), b = room(bx, bz); if (a == b) return a == 'out' ? around(ax, az, bx, bz) : [bx, bz]; const [, q, x, z, nx, nz] = DOORS[NEXT[a][b]], s = a == q ? -1 : 1, lat = Math.abs(nx ? az - z : ax - x), near = Math.abs(nx ? ax - x : az - z) < 1.1, k = lat < .32 && near ? .8 : -.65, tx = x + nx * s * k, tz = z + nz * s * k; return a == 'out' && k < 0 ? around(ax, az, tx, tz) : [tx, tz];
  }
  keep(door); bake(scene);
  return { bake, keep, scene, boxes, circles, surfaces, ground, mat, M, mesh, cyl, box, label, glue, rnd, smooth, ICE, LAKE, HOLE, LIM, HOUSE, NB, FENCE, SOLID, lakeD, onIce, room, next, roofY, snow, iceM, water, win, winM, stove: { p: new T.Vector3(6.4, 1.15, -.92), stand: new T.Vector3(5.3, .2, -1.1), fire }, bucket: new T.Vector3(5.6, .4, -.45), pipe, nb, kennel, lamps, wood: new T.Vector3(-8.9, 0, 0), fish: new T.Vector3(1.4, 2.05, 4.68), fireAt: new T.Vector3(-12, ICE, 32), angels: { x: -4, z: 11.5 }, car: { x: 14.5, z: 9.5, f: -Math.PI / 2 }, beer: new T.Vector3(.4, 1.17, -4), hemi, sun, sky, tick };
})();
