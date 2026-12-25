// Kohtla-Järve põlevkivimuuseum, Tuuslari tn: a small low house with a mine cart, a drill and blocks of kukersite in front; inside the showcases, the stone that burns and a mock mine gallery. Frame: the middle of the house, +z the entrance, road on +x.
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
  const SEIN = 0xd8d0bc, TELL = 0xa85c40, TUME = 0x3c3c40, KL = 0x4a6478, VA = 0xf2eee4, PK = 0x9a6a3c, PK2 = 0xb4844c, PUU = 0x7a5230, KOLL = 0xe8b820, MET = 0x70767c;
  const KUJU = [[-0.4, 4.5], [9, 4.5], [9, 13.3], [-13.1, 13.4], [-13.2, -13.8], [9.2, -13.7], [9.1, -6.7], [-0.3, -6.7]];
  const OX = 144658, OZ = -1290, Y = .5, UX = -2;
  const kamakas = (P, x, y, z, s, a = 0) => { const c = Math.cos(a) * s, d = Math.sin(a) * s, p = [[x - c, z + d], [x - d, z - c], [x + c, z - d], [x + d, z + c]], t = p.map(([i, j]) => [(i + x * 2) / 3, y + s * 1.1, (j + z * 2) / 3]); for (let i = 0; i < 4; i++) { const k = (i + 1) % 4; P.nel(i % 2 ? PK : 0x8a5c34, [p[k][0], y, p[k][1]], [p[i][0], y, p[i][1]], t[i], t[k]); P.nel(i % 2 ? PK : 0x8a5c34, [p[i][0], y, p[i][1]], [p[k][0], y, p[k][1]], t[k], t[i]); } P.nel(PK2, t[3], t[2], t[1], t[0]); P.nel(PK2, t[0], t[1], t[2], t[3]); };
  const vagonett = (P, x, y, z) => { for (const s of [-1, 1]) { for (const d of [-.45, .45]) P.kast(TUME, x + s * .45 - .06, y, z + d - .2, x + s * .45 + .06, y + .4, z + d + .2); } P.kast(MET, x - .55, y + .35, z - .8, x + .55, y + .45, z + .8); for (const s of [-1, 1]) { P.kast(0x8a4a30, x + s * .55 - .06, y + .45, z - .8, x + s * .55 + .06, y + 1.1, z + .8); P.kast(0x8a4a30, x - .55, y + .45, z + s * .8 - .06, x + .55, y + 1.1, z + s * .8 + .06); } for (let i = 0; i < 6; i++) kamakas(P, x - .25 + (i % 2) * .5, y + .8 + (i > 3 ? .15 : 0), z - .45 + (i % 3) * .45, .28, i); };
  const kere = (K, P, lahe) => {
    seinad(KUJU, (a, b, L, an, at) => {
      P.nel(SEIN, [a[0], -2, a[1]], [b[0], -2, b[1]], [b[0], 4.6, b[1]], [a[0], 4.6, a[1]]);
      const m = at(L / 2); P.lapp(TELL, m[0], -2, m[1], an, L + .1, 3.1, .05); P.lapp(TUME, m[0], 4.1, m[1], an, L + .5, .7, .25);
      if (!lahe) return;
      for (let i = 0, n = Math.floor(L / 2.9); i < n; i++) { const [x, z] = at(L / 2 + (i - (n - 1) / 2) * 2.9); if (Math.abs(x - UX) < 2.2 && z > 13) continue; P.lapp(VA, x, 1.55, z, an, 1.9, 1.85, .07); P.lapp(KL, x, 1.65, z, an, 1.65, 1.65, .1); P.lapp(VA, x, 1.65, z, an, .08, 1.65, .12); }
    });
    P.lagi(TUME, KUJU, 4.75);
  };
  Koht({
    id: 'kohtlajarve_muuseum', nimi: 'Põlevkivimuuseum', x: OX, z: OZ, a: 2.13, r: 30, etak: [291667], takso: [144638, -1322, 0],
    valis(K) {
      const P = Pliiats(K), G = () => K.G, o = K.o, maa = (x, z) => World.ground(...K.linna(x, z)) - K.raam.y; kere(K, P, 1);
      seinad(KUJU, (a, b) => taka(K, a, b, -2, 5, .15));
      const g = maa(UX, 15.5), n = Math.max(1, Math.ceil(Math.abs(Y - g) / .16)), h = (Y - g) / n;
      P.kast(0xaaa090, UX - 2, -2, 13.4, UX + 2, Y, 15); for (let i = 1; i <= n; i++) P.kast(0x968c7c, UX - 2, -2, 15 + (i - 1) * .35, UX + 2, Y - i * h, 15 + i * .35);
      K.pind(UX - 2, 13.3, UX + 2, 15, Y); K.pind(UX - 2, 15, UX + 2, 15.3 + n * .35, (x, z) => Y - Math.min(n, Math.ceil((z - 15) / .35)) * h);
      P.lapp(VA, UX, Y, 13.4, 0, 2.4, 2.8, .06); P.lapp(PUU, UX, Y, 13.4, 0, 2, 2.6, .1); P.lapp(KL, UX - .5, Y + 1.2, 13.4, 0, .6, 1.1, .12); P.lapp(KL, UX + .5, Y + 1.2, 13.4, 0, .6, 1.1, .12);
      P.kast(TUME, UX - 2.2, Y + 3, 13.3, UX + 2.2, Y + 3.2, 15.2); for (const s of [-1.9, 1.9]) P.kast(MET, UX + s - .06, Y, 14.9, UX + s + .06, Y + 3, 15.02);
      silt(K, 'PÕLEVKIVIMUUSEUM', UX - 1, Y + 3.7, 13.68, 0, 8, .8, '#2e2c2a', '#f0c860'); silt(K, 'kivi mis põleb', UX + 5.6, Y + 2, 13.55, 0, 2.6, .7, '#8a5c34', '#fff');
      const yv = maa(-9.5, 17); for (const s of [-.45, .45]) P.kast(TUME, -12.5, yv - .1, 17 + s - .05, -6, yv + .08, 17 + s + .05); for (let i = 0; i < 9; i++) P.kast(PUU, -12.3 + i * .75, yv - .2, 16.3, -12.05 + i * .75, yv + .03, 17.7);
      P.lopp(); const V = new T.Group(), Q = Pliiats({ mat: K.mat, mesh: (geo, m) => K.mesh(geo, m, 0, 0, 0, V) }); vagonett(Q, 0, 0, 0); Q.lopp(); V.rotation.y = H2; V.position.set(-9.5, yv + .08, 17); K.g.add(V); K.lahti(V);
      const R = Pliiats(K); let x = 6, z = 17, y = maa(x, z);
      for (const s of [-.6, .6]) R.kast(TUME, x - 1.3, y, z + s - .2, x + 1.3, y + .45, z + s + .2); R.kast(KOLL, x - 1, y + .45, z - .55, x + 1, y + 1.3, z + .55); R.kast(KL, x + .3, y + 1.3, z - .4, x + .9, y + 1.9, z + .4); for (let i = 0; i < 5; i++) R.kast(KOLL, x - 1.2 - i * .35, y + 1.1 + i * .16, z - .12, x - .8 - i * .35, y + 1.34 + i * .16, z + .12); R.toru(MET, x - 2.6, y + .3, z, .02, .12, 1.6, 6); K.takista(x - 2.8, y - 1, z - .8, x + 1.4, y + 2, z + .8);
      x = 2.5; z = 16.6; y = maa(x, z); kamakas(R, x, y - .1, z, .8, .5); kamakas(R, x + 1, y - .1, z + .6, .45, 1.3); K.ring(x + .3, z + .2, 1.1);
      R.toru(TUME, -5.5, maa(-5.5, 15), 15, .08, .06, 2.4, 6); R.toru(K.mat(0xfff0b0, { emissive: 0x8a7020 }), -5.5, maa(-5.5, 15) + 2.4, 15, .2, .2, .35, 8); R.toru(TUME, -5.5, maa(-5.5, 15) + 2.75, 15, .28, .02, .2, 8); K.ring(-5.5, 15, .15);
      R.lopp(); K.takista(-12.5, yv - 1, 16.2, -8.4, yv + 1.3, 17.8);
      K.uks(UX, 13.55, 0, { to: 'saal', label: 'Astu muuseumi', y: Y, w: 2 });
      K.tegu({ id: 'vagonett', x: -7.6, z: 18.3, y: yv, r: 1.6, label: 'Lükka vagonetti', fn: () => { const g = G(); if (o.lykkab) return; o.lykkab = 1; g.fx('clank'); g.say(g.P, K.pick(['ÄHH', 'raske kurat', 'liigub! natuke']), 2); let t = 0; K.tick(dt => { if (t > 3) return; t += dt; V.position.x = -9.5 - Math.sin(Math.min(PI, t * PI / 3)) * 1.3; if (t > 3) o.lykkab = 0; }); if (!o.vag) { o.vag = 1; g.add(60, 'lükkasid vagonetti'); } } }); o.lykkab = 0;
      K.tegu({ id: 'kivi', x: 3, z: 18.2, y: maa(3, 18.2), r: 1.5, label: 'Nuusuta kivi', fn: () => { const g = G(); g.say(g.P, K.pick(['lõhnab nagu garaaž', 'pruun ja rasvane', 'see soojendab terve riigi']), 2.4); } });
    },
    sees: {
      saal: { h: 3.9, valgus: { taevas: 0xf6f0e4, maa: 0x786c5c }, tee(K) {
        const P = Pliiats(K), G = () => K.G, o = K.o, say = (w, t) => G().say(w, t, 2.6), tegu = (id, x, z, label, fn, r = 1.5) => K.tegu({ id, x, z, y: Y, r, label, fn });
        const R = [[-12.9, -1], [-.6, -1], [-.6, 4.8], [8.7, 4.8], [8.7, 13.1], [-12.9, 13.1]], h = 3.9;
        K.pind(-12.9, -1, -.6, 13.1, Y); K.pind(-.6, 4.8, 8.7, 13.1, Y);
        P.lagi(0x8a7458, R, Y); for (const f of [[[-12.9, -1], [-.6, 13.1]], [[-.6, 4.8], [8.7, 13.1]]]) K.box(f[0][0], Y + h, f[0][1], f[1][0], Y + h + .2, f[1][1], K.mat(VA), false);
        for (let i = 0; i < R.length; i++) { const a = R[i], b = R[(i + 1) % R.length]; K.box(Math.min(a[0], b[0]) - .1, Y - .2, Math.min(a[1], b[1]) - .1, Math.max(a[0], b[0]) + .1, Y + h, Math.max(a[1], b[1]) + .1, K.mat(0xd8cfb8)); }
        K.uks(UX, 12.9, PI, { to: null, label: 'Mine välja', y: Y, w: 2 }); K.uks(-7, -.8, 0, { to: 'stoll', label: 'Mine stolli', y: Y, w: 1.8 });
        P.lapp(TUME, -7, Y, -.9, 0, 2.4, 2.9, .04); for (const s of [-1.3, 1.3]) P.kast(PUU, -7 + s - .12, Y, -.9, -7 + s + .12, Y + 3, -.7); P.kast(PUU, -8.5, Y + 2.9, -.9, -5.5, Y + 3.2, -.7); silt(K, 'stoll', -7, Y + 3.5, -.85, 0, 1.6, .45, '#3a2a1a', '#f0c860');
        const vitriin = (x, z, fn) => { P.kast(PUU, x - .9, Y, z - .5, x + .9, Y + .9, z + .5); P.kast(0x1c3a2a, x - .85, Y + .9, z - .45, x + .85, Y + .93, z + .45); fn(); P.kast(0xbcd8e4, x - .9, Y + 1.5, z - .5, x + .9, Y + 1.53, z + .5); for (const i of [-.88, .88]) for (const j of [-.48, .48]) P.kast(MET, x + i - .02, Y + .9, z + j - .02, x + i + .02, Y + 1.5, z + j + .02); K.takista(x - .9, Y, z - .5, x + .9, Y + 1.6, z + .5); };
        vitriin(-9.5, 3, () => { for (let i = 0; i < 5; i++) kamakas(P, -10.1 + i * .3, Y + .93, 3 + (i % 2) * .2 - .1, .11, i); });
        vitriin(-4, 3, () => { P.toru(KOLL, -4.4, Y + .93, 3, .22, .2, .2, 10); P.toru(MET, -4.4, Y + 1.13, 3, .06, .06, .1, 6); P.kast(TUME, -3.8, Y + .93, 2.85, -3.3, Y + 1.05, 3.15); P.kast(MET, -3.3, Y + .93, 2.97, -3, Y + 1, 3.03); });
        vitriin(-9.5, 8, () => { for (let i = 0; i < 4; i++) P.toru([0x1a1410, 0x5a3418, 0xb4783c, 0xd8b060][i], -10 + i * .34, Y + .93, 8, .1, .06, .35, 7); });
        P.toru(0x9a968c, 4.5, Y + .8, 9, 1.3, .1, .9, 12); P.kast(PUU, 3, Y, 7.8, 7.4, Y + .8, 10.2); P.kast(SEIN, 6, Y + .8, 8.4, 7, Y + 1.15, 9.2); for (const x of [6.2, 6.7]) P.toru(TELL, x, Y + 1.15, 9.4, .08, .06, .8, 7); K.takista(3, Y, 7.8, 7.4, Y + 1.8, 10.2);
        const lx = -3, lz = 8.5; P.kast(MET, lx - .9, Y + .82, lz - .5, lx + .9, Y + .9, lz + .5); for (const i of [-.8, .8]) P.kast(TUME, lx + i - .05, Y, lz - .4, lx + i + .05, Y + .82, lz + .4); P.toru(TUME, lx, Y + .9, lz, .3, .34, .12, 8); kamakas(P, lx, Y + 1.02, lz, .18, .7); K.takista(lx - .9, Y, lz - .5, lx + .9, Y + 1.4, lz + .5);
        const leek = new T.Group(); for (const [c, r, hh, dx] of [[0xff8a20, .16, .5, 0], [0xffd040, .09, .34, .03], [0xff5a10, .08, .3, -.09]]) { const m = new T.Mesh(new T.ConeGeometry(r, hh, 7), new T.MeshBasicMaterial({ color: c })); m.position.set(dx, hh / 2, 0); leek.add(m); } leek.position.set(lx, Y + 1.14, lz); leek.visible = false; K.g.add(leek); K.lahti(leek);
        let poleb = 0; K.tick((dt, t) => { poleb = Math.max(0, poleb - dt); leek.visible = poleb > 0; if (poleb) leek.scale.y = 1 + Math.sin(t * 6) * .15; });
        silt(K, 'kukersiit: 450 miljonit aastat', -12.75, Y + 2.3, 6, H2, 5, .6, '#f2eee4', '#3a2a1a'); silt(K, 'ära söö eksponaate', 8.55, Y + 2.3, 9, -H2, 3.4, .55, '#a8322a', '#fff');
        P.kaar(0x2a2a30, -12.8, Y + .9, 10.5, H2, 1.2, 1.9, .03); P.kaar(KOLL, -12.8, Y + 2.2, 10.5, H2, .7, .6, .06); P.lapp(0xd8a888, -12.8, Y + 1.7, 10.5, H2, .45, .5, .07);
        const giid = K.inimene({ x: 1.6, z: 9.5, y: Y, a: -H2, nimi: 'giid Valentina', pose: 'seisab', jutt: ['see kivi põleb, päriselt', 'eestlane kütab kiviga', 'mägi õues pole loodus, see on tuhk', 'õli tuleb kivist, mitte kauplusest', 'klaasi ei toetu'], look: { top: 0x6a2a3a, hair: 0x9a8a7a, age: 58, female: 1, glasses: 1 } });
        K.inimene({ x: -6, z: 6, y: Y, a: -2.4, nimi: 'külastaja Tõnu', pose: 'seisab', jutt: ['mu isa töötas all, 30 aastat', 'see lamp oli raskem', 'kivi lõhn viib koju'], look: { top: 0x4a5a3a, hair: 0x8a8a8a, age: 67 } });
        tegu('poleta', lx, lz + 1, 'Süüta põlevkivi', () => { const g = G(); poleb = 12; heli(K, 'sammud'); say(giid, K.pick(['näed, kivi põleb', 'nüüd usud v', 'tahmab veidi, on normaalne'])); if (!o.poles) { o.poles = 1; g.add(150, 'panid kivi põlema'); hiljem(K, 2.4, () => say(g.P, 'kivi. põleb. MA NÄEN')); } });
        tegu('kamakas', -9.5, 4, 'Uuri kive', () => say(G().P, K.pick(['seal on fossiil. tigu', 'näeb välja nagu vana juust', 'igaühel oma number'])));
        tegu('lamp', -4, 4, 'Uuri kaevurilampi', () => say(G().P, K.pick(['kiiver nagu uus', 'lamp kaalub korraliku kala', 'sellega läks pime heledaks'])));
        tegu('oli', -9.5, 9, 'Nuusuta õlipudelit', () => { say(G().P, K.pick(['öäk. tõrv', 'see pole siider', 'pea käib ringi'])); });
        tegu('magi', 2.4, 9, 'Vaata maketti', () => say(G().P, K.pick(['mägi nagu päris', 'korstnad ei suitse, hea', 'kus siin baar on'])));
        P.lopp(); K.valgus(-7, Y + 3.3, 5, 0xfff2dc, 8, 13); K.valgus(3, Y + 3.3, 9, 0xfff2dc, 7, 12);
      } },
      stoll: { h: 3, valgus: { taevas: 0x8a8074, maa: 0x2a2420 }, tee(K) {
        const P = Pliiats(K), G = () => K.G, o = K.o, say = (w, t) => G().say(w, t, 2.6), tegu = (id, x, z, label, fn, r = 1.5) => K.tegu({ id, x, z, y: Y, r, label, fn });
        const x0 = -12.9, x1 = -.6, z0 = -13.4, z1 = -1.2, h = 3;
        K.pind(x0, z0, x1, z1, Y); K.box(x0, Y - .2, z0, x1, Y, z1, K.mat(0x4a3c30), false); K.box(x0, Y + h, z0, x1, Y + h + .2, z1, K.mat(0x5a4838), false);
        for (const [a, b, c, d] of [[x0 - .2, z0, x0, z1], [x1, z0, x1 + .2, z1], [x0, z0 - .2, x1, z0], [x0, z1, x1, z1 + .2]]) K.box(a, Y - .2, b, c, Y + h, d, K.mat(0x7a6450));
        for (const [x, z, a, L] of [[x0 + .01, -7.3, H2, 12.2], [x1 - .01, -7.3, -H2, 12.2], [-6.75, z0 + .01, 0, 12.3]]) { for (const [y, hh, c] of [[.5, .5, PK], [1.3, .25, PK2], [1.9, .6, PK]]) P.lapp(c, x, Y + y, z, a, L, hh, .02); }
        for (let i = 0; i < 4; i++) { const z = -3.6 - i * 2.8; for (const x of [-9.6, -3.9]) { P.toru(PUU, x, Y, z, .16, .14, h - .25, 7); K.ring(x, z, .2, Y, Y + 2); } P.kast(PUU, x0, Y + h - .28, z - .12, x1, Y + h - .02, z + .12); P.toru(K.mat(0xfff0b0, { emissive: 0x8a7020 }), -6.75, Y + h - .5, z, .1, .1, .2, 8); }
        for (const s of [-.45, .45]) P.kast(TUME, -8 + s - .04, Y, z0 + .2, -8 + s + .04, Y + .07, -2.6); vagonett(P, -8, Y + .07, -9); K.takista(-8.7, Y, -9.9, -7.3, Y + 1.3, -8.1);
        for (let i = 0; i < 14; i++) kamakas(P, -2.6 + (i % 4) * .45, Y + (i > 9 ? .35 : 0), -12.6 + (i % 3) * .5, .34, i * 2); K.takista(-3, Y, -13.3, -.7, Y + 1.2, -11.2);
        K.asi('pink', -11.8, -6, H2, { y: Y }); K.iste(-11.8, -6, H2, { h: .45, y: Y });
        const juhan = K.inimene({ x: -5.2, z: -11.6, y: Y, a: .3, nimi: 'vana kaevur Mihhail', pose: 'seisab', jutt: ['all on alati kaheksa kraadi', 'lagi koputab, siis jookse', 'pausil sõime võileiba pimedas', 'rott oli meie äratuskell', 'see on näidisstoll, ära kaeva'], look: { top: 0x3a3a30, hair: 0xb0b0b0, age: 72 } });
        tegu('kirka', -2, -10.4, 'Löö kirkaga', () => { const g = G(), n = o.kirka = (o.kirka || 0) + 1; g.fx('clank'); say(g.P, K.pick(['KÕKS', 'ÄHH', 'kivi võitis'])); if (n == 5) { g.add(120, 'kaevasid vagonetitäie'); say(juhan, 'normi täitsid. peaaegu'); } });
        tegu('koputa', -7, -12.4, 'Koputa lage', () => say(juhan, K.pick(['kõlab hästi, jää', 'kolks. kõik on korras', 'nii õpetati, tubli'])));
        tegu('voileib', -11.2, -7, 'Küsi võileiba', () => { const g = G(); if (o.leib) return say(juhan, 'teine on minu'); o.leib = 1; g.fx('gulp'); say(juhan, 'sprott. kaevuri kaaviar'); g.add(50, 'sõid stollis võileiba'); });
        K.uks(-7, -1.4, PI, { to: 'saal', label: 'Muuseumisse', y: Y, w: 1.8 }); P.lapp(0xd8cfb8, -7, Y, -1.22, PI, 2, 2.6, .02);
        P.lopp(); K.valgus(-6.75, Y + 2.4, -4, 0xffd890, 7, 9); K.valgus(-6.75, Y + 2.4, -10.5, 0xffd890, 7, 9);
      } }
    }, tapp: []
  });
}
