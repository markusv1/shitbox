// Valga-Valka central square: the walking street with wooden pergolas, the painted line between two countries, the swing and the bench on it. Frame: the middle of the square, +z north-east up the street into Valga, the line at z -30.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, FNT = '"Lilita One","Arial Black",sans-serif';
  const A = { eesti: [0, 0, 256, 64], lati: [256, 0, 256, 64], kiosk: [0, 64, 256, 64], a: [0, 128, 256, 64], b: [256, 128, 256, 64], c: [0, 192, 256, 64], d: [256, 192, 256, 64] };
  const atlas = K => { const m = K.tex(512, 256, g => {
    const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, S = (t, x, y, px, c, max = 240) => { g.fillStyle = c; g.font = `${px}px ${FNT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, x, y, max); };
    g.clearRect(0, 0, 512, 256); S('EESTI', 128, 34, 52, '#f6f4ee'); S('LATVIJA', 384, 34, 52, '#f6f4ee'); F('#7a2a20', 0, 64, 256, 64); S('JÄÄTIS JA JOOK', 128, 98, 30, '#ffe6b0');
    [['a', 'üks linn kaks riiki'], ['b', 'viena pilsēta'], ['c', 'mine üle ja tule tagasi'], ['d', 'istu natuke']].forEach(([k, t]) => { const [x, y, w, h] = A[k]; F('#c9a066', x, y, w, h); S(t, x + w / 2, y + h / 2 + 2, 26, '#33261b'); });
  }); m.alphaTest = .5; m.emissive?.setHex(0); m.emissiveMap = null; m.needsUpdate = true; return m; };
  const tyk = (list, uvs) => { const p = [], u = []; list.forEach((q, i) => { const w = uvs?.[i] || [[0, 0], [1, 0], [1, 1], [0, 1]]; for (const k of [0, 1, 2, 0, 2, 3]) { p.push(...q[k]); u.push(...w[k]); } }); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); g.computeVertexNormals(); return g; };
  const auv = n => { const [x, y, w, h] = A[n], a = x / 512, b = (x + w) / 512, c = 1 - (y + h) / 256, d = 1 - y / 256; return [[a, c], [b, c], [b, d], [a, d]]; };
  Koht({
    id: 'valga_keskvaljak', nimi: 'Valga-Valka keskväljak', x: 78645, z: 182489.6, a: 2.326, r: 45, kaugus: 300, etak: [], jata: true, takso: [78681, 182456, -.816], tapp: [],
    valis(K) {
      const c = K.mat, at = atlas(K), y0 = K.raam?.y ?? K.G.W.ground(78645, 182489.6);
      const h = (x, z) => { const [X, Z] = K.linna(x, z); return K.G.W.ground(X, Z) - y0; };
      const B = (x0, y0_, z0, x1, y1, z1, m, s = false) => K.box(x0, y0_, z0, x1, y1, z1, typeof m == 'number' ? c(m) : m, s);
      const P = (x, z) => { const g = h(x, z); return (x0, y0_, z0, x1, y1, z1, m, s = false) => B(x + x0, g + y0_, z + z0, x + x1, g + y1, z + z1, m, s); };
      const riba = (x0, x1, z0, z1, col, up = .07) => { const q = []; for (let z = z0; z < z1 - .01; z += 2) for (let x = x0; x < x1 - .01; x += 2) { const xx = Math.min(x1, x + 2), zz = Math.min(z1, z + 2); q.push([[x, h(x, zz) + up, zz], [xx, h(xx, zz) + up, zz], [xx, h(xx, z) + up, z], [x, h(x, z) + up, z]]); } K.mesh(tyk(q), c(col)); };
      for (let z = -34, i = 0; z < 30; z += 4, i++) { riba(-7, -2.5, z, z + 4, i % 2 ? 0xa2654a : 0xb0745a); riba(-2.5, 2.5, z, z + 4, i % 2 ? 0xbfb6a6 : 0xc8bfae, .09); riba(2.5, 7, z, z + 4, i % 2 ? 0xa2654a : 0xb0745a); }
      riba(-9, 9, -30.15, -29.85, 0xf6f4ee, .12);
      for (const [n, z] of [['eesti', -28.9], ['lati', -31.1]]) for (const x of [-4.4, 4.4]) { const s = n == 'eesti' ? 1 : -1, p = (u, v) => [x + s * u, h(x + s * u, z + s * v) + .14, z + s * v]; K.mesh(tyk([[p(1.5, .4), p(-1.5, .4), p(-1.5, -.4), p(1.5, -.4)]], [auv(n)]), at); }
      for (const [x, z, n, s] of [[-7.6, -14, 'a', 1], [7.6, -6, 'c', -1], [-7.6, 8, 'd', 1], [7.6, -21, 'b', -1]]) {
        const p = P(x, z), g = h(x, z);
        for (const dx of [-1.1, 1.1]) for (const dz of [-2.4, 0, 2.4]) p(dx - .08, -.4, dz - .08, dx + .08, 2.7, dz + .08, 0xb8894e, true);
        for (const dx of [-1.1, 1.1]) p(dx - .07, 2.7, -2.6, dx + .07, 2.88, 2.6, 0xc99a5c); for (let dz = -2.5; dz <= 2.5; dz += .42) p(-1.35, 2.88, dz - .06, 1.35, 2.96, dz + .06, 0xc99a5c);
        for (let y = .5; y < 2.5; y += .28) p(-s * 1.17 - .03, y, -2.4, -s * 1.17 + .03, y + .12, 2.4, 0xc99a5c); K.takista(x - s * 1.17 - .06, g, z - 2.4, x - s * 1.17 + .06, g + 2.5, z + 2.4);
        p(-s * .95 - .27, .41, -1.9, -s * .95 + .27, .48, 1.9, 0x8a5a2e); for (const dz of [-1.7, 0, 1.7]) p(-s * .95 - .2, 0, dz - .06, -s * .95 + .2, .41, dz + .06, 0x5a5e66); K.takista(x - s * .95 - .27, g, z - 1.9, x - s * .95 + .27, g + .8, z + 1.9);
        for (const dz of [-1, 1]) K.iste(x - s * .8, z + dz, s * H2, { h: .48, y: g });
        const k = K.mesh(tyk([[[-1.3, -.32, 0], [1.3, -.32, 0], [1.3, .32, 0], [-1.3, .32, 0]]], [auv(n)]), at, x - s * 1.09, g + 2.25, z); k.rotation.y = s * H2;
      }
      for (let z = -26; z <= 24; z += 12.5) for (const x of [-5.6, 5.6]) { const p = P(x, z), g = h(x, z); p(-.07, -.3, -.07, .07, 3.6, .07, 0x3a3d42); p(-.25, 3.6, -.25, .25, 3.72, .25, 0x3a3d42); p(-.16, 3.45, -.16, .16, 3.6, .16, c(0xfff0c8, { emissive: 0xc8a860 })); K.ring(x, z, .14, g, g + 3); }
      for (const [x, z] of [[-6, -2], [6, 14], [-6, 20]]) { const p = P(x, z); p(-.9, -.2, -.9, .9, .5, .9, 0x8a4a36, true); p(-.8, .5, -.8, .8, .58, .8, 0x4a3a28); for (const [dx, dz, r] of [[-.35, -.2, .42], [.3, .25, .34], [.25, -.35, .26]]) K.mesh(K.sph(r, 7, 5), c(0x4a8a3a), x + dx, h(x, z) + .8, z + dz); for (const [dx, dz] of [[-.5, .4], [.55, -.05], [0, .55]]) K.mesh(K.sph(.09, 5, 4), c(0xe06a8a), x + dx, h(x, z) + .72, z + dz); }
      for (const [z, cols] of [[-26.5, [[0x2a6ac0, 1], [0x17181a, 1], [0xf2f0ea, 1]]], [-33.5, [[0x8a2a3a, 2], [0xf2f0ea, 1], [0x8a2a3a, 2]]]]) for (const x of [-7.8, 7.8]) { const p = P(x, z), g = h(x, z); p(-.06, -.3, -.06, .06, 6, .06, 0xc8ccd0); K.ring(x, z, .1, g, g + 3); let y = 5.9; for (const [col, v] of cols) { p(.06, y - v * .24, -.02, 1.8, y, .02, col); y -= v * .24; } }
      const kp = P(8.6, 8), kg = h(8.6, 8); kp(-1.2, -.3, -1.6, 1.2, 1.1, 1.6, 0x2f6a5a, true); for (const dz of [-1.55, 1.55]) kp(-1.15, 1.1, dz - .05, -1.05, 2.3, dz + .05, 0xf2f0ea); kp(.9, 1.1, -1.6, 1.2, 2.3, 1.6, 0x2f6a5a, true); kp(-1.7, 2.3, -1.9, 1.4, 2.45, 1.9, 0x7a2a20); kp(-1.35, 1.1, -1.6, -1.1, 1.16, 1.6, 0x8a5a2e);
      { const k = K.mesh(tyk([[[-1.5, -.37, 0], [1.5, -.37, 0], [1.5, .37, 0], [-1.5, .37, 0]]], [auv('kiosk')]), at, 6.88, kg + 2.72, 8); k.rotation.y = -H2; }
      const muuja = K.inimene({ x: 9, z: 8, y: kg, a: -H2, pose: 'tootab', nimi: 'Ilze', look: { age: 33, woman: true, hair: 0x8a5a2e, top: 0xd86a3a, skin: 0xecc0a0 }, jutt: ['labdien, tere, hello', 'jäätis on mõlemas keeles külm', 'vaniljet v šokolaadi', 'mina elan seal, töötan siin'] });
      K.tegu({ id: 'jaatis', x: 6.7, z: 7.2, y: h(6.7, 7.2), r: 1.3, label: 'Osta jäätis 2 €', fn() { const g = K.G, o = K.o; if (!g.maksa(2)) return g.say(muuja, 'kaks eurot, kallis'); g.fx('gulp'); o.jaatis = (o.jaatis || 0) + 1; g.say(g.P, K.pick(['aju külmus ära', 'pool kukkus Lätti', 'detsembris, miks mitte'])); if (o.jaatis == 1) g.add(20, 'sõid piiri peal jäätist'); } });
      K.tegu({ id: 'olu', x: 6.7, z: 9.3, y: h(6.7, 9.3), r: 1.3, label: 'Osta õlu 3 €', fn() { const g = K.G; if (!g.maksa(3)) return g.say(muuja, 'raha enne'); g.drink('beer'); g.say(muuja, K.pick(['prieka', 'pudel prügikasti, palun', 'see on Eesti pool, joo aeglaselt'])); } });
      { const p = P(-3, -30), g = h(-3, -30); p(-.3, .41, -1.4, .3, .48, 1.4, 0x8a5a2e); p(-.4, .48, -1.4, -.3, 1.05, 1.4, 0x8a5a2e); for (const dz of [-1.2, 0, 1.2]) p(-.25, 0, dz - .05, .25, .41, dz + .05, 0x5a5e66); K.takista(-3.4, g, -31.4, -2.7, g + .9, -28.6); K.iste(-2.95, -29.25, H2, { h: .48, y: g }); K.iste(-2.95, -30.75, H2, { h: .48, y: g }); }
      const sx = 3, sz = -30, sg = h(sx, sz), Hh = 3; for (const dx of [-1.3, 1.3]) { for (const s of [-1, 1]) { const k = K.mesh(new T.BoxGeometry(.14, 3.2, .14), c(0xb8894e), sx + dx, sg + 1.5, sz + s * .55); k.rotation.x = -s * .34; } K.takista(sx + dx - .1, sg, sz - 1, sx + dx + .1, sg + 2, sz + 1); }
      B(sx - 1.45, sg + Hh - .06, sz - .09, sx + 1.45, sg + Hh + .1, sz + .09, 0xb8894e);
      const kiik = K.lahti(new T.Group()); kiik.position.set(sx, sg + Hh, sz); K.g.add(kiik); const osa = (w, hh, d, x, y, col) => { const m = new T.Mesh(new T.BoxGeometry(w, hh, d), c(col)); m.position.set(x, y, 0); kiik.add(m); }; osa(1, .06, .36, 0, -2.5, 0x8a5a2e); for (const x of [-.47, .47]) osa(.04, 2.5, .04, x, -1.25, 0x5a5e66);
      let aeg = 0, sc = null, t = 0;
      const istet = dz => K.G.koht(K, sx, sz + dz, 0, sg);
      K.tick((dt, tt) => { const g = K.G, mina = sc && g.P.sc === sc; if (!mina) sc = null; t += dt; aeg = Math.max(0, aeg - dt); const amp = mina ? Math.min(.55, .12 + t * .08) : aeg > 0 ? .25 : .03, v = Math.sin(t * 1.9) * amp; kiik.rotation.x = v; if (mina) { const q = istet(-Math.sin(v) * 2.5); sc.x = q.x; sc.z = q.z; sc.y = q.y + Hh - Math.cos(v) * 2.5 + .03; } });
      K.tegu({ id: 'kiik', x: sx, z: sz + 1.6, y: sg, r: 1.5, label: 'Kiigu üle piiri', fn() { const g = K.G, o = K.o; if (g.P.sc) return; t = 0; const q = istet(0), v = K.G.koht(K, sx, sz + 1.6, PI, sg); sc = g.P.sc = { x: q.x, y: q.y + .53, z: q.z, face: q.face, pose: m => g.sit?.(m, 0), cam: [q.face + .9, .15, 6], out: [v.x, v.y, v.z, v.face] }; g.say(g.P, K.pick(['Eesti, Läti, Eesti, Läti', 'VÄLISMAALE ja tagasi', 'süda läks Lätti'])); if (!o.kiik) { o.kiik = 1; g.add(30, 'kiikusid kahes riigis'); } } });
      K.tegu({ id: 'kiigelt', sc: 1, x: sx, z: sz, y: sg, r: 4, label: 'Tule kiigelt maha', on: () => !!sc && K.G.P.sc === sc, fn() { const g = K.G; sc = null; aeg = 4; g.P.sc = null; } });
      K.tegu({ id: 'kaksriiki', x: 0, z: -30, y: h(0, -30), r: 1.3, label: 'Seisa kahes riigis', fn() { const g = K.G, o = K.o; g.say(g.P, K.pick(['üks jalg Lätis, teine pohmakas', 'kumb pool minust maksab makse', 'olen rahvusvaheline mees', 'vasak jalg räägib juba läti keelt'])); if (!o.seis) { o.seis = 1; g.add(25, 'seisid kahes riigis korraga'); } } });
      K.inimene({ x: -6.5, z: -10, y: h(-6.5, -10), a: H2 + .3, pose: 'seisab', nimi: 'Urmas', look: { age: 70, hair: 0xd0ccc4, top: 0x4a5a6a, skin: 0xe2ae8a }, jutt: ['siin oli enne aed keset tänavat', 'nüüd käin piimal üle piiri nagu muuseas', 'kell on seal sama, ime küll'] });
      K.inimene({ x: 3.8, z: -15, y: h(3.8, -15), a: -.4, pose: 'tantsib', nimi: 'Sanna', look: { age: 21, woman: true, hair: 0x2a1c14, top: 0x6a2a7a, skin: 0xf0c8a8 }, jutt: ['teen videot, ära jää ette', 'muusika tuleb mõlemalt poolt', 'kas sa tantsid v lihtsalt seisad'] });
    }
  });
}
