// Värska Georgi church (Seto orthodox, fieldstone with red brick, two green cupolas) and the stone crosses of its graveyard. Frame: +z the west front.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const tahk = (K, m, p, s = 2) => {
    const V = p.map(q => new T.Vector3(...q)), e = V[1].clone().sub(V[0]).normalize(), n = e.clone().cross(V[V.length - 1].clone().sub(V[0])), f = n.cross(e).normalize(), P = [], U = [];
    for (let i = 1; i < V.length - 1; i++) for (const v of [V[0], V[i], V[i + 1]]) { const d = v.clone().sub(V[0]); P.push(v.x, v.y, v.z); U.push(d.dot(e) / s + V[0].x * e.x / s, v.y * f.y / s + (Math.abs(f.y) < .2 ? d.dot(f) / s : 0)); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); g.computeVertexNormals(); return K.mesh(g, typeof m == 'number' ? K.mat(m) : m);
  };
  const sein = (K, m, x0, z0, x1, z1, y0, y1, s) => tahk(K, m, [[x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0]], s);
  const lapp = (K, m, x, y, z, a, w, h, d = .04) => { const c = Math.cos(a), q = Math.sin(a), p = (i, j) => [x + i * c + d * q, y + j, z - i * q + d * c]; const r = tahk(K, m, [p(-w / 2, 0), p(w / 2, 0), p(w / 2, h), p(-w / 2, h)]); r.geometry.setAttribute('uv', new T.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1], 2)); return r; };
  const muster = (K, w, h, f) => { let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647, m = K.tex(w, h, g => f(g, r)); m.map.wrapS = m.map.wrapT = T.RepeatWrapping; return m; };
  const G = K => K.G, heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8), hiljem = (K, s, f) => K.G?.hiljem?.(s, f);
  const nali = (K, id, x, z, label, read, { y = 0, r = 1.3, p = 30, add, fx, h, kes, hind, sc } = {}) => K.tegu({ id, x, z, y, r, label, sc, fn: () => {
    const g = K.G, o = K.o; if (hind && !g.maksa?.(hind)) return g.say(g.P, 'raha sai otsa', 2);
    const n = o[id] = (o[id] || 0) + 1; if (fx) g.fx?.(fx); if (h) heli(K, h); g.say(kes || g.P, read[(n - 1) % read.length], 2.6); if (add && n == 1) g.add(p, add); } });
  const tuba = (K, x0, z0, x1, z1, h, sm, porand, lagi) => {
    K.box(x0, -.2, z0, x1, 0, z1, porand, false); K.pind(x0, z0, x1, z1, 0); tahk(K, lagi, [[x0, h, z0], [x1, h, z0], [x1, h, z1], [x0, h, z1]]);
    for (const [a, b, c, d] of [[x0, z0, x1, z0], [x1, z0, x1, z1], [x1, z1, x0, z1], [x0, z1, x0, z0]]) sein(K, sm, a, b, c, d, 0, h);
    K.takista(x0 - .4, 0, z0 - .4, x0, h, z1 + .4); K.takista(x1, 0, z0 - .4, x1 + .4, h, z1 + .4); K.takista(x0, 0, z0 - .4, x1, h, z0); K.takista(x0, 0, z1, x1, h, z1 + .4);
  };
  const piir = (K, m, pts, y0, y1, s) => { for (let i = 0; i < pts.length; i++) { const a = pts[(i + 1) % pts.length], b = pts[i]; sein(K, m, a[0], a[1], b[0], b[1], y0, y1, s); } };
  const maa = (K, x, z) => K.G?.W?.ground ? K.G.W.ground(...K.linna(x, z)) - K.g.position.y : 0;
  const pk = (K, x, z, a, w = 1.8, y = 0, c = 0x7a5530) => { const m = K.mat(c), s = Math.sin(a), q = Math.cos(a); K.kastR(x, z, a, w / 2, .2, y + .38, y + .45, m, false); K.kastR(x - s * .24, z - q * .24, a, w / 2, .03, y + .65, y + .92, m, false); for (const i of [-1, 1]) { K.kastR(x + i * q * (w / 2 - .12), z - i * s * (w / 2 - .12), a, .05, .18, y - .1, y + .38, m, false); K.kastR(x + i * q * (w / 2 - .12) - s * .24, z - i * s * (w / 2 - .12) - q * .24, a, .04, .03, y + .45, y + .7, m, false); } for (let i = -w / 2 + .25; i < w / 2; i += .5) K.ring(x + i * q, z - i * s, .24, y - .2, y + .9); };
  let KIVI, TELL, KATUS, IK;
  const pildid = K => {
    if (KIVI) return;
    KIVI = muster(K, 256, 256, (g, r) => { g.fillStyle = '#c4bfb2'; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 9; j++) for (let x = -r() * 30, w; x < 256; x += w) { w = 22 + r() * 30; const c = [[122, 118, 112], [146, 132, 118], [100, 98, 96], [158, 136, 122], [134, 130, 122]][r() * 5 | 0]; g.fillStyle = `rgb(${c})`; g.beginPath(); g.ellipse(x + w / 2, j * 28.4 + 14, w / 2 - 2, 11 + r() * 2, 0, 0, 7); g.fill(); if (x + w > 256) { g.beginPath(); g.ellipse(x + w / 2 - 256, j * 28.4 + 14, w / 2 - 2, 12, 0, 0, 7); g.fill(); } } });
    TELL = muster(K, 128, 128, (g, r) => { g.fillStyle = '#cfc0ac'; g.fillRect(0, 0, 128, 128); for (let j = 0; j < 8; j++) for (let i = -1; i < 4; i++) { const v = r() * 30 | 0; g.fillStyle = `rgb(${142 + v},${62 + v / 2 | 0},${46})`; g.fillRect(i * 32 + (j % 2) * 16 + 1, j * 16 + 1, 30, 14); } });
    KATUS = muster(K, 128, 128, g => { g.fillStyle = '#3f6a52'; g.fillRect(0, 0, 128, 128); g.fillStyle = '#5a8a6c'; for (let x = 0; x < 128; x += 21) g.fillRect(x, 0, 4, 128); });
    IK = muster(K, 384, 256, (g, r) => { for (let j = 0; j < 2; j++) for (let i = 0; i < 4; i++) { const X = i * 96, Y = j * 128; g.fillStyle = '#6a3a1a'; g.fillRect(X, Y, 96, 128); g.fillStyle = '#d2a84a'; g.fillRect(X + 7, Y + 7, 82, 114); g.fillStyle = '#f0d06a'; g.beginPath(); g.arc(X + 48, Y + 40, 24, 0, 7); g.fill(); g.fillStyle = ['#7a2430', '#24406a', '#2e5a3a', '#5a2a5a'][(i + j * 2) % 4]; g.beginPath(); g.moveTo(X + 48, Y + 48); g.lineTo(X + 76, Y + 118); g.lineTo(X + 20, Y + 118); g.fill(); g.fillStyle = '#e0b890'; g.beginPath(); g.ellipse(X + 48, Y + 42, 11, 14, 0, 0, 7); g.fill(); g.fillStyle = '#5a3018'; g.fillRect(X + 37, Y + 28, 22, 8); g.fillRect(X + 43, Y + 40, 3, 3); g.fillRect(X + 51, Y + 40, 3, 3); g.fillStyle = '#d2a84a'; g.fillRect(X + 45, Y + 70, 6, 24); g.fillRect(X + 38, Y + 76, 20, 5); } });
  };
  const ikoon = (K, i, x, y, z, a, w, h) => { const m = lapp(K, IK, x, y, z, a, w, h, 0), u = (i % 4) / 4, v = i < 4 ? .5 : 0; m.geometry.setAttribute('uv', new T.Float32BufferAttribute([u, v, u + .25, v, u + .25, v + .5, u, v, u + .25, v + .5, u, v + .5], 2)); };
  const rist = (K, x, y, z, h, c = 0xd8b050, d = .08) => { const b = (w, j, r) => { const g = new T.BoxGeometry(w, d, d); if (r) g.rotateZ(r); K.mesh(g, K.mat(c), x, y + j, z); }; K.box(x - d / 2, y, z - d / 2, x + d / 2, y + h, z + d / 2, K.mat(c), false); b(h * .28, h * .84); b(h * .52, h * .66); b(h * .34, h * .3, -.4); };
  const sibul = (K, x, y, z, r) => { const p = [[0, 0], [.7, 0], [1, .45], [1.02, .8], [.82, 1.25], [.4, 1.62], [.14, 1.9], [.06, 2.25]].map(([a, b]) => new T.Vector2(a * r, b * r)); K.mesh(new T.LatheGeometry(p, 12), K.mat(0x2f5a46), x, y, z); rist(K, x, y + r * 2.2, z, r * 1.6); };
  const trumm = (K, m, x, y, z, r, h, n = 8) => { for (let i = 0; i < n; i++) { const a = (i + .5) / n * PI * 2, b = a + PI * 2 / n; sein(K, m, x + Math.sin(a) * r, z + Math.cos(a) * r, x + Math.sin(b) * r, z + Math.cos(b) * r, y, y + h); } };
  const aken = (K, x, y, z, a, w, h) => { const c = Math.cos(a), s = Math.sin(a); for (const [m, W, H, d, dy] of [[TELL, w + .5, h + .25, .04, -.15], [0x202832, w, h, .07, 0]]) { lapp(K, m, x, y + dy, z, a, W, H - W / 2, d); const q = []; for (let i = 0; i <= 8; i++) { const t = i / 8 * PI, u = Math.cos(t) * W / 2; q.push([x + u * c + d * s, y + dy + H - W / 2 + Math.sin(t) * W / 2, z - u * s + d * c]); } tahk(K, m, q); } lapp(K, 0xf0ead8, x, y, z, a, .06, h, .09); lapp(K, 0xf0ead8, x, y + h * .6, z, a, w, .06, .09); };
  const kelp = (K, m, x0, z0, x1, z1, y, h, e = .35) => { const xc = (x0 + x1) / 2; tahk(K, m, [[x1 + e, y, z1], [x1 + e, y, z0], [xc, y + h, z0], [xc, y + h, z1]]); tahk(K, m, [[x0 - e, y, z0], [x0 - e, y, z1], [xc, y + h, z1], [xc, y + h, z0]]); tahk(K, KIVI, [[x0, y, z1], [x1, y, z1], [xc, y + h - .2, z1]]); tahk(K, KIVI, [[x1, y, z0], [x0, y, z0], [xc, y + h - .2, z0]]); };
  const hauad = [[-11, -13], [-14, -7], [-11.5, -1], [-15, 4], [-12, 10], [-19, -12], [-18, -2], [-20, 8], [11, -14], [14, -8], [11.5, -2], [15, 3], [12, 9], [19, -11], [18, 0], [21, 7], [-7, -21], [2, -23], [10, -21]];
  Koht({
    id: 'varska_kirik', nimi: 'Värska Georgi kirik', x: 172778, z: 157875, a: 5.253, r: 45, kaugus: 600, etak: [693970], takso: [172742.4, 157895.5, 0.54],
    valis(K) {
      pildid(K);
      const APS = [[4.4, -10], [4.2, -11.8], [1.6, -14.2], [-2.2, -14.2], [-5, -12.1], [-5, -10]];
      for (let i = 0; i < APS.length - 1; i++) { const [ax, az] = APS[i], [bx, bz] = APS[i + 1]; sein(K, KIVI, ax, az, bx, bz, -.6, 6); sein(K, TELL, ax * 1.02, az * 1.006, bx * 1.02, bz * 1.006, 5.5, 6); tahk(K, KATUS, [[ax * 1.08, 6, az * 1.02], [bx * 1.08, 6, bz * 1.02], [-.3, 9, -10]]); }
      for (const [x, z, a] of [[-.3, -14.2, PI], [3, -12.9, 2.3], [-3.7, -13.1, -2.5]]) aken(K, x, 1.8, z, a, .9, 2.6);
      piir(K, KIVI, [[4.4, 7.8], [-4.9, 7.8], [-4.9, -10], [4.4, -10]], -.6, 7);
      piir(K, TELL, [[4.55, 7.95], [-5.05, 7.95], [-5.05, -10.15], [4.55, -10.15]], 6.45, 7);
      kelp(K, KATUS, -4.9, -10, 4.4, 7.8, 7, 3.4);
      for (const z of [-7.4, -3, 1.4, 5.4]) { aken(K, -4.9, 1.8, z, -H2, 1.1, 3.6); aken(K, 4.4, 1.8, z, H2, 1.1, 3.6); }
      for (const [x, z] of [[-4.9, 7.8], [4.4, 7.8], [-4.9, -10], [4.4, -10]]) K.box(x - .3, -.6, z - .3, x + .3, 7.1, z + .3, TELL, false);
      piir(K, KIVI, [[3.2, 13.8], [-2.7, 13.8], [-2.7, 7.8], [3.2, 7.8]], -.6, 13.5);
      for (const y of [7.6, 12.9]) piir(K, TELL, [[3.35, 13.95], [-2.85, 13.95], [-2.85, 7.65], [3.35, 7.65]], y, y + .5);
      for (const [x, z] of [[-2.7, 13.8], [3.2, 13.8], [-2.7, 7.8], [3.2, 7.8]]) K.box(x - .25, -.6, z - .25, x + .25, 13.5, z + .25, TELL, false);
      for (const [x, z, a] of [[.25, 13.8, 0], [-2.7, 10.8, -H2], [3.2, 10.8, H2], [.25, 7.8, PI]]) aken(K, x, 9.6, z, a, 1.3, 2.6);
      for (const [p, q] of [[[-2.7, 13.8], [3.2, 13.8]], [[3.2, 13.8], [3.2, 7.8]], [[3.2, 7.8], [-2.7, 7.8]], [[-2.7, 7.8], [-2.7, 13.8]]]) { tahk(K, TELL, [[p[0], 13.4, p[1]], [q[0], 13.4, q[1]], [(p[0] + q[0]) / 2, 15.4, (p[1] + q[1]) / 2]]); tahk(K, KATUS, [[p[0], 13.4, p[1]], [(p[0] + q[0]) / 2, 15.4, (p[1] + q[1]) / 2], [.25, 15.4, 10.8]]); tahk(K, KATUS, [[(p[0] + q[0]) / 2, 15.4, (p[1] + q[1]) / 2], [q[0], 13.4, q[1]], [.25, 15.4, 10.8]]); }
      trumm(K, KIVI, .25, 15, 10.8, 1.9, 3.2); K.mesh(new T.ConeGeometry(2.2, 1.3, 8), K.mat(0x3f6a52), .25, 18.8, 10.8); sibul(K, .25, 19.2, 10.8, 1.3);
      trumm(K, KIVI, -.25, 9, -2, 2.4, 3.8); for (let i = 0; i < 8; i++) { const a = (i + 1) / 8 * PI * 2; aken(K, -.25 + Math.sin(a) * 2.22, 10.6, -2 + Math.cos(a) * 2.22, a, .55, 1.4); } K.mesh(new T.ConeGeometry(2.8, 1.5, 8), K.mat(0x3f6a52), -.25, 13.5, -2); sibul(K, -.25, 14, -2, 1.5);
      aken(K, .25, 3.9, 13.8, 0, .9, 1.9); lapp(K, TELL, .25, 0, 13.8, 0, 2.3, 3.3, .05); lapp(K, 0x4a2a1a, .25, 0, 13.8, 0, 1.7, 2.9, .09); lapp(K, 0x222222, .25, .1, 13.8, 0, .05, 2.8, .1); ikoon(K, 1, .25, 3.02, 13.93, 0, .55, .7);
      tahk(K, KATUS, [[-1.4, 3.4, 15], [1.9, 3.4, 15], [.25, 4.1, 13.8]]); for (const x of [-1.2, 1.7]) K.box(x - .07, -.3, 14.8, x + .07, 3.45, 14.94, K.mat(0x4a2a1a), false);
      K.box(-1.4, -.5, 13.8, 1.9, .1, 15.2, K.mat(0x8a857c), false); K.pind(-1.4, 13.8, 1.9, 15.2, .1);
      K.takista(-4.9, -1, -12, 4.4, 8, 7.8); K.takista(-3, -1, -14.2, 2.5, 6, -12); K.takista(-2.7, -1, 7.8, 3.2, 13, 13.8);
      K.uks(.25, 13.95, 0, { to: 'saal', label: 'Astu kirikusse', w: 2 });
      for (const [i, [x, z]] of hauad.entries()) {
        const y = maa(K, x, z), h = 1 + (i % 4) * .18, c = [0x8d8a84, 0x6f6c68, 0x9a9690][i % 3];
        K.box(x - .5, y - .3, z - .9, x + .5, y + .14, z + .9, K.mat(0x5d7042), false); rist(K, x, y, z - 1.1, h, c, .15); K.box(x - .3, y - .3, z - 1.3, x + .3, y + .18, z - .9, K.mat(c), false);
        for (let j = 0; j < 3; j++) K.mesh(new T.DodecahedronGeometry(.09, 0), K.mat([0xc83c3c, 0xe8d848, 0xf0f0f0][(i + j) % 3]), x - .25 + j * .25, y + .2, z - .5);
        K.ring(x, z - 1.1, .25, y - 1, y + 1.5);
      }
      const ty = maa(K, -9, 15); K.box(-9.7, ty - .3, 14.3, -8.3, ty + 1.6, 15.7, KIVI, true); K.mesh(new T.ConeGeometry(1.15, .9, 4).rotateY(PI / 4), K.mat(0x3f6a52), -9, ty + 2.05, 15); rist(K, -9, ty + 2.4, 15, 1, 0x2c2c30);
      nali(K, 'torn', -9, 16.6, 'Loe silti', ['vana kiriku altar oli siin'], { y: ty, p: 20, add: 'leidsid vana altari koha' });
      K.tegu({ id: 'haud', x: 11.5, z: -.4, r: 2, y: maa(K, 11.5, -.4), label: 'Seisa vaikselt', fn: () => { const g = K.G; g.say(g.P, '...', 3); if (!K.o.haud) { K.o.haud = 1; g.add(20, 'seisid hetke vaikselt'); } } });
      const py = maa(K, 6, 16); pk(K, 6, 16, PI, 2, py); K.iste(6, 16, PI, { h: .45, y: py });
      K.inimene({ x: -4.5, z: 17, y: maa(K, -4.5, 17), a: .4, nimi: 'kirikuvanem Vassil', pose: 'seisab', look: { top: 0x2a2c34, hair: 0xd0ccc0, age: 70 }, jutt: ['maakivist kirik, seisab kindlalt', 'surnuaias räägime vaiksemalt', 'müts võta uksel maha', 'uks on lahti, astu sisse'] });
    },
    sees: {
      saal: { h: 7, valgus: { taevas: 0xfff0d0, maa: 0x7a5c40 }, tee(K) {
        pildid(K); const o = K.o, V = K.mat(0xefe8d6), KU = 0xc9a03a;
        tuba(K, -4.3, -11.2, 3.9, 12.6, 6.4, V, K.mat(0x8a6844), 0xd8e0e8);
        K.box(-.9, 0, -7, .5, .012, 12, K.mat(0x8a2a2c), false);
        for (const z of [-4.5, 0, 4.5]) for (const [x, a] of [[-4.28, H2], [3.88, -H2]]) { const s = Math.sin(a); lapp(K, TELL, x, 1.9, z, a, 1.4, 2.7, 0); lapp(K, 0xcfe0ea, x, 2.05, z, a, 1.05, 2.4, .02); ikoon(K, (z + 9) % 8 | 0, x, 1.5, z + 2.1 * s, a, .6, .8); }
        K.box(-4.3, 0, -11.2, 3.9, .16, -7.4, K.mat(0x9a7248), false); K.pind(-4.3, -11.2, 3.9, -7.4, .16);
        for (const [x0, x1] of [[-4.3, -1], [.6, 3.9]]) { K.box(x0, 0, -8.4, x1, 3.4, -8.2, K.mat(0x6a3a1a), false); K.box(x0, 3.4, -8.45, x1, 3.6, -8.15, K.mat(KU), false); K.takista(x0, 0, -8.5, x1, 3.6, -8.1); }
        for (const [i, x] of [[0, -3.5], [1, -2], [2, 1.6], [3, 3.1]]) { ikoon(K, i, x, .9, -8.18, 0, 1, 1.45); ikoon(K, i + 4, x, 2.45, -8.18, 0, .7, .9); }
        for (const [i, x] of [[5, -.6], [6, .2]]) { lapp(K, KU, x, .16, -8.3, 0, .76, 2.6, 0); ikoon(K, i, x, 1.3, -8.28, 0, .5, .8); }
        ikoon(K, 1, -.2, 3.1, -8.25, 0, 1, 1.2); rist(K, -.2, 4.4, -8.3, 1.2);
        K.takista(-1.1, 0, -8.5, .7, 3, -8.1);
        for (const x of [-2.2, 1.8]) { K.mesh(new T.CylinderGeometry(.04, .2, 1.1, 8), K.mat(KU), x, .55, -6); K.mesh(new T.CylinderGeometry(.34, .2, .08, 12), K.mat(KU), x, 1.12, -6); K.ring(x, -6, .36, 0, 1.3); }
        const leegid = new T.Group(); for (const x of [-2.2, 1.8]) for (let i = 0; i < 6; i++) { const a = i / 6 * PI * 2; K.box(x + Math.sin(a) * .22 - .012, 1.15, -6 + Math.cos(a) * .22 - .012, x + Math.sin(a) * .22 + .012, 1.4, -6 + Math.cos(a) * .22 + .012, K.mat(0xd8a850), false); const l = new T.Mesh(new T.ConeGeometry(.02, .07, 4), new T.MeshBasicMaterial({ color: 0xffd060 })); l.position.set(x + Math.sin(a) * .22, 1.44, -6 + Math.cos(a) * .22); leegid.add(l); } K.g.add(leegid); K.lahti(leegid); const sea = () => leegid.children.forEach((l, i) => l.visible = i < 2 || i < 2 + (o.kuunal || 0)); sea();
        K.mesh(new T.CylinderGeometry(.02, .02, 2.2, 5), K.mat(KU), -.2, 5.3, -1); K.mesh(new T.TorusGeometry(.9, .05, 6, 16).rotateX(H2), K.mat(KU), -.2, 4.2, -1); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; K.mesh(new T.CylinderGeometry(.03, .03, .26, 5), K.mat(0xfff2c8, { emissive: 0x665533 }), -.2 + Math.sin(a) * .9, 4.38, -1 + Math.cos(a) * .9); }
        for (const z of [-2, 3]) { pk(K, -3.8, z, H2, 1.8, 0); pk(K, 3.4, z, -H2, 1.8, 0); } K.iste(-3.8, 3, H2, { h: .45 }); K.iste(3.4, -2, -H2, { h: .45 });
        lapp(K, 0x4a2a1a, .25, 0, 12.58, PI, 1.8, 2.9, 0); K.uks(.25, 12.4, PI, { to: null, label: 'Mine välja', w: 1.8 });
        const isa = K.inimene({ x: 1.6, z: -6.8, y: .16, a: -.3, nimi: 'preester isa Nikolai', pose: 'seisab', look: { top: 0x17171c, legs: 0x17171c, hair: 0x8a8278, age: 56 }, jutt: ['tere tulemast, poisid', 'meil seistakse, jalad peavad', 'küünal põleb ka sinu eest', 'müts maha, südamed lahti', 'Georgi päeval on rahvast uksest väljas'] });
        K.inimene({ x: -2.8, z: -5, a: 2.4, nimi: 'memm Olli', pose: 'seisab', look: { top: 0x4a2430, legs: 0x22202a, hair: 0xe4e0d8, age: 80, female: 1 }, jutt: ['seto keeles palvetan, eesti keeles torisen', 'küünal käib sirgelt', 'vanasti toodi siia söök kalmule'] });
        K.tegu({ id: 'kuunal', x: -2.2, z: -5.1, r: 1.3, label: 'Süüta küünal (1 €)', fn: () => { const g = K.G; if (!g.maksa?.(1)) return g.say(isa, 'võta niisama, pole hullu', 2.4); o.kuunal = Math.min(4, (o.kuunal || 0) + 1); sea(); g.say(g.P, K.pick(['poiste eest', 'vanaema eest', 'et pea selge oleks']), 2.4); if (!o.k2) { o.k2 = 1; g.add(40, 'süütasid küünla'); } } });
        nali(K, 'ikoon', -2.6, -7, 'Vaata ikoone', ['kuldne ja vaikne', 'Georg lööb lohet', 'vaatavad vastu'], { y: .16, add: 'uurisid ikonostaasi', p: 20 });
        K.tegu({ id: 'laul', x: -.2, z: -1, r: 1.8, label: 'Kuula koori', fn: () => { const g = K.G; g.fx?.('choir'); g.say(g.P, 'kananahk tuli', 2.6); if (!o.laul) { o.laul = 1; g.add(30, 'kuulasid kirikulaulu'); } } });
        K.valgus(-.2, 4, -1, 0xffe8c0, 9, 16); K.valgus(-.2, 2.6, -6.4, 0xffd8a0, 6, 9); K.valgus(0, 4, 7, 0xfff0d0, 5, 12);
      } }
    }, tapp: []
  });
}
