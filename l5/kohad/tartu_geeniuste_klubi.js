// Geeniuste klubi, the alternative club in the old gymnasium house at Magasini 5: two floors of faded plaster with tall arched upper windows, a painted mural, a yard with benches, a beer kiosk, a little stage and lamp strings; inside a cheap bar and a gig hall. Frame: the middle of the yard wall, +z out into the yard, +x towards Magasini street.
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
  const SE = 0xb8a878, AL = 0x4a4650, VA = 0xe8e0cc, KA = 0x54342c, KL = 0x2e3c4c, PU = 0x8a3a2a, KO = 0xf0c830, SI = 0x2a8a9a, RO = 0xd85a8a, HA = 0x6a9a3a, PUU = 0x8a6238;
  const kere = P => {
    const pts = [[-12.7, 1.7], [-1.7, 1.7], [-1.7, -2], [12.4, -1.8], [12.9, -13.4], [2.3, -13.5], [2.3, -17.3], [-12.8, -17.3]];
    pts.forEach(([x, z], i) => { const [a, b] = pts[(i + 1) % pts.length], s = P.sein(x, z, a, b), n = Math.max(1, Math.round(s.L / 2.7)), w = s.L / n; s.plaat(0x6a645a, 0, s.L, -1.5, .5, .05); s.plaat(AL, 0, s.L, .5, 4.2); s.plaat(SE, 0, s.L, 4.2, 9.2); s.plaat(VA, 0, s.L, 4.2, 4.45, .08); s.plaat(VA, 0, s.L, 8.8, 9.2, .12); for (let j = 0; j < n; j++) { const u = w * (j + .5), uks = i == 0 && j == 1 || i == 2 && j == 2; if (!uks) s.aken(u, 1.2, 1.2, 2.1, VA, KL); s.aken(u, 5.2, 1.3, 2.6, VA, j % 3 == 1 ? 0x8a6a3a : KL, 1); } });
    for (const [x0, z0, x1, z1] of [[-12.8, -17.3, -1.7, 1.7], [-1.7, -13.4, 12.9, -1.8], [-1.7, -17.3, 2.3, -13.4]]) P.kelp(KA, x0, z0, x1, z1, 9.2, 3, .3);
    { const s = P.sein(-1.7, -2, 12.4, -1.8), v = [SI, KO, RO, HA, PU]; for (let i = 0; i < 16; i++) { const u = .5 + i * .8, h = 1 + ((i * 7) % 5) * .45; if (u > 5.2 && u < 8) continue; s.plaat(v[i % 5], u, u + .75, .5, .5 + h * .6, .09); s.kaar(v[(i + 2) % 5], u + .38, .5 + h * .6, .75, .4, .1); } s.kaar(VA, 11.4, 2.6, 1.6, .8, .12); for (const q of [-.3, .3]) s.kaar(0x1a1a1c, 11.4 + q, 2.75, .25, .16, .13); s.plaat(0x1a1a1c, 11, 11.8, 2.2, 2.35, .13); }
    for (const [x, z, a] of [[-7.2, 1.72, 0], [4.9, -1.88, 0]]) uks(P, x, z, a, 1.3, 2.5, PU);
  };
  const liigub = (K, fn) => { const g = new T.Group(), P = Pen(K), n = K.g, enne = new Set(n.children); fn(P); P.lopp(); for (const c of [...n.children]) if (!enne.has(c)) g.add(c); n.add(g); K.lahti(g); return g; };
  const jook = (K, hind, kes) => { const G = K.G; if (!G.maksa(hind)) return G.say(kes, 'raha enne, siis klaas', 2.4); if (G.who == 'habe') { G.take('laua'); return G.say(kes, 'pits viina, sulle õlut ei paku', 2.4); } G.take('beer'); G.say(kes, K.pick(['odav ja külm', 'vaht on maja poolt', 'klaas too tagasi']), 2.4); if (!K.o.olu) { K.o.olu = 1; G.add(40, 'jõid geeniustega'); } };
  Koht({
    id: 'tartu_geeniuste_klubi', nimi: 'Geeniuste klubi', x: 117182, z: 113317, a: -2.79, r: 34, kaugus: 400, etak: [6124793], takso: [117153, 113316, 0],
    valis(K) {
      const P = Pen(K), o = K.o, G = () => K.G; kere(P);
      P.porand(0x8a8272, -11, 2, 20, 11.5, .05);
      for (const [x, z] of [[-9.5, 7.5], [-4, 8.5]]) { P.kast(PUU, x - 1, .72, z - .45, x + 1, .8, z + .45); for (const q of [-.8, .7]) P.kast(PUU, x + q, 0, z - .4, x + q + .1, .72, z + .4); for (const s of [-1, 1]) P.kast(0x6a4a2a, x - 1, .42, z + s * .8 - .16, x + 1, .48, z + s * .8 + .16); K.takista(x - 1, -1, z - .45, x + 1, .85, z + .45); K.iste(x - .4, z + .8, PI, { h: .48 }); }
      P.kast(0x5a4a3a, 12, 0, 6, 16, .45, 10); K.takista(12, -1, 6, 16, .45, 10); for (const x of [12.1, 15.8]) P.kast(0x202024, x, .45, 9.8, x + .12, 3.2, 9.92); P.kast(RO, 12.1, 2.7, 9.9, 15.9, 3.3, 9.95);
      for (const x of [12.6, 15.4]) { P.kast(0x1c1c20, x - .35, .45, 9, x + .35, 1.6, 9.6); P.toru(0x4a4a50, x, 1.3, 8.98, .2, .2, .02, 8); }
      P.kast(SI, 3.5, 0, 9.4, 6.5, 1.05, 10.4); P.kast(PUU, 3.4, 1.05, 9.3, 6.6, 1.12, 10.5); for (const x of [3.55, 6.35]) P.kast(PUU, x, 1.1, 10.2, x + .1, 2.5, 10.3); for (let i = 0; i < 6; i++) { P.nel(i % 2 ? KO : PU, [3.3 + i * .57, 2.3, 9], [3.87 + i * .57, 2.3, 9], [3.87 + i * .57, 2.75, 10.6], [3.3 + i * .57, 2.75, 10.6]); } for (let i = 0; i < 4; i++) P.toru([HA, PU, KO, SI][i], 3.9 + i * .7, 1.12, 9.8, .08, .05, .32, 6); K.takista(3.4, -1, 9.3, 6.6, 1.2, 10.5);
      for (const [x, z] of [[1.2, 3], [1.9, 3.2], [8.8, 10.8]]) { P.toru(PUU, x, 0, z, .3, .36, .45, 8); P.toru(PUU, x, .45, z, .36, .3, .45, 8); P.toru(AL, x, .42, z, .37, .37, .06, 8); K.ring(x, z, .4, -1, 1); }
      for (const x of [-11, 0, 10, 19]) { P.kast(0x2a2a2e, x - .05, 0, 11.3, x + .05, 3.4, 11.4); K.ring(x, 11.35, .1, 0, 3.4); }
      for (let k = 0; k < 3; k++) { const x0 = [-11, 0, 10][k], x1 = [0, 10, 19][k]; for (let i = 0; i < 12; i++) { const u = (i + .5) / 12, x = x0 + (x1 - x0) * u, y = 3.4 - Math.sin(u * PI) * .6; P.toru([0xffd860, 0xff8a70, 0x8ae0e8][i % 3], x, y - .12, 11.35, .03, .08, .1, 5); const [xa, ya, xb, yb] = [i, i + 1].flatMap(j => [x0 + (x1 - x0) * j / 12, 3.4 - Math.sin(j / 12 * PI) * .6]); P.nel(0x202020, [xa, ya - .012, 11.36], [xb, yb - .012, 11.36], [xb, yb + .012, 11.36], [xa, ya + .012, 11.36]); P.nel(0x202020, [xb, yb - .012, 11.34], [xa, ya - .012, 11.34], [xa, ya + .012, 11.34], [xb, yb + .012, 11.34]); } }
      P.lopp();
      for (const [a, b, c, d] of [[-12.7, -17.3, -1.7, 1.7], [-1.7, -13.4, 12.9, -1.9], [-1.7, -17.3, 2.3, -13.4]]) K.takista(a, -2, b, c, 9, d);
      silt(K, 'GEENIUSTE KLUBI', 5.6, .75, -7.2, 3.6, 1.8, 0, { bg: '#1a1a1e', fg: '#f0c830' });
      silt(K, 'saal  →  täna bänd', 2.6, .5, 4.9, 3.25, -1.75, 0, { bg: '#d85a8a', fg: '#ffffff' });
      silt(K, 'ÕU LAHTI\nõlu 2 €', 1.5, .7, 5, 1.75, 9.28, PI, { bg: '#f4efe0', fg: '#2a2a30' });
      K.uks(-7.2, 1.95, 0, { to: 'baar', label: 'Mine baari', w: 1.4 }); K.uks(4.9, -1.65, 0, { to: 'saal', label: 'Mine saali', w: 1.4 });
      const myyja = K.inimene({ x: 5, z: 10.9, a: PI, nimi: 'kioskimüüja Tiiu', pose: 'seisab', jutt: ['kaks eurot, odavam on ainult vihm', 'bänd teeb proovi, anna andeks', 'geenius olla ei pea, maksma peab'], look: { top: 0x3a6a4a, hair: 0xb8422a, age: 27, female: 1 } });
      K.inimene({ x: 10.6, z: 5.4, a: .9, nimi: 'trummar Siim', pose: 'seisab', jutt: ['trumm on veel bussis', 'õues ei löö, naabrid', 'tule õhtul, ma löön valesti'], look: { top: 0x1a1a1e, hair: 0x2a1a10, age: 31 } });
      K.tegu({ id: 'kiosk', x: 5, z: 8.4, r: 1.3, label: () => G().who == 'habe' ? 'Telli pits (2 €)' : 'Telli õlu (2 €)', fn: () => jook(K, 2, myyja) });
      K.tegu({ id: 'lava', x: 11, z: 8, r: 1.4, label: 'Laula õuelaval', fn: () => { const g = G(); g.fx?.('choir'); g.say(g.P, K.pick(['OOOO OPEL', 'ma unustasin sõnad', 'LAA LAA, pool hoovi põgenes']), 2.4); g.hiljem(2.5, () => g.say(myyja, K.pick(['veel üks lugu ja hind tõuseb', 'ilus, aga lõpeta', 'bravo, vist']), 2.4)); if (!o.laul) { o.laul = 1; g.add(40, 'esinesid õuelaval'); } } });
    },
    sees: {
      baar: { valgus: { taevas: 0xfff0d0, maa: 0x8a6a58 }, tee(K) {
        const P = Pen(K), o = K.o, G = () => K.G;
        tuba(K, P, -13, -10, -2, 1.4, 3.4, 0x7a4a3a, 0x6a4a30, 0x3a3030);
        uks(P, -7.2, 1.38, PI, 1.4, 2.5, PU);
        P.kast(0x4a3020, -12.3, 0, -8.6, -8.3, 1.08, -7.8); P.kast(PUU, -12.4, 1.08, -8.7, -8.2, 1.15, -7.7); for (let i = 0; i < 3; i++) { const x = -11.6 + i * 1.3; P.toru(0xc9a24a, x, 1.15, -8, .04, .04, .35, 6); P.kast(0x202020, x - .03, 1.5, -8.06, x + .03, 1.66, -7.98); } K.takista(-12.4, 0, -10, -8.2, 1.3, -7.7);
        for (let k = 0; k < 2; k++) { P.kast(0x3a2418, -12.3, 1.4 + k * .65, -10, -8.3, 1.46 + k * .65, -9.7); for (let i = 0; i < 14; i++) P.toru([HA, PU, KO, SI, 0x8a5a2a][(i + k) % 5], -12 + i * .27, 1.46 + k * .65, -9.85, .07, .04, .34, 5); }
        for (let i = 0; i < 9; i++) { const x = -6.6 + (i % 3) * 1.3, y = 1.5 + (i / 3 | 0) * .55; P.kast([RO, KO, SI, VA, HA][i % 5], x, y, -9.99, x + .9, y + .45 + (i % 2) * .05, -9.96); }
        const diivan = (x, z, c) => { P.kast(c, x - .4, 0, z - 1.1, x + .4, .42, z + 1.1); P.kast(c, x + .25, .42, z - 1.1, x + .5, 1.05, z + 1.1); for (const q of [-1.1, .9]) P.kast(c, x - .4, .42, z + q, x + .3, .7, z + q + .2); K.takista(x - .4, 0, z - 1.1, x + .5, .9, z + 1.1); };
        diivan(-2.6, -3.4, 0x3a6a4a); K.iste(-2.8, -3.4, -H2, { h: .44 }); P.kast(PUU, -4.6, .42, -4, -3.7, .48, -2.8); P.kast(AL, -4.25, 0, -3.5, -4.05, .42, -3.3); K.takista(-4.6, 0, -4, -3.7, .6, -2.8);
        P.lopp(); silt(K, 'ÕLU 2 €', 1.9, .55, -10.3, 2.9, -9.95, 0, { bg: '#1a1a1e', fg: '#f0c830' });
        K.valgus(-10, 2.8, -7, 0xffc880, 9, 12); K.valgus(-4, 2.8, -3, 0xffb0a0, 7, 10);
        K.uks(-7.2, 1.4, PI, { to: null, label: 'Mine õue', w: 1.4 }); K.uks(-2, -7, -H2, { to: 'saal', label: 'Mine saali', w: 1.3 });
        uks(P, -2.02, -7, -H2, 1.3, 2.4); P.lopp();
        const baar = K.inimene({ x: -10.3, z: -8.95, a: 0, nimi: 'baarmen Rasmus', pose: 'tootab', jutt: ['mida valame, geenius', 'arveldame sularahas ja lubadustes', 'eile mängis bänd kahele, üks olin mina', 'kass magab kõlari peal'], look: { top: 0x2a2a30, hair: 0x8a5a2a, glasses: 1, age: 34 } });
        K.inimene({ x: -4.9, z: -3.4, a: H2, nimi: 'filosoof Peep', pose: 'seisab', jutt: ['kas õlu on täis või tühi', 'ma olen kirjutanud pool luuletust', 'geenius on see, kes maksab hiljem', 'su opel on tegelikult metafoor'], look: { top: 0x6a5a7a, hair: 0x9a9288, age: 45 } });
        K.tegu({ id: 'olu', x: -10.3, z: -7, r: 1.4, label: () => G().who == 'habe' ? 'Telli pits (2 €)' : 'Telli õlu (2 €)', fn: () => jook(K, 2, baar) });
        K.tegu({ id: 'mote', x: -5, z: -2.4, r: 1.3, label: 'Mõtle sügavalt', fn: () => { const g = G(); g.say(g.P, K.pick(['miks sokid kaovad', 'kui kurk on köögivili, siis mis mina olen', 'ideaalne äri: õlu, mis ise ära joob']), 2.8); if (!o.mote) { o.mote = 1; g.add(30, 'said geeniuseks'); } } });
      } },
      saal: { valgus: { taevas: 0xc0a8ff, maa: 0x2a2434 }, tee(K) {
        const P = Pen(K), o = K.o, G = () => K.G;
        tuba(K, P, -2, -13, 12, -2.2, 4.4, 0x2a2430, 0x3a3234, 0x141218);
        uks(P, 4.9, -2.22, PI, 1.4, 2.5, PU); uks(P, -1.98, -7, H2, 1.3, 2.4);
        P.kast(0x4a3a30, 1, 0, -12.9, 10, .5, -10); K.takista(1, 0, -13, 10, .5, -10); P.kast(0x8a2a4a, 1, .5, -12.98, 10, 3.8, -12.92);
        for (const x of [1.6, 9.4]) { P.kast(0x141416, x - .45, .5, -11.6, x + .45, 2, -10.9); for (const y of [.9, 1.55]) P.kast(0x5a5a62, x - .25, y, -10.9, x + .25, y + .35, -10.87); }
        for (let i = 0; i < 3; i++) P.toru([PU, SI, KO][i], 6.3 + i * .55, .9 + (i % 2) * .2, -12, .28, .28, .32, 10); P.kast(0x909098, 5.9, 1.6, -12.1, 6.3, 1.64, -11.7);
        for (const x of [2.5, 5.5, 8.5]) P.kast(0x202020, x - .02, 4.1, -10.22, x + .02, 4.4, -10.18);
        P.lopp(); silt(K, 'ÖÖKULLID\nesimene kontsert, jälle', 3.4, 1, 5.5, 3.15, -12.9, 0, { bg: '#1a1a1e', fg: '#8ae0e8' });
        const bandi = [[3.4, 'laulja Kadri', 0xd85a8a, 1, ['UUU JEE', 'see lugu on meie ainus', 'tantsige või ma nutan']], [8, 'bassimees Ott', 0x3a6aa8, 0, ['dum dum dum', 'üks keel läks katki', 'mina hoian rütmi, vist']]].map(([x, nimi, top, f, jutt]) => K.inimene({ x, z: -11, y: .5, a: 0, nimi, jutt, pose: 'seisab', look: { top, hair: 0x2a1a10, age: 26, female: f } }));
        for (const [x, z] of [[2.6, -8.4], [7.2, -7.8]]) K.inimene({ x, z, a: PI, nimi: 'tantsija', pose: 'tantsib', jutt: ['lava ette', 'see on hea lugu vist'], look: { top: 0x6a8a3a, hair: 0x6a4a2a, age: 23, female: x < 5 ? 1 : 0 } });
        const tuled = [0xff5a80, 0x60d8ff, 0xffd040].map((c, i) => { const m = new T.Mesh(new T.ConeGeometry(.16, .3, 8), new T.MeshBasicMaterial({ color: c })); m.position.set(2.5 + i * 3, 4, -10.2); K.g.add(m); K.lahti(m); return m; });
        K.tick((dt, t) => tuled.forEach((m, i) => { m.rotation.z = Math.sin(t * .9 + i * 2) * .6; m.scale.setScalar(1 + Math.sin(t * 2 + i) * .15); }));
        K.valgus(5.5, 3.6, -10.5, 0xff80b0, 9, 12); K.valgus(5, 3.6, -5, 0x8090ff, 7, 12);
        K.uks(4.9, -2.2, PI, { to: null, label: 'Mine õue', w: 1.4 }); K.uks(-2, -7, H2, { to: 'baar', label: 'Mine baari', w: 1.3 });
        K.tegu({ id: 'tants', x: 5.4, z: -8.8, r: 1.6, label: 'Tantsi lava ees', fn: () => { const g = G(), c = g.koht?.(K, 5.4, -8.8, PI); if (!c || g.P.sc) return; const q = g.P.sc = { x: c.x, y: c.y, z: c.z, face: c.face, cam: [c.face + PI - .5, .25, 4], out: [g.P.p.x, g.P.p.y, g.P.p.z, g.P.face], pose: (m, t) => { m.armL?.rotation.set(-2.4 + Math.sin(t * 6) * .5, 0, .3); m.armR?.rotation.set(-2.4 - Math.sin(t * 6) * .5, 0, -.3); m.body.position.y += Math.abs(Math.sin(t * 6)) * .1; } }; g.fx?.('choir'); g.say(g.P, 'JEEE', 2); g.hiljem(6, () => { if (g.P.sc !== q) return; g.P.sc = null; g.P.p.set(...q.out.slice(0, 3)); g.say(bandi[0], K.pick(['aitäh, üks fänn', 'sa tantsid nagu karu', 'järgmine lugu on sama']), 2.4); if (!o.tants) { o.tants = 1; g.add(70, 'tantsisid kontserdil'); } }); } });
      } }
    }
  });
}
