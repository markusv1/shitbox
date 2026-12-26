// Luua mõis ja arboreetum: the long two-storey manor house with its three-window top piece under a curved gable, and in front of it the park of rare trees with name boards. Outside only. Frame: the data point of the house, +z the front.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, SEIN = 0xe8d49a, VA = 0xf2eee0, KATUS = 0x8c4a38, KL = 0x2e404c, PU = 0x7a5434, TU = 0x4a3222, KIVI = 0x928c80;
  const X0 = -22.6, X1 = 28.2, Z0 = -12.9, Z1 = 2.6, H = 8, RZ = 6.5;
  const abi = K => {
    const G = () => K.G, W = K.G?.W;
    const maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
    const box = (c, x0, y0, z0, x1, y1, z1, so = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), so);
    const cyl = (c, x, y, z, r0, r1, h, n = 10) => K.mesh(new T.CylinderGeometry(r1, r0, h, n), K.mat(c), x, y + h / 2, z);
    const say = (t, o, s = 2.4) => G().say(o || G().P, t, s);
    const punkt = (k, n, t) => { if (!K.o[k]) { K.o[k] = 1; G().add(n, t); } };
    const jutt = (id, x, z, label, l, q = {}) => K.tegu({ id, x, z, y: q.y || 0, r: q.r || 1.3, label, fn: () => { const n = K.o['n_' + id] = (K.o['n_' + id] || 0) + 1; say(l[(n - 1) % l.length]); q.tee?.(n); } });
    const heli = (n, v = .8) => G().varu?.helid?.mangi(n, G().P?.p?.x, G().P?.p?.z, v);
    const tahvel = (t, w, h, x, y, z, a = 0, so) => { const m = K.silt(t, w, h, so || { bg: '#e8dcb8', fg: '#3a2414' }); m.position.set(x, y, z); m.rotation.y = a; return m; };
    const nurk = (c, pts, o) => { const p = [], [a, b, d] = pts, u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [d[0] - a[0], d[1] - a[1], d[2] - a[2]], s = (u[1] * v[2] - u[2] * v[1]) * o[0] + (u[2] * v[0] - u[0] * v[2]) * o[1] + (u[0] * v[1] - u[1] * v[0]) * o[2], q = s < 0 ? [...pts].reverse() : pts; for (let i = 2; i < q.length; i++) p.push(...q[0], ...q[i - 1], ...q[i]); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); K.mesh(g, K.mat(c)); };
    const katus = (c, x0, z0, x1, z1, y, h, inset = 0, gc = c, piki = false) => {
      const P = (u, w, v) => piki ? [v, w, u] : [u, w, v], [u0, u1, v0, v1] = piki ? [z0, z1, x0, x1] : [x0, x1, z0, z1], m = (v0 + v1) / 2, N = (u, w, v) => P(u, w, v);
      nurk(c, [P(u0, y, v0), P(u1, y, v0), P(u1 - inset, y + h, m), P(u0 + inset, y + h, m)], N(0, 1, -1));
      nurk(c, [P(u0, y, v1), P(u1, y, v1), P(u1 - inset, y + h, m), P(u0 + inset, y + h, m)], N(0, 1, 1));
      for (const [u, q, s] of [[u0, u0 + inset, -1], [u1, u1 - inset, 1]]) nurk(inset ? c : gc, [P(u, y, v0), P(u, y, v1), P(q, y + h, m)], N(s, inset ? .5 : 0, 0));
    };
    return { G, maa, box, cyl, say, punkt, jutt, heli, tahvel, nurk, katus };
  };
  function valis(K) {
    const { G, maa, box, cyl, say, punkt, jutt, heli, tahvel, katus } = abi(K);
    const aken = (x, y, z, a) => { const c = Math.cos(a), s = Math.sin(a), tk = (col, w, h, off, dy = 0) => { const m = K.mesh(new T.BoxGeometry(w, h, .08), K.mat(col), x + s * off, y + dy, z + c * off); m.rotation.y = a; }; tk(VA, 1.4, 2.1, 0); tk(KL, 1.1, 1.8, .03); tk(VA, .07, 1.8, .07); tk(VA, 1.1, .07, .07, .3); };
    box(SEIN, X0, -3.5, Z0, X1, H, Z1, true); box(KIVI, X0 - .08, -3.5, Z0 - .08, X1 + .08, .6, Z1 + .08); box(VA, X0 - .2, H - .35, Z0 - .2, X1 + .2, H, Z1 + .2); box(VA, X0 - .1, 4, Z0 - .1, X1 + .1, 4.2, Z1 + .1);
    katus(KATUS, X0 - .5, Z0 - .5, X1 + .5, Z1 + .5, H - .02, 4.2, 5);
    for (const y of [2.2, 5.8]) { for (let x = X0 + 2; x < X1 - 1; x += 2.8) { if (x < -8 || x > 7) aken(x, y, Z1 + .03, 0); aken(x, y, Z0 - .03, PI); } for (const z of [-10, -5, 0]) { aken(X0 - .03, y, z, -H2); aken(X1 + .03, y, z, H2); } }
    for (const x of [X0, -13, 14, X1]) box(VA, x - .25, .6, Z1, x + .25, H - .35, Z1 + .12);
    box(SEIN, -7, -3.5, Z1, 6, H + 2.6, RZ, true); box(KIVI, -7.08, -3.5, Z1, 6.08, .6, RZ + .08); box(VA, -7.2, H - .35, Z1, 6.2, H, RZ + .2); box(VA, -7.2, H + 2.4, Z1 - 3, 6.2, H + 2.7, RZ + .2); box(SEIN, -7, H, Z1 - 3, 6, H + 2.4, Z1);
    { const p = new T.Shape(); p.moveTo(-6.5, 0); p.quadraticCurveTo(0, 4.4, 6.5, 0); K.mesh(new T.ExtrudeGeometry(p, { depth: 3.4, bevelEnabled: false }), K.mat(KATUS), -.5, H + 2.7, RZ - 3.4); const q = new T.Shape(); q.moveTo(-5.6, 0); q.quadraticCurveTo(0, 3.5, 5.6, 0); K.mesh(new T.ShapeGeometry(q), K.mat(SEIN), -.5, H + 2.82, RZ + .03); }
    for (const x of [-3.3, -.5, 2.3]) aken(x, H + 1.2, RZ + .03, 0);
    for (const y of [2.2, 5.8]) for (const x of [-5.3, -3, 2, 4.3]) aken(x, y, RZ + .03, 0); aken(-.5, 5.8, RZ + .03, 0);
    for (const x of [-7, -1.9, .9, 6]) box(VA, x - .22, .6, RZ, x + .22, H - .35, RZ + .12);
    box(VA, -1.6, .5, RZ, .6, 3.8, RZ + .1); box(PU, -1.35, .5, RZ + .1, .35, 3.4, RZ + .16); box(TU, -.52, .5, RZ + .16, -.48, 3.4, RZ + .18); box(VA, -1.9, 3.8, RZ, .9, 4, RZ + .35);
    for (let i = 0; i < 3; i++) { const y = .5 - i * .28, z = RZ + i * .5; box(KIVI, -2.6 - i * .2, -2, z, 1.6 + i * .2, y, z + .5 + (i ? 0 : .3)); K.pind(-2.6 - i * .2, z, 1.6 + i * .2, z + .5 + (i ? 0 : .3), y); }
    tahvel('LUUA METSANDUSKOOL', 3.6, .48, -.5, 4.45, RZ + .14);
    jutt('uks', -.5, RZ + .7, 'Koputa mõisa uksele', ['KOP KOP', 'kool käib, ära sega tundi', 'koridoris lõhnab männivaigu järele', 'direktor on metsas. päriselt'], { y: .5, r: 1.1 });
    const puu = (x, z, l, k) => { const y = maa(x, z) - .1; cyl(k === 3 ? 0x8a8478 : TU, x, y, z, .3, .18, 3, 7); const roh = [0x2e5a38, 0x6a8a3a, 0x3a6a5a, 0x8aa050, 0x24482c][k];
      if (k === 0 || k === 4) for (let i = 0; i < 4; i++) cyl(roh, x, y + 2 + i * 1.35, z, 2 - i * .35, .05, 2.2, 8); else if (k === 2) cyl(roh, x, y + 1.6, z, 1.5, .08, 7, 9); else for (const [dx, dy, dz, r] of [[0, 4.2, 0, 1.8], [1, 3.4, .5, 1.1], [-1, 3.6, -.4, 1.2]]) K.mesh(new T.IcosahedronGeometry(r, 0), K.mat(roh), x + dx, y + dy, z + dz);
      K.ring(x, z, .32, y - 1, y + 3); if (l) { const zz = z + 1.1, yy = maa(x, zz); box(PU, x - .04, yy - .3, zz - .04, x + .04, yy + .8, zz + .04); tahvel(l, 1.5, .34, x, yy + .95, zz + .05); } };
    for (const [x, z, l, k] of [[-18, 14, 'SIBERI NULG', 0], [-11, 19, 'MANDŽUURIA PÄHKEL', 1], [-19, 26, 'HARILIK ELUPUU', 2], [10, 15, 'AMUURI KORGIPUU', 3], [17, 22, 'TORKAV KUUSK', 4], [24, 14, 'HÕLMIKPUU', 1], [-25, 19, '', 0], [-9, 29, '', 2], [12, 28, '', 3], [27, 25, '', 4]]) puu(x, z, l, k);
    const vaata = (id, x, z, label, l, pts, n) => jutt(id, x, z, label, l, { y: maa(x, z), r: 1.3, tee: () => punkt(id, pts, n) });
    vaata('nulg', -18, 16, 'Nuusuta nulgu', ['lõhnab nagu saun', 'Siberist tulnud, ei külmeta', 'vaik jäi nina külge'], 20, 'nuusutasid Siberi nulgu');
    vaata('pahkel', -11, 21, 'Otsi pähkleid', ['talvel pole midagi', 'orav jõudis ette', 'leidsin koore. tühi'], 20, 'otsisid pähkleid');
    vaata('kork', 10, 17, 'Näpi korgipuud', ['pehme koor, nagu pudelikork', 'siit saaks tuhat korki', 'ära koori, pargis ei tohi'], 20, 'näppisid korgipuud');
    vaata('kuusk', 17, 24, 'Puutu torkavat kuuske', ['AI', 'nimi ei valetanud', 'jõulupuuks ei võta'], 20, 'said kuuselt torkida');
    vaata('holm', 24, 16, 'Imetle hõlmikpuud', ['dinosaurused sõid neid', 'vanem kui su vanaema', 'lehed on läinud, jutt jäi'], 30, 'imetlesid hõlmikpuud');
    for (const x of [-7, 6]) { K.asi('pink', x, 14, PI, { y: maa(x, 14) }); K.iste(x, 14, PI, { h: maa(x, 14) + .46 }); }
    K.inimene({ x: -4, z: 10.6, y: maa(-4, 10.6), a: .3, nimi: 'metsatudeng Karl', jutt: ['pargis on sadu eri puid ja mina pean kõik teadma', 'eksam on homme. ma tean kaske', 'ladina keeles kõlab iga võsa uhkelt', 'maja ehitati ammu, teine korrus tuli hiljem'], look: { top: 0x4a6a3a, hair: 0x6a4a2a, age: 20 } });
  }
  Koht({ id: 'luua_mois', nimi: 'Luua mõis', x: 108968, z: 83325, a: .681, r: 45, kaugus: 500, etak: [360382], jata: false, takso: [108984.1, 83329.4, -0.83], valis, tapp: [] });
}
