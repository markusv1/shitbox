// Akvaa, the spa hotel of Rakvere: a long sand coloured house with a green glass middle; a lobby, a pool hall with a green and a red slide against the clock, and a sauna centre. Frame: the middle of the entrance front, +z out of the door.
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
  const SILT = [['AKVAA', '#0a6a70', '#e8fff8'], ['SPAA  HOTELL  LIUTORUD', '#f4efe4', '#0a6a70'], ['VEEKESKUS', '#0a6a70', '#fff'], ['SAUNAD', '#6a2a14', '#ffd9a0'], ['ROHELINE: KARTLIKUD', '#2a8a3a', '#fff'], ['PUNANE: ULLUD', '#b82a22', '#fff'], ['FUAJEE', '#0a6a70', '#fff'], ['TARVAS SIIA EI MAHU', '#f4efe4', '#5a3a1a']];
  const MAJA = [[-34.3, -.4], [-63.2, -7.3], [-59.5, -22.4], [-52.2, -20.7], [-50.1, -29], [-53.6, -29.8], [-51.8, -38.6], [-48.1, -37.6], [-47.4, -41.3], [-30.5, -41.2], [-30.5, -37], [-14.2, -37], [-12.9, -41.4], [16.4, -41.3], [16.3, -14.3], [19.1, -14.3], [19.2, -15.3], [27.3, -15.3], [43.5, -16.5], [44.1, -10.9], [45.9, -11.2], [46.8, -1.8], [24.6, 0], [-24.5, 0], [-24.6, -1.7], [-33.9, -1.6]];
  Koht({
    id: 'rakvere_aqva_spa', nimi: 'Akvaa spaa', x: 92046.2, z: 6744.3, a: -3.0194, r: 70, kaugus: 600, etak: [6124624], takso: [92051, 6742, 1.7],
    valis(K) {
      kest(K, MAJA, 11.4, 0xdccfae, [[.6, 3], [4.4, 6.4], [8, 10]], 0x5a5e62);
      // the green glass middle with the entrance, a wooden belt and the slide over the roof edge
      kast(K, -9, 0, .2, 9, 11.4, .34, K.mat(0x3a9a9a, { emissive: 0x0a2a2a })); for (let x = -9; x <= 9; x += 2.25) kast(K, x - .07, 0, .34, x + .07, 11.4, .42, VA); for (const y of [3.6, 7.4]) kast(K, -9, y, .34, 9, y + .14, .42, VA);
      for (let i = 0; i < 24; i++) { const x = -23.5 + i; if (Math.abs(x) > 9.4) kast(K, x - .18, 3.4, .22, x + .18, 4, .3, PU); }
      kast(K, -3.6, 3, 0, 3.6, 3.35, 3, VA); for (const x of [-3.3, 3.3]) kast(K, x - .1, -1, 2.6, x + .1, 3, 2.8, HA, true);
      uksel(K, 0, .5, 0, 'saal', 'Astu spaasse', 3);
      silt(K, 0, 8, 1.6, 0, 9.4, .5); silt(K, 1, 6.4, .75, 0, 3.8, 3.05);
      toru(K, [[22, 11.6, -8], [27, 11.2, -1], [31, 9, 2.4], [35, 6.5, 1.6], [38, 5.4, -3], [40, 5, -12]], 0xd83a2a, 1);
    },
    sees: {
      saal: { h: 4, valgus: { taevas: 0xf4fffa, maa: 0x8a9a90 }, tee(K) {
        const G = () => K.G;
        tuba(K, -10, -14, 10, -.3, 4, 0xe6eee8, 0xa89878);
        uksel(K, 0, -.3, PI, null, 'Mine õue', 3); uksel(K, -4, -14, 0, 'vesi', 'Mine veekeskusse', 2, 2); uksel(K, 4, -14, 0, 'saun', 'Mine saunakeskusse', 2, 3);
        kast(K, 7.1, 0, -10.5, 7.9, 1.05, -5.5, 0x0a6a70, true); kast(K, 6.9, 1.05, -10.6, 8.1, 1.12, -5.4, VA); silt(K, 0, 2.4, .5, 9.94, 2.9, -8, -H2);
        const k = K.inimene({ x: 8.35, z: -8, a: -H2, nimi: 'retseptsioon Maris', pose: 'tootab', jutt: ['kuus basseini, kaheksa sauna', 'liud on lahti, südamed ka', 'rätik maksab, niiskus tasuta', 'Tarvas tahtis sisse, ei mahtunud'], look: { top: 0x0a6a70, hair: 0x2a1c14, age: 31, woman: 1 } });
        K.tegu({ id: 'ratik', x: 6.2, z: -8, label: 'Laenuta rätik (3 €)', fn: () => { const g = G(); if (K.o.ratik) return g.say(k, 'üks juba kaenlas', 2.2); if (!g.maksa?.(3)) return g.say(k, 'kuivata end õhuga', 2.4); K.o.ratik = 1; g.say(k, 'tagasi tooge, mitte Tallinna', 2.6); g.add(30, 'laenutasid rätiku'); } });
        for (let i = 0; i < 3; i++) { const x = -9.6, z = -10 + i * 2.6; kast(K, x - .3, 0, z - .4, x + .5, 1.9, z + .4, [0x2a5a9a, 0xb83a2a, 0x2a3038][i], true); kast(K, x + .5, .9, z - .3, x + .52, 1.6, z + .3, K.mat(0xbfe8ff, { emissive: 0x305868 })); }
        osta(K, 'krõps', -8.4, -10, 'Osta krõpsud (2 €)', 2, ['krõps kloori maitsega', 'kott oli pooltühi'], 20, 'sõid automaadikrõpse', 1);
        osta(K, 'kali', -8.4, -7.4, 'Osta kali (2 €)', 2, ['kali nagu vanaemal', 'kõht mulksub'], 20, 'jõid spaakalja', 1);
        osta(K, 'pläru', -8.4, -4.8, 'Osta plätud (4 €)', 4, ['üks suurus, kaks vasakut', 'kollased. muidugi'], 30, 'ostsid plätud', 0);
        laud(K, 3, -4, 0x0a6a70); laud(K, -3.5, -5, 0x0a6a70);
        K.inimene({ x: -3.5, z: -6.05, y: .42, a: 0, nimi: 'külaline Mart', pose: 'istub', jutt: ['ootan naist. teist tundi', 'punane toru võttis mu au', 'Rakveres on kõik lähedal'], look: { top: 0x7a3a3a, hair: 0x5b3a22, age: 44 } });
        taim(K, 9, -1.3); taim(K, -9, -1.3); taim(K, 0, -13.2);
        K.valgus(0, 3.7, -7, 0xf4fff8, 10, 16); K.valgus(7, 3.4, -4, 0xffe8c0, 4, 8);
      } },
      vesi: { h: 10, valgus: { taevas: 0xf0fffc, maa: 0x709890 }, tee(K) {
        const G = () => K.G, o = K.o, B = { x0: -12, z0: -34, x1: 4, z1: -26, vy: .55, out: [-4, -24.4, 0] };
        tuba(K, -29, -37, 14, -15, 10, 0xbfe6dc, 0xd4dcd8, 0x1a5a5a);
        for (let x = -24; x <= 10; x += 8.5) for (const z of [-32, -21]) kast(K, x - .6, 9.9, z - .6, x + .6, 10, z + .6, 0xfffbe8);
        for (let x = -29; x < 14; x += 1.5) kast(K, x, 1.4 + Math.sin(x * .5) * .5, -36.98, x + 1.55, 2.1 + Math.sin(x * .5) * .5, -36.95, 0x2a9a9a);
        uksel(K, -4, -15, PI, 'saal', 'Mine fuajeesse', 2.4, 6);
        bassein(K, B); const vette = basseinid(K), lase = laskja(K);
        K.tegu({ id: 'ujuma', x: -4, z: -25, r: 1.8, label: 'Mine ujuma', fn: () => { vette(B, -4, -27.5, PI); if (kord(K, 'uju')) G().add(70, 'ujusid Akvaas'); } });
        // two slides from one tower, the time of the fastest is remembered
        const d = torn(K, -25, -16, 5), sildid = [[4, -28.9, 3.1, -16.5], [5, -28.9, 2.4, -16.5]]; for (const [i, x, y, z] of sildid) silt(K, i, 3, .45, x, y, z, H2);
        const c1 = toru(K, [[d.x - .6, 5.6, d.z - 1], [-26.5, 5, -32], [-22, 4.2, -35], [-17, 3.2, -31], [-20, 2.2, -26], [-18, 1.4, -23], [-15, .9, -22.5]], 0x30a850, .7);
        const c2 = toru(K, [[d.x + .6, 5.6, d.z - 1], [-23, 4.6, -30], [-16, 3.8, -35.5], [-6, 2.8, -35.8], [3, 2, -35], [8, 1.3, -30], [9.5, .9, -23]], 0xd83a2a, .7);
        bassein(K, { x0: -15, z0: -24, x1: -11, z1: -20.5, vy: .5 }); bassein(K, { x0: 7.6, z0: -23, x1: 12, z1: -19, vy: .5 });
        const liug = (id, x, c, sek, valja, utle, p, tegi) => K.tegu({ id, x, z: d.z, y: 5, r: 1, label: id == 'roheline' ? 'Lase rohelisest' : 'Lase punasest', fn: () => lase(c, sek, [-6, 8, -19], valja, () => { const g = G(), aeg = (sek + Math.random() * .9).toFixed(1), rek = !o[id + 'R'] || +aeg < o[id + 'R']; if (rek) o[id + 'R'] = +aeg; g.say(g.P, `${aeg} sekundit. ${rek ? 'REKORD' : K.pick(utle)}`, 3); if (kord(K, id)) g.add(p, tegi); }) });
        liug('roheline', d.x - .8, c1, 6, [-9.8, -22.2, H2], ['aeglane nagu buss', 'vanaema sai ette'], 70, 'lasid rohelisest torust');
        liug('punane', d.x + .8, c2, 4.2, [6.4, -21, -H2], ['ujukad jäid torusse', 'hing tuli järele'], 130, 'elasid punase toru üle');
        kast(K, 13.9, 2.4, -30, 14, 4.2, -24, 0x14202a); silt(K, 7, 5.4, .75, 13.86, 3.3, -27, -H2);
        K.tegu({ id: 'tabel', x: 12.4, z: -27, label: 'Vaata rekordeid', fn: () => { const g = G(); g.say(g.P, o.rohelineR || o.punaneR ? `roheline ${o.rohelineR || '-'}, punane ${o.punaneR || '-'}` : 'tabel on tühi nagu mu pea', 3); } });
        for (const z of [-33, -30]) { kast(K, 10.4, .3, z - .45, 12.4, .42, z + .45, VA); kast(K, 12.3, .42, z - .45, 13, .9, z + .45, VA); kast(K, 10.6, 0, z - .35, 12.6, .3, z + .35, HA); K.takista(10.4, 0, z - .45, 13, .45, z + .45); }
        taim(K, 13, -16.5); taim(K, -28, -36); taim(K, 13, -36); taim(K, 2, -16.4);
        K.inimene({ x: -8.5, z: -24.3, a: 0, nimi: 'vetelpäästja Sirje', pose: 'seisab', jutt: ['punasesse ainult pea ees ei', 'järgmine alles siis, kui tuled välja', 'ära karju, kajab'], look: { wear: trikoo(0xd83a2a, 1), hair: 0xd8b050, age: 34, woman: 1 } });
        K.inimene({ x: 6, z: -27, a: -H2, nimi: 'ujuja Raivo', pose: 'seisab', jutt: ['rekord on minu. vanast ajast', 'roheline on lastele ja raamatupidajatele', 'sain punases selga tätoveeringu'], look: { wear: trikoo(0x1a1a1a), hair: 0x1a1410, age: 39, stache: 1 } });
        K.valgus(-20, 7, -24, 0xfff4e0, 9, 24); K.valgus(-2, 7, -29, 0xe0fff8, 10, 24); K.valgus(9, 6, -21, 0xfff4e0, 6, 16);
      } },
      saun: { h: 3, valgus: { taevas: 0xffdcb0, maa: 0x5a4a44, jou: .8 }, tee(K) {
        const G = () => K.G, o = K.o;
        tuba(K, 0, -30, 16, -18, 3, 0xc8b8a0, 0x7a7670, 0x6a5a4a);
        uksel(K, 8, -18, PI, 'saal', 'Mine fuajeesse', 2, 6); silt(K, 3, 2.6, .5, 8, 2.6, -29.92);
        // three saunas behind low fronts: salt, steam, smoke, each a bench and a thing to do
        const toad = [['soolasaun', 2.6, 0xe8c4b0, 'Lakku soolaseina', ['soolane. üllatus', 'keegi on juba lakkunud'], 'lakkusid soolasauna seina', 0xffe8e0], ['aurusaun', 8, 0xa8c8d0, 'Keera aur põhja', ['kus ma olen', 'ma ei näe oma jalgu', 'HALLO'], 'kadusid aurusauna ära', 0xf4f8fa], ['suitsusaun', 13.4, 0x2a2420, 'Nuusuta suitsu', ['nagu räim', 'olen nüüd suitsuvorst'], 'suitsutasid end läbi', 0x777370]];
        toad.forEach(([id, x, col, label, utle, tegi, aur]) => {
          kast(K, x - 2.4, 0, -29.98, x + 2.4, 2.9, -29.94, col); for (const s of [-2.5, 2.5]) kast(K, x + s - .08, 0, -30, x + s + .08, 3, -26.6, 0x8a6a48, true);
          kast(K, x - 1.9, .38, -29.9, x + 1.9, .46, -29, 0xc89058); kast(K, x - 1.8, 0, -29.8, x + 1.8, .38, -29.1, 0x7a5030); K.takista(x - 1.9, 0, -29.9, x + 1.9, .46, -29); K.iste(x - 1, -29.4, 0, { h: .46 }); K.iste(x + 1, -29.4, 0, { h: .46 });
          K.tegu({ id, x, z: -28, r: 1.3, label, fn: () => { const g = G(); g.fx?.('susin'); const c = g.koht(K, x, -28.6, 0); for (let i = 0; i < 3; i++) g.puff?.(g.V(c.x + (i - 1) * .6, c.y + 1 + i * .35, c.z), 4, aur); g.say(g.P, K.pick(utle), 2.4); if (kord(K, id)) g.add(50, tegi); } });
        });
        for (let i = 0; i < 8; i++) K.mesh(new T.IcosahedronGeometry(.16, 0), K.mat(0xf0a890, { emissive: 0x802818 }), .8 + (i % 4) * .3, .5 + (i / 4 | 0) * .25, -29.7);
        kast(K, 14.4, 0, -24, 15.6, .8, -21, VA, true); kast(K, 14.5, .8, -23.9, 15.5, .83, -21.1, 0x8fd8f0);
        K.tegu({ id: 'jaa', x: 13.6, z: -22.5, label: 'Hõõru end jääga', fn: () => { const g = G(); g.fx?.('klirin'); g.say(g.P, K.pick(['KÜLM KÜLM', 'jää läks püksi']), 2.4); if (kord(K, 'jaa')) g.add(40, 'hõõrusid end jääga'); } });
        K.inimene({ x: 8, z: -29.4, a: 0, y: .46, nimi: 'kadunud mees', pose: 'istub', jutt: ['mis aasta on', 'tulin korraks, teisipäeval', 'uks on kuskil. vist'], look: { wear: trikoo(0x4a6a8a), hair: 0xd8d4cc, age: 71, belly: 1 } });
        K.valgus(3, 2.6, -25, 0xffc890, 7, 11); K.valgus(13, 2.6, -25, 0xffa860, 6, 11); K.valgus(8, 2.6, -21, 0xfff0e0, 6, 11);
      } }
    }, tapp: []
  });
}
