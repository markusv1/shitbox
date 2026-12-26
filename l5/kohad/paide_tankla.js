// Paide tankla "Olerix" on Raudtee street: the little flat-roofed pay house with a red fascia, a canopy over two pumps and the price mast; fuel and hot dogs from the window. Frame: the middle of the house, +z out to the pumps.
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
  const VA = 0xf0f0ea, PN = 0xc8282a, HA = 0x9aa0a6, TU = 0x2a2a2e, PA = 0x8a867c, KU = 0xf0c030;
  const SILT = [['OLERIX', '#c8282a', '#ffffff'], ['95 · 1,69   D · 1,59', '#14181c', '#ffd24a'], ['VIINERID', '#f0c030', '#5a1a10'], ['1', '#f0f0ea', '#14181c'], ['2', '#f0f0ea', '#14181c'], ['PESUVESI TASUTA', '#1f5a8a', '#f4f0e4'], ['KINNI EI OLE', '#f0ead0', '#2a1a10']];
  function valis(K) {
    const { G, maa, box, cyl, kera, say, punkt, loe, jutt, heli, silt, aken, uks2 } = abi(K, SILT);
    box(VA, -4.9, -1.5, -3.15, 4.9, 3.6, 3.15, true); box(PA, -4.98, -1.5, -3.23, 4.98, .3, 3.23); box(PN, -5.1, 2.8, -3.35, 5.1, 3.55, 3.35); box(TU, -5.2, 3.55, -3.45, 5.2, 3.75, 3.45);
    silt(0, 3.6, .55, 0, 3.17, 3.37); silt(0, 3, .5, -5.12, 3.17, 0, -H2); silt(0, 3, .5, 5.12, 3.17, 0, H2);
    for (const x of [-3.4, -1.3]) aken(x, 1.45, 3.15, 0, 1.8, 1.9, HA, 0x3a5a70); aken(4.9, 1.6, .2, H2, 2.4, 1.3, HA);
    uks2(.6, 3.15, 0, 1.2, 2.3, 0x5a7a8a);
    // the serving window
    const h = maa(3, 4); aken(3, 1.55, 3.15, 0, 1.7, 1.2, PN, 0x1c2a34); box(HA, 2, .9, 3.1, 4, .98, 3.5); silt(2, 1.7, .26, 3, 2.42, 3.27);
    for (let i = 0; i < 4; i++) cyl(0xb05030, 2.3 + i * .14, 1.02, 3.24, .045, .045, .28, 6, H2); cyl(KU, 3.6, .98, 3.3, .06, .05, .2, 6); cyl(PN, 3.8, .98, 3.3, .06, .05, .2, 6);
    const myyja = K.inimene({ x: 4.4, z: 4.1, y: maa(4.4, 4.1), a: -.3, nimi: 'tankla-Triin', jutt: ['viiner on keeratud, keegi teab millal', 'sinep või ketšup. või mõlemad, julge', 'see opel joob rohkem kui sina', 'kliendikaart on v. ei ole. selge'], look: { top: PN, hair: 0xd8b060, age: 27, female: 1 } });
    for (const [id, x, label, hind, utle, p, t] of [['viiner', 2.4, 'Söö viinerit (2 €)', 2, ['sai on pehme, viiner kange', 'ketšup särgil. klassika', 'see oli lõuna ja õhtu'], 40, 'sõid tankla viinerit'], ['kohv', 3.7, 'Joo kohvi (1 €)', 1, ['automaadikohv, aga kuum', 'huuled põlesid', 'jaksan Tartusse'], 25, 'jõid tanklakohvi']])
      K.tegu({ id, x, z: 4.1, y: maa(x, 4.1), r: .8, label, fn: () => { const g = G(); if (!g.maksa?.(hind)) return say('enne raha, siis sinep', myyja); g.fx?.('gulp'); say(K.pick(utle)); punkt(id, p, t); } });
    // the canopy and the pumps
    const PZ = 7.2, y = maa(0, PZ);
    box(VA, -6, y + 4.5, 4, 6, y + 4.85, 10.6); box(PN, -6.08, y + 4.55, 3.92, 6.08, y + 4.8, 10.68); silt(0, 3, .24, 0, y + 4.68, 10.7);
    for (const x of [-4.6, 4.6]) { box(HA, x - .14, y - .5, PZ - .14, x + .14, y + 4.5, PZ + .14, true); }
    [[-1.9, 3], [1.9, 4]].forEach(([x, s], i) => {
      const yy = maa(x, PZ); box(PA, x - .9, yy - .4, PZ - .45, x + .9, yy + .14, PZ + .45); box(VA, x - .4, yy + .1, PZ - .26, x + .4, yy + 1.7, PZ + .26); box(PN, x - .42, yy + 1.7, PZ - .28, x + .42, yy + 2.05, PZ + .28);
      for (const q of [-1, 1]) { box(TU, x - .26, yy + 1.15, PZ + q * .27 - .01, x + .26, yy + 1.5, PZ + q * .27 + .01); cyl(TU, x + q * .48, yy + .5, PZ, .035, .035, .9, 5); box(q > 0 ? KU : 0x2a7a3a, x + q * .48 - .06, yy + 1.35, PZ - .14, x + q * .48 + .06, yy + 1.5, PZ + .14); }
      silt(s, .5, .2, x, yy + 1.88, PZ + .29); silt(s, .5, .2, x, yy + 1.88, PZ - .29, PI); K.takista(x - .55, yy - .4, PZ - .3, x + .55, yy + 2, PZ + .3);
      K.tegu({ id: 'tank' + i, x, z: PZ + 1.2, y: maa(x, PZ + 1.2), r: 1.1, label: i ? 'Tangi diislit (5 €)' : 'Tangi bensiini (5 €)', fn: () => { const g = G(); if (!g.maksa?.(5)) return say('tasku on tühjem kui paak'); heli('klirin'); say(i ? K.pick(['diisel haiseb nagu töö', 'vale auto, aga olgu']) : K.pick(['klõks. täis pole, aga viis euri', 'nuusutasin natuke ka', 'paagis on nüüd midagi'])); punkt('tank', 50, 'tankisid viie euro eest'); } });
    });
    // washer bucket, gas cage, price mast
    { const x = 5.4, z = 8.4, yy = maa(x, z); cyl(0x1f5a8a, x, yy - .1, z, .22, .28, .6, 8); cyl(TU, x + .12, yy + .4, z, .02, .02, .7, 4, 0, -.3); silt(5, 1.1, .17, x - .6, yy + 1.6, PZ + .16); K.ring(x, z, .3, yy - .2, yy + .6);
      jutt('pesu', x, z + .9, 'Pese tuuleklaasi', ['putukad on nüüd laiali', 'triip triibu peal', 'vesi on pruunim kui enne'], { y: maa(x, z + .9), r: 1, tee: n => n == 1 && punkt('pesu', 20, 'pesid tuuleklaasi') }); }
    { const x = -6.2, yy = maa(x, 1); box(HA, x - .4, yy - .3, .2, x + .4, yy + 1.3, 1.9, true); for (let i = 0; i < 3; i++) cyl(PN, x - .42, yy + .1, .5 + i * .5, .17, .17, .8, 8); }
    { const x = 8, z = 9.5, yy = maa(x, z); box(HA, x - .1, yy - .5, z - .1, x + .1, yy + 5, z + .1, true); box(PN, x - 1.2, yy + 3.6, z - .12, x + 1.2, yy + 5.2, z + .12); for (const [s, a] of [[1, 0], [-1, PI]]) { silt(0, 2.2, .5, x, yy + 4.8, z + s * .13, a); silt(1, 2.2, .4, x, yy + 4.05, z + s * .13, a); }
      jutt('hind', x, z + 1, 'Vaata hinda', ['eile oli odavam', 'see on liitri hind v', 'ostan jalgratta'], { y: maa(x, z + 1) }); }
    jutt('uks', .6, 4, 'Proovi ust', ['automaat ei ava, mine luugile', 'lükka. ei, tõmba. ei, luuk'], { y: h, r: .8 });
  }
  Koht({
    id: 'paide_tankla', nimi: 'Olerix Paide', x: 46862.3, z: 59387.8, a: .663, r: 16, kaugus: 250, etak: [259832], takso: [46875, 59400, 0],
    valis, tapp: []
  });
}
