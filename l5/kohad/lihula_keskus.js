// Lihula: the little market on the car park off the long Tallinna maantee and the eatery "Vahepeatus" beside it, lunch on the way to the islands. Frame: the eatery door, +z out of it.
{
  const T = THREE, PI = Math.PI, H = PI / 2;
  const RIDA = ['SÖÖKLA VAHEPEATUS', 'PRAAD 5 €  SUPP 3 €', 'LIHULA TURG', 'KURK JA KAPSAS', 'SUITSUKALA', 'MESI JA MOOS', 'SAARTELE 25 KM', 'TALLINN 110 KM'];
  let AT;
  const atlas = K => AT ||= K.tex(512, 512, g => RIDA.forEach((t, i) => { g.fillStyle = i < 2 ? '#7a2a22' : i > 5 ? '#1c4a9c' : '#f0e6cc'; g.fillRect(0, i * 64, 512, 64); g.fillStyle = i < 2 || i > 5 ? '#fff4d8' : '#3a2010'; g.font = 'bold 40px Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, 256, i * 64 + 34, 490); }));
  const silt = (K, i, x, y, z, w, h, a = 0) => { const q = new T.PlaneGeometry(w, h), u = q.attributes.uv; for (let k = 0; k < u.count; k++) u.setY(k, (u.getY(k) * 64 + 448 - i * 64) / 512); const m = K.mesh(q, atlas(K), x, y, z); m.rotation.y = a; return m; };
  // [x, z, way the front looks, sign, cloth, seller, look, talk, deals: label, price, said, points, deed, eaten]
  const LETID = [
    [26, 21, H, 3, 0x4f7a3a, 'Helju', { top: 0x3f6a4a, hair: 0xd8d8d8, age: 66, female: 1 }, ['kurk otse tünnist', 'praamile võta kaasa, seal pole', 'kapsas on oma aiast, tünn mitte'], ['Osta hapukurk, 1 €', 1, 'krõmps, pea selgem', 30, 'sõid turu hapukurgi', 1]],
    [26, 27, H, 4, 0x35607a, 'Mati', { top: 0x2a3a4a, hair: 0x8a8a8a, age: 57, beard: 1 }, ['ahven, lest, angerjas. angerjat pole', 'see kala ujus veel teisipäeval', 'saarlased ostavad, siis viivad koju ja ütlevad oma'], ['Osta suitsulest, 4 €', 4, 'näpud rasvased, süda soe', 70, 'sõid suitsulesta', 1]],
    [36, 24, -H, 5, 0xc08a2a, 'Aino', { top: 0xd8a83a, hair: 0x6a4a2a, age: 50, female: 1 }, ['mesi on Matsalu lilledest', 'moos on rabarber. kõik on rabarber', 'mesilane ei käi praamiga'], ['Osta purk mett, 6 €', 6, 'emale kingiks. äkki', 80, 'ostsid purgi mett', 0]]
  ];
  function valis(K) {
    const o = K.o, G = () => K.G, M = c => K.mat(c), PU = 0x8a6038, TU = 0x54361f;
    const maa = (x, z) => K.G?.W?.ground ? K.G.W.ground(...K.linna(x, z)) - K.g.position.y : 0;
    const kast = (x, y, z, w, h, d, c, a = 0, solid = false) => K.kastR(x, z, a, w / 2, d / 2, y, y + h, typeof c == 'number' ? M(c) : c, solid);
    const mesh = (g, c, x, y, z, rx = 0, ry = 0) => { const m = K.mesh(g, M(c), x, y, z); m.rotation.set(rx, ry, 0, 'YXZ'); return m; };
    // the eatery front: sign, menu, two tables outside
    { const h = maa(0, 2); silt(K, 0, 0, h + 3, .92, 5, .62); silt(K, 1, 3.6, h + 1.7, .92, 2.6, .34);
      for (const x of [-5.6, -2.8]) { const y = maa(x, 3); kast(x, y + .72, 3, 1.3, .07, .8, PU); kast(x, y, 3, .12, .72, .12, TU); for (const q of [-.65, .65]) { kast(x, y + .42, 3 + q, 1.3, .06, .28, PU); kast(x, y, 3 + q, .1, .42, .1, TU); } K.takista(x - .7, y, 2.2, x + .7, y + .75, 3.8); }
      K.iste(-5.6, 3.65, PI, { h: .48, y: maa(-5.6, 3) }); }
    LETID.forEach(([x, z, a, rida, v, nimi, look, jutt, [label, hind, utle, p, tegi, sooks]], i) => {
      const h = maa(x, z), c = Math.cos(a), s = Math.sin(a), at = (u, w) => [x + u * c + w * s, z - u * s + w * c];
      const k = (u, w, y, W, Y, D, col, solid) => kast(...(([X, Z]) => [X, h + y, Z])(at(u, w)), W, Y, D, col, a, solid);
      k(0, .2, 0, 2.6, .9, .9, PU, true); k(0, .2, .9, 2.8, .07, 1.05, 0xe8e0cc);
      for (const u of [-1.35, 1.35]) for (const w of [-1, .75]) k(u, w, 0, .09, 2.35, .09, TU);
      for (let j = 0; j < 6; j++) k(-1.25 + j * .5, -.1, 2.35, .5, .09, 2.2, j % 2 ? 0xf0ead8 : v);
      { const [X, Z] = at(0, .98); silt(K, rida, X, h + 2.18, Z, 2.4, .32, a); }
      for (let j = 0; j < 6; j++) { const u = -1 + j * .4, [X, Z] = at(u, .25 + j % 2 * .2);
        if (!i) { mesh(new T.CylinderGeometry(.11, .11, .24, 8), 0xb8c8a0, X, h + 1.09, Z); mesh(new T.SphereGeometry(.07, 6, 4).scale(1, 1.6, 1), 0x4f7a2a, X, h + 1.27, Z); }
        else if (i == 1) { mesh(new T.SphereGeometry(.1, 7, 5).scale(1, .4, 2.4), 0xb8862e, X, h + 1.03, Z, 0, a + j % 2 * .3); mesh(new T.ConeGeometry(.08, .12, 4).scale(1, 1, .4), 0x8a5a1e, X - s * .28, h + 1.03, Z - c * .28, H, a); }
        else { mesh(new T.CylinderGeometry(.11, .11, .2, 8), j % 3 ? 0xd89a20 : 0x8a2a3a, X, h + 1.07, Z); mesh(new T.CylinderGeometry(.12, .12, .05, 8), 0xf0e8d0, X, h + 1.19, Z); } }
      { const [X, Z] = at(-1.1, -.85); kast(X, h, Z, .6, .4, .5, 0x9a7440, a); }
      const [mx, mz] = at(.1, -.6), [tx, tz] = at(0, 1.55);
      const m = K.inimene({ x: mx, z: mz, y: maa(mx, mz), a, nimi, look, jutt, pose: 'seisab' });
      K.tegu({ id: 'ost' + i, x: tx, z: tz, y: h, r: 1.3, label, fn: () => { const g = G(); if (!g.maksa(hind)) return g.say(m, 'raha enne, siis kaup', 2.2); g.fx(sooks ? 'gulp' : 'cash'); g.say(g.P, utle, 2.4); const n = o['ost' + i] = (o['ost' + i] || 0) + 1; if (n <= 2) g.add(p, tegi); } });
    });
    // the signpost, a bench and the man who sells nothing
    { const x = 31, z = 34, h = maa(x, z); kast(x, h, z, .14, 3.1, .14, 0x7a7e82, 0, true); silt(K, 2, x, h + 2.9, z - .09, 2.4, .36, PI); silt(K, 2, x, h + 2.9, z + .09, 2.4, .36); for (const [r, y] of [[6, 2.45], [7, 2.05]]) { silt(K, r, x, h + y, z - .09, 2, .3, PI); silt(K, r, x, h + y, z + .09, 2, .3); }
      K.tegu({ id: 'post', x, z: z - 1.2, y: h, r: 1.2, label: 'Loe teeviita', fn: () => { const g = G(); g.say(g.P, K.pick(['saartele ainult praamiga', 'Tallinn jäi selja taha, hea', 'enne sööme, siis sõidame', 'see tee ei lõpe ära']), 2.4); if (!o.post) { o.post = 1; g.add(20, 'lugesid teeviita'); } } }); }
    { const x = 36, z = 31, h = maa(x, z); kast(x, h + .4, z, 2, .08, .45, PU, -H); kast(x + .25, h + .55, z, 2, .4, .07, PU, -H); for (const q of [-.8, .8]) kast(x, h, z + q, .4, .4, .1, TU); K.takista(x - .25, h, z - 1, x + .3, h + .45, z + 1); K.iste(x - .05, z, -H, { h: .48, y: h });
      const y = K.inimene({ x: 33.5, z: 18, y: maa(33.5, 18), a: -.3, nimi: 'onu Peeter', pose: 'joob', look: { top: 0x4a4a3a, hair: 0x9a9a9a, age: 68, hat: 1 }, jutt: ['ma ei müü midagi, ma olen siin atmosfäär', 'see tänav on pikem kui mu elu', 'praam väljub ilma sinuta, garanteeritud', 'Lihulas on kõik lähedal, kui jalad on pikad', 'sööklas on kotlet. ära küsi millest'] });
      K.tegu({ id: 'peeter', x: 33.2, z: 19.3, y: maa(33.5, 19), r: 1.3, taga: 1, label: 'Küsi teed saartele', fn: () => { const g = G(); g.say(y, 'sõida kuni meri tuleb, siis oota', 2.8); if (!o.tee) { o.tee = 1; g.add(30, 'said teejuhatuse'); } } }); }
    K.uks(0, .6, 0, { to: 'sookla', label: 'Mine sööklasse', w: 1.3 });
  }
  function sookla(K) {
    const o = K.o, G = () => K.G, c = (col, e = .18) => K.mat(col, { emissive: new T.Color(col).multiplyScalar(e).getHex() }), box = (x0, y0, z0, x1, y1, z1, col, s = true) => K.box(x0, y0, z0, x1, y1, z1, c(col), s);
    const x0 = -8.5, x1 = 8.8, z0 = -6.6, z1 = .4, Y = 3.1;
    box(x0, -.2, z0, x1, 0, z1, 0xb8a488, false); K.pind(x0, z0, x1, z1, 0); box(x0, Y, z0, x1, Y + .15, z1, 0xeae6da, false);
    box(x0 - .2, 0, z0 - .2, x1 + .2, Y, z0, 0xe8d9a8); box(x0 - .2, 0, z0, x0, Y, z1, 0xd8c890); box(x1, 0, z0, x1 + .2, Y, z1, 0xd8c890); box(x0, 0, z1, -.7, Y, z1 + .15, 0xe8d9a8); box(.7, 0, z1, x1, Y, z1 + .15, 0xe8d9a8); box(-.7, 2.3, z1, .7, Y, z1 + .15, 0xe8d9a8, false); box(-.66, 0, z1 + .08, .66, 2.3, z1 + .14, 0x6a4a32);
    for (const x of [-6, -3, 3, 6]) { box(x - .8, 1, z1 - .03, x + .8, 2.3, z1, 0xbfe0f0, false); box(x - .03, 1, z1 - .05, x + .03, 2.3, z1 - .03, 0xf4f1e8, false); box(x - .95, 2.3, z1 - .12, x + .95, 2.55, z1, 0x8a2a30, false); }
    // counter with the pots, the fridge, the menu
    box(3.4, 0, -4.6, 7.8, 1.05, -4, 0x8a5a32); box(3.3, 1.05, -4.7, 7.9, 1.11, -3.9, 0xd8d4c8, false); box(7.8, 0, -6.6, 8.1, 1.05, -4, 0x8a5a32);
    for (let i = 0; i < 4; i++) { K.mesh(K.cyl(.24, .22, .3, 10), c(0xb8c0c6), 3.9 + i * .85, 1.26, -4.3); K.mesh(K.cyl(.2, .2, .02, 10), c([0xd89a40, 0x7a4a2a, 0xe8e0a0, 0x8a2a2a][i]), 3.9 + i * .85, 1.42, -4.3); }
    silt(K, 1, 5.6, 2.45, z0 + .02, 3.8, .48); silt(K, 0, -2, 2.55, z0 + .02, 4.4, .55);
    K.asi('kylmkapp', -7.4, -6.15, 0, { n: 2 });
    const tadi = K.inimene({ x: 5.6, z: -5.4, a: 0, nimi: 'kokatädi Õie', pose: 'tootab', look: { top: 0xf4f4f0, hair: 0x8a4a2a, age: 54, female: 1 }, jutt: ['kotlet on täna, eile ka', 'kastet paned ise, mitte põrandale', 'praamile kiire v? supp ei ole', 'tühi taldrik too tagasi', 'magustoit on kissell, ei vaidle'] });
    const SOOK = [['supp', 'Söö seljanka, 3 €', 3, 4.2, 'vorst hõljub, elu on ilus', 40, 'sõid seljanka'], ['praad', 'Söö praad, 5 €', 5, 5.6, 'kotlet, kartul, kaste. rohkem pole vaja', 80, 'sõid korraliku prae'], ['kissell', 'Joo kissell, 1 €', 1, 7, 'lusikas seisab püsti', 20, 'jõid kisselli']];
    for (const [id, label, hind, x, utle, p, tegi] of SOOK) K.tegu({ id, x, z: -3.3, r: .75, label, fn: () => { const g = G(); if (!g.maksa(hind)) return g.say(tadi, 'võlgu ma ei anna', 2.2); g.fx('gulp'); g.say(g.P, utle, 2.4); const n = o[id] = (o[id] || 0) + 1; if (n <= 2) g.add(p, tegi); if (id == 'praad' && n == 3) g.hiljem(2.4, () => g.say(tadi, 'kolmas praad. kuhu see läheb', 2.6)); } });
    K.tegu({ id: 'olu', x: 2.7, z: -5.6, r: 1, label: 'Võta õlu, 2 €', fn: () => { const g = G(); if (!g.maksa(2)) return g.say(tadi, 'raha enne', 2); g.take('beer'); g.say(tadi, 'roolis ei joo', 2.2); } });
    for (const [i, [x, z]] of [[-6, -1.9], [-3, -3.8], [-6, -4.4], [3.6, -1.6], [6.6, -1.6]].entries()) { K.mesh(new T.BoxGeometry(1.2, .06, .85), c(0xc8a878), x, .75, z); box(x - .05, 0, z - .05, x + .05, .72, z + .05, 0x54545c, false); K.takista(x - .6, 0, z - .42, x + .6, .78, z + .42); K.mesh(K.cyl(.05, .04, .13, 7), c(0xd8402f), x - .3, .85, z); K.mesh(K.cyl(.14, .11, .03, 10), c(0xf4f4f0), x + .2, .8, z + .1); for (const s of [-1, 1]) K.asi('tool', x + s * .9, z, -s * H); if (i != 1) K.iste(x + .9, z, -H, { h: .45 }); }
    const juht = K.inimene({ x: -3.9, z: -3.8, a: H, pose: 'istub', nimi: 'rekkamees Ants', look: { top: 0xb8502a, hair: 0x3a2a1a, age: 46, stache: 1, belly: .4 }, jutt: ['ma sõin siin ka 2009. sama kotlet', 'praami järjekord on pikem kui mu haagis', 'Virtsu poes võta kohv, pärast on meri', 'ära istu, see on Pireti tool. Piretit pole'] });
    K.tegu({ id: 'sool', x: -3, z: -2.6, r: 1, label: 'Raputa soola', fn: () => { const g = G(); g.fx('click'); g.say(juht, K.pick(['kaas tuli lahti, jah', 'nüüd on sool praega', 'üle õla ka, meresõiduks']), 2.4); if (!o.sool) { o.sool = 1; g.add(30, 'kallasid soola maha'); } } });
    K.uks(0, z1 - .05, PI, { to: null, label: 'Mine välja', w: 1.3 });
    K.valgus(-4, 2.7, -3, 0xffe0b0, 8, 10); K.valgus(4.5, 2.7, -3, 0xffe0b0, 8, 10);
  }
  Koht({ id: 'lihula_keskus', nimi: 'Lihula turg ja söökla', x: -51616.9, z: 82823.7, a: 1.047, r: 50, kaugus: 300, etak: [191063], jata: true, takso: [-51570, 82785, .68], valis, sees: { sookla: { h: 3.2, tee: sookla } }, tapp: [] });
}
