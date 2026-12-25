// Paide kõrts "Kreisi Trehter": the L-shaped two-floor art nouveau house of 1917 on Rüütli street, ochre with white windows and steep roofs; inside a pub with a bar, seljanka, kali, darts and a regular. Frame: the middle of the south wing, +z out to the street, +x east.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const abi = (K, SILT) => {
    const G = () => K.G, W = K.G?.W;
    const maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
    const box = (c, x0, y0, z0, x1, y1, z1, so = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), so);
    const cyl = (c, x, y, z, r0, r1, h, n = 10, rx = 0, rz = 0) => { const m = K.mesh(new T.CylinderGeometry(r1, r0, h, n), K.mat(c), x, y + h / 2, z); m.rotation.set(rx, 0, rz); return m; };
    const kera = (c, x, y, z, r, sx = 1, sy = 1, sz = 1) => K.mesh(new T.SphereGeometry(r, 7, 5).scale(sx, sy, sz), K.mat(c), x, y, z);
    const say = (t, o, s = 2.4) => G().say(o || G().P, t, s);
    const punkt = (k, n, t) => { if (!K.o[k]) { K.o[k] = 1; G().add(n, t); } };
    const loe = k => K.o[k] = (K.o[k] || 0) + 1;
    const jutt = (id, x, z, label, l, q = {}) => K.tegu({ id, x, z, y: q.y || 0, r: q.r || 1.3, label, fn: () => { const n = loe('n_' + id); say(l[(n - 1) % l.length], q.kes); q.tee?.(n); } });
    const heli = (n, v = .8) => G().varu?.helid?.mangi(n, G().P?.p?.x, G().P?.p?.z, v);
    // one sheet for all the signs of the place: eight rows of [text, background, letters]
    let pilt;
    const silt = (i, w, h, x, y, z, a = 0) => {
      pilt ||= K.tex(512, 512, g => SILT.forEach(([t, bg, fg], k) => { g.fillStyle = bg; g.fillRect(0, k * 64, 512, 64); g.fillStyle = fg; g.font = 'bold 40px Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, 256, k * 64 + 34, 490); }));
      const q = new T.PlaneGeometry(w, h), uv = q.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setY(k, (uv.getY(k) * 64 + 448 - i * 64) / 512);
      const m = K.mesh(q, pilt, x, y, z); m.rotation.y = a; return m;
    };
    // a window on a wall that looks at a: frame, pane, the cross
    const aken = (x, y, z, a, w = 1.1, h = 1.4, raam = 0xf0ece0, klaas = 0x2a3a48) => { const s = Math.sin(a), c = Math.cos(a), q = (col, wd, hh, d) => { const m = K.mesh(new T.BoxGeometry(wd, hh, .04), K.mat(col), x + s * d, y, z + c * d); m.rotation.y = a; }; q(raam, w + .18, h + .18, .02); q(klaas, w, h, .05); q(raam, .07, h, .08); q(raam, w, .06, .08); };
    const tahud = (col, p) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals(); return K.mesh(g, K.mat(col)); };
    // a pitched roof over a rectangle; pikuti: the ridge runs along x, else along z; kelp: how far the ends lean in
    const katus = (x0, z0, x1, z1, y, rh, col, gcol, pikuti = true, kelp = 0, e = .45) => {
      const u0 = pikuti ? x0 : z0, u1 = pikuti ? x1 : z1, v0 = pikuti ? z0 : x0, v1 = pikuti ? z1 : x1, m = (v0 + v1) / 2;
      const P = (u, yy, v) => pikuti ? [u, yy, v] : [v, yy, u], tri = (l, a, b, c) => pikuti ? l.push(...a, ...b, ...c) : l.push(...a, ...c, ...b);
      const A = P(u0 - .2, y, v0 - e), B = P(u1 + .2, y, v0 - e), C = P(u1 + .2, y, v1 + e), D = P(u0 - .2, y, v1 + e), R = P(u0 - .2 + kelp, y + rh, m), S = P(u1 + .2 - kelp, y + rh, m), l = [], g = [];
      tri(l, D, C, S); tri(l, D, S, R); tri(l, B, A, R); tri(l, B, R, S); tri(kelp ? l : g, A, D, R); tri(kelp ? l : g, C, B, S); tahud(col, l); if (g.length) tahud(gcol, g);
      for (const v of [v0 - e, v1 + e]) { const a = P(u0 - .2, y - .12, v - .06), b = P(u1 + .2, y + .02, v + .06); box(0x3a302a, Math.min(a[0], b[0]), a[1], Math.min(a[2], b[2]), Math.max(a[0], b[0]), b[1], Math.max(a[2], b[2])); }
    };
    // a room: floor, ceiling, four walls
    const tuba = (x0, z0, x1, z1, h, sein, porand, lagi = 0xece6d8) => { box(porand, x0 - .1, -.2, z0 - .1, x1 + .1, 0, z1 + .1); box(lagi, x0 - .1, h, z0 - .1, x1 + .1, h + .1, z1 + .1); const m = K.mat(sein); for (const [a, b, c, d] of [[x0, z0, x1, z0], [x1, z0, x1, z1], [x1, z1, x0, z1], [x0, z1, x0, z0]]) K.sein(a, b, c, d, { h, t: .2, m }); K.pind(x0, z0, x1, z1, 0); };
    // a shut door drawn on a wall that looks at a
    const uks2 = (x, z, a, w = 1.1, h = 2.2, col = 0x6a4a2a, y = 0) => { const s = Math.sin(a), c = Math.cos(a), q = (cl, wd, hh, dd, u, yy, d) => { const m = K.mesh(new T.BoxGeometry(wd, hh, dd), K.mat(cl), x + u * c + s * d, y + yy, z - u * s + c * d); m.rotation.y = a; }; q(0xe8e0cc, w + .24, h + .12, .06, 0, (h + .12) / 2, .02); q(col, w, h, .06, 0, h / 2, .05); q(0x2a1c10, .04, h, .02, 0, h / 2, .09); q(0xc8a040, .08, .08, .08, .12, 1.05, .1); };
    return { G, W, maa, box, cyl, kera, say, punkt, loe, jutt, heli, silt, aken, tahud, katus, tuba, uks2 };
  };
  const OK = 0xd2a860, VA = 0xf0ead8, PA = 0x8a867c, KA = 0x7a3228, TU = 0x2a1c14, PU = 0x8a5a30, RO = 0x2f5a3a;
  const SILT = [['KREISI TREHTER', '#1c3a2a', '#f0d890'], ['SELJANKA · KALI · ÕLU', '#f0e6c8', '#4a2a18'], ['VETS', '#f0ead0', '#2a1a10'], ['ARVE ON PÜHA', '#3a2418', '#f0dca0']];
  function valis(K) {
    const { G, maa, box, cyl, say, punkt, jutt, silt, aken, katus, uks2 } = abi(K, SILT), H = 6.8;
    // the two wings
    for (const [x0, z0, x1, z1] of [[-18.4, -6.6, 18.1, 7], [-18.4, -26, -5.6, -6.6]]) { box(OK, x0, -2, z0, x1, H, z1, true); box(PA, x0 - .08, -2, z0 - .08, x1 + .08, .7, z1 + .08); box(VA, x0 - .12, 3.45, z0 - .12, x1 + .12, 3.65, z1 + .12); box(VA, x0 - .2, H - .25, z0 - .2, x1 + .2, H, z1 + .2); }
    katus(-18.4, -6.6, 18.1, 7, H, 3.8, KA, OK, true); katus(-18.4, -26, -5.6, -.2, H, 3.6, KA, OK, false);
    for (const y of [2.1, 5.1]) {
      for (const x of [-15.5, -12, -8.5, -5, -1.5, 5.5, 9, 12.5, 15.8]) if (y > 3 || Math.abs(x - 9) > 1) aken(x, y, 7, 0, 1.2, 1.7);
      for (const x of [-1.5, 3, 7.5, 12, 16]) aken(x, y, -6.6, PI, 1.1, 1.6);
      for (const z of [-22.5, -18, -13.5, -9, -3, 3]) aken(-18.4, y, z, -H2, 1.1, 1.6);
      for (const z of [-22.5, -18, -13.5, -9.5]) aken(-5.6, y, z, H2, 1.1, 1.6);
      for (const z of [-3, 3]) aken(18.1, y, z, H2, 1.1, 1.6);
      for (const x of [-15, -9]) aken(x, y, -26, PI, 1.1, 1.6);
    }
    aken(2, 5.1, 7, 0, 1.6, 1.9);
    // the small gable over the door, chimneys
    box(OK, -.4, H, 6.2, 4.4, H + 1.7, 7.05); katus(-.4, 4.4, 4.4, 7.05, H + 1.7, 1.3, KA, OK, false, 0, .25); aken(2, H + .9, 7.05, 0, .8, .8);
    for (const [x, z] of [[-10, .2], [9, .2], [-12, -16]]) { box(0x9a5a44, x, H + 2, z - .35, x + .7, H + 4.6, z + .35); box(TU, x - .05, H + 4.6, z - .4, x + .75, H + 4.75, z + .4); }
    const h = maa(2, 8);
    uks2(2, 7, 0, 1.7, 2.6, RO, h); box(PA, .6, h - .5, 7, 3.4, h + .1, 7.9);
    box(RO, .5, h + 2.95, 7, 3.5, h + 3.1, 8.4); silt(0, 5.6, .7, 2, h + 3.55, 7.16); silt(1, 3.6, .45, 8.8, h + 1.9, 7.14);
    for (const x of [.4, 3.6]) { cyl(TU, x, h + 2.2, 7.25, .03, .03, .5, 4); box(0xffd880, x - .12, h + 1.9, 7.14, x + .12, h + 2.3, 7.38); }
    // barrel table and a bench by the wall
    { const x = -3.2, z = 9, y = maa(x, z); cyl(PU, x, y - .1, z, .42, .36, 1.15, 10); for (const u of [.2, .8]) cyl(TU, x, y + u, z, .44, .44, .06, 10); cyl(0xc8902a, x + .1, y + 1.05, z, .07, .08, .18, 8); K.ring(x, z, .45, y - .2, y + 1.1); }
    { const x = 6.5, z = 8, y = maa(x, z); box(PU, x - 1.1, y + .42, z - .22, x + 1.1, y + .5, z + .22); for (const u of [-1, .9]) box(TU, x + u, y - .3, z - .18, x + u + .1, y + .42, z + .18); K.takista(x - 1.1, y - .3, z - .24, x + 1.1, y + .46, z + .24); K.iste(x, z, 0, { h: .5, y }); }
    K.inimene({ x: -1.6, z: 9.2, y: maa(-1.6, 9.2), a: -.9, nimi: 'suitsunurga Sass', pose: 'seisab', jutt: ['tulin ainult suppi sööma. teisipäeval', 'trehter on nimes, mitte käes', 'sees on soojem kui kodus', 'väljakul räägitakse, siin juuakse'], look: { top: 0x3a4a5a, hair: 0x9a9a9a, age: 61 } });
    K.uks(2, 7.1, 0, { to: 'korts', label: 'Astu kõrtsi', w: 1.6, y: h });
  }
  function korts(K) {
    const { G, box, cyl, say, punkt, loe, jutt, heli, silt, aken, tuba, uks2 } = abi(K, SILT);
    tuba(-6, -5, 8, 6.4, 3.2, 0xc8a46a, 0x6a4a30, 0x5a3c26);
    box(PU, -5.9, 0, -4.9, 7.9, 1.1, -4.86); box(PU, -5.9, 0, -4.9, -5.86, 1.1, 6.3); box(PU, 7.86, 0, -4.9, 7.9, 1.1, 6.3);
    for (const x of [-2.5, 0, 2.5]) box(0x3a2416, x - .12, 3, -5, x + .12, 3.2, 6.4);
    uks2(2, 6.3, PI, 1.5, 2.4, RO); K.uks(2, 6.25, PI, { to: null, label: 'Mine välja', w: 1.5 });
    for (const x of [-3.4, 5.6]) aken(x, 1.8, 6.3, PI, 1.6, 1.4, VA, 0xa8c8e0);
    // the bar
    K.asi('baarilett', 0, -3, 0, { w: 5 }); K.asi('pudeliriiul', -1, -4.7, 0, { w: 3 }); K.asi('olletapp', .6, -3, 0, { y: 1.08, n: 3, kova: false });
    K.kobar('baaripukk', [[-1.8, -2.2, PI], [-.6, -2.2, PI], [1.8, -2.2, PI]]); silt(3, 1.8, .26, 1.8, 2.5, -4.86); silt(1, 3, .38, -1, 2.75, -4.86);
    const pidaja = K.inimene({ x: -.4, z: -3.85, a: 0, nimi: 'kõrtsmik Raivo', jutt: ['seljanka on eilne, seega parem', 'kali on lastele ja autojuhtidele', 'võlgu saab, kui võlgu tagasi tood', 'Paides on kõik kesklinnas, ka pohmell'], look: { top: 0x2a2a2e, hair: 0x6a3a1a, age: 46 } });
    for (const [id, x, label, hind, utle, p, t] of [['seljanka', -2, 'Söö seljankat (3 €)', 3, ['sidrun ja hapukoor. TÕSI', 'vorsti on rohkem kui vett', 'elu tuli tagasi'], 60, 'sõid Paide seljankat'], ['kali', -.2, 'Joo kalja (1 €)', 1, ['ahh. kaine ja uhke', 'maitseb nagu suvi', 'krooks. vabandust'], 30, 'jõid kalja'], ['olu', 1.6, 'Joo õlut (2 €)', 2, ['vaht jäi ninale', 'see käis ruttu', 'veel üks ja koju. nali'], 40, 'jõid kõrtsis õlut']])
      K.tegu({ id, x, z: -1.7, r: .9, label, fn: () => { const g = G(); if (!g.maksa?.(hind)) return say('raha enne, siis lusikas', pidaja); g.fx?.('gulp'); if (id == 'olu' && g.S) g.S.drunk = Math.min(100, (g.S.drunk || 0) + 12); if (id != 'seljanka') heli('klirin'); say(K.pick(utle)); punkt(id, p, t); } });
    // tables
    for (const [x, z] of [[-3.6, .8], [-3.6, 4], [1.2, 2.2]]) { K.asi('laud_baar', x, z, 0, {}); K.asi('tool', x - .95, z, H2, {}); K.asi('tool', x + .95, z, -H2, {}); K.iste(x - .95, z, H2, { h: .46 }); K.iste(x + .95, z, -H2, { h: .46 }); cyl(0xc8902a, x + .12, .78, z, .05, .06, .16, 8); }
    const taat = K.inimene({ x: -2.65, z: .8, a: -H2, y: 0, pose: 'istub', nimi: 'püsiklient Arvi', jutt: ['see on minu koht. olid kunagi ka', 'noolt viskan ainult kainelt, ehk mitte', 'torni otsa ronisin. liftiga', 'arvamusfestivalil arvasin, et veel üks'], look: { top: 0x6a5a3a, hair: 0xd8d8d8, age: 70 } });
    // darts and the music box
    K.asi('noolelaud', 7.8, -1, -H2, { y: 0, kova: false });
    jutt('nool', 6, -1, 'Viska noolt', ['seina', 'kakskümmend. kogemata', 'Arvi müts sai pihta', 'täpselt keskele. keegi ei näinud'], { tee: n => n == 2 && punkt('nool', 50, 'viskasid noolt pihta') });
    K.asi('jukebox', 7.2, 3.6, -H2, {});
    K.tegu({ id: 'muss', x: 6, z: 3.6, r: 1.1, label: 'Pane muusika', fn: () => { heli('orel', .5); say(K.pick(['see lugu jälle', 'UMPA UMPA', 'mu isa nuttis selle peale'])); if (loe('muss') == 1) G().add(30, 'panid kõrtsis loo käima'); } });
    silt(2, .9, .2, -5.86, 2.3, -2.2, H2); uks2(-5.9, -2.2, H2, .9, 2.1, 0x8a6a4a);
    jutt('vets', -4.9, -2.2, 'Koputa vetsu', ['HÕIVATUD', 'seest kostab norskamist', 'paber on otsas, ära tulegi']);
    K.valgus(-2, 2.7, -2, 0xffd8a0, 8, 10); K.valgus(2.5, 2.7, 2.5, 0xffd8a0, 8, 10);
  }
  Koht({
    id: 'paide_kortsi', nimi: 'Kreisi Trehter', x: 48655, z: 59335, a: .117, r: 34, kaugus: 300, etak: [257159], takso: [48662, 59349, 0],
    valis, sees: { korts: { h: 3.2, tee: korts } }, tapp: []
  });
}
