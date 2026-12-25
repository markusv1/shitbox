// House museum of the writer of the school-days book on Riia: a cream 1930s house with a dark mansard hip roof and apple tree, inside the study with typewriter and school desk and the sitting room.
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
  const kord = (K, k, l) => { const i = K.o[k] = ((K.o[k] ?? -1) + 1) % l.length; return l[i]; };
  const uks1 = (K, k, n, t) => { if (!K.o[k]) { K.o[k] = 1; K.G.add(n, t); } };
  const utlen = (K, t, s = 2.6) => K.G.say(K.G.P, t, s);
  const VA = { taevas: 0xf4f6ff, maa: 0x7a7468 };
  const SE = 0xe6d9b4, VV = 0xf6f2e6, KA = 0x5a3a34, KL = 0x3e5468, PU = 0x6a4428, KI = 0x8d877c, TU = 0x3a2a1c;
  const PTS = [[9.3, -12.5], [9.3, -4.4], [7.6, -4.2], [7.6, 0], [-2.5, 0], [-2.4, -12.6]];
  const maja = (K, P) => {
    P.ymber(PTS, (s, i) => { const front = Math.abs(s.at(0, 0)[2]) < .1 && Math.abs(s.at(s.L, 0)[2]) < .1; s.plaat(KI, 0, s.L, -2.5, .7, .04); s.plaat(SE, 0, s.L, .7, 4.6); s.plaat(VV, 0, s.L, 4.35, 4.6, .08); s.plaat(VV, 0, .16, .7, 4.35, .06); s.plaat(VV, s.L - .16, s.L, .7, 4.35, .06); if (s.L < 2.5) return; const n = Math.max(1, Math.round(s.L / 3.2)), w = s.L / n; for (let j = 0; j < n; j++) { const u = w * (j + .5); if (front && Math.abs(s.at(u, 0)[0]) < 1.8) continue; s.aken(u, 1.3, 1.5, 1.6, VV, KL); } });
    P.lagi(KI, PTS, 4.6); P.kelp(KA, -2.5, -12.6, 9.3, -4.2, 4.6, 3.4, .5, .7); P.kelp(KA, -2.5, -5, 7.6, 0, 4.6, 2.6, .45, .8);
    for (const x of [0, 4.6]) { P.kast(SE, x - 1, 4.6, -1.6, x + 1, 6.2, -.25); P.kast(KA, x - 1.15, 6.2, -2.6, x + 1.15, 6.34, -.1); const e = P.sein(x - 1, -.25, x + 1, -.25); e.aken(.55, 4.95, .6, .9, VV, KL); e.aken(1.45, 4.95, .6, .9, VV, KL); }
    P.kast(0xb06048, 5.6, 6, -8.6, 6.4, 8.9, -7.8);
    ukseauk(P, 0, .02, 0, 1.1, 2.2, PU, VV); P.kast(KA, -1.2, 2.55, 0, 1.2, 2.68, .9); P.kast(KI, -1.1, -.5, 0, 1.1, .04, .7);
  };
  Koht({
    id: 'tartu_kirjaniku_maja', nimi: 'Kirjaniku majamuuseum', x: 116552.9, z: 115004.7, a: 5.4105, r: 30, kaugus: 350, etak: [721901], takso: [116541, 115004, 1.57],
    valis(K) {
      const P = Pen(K); maja(K, P);
      P.kast(PU, -5.2, .42, 1.2, -3.4, .5, 1.7); P.kast(PU, -5.2, .5, 1.18, -3.4, 1, 1.24); for (const x of [-5.1, -3.5]) P.kast(TU, x - .05, 0, 1.25, x + .05, .42, 1.65);
      P.toru(0x5a4632, 4.6, -.2, 3.4, .2, .14, 2.2, 7); P.toru(0x5c8a3c, 4.6, 1.6, 3.4, 1, 1.6, 1, 9); P.toru(0x6a9a44, 4.6, 2.6, 3.4, 1.6, 0, 1.6, 9);
      for (let i = 0; i < 6; i++) P.kast(0xc8342c, 4.6 + Math.sin(i * 1.7) * 1.4 - .07, 2.2 + (i % 3) * .25, 3.4 + Math.cos(i * 1.7) * 1.4 - .07, 4.6 + Math.sin(i * 1.7) * 1.4 + .07, 2.34 + (i % 3) * .25, 3.4 + Math.cos(i * 1.7) * 1.4 + .07);
      for (const x of [1.9, 2.3, 2.7]) P.kast(0xf4d84a, x - .08, 0, .25, x + .08, .3, .41);
      P.lopp();
      K.takista(-2.5, -3, -12.6, 7.6, 7, 0); K.takista(7.6, -3, -12.6, 9.3, 7, -4.4); K.takista(-5.2, 0, 1.15, -3.4, .5, 1.7); K.ring(4.6, 3.4, .25, 0, 3); K.iste(-4.3, 1.45, 0, { h: .5 });
      silt(K, 'KIRJANIKU\nMAJAMUUSEUM', 2, .66, 0, 3.25, .12, 0, { bg: '#2f4a3a', fg: '#f4efe0' });
      K.uks(0, .35, 0, { to: 'tuba', label: 'Astu majja', w: 1.1 });
      K.tegu({ id: 'oun', x: 4.6, z: 4.6, r: 1.5, label: 'Raputa õunapuud', fn: () => { K.G.fx?.('hit'); utlen(K, kord(K, 'oun', ['õun pähe, mõte tuli', 'naabri aed oli parem', 'uss oli ka sees']), 2.6); uks1(K, 'oun1', 20, 'sõid aiaõuna'); } });
    },
    sees: {
      tuba: { valgus: VA, tee(K) {
        const P = Pen(K), G = () => K.G;
        tuba(K, P, -3.5, -9, 4.5, -.4, 3.4, 0xc9d0b0, 0x9a6a3c);
        P.porand(0x7a2f2a, -1.6, -6.4, 2.6, -3, .006); P.porand(0xd8b060, -1.4, -6.2, 2.4, -6.1, .012); P.porand(0xd8b060, -1.4, -3.3, 2.4, -3.2, .012);
        ukseauk(P, 0, -.42, PI, 1.1, 2.3, PU); ukseauk(P, 4.48, -5.5, -H2, 1.1, 2.3, PU);
        for (const [x, z, s] of [[-3.49, -2.2, 1], [-3.49, -6.8, 1]]) { P.kast(VV, x, .9, z - .8, x + .05, 2.6, z + .8); P.kast(0x9ac0dc, x + .05, 1, z - .7, x + .06, 2.5, z + .7); P.kast(VV, x + .06, 1, z - .03, x + .07, 2.5, z + .03); P.kast(0xb8543a, x + .05, .9, z - .95, x + .12, 2.75, z - .75); P.kast(0xb8543a, x + .05, .9, z + .75, x + .12, 2.75, z + .95); }
        P.kast(TU, .2, 1.5, -8.99, 1.6, 2.5, -8.95); P.kast(0xd8c090, .3, 1.6, -8.95, 1.5, 2.4, -8.94); P.kast(0x5a8a5a, .3, 1.6, -8.94, 1.5, 1.9, -8.93);
        P.kast(TU, -2.6, .74, -8.6, -.8, .8, -7.6); for (const [x, z] of [[-2.5, -8.5], [-.9, -8.5], [-2.5, -7.7], [-.9, -7.7]]) P.kast(TU, x - .04, 0, z - .04, x + .04, .74, z + .04); K.takista(-2.6, 0, -8.6, -.8, .8, -7.6);
        P.kast(0x1c1c22, -2, .8, -8.3, -1.4, .95, -7.9); P.kast(0xf6f4ec, -1.9, .95, -8.28, -1.5, 1.3, -8.24); for (let i = 0; i < 3; i++) P.kast(0xc8c8c0, -1.95 + i * .18, .96, -8, -1.82 + i * .18, .98, -7.92);
        P.toru(0x20304a, -1, .8, -8, .05, .06, .1, 8); P.toru(0x3a6a4a, -2.4, .8, -8.3, .1, .02, .3, 8); P.toru(0xf0d890, -2.4, 1.1, -8.3, .2, .08, .16, 8);
        P.lopp();
        K.asi('raamaturiiul', 2.4, -8.75, 0, {}); K.asi('raamaturiiul', 3.7, -8.75, 0, {}); K.asi('tool', -1.7, -7, PI, {}); K.asi('koolipink', 2.8, -2.6, PI, {});
        K.iste(-1.7, -7, PI, { h: .46 }); K.iste(2.8, -1.95, PI, { h: .45 });
        silt(K, 'PINGINAABER', .9, .2, 4.44, 1.9, -2.3, -H2, { bg: '#f4efe0', fg: '#3a2a1c' });
        K.uks(0, -.4, PI, { to: null, label: 'Mine välja', w: 1.1 }); K.uks(4.5, -5.5, -H2, { to: 'elutuba', label: 'Mine elutuppa', w: 1.1 });
        K.inimene({ x: -2.6, z: -3, a: 1.4, nimi: 'perenaine', pose: 'seisab', jutt: ['jalad puhtaks, palun', 'siin ta kirjutaski', 'tint on veel märg', 'kevad tuleb igal aastal'], look: { top: 0x6a3a5a, skirt: 1, hair: 0xb8a890, age: 60, female: 1 } });
        K.tegu({ id: 'masin', x: -1.2, z: -6.8, r: 1.3, label: 'Trüki üks lause', fn: () => { G().fx?.('pick'); utlen(K, kord(K, 'lause', ['"kevad oli jälle hiljaks jäänud"', '"poisid tegid midagi lolli"', '"sauna aken läks katki"', '"õpetaja ei uskunud midagi"']), 3); uks1(K, 'la', 40, 'kirjutasid klassikat'); } });
        K.tegu({ id: 'pink', x: 2, z: -2.6, r: 1.4, label: 'Uuri koolipinki', fn: () => utlen(K, kord(K, 'pk', ['keegi on nime sisse lõiganud', 'tindiplekk on originaal', 'mahun ainult põlv korraga']), 2.8) });
        K.tegu({ id: 'riiul', x: 3, z: -7.8, r: 1.4, label: 'Sirvi raamatuid', fn: () => { utlen(K, kord(K, 'ri', ['koolipoiste lugu, jälle', 'kõik on läbi loetud', 'vahel on kuivatatud lill']), 2.6); uks1(K, 'ri1', 20, 'sirvisid riiulit'); } });
      } },
      elutuba: { valgus: VA, tee(K) {
        const P = Pen(K), G = () => K.G;
        tuba(K, P, 5, -9, 11.5, -2, 3.4, 0xdcc0a8, 0x8a5c34);
        P.porand(0x2f4a6a, 6.4, -7.4, 10, -3.6, .006); ukseauk(P, 5.02, -5.5, H2, 1.1, 2.3, PU);
        P.kast(VV, 6.6, .9, -8.99, 9, 2.6, -8.95); P.kast(0x9ac0dc, 6.7, 1, -8.95, 8.9, 2.5, -8.94); P.kast(VV, 7.77, 1, -8.94, 7.83, 2.5, -8.93);
        P.kast(TU, 10.4, 0, -3.3, 11.4, .8, -2.2); P.toru(0xc9a24a, 10.9, .8, -2.75, .06, .5, .75, 10); K.takista(10.4, 0, -3.3, 11.4, 1.5, -2.2);
        P.toru(0xf2eee4, 8.1, .72, -5.5, .06, .12, .2, 8); P.toru(0xc8904a, 8.5, .72, -5.3, .2, .2, .06, 10);
        P.lopp();
        K.asi('diivan', 7.8, -8.3, 0, {}); K.asi('laud_ymar', 8.2, -5.5, 0, {}); K.asi('tugitool', 10.2, -5.5, -H2, {}); K.asi('kummut', 10.9, -7.8, -H2, {});
        K.uks(5, -5.5, H2, { to: 'tuba', label: 'Mine töötuppa', w: 1.1 });
        K.tegu({ id: 'kringel', x: 7.2, z: -5.3, r: 1.5, label: 'Söö kringlit', fn: () => { G().fx?.('gulp'); utlen(K, kord(K, 'kri', ['rosinad on kõik minu', 'juubelist jäänud, aga hea', 'veel üks tükk siis']), 2.6); uks1(K, 'kr', 20, 'sõid kringlit'); } });
        K.tegu({ id: 'grammofon', x: 9.6, z: -3, r: 1.3, label: 'Keri grammofoni', fn: () => { G().fx?.('crank'); utlen(K, kord(K, 'gr', ['krõbiseb ja laulab', 'vana valss, päris kena', 'nõel on nüri']), 2.6); G().cheer?.(G().P); } });
      } }
    }
  });
}
