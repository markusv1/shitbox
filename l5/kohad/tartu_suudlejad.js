// Suudlevad tudengid: the fountain on Tartu town hall square, two dressed bronze students kissing under an umbrella that the water runs off, a round granite basin with plaques around it. Frame: the middle of the basin, +z down the square away from the town hall.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const Pliiats = (K, k = 0, D = 0) => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m, C = Math.cos(k), S = Math.sin(k), t = p => k ? [p[0] * C - p[1] * S, p[0] * S + p[1] * C, p[2]] : p;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...t(a), ...t(b), ...t(c)); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    const kast = (m, x0, y0, z0, x1, y1, z1) => { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); };
    const toru = (m, x, y, z, r0, r1, h, n = 8, a0 = 0) => { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2, q = (r, v, j) => [x + Math.sin(v) * r, y + j, z + Math.cos(v) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } };
    const pulk = (m, a, b, r, n = 5, r1 = r) => { const d = new T.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize(), u = new T.Vector3(Math.abs(d.y) > .9 ? 1 : 0, Math.abs(d.y) > .9 ? 0 : 1, 0).cross(d).normalize(), v = d.clone().cross(u), q = (p, s, i) => { const w = i / n * PI * 2; return [p[0] + (u.x * Math.cos(w) + v.x * Math.sin(w)) * s, p[1] + (u.y * Math.cos(w) + v.y * Math.sin(w)) * s, p[2] + (u.z * Math.cos(w) + v.z * Math.sin(w)) * s]; }; for (let i = 0; i < n; i++) { nel(m, q(a, r, i), q(a, r, i + 1), q(b, r1, i + 1), q(b, r1, i)); kolm(m, q(b, r1, i), q(b, r1, i + 1), b); } };
    const pall = (m, x, y, z, r, n = 7) => { toru(m, x, y, z, r, r * .7, r * .7, n); toru(m, x, y + r * .7, z, r * .7, 0, r * .3, n); toru(m, x, y, z, r, r * .7, -r * .7, n); toru(m, x, y - r * .7, z, r * .7, 0, -r * .3, n); };
    const at = (x, z, a) => (i, y, d = 0) => [x + i * Math.cos(a) + d * Math.sin(a), y, z - i * Math.sin(a) + d * Math.cos(a)];
    const lapp = (m, x, y, z, a, w, h, d = 0, u) => { const p = at(x, z, a); d += D; nel(m, p(-w / 2, y, d), p(w / 2, y, d), p(w / 2, y + h, d), p(-w / 2, y + h, d), u); };
    const kaar = (m, x, y, z, a, w, h, d = 0) => { d += D; const p = at(x, z, a), l = [[-w / 2, 0], [w / 2, 0]]; for (let i = 0; i <= 8; i++) { const q = i / 8 * PI; l.push([Math.cos(q) * w / 2, h - w / 2 + Math.sin(q) * w / 2]); } for (let i = 0; i < l.length; i++) { const A = l[i], E = l[(i + 1) % l.length]; kolm(m, p(0, y + h * .45, d), p(A[0], y + A[1], d), p(E[0], y + E[1], d)); } };
    const lopp = () => { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } B.clear(); };
    return { kolm, nel, kast, toru, pulk, pall, at, lapp, kaar, lopp };
  };
  const cell = (x, y, w, h, e = 1) => { const a = (x + e) / 512, b = (x + w - e) / 512, c = 1 - (y + h - e) / 512, d = 1 - (y + e) / 512; return [[a, c], [b, c], [b, d], [a, d]]; };
  const maapind = K => { const [X, Z] = K.linna(0, 0), h = World.ground(X, Z); return (x, z) => World.ground(...K.linna(x, z)) - h; };
  const GR = 0x9a948c, GT = 0x7a756e, VE = 0x5f93a8, VH = 0xbfe2ee, PR = 0x6b5436, PH = 0x8a6e46, PT = 0x4c3c28, MS = 0xc8b060, R = 3.1;

  Koht({
    id: 'tartu_suudlejad', nimi: 'Suudlevad tudengid', x: 117211.3, z: 113700.7, a: 2.048, r: 7, kaugus: 250, etak: [], takso: [117222, 113691, -.85],
    valis(K) {
      const P = Pliiats(K), { kolm, nel, toru, pulk, pall, kast } = P, G = () => K.G, maa = maapind(K);
      const N = 20, q = (r, i, y) => [Math.sin(i / N * PI * 2) * r, y, Math.cos(i / N * PI * 2) * r];
      for (let i = 0; i < N; i++) { const c = i % 2 ? GR : 0x928c84; nel(c, q(R, i, -.6), q(R, i + 1, -.6), q(R, i + 1, .5), q(R, i, .5)); nel(c, q(R - .4, i + 1, -.2), q(R - .4, i, -.2), q(R - .4, i, .5), q(R - .4, i + 1, .5)); nel(GT, q(R + .06, i, .5), q(R + .06, i + 1, .5), q(R - .45, i + 1, .5), q(R - .45, i, .5)); nel(GT, q(R, i, .42), q(R, i + 1, .42), q(R + .06, i + 1, .5), q(R + .06, i, .5)); kolm(VE, [0, .32, 0], q(R - .4, i, .32), q(R - .4, i + 1, .32)); }
      for (let i = 0; i < 9; i++) { const a = i / 9 * PI * 2 + .2, r = 1.2 + (i % 3) * .4; toru(MS, Math.sin(a) * r, .325, Math.cos(a) * r, .045, .045, .008, 6); }
      for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2, x = Math.sin(a) * 4.2, z = Math.cos(a) * 4.2, h = maa(x, z) + .025; nel(0x8a7248, [x - .2, h, z + .13], [x + .2, h, z + .13], [x + .2, h, z - .13], [x - .2, h, z - .13]); }
      toru(GT, 0, -.3, 0, .8, .66, 1.05, 10); toru(PT, 0, .75, 0, .62, .56, .12, 10);
      const Y = .87;
      for (const s of [-1, 1]) { pulk(PT, [-.3 + s * .11, Y, 0], [-.27 + s * .08, Y + .86, 0], .085, 6); kast(PT, -.36 + s * .11, Y, -.08, -.14 + s * .11, Y + .09, .11); }
      pulk(PR, [-.27, Y + .84, 0], [-.19, Y + 1.5, 0], .19, 8, .23); pall(PH, -.06, Y + 1.74, 0, .15); pall(PT, -.1, Y + 1.8, 0, .15);
      for (const s of [-1, 1]) { pulk(PT, [.27 + s * .09, Y, 0], [.27 + s * .07, Y + .5, 0], .055, 6); kast(PT, .2 + s * .09, Y, -.06, .36 + s * .09, Y + .07, .09); }
      toru(PH, .27, Y + .42, 0, .34, .15, .6, 10); pulk(PR, [.27, Y + 1, 0], [.19, Y + 1.46, 0], .14, 8, .17); pall(PH, .09, Y + 1.66, 0, .14); pall(PT, .15, Y + 1.7, 0, .15); pulk(PT, [.2, Y + 1.72, 0], [.34, Y + 1.36, 0], .08, 6, .03);
      pulk(PR, [-.2, Y + 1.42, .2], [.04, Y + 1.14, .25], .065, 5); pulk(PR, [.04, Y + 1.14, .25], [.22, Y + 1.2, .15], .055, 5); pulk(PH, [.2, Y + 1.4, -.14], [-.05, Y + 1.5, -.22], .05, 5); pulk(PH, [-.05, Y + 1.5, -.22], [-.2, Y + 1.54, -.18], .045, 5);
      pulk(PR, [-.22, Y + 1.42, -.2], [-.02, Y + 1.25, -.3], .065, 5); pulk(PR, [-.02, Y + 1.25, -.3], [0, Y + 1.6, -.12], .055, 5); pulk(PT, [0, Y + 1.5, -.12], [0, Y + 2.45, -.05], .022, 5);
      const U = Y + 2.12, ring = (i, r, y) => [Math.sin(i / 12 * PI * 2) * r, y, Math.cos(i / 12 * PI * 2) * r - .05];
      for (let i = 0; i < 12; i++) { const c = i % 2 ? PR : PH; nel(c, ring(i, 1.18, U), ring(i + 1, 1.18, U), ring(i + 1, .7, U + .3), ring(i, .7, U + .3)); kolm(c, ring(i, .7, U + .3), ring(i + 1, .7, U + .3), [0, U + .45, -.05]); kolm(PT, ring(i + 1, 1.18, U), ring(i, 1.18, U), [0, U + .36, -.05]); }
      toru(PT, 0, U + .42, -.05, .03, .01, .2, 5);
      P.lopp();
      const vm = K.mat(VH, { transparent: true, opacity: .55, depthWrite: false }), V = Pliiats(K), tee = (i, t) => ring(i, 1.18 + t * .75, U - t * t * (U - .34));
      for (let i = 0; i < 12; i++) for (let j = 0; j < 6; j++) V.pulk(vm, tee(i, j / 6), tee(i, (j + 1) / 6), .012 + j * .002, 3); V.lopp();
      const tilk = new T.InstancedMesh(new T.OctahedronGeometry(.045), K.mat(0xe8f8ff), 36), O = new T.Object3D(); tilk.frustumCulled = false; K.g.add(tilk); K.lahti(tilk);
      K.tick((dt, t) => { for (let k = 0; k < 36; k++) { const f = (t * .9 + k / 3 + (k % 12) * .13) % 1; O.position.set(...tee(k % 12, f)); O.scale.set(1, 1.8, 1); O.updateMatrix(); tilk.setMatrixAt(k, O.matrix); } tilk.instanceMatrix.needsUpdate = true; });
      K.ring(0, 0, R + .02, -1, 1.2);
      for (let i = 0; i < 4; i++) { const a = i * H2 + PI / 4; K.iste(Math.sin(a) * (R - .05), Math.cos(a) * (R - .05), a, { h: .5 - maa(Math.sin(a) * 3.6, Math.cos(a) * 3.6), y: maa(Math.sin(a) * 3.6, Math.cos(a) * 3.6) }); }
      const paus = (x, z, a, sek, y, pose, cam, lopp) => { const g = G(), c = g.koht?.(K, x, z, a); if (!c || g.P.sc) return; const sc = g.P.sc = { x: c.x, y: K.g.position.y + y, z: c.z, face: c.face, pose, cam: [c.face + cam[0], cam[1], cam[2]], out: [g.P.p.x, g.P.p.y, g.P.p.z, g.P.face] }; g.hiljem(sek, () => { if (g.P.sc === sc) { g.P.sc = null; g.P.p.set(...sc.out.slice(0, 3)); } lopp?.(); }); };
      const loe = k => K.o[k] = (K.o[k] || 0) + 1, mina = (t, s = 2.4) => G().say(G().P, t, s);
      K.tegu({ id: 'selfi', x: 0, z: 4.3, y: maa(0, 4.3), r: 2.4, label: 'Tee selfi', fn: () => { paus(0, 4.4, 0, 3.4, maa(0, 4.4), (m, t) => { m.armR?.rotation.set(-1.75, 0, -.25); m.armL?.rotation.set(0, 0, .2); }, [PI, .02, 2.6], () => { const n = loe('selfi'); G().fx?.('pick'); G().toast(['SELFI TEHTUD', 'sõrm oli ees', 'silmad kinni, ilus', 'ema juba küsib kes need on'][(n - 1) % 4], n == 1 ? 'huge' : ''); if (n == 1) G().add(150, 'tegid kohustusliku selfi'); }); mina('oot, ma leian parema külje', 2); } });
      K.tegu({ id: 'munt', x: -4, z: 0, y: maa(-4, 0), r: 2, label: 'Viska münt (1 €)', fn: () => { const g = G(); if (!g.maksa(1)) return mina('münti pole, viskan pilgu'); g.fx?.('splash'); g.puff?.(K.g.position.clone().setY(K.g.position.y + .5), 8, 0xbfe2ee, { sp: 1.5, up: 1, g: 6, s: .06 }); const n = loe('munt'); mina(['soovisin õlut. saladus', 'soovisin et opel käivitub', 'tudeng sukeldub selle järele varsti', 'soov läks vette. sõna otseses mõttes'][(n - 1) % 4], 2.6); if (n == 1) g.add(40, 'viskasid purskkaevu mündi'); } });
      K.tegu({ id: 'vette', x: 4, z: 0, y: maa(4, 0), r: 2, label: 'Hüppa purskkaevu', fn: () => { const g = G(); g.fx?.('splash'); paus(1.7, .6, H2 - .3, 5, .12, (m, t) => { m.armL?.rotation.set(0, 0, 2.4 + Math.sin(t * 6) * .3); m.armR?.rotation.set(0, 0, -2.4 - Math.sin(t * 6) * .3); }, [PI - .5, .25, 4.5], () => { g.S.drunk = Math.max(0, (g.S.drunk || 0) - 12); mina('saapad on akvaarium', 2.6); }); mina(K.pick(['VESI ON JÄÄKÜLM', 'ma olen ka kuju', 'tehke ruumi, tudeng']), 2.4); if (!K.o.vette) { K.o.vette = 1; g.add(90, 'ujusid linna sümboli juures'); } } });
      const foto = K.inimene({ x: -2.4, z: 4.8, y: maa(-2.4, 4.8), a: PI - .5, nimi: 'turist Pekka', pose: 'seisab', jutt: ['pildista mind ka. ja siis veel', 'nad on siin aastast 1998. pole õhku võtnud', 'vihmavari, aga märjad on ikka', 'Soomes kuju ei suudle. seisab niisama', 'proovisin sama poosi. selg läks'], look: { top: 0xd86a2a, hair: 0xd8c890, age: 45, glasses: 1 } });
    }, tapp: []
  });
}
