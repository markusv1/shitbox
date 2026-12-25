// Märjamaa Maarja kirik: a white fortress church with metre-thick walls, a dark steep roof, a massive west tower with red-capped buttresses and a tall grey spire, a stone wall round the yard; inside rib vaults, a passage and stair in the north wall up to the attic. Frame: the middle of the church, +z west to the tower door, +x south.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const VA = 0xe6e3da, VV = 0xd4d0c4, KA = 0x3c393a, HA = 0x8d9499, KI = 0x918b80, PU = 0x9a4634, TU = 0x4a3020, KU = 0xc9a03a, AK = 0x2e3a44;
  // the pen: flat polygons by colour, one mesh each at the end
  const Pliiats = K => {
    const B = new Map();
    const kolm = (c, a, b, d) => { let q = B.get(c); if (!q) B.set(c, q = []); q.push(...a, ...b, ...d); };
    const nel = (c, a, b, d, e) => { kolm(c, a, b, d); kolm(c, a, d, e); };
    return {
      kolm, nel,
      // pointed window flat on a wall that looks at a
      teravik(c, x, y, z, a, w, h, d = .04) {
        const co = Math.cos(a), s = Math.sin(a), p = ([i, j]) => [x + i * co + d * s, y + j, z - i * s + d * co], k = h - w * .8;
        const l = [[-w / 2, 0], [w / 2, 0], [w / 2, k], [w * .32, k + w * .45], [0, h], [-w * .32, k + w * .45], [-w / 2, k]];
        for (let i = 1; i < l.length - 1; i++) kolm(c, p(l[0]), p(l[i]), p(l[i + 1]));
      },
      toru(c, x, y, z, r0, r1, h, n = 8, a0 = 0) { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) nel(c, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); else kolm(c, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } },
      lopp() { for (const [c, p] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(p.length / 3 * 2, 2)); g.computeVertexNormals(); K.mesh(g, K.mat(c)); } }
    };
  };
  const aken = (P, x, y, z, a, w, h, d = .04) => { P.teravik(VV, x, y - .12, z, a, w + .36, h + .32, d); P.teravik(AK, x, y, z, a, w, h, d + .03); };
  // one face of a wall, seen from where x0 -> x1 runs to the right
  const sein = (P, c, x0, z0, x1, z1, y0, y1) => P.nel(c, [x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0]);
  const plokk = (P, c, x0, y0, z0, x1, y1, z1) => { sein(P, c, x0, z1, x1, z1, y0, y1); sein(P, c, x1, z0, x0, z0, y0, y1); sein(P, c, x1, z1, x1, z0, y0, y1); sein(P, c, x0, z0, x0, z1, y0, y1); P.nel(c, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); };
  const rist = (P, c, x, y, z, h) => { plokk(P, c, x - .07, y, z - .07, x + .07, y + h, z + .07); plokk(P, c, x - h * .28, y + h * .6, z - .06, x + h * .28, y + h * .72, z + .06); };

  const kere = (P, lahe) => {
    // nave: walls, gables, roof
    for (const s of [-1, 1]) { sein(P, VA, s * 7.6, s * 16.7, s * 7.6, -s * 16.7, -1.2, 12); const e = s * 8.1; s > 0 ? P.nel(KA, [e, 11.7, 16.9], [e, 11.7, -16.9], [0, 22, -16.9], [0, 22, 16.9]) : P.nel(KA, [e, 11.7, -16.9], [e, 11.7, 16.9], [0, 22, 16.9], [0, 22, -16.9]); }
    for (const s of [-1, 1]) { const z = s * 16.7; sein(P, VA, -s * 7.6, z, s * 7.6, z, -1.2, 12); P.kolm(VA, [-s * 7.6, 12, z], [s * 7.6, 12, z], [0, 21.7, z]); }
    // the tower: two stages, then the spire that flares at its foot
    plokk(P, VA, -5.6, -1.2, 16.4, 5.1, 16.8, 24.4); plokk(P, VA, -5.4, 16.8, 16.55, 4.9, 29, 24.2);
    const cx = -.25, cz = 20.4;
    P.toru(HA, cx, 29, cz, 7.6, 3.9, 3, 4, PI / 4); P.toru(HA, cx, 31.2, cz, 3.4, 2.1, 3.3, 8, PI / 8); P.toru(HA, cx, 34.5, cz, 2.1, .1, 13.8, 8, PI / 8);
    P.toru(HA, cx, 48.2, cz, .1, .4, .35, 6); P.toru(HA, cx, 48.55, cz, .4, .05, .35, 6); rist(P, 0xf0f0f0, cx, 48.8, cz, 1.5);
    for (const [a, X, Z, w] of [[0, cx, 24.2, 3.4], [PI, cx, 16.55, 3.4], [H2, 4.9, cz, 2.6], [-H2, -5.4, cz, 2.6]]) {
      for (const i of [-1.5, 0, 1.5]) aken(P, X + i * Math.cos(a), 25.2, Z - i * Math.sin(a), a, .72, 2);
      aken(P, X, 18.6, Z, a, .6, 1.5);
    }
    // ledges
    for (const [y, x0, z0, x1, z1] of [[16.7, -5.75, 16.25, 5.25, 24.55], [28.8, -5.6, 16.35, 5.1, 24.4]]) plokk(P, VV, x0, y, z0, x1, y + .28, z1);
    // west: the door and the big window over it
    aken(P, cx, 6.6, 24.4, 0, 1.9, 6.2); P.teravik(VV, cx, -.2, 24.4, 0, 3.1, 4.5, .06); P.teravik(TU, cx, -.2, 24.4, 0, 2.3, 3.9, .1);
    if (!lahe) return;
    // buttresses with little red tiled caps
    for (const [x0, z0, x1, z1] of [[-6.7, 23, -5.6, 24.6], [-5.2, 24.4, -3.4, 25.7], [2.9, 24.4, 4.7, 25.7], [5.1, 23, 6.2, 24.6]]) {
      plokk(P, VA, x0, -1.2, z0, x1, 3.6, z1);
      P.nel(PU, [x0 - .12, 3.6, z1 + .12], [x1 + .12, 3.6, z1 + .12], [x1, 4.6, z0], [x0, 4.6, z0]); P.kolm(VA, [x0, 3.6, z1], [x0, 4.6, z0], [x0, 3.6, z0]); P.kolm(VA, [x1, 3.6, z1], [x1, 3.6, z0], [x1, 4.6, z0]);
    }
    // south windows, north portal, plinth
    for (const z of [-10.5, 0, 10.5]) aken(P, 7.6, 3.6, z, H2, 1.8, 6.4);
    P.teravik(VV, -7.6, -.4, 6, -H2, 2.6, 3.9, .04); P.teravik(TU, -7.6, -.4, 6, -H2, 1.8, 3.2, .08);
    for (const s of [-1, 1]) plokk(P, KI, Math.min(s * 7.6, s * 7.8), -1.2, -16.7, Math.max(s * 7.6, s * 7.8), .45, 16.4);
    // the low sacristy to the east and the great window of the choir over it
    plokk(P, VA, -4.6, -1.2, -23.9, 4.9, 4.2, -16.7);
    P.nel(PU, [-5, 4.1, -24.3], [-5, 4.1, -16.7], [.15, 7, -16.7], [.15, 7, -24.3]); P.nel(PU, [5.3, 4.1, -16.7], [5.3, 4.1, -24.3], [.15, 7, -24.3], [.15, 7, -16.7]); P.kolm(VA, [4.9, 4.2, -23.9], [-4.6, 4.2, -23.9], [.15, 6.8, -23.9]);
    aken(P, 0, 8, -16.7, PI, 3, 6.5); for (const x of [-.55, .55]) plokk(P, VV, x - .06, 8, -16.82, x + .06, 12.6, -16.76);
    for (const x of [-2.4, 2.6]) aken(P, x, 1.3, -23.9, PI, .8, 1.8);
    rist(P, KI, 0, 21.8, -16.6, 1.4);
    // wrought anchors on the tower
    for (const y of [9, 13.5]) for (const x of [-3.9, 3.4]) { plokk(P, KA, x, y, 24.4, x + .08, y + .8, 24.46); plokk(P, KA, x - .18, y, 24.4, x + .26, y + .08, 24.46); plokk(P, KA, x - .18, y + .72, 24.4, x + .26, y + .8, 24.46); }
  };

  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8), hiljem = (K, s, f) => K.G?.hiljem?.(s, f);

  Koht({
    id: 'marjamaa_kirik', nimi: 'Märjamaa kirik', x: -17131.3, z: 57728.3, a: -1.845, r: 45, kaugus: 700, etak: [126413], takso: [-17176, 57703, 0],
    valis(K) {
      const G = () => K.G, o = K.o, W = K.G?.W, P = Pliiats(K);
      const maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      kere(P, 1);
      // the churchyard: a wall of field stones with a gate, the path, a few old crosses
      let s = 3; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
      const kivid = (x0, z0, x1, z1) => {
        const L = Math.hypot(x1 - x0, z1 - z0), n = Math.round(L / 1.1), a = Math.atan2(-(z1 - z0), x1 - x0);
        for (let i = 0; i < n; i++) { const k = (i + .5) / n, x = x0 + (x1 - x0) * k, z = z0 + (z1 - z0) * k, h = maa(x, z); K.kastR(x, z, a, L / n / 2 + .04, .38, h - .2, h + .65 + r() * .1, K.mat(r() < .5 ? KI : 0xa39c8e)); const m = K.mesh(new T.DodecahedronGeometry(.3, 0), K.mat(0x7f7a70), x, h + .82, z); m.rotation.set(r() * 3, r() * 3, 0); m.scale.set(1.3, .7, 1); }
      };
      kivid(-18, 33, -2.6, 33); kivid(2.6, 33, 18, 33); kivid(-18, 33, -18, 12); kivid(18, 33, 18, 12);
      for (const x of [-2.6, 2.6]) { const h = maa(x, 33); K.box(x - .5, h - .3, 32.5, x + .5, h + 2.1, 33.5, K.mat(VA)); P.toru(PU, x, h + 2.1, 33, .9, 0, .8, 4, PI / 4); }
      for (let z = 24.6; z < 36; z += 1.9) { const h = maa(-.25, z + .95); P.nel(0x9a958a, [-1.6, maa(-1.6, z + 1.9) + .05, z + 1.9], [1.1, maa(1.1, z + 1.9) + .05, z + 1.9], [1.1, maa(1.1, z) + .05, z], [-1.6, maa(-1.6, z) + .05, z]); }
      for (const [x, z] of [[-13, 24], [-11, 27], [-14, 17], [11, 22], [14, 27], [-12, 8], [12, 4], [11.5, -8]]) { const h = maa(x, z); rist(P, 0x45403c, x, h - .1, z, 1.1 + r() * .4); }
      P.lopp();
      K.takista(-7.8, -2, -16.7, 7.8, 14, 16.4); K.takista(-5.6, -2, 16.4, 5.1, 14, 24.4); K.takista(-4.6, -2, -23.9, 4.9, 5, -16.7);
      for (const [x0, z0, x1, z1] of [[-6.7, 23, -5.6, 24.6], [-5.2, 24.4, -3.4, 25.7], [2.9, 24.4, 4.7, 25.7], [5.1, 23, 6.2, 24.6]]) K.takista(x0, -2, z0, x1, 4, z1);
      K.uks(-.25, 24.5, 0, { to: 'kirik', label: 'Astu kirikusse', w: 2.2 });
      const vaht = K.inimene({ x: 4.6, z: 29, y: maa(4.6, 29), a: -.4, nimi: 'kirikuvaht Arvo', pose: 'seisab', jutt: ['seinad on paksemad kui sina', 'torn on viltu keskelt väljas', 'enne sõda oli kindlus', 'kivimüüril ära istu', 'astu sisse, uks käib'], look: { top: 0x39424a, hair: 0xb8b8b8, age: 71 } });
      K.tegu({ id: 'torn', x: -6, z: 29, y: maa(-6, 29), r: 2, label: 'Vaata torni', fn: () => { const g = G(), n = o.torn = (o.torn || 0) + 1; g.say(g.P, ['kael jäi kangeks', 'ikka viiskümmend meetrit', 'kes sinna üles ronis'][(n - 1) % 3], 2.2); if (n == 1) g.add(40, 'vaatasid torni tipuni'); if (n == 3) g.say(vaht, 'mitte sina, unusta ära', 2.4); } });
      K.tegu({ id: 'muur', x: -10.2, z: 6, y: maa(-10.2, 6), r: 2.6, label: 'Katsu ust', fn: () => { const g = G(); g.say(g.P, K.pick(['lukus. muidugi', 'kaks meetrit kivi', 'siit läbi ei sõida', 'opel jääks alla']), 2.4); if (!o.muur) { o.muur = 1; g.add(30, 'katsusid kindlusemüüri'); } } });
    },
    kauge(K) { World.ground(-17131.3, 57728.3); const P = Pliiats(K); kere(P, 0); P.lopp(); },
    sees: {
      kirik: { valgus: { taevas: 0xfff8ea, maa: 0x8c8274 }, tee(K) {
        const G = () => K.G, o = K.o, P = Pliiats(K), SE = 0xeeebe2, RO = 0xb9ad97, PO = 0x8d877c;
        const tk = (x0, z0, x1, z1, y0 = 0, y1 = 6) => K.takista(x0, y0, z0, x1, y1, z1), box = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), s);
        const tegu = (id, x, z, label, fn, r = 1.5, y = 0) => K.tegu({ id, x, z, y, r, label, fn });
        K.pind(-6, -15, 6, 15.2, 0); K.pind(-2.6, 15, 2.6, 23.2, 0); K.pind(-6, -15, 6, -7, (x, z) => z < -7.6 ? .34 : .17);
        for (let i = 0; i < 12; i++) for (let j = 0; j < 8; j++) P.nel((i + j) % 2 ? PO : 0x999386, [-6 + i, 0, 15 - j * 2.75], [-5 + i, 0, 15 - j * 2.75], [-5 + i, 0, 12.25 - j * 2.75], [-6 + i, 0, 12.25 - j * 2.75]);
        for (let j = 0; j < 4; j++) P.nel(j % 2 ? PO : 0x999386, [-2.6, 0, 23.2 - j * 2.05], [2.6, 0, 23.2 - j * 2.05], [2.6, 0, 21.15 - j * 2.05], [-2.6, 0, 21.15 - j * 2.05]);
        for (const [z, y] of [[-7, .17], [-7.6, .34]]) { sein(P, RO, -6, z, 6, z, y - .17, y); P.nel(0xc4bcab, [-6, y, z], [6, y, z], [6, y, -15], [-6, y, -15]); }
        // long walls, the east wall with its window, the west wall with the way through the tower
        sein(P, SE, -6, 15, -6, -15, 0, 9); sein(P, SE, 6, -15, 6, 15, 0, 9); sein(P, SE, -6, -15, 6, -15, 0, 14);
        for (const s of [-1, 1]) { sein(P, SE, s > 0 ? 6 : -2.6, 15, s > 0 ? 2.6 : -6, 15, 0, 14); tk(Math.min(s * 2.6, s * 6.6), 15, Math.max(s * 2.6, s * 6.6), 15.5, 0, 9); }
        sein(P, SE, 2.6, 15, -2.6, 15, 4.6, 14); sein(P, SE, -2.6, 23.2, -2.6, 15, 0, 4.6); sein(P, SE, 2.6, 15, 2.6, 23.2, 0, 4.6); sein(P, SE, 2.6, 23.2, -2.6, 23.2, 0, 4.6); P.nel(RO, [-2.6, 4.6, 15], [2.6, 4.6, 15], [2.6, 4.6, 23.2], [-2.6, 4.6, 23.2]);
        tk(-6.6, -15.5, -6, 15.5, 0, 9); tk(6, -15.5, 6.6, 15.5, 0, 9); tk(-6.6, -15.6, 6.6, -15, 0, 9); tk(-3.2, 15.5, -2.6, 24, 0, 5); tk(2.6, 15.5, 3.2, 24, 0, 5); tk(-3.2, 23.2, 3.2, 24, 0, 5);
        // rib vaults in three bays
        const V = [[-6, 9], [-4.6, 11.8], [-2.4, 13.4], [0, 14], [2.4, 13.4], [4.6, 11.8], [6, 9]];
        for (let i = 0; i < 6; i++) { const [ax, ay] = V[i], [bx, by] = V[i + 1]; P.nel(0xf2efe6, [ax, ay, -15], [bx, by, -15], [bx, by, 15], [ax, ay, 15]); }
        const riba = (a, b) => { const d = new T.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), L = d.length(), m = K.mesh(new T.BoxGeometry(.2, .2, L), K.mat(RO), (a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - .08, (a[2] + b[2]) / 2); m.quaternion.setFromUnitVectors(new T.Vector3(0, 0, 1), d.normalize()); };
        for (const [z0, z1] of [[-15, -6], [-6, 4.5], [4.5, 15]]) { const m = (z0 + z1) / 2; for (const sx of [-1, 1]) for (const z of [z0, z1]) { riba([sx * 6, 9, z], [sx * 3, 12.8, (z + m) / 2]); riba([sx * 3, 12.8, (z + m) / 2], [0, 13.9, m]); } }
        for (const z of [4.5]) for (let i = 0; i < 6; i++) riba([V[i][0], V[i][1], z], [V[i + 1][0], V[i + 1][1], z]);
        for (const s of [-1, 1]) for (const z of [-15, 4.5, 15]) box(s * 5.75, 0, z - .22, s * 6.02, 9, z + .22, RO);
        // the tall pointed arch before the choir
        for (const s of [-1, 1]) { box(s * 4.6, 0, -6.35, s * 6, 8, -5.65, SE, true); box(s * 4.5, 7.7, -6.45, s * 6, 8, -5.55, RO); }
        { const A = [[-4.6, 8], [-3.6, 10.6], [-1.9, 12.3], [0, 13.4], [1.9, 12.3], [3.6, 10.6], [4.6, 8]]; for (let i = 0; i < 6; i++) { const [ax, ay] = A[i], [bx, by] = A[i + 1]; P.nel(SE, [ax, ay, -5.65], [bx, by, -5.65], [bx, 14.2, -5.65], [ax, 14.2, -5.65]); P.nel(SE, [bx, by, -6.35], [ax, ay, -6.35], [ax, 14.2, -6.35], [bx, 14.2, -6.35]); riba([ax, ay, -5.65], [bx, by, -5.65]); } }
        // windows where they are outside: south three, east one; the north wall is blind
        for (const z of [-10.5, 0, 10.5]) { P.teravik(VV, 6, 3.4, z, -H2, 2.3, 6.2, .02); P.teravik(0xcfe4f4, 6, 3.6, z, -H2, 1.8, 5.8, .05); for (const d of [-.3, .3]) box(5.9, 3.6, z + d - .03, 5.94, 7.6, z + d + .03, 0x56606a); }
        P.teravik(VV, 0, 4.6, -15, 0, 3.5, 7, .02); P.teravik(0xbfdcf0, 0, 4.8, -15, 0, 3, 6.5, .05); for (const d of [-.55, .55]) box(d - .05, 4.8, -14.94, d + .05, 9.6, -14.9, 0x56606a);
        // the altar: a slab of grey dolomite, the painting of bread and light, candles
        box(-1.5, .34, -13.2, 1.5, 1.25, -12.3, 0xf4f0e6); box(-1.7, 1.25, -13.3, 1.7, 1.42, -12.2, 0x8a8478); tk(-1.7, -13.3, 1.7, -12.2, 0, 2);
        box(-1.35, 1.6, -14.98, 1.35, 4.4, -14.82, TU); box(-1.2, 1.75, -14.86, 1.2, 4.25, -14.8, 0x274068);
        for (const [rr, c] of [[1, 0x4a6a9a], [.7, 0xd8a24a], [.42, 0xffe6a0]]) K.mesh(new T.CircleGeometry(rr, 16), K.mat(c), 0, 3.15, -14.77 + (1 - rr) * .03);
        { const m = K.mesh(new T.SphereGeometry(.55, 10, 6), K.mat(0xb8782e), 0, 2.3, -14.72); m.scale.set(1.3, .5, .2); }
        for (const x of [-1.1, 1.1]) { P.toru(KU, x, 1.42, -12.75, .12, .05, .4, 6); P.toru(0xf4eede, x, 1.8, -12.75, .035, .035, .3, 5); P.toru(0xffd060, x, 2.1, -12.75, .04, 0, .12, 5); }
        // pulpit by the arch, font, rail
        { const x = -4.5, z = -4.6; P.toru(TU, x, 0, z, .3, .25, 1.4, 7); P.toru(TU, x, 1.4, z, .95, .95, 1.1, 8, PI / 8); P.toru(KU, x, 2.5, z, 1.05, 1.05, .1, 8, PI / 8); P.toru(KU, x, 1.4, z, .25, .95, .02, 8, PI / 8); K.ring(x, z, 1, 0, 3); }
        { const x = 4.2, z = -4.4; P.toru(0xd8d2c4, x, 0, z, .42, .15, .7, 8); P.toru(0xd8d2c4, x, .7, z, .15, .55, .42, 8); P.toru(0x6a8aa0, x, 1.12, z, .5, 0, .005, 8); K.ring(x, z, .55, 0, 1.3); }
        for (const s of [-1, 1]) { box(s * 1.2, 1.1, -8.55, s * 4.4, 1.2, -8.4, TU); for (let x = 1.4; x < 4.4; x += .6) box(s * x - .04, .34, -8.52, s * x + .04, 1.1, -8.44, TU); tk(Math.min(s * 1.2, s * 4.4), -8.55, Math.max(s * 1.2, s * 4.4), -8.4, 0, 1.3); }
        const pk = []; for (let i = 0; i < 7; i++) for (const s of [-1, 1]) pk.push([s * 2.5, -3 + i * 1.75, PI]); K.kobar('kirikupink', pk, { w: 3, col: 0x8a6440 });
        // the organ loft over the west end, stairs along the south wall
        box(-6, 4.3, 11.6, 6, 4.55, 15, TU); box(-6, 4.55, 11.55, 4.2, 5.45, 11.7, 0xd8d0bc, true); tk(-6, 11.6, 4.2, 11.75, 4.5, 6);
        K.pind(-6, 11.6, 6, 15, 4.55); K.pind(4.4, 3.6, 6, 11.6, (x, z) => (z - 3.6) / 8 * 4.55);
        for (let i = 0; i < 18; i++) box(4.4, i * .253, 3.6 + i * .444, 6, i * .253 + .25, 3.6 + (i + 1) * .444, 0x7a5a3a); tk(4.25, 6.4, 4.4, 11.6, 0, 5.5);
        box(-3.4, 4.55, 14.2, 3.4, 6.2, 15, 0xe8e2d0, true);
        for (let i = 0; i < 25; i++) { const q = i / 24 - .5, h = 1.2 + Math.abs(Math.sin(q * 9)) * 1.6; P.toru(0xc4ccd2, q * 6.2, 6.2, 14.5, .09, .09, h, 6); }
        box(-3.55, 6.2, 14.6, -3.35, 9.3, 14.9, 0xe8e2d0); box(3.35, 6.2, 14.6, 3.55, 9.3, 14.9, 0xe8e2d0); box(-3.6, 9.3, 14.3, 3.6, 9.55, 15, KU);
        box(-.8, 4.55, 13.1, .8, 5.5, 13.7, TU, true);
        // doors: out through the tower, into the north wall
        P.teravik(VV, 0, 0, 23.2, PI, 2.6, 3.9, .03); P.teravik(TU, 0, 0, 23.2, PI, 2, 3.5, .06); K.uks(0, 23, PI, { to: null, label: 'Mine välja', w: 2 });
        P.teravik(VV, -6, 0, 2, H2, 1.7, 3, .03); P.teravik(0x241c16, -6, 0, 2, H2, 1.2, 2.6, .06); K.uks(-6, 2, H2, { to: 'muur', label: 'Astu müüri sisse', w: 1.2 });
        // bell rope in the porch
        const koos = new T.Group(), osa = (geo, c, y) => { const q = K.mesh(geo, K.mat(c), 0, y, 0); koos.add(q); }; osa(new T.CylinderGeometry(.035, .035, 3.2, 5), 0xc8b184, 3); osa(new T.CylinderGeometry(.08, .08, .5, 8), 0x9a2e28, 1.5); koos.position.set(1.9, 0, 18); K.g.add(koos); K.lahti(koos);
        // chandeliers and a candle table
        for (const z of [-1, 8]) { P.toru(0x8a6a2a, 0, 9.5, z, .03, .03, 4.4, 4); P.toru(KU, 0, 8.7, z, .08, .3, .7, 8); for (let i = 0; i < 6; i++) { const a = i / 6 * PI * 2, X = Math.sin(a) * .9, Z = z + Math.cos(a) * .9; box(X / 2 - .05, 9.1, (Z + z) / 2 - .05, X / 2 + .05, 9.16, (Z + z) / 2 + .05, KU); P.toru(KU, X, 8.95, Z, .05, .1, .15, 6); P.toru(0xfff2c8, X, 9.1, Z, .04, .02, .3, 5); } }
        box(-5.6, .95, 9.6, -4.6, 1.02, 10.6, 0x2c2c30); box(-5.15, 0, 10.05, -5.05, .95, 10.15, 0x2c2c30); tk(-5.6, 9.6, -4.6, 10.6, 0, 1.3); for (let i = 0; i < 9; i++) P.toru(0xf4eede, -5.4 + (i % 3) * .3, 1.02, 9.8 + (i / 3 | 0) * .3, .035, .035, .12 + (i % 2) * .05, 5);
        const leek = new T.Mesh(new T.ConeGeometry(.04, .14, 5), new T.MeshBasicMaterial({ color: 0xffd060 })); leek.position.set(-4.8, 1.24, 10.1); leek.visible = !!o.kuunal; K.g.add(leek); K.lahti(leek);
        P.lopp(); K.valgus(0, 8, 2, 0xfff0d4, 14, 26); K.valgus(0, 6, -11, 0xffe6bc, 10, 14); K.valgus(0, 3.4, 19, 0xffd8a0, 5, 8);
        let kiigub = 0; K.tick((dt, t) => { kiigub = Math.max(0, kiigub - dt); koos.position.y = kiigub ? Math.abs(Math.sin(t * 3.4)) * -.45 : 0; if (leek.visible) leek.scale.y = 1 + Math.sin(t * 5) * .1; });
        // people
        const opet = K.inimene({ x: 2.6, z: -10, y: .34, a: -.2, nimi: 'õpetaja Toomas', pose: 'seisab', jutt: ['vana altar põles sõjas', 'see leib on maalitud', 'sõbrad istusid esireas, magasid', 'palveta opeli eest ka', 'räägi vaikselt, võlv kajab'], look: { top: 0x141416, hair: 0x8a8278, age: 52 } });
        K.inimene({ x: -2.3, z: 2.2, a: PI, nimi: 'memm Aino', pose: 'istub', jutt: ['pink on külm, aga aus', 'Torja ära pingile hüppa', 'mina laulan, teie kuulate', 'seinas käib trepp, vaata järele'], look: { top: 0x4a3a5a, hair: 0xe4e4e4, glasses: 1, age: 83, female: 1 } });
        tegu('kell', 1.6, 18.6, 'Tõmba kellaköit', () => { const g = G(), n = o.kell = (o.kell || 0) + 1; kiigub = 4; for (let i = 0; i < 4; i++) hiljem(K, i * 1.1, () => heli(K, 'kell')); g.toast(['BIMM... BAMM...', 'viis kella, sina ühte', 'alev kuulis, alev ohkas'][(n - 1) % 3], n == 1 ? 'huge' : ''); if (n == 1) g.add(120, 'helistasid Märjamaa kella'); });
        tegu('kuunal', -4.5, 9.4, 'Süüta küünal', () => { const g = G(); leek.visible = true; o.kuunal = 1; g.say(g.P, K.pick(['poiste eest', 'opeli terviseks', 'homse pea eest']), 2.4); if (!o.kuunal2) { o.kuunal2 = 1; g.add(50, 'süütasid küünla'); } });
        tegu('altar', 0, -9.4, 'Vaata altarit', () => { const g = G(); g.say(g.P, K.pick(['leib, kõht läks tühjaks', 'sinine on ilus', 'vaikne tunne tuli peale']), 2.4); if (!o.altar) { o.altar = 1; g.add(60, 'seisid võlvide all vaikselt'); } }, 1.8, .34);
        tegu('laul', 0, -2, 'Laula kaasa', () => { const g = G(); g.fx?.('choir'); g.say(g.P, 'LAA LAA LAAA', 2.2); hiljem(K, 2.3, () => g.say(opet, K.pick(['võlv andestab', 'kaja tegi paremaks', 'teine salm jäta ära']), 2.4)); });
        tegu('orel', 0, 12.6, 'Mängi orelit', () => { const g = G(), n = o.orel = (o.orel || 0) + 1; for (const s of [0, 1.3, 2.6]) hiljem(K, s, () => heli(K, 'orel')); g.say(g.P, ['HUUUU', 'see nupp teeb madalat', 'jalad ei ulatu kõigini'][(n - 1) % 3], 2.4); if (n == 1) g.add(100, 'mängisid orelit'); }, 1.5, 4.55);
      } },
      // inside the north wall: a narrow passage with a niche, the stair, and the attic over the vaults
      muur: { valgus: { taevas: 0xc8c0b0, maa: 0x4a4238, jou: .7 }, tee(K) {
        const G = () => K.G, o = K.o, P = Pliiats(K), KV = 0xa8a294, KW = 0x948e82, PU2 = 0x6e5036;
        const tk = (x0, z0, x1, z1, y0 = 0, y1 = 9) => K.takista(x0, y0, z0, x1, y1, z1), box = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), s);
        const korg = z => z > -1 ? 0 : z < -9 ? 5 : (-1 - z) / 8 * 5;
        K.pind(-8.4, -9, -6.6, 3.2, (x, z) => korg(z)); K.pind(-10.6, .2, -8.4, 2.4, 0); K.pind(-8.4, -16, 3, -9, 5);
        // the passage
        box(-8.4, -.2, -1, -6.6, 0, 3.2, KW); for (let i = 0; i < 20; i++) box(-8.4, i * .25, -1 - (i + 1) * .4, -6.6, i * .25 + .25, -1 - i * .4, i % 2 ? KW : KV);
        sein(P, KV, -6.6, -9, -6.6, 3.2, 0, 8); sein(P, KV, -8.4, 3.2, -8.4, 2.4, 0, 8); sein(P, KV, -8.4, .2, -8.4, -9, 0, 8); sein(P, KV, -8.4, 2.4, -8.4, .2, 2.4, 8); sein(P, KV, -6.6, 3.2, -8.4, 3.2, 0, 8);
        tk(-6.6, -9, -6, 3.2); tk(-9, 2.4, -8.4, 3.6); tk(-9, -9, -8.4, .2); tk(-8.6, 3.2, -6.4, 3.8);
        P.nel(KW, [-8.4, 2.9, 3.2], [-8.4, 2.9, -1], [-6.6, 2.9, -1], [-6.6, 2.9, 3.2]); P.nel(KW, [-8.4, 2.9, -1], [-8.4, 8, -9], [-6.6, 8, -9], [-6.6, 2.9, -1]);
        // the niche with its stone bench
        box(-10.6, -.2, .2, -8.4, 0, 2.4, KW); sein(P, KV, -10.6, 2.4, -10.6, .2, 0, 2.4); sein(P, KV, -10.6, .2, -8.4, .2, 0, 2.4); sein(P, KV, -8.4, 2.4, -10.6, 2.4, 0, 2.4); P.nel(KW, [-10.6, 2.4, .2], [-10.6, 2.4, 2.4], [-8.4, 2.4, 2.4], [-8.4, 2.4, .2]);
        tk(-11, .2, -10.6, 2.4); tk(-11, -.2, -8.4, .2); tk(-11, 2.4, -8.4, 2.8); box(-10.6, 0, .2, -10, .45, 2.4, 0x7c766a, true); K.iste(-10.25, .8, H2, { h: .45 });
        for (const [y, z] of [[1.5, -2.5], [3.6, -6]]) { box(-8.39, y, z - .14, -8.36, y + 1, z + .14, 0xbfe0ff); box(-8.4, y - .1, z - .24, -8.3, y, z + .24, KW); }
        // the attic: humps of the vaults, beams of the roof
        box(-8.4, 4.8, -16, 3, 4.99, -9, PU2);
        sein(P, KV, -8.4, -9, -8.4, -16, 5, 9); sein(P, KV, -8.4, -16, 3, -16, 5, 10); sein(P, KV, 3, -16, 3, -9, 5, 9); sein(P, KV, 3, -9, -6.6, -9, 5, 10); tk(-9, -16.6, -8.4, -9, 4, 9); tk(-8.4, -16.6, 3, -16, 4, 9); tk(3, -16.6, 3.6, -9, 4, 9); tk(-6.6, -9, 3.6, -8.4, 4.5, 9);
        for (const [x, z] of [[-2.6, -12.5], [1.2, -12.5]]) { P.toru(0xcdc8bb, x, 5, z, 1.5, 1.1, .5, 10); P.toru(0xcdc8bb, x, 5.5, z, 1.1, 0, .4, 10); K.ring(x, z, 1.4, 5, 6.5); }
        for (const x of [-5.5, -.7, 2.6]) { box(x - .14, 5, -15.9, x + .14, 9, -15.7, TU); box(x - .14, 5, -9.3, x + .14, 9, -9.1, TU); box(x - .12, 8.7, -16, x + .12, 8.95, -9, TU); }
        // the old weathercock, the bats, a chest
        box(-7.9, 5, -15.7, -6.3, 5.7, -15, 0x5a3c24, true); box(-7.9, 5.7, -15.72, -6.3, 5.8, -14.98, KA);
        { const x = -4.6, z = -15.2; P.toru(KU, x, 5, z, .05, .05, 1, 5); P.toru(KU, x, 6, z, .1, .3, .3, 7); P.toru(KU, x, 6.3, z, .3, .05, .25, 7); P.toru(PU, x + .25, 6.45, z, .14, 0, .28, 4); P.kolm(KU, [x - .2, 6.2, z], [x - .75, 6.85, z], [x - .1, 6.45, z]); P.kolm(KU, [x - .1, 6.45, z], [x - .75, 6.85, z], [x - .2, 6.2, z]); K.ring(x, z, .35, 5, 7); }
        const nahk = new T.Group(); for (const s of [-1, 1]) { const q = K.mesh(new T.ConeGeometry(.12, .4, 3), K.mat(0x1c1a20), s * .18, 0, 0); q.rotation.z = s * H2; q.scale.z = .2; nahk.add(q); } const keha = K.mesh(new T.SphereGeometry(.07, 6, 4), K.mat(0x1c1a20), 0, 0, 0); nahk.add(keha); K.g.add(nahk); K.lahti(nahk);
        let lend = 0; const paik = t => nahk.position.set(-2 + Math.sin(t) * 3, lend ? 7 + Math.sin(t * 3) * .3 : 8.6, -12.5 + Math.cos(t * .8) * 2.5); paik(0); K.tick((dt, t) => { lend = Math.max(0, lend - dt); paik(lend ? t * 2.4 : 1); if (lend) { nahk.rotation.y = t * 2; nahk.scale.x = .7 + Math.abs(Math.sin(t * 6)) * .4; } });
        K.mesh(new T.BoxGeometry(30, 16, 32), K.mat(0x17130f, { side: T.BackSide }), -3, 6, -6);
        P.lopp(); K.valgus(-7.5, 2.4, 1, 0xffd8a0, 4, 8); K.valgus(-7.5, 5, -5, 0xcfe4ff, 4, 8); K.valgus(-3, 8, -12.5, 0xffd8a0, 7, 12);
        K.uks(-6.75, 2, -H2, { to: 'kirik', label: 'Tagasi kirikusse', w: 1.2 });
        K.tegu({ id: 'nish', x: -9.4, z: 1.6, r: 1.2, label: 'Sosista nišis', fn: () => { const g = G(); g.say(g.P, K.pick(['siin peideti õlut v', 'keegi kuuleb mind v', 'hea koht magada']), 2.4); if (!o.nish) { o.nish = 1; g.add(40, 'leidsid peidiku müüris'); } } });
        K.tegu({ id: 'pilu', x: -7.5, z: -2.5, y: korg(-2.5), r: 1.1, label: 'Piilu laskepilust', fn: () => { const g = G(); g.say(g.P, K.pick(['opel on alles', 'vaenlast ei paista', 'keegi kuseb müüri ääres']), 2.4); if (!o.pilu) { o.pilu = 1; g.add(40, 'piilusid laskepilust'); } } });
        K.tegu({ id: 'kukk', x: -4.6, z: -14.3, y: 5, r: 1.3, label: 'Puhu kukk puhtaks', fn: () => { const g = G(); g.say(g.P, o.kukk ? 'kukk vaikib' : 'vana tornikukk, tere', 2.4); if (!o.kukk) { o.kukk = 1; g.add(130, 'leidsid vana tornikuke'); } } });
        K.tegu({ id: 'nahk', x: -2, z: -10, y: 5, r: 1.4, label: 'Plaksuta käsi', fn: () => { const g = G(); lend = 5; heli(K, 'sammud'); g.say(g.P, 'NAHKHIIR', 2); if (!o.nahk) { o.nahk = 1; g.add(60, 'ajasid nahkhiire üles'); } } });
        K.tegu({ id: 'kirst', x: -7.1, z: -14.2, y: 5, r: 1.2, label: 'Ava kirst', fn: () => { const g = G(); g.say(g.P, K.pick(['ainult tolm', 'vana lauluraamat', 'üks sokk, 1959']), 2.4); } });
      } }
    }, tapp: []
  });
}
