// Pühajärve spaa (Otepää): pikk valge viiekorruseline puhkekodu järve kaldal, punane katus, ümar klaastorn; fuajee, basseinid, saun, restoran ja tornikohvik. Raam: hoone keskosa, +z lõunasse järve poole.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, X0 = 103440, Z0 = 151380, H = 16;
  const maa = (x, z) => World.ground(X0 + x, Z0 + z) - World.ground(X0, Z0);
  const P = [[19.5, -7.5], [62, -5], [61, 10.8], [41, 9.5], [33, 9], [16.5, 8.3], [16.8, 4.8], [3.8, 4], [5.3, -26.5], [-1.5, -27.2], [-1.5, -24.5], [-36, -26], [-36, -28.5], [-39, -28.7], [-39, -26.5], [-47.2, -27], [-50.5, 51], [-64.5, 50.5], [-60.5, -39.5], [-50.7, -39], [-50.5, -40.5], [-43.5, -40], [-43.2, -45.2], [5.3, -41.5], [5, -38.7], [20.5, -38.2]];
  const VA = 0xf2f0e8, KA = 0xa8452f, KL = 0x6fa8c8, HA = 0x9aa0a6, MU = 0x26282c, PU = 0x9a6a3a, SI = 0x2a6fb0, KO = 0xe8c030, RO = 0x3f7a4a;
  const TX = 37.2, TZ = 14.5;
  const hoone = (K, taie, lahti) => {
    const aken = K.tex(128, 128, g => { g.fillStyle = '#f2f0e8'; g.fillRect(0, 0, 128, 128); g.fillStyle = '#d8d4c8'; g.fillRect(0, 118, 128, 10); g.fillStyle = '#ffffff'; g.fillRect(30, 22, 68, 82); g.fillStyle = '#3f5d74'; g.fillRect(36, 28, 56, 70); g.fillStyle = '#9cc0d6'; g.fillRect(36, 28, 56, 22); g.fillStyle = '#ffffff'; g.fillRect(62, 28, 4, 70); g.fillRect(36, 50, 56, 4); });
    aken.map.wrapS = aken.map.wrapT = T.RepeatWrapping;
    const q = [], uv = [], so = [];
    for (let i = 0; i < P.length; i++) {
      const [ax, az] = P[i], [bx, bz] = P[(i + 1) % P.length], L = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.round(L / 3)), g0 = Math.min(maa(ax, az), maa(bx, bz)) - .5, y0 = Math.max(maa(ax, az), maa(bx, bz), 0) + .2;
      const nel = (A, u, y1, y2, v1, v2) => { const a = [ax, y1, az], b = [bx, y1, bz], c = [bx, y2, bz], d = [ax, y2, az]; A.push(...a, ...b, ...c, ...a, ...c, ...d, ...a, ...c, ...b, ...a, ...d, ...c); u?.push(0, v1, n, v1, n, v2, 0, v1, n, v2, 0, v2, 0, v1, n, v2, n, v1, 0, v1, 0, v2, n, v2); };
      nel(q, uv, y0, H, 0, 5); nel(so, null, g0, y0);
      if (taie) K.kastR((ax + bx) / 2, (az + bz) / 2, Math.atan2(-(bz - az), bx - ax), L / 2, .2, g0, H, null);
    }
    for (const [A, u, m] of [[q, uv, aken], [so, null, K.mat(0x8d8a82)]]) { const G = new T.BufferGeometry(); G.setAttribute('position', new T.Float32BufferAttribute(A, 3)); if (u) G.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); G.computeVertexNormals(); K.mesh(G, m); }
    const katus = (x0, z0, x1, z1, h = 3.6) => {
      const w = x1 - x0, d = z1 - z0, pikk = w >= d, s = Math.min(w, d) / 2, a = [x0, H, z0], b = [x1, H, z0], c = [x1, H, z1], e = [x0, H, z1], r = pikk ? [x0 + s, H + h, (z0 + z1) / 2] : [(x0 + x1) / 2, H + h, z0 + s], t = pikk ? [x1 - s, H + h, (z0 + z1) / 2] : [(x0 + x1) / 2, H + h, z1 - s];
      const p = pikk ? [e, c, t, e, t, r, b, a, r, b, r, t, a, e, r, c, b, t] : [c, b, r, c, r, t, a, e, t, a, t, r, b, a, r, e, c, t];
      const G = new T.BufferGeometry(); G.setAttribute('position', new T.Float32BufferAttribute(p.flat(), 3)); G.computeVertexNormals(); K.mesh(G, K.mat(KA, { side: T.DoubleSide }));
      K.box(x0, H - .35, z0, x1, H, z1, K.mat(VA), false);
    };
    katus(-64.5, -40, -47, 51); katus(-50.5, -45.2, 5.3, -26); katus(3.8, -39, 20.5, 8.5); katus(16.5, -7.5, 62, 10.5);
    const top = lahti ? 19 : 21.8;
    K.mesh(K.cyl(4.2, 4.2, top + .6, 14), K.mat(KL), TX, (top - .6) / 2, TZ);
    for (let y = 3.2; y <= top; y += 3.2) K.mesh(K.cyl(4.35, 4.35, .3, 14), K.mat(VA), TX, Math.min(y, top - .2), TZ);
    for (let i = 0; i < 10; i++) { const a = (i + .5) * PI / 5; K.box(TX + Math.sin(a) * 4.2 - .08, -.5, TZ + Math.cos(a) * 4.2 - .08, TX + Math.sin(a) * 4.2 + .08, 22.4, TZ + Math.cos(a) * 4.2 + .08, K.mat(VA), false); }
    K.mesh(new T.ConeGeometry(4.9, 2.4, 14), K.mat(0x4a5560), TX, 23.6, TZ);
    if (taie) K.ring(TX, TZ, 4.3, -2, 22);
  };
  const tuba = (tee, h = 3.4, valis) => ({ h, valis, auk: valis ? false : undefined, valgus: { taevas: 0xfff4e0, maa: 0xb0a898 }, tee });
  const karp = (K, x0, z0, x1, z1, porand, sein, h = 3.4) => {
    const b = (a, y0, c, d, y1, e, col, s) => K.box(a, y0, c, d, y1, e, K.mat(col), s);
    b(x0, -.2, z0, x1, 0, z1, porand, false); b(x0, h, z0, x1, h + .1, z1, 0xf6f4ee, false);
    b(x0 - .15, 0, z0 - .15, x1 + .15, h, z0, sein); b(x0 - .15, 0, z1, x1 + .15, h, z1 + .15, sein); b(x0 - .15, 0, z0, x0, h, z1, sein); b(x1, 0, z0, x1 + .15, h, z1, sein);
    K.pind(x0, z0, x1, z1, 0); return b;
  };
  const uks = (K, x, z, a, to, label) => { const s = Math.sin(a), c = Math.cos(a), dx = -s * .33, dz = -c * .33; K.uks(x, z, a, { to, label, w: 1.2 }); K.kastR(x + dx * .9, z + dz * .9, a, .65, .03, 0, 2.3, K.mat(PU), false); K.kastR(x + dx * .75, z + dz * .75, a, .07, .03, 1, 1.15, K.mat(KO), false); };
  const lamp = (K, x, z, y = 3.25) => { K.mesh(K.cyl(.35, .35, .08, 10), new T.MeshBasicMaterial({ color: 0xfff2c8 }), x, y, z); K.valgus(x, y - .3, z, 0xffe8c0, 7, 11); };
  Koht({
    id: 'puhajarve_spa', nimi: 'Pühajärve spaa', x: X0, z: Z0, a: 0, r: 85, kaugus: 420, etak: [648558], takso: [103424, 151332.5, 1.57],
    valis(K) {
      const g = () => K.G, o = K.o, b = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), s);
      hoone(K, 1);
      const z = -43.4, x = -19, y = maa(x, z - 1);
      for (const s of [-4, 4]) for (const d of [-2.6, -.6]) { const yy = maa(x + s, z + d); K.mesh(K.cyl(.22, .26, 3.8 - yy, 8), K.mat(VA), x + s, (3.8 + yy) / 2, z + d); K.ring(x + s, z + d, .28, yy - 1, 3.8); }
      b(x - 5, 3.8, z - 3.2, x + 5, 4.5, z + .3, VA); b(x - 1.3, y - .3, z - .1, x + 1.3, y + 2.6, z, 0x3f5d74); b(x - .04, y, z - .14, x + .04, y + 2.6, z - .1, VA);
      { const s = K.silt('PÜHAJÄRVE SPAA', 9, 1, { bg: '#1d3557' }); s.position.set(x, 5.1, z - 3.2); s.rotation.y = PI; const t = K.silt('PÜHAJÄRVE SPAA', 14, 1.6, { bg: '#1d3557' }); t.position.set(-20, H - .9, -25.2); }
      K.uks(x, z - .7, PI, { to: 'fuajee', label: 'Astu spaasse', w: 2.4, y });
      for (const s of [-6.5, 6.5]) { const yy = maa(x + s, z - 1.4); b(x + s - .5, yy - .3, z - 1.9, x + s + .5, yy + .5, z - .9, HA, true); K.mesh(K.sph(.55, 8, 6), K.mat(RO), x + s, yy + .9, z - 1.4); }
      const u = K.inimene({ x: x + 3, z: z - 2, y: maa(x + 3, z - 2), a: PI, nimi: 'uksehoidja Mart', jutt: ['tere tulemast, jalad puhtaks', 'bassein on soe, meie ka', 'Opel parkige taha, palun', 'hommikusöök lõpeb kümnest'], look: { top: 0x1d3557, hair: 0x6a4a2a, age: 34 } });
      for (const [px, pz, a] of [[-30, 14, 0], [-22, 14, 0], [-14, 14, 0]]) { const py = maa(px, pz); K.asi('pink', px, pz, a, { y: py }); K.iste(px, pz, a, { h: .45, y: py }); }
      { const px = -6, pz = 16, py = maa(px, pz); K.mesh(K.cyl(.05, .05, 2.6, 6), K.mat(VA), px, py + 1.3, pz); K.mesh(new T.ConeGeometry(1.6, .6, 10), K.mat(KA), px, py + 2.8, pz);
        K.tegu({ id: 'jarv', x: px, z: pz + 1.6, y: py, r: 1.6, label: 'Vaata järve', fn: () => { g().say(g().P, K.pick(['järv on sile nagu peegel', 'keegi aerutab seal', 'saun, järv, saun. plaan', 'Pühajärv puhastab, räägitakse']), 2.4); if (!o.jarv) { o.jarv = 1; g().add(30, 'vaatasid Pühajärve spaa murult'); } } }); }
    },
    kauge(K) {
      for (const [x0, z0, x1, z1] of [[-64.5, -40, -47, 51], [-50.5, -45.2, 5.3, -26], [3.8, -39, 20.5, 8.5], [16.5, -7.5, 62, 10.5]]) { K.box(x0, -1, z0, x1, H, z1, K.mat(VA), false); K.box(x0 + 2, H, z0 + 2, x1 - 2, H + 2.5, z1 - 2, K.mat(KA), false); }
      K.mesh(K.cyl(4.2, 4.2, 23, 10), K.mat(KL), TX, 11, TZ); K.mesh(new T.ConeGeometry(4.9, 2.4, 10), K.mat(0x4a5560), TX, 23.6, TZ);
    },
    sees: {
      fuajee: tuba(K => {
        const g = () => K.G, o = K.o, b = karp(K, -28, -40, -10, -30, 0xc8b898, 0xe8e2d4);
        K.uks(-19, -40, 0, { to: null, label: 'Mine õue', w: 2.2 }); b(-20.2, 0, -40, -17.8, 2.5, -39.96, 0x3f5d74);
        uks(K, -28, -35, H2, 'bassein', 'Mine basseini'); uks(K, -10, -35, -H2, 'restoran', 'Mine restorani'); uks(K, -15, -30, PI, 'torn', 'Sõida torni');
        for (const [t, x, z, a] of [['BASSEIN JA SAUN', -27.9, -35, H2], ['RESTORAN', -10.1, -35, -H2], ['TORNIKOHVIK', -15, -30.1, PI]]) { const s = K.silt(t, 2.4, .45, { bg: '#1d3557' }); s.position.set(x, 2.75, z); s.rotation.y = a; }
        b(-25, 0, -32.2, -20, 1.1, -31.4, PU, true); b(-25.1, 1.1, -32.3, -19.9, 1.16, -31.3, 0x4a3424); b(-24, 1.16, -32, -23.4, 1.55, -31.9, MU);
        const a = K.inimene({ x: -22.5, z: -30.8, a: PI, nimi: 'administraator Piret', jutt: ['tere, broneering on nimele v', 'hommikumantel on laenuks, mitte koju', 'saun on kahest üheksani', 'toad on täis, vann vaba', 'ei, õlut basseini ei vii'], look: { top: 0x1d3557, hair: 0xd8b060, age: 29, female: 1 } });
        K.tegu({ id: 'kell', x: -22.5, z: -33.2, r: 1.3, label: 'Helista kellukest', fn: () => { g().say(g().P, 'PLINN PLINN', 1.2); g().hiljem(1.2, () => g().say(a, ['ma seisan siinsamas', 'kuulsin juba', 'veel korra ja lähen lõunale'][(o.kell = (o.kell || 0) + 1) % 3], 2.4)); } });
        K.tegu({ id: 'mantel', x: -26.5, z: -38, r: 1.3, label: 'Proovi hommikumantlit', fn: () => { g().say(g().P, K.pick(['nagu kuningas', 'liiga väike. kelle oma see on', 'ma ei võta seda enam seljast']), 2.4); if (!o.mantel) { o.mantel = 1; g().add(30, 'kandsid spaa mantlit'); } } });
        for (const x of [-27.4, -26.6]) b(x - .25, .7, -39.9, x + .25, 1.9, -39.75, 0xf8f8f4);
        for (const [x, z, a2] of [[-13, -38.6, 0], [-11.3, -38.6, 0]]) { K.asi('tugitool', x, z, a2); K.iste(x, z, a2, { h: .42 }); }
        K.asi('lill', -26, -30.8, 0); K.asi('lill', -11, -30.8, 0); K.asi('vaip', -19, -37, 0);
        lamp(K, -23, -35); lamp(K, -15, -35);
      }),
      bassein: tuba(K => {
        const g = () => K.G, o = K.o, x0 = -44, x1 = -28, b = karp(K, x0, -42, x1, -28, 0xd8e4e8, 0xcfe0e4);
        uks(K, x1, -35, -H2, 'fuajee', 'Mine fuajeesse'); uks(K, x0, -31, H2, 'saun', 'Mine sauna');
        b(-42, 0, -41, -33, .06, -36, 0x3aa8d0); for (const [a, c, d, e] of [[-42.3, -41.3, -32.7, -41], [-42.3, -36, -32.7, -35.7], [-42.3, -41, -42, -36], [-33, -41, -32.7, -36]]) b(a, 0, c, d, .25, e, 0xffffff, true);
        for (let x = -40; x < -34; x += 2) b(x - .03, .07, -41, x + .03, .08, -36, 0xe8f4f8);
        const pall = K.mesh(K.sph(.3, 10, 8), K.mat(KA), -37, .3, -38.5); K.lahti(pall); K.tick((dt, t) => { pall.position.x = -37.5 + Math.sin(t * .4) * 3; pall.position.y = .3 + Math.sin(t * 2) * .05; });
        K.tegu({ id: 'uju', x: -37.5, z: -34.6, r: 1.6, label: 'Uju pikkus', on: () => !g().P.sc, fn: () => { const G = g(), [ox, oz] = K.linna(-37.5, -34.6); let t0 = null; const s = { x: 0, y: K.raam.y - .35, z: 0, face: 0, cam: [0, .7, 4.5], out: [ox, K.raam.y, oz, PI], pose: (m, t) => { t0 ??= t; const u = t - t0, x = -41 + Math.min(u, 7) * 1.1, [X, Z] = K.linna(x, -38.5); s.x = X; s.z = Z; s.face = K.raam.a + H2; m.body.rotation.x = H2 - .15; m.body.position.y = .25; for (const [a, i] of [[m.armL, 0], [m.armR, PI]]) a.rotation.set(-1.6 + Math.sin(t * 5 + i) * 1.6, 0, 0); m.legL.rotation.x = Math.sin(t * 9) * .35; m.legR.rotation.x = -Math.sin(t * 9) * .35; if (u > 7 && G.P.sc === s) { G.P.sc = null; G.P.p.set(ox, K.raam.y, oz); G.P.v.set(0, 0, 0); G.say(G.P, K.pick(['MÕNUS', 'nagu kala. paks kala', 'kloor läks ninna']), 2.4); if (!o.ujus) { o.ujus = 1; G.add(80, 'ujusid spaa basseinis'); } } } }; G.P.sc = s; G.say(G.P, 'sulps', 1.2); } });
        K.tegu({ id: 'valja', sc: 1, x: -37, z: -38, r: 12, label: 'Roni välja', fn: () => { const G = g(), s = G.P.sc; if (!s) return; G.P.sc = null; G.P.p.set(...s.out.slice(0, 3)); G.P.v.set(0, 0, 0); } });
        K.mesh(K.cyl(1.5, 1.6, .6, 14), K.mat(0xffffff), -30.8, .3, -30.8); K.mesh(K.cyl(1.3, 1.3, .06, 14), K.mat(0x6ac8d8), -30.8, .6, -30.8); K.ring(-30.8, -30.8, 1.6, 0, 1);
        const mull = [0, 1, 2, 3, 4, 5, 6].map(() => { const m = K.mesh(K.sph(.07, 6, 4), K.mat(0xffffff), -30.8, .65, -30.8); K.lahti(m); return m; }); K.tick((dt, t) => mull.forEach((m, i) => { m.position.set(-30.8 + Math.sin(i * 2.3 + t) * (.3 + i * .12), .64 + Math.max(0, Math.sin(t * 2.5 + i)) * .12, -30.8 + Math.cos(i * 2.3 + t) * (.3 + i * .12)); }));
        K.tegu({ id: 'mull', x: -33, z: -30.8, r: 1.4, label: 'Ligunda jalgu mullivannis', fn: () => { g().say(g().P, K.pick(['varbad on rõõmsad', 'kes siin mulle teeb, mina v', 'ma jään siia elama']), 2.4); if (!o.mull) { o.mull = 1; g().add(40, 'istusid mullivannis'); } } });
        K.inimene({ x: -31.5, z: -40, a: -.3, nimi: 'vetelvalvur Siim', jutt: ['ei jookse, plaat on märg', 'sukeldumine keelatud, sügavus põlvini', 'käterätt on kaasas v', 'mina ei uju, ma ainult valvan'], look: { top: 0xd8302a, hair: 0x3a2a1a, age: 23 } });
        for (const x of [-42.5, -40.5]) { K.asi('pink', x, -29, PI); K.iste(x, -29, PI, { h: .45 }); }
        for (const x of [-40, -36, -32]) { b(x - 1.2, .9, -42, x + 1.2, 2.8, -41.95, KL); b(x - .04, .9, -41.96, x + .04, 2.8, -41.9, 0xffffff); b(x - 1.3, .84, -42, x + 1.3, .9, -41.85, 0xffffff); }
        for (const [x, c] of [[-39, KA], [-37, KO], [-35, SI]]) { b(x - .4, 0, -30, x + .4, .35, -28.2, 0xf8f8f4, true); b(x - .35, .35, -29.9, x + .35, .4, -28.6, c); b(x - .4, .35, -28.6, x + .4, .7, -28.2, 0xf8f8f4); }
        K.asi('lill', -43, -41, 0); K.asi('lill', -29, -41, 0);
        lamp(K, -40, -35); lamp(K, -32, -35);
      }),
      saun: tuba(K => {
        const g = () => K.G, o = K.o, b = karp(K, -49.5, -36, -44.2, -28, 0x8a6a44, 0xb8864e, 2.6);
        uks(K, -44.2, -31, -H2, 'bassein', 'Mine basseini');
        b(-49.5, 0, -36, -48.3, .5, -30, 0xc89a5e, true); b(-49.5, .5, -36, -48.9, 1.05, -30, 0xc89a5e, true); b(-48.3, 0, -36, -45.5, .5, -35, 0xc89a5e, true);
        K.iste(-48.6, -32, H2, { h: .5 }); K.iste(-46.6, -35.4, 0, { h: .5 });
        b(-45.4, 0, -29.2, -44.4, .9, -28.2, 0x55595e, true); for (let i = 0; i < 9; i++) K.mesh(K.sph(.16, 6, 4), K.mat(0x6a6660), -45.2 + i % 3 * .3, 1, -29 + Math.floor(i / 3) * .3);
        const aur = [0, 1, 2, 3, 4].map(() => { const m = K.mesh(K.sph(.22, 7, 5), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .35 }), -44.9, 1.3, -28.7); K.lahti(m); m.visible = false; return m; }); let a = 0;
        K.tick((dt, t) => { a = Math.max(0, a - dt); aur.forEach((m, i) => { const u = (t * .4 + i / 5) % 1; m.visible = a > 0; m.position.set(-44.9 - u * 1.2, 1.2 + u * 1.2, -28.7 - u * (i - 2) * .3); m.scale.setScalar(.6 + u * 1.6); }); });
        K.tegu({ id: 'leil', x: -45.8, z: -29.6, r: 1.4, label: 'Viska leili', fn: () => { a = 5; const n = o.leil = (o.leil || 0) + 1; g().say(g().P, ['AAH', 'kõrvad põlevad', 'veel üks ja ma sulan', 'vana mees ütles, et vähe'][(n - 1) % 4], 2.2); if (n == 3) g().add(100, 'pidasid kolm leili vastu'); } });
        K.tegu({ id: 'viht', x: -47.4, z: -30, r: 1.3, label: 'Vihtle', fn: () => { g().say(g().P, K.pick(['laks laks', 'selg on punane nagu vähk', 'kask ei andesta']), 2); } });
        K.inimene({ x: -48.7, z: -34, y: 0, a: H2, pose: 'istub', nimi: 'saunaline Endel', jutt: ['uks kinni, soe läheb välja', 'ma istun siin teisipäevast', 'leili visatakse ühe kopsikuga', 'rätik ümber, siin on viisakas koht'], look: { top: 0xe0b090, hair: 0xbbbbbb, age: 68 } });
        lamp(K, -46.8, -32, 2.45);
      }, 2.6),
      restoran: tuba(K => {
        const g = () => K.G, o = K.o, b = karp(K, -10, -40, 4, -30, 0x7a4a34, 0xeadcc4);
        uks(K, -10, -35, H2, 'fuajee', 'Mine fuajeesse');
        for (const x of [-6, -2, 2]) { b(x - 1, 1, -40, x + 1, 2.5, -39.95, KL); b(x - 1.1, .95, -40, x + 1.1, 1, -39.85, 0xffffff); }
        for (const x of [-6, -2]) for (const z of [-37.6, -33]) { K.asi('laud', x, z, 0, { w: 1.3, d: .8 }); K.asi('tool', x - 1.1, z, H2); K.iste(x - 1.1, z, H2, { h: .45 }); K.asi('tool', x + 1.1, z, -H2); K.iste(x + 1.1, z, -H2, { h: .45 }); }
        b(1.2, 0, -37, 2, 1.05, -32, PU, true); b(1.1, 1.05, -37.1, 2.1, 1.11, -31.9, 0x4a3424); for (let i = 0; i < 10; i++) K.mesh(K.cyl(.06, .06, .34, 7), K.mat([RO, PU, VA, KA][i % 4]), 3.8, 1.75, -36.6 + i * .45); b(3.6, 1.5, -37, 4, 1.56, -32, PU);
        const kk = K.inimene({ x: 2.8, z: -34.5, a: -H2, nimi: 'baarman Ott', jutt: ['päeva supp on seljanka', 'õlu tuleb, kui naeratad', 'akendest näeb õuele', 'tipp pole keelatud'], look: { top: 0x222222, hair: 0x5a3a20, age: 31 } });
        const osta = (id, x, z, label, hind, fn) => K.tegu({ id, x, z, r: 1.1, label, fn: () => { if (!g().maksa?.(hind)) return g().say(kk, 'raha otsas, joo vett', 2.2); fn(); } });
        osta('olu', .4, -36, 'Osta õlu (4 €)', 4, () => g().take('beer'));
        osta('viin', .4, -34.5, 'Võta pits (3 €)', 3, () => g().take('vodka'));
        osta('supp', .4, -33, 'Söö seljankat (6 €)', 6, () => { g().fx?.('gulp'); g().say(g().P, K.pick(['hapukoor peal, elu ilus', 'see päästis mu', 'sidruniviil on kaunistus']), 2.4); if (!o.supp) { o.supp = 1; g().add(40, 'sõid spaa seljankat'); } });
        K.inimene({ x: -7.1, z: -33, a: H2, pose: 'istub', nimi: 'kuurortlane Aili', jutt: ['meil on ravipakett, kolmandat päeva', 'mees on saunas, kadunud', 'kook on parem kui massaaž', 'ma tellisin ainult vett. ja kooki'], look: { top: 0x8a3a6a, hair: 0x9a9a9a, age: 71, female: 1 } });
        lamp(K, -6, -35); lamp(K, 0, -35);
      }),
      torn: { h: 3, valis: true, auk: false, valgus: { taevas: 0xfff4e0, maa: 0xb0a898 }, tee(K) {
        const g = () => K.G, o = K.o, Y = 19.2, M = c => K.mat(c);
        hoone(K, 0, 1); K.mesh(K.cyl(4.15, 4.15, .2, 14), M(PU), TX, Y - .08, TZ); K.pind(TX - 3.7, TZ - 3.7, TX + 3.7, TZ + 3.7, Y);
        for (let i = 0; i < 16; i++) { const a = i * PI / 8, x = TX + Math.sin(a) * 3.5, z = TZ + Math.cos(a) * 3.5; K.kastR(x, z, a, .72, .06, Y, Y + 1.05, null); K.kastR(x, z, a, .72, .05, Y + 1, Y + 1.07, M(PU), false); K.kastR(x, z, a, .03, .03, Y, Y + 1, M(HA), false); }
        K.uks(TX, TZ - 3.4, 0, { to: 'fuajee', label: 'Sõida alla', w: 1.2, y: Y });
        K.asi('laud', TX + 1.4, TZ + 1, 0, { y: Y, w: .9, d: .9 }); K.asi('tool', TX + 1.4, TZ + 2, PI, { y: Y }); K.iste(TX + 1.4, TZ + 2, PI, { h: .45, y: Y });
        const k = K.inimene({ x: TX - 2, z: TZ, y: Y, a: H2, nimi: 'kohvikuneiu Kertu', jutt: ['siit näeb kogu järve', 'kook on värske, vaade veel värskem', 'lift on ainus sport täna', 'ära koputa klaasi'], look: { top: 0x3a7a6a, hair: 0x9a4a2a, age: 22, female: 1 } });
        K.tegu({ id: 'vaade', x: TX, z: TZ + 2.8, y: Y, r: 1.2, label: 'Vaata järve', fn: () => { g().say(g().P, K.pick(['järv nagu postkaardil', 'seal on rand ja keegi karjub', 'siit paistab Sõjatamme kant', 'näe, paat']), 2.6); if (!o.torn) { o.torn = 1; g().add(60, 'vaatasid spaa tornist järve'); } } });
        K.tegu({ id: 'kook', x: TX - 1.2, z: TZ - 1, y: Y, r: 1.2, label: 'Söö kooki (4 €)', fn: () => { if (!g().maksa?.(4)) return g().say(k, 'kook ei ole tasuta', 2.2); g().fx?.('gulp'); g().say(g().P, 'mustikakook. võit', 2.2); } });
      } }
    }
  });
}
