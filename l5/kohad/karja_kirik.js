// Karja Katariina kirik: the small towerless church with two steep roofs, the south porch with its crosses, the carved west portal; inside low-sprung rib vaults, old paint signs, St Catherine and St Nicholas, and five little stone devils. Frame: the real outline, +x east.
{
  const PI = Math.PI, H2 = PI / 2, KV = 0x8c3a2c, KA = 0xb8ac90, PU = 0x5a3820, RI = 0xb0a488;
  let PILT;
  const pildid = K => PILT = K.tex(512, 256, g => {
    const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
    F('#ece7da', 0, 0, 512, 256); g.strokeStyle = '#8e3a2a'; g.lineWidth = 5; g.lineJoin = 'round';
    const ring = (x, y, r) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke(); };
    ring(64, 64, 56); g.beginPath(); for (let i = 0; i <= 5; i++) { const a = -H2 + i * PI * .8; g[i ? 'lineTo' : 'moveTo'](64 + Math.cos(a) * 52, 64 + Math.sin(a) * 52); } g.stroke();
    ring(192, 64, 56); for (let i = 0; i < 3; i++) { g.beginPath(); for (let j = 0; j <= 24; j++) { const a = i * PI * 2 / 3 + j / 24 * 4.2, r = j / 24 * 52; g[j ? 'lineTo' : 'moveTo'](192 + Math.cos(a) * r, 64 + Math.sin(a) * r); } g.stroke(); }
    ring(320, 64, 56); ring(320, 64, 30); for (let i = 0; i < 4; i++) { const a = i * H2 + PI / 4; g.beginPath(); g.moveTo(320, 64); g.lineTo(320 + Math.cos(a) * 56, 64 + Math.sin(a) * 56); g.stroke(); }
    // two carved saints in their niches
    for (const [X, rõivas, kroon] of [[0, '#8a3a34', 0], [96, '#3a5a6a', 1]]) { F('#b4a688', X, 128, 96, 128); F('#d8cdb0', X + 8, 136, 80, 112); g.fillStyle = rõivas; g.beginPath(); g.moveTo(X + 48, 166); g.lineTo(X + 24, 244); g.lineTo(X + 72, 244); g.fill(); g.fillStyle = '#e0bc9a'; g.beginPath(); g.arc(X + 48, 164, 11, 0, 7); g.fill(); g.fillStyle = '#c8a040'; if (kroon) { g.beginPath(); g.moveTo(X + 38, 156); g.lineTo(X + 48, 136); g.lineTo(X + 58, 156); g.fill(); } else for (const d of [-9, -1, 7]) F('#c8a040', X + 48 + d, 144, 4, 11); ring(X + 70, 206, 10); }
    F('#2a2018', 192, 128, 96, 128); F('#c8a040', 196, 132, 88, 120); F('#2c3450', 202, 138, 76, 108); F('#4a2e1a', 236, 144, 8, 98); F('#4a2e1a', 214, 166, 52, 7); F('#e4c4a2', 235, 172, 10, 40); F('#e4c4a2', 218, 169, 44, 4); g.fillStyle = '#e4c4a2'; g.beginPath(); g.arc(240, 164, 6, 0, 7); g.fill(); F('#eee8da', 233, 206, 14, 10);
  });
  const cell = (x, y, w, h) => { const a = (x + 1) / 512, b = (x + w - 1) / 512, c = 1 - (y + h - 1) / 256, d = 1 - (y + 1) / 256; return [[a, c], [b, c], [b, d], [a, d]]; };
  const C = { viis: cell(0, 0, 128, 128), kolm: cell(128, 0, 128, 128), ratas: cell(256, 0, 128, 128), kata: cell(0, 128, 96, 128), niko: cell(96, 128, 96, 128), altar: cell(192, 128, 96, 128) };
  const maalid = (P, c, x, y, z, a, w, h) => { const co = Math.cos(a), s = Math.sin(a), p = (i, j) => [x + i * co, y + j, z - i * s]; P.nel(PILT, p(-w / 2, 0), p(w / 2, 0), p(w / 2, h), p(-w / 2, h), [s, 0, co], C[c]); };
  // the outside; lahe: with the trimmings
  const kere = (K, P, lahe) => {
    const L = LAAS_K, S = LAAS_S, M = lahe ? L.kivi(K, 1) : 0xe4e0d4;
    const plokk = (x0, z0, x1, z1, h, top) => S.plokk(K, P, M, x0, z0, x1, z1, h, top);
    plokk(-19.4, -6, 0, 8, 7.4); L.katus(P, -19.4, -6, 0, 8, 7.4, 15.8, KV, M);
    plokk(0, -5.6, 14.6, 6, 6.8); L.katus(P, 0, -5.6, 14.6, 6, 6.8, 13.4, KV, M);
    plokk(-.2, -10.6, 11, -5.6, 3.6); P.nel(KV, [-.5, 3.5, -10.9], [11.3, 3.5, -10.9], [11.3, 6.2, -5.6], [-.5, 6.2, -5.6], [0, 1, -.5]); for (const [x, s] of [[-.2, -1], [11, 1]]) P.kolm(M, [x, 3.6, -10.6], [x, 3.6, -5.6], [x, 6.1, -5.6], [s, 0, 0]);
    plokk(-8.7, 8, 1.7, 11.2, 3.6); P.nel(KV, [-9, 3.5, 11.45], [2, 3.5, 11.45], [2, 5.6, 8], [-9, 5.6, 8], [0, 1, .5]); for (const [x, s] of [[-8.7, -1], [1.7, 1]]) P.kolm(M, [x, 3.6, 8], [x, 3.6, 11.2], [x, 5.5, 8], [s, 0, 0]);
    if (!lahe) return;
    // the gable over the south door with the three crosses
    P.kolm(M, [-5.8, 3.6, 11.3], [-1.2, 3.6, 11.3], [-3.5, 7, 11.3], [0, 0, 1]); for (const s of [-1, 1]) P.nel(RI, [-3.5 + s * 2.5, 3.5, 11.36], [-3.5 + s * 2.5, 3.82, 11.36], [-3.5, 7.3, 11.36], [-3.5, 6.98, 11.36], [0, 0, 1]);
    for (const [x, y, h] of [[-4.5, 3.95, .9], [-3.5, 4.3, 1.4], [-2.5, 3.95, .9]]) { P.kast(0x8a7e64, x - .06, y, 11.3, x + .06, y + h, 11.4); P.kast(0x8a7e64, x - h * .25, y + h * .65, 11.3, x + h * .25, y + h * .76, 11.4); }
    P.kast(RI, -3.58, 7.2, 11.2, -3.42, 8.2, 11.36); P.kast(RI, -3.85, 7.75, 11.2, -3.15, 7.9, 11.36);
    for (const [w, h, col, d] of [[2.6, 3.45, KA, .03], [2.2, 3.2, 0xd6ccb2, .06], [1.8, 2.95, RI, .09]]) L.kaar(P, col, -3.5, 0, 11.2, 0, w, h, d);
    L.kaar(P, PU, -3.5, 0, 11.2, 0, 1.5, 2.75, .13);
    // the west portal with its half columns and carved heads of leaves
    for (const [w, h, col, d] of [[3, 4, KA, .03], [2.5, 3.7, 0xd6ccb2, .06], [2, 3.4, RI, .09]]) L.kaar(P, col, -19.4, 0, 1, -H2, w, h, d); L.kaar(P, PU, -19.4, 0, 1, -H2, 1.6, 3.15, .13);
    for (const s of [-1, 1]) { P.toru(0xc8bc9e, -19.55, 0, 1 + s * 1.15, .13, .13, 2.3, 6); P.toru(0x8a9a68, -19.55, 2.3, 1 + s * 1.15, .14, .26, .35, 6); }
    L.aken(P, -19.4, 6, 1, -H2, 1.1, 4.4);
    for (const x of [-15.6, -11.2]) L.aken(P, x, 2.2, 8, 0, 1, 4.2); for (const x of [-14, -6]) L.aken(P, x, 2.4, -6, PI, .9, 3.8);
    for (const x of [4, 10]) L.aken(P, x, 2, 6, 0, 1, 3.8); L.aken(P, 14.6, 1.9, .2, H2, 2.6, 4.4);
    for (const [x, z, a] of [[-18.9, 8, 0], [-18.9, -6, PI], [14.1, 6, 0], [14.1, -5.6, PI]]) S.tugi(K, P, M, x, z, a, 5.2, .9, .7);
    P.kast(0x55544e, 7, 13.3, .12, 7.12, 14.6, .28); P.kast(0x55544e, 6.7, 14.1, .14, 7.42, 14.22, .26);
  };
  Koht({
    id: 'karja_kirik', nimi: 'Karja kirik', x: -115839, z: 100278, a: 0, r: 30, kaugus: 600, etak: [446630], takso: [-115863, 100310, .9],
    valis(K) {
      const P = LAAS_K.pliiats(K); kere(K, P, 1); P.lopp();
      K.uks(-3.5, 11.3, 0, { to: 'kirik', label: 'Astu kirikusse', w: 1.8 });
      const s = LAAS_S.tekst(K, 'KARJA KIRIK\nkivis on rohkem kui paistab', 1.9, .7, -7.2, 1.6, 11.26, 0);
      K.tegu({ id: 'portaal', x: -21.5, z: 1, r: 2.4, label: 'Vaata portaali', fn: () => K.G.say(K.G.P, K.pick(['viinamari, roos, jalakaleht', 'keegi raius seda terve suve', 'meie garaaži uks on kehvem']), 2.6) });
      K.inimene({ x: -1, z: 14, a: -.3, nimi: 'kirikuvaht Mart', pose: 'seisab', jutt: ['torni pole. ja ei igatse', 'saare väikseim, aga kivi kõige uhkem', 'kuradikesi on sees viis. otsi', 'uks on lõunas, mine julgesti', 'kuradid on kivist, ära karda'], look: { top: 0x4a5040, hair: 0x9a948a, age: 64 } });
    },
    kauge(K) { const P = LAAS_K.pliiats(K); kere(K, P, 0); P.lopp(); },
    sees: {
      kirik: { h: 11, valgus: { taevas: 0xfff4e4, maa: 0x80725e }, tee(K) {
        const L = LAAS_K, S = LAAS_S, P = L.pliiats(K), o = K.o, G = () => K.G, say = (w, s = 2.6) => K.G.say(K.G.P, w, s);
        pildid(K); const SE = L.kivi(K, 1), tk = (x0, z0, x1, z1, y1 = 5) => K.takista(x0, -1, z0, x1, y1, z1);
        // flagstones
        K.pind(-18.4, -4.8, -.6, 6.8, 0); K.pind(-.6, -2.4, .4, 3, 0); K.pind(.4, -4.4, 13.6, 4.8, (x) => x > 9.5 ? .17 : 0);
        for (const [x0, x1, z0, z1, y] of [[-18.4, -.6, -4.8, 6.8, 0], [-.6, .4, -2.4, 3, 0], [.4, 9.5, -4.4, 4.8, 0], [9.5, 13.6, -4.4, 4.8, .17]]) { const nx = Math.ceil((x1 - x0) / 1.5), nz = Math.ceil((z1 - z0) / 1.45); for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { const a = x0 + (x1 - x0) * i / nx, b = x0 + (x1 - x0) * (i + 1) / nx, c = z0 + (z1 - z0) * j / nz, d = z0 + (z1 - z0) * (j + 1) / nz; P.nel([0xa8a08e, 0xb4ac98, 0x9c9484][(i * 2 + j * 3) % 3], [a, y, c], [b, y, c], [b, y, d], [a, y, d], [0, 1, 0]); } }
        P.nel(RI, [9.5, 0, -4.4], [9.5, 0, 4.8], [9.5, .17, 4.8], [9.5, .17, -4.4], [-1, 0, 0]);
        // walls
        S.tahk(P, SE, -18.4, -4.8, -.6, -4.8, 0, 10.2, [0, 0, 1]); S.tahk(P, SE, -.6, 6.8, -18.4, 6.8, 0, 10.2, [0, 0, -1]); S.tahk(P, SE, -18.4, 6.8, -18.4, -4.8, 0, 10.2, [1, 0, 0]);
        tk(-19, -5.4, -.6, -4.8); tk(-19, 6.8, -.6, 7.4); tk(-19, -5.4, -18.4, 7.4);
        S.tahk(P, SE, .4, -4.4, 13.6, -4.4, 0, 9.4, [0, 0, 1]); S.tahk(P, SE, 13.6, 4.8, .4, 4.8, 0, 9.4, [0, 0, -1]); S.tahk(P, SE, 13.6, -4.4, 13.6, 4.8, 0, 9.4, [-1, 0, 0]);
        tk(.4, -5, 14, -4.4); tk(.4, 4.8, 14, 5.4); tk(13.6, -5, 14.2, 5.4);
        L.sein(K, P, 'z', -.1, -4.8, 6.8, 10.2, { t: 1, m: SE, serv: RI, aken: [[.3, 5.4, 0, 3.4, 2.8]] });
        // rib vaults sprung low, on shafts down to the floor
        S.volv(P, SE, -18.4, -4.8, -9.5, 6.8, 3.2, 10, RI); S.volv(P, SE, -9.5, -4.8, -.6, 6.8, 3.2, 10, RI); S.volv(P, SE, .4, -4.4, 13.6, 4.8, 3, 9.2, RI);
        for (const [x, z] of [[-18.25, -4.65], [-18.25, 6.65], [-9.5, -4.65], [-9.5, 6.65], [-.75, -4.65], [-.75, 6.65], [.55, -4.25], [.55, 4.65], [13.45, -4.25], [13.45, 4.65]]) { P.toru(KA, x, 0, z, .19, .19, 2.9, 8); P.toru(0x9aa070, x, 2.85, z, .2, .36, .4, 8); K.ring(x, z, .24, 0, 4); }
        // windows where they are outside, glowing
        const kl = K.mat(0x8ab0c4, { emissive: 0x506a78 });
        for (const x of [-15.6, -11.2]) L.aken(P, x, 2.2, 6.78, PI, 1, 4.2, RI, kl); for (const x of [-14, -6]) L.aken(P, x, 2.4, -4.78, 0, .9, 3.8, RI, kl);
        L.aken(P, -18.38, 6, 1, H2, 1.1, 2.8, RI, kl); for (const x of [4, 10]) L.aken(P, x, 2, 4.78, PI, 1, 3.8, RI, kl); L.aken(P, 13.58, 2.2, .2, -H2, 2.6, 4.4, RI, kl);
        // the west portal and the south door
        L.kaar(P, KA, -18.38, 0, 1, H2, 2.3, 3.3, .03); L.kaar(P, PU, -18.38, 0, 1, H2, 1.7, 3, .06);
        L.kaar(P, KA, -3.5, 0, 6.78, PI, 2.2, 3, .03); L.kaar(P, PU, -3.5, 0, 6.78, PI, 1.6, 2.7, .06); K.uks(-3.5, 6.8, PI, { to: null, label: 'Mine välja', w: 1.8 });
        // wall niches, the big one opposite the door was for Easter
        L.kaar(P, KA, -3.5, .5, -4.78, 0, 2.2, 2.1, .03); L.kaar(P, 0x4a4438, -3.5, .65, -4.78, 0, 1.8, 1.7, .06); L.kaar(P, 0x4a4438, 12, .9, -4.38, 0, .7, 1, .06);
        // old paint on the walls
        maalid(P, 'viis', -16.4, 2.4, -4.77, 0, 1.5, 1.5); maalid(P, 'kolm', -8, 2.6, -4.77, 0, 1.4, 1.4); maalid(P, 'ratas', -13.3, 2.8, 6.77, PI, 1.3, 1.3); maalid(P, 'ratas', 7, 3, -4.37, 0, 1.2, 1.2); maalid(P, 'viis', 7, 3, 4.77, PI, 1, 1);
        maalid(P, 'kata', -.63, 1.3, -3.6, -H2, 1.3, 1.75); maalid(P, 'niko', -.63, 1.3, 4.2, -H2, 1.3, 1.75);
        // altar, painting, candles and the old crucifix
        P.kast(0xd0c8b4, 11.9, .17, -.9, 12.8, 1.2, 1.3); P.kast(0xf4f0e4, 11.82, 1.2, -1, 12.88, 1.28, 1.4); tk(11.8, -1, 12.9, 1.4, 1.5);
        maalid(P, 'altar', 13.55, 1.5, .2, -H2, 1.2, 1.6);
        for (const z of [-.7, 1.1]) { P.toru(0xc8a040, 12.3, 1.28, z, .09, .04, .3, 6); P.toru(0xfff0c0, 12.3, 1.58, z, .035, .035, .22, 5); P.toru(0xffb040, 12.3, 1.8, z, .03, 0, .09, 5); }
        P.kast(PU, .5, 3.5, -3.3, .62, 5.7, -3.15); P.kast(PU, .5, 5, -3.9, .62, 5.14, -2.55); P.kast(0xe4c4a2, .63, 3.9, -3.29, .72, 5.2, -3.16); P.kast(0xe4c4a2, .63, 5.02, -3.8, .7, 5.12, -2.65);
        // pulpit of 1638
        { const x = -2.1, z = -3.4; P.toru(PU, x, 0, z, .28, .2, 1.3, 8); P.toru(0x7a4a28, x, 1.3, z, .3, .8, .35, 8, PI / 8); P.toru(PU, x, 1.65, z, .8, .8, .85, 8, PI / 8); P.toru(0xc8a040, x, 2.5, z, .86, .86, .08, 8, PI / 8); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; L.kaar(P, [0x8a3a34, 0x3a5a6a][i % 2], x + Math.sin(a) * .74, 1.75, z + Math.cos(a) * .74, a, .42, .65, .02); } K.ring(x, z, .85, 0, 3); }
        // font
        { const x = -16.4, z = -2.6; P.toru(0xbcb298, x, 0, z, .42, .3, .2, 8); P.toru(0xc8bea4, x, .2, z, .18, .18, .55, 8); P.toru(0xc8bea4, x, .75, z, .2, .55, .35, 8); P.toru(0x7a9aac, x, 1.11, z, .47, .47, .01, 8); K.ring(x, z, .58, 0, 1.3); }
        K.kobar('kirikupink', [-13, -11.2, -9.4, -7.6].flatMap(x => [[x, -2.5, H2], [x, 4.5, H2]]), { w: 3, col: 0x8a6440 });
        K.iste(-9.4, -2, H2, { h: .45 }); K.iste(-11.2, 4, H2, { h: .45 });
        // the five little devils
        const KUR = [[-18.3, 3.9, 1, H2, -17.2, 1, 'tahtis uksest sisse, jäi seina'], [-18.33, 2.5, 5, H2, -17.2, 5, 'see piilub ja teeskleb lehte'], [-2.1, .85, -3.1, 0, -2.1, -1.8, 'kantsli all. kuulab jutlust salaja'], [.5, 2.2, 3.6, -H2, -1.8, 3, 'kaare serval. valvab, kes tukub'], [13.2, 2.3, -3.95, -.8, 12, -2.8, 'altari juures. julge poiss']];
        KUR.forEach(([x, y, z, a, tx, tz, w], i) => { S.kurat(P, x, y, z, a, .9); K.tegu({ id: 'kurat' + i, x: tx, z: tz, r: 1.5, label: 'Uuri kivi', fn: () => { const enne = o.kurat || 0; o.kurat = enne | 1 << i; let n = 0; for (let k = 0; k < 5; k++) n += o.kurat >> k & 1; S.heli(K, 'sammud'); say(w, 2.4); if (enne != o.kurat) { K.G.toast('kuradikesi leitud ' + n + '/5'); if (n == 5) { K.G.add(250, 'leidsid kõik viis kuradikest'); K.G.hiljem(2.6, () => say('kuues tuli meiega kaasa', 2.6)); } } } }); });
        P.lopp(); K.valgus(-13, 6, 1, 0xfff0d4, 9, 18); K.valgus(-4, 6, 1, 0xfff0d4, 9, 18); K.valgus(8, 5.5, .2, 0xffe4b4, 9, 16);
        const giid = K.inimene({ x: -5.6, z: 1.4, a: H2, nimi: 'giid Mall', pose: 'seisab', jutt: ['vasakul Katariina, paremal Nikolaus', 'viisnurk oli siin enne kui kooli vihikus', 'see kolmharu on vana tark märk', 'üles vaata, seal on kõik ilus', 'väike kirik, kõrged võlvid'], look: { top: 0x6a3a52, hair: 0xa8a098, glasses: 1, age: 58, female: 1 } });
        K.tegu({ id: 'katariina', x: -1.8, z: -2, r: 1.2, label: 'Vaata Katariinat', fn: () => say(K.pick(['inglitega Katariina', 'ta vaatab mind viltu', 'kirik on tema nimega']), 2.4) });
        K.tegu({ id: 'vaikus', x: 10.4, z: .2, r: 1.6, label: 'Seisa vaikselt', fn: () => { say('...', 2); G().hiljem(2.2, () => say(K.pick(['siin kuuleb oma mõtteid', 'päris hea olla', 'pea ei valuta enam']), 2.6)); G().hiljem(5, () => G().say(giid, 'tule tagasi millal tahad', 2.4)); if (!o.vaikus) { o.vaikus = 1; G().varu.elu?.lahe(15); G().add(60, 'olid päris vait'); } } });
      } }
    }, tapp: []
  });
}
