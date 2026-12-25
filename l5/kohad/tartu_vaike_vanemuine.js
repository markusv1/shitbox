// The small art nouveau Vanemuine house below Toome: pale plaster, round gable with a round window, columns at the door, red roof and stage tower; inside the foyer with cloakroom and the red hall with a stage.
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
  const SE = 0xe4d6b6, VV = 0xf4f0e2, KA = 0x6a3a30, KL = 0x3a4c60, KI = 0x8d877c, PU = 0x5a3020, PN = 0x8a2430, KU = 0xd8ac3c;
  const PTS = [[-13.5, -6.7], [-13.6, -10.4], [-12.3, -11.2], [-11.3, -28.3], [-13.1, -28.2], [-12.4, -40.8], [-10.8, -40.8], [-10.6, -45.5], [-9.3, -45.5], [-8.6, -58.8], [15.1, -57.6], [14.5, -44.3], [16, -44.2], [15.8, -40.4], [17.2, -40.3], [16.8, -26.8], [14.6, -26.9], [13.9, -10], [15.2, -8.9], [15.3, -5.5], [13.7, -4.5], [13.5, -4], [7.2, -4.6], [6.9, -3.2], [4.7, -1], [2.4, -1.1], [2.5, 0], [-2.5, 0], [-2.4, -1.3], [-4.3, -1.3], [-6.6, -3.6], [-6.7, -5.1], [-12.4, -5.4], [-12.4, -5.7]];
  Koht({
    id: 'tartu_vaike_vanemuine', nimi: 'Vanemuise väike maja', x: 116819.9, z: 114464.7, a: .7156, r: 70, kaugus: 600, etak: [716441], takso: [116828.7, 114476.2, -2.49],
    valis(K) {
      const P = Pen(K);
      P.ymber(PTS, s => { s.plaat(KI, 0, s.L, -4, 1, .05); s.plaat(SE, 0, s.L, 1, 11); s.plaat(VV, 0, s.L, 4.6, 4.95, .1); s.plaat(VV, 0, s.L, 10.4, 11, .2); if (s.L < 2.2) return; const [mx, , mz] = s.at(s.L / 2, 0), ees = Math.abs(mx) < 3 && mz > -1.5; if (ees) return; const n = Math.max(1, Math.round(s.L / 3.1)), w = s.L / n; for (let j = 0; j < n; j++) { const u = w * (j + .5); s.aken(u, 1.6, 1.3, 1.9, VV, KL); s.aken(u, 5.8, 1.4, 2.8, VV, KL, 1); s.plaat(VV, u - w / 2, u - w / 2 + .3, 4.95, 10.4, .08); } });
      P.lagi(KA, PTS, 11);
      P.kelp(KA, -11.5, -40, 14.5, -5.5, 11, 6.5, .3, .6);
      P.kast(SE, -8.6, 11, -57.6, 14.5, 20, -41); P.kelp(KA, -8.6, -57.6, 14.5, -41, 20, 4, .5, .7);
      { const e = P.sein(-6, -5.2, 6, -5.2), m = 6; P.kast(SE, -6, 11, -7, 6, 12.4, -5.2); e.plaat(SE, 0, 12, 4.5, 12.4, 0); e.kaar(VV, m, 12.4, 12.4, 4.7, .02, 14); e.kaar(SE, m, 12.4, 11.4, 4.2, .05, 14); e.ketas(VV, m, 13.8, 1.3, .08, 16); e.ketas(KL, m, 13.8, 1.05, .1, 16); e.plaat(VV, m - 1.05, m + 1.05, 13.76, 13.84, .11); e.plaat(VV, m - .04, m + .04, 12.75, 14.85, .11); P.toru(KU, 0, 17.05, -5.3, .35, 0, .9, 8); }
      { const e = P.sein(-2.5, .02, 2.5, .02); e.kaar(VV, 2.5, 5.4, 4.4, 2.3, .06, 12); e.plaat(VV, .3, 4.7, 4.95, 5.4, .06); e.plaat(KL, .7, 4.3, 5.4, 5.6, .08); e.kaar(KL, 2.5, 5.6, 3.6, 1.8, .09, 12); for (const u of [1.6, 2.5, 3.4]) e.plaat(VV, u - .04, u + .04, 5.4, 7.2, .1); for (const u of [.75, 4.25]) e.aken(u, 1, .6, 2, VV, KL, 1); ukseauk(P, 0, .03, 0, 2, 2.9, PU, VV); e.kaar(VV, 2.5, 3.05, 2.6, 1.1, .05); e.kaar(KL, 2.5, 3.05, 2.1, .85, .08); }
      for (const x of [-2.35, 2.35]) { P.toru(VV, x, 0, .5, .28, .24, 3.9, 10); P.kast(VV, x - .34, 3.9, .16, x + .34, 4.2, .84); K.ring(x, .5, .3, 0, 4); }
      P.kast(VV, -2.8, 4.2, 0, 2.8, 4.6, 1); P.kast(KI, -2.8, -.6, 0, 2.8, .04, 1.1);
      for (const x of [-10, 11]) for (let i = 0; i < 2; i++) { const z = x < 0 ? -5.3 : -4.3; P.kast(PN, x - .6 + i * 1.5, 5.5, z + .05, x + .2 + i * 1.5, 9.6, z + .12); }
      P.lopp();
      for (const [x0, z0, x1, z1] of [[-12.4, -58.8, 15, -5.4], [-6.6, -5.4, 7, -3.6], [-4.3, -3.6, 4.7, -1.3], [-2.4, -1.3, 2.4, 0], [7, -5.4, 15.2, -4.6], [-13.4, -10.4, -12.4, -6], [14.6, -44, 17, -27]]) K.takista(x0, -4, z0, x1, 11, z1);
      silt(K, 'VÄIKE MAJA', 3.2, .55, 0, 4.4, 1.03, 0, { bg: '#f4f0e2', fg: '#5a3020' });
      silt(K, 'täna: ARMASTUS\nja kolm ust', 1.8, .9, -8, 2.2, -5.2, 0, { bg: '#8a2430', fg: '#ffffff' });
      K.uks(0, .4, 0, { to: 'fuajee', label: 'Astu teatrisse', w: 2 });
      K.tegu({ id: 'kuulutus', x: -8, z: -4, r: 1.5, label: 'Loe kuulutust', fn: () => utlen(K, kord(K, 'ku', ['kolm vaatust, üks vaheaeg', 'peaosas on diivan', 'piletid peaaegu otsas']), 2.6) });
    },
    kauge(K) { K.box(-12, 0, -40, 15, 11, -5, K.mat(SE), false); K.box(-8.6, 11, -57.6, 14.5, 22, -41, K.mat(SE), false); K.box(-9, 11, -38, 12, 15, -8, K.mat(KA), false); },
    sees: {
      fuajee: { valgus: VA, tee(K) {
        const P = Pen(K), G = () => K.G, o = K.o;
        tuba(K, P, -6, -10, 6, -.4, 4.4, 0xc8d0b8, 0xb89c78, 0xf0ead8);
        for (let i = 0; i < 12; i++) for (let j = 0; j < 10; j++) if ((i + j) % 2) P.porand(0x7a5a48, -6 + i, -10 + j * .96, -5 + i, -9.04 + j * .96, .006);
        ukseauk(P, 0, -.42, PI, 2, 2.9, PU); ukseauk(P, 0, -9.98, 0, 2, 2.9, PN, KU);
        for (const x of [-3, 3]) { P.toru(VV, x, 0, -6.5, .26, .22, 4.4, 10); K.ring(x, -6.5, .3, 0, 4.4); }
        P.kast(PU, -5.9, 0, -4.8, -4.6, 1.05, -2.2); P.kast(KU, -5.95, 1.05, -4.85, -4.55, 1.12, -2.15); K.takista(-5.95, 0, -4.85, -4.55, 1.1, -2.15);
        for (let i = 0; i < 7; i++) { const z = -8.8 + i * .5; P.kast(KU, -5.99, 1.75, z - .02, -5.85, 1.8, z + .02); if (i % 2 === 0) P.kast([0x3a4a6a, 0x6a3a3a, 0x4a5a3a, 0x2a2a30][i / 2], -5.95, .9, z - .2, -5.75, 1.75, z + .2); }
        P.kast(KU, 5.9, .6, -5.4, 5.98, 2.9, -3.2); P.kast(0xbcd4e0, 5.89, .7, -5.3, 5.9, 2.8, -3.3);
        for (const x of [-3.4, 3.4]) { P.toru(KU, x, 3.1, -9.8, .05, .18, .25, 8); P.toru(0xfff0c0, x, 3.35, -9.8, .1, .1, .2, 8); }
        P.lopp();
        K.asi('pink', 4.8, -8.6, -H2, {});
        silt(K, 'GARDEROOB', 1.6, .3, -5.94, 2.6, -7.3, H2, { bg: '#5a3020' }); silt(K, 'KASSA', 1, .3, -5.94, 2.3, -3.5, H2, { bg: '#8a2430' }); silt(K, 'SAAL', 1, .34, 0, 3.4, -9.93, 0, { bg: '#8a2430' });
        K.uks(0, -.4, PI, { to: null, label: 'Mine välja', w: 2 }); K.uks(0, -10, 0, { to: 'saal', label: 'Mine saali', w: 2 });
        K.inimene({ x: -5.4, z: -5.6, a: H2, nimi: 'garderoobitädi', pose: 'seisab', jutt: ['number ära kaota', 'kott jääb ka siia', 'vaheajal on kringel', 'telefon hääletuks'], look: { top: 0x8a2430, skirt: 1, hair: 0xc8c0b0, age: 66, female: 1, glasses: 1 } });
        K.tegu({ id: 'jope', x: -4.8, z: -7.6, r: 1.4, label: () => o.jope ? 'Võta jope tagasi' : 'Anna jope garderoobi', fn: () => { o.jope = !o.jope; G().fx?.('pick'); utlen(K, o.jope ? 'number seitseteist' : 'jope oli alles', 2.2); uks1(K, 'jo', 20, 'olid kultuurne'); } });
        K.tegu({ id: 'pilet', x: -3.9, z: -3.5, r: 1.4, label: () => o.pilet ? 'Näita piletit' : 'Osta pilet, 3 €', fn: () => { if (o.pilet) return utlen(K, 'rida kolm, koht seitse', 2.4); if (!G().maksa(3)) return utlen(K, 'raha pole, hiilin sisse', 2.4); o.pilet = 1; G().fx?.('cash'); G().add(30, 'ostsid teatripileti'); } });
        K.tegu({ id: 'peegel', x: 4.9, z: -4.3, r: 1.4, label: 'Vaata peeglisse', fn: () => utlen(K, kord(K, 'pe', ['päris pidulik mees', 'lips on kuskil mujal', 'habe on täna korras']), 2.4) });
      } },
      saal: { valgus: { taevas: 0xd8c8c0, maa: 0x4a3430 }, tee(K) {
        const P = Pen(K), G = () => K.G;
        tuba(K, P, -8, -26, 8, -10.6, 6, 0x6a2a32, 0x5a3a28, 0x3a2a30, KU);
        ukseauk(P, 0, -10.62, PI, 2, 2.9, PN, KU);
        P.kast(0x8a6a44, -6, 0, -26, 6, .8, -21.5); P.kast(KU, -6, .72, -21.54, 6, .8, -21.48); K.takista(-6, 0, -26, -1.1, .8, -21.5); K.takista(1.1, 0, -26, 6, .8, -21.5); K.takista(-6, 0, -26, 6, .8, -22.7);
        for (let i = 0; i < 3; i++) { P.kast(0x7a5a38, -1.1, 0, -21.5 - (i + 1) * .4, 1.1, .8 - (i + 1) * .2 + .2 * 0, -21.5 - i * .4); }
        K.pind(-1.1, -22.7, 1.1, -21.1, (x, z) => Math.max(0, Math.min(.8, (-21.1 - z) / 1.2 * .8))); K.pind(-6, -26, 6, -22.7, .8);
        for (const s of [-1, 1]) { for (let i = 0; i < 6; i++) P.kast(i % 2 ? PN : 0xa02c38, s * (6 - i * .34) - .17, .8, -23.2 - (i % 2) * .12, s * (6 - i * .34) + .17, 5, -22.9 - (i % 2) * .12); K.takista(Math.min(s * 4, s * 6.2), 0, -23.4, Math.max(s * 4, s * 6.2), 5, -22.7); P.kast(KU, s * 6.3 - .25, 0, -23, s * 6.3 + .25, 6, -22.6); }
        P.kast(KU, -6.5, 5, -23.2, 6.5, 5.3, -22.6); P.kast(PN, -6.3, 4.3, -23.1, 6.3, 5, -22.95);
        P.kast(0x9ab8c8, -5, .8, -25.98, 5, 4.6, -25.95); P.kast(0x5a8a5a, -5, .8, -25.95, 5, 2, -25.94); P.toru(0xf4d84a, 2.6, 3.4, -25.9, .4, .4, .02, 12);
        for (const s of [-1, 1]) for (let i = 0; i < 3; i++) P.kast(KU, s * 7.99 - .06, 3, -13 - i * 3, s * 7.99 + .06, 3.3, -12.7 - i * 3);
        P.lopp();
        for (const z of [-13.4, -15.2, -17, -18.8]) for (const x of [-5, -3.9, -2.8, 2.8, 3.9, 5]) { K.asi('tool', x, z, PI, { col: PN }); }
        for (const z of [-13.4, -15.2, -17, -18.8]) for (const x of [-2.8, 2.8]) K.iste(x, z, PI, { h: .46 });
        K.uks(0, -10.6, PI, { to: 'fuajee', label: 'Mine fuajeesse', w: 2 });
        const nait = K.inimene({ x: -2.4, z: -24.4, y: .8, a: .2, nimi: 'näitleja', pose: 'seisab', jutt: ['olla või lõunale minna', 'mul läks tekst meelest', 'kus mu mõõk on', 'aplaus, palun'], look: { top: 0x2a3a6a, bottom: 0x1c1c22, hair: 0x3a2a1a, age: 35 } });
        K.tegu({ id: 'aplaus', x: 0, z: -19.8, r: 1.8, label: 'Plaksuta', fn: () => { G().cheer?.(G().P); G().say(nait, kord(K, 'ap', ['aitäh, aitäh', 'veel me alles ei alustanud', 'BRAVO mulle']), 2.4); uks1(K, 'ap1', 20, 'plaksutasid'); } });
        K.tegu({ id: 'monoloog', x: 1.5, z: -23.6, y: .8, r: 1.5, label: 'Loe monoloogi', fn: () => { utlen(K, kord(K, 'mo', ['OLLA VÕI MITTE', 'oh sa vaene mina', 'kes sõi mu supi ära']), 2.6); G().cheer?.(G().P); uks1(K, 'mo1', 50, 'olid laval'); } });
      } }
    }
  });
}
