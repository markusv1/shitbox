// Järvamaa muuseum in Paide: the long pale house of 1917 in Lembitu park, once the animal clinic, with a brown roof; inside the history hall and the old town pharmacy with its shelves of jars. Frame: the middle of the house, +z the front to the park.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  let PILT;
  const abi = K => {
    const G = () => K.G, W = K.G?.W;
    const maa = (x, z) => W?.ground ? W.ground(...K.linna(x, z)) - K.g.position.y : 0;
    const box = (c, x0, y0, z0, x1, y1, z1, so = false) => K.box(x0, y0, z0, x1, y1, z1, K.mat(c), so);
    const cyl = (c, x, y, z, r0, r1, h, n = 10, rx = 0, rz = 0) => { const m = K.mesh(new T.CylinderGeometry(r1, r0, h, n), K.mat(c), x, y + h / 2, z); m.rotation.set(rx, 0, rz); return m; };
    const kera = (c, x, y, z, r, sx = 1, sy = 1, sz = 1) => K.mesh(new T.SphereGeometry(r, 8, 6).scale(sx, sy, sz), K.mat(c), x, y, z);
    const say = (t, o, s = 2.4) => G().say(o || G().P, t, s);
    const punkt = (k, n, t) => { if (!K.o[k]) { K.o[k] = 1; G().add(n, t); } };
    const jutt = (id, x, z, label, l, q = {}) => K.tegu({ id, x, z, y: q.y || 0, r: q.r || 1.3, label, fn: () => { const n = K.o['n_' + id] = (K.o['n_' + id] || 0) + 1; say(l[(n - 1) % l.length], q.kes); q.tee?.(n); } });
    const heli = (n, v = .8) => G().varu?.helid?.mangi(n, G().P?.p?.x, G().P?.p?.z, v);
    // one sheet for all the signs of the place: eight rows of [text, background, letters]
    const silt = (i, w, h, x, y, z, a = 0) => {
      PILT ||= K.tex(512, 512, g => SILT.forEach(([t, bg, fg], k) => { g.fillStyle = bg; g.fillRect(0, k * 64, 512, 64); g.fillStyle = fg; g.font = 'bold 38px Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, 256, k * 64 + 34, 490); }));
      const q = new T.PlaneGeometry(w, h), uv = q.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setY(k, (448 - i * 64 + uv.getY(k) * 64) / 512); const m = K.mesh(q, PILT, x, y, z); m.rotation.y = a; return m;
    };
    // a window on a wall that looks at a: frame, pane, the cross
    const aken = (x, y, z, a, w = 1.1, h = 1.4, raam = 0xf0ece0, klaas = 0x2a3a48) => { const s = Math.sin(a), c = Math.cos(a), q = (col, wd, hh, d) => { const m = K.mesh(new T.BoxGeometry(wd, hh, .04), K.mat(col), x + s * d, y, z + c * d); m.rotation.y = a; }; q(raam, w + .18, h + .18, .02); q(klaas, w, h, .05); q(raam, .07, h, .08); q(raam, w, .06, .08); };
    // triangles as one geometry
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
    return { G, W, maa, box, cyl, kera, say, punkt, jutt, heli, silt, aken, tahud, katus, tuba, uks2 };
  };
  const SILT = [['JÄRVAMAA MUUSEUM', '#f0ead0', '#3a2a1c'], ['APTEEK', '#1f4a32', '#f4e8b0'], ['AJALUGU', '#3a2a1c', '#f0dca0'], ['UNEROHI. EI AITA', '#f4f0e4', '#2a1a10'], ['KARUÕLI', '#f4f0e4', '#2a1a10'], ['VASTU POHMELLI', '#f4f0e4', '#8a1a14'], ['HOBUSEROHI', '#f4f0e4', '#2a1a10'], ['ÄRA KATSU', '#f4f0e4', '#8a1a14']];
  const SE = 0xe8e0c8, PA = 0x98948a, KA = 0x6e3c2c, TU = 0x3a2618, PU = 0x8a6238, VA = 0xf4f0e4, RO = 0x2f5a42, MS = 0xc8a040;
  function valis(K) {
    const { G, maa, box, cyl, say, punkt, jutt, heli, silt, aken, katus, uks2 } = abi(K), H = 6.6;
    box(SE, -17.7, -1.5, -5.65, 17.7, H, 5.65, true); box(PA, -17.8, -1.5, -5.75, 17.8, .7, 5.75); box(VA, -17.75, 3.3, -5.7, 17.75, 3.48, 5.7); box(VA, -17.85, H - .25, -5.8, 17.85, H, 5.8);
    katus(-17.7, -5.65, 17.7, 5.65, H, 3.4, KA, SE, true, 2.6);
    box(SE, -3, H, 4, 3, H + 1.3, 5.7); katus(-3, 1, 3, 5.7, H + 1.3, 1.6, KA, SE, false, 0, .25); aken(0, H + .7, 5.7, 0, 1.6, .8);
    for (const x of [-17.6, -3.2, 3.2, 17.6]) box(VA, x - .18, .7, 5.65, x + .18, H - .25, 5.72);
    for (let x = -15.4; x < 16; x += 3.08) { const kesk = Math.abs(x) < 2.6; if (!kesk) aken(x, 2, 5.65, 0, 1.15, 1.7); aken(x, 4.9, 5.65, 0, 1.15, 1.5); aken(x, 2, -5.65, PI, 1.15, 1.7); aken(x, 4.9, -5.65, PI, 1.15, 1.5); }
    for (const z of [-2.6, 2.6]) for (const y of [2, 4.9]) { aken(17.7, y, z, H2, 1.1, 1.5); aken(-17.7, y, z, -H2, 1.1, 1.5); }
    const y = maa(0, 6.6);
    uks2(0, 5.65, 0, 1.7, 2.7, RO); box(PA, -1.7, -1.5, 5.65, 1.7, .02, 6.9); K.pind(-1.7, 5.65, 1.7, 6.9, .02); for (const x of [-1.5, 1.4]) box(TU, x, 0, 6.6, x + .12, 3, 6.72); box(KA, -1.8, 3, 5.65, 1.8, 3.16, 6.9);
    silt(0, 6, .7, 0, 3.75, 5.82);
    // the park corner: benches, an old millstone, a horse trough from the clinic days
    for (const x of [-8, 8]) { const h = maa(x, 9); box(PU, x - 1.1, h + .42, 8.75, x + 1.1, h + .5, 9.2); box(PU, x - 1.1, h + .6, 8.68, x + 1.1, h + 1, 8.76); for (const u of [-1, .9]) box(TU, x + u, h - .3, 8.75, x + u + .1, h + .42, 9.15); K.takista(x - 1.1, h - .3, 8.68, x + 1.1, h + .46, 9.2); K.iste(x, 8.98, 0, { h: .5, y: h }); }
    { const x = -13, z = 8.6, h = maa(x, z); box(PA, x - 1.2, h - .3, z - .45, x + 1.2, h + .6, z + .45, true); box(0x3a5a6a, x - 1.05, h + .6, z - .32, x + 1.05, h + .62, z + .32);
      K.tegu({ id: 'kaev', x, z: z + 1.3, y: maa(x, z + 1.3), r: 1.3, label: 'Vaata hobuseküna', fn: () => { heli('tilk'); say(K.pick(['siit jõid haiged hobused', 'vesi on vana. ei joo', 'peegelpilt näeb väsinud välja'])); punkt('kyna', 20, 'vaatasid hobuseküna'); } }); }
    K.inimene({ x: 3.2, z: 8, y: maa(3.2, 8), a: -.4, nimi: 'muuseumivaht Valdur', jutt: ['siin raviti enne loomi, nüüd inimeste uudishimu', 'apteek on sees, rohtu ei anta', 'jalad puhtaks, ajalugu on tolmune niigi'], look: { top: 0x4a5a3a, hair: 0xb0b0b0, age: 64 } });
    K.uks(0, 5.75, 0, { to: 'ajalugu', label: 'Astu muuseumi', w: 1.6 });
  }
  function ajalugu(K) {
    const { G, box, cyl, kera, say, punkt, jutt, heli, silt, aken, tuba, uks2 } = abi(K);
    tuba(-6, -5, 6, 5, 3.3, 0xd8d0b4, 0x8a6a44);
    uks2(0, 4.9, PI, 1.4, 2.5, RO); K.uks(0, 4.85, PI, { to: null, label: 'Mine õue', w: 1.4 });
    for (const x of [-3.6, 3.6]) aken(x, 1.9, 4.9, PI, 1.2, 1.5, VA, 0xa8c8e0);
    silt(2, 2.4, .36, 0, 2.7, -4.88);
    // model of the Paide tower hill
    box(TU, -1.3, 0, -2.3, 1.3, .8, -.7, true); box(0x6a8a4a, -1.25, .8, -2.25, 1.25, .86, -.75); cyl(0x6a8a4a, 0, .86, -1.5, .7, .4, .18, 12); cyl(VA, 0, 1.04, -1.5, .14, .13, .55, 8); cyl(KA, 0, 1.59, -1.5, .16, .02, .16, 8); for (const [x, z] of [[-.8, -1.2], [.8, -1.1], [.9, -1.9], [-.9, -1.9], [.55, -.95]]) { box(SE, x - .12, .86, z - .1, x + .12, 1, z + .1); box(KA, x - .14, 1, z - .12, x + .14, 1.07, z + .12); }
    jutt('makett', 0, .3, 'Vaata linnamäe maketti', ['see valge on vallitorn', 'linn oli väiksem, mured samad', 'Eesti süda, mõõdetud nööriga'], { tee: () => punkt('makett', 20, 'vaatasid Paide maketti') });
    // the old radio
    box(PU, -5.6, 0, -4.6, -4.2, .8, -4, true); box(TU, -5.4, .8, -4.55, -4.4, 1.45, -4.1); box(0xc8b890, -5.3, .9, -4.1, -4.82, 1.34, -4.08); cyl(VA, -4.6, 1.05, -4.08, .07, .07, .04, 8, H2);
    K.tegu({ id: 'raadio', x: -4.9, z: -3, r: 1.2, label: 'Keera vana raadiot', fn: () => { heli('raadio'); say(K.pick(['kshhh... täna Järvamaal selge', '...lehm leiti Türilt...', 'kshhh... ja nüüd marss', 'keegi otsib oma kalosse']), null, 3); punkt('raadio', 30, 'kuulasid vana raadiot'); } });
    // the school desk
    box(PU, 3.8, .68, -3.6, 5.2, .76, -3); for (const x of [3.85, 5.05]) box(TU, x, 0, -3.55, x + .1, .68, -3.05); K.takista(3.8, 0, -3.6, 5.2, .76, -3); box(PU, 3.9, .38, -2.6, 5.1, .45, -2.2); for (const x of [3.95, 4.95]) box(TU, x, 0, -2.55, x + .1, .38, -2.25); K.takista(3.9, 0, -2.6, 5.1, .42, -2.2); K.iste(4.5, -2.4, PI, { h: .45 }); box(VA, 4.2, .76, -3.45, 4.6, .78, -3.15); box(0x2a3448, 4.8, .76, -3.3, 4.9, .85, -3.2);
    jutt('pink', 3.3, -1.8, 'Loe vana vihikut', ['"ma ei tohi tunnis õlut"', 'ilus käekiri, hinne kaks', 'viimasel lehel on hobune'], { r: 1.1 });
    // spinning wheel and a sleigh bell board
    { const m = K.mesh(new T.TorusGeometry(.45, .05, 6, 16), K.mat(PU), -4.8, .85, 1.4); m.rotation.y = H2; for (let i = 0; i < 4; i++) { const k = K.mesh(new T.BoxGeometry(.04, .9, .04), K.mat(PU), -4.8, .85, 1.4); k.rotation.x = i * PI / 4; } box(PU, -5, .3, .8, -4.6, .4, 2.3); for (const z of [.9, 2.1]) box(TU, -4.9, 0, z, -4.7, .85, z + .08); K.takista(-5.1, 0, .8, -4.5, 1.3, 2.3); }
    jutt('vokk', -3.6, 1.6, 'Talla vokki', ['vurr vurr, lõng puudu', 'vanaema tegi kiiremini', 'jalg läks sassi'], { tee: () => punkt('vokk', 20, 'tallasid vokki') });
    K.inimene({ x: 2.3, z: .6, a: -.5, nimi: 'giid Krista', jutt: ['see maja ravis lehmi, nüüd hoiab mälu', 'apteek on parempoolses toas', 'kõik on päris, peale su huvi', 'raadiot võib keerata, vokki ka'], look: { top: 0x7a3a4a, hair: 0x5a3a20, age: 44, female: 1, glasses: 1 } });
    uks2(-5.9, 3.2, H2, 1.1, 2.3, PU); K.uks(-5.85, 3.2, H2, { to: 'apteek', label: 'Mine apteeki', w: 1.1 });
    K.valgus(-2, 2.8, 0, 0xfff0d0, 8, 11); K.valgus(3, 2.8, 0, 0xfff0d0, 8, 11);
  }
  function apteek(K) {
    const { G, box, cyl, say, punkt, jutt, heli, silt, aken, tuba, uks2 } = abi(K);
    tuba(-4.5, -4.5, 4.5, 4.5, 3.2, 0xc8d4c0, 0x5a3a28);
    uks2(4.4, 3, -H2, 1.1, 2.3, PU); K.uks(4.35, 3, -H2, { to: 'ajalugu', label: 'Mine tagasi', w: 1.1 });
    aken(-2.4, 1.9, 4.4, PI, 1.1, 1.4, VA, 0xa8c8e0);
    // the tall shelves of jars
    box(TU, -3.6, 0, -4.4, 3.6, .9, -3.8, true); for (const y of [.9, 1.45, 2, 2.55]) box(PU, -3.6, y, -4.4, 3.6, y + .06, -3.95); for (const x of [-3.62, -1.22, 1.18, 3.56]) box(TU, x, .9, -4.4, x + .06, 2.65, -3.95);
    for (let r = 0; r < 3; r++) for (let i = 0; i < 15; i++) { const x = -3.35 + i * .48, y = .96 + r * .55, col = [VA, 0x7a4a20, 0x2a5a8a, VA, 0x3a6a3a][(i + r * 2) % 5], h = .24 + (i * 7 + r) % 3 * .04; cyl(col, x, y, -4.15, .11, .11, h, 8); cyl(MS, x, y + h, -4.15, .06, .04, .07, 6); }
    silt(1, 2, .3, 0, 2.9, -4.36);
    K.tegu({ id: 'purgid', x: -2.6, z: -1.3, r: 1.2, label: 'Vaata rohupurke', fn: () => { const n = K.o.purk = (K.o.purk || 0) + 1; heli('klirin'); say(['"tinctura valeriana". unelaul pudelis', 'kaanid. tühi purk, jumal tänatud', 'kalamaksaõli, lapsepõlv tagasi', 'siin on kirjas MÜRK. ilus kiri', 'piparmünt. see ainus lõhnab hästi'][(n - 1) % 5], null, 3); if (n == 5) G().add(60, 'vaatasid kõik rohupurgid läbi'); else punkt('purgid', 20, 'uurisid vanu rohupurke'); } });
    // the counter: scales, mortar, labelled bottles
    box(TU, -2.2, 0, -2.6, 2.2, 1, -2, true); box(PU, -2.3, 1, -2.7, 2.3, 1.07, -1.9);
    cyl(MS, -1.6, 1.07, -2.3, .03, .03, .5, 6); box(MS, -1.95, 1.55, -2.32, -1.25, 1.58, -2.28); for (const x of [-1.9, -1.3]) cyl(MS, x, 1.28, -2.3, .14, .16, .03, 10);
    cyl(VA, 1.5, 1.07, -2.3, .14, .18, .2, 10); const uhmer = new T.Mesh(new T.CylinderGeometry(.03, .05, .34, 6), K.mat(VA)); uhmer.position.set(1.5, 1.38, -2.3); uhmer.rotation.z = .4; K.g.add(uhmer); K.lahti(uhmer);
    let toks = 0; K.tick((dt, t) => { toks = Math.max(0, toks - dt); uhmer.position.y = 1.38 + (toks ? Math.abs(Math.sin(t * 7)) * .1 : 0); });
    [3, 4, 5, 6].forEach((r, i) => { const x = -.7 + i * .42; cyl(0x7a4a20, x, 1.07, -2.35, .09, .09, .24, 8); silt(r, .38, .08, x, 1.19, -2.255); });
    const apt = K.inimene({ x: .2, z: -3.2, a: 0, nimi: 'apteeker Leopold', jutt: ['mis vaevab, peale välimuse', 'uhmerdada võib, sisse hingata mitte', 'vanasti käis apteeker ka arstiks, odavam', 'retsepti pole, saad teed'], look: { top: 0xf4f0e4, hair: 0x9a9a9a, age: 68, glasses: 1 } });
    K.tegu({ id: 'uhmer', x: 1.5, z: -1.1, r: 1.1, label: 'Uhmerda rohtu', fn: () => { toks = 2.5; heli('kolks'); say(K.pick(['tõks tõks tõks', 'nüüd on see pulber. mis iganes', 'aevastasid pool retsepti ära'])); punkt('uhmer', 40, 'uhmerdasid rohtu'); } });
    K.tegu({ id: 'tilgad', x: -.4, z: -1.1, r: 1.1, label: 'Võta ravimtilku (1 €)', fn: () => { const g = G(); if (!g.maksa?.(1)) return say('isegi tilgad maksavad', apt); g.fx?.('gulp'); if (g.S) g.S.drunk = Math.max(0, (g.S.drunk || 0) - 12); g.varu?.elu?.ravi?.(8); say(K.pick(['mõru nagu tõde', 'pea selgeks, suu kibedaks', 'ma tunnen end 1920. aastal'])); punkt('tilgad', 50, 'võtsid apteegi tilku'); } });
    box(PU, -4.4, .4, -.6, -3.8, .47, 1); for (const z of [-.5, .8]) box(TU, -4.35, 0, z, -3.85, .4, z + .1); K.takista(-4.4, 0, -.6, -3.8, .45, 1); K.iste(-4.05, .2, H2, { h: .47 });
    jutt('jarjekord', -2.8, 1.6, 'Seisa järjekorras', ['ees pole kedagi. seisad ikka', 'järjekord on ajalooline'], { r: 1.1, tee: n => n == 2 && punkt('saba', 30, 'seisid apteegisabas') });
    K.valgus(0, 2.7, -1, 0xfff0c8, 10, 11);
  }
  Koht({
    id: 'jarvamaa_muuseum', nimi: 'Järvamaa muuseum', x: 48058.4, z: 59301.6, a: .715, r: 26, kaugus: 350, etak: [432746], takso: [48034, 59306, 1.75],
    valis, sees: { ajalugu: { h: 3.3, tee: ajalugu }, apteek: { h: 3.2, tee: apteek } }, tapp: []
  });
}
