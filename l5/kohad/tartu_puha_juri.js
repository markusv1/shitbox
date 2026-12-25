// Saint George's Orthodox church, Narva mnt 103, Tartu (1870): a long low pink church with white arched window frames, a rounded gable over the side door, silver onion domes and a squat tower at the far end; inside icons on a screen, candle stands, a small bell and a quiet babushka. Frame: the middle of the house, +z out to Narva road.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const Pen = K => {
    const B = new Map(), kolm = (c, a, b, d) => { let q = B.get(c); if (!q) B.set(c, q = []); q.push(...a, ...b, ...d); };
    const nel = (c, a, b, d, e) => { kolm(c, a, b, d); kolm(c, a, d, e); };
    const P = {
      kolm, nel,
      kast(c, x0, y0, z0, x1, y1, z1) { nel(c, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(c, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(c, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(c, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(c, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(c, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      toru(c, x, y, z, r0, r1, h, n = 8, a0 = 0) { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(c, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(c, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(c, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } },
      sein(x0, z0, x1, z1) { const L = Math.hypot(x1 - x0, z1 - z0), dx = (x1 - x0) / L, dz = (z1 - z0) / L, at = (u, y, o = 0) => [x0 + dx * u - dz * o, y, z0 + dz * u + dx * o], e = { L, at, plaat: (c, u0, u1, y0, y1, o = 0) => nel(c, at(u0, y0, o), at(u1, y0, o), at(u1, y1, o), at(u0, y1, o)),
        kaar(c, u, y, w, h, o, n = 6) { for (let i = 0; i < n; i++) { const a = i / n * PI, b = (i + 1) / n * PI; kolm(c, at(u, y, o), at(u + Math.cos(a) * w / 2, y + Math.sin(a) * h, o), at(u + Math.cos(b) * w / 2, y + Math.sin(b) * h, o)); } },
        ava(c, u, y, w, h, o, terav) { const k = terav ? w * .75 : w / 2, y1 = y + h - k; e.plaat(c, u - w / 2, u + w / 2, y, y1, o); if (!terav) return e.kaar(c, u, y1, w, k, o); const l = [[w / 2, 0], [w * .38, k * .55], [0, k], [-w * .38, k * .55], [-w / 2, 0]]; for (let i = 0; i < 4; i++) kolm(c, at(u, y1, o), at(u + l[i][0], y1 + l[i][1], o), at(u + l[i + 1][0], y1 + l[i + 1][1], o)); },
        aken(u, y, w, h, raam, klaas, kaar, terav) { const q = kaar || terav; if (q) { e.ava(raam, u, y - .14, w + .28, h + .3, .04, terav); e.ava(klaas, u, y, w, h, .06, terav); } else { e.plaat(raam, u - w / 2 - .12, u + w / 2 + .12, y - .14, y + h + .12, .04); e.plaat(klaas, u - w / 2, u + w / 2, y, y + h, .06); } e.plaat(raam, u - .035, u + .035, y, y + h - (q ? w * .7 : 0), .08); e.plaat(raam, u - w / 2, u + w / 2, y + h * .55, y + h * .55 + .06, .08); } }; return e; },
      porand(c, x0, z0, x1, z1, y) { nel(c, [x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0]); },
      lagi(c, x0, z0, x1, z1, y) { nel(c, [x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]); },
      lopp() { for (const [c, p] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); K.mesh(g, typeof c == 'number' ? K.mat(c) : c); } B.clear(); }
    }; return P;
  };
  const silt = (K, text, w, h, x, y, z, a = 0, o) => { const m = K.silt(text, w, h, o); m.position.set(x, y, z); m.rotation.y = a; return m; };
  const tuba = (K, P, x0, z0, x1, z1, h, sein, porand, lagi) => { K.pind(x0, z0, x1, z1, 0); P.porand(porand, x0, z0, x1, z1, 0); P.lagi(lagi, x0, z0, x1, z1, h); for (const [a, b, c, d] of [[x0, z0, x1, z0], [x1, z0, x1, z1], [x1, z1, x0, z1], [x0, z1, x0, z0]]) { const e = P.sein(a, b, c, d); e.plaat(sein, 0, e.L, 0, h); e.plaat(0x6a5a48, 0, e.L, 0, .14, .02); } K.takista(x0 - .3, 0, z0 - .3, x1 + .3, h, z0); K.takista(x0 - .3, 0, z1, x1 + .3, h, z1 + .3); K.takista(x0 - .3, 0, z0, x0, h, z1); K.takista(x1, 0, z0, x1 + .3, h, z1); };
  const uks = (P, x, z, a, w, h, c, raam = 0xe8e0cc) => { const s = Math.sin(a), k = Math.cos(a), e = P.sein(x - k * (w / 2 + .15), z + s * (w / 2 + .15), x + k * (w / 2 + .15), z - s * (w / 2 + .15)); e.plaat(raam, 0, w + .3, 0, h + .14, .03); e.plaat(c, .15, w + .15, 0, h, .05); e.plaat(0x2a2a2a, w / 2 + .13, w / 2 + .17, .1, h, .07); e.plaat(0xc9a24a, w / 2 + .26, w / 2 + .34, 1, 1.12, .08); };
  const mass = (K, p, y1) => { for (let i = 0; i < p.length; i++) { const [x0, z0] = p[i], [x1, z1] = p[(i + 1) % p.length]; K.kastR((x0 + x1) / 2, (z0 + z1) / 2, Math.atan2(-(z1 - z0), x1 - x0), Math.hypot(x1 - x0, z1 - z0) / 2, .2, -3, y1, null); } };
  const RO = 0xe0a8b6, RO2 = 0xcf94a4, VA = 0xf4eee8, KL = 0x2c3848, KA = 0x767c86, SI = 0xbcc4cc, KU = 0xd8aa40, TU = 0x4a2a1a, HA = 0x8a8680;
  const POHI = [[-14.1, 2.7], [-16.1, .9], [-16.1, -2.1], [-13.6, -3.9], [-13.8, -6], [0, -6], [0, -4.4], [8.8, -4.3], [10.1, -5.5], [13.2, -5.6], [14.9, -4.3], [14.6, 4.2], [13.2, 6], [10.3, 6], [9.2, 4.4], [.9, 4.3], [.9, 5.6], [-14.1, 5.8]];
  const rist = (P, x, y, z, h) => { P.kast(KU, x - .05, y, z - .05, x + .05, y + h, z + .05); P.kast(KU, x - h * .28, y + h * .62, z - .04, x + h * .28, y + h * .72, z + .04); P.kast(KU, x - h * .15, y + h * .3, z - .04, x + h * .15, y + h * .38, z + .04); };
  const sibul = (P, x, y, z, r) => { for (const [a, b, h0, h1] of [[.7, 1, 0, .45], [1, .92, .45, .9], [.92, .5, .9, 1.35], [.5, .1, 1.35, 1.9]]) P.toru(SI, x, y + h0 * r, z, a * r, b * r, (h1 - h0) * r, 8); rist(P, x, y + 1.85 * r, z, r * 1.2 + .4); };
  const torn = (P, x, z, y0, y1, r, s) => { P.toru(RO, x, y0, z, r, r, y1 - y0, 8, PI / 8); P.toru(VA, x, y1 - .25, z, r * 1.2, r * 1.2, .3, 8, PI / 8); P.toru(VA, x, y0 + (y1 - y0) * .35, z, r * 1.08, r * 1.08, .15, 8, PI / 8); sibul(P, x, y1, z, s); };
  const kere = (P, lahe) => {
    for (let i = 0; i < POHI.length; i++) { const [x0, z0] = POHI[i], [x1, z1] = POHI[(i + 1) % POHI.length], e = P.sein(x1, z1, x0, z0); e.plaat(RO, 0, e.L, -1, 5.8); if (!lahe) continue; e.plaat(HA, 0, e.L, -1, .5, .05); e.plaat(RO2, 0, e.L, .5, 1.4, .03); e.plaat(VA, 0, e.L, 1.4, 1.6, .1); e.plaat(VA, 0, e.L, 5.4, 5.8, .12); e.plaat(VA, 0, .22, .5, 5.4, .07); e.plaat(VA, e.L - .22, e.L, .5, 5.4, .07); }
    const katus = (x0, z0, x1, z1, y, h) => { const m = (z0 + z1) / 2, d = (z1 - z0) / 2; P.nel(KA, [x0, y, z1], [x1, y, z1], [x1 - d * .7, y + h, m], [x0 + d * .7, y + h, m]); P.nel(KA, [x1, y, z0], [x0, y, z0], [x0 + d * .7, y + h, m], [x1 - d * .7, y + h, m]); P.kolm(KA, [x1, y, z1], [x1, y, z0], [x1 - d * .7, y + h, m]); P.kolm(KA, [x0, y, z0], [x0, y, z1], [x0 + d * .7, y + h, m]); };
    katus(-16.3, -6.1, .2, 5.9, 5.8, 2.4); katus(-1, -4.6, 9.4, 4.5, 5.8, 2.2); katus(8.8, -5.8, 15, 6.2, 5.8, 3.6);
    const x = 11.7;
    for (const s of [1, -1]) { const z = s * 6.05, e = P.sein(x - 2.6 * s, z, x + 2.6 * s, z); e.plaat(RO, 0, 5.2, 5.8, 7.2); e.kaar(VA, 2.6, 7.2, 5.6, 2.2, -.03, 10); e.kaar(RO, 2.6, 7.2, 4.6, 1.75, .02, 10); e.plaat(VA, 0, 5.2, 5.4, 5.7, .14); if (lahe) for (const u of [1.8, 3.4]) e.aken(u, 5.9, 1, 2.2, VA, KL, 1); P.nel(KA, e.at(-.2, 7.2, 0), e.at(2.6, 9.6, 0), e.at(2.6, 9.6, -3), e.at(-.2, 7.2, -3)); P.nel(KA, e.at(2.6, 9.6, 0), e.at(5.4, 7.2, 0), e.at(5.4, 7.2, -3), e.at(2.6, 9.6, -3)); }
    torn(P, x, 0, 8.6, 12.6, 1.15, 1.2);
    for (const [dx, dz] of [[-2.5, -4.6], [2.5, -4.6], [-2.5, 4.6], [2.5, 4.6]]) torn(P, x + dx, dz, 5.8, 10, .55, .62);
    P.toru(RO, -12, 5.8, 0, 3, 3, 3.6, 8, PI / 8); P.toru(VA, -12, 9.2, 0, 3.3, 3.3, .35, 8, PI / 8); P.toru(KA, -12, 9.55, 0, 3.2, 1.7, 1.1, 8, PI / 8); torn(P, -12, 0, 10.4, 13, 1.45, .9);
    if (!lahe) return;
    for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2, c = Math.cos(a), s = Math.sin(a), r = 2.8, e = P.sein(-12 + s * r - c, c * r + s, -12 + s * r + c, c * r - s); e.aken(1, 6.6, .9, 2.1, VA, KL, 1); }
    for (const [a, b, c, d, us] of [[-14.1, 5.8, .9, 5.6, [2.6, 6, 9.4, 12.6]], [.9, 4.3, 9.2, 4.4, [2.4, 5.8]], [0, -6, -13.8, -6, [2.5, 6.9, 11.3]], [8.8, -4.3, 0, -4.4, [2.5, 6.3]], [13.2, -5.6, 10.1, -5.5, [1.55]], [14.9, -4.3, 14.6, 4.2, [1.8, 6.7]], [-16.1, -2.1, -16.1, .9, [1.5]]]) { const e = P.sein(a, b, c, d); for (const u of us) { e.ava(VA, u, 1.9, 1.9, 3.35, .05); e.aken(u, 2.1, 1.25, 2.9, VA, KL, 1); } }
    const e = P.sein(10.3, 6, 13.2, 6), u = 1.4; e.ava(VA, u, 0, 2.7, 4.3, .06); e.ava(RO2, u, 0, 2.2, 3.9, .08); e.ava(VA, u, 0, 1.8, 3.4, .1); e.ava(TU, u, 0, 1.5, 3.1, .13); e.plaat(0x2a1a10, u - .02, u + .02, 0, 3.1, .15); e.plaat(KU, u + .12, u + .22, 1.1, 1.22, .16); rist(P, 11.7, 4.5, 6.15, .7);
  };
  const ikoon = (P, e, u, y, w, h, c) => { e.ava(KU, u, y, w + .2, h + .2, .03); e.ava(c, u, y + .1, w, h, .05); e.kaar(KU, u, y + h * .66, w * .7, w * .35, .06, 8); e.ava(0xd8a878, u, y + h * .5, w * .3, w * .4, .07); e.ava(0x7a2a34, u, y + .15, w * .65, h * .4, .08); };
  Koht({
    id: 'tartu_puha_juri', nimi: 'Püha Jüri kirik', x: 117476.3, z: 112906.5, a: -2.004, r: 38, kaugus: 400, etak: [719258], takso: [117455.1, 112911.3, 3.04],
    valis(K) {
      const P = Pen(K); kere(P, 1); P.porand(0xa8988a, 10.7, 6, 12.7, 11, .04); P.porand(0x9a968e, 9.8, 5.9, 13.6, 7.2, .08); P.lopp(); mass(K, POHI, 6);
      silt(K, 'PÜHA JÜRI KIRIK', 1.9, .36, 9.1, 1.5, 9, 0, { bg: '#f4eee8', fg: '#6a2a3a' }); K.box(8.15, 0, 8.94, 8.25, 1.35, 9, K.mat(TU)); K.box(9.95, 0, 8.94, 10.05, 1.35, 9, K.mat(TU));
      K.uks(11.7, 6.15, 0, { to: 'kirik', label: 'Astu kirikusse', w: 1.7 });
      K.inimene({ x: 7.6, z: 7.4, a: .2, nimi: 'kojamees Anton', pose: 'seisab', jutt: ['roosa kirik, hea leida', 'sibulad on katusel, mitte supis', 'uksest sisse vaikselt', 'tee on lai, vaata autosid'], look: { top: 0x3a4a3a, hair: 0x9a9288, age: 61 } });
    },
    kauge(K) { const P = Pen(K); kere(P, 0); P.lopp(); },
    sees: {
      kirik: { h: 5.4, valgus: { taevas: 0xffeccc, maa: 0x8a7050 }, tee(K) {
        const P = Pen(K), o = K.o, G = () => K.G;
        tuba(K, P, -11.5, -3.8, 13.6, 3.8, 5.4, 0xe8cfc4, 0x7a5a40, 0xdfd6c6);
        P.porand(0x8f2e2c, -8, -.8, 12, .8, .012);
        for (const x of [-4, 3, 8]) { for (const s of [-1, 1]) P.kast(VA, x - .25, 0, s * 3.8 - .2, x + .25, 4.2, s * 3.8 + .2); P.kast(VA, x - .25, 4.2, -3.8, x + .25, 4.7, 3.8); }
        uks(P, 11.7, 3.78, PI, 1.5, 3, TU); K.uks(11.7, 3.6, PI, { to: null, label: 'Mine välja', w: 1.6 });
        for (const s of [-1, 1]) for (const x of [-6.5, -.5, 5.5]) { const e = P.sein(x + s * .8, s * 3.78, x - s * .8, s * 3.78); e.aken(.8, 1.7, 1.1, 2.4, VA, 0x8ab0cc, 1); }
        const s = P.sein(-10, 3.8, -10, -3.8), C = [0x2c4a7a, 0x3a5a3a, 0x6a3a6a, 0x2c4a7a, 0x8a4a2a, 0x2a5a6a];
        s.plaat(TU, 0, 2.9, 0, 3.6); s.plaat(TU, 4.7, 7.6, 0, 3.6); s.plaat(TU, 2.9, 4.7, 2.7, 3.6); s.plaat(KU, 0, 7.6, 3.6, 3.85, .03); s.plaat(KU, 0, 2.9, 1, 1.1, .03); s.plaat(KU, 4.7, 7.6, 1, 1.1, .03);
        [.65, 2.15, 5.45, 6.95].forEach((u, i) => ikoon(P, s, u, 1.25, .95, 1.9, C[i])); ikoon(P, s, 3.8, 2.85, .9, .9, C[4]); rist(P, -10, 3.85, 0, .9);
        { const g = P.sein(-10, 1, -10, -1); g.ava(0xf0d890, 1, 0, 1.7, 2.6, -.35); g.plaat(KU, .1, .14, 0, 2.6, .02); g.plaat(KU, 1.86, 1.9, 0, 2.6, .02); for (let i = 1; i < 8; i++) g.plaat(KU, .15 + i * .21, .19 + i * .21, 0, 1.5, .03); g.plaat(KU, .1, 1.9, 1.5, 1.58, .04); }
        K.takista(-11.5, 0, -3.8, -9.8, 4, 3.8);
        const leegid = [];
        for (const z of [-2.2, 2.2]) { P.toru(KU, -8.2, 0, z, .3, .06, .2, 8); P.toru(KU, -8.2, .2, z, .05, .05, .85, 6); P.toru(KU, -8.2, 1.05, z, .1, .45, .1, 10); K.ring(-8.2, z, .45, 0, 1.3); for (let i = 0; i < 7; i++) { const a = i / 7 * PI * 2, x = -8.2 + Math.sin(a) * .3, Z = z + Math.cos(a) * .3; P.toru(0xf0d890, x, 1.15, Z, .018, .018, .16 + (i % 3) * .05, 4); const m = new T.Mesh(new T.ConeGeometry(.025, .09, 4), new T.MeshBasicMaterial({ color: 0xffb030 })); m.position.set(x, 1.36 + (i % 3) * .05, Z); m.visible = i < 3 || !!o.kuunal; K.g.add(m); K.lahti(m); leegid.push(m); } }
        K.tick((dt, t) => leegid.forEach((m, i) => m.scale.y = 1 + Math.sin(t * 7 + i) * .18));
        for (const [x, z, a] of [[-1, -3.77, 0], [2, 3.77, PI], [-7.5, -3.77, 0]]) { const e = a ? P.sein(x + .5, z, x - .5, z) : P.sein(x - .5, z, x + .5, z); ikoon(P, e, .5, 1.5, .8, 1.15, 0x3a4a6a); P.toru(0xc0403a, x, 1.25, z + (a ? -.18 : .18), .05, .07, .12, 6); }
        P.kast(TU, 6, 0, -3.75, 7.6, .95, -3); P.kast(0xd8c8a0, 6.1, .95, -3.6, 6.5, 1.1, -3.2); for (let i = 0; i < 5; i++) P.kast(0xf0d890, 6.7 + i * .14, .95, -3.55, 6.74 + i * .14, .99, -3.15); K.takista(5.95, 0, -3.8, 7.65, 1.2, -2.95);
        const kell = new T.Group(); { const a = new T.Mesh(new T.CylinderGeometry(.12, .3, .4, 10), K.mat(0xb8862c)); a.position.y = -.45; const b = new T.Mesh(new T.CylinderGeometry(.02, .02, .3, 4), K.mat(TU)); b.position.y = -.15; kell.add(a, b); } kell.position.set(8.6, 3, 2.9); K.g.add(kell); K.lahti(kell); P.kast(TU, 8.55, 3, 2.85, 8.65, 3.1, 3.8); P.kast(0xc8b080, 8.59, 1.3, 2.89, 8.61, 2.4, 2.91);
        let loob = 0; K.tick((dt, t) => { loob = Math.max(0, loob - dt); kell.rotation.z = Math.sin(t * 8) * Math.min(1, loob) * .4; });
        for (const z of [-2.1, 0]) { const e = P.sein(13.58, z - .5, 13.58, z + .5); ikoon(P, e, .5, 1.6, .85, 1.3, z ? 0x3a5a3a : 0x6a3a6a); }
        K.asi('pink', 1, -3.3, 0, { w: 2 }); K.asi('pink', -4.5, 3.3, PI, { w: 2 }); K.iste(1, -3.3, 0, { h: .45 }); K.iste(-4.5, 3.3, PI, { h: .45 });
        P.lopp(); K.valgus(-8, 3.2, 0, 0xffdca0, 9, 12); K.valgus(1, 4.6, 0, 0xfff0d8, 9, 16); K.valgus(9, 4.2, 0, 0xfff0d8, 6, 10);
        const isa = K.inimene({ x: -8.6, z: 0, a: H2, nimi: 'isa Sergi', pose: 'seisab', jutt: ['rahu teile, poisid', 'siin seistakse, mitte ei istuta', 'küünal maksab ühe euro', 'ka opel väärib palvet'], look: { top: 0x101014, hair: 0x4a3a2a, age: 44 } });
        K.inimene({ x: -5.6, z: -1.8, a: -H2 - .3, nimi: 'memm Niina', pose: 'seisab', jutt: ['müts maha, kullake', 'ma seisan siin kauem kui sina elad', 'Boge on nii kõhn, andke süüa'], look: { top: 0x5a3a5a, hair: 0xd8d8d8, age: 81, female: 1 } });
        K.tegu({ id: 'kuunal', x: -7.3, z: -2.2, r: 1.3, label: 'Süüta küünal', fn: () => { if (!o.kuunal && !G().maksa?.(1)) return G().say(G().P, 'tasku on tühi', 2); leegid.forEach(m => m.visible = true); G().say(G().P, K.pick(['ema ja isa eest', 'sõprade eest', 'et pea homme ei valutaks']), 2.4); if (!o.kuunal) { o.kuunal = 1; G().add(60, 'süütasid küünla'); } } });
        K.tegu({ id: 'ikoon', x: -1, z: -2.6, r: 1.3, label: 'Vaata ikooni', fn: () => { G().say(G().P, ['ta vaatab mulle otsa', 'liigun vasakule, ikka vaatab', 'olgu, ma olen hea'][(o.ikoon = (o.ikoon || 0) + 1) % 3], 2.4); } });
        K.tegu({ id: 'kellake', x: 8.6, z: 2.3, r: 1.4, label: 'Helista kellukest', fn: () => { loob = 2.5; G().varu?.helid?.mangi('kell', G().P.p.x, G().P.p.z, .6); G().say(isa, K.pick(['vaiksemalt, pojake', 'üks kord piisab', 'ilus hääl oli']), 2.4); if (!o.kell) { o.kell = 1; G().add(30, 'helistasid kellukest'); } } });
      } }
    }, tapp: []
  });
}
