// Reopalu kalmistu: the old cemetery of Paide under tall trees: the small limestone chapel with its red tin roof, rows of crosses and stones, iron fences, a gate; a quiet place, one only looks. Frame: the middle of the chapel, +z out of its door.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const abi = (K, SILT) => {
    const G = () => K.G, W = K.G?.W;
    const maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
    const box = (c, x0, y0, z0, x1, y1, z1, so = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), so);
    const cyl = (c, x, y, z, r0, r1, h, n = 10, rx = 0, rz = 0) => { const m = K.mesh(new T.CylinderGeometry(r1, r0, h, n), K.mat(c), x, y + h / 2, z); m.rotation.set(rx, 0, rz); return m; };
    const kera = (c, x, y, z, r, sx = 1, sy = 1, sz = 1) => K.mesh(new T.SphereGeometry(r, 7, 5).scale(sx, sy, sz), K.mat(c), x, y, z);
    const say = (t, o, s = 2.4) => G().say(o || G().P, t, s);
    const punkt = (k, n, t) => { if (!K.o[k]) { K.o[k] = 1; G().add(n, t); } };
    const loe = k => K.o[k] = (K.o[k] || 0) + 1;
    const jutt = (id, x, z, label, l, q = {}) => K.tegu({ id, x, z, y: q.y || 0, r: q.r || 1.3, label, fn: () => { const n = loe('n_' + id); say(l[(n - 1) % l.length], q.kes); q.tee?.(n); } });
    const heli = (n, v = .8) => G().varu?.helid?.mangi(n, G().P?.p?.x, G().P?.p?.z, v);
    // one sheet for all the signs of the place: eight rows of [text, background, letters]
    let pilt;
    const silt = (i, w, h, x, y, z, a = 0) => {
      pilt ||= K.tex(512, 512, g => SILT.forEach(([t, bg, fg], k) => { g.fillStyle = bg; g.fillRect(0, k * 64, 512, 64); g.fillStyle = fg; g.font = 'bold 40px Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, 256, k * 64 + 34, 490); }));
      const q = new T.PlaneGeometry(w, h), uv = q.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setY(k, (uv.getY(k) * 64 + 448 - i * 64) / 512);
      const m = K.mesh(q, pilt, x, y, z); m.rotation.y = a; return m;
    };
    // a window on a wall that looks at a: frame, pane, the cross
    const aken = (x, y, z, a, w = 1.1, h = 1.4, raam = 0xf0ece0, klaas = 0x2a3a48) => { const s = Math.sin(a), c = Math.cos(a), q = (col, wd, hh, d) => { const m = K.mesh(new T.BoxGeometry(wd, hh, .04), K.mat(col), x + s * d, y, z + c * d); m.rotation.y = a; }; q(raam, w + .18, h + .18, .02); q(klaas, w, h, .05); q(raam, .07, h, .08); q(raam, w, .06, .08); };
    const tahud = (col, p) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); return K.mesh(g, K.mat(col)); };
    // a pitched roof over a rectangle; pikuti: the ridge runs along x, else along z; kelp: how far the ends lean in
    const katus = (x0, z0, x1, z1, y, rh, col, gcol, pikuti = true, kelp = 0, e = .45) => {
      const u0 = pikuti ? x0 : z0, u1 = pikuti ? x1 : z1, v0 = pikuti ? z0 : x0, v1 = pikuti ? z1 : x1, m = (v0 + v1) / 2;
      const P = (u, yy, v) => pikuti ? [u, yy, v] : [v, yy, u], tri = (l, a, b, c) => pikuti ? l.push(...a, ...b, ...c) : l.push(...a, ...c, ...b);
      const A = P(u0 - .2, y, v0 - e), B = P(u1 + .2, y, v0 - e), C = P(u1 + .2, y, v1 + e), D = P(u0 - .2, y, v1 + e), R = P(u0 - .2 + kelp, y + rh, m), S = P(u1 + .2 - kelp, y + rh, m), l = [], g = [];
      tri(l, A, B, C); tri(l, A, C, D); tri(l, D, C, S); tri(l, D, S, R); tri(l, B, A, R); tri(l, B, R, S); tri(kelp ? l : g, A, D, R); tri(kelp ? l : g, C, B, S); tahud(col, l); if (g.length) tahud(gcol, g);
      for (const v of [v0 - e, v1 + e]) { const a = P(u0 - .2, y - .12, v - .06), b = P(u1 + .2, y + .02, v + .06); box(0x3a302a, Math.min(a[0], b[0]), a[1], Math.min(a[2], b[2]), Math.max(a[0], b[0]), b[1], Math.max(a[2], b[2])); }
    };
    // a room: floor, ceiling, four walls
    const tuba = (x0, z0, x1, z1, h, sein, porand, lagi = 0xece6d8) => { box(porand, x0 - .1, -.2, z0 - .1, x1 + .1, 0, z1 + .1); box(lagi, x0 - .1, h, z0 - .1, x1 + .1, h + .1, z1 + .1); const m = K.mat(sein); for (const [a, b, c, d] of [[x0, z0, x1, z0], [x1, z0, x1, z1], [x1, z1, x0, z1], [x0, z1, x0, z0]]) K.sein(a, b, c, d, { h, t: .2, m }); K.pind(x0, z0, x1, z1, 0); };
    // a shut door drawn on a wall that looks at a
    const uks2 = (x, z, a, w = 1.1, h = 2.2, col = 0x6a4a2a, y = 0) => { const s = Math.sin(a), c = Math.cos(a), q = (cl, wd, hh, dd, u, yy, d) => { const m = K.mesh(new T.BoxGeometry(wd, hh, dd), K.mat(cl), x + u * c + s * d, y + yy, z - u * s + c * d); m.rotation.y = a; }; q(0xe8e0cc, w + .24, h + .12, .06, 0, (h + .12) / 2, .02); q(col, w, h, .06, 0, h / 2, .05); q(0x2a1c10, .04, h, .02, 0, h / 2, .09); q(0xc8a040, .08, .08, .08, .12, 1.05, .1); };
    return { G, W, maa, box, cyl, kera, say, punkt, loe, jutt, heli, silt, aken, tahud, katus, tuba, uks2 };
  };
  const KI = 0xc9c0aa, VA = 0xeae6da, PA = 0x8a877e, KA = 0x7a3a30, TU = 0x3a2c20, RA = 0x23262a, PU = 0x6a4c30, SA = 0xb4a684, MU = 0x59683c;
  // the graves' ground in map metres
  const ALA = [[46592, 59917], [46592, 60019], [46609, 60007], [46599, 59988], [46614, 59979], [46628, 60004], [46675, 59978], [46645, 59904], [46614, 59904]];
  const sees = (x, z) => ALA.reduce((s, [ax, az], i) => { const [bx, bz] = ALA[(i + 1) % ALA.length]; return (az > z) != (bz > z) && x < ax + (z - az) / (bz - az) * (bx - ax) ? !s : s; }, false);
  function valis(K) {
    const { G, W, maa, box, cyl, kera, aken, katus, uks2, say } = abi(K, []);
    // the chapel
    box(KI, -4.15, -1.5, -3.12, 4.15, 3.6, 3.12, true); box(PA, -4.23, -1.5, -3.2, 4.23, .55, 3.2); box(VA, -4.25, 3.45, -3.22, 4.25, 3.65, 3.22);
    katus(-4.15, -3.12, 4.15, 3.12, 3.65, 2.8, KA, KI, true, 0, .35);
    box(KI, -1.4, 3.6, 2.6, 1.4, 4.3, 3.2); katus(-1.4, .6, 1.4, 3.2, 4.3, 1.3, KA, KI, false, 0, .2);
    box(KI, -.45, 5.6, -.45, .45, 7, .45); cyl(RA, 0, 7, 0, .75, 0, 1.1, 4); box(RA, -.04, 8, -.04, .04, 9, .04); box(RA, -.3, 8.55, -.04, .3, 8.63, .04);
    for (const x of [-2.7, 2.7]) { aken(x, 1.8, 3.12, 0, .8, 1.6, VA); aken(x, 1.8, -3.12, PI, .8, 1.6, VA); cyl(VA, x, 2.6, 3.13, .49, .49, .03, 12, H2); cyl(RA, x, 2.6, 3.15, .4, .4, .03, 12, H2); }
    for (const x of [-4.15, 4.15]) aken(x, 1.8, 0, x < 0 ? -H2 : H2, .8, 1.6, VA);
    const h = maa(0, 4);
    cyl(VA, 0, h + 2.25, 3.14, .76, .76, .05, 14, H2); uks2(0, 3.12, 0, 1.3, 2.3, PU, h); box(PA, -1.1, h - .5, 3.12, 1.1, h + .08, 4);
    K.tegu({ id: 'uks', x: 0, z: 4.1, y: maa(0, 4.1), r: .9, label: 'Katsu ust', fn: () => say('lukus. vaikselt') });
    // the gravel way from the door and the gate at its end
    for (let z = 4; z < 17; z += 1.5) { const y = maa(0, z + .75); box(SA, -1, y - .3, z, 1, y + .03, z + 1.52); }
    for (const x of [-1.9, 1.9]) { const y = maa(x, 17.5); box(KI, x - .4, y - .5, 17.1, x + .4, y + 2.3, 17.9, true); cyl(KA, x, y + 2.3, 17.5, .62, 0, .6, 4, 0, 0).rotation.y = PI / 4; }
    for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { const x = s * (2.7 + i * .9), y = maa(x, 17.5); box(PA, x - .43, y - .5, 17.3, x + .43, y + .5 + (i % 3) * .07, 17.7, true); }
    // graves in rows: crosses, stones, mounds, a few iron fences
    let s = 41; const r = () => (s = s * 16807 % 2147483647) / 2147483647, [X0, Z0] = K.linna(0, 0), [X1, Z1] = K.linna(1, 0), ux = X1 - X0, uz = Z1 - Z0;
    for (let X = 46595; X < 46674; X += 3.3) for (let Z = 59908; Z < 60016; Z += 4.1) {
      const mx = X + r() * .7, mz = Z + r() * .7, v = r(), t = r(); if (!sees(mx, mz) || !sees(mx + 1.5, mz + 1.5) || !sees(mx - 1.5, mz - 1.5) || t < .1) continue;
      const dx = mx - X0, dz = mz - Z0, x = dx * ux + dz * uz, z = -dx * uz + dz * ux;
      if ((Math.abs(x) < 7 && z > -6 && z < 19) || W?.mask?.(mx, mz) >= 20) continue;
      const y = maa(x, z);
      box(t < .5 ? MU : SA, x - .45, y - .3, z + .2, x + .45, y + .12, z + 1.9);
      if (v < .4) { const c = v < .15 ? VA : v < .28 ? TU : RA, H = .9 + r() * .5; box(c, x - .06, y - .2, z - .06, x + .06, y + H, z + .06); box(c, x - .32, y + H - .35, z - .05, x + .32, y + H - .23, z + .05); K.takista(x - .1, y - .2, z - .08, x + .1, y + H, z + .08); }
      else if (v < .75) { const w = .3 + r() * .2, H = .55 + r() * .45, c = v < .55 ? PA : v < .66 ? 0x4a4a50 : KI; box(c, x - w, y - .2, z - .09, x + w, y + H, z + .09, true); if (t > .6) cyl(c, x, y + H, z, w, w, .14, 10, H2).scale.z = .6; }
      else { cyl(PA, x, y - .2, z, .42, .3, .55, 6); K.ring(x, z, .4, y - .2, y + .35); }
      if (t > .9) { for (const u of [-.75, .75]) box(RA, x + u - .03, y - .2, z + .1, x + u + .03, y + .6, z + 2.05); box(RA, x - .75, y + .52, z + 2.01, x + .75, y + .58, z + 2.05); for (let i = -2; i < 3; i++) box(RA, x + i * .28 - .02, y - .2, z + 2.01, x + i * .28 + .02, y + .55, z + 2.04); }
      else if (t > .75) { cyl(0xc83a30, x + .2, y + .1, z + .5, .07, .08, .14, 6); kera(0xf0f0e0, x - .2, y + .17, z + .45, .1); }
    }
    // old trees
    for (const [x, z, H, k] of [[-7, 4, 9, 0], [7.5, -3, 11, 1], [-9, -10, 10, 1], [5, 14, 8, 0], [-14, 12, 11, 1], [13, 9, 10, 0], [1, -12, 12, 0], [-18, -3, 9, 0], [17, -10, 11, 1]]) {
      const y = maa(x, z); cyl(PU, x, y - .4, z, .34, .2, H * .65, 7); K.ring(x, z, .36, y - .5, y + H);
      if (k) for (let i = 0; i < 3; i++) cyl(0x2f4a30, x, y + H * .4 + i * H * .2, z, 2.3 - i * .55, 0, H * .3, 8);
      else for (const [u, q, w, R] of [[0, .78, 0, 2.3], [1.1, .66, .5, 1.6], [-1, .7, -.6, 1.7], [.2, .94, .2, 1.4]]) kera(0x4a6436, x + u, y + H * q, z + w, R, 1, .85, 1);
    }
    for (const [x, z, a] of [[-2.2, 9, H2], [2.2, 12.5, -H2]]) { const y = maa(x, z); box(PU, x - .2, y + .42, z - .8, x + .22, y + .5, z + .8); for (const u of [-.7, .6]) box(TU, x - .15, y - .3, z + u, x + .15, y + .42, z + u + .1); K.takista(x - .22, y - .3, z - .8, x + .24, y + .46, z + .8); K.iste(x, z, a, { h: .5, y }); }
  }
  Koht({
    id: 'reopalu_kalmistu', nimi: 'Reopalu kalmistu', x: 46625.5, z: 59942.4, a: 2.077, r: 70, kaugus: 250, etak: [442329], takso: [46668, 59920, 0],
    valis, tapp: []
  });
}
