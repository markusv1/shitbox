// Raadi manor: the roofless ruins of the long main house with its empty arched windows, the gate and the park sloping down to the lake; a vaulted cellar below. Frame: middle of the house, +z the lake side.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X0 = 118208.1, Z0 = 111522.5, A0 = -.616, CA = Math.cos(A0), SA = Math.sin(A0);
  const KIVI = 0xcdb996, KROHV = 0xe0cfa8, KARP = 0x8f8470, VAL = 0xe9e2d0, TEL = 0xa85a40, KRUUS = 0xbfae8c, ROHI = 0x5c7a3a, RAUD = 0x2e2f33, PUU = 0x7a5836;
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    const kast = (m, x0, y0, z0, x1, y1, z1) => { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); };
    return {
      kolm, nel, kast,
      toru(m, x, y, z, r0, r1, h, n = 8, a0 = 0) { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } },
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } }
    };
  };
  let MK;
  const pilt = K => {
    if (MK) return; let s = 13; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    MK = K.tex(256, 256, g => { g.fillStyle = '#b4a58a'; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 20; j++) { let x = -r() * 30; while (x < 256) { const w = 18 + r() * 30, v = r(), c = v < .14 ? [172, 112, 84] : v < .5 ? [200, 186, 154] : [222, 208, 176], q = r() * 18 - 9; g.fillStyle = `rgb(${c.map(k => k + q | 0).join()})`; g.fillRect(x, j * 12.8 + .8, w - 1.6, 11.2); if (x + w > 256) g.fillRect(x - 256, j * 12.8 + .8, w - 1.6, 11.2); x += w; } } });
    MK.map.wrapS = MK.map.wrapT = T.RepeatWrapping;
  };
  const tahk = (P, a, b, c, d) => { const w = Math.hypot(b[0] - a[0], b[2] - a[2]) / 3; P.nel(MK, a, b, c, d, [[0, a[1] / 3], [w, a[1] / 3], [w, c[1] / 3], [0, d[1] / 3]]); };
  const plokk = (P, x0, y0, z0, x1, y1, z1) => { tahk(P, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); tahk(P, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); tahk(P, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); tahk(P, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); P.nel(KARP, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); };
  const SEINAD = [[-47.6, 4, -25.4, 4, 6.5, [2]], [-25.4, 8.4, -13.9, 8.4, 9.5, [1]], [-13.9, 4.2, 5, 4.2, 7, [3]], [5, 7.2, 18.3, 7.2, 8.5, [2]], [18.3, 3.5, 33, 3.5, 4.5, [1, 3]], [33, 5.2, 48, 5.2, 6, [2]],
    [48, 5.2, 48, -17.3, 6.5, []], [48, -17.3, 36.4, -17.3, 7.5, [1]], [36.4, -14.5, 10.9, -14.5, 4, [2, 6]], [10.9, -12.5, -16.4, -12.5, 6, [5]], [-16.4, -16.7, -22.9, -16.7, 8, []], [-22.9, -12.6, -39, -12.6, 5, [2]], [-39, -11, -47.6, -11, 4.5, []], [-47.6, -11, -47.6, 4, 5.5, [2]],
    [-25.4, 4, -25.4, 8.4, 8, []], [-13.9, 8.4, -13.9, 4.2, 8, []], [5, 4.2, 5, 7.2, 7, []], [18.3, 7.2, 18.3, 3.5, 6, []], [36.4, -17.3, 36.4, -14.5, 5, []], [-16.4, -12.5, -16.4, -16.7, 6.5, []], [-22.9, -16.7, -22.9, -12.6, 6.5, []]];
  const varemed = (P, K, lahe) => {
    let s = 3; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    for (const [x0, z0, x1, z1, H, uksed] of SEINAD) {
      const xs = Math.abs(x1 - x0) > Math.abs(z1 - z0), L = xs ? x1 - x0 : z1 - z0, n = Math.max(1, Math.round(Math.abs(L) / 3.1)), w = L / n;
      const tk = (t0, t1, y0, y1, d = .4) => { const a = Math.min(t0, t1), b = Math.max(t0, t1), box = xs ? [x0 + a, y0, z0 - d, x0 + b, y1, z0 + d] : [x0 - d, y0, z0 + a, x0 + d, y1, z0 + b]; lahe ? plokk(P, ...box) : P.kast(KIVI, ...box); return box; };
      for (let i = 0; i < n; i++) {
        const t = i * w, h = Math.max(2.6, H + r() * 2.4 - 1.4), aken = lahe && Math.abs(w) > 2.4, uks = uksed.includes(i);
        if (!aken) { tk(t, t + w, -2.6, h); continue; }
        const g = .7 * Math.sign(w), a = t + g, b = t + w - g, sill = uks ? -2.6 : 1.1;
        for (const [p, q] of [[t, a], [b, t + w]]) { const box = tk(p, q, -2.6, h - r() * .5); if (K) K.takista(box[0], -3, box[2], box[3], 9, box[5]); }
        if (!uks) { const box = tk(a, b, -2.6, sill); if (K) K.takista(box[0], -3, box[2], box[3], 9, box[5]); tk(a, b, sill, sill + .15, .52); }
        if (h > 3.6) { tk(a, b, 3.5, Math.min(h, 4.7)); const m = (a + b) / 2; for (const [p, q, y] of [[a, a + (m - a) * .4, 2.9], [b, b + (m - b) * .4, 2.9], [a, a + (m - a) * .75, 3.25], [b, b + (m - b) * .75, 3.25]]) tk(p, q, y, 3.5); }
        if (h > 6.8) { tk(a, b, 6.6, h - .2); } else if (h > 5.4 && r() > .5) tk(a, a + (b - a) * .35, 4.7, h - .6);
        if (H > 6 && h > 4.6) tk(t, t + w, 4.3, 4.55, .55);
      }
    }
  };
  Koht({
    id: 'tartu_raadi', nimi: 'Raadi mõis', x: X0, z: Z0, a: A0, r: 70, kaugus: 450, etak: [5692877], takso: [118255, 111520, -1.53],
    valis(K) {
      pilt(K); const P = Pliiats(K), o = K.o, maa = (x, z) => World.ground(X0 + x * CA + z * SA, Z0 - x * SA + z * CA) - (K.raam || K).y;
      varemed(P, K, 1);
      const tee = (x0, z0, x1, z1, w) => { const L = Math.hypot(x1 - x0, z1 - z0), n = Math.ceil(L / 3), nx = -(z1 - z0) / L * w / 2, nz = (x1 - x0) / L * w / 2; for (let i = 0; i < n; i++) { const a = i / n, b = (i + 1) / n, p = (t, s) => { const x = x0 + (x1 - x0) * t + nx * s, z = z0 + (z1 - z0) * t + nz * s; return [x, maa(x, z) + .07, z]; }; P.nel(KRUUS, p(a, 1), p(b, 1), p(b, -1), p(a, -1)); } };
      tee(-44, 14, 44, 14, 2.4); tee(13.3, 14, 13.3, 8, 2); tee(-6, 14, -10, 34, 2); tee(28, -15, 36, -28, 2.6); tee(-21.1, 14, -21.1, 9, 2);
      for (const x of [33, 39]) { plokk(P, x - .6, -1, -24.6, x + .6, 3.4, -23.4); P.kast(VAL, x - .75, 3.4, -24.75, x + .75, 3.6, -23.25); P.toru(VAL, x, 3.6, -24, .35, .5, .5, 8); P.toru(VAL, x, 4.1, -24, .5, .05, .6, 8); K.takista(x - .6, -2, -24.6, x + .6, 4, -23.4); }
      for (const [a, b] of [[18, 32.4], [39.6, 48]]) { plokk(P, a, -1.5, -24.25, b, 2, -23.75); P.kast(KARP, a, 2, -24.35, b, 2.2, -23.65); K.takista(a, -2, -24.3, b, 2.2, -23.7); }
      const s = K.silt('RAADI MÕIS', 2.8, .55, { bg: '#e9e2d0', fg: '#3a2a1a' }); s.position.set(27, 1.45, -24.29); s.rotation.y = PI; K.g.add(s);
      for (const x of [-30, -20, 20, 30]) { const z = 11, y = maa(x, z); P.toru(VAL, x, y - .3, z, .45, .3, 1, 8); P.toru(VAL, x, y + .7, z, .2, .6, .45, 8); P.toru(ROHI, x, y + 1.15, z, .5, 0, .5, 6); K.ring(x, z, .5, -3, y + 1.3); }
      for (let i = 0; i < 40; i++) { const x = -5 + (i % 10) * 1.1, z = 18 + Math.floor(i / 10) * 1.3, y = maa(x + 8, z); P.toru([0xc8364a, 0xf0c040, 0xe8e4f0, 0x8a4ab0][(i + (i / 10 | 0)) % 4], x + 8, y, z, .25, 0, .4, 5); }
      for (const [x, z, ya] of [[-28, 17, 0], [24, 17, 0], [-13, 33, 0]]) { const y = maa(x, z); K.asi('pink', x, z, ya, { y }); K.iste(x, z, ya, { h: .45, y }); }
      plokk(P, -11.2, -1, -6.4, -8.8, 2.4, -3.6); P.kolm(TEL, [-11.4, 2.4, -3.5], [-8.6, 2.4, -3.5], [-10, 3.4, -3.5]); P.nel(TEL, [-11.4, 2.4, -6.5], [-11.4, 2.4, -3.5], [-10, 3.4, -3.5], [-10, 3.4, -6.5]); P.nel(TEL, [-8.6, 2.4, -3.5], [-8.6, 2.4, -6.5], [-10, 3.4, -6.5], [-10, 3.4, -3.5]);
      P.nel(0x1d140e, [-10.8, maa(-10, -3.6), -3.57], [-9.2, maa(-10, -3.6), -3.57], [-9.2, 2, -3.57], [-10.8, 2, -3.57]); K.takista(-11.2, -2, -6.4, -8.8, 3, -3.6);
      K.uks(-10, -3.4, 0, { to: 'kelder', label: 'Mine keldrisse', y: maa(-10, -2.8) });
      for (let i = 0; i < 26; i++) { const x = -40 + (i * 37 % 82), z = -9 + (i * 11 % 11), y = maa(x, z), q = .25 + (i % 4) * .12; if (Math.abs(x + 10) < 3 || Math.abs(x - 13.3) < 2) continue; P.kast(i % 3 ? KIVI : TEL, x - q, y - .1, z - q * .7, x + q, y + q * .9, z + q * .7); }
      P.toru(KROHV, 14, -.6, -4, .5, .5, 2.2, 10); P.toru(KROHV, 14, 1.6, -4, .7, .7, .25, 10); K.ring(14, -4, .6, -3, 3);
      P.lopp();
      const aednik = K.inimene({ x: 8, z: 15.5, a: -.4, y: maa(8, 15.5), nimi: 'aednik Siim', pose: 'seisab', jutt: ['siin oli kunagi uhke maja', 'katus läks, aknad jäid vaatama', 'niidan muru härrade eest', 'järv on seal all, suplejaid näen harva', 'kelder peab veel vastu'], look: { top: 0x4a5a32, hair: 0x9a8a6a, age: 57 } });
      K.tegu({ id: 'aken', x: -36, z: 6, r: 2, y: maa(-36, 6), label: 'Vaata aknast', fn: () => { const g = K.G, n = o.aken = (o.aken || 0) + 1; g.say(g.P, ['teisel pool on ka õues', 'mõis nagu sõel', 'keegi ei vaata vastu. hea'][(n - 1) % 3], 2.4); if (n == 1) g.add(50, 'piilusid mõisa aknast'); } });
      K.tegu({ id: 'kaja', x: 24, z: -5, r: 3, y: maa(24, -5), label: 'Hüüa saali', fn: () => { const g = K.G; g.say(g.P, 'HÄRRA PARUN', 1.6); g.hiljem(1.4, () => g.say(aednik, K.pick(['parun on lõunal', 'ta läks ammu, ära karju', 'teener kuulis, teener puhkab']), 2.6)); } });
      K.tegu({ id: 'kivi', x: 14, z: -2.6, r: 1.6, y: maa(14, -2.6), label: 'Silita sammast', fn: () => { const g = K.G; g.say(g.P, K.pick(['soe kivi', 'see on kõike näinud', 'natuke krohvi jäi näppu']), 2.2); if (!o.sammas) { o.sammas = 1; g.add(30, 'silitasid ajalugu'); } } });
      K.tegu({ id: 'jarv', x: -10, z: 34, r: 2.5, y: maa(-10, 34), label: 'Viska kivi järve poole', fn: () => { const g = K.G; g.fx?.('swing'); g.hiljem(1.2, () => g.say(g.P, K.pick(['ei ulatunud', 'konn solvus', 'kõlks, see oli pink']), 2.4)); } });
    },
    kauge(K) { World.ground(X0, Z0); const P = Pliiats(K); varemed(P, 0, 0); P.lopp(); },
    sees: {
      kelder: { h: 3.6, valgus: { taevas: 0xffe8c8, maa: 0x5a4636 }, tee(K) {
        pilt(K); const P = Pliiats(K), o = K.o, x0 = -16, x1 = -4, z0 = -12, z1 = -3, tegu = (id, x, z, label, fn, r = 1.4) => K.tegu({ id, x, z, r, label, fn });
        K.pind(x0, z0, x1, z1, 0); P.nel(0x8a7a62, [x0, 0, z1], [x1, 0, z1], [x1, 0, z0], [x0, 0, z0]);
        tahk(P, [x0, 0, z1], [x0, 0, z0], [x0, 2, z0], [x0, 2, z1]); tahk(P, [x1, 0, z0], [x1, 0, z1], [x1, 2, z1], [x1, 2, z0]); tahk(P, [x0, 0, z0], [x1, 0, z0], [x1, 2, z0], [x0, 2, z0]); tahk(P, [x1, 0, z1], [x0, 0, z1], [x0, 2, z1], [x1, 2, z1]);
        const v = i => { const q = PI - i / 8 * PI; return [-10 + Math.cos(q) * 6, 2 + Math.sin(q) * 1.7]; };
        for (let i = 0; i < 8; i++) { const [ax, ay] = v(i), [bx, by] = v(i + 1); P.nel(MK, [ax, ay, z0], [bx, by, z0], [bx, by, z1], [ax, ay, z1], [[0, i / 2], [3, i / 2], [3, (i + 1) / 2], [0, (i + 1) / 2]]); P.kolm(KROHV, [-10, 2, z0], [bx, by, z0], [ax, ay, z0]); P.kolm(KROHV, [-10, 2, z1], [ax, ay, z1], [bx, by, z1]); for (const z of [-9, -6]) P.nel(TEL, [ax, ay - .12, z - .2], [bx, by - .12, z - .2], [bx, by - .12, z + .2], [ax, ay - .12, z + .2]); }
        K.takista(x0 - .4, 0, z0, x0, 4, z1); K.takista(x1, 0, z0, x1 + .4, 4, z1); K.takista(x0, 0, z0 - .4, x1, 4, z0); K.takista(x0, 0, z1, x1, 4, z1 + .4);
        P.nel(0x1d140e, [-9, 0, z1 - .02], [-11, 0, z1 - .02], [-11, 2.4, z1 - .02], [-9, 2.4, z1 - .02]); K.uks(-10, z1 - .2, PI, { to: null, label: 'Mine üles', w: 2 });
        K.kobar('tynn', [[-15.2, -11.2, 0], [-14.2, -11.3, 1], [-15.3, -10.2, 2], [-4.8, -11.2, 0]]); K.asi('pudeliriiul', -10, -11.75, 0, { w: 3 }); K.asi('riiul', -4.25, -8, -H2);
        P.kast(PUU, -15.7, 0, -7.4, -14.7, .65, -5.8); P.kast(RAUD, -15.72, .3, -7.42, -14.68, .42, -5.78); P.kast(0xc9a03a, -14.7, .35, -6.7, -14.66, .52, -6.5); K.takista(-15.8, 0, -7.5, -14.6, .8, -5.7);
        K.asi('laud', -6.4, -5.4, 0, { w: 1.2, d: .8 }); K.asi('taburet', -6.4, -6.4, 0); K.iste(-6.4, -6.4, 0, { h: .45 });
        P.toru(0xf4eede, -6.4, .76, -5.4, .05, .05, .25, 6); P.toru(0xffd060, -6.4, 1.02, -5.4, .04, 0, .12, 5);
        P.lopp(); K.valgus(-6.4, 1.6, -5.4, 0xffb45a, 6, 8); K.valgus(-12, 2.8, -8, 0xffe0b0, 7, 12);
        const hiir = new T.Group(), osa = (w, h, d, x) => { const q = new T.Mesh(new T.BoxGeometry(w, h, d), K.mat(0x1c1a20)); q.position.x = x; hiir.add(q); return q; }; osa(.14, .14, .2, 0); const t1 = osa(.36, .03, .2, -.24), t2 = osa(.36, .03, .2, .24); hiir.position.set(-13, 2.9, -10); K.g.add(hiir); K.lahti(hiir);
        let lend = 0; K.tick((dt, t) => { lend = Math.max(0, lend - dt); hiir.position.set(lend ? -10 + Math.sin(t * 2.6) * 3.5 : -13, lend ? 2.5 + Math.sin(t * 4) * .3 : 2.9, lend ? -8 + Math.cos(t * 2.6) * 2.5 : -10); t1.rotation.z = lend ? Math.sin(t * 14) * .6 : -1.1; t2.rotation.z = -t1.rotation.z; });
        const hoidja = K.inimene({ x: -7.6, z: -8.6, a: -.3, nimi: 'keldrimeister Ants', pose: 'seisab', jutt: ['siin oli paruni vein', 'nüüd on paruni ämblikud', 'kirst on lukus, võti on kadunud', 'kalja on, veini pole', 'tasa, nahkhiir magab'], look: { top: 0x3a2c22, hair: 0xd0d0d0, age: 70 } });
        tegu('kirst', -14.2, -6.6, 'Ava kirst', () => { const g = K.G, n = o.kirst = (o.kirst || 0) + 1; g.fx?.('clank'); g.say(g.P, ['lukus', 'ikka lukus', 'kaas liikus... ei, mina liikusin'][(n - 1) % 3], 2.2); if (n == 3) { g.add(70, 'maadlesid paruni kirstuga'); g.say(hoidja, 'seal on vanad sokid, usu mind', 2.6); } });
        tegu('nahk', -12.4, -9.4, 'Ärata nahkhiir', () => { const g = K.G; lend = 4; g.say(g.P, 'AI', 1.4); g.hiljem(1.6, () => g.say(hoidja, 'ütlesin ju, tasa', 2.4)); if (!o.nahk) { o.nahk = 1; g.add(40, 'kohtusid nahkhiirega'); } }, 1.8);
        tegu('kali', -10, -10.6, 'Võta kali, 2 €', () => { const g = K.G; if (!g.maksa(2)) return g.say(hoidja, 'parun andis ka ainult raha eest', 2.4); g.fx?.('gulp'); g.say(g.P, 'hapu ja hea', 2); });
      } }
    }, tapp: []
  });
}
