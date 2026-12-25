// Pärnu raekoda (1797): yellow classicist town house with white pilasters and a red hip roof, and the art nouveau wing of 1911 with its corner turret; inside the tourist information and the old council room. Frame: the house, +z south to Uus tänav.
{
  const T = THREE, PI = Math.PI, H2 = PI / 2;
  const M = (K, c) => typeof c == 'number' ? K.mat(c) : c;
  // one flat polygon, corners counter-clockwise as seen from its front
  const nurk = (K, c, p) => { const P = []; for (let i = 1; i < p.length - 1; i++) P.push(...p[0], ...p[i], ...p[i + 1]); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(P.length / 3 * 2), 2)); g.computeVertexNormals(); K.mesh(g, M(K, c)); };
  // shape in (right, up) laid on a wall that looks at a, d out of it
  const plaat = (K, c, x, y, z, a, d, l) => nurk(K, c, l.map(([u, v]) => [x + u * Math.cos(a) + d * Math.sin(a), y + v, z - u * Math.sin(a) + d * Math.cos(a)]));
  const ruut = (w, h) => [[-w / 2, 0], [w / 2, 0], [w / 2, h], [-w / 2, h]];
  const kaar = (w, h) => { const l = [[-w / 2, 0], [w / 2, 0]]; for (let i = 0; i <= 8; i++) l.push([Math.cos(i / 8 * PI) * w / 2, h - w / 2 + Math.sin(i / 8 * PI) * w / 2]); return l; };
  const klaas = K => K.mat(0x36505e, { emissive: 0x14222c });
  // window: surround, glass, glazing bars
  const aken = (K, x, y, z, a, w, h, o = {}) => { const s = o.kaar ? kaar : ruut; plaat(K, o.raam ?? 0xf8f5ec, x, y - .14, z, a, .03, s(w + .32, h + .3)); plaat(K, o.klaas ?? klaas(K), x, y, z, a, .06, s(w, h)); for (const [u, v, q, r] of [[0, 0, .07, h - .05], [0, h * .42, w, .07], [0, h * .72, w, .07]]) plaat(K, o.raam ?? 0xf8f5ec, x + u * Math.cos(a), y + v, z - u * Math.sin(a), a, .08, ruut(q, r)); };
  const kast = (K, c, x0, y0, z0, x1, y1, z1, s = false) => K.box(x0, y0, z0, x1, y1, z1, M(K, c), s);
  // hip roof over a rectangle, ridge along the longer side; in = how far the ridge ends stand in
  const kelp = (K, c, x0, z0, x1, z1, y, h, sees) => { const mx = (x0 + x1) / 2, mz = (z0 + z1) / 2, pikk = x1 - x0 >= z1 - z0, s = sees ?? Math.min(x1 - x0, z1 - z0) / 2, r0 = pikk ? [x0 + s, y + h, mz] : [mx, y + h, z0 + s], r1 = pikk ? [x1 - s, y + h, mz] : [mx, y + h, z1 - s], A = [x0, y, z1], B = [x1, y, z1], C = [x1, y, z0], D = [x0, y, z0];
    if (pikk) { nurk(K, c, [A, B, r1, r0]); nurk(K, c, [C, D, r0, r1]); nurk(K, c, [B, C, r1]); nurk(K, c, [D, A, r0]); } else { nurk(K, c, [A, B, r1]); nurk(K, c, [C, D, r0]); nurk(K, c, [B, C, r0, r1]); nurk(K, c, [D, A, r1, r0]); } };
  const keha = (K, c, x0, z0, x1, z1, h, s) => K.box(x0, -.6, z0, x1, h, z1, M(K, c), s);
  const sibul = (K, c, x, y, z, l, n = 12) => K.mesh(new T.LatheGeometry(l.map(([r, h]) => new T.Vector2(r, h)), n), M(K, c), x, y, z);
  const silt = (K, s, w, h, x, y, z, a, o) => { const m = K.silt(s, w, h, o); m.position.set(x, y, z); m.rotation.y = a; K.g.add(m); };
  const KO = 0xe8c264, KH = 0xf0d68c, VA = 0xfaf6ea, RK = 0xa04834, RT = 0x7a3a2c, KV = 0x948a80, PU = 0x5a3420, RO = 0x4a7a64, KU = 0xd4a83c;
  const OSAD = [[-10.7, .7, 18, 15.8, 8.6, KO], [6.3, -10.8, 18, .7, 8.6, KO], [-5.6, -21.2, 18, -10.8, 10.2, KH]];
  const kere = (K, lahe) => {
    for (const [x0, z0, x1, z1, h, c] of OSAD) { keha(K, c, x0, z0, x1, z1, h, false); kast(K, VA, x0 - .35, h - .45, z0 - .35, x1 + .35, h, z1 + .35); kast(K, KV, x0 - .1, -.5, z0 - .1, x1 + .1, .8, z1 + .1); if (h < 10) kast(K, VA, x0 - .1, 4.35, z0 - .1, x1 + .1, 4.55, z1 + .1); }
    kelp(K, RK, -11.1, .3, 18.4, 16.2, 8.6, 5.6); kelp(K, RK, 5.9, -11.2, 18.4, 6, 8.62, 4.4, 4); kelp(K, RT, -6, -21.6, 18.4, -10.4, 10.2, 7, 2.4);
    for (const x of [-6, -.5, 9, 14]) { kast(K, RK, x - .35, 11, 5, x + .35, 15.2, 5.7); kast(K, VA, x - .45, 15.1, 4.9, x + .45, 15.35, 5.8); }
    // corner turret of the new wing
    K.mesh(new T.CylinderGeometry(2.3, 2.3, 13.2, 8), K.mat(KH), 16.3, 6.1, -19.5); sibul(K, VA, 16.3, 12.6, -19.5, [[2.65, 0], [2.65, .35], [2.3, .35]], 8); sibul(K, RO, 16.3, 12.9, -19.5, [[2.45, 0], [2.6, 1], [1.9, 2.4], [.8, 3.1], [.45, 4.4], [.05, 6]], 8); kast(K, KU, 16.24, 18.7, -19.56, 16.36, 19.8, -19.44);
    // south pediment, middle risalit and door
    kast(K, KO, 1.8, .8, 15.7, 10.2, 8.2, 16); plaat(K, VA, 6, 8.6, 16, 0, .12, [[-4.8, 0], [4.8, 0], [0, 2.9]]); plaat(K, KO, 6, 8.9, 16, 0, .15, [[-3.7, 0], [3.7, 0], [0, 2.1]]); plaat(K, VA, 6, 9.2, 16, 0, .18, kaar(.9, .9));
    for (const x of [2.1, 4.1, 7.9, 9.9]) kast(K, VA, x - .25, .8, 15.9, x + .25, 8.2, 16.2);
    plaat(K, VA, 6, 0, 16, 0, .05, kaar(2.5, 3.9)); plaat(K, PU, 6, 0, 16, 0, .1, kaar(1.8, 3.3)); plaat(K, 0x2a160c, 6, 0, 16, 0, .12, ruut(.07, 3.2));
    silt(K, 'INFO · RAEKODA', 3.4, .5, 6, 4.45, 16.26, 0, { bg: '#24466a', fg: '#ffffff' });
    // art nouveau gable towards Nikolai street
    plaat(K, VA, 18, 10.2, -16, H2, .06, [[-3.4, 0], [3.4, 0], [3.1, 1.2], [1.9, 1.7], [1.6, 3], [.8, 3.7], [-.8, 3.7], [-1.6, 3], [-1.9, 1.7], [-3.1, 1.2]]); plaat(K, KH, 18, 10.3, -16, H2, .1, [[-2.9, 0], [2.9, 0], [2.6, .9], [1.5, 1.4], [1.2, 2.6], [.6, 3.2], [-.6, 3.2], [-1.2, 2.6], [-1.5, 1.4], [-2.6, .9]]); aken(K, 18.12, 10.7, -16, H2, 1.4, 1.8, { kaar: 1 });
    if (!lahe) return;
    const rida = (ax, az, bx, bz, a, ys, o) => { const L = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.floor(L / 2.6)); for (let i = 0; i < n; i++) { const t = (i + .5) / n, x = ax + (bx - ax) * t, z = az + (bz - az) * t; for (const [y, h, k] of ys) aken(K, x, y, z, a, 1.15, h, { kaar: k, ...o }); } for (let i = 0; i <= n; i++) kast(K, VA, ax + (bx - ax) * i / n - .14, .8, az + (bz - az) * i / n - .14, ax + (bx - ax) * i / n + .14, ys === KOLM ? 9.7 : 8.2, az + (bz - az) * i / n + .14); };
    const KAKS = [[1.4, 2.3], [5.3, 2.5]], KOLM = [[1.2, 2], [4.3, 2.4, 1], [7.6, 1.6]];
    rida(-10.7, 15.8, 1.7, 15.8, 0, KAKS); rida(10.3, 15.8, 18, 15.8, 0, KAKS); rida(18, 15.8, 18, -10.8, H2, KAKS); rida(-10.7, .7, -10.7, 14, -H2, KAKS); rida(6.3, .7, -10.7, .7, PI, KAKS); rida(6.3, -10.8, 6.3, .7, -H2, KAKS);
    rida(18, -10.8, 18, -17, H2, KOLM); rida(14, -21.2, -5.6, -21.2, PI, KOLM); rida(-5.6, -21.2, -5.6, -10.8, -H2, KOLM);
    for (const x of [6]) aken(K, x, 5.3, 16.05, 0, 1.6, 2.7, { kaar: 1 });
  };
  const heli = (K, n) => K.G?.varu?.helid?.mangi(n, K.G.P?.p?.x, K.G.P?.p?.z, .8);
  Koht({
    id: 'parnu_raekoda', nimi: 'Pärnu raekoda', x: -12810, z: 116235, a: .03, r: 28, kaugus: 450, etak: [87580], takso: [-12798, 116255.6, -H2],
    valis(K) {
      kere(K, 1);
      for (const [x0, z0, x1, z1] of OSAD) K.takista(x0, -2, z0, x1, 12, z1);
      K.takista(14, -2, -21.6, 18.4, 12, -17.2); K.takista(-10.6, -2, 13.8, -6.5, 12, 14);
      K.pind(4.8, 15.8, 7.2, 16.8, .02);
      K.uks(6, 16, 0, { to: 'info', label: 'Küsi infot', w: 1.8 });
      // the courtyard behind: a bench
      kast(K, PU, -5, .42, -3.4, -4.5, .5, -1.4, true); for (const z of [-3.3, -1.6]) kast(K, KV, -4.95, 0, z, -4.55, .42, z + .1); K.iste(-4.75, -2.4, -H2, { h: .5 });
      K.tegu({ id: 'kell', x: 1, z: -5, r: 2.4, label: 'Vaata juugendtiiba', fn: () => { const n = K.o.juugend = (K.o.juugend || 0) + 1; K.G.say(K.G.P, ['1911. aasta uus tiib', 'kõik kõver ja ilus', 'linnaametnikel oli maitset'][(n - 1) % 3], 2.6); } });
    },
    kauge(K) { kere(K, 0); },
    sees: {
      info: { h: 4.2, valgus: { taevas: 0xfff8ea, maa: 0x8a7c68 }, tee(K) {
        const G = () => K.G, o = K.o, ytle = (w, s) => G().say(w, s, 2.8), sein = K.mat(0xf0e2bc, { emissive: 0x221e14 }), aknaklaas = K.mat(0xbfe0f4, { emissive: 0x6a8a9c });
        K.pind(-9.6, 1.2, 16.8, 15.4, 0);
        for (let i = 0; i < 27; i++) kast(K, i % 2 ? 0x9a7650 : 0x8c6a46, -9.8 + i, -.1, 1, -8.8 + i, 0, 15.6);
        for (const [a, b, c, d] of [[-9.8, 1, 17, 1], [-9.8, 15.5, 17, 15.5], [-9.8, 1, -9.8, 15.5], [17, 1, 17, 15.5]]) K.sein(a, b, c, d, { h: 4.2, m: sein, t: .2 });
        kast(K, 0xf6f2e8, -9.8, 4.2, 1, 17, 4.3, 15.5);
        for (const x of [-6, -1.5, 11, 15]) { kast(K, aknaklaas, x - .8, 1, 15.36, x + .8, 3.3, 15.39); kast(K, VA, x - .04, 1, 15.32, x + .04, 3.3, 15.36); }
        K.uks(6, 15.38, PI, { to: null, label: 'Mine välja', w: 1.8 });
        kast(K, PU, 14.3, 0, 1.12, 16.1, 3, 1.2); K.uks(15.2, 1.25, 0, { to: 'volikogu', label: 'Mine volikogu saali', w: 1.6 });
        // info desk
        kast(K, PU, 3.4, 0, 4, 9, 1.05, 4.7, true); kast(K, 0xe8d8b0, 3.3, 1.05, 3.9, 9.1, 1.12, 4.8); silt(K, 'TURISMIINFO', 3.6, .6, 6.2, 3.2, 1.14, 0, { bg: '#24466a', fg: '#ffffff' });
        K.asi('arvuti', 4.4, 3.2, 0);
        const liisa = K.inimene({ x: 6.2, z: 2.8, a: 0, nimi: 'infotädi Liisa', pose: 'seisab', jutt: ['tere. kuhu lähed', 'kaart on tasuta, meri ka', 'rand on lõuna pool. alati', 'poissmeestele soovitan kirikut'], look: { top: 0x24668a, hair: 0xc89040, glasses: 1, age: 38, female: 1 } });
        // big wall map of the town
        kast(K, PU, -9.68, .9, 4.5, -9.6, 3.6, 11.5); kast(K, 0xf2ead0, -9.62, 1, 4.6, -9.56, 3.5, 11.4); kast(K, 0x7ab0d8, -9.57, 1, 9.4, -9.54, 3.5, 11.4); kast(K, 0x6aa8d0, -9.57, 2.6, 4.6, -9.53, 2.9, 9.4); for (const z of [5.6, 6.7, 7.8, 8.7]) kast(K, 0x8a8478, -9.57, 1, z, -9.53, 3.5, z + .07); for (const y of [1.6, 2.2, 3.2]) kast(K, 0x8a8478, -9.57, y, 4.6, -9.53, y + .06, 9.4); kast(K, 0xc03a30, -9.55, 2.05, 7.2, -9.5, 2.25, 7.4);
        // brochure racks and a model of the town
        for (const x of [-5, -2.6]) { kast(K, 0x55585c, x, 0, 1.2, x + 1.6, 1.8, 1.6, true); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) kast(K, [0xc03a30, 0x2f7a4a, 0x24668a, 0xf4c430][(i + j) % 4], x + .1 + i * .37, .4 + j * .34, 1.6, x + .4 + i * .37, .68 + j * .34, 1.64); }
        kast(K, PU, -3, 0, 7, .6, .8, 10, true); kast(K, 0x8aa870, -2.9, .8, 7.1, .5, .84, 9.9); kast(K, 0x6aa8d0, -2.9, .84, 9, .5, .86, 9.5); for (let i = 0; i < 22; i++) { const x = -2.7 + (i % 6) * .53, z = 7.3 + (i >> 2) * .28; kast(K, [KO, VA, KH][i % 3], x, .84, z, x + .22, .98 + (i % 4) * .05, z + .18); kast(K, RK, x - .02, .98 + (i % 4) * .05, z - .02, x + .24, 1.03 + (i % 4) * .05, z + .2); }
        for (const z of [6, 12]) K.asi('diivan', 16.4, z, -H2, { col: 0x24466a }); K.asi('lill', 16.3, 14.6, 0); K.asi('lill', -8.9, 14.6, 0); K.asi('automaat', -9, 2.2, H2);
        const tur = K.inimene({ x: -1.2, z: 11, a: PI, nimi: 'turist Aivars', pose: 'seisab', jutt: ['Riia on siit lähedal', 'kus on teie muul', 'makett on armas, päris linn ka'], look: { top: 0x8a2430, hair: 0x8a7a50, age: 47 } });
        K.tegu({ id: 'kuhu', x: 6.2, z: 5.6, r: 1.7, label: 'Küsi, kuhu minna', fn: () => { const n = o.kuhu = (o.kuhu || 0) + 1; ytle(liisa, ['muuseum. 11 tuhat aastat lugu', 'Endlas saab lavale', 'muulil kõnni lõpuni, siis armastad', 'mudaravila. sa näed seda vajavat'][(n - 1) % 4]); if (n == 1) G().add(25, 'küsisid turismiinfot'); } });
        K.tegu({ id: 'voldik', x: -3.2, z: 2.6, r: 1.6, label: 'Võta voldik', fn: () => { heli(K, 'sammud'); ytle(G().P, ['kümme asja Pärnus', 'spaa. spaa. veel üks spaa', 'see on lätikeelne'][(o.voldik = (o.voldik || 0) + 1) % 3]); } });
        K.tegu({ id: 'kaart', x: -8.4, z: 8, r: 1.8, label: 'Vaata linnakaarti', fn: () => ytle(G().P, K.pick(['punane täpp. olen siin', 'jõgi läheb merre, mina ka', 'meie opel pole kaardil'])) });
        K.tegu({ id: 'makett', x: 1.6, z: 8.5, r: 1.3, label: 'Näpi maketti', fn: () => { heli(K, 'klirin'); ytle(liisa, 'ÄRA NÄPI'); ytle(tur, 'ta nihutas raekoda'); } });
        K.valgus(-4, 3.6, 8, 0xfff0d8, 9, 16); K.valgus(6, 3.6, 7, 0xfff0d8, 9, 16); K.valgus(13, 3.6, 9, 0xfff0d8, 7, 14);
      } },
      volikogu: { h: 4.6, valgus: { taevas: 0xfff2dc, maa: 0x7a6650 }, tee(K) {
        const G = () => K.G, o = K.o, ytle = (w, s) => G().say(w, s, 2.8), sein = K.mat(0xc8d0b8, { emissive: 0x161a12 });
        K.pind(6.6, -10.4, 17.6, .6, 0);
        for (let i = 0; i < 12; i++) kast(K, i % 2 ? 0x6a4a30 : 0x5e422a, 6.4 + i * .96, -.1, -10.6, 7.36 + i * .96, 0, .8);
        for (const [a, b, c, d] of [[6.4, -10.6, 17.9, -10.6], [6.4, .8, 17.9, .8], [6.4, -10.6, 6.4, .8], [17.9, -10.6, 17.9, .8]]) K.sein(a, b, c, d, { h: 4.6, m: sein, t: .2 });
        kast(K, 0xf6f2e8, 6.4, 4.6, -10.6, 17.9, 4.7, .8);
        for (const z of [-8, -5, -2]) { kast(K, K.mat(0xbfe0f4, { emissive: 0x6a8a9c }), 17.75, 1, z - .8, 17.78, 3.6, z + .8); kast(K, 0x6a2a30, 17.68, .9, z - 1.2, 17.76, 3.8, z - .8); }
        kast(K, PU, 14.3, 0, .66, 16.1, 3, .72); K.uks(15.2, .65, PI, { to: 'info', label: 'Mine infopunkti', w: 1.6 });
        // long table under green cloth, chairs, the mayor's seat
        kast(K, PU, 9.6, 0, -6.6, 13.8, .72, -4.4, true); kast(K, 0x2f5a40, 9.5, .72, -6.7, 13.9, .78, -4.3);
        for (const x of [10.2, 11.7, 13.2]) { K.asi('tool', x, -7.2, 0); K.asi('tool', x, -3.8, PI); K.iste(x, -3.8, PI, { h: .48 }); }
        kast(K, PU, 8, .4, -6, 8.8, .5, -5, true); kast(K, PU, 7.75, 0, -6, 8, 1.9, -5); kast(K, KU, 7.7, 1.9, -6.1, 8.05, 2.05, -4.9); K.iste(8.4, -5.5, H2, { h: .5 });
        kast(K, 0xf0ead8, 11.4, .78, -5.7, 11.9, .8, -5.3); K.mesh(new T.CylinderGeometry(.07, .07, .22, 8), K.mat(0x6a4028), 10, .85, -5.5).rotation.z = H2;
        plaat(K, KU, 6.52, 1.7, -5.5, H2, .02, ruut(2, 1.7)); plaat(K, 0x34507a, 6.52, 1.8, -5.5, H2, .04, ruut(1.8, 1.5)); plaat(K, 0x6aa8d0, 6.52, 1.8, -5.5, H2, .05, ruut(1.8, .6)); plaat(K, 0xf4f4f0, 6.52, 2.2, -5.5, H2, .06, [[-.3, 0], [.4, 0], [0, .8]]);
        K.mesh(new T.CylinderGeometry(.02, .02, 1, 4), K.mat(KU), 11.7, 4.1, -5.5); K.mesh(new T.SphereGeometry(.35, 10, 8), K.mat(0xfff4d0, { emissive: 0xc8b880 }), 11.7, 3.5, -5.5);
        const peeter = K.inimene({ x: 16.2, z: -9, a: -.9, nimi: 'arhivaar Peeter', pose: 'seisab', jutt: ['siin otsustati linna asju', 'maja ehitas kaupmees 1797', 'raekojaks sai 1839', 'protokoll on pooleli'], look: { top: 0x4a4a52, hair: 0x9a9a9a, glasses: 1, age: 63 } });
        K.tegu({ id: 'haamer', x: 10, z: -3, r: 1.5, label: 'Löö haamriga lauale', fn: () => { heli(K, 'pink'); const n = o.haamer = (o.haamer || 0) + 1; G().toast(['VASTU VÕETUD: õlu odavamaks', 'VASTU VÕETUD: Opelile tasuta parkimine', 'koosolek lõpetatud'][(n - 1) % 3], n == 1 ? 'huge' : ''); ytle(peeter, 'see ei lähe protokolli'); if (n == 1) G().add(60, 'juhtisid Pärnu linna'); } });
        K.valgus(11.7, 3.3, -5.5, 0xffecc0, 10, 16);
      } }
    }, tapp: []
  });
}
