// Sadamateater, Soola 5b by the Emajõgi: the dark ribbed box of the harbour theatre with its glass entrance and red name; inside the foyer with the cloakroom and buffet and the black hall with rows of seats, the stage and two actors. Frame: the front, +z south-east.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    const sein = (m, [ax, az], [bx, bz], y0, y1, w = 4, h = 4) => { const L = Math.hypot(bx - ax, bz - az) / w; nel(m, [ax, y0, az], [bx, y0, bz], [bx, y1, bz], [ax, y1, az], [[0, y0 / h], [L, y0 / h], [L, y1 / h], [0, y1 / h]]); };
    return {
      kolm, nel, sein,
      kast(m, x0, y0, z0, x1, y1, z1) { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      toru(m, x, y, z, r0, r1, h, n = 8, a0 = 0) { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } },
      lagi(m, pts, y) { for (const t of T.ShapeUtils.triangulateShape(pts.map(p => new T.Vector2(p[0], p[1])), [])) { const [a, b, c] = t.map(i => [pts[i][0], y, pts[i][1]]), up = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]); up > 0 ? kolm(m, a, b, c) : kolm(m, a, c, b); } },
      pilt(m, u, x, y, z, a, w, h) { const c = Math.cos(a) * w / 2, s = Math.sin(a) * w / 2; nel(m, [x - c, y, z + s], [x + c, y, z - s], [x + c, y + h, z - s], [x - c, y + h, z + s], u); },
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } B.clear(); }
    };
  };
  const servad = (pts, fn) => pts.forEach((a, i) => { const b = pts[(i + 1) % pts.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L > .05) fn(a, b, L, Math.atan2(a[1] - b[1], b[0] - a[0]), i); });
  const tokked = (K, pts, h, y = -2) => servad(pts, (a, b, L, q) => K.kastR((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, q, L / 2, .2, y, h, null, true));
  const ruum = (K, P, x0, z0, x1, z1, h, ms, mp, ml, w = 4) => {
    K.pind(x0, z0, x1, z1, 0); P.nel(mp, [x0, 0, z1], [x1, 0, z1], [x1, 0, z0], [x0, 0, z0], [[0, 0], [(x1 - x0) / w, 0], [(x1 - x0) / w, (z1 - z0) / w], [0, (z1 - z0) / w]]); P.nel(ml, [x0, h, z0], [x1, h, z0], [x1, h, z1], [x0, h, z1]);
    for (const [a, b] of [[[x0, z0], [x1, z0]], [[x1, z0], [x1, z1]], [[x1, z1], [x0, z1]], [[x0, z1], [x0, z0]]]) P.sein(ms, a, b, 0, h, w, w);
    K.takista(x0 - .4, 0, z0 - .4, x0, h, z1 + .4); K.takista(x1, 0, z0 - .4, x1 + .4, h, z1 + .4); K.takista(x0, 0, z0 - .4, x1, h, z0); K.takista(x0, 0, z1, x1, h, z1 + .4);
  };
  const pingp = (K, P, x, z, w, col, jalg) => { P.kast(col, x - w / 2, .4, z - .18, x + w / 2, .46, z + .18); for (const i of [-1, 1]) P.kast(jalg, x + i * (w / 2 - .15) - .05, 0, z - .14, x + i * (w / 2 - .15) + .05, .4, z + .14); };
  const ost = (K, muuja, id, n, hind, col, w, h, o = {}) => {
    const G = K.G; if (G.S.hand) return G.say(G.P, 'käed on täis', 2), 0; if (hind && !G.maksa?.(hind)) return G.say(muuja || G.P, 'raha on otsas', 2.2), 0;
    if (id != 'beer' && G.item) { G.item[id] ||= { n, joob: o.joob || 0, sook: o.sook, make: () => { const g = new T.Group(); g.add(new T.Mesh(new T.CylinderGeometry(w, w * .8, h, 8), K.mat(col))); return g; } }; } o.sook ? G.drink?.(id) : G.take?.(id); return 1;
  };
  const hiljem = (K, s, f) => K.G?.hiljem?.(s, f);
  const L = [[17.1, -.6], [-17, .6], [-17.9, -23.3], [-10.7, -23.4], [-10.7, -24.1], [16.3, -25.2]].reverse();
  let PL, AT;
  const pildid = K => {
    if (PL) return;
    PL = K.tex(128, 128, g => { g.fillStyle = '#33343a'; g.fillRect(0, 0, 128, 128); for (let x = 0; x < 128; x += 16) { g.fillStyle = '#44464e'; g.fillRect(x, 0, 5, 128); g.fillStyle = '#202126'; g.fillRect(x + 11, 0, 3, 128); } g.fillStyle = '#26272c'; g.fillRect(0, 126, 128, 2); });
    PL.map.wrapS = PL.map.wrapT = T.RepeatWrapping;
    AT = K.tex(512, 256, g => {
      const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, t = (x, y, w, q, z, c) => { g.fillStyle = c; g.font = `bold ${z}px Arial,sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, x, y, w); };
      F('#b02024', 0, 0, 512, 72); t(256, 39, 490, 'SADAMATEATER', 56, '#fff');
      F('#20242c', 0, 72, 128, 184); F('#e8b868', 8, 80, 112, 168); g.fillStyle = 'rgba(120,180,200,.45)'; g.fillRect(8, 80, 112, 168); for (const x of [8, 62, 116]) F('#c8ccd0', x, 80, 5, 168); F('#c8ccd0', 8, 80, 112, 5); F('#c8ccd0', 52, 160, 5, 40); F('#c8ccd0', 71, 160, 5, 40);
      F('#f0e8d8', 128, 72, 128, 184); F('#1c1c22', 134, 78, 116, 172); t(192, 104, 100, 'HAMLET', 26, '#fff'); t(192, 132, 100, 'PAADIS', 24, '#e04038'); g.fillStyle = '#d8d0c0'; g.beginPath(); g.arc(192, 180, 26, 0, 7); g.fill(); F('#1c1c22', 180, 172, 8, 10); F('#1c1c22', 196, 172, 8, 10); t(192, 232, 100, 'täna kell 19', 15, '#bbb');
      F('#f0e8d8', 256, 72, 128, 184); F('#1c5a6a', 262, 78, 116, 172); t(320, 110, 100, 'EMAJÕE', 24, '#fff'); t(320, 138, 100, 'KOLE KALA', 20, '#f4c040'); g.fillStyle = '#f4c040'; g.beginPath(); g.ellipse(318, 190, 36, 17, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(348, 190); g.lineTo(372, 170); g.lineTo(372, 210); g.fill(); F('#111', 294, 182, 7, 7); t(320, 232, 100, 'lastele ka', 15, '#cde');
      F('#181818', 384, 72, 128, 64); t(448, 104, 116, 'KASSA · GARDEROOB', 16, '#f0c040');
    });
    AT.emissive = new T.Color(0xffffff); AT.emissiveMap = AT.map; AT.emissiveIntensity = .2;
  };
  const U = (x, y, w, h) => [[(x + 1) / 512, 1 - (y + h - 1) / 256], [(x + w - 1) / 512, 1 - (y + h - 1) / 256], [(x + w - 1) / 512, 1 - (y + 1) / 256], [(x + 1) / 512, 1 - (y + 1) / 256]];
  const C = { nimi: U(0, 0, 512, 72), klaas: U(0, 72, 128, 184), p1: U(128, 72, 128, 184), p2: U(256, 72, 128, 184), kassa: U(384, 72, 128, 64) };

  Koht({
    id: 'tartu_sadamateater', nimi: 'Sadamateater', x: 117928.6, z: 113734.8, a: PI / 4, r: 34, kaugus: 400, etak: [5692760], takso: [117934.5, 113741, -2.36],
    valis(K) {
      pildid(K); const P = Pliiats(K), G = () => K.G, ees = x => .12 - .035 * x;
      servad(L, (a, b) => { P.sein(PL, a, b, -2, 11.6, 2, 4); P.sein(0x8a8c92, a, b, 11.6, 12.1, 1, 1); });
      P.lagi(0x50525a, L, 11.9); tokked(K, L, 12);
      for (let x = -7.5; x < 7.5; x += 2.5) P.pilt(AT, C.klaas, x + 1.25, 0, ees(x + 1.25), .035, 2.5, 3.8);
      P.kast(0xd8dade, -7.8, 3.8, -.4, 7.8, 4.15, 2.2); for (const x of [-7.6, 7.6]) { P.kast(0x8a8c92, x - .07, 0, 2, x + .07, 3.8, 2.14); K.ring(x, 2.07, .15, -1, 3.8); }
      K.kastR(0, -.05, .035, 7.6, .2, -2, 4, null, true);
      P.pilt(AT, C.nimi, 0, 5.3, ees(0), .035, 14, 1.97);
      for (const x of [-13.6, -10.4]) P.pilt(AT, x < -12 ? C.p1 : C.p2, x, 1, ees(x), .035, 2.2, 3.15);
      for (const x of [10.4, 13.6]) P.pilt(AT, x < 12 ? C.p2 : C.p1, x, 1, ees(x), .035, 2.2, 3.15);
      for (const x of [-15, -12, 12, 15]) P.kast(0xb02024, x - .12, 6.4, -.3, x + .12, 11, .5);
      for (const x of [-5, 0, 5]) P.toru(K.mat(0xffe0a0, { emissive: 0xffc060 }), x, 3.72, 1.4, .18, .18, .08, 8);
      P.lopp();
      K.uks(0, .5, 0, { to: 'fuajee', label: 'Mine teatrisse', w: 3 });
      K.tegu({ id: 'kuulutus', x: -10.4, z: 1.8, r: 1.5, label: 'Loe kuulutust', fn: () => G().say(G().P, K.pick(['kala mängib peaosa', 'vaheaeg on tasuline v', 'Hamlet sõidab paadiga']), 2.4) });
    },
    sees: {
      fuajee: { h: 4.2, valgus: { taevas: 0xfff0dc, maa: 0x6a5a50, jou: 1.7 }, tee(K) {
        pildid(K); const P = Pliiats(K), o = K.o, G = () => K.G;
        ruum(K, P, -13, -8, 13, -.5, 4.2, 0xb8b0a4, 0x6a5848, 0xe0dcd4);
        for (let x = -12; x < 13; x += 2) P.kast(0x5a4a3c, x, .002, -8, x + .04, .006, -.5);
        for (let x = -3; x < 3; x += 2) P.pilt(AT, C.klaas, x + 1, 0, -.52, PI, 2, 3);
        K.uks(0, -.9, PI, { to: null, label: 'Mine õue', w: 3 });
        P.pilt(AT, C.klaas, -9, 0, -7.98, 0, 2, 2.9); P.pilt(AT, C.nimi, -9, 3.1, -7.97, 0, 3.6, .5); K.uks(-9, -7.6, 0, { to: 'saal', label: 'Mine saali', w: 1.8 });
        P.pilt(AT, C.p1, -3, .9, -7.98, 0, 1.6, 2.3); P.pilt(AT, C.p2, 0, .9, -7.98, 0, 1.6, 2.3);
        P.kast(0x4a2a1c, 7.6, 0, -6.4, 8.4, 1.05, -1.8); K.takista(7.6, 0, -6.4, 8.4, 1.1, -1.8); P.pilt(AT, C.kassa, 12.98, 2.6, -4, -H2, 3, 1.3);
        P.kast(0x5a5a60, 11.6, 1.7, -7, 11.7, 1.8, -1.4); for (let z = -6.6; z < -1.5; z += .55) { P.kast(K.pick([0x2a3a6a, 0x6a2a2a, 0x2a5a3a, 0x3a3a3a, 0x8a6a3a]), 11.45, .8, z - .2, 11.85, 1.7, z + .2); P.toru(0x222220, 11.65, 1.7, z, .03, .03, .1, 4); }
        K.asi('baarilett', 4.5, -7.2, 0, { w: 3.2 }); for (const x of [3.6, 4.2, 4.8, 5.4]) { P.toru(0xe8d070, x, 1.1, -7.1, .03, .06, .2, 7); }
        for (const [x, z] of [[-3, -4], [2, -4.4]]) { P.toru(0x222220, x, 0, z, .3, .05, .06, 10); P.toru(0x222220, x, 0, z, .05, .05, 1.05, 6); P.toru(0xd8d4cc, x, 1.05, z, .45, .45, .05, 12); P.toru(0xe8c860, x + .15, 1.1, z, .03, .06, .18, 7); K.ring(x, z, .46, 0, 1.15); }
        for (const x of [-12.2]) { pingp(K, P, x, -3, 1.2, 0x8a2a24, 0x222220); K.iste(x, -3, H2, { h: .46 }); }
        P.lopp(); K.valgus(-4, 3.6, -4, 0xffe0b0, 9, 14); K.valgus(7, 3.4, -4, 0xffe0b0, 8, 12);
        const riie = K.inimene({ x: 10.2, z: -3.6, a: -H2, pose: 'tootab', nimi: 'garderoobitädi Silvi', look: { top: 0x3a3a4a, hair: 0xc0bcb4, female: 1, age: 66 }, jutt: ['numbrit ära kaota', 'jope jääb siia, pudel ka', 'viimane kord jäeti üks vanaema', 'saalis ei räägita. saalis köhitakse'] });
        const puhv = K.inimene({ x: 4.5, z: -7.75, a: 0, pose: 'tootab', nimi: 'puhvetipidaja Karl', look: { top: 0x1c1c22, hair: 0x5a3a20, age: 29 }, jutt: ['šampus on vaheajaks', 'võileib on eilsest etendusest', 'kohvi äratab teise vaatuse'] });
        K.tegu({ id: 'jope', x: 6.8, z: -4, r: 1.5, label: 'Anna jope hoiule', fn: () => { const g = G(); g.say(riie, o.jope ? 'sul on juba number' : 'number on 13, palun', 2.4); if (!o.jope) { o.jope = 1; g.add(20, 'andsid jope hoiule'); } } });
        K.tegu({ id: 'samp', x: 4.5, z: -6.2, r: 1.4, label: 'Osta šampus 5 €', fn: () => { const g = G(); if (g.who == 'habe') return g.say(puhv, 'sulle viin, mitte mullid', 2.4); if (ost(K, puhv, 'teatrisampus', 'klaas šampust', 5, 0xe8d070, .05, .18, { joob: 8 })) g.say(puhv, 'vaheaja terviseks', 2.2); } });
        K.tegu({ id: 'pilet', x: 6.8, z: -2.4, r: 1.3, label: 'Osta pilet 8 €', on: () => !o.pilet, fn: () => { const g = G(); if (!g.maksa?.(8)) return g.say(riie, 'raha pole, kiika ukse vahelt', 2.6); o.pilet = 1; g.say(riie, 'rida kaks, koht kolm', 2.4); g.add(40, 'ostsid teatripileti'); } });
      } },
      saal: { h: 8, valgus: { taevas: 0xc8c4e0, maa: 0x584850, jou: 1.8 }, tee(K) {
        pildid(K); const P = Pliiats(K), o = K.o, G = () => K.G;
        ruum(K, P, -15, -23, 15, -8.4, 8, 0x17171b, 0x221e20, 0x0e0e12);
        P.pilt(AT, C.klaas, -12, 0, -8.42, PI, 1.8, 2.8); K.uks(-12, -8.8, PI, { to: 'fuajee', label: 'Mine fuajeesse', w: 1.8 });
        for (const [z, y] of [[-10.6, .5], [-12.4, .25], [-14.2, 0]]) {
          if (y) { P.kast(0x2c2628, -8, 0, z - .9, 8, y, z + .9); K.pind(-8, z - .9, 8, z + .9, y); }
          for (let x = -7; x <= 7; x += 1.4) { if (Math.abs(x) < .5) continue; P.kast(0x9a2428, x - .32, y + .36, z - .24, x + .32, y + .46, z + .22); P.kast(0x8a2024, x - .32, y + .46, z + .16, x + .32, y + .95, z + .26); P.kast(0x222226, x - .05, y, z - .04, x + .05, y + .36, z + .04); K.iste(x, z, PI, { h: .46, y }); }
        }
        P.kast(0x3a2a20, -10, 0, -23, 10, .5, -17.6); K.pind(-10, -23, 10, -17.6, .5); for (let x = -9; x < 10; x += 1) P.kast(0x2a1e16, x, .5, -23, x + .03, .503, -17.6);
        for (const s of [-1, 1]) { for (let i = 0; i < 5; i++) P.kast(i % 2 ? 0x6a1418 : 0x8a1c20, s * (10 - i * .5) - .25, .5, -22.6 + (i % 2) * .2, s * (10 - i * .5) + .25, 6.4, -22.3 + (i % 2) * .2); K.takista(Math.min(s * 7.8, s * 10.3), 0, -22.8, Math.max(s * 7.8, s * 10.3), 6, -22); }
        P.kast(0x7a181c, -10.3, 6.2, -22.6, 10.3, 7.2, -22.2);
        P.kast(0x7a5434, -1.9, .9, -22, 1.9, 1.4, -21); for (const x of [-1.9, 1.9]) P.kolm(0x7a5434, [x, .9, -21.5], [x + Math.sign(x) * .8, 1.5, -21.5], [x, 1.4, -21.5]); P.toru(0x4a3020, 0, 1.4, -21.5, .04, .04, 2.6, 6); P.kolm(0xf0e8d8, [.05, 4, -21.5], [.05, 1.8, -21.5], [1.6, 1.8, -21.5]); K.takista(-2, 0, -22, 2, 2, -21);
        P.kast(0x222226, -13, 7.3, -15.6, 13, 7.45, -15.4); for (const [x, c] of [[-6, 0xffd0a0], [-2, 0xa0c0ff], [2, 0xffa0a0], [6, 0xffe0b0]]) { P.toru(0x222226, x, 6.8, -15.5, .28, .18, .5, 8); P.toru(K.mat(c, { emissive: c }), x, 6.76, -15.5, .2, .2, .04, 8); }
        P.lopp(); K.valgus(0, 5, -19, 0xffd8a8, 14, 16); K.valgus(-11, 3, -11, 0x8090c0, 5, 10); K.valgus(9, 3, -12, 0x8090c0, 4, 10);
        const ham = K.inimene({ x: -2.6, z: -19.4, y: .5, a: .4, pose: 'seisab', nimi: 'näitleja Rasmus', look: { top: 0x15151a, hair: 0xd8b060, age: 27 }, jutt: ['juua või mitte juua', 'kes mu teksti ära sõi', 'ära mind praegu sega, ma suren'] });
        const of = K.inimene({ x: 2.6, z: -19.6, y: .5, a: -.4, pose: 'seisab', nimi: 'näitleja Kertu', look: { top: 0xe8e4dc, hair: 0x7a3a1a, female: 1, age: 24 }, jutt: ['ma upun järgmises vaatuses', 'paat ei ole päris', 'publik magab, mängi kõvemini'] });
        K.tegu({ id: 'plaksuta', x: -11, z: -14, r: 2, label: 'Plaksuta', fn: () => { const g = G(); g.cheer?.(g.P); g.say(ham, K.pick(['tänan, ma pole veel lõpetanud', 'liiga vara, aga tore', 'BRAAVO mulle']), 2.4); } });
        K.tegu({ id: 'vaata', x: 0, z: -15.8, r: 2.2, label: 'Vaata etendust', fn: () => { const g = G(); o.vaatus = (o.vaatus || 0) % 3 + 1; const l = [[ham, 'juua või mitte juua'], [of, 'joo pigem vett, prints'], [ham, 'vesi on Emajões, ei taha']]; l.forEach(([w, t], i) => hiljem(K, i * 2.4, () => g.say(w, o.vaatus == 1 ? t : [['kus on aer', 'sa istud selle peal', 'see seletab palju'], ['ma näen vaimu', 'see on valgustaja', 'ta on ikka kahvatu']][o.vaatus - 2][i], 2.3))); if (!o.nahtud) { o.nahtud = 1; hiljem(K, 7.4, () => g.add(90, 'vaatasid teatrit')); } } });
        K.tegu({ id: 'lavale', x: 0, z: -18.6, y: .5, r: 1.6, label: 'Ütle oma repliik', fn: () => { const g = G(), n = o.repl = (o.repl || 0) + 1; g.say(g.P, ['KUS MU OPEL ON', 'ma unustasin teksti', 'tere ema, olen teatris'][(n - 1) % 3], 2.6); hiljem(K, 2.4, () => g.say(of, K.pick(['see pole selles näidendis', 'tugev esitus', 'lavalt maha, härra']), 2.4)); if (n == 1) g.add(70, 'käisid laval'); } });
      } }
    }, tapp: []
  });
}
