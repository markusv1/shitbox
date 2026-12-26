// Varbola Jaanilinn: the great oval limestone rampart on its flat hill in the forest, the two gateways with timber bridges over them, a stretch of wall to walk on; inside the deep well, old hearth stones, a stone thrower and the big village swing. Frame: the middle of the fort, +z south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const PU = 0x8a6438, TU = 0x50341e, KI = 0xa8a290, K2 = 0x8c877a, RO = 0x66793e, R2 = 0x53683a, MU = 0x2a241c;
  const RX = 66, RZ = 94, HM = 4.4, AUK = .045;
  // a point of the rampart: angle th, o metres outwards
  const pt = (th, o = 0) => { const c = Math.cos(th), s = Math.sin(th), nx = c / RX, nz = s / RZ, l = Math.hypot(nx, nz); return [c * RX + nx / l * o, s * RZ + nz / l * o]; };
  const korg = th => HM + .15 * Math.sin(th * 17) + .08 * Math.sin(th * 41 + 1);
  // the two stretches of wall between the gates, west at PI, east at 0
  const LOIGUD = [[AUK, PI - AUK], [PI + AUK, 2 * PI - AUK]];
  let MK;
  const pildid = K => {
    if (MK) return; let s = 3; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    MK = K.tex(256, 256, g => { g.fillStyle = '#6e6a5c'; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 14; j++) { let x = -r() * 30; while (x < 256) { const w = 16 + r() * 34, v = 138 + r() * 60 | 0; g.fillStyle = `rgb(${v},${v - 4},${v - 22})`; g.fillRect(x, j * 18.3 + 1 + r() * 3, w - 2, 14 + r() * 3); if (x + w > 256) g.fillRect(x - 256, j * 18.3 + 2, w - 2, 15); x += w; } } for (let i = 0; i < 260; i++) { g.fillStyle = 'rgba(80,110,40,.45)'; g.fillRect(r() * 256, r() * 256, 3 + r() * 7, 2 + r() * 3); } });
    MK.map.wrapS = MK.map.wrapT = T.RepeatWrapping; MK.emissive = new T.Color(0xffffff); MK.emissiveMap = MK.map; MK.emissiveIntensity = .06;
  };
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    return { kolm, nel,
      // turned box
      kast(m, x, z, a, w, d, y0, y1) { const c = Math.cos(a), s = Math.sin(a), p = (i, k, y) => [x + i * w / 2 * c + k * d / 2 * s, y, z - i * w / 2 * s + k * d / 2 * c]; for (const [i0, k0, i1, k1] of [[-1, 1, 1, 1], [1, -1, -1, -1], [1, 1, 1, -1], [-1, -1, -1, 1]]) nel(m, p(i0, k0, y0), p(i1, k1, y0), p(i1, k1, y1), p(i0, k0, y1)); nel(m, p(-1, 1, y1), p(1, 1, y1), p(1, -1, y1), p(-1, -1, y1)); },
      toru(m, x, y, z, r0, r1, h, n = 8) { for (let i = 0; i < n; i++) { const a = i / n * PI * 2, b = (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } },
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } } };
  };
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8), hiljem = (K, s, f) => K.G?.hiljem?.(s, f);
  const punkt = (K, k, n, t) => { if (!K.o[k]) { K.o[k] = 1; K.G.add(n, t); } };
  const jutt = (K, id, x, z, y, label, l, r = 1.5, tee) => K.tegu({ id, x, z, y, r, label, fn: () => { const n = K.o['n_' + id] = (K.o['n_' + id] || 0) + 1; K.G.say(K.G.P, l[(n - 1) % l.length], 2.6); tee?.(n); } });
  const maa0 = K => { const W = K.G?.W; return (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0; };
  function valis(K) {
    pildid(K); const P = Pliiats(K), G = () => K.G, o = K.o, maa = maa0(K);
    const P3 = (th, off, h) => { const [x, z] = pt(th, off); return [x, maa(...pt(th)) + h, z]; };
    let s = 11; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    for (const [t0, t1] of LOIGUD) {
      const n = 34; let q = 0;
      for (let i = 0; i < n; i++) {
        const a = t0 + (t1 - t0) * i / n, b = t0 + (t1 - t0) * (i + 1) / n, ha = korg(a), hb = korg(b), l = Math.hypot(pt(b)[0] - pt(a)[0], pt(b)[1] - pt(a)[1]), U = [[q / 5, 0], [(q + l) / 5, 0], [(q + l) / 5, 1], [q / 5, 1]]; q += l;
        // outer stone face, grass crown, grass slope inside
        P.nel(MK, P3(b, 3, -1), P3(a, 3, -1), P3(a, 1.6, ha), P3(b, 1.6, hb), U);
        P.nel(i % 2 ? RO : R2, P3(a, -2.6, ha), P3(b, -2.6, hb), P3(b, 1.6, hb), P3(a, 1.6, ha));
        P.nel(i % 3 ? R2 : RO, P3(a, -5, -.6), P3(b, -5, -.6), P3(b, -2.6, hb), P3(a, -2.6, ha));
        const th = (a + b) / 2, [x, z] = pt(th, -.4), at = Math.atan2(-(pt(b)[1] - pt(a)[1]), pt(b)[0] - pt(a)[0]), y = maa(...pt(th)); K.kastR(x, z, at, l / 2 + .15, 2.6, y - 2, y + korg(th) - .45, null);
        for (let k = 0; k < 6; k++) { const t = a + (b - a) * r(), f = r(), [X, Z] = pt(t, 3 - f * 1.4), Y = maa(...pt(t)) + f * (korg(t) - .4); P.kast(r() < .5 ? KI : K2, X, Z, at + r() * .3, .5 + r() * .9, .4, Y, Y + .25 + r() * .35); }
        for (let k = 0; k < 4; k++) { const t = a + (b - a) * r(), f = .1 + r() * .75, [X, Z] = pt(t, -5 + f * 2.4), Y = maa(...pt(t)) - .6 + f * (korg(t) + .6); P.kast(r() < .5 ? KI : K2, X, Z, r() * 3, .3 + r() * .8, .3 + r() * .5, Y - .25, Y + .12 + r() * .2); }
        for (let k = 0; k < 2; k++) { const t = a + (b - a) * r(), [X, Z] = pt(t, .4 + r()), Y = maa(...pt(t)) + korg(t); P.kast(r() < .5 ? KI : K2, X, Z, r() * 3, .4 + r() * .6, .3 + r() * .4, Y - .1, Y + .15 + r() * .2); }
      }
    }
    // ends of the wall at the gates and the timber gateways
    for (const g of [PI, 0]) {
      for (const q of [-AUK, AUK]) { const th = g + q, h = korg(th); P.nel(MK, ...(q < 0 ? [P3(th, 3, -1), P3(th, -5, -1), P3(th, -2.6, h), P3(th, 1.6, h)] : [P3(th, -5, -1), P3(th, 3, -1), P3(th, 1.6, h), P3(th, -2.6, h)]), [[0, 0], [1.6, 0], [1.2, 1], [.3, 1]]); }
      const d = g ? -1 : 1, x = -d * RX, y = maa(x, 0), h = 4.6, w = RZ * AUK - .25;
      for (const z of [-w, w]) { for (const u of [-4, -1.4, 1.4, 4]) { P.kast(TU, x + u, z, 0, .4, .4, y - .5, y + h); K.takista(x + u - .2, y - .5, z - .2, x + u + .2, y + 3, z + .2); } P.kast(PU, x, z, 0, 8.6, .2, y + h - .35, y + h - .05); }
      P.kast(PU, x, 0, 0, 3.4, 2 * w + .8, y + h, y + h + .18); for (const u of [-1.6, 1.6]) { P.kast(TU, x + u, 0, 0, .12, 2 * w + .8, y + h + .9, y + h + 1.02); for (let z = -w; z <= w; z += w / 2) P.kast(TU, x + u, z, 0, .12, .12, y + h + .18, y + h + .9); }
      // the leaves of the gate, standing open
      for (const q of [-1, 1]) for (let k = 0; k < 5; k++) P.kast(k % 2 ? PU : 0x7a5430, x + d * (.4 + k * .46), q * (w - .28), 0, .42, .14, y + .1, y + 3.3 + (k % 2) * .12);
    }
    // the walkway on the north-west wall: steps up from inside, a rail along the outer edge
    const W0 = PI + .07, W1 = PI + .5, TR = PI + .2, th = (x, z) => { let t = Math.atan2(z / RZ, x / RX); return t < 0 ? t + 2 * PI : t; };
    const off = (x, z, t) => { const [px, pz] = pt(t), c = Math.cos(t) / RX, s = Math.sin(t) / RZ; return ((x - px) * c + (z - pz) * s) / Math.hypot(c, s); };
    const astK = (x, z) => { const t = th(x, z); if (t >= W0 && t <= W1) { const o1 = off(x, z, t); if (o1 >= -2.9 && o1 < 1.7) return maa(...pt(t)) + korg(t); }
      // the steps: by their own straight line
      const [ax, az] = pt(TR, -10.6), [bx, bz] = pt(TR, -2.7), dx = bx - ax, dz = bz - az, L2 = dx * dx + dz * dz, k = ((x - ax) * dx + (z - az) * dz) / L2; if (k < 0 || k > 1.05 || Math.abs((x - ax) * dz - (z - az) * dx) / Math.sqrt(L2) > 1.3) return -1e9; const y0 = maa(ax, az); return y0 + (maa(...pt(TR)) + korg(TR) - y0) * Math.min(1, k); };
    { const l = [pt(W0, -11), pt(W1, -11), pt(W0, 2), pt(W1, 2), pt(TR, -11)], X = l.map(q => q[0]), Z = l.map(q => q[1]); K.pind(Math.min(...X) - 1, Math.min(...Z) - 1, Math.max(...X) + 1, Math.max(...Z) + 1, astK); }
    { const [x0, z0] = pt(TR, -10.6), [x1, z1] = pt(TR, -2.7), a = Math.atan2(-(z1 - z0), x1 - x0), y0 = maa(x0, z0), y1 = maa(...pt(TR)) + korg(TR);
      for (let i = 0; i < 16; i++) { const t = (i + .5) / 16, x = x0 + (x1 - x0) * t, z = z0 + (z1 - z0) * t, y = y0 + (y1 - y0) * t; P.kast(PU, x, z, a, .42, 2.3, y - .1, y + .08); }
      for (const q of [-1.2, 1.2]) for (const t of [.05, .5, .95]) { const x = x0 + (x1 - x0) * t + Math.sin(a) * q, z = z0 + (z1 - z0) * t + Math.cos(a) * q, y = y0 + (y1 - y0) * t; P.kast(TU, x, z, a, .14, .14, y - .6, y + .9); } }
    for (let i = 0; i < 12; i++) { const a = W0 + (W1 - W0) * i / 12, b = W0 + (W1 - W0) * (i + 1) / 12, [x0, z0] = pt(a, 1.55), [x1, z1] = pt(b, 1.55), x = (x0 + x1) / 2, z = (z0 + z1) / 2, at = Math.atan2(-(z1 - z0), x1 - x0), y = maa(...pt((a + b) / 2)) + korg((a + b) / 2), l = Math.hypot(x1 - x0, z1 - z0); P.kast(TU, x0, z0, at, .14, .14, y - .2, y + 1); P.kast(PU, x, z, at, l + .1, .1, y + .85, y + 1); K.kastR(x, z, at, l / 2, .1, y, y + 1, null); }
    { const t = PI + .4, [x, z] = pt(t, -.3), y = maa(...pt(t)) + korg(t);
      jutt(K, 'mye', x, z, y, 'Karju müürilt', ['VAENLANE! ei, see on turist', 'siit näeb kuni Raplani. ei näe', 'MINU LINNUS', 'kõva tuul, soe müts oleks hea'], 2.5, () => punkt(K, 'mye', 60, 'ronisid linnuse müürile')); }
    // the well: more than ten metres down
    { const y = maa(2, -4); for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2; P.kast(i % 2 ? KI : K2, 2 + Math.sin(a) * 1.3, -4 + Math.cos(a) * 1.3, a, .72, .4, y - .2, y + .75 + (i % 3) * .06); } P.toru(0x0a0c10, 2, y - .05, -4, 1.15, 1.15, .1, 12); K.ring(2, -4, 1.55, y - 1, y + 1);
      for (const q of [-1.5, 1.5]) P.kast(TU, 2 + q, -4, 0, .2, .2, y, y + 2.3); P.kast(PU, 2, -4, 0, 3.4, .18, y + 2.2, y + 2.4); P.kast(MU, 2, -4, 0, .04, .04, y + 1.2, y + 2.2); P.toru(TU, 2, y + .9, -4, .18, .22, .32, 8);
      jutt(K, 'kaev', 2, -2, y, 'Vaata kaevu', ['põhja ei paista', 'kolmteist meetrit, ära pilluta võtmeid', 'keegi ütles alt: tere. ei ütelnud'], 1.5, () => punkt(K, 'kaev', 30, 'piilusid linnuse kaevu'));
      K.tegu({ id: 'mynt', x: 2, z: -6, y, r: 1.3, label: 'Viska münt, 1 €', fn: () => { const g = G(); if (!g.maksa(1)) return g.say(g.P, 'mündigi pole', 2); g.say(g.P, 'soovin õlut', 1.6); hiljem(K, 1.8, () => { heli(K, 'klirin'); g.say(g.P, 'plumps. kaua läks', 2.4); punkt(K, 'mynt', 40, 'viskasid soovimündi'); }); } }); }
    // hearth stones of the old houses
    for (const [x, z] of [[20, -40], [-14, -52], [30, 10], [26, 44], [-30, 56], [6, 62], [-8, -28], [38, -16]]) { const y = maa(x, z); for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2; P.kast(i % 2 ? KI : K2, x + Math.sin(a) * (1.6 + r() * .4), z + Math.cos(a) * (1.6 + r() * .4), a, .6 + r() * .4, .5, y - .2, y + .15 + r() * .2); } }
    jutt(K, 'ase', -8, -28, maa(-8, -28), 'Uuri vana aset', ['siin oli kellegi köök', 'üheksakümmend maja, ühtegi kõrtsi v', 'leidsin kivi. väga vana kivi', 'põrand oli kivist, uhke'], 2.4, () => punkt(K, 'ase', 20, 'uurisid muinasmaja aset'));
    // information board and the guide inside the west gate
    { const x = -RX + 11, y = maa(x, 6); for (const z of [5, 7.4]) P.kast(TU, x, z, 0, .14, .14, y - .2, y + 2); const m = K.silt('VARBOLA JAANILINN\nmüür 580 meetrit\npalun mitte ära viia', 2.4, 1.3, { bg: '#e8dcb8', fg: '#2a2014' }); m.position.set(x - .09, y + 1.35, 6.2); m.rotation.y = -H2; K.takista(x - .1, y - 1, 5, x + .1, y + 2, 7.5);
      K.inimene({ x: -RX + 9, z: -5, y: maa(-RX + 9, -5), a: -H2 + .3, nimi: 'metsavaht Ants', jutt: ['müür on vanem kui sinu vanaema', 'trepp viib müüri peale, loodes', 'kiik on seal, ära üle võlli mine', 'kivi koju ei võta. ma näen', 'linnus pole kunagi õlut hoidnud. vist'], look: { top: 0x3a5a3a, hair: 0x7a6a5a, age: 51 } }); }
    // the stone thrower
    { const x = 18, z = -20, y = maa(x, z); for (const q of [-1.1, 1.1]) { P.kast(PU, x, z + q, 0, 4, .3, y, y + .3); P.kast(TU, x, z + q, 0, .35, .35, y + .3, y + 3); for (const u of [-1, 1]) { const m = new T.Mesh(new T.BoxGeometry(.2, 3, .2), K.mat(TU)); m.position.set(x + u * .9, y + 1.45, z + q); m.rotation.z = u * .55; K.g.add(m); } } P.kast(TU, x, z, 0, .3, 2.7, y + 2.85, y + 3.1); K.takista(x - 2.1, y - 1, z - 1.3, x + 2.1, y + 2.6, z + 1.3);
      const oks = new T.Group(); oks.position.set(x, y + 3, z); K.g.add(oks); K.lahti(oks); const ab = (w, hh, d, c, px, py = 0) => { const m = new T.Mesh(new T.BoxGeometry(w, hh, d), K.mat(c)); m.position.set(px, py, 0); oks.add(m); }; ab(5, .2, .25, PU, 1); ab(.9, .9, 1.1, K2, -1.5, -.35); ab(.5, .1, .6, TU, 3.4); oks.rotation.z = -.62;
      const kivi = new T.Mesh(new T.SphereGeometry(.3, 7, 5), K.mat(K2)); K.g.add(kivi); K.lahti(kivi); kivi.visible = false; let t = -1;
      K.tick(dt => { if (t < 0) return; t += dt; oks.rotation.z = t < .35 ? -.62 + t / .35 * 1.8 : Math.max(-.62, 1.18 - (t - 2) * (t > 2 ? 1 : 0)); const f = t - .3; kivi.visible = f > 0 && f < 2.6; if (kivi.visible) kivi.position.set(x - 1 - f * 9, y + 5.6 + f * 6 - f * f * 4.2, z); if (t > 4) { t = -1; oks.rotation.z = -.62; } });
      K.tegu({ id: 'heide', x, z: z + 2.6, y, r: 1.6, label: 'Lase kivi lendu', fn: () => { if (t >= 0) return; const g = G(); t = 0; heli(K, 'kolks'); const n = o.heide = (o.heide || 0) + 1; hiljem(K, 2.8, () => { heli(K, 'kolks'); g.say(g.P, ['maandus kuskil metsas', 'keegi ütles AI. käbi', 'rekord. vist', 'see oli meie telk v'][(n - 1) % 4], 2.6); punkt(K, 'heide', 50, 'lasid kiviheitemasinat'); }); } }); }
    // the village swing
    { const x = -23, z = 21, y = maa(x, z), H0 = 5.2, L = 4.6;
      for (const q of [-2.2, 2.2]) { for (const u of [-1, 1]) { const m = new T.Mesh(new T.BoxGeometry(.26, 5.9, .26), K.mat(TU)); m.position.set(x + q, y + 2.6, z + u * 1.3); m.rotation.x = -u * .25; K.g.add(m); K.takista(x + q - .2, y - 1, z + u * 2.0 - .3, x + q + .2, y + 1.6, z + u * 2.0 + .3); } } P.kast(PU, x, z, 0, 5.2, .32, y + H0, y + H0 + .32);
      const kiik = new T.Group(); kiik.position.set(x, y + H0, z); K.g.add(kiik); K.lahti(kiik); const ab = (w, hh, d, c, px, py) => { const m = new T.Mesh(new T.BoxGeometry(w, hh, d), K.mat(c)); m.position.set(px, py, 0); kiik.add(m); }; for (const q of [-1.5, 1.5]) ab(.1, L, .1, PU, q, -L / 2); ab(3.4, .14, .75, TU, 0, -L);
      let amp = 0, faas = 0, sc = null; const kaed = m => { m.armL?.rotation.set(-2.5, 0, -.25); m.armR?.rotation.set(-2.5, 0, .25); };
      K.tick(dt => { if (sc && G().P.sc !== sc) sc = null; if (!sc) amp = Math.max(0, amp - dt * .35); faas += dt * 2.1; const f = amp * Math.sin(faas); kiik.rotation.x = -f; if (sc) { const [X, Z] = K.linna(x, z + L * Math.sin(f)); sc.x = X; sc.z = Z; sc.y = K.g.position.y + y + H0 - L * Math.cos(f) + .08; } });
      K.tegu({ id: 'kiik', x, z: z + 1.7, y, r: 2, label: 'Mine kiigele', fn: () => { const g = G(), P0 = g.P, c = g.koht?.(K, x, z, 0, y + H0 - L + .08); if (!c || P0.sc) return; amp = .3; faas = 0; sc = P0.sc = { ...c, pose: kaed, cam: [c.face + PI - .65, .12, 7.5], out: [P0.p.x, P0.p.y, P0.p.z, P0.face] }; punkt(K, 'kiik', 40, 'kiikusid Varbolas'); } });
      K.tegu({ id: 'hoog', sc: 1, x, z, y, label: 'Hoogu juurde', on: () => !!sc && G().P.sc === sc, fn: () => { const g = G(); amp = Math.min(1.5, amp + .28); heli(K, 'sammud'); g.say(g.P, amp >= 1.5 ? 'ÜLE VÕLLI. peaaegu' : amp > 1 ? 'kõht jäi alla' : K.pick(['hopp', 'kõrgemale', 'krigiseb, see on normaalne']), 1.8); if (amp >= 1.5) punkt(K, 'voll', 100, 'tahtsid kiigega üle võlli'); } });
      K.tegu({ id: 'maha', sc: 1, x, z, y, label: 'Tule maha', on: () => !!sc && G().P.sc === sc, fn: () => { const P0 = G().P, out = sc.out; P0.sc = null; sc = null; P0.p.set(...out.slice(0, 3)); } }); }
    // log benches by a fire ring
    { const y = maa(-12, 26); P.toru(MU, -12, y - .05, 26, .6, .6, .12, 9); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; P.kast(K2, -12 + Math.sin(a) * .7, 26 + Math.cos(a) * .7, a, .4, .25, y - .1, y + .22); } K.ring(-12, 26, .8, y - 1, y + .5);
      for (const [x, z, a] of [[-12, 23.8, 0], [-9.8, 26, -H2], [-12, 28.2, PI]]) { const h = maa(x, z); P.kast(PU, x, z, a, 1.8, .4, h - .1, h + .45); K.kastR(x, z, a, .9, .2, h - 1, h + .45, null); K.iste(x, z, a, { h: .47, y: h }); } }
    P.lopp();
  }
  function kauge(K) {
    pildid(K); const P = Pliiats(K), maa = maa0(K);
    for (const [t0, t1] of LOIGUD) for (let i = 0; i < 16; i++) { const a = t0 + (t1 - t0) * i / 16, b = t0 + (t1 - t0) * (i + 1) / 16, P3 = (t, o, h) => { const [x, z] = pt(t, o); return [x, maa(x, z) + h, z]; }; P.nel(K2, P3(b, 3, -1), P3(a, 3, -1), P3(a, 1.6, HM), P3(b, 1.6, HM)); P.nel(RO, P3(a, -5, -.5), P3(b, -5, -.5), P3(b, 1.6, HM), P3(a, 1.6, HM)); }
    P.lopp();
  }
  Koht({ id: 'varbola_linnus', nimi: 'Varbola Jaanilinn', x: -12700, z: 43340, a: 0, r: 108, kaugus: 450, etak: [], jata: true, takso: [-12852.6, 43246.7, 1.02], valis, kauge, tapp: [] });
}
