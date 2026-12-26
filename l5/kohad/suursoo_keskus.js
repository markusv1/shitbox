// Emajõe-Suursoo nature centre at Kavastu: the dark timber house with tall windows on its moated island, a footbridge, a boardwalk over the bog and a lookout tower; inside the bog exhibition. Frame: the middle of the house, +z out of the entrance to the north-north-west.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, PUU = 0x8a6a46, TU = 0x54402c, VA = 0xf0ece0, PL = 0x6e5440, KL = 0x41586a, KATUS = 0x4a4e50, RO = 0x6a8a3a, HALL = 0x8a8a84;
  const abid = K => {
    const M = c => K.mat(c), W = () => K.G?.W, maa = (x, z) => W()?.ground ? W().ground(...K.linna(x, z)) - K.g.position.y : 0;
    const pane = (geo, c, x, y, z, ry = 0, rx = 0, rz = 0) => { const m = K.mesh(geo, M(c), x, y, z); m.rotation.set(rx, ry, rz, 'YXZ'); return m; };
    return { M, maa, pane, kast: (c, x, y, z, w, h, d, ry, rx, rz) => pane(new T.BoxGeometry(w, h, d), c, x, y + h / 2, z, ry, rx, rz), sil: (c, x, y, z, r0, r1, h, n = 8) => pane(new T.CylinderGeometry(r1, r0, h, n), c, x, y + h / 2, z), silt: (s, w, h, x, y, z, ry = 0, bg = '#1f5a7a', fg = '#ffffff') => { const m = K.silt(s, w, h, { bg, fg }); m.position.set(x, y, z); m.rotation.y = ry; return m; } };
  };
  const X0 = 139616, Z0 = 112499, AA = 3.63, C = Math.cos(AA), S = Math.sin(AA);
  const L = (X, Z) => [(X - X0) * C - (Z - Z0) * S, (X - X0) * S + (Z - Z0) * C];
  const TORN = L(139664, 112418), TH = 6;
  const maja = (K, A, lahe) => {
    const { kast, M } = A, W = 16.3, D = 6.9, H = 6.4;
    kast(PL, 0, -1, 0, 2 * W, H + 1, 2 * D);
    for (const s of [-1, 1]) { K.mesh(new T.BoxGeometry(2 * W + 1, .18, 8), M(KATUS), 0, H + 1.7, s * 3.55).rotation.x = s * .44; const g = new T.BufferGeometry(), x = s * W; g.setAttribute('position', new T.Float32BufferAttribute(s > 0 ? [x, H, D, x, H, -D, x, H + 3.2, 0] : [x, H, -D, x, H, D, x, H + 3.2, 0], 3)); g.computeVertexNormals(); K.mesh(g, M(PL)); }
    if (!lahe) return;
    for (let x = -15; x <= 15.1; x += 2.5) for (const s of [-1, 1]) { const z = s * (D + .02); for (const [y, h] of [[.6, 2.2], [3.6, 1.9]]) { if (s > 0 && Math.abs(x) < 3 && y < 3) continue; kast(VA, x, y - .08, z, 1.54, h + .16, .04); kast(KL, x, y, z + s * .03, 1.38, h, .02); kast(VA, x, y, z + s * .05, .06, h, .02); } }
    for (let x = -W; x <= W + .1; x += .815) for (const s of [-1, 1]) kast(0x5a4332, x, 0, s * (D + .06), .07, H, .03);
    for (const s of [-1, 1]) for (const z of [-3.4, 0, 3.4]) { kast(VA, s * (W + .02), 1.02, z, .04, 2.06, 1.54); kast(KL, s * (W + .05), 1.1, z, .02, 1.9, 1.38); }
  };
  const torn = (K, A, x, z, g, lahe) => {
    const { kast } = A, h = g + TH;
    for (const a of [-1.8, 1.8]) for (const b of [-1.8, 1.8]) { kast(TU, x + a, g - 2.5, z + b, .22, TH + 5.3, .22); if (lahe) K.takista(x + a - .12, g - 2, z + b - .12, x + a + .12, h + 2.6, z + b + .12); }
    kast(PUU, x, h - .14, z, 4, .14, 4); kast(KATUS, x, h + 2.75, z, 4.8, .14, 4.8); kast(KATUS, x, h + 2.89, z, 2.6, .5, 2.6);
  };
  Koht({
    id: 'suursoo_keskus', nimi: 'Suursoo looduskeskus', x: X0, z: Z0, a: AA, r: 110, kaugus: 450, etak: [341295], takso: [139601, 112436, 1.8],
    kauge(K) { const A = abid(K); maja(K, A); torn(K, A, TORN[0], TORN[1], K.G?.W?.ground ? K.G.W.ground(139664, 112418) - K.g.position.y : -2); },
    valis(K) {
      const A = abid(K), { kast, sil, pane, silt, maa, M } = A, G = () => K.G, o = K.o, W = K.G?.W;
      const utle = (t, k) => G().say(k || G().P, t, 2.6), punkt = (k, p, t) => { if (!o[k]) { o[k] = 1; G().add(p, t); } };
      maja(K, A, 1); K.takista(-16.3, -2, -6.9, 16.3, 10, 6.9);
      kast(VA, 0, -.05, 6.93, 2.7, 2.6, .06); for (const x of [-.55, .55]) { kast(TU, x, 0, 6.98, 1.05, 2.4, .05); kast(KL, x, 1.1, 7.01, .7, 1, .02); kast(VA, x * .25, 1, 7.03, .05, .25, .05); }
      kast(KATUS, 0, 2.75, 7.9, 4.2, .14, 2.2, 0, .18); for (const x of [-1.9, 1.9]) { kast(PUU, x, -.3, 8.8, .16, 3, .16); K.ring(x, 8.8, .12, -.5, 2.8); }
      silt('EMAJÕE-SUURSOO\nlooduskeskus', 3.6, .9, 0, 3.5, 6.98, 0, '#3a4a2a', '#f0ece0'); K.uks(0, 7.05, 0, { to: 'saal', label: 'Mine sisse' });
      const riba = (a, b, wi, ya, yb, piire = 1) => { const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz), ux = dx / l, uz = dz / l, ry = Math.atan2(ux, uz), n = Math.ceil(l / .55);
        for (let i = 0; i < n; i++) { const t = (i + .5) / n; kast(i % 2 ? PUU : 0x7c5e3e, a[0] + dx * t, ya + (yb - ya) * t - .09, a[1] + dz * t, wi, .09, l / n - .03, ry); }
        if (piire) for (let i = 0; i <= Math.ceil(l / 2.5); i++) { const t = i / Math.ceil(l / 2.5); for (const s of [-1, 1]) sil(TU, a[0] + dx * t + uz * s * wi / 2, ya + (yb - ya) * t - 1.8, a[1] + dz * t - ux * s * wi / 2, .07, .07, 2.3, 6); }
        K.pind(Math.min(a[0], b[0]) - wi, Math.min(a[1], b[1]) - wi, Math.max(a[0], b[0]) + wi, Math.max(a[1], b[1]) + wi, (x, z) => { const s = (x - a[0]) * ux + (z - a[1]) * uz, q = Math.abs((x - a[0]) * uz - (z - a[1]) * ux); return s < -.3 || s > l + .3 || q > wi / 2 ? -1e9 : ya + (yb - ya) * Math.max(0, Math.min(1, s / l)); }); };
      const vesi = (X, Z) => { const q = W?.tile?.(X, Z), w = q?.osad?.meri?.tase ? q.osad.meri.tase(X - q.x, Z - q.z) : W?.vesi?.(X, Z); return w == null ? -9 : w - K.g.position.y; };
      { const a = L(139604, 112442), b = L(139604, 112477), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], ym = Math.max(vesi(139604, 112465) + .55, maa(a[0], a[1]) - .3, maa(b[0], b[1]) - .3); riba(a, m, 2.2, maa(a[0], a[1]) + .05, ym); riba(m, b, 2.2, ym, maa(b[0], b[1]) + .05); }
      const g = maa(TORN[0], TORN[1]), h = g + TH, tx = TORN[0], tz = TORN[1];
      const c = L(139607, 112423), d = L(139622, 112418), e = L(139644, 112418), by = maa(e[0], e[1]) + .45;
      riba(c, d, 1.8, maa(c[0], c[1]) + .05, maa(d[0], d[1]) + .12, 0); riba(d, e, 1.8, maa(d[0], d[1]) + .12, by);
      const f = L(139651, 112418); riba(e, f, 1.8, by, g + .15);
      torn(K, A, tx, tz, g, 1);
      { const u = [f[0] - tx, f[1] - tz], l = Math.hypot(...u), ux = u[0] / l, uz = u[1] / l, a = [tx + ux * (l - .2), tz + uz * (l - .2)], b = [tx + ux * 1.7, tz + uz * 1.7]; riba(a, b, 1.6, g + .15, h, 0);
        const ry = Math.atan2(ux, uz), pikk = Math.hypot(l - 1.9, TH - .15); for (const s of [-1, 1]) { kast(VA, (a[0] + b[0]) / 2 + uz * s * .82, (g + .15 + h) / 2 + .95, (a[1] + b[1]) / 2 - ux * s * .82, .07, .07, pikk, ry, Math.atan2(TH - .15, l - 1.9)); for (let i = 0; i <= 6; i++) { const t = i / 6, X = a[0] + (b[0] - a[0]) * t + uz * s * .82, Z = a[1] + (b[1] - a[1]) * t - ux * s * .82, Y = g + .15 + (h - g - .15) * t; kast(TU, X, Y - .3, Z, .08, 1.3, .08); K.takista(X - .1, Y - .3, Z - .1, X + .1, Y + 1, Z + .1); } }
        K.pind(tx - 2, tz - 2, tx + 2, tz + 2, h);
        for (const [nx, nz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) for (let k = -1.8; k <= 1.81; k += .3) { const X = tx + (nx ? nx * 1.95 : k), Z = tz + (nz ? nz * 1.95 : k); if ((X - tx) * ux + (Z - tz) * uz > 1.2 && Math.abs((X - tx) * uz - (Z - tz) * ux) < 1.05) continue; kast(VA, X, h + 1, Z, nx ? .08 : .32, .08, nz ? .08 : .32); kast(TU, X, h, Z, .06, 1, .06); K.takista(X - .16, h - .2, Z - .16, X + .16, h + 1.1, Z + .16); }
        K.tegu({ id: 'torn', x: tx - ux * .4, z: tz - uz * .4, y: h, r: 2.4, label: 'Vaata üle soo', fn: () => { utle(K.pick(['jõgi, soo, jõgi, soo', 'seal on põder. või kuusk', 'telefonil pole levi. ilus'])); punkt('torn', 100, 'ronisid Suursoo vaatetorni'); } });
        K.tegu({ id: 'hoika', x: tx, z: tz, y: h, r: 1.2, label: 'Hõika kaja', fn: () => { utle('ÕLUUU'); G().hiljem(1.6, () => utle('...luuu. keegi ei tule')); punkt('kaja', 30, 'hõikasid üle Suursoo'); } }); }
      for (let i = 0; i < 160; i++) { const X = 139628 + (i * 37 % 61), Z = 112396 + (i * 53 % 43); if (Math.abs(Z - 112418) < 3.5) continue; const [x, z] = L(X, Z), y = maa(x, z); if (y > -1.2) continue; for (let j = 0; j < 4; j++) kast(j % 2 ? 0xb0a060 : RO, x + j * .12 - .2, y, z + (j % 3) * .11, .04, .8 + (i + j) % 4 * .2, .04, 0, (j - 1.5) * .12, (i % 3 - 1) * .1); }
      { const x = 7, z = 9.5, y = maa(x, z); for (const q of [-.9, .9]) kast(TU, x + q, y - .2, z, .1, 2, .1); silt('ÕPPERADA 3 km\nlauad on libedad', 2, .9, x, y + 1.35, z + .06, 0, '#f0e6cc', '#3a2010'); K.takista(x - .95, y - .5, z - .1, x + .95, y + 1.9, z + .1); K.tegu({ id: 'rada', x, z: z + 1.2, y, r: 1.4, label: 'Loe rajakaarti', fn: () => { utle(K.pick(['sina oled siin. selge', 'laudtee, siis märg, siis laudtee', 'kolm kilomeetrit. jalgsi v'])); punkt('rada', 20, 'uurisid õpperada'); } }); }
      { const x = -8, z = 10, y = maa(x, z); K.asi('rongipink', x, z, 0, { y, w: 2.2 }); K.iste(x, z, 0, { h: .45, y }); }
    },
    sees: {
      saal: { h: 3.2, tee(K) {
        const A = abid(K), { kast, sil, pane, silt, M } = A, G = () => K.G, o = K.o;
        const utle = (t, k) => G().say(k || G().P, t, 2.6), punkt = (k, p, t) => { if (!o[k]) { o[k] = 1; G().add(p, t); } }, tegu = (id, x, z, label, fn) => K.tegu({ id, x, z, r: 1.4, label, fn });
        for (let i = 0; i < 24; i++) kast(i % 2 ? PUU : 0x96744e, -7.67 + i * .667, -.1, .9, .65, .1, 12); K.pind(-8, -5, 8, 6.9, 0);
        for (const [a, b, c, d] of [[-8, -5, 8, -5], [8, -5, 8, 6.9], [8, 6.9, -8, 6.9], [-8, 6.9, -8, -5]]) K.sein(a, b, c, d, { h: 3.2, t: .16, m: M(0xc8b08a) });
        kast(0xd8d0bc, 0, 3.2, .9, 16.2, .08, 12); kast(TU, 0, 0, 6.8, 1.4, 2.3, .06); kast(KL, 0, 1.1, 6.76, .9, 1, .02); K.uks(0, 6.8, PI, { to: null, label: 'Mine välja' });
        for (const [x, z, ry] of [[-7.89, -1, H2], [-7.89, 3.5, H2], [7.89, -1, H2], [7.89, 3.5, H2], [-4.5, 6.79, 0], [4.5, 6.79, 0]]) { kast(VA, x, .7, z, 1.6, 1.9, .03, ry); kast(0x9ac4d8, x, .78, z, 1.45, 1.74, .05, ry); kast(VA, x, .78, z, .06, 1.74, .07, ry); }
        { const x = -5.5, z = -3.6; kast(0x3a5a6a, x, 0, z, 3.6, .5, 2); kast(RO, x, .5, z, 3.4, .12, 1.8); for (let i = 0; i < 22; i++) kast(0xb0a060, x - 1.5 + (i % 8) * .42, .6, z - .7 + (i % 3) * .6, .03, .5 + i % 4 * .1, .03); sil(0x6a4a30, x + .4, .62, z, .28, .24, .55); pane(new T.SphereGeometry(.2, 8, 6), 0x6a4a30, x + .4, 1.3, z + .08); kast(0x2a1a10, x + .4, .63, z - .45, .26, .06, .55); for (const q of [-.07, .07]) { kast(0x111111, x + .4 + q, 1.34, z + .26, .04, .04, .03); kast(0xf0a030, x + .4 + q * .4, 1.2, z + .27, .045, .09, .02); }
          K.takista(x - 1.8, 0, z - 1, x + 1.8, 1.5, z + 1); silt('KOBRAS\ninsener, palgata', 1.5, .55, x, 1.9, -4.9, 0, '#3a4a2a'); tegu('kobras', x, z + 1.8, 'Silita kobrast', () => { utle(K.pick(['karvane nagu Torja selg', 'ta vaatab mu puidust jalga', 'silt ütles ära näpi. hilja'])); punkt('kobras', 30, 'silitasid topiskobrast'); }); }
        { const x = 1.5, z = -4.75; kast(TU, x, 1.7, z, .9, 1, .12); kast(0x4a3424, x, 1.9, z + .25, .5, .6, .5); kast(0x3a281c, x, 1.75, z + .62, .34, .36, .45, 0, .2); for (const s of [-1, 1]) { kast(0xc8b080, x + s * .65, 2.45, z + .2, .9, .42, .07, 0, 0, s * .25); for (let i = 0; i < 4; i++) kast(0xc8b080, x + s * (.35 + i * .24), 2.78 + i * .06, z + .2, .07, .3, .07, 0, 0, -s * .15); }
          tegu('podra', x, z + 1.3, 'Tervita põtra', () => { utle(K.pick(['tere. ta ei vasta', 'sarvedele saaks jope riputada', 'vaatab nagu kuri uksehoidja'])); punkt('podra', 20, 'tervitasid põdrapead'); }); }
        { const x = 6.6, z = -3.4; kast(TU, x, 0, z, 1.2, .8, 2.6); K.mesh(new T.BoxGeometry(1.1, .8, 2.5), K.mat(0x70b0c0, { transparent: true, opacity: .35, depthWrite: false }), x, 1.22, z); kast(TU, x, 1.64, z, 1.2, .08, 2.6); kast(0xc8b070, x, .8, z, 1.08, .08, 2.48); K.takista(x - .6, 0, z - 1.3, x + .6, 1.7, z + 1.3);
          const kalad = [0, 1, 2].map(i => { const m = new T.Mesh(new T.ConeGeometry(.09, .4, 5), M([0x8a9a5a, 0xc8a040, 0xb0b8c0][i])); m.rotation.x = H2; K.g.add(m); K.lahti(m); return m; }); K.tick((dt, t) => kalad.forEach((m, i) => { const q = t * (.5 + i * .17) + i * 2; m.position.set(x - .2 + i * .2, 1.05 + i * .2, z + Math.sin(q) * .95); m.rotation.x = Math.cos(q) > 0 ? H2 : -H2; }));
          tegu('akva', x - 1.3, z, 'Koputa klaasile', () => { utle(K.pick(['haug ei pilgutanud', 'latikas pööras selja', 'klaasile mitte koputada. koputasin'])); punkt('akva', 20, 'vaatasid Emajõe kalu'); }); }
        { const x = -3, z = 1.4; kast(PUU, x, .8, z, 2.4, .1, 1.5); for (const q of [-1.1, 1.1]) for (const r of [-.65, .65]) kast(TU, x + q, 0, z + r, .1, .8, .1); kast(0x8aa860, x, .9, z, 2.2, .02, 1.3); for (let i = 0; i < 16; i++) kast(0x4a80a8, x - 1 + i * .135, .92, z + Math.sin(i * .7) * .3, .16, .012, .14); for (let i = 0; i < 14; i++) pane(new T.ConeGeometry(.07, .18, 5), 0x3a6a3a, x - .9 + (i * 7 % 18) * .1, 1, z + (i % 2 ? .48 : -.46)); K.takista(x - 1.2, 0, z - .75, x + 1.2, .95, z + .75);
          tegu('makett', x, z + 1.4, 'Uuri maketti', () => { utle(K.pick(['Emajõgi käib siit läbi', 'kolm kraavi, sada sääske', 'sinised kohad on märjad. kõik'])); punkt('makett', 20, 'uurisid soo maketti'); }); }
        { const x = 3.4, z = 2.2; kast(PUU, x, .74, z, 1.2, .08, .9); for (const q of [-.5, .5]) for (const r of [-.35, .35]) kast(TU, x + q, 0, z + r, .08, .74, .08); sil(HALL, x - .25, .82, z, .12, .12, .06); sil(0x222226, x - .25, .88, z, .04, .04, .3); kast(0x222226, x - .25, 1.16, z + .04, .08, .14, .16, 0, .5); for (let i = 0; i < 5; i++) sil(i % 2 ? 0xc8a040 : RO, x + .1 + i * .11, .82, z + .1, .03, .03, .14, 6); K.takista(x - .6, 0, z - .45, x + .6, .9, z + .45);
          tegu('mikro', x, z + 1.1, 'Vaata mikroskoopi', () => { utle(K.pick(['elukas vehkis vastu', 'soovees on rohkem rahvast kui baaris', 'seda ma täna jõin v'])); punkt('mikro', 40, 'vaatasid soovett mikroskoobis'); }); }
        { const x = -6.8, z = 4; kast(TU, x, 0, z, 1, .9, 2); sil(0xb0b4b8, x, .9, z - .4, .17, .15, .38); for (let i = 0; i < 4; i++) sil(VA, x + .1, .9, z + .1 + i * .2, .055, .065, .11); K.takista(x - .5, 0, z - 1, x + .5, 1, z + 1);
          tegu('tee', x + 1.2, z, 'Joo sootaimeteed', () => { G().fx?.('gulp'); utle(K.pick(['pohlalehed. terviseks', 'maitseb nagu sammal, hea', 'uni tuleb peale'])); punkt('tee', 40, 'jõid sootaimeteed'); }); }
        K.asi('pink', 5.8, 5.6, PI, {}); K.iste(5.8, 5.6, PI, { h: .45 });
        silt('SOOS PÜSI RAJAL\nraba ei anna tagasi', 2.6, .8, -3, 2.3, -4.9, 0, '#f0e6cc', '#3a2010');
        K.inimene({ x: 1, z: -.6, a: 0, nimi: 'looduse giid Kadri', pose: 'seisab', jutt: ['tere tulemast deltasse', 'kevadel on siin kõik vee all', 'torni saab mööda laudteed', 'koprale pai tegemine on keelatud. ametlikult'], look: { top: 0x3a5a3a, hair: 0x7a4a2a, age: 34, female: 1 } });
        K.valgus(-4, 2.9, -1, 0xfff0d8, 8, 11); K.valgus(4, 2.9, -1, 0xfff0d8, 8, 11); K.valgus(0, 2.9, 4, 0xfff0d8, 7, 10);
      } }
    }, tapp: []
  });
}
