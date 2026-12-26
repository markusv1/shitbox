// Hotell Torpat, Soola 6 by the Emajõgi: the six storey grey and glass river hotel with a tall glazed ground floor, the entrance in the corner of the wing and a restaurant terrace at the river end; inside the lobby with the reception and restaurant and a room upstairs with a bed. Frame: the entrance, +z south-east.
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
  const laud = (K, P, x, z, w, d, h, col, jalg) => { P.kast(col, x - w / 2, h - .06, z - d / 2, x + w / 2, h, z + d / 2); for (const i of [-1, 1]) for (const j of [-1, 1]) P.kast(jalg, x + i * (w / 2 - .12) - .04, 0, z + j * (d / 2 - .12) - .04, x + i * (w / 2 - .12) + .04, h - .06, z + j * (d / 2 - .12) + .04); K.takista(x - w / 2, 0, z - d / 2, x + w / 2, h, z + d / 2); };
  const ost = (K, muuja, id, n, hind, col, w, h, o = {}) => {
    const G = K.G; if (G.S.hand) return G.say(G.P, 'käed on täis', 2), 0; if (hind && !G.maksa?.(hind)) return G.say(muuja || G.P, 'raha on otsas', 2.2), 0;
    if (id != 'beer' && G.item) { G.item[id] ||= { n, joob: o.joob || 0, sook: o.sook, make: () => { const g = new T.Group(); g.add(new T.Mesh(new T.CylinderGeometry(w, w * .8, h, 8), K.mat(col))); return g; } }; } o.sook ? G.drink?.(id) : G.take?.(id); return 1;
  };
  const L = [[18.7, -33.6], [18.7, 35.7], [2.9, 35.7], [2.8, 0], [-1.4, 0], [-11.8, -33.4], [17, -35.7], [18.2, -35.2]].reverse();
  let HI, AT;
  const pildid = K => {
    if (HI) return;
    HI = K.tex(128, 128, g => { g.fillStyle = '#b4b8bc'; g.fillRect(0, 0, 128, 128); g.fillStyle = '#989ca2'; g.fillRect(0, 0, 128, 6); g.fillRect(0, 0, 3, 128); g.fillStyle = '#5a6068'; g.fillRect(10, 30, 108, 76); const q = g.createLinearGradient(0, 30, 128, 106); q.addColorStop(0, '#8fb0c8'); q.addColorStop(.5, '#3c5468'); q.addColorStop(1, '#5a7890'); g.fillStyle = q; g.fillRect(14, 34, 100, 68); g.fillStyle = '#c8ccd0'; g.fillRect(62, 34, 4, 68); });
    HI.map.wrapS = HI.map.wrapT = T.RepeatWrapping;
    AT = K.tex(512, 256, g => {
      const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, t = (x, y, w, q, z, c) => { g.fillStyle = c; g.font = `${z}px Georgia,serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, x, y, w); };
      F('#1c2c44', 0, 0, 512, 72); t(256, 39, 480, 'HOTELL TORPAT', 52, '#f0e4c0');
      F('#30343a', 0, 72, 128, 184); F('#6a8aa0', 4, 76, 120, 180); F('#a8c0d0', 4, 76, 40, 90); for (const x of [4, 62, 119]) F('#e0e4e8', x, 76, 5, 180); F('#e0e4e8', 4, 76, 120, 4); F('#e0e4e8', 4, 130, 120, 3); F('#d8b050', 52, 172, 5, 30); F('#d8b050', 72, 172, 5, 30);
      F('#2a4a60', 128, 72, 256, 184); const q = g.createLinearGradient(0, 72, 0, 256); q.addColorStop(0, '#9cc4e0'); q.addColorStop(.6, '#e8c890'); q.addColorStop(.62, '#3a5a68'); q.addColorStop(1, '#20383f'); g.fillStyle = q; g.fillRect(136, 80, 240, 168); g.strokeStyle = '#e8e4dc'; g.lineWidth = 5; g.beginPath(); g.moveTo(160, 182); g.quadraticCurveTo(256, 112, 352, 182); g.stroke(); F('#f0ece4', 253, 80, 6, 168);
      F('#1c2c44', 384, 72, 128, 64); t(448, 104, 116, 'RESTORAN', 24, '#f0e4c0');
    });
    AT.emissive = new T.Color(0xffffff); AT.emissiveMap = AT.map; AT.emissiveIntensity = .2;
  };
  const U = (x, y, w, h) => [[(x + 1) / 512, 1 - (y + h - 1) / 256], [(x + w - 1) / 512, 1 - (y + h - 1) / 256], [(x + w - 1) / 512, 1 - (y + 1) / 256], [(x + 1) / 512, 1 - (y + 1) / 256]];
  const C = { nimi: U(0, 0, 512, 72), klaas: U(0, 72, 128, 184), aken: U(0, 74, 128, 94), vaade: U(128, 72, 256, 184), rest: U(384, 72, 128, 64) };

  Koht({
    id: 'tartu_dorpat', nimi: 'Hotell Torpat', x: 117823.5, z: 113837.8, a: PI / 4, r: 55, kaugus: 420, etak: [5694660], takso: [117822, 113859, 2.36],
    kauge(K) { pildid(K); const P = Pliiats(K); for (const [a, b] of [[[2.8, 35.7], [18.7, 35.7]], [[18.7, 35.7], [18.7, -34]], [[18.7, -34], [-11.8, -34]], [[-11.8, -34], [2.8, 0]], [[2.8, 0], [2.8, 35.7]]]) P.sein(0xa8acb2, a, b, -1, 23, 1, 1); P.lagi(0x5a5e66, L, 23); P.lopp(); },
    valis(K) {
      pildid(K); const P = Pliiats(K), G = () => K.G, o = K.o;
      servad(L, (a, b, n) => {
        const nx = (a[1] - b[1]) / n, nz = (b[0] - a[0]) / n, turn = Math.atan2(nx, nz);
        P.sein(0x565a62, a, b, -2, .4, 1, 1);
        P.sein(HI, a, b, 4.2, 22.2, Math.max(1, n / Math.max(1, Math.round(n / 3))), 3);
        P.sein(0x3c4650, a, b, .4, 3.8, 1, 1); P.sein(0xe4e6ea, a, b, 3.8, 4.2, 1, 1); P.sein(0x6a6e76, a, b, 22.2, 23, 1, 1);
        for (let i = 0, m = Math.floor(n / 2.6); i < m; i++) { const f = (i + .5) / m, x = a[0] + (b[0] - a[0]) * f, z = a[1] + (b[1] - a[1]) * f; if (!(Math.abs(x) < 4.2 && Math.abs(z) < 1)) P.pilt(AT, C.aken, x + nx * .06, .4, z + nz * .06, turn, n / m * .86, 3.3); }
      });
      P.lagi(0x5a5e66, L, 23); tokked(K, L, 23);
      P.kast(0x8a8e96, 6, 23, -20, 14, 25, 0);
      for (const x of [-.55, .55]) P.pilt(AT, C.klaas, x + .7, 0, .08, 0, 1.1, 2.8);
      P.kast(0x1c2c44, -1.4, 3.1, 0, 2.8, 3.35, 2.4); K.ring(-1.25, 2.3, .08, -1, 3.1); P.toru(0xb8bcc0, -1.25, 0, 2.3, .07, .07, 3.1, 8);
      P.pilt(AT, C.nimi, .7, 3.45, 2.42, 0, 4.2, .62);
      P.pilt(AT, C.nimi, 2.94, 18.4, 19, -H2, 14, 1.97);
      P.pilt(AT, C.nimi, 3.3, 19.6, -35.02, PI + .137, 12, 1.7);
      { const nx = -.955, nz = .297; P.pilt(AT, C.rest, -7.9 + nx * .1, 3.2, -20.9 + nz * .1, Math.atan2(nx, nz), 2.4, .8); }
      K.uks(.7, .5, 0, { to: 'fuajee', label: 'Mine hotelli', w: 2.2 });
      K.pind(-6, -44.5, 14, -36.2, .06); P.kast(0x8a6a48, -6, -1, -44.5, 14, .06, -36.2);
      for (let x = -5; x < 14; x += 2) { P.kast(0x565a62, x - .03, .06, -44.45, x + .03, 1, -44.39); } P.kast(0x565a62, -6, 1, -44.46, 14, 1.06, -44.38); K.takista(-6, -1, -44.55, 14, 1.1, -44.35);
      for (const x of [-2, 4, 10]) { P.toru(0x222220, x, .06, -40.5, .03, .03, 2.3, 6); P.toru(0x1c5a7a, x, 2.1, -40.5, 1.3, .05, .5, 8); P.toru(0xd8d4cc, x, .76, -40.5, .5, .5, .05, 12); K.ring(x, -40.5, .5, -1, .9); for (const s of [-1, 1]) { P.kast(0x4a3020, x + s * .95 - .22, .06, -40.72, x + s * .95 + .22, .5, -40.28); P.kast(0x4a3020, x + s * 1.17 - .04, .5, -40.72, x + s * 1.17 + .04, 1, -40.28); K.iste(x + s * .95, -40.5, -s * H2, { h: .44, y: .06 }); } }
      P.lopp();
      const kel = K.inimene({ x: 7, z: -38, y: .06, a: -.3, nimi: 'kelner Robin', look: { top: 0xe8e4dc, hair: 0x2a1a10, age: 23 }, jutt: ['jõgi on tasuta, kohv ei ole', 'kalda pealt näeb lodja', 'pardid ei maksa kunagi'] });
      K.tegu({ id: 'kohv', x: 7, z: -39.3, y: .06, r: 1.3, label: 'Telli kohv 3 €', fn: () => { const g = G(); if (ost(K, kel, 'torpat_kohv', 'tass kohvi', 3, 0xf0ece4, .05, .1)) { g.say(kel, 'kuum, ära kalla', 2); if (!o.kohv) { o.kohv = 1; g.add(30, 'kohv jõe ääres'); } } } });
    },
    sees: {
      fuajee: { h: 3.8, valgus: { taevas: 0xfff0dc, maa: 0x706050, jou: 1.7 }, tee(K) {
        pildid(K); const P = Pliiats(K), o = K.o, G = () => K.G;
        ruum(K, P, -4, -16, 14, -.3, 3.8, 0xd0c8ba, 0x8a7a68, 0xf0ece4);
        for (let x = -4; x < 14; x += 1.5) for (let z = -16, i = Math.round(x / 1.5) & 1; z < -.3; z += 1.5, i ^= 1) if (i) P.kast(0x6e604e, x, .001, z, Math.min(14, x + 1.5), .005, Math.min(-.3, z + 1.5));
        for (const x of [.15, 1.25]) P.pilt(AT, C.klaas, x, 0, -.32, PI, 1.1, 2.8); K.uks(.7, -.7, PI, { to: null, label: 'Mine õue', w: 2.2 });
        for (let z = -14; z < -2; z += 3) P.pilt(AT, C.vaade, -3.98, .7, z, H2, 2.6, 1.9);
        P.kast(0x4a3020, 9.6, 0, -6.6, 10.4, 1.05, -2.4); P.kast(0x2a2a30, 9.55, 1.05, -6.65, 10.45, 1.12, -2.35); K.takista(9.6, 0, -6.6, 10.4, 1.15, -2.4);
        P.pilt(AT, C.nimi, 13.98, 2.2, -4.5, -H2, 4, .56); P.toru(0xd8b050, 9.9, 1.12, -3, .09, .02, .09, 8);
        for (let z = -6; z <= -3; z += .5) for (const y of [1.3, 1.65]) P.kast(0x8a6a3a, 13.8, y, z - .18, 13.98, y + .25, z + .18);
        P.kast(0x8a8e96, 11.8, 0, -15.98, 13.4, 2.4, -15.8); for (const x of [12.25, 12.95]) P.kast(0xc8ccd0, x - .33, .02, -15.8, x + .33, 2.2, -15.76); K.uks(12.6, -15.2, 0, { to: 'tuba', label: 'Mine liftiga tuppa', w: 1.6 });
        for (const [x, z] of [[1, -11], [5, -11], [1, -14], [5, -14]]) { laud(K, P, x, z, 1, 1, .76, 0xf4f0e8, 0x4a3020); P.toru(0xe8d070, x + .2, .76, z, .03, .05, .2, 7); for (const s of [-1, 1]) { K.asi('tool', x + s * .85, z, -s * H2); K.iste(x + s * .85, z, -s * H2, { h: .46 }); } }
        K.asi('diivan', 6, -2, PI, { col: 0x2a4a6a }); K.iste(6, -2.1, PI, { h: .42 });
        K.asi('lill', -3.4, -1.2, 0); K.asi('lill', 13.3, -1, 0);
        P.lopp(); K.valgus(3, 3.4, -5, 0xffe0b0, 10, 14); K.valgus(5, 3.4, -12, 0xffd8a0, 9, 12);
        const adm = K.inimene({ x: 11.3, z: -4.4, a: -H2, pose: 'tootab', nimi: 'administraator Anett', look: { top: 0x1c2c44, hair: 0xc8a050, female: 1, age: 30 }, jutt: ['hommikusöök on kella kümneni', 'teie tuba on jõe pool', 'vannimantel ei ole kingitus', 'buss on akna all, ärge kartke'] });
        K.inimene({ x: 6.6, z: -14, a: -H2, pose: 'istub', nimi: 'ärimees lauas', look: { top: 0x50545c, hair: 0x8a8a84, age: 52 }, jutt: ['ma olen siin konverentsil', 'kolmas kohv, endiselt magan'] });
        K.tegu({ id: 'kell', x: 8.9, z: -3, r: 1.4, label: 'Löö kellukest', fn: () => { const g = G(), n = o.kelluke = (o.kelluke || 0) + 1; g.fx?.('clank'); g.say(adm, ['jah, ma näen teid', 'ma olen siinsamas', 'veel üks kord ja võtan ära'][Math.min(2, n - 1)], 2.4); if (n == 3) g.add(30, 'helistasid kellukest'); } });
        K.tegu({ id: 'hommik', x: 3, z: -12.5, r: 1.6, label: 'Söö hommikusööki 6 €', fn: () => { const g = G(); if (ost(K, adm, 'torpat_muna', 'praemuna', 6, 0xf4e890, .09, .04, { sook: 1 })) { g.say(g.P, 'kolm vorsti salaja taskusse', 2.6); if (!o.hommik) { o.hommik = 1; g.add(40, 'sõid rootsi lauast'); } } } });
      } },
      tuba: { h: 2.9, valgus: { taevas: 0xfff0e0, maa: 0x6a5a50, jou: 1.6 }, tee(K) {
        pildid(K); const P = Pliiats(K), o = K.o, G = () => K.G;
        ruum(K, P, 6, -34, 14, -27, 2.9, 0xd8d0c4, 0x54606e, 0xf4f2ec);
        P.pilt(AT, C.vaade, 10, .7, -33.98, 0, 4.4, 1.9); for (const x of [7.5, 12.5]) P.kast(0x8a2a3a, x - .2, .1, -33.95, x + .2, 2.8, -33.8);
        P.pilt(AT, C.klaas, 12.8, 0, -27.02, PI, 1.1, 2.4); K.uks(12.8, -27.4, PI, { to: 'fuajee', label: 'Mine alla', w: 1.1 });
        K.asi('voodi', 7.3, -30.5, H2, { w: 1.6, d: 2.1 }); K.asi('kummut', 13.6, -31, -H2); K.asi('telekas', 13.6, -31, -H2, { y: .85 }); K.asi('tugitool', 11.8, -32.6, -.4, { col: 0x2a4a6a }); K.iste(11.8, -32.6, -.4, { h: .42 });
        P.lopp(); K.valgus(10, 2.6, -30.5, 0xffe0b0, 7, 9);
        K.tegu({ id: 'vaade', x: 10, z: -32.8, r: 1.3, label: 'Vaata jõge', fn: () => { const g = G(); g.say(g.P, K.pick(['kaarsild paistab', 'part ujub, tark part', 'Emajõgi voolab, mina ei']), 2.4); if (!o.vaade) { o.vaade = 1; g.add(30, 'imetlesid jõevaadet'); } } });
        K.tegu({ id: 'hypa', x: 8.7, z: -30.5, r: 1.3, label: 'Hüppa voodile', fn: () => { const g = G(); g.cheer?.(g.P); g.say(g.P, K.pick(['VEDRUD ON HEAD', 'puhas lina, ime', 'ma ei lahku siit']), 2.2); G().varu.elu?.lahe(10); if (!o.hypa) { o.hypa = 1; g.add(20, 'proovisid voodit'); } } });
        K.tegu({ id: 'minibaar', x: 13, z: -29.6, r: 1.3, label: 'Uuri minibaari', fn: () => { const g = G(); if (o.baar) return g.say(g.P, 'tühi, mina tegin', 2); if (ost(K, null, 'beer', 0, 5)) { o.baar = 1; g.say(g.P, 'viis euri. röövimine', 2.4); } } });
      } }
    }, tapp: []
  });
}
