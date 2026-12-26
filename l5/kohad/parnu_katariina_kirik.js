// Pärnu Katariina õigeusu kirik (1768): pale baroque cross church with a big green dome, four small onion domes and a west tower with a needle spire; inside the icon wall, a candle stand and a gentle priest. Frame: under the big dome, +x east.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const M = (K, c) => typeof c == 'number' ? K.mat(c) : c;
  // one flat polygon, corners counter-clockwise as seen from its front
  const nurk = (K, c, p) => { const P = []; for (let i = 1; i < p.length - 1; i++) P.push(...p[0], ...p[i], ...p[i + 1]); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(P.length / 3 * 2), 2)); g.computeVertexNormals(); K.mesh(g, M(K, c)); };
  // shape in (right, up) laid on a wall that looks at a, d out of it
  const plaat = (K, c, x, y, z, a, d, l) => nurk(K, c, l.map(([u, v]) => [x + u * Math.cos(a) + d * Math.sin(a), y + v, z - u * Math.sin(a) + d * Math.cos(a)]));
  const ruut = (w, h) => [[-w / 2, 0], [w / 2, 0], [w / 2, h], [-w / 2, h]];
  const kaar = (w, h) => { const l = [[-w / 2, 0], [w / 2, 0]]; for (let i = 0; i <= 8; i++) l.push([Math.cos(i / 8 * PI) * w / 2, h - w / 2 + Math.sin(i / 8 * PI) * w / 2]); return l; };
  const klaas = K => K.mat(0x36505e, { emissive: 0x14222c });
  // window: surround, glass, glazing bars
  const aken = (K, x, y, z, a, w, h, o = {}) => { const s = o.kaar ? kaar : ruut; plaat(K, o.raam ?? 0xf8f5ec, x, y - .14, z, a, .03, s(w + .32, h + .3)); plaat(K, o.klaas ?? klaas(K), x, y, z, a, .06, s(w, h)); for (const [u, v, q, r] of [[0, 0, .07, h - .05], [0, h * .42, w, .07], [0, h * .72, w, .07]]) plaat(K, o.raam ?? 0xf8f5ec, x + u * Math.cos(a), y + v, z - u * Math.sin(a), a, .08, ruut(q, r)); };
  const kast = (K, c, x0, y0, z0, x1, y1, z1, s = false) => K.box(x0, y0, z0, x1, y1, z1, M(K, c), s);
  // hip roof over a rectangle, ridge along the longer side; in = how far the ridge ends stand in
  const kelp = (K, c, x0, z0, x1, z1, y, h, sees) => { const mx = (x0 + x1) / 2, mz = (z0 + z1) / 2, pikk = x1 - x0 >= z1 - z0, s = sees ?? Math.min(x1 - x0, z1 - z0) / 2, r0 = pikk ? [x0 + s, y + h, mz] : [mx, y + h, z0 + s], r1 = pikk ? [x1 - s, y + h, mz] : [mx, y + h, z1 - s], A = [x0, y, z1], B = [x1, y, z1], C = [x1, y, z0], D = [x0, y, z0];
    if (pikk) { nurk(K, c, [A, B, r1, r0]); nurk(K, c, [C, D, r0, r1]); nurk(K, c, [B, C, r1]); nurk(K, c, [D, A, r0]); } else { nurk(K, c, [A, B, r1]); nurk(K, c, [C, D, r0]); nurk(K, c, [B, C, r0, r1]); nurk(K, c, [D, A, r1, r0]); } };
  const keha = (K, c, x0, z0, x1, z1, h, s) => K.box(x0, -.6, z0, x1, h, z1, M(K, c), s);
  const sibul = (K, c, x, y, z, l, n = 12) => K.mesh(new T.LatheGeometry(l.map(([r, h]) => new T.Vector2(r, h)), n), M(K, c), x, y, z);
  const silt = (K, s, w, h, x, y, z, a, o) => { const m = K.silt(s, w, h, o); m.position.set(x, y, z); m.rotation.y = a; K.g.add(m); };
  const SE = 0xf2e6c4, VA = 0xfaf7ee, OK = 0xd9b56a, RO = 0x3f7a5c, RT = 0x2f6248, KU = 0xd8ad3c, PU = 0x6a3020;
  const rist = (K, x, y, z, h) => { kast(K, KU, x - .08, y, z - .08, x + .08, y + h, z + .08); kast(K, KU, x - .07, y + h * .66, z - h * .28, x + .07, y + h * .76, z + h * .28); kast(K, KU, x - .06, y + h * .26, z - h * .17, x + .06, y + h * .33, z + h * .17); };
  const tornike = (K, x, z, y) => { K.mesh(new T.CylinderGeometry(1.15, 1.15, 2.4, 8), K.mat(SE), x, y + 1.2, z); sibul(K, VA, x, y + 2.3, z, [[1.35, 0], [1.35, .2], [1.15, .2]], 8); sibul(K, RO, x, y + 2.5, z, [[1.1, 0], [1.4, .7], [1.1, 1.5], [.35, 2.1], [.12, 2.6]], 10); rist(K, x, y + 5, z, 1.1); };
  // the four walls of one block with cornice and corner pilasters
  const plokk = (K, x0, z0, x1, z1, h) => { keha(K, SE, x0, z0, x1, z1, h, false); kast(K, VA, x0 - .25, h - .45, z0 - .25, x1 + .25, h, z1 + .25); kast(K, 0xb9a98c, x0 - .1, -.5, z0 - .1, x1 + .1, .7, z1 + .1); for (const x of [x0 - .08, x1 - .36]) for (const z of [z0 - .08, z1 - .36]) kast(K, VA, x, .7, z, x + .44, h - .45, z + .44); };
  const kere = (K, lahe) => {
    plokk(K, -6.8, -4.8, 10.2, 5, 9); plokk(K, -3.4, -8.5, 6.9, 8.6, 9); plokk(K, -13.2, -3, -6.8, 4.6, 8);
    kelp(K, RT, -7.1, -5.1, 10.5, 5.3, 9, 2.6); kelp(K, RT, -3.7, -8.8, 7.2, 8.9, 9.02, 2.7); kelp(K, RT, -13.5, -3.3, -6.6, 4.9, 8, 1.6);
    // round apse
    K.mesh(new T.CylinderGeometry(3.2, 3.2, 8.2, 12, 1, false, 0, PI), K.mat(SE), 10.2, 3.5, 0); sibul(K, RT, 10.2, 7.6, 0, [[3.45, 0], [.2, 2.2]], 16);
    // the big dome
    K.mesh(new T.CylinderGeometry(3.9, 4.1, 5, 8), K.mat(SE), 1.75, 12.6, 0).rotation.y = PI / 8;
    sibul(K, VA, 1.75, 15, 0, [[4.35, 0], [4.35, .35], [3.9, .35]], 16);
    sibul(K, RO, 1.75, 15.3, 0, [[4.05, 0], [3.95, 1.2], [3.3, 2.6], [2.1, 3.6], [.9, 4.15]], 16);
    K.mesh(new T.CylinderGeometry(.9, .9, 1.8, 8), K.mat(SE), 1.75, 20.1, 0); sibul(K, RO, 1.75, 21, 0, [[1.1, 0], [1.05, .5], [.7, 1], [.2, 1.3], [.08, 2]], 10); rist(K, 1.75, 22.9, 0, 1.8);
    if (lahe) for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; aken(K, 1.75 + Math.sin(a) * 3.72, 11.1, Math.cos(a) * 3.72, a, .9, 2.6, { kaar: 1 }); }
    for (const x of [-3.1, 6.6]) for (const z of [-6.3, 6.4]) tornike(K, x, z, 9.6);
    // west tower
    const tx = -10, tz = .8; keha(K, SE, tx - 3, tz - 3, tx + 3, tz + 3, 15, false); for (const y of [9.6, 14.5]) kast(K, VA, tx - 3.3, y, tz - 3.3, tx + 3.3, y + .5, tz + 3.3);
    for (const dx of [-2.9, 2.55]) for (const dz of [-3.08, 2.64]) kast(K, VA, tx + dx, 10.1, tz + dz, tx + dx + .45, 14.5, tz + dz + .45);
    K.mesh(new T.CylinderGeometry(2.4, 2.6, 4.4, 8), K.mat(SE), tx, 17.2, tz).rotation.y = PI / 8; sibul(K, VA, tx, 19.4, tz, [[2.8, 0], [2.8, .3], [2.4, .3]], 8);
    sibul(K, RO, tx, 19.7, tz, [[2.5, 0], [2.6, .9], [1.9, 2.1], [.9, 2.7], [.7, 3.6]], 12); K.mesh(new T.CylinderGeometry(.65, .65, 1.6, 8), K.mat(SE), tx, 24, tz); sibul(K, RO, tx, 24.8, tz, [[.95, 0], [.8, .7], [.3, 1.2], [.02, 7]], 10); rist(K, tx, 31.6, tz, 1.5);
    if (!lahe) return;
    for (const [a, dx, dz] of [[-H2, -3, 0], [H2, 3, 0], [0, 0, 3], [PI, 0, -3]]) { aken(K, tx + dx, 10.9, tz + dz, a, 1.3, 2.9, { kaar: 1, klaas: K.mat(0x2a2420) }); plaat(K, VA, tx + dx, 13.9, tz + dz, a, .04, [[-1.6, 0], [1.6, 0], [0, .9]]); }
    for (let i = 0; i < 4; i++) { const a = i * H2; aken(K, tx + Math.sin(a) * 2.34, 16.2, tz + Math.cos(a) * 2.34, a, .9, 2.2, { kaar: 1, klaas: K.mat(0x2a2420) }); }
    // windows and pediments
    for (const x of [-5.1, 8.5]) { aken(K, x, 2.2, 5, 0, 1.3, 3.6, { kaar: 1 }); aken(K, x, 2.2, -4.8, PI, 1.3, 3.6, { kaar: 1 }); }
    for (const [z, a] of [[8.6, 0], [-8.5, PI]]) { for (const x of [-1.6, 1.75, 5.1]) { aken(K, x, 2.2, z, a, 1.3, 3.8, { kaar: 1 }); aken(K, x, 6.9, z, a, .9, 1); } plaat(K, VA, 1.75, 9, z, a, .28, [[-5.2, 0], [5.2, 0], [0, 2.6]]); plaat(K, SE, 1.75, 9.3, z, a, .31, [[-4.2, 0], [4.2, 0], [0, 1.85]]); plaat(K, KU, 1.75, 9.6, z, a, .34, kaar(.9, .9)); }
    for (const z of [-1.6, 3.2]) aken(K, -13.2, 3.2, z, -H2, .8, 2.4, { kaar: 1 });
    for (const [z, a] of [[4.6, 0], [-3, PI]]) aken(K, -8.2, 2.4, z, a, 1, 2.8, { kaar: 1 });
    // west door with its frame
    plaat(K, VA, -13.2, 0, .8, -H2, .05, kaar(2.6, 3.9)); plaat(K, PU, -13.2, 0, .8, -H2, .1, kaar(1.9, 3.4)); plaat(K, 0x3a1c12, -13.2, 0, .8, -H2, .12, ruut(.07, 3.3)); plaat(K, VA, -13.2, 4.2, .8, -H2, .1, [[-1.8, 0], [1.8, 0], [0, 1.1]]);
    plaat(K, KU, -13.2, 5.6, .8, -H2, .08, kaar(1, 1.3)); plaat(K, 0x7a2a30, -13.2, 5.72, .8, -H2, .1, kaar(.7, 1));
  };
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .7);
  Koht({
    id: 'parnu_katariina_kirik', nimi: 'Katariina õigeusu kirik', x: -12882, z: 116249, a: .075, r: 20, kaugus: 450, etak: [87015], takso: [-12905.5, 116250, 0],
    valis(K) {
      kere(K, 1);
      K.takista(-6.8, -2, -4.8, 10.2, 12, 5); K.takista(-3.4, -2, -8.5, 6.9, 12, 8.6); K.takista(-13.2, -2, -3, -6.8, 12, 4.6); K.takista(10.2, -2, -2.8, 13.2, 8, 2.8);
      kast(K, 0xa89c88, -14.6, -.3, -.6, -13.2, .05, 2.2); K.pind(-14.6, -.6, -13.2, 2.2, .05);
      K.uks(-13.3, .8, -H2, { to: 'kirik', label: 'Astu kirikusse', w: 2 });
      K.tegu({ id: 'kuplid', x: -15, z: -2.6, r: 1.8, label: 'Loe kupleid', fn: () => { const n = K.o.kuplid = (K.o.kuplid || 0) + 1; K.G.say(K.G.P, ['üks suur, neli väikest', 'ja torn ka veel', 'kael on kange'][(n - 1) % 3], 2.4); if (n == 1) K.G.add(20, 'lugesid kuplid üle'); } });
    },
    kauge(K) { kere(K, 0); },
    sees: {
      kirik: { h: 8.6, valgus: { taevas: 0xfff0d8, maa: 0x7a6450 }, tee(K) {
        const G = () => K.G, o = K.o, ytle = (w, s) => G().say(w, s, 2.6), sein = K.mat(0xefe2c2, { emissive: 0x241f16 }), kuld = K.mat(KU, { emissive: 0x3a2a08 }), tuli = new T.MeshBasicMaterial({ color: 0xffd060 });
        const tk = (x0, z0, x1, z1, h = 2) => K.takista(x0, 0, z0, x1, h, z1);
        K.pind(-12.6, -2.4, -6, 4, 0); K.pind(-6.5, -4.4, 9.8, 4.6, 0); K.pind(-3, -8.1, 6.5, 8.2, 0);
        for (let i = 0; i < 28; i++) for (let j = 0; j < 21; j++) { const x = -12.6 + i * .8, z = -8.2 + j * .8; if ((x >= -3.2 && x < 6.4) || (z > -4.8 && z < 4.6 && x >= -6.4) || (z > -2.6 && z < 4 && x >= -12.7)) kast(K, (i + j) % 2 ? 0x8a5a40 : 0xc8b08a, x, -.1, z, x + .8, 0, z + .8); }
        for (const [a, b, c, d] of [[-12.7, -2.5, -6.5, -2.5], [-12.7, -2.5, -12.7, 4.1], [-12.7, 4.1, -6.5, 4.1], [-6.5, -4.5, -6.5, -2.5], [-6.5, 4.1, -6.5, 4.7], [-6.5, -4.5, -3.1, -4.5], [-6.5, 4.7, -3.1, 4.7], [-3.1, -8.2, -3.1, -4.5], [-3.1, 4.7, -3.1, 8.3], [-3.1, -8.2, 6.6, -8.2], [-3.1, 8.3, 6.6, 8.3], [6.6, -8.2, 6.6, -4.5], [6.6, 4.7, 6.6, 8.3], [6.6, -4.5, 9.9, -4.5], [6.6, 4.7, 9.9, 4.7], [9.9, -4.5, 9.9, 4.7]]) K.sein(a, b, c, d, { h: 7, m: sein, t: .2 });
        kast(K, 0xe8dab8, -12.8, 7, -8.4, 10, 7.1, 8.5);
        // painted dome with stars seen from below
        sibul(K, K.mat(0x24406e, { side: T.BackSide, emissive: 0x0c1830 }), 1.75, 5.6, 0, [[3.4, 0], [3, .6], [2, 1.05], [.1, 1.35]], 16); sibul(K, K.mat(KU, { side: T.DoubleSide, emissive: 0x3a2a08 }), 1.75, 5.55, 0, [[3.4, 0], [3.65, .05]], 24);
        for (let i = 0; i < 14; i++) { const a = i * 2.4, r = .5 + (i % 5) * .5; kast(K, tuli, 1.73 + Math.sin(a) * r, 6.45 - r * .25, Math.cos(a) * r - .03, 1.79 + Math.sin(a) * r, 6.49 - r * .25, Math.cos(a) * r + .03); }
        // tall windows
        for (const x of [-1.2, 4.7]) { aken(K, x, 2, -8.09, 0, 1.2, 3.6, { kaar: 1, klaas: K.mat(0x9ac4e0, { emissive: 0x5a7a90 }) }); aken(K, x, 2, 8.19, PI, 1.2, 3.6, { kaar: 1, klaas: K.mat(0x9ac4e0, { emissive: 0x5a7a90 }) }); }
        // icon wall: three tiers, royal doors in the middle
        const ikoon = (x, y, z, a, w, h, c) => { plaat(K, kuld, x, y - .1, z, a, .03, kaar(w + .24, h + .24)); plaat(K, c, x, y, z, a, .06, kaar(w, h)); plaat(K, 0x7a2a22, x, y, z, a, .08, [[-w * .36, 0], [w * .36, 0], [w * .18, h * .55], [-w * .18, h * .55]]); plaat(K, 0xe0b890, x, y + h * .58, z, a, .09, kaar(w * .3, w * .36)); plaat(K, KU, x, y + h * .55, z, a, .085, kaar(w * .5, w * .52)); };
        kast(K, 0x5a2c1c, 6.8, 0, -4.4, 7.1, 4.8, -.95); kast(K, 0x5a2c1c, 6.8, 0, .95, 7.1, 4.8, 4.6); kast(K, 0x5a2c1c, 6.8, 3.1, -.95, 7.1, 4.8, .95); tk(6.6, -4.5, 7.15, 4.7, 5);
        for (let i = -3; i <= 3; i++) { if (i) ikoon(6.78, .7, i * 1.25, -H2, .8, 1.9, [0x2a4a6a, 0x2e5a40, 0x8a6a30][Math.abs(i) - 1]); ikoon(6.78, 3.35, i * 1.2, -H2, .62, 1.05, 0x6a3a5a); }
        for (const z of [-.9, .05]) { plaat(K, kuld, 6.78, 0, z + .42, -H2, .04, kaar(.82, 2.9)); ikoon(6.74, 1.5, z + .42, -H2, .38, .6, 0x2a4a6a); }
        rist(K, 6.9, 4.8, 0, 1.3); for (const z of [-4, 4.2]) kast(K, kuld, 6.7, 0, z - .08, 6.85, 4.8, z + .08);
        // candle stand, candle table, icons on stands
        const leegid = []; const kuunlajalg = (x, z) => { K.mesh(new T.CylinderGeometry(.06, .18, 1, 8), kuld, x, .5, z); K.mesh(new T.CylinderGeometry(.45, .3, .12, 12), kuld, x, 1.04, z); K.ring(x, z, .45, 0, 1.3); for (let i = 0; i < 9; i++) { const a = i * 2.3, r = .08 + (i % 3) * .11, h = .14 + (i % 4) * .04; K.mesh(new T.CylinderGeometry(.015, .015, h, 5), K.mat(0xe8c070), x + Math.sin(a) * r, 1.1 + h / 2, z + Math.cos(a) * r); leegid.push([x + Math.sin(a) * r, 1.14 + h, z + Math.cos(a) * r, i]); } };
        kuunlajalg(5.3, -2.6); kuunlajalg(5.3, 2.6);
        const leek = leegid.map(([x, y, z, i]) => { const m = K.mesh(new T.ConeGeometry(.022, .08, 5), tuli, x, y, z); K.lahti(m); m.visible = i < 2; return m; });
        const sytt = n => leek.forEach((m, i) => m.visible = i % 9 < 2 + n);
        sytt(o.kuunlad || 0); K.tick((dt, t) => { for (let i = 0; i < leek.length; i++) leek[i].scale.y = 1 + Math.sin(t * 6 + i) * .12; });
        kast(K, PU, -8.6, 0, -2.35, -7, 1, -1.7, true); for (let i = 0; i < 12; i++) kast(K, 0xe8c070, -8.45 + i * .12, 1, -2.15, -8.42 + i * .12, 1.05, -1.85);
        const valve = K.inimene({ x: -7.8, z: -1.2, a: 0, nimi: 'memm Valve', pose: 'seisab', jutt: ['küünal on euro', 'võta peakate maha', 'sosista, kuplis kajab', 'ma valvan küünlaid ja sind'], look: { top: 0x3a3a4a, hair: 0xd8d8d8, age: 74, female: 1 } });
        for (const z of [-6.6, 6.8]) { kast(K, PU, 1.3, 0, z - .2, 2.2, 1.1, z + .2, true); ikoon(1.75, 1.15, z + (z < 0 ? .22 : -.22), z < 0 ? 0 : PI, .6, .85, 0x2a4a6a); }
        for (let i = 0; i < 3; i++) { ikoon(-1.5 + i * 3.2, 3, -8.08, 0, .7, .9, 0x2e5a40); ikoon(-1.5 + i * 3.2, 3, 8.18, PI, .7, .9, 0x6a3a5a); }
        // chandelier
        K.mesh(new T.CylinderGeometry(.025, .025, 1.8, 4), kuld, 1.75, 4.9, 0); K.mesh(new T.TorusGeometry(1.1, .05, 5, 20), kuld, 1.75, 4, 0).rotation.x = H2; for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2; K.mesh(new T.ConeGeometry(.04, .2, 5), tuli, 1.75 + Math.sin(a) * 1.1, 4.16, Math.cos(a) * 1.1); }
        for (const [x, z, a] of [[-2.6, -6.2, H2], [-2.6, 6.3, H2], [-12.2, 2.4, H2]]) { kast(K, 0x6a4028, x - .22, .42, z - .9, x + .22, .5, z + .9, true); for (const q of [-.8, .72]) kast(K, 0x4a2c1c, x - .18, 0, z + q, x + .18, .42, z + q + .08); K.iste(x, z, a, { h: .5 }); }
        K.uks(-12.55, .8, H2, { to: null, label: 'Mine välja', w: 2 }); plaat(K, PU, -12.55, 0, .8, H2, .05, kaar(2, 3.2));
        const isa = K.inimene({ x: 5.3, z: 0, a: -H2, nimi: 'preester isa Serafim', pose: 'seisab', jutt: ['rahu sulle', 'kirik on 1768. aastast', 'keisrinna kinkis, meie hoiame', 'seistes palvetamine on trenn', 'sinu opeli eest ka'], look: { top: 0x1a1a1e, hair: 0x8a8078, age: 57 } });
        K.tegu({ id: 'kuunal', x: 4.4, z: -2.6, r: 1.6, label: 'Süüta küünal (1 €)', fn: () => { if (!G().maksa(1)) return ytle(valve, 'täna saad võlgu, mõtle head'); o.kuunlad = Math.min(7, (o.kuunlad || 0) + 1); sytt(o.kuunlad); heli(K, 'sammud'); ytle(G().P, K.pick(['poiste terviseks', 'vanaema mälestuseks', 'et kõik koju jõuaks', 'et Torja jõuaks ka'])); if (o.kuunlad == 1) G().add(50, 'süütasid küünla'); } });
        K.tegu({ id: 'vaikus', x: 1.75, z: 0, r: 2, label: 'Seisa vaikselt', fn: () => { G().fx?.('choir'); ytle(G().P, '...'); G().hiljem?.(2.5, () => ytle(G().P, 'pea sai selgemaks')); if (!o.vaikus) { o.vaikus = 1; G().add(40, 'olid korraks vait'); } } });
        K.tegu({ id: 'onnistus', x: 4.4, z: 0, r: 1.3, label: 'Küsi õnnistust', fn: () => { ytle(isa, K.pick(['mine rahus', 'sõida vaikselt ja kaine peaga', 'hoia oma sõpru'])); if (!o.onn) { o.onn = 1; G().add(40, 'said õnnistuse'); } } });
        K.valgus(1.75, 4.5, 0, 0xffe4b0, 12, 22); K.valgus(-9, 3.4, .8, 0xffdca0, 5, 12); K.valgus(5.5, 2.4, 0, 0xffc880, 5, 9);
      } }
    }, tapp: []
  });
}
