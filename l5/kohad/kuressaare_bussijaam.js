// Kuressaare bussijaam (1984): long low station of pale concrete, red brick plinth, dark flat roof slab, a tall glazed hall, a canopy over the platform, a bus to Tallinn; inside the waiting hall with ticket window, timetable and pies. Frame: the middle of the east wing, +z out to the platforms.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2, VA = 0xe8e4da, TEL = 0xa85a42, TUME = 0x2e3238, KL = 0x3a5868, RAUD = 0x34363b, PUU = 0x6a4628, KOLL = 0xe0b040;
  const Pliiats = K => {
    const B = new Map(), M = m => typeof m == 'number' ? K.mat(m) : m;
    const kolm = (m, a, b, c, u = [[0, 0], [1, 0], [1, 1]]) => { m = M(m); let q = B.get(m); if (!q) B.set(m, q = { p: [], u: [] }); q.p.push(...a, ...b, ...c); q.u.push(...u[0], ...u[1], ...u[2]); };
    const nel = (m, a, b, c, d, u = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { kolm(m, a, b, c, [u[0], u[1], u[2]]); kolm(m, a, c, d, [u[0], u[2], u[3]]); };
    return { kolm, nel,
      kast(m, x0, y0, z0, x1, y1, z1) { nel(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); nel(m, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); nel(m, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); nel(m, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]); nel(m, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); nel(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); },
      toru(m, x, y, z, r0, r1, h, n = 8, a0 = 0) { for (let i = 0; i < n; i++) { const a = a0 + i / n * PI * 2, b = a0 + (i + 1) / n * PI * 2, q = (r, t, k) => [x + Math.sin(t) * r, y + k, z + Math.cos(t) * r]; if (r1 > .001) { nel(m, q(r0, a, 0), q(r0, b, 0), q(r1, b, h), q(r1, a, h)); kolm(m, q(r1, a, h), q(r1, b, h), [x, y + h, z]); } else kolm(m, q(r0, a, 0), q(r0, b, 0), [x, y + h, z]); } },
      lopp() { for (const [m, q] of B) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(q.u, 2)); g.computeVertexNormals(); K.mesh(g, m); } } };
  };
  const cell = (x, y, w, h) => { const a = (x + 1) / 512, b = (x + w - 1) / 512, c = 1 - (y + h - 1) / 512, d = 1 - (y + 1) / 512; return [[a, c], [b, c], [b, d], [a, d]]; };
  const C = { silt: cell(0, 0, 512, 64), graafik: cell(0, 64, 256, 224), kassa: cell(256, 64, 256, 64), buss: cell(256, 128, 256, 64), kell: cell(256, 192, 96, 96), saiad: cell(352, 192, 160, 96), aken: cell(0, 288, 128, 160), uks: cell(128, 288, 128, 160) };
  let MA;
  const pildid = K => {
    if (MA) return;
    MA = K.tex(512, 512, g => {
      const F = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, t = (x, y, w, q, z, c) => { g.fillStyle = c; g.font = `bold ${z}px Arial,sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, x, y, w); };
      F('#fff', 0, 0, 512, 512); F('#2e3238', 0, 0, 512, 64); t(256, 34, 500, 'KURESSAARE BUSSIJAAM', 40, '#f4f0e4');
      F('#1e2a22', 0, 64, 256, 224); t(128, 84, 240, 'VÄLJUMISED', 24, '#ffd25a'); ['TALLINN ........ 14:00', 'ORISSAARE ...... 14:20', 'SÕRVE ........ reedeti', 'LEISI ............ eile', 'KÄRLA ......... varsti', 'MANDRILE ........ miks'].forEach((q, i) => t(128, 122 + i * 28, 240, q, 18, '#e8f0e0'));
      F('#8e3a2e', 256, 64, 256, 64); t(384, 97, 240, 'PILETIKASSA', 32, '#f8e8c0'); F('#f4f0e4', 256, 128, 256, 64); t(384, 161, 244, 'TALLINN', 44, '#c02a20');
      F('#e8e4da', 256, 192, 96, 96); g.fillStyle = '#2e3238'; g.beginPath(); g.arc(304, 240, 44, 0, 7); g.fill(); g.fillStyle = '#fafaf4'; g.beginPath(); g.arc(304, 240, 37, 0, 7); g.fill(); F('#2e3238', 302, 210, 4, 32); F('#2e3238', 302, 238, 24, 4);
      F('#5a3a22', 352, 192, 160, 96); ['PIRUKAS 2 €', 'KOHV 1,50 €', 'ILMA LIHATA 2 €'].forEach((q, i) => t(432, 214 + i * 26, 150, q, 19, '#f8e8c0'));
      F('#d8d4ca', 0, 288, 128, 160); F('#3a5868', 6, 294, 116, 154); F('#6a90a0', 10, 298, 50, 60); F('#d8d4ca', 62, 294, 4, 154); F('#d8d4ca', 6, 390, 116, 4);
      F('#2e3238', 128, 288, 128, 160); for (const x of [134, 194]) F('#4a7080', x, 296, 56, 152); for (const x of [180, 196]) F('#d8b050', x, 366, 8, 30);
    });
    MA.emissive = new T.Color(0xffffff); MA.emissiveMap = MA.map; MA.emissiveIntensity = .15;
  };
  const pilt = (P, u, x, y, z, a, w, h, d = .05) => { const c = Math.cos(a), s = Math.sin(a), p = (i, j) => [x + i * c + d * s, y + j, z - i * s + d * c]; P.nel(MA, p(-w / 2, 0), p(w / 2, 0), p(w / 2, h), p(-w / 2, h), u); };
  // the outline as the map has it, going round with the walls facing out
  const PIIR = [[28.8, 9.2], [8.8, -.5], [5, -21.4], [8.5, -33.2], [8.5, -63.1], [.4, -55.8], [-3.5, -49.3], [-7.5, -34.6], [-11.5, -21.2], [-23.6, -14.2], [-27.5, -7.4], [-31.6, 9.2]];
  const JOON = [[28.8, 9.2], [28.8, -.5], [8.8, -.5], [8.8, -21.4], [5, -21.4], [5, -33.2], [8.5, -33.2], [8.5, -63.1], [.4, -63.1], [.4, -55.8], [-3.5, -55.8], [-3.5, -49.3], [-7.5, -49.3], [-7.5, -34.6], [-11.5, -34.6], [-11.5, -21.2], [-23.6, -21.2], [-23.6, -14.2], [-27.5, -14.2], [-27.5, -7.4], [-31.6, -7.4], [-31.6, 9.2]];
  const PLOKID = [[-31.6, -27.5, -7.4], [-27.5, -23.6, -14.2], [-23.6, -11.5, -21.2], [-11.5, -7.5, -34.6], [-7.5, -3.5, -49.3], [-3.5, .4, -55.8], [.4, 5, -63.1], [5, 8.8, -21.4], [8.8, 28.8, -.5]];
  const H = 4.4, HX0 = -22, HX1 = 8.8, HZ = -10, HH = 7.4;
  const kere = (P, lahe) => {
    for (let i = 0; i < JOON.length; i++) { const [ax, az] = JOON[i], [bx, bz] = JOON[(i + 1) % JOON.length], L = Math.hypot(bx - ax, bz - az), a = Math.atan2(az - bz, bx - ax) + 0;
      // the outline runs so that the outside is to the right of a -> b
      const q = (m, y0, y1) => P.nel(m, [bx, y0, bz], [ax, y0, az], [ax, y1, az], [bx, y1, bz]);
      q(VA, -2, H); if (!lahe) continue;
      const nx = -(bz - az) / L, nz = (bx - ax) / L, s = -1, ux = (bx - ax) / L, uz = (bz - az) / L, ang = Math.atan2(nx * s, nz * s);
      const riba = (m, y0, y1, d) => { const X = nx * s * d, Z = nz * s * d; P.nel(m, [bx + X, y0, bz + Z], [ax + X, y0, az + Z], [ax + X, y1, az + Z], [bx + X, y1, bz + Z]); };
      riba(TEL, -2, .9, .05); riba(TUME, H - .5, H + .15, .25);
      if (i != 21) for (let k = 0, n = Math.floor(L / 2.6); k < n; k++) { const t = (L - n * 2.6) / 2 + 1.3 + k * 2.6; pilt(P, C.aken, ax + ux * t, 1.2, az + uz * t, ang, 1.7, 2.1, .08); } }
    for (const [x0, x1, z] of PLOKID) P.nel(0x55585c, [x0, H, 9.2], [x1, H, 9.2], [x1, H, z], [x0, H, z]);
    // the tall hall
    P.kast(VA, HX0, H, HZ, HX1, HH, 9); P.kast(TUME, HX0 - .5, HH, HZ - .5, HX1 + .5, HH + .55, 9.7);
    if (!lahe) return;
    for (let x = HX0 + 1.6; x < HX1; x += 2.5) pilt(P, C.aken, x, H + .5, 9, 0, 2.1, 2.1, .03);
    // the platform side: tall glazing, the doors, the canopy on thin columns, the sign and the clock
    for (let x = -29.6; x < 28; x += 2.55) if (Math.abs(x + 4) > 2.2) pilt(P, C.aken, x, .55, 9.2, 0, 2.4, 3.1, .08);
    pilt(P, C.uks, -4, 0, 9.2, 0, 2.6, 3.2, .1);
    P.kast(VA, -30, 3.7, 9.2, 27, 3.95, 12.6); P.kast(TUME, -30.1, 3.95, 9.1, 27.1, 4.1, 12.7);
    for (let x = -29; x < 27; x += 6.9) P.toru(VA, x, -1.5, 12.2, .12, .12, 5.2, 8);
    pilt(P, C.silt, -4, 4.15, 12.7, 0, 10, 1.25, .06); pilt(P, C.kell, 6.6, 5.6, 9, 0, 1.3, 1.3, .1);
  };
  const buss = (P, x, y, z) => {
    P.kast(0xf0ece0, x - 5.5, y + .55, z - 1.25, x + 5.5, y + 3.2, z + 1.25); P.kast(0x2f6a9a, x - 5.54, y + .85, z - 1.29, x + 5.54, y + 1.35, z + 1.29);
    for (const s of [-1, 1]) { for (let i = 0; i < 7; i++) P.kast(KL, x - 5 + i * 1.4, y + 1.7, z + s * 1.24, x - 3.8 + i * 1.4, y + 2.75, z + s * 1.28); for (const X of [-3.8, 3.6]) { for (const w of [-.55, .55]) P.kast(RAUD, x + X + w * .45 - .3, y + .12, z + s * 1.05, x + X + w * .45 + .3, y + .88, z + s * 1.3); P.kast(RAUD, x + X - .58, y + .28, z + s * 1.04, x + X + .58, y + .72, z + s * 1.31); } }
    P.kast(KL, x + 5.48, y + 1.4, z - 1.1, x + 5.54, y + 2.75, z + 1.1); pilt(P, C.buss, x + 5.55, y + 2.77, z, H2, 1.8, .42, .02); pilt(P, C.buss, x - 1, y + 2.78, z + 1.25, 0, 2, .4, .05);
    pilt(P, C.uks, x + 4.4, y + .6, z - 1.25, PI, 1, 2.1, .07);
  };
  const asjad = K => { const I = K.G.item; if (!I) return; I.kuressaare_pirukas ||= { n: 'pirukas', sook: 1, make: () => { const g = new T.Group(), q = new T.Mesh(new T.SphereGeometry(.09, 8, 6), K.mat(0xc8893a)); q.scale.set(1.5, .6, .8); q.position.y = .05; g.add(q); return g; } }; };
  const hiljem = (K, s, f) => K.G?.hiljem?.(s, f), heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8), kord = (K, k, l) => l[(K.o[k] = ((K.o[k] ?? -1) + 1) % l.length)], uks1 = (K, id, n, t) => { if (!K.o[id]) { K.o[id] = 1; K.G.add(n, t); } };
  const pilet = (K, kes) => () => { const g = K.G, o = K.o; if (o.pilet) return g.say(kes(), 'sul juba on. hoia alles', 2.4); if (!g.maksa?.(14)) return g.say(kes(), '14 eurot. sul ei ole', 2.4); o.pilet = 1; g.say(kes(), 'Tallinn, üks. buss läheb kui juht on söönud', 3); g.add(40, 'ostsid pileti Tallinna'); };
  function valis(K) {
    pildid(K); asjad(K); const P = Pliiats(K), W = World, Y0 = W.ground(-130392, 129875), maa = (x, z) => { const [X, Z] = K.linna(x, z); return W.ground(X, Z) - Y0; };
    kere(P, 1);
    for (const [x0, x1, z] of PLOKID) K.takista(x0, -3, z, x1, H, 9.2);
    K.takista(HX0, H, HZ, HX1, HH, 9);
    for (let x = -29; x < 27; x += 6.9) K.ring(x, 12.2, .16, -2, 3.7);
    const uy = Math.min(0, maa(-4, 10)); if (uy < -.05) { P.kast(0x8a887c, -5.6, uy - .5, 9.2, -2.4, 0, 9.3); }
    K.pind(-5.6, 9.2, -2.4, 10.6, (x, z) => Math.max(maa(x, z), uy * Math.min(1, (z - 9.2) / 1.4)));
    K.uks(-4, 9.4, 0, { to: 'saal', label: 'Mine ootesaali', w: 2.4 });
    // benches under the canopy and the bus that waits
    for (const x of [-19, -12, 5, 14]) { const y = maa(x, 10.4); K.asi('pink', x, 10.2, 0, { y }); K.iste(x, 10.2, 0, { h: .46, y }); }
    const bx = 8, bz = 17.5, by = maa(bx, bz); buss(P, bx, by, bz); K.takista(bx - 5.6, by - 1, bz - 1.3, bx + 5.6, by + 3.2, bz + 1.3);
    const juht = K.inimene({ x: 13, z: 15.4, y: maa(13, 15.4), a: -2.6, nimi: 'bussijuht Kalev', pose: 'seisab', jutt: ['Tallinn? söön enne ära', 'praamile jõuame. mingile praamile', 'kohvrid taha, kured ette', 'mandril on kõik kallim'], look: { top: 0x2a3a5a, hair: 0x6a6a6a, age: 56 } });
    K.tegu({ id: 'buss', x: 12.4, z: 16.2, y: by, r: 1.8, label: 'Küsi Tallinna bussi', fn: () => { const g = K.G; heli(K, 'sammud'); g.say(juht, K.o.pilet ? kord(K, 'juht', ['pilet on. aga opel jääb siia v', 'istu peale kui mootor käib. ei käi', 'viis minutit. saare aja järgi']) : 'ilma piletita ei vii. kassa on sees', 2.8); uks1(K, 'juhiga', 30, 'rääkisid Tallinna bussiga'); } });
    P.lopp();
  }
  function saal(K) {
    pildid(K); asjad(K); MA.emissiveIntensity = .5; const P = Pliiats(K), G = () => K.G, o = K.o, H1 = 5.2, X0 = -15, X1 = 7, Z0 = -8, Z1 = 9, SE = K.mat(0xece7dc, { emissive: 0x2e2c27 });
    K.pind(X0, Z0, X1, Z1, 0);
    for (let i = 0; i < 22; i++) for (let j = 0; j < 17; j++) P.nel((i + j) % 2 ? 0xa39a8a : 0xb4ab9a, [X0 + i, 0, Z0 + j + 1], [X0 + i + 1, 0, Z0 + j + 1], [X0 + i + 1, 0, Z0 + j], [X0 + i, 0, Z0 + j]);
    const q = (x0, z0, x1, z1, m = SE, y0 = 0, y1 = H1) => P.nel(m, [x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0]);
    q(X0, Z0, X1, Z0); q(X1, Z1, X0, Z1); q(X0, Z1, X0, Z0); q(X1, Z0, X1, Z1);
    q(X0 + .02, Z0 + .02, X1 - .02, Z0 + .02, TEL, 0, 1.1); q(X0 + .02, Z1, X0 + .02, Z0, TEL, 0, 1.1); q(X1 - .02, Z0, X1 - .02, Z1, TEL, 0, 1.1);
    P.nel(SE, [X0, H1, Z0], [X1, H1, Z0], [X1, H1, Z1], [X0, H1, Z1]); for (let x = X0 + 3; x < X1; x += 3.6) P.kast(0x8a857a, x - .14, H1 - .3, Z0, x + .14, H1 - .001, Z1);
    K.takista(X0 - .4, 0, Z0 - .4, X1 + .4, 4, Z0); K.takista(X0 - .4, 0, Z1, X1 + .4, 4, Z1 + .4); K.takista(X0 - .4, 0, Z0, X0, 4, Z1); K.takista(X1, 0, Z0, X1 + .4, 4, Z1);
    for (let x = -13.4; x < 6; x += 2.4) { if (Math.abs(x + 4) > 2.4) pilt(P, C.aken, x, .9, Z1, PI, 2.2, 3, .04); }
    pilt(P, C.uks, -4, 0, Z1, PI, 2.6, 3.2, .06); K.uks(-4, Z1 - .05, PI, { to: null, label: 'Mine välja', w: 2.4 });
    // ticket window, timetable, clock
    P.kast(0x9a7248, -13, 0, -6.6, -9, 1.1, -6); P.kast(0x2e3238, -13.1, 1.1, -6.7, -8.9, 1.18, -5.9); for (const x of [-13, -11, -9]) P.kast(RAUD, x - .05, 1.18, -6.35, x + .05, 2.6, -6.25); P.kast(0x9a7248, -13.1, 2.6, -6.7, -8.9, 3.25, -5.9); pilt(P, C.kassa, -11, 2.66, -5.9, 0, 2.4, .55, .03);
    K.takista(-13.1, 0, -8, -8.9, 2.6, -5.9);
    const tiina = K.inimene({ x: -11, z: -7.2, a: 0, nimi: 'kassapidaja Tiina', pose: 'seisab', jutt: ['järgmine', 'peenraha on v', 'Tallinna buss on täna. umbes', 'internetist ei tea mina midagi'], look: { woman: true, top: 0x7a2a3a, hair: 0xb8702a, age: 52, glasses: 1 } });
    K.tegu({ id: 'pilet', x: -11, z: -5, r: 1.3, label: 'Osta pilet Tallinna, 14 €', fn: pilet(K, () => tiina) });
    pilt(P, C.graafik, -4, 1.2, Z0, 0, 2.8, 2.5, .04); pilt(P, C.kell, -4, 3.9, Z0, 0, 1, 1, .04);
    K.tegu({ id: 'graafik', x: -4, z: -6.6, r: 1.4, label: 'Loe sõiduplaani', fn: () => { G().say(G().P, kord(K, 'graaf', ['Tallinn kell 14. kell on juba', 'Leisi buss läks eile', 'mandrile. miks']), 2.6); uks1(K, 'luges', 20, 'lugesid sõiduplaani läbi'); } });
    // the pie counter
    P.kast(PUU, 1.2, 0, -5.6, 5.2, 1.05, -5); P.kast(VA, 1.1, 1.05, -5.7, 5.3, 1.12, -4.9); for (let i = 0; i < 6; i++) P.toru(0xc8893a, 2 + i * .32, 1.12, -5.3, .13, .08, .09, 7); pilt(P, C.saiad, 3.2, 2.2, Z0, 0, 2, 1.2, .04); K.takista(1.1, 0, -8, 5.3, 1.2, -4.9);
    const malle = K.inimene({ x: 3.6, z: -6.4, a: 0, nimi: 'puhvetitädi Malle', pose: 'seisab', jutt: ['pirukas on soe. eilsest saati', 'kohv on kange, ära nuta', 'bussi oodates sööb igaüks kaks'], look: { woman: true, top: 0xd8d4c8, hair: 0x9a9a9a, age: 66 } });
    K.tegu({ id: 'pirukas', x: 3.2, z: -4, r: 1.4, label: 'Osta pirukas, 2 €', fn: () => { const g = G(); if (!g.maksa?.(2)) return g.say(malle, 'ilma rahata ainult lõhn', 2.2); g.take?.('kuressaare_pirukas'); g.say(malle, K.pick(['võta, kapsaga', 'ära küsi mis sees on']), 2.2); uks1(K, 'soi', 20, 'ostsid jaamapiruka'); } });
    // benches, the sleeper, somebody's suitcases, a machine that keeps the coin
    for (const z of [-1.4, 2.6]) for (const x of [-11, 1]) { K.asi('rongipink', x, z, 0, { w: 3.4 }); K.iste(x - .8, z, 0, { h: .46 }); K.iste(x + .8, z, 0, { h: .46 }); }
    const magaja = K.inimene({ x: 1.9, z: -1.4, a: 0, nimi: 'ootaja Mati', pose: 'istub', jutt: ['zzz... Tallinn... zzz', 'mis aasta on', 'ma ootan reedest', 'ärata kui buss tuleb. ära ärata'], look: { top: 0x55604a, hair: 0x5a4a3a, age: 48 } });
    for (const [x, z, a] of [[-8.6, 2.7, .3], [-8.2, 2.2, 1.2], [3.6, 2.8, -.4]]) K.asi('kohver', x, z, a);
    K.asi('automaat', 6.5, 4, -H2); K.tegu({ id: 'aut', x: 5.3, z: 4, r: 1.2, label: 'Pane münt automaati', fn: () => { const g = G(); if (!g.maksa?.(1)) return g.say(g.P, 'münti pole', 2); heli(K, 'klirin'); g.fx?.('boing'); g.say(g.P, kord(K, 'auto', ['münt läks, šokolaad jäi', 'ta naerab minu üle', 'KOLKS. ei midagi']), 2.4); if (o.auto == 2) { g.add(40, 'söötsid automaati kolm eurot'); g.say(magaja, 'mina ka kaotasin sinna', 2.4); } } });
    for (const [x, z] of [[-14.3, 8.2], [6.3, 8.2], [-14.3, -7.3]]) K.asi('lill', x, z, 0);
    P.lopp(); K.valgus(-9, 4.4, 0, 0xfff4e0, 9, 16); K.valgus(2, 4.4, 0, 0xfff0d8, 9, 16); K.valgus(-4, 4, -5, 0xffe6bc, 6, 10);
  }
  Koht({
    id: 'kuressaare_bussijaam', nimi: 'Kuressaare bussijaam', x: -130392, z: 129875, a: 1.879, r: 72, kaugus: 450, etak: [171880], takso: [-130406, 129916, 1.8], tapp: [],
    valis, kauge(K) { World.ground(-130392, 129875); pildid(K); const P = Pliiats(K); kere(P, 0); P.lopp(); },
    sees: { saal: { h: 5.2, valgus: { taevas: 0xfff6e4, maa: 0x8a7a66 }, tee: saal } }
  });
}
