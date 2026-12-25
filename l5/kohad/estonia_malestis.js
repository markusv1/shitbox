// The memorial to those lost with the ferry Estonia, on the shore by Tahkuna: a leaning steel frame, a cross inside it, a bronze bell with four children's faces. A quiet place. Frame: +x east, +z south.
{
  const PI = Math.PI, X = -123148, Z = 36796, ROOSTE = 0x6a4030, TERAS = 0xd4d8dc, PRONKS = 0x7a6a3a, GRAN = 0x77767a, H = 12, KX = -2.4, KZ = -1.7;
  const nihe = y => [KX * y / H, KZ * y / H];
  // a square beam from a to b
  const tala = (P, m, a, b, r) => { const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d), u = Math.abs(d[1]) > .9 * l ? [1, 0, 0] : [0, 1, 0], x = (p, q) => [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]], e = v => { const n = Math.hypot(...v); return v.map(c => c / n * r); }, s = e(x(d, u)), t = e(x(d, s)), k = (p, i, j) => [p[0] + s[0] * i + t[0] * j, p[1] + s[1] * i + t[1] * j, p[2] + s[2] * i + t[2] * j]; for (const [i, j, i2, j2, n] of [[1, 1, -1, 1, t], [-1, 1, -1, -1, s.map(c => -c)], [-1, -1, 1, -1, t.map(c => -c)], [1, -1, 1, 1, s]]) P.nel(m, k(a, i, j), k(b, i, j), k(b, i2, j2), k(a, i2, j2), n); };
  const raam = (P, r) => { const N = [[-1.5, -1.5], [1.5, -1.5], [1.5, 1.5], [-1.5, 1.5]], p = (i, y) => { const [u, v] = nihe(y); return [N[i][0] + u, y, N[i][1] + v]; }; for (let i = 0; i < 4; i++) { tala(P, ROOSTE, p(i, -.2), p(i, H), r); tala(P, ROOSTE, p(i, H), p((i + 1) % 4, H), r); } const c = y => { const [u, v] = nihe(y); return [u, y, v]; }; tala(P, TERAS, c(4.6), c(H), r * .9); const [u, v] = nihe(9.4); tala(P, TERAS, [u - 1.5, 9.4, v], [u + 1.5, 9.4, v], r * .9); };
  Koht({
    id: 'estonia_malestis', nimi: 'Estonia mälestusmärk', x: X, z: Z, a: 0, r: 45, kaugus: 600, takso: [-123097, 36859, -2.3], tapp: [],
    valis(K) {
      const P = LAAS_K.pliiats(K), G = K.G, y0 = World.ground(X, Z), maa = (x, z) => World.ground(X + x, Z + z) - y0; let s = 31; const R = () => (s = s * 16807 % 2147483647) / 2147483647;
      // the granite plate tilts towards the sea
      const P4 = [[-3.4, -.15, -3.2], [3.2, .42, -3.2], [3.2, .42, 3.2], [-3.4, -.15, 3.2]]; P.nel(GRAN, P4[0], P4[1], P4[2], P4[3], [0, 1, 0]); for (let i = 0; i < 4; i++) { const a = P4[i], b = P4[(i + 1) % 4]; P.nel(0x5e5d62, [a[0], -1.2, a[2]], [b[0], -1.2, b[2]], b, a, [a[0] + b[0], 0, a[2] + b[2]]); }
      K.pind(-3.4, -3.2, 3.2, 3.2, x => -.15 + (x + 3.4) / 6.6 * .57);
      raam(P, .13); for (const [x, z] of [[-1.5, -1.5], [1.5, -1.5], [1.5, 1.5], [-1.5, 1.5]]) K.ring(x + nihe(1)[0], z + nihe(1)[1], .22, -1, 4);
      // stones people have brought
      const KIVI = [0x8e8a84, 0xa7a29a, 0x716d68, 0xbdb3a2]; const kivi = (x, y, z, q) => { P.toru(KIVI[q * 90 & 3], x, y, z, q, q * .75, q * .7, 6, q * 20); P.toru(KIVI[q * 90 & 3], x, y + q * .7, z, q * .75, .05, q * .35, 6, q * 20); };
      for (let i = 0; i < 46; i++) { const a = R() * PI * 2, d = R() * 1.3, x = 4.6 + Math.cos(a) * d, z = 1.5 + Math.sin(a) * d; kivi(x, maa(4.6, 1.5) + (1.3 - d) * .4 - .08, z, .14 + R() * .18); }
      K.ring(4.6, 1.5, 1.3, -1, 1);
      for (let i = 0, n = 0; i < 3000 && n < 260; i++) { const x = -30 + R() * 42, z = -30 + R() * 60, y = maa(x, z), W = y + y0; if (W < -.2 || W > 1 || Math.abs(x) < 3.8 && Math.abs(z) < 3.6) continue; n++; kivi(x, y - .04, z, .08 + R() * R() * .4); }
      // information board by the path
      const ix = 19, iz = 26, iy = maa(ix, iz); for (const d of [-.7, .7]) P.kast(0x4a4a4e, ix + d - .05, iy - .4, iz - .05, ix + d + .05, iy + 1.8, iz + .05); P.kast(0x2c3440, ix - .85, iy + .8, iz - .04, ix + .85, iy + 1.85, iz + .04); K.takista(ix - .85, iy - 1, iz - .1, ix + .85, iy + 2, iz + .1);
      P.lopp();
      for (const [dz, a] of [[.05, 0], [-.05, PI]]) { const t = K.silt('PARVLAEV ESTONIA\n28. september 1994', 1.6, .8, { bg: '#2c3440', fg: '#e8e8e8' }); t.position.set(ix, iy + 1.33, iz + dz); t.rotation.y = a; }
      // the bell and the cross-shaped clapper under it sway with the wind
      const [bu, bv] = nihe(6.2), kell = new THREE.Group(); kell.position.set(bu, 6.2, bv); K.g.add(kell); K.lahti(kell);
      const pm = K.mat(PRONKS), tm = K.mat(TERAS), osa = (g, m, geo, x, y, z) => { const q = new THREE.Mesh(geo, m); q.position.set(x, y, z); g.add(q); return q; };
      osa(kell, tm, new THREE.CylinderGeometry(.04, .04, 1.6, 6), 0, -.8, 0);
      osa(kell, pm, new THREE.CylinderGeometry(.42, .8, 1.2, 14), 0, -2.1, 0); osa(kell, pm, new THREE.SphereGeometry(.42, 14, 6, 0, PI * 2, 0, PI / 2), 0, -1.5, 0); osa(kell, pm, new THREE.CylinderGeometry(.86, .86, .12, 14), 0, -2.72, 0);
      for (let i = 0; i < 4; i++) { const a = i * PI / 2; osa(kell, K.mat(0x9a8650), new THREE.SphereGeometry(.17, 10, 8), Math.sin(a) * .63, -2.1, Math.cos(a) * .63).scale.set(1, 1.15, .8); kell.children.at(-1).rotation.y = a; }
      osa(kell, tm, new THREE.CylinderGeometry(.03, .03, 1.4, 6), 0, -3, 0); osa(kell, tm, new THREE.BoxGeometry(.7, .09, .09), 0, -3.45, 0); osa(kell, tm, new THREE.BoxGeometry(.09, .09, .7), 0, -3.45, 0);
      K.tick((dt, t) => { kell.rotation.z = Math.sin(t * .7) * .025; kell.rotation.x = Math.sin(t * .53) * .018; });
      const ytle = (id, l) => LAAS.ytle(K, id, l, 3.2);
      K.tegu({ id: 'vaikus', x: 4.5, z: -1.8, r: 2, y: maa(4.5, -1.8), label: 'Seisa vaikselt', on: () => !G.P.sc, fn: () => { LAAS.hoia(K, 4.5, -1.8, -PI / 2, { y: maa(4.5, -1.8), kaua: 7, cam: [0, -.12, 6] }); ytle('vaikus', ['...', 'meri on siin lähedal', 'kell vaikib. ta heliseb vaid tormiga']); } });
      K.tegu({ id: 'kivi', x: 6.4, z: 2, r: 1.6, y: maa(6.4, 2), label: () => 'Pane kivi', fn: () => { G.fx('pick'); const n = K.o.kive = Math.min(12, (K.o.kive || 0) + 1); lisa(n - 1); ytle('kivi', ['panid kivi teiste juurde', 'üks kivi veel', 'vaikne tervitus']); } });
      const lisa = i => { const m = new THREE.Mesh(new THREE.DodecahedronGeometry(.13, 0), K.mat(KIVI[i % 4])); m.scale.y = .6; m.position.set(5.6 + (i % 4) * .22, maa(5.9, 2.2) + .08 + (i / 4 | 0) * .02, 2.2 + (i / 4 | 0) * .26); kivid.add(m); };
      const kivid = new THREE.Group(); K.g.add(kivid); K.lahti(kivid); for (let i = 0; i < (K.o.kive || 0); i++) lisa(i);
      K.tegu({ id: 'tahvel', x: ix, z: iz + 1.2, r: 1.6, y: iy, label: 'Loe tahvlit', fn: () => ytle('tahvel', ['parvlaev Estonia hukkus septembriööl', '852 inimest ei tulnud koju', 'see märk on lastele, keda meri võttis', 'kell neljal küljel on lapse nägu']) });
    },
    kauge(K) { World.ground(X, Z); const P = LAAS_K.pliiats(K); raam(P, .2); P.lopp(); }
  });
}
