// Aidu veespordikeskus in the old oil shale quarry: a wooden jetty on the flooded channel, canoes one really paddles round four buoys, the rowing lanes, a trainer and a shed with benches. Frame: the shore by the main building, +z out over the water.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    const kast = (m, x0, y0, z0, x1, y1, z1) => { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); };
    const toru = (m, x, y, z, r0, r1, h, n = 8, a0 = 0) => { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } };
    const lapp = (m, x, y, z, a, w, h, d = .04, u) => { const c = Math.cos(a), s = Math.sin(a), p = (i, j) => [x + i * c + d * s, y + j, z - i * s + d * c]; nel(m, p(-w / 2, 0), p(w / 2, 0), p(w / 2, h), p(-w / 2, h), u); };
    const kaar = (m, x, y, z, a, w, h, d = .05) => { const c = Math.cos(a), s = Math.sin(a), p = ([i, j]) => [x + i * c + d * s, y + j, z - i * s + d * c], l = [[-w / 2, 0], [w / 2, 0]]; for (let i = 0; i <= 8; i++) l.push([Math.cos(i / 8 * PI) * w / 2, h - w / 2 + Math.sin(i / 8 * PI) * w / 2]); for (let i = 0; i < l.length; i++) kolm(m, p([0, h * .45]), p(l[i]), p(l[(i + 1) % l.length])); };
    const lagi = (m, pts, y) => { for (const f of T.ShapeUtils.triangulateShape(pts.map(p => new T.Vector2(p[0], p[1])), [])) { let [a, b, c] = f.map(i => pts[i]); if ((b[1] - a[1]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[1] - a[1]) < 0) [b, c] = [c, b]; kolm(m, [a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]]); } };
    const lopp = () => { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } };
    return { kolm, nel, kast, toru, lapp, kaar, lagi, lopp };
  };
  const seinad = (pts, fn) => { let s = 0; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; s += a[0] * b[1] - b[0] * a[1]; } const q = s > 0 ? [...pts].reverse() : pts; for (let i = 0; i < q.length; i++) { const a = q[i], b = q[(i + 1) % q.length], dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz), an = Math.atan2(-dz, dx); fn(a, b, L, an, t => [a[0] + dx * t / L, a[1] + dz * t / L], i); } };
  const taka = (K, a, b, y0, y1, t = .2) => K.kastR((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.atan2(-(b[1] - a[1]), b[0] - a[0]), Math.hypot(b[0] - a[0], b[1] - a[1]) / 2, t, y0, y1, null);
  const silt = (K, t, x, y, z, a, w, h, bg, fg) => { const m = K.silt(t, w, h, { bg, fg }); m.position.set(x, y, z); m.rotation.y = a; K.g.add(m); return m; };
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .7), hiljem = (K, s, f) => K.G?.hiljem?.(s, f);
  const PUU = 0x9a7248, TUME = 0x5a4430, VA = 0xf2eee4, PU = 0xc8362a, KOLL = 0xe8b820, SI = 0x2a6ac8, MET = 0x8a9298;
  const OX = 131418, OZ = 9101, A = -.43, CA = Math.cos(A), SA = Math.sin(A);
  const L = (X, Z) => [(X - OX) * CA - (Z - OZ) * SA, (X - OX) * SA + (Z - OZ) * CA];
  const maa = (K, x, z) => World.ground(...K.linna(x, z)) - K.raam.y;
  const POID = [[9, 24], [-14, 34], [-30, 24], [-13, 15]];
  const paat = (K, col) => { const g = new T.Group(), P = Pliiats({ mat: K.mat, mesh: (geo, m) => K.mesh(geo, m, 0, 0, 0, g) }); const S = [[-1.9, .04], [-1.2, .34], [0, .44], [1.2, .34], [1.9, .04]]; for (let i = 0; i + 1 < S.length; i++) { const [z0, w0] = S[i], [z1, w1] = S[i + 1]; for (const s of [-1, 1]) { const a = [s * w0 * .5, 0, z0], b = [s * w1 * .5, 0, z1], c = [s * w1, .34, z1], d = [s * w0, .34, z0]; P.nel(col, a, b, c, d); P.nel(TUME, d, c, b, a); } P.nel(PUU, [-w0 * .5, .02, z0], [-w1 * .5, .02, z1], [w1 * .5, .02, z1], [w0 * .5, .02, z0]); } P.kast(TUME, -.4, .16, -.3, .4, .21, 0); P.lopp(); K.g.add(g); K.lahti(g); return g; };
  Koht({
    id: 'aidu_veekeskus', nimi: 'Aidu veespordikeskus', x: OX, z: OZ, a: A, r: 60, kaugus: 500, takso: [131472, 9100, 0],
    valis(K) {
      const P = Pliiats(K), G = () => K.G, o = K.o, vy = (World.vesi(OX - 8, OZ + 18) ?? 42.45) - K.raam.y, D = Math.max(vy + .4, ...[-5, -2.5, 0, 2.5, 5].flatMap(x => [9, 10.2, 11.4].map(z => maa(K, x, z) + 1)));
      const maaZ = z => Math.max(maa(K, -1.6, z), maa(K, 0, z), maa(K, 1.6, z)), h = z => z < -2 ? maaZ(z) + Math.max(0, Math.min(1, (z + 7) / 5)) * 1.05 : Math.max(D, maaZ(z) + 1.05);
      for (let z = -7; z < 9; z += .5) { const a = h(z), b = h(z + .5); P.nel(z * 2 % 2 ? PUU : 0x8a6440, [-1.6, b, z + .48], [1.6, b, z + .48], [1.6, a, z], [-1.6, a, z]); P.nel(TUME, [1.6, a - .12, z], [1.6, b - .12, z + .5], [1.6, b, z + .5], [1.6, a, z]); P.nel(TUME, [-1.6, b - .12, z + .5], [-1.6, a - .12, z], [-1.6, a, z], [-1.6, b, z + .5]); }
      P.kast(PUU, -5, D - .14, 9, 5, D, 11.4); P.kast(TUME, -1.6, D - .14, 8.9, 1.6, D - .02, 9.1);
      for (const x of [-1.6, 1.6]) for (let z = -4; z < 9; z += 3) P.toru(TUME, x, Math.min(vy - 1.4, maaZ(z) - .3), z, .13, .13, h(z) + .45 - Math.min(vy - 1.4, maaZ(z) - .3), 6); for (const x of [-5, 5]) for (const z of [9.1, 11.3]) P.toru(TUME, x, vy - 1.6, z, .15, .15, D - vy + 2.1, 6);
      K.pind(-1.6, -7, 1.6, 9, (x, z) => h(z)); K.pind(-5, 9, 5, 11.4, D);
      const hx = 8, hz = -11, hy = maa(K, hx, hz); for (const x of [-2.2, 2.2]) for (const z of [-1.5, 1.5]) { P.kast(TUME, hx + x - .09, maa(K, hx + x, hz + z) - .5, hz + z - .09, hx + x + .09, hy + 2.6, hz + z + .09); K.ring(hx + x, hz + z, .14, hy - 1, hy + 2.6); } P.nel(PU, [hx - 2.6, hy + 2.5, hz + 2], [hx + 2.6, hy + 2.5, hz + 2], [hx + 2.6, hy + 3.1, hz - 1.9], [hx - 2.6, hy + 3.1, hz - 1.9]); P.nel(TUME, [hx + 2.6, hy + 2.45, hz + 2], [hx - 2.6, hy + 2.45, hz + 2], [hx - 2.6, hy + 3.05, hz - 1.9], [hx + 2.6, hy + 3.05, hz - 1.9]);
      K.asi('pink', hx - .8, hz - .8, 0, { y: hy }); K.iste(hx - .8, hz - .8, 0, { h: .45, y: hy }); K.asi('kylmkapp', hx + 1.6, hz - 1, 0, { y: hy });
      silt(K, 'AIDU AERUD', hx, hy + 2.25, hz + 1.62, 0, 3.4, .5, '#1c4a7a', '#fff'); silt(K, 'ujuda oma vastutusel', hx, hy + 1.9, hz + 1.62, 0, 2.6, .28, '#f2eee4', '#8a2a1a');
      const rx = -8, rz = -10, ry = maa(K, rx, rz); for (const s of [-1.4, 1.4]) P.kast(TUME, rx + s - .08, ry - .5, rz - .08, rx + s + .08, ry + 1.8, rz + .08); [KOLL, PU, SI].forEach((c, i) => P.kast(c, rx - 2.2, ry + .35 + i * .55, rz - .25, rx + 2.2, ry + .65 + i * .55, rz + .25)); K.takista(rx - 2.3, ry - 1, rz - .35, rx + 2.3, ry + 2, rz + .35);
      for (const x of [-40, -52, -64]) for (let z = 12; z < 70; z += 6) P.toru(z % 12 ? VA : PU, x, vy - .05, z, .22, .12, .3, 6);
      POID.forEach(([x, z], i) => { P.toru(PU, x, vy - .2, z, .5, .4, .7, 8); P.toru(VA, x, vy + .5, z, .4, .1, .5, 8); P.kast(TUME, x - .03, vy + 1, z - .03, x + .03, vy + 1.7, z + .03); silt(K, String(i + 1), x, vy + 1.85, z, PI, .5, .5, '#fff', '#111'); silt(K, String(i + 1), x, vy + 1.85, z, 0, .5, .5, '#fff', '#111'); });
      P.lopp();
      for (const [x, z, c] of [[3.6, 5, SI], [-3, 1, PU]]) paat(K, c).position.set(x, vy - .12, z);
      const boot = paat(K, KOLL), kodu = [6, 10, 0]; boot.position.set(kodu[0], vy - .12, kodu[1]); boot.rotation.y = kodu[2];
      const mola = new T.Group(); K.mesh(new T.CylinderGeometry(.025, .025, 2, 6).rotateZ(H2), K.mat(TUME), 0, 0, 0, mola); for (const s of [-1, 1]) K.mesh(new T.BoxGeometry(.4, .18, .03), K.mat(VA), s * 1.1, 0, 0, mola); boot.add(mola); mola.position.set(0, .7, .25);
      const treener = K.inimene({ x: -3.8, z: 10.4, y: D, a: 1.8, nimi: 'treener Kadri', pose: 'seisab', jutt: ['põlved koos, aer vette', 'vanasti kaevati siin põlevkivi', 'kanaleid on kümneid kilomeetreid', 'ümber minna võib, uppuda mitte', 'vest selga, isegi sulle'], look: { top: 0xe8781e, hair: 0xc8a050, age: 36, female: 1 } });
      K.inimene({ x: hx + .6, z: hz - .6, y: hy, a: -.2, nimi: 'sõudja Siim', pose: 'seisab', jutt: ['hommikul udu, õhtul sääsed', 'mina sõuan selg ees', 'finiš on seal kus õlu', 'peod on villis'], look: { top: 0x1c4a7a, hair: 0x5a3a20, age: 24 } });
      let soit = null;
      const lopeta = () => { const g = G(), s = soit; if (!s) return; soit = null; boot.position.set(kodu[0], vy - .12, kodu[1]); boot.rotation.y = kodu[2]; mola.rotation.set(0, 0, 0); if (g.P.sc === s.sc) { g.P.sc = null; g.P.p.set(...s.sc.out.slice(0, 3)); g.P.v.set(0, 0, 0); g.P.face = s.sc.out[3]; } };
      K.tegu({ id: 'kanuu', x: 4.4, z: 10.2, y: D, r: 1.7, label: 'Istu kanuusse', fn: () => { const g = G(); if (g.P.sc) return; const c = g.koht(K, kodu[0], kodu[1], 0, vy - .06), d = g.koht(K, 3.5, 10.2, -H2, D);
        const sc = g.P.sc = { x: c.x, y: c.y, z: c.z, face: c.face, cam: [c.face + PI, .3, 6], out: [d.x, d.y + .1, d.z, d.face], pose: (m, t) => { g.sitLow(m, t); const q = soit?.f || 0, w = Math.sin(soit?.faas || 0); m.armL?.rotation.set(-1.1 + w * .35 * q, 0, .25); m.armR?.rotation.set(-1.1 - w * .35 * q, 0, -.25); }, vaade: (cam, dt) => { const s = soit; if (!s) return; const [X, Z] = [s.sc.x, s.sc.z], k = 1 - Math.exp(-dt * 4 || 0); s.cy += Math.atan2(Math.sin(s.sc.face - s.cy), Math.cos(s.sc.face - s.cy)) * (k || 1); cam.position.set(X - Math.sin(s.cy) * 5.5, s.sc.y + 2.6, Z - Math.cos(s.cy) * 5.5); cam.lookAt(X + Math.sin(s.cy) * 2, s.sc.y + .7, Z + Math.cos(s.cy) * 2); } };
        soit = { sc, x: kodu[0], z: kodu[1], h: kodu[2], v: 0, f: 0, faas: 0, i: 0, t: 0, cy: c.face, kokku: 0 }; heli(K, 'sammud'); g.toast('aeruta poide 1-4 ümber'); } });
      K.tick(dt => { const s = soit; if (!s) return; const g = G(); if (g.P.sc !== s.sc) return lopeta(); const ix = g.inp?.x || 0, iy = g.inp?.y || 0;
        s.h -= ix * dt * 1.5; s.v += (iy * (iy > 0 ? 4.2 : 1.5) - s.v) * Math.min(1, dt * .9); s.f = Math.min(1, Math.abs(iy) + Math.abs(ix)); s.faas += dt * 4.5 * s.f;
        const x = s.x + Math.sin(s.h) * s.v * dt, z = s.z + Math.cos(s.h) * s.v * dt, vesi = [1.9, -1.9].every(d => { const [X, Z] = K.linna(x + Math.sin(s.h) * d, z + Math.cos(s.h) * d), w = World.vesi(X, Z); return w !== null && World.ground(X, Z) < K.raam.y + vy - .2; }) && Math.hypot(x, z) < 75 && !(Math.abs(x) < 6 && z < 12.6);
        if (vesi || Math.abs(x - kodu[0]) + Math.abs(z - kodu[1]) < 3) { s.x = x; s.z = z; s.kokku += Math.abs(s.v) * dt; } else s.v = 0;
        const c = g.koht(K, s.x, s.z, s.h, vy - .06); s.sc.x = c.x; s.sc.y = c.y; s.sc.z = c.z; s.sc.face = c.face; boot.position.set(s.x, vy - .12, s.z); boot.rotation.y = s.h; mola.rotation.z = Math.sin(s.faas) * .5 * s.f; mola.rotation.y = Math.cos(s.faas) * .3 * s.f;
        if (s.i || s.kokku > 1) s.t += dt;
        if (s.i < 4 && Math.hypot(s.x - POID[s.i][0], s.z - POID[s.i][1]) < 4.5) { s.i++; g.fx('clank'); g.toast(s.i < 4 ? 'poi ' + s.i + ' võetud' : 'VIIMANE! tagasi kaile'); }
        if (s.i == 4 && Math.hypot(s.x - kodu[0], s.z - kodu[1]) < 5) { const aeg = Math.round(s.t); lopeta(); g.toast('AEG ' + aeg + ' s', 'huge'); g.say(treener, aeg < 45 ? 'olümpiale sind' : 'jõudsid kohale, tubli', 2.8); o.rekord = Math.min(o.rekord || 1e9, aeg); if (!o.ring) { o.ring = 1; g.add(250, 'aerutasid Aidus ringi'); } } });
      K.tegu({ id: 'randu', x: 0, z: 0, sc: 1, on: () => !!soit, label: 'Randu kaile', fn: () => { const g = G(), s = soit, loik = s.kokku; lopeta(); g.say(g.P, loik > 8 ? 'käed nagu makaronid' : 'see oligi kõik v', 2.4); if (loik > 8 && !o.aer) { o.aer = 1; g.add(80, 'käisid kanuuga vee peal'); } } });
      K.tegu({ id: 'jaatis', x: hx + 1.6, z: hz, y: hy, r: 1.3, label: 'Võta jäätis 3 €', fn: () => { const g = G(); if (!g.maksa(3)) return g.say(g.P, 'külm kapp, tühi tasku', 2.2); g.fx('gulp'); g.say(g.P, K.pick(['ajukülm', 'vanilje, klassika']), 2.2); } });
    }
  });
}
