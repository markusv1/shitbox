// Estonian University of Life Sciences main building, Kreutzwaldi 1a, Tartu (early 1980s): long low white wings with ribbon windows and green roofs, a terraced block with a round top; inside a plant-filled hall with a wooden cow, and a farm lab with a tractor seat. Frame: the main door, +z out to the path.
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
  const VA = 0xe6e3da, VA2 = 0xc8c4b8, KL = 0x34485a, KL2 = 0x6a9cc4, MU = 0x5f8a44, KT = 0x7c8086, PU = 0x8a6238, TU = 0x2e3034, MD = 0x5a3e2a;
  const POHI = [[14.6, -36], [14.2, -5.6], [12.8, -5.5], [12.6, 7.1], [6.3, 7.1], [6.2, 0], [-6.2, 0], [-6.3, -5.1], [-12.1, -5.3], [-18.7, -11.9], [-18.7, -17.9], [-23.7, -17.9], [-23.9, -9.8], [-90.4, -10.4], [-90.3, -19], [-33.1, -18.6], [-32.8, -35.4], [-89.7, -36.3], [-89.5, -48.5], [-17.1, -47.9], [-17.1, -44.8], [18.7, -44.4], [18.5, -35.9]];
  const katus = (P, c, p, y) => { for (const [a, b, d] of T.ShapeUtils.triangulateShape(p.map(q => new T.Vector2(q[0], q[1])), [])) { const A = [p[a][0], y, p[a][1]], B = [p[b][0], y, p[b][1]], C = [p[d][0], y, p[d][1]], up = (B[2] - A[2]) * (C[0] - A[0]) - (B[0] - A[0]) * (C[2] - A[2]) > 0; up ? P.kolm(c, A, B, C) : P.kolm(c, A, C, B); } };
  const korrus = (P, p, y0, y1, read, klaas, lahe) => {
    for (let i = 0; i < p.length; i++) { const [x0, z0] = p[i], [x1, z1] = p[(i + 1) % p.length], e = P.sein(x1, z1, x0, z0); e.plaat(VA, 0, e.L, y0, y1); if (!lahe) { e.plaat(klaas, 0, e.L, y1 - 2.4, y1 - 1, .06); continue; }
      for (const y of read) { e.plaat(klaas, .3, e.L - .3, y, y + 1.5, .05); e.plaat(VA2, 0, e.L, y - .2, y, .16); for (let u = 1.5; u < e.L - .5; u += 1.6) e.plaat(VA, u - .05, u + .05, y, y + 1.5, .08); } e.plaat(VA2, 0, e.L, y1 - .3, y1 + .35, .2); }
  };
  const kere = (P, lahe) => {
    korrus(P, POHI, -4, 7, [1.2, 4.4], KL, lahe); katus(P, MU, POHI, 7);
    const A = [[13, -3], [-11, -3], [-11, -41], [13, -41]], B = [[11, -8], [-8, -8], [-8, -37], [11, -37]];
    korrus(P, A, 7, 10.4, [7.9], KL, lahe); katus(P, KT, A, 10.4); korrus(P, B, 10.4, 13.6, [11.1], KL2, lahe); katus(P, KT, B, 13.6);
    P.toru(VA, 1, 13.6, -24, 8, 8, 3, 14); P.toru(VA2, 1, 16.6, -24, 8.4, 8.4, .4, 14); P.toru(KT, 1, 17, -24, 8, .5, .4, 14); P.kast(VA, -7, 13.6, -13, -2, 15.8, -9); P.kast(VA, 5, 13.6, -36, 10, 15.4, -32);
    if (lahe) for (const x of [-80, -62, -45]) { P.kast(0x9ab8c8, x - 2, 7, -45, x + 2, 7.6, -40); P.kast(0x9ab8c8, x - 2, 7, -17, x + 2, 7.6, -13); }
  };
  const lehm = (P, x, z, y = 0) => { P.kast(0xf0ece0, x - .9, y + .7, z - .4, x + .7, y + 1.4, z + .4); P.kast(0x2a2422, x - .5, y + .95, z - .42, x + .1, y + 1.42, z + .42); P.kast(0xf0ece0, x + .7, y + 1.1, z - .28, x + 1.2, y + 1.65, z + .28); P.kast(0xe0a0a0, x + 1.2, y + 1.1, z - .2, x + 1.34, y + 1.35, z + .2); for (const s of [-1, 1]) { P.kast(0x2a2422, x + 1.17, y + 1.46, z + s * .14 - .04, x + 1.22, y + 1.54, z + s * .14 + .04); P.toru(0xe8d8a8, x + .85, y + 1.65, z + s * .2, .06, .01, .25, 5); for (const X of [-.75, .55]) { P.kast(0xf0ece0, x + X - .1, y, z + s * .27 - .1, x + X + .1, y + .72, z + s * .27 + .1); P.kast(0x2a2422, x + X - .11, y, z + s * .27 - .11, x + X + .11, y + .12, z + s * .27 + .11); } } P.kast(0xe0a0a0, x - .3, y + .5, z - .18, x + .1, y + .7, z + .18); P.kast(0x2a2422, x - .97, y + .6, z - .04, x - .9, y + 1.3, z + .04); };
  Koht({
    id: 'tartu_maaylikool', nimi: 'Maaülikool', x: 115727.9, z: 112839.4, a: .728, r: 98, kaugus: 450, etak: [717745], takso: [115739.1, 112859, 2.29],
    valis(K) {
      const P = Pen(K); kere(P, 1);
      { const e = P.sein(-6.2, .02, 6.2, .02); e.plaat(0x8ab0c8, 2.2, 10.2, 0, 3.2, .06); for (let u = 2.2; u <= 10.21; u += 1.6) e.plaat(TU, u - .05, u + .05, 0, 3.2, .09); e.plaat(TU, 2.2, 10.2, 2.5, 2.6, .09); for (const u of [5.95, 6.45]) e.plaat(TU, u - .03, u + .03, 1, 1.5, .12); }
      P.kast(VA2, -4.6, 3.35, .2, 4.6, 3.75, 3.4); for (const x of [-4.2, 4.2]) { P.toru(VA, x, 0, 3, .18, .18, 3.35, 8); K.ring(x, 3, .22); }
      P.porand(0xa8a49c, -6.2, .2, 6.2, 8, .03);
      P.kast(VA2, -10.6, 0, 2, -7.6, .55, 4); lehm(P, -9.2, 3, .55); K.takista(-10.6, 0, 2, -7.6, 2, 4);
      for (const x of [-9, -8]) for (const z of [8, 9]) { P.kast(MD, x - .4, 0, z - .4, x + .4, .85, z + .4); P.toru(MU, x, .85, z, .35, .05, .7, 6); }
      P.lopp(); mass(K, POHI, 9);
      silt(K, 'EESTI MAAÜLIKOOL', 6.4, .8, 0, 4.2, 3.42, 0, { bg: '#e6e3da', fg: '#2a5a34', helk: .4 });
      K.uks(0, .3, 0, { to: 'fuajee', label: 'Astu ülikooli', w: 2.4 });
      K.tegu({ id: 'lehm', x: -8.9, z: 4.9, r: 1.6, label: 'Patsuta puulehma', fn: () => { K.G.say(K.G.P, K.pick(['muuuu', 'ta ei liigu. hea lehm', 'piima ei anna']), 2.2); if (!K.o.lehm) { K.o.lehm = 1; K.G.add(30, 'patsutasid ülikooli lehma'); } } });
      K.inimene({ x: 4.8, z: 5.2, a: -.6, nimi: 'tudeng Liisu', pose: 'seisab', jutt: ['siin õpivad loomaarstid ka', 'katusel kasvab päris muru', 'maja on pikk nagu vagu', 'traktoriload saab enne diplomit'], look: { top: 0x2a5a34, hair: 0xc89a50, age: 22, female: 1 } });
    },
    kauge(K) { const P = Pen(K); kere(P, 0); P.lopp(); },
    sees: {
      fuajee: { h: 4.4, valgus: { taevas: 0xfff4e0, maa: 0x8a7a5a }, tee(K) {
        const P = Pen(K), o = K.o, G = () => K.G;
        tuba(K, P, -10, -16, 11, -.8, 4.4, 0xe8e4d8, 0x9a7a5a, 0xd8d4c8);
        for (let x = -8; x < 10; x += 4) P.lagi(0xfff6dc, x, -12, x + 1.6, -5, 4.38);
        uks(P, 0, -.82, PI, 2.2, 3, 0x8ab0c8, TU); K.uks(0, -1, PI, { to: null, label: 'Mine välja', w: 2.2 });
        uks(P, -5, -15.98, 0, 1.6, 2.6, PU); K.uks(-5, -15.8, 0, { to: 'labor', label: 'Mine laborisse', w: 1.8 });
        silt(K, 'PÕLLULABOR', 2, .4, -5, 3.1, -15.9, 0, { bg: '#2a5a34', fg: '#ffffff' });
        const taim = (x, z, h) => { P.toru(0xa8582a, x, 0, z, .35, .48, .55, 8); for (let i = 0; i < 4; i++) P.toru(i % 2 ? 0x4a7a3a : MU, x + Math.sin(i * 2.1) * .14, .55 + i * h / 5, z + Math.cos(i * 2.1) * .14, .55 - i * .08, .02, h / 3, 6); K.ring(x, z, .55, 0, 2); };
        taim(-9, -2.2, 2.6); taim(-9, -14.8, 3); taim(9.8, -2.2, 2.2); taim(2, -14.8, 2.8);
        P.kast(VA2, 4.6, 0, -11.4, 8, .35, -8.6); K.pind(4.6, -11.4, 8, -8.6, .35); lehm(P, 6.2, -10, .35); K.takista(5.1, 0, -10.6, 7.7, 2, -9.4);
        P.kast(PU, 9.4, 0, -14, 10.8, 1, -12); for (const [i, c] of [0xc8a870, 0x8a5a3a, 0xd8c050, 0x5a8a44].entries()) P.toru(c, 10.1, 1, -13.7 + i * .48, .22, .08, .2, 7); K.takista(9.4, 0, -14, 10.8, 1.4, -12);
        silt(K, 'MAI KUUS KÜLVAME', 3.4, .6, 10.95, 2.8, -7, -H2, { bg: '#d8c050', fg: '#3a2a1a' });
        K.asi('pink', -9.3, -7, H2, { w: 2.4 }); K.asi('pink', -9.3, -11, H2, { w: 2.4 }); K.iste(-9.3, -7, H2, { h: .45 }); K.iste(-9.3, -11, H2, { h: .45 });
        P.lopp(); K.valgus(-4, 3.8, -7, 0xfff0d4, 11, 18); K.valgus(6, 3.8, -10, 0xfff0d4, 10, 16);
        const prof = K.inimene({ x: 3.6, z: -7.4, a: -.7, nimi: 'professor Arvo', pose: 'seisab', jutt: ['muld on kõige alus', 'see lehm on meie dekaan', 'eksam algab lüpsist', 'opel kõlbab künniks v'], look: { top: 0x6a5a3a, hair: 0xd8d8d8, glasses: 1, age: 63 } });
        K.tegu({ id: 'dekaan', x: 6.2, z: -8, r: 1.8, label: 'Küsi lehmalt nõu', fn: () => { G().say(G().P, 'kas ma peaks õppima', 2.2); G().hiljem?.(2.2, () => G().say(prof, K.pick(['ta ütles muu. see on jah', 'ta vaikib. mõtle ise', 'muu tähendab esmalt söö']), 2.6)); if (!o.nou) { o.nou = 1; G().add(40, 'küsisid dekaanilt nõu'); } } });
        K.tegu({ id: 'vili', x: 8.6, z: -13, r: 1.5, label: 'Nuusuta vilja', fn: () => G().say(G().P, ['lõhnab nagu õlu enne õlut', 'oder, ma tunnen ära', 'aevastasin kaussi'][(o.vili = (o.vili || 0) + 1) % 3], 2.4) });
      } },
      labor: { h: 3.6, valgus: { taevas: 0xf4fff0, maa: 0x70705a }, tee(K) {
        const P = Pen(K), o = K.o, G = () => K.G;
        tuba(K, P, -10, -30, 4, -18.6, 3.6, 0xdde4d4, 0x7a7468, 0xc4c8bc);
        for (const x of [-7.5, -3.5, .5]) P.lagi(0xfbffea, x, -27, x + .8, -21, 3.58);
        uks(P, -5, -18.62, PI, 1.6, 2.6, PU); K.uks(-5, -18.8, PI, { to: 'fuajee', label: 'Tagasi fuajeesse', w: 1.8 });
        for (const z of [-22, -26]) { P.kast(PU, -10, 0, z - 1.4, -8.7, .8, z + 1.4); P.kast(MD, -9.9, .8, z - 1.3, -8.8, .9, z + 1.3); for (let i = 0; i < 6; i++) P.toru(MU, -9.35, .9, z - 1.1 + i * .44, .2, .02, .25 + (i % 3) * .14, 6); K.takista(-10, 0, z - 1.4, -8.7, 1.4, z + 1.4); }
        const G2 = 0x3a7a3a; P.kast(G2, .2, .55, -27.6, 1.8, 1.1, -25); P.kast(G2, .4, 1.1, -27.5, 1.6, 1.6, -26.3); P.kast(TU, 1.4, 1.6, -26.9, 1.5, 2.3, -26.8); for (const x of [-.05, 2.05]) for (const [z, r] of [[-27, .5], [-25.2, .75]]) { P.kast(TU, x - .18, .05, z - r * .8, x + .18, r * 2, z + r * .8); P.kast(TU, x - .18, r * .4, z - r, x + .18, r * 1.6, z + r); P.kast(0xe8c030, x - .2, r * .65, z - r * .35, x + .2, r * 1.35, z + r * .35); }
        P.kast(TU, .9, 1.45, -25.35, 1.1, 1.65, -25.2); P.toru(TU, 1, 1.65, -25.28, .28, .28, .04, 10); K.takista(-.3, 0, -27.8, 2.3, 2, -24.4);
        const liim = new T.Group(); for (let i = 0; i < 4; i++) { const m = new T.Mesh(new T.SphereGeometry(.12, 6, 5), new T.MeshBasicMaterial({ color: 0x9a9a9a, transparent: true, opacity: .5, depthWrite: false })); liim.add(m); } liim.position.set(1.45, 2.4, -26.85); K.g.add(liim); K.lahti(liim);
        let kaib = 0; liim.visible = false; K.tick((dt, t) => { kaib = Math.max(0, kaib - dt); liim.visible = kaib > 0; liim.children.forEach((m, i) => { const q = (t * .8 + i / 4) % 1; m.position.set(Math.sin(i * 3 + t) * .12, q * 1.1, 0); m.scale.setScalar(.5 + q * 1.5); }); });
        P.kast(VA, -1, .85, -30, 3.6, .95, -29.1); for (const x of [-.9, 3.4]) P.kast(TU, x, 0, -29.9, x + .1, .85, -29.2); K.takista(-1, 0, -30, 3.6, 1.3, -29.1);
        for (const x of [0, 1.1]) { P.kast(TU, x - .12, .95, -29.7, x + .12, 1.02, -29.4); P.kast(TU, x - .03, 1.02, -29.68, x + .03, 1.35, -29.62); P.toru(VA2, x, 1.25, -29.55, .05, .07, .22, 8); } P.toru(0xf4f4f0, 2.6, .95, -29.55, .18, .18, .4, 10); P.toru(0xe04030, 2.6, 1.35, -29.55, .1, .1, .06, 8);
        silt(K, 'PÄEVA PIIM', 1.4, .35, 2.6, 1.9, -29.95, 0, { bg: '#ffffff', fg: '#2a5a8a' });
        P.lopp(); K.valgus(-4, 3.1, -24, 0xfbffe8, 11, 18);
        const tehnik = K.inimene({ x: -6.6, z: -28.2, a: .5, nimi: 'laborant Heino', pose: 'seisab', jutt: ['salat kasvab, ära näpi', 'traktor on õppetöö jaoks', 'piima mõõdame grammi pealt', 'Kerb küsis väetist õlleks'], look: { top: 0xe8e8e0, hair: 0x6a5a4a, age: 50 } });
        K.tegu({ id: 'traktor', x: 1, z: -23.8, r: 1.6, label: 'Käivita õppetraktor', fn: () => { kaib = 4; G().say(G().P, 'TÕR TÕR TÕR', 2.2); G().hiljem?.(2.4, () => G().say(tehnik, K.pick(['käib paremini kui su opel', 'sõitma ei lähe, sein ees', 'suits on lisatasu eest']), 2.6)); if (!o.traktor) { o.traktor = 1; G().add(60, 'käivitasid traktori'); } } });
        K.tegu({ id: 'piim', x: 2.6, z: -28.4, r: 1.4, label: 'Joo piima', fn: () => { G().fx?.('gulp'); G().say(G().P, K.pick(['piimavunts', 'soe veel, otse teadusest', 'kondid tänavad']), 2.2); if (!o.piim) { o.piim = 1; G().add(40, 'jõid teaduslikku piima'); } } });
        K.tegu({ id: 'mikro', x: .5, z: -28.4, r: 1.3, label: 'Vaata mikroskoopi', fn: () => G().say(G().P, ['midagi vingerdab', 'see on mu ripse', 'bakter lehvitas'][(o.mikro = (o.mikro || 0) + 1) % 3], 2.4) });
      } }
    }, tapp: []
  });
}
