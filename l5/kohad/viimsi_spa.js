// Atlandis H3O, the water park at Haabneeme: a blue glass block with white waves and slides poking out; a lobby and a tall pool hall with a wave basin, a tube slide and the scientific baths. Frame: the middle of the west front, +z out of the door.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, VA = 0xf1f3f2, TU = 0x2c3238, HA = 0x9aa4aa, PU = 0xa9784c, KL = 0x5f93ab;
  let PILT;
  const silt = (K, i, w, h, x, y, z, a = 0) => { PILT ||= K.tex(512, 512, g => SILT.forEach(([t, bg, fg], j) => { g.fillStyle = bg; g.fillRect(0, j * 64, 512, 64); g.fillStyle = fg; g.font = 'bold 44px Arial,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, 256, j * 64 + 34, 494); })); const q = new T.PlaneGeometry(w, h), uv = q.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setY(k, (448 - i * 64 + uv.getY(k) * 64) / 512); const m = K.mesh(q, PILT, x, y, z); m.rotation.y = a; return m; };
  const kast = (K, x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, typeof c == 'number' ? K.mat(c) : c, s);
  // the walls of the real outline with window bands on them, and the flat roof
  const kest = (K, P, h, col, akn, katus = 0x4a5056) => {
    let ala = 0; P.forEach(([x, z], i) => { const [u, v] = P[(i + 1) % P.length]; ala += x * v - u * z; }); const s = ala > 0 ? 1 : -1;
    P.forEach(([x, z], i) => { const [u, v] = P[(i + 1) % P.length], dx = u - x, dz = v - z, L = Math.hypot(dx, dz), a = Math.atan2(-dz, dx), nx = s * dz / L, nz = -s * dx / L, mx = (x + u) / 2, mz = (z + v) / 2;
      K.kastR(mx, mz, a, L / 2, .18, -2.5, h, K.mat(col), true); K.kastR(mx, mz, a, L / 2 + .2, .24, h, h + .35, K.mat(TU), false);
      if (L > 3.5) for (const [y0, y1, c] of akn) { K.kastR(mx + nx * .2, mz + nz * .2, a, L / 2 - .6, .03, y0, y1, K.mat(c ?? KL, { emissive: 0x14242c }), false); const n = Math.floor((L - 1.2) / 2.8); for (let k = 1; k < n; k++) { const q = .6 + k * (L - 1.2) / n; K.kastR(x + dx * q / L + nx * .24, z + dz * q / L + nz * .24, a, .05, .03, y0, y1, K.mat(VA), false); } } });
    const p = []; for (const t of T.ShapeUtils.triangulateShape(P.map(([x, z]) => new T.Vector2(x, z)), [])) { const [a, b, c] = t.map(i => P[i]), yles = (b[1] - a[1]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[1] - a[1]) > 0; for (const [x, z] of yles ? [a, b, c] : [a, c, b]) p.push(x, h, z); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); K.mesh(g, K.mat(katus));
  };
  // a closed room: floor, four walls, ceiling
  const tuba = (K, x0, z0, x1, z1, h, sein, porand, lagi = VA) => { K.pind(x0, z0, x1, z1, 0); kast(K, x0 - .2, -.2, z0 - .2, x1 + .2, 0, z1 + .2, porand); kast(K, x0 - .2, h, z0 - .2, x1 + .2, h + .1, z1 + .2, lagi); kast(K, x0 - .2, 0, z0 - .2, x0, h, z1 + .2, sein, true); kast(K, x1, 0, z0 - .2, x1 + .2, h, z1 + .2, sein, true); kast(K, x0, 0, z0 - .2, x1, h, z0, sein, true); kast(K, x0, 0, z1, x1, h, z1 + .2, sein, true); };
  // a door drawn on a wall, a = looking into the room
  const uksel = (K, x, z, a, to, label, w = 1.6, i) => { const s = Math.sin(a), c = Math.cos(a); K.kastR(x + s * .04, z + c * .04, a, w / 2 + .12, .03, 0, 2.42, K.mat(TU), false); K.kastR(x + s * .08, z + c * .08, a, w / 2, .03, 0, 2.3, K.mat(0x9fd0e0, { emissive: 0x304c58 }), false); if (i != null) silt(K, i, w + .7, .4, x + s * .14, 2.66, z + c * .14, a); K.uks(x + s * .1, z + c * .1, a, { to, label, w }); };
  // once per visit of the list: points and the like
  const kord = (K, k) => (K.o[k] = (K.o[k] || 0) + 1) == 1;
  // swim trunks: the friends as people.js draws them, with nothing on but the trunks; dressed again when out of the water
  const VALIM = { boge: { hair: 0x1c1411, hairStyle: 'mullet', belly: -.3, beard: true }, habe: { muscle: true, longBeard: true, hair: 0xe8c55a, hairStyle: 'short', belly: -.6, height: 1.12, stache: true }, kerb: { hair: 0xeacb62, hairStyle: 'mane', belly: -.3, stache: true, beard: true, skin: 0xdca47e }, euro: { hair: 0x2b1c14, hairStyle: 'long', goatee: true, fit: true, belly: -.6, height: 1.08 }, vargas: { hair: 0x5b3a22, belly: -.3, height: .97, stache: true } };
  const UJUK = { boge: 0xc83a3a, habe: 0x2a7a4a, kerb: 0x2a2a30, euro: 0x2a5ab0, vargas: 0xe0a020 };
  const ujukad = g => { const id = typeof g.who == 'string' ? g.who : g.who?.id, q = g.ALL?.[id]; if (!q || !g.build || !VALIM[id]) return; const c = g.varu.ujukad ||= {}; c[id] ||= g.build(VALIM[id], m => { const k = g.mat(UJUK[id]); g.mesh(g.cyl(.25, .235, .26, 10), k, 0, -.02, 0, m.torso).scale.z = .95; for (const p of [m.legL, m.legR]) g.mesh(g.cyl(.14, .122, .2, 8), k, 0, -.08, 0, p); }); const d = q.d; q.d = c[id]; g.alasti(false); q.d = d; };
  const riidesse = g => g.alasti(false);
  // in a bath or a barrel: dressed again as soon as he is out of it, however he got out
  const vannis = K => { let s = null; K.tick(() => { if (s && K.G.P.sc !== s) { s = null; riidesse(K.G); } }); return sc => { s = sc; ujukad(K.G); }; };
  // guests in swimwear
  const trikoo = (c, naine) => (m, k) => { const mt = new T.MeshLambertMaterial({ color: c }), lisa = (geo, y, p) => { const q = new T.Mesh(geo, mt); q.position.y = y; p.add(q); return q; }; lisa(new T.CylinderGeometry(.25, .235, .26, 10), -.02, m.torso).scale.z = .95; if (naine) lisa(new T.CylinderGeometry(.268, .245, .46, 10), .3, m.torso).scale.z = .9; };
  // swimming: he is steered with the keys or the stick inside the basin [x0, z0, x1, z1], water at vy
  const basseinid = K => {
    const G = () => K.G; let q = null;
    const lopp = () => { const g = G(), s = q; q = null; if (!s) return; riidesse(g); if (g.P.sc === s.sc) g.P.sc = null; const c = g.koht(K, s.b.out[0], s.b.out[1], s.b.out[2]); g.P.p.set(c.x, c.y + .05, c.z); g.P.v.set(0, 0, 0); g.P.face = g.cv.yaw = c.face; g.fx?.('splash'); g.say(g.P, K.pick(['tilgun nagu kraan', 'ujukad jäid jalga', 'vesi jäi kõrva']), 2.2); };
    K.tick((dt, t) => {
      const s = q, g = G(); if (!s) return; if (g.P.sc !== s.sc) { q = null; riidesse(g); return; }
      const i = g.inp || { x: 0, y: 0 }, b = s.b; s.v += (i.y * 2.4 - s.v) * Math.min(1, dt * 2); s.a -= i.x * dt * 1.9; s.suk = Math.max(0, s.suk - dt);
      const nx = s.x + Math.sin(s.a) * s.v * dt, nz = s.z + Math.cos(s.a) * s.v * dt; s.x = Math.max(b.x0 + .7, Math.min(b.x1 - .7, nx)); s.z = Math.max(b.z0 + .7, Math.min(b.z1 - .7, nz));
      const roht = Math.abs(s.v) > .6, [X, Z] = K.linna(s.x, s.z), sc = s.sc; sc.x = X; sc.z = Z; sc.face = s.face0 + s.a; sc.cam[0] = sc.face; sc.y = s.y0 + b.vy + (roht ? -.3 : -1.12) + Math.sin(t * 2.2) * .03 - (s.suk > 0 ? Math.sin(Math.min(1, s.suk / 2) * PI) * 1 : 0); sc.roht = roht;
      if (Math.abs(s.v) > 1 && Math.random() < dt * 5) g.puff?.(g.V(X, s.y0 + b.vy + .05, Z), 1, 0xd8f4ff);
    });
    K.tegu({ id: 'sukeldu', x: 0, z: 0, sc: 1, label: 'Sukeldu', on: () => !!q && G()?.P?.sc === q.sc, fn: () => { const g = G(); q.suk = 2; g.fx?.('splash'); g.say(g.P, K.pick(['BULBULBUL', 'leidsin kapivõtme', 'põhjas on plaaster']), 2.4); if (kord(K, 'sukel')) g.add(50, 'sukeldusid päriselt'); } });
    K.tegu({ id: 'valja', x: 0, z: 0, sc: 1, label: 'Tule veest välja', on: () => !!q && G()?.P?.sc === q.sc, fn: lopp });
    // into the water at (x, z) looking a
    return (b, x, z, a) => { const g = G(); if (g.P.sc) return; ujukad(g); const c = g.koht(K, b.out[0], b.out[1], 0), f0 = g.koht(K, x, z, 0); q = { b, x, z, a, v: 0, suk: 0, y0: c.y, face0: f0.face }; const sc = q.sc = g.P.sc = { x: f0.x, y: c.y + b.vy - 1.12, z: f0.z, face: f0.face + a, roht: false, cam: [f0.face + a, .5, 3.6], out: [c.x, c.y, c.z, c.face], pose: (m, t) => { if (sc.roht) { m.body.rotation.x = 1.3; m.body.position.set(0, .15, -.8); const k = Math.sin(t * 7); m.armL?.rotation.set(-2.6 + k * .9, 0, .3); m.armR?.rotation.set(-2.6 - k * .9, 0, -.3); m.legL?.rotation.set(k * .25, 0, 0); m.legR?.rotation.set(-k * .25, 0, 0); } else { m.armL?.rotation.set(-.5, 0, 1.1 + Math.sin(t * 3) * .3); m.armR?.rotation.set(-.5, 0, -1.1 - Math.sin(t * 3) * .3); } } }; g.fx?.('splash'); g.say(g.P, K.pick(['PLARTS', 'ui, märg', 'soojem kui arvasin']), 2); };
  };
  // the basin itself: a low rim, the tiles, lane stripes and clear water
  const bassein = (K, b, serv = 0xdfe6e8) => { const { x0, z0, x1, z1, vy } = b, h = vy + .08; kast(K, x0, .004, z0, x1, .02, z1, 0x2f8fb8); for (let x = x0 + 1.6; x < x1 - 1; x += 2.4) kast(K, x - .1, .021, z0 + .8, x + .1, .03, z1 - .8, 0x174a68); for (const [a, c, d, e] of [[x0 - .3, z0 - .3, x1 + .3, z0], [x0 - .3, z1, x1 + .3, z1 + .3], [x0 - .3, z0, x0, z1], [x1, z0, x1 + .3, z1]]) kast(K, a, 0, c, d, h, e, serv, true); const m = K.mesh(new T.PlaneGeometry(x1 - x0, z1 - z0), K.mat(0x5fd0e8, { transparent: true, opacity: .55, depthWrite: false, emissive: 0x0a3440 }), (x0 + x1) / 2, vy, (z0 + z1) / 2); m.rotation.x = -H2; K.lahti(m); };
  // a water slide: a see-through pipe along the points, and the ride down it
  const toru = (K, pts, col, r = .75) => { const c = new T.CatmullRomCurve3(pts.map(p => new T.Vector3(...p))); const m = K.mesh(new T.TubeGeometry(c, 70, r, 9, false), K.mat(col, { transparent: true, opacity: .34, side: T.DoubleSide, depthWrite: false, emissive: 0x181818 })); K.lahti(m); for (let i = 1; i < 12; i++) { const u = i / 12, p = c.getPointAt(u), t = c.getTangentAt(u), q = K.mesh(new T.TorusGeometry(r + .02, .06, 5, 14), K.mat(col), p.x, p.y, p.z); q.rotation.set(Math.asin(-t.y), Math.atan2(t.x, t.z), 0, 'YXZ'); if (p.y > 1.2) kast(K, p.x - .08, 0, p.z - .08, p.x + .08, p.y - r, p.z + .08, HA); } return c; };
  // ride(curve, seconds, camera spot, where one climbs out, then)
  const laskja = K => {
    const G = () => K.G; let q = null;
    const lopp = () => { const g = G(), s = q; q = null; if (!s) return; riidesse(g); g.P.sc = null; const c = g.koht(K, ...s.valja); g.P.p.set(c.x, c.y + .05, c.z); g.P.v.set(0, 0, 0); g.P.face = g.cv.yaw = c.face; g.fx?.('splash'); s.siis?.(s.t); };
    K.tick(dt => { const s = q, g = G(); if (!s) return; if (g.P.sc !== s.sc) { q = null; riidesse(g); return; } s.t += dt; const u = Math.min(1, s.t / s.sek), e = u * (.45 + .55 * u), p = s.c.getPointAt(e), t = s.c.getTangentAt(e), [X, Z] = K.linna(p.x, p.z), sc = s.sc; sc.x = X; sc.z = Z; sc.y = s.y0 + p.y - .5; sc.face = s.f0 + Math.atan2(t.x, t.z); if (Math.random() < dt * 9) g.puff?.(g.V(X, sc.y + .4, Z), 1, 0xd8f4ff); if (u >= 1) lopp(); });
    K.tegu({ id: 'pidurda', x: 0, z: 0, sc: 1, label: 'Karju', on: () => !!q && G()?.P?.sc === q.sc, fn: () => G().say(G().P, K.pick(['AAAAAAA', 'EMMEEE', 'PIDUREID POLE']), 1.6) });
    return (c, sek, kaamera, valja, siis) => { const g = G(); if (g.P.sc) return; ujukad(g); const b = g.koht(K, valja[0], valja[1], 0), p = c.getPointAt(0), [X, Z] = K.linna(p.x, p.z) ; q = { c, sek, t: 0, valja, siis, y0: b.y, f0: g.koht(K, 0, 0, 0).face }; const sc = q.sc = g.P.sc = { x: X, y: b.y + p.y - .5, z: Z, face: q.f0, out: [b.x, b.y, b.z, b.face], pose: m => { m.body.rotation.x = -1.25; m.body.position.set(0, .3, .8); m.armL?.rotation.set(-2.6, 0, .4); m.armR?.rotation.set(-2.6, 0, -.4); }, vaade: cam => { const [mx, mz] = K.linna(kaamera[0], kaamera[2]), dx = mx - sc.x, dz = mz - sc.z, d = Math.hypot(dx, dz) || 1, k = Math.min(4.6, d); cam.position.set(sc.x + dx / d * k, sc.y + 2.6, sc.z + dz / d * k); cam.lookAt(sc.x, sc.y + .6, sc.z); } }; g.fx?.('splash'); g.say(g.P, 'ja läks', 1.6); };
  };
  // the tower of the slide: a flight of stairs from (x, z0) going towards -z up to the deck at height h
  const torn = (K, x, z0, h) => { const n = Math.round(h / .22), L = n * .32, z1 = z0 - L; for (let i = 0; i < n; i++) kast(K, x - .9, (i + 1) * h / n - .12, z0 - (i + 1) * .32, x + .9, (i + 1) * h / n, z0 - i * .32, i % 2 ? PU : 0x8a5c34);
    K.pind(x - .9, z1 - .05, x + .9, z0 + .1, (X, Z) => Math.max(0, Math.min(h, (z0 - Z) / L * h))); K.pind(x - 1.4, z1 - 3, x + 1.4, z1, h);
    kast(K, x - 1.4, h - .2, z1 - 3, x + 1.4, h - .01, z1, HA); for (const s of [-1, 1]) for (const z of [z1 - 2.9, z1 - .2]) kast(K, x + s * 1.3 - .1, 0, z - .1, x + s * 1.3 + .1, h - .2, z + .1, HA, true);
    for (const s of [-1, 1]) { for (let i = 0; i < n; i += 3) { const y = i * h / n, z = z0 - i * .32; kast(K, x + s * .95 - .04, y, z - .04, x + s * .95 + .04, y + 1.15, z + .04, VA); K.takista(x + s * .97 - .06, y - .3, z - .96, x + s * .97 + .06, y + 1.2, z); } kast(K, x + s * 1.38 - .04, h, z1 - 3, x + s * 1.38 + .04, h + 1.1, z1, VA, true); K.takista(x + s * 1.1 - .2, h, z1 - .06, x + s * 1.1 + .25, h + 1.1, z1 + .06); }
    kast(K, x - 1.4, h, z1 - 3.05, x + 1.4, h + .35, z1 - 2.95, VA); K.takista(x - 1.4, h, z1 - 3.1, x + 1.4, h + 1.2, z1 - 2.95); return { x, z: z1 - 1.8, y: h, z1 }; };
  // buying something to eat or drink, and saying something
  const osta = (K, id, x, z, label, hind, utle, p, tegi, soo = 1, y) => K.tegu({ id, x, z, y, r: 1.3, label, fn: () => { const g = K.G; if (hind && !g.maksa?.(hind)) return g.say(g.P, 'raha jäi riietusruumi', 2.4); if (soo) g.fx?.('gulp'); g.say(g.P, K.pick(utle), 2.4); if (kord(K, id) && p) g.add(p, tegi); } });
  const laud = (K, x, z, c = 0xc8a070) => { kast(K, x - .55, .7, z - .55, x + .55, .77, z + .55, c); kast(K, x - .07, 0, z - .07, x + .07, .7, z + .07, TU); K.takista(x - .55, 0, z - .55, x + .55, .77, z + .55); for (const [d, a] of [[-1.05, 0], [1.05, PI]]) { kast(K, x - .25, .4, z + d - .25, x + .25, .46, z + d + .25, VA); kast(K, x - .04, 0, z + d - .04, x + .04, .4, z + d + .04, TU); kast(K, x - .25, .46, z + d * 1.23 - .03, x + .25, .95, z + d * 1.23 + .03, VA); K.iste(x, z + d, a, { h: .46 }); } };
  const taim = (K, x, z) => { kast(K, x - .25, 0, z - .25, x + .25, .55, z + .25, 0x8a5a3a, true); K.mesh(new T.ConeGeometry(.5, 1.5, 7), K.mat(0x3f7a44), x, 1.3, z); };
  const SILT = [['ATLANDIS H3O', '#0d3f66', '#7fe8ff'], ['VEEKESKUS  SAUNAD  LIUD', '#f2f4f4', '#0d3f66'], ['KASSA', '#0d3f66', '#fff'], ['BASSEINID', '#ffd23a', '#16181c'], ['TEADUSLIKUD VANNID', '#f2f4f4', '#0d3f66'], ['ÄRA JOOKSE. UJU', '#c83a3a', '#fff'], ['FUAJEE', '#0d3f66', '#fff'], ['SINIVAAL. PAPIST', '#f2f4f4', '#2a5a9a']];
  const MAJA = [[15.2, -62.1], [15.4, 0], [-15.4, 0], [-15.8, -61.9]];
  Koht({
    id: 'viimsi_spa', nimi: 'Atlandis H3O veekeskus', x: 4976.55, z: -9054.85, a: -1.6843, r: 70, kaugus: 700, etak: [6936580], takso: [4971, -9048, -.1],
    valis(K) {
      kest(K, MAJA, 17.4, 0x1d4a6e, [[1, 3.4], [5, 8], [9.6, 12.6], [14.2, 16.2]]);
      // white waves over the blue glass, the entrance, the slide that comes out of the wall
      for (const [y, f] of [[4, 0], [8.6, 2], [13.2, 4]]) for (let i = 0; i < 14; i++) { const x = -14.3 + i * 2.2; kast(K, x - 1.15, y + Math.sin(i * .9 + f) * .55, .24, x + 1.15, y + .55 + Math.sin(i * .9 + f) * .55, .34, VA); }
      kast(K, -4.5, 3.3, 0, 4.5, 3.6, 3, VA); for (const x of [-4.2, 4.2]) kast(K, x - .1, -1, 2.6, x + .1, 3.3, 2.8, HA, true);
      uksel(K, 0, .25, 0, 'saal', 'Astu veekeskusesse', 3);
      silt(K, 0, 13, 1.6, 0, 16.4, .4); silt(K, 1, 8, .95, 0, 4.2, 3.05);
      toru(K, [[-15, 13, -22], [-19.5, 12, -24], [-21, 9, -31], [-19.5, 7, -38], [-15, 6, -41]], 0xf0a020, 1.1); toru(K, [[-15, 9, -10], [-18.5, 8, -12], [-19.5, 5, -18], [-15, 3.6, -22]], 0x30c070, .9);
      for (let i = 0; i < 5; i++) { const x = 7 + i * 1.3; kast(K, x - .05, -.5, 4, x + .05, .8, 4.1, HA, true); kast(K, x - .05, .7, 4, x + 1.3, .78, 4.1, HA); }
    },
    kauge(K) { K.kastR(0, -31, 0, 15.4, 31, -2, 17.4, K.mat(0x1d4a6e), false); K.kastR(0, -31, 0, 15.6, 31.2, 12, 13, K.mat(VA), false); },
    sees: {
      saal: { h: 4.2, valgus: { taevas: 0xf4fcff, maa: 0x8aa0aa }, tee(K) {
        tuba(K, -11, -15, 11, -.3, 4.2, 0xdcecf2, 0xb8c4c8);
        uksel(K, 0, -.3, PI, null, 'Mine õue', 3); uksel(K, 0, -15, 0, 'vesi', 'Mine basseinidesse', 2.4, 3);
        silt(K, 2, 2.4, .5, 6.9, 2.9, -8.9, -H2); silt(K, 5, 3.4, .5, -5.5, 2.9, -14.92);
        kast(K, 7, 0, -11, 7.8, 1.05, -6.5, 0x1d4a6e, true); kast(K, 6.9, 1.05, -11.1, 7.9, 1.12, -6.4, VA); kast(K, 7.3, 1.12, -8.4, 7.6, 1.5, -7.8, TU);
        const k = K.inimene({ x: 8.25, z: -8.7, a: -H2, nimi: 'kassapidaja Liis', pose: 'tootab', jutt: ['kolm tundi või igavesti', 'käepael ongi raha', 'teadus on piletis sees', 'ujukad jalga, mitte pähe', 'vaal ei hammusta'], look: { top: 0x0d6a8a, hair: 0xd8b050, age: 26, woman: 1 } });
        K.tegu({ id: 'pilet', x: 6.2, z: -8.7, label: 'Osta veekeskuse pilet (12 €)', fn: () => { const g = K.G; if (K.o.pilet) return g.say(k, 'sul juba randme peal', 2.2); if (!g.maksa?.(12)) return g.say(k, 'raha pole, märjaks ei saa', 2.4); K.o.pilet = 1; g.fx?.('klirin'); g.say(k, 'sinine pael, sinine tulevik', 2.4); g.add(60, 'ostsid veekeskuse pileti'); } });
        osta(K, 'mahl', 5.8, -10.3, 'Joo smuutit (4 €)', 4, ['maitseb nagu vetikas', 'roheline ja terve. vist'], 30, 'jõid rohelist smuutit');
        // lockers and benches of the changing corner
        for (let i = 0; i < 10; i++) { const z = -13.5 + i * 1.05; kast(K, -11, 0, z, -10.3, 2, z + 1, i % 2 ? 0x2a7ab0 : 0x1d5a86, true); kast(K, -10.3, 1.1, z + .75, -10.27, 1.25, z + .85, VA); }
        kast(K, -9, .38, -12.5, -8.4, .46, -5, PU); for (const z of [-12, -5.5]) kast(K, -8.9, 0, z - .06, -8.5, .38, z + .06, TU); K.takista(-9, 0, -12.5, -8.4, .46, -5); for (const z of [-11, -7]) K.iste(-8.7, z, H2, { h: .46 });
        K.tegu({ id: 'kapp', x: -9.6, z: -4, r: 1.2, label: 'Proovi kapi lukku', fn: () => { const g = K.G; g.say(g.P, K.pick(['kood oli 0000', 'leidsin ühe plätu', 'see polnud minu kapp']), 2.4); if (kord(K, 'kapp')) g.add(20, 'avasid võõra kapi'); } });
        taim(K, -10, -1.2); taim(K, 10, -1.2); taim(K, -3.6, -14.3); taim(K, 3.6, -14.3);
        K.valgus(0, 3.8, -8, 0xf4fcff, 9, 16); K.valgus(-8, 3.6, -9, 0xf4fcff, 4, 9);
      } },
      vesi: { h: 11, valgus: { taevas: 0xeaf8ff, maa: 0x6f98a8 }, tee(K) {
        const G = () => K.G, o = K.o, B = { x0: -8, z0: -49, x1: 8, z1: -33, vy: .55, out: [0, -31.2, 0] };
        tuba(K, -14.5, -52, 14.5, -18, 11, 0x9fd4e8, 0xd8e2e2, 0x14486c);
        for (let x = -11; x <= 11; x += 5.5) for (let z = -48; z < -20; z += 7) kast(K, x - .5, 10.9, z - .5, x + .5, 11, z + .5, 0xfffbe8);
        uksel(K, 0, -18, PI, 'saal', 'Mine fuajeesse', 2.4, 6);
        bassein(K, B); const vette = basseinid(K), lase = laskja(K), vann = vannis(K);
        K.tegu({ id: 'ujuma', x: 0, z: -31.8, r: 1.8, label: 'Hüppa lainebasseini', fn: () => { vette(B, 0, -35, PI); if (kord(K, 'uju')) G().add(80, 'ujusid Atlandises'); } });
        // the wave machine: rolls of water going down the basin while it is on
        const lained = []; for (let i = 0; i < 3; i++) { const m = K.mesh(new T.CylinderGeometry(.22, .22, 15.4, 8), K.mat(0xbfeefa, { transparent: true, opacity: .6, depthWrite: false }), 0, .5, -40); m.rotation.z = H2; K.lahti(m); m.visible = false; lained.push(m); }
        let laine = 0; K.tick((dt, t) => { laine = Math.max(0, laine - dt); lained.forEach((m, i) => { m.visible = laine > 0; m.position.set(0, .45 + Math.sin(t * 2 + i * 2) * .1, -48 + ((t * 3 + i * 5) % 14)); }); });
        kast(K, 9, 0, -34, 9.4, 1.2, -33.6, 0xc83a3a, true);
        K.tegu({ id: 'lained', x: 9.8, z: -33.8, label: 'Lülita lained sisse', fn: () => { const g = G(); laine = 14; g.fx?.('big'); g.say(g.P, K.pick(['TORM', 'kõik hoidke püksid', 'meri, aga kloori lõhnaga']), 2.4); if (kord(K, 'laine')) g.add(60, 'tegid kunstliku tormi'); } });
        // the slide: tower in the left corner, the pipe loops down to its own splash pool
        const d = torn(K, -12.6, -26, 6), c = toru(K, [[d.x, 6.6, d.z - 1], [-12.6, 6.1, -47], [-9, 5.2, -51], [-1, 4.4, -50], [6, 3.6, -46], [10.5, 2.8, -40], [8.5, 2, -34], [10.5, 1.4, -28], [11, .9, -25]], 0xf0a020);
        const L = { x0: 8.5, z0: -25.6, x1: 13.8, z1: -21, vy: .55, out: [7, -23, -H2] }; bassein(K, L);
        K.tegu({ id: 'liug', x: d.x, z: d.z, y: 6, r: 1.5, label: 'Lase torust alla', fn: () => lase(c, 7, [0, 8.5, -22], [7.2, -23, -H2], () => { const g = G(); o.liud = (o.liud || 0) + 1; g.say(g.P, K.pick(['UUESTI', 'selg on kuum', 'kõht jäi üles']), 2.4); if (o.liud <= 2) g.add(100, 'lasid torust alla'); }) });
        // the scientific baths: Archimedes, the turbine, the whale
        silt(K, 4, 6, .75, 14.35, 3.4, -44, -H2);
        kast(K, 11.4, 0, -46.4, 13.6, .7, -44, VA, true); kast(K, 11.6, .7, -46.2, 13.4, .72, -44.2, 0x4ab8e0);
        const yle = K.mesh(new T.CylinderGeometry(1.6, 1.6, .03, 14), K.mat(0x7fd0ee, { transparent: true, opacity: .75, depthWrite: false }), 12.5, .04, -45.2); K.lahti(yle); yle.visible = false; let yl = 0; K.tick(dt => { yl = Math.max(0, yl - dt); yle.visible = yl > 0; yle.scale.setScalar(1 + (5 - yl) * .1); });
        K.tegu({ id: 'arhimedes', x: 10.7, z: -45.2, label: 'Istu Arhimedese vanni', fn: () => { const g = G(); if (g.P.sc) return; const c2 = g.koht(K, 12.5, -45.2, -H2), v = g.koht(K, 10.6, -45.2, -H2); const sc = g.P.sc = { x: c2.x, y: c2.y + .15, z: c2.z, face: c2.face, cam: [c2.face + PI, .55, 3.4], out: [v.x, v.y, v.z, v.face], pose: g.sitLow }; sc.vann = 1; vann(sc); yl = 5; g.fx?.('splash'); g.say(g.P, 'EUREKA. vesi läks üle', 3); g.hiljem?.(4.5, () => { if (g.P.sc !== sc) return; g.P.sc = null; g.P.p.set(v.x, v.y + .05, v.z); if (kord(K, 'eureka')) g.add(70, 'tõestasid Arhimedese seaduse'); }); } });
        K.tegu({ id: 'vannist', x: 0, z: 0, sc: 1, label: 'Roni vannist välja', on: () => !!G()?.P?.sc?.vann, fn: () => { const g = G(), s = g.P.sc; g.P.sc = null; if (s) g.P.p.set(...s.out.slice(0, 3)); } });
        kast(K, 12.6, 0, -39.4, 14, .9, -37, 0x55606a, true); const ratas = new T.Group(); for (let i = 0; i < 6; i++) { const l = new T.Mesh(new T.BoxGeometry(.08, .55, .3), K.mat(0xd8a030)); l.position.set(0, Math.cos(i * PI / 3) * .4, Math.sin(i * PI / 3) * .4); l.rotation.x = i * PI / 3; ratas.add(l); } ratas.position.set(12.5, 1.55, -38.2); K.g.add(ratas); K.lahti(ratas);
        const pirn = K.mesh(new T.SphereGeometry(.22, 10, 8), new T.MeshBasicMaterial({ color: 0x554c30 }), 13.4, 2.4, -38.2); K.lahti(pirn); kast(K, 13.36, .9, -38.24, 13.44, 2.2, -38.16, HA);
        let poor = 0; K.tick(dt => { poor = Math.max(0, poor - dt * 2); ratas.rotation.x += poor * dt; pirn.material.color.setHex(poor > 4 ? 0xffee88 : 0x554c30); });
        K.tegu({ id: 'turbiin', x: 11.8, z: -38.2, label: 'Vänta veeturbiini', fn: () => { const g = G(); poor = Math.min(12, poor + 4.5); g.fx?.('klirin'); g.say(g.P, poor > 4 ? K.pick(['PIRN PÕLEB', 'ma olen elektrijaam']) : 'vänt käib raskelt', 2); if (poor > 4 && kord(K, 'turbiin')) g.add(60, 'tootsid ise elektrit'); } });
        { const v = K.mat(0x2a5a9a), y = 6.6, z = -51.9; K.mesh(new T.SphereGeometry(1, 14, 9).scale(6.5, 1.7, .1), v, -1, y, z); K.mesh(new T.ConeGeometry(1.5, 2.2, 3).scale(1, 1, .1), v, 6.1, y + .7, z).rotation.z = -1.1; K.mesh(new T.SphereGeometry(1, 12, 6).scale(5, .6, .1), K.mat(0xbcd4e4), -2, y - .8, z + .06); K.mesh(new T.SphereGeometry(.2, 8, 6), K.mat(0x101418), -5.6, y + .1, z + .12); silt(K, 7, 4.4, .55, -1, 4.4, -51.9); }
        K.tegu({ id: 'vaal', x: -1, z: -50.4, r: 2, label: 'Räägi vaalaga', fn: () => G().say(G().P, K.pick(['vaal ei vasta. targem', 'ta on suurem kui mu korter', 'vaal, laena viis eurot']), 2.6) });
        // loungers, palms, the lifeguard and the bathers
        for (const z of [-44, -40.5, -37]) { kast(K, -12.4, .3, z - .45, -10.6, .42, z + .45, VA); kast(K, -13, .42, z - .45, -12.3, .9, z + .45, VA); for (const x of [-12.2, -10.8]) kast(K, x - .05, 0, z - .4, x + .05, .3, z + .4, HA); K.takista(-13, 0, z - .45, -10.6, .45, z + .45); }
        K.tegu({ id: 'lama', x: -9.8, z: -40.5, label: 'Lesi lamamistoolil', fn: () => { const g = G(); if (g.P.sc) return; const c2 = g.koht(K, -11.4, -40.5, H2), v = g.koht(K, -9.8, -40.5, H2); g.P.sc = { x: c2.x, y: c2.y + .4, z: c2.z, face: c2.face, iste: 1, out: [v.x, v.y, v.z, v.face], pose: m => { m.body.rotation.x = -H2; m.body.position.set(0, .16, .85); } }; g.say(g.P, K.pick(['kuivan teaduslikult', 'äratage saunaks', 'siin ma elan nüüd']), 2.6); if (kord(K, 'lama')) g.add(30, 'lesisid basseini ääres'); } });
        for (const [x, z] of [[-13.2, -50], [13.2, -50], [13.2, -31], [-9.5, -50.6]]) taim(K, x, z);
        K.inimene({ x: -9.8, z: -33, a: 1.6, nimi: 'vetelpäästja Kristo', pose: 'seisab', jutt: ['ära jookse', 'vile on päris, ära proovi', 'ujukad hoia jalas', 'päästsin täna ühe plätu'], look: { wear: trikoo(0xd83a2a), hair: 0x5b3a22, age: 29 } });
        K.inimene({ x: 3.5, z: -31.6, a: PI, nimi: 'ujuja Tiiu', pose: 'seisab', jutt: ['vesi on soe nagu supp', 'lained tulevad punasest nupust', 'mees on torus kinni. juba tund'], look: { wear: trikoo(0x6a3a8a, 1), hair: 0xb8642a, age: 58, woman: 1 } });
        K.inimene({ x: 12.4, z: -41.6, a: -H2, nimi: 'professor Loik', pose: 'seisab', jutt: ['iga keha kaotab vees väärikust', 'märg on kuiva vastand. tõestatud', 'turbiini vänta, ära filosofeeri'], look: { wear: trikoo(0x2a6a5a), hair: 0xdddddd, age: 70, beard: 1 } });
        K.valgus(0, 8, -41, 0xdff4ff, 11, 26); K.valgus(-9, 7, -26, 0xfff0d0, 8, 20); K.valgus(10, 5, -28, 0xdff4ff, 6, 16);
      } }
    }, tapp: []
  });
}
