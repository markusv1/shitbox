// Suur ja Väike Taevaskoda: punased liivakivimüürid Ahja jõe käänakutel, laudtee, allikas ja koobas. Frame: the meadow inside the bend below the big wall, +z south.
{
  const T = THREE, PI = Math.PI, X = 137750, Z = 143155;
  const PUU = 0x8a6a42, TUME = 0x4a3420, VESI = 0x42545a, ROH = 0x4f6a34, KUUSK = 0x2f4a2c, LIIV = [0xb0643c, 0xc07848, 0x9c5232, 0xc88a58, 0xd8b080, 0xa85a36];
  const lim = (v, a, b) => Math.max(a, Math.min(b, v)), mira = (i, j) => { const s = Math.sin(i * 12.9898 + j * 78.233) * 43758.5453; return s - Math.floor(s) - .5; };

  function tous(maa, L, taha, suur) {
    const n = L.length - 1;
    return L.map((p, i) => { const ots = lim(Math.min(i, n - i) / 7, 0, 1), y0 = maa(p.x, p.z), y = maa(p.x + p.dx * taha, p.z + p.dz * taha); return { ...p, y0, y1: y0 + .4 + Math.max(2.1, y - y0 + 1, suur) * ots }; });
  }
  function joon(maa, cx, cz, t0, t1, n, tase, kaug) {
    const L = [];
    for (let i = 0; i <= n; i++) { const t = t0 + (t1 - t0) * i / n, dx = Math.sin(t), dz = Math.cos(t); let d = 6; while (d < kaug && maa(cx + dx * d, cz + dz * d) < tase) d += 1; L.push({ t, dx, dz, d }); }
    return L.map((p, i) => { let s = 0, k = 0; for (let j = -3; j <= 3; j++) if (L[i + j]) { s += L[i + j].d; k++; } return { ...p, x: cx + p.dx * s / k, z: cz + p.dz * s / k }; });
  }
  const KALLAS = [[-214, -262], [-213, -240], [-211, -225], [-210, -210], [-212, -195], [-218, -180]];
  const rida = n => [...Array(n + 1)].map((_, i) => { const f = i / n * (KALLAS.length - 1), k = Math.min(KALLAS.length - 2, f | 0), u = f - k, a = KALLAS[k], b = KALLAS[k + 1]; return { x: a[0] + (b[0] - a[0]) * u, z: a[1] + (b[1] - a[1]) * u, dx: -1, dz: 0 }; });
  function muur(K, maa, L, ava) {
    const P = [], C = [], col = new T.Color(), M = 12;
    const v = (i, j) => { const p = L[i], f = j / M, b = (mira(i, j) * 1.5 + mira(i >> 2, j >> 1) * 2.2) * (j ? 1 : .3) + f * f * 2.5; return [p.x + p.dx * b, p.y0 - (j ? 0 : 2.5) + (p.y1 - p.y0) * f + (j && j < M ? mira(j, i) * .5 : 0), p.z + p.dz * b]; };
    const nel = (a, b, c, d, v0) => { col.setHex(v0); for (const q of [a, b, c, a, c, d]) { P.push(...q); C.push(col.r, col.g, col.b); } };
    for (let i = 0; i + 1 < L.length; i++) {
      for (let j = 0; j < M; j++) { const c = new T.Color(LIIV[(j * 5 + (mira(i >> 1, j) > .2 ? 1 : 0) + 6) % 6]).multiplyScalar(1 + mira(i, j + 40) * .22); nel(v(i, j), v(i + 1, j), v(i + 1, j + 1), v(i, j + 1), c.getHex()); }
      const ule = i => { const p = L[i], x = p.x + p.dx * 17, z = p.z + p.dz * 17; return [x, Math.min(maa(x, z) - .8, p.y1 + 3), z]; };
      nel(v(i, M), v(i + 1, M), ule(i + 1), ule(i), mira(i, 7) > 0 ? ROH : 0x5a7038);
    }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('color', new T.Float32BufferAttribute(C, 3)); g.computeVertexNormals();
    K.mesh(g, new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide, flatShading: true }));
    for (let i = 0; i + 1 < L.length; i++) { const a = L[i], b = L[i + 1], dx = b.x - a.x, dz = b.z - a.z; K.kastR((a.x + b.x) / 2 + (a.dx + b.dx) * .3, (a.z + b.z) / 2 + (a.dz + b.dz) * .3, Math.atan2(-dz, dx), Math.hypot(dx, dz) / 2 + .2, .9, Math.min(a.y0, b.y0) - 3, Math.max(a.y1, b.y1), null); }
  }
  function jogi(K, maa, L, lai) {
    const P = [], nv = (p, o) => { const x = p.x - p.dx * o, z = p.z - p.dz * o; return [x, maa(x, z) + .16, z]; };
    for (let i = 0; i + 1 < L.length; i++) for (let k = 0; k < 3; k++) { const a = -.6 + k * lai / 3, b = -.6 + (k + 1) * lai / 3, q = [nv(L[i], a), nv(L[i], b), nv(L[i + 1], b), nv(L[i + 1], a)]; for (const j of [0, 2, 1, 0, 3, 2]) P.push(...q[j]); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.computeVertexNormals();
    const m = new T.MeshLambertMaterial({ color: VESI, side: T.DoubleSide, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -8 }); K.mesh(g, m);
    for (let i = 1; i < L.length; i += 2) for (let k = 0; k < 2; k++) {
      const p = L[i], o = 2 + k * 6 + mira(i, k) * 3, x = p.x + p.dx * o, z = p.z + p.dz * o, y = k ? Math.min(p.y1 + 1, maa(x, z)) : p.y1 - .4, h = 4 + mira(k, i) * 3;
      K.mesh(new T.CylinderGeometry(.14, .2, 1.2, 5), K.mat(TUME), x, y + .5, z); K.mesh(new T.ConeGeometry(1.3, h, 7), K.mat(KUUSK), x, y + 1 + h / 2, z); K.mesh(new T.ConeGeometry(.9, h * .6, 7), K.mat(0x3a5a32), x, y + 1 + h * .85, z);
    }
  }
  function laudtee(K, maa, L, o, i0, i1) {
    for (let i = i0; i < i1; i++) {
      const a = L[i], b = L[i + 1], ax = a.x - a.dx * o, az = a.z - a.dz * o, bx = b.x - b.dx * o, bz = b.z - b.dz * o, l = Math.hypot(bx - ax, bz - az), y = maa((ax + bx) / 2, (az + bz) / 2), q = Math.atan2(-(bz - az), bx - ax);
      K.kastR((ax + bx) / 2, (az + bz) / 2, q, l / 2 + .25, .7, y + .1, y + .24, K.mat(i % 2 ? PUU : 0x7a5c38), false);
      K.mesh(new T.BoxGeometry(.14, 1.1, .14), K.mat(TUME), ax - a.dx * .65, maa(ax, az) + .55, az - a.dz * .65);
    }
  }
  function purre(K, maa) {
    const x0 = -187.4, z0 = -289.9, x1 = -160.4, z1 = -275.5, l = Math.hypot(x1 - x0, z1 - z0), ux = (x1 - x0) / l, uz = (z1 - z0) / l, q = Math.atan2(-uz, ux), R = 7, at = (s, o = 0) => [x0 + ux * s - uz * o, z0 + uz * s + ux * o];
    let D = 0; for (let s = R; s <= l - R; s += 1) D = Math.max(D, maa(...at(s)) + 1.65);
    const ya = maa(x0, z0) + .06, yb = maa(x1, z1) + .06, h = s => s < R ? ya + (D - ya) * Math.max(0, s) / R : s > l - R ? yb + (D - yb) * Math.max(0, l - s) / R : D;
    for (let i = 0; i < 2 * l; i++) { const s = i / 2 + .25, m = K.kastR(...at(s), q, .24, .9, h(s) - .1, h(s), K.mat(i % 2 ? PUU : 0x7a5c38), false); void m; }
    K.pind(x0 - 1, z0 - 2, x1 + 1, z1 + 2, (x, z) => { const s = (x - x0) * ux + (z - z0) * uz, o = (z - z0) * ux - (x - x0) * uz; return s < 0 || s > l || Math.abs(o) > .9 ? -1e9 : h(s); });
    for (const o of [-.95, .95]) for (let s = 0; s < l - 1; s += 1.5) { const m = s + .75, y = h(m); K.kastR(...at(m, o), q, .75, .05, y + .85, y + .95, K.mat(TUME), false); K.kastR(...at(m, o), q, .8, .05, y - .4, y + .95, null); const [px, pz] = at(s, o), g = maa(px, pz) - .5; K.mesh(new T.BoxGeometry(.14, h(s) + .95 - g, .14), K.mat(TUME), px, (h(s) + .95 + g) / 2, pz); }
  }
  const pink = (K, maa, x, z, a) => { const y = maa(x, z), s = Math.sin(a), c = Math.cos(a), at = (u, v) => [x + u * c + v * s, z - u * s + v * c]; K.kastR(x, z, a, .9, .25, y + .4, y + .5, K.mat(PUU)); K.kastR(...at(0, -.3), a, .9, .05, y + .6, y + 1, K.mat(PUU), false); for (const u of [-.75, .75]) K.kastR(...at(u, 0), a, .06, .2, y - .3, y + .4, K.mat(TUME), false); K.iste(x, z, a, { h: .48, y }); };
  const MAA = K => (x, z) => World.ground(X + x, Z + z) - K.g.position.y;

  const suurJoon = maa => tous(maa, joon(maa, 0, -3, -1.75, .7, 40, maa(0, 0) + 1.2, 34), 12, 14);
  const vaikeJoon = maa => tous(maa, rida(24), 22, 9);
  const koobas = L => { const p = L[L.length >> 1], o = 1.9; return { x: p.x - p.dx * o, z: p.z - p.dz * o, y: p.y0, a: Math.atan2(-p.dx, -p.dz), p }; };

  Koht({
    id: 'taevaskoda', nimi: 'Taevaskoda', x: X, z: Z, a: 0, r: 260, kaugus: 420, takso: [137380, 142980, 1.57],
    valis(K) {
      const maa = MAA(K), o = K.o, G = () => K.G, M = c => K.mat(c);
      const S = suurJoon(maa), V = vaikeJoon(maa);
      muur(K, maa, S); jogi(K, maa, S, 7); laudtee(K, maa, S, 8, 6, 34);
      muur(K, maa, V); jogi(K, maa, V, 4); laudtee(K, maa, V, 4.6, 2, 22); purre(K, maa);
      for (const i of [9, 15, 16, 24, 29]) { const p = S[i], h = p.y0 + (p.y1 - p.y0) * (.45 + mira(i, 3) * .4), m = K.mesh(new T.SphereGeometry(.45, 7, 5).scale(1, .7, .5), M(0x3a2418), p.x - p.dx * .5, h, p.z - p.dz * .5); m.rotation.y = Math.atan2(p.dx, p.dz); }
      const vaade = (L, i, v) => { const p = L[i]; return [p.x - p.dx * v, p.z - p.dz * v]; };
      const [ex, ez] = vaade(S, 20, 11), [px, pz] = vaade(S, 14, 12), [sx, sz] = vaade(S, 27, 11.5), ya = maa(sx, sz);
      pink(K, maa, px, pz, Math.atan2(S[14].dx, S[14].dz));
      for (const u of [-.55, .55]) K.box(sx + u - .05, ya - .3, sz - .05, sx + u + .05, ya + 1.6, sz + .05, M(TUME), false); K.box(sx - .75, ya + .9, sz - .04, sx + .75, ya + 1.7, sz + .04, M(PUU), false);
      { const s = K.silt('SUUR TAEVASKODA', 1.4, .5, { bg: '#e8dcc0', fg: '#3a2414' }); s.position.set(sx, ya + 1.3, sz - .06); s.rotation.y = PI; K.g.add(s); }
      const matkaja = K.inimene({ x: ex + 2.6, z: ez - 1, y: maa(ex + 2.6, ez - 1), a: -.6, nimi: 'matkaja Triin', pose: 'seisab', jutt: ['see sein on vanem kui dinosaurused', 'liivakivi, ära nimesid kraabi', 'pildil tuleb ta alati väiksem', 'mul on võileib, ära küsi', 'väike koda on allavoolu, seal on koobas'], look: { top: 0xc8502a, hair: 0x5a3a1a, age: 29, female: 1 } });
      K.tegu({ id: 'kaja', x: ex, z: ez, y: maa(ex, ez), r: 2.4, label: 'Hüüa kaja', fn: () => { const g = G(), n = o.kaja = (o.kaja || 0) + 1, s = ['KUS ÕLLE ON', 'KAAAK', 'OPEL EI KÄIVITU', 'TEREEE'][(n - 1) % 4]; g.say(g.P, s, 1.8); g.hiljem?.(1.8, () => g.toast(s.toLowerCase() + '... ' + s.toLowerCase().slice(-6) + '...')); if (n == 1) g.add(80, 'ajasid Taevaskoja kajama'); if (n == 4) g.hiljem?.(3.6, () => g.say(matkaja, 'linnud läksid ära', 2.2)); } });
      K.tegu({ id: 'sein', x: sx - 2.4, z: sz, y: maa(sx - 2.4, sz), r: 1.6, label: 'Vaata seina üles', fn: () => { const g = G(); g.say(g.P, 'üle kahekümne meetri punast liiva', 2.8); if (!o.sein) { o.sein = 1; g.add(60, 'vaatasid Suurt Taevaskoda'); } } });
      const [kx, kz] = vaade(S, 32, 9.5);
      K.tegu({ id: 'kivi', x: kx, z: kz, y: maa(kx, kz), r: 2, label: 'Viska lutsu', fn: () => { const g = G(), n = o.luts = (o.luts || 0) + 1, h = (n * 7) % 6; g.say(g.P, h ? h + ' hüpet' : 'plumps', 2); if (h == 5 && !o.viis) { o.viis = 1; g.add(90, 'viskasid viiese lutsu'); } } });
      const C = koobas(V), [ax, az] = vaade(V, 6, 2.6), yb = maa(ax, az), pime = M(0x140c08);
      { const p = C.p, m = K.mesh(new T.CircleGeometry(1.5, 12, 0, PI), pime, p.x - p.dx * 1.55, C.y + .6, p.z - p.dz * 1.55); m.rotation.y = C.a; K.kastR(p.x - p.dx * 1.5, p.z - p.dz * 1.5, C.a, 1.5, .06, C.y - .5, C.y + .62, pime, false);
        for (const s of [-1, 1]) K.mesh(new T.DodecahedronGeometry(.8), M(0xa85a36), p.x - p.dx * 1.4 + Math.cos(C.a) * s * 1.9, C.y + .5, p.z - p.dz * 1.4 - Math.sin(C.a) * s * 1.9); }
      K.pind(C.x - 1.4, C.z - 1.4, C.x + 1.4, C.z + 1.4, C.y + .1);
      K.uks(C.x, C.z, C.a, { to: 'koobas', label: 'Poe koopasse', w: 1.6, y: C.y + .1 });
      K.mesh(new T.CylinderGeometry(.9, 1, .3, 14), M(0x8d877c), ax, yb + .1, az); K.mesh(new T.CylinderGeometry(.7, .7, .04, 14), M(0x7ab0c0), ax, yb + .27, az); K.ring(ax, az, .95, yb - 1, yb + .5);
      K.tegu({ id: 'allikas', x: ax, z: az, y: yb, r: 2, label: 'Joo Emalättest', fn: () => { const g = G(); g.fx?.('gulp'); if (g.S) g.S.drunk = Math.max(0, (g.S.drunk || 0) - 20); g.say(g.P, K.pick(['jääkülm', 'pea läks selgeks', 'parem kui poe vesi']), 2.4); if (!o.allikas) { o.allikas = 1; g.add(80, 'jõid Emalättest'); } } });
      const [bx, bz] = vaade(V, 17, 7); pink(K, maa, bx, bz, Math.atan2(V[17].dx, V[17].dz));
      const [hx, hz] = vaade(V, 9, 7);
      K.inimene({ x: hx, z: hz, y: maa(hx, hz), a: 1, nimi: 'vana matkaja Heino', pose: 'seisab', jutt: ['koobas on madal, pea alla', 'allikas ei külmu talvel ka', 'käisin siin ekskursioonil aastal üks', 'neitsi koopas pole neitsit, kontrollisin', 'laudtee on libe'], look: { top: 0x3a5a3a, hair: 0xd8d8d8, age: 74 } });
    },
    kauge(K) { World.ground(X, Z); const maa = MAA(K); for (const L of [suurJoon(maa), vaikeJoon(maa)]) { const P = []; for (let i = 0; i + 4 < L.length; i += 4) { const a = L[i], b = L[i + 4]; P.push(a.x, a.y0, a.z, b.x, b.y0, b.z, b.x, b.y1, b.z, a.x, a.y0, a.z, b.x, b.y1, b.z, a.x, a.y1, a.z); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(P.length / 3 * 2), 2)); g.computeVertexNormals(); K.mesh(g, new T.MeshLambertMaterial({ color: 0xb0643c, side: T.DoubleSide })); } },
    sees: {
      koobas: { valgus: { taevas: 0x806050, maa: 0x40241a, jou: .7 }, tee(K) {
        const maa = MAA(K), o = K.o, G = () => K.G, M = c => K.mat(c), C = koobas(vaikeJoon(maa)), y = C.y + .1;
        const s = Math.sin(C.a), c = Math.cos(C.a), at = (u, v) => [C.x + u * c - v * s, C.z - u * s - v * c], kast = (u, v, w, d, y0, y1, col, solid = true) => K.kastR(...at(u, v), C.a, w / 2, d / 2, y + y0, y + y1, M(col), solid);
        const asi = (geo, col, u, v, h) => { const [x, z] = at(u, v); return K.mesh(geo, typeof col == 'number' ? M(col) : col, x, y + h, z); };
        { const q = [at(-3, -1), at(3, -1), at(3, 10), at(-3, 10)], xs = q.map(p => p[0]), zs = q.map(p => p[1]); K.pind(Math.min(...xs) - 1, Math.min(...zs) - 1, Math.max(...xs) + 1, Math.max(...zs) + 1, y); }
        kast(0, 4.2, 6.6, 10.6, -.3, 0, 0x8a5a3a, false); kast(0, 4.2, 6.6, 10.6, 3.2, 3.5, 0x5a3020, false);
        kast(0, 9.3, 6.4, .5, 0, 3.2, 0x9c5232); kast(0, -1.05, 6.4, .3, 0, 3.2, 0x6a3a24); for (const q of [-1, 1]) kast(q * 3.1, 4.2, .4, 10.6, 0, 3.2, 0xa85a36);
        for (let i = 0; i < 46; i++) { const q = i % 2 ? 1 : -1, v = mira(i, 1) * 9.4 + 4.4, h = (mira(i, 2) + .5) * 3; const m = asi(new T.DodecahedronGeometry(.4 + mira(i, 3) * .3).scale(.4, 1, 1.4), [0x8a4a2a, 0x9c5a36, 0x7a3e24][i % 3], q * 2.98, v, h); m.rotation.set(i * .7, C.a, 0, 'YXZ'); }
        for (let i = 0; i < 14; i++) { const m = asi(new T.ConeGeometry(.16, .6 + mira(i, 5) * .4, 6), 0x9c5232, mira(i, 6) * 4.6, mira(i, 7) * 8 + 4.6, 3); m.rotation.x = PI; }
        { const m = asi(new T.CircleGeometry(1, 16), 0x6a90a0, 1.7, 7.8, .02); m.rotation.x = -PI / 2; asi(new T.TorusGeometry(1, .14, 6, 18), 0x8d877c, 1.7, 7.8, .04).rotation.x = PI / 2; }
        kast(0, -.86, 1.3, .08, 0, 2, 0xc8e0e8, false); K.uks(...at(0, -.4), C.a + PI, { to: null, label: 'Poe välja', w: 1.4, y });
        kast(-1.9, 6, .9, 2, 0, .45, 0x7a4a30); K.iste(...at(-1.8, 6), Math.atan2(c, -s), { h: .45, y });
        const leek = new T.MeshBasicMaterial({ color: 0xffc050 });
        for (const [u, v] of [[-2.5, 2.5], [2.5, 4], [-2.4, 8.4]]) { kast(u, v, .5, .5, 0, .6, 0x6a4a30); asi(new T.CylinderGeometry(.05, .05, .2, 8), 0xf0e8d0, u, v, .7); asi(new T.ConeGeometry(.04, .13, 6), leek, u, v, .86); const [x, z] = at(u, v); K.valgus(x, y + 1.3, z, 0xffb060, 5, 8); }
        const nahk = new T.Group(); for (const q of [-1, 1]) { const m = new T.Mesh(new T.BoxGeometry(.28, .02, .14), M(0x1c1410)); m.position.x = q * .17; nahk.add(m); } nahk.add(new T.Mesh(new T.SphereGeometry(.07, 6, 4), M(0x1c1410))); K.g.add(nahk); K.lahti(nahk);
        let lend = 0; K.tick((dt, t) => { lend = Math.max(0, lend - dt); const [x, z] = lend ? at(Math.sin(t * 2.3) * 1.8, 4 + Math.cos(t * 1.7) * 2.5) : at(-1.2, 8.7); nahk.position.set(x, y + (lend ? 2.3 + Math.sin(t * 5) * .2 : 2.8), z); nahk.rotation.y = t * (lend ? 2 : 0); });
        const tegu = (id, u, v, label, fn) => { const [x, z] = at(u, v); K.tegu({ id, x, z, y, r: 1.4, label, fn }); };
        tegu('kaja', 0, 3.5, 'Huika koopas', () => { const g = G(); lend = 6; g.say(g.P, 'UU-UU', 1.6); g.hiljem?.(1.5, () => g.toast('uu... uu...')); if (!o.nahk) { o.nahk = 1; g.add(70, 'ajasid nahkhiire üles'); } });
        tegu('lomp', .9, 7.2, 'Vaata lompi', () => { const g = G(); g.say(g.P, K.pick(['ilus mees vaatab vastu', 'silmad on nagu eile', 'põhjas on kellegi kopikas']), 2.6); });
        tegu('neitsi', 1.4, 2.2, 'Küsi koopalt soovi', () => { const g = G(), n = o.soov = (o.soov || 0) + 1; g.say(g.P, ['et Opel käiks', 'et keegi teine maksaks', 'et pea ei valutaks'][(n - 1) % 3], 2.2); g.hiljem?.(2.3, () => g.toast(K.pick(['koobas mõtleb', 'koobas tilgub nõusolevalt', 'koobas vaikib']))); if (n == 1) g.add(50, 'soovisid koopas midagi'); });
      } }
    }, tapp: []
  });
}
