// Pärnu Eliisabeti kirik (1747, spire 1750): long pale yellow baroque church with tall round windows, steep red roof and the west tower with a sharp spire; inside pews, altar, pulpit and the organ on its loft. Frame: the church, +x east, door in the tower.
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
  const SE = 0xefe0ae, VA = 0xfaf6ea, RK = 0x99503c, TU = 0x3c4a48, KU = 0xd4a83c, PU = 0x5a3020, KV = 0x9c938a;
  const rist = (K, x, y, z) => { kast(K, KU, x - .09, y, z - .09, x + .09, y + 2, z + .09); kast(K, KU, x - .08, y + 1.3, z - .55, x + .08, y + 1.48, z + .55); K.mesh(new T.SphereGeometry(.3, 8, 6), K.mat(KU), x, y, z); };
  const liseen = (K, x, z, h) => kast(K, VA, x - .3, .9, z - .3, x + .3, h, z + .3);
  const kere = (K, lahe) => {
    keha(K, SE, -12, -15, 8.4, 2, 10, false); keha(K, SE, -8.6, 1.8, 7.2, 20, 9, false); keha(K, SE, 8.4, -10.6, 13.6, -2.6, 8, false);
    for (const [x0, z0, x1, z1, h] of [[-12, -15, 8.4, 2, 10], [-8.6, 1.8, 7.2, 20, 9], [8.4, -10.6, 13.6, -2.6, 8]]) { kast(K, VA, x0 - .3, h - .5, z0 - .3, x1 + .3, h, z1 + .3); kast(K, KV, x0 - .12, -.5, z0 - .12, x1 + .12, .9, z1 + .12); }
    kelp(K, RK, -12.4, -15.4, 8.8, 2.4, 10, 7.5, 6); kelp(K, RK, -9, -4, 7.6, 20.4, 9.02, 6, 3.5); kelp(K, RK, 8, -11, 14, -2.2, 8, 3.6);
    // west tower
    const tx = -14.7, tz = -6.5; keha(K, SE, tx - 4, tz - 4, tx + 4, tz + 4, 20, false); kast(K, KV, tx - 4.12, -.5, tz - 4.12, tx + 4.12, .9, tz + 4.12);
    for (const y of [10, 19.5]) kast(K, VA, tx - 4.35, y, tz - 4.35, tx + 4.35, y + .55, tz + 4.35);
    for (const dx of [-3.9, 3.9]) for (const dz of [-3.9, 3.9]) liseen(K, tx + dx, tz + dz, 19.5);
    keha(K, SE, tx - 3, tz - 3, tx + 3, tz + 3, 26, false); kast(K, VA, tx - 3.3, 26, tz - 3.3, tx + 3.3, 26.5, tz + 3.3); for (const dx of [-2.9, 2.9]) for (const dz of [-2.9, 2.9]) { kast(K, VA, tx + dx - .25, 20, tz + dz - .25, tx + dx + .25, 26, tz + dz + .25); sibul(K, VA, tx + dx * 1.2, 20, tz + dz * 1.2, [[.3, 0], [.45, .7], [.1, 1.6]], 6); }
    sibul(K, TU, tx, 26.5, tz, [[3.9, 0], [2.9, 1], [2.6, 2.4], [1.5, 3.4], [1.4, 3.7]], 8); K.mesh(new T.CylinderGeometry(1.35, 1.35, 3, 8), K.mat(SE), tx, 31.6, tz); sibul(K, VA, tx, 33, tz, [[1.7, 0], [1.7, .25], [1.35, .25]], 8);
    sibul(K, TU, tx, 33.25, tz, [[1.6, 0], [1.7, .8], [.8, 1.7], [.55, 2.6], [.4, 3], [.03, 12]], 8); rist(K, tx, 45.4, tz);
    for (let i = 0; i < 4; i++) { const a = i * H2, s = Math.sin(a), c = Math.cos(a); aken(K, tx + s * 3, 21.6, tz + c * 3, a, 1.5, 3.4, { kaar: 1, klaas: K.mat(0x262220) }); aken(K, tx + s * 4, 12.4, tz + c * 4, a, 1.4, 4.4, { kaar: 1 }); plaat(K, VA, tx + s * 3, 24.3, tz + c * 3, a, .12, kaar(1.2, 1.2)); plaat(K, 0x1c1a18, tx + s * 3, 24.45, tz + c * 3, a, .15, kaar(.9, .9)); if (lahe) aken(K, tx + s * 1.33, 30.6, tz + c * 1.33, a, .6, 2, { kaar: 1, klaas: K.mat(0x262220) }); }
    if (!lahe) return;
    for (const x of [-8, -3.6, .8, 5.2]) aken(K, x, 2.2, -15, PI, 1.7, 6.2, { kaar: 1 });
    for (const x of [-10.2, -9.6]) liseen(K, x, -15, 9.5); for (const x of [-5.8, -1.4, 3, 8.2]) liseen(K, x, -15, 9.5);
    aken(K, -10.4, 2.2, 2, 0, 1.2, 5.6, { kaar: 1 });
    for (const z of [5.2, 9.6, 14, 18]) { aken(K, -8.6, 2.2, z, -H2, 1.5, 5, { kaar: 1 }); aken(K, 7.2, 2.2, z, H2, 1.5, 5, { kaar: 1 }); }
    for (const x of [-5, -.7, 3.6]) aken(K, x, 2.2, 20, 0, 1.5, 5, { kaar: 1 });
    plaat(K, VA, -.7, 9, 20, 0, .35, [[-8, 0], [8, 0], [0, 4.6]]); plaat(K, SE, -.7, 9.4, 20, 0, .38, [[-6.6, 0], [6.6, 0], [0, 3.5]]); plaat(K, klaas(K), -.7, 10, 20, 0, .41, kaar(1.4, 1.6));
    for (const z of [-8.6, -4.6]) aken(K, 13.6, 2.6, z, H2, 1.2, 4, { kaar: 1 });
    plaat(K, VA, -18.7, 0, -6.5, -H2, .05, kaar(3.2, 4.9)); plaat(K, PU, -18.7, 0, -6.5, -H2, .1, kaar(2.3, 4.2)); plaat(K, 0x2a140c, -18.7, 0, -6.5, -H2, .12, ruut(.08, 4)); plaat(K, VA, -18.7, 5.2, -6.5, -H2, .1, [[-2.1, 0], [2.1, 0], [0, 1.3]]); aken(K, -18.7, 7, -6.5, -H2, 1.4, 2.4, { kaar: 1 });
  };
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8), hiljem = (K, s, f) => K.G?.hiljem?.(s, f);
  Koht({
    id: 'parnu_elisabeti_kirik', nimi: 'Eliisabeti kirik', x: -12746, z: 116417, a: .085, r: 30, kaugus: 600, etak: [89506], takso: [-12771.5, 116412, 0],
    valis(K) {
      kere(K, 1);
      K.takista(-18.7, -2, -10.5, -12, 20, -2.5); K.takista(-12, -2, -15, 8.4, 12, 2); K.takista(-8.6, -2, 1.8, 7.2, 12, 20); K.takista(8.4, -2, -10.6, 13.6, 10, -2.6);
      kast(K, 0xa89c88, -20, -.3, -8.3, -18.7, .05, -4.7); K.pind(-20, -8.3, -18.7, -4.7, .05);
      K.uks(-18.85, -6.5, -H2, { to: 'kirik', label: 'Astu kirikusse', w: 2.4 });
      K.tegu({ id: 'tipp', x: -20, z: -3.5, r: 1.8, label: 'Vaata tornikikast', fn: () => { const n = K.o.tipp = (K.o.tipp || 0) + 1; K.G.say(K.G.P, ['terav nagu nõel', 'kukk vist vaatab mind', 'müts kukkus peast'][(n - 1) % 3], 2.4); if (n == 1) K.G.add(20, 'vahtisid torni'); } });
    },
    kauge(K) { kere(K, 0); },
    sees: {
      kirik: { h: 10, valgus: { taevas: 0xfff8ea, maa: 0x8a7a66 }, tee(K) {
        const G = () => K.G, o = K.o, ytle = (w, s) => G().say(w, s, 2.6), sein = K.mat(0xf2ecdc, { emissive: 0x24211b }), kuld = K.mat(KU, { emissive: 0x2a1e06 }), tuli = new T.MeshBasicMaterial({ color: 0xffd060 }), Y = 4.2;
        const tk = (x0, z0, x1, z1, y0 = 0, y1 = 2) => K.takista(x0, y0, z0, x1, y1, z1);
        K.pind(-17.6, -13.8, 7.8, 1, 0);
        for (let i = 0; i < 26; i++) kast(K, i % 2 ? 0x8d6b48 : 0x7d5c3c, -17.8 + i, -.1, -14, -16.8 + i, 0, 1.2); kast(K, 0x8f2e2c, -16, 0, -7.3, 3, .012, -5.7);
        for (const [a, b, c, d] of [[-17.8, -14, 8, -14], [-17.8, 1.2, 8, 1.2], [-17.8, -14, -17.8, 1.2], [8, -14, 8, 1.2]]) K.sein(a, b, c, d, { h: 10, m: sein, t: .3 });
        for (let i = 0; i < 26; i++) kast(K, i % 2 ? 0xd8c8a0 : 0xcdbb92, -17.8 + i, 9.9, -14, -16.8 + i, 10, 1.2);
        const hele = K.mat(0xa8cce4, { emissive: 0x607e92 });
        for (const x of [-8, -3.6, .8, 5.2]) { aken(K, x, 2.2, -13.84, 0, 1.7, 6.2, { kaar: 1, klaas: hele }); aken(K, x, 2.2, 1.04, PI, 1.7, 6.2, { kaar: 1, klaas: hele }); }
        // altar with the resurrection, rail, pulpit
        kast(K, 0xd8d0c0, 4.8, 0, -12, 7.8, .2, -1); K.pind(4.8, -12, 7.8, -1, .2);
        kast(K, PU, 7.4, .2, -9.2, 7.85, 6.8, -3.8); for (const z of [-9, -4]) { K.mesh(new T.CylinderGeometry(.22, .26, 5.4, 10), kuld, 7.2, 2.9, z); }
        plaat(K, kuld, 7.38, 1.9, -6.5, -H2, .02, kaar(3.2, 4.3)); plaat(K, 0x34507a, 7.38, 2.05, -6.5, -H2, .05, kaar(2.9, 4)); plaat(K, 0xf2d88a, 7.38, 3.3, -6.5, -H2, .07, kaar(1.5, 2.2)); plaat(K, 0xf6f2e6, 7.38, 2.9, -6.5, -H2, .09, [[-.5, 0], [.5, 0], [.2, 1.9], [-.2, 1.9]]); plaat(K, 0xe0b890, 7.38, 4.75, -6.5, -H2, .1, kaar(.36, .42)); for (const u of [-1, 1]) plaat(K, 0x6a3028, 7.38, 2.1, -6.5 + u, -H2, .09, kaar(.6, 1));
        kast(K, 0xf6f4ee, 6, .2, -7.8, 6.9, 1.2, -5.2); tk(6, -7.8, 6.9, -5.2); for (const z of [-7.4, -5.6]) { K.mesh(new T.CylinderGeometry(.04, .07, .5, 6), kuld, 6.4, 1.45, z); K.mesh(new T.ConeGeometry(.035, .12, 5), tuli, 6.4, 1.77, z); }
        for (const [z0, z1] of [[-12, -8], [-5, -1]]) { kast(K, VA, 4.75, .85, z0, 4.95, 1, z1); for (let z = z0 + .2; z < z1; z += .55) kast(K, VA, 4.8, .2, z, 4.9, .85, z + .12); tk(4.75, z0, 4.95, z1); }
        K.mesh(new T.CylinderGeometry(.3, .25, 1.6, 8), K.mat(PU), 3.6, .8, -12.4); K.mesh(new T.CylinderGeometry(1, .5, 1.3, 8), K.mat(PU), 3.6, 2.25, -12.4); kast(K, kuld, 2.6, 2.9, -13.4, 4.6, 3, -11.4); K.mesh(new T.CylinderGeometry(1.2, 1.2, .25, 8), K.mat(PU), 3.6, 4.6, -12.7); K.ring(3.6, -12.4, 1, 0, 3);
        // pews in two blocks
        for (let i = 0; i < 7; i++) for (const [z0, z1] of [[-12, -8.2], [-4.8, -1]]) { const x = -10.5 + i * 1.8; kast(K, 0x9a7248, x - .25, .4, z0, x + .25, .48, z1); kast(K, 0x8a623c, x - .33, .48, z0, x - .23, 1.05, z1); for (const z of [z0, z1 - .1]) kast(K, 0x6a4a2c, x - .33, 0, z, x + .25, .9, z + .1); tk(x - .33, z0, x + .25, z1, 0, 1); }
        for (const [x, z] of [[-10.5, -8.6], [-5.1, -4.4], [.3, -8.6], [.3, -4.4]]) K.iste(x, z, H2, { h: .48 });
        // organ loft at the west end
        kast(K, 0xf2ecdc, -17.65, Y - .35, -13.85, -13, Y, 1.05); K.pind(-17.6, -13.8, -13.1, 1, Y); kast(K, PU, -13.15, Y + .9, -13.85, -13, Y + 1.05, 1.05); for (let z = -13.6; z < 1; z += .6) kast(K, VA, -13.12, Y, z, -13.04, Y + .9, z + .14); tk(-13.2, -13.85, -13, 1.05, Y, Y + 1.4);
        for (const z of [-10, -2.8]) { K.mesh(new T.CylinderGeometry(.2, .2, Y - .35, 8), K.mat(VA), -13.4, (Y - .35) / 2, z); K.ring(-13.4, z, .25, 0, 3.5); }
        for (const z of [-10.4, -2.6]) { kast(K, VA, -17.6, Y, z - 1.5, -16.6, Y + 2.2, z + 1.5); kast(K, kuld, -17.6, Y + 2.2, z - 1.6, -16.55, Y + 2.35, z + 1.6); for (let i = 0; i < 9; i++) { const h = 2.9 - Math.abs(i - 4) * .3; K.mesh(new T.CylinderGeometry(.11, .11, h, 7), K.mat(0xc4ccd2), -16.9, Y + 2.35 + h / 2, z - 1.2 + i * .3); } kast(K, VA, -17.2, Y + 5.3, z - 1.6, -16.6, Y + 5.55, z + 1.6); tk(-17.6, z - 1.6, -16.6, z + 1.6, Y, Y + 3); }
        kast(K, PU, -16.2, Y, -7.4, -15.4, Y + 1.05, -5.6); kast(K, 0xf4eede, -15.45, Y + .8, -7.1, -15.3, Y + .86, -5.9); tk(-16.2, -7.4, -15.4, -5.6, Y, Y + 1.2); kast(K, PU, -14.75, Y, -6.9, -14.4, Y + .5, -6.1);
        const hyppa = (x, y, z, a) => { const g = G(), c = g.koht?.(K, x, z, a, y); if (c) { g.P.p.set(c.x, c.y + .05, c.z); g.P.face = c.face; g.P.v.set(0, 0, 0); heli(K, 'sammud'); } };
        aken(K, -17.6, 0, -12.4, H2, 1.3, 2.6, { kaar: 1, klaas: K.mat(PU) });
        K.tegu({ id: 'yles', x: -16.6, z: -12.4, r: 1.3, label: 'Mine oreli juurde', fn: () => hyppa(-15, Y, -11, 0) });
        K.tegu({ id: 'alla', x: -15, z: -11, y: Y, r: 1.3, label: 'Mine alla', fn: () => hyppa(-16.4, 0, -12, H2) });
        K.uks(-17.55, -6.5, H2, { to: null, label: 'Mine välja', w: 2.4 }); plaat(K, PU, -17.6, 0, -6.5, H2, .05, kaar(2.4, 3.6));
        for (const x of [-6, 1]) { K.mesh(new T.CylinderGeometry(.025, .025, 3.4, 4), kuld, x, 8.2, -6.5); K.mesh(new T.SphereGeometry(.3, 8, 6), kuld, x, 6.4, -6.5); K.mesh(new T.TorusGeometry(.9, .04, 5, 18), kuld, x, 6.5, -6.5).rotation.x = H2; for (let i = 0; i < 8; i++) K.mesh(new T.ConeGeometry(.045, .22, 5), tuli, x + Math.sin(i * PI / 4) * .9, 6.66, -6.5 + Math.cos(i * PI / 4) * .9); }
        // people
        const org = K.inimene({ x: -15.2, z: -4.4, y: Y, a: PI, nimi: 'organist Liis', pose: 'seisab', jutt: ['orel on 1929. aastast', 'Riiast toodud, häälestan siiamaani', 'jalgadega mängin ka', 'vile number seitse streigib'], look: { top: 0x3a2a4a, hair: 0x7a4a2a, glasses: 1, age: 36, female: 1 } });
        const opet = K.inimene({ x: 3.6, z: -3.4, a: -H2, nimi: 'õpetaja Toomas', pose: 'seisab', jutt: ['tere tulemast', 'Eliisabet oli keisrinna, mitte mu tädi', 'torn on linna teravaim asi', 'pingil võib istuda, magada ka vaikselt'], look: { top: 0x121214, hair: 0x6a5a4a, age: 49 } });
        K.inimene({ x: -6.9, z: -2.4, a: H2, nimi: 'memm Leida', pose: 'istub', jutt: ['ootan orelit', 'su sõbral oli särk pahupidi', 'siin on jahe ja hea'], look: { top: 0x4a5a4a, hair: 0xe0e0e0, age: 79, female: 1 } });
        const mang = (n) => { for (const s of [0, 1.3, 2.6, 3.9]) hiljem(K, s, () => heli(K, 'orel')); o.orel = (o.orel || 0) + n; };
        K.tegu({ id: 'orel', x: -14.4, z: -6.5, y: Y, r: 1.4, label: 'Mängi orelit', fn: () => { mang(1); ytle(G().P, 'TÜÜ DÜÜ DÜÜÜ'); hiljem(K, 3, () => ytle(org, K.o.orel > 1 ? 'jälle see üks sõrm' : 'peaaegu koraal')); if (o.orel == 1) G().add(100, 'mängisid Eliisabeti orelit'); } });
        K.tegu({ id: 'palu', x: -12, z: -6.5, r: 1.8, label: 'Palu organisti mängida', fn: () => { mang(0); ytle(org, K.pick(['istu ja kuula', 'see on su sõpradele', 'vaikne lugu, pea puhkab'])); if (!o.kuulas) { o.kuulas = 1; hiljem(K, 4, () => G().add(40, 'kuulasid orelit lõpuni')); } } });
        K.tegu({ id: 'altar', x: 4, z: -6.5, r: 1.4, label: 'Vaata altarimaali', fn: () => ytle(G().P, K.pick(['ilus pilt. Hollandist toodud', 'tema tõusis, mina hommikul ei suutnud', 'kuld läigib'])) });
        K.valgus(-4, 6, -6.5, 0xfff0d0, 14, 28); K.valgus(5, 4, -6.5, 0xffe4b8, 8, 14); K.valgus(-15.5, Y + 3, -6.5, 0xffe8c0, 6, 12);
      } }
    }, tapp: []
  });
}
