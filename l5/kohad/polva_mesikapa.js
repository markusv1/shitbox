// Mesikäpa hall in Põlva: the grey metal handball hall with its high window band and rounded roof, a lobby and the court inside. Frame: the middle of the hall, +x east, the entrance at -z.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const HA = 0x9aa0a4, HA2 = 0x82888e, TU = 0x2c3036, KL = 0x52748a, VA = 0xecebe4, PU = 0xc89a5a, SI = 0x1f4f9a, KO = 0xe8b42a, PN = 0xc0322c, KARU = 0x6a4224;
  const KUJU = [[-5.3, -24.6], [-5.3, -14.7], [28.9, -14.7], [29, 21.7], [-15.7, 21.6], [-15.8, 28.4], [-36, 28.3], [-36.1, -8.7], [-15.3, -9], [-15.7, -24.2]];
  const abi = K => {
    const M = c => K.mat(c), kast = (c, x, y, z, w, h, d, solid = false) => K.box(x - w / 2, y, z - d / 2, x + w / 2, y + h, z + d / 2, M(c), solid);
    const silt = (s, w, h, x, y, z, ry = 0, bg = '#2c3036', fg = '#ffffff') => { const m = K.silt(s, w, h, { bg, fg }); m.position.set(x, y, z); m.rotation.y = ry; return m; };
    const G = () => K.G, o = K.o, punkt = (k, p, t) => { if (!o[k]) { o[k] = 1; G().add(p, t); } };
    const tegu = (id, x, z, label, fn, y = 0, r = 1.3) => K.tegu({ id, x, z, y, r, label, fn });
    const karu = (x, y, z, s = 1) => { const pall = (c, a, b, d, r, sy = 1) => K.mesh(new T.SphereGeometry(r * s, 9, 7).scale(1, sy, 1), M(c), x + a * s, y + b * s, z + d * s);
      pall(KARU, 0, .75, 0, .48, 1.35); pall(KARU, 0, 1.6, -.02, .34); pall(0xc89a6a, 0, 1.52, -.3, .14); pall(TU, 0, 1.55, -.43, .05); for (const q of [-1, 1]) { pall(KARU, q * .24, 1.9, 0, .12); pall(TU, q * .12, 1.68, -.3, .035); pall(KARU, q * .5, .95, -.12, .16, 1.8); pall(KARU, q * .25, .18, -.08, .2); } pall(KO, .55, .65, -.3, .17); };
    return { M, kast, silt, G, o, punkt, tegu, karu };
  };
  Koht({
    id: 'polva_mesikapa', nimi: 'Mesikäpa hall', x: 138087, z: 149400, a: .155, r: 46, kaugus: 450, etak: [679620], takso: [138095.4, 149361.3, 0.0],
    valis(K) {
      const { M, kast, silt, G, o, punkt, tegu, karu } = abi(K), W = K.G?.W, maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
      KUJU.forEach(([x0, z0], i) => {
        const [x1, z1] = KUJU[(i + 1) % KUJU.length], dx = x1 - x0, dz = z1 - z0, L = Math.hypot(dx, dz), a = Math.atan2(-dz, dx), nx = dz / L, nz = -dx / L;
        const q = (u, out, c, hw, hd, y0, y1, s = false) => K.kastR(x0 + dx * u / L + nx * out, z0 + dz * u / L + nz * out, a, hw, hd, y0, y1, M(c), s);
        const suur = i >= 1 && i <= 3, H = suur ? 9.6 : 4.4;
        q(L / 2, -.2, HA, L / 2, .2, -1.2, H, true); q(L / 2, .02, TU, L / 2, .03, -1.2, .35); q(L / 2, .02, TU, L / 2 + .05, .06, H, H + .25);
        for (let u = 2.4; u < L - 1; u += 2.4) q(u, .02, HA2, .04, .02, .35, suur ? 6.2 : H);
        if (suur) { q(L / 2, .04, KL, L / 2 - .3, .02, 6.3, 9.1); for (let u = .4; u < L; u += 1.6) q(u, .07, TU, .05, .02, 6.3, 9.1); q(L / 2, .08, TU, L / 2 - .3, .02, 6.25, 6.35); }
        else for (let u = 2.5; u < L - 1.5; u += 4) q(u, .04, KL, 1.1, .02, 1.2, 3);
      });
      const N = 10, P = [], Y = z => 9.8 + Math.sin((z + 14.7) / 36.4 * PI) * 3.2, x0 = -15.7, x1 = 29.2;
      for (let i = 0; i < N; i++) { const a = -14.9 + i * 36.8 / N, b = a + 36.8 / N, ya = Y(a), yb = Y(b); P.push(x0, ya, a, x0, yb, b, x1, yb, b, x0, ya, a, x1, yb, b, x1, ya, a, x1, 9.6, a, x1, ya, a, x1, yb, b, x1, 9.6, a, x1, yb, b, x1, 9.6, b, x0, 9.6, a, x0, yb, b, x0, ya, a, x0, 9.6, a, x0, 9.6, b, x0, yb, b); }
      { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.computeVertexNormals(); K.mesh(g, K.mat(0x5e646c, { side: T.DoubleSide })); }
      const lame = (pts, y, c) => { const s = new T.ShapeGeometry(new T.Shape(pts.map(([x, z]) => new T.Vector2(x, -z)))); s.rotateX(-H2); K.mesh(s, M(c), 0, y, 0); };
      lame([KUJU[7], KUJU[8], [-15.6, 21.6], KUJU[5], KUJU[6]], 4.45, 0x55565a); lame([KUJU[0], KUJU[1], [-15.4, -14.7], KUJU[9]], 4.45, 0x55565a);
      for (const x of [3, 13]) kast(TU, x, 9.6, -14.95, .1, 1.2, .1); silt('Mesikäpa Hall', 12, 1.6, 8, 10.9, -15.05, PI, '#f4f2ea', '#181a1e');
      for (const x of [-.6, 4.6]) { kast(VA, x, maa(x, -17), -17, .14, 3.2, .14, true); kast(KL, x, .4, -15.9, .06, 2.4, 1.9); } kast(TU, 2, 3.15, -16, 5.8, .2, 2.6); silt('Mesikäpa hall', 3.4, .45, 2, 3.55, -17.33, PI, '#ffffff', '#1f4f9a');
      kast(TU, 2, 0, -14.75, 2.2, 2.6, .1); for (const q of [-.5, .5]) kast(0x6a92a4, 2 + q, .15, -14.83, .9, 2.3, .03); K.pind(-.6, -17, 4.6, -14.7, .03); K.uks(2, -14.9, PI, { to: 'fuajee', label: 'Astu halli', w: 1.6 });
      silt('TÄNA: PÕLVA : KEHRA\npilet uksel', 2.8, 1.1, 7.5, 2, -14.78, PI, '#1f4f9a', '#ffe060');
      for (let i = 0; i < 14; i++) kast(HA2, 29.6, i * .3, -12 + i * .45, 1.1, .08, .5); kast(HA2, 29.6, 4.2, -5, 1.1, .1, 1.8); kast(TU, 30.15, .2, -8.5, .05, 1, 7); K.takista(29, -1, -12.3, 30.2, 5, -4);
      { const x = -2.6, z = -18.2, y = maa(x, z); kast(0x8a8880, x, y - .3, z, 1.5, .65, 1.3, true); karu(x, y + .35, z, 1.15); K.takista(x - .6, y, z - .6, x + .6, y + 2.6, z + .5);
        tegu('karu', x, z - 1.5, 'Silita karu käppa', () => { const g = G(), n = o.karu = (o.karu || 0) + 1; g.say(g.P, ['mesi käpp. kleebib v', 'õnn mängupäevaks', 'karu ei anna palli ära', 'Kerb, see on sinu sugulane'][(n - 1) % 4], 2.4); punkt('karu', 50, 'silitasid Mesikäpa karu'); }, maa(x, z - 1.5)); }
      for (let i = 0; i < 6; i++) { const x = 15 + i * .7, z = -17.2, y = maa(x, z); const m = K.mesh(new T.TorusGeometry(.4, .03, 5, 14), M(TU), x, y + .4, z); m.rotation.y = H2; } K.takista(14.7, -1, -17.6, 18.8, maa(16, -17) + .8, -16.8);
      { const x = 6, z = -18.5, y = maa(x, z), m = K.inimene({ x, z, y, a: PI, nimi: 'fänn Margus', pose: 'seisab', jutt: ['PÕL-VA! PÕL-VA!', 'käsipall on siin usk', 'pilet on odav, hääl läheb kalliks', 'kohtunik on juba süüdi. mäng pole alanud'], look: { top: 0x1f4f9a, hair: 0x6a4a2a, age: 38 } });
        tegu('huua', x, z - 1.6, 'Hõiska koos fänniga', () => { const g = G(); g.cheer?.(g.P); g.say(g.P, 'PÕLVA ETTE', 2); g.hiljem?.(1.2, () => g.say(m, K.pick(['valjemini', 'nii. nüüd oled kohalik', 'mäng algab kahe tunni pärast aga hea']), 2.4)); punkt('huua', 40, 'hõiskasid Põlva eest'); }, maa(x, z - 1.6)); }
    },
    sees: {
      fuajee: { h: 3.6, valgus: { taevas: 0xf8f4ea, maa: 0x80786a, jou: 1 }, tee(K) {
        const { M, kast, silt, G, o, punkt, tegu, karu } = abi(K);
        K.pind(-4, -14.5, 18, -8, 0); kast(0x8e887e, 7, -.2, -11.25, 22.2, .2, 6.7); kast(VA, 7, 3.6, -11.25, 22.2, .12, 6.7);
        K.sein(-4, -14.55, 18, -14.55, { h: 3.6, m: M(VA), uks: [[6, 2.2, 2.5]] }); K.sein(-4, -7.95, 18, -7.95, { h: 3.6, m: M(SI), uks: [[11, 2.4, 2.6]] }); K.sein(-4, -14.5, -4, -8, { h: 3.6, m: M(VA) }); K.sein(18, -14.5, 18, -8, { h: 3.6, m: M(VA) });
        kast(TU, 2, 0, -14.58, 2.2, 2.5, .04, true); kast(TU, 7, 0, -7.95, 2.4, 2.6, .06, true); K.uks(2, -14.5, 0, { to: null }); K.uks(7, -8, PI, { to: 'saal', label: 'Mine saali', w: 2 });
        silt('SAAL', 2, .5, 7, 3, -8.03, PI, '#e8b42a', '#181a1e');
        kast(PU, -3.6, 0, -11, .6, .7, 3, true); kast(PU, -3.6, 2.3, -11, .6, .15, 3, false); for (const z of [-12.5, -9.5]) kast(PU, -3.6, .7, z, .6, 1.6, .06); for (let i = 0; i < 6; i++) { const z = -12.1 + i * .45, y = i % 2 ? 1.5 : .7; K.mesh(K.cyl(.14, .05, .3, 8), M(i % 3 ? KO : 0xc8ccd0), -3.6, y + .25, z); K.mesh(K.cyl(.07, .1, .08, 8), M(TU), -3.6, y + .06, z); } kast(VA, -3.6, 1.46, -11, .5, .04, 2.9);
        tegu('karikad', -2.6, -11, 'Loe karikaid', () => { const g = G(), n = o.karikad = (o.karikad || 0) + 1; g.say(g.P, ['meistrid. jälle', 'karikas number palju', 'see üks on vist supikauss', 'minu karikas on koduses kapis. tühi'][(n - 1) % 4], 2.4); punkt('karikad', 30, 'imetlesid karikaid'); });
        karu(16.8, .02, -13.3, .9); K.takista(16.2, 0, -14, 17.4, 2, -12.7);
        tegu('maskott', 15.4, -12.6, 'Kallista maskotti', () => { const g = G(); g.say(g.P, K.pick(['karu lõhnab higi järele', 'sees on keegi v', 'pehme nagu Boge kõht']), 2.4); punkt('maskott', 30, 'kallistasid Mesikäppa'); });
        kast(PU, 13.5, 0, -9.4, 3.2, 1.05, .6, true); kast(VA, 13.5, 1.05, -9.4, 3.4, .07, .75); silt('PUHVET\nviiner 2 €  morss 1 €', 2.6, .9, 13.5, 2.5, -8.04, PI, '#c0322c');
        for (let i = 0; i < 5; i++) K.mesh(K.cyl(.05, .04, .12, 8), M(PN), 12.4 + i * .18, 1.18, -9.5);
        const tadi = K.inimene({ x: 13.5, z: -8.6, a: PI, nimi: 'puhvetitädi Sirje', pose: 'seisab', jutt: ['viiner on soe. ausalt', 'vaheajal on järjekord, võta nüüd', 'minu pojapoeg on väravas', 'õlut ei ole. see on spordimaja'], look: { top: 0xc0322c, hair: 0xc8c0b0, glasses: 1, age: 63, female: 1 } });
        const ost = (k, x, label, hind, utle, p, tegi) => tegu(k, x, -10.5, label, () => { const g = G(); if (!g.maksa?.(hind)) return g.say(tadi, 'võlgu ma ei anna', 2.2); g.fx?.('gulp'); g.say(g.P, utle, 2.4); punkt(k, p, tegi); });
        ost('viiner', 12.6, 'Söö viiner (2 €)', 2, 'sinep läks ninna', 30, 'sõid hallis viinerit'); ost('morss', 14.6, 'Joo morssi (1 €)', 1, 'sportlase jook. oh', 30, 'jõid morssi');
        for (const x of [-.5, 9]) { kast(PU, x, .42, -14, 2.6, .08, .45); for (const s of [-1.1, 1.1]) kast(TU, x + s, 0, -14, .1, .42, .4); K.takista(x - 1.3, 0, -14.25, x + 1.3, .45, -13.75); K.iste(x, -14, 0, { h: .48 }); }
        K.valgus(2, 3.2, -11.2, 0xfff0d8, 7, 11); K.valgus(12, 3.2, -11.2, 0xfff0d8, 7, 11);
      } },
      saal: { h: 9, valgus: { taevas: 0xffffff, maa: 0x9a8a70, jou: 1.05 }, tee(K) {
        const { M, kast, silt, G, o, punkt, tegu } = abi(K);
        K.pind(-15.4, -8, 28.6, 21.4, 0); kast(PU, 6.6, -.2, 6.7, 44.2, .2, 29.6);
        const joon = (x0, z0, x1, z1, c = VA) => K.box(x0, 0, z0, x1, .015, z1, M(c), false);
        joon(-13.4, -4, 26.6, 16, SI); joon(-13.45, -4.05, 26.65, -3.95); joon(-13.45, 15.95, 26.65, 16.05); joon(-13.45, -4, -13.35, 16); joon(26.55, -4, 26.65, 16); joon(6.55, -4, 6.65, 16);
        for (const [x, s] of [[-13.4, 1], [26.6, -1]]) for (const [r, c] of [[6, KO], [5.9, SI]]) { const g = new T.CircleGeometry(r, 24, -H2, PI); g.rotateX(-H2); if (s < 0) g.rotateY(PI); K.mesh(g, M(r == 6 ? VA : KO), x, r == 6 ? .02 : .025, 6); }
        for (const [x, z, w, d] of [[6.6, -8.05, 44.2, .1], [6.6, 21.45, 44.2, .1], [-15.45, 6.7, .1, 29.6], [28.65, 6.7, .1, 29.6]]) { kast(0x3a5a7a, x, 0, z, w, 2.2, d, true); kast(VA, x, 2.2, z, w, 4, d, true); kast(KL, x, 6.2, z, w, 2.4, d, true); kast(VA, x, 8.6, z, w, .6, d, true); }
        kast(0x74787e, 6.6, 9.2, 6.7, 44.3, .12, 29.7);
        for (let x = -12; x <= 27; x += 6.5) { kast(0xc89a5a, x, 8.8, 6.7, .35, .4, 29.4); for (const z of [1, 11]) K.box(x + 2.8, 8.9, z - .25, x + 3.8, 9, z + .25, K.mat(0xffffff, { emissive: 0xe0e0d8 }), false); }
        K.uks(7, -8, 0, { to: 'fuajee', label: 'Mine fuajeesse', w: 2 }); kast(TU, 7, 0, -7.98, 2.4, 2.6, .04);
        for (const [x, s] of [[-13.4, -1], [26.6, 1]]) { for (const z of [4.5, 7.5]) for (let i = 0; i < 6; i++) kast(i % 2 ? PN : VA, x, i * .34, z, .09, .34, .09); for (let i = 0; i < 9; i++) kast(i % 2 ? PN : VA, x, 2, 4.67 + i * .333, .09, .09, .333);
          for (let i = 0; i <= 8; i++) kast(0xd0d0d0, x + s * 1, 0, 4.5 + i * .375, .02, 1.6, .02); for (let y = .25; y <= 1.6; y += .35) kast(0xd0d0d0, x + s * 1, y, 6, .02, .02, 3); for (const z of [4.5, 7.5]) kast(0xd0d0d0, x + s * .5, 1.6, z, 1.1, .03, .03); K.takista(Math.min(x, x + s * 1.05), 0, 4.4, Math.max(x, x + s * 1.05), 2, 7.6); }
        for (const [z0, s] of [[17.4, 1], [-5.4, -1]]) for (let r = 0; r < 3; r++) { const z = z0 + s * r * .85, y = .45 + r * .42; for (const [a, b] of z0 < 0 ? [[-13, 4.5], [10, 26]] : [[-13, 26]]) { K.box(a, 0, z - .38, b, y - .1, z + .38, M(0x6a6e76)); for (let x = a + .4; x < b; x += .8) kast(x > 4 && x < 8 ? KO : SI, x, y - .1, z, .6, .1, .45); } if (!r) for (const x of [-9, -2, 12.4, 21]) K.iste(x, z - s * .05, s > 0 ? PI : 0, { h: .45 }); }
        silt('PÕLVA  27 : 26  KÜLALISED', 9, 1.3, 6.6, 5, 21.38, PI, '#111418', '#ff5040'); silt('MESIKÄPP', 8, 1.2, 6.6, 7.3, 21.38, PI, '#1f4f9a', '#ffe060'); silt('SIIN KODUS KARU', 8, 1, 28.55, 4.5, 6, -H2, '#e8b42a', '#181a1e');
        const fans = [[-4, 18.2, 0x1f4f9a], [2.5, 19.05, 0xe8b42a], [17, 18.2, 0x1f4f9a]].map(([x, z, c], i) => K.inimene({ x, z, y: z > 18.5 ? .42 : 0, a: PI, nimi: ['Ülle', 'onu Paul', 'Kevin'][i], pose: 'istub', jutt: [['mu mees teab paremini kui treener', 'kommi tahad v', 'see oli sammud!'], ['mina mängisin ka. 1978', 'põlv ei luba enam', 'vanasti oli pall raskem'], ['ma pole veel kordagi vehkinud nii', 'PÕLVA! oi vabandust', 'millal vaheaeg']][i], look: { top: c, hair: [0xc8b060, 0xd8d8d8, 0x3a2a1a][i], age: [44, 73, 19][i], female: i ? 0 : 1 } }));
        const treener = K.inimene({ x: 2, z: -2.4, a: 0, nimi: 'treener Priit', pose: 'seisab', jutt: ['küünarnukk üles', 'kaitses seisad nagu kapp', 'soojendus enne, õlu kunagi hiljem', 'väravasse viska, mitte lakke'], look: { top: 0x1c1c20, hair: 0x9a8a7a, age: 52 } });
        const pall = new T.Mesh(new T.SphereGeometry(.17, 10, 8), M(KO)); K.g.add(pall); K.lahti(pall); pall.position.set(19.6, .17, 6); let lend = null;
        const vahi = K.inimene({ x: 25.9, z: 6, a: -H2, nimi: 'väravavaht Siim', pose: 'seisab', jutt: ['lase tulla', 'eile püüdsin näoga', 'mind ei huvita su sõber, viska'], look: { top: 0x2a8a4a, hair: 0x3a2a1a, age: 22 } });
        tegu('vise', 18.6, 6, 'Viska seitsmene', () => { const g = G(); if (lend) return; const n = o.visked = (o.visked || 0) + 1, sees = n % 3 == 0 || K.rnd() < .3; lend = { t: 0, sees, z: sees ? (K.rnd() < .5 ? 4.75 : 7.25) : 6, y: sees ? 1.75 : 1.1 }; g.cheer?.(g.P); g.say(g.P, 'HOPP', .9); g.hiljem?.(1, () => { if (sees) { g.say(fans[n % 3], 'VÄRAV!', 2); o.varavad = (o.varavad || 0) + 1; if (o.varavad == 1) g.add(120, 'viskasid Mesikäpas värava'); if (o.varavad == 5) g.add(200, 'viskasid viis väravat'); } else g.say(vahi, K.pick(['kõik mis sul on v', 'aitäh, kingituse eest', 'proovi teise käega']), 2.2); }); });
        K.tick(dt => { if (!lend) return; lend.t += dt; const k = Math.min(1, lend.t / .7), e = lend.sees ? 26.7 : 25.7; if (lend.t < 1.6) pall.position.set(19.6 + (e - 19.6) * k, .17 + (lend.y - .17) * k + Math.sin(k * PI) * .5 - (lend.t > .7 ? Math.min(lend.y - .17, (lend.t - .7) * 3) : 0), 6 + (lend.z - 6) * k); else { pall.position.set(19.6, .17, 6); lend = null; } });
        tegu('soojendus', 6.6, 2, 'Tee soojendus', () => { const g = G(), n = o.soojendus = (o.soojendus || 0) + 1; g.cheer?.(g.P); g.say(g.P, ['ÜKS. kaks. aitab', 'selg ütles krõks', 'ma olen nüüd soe. või haige'][(n - 1) % 3], 2.2); g.hiljem?.(1.4, () => g.say(treener, 'see polnud soojendus, see oli haigutus', 2.4)); punkt('soojendus', 40, 'soojendasid Põlva saalis'); });
        kast(0x8a5a30, -12, 0, 19.8, .8, .9, .8, true); K.mesh(K.cyl(.42, .42, .08, 14), M(VA), -12, .95, 19.8);
        tegu('trumm', -12, 18.8, 'Tao trummi', () => { const g = G(); g.fx?.('choir'); g.say(g.P, 'DUM DUM PÕL-VA', 2.2); g.hiljem?.(1, () => g.say(fans[0], 'NII! veel!', 2)); punkt('trumm', 40, 'tagusid fännitrummi'); });
        for (const [x, z] of [[-6, 6], [6, 6], [19, 6]]) K.valgus(x, 8, z, 0xffffff, 10, 20);
      } }
    }, tapp: []
  });
}
