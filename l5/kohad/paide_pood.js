// Paide supermarket "Sälver" on Aiavilja street: the long two-floor box of 2008, pale panels with a red band, glass entrance on the east side, trolleys; inside shelves, cold counter, bread, fruit, a basket to fill and a till to pay at. Frame: the middle of the house, +z out of the main door (east), +x north.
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
  const HA = 0xd4d4d0, TH = 0x6a6e74, PN = 0xc8282a, TU = 0x2a2a2e, PA = 0x8a867c, VA = 0xf4f4ee, KL = 0x34566a;
  const SILT = [['SÄLVER', '#c8282a', '#ffffff'], ['AVATUD 9 - 22', '#f4f4ee', '#a81c1c'], ['APTEEK', '#2a7a4a', '#ffffff'], ['LEIB · PIIM · VORST', '#f0e6c8', '#4a2a18'], ['KASSA', '#c8282a', '#ffffff'], ['PÄEVAPAKKUMINE: KURK', '#f0d030', '#2a1a10'], ['PANDIPAKEND', '#2a7a4a', '#ffffff']];
  function valis(K) {
    const { G, maa, box, cyl, say, punkt, loe, jutt, heli, silt, aken, uks2 } = abi(K, SILT), H = 8.6;
    for (const [x0, z0, x1, z1] of [[-31, -16.8, 31, 16.6], [-38, -9, -31, 16]]) { box(HA, x0, -2.5, z0, x1, x0 < -31 ? 5 : H, z1, true); box(TH, x0 - .08, -2.5, z0 - .08, x1 + .08, .5, z1 + .08); box(TH, x0 - .15, x0 < -31 ? 5 : H, z0 - .15, x1 + .15, (x0 < -31 ? 5 : H) + .25, z1 + .15); }
    box(PN, -31.1, 4.2, -16.9, 31.1, 5.1, 16.7);
    for (let x = -26; x < 14; x += 6.5) { aken(x, 6.6, 16.6, 0, 3.4, 1.4, TH, KL); }
    for (const z of [-10, 0, 10]) aken(31, 2.2, z, H2, 5, 2.4, TH, KL); for (let x = -24; x <= 24; x += 8) aken(x, 6.6, -16.8, PI, 3.4, 1.4, TH, KL);
    // the glass front by the entrance
    for (const x of [15.4, 18.6, 26.4, 29.4]) aken(x, maa(x, 17) + 1.7, 16.6, 0, 2.6, 2.9, TH, KL);
    const DX = 22.5, h = maa(DX, 18);
    uks2(DX - .85, 16.6, 0, 1.6, 2.8, 0x6a9ab0, h); uks2(DX + .85, 16.6, 0, 1.6, 2.8, 0x6a9ab0, h);
    box(PN, DX - 3, h + 3.25, 16.6, DX + 3, h + 3.45, 18.6); box(PN, 16, 6, 16.6, 29, 8.4, 16.85); silt(0, 11, 1.5, 22.5, 7.2, 16.9); silt(1, 2.6, .34, DX, h + 3.05, 16.75);
    silt(0, 7, 1.2, 31.14, 7, 0, H2); silt(0, 8, 1.3, -6, 7.2, -16.95, PI); silt(2, 2.4, .42, 9, maa(9, 17) + 3, 16.72); aken(9, maa(9, 17) + 1.4, 16.6, 0, 2, 2.2, 0x2a7a4a, KL);
    // trolleys, the bottle machine, a bench
    for (let i = 0; i < 4; i++) { const z = 18 + i * .55; K.asi('kary', 27.4, z, 0, { y: maa(27.4, z), kova: false }); } K.takista(26.9, maa(27.4, 18.6) - .3, 17.6, 27.9, maa(27.4, 18.6) + 1, 20.2);
    { const x = 14.5, y = maa(x, 17.2); box(0x2a7a4a, x - .7, y - .3, 16.6, x + .7, y + 1.9, 17.4, true); box(TU, x - .2, y + 1, 17.4, x + .2, y + 1.35, 17.43); silt(6, 1.3, .2, x, y + 1.7, 17.42);
      jutt('pant', x, 18.2, 'Pane pudel automaati', ['KRÕMPS. kümme senti', 'see oli täis pudel', 'automaat sülitas tagasi'], { y: maa(x, 18.2), r: 1, tee: n => { heli('klirin'); if (n == 1 && G().S) { G().eur = (G().eur || 0) + .1; punkt('pant', 10, 'andsid pudeli ära'); } } }); }
    K.inimene({ x: 18.6, z: 18.4, y: maa(18.6, 18.4), a: .5, nimi: 'kärumees Volli', jutt: ['euro jäi kärusse, valvan', 'pühapäeval on kogu Paide siin', 'ostsin leiba, välja tulin grilliga', 'kurk on allahindluses, ära maga'], look: { top: 0x3a5a3a, hair: 0x5a3a1a, age: 52 } });
    K.uks(DX, 16.7, 0, { to: 'pood', label: 'Astu poodi', w: 3, y: h });
  }
  function pood(K) {
    const { G, box, cyl, say, punkt, loe, jutt, heli, silt, aken, tuba, uks2 } = abi(K, SILT), o = K.o;
    tuba(-10, -7, 10, 7, 3.8, 0xe8e6de, 0xa8a49c, 0xf0f0ea);
    box(PN, -9.9, 2.9, -6.9, 9.9, 3.3, -6.87);
    uks2(0, 6.9, PI, 2.4, 2.7, 0x6a9ab0); K.uks(0, 6.85, PI, { to: null, label: 'Mine välja', w: 2.2 });
    for (const x of [-6, 6]) aken(x, 1.7, 6.9, PI, 3, 2, TH, 0xa8c8e0);
    K.asi('turvavarav', -1.7, 5.6, 0, { kova: false }); K.asi('turvavarav', 1.7, 5.6, 0, { kova: false });
    K.kobar('riiul_pood', [[-6, -1.6, H2], [-6, 1.6, H2], [-2.6, -1.6, -H2], [-2.6, 1.6, -H2], [-6.6, -1.6, -H2], [-6.6, 1.6, -H2], [-2, -1.6, H2], [-2, 1.6, H2]], { w: 3 });
    K.asi('leivariiul', -9.4, -2, H2, {}); K.asi('puuviljalett', -8, 4.6, PI, {}); K.asi('kylmkapp', -8.4, -6.4, 0, { n: 3 }); K.asi('lihalett', -2, -5.4, 0, { w: 4 }); K.asi('kylmlett', 4, -6.2, 0, { w: 4 });
    silt(3, 4, .5, -4.6, 2.75, -6.84); silt(5, 3.4, .42, 4, 2.75, -6.84);
    // the basket and what goes into it: id, button, x, z, price, word
    const KAUP = [['leib', 'Võta leib', -8.2, -2, 2, 'must, pehme, koorikuga'], ['kurk', 'Võta kurk', -7, 3.6, 1, 'päevapakkumine. muidugi'], ['piim', 'Võta keefir', -7.6, -5.2, 1, 'homseks on seda vaja'], ['vorst', 'Võta vorst', -2, -4, 3, 'doktori oma. arsti pole'], ['kohuke', 'Võta kohuke', 4, -4.8, 1, 'peidan sõprade eest']];
    const korv = () => o.korv || (o.korv = []);
    K.asi('korv', 2.8, 4.6, 0, { kova: false }); K.asi('korv', 3.3, 4.6, .3, { kova: false });
    K.tegu({ id: 'korv', x: 3, z: 3.9, r: .9, label: () => o.kaes ? 'Tühjenda korv' : 'Võta korv', fn: () => { if (o.kaes) { o.kaes = 0; o.korv = []; return say('panin kõik tagasi. peaaegu'); } o.kaes = 1; o.korv = []; say('korv käes, nüüd riiulite vahele', null, 2.6); } });
    for (const [id, label, x, z, hind, utle] of KAUP) K.tegu({ id, x, z, r: 1.2, label, fn: () => { if (!o.kaes) return say('korvi pole. käed täis v'); if (korv().includes(id)) return say('üks on juba korvis'); korv().push(id); heli('sammud'); say(utle); } });
    // the till
    K.asi('kassalint', 6.4, 1, H2, {}); K.asi('kassa', 6.4, -.6, H2, { y: .9, kova: false }); silt(4, 1.4, .34, 7, 2.6, 0, -H2);
    const myyja = K.inimene({ x: 7.7, z: .4, a: -H2, nimi: 'kassiir Kersti', jutt: ['kliendikaart v', 'kotti soovite v', 'seda hinda pole ma näinud', 'järgmine. ahah, sina jälle'], look: { top: PN, hair: 0xb08040, age: 38, female: 1 } });
    K.tegu({ id: 'maksa', x: 5, z: .6, r: 1.2, label: 'Maksa kassas', fn: () => { if (!o.kaes || !korv().length) return say('korv on tühi, noormees', myyja); const s = KAUP.filter(q => korv().includes(q[0])).reduce((n, q) => n + q[4], 0); if (!G().maksa?.(s)) return say('raha napib, pane midagi tagasi', myyja, 2.8); o.ostud = korv().length; o.kaes = 0; o.korv = []; heli('klirin'); say(s + ' eurot. kotti v', myyja); punkt('ost', 100, 'tegid Sälveris poetiiru'); } });
    K.tegu({ id: 'soo', x: 5, z: 3, r: 1, on: () => o.ostud > 0, label: 'Söö ost ära', fn: () => { o.ostud = 0; G().fx?.('gulp'); say(K.pick(['otse kotist, püsti', 'kõik korraga. kurk ka', 'koju ei jõudnud midagi'])); } });
    K.asi('isekassa', 6.4, 4, -H2, {});
    jutt('ise', 5.1, 4.4, 'Kasuta iseteenindust', ['ootamatu ese pakkimisalal', 'kutsun abilist. abilist pole', 'piiks piiks, ei midagi'], { r: .9 });
    K.inimene({ x: -4.3, z: .2, a: .4, nimi: 'memm Õie', jutt: ['eile oli odavam', 'kas see leib on tänane v', 'mine eest, ma valin juba tund aega'], look: { top: 0x7a5a8a, hair: 0xe8e8e8, age: 80, female: 1, glasses: 1 } });
    jutt('proov', .6, -3.8, 'Proovi degusteerida', ['juust hambaorgi otsas', 'võtsin kolm, ta ei näinud', 'maitses nagu veel üks'], { r: 1 });
    K.asi('laud_ymar', .6, -4.6, 0, {}); for (let i = 0; i < 5; i++) box(0xf0c030, .3 + i * .13, .77, -4.65, .39 + i * .13, .84, -4.55);
    K.valgus(-5, 3.3, 0, 0xfff8ee, 9, 13); K.valgus(5, 3.3, 0, 0xfff8ee, 9, 13); K.valgus(0, 3.3, -4, 0xfff8ee, 6, 9);
  }
  Koht({
    id: 'paide_pood', nimi: 'Paide Sälver', x: 48121, z: 59587, a: H2, r: 42, kaugus: 350, etak: [6134586], takso: [48146, 59564, 0],
    valis, sees: { pood: { h: 3.8, tee: pood } }, tapp: []
  });
}
