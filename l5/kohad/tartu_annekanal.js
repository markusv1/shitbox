// The Anne canal beach below Annelinn in Tartu: changing cabins, lifeguard chair, pier with a ladder, buoys, towels, a volleyball net, an ice cream stall and a patch of winter ice where old men fish through holes. Frame: a spot on the sand, +z towards the water.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, TAU = PI * 2;
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    const sein = (m, x0, z0, x1, z1, y0, y1, u) => nel(m, [x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0], u);
    return {
      kolm, nel, sein,
      kast(m, x0, y0, z0, x1, y1, z1) { sein(m, x0, z1, x1, z1, y0, y1); sein(m, x1, z0, x0, z0, y0, y1); sein(m, x1, z1, x1, z0, y0, y1); sein(m, x0, z0, x0, z1, y0, y1); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      lagi(m, x0, z0, x1, z1, y) { nel(m, [x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]); },
      porand(m, x0, z0, x1, z1, y, u) { nel(m, [x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0], u); },
      silt(m, x, y, z, w, h, a, u) { const c = Math.cos(a) * w / 2, s = -Math.sin(a) * w / 2; sein(m, x - c, z - s, x + c, z + s, y, y + h, u); },
      toru(m, x, y, z, r0, r1, h, n = 8, a0 = 0) { for (let i = 0; i < n; i++) { const a = a0 + i / n * TAU, b = a0 + (i + 1) / n * TAU, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } },
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } B.clear(); }
    };
  };
  const uv = (x, y, w, h) => [[x / 512, 1 - (y + h) / 512], [(x + w) / 512, 1 - (y + h) / 512], [(x + w) / 512, 1 - y / 512], [x / 512, 1 - y / 512]];
  const atlas = (K, joon) => { const m = K.tex(512, 512, g => { const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, t = (x, y, w, q, z, c) => { g.fillStyle = c; g.font = `bold ${z}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, x, y, w); }; F('#fff', 0, 0, 512, 512); joon(g, F, t); }); m.emissive = new T.Color(0xffffff); m.emissiveMap = m.map; m.emissiveIntensity = .12; return m; };
  const mine = (K, t, s = 2.4) => K.G.say(K.G.P, t, s), punkt = (K, n, t) => K.G.add(n, t), heli = (K, n) => K.G.fx?.(n), hiljem = (K, s, f) => K.G.hiljem(s, f);
  const tuba = (K, P, x0, z0, x1, z1, y, h, sm, pm, lm) => {
    K.pind(x0, z0, x1, z1, y); P.porand(pm, x0, z0, x1, z1, y); if (lm != null) P.lagi(lm, x0, z0, x1, z1, y + h);
    P.sein(sm, x0, z0, x1, z0, y, y + h); P.sein(sm, x1, z1, x0, z1, y, y + h); P.sein(sm, x0, z1, x0, z0, y, y + h); P.sein(sm, x1, z0, x1, z1, y, y + h);
    K.takista(x0 - .4, y - 1, z0 - .4, x1 + .4, y + h, z0); K.takista(x0 - .4, y - 1, z1, x1 + .4, y + h, z1 + .4); K.takista(x0 - .4, y - 1, z0, x0, y + h, z1); K.takista(x1, y - 1, z0, x1 + .4, y + h, z1);
  };
  const hulknurk = (K, P, J, y0, y1, sein, seinad = true) => {
    let A = 0; for (let i = 0; i < J.length; i++) { const [x0, z0] = J[i], [x1, z1] = J[(i + 1) % J.length]; A += x0 * z1 - x1 * z0; }
    for (let i = 0; i < J.length; i++) { let a = J[i], b = J[(i + 1) % J.length]; if (A > 0) [a, b] = [b, a]; sein(a, b, Math.hypot(b[0] - a[0], b[1] - a[1]), i); if (seinad) K.kastR((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.atan2(-(b[1] - a[1]), b[0] - a[0]), Math.hypot(b[0] - a[0], b[1] - a[1]) / 2, .2, y0, y1, null); }
  };
  const katus = (P, J, y, m) => { for (const t of T.ShapeUtils.triangulateShape(J.map(p => new T.Vector2(p[0], p[1])), [])) { let [a, b, c] = t.map(i => [J[i][0], y, J[i][1]]); if ((b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]) < 0) [b, c] = [c, b]; P.kolm(m, a, b, c); } };
  const maapind = (K, x, z) => World.ground(...K.linna(x, z)) - K.g.position.y;
  const VESI = -1.1;
  let MT;
  const pildid = K => MT ||= atlas(K, (g, F, t) => {
    F('#1f6fa8', 0, 0, 512, 128); t(256, 50, 490, 'ANNE KANAL', 62, '#fff'); t(256, 102, 490, 'supluskoht', 32, '#c8ecff');
    F('#f4f0e6', 0, 128, 256, 128); t(128, 154, 240, 'KORD RANNAS', 28, '#b3222c'); ['ära uju purjus', 'ära topi sõpra vee alla', 'jää on õhuke, eriti juulis'].forEach((q, i) => t(128, 188 + i * 26, 244, q, 18, '#223'));
    F('#d8383c', 256, 128, 256, 64); t(384, 162, 240, 'JÄÄTIS 2 €', 36, '#fff');
    F('#2a7a5a', 256, 192, 128, 64); t(320, 226, 120, 'KABIIN', 28, '#fff');
    F('#c89458', 0, 256, 128, 128); for (let i = 0; i < 8; i++) F('#8a5a30', 0, 256 + i * 16, 128, 3);
  });
  const U = { silt: uv(0, 0, 512, 128), kord: uv(0, 128, 256, 128), jaatis: uv(256, 128, 256, 64), kabiin: uv(256, 192, 128, 64), laud: uv(2, 258, 124, 124) };
  const rada = K => {
    let q = null; const lopp = () => { const G = K.G, r = q; q = null; if (!r) return; if (G.P.sc === r.sc) { G.P.sc = null; G.P.p.set(...r.valja); G.P.v.set(0, 0, 0); G.P.wasG = true; } r.done?.(); };
    const samm = (r, t) => { const [x, y, z, a] = r.tee(t), c = K.G.koht(K, x, z, a, y); Object.assign(r.sc, { x: c.x, y: c.y, z: c.z, face: c.face }); };
    K.tick(dt => { if (!q) return; if (K.G.P.sc !== q.sc) { q = null; return; } q.t += dt; if (q.t >= q.kestus) return lopp(); samm(q, q.t); });
    K.tegu({ id: 'maha', x: 0, z: 0, sc: 1, on: () => !!q, label: 'Aitab küll', fn: lopp });
    return (kestus, tee, pose, done) => { const P = K.G.P; if (P.sc) return false; const sc = { pose, eye: 1, cam: [K.G.cv.yaw, .35, 5] }, v = [P.p.x, P.p.y, P.p.z]; q = { t: 0, kestus, tee, done, sc, valja: v }; samm(q, 0); sc.out = [...v, P.face]; P.sc = sc; return true; };
  };
  Koht({
    id: 'tartu_annekanal', nimi: 'Anne kanal', x: 118355, z: 113908, a: -.7854, r: 45, kaugus: 260, etak: [], takso: [118378, 113887, .786],
    valis(K) {
      pildid(K); const P = Pliiats(K), o = K.o, s = rada(K), Y = (x, z) => maapind(K, x, z);
      const post = (x, z, h, c = 0x8a5a30, r = .08) => { const y = Y(x, z); P.toru(c, x, y - .3, z, r, r, h + .3, 6); K.ring(x, z, r + .04, y - 1, y + h); return y; };
      for (const x of [-10.6, -6.4]) post(x, -4, 3.4, 0xd8dde0, .09); { const y = Y(-8.5, -4); P.silt(MT, -8.5, y + 2.2, -3.96, 4.6, 1.15, 0, U.silt); P.silt(MT, -8.5, y + 2.2, -4.04, 4.6, 1.15, PI, U.silt); }
      post(-3.4, -3.4, 1.9, 0xd8dde0); P.silt(MT, -3.4, Y(-3.4, -3.4) + .95, -3.3, 1.8, .9, 0, U.kord);
      for (const [i, x] of [[0, 4], [1, 6.4], [2, 8.8]]) {
        const z = -3.5, y = Math.min(Y(x, z - 1), Y(x, z + 1)), c = [0x2a7a9a, 0xd8a030, 0x3a8a5a][i];
        P.kast(c, x - 1, y, z - 1, x + 1, y + 2.2, z - .9); P.kast(c, x - 1, y, z - .9, x - .9, y + 2.2, z + .8); P.kast(c, x + .9, y, z - .9, x + 1, y + 2.2, z + .8); P.kast(0xf4f0e6, x - 1.1, y + 2.2, z - 1.1, x + 1.1, y + 2.35, z + 1);
        P.kast(c, x - 1, y + .25, z + .8, x - .5, y + 2.2, z + .9); P.silt(MT, x, y + 1.85, z + .92, 1, .4, 0, U.kabiin);
        K.takista(x - 1, y - 1, z - 1, x + 1, y + 2.3, z - .9); K.takista(x - 1, y - 1, z - .9, x - .9, y + 2.3, z + .8); K.takista(x + .9, y - 1, z - .9, x + 1, y + 2.3, z + .8);
      }
      K.tegu({ id: 'kabiin', x: 6.4, z: -3.4, y: Y(6.4, -3.4), r: 1, label: 'Vaheta püksid', fn: () => { heli(K, 'clank'); mine(K, K.pick(['jalg jäi püksi kinni', 'ära piilu, kajakas', 'ujukad on tagurpidi'])); if (!o.puksid) { o.puksid = 1; punkt(K, 20, 'vahetasid kabiinis püksid'); } } });
      { const x = -5, z = 2.4, y = Y(x, z); for (const dx of [-.55, .55]) for (const dz of [-.5, .5]) P.kast(0xf4f4f0, x + dx - .05, y - .5, z + dz - .05, x + dx + .05, y + 1.8, z + dz + .05); P.kast(0xd03028, x - .7, y + 1.8, z - .65, x + .7, y + 1.95, z + .65); P.kast(0xd03028, x - .7, y + 1.95, z - .65, x + .7, y + 2.6, z - .55); for (let k = 1; k < 6; k++) P.kast(0xd8dde0, x - 1.1, y + k * .3, z - .3, x - .6, y + k * .3 + .05, z + .3); K.takista(x - .7, y - 1, z - .65, x + .7, y + 1.9, z + .65);
        const valve = K.inimene({ x, z, y: y + 1.95, a: 0, nimi: 'rannavalve', pose: 'seisab', look: { top: 0xd03028, age: 24 } }), jutt = ['ÄRA UJU LIIGA KAUGELE', 'vesi on soe, ma vannun', 'pardid ei kuula mind', 'mina ujun ainult kuivalt']; let n = 0; K.tegu({ id: 'valve', x, z, y, r: 1.7, label: 'Räägi: rannavalve', fn: () => K.G.say(valve, jutt[n++ % jutt.length], 2.6) }); }
      for (const [x, z, c, d] of [[-1, 4.5, 0xd8383c, 0xf4d040], [2.4, 5.2, 0x2a6ab0, 0xf4f4f0], [9, 3, 0x3a9a6a, 0xf08030]]) { const y = Y(x, z) + .05, y1 = Y(x, z + 1.8) + .05; for (let i = 0; i < 4; i++) { const f = i / 4, g = (i + 1) / 4; P.nel(i % 2 ? d : c, [x - .55, y + (y1 - y) * g, z + 1.8 * g], [x + .55, y + (y1 - y) * g, z + 1.8 * g], [x + .55, y + (y1 - y) * f, z + 1.8 * f], [x - .55, y + (y1 - y) * f, z + 1.8 * f]); } }
      K.inimene({ x: 2.4, z: 5.3, y: Y(2.4, 6) - .02, a: 0, nimi: 'päevitaja', pose: 'magab', jutt: ['sa varjad päikest', 'keera mind kümne minuti pärast', 'olen juba nagu vorst', 'detsembris on jume raske'], look: { age: 45, belly: 1.4, top: 0xe0b090 } });
      K.tegu({ id: 'rand', x: -1, z: 4, y: Y(-1, 4), r: 1.3, on: () => !K.G.P.sc, label: 'Viska pikali', fn: () => { const y = Y(-1, 5.4) + .08; if (s(8, () => [-1, y, 5.4, PI], m => { m.body.rotation.x = -H2; m.body.position.set(0, .16, .85); }, () => { punkt(K, 30, 'peesitasid rannas'); mine(K, 'selg on liivane'); })) mine(K, 'siit ma ei tõuse', 3); } });
      const pz0 = 12, pz1 = 29, vk = (x, z) => Y(x, z) + 1.4, tekk = (x, z, z0, a) => Math.max(a, Y(x, z) + Math.min(1.65, .05 + Math.max(0, z - z0) * .2)), ph = z => tekk(14, z, pz0, -9), py = ph(pz1 - .8);
      K.pind(12.8, pz0, 15.2, pz1, (x, z) => ph(z));
      for (let z = pz0; z < pz1; z += 1) { const h = ph(z + .5); P.kast(z % 2 ? 0x9a6a3a : 0xa87844, 12.8, h - .12, z + .04, 15.2, h, z + .98); }
      for (let z = pz0 + 2; z <= pz1; z += 3.75) for (const x of [12.9, 15.1]) P.toru(0x6a4a28, x, Y(x, z) - .3, z, .1, .1, ph(z) - Y(x, z) + .6, 6);
      { const h = ph(pz1); for (const x of [14.5, 14.9]) P.kast(0xc4ccd2, x, h - 1.6, pz1 + .02, x + .05, h + .9, pz1 + .07); for (let y = h - 1.4; y < h; y += .3) P.kast(0xc4ccd2, 14.5, y, pz1 + .02, 14.95, y + .04, pz1 + .07); }
      const ujumine = (id, x, z, yk, r, label, pts, tx) => K.tegu({ id, x, z, y: yk, r, on: () => !K.G.P.sc, label, fn: () => { let lo = 0; if (!s(9, t => { if (t < 1) return [x + (tx - x) * t, yk + (vk(tx, z + 3) - .75 - yk) * t + Math.sin(t * PI), z + 3 * t, 0]; if (!lo) { lo = 1; heli(K, 'splash'); K.G.puff?.(K.g.localToWorld(new T.Vector3(tx, vk(tx, z + 3), z + 3)), 30, 0xd8f4ff, { sp: 3, up: 4, s: .12 }); K.G.toast('PLÄRTS'); } const k = (t - 1) / 8, a = k * TAU; const sx = tx + Math.sin(a) * 5, sz = z + 3 + (1 - Math.cos(a)) * 4; return [sx, vk(sx, sz) - .95 + Math.sin(t * 5) * .06, sz, Math.atan2(Math.cos(a) * 5, Math.sin(a) * 4)]; }, (m, t) => { m.armL.rotation.set(-2.2 + Math.sin(t * 4) * 1.2, 0, .5); m.armR.rotation.set(-2.2 - Math.sin(t * 4) * 1.2, 0, -.5); m.legL.rotation.x = Math.sin(t * 7) * .4; m.legR.rotation.x = -Math.sin(t * 7) * .4; }, () => { punkt(K, pts, 'ujusid Anne kanalis'); mine(K, K.pick(['külm aga uhke', 'vetikas on kõrvas', 'part võitis mind'])); })) return; mine(K, 'vesi on soe. valetan', 2.4); } });
      ujumine('ujuma', 14, pz1 - .8, py, 1.3, 'Hüppa kanalisse', 90, 14);
      for (let i = 0; i < 14; i++) { const x = -2 + i * 1.4, z = 45 + Math.sin(i * .4) * .5; P.toru(i % 2 ? 0xf4f4f0 : 0xd03028, x, vk(x, z) - .08, z, .18, .12, .3, 7); }
      { const net = 0x3a3f46, x0 = -20, x1 = -12, z = 1; const y = post(x0, z, 2.5, 0xd8dde0); post(x1, z, 2.5, 0xd8dde0); for (const h of [1.6, 1.9, 2.2, 2.43]) P.kast(h > 2.3 ? 0xf4f4f0 : net, x0, y + h, z - .01, x1, y + h + .05, z + .01); for (let x = x0 + .5; x < x1; x += .5) P.kast(net, x, y + 1.6, z - .005, x + .02, y + 2.45, z + .005);
        const pall = new T.Mesh(new T.SphereGeometry(.14, 8, 6), K.mat(0xf4d040)); K.g.add(pall); K.lahti(pall); let v = 0; pall.position.set(-16, Y(-16, 3) + .14, 3);
        K.tick(dt => { if (v <= 0) return; v -= dt; const k = 1 - Math.max(0, v) / 1.6; pall.position.set(-16 + Math.sin(k * 3) * 1.5, Y(-16, 3) + .14 + Math.sin(k * PI) * 3.5, 3 - k * 5); if (v <= 0) pall.position.set(-16, Y(-16, 3) + .14, 3); });
        K.tegu({ id: 'vork', x: -16, z: 4, y: Y(-16, 4), r: 1.6, label: 'Löö võrkpalli', fn: () => { if (v > 0) return; v = 1.6; heli(K, 'hit'); punkt(K, 15, 'servisid rannapalli'); mine(K, K.pick(['AUT', 'see oli serv', 'randmed on punased'])); } }); }
      { const x = 17, z = -3, y = Y(x, z); P.kast(0xf4f0e6, x - 1.2, y, z - .8, x + 1.2, y + 1, z + .6); P.kast(0x2a7a9a, x - 1.3, y + 1, z + .6, x + 1.3, y + 1.08, z + .85); for (const dx of [-1.15, 1.15]) P.kast(0xc4ccd2, x + dx - .04, y + 1, z - .7, x + dx + .04, y + 2.3, z - .62); for (let i = 0; i < 8; i++) P.nel(i % 2 ? 0xf4f4f0 : 0xd8383c, [x - 1.4 + i * .35, y + 2.2, z + 1], [x - 1.05 + i * .35, y + 2.2, z + 1], [x - 1.05 + i * .35, y + 2.6, z - .8], [x - 1.4 + i * .35, y + 2.6, z - .8]); P.silt(MT, x, y + .25, z + .62, 2, .5, 0, U.jaatis); K.takista(x - 1.2, y - 1, z - .8, x + 1.2, y + 1.3, z + .65);
        K.inimene({ x: 17, z: -3.95, y, a: 0, nimi: 'jäätisemees', pose: 'seisab', jutt: ['talvel müün ka, keegi ei osta', 'vaniljet ja veel vaniljet', 'sulamine on sinu mure'], look: { age: 58, top: 0xf4f4f0 } });
        K.tegu({ id: 'jaatis', x: 17, z: -1.4, y, label: 'Osta jäätis, 2 €', fn: () => { if (!K.G.maksa(2)) return mine(K, 'lakun niisama õhku'); heli(K, 'cash'); heli(K, 'gulp'); punkt(K, 15, 'sõid rannas jäätist'); mine(K, 'ajukülm, tasus ära'); } }); }
      const iy = -.92, iv = [[-10, 31], [-4.5, 30.2], [-1.5, 34], [-2.5, 40], [-7, 42.5], [-12, 39], [-12.5, 34]];
      katus(P, iv, iy, 0xe4f2f8); for (let i = 0; i < iv.length; i++) { const a = iv[i], b = iv[(i + 1) % iv.length]; P.sein(0xb8d4e0, ...b, ...a, VESI - .1, iy); P.sein(0xb8d4e0, ...a, ...b, VESI - .1, iy); }
      K.pind(-11.5, 31.2, -2.6, 40.5, iy);
      const sh = z => z > 30 ? iy : tekk(-7, z, 13, iy);
      K.pind(-8, 13, -6, 31.3, (x, z) => sh(z));
      for (let z = 13; z < 31; z += .8) { const h = sh(z + .4); P.kast(0x9a6a3a, -8, h - .1, z, -6, h, z + .7); }
      for (const [x, z] of [[-9, 36], [-4.5, 37.5], [-6, 33]]) { P.toru(0x0c3048, x, iy, z, .32, .32, .012, 10); }
      for (const [x, z, a, n, j] of [[-9, 37.1, PI, 'jääõnge taat', ['tasa, kala kuuleb', 'kolm tundi, üks kiisk', 'naine arvab, et püüan haugi', 'jalgu ma enam ei tunne']], [-3.4, 37.5, -H2, 'kasukaga õngitseja', ['see auk on minu', 'mormõška on uus', 'termoses pole tee']]]) { P.kast(0x3a5a3a, x - .22, iy, z - .22, x + .22, iy + .42, z + .22); K.takista(x - .22, iy, z - .22, x + .22, iy + .5, z + .22); K.inimene({ x, z, y: iy, a, nimi: n, pose: 'istub', jutt: j, look: { age: 68, top: 0x4a5a3a, belly: 1.3 } }); const dx = Math.sin(a), dz = Math.cos(a); P.kast(0x6a4a28, x + dx * .55 - .02, iy + .5, z + dz * .55 - .02, x + dx * .55 + .02, iy + .9, z + dz * .55 + .02); }
      P.kast(0x8a949c, -10.6, iy, 34, -10.2, iy + .35, 34.4); P.kast(0x8a949c, -5.2, iy, 39.4, -4.4, iy + .2, 40);
      for (let i = 0; i < 3; i++) P.kast(0x9aaab0, -5.1 + i * .22, iy + .2, 39.5, -4.98 + i * .22, iy + .26, 39.85);
      let puuab = 0;
      K.tegu({ id: 'onge', x: -6, z: 34, y: iy, r: 1.4, on: () => !puuab, label: 'Püüa jääaugust', fn: () => { puuab = 1; mine(K, 'ootan... ootan...', 2); hiljem(K, 2.5, () => { puuab = 0; const q = K.pick([['kiisk, käe pikkune', 20], ['AHVEN', 40], ['vana saabas', 5], ['haug viis õnge', 0], ['ei midagi', 0]]); heli(K, q[1] ? 'splash' : 'clank'); mine(K, q[0]); if (q[1]) punkt(K, q[1], 'püüdsid jää alt saaki'); }); } });
      K.tegu({ id: 'tee', x: -10.2, z: 35.2, y: iy, label: 'Lonksa termosest', fn: () => { K.G.fx?.('gulp'); mine(K, 'see küll tee ei ole'); } });
      const part = [[6, 36], [9, 42], [3, 47]].map(([x, z], i) => { const g = new T.Group(), k = new T.Mesh(new T.SphereGeometry(.22, 8, 6), K.mat(0x7a6248)); k.scale.set(1, .7, 1.4); const p = new T.Mesh(new T.SphereGeometry(.11, 8, 6), K.mat(i ? 0x2a6a4a : 0x8a6a4a)); p.position.set(0, .2, .26); const n = new T.Mesh(new T.BoxGeometry(.07, .04, .12), K.mat(0xf0a020)); n.position.set(0, .19, .39); g.add(k, p, n); g.position.set(x, vk(x, z) + .04, z); K.g.add(g); K.lahti(g); return { g, x, z, i }; });
      K.tick((dt, t) => { for (const q of part) { const a = t * .15 + q.i * 2; const x = q.x + Math.sin(a) * 2.5, z = q.z + Math.cos(a) * 2.5; q.g.position.set(x, vk(x, z) + .04 + Math.sin(t * 2 + q.i) * .02, z); q.g.rotation.y = a + H2; } });
      K.tegu({ id: 'sai', x: 13.2, z: 23, y: ph(23), r: 1.1, label: 'Viska partidele saia', fn: () => { mine(K, K.pick(['prääks ise ka', 'kõik tulid korraga', 'sai oli minu lõuna'])); heli(K, 'splash'); if (!o.sai) { o.sai = 1; punkt(K, 20, 'söötsid kanali parte'); } } });
      for (const x of [-1.5, 11]) { const y = Y(x, -2); K.asi('pink', x, -2, 0, { y }); K.iste(x, -2, 0, { h: .45, y }); }
      P.lopp();
    }, sees: {}, tapp: []
  });
}
