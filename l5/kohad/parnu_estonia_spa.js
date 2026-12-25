// Estoonia spaa ja veepark: valge neljakordne spaamaja päris piirjoonel, tänava pool värvilised liutorud; sees veehall basseini, torni ja liutoruga ning saun. Frame: origin hooviukse ees, +z uksest välja, Tammsaare pst jääb -z poole.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, H = 14.6;
  const VA = 0xeeeae0, SI = 0x2f8fb8, VESI = 0x5ac8e0, KO = 0xf0b428, PU = 0xd8483a, RO = 0x52a860, HA = 0x7a8488, PUU = 0xb8884c, TUME = 0x2a3036;
  const OUT = [[17.8, -31.3], [17.8, -25.4], [15.2, -25.5], [14.8, -1.9], [3.2, -2.2], [3.3, 0], [-3.3, 0], [-3.2, -7.1], [-34.9, -7.8], [-35, -.1], [-33.6, -.1], [-33.5, 2.7], [-31.8, 2.7], [-32, 9.6], [-35.4, 9.6], [-35.6, 12.5], [-44.9, 12.2], [-44.2, -40.7], [15.6, -39.7], [15.4, -31.2]];
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    return { kolm, nel, kast(m, x0, y0, z0, x1, y1, z1) { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } } };
  };
  let AK;
  const aknad = K => { if (AK) return AK; AK = K.tex(256, 256, g => { const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }; F('#eeeae0', 0, 0, 256, 256); F('#3f6074', 20, 40, 216, 150); F('#5a8296', 20, 40, 216, 50); F('#eeeae0', 124, 40, 8, 150); F('#2f8fb8', 0, 200, 256, 26); F('#d8d4c8', 0, 250, 256, 6); }); AK.map.wrapS = AK.map.wrapT = T.RepeatWrapping; return AK; };
  const toru = (K, pts, c, r, opts) => { const m = K.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p => new T.Vector3(...p))), 48, r, 8), K.mat(c, opts), 0, 0, 0); K.lahti(m); return m; };
  const kere = (K, P, lahe) => {
    OUT.forEach(([ax, az], i) => { const [bx, bz] = OUT[(i + 1) % OUT.length], L = Math.hypot(bx - ax, bz - az), h = az > -8 && bz > -8 && ax < -30 ? 7.4 : H, n = Math.max(1, Math.round(L / 3.4)), m = lahe ? aknad(K) : VA;
      // the outline is walked so that the outside is on the left
      P.nel(m, [bx, -1, bz], [ax, -1, az], [ax, h, az], [bx, h, bz], [[0, -.27], [n, -.27], [n, h / 3.65], [0, h / 3.65]]); });
    for (const [x0, z0, x1, z1, y] of [[-44.5, -40.4, 15.5, -7.6, H], [-3.2, -8, 15, -2, H], [15, -31.3, 17.8, -25.4, H], [-44.8, -8, -33.5, 12.2, 7.4], [-3.3, -2.2, 3.3, 0, H]]) P.nel(HA, [x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0]);
    P.kast(VA, -28, H, -34, -8, H + 2.4, -16); P.kast(SI, -28.1, H + 1.4, -34.1, -7.9, H + 1.9, -15.9);
  };
  const veepind = (K, x0, z0, x1, z1, y) => { const m = K.mesh(new T.PlaneGeometry(x1 - x0, z1 - z0), K.mat(VESI, { transparent: true, opacity: .6, emissive: 0x12404a }), (x0 + x1) / 2, y, (z0 + z1) / 2); m.rotation.x = -H2; K.lahti(m); return m; };
  const mosaiik = (K, x, y, z, w, h) => { const v = [0xe8b896, 0xd89c7c, 0xf2caa8, 0xc88a6c]; for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) K.box(x - w / 2 + i * w / 4, y + j * h / 3, z, x - w / 2 + (i + 1) * w / 4, y + (j + 1) * h / 3, z + .05, K.mat(v[(i * 3 + j * 5) % 4]), false); };
  Koht({
    id: 'parnu_estonia_spa', nimi: 'Estoonia spaa ja veepark', x: -12628.1, z: 117084.5, a: 2.6704, r: 55, kaugus: 450, etak: [88346], takso: [-12632.5, 117079, -1.6],
    valis(K) {
      const P = Pliiats(K), G = () => K.G, o = K.o;
      kere(K, P, 1);
      for (const [x0, z0, x1, z1] of [[-44.5, -40.2, 15.3, -7.8], [-3.2, -8, 14.8, -2.1], [14.8, -31.3, 17.8, -25.4], [-44.8, -8, -35.2, 12.2], [-35.2, -.1, -33.6, 9.6], [-3.3, -2.2, 3.3, -.1]]) K.takista(x0, -2, z0, x1, H, z1);
      P.kast(SI, -3.6, 2.9, -.1, 3.6, 3.15, 2); for (const x of [-3.4, 3.4]) { P.kast(HA, x - .08, -.5, 1.7, x + .08, 2.9, 1.86); K.ring(x, 1.78, .1, -1, 3); }
      P.kast(TUME, -1.2, 0, -.02, 1.2, 2.6, .07); P.kast(0x9cd4e4, -1.05, .1, 0, -.05, 2.45, .1); P.kast(0x9cd4e4, .05, .1, 0, 1.05, 2.45, .1);
      const s = K.silt('ESTOONIA SPAA', 5.5, .75, { bg: '#1f6a8a' }); s.position.set(0, 3.65, .12);
      const s2 = K.silt('ESTOONIA VEEPARK', 12, 1.5, { bg: '#1f6a8a' }); s2.position.set(-14, H - 1.3, -40.6); s2.rotation.y = PI;
      // slide tubes looping out of the wall to the street
      toru(K, [[-32, 11.5, -40], [-33, 10.8, -42.4], [-27, 9, -43.4], [-21, 8, -42], [-22, 6.4, -41], [-28, 5.2, -43], [-34, 3.8, -42.2], [-33, 2.8, -39.8]], KO, .8);
      toru(K, [[2, 12, -39.4], [3, 11, -42.2], [9, 9.5, -43], [12, 7.6, -41.5], [8, 6, -42.6], [2, 5, -42], [1, 4, -39.4]], PU, .7);
      K.uks(0, .3, 0, { to: 'vesi', label: 'Mine veeparki', w: 2.4 });
      K.inimene({ x: 4.4, z: 1.4, a: .2, nimi: 'piletimüüja Liis', pose: 'seisab', jutt: ['käepael käele, mitte pähe', 'toru on avatud, mõistus oma', 'ujukad on kohustuslikud, enamasti', 'basseini ei tooda oma õlut'], look: { top: 0x1f6a8a, female: 1, hair: 0x4a2a1a, age: 26 } });
      P.lopp();
    },
    kauge(K) { const P = Pliiats(K); kere(K, P, 0); P.lopp(); },
    sees: {
      vesi: { h: 11, valgus: { taevas: 0xe8f8ff, maa: 0x6a8a90 }, tee(K) {
        const P = Pliiats(K), G = () => K.G, o = K.o, X0 = -30, X1 = 11, Z0 = -37, Z1 = -9, h = 10.5, SE = K.mat(0xcfe4e8, { emissive: 0x20343a });
        const sein = (x0, z0, x1, z1) => P.nel(SE, [x0, 0, z0], [x1, 0, z1], [x1, h, z1], [x0, h, z0]);
        K.pind(X0, Z0, X1, Z1, 0); K.pind(-3, Z1 - .2, 3, -.4, 0);
        for (let i = 0; i < 20; i++) P.nel(i % 2 ? 0xd8d4c8 : 0xc8c4b8, [X0 + i * 2.05, 0, Z1], [X0 + i * 2.05 + 2.05, 0, Z1], [X0 + i * 2.05 + 2.05, 0, Z0], [X0 + i * 2.05, 0, Z0]);
        P.nel(0xbab6aa, [-3, 0, -.4], [3, 0, -.4], [3, 0, Z1], [-3, 0, Z1]);
        sein(X0, Z0, X1, Z0); sein(X1, Z0, X1, Z1); sein(X1, Z1, 3, Z1); sein(-3, Z1, X0, Z1); sein(X0, Z1, X0, Z0);
        P.nel(SE, [3, 0, Z1], [3, 0, -.4], [3, 3.2, -.4], [3, 3.2, Z1]); P.nel(SE, [-3, 0, -.4], [-3, 0, Z1], [-3, 3.2, Z1], [-3, 3.2, -.4]); P.nel(SE, [3, 0, -.4], [-3, 0, -.4], [-3, 3.2, -.4], [3, 3.2, -.4]); P.nel(SE, [-3, 3.2, Z1], [3, 3.2, Z1], [3, 3.2, -.4], [-3, 3.2, -.4]); P.nel(SE, [3, 3.2, Z1], [-3, 3.2, Z1], [-3, h, Z1], [3, h, Z1]); P.nel(0xe4eef0, [X0, h, Z0], [X1, h, Z0], [X1, h, Z1], [X0, h, Z1]);
        K.takista(X0 - 1, -1, Z0 - 1, X1 + 1, h, Z0); K.takista(X1, -1, Z0, X1 + 1, h, Z1); K.takista(3, -1, Z1, X1, h, Z1 + .4); K.takista(X0, -1, Z1, -3, h, Z1 + .4); K.takista(X0 - 1, -1, Z0, X0, h, Z1); K.takista(3, -1, Z1, 3.4, 3.2, 0); K.takista(-3.4, -1, Z1, -3, 3.2, 0); K.takista(-3, -1, -.4, 3, 3.2, 0);
        for (let x = X0 + 4; x < X1 - 2; x += 5.5) { P.kast(0x9cc4dc, x - 1.6, 3.5, Z0, x + 1.6, 8.6, Z0 + .05); P.kast(VA, x - .06, 3.5, Z0, x + .06, 8.6, Z0 + .08); P.kast(VA, x - 1.6, 6, Z0, x + 1.6, 6.12, Z0 + .08); }
        P.kast(TUME, -1.2, 0, -.46, 1.2, 2.6, -.38); K.uks(0, -.7, PI, { to: null, label: 'Mine välja', w: 2.4 });
        // pool: a low rim one steps over, water to the shins
        const bx0 = -24, bx1 = -6, bz0 = -33, bz1 = -18;
        for (const [a, b, c, d] of [[bx0, bz0, bx1, bz0 + .5], [bx0, bz1 - .5, bx1, bz1], [bx0, bz0 + .5, bx0 + .5, bz1 - .5], [bx1 - .5, bz0 + .5, bx1, bz1 - .5]]) { P.kast(VA, a, 0, b, c, .45, d); K.takista(a, 0, b, c, .45, d); }
        P.nel(SI, [bx0 + .5, .02, bz1 - .5], [bx1 - .5, .02, bz1 - .5], [bx1 - .5, .02, bz0 + .5], [bx0 + .5, .02, bz0 + .5]); veepind(K, bx0 + .5, bz0 + .5, bx1 - .5, bz1 - .5, .34);
        // tower: a ramp of steps up to the platform
        const Y = 5, TX = 6;
        K.pind(TX - 1, -27, TX + 1, -15, (x, z) => (-15 - z) / 12 * Y); K.pind(TX - 2.5, -32, TX + 2.5, -27, Y);
        for (let i = 0; i < 24; i++) P.kast(i % 2 ? PUU : 0xa87840, TX - 1, i / 24 * Y - .1, -15.5 - i * .5, TX + 1, (i + 1) / 24 * Y, -15 - i * .5);
        for (const s of [-1.1, 1.1]) { P.nel(SI, [TX + s, .9, -15], [TX + s, Y + .9, -27], [TX + s, Y + 1.05, -27], [TX + s, 1.05, -15]); P.nel(SI, [TX + s, Y + .9, -27], [TX + s, .9, -15], [TX + s, 1.05, -15], [TX + s, Y + 1.05, -27]); for (let i = 0; i < 12; i++) K.takista(TX + s - .08, i / 12 * Y - .2, -16 - i, TX + s + .08, i / 12 * Y + 1.2, -15 - i); }
        P.kast(HA, TX - 2.5, Y - .3, -32, TX + 2.5, Y - .02, -27); for (const x of [TX - 2.3, TX + 2.3]) for (const z of [-31.8, -27.2]) { P.kast(HA, x - .12, 0, z - .12, x + .12, Y, z + .12); K.ring(x, z, .16, 0, Y - .4); }
        for (const [a, b, c, d] of [[TX - 2.5, -32, TX + 2.5, -31.9], [TX + 2.4, -32, TX + 2.5, -27], [TX - 2.5, -32, TX - 2.4, -30.4], [TX - 2.5, -28.6, TX - 2.4, -27], [TX - 2.5, -27.1, TX - 1, -27], [TX + 1, -27.1, TX + 2.5, -27]]) { P.kast(SI, a, Y + .9, b, c, Y + 1.05, d); K.takista(a, Y, b, c, Y + 1.2, d); }
        // the tube down into the pool
        const TEE = [[TX - 2.4, 5.35, -29.5], [0, 4.6, -30], [-3, 3.9, -34], [-9, 3.3, -34.5], [-11, 2.6, -30], [-8, 2, -26], [-10, 1.4, -22.5], [-14, .9, -23.5], [-16, .55, -26]];
        const C = new T.CatmullRomCurve3(TEE.map(p => new T.Vector3(...p)));
        toru(K, TEE.map(p => [p[0], p[1], p[2]]), KO, .75, { transparent: true, opacity: .42, side: T.DoubleSide });
        for (const i of [2, 4, 6]) { const [x, y, z] = TEE[i]; P.kast(HA, x - .12, 0, z - .12, x + .12, y - .7, z + .12); K.ring(x, z, .15, 0, y - .8); }
        let soit = null; const pt = new T.Vector3().fromArray(TEE[0]);
        K.tegu({ id: 'liutoru', x: TX - 1.8, z: -29.5, y: Y, r: 1.4, label: 'Lase torust alla', on: () => !G().P.sc, fn: () => {
          const g = G(), a = g.koht(K, TEE[0][0], TEE[0][2], -H2, TEE[0][1] - .5), v = g.koht(K, -16, -24, 0, 0);
          const q = g.P.sc = { x: a.x, y: a.y, z: a.z, face: a.face, cam: [a.face + PI, .5, 4], kinni: 1, out: [v.x, v.y, v.z, v.face], pose: m => { m.body.rotation.x = -H2; m.body.position.set(0, .16, .85); m.armL?.rotation.set(0, 0, .5); m.armR?.rotation.set(0, 0, -.5); },
            vaade: cam => { const c = g.koht(K, Math.max(X0 + 1, Math.min(X1 - 1, pt.x + 1.5)), Math.min(Z1 - 1, pt.z + 4.5), 0, pt.y + 2.2); cam.position.set(c.x, c.y, c.z); cam.lookAt(q.x, q.y + .3, q.z); } };
          soit = { q, t: 0 }; g.fx?.('swing'); g.say(g.P, K.pick(['AAAAAAAAA', 'EMAAAA', 'ma ei näe pidurit', 'UJUKAD JÄID MAHA']), 2.6); } });
        const lopp = () => { const g = G(), q = soit.q; soit = null; if (g.P.sc !== q) return; g.P.sc = null; g.P.p.set(q.out[0], q.out[1], q.out[2]); g.P.v.set(0, 0, 0); g.P.face = q.out[3]; g.fx?.('splash'); g.puff?.(g.P.p.clone().setY(g.P.p.y + 1.4), 30, 0xcfe4ee, { sp: 3, up: 4, s: .1 }); g.varu.elu?.lahe(20); const n = o.toru = (o.toru || 0) + 1; g.say(g.P, ['VEEL ÜKS KORD', 'vesi läks ninast ajju', 'mu ujukad on kuskil torus', 'kuus sekundit ja uus inimene'][(n - 1) % 4], 2.6); if (n == 1) g.add(150, 'lasid liutorust alla'); };
        K.tick(dt => { if (!soit) return; const g = G(); if (g.P.sc !== soit.q) { soit = null; return; } soit.t += dt / 5; if (soit.t >= 1) return lopp(); C.getPointAt(Math.min(1, soit.t * (.55 + .45 * soit.t)), pt); const d = C.getTangentAt(Math.min(1, soit.t * (.55 + .45 * soit.t))), c = g.koht(K, pt.x, pt.z, Math.atan2(-d.x, -d.z), pt.y - .6); soit.q.x = c.x; soit.q.y = c.y; soit.q.z = c.z; soit.q.face = c.face; });
        K.tegu({ id: 'pidur', sc: 1, x: 0, z: 0, label: 'Proovi pidurdada', on: () => !!soit, fn: () => { G().say(G().P, K.pick(['EI PIDURDA', 'tald läks kuumaks', 'liiga hilja']), 2); soit && (soit.t = Math.min(.999, soit.t + .12)); } });
        // small pool things, the sauna door and the lifeguard
        K.tegu({ id: 'sulista', x: -15, z: -20, r: 3, label: 'Sulista basseinis', on: () => !G().P.sc, fn: () => { const g = G(), n = o.sul = (o.sul || 0) + 1; g.fx?.('splash'); g.puff?.(g.P.p.clone().setY(g.P.p.y + 1.2), 14, 0xcfe4ee, { sp: 2, up: 2.5, s: .08 }); g.say(g.P, ['soe nagu supp', 'ma olen nüüd hüljes', 'keegi pissis, ma tunnen', 'see keegi olin mina'][(n - 1) % 4], 2.4); if (n == 1) g.add(40, 'ligunesid veepargis'); } });
        for (const z of [-32, -28, -24, -20]) { P.kast(VA, -29, .38, z - .4, -27.2, .45, z + .4); P.kast(VA, -29.5, .45, z - .4, -28.9, .95, z + .4); for (const x of [-28.8, -27.4]) P.kast(HA, x - .05, 0, z - .3, x + .05, .38, z + .3); K.takista(-29.5, 0, z - .4, -27.2, .45, z + .4); K.iste(-28.2, z, H2, { h: .45 }); }
        P.kast(PUU, X1 - .1, 0, -13.6, X1, 2.4, -12.4); const s = K.silt('SAUN\nrätik selga või mitte', 1.8, .7, { bg: '#5a3a20' }); s.position.set(X1 - .14, 2.9, -13); s.rotation.y = -H2;
        K.uks(X1 - .5, -13, -H2, { to: 'saun', label: 'Mine sauna', w: 1.2 });
        P.lopp(); K.valgus(-15, 8, -25, 0xe8f8ff, 12, 30); K.valgus(5, 8, -18, 0xfff0d8, 10, 24); K.valgus(0, 2.8, -5, 0xfff0d8, 4, 9);
        const valve = K.inimene({ x: -3.5, z: -18, a: -H2, nimi: 'vetelpäästja Rauno', pose: 'seisab', jutt: ['põlvini vesi, aga ma valvan', 'torus ei sööda', 'jookse aeglasemalt', 'torni trepp on paremal', 'su sõber küsis, kas toru viib baari'], look: { top: PU, age: 31 } });
        K.inimene({ x: -20, z: -29, a: .8, nimi: 'ujuja memm Õie', pose: 'seisab', jutt: ['mu liigesed tänavad', 'ära pritsi, mul on soeng', 'käisin torust. kaks korda. ära räägi'], look: { top: 0x7a3a8a, female: 1, hair: 0xe8e4e0, age: 78 } });
        K.tegu({ id: 'valve', x: -3.5, z: -17, r: 1.6, label: 'Teeskle uppumist', on: () => !G().P.sc, fn: () => { const g = G(); g.say(g.P, 'APPI, pahkluuni vesi', 2); g.hiljem(2, () => g.say(valve, K.pick(['tõuse püsti, see aitab', 'ma ei tee suust suhu', 'järgmine kord näitle paremini']), 2.6)); if (!o.uppus) { o.uppus = 1; g.add(30, 'ei uppunud'); } } });
      } },
      saun: { h: 3, valgus: { taevas: 0xffd8a0, maa: 0x4a2a1a }, tee(K) {
        const P = Pliiats(K), G = () => K.G, o = K.o, X0 = 11.3, X1 = 14.6, Z0 = -18, Z1 = -10, h = 2.8, SE = K.mat(0xc8955c, { emissive: 0x2a1c0c });
        const sein = (x0, z0, x1, z1, m = SE) => P.nel(m, [x0, 0, z0], [x1, 0, z1], [x1, h, z1], [x0, h, z0]);
        K.pind(X0, Z0, X1, Z1, 0); P.nel(0x8a6038, [X0, 0, Z1], [X1, 0, Z1], [X1, 0, Z0], [X0, 0, Z0]); sein(X0, Z0, X1, Z0); sein(X1, Z0, X1, Z1); sein(X1, Z1, X0, Z1); sein(X0, Z1, X0, Z0); P.nel(SE, [X0, h, Z0], [X1, h, Z0], [X1, h, Z1], [X0, h, Z1]);
        K.takista(X0 - .3, -1, Z0 - .3, X1 + .3, h, Z0); K.takista(X0 - .3, -1, Z1, X1 + .3, h, Z1 + .3); K.takista(X1, -1, Z0, X1 + .3, h, Z1); K.takista(X0 - .3, -1, Z0, X0, h, Z1);
        for (let z = Z0 + .3; z < Z1; z += .45) P.kast(0xa8743c, X1 - .03, 0, z, X1, h, z + .03);
        P.kast(PUU, X1 - .9, .38, Z0 + .2, X1, .45, Z1 - .2); P.kast(0x8a5c30, X1 - .85, 0, Z0 + .3, X1 - .1, .38, Z1 - .3); K.takista(X1 - .9, 0, Z0 + .2, X1, .45, Z1 - .2);
        for (const z of [-14.5, -11.5]) K.iste(X1 - .45, z, -H2, { h: .45 });
        P.kast(TUME, 12, 0, Z0 + .1, 13, .8, Z0 + 1); for (let i = 0; i < 9; i++) P.kast(HA, 12.05 + (i % 3) * .32, .8, Z0 + .15 + (i / 3 | 0) * .28, 12.3 + (i % 3) * .32, .98, Z0 + .4 + (i / 3 | 0) * .28); K.takista(12, 0, Z0, 13, 1, Z0 + 1);
        P.kast(PUU, X0, 0, -13.6, X0 + .06, 2.3, -12.4); K.uks(X0 + .5, -13, H2, { to: 'vesi', label: 'Mine basseini', w: 1.2 });
        P.lopp(); K.valgus(12.5, 2.3, -13, 0xffb060, 6, 10);
        const ulo = K.inimene({ x: X1 - .45, z: -16, a: -H2, nimi: 'saunamees Ülo', pose: 'istub', jutt: ['mina olen siin avamisest saati', 'rätik on nõrkadele', 'viska leili, ära filosofeeri', 'mosaiik tuli auruga, ei tea'], look: { top: 0xe0a888, hair: 0x9a9a9a, age: 66 } });
        const v = [0xe8b896, 0xd89c7c, 0xf2caa8, 0xc88a6c]; for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) K.mesh(new T.BoxGeometry(.07, .12, .13), K.mat(v[(i * 3 + j * 5) % 4]), X1 - .86, .46 + j * .12, -16.2 + i * .13);
        K.tegu({ id: 'leil', x: 12.5, z: -16.2, r: 1.3, label: 'Viska leili', fn: () => { const g = G(), n = o.leil = (o.leil || 0) + 1, c = g.koht(K, 12.5, -17.5, 0, 1.2); g.fx?.('susin'); g.puff?.(new T.Vector3(c.x, c.y + 1.2, c.z), 30, 0xf4f4f4, { sp: 1.2, up: 1.5, g: -1, s: .14, life: 1.6, grow: 2 }); g.varu.elu?.lahe(8); g.say(ulo, ['NO VOT', 'veel. sa viskad nagu linnainimene', 'kõrvad kukkusid küljest, hea', 'see oli kopsule'][(n - 1) % 4], 2.4); if (n == 1) g.add(60, 'viskasid spaas leili'); } });
      } }
    }, tapp: []
  });
}
