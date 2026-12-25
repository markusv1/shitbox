// The big hospital in Maarjamõisa: the generated house stays, a canopy entrance with a sign and an ambulance, inside the lobby, a doctor room and a ward.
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
  const poos = (K, x, z, a, y, sek, pose, cam, lopp) => { const G = K.G; if (G.P.sc) return; const c = G.koht?.(K, x, z, a); if (!c) return; const out = [G.P.p.x, G.P.p.y, G.P.p.z, G.P.face], q = G.P.sc = { x: c.x, y: c.y + y, z: c.z, face: c.face, cam: [c.face + cam[0], cam[1], cam[2]], pose }; G.hiljem(sek, () => { if (G.P.sc !== q) return; G.P.sc = null; G.P.p.set(out[0], out[1], out[2]); G.P.face = out[3]; lopp?.(); }); };
  const lamab = m => { if (!m.body) return; m.body.rotation.x = -PI / 2; m.body.position.set(0, .16, .85); m.armL?.rotation.set(0, 0, .2); m.armR?.rotation.set(0, 0, -.2); };
  const VA = { taevas: 0xf4f6ff, maa: 0x7a7468 };
  const VV = 0xf2f0e8, LI = 0x9a88c0, SI = 0x2f6a8a, KL = 0x6a90a8, ME = 0x8a9098, KI = 0x9a968c, RO = 0x5a9a70, KO = 0xf0d040;
  Koht({
    id: 'tartu_kliinikum', nimi: 'Kliinikum', x: 116025.7, z: 114884, a: 1.937, r: 60, kaugus: 400, etak: [721583], jata: true, takso: [116051.2, 114874.4, -1.21],
    valis(K) {
      const P = Pen(K);
      P.kast(VV, -6, 4, .05, 6, 4.5, 6); P.kast(SI, -6.05, 4.5, .05, 6.05, 4.7, 6.05);
      for (const x of [-5.6, 5.6]) { P.toru(ME, x, -.5, 5.6, .16, .16, 4.6, 8); K.ring(x, 5.6, .2, 0, 4); }
      { const e = P.sein(-3.2, .06, 3.2, .06); e.plaat(ME, .1, 6.3, 0, 3.4, 0); e.plaat(KL, .3, 6.1, .05, 3.2, .02); for (const u of [1.7, 2.3, 3.2, 4.1, 4.7]) e.plaat(VV, u - .04, u + .04, 0, 3.2, .04); e.plaat(VV, .3, 6.1, 2.6, 2.7, .04); }
      P.kast(VV, 7.4, .5, 1.6, 11.6, 2.4, 3.6); P.kast(VV, 11.6, .5, 1.7, 12.8, 1.6, 3.5); P.kast(KL, 11.6, 1.6, 1.75, 12, 2.3, 3.45); P.kast(KO, 7.38, 1.1, 1.58, 11.62, 1.4, 3.62); P.kast(SI, 9, 2.4, 2.2, 9.8, 2.65, 3); for (const x of [8.4, 11.8]) for (const z of [1.65, 3.55]) { P.kast(0x202024, x - .4, 0, z - .15, x + .4, .75, z + .15); }
      K.takista(7.4, 0, 1.5, 12.8, 2.6, 3.7);
      P.kast(0x6a4a30, -9, .42, 3, -7, .5, 3.5); P.kast(0x6a4a30, -9, .5, 2.98, -7, 1, 3.04); for (const x of [-8.9, -7.1]) P.kast(ME, x - .05, 0, 3.05, x + .05, .42, 3.45); K.takista(-9, 0, 2.95, -7, .5, 3.5);
      { const e = P.sein(91.42, -64.8, 91.34, -67.6); e.plaat(ME, 0, e.L, -1.6, 2.4, .12); for (let y = -.8; y < 2.2; y += .22) e.plaat(SI, .12, e.L - .12, y, y + .09, .14); }
      P.lopp();
      silt(K, 'KLIINIKUM', 7, 1.1, 0, 5.3, 6, 0, { bg: '#2f6a8a', fg: '#ffffff' });
      silt(K, 'peauks', 1.6, .34, 0, 3.7, .12, 0, { bg: '#f2f0e8', fg: '#2f6a8a' });
      K.iste(-8, 3.25, 0, { h: .5 });
      K.inimene({ x: -4.6, z: 3.6, a: .9, nimi: 'kipsis mees', pose: 'seisab', jutt: ['astusin redelist mööda', 'kips sügeleb hullult', 'järjekord oli lühike, ainult kolm tundi'], look: { top: 0x8ab0c8, bottom: 0x8ab0c8, hair: 0x5a4030, age: 40 } });
      K.uks(0, .4, 0, { to: 'fuajee', label: 'Astu haiglasse', w: 2.4 });
      K.tegu({ id: 'kiirabi', x: 9.8, z: 4.8, r: 1.6, label: 'Piilu kiirabisse', fn: () => utlen(K, kord(K, 'kk', ['juht sööb pirukat', 'vilkur puhkab', 'raam on tühi, hea']), 2.6) });
    },
    sees: {
      fuajee: { valgus: VA, tee(K) {
        const P = Pen(K), o = K.o, G = () => K.G;
        tuba(K, P, -7, -11, 7, -.4, 4, 0xe8ece8, 0xb8bcb4, 0xf6f6f2, SI);
        P.porand(LI, -.5, -11, .5, -.4, .006); P.porand(RO, -7, -6.5, -.5, -6.1, .008); P.porand(0xe0a040, .5, -6.5, 7, -6.1, .008);
        ukseauk(P, 0, -.42, PI, 2.4, 3, KL, ME); ukseauk(P, -6.98, -6.3, H2, 1.3, 2.4, RO); ukseauk(P, 6.98, -6.3, -H2, 1.3, 2.4, 0xe0a040);
        P.kast(VV, -2.4, 0, -11, 2.4, 1.05, -9.6); P.kast(SI, -2.45, 1.05, -11, 2.45, 1.12, -9.55); K.takista(-2.45, 0, -11, 2.45, 1.1, -9.55);
        P.kast(SI, 4.2, 1.1, -10.98, 5.4, 1.5, -10.8); P.kast(0x202024, 3.4, 2.5, -10.99, 6.2, 3.3, -10.94);
        P.kast(ME, -5.6, 0, -1.2, -5.1, 1.1, -.8); P.kast(KO, -5.55, .9, -1.22, -5.15, 1.05, -1.2); K.takista(-5.6, 0, -1.2, -5.1, 1.2, -.8);
        P.lopp();
        K.asi('ootetoolid', -5, -10.4, 0, {}); K.asi('ootetoolid', -6.4, -9, H2, {}); K.asi('automaat', 6.4, -2, -H2, {}); K.asi('lill', 6.4, -10.3, 0, {});
        silt(K, 'REGISTRATUUR', 2.6, .4, 0, 2.6, -10.95, 0, { bg: '#2f6a8a' }); silt(K, 'ARST', 1, .34, -6.93, 2.85, -6.3, H2, { bg: '#5a9a70' }); silt(K, 'PALATID', 1.3, .34, 6.93, 2.85, -6.3, -H2, { bg: '#e0a040' });
        const nr = silt(K, 'oota', 1.6, .5, 4.8, 2.9, -10.92, 0, { bg: '#202024', fg: '#ff6040' });
        K.uks(0, -.4, PI, { to: null, label: 'Mine välja', w: 2.4 }); K.uks(-7, -6.3, H2, { to: 'arst', label: 'Mine arsti juurde', w: 1.3 }); K.uks(7, -6.3, -H2, { to: 'palat', label: 'Mine palatisse', w: 1.3 });
        K.inimene({ x: 1.2, z: -10.4, a: 0, nimi: 'registraator', pose: 'seisab', jutt: ['võtke number, palun', 'isikukood kõigepealt', 'arst tuleb kohe, ilmselt', 'lilled ainult palatisse'], look: { top: VV, hair: 0x8a4a2a, age: 45, female: 1, glasses: 1 } });
        K.tegu({ id: 'number', x: -5.3, z: -2.2, r: 1.4, label: () => o.nr ? 'Vaata oma numbrit' : 'Võta järjekorranumber', fn: () => { if (!o.nr) { o.nr = 1; G().fx?.('pick'); G().add(20, 'said numbri 847'); } utlen(K, kord(K, 'nr', ['number kaheksasada nelikümmend seitse', 'ees on ainult kaheksasada', 'võib lõunal ära käia']), 2.6); } });
        K.tegu({ id: 'kohv', x: 5.3, z: -2, r: 1.4, label: 'Võta masinakohv', fn: () => { if (!G().maksa(1)) return utlen(K, 'münti pole', 2); G().fx?.('gulp'); G().varu.elu?.lahe(10); utlen(K, kord(K, 'kf', ['maitseb nagu haigla', 'kuum, vähemalt kuum', 'süda ärkas üles']), 2.4); } });
      } },
      arst: { valgus: VA, tee(K) {
        const P = Pen(K), o = K.o, G = () => K.G;
        tuba(K, P, -15, -10, -7.4, -3, 3.6, 0xd4e4d8, 0xa8aca4, 0xf6f6f2, RO);
        ukseauk(P, -7.42, -6.3, -H2, 1.3, 2.4, RO);
        P.kast(VV, -14.99, 1.2, -5.6, -14.94, 2.8, -4.2); for (let i = 0; i < 4; i++) P.kast(0x202024, -14.94, 2.5 - i * .34, -5.3 + i * .1, -14.93, 2.66 - i * .34, -4.5 - i * .1);
        P.kast(ME, -13.8, 0, -9.7, -11.6, .6, -8.7); P.kast(SI, -13.8, .6, -9.7, -11.6, .7, -8.7); P.kast(VV, -13.7, .7, -9.6, -13.2, .82, -8.8); K.takista(-13.8, 0, -9.7, -11.6, .7, -8.7);
        P.lopp();
        K.asi('arstilaud', -9.4, -8.8, 0, {}); K.asi('tool', -13.2, -5, H2, {});
        K.uks(-7.4, -6.3, -H2, { to: 'fuajee', label: 'Mine fuajeesse', w: 1.3 });
        const dr = K.inimene({ x: -11, z: -7, a: .3, nimi: 'tohter', pose: 'seisab', jutt: ['kus valutab', 'jooge rohkem vett', 'mitte õlut, vett', 'te olete täiesti elus'], look: { top: VV, bottom: VV, hair: 0x4a3020, age: 48, glasses: 1 } });
        K.iste(-13.2, -5, H2, { h: .46 });
        K.tegu({ id: 'polv', x: -12.6, z: -5.2, r: 1.6, label: 'Lase põlve koputada', fn: () => { G().fx?.('hit'); utlen(K, 'JALG LÄKS ISE', 2); G().hiljem(1.8, () => G().say(dr, kord(K, 'po', ['refleks on nagu hirvel', 'tooli ei löönud, hea', 'teine põlv on laisk']), 2.4)); uks1(K, 'po1', 30, 'refleks korras'); } });
        K.tegu({ id: 'rohk', x: -10.2, z: -7.6, r: 1.5, label: 'Mõõda vererõhku', fn: () => { G().fx?.('pick'); G().say(dr, kord(K, 'vr', ['sada kakskümmend, ilus', 'natuke kõrge, nagu hinnad', 'aparaat ehmatas ära']), 2.6); G().varu.elu?.ravi(10); } });
        K.tegu({ id: 'tahed', x: -13.9, z: -3.9, r: 1.3, label: 'Loe silmatahvlit', fn: () => utlen(K, kord(K, 'st', ['E, F, P, õlu', 'alumine rida on udu', 'näen kõike, peaaegu']), 2.6) });
      } },
      palat: { valgus: VA, tee(K) {
        const P = Pen(K), G = () => K.G;
        tuba(K, P, 7.4, -11, 16, -2.5, 3.6, 0xf0e4cc, 0xa8aca4, 0xf6f6f2, 0xe0a040);
        ukseauk(P, 7.42, -6.3, H2, 1.3, 2.4, 0xe0a040);
        for (const x of [9.6, 13.6]) { P.kast(VV, x - 1.1, 1, -10.99, x + 1.1, 2.7, -10.95); P.kast(0x9ac4e0, x - 1, 1.1, -10.95, x + 1, 2.6, -10.94); P.kast(VV, x - .03, 1.1, -10.94, x + .03, 2.6, -10.93); }
        for (const x of [9, 12.6]) { P.kast(ME, x - .55, .25, -9.9, x + .55, .5, -7.8); P.kast(VV, x - .52, .5, -9.87, x + .52, .66, -7.83); P.kast(SI, x - .53, .64, -9, x + .53, .7, -7.82); P.kast(VV, x - .4, .66, -9.8, x + .4, .76, -9.3); P.kast(ME, x - .58, 0, -10, x + .58, 1.1, -9.9); for (const z of [-9.8, -7.9]) for (const s of [-.45, .45]) P.kast(ME, x + s - .03, 0, z - .03, x + s + .03, .25, z + .03); K.takista(x - .58, 0, -10, x + .58, .7, -7.8); }
        P.kast(ME, 10.5, 0, -9.7, 10.56, 2, -9.64); P.kast(0xbcd8e8, 10.35, 1.65, -9.72, 10.6, 2, -9.62); K.ring(10.53, -9.67, .12, 0, 2);
        P.kast(VV, 14.6, 0, -4.2, 15.7, .8, -3.2); P.toru(0xc8a060, 15.1, .8, -3.7, .2, .25, .12, 10); P.kast(0xe86040, 15, .9, -3.8, 15.2, 1.05, -3.6); K.takista(14.6, 0, -4.2, 15.7, 1, -3.2);
        P.lopp();
        K.uks(7.4, -6.3, H2, { to: 'fuajee', label: 'Mine fuajeesse', w: 1.3 });
        K.inimene({ x: 12.6, z: -8.5, y: .5, a: 0, nimi: 'vana patsient', pose: 'istub', jutt: ['puder oli täna hea', 'kaks nädalat siin, kodus oli igav', 'ära istu mu kompoti peale'], look: { top: 0x8ab0c8, hair: 0xd0ccc4, age: 78 } });
        K.tegu({ id: 'voodi', x: 9, z: -7.2, r: 1.4, label: 'Heida voodisse', fn: () => { poos(K, 9, -8.9, 0, .7, 5, lamab, [2.2, .6, 3.4], () => { G().varu.elu?.ravi(30); uks1(K, 'vo', 40, 'puhkasid terveks'); }); utlen(K, kord(K, 'vd', ['puhas lina, puhas mees', 'äratage lõunaks', 'ma olen väga haige']), 2.6); } });
        K.tegu({ id: 'puder', x: 14.2, z: -3.8, r: 1.4, label: 'Söö haiglaputru', fn: () => { G().fx?.('gulp'); utlen(K, kord(K, 'pu', ['soola ei ole', 'moos päästab', 'sööd ja paraned']), 2.4); uks1(K, 'pu1', 20, 'sõid putru'); } });
      } }
    }
  });
}
