// Level 2: the main road through forest and fields, and the petrol station. Same helpers as world.js.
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

  // ---------- the road: runs towards +z, right-hand side is -x. All distances are real metres.
  const CH = 80, HALF = 4, S = { zs: null }, chunks = new Map();
  const base = z => Math.sin(z * .0031) * 46 + Math.sin(z * .0083 + 1) * 11, near = z => S.zs === null ? 0 : 1 - smooth(110, 420, Math.abs(z - S.zs)), start = z => 1 - smooth(20, 260, z);
  const cx0 = z => { let v = base(z) * (1 - start(z)); const k = near(z); return k ? v + (S.x - v) * k : v; };
  const cx = z => { const v = cx0(z); if (S.tz == null) return v; const k = 1 - smooth(110, 420, Math.abs(z - S.tz)); return k ? v + (S.tx - v) * k : v; };
  // seasons further down the road: 0..1, how much autumn and how much winter there is at z
  const aut = z => S.au == null ? 0 : smooth(S.au, S.au + 150, z), win = z => S.wi == null ? 0 : smooth(S.wi - 170, S.wi, z), fr = (x, z) => { const q = Math.sin(x * 12.9898 + z * 78.233) * 43758.5453; return q - Math.floor(q); };
  // the forest road to the sauna: leaves the main road to the right at S.tz, d is the distance to the right from the main road
  const SL = 960, sw = d => smooth(24, 110, d) * (Math.sin(d * .031) * 24 + Math.sin(d * .067 + 1) * 8), swk = d => (sw(d + 1) - sw(d - 1)) / 2;
  const ARC = [0]; for (let d = 1; d <= SL; d++) ARC.push(ARC[d - 1] + Math.hypot(1, sw(d) - sw(d - 1))); const GOAL = ARC.findIndex(a => a >= 1000); // the sauna is 1 km along this road
  const side = (x, z) => { if (S.tz == null) return 1e3; const d = S.tx - x; return d < 5 || d > SL ? 1e3 : Math.abs(z - S.tz - sw(d)) / Math.hypot(1, swk(d)); };
  const sideD = (x, z) => side(x, z) < 34 ? S.tx - x : 0;
  const open = (x, z) => S.tz != null && S.tx - x > 0 && S.tx - x < 25 && z < S.tz && z > S.tz - 34; // room by the signpost
  // keeps somebody on the forest road inside its strip of forest; false when he is not there
  function hold(p) { if (S.tz == null) return false; const d = S.tx - p.x, m = S.tz + sw(d), o = p.z - m; if (d < 40 || d > SL + 10 || Math.abs(o) > 34) return false; p.z = m + Math.max(-30, Math.min(30, o)); if (d > SL - 30) p.x = S.tx - SL + 30; return true; }
  const slope = z => (cx(z + 1) - cx(z - 1)) / 2;
  const hash = n => { let s = (Math.imul(n + 7919, 48271) >>> 0) % 2147483647 || 1; return () => (s = s * 16807 % 2147483647) / 2147483647; };
  // open fields and forest alternate, separately on both sides
  const field = (z, sd) => (S.tz == null || Math.abs(z - S.tz) > 190) && Math.sin(z * .0046 + sd * 1.7) + Math.sin(z * .0113 + sd) * .5 > .35;
  const inSt = (x, z, m = 0) => S.zs !== null && Math.abs(z - S.zs) < 44 + m && x < S.x - 3 && x > S.x - 62 - m;
  function ground(x, z) { const d = Math.abs(x - cx(z)); if (d < 48) return 0; const k = smooth(48, 130, d) * (S.tz != null && x < cx(z) ? smooth(150, 260, Math.abs(z - S.tz)) : 1); return k * (6 + 5 * Math.sin(z * .013 + (x > cx(z) ? 0 : 2)) + 3 * Math.sin(x * .05)); }
  // several coloured geometries glued into one, for instancing
  function glue(list) { const P = [], N = [], C = [], c = new T.Color(); for (const [g, col] of list) { const q = g.index ? g.toNonIndexed() : g; q.computeVertexNormals(); c.set(col); P.push(...q.attributes.position.array); N.push(...q.attributes.normal.array); for (let i = 0; i < q.attributes.position.count; i++) C.push(c.r, c.g, c.b); } const o = new T.BufferGeometry(); o.setAttribute('position', new T.Float32BufferAttribute(P, 3)); o.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); o.setAttribute('color', new T.Float32BufferAttribute(C, 3)); o.varvid = list; /* for ilus/asjad.js */ return o; }
  const vm = new T.MeshLambertMaterial({ vertexColors: true }), vf = new T.MeshLambertMaterial({ vertexColors: true, flatShading: true });
  const bark = []; for (let i = 0; i < 7; i++) bark.push([new T.BoxGeometry(.13, .07, .335).rotateY(i * 1.9).translate(Math.cos(i * 1.9) * .03, .5 + i * .72, 0), 0x2b2a28]);
  const cone = (R, h, y, c) => [[new T.ConeGeometry(R, h, 7).translate(0, y, 0), c], [new T.ConeGeometry(R * .74, h * .74, 7).translate(0, y + h * .13 + .13, 0), 0xf4f8fb]];
  const leafy = (a, b) => glue([[cyl(.1, .17, 5.6, 6).translate(0, 2.8, 0), 0xf2f0e8], ...bark, [new T.IcosahedronGeometry(1.7, 0).translate(0, 5.9, 0), a], [new T.IcosahedronGeometry(1.2, 0).translate(.6, 7.2, .3), b]]);
  const twig = []; for (let i = 0; i < 9; i++) twig.push([new T.BoxGeometry(.05, 1.7, .05).translate(0, .8, 0).rotateZ(.75).rotateY(i * 2.4).translate(0, 3 + i * .42, 0), i % 3 ? 0xdfe6ea : 0x6a625c]);
  const G = {
    birchA: leafy(0xe0a92e, 0xeec04a), birchO: leafy(0xc9622a, 0xdd8436),
    spruceW: glue([[cyl(.16, .26, 1.8, 6).translate(0, .8, 0), 0x5a3f28], ...cone(2, 3.6, 3, 0x2c5a40), ...cone(1.55, 3.2, 5.1, 0x31634a), ...cone(1, 2.8, 7.1, 0x376b50)]),
    pineW: glue([[cyl(.15, .24, 7.4, 6).translate(0, 3.6, 0), 0x94603f], [new T.IcosahedronGeometry(1.7, 0).scale(1, .6, 1).translate(0, 7.6, 0), 0x3a6a4a], [new T.IcosahedronGeometry(1.6, 0).scale(1, .5, 1).translate(0, 7.95, 0), 0xf2f6f9], [new T.IcosahedronGeometry(1.2, 0).scale(1, .6, 1).translate(.7, 6.6, .3), 0xe6edf2]]),
    birchW: glue([[cyl(.05, .17, 7, 6).translate(0, 3.5, 0), 0xf2f0e8], ...bark, ...twig]),
    bushW: glue([[new T.IcosahedronGeometry(.7, 0).scale(1, .55, 1).translate(0, .25, 0), 0xf0f5f8]]),
    spruce: glue([[cyl(.16, .26, 1.8, 6).translate(0, .8, 0), 0x6b4526], [new T.ConeGeometry(2, 3.6, 7).translate(0, 3, 0), 0x2f6b3f], [new T.ConeGeometry(1.55, 3.2, 7).translate(0, 5.1, 0), 0x377a48], [new T.ConeGeometry(1, 2.8, 7).translate(0, 7.1, 0), 0x3f8850]]),
    pine: glue([[cyl(.15, .24, 7.4, 6).translate(0, 3.6, 0), 0xa8643a], [new T.IcosahedronGeometry(1.7, 0).scale(1, .6, 1).translate(0, 7.6, 0), 0x3f7a45], [new T.IcosahedronGeometry(1.2, 0).scale(1, .6, 1).translate(.7, 6.6, .3), 0x356b3c]]),
    birch: glue([[cyl(.1, .17, 5.6, 6).translate(0, 2.8, 0), 0xf2f0e8], ...bark, [new T.IcosahedronGeometry(1.7, 0).translate(0, 5.9, 0), 0x86c04a], [new T.IcosahedronGeometry(1.2, 0).translate(.6, 7.2, .3), 0x97cf58]]),
    crop: glue([[new T.ConeGeometry(.16, .75, 4).translate(0, .37, 0), 0xd9b85c]]),
    bush: glue([[new T.IcosahedronGeometry(.7, 0).scale(1, .7, 1).translate(0, .4, 0), 0x5c8f3d]]),
    bale: glue([[cyl(.85, .85, 1.3, 14).rotateZ(Math.PI / 2).translate(0, .85, 0), 0xd8b45a], [cyl(.5, .5, 1.32, 12).rotateZ(Math.PI / 2).translate(0, .85, 0), 0xb8923e]]),
    post: glue([[new T.BoxGeometry(.12, 1, .1).translate(0, .5, 0), 0xf5f5f0], [new T.BoxGeometry(.125, .2, .105).translate(0, .82, 0), 0x1c1c1e], [new T.BoxGeometry(.06, .1, .11).translate(0, .82, 0), 0xe8a23a]]),
    pole: glue([[cyl(.11, .16, 8.6, 7).translate(0, 4.3, 0), 0x7a5a3a], [new T.BoxGeometry(1.9, .12, .12).translate(0, 7.9, 0), 0x6a4c30], ...[-.8, 0, .8].map(x => [cyl(.05, .05, .2, 5).translate(x, 8.05, 0), 0xe8efe8])])
  };
  const O = new T.Object3D(), inst = (g, l, par, sh = true, m = vf) => { if (!l.length) return; const k = new T.InstancedMesh(g, m, l.length); l.forEach(([x, y, z, s, r], i) => { O.position.set(x, y, z); O.scale.setScalar(s); O.rotation.set(0, r, 0); O.updateMatrix(); k.setMatrixAt(i, O.matrix); }); k.castShadow = sh; k.frustumCulled = false; par.add(k); return k; };
  const strip = (z0, z1, a, b, y, m, par, n = 10) => { const P = []; for (let i = 0; i < n; i++) { const p = z0 + (z1 - z0) * i / n, q = z0 + (z1 - z0) * (i + 1) / n, X = cx(p), Y = cx(q); P.push(X + a, y, p, X + a, y, q, X + b, y, p, X + b, y, p, X + a, y, q, Y + b, y, q); P.splice(-15, 1, Y + a); P.splice(-6, 1, Y + a); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.computeVertexNormals(); const k = new T.Mesh(g, m); k.receiveShadow = true; par.add(k); };
  const asph = new T.MeshLambertMaterial({ color: 0x54565b }), grav = new T.MeshLambertMaterial({ color: 0xa3937a }), line = new T.MeshLambertMaterial({ color: 0xf2f2ea, emissive: 0x333330 }), snow = new T.MeshLambertMaterial({ color: 0xe6edf3 }), ice = new T.MeshLambertMaterial({ color: 0x7d868f }), rut = new T.MeshLambertMaterial({ color: 0xb3aa9c });

  const C2 = new T.Color(), kind = (t, x, z) => { const q = fr(x, z), a = aut(z), w = win(z); return q < w ? t + 'W' : t == 'birch' && q < a ? (q * 37 % 1 < .55 ? 'birchA' : 'birchO') : t; };
  G.bale.asi = G.post.asi = G.pole.asi = 1; // things, not plants: ilus/asjad.js makes them anew
  function makeChunk(i) {
    const g = new T.Group(), z0 = i * CH, z1 = z0 + CH, r = hash(i), cs = [], c = new T.Color(); scene.add(g);
    // land: flat by the road, rolling further out
    const XS = [-190, -150, -115, -90, -70, -55, -44, -34, -25, -17, -10, -5.4, 5.4, 10, 17, 25, 34, 44, 55, 70, 90, 115, 150, 190], P = [], C = [], nz = 8;
    for (let a = 0; a < nz; a++) for (let b = 0; b < XS.length - 1; b++) { const za = z0 + CH * a / nz, zb = z0 + CH * (a + 1) / nz, v = (x, z) => { const X = cx(z) + x; return [X, ground(X, z) - .03, z]; }, A = v(XS[b], za), B = v(XS[b], zb), D = v(XS[b + 1], za), E = v(XS[b + 1], zb); for (const t of [[A, B, D], [D, B, E]]) { const mx = (XS[b] + XS[b + 1]) / 2, sd = mx > 0 ? 1 : -1, f = Math.abs(mx) > 13 && Math.abs(mx) < 75 && field((za + zb) / 2, sd); c.set(f ? 0xbfa552 : Math.abs(mx) < 13 ? 0x7da548 : 0x5f8a3b); { const zm = (za + zb) / 2, A = aut(zm), Q = win(zm); if (A) c.lerp(C2.set(f ? 0xa8864a : Math.abs(mx) < 13 ? 0xa8924a : 0x9a7a3c), A); if (Q) c.lerp(C2.set(0xe3ebf2), Q); } c.offsetHSL(0, 0, (r() - .5) * .035); for (const p of t) { P.push(...p); C.push(c.r, c.g, c.b); } } }
    const q = new T.BufferGeometry(); q.setAttribute('position', new T.Float32BufferAttribute(P, 3)); q.setAttribute('color', new T.Float32BufferAttribute(C, 3)); q.computeVertexNormals(); const land = new T.Mesh(q, vm); land.receiveShadow = true; land.userData.maa = 1; g.add(land);
    const wz = win(z0 + CH / 2) > .5; strip(z0, z1, -5.6, 5.6, .01, wz ? snow : grav, g); strip(z0, z1, -HALF, HALF, .03, wz ? ice : asph, g); if (wz) { strip(z0, z1, -4.1, -3.1, .04, snow, g); strip(z0, z1, 3.1, 4.1, .04, snow, g); strip(z0, z1, -.45, .45, .042, snow, g); } strip(z0, z1, -3.72, -3.6, .045, line, g); strip(z0, z1, 3.6, 3.72, .045, line, g); for (let z = z0; z < z1; z += 10) strip(z, z + 4, -.07, .07, .045, line, g, 2);
    const L = { spruce: [], pine: [], birch: [], birchA: [], birchO: [], spruceW: [], pineW: [], birchW: [], bushW: [], crop: [], bush: [], bale: [], post: [], pole: [] };
    for (const sd of [-1, 1]) {
      for (let n = 0; n < 46; n++) { const z = z0 + r() * CH, d = 12 + Math.pow(r(), 1.25) * 105, x = cx(z) + sd * d, k = r(), s = .8 + r() * .55; if (field(z, sd) && d < 80 && r() > .02 || inSt(x, z, 4) || side(x, z) < 5.5 || open(x, z)) continue; const b = d < 24 ? k < .5 ? 'birch' : 'spruce' : k < .55 ? 'spruce' : k < .8 ? 'pine' : 'birch', t = kind(b, x, z); L[t].push([x, ground(x, z) - .1, z, s, r() * 6]); if (d < 60) cs.push({ x, z, r: .3 * s, tree: t, n: L[t].length - 1, g }); }
      for (let n = 0; n < 130; n++) { const z = z0 + r() * CH, x = cx(z) + sd * (14 + r() * 58); if (field(z, sd) && !inSt(x, z, 3) && win(z) < .4) L.crop.push([x, ground(x, z), z, .8 + r() * .5, r() * 6]); }
      for (let n = 0; n < 2; n++) { const z = z0 + r() * CH, x = cx(z) + sd * (17 + r() * 34); if (field(z, sd) && !inSt(x, z, 5) && r() < .75) { L.bale.push([x, 0, z, 1, r() * 6]); cs.push({ x, z, r: .95 }); } }
      for (let n = 0; n < 7; n++) { const z = z0 + r() * CH, x = cx(z) + sd * (9 + r() * 26); if (!inSt(x, z, 3) && side(x, z) > 4) L[fr(x, z) < win(z) ? 'bushW' : 'bush'].push([x, 0, z, .6 + r() * .8, r() * 6]); }
      for (const o of [10, 50]) { const z = z0 + o, x = cx(z) + sd * 5; if (!inSt(x - 2, z) && !(sd < 0 && S.tz != null && Math.abs(z - S.tz) < 7)) L.post.push([x, 0, z, 1, 0]); }
    }
    const wires = []; for (const o of [0, 40]) { const z = z0 + o, x = cx(z) + 10.5; L.pole.push([x, 0, z, 1, 0]); cs.push({ x, z, r: .2 }); const zn = z + 40, xn = cx(zn) + 10.5; for (const w of [-.8, 0, .8]) for (let k = 0; k < 5; k++) for (const e of [k / 5, (k + 1) / 5]) wires.push(x + w + (xn - x) * e, 8.15 - Math.sin(e * Math.PI) * .7, z + 40 * e); }
    const wg = new T.BufferGeometry(); wg.setAttribute('position', new T.Float32BufferAttribute(wires, 3)); g.add(new T.LineSegments(wg, new T.LineBasicMaterial({ color: 0x2b2a2e })));
    g.userData.L = {}; for (const k in L) g.userData.L[k] = inst(G[k], L[k], g, k != 'crop' && k != 'post');
    if (r() < .3 && i > 1) { const sd = r() < .5 ? -1 : 1, z = z0 + 40, x = cx(z) + sd * 34; if (!inSt(x, z, 14) && !(S.tz != null && Math.abs(z - S.tz) < 230)) farm(g, cs, x, z, sd, r); }
    chunks.set(i, { g, cs });
  }
  function farm(g, cs, x, z, sd, r) { // a wooden house with a tin roof, seen from the road
    const o = new T.Group(); o.position.set(x, 0, z); g.add(o); const wall = mat([0xd9b34a, 0xa8503a, 0x8fa878, 0xe8e0cc][r() * 4 | 0]); mesh(new T.BoxGeometry(7, 3.2, 9), wall, 0, 1.6, 0, o); const s = new T.Shape(); s.moveTo(-4, 0); s.lineTo(4, 0); s.lineTo(0, 3); const rf = mesh(new T.ExtrudeGeometry(s, { depth: 9.8, bevelEnabled: false }).translate(0, 0, -4.9), mat(0x5a4a48), 0, 3.2, 0, o); rf.receiveShadow = true; mesh(new T.BoxGeometry(.7, 1.6, .7), M.red, .8, 5.6, 1.5, o);
    for (const a of [-2.8, 0, 2.8]) { mesh(new T.BoxGeometry(.06, 1.2, 1.1), M.white, -sd * 3.52, 1.8, a, o); mesh(new T.BoxGeometry(.08, 1, .9), mat(0xffe2a0), -sd * 3.52, 1.8, a, o); } mesh(new T.BoxGeometry(3, 2.4, 4), M.log, -sd * -.5, 1.2, 9.5, o); bake(o); cs.push({ x, z: z - 2.5, r: 4 }, { x, z: z + 2.5, r: 4 }, { x: x + sd * .5, z: z + 9.5, r: 2.2 });
  }
  function drop(i) { const c = chunks.get(i); scene.remove(c.g); c.g.traverse(o => { if (o.isInstancedMesh) o.dispose(); else if (o.isMesh || o.isLineSegments) o.geometry.dispose(); }); chunks.delete(i); }
  const list = []; // circles near the player
  function update(z, all) { const a = Math.floor(z / CH), lo = a - (win(z) > .5 ? 3 : 2); let made = 0; for (let i = lo; i <= a + 4; i++) if (!chunks.has(i) && (all || made++ < 1)) makeChunk(i); for (const i of [...chunks.keys()]) if (i < lo || i > a + 4) drop(i); list.length = 0; for (let i = a - 1; i <= a + 1; i++) { const c = chunks.get(i); if (c) list.push(...c.cs); } list.push(...circles); for (const q of segs) { const n = Math.abs(q.x - S.fx); q.g.visible = n < 270 && Math.abs(z - S.tz) < 330; if (n < 90 && q.g.visible) list.push(...q.cs); } if (st) st.visible = Math.abs(z - S.zs) < 420; }
  function fell(c) { const k = c.g.userData.L[c.tree]; O.position.set(0, -50, 0); O.scale.setScalar(.01); O.updateMatrix(); k.setMatrixAt(c.n, O.matrix); k.instanceMatrix.needsUpdate = true; c.r = 0; c.x = 1e6; } // take one tree away
  function reset() { st = null; for (const i of [...chunks.keys()]) drop(i); S.zs = S.tz = S.au = S.wi = null; for (const q of segs) { scene.remove(q.g); q.g.traverse(o => { if (o.isInstancedMesh) o.dispose(); else if (o.isMesh) o.geometry.dispose(); }); } segs.length = 0; circles.length = boxes.length = surfaces.length = 0; for (const o of placed) scene.remove(o); placed.length = 0; }

  // ---------- the forest road to Võru saun: one lane, winding, deep snow and a thick forest right beside it
  const segs = [];
  function turn(z, au, wi) {
    S.au = au; S.wi = wi; S.tz = null; S.tx = cx0(z); S.tz = z; const X = S.tx, r = hash(4242), at = (d, o) => { const k = swk(d), n = Math.hypot(1, k); return [X - d + o * k / n, z + sw(d) + o / n]; };
    for (let d0 = 4; d0 < SL + 60; d0 += 84) {
      const g = new T.Group(), cs = [], L = { spruceW: [], pineW: [], birchW: [], bushW: [] }; scene.add(g);
      const rib = (a, b, ya, yb, m) => { const P = []; for (let d = d0; d < Math.min(d0 + 84, SL); d += 3) { const e = d + 3, f = q => q < 16 ? 1 + (16 - q) * .09 : 1, [p, q, s, t] = [at(d, a * f(d)), at(d, b * f(d)), at(e, a * f(e)), at(e, b * f(e))]; P.push(p[0], ya, p[1], s[0], ya, s[1], q[0], yb, q[1], q[0], yb, q[1], s[0], ya, s[1], t[0], yb, t[1]); } const q = new T.BufferGeometry(); q.setAttribute('position', new T.Float32BufferAttribute(P, 3)); q.computeVertexNormals(); const k = new T.Mesh(q, m); k.receiveShadow = true; g.add(k); return k; };
      if (d0 < SL) { rib(-1.95, 1.95, .02, .02, rut); rib(-.32, .32, .035, .035, snow); if (d0 > 5) for (const s of [-1, 1]) { const A = [[1.9, .02], [2.5, .34], [3.3, .3], [4.4, -.02]]; for (let i = 0; i < 3; i++) s > 0 ? rib(A[i][0], A[i + 1][0], A[i][1], A[i + 1][1], snow) : rib(-A[i + 1][0], -A[i][0], A[i + 1][1], A[i][1], snow); } }
      for (let d = Math.max(d0, 13); d < d0 + 84; d += 2.5) for (const s of [-1, 1]) for (const [a, w] of [[4.4, 2.6], [7.5, 5], [14, 13], [28, 20]]) { if (a > 20 && r() < .35) { continue; } const [x, y] = d < SL ? at(d + r() * 2.5, s * (a + r() * w)) : [X - d - r() * 2.5, z + sw(SL) + s * r() * 48]; if (side(x, y) < 4 || X - x < 13 || open(x, y)) continue; const k = r(), t = k < .72 ? 'spruceW' : k < .85 ? 'pineW' : 'birchW', q = .75 + r() * .6; L[t].push([x, -.1, y, q, r() * 6]); if (a < 20) cs.push({ x, z: y, r: .3 * q, tree: t, n: L[t].length - 1, g }); }
      for (let n = 0; n < 26; n++) { const [x, y] = at(d0 + r() * 84, (r() < .5 ? -1 : 1) * (4.4 + r() * 12)); if (side(x, y) > 4 && X - x > 13) L.bushW.push([x, 0, y, .5 + r() * .9, r() * 6]); }
      g.userData.L = {}; for (const k in L) g.userData.L[k] = inst(G[k], L[k], g); segs.push({ g, cs, x: X - d0 - 42 });
    }
    const pl = mesh(new T.PlaneGeometry(1100, 620).rotateX(-Math.PI / 2), snow, X - 700, -.09, z); pl.castShadow = false; pl.receiveShadow = true; placed.push(pl);
    { const [x, y] = at(SL - 22, 0), k = new T.Mesh(G.spruceW, vf); k.position.set(x - 1, .5, y - 5); k.rotation.set(1.5, .15, 0); k.scale.setScalar(1.25); k.castShadow = true; scene.add(k); placed.push(k); } // a fallen spruce closes the road for now
    const o = new T.Group(), m = label(640, 200, g => { g.fillStyle = '#6b4526'; g.fillRect(0, 0, 640, 200); g.fillStyle = '#7d5432'; for (let i = 0; i < 4; i++) g.fillRect(0, i * 50 + 4, 640, 40); g.fillStyle = '#fff3d0'; g.font = '92px "Lilita One",sans-serif'; g.fillText('VÕRU SAUN', 265, 134, 450); g.beginPath(); g.moveTo(510, 82); g.lineTo(560, 82); g.lineTo(560, 50); g.lineTo(624, 100); g.lineTo(560, 150); g.lineTo(560, 118); g.lineTo(510, 118); g.fill(); });
    mesh(new T.PlaneGeometry(4.2, 1.31).rotateY(Math.PI), m, 0, 2.3, -.07, o); mesh(new T.BoxGeometry(4.2, 1.31, .1), M.wood, 0, 2.3, 0, o); mesh(new T.BoxGeometry(4.4, .16, .34), snow, 0, 3.02, 0, o); for (const s of [-1, 1]) { mesh(cyl(.09, .1, 3, 7), M.wood, s * 1.6, 1.5, .1, o); circles.push({ x: X - 8.4 + s * 1.6, z: z - 9, r: .12 }); } o.position.set(X - 8.4, 0, z - 9); bake(o); scene.add(o); placed.push(o);
    // snowed in until Kalevipoeg has carried the car back: a drift across the forest road and snow on the sign
    const h = new T.Group(); hang = { h, c: [] }; for (let i = -4; i <= 4; i++) { const [x, y] = at(27, i * 1.35), k = mesh(new T.IcosahedronGeometry(1.25, 1), snow, x, .1, y, h); k.scale.y = .95 + (i * i % 3) * .12; const c = { x, z: y, r: 1 }; circles.push(c); hang.c.push(c); }
    mesh(new T.BoxGeometry(4.1, 1.24, .1), snow, X - 8.4, 2.3, z - 9.12, h); scene.add(h); placed.push(h);
  }
  let hang = null; const lahti = on => { if (hang && hang.h.visible == on) { hang.h.visible = !on; for (const c of hang.c) c.r = on ? -9 : 1; } };

  // ---------- signs
  const placed = []; let st = null;
  function label(w, h, draw, font = '40px "Lilita One"') { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'), t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; const d = () => { g.textAlign = 'center'; draw(g); t.needsUpdate = true; }; d(); document.fonts.load(font, 'ÄÜ').then(d, () => {}); return new T.MeshLambertMaterial({ map: t, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: .25 }); }
  function sign(z, rows, col = '#1c5fae') { // big road sign on the right verge, facing the driver
    const o = new T.Group(), m = label(512, 256, g => { g.fillStyle = col; g.fillRect(0, 0, 512, 256); g.strokeStyle = '#fff'; g.lineWidth = 9; g.strokeRect(12, 12, 488, 232); g.fillStyle = '#fff'; g.font = '86px "Lilita One",sans-serif'; if (rows.length == 1) g.fillText(rows[0], 256, 158); else { g.fillText(rows[0], 256, 112); g.fillText(rows[1], 256, 212); } });
    const x = cx(z) - 8.2; mesh(new T.PlaneGeometry(4.4, 2.2).rotateY(Math.PI), m, 0, 3.1, -.06, o); mesh(new T.BoxGeometry(4.4, 2.2, .06), M.grey, 0, 3.1, 0, o); for (const s of [-1, 1]) { mesh(cyl(.06, .06, 4.1, 7), M.grey, s * 1.5, 2.05, .08, o); circles.push({ x: x + s * 1.5, z, r: .1 }); } o.position.set(x, 0, z); o.rotation.y = Math.atan(slope(z)); bake(o); scene.add(o); placed.push(o); return o;
  }

  // ---------- Statoil. Local x runs away from the road (to the right), local z along it.
  function station(z) {
    S.x = 0; S.zs = null; S.x = base(z) * (1 - start(z)); S.zs = z; const X = S.x, o = new T.Group(); o.position.set(X, 0, z); scene.add(o); placed.push(o); st = o;
    const bx = (x0, y0, z0, x1, y1, z1, m, solid = true) => { const k = new T.Mesh(new T.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), m); k.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); k.castShadow = k.receiveShadow = true; o.add(k); if (solid) boxes.push({ x0: X + x0, y0, z0: z + z0, x1: X + x1, y1, z1: z + z1 }); return k; };
    const disc = (x, q, r) => circles.push({ x: X + x, z: z + q, r }), pl = (w, h, m, x, y, q, ry) => { const k = mesh(new T.PlaneGeometry(w, h), m, x, y, q, o); k.rotation.y = ry; k.castShadow = false; keep(k); return k; };
    const wh = mat(0xeef0f2), bl = mat(0x1c4a9c), or = mat(0xf07c1e), dk = M.dark, gy = mat(0x9da2a8), gl = new T.MeshLambertMaterial({ color: 0xa8d4e8, transparent: true, opacity: .28, depthWrite: false, side: T.DoubleSide });
    const text = (t, w = 512, h = 128, bg = '#1c4a9c', fg = '#fff', fs = 104) => label(w, h, g => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = fg; g.font = `${fs}px "Lilita One",sans-serif`; g.fillText(t, w / 2, h / 2 + fs * .36); });
    // forecourt
    const slab = mesh(new T.PlaneGeometry(46, 78).rotateX(-Math.PI / 2), asph, -27.3, .02, 0, o); slab.receiveShadow = true; slab.castShadow = false; for (let i = 0; i < 6; i++) { const k = mesh(new T.PlaneGeometry(5, .12).rotateX(-Math.PI / 2), line, -25.3, .04, 12 + i * 3 - 27.2 - 0, o); k.castShadow = false; }
    // canopy and pumps
    bx(-22, 4.9, -10, -10, 5.7, 10, wh); bx(-22.1, 5.1, -10.1, -9.9, 5.35, 10.1, or, false); for (const q of [-7, 7]) { bx(-16.25, 0, q - .25, -15.75, 4.9, q + .25, wh); }
    for (const q of [-4, 4]) { bx(-16.7, 0, q - 1.7, -15.3, .15, q + 1.7, gy, false); for (const s of [-.8, .8]) { bx(-16.4, .1, q + s - .35, -15.6, 1.9, q + s + .35, s < 0 ? bl : or); pl(.5, .35, text('95', 128, 96, '#10141c', '#9fe07a', 70), -15.59, 1.45, q + s, Math.PI / 2); } }
    pl(9, 1.5, text('STATOIL', 768, 128, '#1c4a9c', '#fff', 110), -9.88, 5.3, 0, Math.PI / 2); for (const s of [-1, 1]) pl(8, 1.4, text('STATOIL', 768, 128, '#1c4a9c', '#fff', 110), -16, 5.3, s * 10.12, s > 0 ? 0 : Math.PI);
    // price pole by the road
    bx(-10.8, 0, -29.7, -10.4, 8, -29.3, gy); bx(-8, 0, -29.7, -7.6, 8, -29.3, gy); bx(-11.1, 3, -29.75, -7.3, 8.2, -29.25, bl);
    { const pr = label(256, 360, g => { g.fillStyle = '#1c4a9c'; g.fillRect(0, 0, 256, 360); g.fillStyle = '#f07c1e'; g.beginPath(); g.moveTo(128, 12); g.quadraticCurveTo(178, 74, 128, 92); g.quadraticCurveTo(78, 74, 128, 12); g.fill(); g.fillStyle = '#fff'; g.font = '54px "Lilita One",sans-serif'; g.fillText('STATOIL', 128, 148); g.fillStyle = '#ffd23f'; g.font = '50px "Lilita One",sans-serif'; g.fillText('95   69.69', 128, 216); g.fillText('D   42.00', 128, 274); g.fillText('ÕLU   2 €', 128, 332); }); const a = new T.Group(); a.position.set(-9.2, 5.6, -29.5); o.add(a); for (const s of [0, 1]) { const k = mesh(new T.PlaneGeometry(3.7, 5.1), pr, 0, 0, s ? .27 : -.27, a); k.rotation.y = s ? 0 : Math.PI; } }
    // shop: x -40..-28, z -9..9, door in the front wall
    const F = -28, B = -40, H = 3.6; bx(B, 0, -9, F, .06, 9, mat(0xd8d4c8), false); surfaces.push({ x0: X + B, x1: X + F, z0: z - 9, z1: z + 9, y: () => .06 }); bx(B - .2, 0, -9.2, B, H, 9.2, wh); bx(B, 0, -9.2, F, H, -9, wh); bx(B, 0, 9, F, H, 9.2, wh); bx(B - .4, H, -9.4, F + .4, H + .35, 9.4, dk); mesh(new T.PlaneGeometry(11.9, 18), new T.MeshBasicMaterial({ color: 0xe6e3d8 }), (F + B) / 2, H - .02, 0, o).rotation.x = Math.PI / 2; bx(F + .1, H - .1, -9.45, F + .55, H + .9, 9.45, bl, false); pl(8, 1, text('STATOIL', 768, 96, '#1c4a9c', '#fff', 84), F + .57, H + .42, 0, Math.PI / 2);
    for (const [a, b] of [[-9, -1.4], [1.4, 9]]) { bx(F - .1, 0, a, F + .1, .7, b, bl); const k = bx(F - .04, .7, a, F + .04, H - .1, b, gl); k.castShadow = false; keep(k); for (let q = a; q <= b + .01; q += (b - a) / 3) bx(F - .08, .7, Math.min(b - .1, q), F + .08, H - .1, Math.min(b, q + .1), wh, false); } bx(F - .1, 2.6, -1.4, F + .1, H, 1.4, wh);
    const doors = [-1, 1].map(s => { const d = mesh(new T.BoxGeometry(.05, 2.5, 1.36), gl, F, 1.3, s * .7, o); d.castShadow = false; keep(d); return d; });
    bx(-33.5, 0, 4.6, -32.7, 1.05, 8.4, or); bx(-33.6, 1.05, 4.5, -32.6, 1.12, 8.5, wh, false); bx(-33.4, 1.12, 5.6, -32.9, 1.5, 6.2, dk, false); pl(2.4, .5, text('KASSA', 320, 72, '#f07c1e', '#fff', 60), -32.69, .6, 6.5, Math.PI / 2); pl(4.6, .7, text('Laudur 5   õlu 2   monsu 3   longero 3', 1024, 156, '#10141c', '#ffd23f', 62), -39.98, 2.9, 6.5, Math.PI / 2);
    for (const q of [-6.6, -3.4]) { bx(-37, 0, q - .4, -31, 1.7, q + .4, gy); for (let i = 0; i < 26; i++) mesh(new T.BoxGeometry(.32, .3, .2), mat([0xe0452f, 0xf3c22b, 0x3f8f45, 0x1f6fc4, 0xf2951f, 0xf3f1ea][i * 7 % 6]), -36.7 + (i % 13) * .45, i < 13 ? .75 : 1.35, q + .42, o); }
    bx(-39.9, 0, -8.6, -39.1, 2.7, 3, wh); const cool = pl(11.2, 2.3, new T.MeshBasicMaterial({ color: 0xdff2ff }), -39.08, 1.35, -2.8, Math.PI / 2);
    ['beer', 'longero', 'laua', 'monster'].forEach((k, n) => { const M4 = []; for (let i = 0; i < 4; i++) for (let q = 0; q < 4; q++) { O.position.set(-39, .3 + i * .55, -8 + (n * 4 + q) * .7); O.rotation.set(0, Math.PI / 2, 0); O.scale.setScalar(1.7); O.updateMatrix(); M4.push(O.matrix.clone()); } Drinks.P[k].updateMatrixWorld(true); Drinks.P[k].traverse(c => { if (!c.isMesh) return; const im = new T.InstancedMesh(c.geometry, c.material, 16); M4.forEach((m, i) => im.setMatrixAt(i, m.clone().multiply(c.matrixWorld))); im.renderOrder = c.renderOrder; o.add(im); }); });
    const lamp = new T.PointLight(0xfff4dc, 7, 17, 1); lamp.position.set(X - 34, 3.2, z); scene.add(lamp); placed.push(lamp);
    // car wash, open on both ends towards the road
    bx(-38, 0, 18, -28, 4, 18.25, wh); bx(-38, 0, 24.75, -28, 4, 25, wh); bx(-38.2, 4, 17.8, -27.8, 4.4, 25.2, bl); pl(5.4, .8, text('AUTOPESU', 512, 80, '#f07c1e', '#fff', 68), -27.78, 3.5, 21.5, Math.PI / 2); for (const q of [19.3, 23.7]) { mesh(cyl(.55, .55, 3, 10), mat(0xd8402f), -33, 1.6, q, o); disc(-33, q, .5); }
    // toilet, bins, gas cage, tyres, truck
    bx(-39.6, 0, -15.2, -36.6, 2.6, -15, M.log); bx(-39.6, 0, -18, -36.6, 2.6, -17.8, M.log); bx(-39.8, 0, -18, -39.6, 2.6, -15, M.log); bx(-39.9, 2.6, -18.1, -36.4, 2.75, -14.9, dk); pl(1, .5, text('WC', 160, 80, '#f3f1ea', '#222', 66), -37.4, 2.1, -14.98, 0); mesh(cyl(.25, .2, .45, 10), M.white, -39, .25, -16.4, o); disc(-39, -16.4, .28);
    for (const [q, m] of [[-22.6, 0x3f7a45], [-20.8, 0x2f5f9a]]) { bx(-39.2, .1, q - .75, -37.8, 1.5, q + .75, mat(m)); bx(-39.25, 1.5, q - .8, -37.75, 1.62, q + .8, dk, false); }
    bx(-27.5, 0, 10.2, -26.3, 1.7, 12.6, new T.MeshLambertMaterial({ color: 0xb9c0c5, wireframe: true })); for (let i = 0; i < 6; i++) mesh(cyl(.2, .2, 1.1, 9), mat(0xe8b52f), -27.2 + (i % 2) * .6, .6, 10.6 + (i >> 1) * .75, o);
    for (let i = 0; i < 4; i++) mesh(new T.TorusGeometry(.32, .14, 7, 12).rotateX(Math.PI / 2), M.black, -22, .16 + i * .27, 28.6, o); for (let i = 0; i < 2; i++) mesh(new T.TorusGeometry(.32, .14, 7, 12).rotateX(Math.PI / 2), M.black, -22.9, .16 + i * .27, 28.2, o); disc(-22, 28.6, .5); disc(-22.9, 28.2, .5);
    bx(-20.4, .7, -36, -17.9, 3.7, -25, mat(0xe8e4d8)); bx(-20.3, .5, -24.8, -18, 3, -22.4, M.red); bx(-20.1, 1.7, -22.42, -18.2, 2.7, -22.36, dk, false); for (const s of [-20.2, -18.1]) for (const q of [-34.5, -33.4, -26.4, -23.5]) mesh(cyl(.5, .5, .35, 14).rotateZ(Math.PI / 2), M.black, s, .5, q, o); boxes.push({ x0: X - 20.4, x1: X - 17.9, y0: 0, y1: .7, z0: z - 36, z1: z - 22.4 }); for (const s of [0, 1]) pl(8, 1.4, text('ÕLU VEDU', 768, 128, '#e8e4d8', '#a3271f', 104), s ? -17.88 : -20.42, 2.3, -30.5, s ? Math.PI / 2 : -Math.PI / 2);
    // shopping baskets: a stack on a stand straight ahead of the door, with a sign
    { const o0 = o.children.length, b0 = boxes.length;
    bx(-31, 0, 1.9, -30.2, .5, 2.7, bl); for (let i = 0; i < 5; i++) { const y = .52 + i * .1, rd = mat(i % 2 ? 0xc22b24 : 0xe23a30); bx(-30.92, y, 2, -30.28, y + .03, 2.6, rd, false); for (const [x0, z0, x1, z1] of [[-30.95, 1.97, -30.92, 2.63], [-30.28, 1.97, -30.25, 2.63], [-30.95, 1.97, -30.25, 2], [-30.95, 2.6, -30.25, 2.63]]) bx(x0, y, z0, x1, y + .24, z1, rd, false); } { const h = mesh(new T.TorusGeometry(.3, .02, 5, 14, Math.PI), dk, -30.6, 1.15, 2.3, o); h.rotation.y = .3; }
    bx(-30.64, 0, 2.72, -30.56, 2.5, 2.8, gy, false); bx(-30.63, 1.95, 1.5, -30.57, 2.55, 3.1, or, false); for (const s of [-1, 1]) pl(1.6, .56, text('POEKORVID', 512, 180, '#f07c1e', '#fff', 90), -30.6 + s * .04, 2.25, 2.3, s * Math.PI / 2);
      for (const k of o.children.slice(o0)) { k.position.x += -2.4; k.position.z += -1.7; } for (const k of boxes.slice(b0)) { k.x0 += -2.4; k.x1 += -2.4; k.z0 += -1.7; k.z1 += -1.7; } }
    bake(o); // baked after everything static is in
    return { o, z, x: X, doors, at: (x, y, q) => new T.Vector3(X + x, y, z + q), till: new T.Vector3(X - 32.3, .06, z + 6.5), clerk: new T.Vector3(X - 34.4, .06, z + 6.5), baskets: new T.Vector3(X - 33, .06, z + .6), park: new T.Vector3(X - 23.5, 0, z + 1) };
  }

  // ---------- police car
  for (const k in Drinks.P) bake(Drinks.P[k]);
  function politsei(col) { // with a colour: an ordinary car
    const o = new T.Group(), wh = mat(col ?? 0xf2f4f6), dk = mat(0x24272b), gl = new T.MeshLambertMaterial({ color: 0x33434f, transparent: true, opacity: .45, depthWrite: false, side: T.DoubleSide });
    const ex = (pts, w, m) => { const s = new T.Shape(); pts.forEach(([z, y], i) => i ? s.lineTo(z, y) : s.moveTo(z, y)); return mesh(new T.ExtrudeGeometry(s, { depth: w, bevelEnabled: false }).translate(0, 0, -w / 2).rotateY(-Math.PI / 2), m, 0, 0, 0, o); }, bx = (w, h, d, m, x, y, z) => mesh(new T.BoxGeometry(w, h, d), m, x, y, z, o);
    ex([[-2.2, .34], [2.12, .32], [2.27, .5], [2.2, .78], [1.1, .98], [-1.5, 1.02], [-2.2, .95]], 1.74, wh); bx(1.76, .1, 4.2, dk, 0, .32, 0); ex([[1.1, .98], [.3, 1.58], [-1.1, 1.58], [-1.8, 1]], 1.46, gl).castShadow = false; ex([[.36, 1.56], [.1, 1.63], [-1, 1.63], [-1.2, 1.56]], 1.5, wh); for (const s of [-1, 1]) for (const z of [.72, -.35, -1.45]) { const k = bx(.06, .62, .08, wh, s * .72, 1.28, z); k.rotation.x = z > .5 ? -.92 : z < -1 ? .85 : 0; }
    if (col === undefined) { const lb = label(512, 96, g => { g.fillStyle = '#1f4fa8'; g.fillRect(0, 0, 512, 96); g.fillStyle = '#fff'; g.font = '72px "Lilita One",sans-serif'; g.fillText('POLITSEI', 256, 74); }); for (const s of [-1, 1]) { const k = mesh(new T.PlaneGeometry(2.3, .36), lb, s * .885, .72, -.1, o); k.rotation.y = s * Math.PI / 2; } { const k = mesh(new T.PlaneGeometry(1.1, .22), lb, 0, .7, 2.26, o); k.rotation.x = -.05; } }
    for (const s of [-1, 1]) { bx(.4, .16, .1, mat(0xfff8dc), s * .62, .7, 2.2); bx(.34, .16, .08, mat(0xc0262a), s * .62, .8, -2.2); }
    const wheels = [[.8, 1.38], [-.8, 1.38], [.8, -1.35], [-.8, -1.35]].map(([x, z]) => { const w = mesh(cyl(.34, .34, .2, 16).rotateZ(Math.PI / 2), M.black, x, .34, z, o); mesh(cyl(.2, .2, .21, 10).rotateZ(Math.PI / 2), M.grey, 0, 0, 0, w); return w; });
    if (col !== undefined) { bake(o); return { g: o, wheels }; } const lamps = [[-.3, 0x2a5cff], [.3, 0xff2a2a]].map(([x, c]) => keep(mesh(new T.BoxGeometry(.5, .16, .24), new T.MeshBasicMaterial({ color: c }), x, 1.72, -.3, o))), li = new T.PointLight(0x3a6cff, 0, 16, 1.5); li.position.y = 2.4; scene.add(li); bake(o); return { g: o, wheels, lamps, li };
  }

  // ---------- sky and light: an early summer morning
  const sky = new T.Mesh(new T.SphereGeometry(240, 20, 12), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false, uniforms: { a: { value: new T.Color() }, b: { value: new T.Color() } }, vertexShader: 'varying float h;void main(){h=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform vec3 a,b;varying float h;void main(){gl_FragColor=vec4(mix(b,a,smoothstep(-.02,.45,h)),1.);\n#include <colorspace_fragment>\n}' })); scene.add(sky);
  sky.material.uniforms.a.value.set(0x5fa0dd); sky.material.uniforms.b.value.set(0xffdcae); sky.scale.setScalar(1.15); sky.frustumCulled = false; scene.fog = new T.Fog(0xf3dcb8, 90, 290);
  const hemi = new T.HemisphereLight(0xe4efff, 0x7c8450, 1.7), sun = new T.DirectionalLight(0xffe6bd, 2.3); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -26, right: 26, top: 26, bottom: -26, near: 1, far: 120 }); sun.shadow.bias = -.0012; sun.shadow.normalBias = .04; scene.add(hemi, sun, sun.target);
  const lc = (a, b, c, d, e) => a.set(b).lerp(C2.set(c), d).lerp(C2.set(e[0]), e[1]);
  // leaves in autumn, snow in winter, always around the camera
  const NF = 520, fall = new T.Points(new T.BufferGeometry(), new T.PointsMaterial({ color: 0xffffff, size: .1, transparent: true, opacity: .9, depthWrite: false })), FP = new Float32Array(NF * 3); for (let i = 0; i < NF * 3; i++) FP[i] = rnd() * 44; fall.geometry.setAttribute('position', new T.BufferAttribute(FP, 3)); fall.frustumCulled = false; fall.visible = false; scene.add(fall);
  function weather(f, dt, t) {
    const w = win(f.z), a = aut(f.z) * (1 - w), n = Math.max(w, a * .16); fall.visible = n > .02; if (!fall.visible) return; fall.geometry.setDrawRange(0, NF * n | 0); fall.material.color.set(w > .4 ? 0xffffff : 0xdf9130); fall.material.size = w > .4 ? .1 : .2; const x0 = f.x - 22, y0 = f.y - 5, z0 = f.z - 22, wr = (v, o, l) => ((v - o) % l + l) % l + o;
    for (let i = 0; i < NF * n; i++) { const j = i * 3; FP[j] = wr(FP[j] + Math.sin(t + i) * dt * .8, x0, 44); FP[j + 1] = wr(FP[j + 1] - dt * (1.5 + i % 5 * .25), y0, 20); FP[j + 2] = wr(FP[j + 2] + Math.cos(t * .8 + i) * dt * .8, z0, 44); } fall.geometry.attributes.position.needsUpdate = true;
  }
  function light(f) { S.fx = f.x; const A = aut(f.z), Q = win(f.z), u = sky.material.uniforms; lc(u.a.value, 0x5fa0dd, 0x7f9dbb, A, [0x93a9be, Q]); lc(u.b.value, 0xffdcae, 0xf3cf9c, A, [0xe3eaf0, Q]); lc(scene.fog.color, 0xf3dcb8, 0xe9cda0, A, [0xdde6ed, Q]); scene.fog.near = 90 - 45 * Q; scene.fog.far = 290 - 70 * Q; lc(hemi.groundColor, 0x7c8450, 0x8a7848, A, [0xa9b4c0, Q]); hemi.intensity = 1.7 - .25 * Q; lc(sun.color, 0xffe6bd, 0xffd49a, A, [0xf2f4ff, Q]); sun.intensity = 2.3 - .9 * Q;
    sun.position.set(f.x + 26, f.y + 34, f.z - 18); sun.target.position.copy(f); sky.position.set(f.x, 0, f.z); }
  return { lahti, bake, keep, scene, boxes, circles, near: list, surfaces, ground, mat, M, mesh, cyl, label, cx, slope, side, sideD, hold, turn, win, aut, jaamas: inSt, weather, get tz() { return S.tz; }, get tx() { return S.tx; }, GOAL, get goal() { return [S.tx - GOAL, S.tz + sw(GOAL)]; }, toGoal: (x, z) => { const d = sideD(x, z); return d > 0 ? Math.max(0, ARC[GOAL] - ARC[Math.min(SL, Math.round(d))]) : 1000 + Math.hypot(S.tx - x, S.tz - z); }, sideAt: d => [S.tx - d, S.tz + sw(d), Math.atan2(-1, swk(d))], update, reset, fell, field, sign, station, politsei, light, HALF, get zs() { return S.zs; } };
})();
