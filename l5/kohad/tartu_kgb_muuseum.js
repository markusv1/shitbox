// Cellar museum of repression in the grey five-storey house on Riia 15b: the cellar door with its porch and memorial stone outside, inside the corridor, a cell, a punishment cell and the deportation room; quiet, no jokes, no names.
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
  const KI = 0x8d877c, TU = 0x2c2c30, RA = 0x4a4a50, SE = 0x8f9490, KS = 0x6e7674, PU = 0x5a4432;
  const trellid = (K, P, x, z0, z1, h = 2.6) => { for (let z = z0 + .1; z < z1; z += .17) P.kast(RA, x - .02, 0, z - .02, x + .02, h, z + .02); for (const y of [.15, 1.3, h - .1]) P.kast(RA, x - .03, y, z0, x + .03, y + .06, z1); K.takista(x - .06, 0, z0, x + .06, h, z1); };
  const lamp = (K, P, x, y, z) => { P.kast(0xfff0c0, x - .09, y - .12, z - .09, x + .09, y, z + .09); P.kast(RA, x - .12, y, z - .12, x + .12, y + .04, z + .12); };
  Koht({
    id: 'tartu_kgb_muuseum', nimi: 'KGB kongide muuseum', x: 117110.7, z: 114461.6, a: 2.06, r: 30, kaugus: 300, etak: [714661], jata: true, takso: [117116.7, 114458.2, -1.06],
    valis(K) {
      const P = Pen(K);
      P.kast(KI, -1.25, 0, .02, -.85, 2.7, .3); P.kast(KI, .85, 0, .02, 1.25, 2.7, .3); P.kast(KI, -1.5, 2.7, .02, 1.5, 3, .9); ukseauk(P, 0, .06, 0, 1.3, 2.4, TU, 0x70706c);
      P.kast(0x3a3a3e, -3.6, .5, .04, -2.1, 2.1, .14); for (let i = 0; i < 9; i++) P.kast(0x8a8a86, -3.45, .75 + i * .14, .14, -2.25 - (i % 3) * .12, .78 + i * .14, .15);
      P.kast(KI, 2.2, 0, .1, 4, .35, .9); for (const x of [2.55, 3.1, 3.65]) { P.kast(0xe8e0cc, x - .06, .35, .45, x + .06, .55, .57); P.kast(0xffb040, x - .025, .55, .48, x + .025, .65, .53); }
      for (let x = 4.8; x < 9; x += 1.6) { P.kast(TU, x - .5, .1, .03, x + .5, .6, .06); for (let i = -2; i <= 2; i++) P.kast(RA, x + i * .18 - .015, .1, .06, x + i * .18 + .015, .6, .09); }
      P.lopp();
      K.takista(-1.25, 0, 0, -.85, 2.7, .3); K.takista(.85, 0, 0, 1.25, 2.7, .3); K.takista(2.2, 0, .1, 4, .6, .9); K.takista(-3.6, 0, 0, -2.1, 2.1, .14);
      silt(K, 'KGB KONGIDE MUUSEUM\nsissepääs keldrisse', 2.6, .6, 0, 3.35, .12, 0, { bg: '#3a3a3e', fg: '#e8e4da' });
      silt(K, 'MÄLESTUSEKS\nneile, keda siin hoiti', 1.4, .45, -2.85, 2.35, .12, 0, { bg: '#2c2c30', fg: '#d8d4c8' });
      K.uks(0, .35, 0, { to: 'koridor', label: 'Mine keldrisse', w: 1.4 });
      K.tegu({ id: 'kyynal', x: 3.1, z: 1.5, r: 1.4, label: 'Süüta küünal', fn: () => { K.G.fx?.('pick'); utlen(K, 'vaikne hetk', 2.4); uks1(K, 'ky', 20, 'süütasid küünla'); } });
      K.tegu({ id: 'tahvel', x: -2.85, z: 1.1, r: 1.4, label: 'Loe mälestustahvlit', fn: () => utlen(K, kord(K, 'tahvel', ['siin majas kuulati üle', 'kongid olid keldris', 'ei tohi unustada']), 2.8) });
    },
    sees: {
      koridor: { valgus: { taevas: 0xd8dce0, maa: 0x585450 }, tee(K) {
        const P = Pen(K);
        tuba(K, P, -1.8, -13, 1.8, -.4, 2.9, SE, 0x55504a, 0xb8b6ae, KS);
        for (const s of [-1, 1]) { const e = s < 0 ? P.sein(-1.79, -.4, -1.79, -13) : P.sein(1.79, -13, 1.79, -.4); e.plaat(KS, 0, e.L, 0, 1.5, .01); e.plaat(0x3a3a3e, 0, e.L, 1.5, 1.56, .02); }
        ukseauk(P, 0, -.42, PI, 1.3, 2.3, TU, RA); ukseauk(P, -1.78, -5, H2, 1.1, 2.2, TU, RA); ukseauk(P, 1.78, -8, -H2, 1.1, 2.2, TU, RA); ukseauk(P, 0, -12.98, 0, 1.3, 2.3, TU, RA);
        for (const z of [-2.5, -6.5, -10.5]) lamp(K, P, 0, 2.86, z);
        for (let z = -12; z < -1; z += .9) P.kast(0x7a6a5a, -1.75, 2.5, z, -1.62, 2.62, z + .9);
        P.kast(PU, 1.3, .45, -3.4, 1.75, .52, -2); for (const z of [-3.3, -2.1]) P.kast(PU, 1.35, 0, z - .04, 1.7, .45, z + .04); K.takista(1.3, 0, -3.4, 1.8, .5, -2);
        P.lopp();
        silt(K, 'KONG', .7, .24, -1.74, 2.55, -5, H2, { bg: '#d8d4c8', fg: '#202024' }); silt(K, 'KÜÜDITAMINE', 1.3, .26, 1.74, 2.55, -8, -H2, { bg: '#d8d4c8', fg: '#202024' }); silt(K, 'KARTSER', .9, .24, 0, 2.6, -12.92, 0, { bg: '#d8d4c8', fg: '#202024' });
        K.iste(1.5, -2.7, -H2, { h: .52 });
        K.uks(0, -.4, PI, { to: null, label: 'Mine välja', w: 1.3 }); K.uks(-1.8, -5, H2, { to: 'kong', label: 'Astu kongi', w: 1.1 }); K.uks(1.8, -8, -H2, { to: 'naitus', label: 'Mine näitusele', w: 1.1 }); K.uks(0, -13, 0, { to: 'kartser', label: 'Vaata kartserit', w: 1.3 });
        K.inimene({ x: -1.2, z: -2.2, a: 1.2, nimi: 'giid', pose: 'seisab', jutt: ['siin räägime tasa', 'kongid on päris', 'võta endale aega', 'paljud ei tulnud tagasi'], look: { top: 0x3a3e46, hair: 0x8a8078, age: 55, female: 1, glasses: 1 } });
      } },
      kong: { valgus: { taevas: 0xc8ccd0, maa: 0x4a4844 }, tee(K) {
        const P = Pen(K);
        tuba(K, P, -8, -8, -2.2, -2.4, 2.8, 0x8a8880, 0x4a4640, 0xa8a69e, KS);
        ukseauk(P, -2.22, -5, -H2, 1.1, 2.2, TU, RA);
        P.kast(TU, -5.8, 1.9, -7.99, -4.6, 2.5, -7.95); for (let x = -5.65; x < -4.6; x += .24) P.kast(RA, x - .02, 1.9, -7.95, x + .02, 2.5, -7.91); P.kast(0xb8c4d0, -5.75, 1.95, -7.965, -4.65, 2.45, -7.955);
        for (let i = 0; i < 24; i++) P.kast(0x4a4844, -7.99, 1.2 + (i >> 3) * .3, -5.9 + (i % 8) * .14 + (i % 8 > 4 ? .12 : 0), -7.98, 1.42 + (i >> 3) * .3, -5.875 + (i % 8) * .14 + (i % 8 > 4 ? .12 : 0));
        P.toru(0x5a5e60, -2.8, 0, -7.4, .22, .26, .45, 10); K.ring(-2.8, -7.4, .28, 0, .5);
        P.kast(PU, -7.95, .5, -3.6, -7.2, .55, -2.6); P.toru(0x9aa0a4, -7.6, .55, -3, .07, .08, .12, 8); P.kast(0x6a4a30, -7.55, .55, -3.4, -7.35, .62, -3.2); K.takista(-8, 0, -3.6, -7.2, .6, -2.6);
        lamp(K, P, -5, 2.76, -5);
        P.lopp();
        K.asi('nari', -6.6, -7.3, 0, {});
        K.uks(-2.2, -5, -H2, { to: 'koridor', label: 'Mine koridori', w: 1.1 });
        K.tegu({ id: 'kriipsud', x: -7, z: -5.3, r: 1.3, label: 'Vaata kriipse seinal', fn: () => { utlen(K, kord(K, 'kr', ['keegi luges päevi', 'viimane kriips on pooleli', 'nii palju öid']), 2.8); uks1(K, 'kr1', 20, 'lugesid kriipse'); } });
        K.tegu({ id: 'kruus', x: -6.9, z: -3.2, r: 1.2, label: 'Vaata päevaratsiooni', fn: () => utlen(K, 'leib ja vesi', 2.4) });
        K.tegu({ id: 'aknake', x: -5.2, z: -6, r: 1.6, label: 'Vaata keldriakent', fn: () => utlen(K, 'ainult jalad tänaval', 2.6) });
      } },
      naitus: { valgus: { taevas: 0xf0eee6, maa: 0x6a6258 }, tee(K) {
        const P = Pen(K);
        tuba(K, P, 2.2, -13, 11, -3, 3.1, 0xbab4a6, 0x6a5440);
        ukseauk(P, 2.22, -8, H2, 1.1, 2.2, TU, RA);
        P.kast(0xe8e0c8, 4, 1.1, -12.99, 9, 2.7, -12.95); P.kast(0x9a8a6a, 4.4, 1.6, -12.95, 6.6, 2.4, -12.94); for (let i = 0; i < 8; i++) P.kast(0x8a2a22, 5 + i * .42, 2.05 - i * .05, -12.94, 5.2 + i * .42, 2.1 - i * .05, -12.93);
        P.kast(0x6a2e24, 7.2, .5, -4.3, 10, 2, -3.2); P.kast(0x4a2018, 8.1, .5, -4.31, 9.1, 1.8, -4.28); P.kast(TU, 7.2, 2, -4.3, 10, 2.12, -3.2); for (const x of [7.7, 9.5]) P.kast(TU, x - .25, .1, -4.2, x + .25, .55, -3.3); P.kast(RA, 6.8, 0, -4.1, 10.5, .1, -3.95); P.kast(RA, 6.8, 0, -3.55, 10.5, .1, -3.4); K.takista(7.2, 0, -4.35, 10, 2.1, -3);
        P.kast(0x5a4a3a, 9.6, 0, -10.6, 10.9, .9, -8.4); P.kast(0xbcd0d8, 9.65, .9, -10.55, 10.85, .94, -8.45); for (let i = 0; i < 4; i++) P.kast(i % 2 ? 0xc8a878 : 0xd8bc88, 9.85, .94, -10.4 + i * .5, 10.6, .955, -10 + i * .5); K.takista(9.6, 0, -10.6, 11, 1.1, -8.4);
        P.lopp();
        for (const [x, z, a] of [[3, -12.3, .2], [3.8, -12.5, -.3], [3.4, -11.7, 1.4]]) K.asi('kohver', x, z, a, {});
        silt(K, 'KÜÜDITATUTE TEE', 2.4, .34, 6.5, 2.9, -12.94, 0, { bg: '#2c2c30', fg: '#e8e4da' });
        K.uks(2.2, -8, H2, { to: 'koridor', label: 'Mine koridori', w: 1.1 });
        K.tegu({ id: 'kohvrid', x: 3.7, z: -11.2, r: 1.5, label: 'Vaata kohvreid', fn: () => { utlen(K, kord(K, 'ko', ['üks kohver terve elu', 'pakkida anti pool tundi', 'soojad riided olid kõige tähtsamad']), 2.8); uks1(K, 'ko1', 20, 'vaatasid kohvreid'); } });
        K.tegu({ id: 'kiri', x: 9.2, z: -9.5, r: 1.4, label: 'Loe kasetohu kirja', fn: () => { utlen(K, kord(K, 'ki', ['"oleme elus, ärge muretsege"', '"siin on väga külm"', '"tervitage kodu"']), 3); uks1(K, 'ki1', 30, 'lugesid kirja'); } });
        K.tegu({ id: 'vagun', x: 8.6, z: -5, r: 1.4, label: 'Vaata loomavagunit', fn: () => utlen(K, 'nii nad viidi', 2.6) });
        K.tegu({ id: 'kaart', x: 6.5, z: -12, r: 1.5, label: 'Vaata kaarti', fn: () => utlen(K, 'tee oli väga pikk', 2.6) });
      } },
      kartser: { valgus: { taevas: 0xc8ccd8, maa: 0x585450 }, tee(K) {
        const P = Pen(K);
        tuba(K, P, -2, -18, 2, -13.4, 2.4, 0x5a5854, 0x34302c, 0x6a6862, 0x2a2826);
        ukseauk(P, 0, -13.42, PI, 1.3, 2.1, TU, RA); trellid(K, P, -.6, -18, -15.4, 2.4); P.kast(0x4a3a2a, -1.95, .35, -17.9, -1.1, .42, -16.4); lamp(K, P, .8, 2.36, -15.5);
        P.lopp();
        K.uks(0, -13.4, PI, { to: 'koridor', label: 'Mine koridori', w: 1.3 });
        K.tegu({ id: 'vaikus', x: .2, z: -16.6, r: 1.5, label: 'Seisa hetk vaikuses', fn: () => { utlen(K, kord(K, 'va', ['pime ja külm', 'siin ei saanud pikali', 'hea, et saab välja']), 2.8); uks1(K, 'va1', 20, 'seisid vaikuses'); } });
      } }
    }
  });
}
