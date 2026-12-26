// Valjala Martini kirik: the oldest stone church, thick whitewashed walls with buttresses, round-arched west portal, the many-sided east end and the tower on the south side; inside high domed vaults and the carved Romanesque font. Frame: the real outline, +x east.
{
  const PI = Math.PI, H2 = PI / 2, KA = 0xbcb092, RI = 0xb8ac90, PU = 0x4c3220, KV = 0x84382a, TK = 0x3c4044, KIVI = 0xbfb59c;
  const AP = [[17.3, -6], [20, -6], [21.9, -4.6], [21.9, -.5], [19.9, 1.4], [17.3, 1.6]];
  let PILT;
  // the arcade with its little figures round the bowl of the font
  const pildid = K => PILT = K.tex(512, 96, g => {
    g.fillStyle = '#b4a78a'; g.fillRect(0, 0, 512, 96); g.fillStyle = '#8c8068'; g.fillRect(0, 0, 512, 8); g.fillRect(0, 86, 512, 10);
    for (let i = 0; i < 8; i++) { const x = i * 64; g.fillStyle = '#7a6e58'; g.beginPath(); g.moveTo(x + 8, 86); g.lineTo(x + 8, 40); g.arc(x + 32, 40, 24, PI, 0); g.lineTo(x + 56, 86); g.fill(); g.fillStyle = '#d4c9ac'; g.beginPath(); g.arc(x + 32, 36, 10, 0, 7); g.fill(); g.beginPath(); g.moveTo(x + 32, 44); g.lineTo(x + 16 + (i % 3) * 3, 84); g.lineTo(x + 48 - (i % 2) * 4, 84); g.fill(); g.fillStyle = '#4a4234'; g.fillRect(x + 27, 33, 3, 3); g.fillRect(x + 35, 33, 3, 3); g.fillRect(x + 28, 40, 8, 2); if (i % 2) g.fillRect(x + 42, 46, 4, 36); else { g.fillStyle = '#d4c9ac'; g.fillRect(x + 12, 52 + i * 2, 16, 6); } }
  });
  const kere = (K, P, lahe) => {
    const L = LAAS_K, S = LAAS_S, M = lahe ? L.kivi(K, 1) : 0xe2ded0, plokk = (x0, z0, x1, z1, h, top) => S.plokk(K, P, M, x0, z0, x1, z1, h, top);
    plokk(-20.3, -8, 10, 6.8, 8.6); L.katus(P, -20.3, -8, 10, 6.8, 8.6, 16, KV, M);
    plokk(10, -8, 17.3, 1.6, 7.8); L.katus(P, 10, -8, 17.3, 1.6, 7.8, 13.6, KV, M);
    for (let i = 0; i + 1 < AP.length; i++) { const [ax, az] = AP[i], [bx, bz] = AP[i + 1], l = Math.hypot(bx - ax, bz - az), n = [-(bz - az) / l, 0, (bx - ax) / l], s = (ax + bx) / 2 > 18 && n[0] < 0 ? -1 : 1, N = [n[0] * s, 0, n[2] * s];
      P.nel(M, [ax, -1, az], [bx, -1, bz], [bx, 7.4, bz], [ax, 7.4, az], N); P.kolm(KV, [ax, 7.4, az], [bx, 7.4, bz], [17.3, 11.6, -2.3], [N[0], .6, N[2]]);
      if (lahe && i > 0 && i < 4) L.aken(P, (ax + bx) / 2 + N[0] * .02, 2.4, (az + bz) / 2 + N[2] * .02, Math.atan2(N[0], N[2]), 1.1, 3.8); }
    K.takista(17.3, -1, -6, 20, 8, 1.5); K.takista(20, -1, -4.8, 21.9, 8, -.3);
    // the tower over the sacristy
    plokk(10, 1.6, 17.2, 10.7, 19);
    P.toru(TK, 13.6, 19, 6.15, 5.95, 4, 2.2, 4, PI / 4); P.toru(TK, 13.6, 21.2, 6.15, 3.4, 3.1, 2.4, 8, PI / 8); P.toru(TK, 13.6, 23.6, 6.15, 3.5, .15, 6.4, 8, PI / 8);
    P.kast(0x44423c, 13.54, 29.8, 6.09, 13.66, 31.4, 6.21); P.kast(0x44423c, 13.1, 30.8, 6.1, 14.1, 30.92, 6.2);
    for (const [x, z, a] of [[13.6, 10.7, 0], [17.2, 6.15, H2], [10, 6.15, -H2]]) { L.kaar(P, KA, x, 14.6, z, a, 2, 3, .03, 1); L.kaar(P, 0x2a2c30, x, 14.75, z, a, 1.5, 2.6, .06, .75); }
    if (!lahe) return;
    P.kast(RI, 9.8, 19, 1.4, 17.4, 19.3, 10.9);
    for (const [x, z, a] of [[13.6, 10.7, 0], [17.2, 6.15, H2]]) L.aken(P, x, 3, z, a, .8, 2.4);
    for (const x of [-18.4, -8.4, -1.4, 6]) S.tugi(K, P, M, x, 6.8, 0, 6.6, 1.3, 1.1);
    for (const x of [-18.4, -11, -3, 5, 13.5]) S.tugi(K, P, M, x, -8, PI, 6.4, 1.3, 1);
    for (const [x, z, a] of [[19.95, -6, PI * .85], [21.9, -2.5, H2], [19.95, 1.4, .25]]) if (a == H2) P.kast(M, 21.9, -1, -2.9, 22.1, 5, -2.1); else S.tugi(K, P, M, x, z, a, 5.6, .9, .8);
    for (const x of [-16, -5, -3.2, 2]) L.aken(P, x, 3.4, 6.8, 0, .75, 3.8); for (const x of [-15, -13.4, -7, -5.4, 1, 2.6, 12]) L.aken(P, x, 3.4, -8, PI, .7, 3.6);
    // round-arched portals: south and west
    for (const [x, z, a, w, h] of [[-12.8, 6.8, 0, 3, 3.8], [-20.3, -.6, -H2, 3.4, 4.2]]) { [[w, h, KA, .03], [w - .45, h - .25, 0xd8ceb4, .06], [w - .9, h - .5, RI, .09]].forEach(([W, H, c, d]) => L.kaar(P, c, x, 0, z, a, W, H, d, W * .5)); L.kaar(P, PU, x, 0, z, a, w - 1.3, h - .7, .13, (w - 1.3) * .5); }
    // west gable: two narrow windows, the round one and blind niches
    for (const z of [-3.4, 2.2]) L.aken(P, -20.3, 4.4, z, -H2, .6, 2.8);
    for (const [r, c, d] of [[1, KA, .05], [.72, 0x34465a, .09]]) for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2, b = (i + 1) / 12 * PI * 2; P.kolm(c, [-20.3 - d, 7.6, -.6], [-20.3 - d, 7.6 + Math.sin(a) * r, -.6 + Math.cos(a) * r], [-20.3 - d, 7.6 + Math.sin(b) * r, -.6 + Math.cos(b) * r], [-1, 0, 0]); }
    for (let i = -2; i <= 2; i++) L.kaar(P, KA, -20.3, 9.6 - Math.abs(i) * .5, -.6 + i * 1.5, -H2, .8, 2.6 - Math.abs(i) * .5, .04);
  };
  Koht({
    id: 'valjala_kirik', nimi: 'Valjala kirik', x: -112799, z: 113167, a: .206, r: 32, kaugus: 700, etak: [184241], takso: [-112823, 113198, -.7],
    valis(K) {
      const P = LAAS_K.pliiats(K); kere(K, P, 1); P.lopp();
      K.uks(-12.8, 6.95, 0, { to: 'kirik', label: 'Astu kirikusse', w: 2 });
      LAAS_S.tekst(K, 'VALJALA KIRIK\nEesti vanim kivikirik', 2, .72, -9.9, 1.7, 6.86, 0);
      K.tegu({ id: 'muur', x: -5, z: 9.5, r: 2.4, label: 'Katsu müüri', fn: () => { K.G.say(K.G.P, K.pick(['paks nagu vanaisa kasukas', 'siit läbi ei puuri', 'kindlus, mitte maja']), 2.4); if (!K.o.muur) { K.o.muur = 1; K.G.add(30, 'katsusid vanimat müüri'); } } });
      K.inimene({ x: -10, z: 11, a: .1, nimi: 'kellamees Ilmar', pose: 'seisab', jutt: ['vanem kui su vanaema vanaema', 'seinad on paksud, mobiil ei levi', 'torn on küljel, mitte ees', 'sees on kuulus vaat. ristimisvaat', 'rahutuste ajal joosti siia varju'], look: { top: 0x3a3a48, hair: 0xd8d4cc, age: 71 } });
    },
    kauge(K) { const P = LAAS_K.pliiats(K); kere(K, P, 0); P.lopp(); },
    sees: {
      kirik: { h: 12, valgus: { taevas: 0xfff8ea, maa: 0x8a7e68 }, tee(K) {
        const L = LAAS_K, S = LAAS_S, P = L.pliiats(K), o = K.o, G = () => K.G, say = (w, s = 2.6) => K.G.say(K.G.P, w, s);
        pildid(K); const SE = L.kivi(K, 1), tk = (x0, z0, x1, z1, y1 = 5) => K.takista(x0, -1, z0, x1, y1, z1);
        K.pind(-19.2, -6.9, 9, 5.7, 0); K.pind(9, -5.4, 10, .2, 0); K.pind(10, -6.4, 16.8, 1.2, x => x > 14 ? .17 : 0); K.pind(16.8, -6.4, 20.8, 1.2, .17);
        for (const [x0, x1, z0, z1, y] of [[-19.2, 9, -6.9, 5.7, 0], [9, 10, -5.4, .2, 0], [10, 14, -6.4, 1.2, 0], [14, 16.8, -6.4, 1.2, .17], [16.8, 20.8, -6.4, 1.2, .17]]) { const nx = Math.ceil((x1 - x0) / 1.7), nz = Math.ceil((z1 - z0) / 1.6); for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { const a = x0 + (x1 - x0) * i / nx, b = x0 + (x1 - x0) * (i + 1) / nx, c = z0 + (z1 - z0) * j / nz, d = z0 + (z1 - z0) * (j + 1) / nz; P.nel([0xb0a892, 0xbcb49e, 0xa49c86][(i + j * 2) % 3], [a, y, c], [b, y, c], [b, y, d], [a, y, d], [0, 1, 0]); } }
        S.tahk(P, SE, -19.2, -6.9, 9, -6.9, 0, 10.8, [0, 0, 1]); S.tahk(P, SE, 9, 5.7, -19.2, 5.7, 0, 10.8, [0, 0, -1]); S.tahk(P, SE, -19.2, 5.7, -19.2, -6.9, 0, 10.8, [1, 0, 0]);
        tk(-19.8, -7.5, 9, -6.9); tk(-19.8, 5.7, 9, 6.3); tk(-19.8, -7.5, -19.2, 6.3);
        L.sein(K, P, 'z', 9.5, -6.9, 5.7, 10.8, { t: 1, m: SE, serv: RI, aken: [[-2.6, 5.6, 0, 3.6, 2.8]] });
        S.tahk(P, SE, 10, -6.4, 16.8, -6.4, 0, 9.6, [0, 0, 1]); S.tahk(P, SE, 16.8, 1.2, 10, 1.2, 0, 9.6, [0, 0, -1]); tk(10, -7, 16.8, -6.4); tk(10, 1.2, 16.8, 1.8);
        // the many-sided apse
        const A = [[16.8, -6.4], [19.6, -5.6], [20.8, -4], [20.8, -1.2], [19.6, .4], [16.8, 1.2]];
        for (let i = 0; i < 5; i++) { const [ax, az] = A[i], [bx, bz] = A[i + 1], mx = 17.5 - (ax + bx) / 2, mz = -2.6 - (az + bz) / 2, l = Math.hypot(mx, mz), n = [mx / l, 0, mz / l]; S.tahk(P, SE, ax, az, bx, bz, 0, 6.6, n); P.kolm(SE, [ax, 6.6, az], [bx, 6.6, bz], [16.8, 9.4, -2.6], [n[0], -1, n[2]]); P.nel(RI, [ax, 6.6, az], [ax + n[0] * .06, 6.62, az + n[2] * .06], [16.8, 9.36, -2.6], [16.8, 9.4, -2.6], [n[0], -1, n[2]]); if (i > 0 && i < 4) { const a = Math.atan2(bz - az, ax - bx) , d = Math.sin(a) * n[0] + Math.cos(a) * n[2] < 0 ? a + PI : a; L.aken(P, (ax + bx) / 2 + n[0] * .03, 2.2, (az + bz) / 2 + n[2] * .03, d, 1, 3.4, RI, K.mat(0x9ab8c8, { emissive: 0x546a78 })); } }
        for (let i = 0; i < 5; i++) { const [ax, az] = A[i], [bx, bz] = A[i + 1], l = Math.hypot(bx - ax, bz - az), m = Math.ceil(l / .3); for (let j = 0; j <= m; j++) { const x = ax + (bx - ax) * j / m + (bz - az) / l * .35, z = az + (bz - az) * j / m - (bx - ax) / l * .35; tk(x - .35, z - .35, x + .35, z + .35); } }
        // three nave vaults and the eight-fold one of the choir
        for (const [x0, x1] of [[-19.2, -9.8], [-9.8, -.4], [-.4, 9]]) S.volv(P, SE, x0, -6.9, x1, 5.7, 4.2, 10.6, RI);
        S.volv(P, SE, 10, -6.4, 16.8, 1.2, 3.8, 9.4, RI);
        P.kast(RI, 13.34, 9.24, -6.4, 13.46, 9.34, 1.2); P.kast(RI, 10, 9.24, -2.66, 16.8, 9.34, -2.54);
        for (const x of [-19.05, -9.8, -.4, 8.85]) for (const [z, s] of [[-6.75, 1], [5.55, -1]]) { P.toru(KA, x, 0, z, .24, .24, 4, 8); P.toru(RI, x, 3.95, z, .26, .46, .4, 8); K.ring(x, z, .3, 0, 5); }
        const kl = K.mat(0x9ab8c8, { emissive: 0x546a78 });
        for (const x of [-16, -5, -3.2, 2]) L.aken(P, x, 3.4, 5.68, PI, .75, 3.6, RI, kl); for (const x of [-15, -13.4, -7, -5.4, 1, 2.6]) L.aken(P, x, 3.4, -6.88, 0, .7, 3.4, RI, kl); L.aken(P, 12, 3.2, -6.38, 0, .7, 3, RI, kl);
        for (const z of [-3.4, 2.2]) L.aken(P, -19.18, 4.4, z, H2, .6, 2.6, RI, kl);
        L.kaar(P, KA, -19.18, 0, -.6, H2, 2.6, 3.6, .03, 1.3); L.kaar(P, PU, -19.18, 0, -.6, H2, 2, 3.3, .06, 1);
        L.kaar(P, KA, -12.8, 0, 5.68, PI, 2.4, 3.3, .03, 1.2); L.kaar(P, PU, -12.8, 0, 5.68, PI, 1.8, 3, .06, .9); K.uks(-12.8, 5.7, PI, { to: null, label: 'Mine välja', w: 2 });
        // the font: a round foot with four beasts' heads and the carved bowl
        const fx = -13.6, fz = -1.4;
        P.toru(KA, fx, 0, fz, 1.05, .95, .18, 8, PI / 8); P.toru(KIVI, fx, .18, fz, .55, .34, .2, 10); P.toru(KIVI, fx, .38, fz, .3, .3, .3, 10);
        for (let i = 0; i < 4; i++) S.kurat(P, fx + Math.sin(i * H2) * .36, .38, fz + Math.cos(i * H2) * .36, i * H2, .7);
        P.toru(KIVI, fx, .66, fz, .34, .7, .16, 16);
        for (let i = 0; i < 16; i++) { const a = i / 16 * PI * 2, b = (i + 1) / 16 * PI * 2, p = (t, y) => [fx + Math.sin(t) * .72, y, fz + Math.cos(t) * .72], u = i / 16 * 2, v = (i + 1) / 16 * 2; P.nel(PILT, p(a, .82), p(b, .82), p(b, 1.42), p(a, 1.42), [Math.sin((a + b) / 2), 0, Math.cos((a + b) / 2)], [[u, 0], [v, 0], [v, 1], [u, 1]]); P.nel(RI, p(a, 1.42), p(b, 1.42), [fx + Math.sin(b) * .55, 1.42, fz + Math.cos(b) * .55], [fx + Math.sin(a) * .55, 1.42, fz + Math.cos(a) * .55], [0, 1, 0]); P.kolm(0x6a8a9a, [fx + Math.sin(a) * .55, 1.38, fz + Math.cos(a) * .55], [fx + Math.sin(b) * .55, 1.38, fz + Math.cos(b) * .55], [fx, 1.38, fz], [0, 1, 0]); }
        PILT.map.wrapS = THREE.RepeatWrapping; K.ring(fx, fz, 1, 0, 1.6);
        // pews, altar, pulpit, the old bar for the door
        K.kobar('kirikupink', [-8, -6, -4, -2, 0, 2, 4].flatMap(x => [[x, -4.1, H2], [x, 2.9, H2]]), { w: 3.6, col: 0x8a6844 });
        K.iste(-4, -3.4, H2, { h: .45 }); K.iste(0, 2.4, H2, { h: .45 });
        P.kast(0xcac2ac, 18.2, .17, -3.8, 19.2, 1.25, -1.4); P.kast(0xf4f0e4, 18.12, 1.25, -3.9, 19.28, 1.33, -1.3); tk(18.1, -4, 19.4, -1.2, 1.6);
        P.kast(PU, 20.5, 1.5, -2.7, 20.62, 4.6, -2.5); P.kast(PU, 20.5, 3.6, -3.5, 20.62, 3.8, -1.7);
        for (const z of [-3.5, -1.7]) { P.toru(0xc8a040, 18.7, 1.33, z, .09, .04, .35, 6); P.toru(0xfff0c0, 18.7, 1.68, z, .035, .035, .25, 5); P.toru(0xffb040, 18.7, 1.93, z, .03, 0, .09, 5); }
        { const x = 7.6, z = -5.4; P.toru(PU, x, 0, z, .3, .22, 1.3, 8); P.toru(0x7a4a28, x, 1.3, z, .32, .85, .35, 8, PI / 8); P.toru(PU, x, 1.65, z, .85, .85, .9, 8, PI / 8); P.toru(0xc8a040, x, 2.55, z, .92, .92, .08, 8, PI / 8); K.ring(x, z, .9, 0, 3); }
        P.kast(PU, -18.9, 1, 1.4, -18.75, 1.22, 4); for (const z of [1.6, 3.8]) P.kast(0x2c2c30, -19.2, .9, z - .06, -18.8, 1.32, z + .06);
        P.lopp(); K.valgus(-13, 6, -.6, 0xfff4dc, 10, 18); K.valgus(0, 7, -.6, 0xfff4dc, 10, 18); K.valgus(16, 5.5, -2.6, 0xffe4b4, 9, 15);
        const giid = K.inimene({ x: -15.6, z: -2.6, a: H2 * .8, nimi: 'giid Aune', pose: 'seisab', jutt: ['see vaat on 13. sajandist', 'raiutud nii ilusti, et lausa kade', 'võlvid on valged ja kõrged', 'apsiid ehitati kandiliseks hiljem', 'sosista, kaja võimendab'], look: { top: 0x3c5a6a, hair: 0x8a5a34, glasses: 1, age: 47, female: 1 } });
        const VAAT = ['kaarekeste all seisavad mehikesed', 'ühel on kindlasti Torja nägu', 'all vahivad neli pead', 'kaheksasada aastat ja ikka terve'];
        K.tegu({ id: 'vaat', x: fx, z: fz, r: 2, label: 'Uuri ristimisvaati', fn: () => { const n = o.vaat = (o.vaat || 0) + 1; say(VAAT[(n - 1) % 4], 2.6); S.heli(K, 'sammud'); if (n == 4) { G().add(150, 'uurisid vaadi ringi läbi'); G().say(giid, 'tiir peale, väga tubli', 2.4); } } });
        K.tegu({ id: 'vesi', x: fx, z: fz + 1.6, r: .9, label: 'Kasta näpp vette', fn: () => { say(K.pick(['jääkülm!', 'nüüd olen puhtam', 'ema oleks rahul']), 2.4); G().hiljem(1.6, () => G().say(giid, 'ainult näpp, mitte pea', 2.4)); if (!o.vesi) { o.vesi = 1; G().add(40, 'kastsid näpu ära'); } } });
        K.tegu({ id: 'riiv', x: -17.8, z: 2.7, r: 1.4, label: 'Proovi riivi', fn: () => say(K.pick(['palk ees, keegi sisse ei saa', 'raske kui opeli käigukast', 'kindluse värk']), 2.4) });
        K.tegu({ id: 'laul', x: 12.5, z: -2.6, r: 1.8, label: 'Ümise vaikselt', fn: () => { G().fx?.('choir'); say('mmm mmm mmmm', 2.4); G().hiljem(3, () => say('see võlv laulab kaasa', 2.4)); if (!o.laul) { o.laul = 1; G().add(70, 'ümisesid võlvi all'); } } });
      } }
    }, tapp: []
  });
}
