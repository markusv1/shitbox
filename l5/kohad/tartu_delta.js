// Delta, the University of Tartu's IT study house on the river (2020), Narva mnt 18-20: two dark glass wings behind bronze vertical fins around a courtyard, linked by bridges; inside the atrium with its wide sitting stairs, soft chairs, a delivery robot and a robot lab. Frame: the main door on the courtyard wall, +z out into the courtyard.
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
  const KL = 0x33424f, B1 = 0xb89058, B2 = 0x93703f, HA = 0x9aa0a6, VA = 0xeef0f2, TU = 0x2a2e34, PU = 0xc89a64, RO = 0x4a9a6a;
  const D1 = [[-74.1, -8.6], [45.8, -41.7], [77.6, 74.1], [39.1, 56.9], [23.8, .2], [-71.6, .2]];
  const D2 = [[-22.2, 9.5], [23.9, 30.1], [30.3, 52.7], [-26.5, 27.3], [-26.5, 7.7]];
  const katus = (P, c, p, y) => { for (const [a, b, d] of T.ShapeUtils.triangulateShape(p.map(q => new T.Vector2(q[0], q[1])), [])) { const A = [p[a][0], y, p[a][1]], B = [p[b][0], y, p[b][1]], C = [p[d][0], y, p[d][1]], up = (B[2] - A[2]) * (C[0] - A[0]) - (B[0] - A[0]) * (C[2] - A[2]) > 0; up ? P.kolm(c, A, B, C) : P.kolm(c, A, C, B); } };
  const plokk = (P, p, h, lahe) => {
    for (let i = 0; i < p.length; i++) { const [x0, z0] = p[i], [x1, z1] = p[(i + 1) % p.length], e = P.sein(x1, z1, x0, z0), ees = !z0 && !z1 || Math.abs(z0 - .2) < .01 && Math.abs(z1 - .2) < .01;
      e.plaat(KL, 0, e.L, -3, h); e.plaat(HA, 0, e.L, h - .5, h + .3, .3); if (!lahe) { e.plaat(B2, 0, e.L, 4.2, h - .5, .1); continue; }
      for (const y of [4.2, 8.4, 12.6]) if (y < h - 1) e.plaat(HA, 0, e.L, y - .18, y + .18, .08);
      for (let u = .5, k = 0; u < e.L; u += 1.15, k++) { const X = e.at(u, 0, 0)[0], lobi = ees && Math.abs(X) < 6.5, c = k % 3 ? B1 : B2, y0 = lobi ? 4.4 : .2; e.plaat(c, u - .13, u + .13, y0, h - .5, .34); P.nel(c, e.at(u + .13, y0, .34), e.at(u + .13, y0, 0), e.at(u + .13, h - .5, 0), e.at(u + .13, h - .5, .34)); P.nel(c, e.at(u - .13, y0, 0), e.at(u - .13, y0, .34), e.at(u - .13, h - .5, .34), e.at(u - .13, h - .5, 0)); } }
    katus(P, 0x6a6e74, p, h);
  };
  const sild = (P, x0, z0, x1, z1) => { P.kast(KL, x0, 4.4, z0, x1, 7.6, z1); P.kast(HA, x0 - .1, 4.2, z0, x1 + .1, 4.45, z1); P.kast(HA, x0 - .1, 7.55, z0, x1 + .1, 7.8, z1); };
  const kere = (P, lahe) => {
    plokk(P, D1, 17, lahe); plokk(P, D2, 15, lahe); sild(P, -25, .3, -22.6, 8.6); sild(P, 27, 41, 36, 44);
    if (lahe) for (const [x, z] of [[-50, -26], [-20, -22], [12, -24], [40, -14], [56, 30]]) P.kast(0x8a9096, x - 3, 17, z - 2.5, x + 3, 18.4, z + 2.5);
  };
  const robot = K => { const g = new T.Group(), q = (w, h, d, x, y, z, m) => { const k = new T.Mesh(new T.BoxGeometry(w, h, d), m); k.position.set(x, y, z); g.add(k); return k; }, V = K.mat(VA), Tm = K.mat(TU); q(.55, .42, .75, 0, .38, 0, V); q(.57, .08, .77, 0, .62, 0, Tm); for (const x of [-.3, .3]) for (const z of [-.24, 0, .24]) q(.08, .18, .18, x, .09, z, Tm); q(.03, .7, .03, .2, 1, -.3, Tm); q(.18, .12, .02, .2, 1.36, -.3, K.mat(0xff7a20)); const s = new T.MeshBasicMaterial({ color: 0x40e0ff }); q(.07, .07, .02, -.12, .45, .385, s); q(.07, .07, .02, .12, .45, .385, s); K.g.add(g); K.lahti(g); return g; };
  Koht({
    id: 'tartu_delta', nimi: 'Delta õppehoone', x: 117376, z: 113124.5, a: 1.907, r: 85, kaugus: 450, etak: [7495176, 8559339], takso: [117433, 113168.2, -3],
    valis(K) {
      const P = Pen(K); kere(P, 1);
      { const e = P.sein(-6.5, .22, 6.5, .22); e.plaat(0x9cc4d8, 0, 13, 0, 4.2, .02); for (let u = 0; u <= 13.01; u += 1.3) e.plaat(TU, u - .05, u + .05, 0, 4.2, .05); e.plaat(TU, 0, 13, 3.1, 3.2, .05); e.plaat(TU, 5.2, 7.8, 0, 3, .04); e.plaat(0xc8e4f0, 5.3, 6.46, .06, 2.92, .07); e.plaat(0xc8e4f0, 6.54, 7.7, .06, 2.92, .07); for (const u of [6.3, 6.7]) e.plaat(TU, u - .03, u + .03, 1, 1.5, .1); }
      P.kast(HA, -3, 3.25, .2, 3, 3.45, 2.2);
      P.porand(0xa8a49c, -20, .3, 20, 8, .03); for (let x = -18; x < 20; x += 4) P.porand(0x8a867e, x, .3, x + .25, 8, .05);
      for (const [x, z] of [[-15, 5], [15, 6]]) { P.kast(0x7a5a3a, x - 1.6, 0, z - .5, x + 1.6, .42, z + .5); P.kast(RO, x - .4, .42, z - .3, x + .4, .9, z + .3); K.iste(x - 1, z, 0, { h: .42 }); }
      P.lopp(); mass(K, D1, 12); mass(K, D2, 12);
      silt(K, 'DELTA', 5.4, 1.3, 0, 5.3, .65, 0, { bg: '#e8ecef', fg: '#20242a', helk: .5 });
      silt(K, 'Tartu Ülikool\narvutiteadus', 1.8, .8, -5.2, 1.9, .34, 0, { bg: '#20242a', fg: '#ffffff' });
      for (const x of [-11, -10, -9, -8]) K.asi('jalgratas', x, 1.3, H2);
      K.uks(0, .45, 0, { to: 'aatrium', label: 'Astu Deltasse', w: 2.4 });
      const r = robot(K); let hupe = 0;
      K.tick((dt, t) => { hupe = Math.max(0, hupe - dt); const a = t * .35; r.position.set(9 + Math.sin(a) * 1.6, hupe ? Math.abs(Math.sin(t * 9)) * .15 : 0, 5 + Math.cos(a) * 1.6); r.rotation.y = a + H2 + (hupe ? t * 6 : 0); });
      K.tegu({ id: 'kuller', x: 9, z: 5, r: 2.4, label: 'Räägi kullerrobotiga', fn: () => { hupe = 2.5; const n = K.o.kuller = (K.o.kuller || 0) + 1; K.G.say(K.G.P, ['tere, kast', 'mis sul sees on v', 'ära sõida varvaste peale'][(n - 1) % 3], 2); K.G.hiljem?.(2, () => K.G.toast(['PIIP. supp kellelegi teisele', 'PIIP PIIP. palun eest', 'PIIP. olen juba hiljaks jäänud'][(n - 1) % 3])); if (n == 1) K.G.add(50, 'ajasid robotiga juttu'); } });
      K.inimene({ x: -4.6, z: 3.4, a: .4, nimi: 'tudeng Mattias', pose: 'seisab', jutt: ['kood ei kompileeru', 'robot viis mu pitsa minema', 'sees on pehmed toolid. väga', 'jõgi on seal taga, käi vaata'], look: { top: 0x2a2a30, hair: 0x6a4a2a, glasses: 1, age: 21 } });
    },
    kauge(K) { const P = Pen(K); kere(P, 0); P.lopp(); },
    sees: {
      aatrium: { h: 7, valgus: { taevas: 0xf4f8ff, maa: 0x9a8a70 }, tee(K) {
        const P = Pen(K), o = K.o, G = () => K.G;
        tuba(K, P, -11, -16, 11, -.8, 7, 0xe4e2dc, 0xb0aca4, 0x8a9096);
        for (let x = -9; x < 11; x += 3) P.lagi(0xfff6dc, x, -12, x + .5, -3, 6.98);
        uks(P, 0, -.82, PI, 2.2, 3, 0x9cc4d8, TU); K.uks(0, -1, PI, { to: null, label: 'Mine välja', w: 2.2 });
        for (let i = 0; i < 4; i++) { const z = -10.4 - i * 1.3, y = (i + 1) * .42; K.pind(-4, z - 1.3, 6, z, y); P.porand(i % 2 ? PU : 0xd8ac74, -4, z - 1.3, 6, z, y); const e = P.sein(-4, z, 6, z); e.plaat(0xa87c48, 0, 10, y - .42, y); for (const [a, b, c, d] of [[-4, z - 1.3, -4, z], [6, z, 6, z - 1.3]]) { const q = P.sein(a, b, c, d); q.plaat(0xa87c48, 0, q.L, 0, y); } if (i < 3) for (const x of [-2.6, .4, 3.4]) P.kast([0xd8584a, 0x3a7ab0, 0xe8b83a][(i + Math.round(x + 3)) % 3], x, y, z - 1.2, x + .9, y + .08, z - .3); }
        K.takista(-4.1, 0, -15.6, -4, 2.4, -10.4); K.takista(6, 0, -15.6, 6.1, 2.4, -10.4);
        K.iste(-1.5, -10.6, 0, { h: .42 }); K.iste(2, -10.6, 0, { h: .42 });
        { const e = P.sein(-3, -15.98, 5, -15.98); e.plaat(TU, 0, 8, 2.6, 5.6, .02); e.plaat(0x14283a, .15, 7.85, 2.75, 5.45, .04); }
        silt(K, 'int main() { pohmell(); }', 6.6, .7, 1, 4.2, -15.9, 0, { bg: '#14283a', fg: '#60f0a0', font: 'monospace' });
        const kott = (x, z, c, a) => { const s = Math.sin(a), k = Math.cos(a); P.toru(c, x, 0, z, .48, .55, .2, 9); P.toru(c, x, .2, z, .55, .3, .22, 9); P.toru(c, x - s * .34, .3, z - k * .34, .44, .36, .34, 9); P.toru(c, x - s * .34, .64, z - k * .34, .36, .14, .14, 9); K.iste(x + s * .08, z + k * .08, a, { h: .36, low: true }); K.ring(x - s * .2, z - k * .2, .32, 0, .8); };
        kott(-8.6, -8, 0xd8584a, H2); kott(-8.2, -11.4, 0x3a7ab0, H2 * .6); kott(-7.6, -13.8, 0xe8b83a, H2 * .3);
        K.asi('kohvimasin', 10.4, -5, -H2, { y: .95 }); P.kast(TU, 9.9, 0, -5.8, 11, .95, -4.2); K.takista(9.9, 0, -5.8, 11, 1.3, -4.2);
        P.toru(0x7a5a3a, 9.6, 0, -12.6, .4, .5, .7, 8); for (let i = 0; i < 5; i++) { const a = i * 1.26; P.toru(RO, 9.6 + Math.sin(a) * .35, .7 + i * .16, -12.6 + Math.cos(a) * .35, .42, .02, .9, 6); } K.ring(9.6, -12.6, .7, 0, 2);
        uks(P, -10.98, -6, H2, 1.4, 2.6, 0x6a7a8a, TU); K.uks(-10.8, -6, H2, { to: 'labor', label: 'Mine laborisse', w: 1.6 });
        silt(K, 'ROBOTILABOR', 2, .4, -10.9, 3.2, -6, H2, { bg: '#20242a', fg: '#60e0ff' });
        const r = robot(K); let tants = 0;
        K.tick((dt, t) => { tants = Math.max(0, tants - dt); r.position.set(4.6 + Math.sin(t * .5) * 2, tants ? Math.abs(Math.sin(t * 9)) * .2 : 0, -5.6); r.rotation.y = tants ? t * 7 : Math.cos(t * .5) > 0 ? H2 : -H2; });
        P.lopp(); K.valgus(-5, 6, -8, 0xfff4e0, 12, 20); K.valgus(5, 6, -8, 0xfff4e0, 12, 20); K.valgus(1, 3.4, -14, 0x80c0ff, 5, 8);
        K.inimene({ x: 8.6, z: -7.6, a: -1.2, nimi: 'õppejõud Kadri', pose: 'seisab', jutt: ['eksam on homme', 'taaskäivita ennast korra', 'kohv on tasuta mõtlejatele', 'su sõbrad magasid loengus'], look: { top: 0x3a5a7a, hair: 0x3a2a1a, age: 39, female: 1 } });
        K.tegu({ id: 'kohv', x: 9.2, z: -5, r: 1.4, label: 'Võta kohvi', fn: () => { G().fx?.('gulp'); G().say(G().P, K.pick(['nüüd näen nulle ja ühtesid', 'must nagu terminal', 'süda teeb piip piip']), 2.2); if (!o.kohv) { o.kohv = 1; G().add(30, 'jõid tudengikohvi'); } } });
        K.tegu({ id: 'sisero', x: 4.6, z: -5.6, r: 2.6, label: 'Palu robotil tantsida', fn: () => { tants = 3; G().say(G().P, 'tee üks tiir', 2); if (!o.tants) { o.tants = 1; G().add(50, 'panid roboti tantsima'); } } });
        K.tegu({ id: 'ekraan', x: 1, z: -9.4, r: 1.5, label: 'Loe suurt ekraani', fn: () => G().say(G().P, ['see rida on minust v', 'viga real üks: janu', 'ei saa aru, aga noogutan'][(o.ekraan = (o.ekraan || 0) + 1) % 3], 2.4) });
      } },
      labor: { h: 3.6, valgus: { taevas: 0xe8f4ff, maa: 0x70808a }, tee(K) {
        const P = Pen(K), o = K.o, G = () => K.G;
        tuba(K, P, -23, -13, -11.4, -.8, 3.6, 0xd0d8dc, 0x5a6068, 0xb0b8bc);
        for (const x of [-21, -17, -13.5]) P.lagi(0xeafcff, x, -11, x + .4, -3, 3.58);
        uks(P, -11.42, -6, -H2, 1.4, 2.6, 0x6a7a8a, TU); K.uks(-11.6, -6, -H2, { to: 'aatrium', label: 'Tagasi aatriumisse', w: 1.6 });
        for (const x of [-20.5, -17.5, -14.5]) { K.asi('arvuti', x, -12.2, 0); K.asi('kontoritool', x, -11.2, PI); }
        P.porand(0xf0c020, -21.5, -7.5, -18, -4, .008); P.porand(0x5a6068, -21.3, -7.3, -18.2, -4.2, .012);
        P.toru(TU, -19.75, 0, -5.75, .6, .5, .4, 10); P.toru(0xff7a20, -19.75, .4, -5.75, .22, .22, .4, 8); K.ring(-19.75, -5.75, .75, 0, 2);
        const kasi = new T.Group(), osa = (w, h, x, y, m, pa) => { const k = new T.Mesh(new T.BoxGeometry(w, h, w), K.mat(m)); k.position.set(x, y, 0); pa.add(k); return k; }, ots = new T.Group(); osa(.18, 1.1, 0, .55, 0xff7a20, kasi); ots.position.y = 1.1; kasi.add(ots); osa(.9, .16, .45, 0, 0xff9a40, ots); osa(.22, .26, .9, -.1, TU, ots); kasi.position.set(-19.75, .8, -5.75); K.g.add(kasi); K.lahti(kasi);
        let toimib = 0; K.tick((dt, t) => { toimib = Math.max(0, toimib - dt); kasi.rotation.y += dt * (toimib ? 3 : .35); ots.rotation.z = Math.sin(t * (toimib ? 7 : 1)) * .4; });
        const r = robot(K); r.position.set(-13, 0, -2.2); r.rotation.y = -2.2; K.ring(-13, -2.2, .45, 0, 1);
        silt(K, 'ÄRA TOIDA ROBOTIT', 2.6, .5, -22.9, 2.4, -6, H2, { bg: '#f0c020', fg: '#20242a' });
        P.kast(PU, -23, .9, -11, -22.2, 1, -8.5); for (let i = 0; i < 6; i++) P.kast([0xd8584a, 0x3a7ab0, RO, TU][i % 4], -22.8, 1, -10.8 + i * .38, -22.4, 1.12 + (i % 3) * .06, -10.55 + i * .38); for (const z of [-10.9, -8.6]) P.kast(TU, -22.9, 0, z - .05, -22.3, .9, z + .05); K.takista(-23, 0, -11, -22.2, 1.3, -8.5);
        P.lopp(); K.valgus(-17, 3.1, -6, 0xe8f8ff, 9, 16);
        K.inimene({ x: -16.4, z: -3.4, a: -1.9, nimi: 'robootik Siim', pose: 'seisab', jutt: ['käsi on sõbralik. enamasti', 'eile värvis lae oranžiks', 'vajuta nuppu, aga õrnalt', 'see kutt seal laadib'], look: { top: 0x20402a, hair: 0xc8a050, age: 26 } });
        K.tegu({ id: 'kasi', x: -18, z: -5.6, r: 1.6, label: 'Käivita robotkäsi', fn: () => { toimib = 5; G().say(G().P, K.pick(['ta lehvitab mulle', 'oi oi oi mitte pähe', 'võtab mu õlle ära v']), 2.4); if (!o.kasi) { o.kasi = 1; G().add(60, 'käivitasid robotkäe'); } } });
        K.tegu({ id: 'kood', x: -17.5, z: -10.4, r: 1.5, label: 'Programmeeri natuke', fn: () => { const n = o.kood = (o.kood || 0) + 1; G().say(G().P, ['print("tere")', 'vajutasin kõike korraga', 'TÖÖTAB. ära puutu'][(n - 1) % 3], 2.4); if (n == 3) G().add(80, 'kirjutasid töötava programmi'); } });
      } }
    }, tapp: []
  });
}
