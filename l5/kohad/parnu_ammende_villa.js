// Ammende villa (1905): cream art nouveau villa with steep red-brown roofs, a curved gable, a round tower with a dome, a porch, a fenced garden with a fountain; inside a salon with a grand piano and a dining room with a too fine dinner. Frame: middle of the house, +z east to Mere puiestee.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, H = 9;
  const SE = 0xe3d3ae, VA = 0xf3efe2, KA = 0x8a4634, SO = 0x9b8a6c, KL = 0x2c3e4e, PU = 0x5a3522, RA = 0x2b2f30;
  const NURGAD = [[17.2, 8.8], [9.5, 8.8], [9.5, 12.8], [2, 12.5], [2, 16.5], [-3.5, 16.5], [-3.3, 12.3], [-12.8, 12.3], [-12.5, 5], [-14.5, 5], [-14.3, -7.2], [-12.8, -7.2], [-12.8, -13.2], [-1.8, -13.2], [-1.5, -26.5], [13.2, -26.2], [13.2, -9.7], [17.2, -9.7]];
  const Pliiats = K => {
    const B = new Map();
    const kolm = (c, a, b, d) => { let q = B.get(c); if (!q) B.set(c, q = []); q.push(...a, ...b, ...d); };
    const nel = (c, a, b, d, e) => { kolm(c, a, b, d); kolm(c, a, d, e); };
    return { kolm, nel, lopp() { for (const [c, p] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); const m = K.mat(c, c == KL ? { emissive: 0x18222c } : undefined); K.mesh(g, m, 0, 0, 0); } } };
  };
  // hipped roof over a rectangle
  const katus = (P, x0, z0, x1, z1, y, h, c = KA) => {
    const o = .5; x0 -= o; x1 += o; z0 -= o; z1 += o; const w = x1 - x0, d = z1 - z0, k = Math.min(w, d) / 2, A = [x0, y, z1], B = [x1, y, z1], C = [x1, y, z0], D = [x0, y, z0];
    if (w >= d) { const m = (z0 + z1) / 2, E = [x0 + k, y + h, m], F = [x1 - k, y + h, m]; P.nel(c, A, B, F, E); P.nel(c, C, D, E, F); P.kolm(c, B, C, F); P.kolm(c, D, A, E); }
    else { const m = (x0 + x1) / 2, E = [m, y + h, z1 - k], F = [m, y + h, z0 + k]; P.nel(c, B, C, F, E); P.nel(c, D, A, E, F); P.kolm(c, A, B, E); P.kolm(c, C, D, F); }
  };
  // round-headed window with a white surround on a wall from (x,z) facing a
  const kaar = (P, c, x, y, z, a, w, h, d) => {
    const co = Math.cos(a), s = Math.sin(a), l = [[-w / 2, 0], [w / 2, 0]]; for (let i = 0; i <= 8; i++) { const q = i / 8 * PI; l.push([Math.cos(q) * w / 2, h - w / 2 + Math.sin(q) * w / 2]); }
    const p = ([i, j]) => [x + i * co + d * s, y + j, z - i * s + d * co], o = p([0, h * .45]);
    for (let i = 0; i < l.length; i++) P.kolm(c, o, p(l[i]), p(l[(i + 1) % l.length]));
  };
  const aken = (P, x, y, z, a, w, h) => { kaar(P, VA, x, y - .14, z, a, w + .32, h + .3, .04); kaar(P, KL, x, y, z, a, w, h, .08); kaar(P, VA, x, y, z, a, .08, h, .1); };
  const kere = (K, P, lahe) => {
    NURGAD.forEach(([ax, az], i) => {
      const [bx, bz] = NURGAD[(i + 1) % NURGAD.length], L = Math.hypot(bx - ax, bz - az), a = Math.atan2(-(bz - az), bx - ax), nx = Math.sin(a), nz = Math.cos(a), inv = nx * (ax + bx) / 2 + nz * (az + bz) / 2;
      // the outline runs so that the outside is on the side the frame angle looks at
      const s = [[ax, 0, az], [bx, 0, bz], [bx, H, bz], [ax, H, az]]; P.nel(SE, ...s); P.nel(SE, s[1], s[0], s[3], s[2]);
      if (lahe) K.takista(Math.min(ax, bx) - .15, -1, Math.min(az, bz) - .15, Math.max(ax, bx) + .15, H, Math.max(az, bz) + .15);
      if (!lahe) return;
      const o = a + (inside(ax + (bx - ax) / 2 + nx * .3, az + (bz - az) / 2 + nz * .3) ? PI : 0), c = Math.cos(o), q = Math.sin(o), mx = (ax + bx) / 2, mz = (az + bz) / 2;
      for (const [y0, y1, d, col] of [[0, 1.1, .14, SO], [4.55, 4.8, .1, VA], [8.7, 9.05, .28, VA]]) K.kastR(mx + q * d / 2, mz + c * d / 2, a, L / 2 + d, d / 2 + .02, y0, y1, K.mat(col), false);
      const n = Math.floor(L / 2.6); for (let j = 0; j < n; j++) { const k = (j + .5) / n, x = ax + (bx - ax) * k, z = az + (bz - az) * k, uks = i == 4 && x < 1.5 && x > -3; if (!uks) aken(P, x, 1.5, z, o, 1.2, 2.5); aken(P, x, 5.4, z, o, 1.2, 2.7); }
    });
  };
  const inside = (x, z) => { let s = false; for (let i = 0, j = NURGAD.length - 1; i < NURGAD.length; j = i++) { const [ax, az] = NURGAD[i], [bx, bz] = NURGAD[j]; if (az > z != bz > z && x < (bx - ax) * (z - az) / (bz - az) + ax) s = !s; } return s; };
  const ylemine = (P, lahe) => {
    katus(P, -14.4, -7.2, 9.5, 12.3, H, 6.2); katus(P, 9.5, -9.7, 17.2, 8.8, H, 4.2); katus(P, -1.6, -26.4, 13.2, -7, H, 5.6); katus(P, -12.8, -13.2, -1.6, -7, H, 3.6);
    // the curved gable over the garden front
    const l = [[-12, 9], [-2, 9], [-2.1, 11], [-3.4, 11.4], [-3.8, 13.2], [-5, 14.6], [-7, 15.2], [-9, 14.6], [-10.2, 13.2], [-10.6, 11.4], [-11.9, 11]], z = 12.42;
    for (let i = 0; i < l.length; i++) { const a = l[i], b = l[(i + 1) % l.length]; P.kolm(SE, [-7, 11, z], [a[0], a[1], z], [b[0], b[1], z]); if (i) P.nel(VA, [a[0], a[1], z + .06], [b[0], b[1], z + .06], [b[0], b[1] + .28, z + .06], [a[0], a[1] + .28, z + .06]); P.nel(KA, [a[0], a[1] + .2, z - 2.6], [a[0], a[1] + .2, z], [b[0], b[1] + .2, z], [b[0], b[1] + .2, z - 2.6]); }
    if (lahe) { kaar(P, VA, -7, 10.2, z, 0, 3.4, 3.4, .05); kaar(P, KL, -7, 10.4, z, 0, 2.9, 2.9, .1); kaar(P, VA, -7, 10.4, z, 0, .12, 2.9, .13); }
    // the round tower with its dome and spire at the corner
    const cx = 7.4, cz = 11.2, ring = (r, y) => Array.from({ length: 13 }, (_, i) => { const a = i / 12 * PI * 2; return [cx + Math.sin(a) * r, y, cz + Math.cos(a) * r]; });
    const toru = (c, r0, y0, r1, y1) => { const A = ring(r0, y0), B = ring(r1, y1); for (let i = 0; i < 12; i++) P.nel(c, A[i], A[i + 1], B[i + 1], B[i]); };
    toru(SE, 3, 0, 3, 12); toru(SO, 3.12, 0, 3.12, 1.1); toru(VA, 3.25, 8.8, 3.25, 9.15); toru(VA, 3.4, 11.8, 3.4, 12.1); toru(KA, 3.4, 12.1, 3.2, 13.6); toru(KA, 3.2, 13.6, 2.1, 15); toru(KA, 2.1, 15, .5, 15.9); toru(VA, .5, 15.9, .5, 16.6); toru(KA, .7, 16.6, 0, 18.6);
    if (lahe) for (const a of [-.9, 0, .9, 1.8]) { aken(P, cx + Math.sin(a) * 3, 1.5, cz + Math.cos(a) * 3, a, .9, 2.4); aken(P, cx + Math.sin(a) * 3, 5.4, cz + Math.cos(a) * 3, a, .9, 2.4); kaar(P, KL, cx + Math.sin(a) * 3, 9.8, cz + Math.cos(a) * 3, a, .7, 1.4, .05); }
  };
  const klaver = (K, P, x, z) => {
    const box = (x0, y0, z0, x1, y1, z1, c) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), false);
    // a grand: keyboard towards +x
    box(x - 1.3, .75, z - .8, x + .6, 1.02, z + .8, 0x111114); box(x - 2.1, .75, z - .8, x - 1.3, 1.02, z + .25, 0x111114); box(x + .6, .72, z - .75, x + .85, .82, z + .75, 0x111114); box(x + .62, .82, z - .72, x + .82, .84, z + .72, 0xf4f2ea);
    for (let i = 0; i < 13; i++) box(x + .62, .84, z - .66 + i * .11, x + .74, .86, z - .61 + i * .11, 0x111114);
    for (const [u, w] of [[.45, .65], [.45, -.65], [-1.85, -.55]]) box(x + u - .07, 0, z + w - .07, x + u + .07, .75, z + w + .07, 0x111114);
    box(x - 1.4, 1.35, z - .82, x + .3, 1.4, z - .2, 0x1a1a1e); box(x - 1.4, 1.02, z - .8, x - 1.34, 1.35, z - .76, 0x1a1a1e); box(x + 1.25, .44, z - .4, x + 1.65, .52, z + .4, 0x6a1e24); box(x + 1.3, 0, z - .35, x + 1.6, .44, z - .28, 0x111114); box(x + 1.3, 0, z + .28, x + 1.6, .44, z + .35, 0x111114);
    K.takista(x - 2.1, 0, z - .8, x + .85, 1.1, z + .8);
  };
  const tuba = (K, z0, z1, sein) => {
    const box = (x0, y0, a, x1, y1, b, c) => K.box(x0, y0, a, x1, y1, b, typeof c == 'number' ? K.mat(c) : c, false), m = K.mat(sein, { emissive: 0x14100a });
    K.pind(-11, z0, 8, z1, 0); for (let i = 0; i < 19; i++) box(-11 + i, -.1, z0, -10 + i, 0, z1, i % 2 ? 0x8a5c36 : 0x7d5230);
    for (const [a, b, c, d] of [[-11, z0, 8, z0], [-11, z1, 8, z1], [-11, z0, -11, z1], [8, z0, 8, z1]]) K.sein(a, b, c, d, { m, h: 4.4 });
    box(-11, 4.4, z0, 8, 4.5, z1, 0xf1ead8); for (const x of [-10.9, 7.86]) box(x, 0, z0, x + .04, 1.1, z1, PU); for (const z of [z0 + .1, z1 - .14]) box(-11, 4.1, z, 8, 4.4, z + .04, 0xfff8e4);
    const taevas = K.mat(0xbfe0ee, { emissive: 0x5a7684 });
    for (let z = z0 + 2; z < z1 - 1; z += 3.2) for (const [x, d] of [[-10.91, .03], [7.88, .03]]) { box(x, 1.2, z - .7, x + d, 3.2, z + .7, taevas); box(x - .02, 1.2, z - .04, x + d + .02, 3.2, z + .04, 0xf1ead8); for (const q of [-.95, .95]) box(x - .04, 1, z + q - .2, x + d + .04, 3.5, z + q + .2, 0x7a2230); }
    return box;
  };
  const kuub = { top: 0x1c1c20, pants: 0x1c1c20 };

  Koht({
    id: 'parnu_ammende_villa', nimi: 'Ammende villa', x: -13219, z: 116781, a: H2, r: 40, kaugus: 600, etak: [86841], takso: [-13187, 116781, 0],
    valis(K) {
      const P = Pliiats(K), box = (x0, y0, z0, x1, y1, z1, c, s = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), s);
      kere(K, P, 1); ylemine(P, 1);
      // porch: steps, door, a balcony on two columns over them
      kaar(P, VA, -.75, 0, 16.5, 0, 2.5, 3.5, .06); kaar(P, PU, -.75, .05, 16.5, 0, 1.9, 3.1, .11); kaar(P, KL, -.75, 1.9, 16.5, 0, .9, 1, .14);
      box(-3.6, 3.9, 16.5, 2.1, 4.1, 18, VA); for (const x of [-3.2, 1.5]) box(x, 0, 17.4, x + .4, 3.9, 17.8, VA, true); for (let x = -3.5; x < 2; x += .4) box(x, 4.1, 17.85, x + .08, 4.9, 17.93, RA); box(-3.6, 4.9, 17.8, 2.1, 5, 17.98, RA);
      box(-2.6, 0, 16.5, 1.1, .1, 18.3, SO);
      K.uks(-.75, 16.65, 0, { to: 'salong', label: 'Astu villasse', w: 2.2 });
      // the garden: iron fence with a wide gate, stone posts, flower beds, bushes and a fountain
      for (const [x0, x1] of [[-22, -3.6], [2.1, 20]]) { box(x0, .95, 24.45, x1, 1.02, 24.55, RA); box(x0, .25, 24.45, x1, .3, 24.55, RA); for (let x = x0; x <= x1; x += .5) box(x - .025, 0, 24.47, x + .025, 1.15, 24.53, RA); K.takista(x0, 0, 24.4, x1, 1.2, 24.6); }
      for (const x of [-3.9, 2.4, -22.3, 20.3]) { box(x - .3, 0, 24.2, x + .3, 1.6, 24.8, SE, true); box(x - .4, 1.6, 24.1, x + .4, 1.75, 24.9, VA); }
      for (const x of [-9.5, 5.5]) { box(x - 2.4, 0, 19, x + 2.4, .22, 21.4, 0x4a3524); for (let i = 0; i < 24; i++) { const u = x - 2.1 + (i % 8) * .6, w = 19.5 + (i >> 3) * .7; box(u - .12, .22, w - .12, u + .12, .48, w + .12, [0xd8485a, 0xf2c230, 0xf4f0f0, 0x8a4ab0][(i + (i >> 3)) % 4]); } }
      for (const x of [-18, -14.5, 11, 14.5, 18]) { const g = new T.IcosahedronGeometry(1, 0); K.mesh(g, K.mat(0x41693a), x, .8, 21); K.ring(x, 21, .9, 0, 1.6); }
      { const x = -15, z = 18; K.mesh(new T.CylinderGeometry(1.5, 1.6, .5, 12), K.mat(SO), x, .25, z); K.mesh(new T.CylinderGeometry(1.3, 1.3, .06, 12), K.mat(0x5a93b4, { emissive: 0x1c3644 }), x, .52, z); K.mesh(new T.CylinderGeometry(.14, .2, 1.3, 8), K.mat(SO), x, .9, z); K.mesh(new T.CylinderGeometry(.6, .15, .2, 10), K.mat(SO), x, 1.6, z); K.ring(x, z, 1.55, 0, 1); }
      P.lopp();
      for (const x of [-7, 4]) { K.asi('pink', x, 18.2, 0); }
      const aednik = K.inimene({ x: -11.5, z: 22.4, a: PI, nimi: 'aednik Kalju', pose: 'seisab', jutt: ['ära astu peenrasse', 'see villa on vanem kui su vanaisa', 'sees mängitakse klaverit. õues ma', 'rahvas käib pilti tegemas. lilli ei näe'], look: { top: 0x4a6a3a, hair: 0x9a9a9a, age: 66 } });
      K.tegu({ id: 'purskkaev', x: -15, z: 20.2, r: 1.4, label: 'Viska münt purskkaevu (1 €)', fn: () => { if (!K.G.maksa(1)) return K.G.say(K.G.P, 'soovid on tasulised', 2); K.G.say(K.G.P, 'soovisin raha tagasi', 2.4); if (!K.o.munt) { K.o.munt = 1; K.G.add(20, 'viskasid raha vette'); } } });
      K.tegu({ id: 'lill', x: 5.5, z: 22.1, r: 1.3, label: 'Nopi lill', fn: () => K.G.say(aednik, 'PANE TAGASI', 2.2) });
    },
    kauge(K) { const P = Pliiats(K); kere(K, P, 0); ylemine(P, 0); P.lopp(); },
    sees: {
      salong: { h: 4.4, valgus: { taevas: 0xfff0d8, maa: 0x6a4a34 }, tee(K) {
        const P = Pliiats(K), box = tuba(K, -3, 11.5, 0xd9c79c), G = () => K.G, ytle = (who, s, sec = 2.6) => G().say(who, s, sec);
        K.uks(-.75, 11.4, PI, { to: null, label: 'Mine aeda', w: 2.2 }); box(-1.85, 0, 11.38, .35, 2.8, 11.42, PU);
        K.uks(-.75, -2.9, 0, { to: 'soogisaal', label: 'Mine söögisaali', w: 2.2 }); box(-1.85, 0, -2.92, .35, 2.8, -2.88, PU); K.silt && (() => { const s = K.silt('SÖÖGISAAL', 1.8, .34, { bg: '#4a2a18', fg: '#f0dca0' }); s.position.set(-.75, 3.1, -2.85); K.g.add(s); })();
        box(-7, .01, 1, 2.5, .03, 8, 0x7a2a34); box(-6.6, .03, 1.4, 2.1, .045, 7.6, 0x9a4a44);
        klaver(K, P, -6.5, 4.5); P.lopp();
        const pianist = K.inimene({ x: -5.05, z: 4.5, a: -H2, nimi: 'pianist Aurelia', pose: 'istub', jutt: ['ma mängin ainult aeglasi', 'klaver on häälest ära. nagu sina', 'soovilugu maksab', 'juugendis ei karjuta'], look: { top: 0x3a2030, hair: 0x2a1a10, age: 35 } });
        K.tegu({ id: 'soovilugu', x: -4, z: 6, r: 1.5, label: 'Telli lugu (2 €)', fn: () => { if (!G().maksa(2)) return ytle(pianist, 'tasuta on ainult vaikus'); const n = K.o.lood = (K.o.lood || 0) + 1; G().fx?.('choir'); ytle(pianist, ['üks aeglane valss', 'pärnu rand, klaveril', 'see on see sinu lugu. kahjuks'][(n - 1) % 3]); if (n == 1) G().add(30, 'tellisid klaveriloo'); } });
        K.tegu({ id: 'klim', x: -7.2, z: 6.2, r: 1.2, label: 'Toksi klahve', fn: () => { G().fx?.('boing'); ytle(G().P, 'PLÕNN', 1.6); G().hiljem?.(1.2, () => ytle(pianist, 'näpud eemale')); } });
        box(7.3, 0, 3, 7.85, 1.3, 5.4, 0x9a3a2a); box(7.25, 0, 3.6, 7.3, .8, 4.8, 0x141010); box(7.27, .05, 3.8, 7.29, .4, 4.6, K.mat(0xff8a30, { emissive: 0xd85a10 })); box(7.15, 1.3, 2.8, 7.85, 1.42, 5.6, VA); K.takista(7.1, 0, 2.8, 7.9, 1.5, 5.6);
        K.asi('tugitool', 4.8, 2.6, PI / 3, { col: 0x2f5a4a }); K.asi('tugitool', 4.8, 6, PI * .66, { col: 0x2f5a4a }); K.asi('laud_ymar', 5.2, 4.3, 0); K.asi('lill', 6.8, 10.5, 0); K.asi('lill', -10, 10.5, 0); K.asi('raamaturiiul', -10.6, -.5, H2);
        const krahv = K.inimene({ x: 3.6, z: 9, a: -2.4, nimi: 'uksehoidja Ferdinand', pose: 'seisab', jutt: ['jalad pühitud v', 'siin süüakse kahvliga', 'härrad, mitte joosta', 'mantel võtame ära, mitte taskud'], look: { ...kuub, hair: 0xd8d8d8, age: 63 } });
        K.tegu({ id: 'kummardus', x: 2.8, z: 8.2, r: 1.3, label: 'Tee kummardus', fn: () => { ytle(G().P, 'selg ragises', 2); G().hiljem?.(1.4, () => ytle(krahv, 'peaaegu härrasmees')); } });
        for (const x of [-3.5, 2]) { box(x - .02, 3.9, 4.48, x + .02, 4.4, 4.52, 0x8a6a2a); box(x - .5, 3.75, 4, x + .5, 3.85, 5, K.mat(0xfff0c0, { emissive: 0xc8a860 })); }
        K.valgus(-3.5, 3.4, 4.5, 0xffe2b0, 9, 14); K.valgus(3, 3.4, 4.5, 0xffe2b0, 7, 12);
      } },
      soogisaal: { h: 4.4, valgus: { taevas: 0xffecd0, maa: 0x5a3a2a }, tee(K) {
        const box = tuba(K, -12.6, -3, 0x8f3a3a), G = () => K.G, ytle = (who, s, sec = 2.6) => G().say(who, s, sec);
        K.uks(-.75, -3.1, PI, { to: 'salong', label: 'Mine salongi', w: 2.2 }); box(-1.85, 0, -3.12, .35, 2.8, -3.08, PU);
        box(-6, .72, -9, 2, .78, -7, VA); box(-6.05, .55, -9.05, 2.05, .72, -6.95, 0xe8e2d0); for (const x of [-5.6, 1.6]) for (const z of [-8.7, -7.3]) box(x - .08, 0, z - .08, x + .08, .55, z + .08, PU); K.takista(-6.05, 0, -9.05, 2.05, .85, -6.95);
        for (let i = 0; i < 4; i++) { const x = -5 + i * 2; for (const z of [-8.5, -7.5]) { box(x - .22, .78, z - .22, x + .22, .8, z + .22, 0xffffff); box(x - .1, .8, z - .08, x + .1, .84, z + .08, 0x8a5a34); box(x + .3, .78, z - .04, x + .38, .98, z + .04, 0xc8e4ee); } }
        for (const x of [-4, -2, 0]) { box(x - .05, .78, -8.05, x + .05, 1.1, -7.95, 0xc8a040); box(x - .025, 1.1, -8.025, x + .025, 1.3, -7.975, 0xfff8e0); box(x - .03, 1.3, -8.03, x + .03, 1.4, -7.97, K.mat(0xffc040, { emissive: 0xe89020 })); }
        for (let i = 0; i < 4; i++) { const x = -5 + i * 2; K.asi('tool', x, -9.6, 0, { col: PU }); K.asi('tool', x, -6.4, PI, { col: PU }); }
        const emand = K.inimene({ x: -3, z: -9.6, a: 0, nimi: 'proua Ottilie', pose: 'istub', jutt: ['suppi süüakse endast eemale', 'kus teie lips on', 'meil Peterburis oli kaks kahvlit rohkem', 'see veini nimi on pikem kui õhtu'], look: { top: 0x3a5a7a, hair: 0xc8c0b0, age: 61 } });
        K.inimene({ x: -1, z: -6.4, a: PI, nimi: 'härra Voldemar', pose: 'istub', jutt: ['portsjon on väike aga kallis', 'kolm herne ja üks leht. suurepärane', 'kodus söön pärast kartulit'], look: { ...kuub, hair: 0x5a5a5a, age: 55 } });
        const kelner = K.inimene({ x: 5, z: -9, a: -H2, nimi: 'kelner Anton', pose: 'seisab', jutt: ['täna on part kolmel moel. kõik väikesed', 'šampus on külm, teenindus ka', 'arve toon koos südamerohuga'], look: { ...kuub, hair: 0x3a2a1a, age: 28 } });
        K.tegu({ id: 'ohtusook', x: 4, z: -8, r: 1.4, label: 'Telli õhtusöök (10 €)', fn: () => { if (G().S.hand) return ytle(G().P, 'käed on täis'); if (!G().maksa(10)) return ytle(kelner, 'härra võib vaadata teisi söömas'); G().item.villaroog ||= { n: 'part kolmel moel', sook: 1, joob: 0, make: () => { const g = new T.Group(); World.mesh(new T.CylinderGeometry(.13, .11, .02, 12), K.mat(0xffffff), 0, 0, 0, g); World.mesh(new T.SphereGeometry(.045, 8, 6), K.mat(0x8a5a34), 0, .04, 0, g); return g; } }; G().take('villaroog'); ytle(kelner, 'bon appetit. see on kõik'); if (!K.o.sook) { K.o.sook = 1; G().add(30, 'sõid peenelt'); } } });
        K.tegu({ id: 'sampus', x: 4, z: -10.2, r: 1.2, label: 'Võta šampus (4 €)', fn: () => { if (G().S.hand) return ytle(G().P, 'käed on täis'); if (!G().maksa(4)) return ytle(kelner, 'mullid ei ole tasuta'); G().item.villasampus ||= { n: 'pokaal šampust', joob: 7, make: () => { const g = new T.Group(); World.mesh(new T.CylinderGeometry(.05, .025, .14, 8), K.mat(0xf0d878), 0, .08, 0, g); World.mesh(new T.CylinderGeometry(.008, .008, .09, 5), K.mat(0xc8e4ee), 0, -.04, 0, g); return g; } }; G().take('villasampus'); } });
        K.tegu({ id: 'toost', x: 3.2, z: -6, r: 1.3, label: 'Ütle toost', fn: () => { ytle(G().P, 'TERVISEKS SELLELE KES MAKSAB'); G().hiljem?.(2, () => ytle(emand, 'kui labane. veel üks')); } });
        K.asi('kamin', -10.6, -8, H2); K.asi('kummut', 7.5, -5, -H2); K.asi('lill', 6.8, -12, 0); K.asi('pilt', -4, -12.5, 0, { y: 1.8 }); K.asi('pilt', 2, -12.5, 0, { y: 1.8 });
        K.valgus(-2, 3, -8, 0xffd8a0, 11, 14); K.valgus(5, 3, -5, 0xffe2b0, 5, 9);
      } },
    },
  });
}
