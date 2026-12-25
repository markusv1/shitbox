// Antoniuse õu, the craftsmen's courtyard behind Lutsu tn: stone gate posts with an arch off the street, cobbled yard with plank workshops, a forge and a leather shop to work in, pottery stalls, benches, bunting and a little stage; the old houses around stay as they are. Frame: the mouth of the passage, +z out to Lutsu street.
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
  const PUU = 0x8a6238, TU = 0x54381f, VA = 0xf0e8d6, KI = 0xb8b0a0, RA = 0x3a3a40, PU = 0x9a3c2c, SI = 0x2a6a7a, KO = 0xe0a830, NA = 0x8a4a24, MU = 0x1c1c20;
  const liigub = (K, fn) => { const g = new T.Group(), P = Pen(K), n = K.g, enne = new Set(n.children); fn(P); P.lopp(); for (const c of [...n.children]) if (!enne.has(c)) g.add(c); n.add(g); K.lahti(g); return g; };
  const haamer = q => { q.kast(PUU, -.025, 0, -.025, .025, .42, .025); q.kast(RA, -.11, .42, -.05, .11, .52, .05); };
  const alasi = (P, x, z) => { P.toru(TU, x, 0, z, .3, .26, .55, 8); P.kast(RA, x - .16, .55, z - .12, x + .16, .68, z + .12); P.kast(RA, x - .32, .68, z - .14, x + .26, .85, z + .14); P.kolm(RA, [x + .26, .85, z + .1], [x + .55, .84, z], [x + .26, .85, z - .1]); P.kolm(RA, [x + .26, .72, z + .1], [x + .55, .84, z], [x + .26, .85, z + .1]); P.kolm(RA, [x + .26, .85, z - .1], [x + .55, .84, z], [x + .26, .72, z - .1]); };
  const hobuseraud = (P, x, y, z, c = RA) => { for (let i = 0; i <= 8; i++) { const a = -.4 + i / 8 * (PI + .8); P.kast(c, x + Math.cos(a) * .14 - .035, y + Math.sin(a) * .14 - .035, z, x + Math.cos(a) * .14 + .035, y + Math.sin(a) * .14 + .035, z + .04); } };
  const kuur = (K, P, x0, x1, y) => { const z0 = -31, z1 = -26.4; for (const [a, b, c, d] of [[x0, z1, x1, z1], [x1, z1, x1, z0], [x1, z0, x0, z0], [x0, z0, x0, z1]]) { const s = P.sein(a, b, c, d); s.plaat(TU, 0, s.L, y - 1, y + 2.7); for (let u = .4; u < s.L - .2; u += .4) s.plaat(PUU, u - .17, u + .17, y - 1, y + 2.7, .015); } P.kelp(0x8a3a2c, x0, z0, x1, z1, y + 2.7, 1.5, .45); uks(P, (x0 + x1) / 2, z1 + .03, 0, 1.2, 2.2, 0x6a4a2a); K.takista(x0, y - 1, z0, x1, y + 2.7, z1); };
  Koht({
    id: 'tartu_antoniuse_ou', nimi: 'Antoniuse õu', x: 116985.5, z: 113467.6, a: -2.549, r: 46, kaugus: 300, etak: [], jata: true, takso: [116983, 113464, 2.31],
    valis(K) {
      const W = World, O = [116985.5, 113467.6], c = Math.cos(-2.549), s = Math.sin(-2.549), y0 = W.ground(...O), maa = (x, z) => W.ground(O[0] + x * c + z * s, O[1] - x * s + z * c) - y0;
      const P = Pen(K), o = K.o, G = () => K.G, say = (who, t) => G().say(who, t, 2.4);
      for (let i = 0; i < 12; i++) for (let j = 0; j < 8; j++) { const x = -21 + i * 2, z = -27 + j * 2; if (z >= -15 && (x < -3.6 || x >= 2.6)) continue; const p = (X, Z) => [X, maa(X, Z) + .06, Z]; P.nel((i + j) % 2 ? 0x9a9080 : 0x8d8474, p(x, z + 2), p(x + 2, z + 2), p(x + 2, z), p(x, z)); }
      for (let z = -13; z < 1; z += 2) { const p = (X, Z) => [X, maa(X, Z) + .06, Z]; P.nel((z + 13) % 4 ? 0x9a9080 : 0x8d8474, p(-3.2, z + 2), p(3.2, z + 2), p(3.2, z), p(-3.2, z)); }
      for (const x of [-3.2, 3.2]) { const y = maa(x, 0); P.kast(KI, x - .35, y - 1, -.35, x + .35, y + 3.2, .35); P.kast(PU, x - .45, y + 3.2, -.45, x + .45, y + 3.45, .45); K.takista(x - .35, y - 1, -.35, x + .35, y + 3.4, .35); }
      { const y = maa(0, 0); for (let i = 0; i < 10; i++) { const a = i / 10 * PI, b = (i + 1) / 10 * PI, q = (t, r, z) => [Math.cos(t) * r, y + 3.2 + Math.sin(t) * r * .45, z]; P.nel(KI, q(a, 2.85, .1), q(a, 3.45, .1), q(b, 3.45, .1), q(b, 2.85, .1)); P.nel(KI, q(b, 2.85, -.1), q(b, 3.45, -.1), q(a, 3.45, -.1), q(a, 2.85, -.1)); } }
      for (const [x, n] of [[-16, 0], [-6, 1]]) kuur(K, P, x - 3, x + 3, maa(x, -26));
      { const y = maa(-13, -25); alasi(P, -13.4, -24.6); K.takista(-13.7, -1, -24.9, -13, 1, -24.3); P.kast(KI, -19.6, y, -25.8, -18.2, y + .8, -24.6); P.kast(MU, -19.4, y + .8, -25.6, -18.4, y + .86, -24.8); P.toru(0xff8a20, -18.9, y + .86, -25.2, .3, 0, .4, 7); P.toru(0xffd040, -18.8, y + .9, -25.1, .15, 0, .3, 6); K.takista(-19.6, y - 1, -25.8, -18.2, y + .9, -24.6); }
      { const y = maa(-6, -25); P.kast(PUU, -3.6, y + .8, -25.6, -1.4, y + .88, -24.6); for (const x of [-3.5, -1.6]) P.kast(TU, x, y, -25.5, x + .1, y + .8, -24.7); for (let i = 0; i < 4; i++) P.kast([NA, 0x5a3018, 0xa86a34, PU][i], -3.45 + i * .5, y + .88, -25.45, -3.1 + i * .5, y + .93, -24.8); K.takista(-3.6, y - 1, -25.6, -1.4, y + .95, -24.6); }
      { const y = maa(-18, -19); P.kast(TU, -21.5, y - .5, -22, -17.5, y + .35, -16); for (const z of [-21.9, -16.2]) P.kast(RA, -21.4, y + .35, z, -21.3, y + 3, z + .1); P.kast(PU, -21.45, y + 2.5, -22, -21.35, y + 3.1, -16); K.takista(-21.5, y - 1, -22, -17.5, y + .35, -16); }
      for (const [x, z, col] of [[1.6, -19, SI], [1.6, -23, PU]]) { const y = maa(x, z); P.kast(PUU, x - .7, y + .75, z - 1.1, x + .5, y + .85, z + 1.1); for (const q of [-1, .9]) P.kast(TU, x - .5, y, z + q, x + .3, y + .75, z + q + .1); for (const q of [-1.05, 1]) P.kast(TU, x + .4, y, z + q, x + .5, y + 2.4, z + q + .08); P.nel(col, [x - 1, y + 2.2, z + 1.25], [x + .65, y + 2.55, z + 1.25], [x + .65, y + 2.55, z - 1.25], [x - 1, y + 2.2, z - 1.25]); for (let i = 0; i < 5; i++) { const Z = z - .8 + i * .4; P.toru([NA, VA, 0x4a6a8a, KO, 0x6a3a2a][i], x - .2, y + .85, Z, .08, .14, .16, 8); P.toru([NA, VA, 0x4a6a8a, KO, 0x6a3a2a][i], x - .2, y + 1.01, Z, .14, .07, .1, 8); } K.takista(x - .7, y - 1, z - 1.1, x + .5, y + .9, z + 1.1); }
      for (const [x, z] of [[-11, -18], [-11, -22]]) { const y = maa(x, z); P.kast(PUU, x - 1.1, y + .72, z - .4, x + 1.1, y + .8, z + .4); for (const q of [-.9, .8]) P.kast(TU, x + q, y, z - .35, x + q + .1, y + .72, z + .35); for (const q of [-.75, .75]) P.kast(PUU, x - 1.1, y + .4, z + q - .15, x + 1.1, y + .46, z + q + .15); K.takista(x - 1.1, y - 1, z - .4, x + 1.1, y + .85, z + .4); K.iste(x - .3, z + .75, PI, { h: .46 + y }); }
      { const zr = [-15, -25]; for (const z of zr) for (let i = 0; i < 18; i++) { const x = -20 + i * 1.3, y = 3.6 - Math.sin(i / 17 * PI) * .5; P.kolm([PU, KO, SI, VA][i % 4], [x, y, z], [x + .25, y - .45, z], [x + .5, y, z]); P.kolm([PU, KO, SI, VA][i % 4], [x + .5, y, z], [x + .25, y - .45, z], [x, y, z]); } for (const z of zr) for (const x of [-20.2, 3.4]) P.kast(TU, x - .06, -1, z - .06, x + .06, 3.65, z + .06); }
      P.lopp();
      silt(K, 'ANTONIUSE ÕU', 3.8, .6, 0, maa(0, 0) + 3.85, .16, 0, { bg: '#54381f', fg: '#f0e8d6' });
      silt(K, 'SEPIKODA', 2, .42, -16, maa(-16, -26) + 2.48, -26.32, 0, { bg: '#2a2a30', fg: '#ffb050' });
      silt(K, 'NAHAKODA', 2, .42, -6, maa(-6, -26) + 2.48, -26.32, 0, { bg: '#6a3a1c', fg: '#f0e8d6' });
      K.uks(-16, -26.2, 0, { to: 'sepikoda', label: 'Mine sepikotta', y: maa(-16, -26), w: 1.3 }); K.uks(-6, -26.2, 0, { to: 'nahakoda', label: 'Mine nahakotta', y: maa(-6, -26), w: 1.3 });
      const meis = K.inimene({ x: 3, z: -16.6, y: maa(3, -17), a: -1.3, nimi: 'savimeister Ruth', pose: 'seisab', jutt: ['kruus on käsitsi, seepärast kõver', 'sepp on seal nurgas, kuulda v', 'katki teed, ostad ära', 'vaikne õu, kuni sepp tööle hakkab'], look: { top: 0x6a7a4a, hair: 0x8a4a2a, age: 38, female: 1 } });
      const pill = K.inimene({ x: -19.5, z: -19, y: maa(-19.5, -19) + .35, a: H2, nimi: 'lõõtsamees Jaak', pose: 'seisab', jutt: ['üks lugu euro', 'lõõtsa on kahel pool õue, see siin on parem', 'tantsida võib, kivid on tasuta'], look: { top: 0x7a2a2a, hair: 0x9a9288, age: 58, hat: 1 } });
      K.tegu({ id: 'lugu', x: -16.8, z: -19, r: 1.4, y: maa(-17, -19), label: 'Telli lugu (1 €)', fn: () => { if (!G().maksa(1)) return say(pill, 'tasku tühi, mina vaikin'); G().fx?.('choir'); say(pill, K.pick(['TIIDILI TAADILI', 'see oli polka, vist', 'järgmine on kurb'])); G().varu.elu?.lahe(10); if (!o.lugu) { o.lugu = 1; G().add(30, 'tellisid loo'); } } });
      K.tegu({ id: 'kruus', x: .2, z: -21, r: 1.3, y: maa(0, -21), label: 'Koputa kruusi', fn: () => { G().fx?.('clank'); say(meis, K.pick(['kõliseb, järelikult terve', 'ettevaatust, see on tellitud', 'see on lillepott, mitte kruus'])); if (!o.kruus) { o.kruus = 1; G().add(20, 'koputasid kruusi'); } } });
    },
    sees: {
      sepikoda: { valgus: { taevas: 0xffc890, maa: 0x4a3428 }, tee(K) {
        const P = Pen(K), o = K.o, G = () => K.G, hiljem = (s, f) => G().hiljem(s, f);
        tuba(K, P, -20.5, -35, -11.5, -27, 3.4, 0x8a8074, 0x5a5048, 0x3a2e24);
        uks(P, -16, -27.02, PI, 1.3, 2.2, TU);
        P.kast(KI, -20.3, 0, -34.8, -17.8, .85, -33); P.kast(MU, -20, .85, -34.6, -18.1, .9, -33.3); P.kast(0x6a6258, -20.2, 2, -35, -17.9, 2.5, -33.6); P.kast(0x6a6258, -19.6, 2.5, -35, -18.6, 3.4, -34.2); for (const x of [-20.15, -18.1]) P.kast(KI, x, .85, -34.9, x + .15, 2, -34.6); K.takista(-20.4, 0, -35, -17.8, 2.5, -33);
        alasi(P, -16.6, -32); K.takista(-16.95, 0, -32.3, -16.05, .9, -31.7);
        P.kast(TU, -14.2, 0, -35, -12.2, .75, -34); P.kast(0x3a6a8a, -14.1, .75, -34.9, -12.3, .78, -34.1); K.takista(-14.2, 0, -35, -12.2, .8, -34);
        for (let i = 0; i < 7; i++) { const x = -15.8 + i * .5; P.kast(RA, x, 1.3 + (i % 3) * .1, -34.98, x + .06, 2.3, -34.92); P.kast(RA, x - .1, 2.3, -34.98, x + .16, 2.45 + (i % 2) * .08, -34.9); }
        for (let i = 0; i < 4; i++) hobuseraud(P, -11.6, 2 + (i % 2) * .4, -32 + i * .6, RA);
        for (let i = 0; i < 4; i++) hobuseraud(P, -15.4 + i * .5, 2.85, -34.98, RA);
        P.lopp(); K.valgus(-19, 1.6, -33.4, 0xff7a20, 10, 9); K.valgus(-15, 3, -30, 0xffd8a0, 7, 10);
        const tuli = new T.Group(); for (const [x, z, h, c] of [[-19.4, -34, .7, 0xff6a18], [-18.9, -33.8, .9, 0xff9a20], [-18.5, -34.1, .6, 0xffd040]]) { const m = new T.Mesh(new T.ConeGeometry(.2, h, 7), new T.MeshBasicMaterial({ color: c })); m.position.set(x, .9 + h / 2, z); tuli.add(m); } K.g.add(tuli); K.lahti(tuli);
        const h = liigub(K, haamer), raud = new T.Mesh(new T.BoxGeometry(.4, .05, .06), new T.MeshBasicMaterial({ color: 0xff8020 })); h.position.set(-16.9, .88, -31.95); h.rotation.z = -1.4; raud.position.set(-16.55, .88, -32); K.g.add(raud); K.lahti(raud);
        let loo = 0, kuum = 0, n = 0;
        K.tick((dt, t) => { loo = Math.max(0, loo - dt); kuum = Math.max(0, kuum - dt); h.rotation.z = loo > 0 ? -.2 - Math.abs(Math.sin(t * 9)) * 1.2 : -1.45; tuli.children.forEach((m, i) => m.scale.y = 1 + (kuum > 0 ? .8 : 0) + Math.sin(t * 5 + i * 2) * .15); });
        K.uks(-16, -27, PI, { to: null, label: 'Mine õue', w: 1.3 });
        const sepp = K.inimene({ x: -14.6, z: -31.4, a: -1.1, nimi: 'sepp Uku', pose: 'seisab', jutt: ['tao siis, kui raud on kuum', 'sõrm ei ole raud, ära tao', 'hobust meil pole, rauad on küll', 'kannata, roos ei valmi vihaga'], look: { top: 0x3a2a1a, bottom: 0x2a2a30, hair: 0x6a3a1a, age: 46 } });
        K.tegu({ id: 'lootsa', x: -18.2, z: -32.2, r: 1.4, label: 'Pumpa lõõtsa', fn: () => { kuum = 6; G().fx?.('crank'); G().say(G().P, K.pick(['PUHH PUHH', 'kulmud läksid']), 2); } });
        K.tegu({ id: 'tao', x: -16.6, z: -31, r: 1.4, label: () => `Tao rauda (${n}/5)`, fn: () => { const g = G(); if (!kuum) return g.say(sepp, 'raud on külm, pumpa', 2.2); loo = .7; g.fx?.('clank'); if (++n < 5) return g.say(g.P, ['KLÕNK', 'KLANK', 'KLÕNN', 'AU, peaaegu'][n - 1], 1.2); n = 0; o.rauad = (o.rauad || 0) + 1; g.say(sepp, ['hobuseraud, õnne jagub', 'see pidi nael olema, aga käib', 'kõver nagu Boge selg'][(o.rauad - 1) % 3], 2.8); if (o.rauad == 1) g.add(120, 'tagusid hobuseraua'); else g.toast('veel üks raud'); } });
        K.tegu({ id: 'karasta', x: -13.2, z: -33, r: 1.3, label: 'Karasta vees', fn: () => { G().fx?.('gulp'); G().puff?.(new T.Vector3(G().P.p.x, G().P.p.y + 1.2, G().P.p.z), 10, 0xe8eef2, { up: 1, sp: .5, s: .1 }); G().say(G().P, 'SSSSSS', 1.8); } });
      } },
      nahakoda: { valgus: { taevas: 0xfff0d8, maa: 0x7a5a40 }, tee(K) {
        const P = Pen(K), o = K.o, G = () => K.G;
        tuba(K, P, -10.5, -34.5, -1.5, -27, 3.2, 0xd8c4a0, 0x8a6440);
        uks(P, -6, -27.02, PI, 1.3, 2.2, TU);
        P.kast(PUU, -8.4, .82, -32.4, -4.6, .9, -30.8); for (const x of [-8.3, -4.8]) for (const z of [-32.3, -31]) P.kast(TU, x, 0, z, x + .1, .82, z + .1); P.kast(0x3a7a4a, -7.6, .9, -32.1, -5.4, .915, -31.1); P.kast(NA, -7.2, .915, -31.9, -5.9, .93, -31.3); P.kast(RA, -5.3, .9, -31.6, -5, .96, -31.5); P.kast(KI, -8.1, .9, -31.4, -7.9, 1.02, -31.2); K.takista(-8.4, 0, -32.4, -4.6, 1, -30.8);
        for (let i = 0; i < 5; i++) { const x = -10.1 + i * 1.2, c = [NA, 0x5a3018, 0xa86a34, 0x2a1a14, PU][i]; P.kast(c, x, 1.1, -34.46, x + .85, 2.4, -34.42); P.kast(c, x - .12, 2.15, -34.45, x + .97, 2.35, -34.41); }
        for (let i = 0; i < 6; i++) { const z = -33.4 + i * .5; P.kast([NA, 0x2a1a14, PU][i % 3], -1.58, .9 + (i % 2) * .15, z, -1.52, 2.2, z + .12); P.kast(KO, -1.6, 2.2, z + .02, -1.52, 2.3, z + .1); }
        for (let i = 0; i < 3; i++) { const x = -3.9 + i * .8; P.kast(TU, x - .05, 0, -34.2, x + .05, 1.2, -34.1); P.toru([NA, 0x5a3018, PU][i], x, 1.2, -34.15, .28, .12, .35, 8); }
        P.lopp(); K.valgus(-6, 2.7, -31.5, 0xffe8c0, 9, 10);
        K.uks(-6, -27, PI, { to: null, label: 'Mine õue', w: 1.3 });
        const liis = K.inimene({ x: -3.4, z: -31.4, a: -1.2, nimi: 'nahameister Liis', pose: 'seisab', jutt: ['mõõda kaks korda, lõika üks', 'vöö venib koos omanikuga', 'see hais on ehtne', 'nuga on terav, sina ole ka'], look: { top: 0x5a3a2a, hair: 0x2a1a10, age: 33, female: 1, glasses: 1 } });
        const E = [['Lõika nahka', 'krrrts, sirgelt peaaegu'], ['Löö augud', 'tok tok tok, seitse auku, üks sõrmes'], ['Õmble servad', 'niit läks ka varrukast läbi']];
        let n = 0;
        K.tegu({ id: 'nahk', x: -6.4, z: -30, r: 1.5, label: () => E[n][0], fn: () => { const g = G(); g.fx?.(n == 1 ? 'clank' : 'pick'); g.say(g.P, E[n][1], 2.4); if (++n < 3) return; n = 0; o.vood = (o.vood || 0) + 1; g.hiljem(2.5, () => g.say(liis, K.pick(['vöö valmis, püksid jäävad üles', 'see on rohkem koerarihm', 'ilus, ainult pannal on tagurpidi']), 2.8)); if (o.vood == 1) g.add(120, 'tegid nahkvöö'); else g.toast('veel üks vöö'); } });
        K.tegu({ id: 'polla', x: -2.8, z: -28.8, r: 1.3, label: 'Proovi põlle', fn: () => { G().say(G().P, K.pick(['näen välja nagu meister', 'põll on suurem kui mina']), 2.4); if (!o.polla) { o.polla = 1; G().add(20, 'kandsid meistripõlle'); } } });
      } }
    }
  });
}
