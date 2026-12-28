// The sheep of level 1 and the big dog of level 3 with real wool and hair. The game's own groups (people.js sheep(), koer.js) carry them: g.userData.loom = { liik, b, h, saba, jalad, hex } tells which is which.
// A body is melted from balls and pipes (mudel.js), one skin over the game's joints; the hair is the same skin drawn again and again, each time a little further out. One draw for an animal.
(() => {
  const T = THREE, I = window.ILUS, P = I.pinnad, M = I.mudel, V = (x, y, z) => new T.Vector3(x, y, z), sm = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); }, O = P.osad.loomad = {}, C = h => new T.Color(h);
  const nr = (x, y, z) => { const q = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return q - Math.floor(q); }, myra = (x, y, z) => { const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z), s = t => t * t * (3 - 2 * t), a = s(x - X), b = s(y - Y), c = s(z - Z), l = (p, q, t) => p + (q - p) * t; return l(l(l(nr(X, Y, Z), nr(X + 1, Y, Z), a), l(nr(X, Y + 1, Z), nr(X + 1, Y + 1, Z), a), b), l(l(nr(X, Y, Z + 1), nr(X + 1, Y, Z + 1), a), l(nr(X, Y + 1, Z + 1), nr(X + 1, Y + 1, Z + 1), a), b), c); };

  // ---------- the animals: parts in the space of g at rest. x: l length of the hair, r roughness, k how far it melts, j joint, s which way it is combed, m lumps
  const E = new T.Matrix4(), kera = (c, r, hex, x) => M.kera(E, c, r, C(hex), 0, { k: .05, l: 0, r: .8, j: 0, s: [0, -.5, -1], m: 0, ...x, v: C(hex) }), toru = (a, b, r0, r1, hex, x) => M.kapsel(E, a, b, r0, r1, C(hex), 0, { k: .05, l: 0, r: .8, j: 0, s: [0, -.5, -1], m: 0, ...x, v: C(hex) });
  const LIIK = {
    // joints: 0 body, 1 head, 2..5 legs
    lammas() {
      const W = 0xffffff, D = 0x2c211d, SORG = 0x14100e, w = { l: .034, r: .96, m: .016, s: [0, -1, 0], k: .07 }, l = [];
      l.push(kera([0, .645, -.01], [.262, .262, .40], W, w), kera([0, .655, .25], [.215, .235, .20], W, w), kera([0, .655, -.27], [.24, .245, .20], W, w), kera([0, .83, .0], [.13, .08, .30], W, w), toru([0, .70, .30], [0, .845, .40], .15, .115, W, w), kera([0, .90, .405], [.088, .072, .085], W, { ...w, j: 1, k: .05 }), toru([0, .74, -.43], [0, .53, -.485], .048, .034, W, { ...w, k: .04 }));
      l.push(toru([0, .845, .43], [0, .775, .635], .083, .052, D, { j: 1, k: .03, l: .005, s: [0, -.4, 1] }), kera([0, .757, .672], [.05, .043, .048], D, { j: 1, k: .035, l: .003 }), kera([0, .735, .60], [.044, .034, .085], D, { j: 1, k: .03, l: .004 }));
      for (const s of [-1, 1]) {
        l.push(kera([s * .05, .853, .53], [.026, .024, .04], D, { j: 1, k: .03, l: .004 }), kera([s * .142, .855, .455], [.088, .017, .04], D, { j: 1, k: .02, l: .006, rot: [.15, s * .25, -s * .32], s: [s, -.3, 0] }));
        l.push(toru([s * .135, .56, .27], [s * .14, .37, .27], .088, .056, W, { ...w, j: s < 0 ? 2 : 3, k: .06 }), toru([s * .135, .58, -.27], [s * .14, .37, -.28], .102, .056, W, { ...w, j: s < 0 ? 4 : 5, k: .06 }));
        for (const [z, j] of [[.27, 2], [-.27, 4]]) { const J = j + (s > 0), x = s * .14, b = z < 0 ? -.02 : .006; l.push(toru([x, .42, z], [x, .23, z + b], .036, .027, D, { j: J, k: .03, l: .005, s: [0, -1, 0] }), toru([x, .23, z + b], [x, .06, z + .004], .0265, .0235, D, { j: J, k: .02, l: .004, s: [0, -1, 0] }), kera([x, .235, z + b], [.031, .036, .033], D, { j: J, k: .02, l: .004, s: [0, -1, 0] })); }
      }
      return { osad: l, luud: [[0, 0, 0], [0, .82, .44], [-.14, .45, .27], [.14, .45, .27], [-.14, .45, -.27], [.14, .45, -.27]], pallid: [-1, 1].flatMap(s => [[[s * .019, .764, .7135], [.011, .0065, .008], 0x0a0707, .5, 1], ...[[.27, 2, .004], [-.27, 4, .004]].flatMap(([z, j, b]) => [-1, 1].map(t => [[s * .14 + t * .0125, .022, z + b + .012], [.0165, .025, .031], SORG, .4, j + (s > 0)]))]), silmad: [[.0605, .845, .553], .0165, 0x9a7430, 1, 1], kihar: 1, pall: [.62, 1.0] };
    },
    // joints: 0 body, 1 head, 2 tail, 3..6 legs
    koer() {
      const B = 0xa9662f, L = 0xf3e9d8, D = 0x4a2e1c, N = 0x0d0b0b, k = { l: .062, r: .82, k: .08, s: [0, -.55, -1] }, l = [];
      l.push(kera([0, .665, -.12], [.265, .265, .42], B, k), kera([0, .71, .22], [.275, .285, .26], B, k), kera([0, .69, -.38], [.25, .25, .20], B, k), kera([0, .63, .40], [.205, .25, .165], L, { ...k, l: .07, s: [0, -1, -.1] }), kera([0, .50, .16], [.18, .12, .26], L, { ...k, s: [0, -.4, -1] }), toru([0, .76, .34], [0, .96, .48], .215, .17, B, { ...k, l: .065, k: .06 }));
      const h = { j: 1, l: .03, k: .045, r: .82, s: [0, .05, -1] };
      l.push(kera([0, 1.045, .515], [.178, .168, .18], B, h), kera([0, 1.10, .585], [.115, .10, .11], B, { ...h, l: .018 }), kera([0, 1.13, .625], [.034, .09, .055], L, { ...h, k: .025, l: .016 }), toru([0, .995, .62], [0, .97, .775], .098, .068, L, { ...h, l: .014, k: .04 }), kera([0, .955, .79], [.062, .05, .05], L, { ...h, l: .008, k: .03 }), toru([0, .915, .60], [0, .895, .765], .066, .038, L, { ...h, l: .014, k: .02, s: [0, -.6, -1] }));
            for (const s of [-1, 1]) {
        l.push(kera([s * .108, .955, .56], [.09, .10, .10], B, { ...h, l: .04 }), kera([s * .06, 1.105, .655], [.04, .024, .03], B, { ...h, l: .01, k: .025 }), kera([s * .084, 1.079, .672], [.036, .029, .02], D, { ...h, l: .0035, k: .012, s: [s, .1, -.4] }));
        l.push(kera([s * .188, 1.06, .475], [.034, .115, .075], D, { ...h, k: .03, l: .038, rot: [.12, 0, s * .26], s: [s * .2, -1, -.1] }), kera([s * .165, 1.12, .485], [.05, .045, .06], D, { ...h, k: .035, l: .025 }));
        for (const [z, j, tagumine] of [[.3, 3, 0], [-.36, 5, 1]]) { const J = j + (s > 0), x = s * .17, q = { j: J, l: .034, r: .82, k: .05, s: [0, -1, -.25] }; if (tagumine) l.push(kera([x, .53, z + .02], [.105, .17, .155], B, { ...q, l: .055, k: .07 }), toru([x, .42, z + .02], [x, .22, z - .055], .078, .052, B, q), toru([x, .22, z - .055], [x, .07, z - .01], .05, .045, L, { ...q, l: .02 })); else l.push(toru([x, .56, z], [x, .30, z], .098, .066, B, q), toru([x, .30, z], [x, .07, z + .005], .062, .05, L, { ...q, l: .026 }), toru([x, .42, z - .05], [x, .16, z - .055], .03, .02, L, { ...q, l: .05, s: [0, -1, -.8] })); l.push(kera([x, .052, z + .045], [.066, .05, .088], L, { ...q, l: .012, k: .03 })); for (const t of [-1, 0, 1]) l.push(kera([x + t * .034, .036, z + .115 - Math.abs(t) * .012], [.02, .03, .034], L, { ...q, l: .008, k: .012 })); }
      }
      const S = [[0, .80, -.50], [0, .90, -.60], [0, 1.03, -.665], [0, 1.17, -.655], [0, 1.27, -.58]]; for (let i = 0; i < 4; i++) l.push(toru(S[i], S[i + 1], [.062, .07, .068, .052][i], [.07, .068, .052, .03][i], i > 2 ? L : B, { j: 2, l: [.06, .085, .09, .07][i], r: .82, k: .05, s: [0, .2, -1] }));
      return { osad: l, luud: [[0, 0, 0], [0, .98, .5], [0, .82, -.48], [-.17, .5, .3], [.17, .5, .3], [-.17, .5, -.36], [.17, .5, -.36]], pallid: [[[0, 1.006, .846], [.043, .031, .03], N, .22, 1], [[0, .902, .795], [.036, .007, .055], 0x1a0d0c, .5, 1, [.3, 0, 0]], [[0, .876, .82], [.031, .008, .07], 0xd9606f, .3, 1, [.62, 0, 0]], ...[-1, 1].flatMap(s => [[[s * .017, 1.002, .872], [.009, .0065, .006], 0x020202, .7, 1], ...[[.3, 3], [-.36, 5]].flatMap(([z, j]) => [-1, 0, 1].map(t => [[s * .17 + t * .036, .024, z + .152 - Math.abs(t) * .012], [.0065, .008, .014], 0x1b1412, .4, j + (s > 0)]))])], silmad: [[.083, 1.077, .678], .0235, 0x4a240e, 1, 0], kihar: 0, pall: [.7, 1.3] };
    },
  };

  // ---------- melting: field, skin, colours, hair, joints. A generator, so a frame never waits
  const valmis = {}; function* keha(nimi, h) {
    const q = LIIK[nimi](), l = q.osad, s = yield* M.pindS(l, h), n = s.P.length / 3, A = s.P, o = { P: [], N: [], C: [], L: [], S: [], SI: [], SW: [], I: s.I }, D = l.map(p => ({ p, i: new T.Matrix4() })), c = C(0), d = new Float32Array(l.length), e = h * .5;
    const kaugus = (p, x, y, z) => { const R = p.R; return p.d(R[0] * x + R[4] * y + R[8] * z + R[12], R[1] * x + R[5] * y + R[9] * z + R[13], R[2] * x + R[6] * y + R[10] * z + R[14]); };
    const tipp = (x, y, z, nx, ny, nz, r, g, b, L, ro, sx, sy, sz, J, W) => { o.P.push(x, y, z); o.N.push(nx, ny, nz); o.C.push(r, g, b); o.L.push(L, ro); o.S.push(sx, sy, sz); for (let i = 0; i < 4; i++) { o.SI.push(J[i] ?? 0); o.SW.push(W[i] ?? 0); } };
    for (let i = 0; i < n; i++) {
      if (i % 400 == 399) yield; let x = A[i * 3], y = A[i * 3 + 1], z = A[i * 3 + 2], m = 9, win; const a = V(s.at(x + e, y, z) - s.at(x - e, y, z), s.at(x, y + e, z) - s.at(x, y - e, z), s.at(x, y, z + e) - s.at(x, y, z - e)).normalize(); for (let j = 0; j < l.length; j++) { d[j] = kaugus(l[j], x, y, z); if (d[j] < m) { m = d[j]; win = l[j]; } } const tm = Math.min(.016, .0012 + win.k * .22);
      let w = 0, L = 0, ro = 0, mu = 0, S = [0, 0, 0], jw = {}; c.setRGB(0, 0, 0); for (let j = 0; j < l.length; j++) { const p = l[j], u = Math.exp(-(d[j] - m) / tm), t = Math.exp(-(d[j] - m) / .035); if (u > .004) { w += u; L += u * p.l; ro += u * p.r; mu += u * p.m; c.r += p.v.r * u; c.g += p.v.g * u; c.b += p.v.b * u; for (let f = 0; f < 3; f++) S[f] += p.s[f] * u; } if (t > .02) jw[p.j] = Math.max(jw[p.j] || 0, t); }
      L /= w; mu /= w; if (mu > 0) { const f = (myra(x * 17, y * 17, z * 17) - .5) * 1.5 + (myra(x * 37 + 5, y * 37, z * 37) - .5) * .8; x += a.x * f * mu; y += a.y * f * mu; z += a.z * f * mu; }
      // a leg turns at its own hinge: over it the body holds the skin
      for (const j in jw) if (+j > (nimi == 'koer' ? 2 : 1)) { const f = sm(q.luud[j][1] + .10, q.luud[j][1] - .06, y); jw[0] = Math.max(jw[0] || 0, 1 - f); jw[j] *= f; }
      const J = Object.entries(jw).sort((p, r) => r[1] - p[1]).slice(0, 4), W = J.reduce((p, r) => p + r[1], 0) || 1; tipp(x, y, z, a.x, a.y, a.z, c.r / w, c.g / w, c.b / w, L < .0025 ? 0 : L, ro / w, ...S, J.map(p => +p[0]), J.map(p => p[1] / W));
    }
    { const g = new T.SphereGeometry(1, 14, 10), a = g.attributes.position, R = new T.Matrix4(), v = V(), nn = V(); for (const [p, r, hex, ro, j, rot] of q.pallid) { const v0 = o.P.length / 3; R.makeRotationFromEuler(new T.Euler(...(rot || [0, 0, 0]))); c.set(hex); for (let i = 0; i < a.count; i++) { v.set(a.getX(i) * r[0], a.getY(i) * r[1], a.getZ(i) * r[2]).applyMatrix4(R); nn.set(a.getX(i) / r[0], a.getY(i) / r[1], a.getZ(i) / r[2]).applyMatrix4(R).normalize(); tipp(v.x + p[0], v.y + p[1], v.z + p[2], nn.x, nn.y, nn.z, c.r, c.g, c.b, 0, ro, 0, 0, 0, [j], [1]); } for (const i of g.index.array) o.I.push(v0 + i); } g.dispose(); }
    // eyes: a wet ball, the coloured ring and the pupil (a sheep has it lying)
    { const [p, r, hex, j, lame] = q.silmad, g = new T.SphereGeometry(r, h < .02 ? 20 : 12, h < .02 ? 14 : 8).rotateX(Math.PI / 2), a = g.attributes.position, ix = g.index.array, iris = C(hex), must = C(0x050404), ring = C(0x0a0706); for (const sg of [-1, 1]) { const v0 = o.P.length / 3, suund = V(sg * (lame ? .86 : .42), lame ? .12 : .1, lame ? .42 : 1).normalize(), y = V(0, 1, 0), t = V().crossVectors(y, suund).normalize(), u = V().crossVectors(suund, t); for (let i = 0; i < a.count; i++) { const v = V(a.getX(i), a.getY(i), a.getZ(i)).divideScalar(r), f = v.dot(suund), X = v.dot(t), Y = v.dot(u), k = lame ? sm(.13, .07, Math.abs(Y)) * sm(.5, .38, Math.abs(X)) : sm(.42, .34, Math.hypot(X, Y)); c.copy(ring); if (f > .1) c.lerp(iris, sm(.78, .66, Math.hypot(X, Y))).lerp(must, k); tipp(sg * p[0] + v.x * r, p[1] + v.y * r, p[2] + v.z * r, v.x, v.y, v.z, c.r, c.g, c.b, 0, .06, 0, 0, 0, [j], [1]); } for (const i of ix) o.I.push(v0 + i); } g.dispose(); }
    const g = new T.InstancedBufferGeometry(), a = (k, v, z, K = Float32Array) => g.setAttribute(k, new T.BufferAttribute(new K(v), z)); a('position', o.P, 3); a('normal', o.N, 3); a('color', o.C, 3); a('aL', o.L, 2); a('aS', o.S, 3); a('skinIndex', o.SI, 4, Uint8Array); a('skinWeight', o.SW, 4); g.setIndex(o.I); g.boundingSphere = new T.Sphere(V(0, q.pall[0], 0), q.pall[1]); return { g, q };
  }

  // ---------- the hair: noise fixed to the skin at rest, drawn out along the comb; thinner towards the end
  const FV = 'attribute float aK; attribute vec2 aL; attribute vec3 aS; varying float vK; varying vec2 vL; varying vec3 vB, vS;\n', FF = `uniform float uIlus, uKihar, uTek; varying float vK; varying vec2 vL; varying vec3 vB, vS;
float lh(vec3 p) { p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float ln(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(mix(lh(i), lh(i + vec3(1,0,0)), f.x), mix(lh(i + vec3(0,1,0)), lh(i + vec3(1,1,0)), f.x), f.y), mix(mix(lh(i + vec3(0,0,1)), lh(i + vec3(1,0,1)), f.x), mix(lh(i + vec3(0,1,1)), lh(i + vec3(1,1,1)), f.x), f.y), f.z); }\n`;
  const mat = (hex, kihar) => { const m = new T.MeshStandardMaterial({ color: hex, vertexColors: true, roughness: .8, metalness: 0 }); m.userData.ilus = 1; m.onBeforeCompile = s => { Object.assign(s.uniforms, { uIlus: P.U.uIlus, uTek: P.U.uPTekst, uKihar: { value: kihar } }); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + FV)
      .replace('#include <begin_vertex>', 'vK = aK; vL = aL; vB = position; vS = aS; vec3 kn = aS - normal * dot(aS, normal); kn /= max(length(kn), .2); vec3 transformed = position + (normal * (1. - .3 * aK) + kn * aK * mix(.95, .25, ' + (kihar ? '1.' : '0.') + ')) * aL.x * aK;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + FF).replace('#include <color_fragment>', `
      float valge = vColor.r; diffuseColor.rgb *= ${kihar ? 'mix(vColor / max(diffuse, vec3(.02)), vec3(1.), smoothstep(.5, .9, valge))' : 'vColor'};
      { vec3 k = normalize(vS + 1e-4), p = vB; float n; ${kihar ? 'n = ln(p * 95.) * .62 + ln(p * 210. + 7.) * .38;' : 'p -= k * dot(p, k) * .86; n = ln(p * 330.) * .7 + ln(p * 150. + 3.) * .3;'}
        if (vK > .001) { if (vL.x < .0025 || n < .26 + vK * ${kihar ? '.42' : '.46'}) discard; }
        float suur = ln(vB * 9.) - .5, tuun = ${kihar ? 'ln(vB * 34. + 3.)' : 'ln((vB - k * dot(vB, k) * .8) * 60.)'}; float pikk = smoothstep(.002, .02, vL.x);
        diffuseColor.rgb *= mix(1., mix(${kihar ? '.62, 1.22' : '.5, 1.32'}, vK + .25 * (n - .5)) * (.84 + .32 * tuun) * (1. + .22 * suur), pikk * uTek); }`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = vL.y;').replace('#include <opaque_fragment>', `${kihar ? '' : ''}float serv = pow(1. - max(dot(normal, normalize(vViewPosition)), 0.), 3.); outgoingLight += diffuseColor.rgb * serv * .35 * smoothstep(.002, .02, vL.x) * dot(outgoingLight, vec3(.5));\n#include <opaque_fragment>\nif (uIlus > .5) gl_FragColor.a = ${ILUS.NVALGUS};`); };
    m.customProgramCacheKey = () => 'ilusloom' + kihar; return m; };

  // ---------- one animal: the skin over the game's own groups
  const loomad = []; let otsitud = -9, too = null; const kihte = () => [4, 6, 11, 16][P.tase()], TIHE = () => [.036, .032, .0245, .02][P.tase()], poolik = i => { let v = 0, f = .5; for (; i; i >>= 1, f /= 2) v += (i & 1) * f; return v; }, RIDA = n => [0, 1, ...Array.from({ length: n - 2 }, (_, i) => poolik(i + 1))] /* 0, 1, .5, .25, .75 ...: any first few of them cover the whole hair */;
  function otsi() { World.scene.traverse(o => { const u = o.userData.loom; if (u && !loomad.some(l => l.g === o)) loomad.push({ g: o, ...u, vanad: null, m: null }); }); }
  function pane(l, { g, q }) {
    const luud = [l.b, l.h, ...(l.saba ? [l.saba] : []), ...l.jalad], kaant = q.luud.map(p => new T.Matrix4().makeTranslation(-p[0], -p[1], -p[2])), G = new T.InstancedBufferGeometry(); G.index = g.index; for (const k in g.attributes) G.setAttribute(k, g.attributes[k]); G.boundingSphere = g.boundingSphere; const n = kihte() + 1; G.setAttribute('aK', new T.InstancedBufferAttribute(Float32Array.from(RIDA(n)), 1)); G.instanceCount = 1;
    const m = new T.SkinnedMesh(G, mat(l.hex ?? 0xffffff, q.kihar)); m.boundingSphere = g.boundingSphere; m.bind(new T.Skeleton(luud, kaant), new T.Matrix4()); m.castShadow = m.receiveShadow = true; l.g.add(m); l.m = m; l.n = n; l.vanad = []; for (const o of [l.g, ...luud]) for (const c of o.children) if (c.isMesh && c !== m && !c.isSkinnedMesh) l.vanad.push(c); for (const c of l.vanad) c.layers.mask = 0;
  }
  const kinni = O.kinni = () => { for (const l of loomad) if (l.m) { l.g.remove(l.m); l.m.geometry.dispose(); l.m.material.dispose(); l.m.skeleton.dispose(); for (const c of l.vanad) c.layers.mask = 1; l.m = l.vanad = null; } for (const k in valmis) { valmis[k].g?.dispose(); delete valmis[k]; } too = null; };
  let viimTase = -1; const Q = V(); O.ootel = 0;
  O.kaader = (dt, cam) => {
    const n = performance.now(); if (n - otsitud > 3000) { otsitud = n; otsi(); } if (viimTase != P.tase()) { if (viimTase >= 0) kinni(); viimTase = P.tase(); }
    O.ootel = loomad.filter(l => !l.m).length; for (const l of loomad) if (!l.m) { const v = valmis[l.liik]; if (v?.g) { pane(l, v); break; } if (!v && !too) { too = { liik: l.liik, g: keha(l.liik, TIHE() * (l.liik == 'koer' ? .95 : 1)) }; valmis[l.liik] = {}; } }
    if (too) { const t0 = performance.now(); for (;;) { const r = too.g.next(); if (r.done) { valmis[too.liik] = r.value; too = null; break; } if (performance.now() - t0 > 4) break; } }
    // hair only close by: fewer and fewer layers, then the skin alone
    for (const l of loomad) if (l.m) { const d = Q.setFromMatrixPosition(l.g.matrixWorld).distanceTo(cam.position), k = 1 - sm(1.5, P.tase() > 1 ? 13 : 8, d); l.m.geometry.instanceCount = k <= 0 ? 1 : 2 + Math.round((l.n - 2) * k); }
  };
})();
