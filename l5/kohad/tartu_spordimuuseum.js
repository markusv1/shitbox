// Estonian sports and olympic museum in the old Tartu post office, Rüütli 15: a long pale plastered house with a rusticated ground floor, arched windows, mansard roof with dormers; old wooden skis and medal banners outside, inside medals, skis, cups and a podium, and a hall where one tries records. Frame: the middle of the Rüütli front, +z out to the street.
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
        kaar(c, u, y, w, h, o, n = 7) { for (let i = 0; i < n; i++) { const a = i / n * PI, b = (i + 1) / n * PI; kolm(c, at(u, y, o), at(u + Math.cos(a) * w / 2, y + Math.sin(a) * h, o), at(u + Math.cos(b) * w / 2, y + Math.sin(b) * h, o)); } },
        aken(u, y, w, h, raam = 0xf2eee2, klaas = 0x3d5264, kaar = 0) { e.plaat(raam, u - w / 2 - .12, u + w / 2 + .12, y - .14, y + h + .12, .03); e.plaat(klaas, u - w / 2, u + w / 2, y, y + h, .05); e.plaat(raam, u - .035, u + .035, y, y + h, .07); e.plaat(raam, u - w / 2, u + w / 2, y + h * .66, y + h * .66 + .06, .07); if (kaar) { e.kaar(raam, u, y + h + .1, w + .28, w / 2 + .14, .04); e.kaar(klaas, u, y + h + .1, w, w / 2, .06); } } }; return e; },
      kelp(c, x0, z0, x1, z1, y, h, o = .4, k = 1) { x0 -= o; x1 += o; z0 -= o; z1 += o; const Y = y + h, lai = x1 - x0 >= z1 - z0, d = (lai ? z1 - z0 : x1 - x0) / 2 * k, a = lai ? [x0 + d, Y, (z0 + z1) / 2] : [(x0 + x1) / 2, Y, z0 + d], b = lai ? [x1 - d, Y, (z0 + z1) / 2] : [(x0 + x1) / 2, Y, z1 - d], p = [x0, y, z1], q = [x1, y, z1], r = [x1, y, z0], s = [x0, y, z0]; if (lai) { nel(c, p, q, b, a); nel(c, r, s, a, b); kolm(c, q, r, b); kolm(c, s, p, a); } else { nel(c, q, r, a, b); nel(c, s, p, b, a); kolm(c, p, q, b); kolm(c, r, s, a); } },
      porand(c, x0, z0, x1, z1, y) { nel(c, [x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0]); },
      lopp() { for (const [c, p] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); K.mesh(g, typeof c == 'number' ? K.mat(c) : c); } B.clear(); }
    }; return P;
  };
  const silt = (K, text, w, h, x, y, z, a = 0, o) => { const m = K.silt(text, w, h, o); m.position.set(x, y, z); m.rotation.y = a; return m; };
  const tuba = (K, P, x0, z0, x1, z1, h, sein, porand, lagi = 0xece6d8) => { K.pind(x0, z0, x1, z1, 0); P.porand(porand, x0, z0, x1, z1, 0); P.nel(lagi, [x0, h, z0], [x1, h, z0], [x1, h, z1], [x0, h, z1]); for (const [a, b, c, d] of [[x0, z0, x1, z0], [x1, z0, x1, z1], [x1, z1, x0, z1], [x0, z1, x0, z0]]) { const e = P.sein(a, b, c, d); e.plaat(sein, 0, e.L, 0, h); e.plaat(0x6a5a48, 0, e.L, 0, .14, .02); } K.takista(x0 - .3, 0, z0 - .3, x1 + .3, h, z0); K.takista(x0 - .3, 0, z1, x1 + .3, h, z1 + .3); K.takista(x0 - .3, 0, z0, x0, h, z1); K.takista(x1, 0, z0, x1 + .3, h, z1); };
  const uks = (P, x, z, a, w = 1.1, h = 2.2, c = 0x6a4428) => { const s = Math.sin(a), k = Math.cos(a), e = P.sein(x - k * (w / 2 + .15), z + s * (w / 2 + .15), x + k * (w / 2 + .15), z - s * (w / 2 + .15)); e.plaat(0xe8e0cc, 0, w + .3, 0, h + .14, .03); e.plaat(c, .15, w + .15, 0, h, .05); e.plaat(0xc9a24a, w - .1, w, 1, 1.1, .07); };
  const SE = 0xd9cbb2, AL = 0xb3a58c, VA = 0xf2eee4, KA = 0x5a4a48, KL = 0x3e5468, PU = 0x6a3a26, KU = 0xd8ac3c, HO = 0xc4c8cc, PR = 0xa8683a;
  const kere = P => {
    const kylg = (x0, z0, x1, z1, lahe) => { const s = P.sein(x0, z0, x1, z1), n = Math.max(1, Math.round(s.L / 3.4)), w = s.L / n; s.plaat(0x8d877c, 0, s.L, -1.5, .7, .06); s.plaat(AL, 0, s.L, .7, 4.2); for (const y of [1.6, 2.6, 3.6]) s.plaat(0x9a8c74, 0, s.L, y, y + .05, .012); s.plaat(SE, 0, s.L, 4.2, 12); for (const [y, h] of [[4.2, .3], [8.1, .2], [11.6, .5]]) s.plaat(VA, 0, s.L, y, y + h, .1); for (let i = 0; i < n; i++) { const u = w * (i + .5); if (lahe && Math.abs(u - s.L / 2) < 1.7) continue; s.aken(u, 1.1, 1.5, 2, VA, KL, 1); s.aken(u, 5, 1.3, 2.4, VA, KL); s.aken(u, 8.8, 1.3, 2, VA, KL); if (lahe) P.kolm(VA, s.at(u - .95, 7.55, .1), s.at(u + .95, 7.55, .1), s.at(u, 8, .1)); } return s; };
    const pts = [[-22.6, 0], [22.6, 0], [23.5, -16.1], [10.7, -19.5], [10.3, -13], [-12.3, -13.7], [-12, -25.2], [-20, -26.6]];
    pts.forEach(([x, z], i) => { const [a, b] = pts[(i + 1) % pts.length]; if (!i) return kylg(x, z, a, b, 1); kylg(x, z, a, b); });
    for (const [x0, z0, x1, z1] of [[-22.3, -13.6, 22.5, -.1], [10.5, -19, 22.9, -12], [-19.6, -25.6, -12.2, -12]]) P.kelp(KA, x0, z0, x1, z1, 12, 4.8, .5, .55);
    for (let x = -18; x <= 18; x += 6) { P.kast(SE, x - .9, 12.5, -2.6, x + .9, 14.3, -1); const e = P.sein(x - .9, -1, x + .9, -1); e.aken(.9, 12.8, 1, 1.1, VA, KL); P.kelp(KA, x - .9, -3, x + .9, -1, 14.3, .7, .2); }
    { const e = P.sein(-2.2, .05, 2.2, .05); e.plaat(VA, .5, 3.9, 0, 3.4, .06); e.kaar(VA, 2.2, 3.4, 3.4, 1.4, .07); e.plaat(PU, .9, 3.5, .12, 3.3, .09); e.kaar(KL, 2.2, 3.4, 2.6, 1.05, .1); e.plaat(VA, 2.17, 2.23, .12, 3.3, .12); for (const u of [1.1, 2.4]) for (const y of [.4, 1.5]) e.plaat(0x7e482e, u, u + .9, y, y + .85, .12); e.plaat(KL, 1.1, 2, 2.6, 3.1, .12); e.plaat(KL, 2.4, 3.3, 2.6, 3.1, .12); }
    P.kast(AL, -2.2, -.5, 0, 2.2, .08, 1);
  };
  const suusk = (P, x, y, z, c = 0x8a5a2c) => { P.kast(c, x - .05, y, z - .03, x + .05, y + 2.5, z + .03); P.kolm(c, [x - .05, y + 2.5, z + .03], [x + .05, y + 2.5, z + .03], [x, y + 2.85, z + .14]); P.kast(0x2a2a2a, x - .06, y + 1.1, z + .03, x + .06, y + 1.25, z + .07); };
  const medal = (P, x, y, z, c, pael) => { P.kast(pael, x - .06, y + .12, z, x + .06, y + .4, z + .012); P.kolm(c, [x - .13, y + .06, z + .02], [x + .13, y + .06, z + .02], [x, y + .2, z + .02]); P.kolm(c, [x + .13, y + .06, z + .02], [x - .13, y + .06, z + .02], [x, y - .1, z + .02]); };
  const karikas = (P, x, y, z, s, c = KU) => { P.toru(c, x, y, z, .14 * s, .05 * s, .08 * s, 8); P.toru(c, x, y + .08 * s, z, .03 * s, .03 * s, .14 * s, 6); P.toru(c, x, y + .22 * s, z, .06 * s, .17 * s, .24 * s, 8); for (const q of [-1, 1]) P.kast(c, x + q * .17 * s - .02, y + .28 * s, z - .02, x + q * .17 * s + .02, y + .42 * s, z + .02); };
  const liigub = (K, fn) => { const g = new T.Group(), P = Pen(K), n = K.g, enne = new Set(n.children); fn(P); P.lopp(); for (const c of [...n.children]) if (!enne.has(c)) g.add(c); n.add(g); K.lahti(g); return g; };
  Koht({
    id: 'tartu_spordimuuseum', nimi: 'Spordimuuseum', x: 117143, z: 113447.15, a: -1.233, r: 40, kaugus: 500, etak: [5693733], takso: [117136.5, 113446, 2.79],
    valis(K) {
      const P = Pen(K); kere(P);
      for (const [x, d] of [[-3.6, .14], [-3.3, -.1], [3.3, .1], [3.6, -.14]]) suusk(P, x, 0, .22 + d * .2, 0x9a6a34);
      for (const x of [-9.6, 9.6]) { P.kast(0x24507a, x - 1.1, 4.7, .14, x + 1.1, 7.6, .2); medal(P, x, 6.3, .22, KU, 0xc8342c); medal(P, x - .5, 5.6, .22, HO, 0xf2eee4); medal(P, x + .5, 5.6, .22, PR, 0xf2eee4); }
      P.lopp();
      K.takista(-22.6, -2, -13, 22.6, 12, 0); K.takista(10.5, -2, -19, 23, 12, -13); K.takista(-20, -2, -26, -12, 12, -13);
      silt(K, 'SPORDIMUUSEUM', 5.6, .7, 0, 5.3, .22, 0, { bg: '#24507a', fg: '#ffffff' });
      silt(K, 'EESTI SPORT\nvanad suusad, uued medalid', 2.2, .8, -5.8, 2.3, .14, 0, { bg: '#f2eee4', fg: '#2a2a30' });
      K.uks(0, .35, 0, { to: 'saal', label: 'Astu muuseumi', w: 2.4 });
      K.tegu({ id: 'suusad', x: 3.4, z: 1.5, r: 1.4, label: 'Mõõda suuski', fn: () => { K.G.say(K.G.P, K.pick(['pikemad kui mina', 'nendega sõitis vanaisa poodi', 'mahuvad ainult katusele']), 2.4); if (!K.o.mo) { K.o.mo = 1; K.G.add(20, 'mõõtsid suuski'); } } });
    },
    sees: {
      saal: { valgus: { taevas: 0xf4f6ff, maa: 0x7a7468 }, tee(K) {
        const P = Pen(K), o = K.o, G = () => K.G, hiljem = (s, f) => G().hiljem(s, f);
        tuba(K, P, -10, -12, 7, -.4, 4, 0xd4dce4, 0xa4784a);
        P.porand(0xb8543a, -7, -8.4, 4, -4, .006); for (const d of [0, 1.1, 2.2, 3.3, 4.4]) P.porand(0xf2eee4, -7, -8.4 + d, 4, -8.36 + d, .012);
        uks(P, 0, -.42, PI, 1.8, 2.8, PU); uks(P, 6.98, -6, -H2, 1.4, 2.5);
        for (let i = 0; i < 7; i++) { const x = -9.2 + i * .42; suusk(P, x, .35 + (i % 3) * .08, -11.9, [0x8a5a2c, 0xa8743c, 0x5a3a22, 0xc8342c][i % 4]); } P.kast(0x5a3a22, -9.5, 1.2, -12, -6.4, 1.3, -11.93);
        for (const x of [-9.4, -6.6]) P.kast(0x6a6a6e, x, .9, -11.86, x + .03, 2.2, -11.84);
        P.kast(0x2a3a4a, -5.6, 1, -11.99, 1.4, 3, -11.94); P.kast(0x9a8a6a, -5.7, 3, -12, 1.5, 3.1, -11.9);
        for (let i = 0; i < 9; i++) for (let j = 0; j < 2; j++) medal(P, -5.1 + i * .75, 1.45 + j * .8, -11.93, [KU, HO, PR][(i + j) % 3], [0x24507a, 0xc8342c, 0xf2eee4][(i + 2 * j) % 3]);
        P.kast(0x3a3a40, 2.4, 0, -11.9, 6.6, .9, -11); for (let i = 0; i < 5; i++) karikas(P, 2.9 + i * .8, .9, -11.45, i == 2 ? 2 : 1.2, i % 2 ? HO : KU); K.takista(2.4, 0, -12, 6.6, 1.5, -11);
        for (const [x, h, c] of [[-7.2, .5, HO], [-6.2, .75, KU], [-5.2, .35, PR]]) P.kast(c, x - .48, 0, -3, x + .48, h, -2.1);
        K.pind(-7.68, -3, -4.72, -2.1, (x, z) => x < -6.7 ? .5 : x < -5.72 ? .75 : .35);
        { const z = -8.9; for (const x of [4, 5.7]) for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2, b = (i + 1) / 12 * PI * 2, q = (t, r) => [x + Math.cos(t) * r, .45 + Math.sin(t) * r, z]; P.nel(0x1c1c20, q(a, .38), q(a, .45), q(b, .45), q(b, .38)); } P.kast(0xc8342c, 4, .75, z - .03, 5.6, .8, z + .03); P.kast(0xc8342c, 4.45, .45, z - .03, 4.52, 1, z + .03); P.kast(0x202020, 4.3, 1, z - .06, 4.65, 1.07, z + .06); P.kast(0x8a8a90, 5.62, .45, z - .03, 5.68, 1.15, z + .03); K.takista(3.5, 0, z - .15, 6.2, 1.1, z + .15); }
        P.lopp(); silt(K, 'MEDALID', 2.2, .42, -2.1, 3.45, -11.93, 0, { bg: '#24507a' }); silt(K, 'VANAD SUUSAD', 2.6, .42, -7.9, 3.45, -11.93, 0, { bg: '#5a3a22' });
        K.uks(0, -.4, PI, { to: null, label: 'Mine välja', w: 1.8 }); K.uks(7, -6, -H2, { to: 'rekord', label: 'Mine rekordisaali', w: 1.4 });
        const tadi = K.inimene({ x: 1.6, z: -9.6, a: -.4, nimi: 'valvur Malle', pose: 'seisab', jutt: ['medalit ei hammustata', 'suuski sai määritud rasvaga', 'rekord on teises toas', 'karikas on tühi, ma vaatasin'], look: { top: 0x24507a, hair: 0xbab0a0, age: 62, female: 1, glasses: 1 } });
        const karik = liigub(K, q => karikas(q, 0, 0, 0, 2)); karik.position.set(4.5, .9, -10.6); let tosta = 0;
        K.tick((dt, t) => { tosta = Math.max(0, tosta - dt); karik.position.y = .9 + (tosta > 0 ? 1.1 + Math.sin(t * 9) * .08 : 0); });
        K.tegu({ id: 'medal', x: -2, z: -10.6, r: 1.5, label: 'Vaata medaleid', fn: () => { G().say(G().P, K.pick(['kuld läigib, mina mitte', 'mul on ainult osavõtudiplom', 'see oli suur jooks', 'pronks on ka asi']), 2.4); if (!o.m1) { o.m1 = 1; G().add(30, 'vaatasid medaleid'); } } });
        K.tegu({ id: 'karikas', x: 4.5, z: -9.9, r: 1.3, label: 'Tõsta karikas', fn: () => { tosta = 2.5; G().cheer?.(G().P); G().say(G().P, 'MEIE OMA!', 2); hiljem(2.6, () => G().say(tadi, 'pane tagasi', 2)); if (!o.k1) { o.k1 = 1; G().add(50, 'tõstsid karika'); } } });
        K.tegu({ id: 'aste', x: -6.2, z: -1.6, r: 1.4, label: 'Roni pjedestaalile', fn: () => { const g = G(), c = g.koht?.(K, -6.2, -2.55, 0); if (!c || g.P.sc) return; const q = g.P.sc = { x: c.x, y: c.y + .75, z: c.z, face: c.face, cam: [c.face + PI, .15, 3.6], out: [g.P.p.x, g.P.p.y, g.P.p.z, g.P.face], pose: (m, t) => g.cheer?.(m, t) }; g.say(g.P, 'ma tänan ema ja õlut', 2.4); hiljem(3.5, () => { if (g.P.sc !== q) return; g.P.sc = null; g.P.p.set(...q.out.slice(0, 3)); if (!o.a1) { o.a1 = 1; g.add(40, 'seisid esikohal'); } }); } });
      } },
      rekord: { valgus: { taevas: 0xf4f6ff, maa: 0x7a7468 }, tee(K) {
        const P = Pen(K), o = K.o, G = () => K.G, hiljem = (s, f) => G().hiljem(s, f);
        tuba(K, P, 7, -12, 21, -.4, 4, 0xe0d4c0, 0x4a6a8a);
        uks(P, 7.02, -6, H2, 1.4, 2.5);
        P.porand(0xc8a070, 9, -10, 11, -2, .006); P.porand(0xf2eee4, 9, -3.3, 11, -3.1, .012); P.porand(0xd8c090, 9, -10, 11, -6, .014); for (let i = 1; i < 6; i++) P.porand(0xc8342c, 10.85, -3.3 - i * 1.1, 11.3, -3.24 - i * 1.1, .018);
        P.kast(0x22262e, 14, .5, -11.99, 19, 3.2, -11.9);
        for (let i = 0; i < 8; i++) P.kast(0x4a4e58, 14.5 + (i % 4) * 1.2, 1.2 + (i >> 2) * .9, -11.9, 15 + (i % 4) * 1.2, 1.7 + (i >> 2) * .9, -11.86);
        for (const x of [19.4, 20.4]) suusk(P, x, 0, -3, 0x3a6aa8);
        P.kast(0xc8342c, 18.2, 0, -7.6, 19.8, .4, -6); P.kast(0x202024, 18.5, .4, -7.2, 19, .9, -6.5); P.kast(0x202024, 18.4, .9, -7.3, 18.55, 1.5, -6.4); P.kast(0x202024, 20.4, 0, -7.4, 20.7, 1.8, -6.2); P.kast(0x6ab0e8, 20.38, 1.1, -7.3, 20.4, 1.7, -6.3); P.toru(0x101012, 19.6, 1.05, -6.8, .22, .22, .05, 10); K.takista(18.2, 0, -7.6, 20.8, 1.8, -6);
        P.lopp();
        const tahvel = K.tex(512, 128, () => {}), tm = new T.Mesh(new T.PlaneGeometry(4.6, 1.15), tahvel);
        const kirjuta = () => { const c = tahvel.map.image.getContext('2d'); c.fillStyle = '#101418'; c.fillRect(0, 0, 512, 128); c.fillStyle = '#ffd24a'; c.font = '40px "Lilita One",sans-serif'; c.textAlign = 'center'; c.fillText(`kaugus ${o.kaugus ? o.kaugus.toFixed(2) + ' m' : '?'}`, 256, 52); c.fillText(`kepitõuked ${o.touked || '?'}`, 256, 104); tahvel.map.needsUpdate = true; };
        kirjuta(); tm.position.set(10.5, 2.9, -11.93); K.g.add(tm); K.lahti(tm);
        const lamp = new T.Mesh(new T.BoxGeometry(.5, .5, .06), new T.MeshBasicMaterial({ color: 0xffd020 })); lamp.visible = false; K.g.add(lamp); K.lahti(lamp);
        let lopp = 0, aeg = 0, m = 0, lendab = null;
        K.tick((dt, t) => { if (lendab) { lendab.t += dt; const u = Math.min(1, lendab.t / 1.1), q = lendab.q; if (G().P.sc === q) { q.x = lendab.a[0] + (lendab.b[0] - lendab.a[0]) * u; q.z = lendab.a[1] + (lendab.b[1] - lendab.a[1]) * u; q.y = lendab.y + Math.sin(u * PI) * .7; if (u >= 1) { const d = lendab.d, x = lendab.a; G().P.sc = null; G().P.p.set(q.x, lendab.y, q.z); lendab = null; G().say(G().P, d > 2.6 ? 'LENDASIN' : 'peaaegu seisin', 2); if (!o.kaugus || d > o.kaugus) { o.kaugus = d; kirjuta(); G().add(60, `hüppasid ${d.toFixed(2)} meetrit, saali rekord`); } else G().toast(`${d.toFixed(2)} m`); } } else lendab = null; }
          if (lopp > 0) { aeg += dt; if (aeg > lopp) { lopp = 0; lamp.visible = false; G().toast('liiga aeglane', 'bad'); } } });
        K.uks(7, -6, H2, { to: 'saal', label: 'Mine tagasi', w: 1.4 });
        K.inimene({ x: 13, z: -9.6, a: .3, nimi: 'treener Arvo', pose: 'seisab', jutt: ['soojendus kõigepealt', 'õlu ei ole spordijook', 'hüppa põlvedest, mitte suuga', 'rekord ootab'], look: { top: 0xc8342c, bottom: 0x1c2438, hair: 0x8a8a8a, age: 57 } });
        K.tegu({ id: 'hupe', x: 10, z: -2.4, r: 1.3, label: 'Hüppa kaugust', fn: () => { const g = G(); if (g.P.sc) return; const d = +(1.2 + Math.random() * 2.2 - Math.min(.6, (g.S.drunk || 0) / 100)).toFixed(2), a = g.koht?.(K, 10, -3.2, PI), b = g.koht?.(K, 10, -3.2 - d, PI); if (!a) return; const q = g.P.sc = { x: a.x, y: a.y, z: a.z, face: a.face, cam: [a.face + 1.9, .2, 5], pose: m => { m.armL?.rotation.set(-2.2, 0, .2); m.armR?.rotation.set(-2.2, 0, -.2); } }; lendab = { t: 0, q, a: [a.x, a.z], b: [b.x, b.z], y: a.y, d }; } });
        K.tegu({ id: 'sein', x: 16.5, z: -10.6, r: 2, label: () => lopp ? 'LÖÖ NÜÜD' : 'Alusta reaktsiooniseina', fn: () => { const g = G(); if (lopp) { const s = aeg; lopp = 0; lamp.visible = false; g.fx?.('hit'); g.say(g.P, s < .8 ? 'välk' : 'sain kätte', 1.6); if (!o.reakts) { o.reakts = 1; g.add(70, 'lõid lambi kustu'); } return; } if (++m % 1 == 0) { const i = Math.floor(Math.random() * 8); lamp.position.set(14.75 + (i % 4) * 1.2, 1.45 + (i >> 2) * .9, -11.82); lamp.visible = true; lopp = 3; aeg = 0; g.fx?.('pick'); } } });
        let tk = 0, tt = 0;
        K.tick(dt => { if (tt > 0) { tt -= dt; if (tt <= 0) { if (!o.touked || tk > o.touked) { o.touked = tk; kirjuta(); G().add(60, `${tk} tõuget, saali rekord`); } else G().toast(`${tk} tõuget`); tk = 0; } } });
        K.tegu({ id: 'kepp', x: 19.6, z: -2.4, r: 1.4, label: () => tt > 0 ? `TÕUKA (${tk})` : 'Proovi suusarekordit', fn: () => { const g = G(); if (tt <= 0) { tt = 6; tk = 0; return g.say(g.P, 'kuus sekundit, vajuta kiiresti', 2); } tk++; g.fx?.('pick'); } });
        K.tegu({ id: 'ralli', x: 17.4, z: -6.8, r: 1.4, label: 'Sõida rallit', fn: () => { const g = G(); if (g.P.sc) return; const c = g.koht?.(K, 18.75, -6.85, H2); if (!c) return; const q = g.P.sc = { x: c.x, y: c.y + .4, z: c.z, face: c.face, cam: [c.face + .5, .3, 3.5], out: [g.P.p.x, g.P.p.y, g.P.p.z, g.P.face], pose: (m, t) => { g.sit?.(m, t); m.armL?.rotation.set(-1.3 + Math.sin(t * 7) * .3, 0, .25); m.armR?.rotation.set(-1.3 - Math.sin(t * 7) * .3, 0, -.25); } }; g.say(g.P, 'VROOMM', 2); g.fx?.('crank'); hiljem(5, () => { if (g.P.sc !== q) return; g.P.sc = null; g.P.p.set(...q.out.slice(0, 3)); g.say(g.P, K.pick(['kraavis, aga kiiresti', 'finiš, üks ratas puudu', 'aeg 4:12, puu oli ees']), 2.6); if (!o.r1) { o.r1 = 1; g.add(60, 'sõitsid rallit'); } }); } });
      } }
    }
  });
}
