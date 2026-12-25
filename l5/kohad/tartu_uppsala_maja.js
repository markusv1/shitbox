// Uppsala house, Jaani 7, Tartu: the old pink wooden house beside Jaani church with green shutters, a red tiled mansard roof with dormers, a white gate post and red gate, two flags; inside one old room with a tiled stove, a tea table, a guest book and a Swedish guest. Frame: the middle of the street front, +z out to Jaani street.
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
  const RO = 0xe2a692, TE = 0x9c4836, TE2 = 0x86392c, RL = 0x9db08c, RT = 0x6f8a62, VA = 0xf0ece0, KL = 0x3a4a56, HA = 0x8d897e, PU = 0x7a5436, KU = 0xd2a53c, PL = 0xa8423a;
  const POHI = [[-10.1, 0], [-10.1, -11.1], [8.1, -11], [9.6, -19.9], [13.9, -20], [14, -4], [10.1, -3.9], [10.1, 0]];
  const mansard = (P, lahe) => {
    const A = [[-10.45, .35], [10.45, .35], [10.45, -11.45], [-10.45, -11.45]], B = [[-9.6, -1.4], [9.6, -1.4], [9.6, -9.7], [-9.6, -9.7]], at = (p, y) => [p[0], y, p[1]];
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; P.nel(TE, at(A[i], 3.9), at(A[j], 3.9), at(B[j], 6.5), at(B[i], 6.5)); }
    P.nel(TE2, [-9.6, 6.5, -1.4], [9.6, 6.5, -1.4], [6.8, 8, -5.55], [-6.8, 8, -5.55]); P.nel(TE2, [9.6, 6.5, -9.7], [-9.6, 6.5, -9.7], [-6.8, 8, -5.55], [6.8, 8, -5.55]); P.kolm(RO, [-9.6, 6.5, -9.7], [-9.6, 6.5, -1.4], [-6.8, 8, -5.55]); P.kolm(RO, [9.6, 6.5, -1.4], [9.6, 6.5, -9.7], [6.8, 8, -5.55]);
    P.nel(TE, [14.3, 4.1, -3.9], [14.3, 4.1, -20.2], [11.8, 6.4, -20.2], [11.8, 6.4, -3.9]); P.nel(TE, [8.3, 4.1, -20.2], [8.3, 4.1, -3.9], [11.8, 6.4, -3.9], [11.8, 6.4, -20.2]); P.kolm(RO, [14, 4.2, -19.9], [9.2, 4.2, -19.9], [11.8, 6.4, -19.9]);
    if (!lahe) return;
    for (const x of [-1.5, 3, 6.6]) { P.kast(0x7a8288, x - .9, 4.4, -2.2, x + .9, 5.85, -.35); P.kolm(0x7a8288, [x - 1.05, 5.85, -.3], [x + 1.05, 5.85, -.3], [x, 6.45, -.3]); P.nel(TE2, [x + 1.05, 5.85, -.3], [x + 1.05, 5.85, -2], [x, 6.45, -2.2], [x, 6.45, -.3]); P.nel(TE2, [x - 1.05, 5.85, -2], [x - 1.05, 5.85, -.3], [x, 6.45, -.3], [x, 6.45, -2.2]); P.sein(x - .9, -.34, x + .9, -.34).aken(.9, 4.65, .9, .95, VA, KL); }
    for (const x of [-4.5, 1.5, 7.5]) { P.kast(VA, x - .35, 6.8, -6, x + .35, 8.9, -5.1); P.kast(0x4a4a4e, x - .45, 8.9, -6.1, x + .45, 9.05, -5); }
  };
  const lipp = (P, x, varv) => { const h = .5; P.kast(PU, x - .025, 3.25, 0, x + .025, 3.3, 1.2); varv.forEach((c, i) => { const y = 3.25 - (i + 1) * h / varv.length; P.nel(c, [x, y, .45], [x, y, 1.2], [x, y + h / varv.length, 1.2], [x, y + h / varv.length, .45]); P.nel(c, [x, y, 1.2], [x, y, .45], [x, y + h / varv.length, .45], [x, y + h / varv.length, 1.2]); }); };
  const kere = (P, lahe) => {
    for (let i = 0; i < POHI.length; i++) { const [x0, z0] = POHI[i], [x1, z1] = POHI[(i + 1) % POHI.length], e = P.sein(x1, z1, x0, z0); e.plaat(RO, 0, e.L, -1, 4.2); if (!lahe) continue; e.plaat(HA, 0, e.L, -1, .65, .05); e.plaat(VA, 0, e.L, 3.85, 4.2, .1); }
    const g = P.sein(-10.1, -11.1, -10.1, 0); g.plaat(RO, .2, 10.9, 4.1, 4.6, .01); P.kolm(RO, [-10.1, 4.2, -9.8], [-10.1, 4.2, -1.3], [-10.1, 6.6, -5.55]); P.nel(RO, [10.1, 4.2, -9.8], [10.1, 4.2, -1.3], [10.1, 6.5, -4], [10.1, 6.5, -7]);
    mansard(P, lahe); if (!lahe) return;
    const e = P.sein(-10.1, 0, 10.1, 0);
    for (const x of [-7.6, -4.3, 1.9, 4.8, 7.8]) { const u = x + 10.1; e.aken(u, 1.3, 1.15, 1.75, RL, KL); for (const s of [-1, 1]) { e.plaat(RL, u + s * 1.02 - .3, u + s * 1.02 + .3, 1.2, 3.12, .07); e.plaat(RT, u + s * 1.02 - .22, u + s * 1.02 + .22, 2.1, 2.2, .09); } for (let i = -1; i <= 1; i += 2) e.plaat(VA, u + i * .29 - .02, u + i * .29 + .02, 1.3, 3.05, .09); }
    e.plaat(RT, 8.05, 10.25, 0, 3.3, .04); e.plaat(RL, 8.3, 10, .1, 2.7, .06); e.plaat(RT, 9.13, 9.17, .1, 2.7, .08); for (const u of [8.45, 9.3]) for (const y of [.35, 1.5]) e.plaat(RT, u, u + .55, y, y + .95, .08); e.plaat(KL, 8.35, 9.95, 2.8, 3.2, .08); e.plaat(KU, 8.95, 9.05, 1.2, 1.35, .1); e.plaat(HA, 8, 10.3, -.3, .1, .12);
    lipp(P, -2.6, [0x2f6fc0, 0x151515, 0xf4f4f4]); lipp(P, .6, [0xf4f4f4, 0xc0302a]);
    const k = P.sein(-10.1, -11.1, -10.1, 0); k.aken(6.6, 4.2, 1.3, 1.4, RL, KL); k.aken(3, 4.6, .4, .7, RL, KL); k.aken(10, 4.6, .4, .7, RL, KL); for (const u of [2, 5, 8.5]) k.plaat(0xcf9280, u, u + .18, .65, u == 5 ? 3.85 : 3.4, .04);
    for (const [a, b, c, d] of [[14, -4, 10.1, -3.9], [13.9, -20, 14, -4]]) { const q = P.sein(a, b, c, d); if (q.L > 8) for (const u of [3, 8, 13]) q.aken(u, 1.4, 1, 1.6, RL, KL); else q.aken(q.L / 2, 1.4, 1, 1.6, RL, KL); }
    P.kast(VA, -11.35, 0, -.15, -10.65, 2.7, .55); P.kast(HA, -11.4, -.4, -.2, -10.6, .5, .6); P.kast(HA, -11.45, 2.7, -.25, -10.55, 2.9, .65);
    const v = P.sein(-13.4, .2, -11.35, .2); v.plaat(PL, 0, v.L, -.2, 2.1); v.kaar(PL, v.L / 2, 2.1, v.L, .35, 0); for (let u = .3; u < v.L; u += .3) v.plaat(0x8a2e28, u, u + .03, -.2, 2.2, .02);
  };
  Koht({
    id: 'tartu_uppsala_maja', nimi: 'Uppsala maja', x: 117004.65, z: 113381.9, a: -.979, r: 26, kaugus: 250, etak: [714457], takso: [116995, 113374, .59],
    valis(K) {
      const P = Pen(K); kere(P, 1); P.lopp();
      mass(K, POHI, 6); K.takista(-11.4, -1, -.2, -10.6, 3, .6); K.takista(-13.4, -1, 0, -11.35, 2.2, .4);
      silt(K, 'UPPSALA MAJA', 1.7, .34, -1, 3.62, .12, 0, { bg: '#f0ece0', fg: '#3a2a1a' });
      silt(K, 'Jaani 7', .7, .26, -2.4, 2.2, .08, 0, { bg: '#f0ece0', fg: '#3a2a1a' });
      K.uks(-1.05, .15, 0, { to: 'tuba', label: 'Astu vanasse majja', w: 1.6 });
      K.tegu({ id: 'korsten', x: -6, z: 1.3, r: 1.5, label: 'Silita seina', fn: () => { K.G.say(K.G.P, K.pick(['puu, aga peab vastu', 'roosa nagu põrsas', 'vanem kui opel. palju']), 2.4); if (!K.o.sein) { K.o.sein = 1; K.G.add(20, 'silitasid vana maja'); } } });
    },
    kauge(K) { const P = Pen(K); kere(P, 0); P.lopp(); },
    sees: {
      tuba: { h: 3.2, valgus: { taevas: 0xfff0d8, maa: 0x8a7050 }, tee(K) {
        const P = Pen(K), o = K.o, G = () => K.G;
        tuba(K, P, -7.5, -8.5, 5.5, -.6, 3.2, 0xe9dcc0, 0x8a6a46, 0xd8ccb4);
        for (let x = -7; x < 5.5; x += .9) P.porand(0x7a5a3a, x, -8.5, x + .04, -.6, .006); for (const z of [-2.5, -5, -7.5]) P.kast(PU, -7.5, 2.98, z - .12, 5.5, 3.2, z + .12);
        uks(P, -1.05, -.62, PI, 1.3, 2.4, RT); K.uks(-1.05, -.8, PI, { to: null, label: 'Mine välja', w: 1.4 });
        for (const x of [-4.3, 2]) P.sein(x + .7, -.62, x - .7, -.62).aken(.7, 1.1, 1.1, 1.4, RL, 0x9ab8cc);
        for (const x of [-4.5, 0, 3.5]) { const e = P.sein(x - .5, -8.48, x + .5, -8.48); e.plaat(PU, 0, 1, 1.3, 2.3, .02); e.plaat(x ? 0x6a8a6a : 0x5a7aa0, .08, .92, 1.38, 2.22, .03); e.plaat(x ? 0x3a5a3a : 0xe8d8a0, .25, .75, 1.38, 1.75, .04); }
        P.kast(0xf0ece2, 4.1, 0, -8.4, 5.4, 2.5, -7.1); P.kast(0x5a7aa0, 4.08, 1.9, -8.4, 5.42, 2.05, -7.08); P.kast(0x2a2422, 4.45, .35, -7.11, 5.05, .95, -7.09); P.kast(KU, 4.7, 1.15, -7.11, 4.8, 1.25, -7.08); K.takista(4.05, 0, -8.5, 5.45, 2.5, -7.05);
        const tuli = new T.Mesh(new T.PlaneGeometry(.5, .5), new T.MeshBasicMaterial({ color: 0xff8a20 })); tuli.position.set(4.75, .65, -7.08); tuli.visible = !!o.ahi; K.g.add(tuli); K.lahti(tuli);
        K.asi('laud_ymar', -3.8, -4.6); K.asi('tool', -5, -4.6, H2); K.asi('tool', -3.8, -5.8, 0); K.asi('tool', -2.6, -4.6, -H2);
        K.iste(-5, -4.6, H2, { h: .45 }); K.iste(-2.6, -4.6, -H2, { h: .45 });
        P.toru(0xf4f0e8, -3.8, .76, -4.6, .16, .1, .18, 8); P.toru(0x5a7aa0, -3.8, .94, -4.6, .06, .02, .08, 6); for (const [x, z] of [[-4.15, -4.5], [-3.5, -4.8], [-3.6, -4.3]]) P.toru(0xf4f0e8, x, .76, z, .05, .06, .08, 6); P.toru(0xc8903a, -4, .76, -4.95, .17, .15, .05, 8);
        K.asi('kirjutuslaud', 1.6, -7.9, 0); P.kast(0x7a2a2a, 1.3, .77, -8, 1.95, .83, -7.6); P.kast(0xf4eede, 1.36, .83, -7.97, 1.89, .85, -7.63);
        P.kast(PU, -7.45, 0, -8.45, -6.7, 2.2, -7.9); P.kast(0xf0ece0, -7.3, 1.6, -7.9, -6.85, 2.05, -7.87); P.kast(0x1a1a1a, -7.09, 1.82, -7.87, -7.06, 2, -7.86); P.kast(0x1a1a1a, -7.2, 1.82, -7.87, -7.07, 1.84, -7.86); K.takista(-7.5, 0, -8.5, -6.65, 2.2, -7.85);
        const pendel = new T.Group(); { const a = new T.Mesh(new T.BoxGeometry(.03, .7, .02), K.mat(KU)); a.position.y = -.35; const b = new T.Mesh(new T.CylinderGeometry(.11, .11, .03, 10), K.mat(KU)); b.position.y = -.7; b.rotation.x = H2; pendel.add(a, b); } pendel.position.set(-7.07, 1.5, -7.87); K.g.add(pendel); K.lahti(pendel);
        K.tick((dt, t) => { pendel.rotation.z = Math.sin(t * 3) * .22; if (tuli.visible) tuli.scale.y = .9 + Math.sin(t * 5) * .08; });
        K.asi('kummut', -7.1, -2.2, H2); K.asi('lill', 4.9, -1.2, 0); K.asi('vaip', -3.8, -4.6, 0); K.asi('diivan', 5, -4.2, -H2, { col: 0x6a8a6a }); K.iste(4.8, -4.2, -H2, { h: .45 });
        P.lopp(); K.valgus(-3.8, 2.6, -4.6, 0xffdfae, 7, 12); K.valgus(3, 2.6, -5, 0xfff0d8, 6, 12);
        const sven = K.inimene({ x: 2.8, z: -5.6, a: -1.1, nimi: 'külaline Björn', pose: 'seisab', jutt: ['hej! tere! sama asi', 'Uppsalast tulin, jalad väsind', 'see maja on vanem kui mu vanaema', 'teie sild on ilus, meie oma ka', 'sõbrad võiks fika teha'], look: { top: 0x2f5a9a, hair: 0xe0c070, age: 58 } });
        K.tegu({ id: 'tee', x: -3.8, z: -3.6, r: 1.3, label: 'Joo teed', fn: () => { G().fx?.('gulp'); const n = o.tee = (o.tee || 0) + 1; G().say(G().P, K.pick(['kuum tee, peen tass', 'kringel läks ka', 'väike sõrm püsti']), 2.2); if (n == 1) G().add(50, 'jõid teed nagu härra'); if (n == 3) G().say(sven, 'kolmas tass on rootsi keeles', 2.6); } });
        K.tegu({ id: 'ahi', x: 4, z: -6.5, r: 1.3, label: () => tuli.visible ? 'Sooja käsi' : 'Küta ahju', fn: () => { if (!tuli.visible) { tuli.visible = true; o.ahi = 1; G().say(G().P, 'tuli läks põlema', 2); G().add(40, 'kütsid vana ahju'); } else G().say(G().P, 'ahhh, sõrmed tulid tagasi', 2.2); } });
        K.tegu({ id: 'raamat', x: 1.6, z: -7, r: 1.2, label: 'Kirjuta külalisraamatusse', fn: () => { G().say(G().P, K.pick(['"olime siin. kõik terved"', '"ilus maja, ei murdnud midagi"', '"Kak sõi kringli ära"']), 2.8); if (!o.raamat) { o.raamat = 1; G().add(60, 'jätsid jälje raamatusse'); } } });
        K.tegu({ id: 'kell', x: -6.3, z: -7.2, r: 1.3, label: 'Vaata seinakella', fn: () => G().say(G().P, ['tikk. takk. tikk', 'kell käib rootsi aja järgi v', 'aeg läheb, õlu soojeneb'][(o.kell = (o.kell || 0) + 1) % 3], 2.2) });
      } }
    }, tapp: []
  });
}
