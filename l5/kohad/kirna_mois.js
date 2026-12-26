// Kirna mõis: the pink two-storey manor with white pilasters, a columned middle and a dark roof, the park with energy benches and a stone circle; inside a hall with a coffee counter and a crystal room where one lies on the bench and feels the energy. Frame: the middle of the front, +z out (north east).
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, SE = 0xdc9a90, VA = 0xf6f2e8, KT = 0x4e5258, TU = 0x4a2e1c, KU = 0xc9a03a, AK = 0x3a4a5c, H = 9.6;
  // triangles gathered by colour, one mesh each at the end
  const Pliiats = K => {
    const B = new Map();
    const kolm = (m, a, b, c) => { let q = B.get(m); if (!q) B.set(m, q = []); q.push(...a, ...b, ...c); };
    const nel = (m, a, b, c, d) => { kolm(m, a, b, c); kolm(m, a, c, d); };
    const sein = (m, x0, z0, x1, z1, y0, y1) => nel(m, [x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0]);
    const box = (m, x0, y0, z0, x1, y1, z1) => { sein(m, x0, z1, x1, z1, y0, y1); sein(m, x1, z0, x0, z0, y0, y1); sein(m, x1, z1, x1, z0, y0, y1); sein(m, x0, z0, x0, z1, y0, y1); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); };
    // a window on a wall from (x0, z0) to (x1, z1), seen from where it runs to the right, u metres along
    const aken = (x0, z0, x1, z1, u, y, w, h, klaas = AK, raam = VA) => { const L = Math.hypot(x1 - x0, z1 - z0), tx = (x1 - x0) / L, tz = (z1 - z0) / L, lapp = (m, v, y, w, h, d) => { const x = x0 + tx * v - tz * d, z = z0 + tz * v + tx * d; sein(m, x - tx * w / 2, z - tz * w / 2, x + tx * w / 2, z + tz * w / 2, y, y + h); }; lapp(raam, u, y - .15, w + .35, h + .3, .03); lapp(klaas, u, y, w, h, .05); lapp(raam, u, y, .08, h, .07); lapp(raam, u, y + h * .68, w, .08, .07); lapp(raam, u, y + h + .25, w + .5, .18, .1); };
    const lopp = K => { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q, 3)); g.computeVertexNormals(); K.mesh(g, K.mat(m)); } B.clear(); };
    return { kolm, nel, sein, box, aken, lopp };
  };
  // the outline, clockwise seen from the front
  const R = [[-25.3, -2.6], [-7.7, -2.6], [-7.7, 0], [7.5, 0], [7.5, -2.4], [25.3, -2.4], [25.3, -21.6], [-25.3, -21.6]];
  const kere = (P, lahe) => {
    R.forEach(([x0, z0], i) => {
      const [x1, z1] = R[(i + 1) % R.length], L = Math.hypot(x1 - x0, z1 - z0), tx = (x1 - x0) / L, tz = (z1 - z0) / L;
      P.sein(SE, x0, z0, x1, z1, -2, H); if (!lahe) return;
      const d = (m, y0, y1, o) => P.sein(m, x0 - tz * o, z0 + tx * o, x1 - tz * o, z1 + tx * o, y0, y1); d(0x9a9080, -2, .8, .06); d(VA, 4.7, 5, .09); d(VA, H - .45, H, .12);
      for (let k = 0, n = Math.floor(L / 3.2); k < n; k++) { const u = (k + .5) * L / n; if (!(i == 2 && Math.abs(u - L / 2) < 1.8)) P.aken(x0, z0, x1, z1, u, 1.5, 1.35, 2.3); P.aken(x0, z0, x1, z1, u, 5.9, 1.35, 2.4); }
      for (const u of [.3, L - .3]) if (L > 4) P.sein(VA, x0 + tx * (u - .3) - tz * .08, z0 + tz * (u - .3) + tx * .08, x0 + tx * (u + .3) - tz * .08, z0 + tz * (u + .3) + tx * .08, .8, H - .45);
    });
    // the hipped roof
    const a = [-14, H + 5, -12], b = [14, H + 5, -12]; P.nel(KT, [-25.8, H, -2], [25.8, H, -2], b, a); P.nel(KT, [25.8, H, -22.1], [-25.8, H, -22.1], a, b); P.kolm(KT, [25.8, H, -2], [25.8, H, -22.1], b); P.kolm(KT, [-25.8, H, -22.1], [-25.8, H, -2], a);
    // the middle: a pediment with a round window
    P.sein(SE, -7.8, .06, 7.6, .06, H, H + .3); P.kolm(SE, [-7.8, H + .3, .06], [7.6, H + .3, .06], [-.1, H + 3.4, .06]); P.nel(KT, [-8.1, H + .3, .2], [-.1, H + 3.7, .2], [-.1, H + 3.7, -9], [-8.1, H + .3, -9]); P.nel(KT, [-.1, H + 3.7, .2], [7.9, H + .3, .2], [7.9, H + .3, -9], [-.1, H + 3.7, -9]);
    for (const s of [-1, 1]) { const p = [-.1 + s * 8, H + .2, .25], q = [-.1, H + 3.55, .25], r = [-.1, H + 3.9, .25], t = [-.1 + s * 8, H + .55, .25]; s < 0 ? P.nel(VA, p, q, r, t) : P.nel(VA, q, p, t, r); }
    for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2, b = (i + 1) / 10 * PI * 2; P.kolm(VA, [-.1, H + 1.4, .09], [-.1 + Math.cos(a) * .85, H + 1.4 + Math.sin(a) * .85, .09], [-.1 + Math.cos(b) * .85, H + 1.4 + Math.sin(b) * .85, .09]); P.kolm(AK, [-.1, H + 1.4, .11], [-.1 + Math.cos(a) * .65, H + 1.4 + Math.sin(a) * .65, .11], [-.1 + Math.cos(b) * .65, H + 1.4 + Math.sin(b) * .65, .11]); }
    for (const x of [-18, -8, 8, 18]) P.box(VA, x, H + 2, -12.5, x + 1.1, H + 6, -11.4);
    P.sein(VA, -1.7, .09, 1.5, .09, 0, 3.9); P.sein(0x6a3a2a, -1.4, .11, 1.2, .11, 0, 3.4); P.sein(TU, -.12, .13, -.08, .13, 0, 3.4); P.sein(KU, .08, .15, .18, .15, 1.2, 1.3);
  };
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8);
  const teo = (K, id, x, z, y, label, fn, p, tegi) => K.tegu({ id, x, z, y, r: 1.4, label, fn: () => { const n = K.o[id] = (K.o[id] || 0) + 1; fn(n, K.G); if (n == 1 && p) K.G.add(p, tegi); } });
  // a room with a floor, walls, a ceiling and collisions
  const tuba = (K, P, x0, x1, z0, z1, h, sein, p1, p2) => {
    const S = K.mat(sein, { emissive: 0x2a2224 });
    K.pind(x0, z0, x1, z1, 0);
    for (let i = 0, n = Math.round((x1 - x0) / .9); i < n; i++) { const a = x0 + i * (x1 - x0) / n, b = x0 + (i + 1) * (x1 - x0) / n; P.nel(i % 2 ? p1 : p2, [a, 0, z1], [b, 0, z1], [b, 0, z0], [a, 0, z0]); }
    for (const [ax, az, bx, bz] of [[x1, z1, x0, z1], [x0, z0, x1, z0], [x0, z1, x0, z0], [x1, z0, x1, z1]]) { P.sein(S, ax, az, bx, bz, 0, h); const L = Math.hypot(bx - ax, bz - az), tx = (bx - ax) / L, tz = (bz - az) / L; P.sein(VA, ax - tz * .03, az + tx * .03, bx - tz * .03, bz + tx * .03, h - .25, h); P.sein(VA, ax - tz * .02, az + tx * .02, bx - tz * .02, bz + tx * .02, 0, .25); }
    P.nel(0xf4f0e6, [x0, h, z0], [x1, h, z0], [x1, h, z1], [x0, h, z1]);
    K.takista(x0 - .5, -1, z0, x0, h, z1); K.takista(x1, -1, z0, x1 + .5, h, z1); K.takista(x0, -1, z0 - .5, x1, h, z0); K.takista(x0, -1, z1, x1, h, z1 + .5);
  };
  const uksetaust = (P, x, z, a, w, h) => { const c = Math.cos(a), s = Math.sin(a), F = (m, w, h, d) => P.sein(m, x - c * w / 2 + s * d, z + s * w / 2 + c * d, x + c * w / 2 + s * d, z - s * w / 2 + c * d, 0, h); F(VA, w + .25, h + .12, .03); F(0x6a3a2a, w, h, .05); F(TU, .04, h, .07); };
  const kristall = (K, x, y, z, s, c) => { const m = K.mesh(new T.ConeGeometry(.16 * s, .9 * s, 6), K.mat(c, { emissive: c, emissiveIntensity: .35 }), x, y + .45 * s, z); m.rotation.z = (x * 7 % 3 - 1) * .12; return m; };

  Koht({
    id: 'kirna_mois', nimi: 'Kirna mõis', x: 43231.5, z: 63629.4, a: 0.986, r: 55, kaugus: 450, etak: [258330], takso: [43243, 63620, -0.65],
    valis(K) {
      const G = () => K.G, P = Pliiats(K), maa = (x, z) => K.G?.W?.ground ? K.G.W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      kere(P, 1);
      // four white columns under the pediment
      for (const x of [-5.6, -2.8, 2.6, 5.4]) { K.mesh(new T.CylinderGeometry(.34, .4, H + 1, 10), K.mat(VA), x, (H - 1) / 2, 1.1); P.box(VA, x - .5, H - .1, .05, x + .5, H + .3, 1.6); K.ring(x, 1.1, .42, -2, H); }
      P.box(VA, -6.2, H - .1, 0, 6, H + .3, 1.3);
      // the energy bench and the circle of stones in the park
      { const x = -11, z = 8, y = maa(x, z); P.box(0x8a6a48, x - 1.2, y + .4, z - .3, x + 1.2, y + .5, z + .3); for (const q of [-1.1, 1]) P.box(0x6a4a30, x + q, y - .3, z - .25, x + q + .1, y + .4, z + .25); P.box(0x8a6a48, x - 1.2, y + .55, z - .4, x + 1.2, y + 1, z - .32); K.takista(x - 1.2, y - .3, z - .4, x + 1.2, y + .45, z + .3); K.iste(x, z, 0, { h: .5, y }); kristall(K, x - 1.6, y, z, 1, 0x9a70d0); kristall(K, x + 1.6, y, z, .8, 0x70b0d0);
        teo(K, 'pink', x, z + 1.3, y, 'Katsu energiapinki', (n, g) => g.say(g.P, ['pink on külm', 'midagi nagu surises', 'see oli telefon'][(n - 1) % 3], 2.4), 30, 'katsusid energiapinki'); }
      const cx = 11, cz = 9, cy = maa(cx, cz); for (let i = 0; i < 9; i++) { const a = i / 9 * PI * 2 + .4, x = cx + Math.sin(a) * 2.2, z = cz + Math.cos(a) * 2.2, y = maa(x, z), r = .3 + i % 3 * .08; K.mesh(new T.DodecahedronGeometry(r), K.mat(0x8a8a82), x, y + r * .6, z); if (r > .4) K.ring(x, z, r, y - .5, y + .8); }
      teo(K, 'ring', cx, cz, cy, 'Seisa kivide keskel', (n, g) => g.say(g.P, ['tallad soojad v', 'midagi ei tunne', 'või siiski... näljane'][(n - 1) % 3], 2.6), 50, 'seisid energiaringis');
      for (let i = 0; i < 6; i++) { const a = .2 + i, b = a + 1, h = (x, z) => [x, maa(x, z) + .04, z]; P.nel(0xbcae8c, h(-1.8, b), h(1.6, b), h(1.6, a), h(-1.8, a)); }
      P.lopp(K);
      K.takista(-25.3, -3, -21.6, 25.3, H, -2.6); K.takista(-7.7, -3, -2.6, 7.5, H, 0);
      K.pind(-1.6, -.1, 1.4, 1.6, (x, z) => Math.max(maa(x, z), z < .8 ? .04 : -9));
      K.uks(-.1, .16, 0, { to: 'hall', label: 'Astu mõisa', w: 2.6, y: Math.max(0, maa(-.1, 1)) });
    },
    kauge(K) { World.ground(43231.5, 63629.4); const P = Pliiats(K); kere(P, 0); P.lopp(K); },
    sees: {
      hall: { h: 4.6, valgus: { taevas: 0xfff0e4, maa: 0x8a6a62 }, tee(K) {
        const P = Pliiats(K);
        tuba(K, P, -8, 8, -13, -.6, 4.6, 0xe4aea4, 0x8a6240, 0x9a7048);
        for (const x of [-5.5, -3.2, 3, 5.3]) P.aken(8, -.6, -8, -.6, 8 - x, 1.1, 1.3, 2.4, 0xbcd4e4);
        uksetaust(P, -.1, -.6, PI, 2.4, 3.4); K.uks(-.1, -.72, PI, { to: null, label: 'Mine välja', w: 2.2 });
        uksetaust(P, -8, -7, H2, 1.8, 3); K.uks(-7.9, -7, H2, { to: 'kristall', label: 'Mine kristallituppa', w: 1.6 });
        // pointed arches on the far wall, as the old hall has
        for (const x of [-4.5, 0, 4.5]) { const p = i => { const k = -Math.cos(i / 8 * PI); return [x + k * 1.6, 2.4 + (1 - Math.abs(k)) ** .7 * 1.6]; }; for (let i = 0; i < 8; i++) { const [ax, ay] = p(i), [bx, by] = p(i + 1); P.nel(VA, [ax, ay, -12.96], [bx, by, -12.96], [bx, by + .18, -12.96], [ax, ay + .18, -12.96]); } for (const s of [-1.6, 1.44]) P.box(VA, x + s, 0, -13, x + s + .16, 2.5, -12.92); }
        // the coffee counter and two small tables
        P.box(0x6a3f22, 3, 0, -11.2, 7, 1.02, -10.4); P.box(VA, 2.9, 1.02, -11.3, 7.1, 1.1, -10.3); K.takista(2.9, -1, -11.3, 7.1, 1.15, -10.3);
        P.box(0x3a3a3c, 6, 1.1, -11.1, 6.7, 1.55, -10.6); for (let i = 0; i < 3; i++) P.box(VA, 3.4 + i * .35, 1.1, -10.75, 3.54 + i * .35, 1.22, -10.6); P.box(0xd8a860, 4.8, 1.1, -10.9, 5.3, 1.26, -10.5);
        for (const [x, z] of [[-4.5, -4], [4.2, -5]]) { K.mesh(new T.CylinderGeometry(.55, .55, .05, 14), K.mat(VA), x, .74, z); K.mesh(new T.CylinderGeometry(.05, .16, .74, 8), K.mat(0x3a3a3c), x, .37, z); K.ring(x, z, .5, -1, .8); for (const q of [-1, 1]) { const X = x + q * .95; P.box(0x8a2a48, X - .24, .42, z - .24, X + .24, .5, z + .24); P.box(TU, X + q * .2, .5, z - .24, X + q * .26, 1.1, z + .24); P.box(TU, X - .04, 0, z - .04, X + .04, .42, z + .04); K.iste(X, z, -q * H2, { h: .48 }); } }
        for (const x of [-6.8, -1.8]) { P.box(0x8a5a3a, x - .25, 0, -12.6, x + .25, .5, -12.1); K.mesh(new T.SphereGeometry(.45, 8, 6), K.mat(0x3a6a3a), x, .9, -12.35); K.ring(x, -12.35, .45, -1, 1.3); }
        P.lopp(K); K.valgus(0, 4, -6.5, 0xffe2c8, 11, 20); K.valgus(5, 2.8, -10.5, 0xffd8a8, 4, 8);
        const riina = K.inimene({ x: 5, z: -12, a: 0, nimi: 'perenaine Riina', pose: 'tootab', jutt: ['tere tulemast mõisa', 'kevadel on tulpe meri', 'kristallituba on vasakul', 'energia on tasuta. kohv mitte', 'vanasti oli siin kool'], look: { top: 0x9a4a6a, hair: 0x6a3a22, female: 1, age: 47 } });
        const ost = (id, x, label, hind, utle, p, tegi) => teo(K, id, x, -9.5, 0, label, (n, g) => { if (!g.maksa?.(hind)) { K.o[id]--; return g.say(riina, 'raha enne', 2); } g.fx?.('gulp'); g.say(g.P, utle, 2.4); if (n == 1) g.add(p, tegi); });
        ost('kohv', 3.7, 'Joo kohvi (2 €)', 2, 'see energia mõjub', 50, 'jõid mõisas kohvi');
        ost('kook', 5.8, 'Söö kooki (3 €)', 3, 'aura läks magusaks', 60, 'sõid mõisa kooki');
        teo(K, 'kaared', -4.5, -11.4, 0, 'Uuri teravkaari', (n, g) => g.say(n > 1 ? riina : g.P, ['nagu kirikus', 'uhked jah, ise värvisime'][Math.min(1, n - 1)], 2.4), 30, 'uurisid võlvkaari');
      } },
      kristall: { h: 4, valgus: { taevas: 0xd8c8ff, maa: 0x4a3a5a }, tee(K) {
        const P = Pliiats(K), o = K.o;
        tuba(K, P, -17, -9.5, -12, -3, 4, 0x6a5a9a, 0x3a3450, 0x423a58);
        uksetaust(P, -9.5, -7, -H2, 1.8, 3); K.uks(-9.6, -7, -H2, { to: 'hall', label: 'Tagasi halli', w: 1.6 });
        // the bench in the middle, crystals in the corners, a bowl, stars above
        P.box(0x8a6a48, -14.6, .38, -8.2, -12.2, .46, -7.3); P.box(0xc8b8e8, -14.55, .46, -8.15, -12.25, .54, -7.35); for (const x of [-14.5, -12.4]) P.box(TU, x, 0, -8.1, x + .1, .38, -7.4); K.takista(-14.6, -1, -8.2, -12.2, .55, -7.3);
        const kr = []; for (const [x, z, c] of [[-16.2, -11.2, 0x9a70d0], [-10.3, -11.2, 0x70b0d0], [-16.2, -3.8, 0xd070a0], [-13.4, -11.4, 0x90d0b0]]) { for (let i = 0; i < 3; i++) kr.push(kristall(K, x + (i - 1) * .3, 0, z + (i % 2) * .2, i == 1 ? 1.7 : 1, c)); K.ring(x, z, .6, -1, 1.6); }
        for (let i = 0; i < 26; i++) { const x = -16.6 + (i * 37 % 66) / 10, z = -11.6 + (i * 53 % 80) / 10; P.nel(0xfff6c8, [x, 3.98, z], [x + .07, 3.98, z], [x + .07, 3.98, z + .07], [x, 3.98, z + .07]); }
        const pall = new T.Mesh(new T.SphereGeometry(.22, 10, 8), new T.MeshBasicMaterial({ color: 0xc8b0ff })); pall.position.set(-11.6, 1.05, -10); K.g.add(pall); K.lahti(pall);
        P.box(TU, -11.85, 0, -10.25, -11.35, .82, -9.75); K.takista(-11.85, -1, -10.25, -11.35, 1.1, -9.75);
        let soe = 0; K.tick((dt, t) => { soe = Math.max(0, soe - dt); pall.scale.setScalar(1 + Math.sin(t * (soe ? 5 : 1.2)) * (soe ? .25 : .05)); });
        P.lopp(K); K.valgus(-13, 3, -7.5, 0xc8a8ff, 8, 14);
        const tarmo = K.inimene({ x: -15.8, z: -7.8, a: H2, nimi: 'energiamees Tarmo', pose: 'seisab', jutt: ['hinga sisse. välja', 'telefon tühjaks, keha täis', 'ametlikult pole tõestatud', 'mina tunnen. vahel', 'Kak peaks siin magama'], look: { top: 0xd8d0c0, hair: 0x8a7a68, age: 52 } });
        teo(K, 'energia', -13.4, -6.4, 0, 'Tunneta energiat', (n, g) => { soe = 4; heli(K, 'orel'); g.fx?.('choir'); g.say(g.P, ['varbad surisevad', 'näen lillat', 'see on uni', 'tunnen... pitsat'][(n - 1) % 4], 2.8); if (n > 1) g.say(tarmo, 'väga hea, hoia seda', 2.4); }, 90, 'tunnetasid energiat');
        teo(K, 'pall', -11.6, -8.9, 0, 'Puuduta kuuli', (n, g) => { soe = 3; g.say(g.P, ['soe!', 'tuleviku näitab v', 'näitab ainult mu nägu'][(n - 1) % 3], 2.4); }, 40, 'puudutasid kristallkuuli');
        teo(K, 'kivi', -15, -10.4, 0, 'Kallista kristalli', (n, g) => g.say(g.P, ['terav sõber', 'ta ei kallista vastu'][(n - 1) % 2], 2.4), 30, 'kallistasid kristalli');
      } }
    }, tapp: []
  });
}
