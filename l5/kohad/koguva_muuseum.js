// Muhu museum in Koguva: the old farm and schoolhouse under reed roofs, dry stone walls along the village lanes; inside the barn-dwelling, a classroom and the granary with Muhu stripes. Frame: the farm house, +z out of its door.
{
  const T = THREE, PI = Math.PI, X0 = -95339.5, Z0 = 92445, A0 = 2.897;
  const TUME = 0x4a3626, PUU = 0x7a5a38, VALGE = 0xe8e2d0, KLAAS = 0x2e3a40, TRIIP = [0xb8332c, 0xe07a22, 0xe8c030, 0x3f7a3a, 0x2f4f8a, 0xf0ead8, 0xc85a80, 0x1c1a1a];
  // real walls of the village from the map, cut back from lanes, doors and houses: x0, z0, x1, z1 in the metres of the place
  const MUURID = [[83.8,8.1,94.6,14.9],[94.6,14.8,97,17.5],[-31.3,40.4,-36.7,43.4],[-36.8,43.5,-31.1,56.2],[-31.1,56.1,-29.3,66.2],[-29.3,66.2,-31.6,82.8],[-31.5,82.7,-34.1,88.5],[-34.1,88.6,-36.9,91.8],[-36.8,91.8,-41.8,95.3],[-41.8,95.3,-45.6,95.2],[-45.7,95.1,-50.5,91.9],[-50.5,91.9,-57.4,80.3],[-5.9,117.4,-18.9,106.9],[-19,107.1,-28.8,96.2],[-28.8,96.2,-20.1,61.2],[-20.1,61.2,-18.2,57.2],[-18.2,57.1,6.7,42.2],[6.5,42,15.4,35.7],[18.6,33.5,45.2,14.8],[-20.1,105.7,-26.6,126.9],[-26.6,126.9,-29.1,132.3],[130.2,15.7,98.7,16.8],[98.6,16.7,96.9,17.6],[96.9,17.6,123.2,55.1],[123.7,56.9,91.2,57.5],[91.2,57.3,79.9,59.1],[36.3,79.3,40,79.1],[40.1,79.1,51,81],[51,81.1,63.5,90.1],[63.5,90.1,65,95.1],[65,95.1,67,95.3],[67,95.3,72.8,99.9],[72.8,99.9,79.8,107.7],[114.4,1.1,110.3,7.3],[110.4,7.3,107.4,8.8],[107.4,8.8,96.9,7],[-37.6,123,-35.1,118.4],[-35.2,118.4,-41.7,107.9],[-41.6,107.9,-55.5,102.6],[-55.5,102.6,-59.3,87.5],[-59.3,87.5,-63.1,88.6],[-63.2,88.5,-72.9,86.3],[-55.5,102.6,-56.1,105.8],[-56.1,105.8,-59.8,106.2],[-61.7,106.4,-65.4,106.8],[12,29.4,-3.3,28.6],[45.1,14.6,52.3,9.9],[52.3,10,68.2,5.5],[68.2,5.5,72.2,5.5],[72.2,5.4,77.6,6.1],[-100.4,45,-87,34.1],[-86.9,34.2,-77.8,25.1],[-77.9,25.1,-92.5,18.9],[-92.6,18.9,-99.1,17.6],[-103.7,16.6,-109.3,15.4],[104.8,-16.7,108.4,-27],[-103.4,55,-81.8,39.3],[-81.9,39.4,-55.4,27.6],[-55.4,27.6,-47.1,27.6],[-47,27.6,-40,36.8],[-40,36.8,-35.2,34.1],[-35.2,34.1,-31.3,40.4],[12.7,-134.3,28.7,-131.2],[104.8,-16.7,112.6,-5.6],[112.6,-5.6,114.4,1.1],[96.9,6.9,75.2,-0.6],[75.3,-0.5,73.8,-3.5],[73.8,-3.6,74.6,-12.4],[74.6,-12.4,94.5,-17],[94.5,-17,103.6,-16.7],[72.8,-48.7,75.7,-37],[75.7,-37,97.6,-30.8],[97.7,-30.9,140.9,-16],[82.9,-113.6,68.5,-85.4],[68.4,-85.4,70.2,-65.5],[14.8,-104.3,35.4,-96.8],[35.3,-96.7,36.7,-95.4],[36.7,-95.5,37.8,-91.7],[37.7,-91.7,36.5,-88.3],[36.5,-88.3,27.1,-80.6],[27,-80.5,7.7,-71.9],[7.8,-71.8,3.2,-73.8],[1.5,-74.9,-7.9,-82],[-7.9,-81.9,-19.3,-88.2],[-28.5,-94.2,-41.4,-110.1],[-41.4,-110.2,-20.6,-120.8],[-20.5,-120.9,-12.7,-122.9],[-12.7,-122.9,-3.1,-122.2],[-3.1,-122.2,4.5,-119.1],[4.4,-119.1,7.3,-110.8],[7.4,-110.8,14.8,-104.4],[-107.3,9.7,-100.6,11.7],[16.9,26.3,11.9,29.4],[-3.4,28.6,-36.3,20.4],[-36.4,20.5,-54,4.1],[-54,4.1,-55.9,-4.3],[-55.9,-4.3,-54.2,-9.9],[-54.2,-9.8,-50.5,-15.2],[-30.7,-37.9,12.6,-60.9],[12.7,-60.8,14.3,-60.7],[14.3,-60.8,27.9,-52.6],[27.9,-52.7,48.8,-39.2],[48.7,-39.1,52.2,-32.8],[52.2,-32.9,54.4,-26.1],[54.5,-26.2,55.8,-21.6],[55.8,-21.5,55.2,-18.6],[55.2,-18.7,53.7,-14.9],[53.7,-15,44.4,-0.6],[44.3,-0.7,31.8,14.9],[-73.9,-112,-91.6,-98.6],[-91.7,-98.8,-111.2,-69.9],[-111.2,-69.9,-122.1,-45.5],[-55.8,-23.3,-45.2,-45.1],[-45.2,-45.1,-44.8,-48.1],[-44.7,-48.1,-53.5,-77.1],[-53.4,-77,-62.3,-106],[-62.2,-106,-68.5,-113.9],[-68.6,-113.9,-73.9,-111.9],[-121.8,68.7,-104.5,58],[-104.6,57.9,-103.4,55],[-132.4,66.6,-100.4,45],[-116,-6.2,-116.8,-0.6],[-116.8,-0.6,-118.1,2.5],[-117.8,3.9,-116.7,5.2],[-114.4,6.6,-107.3,9.8]];
  // outlines of the five houses of the museum
  const TOOMA = [[13.3, 5.7], [-4.1, 5.6], [-6.3, 6.9], [-13.2, 6.9], [-15.2, 5.3], [-20.1, 5.2], [-20, -4.6], [3.8, -4.3], [3.9, -7], [20.7, -6.5], [20.6, -.8], [13.4, -.8]];
  const KOOL = [[118.4, -2.5], [129.9, -8.2], [132.8, -2.5], [121.4, 3.2]], REHI = [[-4.9, -32.8], [-4.7, -38.3], [15.1, -37.6], [14.9, -32.1]], AIT = [[16.8, 8.7], [21.9, 4.3], [31.8, 16], [26.9, 20.3]], LAUT = [[1.3, -17.6], [4.7, -22.3], [19.8, -11.4], [16.4, -6.7]];
  const UKSED = { tuba: [8.9, 5.7, 0], kool: [127.1, .45, .47], ait: [29.5, 18.2, .72] };
  let KI, RO;
  const pildid = K => {
    if (KI) return; let s = 23; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    KI = K.tex(256, 256, g => { g.fillStyle = '#77736a'; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 9; j++) { let x = -r() * 30; while (x < 256) { const w = 20 + r() * 46, v = 150 + r() * 70 | 0, y = j * 28.45 + 2 + r() * 3; g.fillStyle = `rgb(${v},${v - 3},${v - 14})`; for (const q of x + w > 256 ? [x, x - 256] : [x]) { g.beginPath(); g.moveTo(q + 3, y); g.lineTo(q + w - 5, y + r() * 3); g.lineTo(q + w - 2, y + 20); g.lineTo(q + 2, y + 23); g.fill(); } x += w; } } });
    RO = K.tex(256, 256, g => { g.fillStyle = '#9c8a62'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 1700; i++) { const v = 110 + r() * 110 | 0, x = r() * 256, y = r() * 256; g.strokeStyle = `rgb(${v},${v * .87 | 0},${v * .6 | 0})`; g.lineWidth = 1 + r() * 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + r() * 4 - 2, y + 14 + r() * 26); g.stroke(); } g.fillStyle = 'rgba(40,30,10,.28)'; for (let y = 50; y < 256; y += 64) g.fillRect(0, y, 256, 5); });
    for (const m of [KI, RO]) m.map.wrapS = m.map.wrapT = T.RepeatWrapping;
  };
  // the pen: faces by colour or texture, moved and turned by the frame set last
  const Pliiats = K => {
    const B = new Map(); let X = 0, Y = 0, Z = 0, C = 1, S = 0;
    const p = ([x, y, z]) => [X + x * C + z * S, Y + y, Z - x * S + z * C];
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...p(a), ...p(b), ...p(c)); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d) => { const u = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) / 2, v = Math.hypot(d[0] - a[0], d[1] - a[1], d[2] - a[2]) / 2; kolm(m, a, b, c, [[0, 0], [u, 0], [u, v]]); kolm(m, a, c, d, [[0, 0], [u, v], [0, v]]); };
    const P = {
      kolm, nel, raam(x = 0, y = 0, z = 0, a = 0) { X = x; Y = y; Z = z; C = Math.cos(a); S = Math.sin(a); return P; },
      kast(m, x0, y0, z0, x1, y1, z1) { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      // a beam from a to b, w thick
      latt(m, a, b, w) { const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], n = Math.hypot(...d), e = d.map(v => v / n), k = Math.abs(e[1]) > .9 ? [1, 0, 0] : [0, 1, 0], u = [e[1] * k[2] - e[2] * k[1], e[2] * k[0] - e[0] * k[2], e[0] * k[1] - e[1] * k[0]], ul = Math.hypot(...u), v0 = u.map(q => q / ul * w / 2), v1 = [(e[1] * v0[2] - e[2] * v0[1]), (e[2] * v0[0] - e[0] * v0[2]), (e[0] * v0[1] - e[1] * v0[0])], q = (o, i, j) => [o[0] + v0[0] * i + v1[0] * j, o[1] + v0[1] * i + v1[1] * j, o[2] + v0[2] * i + v1[2] * j], R = [[-1, -1], [1, -1], [1, 1], [-1, 1]]; for (let i = 0; i < 4; i++) { const A = R[i], Bq = R[(i + 1) % 4]; nel(m, q(a, ...A), q(a, ...Bq), q(b, ...Bq), q(b, ...A)); } },
      // a ring of n flat sides, the first side looking to +z
      toru(m, y0, y1, r0, r1, n = 8, sisse = false) { for (let i = 0; i < n; i++) { const q = (r, k, y) => { const a = (k - .5) / n * PI * 2; return [Math.sin(a) * r, y, Math.cos(a) * r]; }, A = q(r0, i, y0), Bq = q(r0, i + 1, y0), Cq = q(r1, i + 1, y1), D = q(r1, i, y1); if (r1 < .01) sisse ? kolm(m, Bq, A, [0, y1, 0]) : kolm(m, A, Bq, [0, y1, 0]); else sisse ? nel(m, Bq, A, D, Cq) : nel(m, A, Bq, Cq, D); } },
      lopp(vanem) { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, typeof m == 'number' ? K.mat(m) : m, 0, 0, 0, vanem); } B.clear(); }
    };
    return P;
  };
  // the middle, the long axis and the half sizes of a four-cornered house
  const ristkulik = q => { const x = (q[0][0] + q[2][0]) / 2, z = (q[0][1] + q[2][1]) / 2, l = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]), [a, b] = l(q[0], q[1]) > l(q[1], q[2]) ? [q[0], q[1]] : [q[1], q[2]]; return { x, z, a: Math.atan2(-(b[1] - a[1]), b[0] - a[0]), u: l(a, b) / 2, v: Math.min(l(q[0], q[1]), l(q[1], q[2])) / 2 }; };
  // a thick reed roof with hipped ends on a rectangle u long, v wide (half sizes), eaves at e
  const katus = (P, R, y, e) => {
    const U = R.u + .6, V = R.v + .7, h = e + R.v * 1.15, r = Math.max(.3, U - V * .7), a = [-U, e - .25, V], b = [U, e - .25, V], c = [U, e - .25, -V], d = [-U, e - .25, -V], m = [-r, h, 0], n = [r, h, 0];
    P.raam(R.x, y, R.z, R.a); P.nel(RO, a, b, n, m); P.nel(RO, c, d, m, n); P.kolm(RO, b, c, n, [[0, 0], [V, 0], [V / 2, 2]]); P.kolm(RO, d, a, m, [[0, 0], [V, 0], [V / 2, 2]]);
    P.nel(0x5a4c34, [-U, e - .45, V], [U, e - .45, V], b, a); P.nel(0x5a4c34, [U, e - .45, -V], [-U, e - .45, -V], d, c); P.nel(0x5a4c34, [U, e - .45, V], [U, e - .45, -V], c, b); P.nel(0x5a4c34, [-U, e - .45, -V], [-U, e - .45, V], a, d); P.nel(0x3a2c1c, a, b, c, d);
    P.latt(0x6a5a3a, [-r - .2, h + .08, 0], [r + .2, h + .08, 0], .42); for (let x = -r + .5; x < r; x += 1.6) for (const s of [-1, 1]) P.latt(TUME, [x, h + .5, s * -.25], [x, h - .35, s * .45], .1); P.raam();
  };
  // walls along an outline, standing on the ground of the place
  const seinad = (K, P, pts, y, h, m, lahe) => pts.forEach((a, i) => {
    const b = pts[(i + 1) % pts.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), ang = Math.atan2(-(b[1] - a[1]), b[0] - a[0]), mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2;
    P.raam(); for (const q of [1, -1]) { const A = q > 0 ? a : b, B = q > 0 ? b : a; P.nel(m, [A[0], y - .6, A[1]], [B[0], y - .6, B[1]], [B[0], y + h, B[1]], [A[0], y + h, A[1]]); }
    if (lahe) K.kastR(mx, mz, ang, L / 2, .2, y - 1, y + h + 1.5, null, true);
  });
  // a small window or a plank door on a wall that looks at a
  const aken = (P, x, y, z, a) => { P.raam(x, y, z, a); P.kast(VALGE, -.45, .9, -.06, .45, 1.85, .07); P.kast(KLAAS, -.35, 1, .05, .35, 1.75, .1); P.kast(VALGE, -.04, 1, .08, .04, 1.75, .12); P.raam(); };
  const uks = (P, x, y, z, a, c = 0x5a3c22) => { P.raam(x, y, z, a); P.kast(TUME, -.75, 0, -.08, .75, 2.25, .06); P.kast(c, -.6, 0, .02, .6, 2.1, .11); for (const h of [.5, 1.6]) P.kast(0x2a2a2a, -.6, h, .1, .2, h + .08, .13); P.raam(); };
  // every face of the outline gets windows, about one in 4 metres, not where a door is
  const aknad = (P, pts, y) => pts.forEach((a, i) => { const b = pts[(i + 1) % pts.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 3.5) return; let nx = b[1] - a[1], nz = a[0] - b[0]; const mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2; if (World.inPoly(pts, mx + nx / L * .3, mz + nz / L * .3)) nx = -nx, nz = -nz; const n = Math.round(L / 4.5) || 1; for (let k = 0; k < n; k++) { const t = (k + .5) / n, x = a[0] + (b[0] - a[0]) * t, z = a[1] + (b[1] - a[1]) * t; if (Object.values(UKSED).some(u => Math.hypot(u[0] - x, u[1] - z) < 1.7)) continue; aken(P, x + nx / L * .03, y, z + nz / L * .03, Math.atan2(nx, nz)); } });
  const maja = (K, P, pts, y, h, m, lahe, roofs) => { seinad(K, P, pts, y, h, m, lahe); if (lahe) aknad(P, pts, y); for (const R of roofs || [ristkulik(pts)]) katus(P, R, y, h + .1); };
  const majad = (K, P, g, lahe) => {
    const m = lahe ? KI : 0xaaa491, l = lahe ? KI : 0x7a6a52;
    maja(K, P, TOOMA, g(0, 0), 2.6, m, lahe, [{ x: -3.35, z: .5, a: 0, u: 16.8, v: 5.1 }, { x: 12.3, z: -3.8, a: 0, u: 8.4, v: 3 }]);
    for (const [pts, h, w] of [[KOOL, 2.8, m], [REHI, 2.2, 0x8a7458], [AIT, 2.4, 0x94795a], [LAUT, 2.1, l]]) { const R = ristkulik(pts); maja(K, P, pts, g(R.x, R.z), h, w, lahe); }
  };
  // things for the rooms
  const tuba = (K, P, x0, z0, x1, z1, h, sein, porand, uksed) => {
    K.pind(x0, z0, x1, z1, 0); const n = Math.round((x1 - x0) / .7);
    for (let i = 0; i < n; i++) { const a = x0 + (x1 - x0) * i / n, b = x0 + (x1 - x0) * (i + 1) / n; P.nel(i % 2 ? porand : porand - 0x080604, [a, 0, z1], [b, 0, z1], [b, 0, z0], [a, 0, z0]); }
    for (const [ax, az, bx, bz] of [[x0, z0, x1, z0], [x1, z0, x1, z1], [x1, z1, x0, z1], [x0, z1, x0, z0]]) P.nel(sein, [ax, 0, az], [bx, 0, bz], [bx, h, bz], [ax, h, az]);
    P.nel(0x8a7050, [x0, h, z0], [x1, h, z0], [x1, h, z1], [x0, h, z1]); for (let x = x0 + 1.6; x < x1; x += 2.6) P.kast(TUME, x - .1, h - .22, z0, x + .1, h - .01, z1);
    K.takista(x0 - .4, 0, z0 - .4, x0, h, z1 + .4); K.takista(x1, 0, z0 - .4, x1 + .4, h, z1 + .4); K.takista(x0, 0, z0 - .4, x1, h, z0); K.takista(x0, 0, z1, x1, h, z1 + .4);
  };
  const laud = (K, P, x, z, w, d, h = .76) => { P.kast(PUU, x - w / 2, h - .08, z - d / 2, x + w / 2, h, z + d / 2); for (const i of [-1, 1]) for (const j of [-1, 1]) P.kast(TUME, x + i * (w / 2 - .1) - .05, 0, z + j * (d / 2 - .1) - .05, x + i * (w / 2 - .1) + .05, h - .08, z + j * (d / 2 - .1) + .05); K.takista(x - w / 2, 0, z - d / 2, x + w / 2, h, z + d / 2); };
  // stripes side by side between two heights, facing +z
  const triibud = (P, x0, x1, y0, y1, z, n, o = 0) => { for (let i = 0; i < n; i++) { const a = x0 + (x1 - x0) * i / n, b = x0 + (x1 - x0) * (i + 1) / n; P.nel(TRIIP[(i * 3 + o) % 7], [a, y0, z], [b, y0, z], [b, y1, z], [a, y1, z]); } };
  const lill = (P, x, y, z, c) => { for (let i = 0; i < 6; i++) { const a = i / 6 * PI * 2, u = x + Math.cos(a) * .09, v = z + Math.sin(a) * .09; P.kolm(c, [u - .05, y, v + .05], [u + .05, y, v + .05], [u, y, v - .06]); } P.kast(0xe8c030, x - .03, y, z - .03, x + .03, y + .01, z + .03); };
  const jook = K => { K.G.item.muhu_kali ||= { n: 'kruus kalja', joob: 0, make: () => { const g = new T.Group(), m = new T.Mesh(new T.CylinderGeometry(.06, .07, .17, 9), new T.MeshLambertMaterial({ color: 0x8a5a30 })); m.position.y = .08; g.add(m); return g; } }; };

  Koht({
    id: 'koguva_muuseum', nimi: 'Muhu muuseum', x: X0, z: Z0, a: A0, r: 60, kaugus: 600, etak: [424347, 545963, 543786, 467511, 543783], takso: [-95357, 92416, 0],
    valis(K) {
      pildid(K); const P = Pliiats(K), C = Math.cos(A0), S = Math.sin(A0), g0 = World.ground(X0, Z0), g = (x, z) => World.ground(X0 + x * C + z * S, Z0 - x * S + z * C) - g0;
      majad(K, P, g, 1);
      for (const [to, [x, z, a]] of Object.entries(UKSED)) { uks(P, x, g(x, z), z - 0, a); K.uks(x + Math.sin(a) * .15, z + Math.cos(a) * .15, a, { to, label: { tuba: 'Astu rehetarre', kool: 'Astu koolituppa', ait: 'Astu aita' }[to], w: 1.3, y: g(x, z) }); }
      // the dry stone walls
      MUURID.forEach(([ax, az, bx, bz], j) => {
        const L = Math.hypot(bx - ax, bz - az), n = Math.ceil(L / 2.6), a = Math.atan2(-(bz - az), bx - ax);
        for (let i = 0; i < n; i++) {
          const x = ax + (bx - ax) * (i + .5) / n, z = az + (bz - az) * (i + .5) / n, w = L / n / 2 + .06, y0 = g(x - (bx - ax) / n / 2, z - (bz - az) / n / 2), y1 = g(x + (bx - ax) / n / 2, z + (bz - az) / n / 2), h = .78 + ((i * 7 + j * 3) % 5) * .06, y = (y0 + y1) / 2;
          P.raam(x, 0, z, a);
          const p = [[-w, y0 - .2, .34], [w, y1 - .2, .34], [w, y1 + h, .2], [-w, y0 + h, .2]], q = p.map(v => [v[0], v[1], -v[2]]);
          P.nel(KI, ...p); P.nel(KI, q[1], q[0], q[3], q[2]); P.nel(KI, p[3], p[2], q[2], q[3]); P.nel(KI, q[0], p[0], p[3], q[3]); P.nel(KI, p[1], q[1], q[2], p[2]);
          K.kastR(x, z, a, w, .32, y - .5, y + h, null, true);
        }
      });
      // signs, the well with its long pole, a bench
      P.raam(); const post = (x, z, t, w, a = 0) => { const y = g(x, z); K.box(x - .06, y - .3, z - .06, x + .06, y + 1.4, z + .06, K.mat(TUME)); const s = K.silt(t, w, .45, { bg: '#f1ebda', fg: '#3a2416' }); s.position.set(x + Math.sin(a) * .08, y + 1.45, z + Math.cos(a) * .08); s.rotation.y = a; K.g.add(s); };
      post(5.5, 8.5, 'MUHU MUUSEUM', 2.6);
      { const x = -4, z = 13, y = g(x, z); P.raam(x, y, z); P.toru(KI, -.3, .8, .8, .75, 8); P.toru(0x1c2a30, .5, .5, .76, .001, 8); P.kast(TUME, 1.6, 0, -.1, 1.85, 3, .1); P.latt(PUU, [3.6, 1.6, 0], [0, 4.6, 0], .16); P.latt(TUME, [0, 4.6, 0], [0, 1.2, 0], .04); P.kast(PUU, -.18, .9, -.18, .18, 1.25, .18); P.raam(); K.ring(x, z, .9, y - 1, y + 1.2); K.ring(x + 1.72, z, .2, y - 1, y + 3);
        K.tegu({ id: 'kaev', x, z, y, r: 2.2, label: 'Vaata kaevu', fn: () => { K.G.say(K.G.P, K.pick(['HALLOO... halloo...', 'vett on, õlut ei ole', 'põhjas vilgub midagi. minu nägu']), 2.4); if (!K.o.kaev) { K.o.kaev = 1; K.G.add(30, 'hüüdsid kaevu'); } } }); }
      P.lopp();
      K.asi('pink', 12.5, 7.3, 0, { y: g(12.5, 7.3) }); K.iste(12.5, 7.3, 0, { h: .45, y: g(12.5, 7.3) });
      K.inimene({ x: 2.6, z: 10, y: g(2.6, 10), a: .2, nimi: 'giid Kadri', pose: 'seisab', jutt: ['kiviaed, roogkatus, muhu rahu', 'uks on madal, pea tasa', 'triibud on aidas, koolimaja on eemal', 'kive ära näpi, need on ritta laotud', 'küla on päris, inimesed elavad sees', 'koolimajja on üle saja meetri, jalutad'], look: { top: 0xb8332c, hair: 0xd8b060, age: 34, female: 1 } });
    },
    kauge(K) { World.ground(X0, Z0); const P = Pliiats(K); majad(K, P, () => 0, 0); P.lopp(); },
    sees: {
      tuba: { h: 2.7, tee(K) {
        pildid(K); jook(K); const P = Pliiats(K), G = () => K.G, o = K.o, x0 = 3, x1 = 15.5, z0 = -3.4, z1 = 5.6, H = 2.7;
        tuba(K, P, x0, z0, x1, z1, H, 0x8a6a48, 0x7a5c3c);
        for (let y = .3; y < H; y += .3) { P.kast(0x5a4028, x0, y, z0, x1, y + .025, z0 + .012); P.kast(0x5a4028, x0, y, z0, x0 + .012, y + .025, z1); P.kast(0x5a4028, x1 - .012, y, z0, x1, y + .025, z1); }
        uks(P, 8.9, 0, z1 - .02, PI); K.uks(8.9, z1 - .1, PI, { to: null, label: 'Mine õue', w: 1.3 });
        for (const x of [5, 12.8]) aken(P, x, 0, z1 - .02, PI);
        // the big stove that has no chimney
        P.kast(KI, x0, 0, z0, x0 + 2.6, 1.3, z0 + 2.2); P.kast(KI, x0, 1.3, z0, x0 + 1.9, 1.9, z0 + 1.5); P.kast(0x120c08, x0 + 2.55, .35, z0 + .6, x0 + 2.62, .95, z0 + 1.5); K.takista(x0, 0, z0, x0 + 2.65, 1.9, z0 + 2.2);
        const soe = K.mesh(new T.BoxGeometry(.04, .2, .6), new T.MeshBasicMaterial({ color: 0xff7a22 }), x0 + 2.63, .5, z0 + 1.05); K.lahti(soe);
        // table, benches, bread and the jug
        laud(K, P, 11.8, -1.6, 2.4, .9); for (const d of [-.9, .9]) { P.kast(PUU, 10.7, .4, -1.6 + d - .17, 12.9, .46, -1.6 + d + .17); for (const x of [10.9, 12.7]) P.kast(TUME, x - .06, 0, -1.6 + d - .14, x + .06, .4, -1.6 + d + .14); } K.iste(11.2, -.7, PI, { h: .44 }); K.iste(12.4, -2.5, 0, { h: .44 });
        P.kast(0x6a3f1e, 11.3, .76, -1.75, 11.75, .9, -1.45); P.raam(12.4, 0, -1.6); P.toru(0x8a5a30, .76, 1.05, .13, .1, 8); P.raam();
        // the bed with its embroidered cover, a painted chest and the cradle
        P.kast(TUME, 13.3, 0, 1.4, x1, .5, 3.7); P.kast(0x1c1a1a, 13.28, .5, 1.45, x1 - .05, .62, 3.65); for (let i = 0; i < 12; i++) lill(P, 13.6 + (i % 3) * .65, .628, 1.75 + (i / 3 | 0) * .5, TRIIP[i % 4]); P.kast(VALGE, 14.8, .62, 1.6, 15.4, .8, 3.5); K.takista(13.25, 0, 1.35, x1, .8, 3.75);
        P.kast(0x2f4f6a, x1 - .7, 0, -.3, x1 - .02, .7, .9); P.raam(x1 - .72, 0, .3, -PI / 2); for (const x of [-.3, .3]) for (let i = 0; i < 6; i++) { const a = i / 6 * PI * 2; P.kast(TRIIP[i % 3], x + Math.cos(a) * .12 - .04, .36 + Math.sin(a) * .12 - .04, 0, x + Math.cos(a) * .12 + .04, .36 + Math.sin(a) * .12 + .04, .02); } P.raam(); K.takista(x1 - .75, 0, -.3, x1, .7, .9);
        const hall = new T.Group(), H2 = Pliiats(K); H2.kast(PUU, -.55, .25, -.3, .55, .33, .3); for (const s of [-1, 1]) { H2.kast(PUU, -.55, .33, s * .3 - .03, .55, .62, s * .3 + .03); H2.kast(PUU, s * .55 - .03, .33, -.3, s * .55 + .03, .7, .3); H2.latt(TUME, [s * .45, .16, -.42], [s * .45, .16, .42], .08); } H2.kast(VALGE, -.5, .33, -.25, .5, .45, .25); H2.lopp(hall); hall.position.set(6.3, 0, -2.2); K.g.add(hall); K.lahti(hall); K.takista(5.7, 0, -2.6, 6.9, .7, -1.8);
        // the spinning wheel
        P.raam(4.3, 0, 3.4); for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2, b = (i + 1) / 12 * PI * 2; P.latt(PUU, [Math.cos(a) * .4, .7 + Math.sin(a) * .4, 0], [Math.cos(b) * .4, .7 + Math.sin(b) * .4, 0], .05); if (i < 6) P.latt(TUME, [Math.cos(a) * .4, .7 + Math.sin(a) * .4, 0], [-Math.cos(a) * .4, .7 - Math.sin(a) * .4, 0], .025); } P.latt(TUME, [-.3, 0, 0], [0, .7, 0], .07); P.latt(TUME, [.3, 0, 0], [0, .7, 0], .07); P.kast(PUU, .2, .35, -.1, .9, .42, .1); P.latt(TUME, [.8, 0, 0], [.8, 1, 0], .06); P.kast(0xd8d0c0, .7, .95, -.09, .9, 1.2, .09); P.raam(); K.takista(3.8, 0, 3.15, 5.3, 1.1, 3.65);
        P.lopp(); K.valgus(9, 2.4, 1, 0xffdcaa, 9, 14); K.valgus(x0 + 3, .9, z0 + 1, 0xff8a30, 4, 6);
        const memm = K.inimene({ x: 6.6, z: -.9, a: PI * .85, nimi: 'vanaema Miina', pose: 'seisab', jutt: ['suits käis toast läbi ja leib tuli hea', 'häll kriuksub, laps magab', 'kalja võta, õlut ei paku', 'voodile ei istu, see on pühapäevane tekk', 'minu ajal tehti kõik käsitsi, ka kaklemine', 'pea on terve v, uks oli madal'], look: { top: 0x2f4f8a, hair: 0xe4e4e4, age: 78, female: 1 } });
        let kiik = 0; K.tick((dt, t) => { kiik = Math.max(0, kiik - dt); hall.rotation.x = Math.sin(t * 3) * .16 * Math.min(1, kiik); soe.scale.y = 1 + Math.sin(t * 6) * .2; });
        K.tegu({ id: 'hall', x: 6.3, z: -1.4, r: 1.2, label: 'Kiiguta hälli', fn: () => { kiik = 6; G().say(memm, K.pick(['tasa, ta just jäi magama', 'häll on tühi, aga harjuta', 'laula ka']), 2.4); if (!o.hall) { o.hall = 1; G().add(50, 'kiigutasid hälli'); } } });
        K.tegu({ id: 'kali', x: 12.4, z: -.4, r: 1.3, label: 'Võta kalja', on: () => G().S.hand != 'muhu_kali', fn: () => { G().take('muhu_kali'); G().say(memm, 'joo terviseks', 2); } });
        K.tegu({ id: 'vokk', x: 4.6, z: 2.6, r: 1.3, label: 'Tallu vokki', fn: () => { G().say(G().P, K.pick(['lõng läks sõlme', 'vurr vurr vurr', 'see on nagu jalgratas, mis ei sõida']), 2.4); if (!o.vokk) { o.vokk = 1; G().add(60, 'ketrasid ühe sõlme'); } } });
      } },
      kool: { h: 3, tee(K) {
        pildid(K); const P = Pliiats(K), G = () => K.G, o = K.o, x0 = 122, x1 = 132, z0 = -7.6, z1 = .4, H = 3;
        tuba(K, P, x0, z0, x1, z1, H, 0xd8d0ba, 0x8a6a48);
        uks(P, 127.1, 0, z1 - .02, PI); K.uks(127.1, z1 - .1, PI, { to: null, label: 'Mine õue', w: 1.3 });
        for (const z of [-5.4, -2.4]) { aken(P, x0 + .02, .1, z, PI / 2); aken(P, x1 - .02, .1, z, -PI / 2); }
        // blackboard, the teacher's desk, two rows of benches, a map and a globe
        P.kast(TUME, 124.6, .95, z0, 128.4, 2.3, z0 + .05); P.kast(0x22382c, 124.7, 1.05, z0 + .05, 128.3, 2.2, z0 + .07);
        const t1 = K.silt('AABITS: A B C', 2.4, .4, { bg: '#22382c', fg: '#e8e8e0' }); t1.position.set(126.5, 1.85, z0 + .09); K.g.add(t1);
        laud(K, P, 130.3, -5.8, 1.4, .7); P.raam(130.3, 0, -5.8); P.toru(TUME, .76, .9, .05, .03, 6); P.toru(0x3a6ea8, .9, 1.02, .07, .14, 8); P.toru(0x3a6ea8, 1.02, 1.14, .14, .001, 8); P.raam();
        P.kast(0xd8c89a, 129.4, 1.2, z0, 131.5, 2.4, z0 + .03); for (const [x, y, w, h] of [[129.7, 1.7, .5, .4], [130.4, 1.5, .7, .3], [130.9, 1.9, .4, .3]]) P.kast(0x6a8a52, x, y, z0 + .03, x + w, y + h, z0 + .04);
        for (const x of [123.8, 126, 129.6]) for (const z of [-4.6, -2.9]) { K.asi('koolipink', x, z, PI, { w: 1.4 }); K.iste(x, z + .55, PI, { h: .45 }); P.kast(PUU, x - .6, .4, z + .42, x + .6, .45, z + .68); }
        P.lopp(); K.valgus(127, 2.7, -3, 0xfff0d4, 9, 14);
        const opet = K.inimene({ x: 128.9, z: -6.4, a: -.3, nimi: 'koolmeister Juhan', pose: 'seisab', jutt: ['istu sirgelt', 'tahvel on puhtaks tehtud, ära sodi', 'kes hilines, see kütab ahju', 'talvel tuli igaüks oma haluga', 'kuus korda kuus v. mõtle, mõtle', 'vahetund on siis kui mina ütlen'], look: { top: 0x1c1a1a, hair: 0x5a4030, glasses: 1, age: 49 } });
        K.tegu({ id: 'tahvel', x: 126, z: -6.6, r: 1.5, label: 'Kirjuta tahvlile', fn: () => { const n = o.tahvel = (o.tahvel || 0) + 1; G().say(G().P, K.pick(['KERB ON LOLL', '6 x 6 = õlu', 'MINA OLIN SIIN']), 2.4); G().say(opet, ['kustuta ära', 'nurka! nali, seisa niisama', 'käekiri on nagu kanal'][(n - 1) % 3], 2.6); if (n == 1) G().add(50, 'sodisid tahvlit'); } });
        K.tegu({ id: 'kell', x: 130.3, z: -4.9, r: 1.3, label: 'Helista koolikella', fn: () => { G().varu?.helid?.mangi?.('kell', G().P.p.x, G().P.p.z, .7); G().say(opet, 'VAHETUND. ah, sina helistasid', 2.6); if (!o.kell) { o.kell = 1; G().add(40, 'lasid kooli vahetunnile'); } } });
      } },
      ait: { h: 2.6, tee(K) {
        pildid(K); const P = Pliiats(K), G = () => K.G, o = K.o, x0 = 24.5, x1 = 33.5, z0 = 11.2, z1 = 18.2, H = 2.6;
        tuba(K, P, x0, z0, x1, z1, H, 0x94795a, 0x7a5c3c);
        uks(P, 29.5, 0, z1 - .02, PI); K.uks(29.5, z1 - .1, PI, { to: null, label: 'Mine õue', w: 1.3 });
        // striped skirts on a rail along the back wall, blankets on the sides, stockings
        P.kast(TUME, x0 + .3, 2.02, z0 + .28, x1 - .3, 2.08, z0 + .34);
        for (let i = 0; i < 5; i++) { const x = x0 + 1 + i * 1.75; P.kast(0x1c1a1a, x - .2, 1.9, z0 + .2, x + .2, 2.02, z0 + .4); for (let k = 0; k < 14; k++) { const a = k / 14, b = (k + 1) / 14, c = TRIIP[(k + i * 2) % 7]; P.nel(c, [x - .6 + 1.2 * a, .55, z0 + .42 + (k % 2) * .06], [x - .6 + 1.2 * b, .55, z0 + .42 + ((k + 1) % 2) * .06], [x - .2 + .4 * b, 1.9, z0 + .36], [x - .2 + .4 * a, 1.9, z0 + .36]); } P.nel(0x1c1a1a, [x - .62, .5, z0 + .5], [x + .62, .5, z0 + .5], [x + .62, .57, z0 + .5], [x - .62, .57, z0 + .5]); }
        for (const [s, x] of [[1, x0 + .03], [-1, x1 - .03]]) for (const [z, c] of [[13, 0x1c1a1a], [15.6, 0xe07a22]]) { P.raam(x, 0, z, s * PI / 2); P.kast(c, -.9, .6, 0, .9, 2.2, .02); triibud(P, -.9, .9, .62, .85, .03, 18, z | 0); for (let i = 0; i < 9; i++) { const u = -.55 + (i % 3) * .55, v = 1.15 + (i / 3 | 0) * .36; for (let k = 0; k < 6; k++) { const a = k / 6 * PI * 2; P.kast(TRIIP[(i + (c > 0x800000 ? 4 : 0)) % 5], u + Math.cos(a) * .1 - .045, v + Math.sin(a) * .1 - .045, .02, u + Math.cos(a) * .1 + .045, v + Math.sin(a) * .1 + .045, .03); } P.kast(0xf0ead8, u - .03, v - .03, .02, u + .03, v + .03, .035); } P.raam(); }
        laud(K, P, 27, 14.2, 1.6, .9); for (let i = 0; i < 6; i++) P.kast(TRIIP[i], 26.3 + i * .23, .76, 13.95, 26.48 + i * .23, .82 + (i % 3) * .02, 14.45);
        laud(K, P, 31.2, 14.2, 1.2, .8); for (const [x, c] of [[30.85, 0xc85a80], [31.25, 0xe07a22], [31.6, 0x3f7a3a]]) { P.raam(x, 0, 14.2); P.toru(c, .76, .98, .13, .13, 8); P.toru(0xf0ead8, .98, 1.04, .14, .07, 8); P.raam(); }
        P.lopp(); K.valgus(29, 2.3, 14.5, 0xffe2b8, 9, 12);
        const naine = K.inimene({ x: 31.6, z: 16.2, a: -2.2, nimi: 'näputöömeister Ingel', pose: 'seisab', jutt: ['iga triip on käsitsi kootud', 'oranž on Muhu värv, ära vaidle', 'tekile tikiti lilled, pikk talv oli', 'sukad ka kirjud, et pimedas leiaks', 'seelikut võid proovida, ainult ära söö sellega', 'selle teki peal ei magata, seda vaadatakse'], look: { top: 0xe07a22, hair: 0x8a5a2a, age: 58, female: 1 } });
        let seelik = null; const maha = () => { seelik?.removeFromParent(); seelik = null; };
        K.tegu({ id: 'seelik', x: 28.2, z: 13, r: 1.6, label: () => seelik ? 'Pane seelik ära' : 'Proovi triibuseelikut', fn: () => {
          if (seelik) return maha(); const m = G().ALL[G().who].m, q = seelik = new T.Group(); for (let i = 0; i < 14; i++) { const s = new T.Mesh(new T.CylinderGeometry(.24, .42, .6, 1, 1, true, i / 14 * PI * 2, PI * 2 / 14), new T.MeshBasicMaterial({ color: TRIIP[i % 7], side: T.DoubleSide })); q.add(s); } q.position.y = .66; m.body.add(q); G().hiljem(12, () => { if (seelik === q) maha(); });
          G().say(naine, K.pick(['sobib. täitsa sobib', 'puusad on kitsad, aga käib küll', 'nüüd oled muhulane']), 2.6); if (!o.seelik) { o.seelik = 1; G().add(90, 'proovisid Muhu seelikut'); } } });
      } }
    }, tapp: []
  });
}
