// St Mary church in Tartu: pale classicist hall with a red roof and the rebuilt tower with grey spire and golden cock; inside the nave with pews and altar and the bell room.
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
        ketas(c, u, y, r, o, n = 12) { for (let i = 0; i < n; i++) { const a = i / n * PI * 2, b = (i + 1) / n * PI * 2; kolm(c, at(u, y, o), at(u + Math.cos(a) * r, y + Math.sin(a) * r, o), at(u + Math.cos(b) * r, y + Math.sin(b) * r, o)); } },
        kaar(c, u, y, w, h, o, n = 7) { for (let i = 0; i < n; i++) { const a = i / n * PI, b = (i + 1) / n * PI; kolm(c, at(u, y, o), at(u + Math.cos(a) * w / 2, y + Math.sin(a) * h, o), at(u + Math.cos(b) * w / 2, y + Math.sin(b) * h, o)); } },
        aken(u, y, w, h, raam = 0xf2eee2, klaas = 0x3d5264, kaar = 0) { e.plaat(raam, u - w / 2 - .12, u + w / 2 + .12, y - .14, y + h + .12, .03); e.plaat(klaas, u - w / 2, u + w / 2, y, y + h, .05); e.plaat(raam, u - .035, u + .035, y, y + h, .07); e.plaat(raam, u - w / 2, u + w / 2, y + h * .66, y + h * .66 + .06, .07); if (kaar) { e.kaar(raam, u, y + h + .1, w + .28, w / 2 + .14, .04); e.kaar(klaas, u, y + h + .1, w, w / 2, .06); } } }; return e; },
      ymber(pts, fn) { let s = 0; pts.forEach(([x, z], i) => { const [a, b] = pts[(i + 1) % pts.length]; s += x * b - a * z; }); const l = s > 0 ? [...pts].reverse() : pts; l.forEach(([x, z], i) => { const [a, b] = l[(i + 1) % l.length]; fn(P.sein(x, z, a, b), i); }); },
      lagi(c, pts, y) { for (const t of T.ShapeUtils.triangulateShape(pts.map(([x, z]) => new T.Vector2(x, z)), [])) { const [a, b, d] = t.map(i => [pts[i][0], y, pts[i][1]]); if ((b[2] - a[2]) * (d[0] - a[0]) - (b[0] - a[0]) * (d[2] - a[2]) > 0) kolm(c, a, b, d); else kolm(c, a, d, b); } },
      kelp(c, x0, z0, x1, z1, y, h, o = .4, k = 1) { x0 -= o; x1 += o; z0 -= o; z1 += o; const Y = y + h, lai = x1 - x0 >= z1 - z0, d = (lai ? z1 - z0 : x1 - x0) / 2 * k, a = lai ? [x0 + d, Y, (z0 + z1) / 2] : [(x0 + x1) / 2, Y, z0 + d], b = lai ? [x1 - d, Y, (z0 + z1) / 2] : [(x0 + x1) / 2, Y, z1 - d], p = [x0, y, z1], q = [x1, y, z1], r = [x1, y, z0], s = [x0, y, z0]; if (lai) { nel(c, p, q, b, a); nel(c, r, s, a, b); kolm(c, q, r, b); kolm(c, s, p, a); } else { nel(c, q, r, a, b); nel(c, s, p, b, a); kolm(c, p, q, b); kolm(c, r, s, a); } },
      porand(c, x0, z0, x1, z1, y) { nel(c, [x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0]); },
      lopp() { for (const [c, p] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); K.mesh(g, K.mat(c)); } B.clear(); }
    }; return P;
  };
  const silt = (K, text, w, h, x, y, z, a = 0, o) => { const m = K.silt(text, w, h, o); m.position.set(x, y, z); m.rotation.y = a; return m; };
  const tuba = (K, P, x0, z0, x1, z1, h, sein, porand, lagi = 0xece6d8, liist = 0x6a5a48) => { K.pind(x0, z0, x1, z1, 0); P.porand(porand, x0, z0, x1, z1, 0); P.nel(lagi, [x0, h, z0], [x1, h, z0], [x1, h, z1], [x0, h, z1]); for (const [a, b, c, d] of [[x0, z0, x1, z0], [x1, z0, x1, z1], [x1, z1, x0, z1], [x0, z1, x0, z0]]) { const e = P.sein(a, b, c, d); e.plaat(sein, 0, e.L, 0, h); e.plaat(liist, 0, e.L, 0, .14, .02); } K.takista(x0 - .3, 0, z0 - .3, x1 + .3, h, z0); K.takista(x0 - .3, 0, z1, x1 + .3, h, z1 + .3); K.takista(x0 - .3, 0, z0, x0, h, z1); K.takista(x1, 0, z0, x1 + .3, h, z1); };
  const ukseauk = (P, x, z, a, w = 1.1, h = 2.2, c = 0x6a4428, raam = 0xe8e0cc) => { const s = Math.sin(a), k = Math.cos(a), e = P.sein(x - k * (w / 2 + .15), z + s * (w / 2 + .15), x + k * (w / 2 + .15), z - s * (w / 2 + .15)); e.plaat(raam, 0, w + .3, 0, h + .14, .03); e.plaat(c, .15, w + .15, 0, h, .05); e.plaat(0xc9a24a, w - .1, w, 1, 1.1, .07); };
  const liigub = (K, fn) => { const g = new T.Group(), P = Pen(K), n = K.g, enne = new Set(n.children); fn(P); P.lopp(); for (const c of [...n.children]) if (!enne.has(c)) g.add(c); n.add(g); K.lahti(g); return g; };
  const kord = (K, k, l) => { const i = K.o[k] = ((K.o[k] ?? -1) + 1) % l.length; return l[i]; };
  const uks1 = (K, k, n, t) => { if (!K.o[k]) { K.o[k] = 1; K.G.add(n, t); } };
  const utlen = (K, t, s = 2.6) => K.G.say(K.G.P, t, s);
  const VA = { taevas: 0xf4f6ff, maa: 0x7a7468 };
  const SE = 0xe9e0c8, VV = 0xf6f2e6, KA = 0x8a4434, TK = 0x4a5258, KL = 0x3a4c60, KI = 0x8d877c, PU = 0x5a3822, KU = 0xd8ac3c;
  const kere = P => {
    const kylg = (x0, z0, x1, z1, aknad) => { const s = P.sein(x0, z0, x1, z1); s.plaat(KI, 0, s.L, -3, .9, .06); s.plaat(SE, 0, s.L, .9, 10); s.plaat(VV, 0, s.L, 9.4, 10, .2); const w = s.L / aknad; for (let i = 0; i < aknad; i++) { const u = w * (i + .5); s.aken(u, 2.2, 2, 4.6, VV, KL, 1); s.plaat(VV, u - w / 2, u - w / 2 + .5, .9, 9.4, .1); } s.plaat(VV, s.L - .5, s.L, .9, 9.4, .1); };
    kylg(10.4, -6, 10.8, -44, 6); kylg(-10, -44, -10.2, -6, 6);
    kylg(-10.2, -5.9, -4.6, -5.9, 1); kylg(4.6, -5.9, 10.4, -5.9, 1); kylg(11.6, -44, 11.6, -50.6, 1); kylg(11.6, -50.6, -9.4, -50.8, 4); kylg(-9.4, -50.8, -10, -44, 1);
    P.kast(SE, 10.6, 0, -44.3, 11.6, 10, -43.9);
    for (const [z, d] of [[-5.9, 1], [-50.7, -1]]) { const a = [-10.3, 10, z], b = [10.5, 10, z], c = [0, 15.4, z]; if (d > 0) P.kolm(SE, a, b, c); else P.kolm(SE, b, a, c); }
    for (const s of [-1, 1]) { const a = [s * 11, 9.8, -51.2], b = [s * 11, 9.8, -5.5], c = [0, 15.7, -5.5], d = [0, 15.7, -51.2]; if (s > 0) P.nel(KA, b, a, d, c); else P.nel(KA, a, b, c, d); }
    const torn = [[-4.6, 0], [4.6, 0], [4.6, -9], [-4.6, -9]];
    P.ymber(torn, (s, i) => { s.plaat(KI, 0, s.L, -3, .9, .08); s.plaat(SE, 0, s.L, .9, 25); for (const [y, h] of [[9.4, .6], [16, .5], [24.4, .8]]) s.plaat(VV, -.15, s.L + .15, y, y + h, .2); for (const u of [.45, s.L - .45]) s.plaat(VV, u - .45, u + .45, .9, 24.4, .08); if (i == 0) { s.aken(s.L / 2, 10.8, 1.8, 3.2, VV, KL, 1); } else s.aken(s.L / 2, 11, 1.4, 2.6, VV, KL, 1); s.aken(s.L / 2, 18, 1.8, 3.6, VV, 0x3a2a1c, 1); if (i < 2) { s.ketas(VV, s.L / 2, 23.2, .95, .1, 16); s.ketas(0x202830, s.L / 2, 23.2, .78, .12, 16); s.plaat(KU, s.L / 2 - .05, s.L / 2 + .05, 23.2, 23.85, .14); s.plaat(KU, s.L / 2, s.L / 2 + .5, 23.15, 23.25, .14); } });
    P.toru(TK, 0, 25.2, -4.5, 6, 3.4, 2.4, 4, PI / 4); P.toru(VV, 0, 27.6, -4.5, 3, 3, 3.4, 8, PI / 8); for (let i = 0; i < 4; i++) { const a = i * H2; P.kast(0x202830, Math.sin(a) * 2.8 - .45, 28.2, -4.5 + Math.cos(a) * 2.8 - .45, Math.sin(a) * 2.8 + .45, 30.4, -4.5 + Math.cos(a) * 2.8 + .45); }
    P.toru(TK, 0, 31, -4.5, 3.6, 1.6, 2.2, 8, PI / 8); P.toru(TK, 0, 33.2, -4.5, 1.6, 0, 9, 8, PI / 8);
    P.toru(KU, 0, 41.8, -4.5, .1, .1, 1.2, 6); P.toru(KU, 0, 42.4, -4.5, .3, .3, .35, 8); P.kast(KU, -.6, 43, -4.56, .5, 43.5, -4.44); P.kolm(KU, [.3, 43.3, -4.5], [1, 44.1, -4.5], [.6, 43.2, -4.5]); P.kolm(KU, [.6, 43.2, -4.5], [1, 44.1, -4.5], [.3, 43.3, -4.5]); P.kast(KU, -.9, 43.4, -4.54, -.6, 43.85, -4.46);
  };
  Koht({
    id: 'tartu_maarja', nimi: 'Maarja kirik', x: 116921.1, z: 114158.6, a: .541, r: 60, kaugus: 700, etak: [719097], takso: [116927.1, 114165.8, -2.45],
    valis(K) {
      const P = Pen(K); kere(P);
      ukseauk(P, 0, .03, 0, 2.4, 3.6, PU, VV); { const e = P.sein(-3, .05, 3, .05); e.kaar(VV, 3, 3.74, 3.1, 1.6, .06, 10); e.kaar(KL, 3, 3.74, 2.4, 1.2, .08, 10); for (const u of [1.3, 4.7]) e.plaat(VV, u - .25, u + .25, 0, 5.6, .1); P.kolm(VV, [-2.6, 5.6, .12], [2.6, 5.6, .12], [0, 7.2, .12]); e.plaat(VV, .5, 5.5, 5.4, 5.7, .14); }
      P.kast(KI, -2, -.6, 0, 2, .04, 1);
      P.lopp();
      K.takista(-4.6, -3, -9, 4.6, 25, 0); K.takista(-10.2, -3, -50.8, 10.8, 10, -5.9); K.takista(10.6, -3, -50.6, 11.6, 10, -44);
      silt(K, 'MAARJA KIRIK', 2.6, .45, 0, 8, .24, 0, { bg: '#f6f2e6', fg: '#3a2a1c' });
      K.uks(0, .4, 0, { to: 'kirik', label: 'Astu kirikusse', w: 2.4 });
      K.tegu({ id: 'torn', x: 3.4, z: 3, r: 1.6, label: 'Vaata torni', fn: () => { utlen(K, kord(K, 'to', ['torn on jälle olemas', 'kukk vaatab alla', 'kael jääb kangeks', 'kaua oli paljas pea']), 2.6); uks1(K, 'to1', 20, 'vaatasid torni'); } });
    },
    kauge(K) { const m = K.mat(SE); K.box(-10, 0, -50, 11, 10, -6, m, false); K.box(-9, 10, -50, 9, 13.5, -6, K.mat(KA), false); K.box(-4.6, 0, -9, 4.6, 25, 0, m, false); K.box(-2.6, 25, -7, 2.6, 33, -2, K.mat(TK), false); K.box(-.7, 33, -5.2, .7, 41, -3.8, K.mat(TK), false); },
    sees: {
      kirik: { valgus: { taevas: 0xfff8ea, maa: 0x8a7a64 }, tee(K) {
        const P = Pen(K), G = () => K.G;
        tuba(K, P, -8, -34, 8, -9.4, 8.6, 0xf0e8d4, 0x9a7a54, 0xf8f4e8, KI);
        P.porand(0x8a2a30, -1.2, -28, 1.2, -9.4, .006); P.porand(0xc8bca0, -6, -34, 6, -29, .01);
        ukseauk(P, 0, -9.42, PI, 2.4, 3.6, PU); ukseauk(P, -7.98, -12, H2, 1.1, 2.4, PU);
        for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const z = -15 - i * 4.6, x = s * 7.98; P.kast(VV, x - .03, 2, z - 1, x + .03, 6, z + 1); P.kast(0x9ac4e0, x - .05, 2.15, z - .85, x + .05, 5.85, z + .85); P.kast(0xe8c46a, x - .06, 5.1, z - .85, x + .06, 5.85, z + .85); P.kast(VV, x - .07, 2.15, z - .04, x + .07, 5.85, z + .04); }
        P.kast(VV, -2.2, 0, -34, 2.2, 6.6, -33.6); P.kast(KU, -1.5, 2.2, -33.6, 1.5, 6, -33.55); P.kast(0x8ab0d8, -1.3, 2.4, -33.55, 1.3, 5.8, -33.54); P.kast(0xf4ecd8, -.45, 2.8, -33.54, .45, 4.8, -33.53); P.toru(0xe8c098, 0, 4.9, -33.5, .25, .25, .4, 8);
        P.kast(VV, -1.4, 0, -32.6, 1.4, 1, -31.4); P.kast(KU, -.04, 1, -32, .04, 2, -31.94); P.kast(KU, -.32, 1.6, -32, .32, 1.68, -31.94); for (const x of [-1, 1]) { P.kast(VV, x - .05, 1, -32, x + .05, 1.4, -31.9); P.kast(0xffc040, x - .03, 1.4, -31.98, x + .03, 1.52, -31.92); } K.takista(-2.2, 0, -34, 2.2, 3, -31.4);
        P.kast(PU, 4.6, 0, -30.6, 6, 2.2, -29.4); P.kast(KU, 4.5, 2.2, -30.7, 6.1, 2.4, -29.3); K.takista(4.6, 0, -30.6, 6, 2.4, -29.4);
        P.kast(0x8a6a44, -6.6, 0, -29.4, -5.2, 1.1, -28.6); for (let i = 0; i < 3; i++) P.kast(0xffe090, -6.4 + i * .45, 1.1, -29.05, -6.34 + i * .45, 1.3, -28.99); K.takista(-6.6, 0, -29.4, -5.2, 1.3, -28.6);
        for (const s of [-1, 1]) for (const z of [-15, -22]) { P.toru(VV, s * 6.2, 0, z, .3, .26, 8.6, 10); K.ring(s * 6.2, z, .34, 0, 8.6); }
        P.lopp();
        for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { const z = -14.6 - i * 2; K.asi('kirikupink', s * 3.6, z, PI, { w: 3.4 }); K.iste(s * 2.5, z, PI, { h: .45 }); }
        silt(K, 'TORNI', .8, .26, -7.94, 2.85, -12, H2, { bg: '#5a3822' }); silt(K, 'torn on valmis,\ntänu annetajatele', 2, .6, 7.94, 2, -11.5, -H2, { bg: '#f6f2e6', fg: '#3a2a1c' });
        K.uks(0, -9.4, PI, { to: null, label: 'Mine välja', w: 2.4 }); K.uks(-8, -12, H2, { to: 'torn', label: 'Mine torni', w: 1.1 });
        const op = K.inimene({ x: 3, z: -28.8, a: -.2, nimi: 'kirikuõpetaja', pose: 'seisab', jutt: ['tere tulemast, võta iste', 'torn tuli tagasi, ime küll', 'laulupidu algas siinkandis', 'mütsi võid maha võtta'], look: { top: 0x1c1c22, bottom: 0x1c1c22, hair: 0x8a8078, age: 52 } });
        K.tegu({ id: 'kyynal', x: -5.9, z: -27.7, r: 1.4, label: 'Süüta küünal', fn: () => { G().fx?.('pick'); utlen(K, kord(K, 'ky', ['sõpradele', 'vanaemale', 'et auto käivituks']), 2.4); uks1(K, 'ky1', 20, 'süütasid küünla'); } });
        K.tegu({ id: 'laul', x: 0, z: -29.6, r: 1.6, label: 'Laula altari ees', fn: () => { utlen(K, kord(K, 'lau', ['laa laa laaaa', 'viis läks natuke mööda', 'kaja teeb ilusamaks']), 2.6); G().hiljem(2.2, () => G().say(op, 'no oli tunne', 2)); uks1(K, 'la1', 30, 'laulsid kirikus'); } });
      } },
      torn: { valgus: VA, tee(K) {
        const P = Pen(K), G = () => K.G;
        tuba(K, P, -16, -13, -9, -6, 6, 0xd8d0bc, 0x7a5a3c, 0x6a4a30, PU);
        ukseauk(P, -9.02, -9.5, -H2, 1.1, 2.4, PU);
        for (let i = 0; i < 8; i++) { const x = -15.9 + i * .55; P.kast(0x8a6a44, x, i * .34, -12.9, x + .6, i * .34 + .08, -11.9); P.kast(PU, x + .25, i * .34 + .08, -11.95, x + .31, i * .34 + .95, -11.89); } for (const z of [-12.9, -11.97]) P.nel(PU, [-15.9, 0, z + .07], [-11.45, 2.38, z + .07], [-11.45, 2.6, z + .07], [-15.9, .22, z + .07]); K.takista(-16, 0, -13, -11.3, 3, -11.8);
        P.kast(VV, -15.99, 1.1, -9.6, -15.93, 3, -7.6); P.kast(0x9ac4e0, -15.93, 1.2, -9.5, -15.92, 2.9, -7.7); P.kast(0x5a8a4a, -15.92, 1.2, -9.5, -15.91, 1.7, -7.7); P.kast(0x4a7ab0, -15.91, 1.5, -9.5, -15.9, 1.62, -7.7); P.kast(0xb05a40, -15.9, 1.6, -9, -15.89, 1.9, -8.6); P.kast(VV, -15.89, 1.2, -8.62, -15.88, 2.9, -8.56);
        P.toru(0xb08a3a, -11, 3.4, -8, .7, .35, .8, 12); P.toru(0xb08a3a, -11, 4.2, -8, .35, .05, .2, 10); P.kast(PU, -12, 4.4, -8.1, -10, 4.6, -7.9);
        P.lopp();
        const koys = liigub(K, q => { q.kast(0xc8a870, -.03, 0, -.03, .03, 2.3, .03); q.kast(0xa03030, -.07, 0, -.07, .07, .3, .07); });
        koys.position.set(-11, 1.1, -8);
        let aeg = 0;
        K.tick(dt => { if (aeg > 0) { aeg -= dt; koys.position.y = 1.1 - Math.abs(Math.sin(aeg * 3)) * .35; } });
        K.uks(-9, -9.5, -H2, { to: 'kirik', label: 'Mine alla', w: 1.1 });
        K.tegu({ id: 'kell', x: -11, z: -7.4, r: 1.4, label: 'Tõmba kellanööri', fn: () => { aeg = 2.5; G().fx?.('clank'); utlen(K, kord(K, 'ke', ['BIMM BAMM', 'kogu linn kuulis', 'kõrvad lukus']), 2.4); uks1(K, 'ke1', 40, 'lõid kirikukella'); } });
        K.tegu({ id: 'vaade', x: -14.6, z: -8.6, r: 1.5, label: 'Vaata tornist', fn: () => utlen(K, kord(K, 'vd', ['Emajõgi paistab', 'näen oma autot', 'kõrgel on tuuline', 'kukk on veel kõrgemal']), 2.6) });
      } }
    }
  });
}
