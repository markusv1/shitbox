// Print and paper museum on Kastani: a low brick works hall with tall windows and a chimney, paper rolls in the yard, inside the old presses, type cases, print your own sheet, and the paper vat room.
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
  const TE = 0xa85c42, VV = 0xece6d6, KA = 0x4a4a50, KL = 0x45606e, KI = 0x8d877c, PU = 0x6a4428, ME = 0x2a2a30, PA = 0xf6f2e4;
  const PTS = [[15.3, -30.8], [15.2, -.1], [-5.1, 0], [-5.3, -30.8]];
  const LEHED = [['UUDIS!', 'mees leidis võtmed', 'taskust'], ['KUULUTUS', 'vahetan kitse', 'ratta vastu'], ['ILMATEADE', 'homme on', 'ilm'], ['SPORT', 'vanaisa võitis', 'kabes'], ['KAKS LUGU', 'õlu kallineb', 'keegi nutab'], ['SINU LEHT', 'oled nüüd', 'kirjanik']];
  const rull = (P, x, z, r, h, y = 0) => { P.toru(PA, x, y, z, r, r, h, 12); P.toru(0x8a6a48, x, y + h, z, .1, .1, .04, 8); };
  Koht({
    id: 'tartu_trykimuuseum', nimi: 'Trükimuuseum', x: 117023.7, z: 114869.9, a: 2.269, r: 40, kaugus: 350, etak: [721832], takso: [117086, 114878, -1.6],
    valis(K) {
      const P = Pen(K);
      P.ymber(PTS, s => { s.plaat(KI, 0, s.L, -2.5, .5, .05); s.plaat(TE, 0, s.L, .5, 6); s.plaat(VV, 0, s.L, 5.6, 6, .1); const n = Math.max(1, Math.round(s.L / 3.8)), w = s.L / n; for (let j = 0; j < n; j++) { const u = w * (j + .5), [x, , z] = s.at(u, 0); s.plaat(0x8a4632, u - w / 2, u - w / 2 + .35, .5, 5.6, .08); if (Math.abs(x) < 2.4 && Math.abs(z) < 1) continue; s.aken(u, 1.3, 2.2, 2.7, VV, KL, 0); for (const d of [-.55, .55]) s.plaat(VV, u + d - .02, u + d + .02, 1.3, 4, .075); for (const y of [2, 3.6]) s.plaat(VV, u - 1.1, u + 1.1, y, y + .05, .075); s.plaat(0x8a4632, u - 1.25, u + 1.25, 4.15, 4.45, .09); } });
      P.kelp(KA, -5.3, -30.8, 15.3, 0, 6, 2.2, .35, .6);
      P.toru(TE, 12, 5, -26, .75, .6, 7, 10); P.toru(ME, 12, 12, -26, .68, .68, .3, 10);
      ukseauk(P, 0, .02, 0, 1.6, 2.6, 0x2f4a6a, VV); P.kast(KA, -1.5, 2.9, 0, 1.5, 3.05, 1);
      rull(P, 3, .8, .5, 1); rull(P, 4.1, .8, .5, 1); rull(P, 3.55, .8, .45, .9, 1);
      P.kast(0x2a2a30, -3.9, 0, .5, -2.7, 1.2, 1.3); P.toru(0x2a2a30, -3.3, 1.2, .9, .4, .4, .1, 14); P.kast(0xc8342c, -3.34, 1.3, .86, -3.26, 1.7, .94);
      P.lopp();
      K.takista(-5.3, -3, -30.8, 15.3, 6, 0); K.takista(2.5, 0, .3, 4.6, 1.9, 1.3); K.takista(-3.9, 0, .5, -2.7, 1.3, 1.3);
      silt(K, 'TRÜKI- JA PABERIMUUSEUM', 6.4, .6, 0, 4.9, .15, 0, { bg: '#f4efe0', fg: '#2a2a30' });
      silt(K, 'sissepääs hoovist', 1.8, .35, 0, 3.35, .14, 0, { bg: '#2f4a6a', fg: '#ffffff' });
      K.uks(0, .35, 0, { to: 'trykikoda', label: 'Astu trükikotta', w: 1.6 });
      K.tegu({ id: 'rull', x: 3.5, z: 2.1, r: 1.5, label: 'Patsuta paberirulli', fn: () => { K.G.fx?.('hit'); utlen(K, kord(K, 'ru', ['terve romaan mahuks', 'kaalub rohkem kui mina', 'pehme ei ole']), 2.6); uks1(K, 'ru1', 10, 'patsutasid rulli'); } });
    },
    sees: {
      trykikoda: { valgus: VA, tee(K) {
        const P = Pen(K), o = K.o, G = () => K.G;
        tuba(K, P, -5, -12, 5, -.4, 4.2, 0xddd6c4, 0x6a5a4a, 0xc8c0ae);
        ukseauk(P, 0, -.42, PI, 1.6, 2.6, 0x2f4a6a); ukseauk(P, 4.98, -9, -H2, 1.2, 2.4, PU);
        for (const z of [-3, -6.5, -10]) { P.kast(VV, -4.99, 1.4, z - 1.1, -4.95, 3.4, z + 1.1); P.kast(0x9ac0dc, -4.95, 1.5, z - 1, -4.94, 3.3, z + 1); P.kast(VV, -4.94, 1.5, z - .03, -4.93, 3.3, z + .03); P.kast(VV, -4.94, 2.35, z - 1, -4.93, 2.41, z + 1); }
        for (let x = -4.4; x < -1; x += 1.3) { P.kast(PU, x - .55, 0, -11.95, x + .55, 1.3, -11.3); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { P.kast(0x4a2f1c, x - .5 + i * .26, .2 + j * .26, -11.3, x - .28 + i * .26, .4 + j * .26, -11.28); P.kast(0xc9a24a, x - .43 + i * .26, .28 + j * .26, -11.28, x - .36 + i * .26, .31 + j * .26, -11.27); } for (let i = 0; i < 12; i++) P.kast(0x8a8e94, x - .5 + (i % 6) * .17, 1.3, -11.8 + (i >> 5) + Math.floor(i / 6) * .2, x - .4 + (i % 6) * .17, 1.36, -11.7 + Math.floor(i / 6) * .2); }
        K.takista(-5, 0, -12, -1, 1.4, -11.3);
        P.kast(ME, -3, 0, -7.6, -.4, .9, -5.8); P.kast(0x4a4e58, -2.9, .9, -7.5, -.5, 1.05, -5.9); for (const z of [-7.55, -5.85]) P.kast(ME, -3.1, .9, z - .06, -2.9, 1.7, z + .06); K.takista(-3.1, 0, -7.65, -.4, 1.5, -5.75);
        P.kast(PU, 1.2, .72, -6.3, 3.6, .84, -4.9); for (const [x, z] of [[1.3, -6.2], [3.5, -6.2], [1.3, -5], [3.5, -5]]) P.kast(PU, x - .06, 0, z - .06, x + .06, .72, z + .06); K.takista(1.2, 0, -6.3, 3.6, .9, -4.9);
        P.toru(0x20304a, 1.5, .84, -5.2, .12, .12, .14, 10); P.toru(0xc8342c, 1.85, .84, -5.2, .12, .12, .14, 10);
        P.kast(0x6a6a70, 2.6, 0, -11.9, 3.8, 1.1, -10.8); P.kast(ME, 2.7, 1.1, -11.8, 3.7, 1.9, -11.5); K.takista(2.6, 0, -11.9, 3.8, 1.9, -10.8);
        P.lopp();
        const silinder = liigub(K, q => { q.toru(0x8a8e94, -.0, -1.0, 0, .38, .38, 2, 12); q.toru(0xc8342c, 0, -1.02, 0, .12, .12, 2.04, 8); q.kast(ME, -.4, -.2, -.04, .4, .2, .04); });
        silinder.rotation.z = H2; silinder.position.set(-1.7, 1.45, -6.7);
        const hoob = liigub(K, q => { q.toru(ME, 0, 0, 0, .5, .5, .08, 14); q.kast(0xc8342c, -.04, .08, -.45, .04, .12, .45); });
        hoob.rotation.x = H2; hoob.position.set(3.2, 1.6, -11.45);
        const leht = K.tex(256, 320, () => {}), lm = new T.Mesh(new T.PlaneGeometry(.72, .9), leht);
        const trykk = i => { const c = leht.map.image.getContext('2d'), [a, b, d] = LEHED[i]; c.fillStyle = '#f6f0dc'; c.fillRect(0, 0, 256, 320); c.fillStyle = '#1c1a18'; c.textAlign = 'center'; c.font = 'bold 40px Georgia,serif'; c.fillText(a, 128, 54); c.fillRect(20, 70, 216, 5); c.font = '26px Georgia,serif'; c.fillText(b, 128, 120); c.fillText(d, 128, 154); c.fillStyle = '#8a8478'; for (let y = 185; y < 300; y += 14) { c.fillRect(24, y, 98, 5); c.fillRect(134, y, 98, 5); } leht.map.needsUpdate = true; };
        lm.position.set(4.95, 2.2, -4.5); lm.rotation.y = -H2; K.g.add(lm); K.lahti(lm); trykk(o.leht ?? 5);
        let poorab = 0;
        K.tick(dt => { if (poorab > 0) { poorab -= dt; silinder.rotation.x += dt * 5; hoob.rotation.y += dt * 4; } });
        silt(K, 'TRÜKIPRESS', 1.6, .3, -1.7, 2.6, -11.95, 0, { bg: '#2a2a30' }); silt(K, 'LAO TÄHED', 1.4, .28, -3.4, 1.9, -11.95, 0, { bg: '#6a4428' }); silt(K, 'SINU LEHT', 1.1, .26, 4.95, 2.85, -4.5, -H2, { bg: '#c8342c' });
        K.uks(0, -.4, PI, { to: null, label: 'Mine välja', w: 1.6 }); K.uks(5, -9, -H2, { to: 'paber', label: 'Mine paberituppa', w: 1.2 });
        K.inimene({ x: 0, z: -9.6, a: 0, nimi: 'trükkal', pose: 'seisab', jutt: ['tähed lähevad peegelpildis', 'sõrmed eemale rullist', 'viga jääb igaveseks', 'trükivärv ei tule maha'], look: { top: 0x3a4a5a, bottom: 0x2a2a30, hair: 0x6a6a6a, age: 50, glasses: 1 } });
        K.tegu({ id: 'trykk', x: 2.4, z: -4.1, r: 1.5, label: 'Prindi oma leht', fn: () => { if (poorab > 0) return; poorab = 2; G().fx?.('crank'); G().hiljem(2.1, () => { o.leht = ((o.leht ?? -1) + 1) % LEHED.length; trykk(o.leht); G().fx?.('pick'); utlen(K, ['värske leht valmis', 'veel soe, ära puutu', 'trükiviga ka sees'][o.leht % 3], 2.4); uks1(K, 'tr', 50, 'trükkisid oma lehe'); }); } });
        K.tegu({ id: 'ladu', x: -3, z: -10.5, r: 1.5, label: 'Lao oma nimi', fn: () => { G().fx?.('pick'); utlen(K, kord(K, 'ld', ['üks täht läks tagurpidi', 'ö tähed on otsas', 'valmis, ainult kaks viga']), 2.6); uks1(K, 'ld1', 30, 'ladusid tähti'); } });
        K.tegu({ id: 'press', x: -1.7, z: -5, r: 1.4, label: 'Keera pressi', fn: () => { poorab = 2.5; G().fx?.('crank'); utlen(K, kord(K, 'pr', ['käib nagu vanasti', 'kolks ja kolks', 'sõrmed on alles']), 2.4); } });
      } },
      paber: { valgus: VA, tee(K) {
        const P = Pen(K), o = K.o, G = () => K.G;
        tuba(K, P, 5.4, -13, 13.5, -5, 3.8, 0xc8d4d0, 0x7a6a5a);
        ukseauk(P, 5.42, -9, H2, 1.2, 2.4, PU);
        P.kast(PU, 8.2, 0, -12.6, 10.8, .85, -11); P.porand(0xc8d8d4, 8.35, -12.45, 10.65, -11.15, .87); K.takista(8.2, 0, -12.6, 10.8, .9, -11);
        for (const z of [-7.6, -6.4]) { P.kast(ME, 7.6, 2.4, z - .01, 12.6, 2.42, z + .01); for (let i = 0; i < 6; i++) P.kast([PA, 0xf0e0c0, 0xe0e8d8][i % 3], 7.9 + i * .78, 1.75, z - .015, 8.45 + i * .78, 2.42, z + .015); for (const x of [7.6, 12.6]) P.kast(PU, x - .05, 0, z - .05, x + .05, 2.45, z + .05); }
        K.takista(7.55, 0, -7.65, 7.65, 2.4, -7.55); K.takista(12.55, 0, -7.65, 12.65, 2.4, -7.55); K.takista(7.55, 0, -6.45, 7.65, 2.4, -6.35); K.takista(12.55, 0, -6.45, 12.65, 2.4, -6.35);
        P.kast(ME, 12.2, 0, -12.6, 13.3, .9, -11.4); P.kast(PA, 12.3, .9, -12.5, 13.2, 1.15, -11.5); P.kast(ME, 12.2, 1.15, -12.6, 13.3, 1.25, -11.4); P.toru(ME, 12.75, 1.25, -12, .08, .08, .5, 8); P.kast(0xc8342c, 12.3, 1.7, -12.04, 13.2, 1.76, -11.96); K.takista(12.2, 0, -12.6, 13.3, 1.8, -11.4);
        P.lopp();
        const raam = liigub(K, q => { q.kast(PU, -.5, 0, -.36, .5, .05, -.3); q.kast(PU, -.5, 0, .3, .5, .05, .36); q.kast(PU, -.5, 0, -.3, -.44, .05, .3); q.kast(PU, .44, 0, -.3, .5, .05, .3); q.porand(0xf2eee0, -.44, -.3, .44, .3, .02); });
        raam.position.set(9.5, 1.05, -11.8);
        let aeg = 0;
        K.tick(dt => { if (aeg > 0) { aeg -= dt; raam.position.y = 1.05 - Math.sin(Math.max(0, aeg) / 2.4 * PI) * .3; } });
        silt(K, 'PABERIVANN', 1.5, .3, 9.5, 2.2, -12.95, 0, { bg: '#2f4a6a' });
        K.uks(5.4, -9, H2, { to: 'trykikoda', label: 'Mine trükikotta', w: 1.2 });
        K.tegu({ id: 'vann', x: 9.5, z: -10.2, r: 1.5, label: 'Tee paberit', fn: () => { if (aeg > 0) return; aeg = 2.4; G().fx?.('gulp'); G().hiljem(2.5, () => { utlen(K, kord(K, 'pb', ['paber, natuke kõver', 'nagu puder, aga lame', 'kuivab nädala pärast']), 2.6); uks1(K, 'pb1', 50, 'tegid paberit'); }); } });
        K.tegu({ id: 'nuus', x: 8.3, z: -8.4, r: 1.4, label: 'Näpi kuivavaid lehti', fn: () => utlen(K, kord(K, 'nl', ['veel märg', 'lill on sisse pressitud', 'sellele ma kirjutan emale']), 2.4) });
        K.tegu({ id: 'press2', x: 11.8, z: -10.8, r: 1.4, label: 'Pressi paberit', fn: () => { G().fx?.('crank'); utlen(K, kord(K, 'p2', ['VESI VÄLJA', 'veel üks keere', 'õhuke mis õhuke']), 2.2); } });
      } }
    }
  });
}
