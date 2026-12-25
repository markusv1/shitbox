// Vidula mängumaa at Kaiavere, a summer amusement park: the blue three-lane water slide with its pool, the wooden lookout tower, trampolines, a climbing net with a red pyramid roof, barrel cabins with yellow fronts and a playhouse with a ball pit. Frame: the middle of the park, +z out to the road, -z the barrels and the lake.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X0 = 114268, Z0 = 90305;
  const PUIT = 0x9a7248, SININE = 0x2f7ad0, HELE = 0xbfe2f4, KOLL = 0xf2b82c, PUNA = 0xc8402c, HALL = 0xa8b0b8;
  const TYNNID = [[-47, -10.5, H2, 6], [-37, -14, -.1, 5], [-30, -17, -.45, 6.6], [-17, -25.5, H2 - .25, 6.4], [-4, -26.5, .05, 6], [-9, -13, H2 - .3, 6.4], [-2, -15, .15, 5]];
  const abi = K => {
    const M = c => typeof c == 'number' ? K.mat(c) : c;
    const B = (x0, y0, z0, x1, y1, z1, c, s = false, p) => K.box(x0, y0, z0, x1, y1, z1, M(c), s, p);
    const E = (x, y, z, rx, ry, rz, c, p, n = 8) => K.mesh(new T.SphereGeometry(1, n, Math.max(4, n - 3)).scale(rx, ry, rz), M(c), x, y, z, p || undefined);
    const toru = (a, b, r0, r1, c, p, n = 6) => { const v = new T.Vector3(...a), d = new T.Vector3(...b).sub(v), L = d.length(), m = K.mesh(new T.CylinderGeometry(r1, r0, L, n), M(c), 0, 0, 0, p || undefined); m.position.copy(v).addScaledVector(d, .5); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); return m; };
    const pind = (c, p) => { const g = new T.BufferGeometry(), P = []; for (let i = 1; i < p.length - 1; i++) P.push(...p[0], ...p[i], ...p[i + 1]); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(P.length / 3 * 2, 2)); g.computeVertexNormals(); return K.mesh(g, M(c)); };
    const kaks = (c, p) => { pind(c, p); pind(c, [...p].reverse()); };
    return { M, B, E, toru, pind, kaks };
  };
  const tynn = (K, x, z, a, l) => {
    const { B, E, toru, pind } = abi(K), g = new T.Group(); g.position.set(x, 0, z); g.rotation.y = a; K.g.add(g);
    const r = 1.6, n = 10, p = i => [Math.cos(i / n * PI) * r, Math.sin(i / n * PI) * r * 1.25];
    const nel = (c, q) => { const m = pind(c, q); g.add(m); };
    for (let i = 0; i < n; i++) { const [ax, ay] = p(i), [bx, by] = p(i + 1); nel(HALL, [[ax, ay, l / 2], [ax, ay, -l / 2], [bx, by, -l / 2], [bx, by, l / 2]]); nel(KOLL, [[0, 0, l / 2 - .15], [ax * .94, ay * .94, l / 2 - .15], [bx * .94, by * .94, l / 2 - .15]]); nel(0x7a5a38, [[0, 0, -l / 2 + .15], [bx * .94, by * .94, -l / 2 + .15], [ax * .94, ay * .94, -l / 2 + .15]]); }
    B(-.45, 0, l / 2 - .14, .45, 1.6, l / 2 - .08, 0x4a3426, false, g); for (const [u, v] of [[-.95, .7], [.95, .7], [0, 1.85]]) { E(u, v, l / 2 - .13, .24, .24, .04, 0xf4f0e0, g); E(u, v, l / 2 - .1, .18, .18, .03, 0x2a4a60, g); }
    const s = Math.abs(Math.sin(a)), c = Math.abs(Math.cos(a)); K.takista(x - (r * c + l / 2 * s) * .95, -2, z - (r * s + l / 2 * c) * .95, x + (r * c + l / 2 * s) * .95, 2, z + (r * s + l / 2 * c) * .95);
  };
  const liug = z => { const q = Math.min(1, Math.max(0, z / 9)); return .55 + 4.2 * Math.pow(1 - q, 1.35) + Math.sin(q * PI * 3) * .12 * (1 - q); };
  const torn = (K, lahe) => {
    const { B, toru, pind } = abi(K), x = 20, z = 2, p = (s, t, y) => { const w = 2.3 - y * .1; return [x + s * w, y, z + t * w]; };
    for (const s of [-1, 1]) for (const t of [-1, 1]) toru(p(s, t, -.3), p(s, t, 11), .18, .13, 0xb88a52, null, lahe ? 6 : 4);
    for (let y = 0; y < 9; y += 2.6) for (const [a, b] of [[[-1, 1], [1, 1]], [[1, 1], [1, -1]], [[1, -1], [-1, -1]], [[-1, -1], [-1, 1]]]) { toru(p(...a, y), p(...b, y + 2.6), .07, .07, 0xa87a46, null, 3); toru(p(...b, y), p(...a, y + 2.6), .07, .07, 0xa87a46, null, 3); toru(p(...a, y + 2.6), p(...b, y + 2.6), .09, .09, 0xb88a52, null, 3); }
    B(x - 1.6, 8.9, z - 1.6, x + 1.6, 9.1, z + 1.6, PUIT); for (const s of [-1, 1]) { B(x - 1.55, 9.95, z + s * 1.5, x + 1.55, 10.05, z + s * 1.5 + .06, 0xb88a52); B(x + s * 1.5, 9.95, z - 1.55, x + s * 1.5 + .06, 10.05, z + 1.55, 0xb88a52); }
    const q = [[x - 1.9, 11, z + 1.9], [x + 1.9, 11, z + 1.9], [x + 1.9, 11, z - 1.9], [x - 1.9, 11, z - 1.9]]; for (let i = 0; i < 4; i++) pind(0x8a3a28, [q[i], q[(i + 1) % 4], [x, 12.6, z]]);
  };
  const kere = (K, lahe) => {
    const { B, E, toru, pind, kaks } = abi(K);
    torn(K, lahe);
    B(-27, 4.55, -3.4, -13, 4.75, 0, PUIT); for (const x of [-26.6, -22, -18, -13.4]) for (const z of [-3, -.4]) toru([x, -.3, z], [x, 4.6, z], .14, .14, 0x7a5a38);
    const n = lahe ? 12 : 6;
    for (let k = 0; k < 3; k++) { const x0 = -26 + k * 4.2, x1 = x0 + 3.4; for (let i = 0; i < n; i++) { const a = i / n * 9, b = (i + 1) / n * 9, ya = liug(a), yb = liug(b); pind(i % 2 ? HELE : 0xaed8f0, [[x0, ya, a], [x1, ya, a], [x1, yb, b], [x0, yb, b]].reverse()); for (const x of [x0, x1]) kaks(SININE, [[x, ya - .1, a], [x, yb - .1, b], [x, yb + .5, b], [x, ya + .5, a]]); } if (lahe) for (const z of [2.5, 5.5]) toru([x0 + 1.7, -.3, z], [x0 + 1.7, liug(z) - .15, z], .12, .12, 0x6a7a86); }
    for (let x = -26.8; x <= -13; x += 2.3) B(x, 4.75, -3.4, x + .08, 5.75, -3.32, 0xd0d4d8); B(-27, 5.7, -3.4, -13, 5.8, -3.3, 0xd0d4d8);
    pind(0x46b4dc, [[-28, .32, 16.6], [-12, .32, 16.6], [-12, .32, 8.4], [-28, .32, 8.4]]);
    for (const [x0, z0, x1, z1] of [[-28.4, 16.6, -11.6, 17], [-28.4, 8, -26.2, 8.4], [-28.4, 8.4, -28, 16.6], [-12, 8.4, -11.6, 16.6]]) B(x0, -.3, z0, x1, .45, z1, 0xe8e4d8, true);
    B(-26.2, -.3, 8, -11.6, .45, 8.4, 0xe8e4d8);
    { const x = -3, z = 8; for (const s of [-1, 1]) for (const t of [-1, 1]) toru([x + s * 1.6, -.3, z + t * 1.6], [x + s * 1.3, 4.6, z + t * 1.3], .13, .11, PUIT); B(x - 1.5, 2.3, z - 1.5, x + 1.5, 2.5, z + 1.5, PUIT); B(x - 1.4, 2.5, z - 1.42, x + 1.4, 3.7, z - 1.3, SININE); B(x - 1.42, 2.5, z - 1.4, x - 1.3, 3.5, z + 1.4, KOLL); B(x + 1.3, 2.5, z - 1.4, x + 1.42, 3.5, z + 1.4, PUNA);
      const q = [[x - 1.8, 4.5, z + 1.8], [x + 1.8, 4.5, z + 1.8], [x + 1.8, 4.5, z - 1.8], [x - 1.8, 4.5, z - 1.8]]; for (let i = 0; i < 4; i++) pind(PUNA, [q[i], q[(i + 1) % 4], [x, 6.2, z]]);
      if (lahe) { for (let i = 0; i <= 8; i++) { const u = i / 8, x0 = x - 1.4 + u * 2.8; toru([x0, 2.45, z + 1.5], [x - 2.4 + u * 4.8, .05, z + 4.4], .025, .025, 0x1f9a94, null, 3); } for (let j = 1; j < 6; j++) { const v = j / 6; toru([x - 1.4 - v, 2.45 - v * 2.4, z + 1.5 + v * 2.9], [x + 1.4 + v, 2.45 - v * 2.4, z + 1.5 + v * 2.9], .025, .025, 0x1f9a94, null, 3); } } }
    for (const [x, z, a, l] of lahe ? TYNNID : TYNNID.slice(1, 5)) tynn(K, x, z, a, l);
    { const x0 = 4, x1 = 14, z0 = -2, z1 = 6; B(x0, -.3, z0, x1, 3.4, z1, KOLL); if (lahe) for (let x = x0 + .5; x < x1; x += 1.1) { B(x, 0, z1, x + .08, 3.4, z1 + .03, 0xd89a1c); }
      for (const [a, b, c] of [[z1 + .7, z0 - .7, 1]]) { pind(PUNA, [[x0 - .5, 3.3, a], [x1 + .5, 3.3, a], [x1 + .5, 5.6, 2], [x0 - .5, 5.6, 2]]); pind(PUNA, [[x1 + .5, 3.3, b], [x0 - .5, 3.3, b], [x0 - .5, 5.6, 2], [x1 + .5, 5.6, 2]]); }
      pind(KOLL, [[x1, 3.4, z1], [x1, 3.4, z0], [x1, 5.5, 2]]); pind(KOLL, [[x0, 3.4, z0], [x0, 3.4, z1], [x0, 5.5, 2]]);
      if (lahe) { B(8, 0, z1, 10, 2.5, z1 + .07, 0x2a4a80); B(8.96, 0, z1 + .07, 9.04, 2.5, z1 + .09, 0xf4f0e0); for (const x of [5, 11.4]) { B(x, 1, z1, x + 1.6, 2.4, z1 + .06, 0xf4f0e0); B(x + .12, 1.12, z1 + .06, x + 1.48, 2.28, z1 + .08, 0x3a6a90); } const s = K.silt('MÄNGUTUBA', 3.4, .6, { bg: '#2f7ad0' }); s.position.set(9, 3, z1 + .09); } }
  };
  const batuut = (K, x, z, r) => { const { toru } = abi(K); K.mesh(new T.CylinderGeometry(r, r, .06, 14), K.mat(0x1c1c22), x, .46, z); K.mesh(new T.TorusGeometry(r + .08, .14, 5, 16), K.mat(SININE), x, .48, z).rotation.x = H2; for (let i = 0; i < 6; i++) { const a = i / 6 * PI * 2, X = x + Math.sin(a) * r, Z = z + Math.cos(a) * r; toru([X, -.3, Z], [X, .46, Z], .05, .05, 0x8a9094); toru([X, .46, Z], [x + Math.sin(a) * (r + .1), 1.9, z + Math.cos(a) * (r + .1)], .035, .035, 0x8a9094); const b = a + PI / 3; if (i != 0 && i != 5) toru([x + Math.sin(a) * (r + .1), 1.85, z + Math.cos(a) * (r + .1)], [x + Math.sin(b) * (r + .1), 1.85, z + Math.cos(b) * (r + .1)], .02, .02, 0x1c1c22); } };
  const tuju = (K, t) => K.G?.say(K.G.P, t, 2.2);
  const soit = (K, f, o = {}) => {
    const R = K.soidud ||= { r: null }, G = K.G, q = (p) => { const c = G.koht(K, p[0], p[2], p[3], p[1]); return c; };
    const p = f(0), c = q(p), v = q(o.out);
    G.P.sc = { x: c.x, y: c.y, z: c.z, face: c.face, pose: o.pose, eye: o.eye ?? 1.3, cam: [K.raam.a + (o.cam?.[0] ?? PI), o.cam?.[1] ?? .25, o.cam?.[2] ?? 6], out: [v.x, v.y, v.z, v.face] };
    const sc = G.P.sc; if (o.vaade) sc.vaade = (cam, dt) => { const [a, b] = o.vaade(R.r?.t || 0).map(p => G.koht(K, p[0], p[2], 0, p[1])); cam.position.set(a.x, a.y, a.z); cam.lookAt(b.x, b.y, b.z); }; R.r = { t: 0, sc, lopp: () => { R.r = null; if (G.P.sc === sc) { G.P.sc = null; G.P.p.set(v.x, v.y, v.z); G.P.v.set(0, 0, 0); } o.lopp?.(); }, samm: dt => { const p = f(R.r.t += dt); if (!p) return R.r.lopp(); const c = q(p); sc.x = c.x; sc.y = c.y; sc.z = c.z; sc.face = c.face; } };
  };
  const soidud = K => { K.tick(dt => { const R = K.soidud; if (!R?.r) return; if (K.G.P.sc !== R.r.sc) R.r = null; else R.r.samm(dt); }); };
  const maha = (K, label = 'Tule maha') => K.tegu({ id: 'maha', sc: 1, label, fn: () => K.soidud?.r?.lopp() });
  const hyppa = (K, x, z, y, out, cam) => { let kõrg = 1.1, n = 0; soit(K, t => { n = t; return t > 30 ? null : [x, y + Math.abs(Math.sin(t * 2.9)) * kõrg, z, t * .4]; }, { out, cam, pose: (m, t) => { m.armL.rotation.z = 2.2 + Math.sin(t * 5.8) * .4; m.armR.rotation.z = -m.armL.rotation.z; m.legL.rotation.x = -.25; m.legR.rotation.x = .25; }, lopp: () => { if (n > 3) K.G.add(20, 'hüppasid batuudil'); } }); return v => { kõrg = v; }; };

  Koht({
    id: 'kaiavere_mangumaa', nimi: 'Vidula mängumaa', x: X0, z: Z0, a: -.628, r: 62, kaugus: 450, etak: [9123969, 9123976, 9123974, 9123979, 9123983, 9123986, 9123987], takso: [114230, 90375.5, .94],
    valis(K) {
      const { B, E, toru, pind, M } = abi(K), o = K.o, G = () => K.G, say = (w, t, s = 2.4) => K.G?.say(w, t, s), tegu = (id, x, z, label, fn, r = 1.8, y = 0) => K.tegu({ id, x, z, y, r, label, fn });
      kere(K, 1); soidud(K);
      K.takista(4, -2, -2, 14, 4, 6); K.takista(-26.8, -2, -3.2, -13.2, 1.1, 7.9); for (const s of [-1, 1]) for (const t of [-1, 1]) { K.ring(20 + s * 2.3, 2 + t * 2.3, .25, -1, 8); K.ring(-3 + s * 1.6, 8 + t * 1.6, .2, -1, 4); } K.takista(-4.5, 0, 6.5, -1.5, 3, 9.5);
      for (const x of [-4, 4]) { toru([x, -.3, 30], [x, 4, 30], .25, .25, x < 0 ? PUNA : SININE, null, 8); K.ring(x, 30, .3, -1, 4); E(x, 4.3, 30, .45, .45, .45, KOLL); }
      B(-4, 3.2, 29.9, 4, 4.1, 30.1, KOLL); for (const a of [0, PI]) { const s = K.silt('VIDULA MÄNGUMAA', 7.4, .9, { bg: '#c8402c' }); s.position.set(0, 3.65, 30 + (a ? -.13 : .13)); s.rotation.y = a; }
      for (const [a, b] of [[-30, -4.4], [4.4, 26]]) { for (let x = a; x <= b; x += 1.4) B(x - .06, -.3, 29.94, x + .06, 1, 30.06, PUIT); B(a, .75, 29.96, b, .86, 30.04, PUIT); B(a, .35, 29.96, b, .46, 30.04, PUIT); K.takista(a, -2, 29.9, b, 1.1, 30.1); }
      { B(5.5, 0, 22.4, 8.5, 1, 23.4, SININE, true); B(5.4, 1, 22.3, 8.6, 1.08, 23.5, 0xf4f0e0); for (const x of [5.6, 8.4]) toru([x, 0, 22.5], [x, 2.6, 22.5], .05, .05, 0xd0d4d8); for (let i = 0; i < 6; i++) pind(i % 2 ? PUNA : 0xf4f0e0, [[5.3 + i * .57, 2.4, 24], [5.87 + i * .57, 2.4, 24], [5.87 + i * .57, 2.8, 22.3], [5.3 + i * .57, 2.8, 22.3]]); toru([6.3, 1.08, 23], [6.3, 1.4, 23], .02, .16, 0xd8a050); E(6.3, 1.52, 23, .17, .17, .17, 0xf0a0b0); toru([7.6, 1.08, 23], [7.6, 1.4, 23], .02, .16, 0xd8a050); E(7.6, 1.52, 23, .17, .17, .17, 0xf4ecc0); }
      const muuja = K.inimene({ x: 7, z: 21.6, a: 0, nimi: 'jäätisetädi Ruth', pose: 'seisab', jutt: ['vanilje või vanilje', 'jäätis sulab, otsusta', 'märjalt liumäele, kuivalt kassasse'], look: { top: 0xf0a0b0, hair: 0xb0a090, age: 57 } });
      tegu('jaatis', 7, 24.3, 'Osta jäätis (2 €)', () => { if (!G().maksa(2)) return G().toast('raha on otsas', 'bad'); G().fx('gulp'); say(G().P, K.pick(['külm ajusse', 'see oli hea ja lühike', 'habemesse jäi pool']), 2.2); }, 1.4);
      K.inimene({ x: -9.6, z: 12, a: -H2, nimi: 'vetelvalve Sass', pose: 'seisab', jutt: ['basseinis ei jookse', 'liumäel istudes, mitte peaga', 'vesi on 19 kraadi. julge mees', 'habe ei ole ujumisvahend'], look: { top: 0xd6342c, hair: 0xd8b060, age: 24 } });
      for (const z of [19.5, 21.5]) { B(-24, .34, z - .25, -20, .45, z + .25, KOLL); for (const x of [-23.6, -20.4]) B(x - .1, 0, z - .2, x + .1, .34, z + .2, 0x8a9094); K.takista(-24, -1, z - .25, -20, .55, z + .25); }
      for (const [x, z, a] of [[-23, 19.5, PI], [-21, 21.5, 0]]) K.iste(x, z, a, { h: .45 });
      tegu('liug', -12, 1, 'Lase liugu', () => { say(G().P, K.pick(['ÜKS KAKS KOLM', 'ma ei karda. ma karjun', 'keegi hoidku mu mütsi']), 1.6); let sp = 0; soit(K, t => { if (t < 1) return [-19.9, liug(0) - .3, .1, 0]; const z = .1 + (t - 1) * (t - 1) * 2.2; if (z >= 10.6) { sp = 1; return null; } return [-19.9, z < 9 ? liug(z) - .3 : Math.max(-.1, .5 - (z - 9) * .5), z, 0]; }, { out: [-19.9, 0, 18.1, 0], vaade: t => [[-10, 6.5, 17], [-19.9, 2, 5]], pose: m => G().sitLow?.(m, 0), lopp: () => { if (!sp) return; G().fx('splash'); tuju(K, K.pick(['SPLÄRTS', 'vesi ninas, elu parim', 'püksid jäid peaaegu üles', 'uuesti, kohe'])); o.liug = (o.liug || 0) + 1; G().add(o.liug == 1 ? 35 : 5, 'lasid liugu'); } }); }, 2);
      for (const [x, z] of [[14, 14], [20, 13], [17, 19.5], [23, 19]]) { batuut(K, x, z, 1.9); K.ring(x, z, 1.95, -1, 2); }
      let korg = null; tegu('batuut', 14, 16.8, 'Roni batuudile', () => { korg = hyppa(K, 14, 14, .5, [14, 0, 16.8, PI], [.2, .2, 7]); tuju(K, 'kõht on veel täis v'); }, 1.6);
      K.tegu({ id: 'korgem', sc: 1, on: () => K.soidud?.r && K.G.P.p.y - K.raam.y < 4 && Math.abs(K.G.koht(K, 14, 14).x - K.G.P.sc.x) < 1, label: 'Hüppa kõrgemale', fn: () => { korg?.(2.4); tuju(K, K.pick(['ÜÜÜ', 'ma näen järve', 'kõht jäi alla'])); } });
      maha(K);
      tegu('torn', 20, 5.4, 'Roni torni', () => { soit(K, t => t > 90 ? null : [20, 9.1, 2, t * .12], { out: [20, 0, 5.4, PI], vaade: t => [[20, 13.4, 2], [20 + Math.sin(2.4 + t * .12) * 20, 6, 2 + Math.cos(2.4 + t * .12) * 20]] }); tuju(K, 'trepp on pikem kui paistab'); if (!o.torn) { o.torn = 1; G().hiljem?.(3, () => { tuju(K, 'siit näeb Kaiavere järve'); G().add(30, 'ronisid vaatetorni'); }); } }, 1.8);
      tegu('vork', -3, 13.2, 'Roni võrku', () => { soit(K, t => { const q = Math.min(1, t / 3), r = t > 6 ? Math.min(1, (t - 6) / 3) : 0, k = q - r; return t > 9 ? null : [-3, k * 2.45, 12.4 - k * 3.4, r ? 0 : PI]; }, { out: [-3, 0, 13.2, 0], cam: [.5, .3, 7], pose: (m, t) => { m.armL.rotation.x = -2.2 + Math.sin(t * 6) * .5; m.armR.rotation.x = -2.2 - Math.sin(t * 6) * .5; m.legL.rotation.x = -.5 + Math.sin(t * 6) * .4; m.legR.rotation.x = -.5 - Math.sin(t * 6) * .4; }, lopp: () => { o.vork = (o.vork || 0) + 1; if (o.vork == 1) G().add(20, 'vallutasid võrgu'); } }); tuju(K, 'võrk on tehtud lastele ja meile'); });
      tegu('tynn', -15, -20, 'Koputa tünnile', () => { G().fx('hit'); say(G().P, K.pick(['keegi norskab vastu', 'tühi. kaikub', 'tünnis magamine, unistus']), 2.2); }, 3);
      K.uks(9, 6.1, 0, { to: 'tuba', label: 'Astu mängutuppa', w: 2 });
    },
    kauge(K) { World.ground(X0, Z0); kere(K, 0); },
    sees: {
      tuba: { h: 4, valgus: { taevas: 0xfff6e8, maa: 0x9a8a78 }, tee(K) {
        const { B, E, toru, pind, M } = abi(K), o = K.o, G = () => K.G, say = (w, t, s = 2.4) => K.G?.say(w, t, s), tegu = (id, x, z, label, fn, r = 1.4) => K.tegu({ id, x, z, r, label, fn });
        soidud(K);
        K.pind(4, -2, 16, 6, 0); B(4, -.2, -2, 16, 0, 6, 0x5a9a6a);
        K.sein(4, -2.05, 16, -2.05, { h: 4, m: K.mat(0x9ad0ee) }); K.sein(4, 6.05, 16, 6.05, { h: 4, m: K.mat(0xf6d880) }); K.sein(3.95, -2, 3.95, 6, { h: 4, m: K.mat(0xf2a878) }); K.sein(16.05, -2, 16.05, 6, { h: 4, m: K.mat(0xb0dc9a) });
        B(4, 4, -2, 16, 4.1, 6, 0xf6f2e8);
        for (const [x, y, c] of [[5.4, 3, KOLL], [7.2, 2.6, PUNA], [12.6, 3.1, SININE], [14.6, 2.7, KOLL]]) E(x, y, -1.95, .45, .45, .05, c);
        for (const [x0, z0, x1, z1] of [[4, 2.2, 8, 2.45], [7.75, -2, 8, 2.2]]) B(x0, 0, z0, x1, .45, z1, PUNA, true);
        const VARV = [PUNA, KOLL, SININE, 0x3fa04a], pallid = []; for (let c = 0; c < 4; c++) { const m = new T.InstancedMesh(new T.IcosahedronGeometry(.16, 0), K.mat(VARV[c], { emissive: VARV[c], emissiveIntensity: .12 }), 55), d = new T.Object3D(); for (let i = 0; i < 55; i++) { d.position.set(4.2 + K.rnd() * 3.4, .1 + K.rnd() * .28, -1.8 + K.rnd() * 3.8); d.updateMatrix(); m.setMatrixAt(i, d.matrix); } m.computeBoundingSphere(); K.g.add(m); K.lahti(m); pallid.push(m); }
        let loik = 0; tegu('pallid', 8.5, .2, 'Hüppa pallimerre', () => { loik = 1; G().fx('splash'); say(G().P, K.pick(['ma olen merel', 'siit leidsin soki', 'keegi on siia pirni kaotanud', 'kuivale ujumine']), 2.4); o.pall = (o.pall || 0) + 1; if (o.pall == 1) G().add(20, 'käisid pallimeres'); }, 1.3);
        batuut(K, 13.6, 0, 1.3); K.ring(13.6, 0, 1.35, 0, 2);
        tegu('tubabatuut', 13.6, 2, 'Hüppa batuudil', () => { const k = hyppa(K, 13.6, 0, .5, [13.6, 0, 2, PI], [.3, .15, 4]); k(.8); });
        maha(K);
        B(10.2, 0, -1.4, 11.6, .85, .8, 0x2a4a80, true); B(10.3, .85, -1.3, 11.5, .88, .7, 0xf4f8fa); B(10.3, .88, -.32, 11.5, .885, -.28, PUNA); for (const [z, c] of [[-1.05, SININE], [.45, PUNA]]) toru([10.9, .88, z], [10.9, .98, z], .11, .07, c, null, 10);
        const litter = K.mesh(new T.CylinderGeometry(.07, .07, .03, 10), K.mat(0x151517), 10.9, .9, -.3); K.lahti(litter); let mang = 0;
        tegu('hoki', 10.9, 1.5, 'Mängi õhuhokit', () => { if (mang > 0) return; mang = 4; G().fx('hit'); G().hiljem?.(4, () => { const v = Math.random() < .5; G().fx(v ? 'big' : 'bad'); say(G().P, v ? 'VÄRAV. 7:6' : 'kaotasin lapsele. ta on 6', 2.4); if (v) G().add(20, 'võitsid õhuhokis'); }); });
        for (const x of [12.4, 14.4]) { B(x - .8, 0, 4.8, x + .8, .45, 5.4, PUIT, true); K.iste(x, 5, PI, { h: .45 }); }
        B(4.1, 0, 3.6, 4.7, 1.6, 4.6, 0x2b2a2e, true); B(4.7, .9, 3.9, 4.73, 1.3, 4.3, K.mat(0x8ad0ff, { emissive: 0x2a6a9a }));
        tegu('kohv', 5.4, 4.1, 'Võta kohv (1 €)', () => { if (!G().maksa(1)) return G().toast('raha on otsas', 'bad'); G().fx('gulp'); say(G().P, 'lapsevanema kütus', 2); }, 1.2);
        K.inimene({ x: 14.4, z: 5, a: PI, nimi: 'väsinud isa', pose: 'istub', jutt: ['kolmas tund. ma elan siin', 'ärge öelge lapsele, et me läheme', 'ma magan silmad lahti'], look: { top: 0x55606c, age: 39 } });
        K.inimene({ x: 6, z: 4.4, a: 2.4, nimi: 'mängujuht Kati', pose: 'seisab', jutt: ['sokid jalga, king ära', 'pallimeres ei sööda', 'suured mehed hüppavad ettevaatlikult'], look: { top: 0x2f7ad0, hair: 0x7a3a20, age: 22 } });
        B(8, 0, 5.95, 10, 2.5, 6, 0x2a4a80); K.uks(9, 5.9, PI, { to: null, label: 'Mine välja', w: 2 });
        K.valgus(7, 3.5, 1, 0xfff0d8, 7, 11); K.valgus(13, 3.5, 2, 0xfff0d8, 7, 11);
        K.tick((dt, t) => { if (loik > 0) { loik = Math.max(0, loik - dt * .7); pallid.forEach((m, i) => m.position.y = Math.abs(Math.sin(t * 9 + i * 1.6)) * loik * .35); } if (mang > 0) { mang -= dt; litter.position.set(10.9 + Math.sin(t * 9) * .45, .9, -.3 + Math.sin(t * 5.3) * .8); } else litter.position.set(10.9, .9, -.3); });
      } }
    }
  });
}
