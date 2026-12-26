// Valga Jaani kirik: the oval church with the mansard roof, the helmet tower on the north side and the organ inside. Frame: the middle of the house, +x east (the altar), +z south, the tower at -z.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const SEIN = 0xece4cc, VALGE = 0xf8f6ee, KLAAS = 0x2e4150, KATUS = 0x9a4a36, KATUS2 = 0x8a4030, TUME = 0x3a342e, VASK = 0x3f5a52, KIVI = 0x9a968c, PUIT = 0x8a5a30;
  const P = [[-14.33, 13.14], [-19.96, 6.13], [-19.98, -2.99], [-12.87, -9.22], [12.9, -8.7], [19.97, -2.48], [19.41, 7.05], [13.34, 13.15]];
  const tyk = list => { const p = [], u = []; for (const q of list) for (const k of q.length == 3 ? [0, 1, 2] : [0, 1, 2, 0, 2, 3]) { p.push(...q[k]); u.push(q[k][0] * .2, q[k][1] * .2); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); g.computeVertexNormals(); return g; };
  const valja = (q, c = [0, 8, 2]) => { const [a, b, d] = q, u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [d[0] - a[0], d[1] - a[1], d[2] - a[2]], n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; return n[0] * (a[0] - c[0]) + n[1] * (a[1] - c[1]) + n[2] * (a[2] - c[2]) < 0 ? [...q].reverse() : q; };
  const rong = (y, s) => P.map(([x, z]) => [x * s, y, 2 + (z - 2) * s]);
  const vahe = (K, a, b, col) => { for (let i = 0; i < a.length; i++) { const j = (i + 1) % a.length; K.mesh(tyk([valja([a[i], a[j], b[j], b[i]], [0, a[i][1] - 6, 2])]), K.mat(col(i))); } };
  const orel = K => { const g = K.G, o = K.o; o.orel = (o.orel || 0) + 1; g.fx('horn'); g.say(g.P, K.pick(['see bass käis neerudest läbi', 'ilus, isegi Torja vaikis', 'poisid, kuulame lõpuni']), 3); if (o.orel == 1) g.add(30, 'kuulasid Valga orelit'); };
  Koht({
    id: 'valga_kirik', nimi: 'Valga Jaani kirik', x: 78826, z: 182284, a: .1634, r: 55, kaugus: 600, etak: [497473], jata: false, takso: [78858, 182300, -1.57], tapp: [],
    kauge(K) { K.mesh(new T.BoxGeometry(9, 25, 7), K.mat(SEIN), 0, 12.5, -12.5); K.mesh(new T.ConeGeometry(3.6, 15, 8), K.mat(VASK), 0, 32.5, -12.5); K.mesh(new T.BoxGeometry(36, 9, 19), K.mat(SEIN), 0, 4.5, 2); K.mesh(new T.ConeGeometry(14, 6, 8), K.mat(KATUS), 0, 12, 2).scale.set(1.5, 1, .8); },
    valis(K) {
      const c = K.mat, B = (x0, y0, z0, x1, y1, z1, m, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(m), s);
      for (let i = 0; i < P.length; i++) {
        const [x0, z0] = P[i], [x1, z1] = P[(i + 1) % P.length], L = Math.hypot(x1 - x0, z1 - z0), tx = (x1 - x0) / L, tz = (z1 - z0) / L; let nx = -tz, nz = tx; if (nx * (x0 + x1) / 2 + nz * ((z0 + z1) / 2 - 2) < 0) { nx = -nx; nz = -nz; }
        const a = Math.atan2(-tz, tx), osa = (q, o, w, y0, y1, d, col, s = false) => K.kastR(x0 + tx * q + nx * o, z0 + tz * q + nz * o, a, w / 2, d / 2, y0, y1, c(col), s);
        osa(L / 2, -.25, L, -.5, 9, .5, SEIN, true); osa(L / 2, .03, L + .1, -.5, .9, .1, KIVI); osa(L / 2, .12, L + .3, 8.7, 9.15, .3, VALGE);
        for (const q of [.3, L - .3]) for (let y = 1; y < 8.3; y += .62) osa(q, .05, y % 1.24 > .6 ? .6 : .46, y, y + .5, .1, VALGE);
        const n = Math.max(1, Math.round((L - 2) / 4.2)), ees = i == P.length - 1;
        for (let k = 0; k < n; k++) {
          const q = (k + .5) * (L - 1.4) / n + .7; if (ees && Math.abs(q - L / 2) < 4) continue;
          osa(q, .03, 1.85, 1.6, 5.9, .06, VALGE); osa(q, .065, 1.55, 1.75, 5.75, .04, KLAAS); osa(q, .09, .07, 1.75, 5.75, .03, VALGE); for (let y = 2.3; y < 5.7; y += .65) osa(q, .09, 1.55, y, y + .06, .03, VALGE);
          for (const [r, o, col] of [[.72, .04, VALGE], [.55, .07, KLAAS]]) { const d = K.mesh(new T.CylinderGeometry(r, r, .06, 12), c(col), x0 + tx * q + nx * o, 7.3, z0 + tz * q + nz * o); d.rotation.order = 'YXZ'; d.rotation.set(H2, Math.atan2(nx, nz), 0); d.scale.x = 1.15; d.scale.z = .8; }
        }
      }
      for (const x of [-3, -1.6, 1.6, 3]) { B(x - .28, -.3, 13.1, x + .28, 6.2, 13.6, VALGE); B(x - .36, 6.2, 13.1, x + .36, 6.5, 13.7, VALGE); }
      B(-3.5, 6.5, 13.1, 3.5, 7.2, 13.75, VALGE); K.mesh(tyk([[[-3.5, 7.2, 13.75], [3.5, 7.2, 13.75], [0, 9, 13.75]]]), c(SEIN)); for (const s of [-1, 1]) K.mesh(tyk([valja([[s * 3.8, 7.2, 13.9], [0, 9.2, 13.9], [0, 9.2, 13], [s * 3.8, 7.2, 13]], [0, 6, 13.4])]), c(KATUS));
      B(-1.15, 0, 13.12, 1.15, 3.6, 13.17, VALGE); B(-1, 0, 13.17, 1, 2.9, 13.2, PUIT); B(-.02, 0, 13.2, .02, 2.9, 13.22, TUME); K.mesh(new T.CircleGeometry(1, 10, 0, PI), c(KLAAS), 0, 2.95, 13.21);
      B(-3.5, -.4, 13.1, 3.5, .06, 14.6, KIVI);
      const R = [rong(9.15, 1.045), rong(10.5, .93), rong(12.6, .76), rong(15.4, .36), rong(15.9, .04)];
      for (let k = 0; k < 4; k++) vahe(K, R[k], R[k + 1], i => k > 1 ? KATUS2 : i % 2 ? KATUS : KATUS2);
      for (const [x, z, a] of [[-9, 10.6, 0], [0, 10.6, 0], [9, 10.6, 0], [-9, -6.4, PI], [9, -6.2, PI], [-16.9, 2, -H2], [17, 2.2, H2]]) { K.kastR(x, z, a, .7, .6, 10, 11.4, c(SEIN), false); K.kastR(x, z, a, .85, .75, 11.4, 11.65, c(TUME), false); K.kastR(x + Math.sin(a) * .62, z + Math.cos(a) * .62, a, .4, .02, 10.35, 11.2, c(KLAAS), false); }
      const aste = (hw, hd, y0, y1) => { B(-hw, y0, -12.5 - hd, hw, y1, -12.5 + hd, SEIN); B(-hw - .25, y1 - .35, -12.75 - hd, hw + .25, y1, -12.25 + hd, VALGE); for (const x of [-hw, hw]) for (const z of [-12.5 - hd, -12.5 + hd]) B(x - .3, y0, z - .3, x + .3, y1 - .3, z + .3, VALGE); };
      aste(4.5, 3.5, -.5, 12.5); aste(3.6, 3, 12.5, 19); aste(3, 2.8, 19, 25.5); K.takista(-4.5, -.5, -16, 4.5, 6, -9);
      const aknad = (hw, hd, y, w, h) => { for (const [x, z, a] of [[0, -12.5 - hd, PI], [hw, -12.5, H2], [-hw, -12.5, -H2], [0, -12.5 + hd, 0]]) { if (a == 0 && y < 9) continue; const X = x + Math.sin(a) * .04, Z = z + Math.cos(a) * .04; K.kastR(X, Z, a, w / 2 + .15, .03, y - .15, y + h + .15, c(VALGE), false); K.kastR(X + Math.sin(a) * .03, Z + Math.cos(a) * .03, a, w / 2, .03, y, y + h, c(KLAAS), false); } };
      aknad(4.5, 3.5, 4.5, 1.4, 3); aknad(3.6, 3, 14, 1.6, 3.2);
      for (const [x, z, a] of [[0, -15.33, PI], [3.03, -12.5, H2], [-3.03, -12.5, -H2], [0, -9.67, 0]]) { const s = Math.sin(a), q = Math.cos(a), k = (r, o, col) => { const d = K.mesh(new T.CylinderGeometry(r, r, .08, 16), c(col), x + s * o, 22.5, z + q * o); d.rotation.order = 'YXZ'; d.rotation.set(H2, a, 0); }; k(1.35, .02, TUME); k(1.15, .06, VALGE); K.kastR(x + s * .13, z + q * .13, a, .05, .02, 22.5, 23.4, c(TUME), false); K.kastR(x + s * .13 + q * .3, z + q * .13 - s * .3, a, .32, .02, 22.45, 22.55, c(TUME), false); }
      const kiiver = (r0, r1, y0, y1, col = VASK) => K.mesh(new T.CylinderGeometry(r1, r0, y1 - y0, 8), c(col), 0, (y0 + y1) / 2, -12.5);
      kiiver(4, 3.2, 25.5, 26.4); kiiver(3.2, 3.4, 26.4, 28); kiiver(3.4, 1.4, 28, 30.5); kiiver(1.3, 1.3, 30.5, 33, SEIN); kiiver(1.8, .9, 33, 34.2); kiiver(.9, .12, 34.2, 38.5); K.mesh(K.sph(.3), c(0xd8b040), 0, 38.8, -12.5); B(-.05, 39, -12.55, .05, 40.6, -12.45, 0xd8b040); B(-.45, 39.9, -12.55, .45, 40.05, -12.45, 0xd8b040);
      B(-1.1, 0, -16.08, 1.1, 3.2, -16.02, VALGE); B(-.9, 0, -16.12, .9, 2.8, -16.08, PUIT);
      K.uks(0, 13.25, 0, { to: 'saal', label: 'Astu kirikusse', w: 2 }); K.uks(0, -16.15, PI, { to: 'saal', label: 'Astu torni alt sisse', w: 1.6 });
      for (const x of [-8, 8]) { B(x - .9, .4, 14.4, x + .9, .48, 14.85, PUIT); B(x - .9, .6, 14.35, x + .9, 1, 14.42, PUIT); for (const e of [-.75, .75]) B(x + e - .05, 0, 14.4, x + e + .05, .4, 14.8, TUME); K.takista(x - .9, 0, 14.35, x + .9, .9, 14.85); K.iste(x, 14.65, 0, { h: .48 }); }
      K.tegu({ id: 'tornikell', x: 6.2, z: -13, r: 1.6, label: 'Vaata tornikella', fn() { const g = K.G; g.say(g.P, K.pick(['kell on käimas, mina mitte', 'neli numbrilauda, ikka hilined', 'keskpäeval mängib torn ise'])); } });
    },
    sees: {
      saal: {
        h: 9, tee(K) {
          const c = K.mat, G = () => K.G, B = (x0, y0, z0, x1, y1, z1, m, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(m), s), RX = 18.4, RZ = 10, CZ = 2, H = 9;
          const HELE = 0xf4efe0, KULD = 0xd8b040, PINK = 0xd8d2c0;
          K.pind(-RX - .3, CZ - RZ - 1.5, RX + .3, CZ + RZ + .3, 0);
          const ov = (a, f = 1) => [Math.cos(a) * RX * f, CZ + Math.sin(a) * RZ * f], N = 28;
          for (const [y, col, up] of [[-.02, 0x9a7a54, true], [H, HELE, false]]) K.mesh(tyk(Array.from({ length: N }, (_, i) => { const [x0, z0] = ov(i * 2 * PI / N, 1.02), [x1, z1] = ov((i + 1) * 2 * PI / N, 1.02), m = [0, y, CZ]; return up ? [m, [x1, y, z1], [x0, y, z0]] : [m, [x0, y, z0], [x1, y, z1]]; })), c(col));
          B(-RX + .5, 0, CZ - .9, RX - 4, .012, CZ + .9, 0x8a2a28);
          for (let i = 0; i < N; i++) { const [x0, z0] = ov(i * 2 * PI / N), [x1, z1] = ov((i + 1) * 2 * PI / N); K.sein(x0, z0, x1, z1, { h: H, t: .3, m: c(HELE) }); const mx = (x0 + x1) / 2, mz = (z0 + z1) / 2, a = Math.atan2(-(z1 - z0), x1 - x0), L = Math.hypot(x1 - x0, z1 - z0), s = Math.sign(-Math.sin(a) * mx - Math.cos(a) * (mz - CZ)), nx = Math.sin(a) * s, nz = Math.cos(a) * s;
            if (i % 2 == 0 && Math.abs(mx) < 16 && (Math.abs(mx) > 2.5 || mz < CZ && Math.abs(mx) > 2)) { const k = (w, y0, y1, o, col) => K.kastR(mx + nx * o, mz + nz * o, a, Math.min(w, L - .2) / 2, .02, y0, y1, c(col, col == 0xbfd8ee ? { emissive: 0x6a8ab0 } : undefined), false); k(1.7, 1.5, 5.8, .17, VALGE); k(1.45, 1.65, 5.65, .2, 0xbfd8ee); k(.06, 1.65, 5.65, .23, VALGE); for (let y = 2.3; y < 5.5; y += .7) k(1.45, y, y + .05, .23, VALGE); k(.95, 6.9, 7.8, .17, VALGE); k(.75, 7.02, 7.68, .2, 0xbfd8ee); } }
          K.uks(0, CZ + RZ - .25, PI, { to: null, label: 'Mine õue', w: 2 }); K.uks(0, CZ - RZ + .25, 0, { to: null, label: 'Mine torni kaudu õue', w: 1.6, id: 'pohi' }); K.uks(3, CZ - RZ + .5, 0, { to: 'torn', label: 'Roni torni', w: 1.1 }); B(2.4, 0, CZ - RZ + .16, 3.6, 2.4, CZ - RZ + .24, PUIT);
          B(14, 0, CZ - 4, 17.6, .3, CZ + 4, 0xb8a488); K.pind(14, CZ - 4, 17.6, CZ + 4, .3);
          B(15.9, .3, CZ - 1.3, 16.7, 1.35, CZ + 1.3, VALGE, true); B(15.85, 1.35, CZ - 1.4, 16.75, 1.42, CZ + 1.4, 0x8a2a28);
          for (const z of [-2.3, -1.6, 1.6, 2.3]) { K.mesh(new T.CylinderGeometry(.2, .24, 5.2, 10), c(VALGE), 17.3, 2.9, CZ + z); B(17.05, 5.5, CZ + z - .28, 17.6, 5.75, CZ + z + .28, KULD); }
          B(17.2, 5.75, CZ - 2.8, 17.8, 6.3, CZ + 2.8, VALGE); K.mesh(tyk([[[17.2, 6.3, CZ - 2.8], [17.2, 6.3, CZ + 2.8], [17.2, 7.6, CZ]]]), c(HELE)); B(17.5, 1.8, CZ - 1.25, 17.65, 5, CZ + 1.25, KULD); B(17.45, 1.95, CZ - 1.1, 17.5, 4.85, CZ + 1.1, 0x33415a); B(17.42, 2.3, CZ - .09, 17.45, 4.4, CZ + .09, KULD); B(17.42, 3.55, CZ - .6, 17.45, 3.73, CZ + .6, KULD);
          for (let z = -3.9; z <= 3.9; z += .39) if (Math.abs(z) > .9) B(14.05, .3, CZ + z - .03, 14.11, 1.05, CZ + z + .03, VALGE); for (const s of [-1, 1]) B(14, 1.05, CZ + s * .9, 14.16, 1.13, CZ + s * 3.95, PUIT, true);
          for (const z of [-1, 1]) { B(16.2, 1.42, CZ + z - .04, 16.28, 1.9, CZ + z + .04, KULD); K.mesh(K.sph(.07, 6, 4), c(0xffd880, { emissive: 0xffb040 }), 16.24, 2, CZ + z); }
          const px = 12.2, pz = CZ - 5.6; K.mesh(new T.CylinderGeometry(.18, .26, 1.7, 8), c(VALGE), px, .85, pz); K.mesh(new T.CylinderGeometry(.85, .5, .5, 8), c(VALGE), px, 1.95, pz); K.mesh(new T.CylinderGeometry(.85, .85, .9, 8), c(HELE), px, 2.65, pz); K.mesh(new T.CylinderGeometry(.92, .92, .1, 8), c(KULD), px, 3.12, pz); K.mesh(new T.CylinderGeometry(1, 1, .18, 8), c(VALGE), px, 4.9, pz); K.mesh(new T.ConeGeometry(.7, .8, 8), c(KULD), px, 5.35, pz); K.ring(px, pz, .9, 0, 3);
          const SAMBAD = [[-8.4, -4.6], [-10, -3.1], [-10.9, -1.7], [-11.3, -.6], [-11.4, .4]]; for (const [x, z] of [...SAMBAD.slice(0, 5), ...SAMBAD.map(([x, z]) => [x, -z]).reverse()]) { const zz = CZ + z * 1.4 + (z > 0 ? .5 : -.5); K.mesh(new T.CylinderGeometry(.2, .26, 3.9, 10), c(VALGE), x, 1.95, zz); B(x - .34, 3.9, zz - .34, x + .34, 4.1, zz + .34, VALGE); B(x - .34, 0, zz - .34, x + .34, .18, zz + .34, VALGE); K.ring(x, zz, .3, 0, 4); }
          const ees = z => -11.3 + Math.pow(Math.abs(z) / 8, 2) * 3.4;
          for (let z = -7.5; z < 7.4; z += 1.25) { const x0 = ees(z), x1 = ees(z + 1.25), zz = CZ + z, a = Math.atan2(-1.25, x1 - x0), L = Math.hypot(x1 - x0, 1.25), x2 = -RX * Math.sqrt(1 - Math.pow(Math.max(Math.abs(z), Math.abs(z + 1.25)) / RZ, 2)); B(x2, 4.1, zz, (x0 + x1) / 2 + .25, 4.35, zz + 1.25, HELE); K.kastR((x0 + x1) / 2 + .2, zz + .625, a, L / 2 + .03, .08, 4.35, 5.25, c(HELE), false); K.kastR((x0 + x1) / 2 + .2, zz + .625, a, L / 2 + .03, .12, 5.25, 5.35, c(KULD), false); }
          B(-17.6, 4.35, CZ - 3, -16.2, 5.6, CZ + 3, PUIT); for (const [z0, z1, h] of [[-3, -1.6, 8.2], [-1.4, 1.4, 7.4], [1.6, 3, 8.2]]) { B(-17.4, 5.6, CZ + z0, -16.6, 5.75, CZ + z1, KULD); B(-17.4, h, CZ + z0 - .1, -16.5, h + .25, CZ + z1 + .1, PUIT); for (let z = z0 + .12, i = 0; z < z1; z += .22, i++) K.mesh(new T.CylinderGeometry(.08, .08, h - 5.75 - (i % 3) * .2, 6), c(0xc8ccd0), -16.7, 5.75 + (h - 5.75 - (i % 3) * .2) / 2, CZ + z); }
          for (const [z0, z1] of [[CZ - 5.6, CZ - 1.4], [CZ + 1.4, CZ + 5.6]]) for (let x = -6.5; x < 9; x += 1.55) { B(x - .22, .42, z0, x + .22, .48, z1, PINK); B(x - .34, .48, z0, x - .24, 1.1, z1, PINK); for (const z of [z0, z1]) B(x - .34, 0, z - .05, x + .3, .9, z + .05, PINK); K.takista(x - .34, 0, z0, x + .22, .9, z1); K.iste(x, (z0 + z1) / 2, H2, { h: .48 }); }
          for (const x of [-4, 6]) { B(x - .02, 6.6, CZ - .02, x + .02, H, CZ + .02, TUME); for (const [r, y] of [[1, 6.3], [.6, 6.9]]) { const t = K.mesh(new T.TorusGeometry(r, .05, 6, 16), c(KULD), x, y, CZ); t.rotation.x = H2; for (let i = 0; i < 8; i++) K.mesh(K.sph(.07, 5, 4), c(0xfff0c0, { emissive: 0xffd070 }), x + Math.cos(i * PI / 4) * r, y + .14, CZ + Math.sin(i * PI / 4) * r); } }
          K.valgus(-6, 5.5, CZ, 0xfff0d8, 8, 16); K.valgus(5, 5.5, CZ, 0xfff0d8, 8, 16); K.valgus(14, 4, CZ, 0xffe8c0, 5, 9);
          B(11.2, 0, CZ + 4.4, 12.2, .9, CZ + 4.9, TUME, true); for (let i = 0; i < 7; i++) { B(11.3 + i * .12, .9, CZ + 4.6, 11.34 + i * .12, 1.1, CZ + 4.64, VALGE); K.mesh(K.sph(.03, 5, 4), c(0xffd880, { emissive: 0xffb040 }), 11.32 + i * .12, 1.14, CZ + 4.62); }
          K.tegu({ id: 'kyynal', x: 11.7, z: CZ + 3.7, r: 1.2, label: 'Süüta küünal', fn() { const g = G(), o = K.o; o.kyynal = (o.kyynal || 0) + 1; g.fx('click'); g.say(g.P, K.pick(['ühe soovi jagu', 'et Opel käima läheks', 'vaikselt, nii on'])); if (o.kyynal == 1) g.add(15, 'süütasid küünla'); } });
          const koster = K.inimene({ x: -12.8, z: CZ + 1.2, a: H2, pose: 'seisab', nimi: 'köster Aadu', look: { age: 66, hair: 0xd8d4cc, beard: true, top: 0x2a2c34, skin: 0xe4b494 }, jutt: ['orel on vanem kui su maja', 'selles kirikus pole nurka, kuhu pugeda', 'ovaalne, jah, meistril oli hea päev', 'müts maha, poiss'] });
          K.tegu({ id: 'orel', x: -11.6, z: CZ, r: 1.5, label: 'Palu orelit mängida', fn() { G().say(koster, 'no kuulake siis', 2); G().hiljem(1.2, () => orel(K)); } });
          K.tegu({ id: 'lagi', x: 1, z: CZ, r: 1.6, label: 'Vaata üles', fn() { G().say(G().P, K.pick(['seinad käivad ringi ja ma pole joonud', 'kümme sammast, lugesin üle', 'kantsel on kõrgemal kui Boge'])); } });
          K.inimene({ x: -2.3, z: CZ + 3.5, a: H2, pose: 'istub', nimi: 'Helje', look: { age: 74, woman: true, hair: 0xc8c0b4, top: 0x5a3a4a, skin: 0xecc4a4 }, jutt: ['ma tulen oreli pärast', 'tss, mõtlen', 'noored käivad ka, näe'] });
        }
      },
      torn: {
        h: 3, valis: true, auk: false, tee(K) {
          const c = K.mat, G = () => K.G, B = (x0, y0, z0, x1, y1, z1, m, s = false) => K.box(x0, y0, z0, x1, y1, z1, c(m), s), Y = 14, Z0 = -15.3, Z1 = -9.7, X = 3.4;
          K.pind(-X, Z0, X, Z1, Y); B(-X, Y - .2, Z0, X, Y, Z1, PUIT); B(-X - .1, Y + 3, Z0 - .1, X + .1, Y + 3.15, Z1 + .1, TUME);
          for (const [x0, z0, x1, z1] of [[-X, Z0, X, Z0], [X, Z0, X, Z1], [X, Z1, -X, Z1], [-X, Z1, -X, Z0]]) { const L = Math.hypot(x1 - x0, z1 - z0); K.sein(x0, z0, x1, z1, { y: Y, h: 3, t: .3, m: c(SEIN), aken: [[L * .3, 1.3, .9, 2.4], [L * .7, 1.3, .9, 2.4]] }); }
          K.uks(2.4, Z1 - .2, PI, { to: 'saal', label: 'Mine alla', y: Y, w: 1 });
          B(-2, Y + 2.6, -12.6, 2, Y + 2.8, -12.4, PUIT); for (const [x, r] of [[-.9, .6], [.9, .45]]) { K.mesh(new T.CylinderGeometry(r * .5, r, r * 1.5, 10), c(0x8a7038), x, Y + 2.6 - r * .9, -12.5); K.mesh(K.sph(.1, 6, 4), c(TUME), x, Y + 2.6 - r * 1.7, -12.5); K.ring(x, -12.5, r * .7, Y, Y + 2.6); }
          B(-3.2, Y, -15, -2.2, Y + 1.1, -14, TUME, true); for (const [y, z, r] of [[.7, -14.5, .35], [1.1, -14.2, .2]]) { const t = K.mesh(new T.TorusGeometry(r, .05, 5, 12), c(0x8a7038), -2.15, Y + y, z); t.rotation.y = H2; }
          K.valgus(0, Y + 2.4, -12.5, 0xfff0d8, 4, 7);
          K.tegu({ id: 'kell', x: 0, z: -11.4, y: Y, r: 1.5, label: 'Löö kella', fn() { const g = G(), o = K.o; o.kell = (o.kell || 0) + 1; g.fx('clank'); g.say(g.P, K.pick(['PÕMMM', 'kõrvad lukus', 'nüüd teab terve Läti'])); if (o.kell == 1) g.add(30, 'lõid Valga tornikella'); } });
          K.tegu({ id: 'vaade', x: 0, z: -14.3, y: Y, r: 1.4, label: 'Vaata aknast', fn() { G().say(G().P, K.pick(['sealpool on juba Läti', 'jaama torn lehvitab', 'kogu linn on käes'])); } });
          K.tegu({ id: 'masin', x: -2.2, z: -13.4, y: Y, r: 1.2, label: 'Keera kella üles', fn() { G().fx('clank'); G().say(G().P, K.pick(['pommid tõusevad, selg mitte', 'krigiseb nagu Torja põlv'])); } });
        }
      }
    }
  });
}
