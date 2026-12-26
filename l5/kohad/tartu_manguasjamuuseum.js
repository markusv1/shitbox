// Tartu toy museum, Lutsu 8: the long one-storey ochre wooden house of the 1770s with green shutters and a tall tile roof, white stone carriage house behind; toys in boxes and a rocking horse at the door; inside dolls, bears and a model train, and a playroom. Frame: the middle of the street front, +z out to Lutsu street.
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
  const OK = 0xd8b366, VA = 0xf4efe0, PU = 0x8a3a2c, KA = 0x9c4a34, RO = 0x35503c, KI = 0xcfc7b4;
  const kere = P => {
    const tiib = (x0, z0, x1, z1, h, c, n, m) => { for (const [a, b, d, e, k] of [[x0, z1, x1, z1, n], [x1, z1, x1, z0, m], [x1, z0, x0, z0, n], [x0, z0, x0, z1, m]]) { const s = P.sein(a, b, d, e); s.plaat(0x8d877c, 0, s.L, -1.5, .55, .05); s.plaat(c, 0, s.L, .55, h); s.plaat(VA, 0, s.L, h - .25, h, .12); if (c == OK) for (let u = .28; u < s.L - .2; u += .55) s.plaat(0xc29d55, u, u + .04, .55, h - .25, .012); s.plaat(VA, 0, .22, .55, h, .08); s.plaat(VA, s.L - .22, s.L, .55, h, .08); for (let i = 0; i < k; i++) { const u = s.L * (i + .5) / k; if (a == x0 && b == z1 && z1 == 0 && Math.abs(u - 15) < 1.3) continue; s.aken(u, 1.25, 1.05, 1.75, VA, 0x3a4c5c); if (c == OK) { s.plaat(RO, u - .95, u - .66, 1.15, 3.1, .09); s.plaat(RO, u + .66, u + .95, 1.15, 3.1, .09); } } } };
    tiib(-15, -14.5, 15.1, 0, 4.1, OK, 12, 5); P.kelp(KA, -15, -14.5, 15.1, 0, 4.1, 4.8, .55);
    for (const x of [-9, -3.6, 3.6, 9]) { P.kast(OK, x - .7, 4.9, -3.6, x + .7, 6.3, -1.4); const e = P.sein(x - .7, -1.4, x + .7, -1.4); e.aken(.7, 5.05, .7, .85, VA, 0x2c3c4a); P.kelp(KA, x - .7, -3.9, x + .7, -1.4, 6.3, .7, .2); }
    for (const x of [-6, 6]) { P.kast(VA, x - .35, 7.4, -7.6, x + .35, 9.7, -6.9); P.kast(PU, x - .42, 9.7, -7.67, x + .42, 9.9, -6.83); }
    tiib(9.4, -22, 15.6, -14.5, 3.4, OK, 0, 2); P.kelp(KA, 9.4, -23, 15.6, -14, 3.4, 2, .2);
    tiib(-16, -29, 15.8, -21, 3.6, KI, 9, 2); P.kelp(KA, -16, -29, 15.8, -21, 3.6, 3, .4);
    { const e = P.sein(-1.6, .02, 1.6, .02); e.plaat(VA, .45, 2.75, .1, 3.2, .06); e.plaat(RO, .7, 2.5, .15, 2.9, .09); e.plaat(VA, 1.58, 1.62, .15, 2.9, .12); for (const u of [.82, 1.72]) for (const y of [.35, 1.3, 2.1]) e.plaat(0x44654c, u, u + .65, y, y + .65, .12); P.kolm(VA, e.at(.2, 3.25, .2), e.at(3, 3.25, .2), e.at(1.6, 4.15, .2)); P.kolm(OK, e.at(.65, 3.38, .24), e.at(2.55, 3.38, .24), e.at(1.6, 3.95, .24)); }
    P.kast(KI, -1.3, -.6, 0, 1.3, .1, .7);
  };
  const karu = (P, x, y, z, s, c = 0x9a6a3a) => { P.toru(c, x, y, z, .22 * s, .16 * s, .42 * s, 8); P.toru(c, x, y + .42 * s, z, .15 * s, .17 * s, .14 * s, 8); P.toru(c, x, y + .56 * s, z, .17 * s, .09 * s, .13 * s, 8); for (const q of [-1, 1]) { P.toru(c, x + q * .13 * s, y + .66 * s, z, .07 * s, .05 * s, .09 * s, 6); P.toru(c, x + q * .24 * s, y + .1 * s, z + .1 * s, .08 * s, .06 * s, .2 * s, 6); P.kast(0x141414, x + q * .06 * s - .02 * s, y + .58 * s, z + .15 * s, x + q * .06 * s + .02 * s, y + .62 * s, z + .18 * s); } P.kast(0xe8d4b0, x - .06 * s, y + .48 * s, z + .13 * s, x + .06 * s, y + .55 * s, z + .2 * s); };
  const nukk = (P, x, y, z, s, kleit, juus) => { P.toru(kleit, x, y, z, .2 * s, .07 * s, .42 * s, 8); P.toru(0xf0c8a8, x, y + .42 * s, z, .09 * s, .11 * s, .09 * s, 8); P.toru(0xf0c8a8, x, y + .51 * s, z, .11 * s, .06 * s, .09 * s, 8); P.toru(juus, x, y + .58 * s, z, .13 * s, .03 * s, .1 * s, 8); for (const q of [-1, 1]) P.kast(0x202020, x + q * .045 * s - .014, y + .5 * s, z + .09 * s, x + q * .045 * s + .014, y + .53 * s, z + .115 * s); };
  const hobu = (P, c = 0x9a5a30) => { for (const q of [-.22, .22]) { for (let i = 0; i < 6; i++) { const u = -.75 + i * .25, y = .28 * (u + (i + 1) * .25 - i * .25) ** 2 * .9; P.kast(0x7a2a24, u, y, q - .04, u + .27, y + .08, q + .04); } P.kast(c, -.42, .1, q - .05, -.32, .75, q + .05); P.kast(c, .32, .1, q - .05, .42, .75, q + .05); } P.kast(c, -.55, .65, -.2, .55, 1.05, .2); P.kast(c, .35, 1, -.11, .6, 1.5, .11); P.kast(c, .4, 1.38, -.13, .9, 1.68, .13); for (const q of [-.09, .05]) P.kast(c, .44, 1.68, q, .52, 1.82, q + .05); P.kast(0x2a1c14, .28, 1.05, -.05, .38, 1.65, .05); P.kast(0x2a1c14, -.72, .6, -.06, -.55, 1.05, .06); P.kast(0x2a6a8a, -.25, 1.05, -.22, .2, 1.12, .22); };
  const liigub = (K, fn) => { const g = new T.Group(), n = K.g, P = Pen(K), enne = new Set(n.children); fn(P); P.lopp(); for (const c of [...n.children]) if (!enne.has(c)) g.add(c); n.add(g); K.lahti(g); return g; };
  Koht({
    id: 'tartu_manguasjamuuseum', nimi: 'Mänguasjamuuseum', x: 116962.2, z: 113475.3, a: .726, r: 36, kaugus: 400, etak: [710109], takso: [116968, 113477, 2.31],
    valis(K) {
      const P = Pen(K); kere(P);
      for (const x of [-4.4, 4.4]) { P.kast(0x5a3a22, x - .75, 0, .02, x + .75, .5, .5); karu(P, x - .4, .5, .28, 1); nukk(P, x + .1, .5, .28, 1, 0xc8342c, 0xd8a838); karu(P, x + .5, .5, .28, .7, 0xd8c8a0); K.takista(x - .75, 0, 0, x + .75, 1.2, .5); }
      P.lopp(); const h = liigub(K, q => hobu(q)); h.position.set(-2.7, 0, 1.3); K.ring(-2.7, 1.3, .55, 0, 1.6);
      for (const [a, b, c, d] of [[-15, -14.5, 15.1, 0], [9.4, -22, 15.6, -14.5], [-16, -29, 15.8, -21]]) K.takista(a, -2, b, c, 4, d);
      silt(K, 'MÄNGUASJAMUUSEUM', 5.4, .62, 0, 4.55, .62, 0, { bg: '#35503c', fg: '#f4efe0' });
      let t0 = 0; K.tick(dt => { if (t0 > 0) t0 -= dt; h.rotation.z = t0 > 0 ? Math.sin(t0 * 5) * .14 : 0; });
      K.uks(0, .3, 0, { to: 'saal', label: 'Astu muuseumi', w: 1.8 });
      K.tegu({ id: 'hobu', x: -2.7, z: 2.4, r: 1.3, label: 'Kiiguta hobust', fn: () => { t0 = 4; K.G.say(K.G.P, K.pick(['ma ei mahu selga', 'hirn tuli minu suust', 'sõidab kiiremini kui opel']), 2.4); if (!K.o.hobu) { K.o.hobu = 1; K.G.add(30, 'kiigutasid puuhobust'); } } });
    },
    sees: {
      saal: { valgus: { taevas: 0xfff2dc, maa: 0x8a745c }, tee(K) {
        const P = Pen(K), o = K.o, G = () => K.G, hiljem = (s, f) => G().hiljem(s, f);
        tuba(K, P, -9, -11, 3, -.4, 3.4, 0xe4d6b0, 0x9a6e46);
        for (let i = 1; i < 14; i++) P.porand(0x7e5836, -9, -11 + i * .76, 3, -10.98 + i * .76, .004);
        uks(P, 0, -.42, PI, 1.4, 2.5, RO); uks(P, 2.98, -5.6, -H2, 1.3, 2.4);
        const vitriin = (x, z, n) => { P.kast(0x5a3a22, x - 1.5, 0, z - .4, x + 1.5, .75, z + .4); P.kast(0x8a5a34, x - 1.5, 1.55, z - .35, x + 1.5, 1.6, z + .35); P.kast(0x5a3a22, x - 1.5, 2.45, z - .42, x + 1.5, 2.55, z + .42); for (const q of [-1.47, 1.41]) P.kast(0x5a3a22, x + q, .75, z - .4, x + q + .06, 2.45, z - .34); K.takista(x - 1.55, 0, z - .45, x + 1.55, 2.6, z + .45); for (let i = 0; i < 6; i++) { const X = x - 1.2 + i * .48; (i + n) % 3 ? nukk(P, X, .76, z, 1.1, [0xc8342c, 0x3a6aa8, 0x4a8a4a, 0xd86a9a][(i + n) % 4], [0x3a2416, 0xd8a838, 0x8a3a1a][i % 3]) : karu(P, X, .76, z, 1); (i + n) % 2 ? karu(P, X, 1.6, z, .75, 0xd8c8a0) : nukk(P, X, 1.6, z, .9, 0xf0e8d8, 0x3a2416); } };
        vitriin(-6.6, -10.4, 0); vitriin(-2.6, -10.4, 1); vitriin(1.3, -10.4, 2);
        P.kast(0x6a4428, -6.4, .7, -7.4, -1.6, .8, -3.8); for (const x of [-6.2, -1.9]) for (const z of [-7.2, -4.1]) P.kast(0x5a3a22, x, 0, z, x + .1, .7, z + .1); P.porand(0x5a8a3a, -6.3, -7.3, -1.7, -3.9, .81); K.takista(-6.4, 0, -7.4, -1.6, 1, -3.8);
        const RX = -4, RZ = -5.6, A = 1.9, B = 1.35, pt = t => [RX + Math.cos(t) * A, RZ + Math.sin(t) * B];
        for (let i = 0; i < 40; i++) { const t = i / 40 * PI * 2, [x, z] = pt(t), tx = -Math.sin(t) * A, tz = Math.cos(t) * B, L = Math.hypot(tx, tz), nx = tz / L * .13, nz = -tx / L * .13, dx = tx / L * .04, dz = tz / L * .04; P.nel(0x4a3424, [x - nx - dx, .83, z - nz - dz], [x - nx + dx, .83, z - nz + dz], [x + nx + dx, .83, z + nz + dz], [x + nx - dx, .83, z + nz - dz]); P.nel(0x4a3424, [x + nx - dx, .83, z + nz - dz], [x + nx + dx, .83, z + nz + dz], [x - nx + dx, .83, z - nz + dz], [x - nx - dx, .83, z - nz - dz]); }
        P.kast(0xc8a878, -3.4, .81, -6.2, -2.7, 1.2, -5.7); P.kelp(0x9a3a2a, -3.4, -6.2, -2.7, -5.7, 1.2, .25, .08); for (const [x, z] of [[-5, -5.8], [-4.4, -5], [-2.8, -5]]) { P.toru(0x5a3a1a, x, .81, z, .04, .04, .14, 5); P.toru(0x2a6a3a, x, .93, z, .18, 0, .4, 7); }
        for (let i = 0; i < 9; i++) { const x = -8.9, z = -9.4 + i * .95; P.kast(0x8a5a34, x, 1.5 + (i % 2) * .7, z, x + .34, 1.55 + (i % 2) * .7, z + .8); const k = i % 3, y = 1.55 + (i % 2) * .7; if (k == 0) karu(P, x + .17, y, z + .4, .7); else if (k == 1) { P.kast(0xc8342c, x + .04, y + .08, z + .1, x + .3, y + .3, z + .7); P.kast(0x2a6a8a, x + .06, y + .3, z + .12, x + .28, y + .46, z + .34); for (const q of [.2, .6]) P.kast(0x202020, x, y, z + q - .08, x + .34, y + .14, z + q + .08); } else { P.toru(0x3a6aa8, x + .17, y, z + .4, .03, .2, .18, 8); P.toru(0xd8a838, x + .17, y + .18, z + .4, .2, .02, .12, 8); } }
        P.lopp();
        const rong = liigub(K, q => { for (const [u, c] of [[0, 0xc8342c], [-.52, 0x2a6a8a], [-.98, 0xd8a838]]) { q.kast(c, u - .2, .9, -.11, u + .2, 1.12, .11); q.kast(0x202022, u - .2, .84, -.13, u + .2, .9, .13); } q.toru(0x202022, .1, 1.12, 0, .05, .08, .16, 8); q.kast(0x7a1c18, -.2, 1.12, -.11, -.04, 1.28, .11); });
        const vagun = rong.children.slice(); let soit = !!o.rong, t = 0;
        const paiguta = () => { const [x, z] = pt(t); rong.position.set(x, 0, z); rong.rotation.y = Math.atan2(-Math.cos(t) * B, -Math.sin(t) * A); };
        paiguta(); K.tick(dt => { if (soit) { t += dt * 1.1; paiguta(); } });
        K.uks(0, -.4, PI, { to: null, label: 'Mine välja', w: 1.4 }); K.uks(3, -5.6, -H2, { to: 'mang', label: 'Mine mängutuppa', w: 1.3 });
        const tadi = K.inimene({ x: 1.4, z: -7.6, a: -.9, nimi: 'muuseumitädi Õie', pose: 'seisab', jutt: ['vitriini ei lakuta', 'see karu on sinust vanem', 'rongi võib käima panna', 'nukud magavad öösel, ma loodan', 'käed puhtad v'], look: { top: 0x7a3a5a, hair: 0xc8c8c8, age: 66, female: 1, glasses: 1 } });
        K.tegu({ id: 'rong', x: -4, z: -3.1, r: 1.5, label: () => soit ? 'Peata rong' : 'Käivita rong', fn: () => { soit = !soit; o.rong = soit ? 1 : 0; G().fx?.('crank'); G().say(G().P, soit ? 'TUU TUUU' : 'jaam, välja', 2); if (soit && !o.r1) { o.r1 = 1; G().add(50, 'juhtisid rongi'); } } });
        K.tegu({ id: 'nukud', x: -2.6, z: -9.4, r: 1.4, label: 'Vaata nukke', fn: () => { G().say(G().P, K.pick(['see vaatab mind', 'kolmas pilgutas, kindlalt', 'Kak, see on sinu nägu', 'karul on üks silm kõrgemal']), 2.6); if (!o.n1) { o.n1 = 1; hiljem(2, () => G().say(tadi, 'ära jõllita vastu', 2.2)); G().add(20, 'vahtisid nukke'); } } });
      } },
      mang: { valgus: { taevas: 0xfff2dc, maa: 0x8a745c }, tee(K) {
        const P = Pen(K), o = K.o, G = () => K.G, hiljem = (s, f) => G().hiljem(s, f), VARV = [0xc8342c, 0x3a6aa8, 0xd8a838, 0x4a8a4a, 0x8a4a9a];
        tuba(K, P, 3, -11, 13, -.4, 3.4, 0xa8c4c8, 0xb08a5c);
        uks(P, 3.02, -5.6, H2, 1.3, 2.4); P.porand(0xc8342c, 5.4, -7.4, 10.6, -3.6, .006); P.porand(0xf0e0b8, 5.8, -7, 10.2, -4, .012);
        for (let i = 0; i < 12; i++) { const x = 3.6 + i * .76; P.kolm(VARV[i % 5], [x, 3, -10.96], [x + .25, 2.6, -10.96], [x + .5, 3, -10.96]); }
        { P.kast(0x8a2a24, 4, 0, -10.9, 6.6, 1.25, -10.1); P.kast(0x8a2a24, 4, 1.25, -10.9, 4.35, 2.7, -10.6); P.kast(0x8a2a24, 6.25, 1.25, -10.9, 6.6, 2.7, -10.6); P.kast(0xd8a838, 3.9, 2.6, -10.95, 6.7, 2.95, -10.5); P.kast(0x1c2438, 4.35, 1.25, -10.96, 6.25, 2.6, -10.85); K.takista(3.9, 0, -11, 6.7, 3, -10.05); }
        for (let i = 0; i < 7; i++) { const x = 11.4 + (i % 3) * .38, z = -9.6 + (i / 3 | 0) * .4; P.kast(VARV[i % 5], x, 0, z, x + .3, .3, z + .3); }
        P.lopp();
        const h = liigub(K, q => hobu(q, 0xe8e0d0)); h.position.set(11, 0, -2.6); h.rotation.y = PI; K.ring(11, -2.6, .6, 0, 1.6);
        const lohe = liigub(K, q => { nukk(q, 0, 0, 0, .9, 0x3a8a4a, 0xd8342c); }), lohe2 = liigub(K, q => { karu(q, 0, 0, 0, .8, 0x6a4a2a); });
        lohe.position.set(4.9, 1.25, -10.4); lohe2.position.set(5.7, 1.25, -10.4);
        const torn = new T.Group(); K.g.add(torn); K.lahti(torn);
        const klots = i => { const m = new T.Mesh(new T.BoxGeometry(.3, .3, .3), K.mat(VARV[i % 5])); m.position.set(8 + ((i * 7) % 5 - 2) * .03, .15 + i * .3, -8.6); m.rotation.y = i * .4; torn.add(m); };
        let n = 0, ratsu = 0, teater = 0;
        K.tick((dt, t) => { ratsu = Math.max(0, ratsu - dt); teater = Math.max(0, teater - dt); h.rotation.z = ratsu > 0 ? Math.sin(t * 5) * .13 : 0; lohe.position.y = 1.25 + (teater > 0 ? Math.abs(Math.sin(t * 6)) * .3 : 0); lohe2.position.y = 1.25 + (teater > 0 ? Math.abs(Math.cos(t * 5)) * .3 : 0); });
        K.uks(3, -5.6, H2, { to: 'saal', label: 'Mine tagasi', w: 1.3 });
        K.tegu({ id: 'klots', x: 8, z: -7.5, r: 1.4, label: () => n >= 6 ? 'Lükka torn ümber' : 'Lao klotsi', fn: () => { if (n >= 6) { torn.clear(); n = 0; G().fx?.('hit'); return G().say(G().P, 'PRAUHH', 1.6); } klots(n++); G().fx?.('pick'); if (n == 6) { G().say(G().P, 'kõrgem kui Jaani torn', 2.4); if (!o.torn) { o.torn = 1; G().add(60, 'ladusid torni'); } } } });
        K.tegu({ id: 'ratsu', x: 9.8, z: -2.6, r: 1.4, label: 'Ratsuta kiikhobusel', fn: () => { const g = G(), c = g.koht?.(K, 11, -2.6, -H2); if (!c || g.P.sc) return; ratsu = 6; const q = g.P.sc = { x: c.x, y: c.y + 1.12, z: c.z, face: c.face, cam: [c.face + 2.2, .25, 4], out: [g.P.p.x, g.P.p.y, g.P.p.z, g.P.face], pose: (m, t) => { g.sit?.(m, t); m.armL?.rotation.set(-1, 0, .2); m.armR?.rotation.set(-1, 0, -.2); } }; g.say(g.P, 'JIIHAA', 2); hiljem(6, () => { if (g.P.sc !== q) return; g.P.sc = null; g.P.p.set(...q.out.slice(0, 3)); if (!o.ratsu) { o.ratsu = 1; g.add(50, 'ratsutasid kuus sekundit'); } }); } });
        K.tegu({ id: 'teater', x: 5.3, z: -9, r: 1.5, label: 'Mängi nukuteatrit', fn: () => { const g = G(), m = o.teater = (o.teater || 0) + 1, [a, b] = [['anna õlu tagasi', 'mis õlu, ma olen karu'], ['mina olen kuningas', 'sina oled sokk'], ['kes sõi putru', 'see oli Boge']][(m - 1) % 3]; teater = 4; g.say(g.P, a, 1.8); hiljem(1.9, () => g.say(g.P, b, 2)); if (m == 1) g.add(40, 'andsid etenduse'); } });
      } }
    }
  });
}
