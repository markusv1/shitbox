// Paide muusika- ja teatrimaja: the big house of the 1980s on Pärnu street, pale dolomite with tall windows, coloured glass by the entrance and the high stage tower; inside the foyer with the cloakroom and the hall with a stage to step onto. Frame: the middle of the plot, +z south (the entrance), +x east.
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
  const KI = 0xd9d0bc, KI2 = 0xc4b8a0, TU = 0x3a2c22, PA = 0x8a847a, KL = 0x26343e, PU = 0x9a6a3c, PN = 0x8a1e28, VA = 0xf0ece0;
  const KLAAS = [0xc83a30, 0xe8a020, 0x2a6ab0, 0x3a8a5a, 0xd86a20, 0x7a4a90];
  const SILT = [['MUUSIKA- JA TEATRIMAJA', '#3a2c22', '#f0e6c8'], ['ETENDUS: KURGI SURM', '#f0e6c8', '#8a1e28'], ['GARDEROOB', '#3a2416', '#f0dca0'], ['SAAL', '#3a2416', '#f0dca0'], ['VAIKUST! PROOV', '#c8282a', '#ffffff'], ['PILETID OTSAS', '#f0d030', '#2a1a10']];
  // a field of coloured glass on a wall that looks south
  const vitraaz = (K, box, x0, y0, z, nx, ny, w, h) => { box(TU, x0 - .1, y0 - .1, z, x0 + nx * w + .1, y0 + ny * h + .1, z + .05); for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) box(KLAAS[(i * 3 + j * 5 + i * j) % 6], x0 + i * w + .04, y0 + j * h + .04, z + .04, x0 + (i + 1) * w - .04, y0 + (j + 1) * h - .04, z + .08); };
  function valis(K) {
    const { G, maa, box, cyl, say, punkt, jutt, silt, aken, uks2 } = abi(K, SILT);
    const plokk = (x0, z0, x1, z1, h) => { box(KI, x0, -2.5, z0, x1, h, z1, true); box(PA, x0 - .08, -2.5, z0 - .08, x1 + .08, .6, z1 + .08); box(TU, x0 - .15, h, z0 - .15, x1 + .15, h + .3, z1 + .15); };
    plokk(-30.7, -25.2, 24.5, 2, 9.5); plokk(-15, 2, 27.4, 24.6, 8); plokk(-24, -23, -2, -6, 18);
    // ribs on the stage tower, windows round
    for (let x = -21; x < -3; x += 3.6) { box(KI2, x, 9.8, -23.25, x + .5, 17.6, -23); box(KI2, x, 9.8, -6, x + .5, 17.6, -5.75); }
    for (const y of [2.4, 6]) { for (let x = -27; x < 23; x += 4.2) aken(x, y, -25.2, PI, 2.2, 2, TU, KL); for (let z = -21; z < 0; z += 4.4) { aken(-30.7, y, z, -H2, 2.2, 2, TU, KL); aken(24.5, y, z, H2, 2.2, 2, TU, KL); } for (let z = 6; z < 23; z += 4.4) { aken(27.4, y, z, H2, 2.2, 2, TU, KL); aken(-15, y, z, -H2, 2.2, 2, TU, KL); } for (const x of [-27, -22.5, -18.5]) aken(x, y, 2, 0, 2.2, 2, TU, KL); }
    // the front: tall windows, coloured glass, the door under a slab
    const DX = 16.3, Z = 24.6, h = maa(DX, 26);
    for (let x = -12.5; x < 6; x += 3) { aken(x, 4.3, Z, 0, 1.7, 5.4, TU, KL); box(KI2, x + 1.2, -.5, Z, x + 1.75, 8, Z + .3); }
    vitraaz(K, box, 7.6, h + 3.9, Z, 6, 4, .9, .8); vitraaz(K, box, 20.6, h + 1, Z, 3, 7, .9, .9);
    uks2(DX - .9, Z, 0, 1.7, 2.8, 0x5a4030, h); uks2(DX + .9, Z, 0, 1.7, 2.8, 0x5a4030, h);
    box(PA, DX - 4, h - .5, Z, DX + 4, h + .1, Z + 1.6); box(KI2, DX - 4.4, h + 3.3, Z, DX + 4.4, h + 3.65, Z + 2.2); silt(0, 8, .6, DX, h + 3.48, Z + 2.22);
    for (const x of [12.6, 20]) { cyl(TU, x, h - .3, Z + 1.9, .08, .08, 3.6, 6); K.ring(x, Z + 1.9, .12, h - .3, h + 3.3); }
    // the poster board
    { const x = 10, z = 27, y = maa(x, z); for (const u of [-1, .9]) box(TU, x + u, y - .3, z - .05, x + u + .1, y + 2.1, z + .05); box(VA, x - 1.1, y + .8, z - .06, x + 1.1, y + 2.1, z + .06); silt(1, 2.1, .4, x, y + 1.75, z + .07); silt(5, 1.6, .28, x, y + 1.2, z + .07); K.takista(x - 1.1, y - .3, z - .1, x + 1.1, y + 2.1, z + .1);
      jutt('kuulutus', x, z + 1.1, 'Loe kuulutust', ['kurk sureb teises vaatuses', 'pileteid pole. keegi ei tea', 'pileti saab, kui lubad vait olla'], { y: maa(x, z + 1.1), r: 1.1 }); }
    { const x = 24, z = 27.5, y = maa(x, z); box(PU, x - 1.1, y + .42, z - .22, x + 1.1, y + .5, z + .22); for (const u of [-1, .9]) box(TU, x + u, y - .3, z - .18, x + u + .1, y + .42, z + .18); K.takista(x - 1.1, y - .3, z - .24, x + 1.1, y + .46, z + .24); K.iste(x, z, 0, { h: .5, y }); }
    K.inimene({ x: 20.5, z: 27, y: maa(20.5, 27), a: -.5, nimi: 'näitleja Toomas', jutt: ['olla või mitte olla. parem olla', 'mängin täna puud. teist puud', 'aplaus on mu palk', 'ära vilista, maja mäletab'], look: { top: 0x1c1c20, hair: 0x3a2a1a, age: 34 } });
    K.uks(DX, Z + .1, 0, { to: 'fuajee', label: 'Astu teatrimajja', w: 3, y: h });
  }
  function fuajee(K) {
    const { G, box, cyl, say, punkt, loe, jutt, heli, silt, aken, tuba, uks2 } = abi(K, SILT);
    tuba(-6, -4.5, 6, 4.5, 3.6, 0xd9d0bc, 0x7a4a3a);
    uks2(0, 4.4, PI, 2.2, 2.7, 0x5a4030); K.uks(0, 4.35, PI, { to: null, label: 'Mine välja', w: 2.2 });
    for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) box(KLAAS[(i * 3 + j * 5) % 6], 5.86, .9 + j * .55, -2.4 + i * .8, 5.9, 1.4 + j * .55, -1.66 + i * .8);
    for (const x of [-4, 4]) aken(x, 1.9, 4.4, PI, 1.6, 2.2, TU, 0xa8c8e0);
    // the cloakroom
    box(PU, -5.9, 0, -2.9, -3.4, 1.05, -2.4, true); box(PU, -3.5, 0, -4.4, -3.4, 1.05, -2.9, true); silt(2, 1.8, .3, -4.6, 2.6, -4.36); for (let i = 0; i < 5; i++) { const x = -5.5 + i * .42; cyl(TU, x, 2, -4.3, .03, .03, .1, 4); box([0x3a4a6a, 0x6a3a3a, 0x4a5a3a][i % 3], x - .17, 1.1, -4.38, x + .17, 2, -4.2); }
    const tadi = K.inimene({ x: -4.7, z: -3.25, a: 0, nimi: 'garderoobitädi Linda', jutt: ['jope siia, muidu ei lasta', 'number kaheksa, ära kaota', 'eelmine jättis siia kingad', 'saalis on külm, ma hoiatasin'], look: { top: 0x3a3a50, hair: 0xd8d8d8, age: 70, female: 1, glasses: 1 } });
    jutt('jope', -4.6, -1.6, 'Anna jope hoiule', ['number 8. kaota ja nuta', 'sa oled ilma jopeta juba', 'taskust kukkus kurk'], { kes: tadi, tee: n => n == 1 && punkt('jope', 30, 'andsid jope hoiule') });
    silt(5, 1.6, .26, -5.86, 1.9, 1, H2); jutt('pilet', -4.9, 1, 'Küsi piletit', ['otsas. täiesti otsas', 'no hea küll, istu nurka', 'kassa on kinni, saal lahti'], { r: 1.1 });
    K.asi('lill', 5.2, 3.6, 0, {}); K.asi('pink', 3.8, 2.2, -H2, {}); K.iste(3.8, 2.2, -H2, { h: .46 });
    for (const x of [-1.2, 1.2]) uks2(x, -4.4, 0, 1.2, 2.6, PN); silt(3, 1.6, .34, 0, 3.05, -4.36);
    K.uks(0, -4.35, 0, { to: 'saal', label: 'Mine saali', w: 2.4 });
    K.valgus(-2, 3, 0, 0xffe8c0, 9, 11); K.valgus(3, 3, 0, 0xffe8c0, 8, 10);
  }
  function saal(K) {
    const { G, box, cyl, say, punkt, loe, jutt, heli, silt, aken, tuba, uks2 } = abi(K, SILT);
    tuba(-7, -9, 7, 6, 5.2, 0x8a6a50, 0x6a4a32, 0x2a201c);
    uks2(0, 5.9, PI, 2.2, 2.7, PN); K.uks(0, 5.85, PI, { to: 'fuajee', label: 'Mine fuajeesse', w: 2.2 });
    for (const x of [-6.88, 6.82]) for (let z = -3; z < 5; z += 2.4) box(PU, x, .4, z, x + .06, 4.4, z + 1);
    // the stage: .8 high, steps in the middle
    box(0xb08050, -6.9, 0, -8.9, 6.9, .8, -4.4, true); K.pind(-6.9, -8.9, 6.9, -4.4, .8);
    box(0x8a5a30, -1.4, 0, -4.4, 1.4, .53, -4, false); box(0x8a5a30, -1.4, 0, -4, 1.4, .27, -3.6, false); K.pind(-1.4, -4.4, 1.4, -4, .53); K.pind(-1.4, -4, 1.4, -3.6, .27);
    // curtain, back cloth, lamps
    for (const s of [-1, 1]) for (let i = 0; i < 6; i++) box(i % 2 ? PN : 0x70161e, s * (6.9 - i * .32) - .16, .8, -4.75 - (i % 2) * .08, s * (6.9 - i * .32) + .16, 4.6, -4.6);
    box(PN, -6.9, 4.4, -4.8, 6.9, 5.2, -4.55); box(0x1c2a4a, -6.9, .8, -8.92, 6.9, 5.2, -8.86); cyl(0xf4e8b0, 3.6, 3.6, -8.85, .55, .55, .03, 16, H2);
    for (let i = 0; i < 9; i++) box(0x2a5a3a, -5 + i * .5, .8, -8.8, -4.7 + i * .5, 1.6 + (i % 3) * .5, -8.7);
    for (const x of [-4, -1.4, 1.4, 4]) { cyl(TU, x, 4.3, -3.6, .16, .12, .28, 8); cyl(0xfff0b0, x, 4.28, -3.6, .1, .1, .03, 8); }
    // the piano
    box(0x141418, 3.6, 1.55, -7.6, 5.4, 1.85, -6.4); for (const [x, z] of [[3.7, -7.5], [5.2, -7.5], [4.4, -6.5]]) box(0x141418, x, .8, z, x + .12, 1.55, z + .12); box(VA, 3.7, 1.6, -6.4, 5.3, 1.66, -6.18); K.takista(3.6, .8, -7.6, 5.4, 1.9, -6.2);
    box(TU, 4.2, 1.2, -5.85, 4.8, 1.28, -5.45); box(TU, 4.45, .8, -5.7, 4.55, 1.2, -5.6); K.iste(4.5, -5.65, PI, { h: .48, y: .8 });
    K.tegu({ id: 'klaver', x: 3, z: -5.6, y: .8, r: 1.3, label: 'Mängi klaverit', fn: () => { heli('orel', .6); say(K.pick(['PLIM PLIM PLÄRTS', 'see oli kurb lugu', 'üks sõrm, suur tunne'])); punkt('klaver', 60, 'mängisid teatrimajas klaverit'); } });
    cyl(TU, -.2, .8, -5.4, .2, .2, .04, 10); cyl(TU, -.2, .8, -5.4, .025, .025, 1.3, 5); box(TU, -.26, 2.08, -5.45, -.14, 2.2, -5.35);
    // the audience
    for (let r = 0; r < 4; r++) for (const x0 of [-5.4, 1.4]) { const z = -1.6 + r * 1.5; box(PN, x0, .4, z - .2, x0 + 4, .47, z + .25); box(PN, x0, .55, z + .28, x0 + 4, 1.05, z + .36); for (const u of [.05, 2, 3.85]) box(TU, x0 + u, 0, z - .15, x0 + u + .1, .4, z + .2); K.takista(x0, 0, z - .2, x0 + 4, .45, z + .36); for (const u of [.7, 3.3]) K.iste(x0 + u, z, PI, { h: .47 }); }
    const rahvas = [[-3.4, -1.6, 'vaataja Ilme', ['tst, ma vaatan', 'eelmine näitleja nuttis paremini'], { top: 0x4a6a8a, hair: 0x8a5a3a, age: 55, female: 1 }], [3.4, -.1, 'vaataja Uno', ['mind toodi siia vägisi', 'ärata mind lõpus'], { top: 0x5a5a5a, hair: 0x9a9a9a, age: 63 }]].map(([x, z, nimi, jutt, look]) => K.inimene({ x, z, a: PI, y: 0, pose: 'istub', nimi, jutt, look }));
    const lava = (id, x, z, label, l, p, t) => K.tegu({ id, x, z, y: .8, r: 1.2, label, fn: () => { const n = loe(id); say(l[(n - 1) % l.length], null, 2.6); G().hiljem?.(2.2, () => { heli('klirin'); say(K.pick(['PLAKS PLAKS', 'braavo... vist', 'järgmine palun']), rahvas[n % 2]); }); punkt(id, p, t); } });
    lava('monoloog', -.2, -4.9, 'Pea monoloog', ['olla või veel üks õlu', 'ma armastasin seda kurki', 'kes parkis mu opeli'], 90, 'pidasid laval monoloogi');
    lava('kummarda', -3, -5.2, 'Kummarda rahvale', ['aitäh, aitäh, lilled hiljem', 'selg ragises'], 30, 'kummardasid lavalt');
    silt(4, 2.2, .34, -6.86, 2.6, -2, H2);
    K.valgus(0, 4.4, -6, 0xfff0d0, 12, 12); K.valgus(0, 4.6, 1.5, 0xffd8a8, 9, 13);
  }
  Koht({
    id: 'paide_vee_torn', nimi: 'Paide teatrimaja', x: 48025, z: 59526, a: 0, r: 40, kaugus: 400, etak: [272806], takso: [48041, 59560, 0],
    valis, sees: { fuajee: { h: 3.6, tee: fuajee }, saal: { h: 5.2, tee: saal } }, tapp: []
  });
}
